import { useFetchBusinessTypes } from "@/services/modules/business-onboarding.service";
import { FormFieldConfig } from "@/types/global";

//  Initial form values
export const initialValuesForClientDetailsForm = {
  companyName: "",
  businessType: "",
  website: "",
  noOfEmployees: "",
  location: "",
  contactNumber: "",
  officialEmail: "",
  // Contact Person Section
  fullName: "",
  designation: "",
  contactPersonNumber: "",
  // alternateContactNumber: "",
  contactEmail: "",
};

// ✅ Form field configurations
export const useClientDetailsFormFields = (): {
  clientDetailsFields: FormFieldConfig[];
  contactPersonFields: FormFieldConfig[];
} => {
  const { data: businessTypeData, isFetching } = useFetchBusinessTypes();

  const businessTypeOptions =
    !isFetching && businessTypeData?.data
      ? businessTypeData?.data?.map((type) => ({
          label: type.businessTypeName,
          value: type.businessTypeId,
        }))
      : [];

  /* ========== CLIENT DETAILS SECTION ========== */
  const clientDetailsFields: FormFieldConfig[] = [
    {
      id: 1,
      name: "companyName",
      type: "text",
      label: "Company Name",
      placeholder: "Enter company name",
      col: 12,
    },
    {
      id: 2,
      name: "businessType",
      type: "select",
      label: "Business Type",
      placeholder: "Select business type",
      col: 12,
      options: businessTypeOptions,
    },
    {
      id: 3,
      name: "website",
      type: "text",
      label: "Website",
      placeholder: "Enter company website",
      col: 12,
    },
    {
      id: 4,
      name: "noOfEmployees",
      type: "number",
      label: "No. of Employees",
      placeholder: "Enter number of employees",
      col: 6,
    },
    {
      id: 5,
      name: "location",
      type: "text",
      label: "Location",
      placeholder: "Enter location",
      col: 6,
    },
    {
      id: 6,
      name: "contactNumber",
      type: "text",
      label: "Contact Number",
      placeholder: "Enter contact number",
      col: 6,
    },
    {
      id: 7,
      name: "officialEmail",
      type: "email",
      label: "Official Email ID",
      placeholder: "Enter official email address",
      col: 6,
    },
  ];

  /* ========== CONTACT PERSON SECTION ========== */
  const contactPersonFields: FormFieldConfig[] = [
    {
      id: 8,
      name: "fullName",
      type: "text",
      label: "Full Name",
      placeholder: "Enter full name",
      col: 12,
    },
    {
      id: 9,
      name: "designation",
      type: "text",
      label: "Designation",
      placeholder: "Enter designation",
      col: 12,
    },
    {
      id: 10,
      name: "contactPersonNumber",
      type: "text",
      label: "Contact Number",
      placeholder: "Enter contact number",
      col: 6,
    },
    // {
    //   id: 11,
    //   name: "alternateContactNumber",
    //   type: "text",
    //   label: "Alternate Contact Number",
    //   placeholder: "Enter alternate number",
    //   col: 6,
    // },
    {
      id: 12,
      name: "contactEmail",
      type: "email",
      label: "Email ID",
      placeholder: "Enter email address",
      col: 12,
    },
  ];

  return { clientDetailsFields, contactPersonFields };
};
