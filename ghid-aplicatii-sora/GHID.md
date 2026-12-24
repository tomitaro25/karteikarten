# Ghid: cum aducem o aplicație-soră la nivelul Karteikarten

Scris în decembrie 2026, după auditul și refresh-ul Karteikarten (v146–v150). Este pentru sesiunea Claude care lucrează la aplicația franceză sau greacă. Faptele despre celelalte două aplicații vin din citirea codului lor (franceza v42, greaca v12), nu dintr-un audit. **Verifică-le din nou.**

Cuprins: 1 modelul · 2 cele trei aplicații · 3 auditul · 4 refacerea · 5 ce e altfel la franceză · 6 modulul „Franceză → învăț româna” · 7 greaca · 8 testare · 9 capcane · 10 livrare

## 1. Ce iei din Karteikarten

| Ce | Unde | Versiunea |
| --- | --- | --- |
| Reparații de date, offline, securitate, erori AI | README, v146 | v146 |
| Aspect nou, 4 file (Azi, Cuvinte, Vorbește, Progres), „Aa” | `index.html`, stilurile și `#home` | v147 |
| Runda nouă: greșelile revin, repetarea greșelilor la final | `buildRound`, `nextQuestion` | v147 |
| Antrenor der/die/das cu regula arătată, numere și ore, jurnalul zilelor | caută `artBtn`, `numBtn`, `dayLog` | v147 |
| Planul zilei: repetare spațiată FSRS-6, cuvinte noi pe zi | `nextMemory`, `planToday`, `planRound` | v148 |
| Seria crește la primul răspuns; lista proprie rămâne după repornire | `streakNow`, `karteikarten_customList` | v148 |
| Expresii pe situații | `phrases-data.js`, `#phraseSheet` | v149 |
| Peisajul zilei și „Știai că…” | `germania-data.js`, `renderGermania` | v150 |
| Teste | `ghid-aplicatii-sora/teste/` | v150 |

Citește secțiunile v146–v150 din `README.md`: spun ce s-a schimbat și de ce. `git log -p` arată exact cum.

## 2. Cele trei aplicații

| | Germană | Franceză | Greacă |
| --- | --- | --- | --- |
| Repo | `karteikarten` | `la-boite-de-fiches` | `evanghelismos` |
| Versiune citită | v150 | v42 | v12 (README) |
| Vocabular | 7.058 | 3.542 (A1–C2) | 1.858 (A1–B1) |
| Substantive | 4.321 | 2.091: 1.131 le, 960 la | articole ο, η, το |
| Verbe | conjugare | 100 de verbe, 5 timpuri | lipsește |
| Antonime / sinonime | da | 136 / 46 de perechi | 59 / 20 de perechi |
| AI | complet | complet, cu retraducere de control | numai traducere, text, poze |
| Vorbit cu un partener | da, plus Conversație | da, fără Conversație | nu |
| Chei în telefon | `karteikarten_*` | `boitedefiches_*` | `evanghelismos_*` |

**Toate trei stau pe același domeniu**, `tomitaro25.github.io`. `localStorage` și cache-urile sunt comune domeniului, deci prefixele contează.

### Probleme văzute deja în cod, de confirmat la audit

- **Ștergerea cache-urilor surorilor (franceză și greacă).** În `sw.js`, la activare se șterge orice cache cu alt nume decât al ei, inclusiv al celorlalte aplicații. La fiecare actualizare, celelalte își pierd modul offline până la următoarea deschidere cu internet. Repară primul. Model: `CACHE_PREFIX` în `sw.js` din Karteikarten.
- **Seria de zile** folosește data UTC și crește la simpla deschidere (ambele).
- **Backup:** la combinare, statisticile se adună, deci același fișier importat de două ori le dublează (franceză).
- **Benzile de frecvență** numără și nivelurile neselectate, deci același grup mic de cuvinte se poate repeta (franceză).
- **Lista proprie încărcată** nu se păstrează după repornire (franceză).
- **`fetch` în `sw.js`** salvează orice răspuns, fără să verifice domeniul (franceză).
- **Biblioteca Excel** este 0.18.5; versiunile sub 0.20.2 au vulnerabilități cunoscute (franceză).
- **Greaca** încarcă fonturile de la Google, deci nu este complet offline.

Restul listei din v146 (texte importate care pot rula cod, două file deschise, memorie plină, erori AI) se verifică punct cu punct.

## 3. Auditul

Agenți separați, în paralel, **numai citire**, fiecare cu folderul lui de lucru. Nu văd conversația, deci primesc tot ce urmează.

**Roluri:** UX/UI · dezvoltator · arhitect · securitate · produs și **limbă/pedagogie** (corectitudinea vocabularului, a articolelor, a conjugării) · plan de proiect. La greacă ajung trei.

**Briefing comun:**

