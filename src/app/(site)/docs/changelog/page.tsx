import AntennaIcon from "@healing-icons/react/outline/antenna"
import Link from "next/link"

import { Section } from "@/components/DocSection"
import { DocsPage } from "@/components/DocsPage"
import { PackageCommand } from "@/components/PackageCommand"
import { PageActions } from "@/components/PageActions"
import { INIT_COMMAND } from "@/lib/install"
import { docMetadata } from "@/lib/page-metadata"
import { REPO_URL } from "@/lib/site"
import { Button } from "@/registry/healing/ui/button"

export const metadata = docMetadata("/docs/changelog")

// Mỗi mục là một Section: tiêu đề ngắn, ngày, đoạn đầu nói người dùng được gì, rồi link tới hướng dẫn. Mục mới nhất ở trên.
// Từ trang này, scripts/docs-build.ts sinh /rss.xml, trang chủ lấy tiêu đề mục đầu tiên. Thay đổi nhỏ chỉ ghi ở CHANGELOG.md.

const LINK = "text-brand-secondary underline underline-offset-2"

const A = ({ href, children }: { href: string; children: string }) => (
  <Link href={href} className={LINK}>
    {children}
  </Link>
)

const C = ({ children }: { children: string }) => (
  <code className="font-mono text-primary">{children}</code>
)

const P = ({ children }: { children: React.ReactNode }) => (
  <p className="max-w-(--paragraph-max-width) text-sm text-secondary">
    {children}
  </p>
)

const Points = ({ children }: { children: React.ReactNode }) => (
  <ul className="flex max-w-(--paragraph-max-width) list-disc flex-col gap-xs pl-xl text-sm text-secondary">
    {children}
  </ul>
)

const Day = ({ of }: { of: `${number}-${number}-${number}` }) => (
  <time dateTime={of}>{of.split("-").reverse().join("/")}</time>
)

