# Tiến độ chuỗi PR

Chỉ ghi chuỗi PR đang chạy (PR nào đã merge, PR nào đang mở, bước kế tiếp). Mỗi lần merge sửa file này trong commit đã có của nhánh kế tiếp, không tạo commit riêng. Chuỗi xong thì tóm một dòng vào mục "Chuỗi đã xong" và xoá phần đang chạy. Trang tổng quan cho Linh: https://claude.ai/artifact/18SMkb6EUTBHC6xuL3BY53 (Claude cập nhật sau mỗi mốc).

## Đang chạy

- Nhánh `claude/a6-a8-spinner`: luật A6 (đối chiếu file này với PR đang mở), A8 (ảnh so đỏ thì tìm nguyên nhân); mục Có nhãn trang Spinner canh đáy (ảnh so đổi có chủ đích). Figma CS-045 xong: dòng `Code:` của .Label, Spinner trỏ trang docs (figma-doc-links.json 10 link).
- Separator (A11 bước 1 đến 3): trang so sánh gửi Linh 13/12/2026, chờ duyệt rồi mới code.

## Chuỗi đã xong

- 13/12/2026: #40 test blur trang Shadows; #41 Label và Spinner, Button, Icon button dùng Spinner (28 ảnh gốc mới từ CI, Linh xem rồi duyệt); Figma CS-044 (FB-55 sửa, FB-56 không cần). Theo dõi ảnh so sau bản sửa blur: đủ 3 lần sạch (#39, #40, #41), luật ghi vào CLAUDE.md A8.

- 13/12/2026: #39 tách check:rules thành module có bài thử, lệnh gộp xung đột, progress.md.

- 13/12/2026: đã merge #30, #32, #36 (3a, kèm 2 commit sửa blur của #35 mang sớm vì lỗi blur làm đỏ #30 và #32); đợt Figma CS-042 xong (link Code: sang /docs/components, FB-53, FB-54; quét ok), #37 (3b search); #38 gộp 3c và trang Button (merge 13/12/2026, một lượt ảnh gốc: 122 ảnh component hẹp lại vì cột mục lục, 12 ảnh trang token khác ở sidebar). #33 bản chụp từ khoá Figma (đối chiếu 124/124 set khớp). #35 (trang duyệt có mục hiệu ứng, check:rules kiểm file mô tả trang duyệt) merge cuối cùng: chuỗi xong 19:55. Vercel hết lượt deploy ở commit #33 (chỉ đổi script và tài liệu, site vẫn chạy bản #38).
