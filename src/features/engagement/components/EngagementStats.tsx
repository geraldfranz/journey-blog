import { Eye, Heart, MessageCircle } from "lucide-react";

import { cn } from "@/lib/utils";

interface EngagementStatsProps {
  views: number;
  likes: number;
  comments: number;
  hasLiked: boolean;
  onLike: () => void;
  onOpenComments: () => void;
  isDark: boolean;
}

function EngagementStats({
  views,
  likes,
  comments,
  hasLiked,
  onLike,
  onOpenComments,
  isDark,
}: EngagementStatsProps) {
  // same palette logic as Sidebar: white/black at different opacities
  const muted = isDark ? "text-white/55" : "text-black/55";
  const strong = isDark ? "text-white" : "text-black";
  const hover = isDark ? "hover:text-white" : "hover:text-black";
  const hoverBg = isDark
    ? "hover:bg-gradient-to-r hover:from-white/10 hover:to-transparent"
    : "hover:bg-gradient-to-r hover:from-black/10 hover:to-transparent";

  const itemClass = cn(
    "flex items-center gap-1.5 rounded-md px-2 py-1.5 font-mono text-[13px] tabular-nums transition",
    muted,
  );

  const interactiveClass = cn(itemClass, hover, hoverBg, "cursor-pointer");

  return (
    <div className="flex items-center justify-between">
      {/* Views (not clickable) */}
      <div className={itemClass} title="Views">
        <Eye size={14} className="shrink-0" />
        <span className={strong}>{views.toLocaleString()}</span>
        <span className="sr-only">views</span>
      </div>

      {/* Likes: outline by default, filled once liked */}
      <button
        type="button"
        onClick={onLike}
        aria-pressed={hasLiked}
        aria-label={hasLiked ? "You liked this site" : "Like this site"}
        title={hasLiked ? "Liked" : "Like"}
        className={cn(interactiveClass, hasLiked && strong, "group")}
      >
        <Heart
          size={14}
          fill={hasLiked ? "currentColor" : "none"}
          strokeWidth={2}
          className={cn(
            "shrink-0 transition-transform duration-200 group-active:scale-75",
            hasLiked && "scale-110",
          )}
        />
        <span className={hasLiked ? undefined : strong}>
          {likes.toLocaleString()}
        </span>
        <span className="sr-only">likes</span>
      </button>

      {/* Comments: opens the sheet */}
      <button
        type="button"
        onClick={onOpenComments}
        aria-label="Open comments"
        title="Comments"
        className={interactiveClass}
      >
        <MessageCircle size={14} className="shrink-0" />
        <span className={strong}>{comments.toLocaleString()}</span>
        <span className="sr-only">comments</span>
      </button>
    </div>
  );
}

export default EngagementStats;
