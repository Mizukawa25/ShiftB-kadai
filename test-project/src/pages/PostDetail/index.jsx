import styles from './index.module.css'
import { useParams, Link } from 'react-router-dom'
import { posts } from '../../data/posts'
import CategoryLabelList from '../../components/CategoryLabelList'

function PostDetail() {
  const { id } = useParams()
  const post = posts.find((p) => p.id === Number(id))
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