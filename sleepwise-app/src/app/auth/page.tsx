"use client";

import { useCallback, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import AuthSocialButton from "@/components/auth-social-button";
import {
  IconChevronLeft,
  IconApple,
  IconGoogle,
  IconCheck,
} from "@/components/auth-icons";

type FormStatus = "idle" | "loading" | "sent";
type ErrorType = "invalid-email" | "network" | null;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function useAuthVariants() {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return {
      container: {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.2 } },
        exit: { opacity: 0, transition: { duration: 0.15 } },
      },
      item: {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.2 } },
      },
    };
  }

  return {
    container: {
      hidden: { opacity: 0, y: 30 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.3,
          ease: [0.4, 0, 0.2, 1] as const,
          staggerChildren: 0.08,
          delayChildren: 0.1,
        },
      },
      exit: {
        opacity: 0,
        y: -20,
        transition: {
          duration: 0.2,
          ease: [0.4, 0, 0.2, 1] as const,
        },
      },
    },
    item: {
      hidden: { opacity: 0, y: 12 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.3,
          ease: [0, 0, 0.2, 1] as const,
        },
      },
    },
  };
}

function validateEmail(email: string): boolean {
  return EMAIL_REGEX.test(email);
}

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState<ErrorType>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { container, item } = useAuthVariants();

  const handleSendMagicLink = useCallback(async () => {
    const trimmed = email.trim();

    if (!validateEmail(trimmed)) {
      setError("invalid-email");
      inputRef.current?.focus();
      return;
    }

    setError(null);
    setStatus("loading");

    // Simulate network request
    try {
      await new Promise((resolve, reject) => {
        const timeout = setTimeout(resolve, 1200);
        // Simulate network failure 10% of the time for demo purposes
        if (Math.random() < 0.1) {
          clearTimeout(timeout);
          reject(new Error("Network failure"));
        }
      });
      setStatus("sent");
    } catch {
      setError("network");
      setStatus("idle");
    }
  }, [email]);

  const handleEmailChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setEmail(e.target.value);
      if (error === "invalid-email") {
        setError(null);
      }
    },
    [error],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" && status === "idle") {
        handleSendMagicLink();
      }
    },
    [handleSendMagicLink, status],
  );

  const errorMessage =
    error === "invalid-email"
      ? "Please enter a valid email address."
      : error === "network"
        ? "Connection interrupted. Check your network and try again."
        : null;

  return (
    <div className="flex min-h-dvh flex-col bg-bg-base">
      <motion.div
        className="flex flex-1 flex-col"
        variants={container}
        initial="hidden"
        animate="visible"
        exit="exit"
      >
        <motion.div variants={item} className="px-4 pt-4">
          <Link
            href="/"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-text-secondary transition-colors duration-150 ease-out hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-default"
            aria-label="Back to home"
          >
            <IconChevronLeft />
          </Link>
        </motion.div>

        <div className="flex flex-1 flex-col justify-center px-6 pb-12">
          <div className="mx-auto w-full max-w-[400px]">
            <motion.h1
              variants={item}
              className="text-center font-serif text-[clamp(28px,6vw,36px)] leading-[1.2] font-medium tracking-tight text-text-primary"
            >
              Create your account
            </motion.h1>

            <motion.p
              variants={item}
              className="mx-auto mt-3 max-w-[320px] text-center text-sm leading-relaxed text-text-secondary"
            >
              Enter your email to get started. We&apos;ll send you a magic link
              — no password needed.
            </motion.p>

            <motion.div variants={item} className="mt-10">
              <label
                htmlFor="auth-email"
                className="block text-sm font-medium leading-none text-text-secondary"
              >
                Email
              </label>
              <div className="mt-2">
                <input
                  ref={inputRef}
                  id="auth-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  value={email}
                  onChange={handleEmailChange}
                  onKeyDown={handleKeyDown}
                  disabled={status === "loading" || status === "sent"}
                  placeholder="you@example.com"
                  className={`block h-12 w-full rounded-lg border bg-bg-surface px-4 text-base leading-none text-text-primary placeholder:text-text-tertiary transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-default disabled:cursor-not-allowed disabled:opacity-50 ${
                    error === "invalid-email"
                      ? "border-danger-base"
                      : "border-border-default focus-visible:border-border-strong"
                  }`}
                  aria-describedby={
                    error === "invalid-email" ? "auth-email-error" : undefined
                  }
                  aria-invalid={error === "invalid-email" || undefined}
                />
              </div>
              {error === "invalid-email" && (
                <p
                  id="auth-email-error"
                  className="mt-2 text-sm leading-none text-danger-base"
                  role="alert"
                >
                  {errorMessage}
                </p>
              )}
            </motion.div>

            {status === "sent" && (
              <motion.div
                variants={item}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 rounded-lg bg-accent-subtle px-4 py-3"
              >
                <p className="text-sm leading-relaxed text-accent-strong">
                  We sent a magic link to{" "}
                  <span className="font-semibold">{email.trim()}</span>. Check
                  your inbox and tap the link to sign in.
                </p>
              </motion.div>
            )}

            {error === "network" && (
              <motion.p
                variants={item}
                className="mt-4 text-sm leading-relaxed text-danger-base"
                role="alert"
              >
                {errorMessage}
              </motion.p>
            )}

            <motion.div variants={item} className="mt-4">
              {status === "sent" ? (
                <div className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-accent-default text-sm font-semibold leading-none text-text-inverse">
                  <IconCheck className="h-4 w-4" />
                  <span>Sent!</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleSendMagicLink}
                  disabled={status === "loading"}
                  className="flex h-12 w-full items-center justify-center rounded-lg bg-accent-default px-6 text-sm font-semibold leading-none text-text-inverse transition-colors duration-150 ease-out hover:bg-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-default disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {status === "loading" ? (
                    <span className="flex items-center gap-2">
                      <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-text-inverse border-t-transparent" />
                      <span>Sending...</span>
                    </span>
                  ) : (
                    "Send magic link"
                  )}
                </button>
              )}
            </motion.div>

            <motion.div variants={item} className="relative mt-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-divider" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-bg-base px-4 text-sm leading-none text-text-tertiary">
                  or
                </span>
              </div>
            </motion.div>

            <motion.div variants={item} className="mt-6 flex flex-col gap-3">
              <AuthSocialButton
                icon={<IconApple />}
                label="Continue with Apple"
                disabled={status === "sent"}
              />
              <AuthSocialButton
                icon={<IconGoogle />}
                label="Continue with Google"
                disabled={status === "sent"}
              />
            </motion.div>

            <motion.p
              variants={item}
              className="mt-8 text-center text-xs leading-relaxed text-text-tertiary"
            >
              No passwords to remember. Your data is encrypted.
            </motion.p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
