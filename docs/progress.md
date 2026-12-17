# Tiến độ chuỗi PR

Chỉ ghi chuỗi PR đang chạy (PR nào đã merge, PR nào đang mở, bước kế tiếp). Mỗi lần merge sửa file này trong commit đã có của nhánh kế tiếp, không tạo commit riêng. Chuỗi xong thì tóm một dòng vào mục "Chuỗi đã xong" và xoá phần đang chạy. Trang tổng quan cho Linh: https://claude.ai/artifact/YbbT9qSgqp3fkfZdzVkLxx (tài khoản Claude mới, tạo 14/12/2026; trang cũ của tài khoản trước: https://claude.ai/artifact/18SMkb6EUTBHC6xuL3BY53).

## Đang chạy

- #97 `claude/accordion`: Accordion Aligned (code, docs, test 2), Figma CS-068. Đã gộp main (có #96). Kế tiếp: CI, merge.
- Nhánh `claude/card` (xếp trên accordion): Card Aligned (code, docs, test 2), PR #98, Figma CS-069 xong. Kế tiếp: merge sau #97.
- Nhánh `claude/slider` (xếp trên card): Slider Aligned (code, docs, test 2), PR #99, Figma CS-070 xong. Kế tiếp: merge sau #98.
- Nhánh `claude/list` (xếp trên slider): List Aligned (code, docs, test 2), PR #100, Figma CS-071 xong. Kế tiếp: merge sau #99.
- Nhánh `claude/toast` (xếp trên list): Toast Aligned (code, docs, test 2), thêm sonner, PR #101, Figma CS-072 xong. Kế tiếp: merge sau #100.
- Nhánh `claude/drawer` (xếp trên toast): Drawer Aligned (code, docs, test 2), sửa lớp phủ Dialog, PR #102, Figma CS-073 xong. Kế tiếp: merge sau #101.
- Nhánh `claude/tag` (xếp trên drawer): Tag Aligned (code, docs, test 2). PR #103, Figma CS-074 xong. Kế tiếp: merge sau #102.
- Nhánh `claude/combobox` (xếp trên tag): Combobox Aligned (code, docs, test 2), PR #104, Figma CS-075 xong. Kế tiếp: merge sau #103.
- Nhánh `claude/empty-state` (xếp trên combobox): Empty state Aligned (code, docs, test 2), PR #105, Figma CS-076 xong. Kế tiếp: merge sau #104.
- Nhánh `claude/breadcrumb` (xếp trên empty-state): Breadcrumb Aligned (code, docs, test 2), PR #106, Figma CS-077 xong. Kế tiếp: merge sau #105.
- Nhánh `claude/pagination` (xếp trên breadcrumb): Pagination Aligned (code, docs, test 2), PR #107, Figma CS-078 xong. Kế tiếp: merge sau #106.
- Nhánh `claude/avatar-group` (xếp trên pagination): Avatar group Aligned (code, docs, test 2), PR #108, Figma CS-079 xong. Kế tiếp: merge sau #107.
- Nhánh `claude/description-list` (xếp trên avatar-group): Description list Aligned (code, docs, test 2), PR #109, Figma CS-080 xong. Kế tiếp: merge sau #108.
- Nhánh `claude/aspect-ratio` (xếp trên description-list): Aspect ratio Aligned (code, docs, test 1), PR #110, Figma CS-081 xong. Kế tiếp: merge sau #109.
- Nhánh `claude/number-input` (xếp trên aspect-ratio): Number input Aligned (code, docs, test 2), PR #111, Figma CS-082 xong. Kế tiếp: merge sau #110.
- Nhánh `claude/scroll-area` (xếp trên number-input): Scroll area Aligned (code, docs, test 2), Figma CS-083 xong. PR #112, merge sau #111.
- Nhánh `claude/input-otp` (xếp trên scroll-area): Input OTP Aligned (code, docs, test 2), Figma CS-084 xong. PR #113, merge sau #112.
- Nhánh `claude/native-select` (xếp trên input-otp): Native select Aligned (code, docs, test 2), Figma không có set. PR #114, merge sau #113.
- Nhánh `claude/code-block` (xếp trên native-select): Code block Aligned (code, docs, test 2), Figma CS-085 xong. PR #115, merge sau #114.
- Nhánh `claude/steps` (xếp trên code-block): Steps Aligned (code, docs, test 2), Figma CS-086 xong. PR #116, merge sau #115.
- Nhánh `claude/table` (xếp trên steps): Table Aligned (code, docs, test 2), Figma CS-087 xong. Kế tiếp: PR, merge sau #116.
- Nhánh `claude/command-menu` (xếp trên table): Command menu Aligned, PR #118, Figma CS-088 xong. Kế tiếp: merge sau #117.
- Nhánh `claude/chip` (xếp trên command-menu): Chip Aligned, PR #119, Figma CS-089 xong. Kế tiếp: merge sau #118.
- Nhánh `claude/password-input` (xếp trên chip): Password input Aligned, PR #120, Figma CS-090 xong. Kế tiếp: merge sau #119.
- Nhánh `claude/file-upload` (xếp trên password-input): File upload Aligned (code, docs, test 2), Figma CS-091 xong. Kế tiếp: PR, merge sau #120.
- Nhánh `claude/choice-card` (xếp trên file-upload): Choice card Aligned (code, docs, test 2), Figma CS-092 xong. Kế tiếp: PR, merge sau #121.
- Nhánh `claude/button-utility` (xếp trên choice-card): Button utility Aligned (code, docs, test 2), Figma CS-093 xong. Kế tiếp: PR, merge sau #122.
- Nhánh `claude/select-variants` (xếp trên button-utility): Select variant inline, compact; Figma CS-094 xong. Kế tiếp: PR, merge sau #123.
- Nhánh `claude/system-banner` (xếp trên select-variants): Alert layout banner; Figma CS-095 xong. Kế tiếp: PR, merge sau #124.
- Nhánh `claude/chip-variants` (xếp trên system-banner): SuggestionChip, DropdownChip; Figma CS-096 xong. PR #126, merge sau #125.
- Nhánh `claude/help-icon` (xếp trên chip-variants): Help icon trong trang Tooltip; Figma CS-097 xong. PR #127, merge sau #126.
- Nhánh `claude/navigation-menu` (xếp trên help-icon): Navigation menu Aligned (code, docs, test); Figma CS-098 xong. PR #128, merge sau #127.
- Nhánh `claude/sidebar` (xếp trên navigation-menu): Sidebar Aligned (code, docs, test 2); Figma CS-099 xong. PR #129, merge sau #128. P2 còn lại cần thư viện (Calendar, Date picker, Date input): Chờ Linh.
- Nhánh `claude/meter` (xếp trên sidebar): Meter Aligned (P3); Figma CS-100 xong. PR #130, merge sau #129.
- Nhánh `claude/toolbar` (xếp trên meter): Toolbar Aligned (P3); Figma CS-101 xong. PR #131, merge sau #130.
- Nhánh `claude/menubar` (xếp trên toolbar): Menubar Aligned (P3); Figma CS-102 xong. Kế tiếp: PR, merge sau #131.
- Nhánh `claude/hover-card` (xếp trên menubar): Hover card Aligned (P3), Figma không có set. Kế tiếp: PR, merge sau #132. 
- Nhánh `claude/rating` (xếp trên hover-card): Rating Aligned (P3); Figma CS-103 xong. Kế tiếp: PR, merge sau #133. 
- Nhánh `claude/metric` (xếp trên rating): Metric Aligned (P3); Figma CS-104 xong. Kế tiếp: PR, merge sau #134. 
- Nhánh `claude/timeline` (xếp trên metric): Timeline Aligned (P3); Figma CS-105 xong. Kế tiếp: PR, merge sau #135. 
- Nhánh `claude/tree-view` (xếp trên timeline): Tree view Aligned (P3); Figma CS-106 xong. Kế tiếp: PR, merge sau #136. 
- Nhánh `claude/rating-scale` (xếp trên tree-view): RatingScale Aligned (P3); Figma CS-107 xong. Kế tiếp: PR, merge sau #137. 
- Nhánh `claude/tag-input` (xếp trên rating-scale): Tag input Aligned (P3); Figma CS-108 xong. Kế tiếp: PR, merge sau #138. 
- Nhánh `claude/resizable` (xếp trên tag-input): Resizable Aligned (P3); Figma CS-109 xong. Kế tiếp: PR, merge sau #139.
- Nhánh `claude/tour` (xếp trên resizable): Tour Aligned (P3); Figma CS-110. Kế tiếp: PR, merge sau #140.
- Nhánh `claude/carousel` (xếp trên tour): Carousel Aligned (P3); Figma CS-111. Kế tiếp: PR, merge sau #141.
- Nhánh `claude/time-picker` (xếp trên carousel): Time picker Aligned (P3); Figma CS-112. Kế tiếp: PR, merge sau #142.
- Nhánh `claude/color-picker` (xếp trên time-picker): Color picker, Color input Aligned (P3); Figma CS-113. Kế tiếp: PR, merge sau #143. 
- Nhánh `claude/tactile-button` (xếp trên color-picker, PR #145): Button, Icon button `hierarchy="tactile"`; Figma CS-114. Kế tiếp: merge sau #144; ảnh so trang Button, Icon button lấy lại từ CI.
- Nhánh `claude/carousel-autoplay` (xếp trên tactile-button): Carousel `orientation`, `autoPlay`, `CarouselPlayPause`. Kế tiếp: merge sau #145.
- Nhánh `claude/tour-spotlight` (xếp trên carousel-autoplay): Tour `spotlight`, sửa neo theo bước. Kế tiếp: merge sau #146.
- Nhánh `claude/tag-input-multiline` (xếp trên tour-spotlight): Tag input `layout="multi-line"`. Kế tiếp: merge sau #147.
- Nhánh `claude/color-formats` (xếp trên tag-input-multiline): Color picker định dạng HEX, RGB, HSL. Kế tiếp: merge sau #148.

## Chuỗi đã xong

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
