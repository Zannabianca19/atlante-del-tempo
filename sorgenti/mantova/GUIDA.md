# Mantova in 3D: guida di lavoro

Da leggere all'inizio di ogni sessione che tocca `mantova/`. Le cose da fare stanno in `PIANO.md`.

## Decisioni di Stefano (31 dicembre 2026), valide in ogni chat

1. **Una sola chat costruisce la mappa.** L'altra chat si e' fermata e il suo lavoro era un doppione: si ignora, non si recupera e non si unisce.
2. **Nessun traguardo e nessuna "versione 1"**: si continua a migliorare come adesso.
3. **Ricerche in parallelo**: per andare piu' veloci, un agente puo' cercare le notizie storiche con le fonti mentre si costruisce, ma solo se il lavoro resta solido. Alla mappa mette mano uno solo: l'agente non tocca nessun file della mappa, consegna solo fatti, fonti e dubbi, e le fonti si ricontrollano prima di usarle.
4. **Mai sovrascrivere il ramo `lavoro`**: prima di ogni salvataggio si controlla che nessun altro ci abbia scritto (comandi qui sotto, "Salvare nel ramo lavoro").
5. **Le foto delle vie le fa Stefano** e le manda poco per volta: hanno la precedenza sulle novita' inventate (vedi "Foto delle vie mandate da Stefano").

### Salvare nel ramo lavoro
```
git fetch origin +refs/heads/lavoro:refs/remotes/origin/lavoro
git log --oneline HEAD..origin/lavoro     # deve essere vuoto
git push origin HEAD:lavoro               # senza -f
```
Se il secondo comando elenca qualcosa, o se il push viene rifiutato, qualcun altro ha scritto: fermarsi, guardare che cosa c'e' e dirlo a Stefano. Mai usare `-f` su `lavoro`.

## Il giro di lavoro

1. `git pull --rebase`, poi leggere `PIANO.md`.
2. `cd sorgenti/mantova && python3 prove/occhiod.py &` (una volta sola: tiene aperta la mappa; ci sono 2 processori e 8 GB, quindi un browser alla volta).
3. Modificare i file in `pezzi/` (il codice della mappa diviso per argomento, circa 30 kB l'uno), poi `python3 monta.py`: ricompone `mantova/mappa.js`, controlla la sintassi e dice pezzo e riga dell'errore. **Mai modificare `mantova/mappa.js` a mano.**
4. Guardare: `python3 prove/occhio.py /tmp/m.png "5:33,-91,60,-119" "4:-60,95,190,-60,40"`. Il primo numero e' l'epoca (0=1115, 1=1190, 2=1328, 3=1474, 4=1535, 5=1630, 6=1770, 7=1866, 8=oggi); poi `x,z,guarda_x,guarda_z` a piedi oppure `x,y,z,guarda_x,guarda_z` dall'alto. `--giro` scatta i 40 punti di "Cosa cercare".
5. Raggruppare piu' migliorie, poi `prove/online.sh "Mantova 3D vNNN: ..."`: controlli veloci, commit, invio al ramo `prova`. GitHub fa le prove lunghe (computer, telefono, passeggiate, giro dei 40 punti) mentre si continua a lavorare. `prove/online.sh --esito` aspetta l'esito e, **solo se tutto passa**, mette online quella versione; il foglio dei 40 punti arriva in `/tmp/giro/` (due epoche per foglio) e va guardato.
6. Aggiornare la copia su Claude (artifact `52c5a3f5-3bce-4826-8723-5caa387c9cfa`: mappa.js e i file cambiati) e `PIANO.md`.

## Regola delle 5 novita' (Stefano, 31 dicembre 2026)

**Si pubblica solo quando sono pronte 5 novita'**, non a ogni modifica. Fra una e l'altra: commit normale e copia di sicurezza nel ramo `lavoro`, con il controllo descritto in "Salvare nel ramo lavoro" e senza `-f` (non mette online niente e non fa partire prove). Alla quinta: `prove/online.sh "..."`, `prove/online.sh --esito`, poi artifact. Il conto si tiene in cima a `PIANO.md`. Una correzione di un errore visibile non conta come novita' e viaggia con le altre.

All'inizio di una chat: `git fetch`; se il ramo `lavoro` e' piu' avanti di `main`, si riparte da `lavoro` (ci sono novita' pronte e non ancora pubblicate).

## Foto delle vie mandate da Stefano

Le mandera' poco per volta. Hanno la precedenza sulle novita' inventate: confrontare ogni facciata con la mappa e correggere colore, piani, finestre, portici, vetrine, pavimento. **Le foto non si pubblicano e non entrano nel repository**; si copia solo cio' che si vede dei palazzi, mai persone, targhe o nomi dei negozi. Tenere qui sotto l'elenco delle vie fatte, con la data.

Vie fatte con le foto: nessuna.

## Attrezzi (`prove/attrezzi/`)

Si copiano in /tmp all'inizio: `cp prove/attrezzi/* /tmp/`. Se il progetto non sta in `/home/claude/atlante-del-tempo`, correggere i percorsi. Serve playwright con chromium.
- `W=52 bash /tmp/v.sh "4:-366,-121,-376,-127" ...`: apre la mappa, scatta le viste (stesso formato di occhio.py) in /tmp/f.png; poi **sempre** `bash /tmp/kv.sh`. Guardare sempre l'immagine.
- `q.py`: valuta /tmp/q.js nella pagina. `pc4.py "[[epoca,x,z,cx,cz]]"`: chiamate di disegno e triangoli in formato telefono (riferimento: circa 190 chiamate, 600-1000 mila triangoli).
- `seg2.py` (`Q=[('chiave',epoca)]`): schermate di un segreto. `sch.py`: una scheda. `scena.py`: esempio di scena animata, anche di notte. `loctel.py`: interni sul telefono. `prof.py`: tempi di apertura (12,4 s in totale, nessuna voce dominante). `rid.py`: ciclista del velodromo.
- Prima di pubblicare: `cd prove; python3 passi.py` (0-6 devono dare `[0, []]`), `python3 cielo.py` ("CIELI OK").
- Artifact: con `publish_files`, base_version presa da `get_artifact`. Al 31 dicembre la copia e' la v174 (mappa.js).

## Coordinate e regole del codice

