# Quy tắc giao diện Healing UI

Sửa file này trước, rồi mới code. Tách từ `docs/archive/healing-ui-khoi-dong_v04.md` (Phần B), 11/12/2026.

## B1. Token (v04: theo Code syntax có sẵn trong Figma)

- Figma có 16 collection: `0. Primitives`, `1. Brand` (10 mode màu brand), `2. Neutral` (5 mode), `3. Color` (502 biến, Light/Dark), `4.1 Spacing`, `4.2 Radius` (Default, Ultra rounded), `4.3 Width`, `4.4 Size`, `4.5 Motion`, `4.6 Tactile`, `4.7 Button`, `5. Breakpoint`, `6. Typography` (10 font), `7. Content` (Latin, Vietnamese, Japanese), và 2 collection `.Doc` (chỉ cho tài liệu, không sang code).
- **Tên biến CSS lấy đúng trường Code syntax (Web) của từng biến trong Figma**, không tự đặt. Từ 11/12/2026 mọi biến (trừ `.Doc` và `7. Content`) đều có Code syntax, không trùng. Quy luật đang dùng:
  - Màu (3. Color, 1. Brand, 2. Neutral, 0. Primitives): tiền tố `--color-`, `_` đổi thành `-`: `Colors/Text/text-primary` là `--color-text-primary`; `border-error_subtle` là `--color-border-error-subtle`; `Shadow/Brand/shadow-8` là `--color-shadow-brand-8`. Tiền tố `--color-` đúng namespace của Tailwind v4 nên sinh class tự động.
  - Kích thước: `--radius-sm`, `--button-radius-md`, `--fab-radius`, `--icon-size-xl`, `--font-family-body`, `--font-weight-body-regular`...
  - Script `tokens:build` đọc Code syntax từ JSON xuất ra; biến thiếu Code syntax thì dừng build và báo, không tự đặt tên.
  - Cách gọi class gọn hơn (ví dụ `text-primary` thay `text-text-primary`) do Claude đề xuất ở Giai đoạn 1, Linh duyệt; tên biến CSS giữ nguyên.
- Quy ước đặt tên giống Untitled UI (text-, bg-, fg-, border-, utility-*-100...). Untitled UI React là nguồn tham khảo chính khi đặt class Tailwind cho token.
- **Chủ đề nhiều trục bằng thuộc tính HTML** trên `<html>` hoặc một khung bất kỳ:
  - `data-theme="light|dark"` (collection 3. Color; `.dark` vẫn giữ để tương thích next-themes)
  - `data-brand="blue|orange|amber|yellow|lime|green|emerald|cyan|violet|rose"` (1. Brand)
  - `data-neutral="neutral|stone|taupe|mist|olive"` (2. Neutral)
  - `data-radius="default|ultra-rounded"` (4.2 Radius)
  - `data-font="inter|m-plus-2|geist-mono|tasa-orbiter|mona-sans|archivo|allo|fraunces|onest|bricolage-grotesque"` (6. Typography, 10 mode). Class `text-display-*` tự dùng font tiêu đề, không viết thêm `font-display`; muốn cỡ display mà giữ font thân bài thì thêm `font-body`.
  - 7. Content (Latin, Vietnamese, Japanese) chỉ là chữ mẫu trong file Figma, không sang code; chữ có sẵn của component đổi ngôn ngữ bằng `LabelsProvider`. Breakpoint (5. Breakpoint) bằng media query mobile trước: Tablet từ `--breakpoint-tablet` (768), Desktop từ `--breakpoint-desktop` (1024), hai biến trong 4.3 Width (thêm 11/12/2026). Biến BOOLEAN `show-on-desktop`, `show-on-compact` không sang CSS: dùng class `desktop:hidden`, `max-desktop:hidden`.
  - Effect style, text style không có Code syntax: tên code theo quy luật ở AI Guide spec 1 mục 8 (dòng `Code: …` cuối description; `--shadow-xs`, `--shadow-focus-ring`, `--blur-sm`; text style thành class `text-sm font-medium`).
- **Lớp alias shadcn mỏng** (chỉ để khung shadcn, Base UI chạy được; component Healing UI không dùng): `--background: var(--color-bg-primary)`, `--foreground: var(--color-text-primary)`, `--primary: var(--color-bg-brand-solid)`, `--border: var(--color-border-secondary)`, `--ring: var(--color-focus-ring)`... Bảng alias đầy đủ do Claude đề xuất ở Giai đoạn 1, Linh duyệt.
- **Token tự đủ (26/12/2026, Claude tự duyệt theo A13):** nạp `tokens.css` là có mọi thứ component cần ngoài Tailwind: biến thể `data-open:`, `data-checked:`… và `dark:`, kiểu nền của trang (nền, màu chữ, font, viền mặc định) nằm ở `base.css`; `--background`, `--foreground` đặt trong `aliases.css` vì create-next-app và shadcn đọc hai tên này. `src/app/globals.css` của website chỉ nạp Tailwind và token như một dự án cài về. Component cần thêm biến thể hay giá trị theme thì thêm vào `scripts/tokens-build.ts`, không thêm vào `globals.css`: người cài sẽ không có. `check:rules` so CSS của từng class ở hai bên, `registry:smoke` so lại trên một dự án vừa cài.
- **Token cấp component (chốt 11/12/2026):** `4.6 Tactile` (`--tactile-*`, 4 mode brand, gray, green, red) là token nội bộ của Tactile button, không phải token công khai:
  - Nằm ở file riêng `registry/healing/tokens/components/tactile.css`; không đưa vào `@theme` nên không sinh class Tailwind.
  - Mode của 4.6 Tactile thành thuộc tính `data-tactile-tone` trên chính component (không phải trục chủ đề toàn trang).
- **Style nút (11/12/2026, CS-011, CS-012; AI Guide spec 1 mục 5 "Style nút"):** họ nút, control và component chọn không dùng token riêng. Nền đậm: viền gradient trắng 12% sang 0% (lớp giả `::before` hoặc `border-image`, 2 px; control dưới 24 px 1 px) + `shadow-xs-skeuomorphic`; nền nhạt có viền: `border border-primary` (secondary-brand `border-brand-subtle`, danger `border-error-subtle`) + `shadow-xs-skeuomorphic`, disabled `shadow-xs`; secondary-subtle, tertiary phẳng; elevated `border-secondary` + `shadow-md`. Focus: `shadow-focus-ring-shadow-xs-skeuomorphic` (nền đậm, có viền), `shadow-focus-ring` (phẳng). Collection 4.7 Button (kẹo bóng) đã vào Archive.
- `tokens.css` sinh từ JSON, không viết tay. Biến `--color-*` khai báo trong `@theme` để Tailwind sinh class; giá trị đổi theo chủ đề đặt ở các khối `[data-theme]`, `[data-brand]`... (Claude đề xuất cấu trúc file ở Giai đoạn 1).
- Mỗi variable trong Figma nên có Code syntax (Web) trùng tên biến CSS, để Dev Mode hiện đúng token.

## B2. Cấm trong component

- Hex, `oklch()` viết tay, class màu Tailwind có sẵn (`text-blue-600`), `style={{ color }}`, viết `dark:` cho màu (token tự đổi).
- Làm nhạt chữ bằng `opacity-*`. Muốn chữ nhạt thì dùng token `text-tertiary` (`--color-text-tertiary`, alias shadcn `--muted-foreground`) đã đạt 4.5:1.
- Import icon từ bất kỳ đâu ngoài `@healing-icons/react`. `shadcn add` tự chèn `lucide-react`: đổi ngay. Mỗi icon một dòng, từ đường dẫn riêng của nó (B18).
- Chép component ra bản thứ hai để có biến thể mới. Thêm variant vào `cva` trong file gốc.
- Mọi ngoại lệ phải ghi vào file này kèm lý do.
- Ngoại lệ (11/12/2026, Button): `data-disabled:opacity-50` cho cả nút disabled (WCAG không đòi tương phản cho phần tử disabled; theo Figma). Icon trên nút nền đậm `opacity-60` (hover, active 70) theo Figma: icon đi kèm chữ nên chỉ trang trí, chữ vẫn đạt 4.5:1.
- Khoá thì mờ một lần (25/12/2026, thêm phần màu 26/12/2026): khung khoá đã `opacity-50` thì phần khoá bên trong (nút, ô màu, Select, thẻ) không mờ thêm, và các token màu khoá bên trong (`text-disabled`, `fg-disabled`…) trả về màu thường. Quy tắc nằm trong tokens (`dimOnce` ở `scripts/tokens-build.ts`), viết `disabled:opacity-50` như thường ở cả khung lẫn phần con. `opacity-*` dùng cho việc khác (hiện dần, icon 60% trên nút đậm) không bị đụng tới. Cách làm đủ: B14.
- Viền nút vẽ bằng lớp `::before` nằm trong nút (như stroke INSIDE của Figma), không dùng `border` (làm nút rộng thêm).

## B3. Ánh xạ Figma sang API component (đổi ở v03: theo Figma)

Figma là chuẩn cho tên component, property, giá trị (AI Guide spec 6 mục 34). Quy ước Figma ở spec 1 mục 1: property camelCase, giá trị kebab-case, boolean `false/true`.

| Figma | Code | Ví dụ |
|---|---|---|
| Variant property (`hierarchy`, `tone`, `size`, `type`...) | prop cùng tên, union cùng giá trị | `hierarchy: "primary" \| "secondary" \| "tertiary" \| ...`, `tone: "default" \| "danger"` |
| `state` default / hover / focused / active | CSS (`hover:`, `focus-visible:`, `active:`, `data-*` của Base UI) | Không thành prop |
| `state` disabled / loading, `invalid` | prop thật | `disabled`, `loading`, `invalid` (kèm `aria-invalid`) |
| Boolean `show*` | prop boolean cùng tên, hoặc tự hiện khi truyền nội dung | `showHint`, `showIconLeading` |
| Slot, instance swap (`iconLeading`, `actions`, `leading`) | prop `ReactNode` cùng tên, hoặc `children` | `<Button iconLeading={<IconPlus />}>Label</Button>` |
| Text property (`label`, `hint`, `description`...) | `children` cho nội dung chính, prop chuỗi cho phần phụ | `<Input label="Email" hint="..." />` |
| Instance lồng `.Label`, `.Hint text` | component con dùng chung `Label`, `HintText` | Mọi ô nhập dùng chung |
| Tên set ("Loading indicator") | PascalCase bỏ dấu cách (`LoadingIndicator`), file kebab-case (`loading-indicator.tsx`) | |

- Tên component giữ theo Figma; trang docs ghi "Tên khác" (shadcn, ngành) để dev tìm được. Bảng tên lệch ở F4.
- Chỗ nào Figma không chuyển được sang code (ví dụ trục variant chỉ là hình minh hoạ, padding để số thay biến) thì ghi `FIGMA_FEEDBACK.md`, không tự đặt tên khác trong code.
- Thứ tự giá trị trong union theo thứ tự trong Figma (spec 1 mục 4).

## B4. Trợ năng (mục tiêu: axe 0 lỗi, WCAG 2.2 AA)

- Mọi phần tử tương tác có focus ring nhìn thấy được, dùng token `focus-ring` (`--color-focus-ring`, alias shadcn `--ring`); trên nền đậm dùng `focus-ring-inverse`, lỗi dùng `focus-ring-error` (theo effect style `Focus rings/*` của Figma).
- Vùng chạm tối thiểu 24x24px (khuyến nghị 44x44px trên cảm ứng). Hình nhỏ hơn thì mở rộng vùng bấm bằng lớp `after`, riêng màn cảm ứng rộng thêm bằng `pointer-coarse:after:` (mẫu: Message action, Help icon); hai vùng cạnh nhau không đè lên nhau.
- Tiêu đề trong docs không nhảy cấp. Khung code, bảng cuộn được thì có `tabIndex={0}`.
- Tôn trọng `prefers-reduced-motion`. Trong JavaScript dùng `smoothScroll()`, `reducedMotion()`, `useReducedMotion()` của `lib/media-query`, không tự gọi `matchMedia` hay viết `behavior: "smooth"` (check:rules chặn).
- Component nhập liệu nhiều phần dùng `lib/field-scope` (25/12/2026): `FieldOwner` cho component giữ giá trị (nút mở lịch, bảng màu), `FieldSide` cho ô gõ, `FieldPart` cho phần có tên riêng, `useFieldDisabled` để khoá theo Field và FieldSet. Component mới thêm một ô vào `src/app/(site)/review/field-controls/cases.tsx` và một dòng vào `tests/field-controls.spec.ts`: test tự kiểm tên, gợi ý, bấm nhãn, giá trị gửi, khoá, lỗi, bắt buộc.
- `aria-label`, `aria-describedby` đặt lên component phải tới phần người dùng chạm vào, không nằm ở `div` bọc ngoài (TypeScript không báo).
- Đọc phần tử người dùng đưa vào (`render`, `icon`, `control`) thì qua `lib/element` (25/12/2026): `toElement`, `withDefaults`, `isLinkElement`. Phần tử tạo ở Server Component có lúc nằm trong vỏ "lazy", gọi thẳng `isValidElement`, `cloneElement` là sai tuỳ lần build (check:rules chặn). `React.Children.map`, `forEach`, `toArray` đã tự mở vỏ.
- Nút mà chữ trên nút là giá trị (ngày, màu): tên đọc gồm cả nhãn và giá trị. Thẻ label hoặc `aria-label` trên nút thay mất chữ của nút.
- Chữ nhìn thấy trên nút phải có trong tên nút (WCAG 2.5.3; axe tính cả chữ nằm trong `aria-hidden` khi nút có `aria-label`). Nút chỉ có avatar chữ viết tắt: Avatar `aria-hidden`, tên viết trong `sr-only`, không `aria-label`. Số đếm hiện "99+" thì tên cũng ghi "99+" (26/12/2026).
- Câu hướng dẫn theo loại màn hình: `pointer-fine:` ("Hover…") và cảm ứng ("Tap…").
- `role="toolbar"` là lời hứa có phím mũi tên và một điểm dừng Tab cho cả hàng (26/12/2026). Hàng nút biết trước nội dung: dùng Toolbar. Khe nhận nội dung bất kỳ (thao tác của tin): `onKeyDown` gọi `toolbarKeys` của `lib/tab-stops` sau hàm của nơi dùng. Còn lại: `role="group"` (check:rules chặn).
- Bấm bằng bàn phím mà nút bị khoá hay biến mất thì focus không được rơi về đầu trang (26/12/2026). Nút trong component vẽ qua `ButtonRoot` (`ui/button-root`), không viết thẻ `<button>` riêng: nền chung này giữ focus lúc nút bị khoá và đưa focus sang điểm dừng gần nhất lúc nút biến mất hay bị ẩn. Control khác mà bấm xong có thể biến mất (Checkbox, Switch, dòng của List) thì gắn ref của `useKeepFocus` (`lib/tab-stops`). `check:rules` chặn thẻ `<button>`; nút chỉ đổi trạng thái tại chỗ thì xem xong mới thêm tệp vào `BUTTON_STAYS`. Tình huống mới thêm vào `/review/keep-focus` và `tests/keep-focus.spec.ts`.
- Nơi dùng chỉ tự chuyển focus khi có chỗ hợp hơn điểm dừng gần nhất, ví dụ ô nhập sau khi gửi tin. Cả khung nhìn đổi (bước mới, trang kết quả) thì đưa focus tới tiêu đề mới.
- Safari không đưa focus vào nút, link, checkbox khi bấm chuột hay chạm, trừ khi phần tử có `tabindex` (`ButtonRoot` có sẵn). Nút chỉ hiện lúc ô bên cạnh có focus sẽ biến mất trước khi nhận cú chạm. Gặp loại này thì thử bằng `safariFocus(page)` của `tests/safari-focus.ts` (26/12/2026).
- `finalFocus` của khung nổi viết dạng hàm và hỏi `focusIsFree()` của `lib/tab-stops` trước (check:rules chặn). Khung đóng mất vài trăm mili giây; trong lúc đó người dùng đã bấm sang ô khác thì không được kéo focus về (26/12/2026).
- Bài học từ Healing Icons viết cho Radix; với Base UI phải kiểm lại bằng axe, không chép nguyên cách sửa:
  - Tabs: mọi tab phải có panel tương ứng để `aria-controls` đúng (Radix cần `forceMount`; Base UI kiểm tra prop tương đương).
  - Nút bật tắt trong Popover dùng `aria-pressed`, không `role="radio"`.

