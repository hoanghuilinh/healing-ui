# CLAUDE.md: Healing UI

Quy tắc lâu dài cho mọi phiên Claude Code. Tách từ `docs/archive/healing-ui-khoi-dong_v04.md` (Phần A), 11/12/2026.
Quy tắc giao diện: `docs/ui-rules.md`. Trạng thái và việc tiếp theo: `docs/HANDOFF.md`. Danh mục, quy trình component: `docs/components-plan.md`.

## A1. Dự án là gì

Healing UI là thư viện component code dựng từ design system Figma "[HL] Design System" của Linh, để dev và designer dùng chung một nguồn. Dự án dài hạn: Figma tiếp tục bổ sung, code đi theo; code cũng phản biện ngược lại Figma.

- Figma: https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/-HL--Design-System
- Quy ước Figma nằm ở trang "📘 AI Guide" (node 16183:2). Đọc trước khi động vào token hay component.
- Figma là nguồn gốc cho **tên component, property, giá trị, token và hình ảnh** (AI Guide spec 6 mục 34). Code là nguồn gốc cho **hành vi và a11y**.
- Được sửa file Figma (Linh cho phép 11/12/2026) khi hai bên hợp lý, đúng chuẩn ngành, dùng lâu dài và mở rộng tốt. Khi sửa: theo đúng AI Guide spec 6 (không tự xoá; gửi danh sách trước khi xoá hoặc thay instance; chạy bước 6, 7 quy trình chuẩn), lưu phiên bản có tên "Code sync <ngày>: …" trong Version history trước mỗi đợt sửa (MCP `save_file_version`), ghi dòng `CS-###` ở trang 📘 Code sync (19399:25) và một dòng tóm tắt ở 📘 Changelog, cập nhật spec liên quan, và ghi vào `FIGMA_FEEDBACK.md` với trạng thái Đã sửa. Thay đổi rủi ro (đổi tên set, property, giá trị đang có instance; gộp; đổi hình) thì trình trước, sau rồi mới làm.

## A2. Về Linh và cách trả lời

- UX/UI designer kiêm BA 10 năm, không code chuyên nghiệp, vibe code. Giải thích quyết định kỹ thuật bằng ngôn ngữ cho designer, nói rõ đánh đổi, đưa khuyến nghị cụ thể.
- Tiếng Việt, ngắn gọn, thuật ngữ kỹ thuật giữ tiếng Anh. Không bao giờ dùng dấu gạch ngang dài.
- Nói rõ cái gì đã xong và đã kiểm tra, cái gì chưa thử thật, cái gì bị chặn và vì sao.
- Việc Linh phải tự làm trên dịch vụ ngoài: gửi link thẳng tới đúng trang cài đặt.
- Luôn kết thúc báo cáo bằng **Đề xuất thêm**: 2 đến 4 cải tiến, mỗi mục có lý do ngắn.

## A3. Stack đã chốt

| Thành phần | Lựa chọn | Lý do |
|---|---|---|
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript 5 | Docs site + registry trong một repo; static export |
| Style | Tailwind CSS v4 (`@theme`, không có `tailwind.config`) | Màu gốc Figma (`0. Primitives`) là bảng màu Tailwind v4.3; Figma lưu dạng hex sRGB đổi từ OKLCH (khoảng 89 màu ngoài sRGB là hex xấp xỉ) |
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

