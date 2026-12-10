// PERFIS e MODO PROFESSOR
// - Várias crianças no mesmo aparelho, cada uma com seu progresso.
// - Modo professor: todas as histórias liberadas, tela cheia, letras grandes e atalhos de teclado.
// Carregado depois de game.js (troca o salvar/carregar para o perfil ativo).

var CHAVE_PERFIS = 'maj-perfis', CHAVE_ATIVO = 'maj-perfil-ativo';

function lerJSON(chave, padrao) { try { var v = JSON.parse(localStorage.getItem(chave)); return v == null ? padrao : v; } catch (e) { return padrao; } }
function gravarJSON(chave, v) { try { localStorage.setItem(chave, JSON.stringify(v)); } catch (e) {} }
function chaveDoPerfil(id) { return (!id || id === 'p1') ? 'meuamigojesus-save' : 'meuamigojesus-save-' + id; }

function listaPerfis() { return lerJSON(CHAVE_PERFIS, []); }
function perfilAtivo() { try { return localStorage.getItem(CHAVE_ATIVO) || 'p1'; } catch (e) { return 'p1'; } }
function modoProfessor() { return perfilAtivo() === 'professor'; }

// Primeira vez com perfis: o progresso que já existe vira o perfil 1
(function migrar() {
    var perfis = listaPerfis();
    if (perfis.length) return;
    var antigo = lerJSON('meuamigojesus-save', null);
    if (antigo && antigo.genero) {
        gravarJSON(CHAVE_PERFIS, [{ id: 'p1', nome: antigo.nome || '', genero: antigo.genero }]);
        try { localStorage.setItem(CHAVE_ATIVO, 'p1'); } catch (e) {}
    }
})();

// Salvar e carregar sempre no perfil ativo
(function() {
    window.salvarEstado = function() {
        gravarJSON(chaveDoPerfil(perfilAtivo()), estado);
        // mantém a lista de perfis com nome e gênero atualizados
        var id = perfilAtivo();
        if (id === 'professor') return;
        var perfis = listaPerfis(), p = perfis.filter(function(x) { return x.id === id; })[0];
        if (!p) { p = { id: id }; perfis.push(p); }
        p.nome = estado.nome || ''; p.genero = estado.genero || '';
        gravarJSON(CHAVE_PERFIS, perfis);
    };
})();

// Carrega o estado do perfil ativo (agora e sempre que trocar de perfil)
(function() {
    var salvo = lerJSON(chaveDoPerfil(perfilAtivo()), null);
    estado = salvo ? Object.assign({ versiculosMemorizados: [], conquistasExtras: [], diasJogados: [] }, salvo)
                   : { nome: '', genero: '', faseIndex: 0, estrelas: 0, medalhas: [], fasesCompletas: [], versiculosMemorizados: [], conquistasExtras: [], diasJogados: [] };
    window.carregarEstado = function() {
        var s = lerJSON(chaveDoPerfil(perfilAtivo()), null);
        return s ? Object.assign({ versiculosMemorizados: [], conquistasExtras: [], diasJogados: [] }, s)
                 : { nome: '', genero: '', faseIndex: 0, estrelas: 0, medalhas: [], fasesCompletas: [], versiculosMemorizados: [], conquistasExtras: [], diasJogados: [] };
    };
})();

function ativarPerfil(id) {
    if (typeof falando !== 'undefined' && falando) calarTudo();
    try { localStorage.setItem(CHAVE_ATIVO, id); } catch (e) {}
    estado = carregarEstado();
    document.body.classList.toggle('modo-professor', id === 'professor');
    if (typeof esconderTelas === 'function') esconderTelas();
    var tp = document.getElementById('perfis-screen'); if (tp) tp.style.display = 'none';
    if (estado.nome && estado.genero) mostrarTelaInicial(); else mostrarTelaNome();
}

function avatarDe(p, i) {
    var meninas = ['c2', 'amigo2', 'c1'], meninos = ['jesus-boy', 'c3', 'p3'];
    var lista = p.genero === 'feminino' ? meninas : meninos;
    return 'assets/personagens/' + lista[i % lista.length] + '.svg';
}

