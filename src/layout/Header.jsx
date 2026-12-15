import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-6 md:px-[195px]">
      <Link to="/" className="text-2xl font-bold text-dark">
        Bandage
      </Link>
    </header>
  )
}