import { posts } from './data/posts'
import styles from './App.module.css';

function App() {
  return (
    <div>
      <header className={styles.header} >
        <a href ="/">Blog</a>
        <a href ="/contact">お問い合わせ</a>
      </header>
      <div className={styles.postList}> 
      <h1>記事一覧</h1> 
        {posts.map((post) => {
          return (
            <a key={post.id} href={`/posts/${post.id}`}>
              <article className={styles.postCard}>
                <img src={post.thumbnailUrl}/>
                <div className={styles.postContent}>
                  <div className={styles.postInfo}>
                    <p className={styles.postDate}>{new Date(post.createdAt).getFullYear()}年{new Date(post.createdAt).getMonth() + 1}月{new Date(post.createdAt).getDate()}日</p>
                    <div className={styles.postCategories}>
                      {post.categories.map((category) => (
                        <span key={category}>{category}</span>
                      ))}
                    </div>
                  </div>
                  <h2>{post.title}</h2>
                  <div className={styles.postBody} dangerouslySetInnerHTML={{ __html: post.content }} />
                </div>
              </article>
            </a>
          )
        })}
      </div>
    </div>
  )
}

export default App
