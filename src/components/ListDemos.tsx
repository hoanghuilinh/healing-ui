"use client"

import * as React from "react"
import DotsIcon from "@healing-icons/react/outline/dots"
import EnvelopeOpenCheckIcon from "@healing-icons/react/outline/envelope-open-check"
import PinTackIcon from "@healing-icons/react/outline/pin-tack"
import TrashIcon from "@healing-icons/react/outline/trash"

import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemTitle,
  ListItemValue,
  ListSwipeAction,
} from "@/registry/healing/ui/list"

const MAILS = [
  { id: "1", from: "Minh Anh", subject: "Lịch họp thiết kế tuần sau", time: "09:41" },
  { id: "2", from: "Nhóm sản phẩm", subject: "Bản phát hành 2.4 đã sẵn sàng", time: "Hôm qua" },
  { id: "3", from: "Hoàng Linh", subject: "Góp ý trang thanh toán", time: "Thứ 2" },
]

/** Hộp thư: vuốt phải để Ghim, vuốt trái để Thêm hoặc Xoá; bàn phím Tab vào nút thì dòng tự mở, Esc đóng. */
export function ListSwipeDemo() {
  const [mails, setMails] = React.useState(MAILS)
  const [log, setLog] = React.useState("")
  return (
    <div className="flex w-full max-w-[393px] flex-col gap-md rounded-xl bg-secondary px-2xl py-3xl">
      <List size="cell" aria-label="Hộp thư">
        {mails.map((m) => (
          <ListItem
            key={m.id}
            render={<a href="#swipe" />}
            leadingActions={
              <ListSwipeAction tone="brand" icon={<PinTackIcon aria-hidden />} label="Ghim" onClick={() => setLog(`Đã ghim: ${m.subject}`)} />
            }
            trailingActions={
              <>
                <ListSwipeAction icon={<DotsIcon aria-hidden />} label="Thêm" onClick={() => setLog(`Mở menu: ${m.subject}`)} />
                <ListSwipeAction
                  tone="danger"
                  icon={<TrashIcon aria-hidden />}
                  label="Xoá"
                  onClick={() => {
                    setMails((list) => list.filter((x) => x.id !== m.id))
                    setLog(`Đã xoá: ${m.subject}`)
                  }}
                />
              </>
            }
          >
            <ListItemContent>
              <ListItemTitle>{m.from}</ListItemTitle>
              <ListItemDescription>{m.subject}</ListItemDescription>
            </ListItemContent>
            <ListItemValue>{m.time}</ListItemValue>
          </ListItem>
        ))}
      </List>
      <p aria-live="polite" className="min-h-5 px-xl text-sm text-tertiary">
        {log}
      </p>
      {mails.length < MAILS.length ? (
        <button type="button" className="self-start px-xl text-sm font-medium text-(--color-text-brand-secondary)" onClick={() => setMails(MAILS)}>
          <EnvelopeOpenCheckIcon aria-hidden className="me-xs inline size-4" />
          Khôi phục thư
        </button>
      ) : null}
    </div>
  )
}
