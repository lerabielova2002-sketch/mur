import Card from './Card'

export default function StatCard({ stat }) {
  return (
    <Card className="stat">
      <div className="stat-value">{stat.value}</div>
      <p className="muted">{stat.label}</p>
    </Card>
  )
}
