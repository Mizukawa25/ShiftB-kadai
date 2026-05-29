import { posts } from './data/posts'
import './App.css'

function App() {
  return (
    <div>
      <header className="header">
        <a href ="/">Blog</a>
        <a href ="/contact">お問い合わせ</a>
      </header>
      <div className='post-list'> 
      <h1>記事一覧</h1> 
        {posts.map((post) => {
          return (
            <a href={`/posts/${post.id}`}>
              <article className='post-card'>
                <img src={post.thumbnailUrl}/>
                <div className='post-content'>
                  <div className='post-info'>
                    <p className='post-date'>{new Date(post.createdAt).getFullYear()}年{new Date(post.createdAt).getMonth() + 1}月{new Date(post.createdAt).getDate()}日</p>
                    <div className='post-categories'>
                      {post.categories.map((category) => (
                        <span>{category}</span>
                      ))}
                    </div>
                  </div>
                  <h2>{post.title}</h2>
                  <p className='post-body' dangerouslySetInnerHTML={{ __html: post.content }} />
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
