# Kế hoạch sinh tokens.css (Linh duyệt 11/12/2026)

Viết 11/12/2026 theo B1 (`docs/ui-rules.md`), dựa trên Variables đọc trực tiếp từ Figma cùng ngày. Linh duyệt 11/12/2026; làm ở Giai đoạn 1. Chỗ đánh dấu **(kiểm ở GĐ1)** là điều cần thử bằng build thật trước khi chốt.

## 1. Hiện trạng Variables (đã đo)

| Collection | Biến | Mode | Sang code thành |
|---|---|---|---|
| `0. Primitives` | 469 (425 màu, 44 số) | Value | `:root`, không sinh class |
| `1. Brand` | 47 màu | 10 brand | khối `[data-brand="…"]` |
| `2. Neutral` | 20 màu | 5 neutral | khối `[data-neutral="…"]` |
| `3. Color` | 497 màu | Light, Dark | `@theme` (sinh class) + khối Dark |
| `4.1 Spacing` | 36 | 1 | `@theme` |
| `4.2 Radius` | 55 | Default, Ultra rounded | `@theme` + khối `[data-radius="ultra-rounded"]` |
| `4.3 Width` | 28 (gồm 2 mốc breakpoint thêm 11/12/2026) | 1 | `@theme` (`--breakpoint-*` thành namespace breakpoint của Tailwind) |
| `4.4 Size` | 23 | 1 | `:root` (icon-size, control-height, target, border-width) |
| `4.5 Motion` | 8 | 1 | `@theme` (`--ease-*` alias) + `:root` (`--duration-*`, thêm `ms`) |
| `4.6 Tactile` | 10 màu | brand, gray, green, red | `components/tactile.css`, `[data-tactile-tone]` |
| `4.7 Button` | 78 màu | 1 | `components/button.css` |
| `5. Breakpoint` | 50 (48 số, 2 boolean không sang CSS) | Desktop, Tablet, Mobile | `:root` + media query (mobile trước) |
| `6. Typography` | 23 chuỗi | 10 font | khối `[data-font="…"]` |
| `7. Content`, 2 `.Doc` | 221 | | Không sang code |

Code syntax: 0 thiếu, 0 trùng, mọi giá trị dạng `var(--…)`. Chuỗi alias thật, ví dụ: `text-primary` Light = `--color-neutral-900`, Dark = `--color-neutral-50`; `focus-ring` Light = `--color-brand-text`, Dark = `--color-brand-500`; `utility-red-700` Light = `--color-red-700`, Dark = `--color-red-300`.

## 2. Nguồn dữ liệu: JSON DTCG trong `tokens/`

**Đã làm 11/12/2026:** `tokens/*.json` có 13 file, 1.344 biến; 2.473 alias đều trỏ đúng. Cách xuất: `scripts/figma/README.md`. Dạng thật khác bản dự kiến ở hai chỗ:

- Gốc đường dẫn alias là slug collection (`{color.Colors.Text.text-primary}`, `{neutral.Scale.900}`), vì tên collection có dấu chấm (`3. Color`) trùng ký tự phân cách của DTCG.
- `4.7 Button` (và vài biến `0. Primitives`) dùng alias kèm opacity của Figma: lưu `{"$alias": "{primitives.Colors.Base.white}", "alpha": 0.4}`. `tokens:build` (chưa viết) sẽ sinh `color-mix(in srgb, var(--color-white) 40%, transparent)`.
- Không có `id` biến trong JSON (đổi theo từng file, làm `git diff` rối); dùng `codeSyntax` làm khoá.

Kế hoạch ban đầu:

REST API Variables của Figma chỉ mở cho gói Enterprise, nên không gọi API. Cách đề xuất:

1. Claude chạy một script **chỉ đọc** qua Figma MCP (`use_figma`), xuất mỗi collection thành `tokens/<collection>.json` theo DTCG: `$type`, `$value` theo từng mode, alias giữ dạng `{color.neutral.900}`, thêm `$extensions.figma` gồm `codeSyntax`, `scopes`, `id`.
2. Commit JSON (có lịch sử để thấy Figma đổi gì).
3. `pnpm tokens:build` (Node, `scripts/tokens-build.ts`) đọc JSON, sinh CSS. Biến thiếu Code syntax thì dừng và báo (B1).

Giai đoạn 5 thay bước 1 bằng plugin hoặc tác vụ tự động; bước 2, 3 giữ nguyên.

## 3. Cấu trúc file sinh ra

