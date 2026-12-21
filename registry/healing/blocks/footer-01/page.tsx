import { SiteFooter } from "@/registry/healing/blocks/footer-01/components/site-footer"

// Chân trang website (Figma Footer type large-01): 6 cột liên kết, logo, bản quyền; hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <SiteFooter />
      <SiteFooter theme="brand" navLabel="Footer, brand" />
    </div>
  )
}
