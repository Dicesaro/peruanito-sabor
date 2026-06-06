import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { HiMenu, HiX, HiShoppingCart, HiUser } from 'react-icons/hi'
import { useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

const ADMIN_EMAILS = ['cesarluis4056@gmail.com', 'ortegareyescesar458@gmail.com']

const sections = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'carta', label: 'Carta', route: '/carta' },
  { id: 'categorias', label: 'Categorías' },
  { id: 'promociones', label: 'Promociones' },
  { id: 'delivery', label: 'Delivery' },
  { id: 'contacto', label: 'Contacto' },
]

const springConfig = { type: 'spring', stiffness: 300, damping: 30 }

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [avatarError, setAvatarError] = useState({})
  const { totalItems, setCartOpen } = useCart()
  const { user, signOut } = useAuth()
  const isAdmin = user && ADMIN_EMAILS.includes(user.email?.toLowerCase())
  const navigate = useNavigate()
  const location = useLocation()

  const scrollTo = (id) => {
    setMenuOpen(false)
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 300)
    } else {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50 h-16">
      <div className="max-w-7xl mx-auto h-full px-4 flex items-center justify-between gap-2">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-xl text-brand-600 p-3 -ml-3 rounded-xl hover:bg-brand-50 transition"
          aria-label="Menú"
        >
          {menuOpen ? <HiX /> : <HiMenu />}
        </button>

        <button
          onClick={() => { navigate('/'); setMenuOpen(false) }}
          className="absolute left-1/2 -translate-x-1/2"
        >
          <span className="text-xl md:text-2xl font-extrabold text-brand-600 tracking-tight font-heading">
            Peruanito Sabor
          </span>
        </button>

        <div className="flex items-center gap-1">
          <div className="relative">
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="flex items-center gap-1.5 text-gray-600 hover:text-brand-600 p-3 -mr-3 rounded-xl hover:bg-brand-50 transition"
              aria-label={user ? 'Menú de usuario' : 'Iniciar sesión'}
            >
              {user?.user_metadata?.avatar_url && !avatarError[user.id] ? (
                <img
                  src={user.user_metadata.avatar_url}
                  alt="avatar"
                  onError={() =>
                    setAvatarError((prev) => ({ ...prev, [user.id]: true }))
                  }
                  className="w-8 h-8 rounded-full object-cover border-2 border-brand-200"
                />
              ) : (
                <HiUser className="text-xl" />
              )}
              <span className="text-sm font-medium hidden sm:inline truncate max-w-24">
                {user
                  ? user.user_metadata?.full_name ||
                    user.email?.split('@')[0] ||
                    user.email
                  : 'Cuenta'}
              </span>
            </button>

            <AnimatePresence>
              {userMenuOpen && (
                <>
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={springConfig}
                    className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-elevated border border-brand-100 py-2 z-50"
                  >
                    {user ? (
                      <>
                        <button
                          onClick={() => { navigate('/perfil'); setUserMenuOpen(false) }}
                          className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-brand-50 hover:text-brand-600 transition font-medium"
                        >
                          Ver Perfil
                        </button>
                        {isAdmin && (
                          <button
                            onClick={() => { navigate('/panel'); setUserMenuOpen(false) }}
                            className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-brand-50 hover:text-brand-600 transition font-medium"
                          >
                            Panel Admin
                          </button>
                        )}
                        <hr className="my-1 border-brand-50" />
                        <button
                          onClick={() => { signOut(); setUserMenuOpen(false) }}
                          className="w-full text-left px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition font-medium"
                        >
                          Cerrar Sesión
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => { navigate('/auth'); setUserMenuOpen(false) }}
                          className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-brand-50 hover:text-brand-600 transition font-medium"
                        >
                          Iniciar Sesión
                        </button>
                        <button
                          onClick={() => { navigate('/auth'); setUserMenuOpen(false) }}
                          className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-brand-50 hover:text-brand-600 transition font-medium"
                        >
                          Registrarse
                        </button>
                      </>
                    )}
                  </motion.div>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setUserMenuOpen(false)}
                  />
                </>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-1.5 text-gray-600 hover:text-brand-600 p-3 rounded-xl hover:bg-brand-50 transition"
            aria-label={`Carrito con ${totalItems} productos`}
          >
            <HiShoppingCart className="text-xl" />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[11px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-sm">
                {totalItems > 99 ? '99+' : totalItems}
              </span>
            )}
            <span className="text-sm font-medium hidden sm:inline">Carrito</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30, mass: 0.8 }}
              className="fixed top-0 left-0 h-full w-72 bg-white shadow-elevated z-40 pt-16"
            >
              <div className="flex flex-col py-4 px-2">
                {sections.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      setMenuOpen(false)
                      if (s.route) {
                        navigate(s.route)
                      } else {
                        scrollTo(s.id)
                      }
                    }}
                    className="text-left px-4 py-3.5 text-gray-700 hover:bg-brand-50 hover:text-brand-600 rounded-xl transition font-medium"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/30 z-30"
              onClick={() => setMenuOpen(false)}
            />
          </>
        )}
      </AnimatePresence>
    </nav>
  )
}
