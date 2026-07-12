import type { Metadata } from "next"

import { LoginPage } from "@/features/login/login-page"

export const metadata: Metadata = {
  title: "Login | Repliq",
  description: "Sign in to the Repliq AI chatbot service dashboard.",
}

export default function Page() {
  return <LoginPage />
}
