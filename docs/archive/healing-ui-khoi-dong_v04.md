# Healing UI: bộ khởi động cho Claude Code (v04)

Gộp từ: các quyết định kỹ thuật đã chốt cho Healing UI + bài học từ HANDOFF dự án Healing Icons (08/12 đến 10/12/2026).
Cách dùng: tạo repo trống, đặt file này vào gốc repo, dán prompt ở Phần 0 vào Claude Code. Claude sẽ tách file này thành `CLAUDE.md`, `docs/ui-rules.md`, `docs/HANDOFF.md`, `docs/figma-map.md`, `FIGMA_FEEDBACK.md`.

---

## Phần 0. Prompt mở đầu (dán vào Claude Code)

```
Đọc toàn bộ file healing-ui-khoi-dong_v04.md ở gốc repo. Đây là bản chốt cho dự án Healing UI: stack, quy tắc, quy trình làm việc giữa mình và bạn.

Việc của phiên này:
1. Tách file thành CLAUDE.md (Phần A), docs/ui-rules.md (Phần B), docs/HANDOFF.md (Phần C), docs/figma-map.md và FIGMA_FEEDBACK.md (mẫu ở Phần D), docs/components-plan.md (Phần F). Giữ nguyên nội dung, chỉ sửa chỗ sai thực tế và báo lại.
2. Dùng Figma MCP đọc trang "📘 AI Guide" (node 16183:2) của file RCHSdihNFoRAU45jXRv6Jd, rồi rà Variables và component hiện có. Đánh giá mức sẵn sàng từng nhóm (sẵn sàng / sửa nhẹ / làm lại).
3. Điền FIGMA_FEEDBACK.md bản đầu, tập trung vào Variables và Badge (component thử quy trình).
4. Đề xuất cách sinh tokens.css: tên biến trùng tên Figma, các trục chủ đề data-*, bảng alias shadcn (theo B1).
5. Chép danh sách trang 📘 Components của Figma vào docs/figma-map.md (trạng thái Planned), đối chiếu tên set thật với bảng F4 và bổ sung.
6. Trình kế hoạch chi tiết Giai đoạn 0 (lệnh sẽ chạy, file sẽ tạo).
Chưa chạy lệnh cài đặt nào. Trình bày xong thì dừng, chờ mình duyệt.
```

---

## Phần A. CLAUDE.md (quy tắc lâu dài)

### A1. Dự án là gì

Healing UI là thư viện component code dựng từ design system Figma "[HL] Design System" của Linh, để dev và designer dùng chung một nguồn. Dự án dài hạn: Figma tiếp tục bổ sung, code đi theo; code cũng phản biện ngược lại Figma.

- Figma: https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/-HL--Design-System
- Quy ước Figma nằm ở trang "📘 AI Guide" (node 16183:2). Đọc trước khi động vào token hay component.
- Figma là nguồn gốc cho **tên component, property, giá trị, token và hình ảnh** (AI Guide spec 6 mục 34). Code là nguồn gốc cho **hành vi và a11y**.
- Không tự sửa file Figma. Mọi đề xuất sửa Figma ghi vào `FIGMA_FEEDBACK.md`.

### A2. Về Linh và cách trả lời

- UX/UI designer kiêm BA 10 năm, không code chuyên nghiệp, vibe code. Giải thích quyết định kỹ thuật bằng ngôn ngữ cho designer, nói rõ đánh đổi, đưa khuyến nghị cụ thể.
- Tiếng Việt, ngắn gọn, thuật ngữ kỹ thuật giữ tiếng Anh. Không bao giờ dùng dấu gạch ngang dài.
- Nói rõ cái gì đã xong và đã kiểm tra, cái gì chưa thử thật, cái gì bị chặn và vì sao.
- Việc Linh phải tự làm trên dịch vụ ngoài: gửi link thẳng tới đúng trang cài đặt.
- Luôn kết thúc báo cáo bằng **Đề xuất thêm**: 2 đến 4 cải tiến, mỗi mục có lý do ngắn.

### A3. Stack đã chốt

