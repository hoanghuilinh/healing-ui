"use client"

import * as React from "react"
import { FileIcon } from "@healing-icons/react"

import { AssistantMessage } from "@/registry/healing/ui/assistant-message"
import { Attachment } from "@/registry/healing/ui/attachment"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Bubble } from "@/registry/healing/ui/bubble"
import { DirectionProvider } from "@/registry/healing/ui/direction"
import { FileUploadItem } from "@/registry/healing/ui/file-upload"
import {
  Menu,
  MenuAccountItem,
  MenuContent,
  MenuRadioGroup,
  MenuTrigger,
} from "@/registry/healing/ui/menu"
import {
  Message,
  MessageFile,
  MessageImage,
  MessageReply,
} from "@/registry/healing/ui/message"
import {
  PromptInput,
  PromptInputTextarea,
} from "@/registry/healing/ui/prompt-input"
import { ResourceSchedule } from "@/registry/healing/ui/resource-schedule"
import { TreeView, TreeViewItem } from "@/registry/healing/ui/tree-view"
import { Button } from "@/registry/healing/ui/button"

/** Tên ngắn (thấy được chỗ đứng) và tên dài (thấy được phần bị cắt), viết bằng chữ của chiều kia. */
const NAMES = {
  ltr: {
    short: "تقرير.pdf",
    long: "التقرير السنوي النهائي لجميع الأقسام مع الملاحق والجداول التفصيلية.pdf",
  },
  rtl: {
    short: "report.pdf",
    long: "annual-report-of-all-departments-with-appendix-and-tables.pdf",
  },
}

const DAY = new Date(2026, 9, 8)

function Case({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div data-case={id} className="w-64 min-w-0">
      {children}
    </div>
  )
}

export function NameCases() {
  return (["ltr", "rtl"] as const).map((dir) => (
    <DirectionProvider key={dir} direction={dir}>
      <section
        aria-label={`Tên riêng, ${dir}`}
        dir={dir}
        className="flex flex-col gap-2xl"
      >
        {(["short", "long"] as const).map((length) => {
          const name = NAMES[dir][length]
          return (
            <div
              key={length}
              data-length={length}
              className="flex flex-wrap gap-2xl"
            >
              <Case id="attachment">
                <Attachment name={name} size="1 MB" />
              </Case>
              <Case id="file-upload">
                <ul>
                  <FileUploadItem name={name} size="1 MB" status="complete" />
                </ul>
              </Case>
              <Case id="message">
                <Message name={name}>OK</Message>
              </Case>
              <Case id="message-file">
                <MessageFile
                  icon={<FileIcon />}
                  fileName={name}
                  fileSize="1 MB"
                />
              </Case>
              <Case id="message-image">
                <MessageImage fileName={name} fileSize="1 MB">
                  {/* eslint-disable-next-line @next/next/no-img-element -- ảnh mẫu tĩnh */}
                  <img src="/examples/landscape.svg" alt="" />
                </MessageImage>
              </Case>
              <Case id="tree">
                <TreeView aria-label={`Tệp, ${dir}, ${length}`}>
                  <TreeViewItem value="file" label={name} icon={<FileIcon />} />
                </TreeView>
              </Case>
              <Case id="menu">
                <Menu>
                  <MenuTrigger
                    render={
                      <Button size="sm" hierarchy="secondary">
                        {`Tài khoản, ${dir}, ${length}`}
                      </Button>
                    }
                  />
                  <MenuContent className="w-64">
                    <MenuRadioGroup value="a">
                      <MenuAccountItem
                        value="a"
                        avatar={
                          <Avatar size="sm">
                            <AvatarFallback>AR</AvatarFallback>
                          </Avatar>
                        }
                        name={name}
                        email={name}
                      />
                    </MenuRadioGroup>
                  </MenuContent>
                </Menu>
              </Case>
            </div>
          )
        })}
        <div data-case="resource" className="w-[56rem] max-w-full">
          <ResourceSchedule
            date={DAY}
            now={DAY}
            startHour={9}
            endHour={12}
            events={[]}
            resources={(["short", "long"] as const).map((length) => ({
              id: length,
              name: NAMES[dir][length],
              description: NAMES[dir][length],
            }))}
          />
        </div>
      </section>
    </DirectionProvider>
  ))
}

/** Tin nhắn hai câu viết bằng chữ của chiều kia, đủ dài để xuống dòng. */
const CHAT = {
  ltr: "مرحبا، كيف الحال اليوم؟ نلتقي غدا في المكتب بعد الغداء.",
  rtl: "Hello, how are you today? See you at the office after lunch.",
}

export function ChatCases() {
  return (["ltr", "rtl"] as const).map((dir) => (
    <DirectionProvider key={dir} direction={dir}>
      <section
        aria-label={`Tin nhắn, ${dir}`}
        dir={dir}
        className="flex flex-wrap gap-2xl"
      >
        <Case id="bubble">
          <Bubble>{CHAT[dir]}</Bubble>
        </Case>
        <Case id="message">
          <Message name="Olivia">
            <MessageReply>{CHAT[dir]}</MessageReply>
            {CHAT[dir]}
          </Message>
        </Case>
        <Case id="assistant-message">
          <AssistantMessage from="user">{`${CHAT[dir]}\n${
            CHAT[dir === "ltr" ? "rtl" : "ltr"]
          }`}</AssistantMessage>
        </Case>
        <Case id="prompt-input">
          <PromptInput defaultValue={CHAT[dir]}>
            <PromptInputTextarea aria-label={`Lời nhắn, ${dir}`} />
          </PromptInput>
        </Case>
      </section>
    </DirectionProvider>
  ))
}
