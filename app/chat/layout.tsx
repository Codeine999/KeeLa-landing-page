import type { Metadata } from "next"
import type { ReactNode } from "react"

import { ChatShell } from "@/features/chat/components/chat-shell"

export const metadata: Metadata = {
  title: "Chat | Repliq",
  description: "Shared chat workspace for Repliq AI customer support.",
}

export default function Layout({ children }: { children: ReactNode }) {
  return <ChatShell>{children}</ChatShell>
}
