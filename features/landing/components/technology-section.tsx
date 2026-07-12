"use client"

import { useParallax } from "@/lib/hooks/use-parallax"

import { flow, stack } from "../data"
import { SectionHeading } from "./section-heading"

export function TechnologySection() {
  const { ref: panelRef, offset: panelOffset } = useParallax<HTMLDivElement>({
    speed: -0.1,
    clamp: 26,
  })

  return (
    <section className="w-full border-t border-[#e7e8eb] bg-[#f6f6f8] px-6 py-[88px]">
      <div className="mx-auto grid w-full max-w-[1380px] items-center gap-12 lg:grid-cols-2 lg:gap-[60px]">
        <div className="w-full">
          <SectionHeading
            align="left"
            eyebrow="SECURITY & GUARDRAILS"
            title="ระบบแน่นหนาทุกโทเคนไม่สูญเปล่า"
            description="KeeLA พัฒนาโดยทีมวิศวกรซอฟต์แวร์มืออาชีพ และวางระบบป้องกันไว้หลายชั้นตั้งแต่ต้นทาง — จำกัดจำนวนข้อความต่อผู้ใช้ คัดกรองแชทก่อกวน และตัด request ที่ผิดปกติทิ้งก่อนถึงโมเดล คุณจึงจ่ายเฉพาะบทสนทนาที่มีค่าจริงเท่านั้น"
          />
          <div className="mt-6 flex w-full flex-wrap gap-2">
            {stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#e7e8eb] bg-white px-3.5 py-1.5 font-mono text-xs text-[#6b7178]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div
          ref={panelRef}
          style={{ transform: `translate3d(0, ${panelOffset}px, 0)` }}
          className="w-full rounded-2xl border border-[#e7e8eb] bg-white p-8 md:p-9"
        >
          {flow.map((step, index) => {
            const Icon = step.icon
            const hasLine = index !== flow.length - 1

            return (
              <div key={step.title} className="flex w-full gap-[18px]">
                <div className="flex flex-col items-center">
                  <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-[#121316] text-white">
                    <Icon className="size-[18px]" />
                  </div>
                  {hasLine ? (
                    <div className="my-1 flex-1 border-l border-dashed border-[#e7e8eb]" />
                  ) : null}
                </div>
                <div>
                  <h3 className="pt-1.5 font-heading text-base font-medium text-[#121316]">
                    {step.title}
                  </h3>
                  <p className="pb-8 text-[13.5px] leading-[1.6] text-[#6b7178] last:pb-0">
                    {step.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
