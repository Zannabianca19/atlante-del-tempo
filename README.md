# Atlante del tempo

Un sito per ripercorrere la storia dell'umanità anno per anno: storia e potere, arte, idee e fedi, scienza e scoperte, simboli. Nasce dal compendio *Da ciò che eravamo a ciò che siamo* e dalla *Summa del simbolismo*.

## Com'è fatto

```
sito/        il sito pronto da pubblicare (index.html + immagini)
sorgenti/    tutto ciò che serve per ricostruirlo
```

Il sito è un'unica pagina `sito/index.html` con le immagini in `sito/img/`. Non servono server né database: si apre anche facendo doppio clic sul file.

### I file in `sorgenti/`

| File | Cosa contiene |
|---|---|
| `data.js` | le 182 date della Cronologia del compendio |
| `extra.json` | le date aggiunte: scienza, tecnica, letteratura, musica, simboli |
| `tappe.js` | i 21 periodi di "Ripercorri gli anni" |
| `read.json` | i testi del compendio (prologo, 9 capitoli, epilogo, 21 percorsi) |
| `summa.json` | i 9 volumi della Summa del simbolismo |
| `voci/*.txt` | le spiegazioni delle voci (298 a dicembre 2026), una per ogni data |
| `voci.py` | crea una pagina per ogni voce in `sito/voce/` |
| `site.json` | testi brevi delle sezioni (capitoli, venti vite, fili) |
| `site.tpl.html` | il modello della pagina: grafica e struttura |
| `app.js`, `site.js`, `vtime.js`, `reader.js`, `fb.js` | il funzionamento: linea del tempo, viaggio negli anni, pagine di lettura, segnalazioni |
| `build.py` | il programma che unisce tutto in `sito/index.html` |
| `conv.py`, `conv_summa.py`, `extra.py`, `hero.py` | gli script usati per convertire i documenti e disegnare il cielo iniziale |

## Come si aggiorna

1. Si modifica il file giusto in `sorgenti/` (per esempio si aggiunge una data in `extra.json`).
2. Si ricostruisce il sito:
   ```
   cd sorgenti
   python3 build.py
   ```
3. Si salva la modifica su GitHub (commit e push). Se il sito è pubblicato con GitHub Pages, la nuova versione va online da sola in un paio di minuti.

### Formato di una data

Ogni evento è una riga così:

```json
[inizio, fine, "Titolo", "Descrizione", "corsia", ["aree"], "Etichetta area", "dove approfondire"]
```

Le corsie sono `S` storia e potere, `A` arte e architettura, `P` idee, fedi e parole, `T` scienza e scoperte, `Y` simboli. Gli anni prima di Cristo sono numeri negativi (`-753` è il 753 a.C.).

### Come si modifica una voce

Ogni voce in `sorgenti/voci/*.txt` comincia con `### numero`, poi una riga `W: titolo della voce su Wikipedia`, poi i paragrafi separati da una riga vuota. Il numero è la posizione della data in ordine cronologico. Dopo la modifica basta lanciare `python3 build.py`.

## Segnalazioni e correzioni

Nel sito c'è il pulsante **Segnala o correggi**. Le segnalazioni arrivano al curatore e non sono pubbliche. Ogni correzione accettata viene fatta prima nei documenti originali e poi riportata qui.

## Prossimi passi

- Pubblicazione su GitHub Pages
- Versione inglese, *Atlas of Time*
- Nuovi approfondimenti: preistoria, Africa, Americhe prima del 1500

## Licenza

I testi sono distribuiti con licenza [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.it) (vedi `LICENZA-TESTI.md`); il codice con licenza MIT (vedi `LICENSE`). Le immagini hanno ciascuna la propria licenza, indicata nella didascalia.