## B5. Definition of Done cho một component

1. Đủ variant, size, state như Figma; lệch chỗ nào ghi rõ trong trang docs.
2. Chỉ dùng token; qua kiểm tra A7.
3. Keyboard đúng chuẩn APG, focus ring hiện.
4. Trang docs: demo mọi variant, bảng props, ví dụ code copy được, ghi chú a11y, link node Figma.
5. Chụp 375px và 1280px, sáng và tối; axe 0 lỗi.
6. Có trong `registry.json`; cập nhật `docs/figma-map.md` và changelog.
7. Linh duyệt bằng mắt qua trang duyệt.

## B6. Bảng "việc gì dùng component nào"

(Lấy theo AI Guide spec 6 mục "Khi thiết kế màn hình bằng Healing UI" và description từng set. Ví dụ: một màn hình chỉ một Button `hierarchy="primary"`; hành động phá huỷ dùng `tone="danger"`; Tooltip cho Icon button; Toast cho thông báo ngắn; Modal cho xác nhận chặn; Popover cho nội dung phụ không chặn.)

## B7. Docs site

- Ngôn ngữ: tiếng Anh mặc định, có bản tiếng Việt (đã chốt 11/12/2026). Tên component, prop, token luôn tiếng Anh ở cả hai bản.
- Mỗi trang component có nhãn trạng thái: Planned / Aligned / Stable (xem F3) và mục "Tên khác".
- Khung trang dùng chung hằng `CONTAINER` trong `src/lib/site.ts`.
- Kiểm tra ở 375px: nhiều tab tràn ngang thì gộp bằng SegmentedControl; bảng dùng `StackedTable` (`PropsTable`, `ShadcnMap`, `LabelsTable` đã dùng sẵn), màn hẹp thì mỗi hàng xếp dọc. Không để bảng cuộn ngang: cột cuối nằm khuất mà không có dấu hiệu gì.
- Cách cài viết ở một nơi: trang Installation, lệnh lấy từ `INIT_COMMAND` (`src/lib/install.ts`). Đổi cách cài thì tự làm theo trang đó trên một dự án mới trước, và `scripts/registry-smoke.ts` đi đúng các bước ấy.
- Đoạn code mẫu (`usage`, `<CodeBlock code>`) chép vào dự án là chạy được. `pnpm docs:samples` biên dịch từng đoạn với component trong registry (CI chạy mỗi PR); `--write` định dạng lại theo Prettier. Cấu hình TypeScript lấy từ `registry/tsconfig.json` như mã trong registry: lấy phần tử mảng theo chỉ số thì xử lý trường hợp không có. Cách viết (26/12/2026, Claude tự duyệt theo A13):
  - Đủ import: gói ngoài trước (`react`, `next`, `@healing-icons/react/…`), rồi tới `@/…`. Tên nào có trong đoạn cũng được import hoặc khai báo trong đoạn, kể cả dữ liệu mẫu.
  - Có state hay ref thì viết trọn component, mở đầu bằng `"use client"`. Việc của riêng ứng dụng (gửi, xoá) viết `console.log("…")`.
  - Nhiều tệp trong một đoạn: `// handbook.tsx` ở đầu mỗi tệp.
  - `usage` là cách dùng ngắn nhất; cách dùng nâng cao đặt cạnh ví dụ của nó trong phần Examples.
- Mã của từng ví dụ (nút "Xem mã"), bản Markdown của mỗi trang (`/docs/….md`, `/blocks/<nhóm>.md`), `/blocks.md`, `/llms.txt` sinh từ chính trang docs, danh sách block và registry lúc build (`pnpm docs:build`), không viết tay. Để đọc được trang (26/12/2026, Claude tự duyệt theo A13):
  - Mỗi ví dụ là một `<Section level={3} id="…" title="…">` viết thẳng trong trang, `id` là chữ cố định, không sinh bằng `.map()`. Hằng số dùng trong ví dụ không đổi tên khi import.
  - Ghi chú trong mã mẫu viết cho người dùng thư viện. Ghi chú cho người làm trong repo (có chữ "trang duyệt", "ảnh so", mã FB-, CS-, eslint) tự bị bỏ khi hiện ra.
  - Ví dụ nào thiếu mã trong bản Markdown thì build dừng.
  - Quy ước khác shadcn nằm ở `src/lib/shadcn-habits.ts`: trang AI assistants, `llms.txt` và skill cùng đọc.
- Skill cho trợ lý AI (`skills/healing-ui/SKILL.md`; 30/12/2026, Claude tự duyệt theo A13): một tệp, viết cho trợ lý đang làm trong dự án của người khác, chỉ giữ điều trợ lý hay sai và chỗ đọc tiếp, không chép lại docs.
  - Bảng quy ước khác shadcn, danh sách block nằm giữa cặp dấu `<!-- …:start -->`, `<!-- …:end -->`: `pnpm mapping:build` ghi, không sửa tay.
  - Thêm component thì xem có cần một dòng ở bảng "Cần gì, dùng gì" không; tên trong bảng phải cài được và có trang docs (`check:rules`, module `skill`).
  - Website phát cùng tệp đó ở `/.well-known/agent-skills/` để cài được cả khi không tới được GitHub.

## B8. Chữ dài, khung hẹp (25/12/2026, Claude tự duyệt theo A13)

Mọi component có chữ phải chịu được một câu dài và một từ dài không ngắt được (địa chỉ email) trong khung 240 px. Component mới thì thêm một ô vào `/review/long-text` (component gọn), `/review/long-text/wide` (cần khung rộng) hoặc `/review/long-text/popups` (khung nổi); `tests/long-text.spec.ts` tự đo ở 1360 và 320 px.

- Từ dài: `body` có `overflow-wrap: break-word` trong tokens. Nó không đổi bề rộng tối thiểu của ô flex, nên chữ trong hàng flex vẫn cần `min-w-0`.
- Chữ trần đặt thẳng trong hàng flex không co được và không có dấu ba chấm: bọc bằng `InlineText` (`lib/inline-text`). Một dòng thì thêm `ONE_LINE`.
- Nút, tab, nhãn, huy hiệu: một dòng, có dấu ba chấm, bản thân component có `max-w-full`. Nhiều mục chung một hàng dùng `SHARE_ROW`: chỉ mục dài hẹp lại.
- Lựa chọn trong Select, Combobox, Menu: xuống dòng, không cắt; chữ phụ không vừa thì xuống dưới nhãn. Icon đứng ngoài khối chữ (`splitLeading`).
- Hàng nút ở chân Card, Dialog, Drawer, Popover: `flex-wrap-reverse`, nút chính đặt cuối nên khi xếp hai hàng thì nằm trên. Có phần chữ đứng đầu thì `flex-wrap`.
- Icon, chấm màu cạnh chữ xuống dòng: `items-start` và khung `h-lh` để nằm ở dòng đầu.
- Khung nổi không rộng hơn màn hình: `max-w-[min(20rem,calc(100vw-2rem))]`.
- Nút nổi trên vùng chữ cuộn có nền cùng màu vùng đó.
- `line-clamp`: không đặt chung phần tử với padding dưới; canh giữa thì chừa padding hai bên cho dấu ba chấm.
- Chữ ngắn mang giá trị (giờ, số): hiện đủ hoặc ẩn hẳn, không cắt nửa chừng.
- Ô quanh chữ ngắn dùng `min-w-…`, không dùng `w-…`: ô hẹp hơn chữ 1 px là "100%" bị bẻ thành "100 / %". Số đang đổi mà không được làm bố cục rung thì chừa chỗ bằng chính chữ dài nhất (`before:invisible before:block before:h-0 before:content-['100%']`), không đoán số px. `tests/reflow.spec.ts` tìm từ bị bẻ đôi ở mọi trang, từ 375 px.

Hai bố cục (rộng, hẹp) của component lớn:

- Đặt cả hai vào HTML, CSS ẩn phần không dùng. Chọn bằng JavaScript thì HTML từ máy chủ luôn là bản desktop, điện thoại vẽ sai rồi nhảy. `tests/first-paint.spec.ts` kiểm việc này.
- Điều kiện là bề rộng khung của component (container query), không chỉ bề rộng màn.
- Thứ chỉ biết sau khi JavaScript chạy (số slide, số lỗi, chiều cao thẻ, nút chỉ có ở vài trình duyệt) phải có chỗ chừa sẵn hoặc cách tính bằng CSS. Vùng cuộn có thanh tự vẽ: class `scroll-gutter`.

## B9. Khung nổi trên màn nhỏ, bàn phím ảo (25/12/2026, Claude tự duyệt theo A13)

- Khung nổi phải nằm trọn trong màn 320 px (cũng là khi phóng to 400%), phần nào dài hơn thì cuộn được. `tests/reflow.spec.ts` mở mọi khung nổi của trang docs ở 320 px; trang mới có khung nổi thì thêm tên vào `POPUP_PAGES` (`tests/open-popups.ts`).
- Khung thả xuống cao trên 400 px: `sticky` cùng `max-h-(--available-height)` và vùng cuộn bên trong. Có nút xác nhận thì chân đứng yên (`sticky bottom-0`), vùng cuộn khai `scroll-padding` bằng chiều cao chân.
- Khung neo bằng `left-1/2` phải có bề rộng rõ ràng (`w-max` hoặc một số đo): để tự tính thì trình duyệt chỉ cho nó nửa bề ngang màn.
- Bàn phím ảo không làm đổi `100dvh`, `100vh` hay `position: fixed`. Khung `fixed` có ô nhập phải nằm trong khoảng còn thấy: dùng `DialogViewport` (hoặc `useVisibleArea` ở `lib/visible-area`) với `VISIBLE_CENTER`, `VISIBLE_MAX_HEIGHT`; Drawer dùng phần có sẵn của Base UI.
- Biến của bàn phím luôn có giá trị mặc định: `var(--visible-height, 100dvh)`. Không đặt transition lên `top`, `max-height`, `padding` tính theo bàn phím: ô đang gõ được đo ngay sau khi đổi.
- Đầu và chân đứng yên chỉ khi còn đủ chỗ cho phần giữa. Khoảng thấy dưới 24rem, màn ngang dưới 20rem (`in-data-short:`) thì cả khối cuộn chung.
- Khung mới có ô nhập: thêm một ca vào `/review/dialog-keyboard` và `tests/dialog-keyboard.spec.ts`. `tests/virtual-keyboard.ts` giả bàn phím ảo vì Chromium không có.

## B10. Rê chuột và chạm (26/12/2026, Claude tự duyệt theo A13)

Điện thoại không có rê chuột. Mọi thứ chỉ thấy khi rê chuột thì người dùng điện thoại không bao giờ thấy, và test chạy bằng chuột không báo.

