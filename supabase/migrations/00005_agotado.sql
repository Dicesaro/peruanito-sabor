-- Agregar columna agotado a comidas
ALTER TABLE public.comidas ADD COLUMN IF NOT EXISTS agotado BOOLEAN DEFAULT false;
