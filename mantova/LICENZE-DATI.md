# Licenze dei dati di "Mantova in 3D"

La licenza MIT del repository vale per il codice (`mappa.js`, `index.html`, gli script). I dati e le immagini hanno la loro:

| File | Origine | Licenza |
| --- | --- | --- |
| `base.json`, `strade.json` (ciclabili, sensi unici, corsie, attraversamenti, semafori, parcheggi, arredo di strada), `vie.json`, `passeggiate.json`, `negozi.json` (solo tipo e posizione, senza nomi) | © OpenStreetMap contributors; il rilievo in `base.json` viene dalla Regione Lombardia | [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) |
| `edifici.json`, `monumenti.json` | Database Geo-Topografico, Regione Lombardia (CC BY 4.0), completato con © OpenStreetMap contributors | [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/), citando anche la Regione Lombardia |
| `orto/` | Ortofoto AGEA 2024, ridotte e rielaborate | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.it), citando AGEA |
| `case_antiche.json` | case a schiera e muri verosimili per le epoche passate, generati da `case_antiche.py` negli spazi liberi della pianta OpenStreetMap e Regione Lombardia | ODbL 1.0 |
| `foto/` | Wikimedia Commons | indicata per ogni immagine in `crediti.html` |
| `lib/three.min.js`, `lib/OrbitControls.js`, `lib/geotiff.js` | three.js, geotiff.js | MIT |
| `lib/*.woff2` | Marcellus, Alegreya Sans | SIL Open Font License 1.1 |

Gli script che producono i dati sono in `sorgenti/mantova/`.
