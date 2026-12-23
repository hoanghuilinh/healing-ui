# Video player: ánh xạ Figma và code

Figma: Video player 9264:576771 (size 3, playing 2), Video action 13400:687 (nút phát giữa), .Video action button (20 type, 3 state), .Video actions bar, .Video volume slider. shadcn không có. Claude tự duyệt theo A13 (18/12/2026).

| Figma | Code | Ghi chú |
|---|---|---|
| size sm · md · lg (320, 560, 720; 16:9) | `size` | co theo khung cha (max-w), aspect-video; khung hẹp hơn 512 (lg), 448 (md) thì thanh dùng lề 12 và ẩn thanh âm lượng (nút tắt tiếng còn), hẹp hơn 320 thì ẩn giờ còn lại |
| playing | (trạng thái) | tự theo video: nút Pause, ẩn nút giữa, thanh điều khiển ẩn khi không rê chuột hoặc focus |
| showOverlayAction | `showOverlayAction` | phủ bg-overlay-veil (đen 10%), nút 64 tròn như Button overlay (bg-overlay-control đen 60%, hover 70%, mờ nền), icon 20 |
| showActionsBar | `showActionsBar` | nền Gradient/overlay-scrim (chỗ chữ, icon nằm trên nền đen từ 60%); lề sm 24/4/4/4, md 40/20/16/20, lg 48/32/24/32; khe 2 (sm, md), 4 (lg) |
| .Video action button | `VideoActionButton` | 32, icon 16 trắng, hover nền bg-overlay-ghost-hover (trắng 20%), focus vòng inverse, tooltip overlay có phím tắt |
| .Video volume slider | Slider tone overlay rộng 44 (lg) | md, sm chỉ nút tắt tiếng |
| Video progress | thời gian, Slider tone overlay, thời gian còn lại | Text xs Semibold trắng; lề lg 8, md 4; sm không có |
| playback-speed, airplay | nút tốc độ (1×, 1.25×, 1.5×, 2×, 0.5×), AirPlay | chỉ lg; AirPlay chỉ hiện khi trình duyệt hỗ trợ (Safari) |
| captions-on, captions-off | nút CC | chỉ hiện khi video có track captions hoặc subtitles (md, lg) |
| full-screen, exit-full-screen | nút toàn màn hình | requestFullscreen trên khung |

## Khác (có lý do)

- Ảnh xem trước khi kéo thanh tiến độ (Figma playing=true) chưa làm: cần ảnh thumbnail theo giây từ máy chủ.
- Buffering progress (Figma) chưa vẽ.
- Nút tua, skip, expand, collapse của .Video action button không đặt sẵn: ghép VideoActionButton khi cần.
- Mọi màu trên hình dùng nhóm overlay, không đổi theo giao diện (Figma và code, 23/12/2026). Trước đó trình phát dùng alpha-white, đảo sang đen ở giao diện tối nên nút, rãnh và chữ chìm vào hình.
- Núm thanh tiến độ và âm lượng nằm gọn trong rãnh ở hai đầu (Base UI `thumbAlignment="edge-client-only"`), không chạm chữ số thời gian; Figma vẽ núm ở giữa thanh nên chưa thấy chỗ này.

## Kiểm

- Test: khung 320, 560, 720; bo 12; nút giữa 64; nút 32; lề thanh theo size; phát, dừng bằng nút, Space, K; M tắt tiếng; PageUp tua 5 giây, aria-valuetext; phụ đề bật, tắt. axe sáng, tối 0 lỗi.
- Ảnh chụp lg, sm so bằng mắt với Figma: khớp vị trí, cỡ nút, chữ thời gian (ảnh nền khác vì video mẫu khác).

## Sửa 23/12/2026

- Đang dừng thì bấm vào đâu trên hình cũng phát, không chỉ nút tròn ở giữa.
- Nền đen và lớp mờ của thanh điều khiển nay mới hiện (theme bỏ bảng màu mặc định của Tailwind nên `bg-black` không sinh CSS; đổi sang token).
