import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Download } from "lucide-react";

const links = [
  { label: "About", to: "/#about" },
  { label: "Skills", to: "/#skills" },
  { label: "Projects", to: "/#projects" },
  { label: "Services", to: "/#services" },
  { label: "Contact", to: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream/90 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      <nav aria-label="Main" className=" wrap max-w-none px-6 md:px-12 wrap flex h-18 items-center justify-between">
        <Link to="/" onClick={close} className="font-head text-2xl font-bold text-accent">
          LM
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="text-[17px] font-medium hover:text-accent">
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <a href="public/Lynette_Murathimi_CV.pdf" download className=" text-[17px] btn btn-out btn-sm  hover:bg-accent hover:text-white">
              <Download size={16} aria-hidden="true" />
              Download CV
            </a>
          </li>
        </ul>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-11 w-11 place-items-center rounded-full bg-soft md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <ul id="mobile-menu" className="wrap flex flex-col gap-4 pb-6 md:hidden">
          {links.map((l) => (
            <li key={l.to}>
              <Link to={l.to} onClick={close} className="block py-1 text-lg font-medium">
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <a href="public/Lynette_Murathimi_CV.pdf" download className="btn btn-fill btn-sm">
              <Download size={16} aria-hidden="true" />
              Download CV
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}