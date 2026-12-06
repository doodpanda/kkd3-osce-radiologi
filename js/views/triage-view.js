// ==========================================================================
// triage-view.js - Interactive Reporting-Items Triage Trainer (4-Layer FKUI)
// Trains medical students to select which reporting items apply based on
// visible Organ, Projection/Adequacy, and Pathology on the live radiograph.
// ==========================================================================

import { CASES, getCaseById } from '../data/cases.js';
import { getState, saveTriageAttempt, onStateChange } from '../state.js';
import { createPacsViewer } from '../components/pacs-viewer.js';

const ICONS = {
  shuffle: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line><polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="21" y2="21"></line><line x1="4" y1="4" x2="9" y2="9"></line></svg>',
  check: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>',
  xMark: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',
  alert: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
  layers: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
  film: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="7" y1="3" x2="7" y2="21"></line><line x1="17" y1="3" x2="17" y2="21"></line><line x1="3" y1="9" x2="7" y2="9"></line><line x1="3" y1="15" x2="7" y2="15"></line><line x1="17" y1="9" x2="21" y2="9"></line><line x1="17" y1="15" x2="21" y2="15"></line></svg>',
  clock: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15 14"></polyline></svg>',
  crosshair: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><line x1="21" y1="12" x2="17" y2="12"></line><line x1="7" y1="12" x2="3" y2="12"></line><line x1="12" y1="7" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="17"></line></svg>',
  reset: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>',
  chevronDown: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>',
  bookOpen: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>'
};

function escapeHtml(val) {
  if (val === null || val === undefined) return '';
  return String(val)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/\u2014/g, '-');
}

function getHeadingRankBase() {
  const shellH1 = typeof document !== 'undefined' ? document.querySelector('header h1') : null;
  return shellH1 ? 2 : 1;
}

function hTag(offset = 0) {
  return `h${Math.min(6, getHeadingRankBase() + offset)}`;
}

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getBestTriageScore(state, caseId) {
  if (!state || !caseId) return null;
  const entry = state.triageByCase?.[caseId] ?? state.triageScores?.[caseId];
  if (entry && typeof entry.bestScore === 'number') return Math.round(entry.bestScore);
  return null;
}

function pickRandomCase(pool, excludeId, state) {
  const candidates = pool.filter((c) => c.id !== excludeId);
  const source = candidates.length > 0 ? candidates : pool;
  if (source.length === 0) return null;

  // Prefer cases not yet reaching >= 90 score so practice stays productive
  const unmastered = source.filter((c) => {
    const best = getBestTriageScore(state, c.id);
    return best === null || best < 90;
  });
  const targetPool = unmastered.length > 0 ? unmastered : source;
  const idx = Math.floor(Math.random() * targetPool.length);
  return targetPool[idx];
}

// ---------- Scoring & Evaluation Engine ----------

function evaluateTriageSubmission(deck, selectionsMap, drillMode) {
  const is3Bucket = drillMode === '3-bucket';

  let maxWeighted = 0;
  let rawEarned = 0;

  const correctCards = [];
  const missedRequiredCards = [];
  const partialSwappedCards = [];
  const trapPickedCards = [];
  const criticalTrapsHit = [];

  deck.forEach((card) => {
    const userChoice = selectionsMap.get(card.cardId);
    const trueBucket = card.bucket; // 'WAJIB_INTI' | 'WAJIB_KONDISIONAL' | 'JEBAKAN_TIDAK_RELEVAN'
    const isRequiredCard = trueBucket === 'WAJIB_INTI' || trueBucket === 'WAJIB_KONDISIONAL' || Boolean(card.isRequired);

    if (isRequiredCard) {
      const weight = trueBucket === 'WAJIB_KONDISIONAL' ? 3.0 : 2.0;
      maxWeighted += weight;

      if (!is3Bucket) {
        // 2-Category Mode: 'WAJIB' vs 'JEBAKAN'
        if (userChoice === 'WAJIB') {
          rawEarned += weight;
          correctCards.push({ card, userChoice, status: 'correct' });
        } else {
          missedRequiredCards.push({ card, userChoice, status: 'missed' });
          if (card.isCriticalTrap) {
            criticalTrapsHit.push({
              cardId: card.cardId,
              label: card.label,
              reason: 'Melewatkan item keselamatan/patologi kritis yang wajib dilaporkan.',
              explanation: card.explanation
            });
          }
        }
      } else {
        // 3-Category Mode: 'WAJIB_INTI' | 'WAJIB_KONDISIONAL' | 'JEBAKAN_TIDAK_RELEVAN'
        if (userChoice === trueBucket) {
          rawEarned += weight;
          correctCards.push({ card, userChoice, status: 'correct' });
        } else if (userChoice === 'WAJIB_INTI' || userChoice === 'WAJIB_KONDISIONAL') {
          rawEarned += weight * 0.65;
          partialSwappedCards.push({ card, userChoice, status: 'partial' });
        } else {
          missedRequiredCards.push({ card, userChoice, status: 'missed' });
          if (card.isCriticalTrap) {
            criticalTrapsHit.push({
              cardId: card.cardId,
              label: card.label,
              reason: 'Menolak item keselamatan/patologi kritis yang wajib dilaporkan.',
              explanation: card.explanation
            });
          }
        }
      }
    } else {
      // Distractor / Trap card ('JEBAKAN_TIDAK_RELEVAN')
      const rejectedProperly = (!is3Bucket && userChoice === 'JEBAKAN') || (is3Bucket && userChoice === 'JEBAKAN_TIDAK_RELEVAN');
      if (rejectedProperly) {
        correctCards.push({ card, userChoice, status: 'correct' });
      } else {
        const penalty = card.isCriticalTrap ? 4.0 : 2.0;
        rawEarned -= penalty;
        trapPickedCards.push({ card, userChoice, status: 'trap_hit' });
        if (card.isCriticalTrap) {
          criticalTrapsHit.push({
            cardId: card.cardId,
            label: card.label,
            reason: 'Terjebak memilih pernyataan fatal proyeksi / salah organ / tanda berlawanan.',
            explanation: card.explanation
          });
        }
      }
    }
  });

  const denom = maxWeighted > 0 ? maxWeighted : 1;
  const normalizedScore = Math.round(Math.max(0, Math.min(100, (rawEarned / denom) * 100)));

  let masteryLabel = 'Remedial Konsep';
  let masteryTone = 'tr-badge-err';
  if (criticalTrapsHit.length > 0 || normalizedScore < 60) {
    masteryLabel = criticalTrapsHit.length > 0
      ? 'Remedial Konsep (Terkena Jebakan Fatal)'
      : 'Remedial Konsep (< 60)';
    masteryTone = 'tr-badge-err';
  } else if (normalizedScore >= 90) {
    masteryLabel = 'Siap Ujian OSCE (Gold)';
    masteryTone = 'tr-badge-ok';
  } else if (normalizedScore >= 75) {
    masteryLabel = 'Kompeten (Silver)';
    masteryTone = 'tr-badge-core';
  } else {
    masteryLabel = 'Borderline (Perlu Pengulangan)';
    masteryTone = 'tr-badge-warn';
  }

  return {
    score: normalizedScore,
    masteryLabel,
    masteryTone,
    correctCards,
    partialSwappedCards,
    missedRequiredCards,
    trapPickedCards,
    criticalTrapsHit
  };
}

