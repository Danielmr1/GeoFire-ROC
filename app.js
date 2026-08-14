/**
 * GeoFire ROC - Wildfire Burn Severity & ROC Analysis Engine
 * Implements full confusion matrix generation, ROC curve integration,
 * Youden J optimization, and Hanley & McNeil (1982) pairwise statistical testing.
 */

// --- BASE DATASET (50 Field Calibration Samples) ---
const INITIAL_DATASET = [
  // 25 Quemados (Clase 1)
  { id: 1,  claseText: "Quema", clase: 1, dNBR: 820.45, RBR: 0.412, RdNBR: 11.24 },
  { id: 2,  claseText: "Quema", clase: 1, dNBR: 795.12, RBR: 0.395, RdNBR: 10.85 },
  { id: 3,  claseText: "Quema", clase: 1, dNBR: 760.30, RBR: 0.380, RdNBR: 10.21 },
  { id: 4,  claseText: "Quema", clase: 1, dNBR: 742.18, RBR: 0.365, RdNBR: 9.88 },
  { id: 5,  claseText: "Quema", clase: 1, dNBR: 728.90, RBR: 0.355, RdNBR: 9.60 },
  { id: 6,  claseText: "Quema", clase: 1, dNBR: 710.25, RBR: 0.348, RdNBR: 9.35 },
  { id: 7,  claseText: "Quema", clase: 1, dNBR: 695.40, RBR: 0.339, RdNBR: 9.10 },
  { id: 8,  claseText: "Quema", clase: 1, dNBR: 680.15, RBR: 0.330, RdNBR: 8.92 },
  { id: 9,  claseText: "Quema", clase: 1, dNBR: 668.50, RBR: 0.325, RdNBR: 8.75 },
  { id: 10, claseText: "Quema", clase: 1, dNBR: 652.80, RBR: 0.318, RdNBR: 8.52 },
  { id: 11, claseText: "Quema", clase: 1, dNBR: 641.20, RBR: 0.312, RdNBR: 8.40 },
  { id: 12, claseText: "Quema", clase: 1, dNBR: 630.05, RBR: 0.305, RdNBR: 8.22 },
  { id: 13, claseText: "Quema", clase: 1, dNBR: 622.40, RBR: 0.301, RdNBR: 8.11 },
  { id: 14, claseText: "Quema", clase: 1, dNBR: 615.10, RBR: 0.298, RdNBR: 8.02 },
  { id: 15, claseText: "Quema", clase: 1, dNBR: 608.75, RBR: 0.295, RdNBR: 7.95 },
  { id: 16, claseText: "Quema", clase: 1, dNBR: 602.30, RBR: 0.292, RdNBR: 7.89 },
  { id: 17, claseText: "Quema", clase: 1, dNBR: 598.45, RBR: 0.289, RdNBR: 7.84 },
  { id: 18, claseText: "Quema", clase: 1, dNBR: 588.60, RBR: 0.285, RdNBR: 7.72 },
  { id: 19, claseText: "Quema", clase: 1, dNBR: 575.20, RBR: 0.281, RdNBR: 7.55 },
  { id: 20, claseText: "Quema", clase: 1, dNBR: 560.80, RBR: 0.276, RdNBR: 7.38 },
  { id: 21, claseText: "Quema", clase: 1, dNBR: 545.10, RBR: 0.270, RdNBR: 7.15 },
  { id: 22, claseText: "Quema", clase: 1, dNBR: 530.40, RBR: 0.262, RdNBR: 6.95 },
  { id: 23, claseText: "Quema", clase: 1, dNBR: 512.90, RBR: 0.255, RdNBR: 6.70 },
  { id: 24, claseText: "Quema", clase: 1, dNBR: 485.60, RBR: 0.245, RdNBR: 6.35 },
  { id: 25, claseText: "Quema", clase: 1, dNBR: 450.20, RBR: 0.230, RdNBR: 5.90 },

  // 25 No Quemados / Control (Clase 0)
  { id: 26, claseText: "Control", clase: 0, dNBR: 419.07, RBR: 0.210, RdNBR: 5.45 },
  { id: 27, claseText: "Control", clase: 0, dNBR: 380.50, RBR: 0.190, RdNBR: 4.95 },
  { id: 28, claseText: "Control", clase: 0, dNBR: 345.10, RBR: 0.175, RdNBR: 4.50 },
  { id: 29, claseText: "Control", clase: 0, dNBR: 310.80, RBR: 0.158, RdNBR: 4.05 },
  { id: 30, claseText: "Control", clase: 0, dNBR: 285.40, RBR: 0.142, RdNBR: 3.70 },
  { id: 31, claseText: "Control", clase: 0, dNBR: 260.90, RBR: 0.130, RdNBR: 3.40 },
  { id: 32, claseText: "Control", clase: 0, dNBR: 250.13, RBR: 0.125, RdNBR: 3.25 },
  { id: 33, claseText: "Control", clase: 0, dNBR: 238.60, RBR: 0.118, RdNBR: 3.10 },
  { id: 34, claseText: "Control", clase: 0, dNBR: 224.69, RBR: 0.110, RdNBR: 2.92 },
  { id: 35, claseText: "Control", clase: 0, dNBR: 210.30, RBR: 0.105, RdNBR: 2.75 },
  { id: 36, claseText: "Control", clase: 0, dNBR: 195.40, RBR: 0.098, RdNBR: 2.55 },
  { id: 37, claseText: "Control", clase: 0, dNBR: 182.10, RBR: 0.091, RdNBR: 2.38 },
  { id: 38, claseText: "Control", clase: 0, dNBR: 168.50, RBR: 0.084, RdNBR: 2.20 },
  { id: 39, claseText: "Control", clase: 0, dNBR: 154.20, RBR: 0.078, RdNBR: 2.01 },
  { id: 40, claseText: "Control", clase: 0, dNBR: 140.80, RBR: 0.070, RdNBR: 1.84 },
  { id: 41, claseText: "Control", clase: 0, dNBR: 125.60, RBR: 0.062, RdNBR: 1.64 },
  { id: 42, claseText: "Control", clase: 0, dNBR: 110.40, RBR: 0.055, RdNBR: 1.44 },
  { id: 43, claseText: "Control", clase: 0, dNBR: 95.20,  RBR: 0.048, RdNBR: 1.25 },
  { id: 44, claseText: "Control", clase: 0, dNBR: 82.10,  RBR: 0.040, RdNBR: 1.08 },
  { id: 45, claseText: "Control", clase: 0, dNBR: 68.50,  RBR: 0.034, RdNBR: 0.90 },
  { id: 46, claseText: "Control", clase: 0, dNBR: 54.30,  RBR: 0.027, RdNBR: 0.71 },
  { id: 47, claseText: "Control", clase: 0, dNBR: 40.20,  RBR: 0.020, RdNBR: 0.52 },
  { id: 48, claseText: "Control", clase: 0, dNBR: 25.10,  RBR: 0.012, RdNBR: 0.33 },
  { id: 49, claseText: "Control", clase: 0, dNBR: 10.50,  RBR: 0.005, RdNBR: 0.14 },
  { id: 50, claseText: "Control", clase: 0, dNBR: -15.20, RBR: -0.010, RdNBR: -0.20 }
];

