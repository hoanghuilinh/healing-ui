"use client"

import * as React from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"
import { mergeProps } from "@base-ui/react/merge-props"

import { attach, isClosing, tabStops } from "@/registry/healing/lib/tab-stops"

// Field (Base UI) coi mọi ô nhập bên trong là một: cùng id, cùng tên đọc là nhãn của Field, ô gắn vào sau cùng là ô gửi giá trị. Đúng
// khi Field có một ô. Component nhiều phần (sao chấm điểm, nhóm lựa chọn, ngày kèm giờ, lịch) thì phải nói rõ từng phần là gì:
// - FieldPart: một lựa chọn trong nhóm, có id và tên riêng.
// - FieldSide: ô phụ (chọn tháng trong lịch, chọn đơn vị cạnh số tiền), đứng ngoài Field.
// - FieldOwner: cả component là một ô của Field: một giá trị, một nhãn, một dòng gợi ý hoặc lỗi. Ô có sẵn của Healing đặt bên trong
//   (Select, Checkbox, nhóm lựa chọn...) tự hiểu mình là ô phụ; ô lấy thẳng từ Base UI thì bọc FieldSide.
// Ngoài Field thì không phần nào đổi gì. Cả ba không thêm phần tử nào vào trang.

type FieldScope = {
  /**
   * field: thẳng trong Field · item: trong FieldItem · choices: trong RadioGroup, CheckboxGroup · choice: FieldItem trong hai nhóm đó ·
   * nested: trong InputGroupAddon hoặc trong một component nhiều phần · side: trong FieldSide.
   */
  kind: "field" | "item" | "choices" | "choice" | "nested" | "side"
  disabled: boolean
  /** Form vừa nhập lại: trong lượt vẽ đó không ô nào kiểm lại giá trị của mình (Field ghi vì sao). */
  calm: boolean
  /** Báo cho nhãn: ô của Field là một nhóm, bấm nhãn thì đưa focus vào nhóm chứ không chọn gì. Trả về hàm thôi báo. */
  addGroup: () => () => void
  /**
   * Báo cho Field: có một Field nữa nằm bên trong (của ô phụ, của component nhiều phần), đây là lệnh kiểm của nó. Form nhập lại thì
   * Field bỏ lỗi của cả hai. Trả về hàm thôi báo.
   */
  addInner: (check: () => void) => () => void
  /** Câu lỗi ô đang tự báo (viền đỏ vì chữ gõ vào không đọc được): Field hiện ngay, không đợi lúc gửi. Rỗng là hết. */
  report: (problem: string) => void
}

/** Chỗ đứng trong Field gần nhất; null khi ở ngoài mọi Field. */
const FieldScopeContext = React.createContext<FieldScope | null>(null)

/** Vùng con của Field (các lựa chọn, phần đi kèm ô nhập): giữ mọi thứ của Field, chỉ đổi loại. */
function FieldZone({
  kind,
  children,
}: {
  kind: "choices" | "nested"
  children: React.ReactNode
}) {
  const scope = React.useContext(FieldScopeContext)
  const zone = React.useMemo(() => scope && { ...scope, kind }, [scope, kind])
  return (
    <FieldScopeContext.Provider value={zone}>
      {children}
    </FieldScopeContext.Provider>
  )
}

/** Khoá bởi chính component hoặc bởi Field, FieldSet bên ngoài: cho nút, chữ mà Base UI không tự khoá. */
function useFieldDisabled(disabled?: boolean) {
  const scope = React.useContext(FieldScopeContext)
  return !!disabled || !!scope?.disabled
}

/** Component là một nhóm (không có một ô duy nhất để nhãn trỏ tới): gọi hook này để nhãn của Field biết. */
function useFieldGroup(active: boolean | undefined = true) {
  const scope = React.useContext(FieldScopeContext)
  const addGroup =
    scope?.kind === "field" || scope?.kind === "item"
      ? scope.addGroup
      : undefined
  React.useLayoutEffect(
    () => (active ? addGroup?.() : undefined),
    [active, addGroup]
  )
}

