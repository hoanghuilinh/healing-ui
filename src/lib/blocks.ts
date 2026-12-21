// Danh mục Blocks (giai đoạn 5, CLAUDE.md A10): khối ghép từ nhiều component, phát hành qua registry (type registry:block).
// Mỗi block: registry/healing/blocks/<name>/page.tsx (+ components/). Trang xem riêng /view/<name> (iframe của /blocks).
// Thêm block: thêm vào BLOCKS, BLOCK_PAGES trong src/app/view/[name]/page.tsx và registry.json.

export type BlockCategory = { slug: string; title: string }

export const BLOCK_CATEGORIES = [
  { slug: "authentication", title: "Authentication" },
  { slug: "application", title: "Application" },
  { slug: "marketing", title: "Marketing" },
  { slug: "error-pages", title: "Error pages" },
] as const satisfies readonly BlockCategory[]

export type Block = {
  name: string
  title: string
  description: string
  category: (typeof BLOCK_CATEGORIES)[number]["slug"]
  /** Node Figma nguồn. */
  figma: string
  /** File của block (đường dẫn trong repo), file đầu là trang. */
  files: readonly string[]
}

export const BLOCKS: readonly Block[] = [
  {
    name: "log-in-01",
    title: "Log in 01",
    description: "Trang đăng nhập đơn giản: logo, tab Sign up · Log in, email, mật khẩu, ghi nhớ, quên mật khẩu, đăng nhập Google, GitHub.",
    category: "authentication",
    figma: "1267:132039",
    files: ["registry/healing/blocks/log-in-01/page.tsx", "registry/healing/blocks/log-in-01/components/auth-form.tsx"],
  },
  {
    name: "log-in-02",
    title: "Log in 02",
    description: "Trang đăng nhập, form trong card tách khỏi đầu trang trên nền xám; mobile card tràn hai mép.",
    category: "authentication",
    figma: "1267:132073",
    files: ["registry/healing/blocks/log-in-02/page.tsx", "registry/healing/blocks/log-in-02/components/login-form.tsx"],
  },
  {
    name: "log-in-03",
    title: "Log in 03",
    description: "Trang đăng nhập, đầu trang và form chung một card trên nền xám; mobile bỏ card.",
    category: "authentication",
    figma: "1267:132090",
    files: ["registry/healing/blocks/log-in-03/page.tsx", "registry/healing/blocks/log-in-02/components/login-form.tsx"],
  },
  {
    name: "log-in-04",
    title: "Log in 04",
    description: "Trang đăng nhập bằng email (Continue with email) hoặc bốn nút mạng xã hội Google, GitHub, Facebook, Apple, ngăn bằng OR.",
    category: "authentication",
    figma: "1267:132032",
    files: [
      "registry/healing/blocks/log-in-04/page.tsx",
      "registry/healing/blocks/log-in-04/components/email-social-login.tsx",
      "registry/healing/blocks/log-in-02/components/login-form.tsx",
    ],
  },
  {
    name: "sign-up-01",
    title: "Sign up 01",
    description: "Trang đăng ký đơn giản: tên, email, mật khẩu có điều kiện, đăng ký Google, GitHub. Cùng form với Log in 01, mở sẵn tab Sign up.",
    category: "authentication",
    figma: "1277:1029",
    files: ["registry/healing/blocks/sign-up-01/page.tsx", "registry/healing/blocks/log-in-01/components/auth-form.tsx"],
  },
  {
    name: "forgot-password-01",
    title: "Forgot password 01",
    description: "Luồng quên mật khẩu 4 bước: nhập email, kiểm tra hộp thư, đặt mật khẩu mới có điều kiện, thành công. Bước mở từ link email: ?step=3.",
    category: "authentication",
    figma: "1269:1186",
    files: [
      "registry/healing/blocks/forgot-password-01/page.tsx",
      "registry/healing/blocks/forgot-password-01/components/forgot-password-flow.tsx",
    ],
  },
  {
    name: "email-verification-01",
    title: "Email verification 01",
    description: "Luồng xác minh email 3 bước: kiểm tra hộp thư, nhập mã 4 số (Input OTP), đã xác minh. Mở thẳng bước: ?step=2.",
    category: "authentication",
    figma: "1269:2058",
    files: [
      "registry/healing/blocks/email-verification-01/page.tsx",
      "registry/healing/blocks/email-verification-01/components/email-verification-flow.tsx",
    ],
  },
  {
    name: "not-found-01",
    title: "404 01",
    description: "Trang 404 đơn giản: nhãn 404 error, tiêu đề lớn, mô tả, nút Go back và Take me home. Cài vào app/not-found.tsx.",
    category: "error-pages",
    figma: "1607:263544",
    files: ["registry/healing/blocks/not-found-01/page.tsx", "registry/healing/blocks/not-found-01/components/not-found-section.tsx"],
  },
  {
    name: "not-found-02",
    title: "404 02",
    description: "Trang 404 có nhãn Badge, nút Go back và Go home, ba link gợi ý (tài liệu, blog, hỗ trợ) kèm mô tả.",
    category: "error-pages",
    figma: "1607:263544",
    files: ["registry/healing/blocks/not-found-02/page.tsx", "registry/healing/blocks/not-found-02/components/not-found-links.tsx"],
  },
  {
    name: "app-shell-01",
    title: "App shell 01",
    description: "Khung ứng dụng: thanh bên (logo, ô tìm, menu có nhóm con, thẻ dung lượng, thẻ tài khoản), App header (breadcrumb, tìm, thông báo, avatar), Page header, nội dung. Mobile: thanh bên thành ngăn kéo.",
    category: "application",
    figma: "19136:1355",
    files: [
      "registry/healing/blocks/app-shell-01/page.tsx",
      "registry/healing/blocks/app-shell-01/components/app-sidebar.tsx",
      "registry/healing/blocks/app-shell-01/components/app-header.tsx",
    ],
  },
  {
    name: "settings-01",
    title: "Settings 01",
    description: "Trang cài đặt trong khung app-shell-01: Tabs dọc, mục Profile (ảnh, họ tên, vùng, giới thiệu) và Notifications với Switch, nhóm Checkbox, nhóm Radio có mô tả, mục Integrations (tìm app, Switch card bật tắt), mục Billing (thẻ gói giá, thẻ thanh toán, lịch sử hoá đơn), mục Security (đổi mật khẩu có thước độ mạnh, xác thực hai bước, phiên đăng nhập), nút Cancel, Save changes.",
    category: "application",
    figma: "17152:5001",
    files: [
      "registry/healing/blocks/settings-01/page.tsx",
      "registry/healing/blocks/settings-01/components/billing-settings.tsx",
      "registry/healing/blocks/settings-01/components/payment-logos.ts",
      "registry/healing/blocks/settings-01/components/integration-settings.tsx",
      "registry/healing/blocks/settings-01/components/notification-settings.tsx",
      "registry/healing/blocks/settings-01/components/profile-settings.tsx",
      "registry/healing/blocks/settings-01/components/security-settings.tsx",
      "registry/healing/blocks/settings-01/components/settings-row.tsx",
      "registry/healing/blocks/app-shell-01/components/app-sidebar.tsx",
      "registry/healing/blocks/app-shell-01/components/app-header.tsx",
    ],
  },
  {
    name: "dashboard-01",
    title: "Dashboard 01",
    description: "Bảng điều khiển trong khung app-shell-01: Page header có avatar, bốn thẻ số liệu (Metric), bảng hoá đơn chọn được hàng, có phân trang. Chưa có hàng biểu đồ.",
    category: "application",
    figma: "17152:5002",
    files: [
      "registry/healing/blocks/dashboard-01/page.tsx",
      "registry/healing/blocks/dashboard-01/components/metric-cards.tsx",
      "registry/healing/blocks/dashboard-01/components/recent-invoices.tsx",
      "registry/healing/blocks/app-shell-01/components/app-sidebar.tsx",
      "registry/healing/blocks/app-shell-01/components/app-header.tsx",
    ],
  },
  {
    name: "cta-01",
    title: "CTA 01",
    description: "Section kêu gọi hành động chữ giữa: tiêu đề, mô tả, nút Learn more và Get started; theme default và brand.",
    category: "marketing",
    figma: "1365:198734",
    files: ["registry/healing/blocks/cta-01/page.tsx", "registry/healing/blocks/cta-01/components/cta-section.tsx"],
  },
  {
    name: "cta-02",
    title: "CTA 02",
    description: "Section kêu gọi hành động dạng thẻ: chữ trái, hai nút phải (mobile xếp dọc); theme default và brand.",
    category: "marketing",
    figma: "1365:198734",
    files: ["registry/healing/blocks/cta-02/page.tsx", "registry/healing/blocks/cta-02/components/cta-card.tsx"],
  },
  {
    name: "faq-01",
    title: "FAQ 01",
    description: "Section hỏi đáp: tiêu đề giữa, 6 câu hỏi mở đóng (cộng, trừ), thẻ liên hệ có avatar và nút Get in touch; theme default và brand.",
    category: "marketing",
    figma: "1360:3728",
    files: ["registry/healing/blocks/faq-01/page.tsx", "registry/healing/blocks/faq-01/components/faq-section.tsx"],
  },
  {
    name: "newsletter-01",
    title: "Newsletter 01",
    description: "Section mời đăng ký bản tin chữ giữa: tiêu đề, mô tả, ô email có dòng chính sách và nút Subscribe; theme default và brand.",
    category: "marketing",
    figma: "1365:208633",
    files: ["registry/healing/blocks/newsletter-01/page.tsx", "registry/healing/blocks/newsletter-01/components/newsletter-section.tsx"],
  },
  {
    name: "newsletter-02",
    title: "Newsletter 02",
    description: "Section mời đăng ký bản tin dạng thẻ: chữ trái, ô email và nút phải (mobile xếp dọc); theme default và brand.",
    category: "marketing",
    figma: "1365:208633",
    files: ["registry/healing/blocks/newsletter-02/page.tsx", "registry/healing/blocks/newsletter-02/components/newsletter-card.tsx"],
  },
  {
    name: "metrics-01",
    title: "Metrics 01",
    description: "Section số liệu nổi bật: Featured icon, tiêu đề, 4 số liệu có vạch nhấn và link; theme default và brand.",
    category: "marketing",
    figma: "1369:702",
    files: ["registry/healing/blocks/metrics-01/page.tsx", "registry/healing/blocks/metrics-01/components/metrics-section.tsx"],
  },
  {
    name: "header-01",
    title: "Header 01",
    description: "Phần đầu trang con chữ giữa: subheading, tiêu đề h1, mô tả, nút Chat to sales và Get started; theme default và brand.",
    category: "marketing",
    figma: "1322:1923",
    files: ["registry/healing/blocks/header-01/page.tsx", "registry/healing/blocks/header-01/components/header-section-header-01.tsx"],
  },
  {
    name: "header-02",
    title: "Header 02",
    description: "Phần đầu trang con canh trái có ô tìm (trang Blog, Help); theme default và brand.",
    category: "marketing",
    figma: "1322:1923",
    files: ["registry/healing/blocks/header-02/page.tsx", "registry/healing/blocks/header-02/components/header-section-header-02.tsx"],
  },
  {
    name: "contact-01",
    title: "Contact 01",
    description: "Section liên hệ: tiêu đề giữa, ba kênh (Email, Office, Phone) có Featured icon và link; theme default và brand.",
    category: "marketing",
    figma: "1438:267698",
    files: ["registry/healing/blocks/contact-01/page.tsx", "registry/healing/blocks/contact-01/components/contact-section.tsx"],
  },
  {
    name: "contact-02",
    title: "Contact 02",
    description: "Section form liên hệ: họ tên, email, số điện thoại có mã vùng, lời nhắn có bộ đếm, đồng ý chính sách, nút Send message.",
    category: "marketing",
    figma: "1438:267698",
    files: ["registry/healing/blocks/contact-02/page.tsx", "registry/healing/blocks/contact-02/components/contact-form-section.tsx"],
  },
  {
    name: "footer-01",
    title: "Footer 01",
    description: "Chân trang website: 6 cột liên kết, logo và dòng bản quyền; mobile 3 cột; theme default và brand.",
    category: "marketing",
    figma: "1517:334473",
    files: ["registry/healing/blocks/footer-01/page.tsx", "registry/healing/blocks/footer-01/components/site-footer.tsx"],
  },
  {
    name: "features-01",
    title: "Features 01",
    description: "Section tính năng: tiêu đề giữa, 6 tính năng có Featured icon xếp 3 cột (mobile 1 cột); theme default và brand.",
    category: "marketing",
    figma: "1344:104",
    files: ["registry/healing/blocks/features-01/page.tsx", "registry/healing/blocks/features-01/components/features-section.tsx"],
  },
  {
    name: "pricing-01",
    title: "Pricing 01",
    description: "Section bảng giá: tiêu đề trái, ba thẻ gói (icon, tên, giá, 5 tính năng có dấu tích, nút Get started); mobile xếp dọc.",
    category: "marketing",
    figma: "1394:207156",
    files: ["registry/healing/blocks/pricing-01/page.tsx", "registry/healing/blocks/pricing-01/components/pricing-section.tsx"],
  },
  {
    name: "testimonial-01",
    title: "Testimonial 01",
    description: "Section cảm nhận khách hàng: trích dẫn lớn chữ giữa, avatar, tên, chức danh, 5 sao, chấm chuyển trích dẫn; theme default và brand.",
    category: "marketing",
    figma: "1377:11884",
    files: ["registry/healing/blocks/testimonial-01/page.tsx", "registry/healing/blocks/testimonial-01/components/testimonial-section.tsx"],
  },
  {
    name: "team-01",
    title: "Team 01",
    description: "Section đội ngũ: đầu trang chữ trái với hai nút, 6 thành viên có avatar, chức danh, giới thiệu và link mạng xã hội; mobile xếp dọc.",
    category: "marketing",
    figma: "1497:249247",
    files: ["registry/healing/blocks/team-01/page.tsx", "registry/healing/blocks/team-01/components/team-section.tsx"],
  },
  {
    name: "blog-01",
    title: "Blog 01",
    description: "Section blog: đầu trang chữ trái, nút xem tất cả, 3 thẻ bài viết (ảnh, chủ đề, tiêu đề, tóm tắt, tác giả); mobile 1 cột.",
    category: "marketing",
    figma: "1398:5920",
    files: ["registry/healing/blocks/blog-01/page.tsx", "registry/healing/blocks/blog-01/components/blog-section.tsx"],
  },
  {
    name: "hero-01",
    title: "Hero 01",
    description: "Hero đầu trang: Badge group, tiêu đề h1, mô tả, ô email và nút bên trái, ảnh tràn mép bên phải; mobile xếp dọc.",
    category: "marketing",
    figma: "1316:3622",
    files: ["registry/healing/blocks/hero-01/page.tsx", "registry/healing/blocks/hero-01/components/hero-section.tsx"],
  },
  {
    name: "social-proof-01",
    title: "Social proof 01",
    description: "Dải logo khách hàng: câu dẫn giữa và 6 logo công ty mẫu (mobile xuống dòng); theme default và brand.",
    category: "marketing",
    figma: "1294:161217",
    files: [
      "registry/healing/blocks/social-proof-01/page.tsx",
      "registry/healing/blocks/social-proof-01/components/social-proof-section.tsx",
      "registry/healing/blocks/social-proof-01/components/company-logos.ts",
    ],
  },
  {
    name: "navbar-01",
    title: "Navbar 01",
    description: "Thanh điều hướng website: logo, menu thả xuống (Navigation menu), Log in, Sign up; dưới desktop có nút mở khung menu với menu con và link phụ.",
    category: "marketing",
    figma: "1288:26576",
    files: ["registry/healing/blocks/navbar-01/page.tsx", "registry/healing/blocks/navbar-01/components/site-header.tsx"],
  },
  {
    name: "careers-01",
    title: "Careers 01",
    description: "Section tuyển dụng: đầu trang chữ trái, 6 vị trí (tên, phòng ban, mô tả, địa điểm, hình thức) xếp 2 cột; theme default và brand.",
    category: "marketing",
    figma: "1507:252424",
    files: ["registry/healing/blocks/careers-01/page.tsx", "registry/healing/blocks/careers-01/components/careers-section.tsx"],
  },
  {
    name: "content-01",
    title: "Content 01",
    description: "Section nội dung: Featured icon, tiêu đề, mô tả bên trái; bài viết (đoạn văn, tiêu đề mục) bên phải; dưới desktop xếp dọc.",
    category: "marketing",
    figma: "1431:222569",
    files: ["registry/healing/blocks/content-01/page.tsx", "registry/healing/blocks/content-01/components/content-section.tsx"],
  },
]

/** Trang xem riêng của mọi block (test a11y, ảnh chụp). */
export const BLOCK_VIEW_PAGES = BLOCKS.map((b) => `/view/${b.name}`)
