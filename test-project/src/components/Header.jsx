import styles from '../App.module.css'

function Header() {
    return (
        <header className={styles.header} >
            <a href ="/">Blog</a>
            <a href ="/contact">お問い合わせ</a>
        </header>
    )
}
  
  export default Header