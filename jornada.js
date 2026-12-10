// JORNADA - Mapa da jornada, álbum de figurinhas e festa final.
// Carregado depois de game.js e minijogos.js.

var FIGURINHAS = {
    anunciacao: 'anjo-gabriel', nascimento: 'baby-manger', pastores: 'pastor1', reismagos: 'reis-magos',
    templosimeao: 'simeao-old', templo12: 'jesus-boy', batismo: 'dove', deserto: 'bible', discipulos: 'p1',
    cana: 'jarra-vinho', bemaventurancas: 'c2', curaciego: 'blind-man-curado', paes: 'pao-peixe',
    aguas: 'jesus-walking', semeador: 'broto', zaqueu: 'zaqueu', bomsamaritano: 'cena-samaritano',
    jerusalem: 'jesus-on-donkey', ceia: 'last-bread', getsemani: 'jesus-praying', cruz: 'cruz-luz',
    ressurreicao: 'jesus-risen', ascensao: 'jesus-ascend', promessa: 'jesus-promessa', espera: 'amigo2',
    pentecostes: 'fogo1', consolador: 'coracao-consolador', frutos: 'fruto1'
};
var REGIOES = [
    { de: 0, ate: 6, nome: 'Belém e Nazaré', cor: '#C5E1A5', enfeites: ['star-bethlehem', 'ovelha', 'baby-manger'] },
    { de: 7, ate: 13, nome: 'Mar da Galileia', cor: '#B3E5FC', enfeites: ['boat', 'peixe-enfeite', 'dove'] },
    { de: 14, ate: 20, nome: 'Caminho para Jerusalém', cor: '#FFE0B2', enfeites: ['palm1', 'tree', 'jumento'] },
    { de: 21, ate: 27, nome: 'Jerusalém e Pentecostes', cor: '#FFF59D', enfeites: ['fogo2', 'nuvem-alta', 'fruto3'] }
];

function figurinhaDe(fase) { return 'assets/personagens/' + (FIGURINHAS[fase.id] || 'jesus-guia') + '.svg'; }
function faseCompleta(fase) { return estado.fasesCompletas.indexOf(fase.id) >= 0; }
function primeiraIncompleta() {
    for (var i = 0; i < FASES.length; i++) if (!faseCompleta(FASES[i])) return i;
    return FASES.length - 1;
}

function telaJornada(id, titulo) {
    var tela = document.getElementById(id);
    if (!tela) {
        tela = document.createElement('div');
        tela.id = id;
        tela.className = 'tela-jornada';
        tela.style.display = 'none';
        tela.innerHTML = '<div class="tela-jornada-topo"><button class="btn-home" type="button">🏠</button><h2>' + titulo + '</h2></div><div class="tela-jornada-corpo"></div>';
        tela.querySelector('.btn-home').addEventListener('click', function() {
            if (falando) calarTudo();
            tela.style.display = 'none';
            mostrarTelaInicial();
        });
        document.querySelector('.container').appendChild(tela);
    }
    document.body.classList.add('em-tela-extra');
    return tela;
}

function esconderTelas() {
    document.body.classList.remove('em-tela-extra');
    ['name-screen', 'start-screen', 'game-screen', 'review-screen', 'mapa-screen', 'album-screen'].forEach(function(id) {
        var e = document.getElementById(id); if (e) e.style.display = 'none';
    });
}

