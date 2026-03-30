import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const supabase = createClient(supabaseUrl, supabaseKey);

  try {
    const url = new URL(req.url);

    // GET: Balance check from THRVEX
    if (req.method === "GET") {
      const action = url.searchParams.get("action");
      const userId = url.searchParams.get("userid");

      if (action === "get_balance" && userId) {
        const { data: profile, error } = await supabase
          .from("profiles")
          .select("balance")
          .eq("id", userId)
          .single();

        if (error || !profile) {
          return new Response(
            JSON.stringify({ code: 1, msg: "Player not found" }),
            { headers: { ...corsHeaders, "Content-Type": "application/json" } }
          );
        }

        return new Response(
          JSON.stringify({ balance: Number(profile.balance).toFixed(2) }),
          { headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      return new Response(
        JSON.stringify({ code: 1, msg: "Invalid action" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // POST: Bet/Win update from THRVEX
    if (req.method === "POST") {
      const data = await req.json();
      const { user_id, bet_amount = 0, win_amount = 0, game_name, provider } = data;

      if (!user_id) {
        return new Response(
          JSON.stringify({ code: 1, msg: "Missing user_id" }),
          { headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      // Get current balance
      const { data: profile, error: fetchErr } = await supabase
        .from("profiles")
        .select("balance")
        .eq("id", user_id)
        .single();

      if (fetchErr || !profile) {
        return new Response(
          JSON.stringify({ code: 1, msg: "Player not found" }),
          { headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      const currentBalance = Number(profile.balance);
      const netAmount = win_amount - bet_amount;

      // Check sufficient balance for debit
      if (netAmount < 0 && currentBalance < Math.abs(netAmount)) {
        return new Response(
          JSON.stringify({ code: 1, msg: "Insufficient balance" }),
          { headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      // Update balance
      const newBalance = currentBalance + netAmount;
      const { error: updateErr } = await supabase
        .from("profiles")
        .update({ balance: newBalance })
        .eq("id", user_id);

      if (updateErr) {
        return new Response(
          JSON.stringify({ code: 1, msg: "Balance update failed" }),
          { headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      // Log bet in bets table
      if (bet_amount > 0) {
        await supabase.from("bets").insert({
          profile_id: user_id,
          match_event: game_name || "Casino Game",
          selection: provider || "THRVEX Casino",
          odds: 1,
          stake: bet_amount,
          bet_type: "back",
          result: win_amount > 0 ? "won" : "lost",
          profit: netAmount,
        });
      }

      // Log transaction
      await supabase.from("transactions").insert({
        profile_id: user_id,
        description: `${game_name || "Casino"} - ${netAmount >= 0 ? "Win" : "Loss"}`,
        type: netAmount >= 0 ? "bet_win" : "bet_loss",
        credit: netAmount >= 0 ? netAmount : 0,
        debit: netAmount < 0 ? Math.abs(netAmount) : 0,
        balance: newBalance,
      });

      return new Response(
        JSON.stringify({ code: 0, balance: newBalance.toFixed(2) }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ code: 1, msg: "Method not allowed" }),
      { status: 405, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("Game callback error:", err);
    return new Response(
      JSON.stringify({ code: 1, msg: "Internal error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
