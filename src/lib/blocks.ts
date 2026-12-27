// Danh mục Blocks (giai đoạn 5, CLAUDE.md A10): khối ghép từ nhiều component, phát hành qua registry (type registry:block).
// Mỗi block: registry/healing/blocks/<name>/page.tsx (+ components/). Trang xem riêng /view/<name> (iframe của /blocks).
// Thêm block: thêm vào BLOCKS, registry.json rồi chạy pnpm blocks:views (sinh trang xem riêng).

export type BlockCategory = { slug: string; title: string }

export const BLOCK_CATEGORIES = [
  { slug: "authentication", title: "Authentication" },
  { slug: "application", title: "Application" },
  { slug: "marketing", title: "Marketing" },
  { slug: "error-pages", title: "Error pages" },
  { slug: "email", title: "Email" },
] as const satisfies readonly BlockCategory[]

export type Block = {
  name: string
  title: string
  description: string
  category: (typeof BLOCK_CATEGORIES)[number]["slug"]
  /** Node Figma nguồn. */
  figma: string
}

/**
 * Block là cả một trang (đăng nhập, trang lỗi, khung ứng dụng) thì gốc của nó là <main>. Khối là một phần của trang thì không, vì trang
 * chứa nó mới có main.
 */
export function isFullPage(block: Pick<Block, "name" | "category">) {
  return (
    block.category === "authentication" ||
    block.category === "error-pages" ||
    /^(app-shell|app-header|settings|dashboard|sidebar)-\d/.test(block.name)
  )
}

