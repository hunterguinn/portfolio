"use client"

import { useRouteMotion } from "./route-motion"
import type { ProtectedProjectPath } from "@/lib/auth/protected-routes"
import { PasswordModal } from "./password-modal"

/** Password modal for visitors who open a protected project URL directly; Back returns to the homepage. */
export function DirectPasswordModal({ next, email }: { next: ProtectedProjectPath; email: string }) {
  const navigate = useRouteMotion()
  return <PasswordModal email={email} next={next} onClose={() => navigate("/", true)} />
}
