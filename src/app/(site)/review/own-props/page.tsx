"use client"

import * as React from "react"
import { Form } from "@base-ui/react/form"

import { LoginForm } from "@/registry/healing/blocks/log-in-02/components/login-form"
import { SignUpForm } from "@/registry/healing/blocks/sign-up-02/components/signup-form"
import { AudioWaveform } from "@/registry/healing/ui/audio-player"
import { Button } from "@/registry/healing/ui/button"
import { Calendar } from "@/registry/healing/ui/calendar"
import { ChartMarks } from "@/registry/healing/ui/chart-marks"
import { CodeBlockTabs } from "@/registry/healing/ui/code-block"
import { CheckboxGroup } from "@/registry/healing/ui/checkbox-group"
import { Chip, ChipGroup } from "@/registry/healing/ui/chip"
import { ColorInput } from "@/registry/healing/ui/color-input"
import { ColorPicker } from "@/registry/healing/ui/color-picker"
import { ColorPickerPopover } from "@/registry/healing/ui/color-picker-popover"
import {
  ColorSwatchGroup,
  ColorSwatchGroupItem,
} from "@/registry/healing/ui/color-swatch-group"
import { DateInput } from "@/registry/healing/ui/date-input"
import { DatePicker } from "@/registry/healing/ui/date-picker"
import {
  Drawer,
  DrawerActionGroup,
  DrawerActionItem,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerPanel,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/healing/ui/drawer"
import { EditableHeading } from "@/registry/healing/ui/editable-heading"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/registry/healing/ui/field"
import { FileUploadDropzone } from "@/registry/healing/ui/file-upload"
import { FillPicker } from "@/registry/healing/ui/fill-picker"
import { GanttChart } from "@/registry/healing/ui/gantt-chart"
import { GradientPicker } from "@/registry/healing/ui/gradient-picker"
import { ImageFillPicker } from "@/registry/healing/ui/image-fill-picker"
import { ImageUpload } from "@/registry/healing/ui/image-upload"
import {
  InlineField,
  InlineFieldColor,
} from "@/registry/healing/ui/inline-field"
import { Input } from "@/registry/healing/ui/input"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/registry/healing/ui/input-otp"
import { Meter } from "@/registry/healing/ui/meter"
import { NumberInput } from "@/registry/healing/ui/number-input"
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/registry/healing/ui/prompt-input"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnaireTitle,
} from "@/registry/healing/ui/questionnaire"
import { RadioGroup, RadioGroupItem } from "@/registry/healing/ui/radio-group"
import { RatingInput } from "@/registry/healing/ui/rating"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/registry/healing/ui/resizable"
import { ResourceSchedule } from "@/registry/healing/ui/resource-schedule"
import { RichTextEditor } from "@/registry/healing/ui/rich-text-editor"
import { SearchBar } from "@/registry/healing/ui/search-bar"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/healing/ui/segmented-control"
import { Slider } from "@/registry/healing/ui/slider"
import { SliderField } from "@/registry/healing/ui/slider-field"
import { SocialButton } from "@/registry/healing/ui/social-button"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsSelect,
  TabsTrigger,
} from "@/registry/healing/ui/tabs"
import { TagInput } from "@/registry/healing/ui/tag-input"
import { TimePicker } from "@/registry/healing/ui/time-picker"
import { TimeSlot, TimeSlotGroup } from "@/registry/healing/ui/time-slot"
import { toast, Toaster } from "@/registry/healing/ui/toast"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/healing/ui/toggle-group"
import { TreeView, TreeViewItem } from "@/registry/healing/ui/tree-view"
import { VideoPlayer } from "@/registry/healing/ui/video-player"
import {
  WheelPicker,
  WheelPickerColumn,
} from "@/registry/healing/ui/wheel-picker"

// Trang thử của tests/own-props.spec.ts: mỗi component nhận ref, sự kiện, style mà bên trong nó cũng dùng, như khi nơi dùng
// đặt vào sản phẩm. window.lab.refs: phần tử mà ref đang trỏ; lab.calls: số lần sự kiện của nơi dùng được gọi;
// lab.stop: tên sự kiện mà nơi dùng gọi preventDefault().

