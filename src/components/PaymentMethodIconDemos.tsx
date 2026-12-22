"use client"

import { ChoiceCard } from "@/registry/healing/ui/choice-card"
import { PaymentMethodIcon } from "@/registry/healing/ui/payment-method-icon"
import { RadioGroup, RadioGroupItem } from "@/registry/healing/ui/radio-group"

function SampleLogo() {
  return (
    <svg viewBox="0 0 28 16" aria-hidden className="text-(--color-green-700)">
      <circle cx="10" cy="8" r="7" fill="currentColor" />
      <circle cx="18" cy="8" r="7" fill="currentColor" opacity="0.5" />
    </svg>
  )
}

export function PaymentMethodIconDemo() {
  return (
    <div className="flex flex-wrap items-center gap-xl">
      <PaymentMethodIcon aria-label="Card" />
      <PaymentMethodIcon size="md" aria-label="Card" />
      <PaymentMethodIcon method="card-dark" aria-label="Black card" />
      <PaymentMethodIcon method="card-dark" size="md" aria-label="Black card" />
    </div>
  )
}

export function PaymentMethodIconCustomDemo() {
  return (
    <div className="flex flex-wrap items-center gap-xl">
      <PaymentMethodIcon aria-label="Sample wallet">
        <SampleLogo />
      </PaymentMethodIcon>
      <PaymentMethodIcon size="md" aria-label="Sample wallet">
        <SampleLogo />
      </PaymentMethodIcon>
    </div>
  )
}

export function PaymentMethodIconChoiceDemo() {
  return (
    <RadioGroup aria-label="Payment method" defaultValue="card" className="w-full max-w-100">
      <ChoiceCard
        control={<RadioGroupItem value="card" />}
        controlPosition="end"
        icon={<PaymentMethodIcon size="md" />}
        title="Card ending in 1234"
        description="Expires 06/2028"
      />
      <ChoiceCard
        control={<RadioGroupItem value="wallet" />}
        controlPosition="end"
        icon={
          <PaymentMethodIcon size="md">
            <SampleLogo />
          </PaymentMethodIcon>
        }
        title="Sample wallet"
        description="Pay from your balance."
      />
    </RadioGroup>
  )
}
