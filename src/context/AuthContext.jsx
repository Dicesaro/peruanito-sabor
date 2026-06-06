import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null)
      }
    )

    return () => listener?.subscription.unsubscribe()
  }, [])

  const signUp = (email, password) =>
    supabase.auth.signUp({ email, password })

  const signIn = (email, password) =>
    supabase.auth.signInWithPassword({ email, password })

  const signInWithProvider = (provider) =>
    supabase.auth.signInWithOAuth({ provider })

  const signOut = () => supabase.auth.signOut()

  const updateProfile = async (data) => {
    const { data: updated, error } = await supabase.auth.updateUser({
      data,
    })
    if (!error) setUser(updated.user)
    return { user: updated?.user, error }
  }

  const uploadAvatar = async (file) => {
    return new Promise((resolve) => {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        const size = 150
        canvas.width = size
        canvas.height = size
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, size, size)
        const base64 = canvas.toDataURL('image/jpeg', 0.7)

        supabase.auth.updateUser({ data: { avatar_url: base64 } }).then(({ error }) => {
          if (!error) {
            setUser((prev) => ({
              ...prev,
              user_metadata: { ...prev.user_metadata, avatar_url: base64 },
            }))
            resolve({ url: base64, error: null })
          } else {
            resolve({ error })
          }
        })
      }
      img.onerror = () =>
        resolve({ error: new Error('Error al procesar la imagen') })
      img.src = URL.createObjectURL(file)
    })
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signUp,
        signIn,
        signInWithProvider,
        signOut,
        updateProfile,
        uploadAvatar,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
