import { readdirSync, readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { join } from "node:path"

import { expect, test } from "@playwright/test"

import { loadInstalled } from "../scripts/lib/class-css"
// Không dùng createRequire cho tệp của kho: Playwright nhớ bản đã dịch theo tên tệp, bài thử khác cùng lượt đã import
// tệp đó dạng ESM thì require nhận lại đúng bản ESM ấy và báo lỗi cú pháp.
import { load, replaced } from "../scripts/lib/docs/load"

// buttonVariants, badgeVariants… được gắn thẳng lên thẻ a như ở shadcn: <a className={buttonVariants({ … })}>.
// Khi đó không có cn gộp class, nên hai class cùng đặt một thứ thì class đứng sau trong file CSS thắng, có thể là class sai.
const root = process.cwd()
const UI = join(root, "registry/healing/ui")

type Props = Record<string, string | boolean>
type Config = { variants?: Record<string, Record<string, unknown>> }

/** Mọi hàm …Variants, …Style cùng mọi bộ giá trị của nó: cấu hình lấy từ các lệnh cva nằm trong chính tệp đó. */
function exported() {
  const real = createRequire(join(root, "package.json"))(
    "class-variance-authority"
  ) as { cva: (base: unknown, config?: Config) => unknown }
  const configs = new Map<string, Config[]>()
  replaced.set("class-variance-authority", (file) => ({
    ...real,
    cva: (base: unknown, config: Config = {}) => {
      configs.set(file, [...(configs.get(file) ?? []), config])
      return real.cva(base, config)
    },
  }))
  const found: {
    name: string
    run: (props: Props) => string
    combos: Props[]
  }[] = []
  for (const name of readdirSync(UI)) {
    const file = join(UI, name)
    if (!readFileSync(file, "utf8").includes("= cva(")) continue
    const all = load(file)
    let combos: Props[] = [{}]
    for (const [key, values] of (configs.get(file) ?? []).flatMap((c) =>
      Object.entries(c.variants ?? {})
    ))
      combos = combos.flatMap((c) =>
        Object.keys(values).map((v) => ({
          ...c,
          [key]: v === "true" ? true : v === "false" ? false : v,
        }))
      )
    for (const [name, value] of Object.entries(all))
      if (/(Variants|Style)$/.test(name))
        found.push({ name, run: value as (props: Props) => string, combos })
  }
  return found
}

test(
  "hàm …Variants gắn thẳng lên thẻ, không qua cn, vẫn ra đúng class",
  { tag: "@chromium" },
  async () => {
    const { cn } = load(join(root, "registry/healing/lib/utils.ts")) as {
      cn: (...c: string[]) => string
    }
    const design = await loadInstalled(root)
    const wrong: string[] = []
    const functions = exported()
    expect(functions.length).toBeGreaterThan(20)
    for (const { name, run, combos } of functions)
      for (const props of combos) {
        const classes = [...new Set(run(props).split(/\s+/).filter(Boolean))]
        const kept = cn(classes.join(" ")).split(" ")
        for (const lost of classes.filter((c) => !kept.includes(c))) {
          const winners = kept.filter((c) => cn(lost, c) === c)
          const order = new Map(design.getClassOrder([lost, ...winners]))
          for (const w of winners)
            if ((order.get(lost) ?? 0n) > (order.get(w) ?? 0n))
              wrong.push(
                `${name}(${JSON.stringify(props)}): ${lost} thắng ${w}`
              )
        }
      }
    expect([...new Set(wrong)]).toEqual([])
  }
)
