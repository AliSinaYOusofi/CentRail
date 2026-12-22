"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AccountShell } from "../components/AccountShell";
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

function ConfirmContent() {
  const searchParams = useSearchParams();
  const [progress, setProgress] = useState<Status>("verifying");
  const [errorMessage, setErrorMessage] = useState("");

  const tokenHash = searchParams.get("type") === "email" ? searchParams.get("token_hash") : null;
  const status = tokenHash ? progress : "error";

  useEffect(() => {
    if (!tokenHash) return;

    supabase.auth.verifyOtp({ token_hash: tokenHash, type: "email" }).then(({ error }) => {
      if (error) {
        setProgress("error");
        setErrorMessage(error.message || "Verification failed. The link may have expired.");
      } else {
        setProgress("success");
      }
    });
  }, [tokenHash]);

  return (
    <AccountShell>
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
          <Link
            href="/"
            className="mt-3 flex w-full items-center justify-center rounded-xl py-3 text-sm font-semibold transition hover:opacity-90"
            style={{ backgroundColor: C.primary, color: C.textInverse }}
          >
            Back to home
          </Link>
        </div>
      )}

      {status === "error" && (
        <div className="flex flex-col items-center gap-5 py-4 text-center">
          <ErrorIcon />
          <div>
            <h1 className="text-xl font-bold" style={{ color: C.text }}>Verification failed</h1>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: C.textMuted }}>{tokenHash ? errorMessage : "Invalid confirmation link. Please check your email and try again."}</p>
          </div>
          <Link
            href="/"
            className="mt-3 flex w-full items-center justify-center rounded-xl py-3 text-sm font-semibold transition hover:opacity-80"
            style={{
              backgroundColor: C.surfaceContainerHigh,
              color: C.textSecondary,
              border: `1px solid ${C.borderLight}`,
            }}
          >
            Back to home
          </Link>
        </div>
      )}
    </AccountShell>
  );
}

export default function ConfirmPage() {
  return (
    <Suspense fallback={<AccountShell><div className="flex justify-center py-6"><Spinner /></div></AccountShell>}>
      <ConfirmContent />
    </Suspense>
  );
}
