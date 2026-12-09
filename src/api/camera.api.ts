import type { Camera } from '@/shared/api.interfaces'

export const fetchCamera = async (): Promise<Camera> => {
  const res = await fetch('/api/camera')
  if (!res.ok) {
    throw new Error(`Failed to fetch camera data`)
  }
  return res.json() as Promise<Camera>
}
