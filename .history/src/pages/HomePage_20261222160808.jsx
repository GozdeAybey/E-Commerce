import Slider from '../components/Slider'
import HeroSlide from '../components/HeroSlide'

// Görseller sonradan eklenecek: image alanına import edilen dosya verilir.
const heroSlides = [
  {
    label: 'SUMMER 2020',
    title: 'NEW COLLECTION',
    description: 'We know how large objects will act, but things on a small scale.',
    buttonText: 'Shop Now',
    to: '/shop',
    image: null,
  },
  {
    label: 'FALL 2020',
    title: 'BEST SELLERS',
    description: 'We know how large objects will act, but things on a small scale.',
    buttonText: 'Shop Now',
    to: '/shop',
    image: null,
  },
]

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <section className="flex justify-center pb-16">
        <Slider className="w-[94%] lg:w-[90%]">
          {heroSlides.map((slide) => (
            <HeroSlide key={slide.title} {...slide} />
          ))}
        </Slider>
      </section>
    </div>
  )
}
