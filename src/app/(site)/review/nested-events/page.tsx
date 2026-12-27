"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import CircleQuestionIcon from "@healing-icons/react/outline/circle-question"
import DotsIcon from "@healing-icons/react/outline/dots"
import TrashIcon from "@healing-icons/react/outline/trash"

import { Button } from "@/registry/healing/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/registry/healing/ui/carousel"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/registry/healing/ui/input-group"
import {
  List,
  ListItem,
  ListItemActions,
  ListItemContent,
  ListItemTitle,
  ListSwipeAction,
} from "@/registry/healing/ui/list"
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
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"
import {
  Questionnaire,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireItem,
  QuestionnaireTitle,
} from "@/registry/healing/ui/questionnaire"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/registry/healing/ui/tabs"
import { TreeView, TreeViewItem } from "@/registry/healing/ui/tree-view"

const COUNTRIES = [
  { value: "vn", label: "Vietnam" },
  { value: "jp", label: "Japan" },
]

// Khung bọc nghe cú bấm, phím của phần bên trong. Khung nổi (Popover, Menu) nằm nơi khác trên trang nhưng vẫn là con trong cây React,
// nên sự kiện của nó cũng tới khung bọc. Dùng cho tests/nested-events.spec.ts.

function Help({ title }: { title: string }) {
  return (
    <Popover>
      <PopoverTrigger
        openOnHover
        render={
          <InputGroupButton
            icon={<CircleQuestionIcon />}
            accessibleLabel={`Help: ${title}`}
            tooltip={false}
          />
        }
      />
      <PopoverContent side="bottom" className="w-70 gap-xxs">
        <PopoverTitle>{title}</PopoverTitle>
        <PopoverDescription>
          Six characters, sent by a friend.
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  )
}

/** Khung nổi bạn tự dựng bằng createPortal: không có tabindex như khung của Base UI. */
function OwnPopup() {
  const [open, setOpen] = React.useState(false)
  return (
    <>
      <InputGroupButton
        icon={<CircleQuestionIcon />}
        accessibleLabel="Email rules"
        onClick={() => setOpen(true)}
      />
      {open &&
        createPortal(
          <p className="fixed top-4 left-4 z-50 bg-secondary p-xl text-sm">
            Work email only
          </p>,
          document.body
        )}
    </>
  )
}

function Options() {
  return (
    <Menu>
      <MenuTrigger render={<Button size="sm" hierarchy="secondary" />}>
        Options
      </MenuTrigger>
      <MenuContent>
        <MenuItem>Edit</MenuItem>
        <MenuItem>Archive</MenuItem>
      </MenuContent>
    </Menu>
  )
}

function Slides() {
  return (
    <Carousel aria-label="Plans" className="w-full">
      <CarouselContent>
        <CarouselItem>
          <div className="flex flex-col items-start gap-xl bg-secondary p-4xl">
            <Tabs defaultValue="monthly">
              <TabsList aria-label="Billing">
                <TabsTrigger value="monthly">Monthly</TabsTrigger>
                <TabsTrigger value="annual">Annual</TabsTrigger>
              </TabsList>
            </Tabs>
            <Options />
            <TreeView aria-label="Files">
              <TreeViewItem value="docs" label="Docs">
                <TreeViewItem value="intro" label="Intro" />
              </TreeViewItem>
            </TreeView>
          </div>
        </CarouselItem>
        <CarouselItem>
          <div className="bg-secondary p-4xl">Second</div>
        </CarouselItem>
      </CarouselContent>
      <div className="flex gap-md">
        <CarouselPrevious />
        <CarouselNext />
      </div>
    </Carousel>
  )
}

function Questions() {
  return (
    <Questionnaire items={[{ name: "goal" }]} shortcuts>
      <QuestionnaireItem name="goal">
        <QuestionnaireTitle>What should we build?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="shop">A shop</QuestionnaireChoice>
          <QuestionnaireChoice value="blog">A blog</QuestionnaireChoice>
        </QuestionnaireChoices>
        <Help title="Which one?" />
      </QuestionnaireItem>
    </Questionnaire>
  )
}

function SwipeRow() {
  return (
    <List aria-label="Files">
      <ListItem
        trailingActions={
          <ListSwipeAction icon={<TrashIcon />} label="Delete" tone="danger" />
        }
      >
        <ListItemContent>
          <ListItemTitle>Report.pdf</ListItemTitle>
        </ListItemContent>
        <ListItemActions>
          <Options />
        </ListItemActions>
      </ListItem>
    </List>
  )
}

function Messages() {
  return (
    <div className="flex flex-col gap-3xl">
      {["Lan", "Minh"].map((name) => (
        <Message
          key={name}
          name={name}
          time="09:41"
          actions={
            <MessageActions aria-label={`Actions for ${name}`}>
              <Menu>
                <MenuTrigger
                  render={
                    <MessageAction icon={<DotsIcon />} accessibleLabel="More" />
                  }
                />
                <MenuContent>
                  <MenuItem>Edit</MenuItem>
                  <MenuItem>Archive</MenuItem>
                </MenuContent>
              </Menu>
            </MessageActions>
          }
        >
          Is the checkout ready? <a href="#design">Design file</a>
        </Message>
      ))}
    </div>
  )
}

export default function NestedEventsReview() {
  return (
    <div className="flex max-w-80 flex-col gap-10xl p-4xl">
      <h1 className="text-xl font-semibold text-primary">Nested events</h1>
      <InputGroup>
        <InputGroupInput aria-label="Code" />
        <InputGroupAddon align="inline-end">
          <Help title="Referral code" />
        </InputGroupAddon>
      </InputGroup>
      <Field>
        <FieldLabel>
          Tax number
          <Help title="Tax number" />
        </FieldLabel>
        <Input />
      </Field>
      <Field>
        <FieldLabel>
          Country
          <Help title="Country" />
        </FieldLabel>
        <Select items={COUNTRIES}>
          <SelectTrigger>
            <SelectValue placeholder="Select a country" />
          </SelectTrigger>
          <SelectContent>
            {COUNTRIES.map((country) => (
              <SelectItem key={country.value} value={country.value}>
                {country.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <InputGroup>
        <InputGroupAddon>
          <Checkbox aria-label="Notify me" />
        </InputGroupAddon>
        <InputGroupInput aria-label="Email" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            icon={<TrashIcon />}
            accessibleLabel="Clear email"
          />
          <OwnPopup />
        </InputGroupAddon>
      </InputGroup>
      <Slides />
      <Questions />
      <SwipeRow />
      <Messages />
    </div>
  )
}
