import Link from "next/link";

import { logout } from "@/app/actions/auth";
import { createClient } from "@/lib/supabase/server";

export async function Header() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 sm:px-10">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Simple Blog
        </Link>

        <nav className="flex items-center gap-3 text-sm font-medium text-slate-600">
          <Link href="/" className="transition hover:text-slate-950">
            Trang chủ
          </Link>
          {user ? (
            <>
              <Link
                href="/dashboard"
                className="transition hover:text-slate-950"
              >
                Dashboard
              </Link>
              <form action={logout}>
                <button
                  type="submit"
                  className="transition hover:text-slate-950"
                >
                  Đăng xuất
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="transition hover:text-slate-950">
                Đăng nhập
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-slate-950 px-4 py-2 text-white transition hover:bg-slate-800"
              >
                Đăng ký
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
