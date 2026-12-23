/** Hàng hai thẻ rộng 696 và 400 trên khung 1120 như Figma; vùng nội dung hẹp hơn 896 thì xếp dọc. */
export function ChartRow({ children }: { children: React.ReactNode }) {
  return (
    <div className="@container">
      <div className="grid gap-xl tablet:gap-4xl @4xl:grid-cols-[minmax(0,1.74fr)_minmax(0,1fr)]">
        {children}
      </div>
    </div>
  )
}
