import { Link } from 'react-router-dom'
import {
  AlarmClock,
  ChartArea,
  ChartColumnIncreasing,
  ChevronRight,
  Download,
  Eye,
  Heart,
  ShoppingCart,
  Star,
} from 'lucide-react'

const colors = ['bg-primary', 'bg-secondary', 'bg-alert', 'bg-dark']

// Desktop "Featured Posts" kartı: solda görsel, sağda ürün/kurs bilgileri
export default function PostCard({ image, className = '' }) {
  return (
    <article className={`flex ${className}`}>
      {/* Görsel + rozet + hızlı aksiyon butonları */}
      <div className="relative flex w-[210px] flex-none flex-col justify-between">
        <img src={image} alt="" className="absolute inset-0 size-full object-cover" />
        <span className="relative m-5 flex w-fit rounded-[3px] bg-danger px-3 py-1 text-h6 text-white">
          Sale
        </span>
        <div className="relative flex items-center justify-center gap-2.5 pb-4">
          {[Heart, ShoppingCart, Eye].map((Icon, i) => (
            <button
              key={i}
              type="button"
              aria-label="Action"
              className="flex size-10 items-center justify-center rounded-full bg-white text-dark hover:text-primary"
            >
              <Icon size={18} />
            </button>
          ))}
        </div>
      </div>

      {/* Bilgiler */}
      <div className="flex flex-col gap-2.5 px-6 pb-6 pt-8">
        <div className="flex items-center justify-between gap-3">
          <span className="text-h6 text-primary">English Department</span>
          <span className="flex items-center gap-1 rounded-full bg-dark px-2.5 py-1 text-xs font-bold text-white">
            <Star size={14} className="fill-star text-star" />
            4.9
          </span>
        </div>
        <h5 className="text-h5 text-dark">Graphic Design</h5>
        <p className="max-w-[245px] text-paragraph text-muted">
          We focus on ergonomics and meeting you where you work. It's only a keystroke away.
        </p>
        <p className="flex items-center gap-2 text-h6 text-muted">
          <Download size={16} />
          15 Sales
        </p>
        <p className="flex items-center gap-[5px] pt-2.5 text-h5">
          <span className="text-disabled">$16.48</span>
          <span className="text-secondary">$6.48</span>
        </p>
        <ul className="flex items-center gap-2.5">
          {colors.map((color) => (
            <li key={color} className={`flex size-4 rounded-full ${color}`} />
          ))}
        </ul>
        <ul className="flex items-center gap-3 pt-3 text-xs font-medium text-muted">
          <li className="flex items-center gap-1">
            <AlarmClock size={14} className="text-primary" />
            22h...
          </li>
          <li className="flex items-center gap-1">
            <ChartArea size={14} className="text-alert" />
            64 Lessons
          </li>
          <li className="flex items-center gap-1">
            <ChartColumnIncreasing size={14} className="text-secondary" />
            Progress
          </li>
        </ul>
        <Link
          to="/shop"
          className="mt-2 flex h-11 w-[140px] items-center justify-center gap-1.5 rounded-full border border-primary text-h6 text-primary hover:bg-primary hover:text-white"
        >
          Learn More
          <ChevronRight size={16} />
        </Link>
      </div>
    </article>
  )
}
