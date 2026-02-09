const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const inversionistaRoutes = require("./routes/inversionista.routes");

const app = express(); // voy ya crear una instancia de express
app.use(cors()); //utilizo cors para permitir solicitudes http  de otros dominios
app.use(express.json());

app.use("/auth", authRoutes); // ruta 
app.use("/inversionista", inversionistaRoutes); //ruta

module.exports = app;
