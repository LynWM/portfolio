import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "./BrandIcons";

export default function ProjectCard({ project }) {
  const { slug, title, summary, tags, image, designDecision, liveUrl, codeUrl, hasCaseStudy } =
    project;

  return (
    <article className="flex flex-col overflow-hidden rounded-[22px] border border-line bg-cream">
      {/* Screenshot, or a striped placeholder until you add one */}
      {image ? (
        <img
          src={image}
          alt={`Screenshot of ${title}`}
          className="aspect-16/10 w-full object-cover object-top"
        />
      ) : (
        <div
          aria-hidden="true"
          className="aspect-16/10 w-full bg-[repeating-linear-gradient(135deg,var(--color-soft)_0_14px,var(--color-cream)_14px_28px)]"
        />
      )}

      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="text-2xl font-semibold">{title}</h3>
        <p className="text-muted">{summary}</p>

        <ul className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag} className="chip">
              {tag}
            </li>
          ))}
        </ul>

        {designDecision && (
          <p className="callout text-[15px]">
            <span className="font-semibold">Design decision:</span> {designDecision}
          </p>
        )}

        <div className="mt-auto flex flex-wrap gap-2 pt-3">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-fill btn-sm"
            >
              Live site
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          )}
          {codeUrl && (
            <a
              href={codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-out btn-sm"
            >
              <GithubIcon size={15} />
              Code
            </a>
          )}
          {hasCaseStudy && (
            <Link to={`/projects/${slug}`} className="btn btn-out btn-sm">
              Read more
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}