import { Link } from 'react-router-dom'
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react'

const socials = [
  { name: 'Twitter', Icon: Twitter, href: '#' },
  { name: 'Facebook', Icon: Facebook, href: '#' },
  { name: 'Instagram', Icon: Instagram, href: '#' },
  { name: 'LinkedIn', Icon: Linkedin, href: '#' },
]

export default function ContactPage() {
  return (
    <section className="flex flex-col items-center gap-[40px] px-[10%] py-24 text-center lg:py-[110px]">
      <h2 className="max-w-[300px] text-h2 text-dark lg:max-w-[520px]">
        Get answers to all your questions.
      </h2>

      <p className="max-w-[300px] text-h4 text-muted lg:max-w-[580px]">
        Problems trying to resolve the conflict between the two major realms of Classical physics:
      </p>

      <Link
        to="/contact"
        className="flex h-[52px] items-center justify-center rounded-[5px] bg-primary px-10 text-btn uppercase text-white hover:opacity-90"
      >
        Contact our company
      </Link>

      <ul className="flex items-center gap-8 text-disabled">
        {socials.map(({ name, Icon, href }) => (
          <li key={name} className="flex">
            <a href={href} aria-label={name} className="flex hover:text-primary">
              <Icon size={30} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
