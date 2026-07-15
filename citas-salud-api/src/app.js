import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import pacientesRoutes from "./routes/pacientesRoutes.js";

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));
app.get("/api", (_req, res) => res.json({ servicio: "API Citas Salud", estado: "activo" }));
app.use("/api/auth", authRoutes);
app.use("/api/pacientes", pacientesRoutes);
app.use((_req, res) => res.status(404).json({ mensaje: "Ruta no encontrada." }));
export default app;
