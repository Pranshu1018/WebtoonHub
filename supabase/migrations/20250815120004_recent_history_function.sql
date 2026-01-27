-- Create function to get recent history
CREATE OR REPLACE FUNCTION public.get_recent_reading_history(user_uuid UUID, limit_count INTEGER DEFAULT 5)
RETURNS TABLE (
  comic_id UUID,
  comic_title TEXT,
  comic_slug TEXT,
  cover_image_url TEXT,
  episode_id UUID,
  episode_title TEXT,
  episode_number INTEGER,
  progress_percentage INTEGER,
  current_panel INTEGER,
  last_read_at TIMESTAMP WITH TIME ZONE
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    c.id AS comic_id,
    c.title AS comic_title,
    c.slug AS comic_slug,
    c.cover_image_url,
    e.id AS episode_id,
    e.title AS episode_title,
    e.episode_number,
    rp.progress_percentage,
    rp.current_panel,
    rp.last_read_at
  FROM public.reading_progress rp
  JOIN public.comics c ON rp.comic_id = c.id
  JOIN public.episodes e ON rp.episode_id = e.id
  WHERE rp.user_id = user_uuid
  ORDER BY rp.last_read_at DESC
  LIMIT limit_count;
END;
$$ LANGUAGE plpgsql;