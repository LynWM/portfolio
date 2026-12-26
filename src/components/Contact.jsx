import { useState } from "react";
import { Send, Copy, Check, Download } from "lucide-react";
import { email, socials } from "../data/socials";

const ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT;

const field =
  "w-full rounded-[14px] border-[1.5px] border-line bg-surface px-3.5 py-3 focus:border-accent";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("company")) return; // honeypot: bots fill this hidden field in

    if (!ENDPOINT) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the address is still visible on the page */
    }
  }

  return (
    <section id="contact" className="section bg-surface">
      <div className="wrap">
        <h2 className="mb-3 text-[clamp(30px,4vw,40px)] font-bold">Let's talk</h2>
        <p className="mb-9 max-w-[60ch] text-muted">
          Have a role or a project in mind? Send me a message and I'll reply soon.
        </p>

        <div className="grid items-start gap-10 md:grid-cols-2">
          <form onSubmit={handleSubmit} className="grid gap-4">
            <label className="grid gap-1.5 text-[15px] font-medium">
              Name
              <input name="name" required autoComplete="name" className={field} />
            </label>
            <label className="grid gap-1.5 text-[15px] font-medium">
              Email
              <input name="email" type="email" required autoComplete="email" className={field} />
            </label>
            <label className="grid gap-1.5 text-[15px] font-medium">
              Message
              <textarea name="message" required rows={5} className={`${field} resize-y`} />
            </label>

            {/* Honeypot: hidden from people, visible to bots */}
            <input
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute left-[9999px]"
            />

            <button
              type="submit"
              disabled={status === "sending"}
              className="btn btn-fill justify-self-start disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send message"}
              <Send size={16} aria-hidden="true" />
            </button>

            <p role="status" aria-live="polite" className="min-h-6 font-semibold">
              {status === "success" && (
                <span className="text-accent">Message sent. Thanks for reaching out!</span>
              )}
              {status === "error" && (
                <span className="text-red-700">
                  Something went wrong. Please email me directly at {email}.
                </span>
              )}
            </p>
          </form>

          <div className="rounded-[22px] border border-line bg-cream p-7">
            <h3 className="mb-4 text-xl font-semibold">Or reach me directly</h3>

            <div className="mb-5 flex flex-wrap items-center gap-2">
              <a href={`mailto:${email}`} className="font-medium text-accent break-all">
                {email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 rounded-full bg-soft px-3 py-1.5 text-sm font-medium transition-colors hover:bg-accent hover:text-white"
              >
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <ul className="mb-6 space-y-3">
              {socials
                .filter((s) => s.label !== "Email")
                .map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 font-medium hover:text-accent"
                    >
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-soft text-accent">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      {label}
                    </a>
                  </li>
                ))}
            </ul>

            <a href="/Lynette_Murathimi.pdf" download className="btn btn-out">
              <Download size={16} aria-hidden="true" />
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}