| Thành phần | Lựa chọn | Lý do |
|---|---|---|
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript 5 | Docs site + registry trong một repo; static export |
| Style | Tailwind CSS v4 (`@theme`, không có `tailwind.config`) | Màu Figma đã là OKLCH của Tailwind v4 |
| Hành vi | **Base UI** (`@base-ui/react`), khởi tạo bằng shadcn CLI chọn Base UI | Ổn định từ v1 (12/2025), mặc định của shadcn từ 07/2026, có sẵn Combobox, Autocomplete |
| Variant | `cva` + hàm `cn` do shadcn CLI sinh ra | Không tự chọn thư viện khác cho việc này |
| Animation | `tw-animate-css` | Cho Dialog, Popover, Drawer. Không GSAP, không Framer Motion |
| Theme | `next-themes`, `attribute="class"`, `.dark` | Chỉ cho docs site; component chỉ dựa vào token |
| Toast | `sonner` | Theo shadcn |
| Icon | `@healing-icons/react` | Bộ của Linh. Cấm Lucide, Heroicons, Font Awesome, Material, emoji, kể cả placeholder |
| Font | Lấy theo text style trong Figma, qua `next/font`, subset `latin` + `vietnamese` | Không giả định Inter |
| Node | >= 22.6, CI dùng 24 | Chạy script `.ts` bằng `--experimental-strip-types` |
| Hosting | Vercel Hobby | Deploy khi push `main`, preview mỗi PR |
| Phát hành | shadcn registry riêng, namespace `@healing` | Dev cài bằng `npx shadcn add @healing/button` |

- Chỉ thêm thư viện khi thật cần; ghi lý do vào bảng "Quyết định đã chốt" trong `docs/HANDOFF.md`.
- Một repo, không monorepo. Gói npm chỉ tách ra khi có nhu cầu thật.
- Next 16 khác dữ liệu huấn luyện của AI: đọc `node_modules/next/dist/docs/` trước khi viết code liên quan Next. Commit `AGENTS.md` do `next dev` sinh.
- Base UI cũng mới hơn dữ liệu huấn luyện: đọc docs Base UI (bản Markdown, có `llms.txt`) trước khi dựng component; không viết theo trí nhớ về Radix (tên data attribute, prop khác nhau).

### A4. Cấu trúc thư mục

```
registry/healing/
  tokens/         tokens.css (primitive, semantic, light/dark), sinh từ tokens/*.json
  ui/             component phát hành, kebab-case.tsx (button.tsx, input.tsx)
  lib/            utils.ts (cn) và logic dùng chung của component
src/
  app/            docs site: route, layout, sitemap, robots
  app/docs/       trang tài liệu từng component và foundations
  components/     component chỉ dùng cho docs site, PascalCase.tsx (ComponentPreview.tsx)
  lib/            logic docs site, kebab-case.ts (site.ts có hằng CONTAINER)
tokens/           JSON token xuất từ Figma (chuẩn DTCG), có commit
scripts/          script Node .ts, kebab-case (tokens-build.ts, contrast-check.ts)
tests/            Playwright: a11y (axe) và chụp màn hình
docs/             HANDOFF.md, history.md, ui-rules.md, figma-map.md
registry.json
FIGMA_FEEDBACK.md
```

- File: component docs PascalCase, component phát hành và mọi thứ khác kebab-case.
- Component, type: PascalCase. Hàm, biến: camelCase. Hằng số dùng chung: UPPER_SNAKE.
- Hook tự viết: `useXxx`. Khoá localStorage tiền tố `hui:`.
- Alias import: `@/registry`, `@/components`, `@/lib`.
- Nhánh git: `claude/<chủ-đề>`.

### A5. Lệnh

```bash
pnpm dev               # docs site
pnpm lint
pnpm typecheck         # next typegen && tsc --noEmit
pnpm build
pnpm tokens:build      # tokens/*.json -> registry/healing/tokens/tokens.css
pnpm tokens:contrast   # kiểm tra tương phản mọi cặp token, sáng và tối
pnpm test:a11y         # axe trên mọi trang docs, phải 0 lỗi
pnpm test:shots        # chụp 375px và 1280px, sáng và tối
pnpm registry:build    # shadcn build -> public/r/*.json
pnpm check             # chạy tất cả kiểm tra trước commit (A7)
```

(Lệnh nào chưa có thì tạo dần theo lộ trình; cập nhật bảng này khi thêm.)

### A6. Mở đầu và kết thúc phiên

- Mở đầu: `git pull`, đọc `CLAUDE.md`, rồi `docs/HANDOFF.md`. Mọi thứ cần biết nằm trong repo, không dựa vào bộ nhớ phiên cũ.
- Kết thúc: cập nhật `docs/HANDOFF.md` (trạng thái, quyết định mới, việc tiếp theo). Phần dài và cũ chuyển sang `docs/history.md`.

