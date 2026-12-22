# Versione inglese della pagina principale (sito/en/index.html).
# UI: per ogni file, coppie (testo italiano, testo inglese) sostituite da build.py.
# Ogni testo italiano deve esistere nel file: se si cambia il file italiano, build.py si ferma e va aggiornata la coppia.
# Si può usare anche un'espressione regolare (re.compile) al posto del testo italiano.
import re, json, glob

CIRCA = ("replace(/^circa /,'c. ')", "replace(/^about /,'c. ')")
LANES_IT = "['S','Storia e potere'],['A','Arte e architettura'],['P','Idee, fedi e parole'],['T','Scienza e scoperte'],['Y','Simboli']"
LANES_EN = "['S','History and power'],['A','Art and architecture'],['P','Ideas, faiths and words'],['T','Science and discovery'],['Y','Symbols']"
LNOBJ_IT = "{S:'Storia e potere',A:'Arte e architettura',P:'Idee, fedi e parole',T:'Scienza e scoperte',Y:'Simboli'}"
LNOBJ_EN = "{S:'History and power',A:'Art and architecture',P:'Ideas, faiths and words',T:'Science and discovery',Y:'Symbols'}"
COMP = 'https://claude.ai/artifact/JDcLJRC67oojRRnjmNW1Tu'
TITLE = 'From what we were to what we are'

UI = {}

