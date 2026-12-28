import { Facebook, Instagram, Twitter } from 'lucide-react'

const socials = [
  { name: 'Facebook', Icon: Facebook },
  { name: 'Instagram', Icon: Instagram },
  { name: 'Twitter', Icon: Twitter },
]

// Ekip üyesi kartı (tekrar eden bileşen)
export default function TeamCard({ image, name, profession, className = '' }) {
  return (
    <article className={`flex flex-col items-center ${className}`}>
      <img src={image} alt={name} className="flex aspect-[329/231] w-full object-cover" />
      <div className="flex flex-col items-center gap-2.5 pt-10 text-center">
        <h5 className="text-h5 text-dark">{name}</h5>
        <h6 className="text-h6 text-muted">{profession}</h6>
        <ul className="flex items-center gap-5 pt-1 text-primary">
          {socials.map(({ name: label, Icon }) => (
            <li key={label} className="flex">
              <a href="#" aria-label={label} className="flex hover:opacity-70">
                <Icon size={24} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
