# Healing UI

Component library built from the Figma file "[HL] Design System", so developers and designers share one source.
Stack: Next.js 16, React 19, Tailwind CSS v4, Base UI, shadcn registry (`@healing`), icons from `@healing-icons/react`.

## Commands

```bash
pnpm install
pnpm dev          # docs site at http://localhost:3000
pnpm check        # rules, lint, typecheck, build, a11y
```

## Tiến độ

- Trang tổng quan (lộ trình, chuỗi việc, việc chờ duyệt): https://claude.ai/artifact/18SMkb6EUTBHC6xuL3BY53
- Chi tiết: `docs/HANDOFF.md`; chuỗi PR đang chạy: `docs/progress.md`.

## Xem trên máy (localhost)

Cần Node 22.6 trở lên và pnpm (`npm install -g pnpm`). Lần đầu:

```bash
git clone https://github.com/hoanghuilinh/healing-ui
cd healing-ui
pnpm install
pnpm dev
```

Mở http://localhost:3000. Xem một nhánh đang làm (ví dụ `claude/button-docs`): `git fetch` rồi `git checkout <tên nhánh>`, `pnpm install`, `pnpm dev`. Lần sau: `git pull`, `pnpm dev`. Deploy preview Vercel cho nhánh `claude/*` đang tắt (CLAUDE.md A8).

Project rules: `CLAUDE.md`. Status and next steps: `docs/HANDOFF.md`.

## License

MIT (`LICENSE`). Dùng, sửa, phát hành lại tự do, chỉ cần giữ dòng bản quyền.