UI['site.tpl.html'] = [
 ('<html lang="it">', '<html lang="en">'),
 ('<title>Atlante del tempo</title>', '<title>Atlante del tempo · Atlas of Time</title>'),
 (re.compile(r'<meta name="claude:search" content="[^"]*">'), '<meta name="description" content="Atlante del tempo (Atlas of Time): the history of humanity from the origins to today, told as a single story. A night sky of dates, an interactive timeline with 358 entries on five themes, a journey through 21 periods, nine chapters, twenty thematic paths and twenty lives.">'),
 ('<nav class="nav" aria-label="Sezioni">', '<nav class="nav" aria-label="Sections">'),
 ('>Viaggio nel tempo</a>', '>Time travel</a>'),
 ('<a class="l" href="#racconto">Il racconto</a>', '<a class="l" href="#racconto">The story</a>'),
 ('<a class="l" href="#linea">Linea del tempo</a>', '<a class="l" href="#linea">Timeline</a>'),
 ('<a class="l" href="#percorsi">Percorsi</a>', '<a class="l" href="#percorsi">Paths</a>'),
 ('<a class="l solom" href="#vite">Venti vite</a>', '<a class="l solom" href="#vite">Twenty lives</a>'),
 ('<a class="l" href="#summa">Summa dei simboli</a>', '<a class="l" href="#summa">Summa of symbols</a>'),
 ('<a class="l solom" href="#fili">I cinque fili</a>', '<a class="l solom" href="#fili">The five threads</a>'),
 ('aria-label="Cerca nell\'Atlante">⌕ Cerca</a>', 'aria-label="Search the Atlas">⌕ Search</a>'),
 ('<a class="l" href="voce/index.html">Tutte le voci</a>', '<a class="l" href="voce/index.html">All entries</a>'),
 ('data-segnala>Segnala o correggi</a>\n  <a class="ext"', 'data-segnala>Report an error</a>\n  <a class="ext"'),
 ('Dodici porte d\'ingresso', 'Twelve ways in'),
 ('data-caso>Aprine una a caso</a>', 'data-caso>Open one at random</a>'),
 ('aria-label="Indietro"', 'aria-label="Back"'), ('aria-label="Avanti"', 'aria-label="Forward"'),
 ('<a class="ext" href="https://zannabianca19.github.io/atlante-del-tempo/sito/en/index.html" hreflang="en" lang="en">English</a>', '<a class="ext" href="../index.html" hreflang="it" lang="it">Italiano</a>'),
 ('<h1>Da ciò che eravamo <em>a ciò che siamo</em></h1>', '<h1>From what we were <em>to what we are</em></h1>'),
 ('<a class="p" href="#racconto">Inizia il racconto</a><a class="s" href="#viaggio">Viaggia nel tempo</a>', '<a class="p" href="#racconto">Start the story</a><a class="s" href="#viaggio">Travel through time</a>'),
 ('<i></i>Storia e potere</span><span style="--c:var(--A)"><i></i>Arte e architettura</span><span style="--c:var(--P)"><i></i>Idee, fedi e parole</span><span style="--c:var(--T)"><i></i>Scienza e scoperte</span>', '<i></i>History and power</span><span style="--c:var(--A)"><i></i>Art and architecture</span><span style="--c:var(--P)"><i></i>Ideas, faiths and words</span><span style="--c:var(--T)"><i></i>Science and discovery</span>'),
 ('<span>capitoli, dalle origini a oggi</span>', '<span>chapters, from the origins to today</span>'),
 ('<span>date su cinque fasce, dalle origini a oggi</span>', '<span>dates on five themes, from the origins to today</span>'),
 ('<span>date collocate sulla mappa del mondo</span>', '<span>dates placed on the world map</span>'),
 ('<span>ore di lettura in tutto il compendio</span>', '<span>hours of reading in the whole compendium</span>'),
 ('<p class="kicker">Parte prima</p>', '<p class="kicker">Part one</p>'),
 ('<h2 class="h2">Il racconto in nove capitoli</h2>', '<h2 class="h2">The story in nine chapters</h2>'),
 ('<p class="quote">Non un manuale diviso per materie, ma <span>un unico filo</span>: guerre, cattedrali, religioni, quadri, macchine e idee, nati insieme.</p>', '<p class="quote">Not a textbook divided into subjects, but <span>one single thread</span>: wars, cathedrals, religions, paintings, machines and ideas, born together.</p>'),
 ('<a class="s" href="#leggi-prologo">Leggi il Prologo</a><a class="s" href="#leggi-epilogo">Leggi l\'Epilogo</a>', '<a class="s" href="#leggi-prologo">Read the Prologue</a><a class="s" href="#leggi-epilogo">Read the Epilogue</a>'),
 ('<p class="kicker">Tutte le date della Cronologia</p>', '<p class="kicker">Every date in the chronology</p>'),
 ('<h2 class="h2">La linea del tempo</h2>', '<h2 class="h2">The timeline</h2>'),
 ('<p class="intro">Trascina per spostarti, usa la rotella, le dita o i pulsanti per ingrandire, tocca una data per aprirne la voce. Le cinque fasce scorrono insieme: così si vede che cosa accadeva nello stesso momento in mondi diversi.</p>', '<p class="intro">Drag to move, use the wheel, your fingers or the buttons to zoom, tap a date to open its card. The bands scroll together, so you can see what was happening at the same moment in different worlds.</p>'),
 ('aria-label="Riduci">', 'aria-label="Zoom out">'),
 ('aria-label="Ingrandisci">', 'aria-label="Zoom in">'),
 ('<button class="btn" id="all">Tutto</button>', '<button class="btn" id="all">All</button>'),
 ('<button class="btn" id="prev" aria-label="Periodo precedente">', '<button class="btn" id="prev" aria-label="Previous period">'),
 ('<button class="btn" id="next" aria-label="Periodo successivo">', '<button class="btn" id="next" aria-label="Next period">'),
 ('placeholder="Cerca: Giotto, peste, Cina…" aria-label="Cerca un evento"', 'placeholder="Search: Giotto, plague, China…" aria-label="Search for an event"'),
 ('aria-label="Temi"', 'aria-label="Themes"'),
 ('aria-label="Aree del mondo"', 'aria-label="Areas of the world"'),
 ('aria-label="Linea del tempo: frecce per spostarsi, più e meno per lo zoom"', 'aria-label="Timeline: arrows to move, plus and minus to zoom"'),
 ('<p class="hint">La scala è compressa come la memoria: i millenni lontani occupano poco spazio, gli ultimi secoli molto di più. Ingrandendo, ogni tratto torna quasi proporzionale.</p>', '<p class="hint">The scale is compressed like memory: distant millennia take up little space, the last few centuries much more. As you zoom in, each stretch becomes almost proportional again.</p>'),
 ('<h4>Nello stesso tempo</h4><p class="sub">Che cosa accadeva altrove, più o meno negli stessi anni.</p>', '<h4>At the same time</h4><p class="sub">What was happening elsewhere, in roughly the same years.</p>'),
 ('<h4 id="lt">In questa finestra</h4>', '<h4 id="lt">In this window</h4>'),
 ('<p class="kicker">Parte seconda</p>', '<p class="kicker">Part two</p>'),
 ('<h2 class="h2">Venti percorsi tematici</h2>', '<h2 class="h2">Twenty thematic paths</h2>'),
 ('<p class="intro">Il racconto segue l\'ordine del tempo; i percorsi lo attraversano per temi. Ognuno riprende un filo dalle origini a oggi, con rimandi ai capitoli. Il colore indica la fascia della linea del tempo a cui appartiene.</p>', '<p class="intro">The story follows the order of time; the paths cross it by theme. Each one follows a thread from the origins to today, with references to the chapters. The colour shows which band of the timeline it belongs to.</p>'),
 ('<p class="kicker">Percorso 21</p>', '<p class="kicker">Path 21</p>'),
 ('<h2 class="h2">Venti vite</h2>', '<h2 class="h2">Twenty lives</h2>'),
 ('<p class="intro">La storia è fatta di forze lente, ma anche di persone. Ogni barra è una vita, sulla stessa scala dal 600 a.C. al 1960: tocca un nome per sapere perché conta ancora.</p>', '<p class="intro">History is made of slow forces, but also of people. Each bar is a life, on the same scale from 600 BC to 1960: tap a name to find out why it still matters.</p>'),
 ('<p class="kicker">Epilogo</p>', '<p class="kicker">Epilogue</p>'),
 ('<h2 class="h2">I cinque fili del racconto</h2>', '<h2 class="h2">The five threads of the story</h2>'),
 ('<p class="intro">Guardata da lontano, tutta la storia umana si può leggere come l\'intreccio di pochi grandi fili. Riconoscerli aiuta a capire qualsiasi epoca, e a guardare il presente sapendo da dove viene.</p>', '<p class="intro">Seen from a distance, the whole of human history can be read as the weaving of a few great threads. Recognising them helps you understand any age, and look at the present knowing where it comes from.</p>'),
 ('<p class="kicker" style="color:#d9cfe0">Come continuare</p>', '<p class="kicker" style="color:#d9cfe0">How to go on</p>'),
 ('<h2>Siamo gli eredi di tutte queste generazioni e gli antenati di quelle che verranno.</h2>', '<h2>We are the heirs of all these generations and the ancestors of those still to come.</h2>'),
 ('rel="noopener">Apri il compendio completo ↗</a>', 'rel="noopener" hreflang="it">Open the full compendium (Italian) ↗</a>'),
 ('<li><b>Vedere le opere dal vivo.</b> Un museo, una chiesa, un sito archeologico insegnano più di cento pagine.</li>', '<li><b>See the works in person.</b> A museum, a church, an archaeological site teach more than a hundred pages.</li>'),
 ('<li><b>Leggere i classici, poco alla volta.</b> Un canto di Dante, un dialogo di Platone, una novella di Boccaccio bastano per sentirne la voce.</li>', '<li><b>Read the classics, a little at a time.</b> One canto of Dante, one dialogue of Plato, one tale of Boccaccio is enough to hear their voice.</li>'),
 ('<li><b>Collegare sempre.</b> Davanti a un quadro o a una notizia, chiediti in quale capitolo di questa storia si colloca.</li>', '<li><b>Always make connections.</b> In front of a painting or a news story, ask yourself which chapter of this story it belongs to.</li>'),
 (re.compile(r'<div class="wrap foot">.*?</div>\n</footer>', re.S), '<div class="wrap foot"><nav class="fl" aria-label="Other pages"><a href="voce/index.html">All entries</a><a href="https://github.com/Zannabianca19/atlante-del-tempo" target="_blank" rel="noopener">Code and texts on GitHub ↗</a><a href="#inizio" data-segnala>Report an error</a></nav><p style="margin:0 0 10px"><b style="color:var(--ink)">About this version.</b> Atlante del tempo is an Italian project; this is its English edition. All 358 timeline entries, the journey through time, the chapter and path summaries and the twenty lives are translated. The full story, from the Prologue to the Epilogue, and all twenty-one thematic paths are translated too. So are the nine volumes of the Summa of symbols.</p>Texts, dates and paths come from the Italian compendium <a href="' + COMP + '" target="_blank" rel="noopener" hreflang="it">Da ciò che eravamo a ciò che siamo</a> (From what we were to what we are). Every report from readers is read and, if correct, goes into the next update.<p style="margin:10px 0 0"><b style="color:var(--ink)">Licence.</b> The texts of Atlante del tempo are released under the <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="license noopener">Creative Commons BY-SA 4.0</a> licence: you may copy, adapt and reuse them, even commercially, as long as you credit Atlante del tempo and share the result under the same licence. The site\'s code is free under the MIT licence. Each image has its own licence, given in its caption.</p></div>\n</footer>'),
]

