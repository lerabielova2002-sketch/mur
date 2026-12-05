import { tourStats } from '../data'
import SlideHeader from '../components/SlideHeader'
import StatCard from '../components/StatCard'

export default function TourSlide() {
  return (
    <div>
      <SlideHeader eyebrow="Ти [Романтика] · тур" title="Мюзикл, який об’їхав країну" />
      <div className="cards four">
        {tourStats.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </div>
    </div>
  )
}
