import { useEffect, useRef, useState } from 'react'
import { Camera, Check, Download, ImagePlus, RotateCcw, Video, VideoOff, X } from 'lucide-react'
import { MEMORIES } from '../data/memories.js'

const STEPS = ['Pilih model', 'Bergaya & lokasi', 'Jepretan', 'Seleksi & unduh']
const FRAMES = { retro: '#f5e7c6', polaroid: '#fffaf1', arcade: '#26364a' }
const MAX_PHOTOS = 3

function createPhoto(id, imageUrl, source, alt = 'Foto PhotoBooth') { return { id, imageUrl, source, alt } }

function drawImageCover(context, image, x, y, width, height) {
  const sourceRatio = image.naturalWidth / image.naturalHeight
  const targetRatio = width / height
  let sourceX = 0
  let sourceY = 0
  let sourceWidth = image.naturalWidth
  let sourceHeight = image.naturalHeight

  if (sourceRatio > targetRatio) {
    sourceWidth = image.naturalHeight * targetRatio
    sourceX = (image.naturalWidth - sourceWidth) / 2
  } else {
    sourceHeight = image.naturalWidth / targetRatio
    sourceY = (image.naturalHeight - sourceHeight) / 2
  }

  context.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, x, y, width, height)
}

function drawDioramaFrameLegacy(context, frame, width, height, photos) {
  const background = FRAMES[frame]
  context.fillStyle = background; context.fillRect(0, 0, width, height)
  context.strokeStyle = frame === 'arcade' ? '#d9778a' : '#8a5b45'; context.lineWidth = 16; context.strokeRect(12, 12, width - 24, height - 24)
  context.strokeStyle = frame === 'retro' ? '#e1b84c' : frame === 'arcade' ? '#7aa6b0' : '#c8a27d'; context.lineWidth = 5; context.strokeRect(29, 29, width - 58, height - 58)
  context.fillStyle = frame === 'arcade' ? '#f4d36e' : '#5b3d3b'; context.textAlign = 'center'; context.font = 'bold 24px monospace'; context.fillText("AMANDA'S BIRTHDAY GIFT", width / 2, 66)
  context.font = '20px monospace'; context.fillText('✦  ·  ✧  ·  ⋆  ·  ✧  ·  ✦', width / 2, 96)
  let loaded = 0
  return new Promise((resolve) => {
    photos.forEach((photo, index) => {
      const image = new Image(); image.crossOrigin = 'anonymous'
      image.onload = () => { const y = 122 + index * 246; context.drawImage(image, 62, y, width - 124, 218); loaded += 1; if (loaded === photos.length) { context.fillStyle = frame === 'arcade' ? '#f4d36e' : '#6a4741'; context.font = 'bold 18px monospace'; context.fillText('25 DECEMBER 2026  ·  WITH LOVE', width / 2, height - 45); resolve() } }
      image.onerror = () => { loaded += 1; if (loaded === photos.length) resolve() }; image.src = photo.imageUrl
    })
  })
}

void drawDioramaFrameLegacy