### A7. Kiểm tra trước commit (mọi lệnh phải không ra kết quả)

```bash
grep -rnE "#[0-9a-fA-F]{3,8}\b" registry/healing/ui src/components src/app --include=*.tsx
grep -rnE "oklch\(" registry/healing/ui src/components src/app --include=*.tsx
grep -rnE "(text|bg|border|ring|fill|stroke)-(red|green|blue|emerald|slate|gray|zinc|neutral|stone|amber|orange|yellow|lime|teal|cyan|sky|indigo|violet|purple|fuchsia|pink|rose)-[0-9]" registry src
grep -rn "lucide-react" registry src package.json
grep -rn $'\xe2\x80\x94' registry src docs README.md CLAUDE.md
```

Thêm: `pnpm lint`, `pnpm typecheck`, `pnpm tokens:contrast`, `pnpm test:a11y` xanh.

### A8. Quy trình làm việc Linh và Claude

**Giao việc và duyệt**
- Linh gửi brief hoặc góp ý ngắn, kèm link node Figma hoặc ảnh chụp khi cần.
- "Duyệt tất cả theo đề xuất của bạn" nghĩa là làm hết các mục trong "Đề xuất thêm" gần nhất.
- Việc lớn (kiến trúc, đổi tên token, thêm thư viện, đổi API component đã phát hành): đề xuất kế hoạch, chờ duyệt. Việc nhỏ: cứ làm.
- Thứ cần duyệt bằng mắt (so component với Figma, bảng màu, nhiều mục): Claude làm trang duyệt (artifact) có nút Ổn / Cần sửa, ô ghi chú và nút Copy kết quả; Linh dán kết quả lại vào chat.
- Không chắc về Figma thì hỏi, không đoán.

**Commit, PR**
- Mỗi việc một nhánh `claude/<chủ-đề>`, PR nháp.
- Chờ CI (lint, typecheck, build, a11y, Vercel) xanh hết mới chuyển ready, squash merge, xoá nhánh local.
- Claude được tự merge và tự kiểm tra khi CI xanh.
- Tác giả commit: tên và email của Linh (Vercel Hobby chặn deploy nếu tác giả khác chủ project, kể cả commit do GitHub Actions tạo). Cuối commit có dòng `Co-Authored-By` của Claude.
- Lời commit và PR tiếng Việt, ngắn, nói thay đổi gì và vì sao.

**Phiên Claude trên cloud**
- Proxy chặn GraphQL (`gh pr ...`): dùng REST (`gh api repos/...`).
- Proxy chặn xoá nhánh remote, đổi Settings repo, mở URL preview Vercel: Linh làm tay, Claude gửi link. Bật "Automatically delete head branches" ngay khi tạo repo.
- Máy cloud bị thu hồi: thứ cần giữ phải commit.

**Thói quen**
- Trước khi đề xuất gì, kiểm tra xem đã có chưa.
- Đổi tên hoặc xoá thứ có URL công khai (trang docs, file registry): thêm redirect, và để build tự dừng nếu thiếu.

### A9. Lộ trình

| Giai đoạn | Việc | Xong khi |
|---|---|---|
| 0. Setup | shadcn init (Base UI), xoá Lucide, cài `@healing-icons/react`, tách tài liệu, CI, deploy Vercel | Docs site trống chạy online, CI xanh |
| 1. Token | Viết `tokens:contrast` trước tiên; ánh xạ Variables (Linh soát bảng ánh xạ trước khi duyệt), `tokens.css`, trang Colors / Typography / Spacing / Radius / Shadow | Sáng/tối khớp Figma, mọi cặp màu đạt tương phản |
| 1b. Thử quy trình | Badge đi trọn 6 bước F5, kèm trang duyệt Figma và code đặt cạnh nhau | Badge Stable; sửa quy trình nếu vướng |
| 2 đến 3. Từng component | Theo F5, thứ tự đợt F6 | Component đạt Stable (B5) |
| 4. Phát hành | `registry.json`, namespace `@healing`, trang hướng dẫn cài, changelog | Dev cài 1 component bằng 1 lệnh trong dự án trống (smoke test) |
| 5. Nâng cao | Token tự đồng bộ từ JSON Figma, so ảnh chụp tự động, Code Connect (cần Figma Organization) | Đổi Figma, chạy 1 lệnh là code cập nhật |

