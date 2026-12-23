import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getHistory, clearHistory, removeHistoryItem, type HistoryItem } from '../lib/history'
import { Trash2, Download, ImageOff } from 'lucide-react'
import { downloadDataUrl } from '../lib/imageProcess'

export default function HistoryPage() {
  const [items, setItems] = useState<HistoryItem[]>([])

  const refresh = () => setItems(getHistory())
  useEffect(() => {
    refresh()
  }, [])

  const handleClear = () => {
    if (!confirm('Hapus semua riwayat?')) return
    clearHistory()
    refresh()
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Riwayat</h1>
          <p className="mt-1 text-sm text-gray-500">Hasil generate di perangkat ini (maks. 40).</p>
        </div>
        {items.length > 0 && (
          <button onClick={handleClear} className="btn-secondary text-xs text-red-600">
            <Trash2 className="h-3.5 w-3.5" />
            Hapus semua
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-200 bg-white py-16 text-center">
          <ImageOff className="mx-auto mb-3 h-10 w-10 text-gray-300" />
          <p className="text-gray-500">Belum ada riwayat.</p>
          <Link to="/" className="btn-primary mt-4 inline-flex">
            Mulai generate
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item.id} className="card overflow-hidden !p-0">
              {item.previewUrl ? (
                <img src={item.previewUrl} alt={item.featureTitle} className="h-40 w-full object-cover" />
              ) : (
                <div className="flex h-40 items-center justify-center bg-gray-100 text-gray-400">
                  <ImageOff className="h-8 w-8" />
                </div>
              )}
              <div className="p-4">
                <h3 className="font-semibold text-gray-900">{item.featureTitle}</h3>
                <p className="mt-0.5 text-xs text-gray-400">
                  {new Date(item.createdAt).toLocaleString('id-ID')}
                  {item.style ? ` · ${item.style}` : ''}
                </p>
                <div className="mt-3 flex gap-2">
                  {item.previewUrl && (
                    <button
                      onClick={() =>
                        downloadDataUrl(item.previewUrl!, `bengkelfoto-${item.featureSlug}.jpg`)
                      }
                      className="btn-secondary !px-3 !py-1.5 text-xs"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Unduh
                    </button>
                  )}
                  <button
                    onClick={() => {
                      removeHistoryItem(item.id)
                      refresh()
                    }}
                    className="btn-secondary !px-3 !py-1.5 text-xs text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
