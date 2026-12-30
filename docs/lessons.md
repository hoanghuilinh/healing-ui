# Bài học

Kinh nghiệm rút ra khi làm Healing UI (Figma sang code), để phiên sau không lặp lại sai sót. Đọc sau `docs/HANDOFF.md` khi mở phiên. Mỗi mục: chuyện gì xảy ra, cách làm đúng. Bài học mới ghi thêm vào đúng nhóm, mới nhất ở trên cùng nhóm.

## Figma (Plugin API qua MCP `use_figma`)

- **Đọc viền trước khi chép đệm (30/12/2026).** Khung có `strokesIncludedInLayout` tắt (phần lớn set) thì viền nằm trong đệm, mã phải trừ viền; bật thì viền cộng thêm (Kbd). Đường kẻ dọc rộng 0 trong bố cục Figma, còn trong mã chiếm 1 px. Lệch đều 1 hay 2 px ở component nhỏ gần như luôn là viền, đừng đổ cho font.
- **Phóng to chỗ hai phần chạm nhau (30/12/2026).** Số đo và ảnh cỡ thật không cho thấy đường nối của Steps nằm trên vòng tròn của bước đang làm, cả ở Figma lẫn ở mã. Thứ gì có bóng, vòng focus, viền ngoài đứng cạnh thứ khác thì chụp ở tỉ lệ 8 rồi nhìn; phần nào khớp Figma mà vẫn xấu thì sửa cả hai bên.
- **Một biến thể không nói thay cả set.** Đệm và khe đổi theo size, type, trạng thái: đọc đúng ô đang so. Ngưỡng 2,6 px đặt cho bề rộng chữ đã che lệch 1 đến 2 px ở Tag, Menubar, Tabs nhiều tuần; so khe thì dùng ngưỡng 0,7 px.
- **Biến thể mobile trong các set block vẫn ở mode Breakpoint desktop**: style tên Display md nhưng nhìn thấy là 36 px. Lấy cỡ nhìn thấy, đừng dịch theo tên style.
- **Sửa khung block hay sửa mã?** Component lồng trong khung block mang chỗ đè cũ thì bộ gốc đúng, sửa khung. Khung đứng lệch tâm đúng nửa một số tròn thường là sót lại của cỡ khung cũ. Khung desktop và mobile của cùng một type trái nhau thì theo các khung còn lại.
- **Ghi xong phải nhìn ảnh.** `setRangeFontName` tháo text style của đoạn chữ (đặt lại bằng `setRangeTextStyleIdAsync`); `resize` không có tác dụng trên instance nằm trong instance; đổi bề rộng khung có ảnh thì ảnh bị cắt mép khác đi; bản Tabs ngang giữ bề rộng cũ vì Scroll area bên trong đặt FILL.
- **Chụp cả component set một lần rồi cắt theo toạ độ từng biến thể**: 43 lần chụp ra đủ 869 khung block, không phải gọi 869 lần. Cỡ nửa là đủ để so từng dòng chữ.
- Khớp Figma tuyệt đối có thể chép luôn chỗ yếu của bản vẽ: thẻ trắng không viền nằm trên màn hình trắng. So xong thì nhìn lại bằng mắt của khách.
- Đọc icon lồng trong khung: gom hết cỡ, tên, cha của từng layer trong một vòng đồng bộ trước, rồi mới `await getMainComponentAsync()`. Đọc cha hay cỡ sau một `await` trong cùng vòng lặp thì gần như ra rỗng. Tên icon là tên main component, tên layer chỉ là "base icon", "placeholder" (30/12/2026).
- **Mặc định `use_figma` bỏ qua mọi thứ nằm trong instance đang ẩn (30/12/2026).** Ô icon của Button, Link, Input đều ẩn sẵn, nên các lần đọc trước báo "khớp Figma" mà không hề thấy icon: 15 loại component có màu icon lệch suốt hai tuần. Đọc màu, cỡ của phần ẩn thì đặt `figma.skipInvisibleInstanceChildren = false` ở dòng đầu, và đếm xem có thấy đủ ô icon không trước khi kết luận.
  - Đọc nhanh: `variant.findAllWithCriteria({ types: ["INSTANCE"] })`, chỉ một cỡ, 3 đến 12 set mỗi lệnh, tự dừng sau 18 giây.
  - Ghi vào biến thể mặc định của set có nhiều instance thì lệnh báo quá 60 giây dù đã ghi xong: đọc lại trước khi chạy lại. Các biến thể khác thì 12 biến thể mất khoảng 15 giây.
- **Bản chụp Figma trong kho phải quét lại sau mỗi đợt thêm component (23/12/2026).** `docs/figma-doc-links.json` đứng ở 16/12 trong khi có thêm 23 link mới, nên `figma:links` không kiểm được các link đó. Quét bằng `scripts/figma/scan-all.js`, chia trang thành ba lệnh chạy cùng lúc (0 đến 60, 60 đến 108, còn lại) để không quá 60 giây; ghi lại đúng kiểu mỗi mục một dòng để diff dễ đọc.
- **Hình minh hoạ biểu đồ trong Figma cũng có thể sai số.** 10 trên 17 set có chỗ hình không khớp số (Sankey mỗi cột một tỉ lệ, nhãn Histogram lệch mép cột, chú thích Waterfall khác màu cột). Dựng code theo số liệu, không chép hình; chỗ lệch thì ghi FB rồi sửa Figma.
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

- **Thẻ cạnh nhau có nút ở giữa thẻ: cho thẻ mượn hàng của lưới ngoài (30/12/2026).** `grid-rows-subgrid` cộng `row-span-N`, `gap-0`. Thẻ nào bắt đầu ở hàng hai thì mọi thẻ phải có `row-start`; để một thẻ tự xếp là lưới đẩy nó sang cột cuối, kể cả khi trong mã nó đứng giữa.
- **SVG tự vẽ phải có `fill="none"` ở thẻ `svg`**, không thì hình chỉ có nét bị tô đen. Đổi logo sang một màu thì tách hai luật: hình có `stroke` chỉ đổi `stroke`, hình còn lại đổi `fill`. Nhìn cả giao diện tối và nền brand, ở nền sáng lỗi này không lộ.
- **Khung có `aspect-ratio` nằm trong hàng flex cần `items-start`**, không thì bị kéo cao bằng hàng và hình bên trong méo. Hai nửa `flex-1` mà một bên có đệm thì không bằng nhau: dùng lưới hai cột.
- **Màn hình mẫu trong khung máy là một tấm ảnh**: vẽ bằng SVG ở cỡ thật của ảnh gốc rồi co cả tấm. Dựng bằng HTML thì chữ, khe, viền co lệch nhau.
- `:last-child` hỏng khi sau nó còn một dòng chữ ẩn cho trình đọc màn hình: viết theo anh em, ví dụ `has-[>[data-slot=label]~[data-slot=badge]]:pe-xs`.
- **`[&_svg]:…` chạm tới icon của mọi component nằm bên trong (30/12/2026).** Badge trong tab phình icon từ 12 lên 16 px, dấu tích của Checkbox trong ô nhập thành xám, Featured icon trên Card brand thành trắng trên nền nhạt. Khung chỉ đặt màu, cỡ cho icon của chính nó: `[&_:where(svg:not(&_[data-slot]:not(<phần riêng>,&)_svg))]:size-4` (B31). `check:rules` mục `icon-scope` giữ luật này.
  - `:where` để className của nơi dùng luôn thắng; `&` ở cuối danh sách để hai khung cùng kiểu lồng nhau không loại trừ lẫn nhau.
  - Bốn lần sửa đầu đều có chỗ sai mà đọc mã không thấy (mũi tên giữa hai phím phình ra, khung lồng khung mất cỡ, con mắt mật khẩu không đổi màu). Đặt thử từng component vào từng khung rồi đo mới lộ ra.
- **`cva` chỉ nối chuỗi class, không gộp (30/12/2026).** `buttonVariants({ hierarchy: "secondary", tone: "danger" })` trả về cả `text-secondary` lẫn `text-error-primary`; class nào đứng sau trong tệp CSS thì thắng, nên link đỏ thành link xám. Hàm `…Variants` được export thì bọc `cn(…)`; `tests/variant-classes.spec.ts` gọi mọi tổ hợp và báo khi có hai class cùng loại.
- **Trục chủ đề phải thử bằng cách đo mọi chữ trên trang (30/12/2026):** hai bộ font có font tiêu đề riêng (Fraunces, Bricolage Grotesque) không đổi được tiêu đề nào, vì 300 tệp dùng cỡ `text-display-*` mà không tệp nào đặt font, còn bài thử của trang Create chỉ xem thuộc tính `data-font` có gắn không. Bật từng giá trị của một trục rồi đọc `getComputedStyle` của từng đoạn chữ nhìn thấy, so với style cùng cỡ trong Figma.
- **Cách giao tệp của registry phải thử ở mọi kiểu dự án shadcn hỗ trợ (30/12/2026).** Cài vào một dự án Next.js thì cái gì cũng đúng, nên suốt hai tuần không ai thấy component không biên dịch được trong monorepo. Đổi loại tệp, đuôi tệp, alias hay mục `base` thì cài thật rồi biên dịch ở đủ năm kiểu: Next.js, Vite, monorepo (npm và pnpm), JavaScript (`"tsx": false`), alias `#components/*`.
  - CLI đặt từng tệp theo alias của app: khuôn monorepo của shadcn để `"lib": "@/lib"` nên hàm dùng chung vào app, component vào gói `ui`. Sidebar của chính shadcn cũng gãy vì vậy.
  - Khuôn đó chỉ mở `./lib/*` tới `.ts`, `./components/*` tới `.tsx`: đuôi tệp là một phần của cách giao.
  - Tệp CSS chỉ được là `registry:file`: loại khác thì dự án `"tsx": false` đọc nó như mã JSX và dừng cài.
  - Lệnh `init` chạy trong app của monorepo có sẵn thì dừng vì không thấy Tailwind ở đó; hướng dẫn cho dự án đã có phải đi đường khai báo registry.
  - pnpm không cho app dùng nhờ gói của `packages/ui`, npm thì có: thử bằng npm là chưa đủ.
- **Token mới trùng tên với một thang có sẵn của Tailwind thì so CSS sinh ra với Tailwind gốc (30/12/2026).** `--spacing-md` làm `max-w-md` rộng 8 px, `--spacing-none` làm `leading-none` bằng 0: class vẫn hợp lệ, không công cụ nào báo, chỉ có mắt người thấy chữ dồn một cột. Luật `tailwind-names` so mọi class có sẵn.
- **Việc chạy song song thì kết quả phải xếp lại theo thứ tự gốc (29/12/2026).** Bộ sinh Markdown đọc các mục của trang cùng lúc rồi ghi vào một `Map`: `Map` giữ thứ tự ghi, tức thứ tự xong, nên RSS lộn mục. `Promise.all` chỉ giữ thứ tự của mảng trả về, không giữ thứ tự của việc làm bên trong.
- **So với shadcn thì so cả khung trang, không chỉ nội dung (30/12/2026).** Cột "On This Page" có ở mọi trang docs của shadcn, còn ở đây chỉ trang component có; mỗi trang nhìn riêng thì vẫn ổn nên không ai thấy thiếu.
- **Ô nhập trong form: những chỗ trình duyệt, React và Base UI không khớp nhau (29/12/2026).**
  - Form nhập lại thì trình duyệt chỉ đưa ô của chính nó về đầu: ô ẩn của Checkbox, Radio đổi mà hình bên ngoài đứng yên. Kiểm cả thứ đang hiện lẫn thứ form gửi đi.
  - Giá trị trả về khi nhập lại bị Base UI coi là người dùng vừa sửa (nó so theo tham chiếu, mảng mới cùng nội dung cũng là khác), nên báo "thiếu" ngay dưới lời cảm ơn.
  - Đặt `ref` vào ô ẩn của Select là nó thành ô chữ thật, trình quản lý mật khẩu sẽ đọc tới. `Field.Control` nằm trong một component khác của Base UI nhận `name` của Field thêm lần nữa: Combobox gửi cả nhãn lẫn giá trị.
  - Ô số của Base UI không nhận giá trị từ ngoài khi đang gõ dở. `useEditorState` của Tiptap không biết editor cho tới giao dịch đầu tiên.
  - Ô có tên trong form thành thuộc tính của phần tử form: ô tên `reset` che mất `form.reset()`.
- **Ô hiện chữ đang gõ dở thì không mang `name` của form (29/12/2026).** Color input mang `name` ở ô chữ, nên gõ "zzz" là form gửi đi "zzz". Ô ẩn mang giá trị đã đọc được, ô chữ chỉ báo lỗi.
- **`{error && "…"}` cho ra `false`, không phải `undefined` (29/12/2026).** `children ?? câuMặcĐịnh` không bắt được: còn lại một dòng lỗi chỉ có icon. Kiểm có chữ hay không, đừng kiểm có truyền hay không.
- **Viền đỏ thì phải có câu giải thích cùng lúc (29/12/2026).** Ô ngày, giờ, màu tự đỏ khi rời ô, còn câu nêu cách gõ đúng thì chờ tới lúc gửi form.
- **Chặn gửi thì người dùng phải thấy lý do (29/12/2026).** Mẫu chặn form viết lần đầu hỏi mọi ô có `customError`: khoảng ngày bắt buộc mới chọn một đầu cũng bị chặn, mà không dòng nào nói vì sao. Chỉ chặn vì ô đang đỏ, phần còn lại để thư viện form kiểm và nói.
- **Hẹn giờ 0 ms vẫn tới sau cú click (29/12/2026).** Ngón tay chạm vào nút: trình duyệt phát mousedown (focus rời ô), mouseup, click liền một mạch, `setTimeout(0)` chưa kịp chạy. Ô báo "đã rời" sau khi nút Nhập lại đã xoá form, và câu lỗi hiện lên trên form trống.
- **Khung nổi có đang đóng không: hỏi trạng thái có ngay, ở phần tử ngoài cùng (29/12/2026).** `data-ending-style` của Base UI có khung tới trễ một lần vẽ (Combobox có nút mở, ô màu của Inline field): trên Safari Esc giữa lúc gõ mã màu thành "ghi" dù đã có hàm chặn. `data-closed` có ngay, nhưng khối thu gọn trong khung còn mở cũng mang. Dùng `isClosing` của `lib/tab-stops`.
- **Cột bảng rộng theo phần trăm chỉ đặt từ tablet (29/12/2026).** `w-[30%]` trên điện thoại còn khoảng 100 px, tên component bị bẻ giữa chữ.
- **Component nhận nội dung của người khác thì thử bằng nội dung thật (29/12/2026):** hai đoạn văn, một danh sách, một liên kết viết bằng thẻ `a` trần. Trang mẫu nào cũng chỉ có một câu ngắn nên không ai thấy các đoạn trong Accordion, Alert, Dialog dính liền nhau, liên kết trông như chữ thường. shadcn đã có hai luật đó từ trước.
- **Cụm Charts (23/12/2026), những chỗ dễ sai khi vẽ biểu đồ:**
  - Recharts 3 vẽ theo lớp z-index, không theo thứ tự trong JSX: con trỏ ở lớp 200 nên nền hover đè lên hình tự vẽ. Hình tự vẽ (hộp, nến, đường nối) bọc trong `PlotLayer` của `cartesian-frame`.
  - Không rải `{...sector}` hay `{...props}` của Recharts vào phần tử: dữ liệu của người dùng lẫn trong đó, có khoá `key` thì React báo lỗi. Chỉ truyền thuộc tính cần.
  - Nét không đổi khi SVG co giãn: `vectorEffect` phải là thuộc tính trên chính hình; đặt bằng class thì không áp cho hình dùng qua `<use>`. Ghép nhiều path thành một thì `m` đầu mỗi path phải đổi thành `M` toạ độ tuyệt đối.
  - Prop hỏng âm thầm: `highlight` của Bar chart, Combo chart không làm mờ gì từ lúc phát hành vì không có demo và test nào dùng. Mỗi prop phải có một demo hoặc một test chạm tới.
  - Chữ trong biểu đồ (Total, No data, Target) gom một bộ (`chart-labels`) thay vì mỗi component một prop: dịch một lần, dùng cho mọi loại.
  - Esc đóng tooltip phải nghe ở `window`, không nghe trên khung biểu đồ: người rê chuột không có focus trong biểu đồ (WCAG 1.4.13). Nghe ở pha capture và `stopPropagation` để Dialog bên ngoài không đóng theo.
- **Tên của nút có chữ trang trí (23/12/2026).** Nút đặt tên bằng `aria-label`, `aria-labelledby` mà bên trong có chữ `aria-hidden` (chữ viết tắt của Avatar) thì axe báo `label-content-name-mismatch`: chữ nhìn thấy không nằm trong tên. Để nút lấy tên từ nội dung, phần nhãn thêm bằng `<span className="sr-only">`.
- Sửa file bằng Python `str.replace` thay mọi chỗ trùng: chuỗi import trong khối code mẫu (CODE) cũng bị sửa. Dùng `count==1` trước khi thay, hoặc thay với tham số 1.
- Trang foundations đọc thẳng file token lúc build (`src/lib/css-tokens.ts`, server component, `node:fs`) để khỏi khai báo tay; thanh mẫu dài đặt `absolute` trong ô có `overflow-hidden` để không đẩy rộng bảng.

- **Trang cuộn ngang ở 320, 768, 1024 (22/12/2026): 58 trang tràn mà không test nào báo, vì chỉ chụp ở 1280 và 375.** Nguyên nhân hay gặp, xếp theo số lần:
  - `<input>` có `flex-1 min-w-0` vẫn làm cha rộng tối thiểu khoảng 20 ký tự (190 tới 230 px). Thêm `w-full`: phần trăm được phép co nên cha tính bề rộng tối thiểu là 0, hình không đổi. Ô rộng theo nội dung (`flex-none`, `field-sizing-content`) thì phải `w-auto`, nếu không ô chiếm hết hàng.
  - Bề rộng cột chép từ khung Figma 1440 (588, 768, 1024) đặt cứng từ `desktop:`. Mốc `desktop` của Healing là 1024 nên thiếu hơn 200 px. Dùng `flex-1` hoặc `max-w-[...]`, không dùng `w-[...]`; nhóm flex rộng cố định cần thêm `min-w-0` mới co.
  - Hàng tab, hàng bước, dòng thời gian không có khung cuộn riêng. Khung cuộn cắt mất `--shadow-focus-ring` (4 px ngoài phần tử), nên khi cuộn đổi vòng focus thành `outline` phía trong.
  - `whitespace-nowrap` cộng `shrink-0` trong demo và footer: chỉ đặt từ `tablet:`.
  - Test giữ: `tests/reflow.spec.ts` mở mọi trang ở 5 bề ngang. Block mới, trang mới tự có trong danh sách.
- **Trang không cuộn ngang chưa chắc đã đúng: section có `overflow-hidden` thì chữ bị cắt mất (22/12/2026).** `features-21`, `features-22` mất cả cột phải ở 1024 px, 5 block khác mất chữ ở 320 px mà phép đo cuộn ngang không thấy. Vì vậy `reflow.spec.ts` đo thêm chữ nào lòi khỏi khung cắt. Nguyên nhân hay gặp:
  - `grid` không khai số cột thì cột tự rộng theo phần tử rộng nhất (ảnh mockup 343 px kéo chữ ra ngoài). Luôn ghi `grid-cols-1` khi trong lưới có phần tử rộng cố định.
  - Ba cột chép cứng từ Figma (`332px 448px 332px`) chỉ đủ chỗ từ 1280. Dùng cùng tỉ lệ: `minmax(0,332fr)_minmax(0,448fr)_minmax(0,332fr)`: ở 1280 đúng như Figma, hẹp hơn thì co đều.
  - Số cột phụ thuộc chỗ thật chứ không phụ thuộc màn hình (có thanh bên 280 px) thì dùng container query (`@container`, `@4xl:grid-cols-4`).
  - Bảng trên điện thoại: đặt `min-w` cho cột chữ, để bảng cuộn trong khung của nó; không có `min-w` thì cột bị ép còn vài ký tự một dòng.
- **Khi chữ đếm trang thiếu chỗ thì đổi nút, đừng cho chữ xuống dòng.** Cho "Page 1 of 10" co được làm nó gãy 3 dòng ở trang so với Figma. Đúng theo Figma mobile: nút chữ đổi sang nút icon, chữ giữ một dòng. Đổi component dùng chung thì xem lại cả trang `/review`.
- **Canh ô chọn với dòng chữ đầu của nhãn dài: dùng `items-baseline` và một ký tự vô hình trong ô.** Ô không có chữ nên trình duyệt lấy đáy ô làm chân chữ; thêm `before:content-['x'] before:invisible before:w-0` cùng cỡ chữ với nhãn thì ô ngang giữa dòng đầu ở mọi cỡ, nhãn một dòng không dịch. Cách `items-start` cộng lề 2 px chỉ đúng khi ô và nhãn cùng cỡ.
- **Block có Checkbox `md` phải đi với `FieldLabel size="md"`.** 6 block Contact chép thiếu nên chữ 14 px trong khi Figma 16 px: khi dựng block, đọc cỡ chữ của chính instance trong Figma, không dựa vào mặc định của component.

