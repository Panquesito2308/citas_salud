import jwt from "jsonwebtoken";

export function verificarToken(req, res, next) {
  const encabezado = req.headers.authorization;
  const token = encabezado?.startsWith("Bearer ") ? encabezado.slice(7) : null;
  if (!token) return res.status(401).json({ mensaje: "Token requerido." });
  try {
    req.usuario = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ mensaje: "Token inválido o vencido." });
  }
}
