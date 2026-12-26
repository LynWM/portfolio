import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

const arrowBtn =
  "absolute top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface text-accent shadow-lg shadow-accent/20 transition-colors hover:bg-accent hover:text-white";

export default function Projects() {
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const scrollByCard = (direction) => {
    const el = trackRef.current;
    const card = el.querySelector("[data-card]");
    el.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: "smooth" });
  };

  return (
    <section id="projects" className="section bg-surface">
      <div className="wrap">
        <h2 className="mb-3 text-[clamp(30px,4vw,40px)] font-bold">Projects</h2>
        <p className="mb-9 max-w-[60ch] text-muted">
          Two things I've built, from a team capstone to a solo final-year app.
        </p>

        <div className="relative">
          {canPrev && (
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous projects"
              className={`${arrowBtn} left-0 -translate-x-1/2`}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
          )}

          {canNext && (
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next projects"
              className={`${arrowBtn} right-0 translate-x-1/2`}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          )}

          <ul
            ref={trackRef}
            onScroll={update}
            tabIndex={0}
            aria-label="Projects"
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 scrollbar-none [&::-webkit-scrollbar]:hidden"
          >
            {projects.map((project) => (
              <li
                key={project.slug}
                data-card
                className="grid w-full shrink-0 snap-start sm:w-[calc(50%-12px)]"
              >
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}