---

## Phần B. docs/ui-rules.md (quy tắc giao diện; sửa file này trước, rồi mới code)

### B1. Token (v04: theo Code syntax có sẵn trong Figma)

- Figma có 16 collection: `0. Primitives`, `1. Brand` (10 mode màu brand), `2. Neutral` (5 mode), `3. Color` (497 biến, Light/Dark), `4.1 Spacing`, `4.2 Radius` (Default, Ultra rounded), `4.3 Width`, `4.4 Size`, `4.5 Motion`, `4.6 Tactile`, `4.7 Button`, `5. Breakpoint`, `6. Typography` (10 font), `7. Content` (Latin, Vietnamese, Japanese), và 2 collection `.Doc` (chỉ cho tài liệu, không sang code).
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
  - `data-font="inter|..."` (6. Typography)
  - Ngôn ngữ (7. Content) bằng `:lang(vi)`, `:lang(ja)`; breakpoint (5. Breakpoint) bằng media query Desktop/Tablet/Mobile.
- **Lớp alias shadcn mỏng** (chỉ để khung shadcn, Base UI chạy được; component Healing UI không dùng): `--background: var(--color-bg-primary)`, `--foreground: var(--color-text-primary)`, `--primary: var(--color-bg-brand-solid)`, `--border: var(--color-border-secondary)`, `--ring: var(--color-focus-ring)`... Bảng alias đầy đủ do Claude đề xuất ở Giai đoạn 1, Linh duyệt.
- **Token cấp component (chốt 11/12/2026):** `4.6 Tactile` (`--tactile-*`, 4 mode brand, gray, green, red) và `4.7 Button` (`--button-{role}-{part}`, ví dụ `--button-primary-rim-top`, `--button-control-glow`; 78 biến) là token nội bộ của họ nút và control, không phải token công khai:
  - Nằm ở file riêng `registry/healing/tokens/components/button.css`, `tactile.css`; không đưa vào `@theme` nên không sinh class Tailwind.
  - Chỉ CSS của họ Button, Icon button, Close button, Button utility, Social button, Toggle, Icon button group, Checkbox, Radio, Switch, Tactile button dùng; component khác và dự án dùng thư viện không đọc trực tiếp.
  - Mode của 4.6 Tactile thành thuộc tính `data-tactile-tone` trên chính component (không phải trục chủ đề toàn trang).
  - Style kẹo bóng dựng bằng `box-shadow` nhiều lớp + viền gradient (lớp giả `::before`), không dùng ảnh.
- `tokens.css` sinh từ JSON, không viết tay. Biến `--color-*` khai báo trong `@theme` để Tailwind sinh class; giá trị đổi theo chủ đề đặt ở các khối `[data-theme]`, `[data-brand]`... (Claude đề xuất cấu trúc file ở Giai đoạn 1).
- Mỗi variable trong Figma nên có Code syntax (Web) trùng tên biến CSS, để Dev Mode hiện đúng token.

### B2. Cấm trong component

- Hex, `oklch()` viết tay, class màu Tailwind có sẵn (`text-blue-600`), `style={{ color }}`, viết `dark:` cho màu (token tự đổi).
- Làm nhạt chữ bằng `opacity-*`. Muốn chữ nhạt thì dùng token `muted-foreground` đã đạt 4.5:1.
- Import icon từ bất kỳ đâu ngoài `@healing-icons/react`. `shadcn add` tự chèn `lucide-react`: đổi ngay.
- Chép component ra bản thứ hai để có biến thể mới. Thêm variant vào `cva` trong file gốc.
- Mọi ngoại lệ phải ghi vào file này kèm lý do.

### B3. Ánh xạ Figma sang API component (đổi ở v03: theo Figma)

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

### B4. Trợ năng (mục tiêu: axe 0 lỗi, WCAG 2.2 AA)

