/* Zaino in Spalla · italiano (grammatica).
   livello: 1 facile (3ª-4ª elementare), 2 medio (5ª e 1ª media), 3 difficile (2ª-3ª media). */
window.ITALIANO={
/* Analisi grammaticale: parola/tipo separate da spazi. art articolo, nom nome, agg aggettivo, ver verbo, avv avverbio,
   pro pronome, pre preposizione, con congiunzione, int interiezione. Una parola che finisce con l'apostrofo si attacca alla successiva. */
gram:`1|Il/art gatto/nom dorme/ver sul/pre divano/nom
1|La/art mamma/nom prepara/ver una/art torta/nom
1|Il/art cane/nom nero/agg corre/ver nel/pre prato/nom
1|Marco/nom legge/ver un/art libro/nom
1|Le/art rose/nom rosse/agg sono/ver belle/agg
1|Il/art sole/nom splende/ver in/pre cielo/nom
1|Anna/nom mangia/ver una/art mela/nom rossa/agg
1|I/art bambini/nom giocano/ver in/pre giardino/nom
1|La/art nonna/nom racconta/ver una/art storia/nom bellissima/agg
1|Lo/art zaino/nom è/ver pesante/agg
1|Gli/art uccelli/nom volano/ver nel/pre cielo/nom azzurro/agg
1|Mio/agg fratello/nom ha/ver un/art cane/nom piccolo/agg
1|La/art maestra/nom spiega/ver la/art lezione/nom
1|Una/art farfalla/nom gialla/agg vola/ver sui/pre fiori/nom
1|Il/art mare/nom è/ver calmo/agg
1|Luca/nom e/con Sara/nom giocano/ver a/pre calcio/nom
1|Il/art pesce/nom nuota/ver nell'/pre acqua/nom
1|Io/pro bevo/ver il/art latte/nom
1|Noi/pro andiamo/ver al/pre mare/nom
1|Il/art topo/nom mangia/ver il/art formaggio/nom
1|La/art luna/nom è/ver bianca/agg
1|Domani/avv andremo/ver in/pre montagna/nom
1|Il/art treno/nom parte/ver presto/avv
1|Oggi/avv piove/ver molto/avv
1|L'/art elefante/nom ha/ver le/art orecchie/nom grandi/agg
2|Ieri/avv Giulia/nom ha/ver letto/ver un/art libro/nom molto/avv lungo/agg
2|Il/art cane/nom abbaia/ver perché/con ha/ver fame/nom
2|Questa/agg casa/nom è/ver grande/agg ma/con vecchia/agg
2|Lui/pro corre/ver velocemente/avv verso/pre la/art scuola/nom
2|Tre/agg gattini/nom dormono/ver nella/pre cesta/nom
2|Noi/pro abbiamo/ver visto/ver il/art film/nom con/pre i/art nostri/agg amici/nom
2|Quando/con piove/ver resto/ver a/pre casa/nom
2|La/art mia/agg bicicletta/nom è/ver nuova/agg
2|Ahi/int mi/pro sono/ver fatto/ver male/avv
2|Evviva/int domani/avv è/ver festa/nom
2|Ti/pro regalo/ver un/art fiore/nom
2|Il/art gatto/nom di/pre Anna/nom è/ver molto/avv furbo/agg
2|Mangio/ver la/art pasta/nom o/con la/art pizza/nom
2|Paolo/nom è/ver stanco/agg però/con continua/ver a/pre studiare/ver
2|Gli/art studenti/nom ascoltano/ver attentamente/avv la/art lezione/nom
2|Molti/agg bambini/nom amano/ver i/art dinosauri/nom
2|Tu/pro scrivi/ver sempre/avv lettere/nom lunghe/agg
2|La/art nostra/agg classe/nom vince/ver la/art gara/nom
2|Ehi/int vieni/ver qui/avv subito/avv
2|Il/art nonno/nom ci/pro porta/ver al/pre parco/nom
3|Il/art ragazzo/nom che/pro hai/ver conosciuto/ver è/ver mio/agg cugino/nom
3|Penso/ver che/con domani/avv pioverà/ver
3|Benché/con fosse/ver stanco/agg Luca/nom continuò/ver a/pre correre/ver
3|Ciascuno/pro porterà/ver qualcosa/pro da/pre mangiare/ver
3|Quel/agg libro/nom che/pro mi/pro hai/ver prestato/ver è/ver bellissimo/agg
3|Se/con studierai/ver supererai/ver l'/art esame/nom
3|Nessuno/pro ha/ver risposto/ver alla/pre mia/agg domanda/nom
3|Il/art cielo/nom diventava/ver sempre/avv più/avv scuro/agg
3|Le/art sue/agg parole/nom ci/pro hanno/ver commosso/ver profondamente/avv
3|Mentre/con mangiavamo/ver è/ver arrivato/ver il/art postino/nom
3|Dove/avv hai/ver messo/ver le/art chiavi/nom
3|Tutti/agg i/art ragazzi/nom della/pre squadra/nom hanno/ver vinto/ver una/art medaglia/nom
3|Lei/pro canta/ver bene/avv eppure/con non/avv studia/ver musica/nom
3|Chi/pro ha/ver mangiato/ver la/art torta/nom
3|Oh/int quanti/agg regali/nom hai/ver ricevuto/ver
3|Ognuno/pro deve/ver rispettare/ver le/art regole/nom della/pre classe/nom`,
/* Analisi logica: gruppi separati da " / ", ognuno testo#tipo. */
logica:`1|Il gatto#sog / dorme#pv / sul divano#luo
1|La mamma#sog / prepara#pv / una torta#ogg
1|Marco#sog / legge#pv / un libro#ogg
1|I bambini#sog / giocano#pv / in giardino#luo
1|Il sole#sog / splende#pv
1|Anna#sog / è felice#pn
1|Il cane#sog / corre#pv / nel prato#luo
1|La maestra#sog / spiega#pv / la lezione#ogg
1|Gli uccelli#sog / volano#pv / nel cielo#luo
1|Il treno#sog / parte#pv / alle otto#tem
1|Luca#sog / gioca#pv / con il cane#comp
1|La nonna#sog / racconta#pv / una storia#ogg / ai nipoti#ter
1|Il mare#sog / è azzurro#pn
1|Sara#sog / beve#pv / il latte#ogg
2|Il libro#sog / di Paolo#spec / è interessante#pn
2|Sara#sog / regala#pv / un fiore#ogg / alla mamma#ter
2|Domani#tem / andremo#pv / al mare#luo
2|Il papà#sog / va#pv / al lavoro#luo / in macchina#mez
2|Giulia#sog / scrive#pv / con la penna#mez
2|I ragazzi#sog / parlano#pv / a bassa voce#mod
2|La casa#sog / dei nonni#spec / è grande#pn
2|Il cane#sog / trema#pv / per il freddo#cau
2|Noi#sog / partiremo#pv / in estate#tem / con gli zii#comp
2|Marco#sog / è un bravo cuoco#pn
2|Il gatto#sog / mangia#pv / il pesce#ogg / in cucina#luo
2|Il nonno#sog / dorme#pv / sul divano#luo / dopo pranzo#tem
2|Il quadro#sog / di Leonardo#spec / è bellissimo#pn
2|La bambina#sog / ha regalato#pv / un disegno#ogg / alla maestra#ter
3|La lettera#sog / è stata scritta#pv / da Anna#age
3|Roma,#sog / la capitale d'Italia,#app / è molto antica#pn
3|Il ponte#sog / fu costruito#pv / dai Romani#age
3|Per la pioggia#cau / la partita#sog / è stata rinviata#pv
3|Mio zio,#sog / il dottore,#app / lavora#pv / in ospedale#luo
3|Gli alunni#sog / furono premiati#pv / dal preside#age / per l'impegno#cau
3|La torta#sog / è stata preparata#pv / con cura#mod / dalla nonna#age
3|Ieri sera#tem / ho mangiato#pv / la pizza#ogg / con i miei amici#comp
3|Gli uccelli#sog / migrano#pv / verso sud#luo / in autunno#tem
3|Il campanile#sog / del paese#spec / è altissimo#pn
3|Con il martello#mez / il falegname#sog / pianta#pv / i chiodi#ogg
3|Tutti#sog / ridevano#pv / per lo spettacolo#cau
3|Leonardo,#sog / il grande artista,#app / dipinse#pv / la Gioconda#ogg
3|Il bambino#sog / saltava#pv / di gioia#cau`,
/* Ortografia: frase con ___|giusta|sbagliate separate da virgola|livello|regola */
ort:`Ieri ___ visto un film|ho|o|1|«Ho» con la h è il verbo avere.
Vuoi il gelato ___ la torta?|o|ho|1|«O» senza h vuol dire «oppure».
Marco ___ un cane|ha|a|1|«Ha» con la h è il verbo avere.
Vado ___ scuola|a|ha|1|«A» senza h è una preposizione.
I bambini ___ fame|hanno|anno|1|«Hanno» con la h è il verbo avere.
Il prossimo ___ andrò in quarta|anno|hanno|1|«Anno» senza h è il tempo di dodici mesi.
Il gatto ___ nero|è|e|1|«È» con l'accento è il verbo essere.
Il cane ___ il gatto giocano|e|è|1|«E» senza accento unisce due parole.
Nel bicchiere c'è l'___|acqua|aqua,acua|1|«Acqua» si scrive con cq.
Il ___ è sul banco|quaderno|cuaderno,qaderno|1|«Quaderno» si scrive con qu.
Mi batte forte il ___|cuore|quore|1|«Cuore» si scrive con cu.
Ogni mattina vado a ___|scuola|squola|1|«Scuola» si scrive con cu.
Il ___ prepara la cena|cuoco|quoco|1|«Cuoco» si scrive con cu.
Mi lavo le mani in ___|bagno|banio|1|Il suono di «bagno» si scrive con gn.
Sulla ___ c'è la neve|montagna|montania|1|Il suono di «montagna» si scrive con gn.
Vivo con la mia ___|famiglia|familia|1|Il suono di «famiglia» si scrive con gli.
Metto l'___ sull'insalata|olio|oglio|1|«Olio» si scrive con li.
Il ___ gioca con la palla|bambino|banbino|1|Prima di b e di p si scrive m.
Che bel ___ oggi!|tempo|tenpo|1|Prima di b e di p si scrive m.
Ho comprato un ___ nuovo|ombrello|onbrello|1|Prima di b e di p si scrive m.
Nel mare nuota un ___|pesce|pescie|1|«Pesce» si scrive senza la i.
Indosso la ___ di lana|sciarpa|siarpa|1|«Sciarpa» si scrive con sci.
Abbiamo mangiato ___|tutto|tuto|1|«Tutto» ha la doppia t.
Il ___ dorme sul divano|gatto|gato|1|«Gatto» ha la doppia t.
La ___ ha fatto l'uovo|gallina|galina|1|«Gallina» ha la doppia l.
Abbiamo sentito un ___|rumore|rummore|1|«Rumore» ha una sola m.
In ___ ci sono tante nuvole|cielo|celo|1|«Cielo» si scrive con la i.
Mi ___ il gelato|piace|piacie|1|«Piace» si scrive senza la i.
Roma è una grande ___|città|citta,cità|1|«Città» ha l'accento sulla a.
Voglio ___ biscotti|più|piu,pìu|1|«Più» ha l'accento sulla u.
___ un gatto in giardino|C'è|Ce|1|«C'è» vuol dire «ci è».
Ti ___ tanto|aspetto|aspeto|1|«Aspetto» ha la doppia t.
Gli ___ sono venuti a giocare|amici|amicci|1|«Amici» ha una sola c.
Metto il ___ in testa|cappello|capello|2|Il cappello si mette in testa; il capello è un pelo della testa.
Ho trovato un ___ biondo sulla giacca|capello|cappello|2|Il capello è un pelo della testa.
___ sei triste?|Perché|Perche,Perchè|2|«Perché» ha l'accento acuto: é.
Ho incontrato ___ amica|un'|un|2|Davanti a un nome femminile che comincia per vocale si mette l'apostrofo: un'amica.
Ho incontrato ___ amico|un|un'|2|Davanti a un nome maschile non si mette l'apostrofo: un amico.
___ il tuo colore preferito?|Qual è|Qual'è|2|«Qual è» si scrive sempre senza apostrofo.
Vuoi un ___ di torta?|po'|pò,po|2|«Po'» si scrive con l'apostrofo, perché è «poco» accorciato.
Oggi ___ freddo|fa|fà|2|«Fa» non vuole l'accento.
Lui ___ la risposta|sa|sà|2|«Sa» non vuole l'accento.
Ti ___ un regalo|do|dò|2|«Do» non vuole l'accento.
Bevo un ___|caffè|caffe,caffé|2|«Caffè» ha l'accento grave: è.
La ___ studia la natura|scienza|sienza,scenza|2|«Scienza» si scrive con sci.
Metto i vestiti in ___|valigia|valiggia|2|«Valigia» ha una sola g.
___ visti al parco|Li ho|Gli ho,Le ho|2|«Li» è il pronome per «loro» maschile: li ho visti.
___ ho detto la verità|Gli|Li|2|«Gli» vuol dire «a lui»: gli ho detto.
Mi piace ___ musica|la|là,l'à|2|«La» senza accento è un articolo.
Metti il libro ___|là|la|2|«Là» con l'accento indica un luogo.
___ conosciuto ieri|L'hanno|Lanno,L'anno|2|«L'hanno» vuol dire «la hanno».
C'è un ___ pieno di pesci|acquario|aquario,acuario|2|«Acquario» si scrive con cq, come «acqua».
Ho visto un ___ bellissimo|panorama|panoramma|2|«Panorama» ha una sola m.
L'___ decolla|aereo|areo,aero|2|«Aereo» si scrive a-e-r-e-o.
Mangio una ___ rossa|ciliegia|cilegia|2|«Ciliegia» si scrive con la i dopo la l.
È una cosa ___|necessaria|nescessaria,neccessaria|2|«Necessaria» si scrive con una c e due s.
La stanza è a ___|soqquadro|socquadro,soquadro|3|«Soqquadro» è l'unica parola italiana con qq.
Ho preparato due ___|valigie|valige|3|Nei nomi in -gia con una vocale prima della g, il plurale è -gie.
Ci sono molte ___ nel cesto|arance|arancie|3|Nei nomi in -cia con una consonante prima della c, il plurale è -ce.
Ho lavato le ___|camicie|camice|3|Nei nomi in -cia con una vocale prima della c, il plurale è -cie.
Lavarsi i denti è una regola di ___|igiene|igene|3|«Igiene» si scrive con la i dopo la g.
È una persona molto ___|efficiente|efficente|3|«Efficiente» si scrive con cie.
Spero che tu ___ bene|stia|stai|3|Dopo «spero che» si usa il congiuntivo.
Se ___ tempo, verrei con te|avessi|avrei|3|Dopo «se» che esprime una condizione si usa il congiuntivo.
Se fossi ricco, ___ una casa al mare|comprerei|comprassi|3|Nella frase principale del periodo ipotetico si usa il condizionale.
Penso che ___ ragione tu|abbia|hai|3|Dopo «penso che» si usa il congiuntivo.
Mia sorella ___ ancora in Italia|vive|vivi|1|Con «lei» (terza persona) il verbo finisce in -e.`,
/* Parole: tipo|parola|risposta|livello */
par:`con|alto|basso|1
con|grande|piccolo|1
con|caldo|freddo|1
con|felice|triste|1
con|veloce|lento|1
con|pieno|vuoto|1
con|aperto|chiuso|1
con|giorno|notte|1
con|entrare|uscire|1
con|vicino|lontano|1
con|pulito|sporco|1
con|sopra|sotto|1
con|prima|dopo|1
con|bello|brutto|1
con|lungo|corto|1
con|ricco|povero|2
con|facile|difficile|2
con|forte|debole|2
con|vincere|perdere|2
con|accendere|spegnere|2
con|comprare|vendere|2
con|coraggioso|pauroso|2
con|ricordare|dimenticare|2
con|presente|assente|2
con|generoso|avaro|3
con|ordinato|disordinato|2
con|possibile|impossibile|2
con|onesto|disonesto|2
con|antico|moderno|3
con|ottimista|pessimista|3
con|attivo|pigro|3
con|accettare|rifiutare|3
sin|contento|felice|1
sin|veloce|rapido|1
sin|iniziare|cominciare|1
sin|finire|terminare|2
sin|regalo|dono|1
sin|sbaglio|errore|1
sin|viso|volto|2
sin|strada|via|1
sin|guardare|osservare|2
sin|paura|timore|2
sin|capire|comprendere|2
sin|vestito|abito|2
sin|alunno|scolaro|2
sin|gentile|cortese|2
sin|arrivare|giungere|3
sin|stanco|affaticato|2
sin|aiutare|soccorrere|3
sin|costruire|edificare|3
sin|rispondere|replicare|3
sin|allegro|gioioso|2
sin|casa|abitazione|2
sin|antico|vecchio|1
pl|gatto|gatti|1
pl|casa|case|1
pl|fiore|fiori|1
pl|amico|amici|1
pl|lago|laghi|1
pl|uovo|uova|2
pl|uomo|uomini|2
pl|dito|dita|2
pl|braccio|braccia|2
pl|ginocchio|ginocchia|2
pl|re|re|2
pl|città|città|2
pl|auto|auto|2
pl|bue|buoi|3
pl|mano|mani|2
pl|ala|ali|3
pl|problema|problemi|3
pl|poeta|poeti|3
pl|medico|medici|2
pl|mago|maghi|2
pl|albergo|alberghi|3
pl|valigia|valigie|3
pl|arancia|arance|3
pl|dio|dei|3
pl|specie|specie|3
fe|gatto|gatta|1
fe|maestro|maestra|1
fe|padre|madre|1
fe|fratello|sorella|1
fe|uomo|donna|1
fe|re|regina|1
fe|principe|principessa|1
fe|attore|attrice|2
fe|dottore|dottoressa|2
fe|gallo|gallina|2
fe|leone|leonessa|2
fe|eroe|eroina|2
fe|scrittore|scrittrice|2
fe|studente|studentessa|2
fe|marito|moglie|2
fe|cantante|cantante|3
fe|poeta|poetessa|3
fe|toro|mucca|3
fe|frate|suora|3
fe|genero|nuora|3
fe|montone|pecora|3
al|casetta|diminutivo|1
al|gattino|diminutivo|1
al|nasone|accrescitivo|1
al|librone|accrescitivo|1
al|tempaccio|dispregiativo|2
al|parolaccia|dispregiativo|2
al|ragazzone|accrescitivo|2
al|cagnolino|diminutivo|2
al|fiorellino|diminutivo|2
al|orsacchiotto|vezzeggiativo|2
al|boccuccia|vezzeggiativo|3
al|febbrone|accrescitivo|2
al|ventaccio|dispregiativo|2
al|omone|accrescitivo|3
al|letterina|diminutivo|2
al|casuccia|vezzeggiativo|3
al|libraccio|dispregiativo|3`,
/* Regole: titolo|testo */
regole:`Il nome|Indica persone, animali, cose, luoghi e idee: mamma, gatto, tavolo, Roma, amicizia. Può essere comune o proprio (con la maiuscola).
L'articolo|Sta davanti al nome e ne indica genere e numero. Determinativi: il, lo, la, i, gli, le. Indeterminativi: un, uno, una.
L'aggettivo|Dice com'è il nome (rosso, alto) oppure a chi appartiene (mio), quale (questo) o quanti (tre, molti).
Il verbo|Indica un'azione (corro), uno stato (sto) o un modo di essere (sono). Cambia per persona, tempo e modo.
L'avverbio|Modifica il verbo, l'aggettivo o un altro avverbio: corre velocemente, molto bello, oggi, qui, non.
Il pronome|Sta al posto del nome: io, tu, lui, mi, ti, lo, che, chi, nessuno.
La preposizione|Collega le parole: di, a, da, in, con, su, per, tra, fra. Unite all'articolo diventano articolate: del, al, nel, sul.
La congiunzione|Unisce parole o frasi: e, ma, o, perché, quando, se, però.
L'interiezione|È un'esclamazione che esprime un'emozione: oh!, ahi!, evviva!, ehi!
Il soggetto|È chi compie l'azione o di cui si parla. Domanda: chi? che cosa?
Il predicato|Dice che cosa fa o com'è il soggetto. Verbale: il gatto dorme. Nominale (essere + nome o aggettivo): il gatto è nero.
Il complemento oggetto|Riceve direttamente l'azione, senza preposizione. Domanda: chi? che cosa? (Leggo un libro)
Il complemento di specificazione|Specifica di chi o di che cosa. Domanda: di chi? di che cosa? (il libro di Paolo)
Il complemento di termine|Indica a chi è rivolta l'azione. Domanda: a chi? a che cosa? (regalo un fiore alla mamma)
I complementi di luogo e di tempo|Luogo: dove? (in giardino). Tempo: quando? per quanto tempo? (alle otto, in estate)
Mezzo, compagnia, modo, causa|Mezzo: con che cosa? (in macchina). Compagnia: con chi? (con gli zii). Modo: come? (a bassa voce). Causa: perché? (per il freddo)
Il complemento d'agente|Nelle frasi passive indica chi compie l'azione: la lettera è scritta da Anna.
L'apposizione|È un nome che si aggiunge a un altro nome per spiegarlo: Roma, la capitale d'Italia.
H sì o h no?|Ho, hai, ha, hanno sono il verbo avere e vogliono la h. O, ai, a, anno senza h sono altre parole.
È o e?|È con l'accento è il verbo essere (il gatto è nero). E senza accento unisce due parole (cane e gatto).
Cu, qu, cqu|Quasi sempre si scrive qu (quaderno). Con cu: cuore, scuola, cuoco. Con cq: acqua e le parole della sua famiglia.
Gn e gli|Si scrive gn (bagno) e non gni. Gli suona come in famiglia; li come in olio.
Gli accenti|Hanno l'accento: perché, più, città, già, così, caffè. Non lo hanno: fa, sa, do, va, qui, qua.
L'apostrofo|Un'amica (femminile), ma un amico (maschile). Qual è non vuole mai l'apostrofo. Po' sì.`};
