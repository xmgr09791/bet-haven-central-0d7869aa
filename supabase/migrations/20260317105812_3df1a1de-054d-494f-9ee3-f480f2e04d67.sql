-- Add WP/TG settings to site_settings
INSERT INTO public.site_settings (key, value, category) VALUES
  ('support_whatsapp', '', 'support'),
  ('support_telegram', '', 'support'),
  ('support_floating_enabled', 'true', 'support')
ON CONFLICT (key) DO NOTHING;