import { LoginForm } from "@/app/features/auth/components/LoginForm";

export default function LoginPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50">
            {/* <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow">
                <h1 className="text-2xl font-semibold mb-6 text-center">تسجيل الدخول</h1> */}
            <LoginForm />
            {/* </div> */}
        </div>
    );
}
