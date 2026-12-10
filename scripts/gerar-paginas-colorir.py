"""Gera assets/colorir/paginas-para-colorir.pdf: capa + uma página A4 por história,
com os personagens do jogo em contorno para colorir, a história curta e o versículo.
Uso: python scripts/gerar-paginas-colorir.py   (precisa de: pip install playwright; playwright install chromium)
"""
import json, re, subprocess, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

RAIZ = Path(__file__).resolve().parent.parent
PERS = RAIZ / "assets" / "personagens"
SAIDA = RAIZ / "assets" / "colorir" / "paginas-para-colorir.pdf"

# lê FASES e FIGURINHAS direto dos arquivos do jogo (via node)
js = """
const vm=require('vm'),fs=require('fs');const c={};
vm.runInNewContext(fs.readFileSync('phases.js','utf8')+';this.F=FASES',c);
const j=fs.readFileSync('jornada.js','utf8');const m=j.match(/var FIGURINHAS = (\\{[\\s\\S]*?\\});/);
const fig=vm.runInNewContext('('+m[1]+')');
console.log(JSON.stringify({fases:c.F.map(f=>({id:f.id,numero:f.numero,titulo:f.titulo,historia:f.historia,versiculo:f.versiculo,
  mapa:Object.entries(f.imagens.mapa).map(([k,v])=>v.src.replace('assets/personagens/','').replace('.svg',''))})),fig}));
"""
dados = json.loads(subprocess.run(["node", "-e", js], cwd=RAIZ, capture_output=True, text=True, check=True).stdout)
IGNORAR = re.compile(r"^(brilho|estrela\d|semente|onda|fogo[2-9]|fruto[2-9]|palm[2-9]|gota|luz|amor[2-9]|lily|mud|scroll|healed)")

def contorno(chave):
    svg = (PERS / f"{chave}.svg").read_text(encoding="utf-8")
    svg = re.sub(r"<style>.*?</style>", "", svg, flags=re.S)
    svg = re.sub(r'(<\w+[^>]*?)fill="[^"]*"([^>]*?)opacity="[^"]*"', r'\1fill="none"\2', svg)   # brilhos de fundo somem
    def troca(m):
        cor = m.group(1).lower()
        return m.group(0) if cor in ("none", "#3b2a1e", "#fff") else 'fill="#FFFFFF"'
    svg = re.sub(r'fill="([^"]*)"', troca, svg)
    def traco(m):   # braços e faixas ficam brancos (para pintar); cajados e linhas finas ficam marrons
        cor = m.group(1).lower()
        if cor == "5a3d2b": return m.group(0)
        if cor in ("8b5a2b", "5d4037", "6d4c41", "558b2f", "43a047", "a0662a"): return 'stroke="#5a3d2b"'
        return 'stroke="#FFFFFF"'
    svg = re.sub(r'stroke="#([0-9A-Fa-f]{3,6})"', traco, svg)
    return svg.replace('viewBox="0 0 200 200"', 'viewBox="25 5 150 192"', 1)   # corta as sobras dos lados

def esc(t): return t.replace("&", "&amp;").replace("<", "&lt;")

paginas = []
paginas.append(f"""<section class="pag capa"><h1>Meu Amigo Jesus</h1><p class="sub">Páginas para colorir</p>
<div class="capa-desenho">{contorno('jesus-guia')}</div><p>28 histórias da vida de Jesus</p>
<p class="url">douglasherzog.github.io/MeuAmigoJesus</p></section>""")
for f in dados["fases"]:
    principal = dados["fig"].get(f["id"], "jesus-guia")
    outros = [k for k in dict.fromkeys(f["mapa"]) if k != principal and not IGNORAR.match(k)]
    outros = sorted(outros, key=lambda k: (not k.startswith("jesus"), outros.index(k)))
    outros = [k for k in outros if k.split("-")[0] != principal.split("-")[0] or k.startswith("jesus")][:2]
    desenhos = "".join(f'<div class="d">{contorno(k)}</div>' for k in [principal] + outros)
    paginas.append(f"""<section class="pag"><div class="topo"><span>Meu Amigo Jesus</span><span>História {f['numero']} de 28</span></div>
<h2>{esc(f['titulo'])}</h2><div class="desenhos n{1 + len(outros)}">{desenhos}</div>
<p class="historia">{esc(f['historia'])}</p><p class="vers">📖 {esc(f['versiculo'])}</p>
<div class="nome">Meu nome: ______________________________</div></section>""")

html = """<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><style>
@page { size: A4; margin: 12mm; }
body { font-family: 'Comic Sans MS', 'Comic Neue', Arial, sans-serif; color: #3E2723; margin: 0; }
.pag { height: 270mm; display: flex; flex-direction: column; align-items: center; page-break-after: always; box-sizing: border-box; }
.pag:last-child { page-break-after: auto; }
.topo { width: 100%; display: flex; justify-content: space-between; font-size: 11pt; color: #8D6E63; border-bottom: 1.5pt dashed #BCAAA4; padding-bottom: 2mm; }
h1 { font-size: 40pt; margin: 20mm 0 2mm; } .sub { font-size: 20pt; margin: 0; } .url { font-size: 12pt; color: #8D6E63; margin-top: auto; }
h2 { font-size: 26pt; margin: 6mm 0 4mm; text-align: center; }
.capa-desenho { width: 140mm; height: 140mm; margin: 10mm 0; } .capa-desenho svg { width: 100%; height: 100%; }
.desenhos { flex: 1; width: 100%; display: flex; align-items: center; justify-content: center; gap: 4mm; min-height: 0; }
.desenhos .d { flex: 1; height: 100%; max-height: 160mm; display: flex; align-items: center; }
.desenhos.n1 .d { max-width: 150mm; } .desenhos .d svg { width: 100%; height: 100%; }
.historia { font-size: 16pt; line-height: 1.4; text-align: center; margin: 6mm 4mm 2mm; }
.vers { font-size: 12pt; color: #6D4C41; text-align: center; margin: 0 4mm 4mm; }
.nome { font-size: 14pt; margin-top: 2mm; align-self: flex-start; }
</style></head><body>""" + "\n".join(paginas) + "</body></html>"

SAIDA.parent.mkdir(parents=True, exist_ok=True)
tmp = SAIDA.parent / "_paginas.html"
tmp.write_text(html, encoding="utf-8")
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    pg.goto(tmp.as_uri()); pg.wait_for_timeout(500)
    pg.pdf(path=str(SAIDA), format="A4", print_background=True, prefer_css_page_size=True)
    b.close()
tmp.unlink()
print(f"{len(paginas)} páginas em {SAIDA.relative_to(RAIZ)} ({SAIDA.stat().st_size // 1024} KB)")
