"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  type DrawerContentProps,
  type DrawerProps,
} from "@/registry/healing/ui/drawer"
import { Input } from "@/registry/healing/ui/input"

// Trang thử của tests/drawer-steps.spec.ts: ngăn nhiều nấc cao (snapPoints) và ngăn không chặn trang (modal).

const ROWS = Array.from({ length: 24 }, (_, i) => `Dòng ${i + 1}`)

type CaseProps = { name: string } & Omit<DrawerProps, "children"> &
  Pick<DrawerContentProps, "type" | "grabber"> & { photo?: boolean }

function Case({ name, type, grabber, photo, ...root }: CaseProps) {
  return (
    <Drawer side="bottom" {...root}>
      <DrawerTrigger render={<Button hierarchy="secondary" />}>
        {name}
      </DrawerTrigger>
      <DrawerContent type={type} grabber={grabber}>
        {photo ? (
          <DrawerHeader
            type="media"
            // eslint-disable-next-line @next/next/no-img-element -- ảnh mẫu của trang thử
            media={<img src="/examples/landscape.svg" alt="" />}
          >
            <DrawerTitle>{name}</DrawerTitle>
          </DrawerHeader>
        ) : (
          <DrawerHeader>
            <DrawerTitle>{name}</DrawerTitle>
          </DrawerHeader>
        )}
        <DrawerBody>
          {ROWS.map((row) => (
            <p key={row}>{row}</p>
          ))}
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose render={<Button size="lg" hierarchy="secondary" />}>
            Đóng ngăn
          </DrawerClose>
          <Button size="lg">Lưu</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

/** Nơi dùng tự giữ nấc; ghi lại mọi lần Base UI và tay nắm báo đổi nấc. */
function Controlled() {
  const [point, setPoint] = React.useState<string | number | null>("12rem")
  const [log, setLog] = React.useState<string[]>([])
  return (
    <div className="flex flex-wrap items-center gap-md">
      <Case
        name="Tự giữ nấc"
        type="sheet"
        snapPoints={["12rem", 0.5, 1]}
        snapPoint={point}
        onSnapPointChange={(next, details) => {
          setPoint(next)
          setLog((all) => [...all, `${next}:${details.reason}`])
        }}
      />
      <output data-log>{log.join(" ")}</output>
    </div>
  )
}

export default function DrawerStepsPage() {
  const [locked, setLocked] = React.useState(0)
  const [page, setPage] = React.useState(0)
  return (
    <div className="flex min-h-[200vh] flex-col items-start gap-md p-xl">
      <Case name="Sheet" type="sheet" snapPoints={["26rem", 1]} />
      <Case name="Ba nấc" snapPoints={[0.8, "12rem", 0.5]} />
      <Case name="Nấc đầu" defaultSnapPoint={1} snapPoints={["12rem", 1]} />
      <Case name="Nổi" type="floating" snapPoints={[0.4, 1]} />
      <Case name="Có ảnh" type="sheet" photo snapPoints={["24rem", 1]} />
      <Case name="Không tay nắm" grabber={false} snapPoints={["18rem", 1]} />
      <Case name="Một nấc" type="sheet" snapPoints={[0.5]} />
      <Case name="Hai nấc bằng nhau" type="sheet" snapPoints={["2000px", 1]} />
      <Case name="Cạnh phải" side="right" snapPoints={[0.5, 1]} />
      <Case
        name="Giữ nguyên nấc"
        type="sheet"
        snapPoints={["18rem", 1]}
        onSnapPointChange={(_, details) => {
          details.cancel()
          setLocked((count) => count + 1)
        }}
      />
      <output data-locked>{locked}</output>
      <Controlled />
      <Case
        name="Không chặn trang"
        type="sheet"
        modal={false}
        disablePointerDismissal
        snapPoints={["12rem", 1]}
      />
      <Case
        name="Bên phải, không chặn trang"
        side="right"
        modal={false}
        disablePointerDismissal
      />
      <Case name="Bấm ra ngoài thì đóng" side="right" modal={false} />
      <Case name="Tab đi trong ngăn" side="right" modal="trap-focus" />
      <Button hierarchy="secondary" onClick={() => setPage((n) => n + 1)}>
        Nút của trang
      </Button>
      <output data-page>{page}</output>
      <Input aria-label="Ô của trang" className="max-w-64" />
    </div>
  )
}
