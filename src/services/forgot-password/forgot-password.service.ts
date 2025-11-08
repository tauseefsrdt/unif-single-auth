// import { message } from "antd";
// import { useMutation } from "@tanstack/react-query";
// import { publicApiClient } from "..";

// const AUTH_RESOURCE = "auth";
// const RESET_RESOURCE = "reset/password";

// type SendOtpPayload = {
//   username: string;
//   email: string;
// };

// type SendOtpResponse = {
//   message: string;
// };

// // ========== 1. Send OTP ==========
// export const useSendOtp = () => {
//   return useMutation<SendOtpResponse, any, SendOtpPayload>({
//     mutationFn: (payload) => publicApiClient.createData<SendOtpResponse, SendOtpPayload>(`${AUTH_RESOURCE}/send-otp`, payload),
//     onMutate: () => {
//       message.open({
//         type: "loading",
//         content: "Sending OTP...",
//         key: "sendOtp",
//         duration: 0,
//       });
//     },
//     onSuccess: (data) => {
//       message.open({
//         type: "success",
//         content: data?.message || "OTP sent successfully.",
//         key: "sendOtp",
//       });
//     },
//     onError: (error: any) => {
//       message.open({
//         type: "error",
//         content: error?.response?.data?.message || "Failed to send OTP",
//         key: "sendOtp",
//       });
//     },
//   });
// };

// // ========== 2. Validate OTP ==========
// export const useValidateOtp = () => {
//   return useMutation({
//     mutationFn: (payload: { username: string; code: string }) => publicApiClient.createData<{ message: string }, typeof payload>(`${AUTH_RESOURCE}/validate-otp`, payload),
//     onMutate: () => {
//       message.open({
//         type: "loading",
//         content: "Validating OTP...",
//         key: "validateOtp",
//         duration: 0,
//       });
//     },
//     onSuccess: (data) => {
//       message.open({
//         type: "success",
//         content: data?.message || "OTP validated successfully.",
//         key: "validateOtp",
//       });
//     },
//     onError: (error: any) => {
//       message.open({
//         type: "error",
//         content: error?.response?.data?.message || "OTP validation failed",
//         key: "validateOtp",
//       });
//     },
//   });
// };

// // ========== 3. Reset Password ==========
// export const useResetPassword = () => {
//   return useMutation({
//     mutationFn: (payload: { username: string; newPassword: string; confirmPassword: string }) =>
//       publicApiClient.createData<{ message: string }, typeof payload>(`${RESET_RESOURCE}/change-password`, payload),
//     onMutate: () => {
//       message.open({
//         type: "loading",
//         content: "Changing password...",
//         key: "resetPassword",
//         duration: 0,
//       });
//     },
//     onSuccess: (data) => {
//       message.open({
//         type: "success",
//         content: data?.message || "Password reset successfully.",
//         key: "resetPassword",
//       });
//     },
//     onError: (error: any) => {
//       message.open({
//         type: "error",
//         content: error?.response?.data?.message || "Failed to reset password",
//         key: "resetPassword",
//       });
//     },
//   });
// };
