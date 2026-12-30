import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import mainDesktop from '../assets/product-main-desktop.jpg'
import mainMobile from '../assets/product-main-mobile.jpg'
import thumb1 from '../assets/product-thumb-1.jpg'
import thumb2 from '../assets/product-thumb-2.jpg'

// Ana görsel + oklarla gezinme + küçük görseller
const slides = [
  { desktop: thumb1, mobile: thumb1, thumb: thumb1, alt: 'Chair' },
  { desktop: mainDesktop, mobile: mainMobile, thumb: thumb2, alt: 'Yellow sofa' },
]

export default function ProductGallery() {
  const [active, setActive] = useState(1)
  const go = (step) => setActive((i) => (i + step + slides.length) % slides.length)
  const current = slides[active]

  return (
    <div className="flex flex-col gap-[19px] lg:w-[506px] lg:flex-none">
      <div className="relative flex aspect-[348/277] w-full items-center justify-between overflow-hidden lg:aspect-[506/450]">
        <picture className="absolute inset-0 flex">
          <source media="(min-width: 1024px)" srcSet={current.desktop} />
          <img src={current.mobile} alt={current.alt} className="flex size-full object-cover" />
        </picture>
        <button
          type="button"
          aria-label="Previous image"
          onClick={() => go(-1)}
          className="relative flex px-3 text-white lg:px-5"
        >
          <ChevronLeft size={48} strokeWidth={1.2} className="size-9 lg:size-12" />
        </button>
        <button
          type="button"
          aria-label="Next image"
          onClick={() => go(1)}
          className="relative flex px-3 text-white lg:px-5"
        >
          <ChevronRight size={48} strokeWidth={1.2} className="size-9 lg:size-12" />
        </button>
      </div>

      <ul className="flex gap-[19px]">
        {slides.map(({ thumb, alt }, i) => (
          <li key={alt} className="flex">
            <button
              type="button"
              aria-label={`Show ${alt}`}
              onClick={() => setActive(i)}
              className={`flex ${i === active ? '' : 'opacity-60 hover:opacity-100'}`}
            >
              <img src={thumb} alt="" className="flex h-[75px] w-[100px] object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
