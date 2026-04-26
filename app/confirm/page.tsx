"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { supabase } from "../lib/supabase";
import { Colors } from "@/constants/colors";

const C = Colors.light;

type Status = "verifying" | "success" | "error";

function Spinner({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="animate-spin">
      <circle cx="12" cy="12" r="10" stroke={C.primary} strokeWidth="3" strokeLinecap="round" strokeDasharray="40 60" opacity="0.2" />
      <circle cx="12" cy="12" r="10" stroke={C.primary} strokeWidth="3" strokeLinecap="round" strokeDasharray="40 60" className="animate-spin" style={{ animationDuration: "0.6s" }} />
    </svg>
  );
}

function SuccessIcon() {
  return (
    <div className="flex h-20 w-20 items-center justify-center rounded-full" style={{ backgroundColor: C.successLight }}>
      <svg className="h-10 w-10" style={{ color: C.success }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    </div>
  );
}

function ErrorIcon() {
  return (
    <div className="flex h-20 w-20 items-center justify-center rounded-full" style={{ backgroundColor: C.errorLight }}>
      <svg className="h-10 w-10" style={{ color: C.error }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    </div>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5" style={{ backgroundColor: C.background }}>
      <div className="w-full max-w-md">
        <div className="mb-10 text-center">
          <a href="/" className="text-2xl font-bold tracking-tight" style={{ color: C.text }}>
            Cent<span style={{ color: C.secondary }}>Rail</span>
          </a>
        </div>
        <div
          className="rounded-2xl p-8 sm:p-10"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.border}`,
            boxShadow: `0 20px 40px ${C.shadowModal}`,
          }}
        >
          {children}
        </div>
        <p className="mt-8 text-center text-xs" style={{ color: C.textMuted }}>
          &copy; {new Date().getFullYear()} CentRail. All rights reserved.
        </p>
      </div>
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
      setErrorMessage("Invalid confirmation link. Please check your email and try again.");
      return;
    }

    supabase.auth.verifyOtp({ token_hash: tokenHash, type: "email" }).then(({ error }) => {
      if (error) {
        setStatus("error");
        setErrorMessage(error.message || "Verification failed. The link may have expired.");
      } else {
        setStatus("success");
      }
    });
  }, [searchParams]);

  return (
    <Shell>
      {status === "verifying" && (
        <div className="flex flex-col items-center gap-5 py-6 text-center">
          <Spinner />
          <div>
            <h1 className="text-xl font-bold" style={{ color: C.text }}>Verifying your email</h1>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: C.textMuted }}>
              Hang tight — we&apos;re confirming your account.
            </p>
          </div>
          <div className="mt-2 flex gap-1">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="h-1.5 w-1.5 rounded-full animate-pulse"
                style={{ backgroundColor: C.primary, animationDelay: `${i * 200}ms` }}
              />
            ))}
          </div>
        </div>
      )}

      {status === "success" && (
        <div className="flex flex-col items-center gap-5 py-4 text-center">
          <SuccessIcon />
          <div>
            <h1 className="text-xl font-bold" style={{ color: C.text }}>Email confirmed</h1>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: C.textMuted }}>
              Your account is verified. You can now open the CentRail app and sign in.
            </p>
          </div>
          <a
            href="/"
            className="mt-3 flex w-full items-center justify-center rounded-xl py-3 text-sm font-semibold transition hover:opacity-90"
            style={{ backgroundColor: C.primary, color: C.textInverse }}
          >
            Back to home
          </a>
        </div>
      )}

      {status === "error" && (
        <div className="flex flex-col items-center gap-5 py-4 text-center">
          <ErrorIcon />
          <div>
            <h1 className="text-xl font-bold" style={{ color: C.text }}>Verification failed</h1>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: C.textMuted }}>{errorMessage}</p>
          </div>
          <a
            href="/"
            className="mt-3 flex w-full items-center justify-center rounded-xl py-3 text-sm font-semibold transition hover:opacity-80"
            style={{
              backgroundColor: C.surfaceContainerHigh,
              color: C.textSecondary,
              border: `1px solid ${C.borderLight}`,
            }}
          >
            Back to home
          </a>
        </div>
      )}
    </Shell>
  );
}

export default function ConfirmPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col items-center justify-center px-5" style={{ backgroundColor: Colors.light.background }}>
          <div className="w-full max-w-md">
            <div className="mb-10 text-center">
              <span className="text-2xl font-bold tracking-tight" style={{ color: Colors.light.text }}>
                Cent<span style={{ color: Colors.light.secondary }}>Rail</span>
              </span>
            </div>
            <div
              className="flex flex-col items-center gap-5 rounded-2xl p-8 sm:p-10"
              style={{
                backgroundColor: Colors.light.surfaceContainerLowest,
                border: `1px solid ${Colors.light.border}`,
              }}
            >
              <Spinner />
              <p className="text-sm" style={{ color: Colors.light.textMuted }}>Loading&hellip;</p>
            </div>
          </div>
        </div>
      }
    >
      <ConfirmContent />
    </Suspense>
  );
}
