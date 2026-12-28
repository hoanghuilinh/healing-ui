import * as React from "react"

// Một hàng của trang cài đặt (Figma Settings page, Row): cột nhãn 280 (Text sm Semibold secondary, mô tả tertiary) và cột
// điều khiển (các mục cách 16), cách nhau 32; dưới 1024, hoặc khi cột điều khiển còn chưa tới 224, nhãn nằm trên điều khiển. Nhóm có tên bằng tiêu đề h3.
export function SettingsRow({ id, title, description, children }: { id: string; title: string; description: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-labelledby={`${id}-title`} className="flex flex-col gap-2xl desktop:flex-row desktop:flex-wrap desktop:gap-x-5xl print:break-inside-avoid">
      <div className="flex flex-col gap-xxs desktop:w-70 desktop:shrink-0">
        <h3 id={`${id}-title`} className="text-sm font-semibold text-secondary">
          {title}
        </h3>
        <p className="text-sm text-tertiary">{description}</p>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2xl desktop:max-w-160 desktop:basis-56">{children}</div>
    </div>
  )
}
