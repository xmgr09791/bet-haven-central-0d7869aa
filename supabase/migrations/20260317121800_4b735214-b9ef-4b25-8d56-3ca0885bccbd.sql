
-- Add VIP and referral columns to profiles
ALTER TABLE public.profiles 
  ADD COLUMN IF NOT EXISTS vip_level text NOT NULL DEFAULT 'bronze',
  ADD COLUMN IF NOT EXISTS referral_code text UNIQUE,
  ADD COLUMN IF NOT EXISTS referred_by uuid REFERENCES public.profiles(id);

-- Generate referral codes for existing profiles
UPDATE public.profiles 
SET referral_code = upper(substr(md5(id::text || random()::text), 1, 8))
WHERE referral_code IS NULL;

-- Create trigger to auto-generate referral code for new profiles
CREATE OR REPLACE FUNCTION public.generate_referral_code()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.referral_code IS NULL THEN
    NEW.referral_code := upper(substr(md5(NEW.id::text || random()::text), 1, 8));
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER set_referral_code
  BEFORE INSERT ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.generate_referral_code();

-- Referral earnings tracking
CREATE TABLE public.referral_earnings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_profile_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  referred_profile_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  type text NOT NULL DEFAULT 'signup_bonus',
  amount numeric NOT NULL DEFAULT 0,
  description text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.referral_earnings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own referral earnings" ON public.referral_earnings
  FOR SELECT TO public
  USING (referrer_profile_id = get_my_profile_id());

CREATE POLICY "Admins can manage referral earnings" ON public.referral_earnings
  FOR ALL TO public
  USING (is_admin());

-- Insert VIP/Referral site settings
INSERT INTO public.site_settings (key, value, category) VALUES
  ('vip_bronze_min', '0', 'vip'),
  ('vip_silver_min', '10000', 'vip'),
  ('vip_gold_min', '50000', 'vip'),
  ('vip_diamond_min', '200000', 'vip'),
  ('vip_silver_bonus', '2', 'vip'),
  ('vip_gold_bonus', '5', 'vip'),
  ('vip_diamond_bonus', '10', 'vip'),
  ('referral_signup_bonus', '100', 'referral'),
  ('referral_commission_rate', '2', 'referral'),
  ('referral_enabled', 'true', 'referral')
ON CONFLICT (key) DO NOTHING;
