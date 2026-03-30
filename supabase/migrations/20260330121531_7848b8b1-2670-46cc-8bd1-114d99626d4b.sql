
-- Create role enum
CREATE TYPE public.app_role AS ENUM ('admin', 'super_stockist', 'stockist', 'master', 'agent', 'sub_agent', 'user');

-- Create profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  display_id VARCHAR(20) UNIQUE NOT NULL,
  name TEXT NOT NULL,
  phone VARCHAR(20),
  balance DECIMAL(12,2) DEFAULT 0.00,
  status VARCHAR(10) DEFAULT 'active',
  parent_id UUID REFERENCES public.profiles(id),
  share DECIMAL(5,2) DEFAULT 0,
  commission DECIMAL(5,2) DEFAULT 0,
  kyc VARCHAR(10) DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create user_roles table
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  UNIQUE (user_id, role)
);

-- Create agent_requests table
CREATE TABLE public.agent_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  requested_role app_role NOT NULL,
  status VARCHAR(10) DEFAULT 'pending',
  message TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create deposits table
CREATE TABLE public.deposits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  method VARCHAR(30),
  status VARCHAR(10) DEFAULT 'pending',
  utr VARCHAR(50),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create withdrawals table
CREATE TABLE public.withdrawals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  method VARCHAR(30),
  status VARCHAR(10) DEFAULT 'pending',
  bank_info VARCHAR(100),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Settlements table
CREATE TABLE public.settlements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES public.profiles(id),
  agent_profile_id uuid NOT NULL REFERENCES public.profiles(id),
  type varchar NOT NULL DEFAULT 'credit',
  amount numeric NOT NULL,
  reason varchar NOT NULL,
  note text,
  status varchar NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- Commissions table
CREATE TABLE public.commissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES public.profiles(id),
  from_profile_id uuid NOT NULL REFERENCES public.profiles(id),
  match_event varchar,
  turnover numeric NOT NULL DEFAULT 0,
  comm_rate numeric NOT NULL DEFAULT 0,
  amount numeric NOT NULL DEFAULT 0,
  type varchar NOT NULL DEFAULT 'match',
  created_at timestamptz DEFAULT now()
);

-- Bets table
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

-- Transactions table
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

-- Site settings table
CREATE TABLE public.site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key varchar UNIQUE NOT NULL,
  value text NOT NULL DEFAULT '',
  updated_at timestamptz DEFAULT now()
);

-- Support tickets table
CREATE TABLE public.support_tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES public.profiles(id),
  subject text NOT NULL,
  message text NOT NULL,
  status varchar NOT NULL DEFAULT 'open',
  admin_reply text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- KYC documents table
CREATE TABLE public.kyc_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES public.profiles(id),
  doc_type varchar NOT NULL,
  file_url text NOT NULL,
  status varchar NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- Payment accounts table
CREATE TABLE public.payment_accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_name varchar NOT NULL,
  account_number varchar NOT NULL,
  bank_name varchar,
  ifsc_code varchar,
  upi_id varchar,
  method varchar NOT NULL DEFAULT 'bank',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.agent_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deposits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.withdrawals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settlements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.commissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.support_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.kyc_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_accounts ENABLE ROW LEVEL SECURITY;

-- Security definer functions
CREATE OR REPLACE FUNCTION public.get_my_profile_id()
RETURNS UUID
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT id FROM public.profiles WHERE user_id = auth.uid() LIMIT 1 $$;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles ur
    JOIN public.profiles p ON p.id = ur.user_id
    WHERE p.user_id = auth.uid() AND ur.role = 'admin'
  )
$$;

CREATE OR REPLACE FUNCTION public.is_agent_or_above()
RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles ur
    JOIN public.profiles p ON p.id = ur.user_id
    WHERE p.user_id = auth.uid() 
    AND ur.role IN ('admin', 'super_stockist', 'stockist', 'master', 'agent', 'sub_agent')
  )
$$;

CREATE OR REPLACE FUNCTION public.has_role(_profile_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _profile_id AND role = _role) $$;

-- Updated_at trigger
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$ BEGIN NEW.updated_at = now(); RETURN NEW; END; $$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  new_display_id text;
  user_name text;
BEGIN
  new_display_id := 'USR-' || substr(md5(random()::text), 1, 5);
  user_name := COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1));
  INSERT INTO public.profiles (id, user_id, display_id, name, phone, status, kyc)
  VALUES (gen_random_uuid(), NEW.id, new_display_id, user_name, COALESCE(NEW.raw_user_meta_data->>'phone', NEW.phone), 'active', 'pending');
  INSERT INTO public.user_roles (user_id, role)
  VALUES ((SELECT id FROM public.profiles WHERE user_id = NEW.id), 'user');
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- RLS Policies
-- Profiles
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Admins can view all profiles" ON public.profiles FOR SELECT USING (public.is_admin());
CREATE POLICY "Agents can view downline profiles" ON public.profiles FOR SELECT USING (public.is_agent_or_above());
CREATE POLICY "Admins can insert profiles" ON public.profiles FOR INSERT WITH CHECK (public.is_admin());
CREATE POLICY "Admins can update profiles" ON public.profiles FOR UPDATE USING (public.is_admin());
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (user_id = auth.uid());

