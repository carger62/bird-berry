import type { Sensor } from '@/shared/api.interfaces'

export const fetchSensors = async (): Promise<Sensor[]> => {
  const res = await fetch('/api/sensors')
  if (!res.ok) {
    throw new Error(`Failed to fetch sensors data`)
  }
  return res.json() as Promise<Sensor[]>
}
