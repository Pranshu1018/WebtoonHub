-- Add comic_slug column for easier access without joins
ALTER TABLE public.reading_progress 
ADD COLUMN comic_slug TEXT;

-- Update existing records
UPDATE public.reading_progress rp
SET comic_slug = c.slug
FROM public.comics c
WHERE rp.comic_id = c.id;

-- Make column not null
ALTER TABLE public.reading_progress 
ALTER COLUMN comic_slug SET NOT NULL;

-- Add index
CREATE INDEX idx_reading_progress_slug ON public.reading_progress(comic_slug);