```
registry/healing/tokens/
  tokens.css            file duy nhất app import; @import theo thứ tự dưới
  primitives.css        :root { --color-red-700: …; … }           (0. Primitives)
  brand.css             :root, [data-brand="blue"] {…} [data-brand="orange"] {…} …
  neutral.css           :root, [data-neutral="neutral"] {…} [data-neutral="stone"] {…} …
  theme.css             @theme { --color-text-primary: …; --radius-sm: …; … } (giá trị Light, Default)
  modes.css             [data-theme="dark"], .dark {…}  [data-radius="ultra-rounded"] {…}
                        [data-font="…"] {…}  @media (min-width: …) {…}
  aliases.css           lớp alias shadcn mỏng (mục 6)
  components/button.css 4.7 Button, không vào @theme
  components/tactile.css 4.6 Tactile theo [data-tactile-tone]
```

Ánh xạ mode sang thuộc tính HTML (B1):

| Collection | Thuộc tính | Giá trị (slug từ tên mode) | Mặc định |
|---|---|---|---|
| 3. Color | `data-theme` (và `.dark`) | `light`, `dark` | light |
| 1. Brand | `data-brand` | blue, orange, amber, yellow, lime, green, emerald, cyan, violet, rose | blue |
| 2. Neutral | `data-neutral` | neutral, stone, taupe, mist, olive | neutral |
| 4.2 Radius | `data-radius` | default, ultra-rounded | default |
| 6. Typography | `data-font` | inter, m-plus-2, geist-mono, tasa-orbiter, mona-sans, archivo, allo, fraunces, onest, bricolage-grotesque | inter |
| 4.6 Tactile | `data-tactile-tone` (trên component) | brand, gray, green, red | brand |
| 5. Breakpoint | media query | Mobile (mặc định), Tablet từ 768, Desktop từ 1024 (`--breakpoint-tablet`, `--breakpoint-desktop` ở 4.3 Width) | mobile-first; Tailwind sinh `tablet:`, `desktop:` và bỏ sm, md, lg, xl mặc định |
| 7. Content | `:lang()` | | không xuất biến |

### Điểm kỹ thuật quan trọng: đổi chủ đề trên một khung con

Figma cho đặt mode trên từng frame. Trong CSS, biến kiểu `--color-text-primary: var(--color-neutral-900)` được tính **một lần** tại phần tử khai báo nó (`:root`) rồi truyền xuống; khung con đặt `data-neutral="stone"` sẽ **không** đổi `text-primary` nếu chỉ khai báo ở `:root`.

Cách xử lý: khai báo lại khối semantic trên mọi phần tử có thuộc tính chủ đề:

```css
:root, [data-theme], [data-brand], [data-neutral] {
  --color-text-primary: var(--color-neutral-900);
  /* … 497 biến 3. Color, giá trị Light … */
}
[data-theme="dark"], .dark { --color-text-primary: var(--color-neutral-50); /* … */ }
```

Đánh đổi: CSS dài hơn (khối 497 biến lặp ở selector chung, không nhân bản theo số brand), bù lại một section brand Orange, một card nền Dark trong trang Light đều chạy đúng như Figma. **(kiểm ở GĐ1: trang thử lồng 3 cấp brand, neutral, dark)**

## 4. Tailwind: class nào được sinh

