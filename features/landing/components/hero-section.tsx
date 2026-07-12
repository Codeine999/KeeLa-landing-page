"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { useParallax } from "@/lib/hooks/use-parallax"
import { cn } from "@/lib/utils"

import { ChatMockup } from "./chat-mockup"

export function HeroSection() {
  const { ref: bgRef, offset: bgOffset } = useParallax<SVGSVGElement>({
    speed: 0.12,
    clamp: 60,
  })
  const { ref: mockupRef, offset: mockupOffset } = useParallax<HTMLDivElement>({
    speed: -0.06,
    clamp: 30,
  })

  return (
    <section className="relative isolate w-full overflow-hidden px-6 py-16 md:py-20">
      <svg
        ref={bgRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
        style={{ transform: `translate3d(0, ${bgOffset}px, 0)` }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="hero-grid"
            width="56"
            height="56"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 56 0 L 0 0 0 56"
              fill="none"
              stroke="#eceef1"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id="hero-fade" cx="62%" cy="20%" r="85%">
            <stop offset="0%" stopColor="#fff" stopOpacity="1" />
            <stop offset="55%" stopColor="#fff" stopOpacity="1" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="hero-mask">
            <rect width="100%" height="100%" fill="url(#hero-fade)" />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#hero-grid)"
          mask="url(#hero-mask)"
        />
        <ellipse
          cx="92%"
          cy="4%"
          rx="320"
          ry="260"
          fill="none"
          stroke="#e7e8eb"
          strokeWidth="1"
        />
        <path
          d="M -40 420 Q 200 320 460 420 T 960 420"
          fill="none"
          stroke="#eceef1"
          strokeWidth="1"
        />
        <circle
          cx="4%"
          cy="98%"
          r="170"
          fill="none"
          stroke="#eceef1"
          strokeWidth="1"
        />
      </svg>

      <div className="mx-auto grid w-full max-w-[1480px] items-center gap-10 md:grid-cols-[1.05fr_0.95fr]">
        <div className="w-full">
          <Badge
            variant="outline"
            className="h-auto gap-2 rounded-full border-[#e7e8eb] bg-[#f6f6f8] px-3.5 py-1.5 text-[13px] font-medium text-[#6b7178]"
          >
            <span className="size-[7px] rounded-full bg-[#22c55e]" />
            AI customer support, live in days
          </Badge>

          <h1 className="mt-6 max-w-[560px] font-heading text-[38px] font-medium leading-[1.1] tracking-tight text-[#121316] md:text-[52px]">
            AI CHAT SUPPORT SOUNDS LIKE YOUR BUSINESS OWNER, NOT A ROBOT.
          </h1>
          <p className="mt-8 max-w-[480px] text-[17px] leading-[1.65] text-[#6b7178]">
            AI ผู้ช่วยตอบแชทที่เข้าใจธุรกิจของคุณ ตอบแชทลูกค้าแทนคนได้ตลอด 24 ชั่วโมงบนทุกช่องทางที่คุณใช้งาน เช่น Line, Facebook ด้วยการพิมพ์และสไตล์การตอบที่เป็นธรรมชาติ เหมือนคนจริงเอง ไม่ใช่หุ่นยนต์ตอบแบบตายตัว
          </p>

          <div className="mt-12 flex w-full flex-wrap gap-3">
            <Link
              href="#contact"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 rounded-full bg-[#121316] px-6 text-[15px] text-white hover:bg-[#121316]/90"
              )}
            >
              Get started free
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="#pricing"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 rounded-full border-[#e7e8eb] px-6 text-[15px]"
              )}
            >
              View pricing
            </Link>
          </div>

          <div className="mt-12 flex w-full flex-wrap items-center gap-x-7 gap-y-2.5 text-[13px] text-[#6b7178]">
            <span>Trusted for support across</span>
            <b className="font-heading font-medium text-[#121316]">Retail</b>
            <b className="font-heading font-medium text-[#121316]">Clinics</b>
            <b className="font-heading font-medium text-[#121316]">Hospitality</b>
            <b className="font-heading font-medium text-[#121316]">Services</b>
          </div>
        </div>

        <div
          ref={mockupRef}
          style={{ transform: `translate3d(0, ${mockupOffset}px, 0)` }}
        >
          <ChatMockup className="h-[390px] max-w-[500px] sm:h-[425px]" />
        </div>
      </div>
    </section>
  )
}
