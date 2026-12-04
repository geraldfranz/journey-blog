import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Sidebar from "../navigation/Sidebar";
import { DotPattern } from "@/components/ui/dot-pattern";
import { cn } from "@/lib/utils";

function AppLayout() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  // scroll to top on every page change (no setState, so no lint warning)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const sidebarContent = <Sidebar onNavigate={() => setOpen(false)} />;

  return (
    <div className="min-h-screen text-white lg:flex">
      {/* Desktop sidebar */}
      <aside className="z-10 hidden border-r border-white/10 bg-gradient-to-b from-white/[0.05] to-black/40 px-4 py-8 backdrop-blur-xl lg:sticky lg:top-0 lg:block lg:h-screen lg:w-60 lg:shrink-0 lg:overflow-y-auto">
        {sidebarContent}
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-gradient-to-b from-white/10 to-black/60 px-4 py-3 backdrop-blur-xl lg:hidden">
        <span className="text-sm font-medium">Franz Berja</span>
        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10"
        >
          <Menu size={20} />
        </button>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden",
          !open && "pointer-events-none",
        )}
        aria-hidden={!open}
      >
        <button
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className={cn(
            "absolute inset-0 bg-gradient-to-r from-black/80 to-black/40 backdrop-blur-sm transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0",
          )}
        />
        <aside
          className={cn(
            "absolute inset-y-0 left-0 w-64 max-w-[85%] overflow-y-auto border-r border-white/10 bg-gradient-to-b from-neutral-900 to-black px-4 py-8 transition-transform duration-300",
            open ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="absolute right-4 top-4 text-white/60"
          >
            <X size={18} />
          </button>
          {sidebarContent}
        </aside>
      </div>

      {/* Content */}
      <main className="relative z-10 min-h-screen min-w-0 flex-1 px-6 py-10 sm:px-10 lg:px-16">
        <DotPattern
          className={cn(
            "pointer-events-none fixed inset-0 -z-10 h-full w-full lg:left-60",
            "text-white/20",
            "[mask-image:radial-gradient(ellipse_at_center,transparent_25%,white_85%)]",
          )}
        />

        <div className="relative mx-auto w-full max-w-5xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AppLayout;
