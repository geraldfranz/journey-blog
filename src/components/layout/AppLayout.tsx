import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { flushSync } from "react-dom";

import Sidebar from "../navigation/Sidebar";
import { DotPattern } from "@/components/ui/dot-pattern";
import CommentsSheet from "@/features/engagement/components/CommentsSheet";
import { useEngagement } from "@/features/engagement/hooks/useEngagement";
import { cn } from "@/lib/utils";

import {
  USE_SAMPLE_COMMENTS,
  sampleComments,
  sampleStats,
} from "@/features/engagement/mock/sampleComments";

type Theme = "light" | "dark";

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => unknown;
};

function AppLayout() {
  const { pathname } = useLocation();

  const [open, setOpen] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(false);

  const { stats, comments, hasLiked, likeSite, addComment } = useEngagement();

  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "light" ? "light" : "dark";
  });

  function handleThemeChange(
    nextTheme: Theme,
    origin: { x: number; y: number },
  ) {
    if (nextTheme === theme) return;

    const root = document.documentElement;

    const radius = Math.hypot(
      Math.max(origin.x, window.innerWidth - origin.x),
      Math.max(origin.y, window.innerHeight - origin.y),
    );

    root.style.setProperty("--theme-transition-x", `${origin.x}px`);
    root.style.setProperty("--theme-transition-y", `${origin.y}px`);
    root.style.setProperty("--theme-transition-radius", `${radius}px`);

    const startViewTransition = (document as ViewTransitionDocument)
      .startViewTransition;

    if (!startViewTransition) {
      setTheme(nextTheme);
      return;
    }

    startViewTransition.call(document, () => {
      flushSync(() => {
        setTheme(nextTheme);
      });
    });
  }

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const sidebarContent = (
    <Sidebar
      onNavigate={() => setOpen(false)}
      theme={theme}
      onThemeChange={handleThemeChange}
      stats={stats}
      hasLiked={hasLiked}
      onLike={likeSite}
      onOpenComments={() => setCommentsOpen(true)}
    />
  );

  return (
    <div className="min-h-screen lg:flex">
      {/* Desktop sidebar */}
      <aside
        className={cn(
          "z-10 hidden border-r px-4 py-8 backdrop-blur-xl lg:sticky lg:top-0 lg:block lg:h-screen lg:w-60 lg:shrink-0 lg:overflow-y-auto",
          theme === "dark"
            ? "border-white/10 bg-gradient-to-b from-white/[0.05] to-black/40"
            : "border-black/10 bg-gradient-to-b from-white/90 to-white/60",
        )}
      >
        {sidebarContent}
      </aside>

      {/* Mobile top bar */}
      <header
        className={cn(
          "sticky top-0 z-30 flex items-center justify-between border-b px-4 py-3 backdrop-blur-xl lg:hidden",
          theme === "dark"
            ? "border-white/10 bg-gradient-to-b from-white/10 to-black/60"
            : "border-black/10 bg-gradient-to-b from-white/90 to-white/70",
        )}
      >
        <span className="text-sm font-medium">Franz Berja</span>
        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-current/10"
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
            "absolute inset-0 backdrop-blur-sm transition-opacity duration-300",
            theme === "dark" ? "bg-black/70" : "bg-black/30",
            open ? "opacity-100" : "opacity-0",
          )}
        />
        <aside
          className={cn(
            "absolute inset-y-0 left-0 w-64 max-w-[85%] overflow-y-auto border-r px-4 py-8 transition-transform duration-300",
            theme === "dark"
              ? "border-white/10 bg-gradient-to-b from-neutral-900 to-black"
              : "border-black/10 bg-gradient-to-b from-white to-neutral-100",
            open ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="absolute right-4 top-4 opacity-60"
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
            "pointer-events-none fixed inset-0 -z-10 h-full w-full lg:left-60 lg:w-[calc(100%-15rem)]",
            theme === "dark" ? "text-white/20" : "text-black/15",
            "[mask-image:radial-gradient(ellipse_at_center,transparent_55%,white_100%)]",
            "opacity-45",
          )}
        />

        <div className="relative mx-auto w-full max-w-5xl">
          <Outlet />
        </div>
      </main>

      {/* Global comments sheet */}
      <CommentsSheet
        isOpen={commentsOpen}
        onClose={() => setCommentsOpen(false)}
        comments={USE_SAMPLE_COMMENTS ? sampleComments : comments}
        commentCount={
          USE_SAMPLE_COMMENTS ? sampleComments.length : comments.length
        }
        views={USE_SAMPLE_COMMENTS ? sampleStats.views : stats.views}
        likes={USE_SAMPLE_COMMENTS ? sampleStats.likes : stats.likes}
        addComment={addComment}
      />
    </div>
  );
}

export default AppLayout;
