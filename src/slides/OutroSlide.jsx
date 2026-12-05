import { listenLinks } from '../data'
import LinkButton from '../components/LinkButton'

export default function OutroSlide() {
  return (
    <div className="center">
      <p className="eyebrow">Дякуємо за увагу</p>
      <h2 className="outro">Слухайте МУР</h2>
      <div className="row">
        {listenLinks.map((link) => (
          <LinkButton key={link.label} href={link.href}>
            {link.label}
          </LinkButton>
        ))}
      </div>
      <p className="hint">
        Джерела:{' '}
        <a href="https://uk.wikipedia.org/wiki/МУР_(гурт)" target="_blank" rel="noreferrer">
          Вікіпедія
        </a>
        , Apple Music, Spotify, Deezer
      </p>
    </div>
  )
}
