export interface Feature {
  id: string
  slug: string
  title: string
  description: string
  category: 'studio' | 'edit' | 'produk' | 'desain' | 'video' | 'konten'
  icon: string
  badge?: string
  popular?: boolean
}

export const features: Feature[] = [
  {
    id: '1',
    slug: 'pas-foto',
    title: 'Pas Foto & Headshot',
    description: 'Ubah selfie jadi pas foto formal, wisuda, atau headshot CV berkualitas studio.',
    category: 'studio',
    icon: 'Camera',
    popular: true,
  },
  {
    id: '2',
    slug: 'prewedding',
    title: 'Prewedding AI',
    description: 'Upload 2 foto → pilih gaya prewedding internasional. Hasil natural.',
    category: 'studio',
    icon: 'Heart',
  },
  {
    id: '3',
    slug: 'foto-keluarga',
    title: 'Foto Keluarga',
    description: 'Gabungkan foto individu jadi satu foto keluarga natural (sampai 6 orang).',
    category: 'studio',
    icon: 'Users',
  },
  {
    id: '4',
    slug: 'hapus-background',
    title: 'Hapus Background',
    description: 'Hapus background otomatis, batch sampai 10 foto sekaligus.',
    category: 'edit',
    icon: 'Eraser',
    popular: true,
  },
  {
    id: '5',
    slug: 'upscale',
    title: 'HD Upscale',
    description: 'Perbesar resolusi foto tanpa pecah, cocok untuk cetak.',
    category: 'edit',
    icon: 'Maximize',
  },
  {
    id: '6',
    slug: 'face-swap',
    title: 'Face Swap',
    description: 'Tukar wajah dengan mudah, hasil realistis.',
    category: 'edit',
    icon: 'Smile',
  },
  {
    id: '7',
    slug: 'foto-produk',
    title: 'Foto Produk Marketplace',
    description: 'Ubah foto produk asal jepret jadi foto komersial siap Shopee/Tokopedia.',
    category: 'produk',
    icon: 'ShoppingBag',
    popular: true,
  },
  {
    id: '8',
    slug: 'fashion-hijab',
    title: 'Fashion & Hijab',
    description: 'Photoshoot fashion dan hijab dengan model AI atau produk kamu.',
    category: 'produk',
    icon: 'Shirt',
  },
  {
    id: '9',
    slug: 'logo',
    title: 'Generate Logo',
    description: 'Tulis deskripsi dalam Bahasa Indonesia, AI bikin logo profesional.',
    category: 'desain',
    icon: 'Sparkles',
  },
  {
    id: '10',
    slug: 'poster-undangan',
    title: 'Poster & Undangan',
    description: 'Buat poster event, undangan nikah, flyer dalam hitungan detik.',
    category: 'desain',
    icon: 'FileImage',
  },
  {
    id: '11',
    slug: 'banner-carousel',
    title: 'Banner & Carousel IG',
    description: 'Konten siap posting Instagram, Facebook, dan marketplace.',
    category: 'konten',
    icon: 'Layout',
  },
  {
    id: '12',
    slug: 'thumbnail-youtube',
    title: 'Thumbnail YouTube',
    description: 'Thumbnail eye-catching untuk YouTube dan TikTok.',
    category: 'konten',
    icon: 'Youtube',
  },
  {
    id: '13',
    slug: 'text-to-video',
    title: 'Text to Video',
    description: 'Tulis prompt → dapat video pendek siap Reels/TikTok.',
    category: 'video',
    icon: 'Clapperboard',
    badge: 'Baru',
  },
  {
    id: '14',
    slug: 'image-to-video',
    title: 'Image to Video',
    description: 'Ubah foto jadi video bergerak tanpa skill editing.',
    category: 'video',
    icon: 'Film',
    badge: 'Baru',
  },
]

export const categories = [
  { id: 'all', label: 'Semua' },
  { id: 'studio', label: 'Studio' },
  { id: 'edit', label: 'Edit Foto' },
  { id: 'produk', label: 'Produk' },
  { id: 'desain', label: 'Desain' },
  { id: 'konten', label: 'Konten' },
  { id: 'video', label: 'Video AI' },
] as const
