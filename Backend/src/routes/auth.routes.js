const express = require("express");
const router = express.Router();
const { login } = require("../controllers/auth.controller");

router.post("/login", login); //ruta del endpoiunt

module.exports = router;