type Lab = {
  refs: Record<string, HTMLElement | null>
  calls: Record<string, number>
  stop: string
  /** Đổi tên từ ngoài trong lúc ô tiêu đề đang gõ dở. */
  rename?: (title: string) => void
}

const lab: Lab = { refs: {}, calls: {}, stop: "" }

/** Ref dạng hàm có trả hàm dọn (React 19); giữ nguyên một hàm cho mỗi tên để không gắn lại mỗi lần vẽ. */
const cache = new Map<string, React.RefCallback<HTMLElement>>()
function ref(name: string) {
  const known = cache.get(name)
  if (known) return known
  const attach = (el: HTMLElement | null) => {
    lab.refs[name] = el
    return () => {
      lab.refs[name] = null
    }
  }
  cache.set(name, attach)
  return attach
}

/** Mọi sự kiện trong danh sách, mỗi cái đếm vào lab.calls["tên.onX"]. */
function on(name: string, ...events: string[]) {
  return Object.fromEntries(
    events.map((event) => [
      event,
      (e: React.SyntheticEvent) => {
        const key = `${name}.${event}`
        lab.calls[key] = (lab.calls[key] ?? 0) + 1
        if (lab.stop === key) e.preventDefault()
      },
    ])
  )
}

const count = (name: string) => () => {
  lab.calls[name] = (lab.calls[name] ?? 0) + 1
}

function Case({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <section
      data-case={name}
      className="flex w-100 flex-col items-start gap-md rounded-lg bg-primary p-xl inset-ring inset-ring-(--color-border-secondary)"
    >
      <h2 className="text-sm font-medium text-secondary">{name}</h2>
      {children}
    </section>
  )
}

const PEAKS = Array.from({ length: 80 }, (_, i) => ((i * 7) % 20) / 20 + 0.1)
const INSTALL = [
  { value: "npm", label: "npm", code: "npm install one" },
  { value: "bun", label: "bun", code: "bun add one" },
]
const INSTALL_TWO = [
  { value: "npm", label: "npm", code: "npm install two" },
  { value: "bun", label: "bun", code: "bun add two" },
  { value: "yarn", label: "yarn", code: "yarn add two" },
]

// Hằng số: trang vẽ lại thì hàng tab vẫn nhận đúng những phần tử cũ, như trong dự án bật React Compiler.
const SECTIONS = Array.from({ length: 9 }, (_, i) => ({
  value: `t${i + 1}`,
  label: `Section ${i + 1}`,
}))
const SECTION_TABS = SECTIONS.map(({ value, label }) => (
  <TabsTrigger key={value} value={value}>
    {label}
  </TabsTrigger>
))

function TabsCase() {
  const [scroll, setScroll] = React.useState(false)
  return (
    <Case name="tabs">
      <button type="button" onClick={() => setScroll((v) => !v)}>
        Toggle scroll buttons
      </button>
      <Tabs ref={ref("tabs")} defaultValue="t1" className="w-full">
        <TabsList ref={ref("tabs-list")} scrollButtons={scroll}>
          {SECTION_TABS}
        </TabsList>
        <TabsSelect aria-label="Sections" items={SECTIONS} />
        {Array.from({ length: 9 }, (_, i) => (
          <TabsContent key={i} value={`t${i + 1}`}>
            Panel {i + 1}
          </TabsContent>
        ))}
      </Tabs>
    </Case>
  )
}

function TagInputCase() {
  const [multi, setMulti] = React.useState(false)
  return (
    <Case name="tag-input">
      <button type="button" onClick={() => setMulti((v) => !v)}>
        Toggle layout
      </button>
      <TagInput
        ref={ref("tag-input")}
        aria-label="Labels"
        defaultValue={["Design", "Research"]}
        layout={multi ? "multi-line" : "single-line"}
      />
    </Case>
  )
}

function CodeTabsCase() {
  const [manager, setManager] = React.useState("npm")
  return (
    <Case name="code-tabs">
      <CodeBlockTabs
        aria-label="One"
        className="w-full"
        items={INSTALL}
        value={manager}
        onValueChange={setManager}
      />
      <CodeBlockTabs
        aria-label="Two"
        className="w-full"
        items={INSTALL_TWO}
        value={manager}
        onValueChange={setManager}
      />
    </Case>
  )
}

