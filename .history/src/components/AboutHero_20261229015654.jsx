import { Link } from 'react-router-dom'
import heroDesktop from '../assets/about-hero-desktop.jpg'
import heroMobile from '../assets/about-hero-mobile.jpg'

export default function AboutHero() {
  return (
    <section className="flex justify-center">
      <div className="flex w-[92%] max-w-[1152px] flex-col items-center lg:flex-row lg:pt-5">
        <div className="flex flex-col items-center gap-[30px] px-6 pt-[100px] text-center lg:w-1/2 lg:items-start lg:gap-[35px] lg:px-0 lg:pt-0 lg:text-left">
          <h5 className="hidden text-h5 uppercase text-dark lg:flex">About Company</h5>
          <h1 className="text-h2 uppercase text-dark lg:text-h1">About Us</h1>
          <p className="max-w-[275px] text-h4 text-muted lg:max-w-[375px]">
            We know how large objects will act, but things on a small scale
            <span className="lg:hidden"> just do not act that way.</span>
          </p>
          <Link
            to="/contact"
            className="flex h-[52px] items-center justify-center rounded-[5px] bg-primary px-10 text-btn text-white hover:opacity-90 lg:px-10"
          >
            Get Quote Now
          </Link>
        </div>

        <picture className="flex w-full lg:w-1/2 lg:flex-none lg:justify-end">
          <source media="(min-width: 1024px)" srcSet={heroDesktop} />
          <img
            src={heroMobile}
            alt=""
            className="mt-[100px] flex w-full lg:mt-0"
          />
        </picture>
      </div>
    </section>
  )
}
