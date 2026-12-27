# DESIGN — OHA Fit Checker

Guida di progetto: **Impeccable** (unica guida; nessun'altra skill decide la direzione).
Modalità: **Operate** — il visitatore completa un calcolo; leggibilità e precisione prima dell'espressione.

## Direzione
- Strumento sobrio di un'agenzia di fascia alta: nessun volto, nessuna immagine, nessun superlativo, nessuna urgenza.
- Il verdetto è il centro della pagina: un riquadro colorato per stato, con frase completa e importi.
- Lato proprietario in modalità commutabile sulla stessa pagina.

## Palette (token in `:root`)
- Fondo grigio pietra `#eef1ef`, superfici `#fbfcfb`, inchiostro `#1d2321`.
- Accento verde scuro `#23443b` (commutatori, chiusura con contatti, selezione testo, focus).
- Stati: dentro `#2f5d46` su `#e8f0ea`; al limite `#7a5210` su `#f6ecd8`; fuori `#8a2f22` su `#f6e3df`.
- Il fondo crema iniziale è stato sostituito dopo il controllo automatico Impeccable (antipattern «cream palette»).

## Tipografia
- Titoli: serif di sistema (Iowan Old Style / Palatino / Georgia). Testo: sans di sistema. Cifre tabulari ovunque.
- Scelta imposta dalla specifica (file unico offline, nessun font esterno, < 100 KB): in conflitto con la regola Impeccable sul self-hosting di un carattere proprio per le pagine «own-world»; qui prevale la specifica, trattandosi di uno strumento in modalità Operate.

## Valori
- Spaziatura chiusa: 4 / 8 / 12 / 16 / 24 / 32 / 48 px.
- Raggi: 6 (focus), 10 (campi, riquadri interni), 14 (pannelli), pillola solo per i commutatori.
- Movimento: solo transizioni di colore 180 ms `cubic-bezier(.16,1,.3,1)`; nessuna animazione d'ingresso; disattivate con `prefers-reduced-motion`.
- Obiettivi di tocco ≥ 44 px su campi, scelte e pulsante contatti.

## Stati gestiti
Vuoto (nessun canone), errore (importo negativo), dentro, al limite, fuori, utenze assenti/presenti, agenzia/homes.mil, nessuna fascia raggiungibile.
