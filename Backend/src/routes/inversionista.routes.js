const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");
const {
  crearInversionista,
  listarInversionistas,
} = require("../controllers/inversionista.controller");

router.post("/", auth, crearInversionista);
router.get("/", auth, listarInversionistas); 

module.exports = router;
