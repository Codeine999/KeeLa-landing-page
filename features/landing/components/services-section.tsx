"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, type LucideIcon } from "lucide-react"

import { services } from "../data"
import { SectionHeading } from "./section-heading"

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (reduce) {
      const frame = requestAnimationFrame(() => setShown(true))
      return () => cancelAnimationFrame(frame)
    }

    const el = ref.current
    if (!el) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])

  return [ref, shown] as const
}

type Service = {
  icon: LucideIcon
  title: string
  description: string
}

function ServiceCard({
  service,
  shown,
  index,
}: {
  service: Service
  shown: boolean
  index: number
}) {
  const Icon = service.icon

  return (
    <div
      className="svc-reveal"
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : "translateY(26px)",
        transitionDelay: `${index * 70}ms`,
      }}
    >
      <article className="svc-card h-full rounded-lg p-4">
        <div className="svc-glow" aria-hidden />
        <ArrowUpRight size={18} strokeWidth={2} className="svc-arrow" aria-hidden />

        <div className="svc-chip grid size-11 place-items-center rounded-lg">
          <Icon className="size-5" />
        </div>

        <h3 className="mt-5 text-[17px] font-medium text-[#121316]">
          {service.title}
        </h3>
        <span className="svc-underline mt-3 block h-0.5 w-8 rounded-full" aria-hidden />
        <p className="mt-4 text-sm leading-[1.6] text-[#6b7178]">
          {service.description}
        </p>
      </article>
    </div>
  )
}

export function ServicesSection() {
  const [gridRef, shown] = useInView()

  return (
    <section id="services" className="w-full border-t border-[#e7e8eb] px-6 py-[88px]">
      <div className="mx-auto w-full max-w-[1380px]">
        <SectionHeading
          eyebrow="Our services"
          title="Support software that actually talks to customers"
          description="ระบบผู้ช่วย AI สำหรับดูแลลูกค้า ตอบคำถามซ้ำ ๆ จัดการบทสนทนาเบื้องต้น และส่งต่อทีมงานเมื่อจำเป็น — ปรับแต่งให้เข้ากับวิธีทำงานจริงของธุรกิจคุณ"
          className="mb-[52px]"
        />

        <div
          ref={gridRef}
          className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              shown={shown}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
