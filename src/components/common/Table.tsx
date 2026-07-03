type TableProps = {
  children: React.ReactNode;
};

function Table({ children }: TableProps) {
  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
      }}
    >
      {children}
    </table>
  );
}

export default Table;