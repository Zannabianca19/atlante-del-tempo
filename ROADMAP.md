# Roadmap dell'Atlante del tempo

Si lavora una cosa alla volta, in una conversazione dedicata. Quando un lavoro è finito si sposta in "Fatto", con la data.

## In corso

- [x] **Rilettura e fonti delle voci**, un capitolo alla volta (9 blocchi). Per ogni voce: verificare date e fatti su fonti affidabili, correggere, aggiungere 2 fonti e il segno "verificata".
  - [x] Cap. 1 Le origini · [x] 2 · [x] 3 · [x] 4 · [x] 5 · [x] 6 · [x] 7 (tutti 10 dic 2026) · [x] 8 · [x] 9 Ciò che siamo oggi

- [x] **Rilettura dei testi lunghi del racconto** (capitoli del compendio, poi percorsi e Summa): verificare i fatti, correggere qui (`read.json`, con `racconto.py`) e nel compendio su Claude Docs, aggiungere le fonti.
  - [x] tutti i 9 capitoli · [x] prologo, epilogo e 21 percorsi (nessun errore trovato) · [x] Summa, 9 volumi (già verificati a ottobre 2026 con note; ricontrollate le date, corretto Newgrange/Stonehenge nel volume I) · tutto l'11 dic 2026

## Prossimi passi

2. ~~**Fonti nelle pagine delle voci**~~: fatto (righe `F:` e `V:` nei file delle voci). Resta da aggiungerle via via, capitolo per capitolo.
3. **Modulo segnalazioni sul sito pubblico**: account Formspree (o simile) di Stefano, invio all'email senza mostrarla, protezione anti-spam.
4. **Versione inglese, "Atlas of Time"**: fatta. Tradotti in inglese tutte le voci, la pagina principale (`sito/en/index.html`), il racconto completo dal Prologo all'Epilogo, i 21 percorsi e i 9 volumi della Summa (testi in `sorgenti/en/pagine/`). Le correzioni future a una voce o a un testo italiano vanno riportate anche nella traduzione.
5. **Nuovi approfondimenti**: preistoria, Africa, Americhe prima del 1500, Asia orientale, Oceania. Più date fuori dall'Europa (11 dicembre: 50 date nuove in cinque blocchi; 12 dicembre: altre 10, da Australia, Americhe, Asia, Africa e Persia, con traduzione inglese; ora 338 date; 15 dicembre: altre 10 tra Asia, Africa, Americhe e Oceania, ora 348; poi altre 10 tra Egitto, Nubia, Messico, Vietnam, Birmania, Artico, India, Pacifico e Tibet, ora 358).
6. **Immagini nelle voci**: 343 voci su 358 hanno un'immagine (60 dal compendio, 283 da Wikimedia Commons, scaricate con GitHub Actions e scelte a mano; le immagini forti hanno l'avviso). Restano senza: le voci dove c'erano solo ritratti fotografici di personaggi pubblici, immagini fuori tema o opere ancora protette (Picasso, Rivera, arte povera).

## Decisioni da prendere (Stefano)

