import { useQuery } from '@tanstack/react-query';
import { listFolios } from '../api/folios.api';

export function useFoliosViewModel() {
  const query = useQuery({
    queryKey: ['folios'],
    queryFn: listFolios,
  });

  const folios = query.data?.data ?? [];

  return {
    folios,
    isLoading: query.isLoading,
    isEmpty: !query.isLoading && folios.length === 0,
  };
}
