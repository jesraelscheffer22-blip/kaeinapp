import json,re
s=open('casa1.js').read();ds=[float(x) for x in re.findall(r'^add\(([\d.]+)',s,re.M)]
A=[];t=0
for d in ds:A.append(round(t,2));t+=d
B=A[1:]+[round(t,2)];S=lambda i:A[i-1]
# (cena, quem, legenda, texto falado, emoção v3)
L=[(1,None,"Às *3:33, alguma coisa bate na parede do quarto do Theo.","Às três e trinta e três... alguma coisa bate na parede do quarto do Theo.","[sussurrando, tenso]"),
(2,None,"*Três *vezes. Sempre *três.","Três vezes. Sempre três.","[devagar, sombrio]"),
(3,None,"Tudo começou quando ele e a mãe se mudaram pra casa do *fim *da *rua.","Tudo começou quando ele e a mãe se mudaram pra casa do fim da rua.","[narrando, misterioso]"),
(4,None,"A casa mais *barata do bairro.","A casa mais barata do bairro.","[tenso]"),
(5,None,"Barata *demais.","Barata demais.","[sussurrando, sinistro]"),
(6,None,"Os vizinhos evitavam *olhar pra ela.","Os vizinhos evitavam olhar pra ela.","[tenso, devagar]"),
(7,None,"Uma senhora fez o *sinal *da *cruz quando eles passaram.","Uma senhora fez o sinal da cruz quando eles passaram.","[sombrio]"),
(8,None,"Por dentro, o papel de parede *descascava em tiras.","Por dentro, o papel de parede descascava em tiras.","[narrando, frio]"),
(9,None,"E todos os *espelhos estavam *cobertos com lençóis.","E todos os espelhos estavam cobertos com lençóis.","[tenso, pausado]"),
(10,'T',"Mãe... por que cobriram os *espelhos?","Mãe... por que cobriram os espelhos?","[assustado, baixinho]"),
(11,None,"A Dona Marta não respondeu. Tava *cansada demais.","A Dona Marta não respondeu. Tava cansada demais.","[cansado, devagar]"),
(12,None,"Na primeira noite, o Theo não conseguiu *dormir.","Na primeira noite, o Theo não conseguiu dormir.","[sussurrando]"),
(13,None,"*3:33.","Três e trinta e três.","[sussurrando, tenso]"),
(14,None,"*Toc. *Toc. *Toc.","Toc. Toc. Toc.","[sussurrando, devagar]"),
(15,None,"Vinha de *dentro da *parede.","Vinha de dentro da parede.","[assustado]"),
(16,None,"Na noite seguinte. E na outra. Sempre na *mesma *hora.","Na noite seguinte. E na outra. Sempre na mesma hora.","[tenso, ritmado]"),
(17,None,"A mãe dizia que era o *encanamento.","A mãe dizia que era o encanamento.","[descrente]"),
(18,None,"Mas cano nenhum bate três vezes... e *espera *resposta.","Mas cano nenhum bate três vezes... e espera resposta.","[sinistro, devagar]"),
(19,None,"Até que, no fundo do armário, o Theo achou uma *tábua *solta.","Até que, no fundo do armário, o Theo achou uma tábua solta.","[curioso, tenso]"),
(20,None,"Embaixo dela... um *diário de capa azul.","Embaixo dela... um diário de capa azul.","[sussurrando]"),
(21,None,"*Clara. *1998.","Clara. Mil novecentos e noventa e oito.","[sombrio, pausado]"),
(22,None,"Toda noite, às *3:33, ele bate na parede.","Toda noite, às três e trinta e três... ele bate na parede.","[lendo, voz baixa]"),
(23,None,"A mamãe diz que é o *cano.","A mamãe diz que é o cano.","[lendo, triste]"),
(24,None,"Mas ontem... ele bateu de dentro do *armário.","Mas ontem... ele bateu de dentro do armário.","[lendo, com medo]"),
(25,None,"Depois disso, só *riscos. Um pra cada *noite.","Depois disso, só riscos. Um pra cada noite.","[sombrio, devagar]"),
(26,None,"Se você está lendo isso, ele já sabe que você está *aqui.","Se você está lendo isso... ele já sabe que você está aqui.","[sussurrando, arrepiante]"),
(27,None,"Quando bater três vezes... *não *abra.","Quando bater três vezes... não abra.","[sussurrando, muito tenso]"),
(28,'T',"Isso é *brincadeira... né?","Isso é brincadeira... né?","[nervoso, rindo de medo]"),
(29,None,"*3:33.","Três e trinta e três.","[sussurrando]"),
(30,None,"*Toc. *Toc. *Toc.","Toc. Toc. Toc.","[sussurrando, devagar]"),
(31,None,"Mas dessa vez... não veio da *parede.","Mas dessa vez... não veio da parede.","[tenso, devagar]"),
(32,None,"Veio de dentro do *armário.","Veio de dentro do armário.","[sussurrando, arrepiante]"),
(33,'T',"*...Mãe?","Mãe?","[sussurrando, apavorado]"),
(34,None,"E a porta do armário... começou a abrir *sozinha.","E a porta do armário... começou a abrir sozinha.","[muito devagar, sussurrando]")]
C=[];
for i,w,tx,say,emo in L:
    a=A[i-1]+.15;e=B[i-1]-.08
    C.append({"t":round(a,2),"e":round(e,2),"text":tx,"say":say,"emo":emo,**({"who":w} if w else {})})