UI['hero.svg'] = [
 ('>10.000 a.C.<', '>10,000 BC<'), ('>3000 a.C.<', '>3000 BC<'), ('>anno 1<', '>AD 1<'), ('>oggi<', '>today<'),
 (re.compile(r'aria-label="Un cielo notturno[^"]*"'), 'aria-label="A night sky in which every star is a date in the chronology, thicker towards the dawn of today; on the horizon the outlines of Göbekli Tepe, Stonehenge, the pyramid, the Parthenon, the Colosseum, Hagia Sophia, Notre-Dame, Brunelleschi\'s dome, a factory, the Eiffel Tower, skyscrapers and a rocket."'),
]

UI['app.js'] = [
 (LANES_IT, LANES_EN),
 ("const AREAS=[['eu','Europa'],['mo','Medio Oriente'],['af','Africa'],['as','Asia'],['am','Americhe'],['mn','Mondo e Oceania']];", "const AREAS=[['eu','Europe'],['mo','Middle East'],['af','Africa'],['as','Asia'],['am','Americas'],['mn','World and Oceania']];"),
 (re.compile(r"const CAP=\[\[-3\.3e6.*?\]\];"), "const CAP=[[-3.3e6,-3500,'Origins'],[-3500,-800,'The first civilisations'],[-800,30,'The Axial Age and the classical world'],[30,1450,'The millennium of faiths'],[1450,1650,'The world grows wider'],[1650,1815,'Reason and revolutions'],[1815,1914,'The century of machines and nations'],[1914,1991,'The short century'],[1991,2026,'What we are today']];"),
 (re.compile(r"const PERC=\[.*?\];"), "const PERC=['Religions','Myths','Philosophy','Music','Science','How to look at a work of art','Literature','Italy in brief','Geography','Women in history','Everyday life','The Italian language','Architecture and the city','Photography and cinema','Art of the world','Money, trade and crises','Technology','Political ideas','Medicine','The Islamic world and the Ottomans'];"),
 ("toLocaleString('it-IT',{maximumFractionDigits:1})+' milioni di anni fa':a.toLocaleString('it-IT')+' anni fa'}return y<0?(-y)+' a.C.':y<1000?y+' d.C.':String(y)}", "toLocaleString('en-GB',{maximumFractionDigits:1})+' million years ago':a.toLocaleString('en-GB')+' years ago'}return y<0?(-y)+' BC':y<1000?'AD '+y:String(y)}"),
 ("out.push([`Capitolo ${n}`", "out.push([`Chapter ${n}`"),
 ("out.push([`Percorso ${n}`", "out.push([`Path ${n}`"),
 ("out.push(['Approfondimenti','voce di approfondimento',TAB.a])", "out.push(['Further reading','compendium entry',TAB.a])"),
 ('title="Capitolo ${i+1}: ', 'title="Chapter ${i+1}: '),
 ("Nessun tema attivo: riaccendine uno qui sopra.", "No theme selected: turn one back on above."),
 ("`In questa finestra: capitolo ${c0+1}, ${CAP[c0][2]}`:'In questa finestra'", "`In this window: chapter ${c0+1}, ${CAP[c0][2]}`:'In this window'"),
 ("`${vis.length} ${vis.length===1?'data':'date'}, da ${fmt(Math.max(y0,-3.2e6))} a ${fmt(Math.min(y1,2026))}.`", "`${vis.length} ${vis.length===1?'date':'dates'}, from ${fmt(Math.max(y0,-3.2e6))} to ${fmt(Math.min(y1,2026))}.`"),
 ("'<p class=\"empty\">Nessuna data qui con i filtri scelti.</p>'", "'<p class=\"empty\">No dates here with the chosen filters.</p>'"),
 ("risultati`", "results`"),
 CIRCA,
 ("<p class=\"when\">Scegli una data</p><h3>Tocca un punto sulla linea del tempo o una voce dell\\'elenco qui sotto.</h3><p class=\"meta\">Le barre indicano periodi, i punti momenti precisi. I numeri sulla fascia in alto sono i capitoli del racconto: toccali per ingrandire su quell\\'epoca.</p>", "<p class=\"when\">Choose a date</p><h3>Tap a point on the timeline or an item in the list below.</h3><p class=\"meta\">Bars show periods, dots precise moments. The numbers on the top band are the chapters of the story: tap them to zoom in on that age.</p>"),
 ("<span>Epoca: capitolo ${ci+1}, ", "<span>Period: chapter ${ci+1}, "),
 ("Leggi la voce completa →", "Read the full entry →"),
 ("'nel compendio':'leggi qui'", "'in the compendium (Italian)':'read here'"),
 ("Cronologia generale ↗</a><small>tutte le date in tabella</small>", "General chronology ↗</a><small>all dates in a table (Italian)</small>"),
 ("Nella cronologia non ci sono altre date vicine.", "There are no other dates nearby in the chronology."),
]

