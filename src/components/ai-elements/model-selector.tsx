"use client"

import * as React from "react"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import { Button } from "@/registry/healing/ui/button"
import {
  Menu,
  MenuContent,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "@/registry/healing/ui/menu"
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
} from "@/registry/healing/ui/prompt-input"

const MODELS = [
  {
    value: "large",
    name: "Healing Large",
    description: "Best for hard, multi-step work",
  },
  {
    value: "medium",
    name: "Healing Medium",
    description: "Good for most tasks",
  },
  { value: "small", name: "Healing Small", description: "Fastest answers" },
]

/** Chọn mô hình ngay trong ô nhập: menu một lựa chọn, mỗi mục nói hợp với việc gì. */
export function ModelSelectorDemo() {
  const [model, setModel] = React.useState("medium")
  const current = MODELS.find((item) => item.value === model)
  return (
    <PromptInput className="max-w-(--width-xl)" onSubmit={() => {}}>
      <PromptInputTextarea />
      <PromptInputFooter>
        <PromptInputTools>
          <Menu>
            <MenuTrigger
              render={
                <Button
                  size="sm"
                  hierarchy="tertiary"
                  iconTrailing={<ChevronDownIcon />}
                  aria-label={`Model: ${current?.name}`}
                />
              }
            >
              {current?.name}
            </MenuTrigger>
            <MenuContent align="start">
              <MenuRadioGroup
                value={model}
                onValueChange={setModel}
                aria-label="Model"
              >
                {MODELS.map((item) => (
                  <MenuRadioItem
                    key={item.value}
                    value={item.value}
                    description={item.description}
                    closeOnClick
                  >
                    {item.name}
                  </MenuRadioItem>
                ))}
              </MenuRadioGroup>
            </MenuContent>
          </Menu>
        </PromptInputTools>
        <PromptInputSubmit />
      </PromptInputFooter>
    </PromptInput>
  )
}
