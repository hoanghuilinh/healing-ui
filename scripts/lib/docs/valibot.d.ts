// Phần của Valibot 1.6 mà mẫu trong docs dùng tới (dự án không cài thư viện này). Mẫu đã chạy thử với bản thật.
export interface Schema<Output> {
  _output: Output
}
interface Rule<Input> {
  _rule: (input: Input) => void
}

/** message: câu lỗi khi giá trị không đúng kiểu, kể cả khi còn trống. */
export declare function string(message?: string): Schema<string>
export declare function picklist<const Values extends readonly string[]>(
  values: Values,
  message?: string
): Schema<Values[number]>
export declare function boolean(message?: string): Schema<boolean>
export declare function date(message?: string): Schema<Date>
export declare function array<Item>(item: Schema<Item>): Schema<Item[]>
export declare function object<Fields extends Record<string, Schema<unknown>>>(
  fields: Fields
): Schema<{ [Name in keyof Fields]: Fields[Name]["_output"] }>
export declare function pipe<Output>(
  schema: Schema<Output>,
  ...rules: Rule<NoInfer<Output>>[]
): Schema<Output>

type Sized = string | readonly unknown[]
export declare function minLength(length: number, message?: string): Rule<Sized>
export declare function maxLength(length: number, message?: string): Rule<Sized>
export declare function regex(pattern: RegExp, message?: string): Rule<string>
export declare function email(message?: string): Rule<string>
