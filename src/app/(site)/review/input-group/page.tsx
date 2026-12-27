import CloneIcon from "@healing-icons/react/outline/clone"
import CreditCardIcon from "@healing-icons/react/outline/credit-card"
import EyeIcon from "@healing-icons/react/outline/eye"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/registry/healing/ui/input-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/healing/ui/select"

import spec from "../../../../../scripts/review/input-group.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/input-group.json.
// Mỗi type dựng như ví dụ trên trang docs; Figma tắt nhãn; rộng 320 (trailing-button 400).
function Dropdown({ value, label }: { value: string; label: string }) {
  return (
    <Select items={[{ value, label: value }]} defaultValue={value}>
      <SelectTrigger aria-label={label}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={value}>{value}</SelectItem>
      </SelectContent>
    </Select>
  )
}

function Sample({ type, filled }: { type: string; filled: boolean }) {
  const input = (
    <InputGroupInput
      aria-label="Input"
      placeholder="Placeholder"
      defaultValue={filled ? "Value" : undefined}
      type={type === "password" ? "password" : type === "search" ? "search" : "text"}
    />
  )
  switch (type) {
    case "password":
      return (
        <InputGroup>
          {input}
          <InputGroupAddon align="inline-end">
            <InputGroupButton icon={<EyeIcon />} accessibleLabel="Show password" aria-pressed={false} tooltip={false} />
          </InputGroupAddon>
        </InputGroup>
      )
    case "payment-input":
      return (
        <InputGroup>
          <InputGroupAddon>
            <CreditCardIcon />
          </InputGroupAddon>
          {input}
        </InputGroup>
      )
    case "phone-number":
      return (
        <InputGroup>
          <InputGroupAddon>
            <Dropdown value="VN" label="Country" />
          </InputGroupAddon>
          {input}
        </InputGroup>
      )
    case "leading-dropdown":
      return (
        <InputGroup>
          <InputGroupAddon>
            <Dropdown value="US" label="Country" />
          </InputGroupAddon>
          {input}
        </InputGroup>
      )
    case "leading-text":
      return (
        <InputGroup>
          <InputGroupAddon variant="segment">
            <InputGroupText>https://</InputGroupText>
          </InputGroupAddon>
          {input}
        </InputGroup>
      )
    case "trailing-button":
      return (
        <InputGroup>
          {input}
          <InputGroupButton variant="segment" iconLeading={<CloneIcon />}>
            Button
          </InputGroupButton>
        </InputGroup>
      )
    case "trailing-dropdown":
      return (
        <InputGroup>
          <InputGroupAddon>
            <InputGroupText>$</InputGroupText>
          </InputGroupAddon>
          {input}
          <InputGroupAddon align="inline-end">
            <Dropdown value="USD" label="Currency" />
          </InputGroupAddon>
        </InputGroup>
      )
    default:
      return (
        <InputGroup>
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
              <Sample type={v.type} filled={v.state === "filled"} />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
