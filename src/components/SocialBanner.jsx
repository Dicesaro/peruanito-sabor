import { motion } from 'framer-motion'
import { HiPhone, HiMail } from 'react-icons/hi'
import { FaFacebook, FaInstagram, FaTiktok, FaWhatsapp } from 'react-icons/fa'

const socialLinks = [
  { icon: FaFacebook, href: '#', color: 'hover:bg-[#1877F2]', label: 'Facebook' },
  { icon: FaInstagram, href: '#', color: 'hover:bg-[#E4405F]', label: 'Instagram' },
  { icon: FaTiktok, href: '#', color: 'hover:bg-[#000000]', label: 'TikTok' },
]

export default function SocialBanner() {
  return (
    <section id="contacto" className="bg-surface-dark text-white py-12 md:py-14 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto text-center"
      >
        <h2 className="text-2xl md:text-4xl font-bold mb-8 font-heading">
          Síguenos
        </h2>

        <a
          href="https://wa.me/51999000000"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 active:scale-95 text-white font-bold text-base md:text-lg px-8 py-4 rounded-full transition-all shadow-lg shadow-green-500/20 mb-8"
        >
          <FaWhatsapp className="text-2xl" />
          <span>999 000 000</span>
          <HiPhone className="text-xl" />
        </a>

        <div className="flex justify-center gap-4 mb-8">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className={`w-12 h-12 md:w-14 md:h-14 rounded-full bg-gray-800 ${s.color} transition flex items-center justify-center text-xl md:text-2xl hover:scale-110`}
              aria-label={s.label}
            >
              <s.icon />
            </a>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 text-gray-400 text-sm">
          <HiMail />
          <span>contacto@peruanitosabor.com</span>
        </div>
      </motion.div>
    </section>
  )
}
