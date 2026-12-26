import * as React from "react"

import { Accordion } from "@/registry/healing/ui/accordion"
import { AvatarGroup } from "@/registry/healing/ui/avatar-group"
import { Breadcrumb, BreadcrumbList } from "@/registry/healing/ui/breadcrumb"
import { BubbleGroup } from "@/registry/healing/ui/bubble"
import { ButtonGroup } from "@/registry/healing/ui/button-group"
import {
  Carousel,
  CarouselContent,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPlayPause,
  CarouselPrevious,
} from "@/registry/healing/ui/carousel"
import { CheckboxGroup } from "@/registry/healing/ui/checkbox-group"
import { ChipGroup } from "@/registry/healing/ui/chip"
import { CodeBlock, CodeBlockTabs } from "@/registry/healing/ui/code-block"
import { ColorPicker } from "@/registry/healing/ui/color-picker"
import { ColorSwatchGroup } from "@/registry/healing/ui/color-swatch-group"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/registry/healing/ui/combobox"
import {
  CommandMenu,
  CommandMenuEmpty,
  CommandMenuInput,
  CommandMenuItem,
  CommandMenuList,
} from "@/registry/healing/ui/command-menu"
import { DescriptionList } from "@/registry/healing/ui/description-list"
import { FileUploadList } from "@/registry/healing/ui/file-upload"
import { FillPicker } from "@/registry/healing/ui/fill-picker"
import { GradientPicker } from "@/registry/healing/ui/gradient-picker"
import { InputOTP, InputOTPGroup } from "@/registry/healing/ui/input-otp"
import { List } from "@/registry/healing/ui/list"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/registry/healing/ui/message-scroller"
import { NativeSelect } from "@/registry/healing/ui/native-select"
import { Pagination, PaginationContent } from "@/registry/healing/ui/pagination"
import { PasswordStrength } from "@/registry/healing/ui/password-input"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/registry/healing/ui/questionnaire"
import { RadioGroup } from "@/registry/healing/ui/radio-group"
import { Rating, RatingScale } from "@/registry/healing/ui/rating"
import { RequirementList } from "@/registry/healing/ui/requirement-list"
import { SegmentedControl } from "@/registry/healing/ui/segmented-control"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"
import { SidebarMenu, SidebarProvider } from "@/registry/healing/ui/sidebar"
import { Slider } from "@/registry/healing/ui/slider"
import { SliderField } from "@/registry/healing/ui/slider-field"
import { Step, Steps } from "@/registry/healing/ui/steps"
import { TabBar } from "@/registry/healing/ui/tab-bar"
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/healing/ui/table"
import {
  Tabs,
  TabsList,
  TabsSelect,
  TabsTrigger,
} from "@/registry/healing/ui/tabs"
import { TagGroup } from "@/registry/healing/ui/tag"
import { TagInput } from "@/registry/healing/ui/tag-input"
import { Timeline } from "@/registry/healing/ui/timeline"
import { ToggleGroup } from "@/registry/healing/ui/toggle-group"
import { Toolbar } from "@/registry/healing/ui/toolbar"
import { Trace } from "@/registry/healing/ui/trace"
import { TreeView } from "@/registry/healing/ui/tree-view"
import {
  WheelPicker,
  WheelPickerColumn,
} from "@/registry/healing/ui/wheel-picker"

import { INK, type Cases } from "./cases"

const SIZES: Record<string, string[]> = { none: [], one: ["one"] }

const each = <T,>(all: Record<string, T>, draw: (data: T) => React.ReactNode) =>
  Object.fromEntries(
    Object.entries(all).map(([name, data]) => [name, draw(data)])
  )

