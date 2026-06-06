import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi'
import { useNavigate } from 'react-router-dom'

const slides = [
  {
    url: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=1200&h=600&fit=crop',
    title: 'Ceviche Tradicional',
    subtitle: 'El sabor del mar peruano',
  },
  {
    url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&h=600&fit=crop',
    title: 'Lomo Saltado',
    subtitle: 'Nuestro clásico imperdible',
  },
  {
    url: 'https://images.unsplash.com/photo-1594756202469-9ff9799b2e4e?w=1200&h=600&fit=crop',
    title: 'Aji de Gallina',
    subtitle: 'Tradición en cada bocado',
  },
  {
    url: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=1200&h=600&fit=crop',
    title: 'Causa Rellena',
    subtitle: 'Fresca y deliciosa',
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const navigate = useNavigate()

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length)
  }, [])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

  const goTo = (index) => setCurrent(index)

  return (
    <section id="inicio" className="relative w-full h-[65vh] min-h-[420px] md:min-h-[500px] overflow-hidden bg-stone-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <img
            src={slides[current].url}
            alt={slides[current].title}
            className="w-full h-full object-cover"
            loading={current === 0 ? 'eager' : 'lazy'}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-10 px-6">
        <motion.h1
          key={`title-${current}`}
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.5, ease: 'easeOut' }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-center mb-3 font-heading drop-shadow-xl"
        >
          {slides[current].title}
        </motion.h1>
        <motion.p
          key={`sub-${current}`}
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5, ease: 'easeOut' }}
          className="text-base md:text-xl text-center drop-shadow-lg text-white/90 max-w-md"
        >
          {slides[current].subtitle}
        </motion.p>
        <motion.button
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.5, ease: 'easeOut' }}
          onClick={() => navigate('/carta')}
          className="mt-6 md:mt-8 bg-brand-500 hover:bg-brand-600 active:scale-95 text-white font-bold py-3.5 px-10 rounded-full transition-all text-base shadow-lg shadow-brand-500/30 hover:shadow-brand-500/40"
        >
          Ordena Ahora
        </motion.button>
      </div>

      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white p-2.5 rounded-full transition hidden md:flex items-center justify-center"
        aria-label="Anterior slide"
      >
        <HiChevronLeft className="text-xl" />
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white p-2.5 rounded-full transition hidden md:flex items-center justify-center"
        aria-label="Siguiente slide"
      >
        <HiChevronRight className="text-xl" />
      </button>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2.5 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === current ? 'bg-white w-8' : 'bg-white/40 w-2.5 hover:bg-white/60'
            }`}
            aria-label={`Ir al slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
