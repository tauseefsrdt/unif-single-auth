export interface NoticeListResponse {
  limit: number;
  skip: number;
  total: number;
  data: NoticeData[];
}

export interface NoticeData {
  corehrNoticeId?: number;
  title: string;
  noticeStatus: string;
  noticeDescription: string;
  publishedDate: string;
  expiryDate: string;
  departmentId: number;
  departmentName?: string; // new
  categoryId: number;
  categoryValue?: string; // new
  createdBy: string;
  updatedBy: string;
  attachment?: string | null;
  createdAt?: string;
  updatedAt?: string;
}