## A4. Cấu trúc thư mục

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
docs/             HANDOFF.md, lessons.md, history.md, ui-rules.md, figma-map.md, components-plan.md, tokens-plan.md
registry.json
FIGMA_FEEDBACK.md
```

- File: component docs PascalCase, component phát hành và mọi thứ khác kebab-case.
- Component, type: PascalCase. Hàm, biến: camelCase. Hằng số dùng chung: UPPER_SNAKE.
- Hook tự viết: `useXxx`. Khoá localStorage tiền tố `hui:`.
- Alias import: `@/registry`, `@/components`, `@/lib`.
- Nhánh git: `claude/<chủ-đề>`.

## A5. Lệnh

```bash
pnpm dev               # docs site
pnpm lint
pnpm typecheck         # next typegen && tsc --noEmit
pnpm build
pnpm tokens:build      # tokens/*.json -> registry/healing/tokens/tokens.css
pnpm tokens:import     # file xuất từ Figma (scripts/figma/README.md) -> tokens/*.json
pnpm tokens:contrast   # kiểm tra tương phản mọi cặp token, sáng và tối
pnpm test:a11y         # axe trên mọi trang docs, phải 0 lỗi
pnpm test:shots        # chụp 375px và 1280px, sáng và tối vào screenshots/ (CI tải lên artifact)
pnpm test:visual       # so ảnh trang component với ảnh gốc (chỉ trên CI) + test cấu trúc viền; lệch thì CI đỏ
pnpm test:visual:from-ci <PR> # đổi giao diện có chủ đích: lấy ảnh CI vừa chụp làm ảnh gốc, xem rồi commit
pnpm registry:build    # shadcn build -> public/r/*.json (pnpm build chạy sẵn); check:rules dừng nếu registry.json thiếu file
pnpm registry:smoke    # sau build: cài mọi component @healing vào dự án Next trống rồi build (CI chạy)
pnpm review:figma|shots|build <tên> # trang duyệt Figma và code (scripts/review/README.md)
pnpm check             # chạy tất cả kiểm tra trước commit (A7)
```

(Lệnh nào chưa có thì tạo dần theo lộ trình; cập nhật bảng này khi thêm.)

## A6. Mở đầu và kết thúc phiên

- Mở đầu: `git pull`, đọc `CLAUDE.md`, rồi `docs/HANDOFF.md`, rồi `docs/lessons.md` (bài học, sai sót đã gặp). Mọi thứ cần biết nằm trong repo, không dựa vào bộ nhớ phiên cũ.
- Kết thúc: cập nhật `docs/HANDOFF.md` (trạng thái, quyết định mới, việc tiếp theo); bài học mới (sai sót, cách sửa, mẹo) ghi vào `docs/lessons.md`. Phần dài và cũ chuyển sang `docs/history.md`.

## A7. Kiểm tra trước commit (mọi lệnh phải không ra kết quả)

```bash
grep -rnE "#[0-9a-fA-F]{3,8}\b" registry/healing/ui src/components src/app --include=*.tsx
grep -rnE "oklch\(" registry/healing/ui src/components src/app --include=*.tsx
grep -rnE "(text|bg|border|ring|fill|stroke)-(red|green|blue|emerald|slate|gray|zinc|neutral|stone|amber|orange|yellow|lime|teal|cyan|sky|indigo|violet|purple|fuchsia|pink|rose)-[0-9]" registry src
grep -rn "lucide-react" registry src package.json
grep -rn $'\xe2\x80\x94' registry src docs README.md CLAUDE.md
```

Thêm: `pnpm lint`, `pnpm typecheck`, `pnpm tokens:contrast`, `pnpm test:a11y`, `pnpm test:visual` xanh.

## A8. Quy trình làm việc Linh và Claude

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
- Proxy chặn GraphQL (`gh pr ...`): dùng REST (`gh api repos/...`). Chuyển PR nháp sang ready: `gh api -X POST repos/<owner>/<repo>/pulls/<n>/ccr/ready_for_review` (REST thường không đổi được `draft`).
- Test Playwright ở máy cloud: đặt `PW_CHROMIUM_PATH=/opt/pw-browsers/chromium` (Chromium có sẵn), không chạy `playwright install`.
- Proxy chặn xoá nhánh remote, đổi Settings repo, mở URL preview Vercel: Linh làm tay, Claude gửi link. Bật "Automatically delete head branches" ngay khi tạo repo.
- Máy cloud bị thu hồi: thứ cần giữ phải commit.

**Thói quen**
- Trước khi đề xuất gì, kiểm tra xem đã có chưa.
- Đổi tên hoặc xoá thứ có URL công khai (trang docs, file registry): thêm redirect, và để build tự dừng nếu thiếu.

## A9. Đồng bộ khi Figma đổi

Linh sửa Figma thường xuyên (biến, component, token). Đầu mỗi phiên có đụng token hoặc component:

1. Quét Code syntax (đoạn mã ở AI Guide spec 0): `missing`, `dup` phải rỗng. Chạy thêm `scripts/figma/scan-descriptions.js`: `count` phải bằng 0.
2. Xuất lại Variables thành `tokens/*.json` (`scripts/figma/README.md`), xem `git diff`: biến thêm, xoá, đổi tên, đổi giá trị. Đổi tên hoặc xoá biến đang dùng trong code thì báo Linh trước khi sửa code.
3. So trang 📘 Components với `docs/figma-map.md`: component mới thêm dòng Planned; component đã Aligned, Stable mà đổi property thì đưa về bước 1 của F5.
4. Đọc Hộp thư Figma → Code ở trang 📘 Code sync (Linh ghi việc cần làm ngay).
5. Báo Linh bảng "Figma đã đổi gì, code cần làm gì" trước khi làm tiếp việc khác, và ghi một dòng vào bảng Đồng bộ ở trang 📘 Code sync.

## A10. Lộ trình

| Giai đoạn | Việc | Xong khi |
|---|---|---|
| 0. Setup | shadcn init (Base UI), xoá Lucide, cài `@healing-icons/react`, tách tài liệu, CI, deploy Vercel | Docs site trống chạy online, CI xanh |
| 1. Token | Viết `tokens:contrast` trước tiên; ánh xạ Variables (Linh soát bảng ánh xạ trước khi duyệt), `tokens.css`, trang Colors / Typography / Spacing / Radius / Shadow | Sáng/tối khớp Figma, mọi cặp màu đạt tương phản |
| 1b. Thử quy trình | Badge đi trọn 6 bước F5, kèm trang duyệt Figma và code đặt cạnh nhau | Badge Stable; sửa quy trình nếu vướng |
| 2 đến 3. Từng component | Theo F5, thứ tự đợt F6 | Component đạt Stable (B5) |
| 4. Phát hành | `registry.json`, namespace `@healing`, trang hướng dẫn cài, changelog | Dev cài 1 component bằng 1 lệnh trong dự án trống (smoke test) |
| 5. Nâng cao | Token tự đồng bộ từ JSON Figma, so ảnh chụp tự động, Code Connect (cần Figma Organization) | Đổi Figma, chạy 1 lệnh là code cập nhật |
