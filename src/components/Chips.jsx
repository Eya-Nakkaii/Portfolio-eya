function Chips({ items, className = '' }) {
  if (!items || !items.length) return null
  return (
    <span className={`chips ${className}`}>
      {items.map((item) => (
        <span className="chip" key={item}>{item}</span>
      ))}
    </span>
  )
}

export default Chips
