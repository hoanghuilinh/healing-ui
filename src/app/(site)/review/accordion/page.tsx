import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  type AccordionSize,
  type AccordionType,
} from "@/registry/healing/ui/accordion"

import spec from "../../../../../scripts/review/accordion.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/accordion.json.
// Figma rộng 640, 3 mục "Title", mục đầu mở với chữ mẫu.
const TEXT = "Content text goes here. It can wrap onto more lines when the content needs more room to fit well."

export default function AccordionReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <Accordion
              key={i}
              type={v.type as AccordionType}
              size={v.size as AccordionSize}
              defaultValue={["a"]}
              className="w-160"
            >
              {["a", "b", "c"].map((k) => (
                <AccordionItem key={k} value={k}>
                  <AccordionTrigger>Title</AccordionTrigger>
                  <AccordionContent>{TEXT}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ))}
        </div>
      ))}
    </div>
  )
}
