"use client"

import { useState } from "react"
import type { UnlockState } from "@/app/actions/unlock-projects"
import { PasswordModal } from "./password-modal"

const previewStates = {
  default: {},
  incorrect: { state: { status: "incorrect", failures: 2 } },
  "rate-limited": { state: { status: "rate-limited", failures: 1, retryAfterMinutes: 15 } },
  unavailable: { state: { status: "unavailable", failures: 1 } },
  pending: { pending: true },
} satisfies Record<string, { state?: UnlockState; pending?: boolean }>

export function PasswordModalPreview({ state, email }: { state?: string; email: string }) {
  const [open, setOpen] = useState(true)
  const preview = state && Object.hasOwn(previewStates, state)
    ? previewStates[state as keyof typeof previewStates]
    : previewStates.default
  return open ? <PasswordModal email={email} next="/merrill" onClose={() => setOpen(false)} preview={preview} /> : null
}
