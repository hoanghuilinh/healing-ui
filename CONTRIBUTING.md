# Góp ý, sửa mã

_Issues and pull requests are welcome in English or Vietnamese._

## Báo lỗi, đề nghị

Mở một [issue](https://github.com/hoanghuilinh/healing-ui/issues/new/choose) và chọn mẫu có sẵn. Lỗi có cách làm lại, tên trình duyệt và một đoạn mã ngắn thì tìm ra nhanh hơn nhiều.

## Sửa mã

Cách tải về và chạy ở máy: xem [README](README.md#chạy-trang-docs-ở-máy). Trước khi viết, đọc hai tệp:

- [`docs/ui-rules.md`](docs/ui-rules.md): quy tắc giao diện, trợ năng, cách viết class.
- [`CLAUDE.md`](CLAUDE.md): cách làm việc của dự án, cho cả người và trợ lý AI.

Hình dáng và số đo lấy từ Figma, cách dùng giống shadcn. Chỗ nào khác shadcn thì ghi lý do ở mục "Khác shadcn" của trang docs.

| Sửa | Ở đâu |
| --- | --- |
| Component | `registry/healing/ui/<tên>.tsx` |
| Block | `registry/healing/blocks/<tên>/` |
| Trang docs, ví dụ, bảng prop | `src/app/(site)/docs/components/<tên>/page.tsx` |
| Test | `tests/<tên>.spec.ts` |
| Màu, khoảng cách, font | `tokens/*.json`, rồi chạy `pnpm tokens:build` |

Sửa lỗi thì viết trước một ca thử đỏ vì lỗi đó. Đổi điều người dùng component thấy được thì thêm một dòng vào [`CHANGELOG.md`](CHANGELOG.md). Đáng báo tin (component mới, cách dùng mới) thì viết thêm một mục ở đầu trang Changelog (`src/app/(site)/docs/changelog/page.tsx`): RSS và dòng tin ở trang chủ lấy từ đó.

## Trước khi gửi pull request

```bash
pnpm check:rules
```

```bash
pnpm lint
```

```bash
pnpm typecheck
```

Chạy ca thử của một component (đổi `button` thành tên component). Lần đầu cần tải trình duyệt cho Playwright:

```bash
npx playwright install chromium
```

```bash
pnpm build
```

```bash
pnpm test:a11y tests/button.spec.ts
```

Phần còn lại CI chạy: trợ năng ở mọi trang, sáng và tối, cả bộ ca thử trên WebKit (bộ máy của Safari) và Firefox, ảnh so, cài thử vào một dự án Next.js trống và một monorepo mới. Ca nào cần thứ chỉ Chrome có, như giả ngón tay, thì gắn nhãn `{ tag: "@chromium" }` và ghi vì sao. Ảnh so khác bản gốc vì bạn cố ý đổi hình thì ghi trong pull request, người quản lý repo sẽ cập nhật ảnh gốc.

### Ca thử lúc xanh lúc đỏ

Gần như luôn do ca thử thao tác giữa lúc một thứ đang mở hay đang khép, hoặc tới xem khi thứ chỉ hiện chốc lát đã đi: trên máy nhanh thì kịp, trên máy chậm thì không. Đừng chạy lại cho xanh, làm khó để lỗi hiện ra mỗi lần:

```bash
HARD=closing pnpm test:a11y tests/button.spec.ts
```

| `HARD` | Trang chạy thế nào |
| --- | --- |
| `closing` | Khung nổi, panel, câu báo lỗi đã khép còn ở lại trang 1,2 giây |
| `freeze` | Trang đứng hình 3 giây ngay khi khung nổi đầu tiên hiện ra |
| `press` | Chuột giữ 90 ms, phím giữ 50 ms như người thật |
| `slow` | Trang chạy chậm đi bốn lần (chỉ Chrome) |
| `late` | Mỗi thao tác xong nghỉ thêm 0,7 giây: chữ "Đã chép", toast, đồng hồ đếm vài giây có thể đã qua trước lúc ca thử tới xem |

Trang tự đổi sau một lúc (dữ liệu tới trễ, dòng tự mất, cột đang trôi) thì mở trang qua `holdClock` của `tests/page-clock.ts`: giờ của trang đứng yên, chỉ trôi khi ca thử gọi `page.clock.runFor(ms)`. Phần đang khép thì giữ lại ở lúc đó cho tới khi thao tác xong, xem ca "phần nổi đang khép mà đi ngay sang nút khác" trong `tests/form-library.spec.ts`.

Cả bộ ca thử, trên trình duyệt nào, lặp mấy lần: workflow [Chạy tay](https://github.com/hoanghuilinh/healing-ui/actions/workflows/pages.yml).