- Nội dung ẩn chờ rê chuột phải có cách hiện khác trong cùng danh sách class: `[@media(hover:none)]:<class hiện>` (luôn hiện khi máy không rê chuột được), hoặc chạm để bật bằng `data-tapped` (mẫu: Message). `focus` thôi chưa đủ. `check:rules` (module hover-only) chặn chỗ thiếu.
- Dùng `[@media(hover:none)]:` cho việc hiện nội dung, vì Tailwind đặt `hover:` trong `@media (hover: hover)`. `pointer-coarse:` để đổi kích thước: chữ trong ô, vùng bấm.
- Phần đang ẩn bằng `opacity-0` vẫn nhận chạm: thêm `pointer-events-none` cho tới khi hiện.
- Tooltip chỉ mang tên và phím tắt của nút, vì Base UI không mở Tooltip bằng chạm. Lời giải thích, dữ liệu dùng Popover có `openOnHover` (rê chuột, bấm, chạm, Enter đều mở); nội dung dài hoặc có link thì bỏ `openOnHover`; điều bắt buộc phải đọc thì viết thẳng ra.
- Chữ người dùng gõ tối thiểu 16 px trên máy cảm ứng, nếu không iPhone phóng to cả trang khi chạm vào ô. Quy tắc nằm trong tokens (`typography.css`), component không tự làm. Chữ đứng cùng khung với ô (tiền tố, đơn vị, Select trong ô) thêm `pointer-coarse:text-md` cho bằng chữ trong ô. Chiều cao component không đổi. `tests/typed-fields.spec.ts` kiểm từng component, `tests/reflow.spec.ts` kiểm mọi trang ở 320, 390 và 844 px.
- Điện thoại có đủ nội dung và thao tác như máy tính. Được đổi cách bày (bảng thành danh sách, menu gom vào ngăn kéo) và bỏ hình trang trí; không được bỏ địa chỉ, giá, link, nút. Bản mobile trong Figma là hình tĩnh: vẽ ít mục hơn không có nghĩa là phần còn lại không cần, và thiếu thứ cần thì sửa cả Figma.
- Khung đổi theo màn (khung nổi trên máy tính, ngăn kéo trên điện thoại): giữ một nút mở duy nhất, chỉ đổi khung, chọn khung lúc bấm bằng `matchesMedia` (`lib/media-query`). Đổi cả cây theo `useMediaQuery` thì nút bị dựng lại sau khi JavaScript chạy: mất lần bấm sớm, mất focus (mẫu: Date picker `presentation="auto"`).
- Sự kiện React đi qua portal: vùng nghe bấm, phím hoặc kéo của nội dung bên trong (nhãn, ô có addon, Carousel, hàng vuốt) phải bỏ qua sự kiện từ khung nổi mở ra ở trong đó, bằng `event.currentTarget.contains(event.target)`. Phím mũi tên thuộc về component bên trong trước: nghe ở pha nổi lên và bỏ qua khi `event.defaultPrevented`. `tests/nested-events.spec.ts` giữ việc này.
- Component mới có hover, kéo hoặc khung nổi thì thêm một ca vào `tests/touch.spec.ts`.

## B11. Hôm nay, giờ hiện tại (26/12/2026, Claude tự duyệt theo A13)

Máy chủ không biết hôm nay của người xem: trang tĩnh có khi dựng từ hôm trước, máy chủ có khi ở múi giờ khác. HTML từ máy chủ không được đoán.

- Hỏi ngày, giờ chỉ qua `lib/today` (item `today`): `useToday(todayProp)`, `useNow(nowProp)` trả null trong HTML từ máy chủ rồi theo máy người xem, tự đổi qua nửa đêm; `readToday()` cho hàm xử lý sự kiện. `new Date()`, `Date.now()` trong component là lỗi của `check:rules`: Next (Cache Components) để một chỗ trống trong HTML ở đúng chỗ đó, bọc `Suspense` chỉ giấu lỗi.
- Phần không phụ thuộc hôm nay (nút mở, giá trị đang chọn, tên thứ, trục giờ, lưới, tháng được truyền vào) có đủ trong HTML và dùng được ngay. Không vẽ khung chờ, không khoá nút.
- Phần theo hôm nay để trống nhưng đúng cỡ: vẽ bằng `ANY_DAY` rồi ẩn bằng `invisible`. Tên đọc (`aria-label`, chữ `sr-only`, `aria-labelledby`) bỏ hẳn, không để trình đọc màn hình đọc một ngày giả.
- Ngày đang xem nhận hôm nay một lần rồi đứng yên: qua nửa đêm chỉ dấu hôm nay sang ngày mới, tháng đang xem không tự nhảy.
- Nơi dùng truyền `today`, `now`, `date` thì có đủ lịch ngay từ máy chủ và component không xem đồng hồ nữa.
- Component mới có hôm nay thì thêm một ca vào `/review/today`. `tests/today.spec.ts` kiểm không trang nào còn chỗ trống, hai múi giờ, nửa đêm, và phần đã hiện không nhích đi đâu khi trang chạy.

## B12. Trình duyệt tối thiểu (26/12/2026, Claude tự duyệt theo A13)

Safari và iOS 16.4, Chrome và Edge 120, Firefox 128. Safari và Firefox là mức của Tailwind v4 (Base UI cũng lấy Safari 16.4). Chrome lấy 120 vì `subgrid` (117), `float: inline-start` (118), `mask` không tiền tố (120); Chrome tự cập nhật nên không viết cách vòng cho bản cũ hơn.

- Hàm của trình duyệt: chỉ dùng hàm có từ các bản trên. `check:rules` chặn những tên hay gặp (`checkVisibility`, `URL.canParse`, `scrollend`, Popover API…). Tên khác thì tra trước ở caniuse.com hoặc MDN.
- CSS mới hơn dùng được khi thiếu nó nội dung và thao tác vẫn đủ (`text-balance`, `starting:`). Thiếu mà mất chữ hoặc vỡ bố cục thì phải có cách dự phòng:
  - Ô cao theo chữ: `field-sizing-content` đi cùng `useFieldSizing(ref)` của `lib/field-sizing` (Safari 26.2, Firefox 152 mới có). `rows` đi qua `rowsStyle`, vì ô cao theo chữ thì trình duyệt bỏ qua thuộc tính này.
  - Ẩn thanh cuộn: `[scrollbar-width:none] [&::-webkit-scrollbar]:hidden` (Safari 18.2 mới hiểu lớp đầu).
- Thử bằng cách giả làm trình duyệt cũ rồi so với trình duyệt mới: `tests/field-sizing.spec.ts` tắt `field-sizing` ở cả CSS lẫn `CSS.supports`, chiều cao từng ô phải bằng nhau.

## B13. Dữ liệu trống hoặc chỉ một phần tử (26/12/2026, Claude tự duyệt theo A13)

Đang tải, tài khoản mới, lọc không ra kết quả: component nhận danh sách rất hay gặp mảng rỗng, một phần tử, toàn số 0. Không hỏng là chưa đủ, hình vẽ ra phải đúng nghĩa.

- Khung nổi, cột, danh sách trống thì có một câu ("No options", "No times available") với `role="status"`, không để khung trống.
- Nút không có gì để làm thì không hiện: chuyển slide khi chỉ có một slide, chuyển view khi chỉ có một view. Nút chỉ tạm khoá (đang ở trang cuối) thì vẫn hiện và mờ đi.
- Thanh, vòng, thang đo: còn rãnh màu trung tính. Không chia cho 0, không để `NaN` lọt vào CSS.
- Biểu đồ: số thiếu khác số 0 (không vẽ gì, không nối). Điểm đứng một mình vẫn phải thấy. Số nguyên thì mốc trục nguyên. Chưa có dữ liệu thì để Chart card `state="empty"` nói.
- Giá trị mặc định tính theo thang và danh sách được truyền vào, không viết cứng (vùng của Meter theo phần trăm, `defaultView` lấy view đầu tiên).
- Component mới nhận danh sách thì thêm ca vào `/review/empty-data`: không có gì, một phần tử, và ca riêng của nó (toàn số 0, ô trống). `tests/empty-data.spec.ts` tự kiểm trang này. Xem cả ảnh: phép quét `NaN` và lỗi chỉ thấy 1 trong 16 chỗ sai, 15 chỗ còn lại chỉ nhìn mới thấy.

## B14. Trạng thái khoá (26/12/2026, Claude tự duyệt theo A13)

Component nhận `disabled` thì phải trông khoá, và trỏ hay nhấn vào không đổi gì. Luật trong Figma (Readme): mờ 50% cả component, một lần.

- Mặc định: `opacity-50` và `cursor-not-allowed` ở phần ngoài cùng; chữ, icon bên trong giữ màu thường. Chip, Tag, Time slot, List item, File upload vẽ bằng màu khoá (`text-disabled`, `bg-disabled`) vì Figma vẽ vậy, không mờ thêm. Figma không vẽ trạng thái khoá thì theo mặc định.
- Nút bị khoá có ba dạng: `disabled` thật; `aria-disabled` cộng `data-disabled` khi đang giữ focus (B4); và hai thuộc tính đó ở nút trong Toolbar, nơi nút khoá vẫn nhận focus. Component dựng trên `ButtonRoot`, Base UI thì viết `data-disabled:` cho mọi thứ, kể cả `cursor-not-allowed`; `disabled:` chỉ dùng cho thẻ `<button>` viết thẳng. Kiểm phần tử thật sự mang thuộc tính nào: có phần của Base UI không bao giờ có `disabled` (trigger của Navigation menu).
- Biến thể `data-*` của dự án không cộng độ ưu tiên, nên `data-disabled:X` thua `hover:X`. Mỗi class `hover:`, `active:` cần một class trả về: `data-disabled:hover:<giá trị lúc thường>`, hoặc `data-disabled:hover-off` khi màu trỏ là màu của control. Phần tử con nơi dùng không chạm tới thì đặt điều kiện ngay ở class trỏ: `not-group-data-disabled/<tên>:group-hover/<tên>:`.
- Dòng khoá trong menu, danh sách: chuột trỏ vào không có nền, mũi tên tới thì vẫn có nền để biết đang đứng ở đâu. Không dùng `pointer-events-none`: mất con trỏ `not-allowed` và mất chỗ nói lý do khoá.
- Con trỏ là `not-allowed` trên cả mặt khung khoá, không chỉ trên ô nhập: icon, chữ đặt cạnh ô (addon) cũng phải theo, kể cả khi chỉ ô bên trong bị khoá.
- `text-disabled` trùng màu `text-quaternary` ở giao diện sáng: chỉ đổi màu chữ thì không ai thấy là khoá.
- Component mới nhận `disabled` thì thêm một ca vào `src/app/(site)/review/locked/cases.tsx`. `tests/locked.spec.ts` tự so bản khoá với bản thường: trông khác, trỏ, nhấn, giữ ngón tay không đổi, đang giữ focus hay nằm trong Toolbar vẫn trông như đã khoá, không chữ nào mờ hai lần, không chỗ nào trong khung còn con trỏ bàn tay hay gõ chữ.

## B15. Thanh cố định, hàng cuộn, khung ứng dụng (26/12/2026, Claude tự duyệt theo A13)

- Thanh có chiều cao cố định mà canh giữa nội dung (thanh đầu, hàng tab): vẽ đường kẻ bằng `shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b`. `border-b` thật lấy mất 1 px bên trong nên mọi thứ lệch nửa pixel.
- Danh sách cuộn trong khung cố định phải cho thấy còn mục bị khuất: đường kẻ ở mép bằng CSS (`SCROLL_EDGES` trong Sidebar), hoặc hai nút cuộn (`lib/scroll-row`, dùng ở Tabs và chú thích biểu đồ).
- Mục đang chọn nằm trọn trong khung ngay khi mở trang. Hai nút cuộn chỉ hiện sau khi đo và làm hàng hẹp lại, nên phải cuộn tới mục đó thêm một lần khi nút hiện.
- Khung có đầu và chân đứng yên phải dùng được trên màn thấp (điện thoại nằm ngang, phóng to 400%): dưới 40rem thì cả khung cuộn chung.
- Số đếm thử bằng giá trị rộng nhất (99+), không chỉ bằng 3. Nút có số đếm không được cắt phần tràn.
- Mảng màu trang trí vẽ bằng gradient biến mất trong tương phản cao: thêm `forced-edge`.
- Tương phản cao: một cạnh chỉ có một nét. Hai khung lồng sát nhau (cách 0 đến 1 px) thì chỉ khung ngoài giữ viền. Chỗ nào tắt đường kẻ bằng `shadow-none` thì tắt luôn viền của tương phản cao (`forced-colors:border-b-0`). Dải màu nằm sát mép thẻ thì tắt khung tự vẽ của dải, chỉ kẻ cạnh giáp nội dung (`forced-colors:border-b forced-colors:[--forced-edge:0px]!`, mẫu: dải trên thẻ giá của `pricing-15`).
- Block có thanh bên hay thanh đầu dùng chung phần của `sidebar-01`: dữ liệu mẫu, ô tìm, thẻ tài khoản, địa chỉ trang. Không chép thành bản thứ hai. Phím tắt đã vẽ thì phải chạy, liên kết phải có địa chỉ.
- Danh sách prop riêng viết tay (để khỏi rơi xuống thẻ HTML) là `Record<Exclude<keyof Props, …>, true>`, không phải `Set` chữ: quên một tên thì TypeScript báo. Mẫu: `OWN` trong `cartesian-frame.tsx`.
- Hằng số xuất ra từ tệp `"use client"` không phải là giá trị thật ở Server Component. Hằng số dùng chung đặt trong tệp không có `"use client"`.

## B16. Viết từ phải sang trái, chữ số theo ngôn ngữ (27/12/2026, Claude tự duyệt theo A13)

Mã viết theo chiều đọc ngay từ đầu, không nhờ lệnh cài chuyển hộ như shadcn: website, block và người cài đều chạy cùng một mã. Trang docs cho người dùng: `/docs/rtl`.

