import CheckIcon from "@healing-icons/react/outline/check"
import FileIcon from "@healing-icons/react/outline/file"
import PencilIcon from "@healing-icons/react/outline/pencil"
import RefreshIcon from "@healing-icons/react/outline/refresh"

import { Marker, MarkerContent, MarkerIcon } from "@/registry/healing/ui/marker"
import { SpinnerGraphic } from "@/registry/healing/ui/spinner"

export function MarkerVariantsDemo() {
  return (
    <div className="flex w-full max-w-120 flex-col gap-3xl">
      <Marker>
        <MarkerIcon>
          <CheckIcon />
        </MarkerIcon>
        <MarkerContent>Explored 4 files</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerIcon>
          <PencilIcon />
        </MarkerIcon>
        <MarkerContent>Edited checkout-form.tsx</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>Today</MarkerContent>
      </Marker>
    </div>
  )
}

export function MarkerStatusDemo() {
  return (
    <Marker role="status" className="max-w-120">
      <MarkerIcon>
        <SpinnerGraphic size="inline" />
      </MarkerIcon>
      <MarkerContent>Compacting conversation</MarkerContent>
    </Marker>
  )
}

export function MarkerLinkDemo() {
  return (
    <div className="flex w-full max-w-120 flex-col gap-3xl">
      <Marker render={<a href="#link-button" />}>
        <MarkerIcon>
          <FileIcon />
        </MarkerIcon>
        <MarkerContent>View the pull request</MarkerContent>
      </Marker>
      <Marker render={<button type="button" />}>
        <MarkerIcon>
          <RefreshIcon />
        </MarkerIcon>
        <MarkerContent>Restore to this point</MarkerContent>
      </Marker>
    </div>
  )
}
