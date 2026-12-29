# Bản đồ Figma sang code

Chép từ trang 📘 Components (node 17006:25, khung Theo nhóm 19274:3370; mục lục dựng bằng indexEngine 05/12/2026) ngày 11/12/2026, thêm 2 base `.Label`, `.Hint text`. 394 component publish trên 120 trang. Đợt theo `docs/components-plan.md` F6.

Cột API spec / Figma / Code: Chưa, Đang làm, Xong. Trạng thái: Planned, Aligned, Stable. Đợt `Không`: không sang code (asset, hình vẽ, chú thích tài liệu, khung hệ điều hành). Link node dạng `?node-id=<id thay : bằng ->`.

Cập nhật bảng khi Figma thêm, xoá, đổi tên component (chạy lại indexEngine ở Figma rồi chép lại).

## 1 · Foundations

### Trang Icons ([1025:31781](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1025-31781))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Featured icon | [1102:5338](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1102-5338) | registry/healing/ui/featured-icon.tsx | Xong ([bảng](mapping/featured-icon.md)) | Xong (CS-060: dòng Code; CS-334: icon lg về giữa khung) | Xong | Stable | type emoji không sang code (A3 cấm emoji làm icon); trang so 5W4EJgefw7gicSr6uvLreZ |
| Không | Flag | [16200:83061](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16200-83061) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Social icon | [1457:244804](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1457-244804) | registry/healing/ui/social-button.tsx | Xong ([bảng](mapping/social-button.md)) | Xong (CS-147: dòng Code) | Xong | Stable | `SocialLogo` (7 hãng có trong Social button; các platform khác chưa có) |
| Không | Payment method icon | [1142:83268](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1142-83268) | registry/healing/ui/payment-method-icon.tsx | Có ([bảng](mapping/payment-method-icon.md)) | Có | Có | Stable | Chỉ hình trung tính; logo hãng qua children |
| Không | Check item text | [1345:1610](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1345-1610) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Check icon | [1254:137887](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1254-137887) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Integration icon | [12464:573740](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=12464-573740) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Cursor | [9342:257073](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=9342-257073) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Brand icon | [17022:12609](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17022-12609) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | File type icon | [4916:411695](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=4916-411695) | registry/healing/ui/file-type-icon.tsx | Có ([bảng](mapping/file-type-icon.md)) | Có | Có | Stable |  |
| Không | Folder icon | [7585:9240](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=7585-9240) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Star icon | [1232:9](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1232-9) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Emoji | [1244:296](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1244-296) | Không | Chưa | Chưa | Chưa | Planned |  |

### Trang Logos ([1083:118533](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1083-118533))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| Không | Logo | [14373:179553](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14373-179553) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Logomark | [1083:50505](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1083-50505) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Company logo | [7531:71186](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=7531-71186) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Press logo | [1345:407](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1345-407) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Company logomark | [13894:5482](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13894-5482) | Không | Chưa | Chưa | Chưa | Planned |  |

Trang không có component (foundations hoặc trang dựng sẵn): Color ([1023:36350](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1023-36350)), Contrast matrix ([16919:33399](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16919-33399)), Typography ([18:1951](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18-1951)), Spacing & shape ([5245:372829](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=5245-372829)), Elevation & focus ([1030:33573](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1030-33573)), Motion ([17263:25](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17263-25)), Content ([17273:4504](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17273-4504)). Foundations đi vào đợt 0 (token, typography, focus ring, shadow).

## 2.1 · Actions

### Trang Button ([1:1183](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1-1183))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 2 | Button | [3287:427074](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3287-427074) | registry/healing/ui/button.tsx | Xong | Xong | Xong | Stable | Mặc định size md (Figma 2xs); không có prop `show*` |
| 2 | Icon button | [16830:14762](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16830-14762) | registry/healing/ui/icon-button.tsx | Xong ([bảng](mapping/icon-button.md)) | Xong (CS-028: FB-36 sửa; CS-115: dòng Code; CS-350: FB-37, FB-39 mở lại và sửa) | Xong | Stable | Dùng chung `buttonVariants`; `showDot` thành `dot`, `showBadge` thành `count`; prop `tooltip` (mặc định true, hiện accessibleLabel) từ 16/12/2026; số đếm từ hai chữ số hiện trọn, giãn sang phải ở mọi kiểu (Figma giãn sang trái ở kiểu bật Clip content, FB-37); trang so 41E4ZREtJSj1sn4y6BztCL |
| 2 | Button loading icon | [8993:429278](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=8993-429278) | registry/healing/ui/button.tsx (gộp) | Xong | Xong | Xong | Stable | Không thành component riêng: Button dùng `SpinnerGraphic size="inline"` (rãnh mờ 30% và cung theo màu chữ, khớp Figma) |
| 2 | Close button | [2763:420129](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=2763-420129) | registry/healing/ui/close-button.tsx | Xong ([bảng](mapping/close-button.md)) | Xong (CS-058: dòng Code, Từ khoá; CS-339: hover dark-background) | Xong | Stable | style là prop variant; PopoverClose dùng 3xs; trang so FyuJUPoVy9iNCGWUpprNbu |
| 7 | Button utility | [8003:526508](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=8003-526508) | registry/healing/ui/button-utility.tsx | Xong ([bảng](mapping/button-utility.md)) | Xong (CS-093: dòng Code, Từ khoá) | Xong | Stable | Dựng trên IconButton; 4 cỡ 20 đến 32, 3 hierarchy, luôn có tooltip; trang so https://claude.ai/artifact/BZ1jjucKPWbbm3Pk5SaAsZ |
| 7 | Social button group | [18277:4675](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18277-4675) | registry/healing/ui/social-button.tsx | Xong ([bảng](mapping/social-button.md)) | Xong (CS-147: dòng Code) | Xong | Stable | `SocialButtonGroup` (layout buttons, icons; size) trong social-button.tsx |
| 7 | Social button | [1256:130788](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1256-130788) | registry/healing/ui/social-button.tsx | Xong ([bảng](mapping/social-button.md)) | Xong (CS-147: dòng Code) | Xong | Stable | `SocialButton` (social, theme, size, iconOnly), `SocialLogo` |
| Không | Mobile app store badge | [1303:2162](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1303-2162) | Không | Chưa | Chưa | Chưa | Planned | Huy hiệu App Store, Google Play là nhãn hiệu của hãng: không phát hành trong kho; dự án dùng thì tải bản chính thức của hãng |
| 7 | Toggle group | [17010:8835](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17010-8835) | registry/healing/ui/toggle-group.tsx | Xong ([bảng](mapping/toggle-group.md)) | Xong (CS-056: dòng Code, A11y FB-65; CS-117: màu icon nút bật) | Xong | Stable | type là prop multiple; size truyền xuống Toggle; trang so 4WPab2o2QD9PXFNkFwFgmd |
| 7 | Toggle | [17010:8571](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17010-8571) | registry/healing/ui/toggle.tsx | Xong ([bảng](mapping/toggle.md)) | Xong (CS-056: dòng Code) | Xong | Stable | Dùng buttonVariants tertiary; iconOnly là prop icon |

### Trang Tactile button ([18404:7129](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18404-7129))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Tactile button | [18407:1298](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18407-1298) | registry/healing/ui/button.tsx (`hierarchy="tactile"`) | Xong ([bảng](mapping/button.md)) | Xong (CS-114: dòng Code) | Xong | Stable | Gộp vào Button theo bảng mapping; tone neutral, success thêm cho tactile; trang so https://claude.ai/artifact/4JqgciMt7wwGyfvVXo81Nh |
| 7 | Tactile icon button | [18407:2069](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18407-2069) | registry/healing/ui/icon-button.tsx (`hierarchy="tactile"`) | Xong ([bảng](mapping/icon-button.md)) | Xong (CS-114: dòng Code) | Xong | Stable | Gộp vào Icon button; trang so https://claude.ai/artifact/8koSVFbBeXqntn6eYa369E |

### Trang Button group ([16:399](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16-399))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 2 | Button group | [18277:38156](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18277-38156) | registry/healing/ui/button-group.tsx | Xong ([bảng](mapping/button-group.md)) | Xong (dòng Code có sẵn) | Xong | Stable | icon không phải prop nhóm: icon, ButtonGroupText đặt trong mục; trang so T9UriwawbFj5XfkSGxq54H |
| 2 | Button group item | [1046:9312](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1046-9312) | registry/healing/ui/button-group.tsx | Xong ([bảng](mapping/button-group.md)) | Xong (dòng Code có sẵn) | Xong | Stable | ButtonGroupItem; current thành pressed (aria-pressed) |
| 2 | Icon button group | [18970:439](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18970-439) | registry/healing/ui/icon-button-group.tsx | Xong ([bảng](mapping/icon-button-group.md)) | FB-40 sửa CS-030; CS-116: glass, overlay về style mới, dòng Code | Xong | Stable | Mục là IconButton lg bỏ nền; hover nền của hierarchy; trang so Ppon3UdmafGGDDqERAzK9V |

### Trang Bulk action bar ([13818:44878](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13818-44878))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Bulk action bar | [13834:2304](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13834-2304) | registry/healing/blocks/bulk-action-bar-01 (block) | Có | Xong (CS-101, CS-305: dòng Code) | Có | Aligned | Block dựng từ Toolbar floating (bo 16, đệm 8, cao 48 như Figma): bảng tệp chọn nhiều dòng, thanh hiện khi có dòng chọn; nút ToolbarButton tertiary thay Button secondary của Figma (đi bằng phím mũi tên, đã chốt ở CS-101); mobile nút chỉ icon; thanh là `SelectionBar` dùng chung với data-table-01, 02, 04 |

### Trang Inline CTA ([127:2907](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=127-2907))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Inline CTA | [1255:131915](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1255-131915) | registry/healing/blocks/inline-cta-01 đến 07 (block) | Có | Có (CS-304: dòng Code) | Có | Aligned | Bảng mapping xếp vào Blocks nên dựng thành block, không có component riêng; type image là inline-cta-01, actions 02, email-field 03, change-plan 04, upgrade-plan 05, payment-method 06, receipt 07; cao khớp Figma desktop và mobile; ảnh là ô nền, icon tệp dùng FileIcon; FB-135 |

### Trang Link ([15662:25](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15662-25))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 2 | Link | [15668:268](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15668-268) | registry/healing/ui/link.tsx | Xong ([bảng](mapping/link.md)) | Xong (CS-053: dòng Code) | Xong | Stable | isButton là không có href; không có prop state; size mặc định sm; mở tab mới tự đọc thêm |
| 2 | Skip link | [16777:108](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16777-108) | registry/healing/ui/skip-link.tsx | Xong ([bảng](mapping/skip-link.md)) | Xong (CS-054: dòng Code) | Xong | Stable | Không có prop state; bấm tự chuyển focus vào đích; docs site dùng ở mọi trang |

## 2.2 · Forms

