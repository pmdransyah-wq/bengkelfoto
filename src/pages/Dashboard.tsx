import { useState } from 'react'
import { features, categories } from '../data/features'
import FeatureCard from '../components/FeatureCard'
import { Search } from 'lucide-react'
import { APP_NAME } from '../config'

export default function Dashboard() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = features.filter((f) => {
    const matchCategory = activeCategory === 'all' || f.category === activeCategory
    const q = search.toLowerCase()
    const matchSearch =
      f.title.toLowerCase().includes(q) || f.description.toLowerCase().includes(q)
    return matchCategory && matchSearch
  })

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Halo! Mau bikin apa hari ini?
        </h1>
        <p className="mt-1 text-gray-500">Pilih fitur di bawah. Proses berjalan di perangkatmu.</p>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Cari fitur... (pas foto, hapus background, produk...)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
        />
      </div>

      <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition ${
              activeCategory === cat.id
                ? 'bg-brand-500 text-white shadow-sm'
                : 'border border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-200 bg-white py-16 text-center text-gray-400">
          Tidak ada fitur yang cocok.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      )}

      <div className="mt-10 rounded-2xl border border-brand-100 bg-brand-50 p-5 text-sm text-brand-800">
        <strong>{APP_NAME}:</strong> Edit dasar (cerahkan, upscale visual, hapus BG estimasi,
        pas foto) berjalan offline di browser. Hasil tersimpan di Riwayat perangkat ini.
      </div>
    </div>
  )
}
