"use client";
import { useEffect } from "react";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { HiArrowRight, HiEye, HiEyeOff, HiArrowLeft } from "react-icons/hi";
import { useLeadModal } from "@/context/LeadModalContext";

import { useLogin } from "@/services/authService";

type ViewState = 'login' | 'requestOtp' | 'verifyOtp';

export default function LoginPage() {
  const [view, setView] = useState<ViewState>('login');
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [identifierForOtp, setIdentifierForOtp] = useState("");
  const [otp, setOtp] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { openLeadModal } = useLeadModal();
  const router = useRouter();
  
  const { mutate: login, isPending: isLoggingIn } = useLogin(() => {
    // on unverified callback (unused currently)
  });

  // Redirect if already authenticated
  useEffect(() => {
    if (typeof window !== 'undefined' && localStorage.getItem('token')) {
      router.push('/dashboard');
    }
  }, [router]);
    // setIdentifierForOtp(identifier.startsWith('PST') ? '' : identifier);
    // setView('requestOtp');
  
  
  // const { mutate: requestOtp, isPending: isRequestingOtp } = useRequestOtp(() => setView('verifyOtp'));
  // const { mutate: verifyOtp, isPending: isVerifyingOtp } = useVerifyOtp();
  const isRequestingOtp = false;
  const isVerifyingOtp = false;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login({ identifier, password });
  };

  const handleRequestOtp = (e: React.FormEvent) => {
    e.preventDefault();
    // requestOtp(identifierForOtp);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    // verifyOtp({ identifier: identifierForOtp, otp });
  };

  return (
    <div className="flex min-h-screen lg:h-screen lg:overflow-hidden bg-background">
      {/* Left side - Illustration */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-surface-elevated overflow-hidden flex-col items-center justify-center p-12 lg:p-24">
        <div className="absolute top-6 left-6 sm:top-8 sm:left-12 z-10">
          <Link href="/" className="flex items-center text-sm font-medium text-muted hover:text-accent transition-colors">
            <HiArrowLeft className="mr-2 h-4 w-4" />
            Back to home
          </Link>
        </div>

        <div className="absolute inset-0 bg-primary/5" />

        {/* Glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 w-full max-w-lg lg:max-w-100 aspect-square">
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
      <div className="flex w-full lg:w-1/2 flex-col justify-center px-6 py-12 sm:px-12 lg:px-24 relative items-center text-center lg:items-start lg:text-left">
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
            {view === 'login' && "Sign In"}
            {view === 'requestOtp' && "Verify Account"}
            {view === 'verifyOtp' && "Enter OTP"}
          </h1>
          <p className="mt-2 text-sm text-muted">
            {view === 'login' && "Enter your User ID or Email ID to continue."}
            {view === 'requestOtp' && "Enter your email or mobile number to receive a verification code."}
            {view === 'verifyOtp' && "Enter the 6-digit code we sent you."}
          </p>

          {view === 'login' && (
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
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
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
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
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
                  disabled={isLoggingIn}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-primary-light to-primary-bright px-8 py-4 text-sm font-bold text-black shadow-[0_0_20px_rgba(60,184,196,0.3)] transition-all hover:shadow-[0_0_25px_rgba(60,184,196,0.5)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-75 disabled:pointer-events-none"
                >
                  {isLoggingIn ? (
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
          )}

          {view === 'requestOtp' && (
            <form className="mt-10 space-y-6 w-full text-left" onSubmit={handleRequestOtp}>
              <div>
                <label htmlFor="identifierForOtp" className="block text-sm font-medium text-foreground">
                  Email Address or Mobile Number
                </label>
                <div className="mt-2 relative">
                  <input
                    id="identifierForOtp"
                    name="identifierForOtp"
                    type="text"
                    value={identifierForOtp}
                    onChange={(e) => setIdentifierForOtp(e.target.value)}
                    required
                    className="block w-full rounded-xl border border-primary/30 bg-surface/50 px-4 py-3.5 text-foreground placeholder:text-muted/60 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                    placeholder="Enter email or mobile number"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isRequestingOtp}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-primary-light to-primary-bright px-8 py-4 text-sm font-bold text-black shadow-[0_0_20px_rgba(60,184,196,0.3)] transition-all hover:shadow-[0_0_25px_rgba(60,184,196,0.5)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-75 disabled:pointer-events-none"
                >
                  {isRequestingOtp ? "Sending..." : "Send Verification Code"}
                </button>
              </div>
              <button type="button" onClick={() => setView('login')} className="w-full text-center text-sm text-muted hover:text-foreground mt-4">
                Back to Login
              </button>
            </form>
          )}

          {view === 'verifyOtp' && (
            <form className="mt-10 space-y-6 w-full text-left" onSubmit={handleVerifyOtp}>
              <div>
                <label htmlFor="otp" className="block text-sm font-medium text-foreground">
                  6-Digit OTP
                </label>
                <div className="mt-2 relative">
                  <input
                    id="otp"
                    name="otp"
                    type="text"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    required
                    className="block w-full rounded-xl border border-primary/30 bg-surface/50 px-4 py-3.5 text-foreground placeholder:text-muted/60 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors text-center tracking-[0.5em] text-lg font-bold"
                    placeholder="••••••"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isVerifyingOtp}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-primary-light to-primary-bright px-8 py-4 text-sm font-bold text-black shadow-[0_0_20px_rgba(60,184,196,0.3)] transition-all hover:shadow-[0_0_25px_rgba(60,184,196,0.5)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-75 disabled:pointer-events-none"
                >
                  {isVerifyingOtp ? "Verifying..." : "Verify & Login"}
                </button>
              </div>
              <button type="button" onClick={() => setView('requestOtp')} className="w-full text-center text-sm text-muted hover:text-foreground mt-4">
                Did not receive? Resend
              </button>
            </form>
          )}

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