### Trang Select ([11132:11643](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=11132-11643))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 5 | Select | [3281:377673](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3281-377673) | registry/healing/ui/select.tsx | Xong ([bảng](mapping/select.md)) | Xong (CS-054: dòng Code; CS-338: tên nhóm, vạch ngăn; chờ FB-62) | Xong | Stable | size ở Select (ô và menu cùng cỡ); type là nội dung tự do (icon, Dot; avatar, cờ, integration chờ component); nhãn, gợi ý là Field; thêm SelectGroup, SelectLabel, SelectSeparator; mũi tên chevron-down (gói icon chưa có chevron-down-small); thanh cuộn của trình duyệt |
| 5 | Native select | không có | registry/healing/ui/native-select.tsx | Xong ([bảng](mapping/native-select.md)) | Không cần (Figma không có set, dùng khung Select) | Xong | Stable | Thẻ select của trình duyệt, khung như Select |
| 5 | Multi-select | [12206:577041](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=12206-577041) | registry/healing/ui/combobox.tsx | Xong ([bảng](mapping/combobox.md)) | Xong (dòng Code) | Xong | Stable | Trùng Combobox multiple; gộp set chờ Linh; CS-075 |
| 5 | Combobox | [16826:15221](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16826-15221) | registry/healing/ui/combobox.tsx | Xong ([bảng](mapping/combobox.md)) | Xong (dòng Code) | Xong | Stable | Phần con theo shadcn; chip xuống dòng; CS-075; trang so https://claude.ai/artifact/FNVc4VNqrMwd9wnZTKMJPC |
| 5 | Inline select | [14485:92421](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14485-92421) | registry/healing/ui/select.tsx (`SelectTrigger variant="inline"`) | Xong ([bảng](mapping/select.md)) | Xong (CS-094: dòng Code) | Xong | Stable | size sm, md; type country chờ bộ cờ; trang so https://claude.ai/artifact/FxMMcpM8ZKpWmLDmZwYXUA |
| 5 | Select menu | [14500:40322](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14500-40322) | registry/healing/ui/select.tsx (SelectContent) | Xong ([bảng](mapping/select.md)) | Xong (CS-123: bo radius-lg, dòng Code) | Xong | Stable | Khung menu đang mở của Select, dùng trong Inline select, Compact select; khớp menu Select state=open sau CS-123 (trang so Select https://claude.ai/artifact/2ENnTyfEHH8vvnBmP9QRKx) |
| 5 | Compact select | [14485:92143](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14485-92143) | registry/healing/ui/select.tsx (`SelectTrigger variant="compact"`) | Xong ([bảng](mapping/select.md)) | Xong (CS-094: dòng Code) | Xong | Stable | size xs, sm, md; type icon, basic; country chờ bộ cờ; trang so https://claude.ai/artifact/NAcBYCYooeFo4ZsidWk7bN |
| 5 | Compact select for input | [14485:92360](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14485-92360) | registry/healing/ui/input-group.tsx (Select trong `InputGroupAddon`) | Xong ([bảng](mapping/input-group.md)) | Xong (CS-094: dòng Code) | Xong | Stable | Mục Dropdown trang Input group (#77); code theo khung Dropdown của set Input. Set này chuyển sang trang Archive 26/12/2026 (CS-347) |

### Trang Input ([85:1269](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=85-1269))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 3 | .Label | [17224:2793](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17224-2793) | registry/healing/ui/label.tsx | Xong ([bảng](mapping/label.md)) | Xong (CS-044: FB-55; CS-045: link Code) | Xong | Stable | Base, không publish; code có trang riêng. `badge` là prop; không có biến thể Help icon (Help icon nằm ngoài label); trang so 83c1CeZquFk6SMNhprNGaH |
| 3 | .Hint text | [17185:2753](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17185-2753) | registry/healing/ui/field.tsx | Xong ([bảng](mapping/field.md)) | Xong (CS-048: dòng Code) | Xong | Stable | Base, không publish. Không thành component riêng: invalid=false là FieldDescription, invalid=true là FieldError; trang so https://claude.ai/artifact/3cWYLiDC8TGJQN1e2w89vr |
| 3 | Input | [1090:57817](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1090-57817) | registry/healing/ui/input.tsx | Xong ([bảng](mapping/input.md)) | Xong (CS-047: dòng Code; CS-049: nói 8 type là Input group) | Xong | Stable | Chỉ type default; 8 type còn lại là Input group (dropdown, số điện thoại, Help icon xong 16/12/2026). Không có prop state, destructive (dùng aria-invalid); trang so Cd8AsHMMP61Y3TTMUoiq3s |
| 3 | Input group | [1090:57817](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1090-57817) | registry/healing/ui/input-group.tsx | Xong ([bảng](mapping/input-group.md)) | Xong (CS-049: dòng Code ở Input) | Xong | Stable | Không có set riêng: là 8 type có phần đi kèm của Input (password, search, payment-input, leading-text, trailing-button, leading-dropdown, trailing-dropdown, phone-number (Select trong addon), Help icon (Tooltip) làm được; bộ đếm ký tự ở hàng gợi ý của Field); trang so XUt4abbdSAQjxZp9xFPiKC |
| 3 | Textarea | [1238:278](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1238-278) | registry/healing/ui/textarea.tsx | Xong ([bảng](mapping/textarea.md)) | Xong (CS-051: dòng Code) | Xong | Stable | Chỉ là ô; nhãn, gợi ý, bộ đếm dùng Field. Chiều cao Figma là min-height, cao dần theo chữ; tay kéo của trình duyệt |
| 7 | Input OTP | [1106:66757](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1106-66757) | registry/healing/ui/input-otp.tsx | Xong ([bảng](mapping/input-otp.md)) | Xong (CS-084: dòng Code) | Xong | Stable | Đổi tên từ Verification code input (CS-031); Base UI OTPField, digits là length; trang so https://claude.ai/artifact/EwHZBmw3NriBHFiFw3krnq |
| 7 | Tag input | [16820:2661](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16820-2661) | registry/healing/ui/tag-input.tsx | Xong ([bảng](mapping/tag-input.md)) | Xong (CS-108: dòng Code) | Xong | Stable | layout single-line (inner, outer), multi-line. Figma CS-108; trang so https://claude.ai/artifact/WecMwkrzX8cCsCmJ1cuq42 |
| 7 | Inline field | [18559:307692](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18559-307692) | registry/healing/ui/inline-field.tsx | Xong ([bảng](mapping/inline-field.md)) | Xong (CS-138: dòng Code) | Xong | Stable | `InlineField` (label, size, disabled), `InlineFieldInput`, `InlineFieldNumber`, `InlineFieldSelectTrigger`, `InlineFieldColor` |
| 7 | Property field | [18561:8443](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18561-8443) | registry/healing/ui/property-field.tsx | Xong ([bảng](mapping/property-field.md)) | Xong (CS-139: dòng Code) | Xong | Stable | `PropertyField` (label, icon, action), `PropertyFieldValue` (type, placeholder), `PropertyFieldInput` |
| 7 | Color input | [18559:306955](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18559-306955) | registry/healing/ui/color-input.tsx | Xong ([bảng](mapping/color-input.md)) | Xong (CS-113: dòng Code) | Xong | Stable | Input group có ô màu mở Color picker; Figma CS-113; trang so https://claude.ai/artifact/MSxB4ey6N4fj7WV5V7Utp7 |
| 3 | Field | [16465:7362](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16465-7362) | registry/healing/ui/field.tsx | Xong ([bảng](mapping/field.md)) | Xong (CS-048: dòng Code) | Xong | Stable | Đổi tên từ Form field (CS-033). Code thêm orientation, FieldSet, FieldLegend, FieldGroup, FieldContent; trang so HR9HdskNSuXWDPw1KWF5Nu |
| 7 | Password input | [17018:7826](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17018-7826) | registry/healing/ui/password-input.tsx | Xong ([bảng](mapping/password-input.md)) | Xong (CS-090: dòng Code) | Xong | Stable | PasswordStrength (strength 0 đến 4, rules); ô là PasswordInput; trang so https://claude.ai/artifact/67uWpcFEDoyeXAeQenUiNC |
| 7 | Editable heading | [18559:306234](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18559-306234) | registry/healing/ui/editable-heading.tsx | Xong ([bảng](mapping/editable-heading.md)) | Xong (CS-137: dòng Code) | Xong | Stable | `EditableHeading` (size, level, onValueChange, onCancel) |
| 7 | Requirement list | [18559:306159](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18559-306159) | registry/healing/ui/requirement-list.tsx | Xong ([bảng](mapping/requirement-list.md)) | Xong (CS-136: dòng Code) | Xong | Stable | `RequirementList` (size), `RequirementItem` (status) |
| 7 | Number input | [16821:36515](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16821-36515) | registry/healing/ui/number-input.tsx | Xong ([bảng](mapping/number-input.md)) | Xong (CS-082: dòng Code) | Xong | Stable | Base UI NumberField; nhãn, gợi ý ở Field; mũi tên chevron thường (FB-62); trang so https://claude.ai/artifact/AL4Lj5nb5reL5UnVeLLD4r |

### Trang Checkbox ([1097:63638](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1097-63638))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 3 | Checkbox | [1097:63652](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1097-63652) | registry/healing/ui/checkbox.tsx | Xong ([bảng](mapping/checkbox.md)) | Xong (CS-050: dòng Code) | Xong | Stable | Chỉ là ô; text=true là Field ngang, controlPosition trailing là thứ tự con. Không có prop state. Nhóm: CheckboxGroup |
| 3 | Checkbox group | [17010:1050](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17010-1050) | registry/healing/ui/checkbox-group.tsx | Xong ([bảng](mapping/checkbox-group.md)) | Xong (CS-051: dòng Code) | Xong | Stable | Mỗi lựa chọn là FieldItem (Field.Item); invalid, disabled ở nhóm áp cho mọi ô; orientation responsive, ô Chọn tất cả (allValues, parent) |
| 3 | Checkbox card group | [16799:810](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16799-810) | registry/healing/ui/checkbox-group.tsx | Xong ([bảng](mapping/choice-card.md)) | Xong (CS-092: dòng Code) | Xong | Stable | CheckboxGroup có sẵn chứa ChoiceCard |
| 3 | Checkbox card | [16799:809](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16799-809) | registry/healing/ui/choice-card.tsx | Xong ([bảng](mapping/choice-card.md)) | Xong (CS-092: dòng Code) | Xong | Stable | ChoiceCard control={<Checkbox />}; type là prop icon; icon-card là layout="stacked" |

### Trang Radio group ([122:3484](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=122-3484)) (page đổi tên từ Radio, CS-034)

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 3 | Radio | [16736:120066](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16736-120066) | registry/healing/ui/radio-group.tsx (`RadioGroupItem`) | Xong ([bảng](mapping/radio-group.md)) | Xong (CS-052: dòng Code) | Xong | Stable | Chỉ là vòng tròn; text=true là FieldItem với FieldLabel, FieldContent |
| 3 | Radio group | [17010:4043](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17010-4043) | registry/healing/ui/radio-group.tsx | Xong ([bảng](mapping/radio-group.md)) | Xong (CS-052: dòng Code) | Xong | Stable | Cùng khuôn Checkbox group; invalid, disabled ở nhóm áp cho mọi mục; thêm responsive |
| 3 | Radio card group | [1142:87213](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1142-87213) | registry/healing/ui/radio-group.tsx | Xong ([bảng](mapping/choice-card.md)) | Xong (CS-092: dòng Code) | Xong | Stable | RadioGroup có sẵn chứa ChoiceCard |
| 3 | Choice card | [124:2838](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=124-2838) | registry/healing/ui/choice-card.tsx | Xong ([bảng](mapping/choice-card.md)) | Xong (CS-092: dòng Code) | Xong | Stable | Figma: Radio card. ChoiceCard control={<RadioGroupItem />}; icon-card là layout="stacked" (CS-180), media là prop media (24/12/2026); trang so https://claude.ai/artifact/TSDbzsX6HKSp2hUq2dKZAt |

### Trang Switch ([1102:4631](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1102-4631))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 3 | Switch | [1102:4208](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1102-4208) | registry/healing/ui/switch.tsx | Xong ([bảng](mapping/switch.md)) | Xong (CS-056: dòng Code; CS-338: màu icon trong núm) | Xong | Stable | type là prop variant; text, controlPosition là Field ngang; icon trong núm |
| 3 | Switch card | [17128:16341](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17128-16341) | registry/healing/ui/choice-card.tsx | Xong ([bảng](mapping/choice-card.md)) | Xong (CS-092: dòng Code) | Xong | Stable | ChoiceCard control={<Switch />} controlPosition="end"; trang so https://claude.ai/artifact/7Lz92mEr1Q15odxPBXrdR9 |

### Trang Slider ([1086:1423](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1086-1423))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 3 | Slider | [1086:534](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1086-534) | registry/healing/ui/slider.tsx | Xong ([bảng](mapping/slider.md)) | Xong (CS-070; CS-339: tone overlay) | Xong | Stable | style là thumbStyle, label là valueLabel trong code; trang so https://claude.ai/artifact/AK7x7rYb3k3ZYfnZEE2jvt |
| 3 | Slider (vertical) | [20939:794](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=20939-794) | registry/healing/ui/slider.tsx | Xong ([bảng](mapping/slider.md)) | Xong (CS-349: set mới) | Xong | Stable | Là Slider `orientation="vertical"`; Figma vẽ 12 biến thể style ring, tone brand, còn lại đổi ở núm và đoạn tô |
| 3 | Slider field | [18752:600](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18752-600) | registry/healing/ui/slider-field.tsx | Xong ([bảng](mapping/slider-field.md)) | Xong (CS-122: dòng Code) | Xong | Stable | `SliderField` (size, tone; hover, dragging, typing là trạng thái thật). Figma CS-122; trang so https://claude.ai/artifact/GggVKt2MM8VfL53M7o6nSV |

### Trang Rating ([16521:34323](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16521-34323))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Rating | [16521:35559](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16521-35559) | registry/healing/ui/rating.tsx | Xong ([bảng](mapping/rating.md)) | Xong (CS-103: dòng Code) | Xong | Stable | `Rating` (type, tone, size, count); giá trị lẻ là prop value. Figma CS-103; trang so https://claude.ai/artifact/AGQv5L2cdMcvxv7PUaE4Ti |
| 7 | Rating input | [17170:2761](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17170-2761) | registry/healing/ui/rating.tsx | Xong ([bảng](mapping/rating.md)) | Xong (CS-103: dòng Code) | Xong | Stable | `RatingInput` (Base UI RadioGroup), mặc định md (vùng bấm 24). Figma CS-103 |
| 7 | Rating field | [18769:2614](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18769-2614) | registry/healing/ui/rating.tsx | Xong ([bảng](mapping/rating.md)) | Xong (CS-103: dòng Code) | Xong | Stable | Field + RatingInput (ví dụ docs), không component riêng. Figma CS-103 |
| 7 | Rating scale | [17170:1086](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17170-1086) | registry/healing/ui/rating.tsx | Xong ([bảng](mapping/rating.md)) | Xong (CS-107: dòng Code) | Xong | Stable | `RatingScale` (options, size, labelStart, labelEnd, showCaptions). Figma CS-107 |

### Trang Segmented control ([15662:27](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15662-27))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Segmented control | [18271:273](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18271-273) | registry/healing/ui/segmented-control.tsx | Xong ([bảng](mapping/segmented-control.md)) | Xong (dòng Code có sẵn) | Xong | Stable | Base UI RadioGroup; showLabel là Label + aria-labelledby; trang so 6qUbQoTxXFeXPpwBSSJnxz |
| 7 | Segmented control item | [15671:161](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15671-161) | registry/healing/ui/segmented-control.tsx | Xong ([bảng](mapping/segmented-control.md)) | Xong (dòng Code có sẵn) | Xong | Stable | SegmentedControlItem; selected là value của nhóm |

### Trang Date picker ([1143:85678](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1143-85678))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 5 | Date picker sheet | [19029:15585](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19029-15585) | registry/healing/ui/date-picker.tsx | Có ([bảng](mapping/date-picker.md)) | Có (CS-309: dòng Code) | Có | Stable | Là DatePicker presentation="sheet" (Drawer type sheet): single, bước Select month (month-year), range cuộn nhiều tháng (24/12/2026). presentation="auto" (26/12/2026) dùng set này dưới 768 px |
| 5 | Date picker | [1150:16803](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1150-16803) | registry/healing/ui/date-picker.tsx | Có ([bảng](mapping/date-picker.md)) | Có (CS-307: dòng Code) | Có | Stable | Set Date picker dropdown và .Date picker menu 1150:1925; ô gõ ngày là Date input; đủ type (available-times là `times`), modal, sheet; dưới 1024 preset là Select |
| 5 | Date picker dropdown | [1150:16803](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1150-16803) | registry/healing/ui/date-picker.tsx | Có ([bảng](mapping/date-picker.md)) | Có (CS-307: dòng Code) | Có | Stable | Là DatePicker (khung Popover). presentation="auto" (26/12/2026) dùng set này từ 768 px, hẹp hơn là Date picker sheet |
| 5 | Time picker | [17010:24086](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17010-24086) | registry/healing/ui/time-picker.tsx | Xong ([bảng](mapping/time-picker.md)) | Xong (CS-112: dòng Code) | Xong | Stable | Ô hình Select, gõ thẳng được (24/12/2026); Figma CS-112; trang so https://claude.ai/artifact/GZsxMKEKfpRnfMUxdg9M7F |
| 5 | Date picker modal | [1547:269867](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1547-269867) | registry/healing/ui/date-picker.tsx | Có ([bảng](mapping/date-picker.md)) | Có (CS-309: dòng Code) | Có | Stable | Là DatePicker presentation="modal" (hộp thoại, nền mờ) |
| 5 | Calendar | [19019:23156](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19019-23156) | registry/healing/ui/calendar.tsx | Có ([bảng](mapping/calendar.md)) | Có (CS-306: dòng Code; CS-349: weekNumbers, dayContent) | Có | Stable | Set .Date picker calendar (base) và .Date picker cell 7365:57922; tự dựng theo APG, không thêm react-day-picker; Month year selector mở listbox thay lưới tháng năm; chấm sự kiện là `hasEvent`; thêm mode multiple (Figma chưa vẽ, 24/12/2026) |
| 5 | Date input | [16821:13235](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16821-13235) | registry/healing/ui/date-input.tsx | Có ([bảng](mapping/date-input.md)) | Có (CS-308: dòng Code) | Có | Stable | Một textbox tự chèn "/" thay ba đoạn (theo dòng A11y của Figma); showTimeSelector là `showTime`, Help icon đặt trong `children` (24/12/2026) |
| 5 | Month year selector | [14008:26063](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14008-26063) | registry/healing/ui/calendar.tsx (phần đầu lịch) | Có ([bảng](mapping/calendar.md)) | Có (CS-306: dòng Code) | Có | Stable | Không tách component: nằm trong Calendar (hai Select tháng, năm, listbox); Figma desktop mở lưới tháng năm, code mở listbox |
| 5 | Month year selector button | [19019:22989](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19019-22989) | registry/healing/ui/calendar.tsx (phần đầu lịch) | Có ([bảng](mapping/calendar.md)) | Có (CS-306: dòng Code) | Có | Stable | Không tách component: nằm trong Calendar (hai Select tháng, năm, listbox); Figma desktop mở lưới tháng năm, code mở listbox |

### Trang Event calendar ([7988:349308](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=7988-349308)) (page đổi tên từ Calendar, CS-034)

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 5 | Event calendar | [8022:24550](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=8022-24550) | registry/healing/ui/event-calendar.tsx | Có ([bảng](mapping/event-calendar.md)) | Có (CS-310: dòng Code) | Có | Stable | Đổi tên từ Calendar (CS-031); đủ 4 type (CS-310); sự kiện trùng giờ chia cột |

### Trang Schedule ([19059:25](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19059-25))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Resource schedule | [19062:2215](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19062-2215) | registry/healing/ui/resource-schedule.tsx | Có ([bảng](mapping/resource-schedule.md)) | Có (CS-314: dòng Code, Từ khoá) | Có | Stable | role=table thay grid (Tab giữa sự kiện, chưa có phím mũi tên giữa ô); mobile cuộn ngang, cột tên dính trái |
| 7 | Time slot picker | [19064:1979](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19064-1979) | registry/healing/ui/time-slot-picker.tsx | Có ([bảng](mapping/time-slot-picker.md)) | Có (CS-311: dòng Code, Từ khoá) | Có | Stable | Tiêu đề cột chỉ kẻ dưới (Figma có kẻ phải dù cột cách 12); mobile thêm buổi Evening |
| 7 | Day planner | [19064:3355](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19064-3355) | registry/healing/ui/day-planner.tsx | Có ([bảng](mapping/day-planner.md)) | Có (CS-313: dòng Code, Từ khoá) | Có | Stable | Thẻ gần giờ nhau tự đẩy xuống (Figma không vẽ); tiêu đề là chữ, nút chọn tháng truyền qua title |
| 7 | Time slot | [19059:58](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19059-58) | registry/healing/ui/time-slot.tsx | Xong ([bảng](mapping/time-slot.md)) | Xong (CS-140: dòng Code, Từ khoá) | Xong | Stable | `TimeSlotGroup` (type, size, label, value), `TimeSlot` (value, disabled) |
| 7 | Gantt chart | [19085:3999](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19085-3999) | registry/healing/ui/gantt-chart.tsx | Có ([bảng](mapping/gantt-chart.md)) | Có (CS-315: dòng Code, Tên khác, Từ khoá) | Có | Stable | role=table thay treegrid (nút nhóm aria-expanded, chưa có phím mũi tên giữa ô); mobile cuộn ngang, ẩn người phụ trách |

### Trang Color picker ([12206:573373](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=12206-573373))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Color picker | [12423:52680](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=12423-52680) | registry/healing/ui/color-picker.tsx, gradient-picker.tsx, image-fill-picker.tsx, fill-picker.tsx, fill-view.tsx | Xong ([bảng](mapping/color-picker.md)) | Xong (CS-113, CS-343: dòng Code) | Xong | Stable | Đủ 12 type: `ColorPicker` (8 variant), `GradientPicker`, `ImageFillPicker`, `FillPicker` (showTabs), `ColorSwatchRow` (brand, gray); trang so https://claude.ai/artifact/71eDw59hcWRTYHnj9LJsvY |
| 7 | Color picker dropdown | [12424:15898](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=12424-15898) | registry/healing/ui/color-picker-popover.tsx (ColorPickerPopover), fill-picker.tsx (FillPickerPopover) | Có | Có | Có | Stable | FillPickerPopover có hàng tab và nút X |
| 7 | Color picker modal | [12427:142023](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=12427-142023) | registry/healing/ui/color-picker-modal.tsx (ColorPickerModal) | Có | Có | Có | Stable |  |
| 7 | Color swatch | [12423:52815](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=12423-52815) | registry/healing/ui/color-picker.tsx | Xong ([bảng](mapping/color-picker.md)) | Xong (CS-113: dòng Code) | Xong | Stable | `ColorSwatch` trong color-picker.tsx; Figma CS-113; trang so https://claude.ai/artifact/7ubBgnqPEJ8TKeCij3V7uF |
| 7 | Color swatch group | [18862:8404](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18862-8404) | registry/healing/ui/color-swatch-group.tsx | Xong ([bảng](mapping/color-swatch-group.md)) | Xong (CS-141: dòng Code, Từ khoá) | Xong | Stable | `ColorSwatchGroup` (size, label, hint, invalid, value), `ColorSwatchGroupItem` (value, color, name) |

### Trang File upload ([1157:90306](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1157-90306))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | File upload | [1175:101149](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1175-101149) | registry/healing/ui/file-upload.tsx | Xong ([bảng](mapping/file-upload.md)) | Xong (CS-091: dòng Code) | Xong | Stable | Field + FileUploadDropzone + FileUploadList; showLabel, showHint là FieldLabel, FieldDescription; trang so https://claude.ai/artifact/HkcvS9ZAPgkP1RFznmnTgP |
| 7 | Image upload | [13781:94629](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13781-94629) | registry/healing/ui/image-upload.tsx | Xong ([bảng](mapping/image-upload.md)) | Xong (CS-144: dòng Code, Từ khoá) | Xong | Stable | `ImageUpload` (alignment, title, description, src, shape, uploading, error, onFileSelect, onRemove) |
| 7 | File upload item | [1175:100366](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1175-100366) | registry/healing/ui/file-upload.tsx | Xong ([bảng](mapping/file-upload.md)) | Xong (CS-091: dòng Code) | Xong | Stable | FileUploadItem; in-progress là uploading; iconType là prop icon; sau này gộp với Prompt attachment thành Attachment |

### Trang Rich text editor ([9291:557994](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=9291-557994)) (page đổi tên từ Text editor, CS-034)

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Rich text editor | [9292:559325](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=9292-559325) | registry/healing/ui/rich-text-editor.tsx | Có ([bảng](mapping/rich-text-editor.md)) | Xong | Có | Stable | Đổi tên từ Text editor (CS-033). Tiptap 3 |
| 7 | Toolbar | không có set riêng | registry/healing/ui/toolbar.tsx | Xong ([bảng](mapping/toolbar.md)) | Xong (CS-101: dòng Code ở hai set Rich text editor toolbar) | Xong | Stable | Khung chung của Rich text editor toolbar, floating toolbar, Bulk action bar (APG Toolbar); trang so https://claude.ai/artifact/LR9tMKw73ALbKu8U8S75j9 |
| 7 | Rich text editor toolbar | [9291:557668](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=9291-557668) | registry/healing/ui/rich-text-editor.tsx | Có ([bảng](mapping/rich-text-editor.md)) | Xong | Có | Stable | Trong RichTextEditor (toolbar fixed) |
| 7 | Rich text editor floating toolbar | [9291:557669](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=9291-557669) | registry/healing/ui/rich-text-editor.tsx | Có ([bảng](mapping/rich-text-editor.md)) | Xong | Có | Stable | Trong RichTextEditor (toolbar floating) |
| 7 | Rich text editor icon | [9291:551743](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=9291-551743) | registry/healing/ui/rich-text-editor.tsx | Có ([bảng](mapping/rich-text-editor.md)) | Xong | Có | Stable | ToolbarButton |

### Trang Tag ([3306:403749](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3306-403749))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Tag | [3307:417515](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3307-417515) | registry/healing/ui/tag.tsx | Xong ([bảng](mapping/tag.md)) | Xong (dòng Code) | Xong | Stable | icon tách thành icon, avatar, dot; CS-074; trang so https://claude.ai/artifact/Cx12zgi4iie4mo3XwLMXM3 |
| 7 | Tag group | [18599:28802](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18599-28802) | registry/healing/ui/tag.tsx | Xong ([bảng](mapping/tag.md)) | Xong (dòng Code) | Xong | Stable | Phần con TagGroup |

### Trang Chip ([15581:89088](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15581-89088))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Chip | [13696:6812](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13696-6812) | registry/healing/ui/chip.tsx | Xong ([bảng](mapping/chip.md)) | Xong (CS-089: dòng Code) | Xong | Stable | selected là pressed; leading=avatar là prop avatar; showCount là count; trang so https://claude.ai/artifact/11cehnJ5jRARc155qsLKJ2 |
| 7 | Suggestion chip | [18366:7898](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18366-7898) | registry/healing/ui/chip.tsx (`SuggestionChip`) | Xong ([bảng](mapping/chip.md)) | Xong (CS-096: dòng Code) | Xong | Stable | Button thường, type gray, white |
| 7 | Chip group | [18142:3093](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18142-3093) | registry/healing/ui/chip.tsx | Xong ([bảng](mapping/chip.md)) | Xong (CS-089: dòng Code) | Xong | Stable | ChipGroup (Base UI Toggle group): layout wrap, scroll; multiple |
| 7 | Dropdown chip | [18124:19586](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18124-19586) | registry/healing/ui/chip.tsx (`DropdownChip`) | Xong ([bảng](mapping/chip.md)) | Xong (CS-096: dòng Code) | Xong | Stable | Trigger Menu; nút xoá 24 px cạnh chip (Figma 16, 20) |

## 2.3 · Navigation

### Trang App navigation ([82:1862](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=82-1862))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Sidebar | [18273:24635](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18273-24635) | registry/healing/ui/sidebar.tsx | Xong ([bảng](mapping/sidebar.md)) | Xong (CS-099: dòng Code; CS-334, CS-335: nhãn mẫu, kiểu flush, bo góc) | Xong | Stable | Đổi tên từ Sidebar navigation (CS-033). Code: simple, sections-dividers, sections-subheadings, slim (collapsible icon), flush, floating, surface (white, gray, gray-lighter), mobile (Drawer 296), collapsible rail; đủ 6 type dựng thành block sidebar-01 đến 06, .Nav featured card là sidebar-card-01 đến 13, .Nav account card là `AccountCard` của sidebar-01; trang so https://claude.ai/artifact/De73qz9rXSJMBRAUkxZgFg |
| 7 | Navigation menu | [18266:7342](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18266-7342) | registry/healing/ui/navigation-menu.tsx | Xong ([bảng](mapping/navigation-menu.md)) | Xong (CS-098: dòng Code) | Xong | Stable | Figma: Header navigation. Phần menu liên kết là NavigationMenu (hàng dưới của type tabs là variant line); cả thanh (logo, tài khoản, menu mobile) là block app-header-01 đến 04; trang so https://claude.ai/artifact/99kyrv3WCt5JesxaCN5qwq |
| 7 | Nav item | [1152:89220](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1152-89220) | registry/healing/ui/sidebar.tsx | Xong ([bảng](mapping/sidebar.md)) | Xong (CS-099: dòng Code) | Xong | Stable | SidebarMenuButton (isActive, size, tooltip khi thu gọn), SidebarMenuBadge, SidebarMenuAction; surface là prop của Sidebar; showDot, chat: Dot trong children |
| 7 | Nav sub item | [18951:4074](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18951-4074) | registry/healing/ui/sidebar.tsx | Xong ([bảng](mapping/sidebar.md)) | Xong (CS-099: dòng Code) | Xong | Stable | SidebarMenuSub, SidebarMenuSubItem, SidebarMenuSubButton |
| 7 | Nav section header | [18951:4054](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18951-4054) | registry/healing/ui/sidebar.tsx | Xong ([bảng](mapping/sidebar.md)) | Xong (CS-099: dòng Code) | Xong | Stable | SidebarGroupLabel (action) |
| 7 | Nav item (vertical) | [14402:182579](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14402-182579) | registry/healing/ui/sidebar.tsx | Xong ([bảng](mapping/sidebar.md)) | Xong (CS-145: dòng Code) | Xong | Stable | `SidebarRailButton` (variant full, icon; isActive, icon, hideLabel) |
| 7 | Nav button | [1165:736](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1165-736) | registry/healing/ui/navigation-menu.tsx | Xong ([bảng](mapping/navigation-menu.md)) | Xong (CS-098: dòng Code) | Xong | Stable | NavigationMenuLink, NavigationMenuTrigger variant app; iconOnly, showDot, showBadge dùng Icon button |
| 7 | Nav item dropdown | [1152:90366](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1152-90366) | registry/healing/ui/sidebar.tsx | Xong ([bảng](mapping/sidebar.md)) | Xong (CS-146: dòng Code) | Xong | Stable | Ghép Collapsible và `SidebarMenuButton` (menu mobile của block app-header-01 đến 04); không có component riêng |

### Trang Tabs ([43:0](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=43-0)) (page đổi tên từ Tab, CS-034)

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 6 | Tabs | [1118:69893](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1118-69893) | registry/healing/ui/tabs.tsx | Xong ([bảng](mapping/tabs.md)) | Xong (CS-119: dòng Code) | Xong | Stable | Đổi tên từ Tab list (CS-031); type, size ở TabsList; mobile là TabsSelect, nút cuộn là scrollButtons; trang so 7nzPJdqsTNxd4dSB8X36zv |
| 6 | Tabs (vertical) | [1397:9880](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1397-9880) | registry/healing/ui/tabs.tsx | Xong ([bảng](mapping/tabs.md)) | Xong (dòng Code có sẵn) | Xong | Stable | orientation="vertical" ở Tabs (FIGMA_FEEDBACK #12); Đổi tên từ Tab list (vertical) (CS-031); CS-119 sửa bề ngang line-filled; trang so WMNMBFUxxh1fhyF49sAbM9 |
| 6 | Tab | [43:2412](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=43-2412) | registry/healing/ui/tabs.tsx | Xong ([bảng](mapping/tabs.md)) | Xong (dòng Code) | Xong | Stable | TabsTrigger; Đổi tên từ Tab item (CS-032); trang so https://claude.ai/artifact/Cx8acWpP3RTJ8hVFVQqnwi |
| 6 | Tab divider | [18257:18433](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18257-18433) | registry/healing/ui/tabs.tsx | Xong ([bảng](mapping/tabs.md)) | Xong (dòng Code) | Xong | Stable | TabsSeparator; trang so https://claude.ai/artifact/X82wTBWL8bs7TAHrkMf451 |

### Trang Breadcrumb ([43:3087](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=43-3087))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 6 | Breadcrumb | [18272:392](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18272-392) | registry/healing/ui/breadcrumb.tsx | Xong ([bảng](mapping/breadcrumb.md)) | Xong (dòng Code) | Xong | Stable | Đổi tên từ Breadcrumbs (CS-031); account-dropdowns là BreadcrumbDropdown; CS-077; FB-76; trang so https://claude.ai/artifact/NU56S4vG7oFAa4FSM88iBy |
| 6 | Breadcrumb item | [18272:898](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18272-898) | registry/healing/ui/breadcrumb.tsx | Xong ([bảng](mapping/breadcrumb.md)) | Xong (dòng Code) | Xong | Stable | Tách thành BreadcrumbItem, BreadcrumbSeparator, BreadcrumbEllipsis, BreadcrumbDropdown; CS-077 |

### Trang Pagination ([225:7288](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=225-7288))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 6 | Pagination | [1115:68622](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1115-68622) | registry/healing/ui/pagination.tsx | Xong ([bảng](mapping/pagination.md)) | Xong (dòng Code) | Xong | Stable | type là cách ghép phần con; card-button-group là PaginationContent variant group; CS-078; trang so https://claude.ai/artifact/TQDazR2wc2PuAc8PMhm5h8 |
| 6 | Pagination compact | [18798:1694](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18798-1694) | registry/healing/ui/pagination.tsx | Xong ([bảng](mapping/pagination.md)) | Xong (dòng Code) | Xong | Stable | Ghép Pagination size 2xs, First, Last, Details kind range; CS-078 |
| 6 | Pagination item | [18798:1320](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18798-1320) | registry/healing/ui/pagination.tsx | Xong ([bảng](mapping/pagination.md)) | Xong (dòng Code) | Xong | Stable | PaginationLink (size, itemStyle, shape ở Pagination); CS-078 |
| 6 | Pagination dot group | [1111:38](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1111-38) | registry/healing/ui/carousel.tsx | Xong ([bảng](mapping/carousel.md)) | Xong (CS-111: dòng Code; CS-339: màu trên nền brand) | Xong | Stable | Là CarouselIndicators (gộp theo bảng mapping) |
| 6 | Pagination dot indicator | [1111:1](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1111-1) | registry/healing/ui/carousel.tsx | Xong ([bảng](mapping/carousel.md)) | Xong (CS-111: dòng Code) | Xong | Stable | Là CarouselIndicators (gộp theo bảng mapping) |

### Trang Steps ([53:1288](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=53-1288)) (page đổi tên từ Progress steps, CS-034)

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Steps | [16828:2473](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16828-2473) | registry/healing/ui/steps.tsx | Xong ([bảng](mapping/steps.md)) | Xong (CS-086: dòng Code) | Xong | Stable | Đổi tên từ Progress steps; layout 5, indicator dot, number, icon; FB-71 màu tiêu đề number-left; trang so https://claude.ai/artifact/6fhHVX4BafxkYQBMNCcGc2 |
| 7 | Step icon | [1138:23](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1138-23) | registry/healing/ui/steps.tsx | Xong ([bảng](mapping/steps.md)) | Xong (CS-143: dòng Code) | Xong | Stable | Đổi tên từ Progress step icon (CS-032); vẽ trong `Step` theo `indicator` của Steps, không có component riêng |
| 7 | Step | [1138:1954](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1138-1954) | registry/healing/ui/steps.tsx | Xong ([bảng](mapping/steps.md)) | Xong (CS-143: dòng Code) | Xong | Stable | Đổi tên từ Progress step (CS-032); `Step` trong steps.tsx (title, description, status) |
| 7 | Step connector | [18285:1552](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18285-1552) | registry/healing/ui/steps.tsx | Xong ([bảng](mapping/steps.md)) | Xong (CS-143: dòng Code) | Xong | Stable | Đổi tên từ Progress step connector (CS-032); Steps tự vẽ giữa các Step, không có component riêng |

### Trang Tree view ([12206:573377](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=12206-573377))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Tree view | [12451:566966](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=12451-566966) | registry/healing/ui/tree-view.tsx | Xong ([bảng](mapping/tree-view.md)) | Xong (CS-106, CS-343: dòng Code) | Xong | Stable | Tự dựng theo APG; .Tree view item là TreeViewItem, .Tree view connector là `guides`, showDragHandle là `onMove`. Trang so https://claude.ai/artifact/JBJio1ZXm15dLishv96qkF |

## 2.4 · Data display

### Trang Avatar ([18:1350](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18-1350))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 6 | Avatar | [14237:8818](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14237-8818) | registry/healing/ui/avatar.tsx | Xong ([bảng](mapping/avatar.md)) | Xong (CS-057: dòng Code) | Xong | Stable | Avatar, AvatarImage, AvatarFallback (placeholder person, company, image), AvatarBadge; trang so 1dn3zhjHBVQCu8bopovmRt |
| 6 | Avatar status bottom | [14237:11625](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14237-11625) | registry/healing/ui/avatar.tsx | Xong ([bảng](mapping/avatar.md)) | Xong (CS-057: dòng Code) | Xong | Stable | Gộp vào AvatarBadge status; company là prop image (logo); trang so https://claude.ai/artifact/UfRvjvJ9Ptuz9AX17M5q9r |
| 6 | Avatar status top | [14237:11641](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14237-11641) | registry/healing/ui/avatar.tsx | Xong ([bảng](mapping/avatar.md)) | Xong (CS-057: dòng Code) | Xong | Stable | Gộp vào AvatarBadge position top + icon; verified là status verified (con dấu); trang so https://claude.ai/artifact/XrQRbivYkAE4su65F8f4d2 |
| 6 | Avatar empty icon | [14350:66486](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14350-66486) | registry/healing/ui/avatar.tsx | Xong ([bảng](mapping/avatar.md)) | Xong (CS-057: dòng Code) | Xong | Stable | AvatarFallback không có chữ, đủ ba type qua placeholder; trang so https://claude.ai/artifact/XWnR2AKc8Qv2RDawiin6fQ |
| 6 | Avatar label group | [82:2793](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=82-2793) | src/app/(site)/docs/components/avatar/page.tsx (mục Avatar kèm tên, Blocks) | Xong ([bảng](mapping/avatar.md)) | Xong (CS-130: dòng Code) | Xong | Stable | Blocks: Avatar + hai dòng chữ, 3 cỡ; test đo cao 36, 40, 48 |
| 6 | Avatar profile photo | [1217:108477](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1217-108477) | registry/healing/ui/avatar.tsx | Xong ([bảng](mapping/avatar.md)) | Xong (CS-057: dòng Code) | Xong | Stable | Avatar size 4xl, 5xl, 6xl kèm `ring`; set kiểu cũ khác Avatar (FB-83 chờ Linh) |
| 6 | Avatar status icon | [11008:45024](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=11008-45024) | registry/healing/ui/avatar.tsx | Xong ([bảng](mapping/avatar.md)) | Xong (CS-057: dòng Code) | Xong | Stable | Gộp vào AvatarBadge; set kiểu cũ khác status bottom (FB-83 chờ Linh) |
| 6 | Avatar group | [18277:57803](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18277-57803) | registry/healing/ui/avatar-group.tsx | Xong ([bảng](mapping/avatar-group.md)) | Xong (CS-079: dòng Code, Từ khoá) | Xong | Stable | AvatarGroup variant default; size theo cỡ Avatar (FB-69); showAddMoreButton là AvatarGroupAdd; trang so https://claude.ai/artifact/MBK7fXeUSz9pAGeS5sZVU9 |
| 6 | Compact avatar group | [14237:11729](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14237-11729) | registry/healing/ui/avatar-group.tsx | Xong ([bảng](mapping/avatar-group.md)) | Xong (CS-079: dòng Code) | Xong | Stable | AvatarGroup variant compact, stroke; value là AvatarGroupCount |

### Trang Badge ([12:539](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=12-539))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 1 | Badge | [1046:3819](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1046-3819) | registry/healing/ui/badge.tsx | Xong ([bảng](mapping/badge.md)) | Xong (CS-020) | Xong | Stable | Không có prop `icon` (truyền nội dung nào hiện nội dung đó); mặc định size md (Figma sm); padding theo Figma kể cả ô lệch quy luật (FB-25) |
| 1 | Badge group | [1046:8088](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1046-8088) | registry/healing/ui/badge-group.tsx | Xong ([bảng](mapping/badge-group.md)) | Xong (CS-021 đến CS-024: FB-26, FB-28, FB-29, FB-31) | Xong | Stable | `href` ra `<a>`, không có ra `<button>`, `render` cho Next Link |
| 1 | Badge duo | [13866:11440](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13866-11440) | registry/healing/ui/badge-duo.tsx | Xong ([bảng](mapping/badge-duo.md)) | FB-34, FB-35 xong (CS-026) | Xong | Stable | Một cỡ; nhãn viết hoa, giá trị mono; viền bằng outline trong |
| 1 | Dot | [17189:48207](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17189-48207) | registry/healing/ui/dot.tsx | Xong ([phương án A](mapping/dot.md)) | Xong (CS-022: dòng Code ở 2 description) | Xong | Stable | Một `Dot` cho cả Dot công khai và `.Dot` base 1046:12310: `size`, `color`, `variant` (= style), `ring` (= showRing). Quầng highlighted theo màu chấm |
| 1 | Count badge | [18532:4469](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18532-4469) | registry/healing/ui/count-badge.tsx | Xong ([bảng](mapping/count-badge.md)) | Không cần | Xong | Stable | `showRing` thành `ring` (như Dot); `max` tự đổi số trên 99 thành 99+ |
| 1 | Status badge | [18532:4451](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18532-4451) | registry/healing/ui/status-badge.tsx | Xong ([bảng](mapping/status-badge.md)) | FB-32 xong (CS-025), FB-33 đóng | Xong | Stable | `children` thay chữ (dịch); Figma đổi chữ bằng ghi đè lớp chữ (FB-33) |

### Trang Table ([214:0](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=214-0))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 6 | Table | [1227:110587](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1227-110587) | registry/healing/ui/table.tsx; registry/healing/blocks/data-table-01 đến 04 (block) | Xong ([bảng](mapping/table.md)) | Xong (CS-087, CS-342: dòng Code) | Xong | Stable | Table, TableHeader, TableBody, TableFooter, TableRow (selected), TableCaption; size, rowStyle, framed; example team-members, sales, companies, files là block data-table-01 đến 04, có tìm, lọc, chọn, phân trang thật; trang so https://claude.ai/artifact/BNPDdHqtLVUG3Xyj5xBFvj |
| 6 | Table cell | [1222:107305](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1222-107305) | registry/healing/ui/table.tsx (TableCell) | Xong ([bảng](mapping/table.md)) | Xong (CS-087: dòng Code) | Xong | Stable | 25 type là nội dung đặt trong TableCell; trang so https://claude.ai/artifact/BNPDdHqtLVUG3Xyj5xBFvj |
| 6 | Table header cell | [1221:107933](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1221-107933) | registry/healing/ui/table.tsx (TableHead) | Xong ([bảng](mapping/table.md)) | Xong (CS-087: dòng Code) | Xong | Stable | TableHead sort, onSort, icon; cột số text-right; trang so https://claude.ai/artifact/4wasfMUKpHNoVttrLk3PoQ |
| 6 | Table cell editor | [13806:22078](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13806-22078) | registry/healing/ui/table-cell-editor.tsx; registry/healing/blocks/data-table-05 (block) | Xong ([bảng](mapping/table-cell-editor.md)) | Xong (CS-340: dòng Code, viền 2 px, gắn lại màu) | Xong | Stable | Checkbox chọn hàng ở cột riêng (tiêu đề có "Chọn tất cả"); rê chuột tô cả hàng; thêm ô báo lỗi, chữ mờ khi trống, ô chỉ xem |
| 6 | Table cell lead action | [9400:570197](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=9400-570197) | registry/healing/ui/table.tsx (Checkbox, RadioGroupItem, Switch trong TableCell) | Xong ([bảng](mapping/table.md)) | Xong (CS-129: dòng Code) | Xong | Stable | Control đầu dòng: Table đặt Checkbox, Radio md 20; Switch sm; test đo cỡ; ví dụ #lead-action |

### Trang List ([15662:30](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15662-30))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | List | [15672:121](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15672-121) | registry/healing/ui/list.tsx | Xong ([bảng](mapping/list.md)) | Xong (CS-071) | Xong | Stable | Figma không có set List: khung là ul, dòng là set List item; trang so https://claude.ai/artifact/DZf8jGkDcgvtz7z4L5k5pt |
| 7 | List item | [15672:121](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15672-121) | registry/healing/ui/list.tsx | Xong ([bảng](mapping/list.md)) | Xong (CS-071) | Xong | Stable | Phần con ListItem; showValue là ListItemValue |
| 7 | Content label | [17187:320](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17187-320) | registry/healing/ui/content-label.tsx | Xong ([bảng](mapping/content-label.md)) | Xong (CS-142: dòng Code) | Xong | Stable | `ContentLabel` (size, container, leading, title, subtext, badge, description, trailing, onRemove) |
| 7 | Description list | [17013:295](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17013-295) | registry/healing/ui/description-list.tsx | Xong ([bảng](mapping/description-list.md)) | Xong (CS-080: dòng Code) | Xong | Stable | showDivider thành divider của danh sách; action là IconButton xs; trang so https://claude.ai/artifact/SXyHrAnjidn6dMainewPJF |
| 7 | Description list item | [17013:204](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17013-204) | registry/healing/ui/description-list.tsx | Xong ([bảng](mapping/description-list.md)) | Xong (CS-080: dòng Code) | Xong | Stable | DescriptionListItem (label, emphasis, action) |

### Trang Chart ([1050:146949](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1050-146949))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Chart | [1050:146949](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1050-146949) | registry/healing/ui/chart.tsx, registry/healing/ui/chart-base.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: từng set trỏ trang riêng) | Xong | Stable | Cả trang; khung chung ChartContainer, ChartTooltip, ChartLegend; trang docs là trang tổng quan của cụm Charts |
| 7 | Chart card | [17062:3959](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17062-3959) | registry/healing/ui/chart-card.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | showMenu, showAction gộp thành action |
| 7 | Area chart | [17050:7392](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17050-7392) | registry/healing/ui/area-chart.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | breakpoint là bề rộng khung (480), không phải màn hình |
| 7 | Bar chart | [17050:9018](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17050-9018) | registry/healing/ui/bar-chart.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | Nhãn số khi cột đứng cạnh nhau chỉ ghi cột cao nhất mỗi nhóm |
| 7 | Combo chart | [17050:9987](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17050-9987) | registry/healing/ui/combo-chart.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | lines chọn chuỗi vẽ đường |
| 7 | Line chart | [17050:7631](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17050-7631) | registry/healing/ui/line-chart.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | Nhãn đường mục tiêu ở đầu trục để không đè điểm mới nhất |
| 7 | Donut chart | [1084:114](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1084-114) | registry/healing/ui/donut-chart.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | Tỉ lệ tính từ value |
| 7 | Spark chart | [17053:2788](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17053-2788) | registry/healing/ui/spark-chart.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | SVG thuần, không cần Recharts |
| 7 | Scatter chart | [17064:3378](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17064-3378) | registry/healing/ui/scatter-chart.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | showAxisLabels mặc định bật (Figma tắt); bubble là có size |
| 7 | Heatmap | [17065:3162](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17065-3162) | registry/healing/ui/heatmap.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | Một set thành hai component: Heatmap (matrix), CalendarHeatmap (calendar) |
| 7 | Funnel chart | [17065:3240](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17065-3240) | registry/healing/ui/funnel-chart.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | Khung hẹp tự đổi sang horizontal |
| 7 | Waterfall chart | [17070:3062](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17070-3062) | registry/healing/ui/waterfall-chart.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | Tự cộng dồn từ value; thêm showConnectors, isIncreasePositive |
| 7 | Treemap | [17072:2906](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17072-2906) | registry/healing/ui/treemap.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | Diện tích tính theo giá trị; một cấp |
| 7 | Histogram | [17070:3379](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17070-3379) | registry/healing/ui/histogram.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | Tự chia khoảng từ dãy số; không có legend vì một chuỗi |
| 7 | Box plot | [17070:3706](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17070-3706) | registry/healing/ui/box-plot.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | Tự tính tứ phân vị; dưới 5 mẫu hiện điểm thật |
| 7 | Meter | [17072:2931](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17072-2931) | registry/healing/ui/meter.tsx | Xong ([bảng](mapping/meter.md)) | Xong (CS-100: dòng Code) | Xong | Stable | Base UI Meter + cung SVG; zones là prop; thanh ngang là shape bar (hình của Progress 1085:57382); trang so https://claude.ai/artifact/5QhwDw8TZ8oPHYEvQ5NZ74 |
| 7 | Candlestick chart | [17073:3229](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17073-3229) | registry/healing/ui/candlestick-chart.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | upColor, downColor đổi màu theo thị trường; showVolume thêm hàng khối lượng (Figma chưa vẽ) |
| 7 | Sankey chart | [17074:2873](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17074-2873) | registry/healing/ui/sankey-chart.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | Số cột, vị trí nút tính từ links |
| 7 | Map chart | [17076:2905](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17076-2905) | registry/healing/ui/world-map-chart.tsx, registry/healing/ui/vietnam-map-chart.tsx, registry/healing/ui/vietnam-province-map-chart.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-343: thêm region=vietnam-province, đường viền mới, dòng Code) | Xong | Stable | Một set thành ba component; thế giới xoay 11 độ, bỏ Nam Cực; ranh giới Việt Nam từ COD-AB (CC BY 3.0 IGO, phải ghi nguồn) |
| 7 | Activity gauge | [1078:155](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1078-155) | registry/healing/ui/activity-gauge.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | Thêm max cho từng vòng, nhãn giữa |
| 7 | Radar chart | [1084:7362](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1084-7362) | registry/healing/ui/radar-chart.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | Tên tiêu chí xuống dòng khi khung hẹp |
| 7 | Chart marker | [8100:193259](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=8100-193259) | registry/healing/ui/chart.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | tooltip, cursor, activeDot |
| 7 | Legend item | [17045:2553](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17045-2553) | registry/healing/ui/chart-base.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | Một phần tử của ChartLegendList |
| 7 | Chart legend | [17046:2652](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17046-2652) | registry/healing/ui/chart-base.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | `ChartLegendList`; showSlider là `scrollButtons` (biểu đồ có trục: `scrollLegend`); thêm swatch dashed |

### Trang Bar list ([17055:98](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17055-98))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Bar list | [17056:315](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17056-315) | registry/healing/ui/bar-list.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | Độ dài thanh tính từ value; hàng nhỏ nhất vẫn thấy thanh |
| 7 | Bar list row | [17056:448](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17056-448) | registry/healing/ui/bar-list.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | Một phần tử của data |

### Trang Tracker ([17055:99](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17055-99))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Tracker | [17056:893](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17056-893) | registry/healing/ui/tracker.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | Khung hẹp bớt số ô (30, 60, 90) thay vì làm ô quá mảnh |

### Trang Metric ([185:279](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=185-279))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Metric card | [19005:4107](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19005-4107) | registry/healing/blocks/metric-card-01 đến 09 (block) | Có | Xong (CS-334: dòng Code) | Có | Aligned | type kpi, sparkline, spark-bars, goal, comparison, category, hero, tile là metric-card-01 đến 08; state=loading là metric-card-09 (đủ tám kiểu); ghép Card, Metric với Spark chart, Progress, Category bar |
| 7 | Metric | [19005:2682](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19005-2682) | registry/healing/ui/metric.tsx | Xong ([bảng](mapping/metric.md)) | Xong (CS-104: dòng Code) | Xong | Stable | `Metric` (size, iconPlacement, surface; phần phụ là prop). Figma CS-104; trang so https://claude.ai/artifact/AeDPKKvsV6D3rti6pngrAe |
| 7 | Metric item | [1560:266217](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1560-266217) | Không (thay bằng Metric card) | Không | Có | Không | Aligned | Mẫu cũ cùng vai trò với Metric card (thẻ số liệu có menu, xu hướng): không dựng riêng; dùng Metric hoặc metric-card-01 |
| 7 | Metric trend | [1563:260319](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1563-260319) | registry/healing/ui/metric.tsx | Xong ([bảng](mapping/metric.md)) | Xong (CS-104: dòng Code) | Xong | Stable | `MetricTrend` (type, trend, direction, comparison, surface). Figma CS-104, CS-347 (direction); trang so https://claude.ai/artifact/QiE7uRV9SC7D6uQ3cBFKNf |

### Trang Activity feed ([253:14231](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=253-14231))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Activity feed | [1254:128631](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1254-128631) | registry/healing/blocks/activity-feed-01 đến 03 (block) | Có | Xong (CS-334: dòng Code) | Có | Aligned | separator line, connector, none là activity-feed-01, 02, 03 (02 nhóm theo ngày, 03 cỡ sm trong thẻ); danh sách ol, nhóm ngày là h3, giờ là thẻ time; tệp là Attachment bấm mở được |
| 7 | Timeline | [17018:2422](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17018-2422) | registry/healing/ui/timeline.tsx | Xong ([bảng](mapping/timeline.md)) | Xong (CS-105: dòng Code) | Xong | Stable | `Timeline` (orientation, size). Figma CS-105; trang so https://claude.ai/artifact/W6p4Xg78HUjbgZT2AorXnL |
| 7 | Timeline item | [17018:2257](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17018-2257) | registry/healing/ui/timeline.tsx | Xong ([bảng](mapping/timeline.md)) | Xong (CS-105: dòng Code) | Xong | Stable | `TimelineItem` (status, marker, badge, start, duration); `TimelineMarker` cho .Timeline marker. Figma CS-105; trang so https://claude.ai/artifact/W6p4Xg78HUjbgZT2AorXnL |

### Trang Message ([1251:12271](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1251-12271))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Message | [1242:996](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1242-996) | registry/healing/ui/message.tsx | Xong ([bảng](mapping/message.md)) | Xong (CS-134, CS-135: dòng Code) | Xong | Stable | `Message` (sent, status, type 9 như Figma, typing), `MessageReply`, `MessageActions`, `MessageFile`, `MessageAudio`, `MessageImage`, `MessageVideo`, `MessageLinkCard`, `MessageLinkPreview`, `MessageLink`; trang so https://claude.ai/artifact/KVYt2Nfc6nf15pkHtisJpv và https://claude.ai/artifact/D82qqgyshta6YNP1ubZuaH |
| 7 | Message group | [18390:4214](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18390-4214) | registry/healing/ui/bubble.tsx | Xong ([bảng](mapping/bubble.md)) | Xong (CS-133) | Xong | Stable | Là `BubbleGroup` (name, avatar, status); không tách file vì cùng vai trò; trang so https://claude.ai/artifact/12aQsJGbbe7YWR7q58hjpK |
| 7 | Bubble | [18388:4346](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18388-4346) | registry/healing/ui/bubble.tsx | Xong ([bảng](mapping/bubble.md)) | Xong (CS-131: dòng Code, Từ khoá) | Xong | Stable | `Bubble` (type, sent, position), `BubbleGroup`, `BubbleReactions`. Đổi tên từ Message bubble (CS-033); Figma CS-131; trang so https://claude.ai/artifact/W6GDLi5ycAswBoWb3jHk3Y |
| 7 | Message call | [18388:4079](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18388-4079) | registry/healing/blocks/chat-01 (block) | Có | Xong (CS-337: dòng Code) | Có | Aligned | Phần con `message-call.tsx` của chat-01: gọi tới, gọi đi, nhỡ, có nút gọi lại. Cuộc gọi đang diễn ra là thanh trên đầu hội thoại, có nút vào, rời |
| 7 | Message media grid | [18388:4099](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18388-4099) | registry/healing/blocks/chat-01 (block) | Có | Xong (CS-337: dòng Code; CS-339: lớp +N) | Có | Aligned | Phần con `message-media-grid.tsx` của chat-01: 1 đến 4 ô như Figma, từ ảnh thứ năm gộp vào ô "+N"; bấm một ô mở trình xem ở đúng ảnh đó (Dialog, Carousel) |
| 7 | Reaction button | [1244:298](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1244-298) | registry/healing/ui/bubble.tsx | Xong ([bảng](mapping/bubble.md)) | Xong (CS-131) | Xong | Stable | Là `BubbleReaction` (selected, count); không tách file riêng vì chỉ dùng trong Bubble; trang so https://claude.ai/artifact/W6GDLi5ycAswBoWb3jHk3Y |
| 7 | Reaction picker | [18387:3930](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18387-3930) | registry/healing/ui/bubble.tsx | Xong ([bảng](mapping/bubble.md)) | Xong (CS-132) | Xong | Stable | Là `BubbleReactionPicker`, `BubbleReactionPickerItem` (Base UI Toolbar); không tách file riêng; trang so https://claude.ai/artifact/1PjZMJzW3S9GFVKrxUcQZ6 |
| 7 | Conversation item | [18390:4738](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18390-4738) | registry/healing/blocks/chat-01 (block) | Có | Xong (CS-337: dòng Code) | Có | Aligned | Phần con `conversation-item.tsx` của chat-01: đang mở, chưa đọc, dòng xem trước là chữ hoặc cuộc gọi (đang diễn ra, đã gọi, nhỡ); cả dòng là một liên kết, tên đọc gộp đủ ý |
| 7 | Assistant message | [18368:1931](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18368-1931) | registry/healing/ui/assistant-message.tsx | Xong ([bảng](mapping/assistant-message.md)) | Xong (CS-151: dòng Code) | Xong | Stable | `AssistantMessage` (from, status), Actions, Branch, Conversation |
| 7 | Assistant welcome | [18369:1971](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18369-1971) | registry/healing/blocks/assistant-01, assistant-02 (block) | Có | Xong (CS-337: dòng Code) | Có | Aligned | align center là assistant-01 (cả trang), align left là assistant-02 (bảng cạnh trang, dưới 1024 px là ngăn kéo). Ô nhập luôn ở đáy bảng nên không nhảy chỗ khi bắt đầu hội thoại |
| 7 | Prompt input | [17011:1433](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17011-1433) | registry/healing/ui/prompt-input.tsx | Xong ([bảng](mapping/prompt-input.md)) | Xong (CS-150: dòng Code) | Xong | Stable | `PromptInput` và phần con; tệp đính kèm là Attachments đặt trước ô nhập |
| 7 | Attachment | không có (tên code của Prompt attachment) | registry/healing/ui/attachment.tsx | Xong ([bảng](mapping/attachment.md)) | Không cần (set Figma ở dòng dưới) | Xong | Stable | Attachments, Attachment |
| 7 | Prompt attachment | [18365:906](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18365-906) | registry/healing/ui/attachment.tsx | Xong ([bảng](mapping/attachment.md)) | Xong (CS-163: dòng Code; CS-349: status) | Xong | Stable | Attachment, Attachments; ví dụ trong Prompt input |
| 7 | Message action | [9206:602532](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=9206-602532) | registry/healing/blocks/chat-01 đến 03 (block) | Có | Xong (CS-337: dòng Code) | Có | Aligned | Là ô soạn tin: textarea-input là `message-composer.tsx` của chat-01, advanced là `ticket-reply.tsx` của chat-03, minimal (một dòng) là ô nhập của chat-02 |

### Trang Code block ([1221:106300](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1221-106300)) (page đổi tên từ Code snippet, CS-034)

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Code block | [1234:243](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1234-243) | registry/healing/ui/code-block.tsx | Xong ([bảng](mapping/code-block.md)) | Xong (CS-085: dòng Code; CS-349: hai type có title) | Xong | Stable | Đổi tên từ Code snippet; CodeBlock (horizontal, vertical), CodeBlockTabs; tô cú pháp nhẹ không thư viện; trang so https://claude.ai/artifact/RJ1hH5Dqth71FgmqrW16Qk |
| 7 | .Code block line | [20936:104](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=20936-104) | registry/healing/ui/code-block.tsx | Xong ([bảng](mapping/code-block.md)) | Xong (CS-349: set mới) | Xong | Stable | Không tách component: `addedLines`, `removedLines`, `highlightedLines` của CodeBlock |

### Trang Filter ([12206:572286](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=12206-572286))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Filter bar | [12232:376165](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=12232-376165) | registry/healing/blocks/filter-bar-01 đến 08 (block) | Có | Xong (CS-334: dòng Code) | Có | Aligned | simple, dropdowns, advanced-inactive-filter, advanced-active-filters, dropdowns-and-date-picker, date-filters, tabs-and-search, tabs-and-date-picker là filter-bar-01 đến 08, cùng một bảng đơn hàng mẫu lọc thật; điện thoại giữ ô chọn ngày cạnh số kết quả (Figma bỏ ở simple và tabs-and-date-picker, FB-150) |
| 7 | Filter dropdown menu | [12232:366410](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=12232-366410) | registry/healing/blocks/filter-bar-01/components/filter-menu.tsx (block) | Có | Xong (CS-334: dòng Code) | Có | Aligned | menu điều kiện của filter-bar-01, 06; sửa trên bản nháp, Apply mới ghi |
| 7 | Filter chip | [13788:9426](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13788-9426) | registry/healing/ui/chip.tsx (`DropdownChip`) | Xong ([bảng](mapping/chip.md)) | Xong (CS-096: dòng Code) | Xong | Stable | Trùng Dropdown chip |
| 7 | Filter drawer | [12232:375462](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=12232-375462) | registry/healing/blocks/filter-bar-01/components/filter-drawer.tsx (block) | Có | Xong (CS-334: dòng Code) | Có | Aligned | ngăn điều kiện của filter-bar-05, 07, 08 và mọi thanh lọc trên điện thoại; bo, đầu ngăn theo Drawer |
| 7 | Filter switch | [13788:9527](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13788-9527) | Không | Không | Có | Không | Aligned | Set đã ngừng dùng ở Figma (Deprecated): dùng Segmented control hoặc Tabs |

### Trang Kbd ([16465:4172](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16465-4172))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 6 | Kbd | [16465:4201](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16465-4201) | registry/healing/ui/kbd.tsx | Xong ([bảng](mapping/kbd.md)) | Xong (CS-050: dòng Code) | Xong | Stable | Thêm KbdGroup (tổ hợp phím), prop mod (⌘ hoặc Ctrl theo máy). Kiểu trong Tooltip: chip của TooltipContent shortcut (viền cùng màu chữ) |

## 2.5 · Feedback

### Trang Alert ([176:4256](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=176-4256))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 6 | Alert | [1130:81134](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1130-81134) | registry/healing/ui/alert.tsx | Xong ([bảng](mapping/alert.md)) | Xong (dòng Code có sẵn) | Xong | Stable | style là prop variant; breakpoint tự đổi dưới 768; trang so MLKVDZRy6j3azHCUqN8snX |
| 6 | System banner | [13776:57442](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13776-57442) | registry/healing/ui/alert.tsx (`layout="banner"`) | Xong ([bảng](mapping/alert.md)) | Xong (CS-095: dòng Code) | Xong | Stable | Gộp vào Alert; showDescription, showIcon, showActions là phần con có hoặc không; trang so https://claude.ai/artifact/4PfTWstN3gj6CpzkK6cRph |

### Trang Promo banner ([1624:424681](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1624-424681))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Promo banner | [1130:89371](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1130-89371) | registry/healing/blocks/promo-banner-01 đến 04 (block) | Có | Xong (CS-334: dòng Code) | Có | Aligned | type text-field, action, slim, countdown là promo-banner-01 đến 04; theme và layout là prop của PromoBanner; nút đóng nằm cuối thứ tự focus; đếm ngược chỉ đọc các mốc lớn |

### Trang Toast ([13765:1600](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13765-1600))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 4 | Toast | [13766:2045](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13766-2045) | registry/healing/ui/toast.tsx | Xong ([bảng](mapping/toast.md)) | Xong (CS-072; CS-349: ví dụ việc đang chạy) | Xong | Stable | style là variant trong code; sonner lo hàng đợi; trang so https://claude.ai/artifact/JdP8YQNJ3swqWjREFCxj32 |
| 4 | Notification | [1135:618](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1135-618) | registry/healing/ui/toast.tsx (NotificationView, toast.notification) | Xong ([bảng](mapping/toast.md)) | Xong (CS-128: dòng Code) | Xong | Stable | Gộp vào Toast; 8 type desktop khớp, mobile cùng bố cục; type image đổi bố cục theo bề rộng thẻ (24/12/2026); trang so https://claude.ai/artifact/HA6aJ3zmYdxThDfm3zDbAE |

### Trang Progress ([1154:89940](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1154-89940))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 6 | Progress | [1085:57382](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1085-57382) | registry/healing/ui/progress.tsx | Xong ([bảng](mapping/progress.md)) | Xong (CS-066: dòng Code) | Xong | Stable | Đổi tên từ Progress bar (CS-031) ; shape bar, label của Figma là labelPosition; trang so MpL14YbPYsrjAsGE8Te5aq |
| 6 | Progress (circle) | [1084:2717](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1084-2717) | registry/healing/ui/progress.tsx | Xong ([bảng](mapping/progress.md)) | Xong (CS-066: dòng Code; CS-118 cung nửa vòng) | Xong | Stable | Đổi tên từ Progress circle (CS-031) ; shape circle, half-circle; trang so DJDP5vkQoQYcTS9UmDbGnZ |
| 7 | Category bar | [17055:85](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17055-85) | registry/healing/ui/category-bar.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | Số ở ranh giới tự ẩn khi sát nhau |
| 7 | Bullet chart | [17066:92](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17066-92) | registry/healing/ui/bullet-chart.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | role meter; vùng, mục tiêu tính từ dữ liệu |
| 7 | Delta bar | [17066:125](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17066-125) | registry/healing/ui/delta-bar.tsx | Xong ([bảng](mapping/chart.md)) | Xong (CS-333: dòng Code) | Xong | Stable | trend, percent tính từ value và max |

### Trang Spinner ([1172:32](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1172-32)) (page đổi tên từ Loading indicator, CS-034)

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 6 | Spinner | [1192:610](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1192-610) | registry/healing/ui/spinner.tsx | Xong ([bảng](mapping/spinner.md)) | Xong (CS-044: rãnh line-spinner đã ẩn sẵn; CS-045: link Code) | Xong | Stable | Đổi tên từ Loading indicator (CS-031); thêm size `inline` (1em, theo màu chữ) cho Button; giảm chuyển động thì quay chậm 3 s; trang so U2Gs4QkT5ng5hvMaZQAS5J |

### Trang Skeleton ([15662:32](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15662-32))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 6 | Skeleton | [15674:50](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15674-50) | registry/healing/ui/skeleton.tsx | Có | Có | Có | Stable | docs/mapping/skeleton.md; trang so Vv4aSYHkka23Sd6S4QqCyj |
| 6 | Skeleton text | [18851:201](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18851-201) | registry/healing/ui/skeleton.tsx | Có | Có | Có | Stable | Phần con SkeletonText; trang so EDmHouhsLqu6U3VLkcE6HZ |
| 6 | Skeleton pattern | [15674:74](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15674-74) | src/app/(site)/docs/components/skeleton/page.tsx (mục Mẫu ghép sẵn, Blocks) | Xong ([bảng](mapping/skeleton.md)) | Xong (CS-127: dòng Code) | Xong | Stable | Blocks: ghép Skeleton, SkeletonText; test đo đủ 5 type đúng cỡ Figma (320×254, 320×200, 400×62, 720×72, 640×49) |

### Trang Empty state ([1172:31](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1172-31))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 6 | Empty state | [1182:317](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1182-317) | registry/healing/ui/empty-state.tsx | Xong ([bảng](mapping/empty-state.md)) | Xong (dòng Code) | Xong | Stable | icon là nội dung EmptyStateMedia; pattern là EmptyStatePattern (24/12/2026), tranh minh hoạ là Asset; CS-076; trang so GGUP6tjDz1eFammKwZG8gV |
| Không | Illustration | [1182:1085](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1182-1085) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Spot illustration | [13685:6920](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13685-6920) | Không | Chưa | Chưa | Chưa | Planned |  |

## 2.6 · Overlays

### Trang Dialog ([172:4293](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=172-4293)) (page đổi tên từ Modal, CS-034)

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 4 | Dialog | [15547:11590](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15547-11590) | registry/healing/ui/dialog.tsx | Xong ([bảng](mapping/dialog.md)) | Xong (dòng Code) | Xong | Stable | Đổi tên từ Modal (CS-031); trang so CNcpuDM3m1fQaznQdQ8FAt |
| 4 | Base dialog | [18924:12587](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18924-12587) | registry/healing/ui/dialog.tsx | Xong ([bảng](mapping/dialog.md)) | Xong (dòng Code) | Xong | Stable | Đổi tên từ Base modal (CS-032) |
| 4 | Dialog header | [13966:13708](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13966-13708) | registry/healing/ui/dialog.tsx | Xong ([bảng](mapping/dialog.md)) | Xong (dòng Code) | Xong | Stable | Đổi tên từ Modal header (CS-032) |
| 4 | Dialog footer | [13966:13772](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13966-13772) | registry/healing/ui/dialog.tsx | Xong ([bảng](mapping/dialog.md)) | Xong (dòng Code) | Xong | Stable | Đổi tên từ Modal footer (CS-032) |
| 4 | Alert dialog | [13966:13808](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13966-13808) | registry/healing/ui/alert-dialog.tsx | Xong ([bảng](mapping/alert-dialog.md)) | Xong (dòng Code) | Xong | Stable | Đổi tên từ Status modal (CS-031); type ở AlertDialogHeader, alignment ở AlertDialogContent; trang so H9nctRDbJa2Pn3WAV25c42 |

### Trang Drawer ([13951:2120](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13951-2120))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 4 | Drawer | [17022:6965](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17022-6965) | registry/healing/ui/drawer.tsx | Xong ([bảng](mapping/drawer.md)) | Xong (CS-073) | Xong | Stable | Base UI Drawer; type inline là DrawerPanel; trang so https://claude.ai/artifact/YbYtoueJox37qBQMthGGyF |
| 4 | Drawer header | [13951:5846](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13951-5846) | registry/healing/ui/drawer.tsx | Xong ([bảng](mapping/drawer.md)) | Xong (CS-073) | Xong | Stable | Phần con DrawerHeader; showBack onBack, showNumber DrawerTitle badge, showButton actions, left-icon icon |
| 4 | Drawer footer | [13951:5884](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13951-5884) | registry/healing/ui/drawer.tsx | Xong ([bảng](mapping/drawer.md)) | Xong (CS-073) | Xong | Stable | Phần con DrawerFooter; layout stretch, end; checkbox, toggle, stepper, link-button, information là DrawerFooterLeading |

### Trang Menu ([18:0](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18-0)) (page đổi tên từ Dropdown menu, CS-034)

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 4 | Menu | [18279:2654](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18279-2654) | registry/healing/ui/menu.tsx | Xong ([bảng](mapping/menu.md)) | Xong (CS-055: dòng Code; chờ FB-63) | Xong | Stable | Đổi tên từ Dropdown menu (CS-031); type là nút mở qua MenuTrigger render; size sm, md ở Menu; tone danger; check, chấm cuối dòng |
| 4 | Menubar | [17018:4362](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17018-4362) | registry/healing/ui/menubar.tsx | Xong ([bảng](mapping/menubar.md)) | Xong (CS-102: dòng Code) | Xong | Stable | Base UI Menubar; menu dùng chung Menu; trang so https://claude.ai/artifact/2QCLXwxN9trNGThFmTMEFw |
| 4 | Menubar item | [17018:4339](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17018-4339) | registry/healing/ui/menubar.tsx | Xong ([bảng](mapping/menubar.md)) | Xong (CS-102: dòng Code) | Xong | Stable | MenubarTrigger |
| 4 | Menu slot | [15475:18127](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15475-18127) | registry/healing/ui/menu.tsx (MenuContent, MENU_CONTENT_CLASS) | Xong ([bảng](mapping/menu.md)) | Xong (CS-125: dòng Code) | Xong | Stable | Bề mặt menu = khung MenuContent (bo xl, viền, shadow-lg, rộng 216 tới 320, cao tối đa 320); đã so cùng Menu; showSearch dùng Combobox |
| 4 | Context menu | [11547:540792](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=11547-540792) | registry/healing/ui/context-menu.tsx | Xong ([bảng](mapping/context-menu.md)) | Xong (CS-056: dòng Code) | Xong | Stable | Phần con là bí danh của Menu; size sm, md; mở tại con trỏ; Mobile context menu là set riêng (giai đoạn 8); trang so P8bQi5dUcqFN5CwxzEB82w |
| 4 | Menu item | [11546:537565](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=11546-537565) | registry/healing/ui/menu.tsx | Xong ([bảng](mapping/menu.md)) | Xong (CS-055: dòng Code) | Xong | Stable | Đổi tên từ Dropdown menu item (CS-032); là MenuItem, MenuCheckboxItem, MenuRadioItem, MenuSubTrigger; divider=true là MenuSeparator |
| 4 | Menu header | [3281:382878](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3281-382878) | registry/healing/ui/menu.tsx (MenuHeader, MenuLabel) | Xong ([bảng](mapping/menu.md)) | Xong (CS-124: dòng Code) | Xong | Stable | Đổi tên từ Dropdown menu header (CS-032); header, avatar-group là MenuHeader, subheading là MenuLabel, search dùng Combobox; trang so https://claude.ai/artifact/AzVcCjuy65tQBdi6ZVbEJY |
| 4 | Dropdown account list item | [12471:593498](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=12471-593498) | registry/healing/ui/menu.tsx (MenuAccountItem) | Xong ([bảng](mapping/menu.md)) | Xong (CS-126: dòng Code) | Xong | Stable | Dòng chọn tài khoản trong MenuRadioGroup; trang so https://claude.ai/artifact/RCwXhWKnLQ19QEApsUeBmV |

### Trang Popover ([15662:35](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15662-35))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 4 | Popover | [15676:183](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15676-183) | registry/healing/ui/popover.tsx | Xong ([bảng](mapping/popover.md)) | Xong (CS-054: dòng Code) | Xong | Stable | Header là hàng tiêu đề và nút X; thêm PopoverClose, PopoverFooter; arrow là boolean, cạnh theo side; tự lật cạnh |
| 4 | Tour | [17018:4968](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17018-4968) | registry/healing/ui/tour.tsx | Xong ([bảng](mapping/tour.md)) | Xong (CS-110: dòng Code) | Xong | Stable | Đổi tên từ Coachmark (CS-031); code 17/12/2026, chưa có lớp phủ spotlight; trang so https://claude.ai/artifact/CJk5royn144FivfzPQ75C8 |

### Trang Tooltip ([1052:485](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1052-485))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 4 | Tooltip | [1052:489](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1052-489) | registry/healing/ui/tooltip.tsx | Xong ([bảng](mapping/tooltip.md)) | Xong (CS-054: dòng Code) | Xong | Stable | style thành variant; arrow 9 giá trị thành arrow (boolean) + side + align; mũi tên góc chỉ giữa trigger; supportingText, showShortcut thành description, shortcut |
| 4 | Help icon | [1054:13](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1054-13) | registry/healing/ui/button-utility.tsx + popover.tsx | Xong ([bảng](mapping/tooltip.md)) | Xong (CS-097: dòng Code) | Xong | Stable | Không có file riêng: ButtonUtility 4xs + Popover, mục Help icon (rê chuột, chạm đều mở) và Toggletip (chỉ mở khi bấm) trang Tooltip |

### Trang Command menu ([3307:403757](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3307-403757))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 5 | Command menu | [3307:407570](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3307-407570) | registry/healing/ui/command-menu.tsx | Xong ([bảng](mapping/command-menu.md)) | Xong (CS-088: dòng Code) | Xong | Stable | type 6 giá trị là ví dụ nội dung, code một component theo items; shortcut, description, stacked là prop; trang so https://claude.ai/artifact/KN6a3UyjAyeDjxUegouKDs |

## 2.7 · Layout

### Trang Card ([223:8525](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=223-8525))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 6 | Card | [16463:944](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16463-944) | registry/healing/ui/card.tsx | Xong ([bảng](mapping/card.md)) | Xong (CS-069) | Xong | Stable | style là variant trong code; trang so GaGnsQWBJsH1zURP9JMaG6 |
| 6 | Card header | [1211:169](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1211-169) | registry/healing/ui/card.tsx | Xong ([bảng](mapping/card.md)) | Xong (CS-069) | Xong | Stable | Phần con CardHeader; avatar là CardHeaderMedia, breakpoint mobile là CardAction wrap |

### Trang Accordion ([15662:38](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15662-38))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 6 | Accordion item | [15669:185](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15669-185) | registry/healing/ui/accordion.tsx | Xong ([bảng](mapping/accordion.md)) | Xong (CS-068) | Xong | Stable | Phần con AccordionItem, AccordionTrigger, AccordionContent |
| 6 | Accordion | [18842:532](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18842-532) | registry/healing/ui/accordion.tsx | Xong ([bảng](mapping/accordion.md)) | Xong (CS-068) | Xong | Stable | Đổi tên từ Accordion group (CS-031); trang so TNT5GfbJiWcDZvPbWiGRgX |
| 6 | Collapsible | không có | registry/healing/ui/collapsible.tsx | Xong ([bảng](mapping/collapsible.md)) | Không cần (Figma không có set) | Xong | Stable | Không có hình riêng (bảng mapping): nền cho Accordion, Sidebar, Tree view; Stable không cần trang so (không có hình Figma), kiểm bằng test hành vi |
| 6 | Direction provider | không có | registry/healing/ui/direction.tsx | Xong ([bảng](mapping/direction-provider.md)) | Không cần (Figma không có set) | Xong | Stable | Hành vi, không có hình (bảng mapping); kiểm bằng test hành vi |
| 6 | Marker | không có | registry/healing/ui/marker.tsx | Xong ([bảng](mapping/marker.md)) | Không cần (Figma không có set) | Xong | Stable | Không có hình (bảng mapping): như shadcn, màu cỡ theo token; kiểm bằng test hành vi |
| 5 | Trace | không có | registry/healing/ui/trace.tsx | Xong ([bảng](mapping/trace.md)) | Không cần (Figma không có set) | Xong | Stable | Dòng việc của trợ lý AI, nền cho 11 mẫu AI Elements; kiểm bằng test hành vi |
| 5 | Questionnaire | không có | registry/healing/ui/questionnaire.tsx | Xong ([bảng](mapping/questionnaire.md)) | Không cần (Figma không có set) | Xong | Stable | Bộ câu hỏi từng bước; dựng bằng Choice card, không cần @shadcn/react |
| 5 | Chain of thought | không có | src/components/ai-elements/chain-of-thought.tsx | Xong ([bảng](mapping/ai-elements.md)) | Không cần (Figma không có set) | Xong | Stable | Mẫu ghép, không có gói riêng |
| 5 | Chat | không có | src/components/ai-elements/chat.tsx | Xong ([bảng](mapping/ai-elements.md)) | Không cần (Figma không có set) | Xong | Stable | Mẫu ghép, không có gói riêng |
| 5 | Checkpoint | không có | src/components/ai-elements/checkpoint.tsx | Xong ([bảng](mapping/ai-elements.md)) | Không cần (Figma không có set) | Xong | Stable | Mẫu ghép, không có gói riêng |
| 5 | Confirmation | không có | src/components/ai-elements/confirmation.tsx | Xong ([bảng](mapping/ai-elements.md)) | Không cần (Figma không có set) | Xong | Stable | Mẫu ghép, không có gói riêng |
| 5 | Context | không có | src/components/ai-elements/context.tsx | Xong ([bảng](mapping/ai-elements.md)) | Không cần (Figma không có set) | Xong | Stable | Mẫu ghép, không có gói riêng |
| 5 | File tree | không có | src/components/ai-elements/file-tree.tsx | Xong ([bảng](mapping/ai-elements.md)) | Không cần (Figma không có set) | Xong | Stable | Mẫu ghép, không có gói riêng |
| 5 | Inline citation | không có | src/components/ai-elements/inline-citation.tsx | Xong ([bảng](mapping/ai-elements.md)) | Không cần (Figma không có set) | Xong | Stable | Mẫu ghép, không có gói riêng |
| 5 | Model selector | không có | src/components/ai-elements/model-selector.tsx | Xong ([bảng](mapping/ai-elements.md)) | Không cần (Figma không có set) | Xong | Stable | Mẫu ghép, không có gói riêng |
| 5 | Plan | không có | src/components/ai-elements/plan.tsx | Xong ([bảng](mapping/ai-elements.md)) | Không cần (Figma không có set) | Xong | Stable | Mẫu ghép, không có gói riêng |
| 5 | Queue | không có | src/components/ai-elements/queue.tsx | Xong ([bảng](mapping/ai-elements.md)) | Không cần (Figma không có set) | Xong | Stable | Mẫu ghép, không có gói riêng |
| 5 | Reasoning | không có | src/components/ai-elements/reasoning.tsx | Xong ([bảng](mapping/ai-elements.md)) | Không cần (Figma không có set) | Xong | Stable | Mẫu ghép, không có gói riêng |
| 5 | Sources | không có | src/components/ai-elements/sources.tsx | Xong ([bảng](mapping/ai-elements.md)) | Không cần (Figma không có set) | Xong | Stable | Mẫu ghép, không có gói riêng |
| 5 | Stack trace | không có | src/components/ai-elements/stack-trace.tsx | Xong ([bảng](mapping/ai-elements.md)) | Không cần (Figma không có set) | Xong | Stable | Mẫu ghép, không có gói riêng |
| 5 | Subagent | không có | src/components/ai-elements/subagent.tsx | Xong ([bảng](mapping/ai-elements.md)) | Không cần (Figma không có set) | Xong | Stable | Mẫu ghép, không có gói riêng |
| 5 | Task | không có | src/components/ai-elements/task.tsx | Xong ([bảng](mapping/ai-elements.md)) | Không cần (Figma không có set) | Xong | Stable | Mẫu ghép, không có gói riêng |
| 5 | Terminal | không có | src/components/ai-elements/terminal.tsx | Xong ([bảng](mapping/ai-elements.md)) | Không cần (Figma không có set) | Xong | Stable | Mẫu ghép, không có gói riêng |
| 5 | Test results | không có | src/components/ai-elements/test-results.tsx | Xong ([bảng](mapping/ai-elements.md)) | Không cần (Figma không có set) | Xong | Stable | Mẫu ghép, không có gói riêng |
| 5 | Tool | không có | src/components/ai-elements/tool.tsx | Xong ([bảng](mapping/ai-elements.md)) | Không cần (Figma không có set) | Xong | Stable | Mẫu ghép, không có gói riêng |
| 6 | Message scroller | không có | registry/healing/ui/message-scroller.tsx | Có ([bảng](mapping/message-scroller.md)) | Không cần (Figma không có set) | Có | Stable | Không có hình (bảng mapping); tự dựng không thêm @shadcn/react; có theo dõi tin đang thấy, giữ chỗ khi tải tin cũ, mở ở một tin |
| 8 | Audio player | không có | registry/healing/ui/audio-player.tsx | Có ([bảng](mapping/audio-player.md)) | Không cần (Figma chỉ có Audio waveform) | Có | Stable | Figma có dạng sóng Audio waveform 15448:12426 (dòng riêng ở Trang Audio) |
| 6 | Hover card | không có | registry/healing/ui/hover-card.tsx | Xong ([bảng](mapping/hover-card.md)) | Không cần (Figma không có set) | Xong | Stable | Khung dùng hình Popover; đề xuất Figma thêm set khi có thiết kế thẻ hồ sơ |

### Trang Page header ([185:2718](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=185-2718))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Page header | [1239:122640](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1239-122640) | registry/healing/ui/page-header.tsx | Xong ([bảng](mapping/page-header.md)) | Xong (CS-162: dòng Code, Từ khoá) | Xong | Stable | style avatar là `avatar`; banner-* là `cover`, `align`; showSearch là `search` |

### Trang Section header ([190:4871](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=190-4871))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Section header | [1214:38](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1214-38) | registry/healing/ui/page-header.tsx (SectionHeader) | Xong ([bảng](mapping/page-header.md)) | Xong (CS-162: dòng Code) | Xong | Stable | size sm, md; type là phần actions |
| 7 | Section label | [5013:376534](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=5013-376534) | registry/healing/blocks/form-section-01/components/section-label.tsx (block) | Có | Xong (CS-334: dòng Code) | Có | Aligned | size sm ở form-section-01 (nhãn 280 bên trái), size md và link nằm ngang ở form-section-02; Help icon mở Popover (chạm được); dấu * cùng màu với Label (Figma là màu brand, FB-151) |

### Trang Section footer ([3275:371793](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3275-371793))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Section footer | [3275:372571](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3275-372571) | registry/healing/blocks/form-section-01/components/section-footer.tsx (block) | Có | Xong (CS-334: dòng Code) | Có | Aligned | type section ở form-section-01, type card ở form-section-02; điện thoại nút chính lên đầu, phím Tab đi theo thứ tự nhìn thấy (reading-flow); thêm chỗ báo kết quả lưu (role status) |

### Trang Separator ([780:0](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=780-0)) (page đổi tên từ Divider, CS-034)

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 6 | Divider | [1252:126874](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1252-126874) | registry/healing/ui/separator.tsx (gộp) | Xong ([bảng](mapping/separator.md)) | Xong (CS-046: dòng Code) | Xong | Stable | Gộp vào Separator (phương án A): Divider là Separator có children; style dual-line không có (ghép hai Separator); trang so https://claude.ai/artifact/XTXEL3eTighH3CzB1VxaT5 |
| 6 | Separator | [19170:207](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19170-207) | registry/healing/ui/separator.tsx | Xong ([bảng](mapping/separator.md)) | Xong (CS-046: dòng Code) | Xong | Stable | Thêm `decorative` (role none) như bản Radix; có children thì thành Divider; trang so UG3qAAGXw19dWeV1QJQCjr |
| 6 | Resizable handle | [17018:4717](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17018-4717) | registry/healing/ui/resizable.tsx | Xong ([bảng](mapping/resizable.md)) | Xong (CS-109, CS-343: dòng Code) | Xong | Stable | `ResizableHandle` (withHandle); nhóm, vùng và menu của tay nắm là phần code thêm; trang so https://claude.ai/artifact/VjDeeK7ZxDvM2tLkAaCQFS |
| 6 | Resizable | không có set riêng | registry/healing/ui/resizable.tsx | Xong ([bảng](mapping/resizable.md)) | Không cần (Figma chỉ có tay nắm) | Xong | Stable | Nhóm và vùng là phần con code; tay nắm theo Resizable handle |

### Trang Scroll area ([13845:91738](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13845-91738)) (page đổi tên từ Scrollbar, CS-034)

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 7 | Scroll area | [13845:91743](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13845-91743) | registry/healing/ui/scroll-area.tsx | Xong ([bảng](mapping/scroll-area.md)) | Xong (CS-083: dòng Code) | Xong | Stable | Đổi tên từ Scrollbar (CS-031); set là rãnh, code là vùng cuộn; thanh kéo neutral-500 (FB-70); trang so https://claude.ai/artifact/GReYsoVeP3pNt1GgNNMc8k |

## 2.8 · Media

### Trang Video player ([9316:559159](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=9316-559159))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Video player | [9264:576771](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=9264-576771) | registry/healing/ui/video-player.tsx | Có ([bảng](mapping/video-player.md)) | Có (CS-339: lớp phủ không đổi theo giao diện; CS-343: dòng Code) | Có | Stable | VideoPlayer (ảnh xem trước khi tua: thumbnails); CS-155 |
| 8 | Video action | [13400:687](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13400-687) | registry/healing/ui/video-player.tsx | Có ([bảng](mapping/video-player.md)) | Có | Có | Stable | Nút phát giữa của VideoPlayer; .Video action button là VideoActionButton; CS-155 |

### Trang Master-Layout ([19614:3157](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19614-3157))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Layout sidebar | [19623:9375](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19623-9375) | registry/healing/ui/sidebar.tsx | Xong ([bảng](mapping/sidebar.md)) | Xong (CS-343: dòng Code) | Có | Stable | Cùng `Sidebar`: style border là variant flush; borderless là flush bỏ viền phải (`[&>nav]:border-r-0`); default là floating; carved là surface gray; carved-floating là floating cùng surface gray. expanded là `collapsible="icon"`; density small, medium là SidebarMenuButton size sm, md. Thẻ nổi lùi 4 như Sidebar navigation (set này lùi 8) |
| 8 | Desktop page | [19625:11094](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19625-11094) | registry/healing/blocks/app-shell-01 (block) | Có | Xong (CS-343: dòng Code) | Có | Aligned | Khung trang: app-shell-01; showSidePanel là Drawer, showFab là Fab |
| Không | Mobile page | [19625:11093](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19625-11093) | Không | Chưa | Xong (CS-343: dòng Code) | Chưa | Planned | Khung giữ chỗ để dựng màn trong Figma; phần thật đã có: AppBar, TabBar, Fab, DialogFooter variant mobile |
| 8 | Shell header | [19623:6487](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19623-6487) | registry/healing/blocks/app-shell-01 (block) | Có | Xong (CS-343: dòng Code) | Có | Aligned | Tầng trên là App header của app-shell-01, tầng dưới là PageHeader |
| 8 | Dashboard header | [19623:5845](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19623-5845) | registry/healing/ui/page-header.tsx | Xong ([bảng](mapping/page-header.md)) | Xong (CS-343: dòng Code) | Có | Stable | Xếp chồng App header, PageHeader và một filter-bar |
| 8 | Header row | [19623:5844](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19623-5844) | registry/healing/ui/page-header.tsx | Xong ([bảng](mapping/page-header.md)) | Xong (CS-343: dòng Code) | Có | Stable | navigation là Breadcrumb và nút trong App header; main là PageHeader; control-bar là block filter-bar |
| 8 | Action bar | [19622:11224](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19622-11224) | registry/healing/ui/dialog.tsx (DialogFooter variant="mobile") | Xong ([bảng](mapping/dialog.md)) | Xong (CS-343: dòng Code) | Có | Stable | Cùng Mobile footer: hai nút chia đều, material solid · glass; vùng an toàn đáy do env(safe-area-inset-bottom) |
| 8 | Leading actions | [19622:11149](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19622-11149) | registry/healing/ui/app-bar.tsx (leading) | Xong ([bảng](mapping/app-bar.md)) | Xong (CS-343: dòng Code) | Có | Stable | Là khe `leading` của AppBar: 1 đến 3 IconButton lg |
| 8 | Scroll bar | [19622:11147](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19622-11147) | registry/healing/ui/scroll-area.tsx | Xong ([bảng](mapping/scroll-area.md)) | Xong (CS-343: dòng Code) | Có | Stable | Thanh cuộn của ScrollArea |
| Không | .Layout placeholder | [19622:11145](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19622-11145) | Không | Chưa | Xong (CS-343: dòng Code) | Chưa | Planned | Khung giữ chỗ, chỉ dùng trong Figma |
| 8 | .Header action | [19622:11311](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19622-11311) | registry/healing/ui/icon-button.tsx | Xong ([bảng](mapping/icon-button.md)) | Xong (CS-343: dòng Code) | Có | Stable | IconButton `dot`, `count`; tên đọc kèm số chưa đọc |

### Trang Audio ([17005:25](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17005-25))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Audio waveform | [15448:12426](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15448-12426) | registry/healing/ui/audio-player.tsx (AudioWaveform) | Có ([bảng](mapping/audio-player.md)) | Có | Có | Stable | |

### Trang Aspect ratio ([15237:8459](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15237-8459)) (page đổi tên từ Image ratio, CS-034)

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Aspect ratio | [15237:8467](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15237-8467) | registry/healing/ui/aspect-ratio.tsx | Xong ([bảng](mapping/aspect-ratio.md)) | Xong (CS-081: dòng Code) | Xong | Stable | Đổi tên từ Image ratio (CS-031); ratio là số; trang so https://claude.ai/artifact/1DTA3iHaG6UihgJFUoQZq6 |

### Trang Carousel ([17005:26](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17005-26))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Carousel | [17010:24574](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17010-24574) | registry/healing/ui/carousel.tsx | Xong ([bảng](mapping/carousel.md)) | Xong (CS-111: dòng Code) | Xong | Stable | CSS scroll-snap, không Embla; Figma CS-111; trang so https://claude.ai/artifact/K8W4c4rvYe5zWMQaFe7RLM |
| 8 | Carousel image | [1253:237](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1253-237) | registry/healing/ui/carousel.tsx | Xong ([bảng](mapping/carousel.md)) | Xong (CS-111: dòng Code) | Xong | Stable | Set cũ, chuyển sang trang Archive 26/12/2026 (CS-347): là Carousel có CarouselIndicators framed; trang so https://claude.ai/artifact/CJLYXAkoydQZ7drV3yquDF |

## 3 · Mobile

### Trang Device ([14386:166576](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14386-166576))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| Không | iPhone 17 | [14386:166580](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14386-166580) | Không | Chưa | Chưa | Chưa | Planned | Mockup thiết bị, không sang code |

### Trang Status bar ([13118:860](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13118-860))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| Không | Status bar | [16500:100009](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16500-100009) | Không | Chưa | Chưa | Chưa | Planned | Khung hệ điều hành, không sang code |

### Trang Search bar ([17005:27](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17005-27))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Search bar | [16521:36047](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16521-36047) | registry/healing/ui/search-bar.tsx | Xong ([bảng](mapping/search-bar.md)) | Xong (CS-149: dòng Code) | Xong | Stable | `SearchBar` (platform, active) |

### Trang Navigation bar ([14226:606](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14226-606))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | App bar | không có (gộp Navigation bar, Top app bar) | registry/healing/ui/app-bar.tsx | Xong ([bảng](mapping/app-bar.md)) | Không cần (hai set Figma ghi ở hai dòng dưới) | Xong | Stable | Tên code của Navigation bar (iOS) và Top app bar (Android) |
| 8 | Navigation bar | [14391:111](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14391-111) | registry/healing/ui/app-bar.tsx (platform="ios") | Xong ([bảng](mapping/app-bar.md)) | Xong (CS-160: dòng Code) | Xong | Stable | Gộp vào AppBar; hasModal là prop modal, đặt trong Drawer type sheet |
| 8 | Top app bar | [16516:663](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16516-663) | registry/healing/ui/app-bar.tsx (platform="android") | Xong ([bảng](mapping/app-bar.md)) | Xong (CS-160: dòng Code, Từ khoá) | Xong | Stable | Gộp vào AppBar; scrolled là material secondary |

### Trang FAB ([17005:28](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17005-28))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | FAB | [16516:718](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16516-718) | registry/healing/ui/fab.tsx | Xong ([bảng](mapping/fab.md)) | Xong (CS-148: dòng Code) | Xong | Stable | `Fab` (size, kind; extended khi có children) |

### Trang Tab bar ([14706:1284](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14706-1284))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Tab bar | [18223:509](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18223-509) | registry/healing/ui/tab-bar.tsx | Xong ([bảng](mapping/tab-bar.md)) | Xong (CS-159: dòng Code, Từ khoá) | Xong | Stable | test đo mục 50, 80, chỉ báo 64 × 32; nav + aria-current |
| 8 | Tab bar item | [14707:1329](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14707-1329) | registry/healing/ui/tab-bar.tsx (TabBarItem) | Xong ([bảng](mapping/tab-bar.md)) | Xong (CS-159: dòng Code) | Xong | Stable | Phần con của Tab bar |

### Trang Sheet ([15662:42](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15662-42))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Action sheet | [16508:83](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16508-83) | registry/healing/ui/drawer.tsx | Có | Có | Có | Stable | Drawer type action-sheet (DrawerActionGroup, DrawerActionItem, DrawerCancel); CS-154 |
| 8 | Bottom sheet with overlay | [15550:13536](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15550-13536) | registry/healing/ui/drawer.tsx | Có | Có | Có | Stable | Khung trình bày; code là Drawer type sheet; CS-154 |
| 8 | Bottom sheet | [18103:549](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18103-549) | registry/healing/ui/drawer.tsx | Có | Có | Có | Stable | Drawer side bottom, type sheet (detent, grabber); header type centered, featured, large-title, media là DrawerHeader type (24/12/2026); CS-154; `snapPoints`, `modal={false}` (CS-349: showTopBorder, ví dụ nhiều nấc cao) |

### Trang Snackbar ([17017:25](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17017-25))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Snackbar | [17018:7843](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17018-7843) | registry/healing/ui/toast.tsx (`toast.snackbar`, `SnackbarView`) | Có | Có | Có | Stable | Gộp vào Toast (bảng mapping mục Trùng); CS-153 |

### Trang Mobile dialog ([17005:29](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17005-29))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Mobile dialog | [18924:12955](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18924-12955) | registry/healing/ui/alert-dialog.tsx | Có ([bảng](mapping/alert-dialog.md)) | Có | Có | Stable | Alert dialog alignment mobile-stacked, mobile-inline; CS-156 |
| 8 | Mobile footer | [14411:16140](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14411-16140) | registry/healing/ui/dialog.tsx (DialogFooter variant="mobile") | Xong ([bảng](mapping/dialog.md)) | Xong (CS-161: dòng Code) | Xong | Stable | Gộp vào Dialog; test đo cao 77, 105, 133; ví dụ #mobile-footer |

### Trang Mobile menu ([17005:30](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17005-30))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Mobile context menu | [18266:338](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18266-338) | registry/healing/ui/context-menu.tsx | Có | Có | Có | Stable | ContextMenu size mobile; thẻ xem trước là prop preview (ContextMenuPreview), nền kính là material glass; CS-157 |
| 8 | Mobile dropdown menu item | [15575:83749](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15575-83749) | registry/healing/ui/menu.tsx | Có | Có | Có | Stable | MenuItem size mobile (Menu, ContextMenu); trong sheet là DrawerActionItem (24/12/2026); CS-157 |

### Trang Cell ([15662:43](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15662-43))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Cell | [15679:93](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15679-93) | registry/healing/ui/list.tsx (List size="cell") | Xong ([bảng](mapping/list.md)) | Xong (CS-158: dòng Code) | Xong | Stable | Gộp vào List; test đo dòng 44, 62, ô icon 30, kẻ lùi 52; ví dụ #cell |
| 8 | Cell group | [16572:198598](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16572-198598) | registry/healing/ui/list.tsx (ListGroup) | Xong ([bảng](mapping/list.md)) | Xong (CS-158: dòng Code) | Xong | Stable | title, footer nối tên và mô tả cho List; ví dụ #cell |
| 8 | Cell swipe actions | [17019:197](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17019-197) | registry/healing/ui/list.tsx (ListItem leadingActions, trailingActions; ListSwipeAction) | Có | Có | Có | Stable | Gộp vào List: kéo chuột hoặc ngón tay lộ nút 72, quá nửa thì mở hết; Tab vào nút thì dòng tự mở, Esc đóng |

### Trang Keyboard ([13227:3601](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13227-3601))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| Không | Keyboard | [13227:4011](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13227-4011) | Không | Chưa | Chưa | Chưa | Planned | Khung hệ điều hành, không sang code |

### Trang Wheel picker ([17005:31](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17005-31))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Wheel picker | [14619:3196](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14619-3196) | registry/healing/ui/wheel-picker.tsx | Xong ([bảng](mapping/wheel-picker.md)) | Xong (CS-152: dòng Code, Từ khoá) | Xong | Stable | `WheelPicker`; type là cách ghép cột |
| 8 | Wheel picker column | [14619:3135](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14619-3135) | registry/healing/ui/wheel-picker.tsx | Xong ([bảng](mapping/wheel-picker.md)) | Xong (CS-152: dòng Code) | Xong | Stable | `WheelPickerColumn` (spinbutton), `WheelPickerLabel` |

## 4 · Marketing blocks

### Trang Website header ([683:17952](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=683-17952))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Dropdown header navigation | [1288:26576](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1288-26576) | registry/healing/blocks/navbar-01 đến 10 (block) | Có | Có | Có | Aligned | type simple là navbar-01: NavigationMenu website, khung menu mobile (disclosure, Collapsible cho menu con, Esc đóng); logo tạm như footer-01; 9 type còn lại là navbar-02 đến 10 (NavbarMega: SiteHeader thêm panel tự dựng cho mục Resources, kiểu floating, panel canh giữa): simple-2-col-with-footer, featured-posts, simple-2-col, 2-col-with-links-and-footer, floating-2-col-with-links-and-footer, simple-with-footer, floating-simple-with-footer, featured-card, floating-featured-card. Đủ 10 type |  |
| 8 | Full-width header navigation | [1287:2392](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1287-2392) | registry/healing/blocks/navbar-11 đến 20 (block) | Có | Có | Có | Aligned | 10 type là navbar-11 đến 20 (NavbarFullWidth, SiteHeader fullWidth, panel NavigationMenu neo vào header); cao panel desktop khớp Figma; mobile gần Figma; video là ảnh tạm có nút phát; chữ mẫu bỏ dấu gạch ngang dài, sửa "Sythesize" (FB-133) |
| 8 | Dropdown header navigation button | [9175:550142](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=9175-550142) | registry/healing/ui/navigation-menu.tsx | Xong ([bảng](mapping/navigation-menu.md)) | Xong (CS-098: dòng Code) | Xong | Stable | NavigationMenuTrigger, NavigationMenuLink variant website |
| 8 | Nav menu item dropdown | [1288:10109](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1288-10109) | trong block navbar-01 đến 20 (khung menu mobile của Dropdown và Full-width header navigation) | Có | Có (CS-302: dòng Code) | Có | Aligned | không có component riêng: dựng trong block của section dùng nó (navbar-01 đến 20 (khung menu mobile của Dropdown và Full-width header navigation)); cao đã khớp Figma theo từng block |
| 8 | Nav menu item | [1280:1541](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1280-1541) | registry/healing/ui/navigation-menu.tsx | Xong ([bảng](mapping/navigation-menu.md)) | Xong (CS-098: dòng Code) | Xong | Stable | NavigationMenuLink trong NavigationMenuContent (icon, description); showBadge, showActions là children; breakpoint mobile nằm trong khối navbar |
| 8 | Dropdown header navigation trigger | [1288:189](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1288-189) | registry/healing/ui/navigation-menu.tsx | Xong ([bảng](mapping/navigation-menu.md)) | Xong (CS-098: dòng Code) | Xong | Stable | NavigationMenuTrigger + NavigationMenuContent; code dựng type simple, kiểu khác bằng nội dung tự do |

### Trang Hero section ([739:496](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=739-496))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Header section | [1322:1923](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1322-1923) | registry/healing/blocks/header-01 đến 07 (block) | Có | Có | Có | Aligned | center + buttons là header-01, left + search-bar là header-02 (theme default, brand); tiêu đề là h1; header-03 đến 07 dùng HeaderSection chung, mỗi block một actions (none, buttons, tabs, email-capture, search-bar) với đủ ba alignment và hai theme (FB-117: chữ tab pill-brand trên nền brand) |  |
| 8 | Hero header section | [1316:3622](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1316-3622) | registry/healing/blocks/hero-01 đến 44 (block) | Có | Có | Có | Aligned | split-image-01 (phần Section) là hero-01; thanh Dropdown header navigation là block navbar-01 đến 10; ảnh là ô nền; split-image-02 đến 06 là hero-02 đến 06 (HeroSplit, phần Section); screen-mockup-01 đến 08 là hero-07 đến 14 (HeroScreenMockup); iphone-mockup-01 đến 04 là hero-15 đến 18 (HeroIphone); color-card-01 đến 04 là hero-19 đến 22 (HeroColorCard); card-mockup-01 đến 11 là hero-23 đến 33 (HeroCardMockup); split-form-01, 02 là hero-34, 35 (HeroSplitForm); geometric-shapes-01, 03, 04 là hero-36 đến 38 (HeroGeometric); simple-text-01, 02 là hero-39, 40 (HeroSimpleText); abstract-angles-01 đến 04 là hero-41 đến 44 (HeroAbstractAngles); đủ 44 type |  |

### Trang Feature section ([736:22481](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=736-22481))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Features section | [1344:104](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1344-104) | registry/healing/blocks/features-01 đến 42 (block) | Có | Có | Có | Aligned | simple-icons-02 là features-01 (theme default, brand); simple-icons-01, 03, 04, icon-cards-01, 02 là features-02 đến 06 (FB-111); integrations-icons-01 đến 04 là features-07 đến 10 (FB-112); icons-and-image-01 đến 04 là features-11 đến 14 (FB-113); alternating-layout-01, 02, 04 là features-15 đến 17 (FB-114); icons-and-mockup-01 đến 04 là features-18 đến 21; icons-and-mockup-05 đến 08 là features-22 đến 25 (FB-115); alternating-layout-03 là features-26; tabs-mockup-01 đến 12 là features-27 đến 38; center-mockup-01, 02 là features-39, 40; large-screen-mockup-01, 02 là features-41, 42 (đủ 42 type) |  |
| 8 | Feature text | [1327:180772](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1327-180772) | trong block features (Features section), faq-06 đến 08, not-found (404 simple-03, 04), pricing-06 | Có | Có (CS-302: dòng Code) | Có | Aligned | không có component riêng: dựng trong block của section dùng nó (features (Features section), faq-06 đến 08, not-found (404 simple-03, 04), pricing-06); cao đã khớp Figma theo từng block |
| 8 | Feature tab | [3285:387130](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3285-387130) | trong block features (tabs-mockup), contact (tabs-map) | Có | Có (CS-302: dòng Code) | Có | Aligned | không có component riêng: dựng trong block của section dùng nó (features (tabs-mockup), contact (tabs-map)); cao đã khớp Figma theo từng block |

### Trang Pricing section ([708:20673](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=708-20673))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Pricing section | [1394:207156](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1394-207156) | registry/healing/blocks/pricing-01 (block) | Có | Có | Có | Aligned | simple-cards-01 là pricing-01, simple-cards-02 là pricing-05, featured-cards-01 là pricing-04, featured-cards-04 là pricing-06; simple-cards-03 là pricing-07; featured-cards-02 (bố cục pricing-04 ghép thẻ pricing-05) và simple-cards-04 (pricing-02 bỏ nút chuyển) không làm block riêng; featured-cards-03 là pricing-08 (đủ 8 type) |  |
| 8 | Pricing page header | [1393:7528](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1393-7528) | registry/healing/blocks/pricing-02, 03, 09 đến 20 (block) | Có | Có | Có | Aligned | đủ 14 type: simple-dual-check-items là pricing-02, large-table-01 là pricing-03 (FIGMA_FEEDBACK #90), simple-icon, simple-call-out, simple-icon-offset, simple-dual-action, abstract-angles là pricing-09 đến 13, gray-badge, simple-banner, primary-card-icon, simple-accent-line, primary-card-simple, primary-dark-badge-group là pricing-14 đến 19, large-table-02 là pricing-20 (mobile code giữ Tabs) |
| 8 | Pricing table cell | [1354:1721](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1354-1721) | trong block pricing-03, 20 (bảng so sánh) | Có | Có (CS-302: dòng Code) | Có | Aligned | không có component riêng: dựng trong block của section dùng nó (pricing-03 (bảng so sánh)); cao đã khớp Figma theo từng block |
| 8 | Pricing tier card | [1346:182709](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1346-182709) | trong block pricing-01 đến 08, 14 đến 19 | Có | Có (CS-302: dòng Code) | Có | Aligned | không có component riêng: dựng trong block của section dùng nó (pricing-01 đến 08, 14 đến 19); ghi chú cũ: Tạm dựng trong block pricing-01 (type icon), pricing-02 (dual-check-items) |  |
| 8 | Pricing table cell header | [1346:182342](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1346-182342) | trong block pricing-03, 20 (đầu bảng so sánh) | Có | Có (CS-302: dòng Code) | Có | Aligned | không có component riêng: dựng trong block của section dùng nó (pricing-03 (đầu bảng so sánh)); cao đã khớp Figma theo từng block |

### Trang Testimonial section ([648:16272](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=648-16272))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Testimonial section | [1377:11884](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1377-11884) | registry/healing/blocks/testimonial-01 đến 16 (block) | Có | Có (CS-339: thẻ kính tối, sao và chấm trên nền brand) | Có | Aligned | simple-centered-01 là testimonial-01 (theme default, brand); chấm chuyển là Carousel thật; avatar chữ viết tắt thay ảnh; simple-centered-02 là testimonial-02 (logo trên trích dẫn), simple-centered-03 là testimonial-03 (dải 5 logo; dưới desktop một logo giữa hai nút mũi tên, bấm để xem logo khác), simple-left-aligned là testimonial-04 (ảnh vuông, khối chữ dạt mép phải; bỏ gạch ngang dài trước tên), card là testimonial-05 (theme brand là thẻ bg-brand-section trên nền trắng), card-split-image là testimonial-06 (chấm chuyển là Carousel thật, ảnh có nút phát video là liên kết), split-image-01, 02, 03 là testimonial-07, 08, 09, abstract-image là testimonial-10 (4 type này Figma chỉ có theme default; carousel tự dựng có nút mũi tên, slide xếp chồng một ô, slide ẩn inert), social-cards-01 là testimonial-11 (logo lên đầu thẻ ở mobile bằng lưới CSS), social-cards-02 là testimonial-12 (theme default, brand; tích xanh là BadgeCheckIcon fill màu utility-blue-500); cao khớp Figma desktop và mobile, trừ testimonial-12 mobile thấp 24 do Chrome vẽ chữ một thẻ vừa 3 dòng, social-cards-03 là testimonial-13 (3 cột so le, đáy mờ bằng mask-image, dưới desktop 4 thẻ; FB-97), glassmorphic-cards-01 và 02 gộp thành testimonial-14 (chỉ khác khung tên nên là prop panel floating, full; dải ảnh cuộn ngang tràn mép phải, trích dẫn hiện khi rê chuột hoặc focus thẻ), glassmorphic-cards-03 là testimonial-15 (lưới 3 cột; dưới desktop 3 thẻ và nút Load more), case-study-cards là testimonial-16 (dải thẻ màu cuộn ngang, logo bản tối; khung kính nền đen 10% thay trắng 30% để chữ trắng đủ tương phản, FB-98); đủ 16 type |  |

### Trang Social proof section ([286:15521](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=286-15521))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Social proof section | [1294:161217](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1294-161217) | registry/healing/blocks/social-proof-01 đến 05 (block) | Có | Có | Có | Aligned | full-width là social-proof-01 (theme default, brand); 6 logo Company logo xuất SVG vào block (company-logos.ts), logomark màu qua biến primitive; dark và brand một màu như darkMode; cards là social-proof-02 (lưới 8 thẻ logo style badge, brand và dark dùng logo một màu; mobile hai hàng tràn mép như Figma); full-width-masked là social-proof-03 (một hàng, hai mép mờ bằng mask-image); full-width-dual là social-proof-04 (12 logo hai hàng, mobile 8); card là social-proof-05 (logo trong thẻ bg-secondary, mobile tràn hết ngang); cao khớp Figma cả desktop và mobile; mỗi block có file company-logos.ts riêng chỉ chứa logo mình dùng; đủ 5 type |  |
| 8 | Press mentions section | [1345:564](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1345-564) | registry/healing/blocks/press-01 (block) | Có | Có | Có | Aligned | press-01 (theme default, brand); Press logo là logo báo thật nên code dùng 6 logo công ty mẫu của social-proof-01, một màu fg-secondary (brand fg-white 84%) (FB-130) |

### Trang Metrics section ([291:164](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=291-164))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Metrics section | [1369:702](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1369-702) | registry/healing/blocks/metrics-01 đến 10 (block) | Có | Có (CS-339: thẻ kính tối) | Có | Aligned | simple-accent-line là metrics-01 (theme default, brand); số 48 cả mobile (Display 2xl mobile, Display lg desktop); simple-centered-text là metrics-02, minimal-centered-text là metrics-03, card-gray-light và card-brand-dark là metrics-04 (theme default và brand), simple-with-actions-01 là metrics-05 (mobile ẩn mô tả số liệu như Figma), simple-with-actions-02 là metrics-06; cao khớp Figma cả desktop và mobile; số 60 desktop là Display xl, dưới desktop Display 2xl; split-image-01 là metrics-07 (theme default, brand), split-image-02 là metrics-08 (ảnh bên trái, theme default, brand), image-with-cards-01 là metrics-09 (thẻ kính chữ trắng trên ảnh tối), image-with-cards-02 là metrics-10 (brand, thẻ kính sáng đè lên nền brand; data-theme="light" giữ thẻ sáng ở dark mode); metrics-09 mobile thấp hơn Figma 56 vì mô tả (FB-96) |  |
| 8 | Metrics section item | [1369:659](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1369-659) | trong block metrics-01 đến 10 | Có | Có (CS-302: dòng Code) | Có | Aligned | không có component riêng: dựng trong block của section dùng nó (metrics-01 đến 10); ghi chú cũ: Tạm dựng trong block metrics-01 (kiểu small-accent-line) |  |

### Trang Team section ([673:16258](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=673-16258))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Team section | [1497:249247](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1497-249247) | registry/healing/blocks/team-01 đến 14 (block) | Có | Có | Có | Aligned | simple-03 là team-01; avatar chữ viết tắt thay ảnh; logo LinkedIn vẽ trong block (Social button chưa có LinkedIn); simple-01 là team-02 (căn giữa, không giới thiệu), simple-02 là team-03 (chữ trái, có giới thiệu và mạng xã hội), simple-04 là team-04 (thẻ nền xám, đầu trang có hai nút); tiểu sử dùng tên công ty hư cấu (FB-99); image-card-01 đến 04 là team-05 đến 08 (ảnh là ô nền bg-tertiary; image-card-03 ảnh trái cao 278,7 ở desktop; image-card-04 dải cuộn ngang có nút mũi tên); image-glass-01 đến 04 là team-09 đến 12 (thẻ ảnh 3:4 khung tên kính mờ nổi hoặc sát mép, tên là liên kết có mũi tên chéo; image-glass-03 đầu trang cột trái 360, mobile thẻ cao 444; image-glass-04 dải cuộn ngang); image-collage-01 là team-13 (desktop lưới 3 cột 5 hàng 360, thẻ lớn 2x2 hoặc 1x2 hiện giới thiệu, khe ngang 0 như Figma, FB-100), image-collage-02 là team-14 (cụm 5 ảnh đặt tự do, trang trí); cao khớp Figma desktop và mobile; đủ 14 type |  |
| 8 | Team member | [1458:240598](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1458-240598) | trong block team-01 đến 14 | Có | Có (CS-302: dòng Code; CS-339: thẻ kính tối) | Có | Aligned | không có component riêng: dựng trong block của section dùng nó (team-01 đến 14); cao đã khớp Figma theo từng block |

### Trang Careers section ([1458:239246](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1458-239246))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Careers section | [1507:252424](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1507-252424) | registry/healing/blocks/careers-01 đến 08 (block) | Có | Có | Có | Aligned | simple-01 là careers-02, simple-02 là careers-03, simple-04 là careers-04 (cao khớp Figma cả mobile và brand; ảnh là ô nền); card-01 đến card-04 là careers-05 đến 08 (cao khớp Figma desktop và mobile; lọc phòng ban, địa điểm chạy thật; cờ dùng GlobeIcon, FB-134); simple-03 là careers-01 (theme default, brand; brand không có Badge như Figma); icon brand dùng text-tertiary-on-brand vì code chưa có token icon-fg-brand_on-brand |  |
| 8 | Job post | [1506:244681](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1506-244681) | trong block careers (Careers section) | Có | Có (CS-302: dòng Code) | Có | Aligned | không có component riêng: dựng trong block của section dùng nó (careers (Careers section)); cao đã khớp Figma theo từng block |

### Trang Blog section ([665:1107](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=665-1107))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Blog section | [1398:5920](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1398-5920) | registry/healing/blocks/blog-01 (block) | Có | Có | Có | Aligned | carousel-layout-01 là blog-23 (dải 9 thẻ simple-04 trong Carousel, bắt đầu thẳng mép khung, tràn mép phải; nút mũi tên viền dưới dải; cao khớp 898, mobile 875 so Figma 847 vì code có thẻ tiêu đề 2 dòng còn Figma mobile chỉ có 2 thẻ một dòng); carousel-layout-02 là blog-24 (thẻ simple-03 có tag; cao khớp 866 và 847); đủ 9 type; split-layout-01 là blog-21 (chữ và nút bên trái rộng 400, hai thẻ simple-02 bên phải; mobile nút xuống cuối; cao khớp 660 và 1334); split-layout-02 là blog-22 (hai thẻ simple-01 ngang xếp dọc; cao khớp 747 và 1278); simple-center-aligned-01 là blog-19 (đầu section chữ giữa, ba thẻ simple-03 có tag, nút giữa; cao khớp 931 và 1746); simple-center-aligned-02 là blog-20 (bốn thẻ ngang 320 x 213 hai cột, mobile thẻ dọc; cao 824 (Figma 825, lệch làm tròn) và 2126); simple-left-aligned-02 là blog-18 (lưới hai cột thẻ simple-04, nút View all posts căn phải cách 80; cao khớp 1611 và 2046); simple-left-aligned-01 là blog-01; ảnh là ô nền bg-tertiary, avatar chữ viết tắt; sửa chính tả mẫu ("Lastest", "Tool and strategies"); 7 type còn lại làm dần |  |
| 8 | Blog page header | [1398:3259](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1398-3259) | registry/healing/blocks/blog-02 (block) | Có | Có | Có | Aligned | alt-layout-04 là blog-17 (đầu trang chữ giữa có ô đăng ký, cột thẻ simple-01 ngang rộng 768 giữa trang; cao khớp 3320 và 3394; phân trang mobile Figma circle, code square); alt-layout-03 là blog-16 (đầu trang chữ trái có ô đăng ký, bài nổi bật ảnh 424 bo 16, Tabs pill-brand lọc theo tag kèm ô tìm, lưới ba cột simple-03, nút Load more; mobile chỉ ô tìm; cao khớp 2225 và 3438); alt-layout-02 là blog-15 (đầu trang chữ giữa có ô đăng ký, phần Recent một thẻ lớn và hai thẻ simple-03 ngang, phần All lưới ba cột; cao khớp 2451 và 3518); alt-layout-01 là blog-14 (đầu trang chữ trái có ô đăng ký, bài đầu nổi bật chiếm cả hàng, lưới hai cột thẻ simple-02 lớn, phân trang page-default; cao khớp 3833 và 3558); sidebar-02 là blog-13 (đầu trang chữ trái, thanh bên tìm kiếm và Tabs dọc pill-gray, bài đầu nổi bật chiếm cả hàng, lưới hai cột thẻ simple-02, mobile Select; cao khớp 3020 và 3432); featured-post-02 là blog-12 (đầu trang chữ giữa, bài nổi bật chữ phủ trên ảnh có tai gấp, thanh bên tìm kiếm và Tabs dọc line, lưới hai cột thẻ simple-02; desktop 3436 khớp; mobile 3792 so 3768 vì instance Tabs dọc ghi đè khe 4, FB-93); featured-post-03 là blog-10 và featured-post-04 là blog-11 (cùng component BlogFeaturedGrid, prop theme default · brand; desktop 2666 và 2664 so 2665 và 2663; mobile 3366 khớp featured-post-03); simple-05 là blog-09 (đầu trang xám hai cột, Tabs pill-gray, thẻ simple-04 lớn hai cột, mobile Select; cao khớp 3093 và 3314); simple-04 là blog-08 (đầu trang brand, thẻ simple-04 như blog-04, nút Load more hiện thêm bài và chuyển focus; mobile 3190 khớp, desktop 2068 so 2096 vì một tiêu đề Figma xuống 2 dòng); simple-03 là blog-07 (đầu trang brand, thẻ có hàng tag Badge md nhiều màu; desktop 2102 khớp; mobile 3422 so 3486 vì Figma mobile đệm trên 128, FB-92); simple-06 là blog-06 (đầu trang hai cột, thẻ ngang 2 cột từ desktop, mobile Select thay Tabs; desktop 1678 so 1679; mobile 3086 so 3142 vì Figma mobile dùng mô tả khác dài hơn); simple-02 là blog-05 (đầu trang xám có ô đăng ký, lưới đè nền xám 96, Badge group pill-color brand dựng tĩnh vì Badge group là nút; cao khớp 2174 và 3494); sidebar-01 là blog-04 (thanh bên tìm kiếm và Tabs dọc pill-gray, thẻ có dải alpha-white-30 mờ nền trên ảnh, cao khớp 2632 và 3546; sửa chính tả mẫu "Tool and strategies"); featured-post-01 là blog-03 (bài nổi bật chữ phủ trên ảnh tối bg-overlay, mobile thành thẻ thường; Tabs line; mobile cao 3460 so 3456 vì Figma Tabs line lg mobile cao 36); simple-01 là blog-02 (đầu trang có tìm kiếm, tab lọc chủ đề, Select sắp xếp, lưới bài, thẻ đăng ký bản tin, phân trang); lưới 3 cột đều (Figma hàng 2 thẻ 436 và 370), desktop cao 2222 so 2207; mobile hiện đủ bài (Figma vẽ 5); type còn lại làm dần |  |
| 8 | Blog post card | [1390:58](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1390-58) | trong block blog-01 đến 24 | Có | Có (CS-302: dòng Code; CS-339: dải kính tối) | Có | Aligned | không có component riêng: dựng trong block của section dùng nó (blog-01 đến 24); cao đã khớp Figma theo từng block |
| 8 | Blog subscribe card | [1391:213014](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1391-213014) | trong block blog (Blog page header simple-01), blog-post (large-image-03) | Có | Có (CS-302: dòng Code) | Có | Aligned | không có component riêng: dựng trong block của section dùng nó (blog (Blog page header simple-01), blog-post (large-image-03)); cao đã khớp Figma theo từng block |

### Trang Content section ([647:15097](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=647-15097))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Content section | [1431:222569](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1431-222569) | registry/healing/blocks/content-01 (block) | Có | Có | Có | Aligned | simple-01 là content-01; Content item (paragraph, heading lg) định dạng bằng CSS trên h3, p con, chưa tách component; đoạn văn cách nhau một cỡ chữ (CS-351); simple-02 đến 05 là content-02 đến 05 (ContentSimple); split-image-01 đến 03 là content-06 đến 08 (ContentSplitImage); rich-text-01, 02 là content-09, 10 (ContentRichText, dùng lại thân bài blog-post-07); đủ 10 type |  |
| 8 | Blog post page header | [1429:223090](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1429-223090) | registry/healing/blocks/blog-post-01 (block) | Có | Có | Có | Aligned | đủ 12 type. alternative-01 là blog-post-10 (ảnh 588 x 640 dính bên trái, cột phải tiêu đề và thân bài 588; desktop khớp 5080 từng khối); split-image-01 là blog-post-11 (tiêu đề Display xl, ảnh đứng 512 x 720 có mũi tên vẽ tay SVG từ Figma, thanh bên mục lục 240 dính; desktop khớp 5472 từng khối); large-image-04 là blog-post-12 (đầu trang nền bg-brand-section chữ on-brand, ảnh bìa đè lên đáy 96; desktop khớp 5817 từng khối); split-image-02 là blog-post-08 (chữ trái dồn đáy, nửa phải nền xám có ảnh đứng 400 x 560; desktop khớp 4600 từng khối); split-image-03 là blog-post-09 (đầu trang hai cột, thanh bên 280 dính khi cuộn: mục lục trỏ tới h2, người đóng góp, bản tin, chia sẻ; dưới desktop cuối bài có người đóng góp và chia sẻ; desktop khớp 5382 từng khối); split-image-04 là blog-post-06 (đầu trang chia đôi chữ trái, ảnh phải cao 720; dưới desktop ảnh 240 trên chữ; cuối bài Share this post; desktop khớp 5016 từng khối); alternative-03 là blog-post-07 (ảnh trái cao 800, chữ có icon vị trí, tác giả dồn đáy; dưới desktop chữ trước ảnh 320; desktop khớp 5032 từng khối); simple là blog-post-04 (trang chính sách: đầu trang căn giữa có Tabs track lg đổi toàn văn và tóm tắt, thân bài không ảnh; desktop khớp 2830 từng khối, mobile 3480); large-image-03 là blog-post-05 (ảnh bìa rộng, hàng Written by và Published on kèm chia sẻ, desktop hai cột: thân bài 672 và thẻ Weekly newsletter 384; desktop khớp 4519 từng khối); alternative-02 là blog-post-02 (dải 3 ảnh trong Carousel tràn mép phải, nút mũi tên; cuối bài tác giả và tag; desktop khớp 5508, mobile 5284); large-image-02 là blog-post-03 (đầu trang căn giữa có tác giả, ảnh 1024 x 560; trích dẫn căn giữa; cuối bài tag và chia sẻ; desktop khớp 5338, mobile 5267); thân bài các type dùng chung bộ hàm Article* (mỗi block tự chứa phần mình dùng, để cài riêng được); large-image-01 là blog-post-01 (trang bài viết: đầu trang, ảnh bìa 1240:653, thân bài theo Content item tạo trong block: h2 lg, md, đoạn văn, ảnh 3:2 và 3:4 có chú thích, trích dẫn, khung nổi bật, cuối bài tác giả và nút chia sẻ; desktop cao khớp 5545 từng khối, mobile 5397); chữ mẫu hai cỡ màn giống nhau từ CS-352; Content item chưa tách component |  |
| 8 | Content item | [3947:417447](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3947-417447) | trong block content-01 đến 10, blog-post-01 đến 12 | Có | Có (CS-302: dòng Code) | Có | Aligned | không có component riêng: dựng trong block của section dùng nó (content-01 đến 10, blog-post-01 đến 12); cao đã khớp Figma theo từng block |

### Trang FAQ section ([282:168](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=282-168))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | FAQ section | [1360:3728](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1360-3728) | registry/healing/blocks/faq-01 đến 08 (block) | Có | Có | Có | Aligned | accordion-01 là faq-01 (theme default, brand); accordion-02 là faq-02 (mục là thẻ bo 16 đệm 24, mục mở nền bg-secondary, icon trái; khớp 938, mobile 960); accordion-03 là faq-03 (hai cột 588 từ desktop, icon phải, không vạch; khớp 596, mobile 826); accordion-04 là faq-04 (cột chữ trái, thẻ hỏi đáp phải; khớp 804, mobile 1010); simple-04 là faq-05 (lưới 3 cột luôn mở, thẻ liên hệ ngang; thấp hơn 24 do FB-95); simple-01 là faq-06 (featured icon căn giữa, thẻ liên hệ có avatar; khớp 1120, 1834); simple-02 là faq-07 (căn trái; khớp 974, 1772); simple-03 là faq-08 (danh sách bên ảnh; khớp 992, 1360); đủ 8 type |  |
| 8 | FAQ item | [1358:191490](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1358-191490) | trong block faq-01 đến 05 | Có | Có (CS-302: dòng Code) | Có | Aligned | không có component riêng: dựng trong block của section dùng nó (faq-01 đến 05); ghi chú cũ: Tạm dựng trong block faq-01 (Base UI Accordion, icon cộng trừ); tách component khi bảng mapping có FAQ item |  |

### Trang CTA section ([645:15070](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=645-15070))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | CTA section | [1365:198734](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1365-198734) | registry/healing/blocks/cta-01 đến 23 (block) | Có | Có | Có | Aligned | simple-centered là cta-01, card-horizontal là cta-02, simple-left là cta-03, card-vertical là cta-04, simple-logos-01 là cta-05, simple-logos-02 là cta-06 (theme default, brand); iphone-mockup-01 đến 04 là cta-07 đến 10, screen-mockup-01 đến 04 là cta-11 đến 14 (chỉ theme default; huy hiệu cửa hàng ứng dụng thay bằng hai nút, mobile type iPhone cao hơn 64, FB-103); abstract-images là cta-15 (default, brand), split-image-01 đến 04 là cta-16 đến 19 (ảnh là ô trang trí; cta-17 mobile cao hơn 10 vì Figma mobile đổi chữ); split-image-quote-01 đến 04 là cta-20 đến 23 (thẻ trích dẫn carousel); đủ 23 type |  |

### Trang Newsletter CTA section ([641:15058](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=641-15058))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Newsletter CTA section | [1365:208633](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1365-208633) | registry/healing/blocks/newsletter-01 đến 12 (block) | Có | Có | Có | Aligned | simple-centered là newsletter-01, card-horizontal là newsletter-02, simple-left là newsletter-03, card-vertical là newsletter-04 (theme default, brand); ô email đệm 12 cao 48 như instance; cao khớp Figma, trừ newsletter-04 mobile thấp 38 (Chrome vẽ tiêu đề vừa 1 dòng); iphone-mockup-01 đến 04 là newsletter-05 đến 08 (chỉ theme default, khung iPhone CSS, FB-101, FB-102); screen-mockup-01 đến 04 là newsletter-09 đến 12 (khung màn hình CSS thu nhỏ từ cỡ gốc 1216); newsletter-12 mobile cao hơn 28 (Chrome xuống 4 dòng mô tả) |  |

### Trang Contact section ([673:20368](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=673-20368))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Contact section | [1438:267698](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1438-267698) | registry/healing/blocks/contact-01 đến 20 (block) | Có | Có | Có | Aligned | simple-icons-02 là contact-01 (theme default, brand), simple-form-01 là contact-02 (Figma chỉ có default), simple-icons-01 là contact-03, simple-icons-03 là contact-04, simple-icons-04 là contact-05 (default, brand), icon-cards-01, 02, 03 là contact-06, 07, 08 (default), simple-form-02, 03, 05, 04 là contact-09, 10, 11, 12 (default), icons-and-form, icons-and-map-01, icons-and-image, icons-and-map-02 là contact-13 đến 16 (default, brand), tabs-map-01, 02, center-map, vector-map-03 là contact-17 đến 20 (default); đủ 20 type |  |
| 8 | Contact page header | [1457:244929](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1457-244929) | registry/healing/blocks/contact-21 đến 28 (block) | Có | Có | Có | Aligned | simple-links-01, simple-links-02, simple-form là contact-21, 22, 23 (ContactPageHeader: HeaderSection và ContactChannels, ContactCardGrid, ContactForm của contact-03, 06, 02); contact-22 mobile cao hơn 24 như contact-06 (địa chỉ hai dòng); form-and-image-01, 02, form-and-map là contact-24, 25, 26 (ContactServicesForm của contact-10, MapMockup của contact-14; contact-25 mobile không có ô đồng ý như desktop, FB-138); map-01, 02 là contact-27, 28 (MapMockup; ContactWorldMapBody của contact-20); đủ 8 type |
| 8 | Contact text | [1437:3](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1437-3) | trong block contact-01 đến 28 | Có | Có (CS-302: dòng Code) | Có | Aligned | không có component riêng: dựng trong block của section dùng nó (contact-01 đến 28); cao đã khớp Figma theo từng block |

### Trang Footer ([278:13503](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=278-13503))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Footer | [1517:334473](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1517-334473) | registry/healing/blocks/footer-01 đến 20 (block) | Có | Có | Có | Aligned | large-01 là footer-01 (theme default, brand); link chân trang text-sm như instance (Link md trong Figma cỡ 14); small-01 đến 04 là footer-02 đến 05 (FB-107: thiếu logo AngelList, Layers); large-02, 03, 04 là footer-06, 07, 08 (FB-108); large-07, 08, 15, 16 là footer-09 đến 12; large-06, 12, 13, 14 là footer-13 đến 16 (FB-109); large-05, 09, 10, 11 là footer-17 đến 20 (FB-110); đủ 20 type |  |
| 8 | Footer links column | [3288:570969](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3288-570969) | trong block footer-01 đến 20 | Có | Có (CS-302: dòng Code) | Có | Aligned | không có component riêng: dựng trong block của section dùng nó (footer-01 đến 20); cao đã khớp Figma theo từng block |
| 8 | Footer link | [3288:570928](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3288-570928) | trong block footer-01 đến 20 | Có | Có (CS-302: dòng Code) | Có | Aligned | không có component riêng: dựng trong block của section dùng nó (footer-01 đến 20); cao đã khớp Figma theo từng block |

## 5 · App pages

### Trang Authentication ([134:3146](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=134-3146))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Sign up page | [1277:1029](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1277-1029) | registry/healing/blocks/sign-up-01 đến 21 (block) | Có | Có (CS-339: lớp phủ ảnh đậm hơn, sao) | Có | Aligned | type simple là block sign-up-01 (form AuthForm chung với log-in-01); card-separated, card-combined, simple-header-navigation, simple-social-login-leading, simple-social-logins là sign-up-02 đến 06 (SignUpForm, SignUpEmailSocial); split-image, split-quote-image-01, 02, split-mockup, split-mockup-quote, split-carousel là sign-up-07 đến 12 (SignUpSplit); split-quote-carousel, split-image-background, split-app-mockup, split-arrow là sign-up-13 đến 16 (SignUpShowcase); sidebar-progress-01, 02, simple-progress-01, 02, 03 là sign-up-17 đến 21 (SignUpProgress, dùng Steps). Đủ 21 type |  |
| 8 | Log in page | [1267:132397](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1267-132397) | registry/healing/blocks/log-in-01 đến 16 (block) | Có | Có (CS-339: chữ trên ảnh) | Có | Aligned | simple là log-in-01 (kèm tab Sign up), card-separated là log-in-02, card-combined là log-in-03 (form LoginForm chung), simple-social-logins là log-in-04; simple-minimal, simple-social-login-leading, simple-header-navigation, simple-illustration là log-in-05 đến 08 (LoginSimple, AuthForm); split-image, split-quote, split-quote-image-01, 02, 03 là log-in-09 đến 13 (LoginSplit); split-carousel, split-mockup, split-mockup-quote là log-in-14 đến 16 (LoginSplitMedia); đủ 16 type |  |
| 8 | Forgot password page | [1269:1186](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1269-1186) | registry/healing/blocks/forgot-password-01, 02 (block) | Có | Có | Có | Aligned | step 1 đến 4 là block forgot-password-01 (một luồng); sidebar-version là forgot-password-02: cùng luồng, cột trái và chấm đi theo 4 bước thật thay cho chữ mẫu "Title" và 6 chấm của Figma |
| 8 | Email verification page | [1269:2058](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1269-2058) | registry/healing/blocks/email-verification-01 (block) | Có | Có | Có | Aligned | step 1 đến 3 là block email-verification-01 (một luồng); bước 3 bỏ dòng gửi lại |  |

### Trang Error page ([1176:99947](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1176-99947))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | 404 section | [1607:263544](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1607-263544) | registry/healing/blocks/not-found-01 đến 14 (block) | Có | Có | Có | Aligned | simple-01 là not-found-01, simple-02 là not-found-02 (cài vào app/not-found.tsx); simple-03 đến 06 là not-found-03 đến 06 (NotFoundCenter, FB-118); split-image-01 đến 05 là not-found-07 đến 11 (NotFoundSplit, ảnh là ô bg-tertiary); illustration, screen-mockup, under-maintenance là not-found-12 đến 14 (NotFoundMedia, hình SVG theo token); đủ 14 type |  |

### Trang Email template ([1226:360](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1226-360))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Email template | [1387:210037](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1387-210037) | registry/healing/blocks/email-template-01 đến 10 (block) | Có | Có | Có | Aligned | simple-welcome-01, image-welcome, simple-verification, simple-invite, simple-welcome-02, video-welcome-01, 02, mockup-01, video-welcome-03, mockup-02 là email-template-01 đến 10 (EmailTemplate; video là VideoPlayer md, nút tải app như footer-07; email-template-06 chân thấp 20, chín mẫu kia cao đúng bằng Figma; đoạn văn trong thư cách nhau một cỡ chữ (CS-353); bản xem trước trên web; nhóm Email mới ở trang Blocks); logo tạm như navbar-01; mã xác minh là ô tĩnh; logo Instagram vẽ tại chỗ; dấu gạch ngang dài trong chữ mẫu bỏ (FB-132); mockup-01 là khung laptop của features-11, mockup-02 hai khung iPhone của features-40 |

### Trang App shell ([19135:9224](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19135-9224))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | App shell | [19136:1355](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19136-1355) | registry/healing/blocks/app-shell-01 (block) | Có | Xong (CS-334: dòng Code) | Có | Aligned | style flush, top bar; điện thoại có App bar, Tab bar dính đáy như Figma; thanh bên là `SidebarSimple` của sidebar-01; 768 đến 1023 thanh bên là ngăn kéo mở từ App header (Figma ghi Sidebar slim); style floating: đặt `variant="floating"` cho `SidebarSimple`, block vẫn dựng flush |
| 8 | App header | [19135:9225](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=19135-9225) | registry/healing/blocks/app-shell-01/components/app-header.tsx (block) | Có | Xong (CS-334: dòng Code) | Có | Aligned | phần của block app-shell-01 (breadcrumb, ô tìm mở bảng lệnh, Help, Notifications, ảnh đại diện mở menu tài khoản; nút mở thanh bên dưới 1024) |

### Trang Dashboard page ([17133:470](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17133-470))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Dashboard page | [17152:5002](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17152-5002) | registry/healing/blocks/dashboard-01 đến 03 (block) | Có | Xong (CS-334: dòng Code) | Có | Aligned | overview, analytics, empty là dashboard-01, 02, 03, có bản điện thoại; số trong thẻ, biểu đồ, bảng tính từ một nguồn nên luôn khớp; bản điện thoại giữ thanh lọc và phễu mà Figma bỏ (FB-150) |

### Trang Settings page ([17133:471](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17133-471))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| 8 | Settings page | [17152:5001](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17152-5001) | registry/healing/blocks/settings-01 (block) | Có | Có | Có | Aligned | type profile, notifications, integrations, billing và security là năm tab của block settings-01 (khung app-shell-01, Tabs dọc, dưới 768 TabsSelect và App bar, Tab bar như Figma, hàng SettingsRow chung) |  |

## 6 · Assets

### Trang Illustration ([14000:6808](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14000-6808))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| Không | 3D illustration | [14000:6809](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14000-6809) | Không | Chưa | Chưa | Chưa | Planned |  |

### Trang Background ([4938:371336](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=4938-371336))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| Không | Background overlay | [4896:411056](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=4896-411056) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Background pattern | [4932:397713](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=4932-397713) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Background pattern decorative | [4933:393069](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=4933-393069) | Không | Chưa | Chưa | Chưa | Planned |  |

### Trang Background gradient ([13349:13317](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13349-13317))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| Không | Background gradient | [13349:13339](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13349-13339) | Không | Chưa | Chưa | Chưa | Planned |  |

### Trang Pattern ([14647:402](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14647-402))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| Không | Master pattern | [14648:403](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14648-403) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Noise pattern | [14648:465](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14648-465) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Pixels pattern | [14648:548](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14648-548) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Dots pattern | [14648:535](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14648-535) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Chess pattern | [14648:522](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14648-522) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Wave pattern | [14648:452](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14648-452) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Stairs pattern | [14648:439](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14648-439) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Metal pattern | [14648:426](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14648-426) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Twins pattern | [14648:513](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14648-513) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Lines pattern | [14648:504](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14648-504) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Retro pattern | [14648:495](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14648-495) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Crypto pattern | [14648:490](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14648-490) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Line pattern | [1266:32](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1266-32) | Không | Chưa | Chưa | Chưa | Planned |  |

### Trang Mockup ([1053:41971](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1053-41971))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| Không | Browser toolbar | [1594:259096](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1594-259096) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Credit card mockup | [1291:157837](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1291-157837) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | iPhone mockup | [1869:445841](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1869-445841) | Không | Chưa | Chưa | Chưa | Planned | Dựng bằng CSS trong block newsletter-05 đến 08 (`iphone-mockup.tsx`), chưa thành component riêng |
| Không | Modern screen mockup | [8268:120483](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=8268-120483) | Không | Chưa | Chưa | Chưa | Planned | Dựng bằng CSS trong block newsletter-09 đến 12 (`screen-mockup.tsx`), chưa thành component riêng |
| Không | Screen mockup 3:2 | [1293:158480](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1293-158480) | Không | Chưa | Chưa | Chưa | Planned | Dựng bằng CSS trong block newsletter-09 đến 12 (`screen-mockup.tsx`), chưa thành component riêng |
| Không | Macbook Pro mockup | [1316:213](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1316-213) | Không | Chưa | Chưa | Chưa | Planned |  |

### Trang Hand-drawn ([1291:157819](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1291-157819))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| Không | Hand-drawn line | [1298:645](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1298-645) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Hand-drawn arrow | [2628:400997](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=2628-400997) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Hand-drawn accents | [3054:383293](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3054-383293) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Hand-drawn pen scribble | [3054:383389](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3054-383389) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Hand-drawn underlines | [3054:383108](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3054-383108) | Không | Chưa | Chưa | Chưa | Planned |  |

### Trang QR code ([13129:11900](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13129-11900))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| Không | QR code | [13129:11904](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13129-11904) | Không | Chưa | Chưa | Chưa | Planned |  |

## 7 · Utility

### Trang Design annotations ([1054:557](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1054-557))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| Không | Measure + spacing guide | [1143:83960](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1143-83960) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Design note | [1027:9560](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1027-9560) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Design system header | [1518:345603](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1518-345603) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Design system footer | [1023:37095](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1023-37095) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Sitemap item | [15381:14459](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15381-14459) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Table of contents | [15099:3141](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=15099-3141) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Numeric key combo | [1101:104664](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1101-104664) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Numeric key | [1101:104597](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1101-104597) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Figma Variables note | [5263:372534](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=5263-372534) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Annotation marker | [18723:951](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18723-951) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Annotation area | [18724:1176](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18724-1176) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Annotation card | [18725:1158](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18725-1158) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Annotation legend | [18725:1165](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18725-1165) | Không | Chưa | Chưa | Chưa | Planned |  |

### Trang Annotation ([14092:1083](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14092-1083))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| Không | Features annotation | [14092:1027](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=14092-1027) | Không | Chưa | Chưa | Chưa | Planned |  |

## 7 · Landing page

### Trang Component & Assets ([17941:4479](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17941-4479))

| Đợt | Component | Node Figma | File code | API spec | Figma | Code | Trạng thái | Lệch so với Figma |
|---|---|---|---|---|---|---|---|---|
| Không | Landing / Header | [17947:2509](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17947-2509) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Landing / How it works | [17947:2549](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17947-2549) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Landing / Features | [17947:2589](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17947-2589) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Landing / Stats | [17954:7212](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17954-7212) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Landing / Testimonials | [17947:2631](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17947-2631) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Landing / Integrations | [17965:58263](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17965-58263) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Landing / Pricing | [17947:2727](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17947-2727) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Landing / FAQ | [17947:2758](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17947-2758) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Landing / CTA | [17947:2804](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17947-2804) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Landing / Blog | [17947:2794](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17947-2794) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Landing / Footer | [17947:2849](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17947-2849) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Landing / Divider | [17947:2855](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17947-2855) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Landing template | [17983:10875](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17983-10875) | Không | Chưa | Chưa | Chưa | Planned |  |
| Không | Landing asset | [17983:10876](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17983-10876) | Không | Chưa | Chưa | Chưa | Planned |  |

Trang không có component (foundations hoặc trang dựng sẵn): Landing Page ([17926:220521](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=17926-220521)). Foundations đi vào đợt 0 (token, typography, focus ring, shadow).
