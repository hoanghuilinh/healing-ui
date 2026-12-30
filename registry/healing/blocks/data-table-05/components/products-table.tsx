"use client"

import * as React from "react"
import { flushSync } from "react-dom"
import ArmchairIcon from "@healing-icons/react/outline/armchair"
import BoxArchiveIcon from "@healing-icons/react/outline/box-archive"
import BoxIcon from "@healing-icons/react/outline/box"
import DeskLampIcon from "@healing-icons/react/outline/desk-lamp"
import DownloadIcon from "@healing-icons/react/outline/download"
import DuplicateIcon from "@healing-icons/react/outline/duplicate"
import PillowIcon from "@healing-icons/react/outline/pillow"
import PlantIcon from "@healing-icons/react/outline/plant"
import PlusIcon from "@healing-icons/react/outline/plus"
import Trash2Icon from "@healing-icons/react/outline/trash-2"

import { exportCsv } from "@/registry/healing/blocks/data-table-01/components/export-csv"
import { LEAD_COLUMN } from "@/registry/healing/blocks/data-table-01/components/lead-cell"
import { TableCard } from "@/registry/healing/blocks/data-table-01/components/table-card"
import { TableEmpty } from "@/registry/healing/blocks/data-table-01/components/table-empty"
import { RowMenu } from "@/registry/healing/blocks/data-table-03/components/row-menu"
import { HistoryBar } from "@/registry/healing/blocks/data-table-05/components/history-bar"
import {
  CategoryCell,
  StockCell,
  TagsCell,
} from "@/registry/healing/blocks/data-table-05/components/product-cells"
import {
  PRODUCTS,
  type Category,
  type Product,
} from "@/registry/healing/blocks/data-table-05/components/products"
import { useHistory } from "@/registry/healing/blocks/data-table-05/components/use-history"
import { plainDigits } from "@/registry/healing/lib/digits"
import { Button } from "@/registry/healing/ui/button"
import { MenuItem, MenuSeparator } from "@/registry/healing/ui/menu"
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/healing/ui/table"
import {
  TableCellInput,
  TableGrid,
} from "@/registry/healing/ui/table-cell-editor"
import { toast } from "@/registry/healing/ui/toast"

// Bảng sửa ngay tại ô (Figma Table cell editor): gõ thẳng vào ô, đi bằng mũi tên như bảng tính, mỗi lần đổi lưu ngay và hoàn tác được
// bằng nút hoặc Ctrl + Z. Màn hẹp: các cột sau cuộn ngang trong thẻ.

const ICONS: Record<Category, typeof BoxIcon> = {
  Seating: ArmchairIcon,
  Lighting: DeskLampIcon,
  Storage: BoxArchiveIcon,
  Textiles: PillowIcon,
  Decor: PlantIcon,
}

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})

/** "$1,249.50" và "1249.5" là một: chép giá từ nơi khác vào vẫn đọc được. */
const parsePrice = (text: string) =>
  Number(plainDigits(text).replace(/[$,\s]/g, "") || NaN)

const nameOf = (product: Product) => product.name || "untitled product"

const insertAt = <T,>(list: readonly T[], index: number, item: T) => [
  ...list.slice(0, index),
  item,
  ...list.slice(index),
]

const TOAST = "undo-delete"

