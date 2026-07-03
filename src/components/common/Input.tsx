type InputProps = {
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
};

function Input({
  placeholder,
  value,
  onChange,
}: InputProps) {
  return (
    <input
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        width: "100%",
        padding: "12px",
        borderRadius: "10px",
        border: "1px solid #D1D5DB",
      }}
    />
  );
}

export default Input;