import { NavLink } from "react-router-dom";
import { Briefcase, GraduationCap, Mail, User } from "lucide-react";
import { entries } from "@/data/journey";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 rounded-md px-2 py-1.5 font-mono text-[13px] transition ${
    isActive
      ? "bg-gradient-to-r from-white/10 to-transparent text-white"
      : "text-white/55 hover:text-white"
  }`;

const Divider = () => (
  <div className="my-4 h-px bg-gradient-to-r from-white/15 to-transparent" />
);

export default function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const journey = entries.filter((e) => e.group === "journey");
  const ojt = entries.filter((e) => e.group === "ojt");

  return (
    <div className="flex h-full flex-col overflow-y-auto px-4 py-6">
      <NavLink
        to="/"
        end
        onClick={onNavigate}
        className="px-2 text-sm font-medium text-white"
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

        <Divider />
        <p className="mb-1 flex items-center gap-2 px-2 font-mono text-[11px] uppercase tracking-widest text-white/35">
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

        <Divider />
        <p className="mb-1 flex items-center gap-2 px-2 font-mono text-[11px] uppercase tracking-widest text-white/35">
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
        <div className="mb-4 h-px bg-gradient-to-r from-white/15 to-transparent" />
        <p className="px-2 text-xs leading-relaxed text-white/45">
          For work, collabs and everything else, reach me at
        </p>
        <a
          href="mailto:gfranzb05@gmail.com"
          className="mt-2 flex items-center gap-2 px-2 font-mono text-[13px] text-white"
        >
          gfranzb05@gmail.com
        </a>
      </div>
    </div>
  );
}
