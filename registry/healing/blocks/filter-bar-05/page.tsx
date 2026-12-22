import { OrderToolbar } from "@/registry/healing/blocks/filter-bar-05/components/order-toolbar"

export default function Page() {
  return (
    <div className="min-h-[640px] bg-primary px-2xl py-5xl tablet:px-3xl">
      <div className="mx-auto max-w-304">
        <OrderToolbar />
      </div>
    </div>
  )
}
