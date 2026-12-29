import * as React from "react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/healing/ui/accordion"
import {
  Alert,
  AlertDescription,
  AlertText,
  AlertTitle,
} from "@/registry/healing/ui/alert"
import { AssistantMessage } from "@/registry/healing/ui/assistant-message"
import { Bubble } from "@/registry/healing/ui/bubble"
import { Button } from "@/registry/healing/ui/button"
import {
  Card,
  CardDescription,
  CardHeader,
  CardHeading,
  CardTitle,
} from "@/registry/healing/ui/card"
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/healing/ui/dialog"
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateTitle,
} from "@/registry/healing/ui/empty-state"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { Link } from "@/registry/healing/ui/link"
import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemTitle,
} from "@/registry/healing/ui/list"
import { Message } from "@/registry/healing/ui/message"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceLine,
  TraceTitle,
} from "@/registry/healing/ui/trace"

// Trang so sánh nội bộ: ô chữ của component nhận vài đoạn văn, danh sách và liên kết viết bằng thẻ a trần (cách viết quen ở shadcn).
// Các đoạn cách nhau một cỡ chữ, liên kết trần có gạch chân, class đặt ở nơi dùng luôn thắng.

/** Ba đoạn và một danh sách; đoạn cuối tự đặt khoảng cách. */
function Passage() {
  return (
    <>
      <p>
        Gói Pro gia hạn ngày 1 hằng tháng. Đọc <a href="#terms">điều khoản</a>{" "}
        trước khi đổi gói.
      </p>
      <p>
        Đổi gói giữa tháng thì tiền được tính theo ngày. Cần giúp thì{" "}
        <Link href="#help">nhắn cho đội hỗ trợ</Link>.
      </p>
      <ul className="list-disc ps-[1.5em]">
        <li>Thẻ mới dùng từ kỳ sau.</li>
        <li>Hoá đơn cũ giữ nguyên.</li>
      </ul>
      <p>Mọi thay đổi có email xác nhận.</p>
    </>
  )
}

function Case({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <section data-case={name} className="flex max-w-160 flex-col gap-md">
      <h2 className="text-sm font-semibold text-secondary">{name}</h2>
      {children}
    </section>
  )
}

export default function TextSlotsReviewPage() {
  return (
    <div className="mx-auto flex max-w-[1280px] flex-col gap-6xl px-2xl py-6xl">
      <h1 className="text-xl font-semibold text-primary">
        Ô chữ nhiều đoạn văn
      </h1>
      <Case name="accordion">
        <Accordion defaultValue={["pay"]}>
          <AccordionItem value="pay">
            <AccordionTrigger>Đổi gói thì trả tiền thế nào?</AccordionTrigger>
            <AccordionContent>
              <Passage />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Case>
      <Case name="alert">
        <Alert intent="information">
          <AlertText>
            <AlertTitle>
              Gói sắp hết hạn, <a href="#renew">gia hạn</a>
            </AlertTitle>
            <AlertDescription>
              <Passage />
            </AlertDescription>
          </AlertText>
        </Alert>
      </Case>
      <Case name="card">
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>Gói Pro</CardTitle>
              <CardDescription>
                <Passage />
              </CardDescription>
            </CardHeading>
          </CardHeader>
        </Card>
      </Case>
      <Case name="empty-state">
        <EmptyState>
          <EmptyStateHeader>
            <EmptyStateTitle>Chưa có hoá đơn</EmptyStateTitle>
            <EmptyStateDescription>
              <Passage />
            </EmptyStateDescription>
          </EmptyStateHeader>
        </EmptyState>
      </Case>
      <Case name="trace">
        <Trace>
          <TraceCollapsible defaultOpen>
            <TraceCollapsibleTrigger>
              <TraceLine>
                <TraceTitle>Đã đọc điều khoản</TraceTitle>
              </TraceLine>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent>
              <Passage />
            </TraceCollapsibleContent>
          </TraceCollapsible>
        </Trace>
      </Case>
      <Case name="message">
        <Message name="Minh Tú">
          <Passage />
        </Message>
      </Case>
      <Case name="bubble">
        <Bubble time="09:41">
          <Passage />
        </Bubble>
      </Case>
      <Case name="assistant-message">
        <AssistantMessage from="assistant">
          <Passage />
        </AssistantMessage>
      </Case>
      <Case name="field">
        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input type="email" />
          <FieldDescription>
            Bấm Tiếp tục là đồng ý với <a href="#terms">điều khoản</a>.
          </FieldDescription>
        </Field>
        <Field invalid>
          <FieldLabel>Email</FieldLabel>
          <Input type="email" />
          <FieldError>
            Email này đã có tài khoản, <a href="#log-in">đăng nhập</a>.
          </FieldError>
        </Field>
      </Case>
      <Case name="list">
        <List>
          <ListItem>
            <ListItemContent>
              <ListItemTitle>Thanh toán</ListItemTitle>
              <ListItemDescription>
                Xem <a href="#invoices">hoá đơn</a> của năm nay.
              </ListItemDescription>
            </ListItemContent>
          </ListItem>
        </List>
      </Case>
      <Case name="class ở nơi dùng">
        <Alert>
          <AlertText>
            <AlertDescription>
              <p>Đoạn đầu.</p>
              <p className="mt-xs">Đoạn này tự đặt khoảng cách 4.</p>
              <p>
                <a href="#own" className="font-semibold">
                  Liên kết có class
                </a>{" "}
                và{" "}
                <Button render={<a href="#button" />}>nút là liên kết</Button>
              </p>
            </AlertDescription>
          </AlertText>
        </Alert>
      </Case>
      <Case name="tự xếp bằng flex">
        <Alert>
          <AlertText>
            <AlertDescription className="flex flex-col gap-xs">
              <p>Đoạn đầu.</p>
              <p>Đoạn này cách đoạn trên 4, đúng bằng gap của nơi dùng.</p>
            </AlertDescription>
          </AlertText>
        </Alert>
      </Case>
      <Case name="dialog">
        <Dialog>
          <DialogTrigger render={<Button hierarchy="secondary" />}>
            Mở hộp thoại
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Đổi gói</DialogTitle>
              <DialogDescription>
                Theo <a href="#terms">điều khoản</a> của gói Pro.
              </DialogDescription>
            </DialogHeader>
            <DialogBody>
              <Passage />
            </DialogBody>
          </DialogContent>
        </Dialog>
      </Case>
    </div>
  )
}
