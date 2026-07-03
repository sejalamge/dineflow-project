import mongoose, { Schema, Document } from "mongoose";

export interface IOrder extends Document {
  customer: string;
  table: number;
  items: {
    name: string;
    qty: number;
    price: number;
  }[];
  status: string;
}

const orderSchema = new Schema(
  {
    customer: {
      type: String,
      required: true,
    },

    table: {
      type: Number,
      required: true,
    },

    items: [
      {
        name: String,
        qty: Number,
        price: Number,
      },
    ],

    status: {
      type: String,
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IOrder>(
  "Order",
  orderSchema
);