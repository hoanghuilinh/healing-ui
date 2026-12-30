import CloneIcon from "@healing-icons/react/outline/clone"
import CreditCardIcon from "@healing-icons/react/outline/credit-card"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  type InputGroupSize,
} from "@/registry/healing/ui/input-group"
import { PasswordInput } from "@/registry/healing/ui/password-input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/healing/ui/select"

import spec from "../../../../../scripts/review/input-group.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/input-group.json.
// Mỗi type dựng như ví dụ trên trang docs; Figma tắt nhãn; rộng 320 (trailing-button 400).
function Dropdown({ value, label, size }: { value: string; label: string; size: InputGroupSize }) {
  return (
    <Select size={size} items={[{ value, label: value }]} defaultValue={value}>
      <SelectTrigger aria-label={label}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={value}>{value}</SelectItem>
      </SelectContent>
    </Select>
  )
}

function Sample({ type, size, filled }: { type: string; size: InputGroupSize; filled: boolean }) {
  const shared = { "aria-label": "Input", placeholder: "Placeholder", defaultValue: filled ? "Value" : undefined }
  const input = <InputGroupInput {...shared} type={type === "search" ? "search" : "text"} />
  switch (type) {
    case "password":
      return <PasswordInput size={size} {...shared} />
    case "payment-input":
      return (
        <InputGroup size={size}>
          <InputGroupAddon>
            <CreditCardIcon />
          </InputGroupAddon>
          {input}
        </InputGroup>
      )
    case "phone-number":
      return (
        <InputGroup size={size}>
          <InputGroupAddon>
            <Dropdown value="VN" label="Country" size={size} />
          </InputGroupAddon>
          {input}
        </InputGroup>
      )
    case "leading-dropdown":
      return (
        <InputGroup size={size}>
          <InputGroupAddon>
            <Dropdown value="US" label="Country" size={size} />
          </InputGroupAddon>
          {input}
        </InputGroup>
      )
    case "leading-text":
      return (
        <InputGroup size={size}>
          <InputGroupAddon variant="segment">
            <InputGroupText>https://</InputGroupText>
          </InputGroupAddon>
          {input}
        </InputGroup>
      )
    case "trailing-button":
      return (
        <InputGroup size={size}>
          {input}
          <InputGroupButton variant="segment" iconLeading={<CloneIcon />}>
            Button
          </InputGroupButton>
        </InputGroup>
      )
    case "trailing-dropdown":
      return (
        <InputGroup size={size}>
          <InputGroupAddon>
            <InputGroupText>$</InputGroupText>
          </InputGroupAddon>
          {input}
          <InputGroupAddon align="inline-end">
            <Dropdown value="USD" label="Currency" size={size} />
          </InputGroupAddon>
        </InputGroup>
      )
    default:
      return (
        <InputGroup size={size}>
          <InputGroupAddon>
            <MagnifierIcon />
          </InputGroupAddon>
          {input}
        </InputGroup>
      )
  }
}

export default function InputGroupReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <div key={i} className={v.type === "trailing-button" ? "w-100" : "w-80"}>
              <Sample type={v.type} size={v.size as InputGroupSize} filled={v.state === "filled"} />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
