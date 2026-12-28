import { Link } from 'react-router-dom'

// Shop sayfasındaki kategori kartı (görsel + ortada başlık ve ürün sayısı)
export default function CategoryCard({ image, title, itemCount, className = '' }) {
  return (
    <Link
      to="/shop"
      className={`relative flex h-[300px] w-full max-w-[332px] flex-col items-center justify-center gap-[10px] overflow-hidden text-white lg:h-[223px] lg:max-w-none lg:flex-1 ${className}`}
    >
      <img src={image} alt="" className="absolute inset-0 size-full object-cover" />
      <h5 className="relative text-h5 uppercase">{title}</h5>
      <p className="relative text-h6">{itemCount} Items</p>
    </Link>
  )
}
