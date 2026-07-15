import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../config/db.js";

export async function login(req, res) {
  try {
    const { correo, password } = req.body;
    if (!correo || !password) {
      return res.status(400).json({ mensaje: "Correo y contraseña son obligatorios." });
    }
    const [filas] = await pool.query(
      "SELECT id_usuario AS id, nombre, correo, password, rol FROM usuarios WHERE correo = ? AND activo = 1 LIMIT 1",
      [correo.trim().toLowerCase()]
    );
    const usuario = filas[0];
    if (!usuario || !(await bcrypt.compare(password, usuario.password))) {
      return res.status(401).json({ mensaje: "Correo o contraseña incorrectos." });
    }
    const token = jwt.sign(
      { id: usuario.id, correo: usuario.correo, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );
    delete usuario.password;
    res.json({ usuario, token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "No fue posible iniciar sesión." });
  }
}
