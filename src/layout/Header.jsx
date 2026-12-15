import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlignRight,
  ChevronDown,
  Facebook,
  Heart,
  Instagram,
  Mail,
  Phone,
  Search,
  ShoppingCart,
  Twitter,
  User,
  X,
  Youtube,
} from 'lucide-react'

// Tüm sayfalar için TEK menü: hem desktop hem mobil bu listeden render edilir
const menuItems = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop', hasDropdown: true },
  { label: 'About', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
  { label: 'Pages', to: '/pages' },
]

const socials = [
  { name: 'Instagram', Icon: Instagram, href: '#' },
  { name: 'Youtube', Icon: Youtube, href: '#' },
  { name: 'Facebook', Icon: Facebook, href: '#' },
  { name: 'Twitter', Icon: Twitter, href: '#' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="flex flex-col">
      <div className="hidden bg-dark text-white lg:flex">
        <div className="flex w-full items-center justify-between px-9 py-4 text-sm font-bold tracking-[0.2px]">
          <div className="flex items-center gap-6">
            <a href="tel:+2255550118" className="flex items-center gap-1.5">
              <Phone size={16} />
              (225) 555-0118
            </a>
            <a
              href="mailto:michelle.rivera@example.com"
              className="flex items-center gap-1.5"
            >
              <Mail size={16} />
              michelle.rivera@example.com
            </a>
          </div>

          <p>Follow Us and get a chance to win 80% off</p>

          <div className="flex items-center gap-2.5">
            <span>Follow Us :</span>
            <ul className="flex items-center gap-2.5">
              {socials.map(({ name, Icon, href }) => (
                <li key={name} className="flex">
                  <a href={href} aria-label={name} className="flex hover:opacity-70">
                    <Icon size={16} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="flex w-full items-center justify-between px-[10%] py-6 lg:px-9">
        <div className="flex items-center lg:gap-[120px]">
          <Link to="/" className="text-2xl font-bold tracking-[0.1px] text-dark">
            Bandage
          </Link>

          <nav className="hidden lg:flex">
            <ul className="flex items-center gap-4">
              {menuItems.map(({ label, to, hasDropdown }) => (
                <li key={label} className="flex">
                  <Link
                    to={to}
                    className={`flex items-center gap-1 text-sm tracking-[0.2px] hover:text-primary ${
                      hasDropdown ? 'font-normal text-dark' : 'font-bold text-muted'
                    }`}
                  >
                    {label}
                    {hasDropdown && <ChevronDown size={16} />}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-5 text-dark lg:gap-8 lg:text-primary">
          <Link
            to="/login"
            className="hidden items-center gap-1.5 text-sm font-bold tracking-[0.2px] lg:flex"
          >
            <User size={16} />
            Login / Register
          </Link>
          <button type="button" aria-label="Search" className="flex">
            <Search size={20} />
          </button>
          <Link to="/cart" aria-label="Cart" className="flex items-center gap-1.5">
            <ShoppingCart size={20} />
            <span className="hidden text-xs lg:inline">1</span>
          </Link>
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="hidden items-center gap-1.5 lg:flex"
          >
            <Heart size={20} />
            <span className="text-xs">1</span>
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
            className="flex lg:hidden"
          >
            {isOpen ? <X size={24} /> : <AlignRight size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav className="flex flex-col py-10 lg:hidden">
          <ul className="flex flex-col items-center gap-8">
            {menuItems.map(({ label, to }) => (
              <li key={label} className="flex">
                <Link
                  to={to}
                  onClick={() => setIsOpen(false)}
                  className="text-3xl font-normal tracking-[0.2px] text-muted hover:text-primary"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
