export default function Controls({ index, total, onPrev, onNext, onGo }) {
  const last = total - 1

  return (
    <footer className="hud">
      <button className="nav" onClick={onPrev} disabled={index === 0} aria-label="Назад">
        ←
      </button>

      <div className="dots">
        {Array.from({ length: total }, (_, i) => (
          <button
            key={i}
            className={i === index ? 'dot active' : 'dot'}
            onClick={() => onGo(i)}
            aria-label={`Слайд ${i + 1}`}
            aria-current={i === index}
          />
        ))}
      </div>

      <span className="counter">
        {index} / {total}
      </span>

      <button className="nav" onClick={onNext} disabled={index === last} aria-label="Далі">
        →
      </button>
    </footer>
  )
}
