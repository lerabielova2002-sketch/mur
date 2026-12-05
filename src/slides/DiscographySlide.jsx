import { albums } from '../data'
import { ALBUM_START } from '../constants'
import SlideHeader from '../components/SlideHeader'
import AlbumRow from '../components/AlbumRow'

export default function DiscographySlide({ go }) {
  return (
    <div>
      <SlideHeader eyebrow="Дискографія" title="П’ять альбомів за три роки" />
      <ol className="timeline">
        {albums.map((album, i) => (
          <AlbumRow key={album.id} album={album} onClick={go(ALBUM_START + i)} />
        ))}
      </ol>
      <p className="hint">Натисніть на альбом, щоб перейти до нього</p>
    </div>
  )
}
