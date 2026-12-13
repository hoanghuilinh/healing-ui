# Bài học

Kinh nghiệm rút ra khi làm Healing UI (Figma sang code), để phiên sau không lặp lại sai sót. Đọc sau `docs/HANDOFF.md` khi mở phiên. Mỗi mục: chuyện gì xảy ra, cách làm đúng. Bài học mới ghi thêm vào đúng nhóm, mới nhất ở trên cùng nhóm.

## Figma (Plugin API qua MCP `use_figma`)

- Lệnh ghi trên set lớn (Badge 1.530 biến thể) hay quá 60 giây rồi bị huỷ, hoặc vẫn chạy ngầm và chặn lệnh sau: chia theo một trục (mỗi lần một type), đợi khoảng 1 phút rồi đọc lại bằng lệnh nhỏ (`findChild` một biến thể).
- Sửa nhiều đợt thì lấy biến nguồn từ biến thể KHÔNG bị sửa trong đợt (ví dụ icon=false). Lấy từ biến thể đợt trước đã đổi sẽ gắn sai (CS-029: dáng soft bị gắn xs/xs, phát hiện nhờ đọc lại, chạy lại thì đúng).
- Icon trong component là icon thư viện [HL] Icons (remote): đổi bằng `importComponentByKeyAsync(key)`; key tìm bằng `search_design_system`. Trang duyệt có `swap` trong spec.

