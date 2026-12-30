# CLAUDE.md: Healing UI

Quy tắc lâu dài cho mọi phiên Claude Code. Bản v03 (16/12/2026): thêm chế độ tự chạy (A13); ghi chú 16/12/2026: không dừng lượt khi còn việc, ô Đang làm. Bản v02 (13/12/2026): định hướng thư viện độc lập, luật tên, tách gộp, nguồn chuẩn, cấu trúc website, kế hoạch 5 giai đoạn. Bản trước: `docs/archive/CLAUDE_v02.md`, `docs/archive/CLAUDE_v01.md`.
Quy tắc giao diện: `docs/ui-rules.md`. Trạng thái và việc tiếp theo: `docs/HANDOFF.md`. **Tên và danh mục component: `docs/mapping/component-mapping.md`** (bảng mapping). `docs/components-plan.md` (F1, F4, F5, F6) là luật cũ: chỗ nào khác file này thì theo file này.

## A1. Dự án là gì

Healing UI là thư viện component **độc lập** dựng từ design system Figma "[HL] Design System" của Linh, để dev và designer dùng chung một nguồn: style, tên, API riêng. shadcn registry chỉ là cách phân phối. shadcn/ui (bản Base UI) chỉ là tài liệu tham khảo, không ràng buộc. Dự án dài hạn: Figma tiếp tục bổ sung, code đi theo; code cũng phản biện ngược lại Figma.

- Figma: https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/-HL--Design-System
- Quy ước Figma nằm ở trang "📘 AI Guide" (node 16183:2). Đọc trước khi động vào token hay component.
- **Nguồn chuẩn** (chốt 13/12/2026, thay luật cũ "code theo Figma, không theo shadcn"):
  - **Figma quyết giao diện**: token, màu, spacing, radius, typography, variant hình thức.
  - **Code quyết hành vi**: bàn phím, ARIA, props logic, cách chia phần con. Code thêm phần con thì đề xuất cập nhật Figma.
  - **Bảng mapping (`docs/mapping/component-mapping.md`) quyết tên.** Đổi tên thì sửa bảng trước, Figma và code theo sau.
  - shadcn thay đổi sau này: không tự đổi theo, chỉ ghi thành đề xuất để Linh duyệt.
- **Nguyên tắc so với shadcn:** chỉ khác shadcn khi có lý do rõ ràng (tên khó hiểu, tách hoặc gộp sai chuẩn, API rườm rà). Không có lý do thì giữ giống shadcn. Mọi chỗ khác phải ghi lý do (bảng mapping và mục "Khác shadcn" trong trang docs).
- Được sửa file Figma (Linh cho phép 11/12/2026) khi hai bên hợp lý, đúng chuẩn ngành, dùng lâu dài và mở rộng tốt. Khi sửa: theo đúng AI Guide spec 6 (không tự xoá; gửi danh sách trước khi xoá hoặc thay instance; chạy bước 6, 7 quy trình chuẩn), lưu phiên bản có tên "Code sync <ngày>: …" trong Version history trước mỗi đợt sửa (MCP `save_file_version`), ghi dòng `CS-###` ở trang 📘 Code sync (19399:25) và một dòng tóm tắt ở 📘 Changelog, cập nhật spec liên quan, và ghi vào `FIGMA_FEEDBACK.md` với trạng thái Đã sửa. Thay đổi rủi ro (đổi tên set, property, giá trị đang có instance; gộp; đổi hình) thì trình trước, sau rồi mới làm.

## A1b. Luật đặt tên, tách, gộp (chốt 13/12/2026)

**Tên**, theo thứ tự ưu tiên:
1. Tên chuẩn ARIA (W3C APG) nếu có. Cách hiểu (đã duyệt 13/12/2026): chỉ dùng tên pattern APG khi ít nhất một hệ tham khảo cũng dùng làm tên component (Menu, Dialog, Tabs); tên chỉ là vai trò (Spinbutton) thì xuống luật 2.
2. Tên phổ biến nhất giữa shadcn, Material, Ant Design, Apple HIG, Atlassian.
3. Tên dễ hiểu nhất cho người mới, khi các hệ gọi khác nhau.
4. Mọi tên gọi khác đưa vào alias: description component trong Figma và từ khoá search của website.

