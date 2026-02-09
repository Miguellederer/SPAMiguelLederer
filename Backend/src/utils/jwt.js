const jwt = require("jsonwebtoken");


//metodo para generar un jwt y su payload minimo
//el token tiene una hora de vida
const generarToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });
};

module.exports = { generarToken };
