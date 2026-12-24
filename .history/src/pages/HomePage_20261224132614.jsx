import Slider from '../components/Slider'
import HeroSlide from '../components/HeroSlide'
import BrandLogos from '../components/BrandLogos'
import EditorPicks from '../components/EditorPicks'
import BestSellers from '../components/BestSellers'
import FeaturedBlock from '../components/FeaturedBlock'
import Services from '../components/Services'
import FeaturedPosts from '../components/FeaturedPosts'
import heroDesktop from '../assets/hero-desktop.jpg'
import heroMobile from '../assets/hero-mobile.jpg'

const heroSlides = [
  {
    label: 'SUMMER 2020',
    title: 'NEW COLLECTION',
    description: 'We know how large objects will act, but things on a small scale.',
    buttonText: 'Shop Now',
    to: '/shop',
    image: heroDesktop,
    mobileImage: heroMobile,
  },
  {
    label: 'FALL 2020',
    title: 'BEST SELLERS',
    description: 'We know how large objects will act, but things on a small scale.',
    buttonText: 'Shop Now',
    to: '/shop',
    image: heroDesktop,
    mobileImage: heroMobile,
  },
]

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <section className="flex justify-center">
        <Slider className="w-[94%] lg:w-[90%]">
          {heroSlides.map((slide) => (
            <HeroSlide key={slide.title} {...slide} />
          ))}
        </Slider>
      </section>
      <BrandLogos />
      <EditorPicks />
      <BestSellers />
      <FeaturedBlock />
      <Services />
      <FeaturedPosts />
    </div>
  )
}
