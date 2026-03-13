"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { supabase } from "../lib/supabase";
import { colors } from "../constants";

type Status = "verifying" | "success" | "error";

function Spinner({ size = 48 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className="animate-spin"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke={colors.primary}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="40 60"
        opacity="0.3"
      />
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke={colors.primary}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="40 60"
        className="animate-spin"
        style={{ animationDuration: "0.6s" }}
      />
    </svg>
  );
}

function SuccessIcon() {
  return (
    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50">
      <svg
        className="h-10 w-10 text-emerald-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        />
      </svg>
    </div>
  );
}

function ErrorIcon() {
  return (
    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
      <svg
        className="h-10 w-10 text-red-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        />
      </svg>
    </div>
  );
}

function ConfirmContent() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<Status>("verifying");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const tokenHash = searchParams.get("token_hash");
    const type = searchParams.get("type");

    if (!tokenHash || type !== "email") {
      setStatus("error");
      setErrorMessage(
        "Invalid confirmation link. Please check your email and try again."
      );
      return;
    }

    supabase.auth
      .verifyOtp({ token_hash: tokenHash, type: "email" })
      .then(({ error }) => {
        if (error) {
          setStatus("error");
          setErrorMessage(
            error.message || "Verification failed. The link may have expired."
          );
        } else {
          setStatus("success");
        }
      });
  }, [searchParams]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-5">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-10 text-center">
          <a href="/" className="text-2xl font-bold tracking-tight text-slate-900">
            Cent<span style={{ color: colors.primary }}>Rail</span>
          </a>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-xl shadow-slate-200/50 sm:p-10">
          {status === "verifying" && (
            <div className="flex flex-col items-center gap-5 py-6 text-center">
              <Spinner />
              <div>
                <h1 className="text-xl font-bold text-slate-900">
                  Verifying your email
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  Hang tight — we&apos;re confirming your account.
                </p>
              </div>
              <div className="mt-2 flex gap-1">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-1.5 w-1.5 rounded-full animate-pulse"
                    style={{
                      backgroundColor: colors.primary,
                      animationDelay: `${i * 200}ms`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {status === "success" && (
            <div className="flex flex-col items-center gap-5 py-4 text-center">
              <SuccessIcon />
              <div>
                <h1 className="text-xl font-bold text-slate-900">
                  Email confirmed
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  Your account is verified. You can now open the CentRail app
                  and sign in.
                </p>
              </div>
              <div className="mt-3 flex w-full flex-col gap-3 sm:flex-row">
                <a
                  href="/"
                  className="flex-1 rounded-xl py-3 text-center text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
                  style={{
                    backgroundColor: colors.primary,
                    boxShadow: `0 8px 24px -4px ${colors.primary}40`,
                  }}
                >
                  Back to home
                </a>
              </div>
            </div>
          )}

          {status === "error" && (
            <div className="flex flex-col items-center gap-5 py-4 text-center">
              <ErrorIcon />
              <div>
                <h1 className="text-xl font-bold text-slate-900">
                  Verification failed
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {errorMessage}
                </p>
              </div>
              <div className="mt-3 flex w-full flex-col gap-3 sm:flex-row">
                <a
                  href="/"
                  className="flex-1 rounded-xl border border-slate-200 bg-white py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Back to home
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="mt-8 text-center text-xs text-slate-400">
          &copy; {new Date().getFullYear()} CentRail. All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default function ConfirmPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-5">
          <div className="w-full max-w-md">
            <div className="mb-10 text-center">
              <span className="text-2xl font-bold tracking-tight text-slate-900">
                Cent<span style={{ color: colors.primary }}>Rail</span>
              </span>
            </div>
            <div className="flex flex-col items-center gap-5 rounded-2xl border border-slate-200/80 bg-white p-8 shadow-xl shadow-slate-200/50 sm:p-10">
              <Spinner />
              <p className="text-sm text-slate-500">Loading&hellip;</p>
            </div>
          </div>
        </div>
      }
    >
      <ConfirmContent />
    </Suspense>
  );
}
