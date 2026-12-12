# Họ Dot: phương án gộp hay tách (trước F5)

Đọc ngày 12/12/2026. **Stable 12/12/2026** (Linh duyệt theo đề xuất; trang duyệt Figma và code khớp). **Đã chọn phương án A** (Linh duyệt 12/12/2026): `registry/healing/ui/dot.tsx`, Badge và Badge group dùng chung. Figma có hai component chấm, vai trò khác nhau:

| | `.Dot` (base) [1046:12310](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1046-12310) | `Dot` (công khai) [17189:48207](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17189-48207) |
|---|---|---|
| Vai trò | Chấm trạng thái nằm trong component khác, không kéo trực tiếp | Chấm đứng riêng cạnh chữ, hoặc chấm báo trên icon |
| Dùng ở | Badge (216), Tag (36), Select (72), Calendar (130), Nav item (56), Button group (16), Activity feed, Command menu, Badge group (60) | Icon button (576, chấm báo có viền), Tab bar item (24), Nav button (14) |
| Trục | `size` sm · md · lg, `style` solid · outline · highlighted | `size` sm · md · lg, `color` 12 màu, `showRing` |
| Kích thước | Khung 8, 10, 12; chấm 6, 8, 10 | Chấm 6, 8, 10 (không khung) |
| Màu | Mặc định `fg-success-secondary`; cha đổi màu | `utility-{c}-500` theo `color` |
| Thêm | outline: chấm rỗng viền `border-secondary`; highlighted: quầng `bg-success-secondary` 3, 4, 5 px | `showRing`: viền tách 2 px `bg-primary` |

Chấm (6, 8, 10 px) giống nhau; khác ở khung 1 px mỗi bên, cách tô màu, và hai kiểu thêm (outline, highlighted và ring).

## Phương án

**A (khuyến nghị): một `Dot` trong code, Figma giữ hai component.**

```tsx
<Dot color="success" />                         // chấm 6 px
<Dot size="md" color="error" ring />            // chấm báo trên icon (showRing)
<Dot variant="outline" />                       // chấm rỗng (.Dot style=outline)
<Dot variant="highlighted" color="success" />   // có quầng
```

- `size` sm · md · lg = chấm 6, 8, 10 (như Dot công khai). `color` 12 màu, mặc định `gray` (Dot công khai). `variant` solid · outline · highlighted (`.Dot` style; đổi tên vì `style` trùng thuộc tính React). `ring` (= `showRing`).
- Khung 1 px của `.Dot` là chuyện bố cục của component cha: cha đặt chấm trong khung 8, 10, 12 (Badge đang làm vậy). Dev chỉ thấy một API.
- Figma: không đổi cấu trúc (2.000+ instance của `.Dot`, 600+ của Dot). Chỉ thêm dòng `Code:` vào hai description, nói cả hai cùng ra `Dot` trong code và cách đổi tên trục.
- Đánh đổi: tên trục lệch Figma ở `.Dot` (`style` → `variant`), ghi ở trang docs.

**B: hai component trong code** (`Dot` và `StatusDot`). Khớp Figma 1:1 nhưng dev phải chọn giữa hai thứ gần giống nhau; không khuyến nghị.

**C: gộp trong Figma thành một set.** Sạch nhất về lâu dài nhưng phải thay hơn 2.600 instance trong 15 họ; rủi ro cao, không đáng lúc này.

## Câu hỏi phụ

- Quầng `highlighted` luôn màu success (`bg-success-secondary`), kể cả khi chấm đổi màu. Code đề xuất quầng theo màu chấm (`utility-{c}-100`) để dùng được cho mọi màu; Figma giữ nguyên (chỉ có một kiểu dùng: trạng thái online).