/** Ref cho Field nằm bên trong: để Field bên ngoài gọi được lệnh kiểm của nó. */
function useInnerActions(scope: FieldScope | null) {
  const actions = React.useRef<FieldPrimitive.Root.Actions>(null)
  const addInner = scope?.addInner
  React.useLayoutEffect(
    () => addInner?.(() => actions.current?.validate()),
    [addInner]
  )
  return actions
}

/** Một lựa chọn trong nhóm (một ngôi sao, một đoạn, một ô màu): id và tên riêng thay vì dùng chung của Field. */
function FieldPart({ children }: { children: React.ReactNode }) {
  const scope = React.useContext(FieldScopeContext)
  if (!scope) return children
  return (
    <FieldPrimitive.Item
      disabled={scope.disabled}
      render={() => <>{children}</>}
    />
  )
}

/** Chỗ mà ô có sẵn của Healing không thể là ô của Field: trong InputGroupAddon, component nhiều phần, nhóm lựa chọn. */
const APART: Record<"entry" | "box", FieldScope["kind"][]> = {
  entry: ["nested", "choices", "choice"],
  // Checkbox, Switch trong một FieldItem của nhóm thì chính là lựa chọn đó.
  box: ["nested", "choices"],
}

/**
 * Ô phụ đứng ngoài Field: không lấy id, tên của Field, không gửi giá trị thay ô chính. Gợi ý của Field vẫn được đọc kèm, Field khoá
 * thì ô này cũng khoá. Mỗi ô phụ một FieldSide. auto là cho ô có sẵn tự bọc mình: chỉ tách ở những chỗ ghi trong APART.
 */
function FieldSide({
  auto,
  children,
}: {
  auto?: keyof typeof APART
  children: React.ReactNode
}) {
  const scope = React.useContext(FieldScopeContext)
  const disabled = !!scope?.disabled
  const calm = !!scope?.calm
  const actions = useInnerActions(scope)
  const side = React.useMemo(
    () =>
      scope && {
        ...scope,
        kind: "side" as const,
        addGroup: () => () => undefined,
      },
    [scope]
  )
  if (!scope || (auto && !APART[auto].includes(scope.kind))) return children
  return (
    <FieldPrimitive.Root
      disabled={disabled}
      validationMode={calm ? "onBlur" : undefined}
      actionsRef={actions}
      render={() => (
        <FieldScopeContext.Provider value={side}>
          {children}
        </FieldScopeContext.Provider>
      )}
    />
  )
}

/** Phần đầu tiên trong khung dừng được bằng phím Tab và đang nhìn thấy: nơi đưa focus tới khi bấm nhãn của một nhóm. */
function firstStop(box: Element | null, selector?: string) {
  return (box ? tabStops(box, selector) : []).find(
    (el) => !el.matches("[data-disabled]")
  )
}

/**
 * Ref cho khung của một nhóm (các lựa chọn, sao, thanh trượt, lịch): vẫn là phần tử của khung như cũ, chỉ khác là gọi focus() thì đi
 * tiếp vào phần bên trong mà bấm nhãn cũng tới. Khung không tự nhận focus được, nên để nguyên thì thư viện form (React Hook Form gọi
 * ref.focus(), nơi khác tìm [aria-invalid=true] rồi gọi focus()) không đưa được người dùng tới chỗ còn lỗi, và cũng không báo gì.
 * find là phần nhận focus; mặc định là phần đầu tiên dừng được bằng phím Tab.
 */
function useGroupRef<T extends HTMLElement>(
  ref: React.Ref<T> | undefined,
  find: (box: Element) => HTMLElement | null | undefined = firstStop
) {
  const target = React.useRef(find)
  React.useLayoutEffect(() => {
    target.current = find
  })
  return React.useCallback(
    (box: T | null) => {
      if (!box) return
      box.focus = (options) => {
        // Nơi dùng tự đặt tabIndex cho khung thì khung nhận focus như mọi phần tử.
        if (box.hasAttribute("tabindex"))
          HTMLElement.prototype.focus.call(box, options)
        else target.current(box)?.focus(options)
      }
      return attach(ref, box)
    },
    [ref]
  )
}

