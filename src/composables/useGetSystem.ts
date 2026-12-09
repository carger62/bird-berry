import { fetchSystem } from '@/api/system.api'
import { useQuery } from '@pinia/colada'

export const useGetSystem = () =>
  useQuery({
    key: () => ['system'],
    query: () => fetchSystem(),
  })
