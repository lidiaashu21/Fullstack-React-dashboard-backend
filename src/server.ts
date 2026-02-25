import express from "express";
import cors from "cors";
import userRoutes from "./users/user.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);

app.get("/api/health", (req, res) => {
  res.json({ message: "API running" });
});

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
