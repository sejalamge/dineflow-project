export type MenuItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  status: string;
};

export type Order = {
  id: number;
  customer: string;
  table: number;
  status: "Pending" | "Preparing" | "Ready" | "Served";

  items: {
    id: number;
    name: string;
    qty: number;
    price: number;
  }[];
};

export type BillItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

export type Bill = {
  id: number;
  customer: string;
  table: number | string;
  items: any[];
  subtotal: number;
  gst: number;
  total: number;
  paidAt: string;
};