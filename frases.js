// Divide uma fala em frases curtas. Usado pelo jogo (tts.js) e pelo robô das vozes
// (scripts/coletar-frases.js), para que a frase gravada e a frase falada sejam idênticas.
(function(raiz) {
    var EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{2190}-\u{21FF}\u{FE0F}\u{200D}]/gu;

    function prepararTextoFalado(texto) {
        return String(texto || '')
            .replace(/(\d+)\s*:\s*(\d+)/g, 'capítulo $1, versículo $2')
            .replace(EMOJI, '')
            .replace(/\s*—\s*/g, ', ')
            .replace(/\s+-\s+/g, '. ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function dividirFrases(texto) {
        var t = prepararTextoFalado(texto);
        if (!t) return [];
        var partes = t.match(/[^.!?…]+(?:[.!?…]+["”']?|$)/g) || [t];
        var frases = [];
        partes.forEach(function(p) {
            p = p.trim();
            if (!p) return;
            // pedaço sem letras (ex.: só aspas) vai junto com a frase anterior
            if (!/[A-Za-zÀ-ÿ0-9]/.test(p) && frases.length) frases[frases.length - 1] += p;
            else frases.push(p);
        });
        return frases;
    }

    var api = { dividirFrases: dividirFrases, prepararTextoFalado: prepararTextoFalado };
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
    else { raiz.dividirFrases = dividirFrases; raiz.prepararTextoFalado = prepararTextoFalado; }
})(this);
