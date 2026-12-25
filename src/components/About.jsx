import { facts, interests } from "../data/about";

export default function About() {
  return (
    <section id="about" className="section bg-surface">
      <div className="wrap grid gap-12 md:grid-cols-[1.2fr_.8fr]">
        <div>
          <h2 className="mb-5 text-[clamp(30px,4vw,40px)] font-bold">About me</h2>

          <div className="max-w-[62ch] space-y-4">
            <p>
              I started in IT and moved into full-stack software development because I wanted to build
              things people actually use, that eases their day to day activities.
            </p>
            <p>
              The more I build, the more I notice that small decisions, like spacing, wording, or
              how many taps a task takes, decide whether a product feels effortless or
              frustrating. That's why I care about the interface as much as the code behind it.
            </p>
            <p>
              I like taking an idea, figuring out how it should work, and turning it into
              something efficient.
            </p>
          </div>

          <div className="mt-8">
            <h3 className="mb-3 text-lg font-semibold">Outside of code, I enjoy:</h3>
            <ul className="flex flex-wrap gap-2">
              {interests.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Fact strip */}
        <aside className="self-start rounded-[22px] border border-line bg-cream ml-4 p-6">
          <h3 className="sr-only">Quick facts</h3>
          <dl className="space-y-5">
            {facts.map(({ label, value, Icon }) => (
              <div key={label} className="flex gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-soft text-accent">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-sm font-semibold text-accent">{label}</dt>
                  <dd>{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}