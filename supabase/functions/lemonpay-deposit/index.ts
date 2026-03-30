import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

function buildSign(params: Record<string, string>, secretKey: string): string {
  // 1. Filter empty values, exclude 'sign'
  const filtered: Record<string, string> = {};
  for (const [k, v] of Object.entries(params)) {
    if (k !== "sign" && v !== null && v !== undefined && v !== "") {
      filtered[k] = v;
    }
  }
  // 2. Sort by key ASCII ascending
  const sorted = Object.keys(filtered).sort();
  // 3. Build query string
  const qs = sorted.map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(filtered[k])}`).join("&");
  // 4. Append secret
  const full = `${qs}&secret=${secretKey}`;
  // 5. MD5 uppercase
  const msgBuffer = new TextEncoder().encode(full);
  // Use Web Crypto for MD5 is not available, use a simple implementation
  return md5(full).toUpperCase();
}

// Simple MD5 implementation for Deno
function md5(str: string): string {
  let h0 = 0x67452301;
  let h1 = 0xefcdab89;
  let h2 = 0x98badcfe;
  let h3 = 0x10325476;

  const bytes = new TextEncoder().encode(str);
  const bitLen = bytes.length * 8;
  const newLen = bytes.length + 1;
  const padLen = newLen + ((56 - (newLen % 64) + 64) % 64);
  const padded = new Uint8Array(padLen + 8);
  padded.set(bytes);
  padded[bytes.length] = 0x80;

  const view = new DataView(padded.buffer);
  view.setUint32(padLen, bitLen & 0xffffffff, true);
  view.setUint32(padLen + 4, Math.floor(bitLen / 0x100000000), true);

  const S = [
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
    5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
    6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
  ];
  const K = Array.from({ length: 64 }, (_, i) =>
    Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000)
  );

  function leftRotate(x: number, c: number) {
    return ((x << c) | (x >>> (32 - c))) >>> 0;
  }

  for (let offset = 0; offset < padded.length; offset += 64) {
    const M = new Uint32Array(16);
    for (let j = 0; j < 16; j++) {
      M[j] = view.getUint32(offset + j * 4, true);
    }

    let a = h0, b = h1, c = h2, d = h3;

    for (let i = 0; i < 64; i++) {
      let f: number, g: number;
      if (i < 16) {
        f = (b & c) | (~b & d);
        g = i;
      } else if (i < 32) {
        f = (d & b) | (~d & c);
        g = (5 * i + 1) % 16;
      } else if (i < 48) {
        f = b ^ c ^ d;
        g = (3 * i + 5) % 16;
      } else {
        f = c ^ (b | ~d);
        g = (7 * i) % 16;
      }
      f = (f >>> 0);
      const temp = d;
      d = c;
      c = b;
      b = (b + leftRotate((a + f + K[i] + M[g]) >>> 0, S[i])) >>> 0;
      a = temp;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
  }

  function toHex(n: number) {
    return Array.from(new Uint8Array(new Uint32Array([n]).buffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  return toHex(h0) + toHex(h1) + toHex(h2) + toHex(h3);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const MERCHANT_ID = Deno.env.get("LEMONPAY_MERCHANT_ID");
    const SECRET_KEY = Deno.env.get("LEMONPAY_SECRET_KEY");
    const BASE_URL = Deno.env.get("LEMONPAY_BASE_URL");
    const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
    const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    if (!MERCHANT_ID || !SECRET_KEY || !BASE_URL) {
      return new Response(
        JSON.stringify({ success: false, error: "LemonPay not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Auth check
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    const anonClient = createClient(SUPABASE_URL, Deno.env.get("SUPABASE_ANON_KEY")!, {
      global: { headers: { Authorization: authHeader } },
    });

    const { data: claimsData, error: claimsError } = await anonClient.auth.getClaims(
      authHeader.replace("Bearer ", "")
    );
    if (claimsError || !claimsData?.claims) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const userId = claimsData.claims.sub;

    // Get profile
    const { data: profile } = await supabase
      .from("profiles")
      .select("id, name, phone")
      .eq("user_id", userId)
      .single();

    if (!profile) {
      return new Response(JSON.stringify({ error: "Profile not found" }), {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { amount, channel = "UPI" } = await req.json();

    if (!amount || Number(amount) <= 0) {
      return new Response(JSON.stringify({ error: "Invalid amount" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const orderId = `D${Date.now()}`;
    const callbackUrl = `${SUPABASE_URL}/functions/v1/lemonpay-callback`;

    // Create deposit record first
    await supabase.from("deposits").insert({
      profile_id: profile.id,
      amount: Number(amount),
      method: channel.toLowerCase(),
      utr: orderId,
      status: "pending",
    });

    const time = Date.now().toString();

    const params: Record<string, string> = {
      merchantId: MERCHANT_ID,
      secretKey: SECRET_KEY,
      orderId,
      amount: Number(amount).toFixed(2),
      channel,
      callbackUrl,
      name: profile.name || "User",
      phone: profile.phone || "0000000000",
      time,
    };

    params.sign = buildSign(params, SECRET_KEY);

    console.log("LemonPay deposit request:", { orderId, amount, channel });

    const response = await fetch(`${BASE_URL}/cashier/deposit`, {
      method: "POST",
      headers: { "Content-Type": "application/json;charset=UTF-8" },
      body: JSON.stringify(params),
    });

    const data = await response.json();
    console.log("LemonPay deposit response:", JSON.stringify(data));

    if (data?.status === 200 && data?.body?.code === 1000) {
      return new Response(
        JSON.stringify({
          success: true,
          payUrl: data.body.data.pay_url,
          orderId: data.body.data.order_id || orderId,
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ success: false, error: data?.body?.msg || "Payment initiation failed" }),
      { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("LemonPay deposit error:", error);
    return new Response(
      JSON.stringify({ success: false, error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
