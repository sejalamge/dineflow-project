import Card from "../common/Card";

type DashboardCardProps = {
  title: string;
  value: string;
  subtitle?: string;
};

function DashboardCard({
  title,
  value,
  subtitle,
}: DashboardCardProps) {
  return (
    <Card>
      <p
        style={{
          color: "var(--text-light)",
          fontSize: "14px",
          marginBottom: "10px",
          fontWeight: 500,
        }}
      >
        {title}
      </p>

      <h2
        style={{
          fontSize: "34px",
          color: "var(--primary)",
          marginBottom: "8px",
        }}
      >
        {value}
      </h2>

      {subtitle && (
        <p
          style={{
            color: "#9ca3af",
            fontSize: "13px",
          }}
        >
          {subtitle}
        </p>
      )}
    </Card>
  );
}

export default DashboardCard;