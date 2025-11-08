// toggleStore.ts
import { useQuery, useQueryClient } from "@tanstack/react-query";

/**
 * Hook for a global boolean toggle stored under ['toggle', key].
 * @param key   A unique string to identify this toggle.
 * @param initial  Initial value (only used on first mount).
 */
export function useToggle(key: string, initial = false) {
  const queryClient = useQueryClient();
  const queryKey = ["toggle", key] as const;

  // Read the current value (or initialize it)
  const { data: value = initial } = useQuery<boolean>({
    queryKey,
    // On first mount, this will set initialData → initial
    initialData: initial,
    // We never want this to refetch
    staleTime: Infinity,
    // No fetch function needed, since data is local
    queryFn: () => initial,
  });

  // Flip it
  const toggle = () => {
    queryClient.setQueryData<boolean>(queryKey, (old) => !old!);
  };

  return [value, toggle] as const;
}
