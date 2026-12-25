# Karteikarten — Flashcards Deutsch ⇄ Română

Aplicație de exersat vocabular german-român, sub formă de PWA (Progressive Web App) instalabilă pe telefon.

## Actualizări recente

**v152 — progresul vechi, legat de cuvintele de azi**

- La curățările de vocabular din august și septembrie au dispărut dubluri și variante de scriere („Photographie”, „gerne”, al doilea „Tag”). Progresul lor rămăsese fără cuvânt. La prima deschidere, 176 de ID-uri vechi trec acum pe cuvântul rămas, fără să se piardă nimic din ce era deja acolo.
- 13 ID-uri rămân nelegate, fiindcă acele cuvinte au fost scoase de tot (de exemplu „14. Jahrhundert vor Christus”). Nu afectează nimic.

**v151 — iconiță nouă, cititor Excel actualizat, teste automate**

- **Iconița:** trei fișe în culorile der/die/das, cu ß în față. La fel și imaginea care apare când trimiți linkul (`og-image.png`). Pe iPhone, colțurile iconiței nu mai pot apărea negre.
- **Securitate:** biblioteca Excel a trecut de la SheetJS 0.18.5 la 0.20.3, luată de pe site-ul oficial. Versiunile vechi aveau vulnerabilități cunoscute la citirea unui fișier făcut cu rea intenție.
- **Teste automate:** la fiecare modificare, GitHub rulează toate testele (`.github/workflows/teste.yml`). Local: `ghid-aplicatii-sora/teste/ruleaza.sh`.
- Pe telefoanele unde aplicația e deja instalată, iconița veche poate rămâne o vreme pe ecranul principal.

**v150 — tema Germania: peisajul zilei și „Știai că…”**

- Pe ecranul Azi apare un peisaj desenat, altul în fiecare zi: Poarta Brandenburg, Domul din Köln, Neuschwanstein, turnul de televiziune din Berlin, Speicherstadt din Hamburg, Holstentor, plaja cu Strandkörbe și case cu grinzi. În tema întunecată este noapte, cu ferestrele luminate.
- **„Știai că…”**: 23 de fapte despre Germania și limba germană. Fiecare are un cuvânt german de ascultat și, în afară de cel calculat din vocabularul aplicației, link spre sursă. „Alt fapt” schimbă și peisajul, „Toate” deschide lista.
- Folderul `ghid-aplicatii-sora/` conține ghidul și prompturile pentru aplicațiile franceză și greacă, plus testele automate (`ghid-aplicatii-sora/teste/ruleaza.sh`).
- Se poate opri din Setări → Peisaj și „Știai că…”.
- Desenele sunt SVG făcute pentru aplicație (`germania-data.js`), deci fără imagini descărcate și fără drepturi ale altcuiva. Merg offline.
- Faptele au fost confirmate prin căutare pe web în decembrie 2026, din rezultatele căutării; paginile sursă nu au fost deschise una câte una.
- Testat în Chromium la 320, 360, 390 și 1280 px, zoom 100% și 170%. Neverificat pe telefoane reale.

**v149 — expresii la îngrijire (în verificare)**

- **160 de expresii, pe 12 situații:** dimineața, igiena, toaleta, masa, mobilizarea, durerea, medicamentele, urgențele, liniștirea, predarea turei, familia, colegii. În fiecare situație: ce spui tu și ce auzi. Apeși pe o expresie și o asculți; ai și căutare.
- **Exersare:** runde de 10. Ce spui tu se întreabă din română în germană, ce auzi se întreabă din germană în română.
- Textele sunt în `phrases-data.js`. **Nu au fost încă verificate de un vorbitor nativ**, iar aplicația afișează acest lucru. După verificare: `PHRASES_VERIFIED = true`. Numerele expresiilor nu se schimbă, fiindcă de ele se leagă progresul.
- Expresiile nu intră în planul zilei, dar greșelile apar la „Greșeli de reluat”.

**v148 — planul zilei**

- **„Azi” îți spune ce ai de făcut:** cuvintele care trebuie repetate și cele noi. Fiecare cuvânt revine când ești aproape să-l uiți, tot mai rar pe măsură ce îl știi (algoritmul FSRS-6, parametrii impliciți, țintă de reținere 90%). Când planul e gata, aplicația o spune; poți face oricâte runde în plus.
- **Cuvinte noi pe zi:** 0, 5, 10 (implicit) sau 20, din „Ce exersezi”. Repetările sunt plafonate la 60 pe zi, ca o pauză lungă să nu lase un munte de restanțe.
- **Progresul vechi rămâne.** Pentru cuvintele exersate deja, planul pornește de la o estimare din istoricul lor. Datele noi (`fs`, `fd`, `f0`) stau în statistica fiecărui cuvânt, deci intră în backup.
- **Seria de zile crește la primul răspuns**, nu la simpla deschidere a aplicației. Seria existentă se păstrează.
- **Lista ta din CSV sau Excel rămâne după repornire** și intră în backup (cheie nouă `karteikarten_customList`). Se scoate din Setări → Backup și fișiere.
- „Ordinea cuvintelor”: „Inteligent” a devenit „Pe plan”; „La întâmplare” rămâne ca înainte.
- Testat: calculele coincid cu biblioteca ts-fsrs 5.4.2 pe 4.800 de răspunsuri generate; 120 de zile simulate (10 cuvinte noi pe zi, 90% corecte) cer în medie 33–58 de răspunsuri pe zi după prima săptămână. Neverificat pe telefoane reale.

**v147 — refresh: aspect nou, patru file, trei exerciții noi**

- **Aspect nou („Fișă modernă”)** pe toate ecranele, cu temă deschisă și întunecată: fișa e singurul element ridicat, fără contururi negre, steag, linii de caiet sau emoji pe post de iconițe. Font nou pentru interfață, Figtree; cuvintele rămân în Literata.
- **Patru file:** Azi, Cuvinte, Vorbește, Progres (coloană în stânga pe ecrane late). Exercițiul are ecranul lui. Setările și Ajutorul sunt mult mai scurte.
- **Un singur buton „Aa”** deschide panoul de mărire (85–170%). Înlocuiește grupul A−/A+ din fiecare antet, stabilit în v139–v145.
- **Greșelile revin în aceeași rundă**, după 3–5 întrebări, de cel mult două ori. Contează doar primul răspuns. La final: scorul rundei, cuvintele greșite cu sunet, „Repetă greșelile”.
- **Antrenor der/die/das:** 3.930 de substantive, cu regula scurtă când există una (terminație sau cuvânt compus). Istoric separat de cel al sensului.
- **Numere, ore și date după auz:** numere, tensiune, ore în vorbire („halb acht” = 7:30), date. Fără voce germană pe dispozitiv, arată textul.
- **Continuă runda** de unde ai rămas, cât timp aplicația e deschisă. Verbele, antonimele, perechile și greșelile sunt exerciții separate, nu mai schimbă nivelurile alese.
- **Progres:** răspunsurile din ultimele 7 zile (se numără de la această versiune), cuvinte bine știute, bare pe niveluri.
- **Date:** cheile și ID-urile existente nu se schimbă. Două chei noi, `karteikarten_artStats` și `karteikarten_days`, intră în backup; backup-urile vechi se importă ca înainte.
- **Tastatură:** 1–4 aleg răspunsul, Enter continuă, Esc închide. Butonul Înapoi închide exercițiul, apoi revine la Azi.
- Fonturile IBM Plex Mono și Special Elite au fost scoase.
- Testat în Chromium la 360–1366 px, ambele teme, mărire 170%, cu voce și microfon simulate. Neverificat pe telefoane reale.

**v146 — audit complet: progres în siguranță, offline, securitate, erori AI pe înțeles**

Audit din decembrie 2026, pe tot proiectul, cu șase roluri independente (UX/UI, dezvoltare, arhitectură, securitate, produs, plan de proiect). Aici sunt reparațiile fără efect asupra aspectului; refresh-ul vizual și funcțiile noi urmează separat.

- **Niveluri blocate:** cu A2, B1, B2 sau Îngrijire selectate, cuvintele noi apar acum din prima rundă. Înainte, benzile de frecvență numărau și nivelurile neselectate și aceleași câteva zeci de cuvinte se repetau.
- **„Doar greșeli”** merge și cu 0–3 greșeli și include verbele și antonimele.
- **Progresul:** dacă memoria e plină, apare un avertisment. Datele corupte se păstrează separat, nu se suprascriu. Două file deschise nu-și mai șterg una alteia progresul. Seria de zile folosește data locală, nu UTC.
- **Backup:** la combinare se ia maximul, nu suma, deci același fișier importat de două ori nu mai umflă cifrele. Greșelile rezolvate nu reapar.
- **Import CSV:** separator `;`, `,` sau tab, codare Windows și UTF-16, progres separat pentru fiecare listă.
- **Offline** de pe orice adresă a aplicației, inclusiv scurtătura „Conversație”. La actualizare nu se mai amestecă fișiere vechi cu noi și nu se mai șterg cache-urile celorlalte aplicații de pe același domeniu.
- **Securitate:** textele din fișiere importate și din căutare nu mai pot rula cod (puteau citi cheia API). Exportul CSV nu mai poate conține formule.
- **AI:** erori în română, o reîncercare automată când serviciul e aglomerat, limită de 90 de secunde, o singură cerere la apăsare dublă, răspunsuri tăiate semnalate, poze micșorate înainte de trimitere.
- **Conversație și Exersează vorbitul:** textul auzit nu se mai pierde la blocarea ecranului sau la întrerupere; după o eroare de microfon îl repornești dintr-o atingere; telefonul tace după ce închizi panoul.
- **Navigare:** butonul Înapoi al telefonului și Esc închid panoul deschis, nu aplicația. O rundă întreagă merge de la tastatură. Variantele nu se mai mută după răspuns.
- **Vocabular:** 23 de verbe reflexive au primit „sich” (același ID, același progres), 2 dubluri eliminate cu progresul mutat, „Zulage” = spor salarial. Total: 7.058 de intrări.
- **Rămas deschis:** lista proprie dispare la repornire; seria crește la simpla deschidere; biblioteca Excel 0.18.5 are nevoie de actualizare (minimum 0.20.2); 179 de ID-uri vechi neasociate; licența listei Goethe de verificat.
- Testat în Chromium, cu microfon, rostire și AI simulate. Neverificat pe telefoane reale.