function formatChoiceLabel(choice, drillMode) {
  if (!choice) return 'Belum dipilih';
  if (drillMode === '2-bucket') {
    return choice === 'WAJIB'
      ? '[1] Wajib Dilaporkan pada Kasus Ini'
      : '[2] Jebakan / Salah Organ / Tidak Valid';
  }
  if (choice === 'WAJIB_INTI') return '[1] Wajib Inti (Ritual, Kelayakan & Organ)';
  if (choice === 'WAJIB_KONDISIONAL') return '[2] Wajib Kondisional (Khusus Patologi Ini)';
  return '[3] Jebakan / Salah Organ / Sub-item Fiktif';
}

function formatTrueBucketLabel(bucket, drillMode) {
  if (drillMode === '2-bucket') {
    return bucket === 'JEBAKAN_TIDAK_RELEVAN'
      ? 'Jebakan / Jangan Dilaporkan'
      : `Wajib Dilaporkan (${bucket === 'WAJIB_KONDISIONAL' ? 'Kondisional Patologi' : 'Wajib Inti'})`;
  }
  if (bucket === 'WAJIB_INTI') return 'Wajib Inti (Lapis 1-3)';
  if (bucket === 'WAJIB_KONDISIONAL') return 'Wajib Kondisional Patologi (Lapis 4)';
  return 'Jebakan / Distraktor Tidak Relevan';
}

// ==========================================================================
// Main Export: renderTriageView
// ==========================================================================

