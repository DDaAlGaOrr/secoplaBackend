const express = require("express");
const router = express.Router();
const SipocCRMController = require("./../controllers/SipocCRMController");

// Ruta para obtener todo el staff
router.get("/getListaClientesSipoc", SipocCRMController.getListaClientesSipoc);
// Ruta para obtener los contratos
router.post("/getContratosPorSubsidiaria", SipocCRMController.getContratosPorSubsidiaria);
// Ruta para obtener los contratos uno por uno de cada cliente solo RNP
router.post("/getAreasRnpPorSubsidiaria", SipocCRMController.getAreasRnpPorSubsidiaria);

module.exports = router;