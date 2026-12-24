import { InvoicesTable } from "@/registry/healing/blocks/data-table-02/components/invoices-table"
import { Toaster } from "@/registry/healing/ui/toast"

export default function Page() {
  return (
    <div className="min-h-[720px] bg-primary px-2xl py-5xl tablet:px-3xl">
      <div className="mx-auto max-w-304">
        <InvoicesTable />
      </div>
      {/* Ứng dụng đã đặt Toaster ở layout gốc thì bỏ dòng này. */}
      <Toaster />
    </div>
  )
}
