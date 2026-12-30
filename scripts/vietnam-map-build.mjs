// Sinh dữ liệu cho hai bản đồ Việt Nam (vietnam-map-data.tsx, vietnam-province-data.tsx). Chỉ chạy lại khi địa giới đổi.
//   1. Tải vnm_admin1.geojson trong gói GeoJSON ở https://data.humdata.org/dataset/cod-ab-vnm
//   2. Ở một thư mục tạm ngoài repo: npm i topojson-server topojson-simplify topojson-client
//   3. node scripts/vietnam-map-build.mjs <vnm_admin1.geojson> <thư mục tạm>
//   4. npx prettier --write registry/healing/ui/vietnam-province-data.tsx, rồi chạy tests/vietnam-map.spec.ts
import { readFileSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { join, resolve } from "node:path"

const [source, tools] = process.argv.slice(2).map((path) => resolve(path))
if (!tools) throw new Error("Cần: node scripts/vietnam-map-build.mjs <vnm_admin1.geojson> <thư mục có topojson-*>")
const load = createRequire(join(tools, "index.js"))
const { topology } = load("topojson-server")
const { presimplify, simplify } = load("topojson-simplify")
const { feature, merge } = load("topojson-client")
const OUT = join(import.meta.dirname, "../registry/healing/ui")

const VERSION = "18/02/2026"
const SIMPLIFY = 0.1 // px², mức giản lược
const SMALLEST = 1 // px², đảo nhỏ hơn thì bỏ, trừ đảo đứng riêng
const ALONE = 3 // px, cách mọi hình khác từng này trở lên là đảo đứng riêng
const LEAST = 2 // km², đảo đứng riêng nhỏ hơn thì bỏ

// Mercator, khung 360 × 480 như Figma 17076:2905: 24.4 px mỗi độ kinh, Hà Nội ở (99.2, 112).
const RAD = Math.PI / 180
const mercator = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * RAD) / 2)) / RAD
const project = ([lng, lat]) => [99.2 + 24.4 * (lng - 105.8542), 112 - 24.4 * (mercator(lat) - mercator(21.0278))]
const each = (coordinates, fn) => (typeof coordinates[0] === "number" ? fn(coordinates) : coordinates.map((c) => each(c, fn)))
const polygons = ({ type, coordinates }) => (type === "Polygon" ? [coordinates] : coordinates)
const area = (ring) => Math.abs(ring.slice(1).reduce((sum, [x, y], i) => sum + ring[i][0] * y - x * ring[i][1], 0) / 2)
const km2 = (ring) =>
  Math.abs(
    ring.slice(1).reduce((sum, [x, y], i) => sum + (x - ring[i][0]) * RAD * (2 + Math.sin(ring[i][1] * RAD) + Math.sin(y * RAD)), 0) *
      (6371.0088 ** 2 / 2)
  )

const units = JSON.parse(readFileSync(source, "utf8"))
  .features.filter(({ properties }) => properties.adm1_pcode.startsWith("VNM"))
  .map(({ properties, geometry }) => ({
    // Mã nguồn của Khánh Hòa ghi nhầm 4221.
    code: properties.adm1_srcid === "4221" ? "56" : properties.adm1_srcid.replace("VN", ""),
    name: properties.adm1_name.normalize("NFC"),
    geometry,
  }))
  .sort((a, b) => a.code.localeCompare(b.code))
if (units.length !== 34 || units.some(({ code }) => !/^\d\d$/.test(code))) throw new Error("Dữ liệu không đủ 34 mã tỉnh, thành")

// Nguồn đặt quần đảo Thổ Chu lệch 28 km về phía tây: Hòn Nhạn, điểm A1 của đường cơ sở (9°15'0" B, 103°27'0" Đ), ở 103.199.
const thoChu = units.flatMap(({ geometry }) => polygons(geometry)).filter(([ring]) => ring.every(([x, y]) => x < 103.4 && y < 9.4))
if (thoChu.length !== 5) throw new Error("Quần đảo Thổ Chu trong nguồn đã đổi, xem lại phép dời")
for (const polygon of thoChu) each(polygon, (point) => (point[0] += 103.45 - 103.199))

const map = topology(
  {
    units: {
      type: "FeatureCollection",
      features: units.map(({ code, geometry }) => ({
        type: "Feature",
        id: code,
        properties: {},
        geometry: { type: geometry.type, coordinates: each(geometry.coordinates, project) },
      })),
    },
  },
  1e6
)
const simple = simplify(presimplify(map), SIMPLIFY)
const keep = (list) => list.sort((a, b) => area(b[0]) - area(a[0])).filter((p, i) => !i || area(p[0]) >= SMALLEST)
const shapes = new Map(feature(simple, simple.objects.units).features.map((f) => [f.id, keep(polygons(f.geometry))]))
const country = keep(merge(simple, simple.objects.units.geometries).coordinates)

