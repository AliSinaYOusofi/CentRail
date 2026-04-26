"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { supabase } from "../lib/supabase";
import { Colors } from "@/constants/colors";

const C = Colors.light;

type Stage = "verifying" | "form" | "submitting" | "success" | "error";

function Spinner({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="animate-spin">
      <circle cx="12" cy="12" r="10" stroke={C.primary} strokeWidth="3" strokeLinecap="round" strokeDasharray="40 60" opacity="0.2" />
      <circle cx="12" cy="12" r="10" stroke={C.primary} strokeWidth="3" strokeLinecap="round" strokeDasharray="40 60" className="animate-spin" style={{ animationDuration: "0.6s" }} />
    </svg>
  );
}

function SpinnerInline() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" className="animate-spin">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="40 60" opacity="0.4" />
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="40 60" className="animate-spin" style={{ animationDuration: "0.6s" }} />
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

function EyeIcon() {
  return (
    <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
    </svg>
  );
}

function PasswordInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  disabled,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  disabled: boolean;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium" style={{ color: C.textSecondary }}>
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          className="w-full rounded-xl px-4 py-3 pr-11 text-sm outline-none transition placeholder:opacity-40 focus:ring-2 disabled:opacity-50"
          style={{
            backgroundColor: C.surfaceContainerLow,
            border: `1px solid ${C.borderLight}`,
            color: C.text,
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = C.primary;
            e.currentTarget.style.boxShadow = `0 0 0 3px ${C.primaryContainer}`;
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = C.borderLight;
            e.currentTarget.style.boxShadow = "none";
          }}
        />
        <button
          type="button"
          tabIndex={-1}
          onClick={() => setVisible((v) => !v)}
          className="absolute right-3 top-1/2 -translate-y-1/2 transition"
          style={{ color: C.textMuted }}
          onMouseEnter={(e) => (e.currentTarget.style.color = C.textSecondary)}
          onMouseLeave={(e) => (e.currentTarget.style.color = C.textMuted)}
        >
          {visible ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      </div>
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

function ResetContent() {
  const searchParams = useSearchParams();
  const [stage, setStage] = useState<Stage>("verifying");
  const [errorMessage, setErrorMessage] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [formError, setFormError] = useState("");

  useEffect(() => {
    const tokenHash = searchParams.get("token_hash");
    const type = searchParams.get("type");

    if (!tokenHash || type !== "recovery") {
      setStage("error");
      setErrorMessage("Invalid reset link. Please request a new password reset from the app.");
      return;
    }

    supabase.auth.verifyOtp({ token_hash: tokenHash, type: "recovery" }).then(({ error }) => {
      if (error) {
        setStage("error");
        setErrorMessage(error.message || "This reset link has expired. Please request a new one.");
      } else {
        setStage("form");
      }
    });
  }, [searchParams]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError("");

    if (password.length < 8) {
      setFormError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setFormError("Passwords do not match.");
      return;
    }

    setStage("submitting");

    const { error } = await supabase.auth.updateUser({ password });

    if (error) {
      setStage("form");
      setFormError(error.message || "Failed to update password. Please try again.");
    } else {
      setStage("success");
    }
  }

  const strength =
    password.length >= 12 ? 4 : password.length >= 10 ? 3 : password.length >= 8 ? 2 : 1;

  const strengthColor =
    strength <= 1 ? C.error : strength <= 2 ? C.warning : C.success;

  const strengthLabel =
    password.length < 8 ? "Too short" : password.length < 10 ? "Fair" : password.length < 12 ? "Good" : "Strong";

  return (
    <Shell>
      {/* Verifying token */}
      {stage === "verifying" && (
        <div className="flex flex-col items-center gap-5 py-6 text-center">
          <Spinner />
          <div>
            <h1 className="text-xl font-bold" style={{ color: C.text }}>Verifying reset link</h1>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: C.textMuted }}>
              Hang tight — we&apos;re validating your request.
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

      {/* Password form */}
      {(stage === "form" || stage === "submitting") && (
        <div>
          <div className="mb-6 text-center">
            <div
              className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl"
              style={{ backgroundColor: C.surfaceContainerHigh }}
            >
              <svg className="h-7 w-7" style={{ color: C.primary }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold" style={{ color: C.text }}>Set a new password</h1>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: C.textMuted }}>
              Choose a strong password for your CentRail account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <PasswordInput
              id="password"
              label="New password"
              value={password}
              onChange={setPassword}
              placeholder="At least 8 characters"
              disabled={stage === "submitting"}
            />
            <PasswordInput
              id="confirm"
              label="Confirm password"
              value={confirmPassword}
              onChange={setConfirmPassword}
              placeholder="Repeat your password"
              disabled={stage === "submitting"}
            />

            {/* Strength meter */}
            {password.length > 0 && (
              <div className="flex items-center gap-2">
                <div className="flex flex-1 gap-1">
                  {[1, 2, 3, 4].map((level) => (
                    <div
                      key={level}
                      className="h-1 flex-1 rounded-full transition-colors"
                      style={{
                        backgroundColor: level <= strength ? strengthColor : C.surfaceContainerHighest,
                      }}
                    />
                  ))}
                </div>
                <span className="text-[11px]" style={{ color: C.textMuted }}>{strengthLabel}</span>
              </div>
            )}

            {formError && (
              <p
                className="rounded-xl px-3 py-2.5 text-sm"
                style={{ backgroundColor: C.errorLight, color: C.error }}
              >
                {formError}
              </p>
            )}

            <button
              type="submit"
              disabled={stage === "submitting"}
              className="flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition hover:opacity-90 disabled:opacity-60"
              style={{ backgroundColor: C.primary, color: C.textInverse }}
            >
              {stage === "submitting" ? (
                <>
                  <SpinnerInline />
                  Updating password&hellip;
                </>
              ) : (
                "Reset password"
              )}
            </button>
          </form>
        </div>
      )}

      {/* Success */}
      {stage === "success" && (
        <div className="flex flex-col items-center gap-5 py-4 text-center">
          <SuccessIcon />
          <div>
            <h1 className="text-xl font-bold" style={{ color: C.text }}>Password updated</h1>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: C.textMuted }}>
              Your password has been changed. You can now open the CentRail app and sign in with your new password.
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

      {/* Error */}
      {stage === "error" && (
        <div className="flex flex-col items-center gap-5 py-4 text-center">
          <ErrorIcon />
          <div>
            <h1 className="text-xl font-bold" style={{ color: C.text }}>Reset link invalid</h1>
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

export default function ResetPasswordPage() {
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
      <ResetContent />
    </Suspense>
  );
}