-- User roles
CREATE POLICY "Users can view own roles" ON public.user_roles FOR SELECT USING (user_id = public.get_my_profile_id());
CREATE POLICY "Admins can view all roles" ON public.user_roles FOR SELECT USING (public.is_admin());
CREATE POLICY "Admins can manage roles" ON public.user_roles FOR ALL USING (public.is_admin());

-- Agent requests
CREATE POLICY "Users can view own requests" ON public.agent_requests FOR SELECT USING (profile_id = public.get_my_profile_id());
CREATE POLICY "Users can create own requests" ON public.agent_requests FOR INSERT WITH CHECK (profile_id = public.get_my_profile_id());
CREATE POLICY "Admins can manage all requests" ON public.agent_requests FOR ALL USING (public.is_admin());

-- Deposits
CREATE POLICY "Users can view own deposits" ON public.deposits FOR SELECT USING (profile_id = public.get_my_profile_id());
CREATE POLICY "Users can insert own deposits" ON public.deposits FOR INSERT WITH CHECK (profile_id = public.get_my_profile_id());
CREATE POLICY "Admins can manage all deposits" ON public.deposits FOR ALL USING (public.is_admin());

-- Withdrawals
CREATE POLICY "Users can view own withdrawals" ON public.withdrawals FOR SELECT USING (profile_id = public.get_my_profile_id());
CREATE POLICY "Users can insert own withdrawals" ON public.withdrawals FOR INSERT WITH CHECK (profile_id = public.get_my_profile_id());
CREATE POLICY "Admins can manage all withdrawals" ON public.withdrawals FOR ALL USING (public.is_admin());

-- Settlements
CREATE POLICY "Admins can manage all settlements" ON public.settlements FOR ALL USING (is_admin());
CREATE POLICY "Agents can view own settlements" ON public.settlements FOR SELECT USING (profile_id = get_my_profile_id() OR agent_profile_id = get_my_profile_id());
CREATE POLICY "Agents can create settlements" ON public.settlements FOR INSERT WITH CHECK (is_agent_or_above() AND profile_id = get_my_profile_id());

-- Commissions
CREATE POLICY "Admins can manage all commissions" ON public.commissions FOR ALL USING (is_admin());
CREATE POLICY "Agents can view own commissions" ON public.commissions FOR SELECT USING (profile_id = get_my_profile_id());

-- Bets
CREATE POLICY "Users can view own bets" ON public.bets FOR SELECT USING (profile_id = get_my_profile_id());
CREATE POLICY "Admins can manage all bets" ON public.bets FOR ALL USING (is_admin());
CREATE POLICY "Users can insert own bets" ON public.bets FOR INSERT WITH CHECK (profile_id = get_my_profile_id());

-- Transactions
CREATE POLICY "Users can view own transactions" ON public.transactions FOR SELECT USING (profile_id = get_my_profile_id());
CREATE POLICY "Admins can manage all transactions" ON public.transactions FOR ALL USING (is_admin());

-- Site settings (public read, admin write)
CREATE POLICY "Anyone can read settings" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "Admins can manage settings" ON public.site_settings FOR ALL USING (is_admin());

-- Support tickets
CREATE POLICY "Users can view own tickets" ON public.support_tickets FOR SELECT USING (profile_id = get_my_profile_id());
CREATE POLICY "Users can create tickets" ON public.support_tickets FOR INSERT WITH CHECK (profile_id = get_my_profile_id());
CREATE POLICY "Admins can manage all tickets" ON public.support_tickets FOR ALL USING (is_admin());

-- KYC documents
CREATE POLICY "Users can view own kyc" ON public.kyc_documents FOR SELECT USING (profile_id = get_my_profile_id());
CREATE POLICY "Users can upload kyc" ON public.kyc_documents FOR INSERT WITH CHECK (profile_id = get_my_profile_id());
CREATE POLICY "Admins can manage all kyc" ON public.kyc_documents FOR ALL USING (is_admin());

-- Payment accounts (public read, admin manage)
CREATE POLICY "Anyone can view payment accounts" ON public.payment_accounts FOR SELECT USING (true);
CREATE POLICY "Admins can manage payment accounts" ON public.payment_accounts FOR ALL USING (is_admin());
