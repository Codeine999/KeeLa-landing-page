import type { LucideIcon } from "lucide-react"
import {
  MessageSquare,
  WalletCards,
} from "lucide-react"

export const chatNavItems: Array<{
  href: string
  label: string
  icon: LucideIcon
}> = [
  { href: "/chat", label: "Chat", icon: MessageSquare },
  { href: "/chat/deposit", label: "Deposit", icon: WalletCards },
]

export const recentChats = [
  {
    name: "Narin S.",
    topic: "Delivery outside Bangkok",
    channel: "LINE",
    time: "2m",
    active: true,
  },
  {
    name: "Maya Clinic",
    topic: "Appointment policy",
    channel: "Web",
    time: "8m",
    active: false,
  },
  {
    name: "Patcharee",
    topic: "Subscription invoice",
    channel: "Messenger",
    time: "14m",
    active: false,
  },
]

export const chatMessages = [
  {
    sender: "customer",
    text: "Do you deliver outside Bangkok? I need an order sent to Chiang Mai.",
    time: "10:41",
  },
  {
    sender: "assistant",
    text: "Yes, we deliver nationwide in 2-3 business days. Chiang Mai is covered by standard delivery, and tracking is sent after fulfillment.",
    time: "10:41",
  },
  {
    sender: "customer",
    text: "Can I pay by bank transfer instead of card?",
    time: "10:42",
  },
]

export const depositMethods = [
  {
    name: "PromptPay",
    detail: "Instant top-up",
    fee: "0%",
    recommended: true,
  },
  {
    name: "Bank transfer",
    detail: "Manual confirmation",
    fee: "0%",
    recommended: false,
  },
  {
    name: "Credit card",
    detail: "Visa, Mastercard",
    fee: "2.9%",
    recommended: false,
  },
]

export const depositHistory = [
  { id: "DEP-2841", method: "PromptPay", amount: "2,000 THB", status: "Paid" },
  { id: "DEP-2818", method: "Bank transfer", amount: "5,000 THB", status: "Paid" },
  { id: "DEP-2793", method: "Credit card", amount: "1,000 THB", status: "Paid" },
]
