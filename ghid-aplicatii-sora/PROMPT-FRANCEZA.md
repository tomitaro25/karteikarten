# Prompt pentru aplicația de franceză

Pornește o sesiune nouă Claude Code pe repo-ul `tomitaro25/la-boite-de-fiches` și lipește textul de mai jos.

---

Vreau să faci cu aplicația mea **La Boîte de Fiches** (franceză–română) ce am făcut deja cu aplicația-soră **Karteikarten** (germană–română): audit, refresh, funcții noi, teste, publicare. Vorbim în română.

**Pregătire.** Clonează doar pentru citire repo-ul public model și citește ghidul întreg înainte de orice:

`git clone https://github.com/tomitaro25/karteikarten ../karteikarten`

Ghidul este `ghid-aplicatii-sora/GHID.md`. Dacă folderul nu există pe ramura principală, îl găsești pe ramura `claude/focused-noether-rjbx1r`. Nu modifica nimic în acel repo.

**Pașii, cu oprire la fiecare „STOP”:**

1. **Audit** cu o echipă de agenți separați: UX/UI, dezvoltator, arhitect, securitate, produs și limbă franceză, plan de proiect. Folosește briefingul din ghid. Verifică în cod fiecare constatare înainte să mi-o prezinți. Vreau un raport scurt și o singură listă cu deciziile care îmi revin, fiecare cu recomandarea ta. **STOP.**
2. **Reparații** fără efect asupra aspectului (versiunea v43), cu teste. **STOP** înainte de publicare.
3. **Refresh** după modelul Karteikarten v147, cu identitate franceză. Arată-mi întâi 2–3 direcții vizuale în capturi. **STOP.** Apoi implementarea.
4. **Funcții**: planul zilei, le/la, numere, expresii pe situații, peisajul zilei și „Știai că…” despre Franța, fiecare fapt cu sursă. Câte o versiune pe rând.
5. **Modulul pentru francofoni care învață româna.** Este foarte important pentru mine. Ghidul are cerințele în secțiunea 6. Prezintă-mi întâi structura și un ecran de probă. **STOP.** Apoi construiește-l.

**Reguli care nu se negociază:**

- Progresul utilizatorilor existenți nu se pierde: cheile `boitedefiches_*` și ID-urile cuvintelor rămân.
- Aplicația rămâne gratuită, fără server, folosibilă offline, pe GitHub Pages.
- Nu copia orbește din germană. Unde franceza cere altceva, spune-mi și propune.
- Publici numai după ce scriu „Publică vNN”.
- Tot ce e text francez sau românesc nou rămâne marcat „neverificat” până îl confirmă un vorbitor nativ.
- Spune-mi deschis ce nu ai putut verifica.

Începe cu pregătirea și auditul.
