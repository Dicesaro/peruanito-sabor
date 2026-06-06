import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { fetchCategories } from '../servicios/db'

export default function Categories() {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    fetchCategories().then(setCategories)
  }, [])

  return (
    <section id="categorias" className="py-12 md:py-16 px-4 bg-brand-50">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl md:text-4xl font-bold text-center text-gray-800 mb-8 md:mb-12 font-heading"
        >
          Nuestras Categorías
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
            >
              <Link
                to={`/categoria/${cat.slug}`}
                className="flex flex-col items-center gap-2.5 group"
              >
                <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-4 border-brand-300 shadow-md group-hover:shadow-lg group-hover:border-brand-500 transition-all duration-300">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <span className="font-semibold text-gray-700 text-sm md:text-base text-center group-hover:text-brand-600 transition-colors">
                  {cat.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
