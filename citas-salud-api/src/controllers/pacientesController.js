import { pool } from "../config/db.js";

const camposValidos = ({ nombre, telefono, correo, edad, sexo }) => {
  if (!nombre?.trim() || !telefono?.trim() || !correo?.trim() || edad === "" || edad == null || !sexo) return false;
  const numeroEdad = Number(edad);
  return Number.isInteger(numeroEdad) && numeroEdad >= 0 && numeroEdad <= 120;
};

export async function listar(req, res) {
  try {
    const [filas] = await pool.query(
      "SELECT id_paciente AS id, nombre, telefono, correo, edad, sexo FROM pacientes ORDER BY id_paciente DESC"
    );
    res.json(filas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "No fue posible consultar pacientes." });
  }
}

export async function crear(req, res) {
  try {
    if (!camposValidos(req.body)) return res.status(400).json({ mensaje: "Revisa los datos del paciente." });
    const { nombre, telefono, correo, edad, sexo } = req.body;
    const [resultado] = await pool.query(
      "INSERT INTO pacientes (nombre, telefono, correo, edad, sexo) VALUES (?, ?, ?, ?, ?)",
      [nombre.trim(), telefono.trim(), correo.trim().toLowerCase(), Number(edad), sexo]
    );
    res.status(201).json({ id: resultado.insertId, nombre: nombre.trim(), telefono: telefono.trim(), correo: correo.trim().toLowerCase(), edad: Number(edad), sexo });
  } catch (error) {
    console.error(error);
    if (error.code === "ER_DUP_ENTRY") return res.status(409).json({ mensaje: "El correo ya está registrado." });
    res.status(500).json({ mensaje: "No fue posible registrar el paciente." });
  }
}

export async function actualizar(req, res) {
  try {
    if (!camposValidos(req.body)) return res.status(400).json({ mensaje: "Revisa los datos del paciente." });
    const id = Number(req.params.id);
    const { nombre, telefono, correo, edad, sexo } = req.body;
    const [resultado] = await pool.query(
      "UPDATE pacientes SET nombre=?, telefono=?, correo=?, edad=?, sexo=? WHERE id_paciente=?",
      [nombre.trim(), telefono.trim(), correo.trim().toLowerCase(), Number(edad), sexo, id]
    );
    if (!resultado.affectedRows) return res.status(404).json({ mensaje: "Paciente no encontrado." });
    res.json({ id, nombre: nombre.trim(), telefono: telefono.trim(), correo: correo.trim().toLowerCase(), edad: Number(edad), sexo });
  } catch (error) {
    console.error(error);
    if (error.code === "ER_DUP_ENTRY") return res.status(409).json({ mensaje: "El correo ya está registrado." });
    res.status(500).json({ mensaje: "No fue posible actualizar el paciente." });
  }
}

export async function eliminar(req, res) {
  try {
    const [resultado] = await pool.query("DELETE FROM pacientes WHERE id_paciente = ?", [Number(req.params.id)]);
    if (!resultado.affectedRows) return res.status(404).json({ mensaje: "Paciente no encontrado." });
    res.status(204).end();
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "No fue posible eliminar el paciente." });
  }
}
