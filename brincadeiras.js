// BRINCADEIRAS - jogo da memória, quebra-cabeça e colorir (para jogar de novo e de novo).
// Usa as figurinhas e os cenários do jogo. Carregado depois de jornada.js.

function somDing(alto) {
    if (typeof tocarNota !== 'function') return;
    try { initAudioCtx(); tocarNota(alto ? 880 : 660, 0.25, 'triangle', 0.08); setTimeout(function() { tocarNota(alto ? 1320 : 990, 0.3, 'triangle', 0.06); }, 110); } catch (e) {}
}
function embaralharLista(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
}
// figurinhas que a criança já ganhou (ou algumas do começo, se ainda tem poucas)
function figurinhasParaBrincar(qtd) {
    var ganhas = FASES.filter(faseCompleta);
    var base = ganhas.length >= qtd ? ganhas : FASES.slice(0, Math.max(qtd, ganhas.length));
    return embaralharLista(base.slice()).slice(0, qtd);
}

// ---------------- Menu ----------------
function mostrarBrincadeiras() {
    if (falando) calarTudo();
    esconderTelas();
    var tela = telaJornada('brincar-screen', '🎈 BRINCADEIRAS');
    var corpo = tela.querySelector('.tela-jornada-corpo');
    corpo.innerHTML = '<div class="brincar-menu">'
        + '<button type="button" class="brincar-opcao" data-b="memoria"><span>🃏</span>Jogo da memória</button>'
        + '<button type="button" class="brincar-opcao" data-b="quebra"><span>🧩</span>Quebra-cabeça</button>'
        + '<button type="button" class="brincar-opcao" data-b="colorir"><span>🖍️</span>Colorir</button></div>';
    corpo.querySelectorAll('.brincar-opcao').forEach(function(b) {
        b.addEventListener('click', function() {
            var q = b.getAttribute('data-b');
            if (q === 'memoria') jogoMemoria(corpo);
            else if (q === 'quebra') quebraCabeca(corpo);
            else colorir(corpo);
        });
    });
    tela.style.display = 'block';
    falar('Vamos brincar! Escolha uma brincadeira!');
}

function barraVoltar(corpo, extra) {
    return '<div class="brincar-barra"><button type="button" class="brincar-voltar">⬅️ Brincadeiras</button>' + (extra || '') + '</div>';
}
function ligarVoltar(corpo) {
    var b = corpo.querySelector('.brincar-voltar');
    if (b) b.addEventListener('click', function() { if (falando) calarTudo(); mostrarBrincadeiras(); });
}

// ---------------- Jogo da memória (4 pares) ----------------
function jogoMemoria(corpo) {
    if (falando) calarTudo();
    var figs = figurinhasParaBrincar(4);
    var cartas = embaralharLista(figs.concat(figs).map(function(f) { return f; }));
    var html = barraVoltar(corpo, '<button type="button" class="brincar-de-novo">🔄 De novo</button>') + '<div class="memoria-grade">';
    cartas.forEach(function(f, i) {
        html += '<button type="button" class="carta" data-id="' + f.id + '"><div class="carta-dentro">'
            + '<div class="carta-costas">✝️</div><div class="carta-frente"><img src="' + figurinhaDe(f) + '" alt="" draggable="false"></div></div></button>';
    });
    corpo.innerHTML = html + '</div>';
    ligarVoltar(corpo);
    corpo.querySelector('.brincar-de-novo').addEventListener('click', function() { jogoMemoria(corpo); });
    var abertas = [], pares = 0, ocupado = false;
    corpo.querySelectorAll('.carta').forEach(function(c) {
        c.addEventListener('click', function() {
            if (ocupado || c.classList.contains('virada')) return;
            if (falando) calarTudo();
            c.classList.add('virada');
            abertas.push(c);
            if (abertas.length < 2) return;
            ocupado = true;
            var a = abertas[0], b = abertas[1];
            if (a.getAttribute('data-id') === b.getAttribute('data-id')) {
                setTimeout(function() {
                    a.classList.add('par'); b.classList.add('par'); somDing(true);
                    abertas = []; ocupado = false; pares++;
                    if (pares === 4) { soltarConfete(40); falar('Você achou todos os pares! Parabéns!'); }
                    else falar('Muito bem!');
                }, 450);
            } else {
                setTimeout(function() { a.classList.remove('virada'); b.classList.remove('virada'); abertas = []; ocupado = false; }, 1100);
            }
        });
    });
    falar('Vire as cartas e encontre os pares!');
}

