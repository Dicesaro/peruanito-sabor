-- Agregar columna is_admin a profiles
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS is_admin BOOLEAN DEFAULT false;

-- Política: solo admins pueden ver is_admin = true (opcional pero más seguro)
-- Política: cualquier authenticated puede leer perfiles (ya existe)
-- La verificación de admin se hace desde el cliente contra el campo is_admin

-- Marcarte como admin (REEMPLAZA con tu email)
-- UPDATE public.profiles SET is_admin = true WHERE email = 'tu@email.com';
