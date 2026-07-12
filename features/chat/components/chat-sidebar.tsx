"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowLeft, CircleHelp, Sparkles } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { chatNavItems, recentChats } from "../data"

export function ChatSidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden min-h-[calc(100vh-64px)] w-72 shrink-0 border-r border-[#e7e8eb] bg-white md:flex md:flex-col">
      <div className="w-full border-b border-[#e7e8eb] p-4">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#6b7178] transition-colors hover:text-[#121316]"
        >
          <ArrowLeft className="size-4" />
          Dashboard
        </Link>
      </div>

      <nav className="w-full space-y-1 p-3">
        {chatNavItems.map((item) => {
          const Icon = item.icon
          const active =
            item.href === "/chat"
              ? pathname === "/chat"
              : pathname.startsWith(item.href)

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#6b7178] transition-colors hover:bg-[#f6f6f8] hover:text-[#121316]",
                active && "bg-[#121316] text-white hover:bg-[#121316] hover:text-white"
              )}
            >
              <Icon className="size-4" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="w-full border-t border-[#e7e8eb] p-4">
        <div className="flex w-full items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6b7178]">
            Recent
          </p>
          <Badge
            variant="outline"
            className="h-auto rounded-full border-[#e7e8eb] px-2 py-0.5 text-[11px]"
          >
            Live
          </Badge>
        </div>
        <div className="mt-3 w-full space-y-2">
          {recentChats.map((chat) => (
            <Link
              key={chat.name}
              href="/chat"
              className={cn(
                "block w-full rounded-lg border border-transparent px-3 py-2.5 text-left transition-colors hover:border-[#e7e8eb] hover:bg-[#f6f6f8]",
                chat.active && "border-[#e7e8eb] bg-[#f6f6f8]"
              )}
            >
              <div className="flex w-full items-center justify-between gap-3">
                <p className="truncate text-sm font-medium text-[#121316]">
                  {chat.name}
                </p>
                <span className="text-xs text-[#6b7178]">{chat.time}</span>
              </div>
              <p className="mt-0.5 truncate text-xs text-[#6b7178]">
                {chat.channel} · {chat.topic}
              </p>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-auto w-full p-4">
        <div className="w-full rounded-lg border border-[#e7e8eb] bg-[#f6f6f8] p-4">
          <div className="flex w-full items-center gap-2 text-sm font-medium text-[#121316]">
            <Sparkles className="size-4 text-[#4338ca]" />
            Assistant online
          </div>
          <p className="mt-1 text-xs leading-5 text-[#6b7178]">
            GPT-4o handles active chats with Claude review on escalation.
          </p>
          <Button
            variant="outline"
            className="mt-3 w-full rounded-full border-[#e7e8eb] bg-white"
          >
            <CircleHelp className="size-4" />
            Support
          </Button>
        </div>
      </div>
    </aside>
  )
}