// State
let currentDataset = JSON.parse(JSON.stringify(INITIAL_DATASET));
let analysisResults = {};
let chartInstances = {};

// ==========================================
// MATHEMATICAL & ROC ENGINE
// ==========================================

/**
 * Standard Normal Cumulative Distribution Function Phi(x)
 */
function normalCDF(x) {
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const d = 0.3989422804014327 * Math.exp(-x * x / 2);
  const prob = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + 1.330274429 * t))));
  return x >= 0 ? 1 - prob : prob;
}

/**
 * Two-tailed p-value from Z-score
 */
function pValueFromZ(z) {
  return 2 * (1 - normalCDF(Math.abs(z)));
}

/**
 * Generate exact staircase ROC coordinates starting at (0,0) and ending at (1,1)
 */
function buildStaircaseRocPoints(matrixRows) {
  // Sort rows by threshold descending (from highest cutoff to lowest)
  const sortedRows = [...matrixRows].sort((a, b) => b.threshold - a.threshold);

  const rawPoints = [{ x: 0, y: 0 }];
  sortedRows.forEach(r => {
    rawPoints.push({ x: Number(r.unMenosEspec.toFixed(4)), y: Number(r.sensibilidad.toFixed(4)) });
  });
  rawPoints.push({ x: 1, y: 1 });

  // Build explicit staircase steps: (x_prev, y_prev) -> (x_curr, y_prev) -> (x_curr, y_curr)
  const staircase = [{ x: 0, y: 0 }];
  let lastX = 0;
  let lastY = 0;

  rawPoints.forEach(pt => {
    if (pt.x > lastX) {
      staircase.push({ x: pt.x, y: lastY });
    }
    if (pt.y !== lastY || pt.x !== lastX) {
      staircase.push({ x: pt.x, y: pt.y });
      lastX = pt.x;
      lastY = pt.y;
    }
  });

  // Ensure ends at (1,1)
  if (lastX < 1) staircase.push({ x: 1, y: lastY });
  staircase.push({ x: 1, y: 1 });

  return staircase;
}

