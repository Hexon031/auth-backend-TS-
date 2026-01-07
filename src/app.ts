import express, { Application, Request, Response } from "express";
import authRoutes from "./routes/auth.routes";
import profileRoutes from "./routes/profile.routes";


// Create Express application
const app: Application = express();

// Middleware to parse JSON
app.use(express.json());
app.use("/api/profile", profileRoutes);

// Test route
app.get("/", (req: Request, res: Response) => {
  res.send("App configuration is working ✅");
});

// Register authentication routes
app.use("/api/auth", authRoutes);



export default app;