export function ProductsTable() {
  const titleId = React.useId()
  const gridRef = React.useRef<HTMLTableElement>(null)
  const addRef = React.useRef<HTMLButtonElement>(null)
  const nextId = React.useRef(1001 + PRODUCTS.length)
  // Dữ liệu thật: trong change gửi hàng vừa đổi lên máy chủ; máy chủ từ chối thì undo() rồi báo bằng toast.error.
  const { value: products, change, ...history } = useHistory(PRODUCTS)

  function undo() {
    history.undo()
    toast.dismiss(TOAST)
  }
  function redo() {
    history.redo()
    toast.dismiss(TOAST)
  }

  function update(product: Product, patch: Partial<Product>, what: string) {
    change(
      (all) =>
        all.map((other) =>
          other.id === product.id ? { ...other, ...patch } : other
        ),
      `${what} of ${nameOf({ ...product, ...patch })}`
    )
  }

  /** Thêm một hàng rồi mở luôn ô tên để gõ. */
  function insert(index: number, product: Omit<Product, "id">, what: string) {
    const added = { ...product, id: `P-${nextId.current}` }
    nextId.current += 1
    flushSync(() => change((all) => insertAt(all, index, added), what))
    // Bấm từ menu thì mục menu còn lấy lại focus một lần khi xử lý xong: mở ô sau lúc đó.
    queueMicrotask(() =>
      gridRef.current?.tBodies[0]?.rows[index]?.querySelector("button")?.click()
    )
  }

  function add() {
    insert(
      0,
      {
        name: "",
        category: null,
        tags: [],
        stock: { store: 0, warehouse: 0 },
        price: null,
      },
      "new product"
    )
  }

  function remove(product: Product, index: number) {
    const name = nameOf(product)
    flushSync(() =>
      change(
        (all) => all.filter(({ id }) => id !== product.id),
        `${name} deleted`
      )
    )
    // Hàng cuối cùng mất thì bảng cũng mất: focus về nút thêm. Còn hàng thì TableGrid tự đưa focus sang hàng thế chỗ.
    if (products.length === 1) addRef.current?.focus()
    toast(`${name} deleted`, {
      id: TOAST,
      variant: "dark",
      icon: false,
      action: {
        label: "Undo",
        onClick: () =>
          change((all) => insertAt(all, index, product), `${name} restored`),
      },
    })
  }

  return (
    <div
      onKeyDown={(event) => {
        if (!(event.ctrlKey || event.metaKey) || event.altKey) return
        // Trong ô nhập thì để trình duyệt hoàn tác chữ đang gõ; phím từ menu, danh sách nổi lên theo cây React cũng bỏ qua.
        if (
          event.target instanceof HTMLInputElement ||
          !event.currentTarget.contains(event.target as Node)
        )
          return
        const key = event.key.toLowerCase()
        if (key !== "z" && key !== "y") return
        event.preventDefault()
        if (key === "y" || event.shiftKey) redo()
        else undo()
      }}
    >
      <TableCard
        titleId={titleId}
        title="Products"
        count={`${products.length} ${products.length === 1 ? "product" : "products"}`}
        description="Select a cell to edit it. Changes are saved as you go."
        actions={
          <>
            <Button
              size="sm"
              hierarchy="secondary"
              iconLeading={<DownloadIcon />}
              disabled={products.length === 0}
              onClick={() => exportProducts(products)}
            >
              Export
            </Button>
            <Button
              ref={addRef}
              size="sm"
              iconLeading={<PlusIcon />}
              onClick={add}
            >
              Add product
            </Button>
          </>
        }
      >
        {products.length === 0 ? (
          <TableEmpty
            title="No products yet"
            description="Add your first product to start the list."
          />
        ) : (
          <TableGrid
            ref={gridRef}
            size="sm"
            framed={false}
            aria-labelledby={titleId}
          >
            <TableHeader>
              <TableRow>
                {/* Không có cột checkbox: chữ cột đầu canh thẳng với tiêu đề thẻ. */}
                <TableHead className="tablet:ps-4xl">Product</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Tags</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead className="text-end">Price</TableHead>
                <TableHead className="w-0">
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product, index) => {
                const Icon = product.category
                  ? ICONS[product.category]
                  : BoxIcon
                const name = nameOf(product)
                return (
                  <TableRow key={product.id}>
                    <TableCellInput
                      rowHeader
                      className={`${LEAD_COLUMN} tablet:ps-4xl @2xl:min-w-57`}
                      title={product.name}
                      leading={
                        <span className="flex size-10 items-center justify-center rounded-md bg-tertiary text-fg-tertiary [&_svg]:size-5">
                          <Icon />
                        </span>
                      }
                      value={product.name}
                      description={product.id}
                      placeholder="Product name"
                      validate={(text) => (text ? undefined : "Enter a name.")}
                      onValueChange={(next) =>
                        update(product, { name: next }, "name")
                      }
                      inputProps={{ maxLength: 80 }}
                    />
                    <CategoryCell
                      label={`Category of ${name}`}
                      value={product.category}
                      onValueChange={(category) =>
                        update(product, { category }, "category")
                      }
                    />
                    <TagsCell
                      label={`Tags of ${name}`}
                      value={product.tags}
                      onValueChange={(tags) =>
                        update(product, { tags }, "tags")
                      }
                    />
                    <StockCell
                      label={`Stock of ${name}`}
                      value={product.stock}
                      onValueChange={(stock) =>
                        update(product, { stock }, "stock")
                      }
                    />
                    <TableCellInput
                      className="min-w-26 text-end font-normal tabular-nums"
                      value={product.price === null ? "" : `${product.price}`}
                      format={(text) => money.format(Number(text))}
                      placeholder="$0.00"
                      validate={(text) =>
                        parsePrice(text) >= 0
                          ? undefined
                          : "Enter a price like 24.90."
                      }
                      onValueChange={(text) =>
                        update(product, { price: parsePrice(text) }, "price")
                      }
                      inputProps={{ inputMode: "decimal" }}
                    />
                    <TableCell>
                      <RowMenu label={name}>
                        <MenuItem
                          onClick={() =>
                            insert(
                              index + 1,
                              {
                                ...product,
                                name: product.name && `${product.name} copy`,
                              },
                              `copy of ${name}`
                            )
                          }
                        >
                          <DuplicateIcon aria-hidden />
                          Duplicate
                        </MenuItem>
                        <MenuSeparator />
                        <MenuItem
                          tone="danger"
                          onClick={() => remove(product, index)}
                        >
                          <Trash2Icon aria-hidden />
                          Delete
                        </MenuItem>
                      </RowMenu>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </TableGrid>
        )}
        <HistoryBar
          message={history.message}
          canUndo={history.canUndo}
          canRedo={history.canRedo}
          onUndo={undo}
          onRedo={redo}
        />
      </TableCard>
    </div>
  )
}

function exportProducts(products: readonly Product[]) {
  exportCsv(
    "products.csv",
    products.map(({ id, name, category, tags, stock, price }) => ({
      SKU: id,
      Product: name,
      Category: category ?? "",
      Tags: tags.join("; "),
      Store: stock.store,
      Warehouse: stock.warehouse,
      Price: price ?? "",
    }))
  )
}
