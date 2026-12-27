"use client"

import * as React from "react"
import HouseIcon from "@healing-icons/react/outline/house"
import ThumbsUpIcon from "@healing-icons/react/outline/thumbs-up"

import { SAMPLE } from "@/lib/color-samples"
import { AssistantMessageBranch } from "@/registry/healing/ui/assistant-message"
import { Attachment } from "@/registry/healing/ui/attachment"
import { AudioPlayer } from "@/registry/healing/ui/audio-player"
import { BubbleReaction } from "@/registry/healing/ui/bubble"
import { Chip, DropdownChip } from "@/registry/healing/ui/chip"
import { ColorPicker } from "@/registry/healing/ui/color-picker"
import {
  Combobox,
  ComboboxTrigger,
  ComboboxValue,
} from "@/registry/healing/ui/combobox"
import { FileUploadItem } from "@/registry/healing/ui/file-upload"
import { Progress } from "@/registry/healing/ui/progress"
import { RatingScale } from "@/registry/healing/ui/rating"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/registry/healing/ui/resizable"
import { Step, Steps } from "@/registry/healing/ui/steps"
import { TabBar, TabBarItem } from "@/registry/healing/ui/tab-bar"
import { Tag } from "@/registry/healing/ui/tag"
import { NotificationView } from "@/registry/healing/ui/toast"
import { VideoPlayer } from "@/registry/healing/ui/video-player"

const CITIES = ["Cairo", "Giza", "Aswan"]
const PEAKS = Array.from({ length: 40 }, (_, i) => 0.2 + ((i * 7) % 10) / 14)

export function NumberCases() {
  return (
    <>
      <Progress
        data-case="progress"
        value={72.4}
        size="md"
        label="Storage"
        labelPosition="top"
      />
      <div className="pb-6xl">
        <Progress
          data-case="floating"
          value={72}
          label="Memory"
          labelPosition="bottom-floating"
        />
      </div>
      <div className="flex flex-wrap items-center gap-3xl">
        <Progress data-case="ring" value={72} shape="circle" label="Quota" />
        <Progress
          data-case="ring md"
          value={100}
          shape="circle"
          size="2xs"
          label="Done"
        />
      </div>
      <ul data-case="file">
        <FileUploadItem name="report.pdf" type="fill" progress={40} />
      </ul>
      <div data-case="note">
        <NotificationView title="Uploading" progress={64} />
      </div>
      <Attachment
        data-case="attachment"
        name="photo.jpg"
        status="uploading"
        progress={48}
      />
      <Steps data-case="steps" indicator="number" current={1}>
        <Step title="Cart" />
        <Step title="Address" />
        <Step title="Payment" />
      </Steps>
      <div className="flex flex-wrap items-center gap-3xl">
        <AssistantMessageBranch data-case="branch" current={2} count={5} />
        <BubbleReaction data-case="reaction" accessibleLabel="Like" count={12}>
          <ThumbsUpIcon />
        </BubbleReaction>
        <Chip data-case="chip" count={24}>
          Open
        </Chip>
        <DropdownChip data-case="filter" label="Status" count={3} />
        <Tag data-case="tag" count={8}>
          Design
        </Tag>
      </div>
      <Combobox items={CITIES} multiple defaultValue={CITIES}>
        <ComboboxTrigger data-case="more" aria-label="Cities">
          <ComboboxValue max={1} />
        </ComboboxTrigger>
      </Combobox>
      <RatingScale
        data-case="scale"
        aria-label="Score"
        options={{ from: 8, to: 11 }}
      />
      <div data-case="tabs">
        <TabBar aria-label="Main">
          <TabBarItem
            href="#home"
            icon={<HouseIcon />}
            label="Home"
            badge={4}
          />
        </TabBar>
      </div>
      <div data-case="audio">
        <AudioPlayer
          label="Voice note"
          src="/examples/sample-audio.mp3"
          preload="none"
          duration={83}
          peaks={PEAKS}
          showSpeed
        />
      </div>
      <div data-case="video">
        <VideoPlayer
          label="Clip"
          src="/examples/sample-video.webm"
          preload="metadata"
          size="lg"
        />
      </div>
      <div data-case="alpha">
        <ColorPicker
          variant="alpha"
          alpha
          aria-label="Opacity"
          defaultValue={SAMPLE.blue}
        />
      </div>
      <div data-case="hue">
        <ColorPicker
          variant="hue"
          aria-label="Hue"
          defaultValue={SAMPLE.blue}
        />
      </div>
      <ColorPicker alpha aria-label="Colour" defaultValue={SAMPLE.blue} />
      <div data-case="split" className="h-24">
        <ResizablePanelGroup>
          <ResizablePanel defaultSize={35} />
          <ResizableHandle aria-label="Panel width" />
          <ResizablePanel />
        </ResizablePanelGroup>
      </div>
    </>
  )
}
