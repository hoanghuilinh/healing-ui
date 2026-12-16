// Lấy ảnh CI chụp (artifact visual-diff) làm ảnh gốc cho tests/visual.spec.ts.
// Ảnh gốc phải chụp trên máy CI: Chromium và font máy khác vẽ chữ lệch vài phần trăm điểm ảnh.
// Dùng: pnpm test:visual:from-ci <số PR hoặc run id>. Xem ảnh mới (git diff) trước khi commit.
import { execFileSync } from "node:child_process"
import { copyFileSync, mkdtempSync, readdirSync, statSync } from "node:fs"
import { tmpdir } from "node:os"
import { basename, join } from "node:path"

const REPO = "hoanghuilinh/healing-ui"
const SNAP = "tests/visual.spec.ts-snapshots"
const arg = process.argv[2]
if (!arg) throw new Error("Thiếu số PR hoặc run id")

const gh = (...a: string[]) =>
  execFileSync("gh", ["api", ...a], {
    encoding: "utf8",
    maxBuffer: 1 << 28,
  }).trim()

let runId = arg
if (arg.length < 7) {
  const sha = gh(`repos/${REPO}/pulls/${arg}`, "--jq", ".head.sha")
  runId = gh(
    `repos/${REPO}/actions/runs?head_sha=${sha}`,
    "--jq",
    '[.workflow_runs[] | select(.conclusion == "failure")][0].id'
  )
}
const artifact = gh(
  `repos/${REPO}/actions/runs/${runId}/artifacts`,
  "--jq",
  '.artifacts[] | select(.name == "visual-diff") | .id'
)
if (!artifact)
  throw new Error(
    `Run ${runId} không có artifact visual-diff (CI không đỏ ở test:visual?)`
  )

const dir = mkdtempSync(join(tmpdir(), "visual-"))
const zip = join(dir, "a.zip")
execFileSync("sh", [
  "-c",
  `gh api repos/${REPO}/actions/artifacts/${artifact}/zip > "${zip}"`,
])
execFileSync("unzip", ["-q", zip, "-d", join(dir, "x")])

const walk = (d: string): string[] =>
  readdirSync(d).flatMap((f) =>
    statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]
  )
const actual = walk(join(dir, "x")).filter((f) => f.endsWith("-actual.png"))
for (const f of actual) {
  const name = basename(f).replace("-actual.png", "-chromium-linux.png")
  copyFileSync(f, join(SNAP, name))
  console.log(`cập nhật ${name}`)
}
console.log(`${actual.length} ảnh từ run ${runId}`)
