# Direction provider: bảng ánh xạ

Claude tự duyệt theo A13 (21/12/2026). Không có hình Figma (bảng mapping: hành vi). Nguồn: shadcn Direction (bản Base UI), Base UI DirectionProvider.

| shadcn | Figma | Code | Ghi chú |
|---|---|---|---|
| `DirectionProvider dir` | (không có) | `DirectionProvider direction` (nhận cả `dir`) | Mặc định ltr |
| `useDirection` | (không có) | `useDirection` | Lấy từ Base UI |
| file `direction.tsx` | | `registry/healing/ui/direction.tsx` | Cài: `npx shadcn add @healing/direction` |

## Trang viết từ phải sang trái (27/12/2026, Claude tự duyệt theo A13)

- Trang hướng dẫn cho người dùng: `/docs/rtl`. Quy tắc viết mã: `docs/ui-rules.md` mục B16. Luật tự kiểm: `scripts/lib/check/direction.ts`.
- Provider không vẽ thẻ nào: bố cục theo `dir` của HTML, hành vi (phím, kéo, khung nổi) theo provider. shadcn cũng tách như vậy.
- Khác shadcn: mã nguồn viết sẵn theo chiều đọc, không cần lệnh cài chuyển class. Lý do: website, block, bản chép và người cài chạy cùng một mã, và dự án để `"rtl": false` (mặc định của `shadcn init`) vẫn đúng. Bật `"rtl": true` cũng không đổi hình: đã chuyển cả thư viện bằng mã của shadcn rồi so từng điểm ảnh mọi trang docs và block.
- Khác shadcn: khung nổi tự mang `dir` của provider gần nhất (`usePortalDir`), nơi dùng không phải truyền `dir` cho từng Content. `useDirection` của Base UI không phân biệt được "không có provider" với "provider ltr", nên provider của mình nhớ thêm là chiều chữ đã được đặt hay chưa (`DirectionIsSet` trong `lib/rtl`): vùng ltr trong trang rtl thì menu mở ra là ltr, không có provider thì theo trang.
- Variant `rtl:` có trong tokens thay bản của Tailwind: bản gốc khớp cả phần tử nằm trong vùng `dir="ltr"` lồng bên trong. Bản này theo `dir` gần nhất, đúng tới ba lớp lồng nhau.
- Chưa làm: lưới lịch Ba Tư, lịch Hồi giáo; bộ chữ tiếng Ả Rập, Do Thái (cần người biết tiếng soát).