UI['site.js'] = [
 (re.compile(r"const SP=\[.*?\]\];"), "const SP=[['from 3.2 million years ago','to 3500 BC'],['from 3500','to 800 BC'],['from 800 BC','to the 1st century AD'],['from the 1st','to the 15th century'],['from 1400','to about 1650'],['from the mid-16th century','to 1815'],['from 1815','to 1914'],['from 1914','to 1991'],['from 1945','to today']];"),
 ('>Leggi il capitolo →</a><button data-cap="${i}">Vedi sulla linea del tempo</button>', '>Read the chapter →</a><button data-cap="${i}">See it on the timeline</button>'),
 ('Nell\'immagine: ', 'In the picture: '),
 ('<summary>Nel capitolo: ${c.sub.length} sezioni, circa ${c.min} minuti</summary>', '<summary>In this chapter: ${c.sub.length} sections, about ${c.min} minutes</summary>'),
 ("const LN={S:'Storia e potere',A:'Arte e architettura',P:'Idee, fedi e parole',T:'Scienza e scoperte'};", "const LN={S:'History and power',A:'Art and architecture',P:'Ideas, faiths and words',T:'Science and discovery'};"),
 ('aria-pressed="true">Tutti</button>', 'aria-pressed="true">All</button>'),
 ("[[-500,'500 a.C.'],[1,'anno 1']", "[[-500,'500 BC'],[1,'AD 1']"),
 ('<p class="kicker">Vita ${vs+1} di 20</p>', '<p class="kicker">Life ${vs+1} of 20</p>'),
 ('${esc(v.y)}, ${v.b-v.a} anni circa', '${esc(v.y)}, about ${v.b-v.a} years'),
 ('<b>Perché conta.</b>', '<b>Why it matters.</b>'),
 ('Leggi tutte le venti vite →', 'Read all twenty lives →'),
 ("<span class=\"n\">Filo ${['primo','secondo','terzo','quarto','quinto'][i]}</span>", "<span class=\"n\">${['First','Second','Third','Fourth','Fifth'][i]} thread</span>"),
 ('<small>${d.toc.length} capitoli · circa ${d.min} minuti</small>', '<small>${d.toc.length} chapters · about ${d.min} minutes</small>'),
]

