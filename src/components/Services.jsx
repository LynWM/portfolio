import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { services } from "../data/services";

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <h2 className="mb-3 text-[clamp(30px,4vw,40px)] font-bold">Services</h2>
        <p className="mb-9 max-w-[60ch] text-muted">
          Ways we can work together on freelance projects.
        </p>

        <ul className="grid gap-6 grid-cols[repeat(auto-fit,minmax(260px,1fr))]">
          {services.map(({ title, description, Icon }) => (
            <li key={title} className="card p-7">
              <span className="mb-4 grid h-11 w-11 place-items-center rounded-full bg-soft text-accent">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3 className="mb-2 text-xl font-semibold">{title}</h3>
              <p className="text-muted">{description}</p>
            </li>
          ))}
        </ul>

        <Link to="/#contact" className="btn btn-fill mt-9">
          Start a project
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}