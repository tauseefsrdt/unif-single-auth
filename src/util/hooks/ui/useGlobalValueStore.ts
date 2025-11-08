import { useQuery, useQueryClient } from "@tanstack/react-query";
import { globalQueryKey, GlobalStuffState, initialGlobalStuff } from "../../../types/ui-states";

const useGlobalValueStore = () => {
  const queryClinet = useQueryClient();

  const { data = initialGlobalStuff } = useQuery({
    queryKey: globalQueryKey,
    queryFn: async () => initialGlobalStuff,
  });
  // old function to handle single key at once
  // const setGlobalValues = <T extends keyof GlobalStuffState>(key: T, value: GlobalStuffState[T]) => {
  //   queryClinet.setQueryData(globalQueryKey, {
  //     ...data,
  //     [key]: value,
  //   });
  // };

  // new function ton handle multiple bvalues with uniq key

  const setGlobalValues = (newState: Partial<GlobalStuffState>) => {
    queryClinet.setQueryData(globalQueryKey, (old: any = initialGlobalStuff) => ({
      ...old,
      ...newState,
    }));
  };

  // calling

  // setGlobalValues({
  //   selectedId: 2,
  //   exampleId: null,
  // });

  return { ...data, setGlobalValues };
};
export default useGlobalValueStore;
