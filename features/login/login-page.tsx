import Link from "next/link"
import { ArrowRight, LockKeyhole, Mail, ShieldCheck } from "lucide-react"

import { BrandMark } from "@/components/shared/brand-mark"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export function LoginPage() {
  return (
    <main className="min-h-screen w-full bg-[#f6f6f8] px-6 py-8 text-[#121316]">
      <div className="mx-auto flex min-h-[calc(100vh-64px)] w-full max-w-6xl flex-col">
        <div className="flex w-full items-center justify-between">
          <BrandMark />
          <Link
            href="/"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "rounded-full")}
          >
            Back to site
          </Link>
        </div>

        <div className="grid w-full flex-1 items-center gap-8 py-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="mx-auto w-full max-w-md rounded-lg border-[#e7e8eb] bg-white py-7 shadow-none ring-0">
            <CardHeader className="px-7">
              <Badge className="mb-4 h-auto w-fit rounded-full bg-[#4338ca]/10 px-3 py-1 text-[#4338ca]">
                Client portal
              </Badge>
              <CardTitle className="font-heading text-2xl font-medium tracking-tight text-[#121316]">
                Sign in to Repliq
              </CardTitle>
              <p className="text-sm leading-6 text-[#6b7178]">
                Access your chatbot dashboard, knowledge base, and conversation review queue.
              </p>
            </CardHeader>
            <CardContent className="px-7">
              <form className="w-full space-y-4">
                <div className="w-full space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative w-full">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#6b7178]" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@company.com"
                      className="h-11 rounded-lg border-[#e7e8eb] pl-9"
                    />
                  </div>
                </div>
                <div className="w-full space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative w-full">
                    <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#6b7178]" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter password"
                      className="h-11 rounded-lg border-[#e7e8eb] pl-9"
                    />
                  </div>
                </div>
                <Button className="h-11 w-full rounded-full bg-[#121316] text-white hover:bg-[#121316]/90">
                  Continue
                  <ArrowRight className="size-4" />
                </Button>
              </form>

              <Link
                href="/dashboard"
                className="mt-4 flex justify-center text-sm font-medium text-[#4338ca] hover:underline"
              >
                Open mock dashboard
              </Link>
            </CardContent>
          </Card>

          <div className="hidden w-full lg:block">
            <div className="w-full rounded-2xl border border-[#e7e8eb] bg-white p-6 shadow-[0_30px_80px_-45px_rgba(0,0,0,0.3)]">
              <div className="flex w-full items-center justify-between border-b border-[#e7e8eb] pb-4">
                <div>
                  <p className="text-sm font-medium text-[#121316]">Today</p>
                  <p className="text-xs text-[#6b7178]">Service health overview</p>
                </div>
                <ShieldCheck className="size-5 text-[#22c55e]" />
              </div>
              <div className="grid w-full gap-4 py-5 sm:grid-cols-3">
                {[
                  ["1,284", "resolved"],
                  ["0.8s", "response"],
                  ["94%", "CSAT"],
                ].map(([value, label]) => (
                  <div key={label} className="w-full rounded-lg bg-[#f6f6f8] p-4">
                    <p className="font-heading text-2xl font-medium text-[#121316]">
                      {value}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.08em] text-[#6b7178]">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
              <div className="w-full space-y-3">
                {["LINE connected", "Messenger connected", "Web chat reviewing"].map((item) => (
                  <div
                    key={item}
                    className="flex w-full items-center justify-between rounded-lg border border-[#e7e8eb] px-4 py-3 text-sm"
                  >
                    <span className="text-[#121316]">{item}</span>
                    <span className="size-2 rounded-full bg-[#22c55e]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
