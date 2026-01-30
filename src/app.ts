import express from "express";
import cors from "cors";
import healthRoute from "./routes/health/health.route";

const app = express();

app.use(cors());
app.use(express.json());

//Routes
app.use("/api",healthRoute);

export default app;
