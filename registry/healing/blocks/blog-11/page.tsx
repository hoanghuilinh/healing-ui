import { BlogFeaturedGrid } from "@/registry/healing/blocks/blog-10/components/blog-featured-grid"

// Trang blog có bài nổi bật lớn, đầu trang màu brand (Figma Blog page header type featured-post-04): cùng component với blog-10,
// theme="brand" (phần bài đè lên nền brand).
export default function Page() {
  return (
    <BlogFeaturedGrid
      theme="brand"
      subheading="Blog"
      title="Resource library"
      description="Subscribe to learn about new product features, the latest in technology, solutions, and updates."
    />
  )
}
