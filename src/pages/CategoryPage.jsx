import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiArrowLeft, HiShoppingCart } from 'react-icons/hi'
import { useCart } from '../context/CartContext'
import { fetchCategoryBySlug, fetchProductsByCategory } from '../servicios/db'

function Skeleton() {
  return (
    <div className="min-h-screen bg-brand-50">
      <div className="h-56 md:h-72 bg-gray-200 animate-pulse" />
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white rounded-2xl shadow-card overflow-hidden">
              <div className="h-40 bg-gray-100 animate-pulse" />
              <div className="p-4 space-y-3">
                <div className="h-4 bg-gray-100 rounded animate-pulse w-3/4" />
                <div className="h-3 bg-gray-100 rounded animate-pulse w-full" />
                <div className="flex justify-between items-center">
                  <div className="h-5 bg-gray-100 rounded animate-pulse w-20" />
                  <div className="h-10 w-10 bg-gray-100 rounded-full animate-pulse" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function CategoryPage() {
  const { slug } = useParams()
  const { addItem } = useCart()
  const [info, setInfo] = useState(null)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    Promise.all([
      fetchCategoryBySlug(slug),
      fetchProductsByCategory(slug),
    ]).then(([category, products]) => {
      setInfo(category)
      setProducts(products)
      setLoading(false)
    })
  }, [slug])

  if (loading) return <Skeleton />

  if (!info) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-brand-50 gap-4 px-4">
        <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center">
          <HiShoppingCart className="text-3xl text-gray-300" />
        </div>
        <h1 className="text-xl font-bold text-gray-700">Categoría no encontrada</h1>
        <p className="text-gray-500 text-sm">La categoría que buscas no existe</p>
        <Link
          to="/"
          className="bg-brand-500 hover:bg-brand-600 active:scale-95 text-white font-bold px-6 py-3 rounded-full transition text-sm"
        >
          Volver al inicio
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-brand-50">
      <div className="relative h-52 md:h-72 overflow-hidden">
        <img
          src={info.image}
          alt={info.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex flex-col items-center justify-end pb-10 px-4">
          <motion.h1
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="text-3xl md:text-5xl font-bold text-white font-heading"
          >
            {info.name}
          </motion.h1>
          {info.desc && (
            <motion.p
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.4 }}
              className="text-sm md:text-lg text-brand-200 mt-1.5"
            >
              {info.desc}
            </motion.p>
          )}
        </div>
        <Link
          to="/"
          className="absolute top-4 left-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2.5 rounded-full transition"
          aria-label="Volver al inicio"
        >
          <HiArrowLeft className="text-lg" />
        </Link>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 md:py-10">
        {products.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <p className="text-base">No hay productos en esta categoría</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {products.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.35 }}
                className="bg-white rounded-2xl shadow-card border border-brand-100 overflow-hidden hover:shadow-card-hover transition-shadow"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className={`w-full h-40 object-cover ${product.agotado ? 'grayscale opacity-50' : ''}`}
                    loading="lazy"
                  />
                  {product.agotado && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="bg-black/60 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm tracking-wide">
                        AGOTADO
                      </span>
                    </div>
                  )}
                </div>
                <div className={`p-4 ${product.agotado ? 'opacity-50' : ''}`}>
                  <h3 className={`font-bold text-sm ${product.agotado ? 'text-gray-400' : 'text-gray-800'}`}>{product.name}</h3>
                  {product.desc && (
                    <p className={`text-xs mt-1 line-clamp-2 ${product.agotado ? 'text-gray-300' : 'text-gray-500'}`}>
                      {product.desc}
                    </p>
                  )}
                  <div className="flex items-center justify-between mt-3">
                    <span className={`text-lg font-bold ${product.agotado ? 'text-gray-400' : 'text-brand-600'}`}>
                      S/ {product.price.toFixed(2)}
                    </span>
                    <button
                      onClick={() => !product.agotado && addItem(product)}
                      disabled={product.agotado}
                      className={`p-2.5 rounded-full transition shadow-sm ${
                        product.agotado
                          ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          : 'bg-brand-500 hover:bg-brand-600 active:scale-90 text-white'
                      }`}
                      aria-label={`Agregar ${product.name} al carrito`}
                    >
                      <HiShoppingCart className="text-base" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
