import React, { FC, useMemo, useEffect } from "react";
import { Button, Form, Spin, message } from "antd";
import { useCreateClientAppAccess, useFetchAllApplications } from "@/services/modules/business-onboarding.service";
import { useGetClientAccessByClientId } from "@/services/modules/client-access.service";

// Import icons
import hrmsPIK from "@/assets/home/campusmgmt.png";
import crmPIK from "@/assets/home/Frame 1707486341.png";
import Alumni from "@/assets/home/alumni.png";
import MYGuruji from "@/assets/home/myguruji.png";
import DMS from "@/assets/home/dms.png";
import Placement from "@/assets/home/placement.png";
import TravelDesk from "@/assets/home/traveldesk.png";
import CampusMgmt from "@/assets/home/campusmgmt.png";
import FacilityMgmt from "@/assets/home/facilitymgmt.png";

import Products from "@/components/home/Products";

const appIconMap: Record<string, string> = {
  HRMS: hrmsPIK,
  CRM: crmPIK,
  Alumni,
  "My Guruji": MYGuruji,
  DMS,
  Placement,
  "Travel Desk": TravelDesk,
  "Campus Management": CampusMgmt,
  "Facility Management": FacilityMgmt,
};

const ModuleSelectionTab: FC = () => {
  const clientId = 1;

  const [form] = Form.useForm();

  // ✅ Fetch all apps
  const { data: applications, isFetching, isError } = useFetchAllApplications();

  // ✅ Fetch client purchased apps
  const { data: purchasedData } = useGetClientAccessByClientId(clientId);

  // ✅ Save mutation
  const { mutate } = useCreateClientAppAccess();

  // ✅ Convert apps to products
  const products = useMemo(() => {
    return (
      applications?.data?.map((app: any) => ({
        id: app.appId,
        image: appIconMap[app.appName] || hrmsPIK,
        title: app.appName,
        description: app.appDescription || "No description",
      })) || []
    );
  }, [applications]);

  // ✅ Extract purchased app IDs
  const purchasedAppIds = useMemo(() => {
    return purchasedData?.[0]?.apps?.map((app: any) => app.appId) || [];
  }, [purchasedData]);

  console.log("✅ purchasedAppIds", purchasedAppIds);

  // ✅ IMPORTANT: Preselect AFTER data loads
  useEffect(() => {
    if (purchasedAppIds.length > 0) {
      form.setFieldsValue({
        selectedApps: purchasedAppIds,
      });
    }
  }, [purchasedAppIds]);

  // ✅ Submit
  const handleSubmit = (values: any) => {
    const payload = {
      clientId,
      accessStartDate: "2025-11-01",
      accessEndDate: "2026-11-01",
      apps: values.selectedApps.map((id: number) => ({ appId: id })),
    };

    mutate(payload);
  };

  if (isFetching)
    return (
      <div className="flex justify-center items-center py-10">
        <Spin tip="Loading applications..." />
      </div>
    );

  if (isError) return <p>Failed to load applications.</p>;

  return (
    <div className="flex flex-col gap-6">
      <h3 className="text-lg font-semibold text-gray-800">
        Select The Products You Want
      </h3>

      <Form
        layout="vertical"
        form={form}
        initialValues={{
          selectedApps: [], // ✅ Leave empty! We fill it via setFieldsValue
        }}
        onFinish={handleSubmit}
      >
        <Form.Item
          name="selectedApps"
          rules={[{ required: true, message: "Please select at least one module" }]}
        >
          {/* <Products products={products} /> */}
          <Products products={products} value={form.getFieldValue("selectedApps")} onChange={(v) => form.setFieldsValue({ selectedApps: v })} />
        </Form.Item>

        <Button htmlType="submit" type="primary" className="btn-blue">
          Submit
        </Button>
      </Form>
    </div>
  );
};

export default ModuleSelectionTab;
