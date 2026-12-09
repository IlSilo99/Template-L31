# Dashboard ESG – La Piemontina (2022–2025)

Prototipo di dashboard web interattiva realizzata per il Project Work universitario (**Corso di Laurea in Informatica per le Aziende Digitali L-31** – Università Telematica Pegaso, Tema 3 – Traccia 17).

> **Nota metodologica:** I valori quantitativi del quadriennio 2022–2025 e i documenti PDF scaricabili costituiscono un dataset e materiali **prototipali simulati a scopo esclusivamente didattico**, calibrati sulle informazioni pubbliche disponibili sul sito istituzionale dell’azienda ([lapiemontina.com/azienda/](https://lapiemontina.com/azienda/)). Non rappresentano bilanci di sostenibilità ufficiali né misurazioni effettive di *La Piemontina*.

## Demo online
La pagina web pubblicata tramite GitHub Pages è consultabile all’indirizzo:  
👉 **https://ilsilo99.github.io/Template-L31/**

## Struttura del repository
Tutti i file sorgente e i materiali del progetto sono collocati nella directory principale (*root*) del repository per consentirne la pubblicazione diretta su GitHub Pages e un'immediata consultazione:

- **`index.html`** *(HTML5)*: struttura semantica della pagina con supporto bilingue IT/EN, collegamenti interni e navigazione accessibile da tastiera (`skip-link`, attributi ARIA).
- **`style.css`** *(CSS3)*: foglio di stile responsive (CSS Grid e Flexbox) con palette definita tramite variabili CSS, rapporti di contrasto conformi alle WCAG 2.2 AA, focus visivo dedicato e supporto `prefers-reduced-motion`.
- **`app.js`** *(JavaScript)*: caricamento asincrono del dataset JSON (`fetch`), filtri per pilastro ESG ed esercizio, calcolo delle variazioni percentuali, selettore di lingua IT/EN e rendering dei grafici tramite Chart.js affiancati da tabelle dati accessibili.
- **`esg-data.json`** *(JSON)*: dataset prototipale strutturato contenente i quattro indicatori ESG simulati per il periodo 2022–2025, le note metodologiche e i metadati dei report.
- **`report-sostenibilita-2022.pdf` … `report-sostenibilita-2025.pdf`** *(PDF)*: documenti prototipali predisposti per dimostrare la funzionalità di download nella sezione conclusiva della pagina.

## Avvio in locale
Poiché l’applicazione carica `esg-data.json` tramite `fetch()`, per testarla in locale è necessario servirla tramite un server HTTP locale (ad esempio l’estensione **Live Server** di Visual Studio Code oppure `python3 -m http.server`) ed evitare l’apertura diretta tramite protocollo `file://`.
