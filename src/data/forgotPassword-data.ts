export const forgotPasswordInitialValues = {
  code: "",
  newPassword: "",
  confirmNewPassword: "",
  username: "",
  email: "",
};

// Professional password validation regex
export const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

// Email regex (strict validation)
export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const useForgotPasswordFields = (step: 1 | 2): any => {
  if (step === 1) {
    return [
      {
        id: 1,
        name: "username",
        label: "Username",
        placeholder: "Enter your username",
        rules: [{ required: true, message: "Username is required" }],
        type: "text",
      },
      {
        id: 2,
        name: "email",
        label: "Email",
        placeholder: "Enter registered email",
        type: "email",
        rules: [
          { required: true, message: "Email is required" },
          {
            pattern: emailRegex,
            message: "Please enter a valid email address",
          },
        ],
      },
    ];
  }

  return [
    {
      id: 3,
      name: "code",
      label: "Verification Code",
      placeholder: "Enter the code sent to your email",
      rules: [{ required: true, message: "Verification code is required" }],
      type: "text",
    },
    {
      id: 4,
      name: "newPassword",
      label: "New Password",
      placeholder: "Enter new password",
      rules: [
        { required: true, message: "New password is required" },
        {
          pattern: passwordRegex,
          message: "Password must be at least 8 characters, with one uppercase letter, one number, and one special character",
        },
      ],
      type: "password",
    },
    {
      id: 5,
      name: "confirmNewPassword",
      label: "Confirm New Password",
      placeholder: "Re-enter new password",
      rules: [
        { required: true, message: "Please confirm your new password" },
        ({ getFieldValue }: any) => ({
          validator(_: any, value: string) {
            if (!value || getFieldValue("newPassword") === value) {
              return Promise.resolve();
            }
            return Promise.reject(new Error("Passwords do not match!"));
          },
        }),
      ],
      type: "password",
    },
  ];
};
