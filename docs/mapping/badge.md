# Badge: bảng ánh xạ prop (F5 bước 1, 2)

Đọc set [Badge 1046:3819](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1046-3819) ngày 12/12/2026: 1.530 biến thể, mặc định `size=sm, type=outline-pill, icon=false, color=gray`. Component con: [.Dot 1046:12310](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1046-12310), [.Badge close X 4824:404158](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=4824-404158).

**Stable 12/12/2026** (Linh duyệt theo đề xuất; trang duyệt Figma và code khớp). Linh duyệt 6 quyết định ngày 12/12/2026 (cuối file). Figma sửa ở CS-020; code: `registry/healing/ui/badge.tsx`, `badge-variants.tsx`, trang `/docs/badge`.

## API đề xuất

```tsx
<Badge color="success">Active</Badge>
<Badge type="soft" color="purple" dot>New</Badge>
<Badge color="brand" iconLeading={<ArrowUpIcon />}>12%</Badge>
<Badge color="blue" onRemove={() => removeLabel("design")}>Design</Badge>
<Badge iconLeading={<StarIcon />} accessibleLabel="Featured" />
```

| Figma | Kiểu | Code | Ghi chú |
|---|---|---|---|
| `size` sm · md · lg | VARIANT | `size?: "sm" \| "md" \| "lg"` | Mặc định code `md` (quyết định 1) |
| `type` outline-pill · outline · soft · strong · solid · modern | VARIANT | `type?: "outline-pill" \| "outline" \| "soft" \| "strong" \| "solid" \| "modern"` | Mặc định `outline-pill` như Figma |
| `color` gray · brand · error · warning · success · slate · sky · blue · indigo · purple · pink · orange | VARIANT | `color?: …` cùng 12 giá trị, cùng thứ tự | Mặc định `gray`. `modern`: khung luôn trung tính, `color` chỉ tô dot và icon |
| `icon` false | VARIANT | (không truyền gì) | Quyết định 2: không có prop `icon` |
| `icon` dot | VARIANT | `dot?: boolean` | Dùng `.Dot` size sm style solid |
| `icon` icon-leading + `iconLeading` | VARIANT + INSTANCE_SWAP | `iconLeading?: ReactNode` | Truyền là hiện (như Button) |
| `icon` icon-trailing + `iconTrailing` | VARIANT + INSTANCE_SWAP | `iconTrailing?: ReactNode` | |
| `icon` only + `accessibleLabel` | VARIANT + TEXT | `iconLeading` không kèm `children` + `accessibleLabel: string` | TypeScript bắt buộc `accessibleLabel` khi không có chữ |
| `icon` country + `flag` | VARIANT + INSTANCE_SWAP | `flag?: ReactNode` | Cờ 16 px |
| `icon` avatar | VARIANT | `avatar?: ReactNode` | Avatar lồng đã expose (FB-8, CS-020); avatar 16 px tròn |
| `icon` x-close | VARIANT | `onRemove?: () => void` (+ `removeLabel?: string`) | Có `onRemove` là hiện nút xoá; tên đọc mặc định `Remove {chữ}` (FB-9) |
| `label` | TEXT | `children` | 1 đến 2 từ, viết hoa chữ đầu |

Không bấm được: thẻ `<span>`. Badge bấm được thì dùng Tag hoặc Chip (description). Chỉ một nội dung phụ mỗi lần (dot, icon, cờ, avatar), như Figma: TypeScript chặn truyền hai thứ cùng lúc.

## Kích thước (biến đã gắn)

| size | Cao | Padding x (chỉ chữ) pill / bo góc | Padding y | Chữ | Bo góc (không pill) | Icon, dot |
|---|---|---|---|---|---|---|
| sm | 20 | `spacing-md` / `spacing-sm` | `spacing-xxs` | Text xs/Medium | `radius-sm` | icon 12, dot 8, nút xoá 16, avatar và cờ 16 |
| md | 24 | `spacing-lg` / `spacing-md` | `spacing-xxs` | Text sm/Medium | `radius-sm` | như trên |
| lg | 28 | `spacing-xl` / `spacing-lg` | `spacing-xs` | Text sm/Medium | `radius-md` | như trên |

- Bảng padding đầy đủ đọc từ Figma nằm ở `BADGE_PAD` trong `badge-variants.tsx`. Quy luật: phía có icon hoặc chấm hẹp một bậc, phía chữ giữ nguyên. Các ô lệch (dáng bo góc sm icon-leading, icon-trailing; dot cả ba size) đã sửa trong Figma CS-029 (FB-25, Linh duyệt 12/12/2026), code đổi theo.
- Có nội dung phụ thì phía có icon hẹp lại một bậc, ví dụ md pill: dot `pl spacing-md`, `gap spacing-sm`; icon `pl spacing-md`, `gap spacing-xs`; nút xoá `pr spacing-xs`, `gap spacing-xxs`; avatar, cờ `pl spacing-xs`, `gap spacing-sm`; chỉ icon: vuông, padding `spacing-sm`. Code lấy đúng biến từng ô (bảng đầy đủ khi code, đọc từ Figma).
- `icon=avatar` luôn bo `radius-full` kể cả type không pill (description: đồng tâm với avatar tròn).

