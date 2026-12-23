import { socials } from "../data/socials";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="wrap flex flex-col items-center gap-4 text-sm text-muted md:flex-row md:justify-between">
        <p>Designed and built by Lyn Murathimi, {new Date().getFullYear()}</p>
        <ul className="flex gap-3">
          {socials.map(({ label, href, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                {...(external && { target: "_blank", rel: "nonreferrer"})}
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