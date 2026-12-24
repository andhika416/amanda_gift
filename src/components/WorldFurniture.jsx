export default function WorldFurniture({ items }) {
  return <>{items.map((item, index) => <div key={`${item.type}-${index}`} className={`world-furniture furniture-${item.type}`} style={{ left: item.x, top: item.y, width: item.width, height: item.height }} aria-hidden="true">
    {item.type === 'bookshelf' ? <><i /><i /><i /><i /><i /></> : null}
    {item.type === 'fireplace' ? <span className="fire-glow">✦</span> : null}
    {item.type === 'bed' ? <span className="bed-pillow" /> : null}
  </div>)}</>
}
