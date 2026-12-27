import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { ready } from "./hydrated"
import { idProblems } from "./ids"
import { PAGES, THEMES } from "./pages"

type Violations = Awaited<ReturnType<AxeBuilder["analyze"]>>["violations"]

/**
 * Nhánh đang mở của Tree view có tay kéo: tên của nhánh là chữ trong hàng của nó, nhưng axe (luật còn thử nghiệm) tính cả chữ của
 * các mục con nằm trong cùng thẻ li nên báo tên không khớp chữ nhìn thấy. Mỗi mục con là một treeitem có tên riêng, và tên của
 * mục có tay kéo được kiểm ở tests/tree-move.spec.ts.
 */
function real(violations: Violations) {
  return violations
    .map((rule) =>
      rule.id === "label-content-name-mismatch"
        ? {
            ...rule,
            nodes: rule.nodes.filter(
              (node) =>
                !/^<li role="treeitem"[^>]* aria-expanded="true"/.test(
                  node.html
                )
            ),
          }
        : rule
    )
    .filter((rule) => rule.nodes.length > 0)
}

// Hơn 1.000 test độc lập, mỗi trang hai mode sáng, tối: chạy song song (fullyParallel ở playwright.config.ts).
for (const path of PAGES) {
  for (const theme of THEMES) {
    test(`axe: ${path} (${theme})`, async ({ page }) => {
      // /blocks/<nhóm> gồm các khung xem (iframe /view/<tên>). Mỗi /view/<tên> đã có test axe riêng trong PAGES, nên ở đây
      // chỉ quét khung chính (thẻ iframe vẫn được kiểm tên).
      const blocks = path.startsWith("/blocks/")
      await page.emulateMedia({ colorScheme: theme })
      await page.goto(path)
      await expect(page.locator("html")).toHaveClass(new RegExp(theme))
      // Base UI Field gắn aria-labelledby sau hydrate (docs/lessons.md): chờ trang tải xong mới quét, trang nặng mới không lỗi ngẫu nhiên.
      await ready(page)
      // options() ghi đè cả runOnly, nên phải gọi trước withTags (gọi sau thì axe chạy mọi luật, kể cả best-practice).
      const results = await new AxeBuilder({ page })
        .options(blocks ? { iframes: false } : {})
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze()
      expect(real(results.violations)).toEqual([])
      // axe bỏ qua id lặp và id không trỏ tới đâu. Id không đổi theo mode, quét một lần là đủ.
      if (theme === "light")
        await expect.poll(() => idProblems(page)).toEqual([])
    })
  }
}
