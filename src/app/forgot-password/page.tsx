import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-6 py-12 sm:px-10">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_20px_80px_rgba(15,23,42,0.08)]">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight">Quên mật khẩu</h2>
          <p className="mt-2 text-slate-600">
            Nhập email để nhận liên kết đặt lại mật khẩu
          </p>
        </div>

        <ForgotPasswordForm />
      </div>
    </div>
  );
}
