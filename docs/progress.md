# Tiến độ chuỗi PR

Chỉ ghi chuỗi PR đang chạy (PR nào đã merge, PR nào đang mở, bước kế tiếp). Mỗi lần merge sửa file này trong commit đã có của nhánh kế tiếp, không tạo commit riêng. Chuỗi xong thì tóm một dòng vào mục "Chuỗi đã xong" và xoá phần đang chạy. Trang tổng quan cho Linh: https://claude.ai/artifact/18SMkb6EUTBHC6xuL3BY53 (Claude cập nhật sau mỗi mốc).

## Đang chạy

- Nhánh `claude/label-spinner`: Label và Spinner (A11 bước 4 đến 7, Linh duyệt hai trang so sánh 13/12/2026), Button và Icon button dùng Spinner inline. Ảnh so mục loading của Button, Icon button đổi có chủ đích (thêm rãnh): lấy ảnh CI, cho Linh xem rồi merge. Figma CS-044 xong (FB-55 sửa, FB-56 không cần sửa). Kế tiếp: Separator bước 1 đến 3.
- Nhánh `claude/shadows-blur-test`: test blur trang Shadows bằng giá trị tính được (4 ô sm, md, lg, xl đúng token).
- Theo dõi ảnh so sau bản sửa blur: lần 1 #39 sạch (140 ảnh đạt). Đủ 3 lần sạch thì ghi luật "ảnh so đỏ thì tìm nguyên nhân, không chạy lại" vào CLAUDE.md A8, cùng commit thêm A6 đối chiếu `docs/progress.md` với PR đang mở thật.

## Chuỗi đã xong

- 13/12/2026: #39 tách check:rules thành module có bài thử, lệnh gộp xung đột, progress.md.

- 13/12/2026: đã merge #30, #32, #36 (3a, kèm 2 commit sửa blur của #35 mang sớm vì lỗi blur làm đỏ #30 và #32); đợt Figma CS-042 xong (link Code: sang /docs/components, FB-53, FB-54; quét ok), #37 (3b search); #38 gộp 3c và trang Button (merge 13/12/2026, một lượt ảnh gốc: 122 ảnh component hẹp lại vì cột mục lục, 12 ảnh trang token khác ở sidebar). #33 bản chụp từ khoá Figma (đối chiếu 124/124 set khớp). #35 (trang duyệt có mục hiệu ứng, check:rules kiểm file mô tả trang duyệt) merge cuối cùng: chuỗi xong 19:55. Vercel hết lượt deploy ở commit #33 (chỉ đổi script và tài liệu, site vẫn chạy bản #38).
