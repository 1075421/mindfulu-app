-- STAGED ONLY: Apply with the database migration tool at a separately approved
-- frontend release cutover. Not applied: published legacy clients still need INSERT/id.
REVOKE INSERT ON public.peer_stories FROM anon, authenticated;
REVOKE SELECT ON public.peer_stories FROM anon, authenticated;
GRANT SELECT (report_ref, body, topic, created_at, status) ON public.peer_stories TO anon, authenticated;
-- Keep RLS: approved-only SELECT. Pending-only INSERT policy remains defense in depth,
-- but no direct public INSERT privilege remains. Controlled function creates receipts.