- **`description` đọc ra đã mã hoá HTML** (`"` thành `&quot;`, `<` thành `&lt;`), gán lại thì Figma mã hoá thêm một lần (`&amp;quot;`). Sửa description có sẵn: giải mã (`&quot;`, `&lt;`, `&gt;`, `&amp;`) trước khi gán; đọc lại kiểm không có `&amp;quot;` (CS-027).
- **TEXT property trong set biến thể dùng chung một giá trị mặc định cho cả set** (thử trên set tạm, FB-33): gắn vào lớp chữ của các biến thể có chữ khác nhau thì mọi biến thể hiện cùng chữ. Chữ khác theo biến thể (tên trạng thái) thì không thêm property; đổi bằng ghi đè lớp chữ.
- **Đọc font thật trước khi gắn biến font (CS-026).** Chữ giá trị Badge duo dùng Geist Mono cố ý; gắn `font-family-body` theo phỏng đoán đổi chữ thành Inter (đổi hình). Trước khi gắn biến font: đọc `getRangeAllFontNames`, chọn biến có giá trị trùng font đang dùng ở mọi mode (ở đây `font-family-mono`). `fontName` có thể là `mixed`: nạp font bằng `getRangeAllFontNames`, không dùng `t.fontName`. `boundVariables.fontFamily` của TEXT là mảng.
- **Lệnh `use_figma` lỗi giữa chừng thì cả lệnh bị huỷ**, kể cả dòng đã chạy trước chỗ lỗi (description gán ở đầu lệnh không được lưu). Đọc lại sau mỗi lần lỗi, đừng coi phần đầu đã xong.
- **Description bị mã hoá lặp (FB-18, CS-017).** Getter `description` trả chuỗi đã escape một lần (`"` thành `&quot;`). Ghi ngược chuỗi đó vào thì thêm một lớp, lặp vài lần thành `&amp;amp;…quot;`, dòng `Code:` hỏng khi import. Cách đúng: giải mã hết các lớp rồi gán chuỗi thô; sau đợt sửa chạy `scripts/figma/scan-descriptions.js`, `count` phải 0. Kiểm tra độ dài trước, sau: chỉ tăng đúng số ký tự thêm vào.
- **Lệnh báo timeout 60 giây nhưng đã chạy xong.** Set lớn (Button 576 biến thể) làm `use_figma` báo timeout dù thay đổi đã áp. Không chạy lại ngay (dễ áp hai lần): đọc lại bằng một lệnh nhỏ, chỉ sửa phần còn thiếu. Chia việc theo set hoặc theo nhóm biến thể cho mỗi lệnh nhẹ.
- **API không có trong plugin chạy qua MCP:** `loadAllPagesAsync`, `setPluginData`, `createImageAsync`. Duyệt trang bằng `page.loadAsync()` từng trang; tìm node bằng `findAllWithCriteria({ types })` thay vì `findAll` có hàm lọc.
- **Tên class trong dòng `Code:` phải có thật.** Từng ghi `shadow-lg-focus-ring` (không tồn tại). Trước khi ghi, tra tên trong `src/lib/generated/*-tokens.json`; style ghép nhiều lớp ghi dạng `box-shadow: var(--shadow-focus-ring), var(--shadow-lg)`.
- **Component mồ côi không xoá được (FB-15).** `remove()` không lỗi nhưng node vẫn còn: Figma tự giữ component đã xoá. Vô hại, không quét lại nhóm này.
- **Nhịp mỗi đợt sửa Figma:** lưu phiên bản "Code sync trước CS-###" → sửa → đọc lại bằng lệnh riêng và chụp ảnh → ghi dòng CS ở 📘 Code sync, dòng 📘 Changelog, `FIGMA_FEEDBACK.md`. Frame tạm do Claude tạo để chụp thì xoá ngay sau khi chụp.
- **Hover của phần tử con phải khác nền ở mọi type (FB-24).** Nút xoá Badge hover nền `utility-{c}-100`, trùng nền type soft nên hover vô hình. Khi đọc màu một component nhiều type nền, so màu hover của phần tử con với nền từng type.
- **Sửa style dùng chung phải quét cả họ.** Đổi style nút ở Button nhưng Icon button, Close button còn kẹo bóng cũ (FB-23) đến khi so code mới thấy. Khi đổi style gốc, quét mọi set dùng chung (spec 1 mục 5 liệt kê 18 họ) và đếm biến `Archive/*` còn gắn: phải 0.
- **Đọc biến thể lồng nhau trước khi ghi lỗi.** Badge group: 3/4 lỗi ghi lần đầu sai (bỏ sót khung `Dot and message`, đếm đảo màu chấm, tưởng `label` chưa gắn trong khi Badge lồng đã expose). Trước khi ghi FB: duyệt cây con của mọi biến thể liên quan (không chỉ biến thể mặc định), đếm theo từng trục, và kiểm thuộc tính của instance lồng (`exposedInstances`, `componentProperties`).
- **Đếm instance phải bỏ node mồ côi.** `getInstancesAsync` trả cả instance trong component Figma tự giữ sau khi xoá (gốc không phải DOCUMENT). Lọc: đi `parent` tới cùng, chỉ tính khi gặp `DOCUMENT` (FB-30).
- **Đổi property instance lồng không đổi màu nếu fill đã bị ghi đè.** Badge group: `setProperties({color})` trên Badge lồng không đổi chấm vì fill chấm bị ghi đè ở biến thể cha. Kiểm `overrides` trước, gắn lại biến màu đúng.
- **Quét màu bị ghi đè trong instance lồng:** với mỗi instance (gốc DOCUMENT, nằm trong component) của set có trục `color`, lấy `overrides` có `fills`/`strokes`, so họ màu biến utility với giá trị `color`. Quét 12/12/2026: Badge 2.216 instance, Dot 614, .Dot 756; chỉ Badge group có lệch (đã sửa CS-023). Quét tiếp các họ sắp làm (Count badge, Status badge, Badge duo, Icon button, Button group, Close button, Link, Input; 3.638 instance): 0 lệch trục `color`, 0 fill utility lệch họ màu.
- **Hai biến thể cùng hình nhưng khác variant lồng.** FB-31: 2 biến thể Badge group dùng `.Dot` `style=solid` (không quầng) trong khi 58 biến thể dùng `highlighted`. Khi so biến thể, so cả `componentProperties` của instance lồng, không chỉ fill. Sửa bằng `setProperties` rồi gắn lại biến màu (fill ghi đè cũ có thể mất).
- **Gắn biến kích thước cho node khoá tỉ lệ.** FB-32: `setBoundVariable("width")` trên instance icon đang khoá tỉ lệ làm mất biến của `height`. Gọi `unlockAspectRatio()` trước, gắn cả hai, rồi đọc lại `boundVariables` có đủ hai khoá.
- **Quét chữ cấm phải bỏ qua file nhị phân.** `check:rules` từng quét cả ảnh PNG trong `tests/` và báo dấu gạch ngang dài vì byte ngẫu nhiên trùng mã UTF-8. Luật quét ký tự chỉ xét đuôi file chữ.
- **So ảnh theo tỉ lệ để lọt chi tiết nhỏ.** `maxDiffPixelRatio: 0.005` trên một section lớn cho lọt cả chấm 6 px đổi màu. Section component dùng ngưỡng tuyệt đối `maxDiffPixels`.

