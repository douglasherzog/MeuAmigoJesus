// TTS - Voz do jogo Meu Amigo Jesus
// Ordem: áudio gravado em assets/audio (se existir) -> voz do aparelho (Web Speech).
// Nunca chama servidores externos e nunca deixa a tela travada: toda fala tem um
// "cronômetro de segurança" e a criança (ou o adulto) pode tocar na tela para pular a fala.

var falando = false;
var filaFalas = [];
var falaEmAndamento = false;
var aoTerminarFalaAtual = null;
var idFalaAtual = 0;
var timerSeguranca = null;
var audioAtual = null;

// Mapa texto -> arquivo de áudio gravado (gerado por scripts/gerar-vozes.py, opcional)
var MAPA_AUDIO = null;
(function carregarMapaAudio() {
    try {
        fetch('assets/audio/mapa.json').then(function(r) {
            return r.ok ? r.json() : null;
        }).then(function(m) { MAPA_AUDIO = m; }).catch(function() {});
    } catch (e) {}
})();

function chaveAudio(texto) {
    // hash simples e estável (djb2) do texto
    var h = 5381;
    for (var i = 0; i < texto.length; i++) h = ((h << 5) + h + texto.charCodeAt(i)) >>> 0;
    return h.toString(36);
}

function bloquearInteracao() {
    falando = true;
    var overlay = document.getElementById('tts-overlay');
    if (overlay) overlay.classList.add('active');
}

function liberarInteracao(id) {
    // ignora avisos atrasados de falas que já foram encerradas
    if (id !== undefined && id !== idFalaAtual) return;
    clearTimeout(timerSeguranca);
    timerSeguranca = null;
    falando = false;
    falaEmAndamento = false;
    var overlay = document.getElementById('tts-overlay');
    if (overlay) overlay.classList.remove('active');
    var cb = aoTerminarFalaAtual;
    aoTerminarFalaAtual = null;
    if (typeof cb === 'function') cb();
    processarProximaFala();
}

// Toque na tela durante a fala = pular a fala (útil para criança impaciente ou adulto)
function pularFala() {
    if (!falaEmAndamento) return;
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
    if (audioAtual) { try { audioAtual.pause(); } catch (e) {} audioAtual = null; }
    liberarInteracao(idFalaAtual);
}

function selecionarVozPTBR() {
    if (!('speechSynthesis' in window)) return null;
    var voices = window.speechSynthesis.getVoices();
    return voices.find(function(v) { return v.lang.toLowerCase().replace('_', '-') === 'pt-br'; }) ||
           voices.find(function(v) { return v.lang.toLowerCase().indexOf('pt') === 0; }) ||
           null;
}

function prepararTextoFalado(texto) {
    return texto.replace(/(\d+)\s*:\s*(\d+)/g, 'capítulo $1, versículo $2');
}

function armarSeguranca(id, texto, extra) {
    // duração estimada: ~75 ms por caractere + folga. Se nada avisar o fim, libera.
    var ms = Math.max(2500, texto.length * 75) + (extra || 1500);
    clearTimeout(timerSeguranca);
    timerSeguranca = setTimeout(function() {
        try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
        liberarInteracao(id);
    }, ms);
}

function falarWeb(texto, id) {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
        // sem voz no aparelho: dá um tempinho para ler e segue
        timerSeguranca = setTimeout(function() { liberarInteracao(id); }, Math.min(4000, 800 + texto.length * 30));
        return;
    }
    try {
        window.speechSynthesis.cancel();
        var msg = new SpeechSynthesisUtterance(texto);
        var voz = selecionarVozPTBR();
        if (voz) msg.voice = voz;
        msg.lang = 'pt-BR';
        msg.rate = 0.88;
        msg.pitch = 1.1;
        msg.onend = function() { liberarInteracao(id); };
        msg.onerror = function() { liberarInteracao(id); };
        armarSeguranca(id, texto);
        window.speechSynthesis.speak(msg);
    } catch (e) {
        liberarInteracao(id);
    }
}

function tocarAudioGravado(url, texto, id) {
    var audio = new Audio(url);
    audioAtual = audio;
    audio.onended = function() { audioAtual = null; liberarInteracao(id); };
    audio.onerror = function() { audioAtual = null; falarWeb(texto, id); };
    armarSeguranca(id, texto, 6000);
    var p = audio.play();
    if (p && p.catch) p.catch(function() { audioAtual = null; falarWeb(texto, id); });
}

function falar(texto, aoTerminar) {
    if (!texto) return;
    filaFalas.push({ texto: prepararTextoFalado(texto), aoTerminar: aoTerminar || null });
    processarProximaFala();
}

function processarProximaFala() {
    if (falaEmAndamento || !filaFalas.length) return;

    falaEmAndamento = true;
    bloquearInteracao();
    var fala = filaFalas.shift();
    var texto = fala.texto;
    aoTerminarFalaAtual = fala.aoTerminar;
    var id = ++idFalaAtual;

    var arquivo = MAPA_AUDIO && MAPA_AUDIO[chaveAudio(texto)];
    if (arquivo) tocarAudioGravado('assets/audio/' + arquivo, texto, id);
    else falarWeb(texto, id);
}

// Carregar vozes quando disponíveis
if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = selecionarVozPTBR;
}

document.addEventListener('DOMContentLoaded', function() {
    var overlay = document.getElementById('tts-overlay');
    if (overlay) overlay.addEventListener('click', pularFala);
});
