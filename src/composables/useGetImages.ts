import { fetchImages } from '@/api/images.api'
import { useQuery } from '@pinia/colada'

export const useGetImages = () =>
  useQuery({
    key: () => ['images'],
    query: () => fetchImages(),
  })