**v145 — 💬 Conversație: un singur buton mare care comută sensul (versiune de test)**
- **Microfonul pe română pornește singur** când intri în modul. Vorbești sau scrii; textul apare pe ecran pe măsură ce vorbești.
- **Butonul mare comută sensul:** pe partea română (roșu-violet) „🔊 Spune în germană” oprește microfonul RO, traduce, rostește în germană și, la final, pornește singur microfonul pe germană. Pe partea germană (albastru) „✓ A terminat” oprește microfonul DE, afișează traducerea și repornește imediat microfonul RO, fără să aștepte traducerea. Fără text românesc, butonul arată „👂 Ascultă germana” și trece direct pe ascultare (pentru când vorbește el primul).
- **Două butoane mici:** „✕ Șterge” (golește textul și repornește dictarea) și „Citire RO” (da/nu, reținut): cu citirea pornită, traducerea lui e rostită în română, iar microfonul RO pornește la sfârșitul rostirii. Apăsat în timpul unei rostiri, butonul mare o întrerupe și trece la pasul următor.
- **Editare:** o atingere în câmpul de text pune microfonul pe pauză; o atingere pe mesajul de stare îl repornește.
- Rămân sus, mici: „👋 Deschidere”, Sie/du și „↺ Nouă”. Butoanele „Repetați”, „Mai rar”, „O clipă” și „Doar tradu” au fost scoase (le poți spune pur și simplu).
- Testat în browser (recunoaștere și rostire simulate): toate tranzițiile, citirea în română, editarea, ieșirea din modul, tema întunecată; regresia a trecut. Revenire: v141–v144.

**v144 — 💬 Conversație: răspunzi dintr-o singură apăsare (versiune de test)**
- **„🎤 Răspund în română” direct din ascultarea germanului:** o singură apăsare oprește microfonul pe germană, pornește dictarea ta în română și, în paralel, afișează traducerea a ce a spus el. Înainte erau două apăsări („A terminat”, apoi „Răspund”).
- Dacă traducerea lui iese marcată nesigură cât dictezi tu, apare lângă „Gata” butonul „🔁 Roagă-l să repete”. Replica lui intră mereu în istoric înaintea răspunsului tău.
- „Doar tradu” rămâne ca opțiune discretă, când vrei doar să citești traducerea fără să răspunzi imediat.
- Testat în browser (recunoaștere și rostire simulate, traducere cu întârziere de rețea): ordinea replicilor, butoanele din fiecare stare, regresia. Revenire: v141–v143.

**v143 — 💬 Conversație: text mare și butoane cu roluri clare (versiune de test)**
- **Text mult mai mare în tot modulul**, lizibil și de la distanță: ultima replică apare cea mai mare (traducerea pe care o citești acum), cele anterioare puțin mai mici; textul german auzit în timp real, câmpul de scris și mesajele de stare au crescut și ele.
- **Butoanele au trei roluri vizibile:** pasul următor firesc e mare, plin, cu contur și inel auriu, cel mult unul pe ecran; alternativa are contur plin; renunțarea e discretă, fără chenar, ca să nu fie apăsată din greșeală.
- **Mai puține decizii:** după traducerea replicii lui, butonul principal e „🎤 Răspund în română”; dacă traducerea e marcată nesigură, principal devine „🔁 Roagă-l să repete”. Câmpul de scris stă pe un singur rând cât e gol, iar „Ajutor — AI” e ascuns în acest modul, ca să rămână loc pentru conversație.
- Testat în browser (recunoaștere și rostire simulate): ciclul complet, stările butoanelor, tema întunecată. Revenire: v141 sau v142.

**v142 — 💬 Conversație: traducător de buzunar română ⇄ germană (versiune de test)**
- **Modul nou în AI, primul din listă:** „💬 Conversație cu un vorbitor de germană”. Doar tu atingi telefonul, interlocutorul doar vorbește. Tu dictezi sau scrii în română, verifici și corectezi textul, apeși „Rostește în germană”, iar telefonul spune traducerea și pornește singur ascultarea în germană. Când interlocutorul a terminat, apeși „A terminat — tradu” și vezi traducerea pe ecran.
- **Microfonul nu se oprește la pauze:** ascultă până apeși tu butonul, în ambele direcții. Textul german auzit apare pe ecran în timp real.
- **Traduceri nesigure marcate** cu „⚠ posibil greșit înțeles” (recunoaștere vocală nesigură sau transcriere fără sens), iar butonul „🔁 Roagă-l să repete” devine principal.
- **Fraze fixe, rostite fără cost:** deschidere politicoasă („Entschuldigung, mein Deutsch ist noch nicht ganz sicher. Können Sie bitte langsam sprechen?”), „Repetați”, „Mai rar”, „O clipă”. Adresare „Sie” sau „du”, reținută. Fiecare replică poate fi rostită din nou (🔊 DE), iar traducerea replicilor lui, rostită opțional în română (🔊 RO).
- **Cost minim:** un singur apel Haiku pe replică, cu ultimele replici drept context.
- **Acces rapid:** la apăsare lungă pe iconița aplicației instalate apare scurtătura „Conversație”, care deschide direct modulul.
- **Offline, importul Excel:** biblioteca `lib/xlsx.full.min.js` se salvează acum la instalare, nu abia la prima folosire.
- Testat în browser cu recunoaștere vocală și rostire simulate: ciclul complet în ambele direcții, pauză în mijlocul frazei germane (textul se lipește corect), marcarea traducerilor nesigure, scurtătura, oprirea microfonului la ieșire; regresia exercițiului cu variante a trecut. Revenire: reinstalează fișierele din v141.

