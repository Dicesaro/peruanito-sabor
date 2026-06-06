import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import Promotions from './components/Promotions'
import DeliveryBanner from './components/DeliveryBanner'
import SocialBanner from './components/SocialBanner'
import CartDrawer from './components/CartDrawer'
import CategoryPage from './pages/CategoryPage'
import MenuPage from './pages/MenuPage'
import AuthPage from './pages/AuthPage'
import ProfilePage from './pages/ProfilePage'
import CheckoutPage from './pages/CheckoutPage'
import AdminPanel from './pages/AdminPanel'
import { CartProvider } from './context/CartContext'
import { AuthProvider } from './context/AuthContext'

function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <Promotions />
      <DeliveryBanner />
      <SocialBanner />
    </>
  )
}

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <CartDrawer />
      <main className="pt-16">{children}</main>
      <footer className="bg-surface-darker text-gray-400 text-center py-5 text-sm">
        <div className="max-w-6xl mx-auto px-4">
          © {new Date().getFullYear()} Peruanito Sabor — Todos los derechos reservados
        </div>
      </footer>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route
              path="/"
              element={
                <Layout>
                  <HomePage />
                </Layout>
              }
            />
            <Route
              path="/categoria/:slug"
              element={
                <Layout>
                  <CategoryPage />
                </Layout>
              }
            />
            <Route
              path="/carta"
              element={
                <Layout>
                  <MenuPage />
                </Layout>
              }
            />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/checkout" element={
              <Layout><CheckoutPage /></Layout>
            } />
            <Route path="/panel" element={
              <Layout><AdminPanel /></Layout>
            } />
            <Route
              path="/perfil"
              element={
                <Layout>
                  <ProfilePage />
                </Layout>
              }
            />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
