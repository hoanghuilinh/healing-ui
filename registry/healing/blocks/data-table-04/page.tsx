import { FilesTable } from "@/registry/healing/blocks/data-table-04/components/files-table"
import { Toaster } from "@/registry/healing/ui/toast"

export default function Page() {
  return (
    <div className="min-h-[720px] bg-primary px-2xl py-5xl tablet:px-3xl">
      <div className="mx-auto max-w-304">
        <FilesTable />
      </div>
      {/* Ứng dụng đã đặt Toaster ở layout gốc thì bỏ dòng này. */}
      <Toaster />
    </div>
  )
}
