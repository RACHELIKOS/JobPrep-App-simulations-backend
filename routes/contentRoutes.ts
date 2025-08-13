import express from "express";
import { getAllContents, createContent, deleteContent } from "../controllers/contentController";

const router = express.Router();

router.get("/", getAllContents);
router.post("/", createContent);
router.delete("/:id", deleteContent);

export default router;
