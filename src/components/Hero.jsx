import { Link } from "react-router-dom";
import { ArrowRight, Code, Palette, Smartphone } from "lucide-react";
import { socials } from "../data/socials";

const tags = [
  { text: "Software Development", Icon: Code,  className: "top-[6%] right-0" },
  { text: "Mobile Apps", Icon: Smartphone, className: "bottom-[22%] left-0" },
  { text: "UI/UX Design",Icon: Palette, className: "bottom-[2%] right-[6%]" },
];

export default function Hero() {
  return (
    <section className="section pt-12 md:pt-16">
      <div className="wrap grid items-center gap-10 md:grid-cols-[1.1fr_.9fr]">
        <div>
          <p className="mb-1 font-head text-2xl text-accent">Hi there!</p>
          <h1 className="text-[clamp(42px,7vw,74px)] font-bold tracking-tight">
            I'm Lynette Murathimi.
          </h1>
          <p className="mb-7 mt-5 max-w-[50ch] text-[19px] text-muted">
            I am a Junior Software Developer who builds web and mobile products
            that people enjoy using. I come from an IT and full-stack engineering 
            background, and lately I've been drawn to UI/UX and product design, 
            especially how small design choices shape the way people experience a product.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link to="/#projects" className="btn btn-fill">
              View my projects
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/#contact" className="btn btn-out">
              Let's work together
            </Link>
          </div>

          <ul className="mt-7 flex gap-2.5" aria-label="Social links">
            {socials.map(({ label, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  target={external ? "_blank" : undefined}
                  rel= {external ? "noopener noreferrer" : undefined}
                  className="grid h-10.5 w-10.5 place-items-center rounded-full bg-soft transition-colors hover:bg-accent hover:text-white"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Illustration */}
        <div className="relative mx-auto aspect-square w-full max-w-[320px] md:max-w-105">
          <div className="absolute inset-0 rounded-[58%_42%_55%_45%/48%_56%_44%_52%] bg-soft" />
          <img
            src="public/Lyn-bgpixel.png"
            alt="Pixel illustration of Lynette wearing headphones and holding a laptop"
            className="absolute inset-[8%] h-[84%] w-[84%] object-contain"
          />
          {tags.map(({ text, Icon, className}) => (
            <span
              key={text}
              className={`absolute hidden rounded-[14px_14px_14px_2px] border border-line bg-surface px-3 py-2 text-[13px] font-medium shadow-lg shadow-accent/15 sm:inline-flex items-center ${className}`}
            >
                <div className="sm:inline-flex items-center gap-1">
                    <Icon size={14} className=" text-accent" aria-hidden="true" />
                    {text}
                </div>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}