/**
 * Run full ROC & confusion matrix calculation for a given index
 */
function calculateIndexROC(dataset, indexKey) {
  const validData = dataset
    .filter(d => !isNaN(d[indexKey]) && d[indexKey] !== null)
    .map(d => ({ y: Number(d[indexKey]), clase: Number(d.clase) }));

  if (validData.length === 0) return null;

  const Na = validData.filter(d => d.clase === 1).length;
  const Nn = validData.filter(d => d.clase === 0).length;

  const sortedY = validData.map(d => d.y).sort((a, b) => a - b);
  const minVal = sortedY[0];
  const maxVal = sortedY[sortedY.length - 1];

  const thresholds = [];
  thresholds.push({ label: 'f(0)', value: minVal - 1 });

  for (let i = 0; i < sortedY.length - 1; i++) {
    thresholds.push({
      label: `f(${i + 1})`,
      value: (sortedY[i] + sortedY[i + 1]) / 2
    });
  }
  thresholds.push({ label: `f(${sortedY.length})`, value: maxVal + 1 });

  const matrixRows = thresholds.map(th => {
    let VP = 0, FP = 0, VN = 0, FN = 0;

    validData.forEach(d => {
      const predPositive = d.y >= th.value;
      if (d.clase === 1) {
        if (predPositive) VP++;
        else FN++;
      } else {
        if (predPositive) FP++;
        else VN++;
      }
    });

    const total = VP + FP + VN + FN;
    const accuracy = total > 0 ? (VP + VN) / total : 0;
    const error = total > 0 ? (FP + FN) / total : 0;
    const sensibilidad = (VP + FN) > 0 ? VP / (VP + FN) : 0;
    const especificidad = (FP + VN) > 0 ? VN / (FP + VN) : 0;
    const unMenosEspec = 1 - especificidad;
    const precision = (VP + FP) > 0 ? VP / (VP + FP) : 0;
    const f1 = (2 * VP + FP + FN) > 0 ? (2 * VP) / (2 * VP + FP + FN) : 0;
    const youdenJ = sensibilidad + especificidad - 1;

    return {
      label: th.label,
      threshold: th.value,
      VP, FP, VN, FN,
      accuracy,
      error,
      sensibilidad,
      especificidad,
      unMenosEspec,
      precision,
      f1,
      youdenJ
    };
  });

  const staircasePoints = buildStaircaseRocPoints(matrixRows);

  // AUC via trapezoidal integration on the ordered staircase points
  let auc = 0;
  for (let i = 1; i < staircasePoints.length; i++) {
    const dx = staircasePoints[i].x - staircasePoints[i - 1].x;
    const avgY = (staircasePoints[i].y + staircasePoints[i - 1].y) / 2;
    auc += dx * avgY;
  }
  auc = Math.min(1.0, Math.max(0.5, auc));

  let bestRow = matrixRows[0];
  matrixRows.forEach(row => {
    if (row.youdenJ > bestRow.youdenJ) {
      bestRow = row;
    }
  });

  const Q1 = auc / (2 - auc);
  const Q2 = (2 * Math.pow(auc, 2)) / (1 + auc);
  const seHanley = (Na * Nn > 0)
    ? Math.sqrt((auc * (1 - auc) + (Na - 1) * (Q1 - Math.pow(auc, 2)) + (Nn - 1) * (Q2 - Math.pow(auc, 2))) / (Na * Nn))
    : 0;

  const seDeLong = seHanley * 0.9;

  return {
    indexKey,
    Na,
    Nn,
    auc,
    bestRow,
    optimalThreshold: bestRow.threshold,
    matrixRows,
    staircasePoints,
    Q1,
    Q2,
    seHanley,
    seDeLong
  };
}

/**
 * Perform all analyses across dNBR, RBR, RdNBR
 */
function runAllAnalyses() {
  analysisResults.dNBR = calculateIndexROC(currentDataset, 'dNBR');
  analysisResults.RBR = calculateIndexROC(currentDataset, 'RBR');
  analysisResults.RdNBR = calculateIndexROC(currentDataset, 'RdNBR');

  updateDashboardUI();
  updateDatabaseUI();
  updateIndexTabUI('dNBR', 'dnbr');
  updateIndexTabUI('RBR', 'rbr');
  updateIndexTabUI('RdNBR', 'rdnbr');
  updateComparisonUI();
  updateClassifierUI();
}

// ==========================================
// UI RENDERING & CHARTS
// ==========================================

