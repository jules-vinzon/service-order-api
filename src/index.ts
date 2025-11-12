import express from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes";
import projectRoutes from "./routes/projectRoutes";
import serviceOrderRoutes from "./routes/serviceOrderRoutes";

dotenv.config();

const app = express();
app.use(express.json());

app.use("/api/users", userRoutes);

app.use("/api/projects", projectRoutes);
app.use("/api/service-orders", serviceOrderRoutes);

app.post("/test", (req, res) => {
  console.log("Test route hit", req.body);
  res.json({ message: "Test route works" });
});


const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
