import { motion, AnimatePresence } from 'framer-motion'
import { HiX, HiMinus, HiPlus, HiTrash, HiShoppingCart } from 'react-icons/hi'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function CartDrawer() {
  const { items, cartOpen, setCartOpen, updateQuantity, removeItem, totalPrice, totalItems } = useCart()
  const navigate = useNavigate()

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/40 z-50"
            onClick={() => setCartOpen(false)}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 350, damping: 30, mass: 0.8 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-elevated z-50 flex flex-col"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-800">
                Carrito
                {totalItems > 0 && (
                  <span className="ml-1.5 text-sm font-medium text-gray-400">
                    ({totalItems})
                  </span>
                )}
              </h2>
              <button
                onClick={() => setCartOpen(false)}
                className="p-2 -mr-2 text-gray-400 hover:text-gray-700 rounded-xl hover:bg-gray-100 transition"
                aria-label="Cerrar carrito"
              >
                <HiX className="text-xl" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                  <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center mb-4">
                    <HiShoppingCart className="text-3xl text-gray-300" />
                  </div>
                  <p className="text-base font-semibold text-gray-500">Tu carrito está vacío</p>
                  <p className="text-sm mt-1">Agrega productos para comenzar</p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3 bg-brand-50 rounded-xl p-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-800 text-sm truncate">
                          {item.name}
                        </h3>
                        <p className="text-brand-600 font-bold text-sm mt-0.5">
                          S/ {item.price.toFixed(2)}
                        </p>
                        <div className="flex items-center gap-2 mt-2.5">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition active:scale-90"
                            aria-label="Disminuir cantidad"
                          >
                            <HiMinus className="text-xs" />
                          </button>
                          <span className="w-8 text-center font-semibold text-sm">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 rounded-full bg-brand-200 flex items-center justify-center hover:bg-brand-300 transition active:scale-90"
                            aria-label="Aumentar cantidad"
                          >
                            <HiPlus className="text-xs" />
                          </button>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="ml-auto p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                            aria-label={`Eliminar ${item.name}`}
                          >
                            <HiTrash />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-gray-100 px-5 py-4 bg-white">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-base font-semibold text-gray-700">Total</span>
                  <span className="text-xl md:text-2xl font-bold text-brand-600">
                    S/ {totalPrice.toFixed(2)}
                  </span>
                </div>
                <button
                  onClick={() => { setCartOpen(false); navigate('/checkout') }}
                  className="w-full bg-brand-500 hover:bg-brand-600 active:scale-[0.98] text-white font-bold py-3.5 rounded-xl transition-all shadow-md text-base"
                >
                  Ir a Pagar
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
