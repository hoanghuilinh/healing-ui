# Tiến độ chuỗi PR

Chỉ ghi chuỗi PR đang chạy (PR nào đã merge, PR nào đang mở, bước kế tiếp). Mỗi lần merge sửa file này trong commit đã có của nhánh kế tiếp, không tạo commit riêng. Chuỗi xong thì tóm một dòng vào mục "Chuỗi đã xong" và xoá phần đang chạy. Trang tổng quan cho Linh: https://claude.ai/artifact/YbbT9qSgqp3fkfZdzVkLxx (tài khoản Claude mới, tạo 14/12/2026; trang cũ của tài khoản trước: https://claude.ai/artifact/18SMkb6EUTBHC6xuL3BY53).

## Đang chạy

- #108 `claude/avatar-group`: Avatar group Aligned (code, docs, test 2), Figma CS-079. Đã gộp main (có #107). Kế tiếp: CI, merge.
- Nhánh `claude/description-list`: Description list Aligned, PR #109, Figma CS-080. Kế tiếp: merge sau #108.
- Nhánh `claude/aspect-ratio`: Aspect ratio Aligned, PR #110, Figma CS-081. Kế tiếp: merge sau #109.
- Nhánh `claude/number-input`: Number input Aligned, PR #111, Figma CS-082. Kế tiếp: merge sau #110.
- Nhánh `claude/scroll-area`: Scroll area Aligned, PR #112, Figma CS-083. Kế tiếp: merge sau #111.
- Nhánh `claude/input-otp`: Input OTP Aligned, PR #113, Figma CS-084. Kế tiếp: merge sau #112.
- Nhánh `claude/native-select`: Native select Aligned, PR #114. Kế tiếp: merge sau #113.
- Nhánh `claude/code-block`: Code block Aligned, PR #115, Figma CS-085. Kế tiếp: merge sau #114.
- Nhánh `claude/steps`: Steps Aligned, Figma CS-086. Kế tiếp: PR, merge sau #115.

## Chuỗi đã xong

- 17/12/2026: #107 Pagination Aligned, Figma CS-078.
- 17/12/2026: #106 Breadcrumb Aligned, Figma CS-077.
- 17/12/2026: #105 Empty state Aligned, Figma CS-076.
- 17/12/2026: #104 Combobox Aligned (Base UI Combobox, chip), Figma CS-075.
- 17/12/2026: #103 Tag Aligned, Figma CS-074; mẫu registry:smoke không truyền hàm.
- 17/12/2026: #102 Drawer Aligned, sửa lớp phủ Dialog, Figma CS-073.
- 17/12/2026: #101 Toast Aligned (sonner), Figma CS-072.
- 17/12/2026: #100 List Aligned, Figma CS-071.
- 17/12/2026: #99 Slider Aligned, Figma CS-070.
- 16/12/2026: #98 Card Aligned, Figma CS-069.
- 16/12/2026: #97 Accordion Aligned, Figma CS-068.
- 16/12/2026: #96 Collapsible Aligned (Figma không có set).
- 16/12/2026: #95 Skeleton Aligned, Figma CS-067.

- 16/12/2026: #94 Progress Aligned, Figma CS-066.
- 16/12/2026: #93 Tabs Aligned, Figma CS-065 (bỏ aria-label lệch chữ hiển thị ở tab có badge).
- 16/12/2026: #92 Segmented control Aligned, Figma CS-064.
- 16/12/2026: #91 Button group Aligned, Figma CS-063.
- 16/12/2026: #90 Alert Aligned, Figma CS-062.
- 16/12/2026: #89 Alert dialog Aligned, Featured icon Stable, Figma CS-061.
- 16/12/2026: #87 Featured icon Aligned, Figma CS-060.
- 16/12/2026: #86 Dialog Aligned, Figma CS-059.
- 16/12/2026: #88 Field responsive dùng tablet: (sm: không tồn tại); check:rules chặn breakpoint lạ.

- 16/12/2026: #85 Close button Stable, Figma CS-058.

- 16/12/2026: #84 Avatar Stable, Figma CS-057.

- 16/12/2026: #83 Figma CS-056 (dòng Code 5 set, FB-65).

- 16/12/2026: #82 test hành vi Toggle group.

- 16/12/2026: #81 Toggle Stable, Toggle group Aligned.

- 16/12/2026: #80 Switch Stable; registry:smoke không còn lỗi tên là từ khoá JS.

- 16/12/2026: #79 Context menu Aligned (bí danh phần con Menu).

- 16/12/2026: #78 ảnh Open Graph có logo.

- 16/12/2026: #77 Input group dropdown (Select trong addon), Help icon.

- 16/12/2026: #76 Menu Stable, Figma CS-055.

