import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export interface SiteComment {
  id: number;
  name: string;
  comment: string;
  created_at: string;
}

export interface EngagementStats {
  views: number;
  likes: number;
  comments: number;
}

const initialStats: EngagementStats = {
  views: 0,
  likes: 0,
  comments: 0,
};

function getVisitorId() {
  const existingId = localStorage.getItem("journey-blog-visitor-id");

  if (existingId) {
    return existingId;
  }

  const newId = crypto.randomUUID();

  localStorage.setItem("journey-blog-visitor-id", newId);

  return newId;
}

export function useEngagement() {
  const [stats, setStats] = useState(initialStats);
  const [comments, setComments] = useState<SiteComment[]>([]);
  const [hasLiked, setHasLiked] = useState(
    Boolean(localStorage.getItem("journey-blog-liked")),
  );
  const [isLoading, setIsLoading] = useState(true);

  const fetchEngagement = useCallback(async () => {
    const [statsResult, commentsResult] = await Promise.all([
      supabase.from("site_stats").select("views, likes").eq("id", 1).single(),

      supabase
        .from("site_comments")
        .select("id, name, comment, created_at")
        .order("created_at", { ascending: false }),
    ]);
    console.log("Fetched comments:", commentsResult.data);

    if (statsResult.data && !statsResult.error) {
      setStats((current) => ({
        ...current,
        views: Number(statsResult.data.views),
        likes: Number(statsResult.data.likes),
      }));
    }

    if (commentsResult.data && !commentsResult.error) {
      setComments(commentsResult.data);
      setStats((current) => ({
        ...current,
        comments: commentsResult.data.length,
      }));
    }

    setIsLoading(false);
  }, []);

  useEffect(() => {
    async function initializeEngagement() {
      const visitorId = getVisitorId();

      await supabase.rpc("register_site_view", {
        p_visitor: visitorId,
      });

      await fetchEngagement();
    }

    initializeEngagement();
  }, [fetchEngagement]);

  const likeSite = useCallback(async () => {
    if (hasLiked) {
      return;
    }

    const visitorId = getVisitorId();

    const { data, error } = await supabase.rpc("add_site_like", {
      visitor: visitorId,
    });

    if (error || !data) {
      return;
    }

    localStorage.setItem("journey-blog-liked", "true");
    setHasLiked(true);

    await fetchEngagement();
  }, [fetchEngagement, hasLiked]);

  const addComment = useCallback(
    async (name: string, comment: string) => {
      const visitorId = getVisitorId();

      const { data, error } = await supabase.rpc("add_site_comment", {
        p_name: name.trim(),
        p_comment: comment.trim(),
        p_visitor: visitorId,
      });

      if (error) {
        console.error("Supabase comment error:", error);
        return false;
      }

      if (!data) {
        console.error("Comment rejected by Supabase validation.");
        return false;
      }

      await fetchEngagement();

      return true;
    },
    [fetchEngagement],
  );

  return {
    stats,
    comments,
    hasLiked,
    isLoading,
    likeSite,
    addComment,
    refreshEngagement: fetchEngagement,
  };
}
