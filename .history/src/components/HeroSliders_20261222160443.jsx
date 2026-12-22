import { Link } from 'react-router-dom'

// Tek bir hero slide'ı. Görsel (image) şimdilik opsiyonel; verilmezse boş alan kalır.
export default function HeroSlide({ label, title, description, buttonText, to, image }) {
  return (
    <div className="flex min-h-[640px] w-full flex-col overflow-hidden rounded-2xl bg-linear-to-r from-hero-start to-hero-end lg:h-[622px] lg:min-h-0 lg:flex-row">
      {/* Metin alanı */}
      <div className="flex flex-col items-center gap-8 px-6 pt-20 text-center lg:flex-1 lg:items-start lg:justify-center lg:gap-[30px] lg:py-0 lg:pl-[126px] lg:pr-0 lg:text-left">
        <h5 className="text-h5 text-label-blue">{label}</h5>
        <h1 className="max-w-[250px] text-h2 text-dark lg:max-w-none lg:text-h1">{title}</h1>
        <p className="max-w-[300px] text-h4 text-muted lg:max-w-[376px]">{description}</p>
        <Link
          to={to}
          className="flex items-center justify-center rounded-[5px] bg-primary px-10 py-[15px] text-h3 uppercase text-white hover:opacity-90"
        >
          {buttonText}
        </Link>
      </div>

      {/* Görsel alanı (şimdilik boş) */}
      <div className="flex min-h-[260px] flex-1 items-end justify-center lg:min-h-0 lg:items-center">
        {image && <img src={image} alt="" className="flex max-h-full object-contain" />}
      </div>
    </div>
  )
}
