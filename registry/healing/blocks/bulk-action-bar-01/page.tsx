import { BulkActionBar } from "@/registry/healing/blocks/bulk-action-bar-01/components/bulk-action-bar"

// Bảng tệp chọn nhiều dòng và thanh hành động hàng loạt (Figma Bulk action bar).
export default function Page() {
  return (
    <div className="min-h-[640px] bg-primary px-2xl py-5xl tablet:px-3xl">
      <BulkActionBar />
    </div>
  )
}
