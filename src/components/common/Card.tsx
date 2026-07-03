import "./Card.css";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  title?: string;
};

function Card({ children, title }: Props) {
  return (
    <div className="card">
      {title && <h3 className="card-title">{title}</h3>}
      {children}
    </div>
  );
}

export default Card;