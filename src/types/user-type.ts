export interface LogoutPayload {
  userName: string;
  navigateFunction?: () => void;
}

export interface passwordChangePayload {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
  username: string;
}

export interface responseType {
  userName: string;
  fullName: string;
  email: string;
  countryCode: string;
  phone: string;
  userType: string;
  departmentId: number;
  departmentName: string;
  authority: Array<string>;
}
