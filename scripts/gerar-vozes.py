"""Grava cada frase de assets/audio/frases.txt com o Piper (voz pt_BR) em mp3.

Gera assets/audio/<hash>.mp3 e assets/audio/mapa.json ({frase: arquivo}).
Frases já gravadas não são regravadas; mp3 que não são mais usados são apagados.
Uso: python scripts/gerar-vozes.py --modelo /caminho/pt_BR-faber-medium.onnx
Precisa de: pip install piper-tts, sox e ffmpeg.
"""
import argparse, hashlib, json, subprocess, sys, tempfile, wave
from pathlib import Path
from piper import PiperVoice, SynthesisConfig

PASTA = Path(__file__).resolve().parent.parent / "assets" / "audio"


def nome_arquivo(frase, voz, ajuste):
    return hashlib.sha256(f"piper|{voz}|{ajuste}|{frase}".encode("utf-8")).hexdigest()[:16] + ".mp3"


def gravar(voice, texto, destino, pitch, tempo, length_scale):
    with tempfile.TemporaryDirectory() as tmp:
        bruto, ajustado = Path(tmp) / "bruto.wav", Path(tmp) / "ajustado.wav"
        with wave.open(str(bruto), "wb") as wav:
            voice.synthesize_wav(texto.replace('"', '').replace('“', '').replace('”', ''), wav,
                                 SynthesisConfig(length_scale=length_scale))
        efeitos = []
        if pitch:
            efeitos += ["pitch", str(pitch)]
        if tempo and tempo != 1:
            efeitos += ["tempo", str(tempo)]
        # silêncio curtinho no começo e no fim: a frase nunca parece cortada
        subprocess.run(["sox", str(bruto), str(ajustado), *efeitos, "pad", "0.05", "0.25"], check=True, capture_output=True)
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(ajustado), "-ac", "1", "-ar", "22050",
                        "-codec:a", "libmp3lame", "-b:a", "40k", str(destino)], check=True)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--modelo", required=True)
    p.add_argument("--pitch", type=int, default=0)
    p.add_argument("--tempo", type=float, default=0.95, help="0.95 = um pouco mais devagar, bom para crianças")
    p.add_argument("--length-scale", type=float, default=1.0)
    p.add_argument("--frases", default=str(PASTA / "frases.txt"))
    p.add_argument("--saida", default=str(PASTA))
    p.add_argument("--sem-limpeza", action="store_true")
    a = p.parse_args()

    saida = Path(a.saida); saida.mkdir(parents=True, exist_ok=True)
    frases = [l.strip() for l in Path(a.frases).read_text(encoding="utf-8").splitlines() if l.strip()]
    voz = Path(a.modelo).stem
    ajuste = f"p{a.pitch}t{a.tempo}l{a.length_scale}"
    voice = PiperVoice.load(a.modelo)

    mapa, novas = {}, 0
    for i, frase in enumerate(frases, 1):
        arq = nome_arquivo(frase, voz, ajuste)
        mapa[frase] = arq
        destino = saida / arq
        if destino.exists() and destino.stat().st_size > 0:
            continue
        gravar(voice, frase, destino, a.pitch, a.tempo, a.length_scale)
        novas += 1
        if novas % 100 == 0:
            print(f"  {i}/{len(frases)} ...", flush=True)

    removidos = 0
    if not a.sem_limpeza:
        usados = set(mapa.values())
        for f in saida.glob("*.mp3"):
            if f.name not in usados:
                f.unlink(); removidos += 1

    if not a.sem_limpeza:
        (saida / "mapa.json").write_text(json.dumps(mapa, ensure_ascii=False, indent=0, sort_keys=True) + "\n", encoding="utf-8")
    print(f"Frases: {len(frases)} | gravadas agora: {novas} | antigas removidas: {removidos}")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
