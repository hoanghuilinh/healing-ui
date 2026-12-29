"use client"

import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { Link } from "@/registry/healing/ui/link"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"

// Block contact-20 (Figma Contact section 1438:267698, type vector-map-03): phần đầu căn giữa có Badge, bản đồ chấm thế giới có
// ghim văn phòng, ba kênh liên hệ chữ giữa.
// Đệm trên dưới 96 (mobile 64), khung 1280 lề 20 (mobile 16). Badge lg outline-pill brand cách tiêu đề 16, tiêu đề Display md,
// mô tả Text xl (mobile lg) cách 20 (mobile 16); các khối cách 64 (mobile 48).
// Bản đồ (.Vector map) 1024x488 giữa khung, chỉ hiện từ desktop; hẹp hơn thì thay bằng danh sách văn phòng: tên Text md Semibold, địa chỉ
// Text md cách 2, chữ giữa, các mục cách 20 (tablet 3 cột, cách 32). Lưới chấm 184 x 87, bước 5,578 x 5,572, chấm bán kính 1,86 màu
// border-primary; dữ liệu nén theo hàng (mỗi đoạn 4 ký tự base36: cột đầu, số chấm) từ SVG 1,47MB của Figma.
// Ghim (.Map location marker) 40x40: ba vòng fg-brand-secondary (ngoài 48 mờ 10%, giữa 28 mờ 20%, tâm 8); là nút có nhãn, mở Popover
// tên văn phòng và địa chỉ khi rê chuột, bấm hoặc chạm (Figma vẽ Tooltip stroke có cờ quốc gia: Tooltip không mở được bằng chạm, code bỏ cờ).
// Kênh (.Contact text text-only-center-aligned): tên Text lg Semibold, mô tả Text md cách 4, link md cách 20 (mobile 16); 3 cột
// cách 32, mobile xếp dọc cách 40. Figma chỉ có theme default.

const DOTS =
  "1v0a 1c0b1u0d 180d1n0j2705 15031a091l0q330438023b033r02 15051b071k0p2r04350139013r04 100516041b051j011l0n2m052s023s033w02 0w03100617021a061h0q2n012p022s01 0t05140219051h0r2o022r033v03 0s050y021103150117011i0q2p013b053s0a4e02 0u07120316081o0k39043p0d4d054j02 0r03120216021p0i38033o0d 0r0a1202150319061p0i37033g013l0o4f02 0q0b1301150218081p0h37023f0v4e06 0a030u071502180b1q0h2t0337033e1b4y02 080b0m070v0815011e061q0g2q083b023e1f4u03 060x140116031a031g041r0e2p0b3301350137073f1l 07161e021h051q0b2o0d331z 06161g071q0a250127022n0e3222 05171e061l011r0625052n052u05311y5103 030209101a031h041r0626032l062s275201 06121e011i031s052k072s27 06101e041s042j072s24 06101e051k011u022j082s012v1s4p034u01 08050k0n1e082f012k062t1n4o03 0a030l0o1f082e032n032s1n4n04 08020m0p1f082f012l022o012r1n4n03 06020m0q1e0a2d012f022l012p1q4g014n03 04020n010p0n1e0c2c022f032j1y4n01 00030q0z2c012e032i1z4n01 0q0w1o032h1y4g01 0r0i1b0a1n042f204g01 0r0k1c091m012g0g2x0231053816 0r0j1b011d0a2g072o082z0636184g02 0r0j1b031f031k012d082m022p06310437164f03 0r0m1e042c062l012n022r042x02320338124f01 0r0q2c062l012o022r022v0c380x460148014f01 0s0o2c052n022r022u0c380w47034e02 0s0o2e012h052s012v1c48024d03 0t0m2e092z1648014a05 0u0k2d0b2r022y184903 0v010x0g2c0e2r1f4a01 0v010x0917021b022c0t3610 0w010y071c012a0o2z07370z 0x010z061c012a0o2z08390w 1005290q300a3f0p4501 100519011c03280s310a3g0a3r0b 110518021f011h02290r31093h073r073z02 12071e011j02290r32073h063s064501 1407280t33043i033s013u054501 1705280u33023i033u064502 1a021f04290u36013i033u013w044503 1b011f082a0x3j023u013x0144014701 1c0c2a0w3j013l013u024603 1e0d2c052k0m3l013t013v02430145014701 1e0e2k0l3t023w014103 1e0e2l0j3u023z0545024801 17011d0h2l0i3v023z05450148014a02 1c0k2l0h3v034003440248014b014d03 1c0n2m0f3w024401460148024b074k01 1d0n2n0e3y024e054k014m01 1e0m2n0e3z0547024d064n02 1e0l2o0d440146014i024p01 1f0j2o0e35014a044g01 1f0j2n0f350148014a034f034s01 1g0i2n0e330346084f034s01 1i0g2n0d3303460c4x01 1i0f2n0c3303430g4r01 1i0f2o0b3302420i4s01 1i0c2o0b3302410k 1i0b2o0a410l 1h0c2p09420k 1h0c2p08420k 1h0a2q06430j 1h0a2q0342054c09 1h071p0143024d074v01 1g094f054w01 1g084f044w02 1g064w01 1g054h024u02 1g054i014t02 1f054s02 1f064s01 1f05 1f04 1f041n02 1g04 1h04"
