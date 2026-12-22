"use client"

import * as React from "react"

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/registry/healing/ui/alert"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/healing/ui/segmented-control"
import { Typeset, type TypesetSize } from "@/registry/healing/ui/typeset"

/** Đủ mọi phần tử của một bài viết; đổi cỡ để so; Alert ở giữa cho thấy component không bị đổi hình. */
export function TypesetDemo() {
  const [size, setSize] = React.useState<TypesetSize>("md")
  return (
    <div className="flex flex-col gap-5xl">
      <SegmentedControl
        aria-label="Cỡ chữ"
        size="sm"
        className="w-fit"
        value={size}
        onValueChange={(value) => setSize(value as TypesetSize)}
      >
        <SegmentedControlItem value="md">md: bài viết</SegmentedControlItem>
        <SegmentedControlItem value="sm">sm: tài liệu</SegmentedControlItem>
      </SegmentedControl>
      <Typeset size={size} render={<article aria-label="Bài viết mẫu" />}>
        <h2>Một giấc ngủ tốt bắt đầu từ ban ngày</h2>
        <p>
          Ánh sáng buổi sáng giúp đồng hồ sinh học biết khi nào là ngày. Chỉ cần{" "}
          <strong>15 phút ngoài trời</strong> trước 9 giờ, cơ thể sẽ dễ buồn ngủ
          đúng giờ hơn vào buổi tối. Xem thêm ở{" "}
          <a href="#thoi-quen">phần thói quen</a>.
        </p>
        <p>Bài này dành cho người ngủ đủ giờ mà sáng dậy vẫn mệt.</p>
        <blockquote>
          <p>
            Giấc ngủ không cần cố gắng nhiều hơn. Nó cần ít thứ cản trở hơn.
          </p>
        </blockquote>
        <h3 id="thoi-quen">Ba thói quen nên thử trước</h3>
        <ol>
          <li>Thức dậy cùng một giờ, kể cả cuối tuần.</li>
          <li>
            Dừng cà phê sau 14 giờ. Trà cũng tính:
            <ul>
              <li>trà đen, trà xanh có caffeine;</li>
              <li>trà hoa cúc thì không.</li>
            </ul>
          </li>
          <li>Để điện thoại ngoài phòng ngủ.</li>
        </ol>
        <Alert>
          <AlertTitle>Component đặt giữa bài</AlertTitle>
          <AlertDescription>
            Alert này giữ nguyên hình, không nhận kiểu của Typeset.
          </AlertDescription>
        </Alert>
        <h3>So sánh nhiệt độ phòng</h3>
        <div tabIndex={0} role="region" aria-label="Bảng nhiệt độ phòng">
          <table>
            <thead>
              <tr>
                <th scope="col">Nhiệt độ</th>
                <th scope="col">Cảm nhận</th>
                <th scope="col">Gợi ý</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>18 đến 20 °C</td>
                <td>Mát, dễ ngủ sâu</td>
                <td>Chăn dày vừa</td>
              </tr>
              <tr>
                <td>24 đến 26 °C</td>
                <td>Dễ chịu ở vùng nóng</td>
                <td>Chăn mỏng, quạt nhẹ</td>
              </tr>
            </tbody>
          </table>
        </div>
        <figure>
          <div
            role="img"
            aria-label="Ô ảnh mẫu"
            className="h-60 rounded-xl bg-tertiary"
          />
          <figcaption>Chú thích ảnh dùng Text sm.</figcaption>
        </figure>
        <h4>Ghi lại bằng lệnh</h4>
        <p>
          Dùng <code>sleep log</code> để ghi giờ ngủ mỗi sáng:
        </p>
        <pre tabIndex={0}>
          <code>{"sleep log --from 22:30 --to 06:15"}</code>
        </pre>
        <hr />
        <p>Thử trong hai tuần rồi hãy đánh giá.</p>
      </Typeset>
    </div>
  )
}
