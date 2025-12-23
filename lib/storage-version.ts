// Storage version management to force refresh when needed
const STORAGE_VERSION = "v2.0"
const VERSION_KEY = "couple-app-version"

export function checkStorageVersion() {
  if (typeof window === "undefined") return

  const currentVersion = localStorage.getItem(VERSION_KEY)

  if (currentVersion !== STORAGE_VERSION) {
    console.log("[v0] Storage version outdated, clearing cache")
    // Clear old data on version change
    const keysToKeep = new Set([VERSION_KEY])
    const keysToRemove: string[] = []

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key && !keysToKeep.has(key)) {
        keysToRemove.push(key)
      }
    }

    keysToRemove.forEach((key) => localStorage.removeItem(key))
    localStorage.setItem(VERSION_KEY, STORAGE_VERSION)
  }
}

export function getStorageItem<T>(key: string, defaultValue: T): T {
  if (typeof window === "undefined") return defaultValue

  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : defaultValue
  } catch (error) {
    console.error(`[v0] Error reading ${key} from localStorage:`, error)
    return defaultValue
  }
}

export function setStorageItem<T>(key: string, value: T): void {
  if (typeof window === "undefined") return

  try {
    localStorage.setItem(key, JSON.stringify(value))
    console.log(`[v0] Saved ${key} to localStorage`)
  } catch (error) {
    console.error(`[v0] Error saving ${key} to localStorage:`, error)
  }
}
