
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

ALTER TABLE public.settlements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage all settlements" ON public.settlements FOR ALL USING (is_admin());
CREATE POLICY "Agents can view own settlements" ON public.settlements FOR SELECT USING (
  profile_id = get_my_profile_id() OR agent_profile_id = get_my_profile_id()
);
CREATE POLICY "Agents can create settlements" ON public.settlements FOR INSERT WITH CHECK (
  is_agent_or_above() AND profile_id = get_my_profile_id()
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

ALTER TABLE public.commissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage all commissions" ON public.commissions FOR ALL USING (is_admin());
CREATE POLICY "Agents can view own commissions" ON public.commissions FOR SELECT USING (
  profile_id = get_my_profile_id()
);