const STEP_X = 5.5781
const STEP_Y = 5.5721

function WorldDots() {
  const circles = React.useMemo(() => {
    const out: React.ReactNode[] = []
    DOTS.split(" ").forEach((row, j) => {
      for (let k = 0; k < row.length; k += 4) {
        const start = parseInt(row.slice(k, k + 2), 36)
        const count = parseInt(row.slice(k + 2, k + 4), 36)
        for (let i = start; i < start + count; i++) {
          out.push(
            <circle
              key={`${i}-${j}`}
              cx={1.9 + i * STEP_X}
              cy={2.9 + j * STEP_Y}
              r={1.86}
            />
          )
        }
      }
    })
    return out
  }, [])
  return (
    <svg
      viewBox="0 0 1025 488"
      aria-hidden="true"
      className="absolute inset-0 size-full fill-(--color-border-primary)"
    >
      {circles}
    </svg>
  )
}

type Office = { city: string; address: string; x: number; y: number }

// x, y: tâm ghim theo pixel trên khung 1024x488 (lấy từ vị trí ghim trong Figma); vẽ theo phần trăm nên khung hẹp hơn vẫn đúng chỗ.
const OFFICES: Office[] = [
  {
    city: "Melbourne, AUS",
    address: "100 Smith Street, Collingwood VIC 3066 AU",
    x: 905,
    y: 426,
  },
  {
    city: "Auckland, NZ",
    address: "100 Queen Street, Auckland 1010 NZ",
    x: 978,
    y: 444,
  },
  {
    city: "Vancouver, CA",
    address: "100 Granville Street, Vancouver BC V6C 1T2 CA",
    x: 150,
    y: 177,
  },
  {
    city: "San Francisco, USA",
    address: "100 Market Street, San Francisco, CA 94105 USA",
    x: 178,
    y: 224,
  },
  {
    city: "London, UK",
    address: "100 Oxford Street, London W1D 1LL UK",
    x: 541,
    y: 117,
  },
  {
    city: "Stockholm, SE",
    address: "Drottninggatan 100, 111 60 Stockholm SE",
    x: 601,
    y: 93,
  },
  {
    city: "Madrid, ES",
    address: "Calle Gran Vía 100, 28013 Madrid ES",
    x: 533,
    y: 196,
  },
  {
    city: "Mumbai, IN",
    address: "100 Marine Drive, Mumbai 400020 IN",
    x: 698,
    y: 244,
  },
  {
    city: "Tokyo, JP",
    address: "100 Chuo-dori, Chuo City, Tokyo 104-0061 JP",
    x: 863,
    y: 219,
  },
]

type Channel = {
  title: string
  description: string
  action: string
  href: string
}

const CHANNELS: Channel[] = [
  {
    title: "Support",
    description: "Our friendly team is here to help.",
    action: "support@company.com",
    href: "mailto:support@company.com",
  },
  {
    title: "Sales",
    description: "Questions or queries? Get in touch!",
    action: "sales@company.com",
    href: "mailto:sales@company.com",
  },
  {
    title: "Phone",
    description: "Mon-Fri from 8am to 5pm.",
    action: "+1 (555) 000-0000",
    href: "tel:+15550000000",
  },
]

