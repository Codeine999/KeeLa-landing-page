import { Globe2, MessageCircle, Send, Sparkles } from "lucide-react"

import { cn } from "@/lib/utils"
import KeeLa from "@/assets/keela.png"
import Image from "next/image"

type ChatMockupProps = {
  className?: string
}

export function ChatMockup({ className }: ChatMockupProps) {
  return (
    <div className={cn("relative mx-auto w-full max-w-[440px]", className)}>
      <div className="float-chip absolute -top-6 -left-7 z-20 hidden items-center gap-2 rounded-2xl border border-[#e7e8eb] bg-white px-3.5 py-2.5 text-[13px] font-medium text-[#121316] shadow-[0_8px_30px_-14px_rgba(0,0,0,0.18)] sm:flex">
        <MessageCircle className="size-4 text-[#4338ca]" />
        LINE
      </div>
      <div className="float-chip float-chip-delay-1 absolute top-[60px] -right-9 z-20 hidden items-center gap-2 rounded-2xl border border-[#e7e8eb] bg-white px-3.5 py-2.5 text-[13px] font-medium text-[#121316] shadow-[0_8px_30px_-14px_rgba(0,0,0,0.18)] sm:flex">
        <Send className="size-4 text-[#6d5ef8]" />
        Messenger
      </div>
      <div className="float-chip float-chip-delay-2 absolute bottom-6 -left-10 z-20 hidden items-center gap-2 rounded-2xl border border-[#e7e8eb] bg-white px-3.5 py-2.5 text-[13px] font-medium text-[#121316] shadow-[0_8px_30px_-14px_rgba(0,0,0,0.18)] sm:flex">
        <Globe2 className="size-4 text-[#22c55e]" />
        Web chat
      </div>

      <div className="relative z-10 flex h-full w-full flex-col overflow-hidden rounded-[28px] border border-[#e7e8eb] bg-white shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)]">
        <div className="flex items-center justify-between border-b border-[#e7e8eb] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="grid size-8.5 place-items-center rounded-full  text-white">
              <Image src={KeeLa} alt="keeLa" width={70} height={70} className="rounded-full" />
            </div>
            <div>
              <p className="text-[13px] font-semibold text-[#121316]">
                KeeLa Support
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#6b7178]">
                <span className="size-[7px] rounded-full bg-[#22c55e]" />
                Online now
              </p>
            </div>
          </div>
          <span className="rounded-full bg-[#f6f6f8] px-2.5 py-1 text-[11px] font-medium text-[#6b7178]">
            GPT-4o
          </span>
        </div>

        <div className="flex min-h-0 w-full flex-1 flex-col gap-3 px-5 py-5">
          <div className="ml-auto max-w-[80%] rounded-2xl rounded-tr px-4 py-2.5 text-[13.5px] leading-normal text-[#121316] bg-[#f6f6f8]">
            ช่วยเช็คสถานะสินค้าให้หน่อยครับ TH-332588SH
          </div>
          <div className="mr-auto max-w-[80%] rounded-2xl rounded-tl bg-[#121316] px-4 py-2.5 text-[13.5px] leading-normal text-white">
            สวัสดีค่ะ ตอนนี้สินค้าได้จัดส่งแล้วเมื่อวันที่ 11/02 ใช้เวลา 2-3 วันในการจัดส่งคาดว่าจะถึงปลายทางในอีก 2 วันค่ะ
          </div>
          <div className="mr-auto flex rounded-2xl rounded-tl bg-[#f6f6f8] px-4 py-[13px]">
            <span className="typing-dot" />
            <span className="typing-dot typing-dot-delay-1" />
            <span className="typing-dot typing-dot-delay-2" />
          </div>
        </div>

        <div className="flex justify-between border-t border-[#e7e8eb] px-5 py-3 text-[11px] text-[#6b7178]">
          <span>Answered in 0.8s</span>
          <span>Handed off: 0%</span>
        </div>
      </div>
    </div>
  )
}
