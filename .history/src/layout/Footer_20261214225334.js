import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { footerColumns } from "../data/homeData";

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
              <Facebook s ize={24} />
              <Instagram size={24} />
              <Twitter size={24} />
            </div>
          </div>

          {/* Linkler + abonelik */}
          <div className="flex flex-col gap-10 lg:flex-row lg:flex-wrap lg:justify-between lg:gap-y-10">
            {footerColumns.map((col) => (
              <div key={col.title} className="flex flex-col gap-5 lg:w-[140px]">
                <h5 className="text-base font-bold text-dark">{col.title}</h5>
                <ul className="flex flex-col gap-3">
                  {col.links.map((label) => (
                    <li key={label}>
                      <Link to="/" className="text-sm font-bold text-muted hover:text-dark">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="flex flex-col gap-5 lg:w-[250px]">
              <h5 className="text-base font-bold text-dark">Get In Touch</h5>
              <form
                className="flex w-full"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Your Email"
                  className="flex min-w-0 flex-1 rounded-l-[5px] border border-gray-200 bg-gray-100 px-4 py-4 text-sm outline-none focus:border-primary"
                />
                <button
                  type="submit"
                  className="flex items-center rounded-r-[5px] bg-primary px-5 text-sm text-white transition-opacity hover:opacity-90"
                >
                  Subscribe
                </button>
              </form>
              <p className="text-xs text-muted">Lore imp sum dolor Amit</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-full bg-white">
        <p className="mx-auto w-full max-w-[1050px] px-6 py-6 text-sm font-bold text-muted lg:px-0">
          Made With Love By Finland All Right Reserved
        </p>
      </div>
    </footer>
  );
}