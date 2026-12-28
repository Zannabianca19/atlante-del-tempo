// Dati della mappa. Coordinate dei luoghi: Wikipedia (it). Laghi, mura e strade principali: tracciati approssimati.
// ERE: anno, testo.  LUOGHI: id, nome, lon, lat, anno di comparsa, data, testo, altezza etichetta, raggio libero dalle case, distanza di vista, foto
const ERE=[
[1115,"Muore Matilde di Canossa e Mantova diventa libero comune. L'abitato è raccolto intorno all'attuale piazza Sordello, tra le paludi."],
[1190,"Alberto Pitentino regola il Mincio: quattro laghi circondano la città, che diventa quasi un'isola."],
[1328,"I Gonzaga rovesciano i Bonacolsi. La città ha raggiunto il Rio, il canale che la attraversa."],
[1474,"Mantegna termina la Camera degli Sposi. Le mura chiudono anche i quartieri a sud del Rio."],
[1535,"Giulio Romano completa Palazzo Te, su un'isola nel lago Paiolo."],
[1630,"Le truppe imperiali saccheggiano la città, già colpita dalla peste."],
[1770,"Mozart suona al Teatro Bibiena. Sant'Andrea ha ormai la sua cupola."],
[1866,"Mantova si unisce all'Italia. Il lago Paiolo è stato prosciugato; restano le mura della fortezza."],
[2026,"Senza più mura né lago Paiolo, la città si allarga. Il centro è patrimonio UNESCO dal 2008."]];
const LUOGHI=[
["ducale","Palazzo Ducale",10.7985,45.1597,1300,"XIII-XVIII secolo","La reggia dei Gonzaga: una città nella città, fatta di edifici, cortili e giardini uniti nel tempo. Le parti più antiche risalgono ai Bonacolsi.",62,100,330],
["castello","Castello di San Giorgio",10.79994,45.16091,1406,"Compiuto nel 1406","Fortezza sul lago, poi residenza. In una torre Andrea Mantegna dipinse la Camera degli Sposi, tra il 1465 e il 1474: nella foto, il finto cielo del soffitto.",66,54,230,"oculo"],
["duomo","Duomo",10.79742,45.16071,1100,"Dall'XI secolo","La cattedrale di San Pietro. L'interno fu rifatto su progetto di Giulio Romano nel Cinquecento; la facciata chiara è del 1756.",66,46,230],
["bonacolsi","Palazzo Bonacolsi",10.79625,45.16010,1290,"Fine del XIII secolo","La residenza della famiglia che governò prima dei Gonzaga. Il quadro di Domenico Morone mostra la battaglia del 1328 nella piazza qui davanti.",42,30,200,"bonacolsi"],
["gabbia","Torre della Gabbia",10.79582,45.15962,1281,"1281","Torre dei Bonacolsi. La gabbia di ferro appesa in alto, aggiunta nel Cinquecento, serviva a esporre i condannati.",96,15,220],
["podesta","Palazzo del Podestà",10.79535,45.15880,1227,"1227","Sede del potere comunale. Sulla facciata verso piazza Broletto siede Virgilio in cattedra, scultura medievale simbolo della città.",52,24,180,"virgilio"],
["andrea","Basilica di Sant'Andrea",10.79420,45.15905,1472,"Progetto del 1472","Leon Battista Alberti unì nella facciata il tempio antico e l'arco di trionfo. La cupola, di Filippo Juvarra, fu terminata nel 1765. Qui è sepolto Mantegna.",112,52,290],
["ragione","Palazzo della Ragione",10.79480,45.15850,1250,"1250 circa","Qui si amministrava la giustizia e sotto i portici si teneva il mercato, come oggi in piazza delle Erbe.",40,20,170,"erbe"],
["orologio","Torre dell'Orologio",10.79483,45.15822,1473,"1473 circa","Accanto al Palazzo della Ragione, porta un orologio astronomico quattrocentesco.",62,10,150,"erbe"],
["rotonda","Rotonda di San Lorenzo",10.79462,45.15800,1083,"Fine dell'XI secolo","La chiesa più antica della città, a pianta circolare. La tradizione la lega a Matilde di Canossa.",36,17,140],
["barbara","Basilica di Santa Barbara",10.79935,45.16014,1565,"1562-1572","La chiesa di corte dei Gonzaga, dentro Palazzo Ducale. Conserva l'organo di Graziadio Antegnati, del 1565.",64,26,200],
["rigoletto","Casa di Rigoletto",10.79806,45.16118,1500,"Una leggenda","Rigoletto non è mai esistito: il buffone è un personaggio di Verdi. La tradizione ha scelto per lui questa casetta vicino al Duomo.",24,11,120],
["bibiena","Teatro Bibiena",10.79811,45.15784,1769,"3 dicembre 1769","Teatro nato per riunioni scientifiche. Mozart vi suonò il 16 gennaio 1770, a tredici anni.",42,30,180,"bibiena"],
["virgiliana","Piazza Virgiliana",10.79505,45.16275,1801,"Dall'età napoleonica","Grande piazza alberata aperta sul lago di Mezzo. Il monumento a Virgilio è del Novecento.",40,72,280],
["arco","Palazzo d'Arco",10.78880,45.16128,1784,"1782-1792","Palazzo neoclassico, oggi museo. Secondo la guida del Comune qui si svolse il processo ad Andreas Hofer, nel 1810.",38,30,190],
["francesco","San Francesco",10.78787,45.15977,1304,"1304","Chiesa gotica scelta dai Gonzaga per le loro sepolture fino a fine Quattrocento. Le bombe del 1944 e 1945 la distrussero quasi del tutto: si salvarono la facciata, il campanile e la Cappella Gonzaga.",52,30,200],
["sociale","Teatro Sociale",10.79042,45.15785,1822,"1822","Teatro d'opera neoclassico, con un grande portico di colonne sulla facciata.",42,32,190],
["pescherie","Pescherie",10.79287,45.15616,1536,"1536","Portici sul Rio disegnati da Giulio Romano per il mercato del pesce.",26,20,150],
["norsa","Sinagoga Norsa Torrazzo",10.79512,45.15475,1904,"Ricomposta a inizio Novecento","Il ghetto aveva sei sinagoghe: questa è l'unica rimasta. Nata nel Cinquecento e rifatta nel 1751, fu smontata e ricostruita fedelmente qui quando il quartiere venne demolito.",30,14,140],
["giulio","Casa di Giulio Romano",10.78781,45.15384,1544,"Intorno al 1540","La casa che l'architetto di Palazzo Te si costruì in città.",32,18,150],
["mantegna","Casa del Mantegna",10.78791,45.15135,1476,"Dal 1476","La casa del pittore: un cubo di mattoni con un cortile perfettamente rotondo.",32,24,150],
["sebastiano","San Sebastiano",10.78840,45.15075,1460,"Dal 1460","Chiesa a croce greca di Leon Battista Alberti. Oggi custodisce i resti dei Martiri di Belfiore.",38,24,160],
["te","Palazzo Te",10.78640,45.14755,1535,"1525-1535","La villa dei piaceri di Federico II, opera di Giulio Romano. Nella Sala dei Giganti le pareti dipinte sembrano crollare su chi entra.",38,120,300],
["gradaro","Santa Maria del Gradaro",10.80000,45.14863,1256,"1256","Sorge dove, secondo la tradizione, Longino portò il Preziosissimo Sangue di Cristo e fu martirizzato.",48,28,190],
["belfiore","Belfiore",10.7772,45.1553,1872,"1851-1855","Nella valletta fuori dalle mura gli austriaci misero a morte i patrioti ricordati come Martiri di Belfiore, tra cui don Enrico Tazzoli.",34,40,190],
["mulini","Ponte dei Mulini",10.7884,45.1660,1190,"Fine del XII secolo","La diga-ponte di Pitentino, che tiene il lago Superiore più alto degli altri. Il ponte coperto ospitava dodici mulini, ognuno dedicato a un apostolo. Fu distrutto dai bombardamenti dell'estate 1944.",22,0,330],
["sgiorgio","Ponte di San Giorgio",10.8037,45.1614,1190,"Dal Medioevo","Separa il lago di Mezzo dall'Inferiore. Da qui si vede il profilo più celebre della città.",22,0,360,"profilo"]];
const ACQUE=[["Lago Superiore",10.779,45.1655,1190],["Lago di Mezzo",10.798,45.1678,1190],["Lago Inferiore",10.8095,45.1545,1190],["Lago Paiolo",10.798,45.1448,1190,1800]];
// torri e chiese minori, senza scheda: lon, lat, anno
const TORRI=[[10.7975,45.15889,1200,42],[10.79673,45.15819,1200,30],[10.79389,45.15806,1250,34],[10.7996,45.15781,1250,30],[10.79338,45.1577,1200,28]];
const CHIESE=[[10.78678,45.15409,.4],[10.79099,45.15315,1.2],[10.79394,45.15632,0],[10.79633,45.1556,.3],[10.79442,45.15333,1.5],[10.79687,45.1522,.8],[10.79287,45.16455,0],[10.78929,45.16374,.5],[10.78303,45.15721,1.4],[10.7887,45.15585,.2],[10.7917,45.14978,1.2],[10.78631,45.15767,.1],[10.79706,45.14972,.7],[10.79607,45.14913,0],[10.79143,45.16025,.3],[10.78953,45.15302,1]];
const LAGHI={
sup:[[10.745,45.166],[10.757,45.1715],[10.772,45.172],[10.781,45.1712],[10.7864,45.1682],[10.7899,45.1642],[10.786,45.1629],[10.7826,45.1613],[10.7785,45.1599],[10.768,45.1595],[10.758,45.1605]],
mez:[[10.7903,45.1644],[10.7869,45.1685],[10.79,45.1712],[10.797,45.1715],[10.803,45.169],[10.8065,45.165],[10.8071,45.1617],[10.801,45.1616],[10.7986,45.1623],[10.7963,45.1643],[10.7936,45.1653]],
inf:[[10.8014,45.1609],[10.8072,45.1613],[10.811,45.1585],[10.8165,45.153],[10.8185,45.149],[10.8125,45.1475],[10.808,45.1489],[10.8052,45.152],[10.8035,45.1543],[10.8026,45.157],[10.8019,45.1592]],
pai:[[10.7785,45.1595],[10.771,45.153],[10.774,45.146],[10.783,45.1425],[10.795,45.142],[10.808,45.1435],[10.8125,45.1478],[10.808,45.1492],[10.8,45.1475],[10.793,45.1485],[10.7872,45.1492],[10.781,45.153],[10.7798,45.157],[10.7812,45.1604]]};
const CITTA=[[10.7902,45.1639],[10.7935,45.1648],[10.7959,45.1637],[10.7982,45.1618],[10.8004,45.1614],[10.8009,45.16],[10.8018,45.1569],[10.8027,45.1541],[10.8044,45.1517],[10.807,45.1491],[10.8,45.1481],[10.793,45.1491],[10.7873,45.15],[10.7818,45.1533],[10.7807,45.157],[10.782,45.1602],[10.7862,45.1623]];
const ISOLA_TE=[[10.783,45.1483],[10.787,45.1486],[10.7905,45.1479],[10.79,45.146],[10.786,45.1453],[10.7822,45.1464]];
const ANTICA=[[10.7955,45.1632],[10.7985,45.1616],[10.8008,45.1605],[10.8003,45.1583],[10.7975,45.1574],[10.794,45.1577],[10.7938,45.16]];
const RIO=[[10.7812,45.1589],[10.7865,45.1579],[10.79,45.1569],[10.79287,45.1562],[10.7965,45.1553],[10.803,45.1543]];
const STRADE=[[[10.7807,45.1571],[10.7862,45.1569],[10.7905,45.1573],[10.7933,45.158],[10.7949,45.1587],[10.7957,45.1592],[10.7967,45.16],[10.7978,45.1608]],[[10.7925,45.1575],[10.7912,45.1549],[10.7893,45.152],[10.7876,45.1499],[10.7868,45.1483]],[[10.7949,45.1587],[10.7953,45.1565],[10.7965,45.1548],[10.8005,45.1522],[10.806,45.1495]],[[10.7905,45.1573],[10.7894,45.1605],[10.7902,45.164]]];
const PIAZZE=[[[10.7956,45.1595],[10.7963,45.1592],[10.7978,45.1602],[10.797,45.1606]],[[10.7943,45.1587],[10.7950,45.1588],[10.7951,45.1577],[10.7945,45.1577]],[[10.7936,45.1626],[10.7953,45.1638],[10.7966,45.1629],[10.7948,45.1617]],[[10.7899,45.1577],[10.7911,45.1577],[10.7911,45.157],[10.7899,45.157]],[[10.7948,45.1593],[10.7954,45.1591],[10.79515,45.1586],[10.79455,45.15875]]];
const FOTO={
profilo:["foto/profilo.jpg","Foto Massimo Telò, CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Mantova_-_Profilo_di_Mantova.jpg"],
oculo:["foto/oculo.jpg","Andrea Mantegna, 1465-1474. Pubblico dominio","https://commons.wikimedia.org/wiki/File:Andrea_Mantegna_-_Ceiling_Oculus_-_WGA14023.jpg"],
bonacolsi:["foto/bonacolsi.jpg","Domenico Morone, 1494. Pubblico dominio","https://commons.wikimedia.org/wiki/File:Domenico_morone,_la_cacciata_dei_bonacolsi_da_mantova,_1494.jpg"],
virgilio:["foto/virgilio.jpg","Foto Massimo Telò, CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Mantova-Virgilio_in_cattedra.jpg"],
erbe:["foto/erbe.jpg","Foto Giovanni Bufalo. Pubblico dominio","https://commons.wikimedia.org/wiki/File:MANTOVApiazzaerbe.jpg"],
bibiena:["foto/bibiena.jpg","Foto Massimo Telò, CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Mantova-Teatro_Bibiena.jpg"]};
