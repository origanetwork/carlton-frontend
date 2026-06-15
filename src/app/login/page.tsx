"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { HiArrowRight, HiEye, HiEyeOff, HiArrowLeft } from "react-icons/hi";
import { useLeadModal } from "@/context/LeadModalContext";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { openLeadModal } = useLeadModal();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate loading for better UX before redirecting
    setTimeout(() => {
      router.push("/");
    }, 900);
  };
  return (
    <div className="flex min-h-screen lg:h-screen lg:overflow-hidden bg-background">
      {/* Left side - Illustration */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-surface-elevated overflow-hidden flex-col items-center justify-center lg:justify-start lg:pt-12 p-12">
        <div className="absolute top-6 left-6 sm:top-8 sm:left-12 z-10">
          <Link href="/" className="flex items-center text-sm font-medium text-muted hover:text-accent transition-colors">
            <HiArrowLeft className="mr-2 h-4 w-4" />
            Back to home
          </Link>
        </div>

        <div className="absolute inset-0 bg-primary/5" />

        {/* Glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 w-full max-w-lg aspect-square">
          <Image
            src="/assets/login-right.png"
            alt="Trading Illustration"
            fill
            className="object-contain"
            priority
          />
        </div>

        <div className="relative z-10 text-center">
          <h2 className="font-display text-3xl font-bold text-foreground">
            Welcome back to <br />
            <span className="text-gradient-brand">Carlton Trading Academy</span>
          </h2>
          <p className="mt-4 text-muted text-lg max-w-md mx-auto">
            Access your courses, live mentorship, and community dashboard.
          </p>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex w-full lg:w-1/2 flex-col justify-center lg:justify-start lg:pt-32 px-6 py-12 sm:px-12 lg:px-24 relative items-center text-center lg:items-start lg:text-left">
        <div className="mx-auto w-full max-w-sm flex flex-col items-center lg:items-stretch lg:text-left text-center">
          {/* Logo */}
          <Link href="/" className="inline-block mb-12">
            <div className="relative h-12 w-32 bg-white rounded-xl p-2 shadow-sm transition-transform hover:scale-105">
              <Image
                src="/assets/logo.png"
                alt="Carlton Trading Academy"
                fill
                className="object-contain"
              />
            </div>
          </Link>

          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground">
            Sign In
          </h1>
          <p className="mt-2 text-sm text-muted">
            Enter your User ID or Email ID to continue.
          </p>

          <form className="mt-10 space-y-6 w-full text-left" onSubmit={handleLogin}>
            <div>
              <label htmlFor="identifier" className="block text-sm font-medium text-foreground">
                User ID or Email ID
              </label>
              <div className="mt-2 relative">
                <input
                  id="identifier"
                  name="identifier"
                  type="text"
                  autoComplete="username"
                  required
                  className="block w-full rounded-xl border border-primary/30 bg-surface/50 px-4 py-3.5 text-foreground placeholder:text-muted/60 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                  placeholder="Enter your User ID or Email"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-medium text-foreground">
                  Password
                </label>
                <div className="text-sm">
                  <a href="#" className="font-medium text-accent hover:text-accent-light transition-colors">
                    Forgot password?
                  </a>
                </div>
              </div>
              <div className="mt-2 relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  className="block w-full rounded-xl border border-primary/30 bg-surface/50 px-4 py-3.5 pr-12 text-foreground placeholder:text-muted/60 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-4 text-muted hover:text-foreground transition-colors"
                >
                  {showPassword ? (
                    <HiEyeOff className="h-5 w-5" />
                  ) : (
                    <HiEye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-primary-light to-primary-bright px-8 py-4 text-sm font-bold text-black shadow-[0_0_20px_rgba(60,184,196,0.3)] transition-all hover:shadow-[0_0_25px_rgba(60,184,196,0.5)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-75 disabled:pointer-events-none"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Signing In...
                  </span>
                ) : (
                  <>
                    Sign In
                    <HiArrowRight className="h-5 w-5" />
                  </>
                )}
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm text-muted">
            Not a member yet?{" "}
            <button
              onClick={openLeadModal}
              className="font-semibold leading-6 text-accent hover:text-accent-light transition-colors cursor-pointer"
            >
              Enroll now
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