export function renderTriageView(containerEl, { initialCaseId = null, navigate } = {}) {
  if (!containerEl) {
    return { destroy() {} };
  }

  const allCases = Array.isArray(CASES) ? CASES : [];
  const corePool = allCases.filter((c) => !c.isEnrichment);

  const initialState = getState ? getState() : {};
  const startingCase = (initialCaseId && getCaseById(initialCaseId))
    || pickRandomCase(corePool.length > 0 ? corePool : allCases, null, initialState)
    || allCases[0]
    || null;

  const ui = {
    activeCaseId: startingCase ? startingCase.id : null,
    drillMode: '3-bucket', // '2-bucket' | '3-bucket'
    shuffledDeck: [],
    selections: new Map(), // cardId -> choice string
    onlyUnansweredFilter: false,
    showValidationWarn: false,
    isSubmitted: false,
    evaluation: null,
    lastRandomScope: 'core' // 'core' | 'all'
  };

  let pacsController = null;

  function destroyPacs() {
    if (pacsController && typeof pacsController.destroy === 'function') {
      try {
        pacsController.destroy();
      } catch (_err) {
        // Ignore cleanup failure
      }
    }
    pacsController = null;
  }

  function loadCaseDeck(caseId) {
    const c = getCaseById(caseId);
    if (!c) return;
    ui.activeCaseId = c.id;
    const rawDeck = Array.isArray(c.triageDeck) ? c.triageDeck : [];
    ui.shuffledDeck = shuffleArray(rawDeck);
    ui.selections = new Map();
    ui.onlyUnansweredFilter = false;
    ui.showValidationWarn = false;
    ui.isSubmitted = false;
    ui.evaluation = null;
  }

  if (ui.activeCaseId) {
    loadCaseDeck(ui.activeCaseId);
  }

  function switchDrillMode(nextMode) {
    if (nextMode === ui.drillMode || ui.isSubmitted) return;
    const nextMap = new Map();
    if (nextMode === '2-bucket') {
      // Collapse 3-bucket selections cleanly into 2-bucket
      for (const [cardId, val] of ui.selections.entries()) {
        if (val === 'WAJIB_INTI' || val === 'WAJIB_KONDISIONAL') {
          nextMap.set(cardId, 'WAJIB');
        } else if (val === 'JEBAKAN_TIDAK_RELEVAN') {
          nextMap.set(cardId, 'JEBAKAN');
        }
      }
    } else {
      // Keep rejected traps, let user refine WAJIB into INTI vs KONDISIONAL
      for (const [cardId, val] of ui.selections.entries()) {
        if (val === 'JEBAKAN') {
          nextMap.set(cardId, 'JEBAKAN_TIDAK_RELEVAN');
        }
      }
    }
    ui.drillMode = nextMode;
    ui.selections = nextMap;
    ui.showValidationWarn = false;
    renderDynamicRightPane();
    renderTopSetupSlot();
  }

  function selectCardBucket(cardId, bucketValue, autoAdvanceFocus = false) {
    if (ui.isSubmitted) return;
    ui.selections.set(cardId, bucketValue);
    if (ui.selections.size === ui.shuffledDeck.length) {
      ui.showValidationWarn = false;
    }

    // Determine next focus target before re-rendering
    let nextFocusCardId = cardId;
    if (autoAdvanceFocus) {
      const idx = ui.shuffledDeck.findIndex((c) => c.cardId === cardId);
      const nextUnanswered = ui.shuffledDeck
        .slice(idx + 1)
        .find((c) => !ui.selections.has(c.cardId))
        || ui.shuffledDeck.find((c) => !ui.selections.has(c.cardId));
      if (nextUnanswered) {
        nextFocusCardId = nextUnanswered.cardId;
      } else if (idx + 1 < ui.shuffledDeck.length) {
        nextFocusCardId = ui.shuffledDeck[idx + 1].cardId;
      }
    }

    renderDynamicRightPane();

    if (autoAdvanceFocus && nextFocusCardId) {
      const cardEl = containerEl.querySelector(`[data-triage-card="${CSS.escape(nextFocusCardId)}"]`);
      if (cardEl) {
        const firstBtn = cardEl.querySelector('button.tg-bucket-btn');
        if (firstBtn) firstBtn.focus();
      }
    }
  }

  function handleSubmitTriage() {
    if (ui.isSubmitted) return;
    const total = ui.shuffledDeck.length;
    const answered = ui.selections.size;

    if (answered < total) {
      ui.showValidationWarn = true;
      renderDynamicRightPane();
      const firstMissing = ui.shuffledDeck.find((c) => !ui.selections.has(c.cardId));
      if (firstMissing) {
        const el = containerEl.querySelector(`[data-triage-card="${CSS.escape(firstMissing.cardId)}"]`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.querySelector('button.tg-bucket-btn')?.focus();
        }
      }
      return;
    }

    const activeCase = getCaseById(ui.activeCaseId);
    if (!activeCase) return;

    const evalResult = evaluateTriageSubmission(ui.shuffledDeck, ui.selections, ui.drillMode);
    ui.isSubmitted = true;
    ui.evaluation = evalResult;
    ui.showValidationWarn = false;

    // Unlock PACS blindMode & turn on ROI pathology highlights!
    if (pacsController) {
      if (typeof pacsController.setBlindMode === 'function') {
        pacsController.setBlindMode(false);
      }
      if (typeof pacsController.toggleRois === 'function') {
        pacsController.toggleRois(true);
      }
    }

    // Persist score & critical traps in state.js
    saveTriageAttempt({
      caseId: activeCase.id,
      mode: ui.drillMode,
      score: evalResult.score,
      criticalTrapsHit: evalResult.criticalTrapsHit.map((t) => t.cardId),
      timestamp: new Date().toISOString()
    });

    renderTopSetupSlot();
    renderDynamicRightPane();
    containerEl.querySelector('#tg-work-pane')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ---------- Keyboard Shortcut Handler (1, 2, 3 & Up/Down Navigation) ----------

  function onKeyDown(e) {
    if (ui.isSubmitted) return;
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    const tag = (e.target?.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

    const cardEl = e.target?.closest?.('[data-triage-card]');
    if (!cardEl) return;
    const cardId = cardEl.dataset.triageCard;
    if (!cardId) return;

    const is3 = ui.drillMode === '3-bucket';

    if (e.key === '1') {
      e.preventDefault();
      selectCardBucket(cardId, is3 ? 'WAJIB_INTI' : 'WAJIB', true);
    } else if (e.key === '2') {
      e.preventDefault();
      selectCardBucket(cardId, is3 ? 'WAJIB_KONDISIONAL' : 'JEBAKAN', true);
    } else if (e.key === '3' && is3) {
      e.preventDefault();
      selectCardBucket(cardId, 'JEBAKAN_TIDAK_RELEVAN', true);
    } else if (e.key === 'ArrowDown' || e.key === 'j') {
      const allCards = Array.from(containerEl.querySelectorAll('[data-triage-card]'));
      const idx = allCards.indexOf(cardEl);
      if (idx >= 0 && idx + 1 < allCards.length) {
        e.preventDefault();
        allCards[idx + 1].querySelector('button.tg-bucket-btn')?.focus();
      }
    } else if (e.key === 'ArrowUp' || e.key === 'k') {
      const allCards = Array.from(containerEl.querySelectorAll('[data-triage-card]'));
      const idx = allCards.indexOf(cardEl);
      if (idx > 0) {
        e.preventDefault();
        allCards[idx - 1].querySelector('button.tg-bucket-btn')?.focus();
      }
    }
  }

  // ---------- Shell & Slot Renderers ----------

  function renderFullView() {
    if (allCases.length === 0 || !ui.activeCaseId) {
      containerEl.innerHTML = `
        <div class="tr-page">
          <div class="tr-error-state" role="alert">
            ${ICONS.alert}
            <p class="tr-empty-title">Data Kasus Triage Tidak Tersedia</p>
            <p class="tr-empty-desc">Bank kasus belum dapat dimuat. Silakan muat ulang halaman aplikasi.</p>
          </div>
        </div>
      `;
      return;
    }

    const activeCase = getCaseById(ui.activeCaseId);
    if (!activeCase) return;

    destroyPacs();

    containerEl.innerHTML = `
      <div class="tr-page" id="tg-root" data-mounted-case="${escapeHtml(activeCase.id)}">
        <div id="tg-top-setup-slot"></div>

        <div class="tr-mobile-jump" aria-label="Navigasi cepat foto dan daftar kartu">
          <button type="button" class="tr-btn tr-btn-sm" id="tg-jump-viewer">
            ${ICONS.film}
            <span>Inspeksi Foto Rontgen</span>
          </button>
          <button type="button" class="tr-btn tr-btn-sm" id="tg-jump-cards">
            ${ICONS.layers}
            <span>Ke Kartu Triage (${ui.shuffledDeck.length})</span>
          </button>
        </div>

        <div class="tr-split">
          <aside class="tr-pane-viewer" id="tg-viewer-pane" aria-label="Meja Baca Iluminator PACS (Inspeksi Mandiri)">
            <div id="tg-pacs-mount"></div>
          </aside>

          <div class="tr-pane-work" id="tg-work-pane"></div>
        </div>
      </div>
    `;

    const pacsMount = containerEl.querySelector('#tg-pacs-mount');
    if (pacsMount) {
      pacsController = createPacsViewer(pacsMount, activeCase, {
        blindMode: !ui.isSubmitted,
        showRoisInitially: false
      });
    }

    containerEl.querySelector('#tg-jump-viewer')?.addEventListener('click', () => {
      containerEl.querySelector('#tg-viewer-pane')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    containerEl.querySelector('#tg-jump-cards')?.addEventListener('click', () => {
      containerEl.querySelector('#tg-work-pane')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    renderTopSetupSlot();
    renderDynamicRightPane();
  }

  function renderTopSetupSlot() {
    const slot = containerEl.querySelector('#tg-top-setup-slot');
    if (!slot) return;

    const appState = getState ? getState() : {};
    const activeCase = getCaseById(ui.activeCaseId);
    const H1 = hTag(0);

    const practicedCases = allCases.filter((c) => getBestTriageScore(appState, c.id) !== null);
    const goldCases = allCases.filter((c) => {
      const s = getBestTriageScore(appState, c.id);
      return s !== null && s >= 90;
    });
    const avgScore = practicedCases.length > 0
      ? Math.round(
          practicedCases.reduce((acc, c) => acc + (getBestTriageScore(appState, c.id) || 0), 0) /
          practicedCases.length
        )
      : null;

    slot.innerHTML = `
      <header class="tr-header">
        <div class="tr-header-top">
          <${H1} class="tr-title">Latihan Pemilihan Item Pelaporan (Triage 4 Lapis)</${H1}>
          <p class="tr-subtitle">
            Amati foto rontgen di iluminator kiri (organ apa, proyeksi PA vs AP, dan lesi apa yang tampak), lalu pilah item mana yang wajib diucapkan dan mana yang merupakan jebakan proyeksi, salah organ, atau sub-item fiktif.
          </p>
        </div>

        <div class="tr-ledger" aria-label="Statistik latihan triage item pelaporan">
          <div class="tr-ledger-item">
            <span class="tr-ledger-label">Kasus Telah Dilatih</span>
            <span class="tr-ledger-value">${practicedCases.length} / ${allCases.length}</span>
            <span class="tr-ledger-sub">Dari 26 kasus kurasi</span>
          </div>
          <div class="tr-ledger-item">
            <span class="tr-ledger-label">Rata-Rata Skor Terbaik</span>
            <span class="tr-ledger-value">${avgScore !== null ? `${avgScore} / 100` : 'Belum ada'}</span>
            <span class="tr-ledger-sub">Skala ternormalisasi 0-100</span>
          </div>
          <div class="tr-ledger-item">
            <span class="tr-ledger-label">Penguasaan Gold (&gt;= 90)</span>
            <span class="tr-ledger-value">${goldCases.length} Kasus</span>
            <span class="tr-ledger-sub">Tanpa terkena jebakan fatal</span>
          </div>
          <div class="tr-ledger-item">
            <span class="tr-ledger-label">Mode Drill Aktif</span>
            <span class="tr-ledger-value">${ui.drillMode === '3-bucket' ? '3 Kategori' : '2 Kategori'}</span>
            <span class="tr-ledger-sub">${ui.drillMode === '3-bucket' ? 'Mahir OSCE FKUI' : 'Pemula (Wajib vs Jebakan)'}</span>
          </div>
        </div>
      </header>

      <section class="tg-setup-panel" aria-label="Pengaturan Kasus dan Mode Drill Triage">
        <div class="tg-setup-grid">
          <div class="tr-field">
            <label class="tr-label" for="tg-case-select">Pilih Kasus Latihan (Judul Non-Spoiler Sebelum Dikumpulkan):</label>
            <select id="tg-case-select" class="tr-select">
              ${allCases.map((c) => {
                const best = getBestTriageScore(appState, c.id);
                const scopeTag = c.isEnrichment ? '[Pengayaan]' : '[Inti FKUI]';
                const labelBase = ui.isSubmitted && c.id === activeCase?.id
                  ? `#${String(c.number).padStart(2, '0')} ${scopeTag} ${c.title}`
                  : `${c.blindTitle || `Kasus #${String(c.number).padStart(2, '0')}: ${c.modality}`} ${scopeTag}`;
                const scoreSuffix = best !== null ? ` (Terbaik: ${best}/100)` : '';
                return `<option value="${escapeHtml(c.id)}" ${c.id === activeCase?.id ? 'selected' : ''}>${escapeHtml(labelBase + scoreSuffix)}</option>`;
              }).join('')}
            </select>
          </div>

          <div class="tg-random-btns">
            <button type="button" class="tr-btn tr-btn-sm" id="tg-btn-random-core">
              ${ICONS.shuffle}
              <span>Kasus Acak Inti FKUI (Toraks &amp; Tulang)</span>
            </button>
            <button type="button" class="tr-btn tr-btn-sm" id="tg-btn-random-all">
              ${ICONS.shuffle}
              <span>Kasus Acak Semua Organ (26)</span>
            </button>
          </div>
        </div>

        <div class="tg-mode-cards" role="group" aria-label="Pilih tingkat kesulitan klasifikasi item">
          <button
            type="button"
            class="tg-mode-btn"
            id="tg-mode-2"
            aria-pressed="${ui.drillMode === '2-bucket'}"
            ${ui.isSubmitted ? 'disabled' : ''}
          >
            <span class="tg-mode-title">Mode 2 Kategori (Pemula)</span>
            <span class="tg-mode-desc">Pilah kartu ke [1] Wajib Dilaporkan pada Kasus Ini vs [2] Jebakan / Salah Organ / Tidak Valid.</span>
          </button>

          <button
            type="button"
            class="tg-mode-btn"
            id="tg-mode-3"
            aria-pressed="${ui.drillMode === '3-bucket'}"
            ${ui.isSubmitted ? 'disabled' : ''}
          >
            <span class="tg-mode-title">Mode 3 Kategori (Mahir OSCE FKUI)</span>
            <span class="tg-mode-desc">Bedakan [1] Wajib Inti (Ritual, Kelayakan &amp; Struktur Organ), [2] Wajib Kondisional (Khusus Patologi Ini), dan [3] Jebakan.</span>
          </button>
        </div>

        <details class="tg-guide-details">
          <summary class="tg-guide-summary">
            <span>Panduan Cepat: Bedanya Wajib Inti, Wajib Kondisional, dan Sub-Item Fiktif</span>
            ${ICONS.chevronDown}
          </summary>
          <div class="tg-guide-content">
            <p style="margin:0 0 0.45rem;">
              <strong>1. Wajib Inti (Lapis 1-3):</strong> Selalu diucapkan pada semua foto untuk organ dan proyeksi tersebut, termasuk kalimat normal relevan (contoh: "parenkim paru bersih, tidak tampak kavitas" pada foto toraks normal, atau "korteks tulang kesan intak" pada foto tulang normal).
            </p>
            <p style="margin:0 0 0.45rem;">
              <strong>2. Wajib Kondisional (Lapis 4 - "Jika Melihat X, Wajib Laporkan Y!"):</strong> Sub-atribut spesifik yang hanya diaktifkan apabila kelainan tersebut tampak nyata di gambar (contoh: merinci ketebalan dinding kavitas &amp; air-fluid level saat tampak kavitas, atau menyebut meniscus sign &amp; arah dorongan trakea saat tampak efusi pleura).
            </p>
            <p style="margin:0;">
              <strong>3. Jebakan / Tidak Relevan:</strong> Item milik organ lain (mis. menyebut psoas line pada foto toraks), pelanggaran kelayakan proyeksi (mis. menegakkan kardiomegali dari CTR pada foto AP Supine), arah pergeseran yang terbalik, atau merinci sub-atribut lesi yang sama sekali tidak ada pada foto!
            </p>
          </div>
        </details>
      </section>
    `;

    slot.querySelector('#tg-case-select')?.addEventListener('change', (e) => {
      const nextId = e.target.value;
      if (nextId && getCaseById(nextId)) {
        loadCaseDeck(nextId);
        renderFullView();
      }
    });

    slot.querySelector('#tg-btn-random-core')?.addEventListener('click', () => {
      ui.lastRandomScope = 'core';
      const picked = pickRandomCase(corePool.length > 0 ? corePool : allCases, ui.activeCaseId, appState);
      if (picked) {
        loadCaseDeck(picked.id);
        renderFullView();
      }
    });

    slot.querySelector('#tg-btn-random-all')?.addEventListener('click', () => {
      ui.lastRandomScope = 'all';
      const picked = pickRandomCase(allCases, ui.activeCaseId, appState);
      if (picked) {
        loadCaseDeck(picked.id);
        renderFullView();
      }
    });

    slot.querySelector('#tg-mode-2')?.addEventListener('click', () => switchDrillMode('2-bucket'));
    slot.querySelector('#tg-mode-3')?.addEventListener('click', () => switchDrillMode('3-bucket'));
  }

  function renderDynamicRightPane() {
    const workPane = containerEl.querySelector('#tg-work-pane');
    const activeCase = getCaseById(ui.activeCaseId);
    if (!workPane || !activeCase) return;

    if (ui.isSubmitted && ui.evaluation) {
      renderDebriefRightPane(workPane, activeCase, ui.evaluation);
    } else {
      renderActiveDeckRightPane(workPane, activeCase);
    }
  }

  function renderActiveDeckRightPane(workPane, activeCase) {
    const H2 = hTag(1);
    const v = activeCase.vignette || {};
    const vitals = v.vitals || {};

    const totalCards = ui.shuffledDeck.length;
    const classifiedCount = ui.selections.size;
    const remainingCount = totalCards - classifiedCount;
    const pct = totalCards > 0 ? Math.round((classifiedCount / totalCards) * 100) : 0;
    const is3 = ui.drillMode === '3-bucket';

    const visibleCards = ui.onlyUnansweredFilter
      ? ui.shuffledDeck.filter((c) => !ui.selections.has(c.cardId))
      : ui.shuffledDeck;

    workPane.innerHTML = `
      <section class="tg-vignette-banner" aria-labelledby="tg-vignette-heading">
        <div class="cs-card-badges">
          <span class="tr-badge">${escapeHtml(activeCase.blindTitle || `Kasus #${String(activeCase.number).padStart(2, '0')}`)}</span>
          ${activeCase.isEnrichment
            ? '<span class="tr-badge tr-badge-enrichment">Pengayaan Lintas-Organ</span>'
            : '<span class="tr-badge tr-badge-core">Inti KKD 3 FKUI</span>'}
        </div>
        <${H2} id="tg-vignette-heading" style="margin:0;font-size:1rem;">
          Skenario Klinis: ${escapeHtml(v.patientName || 'Pasien')}, ${escapeHtml(v.age ?? '-')} thn (${escapeHtml(v.sex || '-')})
        </${H2}>
        <p style="margin:0;font-size:0.87rem;line-height:1.5;color:var(--text-secondary);">
          <strong>Keluhan Utama:</strong> ${escapeHtml(v.chiefComplaint || '-')}<br/>
          <strong>Permintaan Pemeriksaan:</strong> ${escapeHtml(v.requestedExamPosition || `${activeCase.modality} (${activeCase.projection})`)}<br/>
          <strong>Tanda Vital:</strong> <span class="tr-mono">TD ${escapeHtml(vitals.bp || '-')} · Nadi ${escapeHtml(vitals.hr || '-')} · RR ${escapeHtml(vitals.rr || '-')} · SpO2 ${escapeHtml(vitals.spo2 || '-')}</span>
        </p>
      </section>

      <section class="tg-progress-panel" aria-label="Progres klasifikasi kartu item pelaporan">
        <div class="tg-progress-top">
          <span style="font-size:0.88rem;font-weight:700;">
            Progres Klasifikasi: <span class="tr-mono">${classifiedCount} / ${totalCards}</span> item diklasifikasikan
          </span>
          <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
            <button type="button" class="tr-btn tr-btn-toggle tr-btn-sm" id="tg-toggle-unanswered" aria-pressed="${ui.onlyUnansweredFilter}" style="min-height:38px;padding:0.25rem 0.65rem;">
              <span>${ui.onlyUnansweredFilter ? `Tampilkan Semua (${totalCards})` : `Belum Dipilih (${remainingCount})`}</span>
            </button>
            <button type="button" class="tr-btn tr-btn-ghost tr-btn-sm" id="tg-reshuffle-btn" style="min-height:38px;padding:0.25rem 0.65rem;">
              ${ICONS.reset}
              <span>Acak Ulang</span>
            </button>
          </div>
        </div>

        <div class="tg-meter-track" role="progressbar" aria-valuenow="${classifiedCount}" aria-valuemin="0" aria-valuemax="${totalCards}" aria-label="Jumlah item diklasifikasikan">
          <div class="tg-meter-fill" style="width: ${pct}%;"></div>
        </div>

        <p class="tg-kbd-hint">
          Pintasan Keyboard: Fokuskan tombol pada kartu lalu tekan
          <kbd class="tg-kbd">1</kbd>${is3 ? ', <kbd class="tg-kbd">2</kbd>, atau <kbd class="tg-kbd">3</kbd>' : ' atau <kbd class="tg-kbd">2</kbd>'}
          untuk mengklasifikasikan &amp; berpindah otomatis ke kartu berikutnya.
        </p>
      </section>

      ${visibleCards.length === 0 ? `
        <div class="tr-empty-state">
          ${ICONS.check}
          <p class="tr-empty-title">Semua ${totalCards} Kartu Sudah Diklasifikasikan!</p>
          <p class="tr-empty-desc">Tidak ada kartu yang belum dipilih. Anda dapat meninjau ulang semua kartu atau langsung memeriksa jawaban.</p>
          <button type="button" class="tr-btn tr-btn-sm" id="tg-show-all-cards-btn">Tampilkan Semua Kartu</button>
        </div>
      ` : `
        <div class="tg-deck" id="tg-deck-list">
          ${visibleCards.map((card) => {
            const origIdx = ui.shuffledDeck.findIndex((x) => x.cardId === card.cardId) + 1;
            const picked = ui.selections.get(card.cardId) || null;
            const warnUnanswered = ui.showValidationWarn && !picked;

            return `
              <article
                class="tg-card ${picked ? 'is-classified' : ''} ${warnUnanswered ? 'is-unanswered-warn' : ''}"
                data-triage-card="${escapeHtml(card.cardId)}"
              >
                <div class="tg-card-head">
                  <p class="tg-card-label">${escapeHtml(card.label)}</p>
                  <span class="tg-card-idx">#${String(origIdx).padStart(2, '0')}</span>
                </div>

                ${is3 ? `
                  <div class="tg-bucket-grid is-3col" role="group" aria-label="Pilih kategori untuk item #${origIdx}">
                    <button
                      type="button"
                      class="tg-bucket-btn"
                      data-bucket-pick="WAJIB_INTI"
                      data-card-id="${escapeHtml(card.cardId)}"
                      data-bucket-tone="core"
                      aria-pressed="${picked === 'WAJIB_INTI'}"
                    >
                      <kbd class="tg-kbd">1</kbd>
                      <span>Wajib Inti</span>
                    </button>
                    <button
                      type="button"
                      class="tg-bucket-btn"
                      data-bucket-pick="WAJIB_KONDISIONAL"
                      data-card-id="${escapeHtml(card.cardId)}"
                      data-bucket-tone="cond"
                      aria-pressed="${picked === 'WAJIB_KONDISIONAL'}"
                    >
                      <kbd class="tg-kbd">2</kbd>
                      <span>Wajib Kondisional</span>
                    </button>
                    <button
                      type="button"
                      class="tg-bucket-btn"
                      data-bucket-pick="JEBAKAN_TIDAK_RELEVAN"
                      data-card-id="${escapeHtml(card.cardId)}"
                      data-bucket-tone="trap"
                      aria-pressed="${picked === 'JEBAKAN_TIDAK_RELEVAN'}"
                    >
                      <kbd class="tg-kbd">3</kbd>
                      <span>Jebakan / Tidak Valid</span>
                    </button>
                  </div>
                ` : `
                  <div class="tg-bucket-grid is-2col" role="group" aria-label="Pilih kategori untuk item #${origIdx}">
                    <button
                      type="button"
                      class="tg-bucket-btn"
                      data-bucket-pick="WAJIB"
                      data-card-id="${escapeHtml(card.cardId)}"
                      data-bucket-tone="required"
                      aria-pressed="${picked === 'WAJIB'}"
                    >
                      <kbd class="tg-kbd">1</kbd>
                      <span>Wajib Dilaporkan pada Kasus Ini</span>
                    </button>
                    <button
                      type="button"
                      class="tg-bucket-btn"
                      data-bucket-pick="JEBAKAN"
                      data-card-id="${escapeHtml(card.cardId)}"
                      data-bucket-tone="trap"
                      aria-pressed="${picked === 'JEBAKAN'}"
                    >
                      <kbd class="tg-kbd">2</kbd>
                      <span>Jebakan / Salah Organ / Tidak Valid</span>
                    </button>
                  </div>
                `}
              </article>
            `;
          }).join('')}
        </div>
      `}

      <div class="tg-submit-bar">
        ${ui.showValidationWarn && remainingCount > 0 ? `
          <div class="tg-validation-msg" role="alert">
            Masih terdapat ${remainingCount} item pelaporan yang belum diklasifikasikan. Pilih kategori untuk seluruh ${totalCards} item sebelum memeriksa jawaban.
          </div>
        ` : ''}

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.65rem;">
          <span style="font-size:0.84rem;color:var(--text-secondary);">
            Setelah dikumpulkan, diagnosis foto &amp; sorotan ROI pada iluminator akan terbuka otomatis.
          </span>
          <button type="button" class="tr-btn tr-btn-primary" id="tg-submit-btn">
            ${ICONS.check}
            <span>Periksa Jawaban Item Pelaporan (${classifiedCount}/${totalCards})</span>
          </button>
        </div>
      </div>
    `;

    // Bind active deck interactions
    workPane.querySelector('#tg-toggle-unanswered')?.addEventListener('click', () => {
      ui.onlyUnansweredFilter = !ui.onlyUnansweredFilter;
      renderDynamicRightPane();
    });

    workPane.querySelector('#tg-show-all-cards-btn')?.addEventListener('click', () => {
      ui.onlyUnansweredFilter = false;
      renderDynamicRightPane();
    });

    workPane.querySelector('#tg-reshuffle-btn')?.addEventListener('click', () => {
      loadCaseDeck(activeCase.id);
      renderDynamicRightPane();
    });

    workPane.querySelector('#tg-deck-list')?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-bucket-pick]');
      if (!btn) return;
      selectCardBucket(btn.dataset.cardId, btn.dataset.bucketPick, false);
    });

    workPane.querySelector('#tg-submit-btn')?.addEventListener('click', handleSubmitTriage);
  }

  // ---------- Post-Submission Debrief Renderer ----------

  function renderReviewCardItem(entry) {
    const { card, userChoice, status } = entry;
    const canHighlight = card.taxonomyId && (card.taxonomyId.startsWith('core_') || card.taxonomyId.startsWith('cond_'));

    let stateClass = 'is-correct';
    let statusBadge = '<span class="tr-badge tr-badge-ok">Tepat</span>';
    if (status === 'trap_hit') {
      stateClass = 'is-trap-hit';
      statusBadge = '<span class="tr-badge tr-badge-err">Jebakan Terpilih</span>';
    } else if (status === 'missed') {
      stateClass = 'is-missed';
      statusBadge = '<span class="tr-badge tr-badge-err">Wajib Terlewat</span>';
    } else if (status === 'partial') {
      stateClass = 'is-partial';
      statusBadge = '<span class="tr-badge tr-badge-warn">Kredit Parsial 65% (Tertukar Lapis)</span>';
    }

    return `
      <div class="tg-review-card ${stateClass}">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.45rem;">
          <div class="cs-card-badges">
            ${statusBadge}
            <span class="tr-badge">${escapeHtml(formatTrueBucketLabel(card.bucket, ui.drillMode))}</span>
            ${card.isCriticalTrap ? `<span class="tr-badge tr-badge-emergency">${ICONS.alert}<span>Jebakan Fatal OSCE</span></span>` : ''}
          </div>
          ${canHighlight ? `
            <button type="button" class="tr-btn tr-btn-ghost tr-btn-sm" data-debrief-highlight="${escapeHtml(card.taxonomyId)}" style="min-height:36px;padding:0.2rem 0.55rem;">
              ${ICONS.crosshair}
              <span>Sorot di Foto</span>
            </button>
          ` : ''}
        </div>

        <p class="tg-card-label">${escapeHtml(card.label)}</p>

        <p style="margin:0;font-size:0.8rem;color:var(--text-muted);">
          <strong>Jawaban Anda:</strong> ${escapeHtml(formatChoiceLabel(userChoice, ui.drillMode))}
          · <strong>Kunci:</strong> ${escapeHtml(formatTrueBucketLabel(card.bucket, ui.drillMode))}
        </p>

        <p class="tg-review-exp"><strong>Penjelasan Klinis:</strong> ${escapeHtml(card.explanation)}</p>
      </div>
    `;
  }

  function renderDebriefRightPane(workPane, activeCase, ev) {
    const H2 = hTag(1);
    const H3 = hTag(2);

    const missedAndPartial = [...ev.missedRequiredCards, ...ev.partialSwappedCards];

    workPane.innerHTML = `
      <div class="tg-debrief">
        <section class="tg-score-card" aria-labelledby="tg-debrief-heading">
          <div class="tg-score-top">
            <div>
              <span class="cs-step-kicker">HASIL EVALUASI TRIAGE ITEM PELAPORAN</span>
              <${H2} id="tg-debrief-heading" style="margin:0.2rem 0 0;font-size:1.15rem;">
                #${String(activeCase.number).padStart(2, '0')} · ${escapeHtml(activeCase.title)}
              </${H2}>
            </div>
            <div style="text-align:right;">
              <div class="tg-score-num">${ev.score}<span style="font-size:1.05rem;color:var(--text-muted);">/100</span></div>
              <span class="tr-badge ${ev.masteryTone}" style="margin-top:0.3rem;">${escapeHtml(ev.masteryLabel)}</span>
            </div>
          </div>

          <div class="tg-score-stats">
            <div class="tg-stat-pill">
              <span class="cs-vital-key">Jawaban Tepat</span>
              <span class="cs-vital-val">${ev.correctCards.length} / ${ui.shuffledDeck.length}</span>
            </div>
            <div class="tg-stat-pill">
              <span class="cs-vital-key">Wajib Terlewat</span>
              <span class="cs-vital-val">${ev.missedRequiredCards.length} item</span>
            </div>
            <div class="tg-stat-pill">
              <span class="cs-vital-key">Jebakan Terpilih</span>
              <span class="cs-vital-val">${ev.trapPickedCards.length} item</span>
            </div>
            <div class="tg-stat-pill">
              <span class="cs-vital-key">${ui.drillMode === '3-bucket' ? 'Tertukar Inti/Kond.' : 'Jebakan Fatal Kena'}</span>
              <span class="cs-vital-val">${ui.drillMode === '3-bucket' ? `${ev.partialSwappedCards.length} item` : `${ev.criticalTrapsHit.length}`}</span>
            </div>
          </div>

          <div class="cs-script-callout">
            <span class="cs-script-callout-label">KUNCI KESAN RADIOLOGIS KASUS INI (SOROTAN ROI PADA ILUMINATOR TELAH DIBUKA)</span>
            <p class="cs-script-callout-text">"${escapeHtml(activeCase.conclusion?.fkuiImpression || activeCase.title)}"</p>
          </div>

          ${ev.criticalTrapsHit.length > 0 ? `
            <div class="cs-emergency-alert" role="alert">
              ${ICONS.alert}
              <div>
                <p class="cs-emergency-title">Peringatan Konsep Kritis FKUI (${ev.criticalTrapsHit.length} Jebakan Fatal Terpicu!)</p>
                <ul style="margin:0.35rem 0 0;padding-left:1.15rem;font-size:0.86rem;line-height:1.5;color:var(--text-primary);">
                  ${ev.criticalTrapsHit.map((ct) => `
                    <li><strong>${escapeHtml(ct.label)}</strong>: ${escapeHtml(ct.explanation)}</li>
                  `).join('')}
                </ul>
              </div>
            </div>
          ` : ''}

          <div style="display:flex;flex-wrap:wrap;gap:0.55rem;padding-top:0.25rem;">
            <button type="button" class="tr-btn tr-btn-primary" id="tg-next-random-case">
              ${ICONS.shuffle}
              <span>Coba Kasus Acak Berikutnya</span>
            </button>
            <button type="button" class="tr-btn" id="tg-go-osce-sim">
              ${ICONS.clock}
              <span>Lanjut Simulasi Lisan OSCE Kasus Ini</span>
            </button>
            <button type="button" class="tr-btn" id="tg-go-guided-study">
              ${ICONS.bookOpen}
              <span>Baca Terpandu 6 Langkah Kasus Ini</span>
            </button>
            <button type="button" class="tr-btn tr-btn-ghost" id="tg-retry-same-case">
              ${ICONS.reset}
              <span>Ulangi Triage Kasus Ini</span>
            </button>
          </div>
        </section>

        <section class="tg-group-section" aria-labelledby="tg-grp-traps">
          <${H3} id="tg-grp-traps" style="margin:0;font-size:1rem;">
            1. Jebakan yang Terpilih (${ev.trapPickedCards.length})
          </${H3}>
          ${ev.trapPickedCards.length === 0 ? `
            <p style="margin:0;font-size:0.86rem;color:var(--tr-ok-text);">
              Sempurna: Anda berhasil menolak seluruh distraktor salah organ, jebakan proyeksi, dan sub-item fiktif pada kasus ini.
            </p>
          ` : ev.trapPickedCards.map(renderReviewCardItem).join('')}
        </section>

        <section class="tg-group-section" aria-labelledby="tg-grp-missed">
          <${H3} id="tg-grp-missed" style="margin:0;font-size:1rem;">
            2. Item Wajib yang Terlewat${ui.drillMode === '3-bucket' ? ' atau Tertukar Lapis' : ''} (${missedAndPartial.length})
          </${H3}>
          ${missedAndPartial.length === 0 ? `
            <p style="margin:0;font-size:0.86rem;color:var(--tr-ok-text);">
              Lengkap: Tidak ada satu pun item wajib inti maupun sub-item patologi kondisional yang terlewat.
            </p>
          ` : missedAndPartial.map(renderReviewCardItem).join('')}
        </section>

        <section class="tg-group-section" aria-labelledby="tg-grp-correct">
          <${H3} id="tg-grp-correct" style="margin:0;font-size:1rem;">
            3. Jawaban Tepat (${ev.correctCards.length})
          </${H3}>
          ${ev.correctCards.length === 0 ? `
            <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);">Belum ada kartu yang terklasifikasi dengan tepat pada percobaan ini.</p>
          ` : ev.correctCards.map(renderReviewCardItem).join('')}
        </section>
      </div>
    `;

    workPane.querySelector('#tg-next-random-case')?.addEventListener('click', () => {
      const appState = getState ? getState() : {};
      const pool = ui.lastRandomScope === 'all' ? allCases : (corePool.length > 0 ? corePool : allCases);
      const picked = pickRandomCase(pool, activeCase.id, appState);
      if (picked) {
        loadCaseDeck(picked.id);
        renderFullView();
        if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'auto' });
      }
    });

    workPane.querySelector('#tg-retry-same-case')?.addEventListener('click', () => {
      loadCaseDeck(activeCase.id);
      renderFullView();
    });

    workPane.querySelector('#tg-go-osce-sim')?.addEventListener('click', () => {
      if (typeof navigate === 'function') navigate('simulasi', { caseId: activeCase.id });
    });

    workPane.querySelector('#tg-go-guided-study')?.addEventListener('click', () => {
      if (typeof navigate === 'function') navigate('kasus', { caseId: activeCase.id });
    });

    workPane.querySelectorAll('button[data-debrief-highlight]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const taxId = btn.dataset.debriefHighlight;
        if (pacsController) {
          if (typeof pacsController.toggleRois === 'function') pacsController.toggleRois(true);
          if (typeof pacsController.highlightByTaxonomy === 'function') {
            pacsController.highlightByTaxonomy(taxId);
          }
        }
        containerEl.querySelector('#tg-viewer-pane')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });
  }

  // ---------- Mount Lifecycle ----------

  containerEl.addEventListener('keydown', onKeyDown);

  const unsubscribe = typeof onStateChange === 'function'
    ? onStateChange(() => {
        renderTopSetupSlot();
      })
    : null;

  renderFullView();

  return {
    destroy() {
      containerEl.removeEventListener('keydown', onKeyDown);
      if (typeof unsubscribe === 'function') unsubscribe();
      destroyPacs();
      containerEl.innerHTML = '';
    }
  };
}
