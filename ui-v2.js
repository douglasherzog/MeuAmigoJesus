// UI v2 - pequenos ajustes de uso para crianças pequenas
(function() {
    var tela = document.getElementById('game-screen');
    if (!tela) return;

    function atualizarModo() {
        var emJogo = tela.style.display !== 'none' && tela.style.display !== '';
        document.body.classList.toggle('em-jogo', emJogo);
        if (emJogo) { window.scrollTo(0, 0); centralizarFaseAtual(); }
    }

    function centralizarFaseAtual() {
        var barra = document.getElementById('story-progress');
        var ativo = barra && barra.querySelector('.active');
        if (ativo && barra.scrollTo) {
            barra.scrollTo({ left: ativo.offsetLeft - barra.clientWidth / 2 + ativo.clientWidth / 2, behavior: 'smooth' });
        }
    }

    new MutationObserver(atualizarModo).observe(tela, { attributes: true, attributeFilter: ['style'] });
    var barra = document.getElementById('story-progress');
    if (barra) new MutationObserver(centralizarFaseAtual).observe(barra, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });

    // Botão 🔊: ouvir a fala de novo (criança que ainda não lê)
    var topo = document.querySelector('.game-top');
    if (topo && !document.getElementById('btn-ouvir')) {
        var b = document.createElement('button');
        b.id = 'btn-ouvir'; b.className = 'btn-ouvir'; b.type = 'button';
        b.title = 'Ouvir de novo'; b.textContent = '🔊';
        b.addEventListener('click', function() {
            var t = document.getElementById('speech-bubble');
            if (t && t.textContent.trim()) falar(t.textContent.trim());
        });
        topo.insertBefore(b, topo.querySelector('.stars-line'));
    }
    atualizarModo();
})();

// Modo sem internet: registra o service worker e, com calma, guarda todas as imagens e vozes
(function() {
    if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('sw.js').then(function() {
            setTimeout(guardarTudo, 8000);
        }).catch(function() {});
    });
    function guardarTudo() {
        var urls = [];
        (window.FASES || (typeof FASES !== 'undefined' ? FASES : [])).forEach(function(f) {
            if (f.imagens && f.imagens.fundo) urls.push(f.imagens.fundo);
            var m = (f.imagens && f.imagens.mapa) || {};
            Object.keys(m).forEach(function(k) { if (m[k] && m[k].src) urls.push(m[k].src); });
        });
        var esperarMapa = 0;
        (function quandoMapa() {
            if (typeof MAPA_AUDIO !== 'undefined' && MAPA_AUDIO) {
                Object.keys(MAPA_AUDIO).forEach(function(k) { urls.push('assets/audio/' + MAPA_AUDIO[k]); });
            } else if (esperarMapa++ < 10) { return setTimeout(quandoMapa, 1000); }
            urls = urls.filter(function(u, i) { return urls.indexOf(u) === i; });
            var i = 0;
            (function proximo() {
                if (i >= urls.length) return;
                fetch(urls[i++]).catch(function() {}).then(function() { setTimeout(proximo, 60); });
            })();
        })();
    }
})();
