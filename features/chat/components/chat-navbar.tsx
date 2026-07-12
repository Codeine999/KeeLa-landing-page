import Link from "next/link"
import { Bell, Plus, WalletCards } from "lucide-react"

import { BrandMark } from "@/components/shared/brand-mark"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function ChatNavbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#e7e8eb] bg-white/90 backdrop-blur-md">
      <div className="flex h-16 w-full items-center justify-between px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-4">
          <BrandMark compact />
          <div className="hidden min-w-0 border-l border-[#e7e8eb] pl-4 sm:block">
            <p className="truncate text-sm font-medium text-[#121316]">
              Bloom & Rain Spa
            </p>
            <p className="text-xs text-[#6b7178]">Customer support workspace</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge
            variant="outline"
            className="hidden h-8 rounded-full border-[#e7e8eb] px-3 text-[#6b7178] sm:inline-flex"
          >
            <WalletCards className="size-3.5 text-[#4338ca]" />
            8,420 credits
          </Badge>
          <Button
            variant="outline"
            size="icon-lg"
            className="rounded-full border-[#e7e8eb]"
            aria-label="Notifications"
          >
            <Bell className="size-4" />
          </Button>
          <Link
            href="/chat/deposit"
            className={cn(
              buttonVariants({ size: "sm" }),
              "rounded-full bg-[#121316] px-4 text-white hover:bg-[#121316]/90"
            )}
          >
            <Plus className="size-3.5" />
            Deposit
          </Link>
        </div>
      </div>
    </header>
  )
}
