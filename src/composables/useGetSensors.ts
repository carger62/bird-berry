import { fetchSensors } from '@/api/sensors.api'
import { useQuery } from '@pinia/colada'

export const useGetSensors = () =>
  useQuery({
    key: () => ['sensors'],
    query: () => fetchSensors(),
  })
