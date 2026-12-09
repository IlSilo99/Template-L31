'use strict';

let datasetGlobal = null;
let linguaCorrente = 'it';
let chartInstances = [];

const traduzioni = {
  it: {
    skip: 'Vai al contenuto',
    disclaimer: '<strong>Nota didattica:</strong> Prototipo realizzato per finalità accademiche (Project Work L-31). Non costituisce il sito ufficiale di La Piemontina.',
    nav_azienda: 'Azienda',
    nav_sintesi: 'Indicatori 2025',
    nav_grafici: 'Andamento 2022–2025',
    nav_metodo: 'Metodo e fonti',
    nav_download: 'Report',
    hero_title: 'Dashboard Interattiva degli Indicatori ESG – La Piemontina',
    hero_desc: '“La Piemontina” è un’azienda vitivinicola con sede a Sizzano (NO), nell’Alto Piemonte, con una superficie complessiva di circa 80 ettari (di cui circa 21 ettari vitati) e cantina inaugurata nel 2022. Questa piattaforma dimostrativa rende consultabili in modo trasparente e accessibile indicatori ESG simulati per il quadriennio 2022–2025.',
    meta_sede_lbl: 'Sede:',
    meta_sup_lbl: 'Superficie:',
    meta_std_lbl: 'Framework:',
    sintesi_title: 'Indicatori chiave – Esercizio 2025',
    sintesi_sub: 'Valori dell’ultimo esercizio e variazione percentuale rispetto al 2024.',
    grafici_title: 'Andamento pluriennale (2022–2025)',
    grafici_sub: 'Filtra per pilastro ESG o seleziona un singolo esercizio per esplorare i dati e le tabelle accessibili.',
    lbl_pilastro: 'Pilastro ESG:',
    opt_tutti: 'Tutti i pilastri',
    opt_amb: 'Ambientale (E)',
    opt_soc: 'Sociale (S)',
    opt_gov: 'Governance (G)',
    lbl_anno: 'Esercizio (per grafici a ciambella):',
    metodo_title: 'Nota metodologica e fonti dei dati',
    metodo_p1: 'Non essendo disponibile una serie annuale di dati ESG ufficiali e verificabili, i valori quantitativi 2022–2025 costituiscono un dataset prototipale simulato a fini esclusivamente didattici, calibrato sulle informazioni pubbliche dichiarate sul sito istituzionale (lapiemontina.com/azienda/).',
    metodo_p2: '<strong>Principi adottati:</strong> materialità (GRI 13 e VSME), comparabilità sul quadriennio, verificabilità tramite rimando alla pagina del report e accessibilità WCAG 2.2 AA (tabelle dati affiancate a ogni grafico su Canvas).',
    esclusi_title: 'Indicatori esclusi dal confronto',
    download_title: 'Download Report di Sostenibilità Prototipali (PDF)',
    download_sub: 'Consulta o scarica i documenti PDF prototipali predisposti per dimostrare la funzione di consultazione e download:',
    footer_text: 'Project Work – Corso di Laurea in Informatica per le Aziende Digitali (L-31) | Università Telematica Pegaso.',
    footer_note: 'Dati a scopo didattico ispirati a La Piemontina (Sizzano, NO). Nessun cookie o tracciamento utilizzato.',
    pilastri: {
      ambientale: 'Ambientale',
      sociale: 'Sociale',
      governance: 'Governance'
    },
    miglioramento: 'in miglioramento',
    peggioramento: 'in peggioramento',
    invariato: 'invariato',
    non_disp: 'dato non disponibile',
    fonte_lbl: 'Fonte: Report',
    pag_lbl: 'pag.',
    mostra_tabella: 'Mostra tabella dati',
    nascondi_tabella: 'Nascondi tabella dati',
    col_anno: 'Esercizio',
    col_valore: 'Valore',
    quota_raggiunta: 'Quota raggiunta',
    quota_residua: 'Quota residua',
    scarica_pdf: 'Scarica PDF',
    errore_dati: 'Impossibile caricare il file dei dati JSON. Se stai aprendo il file HTML direttamente dal disco, utilizza un server locale (es. Live Server) oppure consulta i report PDF nella sezione Download qui sotto.'
  },
  en: {
    skip: 'Skip to content',
    disclaimer: '<strong>Academic notice:</strong> Prototype developed for academic purposes (Project Work L-31). This is not the official website of La Piemontina.',
    nav_azienda: 'Company',
    nav_sintesi: '2025 Indicators',
    nav_grafici: '2022–2025 Trends',
    nav_metodo: 'Method & Sources',
    nav_download: 'Reports',
    hero_title: 'Interactive ESG Indicators Dashboard – La Piemontina',
    hero_desc: '“La Piemontina” is a winery based in Sizzano (NO), Alto Piemonte, covering a total area of about 80 hectares (including around 21 hectares of vineyards), with its winery inaugurated in 2022. This prototype platform provides transparent and accessible consultation of simulated ESG indicators for 2022–2025.',
    meta_sede_lbl: 'Location:',
    meta_sup_lbl: 'Area:',
    meta_std_lbl: 'Frameworks:',
    sintesi_title: 'Key Indicators – FY 2025',
    sintesi_sub: 'Latest financial year values and percentage change compared to 2024.',
    grafici_title: 'Multi-Year Trend (2022–2025)',
    grafici_sub: 'Filter by ESG pillar or select a single financial year to explore charts and accessible data tables.',
    lbl_pilastro: 'ESG Pillar:',
    opt_tutti: 'All pillars',
    opt_amb: 'Environmental (E)',
    opt_soc: 'Social (S)',
    opt_gov: 'Governance (G)',
    lbl_anno: 'Financial Year (for doughnut charts):',
    metodo_title: 'Methodological Note and Data Sources',
    metodo_p1: 'Since no official, verifiable annual series of ESG data is publicly available, the 2022–2025 quantitative values form a simulated prototype dataset created solely for educational purposes, calibrated on public information from the official website (lapiemontina.com/azienda/).',
    metodo_p2: '<strong>Core principles:</strong> materiality (GRI 13 and VSME), four-year comparability, verifiability via direct report page references, and WCAG 2.2 AA accessibility (data tables paired with every Canvas chart).',
    esclusi_title: 'Indicators Excluded from Comparison',
    download_title: 'Download Prototype Sustainability Reports (PDF)',
    download_sub: 'Consult or download the prototype PDF documents prepared to demonstrate the consultation and download feature:',
    footer_text: 'Project Work – BSc in Computer Science for Digital Enterprises (L-31) | Pegaso Digital University.',
    footer_note: 'Educational dataset inspired by La Piemontina (Sizzano, NO). No cookies or tracking used.',
    pilastri: {
      ambientale: 'Environmental',
      sociale: 'Social',
      governance: 'Governance'
    },
    miglioramento: 'improving',
    peggioramento: 'worsening',
    invariato: 'unchanged',
    non_disp: 'data not available',
    fonte_lbl: 'Source: Report',
    pag_lbl: 'p.',
    mostra_tabella: 'Show data table',
    nascondi_tabella: 'Hide data table',
    col_anno: 'Year',
    col_valore: 'Value',
    quota_raggiunta: 'Achieved share',
    quota_residua: 'Remaining share',
    scarica_pdf: 'Download PDF',
    errore_dati: 'Unable to load the JSON data file. If opening HTML directly from disk, please use a local server (e.g. VS Code Live Server) or download the PDF reports below.'
  }
};