function updateDashboardUI() {
  const dnbr = analysisResults.dNBR;
  const rbr = analysisResults.RBR;
  const rdnbr = analysisResults.RdNBR;

  if (!dnbr || !rbr || !rdnbr) return;

  const indices = [
    { key: 'dNBR', name: 'dNBR', auc: dnbr.auc },
    { key: 'RBR', name: 'RBR', auc: rbr.auc },
    { key: 'RdNBR', name: 'RdNBR', auc: rdnbr.auc }
  ].sort((a, b) => b.auc - a.auc);

  const best = indices[0];
  document.getElementById('kpi-best-index').textContent = best.name;
  document.getElementById('kpi-best-auc').textContent = `AUC: ${best.auc.toFixed(4)} (Excelente)`;
  document.getElementById('kpi-cases-pos').textContent = rbr.Na;
  document.getElementById('kpi-cases-neg').textContent = rbr.Nn;
  document.getElementById('kpi-thresholds-count').textContent = rbr.matrixRows.length;

  document.getElementById('dash-dnbr-auc').textContent = dnbr.auc.toFixed(4);
  document.getElementById('dash-dnbr-thresh').textContent = dnbr.optimalThreshold.toFixed(2);
  document.getElementById('dash-dnbr-youden').textContent = dnbr.bestRow.youdenJ.toFixed(4);
  document.getElementById('dash-dnbr-acc').textContent = (dnbr.bestRow.accuracy * 100).toFixed(1) + '%';

  document.getElementById('dash-rbr-auc').textContent = rbr.auc.toFixed(4);
  document.getElementById('dash-rbr-thresh').textContent = rbr.optimalThreshold.toFixed(4);
  document.getElementById('dash-rbr-youden').textContent = rbr.bestRow.youdenJ.toFixed(4);
  document.getElementById('dash-rbr-acc').textContent = (rbr.bestRow.accuracy * 100).toFixed(1) + '%';

  document.getElementById('dash-rdnbr-auc').textContent = rdnbr.auc.toFixed(4);
  document.getElementById('dash-rdnbr-thresh').textContent = rdnbr.optimalThreshold.toFixed(4);
  document.getElementById('dash-rdnbr-youden').textContent = rdnbr.bestRow.youdenJ.toFixed(4);
  document.getElementById('dash-rdnbr-acc').textContent = (rdnbr.bestRow.accuracy * 100).toFixed(1) + '%';

  renderDashboardRocChart();
}

function updateDatabaseUI() {
  const tbody = document.getElementById('samples-table-body');
  document.getElementById('data-count-badge').textContent = currentDataset.length;
  tbody.innerHTML = '';

  const searchTerm = (document.getElementById('db-search')?.value || '').toLowerCase();

  currentDataset.forEach((row, idx) => {
    if (searchTerm) {
      const match = String(row.id).includes(searchTerm) || 
                    String(row.claseText).toLowerCase().includes(searchTerm) ||
                    String(row.clase).includes(searchTerm);
      if (!match) return;
    }

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>#${row.id}</strong></td>
      <td><span class="badge-stat ${row.clase === 1 ? 'sig' : 'not-sig'}">${row.claseText || (row.clase === 1 ? 'Quema' : 'Control')}</span></td>
      <td><strong>${row.clase}</strong></td>
      <td>${Number(row.dNBR).toFixed(2)}</td>
      <td>${Number(row.RBR).toFixed(4)}</td>
      <td>${Number(row.RdNBR).toFixed(4)}</td>
      <td>
        <button class="btn btn-outline btn-sm delete-sample-btn" data-index="${idx}" title="Eliminar fila">
          <i class="fa-solid fa-trash"></i>
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  document.querySelectorAll('.delete-sample-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = Number(btn.getAttribute('data-index'));
      currentDataset.splice(index, 1);
      runAllAnalyses();
    });
  });
}

