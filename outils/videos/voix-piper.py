# Fabrique une voix complète avec Piper (fr_FR-siwis) quand il n'y a pas de voix enregistrée :
#   python3 voix-piper.py <slug>.phrases.json <sortie.ogg>   (dossier courant = travail/, voix téléchargée par generer.sh)
# Une phrase après l'autre, 0,45 s de pause entre elles ; les *astérisques* (mots en couleur) sont retirés.
import sys, json, os, subprocess, numpy as np, soundfile as sf, sherpa_onnx
D = "voix/vits-piper-fr_FR-siwis-medium"
phrases = [p.replace("*", "") for p in json.load(open(sys.argv[1]))]
onnx = [x for x in os.listdir(D) if x.endswith(".onnx")][0]
tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
    vits=sherpa_onnx.OfflineTtsVitsModelConfig(model=f"{D}/{onnx}", tokens=f"{D}/tokens.txt", data_dir=os.path.abspath(f"{D}/espeak-ng-data")), num_threads=4)))
morceaux, sr = [], None
for p in phrases:
    a = tts.generate(p, sid=0, speed=1.0); sr = a.sample_rate
    morceaux += [np.array(a.samples), np.zeros(int(0.45 * sr))]
sf.write("_voix.wav", np.concatenate(morceaux), sr)
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", "_voix.wav", "-c:a", "libvorbis", "-q:a", "6", sys.argv[2]], check=True); os.remove("_voix.wav")
print("voix Piper :", sys.argv[2])
