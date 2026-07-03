import Badge from "../common/Badge";
import Button from "../common/Button";

import type { MenuItem } from "../../types";

type MenuTableProps = {
  menuItems: MenuItem[];
  onDelete: (id: string) => void;
  onEdit: (item: MenuItem) => void;
};

function MenuTable({
  menuItems,
  onDelete,
  onEdit,
}: MenuTableProps) {
  if (menuItems.length === 0) {
    return (
      <div
        style={{
          padding: "50px",
          textAlign: "center",
          color: "var(--text-light)",
        }}
      >
        <h3>No menu items found</h3>
        <p>Try changing your search or add a new item.</p>
      </div>
    );
  }

  return (
    <div
      style={{
        overflowX: "auto",
      }}
    >
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr
            style={{
              borderBottom: "2px solid var(--border)",
              color: "var(--text-light)",
              textAlign: "left",
            }}
          >
            <th style={{ padding: "16px" }}>Name</th>
            <th style={{ padding: "16px" }}>Category</th>
            <th style={{ padding: "16px" }}>Price</th>
            <th style={{ padding: "16px" }}>Status</th>
            <th style={{ padding: "16px" }}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {menuItems.map((item) => (
            <tr
              key={item.id}
              style={{
                borderBottom: "1px solid #f1f5f9",
              }}
            >
              <td
                style={{
                  padding: "18px 16px",
                  fontWeight: 600,
                }}
              >
                {item.name}
              </td>

              <td style={{ padding: "18px 16px" }}>
                {item.category}
              </td>

              <td style={{ padding: "18px 16px" }}>
                ₹{item.price}
              </td>

              <td style={{ padding: "18px 16px" }}>
                {item.status === "Available" ? (
                  <Badge variant="success">
                    Available
                  </Badge>
                ) : (
                  <Badge variant="danger">
                    Out of Stock
                  </Badge>
                )}
              </td>

              <td style={{ padding: "18px 16px" }}>
                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                  }}
                >
                  <Button
                    variant="secondary"
                    onClick={() => onEdit(item)}
                  >
                    Edit
                  </Button>

                  <Button
                    variant="danger"
                    onClick={() => onDelete(item.id)}
                  >
                    Delete
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p
        style={{
          marginTop: "20px",
          color: "var(--text-light)",
          fontSize: "14px",
        }}
      >
        Showing {menuItems.length} menu item
        {menuItems.length !== 1 ? "s" : ""}
      </p>
    </div>
  );
}

export default MenuTable;