sfx=[]
def k3(t0): return [["knock",round(t0+x,2)] for x in (0,.45,.9)]
sfx+= [["drone",0.0],["clock_tick",0.1]]+k3(1.2)+[["heartbeat",S(2)+.2],["wind",S(3)],["streetlight_buzz",S(3)+.4],["wind",S(4)],["crow",S(4)+.6],["sign_creak",S(5)],
 ["curtain",S(6)+1.0],["footsteps_slow",S(7)],["drone",S(7)+.5],["floor_creak",S(8)+.4],["box_drop",S(8)+1.4],["cloth",S(9)+.3],["sting_low",S(10)+.1],["sigh",S(11)+.6],
 ["clock_tick",S(12)],["wind_in",S(12)],["digital_beep",S(13)+.1]]+k3(S(14)+.2)+[["dust_fall",S(14)+.4],["heartbeat",S(15)],["sting_low",S(15)]]+\
 [["digital_beep",S(16)+x] for x in (0,1,2)]+[["drip",S(17)+x] for x in (.2,.9,1.6,2.3)]+[["wall_breath",S(18)+1.4],["heartbeat",S(18)+2.0],["floor_creak",S(19)+.2],["flashlight",S(19)+.1],
 ["board_pry",S(20)+.2],["dust_fall",S(20)+1.2],["book_thump",S(21)],["page_turn",S(22)],["pencil_scratch",S(22)+.3],["music_box_wrong",S(23)],["page_turn",S(24)],["pencil_scratch",S(24)+.2],
 ["page_turn",S(25)],["scratch_fast",S(25)+.1],["page_turn",S(26)],["drone",S(26)],["sting_low",S(27)+1.2],["heartbeat",S(28)],["digital_beep",S(29)+.1]]+k3(S(30)+.3)+\
 [["heartbeat",S(31)+.3],["heartbeat",S(31)+1.3],["sting_low",S(32)+.2],["breath",S(33)],["door_creak_long",S(34)+.3],["drone",S(34)],["sting_low",S(34)+2.3],["sub_hit",S(35)],["wet_breath",S(35)+.05],["shriek",S(35)+.5],["footsteps_slow",S(3)+1.5],["sting_low",S(4)+.6],["heartbeat",S(6)+1.5]]
amb=[["night_room",0,S(3)],["wind_out",S(3),S(8)],["house",S(8),S(12)],["night_room",S(12),S(17)],["house",S(17),S(19)],["closet",S(19),S(22)],["night_room",S(22),S(35)]]
tl={"page":"horror.html","script":["casa_env.js","casa_real.js","casa_ext.js","casa1.js"],"images":{"rua1":"img/rua1.png","rua2":"img/rua2.png","rua3":"img/rua3.png","m_frente":"img/monstro_frente.png","m_lado":"img/monstro_lado.png","m_costas":"img/monstro_costas.png"},"fps":30,"crf":18,"preset":"slow","jpegq":.92,"duration":B[-1],"capEnd":A[-1],
 "shakeMap":{"knock":14,"sub_hit":22},"capY":1590,"capSize":84,"who":{"T":"THEO"},"captions":C,"sfx":[[n,round(x,2)] for n,x in sfx],"amb":amb}
json.dump(tl,open('t_casa1.json','w'),ensure_ascii=False,indent=1)
print(B[-1]);print(' '.join(str(round(A[i]+ds[i]*.6,2)) for i in range(len(A))))
