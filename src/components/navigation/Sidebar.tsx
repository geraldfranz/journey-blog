import { NavLink } from "react-router-dom";
import { Briefcase, GraduationCap, Mail, Moon, Sun, User } from "lucide-react";
import { entries } from "@/data/journey";
import { cn } from "@/lib/utils";
import EngagementStats from "@/features/engagement/components/EngagementStats";
import type { EngagementStats as Stats } from "@/features/engagement/hooks/useEngagement";

type Theme = "light" | "dark";

interface SidebarProps {
  onNavigate?: () => void;
  theme: Theme;
  onThemeChange: (theme: Theme, origin: { x: number; y: number }) => void;
  stats: Stats;
  hasLiked: boolean;
  onLike: () => void;
  onOpenComments: () => void;
}

export default function Sidebar({
  onNavigate,
  theme,
  onThemeChange,
  stats,
  hasLiked,
  onLike,
  onOpenComments,
}: SidebarProps) {
  const isDark = theme === "dark";

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "flex items-center gap-3 rounded-md px-2 py-1.5 font-mono text-[13px] transition",
      isDark
        ? isActive
          ? "bg-gradient-to-r from-white/10 to-transparent text-white"
          : "text-white/55 hover:text-white"
        : isActive
          ? "bg-gradient-to-r from-black/10 to-transparent text-black"
          : "text-black/55 hover:text-black",
    );

  const dividerClass = cn(
    "my-4 h-px bg-gradient-to-r to-transparent",
    isDark ? "from-white/15" : "from-black/15",
  );

  const sectionLabelClass = cn(
    "mb-1 flex items-center gap-2 px-2 font-mono text-[11px] uppercase tracking-widest",
    isDark ? "text-white/35" : "text-black/40",
  );

  const journey = entries.filter((e) => e.group === "journey");
  const ojt = entries.filter((e) => e.group === "ojt");

  return (
    <div className="flex h-full flex-col overflow-y-auto px-4 py-6">
      <NavLink
        to="/"
        end
        onClick={onNavigate}
        className={cn(
          "px-2 text-sm font-medium",
          isDark ? "text-white" : "text-black",
        )}
      >
        Franz Berja
      </NavLink>

      <nav className="mt-8">
        <NavLink to="/" end onClick={onNavigate} className={linkClass}>
          <User size={14} /> about
        </NavLink>
        <NavLink to="/contact" onClick={onNavigate} className={linkClass}>
          <Mail size={14} /> contact
        </NavLink>

        <div className={dividerClass} />

        <p className={sectionLabelClass}>
          <GraduationCap size={12} /> journey
        </p>

        {journey.map((e) => (
          <NavLink
            key={e.to}
            to={e.to}
            onClick={onNavigate}
            className={linkClass}
          >
            {e.label.toLowerCase()}
          </NavLink>
        ))}

        <div className={dividerClass} />

        <p className={sectionLabelClass}>
          <Briefcase size={12} /> ojt
        </p>

        {ojt.map((e) => (
          <NavLink
            key={e.to}
            to={e.to}
            onClick={onNavigate}
            className={linkClass}
          >
            {e.label.toLowerCase()}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-8">
        <EngagementStats
          views={stats.views}
          likes={stats.likes}
          comments={stats.comments}
          hasLiked={hasLiked}
          onLike={onLike}
          onOpenComments={onOpenComments}
          isDark={isDark}
        />
        <div className={dividerClass} />

        <div
          className={cn(
            "mx-auto mb-5 flex w-fit items-center gap-0.5 rounded-full border p-0.5",
            isDark
              ? "border-white/10 bg-white/[0.03]"
              : "border-black/10 bg-black/[0.03]",
          )}
        >
          <button
            type="button"
            onClick={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();

              onThemeChange("light", {
                x: rect.left + rect.width / 2,
                y: rect.top + rect.height / 2,
              });
            }}
            aria-label="Light mode"
            aria-pressed={!isDark}
            className={cn(
              "flex h-7 w-7 items-center justify-center rounded-full transition cursor-pointer",
              !isDark
                ? "bg-white text-black shadow-sm"
                : "text-white/40 hover:text-white",
            )}
          >
            <Sun size={13} />
          </button>

          <button
            type="button"
            onClick={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();

              onThemeChange("dark", {
                x: rect.left + rect.width / 2,
                y: rect.top + rect.height / 2,
              });
            }}
            aria-label="Dark mode"
            aria-pressed={isDark}
            className={cn(
              "flex h-7 w-7 items-center justify-center rounded-full transition cursor-pointer",
              isDark
                ? "bg-neutral-800 text-white shadow-sm"
                : "text-black/40 hover:text-black",
            )}
          >
            <Moon size={13} />
          </button>
        </div>

        <p
          className={cn(
            "px-2 text-xs leading-relaxed",
            isDark ? "text-white/45" : "text-black/45",
          )}
        >
          For work, collabs and everything else, reach me at
        </p>

        <a
          href="mailto:gfranzb05@gmail.com"
          className={cn(
            "mt-2 flex items-center gap-2 px-2 font-mono text-[13px]",
            isDark ? "text-white" : "text-black",
          )}
        >
          gfranzb05@gmail.com
        </a>
      </div>
    </div>
  );
}
