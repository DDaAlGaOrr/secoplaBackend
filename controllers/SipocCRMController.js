const SipocCRMModel = require("./../models/SipocCRMModel");

const SipocCRMController = () => {};


SipocCRMController.getListaClientesSipoc = async (req, res) => {
  try {
    const data = await SipocCRMModel.getListaClientesSipoc();
    const response = {
      status: "success",
      data: data,
    };
    return res.status(200).json(response);
  } catch (error) {
    return res.status(500).json({ status: "error", message: error.message });
  }
};

SipocCRMController.getContratosPorSubsidiaria = async (req, res) => {
  try {
    // Lee id_subsidiary del body (JSON) o como respaldo de query/params
    const id_subsidiary = req.body.id_subsidiary || req.query.id_subsidiary || req.params.id_subsidiary;

    if (!id_subsidiary) {
      return res.status(400).json({
        status: "error",
        message: "El parámetro id_subsidiary es requerido",
      });
    }

    const data = await SipocCRMModel.getContratosPorSubsidiaria(id_subsidiary);
    const response = {
      status: "success",
      data: data,
    };
    return res.status(200).json(response);
  } catch (error) {
    return res.status(500).json({ status: "error", message: error.message });
  }
};


SipocCRMController.getAreasRnpPorSubsidiaria = async (req, res) => {
  try {
    // Lee id_subsidiary del body (JSON) o como respaldo de query/params
    const id_subsidiary = req.body.id_subsidiary || req.query.id_subsidiary || req.params.id_subsidiary;

    if (!id_subsidiary) {
      return res.status(400).json({
        status: "error",
        message: "El parámetro id_subsidiary es requerido",
      });
    }

    const data = await SipocCRMModel.getAreasRnpPorSubsidiaria(id_subsidiary);
    const response = {
      status: "success",
      data: data,
    };
    return res.status(200).json(response);
  } catch (error) {
    return res.status(500).json({ status: "error", message: error.message });
  }
};


module.exports = SipocCRMController;