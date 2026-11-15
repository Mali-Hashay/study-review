import styles from './Spinner.module.css'

// size="page": big and centered, for a whole screen. size="small": inline, inside a section.
export function Spinner({ size = 'page' }) {
  return (
    <div className={size === 'page' ? styles.page : styles.small} role="status">
      <span className={styles.circle} aria-hidden="true" />
      <span>טוען...</span>
    </div>
  )
}
