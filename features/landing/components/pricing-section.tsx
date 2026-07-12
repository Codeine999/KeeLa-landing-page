"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

import { plans } from "../data"
import { SectionHeading } from "./section-heading"

const N = plans.length
const SLOT = 360 / N
const RADIUS = 390
const DEPTH = 40
const TILT = 2.5 / SLOT
const YLIFT = 24 / 3
const DURATION = 700

type Plan = (typeof plans)[number]

function rad(degrees: number) {
  return (degrees * Math.PI) / 180
}

function norm(angle: number) {
  return ((angle + 180) % 360 + 360) % 360 - 180
}

function projectAngle(theta: number) {
  const t = norm(theta)
  const c = Math.cos(rad(t))

  const x = RADIUS * Math.sin(rad(t))
  const y = YLIFT * (1 - c)
  const z = DEPTH * (c - 1)
  const rotateY = -t * TILT

  // These curves produce 0.88 scale and 0.49 opacity at either side slot.
  const scale = 0.92 + 0.08 * c
  const opacity = Math.max(0, 0.80 + 0.44 * c)
  const zIndex = Math.max(10, Math.round(10 + 20 * c))

  return {
    zIndex,
    opacity,
    transform: `translateX(${x}px) translateY(${y}px) translateZ(${z}px) rotateY(${rotateY}deg) scale(${scale})`,
  }
}

function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const updatePreference = () => setReducedMotion(mediaQuery.matches)

    updatePreference()
    mediaQuery.addEventListener("change", updatePreference)

    return () => mediaQuery.removeEventListener("change", updatePreference)
  }, [])

  return reducedMotion
}

function useCarouselAngle(initialIndex: number) {
  const reducedMotion = useReducedMotion()
  const [angle, setAngle] = useState(initialIndex * SLOT)
  const angleRef = useRef(angle)
  const frameRef = useRef<number | null>(null)

  const setCurrentAngle = useCallback((nextAngle: number) => {
    angleRef.current = nextAngle
    setAngle(nextAngle)
  }, [])

  const rotateTo = useCallback(
    (index: number) => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current)
      }

      const startAngle = angleRef.current
      const distance = norm(index * SLOT - startAngle)

      if (reducedMotion) {
        setCurrentAngle(startAngle + distance)
        return
      }

      const startedAt = performance.now()

      const tick = (now: number) => {
        const progress = Math.min((now - startedAt) / DURATION, 1)
        const eased = 1 - Math.pow(1 - progress, 4)

        setCurrentAngle(startAngle + distance * eased)

        if (progress < 1) {
          frameRef.current = requestAnimationFrame(tick)
        } else {
          frameRef.current = null
        }
      }

      frameRef.current = requestAnimationFrame(tick)
    },
    [reducedMotion, setCurrentAngle]
  )

  useEffect(
    () => () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current)
      }
    },
    []
  )

  return { angle, rotateTo }
}

function PricingCard({
  plan,
  active,
  mobile = false,
  onSelect,
}: {
  plan: Plan
  active: boolean
  mobile?: boolean
  onSelect: () => void
}) {
  return (
    <article
      aria-current={active ? "true" : undefined}
      className={cn(
        "relative flex flex-col rounded-[26px] border bg-white px-8 py-9 text-[#121316]",
        mobile ? "min-h-[520px]" : "h-[620px] w-[460px] px-12 py-11",
        active
          ? "shadow-[0_32px_80px_-35px_rgba(79,70,229,0.4)]"
          : "border-[#e7e8eb] shadow-[0_24px_60px_-45px_rgba(18,19,22,0.28)]"
      )}
      style={{ borderColor: active ? "#5948df" : undefined }}
      onClick={active ? undefined : onSelect}
      onKeyDown={
        active
          ? undefined
          : (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault()
                onSelect()
              }
            }
      }
      role={active ? undefined : "button"}
      tabIndex={active ? undefined : 0}
    >
      {plan.highlighted ? (
        <Badge className="absolute -top-3 left-8 h-auto rounded-full bg-[#5948df] px-3.5 py-1 text-xs font-medium text-white">
          Most popular
        </Badge>
      ) : null}

      <div>
        <h3 className="font-heading text-[30px] font-semibold tracking-[-0.025em]">
          {plan.name}
        </h3>
        <p className="mt-2 min-h-12 text-[15px] leading-6 text-[#6b7178]">
          {plan.description}
        </p>
      </div>

      <div className="mt-7 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <b className="font-heading text-[46px] font-semibold leading-none tracking-[-0.035em]">
          {plan.price}
        </b>
        <span className="text-sm text-[#6b7178]">THB</span>
        <span className="text-sm text-[#6b7178]">{plan.cadence}</span>
      </div>

      <Link
        href="#contact"
        className={cn(
          "mt-8 flex h-14 w-full items-center justify-center gap-3 rounded-full border text-base font-semibold outline-none transition-colors focus-visible:ring-4 focus-visible:ring-[#5948df]/20",
          active
            ? "border-[#5948df] bg-[#5948df] text-white hover:bg-[#4f3ed4]"
            : "border-[#dfe1e6] bg-white text-[#6b7178] hover:border-[#c8cbd2] hover:text-[#36393f]"
        )}
        onClick={(event) => {
          if (!active) {
            event.preventDefault()
            onSelect()
          }
        }}
      >
        {plan.cta}
        <ArrowRight className="size-5" aria-hidden="true" />
      </Link>

      <ul className="mt-8 flex flex-1 flex-col justify-center gap-3.5 border-t border-[#e7e8eb] pt-7">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-[15px] leading-5 text-[#555b63]">
            <Check className="mt-0.5 size-[18px] shrink-0 text-[#5948df]" aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}

export function PricingSection() {
  const initialIndex = Math.max(0, plans.findIndex((plan) => plan.name === "Subscription"))
  const [selectedIndex, setSelectedIndex] = useState(initialIndex)
  const { angle, rotateTo } = useCarouselAngle(initialIndex)

  const selectPlan = (index: number) => {
    setSelectedIndex(index)
    rotateTo(index)
  }

  return (
    <section id="pricing" className="w-full overflow-x-clip border-t border-[#e7e8eb] px-6 py-[88px]">
      <div className="mx-auto w-full max-w-[1180px]">
        <SectionHeading
          eyebrow="Packages"
          title="Simple pricing, in Thai baht"
          description="Choose a one-time setup package, then add a subscription to keep things running smoothly."
          className="mb-[52px]"
        />

        <div className="space-y-5 md:hidden">
          {plans.map((plan, index) => (
            <PricingCard
              key={plan.name}
              plan={plan}
              active={index === selectedIndex}
              mobile
              onSelect={() => selectPlan(index)}
            />
          ))}
        </div>

        <div
          aria-label="Pricing plans"
          className="relative mx-auto hidden h-[620px] w-full max-w-[1180px] overflow-visible [perspective:2500px] md:block"
        >
          {plans.map((plan, index) => {
            const projection = projectAngle(index * SLOT - angle)
            const active = index === selectedIndex

            return (
              <div
                key={plan.name}
                className={cn(
                  "absolute left-1/2 top-0 ml-[-240px] origin-center [transform-style:preserve-3d]",
                  active ? "pointer-events-auto" : "cursor-pointer"
                )}
                style={projection}
              >
                <PricingCard plan={plan} active={active} onSelect={() => selectPlan(index)} />
              </div>
            )
          })}
        </div>

        <p className="mt-7 text-center text-[13px] text-[#6b7178] md:mt-14">
          Prices shown are starting rates and may vary with custom integration needs.
        </p>
      </div>
    </section>
  )
}
