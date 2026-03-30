CREATE TABLE public.site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key VARCHAR UNIQUE NOT NULL,
  value TEXT NOT NULL,
  category VARCHAR NOT NULL DEFAULT 'general',
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage settings" ON public.site_settings FOR ALL USING (is_admin());
CREATE POLICY "Anyone can read settings" ON public.site_settings FOR SELECT TO anon, authenticated USING (true);

INSERT INTO public.site_settings (key, value, category) VALUES
('betapi_agent_id', 'GD007', 'api'),
('betapi_server_url', 'https://betapi.space/v1001/beta', 'api'),
('callback_domain', '', 'api'),
('api_currency', 'INR', 'api'),
('site_name', 'AnnaExch', 'general'),
('site_currency', 'INR', 'general'),
('site_timezone', 'Asia/Kolkata', 'general'),
('min_deposit', '500', 'payment'),
('max_deposit', '100000', 'payment'),
('min_withdrawal', '500', 'payment'),
('max_withdrawal', '50000', 'payment'),
('withdrawal_fee', '2', 'payment'),
('upi_id', 'annaexch@upi', 'payment'),
('bank_name', 'HDFC Bank', 'payment'),
('bank_account', '1234567890123', 'payment'),
('bank_ifsc', 'HDFC0001234', 'payment'),
('registration_open', 'true', 'toggle'),
('betting_enabled', 'true', 'toggle'),
('deposit_enabled', 'true', 'toggle'),
('withdrawal_enabled', 'true', 'toggle'),
('kyc_required', 'true', 'toggle'),
('maintenance_mode', 'false', 'toggle'),
('casino_enabled', 'true', 'toggle'),
('telegram_bot_token', '', 'telegram'),
('telegram_chat_id', '', 'telegram'),
('provider_mac88', 'true', 'provider'),
('provider_ezugi', 'true', 'provider'),
('provider_evolution', 'true', 'provider'),
('provider_spribe', 'true', 'provider'),
('provider_jili', 'true', 'provider'),
('provider_turbo', 'true', 'provider'),
('provider_smartsoft', 'true', 'provider'),
('provider_bombay', 'true', 'provider'),
('provider_kingmaker', 'true', 'provider'),
('provider_popok', 'true', 'provider'),
('provider_pgsoft', 'true', 'provider'),
('provider_pragmatic', 'true', 'provider'),
('provider_betgames', 'true', 'provider'),
('provider_supernowa', 'true', 'provider'),
('provider_royalgaming', 'true', 'provider');