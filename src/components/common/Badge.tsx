import "./Badge.css";

type BadgeProps = {
  children: React.ReactNode;
  variant?: "success" | "warning" | "danger" | "neutral";
};

function Badge({
  children,
  variant = "neutral",
}: BadgeProps) {
  return (
    <span className={`badge badge-${variant}`}>
      {children}
    </span>
  );
}

export default Badge;