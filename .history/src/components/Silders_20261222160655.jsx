import { Children, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css' // Swiper'ın zorunlu temel stili (kütüphane CSS'i)

// Genel slider: çocuk olarak verilen her eleman bir slide olur.
// Kütüphane: Swiper (https://swiperjs.com/react)
export default function Slider({ children, className = '' }) {
  const [swiper, setSwiper] = useState(null)
  const [active, setActive] = useState(0)
  const slides = Children.toArray(children)

  return (
    <div className={`relative flex flex-col ${className}`}>
      <Swiper
        className="w-full"
        rewind
        onSwiper={setSwiper}
        onSlideChange={(s) => setActive(s.activeIndex)}
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>{slide}</SwiperSlide>
        ))}
      </Swiper>

      {/* Sayfa noktaları */}
      <div className="absolute inset-x-0 bottom-6 z-10 flex items-center justify-center gap-2.5">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === active}
            onClick={() => swiper?.slideTo(i)}
            className={`flex size-3 rounded-full ${
              i === active ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
