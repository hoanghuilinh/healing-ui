"use client"

import * as React from "react"
import Link from "next/link"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"

import { AssistantCard } from "@/components/home/AssistantCard"
import {
  BookingCard,
  MembersCard,
  PlanCard,
  RevenueCard,
  UploadCard,
  UptimeCard,
} from "@/components/home/SampleCards"
import { BRANDS, BRAND_SOLID } from "@/lib/theme-code"
import { LabelsProvider } from "@/registry/healing/lib/labels"
import { LABELS_VI } from "@/registry/healing/lib/labels-vi"
import { buttonVariants } from "@/registry/healing/ui/button-variants"
import {
  ColorSwatchGroup,
  ColorSwatchGroupItem,
} from "@/registry/healing/ui/color-swatch-group"

type Brand = keyof typeof BRANDS

// Component thật trên trang chủ, bấm và gõ được. Chỉ dùng component không mở lớp nổi: lớp nổi vẽ ở cuối trang, ngoài khung đổi màu.
export function Showcase() {
  const [brand, setBrand] = React.useState<Brand>("blue")

  return (
    <section aria-labelledby="showcase" className="flex flex-col gap-3xl">
      <div className="flex flex-wrap items-end justify-between gap-x-5xl gap-y-xl">
        <div className="flex flex-col gap-sm">
          <h2
            id="showcase"
            className="text-display-xs font-semibold text-balance tablet:text-display-sm"
          >
            Component thật, bấm thử được
          </h2>
          <p className="text-md text-tertiary">
            Mọi thứ trong khung chạy ngay tại đây. Chọn một màu thương hiệu, cả
            khung đổi theo.
          </p>
        </div>
        <ColorSwatchGroup
          size="md"
          aria-label="Màu thương hiệu"
          value={brand}
          onValueChange={(value) => setBrand(value as Brand)}
        >
          {Object.entries(BRANDS).map(([value, name]) => (
            <ColorSwatchGroupItem
              key={value}
              value={value}
              name={name}
              color={BRAND_SOLID[value as Brand]}
            />
          ))}
        </ColorSwatchGroup>
      </div>
      <LabelsProvider locale="vi-VN" labels={LABELS_VI}>
        {/*
          Điện thoại chỉ giữ ba thẻ, các thẻ khác có từ máy tính bảng. Mỗi cột một thẻ giãn được để đáy ba cột bằng nhau.
          Activity: React gắn sự kiện từng thẻ một, không khoá cả trang trong một nhịp dài.
        */}
        <div
          data-brand={brand}
          className="grid gap-xl rounded-3xl border border-secondary bg-secondary p-md text-primary tablet:grid-cols-2 tablet:p-xl desktop:grid-cols-3 desktop:gap-3xl desktop:p-3xl"
        >
          <div className="flex min-w-0 flex-col gap-xl desktop:gap-3xl">
            <React.Activity>
              <RevenueCard />
            </React.Activity>
            <React.Activity>
              <UploadCard className="flex-1 max-tablet:hidden" />
            </React.Activity>
          </div>
          <div className="flex min-w-0 flex-col gap-xl desktop:gap-3xl">
            <React.Activity>
              <AssistantCard className="flex-1" />
            </React.Activity>
            <React.Activity>
              <BookingCard className="max-tablet:hidden" />
            </React.Activity>
          </div>
          <div className="grid min-w-0 gap-xl tablet:col-span-2 tablet:grid-cols-2 desktop:col-span-1 desktop:flex desktop:flex-col desktop:gap-3xl">
            <React.Activity>
              <PlanCard />
            </React.Activity>
            <div className="flex min-w-0 flex-1 flex-col gap-xl max-tablet:hidden desktop:gap-3xl">
              <React.Activity>
                <MembersCard />
              </React.Activity>
              <React.Activity>
                <UptimeCard className="flex-1" />
              </React.Activity>
            </div>
          </div>
        </div>
      </LabelsProvider>
      <Link
        href={brand === "blue" ? "/create" : `/create?brand=${brand}`}
        className={buttonVariants({
          hierarchy: "tertiary-brand",
          className: "-ms-(--button-padding-x-md) self-start",
        })}
      >
        <span className="px-xxs">Chỉnh cả bo góc, phông chữ</span>
        <ArrowRightIcon
          data-slot="button-icon"
          aria-hidden
          className="rtl:-scale-x-100"
        />
      </Link>
    </section>
  )
}
