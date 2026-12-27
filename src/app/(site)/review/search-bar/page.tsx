"use client"

import { SearchBar } from "@/registry/healing/ui/search-bar"

import spec from "../../../../../scripts/review/search-bar.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/search-bar.json.
export default function SearchBarReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <div key={i} className="w-[393px]">
              <SearchBar
                platform={v.platform as "ios" | "android"}
                defaultValue={v.state === "placeholder" ? "" : "Value"}
                active={v.state === "focused"}
                onVoiceInput={() => {}}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
