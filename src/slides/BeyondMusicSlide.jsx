import { prize, videoTopics } from '../data'
import SlideHeader from '../components/SlideHeader'
import Card from '../components/Card'
import ChipList from '../components/ChipList'

export default function BeyondMusicSlide() {
  return (
    <div>
      <SlideHeader eyebrow="Освіта" title="Більше ніж музика" />
      <div className="cards two">
        <Card>
          <h3>{prize.name}</h3>
          <p className="muted">Заснована: {prize.since}</p>
          <ChipList items={prize.categories} />
        </Card>
        <Card>
          <h3>Документальні відео</h3>
          <p className="muted">
            Короткі історії про українську літературу — одні з найпопулярніших освітніх відео в
            Instagram.
          </p>
          <ChipList items={videoTopics} />
        </Card>
      </div>
    </div>
  )
}
