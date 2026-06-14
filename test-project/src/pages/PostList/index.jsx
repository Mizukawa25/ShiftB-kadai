import styles from './index.module.css'
import {Link} from 'react-router-dom'
import PostCard from '../../components/PostCard'
import { useState, useEffect } from 'react'

function PostList() {
  const [posts, setPosts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  useEffect(() => {
    const fetcher = async () => {
      const res = await fetch("https://1hmfpsvto6.execute-api.ap-northeast-1.amazonaws.com/dev/posts")
      const data = await res.json()
      setPosts(data.posts)
      setIsLoading(false)
    }
    fetcher()
  }, [])
  if (isLoading) {
    return <p>読み込み中...</p>
  } 
  return (
    <div>
      <div className={styles.postList}>
        <h1>記事一覧</h1>
        {posts.map((post) => {
          return (
            <Link key={post.id} to={`/posts/${post.id}`}>
              <PostCard post={post} />
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default PostList
