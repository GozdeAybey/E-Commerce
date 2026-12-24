import { Link } from 'react-router-dom'
import { AlarmClock, ChartColumnIncreasing, ChevronRight } from 'lucide-react'

// Mobil "Featured Posts" kartı: üstte görsel, altında yazı bilgileri
export default function BlogCard({ image, className = '' }) {
  return (
    <article className={`flex flex-col bg-white shadow-[0_2px_4px_rgba(0,0,0,0.1)] ${className}`}>
      <div className="relative flex">
        <img src={image} alt="" className="flex aspect-[330/300] w-full object-cover" />
        <span className="absolute left-5 top-5 flex rounded-[3px] bg-danger px-3 py-1 text-h6 text-white">
          NEW
        </span>
      </div>

      <div className="flex flex-col gap-[10px] p-6">
        <ul className="flex items-center gap-4 text-xs font-medium text-muted">
          <li className="text-sky">Google</li>
          <li>Trending</li>
          <li>New</li>
        </ul>
        <h4 className="text-h4 text-dark">Loudest à la Madison #1 (L'integral)</h4>
        <p className="text-paragraph text-muted">
          We focus on ergonomics and meeting you where you work. It's only a keystroke away.
        </p>
        <div className="flex items-center justify-between pt-2.5 text-xs font-medium text-muted">
          <span className="flex items-center gap-1.5">
            <AlarmClock size={14} className="text-primary" />
            22 April 2021
          </span>
          <span className="flex items-center gap-1.5">
            <ChartColumnIncreasing size={14} className="text-secondary" />
            10 comments
          </span>
        </div>
        <Link to="/blog" className="flex items-center gap-2 pt-3 text-h6 text-muted hover:text-primary">
          Learn More
          <ChevronRight size={16} className="text-primary" />
        </Link>
      </div>
    </article>
  )
}
