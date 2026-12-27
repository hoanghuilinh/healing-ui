# Kế hoạch Blocks (giai đoạn 5)

Bắt đầu 18/12/2026, Claude tự duyệt theo CLAUDE.md A13. Cấu trúc như shadcn Blocks (A12), nội dung theo Figma.

## Cách dựng

- Mã: `registry/healing/blocks/<tên>/page.tsx` (trang) và `components/*.tsx`. Chỉ ghép component trong `registry/healing/ui`; không thêm thư viện. Phần dùng chung giữa nhiều block (AppShell, menu lọc, SectionLabel) nằm trong block đầu tiên của nhóm, block sau import từ đó; registry tự cài kèm.
- Tên: `<loại>-<số>` như shadcn (`log-in-01`, `sign-up-01`, `dashboard-01`); mỗi type của set Figma là một block.
- Registry: mục `registry:block` trong `registry.json`; file trang `registry:page` có `target` (ví dụ `app/login/page.tsx`), file con `registry:component`. `pnpm registry:smoke` cài cả block vào dự án Next trống rồi build.
- Website: `src/lib/blocks.ts` (danh mục, nhóm), `/blocks` (khung xem: Xem trước bằng iframe đổi bề ngang Desktop 100%, Tablet 768, Mobile 393; tab Mã; lệnh cài), `/view/<tên>` (trang riêng không có thanh trên của site, `noindex`). Mỗi block một route sinh bởi `pnpm blocks:views` (chạy sẵn trong `pnpm dev`, `pnpm build`; lý do ở `docs/ui-rules.md` mục B19); tab Mã đọc tệp registry `/r/<tên>.json`. Thêm block: `BLOCKS` trong `src/lib/blocks.ts`, `registry.json`, `pnpm blocks:views`, `pnpm registry:build`, rồi `pnpm blocks:heights <cổng> <tên>` (đo chiều cao khung xem khi site đang chạy; bỏ tên thì đo mọi block) và test ở `tests/blocks.spec.ts`, `tests/blocks-application.spec.ts` hoặc `tests/blocks-marketing.spec.ts`.
- Block là cả trang (đăng nhập, trang lỗi, app-shell, settings, dashboard) tự có `<main>` trong mã, cài xong dùng được ngay. Block là một phần của trang không có `<main>`; trang xem bọc thay. `isFullPage` trong `src/lib/blocks.ts` phân hai loại, test kiểm mỗi trang xem có đúng một `<main>`.
- Số xuất hiện ở nhiều chỗ (thẻ, biểu đồ, bảng) tính từ một nguồn dữ liệu mẫu, không gõ tay từng chỗ.
- Chức năng Figma bỏ ở bản điện thoại (thanh lọc, chọn ngày) vẫn phải tới được ở màn hẹp (WCAG 1.4.10): gom vào ngăn kéo hoặc xuống hàng dưới, không ẩn hẳn.
- Kiểm tra: axe tự chạy cho `/blocks` và mọi `/view/<tên>` (tests/pages.ts); test số đo chính theo Figma; ảnh so Figma và code.
- Chữ trong block giữ tiếng Anh như Figma (nội dung mẫu, người dùng đổi).
- Chữ, icon trên ảnh hoặc video (chọn token theo bảng ở trang `/docs/colors`):
  - Ô ảnh mẫu có chữ trắng đè lên là `bg-primary-solid` hoặc `bg-overlay`; ô không có gì đè lên là `bg-tertiary`. Test thay hai loại đầu bằng ảnh trắng rồi đo.
  - Chữ đặt thẳng trên ảnh nằm trên `bg-(image:--gradient-overlay-scrim)` với `pt-12xl`; chữ trong thẻ kính nằm trên `bg-overlay-control`, sau thẻ là `bg-(image:--gradient-overlay-shade)`.
  - Gốc của vùng phủ tối có `data-theme="dark"`, để component bên trong (sao, nút, nhãn) dùng dáng cho nền tối ở cả hai giao diện. Chữ vẫn cần class màu riêng (`text-white`), vì màu chữ kế thừa từ ngoài vào.
  - Không dùng `alpha-white-*`, `alpha-black-*` trên ảnh: hai nhóm này đảo màu ở giao diện tối.
- Trên `bg-brand-section`: `Rating` ghim `data-theme="dark"` (sao vàng sáng), `CarouselIndicators surface="on-brand"`, `Label` và `HintText` `surface="on-brand"`.
- Figma chỉ vẽ desktop và mobile: xem thêm ở 768 (hàng nhiều thẻ dễ bị ép) và 320.

## Thứ tự (theo nhóm Figma 5 · App pages trước, rồi 4 · Marketing)

1. Xong: Authentication: Log in page (16 type), Sign up page, Forgot password page, Email verification page.
2. Xong: Error page (404 section), App shell, App header, Dashboard page, Settings page.
3. Xong: Marketing: Website header (navbar), Hero, Feature, Pricing, Testimonial, FAQ, CTA, Footer, Promo banner...
4. Xong 23/12/2026: Bulk action bar, Metric card, Activity feed, Filter bar, Section label và Section footer (form-section).
5. Xong 23/12/2026: chat-01 đến 03 (hộp thư, khung hỗ trợ, trả lời yêu cầu), assistant-01, 02 (trợ lý AI cả trang, cạnh trang).
6. Xong 24/12/2026: data-table-01 đến 04 (thành viên, hoá đơn, công ty, tệp), data-table-05 (bảng sửa tại ô, dựng từ Table cell editor).
7. Xong 25/12/2026: forgot-password-02 (Figma Forgot password page, sidebar-version). Block nhiều bước đọc `?step=` bằng `useSyncExternalStore` để bước đầu có ngay trong HTML của máy chủ.
8. Xong 26/12/2026: sidebar-01 đến 06 (Figma Sidebar, sáu type, có cả bản floating), sidebar-card-01 đến 13 (.Nav featured card), app-header-01 đến 04 (Header navigation). Phần dùng chung nằm ở sidebar-01: bảng tìm ⌘K, thẻ và ảnh tài khoản, đầu trang điện thoại, dữ liệu menu (`nav-items.tsx`, một nguồn cho thanh bên, thanh đầu, ngăn kéo và bảng tìm). app-shell-01, dashboard-01 đến 03, settings-01 dùng lại các phần này. Liên kết trong block là địa chỉ `#/…` đọc bằng `useCurrentPath`: có router thì thay đúng hook đó.
