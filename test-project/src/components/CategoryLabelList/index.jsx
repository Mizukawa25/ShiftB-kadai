import styles from './index.module.css'

function CategoryLabelList({categories}){
    return (
        <div className={styles.categoryLabelList}> {categories.map((category) => (
            <span  className={styles.CategoryLabel} >{category}</span>
        ))}
        </div>
    )}

export default CategoryLabelList
