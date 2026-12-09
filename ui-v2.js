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
