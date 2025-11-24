function formatarData(dataString) {
  const d = new Date(dataString);
  
  if (isNaN(d)) return dataString; // evita erro caso venha data inválida

  const dia = String(d.getDate()).padStart(2, '0');
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  const ano = d.getFullYear();

  return `${dia}/${mes}/${ano}`;
}

module.exports = formatarData;