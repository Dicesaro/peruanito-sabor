import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiArrowLeft, HiMinus, HiPlus, HiTrash, HiCheck, HiLocationMarker, HiPhone, HiUser, HiClipboardList, HiLockClosed } from 'react-icons/hi'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function CheckoutPage() {
  const { items, updateQuantity, removeItem, totalPrice, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState(user?.user_metadata?.full_name || '')
  const [phone, setPhone] = useState(user?.user_metadata?.phone || '')
  const [address, setAddress] = useState('')
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(!user)

  if (!user) {
    return (
      <div className="min-h-screen bg-brand-50 relative">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6 items-start pointer-events-none select-none">
            <div className="bg-white/50 rounded-2xl shadow-card border-l-2 border-r-2 border-dashed border-brand-100 p-5 blur-sm">
              <div className="text-center mb-4">
                <p className="text-xs text-gray-400 font-mono uppercase tracking-widest">Peruanito Sabor</p>
              </div>
              <div className="border-t-2 border-dashed border-gray-200 mb-4" />
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-3 pb-3 mb-3 border-b border-dashed border-gray-100">
                  <div className="w-14 h-14 rounded-lg bg-gray-100" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 bg-gray-100 rounded w-2/3" />
                    <div className="h-3 bg-gray-100 rounded w-1/4" />
                  </div>
                </div>
              ))}
              <div className="border-t-2 border-dashed border-gray-300 my-4" />
              <div className="h-5 bg-gray-100 rounded w-1/3 ml-auto" />
            </div>
            <div className="bg-white/50 rounded-2xl shadow-card border border-brand-100 p-5 blur-sm space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-12 bg-gray-100 rounded-xl" />
              ))}
              <div className="h-14 bg-gray-100 rounded-xl mt-2" />
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="bg-white rounded-3xl shadow-elevated p-8 max-w-sm w-full text-center"
          >
            <div className="w-16 h-16 rounded-full bg-brand-50 flex items-center justify-center mx-auto mb-4">
              <HiLockClosed className="text-2xl text-brand-500" />
            </div>
            <h2 className="text-xl font-bold text-gray-800 font-heading mb-2">
              Inicia Sesión
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              Necesitas iniciar sesión para poder confirmar tu pedido.
            </p>
            <button
              onClick={() => navigate('/auth')}
              className="w-full bg-brand-500 hover:bg-brand-600 active:scale-[0.98] text-white font-bold py-3.5 rounded-xl transition-all shadow-md text-base mb-3"
            >
              Iniciar Sesión
            </button>
            <button
              onClick={() => navigate('/')}
              className="w-full text-gray-500 hover:text-gray-700 font-medium py-2 text-sm transition"
            >
              Seguir comprando
            </button>
          </motion.div>
        </motion.div>
      </div>
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name || !phone || !address) return
    setSubmitted(true)

    setTimeout(() => {
      clearCart()
      navigate('/')
    }, 3000)
  }

  if (items.length === 0 && !submitted) {
    return (
      <div className="min-h-screen bg-brand-50 flex flex-col items-center justify-center px-4 gap-4">
        <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center">
          <HiClipboardList className="text-3xl text-gray-300" />
        </div>
        <h1 className="text-xl font-bold text-gray-700">Tu carrito está vacío</h1>
        <p className="text-gray-500 text-sm">Agrega productos antes de pagar</p>
        <Link
          to="/carta"
          className="bg-brand-500 hover:bg-brand-600 text-white font-bold px-6 py-3 rounded-full transition text-sm"
        >
          Ver Carta
        </Link>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-brand-50 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-sm"
        >
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
            <HiCheck className="text-3xl text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 font-heading mb-2">
            ¡Pedido Confirmado!
          </h1>
          <p className="text-gray-500 text-sm mb-2">
            Hemos recibido tu pedido. Te contactaremos al <strong>{phone}</strong> para confirmar la entrega.
          </p>
          <p className="text-gray-400 text-xs">Redirigiendo al inicio...</p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-brand-50">
      <div className="bg-white shadow-sm border-b border-brand-100 sticky top-16 z-20">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 text-gray-500 hover:text-brand-600 rounded-xl hover:bg-brand-50 transition"
            aria-label="Volver"
          >
            <HiArrowLeft className="text-xl" />
          </button>
          <h1 className="text-lg font-bold text-gray-800 font-heading">Confirmar Pedido</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-card border-l-2 border-r-2 border-dashed border-brand-100 lg:sticky lg:top-28 ticket-scallop"
          >
            <div className="px-5 py-4">
              <div className="text-center mb-4">
                <p className="text-xs text-gray-400 font-mono uppercase tracking-widest">Peruanito Sabor</p>
                <p className="text-[10px] text-gray-300 font-mono mt-0.5">RUC: 99999999999</p>
              </div>

              <div className="border-t-2 border-dashed border-gray-200 mb-4" />

              <div className="space-y-3">
                {items.map((item, i) => (
                  <div key={item.id} className={`${i < items.length - 1 ? 'pb-3 border-b border-dashed border-gray-100' : ''}`}>
                    <div className="flex gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 object-cover rounded-lg flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-semibold text-gray-800 text-sm truncate">{item.name}</p>
                          <p className="font-bold text-gray-800 text-sm whitespace-nowrap">S/ {(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                        <p className="text-brand-600 font-bold text-xs mt-0.5">S/ {item.price.toFixed(2)} x {item.quantity}</p>
                        <div className="flex items-center gap-1.5 mt-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition active:scale-90"
                            aria-label="Disminuir"
                          >
                            <HiMinus className="text-xs" />
                          </button>
                          <span className="w-7 text-center font-semibold text-sm">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 rounded-full bg-brand-100 flex items-center justify-center hover:bg-brand-200 transition active:scale-90"
                            aria-label="Aumentar"
                          >
                            <HiPlus className="text-xs" />
                          </button>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="ml-1 p-1.5 text-red-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition"
                            aria-label="Eliminar"
                          >
                            <HiTrash className="text-sm" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t-2 border-dashed border-gray-300 my-4" />

              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800">Total</span>
                <span className="text-xl font-bold text-brand-600">S/ {totalPrice.toFixed(2)}</span>
              </div>

              <p className="text-[10px] text-gray-300 font-mono text-center mt-4 tracking-wider">
                Gracias por tu pedido
              </p>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-card border border-brand-100 p-5 space-y-4"
          >
            <h2 className="font-bold text-gray-800 flex items-center gap-2">
              <HiLocationMarker className="text-brand-500" />
              Datos de Entrega
            </h2>

            <div>
              <label htmlFor="checkout-name" className="block text-sm font-medium text-gray-600 mb-1.5">
                Nombre completo
              </label>
              <div className="relative">
                <HiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="checkout-name"
                  type="text"
                  placeholder="Tu nombre"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 bg-brand-50/50 text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="checkout-phone" className="block text-sm font-medium text-gray-600 mb-1.5">
                Teléfono
              </label>
              <div className="relative">
                <HiPhone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="checkout-phone"
                  type="tel"
                  placeholder="+51 999 000 000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 bg-brand-50/50 text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="checkout-address" className="block text-sm font-medium text-gray-600 mb-1.5">
                Dirección de entrega
              </label>
              <div className="relative">
                <HiLocationMarker className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="checkout-address"
                  type="text"
                  placeholder="Calle, número, referencia"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 bg-brand-50/50 text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="checkout-notes" className="block text-sm font-medium text-gray-600 mb-1.5">
                Notas adicionales <span className="text-gray-400 font-normal">(opcional)</span>
              </label>
              <textarea
                id="checkout-notes"
                placeholder="Ej: Dejar en recepción, tocar timbre..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 bg-brand-50/50 text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-brand-500 hover:bg-brand-600 active:scale-[0.98] text-white font-bold py-3.5 rounded-xl transition-all shadow-md text-base mt-2"
            >
              Confirmar Pedido — S/ {totalPrice.toFixed(2)}
            </button>

            <p className="text-xs text-gray-400 text-center">
              Al confirmar, te llamaremos al número proporcionado para coordinar la entrega.
            </p>
          </motion.form>
        </div>
      </div>
    </div>
  )
}
