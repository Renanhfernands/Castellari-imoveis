import "./Paginacao.css";

export default function Paginacao({ paginaAtual, totalPaginas, onChange }) {
  if (totalPaginas <= 1) return null;

  const inicio = Math.max(1, Math.min(paginaAtual - 2, totalPaginas - 4));
  const fim = Math.min(totalPaginas, inicio + 4);
  const paginas = [];
  for (let i = inicio; i <= fim; i++) paginas.push(i);

  return (
    <nav className="paginacao" aria-label="Paginação">
      <button
        type="button"
        onClick={() => onChange(paginaAtual - 1)}
        disabled={paginaAtual === 1}
        aria-label="Página anterior"
      >
        ‹
      </button>

      {inicio > 1 && (
        <>
          <button type="button" onClick={() => onChange(1)}>
            1
          </button>
          {inicio > 2 && <span className="paginacao-reticencias">…</span>}
        </>
      )}

      {paginas.map((p) => (
        <button
          type="button"
          key={p}
          className={p === paginaAtual ? "ativa" : ""}
          onClick={() => onChange(p)}
          aria-current={p === paginaAtual ? "page" : undefined}
        >
          {p}
        </button>
      ))}

      {fim < totalPaginas && (
        <>
          {fim < totalPaginas - 1 && (
            <span className="paginacao-reticencias">…</span>
          )}
          <button type="button" onClick={() => onChange(totalPaginas)}>
            {totalPaginas}
          </button>
        </>
      )}

      <button
        type="button"
        onClick={() => onChange(paginaAtual + 1)}
        disabled={paginaAtual === totalPaginas}
        aria-label="Próxima página"
      >
        ›
      </button>
    </nav>
  );
}