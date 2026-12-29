# voce narrante: Piper "paola" (it_IT, media), da registrazioni di una donna italiana (dati CC0)
import re,difflib,unicodedata,os,numpy as np
from piper import PiperVoice,SynthesisConfig
SR=22050;P=None
CFG=SynthesisConfig(length_scale=1.13,noise_scale=.6,noise_w_scale=.72)
# pronunce sbagliate dal traduttore in fonemi -> giuste
FIX=[('dʒˈeffels','ɡˈɛffels'),('kavoˈur','kavˈur'),('loˈuvre','lˈuvr'),('ofˈɛr','ˈɔfer'),('leˈarko','lˈearko'),('dzʊkːˈaro','tsˈukːaro'),('dzˈɔff','dzˈɔf'),('krˈikton','krˈajton'),('dʒˈeɪmz','dʒˈɛjms'),('hˈampton kˈoʊrt','ˈampton kˈɔrt'),('witˈoʊt frontjˈɛrs','wiðˈaut frontˈirs'),('mjˈɔllis','mjollˈis')]
def init():
    global P
    if P is None:P=PiperVoice.load('it_IT-paola-medium.onnx')
B=None
def fonemi(t):
    # trascrizione con espeak "classico" (phonemizer), quella con cui la voce e' stata addestrata: con quella interna di Piper le r escono deboli
    global B
    if B is None:
        import kokoro_onnx.tokenizer as k;k.Tokenizer() # imposta la libreria espeak
        from phonemizer.backend import EspeakBackend;B=EspeakBackend('it',preserve_punctuation=True,with_stress=True)
    t=t.replace('1°','primo').replace('AMO','A, emme, o');r=[]
    for x in re.findall(r'[^.!?]+[.!?]*',t):
        if not re.search(r'\w',x):continue
        s=re.sub(r'\([a-z]+\)','',B.phonemize([x.strip()],strip=True)[0])
        for a,b in FIX:s=s.replace(a,b)
        r.append(list(unicodedata.normalize('NFD',s)))
    return r
def pezzi(t):
    f=[x.strip() for x in re.findall(r'[^.!?]+[.!?]*',t) if re.search(r'\w',x)];o=[f[0]];c=''
    for x in f[1:]:
        if c and len(c)+len(x)>230:o.append(c);c=x
        else:c=(c+' '+x).strip()
    return o+([c] if c else [])
def rif(w,a,b):
    i=np.where(abs(w)>.012)[0];return w[max(0,i[0]-int(a*SR)):i[-1]+int(b*SR)] if len(i) else w
def uno(p):
    L=[]
    for f in fonemi(p):
        r=P.phoneme_ids_to_audio(P.phonemes_to_ids(f),syn_config=CFG);w=r[0] if isinstance(r,tuple) else r
        w=np.asarray(w,'f4');w=w/32768 if abs(w).max()>2 else w;L+=[rif(w,.03,.12),np.zeros(int(SR*.3),'f4')]
    return np.concatenate(L[:-1])
RC=None;W='sherpa-onnx-whisper-small/'
def ascolta(w):
    global RC
    import sherpa_onnx as s
    if RC is None:RC=s.OfflineRecognizer.from_whisper(encoder=W+'small-encoder.int8.onnx',decoder=W+'small-decoder.int8.onnx',tokens=W+'small-tokens.txt',language='it',num_threads=2)
    y=np.interp(np.arange(int(len(w)*16000/SR))*SR/16000,np.arange(len(w)),w).astype('f4');st=RC.create_stream();st.accept_waveform(16000,y);RC.decode_stream(st);return st.result.text
def nor(t):
    t=unicodedata.normalize('NFD',t.lower());return re.sub(r'\s+',' ',re.sub(r'[^a-z ]',' ',re.sub('[\u0300-\u036f]','',t))).strip()
def voto(a,b):return difflib.SequenceMatcher(None,nor(a),nor(b),autojunk=False).ratio()
def dici(t):
    '''audio del testo; ogni pezzo si riascolta (se c'e' il riconoscitore) e se viene male si riprova'''
    o=[];nota=[]
    for i,p in enumerate(pezzi(t)):
        best=(-1,None,'')
        for k in range(4):
            w=uno(p)
            if i==0 or not os.path.isdir(W):best=(1,w,'');break
            h=ascolta(w);q=voto(p,h)
            if q>best[0]:best=(q,w,h)
            if q>.965:break
        if best[0]<.94:nota.append((round(best[0],2),p,best[2]))
        o+=[best[1],np.zeros(int(SR*(.5 if i==0 else .34)),'f4')]
    return np.concatenate(o[:-1]),nota