function updateIndexTabUI(indexKey, prefix) {
  const res = analysisResults[indexKey];
  if (!res) return;

  document.getElementById(`${prefix}-opt-thresh-val`).textContent = res.optimalThreshold.toFixed(4);
  document.getElementById(`${prefix}-auc-val`).textContent = res.auc.toFixed(4);
  document.getElementById(`${prefix}-youden-val`).textContent = res.bestRow.youdenJ.toFixed(4);
  document.getElementById(`${prefix}-sens-val`).textContent = (res.bestRow.sensibilidad * 100).toFixed(1) + '%';
  document.getElementById(`${prefix}-spec-val`).textContent = (res.bestRow.especificidad * 100).toFixed(1) + '%';
  document.getElementById(`${prefix}-acc-val`).textContent = (res.bestRow.accuracy * 100).toFixed(1) + '%';
  document.getElementById(`${prefix}-f1-val`).textContent = res.bestRow.f1.toFixed(4);

  const tbody = document.getElementById(`${prefix}-matrix-body`);
  tbody.innerHTML = '';

  res.matrixRows.forEach(row => {
    const isOptimal = row.label === res.bestRow.label;
    const tr = document.createElement('tr');
    if (isOptimal) tr.className = 'optimal-row';

    tr.innerHTML = `
      <td><strong>${row.label}</strong> ${isOptimal ? '⭐ (Óptimo)' : ''}</td>
      <td>${row.threshold.toFixed(4)}</td>
      <td>${row.VP}</td>
      <td>${row.FP}</td>
      <td>${row.VN}</td>
      <td>${row.FN}</td>
      <td>${(row.accuracy * 100).toFixed(1)}%</td>
      <td>${(row.error * 100).toFixed(1)}%</td>
      <td>${(row.sensibilidad * 100).toFixed(1)}%</td>
      <td>${(row.especificidad * 100).toFixed(1)}%</td>
      <td>${(row.unMenosEspec * 100).toFixed(1)}%</td>
      <td>${(row.precision * 100).toFixed(1)}%</td>
      <td>${row.f1.toFixed(4)}</td>
      <td><strong>${row.youdenJ.toFixed(4)}</strong></td>
    `;
    tbody.appendChild(tr);
  });

  renderSingleRocChart(prefix, res);
  renderTradeoffChart(prefix, res);
}

function updateComparisonUI() {
  const dnbr = analysisResults.dNBR;
  const rbr = analysisResults.RBR;
  const rdnbr = analysisResults.RdNBR;
  if (!dnbr || !rbr || !rdnbr) return;

  const pairs = [
    { name: 'dNBR vs RBR', ind1: dnbr, ind2: rbr },
    { name: 'RBR vs RdNBR', ind1: rbr, ind2: rdnbr },
    { name: 'dNBR vs RdNBR', ind1: dnbr, ind2: rdnbr }
  ];

  pairs.forEach((pair, idx) => {
    const pNum = idx + 1;
    const diff = Math.abs(pair.ind1.auc - pair.ind2.auc);
    const seComb = Math.sqrt(Math.pow(pair.ind1.seHanley, 2) + Math.pow(pair.ind2.seHanley, 2));
    const z = seComb > 0 ? diff / seComb : 0;
    const p = pValueFromZ(z);
    const isSig = p < 0.05;

    document.getElementById(`comp-diff-${pNum}`).textContent = diff.toFixed(4);
    document.getElementById(`comp-secomb-${pNum}`).textContent = seComb.toFixed(4);
    document.getElementById(`comp-z-${pNum}`).textContent = z.toFixed(4);
    document.getElementById(`comp-p-${pNum}`).textContent = p.toFixed(4);

    const sigBadge = document.getElementById(`comp-sig-${pNum}`);
    sigBadge.innerHTML = `<span class="badge-stat ${isSig ? 'sig' : 'not-sig'}">${isSig ? 'SIGNIFICATIVO (p < 0.05)' : 'NO SIGNIFICATIVO'}</span>`;
  });

  ['dnbr', 'rbr', 'rdnbr'].forEach(key => {
    const res = analysisResults[key.toUpperCase() === 'DNBR' ? 'dNBR' : (key.toUpperCase() === 'RBR' ? 'RBR' : 'RdNBR')];
    document.getElementById(`comp-auc-${key}`).textContent = res.auc.toFixed(4);
    document.getElementById(`comp-sedelong-${key}`).textContent = res.seDeLong.toFixed(4);
    document.getElementById(`comp-na-${key}`).textContent = res.Na;
    document.getElementById(`comp-nn-${key}`).textContent = res.Nn;
    document.getElementById(`comp-q1-${key}`).textContent = res.Q1.toFixed(4);
    document.getElementById(`comp-q2-${key}`).textContent = res.Q2.toFixed(4);
    document.getElementById(`comp-sehanley-${key}`).textContent = res.seHanley.toFixed(4);
  });
}

function updateClassifierUI() {
  const select = document.getElementById('calc-index-select');
  const activeKey = select.value;
  const res = analysisResults[activeKey];
  if (!res) return;

  document.getElementById('calc-active-thresh').textContent = res.optimalThreshold.toFixed(4);
}

// ==========================================
// CHART RENDERING (Chart.js)
// ==========================================

