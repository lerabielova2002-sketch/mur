import AlbumCover from '../components/AlbumCover'
import Chip from '../components/Chip'
import LinkButton from '../components/LinkButton'

export default function AlbumSlide({ album }) {
  return (
    <div className="album">
      <AlbumCover album={album} />
      <div>
        <p className="eyebrow">Альбом · {album.date}</p>
        <h2>{album.title}</h2>
        <Chip>{album.tracks}</Chip>
        <p className="lead">{album.text}</p>
        <ul className="facts">
          {album.facts.map((fact) => (
            <li>{fact}</li>
          ))}
        </ul>
        <LinkButton href={album.link}>{album.linkLabel}</LinkButton>
      </div>
    </div>
  )
}
