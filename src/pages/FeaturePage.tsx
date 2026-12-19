import { useParams, Link } from 'react-router-dom'
import { features } from '../data/features'
import { ArrowLeft, Upload, Sparkles, Download, Loader2 } from 'lucide-react'
import { useState, useRef } from 'react'

export default function FeaturePage() {
  const { slug } = useParams<{ slug: string }>()
  const feature = features.find((f) => f.slug === slug)
  const fileRef = useRef<HTMLInputElement>(null)

  const [step, setStep] = useState<'upload' | 'processing' | 'result'>('upload')
  const [preview, setPreview] = useState<string | null>(null)
  const [fileName, setFileName] = useState('')

  if (!feature) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">Fitur tidak ditemukan.</p>
        <Link to="/" className="btn-primary mt-4 inline-flex">
          Kembali ke Dashboard
        </Link>
      </div>
    )
  }

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setFileName(file.name)
    const url = URL.createObjectURL(file)
    setPreview(url)
  }

  const handleGenerate = () => {
    if (!preview) return
    setStep('processing')
    // Simulate AI processing
    setTimeout(() => {
      setStep('result')
    }, 2500)
  }

  const handleReset = () => {
    setStep('upload')
    setPreview(null)
    setFileName('')
    if (fileRef.current) fileRef.current.value = ''
  }

  return (
    <div>
      {/* Back */}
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
        {/* Left: Upload / Preview */}
        <div className="card">
          <h2 className="mb-4 font-semibold text-gray-900">1. Upload Foto</h2>

          {step === 'upload' && (
            <>
              <div
                onClick={() => fileRef.current?.click()}
                className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 py-12 transition hover:border-brand-300 hover:bg-brand-50/50"
              >
                {preview ? (
                  <img
                    src={preview}
                    alt="Preview"
                    className="max-h-48 rounded-lg object-contain"
                  />
                ) : (
                  <>
                    <Upload className="mb-3 h-10 w-10 text-gray-300" />
                    <p className="text-sm font-medium text-gray-600">
                      Klik untuk pilih foto
                    </p>
                    <p className="mt-1 text-xs text-gray-400">JPG, PNG, WEBP (max 10MB)</p>
                  </>
                )}
              </div>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFile}
              />
              {fileName && (
                <p className="mt-2 truncate text-xs text-gray-500">{fileName}</p>
              )}
            </>
          )}

          {step === 'processing' && (
            <div className="flex flex-col items-center justify-center py-16">
              <Loader2 className="mb-4 h-10 w-10 animate-spin text-brand-500" />
              <p className="font-medium text-gray-700">AI sedang memproses...</p>
              <p className="mt-1 text-sm text-gray-400">Tunggu beberapa detik</p>
            </div>
          )}

          {step === 'result' && preview && (
            <div className="space-y-3">
              <p className="text-sm font-medium text-emerald-600">✓ Selesai!</p>
              <img
                src={preview}
                alt="Hasil"
                className="w-full rounded-xl object-contain"
              />
              <p className="text-xs text-gray-400">
                (Prototype: hasil masih foto asli. Nanti diganti output AI sungguhan)
              </p>
            </div>
          )}
        </div>

        {/* Right: Options + Action */}
        <div className="card flex flex-col">
          <h2 className="mb-4 font-semibold text-gray-900">2. Pengaturan</h2>

          <div className="flex-1 space-y-4">
            {/* Example options — different per feature in real app */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Gaya / Style
              </label>
              <select className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100">
                <option>Natural / Realistis</option>
                <option>Studio Profesional</option>
                <option>Cinematic</option>
                <option>Minimalis</option>
                <option>Estetik Soft</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Rasio Aspek
              </label>
              <div className="flex flex-wrap gap-2">
                {['1:1', '3:4', '4:3', '9:16', '16:9'].map((ratio) => (
                  <button
                    key={ratio}
                    className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:border-brand-300 hover:bg-brand-50"
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Prompt tambahan (opsional)
              </label>
              <textarea
                rows={3}
                placeholder="Contoh: background putih polos, pencahayaan studio soft..."
                className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2">
            {step === 'upload' && (
              <button
                onClick={handleGenerate}
                disabled={!preview}
                className="btn-primary w-full disabled:cursor-not-allowed"
              >
                <Sparkles className="h-4 w-4" />
                Generate dengan AI
              </button>
            )}
            {step === 'result' && (
              <>
                <button className="btn-primary w-full">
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
