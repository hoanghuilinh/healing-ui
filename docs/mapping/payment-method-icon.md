# Payment method icon: bảng ánh xạ

Claude tự duyệt theo A13 (22/12/2026; Linh giao Claude cân nhắc và chọn). Nguồn: Figma Payment method icon 1142:83268. shadcn không có.

| Figma | Code | Ghi chú |
|---|---|---|
| paymentMethod card, card-dark | `method` | Hình thẻ trung tính |
| 56 giá trị logo hãng | `children` | Không phát hành logo: nhãn hiệu của các hãng, dự án tự lấy bản được phép dùng |
| size sm 34 × 24, md 46 × 32 | `size` | Bo 4, viền trong border-secondary, nền trắng cả sáng và tối |

Dùng trong block settings-01, inline-cta-06 (thay tệp payment-logos.ts chèn SVG bằng dangerouslySetInnerHTML).

## Lên Stable (22/12/2026)

So ảnh 2 cỡ: khớp khung. Hình trung tính thay logo hãng.
