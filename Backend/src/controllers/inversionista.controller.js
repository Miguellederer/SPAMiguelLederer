const pool = require("../config/db");

const crearInversionista = async (req, res) => {
  const { nombre, apellido, inversion } = req.body;

  if (!nombre || !apellido || !inversion || inversion <= 0) {
    return res.status(400).json({ message: "Datos inválidos" });
  }

  await pool.query(
    "INSERT INTO inversionista(nombre, apellido, inversion) VALUES ($1,$2,$3)",
    [nombre, apellido, inversion],
  );

  res.status(201).json({ message: "Inversionista registrado" });
};

const listarInversionistas = async (req, res) => {
  const result = await pool.query("SELECT * FROM inversionista");
  res.json(result.rows);
};

module.exports = {
  crearInversionista,
  listarInversionistas,
};
