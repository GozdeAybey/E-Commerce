import hooli from '../assets/logo-hooli.png'
import lyft from '../assets/logo-lyft.png'
import feather from '../assets/logo-feather.png'
import stripe from '../assets/logo-stripe.png'
import aws from '../assets/logo-aws.png'
import reddit from '../assets/logo-reddit.png'

const logos = [
  { name: 'Hooli', src: hooli, size: 'w-[150px] lg:w-[104px]' },
  { name: 'Lyft', src: lyft, size: 'w-[140px] lg:w-[84px]' },
  { name: 'Leaf', src: feather, size: 'w-[147px] lg:w-[101px]' },
  { name: 'Stripe', src: stripe, size: 'w-[150px] lg:w-[104px]' },
  { name: 'AWS', src: aws, size: 'w-[152px] lg:w-[104px]' },
  { name: 'Reddit', src: reddit, size: 'w-[148px] lg:w-[77px]' },
]

export default function BrandLogos({ compact = false, bare = false }) {
  const list = (
    <ul className="flex w-[90%] max-w-[1050px] flex-col items-center gap-[50px] lg:flex-row lg:justify-between lg:gap-8 lg:px-[5%]">
      {logos.map(({ name, src, size }) => (
        <li key={name} className="flex">
          <img src={src} alt={name} className={`flex h-auto ${size}`} />
        </li>
      ))}
    </ul>
  )

  if (bare) return list

  return (
    <section
      className={`flex justify-center ${
        compact ? 'bg-light-gray py-[60px] lg:py-[45px]' : 'py-20 lg:py-[90px]'
      }`}
    >
      {list}
    </section>)
}