export const LISTS: Cases = {
  accordion: { none: <Accordion>{[]}</Accordion> },
  "avatar-group": { none: <AvatarGroup>{[]}</AvatarGroup> },
  breadcrumb: {
    none: (
      <Breadcrumb>
        <BreadcrumbList>{[]}</BreadcrumbList>
      </Breadcrumb>
    ),
  },
  "bubble-group": { none: <BubbleGroup name="Lan">{[]}</BubbleGroup> },
  "button-group": {
    none: <ButtonGroup aria-label="Actions">{[]}</ButtonGroup>,
  },
  carousel: each({ ...SIZES, fits: ["one", "two"] }, (items) => (
    <Carousel aria-label="Photos" autoPlay loop>
      <CarouselContent>
        {items.map((item) => (
          <CarouselItem key={item} className={items[1] && "basis-1/2"}>
            <div className="h-20 rounded-md bg-secondary">{item}</div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselPlayPause />
      <CarouselIndicators />
    </Carousel>
  )),
  "checkbox-group": {
    none: (
      <CheckboxGroup aria-label="Topics" allValues={[]}>
        {[]}
      </CheckboxGroup>
    ),
  },
  "chip-group": { none: <ChipGroup aria-label="Filters">{[]}</ChipGroup> },
  "code-block": {
    none: <CodeBlock code="" />,
    numbers: <CodeBlock code="" showLineNumbers />,
    tabs: <CodeBlockTabs items={[]} />,
    "tabs one": (
      <CodeBlockTabs items={[{ value: "a", label: "a.ts", code: "" }]} />
    ),
  },
  "color-picker": {
    none: <ColorPicker aria-label="Colour" swatches={[]} formats={[]} />,
    one: <ColorPicker aria-label="Colour" swatches={[INK]} formats={["hex"]} />,
  },
  "color-swatch-group": {
    none: <ColorSwatchGroup label="Colour">{[]}</ColorSwatchGroup>,
  },
  combobox: each(SIZES, (items) => (
    <Combobox items={items}>
      <ComboboxInput aria-label="City" placeholder="Find" />
      <ComboboxContent>
        <ComboboxEmpty>Nothing here.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )),
  "command-menu": each(SIZES, (items) => (
    <CommandMenu items={items}>
      <CommandMenuInput aria-label="Command" placeholder="Find" />
      <CommandMenuEmpty>Nothing here.</CommandMenuEmpty>
      <CommandMenuList>
        {(item: string) => (
          <CommandMenuItem key={item} value={item}>
            {item}
          </CommandMenuItem>
        )}
      </CommandMenuList>
    </CommandMenu>
  )),
  "description-list": { none: <DescriptionList>{[]}</DescriptionList> },
  "file-upload": { none: <FileUploadList>{[]}</FileUploadList> },
  "fill-picker": {
    none: <FillPicker aria-label="Fill" types={[]} />,
    one: <FillPicker aria-label="Fill" types={["gradient"]} />,
  },
  "gradient-picker": {
    none: (
      <GradientPicker aria-label="Gradient" swatches={[]} colorSwatches={[]} />
    ),
  },
  "input-otp": {
    none: (
      <InputOTP aria-label="Code" length={0}>
        <InputOTPGroup>{[]}</InputOTPGroup>
      </InputOTP>
    ),
  },
  list: { none: <List>{[]}</List> },
  "message-scroller": each(SIZES, (items) => (
    <MessageScrollerProvider>
      <MessageScroller className="h-40">
        <MessageScrollerViewport>
          <MessageScrollerContent>
            {items.map((item) => (
              <MessageScrollerItem key={item} messageId={item}>
                {item}
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  )),
  "native-select": {
    none: <NativeSelect aria-label="Country">{[]}</NativeSelect>,
  },
  pagination: {
    none: (
      <Pagination>
        <PaginationContent>{[]}</PaginationContent>
      </Pagination>
    ),
  },
  "password-strength": {
    none: <PasswordStrength strength={0} rules={[]} />,
  },
  questionnaire: each(SIZES, (items) => (
    <Questionnaire
      items={items.map((name) => ({ name }))}
      onComplete={() => {}}
    >
      <QuestionnaireProgress />
      {items.map((name) => (
        <QuestionnaireItem key={name} name={name}>
          <QuestionnaireTitle>Pick one</QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="yes">Yes</QuestionnaireChoice>
          </QuestionnaireChoices>
        </QuestionnaireItem>
      ))}
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  )),
  "radio-group": { none: <RadioGroup aria-label="Plan">{[]}</RadioGroup> },
  rating: {
    none: <RatingScale aria-label="Score" options={[]} />,
    one: <RatingScale aria-label="Score" options={{ from: 1, to: 1 }} />,
    turned: <RatingScale aria-label="Score" options={{ from: 5, to: 1 }} />,
    zero: <Rating value={0} count={0} />,
  },
  "requirement-list": { none: <RequirementList>{[]}</RequirementList> },
  "segmented-control": {
    none: <SegmentedControl aria-label="View">{[]}</SegmentedControl>,
  },
  select: each(SIZES, (items) => (
    <Select items={items.map((value) => ({ value, label: value }))}>
      <SelectTrigger aria-label="Fruit">
        <SelectValue placeholder="Pick one" />
      </SelectTrigger>
      <SelectContent>
        {items.map((value) => (
          <SelectItem key={value} value={value}>
            {value}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )),
  "sidebar-menu": {
    none: (
      <SidebarProvider className="min-h-0">
        <SidebarMenu>{[]}</SidebarMenu>
      </SidebarProvider>
    ),
  },
  slider: {
    zero: <Slider aria-label="Price" min={0} max={0} defaultValue={0} />,
    same: (
      <Slider aria-label="Price" min={50} max={50} defaultValue={[50, 50]} />
    ),
    swapped: <Slider aria-label="Price" min={50} max={0} defaultValue={50} />,
    none: <Slider aria-label="Price" defaultValue={[]} />,
    "no value": <Slider aria-label="Price" min={20} max={80} value={[]} />,
  },
  "slider-field": {
    zero: <SliderField label="Zoom" min={0} max={0} />,
    same: <SliderField label="Zoom" min={50} max={50} value={50} />,
  },
  steps: {
    none: (
      <Steps current={1} aria-label="Sign up">
        {[]}
      </Steps>
    ),
    minimal: (
      <Steps current={1} layout="minimal" aria-label="Sign up">
        {[]}
      </Steps>
    ),
    line: (
      <Steps current={1} layout="line" aria-label="Sign up">
        {[]}
      </Steps>
    ),
    one: (
      <Steps current={1} aria-label="Sign up">
        <Step title="Your details" />
      </Steps>
    ),
  },
  "tab-bar": { none: <TabBar aria-label="Main">{[]}</TabBar> },
  table: {
    none: (
      <Table aria-label="Members">
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>{[]}</TableBody>
      </Table>
    ),
  },
  tabs: each(SIZES, (items) => (
    <Tabs defaultValue="one">
      <TabsList aria-label="Views">
        {items.map((item) => (
          <TabsTrigger key={item} value={item}>
            {item}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  )),
  "tabs-select": each(SIZES, (items) => (
    <Tabs defaultValue="one">
      <TabsSelect
        aria-label="Views"
        items={items.map((value) => ({ value, label: value }))}
      />
    </Tabs>
  )),
  "tag-group": { none: <TagGroup aria-label="Skills">{[]}</TagGroup> },
  "tag-input": { none: <TagInput aria-label="Tags" defaultValue={[]} /> },
  timeline: {
    none: <Timeline>{[]}</Timeline>,
    horizontal: <Timeline orientation="horizontal">{[]}</Timeline>,
  },
  "toggle-group": { none: <ToggleGroup aria-label="Style">{[]}</ToggleGroup> },
  toolbar: { none: <Toolbar aria-label="Tools">{[]}</Toolbar> },
  trace: { none: <Trace>{[]}</Trace> },
  "tree-view": {
    none: <TreeView aria-label="Files">{[]}</TreeView>,
    many: (
      <TreeView aria-label="Files" selectionMode="multiple" cascade>
        {[]}
      </TreeView>
    ),
  },
  "wheel-picker": each(SIZES, (items) => (
    <WheelPicker aria-label="Time">
      <WheelPickerColumn aria-label="Hour" options={items} />
    </WheelPicker>
  )),
}
