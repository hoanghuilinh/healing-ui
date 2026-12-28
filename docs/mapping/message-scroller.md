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
- Nút, liên kết nằm sát mép một hàng: vòng focus mất cạnh trên và cạnh dưới, vì `content-visibility` cắt mọi thứ tràn ra ngoài hàng. Nay chừa 16 px bằng `overflow-clip-margin`. Safari chưa có thuộc tính này nên ở đó vẽ đủ mọi hàng; từ 27/12/2026 Firefox cũng vậy, vì lý do khác (mục Firefox, Safari).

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

## Giữ dòng đang đọc khi nội dung dàn lại (27/12/2026, Claude tự duyệt theo A13)

- **Giữ đúng dòng, không chỉ đúng hàng.** Đang đọc giữa một câu trả lời dài mấy màn hình mà khung đổi bề rộng (xoay điện thoại, kéo Resizable, đóng thanh bên) hoặc ảnh phía trên hiện ra: `lib/reading-spot` nhớ chữ đang nằm ở mép trên khung cùng khoảng cách tới mép, nội dung dàn lại xong thì đưa chữ đó về đúng chỗ. Luôn so với khoảng cách ban đầu nên kéo dần cả trăm nấc cũng không cộng dồn sai số.
- Trình duyệt tự giữ chỗ (`overflow-anchor`: Chrome, Firefox, Safari 27) là chưa đủ, vì chỉ giữ theo cả đoạn. Đo ở một câu trả lời dài toàn chữ thường, khung rộng ra rồi hẹp lại: Chrome lệch 600 rồi 1.224 px, Firefox và WebKit lệch 504 rồi 960 px. Ảnh hiện ra ở đầu chính câu đang đọc thì Chrome và WebKit để dòng trôi theo. Vì vậy ở trình duyệt nào cũng so lại; chỗ nào trình duyệt đã giữ đúng thì không làm gì thêm.
- Phần dính ở mép, phần nằm đè (nút hiện khi rê chuột) không lấy làm mốc; biểu đồ và khối tự cuộn thì lấy cả khối. Khung bị thu nhỏ, phóng to bằng `transform`, `zoom` vẫn tính đúng. Khối mã dài hàng nghìn dòng thì tìm nhị phân: một sự kiện cuộn tốn 0,3 đến 0,4 ms.
- Mở ở một tin giữa chừng rồi cửa sổ đổi bề rộng: trình duyệt tự cuộn để giữ dòng đang đọc, trước đây component tưởng người dùng cuộn nên bỏ đích, tin cần xem trôi khỏi chỗ. Đang chạy êm tới một nơi mà khung đổi bề rộng thì vẫn chạy tới nơi.
- Nội dung ngắn lại nhiều (khung rộng ra, chữ xuống ít dòng hơn) tới mức chỗ cuộn cũ không còn: trình duyệt kéo về cuối, trước đây component tưởng người đọc tự cuộn tới cuối và đi theo tin mới. Nay chỗ cũ nằm quá đáy mà khung đang ở đáy thì biết là trình duyệt kéo: đưa về dòng đang đọc; đang ở cuối thì vẫn ở cuối; dòng đang đọc nay nằm trong đoạn cuối thì tính là đang ở cuối.
- Trình duyệt báo "cuộn" trước hay sau khi khung đo lại là tuỳ trang (có mã nào vừa đo bố cục hay không), nên phép nhận ra nằm ở cả hai chỗ: `keep` và `scrolled`. Kéo quá đáy rồi nảy lại trên iPhone không bị nhận nhầm.
- Khung bị ẩn (`display: none`) đúng lúc còn đang trôi: sự kiện cuộn cuối cùng tới khi khung không còn cỡ, mọi số đo là 0, component tưởng đang ở cuối nên lúc hiện lại thì nhảy xuống cuối. Nay khung ẩn thì bỏ qua sự kiện đó.
- Giới hạn: nơi dùng tự đặt `scrollTop` đúng khung hình mà bề rộng đổi thì component thắng; muốn đi nơi khác lúc đó thì gọi `scrollToItem`. Tin mà mọi thứ bên trong nằm trong `display: contents` thì chỉ giữ theo hàng.
- Đã thử: Chromium 158, Firefox 162, WebKitGTK 2.52.6 và 2.54.5 (cùng bộ máy với Safari; bản sau có `overflow-anchor` như Safari 27). Chưa thử trên Safari, iPhone thật.

