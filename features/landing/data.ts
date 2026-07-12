import type { StaticImageData } from "next/image"
import type { LucideIcon } from "lucide-react"
import {
  BarChart3,
  Check,
  CircleUserRound,
  Clock3,
  Database,
  Globe2,
  MessageCircle,
  Network,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react"

import ClaudeLogo from "@/assets/claude.png"
import GeminiLogo from "@/assets/gemini.png"
import GptLogo from "@/assets/gpt.png"

export const services: Array<{
  icon: LucideIcon
  title: string
  description: string
}> = [
  {
    icon: Clock3,
    title: "24/7 automated support",
    description:
      "ตอบลูกค้าได้ตลอด 24 ชั่วโมง ไม่ว่าจะเป็นกลางคืน วันหยุด หรือช่วงที่ทีมงานไม่ว่าง ระบบยังช่วยตอบคำถามให้ลูกค้าได้ทันทีเพื่อให้ไม่พลาดลูกค้าคนสำคัญ",
  },
  {
    icon: Network,
    title: "รวมทุกช่องทางไว้ในที่เดียว",
    description:
      "เชื่อมต่อ LINE, Facebook Messenger และแชทบนเว็บไซต์ ให้ผู้ช่วย AI ดูแลบทสนทนาและสามารถตอบลูกค้าผ่านระบบของเราโดยที่แอดมินไม่ต้องสลับหลายแอพพลิเคชั่น",
  },
  {
    icon: Database,
    title: "Custom knowledge training",
    description:
      "สอน AI ด้วยข้อมูลธุรกิจของคุณ ไม่ว่าจะเป็นสินค้า ราคา ขั้นตอนบริการ เงื่อนไข หรือคำถามที่พบบ่อย AI ตอบในรูปแบบที่ตรงกับธุรกิจของคุณ",
  },
  {
    icon: CircleUserRound,
    title: "ส่งต่อทีมงานเมื่อจำเป็น",
    description:
      "เมื่อบทสนทนาต้องใช้คนดูแล ระบบจะส่งต่อให้แอดมินพร้อมประวัติแชทครบถ้วน ไม่ต้องเริ่มถามลูกค้าใหม่",
  },
  {
    icon: Globe2,
    title: "AI MULTI-TASK AGENT",
    description:
      "ให้ AI ช่วยดูแลลูกค้าตั้งแต่การพูดคุย สมัครสมาชิก ตรวจสอบข้อมูล ไปจนถึงเช็กสถานะต่าง ๆ แบบอัตโนมัติ เหมือนมี Agent คอยช่วยงานหลังบ้านตลอดเวลา",
  },
  {
    icon: BarChart3,
    title: "วิเคราะห์บทสนทนาลูกค้า",
    description:
      "ดูได้ว่าลูกค้าถามเรื่องอะไรบ่อย จุดไหนที่ AI ยังต้องฝึกเพิ่ม และข้อมูลไหนที่ควรปรับปรุงเพื่อให้ตอบได้แม่นยำขึ้น",
  },
]

export const models: Array<{
  color: string
  label: string
  logo: StaticImageData
  logoClassName: string
  brand: string
  name: string
  maker: string
  description: string
  tiers: string[]
}> = [
  {
    color: "#10A37F",
    label: "Speed",
    logo: GptLogo,
    logoClassName: "size-10",
    brand: "GPT 5.6",
    name: "ChatGPT",
    maker: "OpenAI",
    description:
      "เหมาะกับบทสนทนาที่ต้องการความเป็นธรรมชาติ ตอบได้รวดเร็วและรองรับคำถามทั่วไปได้หลากหลาย",
    tiers: ["GPT-o3", "GPT-5.3", "GPT-5.4", "GPT-5.5", "GPT-5.6"],
  },
  {
    color: "#CC785C",
    label: "Nuance",
    logo: ClaudeLogo,
    logoClassName: "size-10",
    brand: "Opus 4.8",
    name: "Claude",
    maker: "Anthropic",
    description:
      "เหมาะกับคำตอบที่ต้องการใช้ความละเอียดการวิเคราะห์บริบท และการปฎิบัติตามข้อกำหนดของธุรกิจอย่างเป็นขั้นตอน",
    tiers: ["Opus 4.8", "Sonnet 5", "Haiku 4.5", "Fable 5"],
  },
  {
    color: "#4285F4",
    label: "Reach",
    logo: GeminiLogo,
    logoClassName: "size-10",
    brand: "Gemini",
    name: "Gemini",
    maker: "Google",
    description:
      "เหมาะกับการตอบแชททั่วไปด้วยต้นทุนต่อ token ที่ประหยัดมีความเข้าใจบริบทของคำถามคุ้มค่าสุดในตอนนี้",
    tiers: ["Gemini Pro", "Gemini Ultra", "Gemini Flash", "Gemini Flash Lite"],
  },
]

export const reasons = [
  {
    title: "Launch in days, not months",
    description: "We handle setup, training, and integration. You are live within a week.",
  },
  {
    title: "Costs less than one hire",
    description: "A fraction of the cost of recruiting and training a support agent.",
  },
  {
    title: "Never misses a message",
    description: "No sick days, no missed shifts, no queue piling up overnight.",
  },
  {
    title: "Learns your business",
    description: "Trained specifically on your FAQs, policies, and tone of voice.",
  },
  {
    title: "You stay in control",
    description: "Review conversations, tune answers, and set handoff rules anytime.",
  },
]

export const stack = [
  "Rate limiting",
  "Spam detection",
  "Token guard",
  "Encrypted at rest",
  "Data isolation",
  "TLS encryption",
]

export const flow = [
  {
    icon: MessageCircle,
    title: "Message comes in",
    description: "ผู้ใช้แต่ละคนส่งข้อความได้ตามเพดานที่คุณตั้งไว้ ใครยิงรัวเกินโควตา ระบบหยุดให้ทันที",
  },
  {
    icon: Sparkles,
    title: "AI + knowledge base",
    description: "ตรวจจับข้อความซ้ำ ข้อความก่อกวน และบอทปลอม แล้วคัดออกตั้งแต่ประตูแรก",
  },
  {
    icon: ShieldCheck,
    title: "Reply delivered",
    description: "request ที่ผิดปกติหรือเกินเพดาน จะไม่ถูกส่งต่อไปยังโมเดล — ไม่เรียก ไม่เผาโทเคน",
  },
]

export const plans = [
  {
    name: "Starter",
    description: "For a single channel and a straightforward FAQ set.",
    price: "15,000",
    cadence: "/ one-time",
    cta: "Choose Starter",
    highlighted: false,
    features: [
      "1 channel - LINE, Messenger, or web",
      "Up to 50 trained FAQ entries",
      "Single AI model of your choice",
      "Basic conversation logs",
      "Email support during setup",
    ],
  },
  {
    name: "High",
    description: "For businesses running support across multiple channels.",
    price: "30,000",
    cadence: "/ one-time",
    cta: "Choose High",
    highlighted: true,
    features: [
      "Up to 3 channels connected",
      "Unlimited trained knowledge entries",
      "GPT-4o, Claude, or Gemini per branch",
      "Human handoff routing",
      "Full analytics dashboard",
      "Priority setup support",
    ],
  },
  {
    name: "Subscription",
    description: "Ongoing hosting, updates, and tuning after launch.",
    price: "2,000",
    cadence: "/ per month",
    cta: "Choose Subscription",
    highlighted: false,
    features: [
      "Hosting and uptime monitoring",
      "Monthly knowledge base updates",
      "Usage and analytics reports",
      "Ongoing model tuning",
      "Email support",
    ],
  },
]

export const testimonials = [
  {
    quote:
      "We used to lose messages overnight. Now every customer gets an answer within seconds, even at 2am.",
    name: "Nutcha P.",
    role: "Owner, Bloom & Rain Spa",
    initials: "NP",
  },
  {
    quote:
      "Setup took four days from our first call. Our team barely had to touch it after that.",
    name: "Kris T.",
    role: "Operations Lead, Siam Eats Delivery",
    initials: "KT",
  },
  {
    quote:
      "Switching between GPT-4o and Claude per branch let us tune tone for each location without extra work.",
    name: "Aom W.",
    role: "Founder, Loomwear Studio",
    initials: "AW",
  },
  {
    quote:
      "The handoff to our staff is seamless. The AI knows exactly when to stop and pass a conversation along.",
    name: "Ben S.",
    role: "Support Manager, Harbor Clinic",
    initials: "BS",
  },
]

export const checkIcon = Check
export const sendIcon = Send
