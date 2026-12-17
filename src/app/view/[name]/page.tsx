import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { BLOCKS } from "@/lib/blocks"
import EmailVerification01 from "@/registry/healing/blocks/email-verification-01/page"
import ForgotPassword01 from "@/registry/healing/blocks/forgot-password-01/page"
import LogIn01 from "@/registry/healing/blocks/log-in-01/page"
import SignUp01 from "@/registry/healing/blocks/sign-up-01/page"

// Trang xem riêng một block (không có thanh trên của site): iframe trong /blocks và nút "Mở tab mới".
const BLOCK_PAGES: Record<string, React.ComponentType> = {
  "log-in-01": LogIn01,
  "sign-up-01": SignUp01,
  "forgot-password-01": ForgotPassword01,
  "email-verification-01": EmailVerification01,
}

export const dynamicParams = false

export function generateStaticParams() {
  return BLOCKS.map((b) => ({ name: b.name }))
}

export async function generateMetadata({ params }: PageProps<"/view/[name]">): Promise<Metadata> {
  const { name } = await params
  const block = BLOCKS.find((b) => b.name === name)
  return { title: block?.title ?? name, robots: { index: false } }
}

export default async function BlockViewPage({ params }: PageProps<"/view/[name]">) {
  const { name } = await params
  const Block = BLOCK_PAGES[name]
  if (!Block) notFound()
  return <Block />
}
