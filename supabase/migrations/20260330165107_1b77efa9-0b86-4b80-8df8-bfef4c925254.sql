CREATE TABLE public.blocked_games (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  game_uid text NOT NULL UNIQUE,
  game_name text,
  provider_name text,
  reason text DEFAULT 'GAME NOT FOUND',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.blocked_games ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read blocked games"
ON public.blocked_games FOR SELECT
TO anon, authenticated
USING (true);