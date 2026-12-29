# Carousel: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: Figma Carousel 17010:24574, Carousel image 1253:237 (set cũ, ở trang Archive từ 26/12/2026), .Carousel arrow 1253:164, Pagination dot group 1111:38, Pagination dot indicator 1111:1; shadcn Carousel (Embla); W3C APG Carousel.

| shadcn | Figma | Code | Ghi chú |
|---|---|---|---|
| `Carousel` `opts`, `orientation`, `setApi`, `plugins` | size md · lg | `Carousel` `size`, `loop`, `labels`, `onSelect`, `setApi` | Không thêm Embla (A3): cuộn bằng CSS scroll-snap. `orientation`, `autoPlay`, `startIndex`: xem bảng Bổ sung |
| `CarouselContent` | Viewport 640×400, radius-xl, bg-tertiary | Giống | Ẩn thanh cuộn; vuốt và bàn di có sẵn |
| `CarouselItem` | slot content | Giống, `basis-*` cho nhiều slide | Tên "2 of 5" tự đặt (APG) |
| `CarouselPrevious`, `CarouselNext` | .Carousel arrow md 36 · lg 44, alpha-white-90, mờ nền, fg-secondary, cách mép 16 | Giống Figma | Nằm trong vùng hiển thị (shadcn đặt ra ngoài); ở đầu, cuối dùng aria-disabled, mờ 50% |
| (không có) | controls arrows · dots · both | ghép phần con | Không cần prop |
| (không có) | Pagination dot group: style dot · line, framed, size; gap 12 | `CarouselIndicators` `variant`, `framed` | Chấm đang xem fg-brand-primary-alt, dài gấp đôi; còn lại bg-quaternary |
| (không có) | Pagination dot group đặt trên section brand: chấm đang xem Colors/Base/white, còn lại bg-overlay-control-light | `CarouselIndicators surface="on-brand"` | Thêm 23/12/2026: chấm brand trên bg-brand-section chỉ đạt 1,68:1 (WCAG 1.4.11 cần 3:1). Hai màu này không đổi theo giao diện |
| (không có) | Carousel image | `CarouselIndicators framed` | Không làm component riêng |
| [A11y] | region carousel, slide "1 of 5", nút có tên, không tự chạy, vuốt có nút | Giống; chấm là nút có aria-current (APG slide picker), ← → trong vùng, aria-live khi bấm | Khác shadcn (26/12/2026): shadcn bắt phím mũi tên ở pha capture nên Tabs, Radio, Menu đặt trong slide không dùng được mũi tên. Healing nghe ở pha nổi lên, component bên trong dùng trước; phím trong khung nổi mở từ slide cũng không làm đổi slide |

## Bổ sung 17/12/2026 (Claude tự duyệt theo A13)

| shadcn | Figma | Healing | Ghi chú |
|---|---|---|---|
| `orientation` horizontal · vertical | không có | `orientation` như shadcn | Dọc: chiều cao đặt ở CarouselContent, nút trên, dưới, phím ↑ ↓ |
| `plugins={[Autoplay()]}` (Embla) | không có | `autoPlay` + `CarouselPlayPause` | APG Auto-rotating carousel: nút dừng đứng đầu Tab, dừng khi hover, focus, ngón tay còn trên khung (nhấc tay thì đếm lại đủ nhịp); aria-live off khi chạy; giảm chuyển động thì không chạy |
| `opts={{ startIndex }}` (Embla) | không có | `startIndex` | Thêm 23/12/2026 cho trình xem ảnh của block Chat 01: đứng ngay ở slide đó lúc mở, không cuộn tới |

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code (6 biến thể size × controls): https://claude.ai/artifact/K8W4c4rvYe5zWMQaFe7RLM
- Sửa: hàng chấm có lề âm để chấm cách ảnh đúng 16 và hàng cao bằng chấm (trước nút 24 làm chấm cách 25, Carousel cao hơn Figma 18).
- Giữ có chủ đích: mỗi chấm là nút 24 × 24 (WCAG 2.5.8) nên chấm cách 18 (lg 16) thay vì 12; nút mũi tên mờ nền (ảnh so tắt blur, xem mục Hiệu ứng).

## Lên Stable (17/12/2026)

Carousel image (Carousel với CarouselIndicators framed) Stable, Claude tự duyệt theo A13. Trang so 2 hàng: https://claude.ai/artifact/CJLYXAkoydQZ7drV3yquDF
- Không sửa code. Giữ theo set Carousel mới: mũi tên lg cách mép 16 (set cũ 20, đã chuyển sang trang Archive); chấm là nút 24 × 24.

## Vẽ đúng ngay từ máy chủ (25/12/2026, Claude tự duyệt theo A13)

- Hàng chấm giữ sẵn chỗ 24 px trước khi biết số slide, nên phần dưới không nhảy khi JavaScript chạy xong. Một slide thì không có hàng chấm.

## Dữ liệu trống hoặc chỉ một phần tử (26/12/2026, Claude tự duyệt theo A13)

- Không còn gì để chuyển (chưa có slide, một slide, hoặc khung đủ rộng để thấy hết) thì nút Trước, Sau, Tự chạy và chấm tự ẩn, sau khi đã đo khung. Khác shadcn: shadcn giữ hai nút ở dạng khoá. Nút không bao giờ bấm được chỉ thêm điểm dừng Tab và che ảnh.
- Trong HTML từ máy chủ các nút vẫn có: chưa đo thì chưa biết có đủ chỗ hay không, và phần lớn carousel có nhiều slide.

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- `disabled` do nơi dùng truyền cho nút Trước, Sau, Tự chạy trông như lúc nút tự khoá ở đầu, cuối: mờ 50%, trỏ vào không đổi màu.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Mọi slide hiện ra và xếp xuống dòng, cách hàng 32; slide không bị chia đôi; nút và chấm không in; nền khung trong suốt. Khác shadcn: shadcn chỉ in phần đang thấy.
- Vì sao không để nguyên: slide khuất thì mất, và lớp `absolute` trong slide nằm ngoài mép làm Chrome thu cả trang còn hai phần ba.
