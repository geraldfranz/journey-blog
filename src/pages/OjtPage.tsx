import { Link, useParams } from "react-router-dom";
import { entries } from "@/data/journey";
import { ojtContent } from "@/data/ojt-content";
import Stack from "@/components/Stack";

const ojtPhotos = {
  "ojt-story-01": Object.entries(
    import.meta.glob("@/assets/ojt-story-01-gallery/*.{jpg,jpeg,png,webp}", {
      eager: true,
      query: "?url",
      import: "default",
    }),
  )
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, src], index) => ({
      src: src as string,
      alt: `OJT Story 01 memory ${index + 1}`,
      caption: `Memory ${String(index + 1).padStart(2, "0")}`,
    })),

  "ojt-story-02": Object.entries(
    import.meta.glob("@/assets/ojt-story-02-gallery/*.{jpg,jpeg,png,webp}", {
      eager: true,
      query: "?url",
      import: "default",
    }),
  )
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, src], index) => ({
      src: src as string,
      alt: `OJT Story 02 memory ${index + 1}`,
      caption: `Memory ${String(index + 1).padStart(2, "0")}`,
    })),

  "ojt-story-03": Object.entries(
    import.meta.glob("@/assets/ojt-story-03-gallery/*.{jpg,jpeg,png,webp}", {
      eager: true,
      query: "?url",
      import: "default",
    }),
  )
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, src], index) => ({
      src: src as string,
      alt: `OJT Story 03 memory ${index + 1}`,
      caption: `Memory ${String(index + 1).padStart(2, "0")}`,
    })),
};

function OjtPage() {
  const { post } = useParams();

  const entry = entries.find(
    (item) => item.group === "ojt" && item.to.endsWith(post ?? ""),
  );

  const content = post ? ojtContent[post] : undefined;

  if (!entry || !content) {
    return (
      <main className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          OJT Story Not Found
        </h1>
        <p className="mt-5 leading-8 text-[var(--text-body)]">
          This OJT entry does not exist.
        </p>
        <Link
          to="/"
          className="mt-5 inline-block text-sm text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
        >
          ← Back to About
        </Link>
      </main>
    );
  }

  const photos =
    post === "final-reflection"
      ? [
          ...ojtPhotos["ojt-story-01"],
          ...ojtPhotos["ojt-story-02"],
          ...ojtPhotos["ojt-story-03"],
        ]
      : post
        ? (ojtPhotos[post as keyof typeof ojtPhotos] ?? [])
        : [];

  return (
    <article className="mx-auto max-w-3xl">
      {/* Header */}
      <header>
        <p className="font-mono text-xs text-[var(--text-subtle)]">
          {entry.date} · {entry.label.toUpperCase()}
        </p>

        <h1 className="gradient-text mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          {content.title}
        </h1>

        <p className="mt-5 leading-8 text-[var(--text-body)]">
          {content.introduction}
        </p>
      </header>

      {/* Story Sections */}
      <section className="mt-14">
        <div className="border-t border-[var(--card-border)]">
          {content.sections.map((section, index) => (
            <section
              key={section.heading}
              className="border-b border-[var(--card-border)] py-6"
            >
              <p className="font-mono text-xs text-[var(--text-subtle)]">
                {String(index + 1).padStart(2, "0")} —{" "}
                {section.heading.toLowerCase()}
              </p>

              <div className="mt-4 space-y-4">
                {section.content.map((paragraph, paragraphIndex) => (
                  <p
                    key={paragraphIndex}
                    className="leading-8 text-[var(--text-body)]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="mt-4 pb-10 space-y-4">
        <div className="font-mono text-xs text-[var(--text-subtle)]">
          05 — moments & memories
        </div>
        <p className="pb-5 mb-6 text-sm text-[var(--text-muted)]">
          A collection of moments from my internship experience.
        </p>

        <div className="mx-auto h-60 w-full max-w-md sm:h-72">
          <Stack
            cards={photos.map((photo) => (
              <div className="relative h-full w-full">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  draggable={false}
                  className="grayscale contrast-110"
                />
              </div>
            ))}
            layout="fan"
            visible={4}
            spread={0.7}
            radius={12}
            sendToBackOnClick
            className="h-full w-full"
          />
        </div>
      </section>
    </article>
  );
}

export default OjtPage;
