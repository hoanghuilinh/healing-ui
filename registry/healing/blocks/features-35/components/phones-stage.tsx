import { IphoneMockup } from "./iphone-mockup"
import { MockupDashboard } from "./mockup-dashboard"

// Hai iPhone so le (Figma Features section tabs-mockup-09): desktop khung 720 x 560 cắt, iPhone 314 ở (0, 64) và (262, 0),
// khung tràn phải cột hình (section cắt phần thừa). Mobile: khung 416 cắt, một iPhone 284 căn giữa. Chỉ là hình minh hoạ.

export function PhonesStage() {
  return (
    <div className="relative flex h-[416px] justify-center overflow-hidden pt-px desktop:block desktop:h-[560px] desktop:w-[720px] desktop:pt-0">
      <IphoneMockup className="hidden desktop:absolute desktop:top-[64px] desktop:left-0 desktop:block">
        <MockupDashboard />
      </IphoneMockup>
      <IphoneMockup className="shrink-0 desktop:absolute desktop:top-0 desktop:left-[262px]">
        <MockupDashboard />
      </IphoneMockup>
    </div>
  )
}
