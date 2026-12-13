"use client"

import { useActionState, useEffect, useId, useRef } from "react"
import { X } from "@phosphor-icons/react/dist/csr/X"
import { ArrowRight } from "@phosphor-icons/react/dist/csr/ArrowRight"
import { Warning } from "@phosphor-icons/react/dist/ssr/Warning"
import { unlockProjects, type UnlockState } from "@/app/actions/unlock-projects"
import type { ProtectedProjectPath } from "@/lib/auth/protected-routes"
import { useModalBehavior } from "./use-modal-behavior"
import { useRouteMotion } from "./route-motion"
import { SpinnerGap } from "@phosphor-icons/react/dist/csr/SpinnerGap"

const initialState: UnlockState = { status: "idle", failures: 0 }
const unlockInPlace = (state: UnlockState, data: FormData) => unlockProjects(state, data, true)

function errorMessage(state: UnlockState) {
  if (state.status === "incorrect") return "Incorrect password"
  if (state.status === "rate-limited") {
    const minutes = state.retryAfterMinutes ?? 15
    return `Too many attempts. Try again in ${minutes} minute${minutes === 1 ? "" : "s"}`
  }
  if (state.status === "unavailable") return "Password entry is unavailable right now"
  return null
}

type PasswordModalProps = {
  email: string
  /** Project opened after a successful unlock. */
  next: ProtectedProjectPath
  /** Dismisses the modal: Close, Back, and Escape. */
  onClose: () => void
  /** Element that opened the modal; focus returns to it on close. */
  returnFocusTo?: HTMLElement | null
  /** Forces a state for the development preview; unused in production. */
  preview?: { state?: UnlockState; pending?: boolean }
  animateNavigation?: boolean
}

export function PasswordModal({ email, next, onClose, returnFocusTo, preview, animateNavigation }: PasswordModalProps) {
  const navigate = useRouteMotion()
  const [state, formAction, actionPending] = useActionState(animateNavigation ? unlockInPlace : unlockProjects, preview?.state ?? initialState)
  const pending = actionPending || Boolean(preview?.pending)
  const dialogRef = useRef<HTMLFormElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const titleId = useId()
  const descriptionId = useId()
  const errorId = useId()
  const inputId = useId()
  const message = errorMessage(state)

  const unlocked = state.status === "unlocked"
  const { closing, requestClose } = useModalBehavior(dialogRef, {
    onClose, canClose: !pending && !unlocked, returnFocusTo, initialFocus: inputRef,
  })
  const busy = pending || unlocked

  useEffect(() => {
    if (state.failures > 0) inputRef.current?.focus({ preventScroll: true })
  }, [state.failures])

  useEffect(() => {
    if (unlocked) navigate(next)
  }, [unlocked, navigate, next])

  return (
    <div data-state={closing ? "closed" : "open"} className="sheet-backdrop fixed inset-0 z-[91] flex h-dvh w-screen items-center justify-center overscroll-contain">
      <form
        ref={dialogRef}
        action={formAction}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
        className="sheet-panel modal-panel password-modal flex max-h-[calc(100dvh-2rem)] flex-col gap-3 overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} data-modal-step="1" className="text-heading">Protected Page</h2>
          <button
            type="button"
            onClick={requestClose}
            disabled={busy || closing}
            aria-label="Close password dialog"
            className="modal-close disabled:opacity-60"
          >
            <X weight="regular" className="size-4" aria-hidden="true" />
          </button>
        </div>
        <p id={descriptionId} data-modal-step="2" className="text-body text-pretty text-muted">
          This project is password protected. Enter the password below or{" "}
          <a
            href={`mailto:${email}`}
            className="underline underline-offset-4 transition-colors hover:text-foreground"
          >
            contact me
          </a>
        </p>

        <input type="hidden" name="next" value={next} />
        <div data-modal-step="3" className="flex flex-col gap-2">
          <label htmlFor={inputId} className="sr-only">
            Password
          </label>
          <input
            ref={inputRef}
            id={inputId}
            name="password"
            type="password"
            required
            readOnly={busy || closing}
            maxLength={256}
            autoComplete="current-password"
            placeholder="Enter password"
            aria-invalid={message ? true : undefined}
            aria-describedby={message ? errorId : undefined}
            className="text-body md:text-caption w-full rounded-input border border-border bg-surface px-4 py-3 text-foreground transition-colors placeholder:text-muted focus-visible:border-foreground"
          />
          <div aria-live="polite" className="min-h-6">
            {message ? (
              <p
                key={state.failures}
                id={errorId}
                className={`text-caption flex items-center justify-start gap-1.5 text-left text-red ${
                  state.failures > 1 ? "gate-shake" : "motion-feedback"
                }`}
              >
                <Warning size={16} weight="regular" aria-hidden="true" />
                {message}
              </p>
            ) : null}
          </div>
        </div>

        <div data-modal-step="4" className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={requestClose}
            disabled={busy || closing}
            className="btn btn-secondary text-caption disabled:opacity-60"
          >
            Back
          </button>
          <button
            type="submit"
            disabled={busy || closing}
            aria-busy={busy || undefined}
            className="btn btn-primary text-caption disabled:opacity-60"
          >
            {busy ? "Checking" : "Enter"}
            <span className="submit-icon size-4" data-pending={busy} aria-hidden="true">
              <ArrowRight weight="regular" className="size-4" />
              <SpinnerGap weight="regular" className="size-4" />
            </span>
          </button>
        </div>
      </form>
    </div>
  )
}