> Ce este aplicația, cine o folosește, ce fișiere are și câte rânduri. Scopul: refresh real, funcții actuale, folosire mai ușoară. Constrângeri: progresul nu se pierde, gratuit, fără server, offline, GitHub Pages. Decizii deja luate, din README.
>
> Reguli: nu modifica repo-ul. Nu apela servicii AI reale, simulează-le. README-ul nu e dovadă: verifică în cod sau rulând. Fiecare constatare are dovadă (rând, măsurătoare, reproducere). 8–18 constatări bune, fără umplutură. Ce n-ai putut verifica, spui.
>
> Raport: verdict în trei fraze; tabel cu gravitate, constatare, dovadă, reparație, efort și eticheta **[REPARĂ]** (clar, fără efect asupra aspectului sau deciziilor) ori **[ÎNTREABĂ]**; ce e solid; ce a rămas neverificat.

**Întrebări în plus pentru rolul de limbă, la franceză:** articole greșite; elidare și h aspirat; forme feminine; acordul participiului; traduceri românești nefirești; cuvinte vulgare sau nume proprii rămase din subtitrări.

**După rapoarte:** confirmi tu fiecare constatare. Ce nu se confirmă se notează, nu se repară. Toate punctele [ÎNTREABĂ] ajung la utilizator **o singură dată**, cu recomandare.

## 4. Refacerea, în ordine

1. **Reparații** fără schimbare de aspect. Publicate separat, ca o problemă să se vadă ușor.
2. **Refresh**: cele patru file, un singur buton mare pe Azi, „Aa”, temele deschisă și întunecată, runda nouă.
3. **Planul zilei** și seria corectă.
4. **Expresii pe situații.**
5. **Peisajul zilei și „Știai că…”.**
6. La franceză: **modulul de română** (secțiunea 6).

Dimensiuni de respectat: butoane de minimum 44 px la 360 px lățime, contrast de minimum 4,5:1, zoom până la 170% fără text tăiat, butonul Înapoi și Esc închid panoul deschis.

Decizii de confirmat cu utilizatorul: direcția vizuală, câte cuvinte noi pe zi (implicit 10), situațiile pentru expresii, publicul principal.

## 5. Ce e altfel la franceză

**Le / la în loc de der / die / das.**

- Doar două genuri, deci ghicitul dă 50%. Antrenorul trebuie să ceară regula, nu numai articolul.
- 445 dintre substantive încep cu vocală sau h, iar cele mai multe primesc **l’**, care ascunde genul. La ele se întreabă **un / une**.
- Păstrează culorile existente: le albastru, la roz.
- Terminații măsurate pe vocabularul aplicației:

| Terminație | Gen | Potriviri |
| --- | --- | --- |
| -tion | la | 150 din 150 |
| -sion | la | 37 din 37 |
| -ure | la | 34 din 34 |
| -ance | la | 29 din 29 |
| -ence | la | 30 din 31 |
| -ette | la | 17 din 18 |
| -ie | la | 55 din 60 |
| -té | la | 45 din 50 |
| -ment | le | 43 din 43 |
| -et | le | 33 din 33 |
| -ier | le | 27 din 27 |
| -oir | le | 8 din 8 |
| -eau | le | 25 din 27 |
| -age | le | 44 din 49 |
| -eur | nesigur | le 69 din 85; nu o da ca regulă |

Excepțiile se arată separat (la page, l’image, la plage, l’eau, la peau).

**Numere.** 70–99 sunt exercițiul principal: soixante-dix, soixante et onze, quatre-vingts (cu s) dar quatre-vingt-un (fără s și fără „et”), quatre-vingt-dix. Menționează septante, huitante, nonante din Belgia și Elveția. Numerele se scriu cu cratimă peste tot în ortografia din 1990; alege o normă și spune-o. Verifică 0–1.000 automat.

**Conjugare.** Există 5 timpuri. De evaluat: conditionnel, subjonctif, impératif. Alegerea être / avoir merită un antrenor propriu.

**Auz.** Omofone (vert, vers, verre), nazale (an / on / in), legarea dintre cuvinte. Se fac cu vocea telefonului, deci verifică dacă sună bine.

**Prieteni falși** română–franceză: propunere de modul scurt, cu perechi verificate de un nativ.

**Expresii.** Nu presupune îngrijirea, ca la germană. Întreabă utilizatorul. Propuneri: la medic, la școala copilului, acte și birouri, la muncă, locuință, cumpărături.

**Peisajul zilei:** desene proprii, niciodată fotografii luate de pe internet. Propuneri: Turnul Eiffel, Mont-Saint-Michel, un castel de pe Loara, Pont du Gard, lavandă în Provence, un far breton, un port mediteranean, Alpii.

