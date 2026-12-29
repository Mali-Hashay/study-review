import { useEffect, useState } from 'react'
import { api } from '../api/api.js'
import { Modal } from './Modal.jsx'
import { Spinner } from './Spinner.jsx'
import forms from './forms.module.css'
import styles from './TopicHistoryDialog.module.css'

function formatDate(date) {
  return new Date(date).toLocaleDateString('he-IL', { timeZone: 'Asia/Jerusalem' })
}

// Opens when `topic` is set; shows the current user's reviews of that topic
export function TopicHistoryDialog({ topic, onClose }) {
  return (
    <Modal open={Boolean(topic)} title={topic ? `היסטוריה: ${topic.name}` : ''} onClose={onClose}>
      {topic && <HistoryList topic={topic} onClose={onClose} />}
    </Modal>
  )
}

function HistoryList({ topic, onClose }) {
  const [reviewLogs, setReviewLogs] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    api(`/topics/${topic.id}/reviews`)
      .then((data) => setReviewLogs(data.reviewLogs))
      .catch((err) => setError(err.message))
  }, [topic.id])

  return (
    <div className={forms.body}>
      {error && (
        <p className={forms.error} role="alert">
          {error}
        </p>
      )}
      {!reviewLogs && !error && <Spinner size="small" />}
      {reviewLogs?.length === 0 && <p className={styles.muted}>עוד לא סימנת את הנושא הזה</p>}

      {reviewLogs?.length > 0 && (
        <ul className={styles.list}>
          {reviewLogs.map((log) => (
            <li key={log.id} className={styles.item}>
              <div className={styles.meta}>
                <strong>{formatDate(log.reviewedAt)}</strong>
                <span>ביטחון {log.confidence}</span>
                {log.taskTitle && <span>משימה: {log.taskTitle}</span>}
              </div>
              {log.notes ? (
                <p className={styles.notes}>{log.notes}</p>
              ) : (
                <p className={styles.muted}>בלי הערות</p>
              )}
            </li>
          ))}
        </ul>
      )}

      <div className={forms.actions}>
        <button type="button" className={forms.secondary} onClick={onClose}>
          סגירה
        </button>
      </div>
    </div>
  )
}