- **Đọc cấu trúc description trước khi thêm dòng.** CS-038: thêm dòng "Dùng khi: …" vào 57 set thì 53 set đã có mục "Dùng khi:" (câu hướng dẫn dùng) và 10 set đã có "Từ khoá:". Trước khi thêm nhãn mới, đếm nhãn đó trong mọi description đích; nhãn đã có thì gộp vào dòng cũ, không tạo dòng thứ hai. Kiểm tra cuối: mỗi set đúng một dòng nhãn.
- **Mọi lệnh sửa description phải giải mã trước khi gán, kể cả chỉ nối thêm một dòng.** CS-031 đến CS-038 nối dòng vào chuỗi getter (đã mã hoá) rồi gán lại: 88 description bị mã hoá thêm lớp, phát hiện ở lần quét A9 (CS-039). Mẫu bắt buộc: `const dec=s=>{let p;do{p=s;s=s.replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&")}while(s!==p);return s}`, rồi `n.description = dec(n.description) + "\n…"`. Sau mỗi đợt chạy `scripts/figma/scan-descriptions.js` (count phải 0) ngay trong đợt đó, không để đến lần quét sau.
## Code (Tailwind, Base UI, Next)

- Sửa file bằng Python `str.replace` thay mọi chỗ trùng: chuỗi import trong khối code mẫu (CODE) cũng bị sửa. Dùng `count==1` trước khi thay, hoặc thay với tham số 1.
- Trang foundations đọc thẳng file token lúc build (`src/lib/css-tokens.ts`, server component, `node:fs`) để khỏi khai báo tay; thanh mẫu dài đặt `absolute` trong ô có `overflow-hidden` để không đẩy rộng bảng.

