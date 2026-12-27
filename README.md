# OHA Fit Checker — Vicenza e Longare (EN + IT)

Calcolatore in un unico file HTML (`oha-fit-checker.html`) per il personale USA di Caserma Ederle e Del Din e per i proprietari di Vicenza che affittano a questo personale. Risponde a una domanda: questo affitto sta dentro l'OHA, e quanto costa davvero entrare in casa?

Il calcolo avviene interamente nel browser del visitatore: nessun dato inserito viene inviato a server. Interfaccia in inglese (predefinita) e italiano, con commutatore; `?lang=it` nell'indirizzo apre direttamente l'italiano.

## Fonte e data dei dati

| Voce | Valore |
|---|---|
| Fonte | DTMO, OHA Rate Lookup — https://www.travel.dod.mil |
| Località | ITALY – VICENZA (INCL LONGARE) – IT073 |
| Data di efficacia | 16/12/2026 (Pay Period 16th, December 2026) |
| Data di verifica | 26/12/2026 (E, O, W-1, W-5); 27/12/2026 (W-2, W-3, W-4; utility confermata mensile; MIHA confermato) |
| Tasso di cambio mostrato | 0,9079 (ROE), climate code 2 |
| Regole di contesto | USAG Italy, pagina Private Rental (ultima modifica 7 giugno 2025); guida Stars and Stripes Europe del 16 aprile 2026 |

Tutti i valori stanno nel blocco `<script id="oha-data">` del file HTML, uno per fascia, con `verified: true`. Il riscontro completo è in `dati-oha-verificati.md`. Nessun valore è interpolato.

## Regole di calcolo

- **Verdetto**: dentro il tetto se canone ≤ tetto; al limite se canone ≤ tetto × 1,05; fuori tetto oltre. Fuori tetto = canone − tetto, mensile e × 12 annuo.
- **Budget mensile**: canone + spese condominiali + utenze stimate (se inserite). L'utility allowance è mostrata a confronto con lo scostamento, non sottratta.
- **Costi di ingresso**: deposito = canone × mensilità; provvigione = canone × 1 × 1,22 (solo tramite agenzia, zero tramite homes.mil). «Da anticipare» = deposito + provvigione; «Potenzialmente rimborsabile» = provvigione. Il MIHA è mostrato a confronto, non sommato.
- **Lato proprietario**: per ogni fascia e stato familiare, il canone viene classificato con la stessa regola; si elencano le fasce dentro il tetto e, separate, quelle al limite.

## Casi di prova (verificati a mano e da `node tests/casi-prova.mjs`)

**1. E-5 con familiari, canone € 1.500** — tetto E5–E8 con familiari € 1.600.
1.500 ≤ 1.600 → **dentro il tetto**, margine 1.600 − 1.500 = € 100.
Deposito 1 mese € 1.500; provvigione 1.500 × 1,22 = € 1.830; da anticipare € 3.330, di cui potenzialmente rimborsabili € 1.830. Utility allowance € 1.404.

**2. O-3 senza familiari, canone € 1.600** — tetto O1–O3 senza familiari € 1.440.
1.600 − 1.440 = € 160 (160 / 1.440 = +11,1% > 5%) → **fuori tetto**: € 160 al mese, 160 × 12 = € 1.920 all'anno. Utility allowance € 1.053.

**3. Proprietario, canone € 2.000**
- Dentro il tetto, con familiari: E-9 (€ 2.000), W-3 (€ 2.000), W-4 (€ 2.000), W-5 (€ 2.200), O-4 (€ 2.000), O-5 – O-10 (€ 2.200).
- Al limite, senza familiari: W-5 e O-5 – O-10 (tetto € 1.980; 2.000 − 1.980 = € 20, +1,0%).
- Nessuna fascia senza familiari è dentro il tetto (massimo € 1.980).
- Rispetto alla specifica (E9/W3/O4 con familiari e superiori) compare anche W-4, verificato il 27/12/2026 con tetto € 2.000.

