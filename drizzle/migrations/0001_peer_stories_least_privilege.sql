REVOKE UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER ON TABLE public.peer_stories FROM anon, authenticated;
GRANT SELECT, INSERT ON TABLE public.peer_stories TO anon, authenticated;
GRANT ALL ON TABLE public.peer_stories TO service_role;
ALTER TABLE public.peer_stories ENABLE ROW LEVEL SECURITY;
COMMENT ON TABLE public.peer_stories IS 'Owner-managed retention with no automatic expiry. Public reads approved rows and submits pending rows only. Owner unpublishing retains rejected text; authorized permanent deletion erases the active row, not provider logs or backups.';