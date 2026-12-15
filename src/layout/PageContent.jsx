import { Route, Routes } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import HomePage from '../pages/HomePage'
export default function PageContent() {
    return (
      <div className="flex min-h-screen flex-col font-sans">
        <Header />
        <main className="flex flex-1 flex-col">
          <Routes>
            <Route path="/" element={<HomePage />} />
            {/* Diğer sayfalar buraya eklenecek */}
          </Routes>
        </main>
        <Footer />
      </div>
    )
  }