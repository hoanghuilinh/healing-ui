// Phần của React Hook Form 7.94 mà mẫu trong docs dùng tới (dự án không cài thư viện này). Mẫu đã chạy thử với bản thật.
import type { ReactElement, SubmitEvent } from "react"

/** "title", "guests.0.email". */
type Path<T> = T extends Date
  ? never
  : T extends readonly (infer Item)[]
    ? `${number}` | `${number}.${Path<Item>}`
    : T extends object
      ? {
          [Key in keyof T & string]: Key | `${Key}.${Path<T[Key]>}`
        }[keyof T & string]
      : never

type At<T, Name> = Name extends `${infer Key}.${infer Rest}`
  ? At<Step<T, Key>, Rest>
  : Step<T, Name>
type Step<T, Key> = Key extends keyof T
  ? T[Key]
  : T extends readonly (infer Item)[]
    ? Item
    : never

export interface Resolver<Values> {
  _values: Values
}
interface Control<Values> {
  _values: Values
}
type FieldError = {
  message?: string
  /** Mọi câu lỗi, khi criteriaMode là "all". */
  types?: Record<string, string | string[] | boolean | undefined>
}

export declare function useForm<Values>(options: {
  resolver: Resolver<Values>
  defaultValues?: { [Name in keyof Values]?: Values[Name] }
  mode?: "onSubmit" | "onBlur" | "onChange" | "onTouched" | "all"
  reValidateMode?: "onSubmit" | "onBlur" | "onChange"
  criteriaMode?: "firstError" | "all"
  disabled?: boolean
}): {
  control: Control<Values>
  formState: { isSubmitting: boolean; isDirty: boolean }
  handleSubmit: (
    onValid: (values: Values) => void | Promise<void>
  ) => (event?: SubmitEvent) => Promise<void>
  reset: (values?: Partial<Values>) => void
  setError: (
    name: Path<Values> | "root",
    error: { message: string },
    options?: { shouldFocus: boolean }
  ) => void
  setFocus: (name: Path<Values>) => void
}

export declare function Controller<Values, Name extends Path<Values>>(props: {
  control: Control<Values>
  name: Name
  render: (props: {
    field: {
      name: Name
      value: At<Values, Name>
      disabled?: boolean
      onChange: (value: unknown) => void
      onBlur: () => void
      ref: (element: { focus: () => void } | null) => void
    }
    fieldState: { invalid: boolean; isTouched: boolean; error?: FieldError }
  }) => ReactElement
}): ReactElement

export declare function useFieldArray<
  Values,
  Name extends Path<Values>,
>(options: {
  control: Control<Values>
  name: Name
}): {
  fields: { id: string }[]
  append: (
    value: At<Values, Name> extends (infer Item)[] ? Item : never
  ) => void
  remove: (index: number) => void
}