- Mọi phần tử tương tác có focus ring nhìn thấy được, dùng token `ring`.
- Vùng chạm tối thiểu 24x24px (khuyến nghị 44x44px trên cảm ứng).
- Tiêu đề trong docs không nhảy cấp. Khung code, bảng cuộn được thì có `tabIndex={0}`.
- Tôn trọng `prefers-reduced-motion`.
- Câu hướng dẫn theo loại màn hình: `pointer-fine:` ("Hover…") và cảm ứng ("Tap…").
- Bài học từ Healing Icons viết cho Radix; với Base UI phải kiểm lại bằng axe, không chép nguyên cách sửa:
  - Tabs: mọi tab phải có panel tương ứng để `aria-controls` đúng (Radix cần `forceMount`; Base UI kiểm tra prop tương đương).
  - Nút bật tắt trong Popover dùng `aria-pressed`, không `role="radio"`.

### B5. Definition of Done cho một component

1. Đủ variant, size, state như Figma; lệch chỗ nào ghi rõ trong trang docs.
2. Chỉ dùng token; qua kiểm tra A7.
3. Keyboard đúng chuẩn APG, focus ring hiện.
4. Trang docs: demo mọi variant, bảng props, ví dụ code copy được, ghi chú a11y, link node Figma.
5. Chụp 375px và 1280px, sáng và tối; axe 0 lỗi.
6. Có trong `registry.json`; cập nhật `docs/figma-map.md` và changelog.
7. Linh duyệt bằng mắt qua trang duyệt.

### B6. Bảng "việc gì dùng component nào"

(Lấy theo AI Guide spec 6 mục "Khi thiết kế màn hình bằng Healing UI" và description từng set. Ví dụ: một màn hình chỉ một Button `hierarchy="primary"`; hành động phá huỷ dùng `tone="danger"`; Tooltip cho Icon button; Toast cho thông báo ngắn; Modal cho xác nhận chặn; Popover cho nội dung phụ không chặn.)

### B7. Docs site

- Ngôn ngữ: tiếng Anh mặc định, có bản tiếng Việt (đã chốt 11/12/2026). Tên component, prop, token luôn tiếng Anh ở cả hai bản.
- Mỗi trang component có nhãn trạng thái: Planned / Aligned / Stable (xem F3) và mục "Tên khác".
- Khung trang dùng chung hằng `CONTAINER` trong `src/lib/site.ts`.
- Kiểm tra ở 375px: nhiều tab tràn ngang thì gộp bằng SegmentedControl; bảng props dùng `table-fixed` + `[overflow-wrap:anywhere]` thay vì cuộn ngang.

---

## Phần C. docs/HANDOFF.md (khởi tạo)

### Trạng thái
Chưa có code. Đã chốt stack, quy tắc, lộ trình (11/12/2026).

### Quyết định đã chốt

| Ngày | Quyết định | Lý do |
|---|---|---|
| 11/12/2026 | Base UI thay vì Radix | Ổn định, mặc định của shadcn, có Combobox; dự án mới không có gì phải di chuyển |
| 11/12/2026 | Một repo theo mẫu shadcn registry, không monorepo | Ít cấu hình, dễ vibe code |
| 11/12/2026 | Token trùng 100% tên Figma (kiểu Untitled UI), thêm lớp alias shadcn mỏng; chủ đề nhiều trục bằng data-* | Figma có 497 biến màu, 10 brand, 5 neutral, 10 font; tên shadcn không chứa nổi |
| 11/12/2026 | Icon `@healing-icons/react` | Bộ của Linh, cấm thư viện khác |
| 11/12/2026 | Token: giai đoạn đầu đọc qua Figma MCP, sau chuyển JSON DTCG + script | Nhanh trước, tự động sau |
| 11/12/2026 | Tên và API component theo Figma (AI Guide spec 6 mục 34); Untitled UI React tham khảo tên; shadcn, Base UI làm khung hành vi | Figma đã trưởng thành, đổi theo shadcn sẽ phá override ở file dự án |
| 11/12/2026 | Không cài sẵn hàng loạt component shadcn; dựng từng component theo F5 | API đổi sang API Figma nên không phát hành bản tạm |
| 11/12/2026 | Tên biến CSS lấy từ Code syntax (Web) trong Figma (`--color-text-primary`...); đã bổ sung chỗ thiếu và sửa 2 biến trùng | Một nguồn tên duy nhất, Dev Mode và code giống hệt |
| 11/12/2026 | 4.6 Tactile, 4.7 Button là token cấp component, file CSS riêng, không sinh class | Chỉ phục vụ style kẹo bóng của họ nút; giữ API công khai gọn |
| 11/12/2026 | Trạng thái code theo dõi ở repo (figma-map, trang Lộ trình), không thêm cột vào trang 📘 Components; khi component Stable thì thêm dòng "Code: <link docs>" vào description set | Tránh sửa indexEngine và tránh hai nguồn trạng thái lệch nhau |
| 11/12/2026 | Thử quy trình bằng Badge, Button đứng thứ hai | Badge nhỏ mà vẫn phủ hệ màu utility; Button có 576 biến thể và style kẹo bóng |
| 11/12/2026 | Docs tiếng Anh mặc định, có tiếng Việt | Dev và khách hàng quốc tế đọc được; Linh đọc tiếng Việt |
| 11/12/2026 | Viết `tokens:contrast` trước mọi component | Quy tắc màu chữ trên nền solid chốt bằng số đo |