**v141 — vocabularul verificat integral: articole, traduceri, sensuri, dubluri**
- **Audit complet al celor 7.133 de intrări**, în două faze. Faza 1 (mecanică): articolele comparate cu datele Wiktionary, pozițiile comparate cu lista de frecvență, 61 de dubluri eliminate. Faza 2 (semantică): fiecare intrare verificată pentru traducere, sens principal și potrivirea articolului cu sensul. Rezultat: **7.060 de intrări**.
- **Cuvinte lipsă adăugate.** Lista de frecvență e scrisă cu litere mici, așa că substantivele care se scriu ca un verb sau un adjectiv fuseseră absorbite de acestea. Au intrat acum, la același nivel: der Weg, das Leben, das Essen, der Morgen, das Recht, der Arm, die Klasse, das Unternehmen și altele (29 în total), plus verbul „wissen" (a ști) și substantivul „die Ehre".
- **Al doilea sens frecvent, ca intrare separată** (circa 70): nach = spre / după, über = peste / despre, zu = la / prea, sie = ea / ei, ihr = al ei / voi, das Eis = înghețată / gheață, das Gericht = fel de mâncare / tribunal, die Steuer = impozit / das Steuer = volan, der Kater = motan / mahmureală etc.
- **Traduceri corectate** (circa 275): sensul cel mai comun (die Geschichte = poveste, die Uhr = ceas, das Geschäft = afacere), traduceri greșite (zurecht, die Klappe, aufstehen), articole care nu corespundeau traducerii (der Fremde, der Erwachsene, der Verwandte), note rămase în traducere („mare — big", „păr — atenție…") și sinonime care se suprapuneau (Maschine = mașinărie, nu „mașină").
- **Eliminate**: variante ortografice și regionale duble (gerne, alleine, selber, Frisör, Phantasie…), forme flexionate (eure, deine, blöde, verfiel), greșeli de scriere (siebenzig, Wandrung, glücklicheweise) și o intrare coruptă. Cuvinte ajunse la nivel prea mic din cauza frecvenței altui cuvânt (fällen, der Rum, rege) mutate în Suplimentar. Pluralele scrise în câmpul german au fost curățate.
- **Exercițiul cu variante:** dintre variantele greșite sunt excluse acum toate răspunsurile corecte pentru textul afișat. La „nach" nu mai apare „după" ca variantă greșită când răspunsul așteptat e „spre", iar la „înăuntru" nu mai apar împreună rein, herein și drin. Testat pe 400 de runde (6.000 de întrebări): zero variante greșite care să fie de fapt corecte.
- Progresul salvat rămâne atașat de aceleași ID-uri; intrările eliminate nu mai apar în exerciții.

**v140 — bara de sus pe telefon: un pas mai mică, titlul întreg pe orice ecran**
- **Navigarea pe telefon coboară un pas, de la 110% la 100%.** Pe telefoanele care oferă paginii mai puțin de 360 px lățime (ecrane mici sau setarea Android de afișaj mărit), butoanele 📖/⚡/🔄↔️ se rupeau pe un al treilea rând, iar titlul era tăiat („Karteikart…").
- **Butoanele de mod nu se mai pot rupe pe două rânduri**, iar sub 360 px spațiile dintre elemente se strâng puțin și titlul e ușor mai mic.
- **Titlul are acum rezervă de spațiu:** 21 px la 360 px lățime (față de 3 px în v139, prea la limită pentru un telefon real) și 7 px chiar și la 320 px, unde înainte era tăiat.
- Testat pe 7 lățimi, între 320 și 412 px: bara pe două rânduri, nimic rupt, tăiat sau ieșit din ecran. Metoda de verificare a titlului a fost și ea corectată: vechea verificare tolera 1 px de depășire și ratase tocmai cazul de la 320 px.

**v139 — navigarea nu mai crește cu zoom-ul; instalare, recomandare și previzualizarea linkului**
- **Zoom-ul (A−/A+) se aplică doar la ce e de citit:** flashcard-urile, modulele, Ajutorul, textele. Bara de sus, linia de sub ea și antetele tuturor panourilor (←, titlul, A−/A+, comutatoarele din „Cuvinte în pereche") au o mărime fixă: pe calculator cea de la 100%, pe telefon nivelul 1 de zoom (110%). Verificat pe toate cele 70 de elemente de navigare, la patru niveluri de zoom, pe calculator și pe două telefoane: zero diferențe; conținutul crește exact cu factorul de zoom. Pe calculator, la 100%, bara și antetele sunt identice pixel cu pixel cu v138. Titlul „Karteikarten" rămâne acum mereu vizibil (înainte dispărea peste 150%).
- **Bannerul de instalare, inteligent:** apare abia după prima rundă terminată sau după 10 răspunsuri, niciodată peste un panou deschis; ✕ îl amână 14 zile (înainte: pentru totdeauna; închiderile vechi devin, prin migrare, aceeași amânare). Pe Android și în Chrome/Edge pe calculator: „Instalează"; pe iPhone/iPad: cei doi pași din Safari, cu iconița de Partajare (iPadOS recunoscut deși se prezintă drept Mac); pe Firefox și alte browsere fără instalare directă, nu apare automat.
- **Browserele din aplicații** (Facebook, Instagram, Messenger, TikTok etc.): banner după 2,5 secunde, cu „Deschide în Chrome" pe Android și „Copiază linkul" pe iPhone.
- **Butoane permanente „📲 Instalează aplicația" și „📣 Recomandă aplicația"**, în Setări și în Ajutor. „Instalează" dispare când aplicația e instalată; „Recomandă" folosește partajarea telefonului sau copiază prezentarea și linkul.
- **Bannerul „Versiune nouă" are prioritate** față de cel de instalare.
- **Previzualizarea linkului:** etichete Open Graph și Twitter, plus `og-image.png` (1200×630), în fonturile și culorile aplicației, cu accent auriu. Fișierul trebuie încărcat în rădăcina repo-ului.
- Testat: 23 de scenarii de browser (Chrome Android, Facebook Android, Instagram iPhone, iPad, aplicație instalată, Firefox pe calculator, recomandare, prioritatea actualizării, migrare), plus regresia completă.

**v138 — bara de sus compactă pe telefon**
- **Pe telefon (sub 600 px lățime), bara de sus are exact două rânduri**, aliniate ca pe calculator: titlul și butoanele Module / AI / Setări sus; 📖/⚡/🔄↔️, zoom-ul și scorul (pe o singură linie) jos. Înainte, titlul și modurile ocupau singure primul rând, iar restul se împingea pe 2–3 rânduri dedesubt, deși rămânea spațiu liber.
- **Elementele barei și linia de sub ea nu mai cresc nelimitat cu zoom-ul.** Zoom-ul mărește în continuare tot conținutul de exersat, dar nu mai împinge bara pe 3–4 rânduri. Zona de sus avea între 142 și 203 px (până la 26% din ecran); acum are 124 px la orice zoom (circa 15%).
- **Pe calculator, nimic schimbat:** capturi identice pixel cu pixel cu versiunea anterioară, în 12 combinații (lățimi, zoom, teme).
- Testat pe trei mărimi de telefon și cinci niveluri de zoom (nimic tăiat sau ieșit din ecran), cu atingeri reale pe toate butoanele barei; regresia completă a trecut.

**v137 — ștampila lizibilă pe tema întunecată**
- **Ștampila „corect/greșit" pe tema întunecată** are acum fundal crem complet opac și opacitate completă. Înainte, fundalul semitransparent (90%) și opacitatea proprie a ștampilei (0,92) lăsau să treacă cardul închis, iar verdele „RICHTIG!" cobora la un contrast de 3,6:1. Acum: 4,6:1 la verde, 5,5:1 la roșu. Pe tema deschisă, ștampila rămâne neschimbată (capturi identice pixel cu pixel).
- Ultima corecție din lista găsită la portarea în aplicația franceză. Regula folosită acolo (doar fundalul opac) n-ar fi fost suficientă aici, din cauza opacității suplimentare a ștampilei germane (ar fi rămas 4,3:1).

**v136 — cuvântul centrat pe calculator; vocea, butoanele aurii și „Cuvinte în pereche" corectate**
- **Pe calculator, cuvântul de tradus e centrat** în spațiul liber de deasupra variantelor, și poate crește puțin. Înainte, la fonturi mici, stătea lipit sus-stânga, cu un gol mare la mijloc. Telefoanele și tabletele nu sunt atinse: capturile sunt identice pixel cu pixel.
- **Vocea aleasă nu mai e înlocuită la pornire.** Când vocile erau disponibile imediat (frecvent pe calculator), lista alegea prima voce de rețea și o salva peste alegerea ta, la fiecare pornire; cursoarele de viteză și volum arătau valorile implicite, deși rostirea le folosea pe cele salvate. Cauza: blocul care populează listele rula înaintea citirii preferințelor. Viteza salvată e limitată acum la intervalul cursorului (o valoare coruptă ajungea să fie folosită la rostire).
- **Butoanele aurii lizibile pe tema întunecată** (ex. „Traducere liberă", „Continuă — rundă nouă"): contrast 6,7:1, față de 2:1.
- **„Cuvinte în pereche" fără perechi ambigue:** o rundă nu mai poate conține două cuvinte cu aceeași traducere (ex. „sie"/„Sie"), unde o alegere corectă ca sens era numărată greșeală. Cuvintele ratate își păstrează prioritatea.
- Corecțiile de voce, butoane și perechi au fost găsite la portarea în aplicația franceză. Testat în browser real: 9 verificări pe corecții (versiunea anterioară le reproduce pe toate), inclusiv 300 de runde aleatoare fără nicio pereche ambiguă; regresia completă a trecut.

**v135 — trei corecții găsite la portarea în aplicația franceză**
- **Butoanele rapide 📖 / ⚡ / 🔄↔️ sincronizate cu nivelurile reale.** Înainte, la redeschiderea aplicației rămânea aprins 📖 chiar dacă se exersau verbe; 📖 revenea la valoarea implicită în loc de ultima selecție normală; iar orice click pe un nivel în Setări (inclusiv debifările intermediare) suprascria selecția memorată. Acum butonul aprins se deduce mereu din nivelurile exersate efectiv, ultima selecție normală se salvează și se păstrează peste reîncărcări, iar din Setări se memorează doar selecția finală, la închidere (prin ← sau prin fundal).
- **Click pe fundal = ieșire completă.** Înainte, dacă lista de cuvinte era deschisă din „Cuvinte noi în context", un click pe fundal putea lăsa panoul AI deschis, fără fundal. Acum toate panourile se închid curat, iar ascultarea din „Exersează vorbitul" se oprește și la închiderea prin fundal, ca la butonul Înapoi.
- **Ajutorul actualizat:** căutarea e descrisă în Module (butonul 🎤 din bară nu mai există din v115), iconița Module e grila de pătrate (nu 🧩), plus un paragraf nou despre bara de sus.
- Testat în browser real: 15 scenarii, toate trecute; aceleași scenarii pe v134 reproduc cele 8 probleme corectate. Regresia completă a trecut integral.

**v134 — corecturile din textul tău, vizibile și explicate**
- **Corectura reală, nu doar de diacritice** — regula de traducere cere acum corectarea tuturor greșelilor reale din textul scris de utilizator (gramatică, gen, caz, conjugare, acord, topică, cuvinte folosite greșit), mai ales în germană; dar păstrează neschimbate formulările și expresiile care sunt deja corecte (după testul în care „A fost odată ca niciodată" fusese reformulat inutil).
- **Evidențierea corecturilor** — în rezultatul traducerii, ce s-a schimbat față de textul tău apare marcat: fundal auriu pentru corecturile de fond, subliniere punctată pentru cele de formă (diacritice, majuscule, cratime, punctuație). Calculat local, fără cost. Dacă nu s-a corectat nimic: „✓ Textul tău era deja corect".
- **Butonul „💬 Explică corecturile"** — deschide o fereastră cu explicații scurte pentru fiecare corectură (ce era greșit și regula aplicabilă), inclusiv o semnalare sinceră dacă o corectură e discutabilă. Un apel mic la Haiku, doar la apăsare; redeschiderea ferestrei nu mai costă nimic.

**v133 — partea AI: prompturi mai sigure și mai ieftine, securitate**
- **Temperatura, pe tip de sarcină** — înainte nu era setată deloc. Verificările (revizuire, retraducere de control, comparare, marcare) rulează acum pe 0,2, pentru stabilitate și respectarea formatului; traducerea rămâne pe valoarea implicită, după ce testele din Workbench au arătat că temperatura mică inventa expresii idiomatice („ploua cu glas"). Generarea de exerciții și texte și conversația: 0,8. Plasă de siguranță: dacă un model refuză parametrul, cererea se repetă automat fără el.
- **Revizuirea întoarce doar corecturile** (perechi numerotate sau „OK"), nu tot textul rescris: mai puțini tokeni de ieșire, cea mai scumpă categorie, și niciun risc de „îmbunătățire" a perechilor corecte. Răspunsurile în formatul vechi sunt acceptate în continuare; cele haotice lasă textul neatins.
- **Trei reguli noi în revizuire**, pe categorii de greșeli găsite la testare: mai-mult-ca-perfectul („înțelesese", nu „înțeleguse"), colocațiile fixe verb + substantiv, și marcajul `[UNCERTAIN]` (escaladare la Sonnet) în loc de expresii idiomatice inventate.
- **Textul utilizatorului între etichete XML** (`<text_utilizator>`, `<tema>`), în locul ghilimelelor triple; etichetele scrise de utilizator în text sunt eliminate înainte de trimitere.
- **Corecții automate pe textul românesc**: „quando" → „când", ş/ţ cu sedilă → ș/ț cu virgulă. Liniile germane nu sunt atinse.
- **Politică de securitate a conținutului (CSP)**: aplicația poate comunica doar cu propriul site și cu API-ul Anthropic. Escapare adăugată pentru numele vocilor și pentru textul recunoscut din microfon.

**v132 — date protejate, fonturi găzduite local, fonturi centralizate**
- **Protecția datelor** — aplicația cere browserului să nu șteargă automat progresul (`navigator.storage.persist()`), doar după ce există cuvinte exersate. Starea apare în Setări, lângă backup. Memento discret de backup: doar cu cel puțin 20 de cuvinte exersate și fără backup în ultimele 30 de zile; la ✕ tace încă 30 de zile.
- **Fonturi găzduite local** — folderul nou `fonts/` (10 fișiere, 548 KB + licențele). Aceleași fonturi, aceleași axe și subseturi ca înainte, dar fără nicio dependență de Google Fonts. Salvate offline de la prima instalare; dacă lipsesc, actualizarea aplicației nu se blochează.
- **Fonturi centralizate** — cele 66 de declarații scrise manual folosesc acum 3 variabile (`--font-text`, `--font-ui`, `--font-display`); o schimbare viitoare de font se face într-un singur loc.
- **Biblioteca Excel, încărcată doar la nevoie** — folderul nou `lib/` (SheetJS 0.18.5, aceeași versiune ca înainte, plus licența). Nu se mai descarcă și nu se mai execută la fiecare pornire (înainte: script blocant de pe cdnjs, ~880 KB), ci doar la primul import de `.xlsx`/`.xls`; apoi rămâne salvată pentru offline. Importul CSV nu o folosește deloc. Măsurat în browser real: fără diferență pe un calculator rapid, pornire mai rapidă cu ~0,25 s pe un procesor de nivelul unui telefon obișnuit.
- **Corectat, găsit la testarea în browser real** — bannerul „O versiune nouă e gata" apărea greșit și la prima vizită a unui utilizator nou (eroare din v122). Acum apare doar la o actualizare reală.

**v131 — rol mai ferm, buton mutat, corectat după test real**
- **Prompt mult mai ferm** — testul real a arătat AI-ul ignorând complet rolul cerut, chiar spunând direct „sunt un model de limbaj". Rescris să-nceapă cu identitatea rolului („EȘTI acea persoană"), cu interdicție explicită de-a se autodescrie ca AI — doar dacă rolul e complet absurd, continuă general.
- **Aplicare automată, confirmată** — rolul se-aplică acum fără niciun pas suplimentar, dacă-l scrii-nainte să-ncepi conversația.
- **Butonul „↺ Nouă"** (redenumit, din „Conversație nouă") — mutat chiar lângă câmpul de rol, logic, de-acolo -ncepi.
- **O limitare onestă, de acceptat** — modelul local (Gemini Nano) rămâne mai puțin capabil decât Claude la ținerea unui rol consecvent; păstrăm intenționat varianta gratuită, locală, ca opțiune principală, accesibilă tuturor, fără cont/cheie API — chiar dacă nu-i perfectă la acest capitol.

**v130 — rol opțional pentru „Exersează vorbitul"**
- **Câmp nou**, chiar deasupra conversației — poți scrie ce rol să joace interlocutorul AI (română sau germană — „vânzător", „profesor", „preot", orice-ți vine-n minte). Dacă AI-ul poate intra natural-n rol, o face (vânzător -ncearcă să vândă, profesor verifică tema etc.); dacă nu se potrivește, continuă conversația generală, fără să forțeze — decizia rămâne la AI, nu la o logică de detectare fragilă.
- **Se-aplică la „↺ Conversație nouă"**, nu retroactiv mijlocul conversației — pentru modul local, sesiunea se reconstruiește complet (rolul se „coace"-n ea la creare); pentru Claude, promptul se reconstruiește la fiecare mesaj oricum.
- **Rolul rămâne salvat**-ntre sesiuni, ca sugestie pentru data viitoare — ușor de schimbat.

**v129 — eliminată umbra de lizibilitate, devenită inutilă**
- **Umbra "-ngroșătoare" de text, eliminată complet** — era-un plasture, adăugat cu multe versiuni-n urmă, pentru text greu de citit pe fundalul texturat. Literata la 600 (v128) rezolvă asta la sursă — umbra nu mai era necesară. Verificat, zero rămase-n tot fișierul.

**v128 — Literata la 600, plus o corecție importantă de bază**
- **Literata, grosime 600** peste tot — aleasă direct, prin comparație vizuală, -n locul variantelor sans-serif -ncercate (Inter, IBM Plex Sans, Source Sans 3) și-a altor serife (Lora, Merriweather, Bitter) — Literata a rămas cea mai bună, doar puțin mai groasă acum.
- **O inconsecvență reală, corectată** — la "Cuvintele mele exersate", traducerea română era-ncă-n monospace, deși cuvântul german de-alături era deja-n Literata; acum ambele-s consecvente.
- **Corecție de bază, importantă** — versiunile v124-v126 (experimentul cu vocea neurală offline, abandonat) rămăseseră din greșeală ca punct de plecare pentru lucrul de azi. Prins la verificarea finală, -nainte de livrare — pachetul de-acum pornește **corect**, de la v123 (ultima versiune stabilă, confirmată), fără nicio urmă din codul abandonat.

**v123 — Modulul nu mai forțează căutarea; volum reglabil pentru rostire**
- **Butonul 🧩 Module** — deschide panoul neutru, fără să pună automat cursorul-n câmpul de căutare — alegerea următorului pas rămâne complet a utilizatorului.
- **Volum de rostire, reglabil din Setări** (0-100%) — pentru cazurile în care butoanele fizice de volum ale telefonului nu ajung la sunetul din aplicație (o restricție reală de browser, nu ceva reparabil din cod — nicio pagină web nu poate intercepta butoanele fizice de volum). Persistă între sesiuni, cu-o valoare implicită sigură dacă ceva salvat e corupt.

**v122 — notificare de actualizare, când apare o versiune nouă**
- **Banner nou, sus** — „O versiune nouă e gata — reîncarcă pagina ca s-o vezi." — apare automat, doar când o actualizare chiar a preluat controlul, nu la prima instalare (testat, ambele cazuri).
- **Nu reîncarcă forțat** — buton „Reîncarcă" (comoditate, imediat) sau ✕ (ignoră, continuă ce faci) — actualizarea se aplică oricum, garantat, la următoarea deschidere naturală a aplicației.
- Corectat proactiv, în trecere — butonul „-nchide" al banner-ului de instalare avea-aceeași problemă de vizibilitate pe tema-ntunecată ca „Sari" (aceeași cauză, aceeași corecție).

**v121 — bara de sus, la zoom extrem; "Sari", mai vizibil pe-ntuneric**
- **Suprapunerea de la zoom minim/maxim, corectată** — bara de sus (titlu, butoane rapide, zoom, scor) nu avea voie să se-mparte pe 2 rânduri; la zoom extrem, conținutul se suprapunea vizual în loc să se rearanjeze. Acum se-mparte corect, pe 2 rânduri, dacă nu-ncape pe unul.
- **Titlul „Karteikarten" dispare complet** peste 150% zoom, în loc să rămână trunchiat/-nghesuit.
- **Butonul „Sari"**, mai vizibil pe tema-ntunecată — text alb, ca restul (rămâne neschimbat, discret, pe tema deschisă).

**v120 — ajustări fine ale temei-ntunecate, după testare directă**
- **„Următoarea"/„Rundă nouă"** — pe tema deschisă rămân neschimbate (fundal-nchis, se inversează intenționat, ca să iasă-n evidență). Pe tema-ntunecată, însă, aceeași inversare producea un buton foarte luminos, ca un flash brusc pe ecran — corectat, rămân acum-ntunecate, consecvente cu restul temei, mai liniștite pentru ochi.
- **Culorile cu sens** (der/die/das, roșu/verde) — luminate și mai mult (de la contrast 4.5:1 la 6.5:1), mai vizibile clar, la cererea directă după testare. Auriul a rămas neschimbat, era deja suficient de luminos.

**v119 — corecție reală: text invizibil pe tema-ntunecată, la butoane (găsit prin testare directă)**
- **Cauza reală**: elementele `<button>` nu moștenesc automat culoarea textului de la părinți, cum fac restul elementelor HTML — browserul le aplică propria culoare implicită dacă nu-i specificată explicit. Funcționa "din-ntâmplare" pe tema deschisă, dar se rupea complet pe cea-ntunecată.
- **5 clase corectate** — răspunsurile din flashcard-uri (`.opt`), casetele din „Cuvinte în pereche" (`.pm-left-box`/`.pm-right-box`), butonul de Setări și restul butoanelor rotunde din bară (`.gear-btn`), plus „chip"-urile folosite ca butoane în secțiunea AI (`.chip` — Selectează, Șterge istoric etc.) — găsite printr-o verificare sistematică a tuturor claselor de buton din aplicație, nu doar cele semnalate direct.
- Verificat, în plus, restul butoanelor din-ntreaga aplicație (20+ clase) — restul erau corecte deja (combinate cu clase care aveau culoarea specificată).

**v118 — Temă întunecată, nouă (comutabilă din Setări)**
- **Secțiune nouă „Aspect"**, chiar la-nceputul panoului de Setări — ☀️ Deschis / 🌙 Întunecat. Alegerea rămâne salvată, fără „clipici" la reîncărcare.
- **Paletă calculată, nu ghicită** — culorile cu sens (roșu/verde pentru corect-greșit, albastru/roz/verde pentru genul cuvintelor) rămân aceleași ca semnificație, doar puțin mai deschise-n modul-ntunecat — fiecare verificată să treacă pragul de lizibilitate WCAG (4.5:1), nu doar „inversată" (o inversare simplă ar fi produs culori confuze — roșul ar fi devenit cyan, roz-ul ar fi devenit verde, confundându-se cu sensul opus).
- **Câteva culori „hardcodate", găsite și corectate în trecere** — cutia principală de flashcard, un text special, stările de-apăsare ale unor butoane — rămâneau fixe, ne-adaptate la-ntuneric, fără asta.
- Tema actuală (deschisă) **rămâne complet neschimbată** — noua temă se activează doar prin alegere explicită.

**v117 — corecție navigare, icon nou, relief 3D pe butoane**
- **„Cuvinte în pereche" — corectat definitiv**: butonul „← Înapoi" te-ntoarce acum la „Module" (rămăsese, dintr-o implementare mai veche, mereu la ecranul principal). Găsită și eliminată, în trecere, o-nregistrare de eveniment duplicată, rămasă din aceeași implementare veche.
- **Icon „Module"** — 🧩 (emoji colorat, culoare fixă, necontrolabilă) înlocuit cu un SVG propriu, o grilă simplă de 4 pătrate, colorată corect din tema aplicației.
- **Indicator de-așteptare la „Exersează vorbitul"** — apare acum imediat la deschidere, cât timp partenerul de conversație se pregătește (înainte, în cazul comun — model deja descărcat — nu se arăta nimic în acel interval).
- **Relief 3D, subtil, pe toate butoanele** — umbră ușoară, consecventă pe `.btn-block`, `.opt` (răspunsuri flashcard), chip-uri, butoane rotunde din bara de sus, butonul „Înapoi" — plus o reducere a umbrei la apăsare (efect tactil) și o umbră interioară la chip-urile active (par „apăsate", nu „ridicate").

**v116 — navigare standardizată, în toată aplicația (5 panouri, toate consecvente acum)**
- **„Cuvintele mele exersate"** — ecran complet, antet fix, ca restul. Butonul „← Înapoi" te-ntoarce exact de unde ai plecat — la „Module" dacă de-acolo ai deschis lista, sau înapoi la „Cuvinte noi în context" (AI) dacă de-acolo ai ales cuvinte manual — nu mereu la ecranul principal.
- **Secțiunea AI, complet unificată** — un singur antet fix, sus, cu titlu care se schimbă automat după ecranul activ (Traducere, Exersează ce ai învățat, Istoric, etc.) și un singur buton „Înapoi", cu destinația corectă: din orice modul revii la hub-ul AI (nu ieși din tot panoul); din hub, revii la ecranul principal; din „Detaliu istoric" revii la „Istoric" (nu la hub, cum e firesc). Cele 7 butoane vechi, separate (funcționau corect, aveau doar stil vechi) — eliminate, înlocuite cu sistemul nou, unificat. Testat exact aceste 4 cazuri, inclusiv efectul secundar de la „Exersează vorbitul" (oprește ascultarea la ieșire).
- Corectată, în trecere: o eroare de sintaxă introdusă chiar în timpul acestei restructurări (un fragment orfan, rămas dintr-o-nlocuire imprecisă) — prinsă la validare, înainte de livrare.

**v115 — restructurare completă: „Setări" pe tot ecranul + panou nou „Module"**
- **„Setări listă" redenumit „Setări"**, panou pe (aproape) tot ecranul, cu antet fix — titlul „Setări" și zoom-ul, împreună, mereu vizibile, indiferent cât deruleziîn jos. Secțiunea „Mărime font" (dublura zoom-ului) eliminată, redundantă acum.
- **Panou nou, „Module"** — mutate acolo: „Cuvintele mele exersate", „Cuvinte în pereche" și „Caută un cuvânt" (cu tot ce ține de căutare — comutator RO/DE, câmp, buton de vorbit). Rămân în Setări doar nivelurile, presetările, modulul de-ngrijire și restul secțiunilor generale.
- **Butonul din bara principală**, 🎤 → 🧩 — deschide acum panoul „Module" direct, nu mai deschide căutarea din Setări; vizibil mereu (nu doar când recunoașterea vocală e suportată, dat fiind că „Module" conține și lucruri fără legătură cu vocea).
- Corectat, în trecere: un bug real de suprapunere — deschiderea „Cuvinte în pereche" sau „Cuvintele mele" din interiorul „Module" lăsa ambele panouri „deschise" simultan, suprapuse; acum panoul „Module" se-nchide corect înainte.

**v114 — comutare rapidă Vocab/Verbe/Ant-Sin, icon nou la „Cuvinte în pereche"**
- **Subtitlul static** de sub „Karteikarten" (`DE ⇄ RO · A1–B2`, decorativ, fără legătură cu selecția reală) — înlocuit cu 3 butoane-icon, radio-button: 📖 Vocab, ⚡ Verbe, 🔄↔️ Ant/Sin. Comutare instant-ntre moduri, fără să intri-n Setări. „Vocab" ține minte exact ultima ta selecție normală de niveluri, nu un implicit fix — testat, inclusiv trecerea prin ambele moduri speciale-nainte de revenire.
- Sincronizat complet cu Setările — schimbarea manuală de niveluri (chip-uri sau presetări) resetează automat radio-ul-napoi la „Vocab".
- **Icon-ul de la „Cuvinte în pereche"**, refăcut din nou — renunțat la-ncercarea custom (cap + unde, prea abstractă) -n favoarea formei standard, universal recunoscute (difuzor + unde sonore), plus 3 puncte de mărime crescândă, ca să umple mai bine spațiul butonului.
- Evaluate, dar **neimplementate** — o serie de propuneri externe de optimizare (cache pentru cuvinte, restructurare localStorage, strategie service worker) — găsit un bug real-ntr-una din ele (nume de cheie greșit, ar fi șters aparent toate statisticile la actualizare), documentat separat, în conversație.

**v113 — curățare directă a vocabularului (nu doar afișare) + antet complet consolidat**
- **1045 de intrări curățate în `vocab-data.js`** (nu doar la afișare, în date) — eliminate avertismentele de tip „atenție, NU X" (17, unde erau confuzii reale-ntre română și germană, inutile dat fiind că modulele arată deja direcția exercițiului) și, separat, sensurile secundare de la cuvintele cu mai multe variante (1028, păstrat doar sensul principal/cel mai comun). Excluse explicit, neatinse: perechile masculin/feminin (`Chef`/`Chefin` etc.) și un idiom special unde `/` face parte din construcție, nu dintr-o alegere-ntre sensuri.
- **Antetul „Cuvinte în pereche", complet consolidat** — „Ce-i ascuns" și „Cuvinte" nu mai sunt secțiuni separate, în corpul derulabil; toate comutatoarele (DE/RO, Învățate/Aleator) s-au mutat sus, pe același rând cu „← Înapoi" și zoom-ul — mai mult loc pentru cele 10 perechi.

**v112 — „Cuvinte în pereche": ajustări ergonomice, după testare directă**
- **Titlul din antet, înlocuit cu controale de zoom** (A−/A+/procent/reset) — mai practic, poți regla fontul direct din modul, fără să ieși.
- **Etichete scurtate și mai discrete** — DE/RO (nu „Germana ascunsă"/„Română ascunsă"), Învățate/Aleator (nu „Deja învățate"/„Complet aleator") — mai mult spațiu pentru cele 10 perechi.
- **Icon nou** (🗣️, nu 🔊), centrat pe buton când arată doar iconul, aliniat stânga când arată cuvântul dezvăluit/hint.
- **Interacțiunea de-apăsare, redesenată complet** — hint-ul (la ținut apăsat) rămâne vizibil cât timp ții, nu doar o clipă; și, pe telefon, o derulare care trece peste un buton nu-l mai activează accidental — urmărim mișcarea, anulăm acțiunea dacă depășește un prag mic. Testat izolat, 4 scenarii (apăsare scurtă, ținere, derulare-anulare, mișcare mică validă).

**v111 — panou pe tot ecranul, cu antet fix (Pasul 1, doar la „Cuvinte în pereche")**
- Primul pas dintr-o redesenare mai amplă, aplicată deocamdată **doar** la „Cuvinte în pereche" — panoul ocupă acum aproape tot ecranul (nu ~78%, cum era înainte), cu titlul și butonul „← Înapoi" fixe sus, vizibile mereu, indiferent cât deruleziconținutul dedesubt.
- Celelalte panouri (Setări, Cuvintele mele exersate, AI) rămân **complet neschimbate** — urmează, pe rând, dacă acest prim pas confirmă abordarea corectă.

**v110 — fontul real al „Cuvinte în pereche" corectat (conflict CSS găsit prin dovadă vizuală)**
- **Cauza reală, confirmată din capturi de ecran**: butoanele aveau simultan două clase (`btn-block` și `pm-left-box`/`pm-right-box`) — la specificitate CSS egală, regula definită mai jos în foaia de stil câștiga silențios, fără nicio eroare vizibilă. `.btn-block` (monospace) era definit mai jos decât regula mea (Literata), deci acela se aplica de fapt, nu ce credeam eu.
- **Corectat la sursă** — clasa `btn-block` eliminată complet de pe aceste butoane; rămâne doar stilizarea dedicată, completă (font, padding, aliniere — identică cu `.opt`, butoanele de răspuns din flashcard-uri).
- **Dezalinierea rândurilor, corectată separat** — restructurare completă din 2 coloane independente (`flex`) într-un singur grid CSS, cu rânduri sincronizate automat în-nălțime — testat programatic, confirmă ordinea corectă stânga/dreapta, cu amestecul din dreapta păstrat intact.

**v109 — zoom funcțional în toată aplicația (bug sistemic real, găsit prin testare directă)**
- **Cauza reală**: `.chip` și `.btn-block` — cele mai folosite clase din toată aplicația (butoane, etichete de nivel, presetări, module, submeniuri) — aveau dimensiunea de font fixă, în `px`, nu relativă (`rem`). Zoom-ul (A−/A+) modifică doar mărimea rădăcinii, care afectează doar `rem` — de-aia funcționa doar întâmplător, pe puținele elemente care se-ntâmplau să folosească deja `rem`.
- **Corectat: toate cele 27 de declarații** găsite, convertite la `rem`, cu matematică exactă (păstrează dimensiunea vizuală identică la zoom 100%, doar acum răspunde corect la orice nivel).
- Verificat cu cascadă CSS reală (nu doar citire de cod): calculat efectiv dimensiunea la 70%, 100%, 130% zoom, într-o structură identică cu un submeniu real (`<details>`) — scalare exactă, proporțională, confirmată matematic.
- **Umbra de lizibilitate**, redusă din nou (0.4→0.3px) — echilibrată corect, după rezolvarea cauzei reale (fontul, nu umbra, era problema de fond).
- **Cursorul de viteză**, recolorat — paleta aplicației (negru + gri deschis), nu albastrul implicit al browser-ului.
- Confirmat, separat: litera „a" lipsă la unele voci Microsoft românești e o limitare a motorului de sinteză, nu ceva reparabil din cod.

**v108 — voce română selectabilă, viteză reglabilă, corecție reală la „Cuvinte în pereche"**
- **Selector de voce română** — nou, în Setări, alături de cel german deja existent: alegi dintre toate vocile românești instalate pe dispozitiv (ex. mai multe Microsoft + Google), cu testare și preselectare inteligentă. Persistă separat de germană.
- **Viteză de rostire reglabilă** (cursor, 0.5x-1.5x) — valabilă la ambele voci, peste tot în aplicație. Utilă mai ales pentru că unele motoare de sinteză (ex. unele voci Microsoft) sună natural mai grăbite decât altele, indiferent de setarea implicită.
- **„Cuvinte în pereche" — cauza reală a afișării/zoom-ului corectată**: modulul folosea dimensiune de font fixă (`px`), nu relativă (`rem`) — de-aia zoom-ul din bara de sus nu se aplica acolo. Corectat, aliniat exact la fontul/dimensiunea din flashcard-uri (`.opt`), acum răspunde corect la zoom.
- **Umbra de lizibilitate**, ajustată din nou (0.6→0.4px) — echilibrată, după corectarea dimensiunii reale a fontului la modulul nou.
- Verificat cu DOM real (jsdom): popularea listei de voci române, filtrare corectă, preselectare, persistență — scenariu realist, cu mai multe voci instalate simultan.

**v107 — ajustări fine, după testare directă: viteză, paranteze, umbră, lățime**
- **Viteza de rostire** — redusă din nou (0.8→0.5), mai lentă, mai clară.
- **„Cuvinte în pereche" — explicațiile din paranteze eliminate complet** (ex. "dank (Präposition)" → "dank"), atât din rostire cât și din text afișat — nu doar parantezele, tot conținutul lor.
- **Umbra de lizibilitate, dublată** (0.3→0.6px) — la text mic (butoane, ~13px), aceeași umbră mică se vedea mult mai puțin decât la textul mare — nu era efect placebo, avea o cauză reală de dimensiune.
- **Lățimea maximă a conținutului, crescută** (640→760px) — 640px era gândit pentru text dens de citit, nu pentru-o interfață cu butoane, care are nevoie de puțin mai mult spațiu. Fără efect pe telefon (limita nu se activează sub 760px CSS, mult sub lățimea tipică a unui telefon).

**v106 — corecții găsite prin testare: viteză, buton, layout, lizibilitate**
- **Viteza de rostire** (0.9→0.8) — mai lentă, mai clară, la toate funcțiile de ascultare din aplicație, nu doar la modulul nou.
- **„Cuvinte în pereche" — butonul ascuns** — doar 🔊 (fără text), apăsare scurtă rămâne comportamentul obișnuit; ținut apăsat peste ~350ms arată temporar și textul cuvântului, ca hint, dispare la eliberare.
- **Layout centrat, pe ecrane late** — panourile ȚI ecranul principal (bară de sus, zona de card) au acum o lățime maximă (640px), centrate — spațiul gol rămâne pe margini, nu mai lungește butoanele pe tot ecranul. Fără efect pe telefon (limita nu se activează sub 640px).
- **Lizibilitate** — o umbră simetrică, foarte subtilă, pe tot textul din aplicație, care „îngroașă" ușor literele fără să schimbe dimensiunea sau greutățile deja setate — ajută pe fundalul cu textură fină.

**v105 — modul nou: „🔗 Cuvinte în pereche" (exersare de consolidare, fără AI)**
- 10 cuvinte, într-o coloană ascunse (doar ascultate, text-to-speech), în cealaltă traducerile lor, amestecate — apeși un cuvânt ascuns ca să-l asculți, apoi alegi corespondentul; corect, se dezvăluie și rămâne marcat; greșit, butonul apăsat se-nroșește scurt, poți încerca din nou. Fără scor.
- **Sinteză vocală și pentru română** — adăugată separat de cea germană (voci diferite pe dispozitiv), cu detectare reală de disponibilitate, nu presupusă.
- **Comutator de direcție** — alegi ce limbă e ascunsă (germană sau română).
- **Comutator de sursă** — cuvinte deja exersate (favorizează pe cele mai puțin consolidate, folosind mecanismul de ponderare deja existent, strict citire) sau complet aleator (fără ponderare, ca să difere real).
- **Cuvintele ratate reapar** — orice cuvânt nenimerit din prima are prioritate la runda următoare, până-l nimerești fără greșeală o singură dată; urmărire doar în memorie, pe durata sesiunii, fără nicio scriere pe stelute sau progres.
- Complet separat de restul aplicației — panou propriu, nu-n interiorul secțiunii AI, nicio legătură cu Claude sau costuri.
- Verificat cu DOM real (jsdom): mecanismul complet de potrivire (selecție, greșeală, succes, completare rundă) și logica de prioritizare a cuvintelor ratate, pe scenariul exact descris în cerere.

**v104 — emoji eliminate complet din „Exersează vorbitul" (găsit prin testare reală)**
- Modelul (persona „prietenoasă") adăuga adesea un emoji la finalul răspunsului — browser-ul îl "rostea" ciudat, la sinteza vocală, un sunet nepotrivit, greu de identificat ca fiind chiar asta. Confirmat direct dintr-o conversație reală, salvată și analizată.
- Eliminate acum complet, o singură dată, la sursă — nu doar din ce se rostește, ci și din text (afișare + salvare), consecvent, în toate modurile (local/Claude, bilingv/simplu).

**v103 — „Exersează vorbitul": conversație bilingvă (RO/DE), text fără sunet, salvare, câmp de scris**
- **API-uri dedicate, locale** (Translator + Language Detector, separate de „Prompt API") — dacă disponibile, poți scrie sau vorbi în română SAU germană; textul tău și răspunsul partenerului apar traduse 1-la-1, în ambele limbi. Dacă nu-s disponibile, modulul rămâne funcțional în forma simplă (doar germană), fără să blocheze nimic.
- **Câmp de text**, alături de microfon — utilizabil oricând, nu doar dacă microfonul lipsește.
- **Buton de mut** (🔊/🔇) — conversație complet în text, fără sunet, dacă preferi (util pe calculator).
- **Salvare conversație** — descarcă tot schimbul, într-un fișier text, cu dată și modul folosit (local/Claude) menționate.
- Modul prin Claude rămâne neschimbat (simplu, doar germană) — bilingvismul se aplică doar motorului local, cu unelte dedicate.
- Verificat: pipeline-ul bilingv complet (detectare + traducere + răspuns + traducere înapoi), izolat, cu ambele cazuri (intrare română, intrare germană).

**v102 — mic tutorial pliabil, la „Exersează vorbitul", pentru activarea AI-ului local în Chrome**
- Dacă detectarea automată nu găsește suport local, apare acum un ghid pas-cu-pas (pliabil, opțional) pentru activarea manuală din `chrome://flags` — cu mențiunea onestă că pe versiuni mai noi de Chrome s-ar putea să nici nu fie nevoie.
- Activarea flag-urilor **nu** se poate face programatic, din nicio aplicație web — barieră de securitate a browser-ului, nu limitare proprie; tutorialul rămâne singura cale posibilă de-a ajuta utilizatorul.

**v101 — modul nou: „🗣️ Exersează vorbitul" (partener de conversație vocală)**
- **Implicit, 100% local/offline** — rulează direct pe dispozitiv, prin AI-ul integrat în Chrome (Gemini Nano, „Prompt API"), fără cheie, fără cost. Vorbești în germană, un partener simplu (nivel A2-B1) răspunde scurt (1-2 propoziții) și pune o întrebare, ca să continue conversația — cu o corectură scurtă, în română, între paranteze, dacă apare o greșeală gravă.
- **Doar Chrome de pe calculator** — pe Android, Google exclude explicit suportul, indiferent de performanța telefonului (limitare de software, nu de putere — verificat direct în documentația oficială).
- **Opțiune de rezervă, prin Claude** — dacă AI-ul local nu-i disponibil (majoritatea cazurilor, mai ales pe telefon), poți alege să continui aceeași conversație prin cheia ta Claude, cost mic per schimb — aceeași interfață, doar alt model în spate.
- Complet izolat de restul funcțiilor AI — nu atinge pipeline-ul Claude existent, buton propriu, exclus din verificarea de cheie (rămâne mereu accesibil).
- Verificat: sintaxa API curentă (nu cea învechită, `window.ai.languageModel`), construcția istoricului de conversație pentru Claude (alternanță corectă user/assistant, necesară dat fiind că API-ul Claude nu ține minte singur conversația, spre deosebire de sesiunea locală).

**v100 — arhitectura în 2 pași (generare + traducere separate) extinsă la încă 3 module**
- **Descrie o poză**, **Simplifică**, și **Exersează ce ai învățat** trec de la generare combinată (germană + română, într-un singur apel) la **2 pași dedicați** — aceeași abordare aplicată deja la „Cuvinte noi în context", care a arătat, prin testare extinsă, o traducere mai consecventă și mai fidelă.
- La „Exersează ce ai învățat" (singurul modul bidirecțional — poate genera în germană SAU română), traducerea Pasului 2 se adaptează automat la direcția corectă, oricare-ar fi ea.
- **Traducere liberă** și **Corectură** rămân neschimbate — nu au aceeași structură (traducere de conținut dat de utilizator, respectiv corectare fără traducere), deci separarea în 2 pași nu li se aplică.
- Curățare: o funcție de prompt veche, devenită neapelată, a fost eliminată complet din cod.
- Verificat: sintaxă validă pe tot fișierul, ambele prompturi noi (generare exercițiu, traducere cu direcție parametrizată) testate izolat pentru ambele direcții (DE→RO și RO→DE).

**v99 — "Cuvinte noi în context" trece la generare în 2 pași separați (germană, apoi traducere)**
- Generarea combinată (germană + română, într-un singur apel) e înlocuită cu **doi pași dedicați**: Pasul 1 generează strict textul german (cu persona de profesor de germanistică și o rutină de auto-verificare internă, în 3 etape); Pasul 2, separat, traduce liniile germane deja finalizate, cu un prompt dedicat exclusiv acurateței traducerii (consecvență pe concepte repetate, fără informații adăugate/omise, ortografie română atentă).
- Motivul schimbării: testare extinsă, manuală, a arătat că traducerea produsă în același apel cu generarea germană tindea să fie inconsecventă (același concept tradus diferit de două ori) sau să adauge/omită nuanțe — separarea completă a eliminat aceste probleme, în testele făcute, fără cost suplimentar semnificativ.
- Restul mecanismului (marcarea cuvintelor, evidențierea roșie, istoricul) rămâne neschimbat — se leagă direct de rezultatul celor 2 pași noi.
- Verificat programatic: recombinarea corectă a perechilor [DE]/[RO] după cei 2 pași, inclusiv plasa de siguranță dacă traducerea eșuează (rămâne doar germana, nu se amestecă nimic greșit).

**v98 — renunțare la nivelurile de calitate AI (cost real mult mai mare la Sonnet, fără câștig observabil), plus 2 corecții confirmate**
- **Selectorul de calitate (Rapid/Îmbunătățită/Superioară) eliminat complet** — verificare de cost real a arătat consum considerabil mai mare la Sonnet, fără diferență observată în calitate/corectitudine, și texte de fapt mai simple decât la Haiku. Rămâne doar pipeline-ul Haiku (Rapid), cu escaladarea țintită către Sonnet deja existentă, doar când chiar e nevoie (acorduri nesigure, sau divergență de sens confirmată la texte mai lungi).
- **Buton flotant persistent** — bug real confirmat: la confirmarea selecției, panoul se închidea printr-o cale care uita să ascundă butonul flotant. Corectat.
- **Player audio, simplificat la un singur buton Redă/Oprește** — Pauză/Reluare eliminate: `speechSynthesis.pause()`+`resume()` are un bug documentat, pe scară largă, în browsere/Android (reluarea nu funcționează fiabil) — aceeași limitare care exclusese și derularea cu secunde.
- Verificat cu DOM real (jsdom): toggle Redă↔Oprește, izolare corectă între playere multiple.

**v97 — corecții critice la nivelul de calitate AI, plus mini-player audio**
- **Eroarea de generare la Calitate îmbunătățită/superioară** (`effort: Extra inputs are not permitted`) — corectată: parametrul de efort trebuia încadrat în `output_config`, nu trimis direct.
- **Mesaje rămase la "3 texte"** — actualizate peste tot la 2, inclusiv cele trimise efectiv către API.
- **Butonul flotant de validare** — mutat în afara panoului de listă (era copil al unui element cu `transform`, ceea ce-i rupea poziționarea fixă reală); acum rămâne vizibil corect, indiferent de scroll.
- **Selectorul de calitate** — mutat din hub, direct lângă fiecare buton „Generează"/„Tradu"/„Descrie", ca alegerea să fie clară, la locul unde se folosește.
- **Mini-player audio (Redă/Pauză/Oprește)** — la toate rezultatele mai lungi (traducere, exerciții, descriere poză, cuvinte noi în context); fără derulare cu secunde (Web Speech API nu expune nicio poziție de timp în vorbire).
- Verificat cu DOM real (jsdom): ciclul complet Redă→Pauză→Reia→Oprește, izolare corectă între playere multiple.

**v96 — 3 niveluri de calitate AI, verificare de fidelitate prin retraducere independentă, mini-player audio**
- **Nivel de calitate ales de utilizator** — ⚡ Rapid / ✨ Calitate îmbunătățită / 💎 Calitate superioară, selectabil direct din panoul AI. Diferențele de cost sunt mici, explicat clar la fiecare alegere și în Ajutor.
- **Rapid** (implicit) — pipeline complet: traducere, verificare gramaticală, și (doar la texte mai lungi, peste 3 perechi de propoziții) o verificare suplimentară de fidelitate — un model retraduce independent traducerea română înapoi în germană, fără să vadă originalul, apoi se compară obiectiv dacă sensul (cauzalitate, sentiment, timp) s-a păstrat; doar diferențele reale se corectează, țintit.
- **Calitate îmbunătățită/superioară** — un singur model, mai atent, generează direct rezultatul final.
- „Cuvinte noi în context" generează acum **2 texte**, nu 3.
- Verificat programatic: toate cele 3 niveluri de dispecerizare, pragul de lungime pentru verificarea de fidelitate, parsarea (inclusiv un bug real de regex evitat din start), și cazurile cu/fără divergență de sens.

**v95 — căutare și buton flotant în „Cuvintele mele exersate"**
- **Câmp de căutare** — filtrează instant lista, răspunde atât la cuvinte germane cât și românești, insensibil la majuscule.
- **Buton flotant de validare** — la selecția manuală de cuvinte, un buton cu poziție fixă (jos, centrat) rămâne vizibil indiferent cât ai derulat lista, arătând numărul curent de cuvinte alese (X/5) — nu mai trebuie să revii sus pentru a confirma.

**v94 — 5 corecții suplimentare la „Cuvinte noi în context", găsite prin testare intensivă**
- **Generarea eșua complet** (toate cele 3 texte „lipsă"), atât la selecție automată cât și manuală — cauza probabilă: o instrucțiune de prompt care invita modelul să scrie vizibil verificarea lui, stricând formatul strict așteptat. Simplificat, cu interdicție explicită de comentarii vizibile în răspuns.
- **Plasă de siguranță nouă la parsare** — dacă formatul `[TEXT1]/[TEXT2]/[TEXT3]` ar lipsi complet din răspuns (orice motiv), aplicația recuperează acum liniile de traducere existente și le împarte aproximativ în 3, în loc să afișeze „text lipsă" la toate.
- **Cuvinte compuse/expresii** (ex. „Chef, -s / Chefin", „dank (Präposition)") — în loc să fie excluse din selecție, se extrage acum forma utilizabilă (până la primul spațiu sau `/`), păstrând afișarea completă către utilizator neschimbată.
- **Nivelul dedus din cuvintele alese nu ajungea explicit în prompt** — era folosit doar indirect (restrângerea vocabularului), fără să i se spună clar modelului „scrie la nivel A1-A2/B1-B2". Corectat — nivelul e acum menționat explicit, cu instrucțiune și despre complexitatea gramaticală potrivită.
- Verificat programatic: toate cele 5 corecții testate izolat, cu exemple reale din date.

**v93 — 5 corecții la „Cuvinte noi în context", găsite prin testare**
- **Roșu pierdut în Istoric** — corectat: se salvează acum textul final (marcat + revizuit), nu ciorna brută; parserul comun recunoaște marcajele oriunde apar, inclusiv la redeschiderea unei intrări vechi.
- **Cuvinte inconsistente între cele 3 texte** — regulă de prompt mai fermă, plus verificare programatică (dacă un text nu conține toate cuvintele-țintă, se reîncearcă generarea o singură dată).
- **Nivel dedus automat** — textul folosește acum nivelul (A1-A2/B1-B2) determinat de majoritatea cuvintelor-țintă alese, nu tot vocabularul cunoscut nediferențiat.
- **Generare manuală separată de selecție** — butoane distincte („Generează — Cuvinte alese aleatoriu" / „Generează — Cuvinte alese manual"); alegerea cuvintelor nu mai declanșează automat generarea.
- **Panouri suprapuse, în ambele sensuri** — corectat: fundalul întunecat rămâne continuu pe durata tranziției (nu mai dispare și reapare), tranziția calibrată exact la durata reală CSS (250ms).

**v92 — corecție critică la backup (combinare reală, nu suprascriere), plus selecție manuală de cuvinte**
- **Backup general** (cuvinte exersate, stelute, cuvinte proprii): la import, acum se **combină** cu progresul deja existent pe dispozitiv, nu-l mai suprascrie — dacă exersezi și pe telefon și pe PC, nu mai pierzi progresul niciunuia. Cuvintele exersate pe ambele: încercările se adună, starea curentă (stelute, greșeli) vine din activitatea cea mai recentă. Setările (nivel selectat, voce) rămân cele locale ale dispozitivului, nu se suprascriu.
- **Listă nouă, „📋 Cuvintele mele exersate"** — în Setări, toate cuvintele la care ai răspuns până acum, sortabile după stelute/alfabetic, sau filtrate doar pe cele cu greșeală activă.
- **Selecție manuală în „Cuvinte noi în context"** — „✋ Alege manual cuvintele" deschide aceeași listă, în mod selecție (până la 5 cuvinte, ca niște etichete, nu bife) — alegi și nivelul (A1-A2/B1-B2) care determină restul vocabularului folosit în text.
- Verificat programatic: scenariu realist de combinare progres telefon+PC, sortare/filtrare listă.

**v91 — modul nou (AI): „🆕 Cuvinte noi în context"**
- Alege automat până la 5 cuvinte văzute abia o dată sau de două ori (indiferent dacă răspunsul a fost corect) — selecția se face direct în cod, din progresul local, fără niciun apel AI, gratuit și instant.
- Generează 3 texte scurte, independente, fiecare cu temă proprie, în care cele 5 cuvinte apar natural — conjugate/declinate cum cere gramatica reală, nu forțate la forma de bază.
- Cuvintele țintă sunt evidențiate cu roșu, oriunde apar, indiferent de forma exactă folosită — un al treilea pas dedicat (după generare și revizuire gramaticală) cere modelului să marcheze el însuși formele exacte folosite, cu verificare de siguranță pe fiecare linie, ca marcarea să nu poată altera și textul.
- Traducere română vizibilă direct (nu ascunsă), ascultare disponibilă imediat pentru fiecare text.

**v90 — extindere majoră: 3 timpuri noi, verbe separabile marcate vizual, 37 verbe noi, plus corecții acumulate**
- Modulul de conjugare primește 3 timpuri noi: **Plusquamperfekt** (mai mult ca perfectul), **Futur I** (viitor), **Konjunktiv II** (condițional — formă sintetică pentru verbele foarte comune precum sein/haben/modalele, formă analitică cu „würde" pentru restul).
- Verbele separabile (ex. „aufhören") sunt acum marcate vizual: infinitiv cu punct median (`auf·hören`, convenția din dicționare), prefix colorat oriunde apare în răspunsuri, etichetă discretă pe card.
- Modulul de conjugare crește de la 100 la **137 de verbe** (4110 întrebări, față de 1200 inițial) — 24 verbe separabile suplimentare, deja existente în vocabular, plus „fernsehen" și încă 12 verbe complet noi.
- Vocabularul general crește cu 13 cuvinte noi (7120→7133): „fernsehen" la A1, restul la Suplimentar.
- Verificat programatic: 4110 combinații testate exhaustiv (137 verbe × 5 timpuri × 6 persoane), 0 eșecuri.
- Text de susținere (Ko-fi) reformulat mai general — „susții întreținerea și dezvoltarea" în loc de o mențiune tehnică prea specifică.

**v88 — text generat mai fidel temei cerute, plus opțiune discretă de susținere**
- „Exersează ce ai învățat": textul generat rămâne acum clar legat de tema cerută, chiar cu vocabular limitat — găsit prin testare că teme ca „Anul Nou" sau „vacanță de vară" puteau aluneca spre ceva generic ("o zi nouă", "vacanță" fără mențiunea sezonului), fără nicio legătură recognoscibilă cu ce s-a cerut.
- Buton discret de susținere (Ko-fi), în Setări, sub semnătură — aplicația rămâne complet gratuită, opțiunea ajută doar cine vrea să susțină întreținerea și dezvoltarea ei în continuare; menționat și în Ajutor, ca reper.

**v87 — calitate traducere îmbunătățită, plus escaladare rară către model mai avansat**
- Agentul 2 (revizuire) verifică acum și acordul participiilor, fidelitatea de sens (nu doar gramatica), și expresiile idiomatice traduse mecanic, greșit — găsite prin testare pe text real.
- Regulă nouă, critică: dacă Agentul 2 nu e sigur de un cuvânt/expresie, NU mai inventează sau ghicește — marchează explicit acea bucată, iar aplicația trimite **doar acel fragment**, cu context, către un model mai avansat (Sonnet), care-l rezolvă. Cost suplimentar doar rar, când chiar e nevoie, nu la fiecare traducere.
- Verificat programatic: extragerea și recombinarea fragmentelor marcate, cu fallback sigur dacă escaladarea eșuează sau nu se potrivește numeric.

**v86 — corecție critică: prăbușire silențioasă la selectarea combinată de niveluri, descoperită la aplicația-soră franceză**
- Dacă erau selectate simultan cel puțin un nivel normal de vocabular ȘI cel puțin unul dintre nivelurile „virtuale" (Antonime & Sinonime, Conjugare verbe), generarea rundei putea eșua silențios, intermitent — pagina rămânea aproape goală, fără mesaj de eroare, în funcție de ce cuvinte ieșeau aleatoriu în eșantion. Cauza: funcția de clasificare gramaticală era apelată și pe intrări din nivelurile virtuale, care au altă structură de date (fără câmpul folosit pentru clasificare).
- Corectat: intrările din nivelurile virtuale sunt acum excluse explicit din grupul folosit la generarea distractorilor.
- Verificat programatic: 200/200 simulări eșuau înainte de corecție, 0/200 după.

**v85 — două module noi (AI): „Simplifică" și „Descrie o poză"**
- **📖 Simplifică** — al treilea mod în panoul de traducere (lângă Traducere/Corectură): lipești un text german greu, alegi nivelul țintă (A1-A2/B1-B2), primești o versiune simplificată, cu vocabular tipic acelui nivel general (CEFR), plus traducere română.
- **📷 Descrie o poză** — modul separat, în hub: încarci o poză personală, Claude o descrie în germană, strict din cuvintele tale exersate cu succes la nivelul ales (ca la „Exersează ce ai învățat"), cu traducere română alături.
- Ambele refolosesc integral infrastructura existentă — formatul `[DE]`/`[RO]`, Agentul 2 de revizuire, ascultare, istoric.

**v84 — mod nou: „✓ Corectură germană" (AI), portat din aplicația-soră franceză**
- Chip nou în panoul de traducere ("🔄 Traducere" / "✓ Corectură germană") — comută modul, în același panou, fără buton separat.
- Scrii (sau dictezi, sau fotografiezi) propriul tău text în germană — Claude corectează doar greșeli reale (ortografie, acorduri, conjugări, topică, cratime), fără să reformuleze stilul; afișează și o listă de explicații, în română, pentru fiecare greșeală găsită.
- Agentul 2 de revizuire (folosit la traducere) a primit și el verificări suplimentare, portate din franceză: punctuație completă, poziția verbului/topică germană.

**v83 — verificare gramaticală în doi pași (AI), pentru traducere și exerciții**
- Fiecare traducere/generare trece acum printr-un al doilea apel automat, un "corector" separat — verifică acorduri de gen/număr (română), cazuri gramaticale (germană), ortografie, și dacă sensul s-a păstrat corect.
- Plasă de siguranță: dacă verificarea ar produce un număr diferit de perechi `[DE]`/`[RO]` decât originalul (semn de pierdere de conținut), se păstrează traducerea inițială, nerevizuită — niciodată un rezultat trunchiat.
- Cost: aproximativ dublu per traducere (2 apeluri, nu 1) — rămâne sub un cent per traducere scurtă cu modelul Haiku.

**v75 — modul nou: „Exersează ce ai învățat" (AI)**
- Claude generează un text scurt, pe o temă dată de tine, folosind strict cuvintele la care ai răspuns corect de cel puțin 2 ori (nu tot vocabularul disponibil, nici cuvintele abia atinse o singură dată) — alegi nivelul (A1-A2, max 60 cuvinte, sau B1-B2, max 100 cuvinte) și limba în care apare textul.
- Traducerea rămâne ascunsă până apeși „Arată traducerea"; poți scrie întâi propria încercare, într-un câmp liber, ca autotestare.
- Fiecare exercițiu se salvează automat în Istoric (tag `[exc]`), cu propria încercare afișată alături de traducerea corectă la redeschidere.

**v69 — corecții de izolare/layout, descoperite la aplicația-soră de greacă:**
- Toate cele 10 chei `localStorage` (progres, istoric AI, cuvinte proprii, cheie API etc.) sunt acum prefixate cu `karteikarten_`, ca să nu se mai amestece cu datele aplicațiilor-soră (franceză, greacă) găzduite pe același domeniu GitHub Pages. **Progresul salvat anterior versiunii asta nu mai e citit** — compromis necesar pentru a rezolva amestecul definitiv.
- Zoom (A−/A+) rămâne mereu vizibil și accesibil pe orice lățime de ecran; doar procentul afișat și butonul de resetare se ascund pe ecrane foarte înguste (sub ~420px).
- Numele aplicației se trunchiază cu „…" pe ecrane foarte înguste, în loc să împingă butonul de Setări pe un rând nou.

## Ce conține

- `index.html` — aplicația
- `vocab-data.js` — baza de vocabular (7.058 de intrări: A1–B2, Suplimentar, Îngrijire)
- `phrases-data.js` — expresiile pentru îngrijire, pe situații
- `germania-data.js` — peisajele zilei și faptele „Știai că…”, cu surse
- `manifest.json` — configurare PWA (nume, iconițe, mod de afișare)
- `sw.js` — service worker (funcționare offline)
- `icon-192.png`, `icon-512.png` — iconițele aplicației
- `fonts/` — Literata și Figtree, cu licențele

## Funcționalități

- **Runda de 15 cuvinte:** germană ⇄ română, 4 variante din aceeași categorie gramaticală, pronunție și link dict.cc. Greșelile revin în aceeași rundă.
- **Niveluri** A1–B2, Suplimentar, Îngrijire, cuvintele tale și liste CSV/TSV/XLSX, combinabile. Direcție la alegere, ordine după planul zilei (repetare la intervale, FSRS-6) sau la întâmplare.
- **Exerciții separate:** expresii la îngrijire pe situații, der/die/das, numere-ore-date după auz, conjugare (137 de verbe, 4.110 întrebări), antonime și sinonime (426 de întrebări), perechi, greșeli de reluat.
- **Cuvinte:** căutare scrisă și vocală, tolerantă la diacritice; adaugi cuvintele care lipsesc; liste cu cele exersate și greșite.
- **Vorbește (opțional, cu cheia ta Claude):** conversație tradusă, traducere, corectură, simplificare, texte din cuvintele tale, descriere de poze, partener de conversație.
- **Progres:** serie de zile, răspunsuri pe zi, progres pe niveluri, backup `.json` și export CSV.
- Instalabilă, funcționează offline, temă deschisă și întunecată, text reglabil între 85% și 170%.

## Instalare pe telefon

1. Deschide link-ul GitHub Pages al acestui repository, în Chrome (Android) sau Safari (iOS)
2. Din meniul browserului, alege "Adaugă la ecranul principal" / "Instalează aplicația"
3. Aplicația apare cu propria iconiță și funcționează parțial offline

## Actualizarea aplicației

Pentru a publica o versiune nouă: încarcă fișierele modificate în acest repository (Add file → Upload files → Commit), GitHub Pages redeploy-ează automat în 1-2 minute. Aplicația instalată pe telefon preia schimbările la următoarea deschidere.

## Surse și atribuiri

- **Selecția și nivelizarea cuvintelor A1–B2** sunt construite **integral și independent** din rangul de frecvență reală de utilizare a limbii germane, pe baza listei [hermitdave/FrequencyWords](https://github.com/hermitdave/FrequencyWords) (`content/2018/de/de_50k.txt`, derivată din corpus OpenSubtitles), licență **MIT**. Cuvintele au fost lematizate (formă de bază + tip gramatical) cu spaCy (`de_core_news_sm`), verificate manual pentru a elimina nume proprii, forme flexionate duplicate și zgomot din subtitrări, apoi împărțite pe niveluri A1–B2 exclusiv după poziția lor în clasamentul de frecvență. Nicio parte din selecția A1–B2 nu depinde de curriculumul vreunei instituții de examinare.
- Etichetele CEFR (A1, A2, B1, B2) sunt un standard public, deschis, al Consiliului Europei — nu proprietatea vreunei organizații.
- Categoria **"Suplimentar"** conține cuvinte din afara nivelizării A1–B2 după frecvență. Cele mai multe au ca punct de plecare glosarul „Deutsch Online B2” (© 2021 Goethe-Institut e.V.) și listele de cuvinte Goethe A1, A2 și B1, consultate prin [DWDS](https://www.dwds.de/). Au fost preluate cuvintele, cu articol și forme. Drepturile asupra acestei selecții sunt în curs de clarificare. Cuvintele nu sunt etichetate CEFR.
- Categoria **"Îngrijire"** (455 termeni) e un vocabular de specialitate, compilat manual, pentru asistenți medicali/îngrijitori în azile de bătrâni — relația cu colegii, cu rezidenții, cu aparținătorii, cu medicii, situații de urgență, programul de lucru, acte/fluturaș de salariu, vocabular de igienă/funcții corporale (clinic și colocvial), expresii din perspectiva rezidentului, roluri de specialitate (`Praxisanleiter`, `Alltagsbegleiter`) și termeni din software-ul de documentare MEDIFOX DAN, folosit frecvent în azilele germane. Nu e legat de frecvența generală a limbii, e curatoriat pe relevanță profesională.
- Categoria **"Îngrijire — auxiliar"** (55 termeni) conține obiecte și instrumentar folosite în azil/spital (dispozitive de ridicare, scutece, instrumentar medical, mobilier, bucătărie/baie) — utilă și în context spitalicesc general, nu doar azil.
- Traducerile în limba română sunt muncă originală.
- Câteva perechi de cuvinte germane des confundate cu cuvinte românești similare la scris (ex. `kalt`/"cald", `tot`/"tot") au fost identificate cu ajutorul [Wiktionary — Appendix: False friends between German and Romanian](https://en.wiktionary.org/wiki/Appendix:False_friends_between_German_and_Romanian) (licență CC BY-SA). Am preluat doar faptul lingvistic obiectiv (care cuvinte se aseamănă), nu text sau exprimare de-a lor — notele de atenție din aplicație sunt scrise integral de la zero.
- Acest proiect e o resursă personală de studiu, nu revendică nicio afiliere cu Goethe-Institut, DWDS, hermitdave, Wiktionary, Anthropic sau alte instituții/persoane menționate.

## Notă despre conținut

Vocabularul de nivel B1/B2 provine parțial dintr-un corpus de subtitrări de film (OpenSubtitles), deci include ocazional cuvinte cu tematică mai matură (infracțiuni, conflict, violență fictivă) — tratate ca vocabular dicționar neutru, fără conținut explicit intenționat. Dacă găsești ceva ce consideri nepotrivit, poate fi eliminat ușor din `vocab-data.js`.

## Confidențialitate

Aplicația nu are server propriu. Progresul, listele și preferințele rămân în browserul tău. Fonturile și biblioteca Excel sunt găzduite împreună cu aplicația.

Pleacă date de pe dispozitiv doar când folosești:
- **funcțiile AI cu Claude:** textul sau imaginea ajunge la Anthropic, cu cheia ta API. Cheia e salvată necriptat în browser; folosește una dedicată, cu limită de cheltuială;
- **dictarea:** în Chrome, vocea e transcrisă de regulă pe serverele Google; în Safari, de Apple;
- **rostirea cu o voce online:** textul rostit ajunge la furnizorul vocii;
- **linkul dict.cc:** cuvântul căutat ajunge la dict.cc.

Nu introduce numele sau datele medicale ale pacienților.

## Licență

Codul aplicației (`index.html`, `sw.js`, `manifest.json`) e liber de refolosit, adaptat, sau folosit ca bază pentru alte proiecte — cu o singură condiție: **menționează sursa**. O mențiune simplă, vizibilă undeva (README, footer, secțiune de credite), e suficientă:

> Bazat pe Karteikarten, de tomitaro25 — github.com/tomitaro25

Vocabularul nu are o singură licență:

- **Nivelurile A1–B2:** selecția pornește din hermitdave/FrequencyWords, sub licența MIT.
- **„Suplimentar”:** selecția **nu** este oferită spre refolosire cât timp drepturile sunt în curs de clarificare (vezi „Surse și atribuiri”).
- **Traducerile românești și categoriile „Îngrijire”:** muncă originală, libere de refolosit cu aceeași condiție, menționarea sursei.

## Disclaimer

Vocabularul și traducerile pot conține ocazional imprecizii; verifică independent (ex. dict.cc, linkul din aplicație) orice cuvânt de care nu ești sigur. Aplicația nu oferă consultanță de niciun fel — e strict un instrument de exersare, oferit "ca atare", fără nicio garanție.

## Donații / susținere

Aplicația **nu costă nimic** și rămâne liberă de folosit — dar dacă vrei să susții întreținerea și dezvoltarea ei în continuare, poți lăsa o mică donație, complet opțională:

- **Ko-fi** — [ko-fi.com/tomitaro25](https://ko-fi.com/tomitaro25) — 0% comision pe planul gratuit, nu-ți cere niciun cont special
- **GitHub Sponsors** — direct de pe [github.com/tomitaro25](https://github.com/tomitaro25), dacă preferi

Nimic din aplicație nu depinde de donații — toate funcțiile rămân complet gratuite, indiferent dacă susții sau nu proiectul.
