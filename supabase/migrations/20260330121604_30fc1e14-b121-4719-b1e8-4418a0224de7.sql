
-- Add missing columns to profiles
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS vip_level varchar DEFAULT 'bronze';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS referral_code varchar UNIQUE;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS referred_by uuid REFERENCES public.profiles(id);

-- Add category column to site_settings
ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS category varchar;

-- Create referral_earnings table
CREATE TABLE public.referral_earnings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_profile_id uuid NOT NULL REFERENCES public.profiles(id),
  referred_profile_id uuid NOT NULL REFERENCES public.profiles(id),
  amount numeric NOT NULL DEFAULT 0,
  source varchar,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.referral_earnings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own earnings" ON public.referral_earnings FOR SELECT USING (referrer_profile_id = get_my_profile_id());
CREATE POLICY "Admins can manage earnings" ON public.referral_earnings FOR ALL USING (is_admin());

-- Generate referral codes for handle_new_user
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  new_display_id text;
  user_name text;
  new_referral_code text;
BEGIN
  new_display_id := 'USR-' || substr(md5(random()::text), 1, 5);
  new_referral_code := upper(substr(md5(random()::text), 1, 8));
  user_name := COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1));
  INSERT INTO public.profiles (id, user_id, display_id, name, phone, status, kyc, referral_code)
  VALUES (gen_random_uuid(), NEW.id, new_display_id, user_name, COALESCE(NEW.raw_user_meta_data->>'phone', NEW.phone), 'active', 'pending', new_referral_code);
  INSERT INTO public.user_roles (user_id, role)
  VALUES ((SELECT id FROM public.profiles WHERE user_id = NEW.id), 'user');
  RETURN NEW;
END;
$$;
