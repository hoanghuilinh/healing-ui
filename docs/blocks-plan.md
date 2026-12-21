# Kế hoạch Blocks (giai đoạn 5)

Bắt đầu 18/12/2026, Claude tự duyệt theo CLAUDE.md A13. Cấu trúc như shadcn Blocks (A12), nội dung theo Figma.

## Cách dựng

- Mã: `registry/healing/blocks/<tên>/page.tsx` (trang) và `components/*.tsx`. Chỉ ghép component trong `registry/healing/ui`; không thêm thư viện.
- Tên: `<loại>-<số>` như shadcn (`log-in-01`, `sign-up-01`, `dashboard-01`); mỗi type của set Figma là một block.
- Registry: mục `registry:block` trong `registry.json`; file trang `registry:page` có `target` (ví dụ `app/login/page.tsx`), file con `registry:component`. `pnpm registry:smoke` cài cả block vào dự án Next trống rồi build.
- Website: `src/lib/blocks.ts` (danh mục, nhóm), `/blocks` (khung xem: Xem trước bằng iframe đổi bề ngang Desktop 100%, Tablet 768, Mobile 393; tab Mã; lệnh cài), `/view/<tên>` (trang riêng không có thanh trên của site, `noindex`). Thêm block: `BLOCKS`, `BLOCK_PAGES` trong `src/app/view/[name]/page.tsx`, `registry.json`, `tests/blocks.spec.ts`.
- Kiểm tra: axe tự chạy cho `/blocks` và mọi `/view/<tên>` (tests/pages.ts); test số đo chính theo Figma; ảnh so Figma và code.
- Chữ trong block giữ tiếng Anh như Figma (nội dung mẫu, người dùng đổi).

## Thứ tự (theo nhóm Figma 5 · App pages trước, rồi 4 · Marketing)

1. Authentication: Log in page (16 type), Sign up page, Forgot password page, Email verification page.
2. Error page (404 section), App shell, App header, Dashboard page, Settings page.
3. Pattern ghép trong bảng mapping: Bulk action bar, Filter bar, Activity feed, Assistant welcome, Message call, Conversation item.
4. Marketing: Header navigation, Hero, Feature, Pricing, Testimonial, FAQ, CTA, Footer...

Chart, Data table chờ Linh duyệt thư viện (recharts, TanStack Table).
