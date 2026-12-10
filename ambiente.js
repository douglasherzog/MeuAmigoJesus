// AMBIENTE - sons de fundo de cada cenário, gerados no aparelho (Web Audio, sem arquivos).
// Bem baixinhos; ficam ainda mais baixos enquanto Jesus fala.

var AMBIENTE_DE = {
    anunciacao: 'campo', nascimento: 'noite', pastores: 'noite', reismagos: 'vento', templo: 'templo',
    templo12: 'templo', batismo: 'agua', deserto: 'vento', pescadores: 'agua', cana: 'campo', monte: 'campo',
    curaciego: 'campo', paes: 'campo', aguas: 'mar', semeador: 'campo', zaqueu: 'campo', bomsamaritano: 'vento',
    jerusalem: 'campo', ceia: 'templo', getsemani: 'noite', cruz: 'vento', ressurreicao: 'campo', ascensao: 'vento',
    promessa: 'campo', espera: 'templo', pentecostes: 'mar', consolador: 'templo', frutos: 'campo'
};

var ambienteAtual = null;   // { tipo, saida, nos: [], timers: [] }
var VOLUME_AMBIENTE = 0.05;

function ruidoBuffer(seg) {
    var n = Math.floor(audioCtx.sampleRate * seg);
    var buf = audioCtx.createBuffer(1, n, audioCtx.sampleRate);
    var d = buf.getChannelData(0), ultimo = 0;
    for (var i = 0; i < n; i++) {           // ruído "marrom": mais grave e suave
        ultimo = (ultimo + 0.02 * (Math.random() * 2 - 1)) / 1.02;
        d[i] = ultimo * 3.5;
    }
    return buf;
}

function lfo(alvoParam, freq, profundidade, base, nos) {
    var o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.frequency.value = freq; g.gain.value = profundidade;
    alvoParam.value = base;
    o.connect(g); g.connect(alvoParam); o.start();
    nos.push(o, g);
}

function chiado(saida, nos, tipoFiltro, freq, lfoFreq, lfoProf) {
    var src = audioCtx.createBufferSource();
    src.buffer = ruidoBuffer(4); src.loop = true;
    var f = audioCtx.createBiquadFilter(); f.type = tipoFiltro; f.frequency.value = freq;
    var g = audioCtx.createGain();
    src.connect(f); f.connect(g); g.connect(saida);
    if (lfoFreq) lfo(g.gain, lfoFreq, lfoProf, 0.6, nos); else g.gain.value = 0.6;
    src.start();
    nos.push(src, f, g);
}

function piar(saida) {                       // passarinho: 2 ou 3 assobios rápidos
    var t = audioCtx.currentTime, n = 2 + Math.floor(Math.random() * 2), base = 2600 + Math.random() * 1400;
    for (var i = 0; i < n; i++) {
        var o = audioCtx.createOscillator(), g = audioCtx.createGain(), t0 = t + i * 0.13;
        o.type = 'sine';
        o.frequency.setValueAtTime(base, t0);
        o.frequency.exponentialRampToValueAtTime(base * 1.4, t0 + 0.08);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(0.25, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.1);
        o.connect(g); g.connect(saida); o.start(t0); o.stop(t0 + 0.12);
    }
}

function grilo(saida) {                      // grilo: pulsos agudos
    var t = audioCtx.currentTime;
    for (var i = 0; i < 4; i++) {
        var o = audioCtx.createOscillator(), g = audioCtx.createGain(), t0 = t + i * 0.06;
        o.type = 'square'; o.frequency.value = 4400;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(0.05, t0 + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.04);
        o.connect(g); g.connect(saida); o.start(t0); o.stop(t0 + 0.05);
    }
}

function repetir(fn, saida, minMs, maxMs, timers) {
    (function proximo() {
        var id = setTimeout(function() { if (ambienteAtual && ambienteAtual.saida === saida) { fn(saida); proximo(); } },
            minMs + Math.random() * (maxMs - minMs));
        timers.push(id);
    })();
}

function iniciarAmbiente(cenario) {
    var tipo = AMBIENTE_DE[cenario];
    if (ambienteAtual && ambienteAtual.tipo === tipo) return;
    pararAmbiente();
    if (!tipo || typeof initAudioCtx !== 'function') return;
    initAudioCtx();
    if (!audioCtx) return;
    var saida = audioCtx.createGain();
    saida.gain.value = 0.0001;
    saida.connect(audioCtx.destination);
    saida.gain.exponentialRampToValueAtTime(VOLUME_AMBIENTE, audioCtx.currentTime + 1.5);
    var nos = [], timers = [];
    ambienteAtual = { tipo: tipo, saida: saida, nos: nos, timers: timers };

    if (tipo === 'campo') { chiado(saida, nos, 'lowpass', 500, 0.08, 0.2); repetir(piar, saida, 1800, 5000, timers); }
    else if (tipo === 'noite') { chiado(saida, nos, 'lowpass', 300, 0, 0); repetir(grilo, saida, 500, 1400, timers); }
    else if (tipo === 'agua') { chiado(saida, nos, 'lowpass', 900, 0.15, 0.35); }
    else if (tipo === 'mar') { chiado(saida, nos, 'lowpass', 700, 0.12, 0.5); chiado(saida, nos, 'bandpass', 400, 0.05, 0.4); }
    else if (tipo === 'vento') { chiado(saida, nos, 'bandpass', 350, 0.07, 0.45); }
    else if (tipo === 'templo') {
        [110, 165, 220].forEach(function(f, i) {
            var o = audioCtx.createOscillator(), g = audioCtx.createGain();
            o.type = 'sine'; o.frequency.value = f; g.gain.value = [0.18, 0.1, 0.05][i];
            o.connect(g); g.connect(saida); o.start(); nos.push(o, g);
        });
    }
}

function pararAmbiente() {
    if (!ambienteAtual) return;
    var a = ambienteAtual;
    ambienteAtual = null;
    a.timers.forEach(clearTimeout);
    try {
        a.saida.gain.cancelScheduledValues(audioCtx.currentTime);
        a.saida.gain.setValueAtTime(Math.max(a.saida.gain.value, 0.0001), audioCtx.currentTime);
        a.saida.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.8);
    } catch (e) {}
    setTimeout(function() {
        a.nos.forEach(function(n) { try { if (n.stop) n.stop(); n.disconnect(); } catch (e) {} });
        try { a.saida.disconnect(); } catch (e) {}
    }, 900);
}

// Abaixa o ambiente enquanto Jesus fala
setInterval(function() {
    if (!ambienteAtual || !audioCtx) return;
    var alvo = (typeof falando !== 'undefined' && falando) ? VOLUME_AMBIENTE * 0.35 : VOLUME_AMBIENTE;
    try { ambienteAtual.saida.gain.setTargetAtTime(alvo, audioCtx.currentTime, 0.3); } catch (e) {}
}, 400);

// Página escondida (app em segundo plano): silêncio
document.addEventListener('visibilitychange', function() {
    if (document.hidden) pararAmbiente();
    else if (typeof FASES !== 'undefined' && typeof estado !== 'undefined' && estado.etapa <= 2 &&
             document.body.classList.contains('em-jogo')) iniciarAmbiente(FASES[estado.faseIndex].cenario);
});
