# Video player: ánh xạ Figma và code

Figma: Video player 9264:576771 (size 3, playing 2), Video action 13400:687 (nút phát giữa), .Video action button (20 type, 3 state), .Video actions bar 9264:576129, .Video volume slider, .Video timestamp indicator 9264:578567, .Video caption 20885:726. shadcn không có. Claude tự duyệt theo A13 (18/12/2026; ảnh xem trước, tự ẩn, phím tắt: 25/12/2026).

| Figma | Code | Ghi chú |
|---|---|---|
| size sm · md · lg (320, 560, 720; 16:9) | `size` | bo 8 (sm, md), 12 (lg); co theo khung cha (max-w), aspect-video; khung hẹp hơn 512 (lg), 448 (md) thì thanh dùng lề 12 và ẩn thanh âm lượng (nút tắt tiếng còn), hẹp hơn 320 thì ẩn giờ còn lại. Toàn màn hình: mọi cỡ dùng thanh điều khiển của lg (26/12/2026), vì trên điện thoại đó là lúc cần tua, chỉnh tốc độ |
| playing | (trạng thái) | tự theo video: nút Pause, ẩn nút giữa; thanh điều khiển ẩn sau 3 giây không động tới, xem mục Hành vi |
| showOverlayAction | `showOverlayAction` | phủ bg-overlay-veil (đen 10%), nút 64 tròn như Button overlay (bg-overlay-control đen 60%, hover 70%, mờ nền), icon 20 |
| showActionsBar | `showActionsBar` | nền Gradient/overlay-scrim (chỗ chữ, icon nằm trên nền đen từ 60%); lề sm 24/4/4/4, md 40/20/16/20, lg 48/32/24/32; khe 2 (sm, md), 4 (lg) |
| .Video action button | `VideoActionButton` | 32, icon 16 trắng, hover nền bg-overlay-ghost-hover (trắng 20%), focus vòng inverse, tooltip overlay có phím tắt |
| .Video volume slider | Slider tone overlay rộng 44 (lg) | md, sm chỉ nút tắt tiếng |
| Video progress | thời gian, Slider tone overlay, thời gian còn lại | Text xs Semibold trắng; lề lg 8, md 4; sm không có. Hai số cùng làm tròn xuống giây nên cộng lại đúng bằng độ dài |
| Buffering progress | (tự vẽ) | thanh 4 màu bg-overlay-track nằm dưới rãnh, tới hết đoạn đã tải chứa chỗ đang xem; chưa xem lần nào thì chưa vẽ |
| .Video timestamp indicator, showVideoPreview | `thumbnails` | trỏ hoặc kéo trên thanh tiến độ: ảnh 160 × 90 (lg), 128 × 72 (md) viền trắng 2 bo 8, ô giờ nền bg-overlay-control mờ 12, vạch dọc 32 ở con trỏ. Không truyền `thumbnails` hoặc khung hẹp hơn 320 thì chỉ có giờ |
| playback-speed, airplay | nút tốc độ (1×, 1.25×, 1.5×, 2×, 0.5×), AirPlay | chỉ lg; AirPlay chỉ hiện khi trình duyệt hỗ trợ (Safari) |
| captions-on, captions-off, showCaptions của thanh | nút CC | chỉ hiện khi video có track captions hoặc subtitles (md, lg); size sm dùng phím C |
| .Video caption | (trình duyệt vẽ từ `<track>`) | cách mép dưới 3% chiều cao khung; thanh điều khiển hiện thì nâng 40 (sm), 56 (md), 64 (lg) |
| full-screen, exit-full-screen | nút toàn màn hình | requestFullscreen trên khung |

## Hành vi

