// MINIJOGOS - cenas montadas a partir de phases.js (interacao, dados, imagens.mapa)
// e "personagens vivos": Jesus narrador, personagens que se movem, comemoração.
// Carregado depois de interactions.js e game.js.

// ---------- Cena genérica a partir dos dados da fase ----------
function renderMinijogo(content, fase) {
    var d = fase.dados || {};
    var mapa = (fase.imagens && fase.imagens.mapa) || {};
    var alvos = d.alvos || d.sequencia || (d.alvo ? [d.alvo] : []);
    if (fase.interacao === 'escolher') alvos = [d.certo].concat(d.errados || []);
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
    else if (fase.interacao === 'escolher') bindEscolher(d, fase);
    else if (fase.interacao === 'repetir') bindRepetir(d, fase);
}

function faseAtual() { return FASES[estado.faseIndex]; }
function elDaCena(id) { return document.getElementById(id) || document.getElementById('deco-' + id); }

// Troca o desenho de um personagem (ex.: criança triste -> feliz, água -> vinho)
function virarDesenho(el) {
    var d = (faseAtual() || {}).dados || {};
    var novo = d.virar && d.virar[el.id];
    var img = novo && el.querySelector('img');
    if (!img) return;
    img.classList.add('virando');
    setTimeout(function() { img.src = 'assets/personagens/' + novo + '.svg'; }, 180);
    setTimeout(function() { img.classList.remove('virando'); }, 420);
}

// Escolher: só a figura certa completa; a errada balança e Jesus dá a dica
function bindEscolher(d, fase) {
    setTimeout(function() {
        var certo = document.getElementById(d.certo);
        if (certo) certo.addEventListener('click', function() {
            if (falando) calarTudo();
            if (certo.classList.contains('done')) return;
            certo.classList.add('done');
            virarDesenho(certo);
            executarInteracao(fase);
        });
        (d.errados || []).forEach(function(id) {
            var el = document.getElementById(id);
            if (el) el.addEventListener('click', function() {
                if (falando) calarTudo();
                el.classList.remove('balanca-nao'); void el.offsetWidth; el.classList.add('balanca-nao');
                if (d.dica) falar(d.dica);
            });
        });
    }, 100);
}

// Repetir: tocar várias vezes no mesmo alvo (com contagem e efeitos)
var NUMEROS_FALADOS = ['Um!', 'Dois!', 'Três!', 'Quatro!', 'Cinco!', 'Seis!'];
function bindRepetir(d, fase) {
    estadoInteracao.total = d.vezes;
    estadoInteracao.progresso = 0;
    setTimeout(function() {
        var el = document.getElementById(d.alvo);
        if (!el) return;
        el.addEventListener('click', function() {
            if (estadoInteracao.progresso >= d.vezes) return;
            if (falando) calarTudo();
            estadoInteracao.progresso++;
            el.classList.remove('toque-pulo'); void el.offsetWidth; el.classList.add('toque-pulo');
            el.style.setProperty('--progresso', estadoInteracao.progresso / d.vezes);
            if (d.efeito === 'voar') voarComida(el, d);
            if (d.aproximarDe) aproximar(el, d.aproximarDe, estadoInteracao.progresso / d.vezes);
            atualizarProgressoInteracao();
            if (estadoInteracao.progresso >= d.vezes) {
                virarDesenho(el);
                el.classList.add('done');
                executarInteracao(fase);
            } else if (d.contar) {
                falar(NUMEROS_FALADOS[estadoInteracao.progresso - 1]);
            }
        });
    }, 100);
}

// Aproximar: a cada toque o alvo anda um pedaço até outro personagem (ex.: Zaqueu desce até Jesus)
function aproximar(el, destinoId, fracao) {
    var destino = elDaCena(destinoId), content = document.getElementById('scene-content');
    if (!destino || !content) return;
    if (!el._origem) { var r0 = el.getBoundingClientRect(); el._origem = { x: r0.left, y: r0.top }; }
    var c = content.getBoundingClientRect(), t = destino.getBoundingClientRect(), e = el.getBoundingClientRect();
    var fimX = t.right - e.width * 0.3, fimY = t.bottom - e.height;
    var x = el._origem.x + (fimX - el._origem.x) * fracao, y = el._origem.y + (fimY - el._origem.y) * fracao;
    el.style.transition = 'left .7s ease-in-out, top .7s ease-in-out';
    el.style.right = 'auto'; el.style.bottom = 'auto'; el.style.marginLeft = '0';
    el.style.left = Math.max(0, Math.min(c.width - e.width, x - c.left)) + 'px';
    el.style.top = Math.max(0, Math.min(c.height - e.height, y - c.top)) + 'px';
}

