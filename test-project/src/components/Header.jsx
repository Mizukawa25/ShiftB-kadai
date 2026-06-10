import styles from '../App.module.css'
import { Link } from 'react-router-dom'

function Header() {
    return (
        <header className={styles.header} >
            <Link to="/">Blog</Link>
            <Link to="/contact">お問い合わせ</Link>
        </header>
    )
}
  
  export default Header