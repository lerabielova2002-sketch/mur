export default function LinkButton({ href, children }) {
  return (
    <a className="btn" href={href} target="_blank" rel="noreferrer">
      {children} ↗
    </a>
  )
}
