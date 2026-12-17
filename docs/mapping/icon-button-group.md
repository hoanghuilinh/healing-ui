# Icon button group: bảng ánh xạ prop (F5 bước 1, 2)

Đọc set [Icon button group 18970:439](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18970-439) ngày 12/12/2026: 10 biến thể (5 hierarchy × 2 orientation), 2 instance trong file (glass, horizontal). Mặc định `hierarchy=secondary, orientation=horizontal`.

**Trạng thái: Aligned** (Linh duyệt bảng 12/12/2026; code `registry/healing/ui/icon-button-group.tsx`, docs `/docs/icon-button-group`, test `tests/icon-button-group.spec.ts`).

## API đề xuất

```tsx
<IconButtonGroup aria-label="Page actions" hierarchy="secondary">
  <IconButtonGroupItem icon={<MagnifierIcon />} accessibleLabel="Search" />
  <IconButtonGroupItem icon={<PlusIcon />} accessibleLabel="Add" />
  <IconButtonGroupItem icon={<DotsIcon />} accessibleLabel="More" />
</IconButtonGroup>
```

| Figma | Kiểu | Code | Ghi chú |
|---|---|---|---|
| `hierarchy` secondary · elevated · glass · overlay · overlay-light | VARIANT | `hierarchy?:` 5 giá trị, mặc định `secondary` | Nền, viền, bóng của viên lấy token Icon button cùng hierarchy |
| `orientation` horizontal · vertical | VARIANT | `orientation?:` mặc định `horizontal` | vertical: cột nút nổi cạnh bản đồ, camera; `data-orientation` (ARIA không cho `aria-orientation` trên role group) |
| slot `items` (1 đến 3 Icon button lg) | SLOT | children: `IconButtonGroupItem` | Mục là Icon button size lg (44, target-touch) đã bỏ nền, viền, bóng; nhận `hierarchy` từ nhóm qua context (không truyền lại). Tối đa 3 mục: chỉ ghi trong docs, không chặn bằng code |
| (không có) | | `aria-label` (bắt buộc) | role="group" cần tên ("Page actions"); TypeScript bắt buộc như `accessibleLabel` |
| (không có) | | `IconButtonGroupItem` nhận `icon`, `accessibleLabel`, `dot`, `count`, `onClick`, `disabled` như Icon button | Không có `size`, `hierarchy`, `tone`: nhóm quyết định |

## Giải phẫu (đọc từ Figma)

| hierarchy | Nền viên | Viền viên (1 px trong) | Bóng | Icon mục |
|---|---|---|---|---|
| secondary | `bg-primary` | `border-primary` | `shadow-xs-skeuomorphic` | `fg-quaternary` |
| elevated | `bg-primary` | `border-secondary` | `shadow-md` | `fg-quaternary` |
| glass | `alpha-white-80` + gradient | gradient (border-image) | `backdrop-blur-lg-shadow-lg` | `fg-secondary` |
| overlay | `bg-overlay-control` + gradient | gradient | `Overlay/backdrop-blur` | `fg-white` |
| overlay-light | `bg-overlay-control-light` + gradient | gradient | `Overlay/backdrop-blur` | `fg-black` |

- Viên: `radius-full`, không đổi theo mode ultra-rounded; mục nối liền, gap 0; ngang 132 × 44, dọc 44 × 132 (3 mục). secondary, elevated bật Clip content.
- Mục: Icon button lg, padding 12, icon 20; nền, viền, bóng bỏ (override). Code dùng lại `IconButton` với lớp `BARE` (nền trong suốt, không viền, không bóng, không blur), giữ màu icon theo hierarchy.
- Viên không Clip (khác Figma) để vòng focus của mục không bị cắt; mục đầu, cuối bo theo viên nên nền hover vẫn nằm trong viên. Viền viên vẽ trên mục (`before:z-10`).

## Quyết định (Linh duyệt 12/12/2026)

- **Hover, active của mục:** Figma chỉ có state default cho nhóm; mục bỏ nền nên không thấy hover. Chốt: mục hover tô nền hover của hierarchy trong viên (secondary, elevated: `bg-primary-hover`; glass: `alpha-white-90`; overlay: `bg-overlay-control-hover`; overlay-light: `bg-overlay-control-light-hover`), bo theo viên ở mục đầu, cuối, vuông ở giữa; focus ring vẽ trên từng mục (description A11y).
- **FB-40 (đã sửa CS-030):** overlay, overlay-light: mục con còn viền gradient của Icon button; đã bỏ stroke của 12 mục ở 4 biến thể.
- **Tooltip:** như Icon button, thêm khi có Tooltip (đợt 4).

## A11y

- `<div role="group" aria-label>`; hướng ghi ở `data-orientation` (không dùng `aria-orientation`: không hợp lệ với role group).
- Mỗi mục là `<button aria-label={accessibleLabel}>`; Tab đi qua từng mục theo thứ tự hiển thị (không gộp thành roving tabindex vì đây không phải toolbar có phím mũi tên; nếu cần thanh công cụ thật thì dùng Toolbar sau).
- glass, overlay: khi người dùng bật Giảm trong suốt (`prefers-reduced-transparency`), docs khuyên dùng secondary.

## Lên Stable (17/12/2026)

Trang so Figma và code 2 hàng (ngang, dọc; 5 hierarchy): https://claude.ai/artifact/Ppon3UdmafGGDDqERAzK9V. Lần chụp đầu: viên glass, overlay, overlay-light trong Figma còn lớp sáng gradient (trắng 30%, 20% xuống 0 ở 45%) và viền trắng gradient cũ, kiểu đã bỏ ở Icon button từ CS-018 (FB-23). Figma CS-116 đổi 6 biến thể sang fill, viền như Icon button cùng hierarchy (glass: alpha-white-80, viền border-image; overlay: bg-overlay-control, viền Gradient/overlay-border), thêm dòng Code. Sau đó khớp; code không đổi. Blur nền xem ở mục On media. Claude tự duyệt theo A13.
