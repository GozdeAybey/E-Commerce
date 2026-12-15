import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { accountLinks, menuItems } from "../data/navLinks";

const socials = [
  { label: "Facebook", Icon: Facebook },
  { label: "Instagram", Icon: Instagram },
  { label: "Twitter", Icon: Twitter },
];

function FooterColumn({ title, links }) {
  return (
    <div className="flex flex-col gap-5 lg:w-[140px]">
      <h5 className="text-base font-bold text-dark">{title}</h5>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.to}>
            <Link to={link.to} className="text-sm font-bold text-muted hover:text-dark">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="flex w-full flex-col">
      <div className="flex w-full flex-col bg-surface">
        <div className="mx-auto flex w-full max-w-[1050px] flex-col gap-10 px-6 py-10 lg:px-0">
          {/* Logo + sosyal medya */}
          <div className="flex flex-col gap-4 border-b border-gray-200 pb-8 lg:flex-row lg:items-center lg:justify-between">
            <Link to="/" className="text-2xl font-bold text-dark">
              Bandage
            </Link>
            <div className="flex items-center gap-5 text-primary">
              {socials.map(({ label, Icon }) => (
                <button key={label} type="button" aria-label={label} className="flex">
                  <Icon size={24} />
                </button>
              ))}
            </div>
          </div>

          {/* Linkler + abonelik */}
          <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
            <FooterColumn title="Pages" links={menuItems} />
            <FooterColumn title="Account" links={accountLinks} />

            <div className="flex flex-col gap-5 lg:w-[250px]">
              <h5 className="text-base font-bold text-dark">Get In Touch</h5>
              <form className="flex w-full" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Your Email"
                  aria-label="Your Email"
                  className="flex min-w-0 flex-1 rounded-l-[5px] border border-gray-200 bg-gray-100 px-4 py-4 text-sm outline-none focus:border-primary"
                />
                <button
                  type="submit"
                  className="flex items-center rounded-r-[5px] bg-primary px-5 text-sm text-white transition-opacity hover:opacity-90"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-full bg-white">
        <p className="mx-auto w-full max-w-[1050px] px-6 py-6 text-sm font-bold text-muted lg:px-0">
          © {new Date().getFullYear()} Bandage. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
