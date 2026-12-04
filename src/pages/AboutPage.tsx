import { lazy, Suspense, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  Code2,
  GraduationCap,
  Monitor,
  MoveUpRight,
  Rocket,
  Sparkles,
} from "lucide-react";
import me from "@/assets/me.png";

const HalftoneReveal = lazy(() => import("@/components/ui/halftone-reveal"));

const posts = [
  {
    label: "First Year",
    to: "/journey/first-year",
    date: "2023",
    summary: "Foundations: programming basics and first projects.",
  },
  {
    label: "Second Year",
    to: "/journey/second-year",
    date: "2024",
    summary: "Data structures, databases, and teamwork.",
  },
  {
    label: "Third Year",
    to: "/journey/third-year",
    date: "2025",
    summary: "Web development and software engineering.",
  },
  {
    label: "Fourth Year",
    to: "/journey/fourth-year",
    date: "2026",
    summary: "Capstone and preparing for the industry.",
  },
  {
    label: "OJT Story 01",
    to: "/ojt/ojt-story-01",
    date: "2026",
    summary: "First week and onboarding.",
  },
  {
    label: "OJT Story 02",
    to: "/ojt/ojt-story-02",
    date: "2026",
    summary: "My first real task.",
  },
  {
    label: "OJT Story 03",
    to: "/ojt/ojt-story-03",
    date: "2026",
    summary: "Teamwork and challenges.",
  },
  {
    label: "Final Reflection",
    to: "/ojt/final-reflection",
    date: "2026",
    summary: "What changed and what's next.",
  },
];

const affiliations = [
  { name: "AISAT College - Dasma", note: "BS Computer Science" },
  { name: "OPSOLUTION PH, INC.", note: "Intern · 2026" },
  { name: "Capstone", note: "NAVIRA - Vehicle rental system" },
];

const stats = [
  { value: "4", label: "Years studied" },
  { value: "3", label: "OJT stories" },
  { value: "1", label: "Final reflection" },
];

function Chip({ icon, children }: { icon?: ReactNode; children: ReactNode }) {
  return (
    <span className="mx-0.5 inline-flex items-center gap-1 rounded-md border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.02] px-1.5 py-px align-middle text-[0.8em] font-medium leading-none text-white">
      {icon}
      {children}
    </span>
  );
}

function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl">
      {/* Hero */}
      <section className="flex flex-col gap-8 sm:flex-row sm:items-center">
        <div className="aspect-[4/5] w-52 shrink-0 overflow-hidden  p-1 sm:w-64">
          <div className="aspect-[4/5] w-52 shrink-0 sm:w-64">
            <Suspense
              fallback={
                <div className="h-full w-full animate-pulse bg-gradient-to-b from-white/10 to-transparent" />
              }
            >
              <HalftoneReveal
                src={me}
                transparent
                fit="cover"
                mode="mono"
                shape="dot"
                cellSize={4}
                inkColor="#f5f5f5"
                paperColor="#050505"
                revealRadius={120}
                softness={0.6}
                linger={1.2}
                clickBurst={false}
                className="touch-pan-y"
              />
            </Suspense>
          </div>
        </div>

        <div>
          <h1 className="gradient-text text-4xl font-semibold tracking-tight sm:text-5xl">
            Franz Berja
          </h1>
          <p className="mt-5 leading-8 text-white/70">
            I'm a{" "}
            <Chip icon={<GraduationCap size={12} />}>Computer Science</Chip>{" "}
            student. I build <Chip icon={<Monitor size={12} />}>web apps</Chip>{" "}
            and I just finished my{" "}
            <Chip icon={<Rocket size={12} />}>on-the-job training</Chip>. This
            site is my story, from first year to final reflection.
          </p>
          <p className="mt-3 leading-8 text-white/70">
            Each experience shaped how I learn,{" "}
            <Chip icon={<Sparkles size={12} />}>solve problems,</Chip> and grow
            as a <Chip icon={<Code2 size={12} />}>future developer.</Chip> This
            blog captures the lessons and milestones that made my journey
            meaningful.
          </p>

          <div className="mt-5 flex flex-wrap gap-4 font-mono text-xs text-white/60 ">
            <a
              href="https://github.com/geraldfranz"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              github <MoveUpRight size={11} />
            </a>
            <a
              href="https://www.linkedin.com/in/geraldfranzberja/"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              linkedin <MoveUpRight size={11} />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              contact <MoveUpRight size={11} />
            </Link>
          </div>
        </div>
      </section>

      {/* Affiliations + stats */}
      <section className="mt-14 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent">
        <div className="grid grid-cols-1 divide-y divide-white/10 border-b border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {affiliations.map((a) => (
            <div key={a.name} className="p-4">
              <p className="text-sm font-medium">{a.name}</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-white/40">
                {a.note}
              </p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 divide-x divide-white/10">
          {stats.map((s) => (
            <div key={s.label} className="p-4">
              <p className="text-2xl font-medium">{s.value}</p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-white/40">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Journey list */}
      <section className="mt-16 pb-10">
        <div className="flex items-center justify-between font-mono text-xs text-white/50">
          <span>01 — journey</span>
          <Link
            to="/journey/first-year"
            className="uppercase tracking-widest hover:text-white"
          >
            Start reading →
          </Link>
        </div>

        <div className="mt-4 border-t border-white/10">
          {posts.map((p) => (
            <Link
              key={p.to}
              to={p.to}
              className="block border-b border-white/10 py-4 transition hover:bg-gradient-to-r hover:from-white/[0.05] hover:to-transparent"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-sm font-medium text-white">{p.label}</h2>
                <span className="font-mono text-xs text-white/40">
                  {p.date}
                </span>
              </div>
              <p className="mt-1 text-sm text-white/50">{p.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