## Màu theo type (`{c}` = màu utility: gray → `neutral`, error → `red`, warning → `yellow`, success → `green`, còn lại cùng tên)

| type | Nền | Viền | Chữ | Icon, dot | Nút xoá |
|---|---|---|---|---|---|
| outline-pill | `utility-{c}-50` | `utility-{c}-200` 1 px | `utility-{c}-700` | `utility-{c}-500` | rounded, icon `utility-{c}-700` |
| outline | như trên | như trên | như trên | như trên | square (bo 2 px) |
| soft | `utility-{c}-100` | không | `utility-{c}-700` | `utility-{c}-500` | square |
| strong | `utility-{c}-300` | không | `utility-{c}-900` | icon `utility-{c}-700`, dot `utility-{c}-500` | square |
| solid | `utility-{c}-700` | không | `text-primary-on-inverse` | `fg-primary-on-inverse` | square, `surface=solid` |
| modern | `bg-primary` | `border-primary` 1 px, `shadow-xs` | `text-secondary` | `utility-{c}-500` | square, gray |

Nút xoá: hover nền `utility-{c}-200` (FB-24, CS-020; trước đó 100), icon `utility-{c}-800`; focus `focus-ring`. Surface solid: hover nền `utility-{c}-800`. Token `utility-*` đã có trong code (`bg-utility-brand-50`, …).

## Bàn phím, a11y

- Badge là chữ tĩnh, không vào thứ tự Tab. Chữ là tên; màu chỉ bổ trợ (WCAG 1.4.1).
- Dot trang trí (`aria-hidden`) khi đã có chữ. Chỉ icon: `role="img"` + `aria-label={accessibleLabel}`.
- Nút xoá: `<button type="button" aria-label="Remove {chữ}">`, Enter và Space kích hoạt, có focus ring. Vùng bấm 16 px (dưới 24): đạt WCAG 2.5.8 nhờ ngoại lệ khoảng cách, ghi trong docs.
- Badge đổi giá trị động: vùng chứa đặt `aria-live="polite"` (người dùng tự đặt, ghi trong docs).

## Quyết định (Linh duyệt 12/12/2026)

1. **Mặc định `size="md"` trong code** (Figma để sm vì kéo từ Assets; description ghi "thường dùng md"). Giống quyết định của Button.
2. **Bỏ prop `icon` trong code, truyền nội dung nào hiện nội dung đó** (`dot`, `iconLeading`, `iconTrailing`, `flag`, `avatar`, `onRemove`). Lý do: giống Button (bỏ `show*`); tránh chuỗi `"false"` (FB-7) và tránh chọn `icon="x-close"` mà quên truyền hàm xoá. Lệch tên với Figma ghi trong trang docs. FB-7 (đổi `false` thành `none` trong Figma) khi đó không còn cần cho code, chỉ là dọn dẹp phía Figma: em đề xuất **không đổi** để khỏi động 716 instance.
3. **FB-8 avatar:** code nhận `avatar` là ReactNode (16 px). Figma: đề xuất expose instance Avatar lồng trong biến thể `icon=avatar` (giống `flag`), để Dev Mode thấy chỉnh được. Thay đổi nhỏ, không đổi hình.
4. **FB-9 tên nút xoá:** code tự sinh `Remove {chữ}`, có `removeLabel` để đổi (bản tiếng Việt). Figma: thêm dòng "Code: aria-label tự sinh Remove {label}" vào description `.Badge close X`, không thêm text property.
5. **FB-24 (mới) hover nút xoá trên `soft`:** hover nền `utility-{c}-100` trùng nền badge soft (cũng 100), nên hover không thấy; trên `strong` (nền 300) hover lại sáng hơn nền. Đề xuất: hover nút xoá dùng bậc đậm hơn nền một bậc (outline 100, soft 200, strong 400), hoặc nền trong suốt đen 10%. **Đã chọn: `utility-{c}-200` cho mọi type** (CS-020). Lý do: set `.Badge close X` không có trục type Badge nên không đặt "đậm hơn nền một bậc" theo từng type được; đen trong suốt không thấy ở chế độ tối. 200 khác nền mọi type (50, 100, 300, bg-primary).
6. **Dot:** dựng `Dot` dùng chung ngay trong đợt này (Badge cần), phát hành cùng họ Dot ở bước sau. **Khi code phát hiện:** Figma có hai component khác API (Dot công khai 17189:48207: size 6/8/10 px, `color`, `showRing`; `.Dot` base 1046:12310: khung 8/10/12, style solid/outline/highlighted). Để khỏi phát hành một API sẽ phải đổi, Badge tự vẽ chấm (khung 8, chấm 6, màu utility 500); họ Dot làm riêng sau.

## So lại với shadcn (26/12/2026, Claude tự duyệt theo A13)

Nguồn: `apps/v4/registry/bases/base/ui` của shadcn (không đổi từ 25/11/2026). Trang docs có thêm bảng ghép với shadcn.

- shadcn gộp kiểu khung và màu vào `variant` (default, secondary, destructive, outline, ghost, link), một cỡ; Healing tách `type`, `color`, `size` theo Figma.
- Không làm `render` (Badge thành link) và hai variant ghost, link: Badge của Healing không bấm được, việc đó của Tag, Chip, Link.
