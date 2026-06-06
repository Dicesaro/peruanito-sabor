import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  HiArrowLeft, HiOutlineUsers, HiClipboardList, HiCollection,
  HiMail, HiPhone, HiUser, HiCalendar, HiLockClosed,
  HiEye, HiEyeOff, HiPlus, HiPencil, HiTrash, HiX,
  HiPhotograph, HiTag, HiCurrencyDollar, HiDocumentText,
  HiFolderOpen,
} from 'react-icons/hi'
import { useAuth } from '../context/AuthContext'
import {
  fetchAllProductsWithCategory, fetchCategories, fetchProfiles,
  createProduct, updateProduct, deleteProduct, toggleAgotado,
  createCategory, updateCategory, deleteCategory,
} from '../servicios/db'
import { supabase } from '../lib/supabase'

const ADMIN_EMAILS = ['cesarluis4056@gmail.com', 'ortegareyescesar458@gmail.com']

const tabs = [
  { id: 'platos', label: 'Platos', icon: HiClipboardList },
  { id: 'categorias', label: 'Categorías', icon: HiCollection },
  { id: 'usuarios', label: 'Usuarios', icon: HiOutlineUsers },
]

// --- Admin Login ---
function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!email || !password) { setError('Completa todos los campos'); return }
    if (!ADMIN_EMAILS.includes(email.toLowerCase())) { setError('No tienes permisos de administrador'); return }

    setLoading(true)
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (signInError) { setError('Correo o contraseña incorrectos'); return }
  }

  return (
    <div className="min-h-screen bg-brand-50 flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-brand-100">
          <div className="text-center mb-6">
            <div className="w-14 h-14 rounded-full bg-brand-50 flex items-center justify-center mx-auto mb-3">
              <HiLockClosed className="text-xl text-brand-500" />
            </div>
            <h1 className="text-xl font-bold text-gray-800 font-heading">Panel Admin</h1>
            <p className="text-gray-500 text-sm mt-1">Ingresa tus credenciales</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-sm font-medium text-gray-600 mb-1.5">Correo electrónico</label>
              <div className="relative">
                <HiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input id="admin-email" type="email" placeholder="admin@correo.com" value={email}
                  onChange={(e) => setEmail(e.target.value)} autoComplete="email"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 bg-brand-50/50 text-sm" />
              </div>
            </div>
            <div>
              <label htmlFor="admin-password" className="block text-sm font-medium text-gray-600 mb-1.5">Contraseña</label>
              <div className="relative">
                <HiLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input id="admin-password" type={showPassword ? 'text' : 'password'} placeholder="••••••" value={password}
                  onChange={(e) => setPassword(e.target.value)} autoComplete="current-password"
                  className="w-full pl-10 pr-12 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 bg-brand-50/50 text-sm" />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                  aria-label={showPassword ? 'Ocultar' : 'Mostrar'}>
                  {showPassword ? <HiEyeOff /> : <HiEye />}
                </button>
              </div>
            </div>
            {error && (
              <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                className="text-red-500 text-sm text-center bg-red-50 py-2.5 rounded-xl" role="alert">
                {error}
              </motion.p>
            )}
            <button type="submit" disabled={loading}
              className="w-full bg-brand-500 hover:bg-brand-600 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl transition-all shadow-md text-base">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Ingresando...
                </span>
              ) : 'Ingresar'}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  )
}

// --- Modal backdrop ---
function Modal({ open, onClose, title, children }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 font-heading">{title}</h2>
          <button onClick={onClose} className="p-2 -mr-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-100 transition">
            <HiX className="text-xl" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </motion.div>
    </div>
  )
}

