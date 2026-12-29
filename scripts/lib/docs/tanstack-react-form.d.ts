// Phần của TanStack Form 1.33 mà mẫu trong docs dùng tới (dự án không cài thư viện này). Mẫu đã chạy thử với bản thật.
import type { ReactNode } from "react"
import type { ZodType } from "zod"

/** "title", "guests[0].email". */
type Path<T> = T extends Date
  ? never
  : T extends readonly (infer Item)[]
    ? `[${number}]` | `[${number}].${Path<Item>}`
    : T extends object
      ? {
          [Key in keyof T & string]:
            | Key
            | (T[Key] extends readonly unknown[]
                ? `${Key}${Path<T[Key]>}`
                : `${Key}.${Path<T[Key]>}`)
        }[keyof T & string]
      : never

type At<T, Name> = Name extends `${infer Key}[${number}].${infer Rest}`
  ? At<Row<At<T, Key>>, Rest>
  : Name extends `${infer Key}.${infer Rest}`
    ? At<At<T, Key>, Rest>
    : Name extends keyof T
      ? T[Name]
      : never
type Row<T> = T extends readonly (infer Item)[] ? Item : never

type FormError = string | { message: string } | undefined
type Problem<Values> =
  { form?: string; fields: { [Name in Path<Values>]?: string } } | undefined

type FieldApi<Values, Name> = {
  name: Name
  state: {
    value: At<Values, Name>
    meta: { isValid: boolean; isTouched: boolean; errors: FormError[] }
  }
  handleChange: (value: At<Values, Name>) => void
  handleBlur: () => void
  pushValue: (value: Row<At<Values, Name>>) => void
  removeValue: (index: number) => void
}

export declare function revalidateLogic(options?: {
  mode?: "submit" | "blur" | "change"
  modeAfterSubmission?: "submit" | "blur" | "change"
}): { _logic: true }

export declare function useForm<Values>(options: {
  defaultValues: Values
  validationLogic?: ReturnType<typeof revalidateLogic>
  validators?: {
    onDynamic?: ZodType<{ [Name in keyof Values]: NonNullable<Values[Name]> }>
    onSubmitAsync?: (props: { value: Values }) => Promise<Problem<Values>>
  }
  onSubmit?: (props: { value: Values }) => void | Promise<void>
}): {
  Field: <Name extends Path<Values>>(props: {
    name: Name
    mode?: "value" | "array"
    children: (field: FieldApi<Values, Name>) => ReactNode
  }) => ReactNode
  Subscribe: <Part>(props: {
    selector: (state: {
      values: Values
      isSubmitting: boolean
      isDirty: boolean
    }) => Part
    children: (part: Part) => ReactNode
  }) => ReactNode
  handleSubmit: () => Promise<void>
  reset: (values?: Values) => void
}
