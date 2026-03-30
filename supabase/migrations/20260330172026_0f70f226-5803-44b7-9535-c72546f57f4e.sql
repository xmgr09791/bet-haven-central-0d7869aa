
INSERT INTO storage.buckets (id, name, public) VALUES ('game-thumbnails', 'game-thumbnails', true);

CREATE POLICY "Public read game thumbnails" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'game-thumbnails');

CREATE POLICY "Service role upload game thumbnails" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'game-thumbnails');
