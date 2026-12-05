export default function AlbumCover({ album }) {
  return (
    <div className={album.dark ? 'cover dark' : 'cover'} style={{ background: album.gradient }}>
      <span>{album.cover}</span>
      <small>{album.year}</small>
    </div>
  )
}
