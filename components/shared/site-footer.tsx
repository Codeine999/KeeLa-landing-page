import Link from "next/link"

import { BrandMark } from "@/components/shared/brand-mark"

const columns = [
  {
    title: "Product",
    links: [
      { href: "#services", label: "Services" },
      { href: "#models", label: "AI Models" },
      { href: "#pricing", label: "Pricing" },
      { href: "#reviews", label: "Reviews" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "#contact", label: "About" },
      { href: "#contact", label: "Careers" },
      { href: "#contact", label: "Blog" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "#contact", label: "Privacy policy" },
      { href: "#contact", label: "Terms of service" },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-[#e7e8eb] bg-white">
      <div className="mx-auto w-full max-w-[1180px] px-6 py-16 pb-10">
        <div className="grid w-full gap-12 md:grid-cols-[1.3fr_2fr]">
          <div>
            <BrandMark compact className="text-lg" />
            <p className="mt-3.5 max-w-[280px] text-[13.5px] leading-6 text-[#6b7178]">
              AI chatbots that answer customer questions instantly across LINE,
              Facebook, and the web.
            </p>
          </div>

          <div className="grid w-full grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-[13px] font-medium text-[#121316]">
                  {column.title}
                </h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="text-[13.5px] text-[#6b7178] transition-colors hover:text-[#121316]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex w-full flex-wrap justify-between gap-3 border-t border-[#e7e8eb] pt-7 text-[12.5px] text-[#6b7178]">
          <span>(c) 2026 Repliq. All rights reserved.</span>
          <span>This page is a promotional preview only.</span>
        </div>
      </div>
    </footer>
  )
}
