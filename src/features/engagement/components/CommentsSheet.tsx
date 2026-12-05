import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, Eye, Heart, MessageCircle, X } from "lucide-react";

import type { SiteComment } from "@/features/engagement/hooks/useEngagement";

interface CommentsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  comments: SiteComment[];
  commentCount: number;
  views: number;
  likes: number;
  addComment: (name: string, comment: string) => Promise<boolean>;
}

const inputClass =
  "w-full rounded-lg border border-[var(--card-border)] bg-[var(--card-gradient)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-faint)] focus:border-[var(--text-muted)]";

const labelClass = "font-mono text-xs text-[var(--text-subtle)]";

function CommentsSheet({
  isOpen,
  onClose,
  comments,
  commentCount,
  views,
  likes,
  addComment,
}: CommentsSheetProps) {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Escape to close + lock page scroll while open
  useEffect(() => {
    if (!isOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !comment.trim()) {
      setError("Please enter your name and comment.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    const success = await addComment(name, comment);

    if (success) {
      setName("");
      setComment("");
    } else {
      setError("Unable to post your comment. Please try again.");
    }

    setIsSubmitting(false);
  }

  const stats = [
    { label: "views", value: views, icon: Eye },
    { label: "likes", value: likes, icon: Heart },
    { label: "comments", value: commentCount, icon: MessageCircle },
  ];

  return (
    <div
      className={`fixed inset-0 z-50 transition-[visibility] duration-0 ${
        isOpen ? "visible delay-0" : "pointer-events-none invisible delay-300"
      }`}
      aria-hidden={!isOpen}
    >
      {/* Overlay */}
      <button
        type="button"
        tabIndex={isOpen ? 0 : -1}
        aria-label="Close comments panel"
        onClick={onClose}
        className={`absolute inset-0 bg-gradient-to-r from-background/80 to-background/40 backdrop-blur-sm transition-opacity duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Site comments"
        className={`fixed right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-[var(--card-border)] bg-gradient-to-b from-panel-top to-panel-bottom text-[var(--text-primary)] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform motion-reduce:transition-none ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-8">
          {/* Header */}
          <header className="flex items-start justify-between gap-4">
            <div>
              <h2 className="gradient-text text-3xl font-semibold tracking-tight">
                Leave a Comment.
              </h2>
              <p className="mt-1 text-sm leading-7 text-[var(--text-body)]">
                Thoughts and messages from visitors. Say hi, I'd love to hear
                from you.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close comments"
              className="flex size-9 shrink-0 items-center justify-center cursor-pointer rounded-lg border border-[var(--card-border)] bg-[var(--card-gradient)] text-[var(--text-muted)] transition hover:opacity-80"
            >
              <X size={16} />
            </button>
          </header>

          {/* Stats */}
          <section className="mt-5 flex items-center justify-between border-y border-[var(--card-border)] py-4 text-sm text-[var(--text-muted)]">
            {stats.map(({ label, value, icon: Icon }) => (
              <div key={label} className="flex items-center gap-2">
                <Icon size={15} className="shrink-0" />
                <span className="tabular-nums">
                  <span className="font-medium text-[var(--text-primary)]">
                    {value.toLocaleString()}
                  </span>{" "}
                  {label}
                </span>
              </div>
            ))}
          </section>

          {/* form */}
          <section className="mt-8">
            <form onSubmit={handleSubmit} className="mt-3 space-y-3">
              <div className="space-y-2">
                <label htmlFor="guest-name" className={labelClass}>
                  YOUR NAME
                </label>
                <input
                  id="guest-name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Enter your name"
                  maxLength={50}
                  className={inputClass}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="guest-comment" className={labelClass}>
                  YOUR MESSAGE
                </label>
                <textarea
                  id="guest-comment"
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                  placeholder="Write your message..."
                  maxLength={1000}
                  rows={4}
                  className={`${inputClass} resize-none`}
                />
                <p className="font-mono text-xs text-[var(--text-faint)]">
                  {comment.length}/1000
                </p>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-[var(--card-border)] bg-[var(--card-gradient)] px-4 py-3 text-xs text-[var(--text-primary)]"
                >
                  {error}
                </p>
              )}

              <div className="flex items-start justify-end gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 cursor-pointer rounded-lg border border-[var(--card-border)] bg-[var(--card-gradient)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition hover:opacity-80 disabled:opacity-50"
                >
                  {isSubmitting ? "Posting..." : "Post Comment"}
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </form>
          </section>

          {/* comments */}
          <section className="mt-12 pb-4">
            <div className={labelClass}>visitor comments ({commentCount})</div>

            <div className="mt-4 border-t border-[var(--card-border)]">
              {comments.length === 0 ? (
                <div className="border-b border-[var(--card-border)] py-10 text-center">
                  <p className="text-sm text-[var(--text-muted)]">
                    No comments yet.
                  </p>
                  <p className="mt-1 font-mono text-xs text-[var(--text-faint)]">
                    Be the first to leave a message!
                  </p>
                </div>
              ) : (
                comments.map((item) => {
                  const initials = item.name
                    .trim()
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((part) => part[0]?.toUpperCase())
                    .join("");

                  return (
                    <article
                      key={item.id}
                      className="flex gap-4 border-b border-[var(--card-border)] py-5"
                    >
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[var(--card-border)] bg-[var(--card-gradient)] font-mono text-xs text-[var(--text-muted)]">
                        {initials}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-sm font-medium">{item.name}</p>
                          <time className="font-mono text-xs uppercase tracking-widest text-[var(--text-faint)]">
                            {new Date(item.created_at).toLocaleDateString()}
                          </time>
                        </div>

                        <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-7 text-[var(--text-body)]">
                          {item.comment}
                        </p>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
}

export default CommentsSheet;
