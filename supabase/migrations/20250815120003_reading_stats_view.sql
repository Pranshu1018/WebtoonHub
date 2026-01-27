-- Create view for reading stats
CREATE OR REPLACE VIEW public.reading_stats AS
SELECT 
  user_id,
  COUNT(DISTINCT comic_id) AS comics_read,
  COUNT(*) AS episodes_read,
  SUM(CASE WHEN progress_percentage >= 100 THEN 1 ELSE 0 END) AS episodes_completed,
  MAX(last_read_at) AS last_reading_activity
FROM public.reading_progress
GROUP BY user_id;

-- Create policy for the view
CREATE POLICY "Users can view their own stats" 
ON public.reading_stats 
FOR SELECT 
USING (auth.uid() = user_id);