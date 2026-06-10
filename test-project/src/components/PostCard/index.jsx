import styles from './index.module.css'
import CategoryLabelList from '../CategoryLabelList/index.jsx'

function PostCard({ post }){
    return (
        <article className={styles.postCard}>
            <img src={post.thumbnailUrl}/>
            <div className={styles.postContent}>
                <div className={styles.postInfo}>
                <p className={styles.postDate}>{new Date(post.createdAt).getFullYear()}年{new Date(post.createdAt).getMonth() + 1}月{new Date(post.createdAt).getDate()}日</p>
                <CategoryLabelList categories={post.categories} /> 
                </div>
                <h2>{post.title}</h2>
                <div dangerouslySetInnerHTML={{ __html: post.content }} className={styles.postBody} />
            </div>
        </article>
    )}

export default PostCard