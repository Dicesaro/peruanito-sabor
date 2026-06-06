-- 1. Asegurar que RLS está habilitado
ALTER TABLE public.categorias ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comidas ENABLE ROW LEVEL SECURITY;

-- 2. Eliminar políticas duplicadas
DROP POLICY IF EXISTS "Permitir lectura de categorias a todos" ON public.categorias;
DROP POLICY IF EXISTS "Permitir lectura de comidas a todos" ON public.comidas;
DROP POLICY IF EXISTS "Permitir lectura pública de categorías" ON public.categorias;
DROP POLICY IF EXISTS "Permitir lectura pública de comidas" ON public.comidas;

-- 3. Crear política única por tabla
CREATE POLICY "Lectura pública categorias"
  ON public.categorias FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Lectura pública comidas"
  ON public.comidas FOR SELECT
  TO public
  USING (true);

-- 4. Garantizar permiso directo como respaldo
GRANT SELECT ON public.categorias TO anon, authenticated;
GRANT SELECT ON public.comidas TO anon, authenticated;
