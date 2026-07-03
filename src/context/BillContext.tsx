console.log("BILL CONTEXT LOADED");
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

type BillItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

type BillContextType = {
  items: BillItem[];
  addItem: (item: Omit<BillItem, "quantity">) => void;
  removeItem: (id: number) => void;
  clearBill: () => void;
};

const BillContext = createContext<BillContextType | undefined>(undefined);

export function BillProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BillItem[]>([]);

  const addItem = (item: Omit<BillItem, "quantity">) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);

      if (existing) {
        return prev.map((i) =>
          i.id === item.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }

      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const clearBill = () => setItems([]);

  return (
    <BillContext.Provider
      value={{ items, addItem, removeItem, clearBill }}
    >
      {children}
    </BillContext.Provider>
  );
}

export function useBill() {
  const context = useContext(BillContext);
  if (!context) throw new Error("useBill must be used inside BillProvider");
  return context;
}