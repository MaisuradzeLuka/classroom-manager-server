import express from "express";
import { getSubjects } from "../controllers/subjects";

const router = express.Router();

router.get("/", getSubjects);

export default router;
