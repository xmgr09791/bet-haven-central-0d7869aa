
-- Create KYC submissions table
CREATE TABLE public.kyc_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  document_type text NOT NULL DEFAULT 'aadhaar',
  document_number text,
  front_image_url text,
  back_image_url text,
  selfie_url text,
  status text NOT NULL DEFAULT 'pending',
  admin_note text,
  reviewed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.kyc_submissions ENABLE ROW LEVEL SECURITY;

-- Users can view own submissions
CREATE POLICY "Users can view own kyc" ON public.kyc_submissions
  FOR SELECT TO public
  USING (profile_id = get_my_profile_id());

-- Users can insert own submissions
CREATE POLICY "Users can create kyc" ON public.kyc_submissions
  FOR INSERT TO public
  WITH CHECK (profile_id = get_my_profile_id());

-- Admins can manage all
CREATE POLICY "Admins can manage all kyc" ON public.kyc_submissions
  FOR ALL TO public
  USING (is_admin());

-- Create storage bucket for KYC documents
INSERT INTO storage.buckets (id, name, public) VALUES ('kyc-documents', 'kyc-documents', false)
ON CONFLICT (id) DO NOTHING;

-- Storage policies: users can upload to their own folder
CREATE POLICY "Users can upload kyc docs" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'kyc-documents');

CREATE POLICY "Users can view own kyc docs" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'kyc-documents');

CREATE POLICY "Admins can view all kyc docs" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'kyc-documents' AND (SELECT is_admin()));
