import styles from './Tag.module.css'

export default function Tag({tags}) {
 
  return (
    <div className={styles.tagWrapper}>
      <h4>{tags}</h4>
    </div>
  )
}
