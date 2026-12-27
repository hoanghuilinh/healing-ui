"use client"

import * as React from "react"
import ArrowTurnLeftIcon from "@healing-icons/react/outline/arrow-turn-left"
import CopyIcon from "@healing-icons/react/outline/copy"
import DotsIcon from "@healing-icons/react/outline/dots"
import PencilIcon from "@healing-icons/react/outline/pencil"
import RefreshIcon from "@healing-icons/react/outline/refresh"
import ShareRightIcon from "@healing-icons/react/outline/share-right"
import ThumbsDownIcon from "@healing-icons/react/outline/thumbs-down"
import ThumbsUpIcon from "@healing-icons/react/outline/thumbs-up"
import TrashIcon from "@healing-icons/react/outline/trash"

import {
  AssistantMessage,
  AssistantMessageAction,
  AssistantMessageActions,
} from "@/registry/healing/ui/assistant-message"
import { Button } from "@/registry/healing/ui/button"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "@/registry/healing/ui/menu"
import {
  Message,
  MessageAction,
  MessageActions,
} from "@/registry/healing/ui/message"
import { Toggle } from "@/registry/healing/ui/toggle"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/healing/ui/toggle-group"

/**
 * Hàng nút role="toolbar" nhận nút, Toggle, nút mở menu, link do nơi dùng đặt: mũi tên đi giữa các nút, Tab rời cả hàng.
 * Dùng cho tests/toolbar-keys.spec.ts.
 */
function More() {
  return (
    <Menu>
      <MenuTrigger
        render={
          <AssistantMessageAction icon={<DotsIcon />} accessibleLabel="More" />
        }
      />
      <MenuContent>
        <MenuItem>Report</MenuItem>
        <MenuItem>Archive</MenuItem>
      </MenuContent>
    </Menu>
  )
}

export default function ToolbarKeysReview() {
  const [log, setLog] = React.useState("")
  return (
    <div className="flex max-w-144 flex-col items-start gap-4xl p-2xl desktop:p-4xl">
      <h1 className="text-xl font-semibold">Toolbar keys</h1>
      <Button size="sm" hierarchy="secondary">
        Before
      </Button>
      <Message
        name="Ana"
        time="09:41"
        actions={
          <MessageActions aria-label="Actions for Ana">
            <MessageAction
              icon={<ArrowTurnLeftIcon />}
              accessibleLabel="Reply"
            />
            <MessageAction
              icon={<PencilIcon />}
              accessibleLabel="Edit"
              disabled
            />
            <MessageAction icon={<TrashIcon />} accessibleLabel="Delete" />
          </MessageActions>
        }
      >
        The handbook is ready.
      </Message>
      <AssistantMessage
        from="assistant"
        actions={
          <AssistantMessageActions>
            <AssistantMessageAction
              icon={<CopyIcon />}
              accessibleLabel="Copy"
            />
            <Toggle
              size="xs"
              icon={<ThumbsUpIcon />}
              accessibleLabel="Good answer"
            />
            <Toggle
              size="xs"
              icon={<ThumbsDownIcon />}
              accessibleLabel="Bad answer"
            />
            <AssistantMessageAction
              icon={<RefreshIcon />}
              accessibleLabel="Regenerate"
              disabled
            />
            {/* Nút đang ẩn: phím không được dừng ở đây. */}
            <AssistantMessageAction
              icon={<ShareRightIcon />}
              accessibleLabel="Hidden by visibility"
              className="invisible absolute"
            />
            <AssistantMessageAction
              icon={<ShareRightIcon />}
              accessibleLabel="Hidden by display"
              className="hidden"
            />
            <More />
            <span className="sr-only" role="status" />
          </AssistantMessageActions>
        }
      >
        Lunch is at noon.
      </AssistantMessage>
      <div dir="rtl" className="w-full">
        <AssistantMessageActions aria-label="Right to left">
          <AssistantMessageAction
            icon={<CopyIcon />}
            accessibleLabel="Copy right to left"
          />
          <AssistantMessageAction
            icon={<ShareRightIcon />}
            accessibleLabel="Share right to left"
          />
          <AssistantMessageAction
            icon={<RefreshIcon />}
            accessibleLabel="Refresh right to left"
          />
        </AssistantMessageActions>
      </div>
      <AssistantMessageActions
        aria-label="Length"
        onKeyDown={(event) => {
          setLog(event.key)
          // Nơi dùng giữ phím này cho việc của mình.
          if (event.key === "End") event.preventDefault()
        }}
      >
        <AssistantMessageAction
          icon={<CopyIcon />}
          accessibleLabel="Copy text"
        />
        <ToggleGroup aria-label="Answer length" defaultValue={["short"]}>
          <ToggleGroupItem value="short">Short</ToggleGroupItem>
          <ToggleGroupItem value="long">Long</ToggleGroupItem>
        </ToggleGroup>
        <a href="#share" className="text-sm font-semibold">
          Share
        </a>
      </AssistantMessageActions>
      <p>Last key: {log}</p>
      <Button size="sm" hierarchy="secondary">
        After
      </Button>
      {/* Khung ngoài giữ phím Tab cho việc của mình (bẫy focus): Tab không rời hàng nút. */}
      <div
        onKeyDown={(event) => {
          if (event.key === "Tab") event.preventDefault()
        }}
      >
        <AssistantMessageActions aria-label="Inside a trap">
          <AssistantMessageAction
            icon={<CopyIcon />}
            accessibleLabel="Copy in trap"
          />
          <AssistantMessageAction
            icon={<ShareRightIcon />}
            accessibleLabel="Share in trap"
          />
        </AssistantMessageActions>
      </div>
    </div>
  )
}
