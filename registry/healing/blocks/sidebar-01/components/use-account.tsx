"use client"

import * as React from "react"

// Tài khoản đang dùng, chung cho mọi thẻ và nút tài khoản trong trang: đổi ở một chỗ thì chỗ khác đổi theo. App thật thì thay ruột của
// useAccount bằng phiên đăng nhập.

export type Account = {
  id: string
  name: string
  email: string
  initials: string
}

/** Dữ liệu mẫu: các tài khoản đã đăng nhập, tài khoản đầu đang dùng. */
const ACCOUNTS: [Account, ...Account[]] = [
  {
    id: "olivia",
    name: "Olivia Rhye",
    email: "olivia@example.com",
    initials: "OR",
  },
  {
    id: "sienna",
    name: "Sienna Hewitt",
    email: "sienna@example.com",
    initials: "SH",
  },
]

let current: Account = ACCOUNTS[0]
const listeners = new Set<() => void>()

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  return () => {
    listeners.delete(onChange)
  }
}

function setAccount(id: string) {
  current = ACCOUNTS.find((account) => account.id === id) ?? current
  listeners.forEach((onChange) => onChange())
}

export function useAccount() {
  const account = React.useSyncExternalStore(
    subscribe,
    () => current,
    () => ACCOUNTS[0]
  )
  return { account, accounts: ACCOUNTS, setAccount }
}
