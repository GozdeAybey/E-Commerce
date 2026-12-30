import { Link } from 'react-router-dom'
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react'

const socials = [
  { name: 'Twitter', Icon: Twitter, color: 'text-[#55acee]' },
  { name: 'Facebook', Icon: Facebook, color: 'text-[#3b5998]' },
  { name: 'Instagram', Icon: Instagram, color: 'text-black' },
  { name: 'LinkedIn', Icon: Linkedin, color: 'text-[#0a66c2]' },
]

export default function TrialCta() {
  return (
    <section className="flex justify-center">
      <div className="flex w-[90%] max-w-[700px] flex-col items-center gap-[30px] px-2 py-[100px] text-center lg:py-[110px]">
        <h2 className="max-w-[300px] text-h2 text-dark lg:max-w-none">
          Start your 14 days free trial
        </h2>
        <p className="max-w-[310px] text-paragraph text-muted lg:max-w-[410px]">
          Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official
          consequent.
        </p>
        <Link
          to="/contact"
          className="flex h-[52px] items-center justify-center rounded-[5px] bg-primary px-10 text-btn text-white hover:opacity-90"
        >
          Try it free now
        </Link>
        <ul className="flex items-center gap-8 pt-2.5">
          {socials.map(({ name, Icon, color }) => (
            <li key={name} className="flex">
              <a href="#" aria-label={name} className={`flex hover:opacity-70 ${color}`}>
                <Icon size={30} className={name === 'Twitter' ? 'fill-current' : ''} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