/**
 * onBlur của một nhóm: chỉ chạy khi focus rời cả nhóm. Trong React sự kiện blur của từng phần nổi lên tới khung, nên để nguyên thì đi
 * từ lựa chọn này sang lựa chọn kia, từ ô mã này sang ô kế, cũng bị tính là đã rời: form báo lỗi trong lúc người dùng còn đang điền.
 */
const onLeave = <E extends React.FocusEvent>(
  onBlur: ((event: E) => void) | undefined
) =>
  onBlur &&
  ((event: E) => {
    if (!event.currentTarget.contains(event.relatedTarget)) onBlur(event)
  })

type Frame = Pick<React.DOMAttributes<Element>, "onFocus" | "onBlur">

/**
 * Ô mất focus vì khung nổi chứa nó đang đóng, không phải vì người dùng rời ô: chữ đang gõ dở thì bỏ, đừng ghi. Chỉ Safari có lần mất
 * focus này: ở đó Base UI bỏ focus khỏi ô nhập ngay lúc khung bắt đầu đóng, đóng xong mới đưa về nút mở. Trình duyệt khác gỡ ô cùng
 * với khung.
 */
const leftByClosing = ({ type, target }: Event) =>
  type === "focusout" && isClosing(target as Element)

/**
 * Focus vừa rời một phần của ô: hẹn việc báo rời đi sang nhịp sau, nhưng xong trước cú bấm kế tiếp ở ngoài khung. Ngón tay chạm vào một
 * nút thì trình duyệt phát mousedown (focus rời ô), mouseup, click liền một mạch, chưa tới nhịp sau: chỉ hẹn giờ thì ô báo rời đi sau
 * khi nút Nhập lại đã xoá form, và câu lỗi hiện lên ngay trên form vừa xoá. Khung nổi đang đóng thì đợi tới khi focus đến một nơi: về
 * nút mở là còn ở trong ô. Trả về hàm huỷ hẹn.
 */
function soon(box: Element, left: Event, run: () => void) {
  const appointment = new AbortController()
  const { signal } = appointment
  const go = () => {
    appointment.abort()
    run()
  }
  let timer: ReturnType<typeof setTimeout> | undefined
  const next = () => {
    timer = setTimeout(go)
  }
  if (leftByClosing(left))
    window.addEventListener("focusin", next, {
      capture: true,
      once: true,
      signal,
    })
  else next()
  signal.addEventListener("abort", () => clearTimeout(timer))
  window.addEventListener(
    "click",
    ({ target }) => {
      if (!box.contains(target as Node)) go()
    },
    { capture: true, signal }
  )
  return () => appointment.abort()
}

/**
 * Như onLeave, cho component có phần nổi vẽ ở cuối trang (lịch, bảng màu, danh sách): không hỏi được focus sang phần nào bằng cách
 * nhìn cây DOM, nên đợi một nhịp, phần kia nhận focus thì huỷ. Đặt cả hai hàm trả về ở khung và ở phần nổi.
 */
function useLeave(onBlur: React.FocusEventHandler<HTMLElement> | undefined) {
  const latest = React.useRef(onBlur)
  React.useLayoutEffect(() => {
    latest.current = onBlur
  })
  /** Hàm huỷ việc báo rời đi đang hẹn. */
  const stay = React.useRef<() => void>(undefined)
  React.useEffect(() => () => stay.current?.(), [])
  return React.useMemo<Required<Frame>>(
    () => ({
      onFocus: () => stay.current?.(),
      onBlur: (event) => {
        // Đổi cửa sổ trình duyệt: phần tử vẫn đang focus, chưa phải là rời đi.
        if (document.activeElement === event.target) return
        stay.current?.()
        const box = event.currentTarget
        stay.current = soon(box, event.nativeEvent, () => {
          // React xoá currentTarget khi sự kiện đi qua xong: trả lại để nơi dùng đọc được như mọi onBlur khác.
          event.currentTarget = box
          latest.current?.(event as React.FocusEvent<HTMLElement>)
        })
      },
    }),
    []
  )
}

