
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "./Imoveis.css";
import { buscarImoveisPaginado } from "../../services/api";
import ImovelCard from "../../components/menu/ImovelCard/ImovelCard";
import Paginacao from "../../components/Paginacao/Paginacao";

const POR_PAGINA = 6;

function Imoveis() {
  const [searchParams, setSearchParams] = useSearchParams();
  const paginaAtual = Math.max(Number(searchParams.get("pagina")) || 1, 1);
  const termoBusca = searchParams.get("busca") || "";

  const [imoveis, setImoveis] = useState([]);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);
  const [busca, setBusca] = useState(termoBusca);

  // Mantém o campo sincronizado com a URL
  useEffect(() => {
    setBusca(termoBusca);
  }, [termoBusca]);

  // Aguarda 350ms após a digitação antes de pesquisar
  useEffect(() => {
    const timeout = setTimeout(() => {
      const novaBusca = busca.trim();

      const parametros = {
        pagina: "1",
      };

      if (novaBusca) {
        parametros.busca = novaBusca;
      }

      const buscaAtual = searchParams.get("busca") || "";
      const pagina = searchParams.get("pagina") || "1";

      if (buscaAtual !== novaBusca || pagina !== "1") {
        setSearchParams(parametros);
      }
    }, 350);

    return () => clearTimeout(timeout);
  }, [busca]);

  // Carrega imóveis com paginação e busca
  useEffect(() => {
    let ativo = true;

    async function carregarImoveis() {
      try {
        setCarregando(true);
        setErro(false);

        const resposta = await buscarImoveisPaginado(
          paginaAtual,
          POR_PAGINA,
          termoBusca
        );

        if (!ativo) return;

        if (Array.isArray(resposta)) {
          const resultados = termoBusca
            ? resposta.filter((imovel) =>
                (imovel.titulo || "")
                  .toLowerCase()
                  .includes(termoBusca.toLowerCase())
              )
            : resposta;

          const inicio = (paginaAtual - 1) * POR_PAGINA;

          setImoveis(
            resultados.slice(inicio, inicio + POR_PAGINA)
          );

          setTotalPaginas(
            Math.max(
              Math.ceil(resultados.length / POR_PAGINA),
              1
            )
          );
        } else {
          setImoveis(
            Array.isArray(resposta.data) ? resposta.data : []
          );

          setTotalPaginas(resposta.totalPaginas || 1);
        }
      } catch (error) {
        if (!ativo) return;

        console.error("Erro ao buscar imóveis:", error);
        setErro(true);
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarImoveis();

    window.scrollTo({ top: 0, behavior: "smooth" });

    return () => {
      ativo = false;
    };
  }, [paginaAtual, termoBusca]);

  function mudarPagina(novaPagina) {
    const parametros = {
      pagina: String(novaPagina),
    };

    if (termoBusca) {
      parametros.busca = termoBusca;
    }

    setSearchParams(parametros);
  }

  function limparBusca() {
    setBusca("");
  }

  function fecharMenu() {
    setMenuAberto(false);
  }

  return (
    <div className="imoveis-page">

      {/* HEADER */}

      <header className="imoveis-header">

        <Link
          to="/"
          className="logo"
          onClick={fecharMenu}
        >
          <svg
            className="logo-castelo"
            viewBox="0 0 100 100"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <g
              fill="none"
              stroke="#c9a45f"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M35 82V28H65V82" />
              <path d="M10 82V43H35V82" />
              <path d="M65 43V82H90V43" />

              <path d="M35 28V21H42V28H50V21H58V28H65" />
              <path d="M10 43V36H17V43H24V36H31V43H35" />
              <path d="M65 43V36H72V43H79V36H86V43H90" />

              <path d="M44 82V67C44 61 48 57 50 57C52 57 56 61 56 67V82" />
              <path d="M47 45V40C47 37 53 37 53 40V45" />

              <path d="M50 21V9" />
              <path d="M50 9H70L62 15L70 21H50" />

              <path d="M6 82H94" />
            </g>
          </svg>

          <span>CASTELLARI IMÓVEIS</span>
        </Link>

        {/* MENU MOBILE */}

        <button
          type="button"
          className={`mobile-menu-button ${
            menuAberto ? "active" : ""
          }`}
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label={
            menuAberto ? "Fechar menu" : "Abrir menu"
          }
          aria-expanded={menuAberto}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* NAVEGAÇÃO */}

        <nav className={menuAberto ? "menu-aberto" : ""}>

          <Link to="/" onClick={fecharMenu}>
            INÍCIO
          </Link>

          <Link to="/imoveis" onClick={fecharMenu}>
            IMÓVEIS
          </Link>

          <Link to="/#diferenciais" onClick={fecharMenu}>
            DIFERENCIAIS
          </Link>

          <Link to="/#processo" onClick={fecharMenu}>
            COMO FUNCIONA
          </Link>

          <Link
            to="/#contato"
            className="mobile-contact-link"
            onClick={fecharMenu}
          >
            FALE COM UM CONSULTOR
          </Link>

        </nav>

        {/* BOTÃO CONSULTOR */}

        <Link
          to="/#contato"
          className="imoveis-contact-button"
        >
          FALE COM UM CONSULTOR
        </Link>

      </header>

      {/* CONTEÚDO PRINCIPAL */}

      <main className="imoveis-content">

        <section className="imoveis-intro">

          <span className="eyebrow">
            PORTFÓLIO SELECIONADO
          </span>

          <h1>
            Imóveis que
            <br />
            <em>merecem</em> ser vividos.
          </h1>

          <p>
            Encontre uma seleção criteriosa de propriedades,
            escolhidas pela localização, arquitetura e potencial.
          </p>

          {/* BUSCA DE IMÓVEIS */}

          <div
            className="imoveis-search"
            style={{
              maxWidth: "600px",
              width: "100%",
              margin: "35px auto 0",
              position: "relative",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                border: "1px solid rgba(201,164,95,0.5)",
                borderRadius: "6px",
                padding: "0 18px",
                background: "#fff",
                minHeight: "56px",
                boxSizing: "border-box",
              }}
            >
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#c9a45f"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>

              <input
                type="search"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Buscar imóvel pelo nome..."
                aria-label="Buscar imóvel pelo nome"
                style={{
                  flex: 1,
                  minWidth: 0,
                  border: "none",
                  outline: "none",
                  background: "transparent",
                  fontSize: "15px",
                  color: "#333",
                  padding: "12px 0",
                }}
              />

              {busca && (
                <button
                  type="button"
                  onClick={limparBusca}
                  aria-label="Limpar busca"
                  style={{
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    color: "#777",
                    fontSize: "22px",
                    padding: "4px 8px",
                  }}
                >
                  ×
                </button>
              )}
            </div>
          </div>

        </section>

        {/* GRID DE IMÓVEIS */}

        <section className="imoveis-grid">

          {carregando && (
            <p className="imoveis-status">
              {termoBusca
                ? "Buscando imóveis..."
                : "Carregando imóveis..."}
            </p>
          )}

          {erro && (
            <p className="imoveis-status">
              Não foi possível carregar os imóveis.
            </p>
          )}

          {!carregando &&
            !erro &&
            imoveis.map((imovel) => (
              <ImovelCard
                key={imovel.id}
                imovel={imovel}
              />
            ))}

          {!carregando &&
            !erro &&
            imoveis.length === 0 && (
              <p className="imoveis-status">
                {termoBusca
                  ? `Nenhum imóvel encontrado para "${termoBusca}".`
                  : "Nenhum imóvel disponível no momento."}
              </p>
            )}

          {!carregando && !erro && (
            <Paginacao
              paginaAtual={paginaAtual}
              totalPaginas={totalPaginas}
              onChange={mudarPagina}
            />
          )}

        </section>

      </main>

      {/* FOOTER */}

      <footer className="imoveis-footer">

        <div className="footer-brand">

          <Link
            to="/"
            className="footer-logo"
          >
            <svg
              className="logo-castelo"
              viewBox="0 0 100 100"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <g
                fill="none"
                stroke="#c9a45f"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M35 82V28H65V82" />
                <path d="M10 82V43H35V82" />
                <path d="M65 43V82H90V43" />

                <path d="M35 28V21H42V28H50V21H58V28H65" />
                <path d="M10 43V36H17V43H24V36H31V43H35" />
                <path d="M65 43V36H72V43H79V36H86V43H90" />

                <path d="M44 82V67C44 61 48 57 50 57C52 57 56 61 56 67V82" />

                <path d="M47 45V40C47 37 53 37 53 40V45" />

                <path d="M50 21V9" />
                <path d="M50 9H70L62 15L70 21H50" />

                <path d="M6 82H94" />
              </g>
            </svg>

            <span>CASTELLARI IMÓVEIS</span>
          </Link>

          <p>
            Imóveis selecionados para quem valoriza
            localização, arquitetura e potencial.
          </p>

        </div>

        <div className="footer-links">

          <div>

            <span className="footer-title">
              NAVEGAÇÃO
            </span>

            <Link to="/">Início</Link>

            <Link to="/imoveis">Imóveis</Link>

            <Link to="/#diferenciais">Diferenciais</Link>

            <Link to="/#processo">Como funciona</Link>

          </div>

          <div>

            <span className="footer-title">
              CONTATO
            </span>

            <Link to="/#contato">
              Fale com um consultor
            </Link>

          </div>

        </div>

        <div className="footer-bottom">

          <span>
            © {new Date().getFullYear()} Castellari Imóveis
          </span>

          <span>
            Todos os direitos reservados.
          </span>

        </div>

      </footer>

    </div>
  );
}

export default Imoveis;
