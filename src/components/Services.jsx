import { BookOpen, BookOpenText, TrendingUp } from 'lucide-react'
import SectionHeading from './SectionHeading'

const services = [
  {
    Icon: BookOpen,
    title: 'Easy Wins',
    text: 'Get your best looking smile now!',
    width: 'max-w-[205px]',
  },
  {
    Icon: BookOpenText,
    title: 'Concrete',
    text: 'Defalcate is most focused in helping you discover your most beautiful smile',
    width: 'max-w-[235px]',
  },
  {
    Icon: TrendingUp,
    title: 'Hack Growth',
    text: 'Overcame any hurdle or any other problem.',
    width: 'max-w-[210px]',
  },
]

export default function Services() {
  return (
    <section className="flex flex-col items-center gap-[90px] py-20 lg:py-[100px]">
      <SectionHeading
        eyebrow="Featured Products"
        title="The Best Services"
        description="Problems trying to resolve the conflict between"
      />

      <ul className="flex w-[90%] max-w-[1050px] flex-col items-center gap-[70px] lg:flex-row lg:items-start lg:justify-between lg:gap-8">
        {services.map(({ Icon, title, text, width }) => (
          <li key={title} className="flex flex-col items-center gap-[22px] text-center lg:flex-1">
            <Icon size={72} strokeWidth={1.5} className="text-primary" />
            <h3 className="text-h3 text-dark">{title}</h3>
            <p className={`text-paragraph text-muted ${width}`}>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
