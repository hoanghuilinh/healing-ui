"use client"

import * as React from "react"
import BookmarkIcon from "@healing-icons/react/outline/bookmark"
import { AssistantMessage } from "@/registry/healing/ui/assistant-message"
import { Button } from "@/registry/healing/ui/button"
import { Marker, MarkerContent, MarkerIcon } from "@/registry/healing/ui/marker"

/** Mốc trong hội thoại: quay lại mốc thì bỏ các lượt sau, có nút hoàn tác. */
export function CheckpointDemo() {
  const [restored, setRestored] = React.useState(false)
  return (
    <div className="flex w-full flex-col gap-3xl">
      <AssistantMessage from="user">Add a dark theme.</AssistantMessage>
      <AssistantMessage from="assistant">
        <p>The dark theme is in. It follows the system setting.</p>
      </AssistantMessage>
      <Marker variant="separator">
        <MarkerIcon>
          <BookmarkIcon />
        </MarkerIcon>
        <MarkerContent role="status">
          {restored ? "Restored to this checkpoint" : "Checkpoint"}
        </MarkerContent>
        <Button
          size="xs"
          hierarchy="tertiary"
          onClick={() => setRestored((value) => !value)}
        >
          {restored ? "Undo" : "Restore"}
        </Button>
      </Marker>
      {!restored && (
        <>
          <AssistantMessage from="user">
            Make the sidebar darker too.
          </AssistantMessage>
          <AssistantMessage from="assistant">
            <p>The sidebar now uses the darkest surface.</p>
          </AssistantMessage>
        </>
      )}
    </div>
  )
}
