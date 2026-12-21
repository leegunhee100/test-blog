import type { Post } from "@/types/post"
import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Heart, Trash2 } from "lucide-react"
import PostDialog from "@/components/PostDialog"
import AppAlert from "@/components/AppAlert"


function App() {
  // 자바스크립트 영역
  const [posts, setPosts] = useState<Post[]>([
    { id: 1, title: '남자 코트 추천', createDate: '2024-04-01', likes: 0 },
    { id: 2, title: '강남 우동맛집', createDate: '2024-04-05', likes: 0 },
    { id: 3, title: '자바독학', createDate: '2024-04-09', likes: 0 },
  ])
  // 알림 창의 메시지 변경을 위한 스테이트
  const [alertMessage, setAlertMessage] = useState<string>('')

  // 현재 선택한 블로그의 id 저장 스테이트
  const [currentId, setCurrentId] = useState<number | null>(null)

  // 포스트다이얼로그를 보였다/안보였다 하는 상태값
  const [open, setOpen] = useState<boolean>(false)

  // input상자의 값을 저장하는 스테이트
  const [inputValue, setInputValue] = useState('')

  // 현재 선택된 글 찾기
  const currentPost = posts.find(x => x.id === currentId)

  // 다이얼로그박스의 상태 변경
  function openPost(id: number) {
    setCurrentId(id)
    setOpen(true)
  }

  function handleSort() {
    const sorted = [...posts]
      .sort((a, b) => a.title.localeCompare(b.title))
    setPosts(sorted)
  }

  function changeTitle() {
    // map은 새로운 배열을 리턴한다.
    const newPosts = posts.map(post => {
      if (post.id === 1) {
        return { ...post, title: '여자 코트 추천' }
      }
      return post
    })
    setPosts(newPosts)
  }

  function addLikes(id: number) {
    const newPosts = posts.map(post => {
      if (post.id === id) {
        return { ...post, likes: post.likes + 1 }
      }
      return post
    })
    setPosts(newPosts)
  }

  // 글 추가
  function addPost() {
    // input 상자가 비었는지 확인
    if (inputValue.trim() === '') {
      setAlertMessage('글을 입력하세요')
      return
    }
    // 오늘 날짜 생성 : 스웨덴의 날짜 형식 (YYYY-MM-DD)
    const postDate = new Date().toLocaleDateString('sv-SE')
    const newId = posts.length + 1
    // 신규 post 생성
    const newPost: Post = {
      id: newId,
      title: inputValue,
      createDate: postDate,
      likes: 0,
    }
    // posts의 맨 앞에 추가
    setPosts([newPost, ...posts])
    setInputValue('')
  }

  // 게시글 삭제
  function deletePost(id: number) {
    // 배열의 삭제는 filter로 id를 제외한 자료를 선택
    const newPosts = posts.filter(x => x.id !== id)
    setPosts(newPosts)
    // 알림창 호출
    setAlertMessage('글이 삭제되었습니다.')
  }

  return (
    <div className="min-h-screen">
      <header className="flex h-14 items-center justify-center bg-black text-white">
        React+Vite로 만든 블로그
      </header>
      <div className="mx-auto max-w-xl space-y-3 p-5">
        <Input
          placeholder="Enter text"
          onChange={(e) => {
            setInputValue(e.target.value)
          }}
          value={inputValue}
        />
        <Button onClick={addPost}>등록하기</Button>
        <Button onClick={changeTitle}>제목바꾸기</Button>
        <Button onClick={handleSort}>글 정렬하기</Button>
        {/* 글 포스트 반복 출력 부분 시작 */}
        {posts.map(post => (
          <Card key={post.id}
            className="cursor-pointer"
            // 카드 선택할 때 현재 id 저장하고, 오픈
            onClick={() => openPost(post.id)}
          >
            <CardHeader className="flex flex-row items-center gap-1 text-lg font-bold">
              {post.title}
              <Button variant="ghost" size="icon"
                onClick={(e) => {
                  e.stopPropagation()
                  addLikes(post.id)
                }}
              >
                <Heart className="h-4 w-4" />
              </Button>

              <span>{post.likes}</span>
              <Button variant="ghost" size="icon"
                onClick={(e) => {
                  e.stopPropagation()
                  deletePost(post.id)
                }}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </CardHeader>
            <CardContent className="text-sm text-gray-500">
              {post.createDate}
            </CardContent>
          </Card>
        ))}
        {/* 글 포스트 반복 출력 부분 끝 */}
      </div>
      {/* 다이얼로그박스 보이는 곳 */}
      <PostDialog
        open={open}
        onOpenChange={setOpen}
        post={currentPost}
      />
      {/* 여기에 알림창을 붙임. - 화면 정 중앙에 뜸 */}
      <AppAlert message={alertMessage} onClose={() => setAlertMessage('')} />
    </div>
  )
}

export default App