- **Ảnh xem trước**: `thumbnails` là địa chỉ tệp WebVTT (mỗi dòng một ảnh, hoặc một ô của ảnh ghép `#xywh=x,y,rộng,cao`, cách các trình phát lớn đang dùng) hoặc hàm nhận giây. Tệp chỉ tải khi người xem trỏ vào thanh lần đầu. Ảnh hỏng thì còn giờ. Trên màn hình chạm, ảnh chỉ hiện trong lúc giữ tay.
- **Tua**: hình theo đúng con trỏ tới từng điểm ảnh, không nhảy từng giây; phím và công cụ hỗ trợ đi từng giây (PageUp, PageDown 5 giây). Vùng nhấn cao 32 dù rãnh chỉ 4. Giữ yên lúc đang phát thì núm đứng ở con trỏ, thả ra thì phát từ chỗ đó. Kéo nhanh hơn trình duyệt kịp tua thì xong chặng này mới tới chỗ con trỏ đang đứng, thả ra thì tới thẳng chỗ thả. Bảo tua dồn dập thì trình duyệt bỏ dở từng chặng: đo 30/12/2026 trên chính trình phát này với video 720p có khung chính cách 2 giây, kéo 1,5 giây thì Chrome 158 hiện 9 tới 12 hình, Firefox 162 hiện 1 tới 3 hình; chờ từng chặng thì 22 và 15 tới 20 hình, thả ra tới nơi trong khoảng 0,1 giây như trước. Lúc thả mà cũng chờ thì video có khung chính thưa tới nơi chậm gấp hai, gấp ba, nên không chờ. Giữ phím mũi tên thì hai cách cho số hình như nhau nên để như cũ. WebKit trên máy Apple tự xếp hàng như vậy (đọc mã nguồn, chưa thử Safari thật). Giới hạn chấp nhận: GNOME Web (WebKit trên Linux) mà thả tay đúng lúc một chặng chưa xong thì hiếm khi (vài lần trên một nghìn) dừng ở chặng vừa đi qua, vì bộ máy đó nhận nhầm tin "xong" của chặng trước.
- **Thanh điều khiển**: đang phát mà 3 giây không rê chuột, chạm hay bấm phím thì ẩn; chuột rời khỏi hình thì ẩn ngay; chuột đứng trên thanh, hoặc bàn phím đang ở một nút thì còn nguyên. Khi ẩn, thanh cũng không nhận chạm: trên điện thoại, lần chạm đầu chỉ gọi thanh hiện lại, không dừng video và không bấm trúng nút không thấy.
- **Phím tắt** chạy khi focus ở bất kỳ đâu trong trình phát: Space hoặc K, M, C, F, ← → tua 5 giây. Space trên nút là bấm nút đó, mũi tên trên thanh trượt là đổi giá trị của thanh. Không giành tổ hợp có Ctrl, Cmd, Alt, Shift. ↑ ↓ để cho trang cuộn.
- **Focus**: bấm vào hình hoặc nút giữa thì khung nhận focus để phím tắt chạy ngay; bấm nút giữa bằng phím thì focus sang nút Pause vì nút giữa mất đi.
- **Phụ đề**: trình duyệt vẽ (giữ được cỡ chữ, màu người dùng đặt trong máy). Bình thường cách mép dưới 3% chiều cao khung, vì trình duyệt vẽ dính sát mép; thanh hiện thì nâng lên trên hàng nút. Câu mà tệp WebVTT đặt ở nửa trên (`line:0`, `line:10%`) hoặc viết dọc thì đứng yên: thanh không che nó, mà nâng cả lớp phụ đề thì nó bị đẩy khỏi hình (25/12/2026). Hai câu cùng lúc, một trên một dưới, thì cả lớp đứng yên. Firefox không có `::-webkit-media-text-track-container` nên component đặt lại `line` của từng câu ở nửa dưới (`placeCue`, 27/12/2026): Firefox tới bản 162 hiểu ngược `lineAlign` (`center` canh đáy câu, `end` canh giữa), nên dùng `center` và chừa 3% phía trên thanh.
- **Toàn màn hình**: thấy trọn hình (object-contain), tooltip mở trong khung, con trỏ ẩn cùng thanh. iPhone mở trình phát của máy. Nơi không cho mở (trang nhúng thiếu quyền) thì không có nút.
- **Máy không cho chỉnh âm lượng** (iPhone, iPad) thì không có thanh âm lượng, còn nút tắt tiếng.

## Khác (có lý do)

- Video chưa có `thumbnails` thì chỉ hiện giờ: ảnh phải do nơi lưu video xuất ra (ffmpeg, Mux, Cloudflare Stream… đều có sẵn), component không tự chụp khung hình.
- Nút tua, skip, expand, collapse của .Video action button không đặt sẵn: ghép VideoActionButton khi cần.
- Mọi màu trên hình dùng nhóm overlay, không đổi theo giao diện (Figma và code, 23/12/2026). Trước đó trình phát dùng alpha-white, đảo sang đen ở giao diện tối nên nút, rãnh và chữ chìm vào hình.
- Núm thanh tiến độ và âm lượng nằm gọn trong rãnh ở hai đầu (Base UI `thumbAlignment="edge-client-only"`), không chạm chữ số thời gian; Figma vẽ núm ở giữa thanh nên chưa thấy chỗ này.

## Kiểm

- Test (tests/video-player.spec.ts, trang thử /review/video-player): số đo theo size; nút giữa và focus; phím tắt từ hình, nút, thanh trượt; phím của trình duyệt; ảnh xem trước đúng ô, đúng cỡ, không ra ngoài khung; kéo bằng chuột, bằng ngón tay; đoạn đã tải; tự ẩn; chạm lúc đang ẩn; toàn màn hình; iPhone; tốc độ; đổi video, phát trực tiếp; phụ đề so bằng ảnh chụp. Mỗi hành vi đã thử làm hỏng code để chắc test bắt được.
- Ảnh chụp lg, sm so bằng mắt với Figma: khớp vị trí, cỡ nút, chữ thời gian (ảnh nền khác vì video mẫu khác).

## Sửa 25/12/2026

- Bo góc sm và md về 8 như Figma (trước đây cả ba cỡ 12, không có lý do ghi lại); lg giữ 12.

## Sửa 23/12/2026

- Đang dừng thì bấm vào đâu trên hình cũng phát, không chỉ nút tròn ở giữa.
- Nền đen và lớp mờ của thanh điều khiển nay mới hiện (theme bỏ bảng màu mặc định của Tailwind nên `bg-black` không sinh CSS; đổi sang token).

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- `VideoActionButton` nhận `disabled`: mờ 50%, trỏ vào không có nền. Figma không vẽ trạng thái này: theo luật "disabled mờ 50% cả component" của Readme.

## Chữ số theo ngôn ngữ (27/12/2026, Claude tự duyệt theo A13)

- Giờ phát, tốc độ, phần trăm âm lượng theo `LabelsProvider`. `formatTime(seconds, locale)` nhận thêm ngôn ngữ. Thanh điều khiển giữ chiều trái sang phải ở trang rtl.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Là một khối, không bị chia đôi giữa hai tờ giấy (`print:break-inside-avoid`). Quy tắc chung: ui-rules B27.
