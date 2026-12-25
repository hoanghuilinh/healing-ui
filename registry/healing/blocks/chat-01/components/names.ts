// Rút gọn tên người cho avatar và lời xưng hô.

export const firstName = (name: string) => name.split(" ")[0]!

export function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
}
