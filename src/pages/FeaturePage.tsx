import { useParams, Link } from 'react-router-dom'
import { features } from '../data/features'
import { ArrowLeft, Upload, Sparkles, Download, Loader2, X } from 'lucide-react'
import { useState, useRef } from 'react'
import {
  fileToDataUrl,
  processImage,
  downloadDataUrl,
  compressForHistory,
  makePlaceholder,
} from '../lib/imageProcess'
import { addHistory } from '../lib/history'

export default function FeaturePage() {
  const { slug } = useParams<{ slug: string }>()
  const feature = features.find((f) => f.slug === slug)
  const fileRef = useRef<HTMLInputElement>(null)
  const fileRef2 = useRef<HTMLInputElement>(null)

  const [step, setStep] = useState<'upload' | 'processing' | 'result'>('upload')
  const [preview, setPreview] = useState<string | null>(null)
  const [preview2, setPreview2] = useState<string | null>(null)
  const [result, setResult] = useState<string | null>(null)
  const [fileName, setFileName] = useState('')
  const [style, setStyle] = useState('')
  const [ratio, setRatio] = useState('')
  const [prompt, setPrompt] = useState('')
  const [error, setError] = useState('')

  if (!feature) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-500">Fitur tidak ditemukan.</p>
        <Link to="/" className="btn-primary mt-4 inline-flex">
          Kembali ke Beranda
        </Link>
      </div>
    )
  }

  const currentStyle = style || feature.styles[0]
  const currentRatio = ratio || feature.ratios[0]
  const isTextOnly = !!feature.textOnly

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>, which: 1 | 2) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('File harus berupa gambar.')
      return
    }
    if (file.size > 12 * 1024 * 1024) {
      setError('Ukuran maksimal 12MB.')
      return
    }
    setError('')
    const url = await fileToDataUrl(file)
    if (which === 1) {
      setPreview(url)
      setFileName(file.name)
    } else {
      setPreview2(url)
    }
  }

  const handleGenerate = async () => {
    if (!preview && !isTextOnly) {
      setError('Upload foto dulu.')
      return
    }
    if (feature.needsTwoImages && !preview2) {
      setError('Fitur ini butuh 2 foto.')
      return
    }
    if (isTextOnly && !prompt.trim() && !preview) {
      setError('Isi prompt atau upload foto referensi.')
      return
    }
    setError('')
    setStep('processing')

    try {
      await new Promise((r) => setTimeout(r, 600))
      const source =
        preview || makePlaceholder(feature.title, prompt.trim() || currentStyle)
      const out = await processImage(source, {
        style: currentStyle,
        ratio: currentRatio,
        featureSlug: feature.slug,
        prompt: prompt.trim(),
      })
      setResult(out)
      setStep('result')

      const thumb = await compressForHistory(out)
      addHistory({
        featureSlug: feature.slug,
        featureTitle: feature.title,
        previewUrl: thumb,
        style: currentStyle,
        ratio: currentRatio,
      })
    } catch {
      setError('Gagal memproses gambar.')
      setStep('upload')
    }
  }

  const handleReset = () => {
    setStep('upload')
    setPreview(null)
    setPreview2(null)
    setResult(null)
    setFileName('')
    setPrompt('')
    setError('')
    if (fileRef.current) fileRef.current.value = ''
    if (fileRef2.current) fileRef2.current.value = ''
  }

  const canGenerate = isTextOnly ? !!(preview || prompt.trim()) : !!preview

  return (
    <div>
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-brand-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali
      </Link>

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">{feature.title}</h1>
        <p className="mt-1 text-gray-500">{feature.description}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 className="mb-4 font-semibold text-gray-900">
            {isTextOnly ? '1. Referensi / Preview' : '1. Upload Foto'}
          </h2>

          {step === 'upload' && (
            <>
              <div
                onClick={() => fileRef.current?.click()}
                className="relative flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 py-10 transition hover:border-brand-300 hover:bg-brand-50/50"
              >
                {preview ? (
                  <>
                    <img src={preview} alt="Preview" className="max-h-48 rounded-lg object-contain" />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setPreview(null)
                        setFileName('')
                        if (fileRef.current) fileRef.current.value = ''
                      }}
                      className="absolute right-2 top-2 rounded-full bg-white p-1 shadow"
                    >
                      <X className="h-4 w-4 text-gray-500" />
                    </button>
                  </>
                ) : (
                  <>
                    <Upload className="mb-3 h-10 w-10 text-gray-300" />
                    <p className="text-sm font-medium text-gray-600">
                      {isTextOnly ? 'Opsional: foto referensi' : 'Klik untuk pilih foto'}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">JPG, PNG, WEBP · max 12MB</p>
                  </>
                )}
              </div>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFile(e, 1)}
              />
              {fileName && <p className="mt-2 truncate text-xs text-gray-500">{fileName}</p>}

              {feature.needsTwoImages && (
                <div className="mt-4">
                  <p className="mb-2 text-sm font-medium text-gray-700">Foto kedua</p>
                  <div
                    onClick={() => fileRef2.current?.click()}
                    className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 py-8 transition hover:border-brand-300"
                  >
                    {preview2 ? (
                      <img src={preview2} alt="Preview 2" className="max-h-32 rounded-lg object-contain" />
                    ) : (
                      <>
                        <Upload className="mb-2 h-8 w-8 text-gray-300" />
                        <p className="text-xs text-gray-500">Upload foto kedua</p>
                      </>
                    )}
                  </div>
                  <input
                    ref={fileRef2}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFile(e, 2)}
                  />
                </div>
              )}
            </>
          )}

          {step === 'processing' && (
            <div className="flex flex-col items-center justify-center py-16">
              <Loader2 className="mb-4 h-10 w-10 animate-spin text-brand-500" />
              <p className="font-medium text-gray-700">Memproses...</p>
              <p className="mt-1 text-sm text-gray-400">Tunggu sebentar</p>
            </div>
          )}

          {step === 'result' && result && (
            <div className="space-y-3">
              <p className="text-sm font-medium text-emerald-600">✓ Selesai!</p>
              <img src={result} alt="Hasil" className="w-full rounded-xl object-contain" />
            </div>
          )}
        </div>

        <div className="card flex flex-col">
          <h2 className="mb-4 font-semibold text-gray-900">2. Pengaturan</h2>

          <div className="flex-1 space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">Gaya / Style</label>
              <select
                value={currentStyle}
                onChange={(e) => setStyle(e.target.value)}
                disabled={step !== 'upload'}
                className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 disabled:opacity-60"
              >
                {feature.styles.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">Rasio Aspek</label>
              <div className="flex flex-wrap gap-2">
                {feature.ratios.map((r) => (
                  <button
                    key={r}
                    type="button"
                    disabled={step !== 'upload'}
                    onClick={() => setRatio(r)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                      currentRatio === r
                        ? 'border-brand-500 bg-brand-50 text-brand-700'
                        : 'border-gray-200 text-gray-600 hover:border-brand-300 hover:bg-brand-50'
                    } disabled:opacity-60`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {(feature.promptPlaceholder || isTextOnly) && (
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Prompt {isTextOnly ? '' : '(opsional)'}
                </label>
                <textarea
                  rows={3}
                  disabled={step !== 'upload'}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder={feature.promptPlaceholder || 'Tulis deskripsi...'}
                  className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 disabled:opacity-60"
                />
              </div>
            )}

            {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}
          </div>

          <div className="mt-6 flex flex-col gap-2">
            {step === 'upload' && (
              <button
                onClick={handleGenerate}
                disabled={!canGenerate}
                className="btn-primary w-full"
              >
                <Sparkles className="h-4 w-4" />
                Generate
              </button>
            )}
            {step === 'result' && result && (
              <>
                <button
                  onClick={() =>
                    downloadDataUrl(result, `bengkelfoto-${feature.slug}-${Date.now()}.png`)
                  }
                  className="btn-primary w-full"
                >
                  <Download className="h-4 w-4" />
                  Download Hasil
                </button>
                <button onClick={handleReset} className="btn-secondary w-full">
                  Buat Lagi
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
