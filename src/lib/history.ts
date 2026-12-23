import { STORAGE_KEYS } from '../config'

export interface HistoryItem {
  id: string
  featureSlug: string
  featureTitle: string
  createdAt: number
  previewUrl?: string
  style?: string
  ratio?: string
}

const MAX_ITEMS = 40

export function getHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.history)
    if (!raw) return []
    return JSON.parse(raw) as HistoryItem[]
  } catch {
    return []
  }
}

export function addHistory(item: Omit<HistoryItem, 'id' | 'createdAt'>): HistoryItem {
  const full: HistoryItem = {
    ...item,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: Date.now(),
  }
  // Jangan simpan data URL terlalu besar — compress via canvas if needed handled by caller
  const list = [full, ...getHistory()].slice(0, MAX_ITEMS)
  try {
    localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(list))
  } catch {
    // Quota penuh: buang yang lama
    const smaller = list.slice(0, 10)
    localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(smaller))
  }
  return full
}

export function clearHistory(): void {
  localStorage.removeItem(STORAGE_KEYS.history)
}

export function removeHistoryItem(id: string): void {
  localStorage.setItem(
    STORAGE_KEYS.history,
    JSON.stringify(getHistory().filter((i) => i.id !== id))
  )
}
