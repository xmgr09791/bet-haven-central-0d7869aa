import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");

    const adminClient = createClient(supabaseUrl, serviceRoleKey);

    // Check if AI support is enabled
    const { data: aiSetting } = await adminClient
      .from("site_settings")
      .select("value")
      .eq("key", "ai_support_enabled")
      .single();

    if (!aiSetting || aiSetting.value !== "true") {
      return new Response(JSON.stringify({ skipped: true, reason: "AI support disabled" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY not configured");
      return new Response(JSON.stringify({ error: "AI not configured" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { ticket_id, message, subject } = await req.json();
    if (!ticket_id || !message) {
      return new Response(JSON.stringify({ error: "ticket_id and message required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Get conversation history for context
    const { data: history } = await adminClient
      .from("ticket_messages")
      .select("sender_type, message")
      .eq("ticket_id", ticket_id)
      .order("created_at", { ascending: true })
      .limit(10);

    const conversationContext = (history || [])
      .map((m: any) => `${m.sender_type}: ${m.message}`)
      .join("\n");

    const systemPrompt = `You are a helpful, professional customer support assistant for Anna Play 365, an online gaming and betting platform. 

RULES:
- Be concise, friendly, and helpful
- Only answer support-related questions
- Never promise refunds, bonuses, or changes to bets without admin approval
- If the question is sensitive (account security, large withdrawals, disputes), say that the support team will review and respond shortly
- Never reveal internal system details
- Keep responses under 150 words
- Be empathetic and professional

Common topics: deposits, withdrawals, account verification, betting rules, casino games, technical issues, password resets.`;

    const aiResponse = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `Subject: ${subject || "Support"}\n\nConversation:\n${conversationContext}\n\nLatest message from user: ${message}` },
        ],
      }),
    });

    if (!aiResponse.ok) {
      const errText = await aiResponse.text();
      console.error("AI gateway error:", aiResponse.status, errText);
      if (aiResponse.status === 429 || aiResponse.status === 402) {
        return new Response(JSON.stringify({ skipped: true, reason: "Rate limited" }), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      throw new Error(`AI error: ${aiResponse.status}`);
    }

    const aiData = await aiResponse.json();
    const aiMessage = aiData.choices?.[0]?.message?.content;

    if (!aiMessage) {
      return new Response(JSON.stringify({ skipped: true, reason: "No AI response" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Save AI reply to ticket messages
    await adminClient.from("ticket_messages").insert({
      ticket_id,
      sender_type: "ai",
      sender_name: "AI Support",
      message: aiMessage.trim(),
    });

    // Update ticket status to replied
    await adminClient.from("support_tickets").update({
      status: "replied",
      is_read_user: false,
      updated_at: new Date().toISOString(),
    }).eq("id", ticket_id);

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err: any) {
    console.error("ai-support-reply error:", err);
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