// Đảo nhỏ đứng riêng: chấm tròn cùng diện tích, bán kính ít nhất 0.9 px.
const rings = [...shapes.values()].flat().map(([ring]) => ring)
const inside = (ring, x, y) =>
  ring.reduce((on, [ax, ay], i) => {
    const [bx, by] = ring.at(i - 1)
    return ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax ? !on : on
  }, false)
const dots = []
const islands = units.flatMap(({ code, geometry }) =>
  polygons(geometry).map(([ring]) => {
    const middle = (axis) => (Math.min(...ring.map((p) => p[axis])) + Math.max(...ring.map((p) => p[axis]))) / 2
    const [x, y] = project([middle(0), middle(1)])
    return { code, x, y, size: km2(ring) }
  })
)
for (const island of islands.filter(({ size }) => size >= LEAST).sort((a, b) => b.size - a.size)) {
  const { x, y } = island
  const far = ([px, py]) => Math.hypot(px - x, py - y) >= ALONE
  if (rings.every((ring) => !inside(ring, x, y) && ring.every(far)) && dots.every((dot) => far([dot.x, dot.y]))) dots.push(island)
}

// Đường vẽ SVG, đơn vị 1/10 px, toạ độ tương đối để gọn.
const signed = (n) => (n < 0 ? `${n}` : ` ${n}`)
const outline = (ring) => {
  const points = ring
    .map((point) => point.map((n) => Math.round(n * 10)))
    .filter(([x, y], i, all) => !i || x !== all[i - 1][0] || y !== all[i - 1][1])
  const steps = points.slice(1, -1).map(([x, y], i) => signed(x - points[i][0]) + signed(y - points[i][1]))
  return `M${points[0].join(" ")}l${steps.join("").trim()}z`
}
const dot = ({ x, y, size }) => {
  const r = Math.max(9, Math.round(Math.sqrt(size / 19.2 / Math.PI) * 10))
  return `M${Math.round(x * 10) - r} ${Math.round(y * 10)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0-${2 * r} 0z`
}
const path = (list, points) => list.flat().map(outline).join("") + points.map(dot).join("")

// Đứng sau câu lệnh đầu tiên: lệnh cài của shadcn bỏ mọi chú thích đứng trước nó, mất luôn phần ghi nguồn.
const NOTE = `// Sinh bằng script, không sửa tay.
// Nguồn: Viet Nam - Subnational Administrative Boundaries (COD-AB), bản ${VERSION}, https://data.humdata.org/dataset/cod-ab-vnm
// của Cục Đo đạc, Bản đồ và Thông tin địa lý Việt Nam (Bộ Nông nghiệp và Môi trường), FAO và OCHA phát hành.
// Giấy phép CC BY 3.0 IGO, https://creativecommons.org/licenses/by/3.0/igo/: giữ phần ghi nguồn này khi chép tệp.
// Khác bản gốc: chiếu Mercator (24.4 px mỗi độ kinh trong khung 360 × 480, đơn vị 1/10 px), giản lược ${SIMPLIFY} px², bỏ đảo
// nhỏ sát bờ, đảo nhỏ đứng riêng vẽ thành chấm, đặt lại quần đảo Thổ Chu theo điểm A1 của đường cơ sở (bản gốc lệch 28 km về
// phía tây). Để minh hoạ số liệu, không dùng để xác định địa giới.
`
writeFileSync(
  join(OUT, "vietnam-map-data.tsx"),
  `const VIETNAM_LAND =
  // Đất liền và đảo, dùng chung cho hai bản đồ.
${NOTE.replace(/^\/\//gm, "  //")}  // Hoàng Sa và Trường Sa quá nhỏ ở tỉ lệ này nên vietnam-map-base vẽ bằng ký hiệu và tên, luôn hiện.
  "${path(country, dots)}"

export { VIETNAM_LAND }
`
)
writeFileSync(
  join(OUT, "vietnam-province-data.tsx"),
  `const VIETNAM_PROVINCES: readonly { code: string; name: string }[] = [
  // Mã và tên 34 tỉnh, thành từ 01/07/2025 (Quyết định 19/2025/QĐ-TTg). Dùng được cho cả ô chọn tỉnh.
${units.map(({ code, name }) => `  { code: "${code}", name: "${name}" },`).join("\n")}
]

// Đường viền từng tỉnh, thành theo mã.
${NOTE}const VIETNAM_PROVINCE_SHAPES: Readonly<Record<string, string>> = {
${units.map(({ code }) => `  "${code}": "${path(shapes.get(code), dots.filter((d) => d.code === code))}",`).join("\n")}
}

export { VIETNAM_PROVINCES, VIETNAM_PROVINCE_SHAPES }
`
)
console.log(`vietnam-map-build: ${units.length} tỉnh, thành, ${dots.length} đảo vẽ thành chấm`)
