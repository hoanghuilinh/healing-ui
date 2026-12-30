import { readdirSync, readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { join } from "node:path"

import { expect, test } from "@playwright/test"

import { loadInstalled } from "../scripts/lib/class-css"

// buttonVariants, badgeVariants… được gắn thẳng lên thẻ a như ở shadcn: <a className={buttonVariants({ … })}>.
// Khi đó không có cn gộp class, nên hai class cùng đặt một thứ thì class đứng sau trong file CSS thắng, có thể là class sai.
const root = process.cwd()
const UI = join(root, "registry/healing/ui")
const load = createRequire(join(root, "tests/variant-classes.spec.ts"))

type Props = Record<string, string | boolean>
type Config = { variants?: Record<string, Record<string, unknown>> }

/** Nạp các file có cva; ghi lại cấu hình của từng file để biết có những giá trị nào. */
function exported() {
  const id = load.resolve("class-variance-authority")
  const real = load(id) as { cva: (base: unknown, config?: Config) => unknown }
  const cached = load.cache[id]!
  let configs: Config[] = []
  cached.exports = {
    ...real,
    cva: (base: unknown, config: Config = {}) => {
      configs.push(config)
      return real.cva(base, config)
    },
  }
  const found: {
    name: string
    run: (props: Props) => string
    combos: Props[]
  }[] = []
  for (const file of readdirSync(UI)) {
    if (!readFileSync(join(UI, file), "utf8").includes("= cva(")) continue
    configs = []
    const all = load(join(UI, file)) as Record<string, unknown>
    let combos: Props[] = [{}]
    for (const [key, values] of configs.flatMap((c) =>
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
  cached.exports = real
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
