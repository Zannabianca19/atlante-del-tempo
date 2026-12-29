# registra la voce narrante di Mantova in 3D: solo le schede nuove o cambiate -> mantova/voce/*.mp3 e mantova/voci.js
# prima: pip install piper-tts kokoro-onnx phonemizer soundfile sherpa-onnx; ffmpeg; e in questa cartella (non vanno nel repository):
#  it_IT-paola-medium.onnx e .onnx.json da https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models (vits-piper-it_IT-paola-medium)
#  facoltativo, per riascoltare e rifare le frasi venute male: sherpa-onnx-whisper-small da .../releases/tag/asr-models
# uso: node testo.mjs && python3 registra.py ; le righe DUBBIO sono frasi da controllare a orecchio
import voce as V,json,os,hashlib,subprocess,re,soundfile as sf
R='../../../mantova/';o=json.load(open('testi.json'));os.makedirs(R+'voce',exist_ok=True);J=R+'voci.js'
M=json.loads(re.search(r'VOCI=(\{.*\});',open(J).read())[1]) if os.path.exists(J) else {}
VERS='paola2 ' # si cambia se cambia la voce: rifa' tutto
V.init()
def scrivi():open(J,'w').write('// audio della voce narrante: id della scheda -> [impronta del testo, durata in secondi]; generato da sorgenti/mantova/voce/registra.py\nwindow.VOCI='+json.dumps(M,separators=(',',':'))+';\n')
for k in [k for k in M if k not in o]:M.pop(k);os.remove(R+f'voce/{k}.mp3')
for k,t in o.items():
    h=hashlib.md5((VERS+t).encode()).hexdigest()[:8]
    if M.get(k,[0])[0]==h:continue
    w,n=V.dici(t);sf.write('/tmp/v.wav',w,V.SR)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/v.wav','-af','highpass=f=70,loudnorm=I=-18:TP=-2','-ar',str(V.SR),'-ac','1','-b:a','44k',R+f'voce/{k}.mp3'],check=True)
    M[k]=[h,round(len(w)/V.SR,1)];scrivi();print(k,M[k],*['\n   DUBBIO '+str(x) for x in n],flush=True)
scrivi()
