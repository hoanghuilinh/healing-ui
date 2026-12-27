"use client"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  type AlertDialogAlignment,
  type AlertDialogType,
} from "@/registry/healing/ui/alert-dialog"

import spec from "../../../../../scripts/review/alert-dialog.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/alert-dialog.json.
// Component Figma là phần trắng 440 bên trong khung kính: mở sẵn mọi hộp thoại, đặt tĩnh, bỏ lớp phủ và khung kính để chụp.
export default function AlertDialogReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      <style>{`[data-slot=dialog-overlay]{display:none}`}</style>
      {spec.rows.map((r) => {
        const v = r.variants[0]
        return (
          <AlertDialog key={r.id} open>
            <AlertDialogContent
              id={r.id}
              initialFocus={false}
              alignment={v.alignment as AlertDialogAlignment}
              className="static w-116 max-w-[none] translate-x-0 translate-y-0 rounded-none bg-primary p-xl backdrop-blur-none transition-none"
            >
              <AlertDialogHeader type={v.type as AlertDialogType}>
                <AlertDialogTitle>Title</AlertDialogTitle>
                <AlertDialogDescription>Description text goes here. It can wrap to a second line when needed.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction tone={v.type === "error" ? "danger" : undefined}>Confirm</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )
      })}
    </div>
  )
}
