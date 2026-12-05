import { albums } from '../data'
import TitleSlide from './TitleSlide'
import AboutSlide from './AboutSlide'
import NameSlide from './NameSlide'
import TeamSlide from './TeamSlide'
import DiscographySlide from './DiscographySlide'
import AlbumSlide from './AlbumSlide'
import TourSlide from './TourSlide'
import BeyondMusicSlide from './BeyondMusicSlide'
import OutroSlide from './OutroSlide'

export const slides = [
  TitleSlide,
  AboutSlide,
  NameSlide,
  TeamSlide,
  DiscographySlide,
  ...albums.map((album) => () => <AlbumSlide albums={album} />),
  TourSlide,
  BeyondMusicSlide,
  OutroSlide,
]