function drawDioramaFrame(context, frame, width, height, photos) {
  const background = FRAMES[frame]
  const photoX = 62
  const photoWidth = width - photoX * 2
  const photoHeight = 335
  const photoGap = 25

  context.fillStyle = background
  context.fillRect(0, 0, width, height)
  context.strokeStyle = frame === 'arcade' ? '#d9778a' : '#8a5b45'
  context.lineWidth = 16
  context.strokeRect(12, 12, width - 24, height - 24)
  context.strokeStyle = frame === 'retro' ? '#e1b84c' : frame === 'arcade' ? '#7aa6b0' : '#c8a27d'
  context.lineWidth = 5
  context.strokeRect(29, 29, width - 58, height - 58)
  context.fillStyle = frame === 'arcade' ? '#f4d36e' : '#5b3d3b'
  context.textAlign = 'center'
  context.font = 'bold 24px monospace'
  context.fillText("AMANDA'S BIRTHDAY GIFT", width / 2, 66)
  context.font = '20px monospace'
  context.fillText('MEMORIES', width / 2, 96)

  let loaded = 0
  return new Promise((resolve) => {
    photos.forEach((photo, index) => {
      const image = new Image()
      image.crossOrigin = 'anonymous'
      image.onload = () => {
        const y = 122 + index * (photoHeight + photoGap)
        drawImageCover(context, image, photoX, y, photoWidth, photoHeight)
        loaded += 1
        if (loaded === photos.length) {
          context.fillStyle = frame === 'arcade' ? '#f4d36e' : '#6a4741'
          context.font = 'bold 18px monospace'
          context.fillText('25 DECEMBER 2026  ·  WITH LOVE', width / 2, height - 45)
          resolve()
        }
      }
      image.onerror = () => { loaded += 1; if (loaded === photos.length) resolve() }
      image.src = photo.imageUrl
    })
  })
}