UI['vtime.html'] = [
 ('<p class="kicker">Viaggio nel tempo</p>', '<p class="kicker">Time travel</p>'),
 ("Il mondo, un'epoca alla volta", 'The world, one age at a time'),
 ('Scegli un periodo: la mappa mostra dove accadevano le cose e le cinque colonne mettono fianco a fianco storia, arte, idee, scienza e simboli.', 'Choose a period: the map shows where things were happening, and the five columns set history, art, ideas, science and symbols side by side.'),
 ('aria-label="Periodi"', 'aria-label="Periods"'),
 ('aria-label="Periodo precedente"', 'aria-label="Previous period"'),
 ('aria-label="Periodo successivo"', 'aria-label="Next period"'),
]

UI['vtime.js'] = [
 (LANES_IT, LANES_EN),
 ("toLocaleString('it-IT',{maximumFractionDigits:1})+' milioni di anni fa':a.toLocaleString('it-IT')+' anni fa'}return y<0?(-y)+' a.C.':y>=2026?'oggi':String(y)}", "toLocaleString('en-GB',{maximumFractionDigits:1})+' million years ago':a.toLocaleString('en-GB')+' years ago'}return y<0?(-y)+' BC':y>=2026?'today':String(y)}"),
 ("`${-t[0]} – ${-t[1]} a.C.`:t[0]<0?`${-t[0]} a.C. – ${t[1]} d.C.`", "`${-t[0]} – ${-t[1]} BC`:t[0]<0?`${-t[0]} BC – AD ${t[1]}`"),
 ('>Leggi il capitolo ${t[2]} →</a>', '>Read chapter ${t[2]} →</a>'),
 ('>I simboli: Summa, volume ${ROM[t[3]-1]} →</a><button id="vzoom">Apri sulla linea del tempo</button>', '>The symbols: Summa, volume ${ROM[t[3]-1]} →</a><button id="vzoom">Open on the timeline</button>'),
 ("Ancora nessuna data in questo periodo.", "No dates in this period yet."),
 CIRCA,
]

UI['summasec.html'] = [
 ('<p class="kicker">Il secondo libro</p>', '<p class="kicker">The second book</p>'),
 ('<h2 class="h2">Summa del simbolismo</h2>', '<h2 class="h2">Summa of symbolism</h2>'),
 (re.compile(r'<p class="intro">Come gli esseri umani.*?</p>', re.S), '<p class="intro">How human beings, from prehistory to today, have given visible form to what cannot be seen: gods, powers, fears, hopes. Nine volumes in order of time, one civilisation after another. The project grew out of a precise question, why in so many fountains water pours from a lion\'s mouth, which remains one of the book\'s case studies.</p>'),
 (re.compile(r'<p class="snote">.*?</p>', re.S), '<p class="snote">The drawn plates of the Summa can for now be found in the <a href="https://claude.ai/artifact/YKuyJ96AMpxdseXoBkw1BA" target="_blank" rel="noopener" hreflang="it">original document</a>. The method: for each symbol it distinguishes what is seen, what is read in the texts, what is deduced and what is supposed; hypotheses are stated as such.</p>'),
]

UI['reader.html'] = [
 ('aria-label="Immagine ingrandita"', 'aria-label="Enlarged image"'),
 ('aria-label="Chiudi">×', 'aria-label="Close">×'),
 ('aria-label="In questa pagina"', 'aria-label="On this page"'),
 ('aria-label="Pagina precedente e successiva"', 'aria-label="Previous and next page"'),
 (re.compile(r'<p class="rsrc" id="rsrc">.*?</p>', re.S), '<p class="rsrc" id="rsrc"></p>'),
]

