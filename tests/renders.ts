import type { Page } from "@playwright/test"

// Đếm phần tử nào bị React vẽ lại, đọc từ chỗ React dành sẵn cho React DevTools (bản production cũng có). Gọi trước page.goto.

type Fiber = {
  type: unknown
  memoizedProps: Record<string, unknown> | null
  alternate: Fiber | null
  child: Fiber | null
  sibling: Fiber | null
}

/** Mỗi lần React ghi ra trang: có bao nhiêu phần tử mang data-slot này đã có từ trước mà bị vẽ lại. */
export async function watchRenders(page: Page, slot: string) {
  await page.addInitScript((slot) => {
    const commits: number[] = []
    const visit = (fiber: Fiber): number => {
      const before = fiber.alternate
      if (!before) return 0
      let count =
        typeof fiber.type === "string" &&
        fiber.memoizedProps?.["data-slot"] === slot &&
        fiber.memoizedProps !== before.memoizedProps
          ? 1
          : 0
      // Cả nhánh không đổi thì React giữ nguyên con của lần trước.
      if (fiber.child !== before.child)
        for (let child = fiber.child; child; child = child.sibling)
          count += visit(child)
      return count
    }
    Object.assign(window, {
      __commits: commits,
      __REACT_DEVTOOLS_GLOBAL_HOOK__: {
        renderers: new Map(),
        supportsFiber: true,
        inject: () => 1,
        checkDCE() {},
        onScheduleFiberRoot() {},
        onCommitFiberUnmount() {},
        onPostCommitFiberRoot() {},
        onCommitFiberRoot: (_id: number, root: { current: Fiber }) =>
          commits.push(visit(root.current)),
      },
    })
  }, slot)
  return {
    /** Các lần ghi kể từ lần gọi trước, mỗi lần một số. */
    take: () =>
      page.evaluate(() =>
        (window as unknown as { __commits: number[] }).__commits.splice(0)
      ),
  }
}
