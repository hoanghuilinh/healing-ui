import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/registry/healing/ui/hover-card"

type Citation = {
  number: number
  title: string
  site: string
  url: string
  quote: string
}

const CACHING: Citation = {
  number: 1,
  title: "HTTP caching",
  site: "developer.mozilla.org",
  url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching",
  quote: "Reusing a stored response saves a full trip to the server.",
}
const IMAGES: Citation = {
  number: 2,
  title: "Image component",
  site: "nextjs.org",
  url: "https://nextjs.org/docs/app/api-reference/components/image",
  quote: "Optimized images are stored and served until they expire.",
}

/** Số trích dẫn là liên kết thật tới nguồn; rê chuột hoặc focus thì xem trước. Chạm trên điện thoại mở thẳng nguồn. */
function InlineCitation({ number, title, site, url, quote }: Citation) {
  return (
    <HoverCard>
      <HoverCardTrigger
        href={url}
        target="_blank"
        rel="noreferrer"
        aria-label={`Source ${number}: ${title} (opens in a new tab)`}
        className="relative mx-xxs rounded-sm bg-tertiary px-sm py-xxs text-xs font-medium text-secondary tabular-nums forced-edge outline-none after:absolute after:-inset-1 hover:bg-quaternary focus-visible:shadow-focus-ring"
      >
        {number}
      </HoverCardTrigger>
      <HoverCardContent className="flex flex-col gap-xs text-sm">
        <p className="font-semibold text-primary">{title}</p>
        <p className="text-tertiary">{site}</p>
        <p className="pt-xs text-secondary">{quote}</p>
      </HoverCardContent>
    </HoverCard>
  )
}

export function InlineCitationDemo() {
  return (
    <p className="text-md text-secondary">
      A stored response skips the trip to the server
      <InlineCitation {...CACHING} />, and optimized images stay stored until
      they expire
      <InlineCitation {...IMAGES} />.
    </p>
  )
}
