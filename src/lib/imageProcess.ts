/** Pemrosesan gambar di browser (tanpa API eksternal). */

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

/** Perkecil data URL untuk disimpan di history (hemat localStorage) */
export async function compressForHistory(dataUrl: string, maxSide = 480): Promise<string> {
  const img = await loadImage(dataUrl)
  const scale = Math.min(1, maxSide / Math.max(img.width, img.height))
  const w = Math.round(img.width * scale)
  const h = Math.round(img.height * scale)
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  ctx.drawImage(img, 0, 0, w, h)
  return c.toDataURL('image/jpeg', 0.72)
}

export async function processImage(
  dataUrl: string,
  options: { style?: string; ratio?: string; featureSlug?: string; prompt?: string }
): Promise<string> {
  const img = await loadImage(dataUrl)
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')!
  canvas.width = img.width
  canvas.height = img.height
  ctx.drawImage(img, 0, 0)

  const style = (options.style || '').toLowerCase()
  const slug = options.featureSlug || ''

  const applyBrightnessContrast = (b = 1, c = 1) => {
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const d = imageData.data
    const intercept = 128 * (1 - c)
    for (let i = 0; i < d.length; i += 4) {
      d[i] = Math.min(255, Math.max(0, d[i] * b * c + intercept))
      d[i + 1] = Math.min(255, Math.max(0, d[i + 1] * b * c + intercept))
      d[i + 2] = Math.min(255, Math.max(0, d[i + 2] * b * c + intercept))
    }
    ctx.putImageData(imageData, 0, 0)
  }

  if (slug === 'hapus-background') {
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const d = imageData.data
    // Sample corner pixels as rough background color
    const corners = [0, (canvas.width - 1) * 4, (canvas.height - 1) * canvas.width * 4]
    let br = 0, bg = 0, bb = 0
    corners.forEach((idx) => {
      br += d[idx]
      bg += d[idx + 1]
      bb += d[idx + 2]
    })
    br /= corners.length
    bg /= corners.length
    bb /= corners.length
    const threshold = 42
    for (let i = 0; i < d.length; i += 4) {
      const dr = Math.abs(d[i] - br)
      const dg = Math.abs(d[i + 1] - bg)
      const db = Math.abs(d[i + 2] - bb)
      if (dr + dg + db < threshold * 3) {
        if (style.includes('transparan')) {
          d[i + 3] = 0
        } else if (style.includes('putih')) {
          d[i] = 255
          d[i + 1] = 255
          d[i + 2] = 255
        } else if (style.includes('abu')) {
          d[i] = 230
          d[i + 1] = 230
          d[i + 2] = 230
        } else {
          d[i] = 255
          d[i + 1] = 255
          d[i + 2] = 255
        }
      }
    }
    ctx.putImageData(imageData, 0, 0)
  }

  if (slug === 'upscale') {
    const scale = style.includes('4x') ? 2 : style.includes('cetak') ? 1.75 : 1.5
    const c2 = document.createElement('canvas')
    c2.width = Math.round(canvas.width * scale)
    c2.height = Math.round(canvas.height * scale)
    const ctx2 = c2.getContext('2d')!
    ctx2.imageSmoothingEnabled = true
    ctx2.imageSmoothingQuality = 'high'
    ctx2.drawImage(canvas, 0, 0, c2.width, c2.height)
    return c2.toDataURL('image/png')
  }

  if (slug === 'pas-foto') {
    applyBrightnessContrast(1.05, 1.08)
    const border = Math.max(6, Math.round(canvas.width * 0.015))
    if (style.includes('merah')) {
      ctx.strokeStyle = '#b91c1c'
      ctx.lineWidth = border
      ctx.strokeRect(border / 2, border / 2, canvas.width - border, canvas.height - border)
    } else if (style.includes('biru')) {
      ctx.strokeStyle = '#1e3a8a'
      ctx.lineWidth = border
      ctx.strokeRect(border / 2, border / 2, canvas.width - border, canvas.height - border)
    }
  }

  if (slug === 'foto-produk' || slug === 'fashion-hijab') {
    applyBrightnessContrast(1.1, 1.06)
  }

  if (slug === 'prewedding' || slug === 'foto-keluarga') {
    applyBrightnessContrast(1.06, 1.05)
    // soft warm tint
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const d = imageData.data
    for (let i = 0; i < d.length; i += 4) {
      d[i] = Math.min(255, d[i] + 6)
      d[i + 1] = Math.min(255, d[i + 1] + 3)
    }
    ctx.putImageData(imageData, 0, 0)
  }

  if (['logo', 'poster-undangan', 'banner-carousel', 'thumbnail-youtube'].includes(slug)) {
    applyBrightnessContrast(1.08, 1.1)
    if (options.prompt) {
      ctx.fillStyle = 'rgba(0,0,0,0.45)'
      ctx.fillRect(0, canvas.height - 64, canvas.width, 64)
      ctx.fillStyle = '#fff'
      ctx.font = `bold ${Math.max(14, Math.round(canvas.width / 28))}px Inter, sans-serif`
      ctx.textAlign = 'center'
      ctx.fillText(options.prompt.slice(0, 48), canvas.width / 2, canvas.height - 28)
    }
  }

  if (slug === 'face-swap') {
    applyBrightnessContrast(1.04, 1.05)
  }

  if (slug === 'text-to-video' || slug === 'image-to-video') {
    applyBrightnessContrast(1.05, 1.05)
    ctx.fillStyle = 'rgba(249,115,22,0.9)'
    ctx.fillRect(16, 16, 120, 28)
    ctx.fillStyle = '#fff'
    ctx.font = 'bold 14px Inter, sans-serif'
    ctx.textAlign = 'left'
    ctx.fillText('VIDEO PREVIEW', 24, 35)
  }

  return canvas.toDataURL('image/png')
}

export function downloadDataUrl(dataUrl: string, filename: string) {
  const a = document.createElement('a')
  a.href = dataUrl
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
}

/** Buat canvas placeholder untuk fitur text-only */
export function makePlaceholder(title: string, subtitle: string): string {
  const c = document.createElement('canvas')
  c.width = 800
  c.height = 800
  const ctx = c.getContext('2d')!
  const grd = ctx.createLinearGradient(0, 0, 800, 800)
  grd.addColorStop(0, '#f97316')
  grd.addColorStop(1, '#c2410c')
  ctx.fillStyle = grd
  ctx.fillRect(0, 0, 800, 800)
  ctx.fillStyle = '#fff'
  ctx.textAlign = 'center'
  ctx.font = 'bold 36px Inter, sans-serif'
  ctx.fillText(title.slice(0, 28), 400, 380)
  ctx.font = '20px Inter, sans-serif'
  ctx.fillText(subtitle.slice(0, 40) || 'BengkelFoto', 400, 430)
  return c.toDataURL('image/png')
}
