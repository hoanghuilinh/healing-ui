# Message scroller: bảng ánh xạ

Claude tự duyệt theo A13 (21/12/2026). Không có hình Figma (bảng mapping: hành vi cuộn chat). Nguồn: shadcn Message Scroller (bản Base UI, dựa trên gói @shadcn/react). Healing tự dựng phần cốt lõi để không thêm thư viện (A3).

| shadcn | Figma | Code | Ghi chú |
|---|---|---|---|
| `MessageScrollerProvider`: autoScroll, scrollPreviousItemPeek | (không có) | Giống | autoScroll mặc định bật (shadcn tắt) |
| `defaultScrollPosition` | | `initialScroll` | Khác tên từ bản đầu; đổi tên là phá API của component Stable nên giữ. Cùng ba giá trị end, start, last-anchor, thêm `{ messageId }` |
| `MessageScroller`, `Viewport`, `Content`, `Item` | | Giống | Viewport là region nhận Tab; Content role=log |
| `scrollAnchor`, `messageId` | | Giống | Neo hàng thêm sau khi mở, chừa peek; khoảng đệm cuối tự co |
| `MessageScrollerButton` | | Giống (Icon button secondary tròn) | Ẩn khi đã ở mép; `children` là chữ trên nút |
| `useMessageScroller`: scrollToMessage | | `scrollToItem` | Khác tên, giữ vì cùng lý do trên. align start, center; trả về có tìm thấy hay không |
| `useMessageScroller`: scrollToEnd, scrollToStart | | Giống | |
| `useMessageScrollerScrollable` | | atStart, atEnd của `useMessageScroller` | Cùng thông tin nên không thêm hook |
| `useMessageScrollerVisibility` | | Giống: currentAnchorId, visibleMessageIds | |
| `preserveScrollOnPrepend` | | Luôn bật | Tự giữ chỗ, chạy cả khi hàng không có messageId |
| `scrollEdgeThreshold`, `scrollMargin` | | (không có) | Mép tính trong 2 px; cần khoảng hở thì đặt đệm |

## Lên Stable (22/12/2026)

Figma không có hình; kiểm bằng test hành vi (mở ở cuối, đi theo stream, neo lượt mới, nút về cuối).

## Sửa 23/12/2026

- Neo hàng: hàng mới dùng `content-visibility` nên khung hình đầu chỉ có chiều cao tạm 160 px. Chờ hai khung hình rồi mới đo, và nhắm lại sau khi khoảng đệm đổi; trước đây từ tin thứ ba neo lệch và nút về cuối hiện thừa.
- Tắt chuyển động (prefers-reduced-motion): mọi lần cuộn đều nhảy thẳng.
- Viewport, Content, Item nhận `ref` của nơi dùng.
- Vòng focus của vùng cuộn vẽ phía trong, đè lên tin: khung ngoài cắt phần tràn ra nên trước đây không thấy gì.

## Làm lại 25/12/2026

Claude tự duyệt theo A13. Mọi thay đổi là thêm vào API; ba lỗi dưới đây đo được trên bản cũ.

Lỗi đã sửa:

- Tải tin cũ khi đang ở đầu hội thoại: hàng đang đọc bị đẩy đi (đo: 48 px thành 888 px). Trình duyệt chỉ tự giữ chỗ khi không đứng ở mép trên, và Safari trước bản 27 không tự giữ ở đâu cả. Nay component tự giữ, so hàng đang đọc đã dời bao nhiêu với chỗ cuộn đã dời bao nhiêu nên không giành với trình duyệt có tự giữ.
- Kéo thanh cuộn hoặc tìm trong trang lúc chữ đang chạy: bị kéo về cuối, vì trước đây chỉ lăn chuột, vuốt, phím mới tính là người đọc cuộn. Nay xét hướng cuộn, không xét thiết bị.
- Nhấn giữ chuột để bôi đen lúc chữ đang chạy: chữ chạy khỏi con trỏ. Nay chờ thả; đã bôi đen thì thôi đi theo tới khi về cuối lại.
- Nút, liên kết nằm sát mép một hàng: vòng focus mất cạnh trên và cạnh dưới, vì `content-visibility` cắt mọi thứ tràn ra ngoài hàng. Nay chừa 16 px bằng `overflow-clip-margin`. Safari chưa có thuộc tính này nên ở đó không dùng `content-visibility`, vẽ đủ mọi hàng.

Quyết định:

