// Phần của @hookform/resolvers 7.0 mà mẫu trong docs dùng tới (dự án không cài thư viện này). Mẫu đã chạy thử với bản thật.
import type { Resolver } from "react-hook-form"
import type { ZodType } from "zod"

export declare function zodResolver<Values>(
  schema: ZodType<Values>
): Resolver<Values>
