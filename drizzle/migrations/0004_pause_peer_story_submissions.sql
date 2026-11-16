DROP POLICY IF EXISTS "Anyone can submit a pending story" ON public.peer_stories;
REVOKE INSERT ON public.peer_stories FROM anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.submit_peer_story(text, text, text, boolean) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.validate_peer_story()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
BEGIN
 IF TG_OP = 'INSERT' THEN RAISE EXCEPTION 'Peer-story submissions are temporarily unavailable'; END IF;
 NEW.body := btrim(NEW.body);
 IF char_length(NEW.body) < 20 OR char_length(NEW.body) > 2000 THEN RAISE EXCEPTION 'Story must be between 20 and 2000 characters'; END IF;
 IF NEW.body ~* '[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}' OR NEW.body ~ '(\+?[0-9][0-9\s().-]{8,}[0-9])' THEN RAISE EXCEPTION 'Remove contact details'; END IF;
 IF NEW.topic NOT IN ('General','Anxiety','Stress','Loneliness','Depression','Neurodiversity','Academics','Relationships','Sleep') THEN RAISE EXCEPTION 'Invalid topic'; END IF;
 IF NEW.status NOT IN ('pending','approved','rejected') THEN RAISE EXCEPTION 'Invalid status'; END IF;
 RETURN NEW;
END $function$;