# Questionnaire: bảng ánh xạ

Claude tự duyệt theo A13 (22/12/2026). Không có hình Figma. Nguồn: shadcn Questionnaire (bản Base UI).

| shadcn | Figma | Code | Ghi chú |
|---|---|---|---|
| gói `@shadcn/react` | (không có) | Không dùng | Choice card, Radio group, Checkbox group có sẵn đủ hành vi |
| `items` | | `items: { name, required, multiple }[]` | Luật đặt một chỗ |
| `item`, `onItemChange` | | `index`, `onIndexChange` | |
| `QuestionnaireChoice` | Checkbox card 16799:809, Radio card 124:2838 | Choice card size sm, đệm 12 | Cao tối thiểu 44 |
| `QuestionnaireInput` | Input | `label` bắt buộc | Chọn một: gõ chữ thì bỏ đáp án có sẵn |
| phím tắt chữ, số | | `shortcuts`: số 1 đến 9 | Bỏ chữ cái: trùng phím của trình đọc màn hình. Nhận cả phím số của bàn phím tiếng Ả Rập, Ba Tư |
