export default function ProgressTracker({ done, total }) {
  const percent = total === 0 ? 0 : Math.round((done / total) * 100)

  return (
    <section className="progress" aria-label="Task progress">
      <div className="progress-label">
        <span>{total === 0 ? 'Nothing to track yet' : `${done} of ${total} done`}</span>
        <strong>{percent}%</strong>
      </div>
      <div
        className="progress-bar"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
    </section>
  )
}
