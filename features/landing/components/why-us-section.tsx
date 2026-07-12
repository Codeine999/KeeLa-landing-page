"use client"

import { Check } from "lucide-react"

import { useParallax } from "@/lib/hooks/use-parallax"

import { reasons } from "../data"

export function WhyUsSection() {
  const { ref: cardRef, offset: cardOffset } = useParallax<HTMLDivElement>({
    speed: 0.1,
    clamp: 24,
  })

  return (
    <section className="w-full border-t border-[#e7e8eb] px-6 py-[88px]">
      <div className="mx-auto grid w-full max-w-[1380px] gap-12 lg:grid-cols-2 lg:gap-[60px]">
        <div
          ref={cardRef}
          style={{
            transform: `translate3d(0, ${cardOffset}px, 0)`,
            backgroundColor: "#0c0c10",
            backgroundImage: `
              linear-gradient(to right, #0c0c10 0%, #0c0c10 40%, rgba(12,12,16,0) 85%),
              radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1.5px),
              radial-gradient(480px 480px at 12% 15%, rgba(124,58,237,0.35), transparent 70%),
              radial-gradient(420px 420px at 90% 100%, rgba(124,58,237,0.2), transparent 70%)
            `,
            backgroundSize: "100% 100%, 16px 16px, auto, auto",
            backgroundPosition: "0 0, top right, center, center",
            backgroundRepeat: "no-repeat, repeat, no-repeat, no-repeat",
          }}
          className="flex w-full flex-col justify-between overflow-hidden rounded-2xl p-8 text-white md:p-11"
        >
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-white/55">
              ทำไมต้องเลือกเรา
            </p>
            <h2 className="mt-3 font-heading text-3xl font-medium leading-[1.6] tracking-tight">
              รองรับลูกค้าได้มากขึ้น โดยไม่ต้องจ้างคนเพิ่ม<br/>
              KEELA ตอบพร้อมกันได้ทั้งหมด
            </h2>
          </div>
          <div className="mt-11 grid w-full gap-5 border-t border-white/15 pt-7 sm:grid-cols-3">
            {[
              ["70%", "บทสนทนาที่ Ai สามารถตอบได้โดยไม่ต้องส่งต่อให้แอดมิน"],
              ["<1s", "เวลาตอบกลับครั้งแรกโดยเฉลี่ย"],
              ["24/7", "พร้อมให้บริการในทุกช่องทาง 24 ชั่วโมง"],
            ].map(([value, label]) => (
              <div key={value}>
                <b className="block font-heading text-3xl font-medium">{value}</b>
                <span className="mt-2 block text-[12.5px] leading-snug text-white/55">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex w-full flex-col justify-center gap-6">
          {reasons.map((reason) => (
            <div key={reason.title} className="flex w-full gap-4">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#4338ca]/10 text-[#4338ca]">
                <Check className="size-3.5 stroke-[3]" />
              </span>
              <div>
                <h3 className="font-heading text-base font-medium text-[#121316]">
                  {reason.title}
                </h3>
                <p className="mt-1 text-sm leading-[1.6] text-[#6b7178]">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