type PopupFieldLink = {
  frame: Frame
  setOnBlur: (onBlur: Frame["onBlur"]) => void
}

const PopupFieldContext = React.createContext<PopupFieldLink | null>(null)

/**
 * Nút mở và danh sách nổi của nó đứng ở hai component (Select, Combobox có nút mở) mà vẫn là một ô: đặt ở component gốc, bao cả hai.
 * onBlur viết ở nút mở chạy khi focus rời cả ô, không chạy lúc danh sách vừa mở ra và nhận focus.
 */
function PopupField({ children }: { children: React.ReactNode }) {
  const own = React.useRef<Frame["onBlur"]>(undefined)
  const frame = useLeave((event) => own.current?.(event))
  const link = React.useMemo<PopupFieldLink>(
    () => ({
      frame,
      setOnBlur: (onBlur) => {
        own.current = onBlur
      },
    }),
    [frame]
  )
  return (
    <PopupFieldContext.Provider value={link}>
      {children}
    </PopupFieldContext.Provider>
  )
}

/** Ở nút mở: nhận onFocus, onBlur của nơi dùng, trả về hai hàm đặt vào nút thay cho chúng. */
function usePopupTrigger(given: Frame): Frame {
  const link = React.useContext(PopupFieldContext)
  React.useLayoutEffect(() => link?.setOnBlur(given.onBlur))
  return link
    ? mergeProps<"div">(link.frame, { onFocus: given.onFocus })
    : given
}

/** Ở danh sách nổi: hai hàm đặt vào khung của nó. */
const usePopupFrame = () => React.useContext(PopupFieldContext)?.frame

type FieldAttributes = Pick<
  React.AllHTMLAttributes<Element>,
  "id" | "aria-label" | "aria-labelledby" | "aria-describedby" | "aria-invalid"
>

/** Của nút mở: luôn có id, để tên ghép được với chữ trên nút. */
type TriggerAttributes = FieldAttributes & { id: string }

type FieldLink = {
  /** true: component đang là ô của một Field. */
  linked: boolean
  /** Khoá bởi chính component hoặc bởi Field, FieldSet bên ngoài. */
  disabled: boolean
  /** Field đang có lỗi. */
  invalid: boolean
  /**
   * id mà nhãn trỏ tới, nhãn, gợi ý, lỗi: cho nút mở. Với group là cho khung: không có id (ở ô ẩn), không có aria-invalid (nhóm không
   * được mang; câu lỗi vẫn nằm trong aria-describedby). Ngoài Field thì là đúng những gì nơi dùng truyền vào.
   */
  attrs: FieldAttributes
  /**
   * Như attrs, cho nút mở mà chữ trên nút là giá trị (ngày, màu). Tên đọc gồm tên đặt từ ngoài (nhãn của Field, thẻ label trỏ tới
   * nút, aria-label) rồi tới phần chữ mang id textId. Bỏ trống textId thì phần sau là chính nút, khi đó nút phải có aria-label.
   */
  trigger: (textId?: string) => TriggerAttributes
  /** Như attrs, cho ô gõ chính: Input của Base UI đặt trong FieldSide. */
  typed: FieldAttributes & { render?: React.ReactElement }
  /** Ô ẩn mang giá trị, tên gửi form và câu lỗi, nơi form đưa focus tới khi còn lỗi: đặt thẳng trong khung, sau phần nhìn thấy. */
  input: React.ReactNode
  /** Đặt ở khung, và ở phần nổi nếu có: Field biết khi nào người dùng vào, ra khỏi cả component. */
  frame: Pick<React.DOMAttributes<Element>, "onFocus" | "onBlur" | "onKeyDown">
}

