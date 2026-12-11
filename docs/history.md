# History

Phần cũ chuyển từ `docs/HANDOFF.md`. Chưa có gì (11/12/2026).

## 11/12/2026: kế hoạch Giai đoạn 0 (đã làm xong, PR #1)


Mục tiêu: docs site trống chạy online trên Vercel, CI xanh. Không dựng component, không sinh token (để Giai đoạn 1).

| Bước | Lệnh hoặc việc | File tạo hoặc đổi |
|---|---|---|
| 0 | Kiểm phiên bản trước khi chạy: `pnpm dlx shadcn@latest --help`, `pnpm dlx shadcn@latest init --help` (CLI 4.24, Next 16.5, Tailwind 4.3, Base UI 1.9 ở npm ngày 11/12/2026) | |
| 1 | Dựng Next.js 16 (App Router, TypeScript, Tailwind v4, ESLint, `src/`, Turbopack) bằng shadcn CLI, chọn Base UI. Repo đã có `CLAUDE.md`, `docs/`: dựng ở thư mục tạm rồi chép vào để CLI không từ chối thư mục có sẵn file | `package.json`, `pnpm-lock.yaml`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `components.json`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `registry/healing/lib/utils.ts` (`cn`) |
| 2 | `pnpm remove lucide-react`; sửa `components.json` bỏ icon Lucide; `pnpm add @healing-icons/react next-themes` (`tw-animate-css` do shadcn init cài) | `package.json`, `components.json` |
| 3 | Sửa `components.json` và `tsconfig.json`: alias `@/registry`, `@/components`, `@/lib`; đường dẫn ui về `registry/healing/ui` | `components.json`, `tsconfig.json` |
| 4 | `package.json`: `engines.node >=22.6`, `packageManager` pnpm; script `dev`, `build`, `lint`, `typecheck` (`next typegen && tsc --noEmit`), `check` | `package.json`, `.nvmrc` (24) |
| 5 | Script kiểm tra A7 (hex, oklch, class màu Tailwind, lucide-react, dấu gạch ngang dài) | `scripts/check-rules.ts` |
| 6 | Khung docs site trống: layout có `next-themes` (`attribute="class"`), trang chủ, trang `/docs` rỗng, `CONTAINER` | `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/docs/page.tsx`, `src/lib/site.ts`, `src/components/ThemeProvider.tsx` |
| 7 | Test a11y tối thiểu: Playwright + `@axe-core/playwright` quét trang chủ, `/docs` (dùng Chromium có sẵn của máy cloud, không `playwright install`) | `tests/a11y.spec.ts`, `playwright.config.ts`, script `test:a11y` |
| 8 | Chạy `pnpm dev` một lần để Next 16 sinh `AGENTS.md`; đọc `node_modules/next/dist/docs/` phần App Router, static export | `AGENTS.md` |
| 9 | CI GitHub Actions: Node 24, `pnpm install --frozen-lockfile`, lint, typecheck, build, check-rules, test:a11y | `.github/workflows/ci.yml` |
| 10 | Thư mục rỗng giữ chỗ theo A4 | `registry/healing/tokens/.gitkeep`, `registry/healing/ui/.gitkeep`, `tokens/.gitkeep`, `tests/` |
| 11 | README ngắn (tiếng Anh): Healing UI là gì, lệnh chạy | `README.md` |
| 12 | Chạy `pnpm lint`, `pnpm typecheck`, `pnpm build`, `pnpm test:a11y`, check-rules ở máy cloud; commit, push nhánh `claude/giai-doan-0`, mở PR nháp | |
| 13 | Linh nối Vercel; Claude kiểm CI và preview qua REST API, CI xanh thì squash merge | |

