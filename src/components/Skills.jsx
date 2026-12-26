import { Award } from "lucide-react";
import { skillGroups, certification } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <h2 className="mb-3 text-[clamp(30px,4vw,40px)] font-bold">Skills</h2>
        <p className="mb-7 max-w-[80ch] text-muted">
          The languages and tools I use to take a product from idea to something people can open and use.
        </p>

        <div className="grid gap-6 grid-cols-[repeat(auto-fit,minmax(260px,1fr))]">
          {skillGroups.map(({ title, Icon, items }) => (
            <div key={title} className="card">
                <div className="flex gap-3">
                    <span className="mb-4 grid h-8 w-8 place-items-center rounded-full bg-soft text-accent">
                        <Icon size={18} aria-hidden="true" />
                    </span> 

                    <h3 className="mb-3 text-xl font-semibold">{title}</h3>
                </div>

              <ul className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-7 flex items-center gap-2 text-[15px] text-muted">
          <Award size={18} className="shrink-0 text-accent" aria-hidden="true" />
          <span>
            <span className="font-semibold text-ink">Certification:</span> {certification}
          </span>
        </p>
      </div>
    </section>
  );
}