- Class theo chiều đọc: `ps`, `pe`, `ms`, `me`, `start`, `end`, `text-start`, `border-s`, `rounded-s`. `check:rules` (module `direction`) chặn class trái phải; chỗ thật sự theo màn hình thì ghi vào `KEEP` hoặc `PICTURES` của module đó kèm lý do.
- Class có dấu theo chiều ngang cần bản `rtl:` cùng tệp: dịch ngang, xoay 90 độ, `origin-[0_0]`, `bg-linear-to-r`, `clip-path` lệch một bên, bốn góc `rounded-[…]` khác nhau, hình đã lật sẵn (`-scale-x-100` đi với `rtl:scale-x-100`), đường kẻ vẽ bằng bóng ở một bên. Bóng đổ mờ là ánh sáng, không lật.
- Hình vẽ có hướng hay lệch một bên (mũi tên vẽ tay, vòng nguyệt quế, hoa văn, mảng nền) mang `rtl:-scale-x-100`. Đứng nguyên: ảnh chụp, logo, chữ số vẽ tay, hình một đồ vật, dải màu nghiêng của thương hiệu, vòng và cung tròn (chiều kim đồng hồ). Hình vẽ một biểu đồ có nhãn trục thì `dir="ltr"` cho cả khung vẽ, nếu không nhãn lật mà đường vẽ đứng yên, đọc sai số liệu.
- Lệnh cài của shadcn viết lại class khi dự án có `"rtl": true`. Class nó chuyển sai thì không dùng: `origin-top-left`, `space-x-*`, `divide-x-*` có số, `cursor-e-resize`, và `left-1/2` đi với `-translate-1/2` (viết `-translate-x-1/2 -translate-y-1/2`).
- Icon chỉ hướng mang `rtl:-scale-x-100` ngay tại chỗ dùng: mũi tên, chevron, gửi, hoàn tác, thụt lề, danh sách gạch đầu dòng, thanh bên, mở nơi khác. Không lật: dấu kiểm, đồng hồ, kính lúp, danh sách đánh số, xu hướng, logo, nút phát.
- `start-*`, `ms-*` tính theo `dir` của chính phần tử, và `rtl:` không khớp với phần tử tự mang `dir="ltr"`. Phần cần giữ trái sang phải (số thẻ, hình máy trong block) đặt `dir="ltr"` ở lớp trong; lớp ngoài nhận `className` và theo trang.
- `justify-start` theo chiều đọc. Component bám cạnh thật của màn hình (Drawer `side="right"`) dùng `[justify-content:right]`.
- Section có hình trang trí tràn mép thì cắt bằng `overflow-clip` (`cta-15`, `team-14`). Với `overflow-hidden`, đổi chiều chữ lúc trang đang mở thì Chrome 158 vẽ cả section lệch sang bên, dù số đo vẫn đúng.
- Giữ trái sang phải: biểu đồ có trục, bản đồ, trình phát, mã nguồn, vùng chọn màu. Tiêu đề, chú thích, tooltip của chúng vẫn theo trang.
- Chữ nơi dùng đưa vào (tiêu đề, mô tả, nhãn, giá trị, ghi chú…) đều có thể mang số, dấu, ký hiệu (+5%, 99+, @tên, 24 °C, số điện thoại): qua `asWritten`, đứng cạnh icon thì `InlineText` của `lib/inline-text`. `check:rules` chặn chữ in thẳng; chỗ chỉ chứa icon hoặc chữ component tự viết thì ghi vào `KEEP_TEXT`.
- Tên riêng trên một dòng (tệp, người, email, việc, sự kiện, dự án): `dir="auto"` cùng `truncate`; ô rộng hết hàng thì `OWN_NAME`.
- Câu người dùng gõ (tin nhắn, câu trả lời của trợ lý) đọc và canh theo ngôn ngữ của nó, không theo trang: `<InlineText dir="auto">`. `dir="auto"` chỉ đặt ở thẻ chứa chữ, không đặt ở khung có component bên trong. Ô soạn tin dùng `[unicode-bidi:plaintext]` thay cho thuộc tính, vì ô trống có `dir="auto"` thì con trỏ rơi về bên trái (đo trên Chrome 158). Input, Textarea thường để theo trình duyệt như shadcn.
- Số component tự viết: `localeDigits`, `localePercent`, `localeSigned` của `lib/digits`; phần tử chứa số mang `suppressHydrationWarning`, vì Chrome thiếu dữ liệu của nhiều ngôn ngữ mà máy chủ có. Dấu này chỉ hợp với số đứng một mình; chỗ mà thứ tự phần tử theo ngôn ngữ (tháng trước hay năm trước) thì để React dựng lại. Số trong câu của bộ chữ do bộ chữ tự viết.
- Ô tự đọc số: `plainDigits` trước khi lọc, vì `\d` chỉ là 0 đến 9. Tên tháng, năm đứng cạnh lưới dương lịch: `dateLocale` của `lib/time`.
- Phím, con trỏ, cuộn: `flowKey`, `isRtl` của `lib/rtl`. Khung nổi: `usePortalDir()` trên Portal (chiều của DirectionProvider gần nhất, không có provider thì theo trang). Mặc định của `side` là `inline-start` hoặc `inline-end`; người dùng ghi `left`, `right` thì là cạnh thật.
- Ngày đầu tuần là prop, không đoán theo ngôn ngữ: một ngôn ngữ dùng ở nhiều nước có tuần khác nhau, và Firefox trước 153 không cho biết.
- `tests/rtl-mirror.spec.ts` tự đo mọi trang docs, block, khung nổi ở hai chiều, không cần thêm ca. Trang docs và block còn được chụp, lật rồi so từng vùng (`tests/drawings.ts`): hình đứng nguyên có chủ ý thì thêm vào `UNSEEN` kèm lý do. Phép đo khung không đọc thứ tự chữ: component có số hay ký hiệu thì xem ảnh. Số mới thì thêm ca vào `/review/locale-numbers`, ô nhận số thì `/review/digits`.
- Phím mũi tên, vuốt, bố cục sau khi thao tác, chỗ ghi tên riêng nằm ngoài phép đo đó: thêm ca vào `tests/rtl.spec.ts`; tên dài, tin nhắn và chỗ nhận chữ mới thì thêm vào `/review/rtl` (`cases.tsx`, `numbers.tsx`, `titles.tsx`).

## B17. Trang dài, danh sách dài (27/12/2026, Claude tự duyệt theo A13)

- Hàng của danh sách dài dùng `content-visibility: auto`, chỉ ở Chrome và Edge (Message scroller có sẵn; điều kiện `supports-[…]` chép từ đó, lý do ở B23). Mã chạy ở mỗi lần bấm, gõ, cuộn không được hỏi vị trí hay kiểu của mọi phần tử trên trang (`getClientRects`, `getBoundingClientRect`, `getComputedStyle` trong vòng lặp): phần tử nằm trong hàng đang bị bỏ qua thì câu hỏi đó buộc trình duyệt dựng cả hàng. Khung 1.000 tin từng treo 0,8 giây ở mỗi lần bấm nút đầu tiên vì vậy. Hỏi từ gần ra xa, thấy là dừng.
- Cuộn êm tới một nơi trong danh sách mà hàng còn đổi chiều cao: không gọi lại `scrollTo({ behavior: "smooth" })` mỗi khi đích dời, vì trình duyệt chạy lại từ đầu. Tự đặt vị trí từng khung hình như `glide` của Message scroller.
- Chữ đang chạy, chữ đang gõ chỉ vẽ lại phần của nó: hàng của hội thoại bọc `React.memo` và nhận đúng những gì hàng đó cần (`retry` chỉ đưa cho lượt cuối); ô soạn tự giữ chữ đang gõ, nơi chứa hội thoại chỉ nhận chữ lúc gửi. Có hội thoại mới thì thêm ca vào `tests/chat-renders.spec.ts`.
- Đo bằng bản production, thêm một lần với máy chậm bốn lần (`Emulation.setCPUThrottlingRate`): server dev chậm hơn thật nhiều lần.

## B18. Mã chạy được trong dự án của người khác (27/12/2026, Claude tự duyệt theo A13)

- **Icon: mỗi icon một dòng, từ đường dẫn riêng**: `import CheckIcon from "@healing-icons/react/outline/check"`. Không nhập chung từ `@healing-icons/react` hay từ cả một kiểu (`…/fill`). Đo với dự án nhỏ có hai tệp phía máy chủ dùng icon, Next 15.5 (webpack): nhập từ gốc thì build dừng; nhập từ `…/outline` thì build được nhưng mỗi trang tải 4.163 kB JavaScript, đường dẫn riêng thì 361 kB. Next 16 (Turbopack) gói gọn cả hai cách, còn máy chủ dev thì vẫn hơn: trang đầu 1,6 giây thay vì 6,7. Vite 8 (dự án có hơn 30 tệp nhập icon): trang đầu 0,9 giây thay vì 1,9, trình duyệt tải 7,4 MB mã dev thay vì 31,7. shadcn không gặp chuyện này vì Next đã khai báo sẵn `lucide-react`.
- Gói icon khai báo chung một kiểu cho mọi đường dẫn nên TypeScript không báo khi viết sai tên. `check:rules` (module `icon-imports`) đối chiếu với gói đang cài, cả trong mã mẫu của docs. Hai icon cùng tên ở hai kiểu thì thêm kiểu vào tên: `CircleCheckFillIcon`, `MediaStopOutlineIcon`.
- **ESLint nghiêm**: create-t3-app chạy `recommendedTypeChecked` và `stylisticTypeChecked` ngay trong `next build`. `eslint.config.mjs` áp đúng bộ đó cho `registry/healing`, nên `pnpm lint` báo trước.
- Không ghi chú tắt luật ESLint trong registry, trừ `react-hooks/exhaustive-deps`: dự án không có plugin của luật đó thì chính dòng ghi chú thành lỗi. Ảnh do nơi dùng đưa vào thì bọc `<img>` trong `<picture className="contents">` thay cho tắt `@next/next/no-img-element`.
- Đổi cách cài, thêm gói hay đổi cách import thì cài thử lại vào cả bốn mẫu: create-next-app, create-t3-app (Next 15, webpack), create-vite, create-react-router. Build cả với block, vì trang của block chạy phía máy chủ.

## B19. Website nhẹ (27/12/2026, Claude tự duyệt theo A13)

- **Next gom mã phía trình duyệt theo route.** Một route nhập 460 block thì mở block nào cũng tải mã của cả 460 (4 MB, gần 1 MB khi nén); `import()` và `next/dynamic` trong Server Component không tách được (đo với Next 16.4.6 và 16.5.3). Vì vậy mỗi block một route, sinh bởi `scripts/block-views.ts`: build lâu thêm 8 giây, trang xem còn 135 đến 558 kB nén, một nửa số trang dưới 204 kB (hai trang nặng nhất là dashboard có Recharts).
- **Layout gốc và `src/app/not-found.tsx` có mặt trong mọi trang.** Ở đó chỉ để HTML tĩnh: thanh trên đặt trong trang 404 làm trang xem block nặng thêm 40 đến 120 kB. Khung của website nằm ở layout của nhóm `(site)`.
- **Thứ chỉ cần khi bấm thì tải lúc bấm**: mã nguồn của block, danh sách mục của ô tìm. Bắt đầu tải từ lúc rê hoặc focus vào nút. Đủ ba trạng thái đang tải, hỏng, thử lại; nút Thử lại biến mất thì focus ở lại trong khung.
- **Không bọc `<Suspense>` từng mục của một trang tĩnh dài** để chia nhỏ việc: React đưa các phần lớn xuống cuối HTML rồi dùng script dời về chỗ. Trang Hero (44 khung) nghẽn từ 2 giây thành 10 đến 12 giây ở máy điện thoại giả lập, và không có JavaScript thì các phần đó không hiện ra (nội dung nằm trong thẻ ẩn).
- **Không hỏi `contentDocument` của iframe `loading="lazy"` chưa tải**: trình duyệt dựng ngay một trang trắng cho nó. Chờ khung tới gần màn hình (`IntersectionObserver`) hoặc sự kiện `load`.
- Đo bằng Lighthouse trên bản production, máy rảnh, ít nhất ba lần. Trang nhóm nặng nhất (Hero) đạt 72, 73 điểm ở cấu hình điện thoại (trước là 48 đến 51), 100 ở máy tính.

## B20. Mô tả của từng trang (27/12/2026, Claude tự duyệt theo A13)

- Dán link vào tin nhắn hay tìm trên mạng thì người ta đọc tên trang và một câu giới thiệu trước khi mở. Trang docs viết `export const metadata = docMetadata("<đường dẫn>")` (`src/lib/page-metadata.ts`): tên lấy ở `DOCS_NAV`, câu giới thiệu là các câu đầu (tới 160 chữ cái) trong đoạn mở đầu của chính trang đó, do `scripts/docs-build.ts` rút ra. Trang khác dùng `pageMetadata(đường dẫn, tên, câu giới thiệu)`.
- Vì vậy câu đầu của trang phải tự đứng được: component là gì, dùng khi nào. Chuyện riêng của Figma, của code để ở câu sau.
- `tests/metadata.spec.ts` đọc HTML của mọi trang: tên và câu giới thiệu không trùng nhau, không còn dấu Markdown, có ảnh chia sẻ và đường dẫn chuẩn (canonical).

## B21. Trang chủ và khung website (27/12/2026, Claude tự duyệt theo A13)

- **Trang chủ cho xem component chạy thật**, không dùng ảnh chụp. Khung mẫu (`src/components/home/Showcase.tsx`) chỉ chứa component không mở lớp nổi: lớp nổi vẽ ở cuối trang, ngoài khung đang đổi màu. Không đưa Recharts vào trang chủ: biểu đồ ở đó dùng Spark chart, Bar list, Tracker.
- Số đếm (component, block, biểu đồ, màu thương hiệu) đọc từ dữ liệu lúc build, không gõ tay. Tên người, số liệu là mẫu; câu trả lời của trợ lý trong khung mẫu tự nói nó là câu mẫu.
- **Bọc từng phần lớn của trang tĩnh trong `<Activity>`**: HTML giữ nguyên, còn React gắn sự kiện mỗi phần trong một nhịp riêng nên máy chậm vẫn nhận chạm và cuộn ở giữa. Khác với `<Suspense>` (B19), Activity không dời nội dung xuống cuối HTML. Đo ở cấu hình điện thoại: trang Button từ 93, 91, 92 lên 95, 95, 92; trang Select từ 88, 86, 86 lên 90, 90, 90 (được ít: cùng một bản đo ba lần đã lệch 2 đến 3 điểm). Trang nhóm block và trang Charts không khá hơn nên không bọc.
- **Màn hẹp: mục lục và danh sách mục nằm sau hai nút trên thanh dính** (`DocsBar`), không đặt một khung cuộn riêng trước nội dung. Mã của hai ngăn (`DocsPanels`) tải khi người đọc bắt đầu cuộn, chạm hoặc focus vào nút; để chung thì trang docs nào cũng nặng thêm 21 kB nén.
- **Có thanh dính ở đầu màn hình thì đặt `scroll-padding-top` bằng chiều cao của thanh** (`globals.css`), để tiêu đề vừa nhảy tới và phần tử vừa Tab ngược lên không nằm dưới thanh. Nút nằm trên chính thanh đó thì bù lại bằng `-scroll-mt-12 scroll-mb-12`: nếu không, trình duyệt coi nút là đang bị che và tự cuộn trang đi nửa màn hình.
- Chọn một mục trong danh sách thì focus không trở về nút: đi tiếp bằng phím Tab từ chính mục đó. Đóng bằng Escape thì focus về nút, trang đứng yên.
- Tắt JavaScript: `noscript:` (biến thể có sẵn của Tailwind) hiện mục lục ở đầu trang và giấu thanh có nút.
- Test: `tests/home.spec.ts`, `tests/docs-bar.spec.ts`.

