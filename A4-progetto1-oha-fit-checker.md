# Progetto 1 — OHA Fit Checker: istruzione CLI (Tranche A, piano approvato da Marco il 28/12/2026)

Regole comuni (modello Progetto 13): due azioni finali affiancate nella zona di chiusura, dopo i limiti, entrambe target="_top" anche dentro l'iframe del sito; nessun incorporamento di Cal.com o WhatsApp in pagina; nessun'altra modifica a motore, testi approvati o design; bottone di stampa, dove esiste, invariato; mai «gratuita» / «free valuation»; testo WhatsApp generico che nomina solo la utility, mai risposte, esiti o dati inseriti. A fine lavoro: suite di test completa del progetto, commit, push sul repository pubblico esistente, nuovo indirizzo GitHack rawcdn con HASH COMPLETO, aggiornamento di REGISTRO-URL.md e REGISTRO-MANUTENZIONE.md in ~/workspace/utility-progetti-2026/, e consegna con file modificati, esito test, crediti consumati, hash e nuovo indirizzo. Tetto crediti: 500 per questo progetto (300 per il Progetto 8); se superato, fermarsi e spiegare il blocco.

Intervento (pagina bilingue EN/IT, la chiusura attuale verso la pagina contatti viene sostituita):
- EN Bottone 1: «Book an introductory call (15 min)» → https://cal.com/marco-giuliato-rhqsn0/primo-contatto-informativo
- EN Bottone 2: «Message us on WhatsApp» → https://wa.me/390444525447?text=Hello%2C%20I%20have%20just%20used%20the%20OHA%20Fit%20Checker%20on%20your%20website%20and%20I%20would%20like%20to%20talk%20about%20it.
- IT Bottone 1: «Prenota un primo contatto informativo (15 minuti)» → https://cal.com/marco-giuliato-rhqsn0/primo-contatto-informativo
- IT Bottone 2: «Scrivici su WhatsApp» → https://wa.me/390444525447?text=Buongiorno%2C%20ho%20usato%20lo%20strumento%20%C2%ABOHA%20Fit%20Checker%C2%BB%20sul%20vostro%20sito%20e%20vorrei%20parlarne.
- Nello stesso commit: correzione delle etichette dei gradi E registrata nel Registro di manutenzione (O1E e O2E nella fascia O1–O3, O3E nella fascia E9/W3–W4/O4), come sul Progetto 11.

## Motion kit — nello stesso commit dei bottoni (decisione di Marco del 29/12/2026, unificazione del 30/12/2026)

Nello stesso commit dei bottoni Cal.com e WhatsApp applicare anche il motion kit `motion-kit.js` (JavaScript puro, nessuna CDN, nessuna richiesta esterna, nessun framework):
1. Incollare l'intero contenuto di `motion-kit.js`, senza modifiche, in un blocco `<script>` subito prima di `</body>`. Il contenuto del kit va passato alla CLI insieme a questa istruzione.
2. Nel blocco `<style>` aggiungere `:root { --ease-premium: cubic-bezier(0.22, 1, 0.36, 1); --ease-soft: cubic-bezier(0.33, 1, 0.68, 1); }` e applicare `var(--ease-premium)` alle transizioni già presenti su pulsanti, schede selezionabili e pannello dei risultati; dove un elemento interattivo non ha transizioni, aggiungere `transition: all .35s var(--ease-premium);` solo a pulsanti e schede. Questo vale anche per i due bottoni Cal.com e WhatsApp appena aggiunti.
3. Cifra da animare in questo progetto: la cifra dell'assegno risultante. Nella funzione che aggiorna quella cifra, sostituire l'assegnazione diretta del testo con `GBMotion.animateNumber(elemento, valore, { format: <formatter già presente nella pagina> })`, usando sempre il formatter esistente della pagina: il valore finale mostrato deve essere identico, carattere per carattere, a quello attuale.
4. Vincoli motion: nessuna modifica a testi, dati, formule, layout o colori per effetto del motion kit; se `prefers-reduced-motion` è attivo, il kit imposta subito il valore finale senza animazione (già previsto nel codice).
5. Verifica aggiuntiva prima del commit: ricalcolare un caso noto, controllare che la cifra finale coincida con quella della versione precedente e che la cifra scorra e si fermi sul valore esatto.
Un solo commit per repository, con bottoni e motion kit insieme.
