// Hình thẻ thanh toán trung tính cho tab Billing của block settings-01 và inline-cta (Figma Payment method icon 1142:83268,
// paymentMethod card và card-dark, bản md 46 × 32). Không dùng logo hãng thẻ thật (FB-115); màu lấy biến primitive.
// Khi có dữ liệu thật, thay svg bằng logo hãng thẻ mà sản phẩm được phép dùng.

const PAYMENT_LOGOS = {
  card: {
    svg: '<rect x="11" y="8" width="24" height="16" rx="3" fill="var(--color-blue-600)"/><rect x="11" y="12" width="24" height="3" fill="var(--color-white)" opacity="0.45"/><rect x="14" y="18.5" width="7" height="2" rx="1" fill="var(--color-white)"/>',
  },
  "card-dark": {
    svg: '<rect x="11" y="8" width="24" height="16" rx="3" fill="var(--color-neutral-800)"/><rect x="11" y="12" width="24" height="3" fill="var(--color-white)" opacity="0.45"/><rect x="14" y="18.5" width="7" height="2" rx="1" fill="var(--color-white)"/>',
  },
}

export { PAYMENT_LOGOS }
