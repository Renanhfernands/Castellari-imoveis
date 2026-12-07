const API_URL = "https://castellari-imoveis.onrender.com";

// ==========================================
// LISTAR IMÓVEIS (PAGINADO) - usado em /imoveis
// Retorna { data, total, pagina, totalPaginas }
// ==========================================

export async function buscarImoveisPaginado(pagina = 1, limite = 6) {
  const resposta = await fetch(
    `${API_URL}/imoveis?pagina=${pagina}&limite=${limite}`
  );

  if (!resposta.ok) {
    throw new Error("Não foi possível buscar os imóveis.");
  }

  return resposta.json();
}

// ==========================================
// LISTAR IMÓVEIS (ARRAY SIMPLES)
// Para telas antigas (home, admin) que esperam só a lista
// ==========================================

export async function buscarImoveis(limite = 24) {
  const resposta = await buscarImoveisPaginado(1, limite);

  return Array.isArray(resposta) ? resposta : resposta.data;
}

// ==========================================
// BUSCAR UM IMÓVEL
// ==========================================

export async function buscarImovel(id) {
  const resposta = await fetch(`${API_URL}/imoveis/${id}`);

  if (!resposta.ok) {
    throw new Error("Não foi possível buscar o imóvel.");
  }

  return resposta.json();
}