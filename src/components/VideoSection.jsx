import { Play } from 'lucide-react'
import videoDesktop from '../assets/about-video-desktop.jpg'
import videoMobile from '../assets/about-video-mobile.jpg'

// Video kapak görseli + oynat butonu (gerçek video dosyası verilirse buton onunla bağlanır)
export default function VideoSection() {
  return (
    <section className="flex justify-center py-20 lg:py-[110px]">
      <div className="relative flex w-[74%] max-w-[989px] items-center justify-center overflow-hidden rounded-[20px] lg:w-[69%]">
        <picture>
          <source media="(min-width: 1024px)" srcSet={videoDesktop} />
          <img src={videoMobile} alt="" className="flex w-full" />
        </picture>
        <button
          type="button"
          aria-label="Play video"
          className="absolute flex size-[58px] items-center justify-center rounded-full bg-primary text-white hover:opacity-90 lg:size-[93px]"
        >
          <Play size={24} className="fill-white lg:size-9" />
        </button>
      </div>
    </section>
  )
}
