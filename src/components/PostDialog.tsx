import type { Post } from "@/types/post"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

// find() 함수는 못 찾으면 undefined를 리턴

type PostDialogPorps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  post: Post | undefined
}

function PostDialog({ open, onOpenChange, post }: PostDialogPorps) {
  // 하나라도 글이 넘어 와야 다이얼로그 보이게
  if (!post) {
    return null
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{post.title}</DialogTitle>
          <DialogDescription>
            {post.createDate}
          </DialogDescription>
        </DialogHeader>
        <p>이곳은 상세내용 자리에요</p>
      </DialogContent>
    </Dialog>
  )
}

export default PostDialog