// --- Dish Form (create/edit) ---
function DishForm({ product, categories, onSave, onCancel }) {
  const [name, setName] = useState(product?.name || '')
  const [price, setPrice] = useState(product?.price?.toString() || '')
  const [image, setImage] = useState(product?.image || '')
  const [categorySlug, setCategorySlug] = useState(product?.categorySlug || '')
  const [descripcion, setDescripcion] = useState(product?.desc || '')
  const [agotado, setAgotado] = useState(product?.agotado || false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!name.trim() || !price || !categorySlug) {
      setError('Nombre, precio y categoría son obligatorios')
      return
    }
    const parsedPrice = parseFloat(price)
    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      setError('Precio inválido')
      return
    }
    setSaving(true)
    try {
      await onSave({ name: name.trim(), price: parsedPrice, image: image.trim(), descripcion: descripcion.trim(), categorySlug, agotado })
      onCancel()
    } catch (err) {
      setError(err.message || 'Error al guardar')
    }
    setSaving(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">Nombre</label>
        <div className="relative">
          <HiTag className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Ej: Ceviche Clásico" value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 bg-brand-50/50 text-sm" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Precio (S/)</label>
          <div className="relative">
            <HiCurrencyDollar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="number" step="0.01" min="0" placeholder="0.00" value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 bg-brand-50/50 text-sm" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Categoría</label>
          <div className="relative">
            <HiFolderOpen className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <select value={categorySlug} onChange={(e) => setCategorySlug(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 bg-brand-50/50 text-sm appearance-none">
              <option value="">Seleccionar</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">URL de imagen</label>
        <div className="relative">
          <HiPhotograph className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="url" placeholder="https://ejemplo.com/imagen.jpg" value={image}
            onChange={(e) => setImage(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 bg-brand-50/50 text-sm" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">Descripción</label>
        <div className="relative">
          <HiDocumentText className="absolute left-3.5 top-3.5 text-gray-400" />
          <textarea placeholder="Breve descripción del plato" value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)} rows={3}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 bg-brand-50/50 text-sm resize-none" />
        </div>
      </div>
      <div className="flex items-center justify-between py-3 px-4 rounded-xl bg-gray-50 border border-gray-100">
        <div>
          <p className="text-sm font-semibold text-gray-700">Agotado</p>
          <p className="text-xs text-gray-400">Ocultar de la carta principal</p>
        </div>
        <button type="button" onClick={() => setAgotado(!agotado)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${agotado ? 'bg-red-400' : 'bg-green-300'}`}>
          <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${agotado ? 'translate-x-6' : 'translate-x-1'}`} />
        </button>
      </div>
      {error && <p className="text-red-500 text-sm bg-red-50 py-2.5 px-4 rounded-xl">{error}</p>}
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel}
          className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition">
          Cancelar
        </button>
        <button type="submit" disabled={saving}
          className="flex-1 bg-brand-500 hover:bg-brand-600 disabled:opacity-60 text-white font-bold py-3 rounded-xl transition text-sm">
          {saving ? 'Guardando...' : product ? 'Guardar cambios' : 'Crear plato'}
        </button>
      </div>
    </form>
  )
}

