DROP POLICY IF EXISTS "capabilities readable" ON public.capabilities;
CREATE POLICY "capabilities readable" ON public.capabilities
  FOR SELECT TO authenticated
  USING (public.is_roster_member());

DROP POLICY IF EXISTS "roles readable" ON public.roles;
CREATE POLICY "roles readable" ON public.roles
  FOR SELECT TO authenticated
  USING (public.is_roster_member());

DROP POLICY IF EXISTS "role caps readable" ON public.role_capabilities;
CREATE POLICY "role caps readable" ON public.role_capabilities
  FOR SELECT TO authenticated
  USING (public.is_roster_member());