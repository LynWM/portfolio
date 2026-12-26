import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { projects } from "../data/projects";
import { GithubIcon } from "../components/BrandIcons";

function Block({ title, children }) {
  return (
    <section className="mt-12">
      <h2 className="mb-3 text-[28px] font-bold">{title}</h2>
      {children}
    </section>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  if (!project) {
    return (
      <div className="wrap section">
        <h1 className="mb-4 text-4xl font-bold">Project not found</h1>
        <Link to="/#projects" className="btn btn-fill">
          Back to projects
        </Link>
      </div>
    );
  }

  const {
    title, summary, tags, image, liveUrl, codeUrl,
    role, team, timeline, problem, features, myPart, gallery, designDetail, learned,
  } = project;

  const meta = [
    { label: "My role", value: role },
    { label: "Team", value: team },
    { label: "Timeline", value: timeline },
    { label: "Built with", value: tags.join(", ") },
  ].filter((m) => m.value);

  const prev = projects[index - 1];
  const next = projects[index + 1];

  return (
    <article className="section">
      <div className="wrap max-w-205">
        <Link
          to="/#projects"
          className="mb-8 inline-flex items-center gap-2 font-bold text-accent"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          Back to projects
        </Link>

        <h1 className="mb-4 text-[clamp(34px,6vw,54px)] font-bold">{title}</h1>
        <p className="mb-8 max-w-[56ch] text-xl text-muted">{summary}</p>

        <dl className="grid gap-4 rounded-[22px] border border-line bg-surface p-6 grid-cols-[repeat(auto-fit,minmax(170px,1fr))]">
          {meta.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-sm font-semibold text-accent">{label}</dt>
              <dd className="text-[15px]">{value}</dd>
            </div>
          ))}
        </dl>

        {image ? (
          <img
            src={image}
            alt={`Screenshot of ${title}`}
            className="mt-10 aspect-video w-full rounded-[22px] border border-line object-cover object-top"
          />
        ) : (
          <div
            aria-hidden="true"
            className="mt-10 aspect-video w-full rounded-[22px] border border-line bg-[repeating-linear-gradient(135deg,var(--color-soft)_0_14px,var(--color-cream)_14px_28px)]"
          />
        )}

        <div className="max-w-[64ch]">
          {problem && (
            <Block title="The problem">
              <p>{problem}</p>
            </Block>
          )}

          {features.length > 0 && (
            <Block title="What it does">
              <ul className="list-disc space-y-1.5 pl-5">
                {features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </Block>
          )}

          {myPart && (
            <Block title="My part">
              <p>{myPart}</p>
            </Block>
          )}
        </div>

        {gallery.length > 0 && (
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {gallery.map(({ src, alt }) => (
              <img
                key={src}
                src={src}
                alt={alt}
                className="w-full rounded-[18px] border border-line"
              />
            ))}
          </div>
        )}

        <div className="max-w-[64ch]">
          {designDetail.decision && (
            <Block title="A design decision I made">
              <div className="callout space-y-2">
                <p>
                  <span className="font-semibold">The decision:</span> {designDetail.decision}
                </p>
                {designDetail.why && (
                  <p>
                    <span className="font-semibold">Why:</span> {designDetail.why}
                  </p>
                )}
              </div>
            </Block>
          )}

          {learned.length > 0 && (
            <Block title="What I learned and would improve">
              <ul className="list-disc space-y-1.5 pl-5">
                {learned.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </Block>
          )}
        </div>

        {(liveUrl || codeUrl) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {liveUrl && (
              <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-fill">
                Live site
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            )}
            {codeUrl && (
              <a href={codeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-out">
                <GithubIcon size={16} />
                View code
              </a>
            )}
          </div>
        )}

        <nav
          aria-label="More projects"
          className="mt-14 flex flex-wrap justify-between gap-4 border-t border-line pt-6"
        >
          {prev ? (
            <Link to={`/projects/${prev.slug}`} className="inline-flex items-center gap-2 font-bold text-accent">
              <ArrowLeft size={18} aria-hidden="true" />
              Previous: {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link to={`/projects/${next.slug}`} className="inline-flex items-center gap-2 font-bold text-accent">
              Next: {next.title}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}