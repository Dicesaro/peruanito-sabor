import { useState, useMemo, useEffect } from 'react'
import { motion } from 'framer-motion'
import { HiPlus, HiSearch, HiFilter } from 'react-icons/hi'
import { useCart } from '../context/CartContext'
import { fetchAllProducts, fetchCategories } from '../servicios/db'

export default function MenuPage() {
  const { addItem } = useCart()
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [categoryFilter, setCategoryFilter] = useState('todas')
  const [priceRange, setPriceRange] = useState([0, 100])
  const [search, setSearch] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    Promise.all([
      fetchAllProducts(),
      fetchCategories(),
    ]).then(([products, categories]) => {
      setProducts(products)
      setCategories(categories)
    })
  }, [])

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCategory =
        categoryFilter === 'todas' || p.categorySlug === categoryFilter
      const matchPrice = p.price >= priceRange[0] && p.price <= priceRange[1]
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        (p.desc && p.desc.toLowerCase().includes(search.toLowerCase()))
      return matchCategory && matchPrice && matchSearch
    })
  }, [categoryFilter, priceRange, search, products])

  return (
    <div className="min-h-screen bg-brand-50">
      <div className="bg-white shadow-sm border-b border-brand-100 sticky top-16 z-20">
        <div className="max-w-6xl mx-auto px-4 py-3 md:py-4">
          <div className="relative">
            <HiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              placeholder="Buscar platos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-brand-200 focus:outline-none focus:ring-2 focus:ring-brand-400 bg-brand-50 text-sm"
            />
          </div>

          <div className="flex items-center gap-2 mt-3 overflow-x-auto scrollbar-hide">
            <button
              onClick={() => setCategoryFilter('todas')}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition ${
                categoryFilter === 'todas'
                  ? 'bg-brand-500 text-white shadow-sm'
                  : 'bg-brand-100 text-gray-700 hover:bg-brand-200'
              }`}
            >
              Todas
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategoryFilter(cat.slug)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition ${
                  categoryFilter === cat.slug
                    ? 'bg-brand-500 text-white shadow-sm'
                    : 'bg-brand-100 text-gray-700 hover:bg-brand-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-1.5 mt-3 text-sm text-gray-500 hover:text-brand-600 font-medium transition"
          >
            <HiFilter className={showFilters ? 'text-brand-500' : ''} />
            <span>Filtrar por precio</span>
            <span className="text-brand-600 font-semibold">
              S/ {priceRange[0]} — S/ {priceRange[1]}
            </span>
          </button>

          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mt-3 pb-2 overflow-hidden"
            >
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <span className="text-xs text-gray-500 w-6 text-right">{priceRange[0]}</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={priceRange[0]}
                  onChange={(e) =>
                    setPriceRange([Math.min(Number(e.target.value), priceRange[1]), priceRange[1]])
                  }
                  className="flex-1 sm:w-28 h-1.5 accent-brand-500"
                  aria-label="Precio mínimo"
                />
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <span className="text-xs text-gray-500 w-6 text-right">{priceRange[1]}</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={priceRange[1]}
                  onChange={(e) =>
                    setPriceRange([priceRange[0], Math.max(Number(e.target.value), priceRange[0])])
                  }
                  className="flex-1 sm:w-28 h-1.5 accent-brand-500"
                  aria-label="Precio máximo"
                />
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        <p className="text-sm text-gray-500 mb-5">
          {filtered.length} plato{filtered.length !== 1 ? 's' : ''} encontrado{filtered.length !== 1 ? 's' : ''}
        </p>

        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <HiSearch className="text-2xl text-gray-300" />
            </div>
            <p className="text-base font-semibold text-gray-500">No hay platos con esos filtros</p>
            <p className="text-sm mt-1">Intenta ajustar tu búsqueda</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (i % 12) * 0.04, duration: 0.25 }}
                className="bg-white rounded-2xl shadow-card border border-brand-100 overflow-hidden hover:shadow-card-hover transition-shadow"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className={`w-full h-36 object-cover ${product.agotado ? 'grayscale opacity-50' : ''}`}
                    loading="lazy"
                  />
                  {product.agotado && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="bg-black/60 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm tracking-wide">
                        AGOTADO
                      </span>
                    </div>
                  )}
                  {!product.agotado && categories.find((c) => c.slug === product.categorySlug) && (
                    <span className="absolute top-2 left-2 bg-brand-500/80 text-white text-[11px] font-medium px-2 py-0.5 rounded-full backdrop-blur-sm">
                      {categories.find((c) => c.slug === product.categorySlug)?.name}
                    </span>
                  )}
                </div>
                <div className={`p-3.5 ${product.agotado ? 'opacity-50' : ''}`}>
                  <h3 className={`font-bold text-sm ${product.agotado ? 'text-gray-400' : 'text-gray-800'}`}>{product.name}</h3>
                  {product.desc && (
                    <p className={`text-xs mt-1 line-clamp-2 ${product.agotado ? 'text-gray-300' : 'text-gray-500'}`}>{product.desc}</p>
                  )}
                  <div className="flex items-center justify-between mt-3">
                    <span className={`text-base font-bold ${product.agotado ? 'text-gray-400' : 'text-brand-600'}`}>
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
                      <HiPlus className="text-sm" />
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
