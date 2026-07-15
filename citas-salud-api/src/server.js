import "dotenv/config";
import app from "./app.js";
import { pool } from "./config/db.js";

const PORT = Number(process.env.PORT || 3000);
if (!process.env.JWT_SECRET) {
  console.error("Falta JWT_SECRET en el archivo .env");
  process.exit(1);
}
try {
  await pool.query("SELECT 1");
  app.listen(PORT, () => console.log(`API Citas Salud: http://localhost:${PORT}/api`));
} catch (error) {
  console.error("No se pudo conectar con MySQL:", error.message);
  process.exit(1);
}
