import { CreditCard, Landmark, QrCode, WalletCards } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { depositHistory, depositMethods } from "./data"

const methodIcons = {
  PromptPay: QrCode,
  "Bank transfer": Landmark,
  "Credit card": CreditCard,
}

export function DepositPage() {
  return (
    <div className="grid w-full gap-4 xl:grid-cols-[minmax(0,0.85fr)_minmax(360px,0.55fr)]">
      <section className="w-full space-y-4">
        <Card className="rounded-lg border-[#e7e8eb] bg-white py-6 shadow-none ring-0">
          <CardHeader className="px-6">
            <Badge className="mb-3 h-auto w-fit rounded-full bg-[#4338ca]/10 px-3 py-1 text-[#4338ca]">
              Wallet
            </Badge>
            <CardTitle className="font-heading text-2xl font-medium tracking-tight text-[#121316]">
              Deposit credits
            </CardTitle>
            <p className="text-sm leading-6 text-[#6b7178]">
              Add credits for AI replies, handoff routing, and workspace usage.
            </p>
          </CardHeader>
          <CardContent className="px-6">
            <div className="grid w-full gap-3 md:grid-cols-3">
              {depositMethods.map((method) => {
                const Icon = methodIcons[method.name as keyof typeof methodIcons]

                return (
                  <button
                    key={method.name}
                    type="button"
                    className="flex w-full flex-col items-start rounded-lg border border-[#e7e8eb] bg-white p-4 text-left transition-colors hover:bg-[#f6f6f8]"
                  >
                    <div className="flex w-full items-center justify-between gap-3">
                      <span className="grid size-10 place-items-center rounded-lg bg-[#f6f6f8] text-[#121316]">
                        <Icon className="size-5" />
                      </span>
                      {method.recommended ? (
                        <Badge className="h-auto rounded-full bg-[#22c55e]/10 px-2 py-0.5 text-[11px] text-[#16803d]">
                          Fast
                        </Badge>
                      ) : null}
                    </div>
                    <span className="mt-4 text-sm font-medium text-[#121316]">
                      {method.name}
                    </span>
                    <span className="mt-1 text-xs text-[#6b7178]">
                      {method.detail} · fee {method.fee}
                    </span>
                  </button>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-lg border-[#e7e8eb] bg-white py-0 shadow-none ring-0">
          <CardHeader className="border-b border-[#e7e8eb] px-6 py-4">
            <CardTitle className="text-base font-medium text-[#121316]">
              Deposit history
            </CardTitle>
          </CardHeader>
          <CardContent className="px-3 py-2">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {depositHistory.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium text-[#121316]">
                      {item.id}
                    </TableCell>
                    <TableCell className="text-[#6b7178]">{item.method}</TableCell>
                    <TableCell>{item.amount}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className="h-auto rounded-full border-[#e7e8eb] px-2 py-0.5 text-xs"
                      >
                        {item.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </section>

      <aside className="w-full">
        <Card className="rounded-lg border-[#e7e8eb] bg-white py-6 shadow-none ring-0">
          <CardHeader className="px-6">
            <CardTitle className="flex items-center gap-2 text-base font-medium text-[#121316]">
              <WalletCards className="size-4 text-[#4338ca]" />
              Top-up amount
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 px-6">
            <div className="grid w-full grid-cols-3 gap-2">
              {["1,000", "2,000", "5,000"].map((amount) => (
                <button
                  key={amount}
                  type="button"
                  className="h-10 w-full rounded-full border border-[#e7e8eb] text-sm font-medium text-[#121316] transition-colors hover:bg-[#f6f6f8]"
                >
                  {amount}
                </button>
              ))}
            </div>

            <div className="w-full space-y-2">
              <Label htmlFor="custom-amount">Custom amount</Label>
              <Input
                id="custom-amount"
                placeholder="Enter THB"
                className="h-11 w-full rounded-lg border-[#e7e8eb]"
              />
            </div>

            <div className="w-full rounded-lg bg-[#f6f6f8] p-4">
              <div className="flex w-full justify-between text-sm">
                <span className="text-[#6b7178]">Current balance</span>
                <span className="font-medium text-[#121316]">8,420 credits</span>
              </div>
              <div className="mt-3 flex w-full justify-between text-sm">
                <span className="text-[#6b7178]">Estimated new balance</span>
                <span className="font-medium text-[#121316]">10,420 credits</span>
              </div>
            </div>

            <Button className="h-11 w-full rounded-full bg-[#121316] text-white hover:bg-[#121316]/90">
              Confirm deposit
            </Button>
          </CardContent>
        </Card>
      </aside>
    </div>
  )
}
