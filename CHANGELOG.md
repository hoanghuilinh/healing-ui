# Changelog

Thay đổi của component phát hành qua registry `@healing` (cài bằng `npx shadcn add @healing/<tên>`). Component Stable: mọi thay đổi sau đều ghi ở đây (docs/components-plan.md F3).

## 14/12/2026

- **Docs site** (không đổi component): trang Input, Label dùng Field cho nhãn, gợi ý và lỗi thay cho chữ viết tay; dòng lỗi có icon như Figma.
- **Field** Aligned (`@healing/field`): `Field` (Base UI Field: `invalid`, `disabled`, `validate`, `orientation` vertical · horizontal · responsive, `size` cho chữ gợi ý), `FieldLabel` (là Label), `FieldDescription` (`tone` default · warning · success, `icon`, `surface` on-brand; ẩn khi có lỗi đang hiện, `keepDescription` để giữ), `FieldError` (icon, `match`), `FieldSet`, `FieldLegend`, `FieldGroup`, `FieldContent`. .Hint text của Figma là FieldDescription và FieldError.
- **Input** Aligned (`@healing/input`): `size` xs · sm · md · lg (cao 32, 36, 40, 44), viền 1px và vòng focus 2px border-brand như Figma (hiện cả khi bấm chuột), lỗi qua `aria-invalid` hoặc Field cha `data-invalid`, `readOnly` nền bg-secondary, `disabled` mờ 50%. Thuộc tính size của thẻ input đổi tên `htmlSize`. Trang Label: ví dụ dùng Input thật.
- **Separator** Aligned (`@healing/separator`): `orientation`, `tone` default · subtle · strong · brand, `decorative` (role none). Có `children` thì thành đường có chữ, tiêu đề hoặc nút ở giữa (gộp Divider của Figma), `variant` line · band, `align` center · start.

## 13/12/2026

- **Spinner** Aligned (`@healing/spinner`): `variant` line-simple · line-spinner · dot-circle, `size` sm · md · lg · xl (vòng 32, 48, 56, 64) và `inline` (cao 1em, theo màu chữ), nhãn bằng `children`, `aria-label` mặc định "Loading"; giảm chuyển động thì quay chậm. `SpinnerGraphic` cho chỗ chỉ cần hình.
- **Label** Aligned (`@healing/label`): `size` sm · md · lg, `required` (dấu `*` ẩn với trình đọc), `subtext`, `badge`, `surface` default · on-brand; tự đổi màu khi control khoá (`peer`) và dấu `*` đổi màu trong khung `data-invalid`.
- **Button**, **Icon button** (thay đổi hình): vòng loading là Spinner inline, có thêm rãnh mờ 30% như Figma Button loading icon. Không còn cần `@healing-icons/react` cho loading (cài kèm `@healing/spinner`). API không đổi.
- **Docs site** (không đổi component): trang component chuyển sang `/docs/components/<tên>` (đường dẫn cũ tự chuyển); thanh trên cùng Docs, Components, Blocks, Charts, Typeset, Create; sidebar có Get Started, Foundations, Components A-Z, AI Elements, component chưa làm ghi "Coming soon"; trang Installation. Search (Cmd+K hoặc Ctrl+K) tìm theo tên và tên khác: gõ "Modal" ra Dialog, gõ việc cần làm ("xác nhận xoá") ra Alert dialog; nhãn phím tắt ghi Ctrl K trên Windows. Figma (CS-038): 57 set có dòng "Từ khoá" giống search. Figma (CS-039): sửa 88 description hiện ký tự mã hoá (`&quot;`) thay cho dấu ngoặc kép. Trang component theo một template chung (Installation, Usage, Accessibility, Examples, API Reference, mục lục bên phải); trang Theming; search tìm cả tiêu đề mục ("button access" ra mục Accessibility của Button). Khối code có nút chép; lệnh cài có tab pnpm, npm, yarn, bun (nhớ lựa chọn). Trang Button: mục So sánh (Icon button, Link, Button group, Toggle, Toggle group), mục Khác shadcn có bảng đổi variant, ví dụ nút disabled vẫn focus được và đọc lý do. Search hiểu từ khoá theo việc của mọi component có trong Figma (gõ "ngày sinh" ra Date input, "biểu đồ" ra Chart). CI tự báo khi từ khoá search và dòng "Từ khoá:" trong Figma lệch nhau.
- **Tài liệu dự án** (không đổi component): CLAUDE.md v02 (thư viện độc lập, luật tên, tách gộp, nguồn chuẩn, website, kế hoạch 5 giai đoạn; bản cũ `docs/archive/CLAUDE_v01.md`); bảng mapping toàn bộ component `docs/mapping/component-mapping.md` _v01 (Linh duyệt toàn bộ theo đề xuất cùng ngày). Figma CS-031 đến CS-037 (giai đoạn 2 xong): 24 set và 13 phần con đổi tên theo bảng, page component xếp A-Z, mục lục dựng lại, thừa và trùng được đánh dấu (chưa có code, không ảnh hưởng registry).
- **Công cụ** (không đổi component): `check:rules` tách thành module trong `scripts/lib/check/` kèm bài thử `pnpm check:rules:selftest` (CI chạy); lệnh gộp xung đột tài liệu `pnpm git:resolve-handoff`, `git:resolve-union`; tiến độ chuỗi PR sang `docs/progress.md`; `.claude/settings.json` thêm danh sách quyền cho phiên Claude (lệnh xoá, đẩy đè vẫn hỏi).

