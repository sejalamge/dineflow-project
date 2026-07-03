import { Request, Response } from "express";
import Menu from "../models/Menu";

// GET all menu items
export const getMenu = async (req: Request, res: Response) => {
  try {
    const menu = await Menu.find();
    res.status(200).json(menu);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch menu" });
  }
};

// ADD menu item
export const addMenu = async (req: Request, res: Response) => {
  console.log("🔥 POST HIT");
  console.log("BODY:", req.body);

  try {
    const item = await Menu.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Failed" });
  }
};

// UPDATE menu item
export const updateMenu = async (req: Request, res: Response) => {
  try {
    const updated = await Menu.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: "Failed to update menu" });
  }
};

// DELETE menu item
export const deleteMenu = async (req: Request, res: Response) => {
  try {
    await Menu.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete menu" });
  }
};