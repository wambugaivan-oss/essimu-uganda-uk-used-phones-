-- Harden function name resolution without changing function logic or privileges.
-- pg_catalog is first; public remains available for existing application tables
-- and pgvector operators; pg_temp is last so temporary objects cannot shadow them.
ALTER FUNCTION next_auth.uid()
  SET search_path = pg_catalog, next_auth, pg_temp;

ALTER FUNCTION public.get_page_parents(bigint)
  SET search_path = pg_catalog, public, pg_temp;

ALTER FUNCTION public.match_documents(vector, integer, jsonb)
  SET search_path = pg_catalog, public, pg_temp;

ALTER FUNCTION public.match_page_sections(vector, double precision, integer, integer)
  SET search_path = pg_catalog, public, pg_temp;

ALTER FUNCTION public.set_updated_at()
  SET search_path = pg_catalog, public, pg_temp;