export const BLOCKS: readonly Block[] = [
  {
    name: "log-in-01",
    title: "Log in 01",
    description:
      "Trang đăng nhập đơn giản: logo, tab Sign up · Log in, email, mật khẩu, ghi nhớ, quên mật khẩu, đăng nhập Google, GitHub.",
    category: "authentication",
    figma: "1267:132039",
  },
  {
    name: "log-in-02",
    title: "Log in 02",
    description:
      "Trang đăng nhập, form trong card tách khỏi đầu trang trên nền xám; mobile card tràn hai mép.",
    category: "authentication",
    figma: "1267:132073",
  },
  {
    name: "log-in-03",
    title: "Log in 03",
    description:
      "Trang đăng nhập, đầu trang và form chung một card trên nền xám; mobile bỏ card.",
    category: "authentication",
    figma: "1267:132090",
  },
  {
    name: "log-in-04",
    title: "Log in 04",
    description:
      "Trang đăng nhập bằng email (Continue with email) hoặc bốn nút mạng xã hội Google, GitHub, Facebook, Apple, ngăn bằng OR.",
    category: "authentication",
    figma: "1267:132032",
  },
  {
    name: "log-in-05",
    title: "Log in 05",
    description:
      "Trang đăng nhập tối giản: logo có chữ, email và mật khẩu bắt buộc, cuối là Sign up và Forgot password.",
    category: "authentication",
    figma: "1267:132056",
  },
  {
    name: "log-in-06",
    title: "Log in 06",
    description:
      "Trang đăng nhập ưu tiên mạng xã hội: Google, GitHub trước, ngăn bằng đường kẻ, rồi email; link SAML SSO.",
    category: "authentication",
    figma: "1267:132018",
  },
  {
    name: "log-in-07",
    title: "Log in 07",
    description:
      "Trang đăng nhập có thanh trên (logo, Sign up), Tabs Sign up · Log in kiểu track, link SAML SSO.",
    category: "authentication",
    figma: "1267:132107",
  },
  {
    name: "log-in-08",
    title: "Log in 08",
    description:
      "Trang đăng nhập có hình mây và biểu tượng đăng nhập thay logo, form như Log in 02.",
    category: "authentication",
    figma: "1267:132124",
  },
  {
    name: "log-in-09",
    title: "Log in 09",
    description:
      "Trang đăng nhập chia đôi: form bên trái, ảnh bên phải; dưới 1024 chỉ còn form.",
    category: "authentication",
    figma: "1267:132187",
  },
  {
    name: "log-in-10",
    title: "Log in 10",
    description:
      "Trang đăng nhập chia đôi: trích dẫn khách hàng (ảnh đại diện, 5 sao) bên trái, form bên phải.",
    category: "authentication",
    figma: "1267:132307",
  },
  {
    name: "log-in-11",
    title: "Log in 11",
    description:
      "Trang đăng nhập chia đôi: ảnh bo góc trái có trích dẫn chữ trắng và nút chuyển trích dẫn.",
    category: "authentication",
    figma: "1267:132204",
  },
  {
    name: "log-in-12",
    title: "Log in 12",
    description:
      "Trang đăng nhập chia đôi: ảnh có thẻ trích dẫn nổi ở đáy, nút chuyển trích dẫn.",
    category: "authentication",
    figma: "1375:200346",
  },
  {
    name: "log-in-13",
    title: "Log in 13",
    description:
      "Trang đăng nhập chia đôi: ảnh bo 20 cách mép 24, khung trích dẫn trải ngang ở đáy.",
    category: "authentication",
    figma: "5024:375839",
  },
  {
    name: "log-in-14",
    title: "Log in 14",
    description:
      "Trang đăng nhập chia đôi: form bên trái, carousel giới thiệu sản phẩm trên nền brand bên phải.",
    category: "authentication",
    figma: "1267:132141",
  },
  {
    name: "log-in-15",
    title: "Log in 15",
    description:
      "Trang đăng nhập chia đôi: form bên trái, dashboard mẫu trong khung màn hình tràn mép phải.",
    category: "authentication",
    figma: "1267:132170",
  },
  {
    name: "log-in-16",
    title: "Log in 16",
    description:
      "Trang đăng nhập chia đôi: form bên trái, trích dẫn khách hàng và dashboard mẫu bên phải.",
    category: "authentication",
    figma: "3296:437522",
  },
  {
    name: "sign-up-01",
    title: "Sign up 01",
    description:
      "Trang đăng ký đơn giản: tên, email, mật khẩu có điều kiện, đăng ký Google, GitHub. Cùng form với Log in 01, mở sẵn tab Sign up.",
    category: "authentication",
    figma: "1277:1029",
  },
  {
    name: "sign-up-02",
    title: "Sign up 02",
    description:
      "Trang đăng ký, form tên, email, mật khẩu trong card tách khỏi đầu trang, nền xám.",
    category: "authentication",
    figma: "1277:863",
  },
  {
    name: "sign-up-03",
    title: "Sign up 03",
    description:
      "Trang đăng ký, đầu trang và form chung một card; tên và email bắt buộc.",
    category: "authentication",
    figma: "1277:818",
  },
  {
    name: "sign-up-04",
    title: "Sign up 04",
    description:
      "Trang đăng ký có thanh trên (logo, Log in), Tabs Sign up · Log in kiểu track, link SAML SSO.",
    category: "authentication",
    figma: "1277:883",
  },
  {
    name: "sign-up-05",
    title: "Sign up 05",
    description:
      "Trang đăng ký ưu tiên mạng xã hội: Google, GitHub trước, đường kẻ, rồi email; link SAML SSO.",
    category: "authentication",
    figma: "1277:948",
  },
  {
    name: "sign-up-06",
    title: "Sign up 06",
    description:
      "Trang đăng ký bằng email (Get started) hoặc bốn nút mạng xã hội, ngăn bằng OR.",
    category: "authentication",
    figma: "1277:982",
  },
  {
    name: "sign-up-07",
    title: "Sign up 07",
    description:
      "Trang đăng ký chia đôi: form bên trái (logo, chân trang có email hỗ trợ), ảnh bo trái bên phải.",
    category: "authentication",
    figma: "1280:195",
  },
  {
    name: "sign-up-08",
    title: "Sign up 08",
    description:
      "Trang đăng ký chia đôi: form bên trái, ảnh có thẻ trích dẫn nổi và nút chuyển trích dẫn.",
    category: "authentication",
    figma: "1375:199851",
  },
  {
    name: "sign-up-09",
    title: "Sign up 09",
    description:
      "Trang đăng ký chia đôi: bốn nút mạng xã hội rồi email bên trái, ảnh bo 20 có khung trích dẫn bên phải.",
    category: "authentication",
    figma: "5025:379835",
  },
  {
    name: "sign-up-10",
    title: "Sign up 10",
    description:
      "Trang đăng ký chia đôi: form bên trái, dashboard mẫu trong khung màn hình tràn mép phải.",
    category: "authentication",
    figma: "1277:1009",
  },
  {
    name: "sign-up-11",
    title: "Sign up 11",
    description:
      "Trang đăng ký chia đôi: form bên trái, trích dẫn khách hàng và dashboard mẫu bên phải.",
    category: "authentication",
    figma: "3296:420399",
  },
  {
    name: "sign-up-12",
    title: "Sign up 12",
    description:
      "Trang đăng ký chia đôi: form bên trái, carousel giới thiệu sản phẩm trên nền brand bo góc bên phải.",
    category: "authentication",
    figma: "1277:962",
  },
  {
    name: "sign-up-13",
    title: "Sign up 13",
    description:
      "Trang đăng ký chia đôi: carousel trích dẫn khách hàng (5 sao, mũi tên, chấm) bên trái, form bên phải.",
    category: "authentication",
    figma: "1277:798",
  },
  {
    name: "sign-up-14",
    title: "Sign up 14",
    description:
      "Trang đăng ký: ảnh nền phủ màu brand với tiêu đề lớn, sao lấp lánh và đánh giá; form hẹp bên phải.",
    category: "authentication",
    figma: "1277:838",
  },
  {
    name: "sign-up-15",
    title: "Sign up 15",
    description:
      "Trang đăng ký chia đôi: form bên trái, iPhone có dashboard mẫu trên nền xám bên phải.",
    category: "authentication",
    figma: "1280:472",
  },
  {
    name: "sign-up-16",
    title: "Sign up 16",
    description:
      "Trang đăng ký chia đôi: form có mũi tên vẽ tay chỉ sang ảnh có tiêu đề trắng và đánh giá ở đáy.",
    category: "authentication",
    figma: "1277:903",
  },
  {
    name: "sign-up-17",
    title: "Sign up 17",
    description:
      "Đăng ký nhiều bước, bước chọn mật khẩu: cột trái nền xám có Steps featured icon, chấm phân trang dưới form.",
    category: "authentication",
    figma: "1277:791",
  },
  {
    name: "sign-up-18",
    title: "Sign up 18",
    description:
      "Đăng ký nhiều bước, bước chọn mật khẩu: cột trái nền brand có Steps số, thanh phân trang ở đáy.",
    category: "authentication",
    figma: "1277:770",
  },
  {
    name: "sign-up-19",
    title: "Sign up 19",
    description:
      "Đăng ký nhiều bước, bước chọn mật khẩu giữa trang, Steps minimal (chấm, dấu tích) ở đáy.",
    category: "authentication",
    figma: "1277:784",
  },
  {
    name: "sign-up-20",
    title: "Sign up 20",
    description:
      "Đăng ký nhiều bước, bước chọn mật khẩu giữa trang, Steps featured icon canh giữa ở đáy.",
    category: "authentication",
    figma: "1277:777",
  },
  {
    name: "sign-up-21",
    title: "Sign up 21",
    description:
      "Đăng ký nhiều bước, bước chọn mật khẩu giữa trang, Steps thanh ngang có chữ ở đáy.",
    category: "authentication",
    figma: "1277:756",
  },
  {
    name: "forgot-password-01",
    title: "Forgot password 01",
    description:
      "Luồng quên mật khẩu 4 bước: nhập email, kiểm tra hộp thư, đặt mật khẩu mới có điều kiện, thành công. Bước mở từ link email: ?step=3.",
    category: "authentication",
    figma: "1269:1186",
  },
  {
    name: "forgot-password-02",
    title: "Forgot password 02",
    description:
      "Luồng quên mật khẩu 4 bước có cột tiến trình bên trái (từ 1024 px) và chấm phân trang dưới form. Bước mở từ link email: ?step=3.",
    category: "authentication",
    figma: "1269:1186",
  },
  {
    name: "email-verification-01",
    title: "Email verification 01",
    description:
      "Luồng xác minh email 3 bước: kiểm tra hộp thư, nhập mã 4 số (Input OTP), đã xác minh. Mở thẳng bước: ?step=2.",
    category: "authentication",
    figma: "1269:2058",
  },
  {
    name: "not-found-01",
    title: "404 01",
    description:
      "Trang 404 đơn giản: nhãn 404 error, tiêu đề lớn, mô tả, nút Go back và Take me home. Cài vào app/not-found.tsx.",
    category: "error-pages",
    figma: "1607:263544",
  },
  {
    name: "not-found-02",
    title: "404 02",
    description:
      "Trang 404 có nhãn Badge, nút Go back và Go home, ba link gợi ý (tài liệu, blog, hỗ trợ) kèm mô tả.",
    category: "error-pages",
    figma: "1607:263544",
  },
  {
    name: "not-found-03",
    title: "404 03",
    description: "Trang 404 chữ căn giữa, icon trên lưới nền mờ.",
    category: "error-pages",
    figma: "1607:263544",
  },
  {
    name: "not-found-04",
    title: "404 04",
    description:
      "Trang 404 chữ căn giữa, 3 thẻ gợi ý (tài liệu, blog, hỗ trợ) có Learn more.",
    category: "error-pages",
    figma: "1607:263544",
  },
  {
    name: "not-found-05",
    title: "404 05",
    description:
      "Trang 404 chữ căn giữa, hình chữ 404 làm nền và ô tìm trong trang.",
    category: "error-pages",
    figma: "1607:263544",
  },
  {
    name: "not-found-06",
    title: "404 06",
    description:
      "Trang 404 chữ căn giữa, Badge trên lưới nền mờ và danh sách 3 link gợi ý có đường kẻ.",
    category: "error-pages",
    figma: "1607:263544",
  },
  {
    name: "not-found-07",
    title: "404 07",
    description: "Trang 404 chữ trái ảnh phải: icon, ô tìm, ảnh nửa phải.",
    category: "error-pages",
    figma: "1607:263544",
  },
  {
    name: "not-found-08",
    title: "404 08",
    description: "Trang 404 chữ trái ảnh phải: hai nút, ảnh tràn nửa phải.",
    category: "error-pages",
    figma: "1607:263544",
  },
  {
    name: "not-found-09",
    title: "404 09",
    description:
      "Trang 404 chữ trái ảnh phải: tiêu đề dài và ô tìm, ảnh tràn nửa phải.",
    category: "error-pages",
    figma: "1607:263544",
  },
  {
    name: "not-found-10",
    title: "404 10",
    description:
      "Trang 404 chữ trái ảnh phải: Badge và hai nút, ảnh bên phải trong khung.",
    category: "error-pages",
    figma: "1607:263544",
  },
  {
    name: "not-found-11",
    title: "404 11",
    description:
      "Trang 404 chữ trái ảnh phải: ô tìm và 3 link gợi ý, ảnh bên phải trong khung.",
    category: "error-pages",
    figma: "1607:263544",
  },
  {
    name: "not-found-12",
    title: "404 12",
    description: "Trang 404 chữ trái, hình mây có kính lúp bên phải.",
    category: "error-pages",
    figma: "1607:263544",
  },
  {
    name: "not-found-13",
    title: "404 13",
    description:
      "Trang 404 chữ trái, màn hình dashboard tràn mép phải bên phải.",
    category: "error-pages",
    figma: "1607:263544",
  },
  {
    name: "not-found-14",
    title: "404 14",
    description: "Trang 404 chữ trái, hình nét chữ 404 và ô tìm bên phải.",
    category: "error-pages",
    figma: "1607:263544",
  },
  {
    name: "app-shell-01",
    title: "App shell 01",
    description:
      "Khung ứng dụng: thanh bên một cột như Sidebar 01, App header (breadcrumb, ô tìm mở bảng lệnh ⌘K, trợ giúp, thông báo, menu tài khoản), Page header, nội dung. Điện thoại: App bar, Tab bar dính đáy; thanh bên thành ngăn kéo.",
    category: "application",
    figma: "19136:1355",
  },
  {
    name: "settings-01",
    title: "Settings 01",
    description:
      "Trang cài đặt trong khung app-shell-01: Tabs dọc, mục Profile (ảnh, họ tên, vùng, giới thiệu) và Notifications với Switch, nhóm Checkbox, nhóm Radio có mô tả, mục Integrations (tìm app, Switch card bật tắt), mục Billing (thẻ gói giá, thẻ thanh toán, lịch sử hoá đơn), mục Security (đổi mật khẩu có thước độ mạnh, xác thực hai bước, phiên đăng nhập), nút Cancel, Save changes.",
    category: "application",
    figma: "17152:5001",
  },
  {
    name: "dashboard-01",
    title: "Dashboard 01",
    description:
      "Trang tổng quan: bốn thẻ số liệu, doanh thu theo kênh đổi được kỳ 12 tháng, 30 ngày, 7 ngày, đơn hàng theo kênh, bảng hoá đơn chọn hàng, sắp xếp, phân trang. Điện thoại: ô số liệu hai cột, hoá đơn thành danh sách.",
    category: "application",
    figma: "17139:25",
  },
  {
    name: "dashboard-02",
    title: "Dashboard 02",
    description:
      "Trang phân tích lượt truy cập: thanh lọc theo kênh, thiết bị, nước, khoảng ngày, trang; mọi thẻ số liệu, biểu đồ cột chồng, phễu chuyển đổi và danh sách trang đổi theo bộ lọc.",
    category: "application",
    figma: "17162:2981",
  },
  {
    name: "dashboard-03",
    title: "Dashboard 03",
    description:
      "Trang tổng quan khi chưa có dữ liệu: Empty state với một việc cần làm (kết nối nguồn dữ liệu hoặc nhập CSV), khung và menu giữ nguyên.",
    category: "application",
    figma: "19136:10636",
  },
  {
    name: "sidebar-01",
    title: "Sidebar 01",
    description:
      "Thanh bên một cột: logo, ô tìm mở bảng lệnh (⌘K), sáu mục có nhóm con mở tại chỗ, thẻ dung lượng, thẻ tài khoản có menu đổi tài khoản; trang đang mở tự sáng. Điện thoại: đầu trang có nút mở ngăn kéo.",
    category: "application",
    figma: "18273:24636",
  },
  {
    name: "sidebar-02",
    title: "Sidebar 02",
    description:
      "Thanh bên hai cột: bấm một mục lớn thì các trang của nó hiện ở cột thứ hai, bấm lại hoặc Ctrl B (⌘B) thì cột đóng; mở bằng bàn phím thì vào thẳng cột, Esc quay lại. Thẻ số ghế, thẻ tài khoản. Dưới 1024 px là ngăn kéo, các nhóm mở tại chỗ.",
    category: "application",
    figma: "18273:24704",
  },
  {
    name: "sidebar-03",
    title: "Sidebar 03",
    description:
      "Thanh bên một cột chia ba nhóm bằng vạch ngăn, nhóm thư mục có số tệp và mở sẵn trên máy tính. Điện thoại: ngăn kéo, nhóm thư mục đóng cho gọn.",
    category: "application",
    figma: "18273:24751",
  },
  {
    name: "sidebar-04",
    title: "Sidebar 04",
    description:
      "Thanh bên một cột, mỗi nhóm có tên: trang chung, không gian làm việc, thành viên kèm ảnh và vai trò. Ô tìm thu thành một nút ở đầu thanh.",
    category: "application",
    figma: "18273:24805",
  },
  {
    name: "sidebar-05",
    title: "Sidebar 05",
    description:
      "Cột icon rộng 68, tên mục ở tooltip, bấm một mục thì các trang của nó hiện ở cột bên cạnh; ảnh đại diện mở menu tài khoản. Điện thoại: ngăn kéo có đủ chữ.",
    category: "application",
    figma: "18953:6553",
  },
  {
    name: "sidebar-06",
    title: "Sidebar 06",
    description:
      "Thanh bên có cột đổi không gian làm việc, tên hiện ở tooltip, nút thêm không gian. Điện thoại: đổi không gian bằng một menu ở đầu ngăn kéo.",
    category: "application",
    figma: "19135:9593",
  },
  {
    name: "sidebar-card-01",
    title: "Sidebar card 01",
    description:
      "Thẻ nổi bật ở chân thanh bên, báo dung lượng sắp hết: thanh đo, hai liên kết, nút X đóng thẻ.",
    category: "application",
    figma: "1157:99074",
  },
  {
    name: "sidebar-card-02",
    title: "Sidebar card 02",
    description:
      "Thẻ giới thiệu tính năng mới bằng một video ngắn phát ngay trong thẻ.",
    category: "application",
    figma: "1157:99053",
  },
  {
    name: "sidebar-card-03",
    title: "Sidebar card 03",
    description: "Thẻ báo số ghế đã dùng bằng vòng tiến độ, liên kết mua thêm.",
    category: "application",
    figma: "1157:99042",
  },
  {
    name: "sidebar-card-04",
    title: "Sidebar card 04",
    description:
      "Thẻ hỏi về cookie: từ chối hoặc đồng ý hết; bấm X cũng là từ chối.",
    category: "application",
    figma: "7910:530582",
  },
  {
    name: "sidebar-card-05",
    title: "Sidebar card 05",
    description:
      "Thẻ dự án gần đây: chấm màu, tên, mũi tên, liên kết xem tất cả.",
    category: "application",
    figma: "7910:530587",
  },
  {
    name: "sidebar-card-06",
    title: "Sidebar card 06",
    description:
      "Thẻ mời bạn: ô liên kết chỉ đọc và nút chép, báo đã chép hoặc không chép được.",
    category: "application",
    figma: "7910:530589",
  },
  {
    name: "sidebar-card-07",
    title: "Sidebar card 07",
    description:
      "Thẻ các bước bắt đầu: số bước đã xong, thanh tiến độ, danh sách việc, nút làm tiếp.",
    category: "application",
    figma: "7910:530594",
  },
  {
    name: "sidebar-card-08",
    title: "Sidebar card 08",
    description:
      "Thẻ mời nâng cấp gói: nhãn giảm giá, một câu lợi ích, nút chính.",
    category: "application",
    figma: "7910:530597",
  },
  {
    name: "sidebar-card-09",
    title: "Sidebar card 09",
    description:
      "Thẻ gặp bộ phận hỗ trợ: trạng thái trực tuyến, thời gian trả lời, nút mở khung chat.",
    category: "application",
    figma: "7910:530600",
  },
  {
    name: "sidebar-card-10",
    title: "Sidebar card 10",
    description:
      "Thẻ cuộc gọi đang diễn ra: nhóm avatar, số người còn lại, nút mời thêm, liên kết vào cuộc gọi.",
    category: "application",
    figma: "7910:530602",
  },
  {
    name: "sidebar-card-11",
    title: "Sidebar card 11",
    description:
      "Thẻ tin nhắn mới: avatar, người gửi, giờ, nội dung; đánh dấu đã đọc hoặc trả lời.",
    category: "application",
    figma: "7910:530613",
  },
  {
    name: "sidebar-card-12",
    title: "Sidebar card 12",
    description: "Thẻ số ngày dùng thử còn lại: thanh đo, nút chọn gói.",
    category: "application",
    figma: "7910:530618",
  },
  {
    name: "sidebar-card-13",
    title: "Sidebar card 13",
    description:
      "Thẻ tải ứng dụng bằng mã QR quét được, nút mở cùng địa chỉ cho người đang cầm điện thoại.",
    category: "application",
    figma: "7912:554836",
  },
  {
    name: "app-header-01",
    title: "App header 01",
    description:
      "Thanh đầu ứng dụng một hàng: trỏ hoặc bấm một mục thì khung chứa các trang của nó mở ra; tìm trang bằng ⌘K, thông báo có số đếm, menu tài khoản. Dưới 1024 px cao 56, các mục nằm trong ngăn kéo.",
    category: "application",
    figma: "18266:7343",
  },
  {
    name: "app-header-02",
    title: "App header 02",
    description:
      "Thanh đầu ứng dụng hai hàng: mục lớn ở trên, các trang của mục đang mở và ô tìm ở dưới; nút Upgrade, menu tài khoản ở ảnh đại diện. Dưới 1024 px là ngăn kéo có đủ các mục và nút đó.",
    category: "application",
    figma: "18266:7387",
  },
  {
    name: "app-header-03",
    title: "App header 03",
    description:
      "Thanh đầu canh giữa cho người xem chưa đăng nhập, có Log in và Sign up; hàng dưới hiện khi mục đang mở có trang con. Dưới 1024 px hai nút nằm ở chân ngăn kéo.",
    category: "application",
    figma: "18266:7440",
  },
  {
    name: "app-header-04",
    title: "App header 04",
    description:
      "Thanh đầu ứng dụng có hàng tab là các trang của mục đang mở, thẻ tài khoản nhỏ ở góc. Dưới 1024 px là ngăn kéo, mỗi mục lớn là một nhóm có tên.",
    category: "application",
    figma: "18266:7491",
  },
  {
    name: "cta-01",
    title: "CTA 01",
    description:
      "Section kêu gọi hành động chữ giữa: tiêu đề, mô tả, nút Learn more và Get started; theme default và brand.",
    category: "marketing",
    figma: "1365:198734",
  },
  {
    name: "cta-02",
    title: "CTA 02",
    description:
      "Section kêu gọi hành động dạng thẻ: chữ trái, hai nút phải (mobile xếp dọc); theme default và brand.",
    category: "marketing",
    figma: "1365:198734",
  },
  {
    name: "faq-01",
    title: "FAQ 01",
    description:
      "Section hỏi đáp: tiêu đề giữa, 6 câu hỏi mở đóng (cộng, trừ), thẻ liên hệ có avatar và nút Get in touch; theme default và brand.",
    category: "marketing",
    figma: "1360:3728",
  },
  {
    name: "newsletter-01",
    title: "Newsletter 01",
    description:
      "Section mời đăng ký bản tin chữ giữa: tiêu đề, mô tả, ô email có dòng chính sách và nút Subscribe; theme default và brand.",
    category: "marketing",
    figma: "1365:208633",
  },
  {
    name: "newsletter-02",
    title: "Newsletter 02",
    description:
      "Section mời đăng ký bản tin dạng thẻ: chữ trái, ô email và nút phải (mobile xếp dọc); theme default và brand.",
    category: "marketing",
    figma: "1365:208633",
  },
  {
    name: "metrics-01",
    title: "Metrics 01",
    description:
      "Section số liệu nổi bật: Featured icon, tiêu đề, 4 số liệu có vạch nhấn và link; theme default và brand.",
    category: "marketing",
    figma: "1369:702",
  },
  {
    name: "header-01",
    title: "Header 01",
    description:
      "Phần đầu trang con chữ giữa: subheading, tiêu đề h1, mô tả, nút Chat to sales và Get started; theme default và brand.",
    category: "marketing",
    figma: "1322:1923",
  },
  {
    name: "header-02",
    title: "Header 02",
    description:
      "Phần đầu trang con canh trái có ô tìm (trang Blog, Help); theme default và brand.",
    category: "marketing",
    figma: "1322:1923",
  },
  {
    name: "header-03",
    title: "Header 03",
    description:
      "Phần đầu trang con có chỉ chữ (actions none); ba alignment center, left, space-between; theme default và brand.",
    category: "marketing",
    figma: "1322:1923",
  },
  {
    name: "header-04",
    title: "Header 04",
    description:
      "Phần đầu trang con có hai nút (actions buttons); ba alignment center, left, space-between; theme default và brand.",
    category: "marketing",
    figma: "1322:1923",
  },
  {
    name: "header-05",
    title: "Header 05",
    description:
      "Phần đầu trang con có Tabs (actions tabs); ba alignment center, left, space-between; theme default và brand.",
    category: "marketing",
    figma: "1322:1923",
  },
  {
    name: "header-06",
    title: "Header 06",
    description:
      "Phần đầu trang con có ô email (actions email-capture); ba alignment center, left, space-between; theme default và brand.",
    category: "marketing",
    figma: "1322:1923",
  },
  {
    name: "header-07",
    title: "Header 07",
    description:
      "Phần đầu trang con có ô tìm (actions search-bar); ba alignment center, left, space-between; theme default và brand.",
    category: "marketing",
    figma: "1322:1923",
  },
  {
    name: "contact-01",
    title: "Contact 01",
    description:
      "Section liên hệ: tiêu đề giữa, ba kênh (Email, Office, Phone) có Featured icon và link; theme default và brand.",
    category: "marketing",
    figma: "1438:267698",
  },
  {
    name: "contact-02",
    title: "Contact 02",
    description:
      "Section form liên hệ: họ tên, email, số điện thoại có mã vùng, lời nhắn có bộ đếm, đồng ý chính sách, nút Send message.",
    category: "marketing",
    figma: "1438:267698",
  },
  {
    name: "footer-01",
    title: "Footer 01",
    description:
      "Chân trang website: 6 cột liên kết, logo và dòng bản quyền; mobile 3 cột; theme default và brand.",
    category: "marketing",
    figma: "1517:334473",
  },
  {
    name: "footer-02",
    title: "Footer 02",
    description:
      "Chân trang một hàng: logo, 6 liên kết, bản quyền; mobile liên kết 2 cột; theme default và brand (Figma small-01).",
    category: "marketing",
    figma: "1517:334473",
  },
  {
    name: "footer-03",
    title: "Footer 03",
    description:
      "Chân trang tối giản: logo và bản quyền; theme default và brand (Figma small-02).",
    category: "marketing",
    figma: "1517:334473",
  },
  {
    name: "footer-04",
    title: "Footer 04",
    description:
      "Chân trang có 5 mạng xã hội, logo giữa, bản quyền; theme default và brand (Figma small-03).",
    category: "marketing",
    figma: "1517:334473",
  },
  {
    name: "footer-05",
    title: "Footer 05",
    description:
      "Chân trang có ô đăng ký email và bản quyền; theme default và brand (Figma small-04).",
    category: "marketing",
    figma: "1517:334473",
  },
  {
    name: "footer-06",
    title: "Footer 06",
    description:
      "Chân trang có mô tả, huy hiệu đánh giá, 5 cột liên kết, hàng mạng xã hội; theme default và brand (Figma large-02).",
    category: "marketing",
    figma: "1517:334473",
  },
  {
    name: "footer-07",
    title: "Footer 07",
    description:
      "Chân trang có 5 cột liên kết và nút tải app, logo và bản quyền dưới; theme default và brand (Figma large-03).",
    category: "marketing",
    figma: "1517:334473",
  },
  {
    name: "footer-08",
    title: "Footer 08",
    description:
      "Chân trang có mô tả, huy hiệu khách hàng, 2 cột liên kết, ô đăng ký bản tin, liên kết pháp lý; theme default và brand (Figma large-04).",
    category: "marketing",
    figma: "1517:334473",
  },
  {
    name: "footer-09",
    title: "Footer 09",
    description:
      "Chân trang có mô tả, hàng 6 liên kết, nút tải app, hàng mạng xã hội; theme default và brand (Figma large-07).",
    category: "marketing",
    figma: "1517:334473",
  },
  {
    name: "footer-10",
    title: "Footer 10",
    description:
      "Chân trang có hàng 6 liên kết, ô đăng ký bản tin, liên kết pháp lý; theme default và brand (Figma large-08).",
    category: "marketing",
    figma: "1517:334473",
  },
  {
    name: "footer-11",
    title: "Footer 11",
    description:
      "Chân trang căn giữa: logo, hàng 6 liên kết, bản quyền và liên kết pháp lý; theme default và brand (Figma large-15).",
    category: "marketing",
    figma: "1517:334473",
  },
  {
    name: "footer-12",
    title: "Footer 12",
    description:
      "Chân trang căn giữa có ô đăng ký email ở hàng dưới; theme default và brand (Figma large-16).",
    category: "marketing",
    figma: "1517:334473",
  },
  {
    name: "footer-13",
    title: "Footer 13",
    description:
      "Chân trang có dải bản tin trên, huy hiệu đánh giá, 5 cột liên kết, hàng mạng xã hội; theme default và brand (Figma large-06).",
    category: "marketing",
    figma: "1517:334473",
  },
  {
    name: "footer-14",
    title: "Footer 14",
    description:
      'Chân trang có dải "Get notified" với ô email, huy hiệu khách hàng, 5 cột liên kết; theme default và brand (Figma large-12).',
    category: "marketing",
    figma: "1517:334473",
  },
  {
    name: "footer-15",
    title: "Footer 15",
    description:
      "Chân trang kêu gọi hành động: logomark, tiêu đề, hai nút, bản quyền và liên kết pháp lý; theme default và brand (Figma large-13).",
    category: "marketing",
    figma: "1517:334473",
  },
  {
    name: "footer-16",
    title: "Footer 16",
    description:
      "Chân trang có logo, 3 cột liên kết, câu khẩu hiệu và bản quyền; theme default và brand (Figma large-14).",
    category: "marketing",
    figma: "1517:334473",
  },
  {
    name: "footer-17",
    title: "Footer 17",
    description:
      "Chân trang có khối bản tin và huy hiệu khách hàng, 6 cột liên kết, logo và bản quyền; theme default và brand (Figma large-05).",
    category: "marketing",
    figma: "1517:334473",
  },
  {
    name: "footer-18",
    title: "Footer 18",
    description:
      "Chân trang có khối kêu gọi căn giữa, 6 cột liên kết, logo và bản quyền; theme default và brand (Figma large-09).",
    category: "marketing",
    figma: "1517:334473",
  },
  {
    name: "footer-19",
    title: "Footer 19",
    description:
      "Chân trang có khối dùng thử và hai nút, mô tả, 5 cột liên kết, mạng xã hội; theme default và brand (Figma large-10).",
    category: "marketing",
    figma: "1517:334473",
  },
  {
    name: "footer-20",
    title: "Footer 20",
    description:
      "Chân trang có khối kêu gọi căn giữa, hàng liên kết, nút tải app, mạng xã hội; theme default và brand (Figma large-11).",
    category: "marketing",
    figma: "1517:334473",
  },
  {
    name: "features-01",
    title: "Features 01",
    description:
      "Section tính năng: tiêu đề giữa, 6 tính năng có Featured icon xếp 3 cột (mobile 1 cột); theme default và brand.",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-02",
    title: "Features 02",
    description:
      "Ba tính năng căn giữa có Featured icon; theme default và brand (Figma simple-icons-01).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-03",
    title: "Features 03",
    description:
      "Chữ đầu căn trái, 6 tính năng có icon và liên kết Learn more; theme default và brand (Figma simple-icons-03).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-04",
    title: "Features 04",
    description:
      "Cột chữ trái có icon, 6 tính năng chỉ chữ 2 cột; theme default và brand (Figma simple-icons-04).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-05",
    title: "Features 05",
    description:
      "Chữ đầu căn trái, 4 thẻ tính năng nền xám có icon và Learn more (Figma icon-cards-01).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-06",
    title: "Features 06",
    description:
      "Cột chữ trái có icon, 4 thẻ tính năng 2 cột (Figma icon-cards-02).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-07",
    title: "Features 07",
    description:
      "Cột chữ trái có Badge, hai Button; 8 ô ứng dụng bên phải (Figma integrations-icons-01).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-08",
    title: "Features 08",
    description:
      "Chữ căn giữa, 16 ô ứng dụng, Button All integrations (Figma integrations-icons-02).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-09",
    title: "Features 09",
    description:
      "6 tích hợp căn giữa có icon, mô tả và Link, 3 cột (Figma integrations-icons-03).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-10",
    title: "Features 10",
    description:
      "6 thẻ tích hợp nền xám, icon nhô ở mép trên thẻ, 3 cột (Figma integrations-icons-04).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-11",
    title: "Features 11",
    description:
      "Lưới 2 x 2 tính năng, khung laptop có dashboard mẫu, mũi tên vẽ tay (Figma icons-and-image-01).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-12",
    title: "Features 12",
    description:
      "3 tính năng icon bên trái có Learn more, ô ảnh bên phải (Figma icons-and-image-02).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-13",
    title: "Features 13",
    description:
      "Dải nền xám có chữ và 2 tính năng, video đè mép dưới (Figma icons-and-image-03).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-14",
    title: "Features 14",
    description:
      "Dải nền xám có chữ và 2 tính năng, ô ảnh rộng đè mép dưới (Figma icons-and-image-04).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-15",
    title: "Features 15",
    description:
      "3 hàng chữ có dòng tích xen kẽ với mockup màn hình dashboard (Figma alternating-layout-01).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-16",
    title: "Features 16",
    description:
      "3 hàng chữ có hai nút xen kẽ với mockup trong khung xám, họa tiết nét (Figma alternating-layout-02).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-17",
    title: "Features 17",
    description:
      "3 hàng chữ có dòng tích xen kẽ với ô ảnh sát mép trang (Figma alternating-layout-04).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-18",
    title: "Features 18",
    description:
      "Lưới 2 x 2 tính năng, mockup màn hình và iPhone tràn mép (Figma icons-and-mockup-01).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-19",
    title: "Features 19",
    description:
      "3 tính năng có Learn more, iPhone trên mảng nền giọt (Figma icons-and-mockup-02).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-20",
    title: "Features 20",
    description:
      "3 tính năng có Learn more, hai iPhone so le (Figma icons-and-mockup-03).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-21",
    title: "Features 21",
    description:
      "iPhone ở giữa trên mảng nền giọt, mỗi bên 2 tính năng (Figma icons-and-mockup-04).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-22",
    title: "Features 22",
    description:
      "Thẻ biểu đồ đường và vòng Activity gauge kính mờ ở giữa, mỗi bên 2 tính năng (Figma icons-and-mockup-05).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-23",
    title: "Features 23",
    description:
      "3 tính năng có Link bên trái, hai thẻ ngân hàng xoay chéo trên ô nền xám (Figma icons-and-mockup-06).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-24",
    title: "Features 24",
    description:
      "3 tính năng có Link bên trái, 4 thẻ ngân hàng isometric xếp chồng (Figma icons-and-mockup-07).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-25",
    title: "Features 25",
    description:
      "3 tính năng có Link bên trái, 3 thẻ kính mờ xoè trên nền brand (Figma icons-and-mockup-08).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-26",
    title: "Features 26",
    description:
      "3 hàng xen kẽ: chữ có dấu tích và ô nền mockup màn hình, iPhone tràn mép section (Figma alternating-layout-03).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-27",
    title: "Features 27",
    description:
      "Mockup màn hình phía trên, 3 tab tính năng có vạch chỉ báo (Figma tabs-mockup-01).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-28",
    title: "Features 28",
    description:
      "Hai iPhone so le phía trên, 3 tab tính năng (Figma tabs-mockup-02).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-29",
    title: "Features 29",
    description:
      "Một iPhone phía trên, 3 tab tính năng (Figma tabs-mockup-03).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-30",
    title: "Features 30",
    description:
      "iPhone trên nền vòm kèm 4 thông báo kính mờ, 3 tab tính năng (Figma tabs-mockup-04).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-31",
    title: "Features 31",
    description:
      "3 tab dọc có Learn more, mockup màn hình trên ô nền xám (Figma tabs-mockup-05).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-32",
    title: "Features 32",
    description:
      "3 tab dọc, mockup màn hình và mockup điện thoại tràn mép (Figma tabs-mockup-06).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-33",
    title: "Features 33",
    description: "3 tab dọc, laptop tràn mép phải (Figma tabs-mockup-07).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-34",
    title: "Features 34",
    description:
      "3 tab dọc, mockup màn hình lớn tràn mép phải (Figma tabs-mockup-08).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-35",
    title: "Features 35",
    description:
      "3 tab dọc có Learn more, hai iPhone so le (Figma tabs-mockup-09).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-36",
    title: "Features 36",
    description:
      "3 tab dọc, hai thẻ ngân hàng xoay chéo trên ô xám (Figma tabs-mockup-10).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-37",
    title: "Features 37",
    description:
      "3 tab dọc, 4 thẻ ngân hàng isometric xếp chồng (Figma tabs-mockup-11).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-38",
    title: "Features 38",
    description:
      "3 tab dọc, 3 thẻ kính mờ xoè trên nền brand (Figma tabs-mockup-12).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-39",
    title: "Features 39",
    description:
      "Badge chấm, màn hình lớn, 3 tính năng căn giữa có Learn more (Figma center-mockup-01).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-40",
    title: "Features 40",
    description:
      "Badge, màn hình 3:2 và iPhone, 3 tính năng căn giữa (Figma center-mockup-02).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-41",
    title: "Features 41",
    description:
      "Chữ căn giữa, màn hình lớn tràn mép dưới (Figma large-screen-mockup-01).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "features-42",
    title: "Features 42",
    description:
      "Chữ căn giữa, màn hình 3:2 lớn tràn mép dưới (Figma large-screen-mockup-02).",
    category: "marketing",
    figma: "1344:104",
  },
  {
    name: "pricing-01",
    title: "Pricing 01",
    description:
      "Section bảng giá: tiêu đề trái, ba thẻ gói (icon, tên, giá, 5 tính năng có dấu tích, nút Get started); mobile xếp dọc.",
    category: "marketing",
    figma: "1394:207156",
  },
  {
    name: "testimonial-01",
    title: "Testimonial 01",
    description:
      "Section cảm nhận khách hàng: trích dẫn lớn chữ giữa, avatar, tên, chức danh, 5 sao, chấm chuyển trích dẫn; theme default và brand.",
    category: "marketing",
    figma: "1377:11884",
  },
  {
    name: "team-01",
    title: "Team 01",
    description:
      "Section đội ngũ: đầu trang chữ trái với hai nút, 6 thành viên có avatar, chức danh, giới thiệu và link mạng xã hội; mobile xếp dọc.",
    category: "marketing",
    figma: "1497:249247",
  },
  {
    name: "blog-01",
    title: "Blog 01",
    description:
      "Section blog: đầu trang chữ trái, nút xem tất cả, 3 thẻ bài viết (ảnh, chủ đề, tiêu đề, tóm tắt, tác giả); mobile 1 cột.",
    category: "marketing",
    figma: "1398:5920",
  },
  {
    name: "hero-01",
    title: "Hero 01",
    description:
      "Hero đầu trang: Badge group, tiêu đề h1, mô tả, ô email và nút bên trái, ảnh tràn mép bên phải; mobile xếp dọc.",
    category: "marketing",
    figma: "1316:3622",
  },
  {
    name: "hero-02",
    title: "Hero 02",
    description:
      "Hero đầu trang chia đôi (split-image-02): Badge group, hai nút, ảnh nửa phải cắt chéo.",
    category: "marketing",
    figma: "1307:3807",
  },
  {
    name: "hero-03",
    title: "Hero 03",
    description:
      "Hero đầu trang chia đôi (split-image-03): hai nút, ảnh bo góc lớn có hàng đợi tệp.",
    category: "marketing",
    figma: "1307:1266",
  },
  {
    name: "hero-04",
    title: "Hero 04",
    description:
      "Hero đầu trang chia đôi (split-image-04): ô email, đánh giá 5 sao, ảnh bên phải.",
    category: "marketing",
    figma: "1307:3963",
  },
  {
    name: "hero-05",
    title: "Hero 05",
    description:
      "Hero đầu trang chia đôi (split-image-05): nền lưới, tiêu đề rộng đè lên ảnh bo hai góc.",
    category: "marketing",
    figma: "1659:439361",
  },
  {
    name: "hero-06",
    title: "Hero 06",
    description:
      "Hero đầu trang chia đôi (split-image-06): nền chấm, ô email, ảnh có nút phát video và mũi tên vẽ tay.",
    category: "marketing",
    figma: "1659:439347",
  },
  {
    name: "hero-07",
    title: "Hero 07",
    description:
      "Hero đầu trang (screen-mockup-01): chữ giữa, khung màn hình cắt dưới, nền lưới.",
    category: "marketing",
    figma: "1316:3473",
  },
  {
    name: "hero-08",
    title: "Hero 08",
    description:
      "Hero đầu trang (screen-mockup-02): chia đôi, laptop tràn phải, dải logo.",
    category: "marketing",
    figma: "1302:2216",
  },
  {
    name: "hero-09",
    title: "Hero 09",
    description: "Hero đầu trang (screen-mockup-03): chữ giữa, màn hình phẳng.",
    category: "marketing",
    figma: "1316:3479",
  },
  {
    name: "hero-10",
    title: "Hero 10",
    description:
      "Hero đầu trang (screen-mockup-04): chia đôi, màn hình phẳng tràn phải, dải logo.",
    category: "marketing",
    figma: "1302:2220",
  },
  {
    name: "hero-11",
    title: "Hero 11",
    description:
      "Hero đầu trang (screen-mockup-05): Badge group, khung màn hình cắt sát đáy, nền ô vuông.",
    category: "marketing",
    figma: "1316:3497",
  },
  {
    name: "hero-12",
    title: "Hero 12",
    description:
      "Hero đầu trang (screen-mockup-06): chia đôi, Badge group, laptop lớn tràn phải.",
    category: "marketing",
    figma: "1302:2494",
  },
  {
    name: "hero-13",
    title: "Hero 13",
    description:
      "Hero đầu trang (screen-mockup-07): Badge group, khung màn hình cắt dưới, nền chấm dày.",
    category: "marketing",
    figma: "1316:3491",
  },
  {
    name: "hero-14",
    title: "Hero 14",
    description:
      "Hero đầu trang (screen-mockup-08): chia đôi, Badge group, khung màn hình tràn phải.",
    category: "marketing",
    figma: "1316:3486",
  },
  {
    name: "hero-15",
    title: "Hero 15",
    description:
      "Hero đầu trang (iphone-mockup-01): Badge group, nút tải ứng dụng, iPhone trên vệt nền.",
    category: "marketing",
    figma: "1316:3501",
  },
  {
    name: "hero-16",
    title: "Hero 16",
    description:
      "Hero đầu trang (iphone-mockup-02): nút tải ứng dụng, màn hình phẳng tràn phải và iPhone đè mép trái.",
    category: "marketing",
    figma: "1316:3506",
  },
  {
    name: "hero-17",
    title: "Hero 17",
    description:
      "Hero đầu trang (iphone-mockup-03): ô số điện thoại, khung màn hình và khung điện thoại tràn xuống đáy.",
    category: "marketing",
    figma: "1316:3511",
  },
  {
    name: "hero-18",
    title: "Hero 18",
    description:
      "Hero đầu trang (iphone-mockup-04): hai nút và đánh giá, iPhone trong khối nền bo tròn, chồng thông báo.",
    category: "marketing",
    figma: "1316:3520",
  },
  {
    name: "hero-19",
    title: "Hero 19",
    description:
      "Hero đầu trang (color-card-01): thẻ màu brand chữ giữa, biểu đồ và đồng hồ tròn đè đáy thẻ.",
    category: "marketing",
    figma: "1316:3567",
  },
  {
    name: "hero-20",
    title: "Hero 20",
    description:
      "Hero đầu trang (color-card-02): thẻ màu brand chia đôi, biểu đồ và đồng hồ tròn bên phải.",
    category: "marketing",
    figma: "1304:164334",
  },
  {
    name: "hero-21",
    title: "Hero 21",
    description:
      "Hero đầu trang (color-card-03): thẻ màu brand chữ giữa, màn hình phẳng đè đáy thẻ.",
    category: "marketing",
    figma: "1316:3544",
  },
  {
    name: "hero-22",
    title: "Hero 22",
    description:
      "Hero đầu trang (color-card-04): thẻ màu brand chia đôi, màn hình phẳng bên phải.",
    category: "marketing",
    figma: "1316:3533",
  },
  {
    name: "hero-23",
    title: "Hero 23",
    description:
      "Hero đầu trang (card-mockup-01): chữ giữa, thẻ brand và thẻ kính mờ trên khung xám bên dưới.",
    category: "marketing",
    figma: "1316:3586",
  },
  {
    name: "hero-24",
    title: "Hero 24",
    description:
      "Hero đầu trang (card-mockup-02): chữ trái, thẻ brand và thẻ kính mờ xoay trên khung xám bên phải.",
    category: "marketing",
    figma: "1302:2946",
  },
  {
    name: "hero-25",
    title: "Hero 25",
    description:
      "Hero đầu trang (card-mockup-03): chữ giữa, năm thẻ kính mờ xoè trên khung brand bên dưới.",
    category: "marketing",
    figma: "1316:3592",
  },
  {
    name: "hero-26",
    title: "Hero 26",
    description:
      "Hero đầu trang (card-mockup-04): chữ trái, ba thẻ kính mờ nghiêng trên khung brand bên phải.",
    category: "marketing",
    figma: "1303:723",
  },
  {
    name: "hero-27",
    title: "Hero 27",
    description:
      "Hero đầu trang (card-mockup-05): chữ giữa có subheading, hai thẻ brand nghiêng bên dưới.",
    category: "marketing",
    figma: "1319:1249",
  },
  {
    name: "hero-28",
    title: "Hero 28",
    description:
      "Hero đầu trang (card-mockup-06): nền brand, chữ giữa có subheading, năm thẻ kính mờ xoè bên dưới.",
    category: "marketing",
    figma: "1319:1230",
  },
  {
    name: "hero-29",
    title: "Hero 29",
    description:
      "Hero đầu trang (card-mockup-07): nền brand, chữ trái có subheading, ba thẻ kính mờ nghiêng bên phải.",
    category: "marketing",
    figma: "1319:1266",
  },
  {
    name: "hero-30",
    title: "Hero 30",
    description:
      "Hero đầu trang (card-mockup-08): chữ trái có ô email và ba dòng check, lưới thẻ kính mờ nghiêng bên dưới.",
    category: "marketing",
    figma: "1307:13375",
  },
  {
    name: "hero-31",
    title: "Hero 31",
    description:
      "Hero đầu trang (card-mockup-09): chữ trái, chồng bốn thẻ nghiêng trên khung xám bo góc bên phải.",
    category: "marketing",
    figma: "1316:3614",
  },
  {
    name: "hero-32",
    title: "Hero 32",
    description:
      "Hero đầu trang (card-mockup-10): chữ trái, chín thẻ nhiều màu nghiêng trong khung bo góc bên dưới.",
    category: "marketing",
    figma: "1316:3610",
  },
  {
    name: "hero-33",
    title: "Hero 33",
    description:
      "Hero đầu trang (card-mockup-11): chia đôi, chữ trái có ô email, chín thẻ nhiều màu bên phải.",
    category: "marketing",
    figma: "1316:3602",
  },
  {
    name: "hero-34",
    title: "Hero 34",
    description:
      "Hero đầu trang (split-form-01): chữ trái có đánh giá, thẻ đăng ký nền xám bên phải có mũi tên vẽ tay.",
    category: "marketing",
    figma: "1659:439258",
  },
  {
    name: "hero-35",
    title: "Hero 35",
    description:
      "Hero đầu trang (split-form-02): chữ trái có ba dòng check, thẻ đăng ký trong khung bo tròn bên phải.",
    category: "marketing",
    figma: "1659:439309",
  },
  {
    name: "hero-36",
    title: "Hero 36",
    description:
      "Hero đầu trang (geometric-shapes-01): chữ trái, mảng khối hình học màu brand bên phải.",
    category: "marketing",
    figma: "1316:8585",
  },
  {
    name: "hero-37",
    title: "Hero 37",
    description:
      "Hero đầu trang (geometric-shapes-03): hai nửa, chữ trái có badge, mảng khối vuông 720 bên phải.",
    category: "marketing",
    figma: "1316:9395",
  },
  {
    name: "hero-38",
    title: "Hero 38",
    description:
      "Hero đầu trang (geometric-shapes-04): chữ căn giữa có badge, dải khối hình học 1216 x 304 bên dưới.",
    category: "marketing",
    figma: "1316:10255",
  },
  {
    name: "hero-39",
    title: "Hero 39",
    description:
      "Hero đầu trang (simple-text-01): nền xám, chữ trái, hai nút, ô ảnh rộng bên dưới.",
    category: "marketing",
    figma: "1316:4768",
  },
  {
    name: "hero-40",
    title: "Hero 40",
    description:
      "Hero đầu trang (simple-text-02): nền brand, chữ trái có gạch chân zigzag, hai nút, ô ảnh rộng bên dưới.",
    category: "marketing",
    figma: "1316:7604",
  },
  {
    name: "hero-41",
    title: "Hero 41",
    description:
      "Hero đầu trang (abstract-angles-01): nền brand nhạt có mép góc cạnh, chữ giữa, video 960 x 540 bên dưới.",
    category: "marketing",
    figma: "1316:3623",
  },
  {
    name: "hero-42",
    title: "Hero 42",
    description:
      "Hero đầu trang (abstract-angles-02): như hero-41, ảnh Figma vẽ video ở trạng thái dừng.",
    category: "marketing",
    figma: "1316:3375",
  },
  {
    name: "hero-43",
    title: "Hero 43",
    description:
      "Hero đầu trang (abstract-angles-03): nền brand nhạt có mép góc cạnh, chữ giữa, màn hình phẳng 1024 bên dưới.",
    category: "marketing",
    figma: "1316:3370",
  },
  {
    name: "hero-44",
    title: "Hero 44",
    description:
      "Hero đầu trang (abstract-angles-04): nền brand nhạt có mép góc cạnh, chữ giữa, laptop 1024 cắt sát đáy.",
    category: "marketing",
    figma: "1316:3365",
  },
  {
    name: "social-proof-01",
    title: "Social proof 01",
    description:
      "Dải logo khách hàng: câu dẫn giữa và 6 logo công ty mẫu (mobile xuống dòng); theme default và brand.",
    category: "marketing",
    figma: "1294:161217",
  },
  {
    name: "navbar-01",
    title: "Navbar 01",
    description:
      "Thanh điều hướng website: logo, menu thả xuống (Navigation menu), Log in, Sign up; dưới desktop có nút mở khung menu với menu con và link phụ.",
    category: "marketing",
    figma: "1288:26576",
  },
  {
    name: "navbar-02",
    title: "Navbar 02",
    description:
      "Thanh điều hướng website (simple-2-col-with-footer): panel hai nhóm có featured icon, chân có link; khung menu mobile.",
    category: "marketing",
    figma: "1288:35766",
  },
  {
    name: "navbar-03",
    title: "Navbar 03",
    description:
      "Thanh điều hướng website (featured-posts): panel tài nguyên và ba bài blog có ảnh; khung menu mobile.",
    category: "marketing",
    figma: "1288:34115",
  },
  {
    name: "navbar-04",
    title: "Navbar 04",
    description:
      "Thanh điều hướng website (simple-2-col): panel 10 mục hai cột; khung menu mobile.",
    category: "marketing",
    figma: "1288:34173",
  },
  {
    name: "navbar-05",
    title: "Navbar 05",
    description:
      "Thanh điều hướng website (2-col-with-links-and-footer): panel cột link, hai nhóm, chân hai nút; khung menu mobile.",
    category: "marketing",
    figma: "1288:32070",
  },
  {
    name: "navbar-06",
    title: "Navbar 06",
    description:
      "Thanh điều hướng website (floating-2-col-with-links-and-footer): thanh nổi bo góc; panel cột link, hai nhóm, chân hai nút; khung menu mobile.",
    category: "marketing",
    figma: "7865:349447",
  },
  {
    name: "navbar-07",
    title: "Navbar 07",
    description:
      "Thanh điều hướng website (simple-with-footer): panel 5 mục, chân link All resources; khung menu mobile.",
    category: "marketing",
    figma: "1288:32128",
  },
  {
    name: "navbar-08",
    title: "Navbar 08",
    description:
      "Thanh điều hướng website (floating-simple-with-footer): thanh nổi bo góc; panel 5 mục, chân link; khung menu mobile.",
    category: "marketing",
    figma: "7865:353659",
  },
  {
    name: "navbar-09",
    title: "Navbar 09",
    description:
      "Thanh điều hướng website (featured-card): panel 4 mục và thẻ thông báo có ảnh; khung menu mobile.",
    category: "marketing",
    figma: "1288:30710",
  },
  {
    name: "navbar-10",
    title: "Navbar 10",
    description:
      "Thanh điều hướng website (floating-featured-card): thanh nổi bo góc; panel 4 mục và thẻ thông báo; khung menu mobile.",
    category: "marketing",
    figma: "7865:343855",
  },
  {
    name: "navbar-11",
    title: "Navbar 11",
    description:
      "Header website (2-col-with-sidebar): panel rộng bằng màn hình, hai nhóm mục và khối video Tutorials nền xám; khung menu mobile.",
    category: "marketing",
    figma: "1288:4072",
  },
  {
    name: "navbar-12",
    title: "Navbar 12",
    description:
      "Header website (2-col-with-links): panel rộng bằng màn hình, ba nhóm mục và cột link Get started; khung menu mobile.",
    category: "marketing",
    figma: "1288:25846",
  },
  {
    name: "navbar-13",
    title: "Navbar 13",
    description:
      "Header website (blog-posts-with-sidebar): panel rộng bằng màn hình, cột Blog categories và lưới 6 bài viết hai cột; khung menu mobile.",
    category: "marketing",
    figma: "1288:23983",
  },
  {
    name: "navbar-14",
    title: "Navbar 14",
    description:
      "Header website (4-col-with-footer): panel rộng bằng màn hình, bốn nhóm mục featured icon, chân nền xám có link; khung menu mobile.",
    category: "marketing",
    figma: "1288:23952",
  },
  {
    name: "navbar-15",
    title: "Navbar 15",
    description:
      "Header website (blog-posts-with-footer): panel rộng bằng màn hình, lưới 9 bài viết ba cột, chân hai nút; khung menu mobile.",
    category: "marketing",
    figma: "1288:17194",
  },
  {
    name: "navbar-16",
    title: "Navbar 16",
    description:
      "Header website (floating-blog-posts-with-footer): panel rộng bằng màn hình, thanh nổi; thẻ panel lưới 9 bài viết, chân hai nút; khung menu mobile.",
    category: "marketing",
    figma: "7865:339584",
  },
  {
    name: "navbar-17",
    title: "Navbar 17",
    description:
      "Header website (3-col-with-sidebar): panel rộng bằng màn hình, ba nhóm mục và thẻ cập nhật; khung menu mobile.",
    category: "marketing",
    figma: "1288:17210",
  },
  {
    name: "navbar-18",
    title: "Navbar 18",
    description:
      "Header website (4-col-slim-with-footer): panel rộng bằng màn hình, một hàng bốn mục featured icon, chân nền xám có link; khung menu mobile.",
    category: "marketing",
    figma: "1288:15563",
  },
  {
    name: "navbar-19",
    title: "Navbar 19",
    description:
      "Header website (floating-4-col-slim-with-footer): panel rộng bằng màn hình, thanh nổi; thẻ panel một hàng bốn mục, chân có link; khung menu mobile.",
    category: "marketing",
    figma: "7864:323939",
  },
  {
    name: "navbar-20",
    title: "Navbar 20",
    description:
      "Header website (floating-2-col-with-sidebar): panel rộng bằng màn hình, thanh nổi; thẻ panel hai nhóm mục và khối video, hai nút; khung menu mobile.",
    category: "marketing",
    figma: "7864:324046",
  },
  {
    name: "careers-01",
    title: "Careers 01",
    description:
      "Section tuyển dụng: đầu trang chữ trái, 6 vị trí (tên, phòng ban, mô tả, địa điểm, hình thức) xếp 2 cột; theme default và brand.",
    category: "marketing",
    figma: "1507:252424",
  },
  {
    name: "careers-02",
    title: "Careers 02",
    description:
      "Section tuyển dụng (simple-01): đầu trang giữa, 5 vị trí một cột 768 giữa trang; theme default và brand.",
    category: "marketing",
    figma: "1506:253177",
  },
  {
    name: "careers-03",
    title: "Careers 03",
    description:
      "Section tuyển dụng (simple-02): chữ trái, 5 vị trí một cột bên phải; theme default và brand.",
    category: "marketing",
    figma: "1506:253179",
  },
  {
    name: "careers-04",
    title: "Careers 04",
    description:
      "Section tuyển dụng (simple-04): đầu trang trái, 4 vị trí và ảnh bên phải; theme default và brand.",
    category: "marketing",
    figma: "1506:253183",
  },
  {
    name: "careers-05",
    title: "Careers 05",
    description:
      "Section tuyển dụng (card-01): đầu trang giữa, Tabs lọc phòng ban (mobile Select), 5 thẻ vị trí 768 giữa trang.",
    category: "marketing",
    figma: "1507:252409",
  },
  {
    name: "careers-06",
    title: "Careers 06",
    description:
      "Section tuyển dụng (card-02): chữ trái, lọc địa điểm và 5 thẻ vị trí bên phải.",
    category: "marketing",
    figma: "1507:252418",
  },
  {
    name: "careers-07",
    title: "Careers 07",
    description:
      "Section tuyển dụng (card-03): đầu trang giữa có Badge, ảnh, thẻ vị trí nhóm theo phòng ban.",
    category: "marketing",
    figma: "1507:252420",
  },
  {
    name: "careers-08",
    title: "Careers 08",
    description:
      "Section tuyển dụng (card-04): đầu trang trái có lọc địa điểm, nhóm phòng ban có cột chữ, ảnh cuối.",
    category: "marketing",
    figma: "1507:252422",
  },
  {
    name: "inline-cta-01",
    title: "Inline CTA 01",
    description:
      "Khối kêu gọi hành động chèn giữa nội dung (image): ảnh trái (mobile trên), chữ và hai nút.",
    category: "application",
    figma: "1255:131888",
  },
  {
    name: "inline-cta-02",
    title: "Inline CTA 02",
    description:
      "Khối kêu gọi hành động chèn giữa nội dung (actions): chữ và hai nút.",
    category: "application",
    figma: "1255:131889",
  },
  {
    name: "inline-cta-03",
    title: "Inline CTA 03",
    description:
      "Khối kêu gọi hành động chèn giữa nội dung (email-field): ô email có nhãn và nút đăng ký.",
    category: "application",
    figma: "1255:131908",
  },
  {
    name: "inline-cta-04",
    title: "Inline CTA 04",
    description:
      "Khối kêu gọi hành động chèn giữa nội dung (change-plan): thẻ gói có giá, mô tả và hai nút.",
    category: "application",
    figma: "1255:131909",
  },
  {
    name: "inline-cta-05",
    title: "Inline CTA 05",
    description:
      "Khối kêu gọi hành động chèn giữa nội dung (upgrade-plan): ba dòng lợi ích có dấu tích và hai nút.",
    category: "application",
    figma: "1255:131912",
  },
  {
    name: "inline-cta-06",
    title: "Inline CTA 06",
    description:
      "Khối kêu gọi hành động chèn giữa nội dung (payment-method): thẻ phương thức thanh toán (logo, hạn, email hoá đơn) và nút Edit.",
    category: "application",
    figma: "1255:131910",
  },
  {
    name: "inline-cta-07",
    title: "Inline CTA 07",
    description:
      "Khối kêu gọi hành động chèn giữa nội dung (receipt): tệp hoá đơn và hai nút.",
    category: "application",
    figma: "1255:131911",
  },
  {
    name: "bulk-action-bar-01",
    title: "Bulk action bar 01",
    description:
      "Bảng tệp chọn nhiều dòng; thanh hành động hàng loạt nổi ở đáy (Toolbar floating): số mục đã chọn, bỏ chọn, năm nút.",
    category: "application",
    figma: "13834:2304",
  },
  {
    name: "data-table-01",
    title: "Data table 01",
    description:
      "Bảng thành viên: tìm, lọc nhiều điều kiện, sắp theo cột, chọn nhiều hàng (giữ Shift chọn cả khoảng), mời và sửa bằng hộp thoại, xoá có hoàn tác, xuất CSV, ẩn cột, phân trang đầy đủ.",
    category: "application",
    figma: "1227:110480",
  },
  {
    name: "data-table-02",
    title: "Data table 02",
    description:
      "Bảng hoá đơn: ba ô chọn có nhãn (sắp xếp, trạng thái, khách hàng), khoảng ngày, ngăn lọc, nút tìm mở thành ô; mỗi hàng có Edit, Delete, xoá có hoàn tác; hàng xen kẽ nền xám.",
    category: "application",
    figma: "1229:12040",
  },
  {
    name: "data-table-03",
    title: "Data table 03",
    description:
      "Bảng công ty: nút Today, khoảng ngày có sẵn hoặc tự chọn, ô tìm và menu Filters; cột nào cũng sắp xếp được, có nhóm avatar và thanh mức dùng; thao tác từng hàng trong menu ba chấm.",
    category: "application",
    figma: "1227:115509",
  },
  {
    name: "data-table-04",
    title: "Data table 04",
    description:
      "Bảng tệp: icon loại tệp, tải tệp lên từ máy, sắp xếp và lọc theo loại, chủ sở hữu, khoảng ngày; menu ba chấm ở từng hàng, chọn nhiều hàng để chép link hoặc xoá, xoá có hoàn tác.",
    category: "application",
    figma: "1229:12241",
  },
  {
    name: "data-table-05",
    title: "Data table 05",
    description:
      "Bảng sản phẩm sửa ngay tại ô: gõ thẳng, đi bằng mũi tên, chọn trong danh sách, thêm và nhân bản hàng, hoàn tác từng lần sửa, xuất CSV.",
    category: "application",
    figma: "13806:22078",
  },
  {
    name: "metric-card-01",
    title: "Metric card 01",
    description:
      "Hàng thẻ số liệu cơ bản: icon, nhãn, giá trị, xu hướng so với tháng trước, menu ba chấm; bốn cột, hẹp dần còn hai và một.",
    category: "application",
    figma: "19005:2788",
  },
  {
    name: "metric-card-02",
    title: "Metric card 02",
    description:
      "Thẻ số liệu có vùng xu hướng tám tháng trải hết bề ngang (Spark chart), điểm cuối là số đang hiện.",
    category: "application",
    figma: "19005:2849",
  },
  {
    name: "metric-card-03",
    title: "Metric card 03",
    description:
      "Thẻ số liệu có cột theo tháng, tháng này tô đậm; số giảm mới là tốt (Refunds) vẫn tô xanh với mũi tên xuống.",
    category: "application",
    figma: "19005:2910",
  },
  {
    name: "metric-card-04",
    title: "Metric card 04",
    description:
      "Thẻ số liệu so với mục tiêu tháng: thanh tiến độ có nhãn mục tiêu và phần trăm.",
    category: "application",
    figma: "19005:2975",
  },
  {
    name: "metric-card-05",
    title: "Metric card 05",
    description:
      "Một thẻ so ba số liệu cùng loại: tiêu đề chung, ba cột chia đều; khung hẹp thì xếp dọc.",
    category: "application",
    figma: "19005:3037",
  },
  {
    name: "metric-card-06",
    title: "Metric card 06",
    description:
      "Thẻ số liệu chia theo nhóm: thanh tỉ lệ (Category bar) và từng nhóm có chấm màu, giá trị, phần trăm.",
    category: "application",
    figma: "19005:3148",
  },
  {
    name: "metric-card-07",
    title: "Metric card 07",
    description:
      "Một số liệu chính nền brand nhạt có xu hướng và nút sang báo cáo, bốn số liệu phụ xếp cạnh thành lưới.",
    category: "application",
    figma: "19005:3260",
  },
  {
    name: "metric-card-08",
    title: "Metric card 08",
    description:
      "Ô số liệu gọn cho điện thoại, hai cột; cả ô là một liên kết sang trang chi tiết.",
    category: "application",
    figma: "19005:3348",
  },
  {
    name: "metric-card-09",
    title: "Metric card 09",
    description:
      "Trạng thái đang tải của cả tám kiểu thẻ: khung xương cao đúng bằng thẻ có số liệu nên trang không nhảy khi tải xong.",
    category: "application",
    figma: "19005:3801",
  },
  {
    name: "activity-feed-01",
    title: "Activity feed 01",
    description:
      "Dòng hoạt động của nhóm, mới nhất trước, kẻ ngang giữa các mục: ai làm gì, lúc nào, kèm tệp, tin nhắn hoặc nhãn; mục chưa xem có chấm xanh.",
    category: "application",
    figma: "1254:128621",
  },
  {
    name: "activity-feed-02",
    title: "Activity feed 02",
    description:
      "Lịch sử dự án nhóm theo ngày (Today, Yesterday), chấm nối dọc từ ảnh người này sang người kế.",
    category: "application",
    figma: "1254:129961",
  },
  {
    name: "activity-feed-03",
    title: "Activity feed 03",
    description:
      "Thẻ hoạt động gần đây cỡ nhỏ cho cột bên của trang tổng quan: năm mục mới nhất và link View all.",
    category: "application",
    figma: "3251:453107",
  },
  {
    name: "filter-bar-01",
    title: "Filter bar 01",
    description:
      "Thanh lọc đơn giản trên bảng đơn hàng: ô tìm có phím tắt ⌘K, khoảng ngày và menu Filters nhiều điều kiện; màn hẹp menu thành ngăn lọc.",
    category: "application",
    figma: "12232:377438",
  },
  {
    name: "filter-bar-02",
    title: "Filter bar 02",
    description:
      "Ô tìm và hai ô chọn nhiều có nhãn (Status, Channel), nút Clear bỏ mọi bộ lọc; màn hẹp xếp hai hàng.",
    category: "application",
    figma: "12232:376161",
  },
  {
    name: "filter-bar-03",
    title: "Filter bar 03",
    description:
      "Thanh lọc nâng cao lúc mới mở: một điều kiện còn trống ngay trên thanh, điền đủ là lọc; nút đầu thêm điều kiện.",
    category: "application",
    figma: "12232:376163",
  },
  {
    name: "filter-bar-04",
    title: "Filter bar 04",
    description:
      "Thanh lọc nâng cao với ba điều kiện có sẵn, dài thì xuống dòng; màn hẹp gom vào một nút Filters có số.",
    category: "application",
    figma: "12232:376164",
  },
  {
    name: "filter-bar-05",
    title: "Filter bar 05",
    description:
      "Ba ô chọn có nhãn, Clear, khoảng ngày ghi theo tên (Last 30 days), ngăn lọc và nút kính lúp mở ô tìm.",
    category: "application",
    figma: "12232:376162",
  },
  {
    name: "filter-bar-06",
    title: "Filter bar 06",
    description:
      "Lọc theo ngày: Today, 7, 30, 90 ngày và khoảng tự chọn cùng một giá trị; ô tìm và menu Filters bên phải.",
    category: "application",
    figma: "12232:377609",
  },
  {
    name: "filter-bar-07",
    title: "Filter bar 07",
    description:
      "Tab chế độ xem (All, Paid, Pending), ô tìm và ngăn lọc; đổi tab giữ nguyên chữ tìm và bộ lọc.",
    category: "application",
    figma: "12263:408634",
  },
  {
    name: "filter-bar-08",
    title: "Filter bar 08",
    description:
      "Tab chế độ xem (All, Paid, Pending, Refunded), khoảng ngày và ngăn lọc.",
    category: "application",
    figma: "12263:584484",
  },
  {
    name: "form-section-01",
    title: "Form section 01",
    description:
      "Biểu mẫu dài chia nhóm: nhãn nhóm bên trái có dấu bắt buộc, Help icon và link, các trường bên phải; hàng nút cuối có nhóm nút, link, Cancel và Save changes.",
    category: "application",
    figma: "3275:372565",
  },
  {
    name: "form-section-02",
    title: "Form section 02",
    description:
      "Biểu mẫu ngắn trong thẻ: mời đồng nghiệp theo từng dòng email và quyền, thêm bớt dòng, lời nhắn; hàng nút cuối thẻ báo số lời mời đã gửi.",
    category: "application",
    figma: "3275:372530",
  },
  {
    name: "chat-01",
    title: "Chat 01",
    description:
      "Hộp thư: danh sách trò chuyện có tìm và lọc tin chưa đọc, hội thoại có ảnh, cuộc gọi, tệp, ô soạn tin đính kèm được; điện thoại xem lần lượt danh sách rồi hội thoại.",
    category: "application",
    figma: "18390:4738",
  },
  {
    name: "chat-02",
    title: "Chat 02",
    description:
      "Khung hỗ trợ khách: nút nổi góc dưới phải mở khung chat không chặn trang, câu hỏi gợi ý, trả lời có hiệu ứng đang gõ, số tin mới hiện trên nút khi khung đang đóng.",
    category: "application",
    figma: "9206:602532",
  },
  {
    name: "chat-03",
    title: "Chat 03",
    description:
      "Trả lời yêu cầu hỗ trợ: tin dạng dòng, thả tim, trích tin để trả lời, sao chép; ô trả lời chọn tên người gửi, câu trả lời mẫu, đính kèm; đánh dấu đã xong.",
    category: "application",
    figma: "9206:602532",
  },
  {
    name: "assistant-01",
    title: "Assistant 01",
    description:
      "Trợ lý AI cả trang: lời chào canh giữa, ô lời nhắc và gợi ý; gửi câu đầu tiên thì thành hội thoại chạy chữ, dừng được, trả lời lại, sao chép, đánh giá, đính kèm tệp.",
    category: "application",
    figma: "18369:1971",
  },
  {
    name: "assistant-02",
    title: "Assistant 02",
    description:
      "Trợ lý AI cạnh trang: bảng bên phải mở, đóng được, gợi ý theo trang đang mở, hội thoại còn nguyên khi đóng; điện thoại và máy tính bảng thì thành ngăn kéo.",
    category: "application",
    figma: "18369:1971",
  },
  {
    name: "content-01",
    title: "Content 01",
    description:
      "Section nội dung: Featured icon, tiêu đề, mô tả bên trái; bài viết (đoạn văn, tiêu đề mục) bên phải; dưới desktop xếp dọc.",
    category: "marketing",
    figma: "1431:222569",
  },
  {
    name: "content-02",
    title: "Content 02",
    description:
      "Section nội dung (simple-02): đầu mục và đường kẻ bên trái, đoạn văn hai cột.",
    category: "marketing",
    figma: "1431:222561",
  },
  {
    name: "content-03",
    title: "Content 03",
    description:
      "Section nội dung (simple-03): đầu mục rộng 768, đoạn văn hai cột bên dưới.",
    category: "marketing",
    figma: "1431:222563",
  },
  {
    name: "content-04",
    title: "Content 04",
    description: "Section nội dung (simple-04): chỉ đoạn văn hai cột.",
    category: "marketing",
    figma: "1639:463504",
  },
  {
    name: "content-05",
    title: "Content 05",
    description:
      "Section nội dung (simple-05): trích dẫn căn giữa có ảnh đại diện, tên và vai trò.",
    category: "marketing",
    figma: "1639:463539",
  },
  {
    name: "content-06",
    title: "Content 06",
    description:
      "Section nội dung (split-image-01): đầu mục và nút bên trên, bài viết trái, ảnh phải.",
    category: "marketing",
    figma: "1431:222557",
  },
  {
    name: "content-07",
    title: "Content 07",
    description:
      "Section nội dung (split-image-02): bài viết có đường kẻ và hai nút bên trái, ảnh có thẻ tên ở đáy bên phải.",
    category: "marketing",
    figma: "1431:222565",
  },
  {
    name: "content-08",
    title: "Content 08",
    description:
      "Section nội dung (split-image-03): đầu mục, bài viết, hai nút căn giữa dọc bên trái, ảnh cao bên phải.",
    category: "marketing",
    figma: "1431:222567",
  },
  {
    name: "content-09",
    title: "Content 09",
    description:
      "Section nội dung (rich-text-01): bài viết dài một cột: đoạn mở đầu, tiêu đề mục, ảnh ngang và dọc có chú thích, trích dẫn, khung nổi bật, tác giả và nút chia sẻ.",
    category: "marketing",
    figma: "1646:383132",
  },
  {
    name: "content-10",
    title: "Content 10",
    description:
      "Section nội dung (rich-text-02): trang chính sách một cột: đoạn văn và tiêu đề mục lg, md.",
    category: "marketing",
    figma: "1646:383254",
  },
  {
    name: "pricing-02",
    title: "Pricing 02",
    description:
      "Đầu trang bảng giá: tiêu đề canh giữa, nút chuyển Monthly/Annual đổi giá, hai thẻ gói có danh sách tính năng hai cột.",
    category: "marketing",
    figma: "1393:4435",
  },
  {
    name: "pricing-03",
    title: "Pricing 03",
    description:
      "Đầu trang bảng giá dạng bảng so sánh: nút chuyển Monthly/Annual, bảng tính năng ba gói theo nhóm (dưới desktop xếp từng gói).",
    category: "marketing",
    figma: "1356:194746",
  },
  {
    name: "pricing-04",
    title: "Pricing 04",
    description:
      "Section bảng giá: tiêu đề và mô tả bên trái, hai thẻ gói có Featured icon bên phải; dưới desktop xếp dọc.",
    category: "marketing",
    figma: "1356:194074",
  },
  {
    name: "pricing-05",
    title: "Pricing 05",
    description:
      'Section bảng giá: ba thẻ giá đặt trên, dấu tích xanh; gói nổi bật có chú thích "Most popular!" và mũi tên vẽ tay.',
    category: "marketing",
    figma: "1394:210847",
  },
  {
    name: "pricing-06",
    title: "Pricing 06",
    description:
      "Section bảng giá: ba dòng lợi ích có Featured icon bên trái, một thẻ gói có danh sách tính năng hai cột bên phải.",
    category: "marketing",
    figma: "1356:194346",
  },
  {
    name: "pricing-07",
    title: "Pricing 07",
    description:
      "Section bảng giá: đầu canh giữa, ba thẻ gói có hai nút Get started và Chat to sales, danh sách tính năng dấu tích viền.",
    category: "marketing",
    figma: "1394:210985",
  },
  {
    name: "pricing-08",
    title: "Pricing 08",
    description:
      "Section bảng giá: chữ bên trái, hai thẻ gói nền xám có Featured icon nổi trên mép, dấu tích viền.",
    category: "marketing",
    figma: "1652:380515",
  },
  {
    name: "pricing-09",
    title: "Pricing 09",
    description:
      "Đầu trang bảng giá: Header section canh trái (h1), ba thẻ gói có Featured icon.",
    category: "marketing",
    figma: "1356:192892",
  },
  {
    name: "pricing-10",
    title: "Pricing 10",
    description:
      "Đầu trang bảng giá: Header section canh trái, ba thẻ gói, mũi tên vẽ tay Most popular.",
    category: "marketing",
    figma: "1393:775",
  },
  {
    name: "pricing-11",
    title: "Pricing 11",
    description:
      "Đầu trang bảng giá: Header section canh giữa có hai nút, ba thẻ nền xám với Featured icon nổi mép trên.",
    category: "marketing",
    figma: "1393:1949",
  },
  {
    name: "pricing-12",
    title: "Pricing 12",
    description:
      "Đầu trang bảng giá: Header section canh giữa có Tabs Monthly/Annual đổi giá, ba thẻ gói hai nút.",
    category: "marketing",
    figma: "1356:194434",
  },
  {
    name: "pricing-13",
    title: "Pricing 13",
    description:
      "Đầu trang bảng giá nền brand nhạt, mép góc cạnh, Switch đổi giá năm, tháng, ba thẻ gói có Featured icon.",
    category: "marketing",
    figma: "1356:193784",
  },
  {
    name: "pricing-14",
    title: "Pricing 14",
    description:
      "Đầu trang bảng giá nền xám, hai nút; ba thẻ badge đè lên nền, hai nút mỗi thẻ.",
    category: "marketing",
    figma: "1393:5827",
  },
  {
    name: "pricing-15",
    title: "Pricing 15",
    description:
      "Đầu trang bảng giá có Tabs đổi giá; thẻ giữa có dải Most popular plan, hai thẻ bên canh đáy.",
    category: "marketing",
    figma: "1356:194586",
  },
  {
    name: "pricing-16",
    title: "Pricing 16",
    description:
      "Đầu trang bảng giá có Tabs đổi giá; ba thẻ nền brand nhạt có Featured icon.",
    category: "marketing",
    figma: "1357:1613",
  },
  {
    name: "pricing-17",
    title: "Pricing 17",
    description:
      "Đầu trang bảng giá có Tabs đổi giá; ba thẻ badge liền một khung, vạch brand trên cùng.",
    category: "marketing",
    figma: "1356:193918",
  },
  {
    name: "pricing-18",
    title: "Pricing 18",
    description:
      "Đầu trang bảng giá canh trái; ba thẻ nền brand nhạt, dòng tích tô đặc.",
    category: "marketing",
    figma: "1357:1599",
  },
  {
    name: "pricing-19",
    title: "Pricing 19",
    description:
      "Đầu trang bảng giá nền brand, Tabs pill-brand; ba thẻ Badge group đè lên nền.",
    category: "marketing",
    figma: "1356:193628",
  },
  {
    name: "pricing-20",
    title: "Pricing 20",
    description:
      "Đầu trang bảng giá canh trái, Tabs và thanh trượt số người dùng; bảng so sánh ba gói, cột Business viền brand.",
    category: "marketing",
    figma: "1356:194790",
  },
  {
    name: "blog-02",
    title: "Blog 02",
    description:
      "Trang danh sách blog: tìm kiếm, tab lọc chủ đề, sắp xếp, lưới bài có thẻ đăng ký bản tin, phân trang.",
    category: "marketing",
    figma: "1398:2990",
  },
  {
    name: "blog-03",
    title: "Blog 03",
    description:
      "Trang blog có bài nổi bật: ảnh lớn có chữ phủ, tab lọc chủ đề, sắp xếp, lưới bài, phân trang.",
    category: "marketing",
    figma: "5041:374625",
  },
  {
    name: "blog-04",
    title: "Blog 04",
    description:
      "Trang blog có thanh bên: ô đăng ký email ở đầu trang, tìm kiếm và Tabs dọc lọc chủ đề, lưới hai cột, phân trang.",
    category: "marketing",
    figma: "1398:3130",
  },
  {
    name: "blog-05",
    title: "Blog 05",
    description:
      "Thư viện bài viết: đầu trang xám có ô đăng ký email, lưới bài đè lên nền xám, nhãn chủ đề và thời gian đọc, phân trang.",
    category: "marketing",
    figma: "1398:3032",
  },
  {
    name: "blog-06",
    title: "Blog 06",
    description:
      "Trang blog thẻ ngang: đầu trang hai cột có ô đăng ký email, Tabs lọc chủ đề (mobile là Select), lưới hai cột, phân trang.",
    category: "marketing",
    figma: "1398:3114",
  },
  {
    name: "blog-07",
    title: "Blog 07",
    description:
      "Trang blog đầu trang màu brand có ô đăng ký email, lưới bài đè lên nền, thẻ có hàng tag nhiều màu, phân trang.",
    category: "marketing",
    figma: "1398:3040",
  },
  {
    name: "blog-08",
    title: "Blog 08",
    description:
      "Trang blog đầu trang brand có ô đăng ký email, lưới thẻ có dải mờ trên ảnh, nút Load more thay phân trang.",
    category: "marketing",
    figma: "1398:3070",
  },
  {
    name: "blog-09",
    title: "Blog 09",
    description:
      "Thư viện bài viết thẻ lớn: đầu trang xám hai cột có ô đăng ký email, Tabs lọc chủ đề (mobile là Select), lưới hai cột, phân trang.",
    category: "marketing",
    figma: "1398:3098",
  },
  {
    name: "blog-10",
    title: "Blog 10",
    description:
      "Trang blog có bài nổi bật lớn: đầu trang có ô đăng ký email, thẻ nổi bật rộng đầy, lưới thẻ có hàng tag, phân trang.",
    category: "marketing",
    figma: "1398:3207",
  },
  {
    name: "blog-11",
    title: "Blog 11",
    description:
      "Như blog-10 nhưng đầu trang màu brand, phần bài đè lên nền (theme brand).",
    category: "marketing",
    figma: "1398:3692",
  },
  {
    name: "blog-12",
    title: "Blog 12",
    description:
      "Trang blog có bài nổi bật ảnh lớn, thanh bên tìm kiếm và Tabs dọc lọc chủ đề, lưới hai cột, phân trang.",
    category: "marketing",
    figma: "5042:378066",
  },
  {
    name: "blog-13",
    title: "Blog 13",
    description:
      "Trang blog có thanh bên tìm kiếm và Tabs dọc lọc chủ đề, bài đầu nổi bật chiếm cả hàng, lưới hai cột, phân trang.",
    category: "marketing",
    figma: "1398:3146",
  },
  {
    name: "blog-14",
    title: "Blog 14",
    description:
      "Thư viện bài viết có ô đăng ký email, bài đầu nổi bật chiếm cả hàng, lưới hai cột thẻ lớn, phân trang.",
    category: "marketing",
    figma: "1398:3159",
  },
  {
    name: "blog-15",
    title: "Blog 15",
    description:
      "Trang blog hai phần: bài gần đây (một thẻ lớn, hai thẻ ngang) và tất cả bài (lưới ba cột, phân trang), có ô đăng ký email.",
    category: "marketing",
    figma: "1398:3167",
  },
  {
    name: "blog-16",
    title: "Blog 16",
    description:
      "Thư viện bài viết có bài nổi bật ảnh lớn, tab lọc chủ đề kèm ô tìm kiếm, lưới ba cột và nút Load more.",
    category: "marketing",
    figma: "1398:3229",
  },
  {
    name: "blog-17",
    title: "Blog 17",
    description:
      "Danh sách bài một cột giữa trang (thẻ ngang), đầu trang có ô đăng ký email, phân trang.",
    category: "marketing",
    figma: "1398:4770",
  },
  {
    name: "blog-18",
    title: "Blog 18",
    description:
      "Section blog: đầu section chữ trái, lưới hai cột thẻ lớn có dải mờ trên ảnh, nút xem tất cả bên phải.",
    category: "marketing",
    figma: "1398:6030",
  },
  {
    name: "blog-19",
    title: "Blog 19",
    description:
      "Section blog: đầu section chữ giữa, ba thẻ có hàng tag, nút xem tất cả ở giữa.",
    category: "marketing",
    figma: "1398:6043",
  },
  {
    name: "blog-20",
    title: "Blog 20",
    description:
      "Section blog: đầu section chữ giữa, bốn thẻ ngang xếp hai cột, có tác giả.",
    category: "marketing",
    figma: "1398:6056",
  },
  {
    name: "blog-21",
    title: "Blog 21",
    description:
      "Section blog chia hai bên: chữ và nút bên trái, hai thẻ có nhãn thời gian đọc bên phải.",
    category: "marketing",
    figma: "1398:10880",
  },
  {
    name: "blog-22",
    title: "Blog 22",
    description:
      "Section blog chia hai bên: chữ và nút bên trái, hai thẻ ngang xếp dọc bên phải.",
    category: "marketing",
    figma: "1398:13919",
  },
  {
    name: "blog-23",
    title: "Blog 23",
    description:
      "Section blog có dải thẻ cuộn ngang (Carousel) tràn mép phải, nút mũi tên, nút xem tất cả.",
    category: "marketing",
    figma: "1398:11314",
  },
  {
    name: "blog-24",
    title: "Blog 24",
    description:
      "Section blog có dải thẻ có hàng tag cuộn ngang (Carousel), nút mũi tên, nút xem tất cả.",
    category: "marketing",
    figma: "1398:12925",
  },
  {
    name: "blog-post-01",
    title: "Blog post 01",
    description:
      "Trang bài viết blog: đầu trang có tag, ảnh bìa lớn, thân bài (tiêu đề mục, ảnh, trích dẫn, khung nổi bật), tác giả và chia sẻ.",
    category: "marketing",
    figma: "1429:222455",
  },
  {
    name: "blog-post-02",
    title: "Blog post 02",
    description:
      "Trang bài viết blog: đầu trang có dải ảnh cuộn ngang (Carousel), thân bài, tác giả và tag.",
    category: "marketing",
    figma: "1429:223062",
  },
  {
    name: "blog-post-03",
    title: "Blog post 03",
    description:
      "Trang bài viết blog: đầu trang căn giữa có tác giả, ảnh bìa, thân bài, tag và chia sẻ.",
    category: "marketing",
    figma: "1429:222457",
  },
  {
    name: "blog-post-04",
    title: "Blog post: simple",
    description:
      "Trang văn bản dài (chính sách, điều khoản): đầu trang căn giữa có Tabs đổi toàn văn và tóm tắt, thân bài không ảnh.",
    category: "marketing",
    figma: "1429:223066",
  },
  {
    name: "blog-post-05",
    title: "Blog post: large image with newsletter",
    description:
      "Trang bài viết có ảnh bìa rộng, hàng tác giả và ngày, thân bài kèm cột thẻ đăng ký bản tin.",
    category: "marketing",
    figma: "1429:223044",
  },
  {
    name: "blog-post-06",
    title: "Blog post: split image",
    description:
      "Trang bài viết có đầu trang chia đôi chữ và ảnh, thân bài, chia sẻ cuối bài.",
    category: "marketing",
    figma: "1429:223036",
  },
  {
    name: "blog-post-07",
    title: "Blog post: image left",
    description:
      "Trang bài viết dạng du ký: ảnh bên trái, chữ có icon vị trí và tác giả bên phải, thân bài, chia sẻ.",
    category: "marketing",
    figma: "1429:223064",
  },
  {
    name: "blog-post-08",
    title: "Blog post: split framed image",
    description:
      "Trang bài viết: chữ trái, ảnh đứng trên nền xám bên phải, thân bài, chia sẻ cuối bài.",
    category: "marketing",
    figma: "1429:223058",
  },
  {
    name: "blog-post-09",
    title: "Blog post: table of contents",
    description:
      "Trang bài viết có thanh bên dính: mục lục, người đóng góp, đăng ký bản tin, chia sẻ.",
    category: "marketing",
    figma: "1429:223034",
  },
  {
    name: "blog-post-10",
    title: "Blog post: sticky image",
    description:
      "Trang bài viết (podcast, phỏng vấn): ảnh dính bên trái, chữ và thân bài bên phải, hàng tag cuối bài.",
    category: "marketing",
    figma: "1429:223060",
  },
  {
    name: "blog-post-11",
    title: "Blog post: featured with arrow",
    description:
      "Trang bài viết chữ lớn, ảnh đứng có mũi tên vẽ tay, thanh bên mục lục dính, hàng tag cuối bài.",
    category: "marketing",
    figma: "1429:223056",
  },
  {
    name: "blog-post-12",
    title: "Blog post: brand header",
    description:
      "Trang bài viết có đầu trang nền brand căn giữa, ảnh bìa đè lên đáy, tag và chia sẻ cuối bài.",
    category: "marketing",
    figma: "1429:223052",
  },
  {
    name: "faq-02",
    title: "FAQ: cards",
    description:
      "Section hỏi đáp dạng thẻ: icon bên trái, mục đang mở có nền; hai theme default và brand.",
    category: "marketing",
    figma: "1360:3709",
  },
  {
    name: "faq-03",
    title: "FAQ: split",
    description:
      "Section hỏi đáp hai cột: chữ bên trái, danh sách hỏi đáp bên phải; hai theme default và brand.",
    category: "marketing",
    figma: "1360:3707",
  },
  {
    name: "faq-04",
    title: "FAQ: split cards",
    description:
      "Section hỏi đáp hai cột: chữ bên trái, hỏi đáp dạng thẻ bên phải; hai theme default và brand.",
    category: "marketing",
    figma: "1360:3705",
  },
  {
    name: "faq-05",
    title: "FAQ: grid",
    description:
      "Lưới 3 cột hỏi đáp luôn mở, có link Learn more, thẻ liên hệ ngang; hai theme default và brand.",
    category: "marketing",
    figma: "1360:3702",
  },
  {
    name: "faq-06",
    title: "FAQ: icon grid centered",
    description:
      "Lưới 3 cột hỏi đáp căn giữa có featured icon, thẻ liên hệ có nhóm avatar; hai theme default và brand.",
    category: "marketing",
    figma: "1360:3696",
  },
  {
    name: "faq-07",
    title: "FAQ: icon grid",
    description:
      "Lưới 3 cột hỏi đáp căn trái có featured icon, thẻ liên hệ ngang; hai theme default và brand.",
    category: "marketing",
    figma: "1360:3698",
  },
  {
    name: "faq-08",
    title: "FAQ: icon list with image",
    description:
      "Danh sách hỏi đáp có featured icon bên cạnh ảnh; hai theme default và brand.",
    category: "marketing",
    figma: "1360:3700",
  },
  {
    name: "social-proof-02",
    title: "Social proof: cards",
    description:
      "Lưới 8 thẻ logo công ty (style badge); hai theme default và brand.",
    category: "marketing",
    figma: "7964:17882",
  },
  {
    name: "social-proof-03",
    title: "Social proof: masked",
    description:
      "Dải logo một hàng, hai mép mờ dần; hai theme default và brand.",
    category: "marketing",
    figma: "7963:10612",
  },
  {
    name: "social-proof-04",
    title: "Social proof: dual",
    description: "Hai hàng logo công ty; hai theme default và brand.",
    category: "marketing",
    figma: "4045:426320",
  },
  {
    name: "social-proof-05",
    title: "Social proof: card",
    description:
      "Dải logo công ty trong thẻ nền xám; hai theme default và brand.",
    category: "marketing",
    figma: "1667:399453",
  },
  {
    name: "press-01",
    title: "Press 01",
    description:
      "Dải logo báo chí: câu dẫn giữa và 6 logo mẫu một màu (desktop một hàng, mobile xếp dọc); theme default và brand.",
    category: "marketing",
    figma: "1345:564",
  },
  {
    name: "metrics-02",
    title: "Metrics: centered",
    description:
      "Đầu căn giữa có featured icon, 3 số liệu cách vạch dọc; hai theme default và brand.",
    category: "marketing",
    figma: "1369:3046",
  },
  {
    name: "metrics-03",
    title: "Metrics: minimal",
    description:
      "Chỉ dải 4 số liệu có vạch trên dưới; hai theme default và brand.",
    category: "marketing",
    figma: "1374:97",
  },
  {
    name: "metrics-04",
    title: "Metrics: card",
    description:
      "3 số liệu trong thẻ nền xám hoặc nền brand; hai theme default và brand.",
    category: "marketing",
    figma: "1369:5123",
  },
  {
    name: "metrics-05",
    title: "Metrics: with actions",
    description: "Tiêu đề và hai nút một hàng, 4 số liệu có mô tả bên dưới.",
    category: "marketing",
    figma: "1369:4601",
  },
  {
    name: "metrics-06",
    title: "Metrics: with icons",
    description:
      "Tiêu đề và hai nút bên trái, lưới 2 x 2 số liệu có featured icon bên phải.",
    category: "marketing",
    figma: "1369:4620",
  },
  {
    name: "metrics-07",
    title: "Metrics split image",
    description: "Section số liệu: đầu căn giữa, lưới 2x2 số liệu cạnh ảnh.",
    category: "marketing",
    figma: "1369:702",
  },
  {
    name: "metrics-08",
    title: "Metrics image left",
    description:
      "Section số liệu: ảnh bên trái, tiêu đề và lưới 2x2 số liệu bên phải.",
    category: "marketing",
    figma: "1369:702",
  },
  {
    name: "metrics-09",
    title: "Metrics image cards",
    description: "Section số liệu: ba thẻ kính chữ trắng đặt trên ảnh.",
    category: "marketing",
    figma: "1369:702",
  },
  {
    name: "metrics-10",
    title: "Metrics brand image cards",
    description:
      "Section số liệu nền brand: tiêu đề, hai nút, ba thẻ kính sáng đè lên ảnh.",
    category: "marketing",
    figma: "1369:702",
  },
  {
    name: "testimonial-02",
    title: "Testimonial logo",
    description: "Section trích dẫn căn giữa có logo công ty phía trên.",
    category: "marketing",
    figma: "1377:11884",
  },
  {
    name: "testimonial-03",
    title: "Testimonial logos",
    description:
      "Section trích dẫn căn giữa kèm dải logo khách hàng; mobile xem từng logo bằng nút mũi tên.",
    category: "marketing",
    figma: "1377:11884",
  },
  {
    name: "testimonial-04",
    title: "Testimonial image",
    description: "Section trích dẫn căn trái cạnh ảnh vuông, có đánh giá sao.",
    category: "marketing",
    figma: "1377:11884",
  },
  {
    name: "testimonial-05",
    title: "Testimonial card",
    description: "Section trích dẫn căn giữa trong thẻ, có dòng phụ.",
    category: "marketing",
    figma: "1377:11884",
  },
  {
    name: "testimonial-06",
    title: "Testimonial card video",
    description:
      "Thẻ trích dẫn chuyển slide bên trái, ảnh có nút phát video bên phải.",
    category: "marketing",
    figma: "1377:11884",
  },
  {
    name: "testimonial-07",
    title: "Testimonial split image",
    description:
      "Trích dẫn chuyển slide bằng nút mũi tên, nửa phải là ảnh có thẻ tên nổi.",
    category: "marketing",
    figma: "1377:11884",
  },
  {
    name: "testimonial-08",
    title: "Testimonial image panel",
    description:
      "Trích dẫn có sao chuyển slide, ảnh bên phải có dải tên ở đáy.",
    category: "marketing",
    figma: "1377:11884",
  },
  {
    name: "testimonial-09",
    title: "Testimonial image right",
    description: "Trích dẫn có sao và avatar chuyển slide, ảnh bên phải.",
    category: "marketing",
    figma: "1377:11884",
  },
  {
    name: "testimonial-10",
    title: "Testimonial abstract image",
    description: "Trích dẫn chuyển slide cạnh cụm ảnh đặt tự do.",
    category: "marketing",
    figma: "1377:11884",
  },
  {
    name: "testimonial-11",
    title: "Testimonial logo cards",
    description: "Lưới 4 thẻ đánh giá có logo công ty và tích xác minh.",
    category: "marketing",
    figma: "1377:11884",
  },
  {
    name: "testimonial-12",
    title: "Testimonial wall",
    description: "Lưới 6 thẻ đánh giá có sao và tích xác minh (wall of love).",
    category: "marketing",
    figma: "1377:11884",
  },
  {
    name: "testimonial-13",
    title: "Testimonial masonry",
    description: "Lưới so le 3 cột thẻ đánh giá có logo, đáy mờ dần.",
    category: "marketing",
    figma: "1377:11884",
  },
  {
    name: "testimonial-14",
    title: "Testimonial glass cards",
    description:
      "Dải ảnh cuộn ngang, khung tên kính mờ nổi hoặc sát mép, trích dẫn hiện khi rê chuột; màn cảm ứng thì hiện sẵn.",
    category: "marketing",
    figma: "1377:11884",
  },
  {
    name: "testimonial-15",
    title: "Testimonial glass grid",
    description:
      "Lưới 3 cột thẻ ảnh có khung tên kính mờ; mobile hiện 3 thẻ và nút Load more.",
    category: "marketing",
    figma: "1377:11884",
  },
  {
    name: "testimonial-16",
    title: "Testimonial case studies",
    description:
      "Dải thẻ màu cuộn ngang: khung kính có trích dẫn, link Read case study và logo công ty.",
    category: "marketing",
    figma: "1377:11884",
  },
  {
    name: "team-02",
    title: "Team centered",
    description: "Lưới 4 cột thành viên căn giữa: avatar, tên, chức danh.",
    category: "marketing",
    figma: "1497:249247",
  },
  {
    name: "team-03",
    title: "Team grid",
    description:
      "Lưới 4 cột thành viên chữ trái: avatar, giới thiệu, mạng xã hội.",
    category: "marketing",
    figma: "1497:249247",
  },
  {
    name: "team-04",
    title: "Team cards",
    description: "Thẻ thành viên nền xám 4 cột, đầu trang có hai nút.",
    category: "marketing",
    figma: "1497:249247",
  },
  {
    name: "team-05",
    title: "Team image cards",
    description:
      "Lưới 4 cột thành viên có ảnh vuông và giới thiệu, đầu trang căn giữa có hai nút.",
    category: "marketing",
    figma: "1497:249247",
  },
  {
    name: "team-06",
    title: "Team image grid",
    description:
      "Lưới 4 cột thành viên có ảnh vuông, đầu trang chữ trái có hai nút bên phải.",
    category: "marketing",
    figma: "1497:249247",
  },
  {
    name: "team-07",
    title: "Team image left",
    description:
      "Lưới 2 cột thành viên ảnh bên trái, giới thiệu và mạng xã hội bên phải.",
    category: "marketing",
    figma: "1497:249247",
  },
  {
    name: "team-08",
    title: "Team carousel",
    description:
      "Dải thành viên cuộn ngang có ảnh vuông, nút mũi tên cuộn từng thẻ.",
    category: "marketing",
    figma: "1497:249247",
  },
  {
    name: "team-09",
    title: "Team glass cards",
    description:
      "Lưới 3 cột thẻ ảnh có khung tên kính mờ nổi, đầu trang căn giữa có hai nút.",
    category: "marketing",
    figma: "1497:249247",
  },
  {
    name: "team-10",
    title: "Team glass grid",
    description:
      "Lưới 3 cột thẻ ảnh có khung tên kính mờ sát mép, đầu trang chữ trái.",
    category: "marketing",
    figma: "1497:249247",
  },
  {
    name: "team-11",
    title: "Team glass split",
    description: "Đầu trang cột trái, lưới 2 cột 4 thẻ ảnh kính mờ bên phải.",
    category: "marketing",
    figma: "1497:249247",
  },
  {
    name: "team-12",
    title: "Team glass carousel",
    description: "Dải thẻ ảnh kính mờ cuộn ngang, nút mũi tên cuộn từng thẻ.",
    category: "marketing",
    figma: "1497:249247",
  },
  {
    name: "team-13",
    title: "Team collage",
    description:
      "Cụm thẻ ảnh kính mờ lớn nhỏ xen kẽ, đầu trang căn giữa có hai nút.",
    category: "marketing",
    figma: "1497:249247",
  },
  {
    name: "team-14",
    title: "Team collage split",
    description: "Đầu trang bên trái, cụm 5 ảnh đặt tự do bên phải.",
    category: "marketing",
    figma: "1497:249247",
  },
  {
    name: "newsletter-03",
    title: "Newsletter left",
    description: "Chữ trái, ô đăng ký email bên phải; theme default và brand.",
    category: "marketing",
    figma: "1365:208633",
  },
  {
    name: "newsletter-04",
    title: "Newsletter card centered",
    description: "Thẻ căn giữa có tiêu đề, mô tả và ô đăng ký email.",
    category: "marketing",
    figma: "1365:208633",
  },
  {
    name: "newsletter-05",
    title: "Newsletter iPhone mockup",
    description:
      "Section đăng ký bản tin: chữ và ô email bên trái, khung iPhone dựng bằng CSS (màn hình dashboard mẫu) bên phải",
    category: "marketing",
    figma: "1365:209030",
  },
  {
    name: "newsletter-06",
    title: "Newsletter iPhone notifications",
    description:
      "Section đăng ký bản tin: chữ và ô email bên trái, mảng nền có khung iPhone và chồng thông báo bên phải",
    category: "marketing",
    figma: "1365:209083",
  },
  {
    name: "newsletter-07",
    title: "Newsletter two iPhones",
    description:
      "Section đăng ký bản tin: chữ và ô email bên trái, hai khung iPhone chồng lệch trên mảng nền bên phải",
    category: "marketing",
    figma: "1365:209121",
  },
  {
    name: "newsletter-08",
    title: "Newsletter iPhone card",
    description:
      "Section đăng ký bản tin trong thẻ nền brand: chữ và ô email bên trái, khung iPhone và chồng thông báo bên phải",
    category: "marketing",
    figma: "1365:209183",
  },
  {
    name: "newsletter-09",
    title: "Newsletter screen mockup",
    description:
      "Section đăng ký bản tin: tiêu đề, 3 dòng có dấu kiểm và ô email bên trái, khung màn hình dashboard tràn ra phải",
    category: "marketing",
    figma: "1365:209133",
  },
  {
    name: "newsletter-10",
    title: "Newsletter screen and iPhone",
    description:
      "Section đăng ký bản tin: chữ và ô email bên trái, màn hình phẳng 3:2 và khung iPhone đè lên bên phải",
    category: "marketing",
    figma: "1365:209148",
  },
  {
    name: "newsletter-11",
    title: "Newsletter centered screen",
    description:
      "Section đăng ký bản tin căn giữa, khung màn hình dashboard lớn bên dưới bị cắt ở mép section",
    category: "marketing",
    figma: "1365:209591",
  },
  {
    name: "newsletter-12",
    title: "Newsletter screen card",
    description:
      "Section đăng ký bản tin trong thẻ nền xám: chữ và ô email bên trái, khung màn hình bị cắt ở mép thẻ bên phải",
    category: "marketing",
    figma: "1365:209171",
  },
  {
    name: "promo-banner-01",
    title: "Promo banner 01",
    description:
      "Khối quảng bá có ô đăng ký nhận tin: dải tràn ngang ở mép trên trang hoặc thẻ nổi trong trang, hai theme default và brand; gửi xong hiện lời xác nhận tại chỗ.",
    category: "marketing",
    figma: "1130:89330",
  },
  {
    name: "promo-banner-02",
    title: "Promo banner 02",
    description:
      "Khối quảng bá có một hoặc hai nút: tin tức với nút đọc thêm, hỏi cookie với Decline và Allow; dải tràn ngang hoặc thẻ nổi, hai theme.",
    category: "marketing",
    figma: "1130:89333",
  },
  {
    name: "promo-banner-03",
    title: "Promo banner 03",
    description:
      "Khối quảng bá mỏng chỉ có chữ, cao 48, cho thông báo ngắn ở mép trên trang; dải tràn ngang hoặc thẻ nổi, hai theme.",
    category: "marketing",
    figma: "1624:424211",
  },
  {
    name: "promo-banner-04",
    title: "Promo banner 04",
    description:
      "Khối quảng bá đếm ngược tới hạn thật: giờ, phút, giây (hơn một ngày thì thêm ngày), trình đọc chỉ nghe các mốc lớn, hết giờ hiện dòng báo đã kết thúc.",
    category: "marketing",
    figma: "11973:557943",
  },
  {
    name: "cta-03",
    title: "CTA left",
    description: "Section kêu gọi hành động: chữ trái, hai nút bên phải",
    category: "marketing",
    figma: "1365:198680",
  },
  {
    name: "cta-04",
    title: "CTA card centered",
    description: "Section kêu gọi hành động trong thẻ, chữ và nút căn giữa",
    category: "marketing",
    figma: "1624:435579",
  },
  {
    name: "cta-05",
    title: "CTA with logos",
    description:
      "Section kêu gọi hành động: chữ và dải logo khách hàng bên trái, hai nút bên phải",
    category: "marketing",
    figma: "1365:198682",
  },
  {
    name: "cta-06",
    title: "CTA logos split",
    description:
      "Section kêu gọi hành động hai cột: chữ và nút bên trái, lưới logo khách hàng bên phải",
    category: "marketing",
    figma: "1365:198684",
  },
  {
    name: "cta-07",
    title: "CTA iPhone mockup",
    description:
      "Kêu gọi hành động với hai nút cạnh khung iPhone dựng bằng CSS hiển thị dashboard mẫu.",
    category: "marketing",
    figma: "1365:198710",
  },
  {
    name: "cta-08",
    title: "CTA iPhone notifications",
    description:
      "Kêu gọi hành động với khung iPhone trên mảng nền và chồng thông báo lấn ra trái.",
    category: "marketing",
    figma: "1365:198712",
  },
  {
    name: "cta-09",
    title: "CTA two iPhones",
    description:
      "Kêu gọi hành động với hai khung iPhone chồng lệch trên mảng nền.",
    category: "marketing",
    figma: "1365:198714",
  },
  {
    name: "cta-10",
    title: "CTA iPhone card",
    description:
      "Thẻ kêu gọi hành động nền thương hiệu với khung iPhone và thông báo bị cắt ở mép thẻ.",
    category: "marketing",
    figma: "1365:198716",
  },
  {
    name: "cta-11",
    title: "CTA screen mockup",
    description:
      "Kêu gọi hành động với danh sách lợi ích và khung màn hình tràn ra mép phải.",
    category: "marketing",
    figma: "1365:198725",
  },
  {
    name: "cta-12",
    title: "CTA screen and iPhone",
    description:
      "Kêu gọi hành động với màn hình phẳng 3:2 và khung iPhone đè lên.",
    category: "marketing",
    figma: "1365:198723",
  },
  {
    name: "cta-13",
    title: "CTA screen centered",
    description:
      "Kêu gọi hành động căn giữa, khung màn hình cỡ lớn bị cắt ở mép dưới section.",
    category: "marketing",
    figma: "1365:198721",
  },
  {
    name: "cta-14",
    title: "CTA screen card",
    description: "Thẻ kêu gọi hành động với khung màn hình bị cắt ở mép thẻ.",
    category: "marketing",
    figma: "1365:198719",
  },
  {
    name: "cta-15",
    title: "CTA abstract images",
    description: "Kêu gọi hành động cạnh cụm 5 ảnh đặt tự do.",
    category: "marketing",
    figma: "1365:198726",
  },
  {
    name: "cta-16",
    title: "CTA split image",
    description:
      "Kêu gọi hành động chia đôi: chữ có danh sách lợi ích, nửa còn lại là ảnh cao trọn section.",
    category: "marketing",
    figma: "1365:198709",
  },
  {
    name: "cta-17",
    title: "CTA split image columns",
    description: "Kêu gọi hành động hai cột: chữ và hai nút cạnh ảnh.",
    category: "marketing",
    figma: "1365:198707",
  },
  {
    name: "cta-18",
    title: "CTA split image centered",
    description:
      "Kêu gọi hành động căn giữa trên nền xám, ảnh rộng đè lên mép dưới.",
    category: "marketing",
    figma: "1365:198705",
  },
  {
    name: "cta-19",
    title: "CTA split image card",
    description: "Thẻ kêu gọi hành động nền thương hiệu với ảnh bên phải.",
    category: "marketing",
    figma: "1365:198703",
  },
  {
    name: "cta-20",
    title: "CTA split image quote",
    description:
      "Kêu gọi hành động chia đôi, ảnh có thẻ trích dẫn nổi và nút chuyển.",
    category: "marketing",
    figma: "1375:201397",
  },
  {
    name: "cta-21",
    title: "CTA split image quote columns",
    description:
      "Kêu gọi hành động hai cột, ảnh có thẻ trích dẫn sát đáy và nút chuyển.",
    category: "marketing",
    figma: "1375:201399",
  },
  {
    name: "cta-22",
    title: "CTA split image quote reverse",
    description: "Như cta-20 nhưng ảnh nằm bên trái.",
    category: "marketing",
    figma: "1375:201514",
  },
  {
    name: "cta-23",
    title: "CTA split image quote columns reverse",
    description: "Như cta-21 nhưng ảnh nằm cột trái.",
    category: "marketing",
    figma: "1375:201710",
  },
  {
    name: "contact-03",
    title: "Contact 03",
    description:
      "Ba kênh liên hệ căn giữa, không có phần đầu (Figma simple-icons-01), theme default và brand.",
    category: "marketing",
    figma:
      "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1438-267698",
  },
  {
    name: "contact-04",
    title: "Contact 04",
    description:
      "Section liên hệ căn trái: phần đầu và ba kênh (Figma simple-icons-03), theme default và brand.",
    category: "marketing",
    figma:
      "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1438-267698",
  },
  {
    name: "contact-05",
    title: "Contact 05",
    description:
      "Danh sách sáu địa điểm cửa hàng cạnh phần đầu (Figma simple-icons-04), theme default và brand.",
    category: "marketing",
    figma:
      "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1438-267698",
  },
  {
    name: "contact-06",
    title: "Contact 06",
    description:
      "Phần đầu căn trái và bốn thẻ liên hệ có Featured icon (Figma icon-cards-01).",
    category: "marketing",
    figma:
      "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1438-267698",
  },
  {
    name: "contact-07",
    title: "Contact 07",
    description:
      "Phần đầu bên trái, lưới 2x2 thẻ liên hệ có icon bên phải (Figma icon-cards-02).",
    category: "marketing",
    figma:
      "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1438-267698",
  },
  {
    name: "contact-08",
    title: "Contact 08",
    description:
      "Phần đầu căn giữa có badge, ảnh rộng và ba thẻ liên hệ (Figma icon-cards-03).",
    category: "marketing",
    figma:
      "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1438-267698",
  },
  {
    name: "contact-09",
    title: "Contact 09",
    description: "Ảnh bên trái, form liên hệ bên phải (Figma simple-form-02).",
    category: "marketing",
    figma:
      "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1438-267698",
  },
  {
    name: "contact-10",
    title: "Contact 10",
    description:
      "Nửa trái form có nhóm Services, nửa phải ảnh tràn mép (Figma simple-form-03).",
    category: "marketing",
    figma:
      "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1438-267698",
  },
  {
    name: "contact-11",
    title: "Contact 11",
    description:
      "Cột thông tin liên hệ nền brand và form có nhóm Services (Figma simple-form-05).",
    category: "marketing",
    figma:
      "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1438-267698",
  },
  {
    name: "contact-12",
    title: "Contact 12",
    description:
      "Cột thông tin liên hệ nền xám và form không tiêu đề (Figma simple-form-04).",
    category: "marketing",
    figma:
      "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1438-267698",
  },
  {
    name: "contact-13",
    title: "Contact 13",
    description:
      "Bốn kênh liên hệ có icon và thẻ form (Figma icons-and-form), theme default và brand.",
    category: "marketing",
    figma:
      "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1438-267698",
  },
  {
    name: "contact-14",
    title: "Contact 14",
    description:
      "Ba kênh liên hệ có Featured icon và bản đồ (Figma icons-and-map-01), theme default và brand.",
    category: "marketing",
    figma:
      "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1438-267698",
  },
  {
    name: "contact-15",
    title: "Contact 15",
    description:
      "Dải nền có phần đầu và hai văn phòng, ảnh rộng đè mép dưới (Figma icons-and-image), theme default và brand.",
    category: "marketing",
    figma:
      "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1438-267698",
  },
  {
    name: "contact-16",
    title: "Contact 16",
    description:
      "Dải nền có phần đầu và hai văn phòng, bản đồ rộng đè mép dưới (Figma icons-and-map-02), theme default và brand.",
    category: "marketing",
    figma:
      "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1438-267698",
  },
  {
    name: "contact-17",
    title: "Contact 17",
    description:
      "Phần đầu có badge, bản đồ và hàng tab cửa hàng (Figma tabs-map-01).",
    category: "marketing",
    figma:
      "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1438-267698",
  },
  {
    name: "contact-18",
    title: "Contact 18",
    description: "Cột tab cửa hàng dọc và bản đồ (Figma tabs-map-02).",
    category: "marketing",
    figma:
      "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1438-267698",
  },
  {
    name: "contact-19",
    title: "Contact 19",
    description: "Bản đồ ở giữa, ba địa điểm mỗi bên (Figma center-map).",
    category: "marketing",
    figma:
      "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1438-267698",
  },
  {
    name: "contact-20",
    title: "Contact 20",
    description:
      "Bản đồ chấm thế giới, rê chuột hay chạm vào ghim thì mở địa chỉ văn phòng (màn hẹp viết thành danh sách); ba kênh liên hệ (Figma vector-map-03).",
    category: "marketing",
    figma:
      "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1438-267698",
  },
  {
    name: "contact-21",
    title: "Contact 21",
    description:
      "Đầu trang Liên hệ (simple-links-01): Header section căn giữa và 3 kênh liên hệ chữ giữa.",
    category: "marketing",
    figma: "1457:244921",
  },
  {
    name: "contact-22",
    title: "Contact 22",
    description:
      "Đầu trang Liên hệ (simple-links-02): Header section căn trái và 4 thẻ liên hệ.",
    category: "marketing",
    figma: "1457:244923",
  },
  {
    name: "contact-23",
    title: "Contact 23",
    description:
      "Đầu trang Liên hệ (simple-form): Header section căn giữa và form liên hệ rộng 480.",
    category: "marketing",
    figma: "1457:244828",
  },
  {
    name: "contact-24",
    title: "Contact 24",
    description:
      "Đầu trang Liên hệ (form-and-image-01): tiêu đề, form bên trái và ảnh bên phải.",
    category: "marketing",
    figma: "1457:244876",
  },
  {
    name: "contact-25",
    title: "Contact 25",
    description:
      "Đầu trang Liên hệ (form-and-image-02): ảnh tràn mép bên trái, tiêu đề và form có nhóm Services bên phải.",
    category: "marketing",
    figma: "1457:244900",
  },
  {
    name: "contact-26",
    title: "Contact 26",
    description:
      "Đầu trang Liên hệ (form-and-map): tiêu đề và form bên trái, bản đồ tràn mép bên phải.",
    category: "marketing",
    figma: "1457:244852",
  },
  {
    name: "contact-27",
    title: "Contact 27",
    description:
      "Đầu trang Liên hệ (map-01): Header section căn giữa, bản đồ và ba địa điểm.",
    category: "marketing",
    figma: "1457:244925",
  },
  {
    name: "contact-28",
    title: "Contact 28",
    description:
      "Đầu trang Liên hệ (map-02): Header section căn giữa, bản đồ chấm có ghim văn phòng (màn hẹp là danh sách địa chỉ) và ba kênh liên hệ.",
    category: "marketing",
    figma: "1457:244927",
  },
  {
    name: "email-template-01",
    title: "Email template 01",
    description:
      "Email mẫu rộng 640 (simple-welcome-01): chào mừng, đầu có hàng link, nút Log in; đầu có logo, chân có chữ hủy đăng ký và logo mạng xã hội.",
    category: "email",
    figma: "1387:207940",
  },
  {
    name: "email-template-03",
    title: "Email template 03",
    description:
      "Email mẫu rộng 640 (simple-verification): mã xác minh 4 số và nút Verify email; đầu có logo, chân có chữ hủy đăng ký và logo mạng xã hội.",
    category: "email",
    figma: "1387:210034",
  },
  {
    name: "email-template-04",
    title: "Email template 04",
    description:
      "Email mẫu rộng 640 (simple-invite): lời mời vào nhóm và nút Accept the invite; đầu có logo, chân có chữ hủy đăng ký và logo mạng xã hội.",
    category: "email",
    figma: "1387:210035",
  },
  {
    name: "email-template-05",
    title: "Email template 05",
    description:
      "Email mẫu rộng 640 (simple-welcome-02): chào mừng có ảnh, ba link cập nhật cách bằng vạch ngăn, nút Get started; đầu có logo, chân có chữ hủy đăng ký và logo mạng xã hội.",
    category: "email",
    figma: "1387:210036",
  },
  {
    name: "email-template-02",
    title: "Email template 02",
    description:
      "Email mẫu rộng 640 (image-welcome): chào mừng có ảnh, tiêu đề và nút Log in.",
    category: "email",
    figma: "1387:207941",
  },
  {
    name: "email-template-06",
    title: "Email template 06",
    description:
      "Email mẫu rộng 640 (video-welcome-01): chào mừng có video, đầu logo giữa, chân có nút tải app.",
    category: "email",
    figma: "1387:207942",
  },
  {
    name: "email-template-07",
    title: "Email template 07",
    description:
      "Email mẫu rộng 640 (video-welcome-02): video hướng dẫn, đầu có Log in và mạng xã hội, nút Watch video.",
    category: "email",
    figma: "1387:207943",
  },
  {
    name: "email-template-09",
    title: "Email template 09",
    description:
      "Email mẫu rộng 640 (video-welcome-03): video ở đầu, tiêu đề, hai nút, chân có vạch ngăn.",
    category: "email",
    figma: "1387:207945",
  },
  {
    name: "email-template-08",
    title: "Email template 08",
    description:
      "Email mẫu rộng 640 (mockup-01): khung laptop, tiêu đề, nút có mũi tên, chân có nút tải app.",
    category: "email",
    figma: "1387:207944",
  },
  {
    name: "email-template-10",
    title: "Email template 10",
    description:
      "Email mẫu rộng 640 (mockup-02): hai khung iPhone, chữ căn giữa, hai nút tải app, chân có vạch ngăn.",
    category: "email",
    figma: "1387:212957",
  },
]

