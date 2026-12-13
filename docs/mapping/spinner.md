# Spinner: bảng ánh xạ prop (A11 bước 1 đến 3)

Đọc set [Spinner 1192:610](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1192-610) (đổi tên từ Loading indicator, CS-031) ngày 13/12/2026: 3 kiểu × 4 cỡ × có, không nhãn. Thêm [Button loading icon 8993:429278](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=8993-429278) (vòng trong nút).

**Trạng thái: Aligned** (Linh duyệt trang so sánh 13/12/2026; code `registry/healing/ui/spinner.tsx`, docs `/docs/components/spinner`, test `tests/spinner.spec.ts`).

## API

```tsx
<Spinner />                                   // line-simple sm, tên "Loading"
<Spinner variant="dot-circle" size="lg">Đang tải danh sách</Spinner>
<Spinner size="inline" aria-label="Saving" /> // cao 1em, theo màu chữ
<SpinnerGraphic size="inline" />              // chỉ hình (Button loading dùng)
```

| Figma | Kiểu | Code | Ghi chú |
|---|---|---|---|
| `Type` Line simple · Line spinner · Dot circle | VARIANT | `variant?:` `line-simple` (mặc định) · `line-spinner` · `dot-circle` | |
| `Size` sm · md · lg · xl | VARIANT | `size?:` sm (mặc định) · md · lg · xl · **inline** | inline thêm cho Button và chữ: cao 1em, nét theo màu chữ, rãnh mờ 30% (hình của Button loading icon) |
| `Supporting text` + text | BOOLEAN + TEXT | `children` | Có children thì hiện nhãn dưới vòng; tên đọc lấy từ nhãn (`aria-labelledby`). Size inline bỏ qua nhãn |
| (không có) | | `aria-label` mặc định `"Loading"` | role="status" cần tên khi không có nhãn |

## Giải phẫu

| Size | Khung | Nét | Gap nhãn | Chữ nhãn |
|---|---|---|---|---|
| sm | 32 | 4 | spacing-2xl (16) | Text sm Medium |
| md | 48 | 6 | spacing-2xl | Text sm Medium |
| lg | 56 | 6 | spacing-2xl | Text lg Medium |
| xl | 64 | 8 | spacing-3xl (20) | Text lg Medium |
| inline | 1em (Figma 20 và 24 trong nút) | 2 | | |

- Bán kính = (khung - nét) / 2, nét căn giữa như Figma. Figma xl tràn khung 1 px; code vừa khít.
- line-simple: rãnh `bg-tertiary` + cung 25% `fg-brand-primary`. line-spinner: cung 60%, **không rãnh** (Figma có rãnh `bg-primary` trùng nền, CS-044 ẩn). dot-circle: vòng đủ, mặt nạ conic từ trong suốt tới đặc ở 92%.
- Nhãn: tối đa 320 px, `text-secondary`, căn giữa.
- Quay 1 s một vòng; `prefers-reduced-motion` quay chậm 3 s (vẫn cho thấy đang tải, không dừng hẳn).

## Khác shadcn

shadcn Spinner là icon `Loader2Icon` của Lucide với `animate-spin`. Healing vẽ lại hình Figma (rãnh, cung), có cỡ cố định và nhãn; tên đọc mặc định giống shadcn ("Loading").