// Pousar: cada alvo tocado desce sobre a cabeça de um personagem (ex.: chamas do Pentecostes)
function pousarSobre(el, ids) {
    var content = document.getElementById('scene-content');
    var n = content ? content.querySelectorAll('.pousou').length : 0;
    var destino = elDaCena(ids[n % ids.length]);
    if (!destino || !content) return;
    el.classList.add('pousou');
    var c = content.getBoundingClientRect(), t = destino.getBoundingClientRect(), e = el.getBoundingClientRect();
    el.style.transition = 'left 1s ease-in-out, top 1s ease-in-out, transform .4s';
    el.style.right = 'auto'; el.style.bottom = 'auto'; el.style.marginLeft = '0';
    el.style.left = Math.max(0, t.left - c.left + t.width / 2 - e.width / 2) + 'px';
    el.style.top = Math.max(0, t.top - c.top - e.height * 0.55) + 'px';
    el.style.transform = 'scale(.7)';
}

// Comida que sai do cesto e voa até o povo
function voarComida(origem, d) {
    var content = document.getElementById('scene-content');
    var destinos = (d.voarPara || []).map(elDaCena).filter(Boolean);
    if (!content || !destinos.length) return;
    var c = content.getBoundingClientRect(), o = origem.getBoundingClientRect();
    var alvo = destinos[estadoInteracao.progresso % destinos.length].getBoundingClientRect();
    for (var i = 0; i < 2; i++) {
        var img = document.createElement('img');
        img.src = 'assets/personagens/' + (d.voarImg || 'last-bread') + '.svg';
        img.className = 'comida-voando';
        img.style.left = (o.left - c.left + o.width / 2 - 30) + 'px';
        img.style.top = (o.top - c.top + o.height / 3) + 'px';
        content.appendChild(img);
        (function(img, k) {
            requestAnimationFrame(function() { requestAnimationFrame(function() {
                img.style.left = (alvo.left - c.left + alvo.width * (0.3 + 0.4 * Math.random()) - 30) + 'px';
                img.style.top = (alvo.top - c.top + alvo.height * 0.2 + k * 10) + 'px';
                img.style.transform = 'scale(.6) rotate(' + (k ? 200 : -160) + 'deg)';
                img.style.opacity = '0.2';
            }); });
            setTimeout(function() { img.remove(); }, 1400);
        })(img, i);
    }
}

// Juntar: quem é tocado vai para perto de outro personagem (ex.: pescadores seguem Jesus)
function juntarPerto(el) {
    var d = (faseAtual() || {}).dados || {};
    var destino = d.juntarEm && elDaCena(d.juntarEm);
    var content = document.getElementById('scene-content');
    if (!destino || !content) return;
    var n = content.querySelectorAll('.juntou').length;
    el.classList.add('juntou');
    var c = content.getBoundingClientRect(), t = destino.getBoundingClientRect(), e = el.getBoundingClientRect();
    var x = t.right - c.left - e.width * 0.35 + n * e.width * 0.45;
    var yFim = t.bottom - c.top - e.height;
    if (d.juntarCentro) {   // vai para o meio do destino (ex.: corações que se juntam na cruz)
        x = t.left - c.left + t.width / 2 - e.width / 2 + (n - 1) * e.width * 0.3;
        yFim = t.top - c.top + t.height * 0.25 - e.height / 2 + (n % 2) * 12;
    }
    x = Math.max(0, Math.min(c.width - e.width, x));
    el.style.transition = 'left 1s ease-in-out, top 1s ease-in-out, transform .3s';
    el.style.right = 'auto'; el.style.marginLeft = '0'; el.style.bottom = 'auto';
    el.style.left = x + 'px';
    el.style.top = Math.max(0, yFim) + 'px';
    el.classList.remove('andando'); void el.offsetWidth; el.classList.add('andando');
}

(function() {
    var multiOriginal = window.animarClicarMulti;
    window.animarClicarMulti = function(el) {
        var d = (faseAtual() || {}).dados || {};
        if (d.pousarEm) pousarSobre(el, d.pousarEm);
        else if (d.juntarEm) juntarPerto(el);
        else if (d.seguidor) moverSeguidor(el);
        else if (typeof multiOriginal === 'function') multiOriginal(el);
        virarDesenho(el);
    };
    var arrastarOriginal = window.animarArrastarOk;
    window.animarArrastarOk = function(el, destino) {
        if (typeof arrastarOriginal === 'function') arrastarOriginal(el, destino);
        virarDesenho(el);
    };
})();

['anunciacao', 'nascimento', 'reismagos', 'templo', 'templo12', 'batismo',
 'deserto', 'pescadores', 'cana', 'monte', 'curaciego', 'paes', 'aguas',
 'semeador', 'zaqueu', 'bomsamaritano', 'jerusalem', 'ceia', 'getsemani', 'cruz',
 'ressurreicao', 'ascensao', 'promessa', 'espera', 'pentecostes', 'consolador', 'frutos'].forEach(function(c) {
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
        var fim = (fase.dados || {}).virarNoFim || {};
        Object.keys(fim).forEach(function(id) {
            var alvo = elDaCena(id), img = alvo && alvo.querySelector('img');
            if (!img) return;
            img.classList.add('virando');
            setTimeout(function() { img.src = 'assets/personagens/' + fim[id] + '.svg'; }, 180);
            setTimeout(function() { img.classList.remove('virando'); }, 420);
        });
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