/** Trang xem riêng của mọi block (test a11y, ảnh chụp). */
export const BLOCK_VIEW_PAGES = BLOCKS.map((b) => `/view/${b.name}`)

export type BlockGroup = {
  /** Phần đầu tên block (hero-01 thuộc hero), cũng là đường dẫn /blocks/<slug>. */
  slug: string
  title: string
  category: Block["category"]
  blocks: readonly Block[]
}

/** Nhóm block suy từ tên và tiêu đề ("Hero 01" thành "Hero"), xếp theo BLOCK_CATEGORIES rồi theo tên: thêm block không phải khai báo nhóm. */
export const BLOCK_GROUPS: readonly BlockGroup[] = BLOCK_CATEGORIES.flatMap((category) => {
  const groups = new Map<string, Block[]>()
  for (const block of BLOCKS) {
    if (block.category !== category.slug) continue
    const slug = block.name.replace(/-\d+$/, "")
    groups.set(slug, [...(groups.get(slug) ?? []), block])
  }
  return [...groups]
    .map(([slug, blocks]) => ({
      slug,
      title: blocks[0].title.replace(/\s+\d+$/, ""),
      category: category.slug,
      blocks,
    }))
    .sort((a, b) => a.title.localeCompare(b.title, "en"))
})

export const BLOCK_GROUP_PAGES = BLOCK_GROUPS.map((group) => `/blocks/${group.slug}`)