// ---------------- Quebra-cabeça (2x2 ou 3x3, trocar peças) ----------------
function quebraCabeca(corpo, lado) {
    if (falando) calarTudo();
    lado = lado || 2;
    var fase = figurinhasParaBrincar(1)[0];
    var fundo = fase.imagens && fase.imagens.fundo;
    var n = lado * lado;
    var ordem = embaralharLista(Array.apply(null, Array(n)).map(function(_, i) { return i; }));
    if (ordem.every(function(v, i) { return v === i; })) ordem.reverse();
    var html = barraVoltar(corpo, '<button type="button" class="brincar-de-novo">🔄 Outro</button>'
        + '<button type="button" class="brincar-nivel">' + (lado === 2 ? '⭐ 9 peças' : '⭐ 4 peças') + '</button>')
        + '<p class="mapa-dica">Toque em duas peças para trocar de lugar!</p>'
        + '<div class="quebra-area"><div class="quebra-modelo" style="background-image:url(' + fundo + ')"></div>'
        + '<div class="quebra-grade" style="grid-template-columns:repeat(' + lado + ',1fr)">';
    ordem.forEach(function(p, pos) {
        var x = (p % lado) * 100 / (lado - 1), y = Math.floor(p / lado) * 100 / (lado - 1);
        html += '<button type="button" class="peca" data-p="' + p + '" style="background-image:url(' + fundo + ');background-size:' + (lado * 100) + '% ' + (lado * 100) + '%;background-position:' + x + '% ' + y + '%"></button>';
    });
    corpo.innerHTML = html + '</div></div>';
    ligarVoltar(corpo);
    corpo.querySelector('.brincar-de-novo').addEventListener('click', function() { quebraCabeca(corpo, lado); });
    corpo.querySelector('.brincar-nivel').addEventListener('click', function() { quebraCabeca(corpo, lado === 2 ? 3 : 2); });
    var grade = corpo.querySelector('.quebra-grade'), escolhida = null, pronto = false;
    grade.addEventListener('click', function(e) {
        var peca = e.target.closest('.peca');
        if (!peca || pronto) return;
        if (falando) calarTudo();
        if (!escolhida) { escolhida = peca; peca.classList.add('escolhida'); return; }
        if (escolhida !== peca) {
            var a = escolhida, b = peca, an = a.nextSibling, bn = b.nextSibling;
            if (an === b) grade.insertBefore(b, a);
            else if (bn === a) grade.insertBefore(a, b);
            else { grade.insertBefore(a, bn); grade.insertBefore(b, an); }
            somDing(false);
        }
        escolhida.classList.remove('escolhida'); escolhida = null;
        var certo = Array.prototype.every.call(grade.children, function(el, i) { return +el.getAttribute('data-p') === i; });
        if (certo) { pronto = true; grade.classList.add('montado'); soltarConfete(40); falar('Você montou o quebra-cabeça! Muito bem!'); }
    });
    falar('Monte o quebra-cabeça!');
}

// ---------------- Colorir ----------------
var DESENHOS_COLORIR = ['jesus-guia', 'ovelha', 'reis-magos', 'baby-manger', 'boat', 'jarra-vinho', 'fruto1', 'mary-kneeling', 'jesus-on-donkey', 'amigo-feliz1'];
var CORES = ['#E53935', '#FB8C00', '#FDD835', '#43A047', '#1E88E5', '#8E24AA', '#F06292', '#8D6E63', '#FFFFFF', '#FFE0B2'];
var corEscolhida = CORES[4];

function colorir(corpo, idx) {
    if (falando) calarTudo();
    idx = (idx === undefined) ? 0 : (idx + DESENHOS_COLORIR.length) % DESENHOS_COLORIR.length;
    var html = barraVoltar(corpo, '<button type="button" class="brincar-ant">◀️</button><button type="button" class="brincar-prox">▶️ Outro desenho</button>')
        + '<div class="colorir-area"><div class="colorir-desenho" id="colorir-desenho"></div><div class="colorir-paleta">';
    CORES.forEach(function(c) { html += '<button type="button" class="cor' + (c === corEscolhida ? ' ativa' : '') + '" data-c="' + c + '" style="background:' + c + '" aria-label="cor"></button>'; });
    corpo.innerHTML = html + '</div></div>';
    ligarVoltar(corpo);
    corpo.querySelector('.brincar-prox').addEventListener('click', function() { colorir(corpo, idx + 1); });
    corpo.querySelector('.brincar-ant').addEventListener('click', function() { colorir(corpo, idx - 1); });
    corpo.querySelectorAll('.cor').forEach(function(b) {
        b.addEventListener('click', function() {
            corEscolhida = b.getAttribute('data-c');
            corpo.querySelectorAll('.cor').forEach(function(x) { x.classList.toggle('ativa', x === b); });
            somDing(false);
        });
    });
    fetch('assets/personagens/' + DESENHOS_COLORIR[idx] + '.svg').then(function(r) { return r.text(); }).then(function(txt) {
        var alvo = document.getElementById('colorir-desenho');
        if (!alvo) return;
        alvo.innerHTML = txt.replace(/<style>[\s\S]*?<\/style>/, '');
        var svg = alvo.querySelector('svg');
        if (!svg) return;
        // tudo que tem cor vira branco para pintar (menos os olhos e linhas)
        svg.querySelectorAll('[fill]').forEach(function(el) {
            var f = (el.getAttribute('fill') || '').toLowerCase();
            if (f === 'none' || f === '#3b2a1e' || f === '#000' || f === '#fff' && el.tagName === 'circle') return;
            if (el.closest('.olhos')) return;
            if (el.getAttribute('opacity')) { el.setAttribute('fill', 'none'); return; }
            el.setAttribute('fill', '#FFFFFF');
            el.classList.add('pintavel');
        });
        svg.addEventListener('click', function(e) {
            var el = e.target.closest('.pintavel');
            if (!el) return;
            el.setAttribute('fill', corEscolhida);
            el.classList.remove('pingo'); void el.getBBox(); el.classList.add('pingo');
        });
    }).catch(function() {});
    if (idx === 0) falar('Escolha uma cor e toque no desenho para pintar!');
}

// ---------------- Botão na tela inicial ----------------
(function() {
    var botoes = document.querySelector('#start-screen .start-buttons');
    if (botoes && !document.getElementById('btn-brincar')) {
        var b = document.createElement('button');
        b.className = 'big-btn brincar-btn'; b.id = 'btn-brincar';
        b.innerHTML = '<span class="btn-emoji">🎈</span><span class="btn-text">BRINCADEIRAS</span>';
        b.addEventListener('click', mostrarBrincadeiras);
        var album = document.getElementById('btn-album');
        botoes.insertBefore(b, album ? album.nextSibling : null);
    }
    var esconderOriginal = window.esconderTelas;
    window.esconderTelas = function() {
        esconderOriginal();
        var e = document.getElementById('brincar-screen'); if (e) e.style.display = 'none';
    };
})();
