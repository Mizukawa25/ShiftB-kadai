import styles from './index.module.css'
import { useParams, Link } from 'react-router-dom'
import CategoryLabelList from '../../components/CategoryLabelList'
import { useState, useEffect } from 'react'

function PostDetail() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  useEffect(() => {
    const fetcher = async () => {
      const res = await fetch(`https://1hmfpsvto6.execute-api.ap-northeast-1.amazonaws.com/dev/posts/${id}`)
      const data = await res.json()
      setPost(data.post)
      setIsLoading(false)
    }
    fetcher()
  }, [])
  if (isLoading) {
    return <p>読み込み中...</p>
  }
  if (!post) {
    return <p>記事が見つかりませんでした</p>
  }
  return (
    <div className={styles.wrapper}>
      <img src={post.thumbnailUrl} className={styles.thumbnail}/>
      <div className={styles.meta}>
        <p className={styles.date}>{new Date(post.createdAt).getFullYear()}年{new Date(post.createdAt).getMonth() + 1}月{new Date(post.createdAt).getDate()}日</p>
        <CategoryLabelList categories={post.categories} />
      </div>
      <h1 className={styles.title}>{post.title}</h1>
      <div className={styles.content} dangerouslySetInnerHTML={{ __html: post.content }} />
      <Link className={styles.footerNav} to="/">記事一覧へ戻る</Link>
    </div>
  )
}

export default PostDetail
