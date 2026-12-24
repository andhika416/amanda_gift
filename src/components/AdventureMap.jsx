import { useEffect, useMemo, useRef, useState } from 'react'
import { Album, Gift, Map, Music2, RotateCcw, Sparkles } from 'lucide-react'
import AdventureCharacter from './AdventureCharacter.jsx'
import AdventureDialog from './AdventureDialog.jsx'
import WorldFurniture from './WorldFurniture.jsx'
import { FURNITURE, HOTSPOTS, ROOMS, WALK_NODES, WORLD_SIZE } from '../data/world.js'

const START_NODE = 'start'
const CAMERA_SIZE = { width: 920, height: 620 }
const KEY_TO_DIRECTION = { ArrowUp: 'up', w: 'up', W: 'up', ArrowDown: 'down', s: 'down', S: 'down', ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right' }

function shortestPath(fromId, toId) {
  if (fromId === toId) return [fromId]
  const queue = [[fromId]]; const visited = new Set([fromId])
  while (queue.length) {
    const path = queue.shift(); const current = path[path.length - 1]
    for (const next of WALK_NODES[current].links) {
      if (visited.has(next)) continue
      const nextPath = [...path, next]
      if (next === toId) return nextPath
      visited.add(next); queue.push(nextPath)
    }
  }
  return [fromId]
}

function distance(a, b) { return Math.hypot(a.x - b.x, a.y - b.y) }

function SceneWindow({ title, icon: Icon, children, onClose, className = '' }) {
  return <section className={`scene-window ${className}`} role="dialog" aria-label={title}>
    <header><span><Icon size={13} /> {title}</span><button type="button" onClick={onClose} aria-label={`Tutup ${title}`}>×</button></header><div>{children}</div>
  </section>
}

function RoomArt({ onEnterHouse }) {
  return <>
    <div className="exterior-scene">
      <div className="exterior-sky" /><div className="exterior-hill hill-back" /><div className="exterior-hill hill-front" /><div className="exterior-lawn" />
      <div className="exterior-house"><div className="exterior-roof" /><div className="exterior-wall"><span className="exterior-window ex-window-left" /><span className="exterior-window ex-window-right" /><button type="button" className="exterior-door" onClick={(event) => { event.stopPropagation(); onEnterHouse() }} aria-label="Masuk ke rumah" /></div><div className="exterior-steps" /></div>
      <div className="exterior-tree ex-tree-left" /><div className="exterior-tree ex-tree-right" /><div className="exterior-shrub ex-shrub-one" /><div className="exterior-shrub ex-shrub-two" /><div className="exterior-path" /><div className="exterior-mailbox">♥</div><div className="exterior-sign">AMANDA'S HOME</div>
      <div className="exterior-instruction">Klik pintu untuk masuk rumah</div>
    </div>
    <div className="world-wall wall-living" /><div className="world-wall wall-bedroom" /><div className="world-wall wall-hall" />
    <div className="world-floor floor-living" /><div className="world-floor floor-bedroom" /><div className="world-floor floor-hall" /><div className="world-floor floor-garden" /><div className="world-floor floor-gift" />
    <div className="window-art window-art-one" /><div className="window-art window-art-two" /><div className="wall-fireplace" /><div className="fireplace-flame">✦</div>
    <div className="garden-tree garden-tree-one" /><div className="garden-tree garden-tree-two" /><div className="garden-shrub shrub-one" /><div className="garden-shrub shrub-two" />
    <div className="garden-fence" /><div className="garden-lamp garden-lamp-one" /><div className="garden-lamp garden-lamp-two" /><div className="garden-path" />
  </>
}

export default function AdventureMap({ stages, completedStages = [], visitedHotspots = [], onVisitHotspot, onOpenStage, onRestart }) {
  const viewportRef = useRef(null); const animationRef = useRef(null)
  const [sceneMode, setSceneMode] = useState('exterior'); const [currentNode, setCurrentNode] = useState(START_NODE); const [position, setPosition] = useState({ x: 660, y: 860 }); const [path, setPath] = useState([]); const [direction, setDirection] = useState('down'); const [camera, setCamera] = useState({ x: 0, y: 0 }); const [dialog, setDialog] = useState(null); const [openWindow, setOpenWindow] = useState(null); const [started, setStarted] = useState(false)
  const [keyboardTarget, setKeyboardTarget] = useState(null)
  const roomStages = useMemo(() => stages.map((stage, index) => ({ ...stage, hotspot: HOTSPOTS[index] })), [stages])

  useEffect(() => {
    const onKeyDown = (event) => {
      const moveDirection = KEY_TO_DIRECTION[event.key]
      if (!moveDirection || dialog || sceneMode !== 'living-room') return
      event.preventDefault()
      const links = WALK_NODES[currentNode].links
      const candidates = links.map((id) => ({ id, node: WALK_NODES[id] })).filter(({ node }) => {
        if (moveDirection === 'up') return node.y < position.y
        if (moveDirection === 'down') return node.y > position.y
        if (moveDirection === 'left') return node.x < position.x
        return node.x > position.x
      }).sort((a, b) => distance(a.node, position) - distance(b.node, position))
      const next = candidates[0]
      if (next) { setDirection(moveDirection); setKeyboardTarget(next.id); setPath([next.id]) }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [currentNode, dialog, position, sceneMode])

  useEffect(() => {
    if (!path.length) return undefined
    const nextNodeId = path[0]; const destination = WALK_NODES[nextNodeId]
    const tick = () => {
      setPosition((current) => {
        const remaining = distance(current, destination)
        if (remaining < 1.5) { setCurrentNode(nextNodeId); setPath((old) => old.slice(1)); setPosition(destination); if (keyboardTarget === nextNodeId) setKeyboardTarget(null); return destination }
        const step = Math.min(remaining, 4.5)
        return { x: current.x + ((destination.x - current.x) / remaining) * step, y: current.y + ((destination.y - current.y) / remaining) * step }
      })
      animationRef.current = requestAnimationFrame(tick)
    }
    animationRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(animationRef.current)
  }, [path, keyboardTarget])

  useEffect(() => {
    const viewport = viewportRef.current; if (!viewport) return undefined
    const updateCamera = () => { const width = viewport.clientWidth || CAMERA_SIZE.width; const height = viewport.clientHeight || CAMERA_SIZE.height; setCamera({ x: Math.max(0, Math.min(WORLD_SIZE.width - width, position.x - width / 2)), y: Math.max(0, Math.min(WORLD_SIZE.height - height, position.y - height / 2)) }) }
    updateCamera(); window.addEventListener('resize', updateCamera); return () => window.removeEventListener('resize', updateCamera)
  }, [position])

  useEffect(() => {
    const hotspot = HOTSPOTS.find((item) => item.node === currentNode)
    if (!hotspot || path.length || !started || dialog || visitedHotspots.includes(hotspot.id)) return
    // Hotspots are intentionally synchronized into the dialog when the player arrives.
    // eslint-disable-next-line react/set-state-in-effect
    setDialog(hotspot); onVisitHotspot?.(hotspot.id)
  }, [currentNode, dialog, onVisitHotspot, path.length, started, visitedHotspots])

  const enterHouse = () => { setSceneMode('living-room'); setPosition(WALK_NODES[START_NODE]); setCurrentNode(START_NODE); setPath([]); setStarted(true); setCamera({ x: 0, y: 0 }) }
  const moveToNode = (nodeId) => { if (sceneMode !== 'living-room') return; const nextPath = shortestPath(currentNode, nodeId); setPath(nextPath.slice(1)); setStarted(true); const next = WALK_NODES[nextPath[1] || nodeId]; if (next) setDirection(next.x < position.x ? 'left' : next.x > position.x ? 'right' : next.y < position.y ? 'up' : 'down') }
  const currentRoom = ROOMS.find((room) => position.x >= room.x && position.x <= room.x + room.width && position.y >= room.y && position.y <= room.y + room.height) || ROOMS[0]

  return <main className={`world-game scene-${sceneMode}`} ref={viewportRef}>
    <div className="world-canvas" style={{ width: WORLD_SIZE.width, height: WORLD_SIZE.height, transform: `translate(${-camera.x}px, ${-camera.y}px)` }}>
      <RoomArt sceneMode={sceneMode} onEnterHouse={enterHouse} />{sceneMode === 'living-room' && <WorldFurniture items={FURNITURE} />}
      <div className="room-name room-name-living">RUANG TAMU</div><div className="room-name room-name-bed">KAMAR KENANGAN</div><div className="room-name room-name-garden">TAMAN BELAKANG</div><div className="room-name room-name-gift">RUANG KADO</div>
      {sceneMode === 'living-room' && roomStages.map((stage) => { const hotspot = stage.hotspot; const node = WALK_NODES[hotspot.node]; const done = completedStages.includes(stage.id); const visited = visitedHotspots.includes(hotspot.id); return <button type="button" key={stage.id} className={`world-hotspot ${done ? 'done' : ''} ${visited ? 'visited' : ''}`} style={{ left: node.x, top: node.y }} onClick={() => moveToNode(hotspot.node)} aria-label={`Jalan ke ${hotspot.label}`}><span>{done ? '✓' : '✦'}</span><small>{hotspot.label}</small></button> })}
      <div className="player-position" style={{ left: position.x, top: position.y }}><AdventureCharacter direction={direction} moving={path.length > 0} /></div>
    </div>
    <header className="world-hud"><div className="world-logo">♥ <b>AMANDA'S HOME</b><small>ADVENTURE EDITION</small></div><div className="world-hud-buttons"><button type="button" onClick={() => setOpenWindow('map')}><Map size={15} /> Map</button><button type="button" onClick={() => setOpenWindow('music')}><Music2 size={15} /> Music</button><button type="button" onClick={onRestart}><RotateCcw size={15} /></button></div></header>
    <aside className="room-indicator"><span className="green-light" /> {sceneMode === 'exterior' ? "Amanda's Home" : currentRoom.label}<small>{sceneMode === 'exterior' ? 'A little world full of stories' : 'Use arrow keys or WASD to walk'}</small></aside>
    <aside className="controls-hint"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd><span>walk around</span></aside>
    <footer className="world-dock"><button type="button" onClick={() => setOpenWindow('album')}><Album size={19} /> Album</button><button type="button" onClick={() => setOpenWindow('music')}><Music2 size={19} /> Music</button><button type="button" onClick={() => setOpenWindow('gifts')}><Gift size={19} /> Gifts</button></footer>
    <AdventureDialog hotspot={dialog} onClose={() => setDialog(null)} onOpenStage={(stageId) => { setDialog(null); onOpenStage?.(stageId) }} />
    {openWindow === 'map' && <SceneWindow title="House Map" icon={Map} onClose={() => setOpenWindow(null)} className="utility-window map-window"><h2>Little world map</h2><p>Jelajahi rumah, kamar, taman, dan ruang kado menggunakan tombol arah.</p>{ROOMS.map((room) => <button type="button" className="room-link" key={room.id} onClick={() => setOpenWindow(null)}>{room.label}<span>›</span></button>)}</SceneWindow>}
    {openWindow === 'music' && <SceneWindow title="Music Player" icon={Music2} onClose={() => setOpenWindow(null)} className="utility-window"><div className="cassette-art">▰ ▰<b>♥</b></div><h2>Starting Over Again</h2><p>Track 01 · music for a little adventure</p><button type="button" className="retro-button"><Sparkles size={14} /> Play music</button></SceneWindow>}
    {openWindow === 'album' && <SceneWindow title="Photo Album" icon={Album} onClose={() => setOpenWindow(null)} className="utility-window"><div className="album-art"><span /><span /><span /></div><h2>Our little memories</h2><p>Foto dan kenangan akan terbuka setelah kamu mengunjungi hotspot-nya.</p></SceneWindow>}
    {openWindow === 'gifts' && <SceneWindow title="Gift Box" icon={Gift} onClose={() => setOpenWindow(null)} className="utility-window"><div className="gift-art">🎁</div><h2>A surprise is waiting</h2><p>Jelajahi rumah sampai ke ruang kado.</p></SceneWindow>}
  </main>
}
