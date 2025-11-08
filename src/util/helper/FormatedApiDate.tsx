import { FormFieldConfig } from "@/types/global";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

export function formatApiDateToDDMMYYYY(isoDateString: string): string {
  if (!isoDateString) return "";

  const date = new Date(isoDateString);
  if (isNaN(date.getTime())) return "";

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Month is 0-indexed
  const year = date.getFullYear();

  return `${day}-${month}-${year}`;
}

export function formatApiDateToDDMMYYYYNew(isoDateString: string | any): string {
  if (!isoDateString) return "";

  const date = new Date(isoDateString);
  if (isNaN(date.getTime())) return "";

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Month is 0-indexed
  const year = date.getFullYear();

  return `${year}-${month}-${day}`;
}

dayjs.extend(customParseFormat);
dayjs.extend(utc);
dayjs.extend(timezone);

const DATE_FORMAT = "YYYY-MM-DD";

export const getFormItemProps = (field: FormFieldConfig | any) => {
  if (field.type === "date") {
    return {
      getValueProps: (value: any) => ({
        value: value ? (dayjs(value).isValid() ? dayjs(value) : null) : null,
      }),
      getValueFromEvent: (date: any) => (date ? dayjs(date).format(DATE_FORMAT) : null),
    };
  }

  if (field.type === "rangePicker") {
    return {
      getValueProps: (value: any[]) => ({
        value: Array.isArray(value)
          ? [dayjs(value[0]).isValid() ? dayjs(value[0]) : null, dayjs(value[1]).isValid() ? dayjs(value[1]) : null]
          : undefined,
      }),
      getValueFromEvent: (dates: any[]) => (Array.isArray(dates) ? dates.map((d) => d?.format(DATE_FORMAT)) : []),
    };
  }

  return {};
};

// Format date fields safely
export const formatFormValues = (values: Record<string, any>, fields: FormFieldConfig[]) => {
  const formatted: Record<string, any> = { ...values };

  // const allFields = [...inputFieldsData.headerFields, ...inputFieldsData.jobFields];
  fields.forEach((field) => {
    if (field.type === "date" && values[field.name]) {
      const value = values[field.name];
      formatted[field.name] = dayjs(value).isValid() ? dayjs(value).format("YYYY-MM-DD") : value;
    }

    if (field.type === "rangePicker" && Array.isArray(values[field.name])) {
      formatted[field.name] = values[field.name].map((date: any) => (dayjs(date).isValid() ? dayjs(date).format("YYYY-MM-DD") : date));
    }
  });

  return formatted;
};
