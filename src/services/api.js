
const API_URL = "https://castellari-imoveis.onrender.com";

// ==========================================
// LISTAR IMÓVEIS (PAGINADO + BUSCA)
// ==========================================

export async function buscarImoveisPaginado(
  pagina = 1,
  limite = 6,
  busca = ""
) {
  const params = new URLSearchParams({
    pagina: String(pagina),
    limite: String(limite),
  });

  if (busca.trim()) {
    params.set("busca", busca.trim());
  }

  const resposta = await fetch(
    `${API_URL}/imoveis?${params.toString()}`
  );

  if (!resposta.ok) {
    throw new Error("Não foi possível buscar os imóveis.");
  }

  return resposta.json();
}

// ==========================================
// LISTAR IMÓVEIS (ARRAY SIMPLES)
// Para home e admin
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