## Firefox, Safari (27/12/2026, Claude tự duyệt theo A13)

- **Chỉ Chrome, Edge bỏ qua hàng ở xa** (`content-visibility`). Firefox và Safari chờ hàng lộ ra mới vẽ, nên lúc cuộn ngược mỗi tin dài lại đẩy chỗ đang đọc đi. Hai trình duyệt đó vẽ đủ mọi hàng, nhận ra bằng `@supports`: Firefox có `-moz-appearance`, Safari có `font: -apple-system-body` và chưa có `overflow-clip-margin` ([caniuse](https://caniuse.com/mdn-css_properties_overflow-clip-margin)). Firefox 162 hiện 200 tin nặng trong 0,33 giây, 1.000 tin trong 1,3 giây.
- **Lăn chuột lên, bấm PageUp giữa lúc chữ đang chạy**: chờ 200 ms rồi mới đi theo tiếp. Cú cuộn êm của trình duyệt bắt đầu bằng vài px; đúng lúc đó mà kéo về cuối thì Firefox bỏ luôn cú cuộn, người đọc không rời được đoạn cuối (thử 60 lần với chữ mới mỗi 40 ms: trước 14 lần bị kéo lại, nay không lần nào). Hết nhịp thì chờ thêm tới khung hình sau: máy bận thì người đọc đã cuộn đi mà sự kiện `scroll` chưa tới, đi theo ngay là kéo ngược họ lại (có ở mọi trình duyệt; dựng lại trong Chromium: 5 trên 40 lần).
- **Safari bỏ phần lẻ của chỗ cuộn** chứ không làm tròn: đặt 99,999 thì thành 99. Khung chat nằm trong phần thu nhỏ (`transform: scale`) có sai số kiểu đó, nên dòng đang đọc lệch 1 px rồi nhảy về ở lần đổi sau. Nay đặt xong thì đọc lại, thiếu thì cuộn thêm tới số nguyên kế.
- Nội dung vừa đổi chiều cao mà trình duyệt báo cuộn trước khi khung đo lại (gặp trên Firefox): về đúng nơi đang nhắm rồi mới tính tin nào đã thấy, nếu không tin chưa đọc thành đã đọc.

## Trang chứa khung đứng yên (28/12/2026, Claude tự duyệt theo A13)

- Mép trên cửa sổ nằm giữa một khung chat thì Chrome lấy một dòng tin trong khung làm mốc giữ chỗ cho cả trang ([chuẩn scroll anchoring](https://drafts.csswg.org/css-scroll-anchoring/) không loại phần tử nằm trong vùng cuộn con). Dòng đó đổi từ chiều cao ước lượng sang chiều cao thật, hoặc khung tự cuộn, là Chrome cuộn cả trang theo dù bố cục trang không đổi.
- Đo ở trang docs: trang bị đẩy 308 px hai khung hình sau khi khung hiện ra. Người bấm nút "2 tin mới" ngay lúc đó thì nhấn trúng nút mà thả trúng chỗ khác. Bấm "Về đầu" ở khung có tin cao: trang bị kéo ngược 100 px. Firefox 162, WebKitGTK 2.52 và 2.54 không bị (đo ở ba khung).
- Nay thẻ ngoài của `MessageScroller` có `overflow-anchor: none`: trang chứa nó không lấy gì bên trong làm mốc nữa. Vùng cuộn bên trong tự giữ chỗ đọc như cũ, vì theo chuẩn thì vùng cuộn con không bị thuộc tính này ở phần tử ngoài tắt theo.
- Quét 228 trang của website, mỗi vùng cuộn dọc một lần: không vùng cuộn nào khác đẩy trang.

## Hội thoại dài (27/12/2026, Claude tự duyệt theo A13)

Đo trên bản production trong Chromium 158, tin nặng: tiêu đề, danh sách, liên kết, khối mã, ba nút mỗi tin.

| Việc | 200 tin | 1.000 tin | Máy chậm bốn lần, 1.000 tin |
|---|---|---|---|
| Hiện ra lần đầu | 0,14 giây | 0,53 giây | 2,2 giây |
| Cuộn, 95% khung hình trong | 18 ms | 18 ms | 32 ms |
| Chữ đang chạy, hàng có `React.memo` | 17 ms | 17 ms | 23 ms |
| Chữ đang chạy, không có `React.memo` | 47 ms | 217 ms | 966 ms |

Lỗi đã sửa:

- Nút về cuối, `scrollToStart`, `scrollToItem` khi nơi tới ở xa: khung bò chậm rồi nhảy cóc (50 tin nặng: 1,5 giây đi được một phần ba đường; danh sách ảo có lần không tới nơi). Hàng lần đầu hiện ra mới có chiều cao thật nên đích cứ xê dịch, mà mỗi lần gọi lại cuộn êm là Chrome chạy lại từ vận tốc 0. Nay component tự đặt vị trí từng khung hình (`glide`), đích dời thì vẫn chạy tiếp. Xa hơn ba khung thì nhảy tới gần rồi chạy nốt, lâu nhất 0,75 giây: 50 hay 1.000 tin đều tới sau khoảng 0,7 giây, khung hình lâu nhất 18 ms.
- Bấm bất kỳ nút nào trong khung chat dài: trang treo 0,7 đến 0,85 giây ở lần bấm đầu (1.000 tin). Nguyên nhân nằm ở mã giữ focus của `lib/tab-stops`: lần bấm nào cũng hỏi vị trí của mọi nút trên trang, buộc Chrome dựng cả những hàng đang bỏ qua. Nay chỉ hỏi từ nút ngược lên tới điểm dừng đầu tiên đang thấy.

Quyết định:

- shadcn dùng cuộn êm của trình duyệt (đọc mã `@shadcn/react` 0.3.1). Khác vì lỗi thứ nhất.
- Đang chạy êm mà chỗ cuộn nhảy hơn một phần tư khung thì coi là người đọc hay trình duyệt đi nơi khác (tìm trong trang, chuyển focus): dừng, theo nơi đó. Lệch ít là quán tính của cú vuốt trước lúc bấm nút: chạy tiếp. Danh sách ảo tự chỉnh chỗ cuộn liên tục nên không xét.
- Khung hình ngừng chạy (sang thẻ khác của trình duyệt) quá 1,5 giây thì tới thẳng nơi cần tới.
- Quãng còn lại lưu cùng đích và đặt lại trước khi vẽ mỗi khi hàng đổi chiều cao, để không lọt một khung hình lạc chỗ. Lượt vừa gửi còn chờ đo thì các hàng đang thấy đứng yên.
- Danh sách ảo để ngoài component, như shadcn: trang docs có mẫu dùng `@tanstack/react-virtual` đã chạy thử với 20.000 tin (thêm tin, tin dài ra, chen 50 tin cũ, nhảy tới tin 5.000, về cuối; cả chiều phải sang trái). Khác mẫu của shadcn: `anchorTo: "end"` để tin cũ chen vào mà chỗ đang đọc đứng yên, và `aria-live="off"` cùng một dòng `role="status"`, vì cuộn tới đâu hàng mới gắn vào tới đó thì vùng `log` sẽ đọc lên cả tin cũ.
- `React.memo` cho hàng là việc của nơi dùng, vì chỉ nơi dùng biết tin nào đổi. Block trợ lý, chat và các mẫu trong docs đều làm sẵn; `tests/chat-renders.spec.ts` đếm số hàng bị vẽ lại.

Giới hạn: Firefox, Safari vẽ đủ mọi hàng (mục Firefox, Safari). Giả lập trong Chromium thì 1.000 tin hiện ra sau 1,2 giây, cuộn 95% khung hình trong 28 ms; Firefox 162 thật: 1,3 giây. Từ vài trăm tin thì tải tin cũ từng trang. Quán tính vuốt mới giả lập, chưa thử trên iPhone, Android thật.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Khung có chiều cao do nơi dùng đặt: thêm `print:h-auto` cho khung cha là in cả cuộc trò chuyện (docs, bảng prop). Nút nổi về cuối không in. Block chat, trợ lý đã đặt sẵn.
- Khung là `print:overflow-clip` thay cho `overflow-hidden`: khung `flex` có `overflow: hidden` dài hơn một tờ bị Firefox cắt ngang dòng chữ. Góc bo giữ nguyên.
- Không có `print:h-auto` thì in đúng những tin đang thấy, nguyên một khối, như Scroll area.
