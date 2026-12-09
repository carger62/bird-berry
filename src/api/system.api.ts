import type { System } from '@/shared/api.interfaces'

export const fetchSystem = async (): Promise<System> => {
  const res = await fetch('/api/system')
  if (!res.ok) {
    throw new Error(`Failed to fetch system`)
  }
  return res.json() as Promise<System>
}
