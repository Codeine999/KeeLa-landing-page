"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronDown } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { models } from "../data"
import { SectionHeading } from "./section-heading"

function ModelCard({ model }: { model: (typeof models)[number] }) {
  const [tier, setTier] = useState(model.tiers[0])

  return (
    <Card className="h-58 w-[250px] rounded-lg border-[#e7e8eb] bg-white py-5 shadow-none ring-0">
      <CardContent className="flex h-full flex-col px-5">
        <div className="flex items-start gap-5">
          <Image
            src={model.logo}
            alt={`${model.brand} logo`}
            className={`shrink-0 object-contain rounded-full ${model.logoClassName}`}
          />

          <div className="flex flex-col items-start gap-1.5">
            <p className="text-[16px] font-medium text-[#121316]">{model.brand}</p>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex shrink-0 items-center gap-1 rounded-full border border-[#e7e8eb] bg-[#f6f6f8] px-2.5 py-0.5 text-[10px] font-medium text-[#6b7178] hover:bg-[#eeeef1]">
                {tier}
                <ChevronDown className="size-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {model.tiers.map((option) => (
                  <DropdownMenuItem key={option} onClick={() => setTier(option)}>
                    {option}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <h3 className="mt-4 font-heading text-[17px] font-medium text-[#121316]">
          {model.name}
        </h3>
        <p className="text-[12.5px] text-[#6b7178]">{model.maker}</p>
        <p className="mt-2.5 text-[13px] leading-[1.6] text-[#6b7178]">
          {model.description}
        </p>
      </CardContent>
    </Card>
  )
}

export function ModelsSection() {
  return (
    <section
      id="models"
      className="w-full border-t border-[#e7e8eb] bg-[#f6f6f8] px-6 py-[88px]"
    >
      <div className="mx-auto grid w-full max-w-[1480px] items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          align="left"
          eyebrow="AI model support"
          title={
            <>
              One assistant, three engines
              <br />
              to choose from
            </>
          }
          description={
            <>
              เราไม่ได้ผูกติดกับผู้ให้บริการ AI เพียงรายเดียว คุณสามารถเลือกโมเดล
              <br />
              ที่เหมาะกับธุรกิจของตัวเอง หรือแต่ละ Use Case ได้ และสามารถเปลี่ยนโมเดล
              <br />
              ได้ทุกเมื่อ โดยไม่ต้องสร้างระบบใหม่
            </>
          }
        />

        <div className="grid w-full grid-cols-2 gap-4 md:grid-cols-3">
          {models.map((model) => (
            <ModelCard key={model.name} model={model} />
          ))}
        </div>
      </div>
    </section>
  )
}
