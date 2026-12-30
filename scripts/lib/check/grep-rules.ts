// Luật CLAUDE.md A7 dạng tìm chuỗi: mọi mục phải không có kết quả.
import { readFileSync } from "node:fs"
import { join, relative } from "node:path"
import { type Check, walk } from "./common.ts"

type Rule = {
  name: string
  roots: string[]
  ext: RegExp
  pattern: RegExp
  /** Tệp được phép: nói về chính cách viết sai (cột bên trái của bảng đổi cách viết), hoặc đã xem từng chỗ. */
  except?: string | string[]
  /** Tệp có chuỗi này thì đã làm đúng. */
  unless?: RegExp
}

const HABITS = "src/lib/shadcn-habits.ts"

/** Nút trong các tệp này chỉ đổi trạng thái tại chỗ: bấm xong không bị khoá, không biến mất (đã xem từng nút 26/12/2026). */
const BUTTON_STAYS = [
  "audio-player",
  "breadcrumb",
  "calendar",
  "carousel",
  "chart-base",
  "color-picker",
  "date-picker",
  "day-planner",
  "event-calendar",
  "gantt-chart",
  "message",
  "table",
  "table-cell-editor",
  "time-slot-picker",
  "video-player",
].map((name) => `registry/healing/ui/${name}.tsx`)

