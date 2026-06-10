import { posts } from '../../data/posts'
import styles from './index.module.css'
import {Link} from 'react-router-dom'
import PostCard from '../../components/PostCard'


function PostList() {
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