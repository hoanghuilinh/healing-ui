"use client"

import * as React from "react"

import { KINDS } from "./kinds"

// Trang thử của tests/form-library.spec.ts: mỗi loại ô nối với một thư viện form thu nhỏ. Gửi khi còn trống thì người dùng phải được
// đưa vào đúng ô và nghe được câu lỗi; ô chỉ báo rời đi một lần, khi người dùng đã rời cả ô.

export default function FormLibraryPage() {
  const [disabled, setDisabled] = React.useState(false)
  return (
    <div className="flex flex-col gap-3xl p-4xl">
      <h1 className="text-lg font-semibold">Ô nhập trong thư viện form</h1>
      <label className="flex items-center gap-md text-sm">
        <input
          type="checkbox"
          checked={disabled}
          onChange={(event) => setDisabled(event.target.checked)}
        />
        Lock
      </label>
      {Object.entries(KINDS).map(([name, Kind]) => (
        <Kind key={name} name={name} disabled={disabled} />
      ))}
    </div>
  )
}
