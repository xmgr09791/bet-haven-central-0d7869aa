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
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const agentId = Deno.env.get("THRVEX_AGENT_ID") || "";
    const agentKey = Deno.env.get("THRVEX_AGENT_KEY") || "";

    if (!agentId || !agentKey) {
      return new Response(
        JSON.stringify({ error: "THRVEX agent credentials not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { gameid, userid } = await req.json();

    if (!gameid || !userid) {
      return new Response(
        JSON.stringify({ error: "Missing gameid or userid" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Check if game is blocked
    const { data: blocked } = await supabase
      .from("blocked_games")
      .select("game_uid")
      .eq("game_uid", gameid)
      .maybeSingle();

    if (blocked) {
      return new Response(
        JSON.stringify({ error: "This game is currently unavailable." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { data: settings } = await supabase
      .from("site_settings")
      .select("key, value")
      .in("key", ["thrvex_server_url", "api_currency"]);

    const settingsMap = new Map((settings || []).map((s: any) => [s.key, s.value]));
    const serverUrl = settingsMap.get("thrvex_server_url") || "https://live.thrvex.site/v9095/beta";
    const currency = settingsMap.get("api_currency") || "INR";

    const callbackUrl = `${supabaseUrl}/functions/v1/game-callback`;

    const params = new URLSearchParams({
      agentid: agentId,
      agentkey: agentKey,
      userid: userid,
      gameid: gameid,
      callbackurl: callbackUrl,
      currency: currency,
    });

    const launchUrl = `${serverUrl}?${params.toString()}`;

    // Validate: fetch the URL server-side and check for errors
    try {
      const testResp = await fetch(launchUrl, { redirect: "follow" });
      const body = await testResp.text();
      
      const errorPatterns = ["GAME NOT FOUND", "game not found", "Game Not Found", "invalid game", "Invalid Game"];
      const isGameError = errorPatterns.some(p => body.includes(p));

      if (isGameError || testResp.status === 404) {
        // Auto-block this game
        await supabase.from("blocked_games").upsert({
          game_uid: gameid,
          reason: "GAME NOT FOUND",
        }, { onConflict: "game_uid" }).select();

        return new Response(
          JSON.stringify({ error: "This game is not available." }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
    } catch {
      // If validation fetch fails, still return the URL (don't block)
    }

    return new Response(
      JSON.stringify({ url: launchUrl }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("Game launch error:", err);
    return new Response(
      JSON.stringify({ error: "Internal error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
