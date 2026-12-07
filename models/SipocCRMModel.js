const connection = require("./../database/sipoc");

const SipocCRMModel = () => {};

// Corregido: cambiados a SecoplaAxisModel
SipocCRMModel.getListaClientesSipoc = async () => {
  const query = `
    SELECT
      *
    FROM tblclients
    where active = 1
  `;
  return await connection.runQuery(query);
};

SipocCRMModel.getContratosPorSubsidiaria = async (id_subsidiary) => {
  const query = `
    SELECT 
      co.contract_type, 
      ct.name, 
      co.subject, 
      COUNT(co.description) AS all_services 
    FROM tblcontracts co 
    INNER JOIN tblcontracts_types ct ON co.contract_type = ct.id 
    WHERE co.id_subsidiary = ? 
      AND co.contract_type IS NOT NULL 
    GROUP BY co.contract_type, ct.name, co.subject
  `;
  return await connection.runQuery(query, [id_subsidiary]);
};


SipocCRMModel.getAreasRnpPorSubsidiaria = async (id_subsidiary) => {
  if (!id_subsidiary) {
    return [];
  }

  const query = `
    SELECT 
      co.id,
      co.content,
      co.description,
      co.subject,
      co.client,
      co.id_subsidiary,
      co.area,
      co.contract_type,
      co.hash,
      co.id_hh,
      co.used,
      co.id_kepler
    FROM tblcontracts co
    INNER JOIN tblcontracts_types ct ON co.contract_type = ct.id
    WHERE co.id_subsidiary = ?
      AND (ct.name LIKE '%RNP%' OR co.subject LIKE '%RNP%')
  `;

  return await connection.runQuery(query, [id_subsidiary]);
};




module.exports = SipocCRMModel;