## B22. Cài component nhỏ không kéo theo component lớn (27/12/2026, Claude tự duyệt theo A13)

- **Phần nhỏ mà nhiều nơi cùng cần thì nằm ở tệp riêng, mục registry riêng**: ô màu (`ui/color-swatch`), chữ và cách viết số của biểu đồ (`lib/chart-text`), cỡ mặc định cho ô chọn (`lib/choice-size`). Để chung trong component lớn thì ai cài component nhỏ cũng nhận cả component lớn: Bullet chart từng kéo theo 20 mục (có Tooltip, Icon button, Kbd), nay 6; Table từ 11 còn 6; Color swatch group từ 13 còn 7.
- Tệp cũ xuất lại tên vừa dời đi, nên mã của người đã cài không phải sửa. Trong `registry/healing/ui` và `lib` thì nhập từ tệp khai báo, không nhập qua tệp xuất lại: `check:rules` (module `source-imports`) chặn. Block nhập như người dùng nên không theo luật này.
- `registry.json` không khai báo thừa: `check:rules` (module `registry-deps`) báo cả thứ khai báo mà mã không nhập. Ngoại lệ ghi rõ trong module đó, ví dụ Checkbox group mang theo Checkbox vì thiếu nó thì nhóm không dùng được.

## B23. Safari, Firefox (27/12/2026, Claude tự duyệt theo A13)

Viết component:

