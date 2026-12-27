"use client"

import * as React from "react"
import RedoIcon from "@healing-icons/react/outline/redo"
import UndoIcon from "@healing-icons/react/outline/undo"

import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import { useIsApple } from "@/registry/healing/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/healing/ui/tooltip"

// Chân bảng sửa tại ô: việc vừa lưu ở bên trái (trình đọc màn hình đọc lại mỗi lần đổi), nút hoàn tác và làm lại ở bên phải.

type HistoryBarProps = {
  message: string
  canUndo: boolean
  canRedo: boolean
  onUndo: () => void
  onRedo: () => void
}

export function HistoryBar({
  message,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
}: HistoryBarProps) {
  const apple = useIsApple()
  return (
    <div className="flex items-center gap-xl py-xl ps-2xl pe-xl tablet:ps-4xl">
      <p
        role="status"
        title={message}
        className="min-w-0 flex-1 truncate text-sm text-tertiary"
      >
        {message}
      </p>
      <div className="flex gap-xxs">
        <HistoryButton
          label="Undo"
          icon={<UndoIcon className="rtl:-scale-x-100" />}
          shortcut={apple ? "⌘Z" : "Ctrl Z"}
          keys="Control+Z Meta+Z"
          disabled={!canUndo}
          onClick={onUndo}
        />
        <HistoryButton
          label="Redo"
          icon={<RedoIcon className="rtl:-scale-x-100" />}
          shortcut={apple ? "⇧⌘Z" : "Ctrl Y"}
          keys="Control+Y Control+Shift+Z Meta+Shift+Z"
          disabled={!canRedo}
          onClick={onRedo}
        />
      </div>
    </div>
  )
}

function HistoryButton({
  label,
  icon,
  shortcut,
  keys,
  disabled,
  onClick,
}: {
  label: string
  icon: React.ReactNode
  shortcut: string
  keys: string
  disabled: boolean
  onClick: () => void
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <ButtonUtility
            size="xs"
            hierarchy="tertiary"
            icon={icon}
            accessibleLabel={label}
            aria-keyshortcuts={keys}
            tooltip={false}
            disabled={disabled}
            // Hết việc để hoàn tác thì nút khoá nhưng vẫn giữ focus.
            focusableWhenDisabled
            onClick={onClick}
          />
        }
      />
      <TooltipContent shortcut={shortcut}>{label}</TooltipContent>
    </Tooltip>
  )
}
