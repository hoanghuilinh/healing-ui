// Sinh bởi pnpm tokens:build. Không sửa tay.
// cn mặc định chỉ biết thang của Tailwind; đây khai báo tên token Healing để cn("p-xs", "p-md") còn "p-md".
import { createCn } from "cn/config"

export const TOKEN_SPACING = ["none","xxs","xs","sm","md","lg","xl","2xl","3xl","4xl","5xl","6xl","7xl","8xl","9xl","10xl","11xl","12xl"] as const
export const TOKEN_RADIUS = ["none","xxs","xs","sm","md","lg","xl","2xl","3xl","4xl","5xl","6xl","7xl","8xl","full"] as const
export const TOKEN_TEXT = ["text-xxs","text-xs","text-sm","text-md","text-lg","text-xl","display-xs","display-sm","display-md","display-lg","display-xl","display-2xl","display-3xl","display-4xl","display-5xl","display-6xl","display-7xl","display-8xl"] as const

export const cn = createCn({
  extend: {
    theme: {
      spacing: [...TOKEN_SPACING],
      radius: [...TOKEN_RADIUS],
      text: [...TOKEN_TEXT],
    },
  },
})
