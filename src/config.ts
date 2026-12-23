/** BengkelFoto — konfigurasi pribadi. Ganti kode akses di sini. */
export const APP_NAME = 'BengkelFoto'
export const APP_VERSION = '1.0.0'

/** Kode akses valid (huruf besar/kecil diabaikan). Ganti sebelum dipakai. */
export const ACCESS_CODES = ['BENGKEL2024', 'FOTO123']

/** Lama sesi login (hari) */
export const SESSION_DAYS = 30

export const STORAGE_KEYS = {
  session: 'bf_session_v1',
  history: 'bf_history_v1',
} as const
