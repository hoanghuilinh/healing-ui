import { BlogFeaturedGrid } from "@/registry/healing/blocks/blog-10/components/blog-featured-grid"

// Trang blog có bài nổi bật lớn (Figma Blog page header type featured-post-03): đầu trang có ô đăng ký email, thẻ nổi bật rộng
// đầy, lưới thẻ có hàng tag, phân trang. theme="brand" cho bản đầu trang màu brand (featured-post-04, xem blog-11).
export default function Page() {
  return <BlogFeaturedGrid />
}