- **Dominio proprio** (per esempio atlantedeltempo.it, circa 10 € l'anno), da collegare a GitHub Pages.
- **Come accettare contributi esterni**: solo segnalazioni oppure anche proposte di testo.

## Fatto

- 2026-12-22 · Collegamenti tra le voci: i nomi nei testi di voci, racconto, percorsi e Summa portano alla loro pagina (italiano e inglese); nelle voci anche "Se ne parla anche in" e "Prima e dopo"
- 2026-12-22 · Grande revisione del sito: mappa del mondo interattiva con 341 date collocate nel loro luogo, che segue i 21 periodi (e scorre i secoli da sola); copertine per i capitoli; "Dodici porte d'ingresso" e voce a caso; menu per telefono e pagina principale molto più corta; indice delle voci con immagini, ricerca, filtri e segno delle voci lette; nelle voci riquadro "Dove", immagini in "Nello stesso tempo", Condividi, frecce da tastiera; caratteri ospitati nel sito; sitemap, dati strutturati e anteprima per i link condivisi; corrette quattro immagini nere su fondo scuro che non si vedevano (chi-rho, VOC, penicillina, Bologna)
- 2026-12-11 · Versione inglese, primo passo: 38 voci tradotte (capitoli 1 e 2) in `sito/en/voce/`, con indice inglese, link "English" nelle pagine italiane e nel menu del sito. Testi in `sorgenti/voci_en/`
- 2026-12-11 · Versione inglese: tradotti i capitoli 3 e 4 (100 voci), totale 138 su 328.
- 2026-12-11 · Versione inglese: tradotti i capitoli 5 e 6 (61 voci), totale 199 su 328.
- 2026-12-11 · Versione inglese: tradotto il capitolo 7 (50 voci), totale 249 su 328.
- 2026-12-11 · Versione inglese: tradotti i capitoli 8 e 9 (79 voci). Tutte le 328 voci sono ora anche in inglese.
- 2026-12-11 · Pagina principale in inglese (`sito/en/index.html`), generata da `build.py` con `en_ui.py` (traduzioni dell'interfaccia), `en/site.json` e `en/tappe.js`.
- 2026-12-15 · Altre dieci date: Hatshepsut, Abu Simbel, Monte Albán, Meroë, sorelle Trưng, Bagan, Thule, Guru Nanak, galeone di Manila, Potala (con traduzione inglese).
- 2026-12-15 · Dieci date nuove: Ajanta, Silla, Mapungubwe, Mesa Verde, moai di Rapa Nui, Ayutthaya, Ibn Khaldun, Ulugh Beg, Afonso I del Kongo, Sgabello d'oro degli Ashanti (con traduzione inglese).
- 2026-12-12 · Dieci date nuove fuori dall'Europa (primi Australiani, impronte di White Sands, Chavín, Tiwanaku, Srivijaya, Heian-kyō, Kilwa, Songhai, Isfahan, Bandung), già tradotte in inglese.
- 2026-12-12 · Versione inglese completa: tradotti i capitoli del racconto, i 21 percorsi e i 9 volumi della Summa.
- 2026-12-11 · Immagini nelle pagine delle voci: 60 voci mostrano l'immagine del compendio che le riguarda, con autore e licenza (`sorgenti/immagini.json`). Per le altre servono immagini nuove da Wikimedia Commons: l'API di Commons dal workspace risponde "troppe richieste" e Wikipedia non è raggiungibile
- 2026-12-11 · Dieci date su Russia, Medio Oriente moderno e Americhe, con voce, fonti e verifica: battesimo della Rus', San Pietroburgo, fine della servitù della gleba, primo petrolio del Medio Oriente, rivoluzione messicana, nascita dell'ONU, nascita di Israele e guerra del 1948, diritti civili negli USA, Gagarin, rivoluzione iraniana
- 2026-12-11 · Altre dieci date fuori dall'Europa, con voce, fonti e verifica: Tamerlano e Samarcanda, sultanato di Malacca, tratta atlantica, Akbar, prima flotta in Australia, abolizione della schiavitù in Brasile, Adua, marcia del sale, crisi di Suez, guerra del Vietnam
- 2026-12-11 · Dieci date su Cina e Giappone, con voce, fonti e verifica: ceramica Jōmon, esami imperiali, Gran Canale, Grande Buddha di Nara, prima banconota di Stato, primo shogun, Città proibita, La grande onda di Hokusai, rivolta dei Taiping, fine dell'impero cinese
- 2026-12-11 · Altre dieci date fuori dall'Europa, con voce, fonti e verifica: navigatori Lapita, Maya dell'età classica, Nalanda, al-Khwarizmi e l'algebra, chiese di Lalibela, Jikji, Pachacútec e l'impero inca, Taj Mahal, indipendenze dell'America latina, fine dell'apartheid
- 2026-12-11 · Licenza: testi CC BY-SA 4.0 (`LICENZA-TESTI.md`), codice MIT (`LICENSE`); nota nel piè di pagina del sito e in ogni pagina delle voci. Le immagini mantengono la loro licenza
- 2026-12-11 · Riletti e verificati prologo, epilogo, 21 percorsi e i 9 volumi della Summa (una correzione: Newgrange e Stonehenge)
- 2026-12-11 · Dieci nuove date fuori dall'Europa, con voce, fonti e verifica: Caral, terrecotte di Nok, Zhang Qian, Teotihuacan, Brahmagupta e lo zero, Grande Zimbabwe, Sundiata e il Mali, Cahokia, Zheng He, Timbuctù
- 2026-12-11 · Controllato il refuso «1347-135 2» nella Cronologia del compendio: nel documento la data si legge già «1347-1352»
- 2026-12-11 · Ricerca globale: pulsante «Cerca» (o tasto /) che cerca tra le 278 voci, i capitoli, i percorsi e la Summa, senza badare agli accenti; i risultati portano alla voce o alla sezione giusta del testo
- 2026-12-11 · Chiavi stabili: ogni data ha una chiave fissa (nono elemento in `data.js`/`extra.json`), usata per i blocchi delle voci e per gli indirizzi delle pagine. Ora si possono aggiungere date senza rinumerare nulla
- 2026-12-10 · Rilettura completa dei 9 capitoli: tutte le 278 voci verificate, corrette dove serviva, con fonti

- 2026-12-10 · Capitolo 1 riletto: 16 voci verificate (le 15 de "Le origini" più Ötzi), 12 correzioni, 2 fonti per voce, sezione "Fonti" e segno "verificata" nelle pagine

- 2026-12-10 · Sito notturno con linea del tempo, viaggio negli anni, racconto, percorsi, venti vite, Summa dei simboli
- 2026-12-10 · Summa del simbolismo resa oggettiva (non più centrata sul leone)
- 2026-12-10 · Repository GitHub e sito pubblico su GitHub Pages
- 2026-12-10 · Una pagina per ognuna delle 278 voci, con spiegazione, collegamenti, date vicine e segnalazione
