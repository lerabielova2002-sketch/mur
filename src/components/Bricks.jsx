export default function Bricks({ letters }) {
  return (
    <div className="bricks" aria-hidden="true">
      {letters.map((letter) => (
        <span key={letter} className="brick">
          {letter}
        </span>
      ))}
    </div>
  )
}