/* Funzioni principali descritte nella Figura 3 della tesi */
async function caricaDati(url) {
  const risposta = await fetch(url);
  if (!risposta.ok) throw new Error('Dati non disponibili: ' + risposta.status);
  return risposta.json();
}

function filtra(dati, pilastro) {
  return pilastro === 'tutti'
    ? dati.indicatori
    : dati.indicatori.filter(i => i.pilastro === pilastro);
}

function variazione(ind, annoA, annoB) {
  const a = ind.valori[annoA];
  const b = ind.valori[annoB];
  if (a === undefined || b === undefined || a === 0) return null;
  const pct = ((b - a) / a) * 100;
  const favorevole = pct === 0
    ? null
    : (ind.meglio === 'giu' ? pct < 0 : pct > 0);
  return { pct: Math.round(pct * 10) / 10, favorevole };
}

function formattaNumero(val) {
  if (val === undefined || val === null) return traduzioni[linguaCorrente].non_disp;
  return Number(val).toLocaleString(linguaCorrente === 'it' ? 'it-IT' : 'en-US');
}

function aggiornaTestiStatici() {
  const t = traduzioni[linguaCorrente];
  document.documentElement.lang = linguaCorrente;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      el.innerHTML = t[key];
    }
  });
  const langBtn = document.getElementById('lang-toggle');
  langBtn.textContent = linguaCorrente === 'it' ? 'EN' : 'IT';
  langBtn.setAttribute('aria-label', linguaCorrente === 'it' ? 'Switch to English' : 'Passa all’italiano');
}

