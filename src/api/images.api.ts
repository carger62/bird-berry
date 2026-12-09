import type { CapturedImage } from '@/shared/api.interfaces'

export const fetchImages = async (): Promise<CapturedImage[]> => {
  const res = await fetch('/api/images')
  if (!res.ok) {
    throw new Error(`Failed to fetch captured images`)
  }
  return res.json() as Promise<CapturedImage[]>
}