- `--color-*` của `3. Color` khai báo trong `@theme` nên có class: `text-text-primary`, `bg-bg-primary`, `border-border-secondary`, `bg-utility-red-100`.
- Không đưa `0. Primitives`, `1. Brand`, `2. Neutral` vào `@theme` (spec 6 cấm dùng trực tiếp ngoài 3. Color) và tắt bảng màu mặc định của Tailwind (`--color-*: initial;` đầu `@theme`). Như vậy `text-blue-600` không tồn tại, khớp kiểm tra A7.
- Nhóm `Component colors/*` riêng một component (FIGMA_FEEDBACK #3): chờ Linh xác nhận rồi mới quyết có vào `@theme` hay không.
- Kích thước: `--spacing-xs` → `p-xs`, `gap-xs`; `--radius-sm` → `rounded-sm`; `--width-*` dùng qua `w-(--width-md)`. **(đã kiểm 11/12/2026: có trùng, xem mục 9)**
- Chữ: alias `--text-sm: var(--font-size-text-sm)` và `--text-sm--line-height: var(--line-height-text-sm)` để có class `text-sm` đổi theo breakpoint; `--font-body: var(--font-family-body)`, `--font-display`, `--font-mono`. Font weight quy đổi tên style sang số (Thin 100 … Black 900, `*-italic` thành `font-style: italic`) (FIGMA_FEEDBACK #4).
- Motion: `--ease-standard: var(--easing-standard)` → `ease-standard`; `duration-*` dùng qua `duration-(--duration-fast)`.

**Tên class gọn (đề xuất, Linh duyệt ở GĐ1):** theo Untitled UI React, thêm alias riêng từng thuộc tính để viết `text-primary` thay `text-text-primary`:

```css
@theme inline {
  --text-color-primary: var(--color-text-primary);      /* text-primary */
  --background-color-primary: var(--color-bg-primary);  /* bg-primary */
  --border-color-secondary: var(--color-border-secondary); /* border-secondary */
}
```

Tên biến CSS gốc giữ nguyên theo Figma; alias chỉ đổi tên class. **(kiểm ở GĐ1 với Tailwind 4.3: namespace theo thuộc tính còn được hỗ trợ không; nếu không thì giữ `text-text-primary`)**

**Hàm `cn` (đo 11/12/2026):** shadcn dùng gói `cn` (thay tailwind-merge). Với tên token tự đặt nó chưa biết nhóm: `cn("p-xs", "p-md")` giữ cả hai, `cn("text-sm", "text-display-xs")` giữ cả hai (class thắng tuỳ thứ tự CSS, không theo thứ tự viết). Màu thì gộp đúng (`bg-bg-primary` + `bg-utility-red-100` còn một). `tokens:build` (chưa viết) sẽ sinh thêm `registry/healing/lib/cn-config.ts` khai báo nhóm `spacing`, `font-size`, `radius`, `shadow` từ token (`createCn` của `cn/config`), kèm test.

## 5. Effect style và text style (đã chốt 11/12/2026, AI Guide spec 1 mục 8)

Style không có Code syntax; quy luật cố định trong script, tên ghi ở dòng `Code: …` cuối description để Dev Mode thấy:

| Figma | CSS | Class |
|---|---|---|
| `Shadows/Base/shadow-xs` … `shadow-3xl`, `shadow-xs-skeuomorphic` | `--shadow-xs` … | `shadow-xs` |
| `Focus rings/focus-ring`, `focus-ring-shadow-xs`, `-error`, `-inverse`… | `--shadow-focus-ring`, `--shadow-focus-ring-shadow-xs`… | `shadow-focus-ring` (dùng với `focus-visible:`) |
| `Backdrop blurs/backdrop-blur-sm` … `xl` | `--blur-sm` … | `backdrop-blur-sm` |
| `Text sm/Medium` (80 style, gồm `Code/*`, `Uppercase/*`) | không tạo biến mới | `text-sm font-medium` (+ `font-mono`, `uppercase`) |
| Nhóm trang trí (Turbo, Ultra, 3D, Glass, Colored, Portfolio mockups, Avatars, Logo, Featured icon, Tactile, Button) | chỉ xuất khi component cần | |

Màu trong shadow đã gắn biến `3. Color` (ví dụ `--color-shadow-dark-xs`), nên shadow tự đổi theo Light, Dark.

## 6. Lớp alias shadcn mỏng (B1)

Chỉ để khung shadcn, Base UI chạy; component Healing UI không dùng. Bảng đầy đủ đề xuất:

| Biến shadcn | Trỏ tới token Healing |
|---|---|
| `--background` | `--color-bg-primary` |
| `--foreground` | `--color-text-primary` |
| `--card`, `--popover` | `--color-bg-primary` |
| `--card-foreground`, `--popover-foreground` | `--color-text-primary` |
| `--primary` | `--color-bg-brand-solid` |
| `--primary-foreground` | `--color-text-on-brand-solid` |
| `--secondary` | `--color-bg-secondary` |
| `--secondary-foreground` | `--color-text-secondary` |
| `--muted` | `--color-bg-secondary` |
| `--muted-foreground` | `--color-text-tertiary` |
| `--accent` | `--color-bg-primary-hover` |
| `--accent-foreground` | `--color-text-primary` |
| `--destructive` | `--color-bg-error-solid` |
| `--border` | `--color-border-secondary` |
| `--input` | `--color-border-control` |
| `--ring` | `--color-focus-ring` |
| `--chart-1` … `--chart-5` | `--color-chart-1` … `--color-chart-5` |
| `--sidebar` | `--color-bg-secondary` |
| `--sidebar-foreground` | `--color-text-secondary` |
| `--sidebar-primary`, `--sidebar-primary-foreground` | `--color-bg-brand-solid`, `--color-text-on-brand-solid` |
| `--sidebar-accent`, `--sidebar-accent-foreground` | `--color-bg-primary-hover`, `--color-text-primary` |
| `--sidebar-border`, `--sidebar-ring` | `--color-border-secondary`, `--color-focus-ring` |
| `--radius` | `--radius-lg` (10 px, gần mặc định 0.625rem của shadcn) |

## 7. Đơn vị

Figma lưu px. Đề xuất: cỡ chữ và cao dòng đổi sang `rem` (tôn trọng cỡ chữ người dùng đặt trong trình duyệt, WCAG 1.4.4); spacing, radius, width, border giữ `px` cho khớp số Figma khi Linh soát. `radius 9999` giữ nguyên.

## 8. Kiểm tra đi kèm

- `tokens:build` dừng khi: biến thiếu Code syntax, Code syntax trùng, alias trỏ tới biến không tồn tại, mode mới chưa có slug.
- `tokens:contrast` (đã có, 11/12/2026): đo theo bảng luật cặp trong `scripts/tokens-contrast.ts` ở 10 brand × 5 neutral × Light, Dark; mốc 4.5:1 chữ, 3:1 icon và control; không đo viền control (spec 6 mục 18), viền warning, success trang trí, các cặp cấm ở spec 1 mục 7. Màu trong suốt phủ lên nền trước khi đo. Kết quả ghi `docs/contrast.md`; lỗi đã ghi FIGMA_FEEDBACK nằm trong `KNOWN` (cảnh báo, không làm hỏng lệnh; tự báo khi đã đạt để xoá).

## 9. Đã dựng (11/12/2026): `pnpm tokens:build`

`scripts/tokens-build.ts` sinh 13 file trong `registry/healing/tokens/` (2.681 khai báo), `registry/healing/lib/cn-config.ts` và `src/lib/generated/color-tokens.json` (dữ liệu trang docs Colors). `scripts/cn-check.ts` kiểm `cn` sau mỗi lần build. CI dừng nếu file sinh ra lệch `tokens/*.json`.

Khác với bản kế hoạch ở mục 3, 4 (đã thử bằng build thật):

- **Sáng, tối bằng `light-dark()`**, không tách khối `[data-theme="dark"]`. Mỗi màu 3. Color là `light-dark(<Light>, <Dark>)`; `.dark` và `[data-theme]` chỉ đặt `color-scheme`. Lý do: khối Dark riêng sẽ bị khối khai báo lại trên `[data-brand]` con đè (section brand Orange trong trang tối hoá sáng). Cách này lồng bao nhiêu cấp cũng đúng; test `tests/tokens.spec.ts` kiểm lồng 3 cấp brand, neutral, tối khớp giá trị Figma. Trình duyệt hỗ trợ từ 2024 (Chrome 123, Safari 17.5, Firefox 120).
- File: `color.css` (thay `theme.css` + `modes.css` ở mục 3), `dimension.css` (4.1, 4.3, 4.4, 4.5), `radius.css`, `breakpoint.css`, `typography.css`; `theme.css` chỉ còn lớp Tailwind.
- **Lớp Tailwind dùng `@theme reference`**: Tailwind biết tên để sinh class nhưng không khai báo lại biến (biến đã ở các file trên). Màu sinh class: Colors (Text, Border, Foreground, Background, Chart, Focus rings), Utility, Alpha. Không sinh class: Primitives, Brand, Neutral, Shadow, nhóm Component colors còn lại (FB-3), 4.6, 4.7.
- **Tên class vẫn dạng dài** (`text-text-primary`, `bg-bg-primary`) cho tới khi Linh duyệt mục C1 ở trang duyệt ánh xạ.
- **Spacing token chiếm class `max-w-*`, `min-w-*` cỡ áo:** Tailwind 4.3 tra `--spacing-6xl` trước `--container-6xl`, nên `max-w-6xl` thành 40 px. Dùng `max-w-(--width-…)`, `max-w-(--container-max-width-desktop)`, `max-w-(--paragraph-max-width)`; `pnpm check:rules` chặn `max-w-xs`… Tailwind mặc định bị tắt: bảng màu, radius, cỡ chữ, breakpoint `sm md lg xl` (thay bằng `tablet:`, `desktop:`).
- **Lớp alias shadcn** viết bằng `@theme inline` trỏ thẳng token Healing (`--color-background: var(--color-bg-primary)`), không có biến trung gian `--background`, nên khung con đổi chủ đề vẫn đúng. `chart-1..8` dùng thẳng tên Healing. `--accent` tạm trỏ `bg-primary-hover` (mục D11 chờ duyệt).
- Font weight quy đổi sang số; biến `*-italic` cần thêm `font-style: italic` khi dùng. Font family có fallback hệ thống; chưa nạp font thật (`next/font` là bước sau).
- Effect style (shadow, focus ring, blur) chưa có trong JSON: cần xuất thêm style từ Figma rồi sinh `--shadow-*`.
- `cn`: `createCn` khai báo thêm `spacing`, `radius`, `text` từ token; `cn("p-xs","p-md")` còn `p-md`, `cn("text-sm","text-display-xs")` còn `text-display-xs`, màu chữ và cỡ chữ không đè nhau.