/** id và các aria-* là của nơi dùng: Field thêm nhãn, gợi ý của mình vào rồi trả lại trong attrs, typed. */
type FieldOwnerProps = FieldAttributes & {
  /**
   * Giá trị gửi theo form, dạng chữ; rỗng là chưa có. Bỏ trống: component không giữ giá trị (vùng chọn tệp, bánh xe), form không nhận
   * gì từ nó, Field chỉ nối nhãn, gợi ý và lỗi.
   */
  value?: string
  /** Chữ đang gõ dở hoặc gõ sai, chưa thành giá trị: Field nhận nó để bỏ câu lỗi cũ và kiểm lại khi người dùng gõ tiếp. */
  draft?: string
  name?: string
  /** Bắt buộc có giá trị. Chỉ có tác dụng trong Field. */
  required?: boolean
  disabled?: boolean
  /**
   * Phần nhận focus khi form đưa người dùng về đây vì còn lỗi, và khi bấm nhãn nếu là group; hàm nhận khung chứa ô ẩn. Mặc định là
   * phần mang id; với group là phần đầu tiên trong khung dừng được bằng phím Tab.
   */
  focus?: (box: Element | null) => HTMLElement | null | undefined
  /** Không có ô gõ hay nút chính (lịch, nhóm nút): nhãn trỏ tới ô ẩn, ô ẩn chuyển focus theo hàm focus ở trên. */
  group?: boolean
  /** Câu lỗi của chính component (chữ gõ sai, ngày cuối trước ngày đầu); rỗng là không có lỗi. */
  problem?: string
  /** Component đang tô đỏ vì problem: Field hiện câu đó ngay. Không đặt thì câu lỗi chờ tới lúc Field kiểm. */
  wrong?: boolean
  /** Ô ẩn (ngoài Field thì null): để đặt câu lỗi bằng setCustomValidity ngay trong sự kiện, trước khi Field đọc. */
  inputRef?: React.RefObject<HTMLInputElement | null>
  /** Giá trị có xuống dòng. */
  multiline?: boolean
  /** onBlur của nơi dùng: chạy một lần, khi focus rời cả component, kể cả phần nổi có đặt frame. */
  onBlur?: React.FocusEventHandler<HTMLElement>
  children: (link: FieldLink) => React.ReactElement
}

/** Nhãn nằm ở bất cứ đâu trên trang: chỉ biết được bằng cách đọc trang đã vẽ, server không biết. */
function readLabels(id: string, done: (ids: string) => void) {
  const button = document.getElementById(id)
  if (!(button instanceof HTMLButtonElement) || !button.labels.length) return
  const ids = Array.from(
    button.labels,
    (found, index) => (found.id ||= `${id}-label-${index}`)
  )
  done(ids.join(" "))
}

/** id của các thẻ label trỏ tới một nút: trình duyệt lấy chữ của nhãn làm tên nút, mất chữ trên nút tức là giá trị đang chọn. */
function useNativeLabel(id: string) {
  const [label, setLabel] = React.useState<string>()
  React.useLayoutEffect(() => readLabels(id, setLabel), [id])
  return label
}

/** Tên của nút mở: tên đặt từ ngoài rồi tới chữ trên nút. Không có tên nào thì trình duyệt tự lấy chữ trên nút. */
function triggerNames(id: string, names: FieldAttributes, label?: string) {
  const from = names["aria-labelledby"] ?? label ?? (names["aria-label"] && id)
  return (textId = id): TriggerAttributes => ({
    ...names,
    ...(from && { "aria-labelledby": `${from} ${textId}` }),
    id,
  })
}

/**
 * Nối một component nhiều phần với Field như một ô duy nhất. Các ô nhập, ô chọn bên trong (cả ở phần nổi) đều đặt trong FieldSide.
 * Đứng trong một lựa chọn của nhóm, trong InputGroupAddon, FieldSide hoặc ngoài Field thì component tự đứng riêng: chỉ viết input
 * hidden khi có name.
 */