**„Știai că…”:** fiecare fapt are sursă găsită de tine în sesiunea aceea, nu din memorie. Preferă instituții, muzee, administrații. Unde e legendă, scrie „se povestește”. Unde sursele se contrazic, renunță sau spune.

## 6. Modulul „Franceză → învăț româna”

**Scop:** un francez deschide aceeași aplicație și învață româna la fel de comod. Nu e doar direcția RO→FR întoarsă: interfața, explicațiile, exercițiile și conținutul sunt gândite pentru el.

### Structura propusă

- **Aceeași aplicație, două moduri.** La prima deschidere: „Învăț franceza” sau „J’apprends le roumain”. Se schimbă oricând din Setări. Se memorează în `boitedefiches_mode`, implicit `fr`, deci utilizatorii de azi nu observă nimic.
- **În modul român, toată interfața e în franceză**: file, butoane, ajutor, erori, text pentru cititorul de ecran. Textele stau într-un singur tabel cu două coloane. Un test caută texte rămase în limba greșită. Atributul `lang` al paginii se schimbă și el.
- **Progres complet separat**: `boitedefiches_ro_wordStats`, `_ro_mistakeIds`, `_ro_artStats`, `_ro_days`, `_ro_streak`, `_ro_myWords`. Comune rămân tema, mărimea textului și cheia AI. Backupul le include pe toate și le combină corect.
- **Aceleași piese**: motorul de rundă, planul zilei, căutarea, statisticile. Scrie-le o dată, cu limba ca parametru. Nu dubla codul.
- **Link direct**: `?mode=ro`, util de trimis unui francez.

### Vocabularul

Nu întoarce pur și simplu vocabularul existent. Ce am măsurat: din 3.542 de intrări, 387 au mai multe traduceri românești și 205 au explicații între paranteze, scrise pentru români („nu (particulă ne...pas)”). Lipsesc genul și pluralul românesc, iar ordinea urmează frecvența din franceză.

Fișier separat, `roumain-data.js`, cu ID-uri proprii `RO-…` care nu se schimbă niciodată:

`[id, cuvânt românesc, traducere franceză, gen m/f/n, plural, formă articulată, nivel, notă în franceză]`

Exemplu: `['RO-0001', 'carte', 'livre', 'f', 'cărți', 'cartea', 'A1', '']`

- Pornește de la lista de frecvență a limbii române din aceeași sursă MIT, hermitdave/FrequencyWords (`content/2016/ro/ro_50k.txt`). Lista există, dar are ş și ţ cu sedilă și numără separat formele fără diacritice („şi” și „si”): convertește-le și unește-le întâi.
- Prima livrare: 500–600 de cuvinte A1, foarte bine verificate. Apoi A2.
- Diacritice cu virgulă (ș, ț), niciodată cu sedilă.

### Antrenoarele specifice românei

| Antrenor | De ce îi trebuie unui francez |
| --- | --- |
| **Articolul la sfârșit**: un băiat → băiatul, o carte → cartea, un frate → fratele | În franceză articolul stă înainte |
| **Genul, cu tot cu neutru**: un / doi, o / două, **un / două** | Franceza nu are neutru: un scaun, două scaune |
| **Pluralul**: -i, -e, -uri, -le și schimbările din interior (masă → mese, fată → fete) | Greu de ghicit |
| **Sunetele și diacriticele**: ă, â/î, ș, ț; ce / ci / che / chi / ghe / ghi | „ce” se citește altfel decât în franceză |
| **Verbele**: prezent, perfect compus, viitor, conjunctiv cu **să** | „Vreau să merg”, unde franceza are infinitiv |
| **Numere și ore**: doi / două, „douăzeci **de** lei” | „de” apare de la 20 în sus |
| **tu / dumneavoastră** | Nu se suprapune perfect cu tu / vous |
| **Prieteni falși** | Cuvintele par cunoscute și înșală |

Fiecare răspuns greșit arată regula, scurt, în franceză. Ca la der/die/das în Karteikarten.

### Expresii, sunet, AI, temă

- **Expresii pe situații** pentru un francez legat de România: în familia partenerului, la masă, în vizită, pe drum, la piață, la medic, la muncă. Fiecare marcată „tu spui” sau „tu auzi”.
- **Voce:** `ro-RO`. Dacă telefonul nu are voce românească, spune-i și arată cum se instalează. Nu citi niciodată româna cu voce franceză. Iei modelul de la vocea germană lipsă.
- **AI:** instrucțiunile se rescriu pentru un francez care învață româna: explicații în franceză, corectură pe textul românesc, control special pe diacritice și acord.
- **Tema:** în modul român, peisaje din România (Ateneul, Bran, Voronețul, Delta, Sarmizegetusa, un sat maramureșean) și „Le saviez-vous ?” cu surse.

### Ordinea

