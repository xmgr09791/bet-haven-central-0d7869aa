import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { type, amount, method, userName, utr, bankInfo } = await req.json();

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, serviceKey);

    // Fetch telegram settings from site_settings
    const { data: settings } = await supabase
      .from("site_settings")
      .select("key, value")
      .in("key", ["telegram_bot_token", "telegram_chat_id"]);

    if (!settings || settings.length === 0) {
      return new Response(
        JSON.stringify({ ok: false, reason: "Telegram not configured" }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const settingsMap: Record<string, string> = {};
    settings.forEach((s: any) => { settingsMap[s.key] = s.value; });

    const botToken = settingsMap["telegram_bot_token"];
    const chatId = settingsMap["telegram_chat_id"];

    if (!botToken || !chatId) {
      return new Response(
        JSON.stringify({ ok: false, reason: "Bot token or chat ID missing" }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Build message
    const isDeposit = type === "deposit";
    const emoji = isDeposit ? "💰" : "🏧";
    const title = isDeposit ? "NEW DEPOSIT REQUEST" : "NEW WITHDRAWAL REQUEST";

    let message = `${emoji} <b>${title}</b>\n\n`;
    message += `👤 <b>User:</b> ${userName || "Unknown"}\n`;
    message += `💵 <b>Amount:</b> ₹${Number(amount).toLocaleString()}\n`;
    message += `📱 <b>Method:</b> ${(method || "UPI").toUpperCase()}\n`;

    if (isDeposit && utr) {
      message += `🔗 <b>UTR:</b> <code>${utr}</code>\n`;
    }
    if (!isDeposit && bankInfo) {
      message += `🏦 <b>Details:</b> ${bankInfo}\n`;
    }

    message += `\n⏰ ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}`;
    message += `\n\n⚡ <i>Action required in Admin Panel</i>`;

    // Send via Telegram Bot API
    const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;
    const telegramRes = await fetch(telegramUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "HTML",
      }),
    });

    const telegramData = await telegramRes.json();

    return new Response(
      JSON.stringify({ ok: telegramData.ok }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Telegram notification error:", error);
    return new Response(
      JSON.stringify({ ok: false, error: String(error) }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
