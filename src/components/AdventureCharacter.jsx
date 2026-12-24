export default function AdventureCharacter({ direction = 'down', moving = false }) {
  return <div className={`hijab-character direction-${direction} ${moving ? 'is-moving' : ''}`} aria-label="Karakter Amanda berhijab">
    <span className="character-shadow" />
    <span className="hijab-back" /><span className="hijab-fold" />
    <span className="character-face"><i /><i /></span><span className="character-body" />
    <span className="character-sleeve sleeve-left" /><span className="character-sleeve sleeve-right" />
    <span className="character-shoe shoe-left" /><span className="character-shoe shoe-right" />
  </div>
}
