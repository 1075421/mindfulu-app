CREATE TABLE public.peer_stories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  body text NOT NULL,
  topic text NOT NULL DEFAULT 'General',
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now(),
  reviewed_at timestamptz
);

GRANT SELECT, INSERT ON public.peer_stories TO anon, authenticated;
GRANT ALL ON public.peer_stories TO service_role;

ALTER TABLE public.peer_stories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read approved stories" ON public.peer_stories
  FOR SELECT TO anon, authenticated USING (status = 'approved');

CREATE POLICY "Anyone can submit a pending story" ON public.peer_stories
  FOR INSERT TO anon, authenticated WITH CHECK (status = 'pending' AND reviewed_at IS NULL);

CREATE OR REPLACE FUNCTION public.validate_peer_story()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  NEW.body := btrim(NEW.body);
  IF char_length(NEW.body) < 20 OR char_length(NEW.body) > 2000 THEN
    RAISE EXCEPTION 'Story must be between 20 and 2000 characters';
  END IF;
  IF NEW.topic NOT IN ('General','Anxiety','Stress','Loneliness','Depression','Neurodiversity','Academics','Relationships','Sleep') THEN
    RAISE EXCEPTION 'Invalid topic';
  END IF;
  IF NEW.status NOT IN ('pending','approved','rejected') THEN
    RAISE EXCEPTION 'Invalid status';
  END IF;
  RETURN NEW;
END $$;

CREATE TRIGGER peer_stories_validate BEFORE INSERT OR UPDATE ON public.peer_stories
  FOR EACH ROW EXECUTE FUNCTION public.validate_peer_story();

CREATE INDEX peer_stories_status_created_idx ON public.peer_stories (status, created_at DESC);