export default function ChangelogPage() {
  return (
    <DocsPage path="/docs/changelog">
      <header className="flex max-w-prose flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Changelog</h1>
        <p className="text-md text-tertiary">
          Những thay đổi đáng chú ý, mới nhất ở trên, kèm link tới hướng dẫn.
          Danh sách đủ, tới từng lỗi đã sửa, nằm trong{" "}
          <a href={`${REPO_URL}/blob/main/CHANGELOG.md`} className={LINK}>
            CHANGELOG.md
          </a>{" "}
          trên GitHub.
        </p>
        <p className="text-sm text-tertiary">
          Component ghi Stable thì cách dùng đang có được giữ nguyên ở các bản
          sau; thay đổi buộc bạn sửa mã, nếu có, được ghi rõ. Cách cập nhật
          component đã cài: <A href="/docs/installation#update">Lấy bản mới</A>.
        </p>
        <PageActions>
          <Button
            hierarchy="tertiary"
            size="xs"
            iconLeading={<AntennaIcon />}
            render={<a href="/rss.xml" />}
          >
            Theo dõi qua RSS
          </Button>
        </PageActions>
      </header>

      <Section
        id="blocks-like-figma"
        title="Block khớp bản thiết kế, có bố cục máy tính bảng"
        note={<Day of="2026-12-30" />}
      >
        <P>
          Hơn 450 block được đặt cạnh khung của chính nó trong Figma rồi sửa tới
          khi khớp: canh chữ, khoảng cách, bóng, họa tiết, thứ tự trên điện
          thoại. Từ 768 px, block có bố cục riêng, không còn là bản điện thoại
          kéo rộng.
        </P>
        <Points>
          <li>
            Màn hình mẫu trong khung máy tính, laptop, điện thoại là hình vẽ
            SVG, nét ở mọi cỡ: <A href="/blocks/hero">Hero</A>,{" "}
            <A href="/blocks/features">Features</A>.
          </li>
          <li>
            Ở máy tính bảng, footer xếp các cột liên kết một hàng, ô đăng ký
            đứng cạnh lời mời: <A href="/blocks/footer">Footer</A>.
          </li>
          <li>
            Các thẻ bảng giá cạnh nhau luôn thẳng nút, thẳng đường kẻ, dù mô tả
            dài ngắn khác nhau: <A href="/blocks/pricing">Pricing</A>.
          </li>
          <li>
            Khoảng cách trong component đúng từng pixel như Figma: Tag, Tabs,
            Choice card, Kbd, Progress, Number input, Sidebar. Class khoảng cách
            bạn tự đặt vẫn thắng.
          </li>
          <li>
            Nét kẻ ở mép của <A href="/docs/components/drawer">Drawer</A>,
            Sidebar giờ là một lớp phủ. Dự án đang bỏ nét đó bằng{" "}
            <C>border-0</C> thì đổi thành <C>after:hidden</C>.
          </li>
          <li>
            Cài lại thì mới có. Cách cập nhật mà không mất mã bạn đã sửa:{" "}
            <A href="/docs/installation#update">Lấy bản mới</A>.
          </li>
        </Points>
      </Section>

      <Section
        id="icon-color"
        title="Icon đúng màu, đúng cỡ như trong Figma"
        note={<Day of="2026-12-30" />}
      >
        <P>
          Icon trong nút phụ, link xám, chip, thẻ, mục điều hướng nhạt hơn chữ
          một bậc; ở nút, link, mục điều hướng thì đậm lên khi trỏ vào, đúng như
          bản thiết kế. Trước đây icon lấy luôn màu chữ. Cách dùng không đổi.
        </P>
        <Points>
          <li>
            Muốn icon màu khác thì đặt class màu ngay trên icon. Các kiểu nút:{" "}
            <A href="/docs/components/button#hierarchy">Button</A>.
          </li>
          <li>
            Ô nhập cỡ sm dùng icon 16 px, trước là 20:{" "}
            <A href="/docs/components/input-group#size">Input group</A>,
            Password input, Date input. Icon trong ô và trong menu của{" "}
            <A href="/docs/components/select#sizes">Select</A>, Combobox cỡ xs,
            sm cũng vậy.
          </li>
          <li>
            Badge, Kbd, Checkbox, nút đặt trong Tabs, Menu, Accordion, Input
            group giữ nguyên cỡ và màu icon của chúng.
          </li>
          <li>
            Thẻ nền brand: nút ⋮ có icon trắng, Badge và nút nền trắng giữ màu
            riêng: <A href="/docs/components/card#brand">Trên nền brand</A>.
          </li>
          <li>
            <C>buttonVariants</C> gắn thẳng lên thẻ <C>a</C> ra đúng màu đỏ của
            tone danger, không cần gọi thêm <C>cn</C>:{" "}
            <A href="/docs/components/button#link">Link có hình nút</A>.
          </li>
        </Points>
      </Section>

      <Section
        id="figma"
        title="Từ bản thiết kế Figma sang mã"
        note={<Day of="2026-12-30" />}
      >
        <P>
          Có bản thiết kế dựng bằng thư viện Figma thì viết lại được bằng đúng
          component và class: trang mới chỉ cách đọc thuộc tính, biến, style,
          mode, kèm một ví dụ đi từng lớp.
        </P>
        <Points>
          <li>
            Bảng đổi tên và ví dụ: <A href="/docs/figma">Figma</A>.
          </li>
          <li>
            Ô tìm hiểu cả tên trong Figma: gõ Nav item ra Sidebar, gõ Base
            dialog ra Dialog.
          </li>
          <li>
            Tiêu đề đổi theo font tiêu đề. Trước đây chọn Fraunces, Bricolage
            Grotesque hay tự đặt font tiêu đề thì tiêu đề vẫn giữ font thân bài.
            Cách đặt: <A href="/docs/theming#font">Font</A>.
          </li>
        </Points>
      </Section>

      <Section
        id="skill"
        title="Skill cho trợ lý AI"
        note={<Day of="2026-12-30" />}
      >
        <P>
          Một lệnh dạy Claude Code, Cursor, Codex, GitHub Copilot dùng Healing
          UI: chọn component, block nào, đọc trang docs nào, cài sao cho không
          ghi đè mã bạn đã sửa.
        </P>
        <PackageCommand command="skills add hoanghuilinh/healing-ui" />
        <Points>
          <li>
            Trong skill có gì, cách lấy bản mới:{" "}
            <A href="/docs/ai-assistants#skill">AI assistants</A>.
          </li>
          <li>
            Mỗi nhóm block có bản Markdown riêng, ví dụ <C>/blocks/log-in.md</C>
            , để trợ lý đọc vài KB thay vì cả danh sách.
          </li>
        </Points>
      </Section>

      <Section
        id="monorepo"
        title="Cài vào monorepo và dự án JavaScript"
        note={<Day of="2026-12-30" />}
      >
        <P>
          Một lệnh tạo monorepo có sẵn Healing UI: component nằm trong gói ui
          cho mọi app dùng chung, block vào từng app. Dự án không dùng
          TypeScript, hay khai báo alias dạng <C>#components/*</C>, cũng cài
          được trọn bộ.
        </P>
        <Points>
          <li>
            Từng bước cho dự án mới và dự án đã có:{" "}
            <A href="/docs/monorepo">Monorepo</A>,{" "}
            <A href="/docs/javascript">JavaScript</A>.
          </li>
          <li>
            <C>max-w-md</C>, <C>w-sm</C>, <C>basis-lg</C> rộng đúng như trong
            Tailwind. Trước đây <C>max-w-md</C> chỉ rộng 8 px. Cả thang ở trang{" "}
            <A href="/docs/spacing#width">Spacing</A>.
          </li>
          <li>
            Đã cài từ trước: một số file đổi đuôi, lần cập nhật tới cần dọn file
            cũ. Cách làm: <A href="/docs/installation#update">Lấy bản mới</A>.
          </li>
        </Points>
      </Section>

      <Section
        id="forms"
        title="Dùng được với thư viện form"
        note={<Day of="2026-12-29" />}
      >
        <P>
          Mọi loại ô nhập nối được với React Hook Form, TanStack Form và
          Formisch, như với form của Base UI và Server Action. Gửi mà còn lỗi
          thì con trỏ tới đúng ô sai; bấm nhập lại thì mọi ô về giá trị đầu.
        </P>
        <P>
          Ô ngày, giờ, mã màu gõ sai thì nêu ngay cách gõ đúng. Bắt đầu từ trang{" "}
          <A href="/docs/forms">Forms</A>; mỗi thư viện có trang riêng:{" "}
          <A href="/docs/forms/react-hook-form">React Hook Form</A>,{" "}
          <A href="/docs/forms/tanstack-form">TanStack Form</A>,{" "}
          <A href="/docs/forms/formisch">Formisch</A>.
        </P>
      </Section>

      <Section
        id="print"
        title="In ra giấy, lưu PDF"
        note={<Day of="2026-12-29" />}
      >
        <P>
          Trang in ra giữ đủ thông tin mà không phải thiết lập gì, và luôn theo
          giao diện sáng dù màn hình đang tối.
        </P>
        <Points>
          <li>
            Bảng dài có tên cột ở mọi tờ. Biểu đồ, thẻ, ảnh không bị chia đôi
            giữa hai tờ.
          </li>
          <li>
            Carousel hiện mọi slide, Code block mở hết các dòng, hộp thoại đang
            mở in trọn nội dung.
          </li>
        </Points>
        <P>
          Muốn in hết một khung cuộn, hay bỏ màu nền cho đỡ tốn mực:{" "}
          <A href="/docs/theming#print">In ra giấy</A>.
        </P>
      </Section>

      <Section
        id="paragraphs"
        title="Đoạn văn, link trong component"
        note={<Day of="2026-12-29" />}
      >
        <P>
          Vài đoạn văn hay danh sách đặt trong Accordion, Alert, Card, Dialog,
          khung chat cách nhau một cỡ chữ, link có gạch chân. Các block bài viết
          và mẫu email cũng vậy. Quy tắc nằm ở trang{" "}
          <A href="/docs/typography#paragraphs">Typography</A>.
        </P>
      </Section>

      <Section
        id="csp"
        title="Chính sách bảo mật nội dung chặt (CSP)"
        note={<Day of="2026-12-29" />}
      >
        <P>
          Website cấm thẻ style chèn thêm vẫn dùng được mọi component, không
          phải truyền nonce. Chính sách cần cho phép gì:{" "}
          <A href="/docs/installation#csp">trang Installation</A>.
        </P>
      </Section>

      <Section
        id="browsers"
        title="Chạy thử trên Firefox và WebKit"
        note={<Day of="2026-12-28" />}
      >
        <P>
          Mỗi thay đổi nay qua cùng một bộ kiểm trên Chromium, Firefox và
          WebKit, bộ máy của Safari. Nhờ vậy đã sửa những lỗi chỉ có ở hai trình
          duyệt sau: kéo thanh trượt, gõ dở rồi bấm Esc, tua âm thanh và video,
          cuộn khung chat.
        </P>
        <P>
          Bản cũ nhất còn chạy được:{" "}
          <A href="/docs/installation#browsers">Trình duyệt</A>.
        </P>
      </Section>

      <Section
        id="long-text"
        title="Chữ dài, bản dịch dài"
        note={<Day of="2026-12-28" />}
      >
        <P>
          Nhãn một dòng hết chỗ thì rê chuột vào hiện cả câu. Block chịu được
          chữ dài gấp đôi chữ mẫu: thẻ cao thêm, nút xuống dòng, trang không
          rộng hơn màn hình. Người đọc tự giãn dòng, giãn chữ cũng không mất chữ
          nào.
        </P>
        <P>
          Hàng chữ bạn tự ghép:{" "}
          <A href="/docs/accessibility#long-text">Chữ dài, bản dịch</A>.
        </P>
      </Section>

      <Section
        id="unit-tests"
        title="Test đơn vị, React Compiler"
        note={<Day of="2026-12-28" />}
      >
        <P>
          Component hiện được trong jsdom và happy-dom, nên test Vitest, Jest
          của bạn không dừng giữa chừng vì thiếu hàm của trình duyệt. Cách thiết
          lập: <A href="/docs/installation#unit-tests">Test đơn vị</A>. Dự án
          bật <A href="/docs/installation#react-compiler">React Compiler</A>{" "}
          dùng được ngay.
        </P>
      </Section>

      <Section
        id="rtl"
        title="Viết từ phải sang trái"
        note={<Day of="2026-12-27" />}
      >
        <P>
          Component và block theo chiều đọc của trang tiếng Ả Rập, Do Thái, Ba
          Tư, Urdu: bố cục, mũi tên, lịch, phím mũi tên, thao tác vuốt. Số viết
          theo chữ số của ngôn ngữ, ô nhập nhận cả chữ số Ả Rập.
        </P>
        <P>
          Từng bước: <A href="/docs/rtl">Right to left</A>,{" "}
          <A href="/docs/language#locale">cách viết số và ngày</A>.
        </P>
      </Section>

      <Section
        id="long-chats"
        title="Hội thoại hàng nghìn tin"
        note={<Day of="2026-12-27" />}
      >
        <P>
          Message scroller tới tin cần xem trong khoảng 0,75 giây dù cách hàng
          nghìn tin. Trang docs có{" "}
          <A href="/docs/components/message-scroller#long">
            cách giữ hội thoại dài luôn nhẹ
          </A>{" "}
          và{" "}
          <A href="/docs/components/message-scroller#virtual">
            mẫu danh sách ảo
          </A>
          .
        </P>
      </Section>

      <Section
        id="lighter"
        title="Cài về gọn hơn"
        note={<Day of="2026-12-27" />}
      >
        <P>
          Mỗi <A href="/docs/installation#icons">icon</A> nhập từ đường dẫn
          riêng nên trang không tải cả bộ. Table, Bar list, Bullet chart, Chart
          card, Color swatch group không còn kéo theo những component mà chúng
          không dùng.
        </P>
      </Section>

      <Section
        id="one-command"
        title="Cài bằng một lệnh"
        note={<Day of="2026-12-26" />}
      >
        <P>
          Token, font Inter, registry @healing và phần nối vào globals.css nằm
          trong một lệnh, cho dự án mới lẫn dự án đã có shadcn.
        </P>
        <PackageCommand command={INIT_COMMAND} />
        <P>
          Next.js, Vite, React Router:{" "}
          <A href="/docs/installation">trang Installation</A>.
        </P>
      </Section>

      <Section
        id="ai-docs"
        title="Docs cho trợ lý AI"
        note={<Day of="2026-12-26" />}
      >
        <P>
          Trang docs nào cũng có bản Markdown: thêm <C>.md</C> vào cuối đường
          dẫn. Trợ lý đọc mục lục ở llms.txt, tìm và cài component qua MCP. Ví
          dụ nào cũng có nút Xem mã, đủ import, chép vào là chạy.
        </P>
        <P>
          Cách nối: <A href="/docs/ai-assistants">AI assistants</A>.
        </P>
      </Section>

      <Section
        id="app-shell"
        title="Thanh bên, thanh đầu ứng dụng"
        note={<Day of="2026-12-26" />}
      >
        <P>
          <A href="/blocks/sidebar">Sáu kiểu thanh bên</A>,{" "}
          <A href="/blocks/sidebar-card">mười ba thẻ đặt trong thanh bên</A>,{" "}
          <A href="/blocks/app-header">bốn kiểu thanh đầu</A>. Ô tìm, menu tài
          khoản, đổi không gian làm việc và ngăn kéo trên điện thoại đều chạy
          thật.
        </P>
      </Section>

      <Section
        id="drawer-toast-slider"
        title="Drawer nhiều nấc, toast.promise, Slider dọc"
        note={<Day of="2026-12-26" />}
      >
        <P>Sáu component có thêm phần mà shadcn đang có:</P>
        <Points>
          <li>
            Drawer:{" "}
            <A href="/docs/components/drawer#snap-points">nhiều nấc cao</A>,{" "}
            <A href="/docs/components/drawer#non-modal">
              không chặn trang phía sau
            </A>
            .
          </li>
          <li>
            Toast:{" "}
            <A href="/docs/components/toast#promise">
              đi theo một việc đang chạy
            </A>
            .
          </li>
          <li>
            Slider: <A href="/docs/components/slider#vertical">thanh dọc</A>.
          </li>
          <li>
            Calendar:{" "}
            <A href="/docs/components/calendar#week-numbers">số tuần</A>,{" "}
            <A href="/docs/components/calendar#day-content">
              nội dung riêng trong ô ngày
            </A>
            .
          </li>
          <li>
            Code block: <A href="/docs/components/code-block#title">tên tệp</A>,{" "}
            <A href="/docs/components/code-block#diff">dòng thêm, dòng bớt</A>.
          </li>
          <li>
            Attachment:{" "}
            <A href="/docs/components/attachment#status">
              đang tải lên, tải hỏng
            </A>
            , <A href="/docs/components/attachment#preview">mở xem trước</A>.
          </li>
        </Points>
      </Section>

      <Section
        id="touch-keyboard"
        title="Màn cảm ứng, bàn phím"
        note={<Day of="2026-12-26" />}
      >
        <P>
          Chạm vào ô nhập không còn làm iPhone phóng to trang; phần chờ rê chuột
          hiện được khi chạm. Bấm một nút bằng bàn phím mà nút đó biến mất thì
          focus sang chỗ kế bên, không rơi về đầu trang.
        </P>
        <P>
          Phần bạn tự ghép: <A href="/docs/accessibility#touch">Màn cảm ứng</A>.
        </P>
      </Section>

      <Section
        id="color-tree-video"
        title="Color picker, Tree view, Video player"
        note={<Day of="2026-12-25" />}
      >
        <P>Những phần hay phải tìm thư viện riêng, nay có sẵn:</P>
        <Points>
          <li>
            Color picker:{" "}
            <A href="/docs/components/color-picker#gradient">dải chuyển màu</A>,{" "}
            <A href="/docs/components/color-picker#image">nền ảnh</A>.
          </li>
          <li>
            Tree view:{" "}
            <A href="/docs/components/tree-view#reorder">kéo thả để đổi chỗ</A>,
            dùng được cả bằng bàn phím.
          </li>
          <li>
            Video player:{" "}
            <A href="/docs/components/video-player#thumbnails">
              ảnh xem trước khi tua
            </A>
            .
          </li>
          <li>
            Resizable:{" "}
            <A href="/docs/components/resizable#saved">nhớ bố cục đã kéo</A>.
          </li>
          <li>
            Map chart:{" "}
            <A href="/docs/components/map-chart#provinces">34 tỉnh, thành</A>{" "}
            của Việt Nam.
          </li>
        </Points>
      </Section>

      <Section
        id="data-tables"
        title="Bảng dữ liệu, sửa ngay tại ô"
        note={<Day of="2026-12-24" />}
      >
        <P>
          <A href="/blocks/data-table">Năm block bảng</A>: thành viên, hoá đơn,
          công ty, tệp, sản phẩm.{" "}
          <A href="/docs/components/table-cell-editor">Table cell editor</A> cho
          sửa ngay tại ô và đi giữa các ô bằng phím mũi tên như bảng tính.
        </P>
      </Section>

      <Section
        id="high-contrast"
        title="Chế độ tương phản cao của Windows"
        note={<Day of="2026-12-24" />}
      >
        <P>
          Người dùng bật Contrast themes thì nút, ô nhập, thẻ, mục đang chọn vẫn
          giữ đủ viền. Component bạn tự viết có sẵn class để làm theo:{" "}
          <A href="/docs/accessibility#high-contrast">trang Accessibility</A>.
        </P>
      </Section>

      <Section
        id="language"
        title="Đổi ngôn ngữ ở một nơi"
        note={<Day of="2026-12-23" />}
      >
        <P>
          LabelsProvider đổi mọi chữ có sẵn trong component và cách viết số,
          ngày, giờ của cả ứng dụng. Mặc định là tiếng Anh, có sẵn bộ chữ tiếng
          Việt và tiếng Nhật: <A href="/docs/language">trang Language</A>.
        </P>
      </Section>

      <Section
        id="chat-blocks"
        title="Block trò chuyện, trợ lý AI"
        note={<Day of="2026-12-23" />}
      >
        <P>
          <A href="/blocks/chat">Hộp thư, khung hỗ trợ, trả lời yêu cầu</A> và{" "}
          <A href="/blocks/assistant">trợ lý AI cả trang hoặc cạnh trang</A>:
          soạn, gửi, dừng giữa chừng, trả lời lại đều bấm thử được.
        </P>
      </Section>

      <Section
        id="application-blocks"
        title="Block cho ứng dụng"
        note={<Day of="2026-12-23" />}
      >
        <P>
          28 block: <A href="/blocks/metric-card">thẻ số liệu</A>,{" "}
          <A href="/blocks/activity-feed">dòng hoạt động</A>,{" "}
          <A href="/blocks/filter-bar">thanh lọc</A>,{" "}
          <A href="/blocks/dashboard">bảng điều khiển</A>,{" "}
          <A href="/blocks/promo-banner">băng thông báo</A>,{" "}
          <A href="/blocks/form-section">biểu mẫu chia nhóm</A>. Thanh lọc chạy
          thật trên dữ liệu mẫu.
        </P>
      </Section>

      <Section
        id="more-charts"
        title="18 loại biểu đồ mới"
        note={<Day of="2026-12-23" />}
      >
        <P>
          Phân bố, xếp hạng, thay đổi, luồng, bản đồ: từ Histogram, Heatmap,
          Treemap tới Candlestick, Sankey. Trang <A href="/charts">Charts</A>{" "}
          xếp mẫu theo câu hỏi cần trả lời, mỗi mẫu là một thẻ hoàn chỉnh để
          chép.
        </P>
      </Section>

      <Section
        id="ai-elements"
        title="AI Elements"
        note={<Day of="2026-12-22" />}
      >
        <P>
          Giao diện cho sản phẩm AI: khung hỏi đáp, tiến trình suy nghĩ, trích
          nguồn, hàng đợi việc, kết quả công cụ. Mỗi mẫu một trang, ghép từ
          component có sẵn: <A href="/docs/components#ai-elements">danh sách</A>
          .
        </P>
      </Section>

      <Section
        id="chart-editor-audio"
        title="Chart, Rich text editor, Audio player"
        note={<Day of="2026-12-22" />}
      >
        <P>
          <A href="/docs/components/chart">Khung biểu đồ</A> theo API của shadcn
          trên Recharts, có bảng số liệu cho trình đọc màn hình.{" "}
          <A href="/docs/components/rich-text-editor">Ô soạn văn bản</A> trên
          Tiptap.{" "}
          <A href="/docs/components/audio-player">Trình phát âm thanh</A> có
          dạng sóng.
        </P>
      </Section>

      <Section
        id="typeset-create"
        title="Typeset, Create"
        note={<Day of="2026-12-22" />}
      >
        <P>
          <A href="/typeset">Typeset</A> cho bài viết từ Markdown, CMS ngay kiểu
          chữ và khoảng cách của Healing UI. <A href="/create">Create</A> để
          chọn màu, bo góc, font, xem trước rồi chép mã vào dự án.
        </P>
      </Section>

      <Section
        id="scheduling"
        title="Chọn ngày, đặt hẹn, lập lịch"
        note={<Day of="2026-12-21" />}
      >
        <P>
          <A href="/docs/components/calendar">Calendar</A>,{" "}
          <A href="/docs/components/date-picker">Date picker</A>,{" "}
          <A href="/docs/components/date-input">Date input</A>,{" "}
          <A href="/docs/components/time-slot-picker">Time slot picker</A>,{" "}
          <A href="/docs/components/event-calendar">Event calendar</A>,{" "}
          <A href="/docs/components/day-planner">Day planner</A>,{" "}
          <A href="/docs/components/resource-schedule">Resource schedule</A>,{" "}
          <A href="/docs/components/gantt-chart">Gantt chart</A>.
        </P>
      </Section>

      <Section
        id="marketing-blocks"
        title="Block cho website giới thiệu"
        note={<Day of="2026-12-21" />}
      >
        <P>
          Gần 400 block theo bản vẽ Figma: đầu trang, tính năng, bảng giá, lời
          khách, hỏi đáp, bài viết, chân trang, đăng nhập, đăng ký, email. Xem
          theo nhóm ở trang <A href="/blocks">Blocks</A>.
        </P>
      </Section>

      <Section
        id="first-components"
        title="Những component đầu tiên"
        note={<Day of="2026-12-17" />}
      >
        <P>
          Nút, ô nhập, khung nổi, bảng, điều hướng, tin nhắn: mỗi component vẽ
          trong Figma rồi viết lại bằng cùng tên thuộc tính, có giao diện sáng,
          tối và mười màu thương hiệu. Xem cả{" "}
          <A href="/docs/components">danh sách</A>.
        </P>
      </Section>
    </DocsPage>
  )
}
