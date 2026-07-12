import { Star } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"

import { testimonials } from "../data"
import { SectionHeading } from "./section-heading"

export function TestimonialsSection() {
  return (
    <section
      id="reviews"
      className="w-full border-t border-[#e7e8eb] bg-[#f6f6f8] px-6 py-[88px]"
    >
      <div className="mx-auto w-full max-w-[1180px]">
        <SectionHeading
          eyebrow="What people say"
          title="Businesses talking about Repliq"
          className="mb-[52px]"
        />

        <div className="grid w-full gap-5 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.name}
              className="rounded-lg border-[#e7e8eb] bg-white py-7 shadow-none ring-0"
            >
              <CardContent className="px-7">
                <div className="flex gap-0.5 text-[#4338ca]" aria-label="5 stars">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="size-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-[15px] leading-[1.6] text-[#121316]">
                  {`"${testimonial.quote}"`}
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="grid size-11 place-items-center rounded-full bg-[#121316] text-[13px] font-medium text-white">
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="text-[13.5px] font-medium text-[#121316]">
                      {testimonial.name}
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-[#6b7178]">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