### Việc Linh cần làm
- **Nên làm sớm:** tạo repo GitHub và bật "Automatically delete head branches"; nối repo với Vercel; kiểm tra Figma MCP trong Claude Code (`/mcp`).
- **Khi có thời gian:** xử lý `FIGMA_FEEDBACK.md` theo mức ưu tiên.
- **Ghi nhớ:** commit luôn bằng email của Linh.

### Việc tiếp theo
Giai đoạn 0 theo A9.

---

## Phần D. Mẫu file trống

**docs/figma-map.md**

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 1 | Badge | https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=12-539 | registry/healing/ui/badge.tsx | Chưa | Chưa | Chưa | Planned | |

(Cột API spec / Figma / Code: Chưa, Đang làm, Xong. Trạng thái: Planned, Aligned, Stable. Link node dạng ?node-id=<id thay : bằng ->.)

**FIGMA_FEEDBACK.md**

| # | Component / Token | Vấn đề | Vì sao quan trọng với dev | Đề xuất sửa | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|---|
| 1 | | | | | Cao / Trung / Thấp | Mở / Đã sửa |

---

## Phần E. KHÔNG mang sang từ Healing Icons

- Toàn bộ quy trình icon, chuyển động (lò xo, Lottie), script `icons-*`, `motion:*`, `data/tags.json`, `data/renamed.json`, `UiIcon`.
- Preset shadcn `radix-rhea` và gói `radix-ui`.
- Màu `brand` emerald và `primary` trung tính.
- Quy tắc giao diện riêng của web icon (lưới 104px, sidebar danh mục, phím tắt, `ICON_COLORS`).
- Route ảnh OG hàng loạt, file xác minh Google, redirect `vercel.json`, tên project Vercel, tác vụ hẹn giờ cũ.
- npm Trusted Publishing và workflow Release: chỉ dùng lại khi Healing UI phát hành gói npm (Giai đoạn 5 trở đi).

---

## Phần F. docs/components-plan.md (danh mục và quy trình component; viết lại ở v03)

### F1. Nguồn chuẩn

| Mặt | Nguồn chuẩn |
|---|---|
| Tên component, property, giá trị, token | **Figma [HL] Design System** (AI Guide: spec 1 Quy ước, spec 2 Bản đồ ID, spec 4 A11y) |
| Đặt tên token và class trong code | **Untitled UI React** (Figma theo cùng quy ước) |
| Hành vi, phím tắt, ARIA | **WAI-ARIA APG** + Base UI |
| Khung code ban đầu cho từng component | **shadcn (Base UI)**, coss ui |
| Biến thể, trạng thái khi Figma còn thiếu | AlignUI, Untitled UI |

Không đổi Figma theo shadcn. Không cài sẵn hàng loạt component shadcn: API sẽ đổi sang API Figma nên không phát hành bản tạm.

### F2. Danh mục

Danh mục chính là trang **📘 Components** trong Figma (A–Z và theo nhóm). `docs/figma-map.md` chép danh sách đó, mỗi dòng một component kèm node và trạng thái. Trang docs có trang Lộ trình hiển thị cùng danh sách.

Các nhóm trong Figma: Foundations, Actions, Forms, Navigation, Data display, Feedback, Overlays, Layout, Media, Mobile, Marketing blocks, App pages, Assets, Utility. Code bắt đầu với Foundations và các nhóm 2.1 đến 2.7; Media, Mobile, Marketing blocks, App pages làm sau (blocks và pages là bản ghép, không phải component nguyên tử).

### F3. Ba trạng thái