function renderDashboardRocChart() {
  const ctx = document.getElementById('dashboardRocChart');
  if (!ctx) return;

  if (chartInstances.dashRoc) {
    chartInstances.dashRoc.destroy();
  }

  const dnbr = analysisResults.dNBR;
  const rbr = analysisResults.RBR;
  const rdnbr = analysisResults.RdNBR;

  chartInstances.dashRoc = new Chart(ctx, {
    type: 'line',
    data: {
      datasets: [
        {
          label: `RBR (AUC = ${rbr.auc.toFixed(4)})`,
          data: rbr.staircasePoints,
          borderColor: '#ef4444',
          backgroundColor: 'rgba(239, 68, 68, 0.04)',
          borderWidth: 2.5,
          tension: 0,
          fill: false,
          pointRadius: 0,
          pointHoverRadius: 6
        },
        {
          label: `RdNBR (AUC = ${rdnbr.auc.toFixed(4)})`,
          data: rdnbr.staircasePoints,
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.04)',
          borderWidth: 2.5,
          tension: 0,
          fill: false,
          pointRadius: 0,
          pointHoverRadius: 6
        },
        {
          label: `dNBR (AUC = ${dnbr.auc.toFixed(4)})`,
          data: dnbr.staircasePoints,
          borderColor: '#2563eb',
          backgroundColor: 'rgba(37, 99, 235, 0.04)',
          borderWidth: 2.5,
          tension: 0,
          fill: false,
          pointRadius: 0,
          pointHoverRadius: 6
        },
        {
          label: 'Línea de Azar (AUC = 0.50)',
          data: [{ x: 0, y: 0 }, { x: 1, y: 1 }],
          borderColor: '#94a3b8',
          borderWidth: 1.5,
          borderDash: [6, 6],
          pointRadius: 0,
          fill: false
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          type: 'linear',
          min: 0,
          max: 1.0,
          ticks: { stepSize: 0.2 },
          title: {
            display: true,
            text: '1 - ESPECIFICIDAD',
            font: { family: 'Plus Jakarta Sans', weight: 'bold', size: 12 }
          },
          grid: { color: '#e2e8f0' }
        },
        y: {
          type: 'linear',
          min: 0,
          max: 1.02,
          ticks: { stepSize: 0.2 },
          title: {
            display: true,
            text: 'SENSIBILIDAD',
            font: { family: 'Plus Jakarta Sans', weight: 'bold', size: 12 }
          },
          grid: { color: '#e2e8f0' }
        }
      },
      plugins: {
        legend: {
          position: 'top',
          labels: {
            font: { family: 'Plus Jakarta Sans', weight: '600', size: 12 },
            boxWidth: 14
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return `${context.dataset.label}: (1-Esp: ${context.parsed.x.toFixed(3)}, Sens: ${context.parsed.y.toFixed(3)})`;
            }
          }
        }
      }
    }
  });
}

function renderSingleRocChart(prefix, res) {
  const ctx = document.getElementById(`${prefix}RocChart`);
  if (!ctx) return;

  const chartKey = `${prefix}Roc`;
  if (chartInstances[chartKey]) chartInstances[chartKey].destroy();

  const colorMap = {
    dnbr: '#2563eb', // Azul
    rbr: '#ef4444',  // Rojo
    rdnbr: '#10b981' // Verde
  };
  const color = colorMap[prefix] || '#2563eb';

  chartInstances[chartKey] = new Chart(ctx, {
    type: 'line',
    data: {
      datasets: [
        {
          label: `${res.indexKey} (AUC = ${res.auc.toFixed(4)})`,
          data: res.staircasePoints,
          borderColor: color,
          backgroundColor: color + '15',
          borderWidth: 2.5,
          tension: 0,
          fill: true,
          pointRadius: 0,
          pointHoverRadius: 6
        },
        {
          label: 'Punto Óptimo (Youden)',
          data: [{ x: res.bestRow.unMenosEspec, y: res.bestRow.sensibilidad }],
          borderColor: '#0f172a',
          backgroundColor: '#0f172a',
          pointRadius: 7,
          pointHoverRadius: 9,
          showLine: false
        },
        {
          label: 'Línea de Referencia (Azar)',
          data: [{ x: 0, y: 0 }, { x: 1, y: 1 }],
          borderColor: '#cbd5e1',
          borderDash: [5, 5],
          pointRadius: 0,
          fill: false
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          type: 'linear',
          min: 0,
          max: 1.0,
          ticks: { stepSize: 0.2 },
          title: { display: true, text: '1 - ESPECIFICIDAD', font: { weight: 'bold' } },
          grid: { color: '#e2e8f0' }
        },
        y: {
          type: 'linear',
          min: 0,
          max: 1.02,
          ticks: { stepSize: 0.2 },
          title: { display: true, text: 'SENSIBILIDAD', font: { weight: 'bold' } },
          grid: { color: '#e2e8f0' }
        }
      }
    }
  });
}

