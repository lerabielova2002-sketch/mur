import Chip from './Chip'

export default function ChipList({ items }) {
  return (
    <div className="tags">
      {items.map((item) => (
        <Chip key={item}>{item}</Chip>
      ))}
    </div>
  )
}