// ---------------- MAPA ----------------
function mostrarMapa() {
    if (falando) calarTudo();
    esconderTelas();
    var tela = telaJornada('mapa-screen', '🗺️ MAPA DA JORNADA');
    var corpo = tela.querySelector('.tela-jornada-corpo');
    var n = FASES.length, W = 400, PASSO = 84, TOPO = 74;
    var faixa = TOPO + 7 * PASSO + 10, H = faixa * REGIOES.length;
    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="mapa-svg" xmlns="http://www.w3.org/2000/svg">';
    var pontos = [], placas = '';
    REGIOES.forEach(function(r, i) {
        var y0 = i * faixa;
        svg += '<rect x="0" y="' + y0 + '" width="' + W + '" height="' + faixa + '" fill="' + r.cor + '"/>';
        r.enfeites.forEach(function(k, j) {
            var lado = j % 2 ? 314 : 6, y = y0 + TOPO + 40 + j * 190;
            svg += '<image href="assets/personagens/' + (k === 'peixe-enfeite' ? 'food-items' : k) + '.svg" x="' + lado + '" y="' + y + '" width="80" height="80" opacity=".5"/>';
        });
        placas += '<g class="placa"><rect x="80" y="' + (y0 + 14) + '" width="240" height="40" rx="12" fill="#8D6E63" stroke="#5a3d2b" stroke-width="3"/>'
            + '<text x="200" y="' + (y0 + 41) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#fff">' + r.nome + '</text></g>';
        for (var k = r.de; k <= r.ate; k++) {
            pontos.push({ x: W / 2 + Math.sin(k * 1.05) * 120, y: y0 + TOPO + 34 + (k - r.de) * PASSO });
        }
    });
    var d = 'M' + pontos[0].x + ' ' + pontos[0].y;
    for (var k2 = 1; k2 < n; k2++) {
        var a = pontos[k2 - 1], b = pontos[k2], my = (a.y + b.y) / 2;
        d += ' C' + a.x + ' ' + my + ' ' + b.x + ' ' + my + ' ' + b.x + ' ' + b.y;
    }
    svg += '<path d="' + d + '" fill="none" stroke="#A1887F" stroke-width="18" stroke-linecap="round"/>';
    svg += '<path d="' + d + '" fill="none" stroke="#FFF8E1" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round"/>';
    svg += placas;
    var atual = primeiraIncompleta();
    pontos.forEach(function(p, i) {
        var f = FASES[i], feita = faseCompleta(f), eAtual = i === atual && !feita;
        var cls = 'parada' + (feita ? ' feita' : '') + (eAtual ? ' atual' : '') + (!feita && !eAtual ? ' trancada' : '');
        svg += '<g class="' + cls + '" data-i="' + i + '" transform="translate(' + p.x + ' ' + p.y + ')">'
            + '<circle r="27" fill="' + (feita ? '#FFD54F' : eAtual ? '#fff' : '#E0E0E0') + '" stroke="#5a3d2b" stroke-width="3"/>';
        if (feita) svg += '<image href="' + figurinhaDe(f) + '" x="-24" y="-24" width="48" height="48"/>';
        else if (eAtual) svg += '<image href="assets/personagens/jesus-guia.svg" x="-24" y="-26" width="48" height="48"/>';
        else svg += '<text y="7" text-anchor="middle" font-size="20" font-weight="bold" fill="#9E9E9E">' + (i + 1) + '</text>';
        svg += '</g>';
    });
    svg += '</svg>';
    var feitas = estado.fasesCompletas.length;
    corpo.innerHTML = '<p class="mapa-dica">Toque numa parada para jogar! ' + feitas + ' de ' + n + ' histórias</p>' + svg;
    corpo.querySelectorAll('.parada:not(.trancada)').forEach(function(g) {
        g.addEventListener('click', function() { jogarFase(parseInt(g.getAttribute('data-i'), 10)); });
    });
    corpo.querySelectorAll('.parada.trancada').forEach(function(g) {
        g.addEventListener('click', function() { falar('Primeiro termine a história de agora!'); });
    });
    tela.style.display = 'block';
    var alvo = corpo.querySelector('.parada.atual') || corpo.querySelector('.parada.feita:last-of-type');
    if (alvo && alvo.scrollIntoView) setTimeout(function() { alvo.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 200);
    falar('Este é o mapa da sua jornada com Jesus!');
}

function jogarFase(i) {
    if (falando) calarTudo();
    esconderTelas();
    window.__revendo = faseCompleta(FASES[i]);   // jogando de novo uma história já feita
    estado.faseIndex = i;
    salvarEstado();
    document.getElementById('game-screen').style.display = 'block';
    atualizarTela();
}

// ---------------- ÁLBUM ----------------
function mostrarAlbum() {
    if (falando) calarTudo();
    esconderTelas();
    var tela = telaJornada('album-screen', '📒 MEU ÁLBUM');
    var corpo = tela.querySelector('.tela-jornada-corpo');
    var feitas = estado.fasesCompletas.length;
    var html = '<p class="mapa-dica">' + feitas + ' de ' + FASES.length + ' figurinhas</p><div class="album-grade">';
    FASES.forEach(function(f, i) {
        var tem = faseCompleta(f);
        html += '<button type="button" class="figurinha' + (tem ? ' tem' : '') + '" data-i="' + i + '">'
            + '<img src="' + figurinhaDe(f) + '" alt="" draggable="false"><span>' + (tem ? f.titulo : (i + 1)) + '</span></button>';
    });
    corpo.innerHTML = html + '</div>';
    corpo.querySelectorAll('.figurinha').forEach(function(b) {
        b.addEventListener('click', function() {
            var f = FASES[parseInt(b.getAttribute('data-i'), 10)];
            if (!faseCompleta(f)) { falar('Esta figurinha ainda está escondida. Jogue a história para ganhar!'); return; }
            b.classList.remove('pulo'); void b.offsetWidth; b.classList.add('pulo');
            falar(adaptarGenero(f.licao));
        });
    });
    tela.style.display = 'block';
    falar(feitas ? 'Olha quantas figurinhas você já ganhou!' : 'Jogue as histórias para ganhar figurinhas!');
}

// "Nova figurinha!" ao completar uma fase pela primeira vez
function mostrarNovaFigurinha(fase) {
    var el = document.createElement('div');
    el.className = 'nova-figurinha';
    el.innerHTML = '<div class="nova-figurinha-cartao"><div class="nova-figurinha-titulo">⭐ Nova figurinha! ⭐</div>'
        + '<img src="' + figurinhaDe(fase) + '" alt=""><div class="nova-figurinha-nome">' + fase.titulo + '</div></div>';
    document.body.appendChild(el);
    if (typeof soltarConfete === 'function') soltarConfete(20);
    falar('Nova figurinha!');
    var fechar = function() { el.classList.add('saindo'); setTimeout(function() { el.remove(); }, 400); };
    el.addEventListener('click', fechar);
    setTimeout(fechar, 3500);
}

// ---------------- Ligações com o jogo ----------------
(function() {
    var botoes = document.querySelector('#start-screen .start-buttons');
    if (botoes && !document.getElementById('btn-mapa')) {
        var bm = document.createElement('button');
        bm.className = 'big-btn mapa-btn'; bm.id = 'btn-mapa';
        bm.innerHTML = '<span class="btn-emoji">🗺️</span><span class="btn-text">MAPA DA JORNADA</span>';
        bm.addEventListener('click', mostrarMapa);
        var ba = document.createElement('button');
        ba.className = 'big-btn album-btn'; ba.id = 'btn-album';
        ba.innerHTML = '<span class="btn-emoji">📒</span><span class="btn-text">MEU ÁLBUM</span>';
        ba.addEventListener('click', mostrarAlbum);
        botoes.insertBefore(ba, botoes.children[1] || null);
        botoes.insertBefore(bm, ba);
    }
    // No jogo, um botão de mapa ao lado da casinha
    var topo = document.querySelector('.game-top');
    if (topo && !document.getElementById('btn-mapa-jogo')) {
        var b = document.createElement('button');
        b.id = 'btn-mapa-jogo'; b.className = 'btn-home'; b.type = 'button'; b.title = 'Mapa'; b.textContent = '🗺️';
        b.addEventListener('click', mostrarMapa);
        var casa = document.getElementById('btn-home');
        topo.insertBefore(b, casa ? casa.nextSibling : topo.firstChild);
    }

    var inicialOriginal = window.mostrarTelaInicial;
    window.mostrarTelaInicial = function() {
        document.body.classList.remove('em-tela-extra');
        ['mapa-screen', 'album-screen', 'brincar-screen'].forEach(function(id) { var e = document.getElementById(id); if (e) e.style.display = 'none'; });
        return inicialOriginal.apply(this, arguments);
    };

    // Continuar a viagem sempre leva à primeira história ainda não feita
    var iniciarOriginal = window.iniciarJogo;
    if (typeof iniciarOriginal === 'function') {
        window.iniciarJogo = function(recomecar) {
            window.__revendo = false;
            if (!recomecar) { estado.faseIndex = primeiraIncompleta(); salvarEstado(); }
            return iniciarOriginal.apply(this, arguments);
        };
    }

    // Nova figurinha quando completa uma fase pela primeira vez
    var conclusaoOriginal = window.atualizarBotoesConclusao;
    window.atualizarBotoesConclusao = function(fase) {
        var nova = !faseCompleta(fase);
        conclusaoOriginal(fase);
        if (nova) setTimeout(function() { mostrarNovaFigurinha(fase); }, 600);
    };

    // Depois de jogar uma fase pelo mapa, o PRÓXIMO leva de volta ao mapa se ela já estava feita
    var avancarOriginal = window.avancarFase;
    window.avancarFase = function() {
        if (window.__revendo) { window.__revendo = false; mostrarMapa(); return; }
        return avancarOriginal.apply(this, arguments);
    };

    // Festa final: todas as figurinhas juntas
    var finalOriginal = window.mostrarTelaFinal;
    window.mostrarTelaFinal = function() {
        // tela final: volta a mostrar a cena (sai do modo lição)
        document.body.classList.remove('etapa-licao');
        var licao = document.getElementById('lesson-area');
        if (licao) licao.style.display = 'none';
        finalOriginal.apply(this, arguments);
        var narr = document.getElementById('jesus-narrador');
        if (narr) { narr.classList.add('visivel'); narr.classList.remove('comemora'); void narr.offsetWidth; narr.classList.add('comemora'); }
        var content = document.getElementById('scene-content');
        if (!content) return;
        var festa = document.createElement('div');
        festa.className = 'festa-figurinhas sprite-decoracao';
        festa.innerHTML = '<img class="festa-jesus" src="assets/personagens/jesus-guia.svg" alt="">' + FASES.map(function(f, i) {
            return '<img src="' + figurinhaDe(f) + '" style="animation-delay:' + (i * 0.08) + 's" alt="">';
        }).join('');
        content.appendChild(festa);
        if (typeof soltarConfete === 'function') soltarConfete(60);
    };
})();
