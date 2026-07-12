"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"

import { BrandMark } from "@/components/shared/brand-mark"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import KeeLa from "@/assets/keelogo_w.png"
import Image from "next/image"

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#models", label: "AI Models" },
  { href: "#pricing", label: "Pricing" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e7e8eb] bg-white/85 backdrop-blur-md">
      <div className="mx-auto w-full max-w-[1580px] px-6">
        <nav className="flex h-[72px] w-full items-center justify-between">
          <Image src={KeeLa} width={140} height={50} alt="keela" />

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#6b7178] transition-colors hover:text-[#121316]"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-2.5 md:flex">
            <Link
              href="/login"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "rounded-full px-4 text-[#6b7178]"
              )}
            >
              Sign in
            </Link>
            <Link
              href="#contact"
              className={cn(
                buttonVariants({ size: "sm" }),
                "rounded-full bg-[#121316] px-4 text-white hover:bg-[#121316]/90"
              )}
            >
              Get started
            </Link>
          </div>

          <Button
            type="button"
            variant="outline"
            size="icon-lg"
            aria-label="Toggle menu"
            aria-expanded={open}
            className="rounded-full border-[#e7e8eb] md:hidden"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </Button>
        </nav>
      </div>

      {open ? (
        <div className="w-full border-t border-[#e7e8eb] bg-white px-6 py-4 md:hidden">
          <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-2 py-2.5 text-[15px] font-medium text-[#6b7178] hover:bg-[#f6f6f8] hover:text-[#121316]"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 grid w-full grid-cols-2 gap-2">
              <Link
                href="/login"
                className={cn(buttonVariants({ variant: "outline" }), "rounded-full")}
                onClick={() => setOpen(false)}
              >
                Sign in
              </Link>
              <Link
                href="#contact"
                className={cn(
                  buttonVariants(),
                  "rounded-full bg-[#121316] text-white hover:bg-[#121316]/90"
                )}
                onClick={() => setOpen(false)}
              >
                Get started
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}
