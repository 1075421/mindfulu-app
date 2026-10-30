REVOKE ALL ON TABLE public.peer_story_receipts FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.peer_story_receipts TO service_role;
COMMENT ON TABLE public.peer_story_receipts IS 'Service-only private author receipt hashes and owner-reviewed requests. RLS intentionally has no public policies. Explicit revokes override platform default grants. Cascades on active story deletion.';