UI['reader.js'] = [
 (re.compile(r"const SPAN=\{.*?\};"), "const SPAN={'cap-1':'From 3.2 million years ago to 3500 BC','cap-2':'From 3500 to 800 BC','cap-3':'From 800 BC to the 1st century AD','cap-4':'From the 1st to the 15th century','cap-5':'From 1400 to about 1650','cap-6':'From the mid-16th century to 1815','cap-7':'From 1815 to 1914','cap-8':'From 1914 to 1991','cap-9':'From 1945 to today'};"),
 ("[[/^Leggere da vicino|^Ascoltare da vicino/,'vicino'],[/^Miti da sfatare/,'miti'],[/^Da sapere/,'sapere'],[/^Per approfondire/,'appro']]", "[[/^Leggere da vicino|^Ascoltare da vicino|^A closer look|^A closer listen/,'vicino'],[/^Miti da sfatare|^Myths to debunk/,'miti'],[/^Da sapere|^Good to know/,'sapere'],[/^Per approfondire|^Further reading/,'appro']]"),
 ("Nessuna data della cronologia rimanda qui", "No date in the chronology points here"),
 CIRCA,
 ("${isS?'Tutti i volumi della Summa':isPerc?'Tutti i percorsi':'Tutti i capitoli'}", "${isS?'All volumes of the Summa':isPerc?'All paths':'All chapters'}"),
 ("${isCap?' · Parte prima':isPerc?' · Parte seconda':''}", "${isCap?' · Part one':isPerc?' · Part two':''}"),
 ("<span>Circa ${d.min} minuti di lettura</span><span>${d.toc.length} sezioni</span>", "<span>About ${d.min} minutes of reading</span><span>${d.toc.length} sections</span>${d.it?'<span>In Italian for now</span>':''}"),
 ('<span class="cap2">Le date della cronologia in questa pagina</span>', '<span class="cap2">Dates from the chronology on this page</span>'),
 ("'<p>In questa pagina</p>'", "'<p>On this page</p>'"),
 ("<small>← Precedente</small>", "<small>← Previous</small>"),
 ("<small>Successivo →</small>", "<small>Next →</small>"),
 (re.compile(r"document\.getElementById\('rsrc'\)\.innerHTML=isS\?.*?;\n"), "document.getElementById('rsrc').innerHTML=isS?'Translated from the Italian document <a href=\"https://claude.ai/artifact/YKuyJ96AMpxdseXoBkw1BA\" target=\"_blank\" rel=\"noopener\" hreflang=\"it\">Summa del simbolismo</a>; numbered notes refer to the sources at the end of each volume, and the drawn plates are in the document.':(d.it?'This page has not been translated yet: the text is the Italian original from the compendium <a href=\"" + COMP + "\" target=\"_blank\" rel=\"noopener\" hreflang=\"it\">Da ciò che eravamo a ciò che siamo</a>.':'Translated from the Italian compendium <a href=\"" + COMP + "\" target=\"_blank\" rel=\"noopener\" hreflang=\"it\">Da ciò che eravamo a ciò che siamo</a>, where the interactive charts and further-reading entries can be found. Images under free licences, credits in the captions.');\n"),
 ("document.title=d.t+' · Da ciò che eravamo a ciò che siamo';", "document.title=d.t+' · " + TITLE + "';"),
]

UI['fb.html'] = [
 ('<button class="fbb" id="fbb">Segnala o correggi</button>', '<button class="fbb" id="fbb">Report or correct</button>'),
 ('<h3 id="fbt">Aiuta a migliorare il sito</h3>', '<h3 id="fbt">Help improve the site</h3>'),
 ('<p class="sub">Hai trovato un errore, manca qualcosa, conosci una fonte migliore? Ogni segnalazione viene letta e, se corretta, entra nel prossimo aggiornamento.</p>', '<p class="sub">Found a mistake, something missing, a better source? Every report is read and, if correct, goes into the next update.</p>'),
 ('<label for="fbk">Tipo di segnalazione</label>', '<label for="fbk">Type of report</label>'),
 ('<option>Errore da correggere</option><option>Manca qualcosa</option><option>Fonte o bibliografia</option><option>Immagine</option><option>Suggerimento sul sito</option>', '<option>Mistake to correct</option><option>Something missing</option><option>Source or bibliography</option><option>Image</option><option>Translation</option><option>Suggestion about the site</option>'),
 ('<label for="fbx">Che cosa hai notato</label>', '<label for="fbx">What did you notice?</label>'),
 ('placeholder="Per esempio: la data della battaglia di Lepanto è il 7 ottobre 1571, non 1572."', 'placeholder="For example: the Battle of Lepanto was on 7 October 1571, not 1572."'),
 ('<label for="fbs">Fonte (facoltativa)</label>', '<label for="fbs">Source (optional)</label>'),
 ('<label for="fbn">Il tuo nome (facoltativo)</label>', '<label for="fbn">Your name (optional)</label>'),
 ('id="fbc">Chiudi</button><button type="submit" class="ok" id="fbsend">Invia</button>', 'id="fbc">Close</button><button type="submit" class="ok" id="fbsend">Send</button>'),
]

