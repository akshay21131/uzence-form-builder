import React from "react";

/* ================= TYPES ================= */

export type BaseField = {
  id: string;
  label: string;
  required?: boolean;
  visibleWhen?: {
    fieldId: string;
    equals: any;
  };
};

export type TextField = BaseField & {
  type: "text";
  placeholder?: string;
};

export type CheckboxField = BaseField & {
  type: "checkbox";
};

export type SelectField = BaseField & {
  type: "select";
  options: { label: string; value: string }[];
};

export type FieldSchema = TextField | CheckboxField | SelectField;

type Props = {
  field: FieldSchema;
  value: any;
  values: Record<string, any>;
  onChange: (value: any) => void;
};

/* ================= COMPONENT ================= */

const FormFieldRenderer: React.FC<Props> = ({
  field,
  value,
  values,
  onChange,
}) => {
  // Conditional visibility
  if (
    field.visibleWhen &&
    values[field.visibleWhen.fieldId] !== field.visibleWhen.equals
  ) {
    return null;
  }

  // Validation
  const error =
    field.required && (value === undefined || value === "")
      ? "This field is required"
      : null;

  const renderField = () => {
    switch (field.type) {
      case "text":
        return (
          <input
            type="text"
            placeholder={field.placeholder}
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
          />
        );

      case "checkbox":
        return (
          <input
            type="checkbox"
            checked={!!value}
            onChange={(e) => onChange(e.target.checked)}
          />
        );

      case "select":
        return (
          <select
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
          >
            <option value="">Select</option>
            {field.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        );

      default:
        return null;
    }
  };

  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: "block", fontWeight: "bold" }}>
        {field.label}
      </label>
      {renderField()}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default FormFieldRenderer;
