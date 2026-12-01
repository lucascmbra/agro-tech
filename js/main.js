let botaoMenu = document.querySelector(".menu-toggle");
let menu = document.getElementById("menu-principal");

if (botaoMenu && menu) {
    function abrirMenu(aberto) {
        botaoMenu.setAttribute("aria-expanded", String(aberto));
        botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
        menu.classList.toggle("is-open", aberto);
    }
    botaoMenu.addEventListener("click", function () {
        abrirMenu(botaoMenu.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape" && menu.classList.contains("is-open")) {
            abrirMenu(false);
            botaoMenu.focus();
        }
    });
    window.addEventListener("resize", function () {
        if (window.innerWidth > 760) {
            abrirMenu(false);
        }
    });
}

function mostrarMensagem(elemento, mensagem, erro) {
    if (!elemento) {
        return;
    }
    elemento.textContent = mensagem;
    elemento.classList.toggle("is-error", !!erro);
    elemento.classList.remove("is-visible");
    void elemento.offsetWidth;
    elemento.classList.add("is-visible");
}

function mostrarErro(campo, mensagem) {
    let grupo = campo.closest(".field");
    if (!grupo) {
        return;
    }
    let aviso = grupo.querySelector(".field-error");
    grupo.classList.toggle("has-error", !!mensagem);
    campo.setAttribute("aria-invalid", mensagem ? "true" : "false");
    if (aviso) {
        aviso.textContent = mensagem || "";
    }
}

function validarFormulario(formulario) {
    formulario.addEventListener(
        "invalid",
        function (evento) {
            evento.preventDefault();
            mostrarErro(evento.target, evento.target.validationMessage);
        },
        true
    );
    formulario.addEventListener("input", function (evento) {
        if (evento.target.validity && evento.target.validity.valid) {
            mostrarErro(evento.target, "");
        }
    });
    formulario.addEventListener("change", function (evento) {
        if (evento.target.validity && evento.target.validity.valid) {
            mostrarErro(evento.target, "");
        }
    });
}

function focarCampoInvalido(formulario) {
    let primeiroCampo = formulario.querySelector(":invalid");
    if (primeiroCampo) {
        primeiroCampo.focus();
    }
}

