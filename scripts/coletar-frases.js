// Junta todas as frases que o jogo fala (para menino e para menina) em assets/audio/frases.txt.
// Uso: node scripts/coletar-frases.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const RAIZ = path.join(__dirname, '..');
const { dividirFrases } = require(path.join(RAIZ, 'frases.js'));
const ler = f => fs.readFileSync(path.join(RAIZ, f), 'utf8');

const ctx = { estado: { genero: 'masculino', nome: '' } };
vm.createContext(ctx);
vm.runInContext(ler('phases.js') + ';this.FASES=FASES;this.MEDALHAS=MEDALHAS;', ctx);

// pega uma função do game.js pelo nome, sem rodar o resto (que mexe na tela)
function extrairFuncao(src, nome) {
    const i = src.indexOf('function ' + nome + '(');
    if (i < 0) return '';
    let n = 0, j = src.indexOf('{', i);
    for (let k = j; k < src.length; k++) {
        if (src[k] === '{') n++;
        else if (src[k] === '}' && --n === 0) return src.slice(i, k + 1);
    }
    return '';
}
const game = ler('game.js');
vm.runInContext(extrairFuncao(game, 'adaptarGenero') + '\n' + extrairFuncao(game, 'embaralhar') + '\n' + extrairFuncao(game, 'gerarPerguntasRevisao'), ctx);
const conquistas = (game.match(/var CONQUISTAS_EXTRAS = \[[\s\S]*?\n\];/) || [''])[0];
vm.runInContext(conquistas.replace('var ', 'this.'), ctx);

const textos = [];
const add = t => { if (t) textos.push(String(t)); };

for (const genero of ['masculino', 'feminino']) {
    ctx.estado.genero = genero;
    const g = t => vm.runInContext('adaptarGenero(' + JSON.stringify(t || '') + ')', ctx);
    ctx.FASES.forEach(f => {
        ['historia', 'fala', 'instrucao', 'licao', 'oracao', 'som', 'versiculo', 'titulo'].forEach(k => add(g(f[k])));
        const d = f.dados || {};
        add(d.pergunta); add(d.frase);
        (d.opcoes || []).forEach(o => { add(o); add('A resposta certa é: ' + o); });
        if (typeof ctx.gerarPerguntasRevisao === 'function') {
            try {
                ctx.__f = f;
                const ps = vm.runInContext('gerarPerguntasRevisao(__f)', ctx) || [];
                ps.forEach(p => { add(p.pergunta); (p.opcoes || []).forEach(o => add('A resposta certa é: ' + o)); });
            } catch (e) {}
        }
    });
    add(g('Olá, amigo(a) de Jesus! Vamos começar nossa aventura!'));
}
ctx.MEDALHAS.forEach(m => { add(m.nome); add('Nova medalha: ' + m.nome); });
(ctx.CONQUISTAS_EXTRAS || []).forEach(c => add(c.nome + '! ' + c.desc));

// frases fixas: falar('...') escritas direto no código
for (const arq of ['game.js', 'interactions.js']) {
    for (const m of ler(arq).matchAll(/falar\('((?:[^'\\]|\\.)*)'\)/g)) add(m[1].replace(/\\'/g, "'"));
}
for (let i = 1; i <= 10; i++) add(i + ' de ' + 10 + ' corretas!');

const frases = new Set();
textos.forEach(t => dividirFrases(t).forEach(f => frases.add(f)));
const lista = [...frases].sort((a, b) => a.localeCompare(b, 'pt'));
fs.mkdirSync(path.join(RAIZ, 'assets', 'audio'), { recursive: true });
fs.writeFileSync(path.join(RAIZ, 'assets', 'audio', 'frases.txt'), lista.join('\n') + '\n');
console.log(lista.length + ' frases em assets/audio/frases.txt');
