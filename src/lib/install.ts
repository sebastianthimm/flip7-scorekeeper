import { useSyncExternalStore } from 'react'

/** Chrome/Edge/Samsung Internet event, not part of the standard DOM types */
interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

let deferred: BeforeInstallPromptEvent | null = null
let installed = false
const listeners = new Set<() => void>()
const notify = () => listeners.forEach((l) => l())

/** Must be called early – the event often fires right after loading */
export function initInstallPrompt() {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault() // use our own button instead of the browser's mini banner
    deferred = e as BeforeInstallPromptEvent
    notify()
  })
  window.addEventListener('appinstalled', () => {
    deferred = null
    installed = true
    notify()
  })
}

export const isStandalone = () =>
  window.matchMedia('(display-mode: standalone)').matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true

export type Platform = 'ios' | 'android' | 'desktop'

export function detectPlatform(): Platform {
  const ua = navigator.userAgent
  // iPadOS reports itself as a Mac but has touch
  if (/iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'ios'
  if (/android/i.test(ua)) return 'android'
  return 'desktop'
}

/** Opens the native install dialog (Android/Chrome/Edge only). false = not available */
export async function promptInstall(): Promise<boolean> {
  if (!deferred) return false
  const event = deferred
  deferred = null
  notify()
  await event.prompt()
  await event.userChoice
  return true
}

interface InstallState {
  /** App is already running installed (from the home screen) */
  standalone: boolean
  /** Native dialog available */
  canPrompt: boolean
}

let snapshot: InstallState | null = null
function getSnapshot(): InstallState {
  const next = { standalone: installed || isStandalone(), canPrompt: deferred !== null }
  if (!snapshot || snapshot.standalone !== next.standalone || snapshot.canPrompt !== next.canPrompt) snapshot = next
  return snapshot
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

export const useInstallState = () => useSyncExternalStore(subscribe, getSnapshot)
