import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const socials = [
  { label: "Email", href: "mailto:lynmurathimi@gmail.com", Icon: Mail },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/lynettemurathimi/", Icon: LinkedinIcon },
  { label: "GitHub", href: "https://github.com/LynWM", Icon: GithubIcon },
];

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="wrap flex flex-col items-center gap-4 text-sm text-muted md:flex-row md:justify-between">
        <p>Designed and built by Lyn Murathimi, {new Date().getFullYear()}</p>
        <ul className="flex gap-3">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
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