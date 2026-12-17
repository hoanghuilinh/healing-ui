# Alert dialog: ánh xạ Figma, shadcn và code

Đọc [Alert dialog 13966:13808](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13966-13808) (`type` information · error · warning · success · icon-neutral, `alignment` horizontal · vertical; `showActions`; text `title`, `description`), shadcn Alert Dialog bản Base UI và Base UI AlertDialog ngày 16/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- Rộng 440 trong khung kính (DialogContent md 448).
- Nội dung: padding 20, icon cách chữ 16. horizontal: hàng ngang, icon bên trái; vertical: cột căn giữa, chữ căn giữa.
- Icon: Featured icon md (40) soft theo type (error đỏ, warning vàng, success xanh lá, information brand); icon-neutral là modern gray.
- Tiêu đề Text md Semibold, mô tả Text sm text-tertiary, cách 2 (như Dialog header).
- Chân: Dialog footer không đường kẻ, padding 16 / 20, nút cách 12. horizontal: type basic, nút ôm chữ canh phải (Cancel, rồi nút chính); vertical: type stretch, nút rộng hết, nút chính trên.
- error: nút chính Button tone=danger. Không có nút X.
- A11y Figma: role alertdialog, focus vào nút an toàn với thao tác nguy hiểm.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Alert dialog | `AlertDialog` (Root), `AlertDialogTrigger` | `AlertDialog`, `AlertDialogTrigger` | Base UI AlertDialog: bấm ngoài không đóng. |
| alignment | `AlertDialogContent size` default · sm | `AlertDialogContent alignment` horizontal · vertical | Figma chia theo cách xếp; size giữ như Dialog (mặc định md). |
| type | `AlertDialogMedia` (tự đặt icon) | `AlertDialogHeader type`, `icon` | Featured icon có sẵn màu và icon. |
| title, description | `AlertDialogTitle`, `AlertDialogDescription` | Giống | Dùng chung style Dialog. |
| showActions | `AlertDialogFooter` | `AlertDialogFooter` | Có hay không phần tử. |
| Button tone=danger | `AlertDialogAction variant="destructive"` | `AlertDialogAction tone="danger"` | Prop của Button Healing. |
| Cancel | `AlertDialogCancel` | `AlertDialogCancel` | Button secondary, đặt trước để nhận focus. |

## Khác (có lý do)

- Nội dung và chân dùng chung `DialogContent`, `DialogFooter`: một chỗ sửa khung kính, cỡ.
- Dưới 768 px chân luôn xếp dọc rộng hết như Dialog (Figma không có biến thể mobile riêng cho Alert dialog).

## Lên Stable (17/12/2026)

Trang so Figma và code (4 type × horizontal, vertical): https://claude.ai/artifact/H9nctRDbJa2Pn3WAV25c42. Đã sửa: icon mặc định là icon đặc như Figma (circle-warning-fill cho error, trước là tam giác nét; triangle-warning-fill, circle-check-fill, circle-info-fill). Lệch còn lại: khử răng cưa chữ. icon-neutral truyền icon riêng (Figma placeholder). Claude tự duyệt theo A13.
