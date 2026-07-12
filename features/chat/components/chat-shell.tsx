import type { ReactNode } from "react"

import { ChatNavbar } from "./chat-navbar"
import { ChatSidebar } from "./chat-sidebar"

type ChatShellProps = {
  children: ReactNode
}

export function ChatShell({ children }: ChatShellProps) {
  return (
    <div className="min-h-screen w-full bg-[#f6f6f8] text-[#121316]">
      <ChatNavbar />
      <div className="flex w-full">
        <ChatSidebar />
        <main className="min-h-[calc(100vh-64px)] w-full flex-1 px-4 py-4 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  )
}
