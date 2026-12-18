"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    Lock,
    ShieldCheck,
    CheckCircle2,
    Mail,
    KeyRound,
    Eye,
    EyeOff,
    UserPlus,
    LifeBuoy,
    AlertTriangle,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
    loginSchema,
    LoginInput,
} from "@/src/app/lib/validation/validation";
import { Button } from "../../ui/Button";

export default function LoginForm() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginInput>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
            rememberDevice: true,
        },
    });

    const onSubmit = async (data: LoginInput) => {
        try {
            const response = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (!response.ok) {
                toast.error(
                    response.status === 401 ? "Invalid Credentials" : "Sign In Failed",
                    {
                        description:
                            result.message ||
                            "Please check your email address and password and try again.",
                    }
                );
                return;
            }

            toast.success("Welcome Back", {
                description: "Redirecting you to your MediCare patient portal...",
            });

            router.push("/dashboard");
            router.refresh();
        } catch (error) {
            console.error("Sign in error:", error);
            toast.error("Connection Error", {
                description:
                    "Unable to reach the server. Please check your internet and try again.",
            });
        }
    };

    return (
        <div className="min-h-screen w-full overflow-x-hidden bg-slate-50 py-6 px-3 sm:py-10 sm:px-6">
            <div className="mx-auto w-full max-w-xl min-w-0 space-y-4">
                {/* Main Card */}
                <div className="w-full min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                    {/* Top Badge */}
                    <div className="mb-4 flex justify-center">
                        <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-slate-200 bg-blue-50/80 px-3 py-1 text-center text-[11px] font-medium text-slate-600 shadow-2xs sm:text-xs">
                            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                            <span>HIPAA Compliant &amp; 256-Bit SSL</span>
                        </span>
                    </div>

                    <div className="mb-7 text-center sm:mb-8">
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                            Patient Portal Sign In
                        </h1>
                        <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-slate-500 sm:text-sm">
                            Securely access your electronic health records, diagnostic lab
                            reports, and direct clinician messaging.
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-5 sm:space-y-6"
                        noValidate
                    >
                        {/* Email Address */}
                        <div className="min-w-0">
                            <label
                                htmlFor="email"
                                className="mb-1 block text-xs font-medium text-slate-700 sm:text-sm"
                            >
                                Email Address <span className="text-red-600">*</span>
                            </label>
                            <div className="relative">
                                <Mail className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                <input
                                    id="email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="name@domain.com"
                                    {...register("email")}
                                    className="w-full min-w-0 rounded-lg border border-slate-300 bg-white py-2.5 pr-3 pl-9 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none sm:py-2 sm:text-sm"
                                />
                            </div>
                            {errors.email && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div className="min-w-0">
                            <div className="mb-1 flex items-center justify-between gap-2">
                                <label
                                    htmlFor="password"
                                    className="block text-xs font-medium text-slate-700 sm:text-sm"
                                >
                                    Password <span className="text-red-600">*</span>
                                </label>
                                <Link
                                    href="/forgot-password"
                                    className="shrink-0 text-xs font-medium text-slate-500 hover:text-sky-400"
                                >
                                    Forgot password?
                                </Link>
                            </div>
                            <div className="relative">
                                <KeyRound className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    autoComplete="current-password"
                                    placeholder="Enter your account password"
                                    {...register("password")}
                                    className="w-full min-w-0 rounded-lg border border-slate-300 bg-white py-2.5 pr-10 pl-9 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none sm:py-2 sm:text-sm"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="absolute top-1/2 right-0 flex h-full -translate-y-1/2 cursor-pointer items-center pr-3 text-slate-400 hover:text-slate-600"
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-4 w-4" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* Remember Device & Encryption Note */}
                        <div className="flex flex-col gap-2 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between">
                            <label
                                htmlFor="rememberDevice"
                                className="inline-flex cursor-pointer items-center gap-2 select-none"
                            >
                                <input
                                    id="rememberDevice"
                                    type="checkbox"
                                    {...register("rememberDevice")}
                                    className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                                />
                                <span>Remember this device</span>
                            </label>

                            <span className="inline-flex items-center gap-1 text-slate-500 font-medium">
                                <Lock className="h-3 w-3 shrink-0" />
                                <span>256-Bit Encrypted Portal</span>
                            </span>
                        </div>

                        {/* Submit & Create Account Box */}
                        <div className="space-y-3">
                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                size="md"
                                variant="primary"
                                className="w-full cursor-pointer rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-800 disabled:opacity-60"
                            >
                                {isSubmitting
                                    ? "Signing In..."
                                    : "Sign In to Patient Portal →"}
                            </Button>

                            <div className="flex w-full flex-col items-start justify-between gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-5 text-xs text-slate-600 sm:flex-row sm:items-center sm:gap-2">
                                <span className="inline-flex items-center gap-1.5">
                                    <UserPlus className="h-4 w-4 shrink-0 text-slate-500" />
                                    <span>Don&apos;t have a patient portal account?</span>
                                </span>
                                <Link
                                    href="/signup"
                                    className="font-semibold text-slate-500 hover:text-sky-400 sm:pl-0 pl-5.5"
                                >
                                    Create an account
                                </Link>
                            </div>
                        </div>

                        {/* Footer Trust Badges */}
                        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-slate-100 pt-5 text-xs text-slate-500">
                            <span className="inline-flex items-center gap-1">
                                <Lock className="h-3 w-3 shrink-0" />
                                <span>256-Bit Encrypted Portal</span>
                            </span>
                            <span className="inline-flex items-center gap-1">
                                <ShieldCheck className="h-3 w-3 shrink-0 text-teal-600" />
                                <span>HIPAA Compliant Cloud</span>
                            </span>
                            <span className="inline-flex items-center gap-1">
                                <CheckCircle2 className="h-3 w-3 shrink-0 text-teal-600" />
                                <span>Identity Verified</span>
                            </span>
                        </div>

                        {/* Bottom Utility Links */}
                        <div className="flex flex-col items-start justify-between gap-2 pt-1 text-xs text-slate-500 sm:flex-row sm:items-center">
                            <Link
                                href="/help/sign-in"
                                className="inline-flex items-center gap-1 hover:text-slate-800"
                            >
                                <LifeBuoy className="h-3.5 w-3.5 shrink-0" />
                                <span>Need help signing in?</span>
                            </Link>

                            <div className="flex flex-wrap items-center gap-2">
                                <Link href="/privacy" className="hover:text-slate-800">
                                    Privacy Policy
                                </Link>
                                <span>•</span>
                                <Link href="/terms" className="hover:text-slate-800">
                                    Terms of Access
                                </Link>
                            </div>
                        </div>
                        {/* Emergency Notice Banner */}
                        <div className="flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50/80 p-3.5 text-xs text-slate-700">
                            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                            <p className="min-w-0 leading-relaxed">
                                <strong className="text-rose-700">Medical Emergency:</strong> If you
                                are experiencing chest pain, acute shortness of breath, or a severe
                                medical crisis, please immediately dial{" "}
                                <strong className="text-rose-700 underline">911</strong> or proceed
                                to your nearest emergency treatment facility.
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}