type ContactWorldMapProps = Omit<React.ComponentProps<"section">, "title"> & {
  badge?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  offices?: Office[]
  channels?: Channel[]
}

export function ContactWorldMap({
  badge = "Stores",
  title = "Our locations",
  description = "Say hello to our friendly team at one of these locations.",
  offices = OFFICES,
  channels = CHANNELS,
  className,
  ...props
}: ContactWorldMapProps) {
  return (
    <section
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl print:block print:space-y-7xl">
        <div className="mx-auto flex max-w-[768px] flex-col items-center gap-2xl text-center tablet:gap-3xl">
          <div className="flex flex-col items-center gap-2xl">
            <Badge type="outline-pill" size="lg" color="brand">
              {badge}
            </Badge>
            <h2 className="text-display-md font-semibold text-primary">
              {title}
            </h2>
          </div>
          <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
        </div>
        <ContactWorldMapBody offices={offices} channels={channels} />
      </div>
    </section>
  )
}

/**
 * Bản đồ chấm có ghim văn phòng (từ desktop; hẹp hơn thì ghim đè lên nhau nên viết thẳng địa chỉ thành danh sách) và ba kênh liên hệ chữ
 * giữa (.Contact text text-only-center-aligned).
 */
export function ContactWorldMapBody({
  offices = OFFICES,
  channels = CHANNELS,
}: {
  offices?: Office[]
  channels?: Channel[]
}) {
  return (
    <>
      {/* Bản đồ không lật ở trang viết từ phải sang trái: ghim đặt theo tọa độ tính từ mép trái. */}
      <div
        dir="ltr"
        role="group"
        aria-label="Office locations"
        className="relative mx-auto hidden aspect-[1024/488] w-full max-w-[1024px] desktop:block"
      >
        <WorldDots />
        {offices.map((office) => (
          <Popover key={office.city}>
            <PopoverTrigger
              openOnHover
              render={
                <button
                  type="button"
                  aria-label={office.city}
                  style={{ left: `${(office.x / 1024) * 100}%`, top: `${(office.y / 488) * 100}%` }}
                  className="group/pin absolute -mt-5 -ml-5 flex size-10 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:shadow-focus-ring"
                />
              }
            >
              <span
                aria-hidden
                className="absolute size-12 rounded-full bg-fg-brand-secondary/10 transition-transform group-hover/pin:scale-110"
              />
              <span
                aria-hidden
                className="absolute size-7 rounded-full bg-fg-brand-secondary/20"
              />
              <span
                aria-hidden
                className="relative size-2 rounded-full bg-fg-brand-secondary"
              />
            </PopoverTrigger>
            <PopoverContent side="top" className="gap-xxs text-xs">
              <PopoverTitle className="text-xs">{office.city}</PopoverTitle>
              <PopoverDescription className="text-xs font-medium">
                {office.address}
              </PopoverDescription>
            </PopoverContent>
          </Popover>
        ))}
      </div>
      <ul
        aria-label="Office locations"
        className="grid gap-3xl tablet:grid-cols-3 tablet:gap-5xl desktop:hidden"
      >
        {offices.map((office) => (
          <li
            key={office.city}
            className="flex flex-col gap-xxs text-center text-md"
          >
            <span className="font-semibold text-primary">{office.city}</span>
            <span className="text-balance text-tertiary">{office.address}</span>
          </li>
        ))}
      </ul>
      <ul className="grid gap-6xl tablet:grid-cols-3 tablet:gap-5xl">
        {channels.map((channel) => (
          <li
            key={channel.title}
            className="flex flex-col items-center gap-2xl text-center tablet:gap-3xl print:break-inside-avoid"
          >
            <div className="flex flex-col gap-xs">
              <h3 className="text-lg font-semibold text-primary">
                {channel.title}
              </h3>
              <p className="text-md text-tertiary">{channel.description}</p>
            </div>
            <Link size="md" hierarchy="color" href={channel.href}>
              {channel.action}
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
