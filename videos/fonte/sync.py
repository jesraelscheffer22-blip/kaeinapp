# Builds timeline sync data: places each narration line, maps original scene time -> new time.
import json, os
D=os.path.dirname(os.path.abspath(__file__))
TL=json.load(open(os.path.join(D,'timeline.json')))
# parts per line: (text, audio_start, audio_end) in narracao.mp3 time
P=[
 [("No dia em que eu nasci,",0.0,1.44),("eu tinha *mil *pontos.",2.12,3.63)],
 [("Hoje...",4.34,4.86),("eu tenho *sete.",5.29,6.19)],
 [("Deixa eu te explicar *o *meu *mundo.",6.74,7.94)],
 [("Aqui,",8.15,8.65),("todo mundo nasce com um *número em cima da cabeça.",8.85,11.09)],
 [("Ajudou alguém?",11.41,12.11),("O número *sobe.",12.38,13.15)],
 [("Mentiu?",13.44,13.98),("Ele *desce.",14.29,14.91)],
 [("E o número...",15.22,15.92),("*decide",16.13,16.65),("*tudo.",16.85,17.23)],
 [("Quem tem muitos pontos mora lá no *topo, onde o sol bate o dia inteiro.",17.61,21.38)],
 [("Quem tem poucos...",21.67,22.67),("mora *aqui *embaixo,",22.89,23.81),("onde o sol quase não chega.",24.03,25.44)],
 [("Até o portão da escola lê o seu número.",25.81,27.84),("Abaixo de *cem...",28.19,29.08),("você *não *entra.",29.37,30.17)],
 [("Eu sou o *Caio.",30.49,31.17)],
 [("E até os meus dez anos, eu era o garoto com *mais *pontos da rua.",31.42,34.69)],
 [("Minha mãe dizia que um dia a gente ia morar *lá *em *cima.",34.96,37.70)],
 [("Até a noite em que eu vi uma coisa que eu *não *devia.",38.05,40.56)],
 [("Alguém estava *apagando os números das pessoas.",40.91,43.48)],
 [("E quando ele se virou...",43.80,44.86),("ele olhou *direto *pra *mim.",45.30,46.48)],
 [("No dia seguinte, eu acordei com *sete *pontos.",47.20,49.81)],
 [("E eu *não *tinha *feito *nada.",50.10,51.43)],
 [("Ou pelo menos...",51.77,52.68),("era isso que eu *achava.",53.08,54.44)],
]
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
json.dump(TL,open(os.path.join(D,'timeline.json'),'w'),ensure_ascii=False,indent=1)
print('new duration',round(newdur,2));[print(a) for a in anchors]
