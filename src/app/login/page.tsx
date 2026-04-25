import { LoginForm } from "@/components/auth/login-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const { message } = await searchParams;

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-6 py-12 sm:px-10">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_20px_80px_rgba(15,23,42,0.08)]">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight">Đăng nhập</h2>
          <p className="mt-2 text-slate-600">
            Đăng nhập để quản lý blog của bạn
          </p>
        </div>

        {message && (
          <div className="mt-6 rounded-md bg-emerald-50 p-3 text-sm text-emerald-700">
            {message}
          </div>
        )}

        <LoginForm />
      </div>
    </div>
  );
}