## 12/12/2026

- **Icon button group** Aligned (`@healing/icon-button-group`): `IconButtonGroup` (`aria-label` bắt buộc, `hierarchy` secondary · elevated · glass · overlay · overlay-light, `orientation`) và `IconButtonGroupItem` (`icon`, `accessibleLabel`, `dot`, `count`, như Icon button lg). Cài kèm Icon button.
- **utils**: `cn` biết tên shadow token Healing (`cn("shadow-xs-skeuomorphic", "shadow-none")` còn `shadow-none`).
- **Badge** (thay đổi hình, theo Figma CS-029, FB-25): dáng bo góc (outline, soft, strong, solid, modern) hẹp hơn 2 px ở sm có icon (`iconLeading`, `iconTrailing`) và ở `dot` cả ba size: phía có icon hoặc chấm hẹp một bậc như dáng pill. API không đổi.
- **Icon button**: icon trên nền nhạt tô theo màu riêng của Figma (`fg-quaternary`, `fg-brand-secondary`, `fg-error-secondary`...), nhạt hơn màu chữ; hover, active đậm lên.
- **Button**: trang docs có ví dụ mode `data-radius="ultra-rounded"` (nút hình viên thuốc).
- **Icon button** Aligned (`@healing/icon-button`): `icon`, `accessibleLabel` (bắt buộc, thành aria-label), `hierarchy`, `tone`, `size` như Button (mặc định `md`), `dot`, `count`, `loading`. Cài kèm Button, Dot, Count badge.
- **Họ Badge Stable** (Badge, Badge group, Badge duo, Dot, Count badge, Status badge): Linh duyệt trang so Figma và code. Từ đây mọi thay đổi API ghi ở đây.
- **Status badge** thêm `children` để thay tên trạng thái (dịch); mặc định vẫn tên tiếng Anh như Figma.
- **Badge duo** Aligned (`@healing/badge-duo`): `label`, `value`, `color` brand · error · success · gray; một cỡ (cao 20).
- **Status badge** Aligned (`@healing/status-badge`): `status` to-do · in-progress · in-review · done · blocked · cancelled, `size` sm · md · lg (cao 20, 24, 28). Chữ cố định tiếng Anh như Figma (đổi chữ chờ FB-33).
- **Count badge** Aligned (`@healing/count-badge`): `count`, `max` (mặc định 99, hiện `99+`), `size` sm · md · lg (cao 16, 20, 24), `color` error · brand · gray, `type` solid · soft, `ring`.
- **Dot** Aligned (`@healing/dot`): `size` sm · md · lg (chấm 6, 8, 10), 12 màu, `variant` solid · outline · highlighted, `ring`. Badge cài kèm và dùng Dot cho chấm (hình không đổi).
- **Badge group** Aligned (`@healing/badge-group`): `label`, câu (children), `badge` leading · trailing, `type` pill-color · badge-modern, 5 màu, `size` md · lg, `showIcon`; `href` ra thẻ a, không có ra button, `render` để dùng Next Link.
- **Badge** Aligned (`@healing/badge`): 6 type (outline-pill, outline, soft, strong, solid, modern), 12 màu, 3 size (mặc định `md`), `dot`, `iconLeading`, `iconTrailing`, `flag`, `avatar`, `onRemove` (+ `removeLabel`), chỉ icon với `accessibleLabel`. Chờ Linh duyệt bằng mắt để lên Stable; API có thể đổi tới lúc đó.
- **Button** Stable (`@healing/button`): 12 hierarchy (primary, primary-neutral, secondary, secondary-brand, secondary-subtle, tertiary, tertiary-brand, elevated, glass, overlay, overlay-light, overlay-ghost), `tone="danger"` cho 4 hierarchy, 6 size (mặc định `md`), `iconLeading`, `iconTrailing`, `loading`, `loadingLabel`, `showLoadingText`. Linh duyệt bằng mắt (trang so Figma và code).
- **tokens** (`@healing/tokens`): token CSS sinh từ Figma, đi kèm khi cài component.
- **utils** (`@healing/utils`): hàm `cn` biết tên token Healing.
