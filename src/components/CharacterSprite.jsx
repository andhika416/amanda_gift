import { useState } from 'react'
import { CHARACTERS, fallbackCharacterSvg } from '../data/characters.js'

export default function CharacterSprite({ character = 'amanda', pose = 'idle', className = '', alt = '' }) {
  const [failed, setFailed] = useState(false)
  const source = CHARACTERS[character]?.[pose] || CHARACTERS.amanda.idle
  const fallback = fallbackCharacterSvg(character, pose)
  return <img className={`pixel-character-sprite ${className}`} src={failed ? fallback : source} alt={alt} onError={() => setFailed(true)} draggable="false" />
}
