import { Heart } from "lucide-react";
import { socials } from "../data/socials";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="wrap max-w-none px-6 md:px-12 grid items-center gap-5 text-center text-sm text-muted md:grid-cols-3">
        <p className="flex items-center justify-center gap-1.5 md:justify-self-start text-base">
          Designed and built with
          <Heart size={16} className="fill-accent text-accent" aria-label="love" />
        </p>

        <p className="md:justify-self-center text-base">
          &copy; {new Date().getFullYear()} LynWM. All rights reserved.
        </p>

        <ul className="flex justify-center gap-3 md:justify-self-end">
          {socials.map(({ label, href, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="grid h-10 w-10 place-items-center rounded-full bg-soft text-ink transition-colors hover:bg-accent hover:text-white"
              >
                <Icon size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}