| Trạng thái | Nghĩa | Phát hành |
|---|---|---|
| **Planned** | Có trong Figma, chưa có code | Không |
| **Aligned** | Code khớp Figma, chờ Linh duyệt bằng mắt | Không (chỉ xem ở preview) |
| **Stable** | Đạt Definition of Done (B5) | Có, mọi thay đổi sau ghi changelog |

### F4. Tên lệch với shadcn (giữ tên Figma, docs ghi "Tên khác")

| Figma | Export trong code | Tên khác (shadcn, ngành) | Ghi chú |
|---|---|---|---|
| Modal | `Modal` | Dialog | |
| Divider | `Divider` | Separator | |
| Loading indicator | `LoadingIndicator` | Spinner | |
| Empty state | `EmptyState` | Empty | |
| Command menu | `CommandMenu` | Command, Command palette | |
| Code snippet | `CodeSnippet` | Code Block | |
| Image ratio | `ImageRatio` | Aspect Ratio | |
| Progress steps | `ProgressSteps` | Stepper | |
| Segmented control | `SegmentedControl` | Toggle Group (một phần) | |
| Scrollbar | `Scrollbar` | Scroll Area | |
| Tab (tên trang) | theo tên set trong Figma | Tabs | Claude kiểm tên set khi đọc |
| Drawer (Overlays) | `Drawer` | Sheet (shadcn) | Nghĩa khác shadcn: kiểm khi đọc set, ghi rõ trong docs |
| Sheet (Mobile) | `Sheet` | Drawer (shadcn), Bottom sheet | Nghĩa khác shadcn |

Bảng này lập theo tên trang Figma (11/12/2026); Claude Code đối chiếu tên set thật khi đọc từng component và bổ sung.

### F5. Quy trình mỗi component (Figma trước, theo AI Guide spec 6 mục 34)

1. **Đọc set (Claude):** qua Figma MCP đọc property, giá trị, mặc định, description, biến đã gắn, spec 4 A11y của loại component đó.
2. **Bảng ánh xạ prop (Claude):** theo B3; kèm anatomy, phím tắt APG, token dùng. Chỗ không code được hoặc mơ hồ ghi `FIGMA_FEEDBACK.md`. Linh duyệt bảng.
3. **Sửa Figma (Linh, nếu có feedback):** đổi tên set, property, giá trị vẫn theo quy tắc trình bảng trước, sau của AI Guide.
4. **Code (Claude):** lấy code shadcn (Base UI) của component tương ứng làm khung, đổi API theo bảng, gắn token. Trang docs, test a11y, ảnh chụp. Chuyển Aligned.
5. **Duyệt (Linh):** trang duyệt đặt ảnh node Figma cạnh bản render thật; sáng, tối, vài brand; 375px và 1280px; nút Ổn / Cần sửa.
6. **Stable:** cập nhật `figma-map.md`, changelog, registry; trình Linh câu "Code: <link trang docs>" để thêm vào cuối description của set trong Figma (theo quy tắc ghi Figma của AI Guide).

**Nhịp:** tối đa 1 component ở bước 1 đến 3 và 1 component ở bước 4 đến 5 cùng lúc (dây chuyền); mỗi cái phải Stable mới tính là xong.

### F6. Thứ tự

| Đợt | Component | Lý do |
|---|---|---|
| 0 | Token (đủ các trục chủ đề), typography, focus ring, shadow, icon | Mọi thứ dựa vào đây |
| 1 (thử quy trình) | **Badge** | Phủ hệ màu utility 12 màu và nhiều type nhưng nhỏ; thử trọn 6 bước F5 |
| 2 | Button, Icon button, Button group, Link, Close button | Họ nút, style kẹo bóng (collection 4.7 Button) |
| 3 | `.Label`, `.Hint text`, Input, Textarea, Checkbox, Radio, Switch, Slider | Chung giải phẫu field |
| 4 | Tooltip, Popover, Dropdown menu, Modal, Drawer, Toast | Lớp nổi |
| 5 | Select, Combobox, Command menu, Date picker, Calendar | Dựa trên Popover và field |
| 6 | Tab, Accordion, Breadcrumb, Pagination, Card, Table, Alert, Progress, Empty state, Avatar, Divider, Skeleton, Loading indicator, Kbd | Hiển thị, điều hướng |
| 7 | Phần còn lại của 2.1 đến 2.7 theo trang 📘 Components | |
| 8 | Media, Mobile, Marketing blocks, App pages | Bản ghép, làm khi có dự án cần |
