const pool = require("../config/db");
const bcrypt = require("bcrypt");
const { generarToken } = require("../utils/jwt");

const login = async (req, res) => {
  const { usuario, password } = req.body;

  if (!usuario || !password) {
    return res.status(400).json({ message: "Datos incompletos" });
  }

  const result = await pool.query("SELECT * FROM usuario WHERE usuario = $1", [
    usuario,
  ]);

  if (result.rows.length === 0) {
    return res.status(401).json({ message: "Credenciales incorrectas" });
  }

  const user = result.rows[0];
  const valid = await bcrypt.compare(password, user.password);

  if (!valid) {
    return res.status(401).json({ message: "Credenciales incorrectas" });
  }

  const token = generarToken({ id: user.id, usuario: user.usuario });
  res.json({ token });
};

module.exports = { login };
