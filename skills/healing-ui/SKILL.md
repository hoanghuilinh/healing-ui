---
name: healing-ui
description: "Dựng, sửa, soát giao diện React bằng Healing UI: chọn và cài component, block, biểu đồ từ registry shadcn @healing, dùng đúng token và quy ước của nó. Use when building, changing or reviewing UI in a project whose components.json lists the @healing registry, or when the user mentions Healing UI, an @healing/ item or a healing-ui.vercel.app link."
---

# Healing UI

Component React (Base UI, Tailwind CSS v4), shadcn CLI cài mã nguồn vào dự án. API gần giống shadcn nhưng không phải shadcn: viết theo trí nhớ là sai ở nhiều chỗ.

Trang docs nào cũng có bản Markdown: thêm `.md` vào cuối đường dẫn, ví dụ https://healing-ui.vercel.app/docs/components/date-picker.md.

Đừng dùng lệnh `shadcn docs` và phần `links` của `shadcn info`: cả hai trỏ về docs của shadcn, API khác. Có cả skill của shadcn thì component từ @healing vẫn theo quy ước ở đây.

## Các bước

1. **Xem dự án.** Đọc `components.json` (monorepo: của app sẽ sửa) để biết alias, có dùng TypeScript không, đã khai báo registry `@healing` chưa. Thư mục của alias `ui` cho biết component nào đã cài.
   - Chưa có `@healing`: cài theo [Installation](https://healing-ui.vercel.app/docs/installation.md), [Monorepo](https://healing-ui.vercel.app/docs/monorepo.md) hoặc [JavaScript](https://healing-ui.vercel.app/docs/javascript.md).
   - Dự án đang dùng component của shadcn: hỏi người dùng trước, vì lệnh init làm chúng đổi giao diện.
2. **Tìm thứ có sẵn.** Cả trang hay một phần của trang: tìm block. Phần nhỏ hơn: bảng "Cần gì, dùng gì". Không thấy thì xem mục lục [llms.txt](https://healing-ui.vercel.app/llms.txt). Không có thứ nào hợp mới tự dựng, vẫn bằng component và token.
   - Dựng theo bản thiết kế Figma: mô tả của mỗi component trong khung có dòng `Code` trỏ tới trang docs hay block của nó, dùng đúng thứ đó, đừng chép mã mẫu Figma đưa ra. Lớp còn lại đổi tên biến thành class theo trang [Figma](https://healing-ui.vercel.app/docs/figma.md).
3. **Đọc trang của từng component sẽ dùng** trước khi viết: có mã chép được của từng ví dụ, bảng props, mục So sánh (dùng cái nào), mục Khác shadcn. Đừng đoán tên prop, tên phần con.
4. **Cài.** `npx shadcn@latest add @healing/button @healing/field`, đổi `npx` theo trình quản lý gói của dự án. Thứ phụ thuộc được cài kèm. Tệp đã có mà khác bản mới thì CLI hỏi ghi đè; không ai trả lời thì nó dừng giữa chừng, mã thoát vẫn là 0. Vì vậy:
   - Xem trước bằng `--dry-run`: tệp nào mới, tệp nào sẽ bị ghi đè.
   - Giữ tệp đã có, chỉ thêm tệp mới: `yes n | npx shadcn@latest add @healing/field --yes`.
   - Ghi đè bằng `--overwrite` chỉ khi người dùng đồng ý: mã trong dự án có thể đã được sửa.
5. **Soát.** Chạy lệnh build của dự án, không chỉ kiểm kiểu dữ liệu: tên icon viết sai chỉ lộ ra lúc build. Mở trang ở 390 px và ở máy tính, giao diện sáng và tối, đi hết bằng phím Tab.

## Quy ước khác shadcn

<!-- habits:start -->

| shadcn | Healing UI | Ghi chú |
| --- | --- | --- |
| `<Button variant="outline">` | `<Button hierarchy="secondary">` | hierarchy là mức nhấn mạnh. Việc xoá, huỷ: thêm tone="danger". |
| `<Button asChild><Link href="/plans">` | `<Button render={<Link href="/plans" />}>` | Base UI đổi thẻ bằng render. |
| `<Button><Plus />Thêm</Button>` | `<Button iconLeading={<PlusIcon />}>Thêm</Button>` | Icon đi qua prop để đúng cỡ và khoảng cách. |
| `<Button size="icon"><Trash /></Button>` | `<IconButton icon={<TrashIcon />} accessibleLabel="Xoá" />` | Nút chỉ có icon là component riêng, luôn phải có tên. |
| `import { Plus } from "lucide-react"` | `import PlusIcon from "@healing-icons/react/outline/plus"` | Bộ icon của Figma: mỗi icon một dòng import, tên kết thúc bằng Icon. |
| `bg-primary text-primary-foreground` | `bg-brand-solid text-on-brand-solid` | bg-primary là nền của trang, không phải màu thương hiệu. |
| `bg-blue-600 text-gray-500` | `bg-brand-solid text-tertiary` | Bảng màu có sẵn của Tailwind đã tắt: class không sinh ra gì. |
| `dark:bg-zinc-900` | `bg-primary` | Token tự đổi theo giao diện sáng, tối. Không viết dark: cho màu. |
| `text-base text-2xl` | `text-md text-display-xs` | Tên cỡ chữ của Figma. |
| `md:grid-cols-2 lg:grid-cols-3` | `tablet:grid-cols-2 desktop:grid-cols-3` | Chỉ có hai mốc: 768 và 1024 px. Dưới mốc thì max-tablet:, max-desktop:. |

<!-- habits:end -->

## Luật chung

- **Màu, khoảng cách, bo góc, đổ bóng đi qua token.** Không mã màu viết tay, không `style` để đổi màu. Chữ: `text-primary`, `text-secondary`, `text-tertiary`. Nền: `bg-primary` (trang, thẻ), `bg-secondary` (vùng phụ), `bg-brand-solid` (nhấn mạnh). Tên khoảng cách tính theo px: `xs` 4, `sm` 6, `md` 8, `lg` 10, `xl` 12, `2xl` 16, `3xl` 20, `4xl` 24, `5xl` 32, `6xl` 40. Độ đậm: `font-normal` (Figma ghi Regular), `font-medium`, `font-semibold`.
- **`className` chỉ để xếp chỗ**: rộng, lưới, khe. Đổi màu, cỡ, kiểu của component thì dùng prop của nó.
- **Icon trong component không cần class cỡ, màu**: component tự đặt. Muốn màu khác thì đặt class màu ngay trên icon: `<CheckIcon className="text-fg-success-primary" />`.
- **Ô nhập nằm trong `Field`** cùng `FieldLabel`, `FieldDescription`, `FieldError`; nhiều ô thì bọc `FieldGroup`. Form trong hộp thoại: chép mẫu ở trang [Dialog](https://healing-ui.vercel.app/docs/components/dialog.md). Có Server Action hay thư viện form: đọc [Forms](https://healing-ui.vercel.app/docs/forms.md).
- **Dialog, Alert dialog, Drawer luôn có Title.**
- **Lề theo hướng chữ**: `ps-md`, `me-md`, `start-0`, `text-start`, không `pl-md`, `mr-md`, `left-0`, `text-left`.
- **Chữ có sẵn trong component là tiếng Anh** (nút đóng, câu cho trình đọc màn hình, thông báo lỗi). Giao diện tiếng khác: đặt `LabelsProvider` một lần ở layout, xem [Language](https://healing-ui.vercel.app/docs/language.md).
- **Giao diện tối** bật bằng class `dark` trên thẻ html, không tự theo máy người dùng. Xem dự án đã có `next-themes` hay theme provider chưa: khuôn của shadcn có sẵn, create-next-app thì không. Chưa có thì làm theo mục Sáng tối ở [Theming](https://healing-ui.vercel.app/docs/theming.md).
- **Tra tên icon** trước khi viết: `ls node_modules/@healing-icons/react/dist/outline | grep trash`.
- **`"use client"`** chỉ khi chính tệp đó dùng state, effect hoặc truyền hàm xử lý sự kiện. Component tương tác đã tự có.

## Block

Một block là một trang mẫu cùng các phần của nó: `npx shadcn@latest add @healing/log-in-01`. Trang vào `app/`, các phần vào `components/`; dự án Vite chỉ nhận các phần. `--dry-run` của một block liệt kê dài vì kèm mọi component nó dùng, đừng vì vậy mà bỏ block. Chữ, ảnh, số liệu là mẫu: thay hết, kể cả link.

Các nhóm và số block. Mô tả từng block của một nhóm: `https://healing-ui.vercel.app/blocks/<nhóm>.md`, ví dụ https://healing-ui.vercel.app/blocks/log-in.md.

<!-- blocks:start -->

- Authentication: `email-verification` 1, `forgot-password` 2, `log-in` 16, `sign-up` 21
- Application: `activity-feed` 3, `app-header` 4, `app-shell` 1, `assistant` 2, `bulk-action-bar` 1, `chat` 3, `dashboard` 3, `data-table` 5, `filter-bar` 8, `form-section` 2, `inline-cta` 7, `metric-card` 9, `settings` 1, `sidebar` 6, `sidebar-card` 13
- Marketing: `blog` 24, `blog-post` 12, `careers` 8, `contact` 28, `content` 10, `cta` 23, `faq` 8, `features` 42, `footer` 20, `header` 7, `hero` 44, `metrics` 10, `navbar` 20, `newsletter` 12, `press` 1, `pricing` 20, `promo-banner` 4, `social-proof` 5, `team` 14, `testimonial` 16
- Error pages: `not-found` 14
- Email: `email-template` 10

<!-- blocks:end -->

## Cần gì, dùng gì

Mỗi ô bên phải là tên để cài và để mở trang docs, theo đúng thứ tự ở ô bên trái.

| Cần | Dùng |
| --- | --- |
| Nút; chỉ có icon; nhỏ, trong thanh công cụ hay hàng bảng | `button`; `icon-button`; `button-utility` |
| Việc ngắn, chặn màn hình; hỏi trước khi xoá; việc cần nhiều chỗ, trượt từ cạnh (Sheet của shadcn) | `dialog`; `alert-dialog`; `drawer` |
| Hành động mở từ một nút (Dropdown Menu của shadcn); chuột phải; tìm rồi chạy lệnh | `menu`; `context-menu`; `command-menu` |
| Khung nổi có ô nhập, nút; xem trước khi rê chuột; tên nút | `popover`; `hover-card`; `tooltip` |
| Chọn một: 2 đến 6 mục thấy hết; 5 đến 15 mục; danh sách dài phải gõ để tìm; mục có mô tả, giá | `radio-group`; `select`; `combobox`; `choice-card` |
| Đổi cách xem cùng nội dung; đổi khung nội dung | `segmented-control`; `tabs` |
| Bật tắt có hiệu lực ngay; chọn rồi mới lưu | `switch`; `checkbox`, `checkbox-group` |
| Ngày: gõ; bấm mở lịch; lịch luôn hiện | `date-input`; `date-picker`; `calendar` |
| Giờ; giờ hẹn còn trống | `time-picker`; `time-slot-picker` |
| Lịch sự kiện; theo phòng, theo người; tiến độ dự án | `event-calendar`; `resource-schedule`; `gantt-chart` |
| Con số; kéo để chỉnh; mã xác thực; nhiều giá trị | `number-input`; `slider`; `input-otp`; `tag-input` |
| Tải tệp; ảnh đại diện, logo | `file-upload`; `image-upload` |
| Bảng để xem, so sánh; sửa ngay tại ô | `table`; `table-cell-editor` |
| Nhãn và giá trị của một bản ghi; danh sách đối tượng; việc theo thời gian; các bước đang làm | `description-list`; `list`; `timeline`; `steps` |
| Một con số nổi bật; số đo trong một thang; tiến độ một việc | `metric`; `meter`; `progress` |
| Báo trong trang; báo nổi rồi tự ẩn; chưa có gì để hiện; đang tải | `alert`; `toast`; `empty-state`; `skeleton`, `spinner` |
| Trạng thái chỉ đọc; số chưa đọc; giá trị gỡ được; bấm để lọc | `badge`; `count-badge`; `tag`; `chip` |
| Điều hướng: ứng dụng; đầu trang web; đáy điện thoại | `sidebar`; `navigation-menu`; `tab-bar` |
| Biểu đồ: theo thời gian; so sánh; phần của một tổng; cạnh con số | `line-chart`, `area-chart`; `bar-chart`; `donut-chart`; `spark-chart` |
| Trò chuyện với AI: ô nhập; câu trả lời; việc trợ lý đã làm | `prompt-input`; `assistant-message`; `trace` |
| Mẫu ghép cho AI, chép mã ở trang docs, không cài theo tên này: cả khung chat; một lần gọi công cụ; hỏi ý trước khi chạy | `chat`; `tool`; `confirmation` |

## Đọc thêm khi cần

- Màu thương hiệu, bo góc, font, giao diện tối: [Theming](https://healing-ui.vercel.app/docs/theming.md). Đừng sửa tay `styles/healing/`, bản mới sẽ ghi đè.
- Trang viết từ phải sang trái: [Right to left](https://healing-ui.vercel.app/docs/rtl.md).
- Chữ dài, cảm ứng, tương phản cao, phần dự án phải tự lo: [Accessibility](https://healing-ui.vercel.app/docs/accessibility.md).
- Lấy bản mới, xoá file cũ: mục Lấy bản mới ở [Installation](https://healing-ui.vercel.app/docs/installation.md).
