# Healing UI

A React component library and design system: accessible components, charts and page blocks built on Base UI and Tailwind CSS v4, installed as source code with the shadcn CLI. The docs are written in Vietnamese; component names, props and tokens are in English.

[![Healing UI: thư viện component cho dev và designer](src/app/opengraph-image.png)](https://healing-ui.vercel.app)

Thư viện component React cho dev và designer, dựng từ một hệ thống thiết kế trên Figma. Mã được chép vào dự án của bạn, nên đọc được và sửa được như mã tự viết.

[Docs](https://healing-ui.vercel.app/docs) · [Components](https://healing-ui.vercel.app/docs/components) · [Blocks](https://healing-ui.vercel.app/blocks) · [Charts](https://healing-ui.vercel.app/charts) · [Create](https://healing-ui.vercel.app/create) · [Changelog](https://healing-ui.vercel.app/docs/changelog)

## Có gì

- **Hơn 100 component:** nút, form, ngày giờ, bảng, điều hướng, khung nổi, chat, trình phát video.
- **Hơn 400 block:** trang và khối dựng sẵn như dashboard, đăng nhập, bảng giá, blog, trang giới thiệu.
- **Hơn 20 loại biểu đồ**, có bản đồ Việt Nam theo 34 tỉnh, thành.
- **Form:** mọi loại ô nhập dùng được với React Hook Form, TanStack Form, Formisch và Server Action. [Trang Forms](https://healing-ui.vercel.app/docs/forms) có form mẫu đầy đủ cho từng cách.
- **Mẫu cho giao diện AI:** khung chat, ô nhập, các bước suy luận, nguồn trích dẫn.
- **Chủ đề bằng thuộc tính HTML:** sáng, tối, màu thương hiệu, tông xám, bo góc, font. Thử ở trang [Create](https://healing-ui.vercel.app/create).
- **Trợ năng:** bàn phím và trình đọc màn hình theo WAI-ARIA APG. Mọi trang được kiểm tự động ở mỗi pull request.

## Cài vào dự án

Cần React 19 và Tailwind CSS v4. Chạy từ Safari 16.4, Chrome và Edge 120, Firefox 128. Bắt đầu từ một dự án Next.js mới:

```bash
npx create-next-app@latest my-app --yes
```

Vào thư mục `my-app`, cài token, font và cấu hình bằng một lệnh:

```bash
npx shadcn@latest init https://healing-ui.vercel.app/r/base.json
```

Thêm component khi cần:

```bash
npx shadcn@latest add @healing/button
```

```tsx
import { Button } from "@/components/ui/button"

export default function Page() {
  return <Button>Thêm việc</Button>
}
```

Dự án đã dùng shadcn, dự án Vite, cách cài tay và cách lấy bản mới: xem trang [Installation](https://healing-ui.vercel.app/docs/installation). Có trang riêng cho [monorepo](https://healing-ui.vercel.app/docs/monorepo) và [dự án JavaScript](https://healing-ui.vercel.app/docs/javascript).

## Dùng với trợ lý AI

Skill hướng dẫn Claude Code, Cursor, Codex, Copilot chọn component, block, đọc đúng trang docs và cài mà không ghi đè mã đã sửa:

```bash
npx skills add hoanghuilinh/healing-ui
```

Mọi trang docs có bản Markdown (thêm `.md` vào cuối đường dẫn), mục lục ở [llms.txt](https://healing-ui.vercel.app/llms.txt). Cách nối Claude Code, Cursor, VS Code, Codex với registry: trang [AI assistants](https://healing-ui.vercel.app/docs/ai-assistants).

## Chạy trang docs ở máy

Cần Node 22.6 trở lên và pnpm.

```bash
git clone https://github.com/hoanghuilinh/healing-ui.git
```

```bash
cd healing-ui && pnpm install && pnpm dev
```

Rồi mở http://localhost:3000. Muốn xem tab Mã ở trang Blocks thì chạy thêm `pnpm registry:build` một lần.

| Thư mục | Nội dung |
| --- | --- |
| `registry/healing/ui`, `registry/healing/blocks` | Component và block, chính là mã được cài vào dự án của bạn |
| `registry/healing/lib`, `registry/healing/tokens` | Hàm dùng chung; token CSS sinh từ `tokens/*.json` |
| `src/app/(site)` | Các trang của website: docs, blocks, charts |
| `tests` | Test hành vi, trợ năng, ảnh so (Playwright) |
| `scripts` | Sinh token, bản Markdown của docs, kiểm quy tắc |

## Góp ý, sửa mã

Gặp lỗi hoặc thiếu gì thì mở một [issue](https://github.com/hoanghuilinh/healing-ui/issues/new/choose). Muốn sửa mã thì đọc [CONTRIBUTING.md](CONTRIBUTING.md): quy tắc, tệp nào ở đâu, lệnh cần chạy trước khi gửi pull request.

## License

[MIT](LICENSE). Dùng, sửa, phát hành lại tự do, chỉ cần giữ dòng bản quyền.
