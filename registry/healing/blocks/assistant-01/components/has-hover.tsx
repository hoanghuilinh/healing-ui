import { matchesMedia } from "@/registry/healing/lib/media-query"

/** Thiết bị có chuột hoặc bàn di: focus ô nhập bằng mã không làm bàn phím ảo bật lên che nội dung. */
export const hasHover = () => matchesMedia("(hover: hover)")
