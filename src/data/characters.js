import { assetUrl } from './memories.js'

export const CHARACTERS = {
  amanda: {
    idle: assetUrl('assets/characters/amanda-idle.png'),
    back: assetUrl('assets/characters/amanda-back.png'),
    photobooth: assetUrl('assets/characters/amanda-photobooth.png'),
  },
  sender: {
    portrait: assetUrl('assets/characters/sender-portrait.png'),
  },
  gardenNpc: {
    sprite: assetUrl('assets/characters/npc-garden.png'),
  },
}

export function fallbackCharacterSvg(character = 'amanda', pose = 'idle') {
  const palette = character === 'sender'
    ? { scarf: '#7c9da1', dress: '#78505b', skin: '#efb08a' }
    : character === 'gardenNpc'
      ? { scarf: '#d39b61', dress: '#557e73', skin: '#e8a47e' }
      : { scarf: '#d67e96', dress: '#789d99', skin: '#efb08a' }
  const mirrored = pose === 'back' ? '<path d="M18 22h28v29H18z" fill="#b96682"/><path d="M13 49h38l-5 17H18z" fill="#d98ba0"/>' : `<circle cx="32" cy="27" r="12" fill="${palette.skin}"/><circle cx="32" cy="25" r="22" fill="${palette.scarf}" stroke="#46353d" stroke-width="3"/><path d="M12 43q20-15 40 0v18H12z" fill="${palette.scarf}" stroke="#46353d" stroke-width="3"/><path d="M18 51h28v17H18z" fill="${palette.dress}" stroke="#46353d" stroke-width="3"/><circle cx="27" cy="27" r="2" fill="#493138"/><circle cx="37" cy="27" r="2" fill="#493138"/>`
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 76" shape-rendering="crispEdges"><ellipse cx="32" cy="71" rx="24" ry="5" fill="#314b4c66"/>${mirrored}<path d="M20 67h8v6h-9zm16 0h8v6h-9z" fill="#493740"/></svg>`)}${palette.dress ? '' : ''}`
}
