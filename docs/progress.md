# Tiến độ chuỗi PR

Chỉ ghi chuỗi PR đang chạy (PR nào đã merge, PR nào đang mở, bước kế tiếp). Mỗi lần merge sửa file này trong commit đã có của nhánh kế tiếp, không tạo commit riêng. Chuỗi xong thì tóm một dòng vào mục "Chuỗi đã xong" và xoá phần đang chạy. Trang tổng quan cho Linh: https://claude.ai/artifact/18SMkb6EUTBHC6xuL3BY53 (Claude cập nhật sau mỗi mốc).

## Đang chạy

- Nhánh `claude/check-rules-split`: tách `scripts/check-rules.ts` thành module trong `scripts/lib/check/`, bài thử `pnpm check:rules:selftest`, lệnh gộp xung đột `pnpm git:resolve-handoff`, `git:resolve-union`, danh sách quyền `.claude/settings.json`. Lượt CI đầu tính là lần 1 trong 3 lần CI theo dõi ảnh so sau bản sửa blur.
- Label (A11 bước 1 đến 3): trang duyệt "Label: so sánh shadcn, Figma và code" gửi Linh 13/12/2026, chờ kết quả rồi mới code.

## Chuỗi đã xong

- 13/12/2026: đã merge #30, #32, #36 (3a, kèm 2 commit sửa blur của #35 mang sớm vì lỗi blur làm đỏ #30 và #32); đợt Figma CS-042 xong (link Code: sang /docs/components, FB-53, FB-54; quét ok), #37 (3b search); #38 gộp 3c và trang Button (merge 13/12/2026, một lượt ảnh gốc: 122 ảnh component hẹp lại vì cột mục lục, 12 ảnh trang token khác ở sidebar). #33 bản chụp từ khoá Figma (đối chiếu 124/124 set khớp). #35 (trang duyệt có mục hiệu ứng, check:rules kiểm file mô tả trang duyệt) merge cuối cùng: chuỗi xong 19:55. Vercel hết lượt deploy ở commit #33 (chỉ đổi script và tài liệu, site vẫn chạy bản #38).
