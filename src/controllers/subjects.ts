import type { Request, Response } from "express";
import db from "../db";
import { department, subject } from "../db/schemas";
import { eq } from "drizzle-orm";

export const getSubjects = async (req: Request, res: Response) => {
  try {
    const subjects = await db
      .select()
      .from(subject)
      .leftJoin(department, eq(subject.departmentId, department.id));

    res.status(200).json({ data: subjects });
  } catch (error: any) {
    console.log(error.message);

    res
      .status(500)
      .json({ message: "An error occurred while fetching subjects." });
  }
};
