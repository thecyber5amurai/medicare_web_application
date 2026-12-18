"use client"

import { Lock, ShieldCheck, CheckCircle2, Mail, Smartphone, AlertTriangle } from "lucide-react";
import { useForm } from "react-hook-form";
import { signupSchema, SignUpInput } from "@/src/app/lib/validation/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "../../ui/Button";

export default function RegisterForm() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<SignUpInput>({
        resolver: zodResolver(signupSchema),
        defaultValues: {
            smsReminders: true,
            agreeToTerms: false,
        },
    });

    const onSubmit = async (data: SignUpInput) => {
        try {
            const response = await fetch("/api/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (!response.ok) {
                toast.error(
                    response.status === 409 ? "Account Already Exists" : "Registration Failed",
                    {
                        description: result.message || "Please review your details and try again.",
                    }
                );
                return;
            }

            toast.success("Patient Account Created", {
                description: "Check your inbox for a verification link to activate your portal.",
            });
            reset();

        } catch (error) {
            console.error("Something went wrong", error);
            toast.error("Connection Error", {
                description: "Unable to reach the server. Please check your internet and try again.",
            });
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 py-8 px-4">
            <div className="max-w-2xl mx-auto space-y-4">


                {/* Main Card */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 sm:p-8">
                    {/* Top Badge */}
                    <div className="flex justify-center pb-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 shadow-2xs bg-blue-50/80">
                            <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
                            Account Onboarding • HIPAA Compliant &amp; 256-Bit SSL
                        </span>
                    </div>
                    <div className="text-center mb-8">
                        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
                            Create Your MediCare Account
                        </h1>
                        <p className="text-sm text-slate-500 mt-1">
                            Join MediCare to manage clinical appointments and access your health records.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
                        {/* Section 1 */}
                        <section className="space-y-4">
                            <div className="flex items-center gap-2.5">
                                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-700 text-xs font-semibold text-white">
                                    1
                                </span>
                                <h2 className="text-xl font-semibold text-slate-900">
                                    Personal Identification
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        First Legal Name <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Eleanor"
                                        {...register("firstName")}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base sm:text-sm focus:border-blue-600 focus:outline-none"
                                    />
                                    {errors.firstName && (
                                        <p className="mt-1 text-xs text-red-600">{errors.firstName.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        Last Legal Name <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Vance"
                                        {...register("lastName")}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base sm:text-sm focus:border-blue-600 focus:outline-none"
                                    />
                                    {errors.lastName && (
                                        <p className="mt-1 text-xs text-red-600">{errors.lastName.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        Date of Birth <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="date"
                                        {...register("dateOfBirth")}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base sm:text-sm focus:border-blue-600 focus:outline-none"
                                    />
                                    <p className="mt-1 text-xs text-slate-400">
                                        Used to match hospital medical charts
                                    </p>
                                    {errors.dateOfBirth && (
                                        <p className="mt-0.5 text-xs text-red-600">{errors.dateOfBirth.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        Gender <span className="text-red-600">*</span>
                                    </label>
                                    <select
                                        defaultValue=""
                                        {...register("gender")}
                                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm focus:border-blue-600 focus:outline-none"
                                    >
                                        <option value="" disabled>
                                            Select gender
                                        </option>
                                        <option value="female">Female</option>
                                        <option value="male">Male</option>
                                        <option value="non-binary">Non-binary</option>
                                        <option value="prefer-not-to-say">Prefer not to say</option>
                                    </select>
                                    {errors.gender && (
                                        <p className="mt-1 text-xs text-red-600">{errors.gender.message}</p>
                                    )}
                                </div>
                            </div>
                        </section>

                        {/* Section 2 */}
                        <section className="space-y-4">
                            <div className="flex items-center gap-2.5">
                                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-700 text-xs font-semibold text-white">
                                    2
                                </span>
                                <h2 className="text-xl font-semibold text-slate-900">
                                    Contact &amp; Security
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        Email Address <span className="text-red-600">*</span>
                                    </label>
                                    <div className="relative">
                                        <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                                        <input
                                            type="email"
                                            placeholder="eleanor.vance@domain.com"
                                            {...register("email")}
                                            className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 text-base sm:text-sm focus:border-blue-600 focus:outline-none"
                                        />
                                    </div>
                                    {errors.email && (
                                        <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        Mobile Phone <span className="text-red-600">*</span>
                                    </label>
                                    <div className="relative">
                                        <Smartphone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                                        <input
                                            type="tel"
                                            placeholder="(+234) 803-123-4567"
                                            {...register("phone")}
                                            className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 text-base sm:text-sm focus:border-blue-600 focus:outline-none"
                                        />
                                    </div>
                                    <p className="mt-1 text-xs text-slate-400">
                                        Required for encrypted 2FA login verifications
                                    </p>
                                    {errors.phone && (
                                        <p className="mt-0.5 text-xs text-red-600">{errors.phone.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        Create Password <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="password"
                                        placeholder="••••••••••••"
                                        {...register("password")}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base sm:text-sm focus:border-blue-600 focus:outline-none"
                                    />
                                    <p className="mt-1 text-xs text-slate-400">
                                        Minimum 8 characters with numbers &amp; symbols
                                    </p>
                                    {errors.password && (
                                        <p className="mt-0.5 text-xs text-red-600">{errors.password.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        Confirm Password <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="password"
                                        placeholder="••••••••••••"
                                        {...register("confirmPassword")}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base sm:text-sm focus:border-blue-600 focus:outline-none"
                                    />
                                    {errors.confirmPassword && (
                                        <p className="mt-1 text-xs text-red-600">{errors.confirmPassword.message}</p>
                                    )}
                                </div>
                            </div>
                        </section>

                        {/* Consents */}
                        <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 space-y-3 text-xs text-slate-600">
                            <label className="flex items-start gap-2.5 cursor-pointer">
                                <input
                                    type="checkbox"
                                    {...register("agreeToTerms")}
                                    className="mt-0.5 rounded border-slate-300 text-blue-700"
                                />
                                <span>
                                    I agree to the{" "}
                                    <a href="/terms" className="text-blue-700 font-medium underline hover:text-sky-400">
                                        Terms of Clinical Care
                                    </a>
                                    , the{" "}
                                    <a href="/privacy" className="text-blue-700 font-medium underline hover:text-sky-400">
                                        Privacy Notice
                                    </a>
                                    , and authorize electronic delivery of my protected health information and
                                    clinical visit summaries.
                                </span>
                            </label>
                            {errors.agreeToTerms && (
                                <p className="text-xs text-red-600 pl-6">{errors.agreeToTerms.message}</p>
                            )}

                            <label className="flex items-start gap-2.5 cursor-pointer">
                                <input
                                    type="checkbox"
                                    {...register("smsReminders")}
                                    className="mt-0.5 rounded border-slate-300 text-blue-700"
                                />
                                <span>Enable SMS automated appointment reminders &amp; digital telemetry notifications.</span>
                            </label>
                        </div>

                        {/* Submit & Sign In */}
                        <div className="space-y-3">
                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                size="md"
                                variant="primary"
                                className="w-full rounded-lg bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white font-medium py-2.5 px-4 text-sm transition cursor-pointer"
                            >
                                {isSubmitting ? "Creating Account..." : "Create Patient Account →"}
                            </Button>

                            <div className="w-full rounded-lg bg-slate-50 border border-slate-200 py-2.5 px-4 text-center text-xs text-slate-600">
                                Already have a MediCare account?{" "}
                                <a href="/login" className="font-semibold text-slate-500 hover:text-sky-400">
                                    Sign In ↪
                                </a>
                            </div>
                        </div>

                        {/* Footer Trust Badges */}
                        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500">
                            <span className="inline-flex items-center gap-1">
                                <Lock className="w-3 h-3" /> 256-Bit Encrypted Portal
                            </span>
                            <span className="inline-flex items-center gap-1">
                                <ShieldCheck className="w-3 h-3 text-teal-600" /> HIPAA Compliant Cloud
                            </span>
                            <span className="inline-flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3 text-teal-600" /> Identity Verified
                            </span>
                        </div>

                        {/* Emergency Notice Banner */}
                        <div className="rounded-lg bg-rose-50/80 border border-rose-200 p-3.5 flex items-start gap-2.5 text-xs text-slate-700">
                            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                            <p>
                                <strong className="text-rose-700">Medical Emergency:</strong> If you are experiencing
                                chest pain, acute shortness of breath, or a severe medical crisis, please immediately dial{" "}
                                <strong className="text-rose-700 underline">911</strong> or proceed to your nearest
                                emergency treatment facility.
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div >
    );
}