import { GetProp, UploadProps } from "antd";

// auth
export const AUTH_KEY = ["auth"] as const;
export interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
}

export interface ApiResponse<T> {
  statusCode: number;
  status: string;
  message: string;
  data: T;
}

{
  /* ============================== SideDrawer part ======================= */
}

export interface typeForNavbar {
  navbarid: number;
  navname: string;
  navdescr: string;
  parentid: number;
  isparent: string;
  requestaddr: string;
  createdby: null;
  isactive: null;
}

// for notificaiton
export interface Notification {
  requestId: string;
  employeePersonNumber: string;
  participantPersonNumber: string;
  title: string;
  message: string;
  route: string;
  moduleName: string;
  createdDateTime: string; // ISO datetime
  createdDate: string; // formatted display string like "Yesterday"
}

export interface NotificationResponse {
  notificationCount: number;
  notifications: Notification[];
}
{
  /* ============================== Nav Items part ======================= */
}

export type NavBarDetail = {
  coreNavbarDetailsId: number;
  name: string;
  description: string;
  parentId: number;
  requestAddress: string;
  parent: boolean;
  iconText: string;
};

export interface typeForNavItems {
  statusCode: number;
  status: string;
  message: string;
  data: NavBarDetail[];
}

// This is generic type which will use in every apis response and will wrap like this ------> ApiResponse<OurDataTypeName>
export interface ApiResponse<T> {
  statusCode: number;
  status: string;
  message: string;
  data: T;
}
/* ============================== Form Fields type ======================= */

export type FieldOption = {
  label: string;
  value: string | number | boolean;
};

export type FormFieldConfig = {
  id: number;
  name: string;
  type:
    | "calendar"
    | "password"
    | "text"
    | "switch"
    | "email"
    | "tel"
    | "number"
    | "textarea"
    | "select"
    | "multiSelect"
    | "radio"
    | "checkbox"
    | "date"
    | "rangePicker"
    | "selectInput"
    | "richText"
    | "file";
  label: string;
  placeholder?: string;
  options?: FieldOption[];
  rules?: any[];
  required?: boolean;
  col?: number;
  flexGroup?: number;
  rowIndex?: number;
  colSpan?: number;
  isReadOnly?: boolean;
  variant?: string;
};

export type SectionData = {
  sectionTitle: string;
  fields: FormFieldConfig[];
};

export type FileType = Parameters<GetProp<UploadProps, "beforeUpload">>[0];
