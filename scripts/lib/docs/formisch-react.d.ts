// Phần của Formisch 1.2 mà mẫu trong docs dùng tới (dự án không cài thư viện này). Mẫu đã chạy thử với bản thật.
import type {
  ChangeEventHandler,
  FocusEventHandler,
  FormHTMLAttributes,
  ReactElement,
} from "react"
import type { Schema } from "valibot"

/** ["title"], ["guests", 0, "email"]. */
type Path = readonly (string | number)[]
type At<T, Keys> = Keys extends readonly [infer Key, ...infer Rest]
  ? At<Step<T, Key>, Rest>
  : T
type Step<T, Key> = Key extends keyof T ? T[Key] : never
type Row<T> = T extends readonly (infer Item)[] ? Item : never

type Store<Values> = {
  _values: Values
  isSubmitting: boolean
  isDirty: boolean
}
/** Thẻ của ô mà Formisch tự đưa con trỏ tới được. */
type Box = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
type Problems = [string, ...string[]]
type When = "initial" | "touch" | "input" | "change" | "blur" | "submit"

export declare function useForm<Values>(options: {
  schema: Schema<Values>
  initialInput?: { [Name in keyof Values]?: Values[Name] }
  validate?: When
  revalidate?: Exclude<When, "initial">
}): Store<Values>

export declare function Form<Values>(
  props: Omit<FormHTMLAttributes<HTMLFormElement>, "onSubmit"> & {
    of: Store<Values>
    onSubmit: (values: Values) => void | Promise<void>
  }
): ReactElement

export declare function Field<Values, const Keys extends Path>(props: {
  of: Store<Values>
  path: Keys
  children: (field: {
    input: At<Values, Keys>
    errors: Problems | null
    onChange: (value: At<Values, Keys> | undefined) => void
    props: {
      name: string
      ref: (element: Box | null) => void
      onFocus: FocusEventHandler
      onBlur: FocusEventHandler
      onChange: ChangeEventHandler<Box>
    }
  }) => ReactElement
}): ReactElement

export declare function FieldArray<Values, const Keys extends Path>(props: {
  of: Store<Values>
  path: Keys
  children: (rows: { items: string[]; errors: Problems | null }) => ReactElement
}): ReactElement

export declare function handleSubmit<Values>(
  form: Store<Values>,
  onValid: (values: Values) => void | Promise<void>
): () => Promise<void>
export declare function focus<Values>(
  form: Store<Values>,
  options: { path: Path }
): void

export declare function reset<Values>(
  form: Store<Values>,
  options?: { initialInput?: Partial<Values>; keepInput?: boolean }
): void
export declare function setErrors<Values>(
  form: Store<Values>,
  options: { path?: Path; errors: Problems | null }
): void
export declare function insert<Values, const Keys extends Path>(
  form: Store<Values>,
  options: {
    path: Keys
    at?: number
    initialInput?: Row<At<Values, Keys>>
  }
): void
export declare function remove<Values>(
  form: Store<Values>,
  options: { path: Path; at: number }
): void
