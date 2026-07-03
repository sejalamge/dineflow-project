import mongoose, { Schema, Document } from "mongoose";

export interface IMenu extends Document {
  name: string;
  category: string;
  price: number;
  available: boolean;
}

const menuSchema = new Schema<IMenu>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
    },
    available: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Menu = mongoose.model<IMenu>("Menu", menuSchema);

export default Menu;