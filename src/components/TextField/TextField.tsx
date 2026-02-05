type TextFieldProps = {
  id: string;
  label: string;
  value: string;
  placeholder?: string;
  error?: string;
  onChange: (value: string) => void;
};

export const TextField = ({
  id,
  label,
  value,
  placeholder,
  error,
  onChange,
}: TextFieldProps) => {
  return (
    <div style={{ marginBottom: "12px" }}>
      <label htmlFor={id}>{label}</label>
      <br />
      <input
        id={id}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && (
        <div style={{ color: "red", fontSize: "12px" }}>{error}</div>
      )}
    </div>
  );
};
