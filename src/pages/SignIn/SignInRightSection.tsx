import { Link, Navigate, useNavigate } from "react-router"
import { useAuth } from "../../features/auth/context/AuthContext"

import { signInSchema, type SignInFormValues, } from "../../features/auth/schemas/signInSchema"

import { getApiErrorMessage } from "../../lib/apiError"

import { useState } from "react"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { useInView } from "../../hooks/useInView"


const SignInRightSection = () => {

    const { ref: RightSectionRef, isInView: RightSectionInView } = useInView()

    const navigate = useNavigate()

    const { login, isAuthenticated, isLoading, isLoggingIn } = useAuth()

    const [showPassword, setShowPassword] = useState(false)

    const { register, handleSubmit, setError, clearErrors, formState: { errors, isSubmitting, } } = useForm<SignInFormValues>({
        resolver: zodResolver(signInSchema),

        defaultValues: {
            email: "",
            password: "",
        },
    })

    const onSubmit = async (data: SignInFormValues) => {
        clearErrors("root.server")

        try {
            await login(data)

            navigate("/overview", { replace: true })
        } catch (error: unknown) {
            setError("root.server", {
                type: "server",
                message: getApiErrorMessage(error),
            })
        }
    }

    const isFormSubmitting = isLoggingIn || isSubmitting

    if (isLoading) {
        return (
            <div
                className="flex min-h-screen items-center justify-center bg-[#F4F8F8]"
                role="status"
                aria-label="Checking authentication"
            >
                <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#DCE8E8] border-t-[#246D69]" />
            </div>
        )
    }

    if (isAuthenticated) {
        return <Navigate to="/overview" replace />
    }

    return (
        <section
            ref={RightSectionRef}
            className={`flex items-center justify-center px-6 py-10 sm:px-12 lg:px-12 xl:px-16 transition-all duration-1000 ease-out ${RightSectionInView
                    ? "opacity-100 translate-y-0 lg:translate-y-0 lg:translate-x-0"
                    : "opacity-0 translate-y-5 lg:translate-y-0 lg:translate-x-5"
                }`}>
            <div className="w-full max-w-md">

                <div className="mb-9">
                    <span className="text-sm font-semibold uppercase tracking-widest text-[#246D69]">
                        Welcome
                    </span>

                    <h2 className="mt-3 text-3xl font-bold text-[#0B2535]">
                        Sign in to your account
                    </h2>

                    <p className="mt-3 text-sm leading-6 text-[#647985]">
                        Enter your existing PrecisionRx credentials
                        to access your Genyx PGx account.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6"
                >
                    <div>
                        <label
                            htmlFor="email"
                            className="mb-2 block text-sm font-semibold text-[#0B2535]"
                        >
                            Email Address
                        </label>

                        <input
                            id="email"
                            type="email"
                            autoComplete="username"
                            placeholder="Enter your email address"
                            disabled={isFormSubmitting}
                            {...register("email")}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={
                                errors.email ? "email-error" : undefined
                            }
                            className={`h-12 w-full rounded-lg border bg-white px-4 text-sm text-[#0B2535] outline-none transition placeholder:text-[#9AAAB2] focus:ring-2 disabled:cursor-not-allowed disabled:bg-gray-50 ${errors.email
                                ? "border-red-400 focus:border-red-400 focus:ring-red-100"
                                : "border-[#DCE5E8] focus:border-[#246D69] focus:ring-[#246D69]/10"
                                }`}
                        />

                        {errors.email && (
                            <p
                                id="email-error"
                                className="mt-2 text-xs text-red-600"
                            >
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="mb-2 block text-sm font-semibold text-[#0B2535]"
                        >
                            Password
                        </label>

                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                autoComplete="current-password"
                                placeholder="Enter your password"
                                disabled={isFormSubmitting}
                                {...register("password")}
                                aria-invalid={Boolean(errors.password)}
                                aria-describedby={
                                    errors.password ? "password-error" : undefined
                                }
                                className={`h-12 w-full rounded-lg border bg-white px-4 pr-12 text-sm text-[#0B2535] outline-none transition placeholder:text-[#9AAAB2] focus:ring-2 disabled:cursor-not-allowed disabled:bg-gray-50 ${errors.password
                                    ? "border-red-400 focus:border-red-400 focus:ring-red-100"
                                    : "border-[#DCE5E8] focus:border-[#246D69] focus:ring-[#246D69]/10"
                                    }`}
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                disabled={isFormSubmitting}
                                aria-label={
                                    showPassword ? "Hide password" : "Show password"
                                }
                                aria-pressed={showPassword}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#718590] transition hover:text-[#246D69] disabled:cursor-not-allowed"
                            >
                                {showPassword ? (
                                    <svg
                                        width="20"
                                        height="20"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <path d="M3 3l18 18" />
                                        <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                                        <path d="M9.9 5.2A11 11 0 0112 5c5 0 9 5 10 7-0.5 1-1.6 2.5-3.3 3.8" />
                                        <path d="M6.2 6.2C3.8 7.7 2.4 10 2 12c1 2 5 7 10 7 1 0 2-.2 2.9-.6" />
                                    </svg>
                                ) : (
                                    <svg
                                        width="20"
                                        height="20"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
                                        <circle cx="12" cy="12" r="3" />
                                    </svg>
                                )}
                            </button>
                        </div>

                        {errors.password && (
                            <p
                                id="password-error"
                                className="mt-2 text-xs text-red-600"
                            >
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    {errors.root?.server && (
                        <div
                            role="alert"
                            aria-live="polite"
                            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                        >
                            {errors.root.server.message}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isFormSubmitting}
                        className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#246D69] text-sm font-semibold text-white transition hover:bg-[#1D5B58] cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isFormSubmitting ? (
                            <>
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                Signing in...
                            </>
                        ) : (
                            <>
                                Sign In

                                <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M5 12h14" />
                                    <path d="m12 5 7 7-7 7" />
                                </svg>
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-8 border-t border-[#E8EEF0] pt-6 text-center">
                    <p className="text-sm text-[#718590]">
                        Don't have an account?
                    </p>

                    <p className="mt-2 text-xs leading-5 text-[#718590]">
                        Genyx PGx uses your existing PrecisionRx credentials.
                        Contact your administrator if you need account assistance.
                    </p>
                </div>

                <Link
                    to="/"
                    className="mt-7 flex items-center justify-center gap-2 text-sm font-medium text-[#246D69] transition hover:text-[#0B2535]"
                >
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M19 12H5" />
                        <path d="m12 19-7-7 7-7" />
                    </svg>

                    Back to Home
                </Link>
            </div>
        </section>
    )
}

export default SignInRightSection
