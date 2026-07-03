import { Request, Response } from "express";
import Order from "../models/Order";

export const getOrders = async (
  req: Request,
  res: Response
) => {
  try {
    const orders = await Order.find();

    res.json(orders);
  } catch {
    res.status(500).json({
      message: "Failed to fetch orders",
    });
  }
};

export const addOrder = async (
  req: Request,
  res: Response
) => {
  try {
    const order = await Order.create(req.body);

    res.status(201).json(order);
  } catch {
    res.status(500).json({
      message: "Failed to add order",
    });
  }
};

export const updateOrder = async (
  req: Request,
  res: Response
) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    res.json(order);
  } catch {
    res.status(500).json({
      message: "Failed to update order",
    });
  }
};

export const deleteOrder = async (
  req: Request,
  res: Response
) => {
  try {
    await Order.findByIdAndDelete(req.params.id);

    res.json({
      message: "Order deleted",
    });
  } catch {
    res.status(500).json({
      message: "Failed to delete order",
    });
  }
};