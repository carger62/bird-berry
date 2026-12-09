import { fetchCamera } from '@/api/camera.api'
import { useQuery } from '@pinia/colada'

export const useGetCamera = () =>
  useQuery({
    key: () => ['camera'],
    query: () => fetchCamera(),
  })