UI['fb.js'] = [
 ("!/Tocca un punto/.test(sel.textContent)?'Linea del tempo: '+sel.textContent:(vt?'Viaggio nel tempo: '+vt.textContent:'Pagina principale')", "!/Tap a point/.test(sel.textContent)?'Timeline (EN): '+sel.textContent:(vt?'Time travel (EN): '+vt.textContent:'Home page (EN)')"),
 ("$('fbctx').textContent='Riguarda: '+where();m.hidden=false;$('fbx').focus()};\nconst fromH", "$('fbctx').textContent='About: '+where();m.hidden=false;$('fbx').focus()};\nconst fromH"),
 ("vsel='Voce: '+EV[i][3]+' ('+EV[i][2]+')'", "vsel='Entry (EN): '+EV[i][3]+' ('+EV[i][2]+')'"),
 ("$('fbb').onclick=()=>{vsel='';msg.textContent='';$('fbctx').textContent='Riguarda: '+where()", "$('fbb').onclick=()=>{vsel='';msg.textContent='';$('fbctx').textContent='About: '+where()"),
 ("msg.textContent='Invio in corso…';", "msg.textContent='Sending…';"),
 ("msg.textContent='Grazie! La segnalazione è arrivata.';", "msg.textContent='Thank you! Your report has arrived.';"),
 ("`Segnalazione per l'Atlante del tempo\\nRiguarda: ${it.dove}\\nTipo: ${it.tipo}\\n${it.testo}${it.fonte?'\\nFonte: '+it.fonte:''}${it.nome?'\\nDa: '+it.nome:''}`", "`Report for Atlante del tempo (English edition)\\nAbout: ${it.dove}\\nType: ${it.tipo}\\n${it.testo}${it.fonte?'\\nSource: '+it.fonte:''}${it.nome?'\\nFrom: '+it.nome:''}`"),
 ("p.textContent='L\\'invio diretto è riservato ai collaboratori del sito. Copia il testo qui sotto e conservalo: presto potrai inviarlo da questo stesso modulo.';", "p.textContent='Direct sending is reserved for the site\\'s collaborators. Copy the text below and keep it: soon you will be able to send it from this same form.';"),
 ("b.textContent='Copia il testo';", "b.textContent='Copy the text';"),
 ("b.textContent='Copiato'", "b.textContent='Copied'"),
]

UI['cerca.html'] = [
 ('aria-label="Cerca nell\'Atlante">', 'aria-label="Search the Atlas">'),
 ('placeholder="Cerca in voci, racconto, percorsi e Summa…" aria-label="Cerca nell\'Atlante"', 'placeholder="Search entries, the story, paths and the Summa…" aria-label="Search the Atlas"'),
 ('id="csx">Chiudi</button>', 'id="csx">Close</button>'),
]

UI['cerca.js'] = [
 (LNOBJ_IT, LNOBJ_EN),
 ("'<p class=\"tip\">Scrivi una o più parole: per esempio <i>peste</i>, <i>Giotto</i>, <i>leone</i>, <i>1789</i>. Si cercano tutte le parole, anche senza accenti.</p>'", "'<p class=\"tip\">Type one or more words: for example <i>plague</i>, <i>Giotto</i>, <i>lion</i>, <i>1789</i>. All the words are searched for, accents optional.</p>'"),
 (">Mostra altri ${Math.min(items.length-n,40)}</button>", ">Show ${Math.min(items.length-n,40)} more</button>"),
 ("group('v','Voci della linea del tempo',V,vf)+group('r','Il racconto',Rc,sf)+group('p','Percorsi',Ps,sf)+group('s','Summa dei simboli',Sm,sf)", "group('v','Timeline entries',V,vf)+group('r','The story',Rc,sf)+group('p','Paths',Ps,sf)+group('s','Summa of symbols',Sm,sf)"),
 ("`<p class=\"tip\">Nessun risultato per «${esc(raw)}». Prova con meno parole o con un sinonimo.</p>`", "`<p class=\"tip\">No results for “${esc(raw)}”. Try fewer words or a synonym.</p>`"),
 ("'<p class=\"tip\">Sto caricando i testi delle voci…</p>'", "'<p class=\"tip\">Loading the entry texts…</p>'"),
]

# luoghi delle date (campo "etichetta area")
AREA = {'Europa':'Europe','Italia':'Italy','Mondo':'World','Cina':'China','Africa':'Africa','India':'India','Grecia':'Greece','Stati Uniti':'United States','Francia':'France','Roma':'Rome','Americhe':'Americas','Germania':'Germany','Medio Oriente':'Middle East','Mesopotamia':'Mesopotamia','Giappone':'Japan','Persia':'Persia','Russia':'Russia','Inghilterra':'England','Mediterraneo':'Mediterranean','Sud-est asiatico':'Southeast Asia','Oceania':'Oceania','Anatolia':'Anatolia','Egitto':'Egypt','Perù':'Peru','Bisanzio':'Byzantium','Asia':'Asia','Corea':'Korea','Spagna':'Spain','Irlanda':'Ireland','Messico':'Mexico','Etiopia':'Ethiopia','Iran':'Iran','Asia Minore':'Asia Minor','Palestina':'Palestine','Arabia':'Arabia','Turchia':'Turkey','URSS':'USSR','Mondo arabo-persiano':'Arab-Persian world','Colombia':'Colombia','Indonesia':'Indonesia','Babilonia':'Babylon','Alessandria':'Alexandria','Gerusalemme':'Jerusalem','Austria':'Austria','Svizzera':'Switzerland','Nigeria':'Nigeria','Zimbabwe':'Zimbabwe','Africa occidentale':'West Africa','Nord America':'North America','Mali':'Mali','Mesoamerica':'Mesoamerica','Iraq':'Iraq','America latina':'Latin America','Sudafrica':'South Africa','Asia centrale':'Central Asia','Australia':'Australia','Brasile':'Brazil','Vietnam':'Vietnam','Unione Sovietica':'Soviet Union','Eurasia':'Eurasia','Israele':'Israel','Ucraina':'Ukraine','mondo':'world','Bolivia':'Bolivia','Sumatra':'Sumatra','Africa orientale':'East Africa','Asia e Africa':'Asia and Africa','Corea':'Korea','Africa australe':'Southern Africa','Isola di Pasqua':'Easter Island','Thailandia':'Thailand','Nord Africa':'North Africa','Asia centrale':'Central Asia','Africa centrale':'Central Africa','Ghana':'Ghana','Egitto':'Egypt','Messico':'Mexico','Sudan':'Sudan','Vietnam':'Vietnam','Birmania':'Burma','Artico':'Arctic','Pacifico':'Pacific','Tibet':'Tibet'}