- 16/12/2026: #75 A13 không dừng lượt khi còn việc, ô Đang làm. #74 Menu Aligned.

- 16/12/2026: #73 LICENSE MIT.

- 16/12/2026: #72 logo, favicon Healing UI (ảnh gốc 12 trang foundations từ CI).

- 16/12/2026: #71 ghi Figma CS-054 (figma-doc-links.json 27 link).

- 16/12/2026: #70 Select Stable; #69 Tooltip Stable, Icon button có tooltip; #68 Popover Stable; #67 Skip link Stable (chờ CI vì Actions bị chặn, chạy lại sau khi repo public). Figma CS-054 xong.

- 16/12/2026: #66 Figma CS-053; #65 Link Stable; #64 Figma CS-052; #63 Radio group Stable; #62 Textarea, Checkbox group lên Stable; #61 CLAUDE.md A13 chế độ tự chạy; #60 Figma CS-051; #59 CheckboxGroup Aligned; #58 Textarea Aligned; #57 Checkbox, Kbd lên Stable.

- 15/12/2026: #56 trang duyệt Figma và code cho Kbd, bảng nháp CheckboxGroup; #55 ghi Code Connect vào việc sau.

- 14/12/2026: #54 trang duyệt Figma và code cho Checkbox; Figma CS-050 (dòng `Code:` Checkbox, Kbd; figma-doc-links.json 18 link).

- 14/12/2026: #52 Checkbox (16 mục đã duyệt; nét icon và khoảng cách md, lg sửa sau trang duyệt Figma và code), trang Field dùng Checkbox thật; ảnh gốc 16 ảnh từ CI.

- 14/12/2026: #53 Kbd, KbdGroup, prop `mod`; nút Search và ví dụ tìm kiếm dùng Kbd; mũi tên là icon HL; ảnh gốc 26 ảnh từ CI.

- 14/12/2026: #51 ghi Figma CS-049 (figma-doc-links.json 16 link), trang tiến độ mới.

- 14/12/2026: #50 Input group, FieldDescription `aside`; ảnh gốc 20 ảnh từ CI. Figma CS-049 xong.

- 14/12/2026: #49 bàn giao sang tài khoản Claude khác (HANDOFF mục đầu, quyết định Input group, bài học).

- 14/12/2026: #48 trang Input, Label dùng Field; Figma CS-048 (Field, .Hint text; figma-doc-links.json 15 link).

- 14/12/2026: #47 Field (.Hint text thành FieldDescription, FieldError); ảnh gốc 14 ảnh từ CI.

- 14/12/2026: #46 ghi Figma CS-047 (figma-doc-links.json 13 link).

- 14/12/2026: #45 Input (A11 bước 4 đến 7), trang Label dùng Input thật; ảnh gốc 12 Input, 10 Label từ CI. Figma CS-047 xong.

- 14/12/2026: #44 ghi Figma CS-046 (figma-doc-links.json 12 link).

- 14/12/2026: #43 Separator, gộp Divider (phương án A, Linh duyệt trang so sánh); ảnh gốc 5 mục từ CI. Figma CS-046 xong.

- 13/12/2026: #42 luật A6, A8 trong CLAUDE.md; Spinner mục Có nhãn canh đáy; Figma CS-045 (link Code .Label, Spinner).

- 13/12/2026: #40 test blur trang Shadows; #41 Label và Spinner, Button, Icon button dùng Spinner (28 ảnh gốc mới từ CI, Linh xem rồi duyệt); Figma CS-044 (FB-55 sửa, FB-56 không cần). Theo dõi ảnh so sau bản sửa blur: đủ 3 lần sạch (#39, #40, #41), luật ghi vào CLAUDE.md A8.

- 13/12/2026: #39 tách check:rules thành module có bài thử, lệnh gộp xung đột, progress.md.

- 13/12/2026: đã merge #30, #32, #36 (3a, kèm 2 commit sửa blur của #35 mang sớm vì lỗi blur làm đỏ #30 và #32); đợt Figma CS-042 xong (link Code: sang /docs/components, FB-53, FB-54; quét ok), #37 (3b search); #38 gộp 3c và trang Button (merge 13/12/2026, một lượt ảnh gốc: 122 ảnh component hẹp lại vì cột mục lục, 12 ảnh trang token khác ở sidebar). #33 bản chụp từ khoá Figma (đối chiếu 124/124 set khớp). #35 (trang duyệt có mục hiệu ứng, check:rules kiểm file mô tả trang duyệt) merge cuối cùng: chuỗi xong 19:55. Vercel hết lượt deploy ở commit #33 (chỉ đổi script và tài liệu, site vẫn chạy bản #38).
