# Builds timeline sync data: places each narration line, maps original scene time -> new time.
import json, os
D=os.path.dirname(os.path.abspath(__file__))
import sys
TLF=sys.argv[1] if len(sys.argv)>1 else 'timeline.json'
PF=sys.argv[2] if len(sys.argv)>2 else 'partes1.json'
TL=json.load(open(os.path.join(D,TLF)))
P=json.load(open(os.path.join(D,PF)))
caps=TL['captions'];assert len(caps)==len(P)
anchors=[[0.0,0.0]];voice=[];caps2=[];prev_e=0.0;prev_n=0.0
for i,(cp,parts) in enumerate(zip(caps,P)):
    gap=cp['t']-prev_e
    n0=prev_n+max(gap,0.25)
    s,f=parts[0][1],parts[-1][2];d=max(f-s,0.65*(cp['e']-cp['t']))
    anchors+= [[cp['t'],n0],[cp['e'],n0+d]]
    voice.append([s,f,n0])
    for k,(tx,a,b) in enumerate(parts):
        nxt=(parts[k+1][1] if k+1<len(parts) else None)
        end=b+0.6 if nxt is None else min(nxt,b+0.6)
        caps2.append({"t":round(a-s+n0,3),"e":round(end-s+n0,3),"end_speech":round(b-s+n0,3),"text":tx})
    prev_e=cp['e'];prev_n=n0+d
newdur=prev_n+(TL['duration']-prev_e)
anchors.append([TL['duration'],newdur])
TL['sync']={"anchors":anchors,"duration":round(newdur,3),"voice":voice,"captions":caps2}
json.dump(TL,open(os.path.join(D,TLF),'w'),ensure_ascii=False,indent=1)
print('new duration',round(newdur,2))
