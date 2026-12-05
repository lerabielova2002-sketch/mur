import { members } from '../data'
import SlideHeader from '../components/SlideHeader'
import MemberCard from '../components/MemberCard'

export default function TeamSlide() {
  return (
    <div>
      <SlideHeader eyebrow="Команда" title="Хто за цим стоїть" />
      <div className="cards three">
        {members.map((member) => {
          <MemberCard key={member.name} member={member} />
        })}
      </div>
    </div>
  )
}
