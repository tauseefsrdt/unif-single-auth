import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Test } from "../../types/posts";
import { testApiClinet } from "../../services";

const RESOURCE = "api/persons";

// fetch
export const useTests = () => {
  return useQuery<Test[]>({
    queryKey: ["tests"], // ++
    queryFn: async () => testApiClinet.fetchData(RESOURCE), // ++
    
  });
};

// ByID
export const useTest = (id: number | string | null) => {
  return useQuery<Test>({
    queryKey: ["test", id],
    queryFn: async () => testApiClinet.fetchDataById<Test>(RESOURCE, id),
  });
};

// Create
export const useCreateTest = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (newTest: Omit<Test, "id">) => testApiClinet.createData<Test, Omit<Test, "id">>(RESOURCE, newTest),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tests"] }); // re-fetching
      console.log("Test Created Successfully");
    },
    onError: (e) => {
      console.error("Test creation failed", e);
    },
  });
};

// Update
export const useUpdateTest = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...payload }: Test) => testApiClinet.updateData<Test, Partial<Test>>(RESOURCE, id, payload),
    onSuccess: (_, variables) => {
      qc.invalidateQueries({ queryKey: ["tests"] });
      qc.invalidateQueries({ queryKey: ["test", variables.id] });
    },
  });
};
