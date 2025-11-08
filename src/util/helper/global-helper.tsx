import { FileType, FormFieldConfig } from "@/types/global";

export const transformSearchRolesPayload = (payload: any, roleId: string | number | null) => {
  return {
    ...payload,
    corehrRoleDetailsId: roleId ?? 0,

    corehrPermissionDetails: (payload.corehrPermissionDetails || []).map((item: any) => ({
      corePermissionDetailsId: item?.value ?? item,
    })),
  };
};

export const transformByIdResponse = (data: any) => {
  return {
    ...data,
    corehrPermissionDetails: data.corehrPermissionDetails.map((item: any) => ({
      label: item.name,
      value: item.corePermissionDetailsId,
    })),
  };
};

export const transformSaveUpdateResponse = (data: any) => {
  const navbar = data.navbarDetails;

  return {
    ...data,
    navbarDetails: {
      label: navbar?.name,
      value: navbar?.corehrNavbarDetailsId,
    },
  };
};

export const mapOptions = (
  data?: any,
  isLoading = false,
  type:
    | "leaveType"
    | "formula"
    | "dbi"
    | "callender"
    | "gradeSteps"
    | "hr_status"
    | "pay_status"
    | "jobCode"
    | "paygroup"
    | "location"
    | "grade"
    | "position"
    | "department"
    | "businessUnit"
    | "legalEntity"
    | "actionReason"
    | "payroll"
    | "actions"
    | "jd"
    | "state"
    | "city"
    | "lookup" = "lookup"
): { label: string; value: string | number | null }[] => {
  if (isLoading) {
    return [{ label: "Loading...", value: "loading" }];
  }

  const items = data?.data;
  if (!Array.isArray(items) || items.length === 0) {
    return [{ label: "Not Found", value: "not_found" }];
  }

  if (type === "leaveType") {
    return items.map((item: any) => ({
      label: item.name,
      value: item.absLeaveTypeDetailsId,
    }));
  }

  if (type === "dbi") {
    return items.map((item: any) => ({
      label: item.dbiName,
      value: item.unifToolsDbiDetailsId,
    }));
  }

  if (type === "formula") {
    return items.map((item: any) => ({
      label: item.name,
      value: item.unifToolsDbiFormulaDetailsId,
    }));
  }

  if (type === "callender") {
    return items.map((item: any) => ({
      label: item.name,
      value: item.absAbsenceCalendarDetailsId,
    }));
  }
  if (type === "city") {
    return items.map((item: any) => ({
      label: item.name,
      value: item.corehrCityDetailsId,
    }));
  }

  if (type === "jd") {
    return items.map((item: any) => ({
      label: item.value,
      value: item.corehrCommonLookupValueDetailsId,
    }));
  }
  if (type === "hr_status") {
    return items.map((item: any) => ({
      label: item.value,
      value: item.corehrCommonLookupValueDetailsId,
    }));
  }

  if (type == "pay_status") {
    return items.map((item: any) => ({
      label: item.value,
      value: item.corehrCommonLookupValueDetailsId,
    }));
  }

  if (type === "location") {
    return items.map((item: any) => ({
      label: item.name,
      value: item.corehrLocationDetailsId,
    }));
  }

  if (type === "paygroup") {
    return items.map((item: any) => ({
      label: item.name,
      value: item.payPaygroupDetailsId,
    }));
  }

  if (type === "payroll") {
    return items.map((item: any) => ({
      label: item.value,
      value: item.corehrCommonLookupValueDetailsId,
    }));
  }

  if (type === "jobCode") {
    return items.map((item: any) => ({
      label: item.name,
      value: item.corehrJobDetailsId,
    }));
  }
  if (type === "businessUnit") {
    return items.map((item: any) => ({
      label: item.name,
      value: item.corehrBusinessUnitDetailsId,
      businessSetRefDatasetId: item.businessSetRefDatasetId,
    }));
  }

  if (type === "grade") {
    return items.map((item: any) => ({
      label: item.name,
      value: item.corehrGradeDetailsId,
    }));
  }

  if (type === "gradeSteps") {
    const gradeSteps = items[0]?.gradeSteps || [];
    return gradeSteps.map((step: any) => ({
      label: step.stepName,
      value: step.corehrGradeStepDetailsId,
    }));
  }

  if (type === "position") {
    return items.map((item: any) => ({
      label: item.name || "NA",
      value: item.corehrPositionDetailsId,
    }));
  }

  if (type === "department") {
    return items.map((item: any) => ({
      label: item.name,
      value: item.corehrDepartmentDetailsId,
    }));
  }
  if (type === "legalEntity") {
    return items.map((item: any) => ({
      label: item.name,
      value: item.corehrLegalEntityDetailsId,
    }));
  }

  if (type === "actions") {
    return items.map((item: any) => ({
      label: item.actionName,
      value: item.corehrActionDetailsId,
      code: item.code,
    }));
  }

  if (type === "actionReason") {
    return items.map((item: any) => ({
      label: item.actionReasonName,
      value: item.corehrActionReasonDetailsId,
    }));
  }
  if (type === "state") {
    return items.map((item: any) => ({
      label: item.name,
      value: item.corehrStateDetailsId,
    }));
  }
  return items.map((item: any) => ({
    label: item.value,
    value: item.corehrCommonLookupValueDetailsId,
    code: item.code,
  }));
};

// formUtils

export const areAllFieldsFilled = (values: Record<string, any>): boolean => {
  if (!values || typeof values !== "object") {
    return false;
  }
  return Object.values(values).every((val) => val !== undefined && val !== null && (typeof val !== "string" || val.trim() !== ""));
};

export const areAllArraysEmpty = (data: Record<string, any[]>): boolean => {
  return Object.values(data).every((arr) => Array.isArray(arr) && arr.length === 0);
};

// for media

export const getBase64 = (file: FileType): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });

// utils/idEncoder.ts
export const encodeId = (id: string | number | undefined) => btoa(id ? id.toString() : ""); // encode to base64

export const decodeId = (encoded: string) => atob(encoded); // decode back

// field for group

export const fieldGroup = (fields: FormFieldConfig[]) => {
  return fields.reduce((acc, field) => {
    const key = field.flexGroup || 1;
    if (!acc[key]) acc[key] = [];
    acc[key].push(field);
    return acc;
  }, {} as { [key: number]: FormFieldConfig[] });
};

// for the

// helper to get the currently available options dynamically
export const getEffectiveOptions = (fieldKey: string, form: any, sectionConfigs: any[]) => {
  // Get current form values for that list (e.g. emaildetails, contactdetails, etc.)
  const listValues = form.getFieldValue(fieldKey) || [];

  // Find the type field name for that section
  const typeFieldName: any =
    fieldKey === "emaildetails"
      ? "emailTypeComLookupId"
      : fieldKey === "contactdetails"
      ? "phoneTypeComLookupId"
      : fieldKey === "nationalidentifier"
      ? "nationIdentifyComLookupId"
      : null;

  // Get original options from section data
  const sectionData = sectionConfigs.find((s: any) => s.title.toLowerCase().replace(/\s/g, "") === fieldKey);
  const inputData = sectionData?.inputFieldsData?.find((f: any) => f.name === typeFieldName);
  const originalOptions = inputData?.options || [];

  // Collect selected option IDs from other rows
  const selectedIds = listValues.map((row: any) => row?.[typeFieldName]).filter(Boolean);

  // Filter out selected IDs so dropdown only shows remaining ones
  const effectiveOptions = originalOptions.filter((opt: any) => !selectedIds.includes(opt.value));

  return effectiveOptions;
};
