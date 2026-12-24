// Dữ liệu mẫu cho bảng sản phẩm: thay bằng dữ liệu thật, giữ kiểu Product.

export const CATEGORIES = [
  "Seating",
  "Lighting",
  "Storage",
  "Textiles",
  "Decor",
] as const
export type Category = (typeof CATEGORIES)[number]

export const TAGS = [
  "New",
  "Bestseller",
  "Sale",
  "Handmade",
  "Recycled",
  "Limited",
] as const
export type Tag = (typeof TAGS)[number]

/** Số lượng còn ở cửa hàng và ở kho. */
export type Stock = { store: number; warehouse: number }

export type Product = {
  /** Mã hàng, không sửa được. */
  id: string
  name: string
  category: Category | null
  tags: Tag[]
  stock: Stock
  /** null: hàng mới thêm, chưa có giá. */
  price: number | null
}

function product(
  id: string,
  name: string,
  category: Category,
  tags: Tag[],
  [store, warehouse]: [number, number],
  price: number
): Product {
  return { id, name, category, tags, stock: { store, warehouse }, price }
}

export const PRODUCTS: readonly Product[] = [
  product(
    "P-1001",
    "Oak lounge chair",
    "Seating",
    ["Bestseller", "Handmade"],
    [4, 22],
    389
  ),
  product("P-1002", "Linen sofa", "Seating", ["New"], [1, 6], 1249),
  product(
    "P-1003",
    "Folding stool",
    "Seating",
    ["Sale", "Recycled"],
    [18, 64],
    45.5
  ),
  product("P-1004", "Arc floor lamp", "Lighting", ["Bestseller"], [6, 31], 179),
  product(
    "P-1005",
    "Paper pendant light",
    "Lighting",
    ["New", "Handmade", "Limited"],
    [3, 0],
    96
  ),
  product("P-1006", "Open wall shelf", "Storage", [], [9, 40], 72),
  product(
    "P-1007",
    "Rattan basket set",
    "Storage",
    ["Sale", "Handmade", "Recycled"],
    [14, 52],
    38.9
  ),
  product(
    "P-1008",
    "Wool throw blanket",
    "Textiles",
    ["Bestseller"],
    [12, 75],
    84
  ),
  product(
    "P-1009",
    "Linen cushion cover",
    "Textiles",
    ["Sale"],
    [25, 120],
    24.9
  ),
  product("P-1010", "Ceramic planter", "Decor", ["New"], [0, 18], 32),
]