- x = (lon - 10.7935) * 78500, z = -(lat - 45.1565) * 111200, in metri; z cresce verso sud. `HT(x,z)` e' il terreno. In edifici.json, vie.json e case_antiche.json le misure sono in decimetri.
- `python3 prove/pianta2.py out.png x0 x1 z0 z1 anno` disegna la pianta con numeri degli edifici e vie.
- three.js r128. `rnd()` e' un generatore unico: non aggiungere ne' togliere chiamate, usare `hsh` o `casB`.
- Un oggetto di un'epoca e' un gruppo con `userData.y` (anno d'inizio) e `userData.f` (anno di fine), messo in `S` e in `minori`. `griglia([[...]],altezza,anno,{f})` registra l'ingombro, `casa(x,z,m)` lo legge per l'anno `annoV`.
- Fonte per le epoche passate: veduta di Bertazzolo (1628), su Google Arts & Culture. Rispetto alla mappa si guarda da est: in alto c'e' l'ovest, a sinistra il sud.
- Niente immagini di Google Maps, Earth o Street View. Si dice sempre cosa e' documentato e cosa e' verosimile.
- Ogni fatto nuovo si annota con la fonte in `verifica_schede.md`.

## Note accumulate

- pagina autonoma, non passa da build.py (dati.js luoghi e testi, mappa.js modello 3D
- edifici.json, monumenti.json: volumi, altezze e portici misurati dal Database Geo-Topografico della Regione Lombardia, CC BY 4.0, completati con OpenStreetMap
- base.json: strade, acque, verde da OpenStreetMap, ODbL, e rilievo del terreno dal DBGT
- vie.json: vie e civici da OpenStreetMap
- passeggiate.json: percorsi guidati a piedi, generati da sorgenti/mantova/passeggiate.py sulla rete stradale
- le attribuzioni nella pagina (Regione, OpenStreetMap, AGEA) e il link a crediti.html non si tolgono
- una foto nuova in foto/ va in FOTO dentro dati.js con autore, licenza e link, e LICENZE-DATI.md dice la licenza di ogni file
- la voce narrante usa audio registrati in anticipo (`mantova/voce/<id>.mp3` ed elenco in `voci.js`, voce sintetica Piper "paola", registrazioni CC0
- finche' voci.js e' vuoto parla la voce del dispositivo) e, se un file manca, la sintesi vocale del dispositivo: **se cambia il testo di una scheda o di una passeggiata si rifà il suo audio** con sorgenti/mantova/voce/registra.py, che registra solo le schede cambiate
- `inParole` in mappa.js traduce i numeri romani per tutte e due
- tempo, stagioni e luci notturne (`setMeteo`, `velo`, `vesti2`, `creaLuci` in mappa.js) si aggiungono ai materiali Lambert solo la prima volta che servono
- nei frammenti si usa `uMC`, perché three r128 non passa `cameraPosition` a quei materiali
- le foto di Commons usate come modello per le facciate si annotano in crediti.html con autore, licenza e link
- volumi: `.github/workflows/mantova-dbgt.yml`, poi prepara_dbgt.py, tetti.py, acque_rilievo.py. Tetti e facciate sono stimati
- si rifanno con la procedura `.github/workflows/mantova-osm.yml` e gli script in sorgenti/mantova/: prepara.py, tetti.py, ritocchi.py, vie.py, civici.py
- i numeri civici arrivano da `.github/workflows/mantova-civici.yml`. ospedale Carlo Poma: il campo `os` in edifici.json dice il tipo di facciata, lo scrive sorgenti/mantova/poma.py (serve rilanciarlo se si rigenera edifici.json), il disegno è il blocco OSPEDALE CARLO POMA in mappa.js
- le foto e la planimetria di Stefano sono solo un riferimento e non si pubblicano
- case_antiche.json: case a schiera e muri di cinta verosimili dal 1450 all'Ottocento (il campo `n` le porta al 1190), generati da sorgenti/mantova/case_antiche.py dalle piante estratte con dump_epoca.py, seguendo la regola della veduta di Gabriele Bertazzolo del 1628 (isolati chiusi da file di case, corti e orti dentro): si rifanno se cambia edifici.json
- il suolo del passato e' nello shader `foto` (`uPa`: 1 dal 1450, 2 prima, con i campi a sud del Rio), gli oggetti di strada in `curaRobe`
- dopo case_antiche.py va rilanciato sorgenti/mantova/case_1628.py (toglie le case generiche dall'isolato di San Domenico e mette la fila lungo via Principe Amedeo)
- San Domenico, Beccherie e portoni del ghetto sono il blocco SAN DOMENICO in mappa.js, ricavati dalla veduta del 1628
- `minori.SDQ` e' l'isolato dove fino al Novecento non si disegnano gli edifici di oggi
- prove veloci in `sorgenti/mantova/prove/`: `occhiod.py` in sottofondo tiene aperta la mappa (qui ci sono 2 processori e 8 GB: un solo browser alla volta), `occhio.py uscita.png "epoca:x,z,cx,cz"` scatta le viste a piedi, `"epoca:x,y,z,cx,cz"` dall'alto, `--giro` i 40 punti
- `online.sh "messaggio"` controlla tutto e pubblica
- il porto dell'Ancona (blocco PORTO DELL'ANCONA, acqua in `minori.ACQ`, 1190-1770) sta dove oggi c'e' piazza Virgiliana
- il pannello "Cosa cercare" (blocco in fondo a mappa.js, elenco `IT`: cinque cose per epoca, con posizione e testo) si controlla guardando tutti i 40 punti
- in case_antiche.json `solo` vale solo nel 1115 e `fi` dice quando la casa sparisce
- le cerchie di mura (blocco CERCHIE DI MURA in mappa.js: prima dal Mille al 1300 lungo `minori.CV`, seconda sul Rio 1190-1401, terza e' il gruppo `mura`) hanno tracciato approssimato
- nel 1115 si vedono solo case basse dentro `minori.CV` (gruppo `q:3`) e fuori campi e paludi (`uPa`=3 nello shader `foto`)
- `FINE` in mappa.js dice l'anno in cui un luogo scompare (la scheda sparisce e la ricerca porta all'ultima epoca giusta)
- negozi.json: tipo e posizione di negozi e locali da OpenStreetMap, senza nomi per scelta di Stefano, presi da `.github/workflows/mantova-negozi.yml` (ramo dati-negozi) e convertiti da sorgenti/mantova/negozi.py (negozi_pareti.json: parete trovata nel modello per i locali sotto i portici o su palazzi disegnati a mano)
- le categorie seguono l'ordine di `NEG` in mappa.js
- dove manca il dato la vetrina resta senza insegna
- L'archivio nazionale ANNCSU non serve: a dicembre 2026 ha le coordinate solo per 267 civici di Mantova su 17.028)

- `prove/doppie.py [epoche]`: cerca le case una dentro l'altra (da lanciare dopo ogni modifica alle case; chiudere prima il demone).
- `prove/ronda.py out.png epoca seme [n]`: viste a caso dalle vie del centro (col demone acceso). Cambiare seme ogni volta: e' il modo piu' rapido per trovare errori.
- `prove/labirinto.py`: controlla che il labirinto del Te si possa risolvere.

## Rilievo del terreno
- Dati: procedura GitHub "Altezze del terreno di Mantova" (`scarica_rilievo.py`) -> ramo `dati-mantova-rilievo`. Il sito della Regione spesso e' lentissimo da GitHub: interrogare solo i servizi che servono, non tutto l'elenco.
- `python3 rilievo.py <cartella dei dati>` riscrive `ril` in base.json: `h` griglia di 40 m, `fk`/`fv` blocchi fitti, `v` vecchia griglia stimata (tenuta attorno a Rio, porto Catena, peschiere e isole del Te, dove i modelli sono tarati su quella). Si puo' rilanciare quante volte si vuole.
- Nel codice l'altezza e' sempre `HT(x,z)`; ogni cosa stesa a terra passa da `piano`, `nastro` o `taglia`, altrimenti affonda nei dossi.

- Shader: ogni aggiunta usa nomi suoi per varying, uniform e funzioni. `vesti2` (cielo e stagioni) si somma a TUTTI i materiali Lambert solo dopo che si cambia il cielo: un nome doppio fa sparire il materiale, e le prove a cielo sereno non se ne accorgono. Dopo ogni modifica agli shader: `prove/cielo.py`.
- Muri in comune: `p` in edifici.json dice quali lati toccano un vicino (non si disegnano), `u` quali tratti restano scoperti. Se cambiano le piante si rilancia `fessure.py`.
- `cameraPosition` nei materiali Lambert di three r128 vale sempre zero: negli shader si usa `uCam` (FO.uCam). `mt.foglie(m)` da' la grana di foglie a siepi e cespugli.

## Note del 30 dicembre 2026 (v135)
- `occhiod.py` ora apre la finestra a 832x518: sotto i 500 punti di altezza la mappa passa alla versione leggera da telefono (meno comignoli e dettagli) e le prove mostravano quella. Per provare il telefono: `OCC=720x448`.
- Gli anni degli edifici (`y` in edifici.json) devono stare nell'elenco `GRP` di pezzi/200: un anno che manca lascia l'edificio senza tetto e senza muri, senza errori.
- `prove/facciate_vuote.js` (da eseguire nella pagina) elenca le facciate disegnate a mano che non hanno una casa dietro, epoca per epoca. Innocui: mura del 1115, porta Pusterla nel 1535.
- I vialetti di oggi in mezzo alle piazze (`APE` in pezzi/010) si vedono solo oggi.

## Cavalli e carri (v136)
`pezzi/291-cavalli-e-carri.js`: carretti e cavalieri dal 1115, carrozze dal 1770; percorsi sulle vie larghe (`tratti`), più `PIU` per piazze e viali senza vie disegnate. `minori.scosta` sposta chi cammina. In three.js r128 le geometrie non hanno `applyQuaternion`: usare `applyMatrix4`.

## Seguimi (v139)
`pezzi/295-seguimi-gps.js`: la mappa segue posizione e bussola del telefono. Serve https (sito pubblico; nell'artifact il browser la blocca). Prova con posizione finta: `python3 prove/gps.py`. La posizione non si salva e non si invia: resti cosi'.

## Fluidità (pezzi/299-fluido.js) e locali (045, 220, 297)
- `minori.fluido()` divide le mesh grandi in quadrati e registra gli InstancedMesh fermi; `minori.sfoltisci()` tiene solo le istanze vicine e davanti a chi cammina. Chi cambia le istanze da fuori (`setMatrixAt`) le toglie da solo dal registro. `prove/peso.py` misura quanti triangoli si disegnano.
- `045-locali-vari.js`: 16 vetrine disegnate per bar, ristoranti, gelaterie, pasticcerie, pasta fresca. `minori.varia` sceglie la meno usata nei dintorni. Posto e tipo da OpenStreetMap, aspetto di fantasia, mai nomi veri.
- `297-fuori-dai-locali.js`: gli oggetti davanti ai locali (botti, coni, agrumi, biciclette). Sedie e ombrelloni prendono il colore del locale in `220`.

## Interni dei locali (294) e scene di vita (293)
- `294`: sette tipi di sala (`TE`), collegati alle 16 vetrine (`VA`); la sala si costruisce al primo ingresso e resta in `SC3`. Il pulsante "Entra" compare a meno di 3,6 m dall'ingresso, solo oggi. Prova: `python3 prove/locali.py 32 41`.
- `293`: `uomo()` crea persone ferme per scene e sale; ogni scena sta in `minori.scene` con centro, raggio e funzione di movimento.

## Facciate dipinte (dal 1450)

Tavola a parte `DT` (`finA(false,true,true)` in `200-case.js`): 8 disegni, 4 per le file 5 e 4 per le file 7 (`dipB`). Lo shader sceglie il disegno dal colore della casa (`vCa`) e consuma la pittura a chiazze. Motivi: Google Arts & Culture, "Facciate dipinte", Mantova Museo Urbano Diffuso (via Massari 11-13, palazzo Boldrini, via Fratelli Bandiera 17-23, casa Talarico, via Broletto 10, palazzo De Grado, via Governolo 7, via Govi 10). Le case del modello che li portano sono scelte a caso: disposizione verosimile, non documentata.
Prima di `occhio.py`/`ronda.py` `occhiod.py` deve essere acceso, altrimenti ora si ferma con un errore.

## Orizzonte delle case (30 dicembre 2026)

In `299-fluido.js`: mentre si cammina, per ogni grado si misura quanto in alto coprono le case entro 60, 150 e 300 m; gli oggetti lontani sotto quella linea passano al layer 31 e non si disegnano. Il conto (circa 20 ms in tutto) e' sparso su piu' fotogrammi e si rifa' ogni 2,5 m. Disegni per fotogramma in formato telefono: piazza Erbe 1321 -> 296, triangoli 1,85 -> 1,06 milioni. `minori.oriz.tutte()` rimostra tutto; `minori.nascosti` da' [nascosti, totale]. Prova: `prove/orizzonte.py [n] [seme] [epoche]` confronta la vista con e senza. Verificato su 204 viste in 7 epoche: scarto massimo 73 punti su 144000. Un oggetto nuovo che si muove si esclude da solo; non usare i layer per altro.

## Vestiti della gente per epoca

`220-vita-di-strada`: quattro mode (`MODE`, `COL0..3`): 0 oggi, 1 fino al 1630, 2 il 1770 (marsina, tricorno, calze chiare, cuffie), 3 il 1866 (giacca lunga, cilindro, panciotto; un uomo su quattro in maniche di camicia e cappello di paglia; scialli e gonne ampie). Le stesse mesh cambiano forma: nel 1866 `cest`, `sacc` e `secc` sono cappello di paglia e due scialli. Fogge generali del tempo, non documentate per Mantova.

### Periferia di oggi (pezzo 165)
- Recinti, siepi e cancelli lungo le strade fuori da `CT`: stile per casa (chiave = riquadro della casa), posizione vera del marciapiede, tipo verosimile. Auto nei vialetti dietro alcuni cancelli. Fermano chi cammina (`griglia` alta 1,4).
- Rotoli di fieno: 44 prati veri scelti dalla foto aerea AGEA (tinta uniforme verde o dorata, niente alberi, cemento o acqua), numero verosimile. Non mettere alberi o colture inventate: gli alberi veri vengono gia' da `chiome.json`.
- `prove/ronda.py out.png 8 seme 9 fuori` guarda solo le vie lontane dal centro.

### Fabbriche e capannoni di oggi
- In `010` gli edifici fuori dal centro larghi piu' di 2400 m2 e bassi, e tutta la fabbrica della cartiera, diventano `t=2`, `cap=1`: muri ciechi e tetto piano, niente persiane. Il corpo sospeso di Nervi e' il pezzo `289e` (il palazzo della mappa e' tolto da `EDI`). I gruppi con `mesh` propri vanno creati dopo l'unione delle parti (pezzi dal 2xx in poi), altrimenti serve `userData.m`.
- `online.sh --esito` dice ONLINE solo quando GitHub Pages ha pubblicato davvero quel commit (`--sito` per controllarlo da solo): il 30 dicembre 2026 una pubblicazione era fallita senza che ce ne accorgessimo.
- three r128: due InstancedMesh con lo stesso materiale devono avere tutti e due i colori per istanza, oppure nessuno dei due; altrimenti il disegno si ferma (isInterleavedBufferAttribute di null).
- Tetti piani di oggi (31 dicembre 2026): 1135 case fuori dal centro hanno `"pt":1` in `edifici.json`, scelte misurando il colore del tetto nella foto aerea AGEA (rosso contro grigio: (r-b)/(r+g+b) mediano sotto 0,045, senza alberi e ombre). Hanno parapetto e, se alte, il vano dell'ascensore (verosimili). Nello shader dei tetti `cp`=0 per i tetti grigi: niente tinta di coppi. Se si rigenera edifici.json va rifatto.
- Condomini fuori dal centro (pezzo 235): per ogni casa di oggi piu' alta di 9,5 m uno stile fisso fra marcapiani, balconi continui (vetro o parapetto pieno), telaio di cemento, fasce colorate; piani e misure dalle facciate `FACC`, stile verosimile.

### Borgo di San Giorgio (31 dicembre 2026)
`195` prepara mura, strade e case (`BORGO`, usato anche da 200, 210, 220, 240, 291); `210` disegna mura e porte con `cinta`, il fossato e il terreno battuto; `289g` costruisce chiese, chiostro, palazzo, castello, orti, pozzo e mercato. Tutto sparisce nel 1808. Scheda `borgo`, segreto `borgo`. Se arrivera' la pianta dell'Archivio di Stato di Venezia (B. 99, dis. 14) si corregge `BORGO.P`.

### Campagna (31 dicembre 2026)
`210` tiene `minori.campo(x,z)` = [coltura, verso] e l'erba vicina prende forma di grano, prato, orto o terra arata; `minori.poiCampi` sono funzioni chiamate quando i campi sono pronti. `293d` mette mietitori, aratri, greggi e tabernacoli lungo le strade. Il terreno ora arriva a 9800 m dal centro (prima 6500: piu' in la' si vedeva bianco).

### Campagna e periferia di oggi (31 dicembre 2026)
Gli alberi veri si disegnano tutti (prima solo entro 1500 m): lontano dal centro stanno in celle da 1140 m, cosi' i disegni per fotogramma restano pochi; sul telefono se ne tiene uno su quattro. `prove/chiome_bordi.py` ha aggiunto a `chiome.json` 8.813 alberi nelle fasce che mancavano, dalla foto larga (altezze stimate). L'erba fuori dal centro prende il colore dalla foto larga (`verdeL`).

### Forte di Pietole (31 dicembre 2026)
`196` = `FORTE` (tracciato, `H(x,z,anno)` quota aggiunta al terreno, `fosso`, `zona`, porte `G`); `minori.alto` la somma, quindi si cammina sui terrapieni. `289h` disegna. In `010` il rilievo ora ha 8 maglie in piu' per lato che si addolciscono (`PR`, `RL0` = griglia di prima, usata dai campi).
Fluidita' (299): da lontano si saltano i pezzi piccoli (`gr`), sul telefono oltre 700 m anche gli arredi di oggi (`og`); le tessere del terreno sono piu' grandi (700 m, 1100 sul telefono). Guardando la citta' da fuori: da 2796 a 1140 disegni.

### Edifici stimati (31 dicembre 2026)
`prove/tetti_bordi.py scrivi` aggiunge a edifici.json gli edifici con `"st":1` dove i dati della Regione in mappa finiscono (z > 2100): un classificatore impara dagli edifici veri e legge i tetti nella foto. La quota `b` si calcola in `010`.

### Locali con una particolarita' (31 dicembre 2026)
Ogni locale di oggi (`minori.loc`) riceve `an` (tema fra i 14 di `ANIME` in `294`, scelto perche' i vicini siano diversi) e `se` (seme: colori, clienti, sala specchiata). La sala si costruisce entrando (`loc<v>_<se>`), se ne tengono 5. `S5.userData.vive` anima trenino, pesci, pendolo. Prova: `prove/anime.py`.

### Botteghe (31 dicembre 2026)
`294c`: 24 tipi di negozio in cui si entra (categorie `minori.BOTT`, `minori.loc` con v = 100 + categoria). Le 28 voci OSM senza tipo diventano giocattoli, strumenti, antiquario o ceramiche. Prova: `prove/botteghe.py [6 17 312 ...]`.

### Mestieri del passato (31 dicembre 2026)
`294d`: 16 tipi di sala (`ME`), porte generate lungo le vie dentro le mura (`minori.portA` con v = 'm_' + mestiere). `minori.portaG` (in `294b`) disegna la porta con l'insegna. Prova: `prove/mestieri.py m_sarto ...`.

### Palazzo del Diavolo e oche (31 dicembre 2026)
Pezzi 293g e 293f: devono stare dopo 293 (usano `minori.mat3`, `uni3`, `uomo`, `scene`) e prima di 298. Tre facciate su tela (nuova, sbiadita, rovinata) secondo l'epoca. Una "scomparsa" nuova chiede: riga in `dati.js`, anno in `FINE` (240), giudizio in `C1` (296), fonti in SEGRETI.md. Le superfici di piazza Virgiliana stanno circa 0,3 m sopra `HT`.

### Volto Oscuro (31 dicembre 2026)
`293h`: soldati di corsa lungo `PP` (due pose per tipo, scambiate a ogni passo), solo nel 1630; `minori.volto.metti(d)` li porta al metro d del percorso. `minori.scosta` toglie i passanti dalla piazza durante il saccheggio.
Attrezzi nuovi: `film.py file` (righe "epoca | javascript | attesa": scene in movimento, senza pulsanti; `UI=1` per vederli) e `occ.py x0 x1 z0 z1 epoca passo` (pianta di dove si puo' camminare, con le quote: usarla prima di tracciare un percorso). Chiudere prima `occhiod.py`.

### Corteo del 1574 (31 dicembre 2026)
`293i`: arco, drappi alle finestre (`minori.drappi`), folla e corteo; `minori.corteo.metti(d)` porta la testa al metro d (il re e' `dR` metri piu' indietro, l'arco al metro `DA`). Se chi guarda sta davanti al cavallo il corteo si ferma. `minori.corteoR(x,z)` tiene passanti e carri fuori dal percorso. Le pose della gente che cammina si scambiano fra piu' InstancedMesh: riempirne solo `count` posti (mai istanze a scala zero: costano come le altre).

### Stanze fatte a mano (31 dicembre 2026)
`294e`: `galleria()` e `antro()`, agganciate a `minori.salaAnt` (stesso modo in `294f`, il banchetto del 1655); e' il modello da copiare per una stanza singola (`fine(...)` crea luci, testo e zone dove si cammina; `mov` = animazioni). `osp:-1` in `SALE` = nessun visitatore in piu'. Prova: `prove/antichi.py meraviglie alchimia`; la tenda si apre dopo circa 5 secondi e si richiude (giro di 22).

## Strada del ponte dei Mulini (31 dicembre 2026, `pezzi/288b`)
Dal 1190 al 1900: strada dalle mura alla torre sul tracciato di via dei Mulini, ponticello a tre archi (si cammina: `minori.ponteM`, letto da `suP` in `200`, quota in `minori.alto`), porta nelle mura 1450-1800 (varco [-377.5,-931.6,10.4] in `110`; nel muro basso dell'Ottocento la larghezza e' in `288`) e toppa d'erba dove il prato lasciava vedere il cielo. **Verosimili, non documentati**: forma della porta, ponticello e tracciato esatto.
Visitatori degli interni (`290`, `ospiti3`): fino al 1700 tunica, cintura, borsa, colletto, berretto; Settecento falde e tricorno; Ottocento falde e cilindro.
`passi.py` prova i 7 percorsi guidati (non i periodi).

## Andare piu' veloci (31 dicembre 2026, richiesta di Stefano: dimezzare il tempo)
1. Le ricerche della novita' successiva le fa l'agente mentre si costruisce quella attuale; le schede usate si ricontrollano.
2. Controlli lunghi (`passi.py`, `cielo.py`, `segreti.py`) uno alla volta: due browser insieme finiscono la memoria (31 dicembre, prova fallita). Mentre girano si scrive il pezzo dopo.
3. Durante la costruzione si guardano solo le epoche toccate, con tutte le viste in un solo lancio di `occhio.py` (ogni apertura costa 35-40 s). Tutte le epoche si guardano prima di pubblicare: li' i controlli restano completi.
4. Novita' vicine fra loro o simili si costruiscono insieme.
5. Segnare in PIANO.md ora di inizio e fine di ogni novita'. Se con questo metodo aumentano i difetti, si torna indietro.

Cortili e stanze (`294g`): una stanza a cielo aperto si fa con lo sfondo azzurro; testi diversi secondo il punto con `lug` + `zona(p)`. Per oggi la porta va in `minori.loc`, per il passato in `minori.portA`. Per guardare una stanza da un altro punto: sostituire `p:[...]` al volo con `g.route`, senza toccare i file.

**Metodo di lavoro (Stefano, 31 dicembre 2026):** i metodi sicuri per andare piu' veloci si applicano senza chiedere, e glieli si comunica in poche parole. Sicuro = non toglie controlli prima di pubblicare, non toglie la verifica delle fonti, alla mappa mette mano uno solo. Piu' agenti costruttori sulla mappa: no; un agente per un pezzo staccato in un file suo: possibile, da provare su una stanza sola.
Folle di figure ferme: usare una figura semplice (poche centinaia di punti), non `uomo` intero (circa 6000 punti l'uno).
`299-fluido`: le folle dentro un gruppo spostato o ruotato non si sfoltiscono (le posizioni sarebbero sbagliate e la folla spariva camminando): `minori.fuoriPosto` le elenca.
**Quando due fonti si contraddicono** vince quella dell'epoca (una lapide del 1190 batte una scheda su un dipinto del 1560). Prima di TOGLIERE qualcosa che c'e' gia' nella mappa, leggere di persona la scheda, non solo il rapporto dell'agente: nella v175 i mulini erano stati spostati al 1230 per errore.

## Fonti cliccabili (richiesta di Stefano, 31 dicembre 2026)
Ogni testo deve avere sotto il collegamento alla pagina che lo conferma. **Un luogo, un segreto o una stanza nuovi non sono finiti senza la loro riga in `fonti.json`** (`luoghi`, `segreti`: `id: [[nome breve, indirizzo], ...]`; `stanze`: id della stanza -> id del segreto o del luogo). `monta.py` li mette nella mappa (`pezzi/299b-fonti.js`: scheda, scheda a piedi, riquadro del segreto) e genera `mantova/fonti.html` con l'elenco e il conto di quelli che mancano (non modificarla a mano; ha il noindex).
Regole: l'indirizzo si accetta solo se la pagina e' stata aperta e parla di quel fatto; prima enti pubblici, musei, universita'; Wikipedia per ultima. Se la pagina contraddice il testo, si corregge il testo. Senza fonte la scheda dice "Fonte non ancora collegata". `monta.py` si ferma se due segreti hanno lo stesso nome interno.
Porte nuove (`cercaMuro`): il muro trovato sta spesso dietro la facciata disegnata. Portare la porta in fuori (0,2-0,4 m) e spostarla lungo il muro lontano da finestre, portoni e altre porte; guardarla sempre dalla strada.
**Risorse (Stefano, 31 dicembre 2026):** piu' agenti o piu' memoria vanno bene se il consumo e' proporzionato al lavoro che ne esce; no agli sprechi. Quindi: piu' agenti solo quando c'e' davvero tanto da dividere (come le fonti di 180 testi), uno solo per una ricerca normale. I controlli restano uno alla volta: insieme non fanno piu' lavoro, si interrompono e vanno rifatti.

**Muri delle case antiche** (`290b`): edicole, torce, anelli, sedili, viti e insegne si mettono da soli fra una finestra e l'altra (`FACC`, punto k*l/n) vicino a chi cammina; per aggiungerne si allunga `TI`. Per appendere una cosa sola a un muro usare lo stesso metodo (vedi le Madonne in `294o`) e controllare che `f.b` sia vicino al terreno: alcuni pezzi di facciata cominciano al piano alto. Per guardare da vicino: `prove/viv.py`. Prima di mettere qualcosa in mezzo a una piazza: `passi.py` (le passeggiate guidate).

**Mai costruita** (`298b`): i progetti mai realizzati si vedono solo oggi, uno alla volta, come plastici di carta. Per aggiungerne uno: una voce in `PR` (testo, cosa e' nostro, fonti, `alto`, `piedi`, `fai(k)` che disegna con `k.b` e restituisce le piante da non attraversare; `poly` se bisogna nascondere la citta' sotto). `libera` svuota quel pezzo di citta' e lo rimette com'era. Dopo ogni modifica: `python3 prove/mai.py` (la citta' deve tornare identica).

**La piena** (`298c`): piano d'acqua a livello unico sul rilievo; metri sul mare = quota mappa + 11,2. Si comanda da prova con `minori.piena.set(metri)`; si chiude da sola cambiando epoca o camminando. E' un calcolo nostro, senza argini: il testo deve continuare a dirlo.

**Foto del giro**: la prima foto di un'epoca puo' mostrare tetti sospesi: sono le case che si stanno ancora trasformando (2,6 s non bastano sulle macchine lente). Rifare la foto dallo stesso punto prima di cercare un difetto.
**Selciato del passato**: `minori.viePrima` (200) lo mette solo dove in quell'epoca c'e' una casa vicina.

**Anno delle facciate**: `python3 prove/primadi.py foto.png [da] [a]` mostra ogni luogo nell'epoca PRIMA della sua costruzione: non si deve vedere la facciata di dopo. Per correggere: cambiare l'anno nella voce di `strada(...)` e il gruppo `g=...[anno]` dei dettagli, poi aggiungere la riga con le stesse coordinate nell'elenco di `vecchia` in pezzi/170, altrimenti resta il muro vuoto.

## Edifici che crescono nei secoli (31 dicembre 2026)
- `199-prima-del-palazzo.js`: tabella `FA` dei corpi del Ducale con l'anno (`minori.corpiD`, `o.a5`). Case d'epoca in `EDI`: servono `c` (numero intero, senno' muri neri), pianta in senso positivo, `s` e `f` per il tetto (funzione `quad4`), e la coppia `y`/`q`/`fi` deve avere una riga in `GRP` (pezzi/200), altrimenti la casa fa ombra ma non si vede. I gruppi con `q>10` disegnano sempre i muri.
- `289j`: spezza le mesh del palazzo per anno. Un palazzo spezzato resta aperto sui lati: per le epoche di mezzo usare volumi semplici e far entrare il dettaglio quando e' completo.
- Le ombre a terra delle epoche prima del 1700 seguono ora gli edifici di quell'epoca (`viePrima`, terzo argomento di `fai`).
- Terreno sopra un'acqua che in quell'epoca non c'e': `piano([poligono],5,materiale con userData.lago===1,1/13000)` piu' l'attributo `aL` a zero.
- Funzioni chiuse in un blocco (`q0`, `foro`, `raggi` di pezzi/030) si usano dagli altri pezzi con `const{q0,foro,raggi}=MN.K`. `foro` e simili guardano verso chi ha `a` a sinistra: se cornici e finestre finiscono dentro, scambiare i due estremi.
- Se la mappa non parte, `viv.py` ora stampa l'errore della console (riga `CON`).
- Foto aerea contro pianta: `mantova/orto/orto-centro.jpg`, 2 punti al metro, origine (-960,-940). Attenzione: i tetti cadono verso sud di circa 0,45 m per metro d'altezza; prima di dire che un edificio e' spostato o piu' lungo togliere questa pendenza.
- `minori.corteoR` ora vale anche per legna, botti e panni di strada (pezzi/220). Le scene nuove lo allungano con la loro zona.
- `prove/davanti_mappa.py`: per ogni luogo dice in quali epoche una casa copre la facciata (percentuale). Da lanciare dalla cartella prove dopo aver toccato le case antiche. Alcuni valori sono normali (luoghi non ancora nati, viste dall'alto).
- Foto aerea ritoccata il 31 dicembre 2026: in via Trento il tetto turchese di Palazzo Cavriani cadeva sulla strada (pendenza dei tetti) e il terreno diventava erba turchese; quella striscia e' ora colore strada in `orto-centro` e `orto-centro-s`. Se si riscaricano le foto va rifatto. Salvare sempre con le tabelle JPEG originali, senno' il file cresce del 40%.

## Strade di oggi (31 dicembre 2026)
- Aggiornare: `gh workflow run mantova-osm.yml --ref lavoro`, poi dal ramo `dati-mantova` prendere `osm.json.gz`, scompattarlo e lanciare `python3 -I strade_oggi.py osm.json` da questa cartella: scrive `mantova/strade.json`. Le strade si abbinano a quelle di `base.json` dai due estremi: se si rifa' `base.json`, rifare subito dopo anche questo.
- `BASE.oggi` = strade.json. Nei pezzi: `VI[i].u` senso unico (1 nel verso della linea, -1 contro), `.cor` corsie, `.rot` rotonda; `minori.cicli` le ciclabili. Auto e autobus rispettano i sensi unici; le bici girano sulle ciclabili vere.
- `strade.json` e' un file nuovo: va mandato anche alla copia su Claude.
- Dopo `strade_oggi.py` lanciare SEMPRE anche `python3 -I parcheggi_oggi.py osm.json` (aggiunge `k`, i parcheggi; senza, spariscono). Se una fila e' girata male rispetto alla foto: una voce in `VERSO`.
- `minori.inPK(x,z)` dice se un punto sta in un parcheggio; `minori.RT` le rotonde. Le auto ferme si aggiungono in 162 e si sfoltiscono da lontano (`sfollaDopo`).
- three r128: non c'e' `geometry.applyQuaternion`; se due InstancedMesh usano lo stesso materiale e solo una ha i colori (`setColorAt`), i colori spariscono: un materiale per ciascuna.
- `parcheggi_oggi.py` scrive anche `f`, l'arredo di strada (pezzi/163, panchine in 140). `minori.arr` ha le posizioni per tipo.
- Specchi (294x): `CubeCamera` aggiornata una volta sola per epoca/notte quando ci si avvicina (pochi millisecondi, nessun costo dopo). L'altezza degli occhi di chi cammina e' HT+1,85: serve per le illusioni che funzionano da un punto solo.
- Alberi dei viali e dei giardini in centro: `prove/chiome_viali.py [scrivi]` li cerca nella foto aerea (macchie verdi scure; alberelli tondi isolati) e li aggiunge a `chiome.json` senza ripetere quelli gia' presenti: la seconda volta non trova quasi niente. Confronto dall'alto mappa/foto: `prove/confronto.py "[(x,z),...]" mezzolato` -> /tmp/cmp.png.
- `minori.picc`: oggetti piccoli di oggi (auto ferme, arredo) che sopra i 520 m non si disegnano. Aggiungerli li' quando sono tanti.
- Scene che appaiono solo a volte (pioggia, notte): il gruppo passato a `minori.scene` deve restare visibile, si nasconde un gruppo DENTRO (come in 294u e 295a), altrimenti la funzione non viene piu' chiamata. Tempo per le prove: `_m.setMeteo('pioggia',false)`.
- Semafori: `minori.sem` (stato `s`: 0 rosso, 1 giallo, 2 verde), avanzati da `minori.semUp(dt)` dentro il traffico; `minori.stop5` gli stop; `VI[i].ms` e l'arco `e.ms` il limite in km/h. Prova: far girare `minori.traffico(.05,false)` migliaia di volte e contare chi passa col rosso e le sovrapposizioni.

**Corteo che cammina** (`295c`): anello percorso a lunghezza d'arco (`pos(s)`), ogni figura ha solo un distacco e un lato; si ferma se il visitatore e' davanti. Per provarlo: `minori.paliiG.d` (posizione) e `minori.paliiG.pos(s)`. Riusabile per processioni.

**Un albero antico in mezzo a una cosa nuova**: sta nella lista `trees`; si toglie nel filtro di `210-alberi.js` (riga `for(let i=trees.length;i--;)if(...`), non spostando la cosa. Per sapere quale: `_m.trees.filter(...)`. **Muri con bocche ad arco e acqua che cade**: vedi `muro` e la caduta in `295e`.

**Cittadella** (`209` la pianta, `295f` le mura): gli angoli stanno in `AN`; `minori.cit.libero(x,z)` tiene lontani campi, alberi e strade di campagna. **Piante antiche**: si guardano nelle schede pubbliche con il browser nel cloud, si prendono le coordinate sull'immagine e si calcola rotazione e scala su due punti veri; un terzo punto fa da prova. L'immagine non si pubblica.

**Prima di inventare la forma di un edificio che esisteva nel 1628, guardarlo nella veduta di Bertazzolo**: istruzioni, formule e leggenda in fondo a `SEGRETI.md`.

**Navi che girano** (`295g`): anello percorso a lunghezza d'arco come il corteo dei palii; bandiere (`fiamma`) e corde (`corda`) si muovono da sole. Da prova: `minori.parata.d` e `.pos(s)`.

**Porto della Catena** (`295h`): muro come `mb` (scatole con trama in metri), torri `torre`, trave che gira da sola quando `luce==='notte'` (9 secondi). Da prova: `minori.trave.k` (0 aperta, 1 chiusa).

**Colonna di Longino e campanile del Gradaro** (`295i`): il campanile (1450-1775) copre la lanterna bianca di oggi; la campana dondola da sola.

**Arsenale** (`295j`): si entra dall'arco sull'acqua (+z locale = est) o dalla porta in fondo; lo spazio e' tolto agli orti in `210-alberi.js` (riquadro 357-404, 215-247).

**Portici di oggi**: in `200-case.js` i muri sotto i portici hanno la vetrina anche se il portico e' basso (`pt<12&&b.o`); soffitto chiaro con `giu`; `minori.portici` li ricorda e `236-sotto-i-portici.js` mette lastre scure e lampade. La pietra delle strade e' la tela `lastroni` (010).

**Marciapiedi del centro** (`150`, prima di `pieno`): per le vie lastricate (`k===2`, almeno 4,4 m) `LA` riempie fra strada e cordolo con la stessa pietra; il tipo viene da `BASE.tipoV`, la tela da `BASE.pietre` (esportati da 010). Davanti ai portici (`minori.portici`) solo il cordolo.

**Facciate di oggi da foto** (`295k`): si mettono 34 cm davanti al muro della mappa, con anno 1950, cosi' le epoche passate non cambiano e non serve `MIEI`. `muro(a,b)` da' `p` (pezzo colorato) e `m` (pezzo con tela) in metri lungo la via; l'esterno del muro e' dalla parte (dz,-dx) andando da a verso b. Attrezzi pronti: `fin`, `lastra`, `giallo`, `negozi`.

**Kit per le facciate di oggi** (`minori.facciate(Y)`, nasce in `295k`): da' `muro`, `lastra`, `fin`, `tela`, `macchie`, `chiudi`; `295l` aggiunge `balc`, `porta`, `tenda`, `gronda`. Per trovare il punto di una foto: numeri civici (`vie.json`, campo `c`), campanili in fondo, altezze delle case in fila (`edifici.json`, h).

**Portici alti moderni** (`295m`, corso della Liberta'): in `200-case.js` `minori.lib` sceglie i palazzi di oggi per il primo vertice, alza il portico (`b.o[0]`=70 o 74) e mette `b.pil=1`, cosi' `portico()` non fa gli archi. Pilastri, archi, soffitto e fondo li mette `295m` (`lame`, `archi`, `soff`, `fondo`, `fin5`, `banca`, `fasce`). Le case basse del passato sono copie a parte: non cambiano. Un pavimento fatto con `piano` prende i colori della foto aerea: per evitarlo `m.onBeforeCompile=()=>{}` e una `customProgramCacheKey` propria (non sostituire il materiale). Foto d'archivio di Lombardia Beni Culturali (fondo Gazzetta di Mantova, 1950-60): utili per guardare le facciate moderne, mai da copiare o pubblicare.

**Leggere la foto aerea**: `mantova/orto/orto-centro.jpg` e' 4096 px per 2048 m: pixel = ((x+960)*2, (z+940)*2). Ritagliarla con una griglia di coordinate ogni 10 m basta per trovare aiuole, tetti piatti, siepi. I palazzi alti pendono di qualche metro. Gli ostacoli piccoli (siepi) si registrano con `griglia` DOPO `minori.marcia()`, avvolgendola: prima, i marciapiedi li prendono per case. `minori.noCart(x,z)` toglie i cartelli generici da una zona.

**Facciate da foto, regola generale**: `muro(a,b)` del kit segna `f.cop` sulle facciate generiche che copre (`FACC`), e `210` non ci mette piu' persiane, tende e balconi. Le vetrine generiche si tolgono in `220` (filtro `LF`). Le tinte escono piu' accese che nella foto: partire da colori piu' chiari e meno saturi. Per il Seminario `295n` ha `ala`, `fron`, `centro`, `fascia`, `sopra`, `sotto` (neoclassico); per le case `fin`, `grata`, `ring`, `cima`, `pluv`.

**Tetti piatti**: in `200-case.js`, prima di `minori.lib`, l'elenco dei primi vertici dei palazzi di oggi col tetto grigio nella foto aerea; `b.pt=1` toglie le tegole, `b.mod=1` da' la facciata moderna (niente persiane antiche) e i marcapiani di `235` anche in centro. `tela()` del kit restituisce un MATERIALE, non una texture: usarlo con `lay(t,n)`, mai come `map:` (errore "reading 'elements'").

**Trovare gli edifici di una foto**: `prove/pianta_foto.py x0 z0 x1 z1` (esce in /tmp/or.png) disegna sulla foto aerea i contorni di `edifici.json` con indice, altezza e numeri civici; si confrontano altezze, angoli smussati, corpi bassi e la strada che continua in fondo. `295p` ha un vocabolario per le scuole e i palazzi pubblici del primo Novecento: `ala`, `pilastro`, `croci`, `festone`, `cornic`, `base`.

**Attrezzi per le case di oggi** (`minori.ATT`, nati in `295q`): `int` (intonaco), `muroC`, `fin` (finestre con persiane, cornici, fiori), `grata`, `arco`, `cima`, `plu`, `fas`, `balcone`, `paraFila`. Per una facciata rovinata conviene una tela sola grande quanto il muro, 40 px al metro (`295r`, `buco`). Lo zoccolo va interrotto davanti ai portoni.

- **Nomi di colore unici**: `nuovo('xx',...)` con un nome gia' usato ridipinge anche gli edifici precedenti (cosi' il Palazzo di Giustizia era diventato azzurro). Prima di salvare: `python3 prove/colori_doppi.py` (resta solo `iTerra`, due terre quasi uguali).
- **Casa di citta' pronta**: `minori.ATT.casa(a,b,H,{K,n,c,p,po,y1,y2,...})` (295s): pianterreno con grate, portone, persiane, fasce, cornicione, pluviali, balcone, comignoli. `S` = posizioni delle finestre, `cod` = aggiunte.
- **Facciate vecchie di una via che cambiano oggi**: metterle in una `strada(...)` separata e dare `userData.f=1950` ai gruppi nati (vedi via Pomponazzo in 060).
- **Alberi solo di oggi**: `trees.push([x,z,HT(x,z),1950,taglia,false])` in 210 (4o = anno di nascita, 7o = anno della fine).
- **Quota delle facciate**: `minori.facciate(Y)` usa Y come quota assoluta del piede (i muri affondano se il terreno sale). Nelle vie in pendenza o lunghe usare `minori.facciate(Y,1)`: ogni muro parte dal terreno che ha davanti.
- **Palazzi con tanti lati** (295w): `lati(x,z,f)` trova il palazzo da un vertice e chiama `f(a,b,L,nx,nz)` per ogni lato libero, gia' nel verso giusto per `muro`. In `muro` la x locale va al contrario di s: le estrusioni ruotate di -90 gradi partono da s=0.
- **Case di oggi sopra un portico** (295x): `portico1(w,L,H,tela,{s0,s1,ch,co,gh})` mette una pelle sottile coi fori uguali agli archi di `portico()` (020); serve `muro(a,b,.06)` (terzo numero = distanza dal muro della mappa). `ch` campate chiuse, `co` colonne tonde.
- **Prova GitHub fallita senza errori nel registro** (un giro che scade a 400 s senza stampare niente): provare lo stesso giro qui (`monta.py --prova`, `occhiod.py &`, `occhio.py /tmp/x.jpg --giro N`, poi `monta.py`); se qui passa, `gh run rerun ID --failed` e di nuovo `online.sh --esito`. I controlli non si allentano.
- I file per la copia su Claude partono direttamente da `mantova/` nel repository (dal 2 gennaio 2027 /home/claude/pub viene rifiutata; da /tmp non partono).
- **Lati di una via**: `python3 prove/lati_via.py "Via Tazzoli"` stampa i lati degli edifici lungo la via, in ordine e gia' nel verso per `muro(a,b)`, con altezza, lunghezza e portico. Molto piu' veloce della pianta a mano.
- **Giro 8 = la Mantova di oggi** (1 gennaio 2027): prima il giro copriva solo le epoche 0-7. Le cinque viste di oggi sono scritte in `occhiod.py`: aggiornarle con le vie appena rifatte. Nella prova GitHub un giro che scade in silenzio ora viene ritentato una volta (prima il secondo tentativo non partiva).

**Prima di rifare una facciata di oggi**: cercare le sue coordinate in tutti i pezzi (`grep "79.1,146" pezzi/*.js`) e in `minori.madonne` / 298-segreti: edicole, lapidi e fregi dipinti sono appoggiati al muro vecchio, e una parete nuova a D=.34 li seppellisce. In quei punti usare `muro(a,b,.03)` e togliere le finestre che li coprono.
- **Viste del giro 8 leggere**: la prova su GitHub ha 610 s in tutto per sei viste (erano 400 fino alla v193: i computer di GitHub a volte sono piu' lenti; i controlli sono gli stessi). Se scade senza errori, misurare ogni vista (triangoli e secondi): via Rubens verso il giardino e Villa Nuvolari dal cancello disegnano 5,4 milioni di triangoli e da sole facevano scadere la prova della v193, anche col codice vecchio. Scegliere viste sotto i 3,5 milioni. Nelle tele niente `getImageData` in un ciclo.
- **Velocita' di apertura**: mai cercare fra tutte le facciate o tutti i portici a ogni muro o a ogni passo: usare un indice a riquadri (`GR`, `minori.faccVic(a,b)`). Dopo una modifica di velocita' confrontare gli oggetti della scena prima e dopo: devono essere identici.
- **Inclinazioni nei pezzi di facciata**: in `w.p(...,rz)` la x locale e' contraria a s. Falda di un timpano che scende verso l'esterno: `e*a`; conci di un arco all'angolo a: `-a`. I piani alti si controllano con `prove/fregi.py` e un punto libero `[x,y,z,guardax,guarday,guardaz]`: dalla strada un timpano capovolto non si nota.
- Finestre generiche che spuntano da una facciata di monumento (pezzi 040-180): si tolgono aggiungendo il punto medio del lato all'elenco `MIEI` in 020, poi si controlla anche l'epoca prima della facciata (`antica(a,b,quota,altezza,..,da,a)`).
- Luoghi piu' bassi della piazza (come la Rotonda, 295zza): area in `ROT`/`rotZ` (010), `discard` nello shader del terreno (solo oggi), `minori.alto` restituisce un valore negativo per far scendere chi cammina, `rotZ` tolto da arredi (163), marciapiedi (150) e passanti (220).
- Attrezzi aggiunti il 1 gennaio 2027 (prima stavano solo in /tmp): `prove/viv.py foto.png "8~M~()=>[[x,z,guardax,guardaz],...]~x~-"` (viste a piedi, al massimo 4), `prove/cerca.py 'regex' [contesto]` (cerca nei pezzi e mostra solo il contorno), `prove/chiedi.py '()=>...'` (esegue una funzione nella mappa aperta, con `_m`), `prove/tempi.py CARTELLA "x,z,gx,gz" ...` (secondi e triangoli per vista), `prove/ed.py i j ...` (edifici per indice).
- Foto su Commons: cercarle con l'API (`list=search`, `geosearch`, `categorymembers`), una ogni 8 secondi, un minuto di pausa se esce errore 429; autore e licenza sempre dall'API (`prop=imageinfo`, `extmetadata`), mai a memoria, nemmeno nei commenti dei pezzi.
- Una sola chat alla volta costruisce sul ramo `lavoro`. Copia su Claude: `get_artifact`, poi `publish_files` con i file cambiati fra i due commit di main e la `base_version` scritta in PIANO.
- **Foto da Commons quando i computer del cloud sono limitati** (1 gennaio 2027): l'API e `upload.wikimedia.org` da qui rispondono spesso 429 e la ricerca puo' dire "too busy". Funziona aprire nel browser nel cloud l'indirizzo diretto del file (`https://upload.wikimedia.org/wikipedia/commons/x/xy/NOME`): si vede la foto e la pagina e' leggera. Per le categorie: `index.php?title=...&action=raw` o `action=render`; le pagine intere pesano molto. `WebFetch` su un indirizzo nuovo puo' restare fermo ad aspettare un permesso: evitarlo nel lavoro in autonomia.
- `prove/gu.sh viste...`: accende da solo `occhiod.py` se e' spento e scatta in /tmp/m.png.
- **Direzione di `muro(a,b)`**: il davanti e' dalla parte (dz,-dx); guardando la facciata da fuori, `a` sta a destra e `b` a sinistra. Se una facciata nuova non si vede e i comignoli galleggiano, scambiare `a` e `b`.
- `prove/pianta_foto.py` fa vedere anche come sono fatte le piazze (siepi, auto, ghiaia): guardarla prima di rifare un pavimento.
- **Portici con colonne di marmo** (`295zzc`): `par(s0,s1,H,mat,A,o0,d,u,z0)` fa una parete con archi a piacere; `z0`=2,78 ferma il muro sopra le colonne, `col(s,h)` mette la colonna. `UM(...)` fa l'intonaco macchiato. Foto grande nel browser: `https://commons.wikimedia.org/wiki/Special:FilePath/NOME?width=1280`; autore e licenza: `index.php?title=File:NOME&action=raw`.
- **Facciata di `via(...)` o `strada(...)` da fermare al 1950** (050): per `via` si crea un gruppo nuovo con `userData.f=1950` e si fa lo stesso col suo gruppo di balconi (`balG.get(g)`); per `strada` si usa `minori.slice(n0)`. Esempi pronti: "fino al 1950" in 050.
- Per leggere i particolari di una foto: aprire il file originale e `browser_take_screenshot` con `region` e `scale` 2.
- **Giardini di oggi** (`295zze`): `minori.giard(x,z)` dice all'erba in rilievo dove crescere (2), dove no (1) e dove non decide lui (0). I vialetti veri stanno in `base.json` (`strade`, tipo 2): cercarli prima di disegnare. Gli alberi letti nella foto cadono spesso dentro i prati: si spostano nel filtro di `210`.
- **`edifici-l.json`** lo scrive `monta.py` da `edifici.json` (che resta l'originale per gli script): la mappa scarica quello. Va mandato anche alla copia su Claude. I commenti a inizio riga dei pezzi non finiscono piu' in `mappa.js`.
- **Modifiche di velocita'**: `prove/uguali.py salva` prima, `confronta` dopo (20 oggetti mossi cambiano sempre, gli altri devono essere identici); `prof.py` ora dice anche chi chiama le funzioni lente. I tempi qui variano del 15% da una prova all'altra: farne almeno tre.
- **Mettere le finestre al posto giusto da una foto** (295zzf): si sceglie il punto di scatto, si calcolano i gradi fra due spigoli noti in pianta e i pixel fra gli stessi spigoli (px per grado), poi per ogni finestra si trova dove quel raggio incrocia il muro. Con due spigoli il terzo torna entro mezzo metro.
- `minori.faccia(K)` (295zzd): attrezzi per le facciate coi portici (`par`, `ghi`, `col`, `ring`, `fin`), da usare nei pezzi dopo.
- **Fronti che fanno un angolo leggero**: la linea fra due spigoli lontani puo' restare dentro il muro. Usare un `faccia`/`muro` per ogni lato della pianta; `tratto(a,b,n)` (295zzg) rifa' le campate uguali ai portici misurati (n = 1 se il lato e' sotto 6,6 m, altrimenti lunghezza/3,9 arrotondata).
- **Archi ribassati in 040**: `apre` con un raggio piu' piccolo di meta' larghezza fa una punta al centro; usare `rib(x,y,z,w,h,r,mat)`, che disegna mezza ellisse alta r.
- **Colonne che toccano terra**: il piano del fronte (`q0`) e' fisso ma il terreno no. Per ogni colonna si legge `HT(...mondo(x,z))-quota` e si parte da li' (vedi `gr` in `porticato`, 040): niente plinti finti.
- **Oggetti appoggiati sull'acciottolato**: in piazza Sordello e piazza Castello il suolo disegnato sta circa 20 cm sopra `HT`: panche e paracarri partono da `HT(x,z)+.2`, altrimenti affondano.
- **Portici a colonne su piu' muri**: `portico(w,B)` in 295zzl fa archi, colonne con capitello e altezze diverse; dove due muri si toccano la colonna la mette uno solo (`w.fine=1` sull'ultimo).
- **Chioschi e piccoli volumi**: anche un'edicola puo' stare in `edifici.json` come casetta intonacata che copre il modello fatto a mano. Si toglie aggiungendo il primo vertice (in decimetri) all'elenco di `010` (riga con `EDI.splice`). Se si rigenera `negozi.json`, togliere di nuovo l'edicola di piazza Canossa ([-73.2,-361,18]).
- **Tessiture in `010` e `rnd()`**: `rnd()` e' una sequenza unica; chi ridisegna una tessitura li' deve consumare lo stesso numero di `rnd()` di prima (vedi `lastre`) e usare un suo hash, altrimenti cambiano alberi, case e persone in tutta la mappa.
- **Un selciato diverso per una piazza**: `inOggi(piano([poligono],5,lay(materiale,9),uv))` con `map.pietra=1` e `userData.lastr=1` (295zzo); il poligono si prende da `PZ`.
- **Volte a crociera**: `volte(L,n,p,r,ys,D,mu,LL)` in 040 (altezza = il piu' alto fra il profilo della botte e l'arco della campata). Controllare prima la profondita' libera: il muro vero dell'edificio puo' stare piu' avanti e coprire finestre e porte.
- **Conifere e pioppi**: rami su piani ritagliati (`ramo`, `alphaTest`, normale verso l'alto) in 295zzq: pochi triangoli e sagoma vera; i vecchi ellissoidi sovrapposti sembravano pile di sassi. Le auto sparse nei cortili nascono in 240 (`parcheggia`): controllare che non finiscano in parchi o davanti ai monumenti.
- **Statue con panneggio**: `pan(profilo,pieghe,profondita',apertura,...)` in 294w fa vesti e mantelli a pieghe da un profilo; `sca(l,h,y)` scala la figura. Si copiano dal vero solo le opere antiche: per quelle ancora protette la figura resta generica. Primo piano in alto: `prove/fregi.py`.
- **Ripartire in una chat nuova**: clonare il repository in /home/claude/atlante-del-tempo (le prove usano quel percorso), ramo `lavoro`, accesso in scrittura con add_repo; installare playwright e pillow se mancano. `bash prove/salva.sh "messaggio"` salva e invia. Una sola prova col browser alla volta: la memoria e' poca. Controllore: agente separato che guarda le immagini e non modifica file.
- **Segni a terra**: cordoli e strisce si fanno con `piano(...)` e un materiale `lay(m,n)` con n piu' alto del selciato sotto (295zzs); pezzi solidi bassi spariscono da lontano, perche' il selciato ha il polygonOffset.
- **Case coi portici**: `minori.porV` = {portico, pf, lungo, lam, cam}; `portico(w,[[s0,s1,H,tinta,archi,colore arco],...])` mette una colonna sola fra due case; s=0 e' a destra guardando da fuori. Se sotto c'e' gia' una fila di `via(...)` in 050, chiuderla in un gruppo che finisce nel 1950 e togliere `tenda` (i teli stanno in modErbe e resterebbero). Il soffitto dei portici sta a 4,4 m dal piede della casa: archi piu' alti mostrano il vuoto sopra, usare `w.top=4.2;w.rh=1.6`.
- **Edifici alti visti dalla strada** (cupole, campanili): si controllano con `prove/fregi.py /tmp/f.png "[[x,y,z,gx,gy,gz]]"`, perche' da terra i difetti si scambiano per altro (le costole della cupola di Sant'Andrea erano spine). `AR` disegna archi a punta quando e' stretto e alto: per gli archi tondi usare `sestoA(w,w/2,n)`.
- **Misurare l'apertura**: `prove/ab.py cartellaA cartellaB giri` apre due versioni a turno (la vecchia con `git worktree add /tmp/vNNN commit`): un giro solo inganna, la macchina e' rumorosa. `prove/attrezzi/prof_pezzi.py` dice il tempo per pezzo. `prove/uguali.py salva /tmp/vNNN` e poi `confronta`: circa 20 oggetti animati cambiano sempre.
- **Gruppi in attesa**: i gruppi con `userData.f<=1950` restano fuori dalla scena finche' `minori.unisci(anno)` non li chiama; chi ne ha bisogno subito mette `userData.subito=1`.
- **Nome delle categorie su Commons**: l'elenco giusto e' in `Category:Urban_squares_in_Mantua` (piazza Virgiliana e' senza "(Mantua)").
- **Riscrivere un pezzo di piu' righe**: controllare che la vecchia riga finale non resti sotto la nuova; `monta.py` in quel caso non aggiorna mappa.js e le viste mostrano la versione di prima.
- **`prove/occhiolibero.py`** (1 gennaio 2027): un solo browser che resta aperto e fa tutto: viste a piedi, camera libera con quota di chi guarda, di notte (`-n`), ricarica dopo monta.py (`-r`) e "che cosa c'e' in quel punto" (`?`). Spegnere prima `occhiod.py`. Una vista in piu' costa pochi secondi.
- **Tavolini all'aperto**: una voce in `minori.dehors` (220) mette tavolo, sedie e clienti; l'ombrellone lo disegna 295zzt.
- **Foto da Commons** (1 gennaio 2027, sera): anche il file originale rispondeva 429 e `thumb.wikimedia.org` non e' raggiungibile da qui. Non insistere: scegliere novita' che non chiedono foto nuove e riprovare in un'altra chat.
- **Lampioni che di notte si accendono**: in un pezzo che usa `minori.facciate`, un cilindro o una sfera piccoli di uno dei colori in `minori.vetroL` (295k) diventano da soli vetro acceso, alone e luce a terra. Fuori da li': `minori.lumi.push([x,y,z])` prima di 295zzu. Un muro nuovo illuminato dai fari: aggiungere il materiale a `luci` (vedi BR in 295zzs).
- **Dove va il tempo di apertura** (2 gennaio 2027): la mappa lavora a flusso continuo, quindi i guadagni si trovano per funzione, non per pezzo. Non rimettere dentro i cicli elenchi scritti per esteso, `Math.min(...lista)`, `new T.Object3D()` a ogni pezzo. `T.BoxGeometry` e le altre forme semplici sono sostituite in 010 da copie veloci.
- **Forme morbide** (150, dal 2 gennaio 2027): `telo(P,chi,tin)` trasforma una griglia di punti in triangoli con le normali morbide e la divide in gruppi; `unisci` accetta pezzi gia' pronti `{v,n,c}`. Le auto si provano da sole, in pochi secondi, con `prove/auto.py` (immagine in /tmp/au.png): non serve aprire la mappa.
- **`flotta(tipo,n,1)`**: il terzo numero accende fari e fanali (chi si muove, fermate); senza, i vetri sono spenti (auto ferme).
- **Dove finisce un marciapiede**: lo chiude `scivolo` (150). Un marciapiede nuovo che usa `r.P` ha gia' il terzo numero (metri lungo la via).
- **Luci che scorrono per terra** (fari in 160, lanterne in 295zzw): piano additivo con `polygonOffset` -4/-38; valori piu' forti coprono scarpe e vestiti.
- **Memoria**: dopo due o tre ricariche (`-r`) il browser di `occhiolibero.py` puo' essere chiuso dal sistema e la prova resta in attesa: spegnere `occhiolibero.py` e chromium e ripartire.
- **Lavoro dopo l'apertura** (300, `resto`): la scritta "Costruisco" sparisce quando la citta' e' pronta; marciapiedi, traffico, auto ferme e ombre a terra si fanno subito dopo, uno per fotogramma, sempre con `annoV` di oggi. `window._m` nasce alla fine, quindi le prove aspettano tutto; `prove/ab.py` misura invece quando la mappa si vede. Chi aggiunge qualcosa a `minori.avvia` non conti di averlo gia' al primo fotogramma.
- **Oggetti ripetuti nati dopo l'apertura**: `minori.registra()` (299) va chiamato quando esistono tutti, altrimenti non vengono sfoltiti da lontano (nella prima prova della v202: 4 milioni di triangoli in piu' in ogni vista, e il giro 8 su GitHub scadeva senza errori). Dopo ogni modifica all'apertura: `prove/tempi.py` sulla versione vecchia e sulla nuova, triangoli compresi.

### Citta' di oggi fuori dal centro (v203)
- `295zzzb`: fasce d'asfalto ai lati delle strade asfaltate dentro `CT` (fuori il terreno e' gia' quello della foto aerea). Lo shader scarta i punti dove la foto e' verde: li' resta il prato. `minori.strade.asfC` e' l'asfalto delle vie del centro; `o.inPz` dice se un vialetto attraversa una piazza.
- Shader `foto` in 010: da vicino il chiaro della foto aerea e' compresso (`lg`, `q0`), altrimenti piazzali e tetti sembrano neve. Colori di riferimento misurati sulla foto del 2024: laghi #324339, chiome #4a6634.
- `235b`: capannoni (`b.cap`), una sola InstancedMesh di blocchetti, sfoltita da lontano. `295zzzc`: strade con limite da 70 km/h in su (`BASE.oggi.v[ix][5]`).
- In 210 gli alberi finiti sulla carreggiata si spostano sul bordo prima di creare il bosco: chi aggiunge alberi dopo quel punto controlli da solo.
- Prove (v204): `_m` nasce alla fine, ma `minori.strade.conta` (lampioni, strisce) arriva solo con `minori.marcia`, cioe' dopo i pezzi 295: chi ne ha bisogno lo legge piu' tardi (vedi 295zzx). Dopo 8-10 viste il browser di prova finisce la memoria ("Target crashed"): chiuderlo e riaprirlo.
- `orto/orto-largo.jpg` (2 m per punto, x = px*2-3500, z = py*2-1900) fa vedere campi, filari, piscine e piazzali: e' una fonte buona quando Commons non risponde.
- Prove: `occhiolibero.py` lascia acceso il suo server (porta 8161) quando viene chiuso con pkill; se poi si lavora in un'altra copia del progetto, le foto arrivano dalla copia vecchia. Prima di ripartire: `pkill -f 'http.server 81'`.
- I balconcini delle case moderne sono DIPINTI nella tavola delle facciate (file 8-9, stile 4): per toglierli da un piano si cambia il disegno del piano (`h0`, `pt` in 200), non i blocchetti di 210.

## Lezioni del 2 gennaio 2027 (v205-v207)
- Prima di aggiungere un arredo controllare che non ci sia gia': rastrelliere e parcheggi in 162, fontanelle/cestini/paletti/giochi in 163, panchine in 140, tavolini in 220/230. `grep -n "minori.NOME=" pezzi/*.js` prima di usare un nome nuovo in `minori`.
- Una striscia chiara in cielo o un tetto visto da sotto vuol dire quasi sempre che il punto di vista e' dentro un edificio (i muri visti da dietro non si disegnano): spostare l'occhio prima di cercare un difetto. La sonda "?" del visore si ferma sulle chiome (anche dove sono trasparenti).
- Ferrovia e strade: in OpenStreetMap (ramo dati-mantova, osm.json.gz) non ci sono passaggi a livello; via Cremona passa sopra i binari (bridge=yes), le altre strade passano sotto (tunnel, gia' escluse). In 150 il binario si interrompe sotto carreggiate e ciclabili. Il ponte rialzato non e' modellato.
- Asfalto: `userData.asf=1` sul materiale lo tiene grigio sotto la tinta della foto aerea (`foto` in 010).
- Lampioni (240): quelli in carreggiata vanno a 70 cm dal muro; tutti si allineano al confine tra due campate (`FACC`) e stanno di fianco alle vetrine dei negozi veri (`minori.nego.POS`). I pali alti (150) non stanno nelle ciclabili.
- Erba: chiedere verde anche nei punti vicini toglie i fili dai prati piccoli del centro: non rifarlo cosi'.
- Il visore e le prove insieme finiscono la memoria: un solo browser alla volta, e mentre lavora l'agente controllore non lanciare viste.

