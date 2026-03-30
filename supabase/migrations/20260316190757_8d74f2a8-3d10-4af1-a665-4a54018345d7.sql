
-- Create bets table for bet history
CREATE TABLE public.bets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES public.profiles(id),
  match_event varchar NOT NULL,
  selection varchar NOT NULL,
  odds numeric NOT NULL DEFAULT 1.0,
  stake numeric NOT NULL DEFAULT 0,
  bet_type varchar NOT NULL DEFAULT 'back',
  result varchar DEFAULT 'pending',
  profit numeric DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE public.bets ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own bets" ON public.bets FOR SELECT USING (profile_id = get_my_profile_id());
CREATE POLICY "Admins can manage all bets" ON public.bets FOR ALL USING (is_admin());
CREATE POLICY "Users can insert own bets" ON public.bets FOR INSERT WITH CHECK (profile_id = get_my_profile_id());

-- Create transactions table for account statement
CREATE TABLE public.transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES public.profiles(id),
  description text NOT NULL,
  type varchar NOT NULL DEFAULT 'deposit',
  credit numeric DEFAULT 0,
  debit numeric DEFAULT 0,
  balance numeric DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own transactions" ON public.transactions FOR SELECT USING (profile_id = get_my_profile_id());
CREATE POLICY "Admins can manage all transactions" ON public.transactions FOR ALL USING (is_admin());

-- Create function to auto-create profile on auth signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_display_id text;
  user_name text;
BEGIN
  new_display_id := 'USR-' || substr(md5(random()::text), 1, 5);
  user_name := COALESCE(
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'name',
    split_part(NEW.email, '@', 1)
  );
  
  INSERT INTO public.profiles (id, user_id, display_id, name, phone, status, kyc)
  VALUES (
    gen_random_uuid(),
    NEW.id,
    new_display_id,
    user_name,
    COALESCE(NEW.raw_user_meta_data->>'phone', NEW.phone),
    'active',
    'pending'
  );
  
  -- Also add default 'user' role
  INSERT INTO public.user_roles (user_id, role)
  VALUES (
    (SELECT p.id FROM public.profiles p WHERE p.user_id = NEW.id LIMIT 1),
    'user'
  );
  
  RETURN NEW;
END;
$$;

-- Create trigger on auth.users
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Update profiles to allow users to insert own profile (for signup flow)
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (user_id = auth.uid());

-- Allow users to insert deposits/withdrawals
CREATE POLICY "Users can create deposits" ON public.deposits FOR INSERT WITH CHECK (profile_id = get_my_profile_id());
CREATE POLICY "Users can create withdrawals" ON public.withdrawals FOR INSERT WITH CHECK (profile_id = get_my_profile_id());
