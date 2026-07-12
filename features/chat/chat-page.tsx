import { Send, Sparkles, UserRound } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

import { chatMessages } from "./data"

export function ChatPage() {
  return (
    <div className="w-full">
      <section className="flex min-h-[calc(100vh-96px)] w-full flex-col rounded-lg border border-[#e7e8eb] bg-white">
        <div className="flex w-full items-center justify-between gap-4 border-b border-[#e7e8eb] px-5 py-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-full bg-[#121316] text-white">
              <UserRound className="size-5" />
            </div>
            <div className="min-w-0">
              <h1 className="truncate font-heading text-lg font-medium text-[#121316]">
                Narin S.
              </h1>
              <p className="truncate text-xs text-[#6b7178]">
                LINE · Delivery outside Bangkok · GPT-4o
              </p>
            </div>
          </div>
          <Badge className="h-auto rounded-full bg-[#22c55e]/10 px-3 py-1 text-[#16803d]">
            Active
          </Badge>
        </div>

        <div className="flex w-full flex-1 flex-col gap-3 overflow-hidden px-5 py-5">
          {chatMessages.map((message) => {
            const assistant = message.sender === "assistant"

            return (
              <div
                key={`${message.sender}-${message.time}-${message.text}`}
                className={`flex w-full ${assistant ? "justify-start" : "justify-end"}`}
              >
                <div
                  className={`max-w-[78%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                    assistant
                      ? "rounded-tl bg-[#121316] text-white"
                      : "rounded-tr bg-[#f6f6f8] text-[#121316]"
                  }`}
                >
                  <p>{message.text}</p>
                  <span
                    className={`mt-1 block text-[11px] ${
                      assistant ? "text-white/55" : "text-[#6b7178]"
                    }`}
                  >
                    {message.time}
                  </span>
                </div>
              </div>
            )
          })}

          <div className="flex w-full justify-start">
            <div className="flex items-center gap-2 rounded-2xl rounded-tl bg-[#f6f6f8] px-4 py-3 text-sm text-[#6b7178]">
              <span className="typing-dot" />
              <span className="typing-dot typing-dot-delay-1" />
              <span className="typing-dot typing-dot-delay-2" />
            </div>
          </div>
        </div>

        <div className="w-full border-t border-[#e7e8eb] p-4">
          <div className="flex w-full flex-col gap-3 rounded-lg border border-[#e7e8eb] bg-[#f6f6f8] p-3">
            <Textarea
              placeholder="Write a reply or let the assistant answer..."
              className="min-h-20 w-full resize-none border-0 bg-white"
            />
            <div className="flex w-full items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-[#6b7178]">
                <Sparkles className="size-3.5 text-[#4338ca]" />
                Drafting with business knowledge
              </div>
              <Button className="rounded-full bg-[#121316] text-white hover:bg-[#121316]/90">
                <Send className="size-4" />
                Send
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
