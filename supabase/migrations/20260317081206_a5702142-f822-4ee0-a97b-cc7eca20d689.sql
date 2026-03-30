
CREATE TABLE public.payment_accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type varchar NOT NULL DEFAULT 'upi',
  label varchar NOT NULL DEFAULT '',
  upi_id varchar,
  bank_name varchar,
  account_number varchar,
  ifsc_code varchar,
  holder_name varchar,
  is_active boolean NOT NULL DEFAULT true,
  usage_count integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE public.payment_accounts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage payment accounts"
  ON public.payment_accounts FOR ALL
  USING (is_admin());

CREATE POLICY "Authenticated users can view active accounts"
  ON public.payment_accounts FOR SELECT
  TO authenticated
  USING (is_active = true);
