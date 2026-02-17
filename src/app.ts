import "dotenv/config";
import express from "express";
import subjectsRoute from "./routes/subjects";
const app = express();

app.use("/api/subjects", subjectsRoute);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