function renderKPI() {
  const grid = document.getElementById('kpi-grid');
  grid.innerHTML = '';
  const t = traduzioni[linguaCorrente];

  datasetGlobal.indicatori.forEach(ind => {
    const val2025 = ind.valori['2025'];
    const varCalc = variazione(ind, '2024', '2025');

    let badgeClass = 'trend-neutral';
    let badgeText = '• ' + t.invariato;
    if (varCalc !== null) {
      const segno = varCalc.pct > 0 ? '+' : '';
      const freccia = varCalc.pct > 0 ? '↑' : (varCalc.pct < 0 ? '↓' : '→');
      if (varCalc.favorevole === true) {
        badgeClass = 'trend-good';
        badgeText = `${freccia} ${segno}${varCalc.pct}% (${t.miglioramento})`;
      } else if (varCalc.favorevole === false) {
        badgeClass = 'trend-bad';
        badgeText = `${freccia} ${segno}${varCalc.pct}% (${t.peggioramento})`;
      } else {
        badgeText = `→ 0% (${t.invariato})`;
      }
    }

    const card = document.createElement('article');
    card.className = 'kpi-card';
    card.innerHTML = `
      <div>
        <span class="kpi-pillar">${t.pilastri[ind.pilastro]}</span>
        <h3 class="kpi-title">${ind.nome[linguaCorrente]}</h3>
        <div>
          <span class="kpi-value">${formattaNumero(val2025)}</span>
          <span class="kpi-unit">${ind.unita}</span>
        </div>
        <div class="trend-badge ${badgeClass}">${badgeText}</div>
      </div>
      <div class="kpi-source">
        ${t.fonte_lbl} ${ind.fonte.anno}, ${t.pag_lbl} ${ind.fonte.pagina}
      </div>
    `;
    grid.appendChild(card);
  });
}

