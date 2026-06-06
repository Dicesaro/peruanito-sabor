import { motion } from 'framer-motion'
import { HiPlus } from 'react-icons/hi'
import { useCart } from '../context/CartContext'

const promos = [
  {
    id: 1,
    name: 'Combo Ceviche + Chicha',
    desc: 'Ceviche clásico + chicha morada',
    price: 29.90,
    image: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=400&h=300&fit=crop',
    badge: '-20%',
  },
  {
    id: 2,
    name: 'Mega Lomo Saltado',
    desc: 'Lomo saltado con papas + bebida',
    price: 34.90,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
    badge: '-15%',
  },
  {
    id: 3,
    name: 'Parrilla para 2',
    desc: 'Parrilla mixta + 2 bebidas',
    price: 59.90,
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=400&h=300&fit=crop',
    badge: '-25%',
  },
  {
    id: 4,
    name: 'Ají de Gallina',
    desc: 'Ají de gallina + postre',
    price: 24.90,
    image: 'https://images.unsplash.com/photo-1594756202469-9ff9799b2e4e?w=400&h=300&fit=crop',
    badge: '-10%',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

export default function Promotions() {
  const { addItem } = useCart()

  return (
    <section id="promociones" className="py-12 md:py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl md:text-4xl font-bold text-center text-gray-800 mb-8 md:mb-12 font-heading"
        >
          Promociones Especiales
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6"
        >
          {promos.map((promo) => (
            <motion.div
              key={promo.id}
              variants={cardVariants}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="bg-white rounded-2xl shadow-card border border-brand-100 overflow-hidden group hover:shadow-card-hover transition-shadow duration-300"
            >
              <div className="relative overflow-hidden">
                <img
                  src={promo.image}
                  alt={promo.name}
                  className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  {promo.badge}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-800">{promo.name}</h3>
                <p className="text-gray-500 text-sm mt-1">{promo.desc}</p>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xl md:text-2xl font-bold text-brand-600">
                    S/ {promo.price.toFixed(2)}
                  </span>
                  <button
                    onClick={() => addItem(promo)}
                    className="bg-brand-500 hover:bg-brand-600 active:scale-90 text-white p-3 rounded-full transition-all shadow-sm hover:shadow-md"
                    aria-label={`Agregar ${promo.name} al carrito`}
                  >
                    <HiPlus className="text-lg" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