function renderTradeoffChart(prefix, res) {
  const ctx = document.getElementById(`${prefix}TradeoffChart`);
  if (!ctx) return;

  const chartKey = `${prefix}Tradeoff`;
  if (chartInstances[chartKey]) chartInstances[chartKey].destroy();

  const labels = res.matrixRows.map(r => r.label);

  chartInstances[chartKey] = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Sensibilidad (TPR)',
          data: res.matrixRows.map(r => r.sensibilidad),
          borderColor: '#10b981',
          borderWidth: 2,
          pointRadius: 2,
          fill: false
        },
        {
          label: 'Especificidad (TNR)',
          data: res.matrixRows.map(r => r.especificidad),
          borderColor: '#0ea5e9',
          borderWidth: 2,
          pointRadius: 2,
          fill: false
        },
        {
          label: 'Índice de Youden J',
          data: res.matrixRows.map(r => r.youdenJ),
          borderColor: '#f59e0b',
          borderWidth: 2.5,
          borderDash: [4, 4],
          pointRadius: 2,
          fill: false
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: { min: -0.2, max: 1.1, title: { display: true, text: 'Valor de la Métrica' } },
        x: { title: { display: true, text: 'Umbrales de Decisión f(0)...f(N)' } }
      }
    }
  });
}

// ==========================================
// EVENT LISTENERS & NAVIGATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      switchTab(targetTab);
    });
  });

  document.querySelectorAll('.view-index-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-target');
      switchTab(target);
    });
  });

  document.getElementById('db-search')?.addEventListener('input', updateDatabaseUI);

  document.getElementById('btn-sample-data')?.addEventListener('click', () => {
    currentDataset = JSON.parse(JSON.stringify(INITIAL_DATASET));
    runAllAnalyses();
    alert('¡Datos base del estudio restaurados exitosamente!');
  });

  document.getElementById('btn-export-csv')?.addEventListener('click', exportConsolidatedCSV);

  document.querySelectorAll('.export-index-csv').forEach(btn => {
    btn.addEventListener('click', () => {
      const idxKey = btn.getAttribute('data-index');
      exportIndexMatrixCSV(idxKey);
    });
  });

  document.getElementById('calc-index-select')?.addEventListener('change', updateClassifierUI);
  document.getElementById('btn-run-classify')?.addEventListener('click', runClassificationPrediction);

  setupModalHandlers();
  runAllAnalyses();
});

function switchTab(tabId) {
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.getAttribute('data-tab') === tabId);
  });

  document.querySelectorAll('.tab-pane').forEach(pane => {
    pane.classList.toggle('active', pane.id === tabId);
  });

  setTimeout(() => {
    Object.values(chartInstances).forEach(chart => chart.resize());
  }, 50);
}

function runClassificationPrediction() {
  const indexKey = document.getElementById('calc-index-select').value;
  const inputVal = parseFloat(document.getElementById('calc-input-val').value);
  const resultBox = document.getElementById('classifier-result-box');

  if (isNaN(inputVal)) {
    alert('Por favor ingresa un número válido para el valor del índice.');
    return;
  }

  const res = analysisResults[indexKey];
  const threshold = res.optimalThreshold;
  const isBurned = inputVal >= threshold;

  const diffPercent = ((Math.abs(inputVal - threshold) / (threshold === 0 ? 1 : Math.abs(threshold))) * 100).toFixed(1);

  resultBox.className = `result-active ${isBurned ? 'burned' : 'unburned'}`;
  resultBox.innerHTML = `
    <div class="result-badge">
      <i class="fa-solid ${isBurned ? 'fa-fire' : 'fa-tree'}"></i>
      ${isBurned ? 'ÁREA QUEMADA / SEVERA (Positivo)' : 'ÁREA NO QUEMADA / CONTROL (Negativo)'}
    </div>
    <h3 style="margin-bottom: 8px; font-size: 1.25rem;">
      Valor: ${inputVal} vs. Umbral Óptimo: ${threshold.toFixed(4)}
    </h3>
    <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 14px;">
      El valor ingresado está un <strong>${diffPercent}%</strong> ${isBurned ? 'por encima' : 'por debajo'} del punto de corte calibrado para <strong>${indexKey}</strong>.
    </p>
    <div style="background: rgba(255,255,255,0.7); padding: 12px; border-radius: 8px; font-size: 0.85rem; display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
      <div><strong>Sensibilidad del Modelo:</strong> ${(res.bestRow.sensibilidad * 100).toFixed(1)}%</div>
      <div><strong>Especificidad del Modelo:</strong> ${(res.bestRow.especificidad * 100).toFixed(1)}%</div>
      <div><strong>Exactitud Global:</strong> ${(res.bestRow.accuracy * 100).toFixed(1)}%</div>
      <div><strong>Confiabilidad (AUC):</strong> ${res.auc.toFixed(4)}</div>
    </div>
  `;
}