function renderGrafici() {
  chartInstances.forEach(c => c.destroy());
  chartInstances = [];

  const grid = document.getElementById('charts-grid');
  grid.innerHTML = '';
  const t = traduzioni[linguaCorrente];
  const pilastroScelto = document.getElementById('filtro-pilastro').value;
  const annoScelto = document.getElementById('filtro-anno').value;
  const lista = filtra(datasetGlobal, pilastroScelto);
  const anni = ['2022', '2023', '2024', '2025'];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  lista.forEach((ind, index) => {
    const card = document.createElement('article');
    card.className = 'chart-card';
    const canvasId = `chart-${ind.id}`;
    const tableId = `table-${ind.id}`;

    const val2022 = ind.valori['2022'];
    const val2025 = ind.valori['2025'];
    const varQuadriennio = variazione(ind, '2022', '2025');
    const sintesiTesto = linguaCorrente === 'it'
      ? `Dal 2022 al 2025 l'indicatore passa da ${formattaNumero(val2022)} ${ind.unita} a ${formattaNumero(val2025)} ${ind.unita} (${varQuadriennio && varQuadriennio.pct > 0 ? '+' : ''}${varQuadriennio ? varQuadriennio.pct : 0}%).`
      : `From 2022 to 2025 the indicator changes from ${formattaNumero(val2022)} ${ind.unita} to ${formattaNumero(val2025)} ${ind.unita} (${varQuadriennio && varQuadriennio.pct > 0 ? '+' : ''}${varQuadriennio ? varQuadriennio.pct : 0}%).`;

    const rowsHtml = anni.map(a => `
      <tr>
        <td>${a}</td>
        <td>${formattaNumero(ind.valori[a])} ${ind.unita}</td>
      </tr>
    `).join('');

    card.innerHTML = `
      <span class="kpi-pillar">${t.pilastri[ind.pilastro]}</span>
      <h3>${ind.nome[linguaCorrente]}</h3>
      <p class="chart-desc">${ind.descrizione[linguaCorrente]}</p>
      <div class="canvas-wrapper">
        <canvas id="${canvasId}" role="img" aria-label="${ind.nome[linguaCorrente]}"></canvas>
      </div>
      <p class="chart-summary">${sintesiTesto}</p>
      <button type="button" class="table-toggle-btn" aria-expanded="false" aria-controls="${tableId}">
        ${t.mostra_tabella}
      </button>
      <div id="${tableId}" class="data-table-wrap" hidden>
        <table class="accessible-table">
          <thead>
            <tr>
              <th>${t.col_anno}</th>
              <th>${t.col_valore} (${ind.unita})</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;

    grid.appendChild(card);

    const toggleBtn = card.querySelector('.table-toggle-btn');
    const tableWrap = card.querySelector('.data-table-wrap');
    toggleBtn.addEventListener('click', () => {
      const isHidden = tableWrap.hasAttribute('hidden');
      if (isHidden) {
        tableWrap.removeAttribute('hidden');
        toggleBtn.setAttribute('aria-expanded', 'true');
        toggleBtn.textContent = t.nascondi_tabella;
      } else {
        tableWrap.setAttribute('hidden', '');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.textContent = t.mostra_tabella;
      }
    });

    const ctx = document.getElementById(canvasId).getContext('2d');
    if (typeof Chart !== 'undefined') {
      if (ind.grafico === 'doughnut') {
        const v = Number(ind.valori[annoScelto] || 0);
        const resto = Math.max(0, 100 - v);
        chartInstances.push(new Chart(ctx, {
          type: 'doughnut',
          data: {
            labels: [`${t.quota_raggiunta} (${annoScelto})`, t.quota_residua],
            datasets: [{
              data: [v, resto],
              backgroundColor: ['#1f4d36', '#d9d4c7'],
              borderWidth: 1
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: reduceMotion ? false : undefined,
            plugins: {
              legend: { position: 'bottom' }
            }
          }
        }));
      } else {
        chartInstances.push(new Chart(ctx, {
          type: 'bar',
          data: {
            labels: anni,
            datasets: [{
              label: `${ind.nome[linguaCorrente]} (${ind.unita})`,
              data: anni.map(a => ind.valori[a]),
              backgroundColor: ['#4a7c59', '#386641', '#2b5434', '#1f4d36'],
              borderRadius: 6
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: reduceMotion ? false : undefined,
            plugins: {
              legend: { display: false }
            },
            scales: {
              y: { beginAtZero: true }
            }
          }
        }));
      }
    }
  });
}

function renderMetodoEDownload() {
  const t = traduzioni[linguaCorrente];
  const exclList = document.getElementById('excluded-list');
  exclList.innerHTML = '';
  datasetGlobal.indicatori_esclusi.forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${item.nome[linguaCorrente]}:</strong> ${item.motivo[linguaCorrente]}`;
    exclList.appendChild(li);
  });

  const dlGrid = document.getElementById('download-grid');
  dlGrid.innerHTML = '';
  datasetGlobal.report.forEach(rep => {
    const card = document.createElement('div');
    card.className = 'download-card';
    card.innerHTML = `
      <div>
        <strong>Report ESG ${rep.anno}</strong>
        <div style="font-size:0.85rem; color:#47524c;">PDF (${rep.pagine} ${t.pag_lbl})</div>
      </div>
      <a href="${rep.file}" download class="download-btn">${t.scarica_pdf} ${rep.anno}</a>
    `;
    dlGrid.appendChild(card);
  });
}

function renderTutto() {
  aggiornaTestiStatici();
  if (!datasetGlobal) return;
  renderKPI();
  renderGrafici();
  renderMetodoEDownload();
}

document.addEventListener('DOMContentLoaded', async () => {
  document.getElementById('lang-toggle').addEventListener('click', () => {
    linguaCorrente = linguaCorrente === 'it' ? 'en' : 'it';
    renderTutto();
  });

  document.getElementById('filtro-pilastro').addEventListener('change', renderGrafici);
  document.getElementById('filtro-anno').addEventListener('change', renderGrafici);

  try {
    datasetGlobal = await caricaDati('esg-data.json');
    renderTutto();
  } catch (err) {
    console.error(err);
    const kpiGrid = document.getElementById('kpi-grid');
    kpiGrid.innerHTML = `<div class="error-box">${traduzioni[linguaCorrente].errore_dati}</div>`;
  }
});