- **Shorthand CSS đặt lại các longhand (PR #12).** `mask: a content-box, b` đặt lại `mask-composite` về `add`, nên `before:[mask-composite:exclude]` đứng trước bị mất, gradient viền phủ kín nút overlay. Cách đúng: viết longhand (`mask-image`, `mask-clip`, `mask-composite`); nghi ngờ thì đọc `getComputedStyle(el, "::before")`. Giá trị nhiều lớp trả dạng `"exclude, exclude"`.
- **Base UI đặt `data-disabled` khi loading.** Nút loading bị mờ như disabled. Thêm `data-loading` và dùng `data-disabled:not-data-loading:opacity-50`; `focusableWhenDisabled` khi loading, `aria-labelledby` trỏ vào chữ đang đổi.
- **Hàm gọi từ server không được nằm trong file `"use client"`.** `buttonVariants()` gọi ở trang server báo lỗi prerender. Tách style ra file không có `"use client"` (`button-variants.ts`).
- **Base UI Button không render `<a>`.** Link trông như nút: dùng `buttonVariants()` trên thẻ `<a>`.
- **Server cũ giữ cổng làm kết quả sai.** `next start` cũ vẫn chạy sau khi build lại, trả CSS lỗi 500, ảnh chụp ra nút không có style. `lsof` trong container không thấy tiến trình: dùng `pgrep -af next-server` rồi `kill`; trước khi chụp, kiểm tra mọi file CSS trả 200.

- **Trước khi dựng component con, tìm trùng tên trong `figma-map.md` (Badge, 12/12/2026).** Định phát hành `Dot` theo `.Dot` base trong Badge, nhưng Figma còn `Dot` công khai khác API (color, showRing, cỡ chấm khác). Phát hành sớm thì sau phải đổi API đã phát hành. Cách làm: component con chỉ một nơi dùng thì vẽ thẳng trong component cha, họ riêng làm sau.
- **Đọc bảng padding thật từ biến gắn, không suy theo quy luật.** Badge 48 ô (3 size × 2 dáng × 8 nội dung): đa số theo quy luật nhưng vài ô lệch. Đọc `boundVariables` của từng biến thể bằng một lệnh, viết thành bảng tra trong code; ô lệch ghi FIGMA_FEEDBACK để Linh chốt.
- **Class Tailwind phải viết đủ chữ.** Màu theo 12 color × 6 type không ghép chuỗi `bg-utility-${c}-50` (Tailwind không quét được); sinh bảng tra bằng script một lần rồi commit file kết quả.

- **Một file mô tả hàng cho cả Figma và code (trang duyệt).** `scripts/review/<tên>.json` sinh khung tạm Figma (`pnpm review:figma`) và trang `/review/<tên>`; hai bên cùng thứ tự, cùng khoảng cách, nên đặt ảnh chồng lên nhau là so được. Cách làm ở `scripts/review/README.md`.
- **`use_figma` báo hết 60 giây không có nghĩa là thất bại.** Dựng khung có vài chục instance từ set 1.500 biến thể thường vượt 60 giây nhưng vẫn chạy xong. Đọc lại bằng một lệnh nhỏ (`--read`) trước khi chạy lại; script tự xoá khung cũ cùng tên nên chạy lại cũng không nhân đôi.
- **File `"use client"` không xuất hằng cho trang server.** Trang server import mảng từ file client nhận về tham chiếu client, `.map` báo "is not a function" lúc prerender. Hằng, bảng class để ở `*-variants.ts` (không `"use client"`).
- **`mergeProps<"button">` của Base UI không nhận `data-*`.** Bỏ tham số kiểu, để suy luận.
- **Tên đọc qua nhiều span inline-flex có thêm khoảng trắng** ("New : câu"). Test tên đọc dùng regex `\s*`.

- **`cn` chỉ gộp đúng class token khi cấu hình biết tên token.** `cn("shadow-xs-skeuomorphic", "shadow-none")` giữ cả hai (shadow-xs-skeuomorphic thắng theo thứ tự CSS) cho tới khi tokens:build sinh `TOKEN_SHADOW`. Class arbitrary nhiều lớp (`shadow-[var(--a),var(--b)]`) cn vẫn không nhận ra: muốn đè thì dùng `!` (Tailwind v4) hoặc tránh arbitrary. Thêm ca vào `scripts/cn-check.ts` mỗi khi gặp.
- **Nhóm nút bo tròn: không Clip viên.** Clip cắt mất vòng focus của mục; thay bằng bo mục đầu, cuối theo viên (`first:rounded-s-full last:rounded-e-full`) và vẽ viền viên trên mục (`before:z-10`).
- **`aria-orientation` không hợp lệ với role group** (axe báo aria-allowed-attr); ghi hướng ở `data-orientation`.

## Kiểm thử, so ảnh

- Chụp ảnh bằng `pnpm start` sau khi build lại: tắt server cũ trước (`pkill -f next-server`), không thì trang mất CSS (server cũ giữ tên file CSS của bản build trước).

- **Trang dài cần ngưỡng tuyệt đối (PR #16).** Trang Colors cao gần 9.000 px: ngưỡng 0,5% điểm ảnh bằng hàng chục nghìn điểm, lọt cả một ô màu; ngưỡng màu 0,02 lọt một bậc màu (neutral-50 sang 100 lệch khoảng 2%). Trang token dùng ngưỡng màu 0, tối đa 100 điểm ảnh; thử bằng cách đổi một token một bậc, và cho CI chạy hai lần trên cùng commit để chắc không đỏ ngẫu nhiên.
- **Ảnh so lúc khớp lúc lệch: đo trên CI, đừng đoán (backdrop-blur, 13/12/2026).** Ảnh focus Icon button group (mục On media) lệch 51 điểm ảnh ở mép cong vòng focus, chạy lại thì xanh. Trên máy cloud chụp 72 lần đều giống hệt, nên không tái hiện được tại chỗ. Giả thuyết đầu (máy CI khác loại chip) sai: PR thử nghiệm #34 chạy 6 máy song song, mỗi máy chụp 5 lần, có blur thì 2-3 ảnh khác nhau ngay trên một máy; tắt `backdrop-filter` thì 30/30 giống hệt. Cách sửa: `open()` trong `tests/visual.spec.ts` tắt `backdrop-filter` khi chụp, giữ nguyên ngưỡng. Mẫu thử nghiệm: workflow tạm có `strategy.matrix`, in `lscpu` và mã md5 ảnh, PR nháp rồi đóng.
- **Dữ liệu chỉ đọc được qua MCP Figma thì lưu bản chụp vào repo để CI kiểm (figma:links, 13/12/2026).** Repo không có token Figma nên CI không gọi thẳng được. Cách làm: đoạn quét (`figma:scan`) trả thêm mảng dữ liệu cần kiểm, Claude chép vào một file JSON có `scannedAt` (`docs/figma-doc-links.json`), script Node so file đó với code (`pnpm figma:links`). Phân hai mức: lỗi làm hỏng thật (link 404) thì CI dừng; lệch còn chạy được (link cũ có redirect) thì chỉ cảnh báo, để CI không đỏ vì việc đang chờ Linh duyệt. Dùng lại được cho việc khác, ví dụ kiểm dòng "Code:" khớp tên component trong `registry.json`. Nhược điểm: bản chụp cũ dần nếu quên quét, nên A9 bước 1 ghi rõ phải cập nhật sau mỗi lần quét.
- **`getByRole` tìm tên theo kiểu "chứa", không phải "bằng" (13/12/2026).** `getByRole("tab", { name: "npm" })` khớp cả tab "pnpm" nên Playwright báo strict mode violation. Tên ngắn hoặc là một phần của tên khác (npm, pnpm; Save, Save all; Badge, Count badge) thì thêm `exact: true`.
- **Thêm khối vào mục có sẵn thì rà lại test tìm "khối đầu tiên" trong mục đó (13/12/2026).** Mục Installation thêm khối lệnh cài làm test nút Chép code bấm trúng hai nút. Test nên chọn mục ít đổi (Usage) và ghi `.first()` có chủ đích.
- **Chứng minh test bắt được lỗi trước khi tin nó (PR #13).** Dựng lại lỗi thật (mask cũ) rồi chạy: lần đầu 28/29 test vẫn xanh. Ngưỡng màu mặc định của Playwright (0,2) bỏ qua lỗi chỉ lệch màu nhẹ; hạ xuống 0,02 thì 27/29 đỏ. Lỗi chỉ hiện ở hover, focus, active: ép trạng thái cho cả mục bằng DevTools (`CSS.forcePseudoState`).
- **Ảnh gốc phải chụp trên máy CI.** Máy cloud (Chromium 158) và CI (Chromium 160, font Ubuntu) vẽ chữ lệch khoảng 6% điểm ảnh. Phần so ảnh chỉ chạy khi có `CI`; ảnh gốc lấy từ artifact CI bằng `pnpm test:visual:from-ci <PR>`, xem tận mắt rồi mới commit.
- **So với Figma cùng tỉ lệ, cùng nền.** Ma trận 16 dòng × 5 trạng thái, mỗi dòng 72 px, nền giống Figma (nền đậm cho overlay) giúp thấy lệch ngay; lỗi viền overlay được phát hiện nhờ bước này, không phải nhờ test.
- **Cài thử trong dự án trống (smoke test) trước khi nói "cài được".** `create-next-app` → `components.json` có `registries: { "@healing": "http://localhost:<cổng>/r/{name}.json" }` → `python3 -m http.server` trong `public/` → `npx shadcn add @healing/button` → import token vào `globals.css` → `pnpm build` → chụp. shadcn tự đổi import `@/registry/healing/...` sang alias của dự án.

- **Script có server HTTP trong cùng tiến trình thì không gọi lệnh đồng bộ (registry-smoke).** `execFileSync` chặn vòng sự kiện nên server registry không trả lời, `shadcn add` treo không báo lỗi. Dùng `spawn` bọc Promise.
- **`shadcn build` không xoá file cũ trong `public/r`.** Bỏ một item khỏi `registry.json` thì file JSON cũ vẫn còn ở máy (CI sạch nên không sao); kiểm tra cục bộ thì xoá `public/r` trước.
- **`spawn` server rồi `kill()` chỉ tắt pnpm, next-server con vẫn chạy và giữ cổng;** lần sau chụp nhầm bản build cũ. Dùng `detached: true` và `process.kill(-pid)`; kiểm cổng trống trước khi chạy.
- **So ảnh không bắt được chi tiết nhỏ.** Đổi màu chấm 6 px (Badge group FB-26) lệch dưới 0,5% điểm ảnh nên CI vẫn xanh. Chi tiết nhỏ mà quan trọng (màu chấm, icon) kiểm thêm bằng test hành vi (class, màu tính ra).

- **`figma.spec.editContent` nhận mảng `edits` (13/12/2026).** Đúng: `editContent({ specNodeId, edits: [{ oldText, newText }] })` (hoặc `{ pattern: "/…/g", newText }`); `oldString`, `newString` báo lỗi "Required value missing at .edits". Lấy nguyên dòng cũ bằng `getContent` rồi thay, để `oldText` khớp đúng một chỗ.
- **Đổi tên set hàng loạt trong Figma (CS-031, CS-032):** đổi `name` không làm đứt instance (instance gắn ID). Làm một lệnh: đổi tên, thêm dòng "Tên khác: …" cuối description (luật tên 4), đổi khung section và `Examples · <tên>` cùng tên; rồi quét description toàn file bằng regex có ranh giới chữ (tên dài trước, ví dụ "Progress steps" trước "Progress step"), chỉ sửa phần trước dòng "Tên khác". Quét toàn file thì chia page thành hai nửa, một lệnh quá nặng sẽ lỗi.
- **`getInstancesAsync()` chỉ đếm instance trên page đã nạp.** Đếm trước, sau phải cùng điều kiện: nạp hết page (`page.loadAsync()`) trước khi đếm, nếu không số sau lệnh quét toàn file sẽ cao hơn số trước dù không tạo instance nào (Tab 787 thành 818).

- **indexEngine lấy nhóm từ page ❖ đứng trước.** Gom page thành khối A-Z thì phải ghi nhóm từng page ở `hl.index/group` (đã vá engine 13/12/2026); page component mới phải ghi key này trước khi chạy collect.
- **Sắp thứ tự 70 page trong một lệnh `use_figma` có thể báo quá 60 giây nhưng vẫn chạy xong.** Đọc lại danh sách page trước khi chạy lại (lệnh đọc ngay sau cũng có thể quá thời gian khi lệnh trước còn chạy).

- **`max-h-none` ra 0 px:** token `--spacing-none` chiếm class `max-h-none`, `max-w-none` (như cỡ áo `max-w-xs`). Dùng `max-h-[none]`; check:rules đã chặn. Sidebar docs từng cao 0 vì lỗi này.
- **Test Playwright ở máy cloud dùng lại server cũ** (`reuseExistingServer`): sau `pnpm build` phải tắt `next-server` cũ (`pkill -f next-server`), nếu không test chạy trên bản build trước.

## GitHub, quyền, phiên cloud

- **Proxy chặn GraphQL:** dùng REST (`gh api repos/...`); PR nháp sang ready: `POST .../pulls/<n>/ccr/ready_for_review`. Xoá nhánh remote, đổi Settings repo: Linh làm tay.
- **`git fetch` có lúc không cập nhật `origin/main`.** Dùng refspec rõ: `git fetch origin +refs/heads/main:refs/remotes/origin/main`, rồi kiểm tra SHA bằng `gh api repos/.../commits/main`.
- **Vercel Hobby hết 100 deploy/ngày: gộp PR xếp chồng.** Giới hạn chặn ngay lúc tạo deployment, trước `ignoreCommand`, nên commit chỉ đổi docs vẫn tốn lượt khi đã hết. Khi có chuỗi PR xếp chồng (#24, #25, #26): chờ PR trên cùng có Vercel xanh, đổi base của nó sang `main`, squash merge một lần, đóng các PR dưới kèm ghi chú "đã gộp vào #N". Một lượt deploy thay vì ba.
- **PR xếp chồng + squash merge.** Sau khi PR gốc merge, PR kế tiếp báo "dirty". Gộp main vào nhánh, giữ phía nhánh (nhánh là tập cha), kiểm tra diff so với head trước khi gộp bằng 0 dòng, chờ CI rồi mới merge tiếp.
- **Nối lại nhánh xếp chồng ngay sau mỗi lần merge (13/12/2026, #32).** Cách gọn hơn gộp main: `git rebase --onto origin/main <sha đầu cũ của PR vừa merge> <nhánh>` chỉ chuyển commit riêng của nhánh, không xung đột với bản squash. Nhánh cũ đã bị xoá thì dùng sha đầu PR ghi trong PR. Sau khi nối, chạy lại typecheck và build: PR khác merge vào main trong lúc chờ có thể vênh với nhánh (trang chủ #31 dùng `DOCS_NAV` có `href` bắt buộc, 3a đổi thành không bắt buộc cho mục Coming soon). Nối ngay sau mỗi lần merge thì xung đột nhỏ, dồn cuối thì chồng nhiều lớp. Thư mục làm việc tạm (worktree) ngoài repo: chạy `pnpm install --prefer-offline` trong đó, không symlink `node_modules` (Turbopack không build file ngoài thư mục gốc).
- **Lệnh merge bị bộ kiểm tra tự động chặn** khi Linh chưa nói rõ trong chat. Đã có `.claude/settings.json` (PR #14) cho phép merge, ready, đẩy nhánh `claude/*`. Claude không tự cấp quyền cho mình: soạn PR, Linh merge.

## Cách làm việc với Linh

- "Duyệt tất cả theo đề xuất của bạn" = làm hết mục "Đề xuất thêm" gần nhất. Mục nào cần Linh (publish Figma, phát hành gói icon, Settings GitHub) thì nói rõ là của Linh, kèm link.
- Báo cáo tách rõ: đã xong và đã kiểm tra, chưa thử thật, bị chặn và vì sao. Không nói "xong" trước khi đọc lại bằng lệnh riêng hoặc chụp ảnh.
- Thứ cần nhìn bằng mắt: làm trang duyệt (artifact) có Ổn / Cần sửa, Copy kết quả; không bắt Linh đọc diff.
- Gói `@healing-icons/react` do Linh phát hành: thiếu icon thì đề xuất SVG (khung 18, nét 1,5), không tự vẽ, không dùng bộ khác.
- **Không hẹn giờ để chờ khi lý do chờ đã hết (13/12/2026).** Chuỗi PR được hẹn 22:01 vì Vercel hết lượt deploy; sau khi tắt preview cho nhánh `claude/*`, PR chỉ cần CI, nhưng việc hẹn vẫn được sửa thêm nhiều lần mà không xem lại lý do chờ, Linh phải hỏi. Mỗi lần sửa một việc hẹn: hỏi lại "lý do chờ còn không"; hết thì làm ngay và tắt việc hẹn.
