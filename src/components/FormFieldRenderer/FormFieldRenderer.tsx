import { TextField } from "../TextField/TextField";

/* ✅ EXPORT THE SCHEMA */
export type TextFieldSchema = {
  type: "text";
  id: string;
  label: string;
  placeholder?: string;
  error?: string;
};

type FieldSchema = TextFieldSchema;

type FormFieldRendererProps = {
  field: FieldSchema;
  value: string;
  onChange: (value: string) => void;
};

export const FormFieldRenderer = ({
  field,
  value,
  onChange,
}: FormFieldRendererProps) => {
  switch (field.type) {
    case "text":
      return (
        <TextField
          id={field.id}
          label={field.label}
          placeholder={field.placeholder}
          error={field.error}
          value={value}
          onChange={onChange}
        />
      );

    default:
      return null;
  }
};
