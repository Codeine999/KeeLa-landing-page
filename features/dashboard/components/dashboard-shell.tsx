import Link from "next/link"
import {
  Activity,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  CircleDollarSign,
  Inbox,
  LayoutDashboard,
  MessageSquare,
  Plus,
  Settings,
  ShieldCheck,
} from "lucide-react"

import { BrandMark } from "@/components/shared/brand-mark"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

import {
  channels,
  conversations,
  dashboardStats,
  knowledgeSources,
} from "../data"

const sidebarItems = [
  { icon: LayoutDashboard, label: "Overview", active: true },
  { icon: Inbox, label: "Inbox" },
  { icon: BrainCircuit, label: "Knowledge" },
  { icon: Bot, label: "Assistants" },
  { icon: CircleDollarSign, label: "Billing" },
  { icon: Settings, label: "Settings" },
]

export function DashboardShell() {
  return (
    <div className="min-h-screen w-full bg-[#f6f6f8] text-[#121316]">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-[#e7e8eb] bg-white px-5 py-5 lg:flex lg:flex-col">
        <BrandMark />
        <nav className="mt-8 flex flex-col gap-1">
          {sidebarItems.map((item) => {
            const Icon = item.icon

            return (
              <Link
                key={item.label}
                href="/dashboard"
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#6b7178]",
                  item.active && "bg-[#121316] text-white"
                )}
              >
                <Icon className="size-4" />
                {item.label}
              </Link>
            )
          })}
        </nav>
        <div className="mt-auto w-full rounded-lg border border-[#e7e8eb] bg-[#f6f6f8] p-4">
          <p className="text-sm font-medium text-[#121316]">Scale plan</p>
          <p className="mt-1 text-xs leading-5 text-[#6b7178]">
            42k messages included this month.
          </p>
          <Button className="mt-3 w-full rounded-full bg-[#4338ca] text-white hover:bg-[#4338ca]/90">
            <Plus className="size-4" />
            New assistant
          </Button>
        </div>
      </aside>

      <div className="w-full lg:pl-72">
        <header className="sticky top-0 z-30 w-full border-b border-[#e7e8eb] bg-white/90 backdrop-blur-md">
          <div className="flex h-16 w-full items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="lg:hidden">
              <BrandMark compact />
            </div>
            <div className="hidden lg:block">
              <p className="text-sm font-medium text-[#121316]">Dashboard</p>
              <p className="text-xs text-[#6b7178]">Bloom & Rain Spa workspace</p>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/"
                className={cn(buttonVariants({ variant: "outline", size: "sm" }), "rounded-full")}
              >
                Landing
              </Link>
              <Button size="sm" className="rounded-full bg-[#121316] text-white hover:bg-[#121316]/90">
                Export
                <ArrowUpRight className="size-3.5" />
              </Button>
            </div>
          </div>
        </header>

        <main className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Badge className="h-auto rounded-full bg-[#4338ca]/10 px-3 py-1 text-[#4338ca]">
                Live service dashboard
              </Badge>
              <h1 className="mt-3 font-heading text-2xl font-medium tracking-tight text-[#121316]">
                AI support operations
              </h1>
              <p className="mt-1 text-sm text-[#6b7178]">
                Monitor conversations, coverage, channels, and handoffs in one place.
              </p>
            </div>
            <Button className="w-fit rounded-full bg-[#121316] text-white hover:bg-[#121316]/90">
              <MessageSquare className="size-4" />
              Open inbox
            </Button>
          </div>

          <section className="grid w-full gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {dashboardStats.map((stat) => (
              <Card key={stat.label} className="rounded-lg border-[#e7e8eb] bg-white py-4 shadow-none ring-0">
                <CardHeader className="px-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-[#6b7178]">
                      {stat.label}
                    </CardTitle>
                    <Badge variant="outline" className="h-auto rounded-full border-[#e7e8eb] px-2 py-0.5 text-[11px] text-[#22c55e]">
                      {stat.change}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="px-4">
                  <p className="font-heading text-3xl font-medium text-[#121316]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-[#6b7178]">{stat.detail}</p>
                </CardContent>
              </Card>
            ))}
          </section>

          <section className="grid w-full gap-5 xl:grid-cols-[1.25fr_0.75fr]">
            <Card className="rounded-lg border-[#e7e8eb] bg-white py-0 shadow-none ring-0">
              <CardHeader className="border-b border-[#e7e8eb] px-5 py-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-base font-medium text-[#121316]">
                      Live conversations
                    </CardTitle>
                    <p className="mt-1 text-xs text-[#6b7178]">
                      Recent messages routed through Repliq.
                    </p>
                  </div>
                  <Activity className="size-4 text-[#4338ca]" />
                </div>
              </CardHeader>
              <CardContent className="px-3 py-2">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Topic</TableHead>
                      <TableHead>Model</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Time</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {conversations.map((conversation) => (
                      <TableRow key={`${conversation.customer}-${conversation.time}`}>
                        <TableCell>
                          <div className="font-medium text-[#121316]">
                            {conversation.customer}
                          </div>
                          <div className="text-xs text-[#6b7178]">{conversation.channel}</div>
                        </TableCell>
                        <TableCell className="text-[#6b7178]">{conversation.topic}</TableCell>
                        <TableCell>{conversation.model}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="h-auto rounded-full border-[#e7e8eb] px-2 py-0.5 text-xs">
                            {conversation.state}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right text-[#6b7178]">
                          {conversation.time}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <div className="grid w-full gap-5">
              <Card className="rounded-lg border-[#e7e8eb] bg-white py-5 shadow-none ring-0">
                <CardHeader className="px-5">
                  <CardTitle className="flex items-center gap-2 text-base font-medium text-[#121316]">
                    <ShieldCheck className="size-4 text-[#22c55e]" />
                    Channel health
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 px-5">
                  {channels.map((channel) => (
                    <div key={channel.name} className="flex w-full items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium text-[#121316]">{channel.name}</p>
                        <p className="text-xs text-[#6b7178]">{channel.volume} messages today</p>
                      </div>
                      <span className="flex items-center gap-2 text-xs font-medium text-[#6b7178]">
                        <span className={cn("size-2 rounded-full", channel.color)} />
                        {channel.status}
                      </span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="rounded-lg border-[#e7e8eb] bg-white py-5 shadow-none ring-0">
                <CardHeader className="px-5">
                  <CardTitle className="text-base font-medium text-[#121316]">
                    Knowledge coverage
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 px-5">
                  {knowledgeSources.map((source) => (
                    <div key={source.label}>
                      <div className="flex justify-between text-sm">
                        <span className="font-medium text-[#121316]">{source.label}</span>
                        <span className="text-[#6b7178]">{source.value}</span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#f6f6f8]">
                        <div
                          className="h-full rounded-full bg-[#4338ca]"
                          style={{ width: source.progress }}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </section>

          <section className="grid w-full gap-5 lg:grid-cols-3">
            {[
              ["GPT-4o", "Primary retail assistant", "68% traffic"],
              ["Claude", "Policy and escalation review", "22% traffic"],
              ["Gemini", "Multilingual overflow", "10% traffic"],
            ].map(([name, label, traffic]) => (
              <Card key={name} className="rounded-lg border-[#e7e8eb] bg-white py-5 shadow-none ring-0">
                <CardContent className="px-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="font-heading text-base font-medium text-[#121316]">
                        {name}
                      </h2>
                      <p className="mt-1 text-xs text-[#6b7178]">{label}</p>
                    </div>
                    <Badge variant="secondary" className="h-auto rounded-full px-2 py-0.5 text-xs">
                      {traffic}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </section>
        </main>
      </div>
    </div>
  )
}
