"use client"

import * as React from "react"

import { MessageAudio } from "@/registry/healing/ui/message"

/** Tin thoại có trạng thái phát thật (chỉ đổi nút, không phát âm thanh). */
export function AudioDemo() {
  const [playing, setPlaying] = React.useState(false)
  return <MessageAudio duration={playing ? "00:12" : "00:28"} playing={playing} onPlayingChange={setPlaying} />
}