// --- Category Form (create/edit) ---
function CategoryForm({ category, onSave, onCancel }) {
  const [name, setName] = useState(category?.name || '')
  const [slug, setSlug] = useState(category?.slug || '')
  const [image, setImage] = useState(category?.image || '')
  const [descripcion, setDescripcion] = useState(category?.desc || '')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const handleNameChange = (val) => {
    setName(val)
    if (!category) setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!name.trim() || !slug.trim()) { setError('Nombre y slug son obligatorios'); return }
    setSaving(true)
    try {
      await onSave({ name: name.trim(), slug: slug.trim().toLowerCase(), image: image.trim(), descripcion: descripcion.trim() })
      onCancel()
    } catch (err) {
      setError(err.message || 'Error al guardar')
    }
    setSaving(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">Nombre</label>
        <div className="relative">
          <HiTag className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Ej: Entradas" value={name}
            onChange={(e) => handleNameChange(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 bg-brand-50/50 text-sm" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">Slug</label>
        <div className="relative">
          <HiFolderOpen className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="entradas" value={slug}
            onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 bg-brand-50/50 text-sm" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">URL de imagen</label>
        <div className="relative">
          <HiPhotograph className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="url" placeholder="https://ejemplo.com/categoria.jpg" value={image}
            onChange={(e) => setImage(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 bg-brand-50/50 text-sm" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">Descripción</label>
        <div className="relative">
          <HiDocumentText className="absolute left-3.5 top-3.5 text-gray-400" />
          <textarea placeholder="Descripción de la categoría" value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)} rows={3}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 bg-brand-50/50 text-sm resize-none" />
        </div>
      </div>
      {error && <p className="text-red-500 text-sm bg-red-50 py-2.5 px-4 rounded-xl">{error}</p>}
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel}
          className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition">
          Cancelar
        </button>
        <button type="submit" disabled={saving}
          className="flex-1 bg-brand-500 hover:bg-brand-600 disabled:opacity-60 text-white font-bold py-3 rounded-xl transition text-sm">
          {saving ? 'Guardando...' : category ? 'Guardar cambios' : 'Crear categoría'}
        </button>
      </div>
    </form>
  )
}

// --- Delete confirmation ---
function DeleteConfirm({ title, message, onConfirm, onCancel, saving }) {
  return (
    <div>
      <div className="flex items-center justify-center w-14 h-14 rounded-full bg-red-50 mx-auto mb-4">
        <HiTrash className="text-2xl text-red-400" />
      </div>
      <h3 className="text-lg font-bold text-gray-800 text-center font-heading mb-2">{title}</h3>
      <p className="text-gray-500 text-sm text-center mb-6">{message}</p>
      <div className="flex gap-3">
        <button onClick={onCancel}
          className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition">
          Cancelar
        </button>
        <button onClick={onConfirm} disabled={saving}
          className="flex-1 bg-red-500 hover:bg-red-600 disabled:opacity-60 text-white font-bold py-3 rounded-xl transition text-sm">
          {saving ? 'Eliminando...' : 'Eliminar'}
        </button>
      </div>
    </div>
  )
}

// --- Main Admin Panel ---
export default function AdminPanel() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('platos')
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [profiles, setProfiles] = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(null)
  const [selected, setSelected] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [togglingAgotado, setTogglingAgotado] = useState(null)

  const isAdminEmail = user && ADMIN_EMAILS.includes(user.email?.toLowerCase())

  const loadData = async () => {
    setLoading(true)
    const [products, categories, profiles] = await Promise.all([
      fetchAllProductsWithCategory(),
      fetchCategories(),
      fetchProfiles(),
    ])
    setProducts(products)
    setCategories(categories)
    setProfiles(profiles)
    setLoading(false)
  }

  useEffect(() => {
    if (!user || !isAdminEmail) return
    loadData()
  }, [user, isAdminEmail])

  if (!user) return <AdminLogin />
  if (!isAdminEmail) {
    return (
      <div className="min-h-screen bg-brand-50 flex flex-col items-center justify-center px-4 gap-4">
        <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center">
          <HiLockClosed className="text-3xl text-red-400" />
        </div>
        <h1 className="text-xl font-bold text-gray-700 font-heading">Acceso Restringido</h1>
        <p className="text-gray-500 text-sm text-center max-w-xs">No tienes permisos de administrador.</p>
        <button onClick={() => { signOut(); navigate('/') }}
          className="bg-brand-500 hover:bg-brand-600 text-white font-bold px-6 py-3 rounded-full transition text-sm">
          Volver al inicio
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-brand-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-brand-100 sticky top-16 z-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-3 h-14">
            <button onClick={() => navigate(-1)}
              className="p-2 -ml-2 text-gray-500 hover:text-brand-600 rounded-xl hover:bg-brand-50 transition" aria-label="Volver">
              <HiArrowLeft className="text-xl" />
            </button>
            <h1 className="text-lg font-bold text-gray-800 font-heading flex-1">Panel Admin</h1>
            <button onClick={loadData}
              className="text-xs text-gray-400 hover:text-brand-600 px-3 py-1.5 rounded-lg hover:bg-brand-50 transition">
              Recargar
            </button>
          </div>
          <div className="flex gap-1 pb-1">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const count = tab.id === 'platos' ? products.length : tab.id === 'categorias' ? categories.length : profiles.length
              return (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-t-xl transition ${
                    activeTab === tab.id
                      ? 'bg-brand-50 text-brand-600 border-b-2 border-brand-500'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}>
                  <Icon className="text-base" />
                  {tab.label}
                  {count > 0 && (
                    <span className="text-xs bg-brand-100 text-brand-600 px-2 py-0.5 rounded-full font-bold">{count}</span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          {activeTab === 'platos' && (
            <motion.div key="platos" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
              <div className="flex justify-between items-center mb-4">
                <p className="text-gray-500 text-sm">{products.length} plato{products.length !== 1 ? 's' : ''}</p>
                <button onClick={() => { setSelected(null); setModal('dishForm') }}
                  className="bg-brand-500 hover:bg-brand-600 text-white font-bold px-5 py-2.5 rounded-xl transition text-sm flex items-center gap-1.5 shadow-md">
                  <HiPlus className="text-base" /> Agregar
                </button>
              </div>
              {loading ? (
                <div className="space-y-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="bg-white rounded-xl shadow-card p-4 flex gap-4 animate-pulse">
                      <div className="w-16 h-16 rounded-xl bg-gray-100" />
                      <div className="flex-1 space-y-2"><div className="h-4 bg-gray-100 rounded w-1/3" /><div className="h-3 bg-gray-100 rounded w-1/4" /><div className="h-3 bg-gray-100 rounded w-1/6" /></div>
                    </div>
                  ))}
                </div>
              ) : products.length === 0 ? (
                <div className="text-center py-20 text-gray-400">
                  <p className="text-base font-semibold text-gray-500">No hay platos registrados</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {products.map((product) => (
                    <div key={product.id} className="bg-white rounded-xl shadow-card border border-brand-100 p-4 flex gap-4 items-center">
                      <img src={product.image} alt={product.name} className={`w-16 h-16 object-cover rounded-xl flex-shrink-0 ${product.agotado ? 'grayscale opacity-50' : ''}`} />
                      <div className="flex-1 min-w-0">
                        <p className={`font-semibold ${product.agotado ? 'text-gray-400' : 'text-gray-800'}`}>{product.name}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className={`font-bold text-sm ${product.agotado ? 'text-gray-400' : 'text-brand-600'}`}>S/ {product.price.toFixed(2)}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${product.agotado ? 'bg-gray-100 text-gray-400' : 'bg-brand-50 text-brand-600'}`}>
                            {product.categoryName || product.categorySlug}
                          </span>
                          {product.agotado && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-50 text-red-400 font-semibold">Agotado</span>
                          )}
                        </div>
                        {product.desc && <p className={`text-xs mt-1 truncate ${product.agotado ? 'text-gray-300' : 'text-gray-400'}`}>{product.desc}</p>}
                        <div className="mt-2">
                          <button
                            onClick={async () => {
                              setTogglingAgotado(product.id)
                              try { await toggleAgotado(product.id, !product.agotado); await loadData() } catch {}
                              setTogglingAgotado(null)
                            }}
                            disabled={togglingAgotado === product.id}
                            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${product.agotado ? 'bg-red-300' : 'bg-green-300'}`}
                          >
                            <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-sm transition ${product.agotado ? 'translate-x-1' : 'translate-x-[18px]'}`} />
                          </button>
                          <span className={`ml-2 text-xs font-medium ${product.agotado ? 'text-red-400' : 'text-green-500'}`}>
                            {product.agotado ? 'Agotado' : 'Disponible'}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <button onClick={() => { setSelected(product); setModal('dishForm') }}
                          className="p-2.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-xl transition" aria-label="Editar">
                          <HiPencil className="text-lg" />
                        </button>
                        <button onClick={() => { setSelected(product); setModal('deleteDish') }}
                          className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition" aria-label="Eliminar">
                          <HiTrash className="text-lg" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'categorias' && (
            <motion.div key="categorias" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
              <div className="flex justify-between items-center mb-4">
                <p className="text-gray-500 text-sm">{categories.length} categoría{categories.length !== 1 ? 's' : ''}</p>
                <button onClick={() => { setSelected(null); setModal('categoryForm') }}
                  className="bg-brand-500 hover:bg-brand-600 text-white font-bold px-5 py-2.5 rounded-xl transition text-sm flex items-center gap-1.5 shadow-md">
                  <HiPlus className="text-base" /> Agregar
                </button>
              </div>
              {loading ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-white rounded-xl shadow-card p-4 animate-pulse">
                      <div className="h-4 bg-gray-100 rounded w-1/3" /><div className="h-3 bg-gray-100 rounded w-1/2 mt-2" />
                    </div>
                  ))}
                </div>
              ) : categories.length === 0 ? (
                <div className="text-center py-20 text-gray-400">
                  <p className="text-base font-semibold text-gray-500">No hay categorías registradas</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {categories.map((cat) => (
                    <div key={cat.id} className="bg-white rounded-xl shadow-card border border-brand-100 p-4 flex items-center gap-4">
                      {cat.image && <img src={cat.image} alt={cat.name} className="w-14 h-14 object-cover rounded-xl flex-shrink-0" />}
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-800">{cat.name}</p>
                        <p className="text-xs text-gray-400">/{cat.slug}</p>
                        {cat.desc && <p className="text-xs text-gray-400 mt-0.5 truncate">{cat.desc}</p>}
                      </div>
                      <div className="flex gap-1">
                        <button onClick={() => { setSelected(cat); setModal('categoryForm') }}
                          className="p-2.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-xl transition" aria-label="Editar">
                          <HiPencil className="text-lg" />
                        </button>
                        <button onClick={() => { setSelected(cat); setModal('deleteCategory') }}
                          className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition" aria-label="Eliminar">
                          <HiTrash className="text-lg" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'usuarios' && (
            <motion.div key="usuarios" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
              {loading ? (
                <div className="space-y-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-white rounded-xl shadow-card p-4 animate-pulse">
                      <div className="space-y-2"><div className="h-4 bg-gray-100 rounded w-1/3" /><div className="h-3 bg-gray-100 rounded w-1/2" /><div className="h-3 bg-gray-100 rounded w-1/4" /></div>
                    </div>
                  ))}
                </div>
              ) : profiles.length === 0 ? (
                <div className="text-center py-20 text-gray-400">
                  <p className="text-base font-semibold text-gray-500">No hay usuarios registrados</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {profiles.map((profile) => (
                    <div key={profile.id} className="bg-white rounded-xl shadow-card border border-brand-100 p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center flex-shrink-0">
                          <HiUser className="text-brand-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-gray-800 truncate">{profile.full_name || 'Sin nombre'}</p>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-0.5 text-xs text-gray-500">
                            <span className="flex items-center gap-1"><HiMail /> {profile.email || '—'}</span>
                            {profile.phone && <span className="flex items-center gap-1"><HiPhone /> {profile.phone}</span>}
                          </div>
                          <p className="text-[11px] text-gray-400 mt-1 flex items-center gap-1">
                            <HiCalendar />
                            {new Date(profile.created_at).toLocaleDateString('es-PE', {
                              day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit',
                            })}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Modals */}
      <Modal open={modal === 'dishForm'} onClose={() => setModal(null)} title={selected ? 'Editar plato' : 'Nuevo plato'}>
        <DishForm product={selected} categories={categories} onSave={async (data) => {
          if (selected) await updateProduct(selected.id, data)
          else await createProduct(data)
          await loadData()
        }} onCancel={() => setModal(null)} />
      </Modal>

      <Modal open={modal === 'categoryForm'} onClose={() => setModal(null)} title={selected ? 'Editar categoría' : 'Nueva categoría'}>
        <CategoryForm category={selected} onSave={async (data) => {
          if (selected) await updateCategory(selected.id, data)
          else await createCategory(data)
          await loadData()
        }} onCancel={() => setModal(null)} />
      </Modal>

      <Modal open={modal === 'deleteDish'} onClose={() => setModal(null)} title="Eliminar plato">
        <DeleteConfirm
          title="¿Eliminar este plato?"
          message={`Estás a punto de eliminar "${selected?.name}". Esta acción no se puede deshacer.`}
          saving={deleting}
          onConfirm={async () => {
            setDeleting(true)
            try { await deleteProduct(selected.id); await loadData() } catch {}
            setDeleting(false); setModal(null)
          }}
          onCancel={() => setModal(null)}
        />
      </Modal>

      <Modal open={modal === 'deleteCategory'} onClose={() => setModal(null)} title="Eliminar categoría">
        <DeleteConfirm
          title="¿Eliminar esta categoría?"
          message={`Estás a punto de eliminar "${selected?.name}". Los platos que usen esta categoría dejarán de mostrarse.`}
          saving={deleting}
          onConfirm={async () => {
            setDeleting(true)
            try { await deleteCategory(selected.id); await loadData() } catch {}
            setDeleting(false); setModal(null)
          }}
          onCancel={() => setModal(null)}
        />
      </Modal>
    </div>
  )
}