function FieldOwner({
  id,
  value,
  draft = "",
  name,
  required,
  disabled: disabledProp,
  focus,
  group,
  problem,
  wrong,
  inputRef,
  multiline,
  onBlur,
  children,
  ...aria
}: FieldOwnerProps) {
  const scope = React.useContext(FieldScopeContext)
  const autoId = React.useId()
  const triggerId = id ?? autoId
  const nativeLabel = useNativeLabel(triggerId)
  const own = React.useRef<HTMLInputElement>(null)
  const ref = inputRef ?? own
  // Chỉ giữ thuộc tính có giá trị: với Base UI, truyền undefined là xoá mất nhãn, gợi ý của Field.
  const given: FieldAttributes = Object.fromEntries(
    Object.entries({ id, ...aria }).filter(
      ([, attribute]) => attribute !== undefined
    )
  )
  const disabled = useFieldDisabled(disabledProp)
  // Không có ô ẩn mang giá trị thì nhãn không có gì để trỏ tới: nó đưa focus vào nhóm như với RadioGroup.
  useFieldGroup(group && value === undefined)
  // Bên trong là một Field riêng, kể cả ở phần nổi: ô nào đặt vào đây cũng không gửi giá trị thay component. Ô có sẵn của Healing còn
  // tự tách khỏi nhau (kind nested) để mỗi ô có id riêng.
  const nested = React.useMemo<FieldScope | null>(
    () => scope && { ...scope, kind: "nested", disabled },
    [scope, disabled]
  )
  const innerActions = useInnerActions(scope)
  const leave = useLeave(onBlur)
  const draw = ({ frame, ...rest }: FieldLink) => {
    const link: FieldLink = {
      ...rest,
      frame: onBlur ? mergeProps<"div">(frame, leave) : frame,
    }
    return nested ? (
      <FieldPrimitive.Root
        disabled={disabled}
        validationMode={nested.calm ? "onBlur" : undefined}
        actionsRef={innerActions}
        render={() => (
          <FieldScopeContext.Provider value={nested}>
            {children(link)}
          </FieldScopeContext.Provider>
        )}
      />
    ) : (
      children(link)
    )
  }
  if (scope?.kind !== "field" && scope?.kind !== "item")
    return draw({
      linked: false,
      disabled,
      invalid: false,
      attrs: given,
      trigger: triggerNames(triggerId, given, nativeLabel),
      typed: id && scope ? { ...given, render: <input id={id} /> } : given,
      input: name ? (
        <input type="hidden" name={name} value={value} disabled={disabled} />
      ) : null,
      frame: {},
    })
  return (
    <FieldPrimitive.Control
      {...given}
      ref={ref}
      value={value === undefined ? undefined : value || draft}
      name={name}
      required={required}
      disabled={disabled}
      render={(control, state) => (
        <Linked
          control={control}
          disabled={state.disabled}
          elementRef={ref}
          focus={focus}
          group={group}
          problem={problem}
          wrong={wrong}
          multiline={multiline}
        >
          {draw}
        </Linked>
      )}
    />
  )
}

type LinkedProps = Pick<
  FieldOwnerProps,
  "focus" | "group" | "problem" | "wrong" | "multiline" | "children"
> & {
  control: React.ComponentProps<"input">
  disabled: boolean
  elementRef: React.RefObject<HTMLInputElement | null>
}

