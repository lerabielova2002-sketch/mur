export default function ProgressBar({ current, total }) {
  return <div className="progress" style={{ width: `${((current + 1) / total) * 100}%` }} />
}
