import { FeaturedCard } from "@/registry/healing/blocks/sidebar-card-01/components/featured-card"
import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Mã QR của APP_URL. Đổi địa chỉ thì tạo mã mới (công cụ nào xuất SVG cũng được) rồi thay cả SIZE, số ô mỗi cạnh, và MODULES, các đoạn
// ô đen vẽ bằng nét dày 1.
const APP_URL = "https://example.com/app"
const SIZE = 25
const MODULES =
  "M0 0.5h7m2 0h1m1 0h3m2 0h1m1 0h7M0 1.5h1m5 0h1m5 0h5m1 0h1m5 0h1M0 2.5h1m1 0h3m1 0h1m1 0h1m2 0h1m2 0h1m3 0h1m1 0h3m1 0h1M0 3.5h1m1 0h3m1 0h1m1 0h1m3 0h4m2 0h1m1 0h3m1 0h1M0 4.5h1m1 0h3m1 0h1m1 0h2m2 0h2m2 0h1m1 0h1m1 0h3m1 0h1M0 5.5h1m5 0h1m1 0h5m1 0h2m2 0h1m5 0h1M0 6.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M8 7.5h1m1 0h2m2 0h1m1 0h1M0 8.5h1m1 0h5m2 0h1m1 0h3m4 0h5M0 9.5h1m1 0h1m1 0h1m3 0h3m1 0h2m3 0h1m1 0h1m3 0h1M0 10.5h2m1 0h2m1 0h1m1 0h2m2 0h5m2 0h1m1 0h1m1 0h2M0 11.5h1m1 0h3m2 0h1m2 0h1m1 0h1m1 0h3m1 0h2m4 0h1M0 12.5h1m5 0h2m2 0h2m1 0h3m1 0h2m1 0h1m1 0h3M0 13.5h1m1 0h1m1 0h2m2 0h1m3 0h1m3 0h1m2 0h1m1 0h1m1 0h1M0 14.5h1m1 0h9m4 0h1m2 0h4m1 0h2M0 15.5h1m1 0h1m1 0h1m4 0h2m1 0h1m1 0h7m3 0h1M0 16.5h1m1 0h1m2 0h2m1 0h2m2 0h3m1 0h5m1 0h1M8 17.5h1m1 0h1m3 0h3m3 0h2M0 18.5h7m3 0h3m3 0h1m1 0h1m1 0h1m1 0h3M0 19.5h1m5 0h1m1 0h2m1 0h1m4 0h1m3 0h2m1 0h1M0 20.5h1m1 0h3m1 0h1m1 0h1m2 0h10m1 0h3M0 21.5h1m1 0h3m1 0h1m1 0h3m1 0h1m1 0h2m1 0h2m1 0h5M0 22.5h1m1 0h3m1 0h1m1 0h1m1 0h1m1 0h1m2 0h1m5 0h2m1 0h1M0 23.5h1m5 0h1m3 0h1m1 0h1m3 0h2m1 0h3m2 0h1M0 24.5h7m1 0h1m1 0h1m1 0h1m4 0h8"

const CORNERS = [
  "start-0 top-0 rounded-ss-xs border-s-2 border-t-2",
  "end-0 top-0 rounded-se-xs border-e-2 border-t-2",
  "start-0 bottom-0 rounded-es-xs border-s-2 border-b-2",
  "end-0 bottom-0 rounded-ee-xs border-e-2 border-b-2",
]

// Figma .Nav featured card type=qr-code. Mã đen trên nền trắng ở mọi giao diện và chừa mép trắng 4 ô, nhờ vậy máy nào cũng quét được.
// Đang cầm điện thoại thì không tự quét màn của mình được: nút dưới mở cùng địa chỉ.
export function QrCodeCard() {
  return (
    <FeaturedCard
      outline
      title="Get the mobile app"
      description="Scan the code with your phone’s camera."
    >
      <div className="relative flex justify-center">
        <div className="relative p-md">
          {CORNERS.map((corner) => (
            <span
              key={corner}
              aria-hidden
              className={cn("absolute size-3 border-brand-alt", corner)}
            />
          ))}
          <svg
            role="img"
            aria-label={`QR code for ${APP_URL}`}
            viewBox={`-4 -4 ${SIZE + 8} ${SIZE + 8}`}
            fill="none"
            shapeRendering="crispEdges"
            className="size-24 bg-(--color-white) text-black forced-color-adjust-none"
          >
            <path d={MODULES} stroke="currentColor" />
          </svg>
        </div>
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-1/2 h-1/2 border-t-2 border-brand bg-brand-solid/10 [mask-image:radial-gradient(52%_100%_at_50%_0,black,transparent_95%)] forced-colors:hidden"
        />
      </div>
      <Button
        size="sm"
        hierarchy="secondary"
        render={<a href={APP_URL} target="_blank" rel="noreferrer" />}
        className="w-full"
      >
        Open the download page
      </Button>
    </FeaturedCard>
  )
}
