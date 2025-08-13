import { Request, Response } from "express";
import Content from "../models/contentModel";

// טיפוס לפונקציית קונטרולר סטנדרטית
export const getAllContents = async (req: Request, res: Response): Promise<void> => {
  try {
    const contents = await Content.find();
    res.json(contents);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch content" });
  }
};

export const createContent = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, description, url } = req.body;
    if (!title) {
      res.status(400).json({ error: "Title is required" });
      return;
    }
    const newContent = new Content({ title, description, url });
    await newContent.save();
    res.status(201).json(newContent);
  } catch (err) {
    res.status(500).json({ error: "Failed to create content" });
  }
};

export const deleteContent = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const deleted = await Content.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ error: "Content not found" });
      return;
    }
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: "Invalid ID" });
  }
};