export default function PhotoBoothWindow({ onClose }) {
  const videoRef = useRef(null); const streamRef = useRef(null); const fileRef = useRef(null)
  const [step, setStep] = useState(0); const [photos, setPhotos] = useState([]); const [frame, setFrame] = useState('retro'); const [cameraStatus, setCameraStatus] = useState('idle'); const [cameraError, setCameraError] = useState('')

  const stopCamera = () => { streamRef.current?.getTracks().forEach((track) => track.stop()); streamRef.current = null; if (videoRef.current) videoRef.current.srcObject = null; setCameraStatus('idle') }
  useEffect(() => () => { streamRef.current?.getTracks().forEach((track) => track.stop()) }, [])
  const startCamera = async () => {
    if (!navigator.mediaDevices?.getUserMedia) { setCameraStatus('unavailable'); setCameraError('Browser ini tidak mendukung kamera. Gunakan upload atau preset foto.'); return }
    setCameraStatus('requesting'); setCameraError('')
    try { const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false }); streamRef.current = stream; if (videoRef.current) { videoRef.current.srcObject = stream; await videoRef.current.play() } setCameraStatus('active') } catch { setCameraStatus('denied'); setCameraError('Izin kamera ditolak atau kamera sedang digunakan aplikasi lain.') }
  }
  const capture = () => { const video = videoRef.current; if (!video || video.readyState < 2 || photos.length >= MAX_PHOTOS) return; const canvas = document.createElement('canvas'); canvas.width = video.videoWidth || 1280; canvas.height = video.videoHeight || 720; const context = canvas.getContext('2d'); context.translate(canvas.width, 0); context.scale(-1, 1); context.drawImage(video, 0, 0, canvas.width, canvas.height); const photo = createPhoto(`camera-${Date.now()}`, canvas.toDataURL('image/jpeg', .9), 'camera', 'Foto dari kamera laptop'); setPhotos((current) => [...current, photo]); if (photos.length + 1 >= MAX_PHOTOS) stopCamera() }
  const togglePreset = (photo) => setPhotos((current) => current.some((item) => item.id === photo.id) ? current.filter((item) => item.id !== photo.id) : current.length < MAX_PHOTOS ? [...current, createPhoto(photo.id, photo.imageUrl, 'preset', photo.alt)] : current)
  const uploadPhoto = (event) => { const file = event.target.files?.[0]; if (!file || photos.length >= MAX_PHOTOS) return; const url = URL.createObjectURL(file); setPhotos((current) => [...current, createPhoto(`upload-${Date.now()}`, url, 'upload', 'Foto yang diunggah')]); event.target.value = '' }
  const resetSession = () => { stopCamera(); photos.filter((photo) => photo.source === 'upload').forEach((photo) => URL.revokeObjectURL(photo.imageUrl)); setPhotos([]); setStep(0); setFrame('retro'); setCameraError('') }
  const download = async () => { if (photos.length !== MAX_PHOTOS) return; const canvas = document.createElement('canvas'); canvas.width = 720; canvas.height = 1280; await drawDioramaFrame(canvas.getContext('2d'), frame, canvas.width, canvas.height, photos); const link = document.createElement('a'); link.download = 'amanda-birthday-memory-strip.png'; link.href = canvas.toDataURL('image/png'); link.click() }
  const previewPhotos = photos.length ? photos : []
  return <div className="window-backdrop"><section className="photobooth-window retro-window-lg"><header><span>▣ Tiga jepret, satu kenangan.</span><button type="button" onClick={() => { stopCamera(); onClose() }}><X size={15} /></button></header><div className="booth-body"><div className="booth-stepper">{STEPS.map((label, index) => <div className={index <= step ? 'active' : ''} key={label}><b>{index + 1}</b><span>{label}</span></div>)}</div><div className="camera-mode"><div className="camera-view"><video ref={videoRef} muted playsInline className={cameraStatus === 'active' ? 'visible' : ''} /><div className="camera-overlay">{cameraStatus === 'active' ? <><span className="rec-dot" /> LIVE CAMERA</> : <><Camera size={27} /><span>{cameraStatus === 'requesting' ? 'Meminta izin kamera...' : 'Kamera laptop siap digunakan'}</span></>}</div></div><div className="camera-actions">{cameraStatus === 'active' ? <><button type="button" className="primary-button" disabled={photos.length >= MAX_PHOTOS} onClick={capture}><Camera size={15} /> Jepret {photos.length + 1}/{MAX_PHOTOS}</button><button type="button" className="secondary-button" onClick={stopCamera}><VideoOff size={15} /> Matikan</button></> : <button type="button" className="primary-button" onClick={startCamera} disabled={cameraStatus === 'requesting'}><Video size={15} /> {cameraStatus === 'requesting' ? 'Memuat kamera...' : 'Aktifkan kamera'}</button>}</div>{cameraError && <p className="camera-error">{cameraError}</p>}</div><div className="booth-layout"><div><div className={`booth-preview themed-${frame}`}>{previewPhotos.length ? previewPhotos.map((photo) => <img src={photo.imageUrl} alt={photo.alt} key={photo.id} />) : <div className="camera-placeholder"><Camera size={36} /><span>Strip kenangan akan muncul di sini</span></div>}</div><div className="frame-swatches">{Object.entries(FRAMES).map(([name, color]) => <button type="button" key={name} aria-label={`Bingkai ${name}`} className={frame === name ? 'selected' : ''} style={{ background: color }} onClick={() => setFrame(name)} />)}</div></div><div className="booth-picker"><h2>{photos.length === 3 ? 'Tiga momen siap!' : 'Pilih momenmu'}</h2><p>Gunakan kamera, pilih preset, atau unggah foto lokal. {photos.length}/3 terpilih.</p><div className="preset-grid">{MEMORIES.map((photo) => <button type="button" key={photo.id} className={photos.some((item) => item.id === photo.id) ? 'chosen' : ''} onClick={() => togglePreset(photo)}><img src={photo.imageUrl} alt={photo.alt} /><span>{photos.some((item) => item.id === photo.id) ? <Check size={13} /> : '+'}</span></button>)}</div><input ref={fileRef} type="file" accept="image/*" hidden onChange={uploadPhoto} /><div className="booth-actions"><button type="button" className="secondary-button" onClick={() => fileRef.current?.click()} disabled={photos.length >= MAX_PHOTOS}><ImagePlus size={15} /> Upload</button><button type="button" className="primary-button" onClick={() => setStep((current) => Math.min(3, current + 1))}>Lanjutkan</button></div></div></div><div className="booth-footer"><button type="button" onClick={resetSession}><RotateCcw size={14} /> Sesi baru</button><button type="button" disabled={photos.length !== 3} onClick={download}><Download size={14} /> Unduh PNG</button></div></div></section></div>
}
