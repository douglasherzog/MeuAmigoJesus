// TTS - Voz do jogo Meu Amigo Jesus
// Cada fala é dividida em frases (frases.js). Para cada frase:
//   1) toca a gravação em assets/audio (feita pelo robô das vozes), se existir;
//   2) senão, usa a voz do aparelho (Web Speech).
// Nunca chama servidores externos e nunca trava a tela: toda frase tem um cronômetro
// de segurança, e tocar na tela pula a fala inteira.

var falando = false;
var filaFalas = [];
var falaEmAndamento = false;
var itemAtual = null;
var idFalaAtual = 0;
var grupoFala = 0;
var timerSeguranca = null;
var audioAtual = null;
var MAPA_AUDIO = null;

(function carregarMapaAudio() {
    try {
        fetch('assets/audio/mapa.json').then(function(r) { return r.ok ? r.json() : null; })
            .then(function(m) { MAPA_AUDIO = m; }).catch(function() {});
    } catch (e) {}
})();

function bloquearInteracao() {
    falando = true;
    document.body.classList.add('tts-falando');
    var overlay = document.getElementById('tts-overlay');
    if (overlay) overlay.classList.add('active');
}

function terminarFrase(id) {
    if (id !== idFalaAtual) return;          // aviso atrasado de uma frase já encerrada
    clearTimeout(timerSeguranca);
    timerSeguranca = null;
    audioAtual = null;
    falaEmAndamento = false;
    var item = itemAtual;
    itemAtual = null;
    if (!filaFalas.length) {
        falando = false;
        document.body.classList.remove('tts-falando');
        var overlay = document.getElementById('tts-overlay');
        if (overlay) overlay.classList.remove('active');
    }
    if (item && typeof item.aoTerminar === 'function') item.aoTerminar();
    processarProximaFala();
}

// Toque na tela durante a fala = pular a fala inteira (todas as frases dela)
function pularFala() {
    if (!falaEmAndamento || !itemAtual) return;
    var grupo = itemAtual.grupo;
    var cb = itemAtual.aoTerminar;
    filaFalas = filaFalas.filter(function(f) {
        if (f.grupo !== grupo) return true;
        if (f.aoTerminar) cb = f.aoTerminar;
        return false;
    });
    itemAtual.aoTerminar = cb;
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
    if (audioAtual) { try { audioAtual.pause(); } catch (e) {} }
    terminarFrase(idFalaAtual);
}

// Troca de fase/etapa: descarta as falas antigas SEM rodar o que elas fariam ao terminar
function cancelarFalas() {
    filaFalas = [];
    if (itemAtual) itemAtual.aoTerminar = null;
    calarTudo();
}

// Criança tocou num alvo durante a fala: cala tudo (rodando os "ao terminar" pendentes) e segue
function calarTudo() {
    var cbs = [];
    if (itemAtual && itemAtual.aoTerminar) cbs.push(itemAtual.aoTerminar);
    filaFalas.forEach(function(f) { if (f.aoTerminar) cbs.push(f.aoTerminar); });
    filaFalas = [];
    if (itemAtual) itemAtual.aoTerminar = null;
    idFalaAtual++;
    clearTimeout(timerSeguranca); timerSeguranca = null;
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
    if (audioAtual) { try { audioAtual.pause(); } catch (e) {} audioAtual = null; }
    itemAtual = null; falaEmAndamento = false; falando = false;
    document.body.classList.remove('tts-falando');
    var overlay = document.getElementById('tts-overlay');
    if (overlay) overlay.classList.remove('active');
    cbs.forEach(function(cb) { try { cb(); } catch (e) {} });
}

function selecionarVozPTBR() {
    if (!('speechSynthesis' in window)) return null;
    var voices = window.speechSynthesis.getVoices();
    return voices.find(function(v) { return v.lang.toLowerCase().replace('_', '-') === 'pt-br'; }) ||
           voices.find(function(v) { return v.lang.toLowerCase().indexOf('pt') === 0; }) || null;
}

function armarSeguranca(id, texto, extra) {
    var ms = Math.max(2500, texto.length * 80) + (extra || 1500);
    clearTimeout(timerSeguranca);
    timerSeguranca = setTimeout(function() {
        try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
        if (audioAtual) { try { audioAtual.pause(); } catch (e) {} }
        terminarFrase(id);
    }, ms);
}

function falarWeb(texto, id) {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
        timerSeguranca = setTimeout(function() { terminarFrase(id); }, Math.min(4000, 800 + texto.length * 40));
        return;
    }
    try {
        window.speechSynthesis.cancel();
        var msg = new SpeechSynthesisUtterance(texto);
        var voz = selecionarVozPTBR();
        if (voz) msg.voice = voz;
        msg.lang = 'pt-BR';
        msg.rate = 0.9;
        msg.pitch = 1.0;
        msg.onend = function() { terminarFrase(id); };
        msg.onerror = function() { terminarFrase(id); };
        armarSeguranca(id, texto);
        window.speechSynthesis.speak(msg);
    } catch (e) {
        terminarFrase(id);
    }
}

function tocarAudioGravado(arquivo, texto, id) {
    var audio = new Audio('assets/audio/' + arquivo);
    audioAtual = audio;
    var trocou = false;
    function usarVozDoAparelho() { if (trocou || id !== idFalaAtual) return; trocou = true; audioAtual = null; falarWeb(texto, id); }
    audio.onended = function() { terminarFrase(id); };
    audio.onerror = usarVozDoAparelho;
    armarSeguranca(id, texto, 8000);
    var p = audio.play();
    if (p && p.catch) p.catch(usarVozDoAparelho);
}

// falar(texto, aoTerminar): aoTerminar roda quando a ÚLTIMA frase termina (ou quando a fala é pulada)
function falar(texto, aoTerminar) {
    var frases = dividirFrases(texto);
    if (!frases.length) { if (typeof aoTerminar === 'function') aoTerminar(); return; }
    var grupo = ++grupoFala;
    frases.forEach(function(f, i) {
        filaFalas.push({ texto: f, grupo: grupo, aoTerminar: i === frases.length - 1 ? (aoTerminar || null) : null });
    });
    processarProximaFala();
}

function processarProximaFala() {
    if (falaEmAndamento || !filaFalas.length) return;
    falaEmAndamento = true;
    bloquearInteracao();
    itemAtual = filaFalas.shift();
    var id = ++idFalaAtual;
    var arquivo = MAPA_AUDIO && MAPA_AUDIO[itemAtual.texto];
    if (arquivo) tocarAudioGravado(arquivo, itemAtual.texto, id);
    else falarWeb(itemAtual.texto, id);
}

if ('speechSynthesis' in window) window.speechSynthesis.onvoiceschanged = selecionarVozPTBR;

// Tocar fora dos alvos durante a fala pula a fala; tocar num alvo é tratado pelo próprio alvo
var SELETOR_ALVOS = '.interactive-element, .draggable, button, .quiz-option, .completar-option, .choice-btn, .story-dot, a, input, summary';
document.addEventListener('pointerdown', function(e) {
    if (!falando) return;
    if (e.target && e.target.closest && e.target.closest(SELETOR_ALVOS)) return;
    pularFala();
}, true);
