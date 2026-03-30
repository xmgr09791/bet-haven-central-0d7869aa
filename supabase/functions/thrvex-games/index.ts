import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const action = url.searchParams.get("action") || "providers";
    const provider = url.searchParams.get("provider") || "";

    const apiBase = "https://api.thrvex.site/thrvexapi/api.php";

    if (action === "providers") {
      const resp = await fetch(`${apiBase}?action=providers`);
      const data = await resp.json();
      // Filter out discontinued providers
      const skipPatterns = ["下架", "暂停"];
      const filtered = (data.data || []).filter((p: string) =>
        !skipPatterns.some(pat => p.includes(pat))
      );
      return new Response(
        JSON.stringify({ code: 0, data: filtered }),
        { headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "public, max-age=3600" } }
      );
    }

    if (action === "games") {
      if (!provider) {
        return new Response(
          JSON.stringify({ code: 1, msg: "provider parameter required" }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const resp = await fetch(`${apiBase}?action=games&provider=${encodeURIComponent(provider)}`);
      const data = await resp.json();
      return new Response(
        JSON.stringify(data),
        { headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "public, max-age=1800" } }
      );
    }

    return new Response(
      JSON.stringify({ code: 1, msg: "Invalid action. Use 'providers' or 'games'" }),
      { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("THRVEX games proxy error:", err);
    return new Response(
      JSON.stringify({ error: "Internal error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
