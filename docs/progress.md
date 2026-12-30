# Tiến độ chuỗi PR

Chỉ ghi chuỗi PR đang chạy (PR nào đã merge, PR nào đang mở, bước kế tiếp). Mỗi lần merge sửa file này trong commit đã có của nhánh kế tiếp, không tạo commit riêng. Chuỗi xong thì tóm một dòng vào mục "Chuỗi đã xong" và xoá phần đang chạy. Trang tổng quan cho Linh: https://claude.ai/artifact/YbbT9qSgqp3fkfZdzVkLxx (tài khoản Claude mới, tạo 14/12/2026; trang cũ của tài khoản trước: https://claude.ai/artifact/18SMkb6EUTBHC6xuL3BY53).

## Đang chạy

- `claude/figma-blocks` (đang mở): so từng block với khung Figma của nó ở máy tính và điện thoại; đo đệm, khe của component tới từng pixel; Figma CS-356.

## Chuỗi đã xong

- 30/12/2026: #478 icon của component đúng màu, đúng cỡ như Figma; icon của component nằm bên trong giữ màu và cỡ của nó; hàm `…Variants` đúng cả khi không gọi `cn`; Figma CS-355.
- 30/12/2026: #477 trang docs Figma, ô tìm hiểu tên set trong Figma; tiêu đề đổi theo font tiêu đề.
- 30/12/2026: #476 skill cho trợ lý AI (`npx skills add`), bản Markdown từng nhóm block; Field mỗi lúc một câu lỗi.
- 30/12/2026: #475 cài được vào monorepo, dự án JavaScript, dự án dùng alias `#components/*`; class bề rộng theo tên (`max-w-md`) đúng thang của Tailwind và Figma; trang docs Monorepo, JavaScript; bài thử không còn phụ thuộc tốc độ máy.
- 30/12/2026: #474 bài thử không còn đỏ vì phần đang khép; tránh một lỗi của Chrome trên Linux làm trang đứng hẳn; công cụ chạy cả bộ thử trong điều kiện khó; Video player kéo nhanh thì hình chạy theo.
- 30/12/2026: #473 trang Changelog trên website, RSS, dòng tin ở trang chủ; cột "Trên trang này" ở mọi trang docs; `CHANGELOG.md` không còn ghi chú nội bộ.
- 29/12/2026: #472 mọi loại ô nhập dùng được với React Hook Form, TanStack Form, Formisch, Server Action; form nhập lại thì mọi ô về đầu; bốn trang docs Forms.
- 29/12/2026: #471 đoạn văn, danh sách trong bài viết, mẫu email và component cách nhau đều; liên kết trong phần mô tả có gạch chân.
- 29/12/2026: #470 in ra giấy, lưu PDF không mất nội dung; chạy được dưới chính sách bảo mật chặt (CSP); trang đăng nhập, đăng ký không đè logo lên biểu mẫu ở cửa sổ thấp.
- 28/12/2026: #469 chữ dài, chữ giãn vẫn đọc được đủ ở 196 block; Carousel tự chạy đứng yên khi đang vuốt; chạy đúng với React Compiler.
- 28/12/2026: #468 component chạy được trong test đơn vị của người dùng (Vitest, Jest).
- 28/12/2026: #466 CI chạy test trên WebKit và Firefox ở mỗi PR; sửa lỗi chỉ có ở hai trình duyệt đó.
- 28/12/2026: #467 cài component nhỏ không kéo theo component lớn.
- 27/12/2026: #465 trang chủ mới có component chạy thật; docs trên điện thoại có nút Mục lục và Trên trang này; link trang trước, trang kế; chân trang.
- 27/12/2026: #464 mỗi trang của website có câu giới thiệu riêng khi chia sẻ link; Next 16.5.3, ESLint, Playwright, Prettier bản mới (build nhanh hơn, ít bộ nhớ hơn); hướng dẫn góp mã, mẫu báo lỗi và đề xuất.
- 27/12/2026: #463 khung chat dài chạy êm (nút về cuối không bò, bấm nút không khựng, gõ phím không vẽ lại cả hội thoại), mẫu danh sách ảo; mỗi icon nhập từ đường dẫn riêng, cài được vào create-t3-app và React Router; website nhẹ hơn (mỗi block một route, mã nguồn tải khi mở tab Mã); trang 404 riêng.
- 27/12/2026: #462 mọi component và 460 block chạy đúng ở trang viết từ phải sang trái (tiếng Ả Rập, Do Thái, Ba Tư, Urdu); số, mã, tên giữ đúng thứ tự; tin nhắn đọc theo ngôn ngữ của nó; chữ số theo ngôn ngữ; trang docs Right to left; test soi gương đo và chụp mọi trang docs, block.
- 27/12/2026: #461 làm nốt phần Figma đã vẽ: Page header có ảnh bìa, ô tìm, canh giữa; nút thay tệp của File upload; chú thích biểu đồ cuộn ngang; Navigation menu dạng gạch chân; 23 block (6 kiểu thanh bên, 13 thẻ nổi bật, 4 kiểu thanh đầu ứng dụng), App shell, Dashboard, Settings dùng chung các phần đó; Figma CS-350.
- 26/12/2026: #460 đủ chức năng như shadcn: Drawer nhiều nấc cao và không chặn trang, Toast đi theo một việc đang chạy, Slider dọc, Calendar có số tuần và nội dung riêng trong ô ngày, Code block có tên tệp và dòng thêm, bớt, nổi bật, Attachment có đang tải lên, tải hỏng, mở xem trước; Figma CS-349.
- 26/12/2026: #459 độ bền của component: "hôm nay" theo máy người xem nên lịch không nhấp nháy khi tải trang, hàng nút của tin đi được bằng phím mũi tên, chạy đúng từ Safari 16.4, Chrome 120, Firefox 128, bấm nút bằng bàn phím không mất chỗ đang đứng, dữ liệu trống và trạng thái khoá đúng ở mọi component; Figma CS-348.
- 26/12/2026: #458 docs chép vào là chạy (945 đoạn mã được biên dịch ở mỗi PR, nút "Xem mã" ở mỗi ví dụ), cài bằng một lệnh, bản Markdown và `llms.txt` cho trợ lý AI, đối chiếu lại với shadcn tháng 12/2026, mã registry biên dịch được với TypeScript chặt, README cho người ngoài.
- 26/12/2026: #457 dùng trên điện thoại: chữ trong ô nhập 16 px trên máy cảm ứng, nội dung chờ rê chuột tới được bằng chạm, Date picker `presentation="auto"`, 31 block lấy lại nội dung trên điện thoại, `@healing-icons/react` 1.0.13; Figma CS-347.
- 25/12/2026: #456 rà soát chất lượng cuối: chữ dài không cắt, không bẻ đôi từ; nhãn của Field nối đúng 60 loại ô; hộp thoại không bị bàn phím ảo che; bố cục không nhảy lúc trang nạp xong; phần tử "lazy" từ Server Component; tìm kiếm tới các trang nền tảng; Figma CS-344 đến CS-346.
- 25/12/2026: #455 phần component còn thiếu so với Figma ở khoảng 30 component: nhóm ngày giờ, khung nổi và danh sách, công cụ (Color picker gradient và ảnh, Tree view kéo thả, Video player ảnh xem trước, Resizable lưu bố cục, Message scroller), bản đồ 34 tỉnh, thành, block forgot-password-02; Figma CS-343.
- 24/12/2026: #454 5 block Data table; Table cell editor sửa ngay tại ô theo mẫu Grid của APG; Table, Toast, Bulk action bar, Progress, Meter sửa ở gốc; bộ gõ tiếng Việt, tiếng Nhật trên Safari; Figma CS-340 đến CS-342.
- 24/12/2026: #453 chế độ tương phản cao của Windows cho mọi component, block; class `forced-*` trong tokens; test chụp hai chế độ rồi so; trang docs Accessibility.
- 23/12/2026: #452 chữ, icon, nút đặt trên ảnh và video luôn đủ tương phản, không đổi theo giao diện sáng, tối (Figma CS-339 và code); nhóm token overlay đủ cho mọi việc; test đo điểm ảnh trên ảnh trắng; trang Color trong Figma viết lại theo biến thật.
- 23/12/2026: #451 độ bền component: `ref`, sự kiện, `style` của nơi dùng không làm hỏng component (luật `own-props`); viền focus thấy đủ ở mọi component, block; class không sinh CSS thì CI báo; ô nhập trong ngăn kéo không bị bàn phím ảo che; Combobox không mất giá trị vì Esc; Base UI 1.10; Figma CS-338.
- 23/12/2026: #450 5 block trò chuyện (chat-01 hộp thư, chat-02 khung hỗ trợ, chat-03 trả lời yêu cầu, assistant-01, 02 trợ lý AI); sửa Message scroller, Prompt input, Assistant message, Button, Input group, Bubble; Carousel `startIndex`; Figma CS-337.
- 23/12/2026: #449 chữ có sẵn trong 70 component về một ngôn ngữ mặc định (tiếng Anh), đổi cả ứng dụng ở một nơi bằng `LabelsProvider`; bộ chữ tiếng Việt, tiếng Nhật; trang `/docs/language`; `check:rules` chặn chữ viết thẳng và bộ dịch thiếu chữ.
- 23/12/2026: #448 28 block ứng dụng: Metric card, Activity feed, Filter bar, Dashboard ba kiểu, Promo banner, Form section; Combobox chọn nhiều có nút Áp dụng; hộp tìm trên site gọn hơn; Figma CS-334, CS-335.
- 23/12/2026: #447 cụm Charts: 17 loại biểu đồ mới (gồm bản đồ), mỗi loại một trang; trang /charts 33 mẫu; Figma CS-333.
- 23/12/2026: #446 không trang nào cuộn ngang hay cắt chữ từ 320 đến 1280, ảnh so phủ mọi trang component, CI chạy song song (33 phút xuống dưới 14 phút).
- 22/12/2026: #445 15 component cuối lên Stable, Date picker chọn giờ, chấm sự kiện ở Calendar và Event calendar, đóng góp ý Figma mức thấp (CS-330).
- 22/12/2026: #444 Blocks tách trang theo nhóm, trang Charts, Typeset, Create; sửa lỗi build với Cache Components.
- 22/12/2026: #443 Trace, Questionnaire, 18 mẫu AI Elements.
- 22/12/2026: #442 Chart, Rich text editor, Audio player, File type icon, Payment method icon, bảng màu của Color picker, code đi kèm 46 góp ý Figma.
- 22/12/2026: #437 gộp #338 đến #434 (block còn lại, Calendar, Date picker, Event calendar, Gantt chart và các component lịch).
- 17/12/2026: #337 Block blog-post-04, 05 Aligned.
- 17/12/2026: #336 Block blog-post-02, 03 Aligned.
- 17/12/2026: #335 Block blog-post-01 Aligned.
- 17/12/2026: #334 Block blog-23, blog-24 Aligned.
- 17/12/2026: #333 Block blog-21, blog-22 Aligned.
- 17/12/2026: #332 Block blog-19, blog-20 Aligned.
- 17/12/2026: #331 Block blog-18 Aligned.
- 17/12/2026: #330 Block blog-17 Aligned.
- 17/12/2026: #329 Block blog-16 Aligned.
- 17/12/2026: #328 Block blog-15 Aligned.
- 17/12/2026: #327 Block blog-14 Aligned.
- 17/12/2026: #326 Block blog-13 Aligned.
- 17/12/2026: #325 Block blog-12 Aligned.
- 17/12/2026: #324 Block blog-10, blog-11: trang blog có bài nổi bật lớn.
- 17/12/2026: #323 Block blog-09 Aligned.
- 17/12/2026: #322 Block blog-08 Aligned.
- 17/12/2026: #321 Block blog-07 Aligned.
- 17/12/2026: #320 Block blog-06 Aligned.
- 17/12/2026: #319 Block blog-05 Aligned.
- 17/12/2026: #318 Block blog-04 Aligned.
- 17/12/2026: #317 Block blog-03 Aligned.
- 17/12/2026: #316 Block blog-02 Aligned.
- 17/12/2026: #315 Block pricing-08 Aligned.
- 17/12/2026: #314 Block pricing-07 Aligned.
- 17/12/2026: #313 Block pricing-06 Aligned.
- 17/12/2026: #312 Block pricing-05 Aligned.
- 17/12/2026: #311 Tài liệu Aligned.
- 17/12/2026: #310 Block pricing-04 Aligned.
- 17/12/2026: #309 Block pricing-03 Aligned.
- 17/12/2026: #308 Token: letter-spacing chữ Display theo Figma.
- 17/12/2026: #307 Block pricing-02 Aligned.
- 17/12/2026: #306 Blocks Aligned.
- 17/12/2026: #305 Blocks Aligned.
- 17/12/2026: #304 Blocks Aligned.
- 17/12/2026: #303 Blocks Aligned.
- 17/12/2026: #302 Blocks Aligned.
- 17/12/2026: #301 Blocks Aligned.
- 17/12/2026: #300 Blocks Aligned.
- 17/12/2026: #299 Blocks Aligned.
- 17/12/2026: #298 Blocks: pricing-01 (Pricing section simple-cards-01).
- 17/12/2026: #297 Blocks Aligned.
- 17/12/2026: #296 Blocks Aligned.
- 17/12/2026: #295 Blocks: contact-01, contact-02 (Contact section).
- 17/12/2026: #294 Blocks Aligned.
- 17/12/2026: #293 Blocks Aligned.
- 17/12/2026: #292 Blocks Aligned.
- 17/12/2026: #291 Blocks: faq-01 (FAQ section accordion-01).
- 17/12/2026: #290 Blocks Aligned.
- 17/12/2026: #289 Blocks Aligned.
- 17/12/2026: #288 Choice card Aligned.
- 17/12/2026: #287 Blocks Aligned.
- 17/12/2026: #286 Blocks Aligned.
- 17/12/2026: #285 Blocks Aligned.
- 17/12/2026: #284 Blocks Aligned.
- 17/12/2026: #283 Blocks: settings-01.
- 17/12/2026: #282 Blocks: app-shell-01.
- 17/12/2026: #281 Blocks Aligned.
- 17/12/2026: #280 Blocks Aligned.
- 17/12/2026: #279 Blocks Aligned.
- 17/12/2026: #278 Blocks Aligned.
- 17/12/2026: #277 Blocks: sign-up-01, AuthForm dùng chung.
- 17/12/2026: #276 Blocks Aligned.
- 17/12/2026: #275 Blocks Aligned.
- 17/12/2026: #274 Blocks Aligned.
- 17/12/2026: #273 Color picker popover (Figma Color picker dropdown) Aligned.
- 17/12/2026: #272 List Aligned.
- 17/12/2026: #271 Attachment Aligned.
- 17/12/2026: #270 Page header Aligned.
- 17/12/2026: #269 Dialog Aligned.
- 17/12/2026: #268 App bar: thanh đầu màn hình di động.
- 17/12/2026: #267 Tab bar Aligned.
- 17/12/2026: #266 List Aligned.
- 17/12/2026: #265 Menu, Context menu Aligned.
- 17/12/2026: #264 Alert dialog Aligned.
- 17/12/2026: #263 Video player Aligned.
- 17/12/2026: #262 Drawer Aligned.
- 17/12/2026: #261 Toast Aligned.
- 17/12/2026: #260 Wheel picker Aligned.
- 17/12/2026: #259 Assistant message Aligned.
- 17/12/2026: #258 Prompt input Aligned.
- 17/12/2026: #257 Search bar Aligned.
- 17/12/2026: #256 FAB Aligned.
- 17/12/2026: #255 Social button Aligned.
- 17/12/2026: #254 Nav item dropdown: ghi là ghép Collapsible và SidebarMenuButton.
- 17/12/2026: #253 Sidebar Aligned.
- 17/12/2026: #252 Image upload Aligned.
- 17/12/2026: #251 Step, Step icon, Step connector: ghi là phần con của Steps.
- 17/12/2026: #250 Content label: khối nội dung tĩnh.
- 17/12/2026: #249 Color swatch group: hàng ô màu chọn một.
- 17/12/2026: #248 Time slot Aligned.
- 17/12/2026: #247 Property field Aligned.
- 17/12/2026: #246 Inline field Aligned.
- 17/12/2026: #245 Editable heading Aligned.
- 17/12/2026: #244 Requirement list Aligned.
- 17/12/2026: #243 Message Aligned.
- 17/12/2026: #242 Message Aligned.
- 17/12/2026: #241 Message Aligned.
- 17/12/2026: #240 Message group Aligned.
- 17/12/2026: #239 Reaction picker Aligned.
- 17/12/2026: #238 Bubble lên Stable Aligned.
- 17/12/2026: #237 Bubble: bong bóng tin nhắn.
- 17/12/2026: #236 Avatar Aligned.
- 17/12/2026: #235 Table Aligned.
- 17/12/2026: #234 Toast: thêm Notification (toast.notification, NotificationView).
- 17/12/2026: #233 Skeleton Aligned.
- 17/12/2026: #232 Menu Aligned.
- 17/12/2026: #231 Menu slot lên Stable; menu cao tối đa 320 Aligned.
- 17/12/2026: #230 Menu: thêm MenuHeader (Menu header).
- 17/12/2026: #229 Select menu lên Stable (SelectContent) Aligned.
- 17/12/2026: #228 Slider field lên Stable Aligned.
- 17/12/2026: #227 Slider field Aligned.
- 17/12/2026: #226 Divider lên Stable.
- 17/12/2026: #225 System banner lên Stable Aligned.
- 17/12/2026: #224 Metric trend, Timeline item lên Stable Aligned.
- 17/12/2026: #223 Table cell, Table header cell lên Stable Aligned.
- 17/12/2026: #222 Carousel image lên Stable Aligned.
- 17/12/2026: #221 Color swatch lên Stable Aligned.
- 17/12/2026: #220 Tactile button, Tactile icon button lên Stable Aligned.
- 17/12/2026: #219 .Hint text lên Stable Aligned.
- 17/12/2026: #218 Switch card lên Stable Aligned.
- 17/12/2026: #217 Avatar empty icon lên Stable Aligned.
- 17/12/2026: #216 Avatar status bottom, top lên Stable Aligned.
- 17/12/2026: #215 Compact select lên Stable Aligned.
- 17/12/2026: #214 Inline select lên Stable Aligned.
- 17/12/2026: #213 Tab divider lên Stable.
- 17/12/2026: #212 Tab lên Stable Aligned.
- 17/12/2026: #211 Color input lên Stable Aligned.
- 17/12/2026: #210 Resizable lên Stable Aligned.
- 17/12/2026: #209 Carousel lên Stable Aligned.
- 17/12/2026: #208 Color picker lên Stable Aligned.
- 17/12/2026: #207 Tour lên Stable Aligned.
- 17/12/2026: #206 Tag input Aligned.
- 17/12/2026: #205 Time picker Aligned.
- 17/12/2026: #204 Toolbar Aligned.
- 17/12/2026: #203 Tree view Aligned.
- 17/12/2026: #202 Navigation menu Aligned.
- 17/12/2026: #201 Sidebar Aligned.
- 17/12/2026: #200 File upload Aligned.
- 17/12/2026: #199 Choice card Aligned.
- 17/12/2026: #198 Command menu Aligned.
- 17/12/2026: #197 Menubar Aligned.
- 17/12/2026: #196 Button utility, Help icon Aligned.
- 17/12/2026: #195 Rating Aligned.
- 17/12/2026: #194 Timeline Aligned.
- 17/12/2026: #193 Metric lên Stable Aligned.
- 17/12/2026: #192 Meter lên Stable Aligned.
- 17/12/2026: #191 Code block lên Stable Aligned.
- 17/12/2026: #190 Table lên Stable Aligned.
- 17/12/2026: #189 Steps lên Stable Aligned.
- 17/12/2026: #188 Aspect ratio lên Stable Aligned.
- 17/12/2026: #187 Scroll area lên Stable Aligned.
- 17/12/2026: #186 Description list lên Stable Aligned.
- 17/12/2026: #185 Input OTP lên Stable Aligned.
- 17/12/2026: #184 Number input lên Stable Aligned.
- 17/12/2026: #183 Password input lên Stable Aligned.
- 17/12/2026: #182 Native select lên Stable Aligned.
- 17/12/2026: #181 Chip lên Stable Aligned.
- 17/12/2026: #180 Slider lên Stable Aligned.
- 17/12/2026: #179 Avatar group lên Stable.
- 17/12/2026: #178 Collapsible lên Stable Aligned.
- 17/12/2026: #177 Pagination lên Stable Aligned.
- 17/12/2026: #176 Tag lên Stable Aligned.
- 17/12/2026: #175 Drawer lên Stable Aligned.
- 17/12/2026: #174 Toast lên Stable Aligned.
- 17/12/2026: #173 List lên Stable Aligned.
- 17/12/2026: #172 Breadcrumb lên Stable Aligned.
- 17/12/2026: #171 Combobox lên Stable Aligned.
- 17/12/2026: #170 Context menu lên Stable Aligned.
- 17/12/2026: #169 Alert dialog lên Stable Aligned.
- 17/12/2026: #168 Dialog lên Stable Aligned.
- 17/12/2026: #167 Empty state lên Stable Aligned.
- 17/12/2026: #166 Card lên Stable Aligned.
- 17/12/2026: #165 Accordion lên Stable Aligned.
- 17/12/2026: #164 Button group lên Stable.
- 17/12/2026: #163 Segmented control lên Stable Aligned.
- 17/12/2026: #162 Tabs lên Stable Aligned.
- 17/12/2026: #161 Skeleton lên Stable Aligned.
- 17/12/2026: #160 Alert lên Stable Aligned.
- 17/12/2026: #159 Progress Stable; vòng to bằng khung; Figma CS-118 Aligned.
- 17/12/2026: #158 Toggle group Stable; Figma CS-117 Aligned.
- 17/12/2026: #157 Input group Stable Aligned.
- 17/12/2026: #156 Icon button group Stable; Figma CS-116 Aligned.
- 17/12/2026: #155 Field Stable Aligned.
- 17/12/2026: #154 Input Stable Aligned.
- 17/12/2026: #153 Label Stable Aligned.
- 17/12/2026: #152 Separator Stable Aligned.
- 17/12/2026: #151 Icon button Stable; Figma CS-115 Aligned.
- 17/12/2026: #150 Spinner Stable; dot-circle vẽ lại theo Figma.
- 17/12/2026: #149 Color picker: định dạng HEX, RGB, HSL; variant minimal.
- 17/12/2026: #148 Tag input: layout multi-line.
- 17/12/2026: #147 Tour: spotlight, sửa neo theo bước.
- 17/12/2026: #146 Carousel: dọc và tự chạy.
- 17/12/2026: #145 Tactile button Aligned, Figma CS-114.
- 17/12/2026: #144 Color picker Aligned, Figma CS-113.
- 17/12/2026: #143 Time picker Aligned, Figma CS-112.
- 17/12/2026: #142 Carousel Aligned, Figma CS-111.
- 17/12/2026: #141 Tour Aligned, Figma CS-110.
- 17/12/2026: #140 Resizable Aligned, Figma CS-109.
- 17/12/2026: #139 Tag input Aligned, Figma CS-108.
- 17/12/2026: #138 Rating scale Aligned, Figma CS-107.
- 17/12/2026: #137 Tree view Aligned, Figma CS-106.
- 17/12/2026: #136 Timeline Aligned, Figma CS-105.
- 17/12/2026: #135 Metric Aligned, Figma CS-104.
- 17/12/2026: #134 Rating Aligned, Figma CS-103.
- 17/12/2026: #133 Hover card Aligned.
- 17/12/2026: #132 Menubar Aligned, Figma CS-102.
- 17/12/2026: #131 Toolbar Aligned, Figma CS-101.
- 17/12/2026: #130 Meter Aligned, Figma CS-100.
- 17/12/2026: #129 Sidebar Aligned, Figma CS-099.
- 17/12/2026: #128 Navigation menu Aligned, Figma CS-098.
- 17/12/2026: #127 Help icon Aligned, Figma CS-097.
- 17/12/2026: #126 Chip variants Aligned, Figma CS-096.
- 17/12/2026: #125 Alert banner Aligned, Figma CS-095.
- 17/12/2026: #124 Select inline, compact Aligned, Figma CS-094.
- 17/12/2026: #123 Button utility Aligned, Figma CS-093.
- 17/12/2026: #122 Choice card Aligned, Figma CS-092.
- 17/12/2026: #121 File upload Aligned, Figma CS-091.
- 17/12/2026: #120 Password input Aligned, Figma CS-090.
- 17/12/2026: #119 Chip Aligned, Figma CS-089.
- 17/12/2026: #118 Command menu Aligned, Figma CS-088.
- 17/12/2026: #117 Table Aligned, Figma CS-087.
- 17/12/2026: #116 Steps Aligned, Figma CS-086.
- 17/12/2026: #115 Code block Aligned, Figma CS-085.
- 17/12/2026: #114 Native select Aligned.
- 17/12/2026: #113 Input OTP Aligned, Figma CS-084.
- 17/12/2026: #112 Scroll area Aligned, Figma CS-083.
- 17/12/2026: #111 Number input Aligned, Figma CS-082.
- 17/12/2026: #110 Aspect ratio Aligned, Figma CS-081.
- 17/12/2026: #109 Description list Aligned, Figma CS-080.
- 17/12/2026: #108 Avatar group Aligned, Figma CS-079.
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
- 18/12/2026: chuỗi #97 đến #206 đã merge (component Aligned rồi Stable, blocks đầu tiên); mục "Đang chạy" cũ (#97 đến #120) bỏ vì đã xong.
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
