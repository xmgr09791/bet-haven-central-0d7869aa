import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

function md5(str: string): string {
  let h0 = 0x67452301, h1 = 0xefcdab89, h2 = 0x98badcfe, h3 = 0x10325476;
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
  const S = [7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];
  const K = Array.from({length:64},(_,i)=>Math.floor(Math.abs(Math.sin(i+1))*0x100000000));
  function lr(x:number,c:number){return((x<<c)|(x>>>(32-c)))>>>0}
  for(let o=0;o<padded.length;o+=64){
    const M=new Uint32Array(16);
    for(let j=0;j<16;j++)M[j]=view.getUint32(o+j*4,true);
    let a=h0,b=h1,c=h2,d=h3;
    for(let i=0;i<64;i++){
      let f:number,g:number;
      if(i<16){f=(b&c)|(~b&d);g=i}
      else if(i<32){f=(d&b)|(~d&c);g=(5*i+1)%16}
      else if(i<48){f=b^c^d;g=(3*i+5)%16}
      else{f=c^(b|~d);g=(7*i)%16}
      f=f>>>0;const t=d;d=c;c=b;b=(b+lr((a+f+K[i]+M[g])>>>0,S[i]))>>>0;a=t;
    }
    h0=(h0+a)>>>0;h1=(h1+b)>>>0;h2=(h2+c)>>>0;h3=(h3+d)>>>0;
  }
  function hex(n:number){return Array.from(new Uint8Array(new Uint32Array([n]).buffer)).map(b=>b.toString(16).padStart(2,"0")).join("")}
  return hex(h0)+hex(h1)+hex(h2)+hex(h3);
}

function verifySign(params: Record<string, string>, secretKey: string, receivedSign: string): boolean {
  const filtered: Record<string, string> = {};
  for (const [k, v] of Object.entries(params)) {
    if (k !== "sign" && v !== null && v !== undefined && v !== "") filtered[k] = v;
  }
  const sorted = Object.keys(filtered).sort();
  const qs = sorted.map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(filtered[k])}`).join("&");
  const computed = md5(`${qs}&secret=${secretKey}`).toUpperCase();
  return computed === receivedSign;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const SECRET_KEY = Deno.env.get("LEMONPAY_SECRET_KEY");
    const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
    const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    if (!SECRET_KEY) {
      console.error("LEMONPAY_SECRET_KEY not configured");
      return new Response("error", { status: 500 });
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    const body = await req.json();
    console.log("LemonPay callback received:", JSON.stringify(body));

    const { orderId, amount, commission, status, utr, sign } = body;

    // Verify signature
    const paramsForSign: Record<string, string> = {};
    for (const [k, v] of Object.entries(body)) {
      if (k !== "sign" && v !== null && v !== undefined && String(v) !== "") {
        paramsForSign[k] = String(v);
      }
    }

    const isValid = verifySign(paramsForSign, SECRET_KEY, sign);
    if (!isValid) {
      console.error("Invalid signature for callback:", orderId);
      return new Response("error", { status: 400 });
    }

    const statusNum = Number(status);
    const isDeposit = orderId?.startsWith("D");
    const isWithdrawal = orderId?.startsWith("W");

    if (isDeposit) {
      // Find the deposit by UTR (we stored orderId as UTR)
      const { data: deposit } = await supabase
        .from("deposits")
        .select("id, profile_id, amount, status")
        .eq("utr", orderId)
        .single();

      if (!deposit) {
        console.error("Deposit not found for orderId:", orderId);
        return new Response("success"); // Return success to stop retries
      }

      if (deposit.status === "approved") {
        return new Response("success"); // Already processed
      }

      if (statusNum === 10) {
        // Success - approve deposit and credit balance
        await supabase
          .from("deposits")
          .update({ status: "approved", utr: utr || orderId })
          .eq("id", deposit.id);

        // Credit user balance
        const { data: profile } = await supabase
          .from("profiles")
          .select("balance")
          .eq("id", deposit.profile_id)
          .single();

        const newBalance = (profile?.balance || 0) + Number(amount);
        await supabase
          .from("profiles")
          .update({ balance: newBalance })
          .eq("id", deposit.profile_id);

        // Add transaction record
        await supabase.from("transactions").insert({
          profile_id: deposit.profile_id,
          type: "deposit",
          credit: Number(amount),
          debit: 0,
          balance: newBalance,
          description: `Deposit via LemonPay (${utr || orderId})`,
        });

        console.log(`Deposit ${orderId} approved. Credited ₹${amount} to profile ${deposit.profile_id}`);
      } else if (statusNum === 9) {
        // Failed
        await supabase
          .from("deposits")
          .update({ status: "rejected" })
          .eq("id", deposit.id);
        console.log(`Deposit ${orderId} failed`);
      }
    } else if (isWithdrawal) {
      // Find the most recent pending/processing withdrawal matching this amount
      const { data: withdrawals } = await supabase
        .from("withdrawals")
        .select("id, profile_id, amount, status")
        .in("status", ["pending", "processing"])
        .eq("amount", Number(amount))
        .order("created_at", { ascending: false })
        .limit(5);

      const withdrawal = withdrawals?.[0];
      if (!withdrawal) {
        console.error("Withdrawal not found for orderId:", orderId);
        return new Response("success");
      }

      if (statusNum === 10) {
        // Success
        await supabase
          .from("withdrawals")
          .update({ status: "approved", bank_info: `${withdrawal.status === "processing" ? "" : ""}LemonPay UTR: ${utr || orderId}` } as any)
          .eq("id", withdrawal.id);

        // Add transaction record
        const { data: profile } = await supabase
          .from("profiles")
          .select("balance")
          .eq("id", withdrawal.profile_id)
          .single();

        await supabase.from("transactions").insert({
          profile_id: withdrawal.profile_id,
          type: "withdrawal",
          credit: 0,
          debit: Number(amount),
          balance: profile?.balance || 0,
          description: `Withdrawal via LemonPay (${utr || orderId})`,
        });

        console.log(`Withdrawal ${orderId} approved.`);
      } else if ([7, 8, 9].includes(statusNum)) {
        // Failed/Rejected/Refunded - refund the balance
        await supabase
          .from("withdrawals")
          .update({ status: "rejected" } as any)
          .eq("id", withdrawal.id);

        const { data: profile } = await supabase
          .from("profiles")
          .select("balance")
          .eq("id", withdrawal.profile_id)
          .single();

        await supabase
          .from("profiles")
          .update({ balance: (profile?.balance || 0) + Number(amount) })
          .eq("id", withdrawal.profile_id);

        console.log(`Withdrawal ${orderId} failed/rejected. Refunded ₹${amount}`);
      }
    }

    // LemonPay expects "success" as response
    return new Response("success", {
      headers: { ...corsHeaders, "Content-Type": "text/plain" },
    });
  } catch (error) {
    console.error("LemonPay callback error:", error);
    return new Response("error", { status: 500 });
  }
});
