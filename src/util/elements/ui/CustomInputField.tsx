
import { Input, InputNumber, Select, DatePicker, Radio, Checkbox, Switch, Space } from "antd";
import FileInput from "./FileInput";

const { TextArea } = Input;
const { RangePicker } = DatePicker;

const CustomInputField = ({ type = "text", options = [], className = "", placeholder, value, onChange, pickerProps = {}, loading, ...rest }: any) => {
  const commonProps = {
    className: `${className} !w-full focus:!border-none focus:!outline-none hover:!outline-none !h-[37px]`,
    placeholder,
    value,
    onChange,
    onBlur: rest.onBlur,
    disabled: rest.disabled,
    ...rest,
  };

  const renderField = () => {
    switch (type) {
      case "text":
      case "email":
      case "tel":
        return <Input type={type} {...commonProps} />;

      case "number":
        return <InputNumber {...commonProps} />;

      case "textarea":
        return (
          <TextArea
            // className={`${className} w-full focus:!border-none focus:!outline-none hover:!outline-none !h-[37px]`}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={rest.disabled}
            // autoSize={{ minRows: 1, maxRows: 6 }}
            {...rest}
            rows={1}
          />
        );

      case "select":
        return (
          <Select showSearch allowClear loading={loading} optionFilterProp="children" style={{ minHeight: "37px" }} {...commonProps}>
            {options.map((option: any) => (
              <Select.Option key={option.value} value={option.value}>
                {option.label}
              </Select.Option>
            ))}
          </Select>
        );

      case "multiSelect":
        return (
          <Select
            mode="multiple"
            showSearch
            allowClear
            optionFilterProp="children"
            placeholder={placeholder}
            className={`${className} w-full focus:!border-none focus:!outline-none focus:!shadow-none hover:!outline-none !min-h-[37px]`}
            value={Array.isArray(value) ? value : []}
            onChange={onChange}
            {...rest}
          >
            {options.map((option: any) => (
              <Select.Option key={option.value} value={option.value}>
                {option.label}
              </Select.Option>
            ))}
          </Select>
        );
      case "multiSelectAll":
        return (
          <Select
            mode="multiple"
            placeholder={placeholder}
            className={`${className} w-full focus:!border-none focus:!outline-none focus:!shadow-none hover:!outline-none !min-h-[37px] `}
            value={Array.isArray(value) ? value : []}
            onChange={(selectedValues) => {
              if (selectedValues.includes(0)) {
                // If "ALL" is selected, keep only "ALL" in the value
                onChange([0]);
              } else {
                onChange(selectedValues);
              }
            }}
            {...rest}
          >
            {options.map((option: any) => (
              <Select.Option
                key={option.value}
                value={option.value}
                disabled={value?.includes(0) && option.value !== 0} // disable other options if ALL is selected
              >
                {option.label}
              </Select.Option>
            ))}
          </Select>
        );

      case "radio":
        return (
          <Radio.Group value={value} onChange={onChange} className={className} disabled={rest.disabled} {...rest}>
            {options.map((option: any) => (
              <Radio key={option.value} value={option.value}>
                {option.label}
              </Radio>
            ))}
          </Radio.Group>
        );

      case "checkbox":
        return (
          <Checkbox checked={!!value} onChange={(e: any) => onChange(e.target.checked)} className={className} disabled={rest.disabled} {...rest} />
        );

      case "date":
        return <DatePicker showToday={false} {...commonProps} {...pickerProps} />;

      case "rangePicker":
        return <RangePicker className={className} value={value} onChange={onChange} disabled={rest.disabled} {...rest} />;

      case "switch":
        return <Switch checked={value} onChange={onChange} className={`${className} simple-switch`} disabled={rest.disabled} {...rest} />;

      case "selectInput":
        return (
          <Space className="w-full" direction="vertical" size="middle">
            <Space.Compact className="w-full">
              <Select
                className="w-full focus:!border-none focus:!outline-none hover:!outline-none !h-[37px] !max-w-[100px]"
                defaultValue={rest.defaultValue}
                options={options}
                placeholder="Select"
              />
            </Space.Compact>
          </Space>
        );

      case "password":
        return <Input.Password {...commonProps} />;

      case "file":
        return (
          <FileInput
            value={value}
            onChange={onChange}
            onBlur={rest.onBlur}
            disabled={rest.disabled}
            accept={rest.accept}
            maxFileSizeKB={rest.maxFileSizeKB}
            existingFileName={rest.existingFileName}
          />
        );

      default:
        return <Input type="text" {...commonProps} />;
    }
  };

  // 🔹 Wrap the rendered field in a skip-check div
  return <div className="skip-div-check">{renderField()}</div>;
};

export default CustomInputField;
