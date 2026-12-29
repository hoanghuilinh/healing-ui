// Phần của zod 4.6 mà mẫu trong docs dùng tới (dự án không cài thư viện này). Mẫu đã chạy thử với bản thật.
export interface ZodType<Output> {
  _output: Output
}

interface ZodString extends ZodType<string> {
  min(length: number, message?: string): ZodString
  regex(pattern: RegExp, message?: string): ZodString
}

interface ZodArray<Item> extends ZodType<Item[]> {
  min(length: number, message?: string): ZodArray<Item>
  max(length: number, message?: string): ZodArray<Item>
}

type Shape = Record<string, ZodType<unknown>>

/** message: câu lỗi khi giá trị không đúng kiểu, kể cả khi còn trống. */
export declare function string(message?: string): ZodString
export declare function email(message?: string): ZodType<string>
declare function pick<const Values extends readonly string[]>(
  values: Values,
  message?: string
): ZodType<Values[number]>
export { pick as enum }
export declare function boolean(message?: string): ZodType<boolean>
export declare function date(message?: string): ZodType<Date>
export declare function array<Item>(item: ZodType<Item>): ZodArray<Item>
export declare function object<Fields extends Shape>(
  fields: Fields
): ZodType<{ [Name in keyof Fields]: Fields[Name]["_output"] }>
