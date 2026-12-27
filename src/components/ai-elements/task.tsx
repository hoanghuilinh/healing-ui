import FileIcon from "@healing-icons/react/outline/file"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import PenIcon from "@healing-icons/react/outline/pen"
import { SpinnerGraphic } from "@/registry/healing/ui/spinner"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/registry/healing/ui/trace"

const FILES = ["src/theme/tokens.ts", "src/app/layout.tsx"]

/** Một việc gồm nhiều thao tác: dòng tóm tắt là việc, bên trong là thao tác và tệp đã đụng tới. */
export function TaskDemo() {
  return (
    <Trace>
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <MagnifierIcon />
            </TraceIcon>
            <TraceTitle>Found where the theme is set</TraceTitle>
            <TraceDescription>{FILES.length} files</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <Trace>
            {FILES.map((file) => (
              <TraceLine key={file}>
                <TraceIcon>
                  <FileIcon />
                </TraceIcon>
                <TraceTitle>Read {file}</TraceTitle>
              </TraceLine>
            ))}
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine status="running">
            <TraceIcon>
              <SpinnerGraphic size="inline" />
            </TraceIcon>
            <TraceTitle>Adding the dark theme</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <Trace>
            <TraceLine>
              <TraceIcon>
                <PenIcon />
              </TraceIcon>
              <TraceTitle>Edited src/theme/tokens.ts</TraceTitle>
              <TraceDescription>+24 / -3</TraceDescription>
            </TraceLine>
            <TraceLine status="running">
              <TraceIcon>
                <PenIcon />
              </TraceIcon>
              <TraceTitle>Editing src/app/layout.tsx</TraceTitle>
            </TraceLine>
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  )
}
