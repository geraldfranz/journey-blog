import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(`Portfolio Message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );

    window.location.href = `mailto:gfranzb05@gmail.com?subject=${subject}&body=${body}`;
  }

  const inputClass =
    "w-full rounded-lg border border-[var(--card-border)] bg-[var(--card-gradient)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-faint)] focus:border-[var(--text-muted)]";

  const contactLinkClass =
    "flex items-center justify-between gap-4 border-b border-[var(--card-border)] py-5 transition hover:bg-black/[0.03] dark:hover:bg-white/[0.05]";

  return (
    <main className="mx-auto max-w-3xl">
      {/* Header */}
      <header>
        <p className="font-mono text-xs text-[var(--text-subtle)]">
          LET'S CONNECT
        </p>

        <h1 className="gradient-text mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          Get in Touch.
        </h1>

        <p className="mt-5 max-w-2xl leading-8 text-[var(--text-body)]">
          Have a question, an opportunity, or just want to connect? Feel free to
          reach out. I'd be happy to hear from you.
        </p>
      </header>

      {/* Contact Information */}
      <section className="mt-14">
        <div className="border-t border-[var(--card-border)]">
          <a href="mailto:gfranzb05@gmail.com" className={contactLinkClass}>
            <div className="flex items-center gap-4">
              <FaEnvelope size={18} className="text-[var(--text-muted)]" />
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-faint)]">
                  Email
                </p>
                <p className="mt-1 text-sm font-medium">gfranzb05@gmail.com</p>
              </div>
            </div>
            <ArrowUpRight size={16} className="text-[var(--text-faint)]" />
          </a>

          <a
            href="https://github.com/geraldfranz"
            target="_blank"
            rel="noreferrer"
            className={contactLinkClass}
          >
            <div className="flex items-center gap-4">
              <FaGithub size={18} className="text-[var(--text-muted)]" />
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-faint)]">
                  GitHub
                </p>
                <p className="mt-1 text-sm font-medium">
                  github.com/geraldfranz
                </p>
              </div>
            </div>
            <ArrowUpRight size={16} className="text-[var(--text-faint)]" />
          </a>

          <a
            href="https://www.linkedin.com/in/geraldfranzberja/"
            target="_blank"
            rel="noreferrer"
            className={contactLinkClass}
          >
            <div className="flex items-center gap-4">
              <FaLinkedin size={18} className="text-[var(--text-muted)]" />
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-faint)]">
                  LinkedIn
                </p>
                <p className="mt-1 text-sm font-medium">
                  linkedin.com/in/geraldfranzberja
                </p>
              </div>
            </div>
            <ArrowUpRight size={16} className="text-[var(--text-faint)]" />
          </a>
        </div>
      </section>

      {/* Contact Form */}
      <section className="mt-16 pb-10">
        <div className="font-mono text-xs text-[var(--text-subtle)]">
          01 — send a message
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-4 space-y-5 border-t border-[var(--card-border)] pt-6"
        >
          <div className="space-y-2">
            <label
              htmlFor="name"
              className="font-mono text-xs text-[var(--text-subtle)]"
            >
              YOUR NAME
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter your name"
              required
              className={inputClass}
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="email"
              className="font-mono text-xs text-[var(--text-subtle)]"
            >
              YOUR EMAIL
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
              required
              className={inputClass}
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="message"
              className="font-mono text-xs text-[var(--text-subtle)]"
            >
              YOUR MESSAGE
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Write your message..."
              rows={5}
              required
              className={`${inputClass} resize-y`}
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--card-border)] bg-[var(--card-gradient)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition hover:opacity-80"
          >
            Send Message
            <ArrowUpRight size={15} />
          </button>
        </form>
      </section>
    </main>
  );
}

export default ContactPage;