// ---------------- Tela "Quem vai brincar?" ----------------
function mostrarPerfis() {
    if (typeof falando !== 'undefined' && falando) calarTudo();
    if (typeof esconderTelas === 'function') esconderTelas();
    var tela = telaJornada('perfis-screen', '👥 QUEM VAI BRINCAR?');
    var corpo = tela.querySelector('.tela-jornada-corpo');
    var perfis = listaPerfis().filter(function(p) { return p.genero; });
    var html = '<div class="perfis-grade">';
    perfis.forEach(function(p, i) {
        var feitas = (lerJSON(chaveDoPerfil(p.id), {}).fasesCompletas || []).length;
        html += '<div class="perfil-cartao' + (p.id === perfilAtivo() ? ' ativo' : '') + '">'
            + '<button type="button" class="perfil-escolher" data-id="' + p.id + '"><img src="' + avatarDe(p, i) + '" alt="">'
            + '<b>' + (p.nome || 'Criança ' + (i + 1)) + '</b><small>⭐ ' + feitas + ' de ' + FASES.length + '</small></button>'
            + '<button type="button" class="perfil-apagar" data-id="' + p.id + '" title="Apagar">🗑️</button></div>';
    });
    html += '<button type="button" class="perfil-novo"><span>➕</span><b>Nova criança</b></button></div>';
    corpo.innerHTML = html;
    corpo.querySelectorAll('.perfil-escolher').forEach(function(b) {
        b.addEventListener('click', function() { ativarPerfil(b.getAttribute('data-id')); });
    });
    corpo.querySelectorAll('.perfil-apagar').forEach(function(b) {
        b.addEventListener('click', function() {
            if (!b.classList.contains('confirmar')) { b.classList.add('confirmar'); b.textContent = 'Apagar?'; setTimeout(function() { b.classList.remove('confirmar'); b.textContent = '🗑️'; }, 3000); return; }
            var id = b.getAttribute('data-id');
            gravarJSON(CHAVE_PERFIS, listaPerfis().filter(function(p) { return p.id !== id; }));
            try { localStorage.removeItem(chaveDoPerfil(id)); } catch (e) {}
            if (id === perfilAtivo()) { var resto = listaPerfis(); try { localStorage.setItem(CHAVE_ATIVO, resto.length ? resto[0].id : 'p' + Date.now()); } catch (e) {} estado = carregarEstado(); }
            mostrarPerfis();
        });
    });
    corpo.querySelector('.perfil-novo').addEventListener('click', function() {
        var id = 'p' + Date.now().toString(36);
        ativarPerfil(id);
    });
    tela.style.display = 'block';
    falar('Quem vai brincar?');
}

// ---------------- Modo professor ----------------
function entrarModoProfessor() {
    var salvo = lerJSON(chaveDoPerfil('professor'), null);
    if (!salvo) gravarJSON(chaveDoPerfil('professor'), { nome: 'Turma', genero: 'masculino', faseIndex: 0, estrelas: 0, medalhas: [], fasesCompletas: [], versiculosMemorizados: [], conquistasExtras: [], diasJogados: [] });
    try { var el = document.documentElement; if (el.requestFullscreen) el.requestFullscreen().catch(function() {}); } catch (e) {}
    ativarPerfil('professor');
    if (typeof mostrarMapa === 'function') setTimeout(mostrarMapa, 200);
}
function sairModoProfessor() {
    try { if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen(); } catch (e) {}
    var perfis = listaPerfis();
    ativarPerfil(perfis.length ? perfis[0].id : 'p1');
}

