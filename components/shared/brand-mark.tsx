import Link from "next/link"

import { cn } from "@/lib/utils"

type BrandMarkProps = {
  href?: string
  compact?: boolean
  className?: string
}

export function BrandMark({ href = "/", compact = false, className }: BrandMarkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2.5 font-heading text-lg font-semibold tracking-tight text-[#121316]",
        className
      )}
    >
      <span
        className={cn(
          "grid shrink-0 place-items-center rounded-[9px] bg-[#121316] text-white",
          compact ? "size-6" : "size-[30px]"
        )}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 30 30"
          className={compact ? "size-6" : "size-[30px]"}
          fill="none"
        >
          <path
            d="M8 12.5C8 10.0147 10.0147 8 12.5 8H17.5C19.9853 8 22 10.0147 22 12.5C22 14.9853 19.9853 17 17.5 17H13.4L9.8 19.6C9.3 19.96 8.6 19.6 8.6 19V17C8.6 17 8 16.2 8 14.5V12.5Z"
            fill="currentColor"
          />
          <circle cx="12.2" cy="12.5" r="1.15" fill="#121316" />
          <circle cx="15" cy="12.5" r="1.15" fill="#121316" />
          <circle cx="17.8" cy="12.5" r="1.15" fill="#121316" />
        </svg>
      </span>
      KeeLa.Ai
    </Link>
  )
}
