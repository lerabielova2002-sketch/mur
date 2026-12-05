export default function AlbumRow({ album, onClick }) {
  return (
    <li>
      <button onClick={onClick}>
        <span className="tl-year">{album.year}</span>
        <span className="tl-title">{album.title}</span>
        <span className="tl-meta">{album.tracks}</span>
        <span className="tl-arrow">→</span>
      </button>
    </li>
  )
}
