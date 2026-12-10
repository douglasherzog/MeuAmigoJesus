// MINIJOGOS - cenas montadas a partir de phases.js (interacao, dados, imagens.mapa)
// e "personagens vivos": Jesus narrador, personagens que se movem, comemoração.
// Carregado depois de interactions.js e game.js.

// ---------- Cena genérica a partir dos dados da fase ----------
function renderMinijogo(content, fase) {
    var d = fase.dados || {};
    var mapa = (fase.imagens && fase.imagens.mapa) || {};
    var alvos = d.alvos || d.sequencia || (d.alvo ? [d.alvo] : []);
    var html = '';
    Object.keys(mapa).forEach(function(id) {
        var cls = null;
        if (alvos.indexOf(id) >= 0) {
            if (fase.interacao === 'arrastar') cls = 'draggable';
            else if (fase.interacao === 'encontrar') cls = 'interactive-element hidden-pastor';
            else cls = 'interactive-element';
        } else if (id === d.destino) cls = 'destino-arrastar';
        else if (id === d.seguidor) cls = 'ator';
        if (cls) html += '<div class="' + cls + '" id="' + id + '"></div>';
    });
    content.innerHTML = html;

    if (fase.interacao === 'arrastar') bindArrastar(d.alvos, d.destino, fase);
    else if (fase.interacao === 'sequencia') bindSequencia(d.sequencia, fase);
    else if (fase.interacao === 'encontrar') bindEncontrar(d.alvos, fase);
    else if (fase.interacao === 'clicar-multi') bindClicarMulti(d.alvos, fase);
    else if (fase.interacao === 'clicar') bindClick(d.alvo, fase);
}

['anunciacao', 'nascimento', 'reismagos', 'templo', 'templo12', 'batismo'].forEach(function(c) {
    CENARIO_RENDERERS[c] = renderMinijogo;
});

// ---------- Seguidor: personagem que anda até cada alvo tocado ----------
function moverSeguidor(alvoEl) {
    var fase = FASES[estado.faseIndex];
    var d = (fase && fase.dados) || {};
    if (!d.seguidor) return;
    var ator = document.getElementById(d.seguidor);
    var content = document.getElementById('scene-content');
    if (!ator || !alvoEl || !content) return;
    var c = content.getBoundingClientRect();
    var a = ator.getBoundingClientRect();
    var t = alvoEl.getBoundingClientRect();
    var x = t.left + t.width / 2 - c.left - a.width / 2;
    x = Math.max(0, Math.min(c.width - a.width, x));
    ator.style.transition = 'left 1.1s ease-in-out, top 1.1s ease-in-out';
    ator.style.right = 'auto';
    ator.style.marginLeft = '0';
    ator.style.left = x + 'px';
    if (!d.soX) {
        var y = t.top + t.height / 2 - c.top - a.height / 2;
        ator.style.bottom = 'auto';
        ator.style.top = Math.max(0, Math.min(c.height - a.height, y)) + 'px';
    }
    ator.classList.remove('andando'); void ator.offsetWidth; ator.classList.add('andando');
}
(function() {
    var original = window.animarSequenciaOk;
    window.animarSequenciaOk = function(el, idx) {
        if (typeof original === 'function') original(el, idx);
        moverSeguidor(el);
    };
})();

// ---------- Jesus narrador ----------
function narrador() {
    var el = document.getElementById('jesus-narrador');
    if (!el) {
        var balao = document.getElementById('speech-bubble');
        if (!balao || !balao.parentNode) return null;
        // coloca Jesus ao lado do balão de fala: é ele quem conta a história
        var linha = document.createElement('div');
        linha.className = 'fala-linha';
        balao.parentNode.insertBefore(linha, balao);
        el = document.createElement('div');
        el.id = 'jesus-narrador';
        el.innerHTML = '<img src="assets/personagens/jesus-guia.svg" alt="Jesus" draggable="false">';
        linha.appendChild(el);
        linha.appendChild(balao);
    }
    return el;
}

function atualizarNarrador(fase) {
    var el = narrador();
    if (!el) return;
    var mostrar = estado.etapa <= 2 && !document.body.classList.contains('quiz-revisao');
    el.classList.toggle('visivel', mostrar);
    el.classList.remove('comemora');
    if (mostrar) { el.classList.remove('chegando'); void el.offsetWidth; el.classList.add('chegando'); }
}

(function() {
    var mostrarOriginal = window.mostrarEtapa;
    window.mostrarEtapa = function(fase) {
        mostrarOriginal(fase);
        atualizarNarrador(fase);
        if (typeof iniciarAmbiente === 'function') {
            if (estado.etapa <= 2) iniciarAmbiente(fase.cenario); else pararAmbiente();
        }
    };
    var executarOriginal = window.executarInteracao;
    window.executarInteracao = function(fase) {
        executarOriginal(fase);
        var el = document.getElementById('jesus-narrador');
        if (el) { el.classList.remove('comemora'); void el.offsetWidth; el.classList.add('comemora'); }
    };
    var telaOriginal = window.atualizarTela;
    window.atualizarTela = function() {
        telaOriginal.apply(this, arguments);
        var el = document.getElementById('jesus-narrador');
        if (el) el.classList.remove('visivel');
    };
})();
