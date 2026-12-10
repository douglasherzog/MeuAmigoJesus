// Gera os personagens e objetos do jogo em SVG (desenho próprio, leve, fundo transparente).
// Uso: node scripts/gerar-personagens.js  -> grava assets/personagens/<chave>.svg
// Todos usam viewBox 0 0 200 200 e o mesmo estilo (contorno marrom, olhos grandes, bochechas rosadas).

const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, '..', 'assets', 'personagens');
fs.mkdirSync(OUT, { recursive: true });

const LINHA = '#5a3d2b';
const SW = 3;
const PELES = ['#F2C9A0', '#E8B98E', '#C98E5F', '#A86B43', '#7A4A2A'];
const st = (fill, extra = '') => `fill="${fill}" stroke="${LINHA}" stroke-width="${SW}" stroke-linejoin="round" stroke-linecap="round" ${extra}`;

// ---------------------------------------------------------------- pessoa
// o: { pele, tunica, faixa, cabelo, cabeloLongo, barba, barbaCor, veu, turbante, coroa, aureola,
//      pose: normal|abraco|orar|aceno|ajoelhado|frente|apontar, olhos: abertos|fechados|venda,
//      cajado, item(svg na mão), crianca, manto }
function pessoa(o = {}) {
    const pele = o.pele || PELES[1];
    const tun = o.tunica || '#FFFFFF';
    const cab = o.cabelo || '#6B4226';
    const pose = o.pose || 'normal';
    const ajo = pose === 'ajoelhado';
    const baseY = ajo ? 170 : 190;
    let s = '';

    // cajado (atrás)
    if (o.cajado) s += `<path d="M150 70 Q150 50 138 48 Q128 48 128 58" fill="none" stroke="#8B5A2B" stroke-width="6" stroke-linecap="round"/><line x1="150" y1="70" x2="150" y2="${baseY}" stroke="#8B5A2B" stroke-width="6" stroke-linecap="round"/>`;
    // auréola
    if (o.aureola) s += `<ellipse cx="100" cy="22" rx="30" ry="9" fill="none" stroke="#FFD54F" stroke-width="6" opacity=".95"/>`;
    // cabelo longo atrás
    if (o.cabeloLongo) s += `<path d="M70 50 Q68 95 76 104 L124 104 Q132 95 130 50 Z" ${st(cab)}/>`;
    // véu atrás
    if (o.veu) s += `<path d="M66 52 Q60 110 64 132 L136 132 Q140 110 134 52 Q100 14 66 52 Z" ${st(o.veu)}/>`;

    // corpo / túnica
    if (ajo) {
        s += `<path d="M74 88 Q100 80 126 88 L138 160 Q100 176 62 160 Z" ${st(tun)}/>`;
    } else {
        s += `<path d="M74 86 Q100 78 126 86 L144 184 Q100 194 56 184 Z" ${st(tun)}/>`;
        s += `<ellipse cx="84" cy="190" rx="10" ry="5" ${st('#8B5A2B')}/><ellipse cx="116" cy="190" rx="10" ry="5" ${st('#8B5A2B')}/>`;
    }
    if (o.manto) s += `<path d="M74 86 Q66 130 62 ${ajo ? 158 : 182} L80 ${ajo ? 162 : 186} Q84 130 90 84 Z" ${st(o.manto)}/>`;
    if (o.faixa) s += `<path d="M76 92 L124 148" stroke="${o.faixa}" stroke-width="12" stroke-linecap="round"/><path d="M76 92 L124 148" stroke="${LINHA}" stroke-width="1.5" opacity=".35" fill="none"/>`;
    if (o.cinto) s += `<path d="M66 128 Q100 136 134 128" stroke="${o.cinto}" stroke-width="7" fill="none" stroke-linecap="round"/>`;

    // braços
    const mao = (x, y) => `<circle cx="${x}" cy="${y}" r="8" ${st(pele)}/>`;
    const braco = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${LINHA}" stroke-width="17" stroke-linecap="round"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="${tun}" stroke-width="11" stroke-linecap="round"/>`;
    if (pose === 'abraco') s += braco(78, 94, 44, 66) + braco(122, 94, 156, 66) + mao(40, 62) + mao(160, 62);
    else if (pose === 'orar' || (ajo && !o.item)) s += braco(78, 94, 96, 120) + braco(122, 94, 104, 120) + `<path d="M100 104 L94 124 L106 124 Z" ${st(pele)}/>`;
    else if (pose === 'aceno') s += braco(78, 94, 70, 140) + braco(122, 94, 150, 56) + mao(70, 144) + mao(153, 50);
    else if (pose === 'apontar') s += braco(78, 94, 70, 140) + braco(122, 94, 160, 90) + mao(70, 144) + mao(165, 89);
    else if (pose === 'frente' || o.item) s += braco(78, 94, 86, 124) + braco(122, 94, 114, 124) + mao(88, 128) + mao(112, 128);
    else s += braco(78, 94, 70, 140) + braco(122, 94, 130, 140) + mao(70, 144) + mao(130, 144);
    if (o.item) { const k = o.itemEscala || .3; s += `<g transform="translate(${100 - 100 * k} ${124 - 100 * k}) scale(${k})">${o.item}</g>`; }

    // pescoço + cabeça
    s += `<rect x="92" y="74" width="16" height="14" ${st(pele)}/>`;
    s += `<circle cx="100" cy="52" r="28" ${st(pele)}/>`;
    // cabelo de cima
    if (!o.veu && !o.turbante && o.cabelo !== 'careca') {
        s += `<path d="M72 54 Q70 22 100 22 Q130 22 128 54 Q120 36 100 36 Q80 36 72 54 Z" ${st(cab)}/>`;
    }
    if (o.cabelo === 'careca') s += `<path d="M72 56 Q72 44 78 40 M128 56 Q128 44 122 40" stroke="#E0E0E0" stroke-width="8" fill="none" stroke-linecap="round"/>`;
    if (o.veu) s += `<path d="M70 58 Q70 22 100 22 Q130 22 130 58 Q122 34 100 32 Q78 34 70 58 Z" ${st(o.veu)}/>`;
    if (o.turbante) s += `<path d="M70 50 Q70 20 100 20 Q130 20 130 50 Q100 40 70 50 Z" ${st(o.turbante)}/><path d="M72 46 Q100 36 128 46" stroke="${LINHA}" stroke-width="2" fill="none" opacity=".5"/>`;
    if (o.coroa) s += `<path d="M76 30 L80 10 L90 22 L100 6 L110 22 L120 10 L124 30 Z" ${st('#FFD54F')}/><circle cx="100" cy="20" r="3.5" fill="#E53935"/>`;
    if (o.faixaCabeca) s += `<path d="M72 44 Q100 36 128 44" stroke="${o.faixaCabeca}" stroke-width="6" fill="none"/>`;
    // barba
    if (o.barba) s += `<path d="M78 62 Q80 90 100 91 Q120 90 122 62 Q116 76 100 76 Q84 76 78 62 Z" ${st(o.barbaCor || cab)}/>`;

    // rosto
    const ol = o.olhos || 'abertos';
    if (ol === 'fechados' || pose === 'orar' && o.olhos !== 'abertos') {
        s += `<path d="M84 52 Q89 57 94 52 M106 52 Q111 57 116 52" stroke="${LINHA}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    } else if (ol === 'venda') {
        s += `<path d="M72 48 Q100 44 128 48 L128 58 Q100 54 72 58 Z" ${st('#ECEFF1')}/>`;
    } else {
        s += `<g class="olhos"><ellipse cx="89" cy="52" rx="4.5" ry="6" fill="#3b2a1e"/><ellipse cx="111" cy="52" rx="4.5" ry="6" fill="#3b2a1e"/><circle cx="90.5" cy="50" r="1.8" fill="#fff"/><circle cx="112.5" cy="50" r="1.8" fill="#fff"/></g>`;
    }
    s += `<circle cx="80" cy="63" r="5" fill="#FF8A80" opacity=".5"/><circle cx="120" cy="63" r="5" fill="#FF8A80" opacity=".5"/>`;
    if (!o.barba && o.boca === 'triste') s += `<path d="M92 71 Q100 64 108 71" stroke="${LINHA}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M83 60 Q80 66 83 68" stroke="#64B5F6" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    else if (!o.barba) s += `<path d="M92 66 Q100 73 108 66" stroke="${LINHA}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    else s += `<path d="M93 67 Q100 73 107 67" stroke="${LINHA}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;

    if (o.asas) s = asas() + s;
    if (o.crianca) return `<g transform="translate(30 50) scale(.7)">${s}</g>`;
    return s;
}

function asas() {
    return `<path d="M76 96 Q20 60 22 120 Q40 112 52 128 Q60 112 78 120 Z" ${st('#FFFFFF')}/><path d="M124 96 Q180 60 178 120 Q160 112 148 128 Q140 112 122 120 Z" ${st('#FFFFFF')}/>`;
}

// ---------------------------------------------------------------- personagens base
const JESUS = { pele: '#E3B183', tunica: '#FFFFFF', faixa: '#3F7FD9', cabelo: '#6B4226', cabeloLongo: true, barba: true };
const jesus = (pose = 'abraco', extra = {}) => pessoa({ ...JESUS, pose, ...extra });
const maria = (extra = {}) => pessoa({ pele: '#F2C9A0', tunica: '#FFFFFF', veu: '#4A90E2', faixa: '#90CAF9', ...extra });
const jose = (extra = {}) => pessoa({ pele: '#D9A57A', tunica: '#B07A45', cabelo: '#3E2723', barba: true, cinto: '#6D4C41', ...extra });
const crianca = (i, extra = {}) => {
    const cores = ['#FF8A65', '#4FC3F7', '#AED581', '#FFD54F', '#BA68C8', '#F06292'];
    const cab = ['#3E2723', '#212121', '#8D6E63', '#5D4037', '#D7A15E', '#1B1B1B'];
    return pessoa({ pele: PELES[i % 5], tunica: cores[i % 6], cabelo: cab[i % 6], cabeloLongo: i % 2 === 1, crianca: true, pose: 'aceno', ...extra });
};
const discipulo = (i, extra = {}) => {
    const cores = ['#8D6E63', '#5C6BC0', '#26A69A', '#EF6C00', '#7E57C2', '#9E9D24'];
    return pessoa({ pele: PELES[(i + 1) % 5], tunica: cores[i % 6], cabelo: ['#3E2723', '#212121', '#6D4C41', '#4E342E'][i % 4], barba: i % 3 !== 2, cinto: '#5D4037', ...extra });
};

// ---------------------------------------------------------------- objetos
const estrela = (cor = '#FFD54F', brilho = true) =>
    (brilho ? `<circle cx="100" cy="100" r="80" fill="#FFF59D" opacity=".35"/>` : '') +
    `<path d="M100 20 L121 76 L180 78 L133 114 L150 172 L100 138 L50 172 L67 114 L20 78 L79 76 Z" ${st(cor)}/>` +
    `<ellipse cx="88" cy="88" rx="6" ry="8" fill="#3b2a1e"/><ellipse cx="112" cy="88" rx="6" ry="8" fill="#3b2a1e"/><path d="M88 108 Q100 118 112 108" stroke="${LINHA}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const pomba = () => `<circle cx="100" cy="100" r="80" fill="#FFF9C4" opacity=".45"/><path d="M40 100 Q60 40 110 70 Q150 30 172 52 Q150 70 140 96 Q170 120 150 140 Q110 150 80 130 Q50 130 40 100 Z" ${st('#FFFFFF')}/><path d="M92 82 Q120 60 150 48 Q132 84 120 96 Z" ${st('#F5F5F5')}/><circle cx="70" cy="94" r="4" fill="#3b2a1e"/><path d="M48 100 L34 104 L48 108 Z" ${st('#FFB74D')}/>`;
const coracao = (cor = '#E91E63') => `<circle cx="100" cy="104" r="84" fill="#F8BBD0" opacity=".35"/><path d="M100 172 Q24 120 30 72 Q38 30 78 36 Q94 40 100 60 Q106 40 122 36 Q162 30 170 72 Q176 120 100 172 Z" ${st(cor)}/><path d="M58 64 Q62 50 76 50" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>`;
const pao = () => `<ellipse cx="100" cy="110" rx="70" ry="44" ${st('#E0A458')}/><path d="M60 96 Q70 86 80 96 M90 90 Q100 80 110 90 M120 96 Q130 86 140 96" stroke="#A0662A" stroke-width="5" fill="none" stroke-linecap="round"/>`;
const peixe = (dx = 0, dy = 0, cor = '#64B5F6') => `<g transform="translate(${dx} ${dy})"><path d="M30 100 Q70 60 130 100 Q70 140 30 100 Z" ${st(cor)}/><path d="M128 100 L166 76 L160 100 L166 124 Z" ${st(cor)}/><circle cx="56" cy="96" r="5" fill="#3b2a1e"/></g>`;
const cesto = (dentro = '') => `${dentro}<path d="M30 96 L170 96 L152 172 L48 172 Z" ${st('#C68B4E')}/><path d="M40 120 L160 120 M45 144 L155 144 M70 96 L76 172 M100 96 L100 172 M130 96 L124 172" stroke="#8B5A2B" stroke-width="3"/><path d="M50 96 Q100 30 150 96" fill="none" stroke="${LINHA}" stroke-width="9"/><path d="M50 96 Q100 30 150 96" fill="none" stroke="#C68B4E" stroke-width="5"/>`;
const jarra = (cor = '#B5651D', cheio = '') => `<path d="M70 40 L130 40 L124 60 Q160 90 150 140 Q140 180 100 182 Q60 180 50 140 Q40 90 76 60 Z" ${st(cor)}/>${cheio}<path d="M70 40 L130 40" stroke="${LINHA}" stroke-width="6" stroke-linecap="round"/><path d="M68 100 Q100 110 132 100" stroke="#fff" stroke-width="5" fill="none" opacity=".5"/>`;
const gota = () => `<circle cx="100" cy="110" r="74" fill="#B3E5FC" opacity=".45"/><path d="M100 26 Q156 104 150 130 Q140 176 100 176 Q60 176 50 130 Q44 104 100 26 Z" ${st('#4FC3F7')}/><ellipse cx="80" cy="120" rx="9" ry="16" fill="#fff" opacity=".7"/><path d="M86 140 Q100 150 114 140" stroke="${LINHA}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const chama = (cor1 = '#FF7043', cor2 = '#FFD54F') => `<circle cx="100" cy="110" r="74" fill="#FFE0B2" opacity=".5"/><path d="M100 18 Q150 70 146 120 Q142 176 100 178 Q58 176 54 120 Q52 84 80 60 Q82 90 96 96 Q86 54 100 18 Z" ${st(cor1)}/><path d="M100 82 Q128 116 122 144 Q116 166 100 166 Q84 166 80 144 Q78 120 100 82 Z" fill="${cor2}"/>`;
const semente = () => `<ellipse cx="100" cy="110" rx="40" ry="56" ${st('#A1887F')} transform="rotate(20 100 110)"/><path d="M88 80 Q100 110 110 140" stroke="#6D4C41" stroke-width="4" fill="none"/>`;
const terra = () => `<ellipse cx="100" cy="140" rx="90" ry="40" ${st('#6D4C41')}/><path d="M60 128 Q64 96 74 92 M100 124 Q100 80 116 72 M140 128 Q134 100 124 96" stroke="#43A047" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="78" cy="90" rx="12" ry="6" fill="#66BB6A" transform="rotate(-30 78 90)"/><ellipse cx="120" cy="70" rx="14" ry="7" fill="#66BB6A" transform="rotate(-20 120 70)"/>`;
const arvore = () => `<rect x="84" y="110" width="32" height="86" ${st('#8D6E63')}/><path d="M100 120 L70 92 M100 140 L132 112" stroke="${LINHA}" stroke-width="10" stroke-linecap="round"/><path d="M100 120 L70 92 M100 140 L132 112" stroke="#8D6E63" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="66" r="56" ${st('#66BB6A')}/><circle cx="56" cy="92" r="32" ${st('#81C784')}/><circle cx="146" cy="92" r="32" ${st('#81C784')}/>`;
const fruta = (tipo) => {
    const f = {
        maca: `<circle cx="100" cy="112" r="56" ${st('#E53935')}/><path d="M100 58 Q104 40 112 34" stroke="#6D4C41" stroke-width="6" fill="none"/><ellipse cx="124" cy="46" rx="18" ry="9" ${st('#66BB6A')} transform="rotate(-25 124 46)"/>`,
        laranja: `<circle cx="100" cy="112" r="56" ${st('#FB8C00')}/><circle cx="100" cy="60" r="5" fill="#6D4C41"/><ellipse cx="116" cy="52" rx="16" ry="8" ${st('#66BB6A')} transform="rotate(-20 116 52)"/>`,
        uva: [[80,80],[120,80],[100,104],[70,112],[130,112],[86,138],[114,138],[100,164]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="20" ${st('#8E24AA')}/>`).join('') + `<path d="M100 58 L100 36" stroke="#6D4C41" stroke-width="6"/>`,
        pera: `<path d="M100 50 Q130 54 128 96 Q160 124 148 152 Q136 178 100 178 Q64 178 52 152 Q40 124 72 96 Q70 54 100 50 Z" ${st('#C0CA33')}/><path d="M100 50 L104 30" stroke="#6D4C41" stroke-width="6"/>`,
        morango: `<path d="M100 178 Q40 130 50 90 Q60 64 100 70 Q140 64 150 90 Q160 130 100 178 Z" ${st('#E53935')}/><path d="M70 74 L84 52 L100 68 L116 52 L130 74" ${st('#43A047')}/>`,
        banana: `<path d="M40 70 Q60 170 160 150 Q150 136 140 136 Q76 140 66 66 Z" ${st('#FDD835')}/>`,
    };
    return `<circle cx="100" cy="110" r="78" fill="#FFF9C4" opacity=".5"/>` + (f[tipo] || f.maca) + `<circle cx="88" cy="112" r="4" fill="#3b2a1e"/><circle cx="112" cy="112" r="4" fill="#3b2a1e"/><path d="M90 126 Q100 134 110 126" stroke="${LINHA}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
};
const barco = (velas = true) => `<path d="M14 128 L186 128 Q170 176 100 178 Q30 176 14 128 Z" ${st('#8D6E63')}/><path d="M24 140 L176 140" stroke="#5D4037" stroke-width="3"/>` + (velas ? `<line x1="100" y1="128" x2="100" y2="30" stroke="${LINHA}" stroke-width="6"/><path d="M104 34 L160 116 L104 116 Z" ${st('#FFF8E1')}/>` : '');
const ondas = (cor = '#29B6F6') => `<path d="M0 170 Q25 150 50 170 T100 170 T150 170 T200 170 L200 200 L0 200 Z" ${st(cor)}/>`;
const nuvem = () => `<path d="M40 140 Q20 140 22 118 Q24 96 50 98 Q56 66 90 70 Q110 46 140 64 Q176 62 176 100 Q196 108 186 132 Q180 144 160 142 Z" ${st('#FFFFFF')}/>`;
const pergaminho = () => `<rect x="44" y="50" width="112" height="100" ${st('#FFF3E0')}/><rect x="30" y="40" width="20" height="120" rx="10" ${st('#D7A15E')}/><rect x="150" y="40" width="20" height="120" rx="10" ${st('#D7A15E')}/><path d="M62 76 L138 76 M62 96 L138 96 M62 116 L120 116" stroke="#A1887F" stroke-width="5" stroke-linecap="round"/>`;
const biblia = () => `<circle cx="100" cy="100" r="82" fill="#FFF59D" opacity=".45"/><path d="M30 60 Q66 46 100 62 Q134 46 170 60 L170 160 Q134 146 100 162 Q66 146 30 160 Z" ${st('#FFFFFF')}/><path d="M100 62 L100 162" stroke="${LINHA}" stroke-width="3"/><path d="M48 84 L86 80 M48 104 L86 100 M114 80 L152 84 M114 100 L152 104" stroke="#BDBDBD" stroke-width="4" stroke-linecap="round"/><path d="M128 112 L128 140 M120 120 L136 120" stroke="#E53935" stroke-width="5" stroke-linecap="round"/>`;
const calice = () => `<path d="M60 40 L140 40 Q140 100 100 108 Q60 100 60 40 Z" ${st('#FFD54F')}/><path d="M66 52 L134 52 Q130 80 100 88 Q70 80 66 52 Z" fill="#8E24AA"/><rect x="94" y="108" width="12" height="44" ${st('#FFD54F')}/><ellipse cx="100" cy="160" rx="40" ry="12" ${st('#FFD54F')}/>`;
const cruz = () => `<circle cx="100" cy="100" r="86" fill="#FFF59D" opacity=".4"/><rect x="86" y="20" width="28" height="170" rx="4" ${st('#A1887F')}/><rect x="40" y="58" width="120" height="26" rx="4" ${st('#A1887F')}/><path d="M60 150 Q70 120 84 150 M120 150 Q130 120 140 150" stroke="#66BB6A" stroke-width="5" fill="none"/>`;
const pedra = () => `<ellipse cx="100" cy="110" rx="80" ry="72" ${st('#9E9E9E')}/><path d="M60 80 Q70 70 84 74 M120 140 Q136 136 146 124" stroke="#757575" stroke-width="5" fill="none" stroke-linecap="round"/>`;
const tumba = () => `<path d="M10 190 L10 90 Q10 30 100 30 Q190 30 190 90 L190 190 Z" ${st('#BCAAA4')}/><path d="M60 190 L60 120 Q60 90 100 90 Q140 90 140 120 L140 190 Z" fill="#3E2723"/><path d="M80 160 Q100 120 120 160" stroke="#FFD54F" stroke-width="5" fill="none" opacity=".8"/>`;
const ramo = () => `<path d="M60 186 Q100 110 150 20" stroke="#558B2F" stroke-width="7" fill="none" stroke-linecap="round"/>` + [0,1,2,3,4,5].map(i => { const y = 160 - i * 24, x = 72 + i * 13; return `<path d="M${x} ${y} Q${x - 50} ${y - 10} ${x - 58} ${y + 18} Q${x - 30} ${y + 10} ${x} ${y} Z" ${st('#7CB342')}/><path d="M${x} ${y} Q${x + 46} ${y - 30} ${x + 60} ${y - 6} Q${x + 30} ${y - 4} ${x} ${y} Z" ${st('#9CCC65')}/>`; }).join('');
const lirio = () => `<path d="M100 190 L100 90" stroke="#558B2F" stroke-width="6"/><path d="M100 96 Q60 40 74 30 Q96 50 100 80 Q104 50 126 30 Q140 40 100 96 Z" ${st('#FFFFFF')}/><path d="M100 96 Q70 90 50 66 Q80 60 100 86 Q120 60 150 66 Q130 90 100 96 Z" ${st('#FFFDE7')}/><ellipse cx="80" cy="150" rx="22" ry="8" ${st('#7CB342')} transform="rotate(-30 80 150)"/>`;
const mesa = (cima = '') => `<rect x="10" y="120" width="180" height="22" rx="6" ${st('#A1887F')}/><rect x="24" y="142" width="14" height="50" ${st('#8D6E63')}/><rect x="162" y="142" width="14" height="50" ${st('#8D6E63')}/>${cima}`;
const estabulo = () => `<path d="M14 90 L100 24 L186 90 Z" ${st('#A1887F')}/><rect x="28" y="86" width="144" height="104" ${st('#D7B89A')}/><path d="M28 86 L172 86" stroke="${LINHA}" stroke-width="4"/><path d="M40 120 L160 120 M40 150 L160 150" stroke="#B08968" stroke-width="3"/><path d="M60 190 L60 130 L140 130 L140 190" fill="#6D4C41" opacity=".25"/>`;
const manjedoura = (bebe = true) => `<path d="M40 130 L160 130 L146 168 L54 168 Z" ${st('#B07A45')}/><path d="M48 168 L36 196 M152 168 L164 196" stroke="${LINHA}" stroke-width="8" stroke-linecap="round"/><path d="M42 132 Q60 118 80 128 Q100 116 120 128 Q140 118 158 132" ${st('#F4D35E')}/>` + (bebe ? bebeJesus(0, -10) : '');
const bebeJesus = (dx = 0, dy = 0) => `<g transform="translate(${dx} ${dy})"><ellipse cx="100" cy="126" rx="40" ry="20" ${st('#FFFFFF')}/><circle cx="72" cy="114" r="18" ${st('#F2C9A0')}/><ellipse cx="72" cy="92" rx="22" ry="6" fill="none" stroke="#FFD54F" stroke-width="4"/><path d="M64 114 Q67 117 70 114 M74 114 Q77 117 80 114" stroke="${LINHA}" stroke-width="2.5" fill="none"/><path d="M68 122 Q72 125 76 122" stroke="${LINHA}" stroke-width="2" fill="none"/></g>`;
const presente = (cor) => `<rect x="50" y="80" width="100" height="90" ${st(cor)}/><rect x="40" y="64" width="120" height="24" ${st(cor)}/><path d="M100 64 L100 170" stroke="#FFD54F" stroke-width="12"/>`;
const lama = () => `<ellipse cx="100" cy="130" rx="74" ry="40" ${st('#795548')}/><circle cx="76" cy="122" r="8" fill="#5D4037"/><circle cx="122" cy="138" r="10" fill="#5D4037"/>`;
const olhos = () => `<circle cx="100" cy="100" r="82" fill="#FFF59D" opacity=".5"/><ellipse cx="66" cy="100" rx="30" ry="22" ${st('#FFFFFF')}/><ellipse cx="134" cy="100" rx="30" ry="22" ${st('#FFFFFF')}/><circle cx="66" cy="100" r="13" fill="#6D4C41"/><circle cx="134" cy="100" r="13" fill="#6D4C41"/><circle cx="70" cy="96" r="5" fill="#fff"/><circle cx="138" cy="96" r="5" fill="#fff"/><path d="M36 60 L46 72 M100 46 L100 62 M164 60 L154 72" stroke="#FFB300" stroke-width="6" stroke-linecap="round"/>`;
const jumento = () => `<ellipse cx="96" cy="128" rx="62" ry="32" ${st('#9E9E9E')}/><path d="M48 150 L46 192 M72 152 L72 192 M120 152 L122 192 M144 148 L148 192" stroke="${LINHA}" stroke-width="12" stroke-linecap="round"/><path d="M48 150 L46 192 M72 152 L72 192 M120 152 L122 192 M144 148 L148 192" stroke="#9E9E9E" stroke-width="7" stroke-linecap="round"/><path d="M144 110 Q160 70 176 74 Q194 80 190 104 Q184 118 160 124 Z" ${st('#9E9E9E')}/><path d="M158 78 L150 42 L166 70 M172 74 L176 38 L180 74" ${st('#9E9E9E')}/><circle cx="176" cy="92" r="4" fill="#3b2a1e"/>`;
const brilho = (r = 86) => `<circle cx="100" cy="100" r="${r}" fill="#FFF59D" opacity=".45"/>`;

// grupo: compõe várias figuras dentro do mesmo quadro 200x200
const g = (svg, x = 0, y = 0, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${svg}</g>`;

// ---------------------------------------------------------------- mapa chave -> desenho
const reiCores = ['#7E57C2', '#C62828', '#2E7D32'];
const D = {
    // 1 Anunciação
    'mary-kneeling': maria({ pose: 'ajoelhado', olhos: 'fechados' }),
    'anjo-gabriel': brilho() + pessoa({ pele: '#F7D7B5', tunica: '#FFFFFF', cabelo: '#F9C74F', asas: true, aureola: true, pose: 'aceno', faixa: '#FFD54F' }),
    'lily-flower': lirio(),
    // 2 Nascimento
    'star-bethlehem': estrela(),
    'angel': brilho() + pessoa({ pele: '#F7D7B5', tunica: '#FFFFFF', cabelo: '#F9C74F', asas: true, aureola: true, pose: 'abraco' }),
    'stable': estabulo() + g(manjedoura(), 20, 0, .8),
    'baby-jesus': manjedoura(),
    'mary-jose': g(maria({ pose: 'orar' }), -20, 10, .75) + g(jose({ cajado: true }), 70, 10, .75),
    // 3 Pastores
    'pastor1': pessoa({ pele: PELES[2], tunica: '#C8A165', turbante: '#E57373', barba: true, cabelo: '#3E2723', cajado: true, pose: 'aceno' }),
    'pastor2': pessoa({ pele: PELES[1], tunica: '#A1887F', turbante: '#64B5F6', barba: true, cabelo: '#5D4037', cajado: true, pose: 'normal' }),
    'pastor3': pessoa({ pele: PELES[3], tunica: '#BCAAA4', turbante: '#81C784', cabelo: '#212121', cajado: true, pose: 'aceno', crianca: true }),
    // 4 Reis Magos
    'estrela1': estrela('#FFE082'), 'estrela2': estrela('#FFD54F'), 'estrela3': estrela('#FFCA28'), 'estrela4': estrela('#FFC107'),
    'big-star': estrela('#FFEB3B'),
    // 5 Simeão
    'simeao-old': pessoa({ pele: '#E8B98E', tunica: '#EFEBE9', cabelo: '#E0E0E0', barba: true, barbaCor: '#F5F5F5', pose: 'frente', item: bebeJesus(28, -26), itemEscala: .62, manto: '#8D6E63' }),
    'baby-in-arms': brilho() + bebeJesus(30, -20),
    'mary-jose-temple': g(maria({ pose: 'frente' }), -20, 10, .75) + g(jose({}), 70, 10, .75),
    // 6 Jesus aos 12
    'jesus-boy': pessoa({ ...JESUS, barba: false, cabeloLongo: false, crianca: true, pose: 'apontar' }),
    'teachers': g(pessoa({ pele: PELES[1], tunica: '#90A4AE', cabelo: '#BDBDBD', barba: true, barbaCor: '#E0E0E0', turbante: '#ECEFF1' }), -20, 10, .75) + g(pessoa({ pele: PELES[2], tunica: '#A1887F', cabelo: '#9E9E9E', barba: true, barbaCor: '#EEEEEE', turbante: '#D7CCC8', pose: 'frente' }), 70, 10, .75),
    'scroll': pergaminho(),
    // 7 Batismo
    'jesus-river': jesus('orar', { olhos: 'fechados' }) + ondas('#4FC3F7'),
    'dove': pomba(),
    'joao-batista': pessoa({ pele: PELES[2], tunica: '#A1887F', cabelo: '#4E342E', cabeloLongo: true, barba: true, cinto: '#5D4037', pose: 'apontar' }),
    // 8 Deserto
    'jesus-in-desert': jesus('orar'),
    'food-temptation': pao(),
    'bible': biblia(),
    // 9 Pescadores
    'p1': discipulo(0, { pose: 'aceno', faixaCabeca: '#E53935' }), 'p2': discipulo(1, { pose: 'aceno' }), 'p3': discipulo(2, { pose: 'aceno', faixaCabeca: '#FFD54F' }), 'p4': discipulo(3, { pose: 'aceno' }),
    'boat': barco() + ondas(),
    // 10 Caná
    'jarra1': jarra('#B5651D'), 'jarra2': jarra('#A0522D'), 'jarra3': jarra('#C1773C'),
    'jesus-cana': brilho() + jesus('abraco'),
    'wedding-table': mesa(g(jarra('#B5651D', `<path d="M74 60 Q100 70 126 60 L124 70 Q100 80 76 70 Z" fill="#8E24AA"/>`), 20, 30, .45) + g(pao(), 90, 50, .4)),
    // 11 Bem-aventuranças
    'jesus-on-mountain': jesus('abraco'),
    'c1': crianca(0), 'c2': crianca(1), 'c3': crianca(2),
    // 12 Cego
    'blind-man': pessoa({ pele: PELES[2], tunica: '#9E9E9E', cabelo: '#424242', barba: true, olhos: 'venda', pose: 'frente', cajado: true }),
    'jesus-healer': jesus('apontar'),
    'mud': lama(),
    'healed-eyes': olhos(),
    // 13 Pães
    'basket': cesto(g(pao(), 20, 30, .6) + peixe(30, -14, '#64B5F6')),
    'food-items': g(pao(), -20, 20, .7) + g(pao(), 60, 20, .7) + peixe(0, 50, '#64B5F6') + peixe(40, 76, '#4FC3F7'),
    'jesus-bread': jesus('frente', { item: pao() }),
    // 14 Águas
    'jesus-walking': brilho() + jesus('abraco') + ondas('#4FC3F7'),
    'boat-storm': barco() + ondas('#0277BD') + g(discipulo(1, { pose: 'abraco' }), 50, 10, .5),
    'disciples-scared': g(discipulo(0, { pose: 'abraco' }), -20, 10, .7) + g(discipulo(4, { pose: 'abraco' }), 80, 10, .7),
    // 15 Semeador
    'semente1': semente(), 'semente2': semente(), 'semente3': semente(),
    'boa-terra': terra(),
    'farmer': pessoa({ pele: PELES[3], tunica: '#AED581', cabelo: '#3E2723', barba: true, turbante: '#FFF8E1', pose: 'aceno', cinto: '#6D4C41' }),
    // 16 Zaqueu
    'tree': arvore(),
    'zaqueu': pessoa({ pele: PELES[1], tunica: '#43A047', cabelo: '#3E2723', barba: true, pose: 'aceno', crianca: true }),
    'jesus-looks-up': jesus('aceno'),
    // 17 Bom Samaritano
    'cena-ferido': pessoa({ pele: PELES[1], tunica: '#BDBDBD', cabelo: '#5D4037', olhos: 'fechados', pose: 'ajoelhado' }),
    'cena-sacerdote': pessoa({ pele: PELES[1], tunica: '#ECEFF1', manto: '#5C6BC0', turbante: '#FFFFFF', barba: true, cabelo: '#9E9E9E' }),
    'cena-samaritano': pessoa({ pele: PELES[3], tunica: '#FF8A65', turbante: '#FFD54F', barba: true, cabelo: '#212121', pose: 'abraco' }),
    'cena-cuidado': g(pessoa({ pele: PELES[3], tunica: '#FF8A65', turbante: '#FFD54F', barba: true, cabelo: '#212121', pose: 'frente' }), 40, 10, .7) + g(pessoa({ pele: PELES[1], tunica: '#BDBDBD', cabelo: '#5D4037', pose: 'ajoelhado' }), -20, 30, .7) + g(coracao('#EC407A'), 120, 0, .35),
    // 18 Jerusalém
    'palm1': ramo(), 'palm2': ramo(), 'palm3': ramo(), 'palm4': ramo(),
    'jesus-on-donkey': g(jesus('aceno'), 22, 14, .6) + jumento(),
    // 19 Ceia
    'last-bread': pao(),
    'last-wine': calice(),
    'disciples-table': [0, 1, 2].map(i => g(discipulo(i, { pose: 'frente' }), -10 + i * 64, 0, .55)).join('') + mesa(),
    'jesus-at-table': jesus('frente', { item: pao() }),
    // 20 Getsêmani
    'gota1': gota(), 'gota2': gota(), 'gota3': gota(), 'gota4': gota(), 'gota5': gota(),
    'jesus-praying': jesus('ajoelhado', { olhos: 'fechados' }),
    // 21 Cruz (gentil, sem sofrimento)
    'love-heart': coracao('#AB47BC'),
    'cross-gentle': cruz(),
    'child-prays': crianca(3, { pose: 'orar', olhos: 'fechados' }),
    // 22 Ressurreição
    'stone': pedra(),
    'tomb': tumba(),
    'jesus-risen': brilho(92) + jesus('abraco', { aureola: true }),
    // 23 Ascensão
    'jesus-ascend': brilho(92) + nuvem() + g(jesus('abraco', { aureola: true }), 30, -10, .7),
    'disciples-watching': [0, 1, 2].map(i => g(discipulo(i + 2, { pose: 'aceno' }), -10 + i * 64, 20, .55)).join(''),
    // 24 Promessa
    'jesus-promessa': jesus('abraco') + g(pomba(), 120, 0, .4),
    // 25 Espera em oração
    'amigo1': discipulo(0, { pose: 'orar', olhos: 'fechados' }), 'amigo2': maria({ pose: 'orar', olhos: 'fechados' }),
    'amigo3': discipulo(2, { pose: 'orar', olhos: 'fechados' }), 'amigo4': discipulo(5, { pose: 'orar', olhos: 'fechados' }),
    // 26 Pentecostes
    'fogo1': chama(), 'fogo2': chama('#FF5722'), 'fogo3': chama('#FF7043', '#FFF176'), 'fogo4': chama('#F4511E'), 'fogo5': chama('#FF8A65', '#FFEE58'),
    // 27 Consolador
    'coracao-consolador': coracao('#AB47BC') + g(pomba(), 50, 40, .5),
    // 28 Frutos
    'fruto1': fruta('maca'), 'fruto2': fruta('uva'), 'fruto3': fruta('laranja'), 'fruto4': fruta('pera'), 'fruto5': fruta('morango'), 'fruto6': fruta('banana'),
};

// Jesus como "guia" (usado na tela de nome e na cena final)
D['jesus-guia'] = jesus('abraco');
D['jumento'] = jumento();
D['brilho1'] = D['brilho2'] = D['brilho3'] = `<circle cx="100" cy="100" r="70" fill="#FFF59D" opacity=".5"/><path d="M100 20 Q108 92 180 100 Q108 108 100 180 Q92 108 20 100 Q92 92 100 20 Z" ${st('#FFE082')}/><circle cx="100" cy="100" r="16" fill="#FFFDE7"/>`;
const camelo = () => `<path d="M30 120 Q40 80 70 96 Q86 60 106 92 Q120 70 136 96 L150 96 Q170 60 182 70 Q190 80 176 92 L168 124 Q150 140 120 138 L60 138 Q34 136 30 120 Z" ${st('#D7A15E')}/><path d="M56 136 L52 192 M78 138 L78 192 M128 138 L130 192 M150 132 L156 192" stroke="${LINHA}" stroke-width="11" stroke-linecap="round"/><path d="M56 136 L52 192 M78 138 L78 192 M128 138 L130 192 M150 132 L156 192" stroke="#D7A15E" stroke-width="6" stroke-linecap="round"/><circle cx="178" cy="78" r="3.5" fill="#3b2a1e"/>`;
D['reis-magos'] = g(camelo(), 70, 30, .65) + [0, 1, 2].map(i => g(pessoa({ pele: PELES[[1, 3, 2][i]], tunica: reiCores[i], coroa: true, barba: i !== 1, cabelo: ['#9E9E9E', '#212121', '#5D4037'][i], pose: 'frente', item: presente(['#FFD54F', '#E91E63', '#4FC3F7'][i]) }), -4 + i * 46, 88, .54)).join('');
D['ovelha'] = `<ellipse cx="100" cy="120" rx="66" ry="44" ${st('#FFFFFF')}/>` + [[50,96],[80,82],[112,80],[144,94],[60,140],[140,140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" ${st('#FFFFFF')}/>`).join('') + `<path d="M64 156 L62 190 M92 160 L92 190 M112 160 L112 190 M138 156 L140 190" stroke="${LINHA}" stroke-width="8" stroke-linecap="round"/><ellipse cx="166" cy="104" rx="26" ry="22" ${st('#5D4037')}/><g class="olhos"><circle cx="160" cy="100" r="4" fill="#fff"/><circle cx="176" cy="100" r="4" fill="#fff"/><circle cx="161" cy="101" r="2" fill="#000"/><circle cx="177" cy="101" r="2" fill="#000"/></g>`;
D['baby-manger'] = manjedoura();
D['jesus-chama'] = jesus('aceno');
D['jarra-vinho'] = jarra('#B5651D', `<path d="M72 62 Q100 74 128 62 L126 76 Q100 88 74 76 Z" fill="#8E24AA"/>`) + `<circle cx="150" cy="40" r="10" fill="#FFF59D"/><circle cx="40" cy="60" r="7" fill="#FFF59D"/>`;
['c1', 'c2', 'c3'].forEach((k, i) => { D[k + '-triste'] = crianca(i, { pose: 'normal', boca: 'triste' }); });
D['blind-man-curado'] = brilho() + pessoa({ pele: PELES[2], tunica: '#9E9E9E', cabelo: '#424242', barba: true, pose: 'abraco' });
D['onda'] = `<path d="M10 150 Q40 60 90 90 Q70 110 100 120 Q140 60 190 110 L190 170 L10 170 Z" ${st('#0288D1')}/><path d="M30 120 Q50 100 70 108 M120 100 Q140 86 160 96" stroke="#E1F5FE" stroke-width="7" fill="none" stroke-linecap="round"/>`;
D['onda-calma'] = `<path d="M10 150 Q55 136 100 150 T190 150 L190 170 L10 170 Z" ${st('#4FC3F7')}/>`;
D['multidao'] = [0, 1, 2].map(i => g(crianca(i, { pose: i % 2 ? 'aceno' : 'normal' }), -22 + i * 56, 36, .64)).join('');
D['broto'] = `<path d="M100 180 Q98 130 100 96" stroke="#43A047" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M100 120 Q60 90 50 110 Q70 130 100 120 Z" ${st('#66BB6A')}/><path d="M100 104 Q140 70 154 92 Q132 116 100 104 Z" ${st('#81C784')}/><ellipse cx="100" cy="182" rx="40" ry="10" fill="#6D4C41"/>`;
D['curativo'] = `<circle cx="100" cy="100" r="78" fill="#FFF9C4" opacity=".6"/><rect x="34" y="78" width="132" height="44" rx="22" ${st('#FFCC80')} transform="rotate(-25 100 100)"/><rect x="78" y="80" width="44" height="40" rx="6" ${st('#FFF3E0')} transform="rotate(-25 100 100)"/><path d="M92 96 L108 96 M100 88 L100 104" stroke="#E53935" stroke-width="5" stroke-linecap="round" transform="rotate(-25 100 100)"/>`;
D['ferido-curado'] = pessoa({ pele: PELES[1], tunica: '#BDBDBD', cabelo: '#5D4037', pose: 'abraco', faixaCabeca: '#FFF3E0' });
D['cruz-luz'] = [0,1,2,3,4,5,6,7].map(i => `<path d="M100 100 L${100 + 96 * Math.cos(i * Math.PI / 4)} ${100 + 96 * Math.sin(i * Math.PI / 4)}" stroke="#FFE082" stroke-width="10" stroke-linecap="round" opacity=".8"/>`).join('') + cruz() + coracao('#EC407A').replace('<circle cx="100" cy="104" r="84" fill="#F8BBD0" opacity=".35"/>', '').replace(/<path d="M100 172/, '<path transform="translate(70 40) scale(.3)" d="M100 172');
D['agua-odre'] = jarra('#90CAF9');
[0, 1, 2].forEach(i => {
    const base = { pele: PELES[(i * 2 + 1) % 5], tunica: ['#5C6BC0', '#26A69A', '#EF6C00'][i], cabelo: ['#3E2723', '#212121', '#6D4C41'][i], cinto: '#5D4037' };
    D['amigo-triste' + (i + 1)] = pessoa({ ...base, boca: 'triste' });
    D['amigo-feliz' + (i + 1)] = pessoa({ ...base, pose: 'abraco' });
});
D['cesto-vazio'] = cesto('');
D['nuvem-alta'] = nuvem();
D['pao-peixe'] = g(pao(), 0, -10, .6) + peixe(10, 50, '#64B5F6');

let n = 0;
for (const [k, corpo] of Object.entries(D)) {
    let h = 0; for (const ch of k) h = (h * 31 + ch.charCodeAt(0)) % 997;
    const atraso = (h % 40) / 10;   // cada personagem pisca num tempo diferente
    const estilo = corpo.includes('class="olhos"')
        ? `<style>.olhos{transform-box:fill-box;transform-origin:center;animation:piscar 4.6s ${atraso}s infinite}@keyframes piscar{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.12)}}</style>`
        : '';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${estilo}${corpo}</svg>`;
    fs.writeFileSync(path.join(OUT, k + '.svg'), svg);
    n++;
}
console.log(n + ' desenhos gravados em assets/personagens');
