import Card from './Card'

export default function MemberCard({ member }) {
  const initials = member.name
    .split(' ')
    .map((word) => word[0])
    .join('')

  return (
    <Card className="member">
      <div className="avatar">{initials}</div>
      <h3>{member.name}</h3>
      <p className="muted">{member.role}</p>
    </Card>
  )
}
