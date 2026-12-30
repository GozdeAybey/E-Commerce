import { Route, Routes } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import HomePage from '../pages/HomePage'
import ContactPage from '../pages/ContactPage'
import ShopPage from '../pages/ShopPage'
import AboutPage from '../pages/AboutPage'
import TeamPage from '../pages/TeamPage'

export default function PageContent() {
    return (
      <div className="flex min-h-screen flex-col font-sans">
        <Header />
        <main className="flex flex-1 flex-col">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/team" element={<TeamPage />} />
            {/* Diğer sayfalar buraya eklenecek */}
          </Routes> 
        </main>
        <Footer />
      </div>
    )
  }