**Tách, gộp:**
- Tách component riêng khi khác vai trò ARIA hoặc khác API.
- Gộp thành variant khi chỉ khác hình thức.
- Pattern dựng từ nhiều component (ví dụ Data table) đưa vào Blocks.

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
| Hosting | Vercel Hobby | Không tự deploy theo push; deploy `main` mỗi ngày một lần (xem "Commit, PR") |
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
  app/(site)/     các trang có thanh trên của website; docs/ là trang tài liệu từng component và foundations
  app/view/       trang xem riêng của từng block, sinh bởi pnpm blocks:views, không commit
  components/     component chỉ dùng cho docs site, PascalCase.tsx (ComponentPreview.tsx)
  lib/            logic docs site, kebab-case.ts (site.ts có hằng CONTAINER)
tokens/           JSON token xuất từ Figma (chuẩn DTCG), có commit
scripts/          script Node .ts, kebab-case (tokens-build.ts, contrast-check.ts)
tests/            Playwright: a11y (axe) và chụp màn hình
docs/             HANDOFF.md, progress.md, lessons.md, history.md, ui-rules.md, figma-map.md, components-plan.md, tokens-plan.md
docs/mapping/     component-mapping.md (bảng tên toàn bộ component) và bảng ánh xạ prop từng component (<tên>.md)
docs/archive/     bản cũ của tài liệu lớn (<tên>_v01.md...)
registry.json
FIGMA_FEEDBACK.md
```

- File: component docs PascalCase, component phát hành và mọi thứ khác kebab-case.
- Component, type: PascalCase. Hàm, biến: camelCase. Hằng số dùng chung: UPPER_SNAKE.
- Hook tự viết: `useXxx`. Khoá localStorage tiền tố `hui:`.
- Alias import: `@/registry`, `@/components`, `@/lib`.
- Chữ component tự viết (nút, tên đọc, trạng thái): tiếng Anh, khai báo trong `const LABELS` ở đầu file, đọc bằng `useLabels("<tên file>", LABELS)`; số, ngày, giờ theo `useLocale()`. Bản dịch ở `registry/healing/lib/labels-vi.ts`, `labels-ja.ts`. Block không ghi lại chữ có sẵn của component. Hướng dẫn: trang `/docs/language`.
- Mã trong `registry/healing` và chữ trên trang docs là cho người ngoài đọc: không ghi mã góp ý (FB, CS), tên người duyệt, số luật. Lý do quyết định ghi ở `docs/mapping/<tên>.md`.
- Thêm prop hay giá trị mới thì thêm vào bảng API của trang docs.
- Thứ component tự đặt mà nơi dùng cũng truyền được (`ref`, `onX`, `style`, `id`) thì tách khỏi `props` rồi nối cả hai: ref bằng `React.useImperativeHandle`, sự kiện bấm và phím gọi của nơi dùng trước rồi xem `defaultPrevented`. Bốn điều này `check:rules` kiểm.
- Tên class viết đủ, không ghép bằng `${…}` (Tailwind đọc chữ, không chạy code); `check:rules` báo class không sinh ra CSS.
- Phần tử bấm được có viền focus riêng, thấy đủ bốn cạnh: vẽ ngoài `focus-visible:shadow-focus-ring`; trong vùng cuộn hoặc khung cắt thì vẽ trong; trên nền đậm viền trong theo màu chữ. `tests/focus-visible.spec.ts` chụp trước và sau khi focus để kiểm, cách làm ở `docs/lessons.md`.
- Chế độ tương phản cao của Windows bỏ bóng đổ và thay màu nền: khung chỉ có nền thêm `forced-edge`, mục đang chọn `forced-highlight`, nút chính `forced-action`, nền khi rê không có đuôi `-hover` thêm `hover:forced-hover`, đường kẻ vẽ bằng bóng thêm `forced-colors:border-<cạnh>`. Bảng class ở trang `/docs/accessibility`, cơ chế ở `scripts/lib/forced-colors.ts`; `tests/forced-colors.spec.ts` chụp hai chế độ để so.
- Màu khi trỏ chuột: thứ bị khoá, chỉ đọc không đổi màu (ô nhập, ô đánh dấu: `disabled:hover-off`, `data-readonly:hover-off`; mục nền trong suốt: bỏ hẳn class hover); mục đang chọn viết riêng `data-active:hover:…` vì `data-active:`, `data-checked:` không thêm độ ưu tiên nên thua `hover:`; mục của Base UI viết `data-[selected]:` (dạng ngắn `data-selected:` chỉ khớp giá trị `true`). `tests/hover-states.spec.ts` rê chuột qua mọi trang component để kiểm.
- Thứ đặt trên ảnh, video dùng nhóm token overlay (`bg-overlay-*`, `border-overlay-*`, `--gradient-overlay-*`), không dùng `alpha-*` (đảo màu ở giao diện tối); gốc vùng phủ tối ghim `data-theme="dark"`. Bảng chọn ở trang `/docs/colors`; `tests/photo-contrast.spec.ts` đo chữ, icon trên ảnh trắng.
- Nhánh git: `claude/<chủ-đề>`.

## A5. Lệnh

```bash
pnpm dev               # docs site
pnpm lint
pnpm typecheck         # cả repo, rồi mã trong registry với cấu hình chặt của registry/tsconfig.json (Vite, create-t3-app, React Router)
pnpm build
pnpm tokens:build      # tokens/*.json -> registry/healing/tokens/tokens.css
pnpm tokens:import     # file xuất từ Figma (scripts/figma/README.md) -> tokens/*.json
pnpm tokens:contrast   # kiểm tra tương phản mọi cặp token, sáng và tối
pnpm test:a11y         # mọi file test trừ visual, shots (project "behavior" trong playwright.config.ts, file mới tự chạy): axe trên mọi trang docs phải 0 lỗi, test hành vi, test template (mọi trang component đủ mục bắt buộc của A12)
pnpm test:webkit       # bộ test hành vi (trừ axe, năm bài quét từng trang) trên WebKit, bộ máy của Safari; pnpm test:firefox cũng vậy (CI chạy cả hai; B23)
pnpm test:shots        # chụp 375px và 1280px, sáng và tối vào screenshots/ (CI tải lên artifact)
pnpm test:visual       # so ảnh mọi trang component (phần Examples, bản sáng; 17 trang nền tảng so từng mục, thêm tối, hover, focus) và trang token với ảnh gốc (chỉ trên CI) + test cấu trúc viền; lệch thì CI đỏ
pnpm test:visual:from-ci <PR> # đổi giao diện có chủ đích: lấy ảnh CI vừa chụp làm ảnh gốc, xem rồi commit
pnpm figma:scan        # in đoạn quét Figma (description, Code syntax, link, từ khoá) để dán vào MCP use_figma; phải ok: true (A9). pnpm figma:scan <tệp kết quả> ghi hai bản chụp docs/figma-doc-links.json, docs/figma-keywords.json
pnpm figma:links       # kiểm link docs, block trong Figma (bản chụp docs/figma-doc-links.json), cả mục sau dấu #: link hỏng thì CI dừng, link cũ còn redirect thì cảnh báo
pnpm mapping:build     # bảng mapping -> src/lib/generated/components.ts (sidebar, trang Components, search), bảng quy ước và danh sách block trong skills/healing-ui/SKILL.md; CI dừng nếu lệch, nếu component có set Figma mà chưa có từ khoá (mục 16), từ khoá trùng tên, tên khác của component khác, hoặc lệch dòng "Từ khoá:" trong Figma (bản chụp docs/figma-keywords.json; lệch chờ đợt CS ghi ở pending thì chỉ cảnh báo)
pnpm registry:build    # shadcn build -> public/r/*.json (pnpm build chạy sẵn); check:rules dừng nếu registry.json thiếu file
pnpm registry:validate # registry.json đúng định dạng của shadcn (CI chạy)
pnpm registry:smoke    # sau build: tạo dự án Next trống, cài theo đúng trang Installation (init base.json, rồi mọi component), so CSS với token, build; rồi cài vào một monorepo mới, biên dịch hai gói (CI chạy)
pnpm blocks:views      # mỗi block một route xem riêng ở src/app/view; pnpm dev và pnpm build tự chạy, không commit kết quả
pnpm docs:build        # trang docs, danh sách block, skill -> bản Markdown, llms.txt, chỗ cài skill từ website, mã của từng ví dụ; pnpm dev và pnpm build tự chạy, không commit kết quả
pnpm docs:samples      # biên dịch mọi đoạn code mẫu trong docs với component trong registry (CI chạy); --write định dạng lại
pnpm review:figma|shots|build <tên> # trang duyệt Figma và code (scripts/review/README.md)
pnpm check:rules:selftest # bài thử check:rules: cài tạm lỗi cho từng module trong scripts/lib/check/, phải báo đúng; bỏ lời gọi module nào thì chốt chặn phải báo (CI chạy)
pnpm git:resolve-handoff <file> | git:resolve-union <file> # gộp xung đột tài liệu khi rebase chuỗi PR; tự dừng nếu số đầu mục giảm
pnpm check             # chạy tất cả kiểm tra trước commit (A7)
```

(Lệnh nào chưa có thì tạo dần theo lộ trình; cập nhật bảng này khi thêm.)

## A6. Mở đầu và kết thúc phiên

- Mở đầu: `git pull`, đọc `CLAUDE.md`, rồi `docs/HANDOFF.md`, `docs/progress.md` (chuỗi PR đang chạy), rồi `docs/lessons.md` (bài học, sai sót đã gặp). Mọi thứ cần biết nằm trong repo, không dựa vào bộ nhớ phiên cũ.
- So `docs/progress.md` với PR đang mở thật (`gh api repos/<owner>/<repo>/pulls`): PR đã merge hoặc đóng mà file còn ghi đang chạy thì sửa file trước khi làm việc khác.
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
- Gom việc cùng nhóm (ví dụ các block cùng section) vào một PR; tối đa 3 PR mở chờ nhau cùng lúc. Đủ 3 thì merge xong mới mở tiếp, hoặc thêm vào PR đang mở (CI mỗi PR khoảng 14 phút, chuỗi dài thì chờ cả ngày).
- Chờ CI (lint, typecheck, build, a11y, Vercel) xanh hết mới chuyển ready, squash merge, xoá nhánh local. Từ 13/12/2026 tắt deploy preview cho nhánh `claude/*` (`vercel.json` khối `git.deploymentEnabled`, gói Hobby chỉ 100 deploy mỗi ngày, chuỗi PR xếp chồng dùng hết lượt): PR không còn check Vercel, chỉ chờ CI; merge xong không có deploy nào chạy theo. Giữ tắt tới khi ra mắt website (Linh không dùng preview: duyệt bằng trang duyệt artifact, ảnh CI, hoặc chạy `pnpm dev` trên máy theo README). Từ 22/12/2026 `main` cũng không tự deploy (Linh duyệt): 82 commit một ngày dùng gần hết lượt chung của mọi project. Một tác vụ lịch deploy `main` mỗi sáng, nên link "Code:" trong Figma tới component mới chậm nhất một ngày. Không tự bật lại, không deploy theo từng PR; cần gấp thì hỏi Linh.
- Claude được tự merge và tự kiểm tra khi CI xanh.
- Ảnh so (`test:visual`) đỏ: tìm nguyên nhân trước (xem ảnh diff trong log CI), không chạy lại CI cho tới khi xanh. Lệch có chủ đích thì lấy ảnh CI làm ảnh gốc (`pnpm test:visual:from-ci <PR>`) và cho Linh xem; lệch không chủ đích là lỗi cần sửa. (Chốt 13/12/2026 sau 3 lần CI sạch kể từ bản sửa blur.)
- Tác giả commit: tên và email của Linh (Vercel Hobby chặn deploy nếu tác giả khác chủ project, kể cả commit do GitHub Actions tạo). Cuối commit có dòng `Co-Authored-By` của Claude.
- Lời commit và PR tiếng Việt, ngắn, nói thay đổi gì và vì sao.

**Phiên Claude trên cloud**
- Proxy chặn GraphQL (`gh pr ...`): dùng REST (`gh api repos/...`). Chuyển PR nháp sang ready: `gh api -X POST repos/<owner>/<repo>/pulls/<n>/ccr/ready_for_review` (REST thường không đổi được `draft`).
- Test Playwright ở máy cloud: đặt `PW_CHROMIUM_PATH=/opt/pw-browsers/chromium` (Chromium có sẵn), không chạy `playwright install`.
- Proxy chặn xoá nhánh remote, đổi Settings repo, mở URL preview Vercel: Linh làm tay, Claude gửi link. Bật "Automatically delete head branches" ngay khi tạo repo.
- Máy cloud bị thu hồi: thứ cần giữ phải commit.

**Sửa tài liệu lớn**
- Không ghi đè khi sửa bản lớn: tạo bản mới có hậu tố `_v01`, `_v02` (hoặc chép bản cũ vào `docs/archive/<tên>_vNN.md` với file phải giữ tên như CLAUDE.md), và ghi một dòng ở `CHANGELOG.md` (mục Tài liệu dự án).

**Thói quen**
- Trước khi đề xuất gì, kiểm tra xem đã có chưa.
- Đổi tên hoặc xoá thứ có URL công khai (trang docs, file registry): thêm redirect, và để build tự dừng nếu thiếu.

## A9. Đồng bộ khi Figma đổi

Linh sửa Figma thường xuyên (biến, component, token). Đầu mỗi phiên có đụng token hoặc component:

1. `pnpm -s figma:scan` rồi dán kết quả vào `use_figma` (quét Code syntax, description mã hoá lặp, link, từ khoá): phải `ok: true`. Chạy lại ngay sau mỗi đợt sửa description. Lưu kết quả ra tệp rồi `pnpm figma:scan <tệp>` (ghi hai bản chụp, không chép tay), chạy `pnpm figma:links` và `pnpm mapping:build` (CI cũng chạy hai lệnh này; xoá khỏi `pending` mục từ khoá đã sửa).
2. Xuất lại Variables thành `tokens/*.json` (`scripts/figma/README.md`), xem `git diff`: biến thêm, xoá, đổi tên, đổi giá trị. Đổi tên hoặc xoá biến đang dùng trong code thì báo Linh trước khi sửa code.
3. So trang 📘 Components với `docs/figma-map.md`: component mới thêm dòng Planned; component đã Aligned, Stable mà đổi property thì đưa về bước 2 của A11 (đối chiếu Figma).
4. Đọc Hộp thư Figma → Code ở trang 📘 Code sync (Linh ghi việc cần làm ngay).
5. Báo Linh bảng "Figma đã đổi gì, code cần làm gì" trước khi làm tiếp việc khác, và ghi một dòng vào bảng Đồng bộ ở trang 📘 Code sync.

## A10. Lộ trình (5 giai đoạn, chốt 13/12/2026)

Đã xong trước đó: Setup (docs site, CI, Vercel, registry), Token (`tokens.css`, trang foundations), họ Badge Stable, Button Stable, Icon button và Icon button group Aligned.

| Giai đoạn | Việc | Xong khi |
|---|---|---|
| 1. Kiểm kê | Bảng mapping toàn bộ component, rộng nhưng nông (`docs/mapping/component-mapping.md`): tên shadcn, tên Healing, alias, tên Figma, phần con, biến thể, trạng thái, lý do, nguồn, phụ thuộc, ưu tiên | Linh duyệt bảng (xong 13/12/2026) |
| 2. Sửa Figma theo mapping | Đổi tên; mỗi component một page xếp A-Z; page Index nhóm theo chức năng; page trống cho component thiếu; đánh dấu thừa, trùng (không tự xoá). Linh duyệt từng nhóm thay đổi trước khi chạy | Figma khớp bảng |
| 3. Khung website | Top nav, sidebar, search (Cmd+K), template trang, theme (A12). Component chưa làm: hiện trong sidebar nhãn "Coming soon", không viết docs tạm | Khung chạy online |
| 4. Từng component | Theo thứ tự **phụ thuộc**, không theo A-Z (cột Ưu tiên của bảng: P0 Button, Label, Input, Field, Separator, Spinner, Link trước; Button group, Input group, Select, Popover sau). Quy trình A11 | Component Stable, bảng mapping ghi "xong" |
| 5. Mở rộng | Blocks, Charts, Typeset, Create, AI Elements, Mobile | |

## A11. Quy trình mỗi component (giai đoạn 4)

1. **Đọc sâu trang shadcn của component đó ngay lúc làm** (bản Base UI, MDX nguồn trong repo `shadcn-ui/ui`, `apps/v4/content/docs/components/base/<tên>.mdx`; clone nông, sparse). Không học trước hết một lượt vì shadcn đổi nhanh. Đọc thêm docs Base UI của component.
2. **Đối chiếu Figma**: variant, property, token, mọi biến thể và instance lồng (cách đọc ở `docs/lessons.md`).
3. **Liệt kê chỗ khác** (Figma với shadcn, Figma với bảng mapping), đề xuất, ghi bảng ánh xạ prop `docs/mapping/<tên>.md`; chỗ Figma cần sửa ghi `FIGMA_FEEDBACK.md`. Trình bước 1 đến 3 gộp trong **một trang duyệt so sánh** (artifact): mỗi mục ba cột shadcn, Figma, code hiện tại, nhãn Giống / Khác có lý do / Cần làm, dòng đề xuất, nút Ổn / Cần sửa (mẫu: trang so sánh Button 13/12/2026). **Chờ Linh duyệt.**
4. **Code**: khung từ shadcn (Base UI), đổi API theo bảng, gắn token.
5. **Docs theo template** (A12), **demo đủ biến thể**.
6. **Kiểm tra**: a11y (axe, phím), dark mode, test hành vi cho chi tiết nhỏ, ảnh so. Hiệu ứng trình duyệt vẽ không ổn định (blur nền): tắt khi chụp ảnh so, kiểm bằng giá trị CSS tính được (ví dụ test "blur nền mục On media") và thêm vào `effects` của trang duyệt để Linh nhìn bằng mắt.
7. **Cập nhật bảng mapping** (trạng thái: xong; điền từ khoá theo việc ở mục 16 và dòng "Từ khoá:" trong Figma cho component đó; `mapping:build` dừng nếu thiếu hoặc trùng tên component khác), `figma-map.md`, CHANGELOG; trang duyệt Figma và code để lên Stable.

## A12. Website (chốt 13/12/2026)

Giống shadcn 1:1 về **cấu trúc**, không chép nội dung docs của họ.
- **Top nav:** Home, Docs, Components, Blocks, Charts, Typeset, Create, Search (Cmd+K).
- **Sidebar:** Get Started, Components (A-Z), AI Elements (cụm riêng), các cụm khác nếu cần (Foundations).
- **Template trang component** (`src/components/ComponentDoc.tsx`, trang mới dùng component này), theo thứ tự: mô tả tổng quan, Installation, Usage, Composition, Accessibility, so sánh với component dễ nhầm (ví dụ Button group và Toggle group), demo từng biến thể, API Reference cho từng phần con. Thêm mục "Khác shadcn" khi có.

## A13. Chế độ tự chạy (Linh bật 16/12/2026)

Linh: "Hầu như tôi luôn nói Duyệt tất cả theo đề xuất của bạn... bạn tự chạy và tự phát triển để hoàn thành dự án." Từ nay Claude tự đi tiếp lộ trình A10, không chờ Linh giữa các bước. Mọi luật khác của file này vẫn giữ.

**Claude tự quyết (coi như Linh đã nói "Duyệt tất cả theo đề xuất của bạn"):**
- Chọn việc kế tiếp: theo cột Ưu tiên và phụ thuộc của bảng mapping (A10), rồi "Đề xuất thêm" gần nhất.
- Trang so sánh (A11 bước 3) vẫn làm và publish để Linh xem lại sau, nhưng không chờ: code theo đề xuất ngay. Ghi "Claude tự duyệt theo A13" trong `docs/mapping/<tên>.md`.
- Lên Stable: vẫn làm trang duyệt Figma và code; Claude tự so ảnh, lệch nhỏ có lý do thì ghi trên trang và cho lên Stable; lệch lớn thì sửa trước.
- Sửa Figma loại thấp (description, dòng `Code:`, spec, ghi CS) và loại vừa (thêm property, sửa token gắn sai, sửa theo FIGMA_FEEDBACK đã đề xuất) theo đúng quy trình A1 (lưu phiên bản trước, ghi CS, Changelog).
- Thêm phần con, prop mới, đổi API của component chưa Stable.

**Vẫn dừng, ghi vào danh sách "Chờ Linh" (trang tiến độ và `docs/HANDOFF.md`) rồi làm việc khác:**
- Xoá trong Figma, thay hay xoá instance, đổi tên set hoặc property đang có instance, gộp set (A1 "thay đổi rủi ro").
- Đổi API phá vỡ của component đã Stable (thêm không phá thì được, ghi CHANGELOG).
- Thêm thư viện mới, dịch vụ trả phí, đổi stack A3, đổi luật trong file này (trừ ghi chú nhỏ).
- Việc chỉ Linh làm được: publish thư viện Figma, Settings GitHub, Vercel, cấp quyền.
- Không bao giờ: đẩy đè (force push), viết lại lịch sử git, tắt hay bỏ qua test để CI xanh.

**Nhịp làm việc:**
- Mỗi việc: trọn vẹn (một component, một đợt CS, một trang duyệt), PR, CI xanh, tự merge, cập nhật HANDOFF, progress, trang tiến độ. Hết lượt mà việc dở thì commit, đẩy nhánh, ghi bước kế tiếp vào `docs/progress.md`.
- **Không kết thúc lượt khi còn việc an toàn** (Linh nhắc 16/12/2026): xong một việc thì báo một dòng rồi làm ngay việc kế tiếp (mục 1 của "Đề xuất thêm" gần nhất, hoặc cột Ưu tiên). Chỉ viết báo cáo cuối và dừng khi: hết hạn mức, gặp việc phải chờ Linh mà không còn việc khác, hoặc không còn việc an toàn. Trả lời câu hỏi của Linh giữa chừng không phải lý do dừng.
- **Ô "Đang làm" trên trang tiến độ**: mỗi lần bắt đầu hoặc đổi việc, ghi tên việc, giờ bắt đầu (giờ Việt Nam), bước hiện tại; khi dừng lượt ghi "Đang chờ" và lý do.
- Tác vụ lịch (scheduled task) "Healing UI tự chạy" gọi lại phiên định kỳ, kể cả sau khi hết hạn mức: đọc `docs/progress.md` rồi làm tiếp. Không có việc an toàn để làm thì báo một dòng và chờ.
- Báo cáo cho Linh ngắn: xong gì, đã kiểm tra gì, "Chờ Linh" có gì mới. Vẫn kết thúc bằng "Đề xuất thêm" (đó là việc Claude sẽ tự làm tiếp, Linh có thể chặn bằng một câu).
- Linh nói "dừng" hoặc "tạm dừng tự chạy" thì tắt tác vụ lịch và chờ.

