"use client"

import { FormCase } from "../form-case"
import { CASES } from "./cases"

// Trang thử của tests/field-controls.spec.ts: ô bắt buộc còn trống. Bấm Send thì form phải báo lỗi, đưa focus tới phần người dùng
// điền được, không gửi gì đi.

export default function RequiredFieldControlsPage() {
  return (
    <div className="flex flex-col gap-3xl p-4xl">
      <h1 className="text-lg font-semibold">Ô bắt buộc còn trống</h1>
      {Object.entries(CASES).map(([name, control]) => (
        <FormCase key={name} name={name}>
          {control}
        </FormCase>
      ))}
    </div>
  )
}