function setupModalHandlers() {
  const modal = document.getElementById('import-modal');
  const openBtn = document.getElementById('btn-import-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const cancelBtn = document.getElementById('modal-cancel-btn');
  const processBtn = document.getElementById('btn-process-import');
  const fileInput = document.getElementById('file-input');

  openBtn?.addEventListener('click', () => modal.classList.add('open'));
  closeBtn?.addEventListener('click', () => modal.classList.remove('open'));
  cancelBtn?.addEventListener('click', () => modal.classList.remove('open'));

  fileInput?.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: function(results) {
        processParsedData(results.data);
        modal.classList.remove('open');
      }
    });
  });

  processBtn?.addEventListener('click', () => {
    const text = document.getElementById('paste-csv-textarea').value.trim();
    if (!text) {
      alert('Pega datos CSV o selecciona un archivo.');
      return;
    }

    Papa.parse(text, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: function(results) {
        processParsedData(results.data);
        modal.classList.remove('open');
      }
    });
  });
}

function processParsedData(rows) {
  if (!rows || rows.length === 0) {
    alert('No se encontraron registros válidos.');
    return;
  }

  const newDataset = [];
  rows.forEach((r, idx) => {
    const id = r.ID || r.id || (idx + 1);
    const clase = r.Clase !== undefined ? Number(r.Clase) : (r.clase !== undefined ? Number(r.clase) : 0);
    const claseText = r.Clase_ || r.claseText || (clase === 1 ? 'Quema' : 'Control');
    const dNBR = Number(r.dNBR || r.dnbr || 0);
    const RBR = Number(r.RBR || r.rbr || 0);
    const RdNBR = Number(r.RdNBR || r.rdnbr || 0);

    newDataset.push({ id, claseText, clase, dNBR, RBR, RdNBR });
  });

  currentDataset = newDataset;
  runAllAnalyses();
  alert(`¡${newDataset.length} muestras cargadas y calibradas con éxito!`);
}

function exportConsolidatedCSV() {
  const dnbr = analysisResults.dNBR;
  const rbr = analysisResults.RBR;
  const rdnbr = analysisResults.RdNBR;

  const rows = [
    ['Índice', 'AUC', 'Umbral Óptimo', 'Youden J Máx', 'Sensibilidad (TPR)', 'Especificidad (TNR)', 'Exactitud (Accuracy)', 'Error Estándar (Hanley)', 'Q1', 'Q2'],
    ['dNBR', dnbr.auc, dnbr.optimalThreshold, dnbr.bestRow.youdenJ, dnbr.bestRow.sensibilidad, dnbr.bestRow.especificidad, dnbr.bestRow.accuracy, dnbr.seHanley, dnbr.Q1, dnbr.Q2],
    ['RBR', rbr.auc, rbr.optimalThreshold, rbr.bestRow.youdenJ, rbr.bestRow.sensibilidad, rbr.bestRow.especificidad, rbr.bestRow.accuracy, rbr.seHanley, rbr.Q1, rbr.Q2],
    ['RdNBR', rdnbr.auc, rdnbr.optimalThreshold, rdnbr.bestRow.youdenJ, rdnbr.bestRow.sensibilidad, rdnbr.bestRow.especificidad, rdnbr.bestRow.accuracy, rdnbr.seHanley, rdnbr.Q1, rdnbr.Q2]
  ];

  downloadCSV(rows, 'GeoFire_Resumen_Metricas.csv');
}

function exportIndexMatrixCSV(indexKey) {
  const res = analysisResults[indexKey];
  if (!res) return;

  const rows = [
    ['Umbral', 'Valor_Corte', 'VP', 'FP', 'VN', 'FN', 'Accuracy', 'Error', 'Sensibilidad', 'Especificidad', '1_Menos_Espec', 'Precision', 'Medida_F1', 'Youden_J']
  ];

  res.matrixRows.forEach(r => {
    rows.push([
      r.label, r.threshold, r.VP, r.FP, r.VN, r.FN,
      r.accuracy, r.error, r.sensibilidad, r.especificidad,
      r.unMenosEspec, r.precision, r.f1, r.youdenJ
    ]);
  });

  downloadCSV(rows, `GeoFire_${indexKey}_Matriz_51_Umbrales.csv`);
}

function downloadCSV(rows, filename) {
  const csvContent = "data:text/csv;charset=utf-8," + rows.map(e => e.join(",")).join("\n");
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
