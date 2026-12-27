# DESIGN — OHA Fit Checker (v2)

Linea grafica: **DESIGN-COMUNE.md v2** delle utility Giuliato&Battistin, ricavata da
`Adeguamento_ISTAT_canone.html` (decisione di Marco del 27/12/2026, sostituisce la v1).
Guida di progetto: Impeccable, solo per controlli e stati; la direzione visiva è fissata da DESIGN-COMUNE v2, che prevale.

## Token (`:root`)
| Ruolo | Valore |
|---|---|
| Sfondo pagina | `--bg #2C3E50` |
| Pannello del form | `--deep #0D1F31`, bordo `rgba(255,255,255,.16)`, ombra `0 18px 40px -18px rgba(0,0,0,.55)` |
| Foglio dei risultati | `--sheet #FFFFFF`, testo `#2C3E50`, secondario `#56677A`, righe `#DCE1E6`, riquadri `#F4F6F8` |
| Bottone primario | `--teal #0F766E`, hover `#115E59` |
| Accento (focus, radio, selezione) | `--mint #32D296`, focus `0 0 0 3px rgba(50,210,150,.35)` |
| Errori | `#E74C3C` (bordi), `#FF9B8F` (testo su scuro) |
| Stati del verdetto (sul foglio) | dentro `#115E59` su `#E6F4F1`; al limite `#8A5A00` su `#FBF1DC`; fuori `#B03A2E` su `#FBE9E7` |

Gli stati del verdetto sono l'unica aggiunta alla palette comune: servono tre colori semantici che le utility precedenti non avevano.

## Tipografia
- Montserrat 600/700 per marchio, titoli, legende, etichette e importi; Open Sans 400/600/700 per il testo.
- Caricati da Google Fonts come nelle pagine precedenti, con riserva su font di sistema (`Helvetica Neue`, `system-ui`) se offline.
- Cifre tabulari su tutti gli importi.

## Misure
- Spaziature: 8 / 16 / 24 / 32 / 48 px.
- Raggi: 16 px pannelli, 10 px campi e riquadri, pillola per bottoni e commutatori.
- Contenitore: 960 px.
- Obiettivi di tocco ≥ 44 px (scelte), 48 px (bottone).
- Movimento: transizioni di colore 0,2 s e sollevamento di 1 px del bottone, `cubic-bezier(.22,1,.36,1)`; disattivati con `prefers-reduced-motion`.

## Struttura
1. Intestazione centrata: marchio (Giuliato&Battistin), H1, sottotitolo, commutatori lingua e modalità.
2. Form su pannello scuro, due sezioni affiancate (si impilano sotto i 600 px).
3. Risultati su foglio bianco, aggiornati a ogni variazione: verdetto, budget mensile, costi di ingresso.
4. Avvertenze sempre visibili, chiusura con bottone primario verso la pagina contatti, piede con fonte dei dati.

## Incorporamento nel sito
- Classe `embedded` su `<html>` quando la pagina è in iframe: nasconde marchio e H1.
- Altezza inviata al sito con `postMessage({source:'gb-calcolatore', type:'height', height})` a ogni variazione (ResizeObserver, input, clic).

## Regole messe da parte, su indicazione esplicita di Marco
- Impeccable vieta l'eyebrow sopra il titolo: il marchio sopra l'H1 resta, perché fa parte della linea comune.
- La specifica chiedeva nessun riferimento esterno e funzionamento offline: i font arrivano da Google Fonts; offline la pagina funziona con i font di sistema.

## Stati gestiti
Vuoto, errore (importo negativo), dentro, al limite, fuori, utenze assenti/presenti, agenzia/homes.mil, nessuna fascia raggiungibile.