- **Nhấn để kéo** (thanh trượt, vùng màu, tay nắm): gọi `holdPointer(event)` của `lib/hold-pointer` trong `onPointerDown`, không tự gọi `setPointerCapture` (`check:rules` chặn). Hàm này lo hai việc. Chuột của Firefox mang `pointerId` 0, mà Base UI 1.10 coi 0 là "không có" nên không giữ con trỏ. WebKit bắt đầu bôi đen chữ từ cả phần tử có `user-select: none` ([bug 208682](https://bugs.webkit.org/show_bug.cgi?id=208682)). Không bao giờ hỏi `if (pointerId)`.
- **Ô ghi giá trị khi mất focus** (`onBlur`, `onValueCommitted`): bỏ qua lần mất focus do khung nổi đang đóng, bằng `leftByClosing(event)` của `lib/field-scope`. Trên Safari, Base UI tự bỏ focus khỏi ô ngay lúc khung bắt đầu đóng, nên Esc từng thành "ghi".
- **Hỏi khung nổi có đang đóng không** thì dùng `isClosing(phần tử)` của `lib/tab-stops`, đừng tự tìm `[data-ending-style]`: Combobox có nút mở và ô màu của Inline field nhận thuộc tính đó trễ một lần vẽ, sau khi Base UI đã bỏ focus. `[data-closed]` thì có ngay, nhưng khối thu gọn nằm trong khung còn mở cũng mang nó, nên hàm hỏi phần tử ngoài cùng.
- **Đưa focus bằng phím tới một ô trong lưới, danh sách** thì gọi thêm `scrollIntoView({ block: "nearest", inline: "nearest" })`: Firefox, Safari không cuộn khi phần tử đã lộ một phần.
- **Tự tìm phần tử nhận focus** thì dùng `tabStops` của `lib/tab-stops`; tự viết bộ chọn thì loại `[data-base-ui-focus-guard]`. Đó là phần tử canh Base UI đặt ở hai đầu khung nổi và cạnh nút mở: đưa focus vào là khung nổi đóng. Trên máy Apple, Safari thấy nó như một nút (không có `aria-hidden`) để VoiceOver đi tới được.
- **Thêm dòng ở trên rồi cuộn êm lên đầu**: vẽ xong (`flushSync`) rồi mới cuộn. Safari 27 bỏ cú cuộn đang chạy khi có dòng chen vào phía trên.
- **Không giao chỗ đang đọc cho trình duyệt** (`overflow-anchor`): Safari trước bản 27 không có, các bản có thì chỉ giữ theo cả đoạn văn. Danh sách tự dài ra thì dùng Message scroller, hoặc `spotAt`, `topOfSpot` của `lib/reading-spot`.
- **`content-visibility: auto` chỉ ở Chrome, Edge**: Firefox, Safari chờ hàng lộ ra mới vẽ nên chỗ đang đọc bị đẩy đi khi cuộn ngược.
- **Chữ một dòng có dấu ba chấm** (`truncate`) mà có thể khác chiều trang: `dir="auto"` ở chính thẻ đó, không dùng `[unicode-bidi:plaintext]` (`check:rules` chặn). Safari đặt dấu ba chấm theo `dir`, nên với `plaintext` tên bị mất phần đầu.
- **Tự phát lại sự kiện dán**: gán `clipboardData` bằng `Object.defineProperty`, Firefox bỏ qua giá trị đưa vào lúc tạo.
- **Chép, dán khi focus ở một nút** (không phải ô gõ): nghe trên `document` lúc nút đang giữ focus, không gắn `onCopy`, `onPaste` vào nút. Firefox gửi hai sự kiện đó cho `body`; Chrome gửi cho phần chữ đang bôi đen nếu trang có chữ bôi đen. Chặn thêm `beforecopy`, `beforepaste`, nếu không Safari để mờ lệnh Copy, Paste. Người dùng đang bôi đen chữ thì lần chép là của chữ đó. Mẫu: `useClipboard` trong `ui/table-cell-editor.tsx`.
- **Ô cao theo chữ** (`field-sizing: content`) mà có chữ gợi ý dài: gọi `useFieldSizing(ref)` của `lib/field-sizing` cả khi trình duyệt đã có `field-sizing`. WebKit tính chiều cao của chữ gợi ý mà quên lề của ô, nên dòng gợi ý cuối bị cắt.
- **Font tới muộn thì đo lại**: nghe `loading` của `document.fonts` rồi chờ `document.fonts.ready`. Đừng nghe `loadingdone`, WebKit không bao giờ báo.
- **Đặt chỗ cuộn theo số tính ra** thì nhớ WebKit bỏ phần lẻ chứ không làm tròn: 99,999 thành 99. Chỗ nào lệch 1 px là thấy được (khung thu nhỏ bằng `transform`) thì đọc lại `scrollTop`, thiếu thì cuộn thêm tới số nguyên kế.
- **Mã ngắn trong ô hẹp** (`<A><B>`): đặt `<wbr>` giữa hai thẻ. Firefox không xuống dòng ở đó, nó bẻ đôi tên thẻ.
- **Tự chạy chuyển động bằng `requestAnimationFrame`** mà người dùng chạm vào giữa chừng được: vẽ xong ngay trong khung hình (`flushSync` quanh `setState`), hoặc giữ chỗ đang đứng trong một ref và đọc từ đó. State đặt trong khung hình thì React vẽ sau vài mili giây; cú chạm rơi vào khoảng đó sẽ đọc chỗ cũ (mẫu: `glide` trong `ui/wheel-picker.tsx`).

- **Vùng cuộn nằm trong trang mà hàng bên trong đổi chiều cao** (`content-visibility`, chữ đang chạy, ảnh tới muộn): đặt `[overflow-anchor:none]` ở thẻ bọc vùng cuộn. Không có thì Chrome lấy một hàng bên trong làm mốc cho cả trang rồi đẩy trang theo.
- **Vùng bấm rộng hơn hình của nút mở** (`after:absolute after:inset-0` phủ cả thẻ): được, Menu, Select, Combobox tự hỏi chỗ thả chuột bằng `lib/hit-area`. Component mới mở khung nổi lúc nhấn chuột thì gọi `releasedOnTrigger(details)` trong `onOpenChange`.

Chấp nhận, vì là cách làm của trình duyệt (đo trên trang trống cũng vậy):

- WebKit: bấm chuột vào một nút rồi Shift+Tab thì focus đứng yên ở nút đó. Tới nút bằng bàn phím thì đi lại bình thường.
- Firefox, Safari: Tab tới phần tử đã lộ một phần thì trang không cuộn cho lộ hết. Chrome thì cuộn.

Test:

- Mỗi PR chạy bộ test hành vi trên ba trình duyệt: Chrome (`pnpm test:a11y`), WebKit là bộ máy của Safari (`pnpm test:webkit`), Firefox (`pnpm test:firefox`). Hai trình duyệt sau bỏ axe và năm bài quét từng trang; `.github/workflows/pages.yml` chạy phần đó bằng tay, trước khi ra bản mới hoặc sau khi nâng gói lớn.
- Mở trang rồi gọi `ready(page)` của `tests/hydrated` trước khi bấm, gõ, rê chuột: mạng im chưa phải là React đã gắn xong. React ghi khoá vào phần tử sớm hơn lúc gắn cả cây vào trang tới nửa giây trên máy bận, và chữ gõ trúng khoảng đó bị đặt lại về trống; hàm này chờ tới khi gắn xong. Bài tự sửa chữ hay phần tử của trang (`evaluate`) cũng phải chờ: lúc gắn vào, React trả chúng về như cũ. `check:rules` (module `test-ready`) báo bài nào bấm, sửa mà chưa chờ, kể cả khi trang được mở bằng một hàm khác trong `tests/`. Tới nút bằng bàn phím thì dùng `standOn(el)` của `tests/stand-on`. Bộ nhớ tạm: `allowCopy`, `pasted`, `copyText` của `tests/clipboard` (dán bằng phím thật, vì Safari và Firefox không cho đọc thẳng).
- Ca cần thứ chỉ Chrome có (giả ngón tay, bộ gõ, hất chuột bằng CDP) mang nhãn `{ tag: "@chromium" }`, kèm một dòng nói vì sao. Tách phần đó ra ca riêng để phần còn lại vẫn chạy ở cả ba. Ca giả điện thoại (`isMobile`) thì đặt cỡ màn trong `test.use({ viewport })`: gọi `setViewportSize` ở đó làm Playwright treo trên Firefox.
- Đợi khung nổi đứng yên bằng `settled(popup)` rồi mới đo, trỏ, bấm bên trong. Mục của menu, danh sách tìm thẳng từ trang (`page.getByRole("option", …)`) thì bấm bằng `clickItem(mục)`. WebKit báo chuyển động đã xong sớm hơn hình đang thấy khi máy vẽ chậm, nên hàm đó hỏi ở đầu một khung hình. Bấm vào khung còn đang mở thì Playwright thử lại, và mỗi lần thử nó tự cuộn trang: khung nổi có khi lật sang phía khác, bài đo chỗ đứng đỏ oan. `check:rules` (module `test-settled`) báo bài nào bấm vào trong khung vừa mở mà chưa chờ, kể cả khi khung nằm sau một biến hay hàm phụ của bài test.
- Phần vừa khép (menu, panel của tab, câu báo lỗi) còn ở lại trang cho tới hết chuyển động: tìm theo vai trò thì trúng cả phần cũ lẫn phần mới, và Playwright báo đỏ ngay chứ không chờ. Tìm menu theo tên của nó, panel bằng `openPanel(root)` của `tests/open-panel`, câu lỗi bằng `[data-slot=field-error]:not([data-ending-style])`, tooltip bằng `[data-slot=tooltip-content][data-open]`.
- Trang review gỡ một phần tử "muộn hơn một chút" (hàng bị xoá sau khi menu đóng) thì đếm giờ từ `onOpenChangeComplete(false)`, không đếm từ lúc bấm: trên máy chậm, menu còn đang khép thì hàng đã mất, và nút chưa kịp nhận lại focus.
- Phần tử phải hiện trọn trong khung cuộn: `inFullView(el)` của `tests/full-view`, không dùng `toBeInViewport({ ratio: 1 })`. WebKit bỏ phần lẻ của vị trí cuộn, cuộn hết cỡ vẫn hụt tới 1 px.
- Hai phần cũ, mới có đứng chung một khung hình không (đổi tab, đổi dòng lỗi): đo bằng `ResizeObserver`, nó chạy sau bố cục và ngay trước khi vẽ. Đo trong `requestAnimationFrame` hay `MutationObserver` thì thấy cả phần mà Base UI gỡ trước khi vẽ. Kèm một phép đối chứng: giữ phần cũ lại bằng chuyển động 60 ms thì phép đo phải báo.
- WebKit trên CI đứng hình ở lần vẽ đầu của mỗi trình duyệt vừa mở: 3 đến 6 giây không có khung hình nào, bốn trình duyệt cùng lúc, rồi tự chạy tiếp. Khung nổi đang đóng thì đứng nguyên đó. Vì vậy WebKit, Firefox chờ mỗi kỳ vọng tới 15 giây; đừng đặt thời hạn ngắn hơn cho từng kỳ vọng.
- Bấm Tab xong thì đo chỗ đứng bằng `expect.poll`: WebKit cuộn tới phần tử vừa nhận focus ở một lượt sau, không phải ngay trong lúc nhận phím.
- Đo giữa chừng một chuyển động: thêm một thẻ `<style>` kéo dài đúng chuyển động đó (chọn theo class sinh ra nó, để mất class là bài đỏ), rồi `pause()` và đặt `currentTime`. Đừng chỉ dựa vào khung hình kế: trên máy bận, một khung hình có khi dài hơn cả chuyển động 200 ms (mẫu: `slide` trong `tests/accordion.spec.ts`).
- Kết quả chỉ đúng trong một khoảng thời gian (khung chat chờ 200 ms chẳng hạn): đo luôn cả thời gian đã mất. Muộn thì đo lại, kịp thì lấy ngay kết quả đó (mẫu: `inTime` trong `tests/message-scroller-review.spec.ts`). Đừng thử lại cho tới khi đạt: như thế lỗi hiếm lọt qua.
- `click()` của Playwright nhấn và thả trong cùng một khoảnh khắc, người thật giữ chuột khoảng 90 ms: thứ gì hiện ra giữa hai lúc đó (khung nổi, lớp chặn trang, trang tự cuộn) thì `click()` không gặp. Bài về nút mở khung nổi thì viết đủ ba bước: `mouse.down()`, chờ khung hiện, `mouse.up()`.
- Phím tắt viết `ControlOrMeta+…`: máy Apple dùng Cmd, và trên iPhone, iPad thì Rich text editor chỉ nghe Cmd.
- Nút mở khung nổi khi rê chuột (Navigation menu, `openOnHover`): mở bằng phím (`press("Enter")`), hoặc chỉ rê mà không bấm. `click()` rê chuột tới trước rồi mới nhấn; nhấn sau hơn nửa giây thì Base UI hiểu là đóng, máy chậm là khung vừa mở đã mất.
- Toast tự ẩn sau năm giây. Bài cần nhiều toast cùng đứng đó thì gọi `holdToasts(page)` của `tests/hold-toasts` trước khi mở trang.
- Trang có video: thanh điều khiển đổi khi trình duyệt đọc xong phần đầu của tệp. Chờ thanh tua mở khoá rồi mới đo, đừng chỉ chờ trang.
- Bấm Space trên một link là cuộn trang, và trong lúc trang còn cuộn êm thì `focus()` không cuộn tới chỗ mới được (WebKit). Chỉ gửi Space cho nút.
- Giữ lại tệp trên đường truyền để thử lúc đang tải: chỉ giữ tệp riêng của phần cần thử. Trong WebKit, khung nhúng cần một tệp mà trang ngoài đang chờ thì cũng chờ theo; và trình duyệt nào cũng chỉ mở sáu đường tới một máy chủ HTTP/1.1.
- Vừa rê hoặc nhả chuột xong thì đo bằng `expect.poll`, đừng đo một lần: React vẽ bước kéo cuối sau khi chuột nhả vài mili giây, máy CI chậm thì lâu hơn. Cần đếm từng lần vẽ thì kéo từng đoạn, đoạn này vẽ xong mới kéo tiếp: mấy lần rê liền nhau có thể được vẽ chung một lần.
- Đọc tên nút mở trước khi mở khung nổi. Khung mở rồi thì trên máy Apple, phần tử canh của Base UI cũng mang vai trò nút, không có tên và đứng trước nút thật.
- Khoá một nút lúc chuột đang đứng trên nó: màu lúc trỏ còn giữ cho tới khi chuột nhích (`pointer-events: none` của trình duyệt là thế). Test đưa chuột ra chỗ khác rồi mới khoá.
- Phần tử quay mãi (Spinner) thì chỗ đứng và cỡ mỗi lần đo một khác: đừng so.
- Ca lúc đỏ lúc xanh thì tìm cho ra lý do; CI không tự chạy lại ca đỏ, vì trong số các ca như thế từng có lỗi thật (bánh xe đang trôi thì đứng sai chỗ, khung chat kéo người vừa cuộn lên về cuối). Làm khó trước, đừng chạy lại cho xanh: `HARD=closing` (phần đã khép ở lại 1,2 giây), `freeze` (đứng hình 3 giây khi khung nổi đầu tiên mở), `press` (giữ chuột, phím như người), `slow` (chậm bốn lần, chỉ Chrome), `late` (mỗi thao tác xong nghỉ thêm 0,7 giây), ví dụ `HARD=closing pnpm test:a11y tests/menu.spec.ts`; cả năm cách nằm ở `tests/hard-mode.ts`. Thứ chỉ hiện chốc lát (chữ "Đã chép" 2 giây, toast, phim mẫu 12 giây) thì xem ngay sau thao tác làm nó hiện, trước khi mở trang khác; phim cần còn chạy thì cho phát lặp. Trang tự đổi sau một lúc (dữ liệu tới trễ, dòng tự mất, cột đang trôi, thanh tự ẩn) thì mở qua `holdClock` của `tests/page-clock.ts`: giờ của trang đứng yên, chỉ trôi khi bài thử gọi `page.clock.runFor(ms)`. Phải thao tác đúng lúc một phần đang khép thì giữ nó ở lúc đó bằng một animation dài (`[data-ending-style] { animation: … 3600s !important }`), thao tác xong mới cho nó xong (`finish()`), đừng đua với chuyển động. Giới hạn riêng của một ca viết bằng `seconds()` của `tests/hard-mode.ts` để có thêm giờ ở chế độ làm khó (`check:rules` canh). Chạy lặp trên máy CI: `pages.yml`, chọn `behavior`, `repeat` 3, thêm `hard` nếu cần; lặp riêng một ca thì điền tên vào `grep`. Trang đứng hẳn mà tiến trình nhàn thì ghi lại bản ghi của trình duyệt trước khi nghi mã của mình (`docs/lessons.md`, 30/12/2026). Ca đỏ để lại ảnh và nội dung trang trong gói `failed-…` của lượt chạy.
- Vòng lặp dài qua nhiều trang, nhiều block, nhiều ô nhập thì tách thành mỗi thứ một ca: chạy song song được, đỏ là biết ngay ở đâu. WebKit, Firefox trên CI chậm hơn Chrome hai, ba lần nên mỗi ca có 60 giây thay vì 30.
- Kỳ vọng chỉ khác nhau theo trình duyệt khi đã đo và nhìn hình ở trình duyệt đó. Dung sai lấy từ số đo, không đoán. Không so nguyên văn chữ CSS đọc lại từ trình duyệt: mỗi nơi in một kiểu (tên font có hoặc không có dấu nháy, `U+0-FF` hay `u+0-ff`).
- Lỗi đã sửa thì giữ bằng test chạy được cả trong Chromium: `tests/firefox-mouse` cho chuột mang số 0, `tests/safari-engine` bật nhánh Safari trên máy Mac của Base UI (WebKit ở CI chạy trên Linux nên không tự vào nhánh đó).

## B24. Component chạy được trong test đơn vị (28/12/2026, Claude tự duyệt theo A13)

Người dùng thư viện viết test bằng Vitest, Jest: component chạy trong jsdom, happy-dom, nơi không có dàn trang và thiếu nhiều hàm của trình duyệt. Thiếu hàm thì component mất phần đó, không được dừng.

- Theo dõi cỡ: `watchSize(đọc, phần tử)` của `lib/watch-size`, không tự `new ResizeObserver(…)`. Giữ con trỏ: `holdPointer`, `capturePointer` của `lib/hold-pointer`. Hỏi màn hình: `matchesMedia`, `useMediaQuery` của `lib/media-query`.
- Cuộn, chuyển động gọi bằng `?.(`: `el.scrollIntoView?.(…)`, `scrollTo`, `scrollBy`, `animate`, `getAnimations`. Test giả chuột nên không có con trỏ thật: lỗi lúc giữ con trỏ thì bỏ qua.
- Không dùng `CSS.escape`: so thuộc tính bằng `getAttribute`, hoặc `[x=${JSON.stringify(id)}]` khi id do React sinh ra.
- `check:rules` chặn các chỗ gọi thẳng trong registry. Thử thật thì dựng một dự án Vitest ngoài repo, cài component bằng lệnh `shadcn add` rồi viết test bằng Testing Library như người dùng.

## B25. Chữ bị cắt phải đọc được đủ, người đọc tự giãn chữ (28/12/2026, Claude tự duyệt theo A13)

Người đọc khó khăn (loạn đọc, mắt kém) tự giãn dòng 1,5, giãn chữ 0,12, giãn từ 0,16 bằng tiện ích của trình duyệt. [WCAG 1.4.12](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html) (mức AA) đòi không mất chữ nào: không bị cắt, không đè lên nhau, và dấu ba chấm mới hiện ra thì phải có cách đọc phần bị giấu.

- **Nhãn một dòng** (`truncate`, `ONE_LINE`, `OWN_NAME`): thêm `onPointerEnter={titleWhenCut}` của `lib/inline-text` ở chính thẻ bị cắt. Component chạy được trên máy chủ thì dùng `<OneLine>` của `lib/one-line`, vì gắn sự kiện ở đó làm hỏng cả trang. Rê chuột vào chữ bị cắt thì hiện cả câu, còn thấy hết thì không hiện gì. `check:rules` (module `one-line`) báo chỗ thiếu; chỗ được miễn ghi lý do trong module đó.
- Không đặt `title` cố định cho nhãn: chữ còn thấy hết mà vẫn hiện lại một lần nữa là thừa, và trình đọc màn hình có thể đọc hai lần.
- Chữ dành riêng cho trình đọc màn hình (`sr-only`) đặt ngoài thẻ bị cắt, nếu không nó lẫn vào câu hiện ra.
- **Thứ tự mất đi (toast) hoặc chỉ dùng trên điện thoại**: không cắt chữ, cho xuống dòng. Chạm thì không có cách nào đọc phần bị cắt.
- Đoạn trích nhiều dòng (`line-clamp`) chỉ dùng trong mục có link tới bài đầy đủ.
- **Chiều cao cố định cho một khối có chữ** thì chừa chỗ cho dòng cao gấp rưỡi cỡ chữ; chữ hai dòng trở lên thì dùng `min-h`, không dùng `h`.
- Test: `tests/text-spacing.spec.ts` mở mọi trang docs (1280 và 390 px), 460 block (1024, 768, 390 px) và khung nổi với chữ đã giãn.

## B26. Block chịu được chữ dài gấp đôi, và cân ở màn 1024 px (28/12/2026, Claude tự duyệt theo A13)

Ai dùng block cũng thay chữ mẫu bằng chữ của mình, tiếng Đức hay tiếng Nga dài hơn tiếng Anh nhiều. Figma chỉ vẽ khung 1440 và 375, nên bề ngang ở giữa do code quyết, và 1024 px (iPad ngang, laptop nhỏ) là chỗ chật nhất của bản máy tính: khung 1240 chỉ còn 984.

- **Hai cột cạnh nhau** (chữ và ảnh): lấy bề rộng của Figma làm gốc rồi cho cả hai cùng hẹp lại, ví dụ cột chữ `desktop:flex-1 desktop:basis-[696px]`, ảnh `desktop:w-[512px] desktop:min-w-0`. Đừng đặt `desktop:shrink-0` cho ảnh: ảnh giữ nguyên cỡ thì cột chữ gánh hết phần thiếu, có block chỉ còn 150 px. Từ 1280 trở lên phải đúng số của Figma.
- **Ảnh nhỏ cạnh chữ** trong lưới hai cột: chừa chỗ tối thiểu cho chữ, `desktop:w-[min(320px,100%-240px)]`. Ảnh có `aspect-ratio` thì thêm `min-w-0`, nếu không chữ cao thêm là ảnh rộng thêm.
- **Hàng nút, hàng nhãn**: `flex-wrap`. Nhãn một dòng tính đủ bề rộng vào mọi khung bao ngoài, nên khung bao là mục flex, grid thì có `min-w-0`, cột canh giữa thì có `max-w-full`.
- **Nhiều cột chữ ngắn** (link ở footer): `flex flex-wrap`, mỗi cột `flex-1` với `basis` nhỏ. Các cột vẫn bằng nhau, cột có từ dài thì rộng thêm, hết chỗ thì xuống hàng. `grid-cols-6` thì từ dài chìa sang cột bên.
- **Chữ đặt trên ảnh**: khung chữ nằm trong dòng chảy của thẻ (`flex flex-col justify-end`), thẻ có `min-h`, không `absolute` trong thẻ cao cố định.
- **Cố ý lấn ra ngoài** (tiêu đề đè lên ảnh 120 px, dải kéo sát mép màn) thì viết bằng lề âm: đọc mã là biết, và bài đo không báo.
- Chữ mẫu không được đổi hình: so ảnh cũ và mới ở 1440, 1280, 768, 390 px, chỗ nào khác phải là chỗ cố ý sửa.
- Test: `tests/text-spacing.spec.ts` nhân đôi chữ của cả 460 block, báo chữ bị cắt, chữ hay nút chìa ra ngoài ô chứa nó quá 4 px, từ bị gãy, trang rộng hơn màn. Thanh điều hướng ở đúng 1024 px được miễn chữ gấp đôi (dài thêm nửa vẫn đủ chỗ).
- **Phần đặt nổi ở góc** (logo, dòng chân trang của trang đăng nhập): cột canh giữa theo chiều cao phải có `py` đủ chỗ cho chúng. `py-0` thì ở cửa sổ thấp (laptop 1366 x 768 chỉ còn khoảng 620 px) logo nằm đè lên tiêu đề.

### Máy tính bảng và laptop nhỏ (30/12/2026)

Figma không có khung nào giữa 393 và 1440 px, nên ở 768 và 1024 px phải mở từng block ra nhìn. Trước đợt này nhiều block ở 768 px vẫn mang dáng điện thoại. Từ 768 px:

- **Màn hình mẫu** rộng 640 (đúng nấc md của Screen mockup 3:2, riêng cỡ sm là 480), laptop và Modern screen cũng 640, ô chứa cao theo. Điện thoại giữ cỡ và đứng giữa ô: `tablet:start-[calc(50%-246px)]`, không tính từ mép trái.
- **Footer**: năm hay sáu cột liên kết một hàng, ô đăng ký 360 đứng cạnh lời mời ngắn (tiêu đề Display thì để ô ở dưới, rộng 448), dòng cuối nằm ngang.
- **Nút** không kéo dài cả hàng: `w-full tablet:w-auto`, `flex-col-reverse tablet:flex-row`.
- **Ba mục ngắn** (icon, tên, một câu) xếp ba cột. Ba thẻ nhiều chữ như bảng giá thì hai cột.
- **Hàng logo**: giới hạn bề rộng của hàng để chia đều, sáu logo thành 3 + 3 (`tablet:max-w-[600px]`), mười hai logo thành bốn hàng ba rồi ba hàng bốn. Từ 1280 px trở lại như Figma (`min-[1280px]:max-w-[none]`).
- **Thẻ cạnh nhau có nút hay đường kẻ ở giữa thẻ**: thẻ mượn hàng của lưới ngoài (`tablet:grid tablet:grid-rows-subgrid tablet:row-span-2 tablet:gap-0`, trên giấy `print:row-auto print:flex`), nhờ vậy mô tả một dòng và hai dòng vẫn thẳng nút. Thẻ nào bắt đầu ở hàng khác thì mọi thẻ phải có `row-start` rõ ràng, thiếu là lưới đẩy thẻ đó sang cột cuối.
- **Hình trang trí nối hai cột** (mũi tên vẽ tay, thẻ nổi lấn sang cột chữ) chỉ hiện đủ từ 1280 px: `min-[1280px]:block`. Ở 1024 px chữ xuống dòng khác đi, mũi tên sẽ chạy qua chữ.
- **Đầu trang ứng dụng**: ô tìm rộng 200 dưới 1280 px, từ 1280 px là 280 như Figma, nhờ vậy đường dẫn bốn cấp vẫn một dòng cạnh thanh bên.
- Giấy A4 dọc rộng khoảng 794 px nên bản in dùng bố cục máy tính bảng: sửa `tablet:` thì xem lại cả bản in.
- Trước khi coi một chỗ chồng nhau là lỗi, đọc ghi chú đầu tệp: tiêu đề của hero-05, hero-06 lấn sang ảnh 120 px là chủ ý của Figma.

## B27. Trang in ra giấy không mất thông tin (29/12/2026, Claude tự duyệt theo A13)

Trình duyệt bỏ màu nền khi in, và giữ nguyên chiều cao của khung cuộn. Người xem in hoá đơn, bảng số liệu, đoạn chat để lưu, nên thứ gì chỉ thể hiện bằng màu nền hay nằm trong phần bị cuộn khuất là mất.

- **Màu**: `:root` có `print-color-adjust: exact` (tokens/base.css), mọi phần tử theo. Không đặt lại ở từng component. Giấy luôn dùng giao diện sáng: `color.css` đổi `color-scheme`, biến thể `dark:` không chạy khi in. Đừng viết màu riêng cho giấy.
- **Khung mà component tự giới hạn** (mã thu gọn, bảng cuộn ngang, hàng chip cuộn ngang) thì component tự mở trên giấy: `print:max-h-[none]`, `print:overflow-visible`, `print:flex-wrap`.
- **Khung cuộn có chiều cao do nơi dùng đặt** (chat, vùng cuộn, lịch, ngăn nằm trong trang): `print-frame` ở khung, `print-frame-body` ở vùng cuộn (hai lớp trong tokens), `usePrintScroll(ref)` cho vùng cuộn cao có thể vắt qua hai tờ. Mặc định in đúng phần đang thấy, nguyên một khối. Khung đó, hay một khung bọc, có class `print:h-auto` thì mở hết nội dung. Hai lớp này dò đúng chuỗi `print:h-auto`, nên đừng viết chuỗi đó vào class của chính component: khung sẽ luôn mở. Khung cắt hay khung cuộn thường của nơi dùng mà có `print:h-auto` thì `tokens/base.css` đổi thành `overflow: clip`, để Chrome không bỏ mất dòng cuối. Vùng đang cuộn ngang thì giữ nguyên là khung cuộn khi in. Phần khuất có `contain: paint` để không bị tính vào số tờ: thiếu thì Chrome in thêm tờ trắng ở cuối. Khung có `data-print-fit` (lịch) cũng được mở khi không giấu gì.
- **Bảng rộng** rộng theo nội dung (`print:w-fit print:min-w-full`), trình duyệt tự thu cả trang cho vừa giấy.
- **Biểu đồ**: trình duyệt không chạy lại JavaScript khi dàn trang in, nên hình co theo `viewBox`. Biểu đồ và chú thích của nó là một khối.
- **Chia tờ**: thẻ, biểu đồ, hàng của bảng, mục của danh sách, cặp ô nhập, hàng thiết lập, hình minh hoạ có `print:break-inside-avoid`. Khối chữ dài (bong bóng, câu trả lời, mã, dòng thời gian, phần thu gọn) và thẻ chứa bảng thì chia được. Cả một section, chân trang, thẻ đăng nhập thì không đặt: khối cao hơn tờ đẩy nhau để trống cả tờ trước.
- **Khối không được chia mà có thể dài hơn một tờ** thì khung bọc không được là cột `flex` có khoảng cách. Khoảng cách rơi đúng mép tờ là Firefox bỏ mất phần sau tờ đầu của khối, không vẽ ở đâu cả. Khung bọc xếp khối trên giấy (`print:block print:space-y-…`), hoặc cho khối được chia (`print:break-inside-auto`). `lostInFirefox` trong `tests/stuck-on-paper.ts` canh việc này.
- **Phần nhô ra ngoài khung** (nhãn, icon, hình vẽ) phải nằm trong khoảng mà trình duyệt biết. Khung nhảy sang tờ sau thì phần nhô lên bị vẽ ở chân tờ trước. Khung vẽ: viền trong suốt trên giấy (`print:box-content print:border-y-[44px] print:border-transparent print:bg-clip-padding`). Thẻ trong lưới: `print:mt-…` ở `li`, cao bằng phần nhô.
- **Phần vẽ thò xuống dưới khung cắt** (điện thoại chỉ thấy nửa trên, hoạ tiết nền cao hơn khối): Firefox vẫn tính phần bị che vào số tờ, ra thêm tờ trắng ở cuối. Khung có chiều cao đặt sẵn: `print:contain-size`. Hoạ tiết nền: `print:max-h-full`. `overflow: clip` và `contain: paint` không có tác dụng ở đây.
- **Hoạ tiết căn giữa sau một icon** đặt bằng margin âm (`top-1/2 -mt-[384px]`), không bằng `-translate-y-1/2`: Firefox tính số tờ theo chỗ của hộp trước khi dời, nên hoạ tiết 768 px thành thừa một tờ.
- **Trang cao bằng màn hình** (`min-h-svh`) có thêm `print:min-h-0`: trên giấy, 100svh là cả một tờ, chỉ cần một thanh đầu trang đứng trên là thừa tờ trắng. `check:rules` báo chỗ thiếu. Khung ảnh, khung hình cao hơn 560 px ở màn rộng thì hạ xuống trên giấy (`print:h-auto`, `desktop:print:h-[560px]`): tờ A4 ngang chỉ cao 718 px, khung không vừa phần còn lại thì nhảy cả sang tờ sau.
- **Khung phải cao thêm được khi mép tờ đi qua**: dòng chữ rơi trúng mép sang tờ sau, khung cần thêm vài chục px. Chrome không cho mục của `flex`, `grid` cao thêm khi nó là cột `flex` có con `flex-1`, có con trực tiếp `h-full`, có chiều cao đặt sẵn, là khung cắt hay cuộn nằm trong cột được giãn, hoặc trải nhiều hàng lưới. Khi đó phần đứng sau nằm đè lên dòng cuối, hoặc dòng đó bị cắt. Khung nhỏ: `print:break-inside-avoid` ở chính nó (mục lưới `li` có thẻ `h-full` thì đặt ở `li`, đặt ở thẻ không đủ). Khung dài: `print:basis-auto` ở con `flex-1`, `print:h-auto` ở con `h-full`, hoặc `print:block` ở khung bọc. Hàng của khổ rộng mà xếp dọc ở khổ hẹp thì thêm `max-tablet:`, `max-desktop:` trước. `tests/stuck-on-paper.ts` chép đúng điều kiện của Chrome: block mới có biểu mẫu, lưới thẻ thì thêm tên vào ca "khung vắt qua hai tờ cao thêm được".
- **In xong, màn hình phải y như trước lúc in**: Chrome, Safari so media query với khổ giấy rồi báo cho trang, nên `useMediaQuery` bỏ qua lần báo lúc đang in; không đổi cây React theo `beforeprint`. Vùng đang cuộn mà trên giấy hết chỗ cuộn thì phải là `overflow: visible` hoặc `clip`: để `auto` thì Chrome đưa nó về đầu, trên cả màn hình.
- **Thứ nằm đè lên nội dung** (toast, nút nổi) có `print:hidden`: phần tử `fixed` được vẽ lại ở mỗi tờ. Thanh bên, thanh tab ẩn ở block và ở website, không ẩn trong component.
- **Khung nổi** (menu, danh sách chọn, popover, tooltip, lịch) có `print:hidden` ở phần định vị (Positioner): bản in dàn trang lại còn khung giữ toạ độ của màn hình, nên đè lên chữ.
- **Hộp thoại, ngăn kéo đang mở** thì in riêng, một lần, đủ nội dung; trang phía sau không in. Khung chỉ để điều hướng hay để chọn mang `print:hidden`: trang phía sau được in. Quy tắc chung ở `tokens/base.css`, khung mới dựng từ Dialog, Drawer không phải làm gì thêm.
- **Hàng tổng** là `print:table-row-group`: `tfoot` mặc định được in lại ở mọi tờ.
- **Khung có thể sang tờ sau** dùng viền thật trên giấy, không dùng lớp `::after` phủ kín: Firefox vẽ lớp phủ hụt ở tờ sau.
- **Tiêu đề đi cùng nội dung** (SectionHeader, nhãn của nhóm trong biểu mẫu, tiêu đề trang docs): nhóm tiêu đề có cả `break-after-avoid` lẫn `break-inside-avoid` (chỉ có cái đầu thì tiêu đề vẫn rời khỏi dòng ghi chú của nó). Firefox bỏ qua `break-after`, chấp nhận.
- **Hàng thẻ lướt ngang** (Carousel, hàng thẻ riêng của block) xếp xuống dòng trên giấy: khung `print:overflow-visible print:flex-wrap`, thẻ `print:break-inside-avoid`, nút và chấm `print:hidden`. Đừng để "chỉ in phần đang thấy": thẻ có lớp `absolute` nằm ngoài mép làm Chrome thu cả trang còn hai phần ba.
- **Hình máy vẽ bằng thẻ `div` rồi thu nhỏ bằng `scale`**: gốc của hình có `print:contain-size`, khung bọc có `print:break-inside-avoid`. Thiếu cái đầu thì Chrome vẫn chia đôi hình, hoặc thu cả trang còn hai phần ba. Ảnh, tiêu đề trong bài viết có `break-inside-avoid`, `break-after-avoid`.
- **Tờ A4 dọc rộng 718 px, theo bố cục điện thoại.** Phần giấu ở cỡ đó mà là nội dung (bài sau nút "Load more", mô tả) thì thêm `print:block` hay `print:flex`. Phần chỉ mở khi rê chuột cần class `print:` riêng: Chrome tự mở vì giấy không có chuột, Firefox thì không.
- **Container query trong Firefox** không có hiệu lực khi in ([bug 2003822](https://bugzil.la/2003822)): phần đổi `display` theo khung còn mất luôn nội dung. Một quy tắc trong `tokens/base.css` chỉ Firefox đọc làm trang rộng hơn tờ giấy 3 px để nó dàn lại lần hai. Chỉ gỡ khi Mozilla đã sửa.
- **Lưới nhiều hàng không là con trực tiếp của cột `flex`** khi phía dưới còn nút hay chữ: Firefox đặt phần đó đè lên thẻ cuối. Khung cha thành khối thường trên giấy: `print:block print:space-y-7xl`.
- **Khung bo góc là `flex` hay `grid`** dùng thêm `print:overflow-clip`: có `overflow-hidden` thì Firefox coi khung là một khối liền, cắt ngang dòng chữ ở mép tờ. Lưới dài hơn một tờ cũng bị cắt như vậy, nên danh sách sự kiện của lịch là hàng `flex` trên giấy.
- **Nút trong hàng tên cột** là `print:contents`: Chrome không vẽ nút ở hàng tên cột lặp lại từ tờ thứ hai.
- **Bảng có `<caption>` nằm trên bảng hoặc `sr-only`** làm Chrome để hàng tên cột đứng một mình ở cuối tờ (chú thích hiện ở dưới bảng thì không). `tokens/base.css` có `break-before: avoid` cho hàng đầu tiên của thân bảng, áp dụng cho mọi bảng, không phải viết lại. Firefox bỏ qua, chấp nhận: hàng tên cột vẫn lặp lại ở tờ sau.
- **`thead` chỉ chứa tên cột.** Trình duyệt lặp `thead` ở mỗi tờ, nhưng Chrome bỏ qua khi nó cao hơn một phần tư tờ ([mã nguồn](https://github.com/chromium/chromium/blob/main/third_party/blink/renderer/core/layout/table/table_layout_algorithm.cc)): bảng so sánh gói để giá, mô tả, nút ở hàng đầu của `tbody`. Hàng của bảng tự dựng có `print:break-inside-avoid`, hàng tên nhóm thêm `print:break-after-avoid`.
- **Hộp nhỏ có nền, viền hay bóng** (Badge, Switch, Segmented control, Time slot, Kbd, Tag input, ô mã) mang `print:break-inside-avoid`: Chrome chia đôi mọi hộp vẽ bằng CSS, trừ nút và `<img>`. Ô trống giữ chỗ cho ảnh và ô chỉ chứa một hình (logo, icon) đã có quy tắc chung trong `tokens/base.css`, trừ lớp `absolute` (chia theo khung chứa nó). Ô trống có thể cao hơn một tờ (cột ngày không có sự kiện của lịch) thì thêm `print:break-inside-auto`. `tornOnPaper` trong `tests/stuck-on-paper.ts` tìm hộp bị xé: component, block mới có hộp nhỏ thì thêm tên trang vào ca "hộp nhỏ không bị xé đôi ở mép tờ".
- **Ảnh hay khung ảnh có chữ cao hơn 560 px ở màn rộng** thì hạ còn 560 trên giấy ngang: `desktop:print:h-[560px]`; khung có `min-h` thì đổi `min-h`, ảnh theo tỉ lệ (`aspect-…`) thì đổi `max-h`. Ảnh cao bằng biểu mẫu đứng cạnh thì để nguyên.
- **Lề dưới không vừa phần còn lại của tờ thì cả lề sang tờ sau**, thành tờ trắng. Block chỉ có một khung cao mà lề trên dưới 96 px thì section thêm `desktop:print:py-7xl`: 48 + 560 + 48 vừa một tờ ngang 718 px.
- **Lưới một hàng nằm trong khung có chiều cao cố định** (lưới giờ của lịch) là `print:flex`: Firefox đẩy cả hàng lưới sang tờ sau khi phần còn lại của tờ không đủ, mà khung không cao thêm nên nội dung mất. Cột phải thẳng với hàng tên ở trên: đặt bề rộng bằng class, đừng để lưới tự chia.
- `SidebarInset` là khối thường trên giấy: hai khung `flex` dọc lồng nhau làm Chrome tính thiếu chiều cao của bảng dài, chân bảng bị cắt.
- Test: `tests/print.spec.ts`, chạy trên cả ba trình duyệt. Muốn xem hình thật thì in ra PDF bằng `page.pdf()`, đừng chỉ xem `emulateMedia`: hai thứ khác nhau ở phần tử `fixed` và chỗ ngắt trang. Xem cả PDF của Firefox: nó chia bảng khác Chrome.

## B28. Không chèn thẻ style, script lúc chạy (29/12/2026, Claude tự duyệt theo A13)

Website của ngân hàng, cơ quan nhà nước hay đặt Content-Security-Policy cấm thẻ `style` không rõ nguồn. Component phải chạy được ở đó mà nơi dùng không cần truyền nonce.

- Không `<style>`, `<script>`, `eval`, `insertRule`, `adoptedStyleSheets` trong registry; CSS nằm trong class. `check:rules` báo chỗ vi phạm.
- `useEditor(` của Tiptap luôn có `injectCSS: false`; CSS nền của ProseMirror là hằng `EDITOR_BASE` trong `ui/rich-text-editor.tsx`. Nâng Tiptap thì so lại với tệp `style.ts` của họ.
- Thuộc tính `style` thì được: giá trị chỉ biết lúc chạy (phần trăm, màu của dữ liệu). Nơi dùng cần `style-src-attr 'unsafe-inline'`, trang Installation có ghi.
- Ba thư viện vẫn tự chèn thẻ `style`: sonner (có tệp CSS để nạp thay), Base UI (hình không đổi khi bị chặn; tắt bằng `CSPProvider disableStyleElements`), next-themes (của nơi dùng, truyền `nonce`).
- Test: `tests/strict-csp.spec.ts` mở trang với chính sách chặt, chỉ ba thư viện trên được phép bị chặn.

## B29. Đoạn văn, liên kết trong ô chữ (29/12/2026, Claude tự duyệt theo A13)

Tailwind bỏ khoảng cách mặc định của thẻ `p` và gạch chân của thẻ `a`. Chỗ nào chữ có hơn một đoạn mà quên đặt lại thì thành một khối chữ dính liền, và liên kết trông như chữ thường.

- Hai đoạn văn, hay đoạn văn và danh sách, đứng liền nhau thì cách nhau một cỡ chữ: `space-y-[1em]` trên khung chứa bài viết trong block, text style `Paragraph/Text sm, md, lg, xl-Regular` ở Figma. Chữ ký, địa chỉ ở cuối thư đứng liền nhau.
- Ô chữ của component không tự viết lại điều đó. `tokens/base.css` có hai luật chung: một cho các đoạn trong ô mô tả (`data-slot` kết thúc bằng `-description`), `AccordionContent`, `DialogBody`, `TraceCollapsibleContent`; một cho thẻ `a` không có class ở các ô mô tả, câu lỗi của Field, tiêu đề Alert, tin nhắn. Thêm ô nhận văn bản dài mà tên khác thì thêm vào hai luật đó.
- Hai luật nằm ở lớp `base` nên class ở nơi dùng luôn thắng, và ô được nơi dùng xếp bằng `flex`, `grid` thì theo `gap` của họ. `Link`, `Button`, thẻ `a` đã có class giữ nguyên.
- Khung chat (`message-body`, `bubble-body`, `assistant-message-body`) là cột `flex` có khe riêng: mỗi khung cộng thêm cho đủ 16 px.
- Ô soạn của Rich text editor cũng theo một cỡ chữ. Có tiêu đề trong bài thì tiêu đề xa đoạn trước (20 px), gần đoạn sau (8 px).
- Vùng chứa chung (Collapsible, Tabs, ô bảng, Popover, `CardContent`, `DrawerBody`) không đặt gì, nơi dùng tự xếp, như shadcn.
- Ô mô tả nhận được vài đoạn thì là `div`: HTML không cho `p` nằm trong `p`.
- Dòng Figma vẽ gạch đầu dòng thì code là `<ul>` thật. Dưới desktop, hai cột chữ của một bài nối tiếp nhau như hai đoạn văn.
- Test: `stuckParagraphs` (`tests/cut-text.ts`) chạy ở mọi trang docs và block trong `tests/text-spacing.spec.ts`; `tests/text-slots.spec.ts` đo từng ô chữ.

## B30. Ô nhập trong form (29/12/2026, Claude tự duyệt theo A13)

Ô nhập phải chạy đúng trong bốn loại form: form thường của trình duyệt, Form của Base UI, Server Action của React, và thư viện form (React Hook Form, TanStack Form, Formisch). Thêm component có giá trị thì đủ các việc dưới đây.

- **Con trỏ tới ô sai**: `ref` trỏ tới phần mà gọi `focus()` là vào đúng chỗ điền được. Nhóm nhiều phần dùng `useGroupRef`; phần nhìn thấy hoặc ô ẩn của `FieldOwner` mang `aria-invalid`, để nơi tìm `[aria-invalid=true]` cũng gặp.
- **`onBlur` chạy một lần**, khi con trỏ rời cả ô, kể cả phần nổi vẽ ở cuối trang: `onLeave` (ô không có phần nổi), `useLeave` hoặc prop `onBlur` của `FieldOwner` (có phần nổi). Ghi giá trị trước, gọi `onBlur` sau. Hẹn giờ thì dùng `soon`, đừng `setTimeout` trần: chạm bằng ngón tay thì cú click tới trước cả hẹn giờ 0 ms, và trên Safari thì ô chữ trong phần nổi mất focus khoảng 0,1 giây trước khi focus về nút mở.
- **Form nhập lại**: ô giữ giá trị bằng React dùng `useFormValue` (gốc là component của Base UI) hoặc `useFormReset` (tự giữ giá trị), trả về `defaultValue` đang có, bỏ phần gõ dở, không gọi `onValueChange`. `value` thành `undefined` cũng là xoá.
- **Chữ không đọc được**: ô chữ và ô ẩn cùng đặt `setCustomValidity` ngay trong sự kiện, `FieldOwner` nhận `problem` và `wrong` để Field hiện câu đó cùng lúc với viền đỏ. `wrong` chỉ dành cho ô đang tô đỏ: khoảng ngày mới chọn một đầu là còn đang chọn, để Field kiểm lúc gửi. Ô chữ không mang `name`: mang thì form gửi đi nguyên chữ sai.
- Danh sách chỉ để đổi cách xem (dạng mã màu) có `form=""`: không gửi đi, không bị nhập lại.
- `FieldError`: kiểm `children` bằng `isBlank`, không dùng `??`. `{error && "…"}` cho ra `false` chứ không phải `undefined`.
- Mỗi lúc một câu lỗi (30/12/2026): dòng có `match` là luật của trình duyệt đứng trước, dòng của `validate` và dòng không có `match` nhường chỗ. Lý do, giới hạn: [docs/mapping/field.md](mapping/field.md).
- Field nằm trong Field (`FieldSide`, `FieldOwner`) đăng ký lệnh kiểm của nó với Field ngoài qua `addInner`, không thì nhập lại xong ô phụ còn đỏ.
- Mỗi loại ô mới thêm vào bốn trang thử: `/review/form-library`, `/review/form-reset`, `/review/field-controls` và `/review/field-controls/required`. Test chạy qua mọi loại ô có trong trang.
- Câu nào trong docs nói về một thư viện form thì phải chạy thử với thư viện thật trước. Mẫu mã được kiểm kiểu bằng tệp rút gọn trong `scripts/lib/docs/*.d.ts`; đổi mẫu thì kiểm lại với gói thật, ngoài repo.

## B31. Màu và cỡ icon trong component (30/12/2026, Claude tự duyệt theo A13)

Icon không mặc nhiên lấy màu của chữ đứng cạnh. Figma gắn cho icon một biến `fg-*` riêng, thường nhạt hơn chữ một bậc, để mắt đọc chữ trước.

| Vai trò | default | hover, active |
|---|---|---|
| Icon cạnh chữ của nút phụ, link xám, mục điều hướng, ô chọn | `fg-quaternary` | `fg-quaternary_hover` |
| Icon cạnh chữ của thứ để chọn hay để đọc (chip, mục menu, Tag, tệp đang tải) | `fg-quaternary` | như default |
| Icon đứng một mình, cần thấy rõ (mắt mật khẩu, nút chỉ icon trong Button group, X của banner, icon đầu Drawer) | `fg-tertiary` | `fg-tertiary_hover` |
| Icon của nút, link, chip màu brand | `fg-brand-secondary` | `fg-brand-secondary_hover` |
| Dấu check, dấu X của thứ đang chọn | `fg-brand-primary` | `fg-brand-secondary_hover` |
| Icon của việc phá huỷ trên nền nhạt | `fg-error-secondary` | `fg-error-primary` |
| Icon trạng thái: có nền nhạt cùng màu, hoặc đứng cạnh chữ cùng màu | `fg-success-primary`, `fg-error-primary` | như default |
| Icon trạng thái trên nền trang | `fg-success-secondary`, `fg-error-secondary` | như default |
| Icon trên nền đậm | theo chữ, mờ 0,6 | mờ 0,7 |

Cỡ icon theo size, đọc từ Figma. Ô nhập nhỏ hơn nút một bậc: cùng size `sm`, nút dùng icon 20, ô nhập dùng 16.

| Component | 16 px | 20 px | Khác |
|---|---|---|---|
| Button, Icon button | 2xs, xs | sm, md, lg, xl | |
| Button utility | 4xs, 3xs, 2xs | xs | |
| Close button | 3xs, 2xs, xs | sm, md, lg | 5xs, 4xs: 12; xl: 24 |
| Toggle, Toggle group | xs | sm, md, lg | |
| Link | xs | sm, md | |
| Input group, Password, Date input, Combobox, Time picker | xs, sm | md, lg | icon lỗi, trợ giúp luôn 16 |
| Select; ô bấm và dòng danh sách của Combobox | icon trong ô, icon trong dòng menu: xs, sm; mũi tên: xs, sm, md | icon: md, lg; mũi tên: lg | mũi tên của Select nằm trong Input group: xs, sm 12 |
| Inline select | sm | md | |
| Number input | xs | sm, md, lg | mũi tên chồng dọc: 12, lg 14 |
| Chip, Dropdown chip, Suggestion chip | 3xs, xs, sm | md | nút xoá: 12, md 16 |
| Segmented control | xs, sm | md, lg | |
| Tabs | sm, md | lg | |

`tests/icons.spec.ts` đo bảng này trên trang có đủ mọi size. Trang duyệt của một component phải có hàng cho từng size, và cho từng kiểu có icon ở mỗi size: thiếu một size là lệch không ai thấy (Input group `sm` sai từ 14/12 tới 30/12/2026 vì vậy; icon trước giá trị của Select chỉ được bày ở md nên xs, sm sai mà phép so mọi trang cũng không thấy).

- **Luật của component chỉ áp cho icon của chính nó.** Viết `[&_svg]:size-5` ở nơi nhận nội dung tuỳ ý (tab, mục menu, ô nhập, nút) thì icon của Badge, Kbd, Checkbox nằm bên trong cũng bị phóng to, đổi màu. Cách viết:
  - cỡ: `[&_:where(svg:not(&_[data-slot]:not([data-slot=<phần riêng>],[data-slot=spinner],&)_svg))]:size-4`
  - màu: `[&_:where(svg:not([class*='text-'],&_[data-slot]:not([data-slot=spinner],&)_svg))]:text-fg-quaternary`
  - Đọc là: mọi `svg`, trừ `svg` nằm trong một phần tử khác có `data-slot`. Phần riêng của component thì kể tên ra; `&` cuối danh sách là khung cùng kiểu nằm trong nhau.
- `:where` giữ độ ưu tiên bằng một class, nên ba thứ này luôn thắng: cỡ icon của phần tử nhỏ (`[&_svg]:size-3` của Badge), class màu đặt ngay trên icon, `className="[&_svg]:size-6"` của nơi dùng.
- Nhiều trạng thái thì đặt biến theo trạng thái ở gốc (`[--tab-icon:…]`), chỉ một luật dài đọc biến đó.
- Nơi chỉ chứa đúng icon của nó (ô icon, nút X, dấu tích) vẫn viết `[&_svg]:size-4`. Module `icon-scope` của check:rules giữ danh sách những nơi đó, chỗ mới thì báo lỗi.
- Component có ô bọc icon (`data-slot="…-icon"`) thì màu đặt ở ô bọc, không đặt lên `svg`.
- Vòng quay lúc tải theo màu chữ, vì nó thay cho chữ.
- Hàm `…Variants` xuất ra ngoài phải đúng cả khi không gọi `cn`: nếu một giá trị đè màu của giá trị khác thì gộp sẵn trong hàm. Test `tests/variant-classes.spec.ts` thử mọi tổ hợp.
- Đọc màu icon trong Figma thì đặt `figma.skipInvisibleInstanceChildren = false` trước: mặc định công cụ bỏ qua mọi thứ nằm trong instance đang ẩn, mà ô icon của phần lớn set ẩn sẵn.
