import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: "center" | "left"
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "w-full max-w-[600px]",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-[#4338ca]">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-heading text-[34px] font-medium leading-tight tracking-tight text-[#121316]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3.5 text-base leading-[1.6] text-[#6b7178]">
          {description}
        </p>
      ) : null}
    </div>
  )
}
