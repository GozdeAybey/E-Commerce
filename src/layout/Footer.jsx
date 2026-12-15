import { Link } from 'react-router-dom'
import { Facebook, Instagram, Twitter } from 'lucide-react'

const linkGroups = [
  { title: 'Company Info', links: ['About Us', 'Carrier', 'We are hiring', 'Blog'] },
  { title: 'Legal', links: ['About Us', 'Carrier', 'We are hiring', 'Blog'] },
  {
    title: 'Features',
    links: ['Business Marketing', 'User Analytic', 'Live Chat', 'Unlimited Support'],
  },
  { title: 'Resources', links: ['IOS & Android', 'Watch a Demo', 'Customers', 'API'] },
]

const socials = [
  { name: 'Facebook', Icon: Facebook, href: '#' },
  { name: 'Instagram', Icon: Instagram, href: '#' },
  { name: 'Twitter', Icon: Twitter, href: '#' },
]

export default function Footer() {
  return (
    <footer className="flex flex-col">
      {/* Brand + sosyal medya */}
      <div className="flex flex-col bg-light-gray">
        <div className="mx-auto flex w-full max-w-[1050px] flex-col gap-4 px-[10%] py-8 md:flex-row md:items-center md:justify-between md:border-b md:border-[#E6E6E6] md:px-0 md:py-10 lg:w-[88%]">
          <Link to="/" className="text-2xl font-bold tracking-[0.1px] text-dark">
            Bandage
          </Link>
          <ul className="flex items-center gap-5 text-primary md:pr-10">
            {socials.map(({ name, Icon, href }) => (
              <li key={name} className="flex">
                <a href={href} aria-label={name} className="flex hover:opacity-70">
                  <Icon size={24} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Link grupları + newsletter */}
      <div className="mx-auto flex w-full max-w-[1050px] flex-col gap-8 px-[10%] py-12 md:flex-row md:flex-wrap md:gap-x-0 md:gap-y-10 md:px-0 md:py-12 lg:w-[88%] lg:flex-nowrap">
        {linkGroups.map(({ title, links }) => (
          <nav key={title} className="flex flex-col gap-5 md:w-1/4 lg:w-auto lg:flex-1">
            <h5 className="text-base font-bold tracking-[0.1px] text-dark">{title}</h5>
            <ul className="flex flex-col gap-[10px]">
              {links.map((label, i) => (
                <li key={`${label}-${i}`} className="flex">
                  <Link
                    to="/"
                    className="text-sm font-bold tracking-[0.2px] text-muted hover:text-primary"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="flex flex-col gap-5 md:w-1/2 lg:w-auto lg:flex-[1.6]">
          <h5 className="text-base font-bold tracking-[0.1px] text-dark">Get In Touch</h5>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col gap-1"
          >
            <div className="flex w-full max-w-[321px]">
              <input
                type="email"
                placeholder="Your Email"
                aria-label="Your Email"
                className="min-w-0 flex-1 rounded-l-[5px] border border-[#E6E6E6] bg-light-gray px-5 py-4 text-sm text-dark outline-none placeholder:text-muted focus:border-primary"
              />
              <button
                type="submit"
                className="flex items-center justify-center rounded-r-[5px] bg-primary px-5 text-sm text-white hover:opacity-90"
              >
                Subscribe
              </button>
            </div>
            <p className="px-[2px] text-xs tracking-[0.2px] text-muted">
              Lore imp sum dolor Amit
            </p>
          </form>
        </div>
      </div>

      {/* Copyright */}
      <div className="flex bg-light-gray">
        <p className="mx-auto w-full max-w-[1050px] px-[10%] py-6 text-center text-sm font-bold tracking-[0.2px] text-muted md:px-0 md:text-left lg:w-[88%]">
          Made With Love By Finland All Right Reserved
        </p>
      </div>
    </footer>
  )
}