function WheelCase() {
  const [value, setValue] = React.useState("5")
  return (
    <Case name="wheel-picker">
      <WheelPicker aria-label="Number">
        <WheelPickerColumn
          ref={ref("wheel")}
          aria-label="Value"
          options={Array.from({ length: 20 }, (_, i) => String(i + 1))}
          value={value}
          onValueChange={setValue}
          {...on(
            "wheel",
            "onKeyDown",
            "onWheel",
            "onPointerDown",
            "onPointerMove",
            "onPointerUp"
          )}
        />
      </WheelPicker>
    </Case>
  )
}

function HeadingCase() {
  const [title, setTitle] = React.useState("Plan")
  React.useEffect(() => {
    lab.rename = setTitle
  }, [])
  return (
    <Case name="editable-heading">
      <EditableHeading
        aria-label="Title"
        value={title}
        onValueChange={(next) => {
          setTitle(next)
          count("heading.save")()
        }}
        {...on("heading", "onFocus", "onBlur")}
      />
    </Case>
  )
}

export default function OwnPropsPage() {
  React.useEffect(() => {
    ;(window as Window & { lab?: Lab }).lab = lab
  }, [])
  return (
    <div className="flex flex-wrap items-start gap-xl p-xl">
      <Case name="waveform">
        <AudioWaveform ref={ref("waveform")} peaks={PEAKS} className="w-60" />
        <AudioWaveform peaks={PEAKS} className="w-60" />
      </Case>

      <Case name="calendar">
        <Calendar
          ref={ref("calendar")}
          defaultMonth={new Date(2026, 9, 1)}
          today={new Date(2026, 9, 8)}
        />
      </Case>

      <Case name="chart-marks">
        <ChartMarks
          ref={ref("marks")}
          label="Marks"
          marks={[
            { id: "a", heading: "First mark" },
            { id: "b", heading: "Second mark" },
          ]}
          {...on(
            "marks",
            "onPointerMove",
            "onPointerDown",
            "onPointerLeave",
            "onFocus",
            "onBlur",
            "onKeyDown"
          )}
        >
          <div className="flex gap-xs">
            <span data-mark="a" className="size-10 bg-brand-solid" />
            <span data-mark="b" className="size-10 bg-brand-solid" />
          </div>
        </ChartMarks>
      </Case>

      <Case name="drawer-title">
        <Drawer side="bottom">
          <DrawerTrigger render={<Button size="sm">Open sheet</Button>} />
          <DrawerContent type="sheet">
            <DrawerHeader>
              <DrawerTitle id="own-sheet-title">Sort by</DrawerTitle>
            </DrawerHeader>
            <DrawerBody>
              <DrawerActionGroup variant="plain">
                <DrawerActionItem selected>Newest</DrawerActionItem>
                <DrawerActionItem selected={false}>Oldest</DrawerActionItem>
              </DrawerActionGroup>
            </DrawerBody>
          </DrawerContent>
        </Drawer>
        <DrawerPanel className="h-auto w-full">
          <DrawerHeader>
            <DrawerTitle id="own-panel-title">Details</DrawerTitle>
          </DrawerHeader>
        </DrawerPanel>
      </Case>

      <Case name="toaster">
        <Button
          size="sm"
          onClick={() => {
            for (const name of ["First", "Second"]) {
              toast(`${name} saved`, {
                action: { label: `Undo ${name}`, onClick: () => {} },
              })
            }
          }}
        >
          Show toasts
        </Button>
        <Toaster ref={ref("toaster")} position="top-left" />
      </Case>

      <Case name="field-error">
        <Field invalid>
          <FieldLabel>Email</FieldLabel>
          <Input defaultValue="linh" />
          <FieldDescription>We never share it.</FieldDescription>
          <FieldError ref={ref("field-error")}>Enter a full email.</FieldError>
        </Field>
        <Field validationMode="onBlur">
          <FieldLabel>Website</FieldLabel>
          <Input type="url" />
          <FieldError icon={false} data-testid="browser-error" />
        </Field>
        <Form errors={{ username: "This name is taken." }}>
          <Field name="username">
            <FieldLabel>Username</FieldLabel>
            <Input />
            <FieldError
              data-testid="server-error"
              render={(props, state) => (
                <p {...props} data-valid-state={String(state.valid)} />
              )}
            />
          </Field>
        </Form>
      </Case>

      <Case name="login">
        <LoginForm
          aria-label="Handler"
          className="w-full"
          {...on("login", "onSubmit")}
        />
        <LoginForm
          aria-label="Action"
          className="w-full"
          action={count("login.action")}
        />
      </Case>

      <Case name="signup">
        <SignUpForm
          aria-label="Handler"
          className="w-full"
          {...on("signup", "onSubmit")}
        />
        <SignUpForm
          aria-label="Action"
          className="w-full"
          action={count("signup.action")}
        />
      </Case>

      <Case name="prompt-input">
        <PromptInput
          ref={ref("prompt")}
          className="w-full"
          onSubmit={count("prompt.submit")}
        >
          <PromptInputTextarea aria-label="Ask" />
          <PromptInputFooter>
            <PromptInputSubmit {...on("send", "onClick")} />
          </PromptInputFooter>
        </PromptInput>
        <PromptInput
          className="w-full"
          defaultValue="Next question"
          onSubmit={count("streaming.submit")}
        >
          <PromptInputTextarea aria-label="Ask again" />
          <PromptInputFooter>
            <PromptInputSubmit
              status="streaming"
              onStop={count("stop.onStop")}
              {...on("stop", "onClick")}
            />
          </PromptInputFooter>
        </PromptInput>
      </Case>

      <Case name="questionnaire">
        <Questionnaire
          ref={ref("questionnaire")}
          items={[{ name: "goal" }, { name: "team" }]}
        >
          <QuestionnaireItem name="goal">
            <QuestionnaireTitle>What is the goal?</QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="book">Book</QuestionnaireChoice>
              <QuestionnaireChoice value="sell">Sell</QuestionnaireChoice>
            </QuestionnaireChoices>
          </QuestionnaireItem>
          <QuestionnaireItem name="team">
            <QuestionnaireTitle>Who is on the team?</QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="solo">Just me</QuestionnaireChoice>
            </QuestionnaireChoices>
          </QuestionnaireItem>
          <QuestionnaireActions>
            <QuestionnaireNext />
          </QuestionnaireActions>
        </Questionnaire>
      </Case>

      <Case name="resizable">
        <ResizablePanelGroup ref={ref("resizable")} className="h-24 w-90">
          <ResizablePanel defaultSize={50} minSize={20}>
            Left
          </ResizablePanel>
          <ResizableHandle aria-label="Resize left" />
          <ResizablePanel>Right</ResizablePanel>
        </ResizablePanelGroup>
      </Case>

      <Case name="search-bar">
        <SearchBar ref={ref("search")} aria-label="Search" />
      </Case>

      <TabsCase />
      <TagInputCase />

      <Case name="tree-view">
        <TreeView
          ref={ref("tree")}
          aria-label="Files"
          defaultExpanded={["src"]}
          {...on("tree", "onKeyDown", "onFocus", "onBlur")}
        >
          <TreeViewItem value="src" label="src">
            <TreeViewItem
              value="app"
              label="app.tsx"
              id="own-item"
              style={{ color: "inherit", marginTop: 4 }}
              {...on("item", "onClick", "onFocus")}
            />
          </TreeViewItem>
          <TreeViewItem value="readme" label="README.md" />
        </TreeView>
      </Case>

      <Case name="video-player">
        <VideoPlayer
          ref={ref("video")}
          label="Demo"
          size="md"
          {...on(
            "video",
            "onClick",
            "onPlay",
            "onPause",
            "onEnded",
            "onTimeUpdate",
            "onSeeked",
            "onLoadedMetadata",
            "onDurationChange",
            "onVolumeChange",
            "onRateChange",
            "onEmptied"
          )}
        />
      </Case>

      <WheelCase />

      <Case name="rating">
        <RatingInput
          aria-label="Score"
          defaultValue={1}
          {...on("rating", "onMouseLeave")}
        />
      </Case>

      <HeadingCase />

      <Case name="file-upload">
        <FileUploadDropzone
          className="w-full"
          {...on("drop", "onDragEnter", "onDragOver", "onDragLeave")}
        />
      </Case>

      <Case name="style">
        <Meter label="Health" value={78} className="w-full" />
        <SocialButton social="google" style={{ marginTop: 8 }} />
        <SocialButton social="facebook" style={{ marginTop: 8 }} />
      </Case>

      <Case name="form-refs">
        <DateInput ref={ref("date-input")} aria-label="Date" />
        <DateInput ref={ref("date-range")} mode="range" aria-label="Dates" />
        <DatePicker ref={ref("date-picker")} aria-label="Due date" />
        <TimePicker ref={ref("time-picker")} aria-label="Time" />
        <ColorInput ref={ref("color-input")} aria-label="Brand color" />
        <ColorPickerPopover ref={ref("color-popover")} label="Theme" />
        <InlineField label="Fill">
          <InlineFieldColor ref={ref("inline-color")} />
        </InlineField>
        <RichTextEditor
          ref={ref("editor")}
          aria-label="Notes"
          className="w-full"
        />
      </Case>

      <Case name="group-refs">
        <ToggleGroup ref={ref("toggle-group")} aria-label="Align">
          <ToggleGroupItem value="left">Left</ToggleGroupItem>
        </ToggleGroup>
        <ChipGroup ref={ref("chip-group")} aria-label="Topics">
          <Chip value="news">News</Chip>
        </ChipGroup>
        <ColorPicker ref={ref("color-picker")} aria-label="Color" />
        <GradientPicker ref={ref("gradient-picker")} aria-label="Gradient" />
        <ImageFillPicker ref={ref("image-fill-picker")} aria-label="Photo" />
        <FillPicker ref={ref("fill-picker")} aria-label="Background" />
        <RadioGroup ref={ref("radio-group")} aria-label="Plan">
          <RadioGroupItem value="a" aria-label="Plan A" />
        </RadioGroup>
        <CheckboxGroup ref={ref("checkbox-group")} aria-label="Options" />
        <SegmentedControl ref={ref("segmented-control")} aria-label="Range">
          <SegmentedControlItem value="day">Day</SegmentedControlItem>
        </SegmentedControl>
        <ColorSwatchGroup ref={ref("color-swatch-group")} aria-label="Theme">
          <ColorSwatchGroupItem
            value="blue"
            name="Blue"
            color="var(--color-utility-blue-600)"
          />
        </ColorSwatchGroup>
        <TimeSlotGroup ref={ref("time-slot-group")} aria-label="Time">
          <TimeSlot value="09:00">9:00 AM</TimeSlot>
        </TimeSlotGroup>
        <RatingInput ref={ref("rating-input")} aria-label="Score" />
        <Slider ref={ref("slider")} aria-label="Volume" />
        <SliderField ref={ref("slider-field")} label="Opacity" />
        <NumberInput ref={ref("number-input")} aria-label="Guests" />
        <InputOTP ref={ref("input-otp")} length={2} aria-label="Code">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
          </InputOTPGroup>
        </InputOTP>
        <ImageUpload ref={ref("image-upload")} aria-label="Avatar" />
      </Case>

      {/* Bảng cuộn ngang mà bên trong không có nút nào: khung phải nhận focus để cuộn bằng phím. */}
      <Case name="scroll">
        <GanttChart
          label="Flat plan"
          className="w-full"
          weeks={8}
          tasks={[
            {
              id: "interviews",
              name: "User interviews",
              start: new Date(2026, 7, 31),
              end: new Date(2026, 8, 11),
            },
          ]}
        />
        <ResourceSchedule
          resourceLabel="Free rooms"
          className="w-full"
          scale="days"
          date={new Date(2026, 9, 8)}
          resources={[{ id: "sky", name: "Sky room" }]}
          events={[]}
        />
      </Case>

      <CodeTabsCase />
    </div>
  )
}
