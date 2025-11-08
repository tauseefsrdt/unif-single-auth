// import { useQuery, useQueryClient } from "@tanstack/react-query";
// import { initialUIState, uiQueryKey, UIState } from "../../../types/ui-states";

// const useUIStore = () => {
//   const queryClient = useQueryClient();

//   // here initilaizing the data what we expect kind of return
//   const { data = initialUIState } = useQuery<UIState>({
//     queryKey: uiQueryKey,
//     queryFn: async () => initialUIState,
//   });

//   //  old function to manage single query at a time
//   // const setVisibility = (key: keyof UIState, value: boolean) => {
//   //   queryClinet.setQueryData<UIState>(uiQueryKey, {
//   //     ...data,
//   //     [key]: value,
//   //   });
//   // };

//   const setVisibility = (newState: Partial<UIState>) => {
//     queryClient.setQueryData(uiQueryKey, (old: any = initialUIState) => ({
//       ...old,
//       ...newState,
//     }));
//   };

//   const toggleVisibility = (key: keyof UIState) => {
//     setVisibility({ [key]: !data[key] });
//   };

//   return {
//     ...data,
//     setVisibility,
//     toggleVisibility,
//   };
// };

// export default useUIStore;

import { initialUIState, uiQueryKey, UIState } from "@/types/ui-states";
import { useQuery, useQueryClient } from "@tanstack/react-query";

const useUIStore = () => {
  const queryClient = useQueryClient();

  const { data = initialUIState } = useQuery<UIState>({
    queryKey: uiQueryKey,
    queryFn: async () => initialUIState, // setting data here for further by behaviour
  });

  const setVisibility = (newState: Partial<UIState>) => {
    queryClient.setQueryData(uiQueryKey, (old: any = initialUIState) => ({
      ...old,
      ...newState,
    }));
  };

  const toggleVisibility = (key: keyof UIState) => {
    setVisibility({ [key]: !data[key] });
  };

  /** Deep merge for nested objects */
  const setVisibilityForNested = (newState: Partial<UIState>) => {
    queryClient.setQueryData(uiQueryKey, (old: UIState = initialUIState) => {
      const updatedState: UIState | any = { ...old };

      for (const key in newState) {
        const typedKey = key as keyof UIState;

        const oldValue: any = old[typedKey];
        const newValue: any = newState[typedKey];

        if (typeof newValue === "object" && newValue !== null && !Array.isArray(newValue) && typeof oldValue === "object" && oldValue !== null) {
          // Deep merge nested objects
          updatedState[typedKey] = {
            ...oldValue,
            ...newValue,
          };
        } else {
          // Replace primitives or arrays
          updatedState[typedKey] = newValue as UIState[typeof typedKey];
        }
      }

      return updatedState;
    });
  };

  return {
    ...data,
    setVisibility,
    toggleVisibility,
    setVisibilityForNested,
  };
};

export default useUIStore;
