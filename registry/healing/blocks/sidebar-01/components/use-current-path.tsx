"use client"

import * as React from "react"

import { HOME_PATH } from "@/registry/healing/blocks/sidebar-01/components/nav-items"

// Trang đang mở, đọc từ địa chỉ dạng #/projects để khối này chạy được trong mọi dự án. App có router thì thay ruột của hai hàm dưới, ví
// dụ Next.js: useCurrentPath trả về usePathname(), goTo gọi router.push(path); rồi đổi các href "#/…" thành đường dẫn thật.

let last = HOME_PATH

function read() {
  const { hash } = window.location
  if (!hash) last = HOME_PATH
  else if (hash.startsWith("#/")) last = hash
  // Còn lại là neo trong trang, ví dụ #content của Skip link: vẫn ở trang cũ.
  return last
}

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange)
  return () => window.removeEventListener("hashchange", onChange)
}

export function useCurrentPath() {
  return React.useSyncExternalStore(subscribe, read, () => HOME_PATH)
}

export function goTo(path: string) {
  window.location.hash = path
}
