
-- Support categories
CREATE TABLE IF NOT EXISTS public.support_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  is_active boolean NOT NULL DEFAULT true,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE public.support_categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read active categories" ON public.support_categories FOR SELECT TO authenticated USING (is_active = true);
CREATE POLICY "Admins can manage categories" ON public.support_categories FOR ALL USING (is_admin());

-- Support tickets
CREATE TABLE IF NOT EXISTS public.support_tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id text NOT NULL UNIQUE DEFAULT ('TKT-' || substr(md5(random()::text), 1, 6)),
  profile_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  category_id uuid REFERENCES public.support_categories(id),
  subject text NOT NULL,
  status text NOT NULL DEFAULT 'open',
  priority text NOT NULL DEFAULT 'normal',
  is_read_admin boolean NOT NULL DEFAULT false,
  is_read_user boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
ALTER TABLE public.support_tickets ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own tickets" ON public.support_tickets FOR SELECT USING (profile_id = get_my_profile_id());
CREATE POLICY "Users can create own tickets" ON public.support_tickets FOR INSERT WITH CHECK (profile_id = get_my_profile_id());
CREATE POLICY "Users can update own tickets" ON public.support_tickets FOR UPDATE USING (profile_id = get_my_profile_id());
CREATE POLICY "Admins can manage all tickets" ON public.support_tickets FOR ALL USING (is_admin());

-- Ticket messages  
CREATE TABLE IF NOT EXISTS public.ticket_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id uuid NOT NULL REFERENCES public.support_tickets(id) ON DELETE CASCADE,
  sender_type text NOT NULL DEFAULT 'user',
  sender_name text NOT NULL,
  sender_profile_id uuid REFERENCES public.profiles(id),
  message text NOT NULL,
  attachment_url text,
  is_read boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE public.ticket_messages ENABLE ROW LEVEL SECURITY;

-- Use explicit table reference to avoid ambiguity with support_tickets.ticket_id (text) vs ticket_messages.ticket_id (uuid)
CREATE POLICY "Users can view messages for own tickets" ON public.ticket_messages FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.support_tickets st WHERE st.id = ticket_messages.ticket_id AND st.profile_id = get_my_profile_id())
);
CREATE POLICY "Users can create messages for own tickets" ON public.ticket_messages FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.support_tickets st WHERE st.id = ticket_messages.ticket_id AND st.profile_id = get_my_profile_id())
);
CREATE POLICY "Admins can manage all messages" ON public.ticket_messages FOR ALL USING (is_admin());

-- Realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.ticket_messages;
ALTER PUBLICATION supabase_realtime ADD TABLE public.support_tickets;

-- Storage bucket
INSERT INTO storage.buckets (id, name, public) VALUES ('ticket-attachments', 'ticket-attachments', true);
CREATE POLICY "Auth users upload attachments" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'ticket-attachments');
CREATE POLICY "Public view attachments" ON storage.objects FOR SELECT USING (bucket_id = 'ticket-attachments');

-- Default categories
INSERT INTO public.support_categories (name, sort_order) VALUES
  ('Account Issues', 1), ('Deposit Problem', 2), ('Withdrawal Problem', 3),
  ('Betting Issue', 4), ('Casino Issue', 5), ('Technical Problem', 6), ('Other', 7);

-- Default settings
INSERT INTO public.site_settings (key, value, category) VALUES
  ('popup_enabled', 'true', 'popup'), ('popup_title', 'Welcome to AnnaExch', 'popup'),
  ('popup_subtitle', 'Fast, Secure, Smart Experience', 'popup'),
  ('popup_button_text', 'Get Started Now', 'popup'), ('popup_button_link', '/signup', 'popup'),
  ('popup_bg_color', '#1a1a2e', 'popup'), ('popup_show_mode', 'once', 'popup'),
  ('popup_delay', '1', 'popup'), ('popup_auto_close', '0', 'popup'),
  ('ai_support_enabled', 'true', 'support')
ON CONFLICT DO NOTHING;
