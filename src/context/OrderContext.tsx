import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import type { ReactNode } from "react";
import type { Order } from "../types";
export type OrderStatus =
  | "Pending"
  | "Preparing"
  | "Ready"
  | "Served";

type OrderContextType = {
  orders: Order[];
  addOrder: (order: Omit<Order, "id">) => void;
  deleteOrder: (id: number) => void;
  updateStatus: (id: number, status: OrderStatus) => void;
};

const OrderContext = createContext<OrderContextType | undefined>(
  undefined
);

export function OrderProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [orders, setOrders] = useState<Order[]>(() => {
  try {
    const saved = localStorage.getItem("orders");
    return saved ? (JSON.parse(saved) as Order[]) : [];
  } catch {
    return [];
  }
});

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  function addOrder(order: Omit<Order, "id">) {
    setOrders((prev) => [
      ...prev,
      {
        id: Date.now(),
        ...order,
      },
    ]);
  }

  function deleteOrder(id: number) {
    setOrders((prev) =>
      prev.filter((order) => order.id !== id)
    );
  }

  function updateStatus(
    id: number,
    status: OrderStatus
  ) {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id
          ? { ...order, status }
          : order
      )
    );
  }

  return (
    <OrderContext.Provider
      value={{
        orders,
        addOrder,
        deleteOrder,
        updateStatus,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);

  if (!context) {
    throw new Error(
      "useOrders must be used inside OrderProvider"
    );
  }

  return context;
}