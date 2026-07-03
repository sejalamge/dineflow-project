type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
};

function SearchBar({
  value,
  onChange,
}: SearchBarProps) {
  return (
    <input
      placeholder="Search..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        width: "320px",
        padding: "12px",
        borderRadius: "10px",
        border: "1px solid #D1D5DB",
      }}
    />
  );
}

export default SearchBar;