function Linked({
  control,
  disabled,
  elementRef,
  focus,
  group,
  problem,
  wrong,
  multiline,
  children,
}: LinkedProps) {
  const {
    ref,
    id,
    name,
    value,
    required,
    onChange,
    onFocus,
    onBlur,
    onKeyDown,
  } = control
  const inside = React.useRef(false)
  /** Hàm huỷ việc báo rời đi đang hẹn. */
  const stay = React.useRef<() => void>(undefined)
  React.useEffect(() => () => stay.current?.(), [])
  // Chạy trước phần xét lỗi của Field (thành phần cha), nên giá trị mới luôn đi cùng câu lỗi mới.
  React.useLayoutEffect(() => {
    if (problem !== undefined) elementRef.current?.setCustomValidity(problem)
  })
  const report = React.useContext(FieldScopeContext)?.report
  const told = wrong && !disabled ? problem : undefined
  React.useLayoutEffect(() => {
    if (!told) return undefined
    report?.(told)
    return () => report?.("")
  }, [told, report])
  const hasValue = value !== undefined
  const Tag = (
    hasValue ? (multiline ? "textarea" : "input") : "span"
  ) as "input"
  const names = {
    "aria-label": control["aria-label"],
    "aria-labelledby": control["aria-labelledby"],
    "aria-describedby": control["aria-describedby"],
    "aria-invalid": control["aria-invalid"],
  }
  const link: FieldLink = {
    linked: true,
    disabled,
    invalid: !!names["aria-invalid"],
    attrs: group ? { ...names, "aria-invalid": undefined } : { id, ...names },
    trigger: triggerNames(id!, names),
    // Đặt id thẳng ở thẻ input: Input của Base UI chỉ nhận id sau khi JavaScript chạy, HTML từ máy chủ sẽ có nhãn trỏ vào chỗ trống.
    typed: { ...names, render: <input id={id} /> },
    input: (
      <Tag
        ref={ref}
        {...(hasValue && {
          id: group ? id : undefined,
          name,
          value,
          required,
          disabled,
          onChange,
          autoComplete: "off",
        })}
        // Form đưa focus vào đây khi còn lỗi, như ô ẩn của Select; bấm nhãn của một group cũng vậy: chuyển tiếp tới phần nhìn thấy.
        onFocus={(event) => {
          const box = event.currentTarget.parentElement
          const target = focus
            ? focus(box)
            : group
              ? firstStop(box)
              : document.getElementById(id!)
          target?.focus()
          if (target instanceof HTMLInputElement) target.select()
        }}
        tabIndex={-1}
        aria-hidden="true"
        // Trình đọc không tới đây. Để nơi tìm ô lỗi bằng [aria-invalid=true] gặp được cả component không có ô gõ hay nút chính.
        aria-invalid={names["aria-invalid"]}
        className="sr-only"
      />
    ),
    frame: {
      onFocus: (event) => {
        stay.current?.()
        if (inside.current) return
        inside.current = true
        onFocus?.(event as React.FocusEvent<HTMLInputElement>)
      },
      onBlur: (event) => {
        // Đổi cửa sổ trình duyệt: phần tử vẫn đang focus, chưa phải là rời đi.
        if (document.activeElement === event.target) return
        stay.current?.()
        const leave = () => {
          inside.current = false
          onBlur?.({
            currentTarget: elementRef.current,
          } as React.FocusEvent<HTMLInputElement>)
        }
        // Phần vừa rời có chữ sai thì Field xét ngay. Không thì đợi một nhịp: người dùng có thể chỉ sang phần khác của component, kể
        // cả phần nổi, và onFocus của phần đó huỷ hẹn này.
        if (hasValue && elementRef.current?.validity.customError) leave()
        else stay.current = soon(event.currentTarget, event.nativeEvent, leave)
      },
      onKeyDown: ({ key, target, defaultPrevented }) => {
        if (key === "Enter" && target instanceof HTMLInputElement)
          onKeyDown?.({
            key,
            defaultPrevented,
            currentTarget: elementRef.current,
          } as React.KeyboardEvent<HTMLInputElement>)
      },
    },
  }
  return <Draw link={link}>{children}</Draw>
}

function Draw({
  link,
  children,
}: Pick<FieldOwnerProps, "children"> & { link: FieldLink }) {
  return children(link)
}

export {
  firstStop,
  FieldOwner,
  FieldPart,
  FieldScopeContext,
  FieldSide,
  FieldZone,
  leftByClosing,
  onLeave,
  PopupField,
  useFieldDisabled,
  useFieldGroup,
  useGroupRef,
  useLeave,
  usePopupFrame,
  usePopupTrigger,
}
export type { FieldLink, FieldOwnerProps, FieldScope }
