-- Políticas RLS para escritura de administradores en comidas y categorias

-- Política: admins pueden insertar comidas
DROP POLICY IF EXISTS "Admin insert comidas" ON public.comidas;
CREATE POLICY "Admin insert comidas"
  ON public.comidas FOR INSERT
  TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin = true));

-- Política: admins pueden actualizar comidas
DROP POLICY IF EXISTS "Admin update comidas" ON public.comidas;
CREATE POLICY "Admin update comidas"
  ON public.comidas FOR UPDATE
  TO authenticated
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin = true))
  WITH CHECK (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin = true));

-- Política: admins pueden eliminar comidas
DROP POLICY IF EXISTS "Admin delete comidas" ON public.comidas;
CREATE POLICY "Admin delete comidas"
  ON public.comidas FOR DELETE
  TO authenticated
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin = true));

-- Política: admins pueden insertar categorias
DROP POLICY IF EXISTS "Admin insert categorias" ON public.categorias;
CREATE POLICY "Admin insert categorias"
  ON public.categorias FOR INSERT
  TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin = true));

-- Política: admins pueden actualizar categorias
DROP POLICY IF EXISTS "Admin update categorias" ON public.categorias;
CREATE POLICY "Admin update categorias"
  ON public.categorias FOR UPDATE
  TO authenticated
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin = true))
  WITH CHECK (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin = true));

-- Política: admins pueden eliminar categorias
DROP POLICY IF EXISTS "Admin delete categorias" ON public.categorias;
CREATE POLICY "Admin delete categorias"
  ON public.categorias FOR DELETE
  TO authenticated
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin = true));

-- Otorgar permisos de escritura a authenticated
GRANT INSERT, UPDATE, DELETE ON public.comidas TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.categorias TO authenticated;

-- Marcar admins conocidos (REEMPLAZA con los emails reales)
UPDATE public.profiles SET is_admin = true WHERE email IN ('cesarluis4056@gmail.com', 'ortegareyescesar458@gmail.com');