- **Shorthand CSS đặt lại các longhand (PR #12).** `mask: a content-box, b` đặt lại `mask-composite` về `add`, nên `before:[mask-composite:exclude]` đứng trước bị mất, gradient viền phủ kín nút overlay. Cách đúng: viết longhand (`mask-image`, `mask-clip`, `mask-composite`); nghi ngờ thì đọc `getComputedStyle(el, "::before")`. Giá trị nhiều lớp trả dạng `"exclude, exclude"`.
- **Base UI đặt `data-disabled` khi loading.** Nút loading bị mờ như disabled. Thêm `data-loading` và dùng `data-disabled:not-data-loading:opacity-50`; `focusableWhenDisabled` khi loading, `aria-labelledby` trỏ vào chữ đang đổi.
- **Hàm gọi từ server không được nằm trong file `"use client"`.** `buttonVariants()` gọi ở trang server báo lỗi prerender. Tách style ra file không có `"use client"` (`button-variants.tsx`).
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

- **Base UI `Field.Error` không hiện chỉ nhờ prop `invalid` của Root (Field, 14/12/2026).** Nó chỉ hiện khi validity gốc sai, có lỗi form, hoặc `match`. FieldError của mình truyền `match={true}` khi context Field có `invalid`.
- **`aria-describedby` vẫn đọc phần tử `display:none`.** Ẩn mô tả bằng CSS (`group-has`) thì trình đọc màn hình vẫn đọc; phải bỏ khỏi DOM (FieldDescription trả về null khi có FieldError, đếm bằng ref callback của React 19).
- **Không đổi màu mô tả sang `text-disabled` khi Field bị tắt.** axe báo tương phản 4,17:1 ở dark mode; giữ màu mô tả, chỉ control mờ đi.

- **Class Tailwind không được ghép bằng biến (14/12/2026, Input group).** `has-[${CONTROL}:focus]:…` trong template string không sinh CSS vì Tailwind chỉ quét chữ nguyên văn trong file. Viết thẳng cả chuỗi selector (`has-[[data-slot=input-group-control]:focus]:…`).
- **Khung có phần con có nền: vẽ viền ở lớp `::after` trên cùng (14/12/2026, Input group).** Viền `inset-ring` trên chính khung bị nút segment (nền bg-primary) che. Đặt viền ở `after:absolute after:inset-0 after:z-10 after:pointer-events-none`, trạng thái đổi bằng `has-[…]:after:…`.
- **`has-disabled:` bắt cả phần tử con bị tắt (17/12/2026, Native select).** Khung bọc `<select>` có `has-disabled:opacity-50` thì option gợi ý `disabled` bên trong cũng khớp, cả ô mờ 50% và axe báo tương phản 1,96:1. Ghi rõ phần tử: `has-[select:disabled]:`.

## Kiểm thử, so ảnh
- **Chiều cao bằng nhau không nói gì về hình bên trong (30/12/2026).** Block khớp chiều cao từng pixel mà vẫn canh lề sai, đảo thứ tự nút, thiếu một thẻ, logo đặc đen, điện thoại bị ép dẹt. Thứ tự soát đáng tin: đặt ảnh cạnh ảnh, tìm từng dòng chữ của trang trong ảnh Figma, so lề và khe, sau cùng mới tới chiều cao.
- **Thấy một lỗi thì quét cả 460 block tìm lỗi cùng loại, rồi giữ phép quét thành bài thử**: `block-shapes` (hình méo, logo tô đen, hai nửa lệch), `block-tablet` (dáng điện thoại ở máy tính bảng, thẻ giá lệch nút, logo rớt lẻ).
- **Bề rộng Figma không vẽ thì phải tự mở ra nhìn**: 768 và 1024 px không có ảnh để so nên lỗi nằm im lâu nhất.
- **Vẽ thêm hình minh hoạ thì chạy `rtl-mirror` ngay, trước khi đẩy (31/12/2026).** Bốn block đỏ chỉ vì chạy muộn; hai là lỗi mã (số bị đảo thứ tự, mũi tên tăng bị lật), hai là hình đứng nguyên có chủ ý mà bài thử chưa biết. Đọc quy tắc của bài thử rồi mới gọi là lỗi.
- Bài thử chiều cao đỏ sau khi sửa giao diện: đối chiếu số mới với Figma rồi mới ghi vào bài thử. Một ca như vậy lộ ra lỗi thật (Chart card trên điện thoại cao hơn khung 32 px).
- Ca chỉ đỏ trên CI, chạy lại hàng trăm lần không gặp: cho bài thử ghi nhật ký sự kiện cạnh ảnh (`tests/event-log.ts`), để lần đỏ sau có bằng chứng. Muốn lặp lại lần phát ĐẦU TIÊN của audio, video thì gọi `load()` trước mỗi vòng.
- Bài thử chờ câu trả lời mẫu viết dần thì cho 30 giây: máy CI bận viết chậm hơn máy mình nhiều.
- Bài thử không `require()` tệp của kho qua `createRequire`: Playwright nhớ bản đã dịch theo tên tệp, bài khác cùng worker đã `import` tệp đó dạng ESM thì `require` nhận lại bản ESM và báo "Unexpected token 'export'". Chạy riêng thì xanh, chạy cả bộ mới đỏ (tái hiện: `digits` cùng `variant-classes`). Cần chạy mã của kho trong Node thì dùng `load()` của `scripts/lib/docs/load.ts` (30/12/2026).
- Trang duyệt và bài thử phải đi qua mọi size, không chỉ size mặc định: icon của Input group cỡ `sm` sai nửa tháng vì trang duyệt chỉ có `md` (30/12/2026). Đo cả 366 trang docs và trang duyệt vẫn sót Select cỡ nhỏ có icon, vì không trang nào bày đúng tổ hợp đó: phép đo trên trang phải đi kèm một lượt đọc mã, tìm luật cỡ nào không đổi theo `size`.
- Dòng tin ở trang chủ là tên mục mới nhất của trang Changelog. Tên dài làm cả cột đầu trang rộng hơn màn hình khi người đọc giãn chữ (CI bắt được ở `text-spacing`): khung chứa câu lấy từ nơi khác phải có `w-full` hoặc `max-w-full` thì dấu ba chấm mới có chỗ để làm việc (30/12/2026).
- **Nhờ người chưa biết gì làm một việc thật bằng docs, chỗ hai người cùng vấp là lỗ hổng của mình (30/12/2026).** Hai trợ lý AI dựng cùng một trang quản lý thành viên từ docs. Cả hai xong việc, nhưng cùng để hai câu lỗi giống nhau dưới ô email, cùng dùng class `font-regular` không tồn tại, cùng tự nghĩ cách đặt form trong hộp thoại. Đọc lại docs của mình nhiều lần không thấy ba chỗ này. Nhìn sang shadcn thì mẫu của họ bọc form ra ngoài phần nổi, nút gửi khi đó không thuộc form nào và bấm không có tác dụng.
- **Dựng lại ca đỏ của máy CI: làm trễ đúng bước nghi ngờ, rồi thử xem cách giữ có giữ thật không (30/12/2026).** Một ca form đỏ hai lần trong một giờ trên CI: ô không báo là người dùng đã rời đi. Ảnh chụp lúc đỏ cho thấy focus đang ở nút mở, nên nghi cú bấm giả trong bài thử (`setTimeout` rồi `button.click()`) tới sau khi phần nổi đã khép xong. Đo 60 lượt lúc máy bận: cú bấm tới trễ từ 8 tới 105 mili giây, mà phần nổi khép xong sau khoảng 100 tới 115. Cho cú bấm trễ hẳn 0,4 giây thì bài cũ đỏ mỗi lần: đúng nguyên nhân. `button.click()` không có mousedown nên focus không rời nút mở; component không sai. Bài mới giữ phần nổi ở lúc đang khép bằng một animation dài, bấm xong mới cho nó xong. Bản đầu viết thời lượng `1h`: CSS chỉ có đơn vị `s` và `ms`, trình duyệt bỏ cả dòng, bài vẫn xanh mà không giữ gì; chỉ lộ ra khi chạy lại với độ trễ 0,4 giây. Cách giữ nào cũng phải qua bước đó: cùng điều kiện, bài cũ đỏ, bài mới xanh.
- **Thứ chỉ hiện chốc lát thì xem ngay; bài thử xanh cũng phải biết vì sao xanh (30/12/2026).** CI đỏ một ca Video player trên Firefox: phim mẫu dài 12 giây, máy chậm nên phim đã hết trước lúc bài thử tới xem thanh điều khiển ẩn, mà hết phim thì thanh hiện lại là đúng. Cho phim phát lặp thì một ca khác, vốn xanh, lại đỏ: nút trên thanh đang ẩn không nhận con trỏ, bài thử cứ đứng chờ, và trước nay chỉ xanh vì phim hết. Người thật động chuột trước nên thanh hiện ra; bài thử giờ làm đúng như vậy. Nút Chép cũng thế: chữ "Đã chép" chỉ ở lại 2 giây, mà bài thử mở thêm một trang để dán rồi mới quay lại xem; xem trước, dán sau thì hết. `HARD=late` (mỗi thao tác xong nghỉ 0,7 giây) làm bản cũ của ca này đỏ 10 trên 10 lượt.
- **Đỏ ở chế độ làm khó thì đọc dòng lỗi rồi mới nói vì sao (30/12/2026).** Ca Video player bản cũ đỏ ở `late`, tôi ghi ngay là bắt lại được lỗi hết phim. Chạy cả bản đã sửa trong cùng điều kiện, mỗi bản 5 lượt: cả hai đều đỏ, vì đồng hồ 3 giây của thanh điều khiển vẫn chạy trong lúc bài thử nghỉ. Cho đồng hồ của trang đứng yên (`page.clock.pauseAt`, chỉ trôi khi bài thử cho trôi) thì cả hai đều đạt. So bản cũ với bản mới thì cùng điều kiện, nhiều lượt, và đọc dòng lỗi.
- **Lý do nêu cho một bộ máy thì đọc ở mã nguồn của bộ máy đó, và phần thêm "cho chắc" cũng phải đo (30/12/2026).** CI đỏ một ca kéo thanh video trên WebKit. Lời giải thích đầu tiên lấy từ bài của Apple về AVPlayer, mà bài ấy nói về ứng dụng, không phải về trang web: đọc mã nguồn thì WebKit trên máy Apple tự xếp hàng các lần tua, chỉ bản Linux nhận nhầm tin "xong" của chặng trước. Đo tiếp mới ra điều đáng sửa: lúc kéo, bảo tua dồn dập thì Chrome, Firefox bỏ dở từng chặng nên hình gần như đứng yên. Bản sửa đầu áp cả cho giữ phím vì nghĩ cùng lý lẽ; đo trên trình phát thật thì số hình y như cũ, nên bỏ.
- **Đo vị trí trong khung nổi cũng phải chờ khung đứng yên như lúc bấm (30/12/2026).** Lượt `freeze` trên WebKit, Firefox (gần 5.200 ca) đỏ ba ca: một ca đo mũi tên của Popover khi khung còn đang phóng to, hai ca cho 2 giây trong khi trang đứng 3 giây. Hạn chờ riêng trong bài thử để ít nhất 10 giây; đúng thì vẫn xong ngay, chỉ lúc sai mới chờ lâu.
- **Trang đứng hẳn mà máy lại nhàn: hỏi trình duyệt đang chờ gì, đừng đoán ở mã của mình (30/12/2026).** Một ca ở trang Time slot picker đứng 40 giây rồi đỏ, 4 trên 2.000 lượt. Đường tìm ra: tiến trình chỉ dùng 7% CPU nên không phải vòng lặp; `gdb` thấy luồng chính chờ vô hạn; bản ghi của Chrome (`browser.startTracing`, nhóm `cc` và `toplevel`) chỉ đúng việc cuối cùng đã chạy và việc không bao giờ tới; đọc tệp mã đó ở đúng phiên bản; cuối cùng là một trang 50 dòng ép đúng nhịp, đứng trong 2 giây ở mọi bản Chrome từ 158 tới 162. Lỗi nằm trong Chrome trên Linux: việc tô hình chạy nền xong đúng lúc máy bận thì việc kế tiếp không được gọi, chuột và phím đều không cứu được. `playwright.config.ts` tắt việc chạy nền của trình duyệt thử nên không vấp nữa. Hai lần suýt kết luận sai vì dừng sớm: "chỉ có ở bản Beta" (mới gặp ở bản đó), "đoạn mã này mới viết lại" (so chuỗi trong tệp chạy, chưa so mã nguồn).
- **Ca lúc xanh lúc đỏ: làm khó cho nó đỏ mỗi lần, đừng chạy lại cho xanh (30/12/2026).** Giữ mọi phần đã khép ở lại trang thêm 1,2 giây rồi chạy cả bộ 2.606 ca thì lộ sáu chỗ tìm phần tử trong lúc phần cũ chưa đi (hai menu, hai panel cùng lúc); trên máy nhanh cả sáu đều xanh. Cách làm khó phải giữ nguyên chuyển động thật: bản đầu ghi đè `transition` nên sáu ca Accordion đỏ oan, bản sau thêm một animation không đổi hình thì Base UI vẫn chờ mà component không khác gì. Công cụ: `tests/hard-mode.ts`.
- **Thử đổi cỡ cửa sổ thì xem cả thứ tính theo cửa sổ, không chỉ xem khung có hiện ra (30/12/2026).** Cột "Trên trang này" có ca thử từ 1279 lên 1280 px, nhưng chỉ xem cột có hiện; bỏ phần nghe `resize` đi thì cột hiện mà không đánh dấu mục nào, bài thử vẫn xanh. Đổi bề rộng không kèm sự kiện `scroll` (đo 13 lần ở Chromium, từ 390 tới 1400 px: không lần nào), nên phần tính theo chỗ cuộn phải tự nghe `resize`.
- **Danh sách rút từ mã nguồn thì so với trang đang hiện (30/12/2026).** `mapping:build` đọc các `Section` theo thứ tự trong tệp; một mục của trang Colors nằm trong component con viết phía trên nên đứng sai chỗ. `tests/page-toc.ts` so danh sách với tiêu đề thật của mọi trang docs.
- **Nói về thư viện của người khác thì chạy thử trên thư viện thật (29/12/2026).** Suýt đưa vào docs rằng `form.reset(value)` của TanStack Form giữ chữ vừa lưu (nó về giá trị cũ, trừ khi `defaultValues` nằm trong state). Mẫu mã cũng vậy: kiểu rút gọn trong repo chỉ chép lại, bản kiểm thật là gói thật ở dự án thử ngoài repo. `v.string()` của Formisch nhận cả ô chưa chọn, phải dùng danh sách cố định.
- **Việc đụng tới focus thì thử cả với cách trả lời của Safari, và đứng ở ô chữ trong phần nổi (29/12/2026).** Đo trên Chromium thấy 38 loại ô đều báo rời đúng một lần; CI trên WebKit đỏ một loại, còn cho Chromium trả lời như Safari (`tests/safari-engine.ts`, chạy một phút) rồi đứng ở ô chữ thì lộ bảy loại. Base UI có nhánh riêng cho Safari, đọc mã của nó trước khi kết luận.
- **Thử cả bằng `tap()`, không chỉ `click()` (29/12/2026).** Mười lăm loại ô báo rời đi sau cú chạm vào nút Nhập lại; bấm chuột có quãng dừng giữa nhấn và nhả nên không lộ.
- **So "ô hiện gì" thì đọc cả tên đọc (`aria-label`), không chỉ chữ (29/12/2026).** Ô màu, ngôi sao không có chữ nào.
- **Đang chạy test thì không sửa tệp mà test nhập vào (29/12/2026)**, kể cả `src/lib/site.ts`: gặp một ca đỏ là tiến trình test khởi động lại và đọc bản đang sửa dở.
- **Thả Wheel picker là cột còn trôi (29/12/2026).** Đứng yên 120 ms trước khi nhả chuột, và chờ cột dừng hẳn rồi mới đọc giá trị.
- **Ca chạy sát giới hạn thời gian thì ghi `test.slow()` kèm số đo (29/12/2026).** Máy CI chậm hơn một chút là đỏ, dù mã không sai.
- **Nhiều trang cùng hỏng một lúc thì xem máy có đứng hình không trước khi trách trang (29/12/2026).** Bốn bài viết in bằng Firefox mất phần cuối, cả bốn xong cùng một giây, ngay sau một quãng máy đứng 23 giây. Firefox có [đồng hồ canh 10 giây](https://github.com/mozilla-firefox/firefox/blob/main/layout/printing/nsPagePrintTimer.cpp): quá hạn thì bỏ dở bản in mà vẫn báo xong. In lại 66 lần đều đủ chữ. Đừng sửa mã, build hay chạy việc nặng bên cạnh một lượt in.
- **Viết con số thì đếm lại đã (29/12/2026).** "Mọi ca in đều đỏ trên bản cũ" chạy thật ra 142 trên 145; "mười mẫu email cao bằng Figma" thật ra là chín.
- **Câu chữ trong tài liệu và thẻ mẫu cũng phải kiểm như code (23/12/2026).** Khi viết test cho cụm Charts lộ ra: thẻ ghi "90 ngày" nhưng điện thoại chỉ vẽ 30 ô, "màu càng đậm" sai ở chế độ tối vì thang màu đảo chiều, số trung bình ghi tay không khớp dữ liệu. Số trong chữ thì tính từ dữ liệu; câu mô tả hình thì đọc lại ở khung hẹp, khung rộng và chế độ tối.
- **Đổi component dùng chung thì tìm mọi test đọc chữ của nó.** Avatar 2xs bớt một chữ làm đỏ test của Combobox (đọc cả chữ trong avatar). Trước khi chạy cả bộ: `grep` tên component và chữ mẫu trong `tests/`.
- **Lỗi hydration ngay sau khi sửa file ở `next dev` có thể là module cũ.** Tải lại trang hoặc khởi động lại server dev rồi mới kết luận.
- **Thuộc tính aria của Base UI Field (`aria-labelledby`, `aria-describedby`) gắn sau hydrate.** Test đọc ngay sau `goto` thấy rỗng; chờ `waitForLoadState("networkidle")` trước.
- **`pkill -f "next start -p 3100"` có thể không khớp** vì tiến trình đổi tên thành `next-server`. Tìm PID (`ps aux | grep next-server`) rồi `kill <PID>` trước khi chạy test sau khi build lại.
- **CI chỉ chạy file test có tên trong script (22/12/2026).** `test:a11y` liệt kê từng file, nên 105 trên 119 file test (kể cả `field-responsive.spec.ts` viết để chặn lỗi `sm:`) chưa từng chạy trên CI mà không ai biết. Sửa: project `behavior` gom mọi file trừ visual, shots. Test chỉ có ích khi CI chạy nó: thêm file test mới thì xem log CI có tên file đó.
- **Chiều cao đo được phụ thuộc font hinting của máy (22/12/2026).** 20 test block đạt trên máy, đỏ trên CI, lệch đúng bội số một dòng chữ: hinting full làm chữ rộng hơn nên xuống dòng khác. Dựng lại bằng `--font-render-hinting=full` với `chrome-headless-shell` (Chromium đầy đủ bỏ qua cờ này); project `behavior` đặt `none`.
- **Test đỏ lúc có lúc không có thể là hành vi thật (Combobox, 22/12/2026).** Escape khi danh sách đã đóng làm Base UI xoá sạch lựa chọn; test bấm Escape ngay sau khi chọn nên kết quả tuỳ danh sách đóng kịp hay chưa. Ghi trạng thái từng bước (`aria-expanded`, số chip) trước khi kết luận là chập chờn.
- **Trạng thái focus có transition 100ms:** đọc style bằng `expect.poll`, không đọc một lần.

- Chụp ảnh bằng `pnpm start` sau khi build lại: tắt server cũ trước (`pkill -f next-server`), không thì trang mất CSS (server cũ giữ tên file CSS của bản build trước).

- **Trang dài cần ngưỡng tuyệt đối (PR #16).** Trang Colors cao gần 9.000 px: ngưỡng 0,5% điểm ảnh bằng hàng chục nghìn điểm, lọt cả một ô màu; ngưỡng màu 0,02 lọt một bậc màu (neutral-50 sang 100 lệch khoảng 2%). Trang token dùng ngưỡng màu 0, tối đa 100 điểm ảnh; thử bằng cách đổi một token một bậc, và cho CI chạy hai lần trên cùng commit để chắc không đỏ ngẫu nhiên.
- **Ảnh so lúc khớp lúc lệch: đo trên CI, đừng đoán (backdrop-blur, 13/12/2026).** Ảnh focus Icon button group (mục On media) lệch 51 điểm ảnh ở mép cong vòng focus, chạy lại thì xanh. Trên máy cloud chụp 72 lần đều giống hệt, nên không tái hiện được tại chỗ. Giả thuyết đầu (máy CI khác loại chip) sai: PR thử nghiệm #34 chạy 6 máy song song, mỗi máy chụp 5 lần, có blur thì 2-3 ảnh khác nhau ngay trên một máy; tắt `backdrop-filter` thì 30/30 giống hệt. Cách sửa: `open()` trong `tests/visual.spec.ts` tắt `backdrop-filter` khi chụp, giữ nguyên ngưỡng. Mẫu thử nghiệm: workflow tạm có `strategy.matrix`, in `lscpu` và mã md5 ảnh, PR nháp rồi đóng.
- **Dữ liệu chỉ đọc được qua MCP Figma thì lưu bản chụp vào repo để CI kiểm (figma:links, 13/12/2026).** Repo không có token Figma nên CI không gọi thẳng được. Cách làm: đoạn quét (`figma:scan`) trả thêm mảng dữ liệu cần kiểm, Claude chép vào một file JSON có `scannedAt` (`docs/figma-doc-links.json`), script Node so file đó với code (`pnpm figma:links`). Phân hai mức: lỗi làm hỏng thật (link 404) thì CI dừng; lệch còn chạy được (link cũ có redirect) thì chỉ cảnh báo, để CI không đỏ vì việc đang chờ Linh duyệt. Dùng lại được cho việc khác, ví dụ kiểm dòng "Code:" khớp tên component trong `registry.json`. Nhược điểm: bản chụp cũ dần nếu quên quét, nên A9 bước 1 ghi rõ phải cập nhật sau mỗi lần quét.
- **Bản chụp lần đầu bắt được lỗi đã sót (figma-keywords, 13/12/2026).** So mục 16 với dòng "Từ khoá:" trong Figma lộ 2 component CS-041 quên (Date picker, Navigation menu) và một set viết "Từ khoá:" giữa đoạn chứ không đầu dòng (Tag input), regex neo đầu dòng bỏ sót. Bài học: so sánh hai nguồn thì đừng so nguyên văn: bỏ chữ hoa thường, bỏ từ trùng tên của chính component (Figma hay ghi kèm "spinner" ở set Spinner), chấp nhận từ khoá rải ở nhiều set (Tabs ngang và dọc). Lệch đã biết đang chờ đợt CS thì ghi `pending` có số FB để CI không đỏ, và lệnh tự báo khi `pending` đã khớp để nhớ xoá.
- **Chuỗi PR xếp chồng ăn hết lượt deploy Vercel (13/12/2026).** Gói Hobby 100 deploy mỗi ngày; mỗi lần rebase rồi đẩy lại cả chuỗi là mỗi nhánh một deploy. `ignoreCommand` có sẵn chỉ bỏ build khi commit không đổi code, chưa kiểm chứng nó có giữ lượt deploy hay không. Cách làm: `git.deploymentEnabled` trong `vercel.json` (nhánh khớp mẫu không tạo deploy), chỉ để main deploy; CI đã có build nên preview không bắt thêm lỗi. Tránh chuỗi dài hơn 3 nhánh.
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

- **Từ khoá chép từ Figma sang bảng cần rà lại (13/12/2026).** Dòng "Từ khoá:" cũ trong Figma có từ mô tả cách vẽ (badge, on-brand ở .Label) hoặc trùng tên component khác (stepper ở Number input, là tên khác của Steps). Kiểm tra trùng trong `mapping:build` bắt được ngay cái thứ hai mà rà bằng mắt đã bỏ sót.
- **`figma.spec.editContent` nhận mảng `edits` (13/12/2026).** Đúng: `editContent({ specNodeId, edits: [{ oldText, newText }] })` (hoặc `{ pattern: "/…/g", newText }`); `oldString`, `newString` báo lỗi "Required value missing at .edits". Lấy nguyên dòng cũ bằng `getContent` rồi thay, để `oldText` khớp đúng một chỗ.
- **Đổi tên set hàng loạt trong Figma (CS-031, CS-032):** đổi `name` không làm đứt instance (instance gắn ID). Làm một lệnh: đổi tên, thêm dòng "Tên khác: …" cuối description (luật tên 4), đổi khung section và `Examples · <tên>` cùng tên; rồi quét description toàn file bằng regex có ranh giới chữ (tên dài trước, ví dụ "Progress steps" trước "Progress step"), chỉ sửa phần trước dòng "Tên khác". Quét toàn file thì chia page thành hai nửa, một lệnh quá nặng sẽ lỗi.
- **`getInstancesAsync()` chỉ đếm instance trên page đã nạp.** Đếm trước, sau phải cùng điều kiện: nạp hết page (`page.loadAsync()`) trước khi đếm, nếu không số sau lệnh quét toàn file sẽ cao hơn số trước dù không tạo instance nào (Tab 787 thành 818).

- **indexEngine lấy nhóm từ page ❖ đứng trước.** Gom page thành khối A-Z thì phải ghi nhóm từng page ở `hl.index/group` (đã vá engine 13/12/2026); page component mới phải ghi key này trước khi chạy collect.
- **Sắp thứ tự 70 page trong một lệnh `use_figma` có thể báo quá 60 giây nhưng vẫn chạy xong.** Đọc lại danh sách page trước khi chạy lại (lệnh đọc ngay sau cũng có thể quá thời gian khi lệnh trước còn chạy).

- **Tên token trùng tên class của Tailwind thì class đổi nghĩa mà không có lỗi nào báo:** token `--spacing-none` từng chiếm `max-h-none`, `max-w-none` (cao, rộng 0), `--spacing-md` chiếm `max-w-md` (8 px). Sidebar docs từng cao 0 vì vậy. Đã sửa tận gốc 30/12/2026 (`theme.css` khai báo lại đúng nhóm, module `tailwind-names` canh); trong `registry/healing` vẫn viết `max-h-[none]`, `max-w-(--width-md)` để chạy đúng với token cũ.
- **Test Playwright ở máy cloud dùng lại server cũ** (`reuseExistingServer`): sau `pnpm build` phải tắt `next-server` cũ (`pkill -f next-server`), nếu không test chạy trên bản build trước.

- **axe chỉ miễn tương phản cho chính control bị khoá, không cho chữ đi kèm (14/12/2026, Input group).** Chữ "https://" trong addon của ô disabled bị báo 2,35:1. Cách sửa: nhóm có `disabled` đặt `aria-disabled` cho cả nhóm (axe miễn cho phần con), đồng thời truyền disabled xuống ô và nút. Không hạ độ mờ riêng cho addon.
- **Quên `PW_CHROMIUM_PATH` thì Playwright báo thiếu chrome-headless-shell.** Đừng `playwright install`; đặt `PW_CHROMIUM_PATH=/opt/pw-browsers/chromium` cho mọi lệnh Playwright trong phiên.

- **Thêm mục trang docs mà quên sinh lại doc-sections (16/12/2026).** PR #77 thêm mục Dropdown, Help icon vào trang Input group, CI dừng ở `mapping:build` vì `src/lib/generated/doc-sections.ts` (dữ liệu search) lệch. Nguyên nhân: chạy lint, typecheck, test lẻ thay vì `pnpm check`. Cách tránh: thêm hay đổi `Section` ở trang docs thì chạy `pnpm mapping:build`, hoặc chạy `pnpm check` trước khi đẩy.
- **Field gắn cùng id cho mọi ô bên trong (16/12/2026).** Bọc Field quanh InputGroup có Select trong addon: Base UI Field đặt cùng id và aria-labelledby cho cả ô Select và ô nhập (id trùng, nhãn đọc sai ô). Nhóm có hai điều khiển thì dùng Label htmlFor trỏ ô nhập, ô Select có aria-label riêng. **Đã hết từ 25/12/2026:** component tự tách phần phụ (`lib/field-scope.ts`), bọc Field được.

## GitHub, quyền, phiên cloud

- **Tệp nào người ngoài đọc được thì theo cùng một luật (29/12/2026).** Luật "không ghi chú nội bộ" chỉ soát mã và trang docs, nên `CHANGELOG.md` (công khai, có link từ README) mang mã góp ý Figma và ghi chú duyệt ở khoảng 150 dòng. Thêm luật kiểu này thì kể ra mọi tệp công khai: README, CHANGELOG, CONTRIBUTING, mẫu issue, registry, bản Markdown của docs.
- **CI chậm thì chia job chạy song song trước khi bỏ bớt test (22/12/2026, #446).** Một job chạy tuần tự mất 33 phút; tách static, behavior (6 phần), visual, shots còn dưới 14 phút mà không bỏ test nào. Phần chạy lâu nhất quyết định tổng thời gian nên chia đều theo số phút, không theo số file.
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
- **Gộp xung đột HANDOFF khi rebase làm rơi mục (13/12/2026).** Khi nối lại chuỗi PR sau squash merge, một lần gộp xung đột lấy nhầm bên chỉ có dòng tiến độ, mất mục 2, 3, 4 của "Việc tiếp theo" qua 4 commit mà lint, test không bắt được. Phát hiện khi rebase nhánh sau. Cách tránh: sau mỗi lần gộp xung đột tài liệu, đếm lại các dòng đầu mục (`grep -cE '^[0-9]+\. \*\*' docs/HANDOFF.md`) so với cả hai bên; script gộp tự dừng nếu số mục giảm.
- **Gộp xung đột tài liệu bằng lệnh có chốt chặn (13/12/2026).** Hai script gộp tạm trong scratchpad gây hai lỗi tối 13/12 (HANDOFF mất mục 2, 3, 4; FIGMA_FEEDBACK giữ cả bản "Mở" lẫn "Đã sửa" của FB-50, FB-53). Nay là `pnpm git:resolve-handoff` (dừng nếu số đầu mục giảm) và `pnpm git:resolve-union` (dừng nếu hai bên có cùng hàng bảng mà nội dung khác). Tiến độ chuỗi PR tách sang `docs/progress.md` để HANDOFF ít xung đột. Sau khi gộp vẫn đọc lại phần đã gộp.
- **check:rules tách module, có bài thử (13/12/2026).** Mỗi loại kiểm tra một file trong `scripts/lib/check/`; `check-rules.ts` báo lỗi nếu có module chưa được gọi. `pnpm check:rules:selftest` cài tạm lỗi cho từng module và đòi phải báo đúng dòng. Thêm loại kiểm tra mới: tạo module, thêm vào `CHECKS`, thêm một ca vào selftest. Mẫu tìm ký tự gạch dài viết `\u2014` để chính file luật không chứa ký tự đó.
- **GitHub Actions dừng vì hết phút của repo private (16/12/2026).** Mọi run báo "The job was not started because recent account payments have failed or your spending limit needs to be increased": không phải lỗi code, job không hề chạy. Xem annotation của run (`gh api repos/<owner>/<repo>/check-runs/<id>/annotations`) trước khi sửa gì. Gói Free có khoảng 2.000 phút mỗi tháng cho repo private; chuỗi PR xếp chồng (mỗi lần đẩy một nhánh chạy lại CI khoảng 5 phút) dùng hết nhanh. Linh chuyển repo sang public (Actions miễn phí, không giới hạn phút); trước khi public, quét toàn bộ lịch sử git tìm secret và email cá nhân. Khi gộp chuỗi sau squash merge, nhánh sau chứa trọn nhánh trước nên lấy bên nhánh (`--ours`) cho file tài liệu xung đột, rồi kiểm `git diff` với commit đã xanh phải rỗng.
- **Dừng lượt sau mỗi việc dù Linh đã dặn làm liên tục (16/12/2026).** Làm xong Menu (#74), Claude viết báo cáo cuối và ngồi chờ tác vụ lịch (mỗi giờ), Linh phải hỏi "bạn có đang làm việc không". Nguyên nhân: A13 ghi "Mỗi lượt: một việc" nên hiểu xong một việc là xong lượt; lời dặn "nối việc kế tiếp" chỉ nằm trong prompt tác vụ lịch. Giữa các lượt Claude không chạy ngầm, chỉ nhớ những gì ghi trong repo. Sửa: A13 thêm luật không kết thúc lượt khi còn việc an toàn, và ô "Đang làm" trên trang tiến độ để Linh biết việc hiện tại.
- **Tên component là từ khoá JS làm registry:smoke đỏ (16/12/2026).** Script sinh `import * as switch from ...` cho component chưa có mẫu render: `switch` là từ khoá nên build lỗi "Expected ident". Sửa: tên biến namespace thêm hậu tố `Module`, và thêm mẫu Switch vào SAMPLES. Component tên `default`, `delete`, `new` (ví dụ sau này) cũng an toàn nhờ hậu tố.
- **Component mới có trang làm đỏ ảnh so 12 trang foundations (16/12/2026).** Sidebar bỏ nhãn "Coming soon" của component vừa có trang (Avatar, #84), nên ảnh so `/docs/colors`, `/docs/radius`... lệch vài trăm pixel. Lệch có chủ đích: xem vùng lệch (chỉ dòng sidebar) rồi `pnpm test:visual:from-ci <PR>`. Mỗi PR thêm trang component đều cần bước này; tên vốn nằm trong `MERGED` của `scripts/mapping-build.ts` (Close button) thì sidebar còn thêm dòng mới.
- **Breakpoint sm: không sinh CSS (16/12/2026).** `theme.css` xoá `--breakpoint-*` mặc định, chỉ còn `tablet:` (768) và `desktop:` (1024). `sm:flex-row` trong Field `orientation="responsive"` không có tác dụng, Checkbox group và Radio group responsive luôn dọc mà test, ảnh so không bắt được (ảnh chụp đúng cái sai). Phát hiện khi footer Dialog không ngang ở 1000 px. Sửa: đổi sang `tablet:`, luật check:rules chặn `sm:`, `md:`, `lg:`, `xl:`, test field-responsive đo flex-direction ở 375 và 1280. Bài học: hành vi responsive cần test đo ở hai cỡ màn hình, không chỉ ảnh. **Đính chính 22/12/2026:** phần responsive của hai component này chưa từng có ảnh gốc trong `visual.spec.ts`, nên không phải bộ so ảnh để lọt; chỉ có ảnh cả trang của `shots.spec.ts` (375 và 1280) chụp để xem bằng mắt, không so với gì. Trước khi ghi "test không bắt được", kiểm xem có test nào hỏi tới chỗ đó không.
- **Commit thiếu tác giả Linh (16/12/2026).** Một lần `git commit -qam` quên `-c user.name -c user.email` nên tác giả là Claude (nhánh segmented-control, đã đẩy; không sửa lịch sử vì squash merge tạo commit mới do tài khoản Linh làm tác giả). Đã đặt `git config user.name`, `user.email` của Linh trong repo ở máy cloud; mỗi phiên mới kiểm `git config user.email` trước commit đầu tiên.
- **Dừng lượt khi Linh báo "sắp hết token" (16/12/2026).** Claude coi lời báo là lý do chốt ở điểm sạch và viết báo cáo cuối, rồi lại dừng khi trả lời thông báo GitHub; Linh phải hỏi vì sao không làm. Lời báo sắp hết không phải hết hạn mức: A13 chỉ dừng khi hạn mức hết thật. Sửa: khi nghe báo sắp hết, giữ trạng thái luôn đẩy lên (progress, HANDOFF) và làm tiếp việc kế tiếp; trả lời thông báo hay câu hỏi xong cũng làm tiếp, không kết thúc lượt.

## 17/12/2026: con từ Server Component là phần tử lười

- Component client đọc `React.Children` để nhận ra phần con theo kiểu (`child.type === X`) sẽ hỏng khi trang là Server Component: con truyền qua ranh giới RSC có thể là phần tử lười, không so được kiểu. Cách làm: phần con tự đăng ký (layout effect ghi vào ref của nhóm), nhóm lấy thứ tự theo DOM (`data-slot`). Ví dụ: `resizable.tsx`.
- Hàm khai báo trong file "use client" (ví dụ helper tạo dữ liệu) không gọi được từ Server Component: nhận dữ liệu thuần (`{ from, to }`, `"faces"`) rồi tạo trong client. Ví dụ: `RatingScale` `options`.
- Kéo chuột gọi hàm của context qua closure lúc bắt đầu kéo: tính theo vị trí bắt đầu (`resizeTo(start + tổng delta)`), không cộng dồn delta từng bước trên state cũ.

## 17/12/2026: thêm mục "Lên Stable" thì nối, không ghi đè

- Commit Accordion Stable ghi đè cả `docs/mapping/accordion.md` chỉ còn mục mới (mất phần đo, ánh xạ). Khi thêm mục cuối file dùng `>>` hoặc đọc rồi nối; trước commit xem `git diff --stat` cột xoá của file tài liệu: số dòng xoá lớn bất thường là dấu hiệu ghi đè.
- Stroke Figma vẽ phía trong và thường không chiếm chỗ khi đổi trạng thái (selected 2 px): code vẽ bằng `::after` đè lên thay vì `border-2`, để thẻ không đổi cỡ.
- Component import component khác (ButtonUtility, Select, icon) thì thêm vào `registryDependencies`, `dependencies` của mục registry.json: `registry:smoke` cài tất cả cùng lúc nên không bắt được thiếu (17/12/2026 tìm thấy 7 mục thiếu).
- Trang duyệt cho component nằm trong popup (Alert dialog): mở sẵn bằng `open`, `initialFocus={false}`, đặt Popup `static` và ẩn lớp phủ để chụp từng hộp thoại theo id.
- Đừng nối `pnpm -s check:rules | tail` trong chuỗi `&&`: ống nuốt mã thoát, lỗi lọt qua (17/12/2026 lọt chữ "#1024"). Chạy riêng hoặc dùng `set -o pipefail`.
- Heredoc chứa backtick (markdown) phải có dấu nháy: `<<'EOF'`, truyền biến qua env hoặc argv; heredoc không nháy chạy backtick như lệnh và xoá mất chữ.
- CI đỏ vì "Failed to install browsers" (apt 403 tới packages.microsoft.com) là lỗi hạ tầng: chạy lại job (`gh api -X POST repos/<o>/<r>/actions/jobs/<id>/rerun`), không sửa code.

- 18/12/2026: `git add -A` trên nhánh A khi còn file mới (chưa track) của việc B làm dở thì file B lọt vào commit A (stash không cất file chưa track). Trước khi đổi nhánh: `git stash -u`, hoặc chỉ `git add` đúng đường dẫn. Đã lỡ đẩy thì thêm commit gỡ ra, không viết lại lịch sử.
- 18/12/2026: axe trên trang /blocks quét cả iframe của mọi block, từ khoảng 40 block thì quá 30 giây trên CI (#303 đến #308 đỏ ở bước test:a11y, không phải test:visual). Sửa: tests/a11y.spec.ts nới thời gian chờ riêng /blocks theo số block (30 giây cộng 2 giây mỗi block), vẫn quét đủ. Khi CI đỏ, xem bước nào hỏng trước khi đoán nguyên nhân.
- 18/12/2026: Figma "Avatar label group" size md dùng avatar 40, trong code là `Avatar size="lg"` (md của code là 32). Đặt Avatar theo cỡ thật đo trong Figma, không theo tên size của component cha. Chiều cao thẻ không đổi (cột chữ 2 dòng cũng cao 40) nên test đo chiều cao không bắt được: đo thêm kích thước avatar khi so.
- 18/12/2026: mục registry.json phải khai báo mọi gói npm mà file của nó import (`dependencies`), kể cả khi component phụ thuộc đã kéo gói về: smoke test vẫn xanh nên lỗi nằm im (45 mục thiếu `@healing-icons/react`). Nay check:rules module `registry-deps` chặn; script đăng ký block phải tự điền.

## 18/12/2026: xuất SVG từ Figma mà không đi qua ngữ cảnh

- Nhiều logo SVG (hàng trăm KB) mà trả về qua `use_figma` (`exportAsync SVG_STRING`) thì tốn ngữ cảnh. Dùng MCP `download_assets` với `defaultFormat: "svg"` cho từng node rồi `curl` URL về đĩa (URL trả 202 vài giây đầu: thử lại tới khi 200).
- File tải về có lẫn khung của component set (rect nền `#F5F5F5`, nhóm `Company logo` chứa đường viền set ở toạ độ âm lớn, nhóm `Company logo_2` có hai rect viền tím). Nội dung thật là con của `Company logo_2` trừ hai rect; bỏ gradient `paint0_*` trong defs.
- Nhiều SVG cùng trang trùng id (`paint1_linear_...`): tiền tố id theo tên logo, kể cả trong `url(#...)`. Bóng của logo badge tràn ra ngoài khung 48: đặt viewBox theo khung và `overflow-visible` trên svg.
- Trang `/blocks` gom mọi block: axe quét khoảng 90 giây, quá 30 giây mặc định. Cho test đó `test.setTimeout`, không bỏ quét.

## 18/12/2026: thẻ luôn sáng trong trang tối, viền trong của Figma

- Muốn một khung con luôn dùng token sáng (thẻ kính trắng trên ảnh khi trang ở dark mode): đặt `data-theme="light"` trên khung. `color.css` khai báo lại token cho `[data-theme]` nên biến được tính lại. Class `scheme-light` của Tailwind không đủ: biến `light-dark()` đã được tính ở gốc, khung con chỉ thừa hưởng giá trị (test metrics-10 bắt được).
- Figma vẽ viền (stroke inside) không làm tăng kích thước khung; `border` của CSS thì cộng thêm 2px. Thẻ có viền mà cao phải khớp Figma: dùng `ring-1 ring-inset` (box-shadow) hoặc shadow inset.

- Icon `@healing-icons/react` tự ẩn khỏi trình đọc màn hình; muốn icon có tên (ví dụ tích xác minh) thì truyền `title`, không phải `role` và `aria-label` (bị bỏ qua, test getByRole bắt được).
- 21/12/2026 (features-23 đến 25): bảng màu Tailwind của dự án không có `white`, `black`, nên `bg-white/10`, `ring-white/30`, `from-white/30`, `bg-black/10` không sinh CSS (prettier đẩy class lạ lên đầu là dấu hiệu). Dùng `bg-(--color-white)/10`, `text-fg-white`. Chữ trang trí trong hình minh hoạ (thẻ ngân hàng chữ trắng trên kính mờ) vẽ bằng SVG `<text>` trong khung aria-hidden: axe vẫn đo tương phản chữ HTML dù có aria-hidden.
- 21/12/2026 (features-31): tab có Link đi kèm (Learn more) thì Link không được nằm trong tablist, kể cả bọc div: axe aria-required-children báo con không hợp lệ. Cách làm: tablist `display: contents` trong grid, Link ở ngoài tablist đặt `gridRow` ngay dưới tab; test kiểm tablist vẫn có trong cây a11y.
- 21/12/2026 (features-41): phần tử có `aspect-ratio` làm con flex mà khung cha có chiều cao cố định thì `align-items: stretch` kéo nó về chiều cao khung cha (aspect bị bỏ qua). Hình vẫn đúng vì lớp bên trong đặt tuyệt đối, nhưng test đo phải đo lớp bên trong (`[data-slot=screen-mockup] > div`), không đo khung ngoài.
- 21/12/2026 (header-05): Tabs của Base UI mặc định không chọn khi bấm mũi tên (chỉ chuyển focus, Enter hoặc Space mới chọn). Test bàn phím: kiểm `toBeFocused()` sau mũi tên rồi Enter mới kiểm `aria-selected`.
- 21/12/2026 (header-03): bố cục đổi thứ tự giữa mobile và desktop (mô tả nằm giữa tiêu đề và actions ở mobile, sang cột phải ở desktop) thì dùng grid với `grid-template-areas` theo breakpoint, khoảng cách bằng margin từng vùng; không nhân đôi DOM.
- 21/12/2026 (not-found-05): Input của dự án không có icon; ô có icon đầu dùng InputGroup + InputGroupAddon (như header-02). Hình trang trí là vector trong Figma thì lấy `vectorPaths` qua use_figma, làm tròn số 1 chữ số thập phân rồi dán vào SVG aria-hidden (không cần file ảnh, theo theme bằng token).
- 21/12/2026 (not-found-12): hình minh hoạ phức tạp trong Figma (gradient, bóng, mask) lấy nhanh bằng `node.exportAsync({format: "SVG_STRING"})` trong use_figma, rồi thay hex bằng `var(--color-...)`, id gradient dùng `React.useId()` để nhiều bản trên một trang không đè nhau; bỏ hiệu ứng trình duyệt vẽ không ổn định (backdrop blur trong foreignObject).
- 21/12/2026 (not-found-12): test tìm hình SVG trang trí đừng lọc theo `svg[aria-hidden]` (icon trong nút cũng aria-hidden); lọc theo `viewBox` riêng của hình hoặc gắn data-slot.
- 21/12/2026 (log-in-07): `<header>` nằm trong `<main>` hay `<section>` không có vai trò banner, nên `getByRole("banner")` không thấy; test dùng `locator("header")`.
- 21/12/2026 (CS-311): lại quên `dec()` khi nối dòng vào description Time slot picker (có `&quot;`), ra `&amp;quot;`; sửa ngay trong đợt. Viết `dec` vào mọi script sửa description, kể cả khi tưởng chuỗi không có dấu nháy.
- 21/12/2026 (CS-312): sau mỗi đợt CS có sửa description phải quét lại (bản rút gọn: đếm `ENTITY.test(decode(desc))` trên mọi COMPONENT, COMPONENT_SET); lần này phát hiện muộn 36 set bị mã hoá lặp từ nhiều đợt.
- 21/12/2026: thêm trang cho component đang làm ví dụ "Coming soon" trong test (nav.spec, search.spec) thì đổi ví dụ ngay trong PR đó; Calendar có trang ở PR 420 làm search.spec đỏ từ 420 tới 429.
- 21/12/2026: gộp main vào nhánh xếp chồng sau khi PR dưới được squash: file nhánh đã đổi tên (log-in-form.tsx thành auth-form.tsx) bị main thêm lại vì merge base cũ hơn bản squash. check:rules báo "chưa có trong registry.json"; xử lý: xoá file thừa rồi commit gộp. Mẫu pgrep chờ chuỗi phải khớp mọi số bắt đầu (`chain.sh [0-9]* 310`), không ghi cứng số PR đầu.
- 21/12/2026: CI đỏ ở PR xếp chồng không tự báo: sau mỗi lần ship, xem check-runs của 3 đến 5 PR gần nhất (không chỉ PR vừa tạo). Lần này axe /blocks quá 4 phút từ khoảng 200 block (quét cả iframe), phát hiện muộn ở PR 430; sửa ở PR 342 (nơi thêm dòng setTimeout, để các nhánh sau gộp sạch): /blocks chỉ quét khung chính, mỗi /view/<tên> đã có axe riêng.
- 21/12/2026: AxeBuilder (`@axe-core/playwright`) `.options()` ghi đè cả object tuỳ chọn, kể cả `runOnly` mà `.withTags()` đặt. Gọi `.options()` sau `.withTags()` thì axe chạy mọi luật (cả best-practice như page-has-heading-one, landmark-unique): PR #342 đỏ 84 test. Luôn gọi `.options()` trước `.withTags()`; khi đổi chuỗi gọi axe, in thử `builder.option` để chắc `runOnly` còn.

## 22/12/2026: chuỗi hơn 100 PR xếp chồng

- Mỗi block một PR rồi xếp chồng nhau, mở nhanh hơn tốc độ merge: còn 97 PR, mỗi PR chờ CI khoảng 20 phút, cộng lại hơn 30 giờ, và lần nào gộp main cũng dễ xung đột. Cách làm từ nay: gom việc cùng nhóm vào một PR, tối đa 3 PR chờ nhau. Khi đã lỡ dồn hàng: nhánh trên cùng chứa đủ các nhánh dưới, gộp main vào nó thành một PR rồi đóng các PR còn lại. Trước khi đóng, dùng `git merge-base --is-ancestor` cho từng nhánh để biết commit nào chưa có.
- Sửa lỗi ở nhánh dưới (axe ở #342, search.spec ở #420) mà không đưa lên nhánh trên thì nhánh trên vẫn đỏ. Sửa ở nhánh dưới xong phải gộp tiếp lên nhánh trên cùng.
- Máy cloud khởi động lại (hết phiên hoặc phiên rảnh) làm chết mọi tiến trình nền. Script chạy dài phải chạy tiếp được từ trạng thái trên GitHub, không giữ trạng thái trong bộ nhớ; đầu mỗi lượt kiểm tra tiến trình còn sống không.
- CI đỏ có loại do hạ tầng (tải trình duyệt bị 403, GitHub trả 502): đọc log trước, đúng là hạ tầng mới chạy lại job. Còn lại phải tìm nguyên nhân.
- Hai block có file cùng tên nhưng khác nội dung (header-section, features-credit-cards, credit-card): `shadcn add` cả hai thì file cài sau ghi đè file cài trước. `pnpm check:rules` nay có module `registry-names` bắt lỗi này; bản khác thì đặt tên kèm tên block, bản giống hệt nhau giữ chung tên. Một file có thể được nhiều block dùng chung, đổi tên thì sửa import ở mọi nơi.
- Đổi trang docs có chủ đích (#308, letter-spacing chữ Display) phải cập nhật ảnh gốc trong cùng PR, không để CI phát hiện hộ.
- Test thao tác ngay sau `goto` (rê chuột, gõ chữ, đọc id do React gắn) đỏ ngẫu nhiên khi máy bận vì trang chưa hydrate. Thêm `await page.waitForLoadState("networkidle")` ngay sau `goto`, không thêm `waitForTimeout`.
- Thanh công cụ dựng ngoài trang rồi mới gắn vào (Tiptap BubbleMenu) làm Base UI Toolbar không biết thứ tự nút: dựng lại một lần khi thanh hiện. Ô chọn đặt trong Field bao ngoài sẽ nhận nhãn của Field đó: bọc Field riêng.
- Trang gom nhiều nội dung cao dần theo thời gian: `/blocks` (hơn 200 block) cao khoảng 430.000 px, Chromium báo `Unable to capture screenshot`. `tests/shots.spec.ts` chụp trang cao hơn 16.000 px thành nhiều phần. Gộp nhiều nhánh thì chạy cả `test:shots` ở máy trước khi đẩy, vì từng nhánh riêng lẻ vẫn xanh.
- Một file có hơn 1.000 test (`a11y.spec.ts`) mặc định chỉ chạy trên một worker, bước test trên CI mất 30 phút. Từ 23/12/2026 project `behavior` đặt `fullyParallel: true` trong `playwright.config.ts`: mọi test tự mở trang riêng nên chạy song song được, không phải khai báo từng file. Không viết test dựa vào test đứng trước trong cùng file. Đọc màu ngay sau khi bấm sẽ gặp lúc transition chưa chạy: dùng `expect(...).toHaveCSS` hoặc `not.toHaveCSS` để chờ, không đọc `getComputedStyle` một lần.
- **Import được chưa phải là dùng được (22/12/2026).** Smoke chỉ import 41 component chưa có mẫu, build vẫn xanh trong khi `RichTextEditor`, `Calendar`, `DatePicker`, biểu đồ làm hỏng `next build` ở dự án Next mới (Cache Components bật sẵn, cấm `Math.random()`, `new Date()` lúc dựng trang tĩnh). Component mới phải có mẫu render trong `SAMPLES` cùng PR. Tìm thủ phạm bằng `next build --debug-prerender`. Cách chữa hồi đó là bọc `Suspense`; từ 26/12 đọc ngày qua `lib/today`, không bọc nữa (`docs/ui-rules.md` mục B11).
- **Test tooltip khi vừa đổi nút (22/12/2026).** Tooltip cũ còn mờ dần nên có hai `role=tooltip` cùng lúc, máy CI chậm mới lộ: tìm bằng `[role="tooltip"][data-open]`.

## 23/12/2026: một ngôn ngữ mặc định, đọc mã như người dùng

- **Đọc JSON đã build như người cài.** `public/r/<tên>.json` cho thấy 213 dòng ghi chú nội bộ ("Claude tự duyệt…", "FB-62") đi theo component về dự án người dùng, và 14 câu như vậy trên trang docs công khai. Không test nào hỏi tới. Nay `check:rules` chặn.
- **Xem bằng ngôn ngữ thứ hai, thứ ba.** Tiếng Anh, tiếng Việt, tiếng Nhật dài ngắn khác nhau nên lộ lỗi bố cục mà một thứ tiếng che mất: chữ lấn lề Segmented control, tháng dài bị cắt, nút Video player chồng nhau.
- **`flex-1` trong khung `w-fit` chia đều tổng bề rộng**, nên mục có chữ dài nhất vẫn tràn vào lề. Muốn mọi mục rộng bằng mục dài nhất: `inline-grid grid-flow-col auto-cols-[1fr]`.
- **Đo bề rộng bằng dữ liệu dài nhất** ("September 2026", số bảy chữ số), không bằng mẫu trong Figma.
- **Đổi giá trị mặc định thì lấy danh sách mặc định cũ từ main**, rồi tìm từng giá trị trong docs, demo, mapping, test. Prop bỏ mặc định mà quên `?? labels.x` thì rơi về mặc định của component con: nút X của Notification mất chữ "notification", test cũ bắt được.
- **Thư viện nền cũng tự viết chữ.** Base UI ghi sẵn "Increase", "Decrease", "Number field", "start range", "end range". Tìm bằng cách so HTML của hai bản ngôn ngữ: chữ nào giống nhau mà không có trong nội dung mẫu là chữ chưa dịch.
- **`Math.sin`, `Math.cos` cho số lẻ khác nhau giữa Node và trình duyệt**: làm tròn trước khi đưa vào thuộc tính SVG hoặc style, không thì hydrate lệch.
- **Chứng minh test mới bằng cách đặt lại mã cũ một lần**: cả ba test bố cục đỏ đúng chỗ rồi mới giữ.
- **File mà test hoặc script Node nạp không được kéo theo `next/link`** (kể cả gián tiếp): tách hằng số ra file riêng (`src/lib/template-sections.ts`).
- **Một tiến trình cho cả loạt tệp.** Vòng lặp gọi `npx prettier` 300 lần mất vài phút và ghi đè lên tệp đang sửa; gọi API của prettier trong một script mất 12 giây.

## 23/12/2026: block ứng dụng, soát Figma cả set

- **Nhìn cả set, không chỉ biến thể đang sửa.** Ba lỗi cũ chỉ lộ khi chụp cả set: icon lg của Featured icon lệch 3 px, Sidebar kiểu flush vẽ như floating, nhãn menu không khớp icon. Sửa xong một biến thể thì chụp cả set rồi mới ghi nhật ký.
- **Token đặt tên theo component chỉ dùng cho component đó.** Thẻ, ngăn kéo, lịch gắn `Button/radius-*` nên bật mode Ultra rounded là tròn hết; ngược lại Close button, Social button trong code dùng `rounded-md` nên không tròn theo. Chọn token theo vai trò, không theo con số giống nhau. Test cho mode: `tests/button.spec.ts`.
- **`setProperties`: tìm khoá theo tên property, không lấy property TEXT đầu tiên.** Badge có `accessibleLabel` đứng trước `label`, nên chữ rơi vào tên đọc. Đọc lại cả chữ hiện ra lẫn property sau khi ghi.
- **`findAll` không đi vào nội dung slot của instance** (SLOT `items`, `footerItems`): tự duyệt `children`.
- **Một component có quá nhiều instance (Count badge) thì `setBoundVariable` một lớp cũng quá 25 giây**, cả lệnh bị huỷ. Làm từng set, đo thời gian; đổi không khác hình thì bỏ qua và ghi lại.
- **Đổi chữ mẫu thì tìm chữ cũ trong `tests/`.** Dòng `toHaveCount(0)` với tên cũ sẽ luôn xanh. Trước khi kiểm "đã biến mất" phải kiểm "đang hiện" trên cùng một locator.
- **Máy cloud khởi động lại thì `next dev` có thể phục vụ bản biên dịch cũ** (sửa file mà trang không đổi). Kiểm HTML bằng `curl`; nếu cũ, dừng server, dời `.next/dev` đi rồi chạy lại.
- **Test hết giờ thì đo từng bước trước khi nới thời gian.** axe hộp tìm quá 30 giây trên CI không phải do máy chậm: gõ "a" vẽ ra 2.093 dòng. Sửa ở sản phẩm (vẽ 30 mục, báo số còn lại) thì người dùng cũng nhanh hơn. Nội dung tăng dần theo thời gian (mục trong trang, block) thì danh sách phải có trần.
- **`aria-labelledby` ghép từ tên hiển thị là bẫy**: tên có dấu cách thành nhiều id, nhóm mất tên mà axe không báo. Dùng số thứ tự hoặc `useId`; test tìm bằng `getByRole("group", { name })`.

## 23/12/2026: block trò chuyện, đi thử từng luồng bằng tay

- **Dựng block là cách tốt nhất để tìm lỗi component.** Lỗi của Message scroller, Prompt input, Input group, Bubble, Button chỉ lộ khi gửi nhiều tin liên tiếp, gõ ba dòng, để chữ dở trong ô, bấm bằng ngón tay, thu còn 320 px. Trang docs với một ví dụ đẹp không cho thấy. Trước khi chốt block: đi hết từng luồng với chữ dở dang, nhiều lượt, nhiều dòng, cảm ứng, 320 px.
- **Nút đổi `type` từ `button` sang `submit` ngay trong lúc bấm thì gửi luôn form.** React đổi thuộc tính xong trước khi trình duyệt chạy hành động mặc định của lượt bấm đó. Nút Stop gọi `event.preventDefault()`.
- **`ref` của React 19 nằm trong props.** Component đặt `ref={own}` rồi trải `{...props}` sẽ mất ref của mình khi nơi dùng truyền `ref`. Lấy `ref` ra khỏi props, trả về bằng `React.useImperativeHandle(ref, () => own.current!, [])`.
- **`content-visibility: auto` báo chiều cao ước lượng ở lượt layout đầu.** Hàng mới thêm cao 160 px cho tới khi vẽ xong: chờ hai `requestAnimationFrame` rồi mới đo để cuộn; hàng ngoài màn hình vẫn là 160 px nên test phải cuộn tới trước. Từ 27/12/2026 chỉ Chrome, Edge dùng cách này.
- **Trình duyệt tự neo cuộn (`overflow-anchor`) chọn cả phần tử nằm trong hàng đang dài ra**, khung giật một dòng mỗi khi chữ chạy. Tắt neo trong lúc khung đang ở cuối, bật lại khi người đọc cuộn lên.
- **Chữ nằm trong một lớp bọc thì `truncate` ở con không có tác dụng.** Nút, chip có lớp bọc nhãn: lớp bọc phải tự có `min-w-0`, `overflow-x-clip`, `text-ellipsis` (clip theo chiều ngang để dấu tiếng Việt không bị cắt trên đầu).
- **Ẩn chữ của nút ở khung hẹp thì ẩn cả lớp bọc nhãn**, không chỉ chữ bên trong: lớp bọc rỗng vẫn chiếm 8 px làm icon lệch khỏi tâm.
- **Thêm vùng cắt (`overflow: clip`, `hidden`) quanh chữ có thể đổi cách vẽ chữ.** Chữ nằm trong một lớp vẽ riêng (sau ô nhập, trong khung bo góc) mà có thêm vùng cắt thì Chromium bỏ khử răng cưa LCD, vẽ chữ xám và mờ hơn chữ bên cạnh; máy không bật LCD thì không thấy, chỉ ảnh so trên CI lộ ra. Chỗ không bao giờ bị ép hẹp thì trả về `overflow-visible`.
- **Test bấm vào khung nổi vừa mở phải chờ khung đứng yên** (`settled(popup)`, hay `clickItem(mục)` khi tìm mục của menu, danh sách thẳng từ trang; cả hai trong `tests/settled.ts`). Vài khung hình đầu khung còn nằm ở đầu trang với opacity 0: Playwright cuộn trang tới đó, khung dời đi giữa lúc nhấn và nhả nên cú bấm trượt. Test chập chờn thì chạy lặp 200 lần kèm máy ghi sự kiện trong trang, đọc xem chuột trúng phần tử nào; bật trace làm chậm nên có khi không hiện lại lỗi. Tìm mục thẳng từ trang (`page.getByRole("option")`) thì mã không nhắc gì tới khung nên dễ quên nhất: 29/12/2026 còn 98 chỗ như vậy, một chỗ làm đỏ lần chạy trên Firefox (menu mở mà lệnh bấm mất).
- **Mô tả Figma có thể nói về một thứ khác hẳn hình.** Message action ghi là thanh nút của tin nhắn, hình là ô soạn tin. Xem ảnh cả set trước, đọc mô tả sau, rồi đối chiếu.
- **`resize()` trên frame lồng trong instance không báo lỗi mà cũng không có tác dụng.** Đặt instance cố định chiều cao rồi cho frame bên trong `layoutGrow = 1` (hoặc `layoutSizingVertical = "FILL"`) thì ghi đè được. Sửa xong mở các mẫu có dùng set đó (Dialog, Drawer) để xem thật.
- **Prop trải sau cùng (`{...props}`) ghi đè mọi thứ component tự đặt phía trước**: `ref`, `onX`, `style`, `id`. Trang docs không lộ ra vì ví dụ không truyền chúng. Luật `own-props` của `check:rules` chặn: thứ gì component tự đặt thì tách khỏi props rồi nối cả hai. Trang `/review/own-props` cùng `tests/own-props.spec.ts` truyền ref, sự kiện vào từng component như nơi dùng thật; thêm component có trạng thái riêng thì thêm một ô ở đó.
- **Nối sự kiện bằng cách tách từng prop, không dùng `mergeProps(...)` trong lúc vẽ**: luật `react-hooks/refs` cấm đưa hàm có đọc ref vào một lời gọi khi render; đọc `props.ref` cũng làm cả `props` bị coi là ref. Quy ước: sự kiện bấm, phím gọi của nơi dùng trước rồi xem `defaultPrevented`; focus, blur, rê chuột, media thì chạy cả hai.
- **`onWheel` của React không chặn được cuộn trang** (React gắn listener wheel ở chế độ passive). Component tự xử lý bánh xe chuột phải `addEventListener("wheel", …, { passive: false })`.
- **Bắt đầu kéo thì kiểm `event.button`**: chuột phải, chuột giữa cũng phát `pointerdown`.
- **Lớp phủ trang trí trên vùng bấm được phải `pointer-events-none`**, chỉ nút trong lớp phủ nhận chuột. Video đang dừng từng không phát khi bấm vào hình vì lớp phủ tối hứng cú bấm.
- **Muốn thêm icon cạnh chữ do Base UI chọn** (lỗi của trình duyệt, `validate`, `Form errors`) thì dùng `render={(props, state) => …}` và lấy `props.children`; tự đọc lại từ `Field.Validity` thì sót lỗi của Form.
- **`outline-none` tắt cả nét của `outline-2`.** Tailwind v4: `outline-none` đặt `--tw-outline-style: none`, nên `focus-visible:outline-2` trên cùng phần tử không vẽ gì. Phải thêm `focus-visible:outline-solid`.
- **Tailwind đọc chữ, không chạy code**: tên class ghép bằng `${BIẾN}:shadow-…` không sinh CSS và không báo lỗi. Theme bỏ bảng màu mặc định nên `bg-black`, `text-2xl` cũng im lặng như vậy. Luật `classes` của `check:rules` chặn.
- **`MenuTrigger`, `PopoverTrigger` với `render` thay `data-slot` của phần tử bên trong**, nên khung cha tìm con theo `data-slot` là hụt. Tìm theo vị trí (`>:first-child`) hoặc theo thẻ.
- **Viền focus vẽ ngoài bị mất theo năm cách**: khung `overflow-hidden` cắt; vùng cuộn cắt; nền của mục kế che cạnh dưới; viền khung ở `::after` đè lên; state khác (`data-disabled:shadow-*`) đặt lại `box-shadow`. Đọc class không thấy, phải chụp ảnh trước và sau khi focus rồi so.
- **Vùng trượt chiều cao thì cắt bằng `clip-path: inset(-4px)` cùng `flow-root`, và chỉ trong lúc trượt**, không bằng `overflow-hidden`: bố cục y như cũ mà viền focus sát mép còn nguyên. Để `clip-path` thường trực thì Chromium vẽ chữ trong khung bằng nét xám (ảnh CI của 12 trang đổi nét chữ). `overflow-clip-margin` chưa có ở Safari.
- **`transition-behavior: allow-discrete` áp cho mọi thuộc tính trong danh sách nếu chỉ ghi một giá trị.** Ghi cả `height` thì `auto` về `0` thành kiểu bật tắt, khung đóng nhảy cục. Ghi từng giá trị theo thứ tự `transition-property`: `normal, allow-discrete`. Đổi gì liên quan tới chuyển động thì đo từng khung hình cả lúc mở lẫn lúc đóng.
- **Viền trong trên nền đậm dùng `current`** (màu chữ), không dùng `focus-ring-inverse`: màu đó là xám đậm ở theme sáng, tương phản trên nền đậm chỉ 1,3.
- **Thẻ có link phủ cả thẻ (`after:inset-0`)**: thẻ không được `overflow-hidden`, link không được nằm trong phần tử con có vị trí riêng, nếu không vùng bấm và viền chỉ phủ phần con đó.
- **`TabsList` tự cuộn**: bọc thêm một khung `overflow-x-auto` là khung đó cắt viền focus của tab.
- **Link chữ gãy dòng thì viền hở ở chỗ gãy**: thêm `box-decoration-clone`.
- **Phép đo nào cũng có sai của nó, nên phải nhìn ảnh những chỗ bị báo.** Bản đầu của test focus báo nhầm link phủ thẻ, panel cao hơn màn hình, link gãy dòng; ngưỡng thấp thì lại bỏ sót viền mất một cạnh. Sửa phép đo xong mới nâng ngưỡng.
- **Trang tài liệu không được che lỗi của component.** Viền focus chung của trang phải chừa phần tử có `data-slot`; nếu không, component quên kiểu focus nhìn ở docs vẫn đẹp còn dự án cài về thì không.
- **Ghi chú "tới khi component X xong" phải tìm lại khi X xong.** Trang Label dùng thẻ `input` thô suốt từ ngày đầu, nên không ai thấy nhãn cạnh Checkbox bị khoá không đổi màu.
- **`padding` dành cho bàn phím ảo không được có transition**: Base UI đo ngay sau khi đặt biến, đệm còn đang trượt thì cuộn sai chỗ.
- **`locator.screenshot()` trên phần tử cao hơn màn hình làm mất `forced-colors`**: đặt viewport cao rồi chụp `page.screenshot({ clip })`.
- **Đặt mã cũ vào để chứng minh test thì chạy hai lần**: lần đầu ngay sau khi đổi tệp, `next dev` có thể còn trả CSS cũ.
- **Component nằm trong `React.Suspense` gắn vào trang muộn hơn phần còn lại** (biểu đồ; trước 26/12 có cả Date picker và các loại lịch). Test đọc ref hoặc bấm ngay sau `networkidle` có lúc trượt: dùng `expect.poll`, hoặc chờ một dấu hiệu cho thấy effect đã chạy.
- **Sửa xong một chỗ trong Figma thì mở đúng chỗ đó ở code mà so.** Sửa bảng giá trong Figma mới thấy icon nhóm ở pricing-03, pricing-20 sai hình; sửa nút quay lại của Breadcrumb mới thấy khe trong code là 6, Figma là 4.
- **Biến thể nhân bản trong Figma mất liên kết tới thuộc tính** (`componentPropertyReferences`): gắn lại rồi thử bằng một instance tạm. Set cao thêm thì kéo cả section chứa nó, nếu không phần mới nằm ngoài khung.
- **Viền focus trong khung bo góc phải bo theo khung** (`rounded-[inherit]` cho ô sát góc), nếu không góc bo cắt mất một mẩu viền; phép đo điểm ảnh vẫn qua vì chỉ thiếu ít.

## 23/12/2026: màu trên ảnh, đo bằng ảnh trắng

- **Ảnh không đổi theo giao diện, nên màu đặt trên ảnh cũng không được đổi.** Token đảo màu (`alpha-white-30` thành đen 30% ở giao diện tối) trên ảnh thì lớp phủ biến mất đúng ở giao diện ít người xem lại. Trên ảnh chỉ dùng nhóm overlay.
- **Ô ảnh mẫu tối che lỗi của ảnh thật.** Trên ô xám đậm chữ trắng nào cũng đọc được; thay bằng ảnh trắng mới thấy dải kính trắng 30% chỉ đạt 1,45:1. axe không tính được tương phản trên ảnh và gradient, nên phải chụp rồi đo điểm ảnh.
- **`data-theme="dark"` đặt được trên một vùng nhỏ**: component bên trong đổi sang dáng nền tối ngay cả khi trang đang sáng. Màu chữ kế thừa từ ngoài vào nên chữ vẫn cần class màu riêng.
- **Icon có phần khoét (dấu tích trong huy hiệu) lấy màu nền phía sau.** Đặt lên thẻ màu thì dấu tích chìm theo: vẽ một đốm trắng ngay sau icon.
- **`buttonVariants()` không truyền `size` thì cộng thêm cỡ mặc định**; muốn lấy mỗi dáng thì `size: null`.
- **Hàng thẻ `flex-1` bị ép ở 768 px**: Figma chỉ vẽ desktop và mobile, nên mở thêm 768 và 320 rồi nhìn.
- **Trang tài liệu gõ tay sẽ cũ và dạy sai.** Trang Color trong Figma ghi alpha không đổi theo giao diện, nên các lớp phủ mới được dựng bằng alpha. So bảng tài liệu với biến thật bằng script (103 dòng lệch, 23 token thiếu), không đọc bằng mắt.
- **Figma, tìm nơi dùng**: component thì `await variant.getInstancesAsync()`, style thì `await style.getStyleConsumersAsync()`; nhanh hơn quét trang. Bản có component gốc không thuộc trang nào là component đã xoá, bỏ qua.
- **Figma, ghim chế độ**: `node.setExplicitVariableModeForCollection(collection, modeId)` dùng được cả trong instance, nhưng frame bên trong có thể mang ghim ngược lại từ trước. Kiểm `resolvedVariableModes` của chính phần tử cần đổi, không kiểm ở gốc.
- **Figma, paint gắn biến có độ trong suốt**: đặt thêm `opacity` của mình thì component gốc hiện, bản đặt ra ngoài không theo. Tạo biến đã có sẵn độ trong suốt.
- **Figma, chữ rỗng rộng 0** vẫn rộng 0 sau khi điền chữ, kể cả khi đặt `FILL` (mỗi dòng một chữ cái). Đặt `FIXED`, `resize()` theo khung cha rồi mới `FILL`; điền chữ xong phải xem ảnh.
- **Figma, tấm phủ thêm vào khung ảnh bo góc** thì khung đó phải bật `clipsContent`, nếu không tấm phủ lòi ra ở góc.

## 24/12/2026: chế độ tương phản cao (forced-colors)

- **Trình duyệt lót nền Canvas dưới từng dòng chữ.** Tô `Highlight` mà không tắt `forced-color-adjust` thì chữ nằm trên một vệt trắng. Tắt rồi thì màu gốc của mọi phần tử con quay lại, kể cả gradient: phải tự đặt `color: inherit`, nền trong suốt, bỏ `background-image`.
- **`background: currentColor` bị đổi thành Canvas**, nên chấm và gạch vẽ bằng nền biến mất; viền, outline dùng `currentColor` thì vẫn theo màu chữ.
- **Màu chữ, viền trong svg không bị đổi**: biểu đồ giữ màu gốc, chữ trong svg phải tự đặt CanvasText.
- **`@utility` trùng tên class có sẵn của Tailwind không thay class đó mà cộng thêm.** Nhờ vậy một tệp tokens sửa được mọi chỗ đang dùng `inset-ring`, `ring`, `opacity-50`, kể cả code của nơi dùng.
- **Viền trong bằng outline bị con có nền riêng che** (`sticky`, `absolute`, vùng cuộn). Khung như vậy cần `border` thật; panel vuông trong khung bo góc thì mọi lớp ở giữa phải `rounded-[inherit]`.
- **tailwind-merge gộp cả `forced-colors:border`**: viết sau `forced-colors:border-l-3` là mất cạnh trái. Viền bốn cạnh viết trước, cạnh riêng viết sau.
- **Bảng màu tối của Windows lộ lỗi khác bảng màu sáng**: xem cả hai.
- **Trang đóng không cho thấy khung nổi**: phải mở từng menu, hộp thoại, ngăn kéo rồi mới xem. Trạng thái rê chuột cũng vậy, quét bằng máy: chụp trước và sau khi rê ở hai chế độ, chỗ nào chế độ thường đổi mà tương phản cao không đổi là chỗ thiếu.
- **Phép đo bỏ qua phần tử biến mất là phép đo giấu lỗi.** Test focus từng lặng lẽ bỏ qua khung nội dung tab của Code block vì nó bị gỡ khi đổi tab. Không tìm thấy thứ cần đo thì phải báo, không được coi là đạt.
- **Thư viện viết màu thẳng vào `style` thì class của mình không có tác dụng** (nhãn của Recharts): nhìn màu thật bằng `getComputedStyle`, đừng tin class.
- **Một chế độ hiển thị khác là cách soát lại giao diện thường.** Ba lỗi của giao diện thường chỉ thấy khi xem ảnh tương phản cao.
- **Docs khuyên gì thì ví dụ phải làm đúng thế**: ví dụ chọn gói ban đầu chỉ khác nhau bằng màu nền, ngay dưới dòng "không báo trạng thái chỉ bằng màu".

## 24/12/2026: bảng dữ liệu, sửa tại ô

- **Đi hết từng thao tác bằng tay rồi mới viết test.** Mỗi block một kịch bản: bấm, gõ, xoá, hoàn tác, lọc tới trống, ở 1280, 768, 375, 320. Ảnh tĩnh đẹp cả năm bảng mà kịch bản vẫn lộ hơn 20 lỗi, phần lớn là focus rơi về đầu trang.
- **Một bước trong kịch bản mất focus thì các bước sau không chứng minh được gì**: sửa bước đó rồi chạy lại từ đầu.
- **Nút tự biến mất sau khi bấm phải trả focus.** Xoá hàng, bỏ lọc, bỏ chọn, Undo, Clear: mỗi nút cần một chỗ đến. Nhớ nút theo ô và thứ tự trong ô, không theo thứ tự trong hàng, vì mỗi hàng có số nút khác nhau.
- **Mục menu của Base UI lấy lại focus một lần ngay sau `onClick` của nó.** Đưa focus đi chỗ khác trong `onClick` thì phải để trong `queueMicrotask`.
- **Sự kiện focus từ khung nổi (portal) nổi lên theo cây React và có thể tới hai lần.** Hàm nhận phải cho cùng kết quả khi gọi hai lần; muốn biết phần tử có thật nằm trong bảng thì hỏi `contains()`.
- **Hiệu ứng chạy hai lần** (StrictMode, trang ẩn rồi hiện lại): trạng thái suy ra từ DOM để trong ref, không dựng lại mỗi lần hiệu ứng chạy.
- **Base UI Dialog nghe Esc hai lần** (React trên khung và `keydown` trên `document`): muốn Esc chỉ huỷ việc đang làm thì gọi cả `stopPropagation()` và `nativeEvent.stopImmediatePropagation()`. Kiểm "hộp thoại còn mở" thì chờ quá thời gian animation đóng.
- **Thư viện gỡ phần tử theo id sau một khoảng chờ thì id dùng lại sẽ bị gỡ theo** (sonner, 200 ms). Lỗi chỉ lộ khi thao tác nhanh; test chạy nhanh hơn người nên bắt được. Đừng chữa bằng cách cho test chờ.
- **Đo bề rộng bằng nội dung rộng nhất**: ô chọn "10" vừa mà "50" bị cắt; bảng vừa ở trang 1 mà tràn ở trang 4. Đo mọi trang, ở 768 và 1024, không chỉ 1280.
- **Ghép trạng thái khi soát**: sọc và đang chọn, sọc và rê chuột, thông báo và thanh nổi cùng lúc. Từng trạng thái riêng đều đúng.
- **Lọc theo ngày thì phải có nút bỏ** ở mọi bề rộng: Date picker không tự xoá được khoảng đã chọn.
- **Danh sách trống cũng khớp với phép kiểm lỏng.** "N of 48" và vòng lặp qua từng hàng vẫn đạt khi lọc ra 0 hàng: ghi đúng con số. Phát hiện nhờ cố ý làm hỏng code từng chỗ rồi xem test có báo.
- **axe đỏ lúc máy bận có thể là lỗi thật.** Thanh mức dùng của `data-table-03` không có tên trong HTML từ máy chủ, vài trăm mili giây sau hydrate mới có. Component chỉ để xem (Progress, Meter) phải đủ tên ngay từ đầu; thử bằng `javaScriptEnabled: false`.
- **Figma, thanh tiến độ phải khớp con số bên cạnh**: chiều dài là đệm phải của khung trong, instance hẹp hơn bản gốc thì sai. Đo lại sau khi đặt.
- **Figma, component lồng nhau có thể mất icon đã thay** (hiện ô caro): dữ liệu không báo, chỉ ảnh mới thấy.

## 24/12/2026: ô ngày, ô giờ

- **Câu lỗi hiện lúc rời ô làm trượt cú bấm.** Nhấn chuột vào nút Gửi là ô mất focus, dòng lỗi mọc ra trước lúc nhả, nút tụt xuống và trình duyệt không tính là bấm. Mắt người chỉ thấy "bấm mà không ăn". Test bấm bằng máy nhanh hơn người vẫn bắt được. Sửa ở Field cho mọi form, không vá từng trang.
- **Hai ô trong một Field: Base UI chỉ xét ô được gắn sau cùng**, còn nhãn nối với ô đầu. Ô sau phải mang cả lỗi của ô đầu, và chuyển qua lại giữa hai ô thì chưa xét vội.
- **`setCustomValidity` phải đặt xong trong chính sự kiện blur hoặc change**, vì Field đọc nó ở cùng sự kiện. Đặt trong hiệu ứng là trễ một nhịp.
- **Giá trị gửi form và chữ đang hiện là hai thứ.** Chữ đổi theo ngôn ngữ (03/05 là tháng 3 hay tháng 5), máy chủ không đọc chắc được: gửi dạng ISO bằng input ẩn.
- **Nơi dùng xoá `value` về `undefined` là đang điều khiển component**, không phải ngừng điều khiển: phải xoá theo, không quay về giá trị bên trong.
- **Bấm nhãn gửi thêm một click sang ô, kèm toạ độ của nhãn.** Ô mở menu khi bấm thì so toạ độ với khung để không mở nhầm.
- **`new Date(26, 0, 1)` là năm 1926**: đọc năm từ chữ gõ xong thì so lại `getFullYear()`.
- **Phá code để thử test, chỗ nào vẫn xanh thì xem lại test trước.** Kiểm "Dialog còn mở" ngay sau phím Esc luôn đúng, vì Dialog chưa kịp đóng.
- **Tailwind 4: class `translate-x-*` ghi thuộc tính `translate`, không ghi `transform`.** Thư viện ghi `transform` thẳng lên phần tử thì hai cái cộng dồn: ngăn kéo từng chạy nhanh gấp đôi ngón tay. Phần tử do thư viện kéo thì viết `[transform:translateX(…)]`.
- **Kéo, vuốt phải thử bằng sự kiện chạm thật và so quãng đường** (CDP `Input.dispatchTouchEvent`): bấm chuột, ảnh tĩnh đều không thấy lỗi trên.
- **Cột flex cuộn được vẫn ép lùn phần tử con** khi màn thấp, thay vì cuộn. Thân cuộn cần `*:shrink-0`. Soát ngăn kéo ở màn thấp (320 × 568), không chỉ màn cao.
- **Danh sách tháng dài trên iPhone: vẽ sẵn chiều cao của cả danh sách**, chỉ dựng vài tháng quanh chỗ đang xem. Nối thêm rồi sửa `scrollTop` làm hỏng đà cuộn.
- **`Date` có giờ thì phép trừ ngày sai** (và sai thêm ở ngày đổi giờ mùa hè): đếm ngày bằng `Date.UTC(năm, tháng, ngày)`.

## 24/12/2026: khung nổi, danh sách, trạng thái trỏ chuột

- **Class sinh ra CSS mà vẫn không bao giờ áp dụng.** `data-selected:` của shadcn chỉ khớp giá trị `true`, Base UI ghi giá trị rỗng, nên nền của dòng đang chọn trong Select chưa từng hiện. Kiểm bằng cách mở ra nhìn, không chỉ đọc class.
- **Ghép "đang chọn" với "đang trỏ".** Chín variant ngắn của shadcn (`data-active:`, `data-checked:`…) không thêm độ ưu tiên nên thua `hover:`: mục đang chọn thành mục thường khi trỏ vào. Viết riêng `data-active:hover:…`. Ảnh tĩnh không thấy lỗi này.
- **Trỏ cả vào thứ bị khoá, chỉ đọc, đang lỗi, đang focus.** Đặt lại màu bằng quy tắc mạnh hơn thì xoá luôn viền focus; đổi biến màu (`hover-off`) thì không. Mục nền trong suốt: bỏ hẳn class hover là chắc nhất.
- **Màu hover phải so với nền nó nằm lên.** Rail nền neutral-50 có icon hover neutral-50: có đổi class mà mắt không thấy, Figma cũng vậy.
- **Đọc màu ngay sau khi trỏ là đọc màu cũ**, vì chuyển màu chưa chạy. Chờ phần tử đứng yên rồi mới đọc (`background(el)`, `textColor(el)` trong `tests/colors.ts`).
- **Dev server giữ HTML có tên class cũ sau khi sửa class.** Đo màu hoặc phá code để thử test thì khởi động lại server, không thì xanh giả.
- **Phá code để thử test: đổi sang một màu thật sự khác ở giao diện đang thử**; hai token khác tên có thể cùng giá trị. Công cụ phải báo khi không có test nào chạy.
- **Bố cục trong khung nổi theo bề rộng của chính khung (container query), không theo màn hình.** Điện thoại nằm ngang 667 × 375 vẫn đủ hai cột.
- **Khung không viền của Figma vẽ trên nền phủ tối sẽ chìm** khi trang ở giao diện tối hoặc không có lớp phủ: luôn có viền.
- **Nền kính lấy màu của thứ phía sau**: đo chữ trên cả nền đen và nền trắng.
- **Biến CSS đặt ở phần tử bọc không tới được khung nổi** (portal nằm cuối body): truyền qua context rồi đặt vào `style` của khung.
- **Đừng tìm khung nổi bằng `data-slot`**, nơi dùng đổi tên được (Date picker đổi): tìm theo `role` hoặc ref.
- **Thư viện không tự giấu nội dung riêng của mình.** Sonner xếp chồng toast nhưng chữ của toast cao thò ra dưới toast thấp: xếp thử các toast khác cỡ rồi nhìn.
- **"Dừng khi focus" phải thử bằng phím Tab**, không chỉ bằng chuột: sonner chỉ dừng đếm khi rê chuột.
- **Canh giữa trong khung đang trượt bề rộng thì nội dung chạy theo.** Cho phần bên trong bề rộng cuối cùng ngay từ khung hình đầu. Đo từng khung hình bằng `requestAnimationFrame`.
- **Phần khuyết vẽ bằng một hình đè lên để lại viền màu mảnh**: cắt bằng `mask`. Vòng tròn nét đứt cần `pathLength` là bội số của chu kỳ nét.
- **Lượng đã dùng trên một giới hạn là `meter`, việc đang chạy là `progressbar`.** Trông giống nhau, trình đọc màn hình đọc khác nhau.
- **Phần tử có lề riêng đặt vào khung cũng có lề là lề cộng đôi** (Search bar trong App bar): để nó tự bỏ lề ở chỗ đó.
- **`<header>` trong hộp thoại thành banner của cả trang** vì khung nổi nằm ngoài `main`: dùng `div`.
- **Hàm đo màu cũng bị chế độ tương phản cao đổi màu**: phần tử thử phải tắt `forced-color-adjust`, không thì so màu hệ thống với màu hệ thống.
- **Lớp mờ dần (mask) làm nhạt cả viền** ở chế độ tương phản cao: thêm `forced-colors:mask-none`.
- **Vùng cuộn chỉ có chữ phải nhận focus.** Chrome tự cho nên thử trên Chrome không thấy thiếu; axe báo khi mở hộp thoại ra. Quét axe trên từng khung nổi đang mở, không chỉ trên trang.
- **Đọc mã thư viện trước khi nói nó làm gì.** Base UI Meter ghi phần trăm của khoảng (8 trên 10 là 80%), không phải của 100.
- **Nút bấm được mà không làm gì là lỗi, dù test ghi "không mở" vẫn xanh.** Color input chỉ đọc để lại nút "Open color picker" vẫn Tab tới, vẫn bấm được. Trạng thái chỉ đọc thì tắt nút, giữ chữ đọc và chép được.
- **`tests/a11y-open.spec.ts` mở từng khung nổi rồi mới quét axe**: thêm trang có khung nổi thì thêm tên vào danh sách ở đầu tệp.

## 25/12/2026: công cụ kéo thả, bản đồ, đồng bộ hai chiều với Figma

- **Thứ kéo được phải thử bên trong một khung cũng kéo được.** Slider, Resizable, Tree view nằm trong Drawer từng kéo cả ngăn đi.
- **Chạm rồi cuộn thì trình duyệt gửi `pointercancel`, không gửi `pointerup`.** Quên xử lý là mục kẹt ở trạng thái đang kéo.
- **Nút vừa bấm vừa kéo: test bấm phải có rung tay 2 px**, không thì cú bấm thật bị tính là kéo.
- **Menu mở từ một dòng không được che chính dòng đó** trên điện thoại; dời mục xong (kéo, phím hay menu) thì cuộn nó vào khung.
- **Hàm gọi muộn (tải ảnh xong, hết giờ) phải đọc prop mới nhất**, không giữ bản lúc bắt đầu.
- **Hút về mốc chỉ dành cho tay kéo.** Bàn phím, trình đọc màn hình đặt số nào ra đúng số đó.
- **Con trỏ ra ngoài khung mà bị kẹp toạ độ thì góc đứng yên ở góc khung**: tính góc bằng toạ độ thật.
- **`preventDefault()` ở pointerdown làm lần focus bằng script sau đó hiện vòng focus cho cả người dùng chuột.**
- **Chrome không có giao diện thì không chạy phím tắt của trình duyệt**: test phím tắt bằng `defaultPrevented`.
- **Màu mang nghĩa mà dùng token biến mất ở chế độ tương phản cao là sai token.**
- **Xem HTML của máy chủ khi tắt JavaScript.** Ba block xác thực trắng trang tới khi JavaScript chạy (`useSearchParams` dưới `Suspense` không có `fallback`), hai trong số đó đã nằm trên web nhiều ngày mà không test nào báo.
- **Bố cục theo phần trăm cần chiều cao xác định**, và giới hạn không thoả hết được thì vẫn phải còn chỗ để kéo.
- **Khoá lưu trữ đổi lúc đang chạy là một bố cục khác**: đọc bản của khoá mới, không mang số cũ sang.
- **"Trình duyệt tự lo" phải thử từng chỗ.** `overflow-anchor` chỉ giữ tin đang đọc ở giữa danh sách, không giữ ở đầu, và không có trên iPhone trước iOS 27. Nó còn che mất phần code thiếu khi test bằng Chrome.
- **Lăn chuột không dừng được cú cuộn êm do chính trang gọi**: phải tự nghe và dừng.
- **Đo sau khi vẽ xong.** Phần tử ngoài màn có chiều cao tạm, nháy một khung hình thì phải đếm bằng `MutationObserver`.
- **Viết một ví dụ thật tìm ra lỗi mà trang thử nhân tạo không thấy**: hai lỗi của Message scroller lộ ra như vậy.
- **Test đọc ngay sau thao tác thì xanh ở máy mình, đỏ ở CI chậm hơn.** Chờ đúng điều cần có: giá trị đã lưu, menu đã đóng, focus đã về.
- **Đổi cấu trúc một mảnh nhỏ dùng chung (ô màu) làm vỡ test ở trang khác.** Chạy cả test của trang có dùng nó, và chạy `tests/blocks.spec.ts` khi thêm block cả trang.
- **Hai đại lượng khác đơn vị thì hai hàng, không vẽ hai thang đo lên một khung.**
- **Bản đồ tô màu dùng tỉ lệ, không dùng tổng số**: tô tổng số thì nơi đông dân luôn đậm nhất.
- **Kiểm bản đồ bằng toạ độ đã biết của từng đảo và diện tích từng tỉnh**, kể cả khi dữ liệu lấy từ nguồn chính thức. Đường ngăn vẽ giữa hai vùng nuốt mất đảo nhỏ: vẽ viền ra ngoài.
- **Đọc giấy phép của dữ liệu trước khi dùng**: CC BY buộc ghi nguồn ở nơi người xem thấy được.
- **Số liệu mẫu đã xếp sẵn thứ tự che mất lỗi quên sắp xếp.**
- **Một cỡ mặc định viết bằng hai class theo bề rộng thì một class của nơi dùng không thay được**: để vào biến CSS.
- **Hai đường làm cùng một việc che lỗi cho nhau** khi phá code thử test: phá từng đường một.
- **Figma: gắn biến vào một lớp màu thì độ trong suốt trở về của biến.** Gắn xong mới đặt độ trong, rồi chụp lại nhìn.
- **Figma: hình vẽ dài (bản đồ) đưa vào bằng tệp SVG**, mỗi `id` thành một layer có tên; không gõ lại số.
- **So hai chiều.** Soát Figma lộ ra một lớp thừa trong code: gờ trắng trên nền trắng của Sidebar.
- **Phần tử rỗng nằm trong hàng flex vẫn ăn một khe** (`Toaster` trong hàng nút): đặt ra ngoài hàng.
- **Viết "code đang làm vậy" thì đo code trước.** Hai câu trong bảng góp ý Figma phải sửa lại vì ghi theo trí nhớ.
- **Khoảng trống thừa thì sửa ở component**, đừng dời phần tử rỗng sang chỗ khác: dời ra khỏi hàng này thì nó lại ăn khe của khung kế tiếp (`Toaster`).
- **Class không có trong theme làm phần tử trong suốt mà không báo lỗi** (`bg-white`): nhìn ảnh trên nhiều nền khác nhau.
- **Vị trí ghi trong dữ liệu phải được giữ.** Nâng cả lớp phụ đề lên để tránh thanh điều khiển thì câu đặt ở mép trên bị đẩy khỏi hình.
- **Phần trình duyệt tự vẽ (phụ đề) đo bằng cách so ảnh lúc có và lúc tắt**; không thấy khác gì thì test phải đỏ, không được coi là đạt.
- **Đọc lại dòng "Chưa làm" trong bảng ánh xạ** khi đóng một đợt: `type=action` của Color swatch nằm đó từ 17/12 mà không ai quay lại.
- **Figma: màu có độ trong đặt trong component thì ở instance hiện 100%** khi lớp màu gắn biến: dùng một lớp con riêng và đặt độ trong cho cả lớp.
- **Figma: đặt lại icon về đúng icon mặc định của property làm mất màu đã đổi**; lớp con đầu tiên của SLOT có thể là nội dung mặc định đang ẩn. Tìm property theo tên, không lấy "property chữ đầu tiên".
- **Figma: script leo lên cha để tìm "ô màu gần nhất" sẽ dừng ở khung chung và tô nhầm hàng.** Dùng id của từng hàng rồi nhìn ảnh.
- **Figma: lệnh quá giờ có thể đã chạy xong**: đọc lại rồi mới chạy lần nữa.
- **Quy tắc chữ áp dụng cả cho chữ mẫu trong Figma**, không chỉ mô tả và code.

## 25/12/2026: chữ dài và khung hình đầu tiên

- **Thử mỗi component với chữ dài hơn khung**, cả một câu lẫn một từ không ngắt được. Trang ví dụ chỉ có nhãn đẹp nên không bao giờ thấy lỗi; đo rồi nhìn ảnh.
- **Thử cả thứ phải mở ra và thứ rộng.** Menu, hộp thoại hỏng 18 trên 44 mẫu, thêm 14 mẫu ở màn 320 px; biểu đồ, lịch, bảng hỏng 27 trên 78. Tên tháng tiếng Việt dài hơn tiếng Anh, lộ ra ở điện thoại.
- **`overflow-wrap: break-word` không đổi bề rộng tối thiểu, `anywhere` thì đổi.** Đặt `anywhere` cho cả trang làm cột và nút co lại một chữ cái.
- **Chữ trần trong hàng flex không co được và không có dấu ba chấm**: bọc lại bằng `InlineText`.
- **Flex rút theo tỉ lệ kích thước nên nhãn ngắn cũng bị cắt.** Muốn chỉ mục dài hẹp lại thì chia phần như đổ nước (`SHARE_ROW`).
- **Bề rộng tối thiểu mà vẫn phải nhường được** thì dùng một thanh cao 0 bên trong thay cho `min-width`.
- **Dồn đệm vào phần tử con thì `className` của nơi dùng hết tác dụng.** Đệm nằm ở phần tử ngoài cùng.
- **Breakpoint theo màn hình trong component thì sai khi đặt vào cột hẹp**: dùng container query. Phần tử thành `@container` phải có thêm `w-full`.
- **Chọn bố cục bằng JavaScript thì HTML của máy chủ luôn sai với một nửa người dùng.** Chọn bằng CSS. Kiểm bằng cách chặn tệp script rồi so khung từng phần.
- **Phần chỉ biết sau khi đo thì chừa chỗ sẵn**, và khi hiện ra không được làm đổi chiều cao của hàng (nút hút màu làm bảng màu cao thêm 24 px).
- **CSS tự biết nội dung có tràn không**: hoạt ảnh theo vị trí cuộn chỉ chạy khi có chỗ để cuộn.
- **Đo HTML của máy chủ phải chờ React ghép xong các phần gửi sau** (thẻ `template` có id `B:`), không thì tưởng cả khối hiện trễ.
- **`scroll-smooth` trên hàng đi bằng phím mũi tên bị `focus()` cắt ngang**, mục đang focus nằm khuất. Đi hết hàng bằng phím rồi đo từng mục.
- **Chữ giữa vùng đang thấy của khung cuộn ngang**: `sticky` ở 50% chỉ đúng khi hộp không chạm mép phải của khung cha, cần lề phải âm.
- **`expect.poll(…).toEqual([])` xanh ngay lần đo đầu, khi trang chưa vẽ gì.** Chờ nội dung có mặt trước.
- **Bộ đo bỏ qua vùng cuộn thì sót lỗi bên trong; không tính cuộn dọc thì báo nhầm chữ chưa cuộn tới.** Chữ vẽ bằng `::before` thì bộ đọc chữ không thấy.
- **Test đã đỏ sẵn thì phá code thấy đỏ không chứng minh được gì.** Chạy bản nguyên trước.
- **Trước khi ghi "khác shadcn" thì đọc mã của shadcn.** Combobox của shadcn cho xuống dòng, chỉ Select giữ một dòng.
- **Ảnh so của CI vẽ chữ có màu ở rìa (LCD)**: máy này làm được y hệt bằng `channel: "chromium"` và một tệp cấu hình font, nên biết trước ảnh nào sẽ đổi.

## 25/12/2026: nhãn, giá trị và khoá của mọi ô nhập

- **Một trang có đủ mọi loại ô nhập trong Field, đọc qua cây trợ năng**, tìm ra trong một lần chạy những lỗi mà 168 trang component không cho thấy: 60 loại ô, nhiều loại nhãn trỏ sai phần.
- **In ra đúng những gì Form nhận.** Nhìn màn hình thì đúng, nhưng form nhận đơn vị tiền thay cho số tiền, năm trên lịch thay cho ngày, giờ mà mất ngày.
- **Mọi ô Base UI trong một Field nhận chung một id.** Bấm nhãn là bấm lựa chọn đầu tiên. Để component ngoài cùng đánh dấu "mọi thứ bên trong là phần phụ" một lần, không bọc từng ô bằng tay.
- **Khoá hoặc báo lỗi cả trang bằng một nút** là thấy ngay phần nào bị bỏ quên. Thử phần bị khoá bằng cả chuột: ô chỉ đọc prop `disabled` của mình thì vẫn chạy khi Field khoá.
- **Hai lớp cùng mờ 50% thì chữ còn 25%.** Sửa một chỗ trong token (`opacity-50`), không sửa từng component. Figma mờ hai lần thì sửa cả Figma.
- **`inert` trên cả khung làm nó biến mất với trình đọc màn hình.** Đặt ở phần bên trong, để nhóm và giá trị đọc được.
- **`aria-label` có thể rơi vào một `div` không có vai trò**: không báo lỗi gì, cũng không ai nghe thấy. TypeScript bỏ qua thuộc tính có dấu gạch nối. Đọc cây trợ năng.
- **Nhãn đặt lên nút thì thay mất chữ của nút.** Nút chọn ngày phải nối nhãn với ngày bằng `aria-labelledby`.
- **`aria-label` mặc định âm thầm đè lên Label đang thấy.** Muốn có tên dự phòng thì để `placeholder` làm việc đó.
- **Tên mà Base UI chỉ biết sau khi hydrate thì không được dùng để quyết định vẽ gì.** Quyết theo context.
- **Kiểm id ngay khi trang vừa tải thì báo nhầm**: nhãn nối xong chậm hơn tới một giây. Đo lặp lại tới khi ổn.
- **Ghép vài component thành một form thật** lộ thêm hai lỗi: lịch lệch mép với ô, mở bằng phím thì focus đứng ở nút lùi tháng và tooltip che mất nút mở.
- **Đo cả trạng thái lỗi trong Figma.** Icon lỗi 20 px thay vì 16 nằm đó từ đầu, không test nào đo.
- **So chỗ của từng phần trước và sau một thay đổi lớn, trên mọi trang**: tìm được bốn chỗ lệch ngoài ý muốn mà test không thấy.
- **Thêm phần tử đầu tiên vào một cột flex là đổi đường chân chữ của cả control**: hàng canh theo chân chữ bị lệch 10 px.
- **Test bấm phím ngay sau khi mở menu trượt một lần trong vài trăm lần.** Đo với nhiều độ trễ để biết lỗi ở component hay ở test, rồi chờ đúng trạng thái (focus đã vào menu), không thêm thời gian chờ.
- **Sửa xong gốc thì tìm các chỗ né lỗi cũ** (`grep` câu "không bọc Field vì"): sáu block còn tự nối tay.
- **Trước khi ghi giá trị mặc định vào docs thì đọc code.** Hai câu viết theo trí nhớ đều sai.
- **Xem trang docs ở cỡ điện thoại.** Mẫu chữ ở trang Typography bị cắt còn "A…", khối mã dài chạy dưới nút chép.
- **Tìm thử bằng đúng chữ người Việt sẽ gõ.** Trang Colors, Typography không ra với "màu", "phông chữ".
- **Script khởi động lại server chỉ tắt server của chính nó.** Tắt theo tên làm mất cả server mà test khác đang dùng.

## 25/12/2026: khung nổi trên màn nhỏ, bàn phím ảo

- **Bàn phím ảo không làm đổi `100dvh`, `100vh` hay `position: fixed`**, chỉ thu `visualViewport`. Khung giữa màn vì vậy bị che nửa dưới. Đặt khung theo khoảng còn thấy.
- **Khoảng còn thấy quá thấp thì cho cả hộp thoại cuộn**, không cố giữ đầu và chân đứng yên: phần giữa chỉ còn một khe.
- **Chỉ đặt lại chỗ khi kích thước khoảng còn thấy đổi hoặc focus chuyển.** Bám theo mọi lần người dùng kéo màn thì khung giật.
- **Test 320 px đã có từ lâu nhưng chưa từng mở khung nổi nào**: Date picker mất cả cột Chủ nhật mà mọi test vẫn xanh. Quét trang thì quét cả thứ phải bấm mới hiện.
- **Quét khung nổi theo cả hai chiều**: màn hẹp (320) và màn thấp (điện thoại xoay ngang, cao 390). Màn thấp lộ ra nút Apply nằm dưới mép màn.
- **Kích thước cứng che lỗi của khung bên ngoài.** `left: 50%` không kèm bề rộng thì khung chỉ được nửa màn; lịch cứng 280 px làm không ai thấy. Cho một phần co được thì đo lại mọi khung chứa nó.
- **Chân đứng yên kéo theo hai lỗi mới**: che phần tử đang focus (cần `scroll-padding`) và che viền vẽ bằng `inset` của khung (vẽ viền lên trên nội dung).
- **Chân đứng yên cũng phải biết nhường chỗ**: chân ba hàng cao 164 px trên màn 256 px (phóng to 400%) che gần hết lịch. Đặt ngưỡng theo chỗ còn lại cho nội dung, không theo tên thiết bị.
- **Test vẫn xanh vì trình duyệt tự làm hộ**: `focus()` tự cuộn ô vào giữa, `overflow: hidden` vẫn cuộn được bằng lệnh. Đặt ô ở sát mép và hỏi: ngón tay có làm được không.
- **Phá code mà test vẫn xanh cũng có nghĩa là đoạn code đó thừa.** Một class của Dialog bị xoá vì lý do này.
- **Phép đo báo đỏ chưa phải là lỗi, cho tới khi xem ảnh.** Image upload bị báo nhầm vì tên tệp mẫu vốn dài hơn ô.
- **Thuộc tính `data-…` mới có thể trùng với thứ component khác đang đọc qua `in-data-…`** (Combobox đã dùng `data-keyboard`). `grep` trước khi đặt tên.
- **Bốn block quên chế độ giảm chuyển động vì mỗi tệp tự hỏi trình duyệt.** Một hàm dùng chung, kèm luật kiểm để không ai tự viết lại.
- **Quét nhiều trang thì dùng bản production**: server phát triển giữ mọi trang đã dựng trong bộ nhớ rồi bị tắt giữa chừng.
- **Đường cắt (`clip-path`) trong ảnh vector xuất từ Figma có thể không cắt gì**: so từng điểm ảnh rồi bỏ.

## 25/12/2026: so từng trang trước và sau

- **So vị trí mọi phần tử của mọi trang trước và sau một đợt sửa lớn, và giải thích từng chỗ lệch.** Lần này lộ hai lỗi mà không test nào báo: tên miền trong Sources bị cắt dù còn chỗ, công tắc trong Choice card nhỏ đi một cỡ.
- **Chỗ lệch không giải thích được thường là lỗi có từ trước.** Công tắc nhỏ đi vì React bọc phần tử của Server Component trong vỏ "lazy" khi gói dữ liệu quá 3.200 byte: thêm vài dòng chữ ở đầu trang là phần tử khác bị bọc.
- **Lỗi tuỳ kích thước thì ép kích thước về mức xấu nhất rồi so.** Hạ ngưỡng 3.200 xuống 0 trong một bản build thử ở thư mục riêng (thay tệp bằng bản mới, không sửa tại chỗ vì `node_modules` của pnpm dùng chung tệp), rồi so DOM của 617 trang.
- **Hai phần chữ chung một hàng: đừng giới hạn cứng "tối đa một nửa".** Bên kia ngắn thì phần này vẫn bị cắt. Dùng `SHARE_ROW` cho cả hai.
- **So trước sau thì so đủ mọi bề rộng mà test đang quét.** Em so block ở 1360 và 390, bỏ 768: đúng bề rộng đó có một block tràn ngang, tới CI mới lộ.
- **Class gốc có tiền tố (`data-[…]:`, `in-…:`) thì `className` của nơi dùng không thay được**: tailwind-merge không gộp, độ ưu tiên lại cao hơn. Chọn class trần bằng JavaScript theo giá trị đã biết. Đổi class trần thành class có tiền tố là đổi API.
- **Một luật cho cả trang (`overflow-wrap`) biến lỗi 1 px không ai thấy thành từ bị bẻ đôi.** Thêm luật kiểu này thì tắt bật nó trên mọi trang rồi so số dòng của từng đoạn chữ.
- **Xem từng ảnh so thay đổi, kể cả khi đoán trước là đúng ý.** "100 / %" nằm trong 40 ảnh "chỉ khác nét chữ", không test nào báo.
- **"Không còn animation nào chạy" chưa phải là đã đứng yên.** Ngăn kéo có một nhịp trước khi bắt đầu trượt (`data-starting-style`): máy CI chậm đo đúng nhịp đó. `settled()` nay chờ hết nhịp này và đòi hai lần đo liền nhau giống nhau.
- **"networkidle" không có nghĩa là React đã gắn xong.** Phần nằm trong `Suspense` gắn sau cùng. Test so "trước và sau khi JavaScript chạy" đo lúc đó thì so HTML của máy chủ với chính nó, luôn xanh. Chờ tới khi mọi phần có `__reactFiber` rồi mới đo.
- **Đếm chỗ phá thử từ dữ liệu, không cộng dồn các đợt.** Cộng dồn ra 164, đếm lại chỉ có 152 chỗ khác nhau.

## 26/12/2026: tự cài như người mới

- **Làm theo trang cài đặt của chính mình trên một dự án trống, rồi so ảnh với website.** Trang Installation cũ build được nhưng ra bo góc, font và nền của shadcn. Website có thêm vài dòng CSS mà người cài không có, nên không ai thấy. "Build được" không nói gì về giao diện.
- **Website phải dùng đúng những gì người cài nhận được.** Thứ gì component cần thì nằm trong token hoặc trong registry; `globals.css` của website chỉ nạp chúng.
- **Viết lệnh nào vào docs thì chạy lệnh đó trước.** `add …/base.json` trông hợp lý nhưng dừng ở "Unknown registry"; `init` thì chạy ở cả ba loại dự án. Trả lời các câu nó hỏi, rồi xem từng tệp nó ghi.
- **Đọc mã của công cụ trước khi đoán.** Thứ tự ghi tệp, cách thêm font, cách gộp `@layer base` của shadcn CLI đều nằm trong repo của họ.
- **Dự án khác bật TypeScript chặt hơn mình.** Mẫu Vite dừng build vì `import * as React` thừa trong 15 tệp; create-t3-app báo 249 lỗi chỉ số mảng; React Router chỉ có thư viện ES2022 nên thiếu `toSorted`, `findLastIndex`. Đọc tsconfig thật của từng mẫu dự án rồi đặt cấu hình chặt nhất cho riêng thư mục registry (`registry/tsconfig.json`).
- **Lỗi chỉ số mảng của TypeScript là câu hỏi "nếu danh sách trống thì sao".** Trả lời từng chỗ, đừng thêm `!` hàng loạt: Questionnaire với `items={[]}` làm hỏng cả trang, và đó là lúc câu hỏi còn đang tải.
- **Đoạn mã trong docs là mã, phải biên dịch.** 166 đoạn thiếu import hoặc gọi sai prop, đọc bằng mắt nhiều lần vẫn sót.
- **Lấy mã ví dụ từ chính ví dụ đang chạy.** Bản chép tay cạnh ví dụ sẽ lệch dần; sinh lúc build và dừng khi không lấy được thì không lệch.
- **Câu "shadcn không có" có hạn dùng.** Attachment, Bubble, Message, Code block đã có ở shadcn từ tháng 6 và 10. Mỗi lần đối chiếu thì so danh sách export của họ bằng script, không nhớ.
- **Danh sách lỗi người khác vừa sửa là ý tưởng test rẻ.** Thử 13 lỗi shadcn sửa tháng 12 trên component của mình thì ra một lỗi thật ở Sidebar.
- **Bảng cuộn ngang trên điện thoại giấu cột cuối mà không báo gì.** Bảng từ ba cột trở lên thì xếp dọc từng hàng ở màn hẹp.
- **Script chạy trong terminal giả phải có cỡ cửa sổ.** Cỡ 0 × 0 làm CLI đứng im, trông như lỗi của nó.

## 26/12/2026: thử bằng ngón tay

- **Test chỉ dùng chuột thì không thấy lỗi của điện thoại.** Chạy lại cả bộ test với `tap()` thay `click()` lộ ra con số của Slider field nhảy khi chạm, lời trích không mở được, nút của Message bắt nhầm cú chạm. Bộ chuyển đổi chỉ là một tệp thay `@playwright/test`.
- **Nội dung chờ rê chuột là nội dung không có trên điện thoại.** Tailwind v4 đặt `hover:` trong `@media (hover: hover)`, Tooltip của Base UI không mở bằng chạm. Quét class ẩn cho tới khi rê, và hỏi từng Tooltip: đây là tên của nút hay là thông tin?
- **So cái nhìn thấy được ở máy tính và điện thoại cho mọi block.** 31 trong 437 block thiếu nội dung trên điện thoại vì code theo đúng bản vẽ mobile. Bản vẽ là hình tĩnh, vẽ ít mục cho gọn; code thì không được giấu.
- **So các biến thể trong Figma với nhau trước khi ghi "khác Figma".** Bản mobile thiếu link SSO hay ô đăng ký là Figma vẽ thiếu, thì vẽ thêm.
- **Property có trong Figma chưa chắc làm gì.** 113 lớp mất liên kết với property của set, bật tắt không thấy gì. `scan-variants.js` tìm được; sau khi nhân bản hay chuyển biến thể sang set khác thì chạy lại.
- **Vẽ thêm biến thể thì xem đủ mọi trạng thái, kể cả focus.** Vòng focus của 64 thẻ có ảnh bị khung cắt mất.
- **Sự kiện của React nổi lên theo cây component, xuyên qua portal.** Khung nghe bấm hay phím phải hỏi `event.currentTarget.contains(event.target)`; phím thì nghe ở pha nổi lên và bỏ qua khi `defaultPrevented`.
- **Phần tử `opacity-0` vẫn nhận chạm.** Đang ẩn thì thêm `pointer-events-none`.
- **Đổi cả cây theo media query là gỡ nút ra rồi vẽ lại.** Cú bấm sớm, focus đều mất. Giữ một nút, chỉ đổi phần nổi, và đọc bề rộng lúc bấm (`matchesMedia`). Nhánh điều kiện đổi thẻ bọc cũng gây đúng lỗi này.
- **Trình duyệt thử có chuột ảo ở góc 0,0.** Sau một cú chạm nó gửi `mouseout`, điện thoại thật không gửi. Xem trình duyệt có tự gửi sự kiện không rồi hãy gọi là lỗi.
- **Ảnh chụp cả trang của Playwright tắt chế độ cảm ứng.** Muốn ảnh cảm ứng thì đặt khung nhìn cao bằng trang, hoặc dùng `clip`. Nhìn ảnh phải thấy đúng chế độ đang cần.
- **Context mới trong một test nhận cả `test.use`.** Cần máy không cảm ứng thì ghi rõ `hasTouch: false, isMobile: false`.
- **Luật kiểm mới phải thử trên chỗ có lỗi thật.** Bản đầu của `hover-only` bỏ sót Tree view và báo nhầm lớp bóng của Button.
- **Thử phá code ở thư mục khác thì cài đúng phiên bản thư viện của nhánh, và chạy test một lần trên mã chưa sửa.** Đợt trước một thư mục thử còn Base UI 1.9, phải chạy lại mới biết chỗ đỏ là do test bắt được.
- **Công cụ ghi cứng thư mục thì chạy ở nơi khác vẫn báo "đạt".** Kết quả phải nói đã xét bao nhiêu tệp; 0 tệp là hỏng.
- **Quét file Figma lớn thì canh giờ ở vòng lặp trong cùng.** Một trang nặng (Badge) đủ làm cả lượt quá 60 giây.
- **Sửa mô tả thì so ngôn ngữ của mọi mô tả cùng loại.** 88 block còn mô tả tiếng Anh trong registry trong khi trang docs đã tiếng Việt.

## 26/12/2026: hôm nay là của người xem

- **Test chỉ đỏ trên CI là lời nhắn, không phải nhiễu.** Nút Date picker "lúc bấm được lúc không" trên máy chậm là vì nó thật sự mờ và khoá một nhịp ở mỗi lần mở trang. Trên máy nhanh không ai thấy.
- **Bọc `Suspense` để build qua là giấu triệu chứng.** Câu hỏi đúng là "máy chủ có biết điều này không". Không biết thì vẽ phần đã biết, để trống phần chưa biết, không giữ cả component lại.
- **Khung chờ viết tay sẽ lệch.** Trước đây mỗi loại lịch có một ô trống tự đoán chiều cao. Vẽ chính component với một ngày bất kỳ rồi ẩn phần theo ngày thì cỡ luôn đúng.
- **Ẩn bằng mắt chưa đủ, còn tên đọc.** `aria-label` ghi "Thursday, January 1, 2026" trong lúc chưa biết hôm nay là một ngày giả đối với trình đọc màn hình. Đọc cây trợ năng (`ariaSnapshot`) của trang tắt JavaScript mới thấy.
- **Bỏ một ngoại lệ trong test thì thấy thêm lỗi.** Test khung hình đầu từng chờ các chỗ trống được lấp rồi mới đo, nên không bao giờ thấy chúng.
- **Dữ liệu tới sau là một trạng thái phải thử.** Time slot picker chỉ tính ngày mở đầu tiên một lần lúc chưa có giờ nào, nên đứng mãi ở hôm nay.

## 26/12/2026: phím trong hàng nút, trình duyệt cũ

- **Vai trò ARIA là lời hứa về phím.** `role="toolbar"` không kèm phím mũi tên thì trình đọc màn hình hướng dẫn sai người dùng. Axe không báo loại này; phải bấm thử.
- **Trước khi gọi một hàm trình duyệt mới, tra nó có từ bản nào.** TypeScript nhận mọi hàm của trình duyệt mới nhất. `checkVisibility` làm nhãn của mọi nhóm hỏng trên iPhone chưa lên iOS 17.4 mà mọi test trên Chromium đều xanh.
- **Đọc lại câu "trình duyệt chưa hỗ trợ thì giữ như cũ" rồi thử thật.** Câu đó đúng với Textarea, sai với Editable heading: ô cao một dòng và cắt phần tràn, nên mất chữ.
- **Thuộc tính có trong bảng props phải được đo, không chỉ ghi.** `rows` của Textarea đứng trong bảng từ đầu mà không có tác dụng ở trình duyệt mới.
- **Giả làm trình duyệt cũ rồi so với trình duyệt mới** thì không phải tự nghĩ ra con số đúng: hai bên lệch nhau là lỗi. Cách này bắt ngay bản đầu của `useFieldSizing` ghi đè chiều cao mà nơi dùng đặt.

## 26/12/2026: giữ focus khi nút bị khoá hay biến mất

- **Quét trang docs chưa đủ, phải viết ra tình huống thật.** Hai lượt quét 9.597 lần bấm không gặp "xoá dòng từ hộp thoại xác nhận" hay "danh sách trong popover", vì không ví dụ nào có. Dựng trang thử theo việc người dùng làm, rồi đọc mã của từng thẻ `<button>`.
- **Lượt quét chỉ thấy nút đang hiện.** Nút Cancel của Search bar chỉ hiện lúc ô có focus nên cả hai lượt đều bỏ qua.
- **Một dấu hiệu nhìn thấy được thay cho nhiều suy đoán.** "Viền focus đang hiện" (`:focus-visible`) gọn và đúng hơn ghi nhớ phím nào, chuột hay chạm, `event.detail` bằng mấy.
- **Đọc mã trình duyệt khi không có máy thật.** WebKit ghi rõ nút không nhận focus bằng chuột nếu không có `tabindex`. Từ đó viết được bản mô phỏng 10 dòng chạy trong Chromium và bắt đúng lỗi.
- **Test lúc đỏ lúc xanh thì ghi lại chuỗi sự kiện.** In `focusin`, `focusout`, `click` kèm thời gian là thấy ngay focus bị kéo về nút ngày 34 ms sau khi bấm ô giờ. Đó là lỗi người dùng gặp thật, không phải test yếu.
- **Truyền prop là đổi cả luật mặc định.** `finalFocus` của Base UI không chỉ đổi nơi nhận focus mà còn bỏ luôn phép hỏi "focus đã sang chỗ khác chưa". Đọc mã nguồn chỗ prop được dùng, không chỉ đọc dòng mô tả.
- **Base UI che cả trang phía sau hộp thoại bằng `aria-hidden`**, gỡ xong mới tới lượt nút của mình. Tính trước danh sách điểm dừng thì đừng loại phần đang bị che.
- **Ref dạng đối tượng không biết phần tử đã đổi thẻ.** Phân trang đổi `a` thành `button` là một phần tử khác; dùng ref dạng hàm để gắn lại.
- **Thẻ `a` không có `href` vẫn báo `tabIndex` 0** dù không nhận focus được. Hỏi trình duyệt "đang đứng được ở đâu" thì phải loại nó.
- **Phép phá xanh là câu hỏi cho cả code lẫn test.** Bỏ điều kiện "focus phải ở nút" mà test vẫn xanh: điều kiện đó chặn mất trường hợp Enter trong ô nhập gửi form rồi form biến mất. Bỏ `|| undefined` vẫn xanh: Base UI coi hai giá trị như nhau, câu ghi chú trong code nói sai. Bảy phép xanh của lượt này cho ra hai chỗ sửa code và năm test mới.
- **Tối ưu cũng phải qua test.** "Bấm chuột thì khỏi ghi lần bấm" nghe đúng, nhưng làm hỏng việc mở hộp thoại bằng chuột rồi xác nhận bằng phím; test có sẵn bắt ngay.

## 26/12/2026: dữ liệu trống và cách đưa focus của Safari

- **Quét tìm `NaN` và lỗi không thấy được "vẽ sai nghĩa".** Phép quét chỉ gặp 1 trong 16 chỗ; 15 chỗ còn lại (điểm lẻ biến mất, vòng có khe, cột trống, thang 0 đến 0,1) phải nhìn ảnh từng ca. Mở cả khung nổi ra xem: khung trống của Select và cột giờ trống của Date picker chỉ hiện khi đã mở.
- **So trước và sau thì dùng hai bản production.** Máy chủ dev vẽ biểu đồ chậm nên ảnh khác nhau giả, và phình bộ nhớ tới khi bị hệ điều hành dừng.
- **Việc cần xong giữa hai lần bấm phím thì gắn vào sự kiện, không gắn vào `setTimeout`.** Hàng nút trả lại `tabindex` bằng hẹn giờ: Tab rồi Shift+Tab bấm liền là vào nhầm nút. Chỉ lộ ra khi máy bận.
- **Truyền `undefined` cho một prop là xoá mặc định của thư viện.** `tabIndex={active ? undefined : -1}` làm mất `tabindex="0"` mà Base UI đặt sẵn, nên Safari không đưa focus vào nút nữa. Muốn mặc định thì ghi rõ giá trị.
- **Bản mô phỏng cũng phải đúng như bản thật.** Mô phỏng Safari đưa focus mà quên tắt viền làm một test đỏ oan. Trước khi tin một test đỏ, soi lại chính công cụ mô phỏng.

## 26/12/2026: trạng thái khoá

- **Đổi tên biến thể Tailwind là đổi cả thứ tự ưu tiên.** Thay `disabled:` bằng `data-disabled:` xong thì class đó thua `hover:`, nên File upload và Tag đổi màu khi trỏ vào lúc đang khoá. Lỗi do chính lần sửa trước tạo ra, CI bắt được. Sau loại sửa này phải chạy `hover-states` ngay.
- **Ví dụ trong docs chỉ có một phần trạng thái.** 75 trong 180 component nhận `disabled` mà không trang nào vẽ bản khoá, nên các phép quét trang docs không thể thấy. Muốn phủ hết thì quét kiểu TypeScript để có danh sách, rồi dựng trang thử vẽ từng cái.
- **Đặt bản khoá cạnh bản thường.** Đứng một mình thì mục khoá của Segmented control trông vẫn ổn; đặt cạnh nhau mới thấy hai bản giống hệt. `text-disabled` và `text-quaternary` cùng là một màu ở giao diện sáng.
- **Test xanh rồi vẫn phải nhìn ảnh.** Test chỉ hỏi "có khác bản thường không", nên không thấy chữ bị mờ hai lần. Thấy bằng mắt xong thì dạy lại cho test: đo độ đậm của từng chữ, từng icon.
- **Ép thuộc tính vào trang có sẵn để quét thì báo sai rất nhiều** (component chọn hình bằng JavaScript không đổi theo). Dựng component với prop thật đáng tin hơn.
- **Trước khi đặt luật mới, tìm trong Figma xem đã có luật chưa.** Readme ghi sẵn "disabled: mờ 50% cả component"; chính Figma vẽ sai luật đó ở ba bộ.
- **Nhấn bằng chuột thì luôn đang trỏ.** Class của lúc trỏ che mất class nhấn bị thiếu, chỉ người dùng cảm ứng mới thấy. Muốn thử riêng lúc nhấn thì giả màn cảm ứng rồi bật `:active` bằng công cụ của trình duyệt.
- **Phá thử mà test vẫn xanh thì tìm cho ra lý do.** Lần này có đủ ba loại: class thừa (bỏ), test đọc một giá trị đổi mà mắt không thấy (màu viền của `outline: none`), và phép phá chưa đủ mạnh (viền xanh vẫn còn). Chỉ loại hai là lỗ hổng của test.
- **Quét cả mặt khung, không chỉ tâm.** Con trỏ ở giữa ô đúng, nhưng ở icon cạnh ô thì sai.
- **`fill` ngay sau khi mở trang có thể rơi đúng lúc React đang nhận trang**: chữ mới chèn trước chữ cũ, hay không tới được component. Trước lần gõ đầu tiên thì chờ `hydrated(page)` (`tests/hydrated.ts`), không chờ `networkidle`.

## 26/12/2026: thêm chức năng cho ngang shadcn

- **Đọc mã nguồn của thư viện trước khi dựng lên trên nó.** Base UI đặt lại nấc của Drawer ngay khi ngăn mới bắt đầu trượt ra, sonner gỡ toast theo id 200 ms sau khi đóng. Docs không nói cả hai chuyện này; đoán thì nội dung nhảy giữa chừng, toast mới bị gỡ theo toast cũ.
- **Thư viện đo ngay sau khi đặt một biến thì đừng cho chính biến đó chuyển động.** Ngăn còn đang trượt mà Base UI đã đo chỗ của ô đang gõ thì đo sai, chân ngăn nằm lại sau bàn phím.
- **Chức năng của shadcn mang về phải dùng được bằng mọi cách nhập.** Tay nắm của họ chỉ để trang trí, đổi nấc phải kéo. Của mình bấm cũng đổi được, vì người dùng bàn phím và trình đọc màn hình không kéo được.
- **Vẽ chức năng mới trong mọi hoàn cảnh nó sẽ gặp rồi nhìn ảnh:** nền tối, tương phản cao, viết từ phải sang trái, 320 px, bàn phím ảo. Tương phản cao làm mất hẳn ảnh đang tải (lớp phủ thành nền đặc), viền của khung mã thành hai nét; test đang có không bắt được.
- **Hỏi "nếu thứ này không có thì sao" cho từng prop:** `progress` là 0 chia 0, `src` là ảnh HEIC Chrome không mở được, mã thấp hơn khung thu gọn. Component nào cũng có một chỗ như vậy.
- **Toast đang mờ dần vẫn nằm trong trang**, nên câu kiểm "toast còn đó" chạy ngay sau khi hết giờ thì luôn đạt. Phải tua thêm quá lúc nó biến mất rồi mới hỏi. Tổng quát: câu kiểm "vẫn còn" phải hỏi sau khi mọi chuyển động có thể làm nó mất đã xong.
- **Phá thử từng dòng mã mới, kể cả dòng trông hiển nhiên.** Phần Toast có 20 phép phá thì 9 phép lọt: test chỉ đi con đường thẳng, chưa đóng toast rồi gọi lại đúng id, chưa thử tiêu đề là phần tử React. Chín chỗ đó đã có test.
- **Hai làn phá thử chạy cùng lúc làm máy quá tải và báo đỏ giả** (hết 30 giây chờ). Chỉ tính phép phá đỏ vì câu kiểm, không tính đỏ vì hết giờ.
- **Phần tử con không đổi cỡ được trong một instance Figma**: `resize()` bị bỏ qua mà không báo. Bố cục có cỡ ô khác phải là biến thể riêng của component.

## 26/12/2026: khớp nốt với Figma, thanh bên và thanh đầu ứng dụng

- **"Phần này là Blocks" trong ghi chú không có nghĩa là block đó có thật.** Bảng ánh xạ ghi thanh đầu ứng dụng, thẻ nổi bật, năm kiểu thanh bên là Blocks, nhưng chưa ai dựng. So từng thuộc tính Figma với code mới thấy. Ghi chú trỏ tới thứ khác thì phải mở thứ đó ra xem.
- **Quyết định cũ lấy từ Figma vẫn có thể sai.** Nút icon cắt phần tràn vì Figma bật Clip content, đã duyệt từ 12/12 với số đếm "3". Lần đầu dùng thật với "10" thì số bị cắt. Component có số thì thử giá trị rộng nhất trước khi chốt.
- **Hai bản chép của cùng một phần sẽ lệch nhau.** App shell có thanh bên riêng, vẽ ⌘K, chuông, ô tìm mà không nút nào làm gì. Dùng chung phần của block thanh bên thì sửa một chỗ là đủ.
- **CI đỏ vì một lý do biết trước thì vẫn phải đọc mọi job khác.** "Ảnh so" đỏ là dự kiến, nên bốn lần đẩy liền không mở các job còn lại, trong khi có năm lỗi thật nằm ở đó. Đọc nhật ký của từng lần đẩy, và chạy axe, reflow, tương phản cao, lần vẽ đầu cho trang mới trước lần đẩy đầu tiên.
- **Rebase xong phải chạy `tsc` rồi mới đẩy.** Hai nhánh cùng thêm một khoá trùng tên, từng nhánh đều đúng, ghép lại thì mười job đỏ vì một dòng.
- **Đổi nhánh hoặc sửa component thì khởi động lại máy chủ dev trước khi đo.** Máy chủ giữ CSS cũ: vòng phá thử đầu tiên có 35 phép đỏ mà chẳng chứng minh được gì. Công cụ phá thử nay chạy mã chưa phá trước và tự dừng nếu bản đó đỏ.
- **Phép phá lọt qua thì viết test thật cho nó, đừng chỉ xếp loại.** Viết test cho "mở trang ở tab cuối" thì lộ ra lỗi đang có trên web: tab đang chọn khuất 72 px sau nút cuộn.
- **Phép phá không làm hỏng gì có khi là do hai class làm cùng một việc.** `min-w-0` và `minmax(0,1fr)` cùng lúc: bỏ một thì cái kia vẫn đỡ. Bỏ hẳn cái thừa, phép phá sẽ đỏ.
- **Test mở lại trang 24 lần thì quá giờ trên máy chậm.** Mở mỗi trang một lần rồi đổi cỡ màn: từ quá 30 giây còn khoảng 8 giây, và thử luôn được lúc người dùng kéo cửa sổ.
- **Một luật chỉ nằm trên giấy thì vẫn bị phá.** "Khung có vòng focus phải có nền và bật Clip content" đã ghi trong AI Guide năm chỗ từ tháng 11, vậy mà cuối tháng 12 còn 251 khung sai, trong đó 29 vòng focus không ai thấy. Luật nào máy quét được thì viết công cụ quét, chạy lại sau mỗi đợt: `scripts/figma/scan-spread.js`.
- **Ảnh chụp không giống dữ liệu thì dữ liệu chưa đủ, đừng kết luận là ảnh sai.** FB-39 từng được đóng với lý do "lỗi hiển thị của Figma" vì effect style đã gắn đúng. Nguyên nhân thật là khung tắt Clip content. Tìm tới lúc giải thích được hình rồi mới đóng.
- **Trước khi đổi cấu trúc một component Figma, đếm xem instance đã đè những gì.** Định thêm lớp nền riêng cho Icon button thì thấy 387 trên 1.525 instance tự đặt bo góc ở lớp gốc: đổi là hỏng hết. Đếm mất một phút, đỡ được cả đợt sửa lại.
- **Mô tả trong Figma cũng cũ đi.** Năm component ghi "code chưa làm" dù đã làm từ mấy tuần trước. Thêm chức năng vào code thì tìm cả trong mô tả Figma, không chỉ trong docs.
- **`click()` của Playwright không chứng minh người dùng thấy được nút.** Nó tự cuộn cả khung `overflow: hidden` để lôi nút ra rồi bấm. Nút nằm ở mép thì hỏi `document.elementFromPoint` trước khi bấm.
- **Menu đóng xong focus mới về nút.** Gõ phím ngay sau khi chọn thì có lúc trúng, có lúc trượt: test xanh đỏ thất thường. Chờ menu biến mất và nút có focus rồi mới gõ.
- **Đo lúc đang trượt thì đặt thời gian, đừng đếm khung hình.** Máy chậm bỏ khung hình nên test nhận về danh sách rỗng. `getAnimations()`, dừng lại, đặt `currentTime` tới từng mốc rồi đo.
- **Một test là lý do đỏ của nhiều phép phá không liên quan thì chính test đó có vấn đề.** Mười phép phá đỏ vì cùng một test thẻ tài khoản; chạy lại trên mã chưa phá thì test đó đỏ hai trên sáu lần. Sửa test rồi phá lại cả mười.
- **Điện thoại dùng nhánh mã khác thì cần test riêng.** Bỏ dòng "trong ngăn kéo thì nhóm mở tại chỗ" mà test vẫn xanh, vì mọi test nhóm đều chạy ở màn rộng. Mỗi chỗ rẽ theo cỡ màn phải có một test ở cỡ đó.
- **Máy chủ dev có thể bỏ lỡ một lần sửa tệp.** Tệp đã trả về như cũ mà máy chủ vẫn chạy bản bị phá, nên mười một phép phá sau đó đỏ oan. Một phép đỏ chỉ tính khi chính test đó xanh lại trên mã gốc; một phép xanh chỉ tính khi chạm lại tệp đang phá rồi chạy thêm lần nữa.
- **Công cụ quét báo "không có gì" thì thử nó ở chỗ đã biết là sai.** Công cụ tìm đường kẻ đôi chạy lần đầu không ra kết quả nào, kể cả ở hàng tab vừa thấy lỗi bằng mắt: bộ lọc màu trong suốt loại nhầm cả màu đen.
- **Tắt một nét ở giao diện thường thì tắt luôn bản của nó ở tương phản cao.** `shadow-none` bỏ được bóng nhưng không bỏ `forced-colors:border-b`, nên người dùng tương phản cao thấy hai đường kẻ.
- **Sửa một component thì chạy mọi test quét trang cho trang docs của nó, không chỉ test vừa viết.** Bỏ nét đôi ở Avatar vuông đúng với cỡ nhỏ, nhưng cỡ 5xl và 6xl mất luôn khung trong. Test "giữ khung" có sẵn bắt được, chỉ là không ai chạy trước khi đẩy. Tên test có đường dẫn trang, nên một lệnh là đủ: `npx playwright test -g "/docs/components/avatar$"`.
- **Đừng hỏi "còn không" rồi mới thao tác ở lượt sau.** Phần tử có thể mất ngay giữa hai lượt, và Playwright đợi nó hiện lại tới hết giờ (150 giây trên CI). Tìm và làm trong cùng một `evaluate`.
- **Test phải thao tác trong một khoảng thời gian thì dừng đồng hồ của trang.** Menu ngữ cảnh mở bằng nhấn giữ bỏ qua cú bấm tới trong nửa giây đầu; trình duyệt giả lập gửi cú bấm đó khi nhả tay, máy CI chậm một nhịp là quá nửa giây và menu đóng. `page.clock.pauseAt()` rồi `runFor()` cho kết quả như nhau trên mọi máy.
- **`scrollIntoView` cuộn được cả khung `overflow: hidden`.** Test "cuộn tới được mục cuối" vẫn xanh khi khung đã cấm cuộn. Muốn biết người dùng cuộn được thì dùng `page.mouse.wheel`.
- **`toBeVisible()` xanh cả khi khung còn đang trượt vào.** Ngăn kéo mở được một nửa thì chuột của test đứng ngoài màn, con lăn không cuộn gì; máy ở nhà nhanh nên không lộ, CI đỏ. Trước khi đo hay dùng chuột trong khung nổi: `await settled(khung)`. Câu kiểm "trỏ vào mà màu không đổi" cũng vậy: hỏi lúc màu đang chuyển thì luôn xanh.
- **Phím tắt nghe trên cả trang phải xem `event.defaultPrevented`.** Ctrl+B của thanh bên chạy cả lúc đang in đậm chữ trong ô soạn thảo, lỗi có sẵn trong mẫu của shadcn. Chỉ lộ ra khi một phép phá "không làm đỏ test nào" được đem ra thử bằng tay.

## 27/12/2026: viết từ phải sang trái

- **Đọc diff không thay được so từng điểm ảnh.** Lệnh cài của shadcn viết lại 161 tệp của mình; đọc hết và kết luận vô hại. So ảnh hai bản thì nút phát của `hero-06` lệch 64 px và lưới nền của ba trang 404 lệch cả hình. Công cụ nào người dùng sẽ chạy lên mã của mình thì chạy thử thật rồi so ảnh.
- **Lượt đối chứng phải chạm vào thứ có thật.** Đối chứng của công cụ so ảnh thêm CSS cho `[data-slot=button]`, trang thử không có phần tử đó nên ra "0 khác" và suýt được hiểu là công cụ hỏng. Đổi sang `svg` thì 4 trên 4 trang báo khác.
- **Công cụ đọc lỗi quá sớm thì báo không có lỗi.** `networkidle` chưa phải lúc React chạy xong: đợi 0,3 giây rồi đếm lỗi hydrate thì 0 trên 5 trang, đợi tới khi mọi `[data-slot]` có React thì 4 trên 5.
- **Máy chủ và trình duyệt không có cùng dữ liệu ngôn ngữ.** Node có 246 ngôn ngữ, Chrome 158 có 64. Chữ do `Intl` viết sẵn trong HTML có thể khác chữ trình duyệt viết, React báo lỗi #418 và dựng lại cả trang. Thử component có số, ngày bằng một ngôn ngữ Chrome không có (`ne-NP`).
- **Thử số, ngày bằng ngôn ngữ có đủ thứ lạ.** `ar-EG` có chữ số riêng, dấu phẩy riêng và ký tự ẩn báo hướng chữ ngay trong dấu ngăn ngày (nên lọc theo dấu `/` là mất); `fa-IR` mặc định dùng lịch Ba Tư. Đặt vài component cạnh nhau trong một khung mới thấy chỗ ٢٠٢٦ chỗ 72%.
- **Phép đo khung không đọc được chữ.** Soi gương từng khung xanh hết mà "+5" vẫn hiện thành "5+", số điện thoại đảo cụm. Cần một phép quét riêng cho thứ tự chữ số và ký hiệu. Trang đang đóng khung nổi thì cũng không ai đo khung nổi: mở từng cái ra.
- **Hai bản của cùng một trình duyệt gửi sự kiện khác thứ tự.** Đổi cỡ cửa sổ: bản headless shell (CI dùng) gửi `scroll` trước ResizeObserver, bản đầy đủ thì ngược lại. Test đầu tiên của Message scroller xanh cả khi đã bỏ phần sửa. Test phụ thuộc thứ tự sự kiện thì tự tạo thứ tự đó trong một `evaluate`.
- **Chrome trên CI không cho ghi bộ nhớ tạm khi chưa xin quyền.** `page.context().grantPermissions(["clipboard-read", "clipboard-write"])` trước khi thử dán.
- **CSS dùng để đo phải có trước khi trang tải.** Chèn style sau khi trang chạy thì component đã đo theo cỡ cũ. `addInitScript` với `document.adoptedStyleSheets`.
- **Chạy lại một phép đỏ thì gọi bằng tên bài.** Gọi theo số dòng mà bài nằm trong vòng lặp thì là mấy trăm bài.
- **Số trong báo cáo lấy từ nhật ký đã chạy xong.** Báo 137 trên 168 trang khớp trong lúc còn đang đếm, số đúng là 132.
- **Đọc mắt không tìm hết được chỗ in chữ.** Lượt đầu sửa 21 chỗ hiện "5+" thay cho "+5" và báo là đã đủ. Một phép quét cây cú pháp ra thêm khoảng 60 chỗ, bài test và phép quét thứ hai thêm khoảng 20. Lỗi cùng kiểu thì viết luật kiểm trước, sửa sau.
- **Hai thứ mang cùng một chữ thì đánh dấu cái cũ.** Toast cũ và toast mới đều ghi "Saving…", test đếm ngay khi toast mới chưa kịp hiện nên xanh ở máy mình, đỏ trên CI. Gắn `data-old` cho cái cũ trước khi bấm, đợi cái mới, rồi đợi cái cũ đi.
- **Tên ca thử lặp lại trong một trang thì bấm nhầm.** Hai mục cùng có ca `menu`, test mở nhầm menu của mục kia. Tìm ca trong đúng vùng của nó.
- **Ô nhập trống có `dir="auto"` thì là trái sang phải, dù trang là phải sang trái.** Thử cả lúc chưa có chữ, không chỉ lúc đã gõ.
- **Component chạy ở trình duyệt mà nhận chữ qua prop thì bản Markdown của docs mất chữ đó.** Trình sinh Markdown chỉ đi tiếp vào `children`. Thêm một nhánh cho component đó trong `scripts/lib/docs/markdown.ts`; `docs-machine.spec.ts` canh việc này, chỉ khi đã chạy `docs-build` ở cùng commit.
- **Cài thật vào một dự án mới rồi chạy `tsc` ở đó.** Mã phát hành qua hết phép kiểm của mình, tới dự án Next vừa tạo thì hai biểu thức chính quy có cờ `s` bị từ chối: dự án đó biên dịch theo chuẩn ES2017, còn mình kiểm ở ES2022. Phép kiểm phải dùng đúng chuẩn thấp nhất mà các bộ tạo dự án đặt sẵn (`registry/tsconfig.json`).
- **Ca thử phải là chữ mà trình duyệt tự xếp sai.** Ca mã màu dùng `#155DFC`: dấu `#` đứng trước chữ số thì trình duyệt giữ đúng chỗ dù component không làm gì, nên bỏ phần bảo vệ mà test vẫn xanh. Đổi sang mã bắt đầu bằng chữ cái mới bắt được.
- **Đo một lần khi trang đang rộng, một lần sau khi kéo hẹp thì ra lỗi mà mở mới từng cỡ không thấy.** Message scroller lệch 24 px ở 390 px; lần đầu bị coi là lỗi của test, thật ra là lỗi nhỏ của component.
- **Đo chỗ đứng không phải là nhìn hình.** Soi gương từng khung xanh hết ở 460 block, vậy mà mũi tên vẽ tay vẫn chỉ ra khoảng trống, vòng nguyệt quế ôm ngược ra ngoài, biểu đồ minh hoạ có nhãn tháng đã đổi thứ tự còn đường vẽ thì chưa. Chụp hai chiều, lật một ảnh rồi so mới thấy: 25 tệp phải sửa. Phép đo nào cũng nên có một câu "nó không nhìn thấy gì".
- **So ảnh từng điểm thì báo nhầm nhiều hơn báo đúng, so ảnh làm nhoè thì bỏ sót nét nhạt.** Từng điểm: mép khử răng cưa, đường kẻ lệch nửa điểm ảnh cũng thành khác. Làm nhoè rồi thu nhỏ: hết báo nhầm, nhưng cả khung tin nhắn viền xám nhạt biến mất mà không báo. Cách dùng được (`tests/drawings.ts`): chia ô 4 × 4, màu tối nhất và sáng nhất của mỗi ô phải có ở ô đó hay ô kế bên trong ảnh kia.
- **Ẩn hẳn phần tử đang giữ focus thì viền focus nhảy sang phần tử kế bên.** `visibility: hidden` trên nút vừa bấm làm 211 ảnh khác nhau vì một vòng xanh lạ. Muốn khuất lúc chụp thì dùng `opacity: 0`.
- **Đo trước khi đoán vì sao chậm.** Phép so mất 500 ms mỗi trang, đoán là do vòng lặp nằm trong hàm `async`, tách ra thì chậm hơn. Thủ phạm là `image.width` (thuộc tính DOM) bị hỏi lại ở từng điểm ảnh; chép ra biến còn 100 ms.
- **Cuộn thêm vài điểm ảnh "cho thoáng" phải dừng ở đầu và cuối hàng.** Hàng tab rộng 609,92 px: ở trang phải sang trái, Chrome cho cuộn quá đầu hàng 1 px, viền tab đầu bị cắt. Chỉ thấy khi thu hẹp cửa sổ đang mở, không thấy khi mở sẵn ở cỡ đó.
- **Bộ chọn dùng để ẩn phần không so có thể ẩn luôn cả trang.** `[dir=ltr]` khớp cả thẻ `html` khi trang trở về chiều trái sang phải; Playwright đợi khung hiện ra tới hết giờ. Lần quét đầu phải in ra tổng số trang và số lỗi, không chỉ in chỗ khác nhau.
- **Danh sách "bỏ qua" của test cũng phải soi.** Test so ảnh bỏ qua mọi thứ trong thẻ `<p>` (chip, phím đi theo từ), nên mũi tên "Most popular!" nằm trong `<p>` cũng bị giấu: phá mũi tên mà test vẫn xanh. In ra mọi hình đang bị bỏ qua ở 460 block và 168 trang docs (khoảng 200 loại) thì thấy ngay hai mũi tên lạc trong đó.
- **Vạch ngắn hơn ô so thì ảnh không thấy nó nghiêng ngược.** Hoa văn vạch 12 px lật hay không đều cho cùng màu tối nhất, sáng nhất. Loại đó giữ bằng luật kiểm (`LinePattern` phải có `rtl:`).
- **Tệp người dùng nhận không phải tệp nằm trong repo.** Cài mọi component và 460 block vào một dự án mới rồi so từng tệp: 16 tệp dữ liệu mất hết ghi chú đầu tệp, trong đó có phần ghi nguồn của hai bản đồ Việt Nam mà giấy phép CC BY buộc giữ. Lệnh cài của shadcn chỉ chép từ câu lệnh đầu tiên, chú thích đứng trước nó mất hết. Lỗi có từ ngày làm bản đồ; cài thử trên CI vẫn xanh vì chỉ hỏi "có build được không". Giờ có luật chặn ghi chú đầu tệp, và lệnh cài thử đọc lại tệp vừa cài.
- **Chụp một phần tử cao hơn cửa sổ thì trang bị thu về 1 × 1 điểm ảnh trong chốc lát.** Chrome (158, cả hai bản headless) làm vậy mỗi lần chụp quá cửa sổ, qua Playwright hay gọi thẳng CDP. Máy nhanh thì trang không kịp biết; máy chậm thì khung chat dàn lại theo cỡ 1 px và ảnh thiếu một nút. Cho cửa sổ cao bằng phần tử rồi mới chụp (`openTall` trong `tests/drawings.ts`): 628 trang ở hai bề rộng, trang nào cũng vừa sau nhiều nhất một lần chỉnh.
- **Test lúc xanh lúc đỏ có khi đang chỉ vào một lỗi thật.** Nút về cuối trong ảnh lúc có lúc không. Giả lập máy chậm bốn lần (`Emulation.setCPUThrottlingRate`) rồi ghi lại từng lệnh cuộn thì thấy: cửa sổ rộng ra, nội dung ngắn lại là Message scroller bỏ chỗ đang đọc, nhảy xuống cuối. Xoay ngang điện thoại, đóng thanh bên cũng là đổi bề rộng như vậy.
- **`[class*="absolute"]` khớp cả `after:absolute`.** Muốn đúng một class thì dùng `[class~=absolute]`.
- **Cách chụp cũ che mất lỗi vẽ của trình duyệt.** Bỏ việc chụp quá cửa sổ thì hai block đỏ ngay: số đo đúng hết mà cả section vẽ lệch 86 px. Chrome quên vẽ lại khung `overflow-hidden` có phần tràn khi vừa thu hẹp cửa sổ vừa đổi `dir`; trước đây trang bị thu về 1 × 1 lúc chụp nên được vẽ lại từ đầu. Section chỉ cần cắt phần trang trí tràn mép thì dùng `overflow-clip`: không thành khung cuộn, nên cũng không bị cuộn lệch bằng lệnh hay bằng link nhảy.
- **Đo website thì đo trên bản chép sạch.** Bản đo cho thấy trang nào cũng tải 3,6 MB icon. Thủ phạm là một trang nháp của chính mình trong thư mục đo, git được dặn bỏ qua nên `git status` không hiện. Website đang chạy không hề bị. Trước khi kết luận: `git status --ignored`, hoặc đo thẳng website đang chạy.
- **Một dự án mới chưa đại diện cho mọi dự án.** Cài vào create-next-app xanh hết, vào create-t3-app thì `next build` dừng hai lần: ESLint nghiêm chạy trong build, và webpack không nhận gói icon nhập chung. Lần cài thử với một nút cũng chưa đủ: block chạy phía máy chủ mới lộ lỗi thứ hai.
- **Ghi chú tắt luật ESLint là lỗi ở dự án không có luật đó.** Sửa mã cho hết báo, đừng tắt.
- **Phép phá không ai bắt được có khi là mã thừa.** Hai lớp cùng chặn một việc thì phá lớp này, lớp kia che. Bỏ một lớp rồi phá lại mới biết test có giữ việc đó không.
- **Cách làm nghe hợp lý vẫn phải đo.** Bọc `<Suspense>` từng khung để trang bớt khựng: số đo tăng năm lần, vì React dời phần lớn xuống cuối HTML. Bỏ ngay.
- **Trang 404 nằm trong mọi trang.** Đặt thanh trên vào `not-found.tsx` thì trang nào cũng tải lại đúng phần mã vừa tách ra. Test đếm mã tải về bắt được, mắt nhìn thì không.
- **Một lần đo không phải là số đo.** Trang chủ ra 54 điểm khi máy đang bận, đo lại lúc rảnh thì 91, 92.
- **Mã cho người ngoài chép phải là mã chạy được ở dự án của họ.** Tab Mã của block hiện import từ `@/registry/healing/…` là đường dẫn trong repo này, chép tay thì lỗi ngay dòng đầu. Nay đổi sang đường dẫn như lúc cài (`@/components/ui/…`), đối chiếu với một dự án đã cài thật.
- **Ảnh CI vừa chụp chưa chắc đúng.** Ảnh mới của Message scroller đúng ý ở phần thêm vào, nhưng ba khung chat phía trên trống trơn: phần chụp nay cao hơn cửa sổ, Chrome phóng cửa sổ ngay lúc chụp nên hàng tin ngoài màn (`content-visibility`) chưa kịp vẽ. Nhận luôn thì từ đó ảnh gốc không giữ gì cho khung chat nữa. So ảnh mới với ảnh cũ trước khi nhận, kể cả ở phần không sửa.
- **Chữa một chỗ che thì sinh ra một chỗ nhảy.** Đặt `scroll-padding-top` để thanh dính khỏi che tiêu đề: đúng việc đó, nhưng bấm nút trên chính thanh đó thì trang tự cuộn mất nửa màn hình. Ảnh chụp trước và sau đều đẹp; chỉ thấy khi đo `scrollY` trước và sau mỗi thao tác. Việc gì động tới cuộn thì đo cả hai đầu.
- **Dữ liệu mẫu tính theo hôm nay phải đẹp ở mọi tháng.** Khoảng ngày mẫu từ 10 tới 14 nằm gọn một hàng ở tháng này, gãy làm đôi ở tháng khác. Chọn theo thứ trong tuần rồi thử 240 tháng bằng một vòng lặp.
- **Tách phần nặng ra rồi phải đo lại phần còn lại.** Ngăn mục lục làm mọi trang docs nặng thêm 21 kB JavaScript nén mà mở trang không thấy gì khác. Tách ra tải khi cần: còn 1 đến 2 kB.
- **Hơn 390 ảnh so đỏ cùng lúc mà hình nhìn y như cũ: đừng nhận ảnh mới.** Phóng to thì chữ mất viền màu, nghĩa là trình duyệt đổi cách làm mịn chữ. Nguyên nhân là một chữ `isolate` ở khung nội dung docs: cả nội dung sang một lớp vẽ trong suốt, và Chrome chỉ làm mịn theo điểm ảnh con trên lớp có nền đục. Người dùng màn 1x sẽ thấy chữ nhạt nét ở mọi trang docs. Tìm bằng CDP `LayerTree`: liệt kê các lớp lớn trước và sau.
- **Cài một component mà nhận hai mươi component thì xem ai kéo.** Bullet chart chỉ cần cách viết số, nhưng phần đó nằm chung tệp với chú thích biểu đồ: chú thích kéo nút mũi tên, nút kéo tooltip, tooltip kéo phím tắt. Cộng dung lượng theo từng mục trong `registry.json` là thấy ngay; đọc mã từng tệp thì không thấy. Phần nhỏ dùng chung ra tệp riêng, tệp cũ xuất lại tên cũ.
- **Luật kiểm khai báo thiếu thì kiểm luôn khai báo thừa.** `registry-deps` chỉ báo thiếu nên 29 dòng thừa nằm đó nhiều tuần, người cài nhận cả những gói không dùng.
- **Trước khi gọi một thứ là lỗi của mình, dựng lại nó trên trang trống.** Shift+Tab đứng yên ở nút vừa bấm chuột: tưởng Tree view giữ focus, đã báo là lỗi rồi phải rút lại. Trang chỉ có hai thẻ `button` cũng vậy: WebKit là thế.
- **Đọc mã của trình duyệt, của Base UI khi số đo không khớp với điều mình tin.** "Thanh trượt đứng lại trên iframe" là một dòng `if (pointerId)` trong Base UI, và chuột của Firefox mang số 0. "Dòng đang đọc trôi đi" thì đọc `ScrollAnchoringController.cpp` của WebKit mới hiểu: có lúc trình duyệt tự bỏ lượt chỉnh chỗ cuộn.
- **Chữ mẫu quá đẹp che mất lỗi.** Ca thử giữ dòng đang đọc có thẻ quanh từng chữ nên Chrome giữ đúng, tưởng chỉ Safari sai. Đổi sang đoạn văn thường: trình duyệt nào cũng lệch từ vài trăm tới hàng nghìn px.
- **Bản WebKit cũ không nói thay cho Safari mới.** WebKitGTK 2.52 chưa có `overflow-anchor`, 2.54 thì có như Safari 27: ngăn kéo bình luận đúng ở bản cũ, sai ở bản mới. Thử cả hai.
- **Firefox bản chính thức thấy điều Firefox của Playwright không báo.** Trên CI không ca kéo thanh trượt nào đỏ; mở bản của Mozilla kéo thử một lần là thấy thanh đứng lại. Lỗi chỉ hiện khi cầm đúng bản người dùng cầm.
- **Mất focus chưa chắc là người dùng rời ô.** Khung đóng cũng làm ô mất focus. Ô nào ghi lúc mất focus thì hỏi vì sao đã mất.
- **Test đếm phải thử xem có đếm được không.** Ca "không cuộn thừa" xanh cả khi phá mã, vì bước thử 3,7 px nhỏ hơn ngưỡng của chính nó. Phá một lần ngay sau khi viết.
- **Một gốc chung cho nhiều ca đỏ thường nằm ở cách test bấm.** Hơn 550 chỗ chờ "mạng im" rồi bấm ngay; máy chậm thì React chưa gắn xong. Đổi hết sang một hàm chờ chung.
- **Dựng lại ca đỏ của CI bằng chính mã của bộ test trên trình duyệt thật.** Hàm giúp việc của spec chạy được trong WebKitGTK sau khi bỏ kiểu TypeScript. Nhờ vậy tách được khung chat lệch 1 px (lỗi thật) khỏi mười một ca chỉ sai ở cách viết test.
- **Ca đỏ vì máy chậm có thể đang che một lỗi thật.** Chép, dán ở ô bảng đỏ trên Firefox cùng lúc với cả loạt ca quá giờ. Xét riêng thì ra tính năng đó chưa từng chạy trên Firefox. Đọc hết danh sách rồi hẵng gọi là chập chờn.
- **Bộ test chạy lâu quá thì chính nó sinh ra ca đỏ.** Một ca mở lần lượt mười block thanh điều hướng thì trên Firefox của CI hết 30 giây giữa chừng. Tách mỗi block một ca, đừng nới giờ.
- **Điều kiện chỉ có ích ở một trình duyệt thì phá thử trên chính trình duyệt đó.** Gỡ một nút đang giữ focus thì Chrome báo blur, Firefox và Safari thì không. Bỏ dòng canh việc này, Chrome vẫn xanh hết; viết thêm ca dán chữ lúc ô đang mở thì Firefox đỏ ngay.
- **Safari còn là máy Apple.** Base UI hỏi hệ điều hành rồi mới bật phần dành cho VoiceOver, nên WebKit chạy trên Linux không bao giờ vào nhánh đó. Cho Chromium trả lời như iPhone rồi chạy lại 273 ca là lộ một khung nổi tự đóng khi xoá dòng cuối.
- **Ca đỏ lúc có lúc không mà nói về giá trị thì đừng chỉ nới giờ.** Bảy ca đỏ trên WebKit của CI cùng một lượt: sáu ca do test đo quá sớm hoặc trang dài quá giờ, ca thứ bảy (bánh xe thả ra lùi một số) là lỗi thật, mỗi lần chỉ kéo dài vài mili giây. Muốn thấy thì tự nhấn đúng vào khoảng đó: ngay sau khung hình của component, trước khi React vẽ.
- **Ca đỏ rất hiếm thì viết một bài thử tự ghi lại hiện trường, chạy hàng nghìn lần trên chính máy CI.** Hộp thoại có một lần đứng yên ở trạng thái đang đóng; đọc mã trình duyệt, chạy 1.220 lượt ở máy mình đều không ra. Bài thử đếm khung hình xin và khung hình tới, ghi từng chuyển động đang treo: hơn 23.000 lượt trên CI ra 16 lần, lần nào cũng ở trình duyệt vừa mở; 13 lần không có khung hình nào trong khoảng 3 đến 6 giây, ba lần khung hình tới rất chậm. Vậy là máy, không phải component.
- **Sửa bài test đo quá sớm xong thì chạy lại trên máy chậm thêm lần nữa.** Bài khung chat sửa xong vẫn đỏ một trên 54 lần ở Chromium chậm 6 lần. Lần này là lỗi thật: hẹn giờ 200 ms hết đúng lúc người đọc vừa cuộn mà sự kiện `scroll` chưa tới, khung kéo họ về cuối. Mã nào hẹn giờ rồi ghi đè chỗ cuộn thì chờ thêm một khung hình: sự kiện cuộn luôn tới trước `requestAnimationFrame`.
- **Máy bấm nhanh hơn người, nên máy không thấy lỗi mà người thấy.** Menu của thẻ tài khoản hỏng từ ngày làm ra: bấm vào ảnh là menu chớp rồi tắt. Mọi bài test vẫn xanh vì Playwright nhấn và thả cùng một lúc. Chỉ khi máy CI chậm tới mức menu kịp hiện giữa hai việc đó thì mới đỏ. Trước khi gọi một ca là chập chờn, thử lại với cách bấm của người.
- **Nút trượt khỏi con trỏ thì hỏi cái gì đã di chuyển: nút, khung, hay cả trang.** Tưởng nút "2 tin mới" hỏng; ghi lại từng khung hình thì nút đứng yên trong khung, còn cả trang bị Chrome cuộn đi 308 px.
- **Đo sau khi thả chuột thì hỏi tới khi đúng.** Tưởng Resizable mất bước kéo cuối, đo bằng chuột thật trên WebKit thì giá trị luôn đúng, chỉ được vẽ sau khi nhả từ 0 đến 12 ms. Suýt sửa nhầm component.
- **Đổi mục của registry thì chạy `pnpm registry:smoke` trước khi đẩy.** Bỏ bước này một lần (PR 467) là CI đỏ.
- **Máy hết đĩa thì lệnh im lặng chứ không báo lỗi.** Bộ đệm của máy chủ dev lên tới 8 GB trong vài giờ.
- **Thử thư viện ở cấu hình của người khác thì lộ lỗi của mình.** Bật React Compiler chỉ để xem có chạy không: ra một lỗi của trình dịch và một lỗi có sẵn ở Tabs (nút cuộn chỉ được tính lại khi `children` đổi, nhờ may mà các test trước đây đều đổi). Effect phụ thuộc vào thứ gì thì ghi đúng thứ đó, đừng dựa vào việc `children` là vật mới ở mỗi lần vẽ.
- **Muốn biết có đạt tiêu chuẩn thì đọc phần giải thích của W3C, đừng nhớ câu tóm tắt.** WCAG 1.4.12 cho phép dấu ba chấm nếu có cách đọc đủ, kể cả trang của link. Suýt gắn lời nhắc cho hàng trăm đoạn trích không cần.
- **Quét ra 200 chỗ thì nhìn hình trước khi sửa.** Phần lớn là báo nhầm (tuần cũ cố ý ẩn, nút vuốt nằm dưới hàng) hoặc nhãn rút gọn đúng cách; đọc 34 tấm ảnh mới biết việc cần làm là cho đọc được phần bị giấu, không phải bỏ dấu ba chấm.
- **Đo thêm bề ngang nằm giữa hai khung Figma vẽ.** Figma có 1440 và 375. Đo ở 1024 px với đúng chữ mẫu đã lộ 35 block chia cột lệch, có chỗ cột chữ còn 150 px, thẻ thông báo đè lên câu mô tả.
- **Cách nhanh nhất để thử chữ của người khác là nhân đôi chữ của mình.** Một bài mở 460 block, lặp lại mỗi câu hai lần, ra hơn trăm chỗ cắt chữ, chìa nút mà nhìn bằng mắt suốt mấy tuần không thấy.
- **Chờ khung hiện xong rồi hẵng đo màu.** axe pha màu chữ với độ mờ của khung, nên hộp tìm đang hiện dần bị báo tương phản 1,04. Mọi lần gọi axe trên khung nổi đều đứng sau `settled`.
- **Merge xong thì xem lại lượt CI của `main`.** Lượt chạy sau PR 468 đỏ một ca mà mấy tiếng sau mới biết.
- **Muốn xem giữa chừng một chuyển động thì dừng nó lại rồi tự đặt vào từng chỗ.** Đếm khung hình là phụ thuộc máy: WebKit của CI đứng hình một lúc thì chỉ thấy chỗ đầu và chỗ cuối. `tests/step-through.ts` đặt chuyển động vào mười một chỗ cách đều. Giả cảnh đứng hình 0,4 giây mỗi khung thì bản cũ đỏ cả ba ca, bản mới xanh cả ba.
- **Muốn biết component có chạy dưới một chính sách chặt không thì đặt chính sách đó thật rồi chạy cả bộ test.** Một máy chuyển tiếp nhỏ gắn Content-Security-Policy vào mọi trang và ghi lại từng thứ bị chặn. Đọc mã thì chỉ thấy Tiptap; chạy thật mới thấy Base UI, sonner, next-themes. Đọc tệp ghi, đừng đếm ca đỏ: phần lớn ca đỏ là do chính test chèn thẻ `style` của nó.
- **Bản in phải xem bằng PDF thật, từng tờ một.** Giả lập `print` trên màn hình không cho thấy: tên cột có nút sắp xếp biến mất từ tờ thứ hai, chân bảng bị cắt, tiêu đề đứng một mình ở cuối tờ, phần tử `fixed` lặp lại ở mỗi tờ.
- **Một quy tắc giữ màu trên giấy cũng giữ luôn thứ không ai muốn in.** Bật `print-color-adjust: exact` xong thì lớp phủ tối của hộp thoại đang mở hiện đen ở mọi tờ. Thêm quy tắc chung thì in lại các trang đang có khung nổi mở, không chỉ trang bình thường.
- **In thử bằng cả hai trình duyệt.** Firefox (bản của Mozilla, qua `page.pdf()`) cho thấy ba thứ Chrome không có: chú thích bảng trôi ra ngoài lề, viền khung hụt ở tờ sau, tờ trắng thừa ở cuối. Playwright gửi khổ giấy cho Firefox bằng inch trong khi Firefox đọc là cm: nhân 2,54.
- **In hết rồi so chữ, đừng chỉ xem vài trang.** Xem hình hơn mười trang thì tưởng đã xong; in cả 642 trang bằng Chrome và Firefox rồi so chữ trong PDF với chữ trên màn hình mới lộ ra: ô "Starts" trống, lời khách không ra, bài viết sau nút "Load more" mất, nút đè lên thẻ, trang bị thu còn hai phần ba.
- **In mỗi trang ở nhiều vị trí trên tờ.** Trang in đúng hôm nay vẫn sai khi phần phía trên dài thêm vài dòng: mép tờ rơi vào giữa một khung khác. Đẩy nội dung xuống tám nấc rồi in lại mới thấy thẻ mất dòng cuối, ô nhập nằm đè lên nhau, hình máy bị cắt đôi.
- **In cả giấy ngang.** Giấy dọc dùng bố cục điện thoại, bảng thành thẻ, nên 642 trang giấy dọc không có trang nào để hàng tên cột đứng một mình; giấy ngang có 16 trang. Khung nhiều cột (`columns`, `column-fill: auto`) chia nội dung bằng đúng bộ máy chia tờ của Chrome mà đo được vị trí từng phần, nên lỗi ngắt trang viết được thành test.
- **Muốn biết thứ gì bị xé ở mép tờ thì đo, đừng đoán theo loại thẻ.** Xét `break-inside` trên mã thì ra hàng trăm chỗ, phần lớn vô hại. Đặt trang vào khung nhiều cột, đẩy xuống từng 17 px rồi đếm khung chữ nhật của từng hộp thì ra đúng thứ bị xé: ô giữ chỗ cho ảnh, logo, nhãn nhỏ, công tắc; nút thì không bao giờ. Một quy tắc chung cho ô trống thay được class ở 26 kiểu block.
- **Đoán mãi không ra thì đọc mã nguồn của trình duyệt.** Lý do đầu tiên đoán cho chuyện ô nhập đè lên nhau là sai. `flex_layout_algorithm.cc` của Chromium ghi đúng điều kiện nào thì một khung được cao thêm; chép điều kiện đó thành công cụ thì ra 233 chỗ ở 94 trang, sửa xong còn thành ca test (`tests/stuck-on-paper.ts`).
- **In cũng làm hỏng được màn hình.** Chrome so media query với bề rộng tờ giấy rồi báo cho trang, nên thanh bên bị dựng lại như trên điện thoại, nhóm menu đang mở đóng lại, vùng cuộn về đầu. Đo màn hình trước và sau khi in, đừng chỉ nhìn tờ giấy.
- **Quy tắc giữ một thứ nguyên khối có thể làm mất chính thứ đó.** Thêm "ví dụ trong docs không bị chia đôi" xong thì lịch dạng danh sách mất bốn sự kiện khi in bằng Firefox. Bài test vẫn xanh, in lại cả 642 trang bằng Firefox thật mới thấy. Thêm một quy tắc in thì in lại bằng cả hai trình duyệt, đừng chỉ chạy test.
- **Test đừng chặn sự kiện của trình duyệt.** Bài giả lập tờ giấy chặn `resize` để trang không biết, và chặn luôn cả Playwright: ở Firefox, lệnh đổi cỡ cửa sổ của nó chờ chính sự kiện đó. 75 ca treo tới hết giờ, và đã đổ lỗi nhầm cho Playwright. Đọc mã của công cụ trước khi ghi nguyên nhân. Muốn trang không nghe thì bọc người nghe của trang.
- **Đo khung hình thì đo đúng lúc trình duyệt vẽ, và có phép đối chứng.** Quay bằng `requestAnimationFrame` thấy dòng lỗi cũ và mới của Field đứng chung, nội dung nhảy 26 px, nên đã sửa mã và báo là lỗi thật. Quay màn hình và đo bằng `ResizeObserver` thì không lần nào lên hình: Base UI gỡ dòng cũ trước khi vẽ. Bản sửa bỏ đi. Số 0 chỉ tin được khi phép đo đó bắt được một lỗi cố ý tạo ra: lần đo đầu ra 0 vì trang thử mở bằng `127.0.0.1` không chạy JavaScript (máy chủ dev cần `localhost`).
- **Ca mới đỏ thì xem lại bài test trước khi trách mã.** Ba ca "in xong" đỏ vì bài đã ép trang ở chế độ màn hình rồi mới gọi in, và đã báo nhầm là lỗi của mã. In thật trong test: `emulateMedia({ media: null })` rồi mới `page.pdf()`; giả lập `print` thì tự bắn thêm sự kiện `beforeprint`.
- **Lỗi của trình duyệt thì dựng trang nhỏ trước khi sửa.** Trang nhỏ cho biết chính xác điều kiện: lưới trong cột flex, khung flex có `overflow: hidden`, container query khi trang chỉ được dàn một lần. Nhờ vậy sửa bằng một dòng ở token hay một class, không phải viết lại bố cục.
- **Ca test mới phải đỏ trên bản cũ.** Ba ca in đầu tiên xanh cả trên bản chưa sửa vì mẫu chỉ có vài dòng, vẫn vừa tờ giấy. Kéo mẫu dài ra tới khi bản cũ đỏ rồi mới tin ca đó.
- **Phần tử cùng tên ở trong trang và ở trong khung nổi là hai thứ.** Lần đo đầu đổ chữ vào `drawer-body` đầu tiên tìm thấy, hoá ra là phần nằm sẵn trong trang docs. Tìm trong `[data-base-ui-portal]`.
- **Firefox của Playwright gõ chữ như bộ gõ có dấu.** `fill()` rồi bấm Esc ngay thì Esc bị bỏ qua, đúng như Base UI làm cho người dùng bộ gõ thật. Test dùng `fillIn` (tests/fill-in.ts), chờ thêm 20 ms theo đồng hồ của trang.
- **Khoảng chờ trước khi khung nổi mở thì đo bằng đồng hồ giả của trang.** Đo từ ngoài thì máy đứng hình là đỏ. Bài phải cắt ngang một lần trôi thì làm lại tới khi kịp, đừng đoán số mili giây.
- **Quên cùng một bước hai lần thì để máy nhớ.** Mục lục tìm kiếm (`mapping:build`) quên ngày 16/12, ghi vào đây rồi vẫn quên ngày 28/12. Nay `check:rules` báo tệp sinh sẵn bị cũ.
- **Tiptap: mỗi lệnh lấy `editor.commands` một lần mới.** Cất nó vào biến rồi gọi hai lần thì lần hai chạy trên trạng thái cũ: "Applying a mismatched transaction".
