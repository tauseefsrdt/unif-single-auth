import React, { FC, useEffect } from "react";
import { Col, Form, Row, Spin } from "antd";
import CustomInputField from "@/util/elements/ui/CustomInputField";
import useUIStore from "@/util/hooks/ui/useUIStore";
import {
    initialValuesForClientDetailsForm,
    useClientDetailsFormFields,
} from "@/data/business-onboarding-data";
import { getFormItemProps } from "@/util/helper/FormatedApiDate";
import { useCreateClient, useGetClientDetailsById } from "@/services/modules/business-onboarding.service";


const ClientDetailsForm: FC = () => {
    const [form] = Form.useForm();
    const { setVisibility } = useUIStore();
    const { clientDetailsFields, contactPersonFields } = useClientDetailsFormFields();

    // ✅ Fetch client details if clientId exists (EDIT MODE)
    const clientId = 1;
    const { data: clientData, isLoading } = useGetClientDetailsById(clientId || 0);

    const { mutate: createClient, isPending } = useCreateClient();

    // ✅ Prefill data when clientData arrives
    useEffect(() => {
        if (clientData) {
            form.setFieldsValue({
                companyName: clientData.companyName,
                website: clientData.website,
                noOfEmployees: clientData.numberOfEmployee,
                location: clientData.address,
                contactNumber: clientData.contactNumber,
                officialEmail: clientData.officialEmailId,
                businessType: clientData.clientBusinessTypeId,

                // ✅ First Contact Person
                fullName: clientData.contactPersons?.[0]?.fullName,
                designation: clientData.contactPersons?.[0]?.designation,
                contactPersonNumber: clientData.contactPersons?.[0]?.contactNumber,
                alternateContactNumber: clientData.contactPersons?.[0]?.alternateNumber,
                contactEmail: clientData.contactPersons?.[0]?.emailId,
            });
        }
    }, [clientData]);

    const onFinish = (values: any) => {
        const payload = {
            companyName: values.companyName,
            website: values.website,
            numberOfEmployee: Number(values.noOfEmployees),
            address: values.location,
            contactNumber: values.contactNumber,
            officialEmailId: values.officialEmail,
            status: true,
            clientBusinessTypeId: values.businessType,
            contactPersons: [
                {
                    fullName: values.fullName,
                    designation: values.designation,
                    contactNumber: values.contactPersonNumber,
                    alternateNumber: values.alternateContactNumber,
                    emailId: values.contactEmail,
                },
            ],
        };

        createClient(payload); // ✅ for now you are only creating
        form.resetFields();
    };

    const handleCancel = () => {
        form.resetFields();
    };

    const renderFields = (fields: any[]) => (
        <Row gutter={[50, 0]}>
            {fields.map((field) => (
                <Col span={field.col || 8} key={field.id}>
                    <Form.Item
                        name={field.name}
                        label={field.label}
                        rules={
                            field.rules ||
                            (field.required
                                ? [{ required: true, message: `${field.label} is required` }]
                                : [])
                        }
                        {...getFormItemProps(field)}
                        className="w-full"
                    >
                        <CustomInputField
                            type={field.type}
                            options={field.options}
                            placeholder={field.placeholder}
                        />
                    </Form.Item>
                </Col>
            ))}
        </Row>
    );

    if (clientId && isLoading)
        return (
            <div className="flex justify-center items-center py-10">
                <Spin tip="Loading client details..." />
            </div>
        );

    return (
        <Form
            layout="vertical"
            form={form}
            initialValues={initialValuesForClientDetailsForm}
            onFinish={onFinish}
        >
            {/* Client Details */}
            <div className="card mb-6">
                <h3 className="text-blue font-semibold text-base mb-4">
                    Client Details
                </h3>
                {renderFields(clientDetailsFields)}
            </div>

            {/* Contact Person */}
            <div className="card">
                <h3 className="text-blue font-semibold text-base mb-4">
                    Contact Person Details
                </h3>
                {renderFields(contactPersonFields)}

                <div className="flex mt-10 justify-end gap-x-5">
                    <button type="button" onClick={handleCancel} className="btn-blue-outline">
                        Cancel
                    </button>

                    <button type="submit" className="btn-blue" disabled={isPending}>
                        {clientId ? "Update" : "Submit"}
                    </button>
                </div>
            </div>
        </Form>
    );
};

export default ClientDetailsForm;