I test controllano anche le soglie (+5% esatto = al limite; +5% e un centesimo = fuori), che ogni grado compaia una sola volta, l'assenza dei termini «free valuation» e «valutazione gratuita», i soli riferimenti esterni ammessi e la dimensione sotto i 100 KB.

## Aggiornamento semestrale dei valori DTMO

Il DTMO aggiorna l'OHA in genere due volte l'anno; il valore in dollari cambia anche col cambio, mentre i tetti sono espressi in euro.

1. Apri l'OHA Rate Lookup su travel.dod.mil: Country Italy, Locality IT073, anno e mese correnti, Pay Period più recente.
2. Per **ogni** grado (E-1…E-9, W-1…W-5, O-1…O-10), con e senza familiari, annota tetto di affitto, utility mensile (tabella «MONTHLY ALLOWANCES») e MIHA.
3. Aggiorna `dati-oha-verificati.md` con i nuovi valori, la data di efficacia, la data di verifica e il ROE.
4. Nel file HTML modifica solo il blocco `<script id="oha-data">`: `effectiveDate`, `verifiedDate`, `roe`, `utility`, `miha` e i `rent` delle fasce. Se due gradi della stessa fascia hanno valori diversi, separa la fascia; un valore non verificato va con `verified: false` (la fascia sparisce dall'elenco).
5. Aggiorna le attese in `tests/casi-prova.mjs` e i casi di prova in questo README, poi esegui `node tests/casi-prova.mjs`.
6. Commit con la data di efficacia nel messaggio, poi nuovo link GitHack con il nuovo hash.

Verifica anche, a ogni aggiornamento, che la pagina Private Rental di USAG Italy non abbia cambiato le regole su provvigione, deposito e MIHA.

## Limiti noti

- Strumento indicativo: non sostituisce la conferma dell'Housing Office USAG Italy, che deve ispezionare e approvare l'immobile prima della firma.
- Le spese condominiali sono mostrate a parte: i dati non dicono se l'OHA le copra.
- Il deposito non è indicato come rimborsabile, perché la fonte non lo dice.
- Il rimborso della provvigione vale per i militari; i civili devono verificare con il CPAC.
- Il MIHA è mostrato come importo DTMO per IT073; il diritto ai due MIHA (Miscellaneous e Rent) va verificato con l'Housing Office.
- I font Montserrat e Open Sans arrivano da Google Fonts, come nelle altre utility (DESIGN-COMUNE v2). Offline la pagina funziona con i font di sistema. Questo modifica il criterio della specifica «nessun riferimento esterno», su decisione di Marco del 27/12/2026. Il caricamento dei font comunica a Google l'indirizzo IP del visitatore; nessun dato inserito nel form viene trasmesso.
- La lingua predefinita è l'inglese, non quella del browser.

## Pubblicazione (solo dopo l'approvazione di Marco)

Il repository oggi è solo locale. Quando Marco approva:

1. Crea il repository GitHub dedicato e fai il push di `main`.
2. Prendi l'hash del commit da pubblicare: `git rev-parse HEAD`.
3. Link GitHack in forma rawcdn, sempre con l'hash e mai con il nome del ramo:
   `https://rawcdn.githack.com/<utente>/<repository>/<hash-commit>/oha-fit-checker.html`
   Per l'italiano: aggiungi `?lang=it`.
4. Nel sito, incorpora l'URL in un iframe. La pagina aggiunge la classe `embedded` (nasconde marchio e titolo) e invia l'altezza con `postMessage({source:'gb-calcolatore', type:'height', height})`, come le altre utility.
5. A ogni aggiornamento dei dati, nuovo commit → nuovo hash → nuovo link.

## File

- `oha-fit-checker.html` — l'utility (dati, logica, testi EN/IT, interfaccia).
- `dati-oha-verificati.md` — valori verificati alla fonte DTMO e regole USAG.
- `tests/casi-prova.mjs` — verifica automatica dei casi di prova (`node tests/casi-prova.mjs`).
- `DESIGN.md` — token e scelte grafiche (DESIGN-COMUNE v2).
- `SPEC-CLI.md` — specifica del progetto.