// No modo professor todas as paradas do mapa ficam liberadas
(function() {
    var mapaOriginal = window.mostrarMapa;
    if (typeof mapaOriginal !== 'function') return;
    window.mostrarMapa = function() {
        mapaOriginal.apply(this, arguments);
        if (!modoProfessor()) return;
        document.querySelectorAll('#mapa-screen .parada.trancada').forEach(function(g) {
            g.classList.remove('trancada');
            var novo = g.cloneNode(true);
            g.parentNode.replaceChild(novo, g);
            novo.addEventListener('click', function() { jogarFase(parseInt(novo.getAttribute('data-i'), 10)); });
        });
        var dica = document.querySelector('#mapa-screen .mapa-dica');
        if (dica) dica.textContent = '🎓 Modo professor: toque em qualquer história. Teclas: → avança, espaço repete, M abre o mapa.';
    };
})();

// Atalhos de teclado no modo professor
document.addEventListener('keydown', function(e) {
    if (!modoProfessor()) return;
    var nome = document.getElementById('name-screen');
    if (nome && nome.style.display === 'block') return;
    if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === 'PageDown') {
        var botao = document.querySelector('#btn-prayer:not([disabled]):not(.done)')
            || Array.prototype.filter.call(document.querySelectorAll('#phase-buttons .next-btn'), function(b) { return b.offsetParent && !b.disabled; })[0];
        if (botao) { e.preventDefault(); botao.click(); }
    } else if (e.key === ' ') {
        var t = document.getElementById('speech-bubble');
        if (t && t.textContent.trim()) { e.preventDefault(); falar(t.textContent.trim()); }
    } else if (e.key === 'm' || e.key === 'M') {
        if (typeof mostrarMapa === 'function') mostrarMapa();
    }
});

// ---------------- Botões na tela inicial ----------------
(function() {
    var inicio = document.getElementById('start-screen');
    if (!inicio || document.getElementById('area-adultos')) return;
    // quem está jogando + trocar
    var quem = document.createElement('div');
    quem.className = 'quem-joga';
    quem.innerHTML = '<span id="quem-joga-nome"></span><button type="button" id="btn-trocar-crianca">👥 Trocar criança</button>';
    inicio.insertBefore(quem, inicio.firstChild);
    quem.querySelector('button').addEventListener('click', mostrarPerfis);
    // área dos adultos
    var area = document.createElement('details');
    area.id = 'area-adultos';
    area.className = 'area-adultos';
    area.innerHTML = '<summary>👨‍👩‍👧 Para pais e professores</summary>'
        + '<div class="area-adultos-botoes">'
        + '<button type="button" id="btn-professor">🎓 Modo professor <small>(projetar na sala)</small></button>'
        + '<button type="button" id="btn-sair-professor">🚪 Sair do modo professor</button>'
        + '<a id="btn-pdf-colorir" href="assets/colorir/paginas-para-colorir.pdf" target="_blank" rel="noopener">🖨️ Páginas para colorir <small>(PDF para imprimir)</small></a>'
        + '</div>';
    inicio.appendChild(area);
    document.getElementById('btn-professor').addEventListener('click', entrarModoProfessor);
    document.getElementById('btn-sair-professor').addEventListener('click', sairModoProfessor);

    var inicialOriginal = window.mostrarTelaInicial;
    window.mostrarTelaInicial = function() {
        var r = inicialOriginal.apply(this, arguments);
        var tp = document.getElementById('perfis-screen'); if (tp) tp.style.display = 'none';
        var prof = modoProfessor();
        document.body.classList.toggle('modo-professor', prof);
        var nomeEl = document.getElementById('quem-joga-nome');
        if (nomeEl) nomeEl.textContent = prof ? '🎓 Modo professor' : ('Jogando: ' + (estado.nome || ''));
        return r;
    };
    var escOriginal = window.esconderTelas;
    window.esconderTelas = function() {
        escOriginal();
        var tp = document.getElementById('perfis-screen'); if (tp) tp.style.display = 'none';
    };
    document.body.classList.toggle('modo-professor', modoProfessor());

    // Abrir o jogo com mais de uma criança: pergunta quem vai brincar
    var perfisComNome = listaPerfis().filter(function(p) { return p.genero; });
    if (perfisComNome.length > 1 && !modoProfessor()) {
        document.addEventListener('DOMContentLoaded', function() { setTimeout(mostrarPerfis, 50); });
    }
})();
