import { Link, useParams } from "react-router-dom";
import { entries } from "@/data/journey";
import { journeyContent } from "@/data/journey-content";
import Stack from "@/components/Stack";

const loadGallery = (images: Record<string, unknown>) =>
  Object.entries(images)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, src], index) => ({
      src: src as string,
      alt: `Gallery memory ${index + 1}`,
      caption: `Memory ${String(index + 1).padStart(2, "0")}`,
    }));

const firstYearPhotos = loadGallery(
  import.meta.glob("@/assets/first-year-gallery/*.{jpg,jpeg,png,webp}", {
    eager: true,
    query: "?url",
    import: "default",
  }),
);

const secondYearPhotos = loadGallery(
  import.meta.glob("@/assets/second-year-gallery/*.{jpg,jpeg,png,webp}", {
    eager: true,
    query: "?url",
    import: "default",
  }),
);

const thirdYearPhotos = loadGallery(
  import.meta.glob("@/assets/third-year-gallery/*.{jpg,jpeg,png,webp}", {
    eager: true,
    query: "?url",
    import: "default",
  }),
);

const fourthYearPhotos = loadGallery(
  import.meta.glob("@/assets/fourth-year-gallery/*.{jpg,jpeg,png,webp}", {
    eager: true,
    query: "?url",
    import: "default",
  }),
);

const yearPhotos = {
  "first-year": firstYearPhotos,
  "second-year": secondYearPhotos,
  "third-year": thirdYearPhotos,
  "fourth-year": fourthYearPhotos,
};

function JourneyPage() {
  const { year } = useParams();

  const entry = entries.find(
    (item) => item.group === "journey" && item.to.endsWith(year ?? ""),
  );

  const content = year ? journeyContent[year] : undefined;

  if (!entry || !content) {
    return (
      <main className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Journey Not Found
        </h1>
        <p className="mt-5 leading-8 text-[var(--text-body)]">
          This academic journey entry does not exist.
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

  const photos = yearPhotos[year as keyof typeof yearPhotos] ?? content.photos;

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

              <div className="mt-4 max-w-3xl space-y-4">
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
          <span>05 — moments & memories</span>
        </div>
        <p className="pb-5 leading-8 text-[var(--text-body)]">
          A collection of moments from this academic year.
        </p>

        <div className="mx-auto h-60 w-full max-w-md sm:h-72">
          <Stack
            cards={photos.map((photo) => (
              <div className="relative h-full w-full">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  draggable={false}
                  className="grayscale contrast-120"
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

export default JourneyPage;
