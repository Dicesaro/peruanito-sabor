import { useState, useRef, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiCamera, HiMail, HiPhone, HiUser as HiUserIcon } from 'react-icons/hi'
import { useAuth } from '../context/AuthContext'

export default function ProfilePage() {
  const { user, updateProfile, uploadAvatar } = useAuth()
  const navigate = useNavigate()
  const fileRef = useRef()

  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [avatar, setAvatar] = useState(null)
  const [preview, setPreview] = useState(null)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })
  const objectUrlRef = useRef(null)

  const cleanObjectUrl = useCallback(() => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current)
      objectUrlRef.current = null
    }
  }, [])

  useEffect(() => {
    if (!user) {
      navigate('/auth')
      return
    }
    setFullName(user.user_metadata?.full_name || '')
    setPhone(user.user_metadata?.phone || '')
    setPreview(user.user_metadata?.avatar_url || null)
  }, [user, navigate])

  useEffect(() => {
    return () => cleanObjectUrl()
  }, [cleanObjectUrl])

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    cleanObjectUrl()
    const url = URL.createObjectURL(file)
    objectUrlRef.current = url
    setAvatar(file)
    setPreview(url)
  }

  const handleSave = async () => {
    setSaving(true)
    setMessage({ type: '', text: '' })

    const { error: profileError } = await updateProfile({
      full_name: fullName,
      phone,
    })

    if (profileError) {
      setMessage({ type: 'error', text: profileError.message })
      setSaving(false)
      return
    }

    if (avatar) {
      const { error: avatarError } = await uploadAvatar(avatar)
      if (avatarError) {
        setMessage({ type: 'error', text: avatarError.message })
        setSaving(false)
        return
      }
    }

    setMessage({ type: 'success', text: 'Perfil actualizado correctamente' })
    setSaving(false)
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 via-white to-brand-100 py-10 md:py-12 px-4">
      <div className="max-w-lg mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-brand-100"
        >
          <div className="text-center mb-6 md:mb-8">
            <h1 className="text-xl md:text-2xl font-bold text-gray-800 font-heading">Mi Perfil</h1>
          </div>

          <div className="flex flex-col items-center mb-8">
            <div className="relative">
              <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-4 border-brand-200 shadow-md bg-brand-50">
                {preview ? (
                  <img
                    src={preview}
                    alt="avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-brand-300 text-3xl">
                    <HiUserIcon />
                  </div>
                )}
              </div>
              <button
                onClick={() => fileRef.current?.click()}
                className="absolute bottom-0 right-0 bg-brand-500 text-white p-2.5 rounded-full shadow-md hover:bg-brand-600 active:scale-90 transition"
                aria-label="Cambiar foto de perfil"
              >
                <HiCamera />
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={handleFile}
                className="hidden"
              />
            </div>
            <p className="text-xs text-gray-400 mt-2">Toca la cámara para cambiar foto</p>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="profile-email" className="block text-sm font-medium text-gray-600 mb-1.5">
                Correo electrónico
              </label>
              <div className="relative">
                <HiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="profile-email"
                  type="email"
                  value={user.email || ''}
                  disabled
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-500 text-sm cursor-not-allowed"
                />
              </div>
            </div>

            <div>
              <label htmlFor="profile-name" className="block text-sm font-medium text-gray-600 mb-1.5">
                Nombre completo
              </label>
              <div className="relative">
                <HiUserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="profile-name"
                  type="text"
                  placeholder="Tu nombre"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 bg-brand-50/50 text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="profile-phone" className="block text-sm font-medium text-gray-600 mb-1.5">
                Teléfono
              </label>
              <div className="relative">
                <HiPhone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="profile-phone"
                  type="tel"
                  placeholder="+51 999 000 000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 bg-brand-50/50 text-sm"
                />
              </div>
            </div>
          </div>

          {message.text && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className={`text-sm text-center py-2.5 rounded-xl mt-4 ${
                message.type === 'error'
                  ? 'text-red-500 bg-red-50'
                  : 'text-green-600 bg-green-50'
              }`}
              role={message.type === 'error' ? 'alert' : 'status'}
            >
              {message.text}
            </motion.p>
          )}

          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full bg-brand-500 hover:bg-brand-600 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl transition-all shadow-md mt-6 text-base"
          >
            {saving ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Guardando...
              </span>
            ) : (
              'Guardar Cambios'
            )}
          </button>
        </motion.div>
      </div>
    </div>
  )
}
