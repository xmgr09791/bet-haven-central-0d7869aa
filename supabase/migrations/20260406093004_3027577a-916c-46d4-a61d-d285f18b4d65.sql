
-- Create live_matches table for manual match management
CREATE TABLE public.live_matches (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  sport text NOT NULL DEFAULT 'cricket',
  sport_icon text NOT NULL DEFAULT '🏏',
  league text NOT NULL,
  team1 text NOT NULL,
  team2 text NOT NULL,
  score1 text DEFAULT '—',
  score2 text DEFAULT '—',
  status text DEFAULT '',
  team1_back numeric NOT NULL DEFAULT 1.50,
  team1_lay numeric NOT NULL DEFAULT 1.52,
  team2_back numeric NOT NULL DEFAULT 2.50,
  team2_lay numeric NOT NULL DEFAULT 2.52,
  draw_back numeric DEFAULT NULL,
  draw_lay numeric DEFAULT NULL,
  is_live boolean NOT NULL DEFAULT false,
  match_time text DEFAULT '',
  has_tv boolean DEFAULT false,
  has_bm boolean DEFAULT false,
  has_fancy boolean DEFAULT false,
  is_suspended boolean DEFAULT false,
  sort_order integer DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.live_matches ENABLE ROW LEVEL SECURITY;

-- Anyone can read matches
CREATE POLICY "Anyone can view matches"
  ON public.live_matches FOR SELECT
  USING (true);

-- Only admins can insert
CREATE POLICY "Admins can insert matches"
  ON public.live_matches FOR INSERT
  WITH CHECK (is_admin());

-- Only admins can update
CREATE POLICY "Admins can update matches"
  ON public.live_matches FOR UPDATE
  USING (is_admin());

-- Only admins can delete
CREATE POLICY "Admins can delete matches"
  ON public.live_matches FOR DELETE
  USING (is_admin());

-- Auto-update updated_at
CREATE TRIGGER update_live_matches_updated_at
  BEFORE UPDATE ON public.live_matches
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Enable realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.live_matches;
