import Link from "next/link"
import { ArrowRight, Mail } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function ContactSection() {
  return (
    <section id="contact" className="w-full border-t border-[#e7e8eb] px-6 py-[88px]">
      <div className="mx-auto w-full max-w-[1180px]">
        <div className="flex w-full flex-col items-center gap-5 rounded-2xl border border-[#e7e8eb] px-6 py-14 text-center md:px-10 md:py-16">
          <h2 className="font-heading text-[32px] font-medium leading-tight tracking-tight text-[#121316]">
            Ready to put your support on autopilot?
          </h2>
          <p className="max-w-[420px] text-[15.5px] leading-[1.6] text-[#6b7178]">
            Tell us about your business and we will set up a demo trained on
            your own FAQs - no commitment required.
          </p>
          <div className="flex w-full flex-wrap justify-center gap-3">
            <Link
              href="/login"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 rounded-full bg-[#121316] px-6 text-[15px] text-white hover:bg-[#121316]/90"
              )}
            >
              Get started free
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="mailto:hello@repliq.co"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 rounded-full border-[#e7e8eb] px-6 text-[15px]"
              )}
            >
              <Mail className="size-4" />
              hello@repliq.co
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
