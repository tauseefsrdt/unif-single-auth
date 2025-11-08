import React, { useState } from "react";
import { Card, Form, Input, Button, Typography, message, Steps } from "antd";
import { LockOutlined, UserOutlined, KeyOutlined } from "@ant-design/icons";
import { Input as AntdInput } from "antd";
import { forgotPasswordInitialValues, useForgotPasswordFields } from "../../data/forgotPassword-data";
import { useSendOtp } from "../../services/forgot-password/forgot-password.service";

const { Title, Text } = Typography;

const ForgotPasswordForm: React.FC = () => {
    const [step, setStep] = useState<1 | 2>(1);
    const [loading, setLoading] = useState(false);
    const [username, setUsername] = useState("");
    const { mutate: sendOtpMutate } = useSendOtp();
    const [form1] = Form.useForm();
    const [form2] = Form.useForm();

    const fields = useForgotPasswordFields(step);

    // Step 1 submit
    const handleUsernameSubmit = async (values: any) => {
        setLoading(true);
        console.log("values--->", values);
        sendOtpMutate(values);
    };

    // Step 2 submit
    const handleResetSubmit = async (values: { code: string; newPassword: string; confirmNewPassword: string }) => {
        setLoading(true);
        try {
            const payload = {
                username,
                code: values.code,
                newPassword: values.newPassword,
            };
            console.log("Reset payload:", payload);
            message.success("Password reset successful");
            form2.resetFields();
            setStep(1);
        } catch (error) {
            message.error("Unable to reset password");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-4">
            <Card className="w-full max-w-md shadow-xl rounded-2xl border border-gray-200">
                <div className="text-center mb-6">
                    <Title level={3} className="!mb-1">
                        Forgot Password
                    </Title>
                    <Text type="secondary">
                        {step === 1 ? "Enter your username or email to get an OTP." : "Enter OTP and set your new password."}
                    </Text>
                </div>

                {/* Step indicator */}
                <Steps
                    current={step - 1}
                    size="small"
                    className="mb-6"
                    items={[
                        { title: "Send OTP", icon: <UserOutlined /> },
                        { title: "Reset Password", icon: <LockOutlined /> },
                    ]}
                />

                {/* Step 1: Send OTP */}
                {step === 1 && (
                    <Form
                        form={form1}
                        layout="vertical"
                        onFinish={handleUsernameSubmit}
                        initialValues={{ username }}
                    >
                        {fields.map((field: any) => (
                            <Form.Item key={field.id} name={field.name} label={field.label} rules={field.rules}>
                                <Input prefix={<UserOutlined />} placeholder={field.placeholder} type={field.type} />
                            </Form.Item>
                        ))}

                        <Button type="primary" htmlType="submit" loading={loading} block>
                            Send OTP
                        </Button>
                    </Form>
                )}

                {/* Step 2: Verify OTP + Reset Password */}
                {step === 2 && (
                    <Form
                        form={form2}
                        layout="vertical"
                        onFinish={handleResetSubmit}
                        initialValues={forgotPasswordInitialValues}
                    >
                        <Form.Item
                            label="Verification Code"
                            name="code"
                            rules={[{ required: true, message: "Please enter the OTP" }]}
                        >
                            <AntdInput.OTP
                                length={5}
                                separator={<span>-</span>}
                                autoFocus
                            />
                        </Form.Item>

                        <Form.Item label="New Password" name="newPassword" rules={fields[1].rules}>
                            <Input.Password prefix={<KeyOutlined />} placeholder="Enter new password" />
                        </Form.Item>

                        <Form.Item label="Confirm New Password" name="confirmNewPassword" rules={fields[2].rules}>
                            <Input.Password prefix={<KeyOutlined />} placeholder="Re-enter new password" />
                        </Form.Item>

                        <div className="flex gap-2">
                            <Button onClick={() => setStep(1)} block>
                                Back
                            </Button>
                            <Button type="primary" htmlType="submit" loading={loading} block>
                                Reset Password
                            </Button>
                        </div>
                    </Form>
                )}
            </Card>
        </div>
    );
};

export default ForgotPasswordForm;
