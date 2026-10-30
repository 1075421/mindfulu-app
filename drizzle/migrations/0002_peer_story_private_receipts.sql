ALTER TABLE public.peer_stories ADD COLUMN report_ref uuid NOT NULL DEFAULT gen_random_uuid();
CREATE UNIQUE INDEX peer_stories_report_ref_idx ON public.peer_stories(report_ref);
CREATE INDEX peer_stories_status_cursor_idx ON public.peer_stories(status, created_at, id);
CREATE TABLE public.peer_story_receipts (
 story_id uuid PRIMARY KEY REFERENCES public.peer_stories(id) ON DELETE CASCADE,
 receipt_hash text NOT NULL UNIQUE,
 acknowledged_at timestamptz NOT NULL DEFAULT now(),
 requested_action text,
 requested_at timestamptz
);
GRANT ALL ON public.peer_story_receipts TO service_role;
ALTER TABLE public.peer_story_receipts ENABLE ROW LEVEL SECURITY;
CREATE OR REPLACE FUNCTION public.validate_peer_story() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$
BEGIN
 NEW.body := btrim(NEW.body);
 IF char_length(NEW.body) < 20 OR char_length(NEW.body) > 2000 THEN RAISE EXCEPTION 'Story must be between 20 and 2000 characters'; END IF;
 IF NEW.body ~* '[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}' OR NEW.body ~ '(\+?[0-9][0-9\s().-]{8,}[0-9])' THEN RAISE EXCEPTION 'Remove contact details'; END IF;
 IF NEW.topic NOT IN ('General','Anxiety','Stress','Loneliness','Depression','Neurodiversity','Academics','Relationships','Sleep') THEN RAISE EXCEPTION 'Invalid topic'; END IF;
 IF NEW.status NOT IN ('pending','approved','rejected') THEN RAISE EXCEPTION 'Invalid status'; END IF;
 RETURN NEW;
END $$;
CREATE FUNCTION public.submit_peer_story(story_body text, story_topic text, receipt_hash text, acknowledged boolean) RETURNS void LANGUAGE plpgsql SET search_path=public AS $$
DECLARE existing_body text; existing_topic text; new_id uuid;
BEGIN
 IF acknowledged IS DISTINCT FROM true OR receipt_hash IS NULL OR receipt_hash !~ '^[a-f0-9]{64}$' THEN RAISE EXCEPTION 'Invalid submission'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(receipt_hash, 0));
 SELECT s.body,s.topic INTO existing_body,existing_topic FROM public.peer_story_receipts r JOIN public.peer_stories s ON s.id=r.story_id WHERE r.receipt_hash=submit_peer_story.receipt_hash;
 IF FOUND THEN
  IF existing_body IS DISTINCT FROM btrim(story_body) OR existing_topic IS DISTINCT FROM story_topic THEN RAISE EXCEPTION 'Conflicting retry'; END IF;
  RETURN;
 END IF;
 INSERT INTO public.peer_stories(body,topic,status,reviewed_at) VALUES(story_body,story_topic,'pending',NULL) RETURNING id INTO new_id;
 INSERT INTO public.peer_story_receipts(story_id,receipt_hash) VALUES(new_id,submit_peer_story.receipt_hash);
END $$;
REVOKE ALL ON FUNCTION public.submit_peer_story(text,text,text,boolean) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.submit_peer_story(text,text,text,boolean) TO service_role;
CREATE FUNCTION public.request_peer_story_removal(receipt_hash text, requested text) RETURNS void LANGUAGE plpgsql SET search_path=public AS $$
BEGIN
 IF receipt_hash IS NULL OR receipt_hash !~ '^[a-f0-9]{64}$' OR requested IS NULL OR requested NOT IN ('unpublish','delete') THEN RAISE EXCEPTION 'Invalid request'; END IF;
 UPDATE public.peer_story_receipts r SET requested_action=requested,requested_at=now() WHERE r.receipt_hash=request_peer_story_removal.receipt_hash AND r.requested_action IS DISTINCT FROM requested;
END $$;
REVOKE ALL ON FUNCTION public.request_peer_story_removal(text,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.request_peer_story_removal(text,text) TO service_role;
CREATE FUNCTION public.owner_story_page(queue text, after_time timestamptz DEFAULT NULL, after_id uuid DEFAULT NULL) RETURNS TABLE(id uuid,body text,topic text,status text,created_at timestamptz,report_ref uuid,requested_action text) LANGUAGE sql STABLE SET search_path=public AS $$
 SELECT s.id,s.body,s.topic,s.status,s.created_at,s.report_ref,r.requested_action FROM public.peer_stories s LEFT JOIN public.peer_story_receipts r ON r.story_id=s.id
 WHERE ((queue='requests' AND r.requested_action IS NOT NULL) OR s.status=queue)
 AND (after_time IS NULL OR (s.created_at,s.id)>(after_time,after_id))
 ORDER BY s.created_at,s.id LIMIT 51;
$$;
REVOKE ALL ON FUNCTION public.owner_story_page(text,timestamptz,uuid) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.owner_story_page(text,timestamptz,uuid) TO service_role;
COMMENT ON TABLE public.peer_story_receipts IS 'Private author receipt hashes and owner-reviewed removal requests. No public access. Removed with active story deletion. Legacy submissions have no receipt.';