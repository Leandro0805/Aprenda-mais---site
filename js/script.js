
const botaoMenu = document.querySelector(".menu-toggle");
const navegacao = document.querySelector(".navegacao");

function fecharMenu() {
    navegacao.classList.remove("ativo");

    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.setAttribute("aria-label", "Abrir menu");
}

botaoMenu.addEventListener("click", () => {
    const menuAberto = navegacao.classList.toggle("ativo");

    botaoMenu.setAttribute("aria-expanded", String(menuAberto));

    botaoMenu.setAttribute(
        "aria-label",
        menuAberto ? "Fechar menu" : "Abrir menu"
    );
});

const linksMenu = document.querySelectorAll(".menu-lista a");

linksMenu.forEach((link) => {
    link.addEventListener("click", fecharMenu);
});

document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" &&
        navegacao.classList.contains("ativo")) {

        fecharMenu();
        botaoMenu.focus();
    }
});


// =========================
// FILTROS DO MOMENTO CULTURAL
// =========================

const grupoFiltros = document.querySelector(".filtros-culturais");

const cardsCulturais = document.querySelectorAll(
    ".cultural-card[data-tipo]"
);

const resultadoFiltro = document.querySelector("#resultado-filtro");

if (grupoFiltros && cardsCulturais.length > 0) {

    const botoesFiltro = grupoFiltros.querySelectorAll(
        ".filtro-botao"
    );

    // Exibe os controles quando o JavaScript está disponível
    grupoFiltros.hidden = false;

    botoesFiltro.forEach((botao) => {

        botao.addEventListener("click", () => {

            const filtroSelecionado = botao.dataset.filtro;

            // Atualiza o botão selecionado
            botoesFiltro.forEach((item) => {

                const selecionado =
                    item.dataset.filtro === filtroSelecionado;

                item.setAttribute(
                    "aria-pressed",
                    String(selecionado)
                );

            });

            let quantidadeVisivel = 0;

            // Filtra os cards
            cardsCulturais.forEach((card) => {

                const tipo = card.dataset.tipo;

                const exibir =
                    filtroSelecionado === "todos" ||
                    tipo === filtroSelecionado;

                card.hidden = !exibir;

                if (exibir) {
                    quantidadeVisivel++;
                }

            });

            // Informa o resultado aos leitores de tela
            if (resultadoFiltro) {

                resultadoFiltro.textContent =
                    `${quantidadeVisivel} recomendações exibidas.`;

            }

        });

    });

}


// =========================
// ANIMAÇÕES AO ROLAR A PÁGINA
// =========================

const movimentoReduzido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

const elementosParaRevelar = document.querySelectorAll(
    [
        ".quem-somos-introducao",
        ".quem-somos-cards",
        ".pilares-cabecalho",
        ".pilares-grid",
        ".atividades-cabecalho",
        ".cronograma",
        ".cultural-cabecalho",
        ".filtros-culturais",
        ".cultural-grid",
        ".cultural-encerramento"
    ].join(", ")
);

if (
    "IntersectionObserver" in window &&
    !movimentoReduzido.matches
) {

    const observador = new IntersectionObserver(
        (entradas, observer) => {

            entradas.forEach((entrada) => {

                if (entrada.isIntersecting) {

                    entrada.target.classList.add("visivel");

                    observer.unobserve(entrada.target);

                }

            });

        },
        {
            threshold: 0.08
        }
    );

    elementosParaRevelar.forEach((elemento) => {

        elemento.classList.add("revelar");

        observador.observe(elemento);

    });

}