export const RULES: Rule[] = [
  {
    name: "Mã màu hex trong tsx (dùng token)",
    roots: ["registry/healing/ui", "src/components", "src/app"],
    ext: /\.tsx$/,
    pattern: /#[0-9a-fA-F]{3,8}\b/,
    // Dữ liệu vẽ logo: màu của hãng, không phải token.
    except: "registry/healing/ui/social-logos.tsx",
  },
  {
    name: "oklch() trong tsx (dùng token)",
    roots: ["registry/healing/ui", "src/components", "src/app"],
    ext: /\.tsx$/,
    pattern: /oklch\(/,
  },
  {
    name: "Class màu Tailwind có sẵn (dùng token)",
    roots: ["registry", "src"],
    ext: /\.(tsx?|css|mdx?)$/,
    pattern:
      /(text|bg|border|ring|fill|stroke)-(red|green|blue|emerald|slate|gray|zinc|neutral|stone|amber|orange|yellow|lime|teal|cyan|sky|indigo|violet|purple|fuchsia|pink|rose)-[0-9]/,
    except: HABITS,
  },
  {
    // max-w-md là 448 px từ 30/12/2026; trước đó token khoảng cách chen vào nên là 8 px, max-w-none là 0. Dự án đã cài token cũ mà chỉ thêm
    // component mới thì vẫn hiểu theo nghĩa cũ: mã phát hành viết rõ biến. Website thì dùng tên ngắn được.
    name: "Bề rộng theo tên trong registry (viết max-w-(--width-md), max-w-[none])",
    roots: ["registry/healing"],
    ext: /\.tsx?$/,
    pattern: /\b((((max|min)-)?w|basis)-(xxs|[0-9]*xs|sm|md|lg|[0-9]*xl)|max-[hw]-none)(?![\w-])/,
  },
  {
    name: "Class màu dạng dài (viết text-primary, bg-primary, border-primary; tokens-plan mục 4)",
    roots: ["registry/healing/ui", "src"],
    ext: /\.tsx?$/,
    pattern: /\b(text-text|bg-bg|border-border)-[a-z0-9]/,
  },
  {
    // theme.css xoá --breakpoint-* mặc định, chỉ còn tablet (768) và desktop (1024): sm:, md:, lg: không sinh CSS (16/12/2026).
    name: "Breakpoint sm:, md:, lg:, xl: không tồn tại (dùng tablet:, desktop:)",
    roots: ["registry/healing/ui", "src"],
    ext: /\.tsx?$/,
    pattern: /(?<![\w@-])(max-)?(sm|md|lg|xl|2xl):[a-z[*!_(-]/,
    except: HABITS,
  },
  {
    // layout.tsx đã bọc mọi trang trong <main id="main">: trang có hai main thì trình đọc màn hình nhảy nhầm chỗ, id trỏ sai.
    name: "Thẻ main thứ hai (layout đã có main, dùng div)",
    roots: ["src/app/(site)/review"],
    ext: /\.tsx$/,
    pattern: /<main\b/,
  },
  {
    // Người dùng tắt chuyển động thì cuộn phải nhảy thẳng tới nơi. Mỗi tệp tự hỏi trình duyệt thì có nơi quên (4 block, 25/12/2026).
    name: "Cuộn êm, giảm chuyển động tự viết (dùng smoothScroll, reducedMotion của lib/media-query)",
    roots: ["registry/healing/ui", "registry/healing/blocks", "src"],
    ext: /\.tsx?$/,
    pattern: /\bbehavior: *"smooth"|matchMedia(\?\.)?\(["'`]\(prefers-reduced-motion/,
  },
  {
    // Trang tĩnh có khi dựng từ hôm trước, máy chủ có khi ở múi giờ khác: đọc giờ lúc vẽ thì sai ngày của người xem, và Next (Cache
    // Components) chừa một chỗ trống trong HTML. Date picker từng hiện mờ rồi mới hiện thật mỗi lần mở trang (26/12/2026).
    name: "Đọc giờ máy (dùng useToday, useNow của lib/today; trong hàm xử lý sự kiện thì readToday)",
    roots: ["registry/healing/ui", "src"],
    ext: /\.tsx?$/,
    pattern: /\bnew Date\(\)|\bDate\.now\(\)/,
  },
  {
    // Trình đọc màn hình nghe "toolbar" là báo người dùng đi bằng phím mũi tên (26/12/2026: Message, Assistant message từng ghi vai trò
    // mà không có phím).
    name: 'role="toolbar" không có phím mũi tên (thêm onKeyDown toolbarKeys của lib/tab-stops, dùng Toolbar, hoặc đổi sang role="group")',
    roots: ["registry/healing/ui", "registry/healing/blocks", "src"],
    ext: /\.tsx$/,
    pattern: /(^\s*|<\w[^>]*\s)role="toolbar"/,
    unless: /\btoolbarKeys\(/,
  },
  {
    // Vừa bấm bằng bàn phím mà nút bị khoá hay biến mất thì focus rơi về đầu trang (26/12/2026: 40 chỗ trong docs và block). Safari
    // cũng chỉ đưa focus vào nút có tabindex: chạm nút Cancel của Search bar từng không có tác dụng. ButtonRoot lo cả hai.
    name: "Thẻ button viết thẳng (dùng ButtonRoot, hoặc ref của useKeepFocus trong lib/tab-stops)",
    roots: ["registry/healing/ui"],
    ext: /\.tsx$/,
    pattern: /^\s*<button\b/,
    except: BUTTON_STAYS,
  },
  {
    // Khung đóng xong là Base UI đưa focus tới phần tử finalFocus chỉ, dù lúc khung mờ dần người dùng đã bấm sang ô khác (26/12/2026:
    // đóng ngăn kéo của Date picker rồi bấm Time picker thì khung giờ vừa mở đã đóng).
    name: "finalFocus giật focus khỏi ô người dùng vừa bấm (thêm focusIsFree của lib/tab-stops)",
    roots: ["registry/healing/ui", "registry/healing/blocks"],
    ext: /\.tsx$/,
    pattern: /\bfinalFocus=\{(?!finalFocus\})/,
    unless: /\bfocusIsFree\(|\.contains\(document\.activeElement\)/,
  },
  {
    // Khung nổi gắn vào cuối thẻ body, ngoài phần tử dir="rtl" đang mở nó: không đặt dir thì chữ và bố cục trong khung theo chiều kia.
    name: "Khung nổi không theo chiều chữ (thêm dir={dir}, dir lấy từ usePortalDir của lib/rtl)",
    roots: ["registry/healing/ui", "registry/healing/blocks"],
    ext: /\.tsx$/,
    pattern: /<\w+\.Portal(?![\w.])(?![^>]*\bdir=)[^>]*>/,
  },
  {
    name: "createPortal không theo chiều chữ (dùng usePortalDir của lib/rtl)",
    roots: ["registry/healing/ui", "registry/healing/blocks"],
    ext: /\.tsx$/,
    pattern: /\bcreatePortal\(/,
    unless: /\busePortalDir\(/,
  },
  {
    // Mức tối thiểu: Safari 16.4, Chrome 120, Firefox 128 (trang Installation). Gọi hàm chưa có thì trang lỗi ngay trên iPhone cũ
    // (26/12/2026: bấm nhãn của nhóm, thêm link trong Rich text editor). Tra tên khác ở caniuse.com trước khi dùng.
    name: "Hàm trình duyệt quá mới (Safari 16.4 đến 17 chưa có)",
    roots: ["registry/healing", "src"],
    ext: /\.tsx?$/,
    pattern:
      /\.(checkVisibility|moveBefore|requestClose|setHTMLUnsafe|caretPositionFromPoint|ariaNotify|startViewTransition)\b|\bURL\.(canParse|parse)\b|\bAbortSignal\.any\b|\.(show|hide|toggle)Popover\b|["']scrollend["']|\bnew Highlight\(|\brequestIdleCallback\b/,
  },
  {
    // Trình duyệt chưa có field-sizing để ô thấp như một dòng: tiêu đề dài từng mất chữ từ dòng thứ hai (26/12/2026).
    name: "field-sizing không có cách dự phòng (textarea: useFieldSizing của lib/field-sizing; input: htmlSize)",
    roots: ["registry/healing/ui", "registry/healing/blocks"],
    ext: /\.tsx$/,
    pattern: /\bfield-sizing[-:]content\b/,
    unless: /\buseFieldSizing\(|\bhtmlSize=/,
  },
  {
    name: "Ẩn thanh cuộn mà Safari trước 18.2 vẫn hiện (thêm [&::-webkit-scrollbar]:hidden)",
    roots: ["registry/healing/ui", "registry/healing/blocks"],
    ext: /\.tsx$/,
    pattern: /^(?!.*::-webkit-scrollbar).*(scrollbar-width:none|\bscrollbar-none\b)/,
  },
  {
    // Phần tử do Server Component tạo ra có lúc tới component client trong vỏ "lazy" (React tự bọc khi gói dữ liệu lớn): hỏi thẳng
    // prop thì sai. Children.map, forEach, toArray đã mở vỏ nên chỉ hỏi trên biến child của chúng (25/12/2026: Button, FAB, Sidebar,
    // Combobox, Choice card sai tuỳ lần build).
    name: "Hỏi thẳng phần tử người dùng đưa vào (dùng toElement, withDefaults, isLinkElement của lib/element)",
    roots: ["registry/healing/ui", "registry/healing/blocks"],
    ext: /\.tsx?$/,
    pattern: /\b(isValidElement|cloneElement)(<.*>)?\((?!child\b)/,
  },
  {
    // Safari bôi đen chữ khi kéo từ phần tử user-select: none (WebKit bug 208682), chuột của Firefox mang số 0. holdPointer lo cả hai.
    // List, Tree view chờ kéo xa vài px mới tính là kéo nên giữ cách riêng.
    name: "Giữ con trỏ tự viết (dùng holdPointer của lib/hold-pointer)",
    roots: ["registry/healing", "src"],
    ext: /\.tsx?$/,
    pattern: /\bsetPointerCapture(?:\?\.)?\(/,
    except: ["registry/healing/lib/hold-pointer.ts"],
  },
  {
    // jsdom, happy-dom (test đơn vị của nơi dùng) thiếu những hàm này: gọi thẳng thì test của họ hỏng ngay khi component hiện ra (28/12/2026).
    // Ngoại lệ field-sizing: chỉ chạy khi có document.fonts, tức là có dàn trang thật.
    name: "Gọi thẳng hàm mà jsdom không có (dùng watchSize, capturePointer, matchesMedia của lib, hoặc ?.( )",
    roots: ["registry/healing"],
    ext: /\.tsx?$/,
    pattern:
      /\bnew (?:Resize|Intersection)Observer\(|\bCSS\.escape\(|\bmatchMedia\(|(?<!\bwindow|\bcommands)\.(?:scrollIntoView|scrollTo|scrollBy|animate|getAnimations|hasPointerCapture|releasePointerCapture|elements?FromPoint)\(/,
    except: ["registry/healing/lib/watch-size.ts", "registry/healing/lib/field-sizing.ts"],
  },
  {
    // Base UI bỏ qua con trỏ số 0 nên trên Firefox thanh không giữ con trỏ: kéo ngang qua iframe thì giá trị đứng lại (27/12/2026).
    name: "Thanh trượt của Base UI không giữ con trỏ trên Firefox (thêm onPointerDown={holdPointer})",
    roots: ["registry/healing", "src"],
    ext: /\.tsx$/,
    pattern: /["']@base-ui\/react\/slider["']/,
    unless: /\bonPointerDown=\{holdPointer\}/,
  },
  {
    // Safari đặt dấu ba chấm theo dir của khung, không theo chiều mà plaintext tìm ra: tên khác chiều trang mất phần đầu. ::before không
    // đặt được dir nên được miễn.
    name: "Chữ một dòng có dấu ba chấm mà ghi plaintext (dùng dir=\"auto\")",
    roots: ["registry/healing", "src"],
    ext: /\.tsx$/,
    pattern: /[\s"'`]truncate\b[^"'`]*\s\[unicode-bidi:plaintext\]|[\s"'`]\[unicode-bidi:plaintext\][^"'`]*\struncate\b/,
  },
  {
    // Trên giấy, 100svh là cả một tờ: có thanh đầu trang đứng trên là trang in ra thừa một tờ trắng.
    name: "Cao tối thiểu bằng màn hình mà giữ cả trên giấy (thêm print:min-h-0)",
    roots: ["registry/healing"],
    ext: /\.tsx$/,
    pattern: /^(?!.*\bprint:min-h-).*\bmin-h-(svh|dvh|lvh|screen)\b/,
  },
  {
    // Mạng im chưa phải là bấm được: React gắn sự kiện sau đó một nhịp, máy chậm mà bấm sớm thì nút không trả lời.
    name: "Test chờ mạng im rồi bấm (dùng ready của tests/hydrated)",
    roots: ["tests"],
    ext: /\.ts$/,
    pattern: /["']networkidle["']/,
    except: "tests/hydrated.ts",
  },
  {
    name: "Test đọc bộ nhớ tạm bằng cách chỉ Chrome cho (dùng allowCopy, pasted, copyText của tests/clipboard)",
    roots: ["tests"],
    ext: /\.ts$/,
    pattern: /\bclipboard\.read|\bgrantPermissions\(|["']clipboard-(read|write)["']/,
    except: "tests/clipboard.ts",
  },
  {
    // WebKit bỏ phần lẻ của vị trí cuộn: cuộn hết cỡ vẫn hụt tới 1 px, dòng chữ 20 px chỉ còn 95%.
    name: "Test đòi hiện trọn 100% (dùng inFullView của tests/full-view)",
    roots: ["tests"],
    ext: /\.ts$/,
    pattern: /toBeInViewport\(\{ ratio: 1 \}\)/,
    except: "tests/full-view.ts",
  },
  {
    // Viết số thô thì ca đó không được thêm giờ khi chạy ở chế độ làm khó (HARD=late nghỉ sau từng thao tác): đỏ vì hết giờ, không vì lỗi.
    name: "Giới hạn thời gian của ca viết bằng số thô (dùng seconds của tests/hard-mode)",
    roots: ["tests"],
    ext: /\.ts$/,
    pattern: /\btest\.setTimeout\(\s*[\d_]/,
  },
  {
    // React Compiler 1.0 dịch x.y++ thành tăng trước rồi mới đọc (facebook/react#35205, còn mở ngày 28/12/2026): mã hàng của
    // data-table-05 lệch một số ở dự án bật trình dịch đó. Đứng một mình thành một dòng thì không sao.
    name: "Đọc giá trị của x.y++ (đọc ra biến trước, rồi x.y += 1)",
    roots: ["registry/healing", "src"],
    ext: /\.tsx?$/,
    pattern: /^(?!\s*[\w.[\]!]+(\+\+|--);?\s*$).*\w(\.\w+|\])(\+\+|--)(?![\w-])/,
  },
  {
    // Website đặt chính sách bảo mật chặt (Content-Security-Policy) thì trình duyệt chặn thẻ style, thẻ script chèn thêm và eval: phần
    // giao diện đó biến mất mà không báo gì cho người xem (28/12/2026: Rich text editor, Scroll area dựa vào thẻ style của thư viện).
    name: "Thẻ style, script chèn thêm, eval (viết bằng class; màu, cỡ tính lúc chạy đặt bằng biến CSS trong style)",
    roots: ["registry/healing"],
    ext: /\.tsx?$/,
    pattern:
      /^(?!\s*(?:\/\/|\*|\{?\/\*)).*(?:<(?:style|script)\b|createElement\(\s*["'`](?:style|script)["'`]|\.insertRule\(|\badoptedStyleSheets\b|\beval\(|\bnew Function\()/,
  },
  {
    // Tiptap tự chèn CSS nền của ProseMirror bằng thẻ style nếu không tắt.
    name: "useEditor không tắt injectCSS (thêm injectCSS: false, CSS nền viết bằng class)",
    roots: ["registry/healing"],
    ext: /\.tsx?$/,
    pattern: /\buseEditor\(/,
    unless: /\binjectCSS: false\b/,
  },
  {
    name: "lucide-react (chỉ dùng @healing-icons/react)",
    roots: ["registry", "src", "package.json"],
    ext: /./,
    pattern: /lucide-react/,
    except: HABITS,
  },
  {
    // Mã nguồn cài về dự án người dùng, trang docs ai cũng đọc được: mã góp ý, tên người duyệt, số luật chỉ người trong repo hiểu.
    // Lý do quyết định ghi ở docs/mapping/<tên>.md (23/12/2026: 194 dòng loại này từng đi theo component về dự án người dùng).
    // "CLAUDE.md, AGENTS.md" là file hướng dẫn trong dự án của người đọc (trang AI assistants), không phải của repo này.
    name: "Ghi chú nội bộ (chuyển sang docs/mapping)",
    roots: ["registry/healing", "registry.json", "src/app/(site)/docs"],
    ext: /\.(tsx?|css|json)$/,
    pattern:
      /\b(FB|CS)-\d|\bCLAUDE\.md(?!, AGENTS\.md)|\bHANDOFF|FIGMA_FEEDBACK|\bClaude (tự duyệt|đề xuất|quyết)|(?<!Hoàng )\bLinh (duyệt|quyết|chọn|chốt)|[Cc]hờ Linh|check:rules|\(A\d+[a-z]?\)|luật A\d|[Bb]ảng mapping/,
  },
  {
    // CHANGELOG viết cho người dùng component. Đến 29/12/2026 còn 150 dòng "tự duyệt", số góp ý, số đợt sửa Figma, tệp của dự án.
    // Việc nội bộ ghi ở docs/HANDOFF.md, lý do quyết định ghi ở docs/mapping/<tên>.md.
    name: "Ghi chú nội bộ trong CHANGELOG",
    roots: ["CHANGELOG.md"],
    ext: /\.md$/,
    pattern:
      /\b(FB|CS)-\d|\bCLAUDE\.md|\bHANDOFF|FIGMA_FEEDBACK|figma-doc-links|\bClaude (tự duyệt|đề xuất|quyết)|(?<!Hoàng )\bLinh (duyệt|quyết|chọn|chốt)|[Cc]hờ Linh|check:rules|\(A\d+[a-z]?\)|luật A\d|\bA13\b|[Bb]ảng mapping|[Tt]rang (so|duyệt)(?![a-zà-ỹ])|\bAligned\b|không đổi component|(?<![/\w])docs\/[\w-]+(\/[\w-]+)?\.(md|json)/,
  },
  {
    // ESLint báo LỖI khi ghi chú tắt một luật mà dự án không có: luật mới của react-hooks (Next 15, T3 dùng bản 5), luật của Next ở
    // dự án Vite. create-t3-app chạy ESLint trong `next build` nên họ không build được (27/12/2026). exhaustive-deps có ở mọi bản.
    name: "Tắt luật ESLint mà dự án của người dùng có thể không có (sửa mã, không ghi chú tắt)",
    roots: ["registry/healing"],
    ext: /\.tsx?$/,
    pattern: /eslint-disable(?!-next-line react-hooks\/exhaustive-deps\b)/,
  },
  {
    name: "Dấu gạch ngang dài",
    roots: [
      "registry",
      "src",
      "docs",
      "scripts",
      "tests",
      "README.md",
      "CLAUDE.md",
      "CHANGELOG.md",
      "CONTRIBUTING.md",
      "FIGMA_FEEDBACK.md",
      ".github",
    ],
    // Chỉ file chữ: byte ngẫu nhiên trong ảnh PNG có thể trùng mã ký tự này.
    ext: /\.(tsx?|jsx?|mjs|css|mdx?|json|ya?ml|html|txt)$|(^|\/)[A-Z]+\.md$/,
    pattern: /\u2014/,
  },
]

export const check: Check = {
  name: "grep-rules",
  run(root, report) {
    for (const rule of RULES) {
      const files: string[] = []
      for (const r of rule.roots) walk(join(root, r), files)
      for (const file of files) {
        if (!rule.ext.test(file) || [rule.except].flat().includes(relative(root, file))) continue
        const text = readFileSync(file, "utf8")
        if (rule.unless?.test(text)) continue
        const lines = text.split("\n")
        lines.forEach((line, i) => {
          if (rule.pattern.test(line)) {
            report(`${relative(root, file)}:${i + 1}  [${rule.name}]  ${line.trim()}`)
          }
        })
      }
    }
  },
}
