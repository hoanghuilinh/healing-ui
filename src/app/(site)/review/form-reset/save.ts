/** Kết quả của action: những gì form đã gửi. Hàm async ở trình duyệt, thay cho Server Action. */
export async function save(_: string | undefined, data: FormData) {
  await Promise.resolve()
  return JSON.stringify([...data])
}
