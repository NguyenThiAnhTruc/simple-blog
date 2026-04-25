"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

interface ProfileFormProps {
  profile: {
    id: string;
    display_name: string | null;
    avatar_url: string | null;
  };
}

export default function ProfileForm({ profile }: ProfileFormProps) {
  const [displayName, setDisplayName] = useState(profile.display_name || "");
  const [avatarUrl, setAvatarUrl] = useState(profile.avatar_url || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    const { error } = await supabase
      .from("profiles")
      .update({ display_name: displayName, avatar_url: avatarUrl })
      .eq("id", profile.id);
    setLoading(false);
    if (error) {
      setError(error.message);
    } else {
      setSuccess(true);
      router.refresh();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-md">
      {error && <div className="bg-red-50 text-red-500 p-2 rounded">{error}</div>}
      {success && <div className="bg-green-50 text-green-600 p-2 rounded">Cập nhật thành công!</div>}
      <div>
        <label className="block font-medium mb-1">Tên hiển thị</label>
        <input
          type="text"
          className="w-full border px-3 py-2 rounded"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
        />
      </div>
      <div>
        <label className="block font-medium mb-1">Avatar URL</label>
        <input
          type="text"
          className="w-full border px-3 py-2 rounded"
          value={avatarUrl}
          onChange={(e) => setAvatarUrl(e.target.value)}
        />
        {avatarUrl && (
          <img src={avatarUrl} alt="Avatar" className="w-20 h-20 rounded-full mt-2 border" />
        )}
      </div>
      <button
        type="submit"
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
        disabled={loading}
      >
        {loading ? "Đang lưu..." : "Lưu thay đổi"}
      </button>
    </form>
  );
}
