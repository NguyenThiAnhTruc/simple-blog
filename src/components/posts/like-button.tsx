"use client";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { Like } from "@/types/database";

interface LikeButtonProps {
  postId: string;
  userId: string | null;
}

export function LikeButton({ postId, userId }: LikeButtonProps) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    // Lấy tổng số like và trạng thái like của user
    const fetchLikes = async () => {
      const { data: likes, error } = await supabase
        .from("likes")
        .select("user_id")
        .eq("post_id", postId);
      if (!error && likes) {
        setLikeCount(likes.length);
        setLiked(!!userId && likes.some((l) => l.user_id === userId));
      }
    };
    fetchLikes();
  }, [postId, userId]);

  const handleLike = async () => {
    if (!userId) return;
    setLoading(true);
    if (liked) {
      // Unlike
      await supabase.from("likes").delete().eq("post_id", postId).eq("user_id", userId);
      setLiked(false);
      setLikeCount((c) => c - 1);
    } else {
      // Like
      await supabase.from("likes").insert({ post_id: postId, user_id: userId });
      setLiked(true);
      setLikeCount((c) => c + 1);
    }
    setLoading(false);
  };

  return (
    <button
      onClick={handleLike}
      disabled={!userId || loading}
      className={`flex items-center gap-2 px-3 py-1 rounded border ${liked ? "bg-pink-100 border-pink-400 text-pink-600" : "bg-white border-gray-300 text-gray-600"} hover:shadow disabled:opacity-50`}
      title={userId ? (liked ? "Bỏ thích" : "Thích") : "Đăng nhập để thích"}
    >
      <span>{liked ? "❤️" : "🤍"}</span>
      <span>{likeCount}</span>
    </button>
  );
}
