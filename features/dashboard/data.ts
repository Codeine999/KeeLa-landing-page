export const dashboardStats = [
  { label: "Resolved today", value: "1,284", change: "+18%", detail: "across all channels" },
  { label: "First response", value: "0.8s", change: "-34%", detail: "median response time" },
  { label: "Human handoff", value: "6.2%", change: "-1.8%", detail: "last 24 hours" },
  { label: "CSAT", value: "94%", change: "+4%", detail: "from quick ratings" },
]

export const channels = [
  { name: "LINE", volume: "684", status: "Healthy", color: "bg-[#22c55e]" },
  { name: "Messenger", volume: "391", status: "Healthy", color: "bg-[#22c55e]" },
  { name: "Web chat", volume: "209", status: "Review", color: "bg-[#f59e0b]" },
]

export const conversations = [
  {
    customer: "Narin S.",
    channel: "LINE",
    topic: "Delivery outside Bangkok",
    model: "GPT-4o",
    state: "Resolved",
    time: "28s ago",
  },
  {
    customer: "Maya Clinic",
    channel: "Web chat",
    topic: "Appointment policy",
    model: "Claude",
    state: "Handoff",
    time: "2m ago",
  },
  {
    customer: "Patcharee",
    channel: "Messenger",
    topic: "Subscription invoice",
    model: "Gemini",
    state: "Resolved",
    time: "6m ago",
  },
  {
    customer: "Harbor Support",
    channel: "LINE",
    topic: "Refund exception",
    model: "Claude",
    state: "Watching",
    time: "9m ago",
  },
]

export const knowledgeSources = [
  { label: "Product catalog", value: "1,840 docs", progress: "92%" },
  { label: "Policy and FAQ", value: "312 entries", progress: "88%" },
  { label: "Tone samples", value: "48 chats", progress: "74%" },
]
