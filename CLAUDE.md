# Atlante del tempo: istruzioni per Claude

Progetto di Stefano Zanini. Un sito di riferimento sulla storia dell'umanità: storia e potere, arte, idee e fedi, scienza e scoperte, simboli, dalle origini a oggi. Si risponde sempre in italiano.

- Sito pubblico: https://zannabianca19.github.io/atlante-del-tempo/ (GitHub Pages, ramo `main`, cartella radice; `index.html` rimanda a `sito/`)
- Copia su Claude (artifact): https://claude.ai/artifact/QioXCgMkfqfzSdneRU74LM (slug `c0185a68-8c68-407c-ad6c-f08c4b7d522e`)
- Documenti di origine su Claude Docs: compendio "Da ciò che eravamo a ciò che siamo" (https://claude.ai/artifact/JDcLJRC67oojRRnjmNW1Tu) e "Summa del simbolismo" (https://claude.ai/artifact/YKuyJ96AMpxdseXoBkw1BA)

## Regole fisse

1. **Il repository è la fonte di verità.** I testi del sito si modificano qui. I documenti su Claude Docs sono copie di lettura: se cambia qualcosa di importante, si riporta anche lì, ma si parte sempre da qui.
2. **L'email di Stefano non compare mai nel sito**, né nel codice, né nei file pubblici. Le segnalazioni devono restare interne.
3. **Ogni modifica si ricostruisce e si controlla prima di pubblicarla**: `cd sorgenti && python3 build.py`, poi test con Playwright (desktop 1280 e telefono 390: nessun errore JS, niente scorrimento orizzontale, clic su una data → pagina della voce).
4. **Niente fatti inventati.** Su date e fatti recenti si cerca sul web prima di scrivere. Se un dato è incerto si dice "circa" o si toglie. Quando si verifica una voce, si aggiungono le fonti.
5. **Stile delle voci**: italiano chiaro, frasi brevi, tono da buon divulgatore e mai da manuale. Due paragrafi: il primo dice cosa è successo, il secondo perché conta. Niente opinioni sui temi politici controversi: si riportano i fatti e le posizioni principali. Su guerre e conflitti recenti si usano numeri attribuiti a una fonte.
6. **Commit** in italiano, con le righe di attribuzione richieste dalla sessione. Si pubblica su `main`.
7. Dopo un cambiamento al sito si aggiorna anche l'artifact su Claude (publish_files: index.html e i file cambiati, massimo 256 per chiamata). Le miniature `sito/img/t/` non si pubblicano lì (al loro posto si vede il colore del tema). L'artifact può avere al massimo 512 file: per questo le pagine inglesi (`sito/en/`) **non** si pubblicano lì, stanno solo sul sito pubblico, e i link "English" sono assoluti (costante `ENURL` in `voci.py`).
8. **Per ora il sito resta fuori dai motori di ricerca** (scelta di Stefano, 28 dicembre 2026): ogni pagina, compresa `mantova/index.html`, ha `<meta name="robots" content="noindex">`. Non si toglie, e chi rigenera una pagina controlla che ci sia ancora, finché Stefano non chiede di renderlo trovabile.

## Com'è fatto

```
index.html            rimando a sito/
sito/index.html       pagina principale (generata, non modificare a mano)
sito/voce/*.html      una pagina per ogni data (generate)
sito/en/voce/*.html   le voci tradotte in inglese (generate)
sito/img/             118 immagini del compendio (webp); sito/img/c/ immagini da Commons
mantova/              Mantova in 3D: pagina autonoma, non passa da build.py (dati.js luoghi e testi, mappa.js modello 3D; edifici.json, monumenti.json: volumi, altezze e portici misurati dal Database Geo-Topografico della Regione Lombardia, CC BY 4.0, completati con OpenStreetMap; base.json: strade, acque, verde da OpenStreetMap, ODbL, e rilievo del terreno dal DBGT; vie.json: vie e civici da OpenStreetMap; passeggiate.json: percorsi guidati a piedi, generati da sorgenti/mantova/passeggiate.py sulla rete stradale; le attribuzioni nella pagina (Regione, OpenStreetMap, AGEA) e il link a crediti.html non si tolgono; una foto nuova in foto/ va in FOTO dentro dati.js con autore, licenza e link, e LICENZE-DATI.md dice la licenza di ogni file; la voce narrante usa la sintesi vocale del dispositivo (speechSynthesis, nessun file audio), legge le schede di dati.js e `inParole` in mappa.js traduce i numeri romani; tempo, stagioni e luci notturne (`setMeteo`, `velo`, `vesti2`, `creaLuci` in mappa.js) si aggiungono ai materiali Lambert solo la prima volta che servono; nei frammenti si usa `uMC`, perché three r128 non passa `cameraPosition` a quei materiali; le foto di Commons usate come modello per le facciate si annotano in crediti.html con autore, licenza e link; volumi: `.github/workflows/mantova-dbgt.yml`, poi prepara_dbgt.py, tetti.py, acque_rilievo.py. Tetti e facciate sono stimati; si rifanno con la procedura `.github/workflows/mantova-osm.yml` e gli script in sorgenti/mantova/: prepara.py, tetti.py, ritocchi.py, vie.py, civici.py; i numeri civici arrivano da `.github/workflows/mantova-civici.yml`. L'archivio nazionale ANNCSU non serve: a dicembre 2026 ha le coordinate solo per 267 civici di Mantova su 17.028)
sorgenti/             tutto ciò che genera il sito
ROADMAP.md            lavori fatti, in corso, da fare
LICENSE               licenza MIT del codice
LICENZA-TESTI.md      licenza CC BY-SA 4.0 dei testi (le immagini hanno la loro)
```

In `sorgenti/`:

- `data.js` (182 date della Cronologia) + `extra.json` (le date aggiunte, 176 a dicembre 2026, generato da `extra.py`: le date nuove si aggiungono lì). Formato: `[inizio, fine, "data leggibile", "titolo", corsia, "aree", "etichetta area", "dove approfondire", "chiave"]`. Corsie: S storia, A arte, P idee, T scienza, Y simboli. Anni a.C. negativi. La **chiave** è fissa: è l'indirizzo della pagina (`sito/voce/<chiave>.html`) e il nome del blocco della voce. Non si cambia mai, nemmeno se cambia il titolo; una data nuova riceve una chiave nuova (minuscole, cifre e trattini).
- `voci/*.txt`: le spiegazioni delle voci. Blocchi `### chiave`, riga `W: titolo Wikipedia`, poi eventuali righe `F: titolo della fonte | url` e `V: AAAA-MM-GG` (data della verifica), poi paragrafi separati da una riga vuota. L'ordine dei blocchi non conta. Se si aggiunge una data, si aggiunge anche il suo blocco: `voci.py` si ferma se manca un testo o se un testo non ha la sua data. Se una pagina cambia indirizzo, il vecchio va in `ALIAS` in `voci.py` (crea un rimando).
- `applica.py spec.json`: applica correzioni alle voci (per chiave) e ai dati, con controllo che ogni testo da sostituire compaia una sola volta.
- `voci.py`: genera `sito/voce/` e `slugs.json`. Viene chiamato da `build.py`.
- `build.py`: unisce template, dati e script in `sito/index.html`. Applica anche delle sostituzioni testuali su `app.js`: se si modifica `app.js`, controllare che le stringhe cercate da `build.py` esistano ancora.
- `site.tpl.html`: grafica e struttura (tema notturno: --bg #0a0f24, --dawn #ffc77a; font Cormorant Garamond, Spectral, Inter).
- `app.js` (linea del tempo), `vtime.js` (Ripercorri gli anni), `site.js` (capitoli, percorsi, vite, fili), `reader.js` (pagine di lettura `#leggi-...`), `fb.js` (modulo Segnala o correggi), `cerca.html` + `cerca.js` (ricerca globale: voci da `sito/voce/cerca.json`, generato da `voci.py`; racconto, percorsi e Summa dai testi già nella pagina).
- `read.json` e `summa.json`: i testi del compendio e della Summa, convertiti da Claude Docs con `conv.py` e `conv_summa.py`. Per correggerli: `racconto.py spec.json` (`{"cap-1": [[vecchio_html, nuovo_html], ...]}`), poi la stessa correzione nel documento su Claude Docs.
- `luoghi.txt`: il luogo di ogni voce (`chiave | nome italiano | nome inglese | latitudine | longitudine`), usato dalla mappa della pagina principale e dal riquadro "Dove" delle voci. È il luogo più rappresentativo; se una voce non ha un luogo solo, non si mette. Una data nuova riceve anche il suo luogo.
- `mappa.py`: proiezione e disegno di `sito/img/mappa.svg` (confini Natural Earth, pubblico dominio). `mappa.js`: la mappa interattiva nel "Viaggio nel tempo". `casa.js`: menu, "Dodici porte d'ingresso", voce a caso, "Riprendi". Questi due script hanno i testi in italiano e in inglese al loro interno: non passano da `en_ui.py`.
- `collegamenti.txt` + `collega.py`: i nomi che nei testi (voci, racconto, percorsi, Summa, in italiano e in inglese) diventano link alla voce, solo la prima volta in ogni pagina. Una data nuova riceve anche la sua riga. Dopo ogni aggiunta guardare i contesti: i nomi di altre persone vanno nelle righe `!`. Da qui nasce anche "Se ne parla anche in"; "Prima e dopo" usa invece la fascia e, per la storia, l'area del mondo.
- `miniature.py` (chiamato da `build.py`): miniature `sito/img/t/<chiave>.webp` e copertine dei capitoli `sito/img/cap/N.webp` (elenco `COPERTINE`). Se si sostituisce un'immagine esistente: `python3 miniature.py tutte`. Le immagini forti non hanno miniatura.
- `stile.css` e `voce.js`: grafica e funzioni comuni delle pagine delle voci e dell'indice, copiati in `sito/voce/`. Le voci lette si ricordano solo nel browser di chi legge (`localStorage`).
- I caratteri sono ospitati nel sito (`sito/img/f/`): nessuna richiesta a Google Fonts. `sito/sitemap.xml` è generata da `voci.py`; `404.html` sta nella radice.
- `tappe.js`: i 21 periodi di "Ripercorri gli anni".
- `voci_en/*.txt`: le traduzioni inglesi delle voci. Blocchi `### chiave`, poi `T: titolo`, `D: data leggibile` (obbligatori), `W: titolo Wikipedia inglese`, poi i paragrafi. Le fonti sono quelle della voce italiana. `voci.py` genera `sito/en/voce/<chiave>.html` e l'indice inglese, e mette nella pagina italiana il link "English". Una voce non tradotta semplicemente non ha la pagina inglese. Se si corregge un fatto in una voce italiana, si corregge anche la traduzione.
- Versione inglese della pagina principale: `build.py` genera anche `sito/en/index.html`. Le scritte dell'interfaccia sono in `en_ui.py` (coppie testo italiano → inglese per ogni file; se si cambia un testo italiano dell'interfaccia, `build.py` si ferma finché non si aggiorna la coppia), i testi in `en/site.json`, i periodi in `en/tappe.js`, i capitoli e percorsi tradotti in `en/pagine/<chiave>.html` (prima riga `<!-- t: titolo | lab: etichetta -->`, poi lo stesso HTML dell'originale tradotto, con gli stessi id delle sezioni `<h3 id="sN">`; ciò che manca appare in italiano con un avviso).
- `immagini_commons.json`: chiave della voce → immagine presa da Wikimedia Commons (`img/c/<chiave>.webp`, con autore, licenza e pagina su Commons). Le candidate le scarica la procedura GitHub Actions "Immagini da Commons" (`.github/workflows/immagini.yml` + `sorgenti/commons_ci.py`, avvio manuale anche con `gh api -X POST repos/Zannabianca19/atlante-del-tempo/actions/workflows/immagini.yml/dispatches -f ref=main`) nel ramo `immagini-candidate`, con due modi: `principale` (l'immagine principale della pagina Wikipedia) e `altre` (fino a 6 candidate per voce, da it e en, script `sorgenti/commons_altre.py`); si guardano una per una e si copiano solo quelle adatte (foto di eventi e di folle sì; niente ritratti fotografici di personaggi pubblici, niente immagini fuori tema, niente opere d'arte ancora protette). Le immagini forti si usano quando servono, ma con avviso: campi `forte` e `forte_en` (motivo breve), la pagina le mostra sfocate con il pulsante "Mostra l'immagine". Stefano non vuole censure, solo l'avviso preventivo. Queste immagini stanno solo sul sito pubblico: le pagine le caricano con indirizzo assoluto (`IMGURL` in `voci.py`) e nella copia su Claude, se non si caricano, la figura sparisce.
- `immagini.json`: chiave della voce → immagine del compendio (`img/NNN.webp`). `voci.py` la mette in cima alla pagina della voce, con alt e didascalia (autore, licenza, link a Commons) presi dalla figura in `read.json`/`summa.json`. Non usare foto di persone reali.

Collegamenti interni utili: `index.html#leggi-cap-N` (anche `#leggi-cap-N/sK` per andare alla sezione K), `#cerca` (apre la ricerca; anche il tasto /), `#leggi-perc-N`, `#leggi-summa-N`, `#voce-<slug>` (seleziona la data sulla linea), `#segnala-<slug>` (apre il modulo per quella voce).

## Segnalazioni

Nell'artifact su Claude il modulo salva nel database (`segnalazioni/<utente>`; possono scrivere solo i collaboratori). Sul sito pubblico, per ora, mostra un testo da copiare. Il passo previsto è un servizio di moduli (per esempio Formspree) che inoltri all'email di Stefano senza mostrarla.
