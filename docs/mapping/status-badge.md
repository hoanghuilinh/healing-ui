# Status badge: bảng ánh xạ prop (F5 bước 1, 2)

Đọc set [Status badge 18532:4451](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18532-4451) ngày 12/12/2026: 18 biến thể, 10 instance (đều trên trang, chưa component nào dùng). Mặc định `size=sm, status=to-do`. Icon tiến độ là set con [.Status badge icon 18532:4360](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18532-4360) (`size` xs · sm, `progress` 0 · 25 · 50 · 100).

**Stable 12/12/2026** (Linh duyệt theo đề xuất; trang duyệt Figma và code khớp). Trước đó: Aligned (code `registry/healing/ui/status-badge.tsx`, 12/12/2026; bảng đã duyệt; FB-32 đã sửa CS-025). `children` thay chữ (dịch); FB-33 đóng: Figma không thêm text property. Quét instance lồng: icon tiến độ đúng `progress` theo `status`, màu Ring, Progress đúng họ màu của trạng thái.

## API đề xuất

```tsx
<StatusBadge status="in-progress" />
<StatusBadge status="done" size="md" />
<StatusBadge status="blocked">Bị chặn</StatusBadge>   // chữ khác (dịch), nếu Linh duyệt FB-33
```

| Figma | Kiểu | Code | Ghi chú |
|---|---|---|---|
| `status` to-do · in-progress · in-review · done · blocked · cancelled | VARIANT | `status?: …` 6 giá trị | Mặc định `to-do` |
| `size` sm · md · lg | VARIANT | `size?: "sm" \| "md" \| "lg"` | Cao 20, 24, 28. Mặc định `sm` |
| (không có text property) | | `children?: ReactNode` | Mặc định tên trạng thái tiếng Anh như Figma ("To do", "In progress", "In review", "Done", "Blocked", "Cancelled"); `children` thay chữ khi cần dịch. Xem FB-33 |

## Màu theo trạng thái

Theo Badge soft: nền `utility-{c}-100`, chữ 700, icon 500.

| status | Họ màu | Icon | Chữ |
|---|---|---|---|
| to-do | neutral | vòng rỗng (progress 0) | `utility-neutral-700` |
| in-progress | blue | vòng + cung 25% | `utility-blue-700` |
| in-review | yellow (warning) | vòng + cung 50% | `utility-yellow-700` |
| done | green (success) | vòng + tròn đặc (100) | `utility-green-700` |
| blocked | red (error) | icon `ban` (bộ [HL] Icons) | `utility-red-700` |
| cancelled | neutral | icon `circle-xmark` | `utility-neutral-600` (nhạt hơn, cố ý: việc đã huỷ) |

## Kích thước (biến đã gắn)

| | sm | md | lg |
|---|---|---|---|
| Cao | 20 | 24 | 28 |
| Padding trái, phải | `spacing-xs`, `spacing-md` (4, 8) | như sm | `spacing-sm`, `spacing-lg` (6, 10) |
| Padding trên, dưới | `spacing-xxs` (2) | `spacing-xxs` | `spacing-xs` (4) |
| Gap icon và chữ | `spacing-xs` | `spacing-xs` | `spacing-sm` |
| Icon | `icon-size-xs` (12) | `icon-size-sm` (16) | `icon-size-sm` (16) |
| Chữ | Text xs/Medium | Text sm/Medium | Text sm/Medium |
| Bo góc | `radius-full` | | |

md và lg cùng icon, cùng cỡ chữ; chỉ khác padding (như Badge md, lg).

## Icon tiến độ

Figma vẽ bằng hai ellipse trong `.Status badge icon`, không lấy từ bộ icon:

- `Ring`: vòng tròn (xs: 12 px, độ dày 1,5; sm: 14 px trong khung 16, độ dày 1,5).
- `Progress`: hình quạt ở giữa (xs 6 px, sm 8 px), bắt đầu từ 12 giờ, chiều kim đồng hồ: 0, 25, 50, 100%.

Code dựng lại đúng hình này bằng CSS (`border` cho vòng, `conic-gradient` cho quạt), giống cách `Dot` dựng chấm. Đây là hình dữ liệu (mức tiến độ) chứ không phải icon, nên không vi phạm quy tắc chỉ dùng [HL] Icons. Hai trạng thái blocked, cancelled dùng `BanIcon`, `CircleXmarkIcon` từ `@healing-icons/react`.

## A11y (spec trong description)

- Chữ là tên trạng thái; icon `aria-hidden`. Không dựa vào màu hay hình cung.
- Trong bảng: chữ trạng thái nằm trong ô để trình đọc màn hình đọc được (component chỉ là `<span>`, không cần role).

## Góp ý Figma (FIGMA_FEEDBACK)

- **FB-32 (thấp, đã sửa CS-025):** icon `ban`, `circle-xmark` ở trạng thái blocked, cancelled chỉ gắn biến cho chiều cao (`icon-size-*`), chiều rộng không gắn. Dev Mode đọc thiếu token. Đề xuất gắn `width` cùng biến; không đổi hình.
- **FB-33 (trung bình, đóng 12/12/2026):** Thử trên set tạm: TEXT property trong set biến thể có một giá trị mặc định chung, gắn vào lớp chữ thì cả 18 biến thể hiện cùng chữ ("To do"), đổi `status` không còn đổi chữ. Nên **không thêm**; trong Figma đổi chữ bằng cách sửa thẳng lớp chữ của instance (ghi đè vẫn giữ khi đổi size). Code có `children`. Đề xuất ban đầu: không có text property, tên trạng thái cố định tiếng Anh. Sản phẩm tiếng Việt không đổi được chữ trong Figma. Đề xuất: thêm TEXT property `label` (mặc định giữ tên hiện tại) cho cả 18 biến thể; code tương ứng là `children`. Đổi cấu trúc set nhưng chỉ 10 instance, không đổi hình.