- Câu hỏi vừa gửi lên gần đỉnh rồi đứng yên, kể cả khi câu trả lời dài quá khung (shadcn lúc đó chuyển sang chạy theo đáy): đọc từ đầu, không bị cuốn đi. Câu hỏi đầu tiên của hội thoại trống cũng vậy.
- Câu hỏi dài hơn nửa khung (dán cả trang chữ) chỉ chiếm nửa trên, để câu trả lời luôn thấy được. shadcn đưa đầu câu hỏi lên đỉnh nên không thấy câu trả lời.
- Nhiều lượt cùng tới một lúc là tải thêm một trang tin, không phải vừa gửi: không nhảy đi đâu.
- Khung thấp đi (ô soạn cao lên, bàn phím ảo) mà đang thấy đoạn cuối thì vẫn thấy.
- Lăn chuột, chạm, bấm phím giữa lúc đang cuộn êm tới một nơi thì dừng ngay. Chrome không tự dừng: cú lăn bị bỏ qua và khung chạy nốt tới đích.
- Mở ở tin cuối: HTML của máy chủ xếp ngược (flex-col-reverse) nên trình duyệt mở sẵn ở đáy, không phải chờ JavaScript. Mở ở một tin giữa chừng thì chưa biết chỗ: ẩn khung tới lúc đó, quá 3 giây thì vẫn hiện, tắt JavaScript thì không ẩn. Người đọc cuộn trước khi trang chạy xong thì giữ chỗ họ đang đứng.
- Nút về cuối có chữ: bấm rồi thì chữ giữ nguyên tới khi nút mờ hẳn, vì trên đường cuộn mọi tin đều thành đã thấy và nơi dùng bỏ chữ đi. Nút có chữ (Button) và nút tròn (Icon button) là hai thẻ khác nhau, nên focus được đưa sang nút mới.
- Danh sách nằm lớp dưới của khung (-z-1 trong khung isolate) để vòng focus của khung kín bốn cạnh; để cùng lớp thì tin đang đi qua mép trên, mép dưới che mất hai cạnh. Khung cha bo góc thì nơi dùng thêm `rounded-[inherit]` cho MessageScroller. Không bật sẵn, vì khung hay nằm giữa một thanh tên và một ô soạn (chat-02), không sát góc nào.
- Tin cũ vừa tải thêm: tắt aria-live nửa giây để không bị đọc lên như tin mới (chưa thử với trình đọc màn hình thật).
- Một bộ điều khiển nằm ngoài React giữ vị trí; chỉ nơi dùng hook vẽ lại, và chỉ khi kết quả đổi. Cuộn không làm vẽ lại hội thoại.
- atStart là true trước lần đo đầu tiên. Muốn tự tải tin cũ khi cuộn tới đầu thì xem tin đầu tiên có nằm trong visibleMessageIds, hoặc dùng nút như ví dụ.

Giới hạn: hàng ẩn bằng display: none nằm giữa danh sách làm sai phép tìm hàng đang thấy; ẩn thì bỏ hẳn hàng đó. Chưa thử trên iPhone thật.

## Đổi cỡ khung (27/12/2026, Claude tự duyệt theo A13)

- Mở ở một tin giữa chừng rồi cửa sổ đổi bề rộng: trình duyệt tự cuộn để giữ dòng đang đọc, component tưởng người dùng cuộn nên bỏ đích, tin cần xem trôi khỏi chỗ. Nay một cú cuộn đúng bằng khoảng các hàng phía trên dài ra thì tính là của trình duyệt.
- Mới thấy trong Chromium (có `overflow-anchor`); Safari trước bản 27 không tự cuộn nên không gặp.
- Nội dung ngắn lại nhiều (khung rộng ra, chữ xuống ít dòng hơn) tới mức chỗ cuộn cũ không còn: trình duyệt kéo về cuối, component tưởng người đọc tự cuộn tới cuối, từ đó đi theo tin mới. Gặp ở mọi trình duyệt khi vừa nhảy tới một tin hay đang bôi đen chữ ở tin cuối, và ở Safari trước bản 27 khi đang đọc giữa chừng. Nay chỗ cũ nằm quá đáy mà khung đang ở đáy thì biết là trình duyệt kéo, không phải người đọc: đưa về hàng đang đọc; đang ở cuối thì vẫn ở cuối; hàng đang đọc nay nằm trong đoạn cuối thì tính là đang ở cuối.
- Trình duyệt báo "cuộn" trước hay sau khi khung đo lại là tuỳ trang (có mã nào vừa đo bố cục hay không), nên phép nhận ra nằm ở cả hai chỗ: `keep` và `scrolled`. Kéo quá đáy rồi nảy lại trên iPhone không bị nhận nhầm.
- Khung bị ẩn (`display: none`) đúng lúc còn đang trôi: sự kiện cuộn cuối cùng tới khi khung không còn cỡ, mọi số đo là 0, component tưởng đang ở cuối nên lúc hiện lại thì nhảy xuống cuối. Nay khung ẩn thì bỏ qua sự kiện đó.
- Giới hạn: ở Safari trước bản 27, chỗ đang đọc tính theo mép trên của cả hàng. Đang đọc giữa một câu trả lời dài mấy màn hình mà xoay ngang thì đúng câu trả lời đó nhưng lệch dòng (390 đến 1280 px với câu dài 640 chữ). Chromium giữ gần đúng dòng, lệch nhiều nhất 20 px. Cả mục này đo trong Chromium, Safari cũ thì giả lập bằng cách tắt `overflow-anchor`; chưa thử trên Safari và Firefox thật.
