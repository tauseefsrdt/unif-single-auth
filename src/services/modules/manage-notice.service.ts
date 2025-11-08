import { NoticeData } from "@/types/announcement-notice-type";

import { ApiResponse } from "@/types/global";

import { useMutation, useQuery } from "@tanstack/react-query";
import { message } from "antd";
import { corehrApiClient } from "..";

// --- Resource ---
const NOTICE_RESOURCE = "corehr/noticeCircular";

// export const useFetchPublishedNoticesByNoticeCategoryCode = (categoryCode: "NOTICE" | "POLICY" | "ANNOUNCEMENT" | null) => {
//   return useQuery<ApiResponse<NoticeData[]>>({
//     queryKey: ["published_notices_by_code", categoryCode],
//     queryFn: async () => coreHRApiClient.getRequest<ApiResponse<NoticeData[]>>(`${NOTICE_RESOURCE}/getAllPublishedNoticeForESS/${categoryCode}`),
//     enabled: !!categoryCode,
//   });
// };

export const useFetchPublishedNotices = () => {
  return useQuery<ApiResponse<NoticeData[]>>({
    queryKey: ["published_notices"],
    queryFn: async () => corehrApiClient.getRequest<ApiResponse<NoticeData[]>>(`${NOTICE_RESOURCE}/getAllPublishedNoticeForESS`),
  });
};

/**
 * Filter / search notices
 * POST: /corehr/noticeCircular/filterNotices
 */
// export const useFilteredNoticeQuery = (searchParams: NoticeData | null) => {
//   return useQuery<ApiResponse<NoticeData[]>>({
//     queryKey: ["filtered_notice", searchParams],
//     queryFn: async () => {
//       if (!searchParams) throw new Error("Search parameters missing");
//       return coreHRApiClient.createRequest<ApiResponse<NoticeData[]>, NoticeData>(`${NOTICE_RESOURCE}/filterNotices`, searchParams);
//     },
//     enabled: !!searchParams,
//     staleTime: Infinity,
//   });
// };

/**
 * Get a single notice by ID
 * GET: /corehr/noticeCircular/getByNoticeId/{id}
 */
// export const useFetchNoticeById = (id: number | string | null) => {
//   return useQuery<ApiResponse<NoticeData>>({
//     queryKey: ["notice_details", id],
//     queryFn: async () => coreHRApiClient.getRequest<ApiResponse<NoticeData>>(`${NOTICE_RESOURCE}/getByNoticeId/${id}`),
//     enabled: !!id,
//   });
// };

// export const useDownloadNoticeAttachment = () => {
//   return useMutation({
//     mutationFn: async ({
//       filePath, // this is full URL from backend
//       fileName,
//     }: {
//       filePath: string;
//       fileName?: string;
//     }) => {
//       // do GET to the full URL with token header
//       return coreHrApiClient.getRaw<Blob>(filePath, { responseType: "blob" }).then((blob) => ({ blob, fileName }));
//     },

//     onSuccess: ({ blob, fileName }) => {
//       // trigger download in browser
//       const url = window.URL.createObjectURL(blob);
//       const link = document.createElement("a");
//       link.href = url;

//       // extract name from URL if no fileName passed
//       const defaultName =
//         fileName ||
//         decodeURIComponent(
//           filePath.substring(filePath.lastIndexOf("/") + 1)
//         );

//       link.download = defaultName;
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);
//       window.URL.revokeObjectURL(url);
//     },

//     onError: (err: any) => {
//       const errorMsg =
//         err?.response?.data?.message ||
//         err?.message ||
//         "Error while downloading attachment";
//       message.error(errorMsg);
//       console.error("Notice download error:", err);
//     },
//   });
// };

// export const useViewNoticeAttachment = () => {
//   return useMutation({
//     mutationFn: async ({
//       filePath, // full URL from backend
//     }: {
//       filePath: string;
//     }) => {
//       // GET with token header, return blob
//       return coreHRApiClient.getRaw<Blob>(filePath, { responseType: "blob" }).then((blob) => blob);
//     },

//     onSuccess: (blob) => {
//       // open blob URL in new tab
//       const url = window.URL.createObjectURL(blob);
//       window.open(url, "_blank", "noopener,noreferrer");
//       // revoke after some time
//       setTimeout(() => window.URL.revokeObjectURL(url), 10000);
//     },

//     onError: (err: any) => {
//       const errorMsg = err?.response?.data?.message || err?.message || "Error while opening attachment";
//       message.error(errorMsg);
//       console.error("Notice view error:", err);
//     },
//   });
// };
