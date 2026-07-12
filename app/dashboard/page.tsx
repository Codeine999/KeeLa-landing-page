import type { Metadata } from "next"

import { DashboardPage } from "@/features/dashboard/dashboard-page"

export const metadata: Metadata = {
  title: "Dashboard | Repliq",
  description: "Mock Repliq service dashboard for AI chatbot operations.",
}

export default function Page() {
  return <DashboardPage />
}
