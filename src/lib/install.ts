import { useSyncExternalStore } from 'react'

/** Chrome/Edge/Samsung-Internet-Ereignis, nicht in den Standard-DOM-Typen enthalten */
interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

let deferred: BeforeInstallPromptEvent | null = null
let installed = false
const listeners = new Set<() => void>()
const notify = () => listeners.forEach((l) => l())

/** Muss früh aufgerufen werden – das Ereignis kommt oft direkt nach dem Laden */
export function initInstallPrompt() {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault() // eigenen Button statt Browser-Mini-Banner verwenden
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
  // iPadOS meldet sich als Mac, hat aber Touch
  if (/iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'ios'
  if (/android/i.test(ua)) return 'android'
  return 'desktop'
}

/** Öffnet den nativen Installationsdialog (nur Android/Chrome/Edge). false = nicht verfügbar */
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
  /** App läuft bereits installiert (vom Startbildschirm) */
  standalone: boolean
  /** Nativer Dialog verfügbar */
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
