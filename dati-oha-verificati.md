# Dati OHA Vicenza (IT073) — verificati alla fonte ufficiale DTMO

Verifica eseguita il 26 dicembre 2026 sullo strumento OHA Rate Lookup del Defense Travel Management Office (travel.dod.mil), con Country = Italy, Locality = ITALY – VICENZA (INCL LONGARE) – IT073, Year 2026, Month December, Pay Period 16th.
Parametri comuni mostrati dallo strumento: data di efficacia 16/12/2026, tasso di cambio (ROE) 0,9079, climate code 2. Valori in euro (valuta locale); tra parentesi l'equivalente in dollari mostrato dallo strumento.

## Con familiari (with dependents)

| Fascia | Tetto affitto mensile | Utility mensile | MIHA una tantum |
|---|---|---|---|
| E1–E4 | € 1.450 ($ 1.597,09) | € 1.404 ($ 1.546,43) | € 688 ($ 757,79) |
| E5–E8 | € 1.600 ($ 1.762,31) | € 1.404 | € 688 |
| E9 | € 2.000 ($ 2.202,89) | € 1.404 | € 688 |
| W1 | € 1.600 | € 1.404 | € 688 |
| W3 | € 2.000 | € 1.404 | € 688 |
| W5 | € 2.200 ($ 2.423,17) | € 1.404 | € 688 |
| O1–O3 | € 1.600 ($ 1.762,31) | € 1.404 | € 688 |
| O4 | € 2.000 ($ 2.202,89) | € 1.404 | € 688 |
| O5 e superiori | € 2.200 ($ 2.423,17) | € 1.404 | € 688 |

Verificati direttamente gli estremi di fascia (E-1/E-4, E-5/E-8, O-1/O-3, O-5/O-10) e W-1, W-3, W-5. W-2 e W-4 non verificati singolarmente: in costruzione vanno trattati per interpolazione di fascia solo se la CLI li conferma sullo strumento, altrimenti vanno esclusi o marcati.

## Senza familiari (without dependents)

| Fascia | Tetto affitto mensile | Utility mensile | MIHA una tantum |
|---|---|---|---|
| E1–E4 | € 1.305 ($ 1.437,38) | € 1.053 ($ 1.159,82) | € 688 |
| E5–E8 | € 1.440 ($ 1.586,08) | € 1.053 | € 688 |
| E9 | € 1.800 ($ 1.982,60) | € 1.053 | € 688 |
| W1 | € 1.440 | € 1.053 | € 688 |
| W5 | € 1.980 ($ 2.180,85) | € 1.053 | € 688 |
| O1–O3 | € 1.440 ($ 1.586,08) | € 1.053 | € 688 |
| O4 | € 1.800 ($ 1.982,60) | € 1.053 | € 688 |
| O5 e superiori | € 1.980 ($ 2.180,85) | € 1.053 | € 688 |

Regolarità osservata su tutte le coppie verificate: affitto senza familiari = 90% del valore con familiari; utility senza familiari € 1.053 contro € 1.404. Verificati direttamente E-1, E-5, E-9, W-1, W-5, O-1, O-4, O-5, O-10.

## Regole di contesto (fonte USAG Italy, pagina Private Rental, ultima modifica 7 giugno 2025)

- Tramite homes.mil non si applicano provvigioni («No realtor fees will be applied»).
- Tramite agenzia: i militari hanno diritto al rimborso di tutte le provvigioni, di norma un mese di canone + 22% di IVA; i civili devono verificare le opzioni con il CPAC.
- Processo: Private Rental Brief all'Housing Office prima della ricerca, firma del contratto presso l'Housing con Lease Counselor bilingue, ispezione preliminare dell'immobile prima della data di efficacia, deposito cauzionale di norma pari a un mese di canone.
- Esistono due MIHA: MIHA/Miscellaneous e MIHA/Rent (quest'ultimo per le spese fisse una tantum legate all'affitto). L'OHA varia mensilmente con il tasso di cambio.
- Approvazione dell'immobile da parte dell'Housing Office prima della firma (confermato anche dalla guida Stars and Stripes Europe, 16 aprile 2026).

## Avvertenze d'uso nei dati

I valori sono quelli efficaci al 16 dicembre 2026 e cambiano con gli aggiornamenti DTMO (in genere due volte l'anno) e con il cambio. Ogni file dati nel repository deve riportare data di efficacia, data di verifica e fonte, e la procedura di aggiornamento deve essere documentata nel README.

## Integrazione del 27 dicembre 2026 — gradi Warrant, utility e MIHA

Verifica di Marco Giuliato sullo strumento OHA Rate Lookup DTMO, stessi parametri (IT073, efficacia 16/12/2026). Valori verificati singolarmente per ogni grado:

| Grado | Tetto con familiari | Tetto senza familiari |
|---|---|---|
| W-2 | € 1.600 | € 1.440 |
| W-3 | € 2.000 | € 1.800 |
| W-4 | € 2.000 | € 1.800 |

- Utility € 1.404 (con familiari) e € 1.053 (senza familiari): confermate come importi MENSILI (tabella «MONTHLY ALLOWANCES» dello strumento).
- MIHA € 688: confermato in tutte le combinazioni di grado e stato familiare.
- Con questa integrazione tutti i gradi W-1…W-5 sono verificati, con e senza familiari.
