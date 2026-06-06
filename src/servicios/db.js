import { supabase } from '../lib/supabase'

export async function fetchCategories() {
  const { data, error } = await supabase
    .from('categorias')
    .select('id, slug, name, image, descripcion')
    .order('id')

  if (error) {
    console.error('Error al cargar categorías:', error)
    return []
  }

  return data.map((c) => ({ ...c, desc: c.descripcion }))
}

export async function fetchCategoryBySlug(slug) {
  const { data, error } = await supabase
    .from('categorias')
    .select('id, slug, name, image, descripcion')
    .eq('slug', slug)
    .single()

  if (error) {
    console.error('Error al cargar categoría:', error)
    return null
  }

  return { ...data, desc: data.descripcion }
}

export async function fetchProductsByCategory(slug) {
  const { data, error } = await supabase
    .from('comidas')
    .select('id, name, price, image, descripcion, agotado, categorias!inner(slug)')
    .eq('categorias.slug', slug)
    .order('id')

  if (error) {
    console.error('Error al cargar productos por categoría:', error)
    return []
  }

  return data.map((p) => ({
    id: p.id,
    name: p.name,
    price: p.price,
    image: p.image,
    desc: p.descripcion,
    agotado: p.agotado,
    categorySlug: p.categorias.slug,
  }))
}

export async function fetchAllProducts() {
  const { data, error } = await supabase
    .from('comidas')
    .select('id, name, price, image, descripcion, agotado, categorias!inner(slug)')
    .order('id')

  if (error) {
    console.error('Error al cargar todos los productos:', error)
    return []
  }

  return data.map((p) => ({
    id: p.id,
    name: p.name,
    price: p.price,
    image: p.image,
    desc: p.descripcion,
    agotado: p.agotado,
    categorySlug: p.categorias.slug,
  }))
}

export async function fetchAllProductsWithCategory() {
  const { data, error } = await supabase
    .from('comidas')
    .select('id, name, price, image, descripcion, agotado, categorias!inner(slug, name)')
    .order('id')

  if (error) {
    console.error('Error al cargar productos:', error)
    return []
  }

  return data.map((p) => ({
    id: p.id,
    name: p.name,
    price: p.price,
    image: p.image,
    desc: p.descripcion,
    agotado: p.agotado,
    categorySlug: p.categorias.slug,
    categoryName: p.categorias.name,
  }))
}

export async function fetchProfiles() {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, email, full_name, phone, created_at')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error al cargar perfiles:', error)
    return []
  }

  return data
}

export async function checkIsAdmin() {
  const { data: userData } = await supabase.auth.getUser()
  if (!userData?.user) return false

  const { data, error } = await supabase
    .from('profiles')
    .select('is_admin')
    .eq('id', userData.user.id)
    .maybeSingle()

  if (error || !data) return false
  return data.is_admin === true
}

export async function createProduct({ name, price, image, descripcion, categorySlug, agotado }) {
  const { data, error } = await supabase
    .from('comidas')
    .insert({ name, price, image, descripcion, categorias: categorySlug, agotado: agotado ?? false })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateProduct(id, { name, price, image, descripcion, categorySlug, agotado }) {
  const { data, error } = await supabase
    .from('comidas')
    .update({ name, price, image, descripcion, categorias: categorySlug, agotado })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function toggleAgotado(id, agotado) {
  const { data, error } = await supabase
    .from('comidas')
    .update({ agotado })
    .eq('id', id)
    .select('id, agotado')
    .single()

  if (error) throw error
  return data
}

export async function deleteProduct(id) {
  const { error } = await supabase
    .from('comidas')
    .delete()
    .eq('id', id)

  if (error) throw error
}

export async function createCategory({ name, slug, image, descripcion }) {
  const { data, error } = await supabase
    .from('categorias')
    .insert({ name, slug, image, descripcion })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateCategory(id, { name, slug, image, descripcion }) {
  const { data, error } = await supabase
    .from('categorias')
    .update({ name, slug, image, descripcion })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteCategory(id) {
  const { error } = await supabase
    .from('categorias')
    .delete()
    .eq('id', id)

  if (error) throw error
}
