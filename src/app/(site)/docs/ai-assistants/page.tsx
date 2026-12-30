import Link from "next/link"

import { DocList } from "@/components/ComponentDoc"
import { CodeBlock, PropsTable, Section } from "@/components/DocSection"
import { DocsPage } from "@/components/DocsPage"
import { PackageCommand } from "@/components/PackageCommand"
import { PageActions } from "@/components/PageActions"
import { ShadcnMap } from "@/components/ShadcnMap"
import { docMetadata } from "@/lib/page-metadata"
import { SHADCN_HABITS } from "@/lib/shadcn-habits"
import { REPO_URL, SITE_URL } from "@/lib/site"

export const metadata = docMetadata("/docs/ai-assistants")

const LINK = "text-brand-secondary underline underline-offset-2"

const C = ({ children }: { children: string }) => (
  <code className="font-mono text-primary">{children}</code>
)

const CLIENTS = [
  [
    "claude",
    "Claude Code. Ghi vào .mcp.json. Gõ /mcp để xem server đã chạy chưa.",
    "",
  ],
  [
    "cursor",
    "Cursor. Ghi vào .cursor/mcp.json. Bật server shadcn trong Settings nếu đang tắt.",
    "",
  ],
  ["vscode", "VS Code với GitHub Copilot. Ghi vào .vscode/mcp.json.", ""],
  ["opencode", "OpenCode. Ghi vào opencode.json.", ""],
  [
    "codex",
    "Codex. Lệnh in ra ba dòng để bạn chép vào ~/.codex/config.toml.",
    "",
  ],
] as const

const INSTRUCTIONS = `Giao diện dùng Healing UI, cài từ registry @healing.
Trước khi viết giao diện, đọc ${SITE_URL}/llms.txt
và trang .md của từng component sẽ dùng.`

const FILES = [
  [
    "/llms.txt",
    "Mục lục: cách cài, bảng quy ước bên dưới, link tới mọi trang.",
    "",
  ],
  [
    "/docs/components/date-picker.md",
    "Một trang docs: thêm .md vào cuối đường dẫn. Đủ Usage, mã của từng ví dụ, bảng props.",
    "",
  ],
  [
    "/blocks/log-in.md",
    "Block của một nhóm, kèm lệnh cài. Mọi nhóm trong một tệp: /blocks.md.",
    "",
  ],
] as const

export default function AiAssistantsPage() {
  return (
    <DocsPage
      path="/docs/ai-assistants"
      className="max-w-(--paragraph-max-width)"
    >
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">AI assistants</h1>
        <p className="text-lg text-tertiary">
          Để Claude Code, Cursor, Copilot, Codex viết đúng component ngay lần
          đầu: cài skill, rồi nối trợ lý với registry.
        </p>
        <PageActions />
      </header>

      <Section
        id="skill"
        title="Cài skill"
        note="Skill là một tệp hướng dẫn trợ lý tự mở khi bạn nhờ làm giao diện: chọn component, block nào, đọc trang docs nào, cài sao cho không mất mã bạn đã sửa."
      >
        <p className="text-sm text-secondary">
          Chạy ở thư mục gốc của dự án. Công cụ hỏi cài cho trợ lý nào: Claude
          Code, Cursor, Codex, GitHub Copilot, OpenCode và nhiều trợ lý khác.
        </p>
        <PackageCommand command="skills add hoanghuilinh/healing-ui" />
        <DocList>
          <li>
            Đọc trước nội dung:{" "}
            <a
              href={`${REPO_URL}/blob/main/skills/healing-ui/SKILL.md`}
              className={LINK}
            >
              SKILL.md
            </a>
            . Quy ước riêng thì viết vào file hướng dẫn của dự án, đừng sửa tệp
            này: bản mới sẽ ghi đè.
          </li>
          <li>
            Lấy bản mới: <C>npx skills update healing-ui</C>.
          </li>
          <li>
            Không lấy được từ GitHub:{" "}
            <C>npx skills add healing-ui.vercel.app</C> cài cùng skill đó từ
            website này.
          </li>
          <li>
            Cần Node 22.20 trở lên.{" "}
            <a href="https://github.com/vercel-labs/skills" className={LINK}>
              skills
            </a>{" "}
            là công cụ của Vercel, có gửi thống kê ẩn danh; đặt biến môi trường{" "}
            <C>DISABLE_TELEMETRY=1</C> để tắt.
          </li>
        </DocList>
      </Section>

      <Section
        id="mcp"
        title="Nối với registry (MCP)"
        note="Trợ lý tự tìm component, xem mã và cài vào dự án. Dùng MCP server có sẵn trong shadcn CLI, Healing UI không cần server riêng."
      >
        <p className="text-sm text-secondary">
          Dự án đã cài theo trang{" "}
          <Link href="/docs/installation" className={LINK}>
            Installation
          </Link>{" "}
          thì registry @healing có sẵn trong components.json. Chạy tiếp lệnh này
          ở thư mục gốc:
        </p>
        <PackageCommand command="shadcn@latest mcp init --client claude" />
        <PropsTable
          caption="Giá trị của --client"
          heads={["--client", "Trợ lý"]}
          rows={CLIENTS}
        />
        <p className="text-sm text-secondary">Mở lại trợ lý rồi thử một câu:</p>
        <DocList>
          <li>Registry @healing có những component nào để chọn ngày?</li>
          <li>Thêm Date picker của @healing vào form đặt lịch.</li>
          <li>Dựng trang đăng nhập bằng một block của @healing.</li>
        </DocList>
      </Section>

      <Section
        id="markdown"
        title="Docs dạng Markdown"
        note="Cùng nội dung với trang web, bỏ phần chỉ để nhìn. Mỗi lần phát hành đều sinh lại từ chính trang docs."
      >
        <PropsTable
          caption="Các file Markdown"
          heads={["Đường dẫn", "Nội dung"]}
          rows={FILES}
        />
        <p className="text-sm text-secondary">
          Không cài skill thì thêm đoạn này vào file hướng dẫn của dự án
          (CLAUDE.md, AGENTS.md hoặc .cursor/rules) để trợ lý luôn đọc trước khi
          viết:
        </p>
        <CodeBlock code={INSTRUCTIONS} />
      </Section>

      <Section
        id="habits"
        title="Quy ước khác shadcn"
        note="Trợ lý quen viết theo shadcn và Tailwind mặc định. Đây là những chỗ hay sai nhất khi dùng Healing UI."
      >
        <ShadcnMap
          caption="Quy ước khác shadcn và Tailwind mặc định"
          rows={SHADCN_HABITS}
        />
        <p className="text-sm text-secondary">
          Bảng đổi cách viết của từng component nằm ở mục Khác shadcn trên trang
          component đó.
        </p>
      </Section>
    </DocsPage>
  )
}