def area(a):
    parts = re.split(r'(, | e | / )', a)
    out = []
    for p in parts:
        if p in (', ', ' / '): out.append(p)
        elif p == ' e ': out.append(' and ')
        else:
            assert p in AREA, 'area senza traduzione: %r' % p
            out.append(AREA[p])
    return ''.join(out)

def voci_en():
    EN = {}
    for p in sorted(glob.glob('voci_en/*.txt')):
        for blk in re.split(r'^### ', open(p).read(), flags=re.M)[1:]:
            lines = blk.strip().split('\n'); k = lines[0].strip(); T = D = ''
            for r in lines[1:4]:
                if r.startswith('T: '): T = r[3:].strip()
                if r.startswith('D: '): D = r[3:].strip()
            EN[k] = (T, D)
    return EN

def events(allev):
    EN = voci_en(); out = []
    for e in allev:
        e = list(e)
        if e[8] in EN:
            e[3], e[2] = EN[e[8]]
        e[6] = area(e[6])
        out.append(e)
    return out

SUMMA_EN = [('The origins of the symbol', 'From Blombos Cave to Newgrange, about 100,000 – 3000 BC'), ('The name of things', 'Mesopotamia and Egypt, about 3300 – 500 BC'), ('The wheel and the dragon', 'India, Persia and China, about 1500 BC – AD 500'), ('The broken sign', 'Greece and Rome, about 1250 BC – AD 400'), ('The book of the world', 'Christianity and the Middle Ages, about AD 200 – 1400'), ('The secret book', 'Renaissance and esotericism, about 1460 – 1820'), ('The symbol in the crowd', 'The contemporary age, from 1820 to today'), ('The name and the form', 'Judaism and Islam, from the origins to today'), ('The distant worlds', 'Africa, the Americas and Oceania')]
ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX']
NOTE = '<div style="border-left:3px solid var(--dawn);padding:8px 14px;background:rgba(255,199,122,.08);font-family:Inter,sans-serif;font-size:15px">This page has not been translated into English yet. Below is the Italian original.</div>'

def read(rdj, site):
    # pagine tradotte: en/pagine/<chiave>.html, prima riga <!-- t: titolo | lab: etichetta -->
    tr = {}
    for p in glob.glob('en/pagine/*.html'):
        k = p.split('/')[-1][:-5]; src = open(p).read()
        m = re.match(r'<!-- t: (.*?) \| lab: (.*?) -->\n', src); assert m, 'manca la riga del titolo in ' + p
        html = src[m.end():].strip()
        toc = [[i, re.sub('<[^>]+>', '', h)] for i, h in re.findall(r'<h3 id="([^"]+)">(.*?)</h3>', html)]
        assert [t[0] for t in toc] == [t[0] for t in rdj[k]['toc']], 'sezioni diverse dall\'originale in ' + p
        tr[k] = {'t': m.group(1), 'lab': m.group(2), 'html': html, 'toc': toc}
    out = {}
    for k, d in rdj.items():
        d = dict(d)
        if k in tr:
            d.update(tr[k]); d['it'] = 0
            ms = re.match(r'summa-(\d+)$', k)
            if ms: d['span'] = SUMMA_EN[int(ms.group(1)) - 1][1]
        else:
            d['it'] = 1
            m = re.match(r'(cap|perc|summa)-(\d+)$', k)
            if k == 'prologo': d['lab'], d['t'] = 'Introduction', 'Prologue'
            elif k == 'epilogo': d['lab'], d['t'] = 'Epilogue', 'The threads of the story'
            elif m and m.group(1) == 'cap': d['lab'], d['t'] = 'Chapter ' + m.group(2), site['caps'][int(m.group(2)) - 1]['t']
            elif m and m.group(1) == 'perc':
                n = int(m.group(2)); d['lab'] = 'Path %d' % n
                d['t'] = site['percs'][n - 1]['t'] if n <= len(site['percs']) else 'Twenty lives'
            elif m and m.group(1) == 'summa':
                n = int(m.group(2)); d['lab'] = 'Summa · Volume ' + ROM[n - 1]; d['t'], d['span'] = SUMMA_EN[n - 1]
            d['html'] = NOTE + d['html']
        d['html'] = d['html'].replace('src="img/', 'src="../img/')
        out[k] = d
    return out
