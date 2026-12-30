import CollageTile from './CollageTile'
import dBig from '../assets/team-hero-d-big.jpg'
import d1 from '../assets/team-hero-d-1.jpg'
import d2 from '../assets/team-hero-d-2.jpg'
import d3 from '../assets/team-hero-d-3.jpg'
import d4 from '../assets/team-hero-d-4.jpg'
import mBig from '../assets/team-hero-m-big.jpg'
import m1 from '../assets/team-hero-m-1.jpg'
import m2 from '../assets/team-hero-m-2.jpg'
import m3 from '../assets/team-hero-m-3.jpg'
import m4 from '../assets/team-hero-m-4.jpg'

const tiles = [
  { desktop: d1, mobile: m1 },
  { desktop: d2, mobile: m2 },
  { desktop: d3, mobile: m3 },
  { desktop: d4, mobile: m4 },
]

// Büyük görsel solda, 2x2 küçük görsel sağda (mobilde büyük görsel üstte, küçükler altında)
export default function TeamCollage() {
  return (
    <section className="flex justify-center">
      <div className="flex w-full max-w-[1440px] flex-col gap-2.5 px-[1px] lg:h-[530px] lg:flex-row lg:px-0">
        <CollageTile
          desktop={dBig}
          mobile={mBig}
          className="aspect-[413/530] w-full lg:aspect-auto lg:w-[48.6%] lg:flex-none"
        />
        <div className="flex flex-wrap gap-2.5 lg:flex-1">
          {tiles.map(({ desktop, mobile }, i) => (
            <CollageTile
              key={i}
              desktop={desktop}
              mobile={mobile}
              className="aspect-[204/260] w-[calc(50%-5px)] lg:aspect-auto lg:h-[calc(50%-5px)]"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
