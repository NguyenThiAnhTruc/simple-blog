"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Comment } from "@/types/database";
import { CommentList } from "./comment-list";

interface RealtimeCommentsProps {
  postId: string;
  initialComments: Comment[];
}

export function RealtimeComments({
  postId,
  initialComments,
}: RealtimeCommentsProps) {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  useEffect(() => {
    const supabase = createClient();
    // Subscribe to realtime changes for comments on this post
    const channel = supabase
      .channel("comments:realtime:" + postId)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "comments",
          filter: `post_id=eq.${postId}`,
        },
        (payload) => {
          if (payload.eventType === "INSERT") {
            setComments((prev) => [...prev, payload.new as Comment]);
          } else if (payload.eventType === "DELETE") {
            setComments((prev) => prev.filter((c) => c.id !== payload.old.id));
          } else if (payload.eventType === "UPDATE") {
            setComments((prev) =>
              prev.map((c) =>
                c.id === payload.new.id ? (payload.new as Comment) : c,
              ),
            );
          }
        },
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [postId]);

  return <CommentList comments={comments} />;
}
