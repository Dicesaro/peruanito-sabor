import { motion } from 'framer-motion'
import { HiTruck, HiClock, HiMap } from 'react-icons/hi'

export default function DeliveryBanner() {
  return (
    <section id="delivery" className="relative overflow-hidden bg-gradient-to-br from-brand-600 to-red-600 py-14 md:py-16 px-4">
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="absolute -top-10 -right-10 w-64 h-64 rounded-full border-[20px] border-white" />
        <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full border-[16px] border-white" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto text-center text-white relative z-10"
      >
        <h2 className="text-2xl md:text-4xl font-bold mb-3 font-heading">
          Delivery Gratis
        </h2>
        <p className="text-base md:text-lg mb-8 md:mb-10 text-white/80 max-w-xl mx-auto">
          Recibe tus platos favoritos en la puerta de tu casa. Sin recargo en pedidos mayores a S/ 30.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
          {[
            { icon: HiTruck, title: 'Delivery Gratis', desc: 'Desde S/ 30' },
            { icon: HiClock, title: '30 - 45 min', desc: 'Tiempo promedio' },
            { icon: HiMap, title: 'Toda la ciudad', desc: 'Cobertura total' },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-5 md:p-6 flex flex-col items-center gap-2.5 border border-white/10"
            >
              <item.icon className="text-3xl md:text-4xl text-white/90" />
              <span className="font-bold text-base md:text-lg">{item.title}</span>
              <span className="text-sm text-white/70">{item.desc}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