1. Structura și un ecran de probă, aprobate de utilizator.
2. Tabelul de texte și comutarea între moduri, cu progres separat. Test: tot ce face un mod lasă celălalt neatins.
3. A1 cu gen și plural, runda și planul zilei.
4. Articolul la sfârșit și un / o / două.
5. Expresii. 6. Verbe. 7. Numere și restul.

**Verificare umană obligatorie:** franceza interfeței, de un francez; româna, de un român. Până atunci, notă „en cours de vérification”. Pregătește pentru ei un tabel Excel cu coloane „OK / Corectură / Observații”, ca la expresiile germane.

**De întrebat utilizatorul:** cine e francezul tipic (partener, turist, angajat)? Seria de zile e comună sau separată? Recomandarea mea este separată.

## 7. Greaca, la urmă

- Lipsesc, față de surori: tema întunecată, verbele, cuvintele în pereche, vorbitul, fonturile locale, protecția datelor, aproape toate modulele AI. Compară întâi, apoi decide.
- Probabil e mai simplu să pornești de la codul nou al germanei și să muți vocabularul și cheile, decât să refaci cei 2.700 de rânduri. Confirmă la audit.
- Trei genuri, ca în germană: antrenorul der/die/das se potrivește aproape direct pe ο / η / το. Terminațiile sunt un indiciu bun (-ος, -η/-α, -ο/-ι/-μα), dar au excepții. Măsoară-le pe vocabular.
- Verbele stau la persoana I singular; greaca modernă nu are infinitiv.
- Util și aproape gratuit: un antrenor de **alfabet** pentru început și unul de **accent** (τόνος).
- Fonturile alese trebuie să aibă litere grecești. Fonturile din Karteikarten conțin numai latin și latin extins.
- Dedicația către părintele Daniel rămâne vizibilă.

## 8. Testare

`teste/ruleaza.sh` pornește Karteikarten local și rulează 20 de fișiere de test, 6 deodată, în mai puțin de un minut. La final, ieșirea 0 înseamnă că totul e bine.

Ca să le folosești la altă aplicație, copiază folderul și schimbă: prefixul `karteikarten_` din `lib.js`, `t.js` și teste; numele funcțiilor și ID-urilor; limba. Testele `01`–`10` reproduc defectele găsite la audit. **Rulează-le întâi pe versiunea veche**, ca să vezi defectul, apoi pe cea reparată.

| Fișier | Ce verifică |
| --- | --- |
| `01`–`10` | greșeli, niveluri, antonime, serie, import, backup, stocare, erori AI, conversație, interacțiune |
| `nav.js`, `sw.js` | butonul Înapoi și Esc; actualizarea și modul offline |
| `t1`–`t3` | rundă, numere, articole, statistici, backup nou |
| `t4` | planul zilei, comparat cu biblioteca de referință ts-fsrs |
| `t5`–`t8` | expresii, peisaj, „Știai că…”, prima deschidere |
| `shots.js` | capturi ale tuturor ecranelor și căutare de elemente ieșite din ecran |

`.github/workflows/teste.yml` le rulează singure pe GitHub la fiecare modificare. Uită-te la capturi, nu doar la teste: 390 px, 360 px cu zoom 170%, 1280 px, ambele teme, prima deschidere.

Nu se poate verifica aici: telefoane reale, microfon, voci, AI real. Roagă utilizatorul și spune-i exact ce să încerce.

## 9. Capcane în care am căzut

- Un fișier nou neadăugat în `APP_SHELL` face ca aplicația să meargă online și să se strice offline.
- `APP_VERSION` din `index.html` și `CACHE_NAME` din `sw.js` se schimbă împreună.
- Orice panou nou se adaugă în patru locuri: `NAV_SHEETS`, `navDepth`, `navCloseTop`, `closeAllSheets`. Altfel butonul Înapoi iese din aplicație.
- Intrările speciale (verbe, antonime, expresii) n-au aceeași formă ca un cuvânt normal și strică funcțiile care presupun asta.
- Traducerile AI de expresii par corecte și pot fi greșite. La germană, 160 de expresii așteaptă încă un vorbitor nativ.
- La zoom 170%, bannerele și cuvintele lungi ies din ecran primele.
- Nu renumerota niciodată ID-uri: progresul se leagă de ele.
- După publicare, verifică pagina publică, nu doar repo-ul. GitHub Pages întârzie un minut sau două.

## 10. Livrare

- Lucrezi pe o ramură. Pe `main` (adică public) ajunge numai după „Publică vNN”.
- Un paragraf în `README.md` la fiecare versiune: ce s-a schimbat, ce nu s-a verificat.
- După publicare: compari fișierele publice cu cele din repo, deschizi pagina, faci o rundă.
- Utilizatorului îi trimiți: ce s-a schimbat, capturi, ce are de încercat pe telefon, ce decizie îi revine.
- La fiecare repo separat e nevoie de acces de scriere. Dacă lipsește, spune din prima.
