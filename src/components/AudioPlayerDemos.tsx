"use client"

import * as React from "react"

import { SAMPLE_AUDIO } from "@/lib/audio-samples"
import { AudioPlayer, getAudioPeaks } from "@/registry/healing/ui/audio-player"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { FileUploadDropzone } from "@/registry/healing/ui/file-upload"

export function AudioPlayerDemo() {
  return (
    <AudioPlayer
      label="Weekly update"
      src={SAMPLE_AUDIO.src}
      peaks={SAMPLE_AUDIO.peaks}
      duration={SAMPLE_AUDIO.duration}
      showMute
      className="max-w-150"
    />
  )
}

export function AudioPlayerSliderDemo() {
  return (
    <AudioPlayer
      label="Podcast episode"
      src={SAMPLE_AUDIO.src}
      duration={SAMPLE_AUDIO.duration}
      className="max-w-150"
    />
  )
}

export function AudioPlayerVoiceDemo() {
  return (
    <div className="flex w-full max-w-90 items-start gap-xl">
      <Avatar size="md">
        <AvatarFallback>LN</AvatarFallback>
      </Avatar>
      <div className="flex min-w-0 flex-1 flex-col gap-sm">
        <p className="flex justify-between gap-md text-sm">
          <span className="font-medium text-secondary">Lan Nguyen</span>
          <span className="text-tertiary">10:24</span>
        </p>
        <div className="rounded-xl rounded-ss-none bg-secondary px-lg py-md inset-ring inset-ring-(--color-border-secondary)">
          <AudioPlayer
            size="sm"
            variant="plain"
            label="Voice message from Lan Nguyen"
            src={SAMPLE_AUDIO.src}
            peaks={SAMPLE_AUDIO.peaks}
            duration={SAMPLE_AUDIO.duration}
            showSpeed={false}
          />
        </div>
      </div>
    </div>
  )
}

export function AudioPlayerFileDemo() {
  const id = React.useId()
  const [file, setFile] = React.useState<{
    name: string
    url: string
    peaks: number[]
  } | null>(null)
  const [error, setError] = React.useState(false)
  const url = file?.url
  React.useEffect(() => () => void (url && URL.revokeObjectURL(url)), [url])
  return (
    <div className="flex w-full max-w-150 flex-col gap-xl">
      <div className="flex flex-col gap-sm">
        <FileUploadDropzone
          size="sm"
          accept="audio/*"
          action="Choose an audio file"
          dragText="or drop it here"
          hint="MP3, WAV or M4A"
          invalid={error}
          aria-describedby={error ? id : undefined}
          onFilesChange={async ([picked]) => {
            if (!picked) return
            try {
              const peaks = await getAudioPeaks(picked)
              setFile({
                name: picked.name,
                url: URL.createObjectURL(picked),
                peaks,
              })
              setError(false)
            } catch {
              setError(true)
            }
          }}
        />
        <p id={id} role="alert" className="text-sm text-error-primary">
          {error ? "This file can't be read. Choose an audio file." : null}
        </p>
      </div>
      {file ? (
        <AudioPlayer
          key={file.url}
          label={file.name}
          src={file.url}
          peaks={file.peaks}
        />
      ) : null}
    </div>
  )
}
