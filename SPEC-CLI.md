# Specifica CLI Perplexity — Progetto 1: OHA Fit Checker (EN + IT)

Priorità assoluta, decisa da Marco il 26 dicembre 2026. Nessun credito va speso prima del piano: la CLI restituisce prima piano, file da creare, rischi e criteri di accettazione, e si ferma se il piano supera il tetto.

## Regole comuni (valgono per tutti e tre i progetti)

- Lavora solo nel repository locale di questo progetto, con commit Git a ogni passo completato. Il prodotto finale è un singolo file HTML autonomo (HTML/CSS/JS inline, calcolo interamente nel browser del visitatore, nessun dato inviato a server), sullo stesso modello delle utility già pubblicate dall'agenzia: repository GitHub dedicato e pubblicazione tramite GitHack in forma rawcdn con hash di commit, mai nome di ramo.
- Dati solo da fonti allegate o citate nella specifica: nessun valore inventato, nessun coefficiente nascosto. Ogni tabella dati sta in un blocco dati separato e commentato nel file, con fonte e data di efficacia, così l'aggiornamento è una modifica puntuale.
- Tetto crediti proposto per questo progetto: 12.000. Controllo dell'uso a fine sessione; se una correzione richiede più di due tentativi sullo stesso difetto, fermati e spiega il blocco.
- Nessuna credenziale nel codice. Nessuna pubblicazione, nessun invio esterno: la consegna è il file nel repository, la pubblicazione avviene solo dopo l'approvazione di Marco.
- Interfaccia sobria, coerente con un'agenzia di fascia alta, utilizzabile da telefono, senza volti, senza superlativi e senza urgenze artificiali. Lingue: inglese come lingua principale dell'interfaccia e italiano completo, con commutatore EN/IT nel file stesso (le utility esistenti usano file separati; qui la scelta è un unico file bilingue, da confermare nel piano).
- Terminologia vincolante: mai «valutazione gratuita»; dove serve, «valutazione riservata». In inglese: «private valuation», mai «free valuation».

## Obiettivo

Un calcolatore rivolto al personale USA di Caserma Ederle e Del Din (e, in italiano, ai proprietari di Vicenza che affittano a quel personale) che risponde a una domanda sola: questo affitto sta dentro il tuo OHA, e quanto ti costa davvero entrare in questa casa?

## Dati (allegati in questo repository)

File `dati-oha-verificati.md`: tetti di affitto per fascia e per stato familiare, utility allowance e MIHA verificati sullo strumento ufficiale DTMO il 26 dicembre 2026 (efficacia 16/12/2026, località IT073 Vicenza incl. Longare), più le regole USAG Italy su provvigione e processo Housing. Sono gli unici valori OHA ammessi. Le fasce W-2 e W-4, non verificate singolarmente, vanno gestite solo se il piano propone una regola di fascia documentata; in caso contrario l'elenco gradi mostra le sole fasce verificate.

## Funzioni richieste

1. Input lato militare: grado (elenco per fasce E, W, O), con/senza familiari, canone mensile richiesto dal proprietario, spese condominiali mensili se note, deposito richiesto in mensilità.
2. Output principale: verdetto chiaro in tre stati — dentro il tetto (canone ≤ rent cap), al limite (entro il 5% sopra, con l'importo esatto fuori tetto a carico del militare), fuori tetto (importo mensile e annuo a carico). L'OHA rimborsa il canone effettivo fino al tetto: il messaggio deve dirlo in questa forma, senza promettere rimborsi.
3. Budget mensile completo: canone, più utility stimate confrontate con l'utility allowance (lo scostamento resta visibile, non nascosto), totale mensile indicativo.
4. Costi di ingresso una tantum: deposito, provvigione di agenzia (un mese di canone + 22% IVA, con nota sul rimborso per i militari e sul MIHA/Rent), MIHA a confronto; totale da anticipare e quota potenzialmente rimborsabile mostrati separatamente, senza sommarli in un unico numero fuorviante.
5. Input lato proprietario (stessa pagina, sezione separata o modalità commutabile): canone che il proprietario intende chiedere → fascia di grado per cui l'immobile risulta «OHA-fit», espressa come fasce raggiungibili, non come promessa di assegnazione.
6. Avvertenze sempre visibili: valori OHA efficaci al 16/12/2026 e soggetti ad aggiornamento DTMO e al cambio; l'immobile deve essere ispezionato e approvato dall'Housing Office USAG Italy prima della firma; tramite homes.mil non si applicano provvigioni; questo strumento è indicativo e non sostituisce la conferma dell'Housing Office.
7. Chiusura con invito sobrio a contattare l'agenzia per immobili verificati nella zona di Vicenza e Longare, con collegamento alla pagina contatti del sito (URL da costante in testa al file, modificabile senza toccare la logica).

## Criteri di accettazione

- Tre casi di prova documentati nel README: E-5 con familiari e canone € 1.500 (dentro), O-3 senza familiari e canone € 1.600 (fuori, con scostamento corretto: tetto € 1.440), proprietario con canone € 2.000 (fasce E9/W3/O4 con familiari e superiori).
- Ogni numero mostrato è riconducibile alla tabella in `dati-oha-verificati.md`; i calcoli di scostamento sono verificati a mano sui tre casi.
- Versione inglese e italiana complete e coerenti nei numeri; nessuna occorrenza di «free valuation» o «valutazione gratuita».
- File unico funzionante offline, nessun riferimento esterno (font, librerie o immagini da CDN), dimensioni in linea con le utility esistenti (sotto i 100 KB).
- README con: fonte e data dei dati, procedura di aggiornamento semestrale dei valori DTMO, limiti noti, istruzioni di pubblicazione GitHack con hash di commit.