function limparTexto(valor) {
    return String(valor).replace(/[<>&"]/g, "");
}

let formPlanejamento = document.getElementById("form-planejamento");
if (formPlanejamento) {
    validarFormulario(formPlanejamento);
    let mensagemPlanejamento = document.getElementById("feedback-planejamento");

    formPlanejamento.addEventListener("submit", function (evento) {
        evento.preventDefault();
        if (!formPlanejamento.checkValidity()) {
            focarCampoInvalido(formPlanejamento);
            return;
        }
        let cultura = formPlanejamento.cultura.options[formPlanejamento.cultura.selectedIndex].text;
        let area = Number(formPlanejamento.area.value).toLocaleString("pt-BR");
        let localizacao = limparTexto(formPlanejamento.localizacao.value.trim());
        mostrarMensagem(
            mensagemPlanejamento,
            "Planejamento gerado para " + cultura + ", área de " + area +
                " ha, em " + localizacao + "."
        );
    });
}

let formObservacoes = document.getElementById("form-observacoes");
if (formObservacoes) {
    let campoObservacao = document.getElementById("observacao");
    let mensagemObservacoes = document.getElementById("feedback-observacoes");
    let listaObservacoes = document.getElementById("lista-observacoes");

    let avisoVazio = document.getElementById("observacoes-vazio");
    let chaveHistorico = "agrotech.observacoes.v1";
    let observacoes = [];

    try {
        let salvas = JSON.parse(localStorage.getItem(chaveHistorico) || "[]");
        if (Array.isArray(salvas)) {
            observacoes = salvas.filter(function (registro) {
                return registro && typeof registro.texto === "string" &&
                    registro.texto.trim().length > 0 && registro.texto.length <= 500 &&
                    typeof registro.data === "string" && !Number.isNaN(Date.parse(registro.data));
            });
        }
    } catch {
        mostrarMensagem(mensagemObservacoes, "Não foi possível carregar o histórico. Novos registros ficarão nesta página se o armazenamento estiver indisponível.", true);
    }

    function salvarObservacoes() {
        try {
            localStorage.setItem(chaveHistorico, JSON.stringify(observacoes));
            return true;
        } catch {
            return false;
        }
    }

    function renderizarObservacoes() {
        listaObservacoes.replaceChildren();
        avisoVazio.hidden = observacoes.length > 0;
        observacoes.forEach(function (registro, indice) {
            let item = document.createElement("li");
            let horario = document.createElement("time");
            horario.dateTime = registro.data;
            horario.textContent = new Date(registro.data).toLocaleString("pt-BR");
            let botaoExcluir = document.createElement("button");
            botaoExcluir.type = "button";
            botaoExcluir.className = "btn-delete";
            botaoExcluir.textContent = "Excluir observação";
            botaoExcluir.setAttribute("aria-label", "Excluir observação de " + horario.textContent);
            botaoExcluir.addEventListener("click", function () {
                observacoes.splice(indice, 1);
                let salvo = salvarObservacoes();
                renderizarObservacoes();
                let botoes = listaObservacoes.querySelectorAll("button");
                (botoes[Math.min(indice, botoes.length - 1)] || campoObservacao).focus();
                mostrarMensagem(mensagemObservacoes, salvo ? "Observação excluída do histórico." :
                    "Observação removida desta página. Não foi possível atualizar o histórico salvo no navegador.", !salvo);
            });
            item.append(horario, document.createTextNode(registro.texto), botaoExcluir);
            listaObservacoes.appendChild(item);
        });
    }

    renderizarObservacoes();
    formObservacoes.addEventListener("submit", function (evento) {
        evento.preventDefault();
        let texto = campoObservacao.value.trim();
        if (!texto || campoObservacao.value.length > 500) {
            mostrarErro(campoObservacao, !texto ? "Escreva uma observação antes de registrar." : "Use no máximo 500 caracteres.");
            mostrarMensagem(mensagemObservacoes, "Revise a observação antes de registrar.", true);
            campoObservacao.focus();
            return;
        }
        mostrarErro(campoObservacao, "");
        observacoes.unshift({ texto: texto, data: new Date().toISOString() });
        let salvo = salvarObservacoes();
        renderizarObservacoes();
        campoObservacao.value = "";
        campoObservacao.focus();
        mostrarMensagem(mensagemObservacoes, salvo ? "Observação salva! Ela continuará disponível ao recarregar neste navegador." :
            "Observação registrada somente nesta página. O armazenamento do navegador está indisponível.", !salvo);
    });

    campoObservacao.addEventListener("input", function () {
        if (campoObservacao.value.trim() && campoObservacao.value.length <= 500) {
            mostrarErro(campoObservacao, "");
        }
    });
}

let botaoAnalise = document.getElementById("btn-nova-analise");
if (botaoAnalise) {
    let exemplos = [
        {
            classe: "",
            titulo: "Sua plantação está saudável!",
            texto: "Continue monitorando as condições para manter uma boa produção.",
            dicas: ["Mantenha a umidade do solo adequada.", "Fique atento a possíveis pragas."]
        },
        {
            classe: "is-warn",
            titulo: "Atenção à umidade do solo",
            texto: "A umidade parece abaixo do ideal. Verifique a necessidade de irrigação.",
            dicas: ["Observe o solo no início da manhã.", "Use a água de forma consciente, sem desperdício."]
        },
        {
            classe: "is-alert",
            titulo: "Observe sinais de pragas",
            texto: "Folhas com manchas podem merecer uma inspeção mais atenta.",
            dicas: ["Inspecione as folhas com frequência.", "Registre o que observar e busque apoio técnico local."]
        }
    ];
    let indice = 0;
    let cartao = document.getElementById("status-card");
    let tituloCartao = document.getElementById("status-titulo");
    let textoCartao = document.getElementById("status-texto");
    let listaDicas = document.getElementById("lista-dicas");
    let mensagemAnalise = document.getElementById("feedback-analise");

    botaoAnalise.addEventListener("click", function () {
        indice = (indice + 1) % exemplos.length;
        let exemplo = exemplos[indice];
        cartao.className = "status-card " + exemplo.classe;
        tituloCartao.textContent = exemplo.titulo;
        textoCartao.textContent = exemplo.texto;
        listaDicas.innerHTML = "";
        exemplo.dicas.forEach(function (dica) {
            let item = document.createElement("li");
            item.textContent = dica;
            listaDicas.appendChild(item);
        });
        mostrarMensagem(mensagemAnalise, "Recomendações atualizadas.");
    });
}

let formContato = document.getElementById("form-contato");
if (formContato) {
    // JavaScript apresenta erros consistentes; sem ele, mantém-se a validação HTML.
    formContato.noValidate = true;
    let mensagemContato = document.getElementById("feedback-contato");
    let contador = document.getElementById("mensagem-contador");
    let campos = Array.from(formContato.querySelectorAll("input, select, textarea"));
    let camposVisitados = new Set();

    function erroContato(campo) {
        let valor = campo.value.trim();
        if (!valor) {
            return {
                nome: "Informe seu nome completo.",
                email: "Informe seu e-mail.",
                assunto: "Selecione um assunto.",
                mensagem: "Escreva a descrição da mensagem."
            }[campo.name];
        }
        if (campo.name === "nome") {
            let partes = valor.normalize("NFC").split(/\s+/u);
            let palavra = /^\p{L}[\p{L}\p{M}]*(?:[-'’]\p{L}[\p{L}\p{M}]*)*$/u;
            let letras = function (parte) { return (parte.match(/\p{L}/gu) || []).length; };
            if (partes.length < 2) return "Informe também seu sobrenome.";
            if (!partes.every(function (parte) { return palavra.test(parte); })) {
                return "Use apenas letras no nome e sobrenome; hífens e apóstrofos são permitidos.";
            }
            if (letras(partes[0]) < 2 || letras(partes[partes.length - 1]) < 2) {
                return "O nome e o sobrenome devem ter ao menos duas letras cada.";
            }
        }
        if (campo.name === "email" &&
            (campo.validity.typeMismatch || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/u.test(valor))) {
            return "Informe um e-mail válido, como nome@exemplo.com.";
        }
        if (campo.maxLength > 0 && campo.value.length > campo.maxLength) {
            return "Use no máximo " + campo.maxLength + " caracteres.";
        }
        return "";
    }

    function validarCampoContato(campo) {
        let erro = erroContato(campo);
        campo.setCustomValidity(erro);
        mostrarErro(campo, erro);
        return !erro;
    }

    function atualizarContador() {
        contador.textContent = formContato.mensagem.value.length + " de 500 caracteres";
    }

    campos.forEach(function (campo) {
        campo.addEventListener("blur", function () {
            camposVisitados.add(campo);
            validarCampoContato(campo);
        });
        function aoEditar() {
            mensagemContato.classList.remove("is-visible");
            if (camposVisitados.has(campo)) validarCampoContato(campo);
            atualizarContador();
        }
        campo.addEventListener("input", aoEditar);
        campo.addEventListener("change", aoEditar);
    });

    formContato.addEventListener("submit", function (evento) {
        evento.preventDefault();
        let valido = true;
        campos.forEach(function (campo) {
            camposVisitados.add(campo);
            if (!validarCampoContato(campo)) valido = false;
        });
        if (!valido) {
            mostrarMensagem(mensagemContato, "Revise os campos destacados antes de enviar.", true);
            focarCampoInvalido(formContato);
            return;
        }
        let nome = formContato.nome.value.trim().split(/\s+/u)[0];
        mostrarMensagem(mensagemContato,
            "Obrigado, " + nome + "! Demonstração concluída. Nenhuma mensagem foi enviada.");
        formContato.reset();
        camposVisitados.clear();
        campos.forEach(function (campo) {
            campo.setCustomValidity("");
            mostrarErro(campo, "");
        });
        atualizarContador();
        formContato.nome.focus();
    });
    atualizarContador();
}

let caixaVideo = document.querySelector(".video-box");
if (caixaVideo) {
    let video = caixaVideo.querySelector(".video-player");
    let capa = caixaVideo.querySelector(".video-cover");
    capa.addEventListener("click", function () {
        if (window.location.protocol !== "http:" && window.location.protocol !== "https:") {
            window.open("https://www.youtube.com/watch?v=Vml3t3xXNSY", "_blank", "noopener,noreferrer");
            return;
        }
        let urlVideo = new URL(video.getAttribute("data-src"));
        urlVideo.searchParams.set("origin", window.location.origin);
        video.src = urlVideo.toString();
        video.removeAttribute("tabindex");
        caixaVideo.classList.add("is-playing");
        video.focus();
    });
}
