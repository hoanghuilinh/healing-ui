import { SupportWidget } from "@/registry/healing/blocks/chat-02/components/support-widget"

export default function Page() {
  return (
    <div className="min-h-[720px]">
      {/* Trang của bạn. */}
      <div
        aria-hidden
        className="mx-auto flex max-w-240 flex-col gap-3xl px-2xl py-6xl *:rounded-xl *:bg-secondary tablet:px-4xl"
      >
        <div className="h-10 w-1/2" />
        <div className="h-20" />
        <div className="h-60" />
        <div className="h-40" />
      </div>
      <SupportWidget defaultOpen />
    </div>
  )
}
