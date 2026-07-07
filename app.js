import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js';
import { getAuth, signInAnonymously } from 'https://www.gstatic.com/firebasejs/10.13.2/firebase-auth.js';
import { getDatabase, onValue, ref, set, update } from 'https://www.gstatic.com/firebasejs/10.13.2/firebase-database.js';

const firebaseConfig = {
  apiKey: 'AIzaSyA8usqh5zoUcxI_BaIlxzd2Glhg4WSSeqE',
  authDomain: 'statscov-e6db1.firebaseapp.com',
  databaseURL: 'https://statscov-e6db1-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'statscov-e6db1',
  storageBucket: 'statscov-e6db1.firebasestorage.app',
  messagingSenderId: '298231661904',
  appId: '1:298231661904:web:statscovpwa'
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const CACHE_KEY = 'stats-cov-root-cache-COV83';
const SESSION_ROLE_KEY = 'stats-cov-role-v2';

const state = {
  root: null,
  activeSeasonId: null,
  activeView: 'home',
  rankingMode: 'table',
  compoMode: 'field',
  activeMatchId: null,
  matchDetailMode: 'stats',
  resultsFilter: 'all',
  hasFirebaseError: false,
  lastUpdated: null,
  deferredInstallPrompt: null,
  authReady: false,
  userMode: null,
  bootCoachOpen: false,
  bootAccessRole: 'coach',
  coachCodeInput: '',
  coachCodeError: '',
  completeMatchStep: 'menu',
  coachSaving: false,
  coachPresenceEdits: null,
  coachYellowEdits: null,
  coachBlueEdits: null,
  coachYellowLines: null,
  coachBlueLines: null,
  coachSelectedLane: 'GB',
  presenceScrollTop: 0,
  editingMatchId: null,
  scoreYellowGoals: null,
  scoreYellowAssists: null,
  scoreBlueGoals: null,
  scoreBlueAssists: null,
  scoreYellowMvpId: '',
  scoreBlueMvpId: '',
  activePlayerId: null,
  playerPositionsEditId: null,
  playerPositionsDraft: [],
  playerPositionsSaving: false,
  coachYellowSlots: null,
  coachBlueSlots: null,
  adminElevenSlots: null,
  adminElevenBenchIds: null,
  adminElevenSelectedSlot: 'GB',
  scrollMemory: {},
  lastScoreAnchor: null,
  ballonOrIndex: 0,
  ballonOrPaused: false,
  ballonOrTimer: null,
  cupPhase: 'groups',
  cupGroup: 'A',
  cupPhaseScrollLeft: 0,
  cupGroupScrollLeft: 0,
  cupShareScrollLeft: 0,
  uclPhase: 'league',
  uclPhaseScrollLeft: 0,
  uclShareScrollLeft: 0,
  superCupTab: 'match',
  playersSearch: '',
  playersSort: 'rank',
  playersPosition: 'all',
  playersStatus: 'active',
  playersViewMode: 'cards',
  trophyPage: 0,
  archiveSelectedSeasonId: null,
  archiveCompare: false,
  bettingAddChoice: null,
  bettingSelectedMatchId: '',
};

const els = {
  topbar: document.getElementById('topbar'),
  headerLeft: document.getElementById('headerLeft'),
  headerHomeBtn: document.getElementById('headerHomeBtn'),
  seasonBtn: document.getElementById('seasonBtn'),
  bottomNav: document.querySelector('.bottom-nav'),
  seasonDialog: document.getElementById('seasonDialog'),
  seasonList: document.getElementById('seasonList'),
  playerDialog: document.getElementById('playerDialog'),
  playerDialogTitle: document.getElementById('playerDialogTitle'),
  playerDialogBody: document.getElementById('playerDialogBody'),
  matchDialog: document.getElementById('matchDialog'),
  matchDialogTitle: document.getElementById('matchDialogTitle'),
  matchDialogBody: document.getElementById('matchDialogBody'),
  firebaseBanner: document.getElementById('firebaseBanner'),
  viewMount: document.getElementById('viewMount'),
  loadingTemplate: document.getElementById('loadingTemplate'),
  errorTemplate: document.getElementById('errorTemplate'),
  featureDialog: document.getElementById('featureDialog'),
  featureDialogTitle: document.getElementById('featureDialogTitle'),
  featureDialogBody: document.getElementById('featureDialogBody'),
  installDialog: document.getElementById('installDialog'),
  installDialogBody: document.getElementById('installDialogBody'),
  actionDialog: document.getElementById('actionDialog'),
  actionDialogTitle: document.getElementById('actionDialogTitle'),
  actionDialogBody: document.getElementById('actionDialogBody'),
  actionDialogCancel: document.getElementById('actionDialogCancel'),
  actionDialogConfirm: document.getElementById('actionDialogConfirm'),
  actionDialogClose: document.getElementById('actionDialogClose'),
  backTopBtn: document.getElementById('backTopBtn')
};

const navButtons = [...document.querySelectorAll('.nav-btn')];

const PLAYER_ROLE_MAP = {
  kamel: ['BU', 'AC', 'AD', 'AG'],
  youri: ['DD', 'DG', 'DC'],
  thomas: ['DD', 'AD', 'DG', 'AG'],
  antho: ['DC'],
  charles: ['DG', 'DD', 'DC'],
  yann: ['DC', 'DD', 'DG', 'MDC'],
  fabien: ['MC', 'MDC', 'MD', 'MOC'],
  mehdi: ['MC', 'MDC', 'MOC'],
  daniel: ['MDC', 'MC', 'MOC', 'DC'],
  christophe: ['AC', 'BU', 'GB'],
  pg: ['DC', 'DG', 'DD'],
  sofiane: ['BU', 'AC', 'MOC'],
  raphael: ['MDC', 'MC', 'MOC', 'DC'],
  baks: ['BU', 'AC', 'AD', 'AG'],
  ziane: ['MOC', 'MC', 'MDC'],
  bruno: ['DC', 'DD', 'DG'],
  matteo: ['DD', 'DG'],
  laurent: ['MD', 'MG', 'MC'],
  maxime: ['DG', 'MG', 'AG'],
  eric: ['DC', 'DD'],
  tayeb: ['MOC', 'MC', 'MDC'],
  jean_mi: ['AG', 'MG', 'GB'],
  arnaud: ['MD', 'AD', 'AG', 'GB'],
  farez: ['MOC', 'MDC', 'MC'],
  jimmy: ['MC', 'MDC', 'MG', 'MOC'],
  william: ['AD', 'MD'],
  igor: ['MOC', 'MC', 'MDC'],
  gregoire: ['MOC', 'MC', 'MDC'],
  regis: ['GB'],
  achour: ['MC', 'MOC', 'AD'],
  julien: ['MG', 'DG', 'AG']
};

const POSITION_OPTIONS = ['GB','DD','DC','DG','MDC','MC','MOC','MD','MG','AD','AC','AG','BU'];
const COMPO_POSITION_OPTIONS = ['AG','ACG','BU','ACD','AD','MoCG','MoC','MoCD','MG','MCG','MC','MCD','MD','MDCG','MDC','MDCD','DG','DCG','DC','DCD','DD','GB'];
const COMPO_POSITION_LABELS = { MOC: 'MoC', MoC: 'MoC', MoCG: 'MoCG', MoCD: 'MoCD' };
const COMPO_SLOT_TO_GENERIC = {
  GB: ['GB'],
  DG: ['DG', 'DD', 'DC'],
  DCG: ['DC'],
  DC: ['DC'],
  DCD: ['DC'],
  DD: ['DD', 'DG', 'DC'],
  MDCG: ['MDC', 'MC'],
  MDC: ['MDC', 'MC'],
  MDCD: ['MDC', 'MC'],
  MG: ['MG', 'MC', 'MOC', 'AG'],
  MCG: ['MC', 'MDC', 'MOC'],
  MC: ['MC', 'MDC', 'MOC'],
  MCD: ['MC', 'MDC', 'MOC'],
  MD: ['MD', 'MC', 'MOC', 'AD'],
  MoCG: ['MOC', 'MC', 'MDC', 'AC'],
  MoC: ['MOC', 'MC', 'MDC', 'AC'],
  MoCD: ['MOC', 'MC', 'MDC', 'AC'],
  AG: ['AG', 'AD', 'AC', 'BU'],
  ACG: ['AC', 'BU', 'AG', 'AD'],
  BU: ['BU', 'AC', 'AG', 'AD'],
  ACD: ['AC', 'BU', 'AG', 'AD'],
  AD: ['AD', 'AG', 'AC', 'BU']
};
const MODEL_FIELD_SIZE = { width: 1152, height: 2048 };
const POSITION_FIELD_COORDS = {
  AG: { x: 66, y: 250, w: 148, h: 212 },
  ACG: { x: 278, y: 252, w: 148, h: 212 },
  BU: { x: 502, y: 248, w: 148, h: 212 },
  ACD: { x: 726, y: 252, w: 148, h: 212 },
  AD: { x: 938, y: 250, w: 148, h: 212 },
  MoCG: { x: 282, y: 532, w: 148, h: 212 },
  MoC: { x: 502, y: 530, w: 148, h: 212 },
  MoCD: { x: 722, y: 532, w: 148, h: 212 },
  MG: { x: 60, y: 794, w: 148, h: 212 },
  MCG: { x: 276, y: 796, w: 148, h: 212 },
  MC: { x: 502, y: 794, w: 148, h: 212 },
  MCD: { x: 728, y: 796, w: 148, h: 212 },
  MD: { x: 944, y: 794, w: 148, h: 212 },
  MDCG: { x: 280, y: 1070, w: 148, h: 212 },
  MDC: { x: 502, y: 1068, w: 148, h: 212 },
  MDCD: { x: 724, y: 1070, w: 148, h: 212 },
  DG: { x: 60, y: 1362, w: 148, h: 212 },
  DCG: { x: 276, y: 1364, w: 148, h: 212 },
  DC: { x: 502, y: 1364, w: 148, h: 212 },
  DCD: { x: 728, y: 1364, w: 148, h: 212 },
  DD: { x: 944, y: 1362, w: 148, h: 212 },
  GB: { x: 502, y: 1710, w: 148, h: 212 }
};
function getAdjustedFieldCoords(position) {
  const coords = POSITION_FIELD_COORDS[position];
  if (!coords) return null;
  const scale = 1.25;
  const width = coords.w * scale;
  const height = coords.h * scale;
  const x = coords.x - (width - coords.w) / 2;
  let y = coords.y - (height - coords.h) / 2;
  if (position === 'GB') y += coords.h * 0.05;
  return { x, y, w: width, h: height };
}

function positionFieldPercent(position) {
  const coords = getAdjustedFieldCoords(position);
  if (!coords) return { left: 50, top: 50, width: 12, height: 10 };
  return {
    left: (coords.x / MODEL_FIELD_SIZE.width) * 100,
    top: (coords.y / MODEL_FIELD_SIZE.height) * 100,
    width: (coords.w / MODEL_FIELD_SIZE.width) * 100,
    height: (coords.h / MODEL_FIELD_SIZE.height) * 100,
    centerX: ((coords.x + coords.w / 2) / MODEL_FIELD_SIZE.width) * 100,
    centerY: ((coords.y + coords.h / 2) / MODEL_FIELD_SIZE.height) * 100
  };
}
const SHARE_TEMPLATE_FIELDS = {
  yellow: { x: 34, y: 114, width: 700, height: 880 },
  blue: { x: 802, y: 114, width: 700, height: 880 }
};
const ASSET_PATHS = {
  logo: 'logo-cov.webp',
  Terrain: 'Terrain.webp',
  ModelCompo: 'ModelCompo.webp',
  PlayerCardTemplate: 'PlayerCardTemplate.webp',
  BallonOrCardTemplate: 'BallonOrCardTemplate.webp',
  CupWinnerWhite: 'CupWinnerWhite.webp',
  CupWinnerBlack: 'CupWinnerBlack.webp',
  WinCup_N1: 'WinCup_N1.webp',
  WinCup_N2: 'WinCup_N2.webp',
  SuperCup_N1: 'SuperCup_N1.webp',
  SuperCup_N2: 'SuperCup_N2.webp',
  TrophyRoomLayout: 'TrophyRoomShowcase.webp',
  UclWinner_N1: 'UclWinner_N1.webp',
  UclWinner_N2: 'UclWinner_N2.webp',
  Boot_Player: 'MaillotDomicile.webp',
  Boot_Coach: 'MaillotExterier.webp',
  Boot_President: 'MaillotThird.webp',
  ChampionTrophy: 'ChampionTrophy.webp',
  GoldenBootTrophy: 'GoldenBootTrophy.webp',
  MVPTrophy: 'MVPTrophy.webp',
  PlaymakerTrophy: 'PlaymakerTrophy.webp',
  Champion_1: 'Champion_1.webp',
  Champion_2: 'Champion_2.webp',
  Scorer_1: 'Scorer_1.webp',
  Scorer_2: 'Scorer_2.webp',
  MVP_1: 'MVP_1.webp',
  MVP_2: 'MVP_2.webp',
  Playmaker_1: 'Playmaker_1.webp',
  Playmaker_2: 'Playmaker_2.webp',
  Avatar_B1: 'Avatar_B1.webp',
  Avatar_B2: 'Avatar_B2.webp',
  Avatar_J1: 'Avatar_J1.webp',
  Avatar_J2: 'Avatar_J2.webp',
  Avatar_N1: 'Avatar_N1.webp',
  Avatar_N2: 'Avatar_N2.webp',
  Avatar_BG1: 'Avatar_BG1.webp',
  Avatar_BG2: 'Avatar_BG2.webp',
  Avatar_G1: 'Avatar_G1.webp',
  Avatar_G2: 'Avatar_G2.webp',
  Avatar_JG1: 'Avatar_JG1.webp',
  Avatar_JG2: 'Avatar_JG2.webp',
  MVP_B1: 'MVP_B1.webp',
  MVP_B2: 'MVP_B2.webp',
  MVP_J1: 'MVP_J1.webp',
  MVP_J2: 'MVP_J2.webp',
};

function assetPath(name, fallback = '') {
  return ASSET_PATHS[name] || fallback;
}

function getPlayerPositions(player) {
  if (!player) return [];
  const raw = Array.isArray(player.preferredPositions) && player.preferredPositions.length
    ? player.preferredPositions
    : Array.isArray(player.positions) && player.positions.length
      ? player.positions
      : PLAYER_ROLE_MAP[player.playerId] || [];
  return [...new Set(raw.map((v) => String(v || '').trim()).filter(Boolean))];
}

function positionsText(player) {
  const positions = getPlayerPositions(player);
  return positions.length ? positions.join(' > ') : 'Aucun poste défini';
}

function compoPositionLabel(position) {
  return COMPO_POSITION_LABELS[position] || position;
}

function emptyDetailedSlots() {
  return Object.fromEntries(COMPO_POSITION_OPTIONS.map((position) => [position, '']));
}

function hasDetailedSlots(payload) {
  return !!(payload && typeof payload === 'object' && COMPO_POSITION_OPTIONS.some((position) => Object.prototype.hasOwnProperty.call(payload, position)));
}

function detailedSlotsFromIds(ids = []) {
  const slots = emptyDetailedSlots();
  const rows = arrangeTeamSimple(ids);
  const defenseMapByCount = { 0: [], 1: ['DC'], 2: ['DCG', 'DCD'], 3: ['DCG', 'DC', 'DCD'], 4: ['DG', 'DCG', 'DCD', 'DD'], 5: ['DG', 'DCG', 'DC', 'DCD', 'DD'] };
  const midfieldMapByCount = { 0: [], 1: ['MoC'], 2: ['MCG', 'MCD'], 3: ['MG', 'MC', 'MD'], 4: ['MG', 'MCG', 'MCD', 'MD'], 5: ['MDCG', 'MDC', 'MDCD', 'MoCG', 'MoC'] };
  const attackMapByCount = { 0: [], 1: ['BU'], 2: ['ACG', 'ACD'], 3: ['AG', 'BU', 'AD'], 4: ['AG', 'ACG', 'ACD', 'AD'], 5: ['AG', 'ACG', 'BU', 'ACD', 'AD'] };
  if (rows.goalkeeper[0]) slots.GB = rows.goalkeeper[0];
  (defenseMapByCount[rows.defense.length] || defenseMapByCount[5]).forEach((position, index) => { slots[position] = rows.defense[index] || ''; });
  (midfieldMapByCount[rows.midfield.length] || midfieldMapByCount[5]).forEach((position, index) => { slots[position] = rows.midfield[index] || ''; });
  const attackIds = rows.attack.concat(rows.extras || []);
  (attackMapByCount[attackIds.length] || attackMapByCount[5]).forEach((position, index) => { slots[position] = attackIds[index] || ''; });
  return slots;
}

function detailedSlotsFromLegacyLines(lines, fallbackIds = []) {
  if (hasDetailedSlots(lines)) return normalizeDetailedSlots(lines);
  const slots = emptyDetailedSlots();
  const legacy = lines && typeof lines === 'object' ? lines : {};
  const gk = [...(legacy.gb || [])];
  const def = [...(legacy.dc || [])];
  const mid = [...(legacy.mc || [])];
  const att = [...(legacy.bu || [])];

  if (!gk.length && !def.length && !mid.length && !att.length) return detailedSlotsFromIds(fallbackIds);

  if (gk[0]) slots.GB = gk[0];
  const defMap = { 0: [], 1: ['DC'], 2: ['DCG', 'DCD'], 3: ['DCG', 'DC', 'DCD'], 4: ['DG', 'DCG', 'DCD', 'DD'], 5: ['DG', 'DCG', 'DC', 'DCD', 'DD'] };
  const midMap = { 0: [], 1: ['MoC'], 2: ['MCG', 'MCD'], 3: ['MG', 'MC', 'MD'], 4: ['MG', 'MCG', 'MCD', 'MD'], 5: ['MDCG', 'MDC', 'MDCD', 'MoCG', 'MoC'] };
  const attMap = { 0: [], 1: ['BU'], 2: ['ACG', 'ACD'], 3: ['AG', 'BU', 'AD'], 4: ['AG', 'ACG', 'ACD', 'AD'], 5: ['AG', 'ACG', 'BU', 'ACD', 'AD'] };
  (defMap[def.length] || defMap[5]).forEach((position, index) => { slots[position] = def[index] || ''; });
  (midMap[mid.length] || midMap[5]).forEach((position, index) => { slots[position] = mid[index] || ''; });
  (attMap[att.length] || attMap[5]).forEach((position, index) => { slots[position] = att[index] || ''; });
  return slots;
}

function normalizeDetailedSlots(slots, fallbackLines = null, fallbackIds = []) {
  if (hasDetailedSlots(slots)) {
    const normalized = emptyDetailedSlots();
    COMPO_POSITION_OPTIONS.forEach((position) => {
      const raw = slots[position];
      normalized[position] = Array.isArray(raw) ? String(raw[0] || '').trim() : String(raw || '').trim();
    });
    if (!normalized.MoC && slots.MOC) {
      const raw = slots.MOC;
      normalized.MoC = Array.isArray(raw) ? String(raw[0] || '').trim() : String(raw || '').trim();
    }
    return normalized;
  }
  if (fallbackLines && typeof fallbackLines === 'object') return detailedSlotsFromLegacyLines(fallbackLines, fallbackIds);
  if (fallbackIds?.length) return detailedSlotsFromIds(fallbackIds);
  return emptyDetailedSlots();
}

function flattenDetailedSlots(slots) {
  return COMPO_POSITION_OPTIONS.map((position) => slots?.[position]).filter(Boolean);
}

function legacyLinesFromDetailedSlots(slots) {
  const normalized = normalizeDetailedSlots(slots);
  return {
    gb: [normalized.GB].filter(Boolean),
    dc: [normalized.DG, normalized.DCG, normalized.DC, normalized.DCD, normalized.DD].filter(Boolean),
    mc: [normalized.MDCG, normalized.MDC, normalized.MDCD, normalized.MG, normalized.MCG, normalized.MC, normalized.MCD, normalized.MD, normalized.MoCG, normalized.MoC, normalized.MoCD, normalized.MOC].filter(Boolean),
    bu: [normalized.AG, normalized.ACG, normalized.BU, normalized.ACD, normalized.AD].filter(Boolean),
  };
}

function playerCanPlaySlot(player, slot) {
  if (!player || !slot) return false;
  const allowed = COMPO_SLOT_TO_GENERIC[slot] || [];
  const positions = getPlayerPositions(player);
  return positions.some((position) => allowed.includes(position));
}

function playerTeamImpact(playerId) {
  const all = {
    yellowMatches: 0, blueMatches: 0,
    yellowWins: 0, blueWins: 0,
    yellowDraws: 0, blueDraws: 0,
    yellowLosses: 0, blueLosses: 0,
    yellowGoalsFor: 0, yellowGoalsAgainst: 0,
    blueGoalsFor: 0, blueGoalsAgainst: 0
  };
  for (const match of completedMatches()) {
    const yellowIds = Array.isArray(match.teamYellowPlayerIds) ? match.teamYellowPlayerIds : [];
    const blueIds = Array.isArray(match.teamBluePlayerIds) ? match.teamBluePlayerIds : [];
    const ys = Number(match.yellowScore || 0);
    const bs = Number(match.blueScore || 0);
    if (yellowIds.includes(playerId)) {
      all.yellowMatches += 1;
      all.yellowGoalsFor += ys;
      all.yellowGoalsAgainst += bs;
      if (ys > bs) all.yellowWins += 1;
      else if (ys < bs) all.yellowLosses += 1;
      else all.yellowDraws += 1;
    }
    if (blueIds.includes(playerId)) {
      all.blueMatches += 1;
      all.blueGoalsFor += bs;
      all.blueGoalsAgainst += ys;
      if (bs > ys) all.blueWins += 1;
      else if (bs < ys) all.blueLosses += 1;
      else all.blueDraws += 1;
    }
  }
  return all;
}

function cloneTemplate(template) {
  return template.content.cloneNode(true);
}

function cacheRoot(root) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(root));
  } catch {}
}

function loadCachedRoot() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

async function exportAdminData() {
  if (!isPresident()) return;
  const rootData = state.root || loadCachedRoot();
  if (!rootData) {
    await showAppAlert('Aucune donnée à exporter.', 'Export Excel');
    return;
  }
  const exportedAt = new Date().toISOString();
  const datePart = exportedAt.slice(0, 10);
  const filename = `cov-export-${datePart}.xlsx`;
  const blob = createExcelExportBlob(rootData, exportedAt);

  try {
    const file = new File([blob], filename, { type: XLSX_MIME });
    if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ title: 'Export C.O.V', files: [file] });
      return;
    }
  } catch (error) {
    if (error?.name === 'AbortError') return;
    console.warn('Partage natif indisponible, téléchargement direct utilisé.', error);
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  await showAppAlert(`Export créé : ${filename}`, 'Export Excel');
}


function downloadBlobFile(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function exportAdminJsonBackup() {
  if (!isPresident()) return;
  const rootData = state.root || loadCachedRoot();
  if (!rootData) {
    await showAppAlert('Aucune donnée à exporter.', 'Backup JSON');
    return;
  }
  const exportedAt = new Date().toISOString();
  const payload = { exportedAt, appVersion: 'COV83', root: rootData };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
  const filename = `cov-backup-${exportedAt.slice(0, 10)}.json`;
  downloadBlobFile(blob, filename);
  await showAppAlert(`Backup créé : ${filename}`, 'Backup JSON');
}

async function importAdminJsonBackup(file) {
  if (!isPresident() || !file) return;
  let parsed = null;
  try {
    parsed = JSON.parse(await file.text());
  } catch {
    await showAppAlert('Fichier JSON illisible.', 'Importer JSON');
    return;
  }
  const nextRoot = parsed?.root && parsed.root.seasons ? parsed.root : (parsed?.seasons ? parsed : null);
  if (!nextRoot?.seasons || !nextRoot?.seasonIndex) {
    await showAppAlert('Backup invalide : seasons ou seasonIndex manquant.', 'Importer JSON');
    return;
  }
  const ok = await showAppConfirm('Importer ce backup va remplacer toutes les données actuelles de l’application.', 'Importer JSON', 'Importer', true);
  if (!ok) return;
  state.activeSeasonId = nextRoot.seasonIndex?.activeSeasonId || Object.keys(nextRoot.seasons || {})[0] || state.activeSeasonId;
  await persistWholeRoot(nextRoot);
  renderCurrentView();
}

const XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

function excelXmlEscape(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function excelSheetName(name, fallback = 'Feuille') {
  const clean = String(name || fallback).replace(/[\\/\?\*\[\]:]/g, ' ').trim() || fallback;
  return clean.slice(0, 31);
}

function excelColumnName(index) {
  let n = Number(index || 0) + 1;
  let out = '';
  while (n > 0) {
    const r = (n - 1) % 26;
    out = String.fromCharCode(65 + r) + out;
    n = Math.floor((n - 1) / 26);
  }
  return out;
}

function excelCellXml(value, rowIndex, colIndex, style = 4) {
  const ref = `${excelColumnName(colIndex)}${rowIndex}`;
  if (value === null || value === undefined || value === '') return `<c r="${ref}" s="${style}"/>`;
  if (typeof value === 'number' && Number.isFinite(value)) return `<c r="${ref}" s="${style}"><v>${value}</v></c>`;
  if (typeof value === 'boolean') return `<c r="${ref}" s="${style}" t="b"><v>${value ? 1 : 0}</v></c>`;
  return `<c r="${ref}" s="${style}" t="inlineStr"><is><t>${excelXmlEscape(value)}</t></is></c>`;
}

function excelBuildWorksheetXml(sheet) {
  const columns = sheet.columns || [];
  const rows = sheet.rows || [];
  const colCount = Math.max(1, columns.length);
  const title = sheet.title || sheet.name || '';
  const subtitle = sheet.subtitle || '';
  const headerRow = 4;
  const dataStart = 5;
  const dataEnd = rows.length ? dataStart + rows.length - 1 : dataStart;
  const colXml = columns.map((col, idx) => `<col min="${idx + 1}" max="${idx + 1}" width="${Number(col.width || 14)}" customWidth="1"/>`).join('');
  const titleRow = `<row r="1" ht="28" customHeight="1">${excelCellXml(title, 1, 0, 1)}</row>`;
  const subtitleRow = `<row r="2" ht="21" customHeight="1">${excelCellXml(subtitle, 2, 0, 2)}</row>`;
  const headerCells = columns.map((col, idx) => excelCellXml(col.label || col.key || '', headerRow, idx, 3)).join('');
  const bodyRows = rows.map((row, rowIdx) => {
    const r = dataStart + rowIdx;
    const cells = columns.map((col, colIdx) => {
      const value = row[col.key];
      const style = col.type === 'number' ? 5 : col.type === 'decimal' ? 6 : col.type === 'percent' ? 7 : 4;
      return excelCellXml(value, r, colIdx, style);
    }).join('');
    return `<row r="${r}">${cells}</row>`;
  }).join('');
  const lastCol = excelColumnName(colCount - 1);
  const autoFilter = rows.length ? `<autoFilter ref="A${headerRow}:${lastCol}${dataEnd}"/>` : '';
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheetViews><sheetView workbookViewId="0"><pane ySplit="4" topLeftCell="A5" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
  <cols>${colXml}</cols>
  <sheetData>${titleRow}${subtitleRow}<row r="3"></row><row r="${headerRow}">${headerCells}</row>${bodyRows}</sheetData>
  ${autoFilter}
</worksheet>`;
}

function excelWorkbookXml(sheets) {
  const sheetNodes = sheets.map((sheet, idx) => `<sheet name="${excelXmlEscape(excelSheetName(sheet.name, `Feuille ${idx + 1}`))}" sheetId="${idx + 1}" r:id="rId${idx + 1}"/>`).join('');
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><bookViews><workbookView/></bookViews><sheets>${sheetNodes}</sheets></workbook>`;
}

function excelWorkbookRelsXml(sheets) {
  const rels = sheets.map((sheet, idx) => `<Relationship Id="rId${idx + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${idx + 1}.xml"/>`).join('');
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${rels}<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`;
}

function excelContentTypesXml(sheets) {
  const sheetOverrides = sheets.map((sheet, idx) => `<Override PartName="/xl/worksheets/sheet${idx + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('');
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>${sheetOverrides}</Types>`;
}

function excelStylesXml() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <numFmts count="1"><numFmt numFmtId="164" formatCode="0.0%"/></numFmts>
  <fonts count="4"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="18"/><color rgb="FF111827"/><name val="Calibri"/></font><font><sz val="11"/><color rgb="FF6B7280"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts>
  <fills count="5"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF111827"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF3F4F6"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFFD55C"/><bgColor indexed="64"/></patternFill></fill></fills>
  <borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFE5E7EB"/></left><right style="thin"><color rgb="FFE5E7EB"/></right><top style="thin"><color rgb="FFE5E7EB"/></top><bottom style="thin"><color rgb="FFE5E7EB"/></bottom><diagonal/></border></borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="8"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="0" fontId="3" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1"/><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="right"/></xf><xf numFmtId="2" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/></cellXfs>
  <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;
}

function excelCoreXml(exportedAt) {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>C.O.V Export</dc:title><dc:creator>C.O.V</dc:creator><cp:lastModifiedBy>C.O.V</cp:lastModifiedBy><dcterms:created xsi:type="dcterms:W3CDTF">${excelXmlEscape(exportedAt)}</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">${excelXmlEscape(exportedAt)}</dcterms:modified></cp:coreProperties>`;
}

function excelAppXml(sheets) {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"><Application>C.O.V</Application><DocSecurity>0</DocSecurity><ScaleCrop>false</ScaleCrop><HeadingPairs><vt:vector size="2" baseType="variant"><vt:variant><vt:lpstr>Worksheets</vt:lpstr></vt:variant><vt:variant><vt:i4>${sheets.length}</vt:i4></vt:variant></vt:vector></HeadingPairs><TitlesOfParts><vt:vector size="${sheets.length}" baseType="lpstr">${sheets.map((s) => `<vt:lpstr>${excelXmlEscape(excelSheetName(s.name))}</vt:lpstr>`).join('')}</vt:vector></TitlesOfParts><Company>C.O.V</Company></Properties>`;
}

function crc32(bytes) {
  if (!crc32.table) {
    crc32.table = Array.from({ length: 256 }, (_, n) => {
      let c = n;
      for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      return c >>> 0;
    });
  }
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) crc = crc32.table[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function dosDateTime(date = new Date()) {
  const time = ((date.getHours() & 31) << 11) | ((date.getMinutes() & 63) << 5) | Math.floor(date.getSeconds() / 2);
  const year = Math.max(1980, date.getFullYear()) - 1980;
  const day = ((year & 127) << 9) | (((date.getMonth() + 1) & 15) << 5) | (date.getDate() & 31);
  return { time, day };
}

function uint16(value) { const out = new Uint8Array(2); new DataView(out.buffer).setUint16(0, value, true); return out; }
function uint32(value) { const out = new Uint8Array(4); new DataView(out.buffer).setUint32(0, value >>> 0, true); return out; }

function createZipBlob(entries) {
  const encoder = new TextEncoder();
  const now = dosDateTime(new Date());
  const parts = [];
  const central = [];
  let offset = 0;
  entries.forEach((entry) => {
    const nameBytes = encoder.encode(entry.name);
    const data = typeof entry.content === 'string' ? encoder.encode(entry.content) : entry.content;
    const crc = crc32(data);
    const local = [uint32(0x04034b50), uint16(20), uint16(0), uint16(0), uint16(now.time), uint16(now.day), uint32(crc), uint32(data.length), uint32(data.length), uint16(nameBytes.length), uint16(0), nameBytes, data];
    local.forEach((part) => { parts.push(part); offset += part.length; });
    central.push({ nameBytes, crc, size: data.length, offset: offset - local.reduce((sum, part) => sum + part.length, 0) });
  });
  const centralStart = offset;
  central.forEach((entry) => {
    const header = [uint32(0x02014b50), uint16(20), uint16(20), uint16(0), uint16(0), uint16(now.time), uint16(now.day), uint32(entry.crc), uint32(entry.size), uint32(entry.size), uint16(entry.nameBytes.length), uint16(0), uint16(0), uint16(0), uint16(0), uint32(0), uint32(entry.offset), entry.nameBytes];
    header.forEach((part) => { parts.push(part); offset += part.length; });
  });
  const centralSize = offset - centralStart;
  [uint32(0x06054b50), uint16(0), uint16(0), uint16(central.length), uint16(central.length), uint32(centralSize), uint32(centralStart), uint16(0)].forEach((part) => parts.push(part));
  return new Blob(parts, { type: XLSX_MIME });
}

function presentIdsForCompletedMatch(match) {
  const ids = new Set([...(match?.teamYellowPlayerIds || []), ...(match?.teamBluePlayerIds || [])]);
  (match?.presences || []).forEach((item) => { if (item?.present && item.playerId) ids.add(item.playerId); });
  const contribs = Array.isArray(match?.contributions) && match.contributions.length ? match.contributions : buildMatchContributions(match || {});
  contribs.forEach((row) => { if (Number(row.matchesPlayed || 0) > 0 && row.playerId) ids.add(row.playerId); });
  return ids;
}

function exportTableRows() {
  const seasonLabel = currentSeasonDisplay();
  const completed = completedMatches(matchesAscending());
  const aggregate = aggregatePlayersFromMatches(matches());
  const ranked = rankingPlayers(aggregate.length ? aggregate : players());
  const activePlayers = [...players()].filter((player) => !isPlayerArchived(player)).sort((a, b) => normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)));
  const playerName = (id) => playerById(id)?.displayName || id || '';
  const dateOf = (match) => match.dateLabel || match.dateIso || '';
  const presentIdsForMatch = presentIdsForCompletedMatch;
  const goalsText = (goals = [], key = 'scorerPlayerId') => goals.map((goal) => playerName(goal?.[key])).filter(Boolean).join(', ');
  const slotLine = (match, teamKey = 'yellow') => {
    const slots = sourceTeamSlots(match, teamKey);
    const detailed = COMPO_POSITION_OPTIONS
      .map((position) => slots[position] ? `${position}: ${playerName(slots[position])}` : '')
      .filter(Boolean)
      .join(' | ');
    if (detailed) return detailed;
    const ids = teamKey === 'blue' ? (match.teamBluePlayerIds || []) : (match.teamYellowPlayerIds || []);
    return ids.map(playerName).filter(Boolean).join(', ');
  };
  const rankedEligible = ranked.filter((player) => Number(player.matchesPlayed || 0) > 0 || Number(player.points || 0) > 0 || Number(player.goals || 0) || Number(player.assists || 0) || Number(player.mvps || 0));
  const rankingRows = rankedEligible.map((player) => {
    const overall = playerOverallRating(player.playerId);
    return {
      rang: Number(player.classement || 0), joueur: player.displayName, poste: getPlayerPositions(player).join(', '), j: Number(player.matchesPlayed || 0), pts: Number(player.points || 0), v: Number(player.wins || 0), n: Number(player.draws || 0), d: Number(player.losses || 0), bp: Number(player.goalsFor || 0), bc: Number(player.goalsAgainst || 0), diff: Number(player.goalDifference || 0), buts: Number(player.goals || 0), passes: Number(player.assists || 0), mvp: Number(player.mvps || 0), victoire: fmtPct(player.victoryRate), noteBase: Number(overall.base || 0), evolution: Number(overall.delta || 0), note: Number(overall.rating || 0)
    };
  });
  const presenceRows = completed.map((match) => {
    const present = presentIdsForMatch(match);
    const row = { date: dateOf(match) };
    activePlayers.forEach((player) => { row[player.playerId] = present.has(player.playerId) ? 'OUI' : 'NON'; });
    return row;
  });
  const compoRows = completed.map((match) => ({
    date: dateOf(match), jaune: slotLine(match, 'yellow'), bleu: slotLine(match, 'blue'), mvpJaune: playerName(match.yellowMvpPlayerId), mvpBleu: playerName(match.blueMvpPlayerId)
  }));
  const resultRows = completed.map((match) => ({
    date: dateOf(match), jaune: Number(match.yellowScore || 0), bleu: Number(match.blueScore || 0), resultat: Number(match.yellowScore || 0) > Number(match.blueScore || 0) ? 'Jaune' : Number(match.blueScore || 0) > Number(match.yellowScore || 0) ? 'Bleu' : 'Nul', buteursJaune: goalsText(match.yellowGoals || [], 'scorerPlayerId'), buteursBleu: goalsText(match.blueGoals || [], 'scorerPlayerId'), passeursJaune: goalsText(match.yellowGoals || [], 'assistPlayerId'), passeursBleu: goalsText(match.blueGoals || [], 'assistPlayerId')
  }));
  const metricRows = (metric, label) => rankedEligible
    .filter((player) => Number(player[metric] || 0) > 0 || Number(player.matchesPlayed || 0) > 0)
    .sort((a, b) => Number(b[metric] || 0) - Number(a[metric] || 0) || Number(a.classement || 999) - Number(b.classement || 999) || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)))
    .map((player, index) => ({ rang: index + 1, joueur: player.displayName, [label]: Number(player[metric] || 0), j: Number(player.matchesPlayed || 0), moyenne: (Number(player[metric] || 0) / Math.max(1, Number(player.matchesPlayed || 0))).toFixed(2), classement: Number(player.classement || 0) }));
  const ballonRows = [...ballonOrPlayers()]
    .sort((a, b) => Number(a.ballonOrRank || 999) - Number(b.ballonOrRank || 999))
    .map((player) => ({
      rang: Number(player.ballonOrRank || 0), joueur: player.displayName, score: Number(player.ballonOrScore || 0), classementGeneral: Number(player.classement || 0), j: Number(player.matchesPlayed || 0), pts: Number(player.points || 0), ba: Number(player.goals || 0) + Number(player.assists || 0), mvp: Number(player.mvps || 0)
    }));
  const exportTotals = seasonTotalsFromMatches(matchesAscending(), state.activeSeasonId);
  const totalGoals = exportTotals.totalGoals;
  const exportMatchdays = seasonMatchdayTotal(state.activeSeasonId);
  const avgPresence = isLegacy2425Season(state.activeSeasonId)
    ? Math.round(seasonAveragePresenceFromPlayers(state.activeSeasonId))
    : (completed.length ? Math.round(completed.reduce((sum, match) => sum + presentIdsForMatch(match).size, 0) / completed.length) : 0);
  const summaryRows = [
    { indicateur: 'Saison', valeur: seasonLabel },
    { indicateur: 'Journées clôturées', valeur: exportMatchdays || completed.length },
    { indicateur: 'Joueurs au classement', valeur: rankedEligible.length },
    { indicateur: 'Buts inscrits', valeur: totalGoals },
    { indicateur: 'Moyenne présents', valeur: avgPresence },
    ...seasonSummaryRows().map(([indicateur, valeur]) => ({ indicateur, valeur })),
    { indicateur: 'Règle Ballon d’Or', valeur: "30% note / journée · 10% note / match harmonisée · 30% Vincennes Coupe · 30% Champion's League · bonus vainqueur Trophée des Champions" },
    { indicateur: 'Règle note générale', valeur: '30% /Journée + 70% /match harmonisé · note base ± évolution' },
  ];
  return {
    rankingRows,
    presenceRows,
    presenceColumns: [{ key: 'date', label: 'Date', width: 14 }, ...activePlayers.map((player) => ({ key: player.playerId, label: player.displayName, width: 14 }))],
    compoRows,
    resultRows,
    scorerRows: metricRows('goals', 'buts'),
    passerRows: seasonHasAssistStats(state.activeSeasonId) ? metricRows('assists', 'passes') : [],
    mvpRows: metricRows('mvps', 'mvp'),
    ballonRows,
    summaryRows,
  };
}

function createExcelExportBlob(rootData, exportedAt) {
  const data = exportTableRows(rootData);
  const seasonLabel = currentSeasonDisplay();
  const subtitle = `Saison ${seasonLabel} · export ${new Date(exportedAt).toLocaleString('fr-FR')}`;
  const rankingColumns = [
    { key: 'rang', label: '#', width: 7, type: 'number' }, { key: 'joueur', label: 'Joueur', width: 22 }, { key: 'poste', label: 'Postes', width: 18 }, { key: 'j', label: 'J', width: 7, type: 'number' }, { key: 'pts', label: 'PTS', width: 8, type: 'number' }, { key: 'v', label: 'V', width: 6, type: 'number' }, { key: 'n', label: 'N', width: 6, type: 'number' }, { key: 'd', label: 'D', width: 6, type: 'number' }, { key: 'bp', label: 'BP', width: 8, type: 'number' }, { key: 'bc', label: 'BC', width: 8, type: 'number' }, { key: 'diff', label: 'Diff', width: 8, type: 'number' }, { key: 'buts', label: 'Buts', width: 8, type: 'number' }, { key: 'passes', label: 'Passes', width: 8, type: 'number' }, { key: 'mvp', label: 'MVP', width: 8, type: 'number' }, { key: 'victoire', label: '%V', width: 8 }, { key: 'noteBase', label: 'Base', width: 8, type: 'number' }, { key: 'evolution', label: '+/-', width: 8, type: 'number' }, { key: 'note', label: 'Note', width: 8, type: 'number' }
  ];
  const metricColumns = (key, label) => [
    { key: 'rang', label: '#', width: 7, type: 'number' }, { key: 'joueur', label: 'Joueur', width: 24 }, { key, label, width: 10, type: 'number' }, { key: 'j', label: 'J', width: 8, type: 'number' }, { key: 'moyenne', label: '/match', width: 10 }, { key: 'classement', label: 'Général', width: 10, type: 'number' }
  ];
  const sheets = [
    { name: 'Classement général', title: 'Classement général', subtitle, columns: rankingColumns, rows: data.rankingRows },
    { name: 'Présence', title: 'Présence', subtitle, columns: data.presenceColumns, rows: data.presenceRows },
    { name: 'Compo', title: 'Compo', subtitle, columns: [{ key: 'date', label: 'Date', width: 14 }, { key: 'jaune', label: 'Jaune', width: 80 }, { key: 'bleu', label: 'Bleu', width: 80 }, { key: 'mvpJaune', label: 'MVP jaune', width: 18 }, { key: 'mvpBleu', label: 'MVP bleu', width: 18 }], rows: data.compoRows },
    { name: 'Résultat', title: 'Résultat', subtitle, columns: [{ key: 'date', label: 'Date', width: 14 }, { key: 'jaune', label: 'Jaune', width: 10, type: 'number' }, { key: 'bleu', label: 'Bleu', width: 10, type: 'number' }, { key: 'resultat', label: 'Résultat', width: 12 }, { key: 'buteursJaune', label: 'Buteurs jaune', width: 44 }, { key: 'buteursBleu', label: 'Buteurs bleu', width: 44 }, { key: 'passeursJaune', label: 'Passeurs jaune', width: 44 }, { key: 'passeursBleu', label: 'Passeurs bleu', width: 44 }], rows: data.resultRows },
    { name: 'Classement buteurs', title: 'Classement buteurs', subtitle, columns: metricColumns('buts', 'Buts'), rows: data.scorerRows },
    { name: 'Classement passeurs', title: 'Classement passeurs', subtitle, columns: metricColumns('passes', 'Passes'), rows: data.passerRows },
    { name: 'Classement MVP', title: 'Classement MVP', subtitle, columns: metricColumns('mvp', 'MVP'), rows: data.mvpRows },
    { name: 'Classement Ballon d Or', title: 'Classement Ballon d’Or', subtitle, columns: [{ key: 'rang', label: '#', width: 7, type: 'number' }, { key: 'joueur', label: 'Joueur', width: 24 }, { key: 'score', label: 'Score', width: 10, type: 'number' }, { key: 'classementGeneral', label: 'Général', width: 10, type: 'number' }, { key: 'j', label: 'J', width: 8, type: 'number' }, { key: 'pts', label: 'PTS', width: 8, type: 'number' }, { key: 'ba', label: 'B+A', width: 8, type: 'number' }, { key: 'mvp', label: 'MVP', width: 8, type: 'number' }], rows: data.ballonRows },
    { name: 'Résumé saison', title: 'Résumé saison', subtitle, columns: [{ key: 'indicateur', label: 'Indicateur', width: 30 }, { key: 'valeur', label: 'Valeur', width: 60 }], rows: data.summaryRows },
  ];
  const entries = [
    { name: '[Content_Types].xml', content: excelContentTypesXml(sheets) },
    { name: '_rels/.rels', content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/></Relationships>' },
    { name: 'docProps/core.xml', content: excelCoreXml(exportedAt) },
    { name: 'docProps/app.xml', content: excelAppXml(sheets) },
    { name: 'xl/workbook.xml', content: excelWorkbookXml(sheets) },
    { name: 'xl/_rels/workbook.xml.rels', content: excelWorkbookRelsXml(sheets) },
    { name: 'xl/styles.xml', content: excelStylesXml() },
    ...sheets.map((sheet, idx) => ({ name: `xl/worksheets/sheet${idx + 1}.xml`, content: excelBuildWorksheetXml(sheet) })),
  ];
  return createZipBlob(entries);
}


async function persistWholeRoot(nextRoot) {
  state.root = nextRoot;
  cacheRoot(nextRoot);
  await set(ref(db, '/'), nextRoot);
}

function seasonDisplayToId(displayName = '') {
  const value = String(displayName || '').trim();
  if (!value) return '';
  const clean = value.replace(/\s+/g, '').replace(/-/g, '_').replace(/\//g, '_').replace(/[^0-9A-Za-z_]/g, '').toLowerCase();
  return clean.startsWith('saison_') ? clean : `saison_${clean}`;
}

function createDefaultPlayer(displayName, avatarFamily = '1', preferredPositions = ['MC']) {
  const trimmed = String(displayName || '').trim();
  const normalized = normalizeString(trimmed).replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  return {
    playerId: normalized || `player_${Date.now()}`,
    displayName: trimmed || 'Nouveau joueur',
    avatarId: `Avatar_N${String(avatarFamily) === '2' ? '2' : '1'}`,
    preferredPositions: Array.isArray(preferredPositions) && preferredPositions.length ? [...new Set(preferredPositions.map((pos) => String(pos || '').trim()).filter(Boolean))] : ['MC'],
    classement: 0,
    points: 0,
    matchesPlayed: 0,
    wins: 0,
    draws: 0,
    losses: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    goalDifference: 0,
    goals: 0,
    assists: 0,
    mvps: 0,
    presences: 0,
    absences: 0,
    victoryRate: 0,
  };
}

function createPresenceRow(playerId, status = 'pending') {
  const cleanStatus = ['pending', 'present', 'absent', 'injured'].includes(status) ? status : 'pending';
  return { playerId, present: cleanStatus === 'present', status: cleanStatus };
}

function presenceStatusFromRow(row, draftMode = false) {
  if (!row) return 'pending';
  const raw = String(row.status || row.presenceStatus || '').trim();
  if (['pending', 'present', 'absent', 'injured'].includes(raw)) return raw;
  if (row.injured === true) return 'injured';
  if (row.present === true) return 'present';
  return draftMode ? 'pending' : 'absent';
}

function presenceStatusLabel(status) {
  if (status === 'present') return 'Présent';
  if (status === 'absent') return 'Absent';
  if (status === 'injured') return 'Blessé';
  return 'Pas voté';
}

function nextPresenceStatus(status) {
  if (status === 'pending') return 'present';
  if (status === 'present') return 'absent';
  if (status === 'absent') return 'injured';
  return 'pending';
}

function createEmptyDraftMatch(playersList = []) {
  const nextInfo = nextSundayInfo();
  return {
    dateIso: nextInfo.iso,
    dateLabel: nextInfo.date,
    time: nextInfo.time,
    presences: playersList.map((player) => createPresenceRow(player.playerId, 'pending')),
    teamYellowPlayerIds: [],
    teamBluePlayerIds: [],
    yellowLines: { gb: [], dc: [], mc: [], bu: [] },
    blueLines: { gb: [], dc: [], mc: [], bu: [] },
    yellowSlots: emptyDetailedSlots(),
    blueSlots: emptyDetailedSlots(),
    yellowGoals: [],
    blueGoals: [],
    yellowMvpPlayerId: '',
    blueMvpPlayerId: '',
    updatedAt: Date.now(),
  };
}

function createSeasonTemplate(seasonId, displayName, playersList = []) {
  return {
    id: seasonId,
    displayName,
    nextMatchNumber: 1,
    players: playersList.map((player) => emptyPlayerSeason(player)),
    matches: [],
    draftMatch: createEmptyDraftMatch(playersList),
  };
}

function seasonData() {
  return state.root?.seasons?.[state.activeSeasonId] ?? null;
}

function players() {
  return [...(seasonData()?.players ?? [])];
}

function isPlayerArchived(player) {
  return !!(player?.archived || player?.archivedAt || player?.deletedAt);
}

function activePlayers(base = players()) {
  return [...(base || [])].filter((player) => !isPlayerArchived(player));
}

function isPlayerExcludedFromRanking(player) {
  return !!(player?.excludedFromRanking || player?.rankingExcluded || player?.temporaryMatchOnly || player?.guestOnly);
}

function rankingPlayers(base = players()) {
  return activePlayers(base).filter((player) => !isPlayerExcludedFromRanking(player));
}

function archiveTemporaryPlayers(base = players()) {
  const now = Date.now();
  return [...(base || [])].map((player) => player?.temporaryMatchOnly && !isPlayerArchived(player)
    ? { ...player, archived: true, archivedAt: now }
    : player
  );
}

function playersInMatch(match = null) {
  const ids = new Set();
  if (!match) return activePlayers();
  (match.presences || []).forEach((row) => { if (row?.playerId) ids.add(row.playerId); });
  flattenDetailedSlots(normalizeDetailedSlots(match.yellowSlots, match.yellowLines, match.teamYellowPlayerIds || [])).forEach((id) => ids.add(id));
  flattenDetailedSlots(normalizeDetailedSlots(match.blueSlots, match.blueLines, match.teamBluePlayerIds || [])).forEach((id) => ids.add(id));
  [...(match.yellowGoals || []), ...(match.blueGoals || [])].forEach((goal) => {
    if (goal?.scorerPlayerId) ids.add(goal.scorerPlayerId);
    if (goal?.assistPlayerId) ids.add(goal.assistPlayerId);
  });
  if (match.yellowMvpPlayerId) ids.add(match.yellowMvpPlayerId);
  if (match.blueMvpPlayerId) ids.add(match.blueMvpPlayerId);
  const byId = new Map(players().map((player) => [player.playerId, player]));
  const pool = activePlayers();
  ids.forEach((id) => { const player = byId.get(id); if (player && !pool.some((item) => item.playerId === id)) pool.push(player); });
  return pool;
}

function matches() {
  return [...(seasonData()?.matches ?? [])].sort((a, b) => (b.dateIso || '').localeCompare(a.dateIso || ''));
}

function todayIso() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function completedMatches(baseMatches = matches()) {
  return [...baseMatches].filter((match) => {
    if (match.statsApplied === false) return false;
    return typeof match.yellowScore === 'number' && typeof match.blueScore === 'number';
  });
}

function currentMatchdayNumber() {
  const explicit = Number(seasonData()?.nextMatchNumber || 0);
  const fromIndex = explicit > 1 ? explicit - 1 : 0;
  return Math.max(fromIndex, completedMatches().length);
}

function playerById(playerId) {
  return players().find((player) => player.playerId === playerId);
}

function currentSeasonDisplay() {
  const season = state.root?.seasonIndex?.seasons?.find((item) => item.id === state.activeSeasonId);
  return season?.displayName || '--/--';
}

function seasonDataById(seasonId) {
  return state.root?.seasons?.[seasonId] ?? null;
}

function playersForSeason(seasonId) {
  return [...(seasonDataById(seasonId)?.players ?? [])];
}

function matchesForSeason(seasonId) {
  return [...(seasonDataById(seasonId)?.matches ?? [])].sort((a, b) => (b.dateIso || '').localeCompare(a.dateIso || ''));
}

function playerByIdFromSeason(seasonId, playerId) {
  return playersForSeason(seasonId).find((player) => player.playerId === playerId) || null;
}

function avatarFor(player, teamColor = 'red') {
  if (player?.isBye) return 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%221%22 height=%221%22/%3E';
  const avatarId = String(player?.avatarId || 'Avatar_N1');
  const family = avatarId.endsWith('2') ? '2' : '1';
  if (teamColor === 'yellow') return assetPath(`Avatar_J${family}`, `Avatar_J${family}.webp`);
  if (teamColor === 'blue') return assetPath(`Avatar_B${family}`, `Avatar_B${family}.webp`);
  return assetPath(`Avatar_N${family}`, `Avatar_N${family}.webp`);
}

function avatarFamily(player) {
  const avatarId = String(player?.avatarId || 'Avatar_N1');
  return avatarId.endsWith('2') ? '2' : '1';
}

function avatarForSlot(player, teamColor = 'red', slotPosition = '') {
  if (!player) return avatarFor(player, teamColor);
  const family = avatarFamily(player);
  if (slotPosition === 'GB') {
    if (teamColor === 'yellow') return assetPath(`Avatar_JG${family}`, `Avatar_JG${family}.webp`);
    if (teamColor === 'blue') return assetPath(`Avatar_BG${family}`, `Avatar_BG${family}.webp`);
    return assetPath(`Avatar_G${family}`, `Avatar_G${family}.webp`);
  }
  return avatarFor(player, teamColor === 'neutral' ? 'red' : teamColor);
}

function mvpAvatarFor(player, teamColor = 'yellow') {
  const family = avatarFamily(player);
  if (teamColor === 'blue') return assetPath(`MVP_B${family}`, `MVP_B${family}.webp`);
  return assetPath(`MVP_J${family}`, `MVP_J${family}.webp`);
}

function shareIconSvg() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" class="share-icon-svg"><path d="M18 8a3 3 0 1 0-2.82-4H15a3 3 0 0 0 .18 1L8.91 8.13a3 3 0 0 0-1.82-.63 3 3 0 1 0 0 6c.67 0 1.28-.22 1.78-.59l6.33 3.17a3 3 0 1 0 .72-1.45l-6.33-3.17c.06-.22.1-.45.1-.69s-.03-.44-.09-.65l6.28-3.13c.53.5 1.25.81 2.04.81Z" fill="currentColor"/></svg>`;
}

function shareButtonMarkup(dataAttr, classes = 'tab-btn header-share-btn icon-only-btn') {
  return `<button class="${classes}" ${dataAttr} aria-label="Partager" title="Partager" type="button">${shareIconSvg()}</button>`;
}

function downloadButtonMarkup(dataAttr, classes = 'tab-btn header-download-btn') {
  return `<button class="${classes}" ${dataAttr} type="button">Télécharger</button>`;
}

function recentFormDotsMarkup(playerId, limit = 5) {
  const form = recentForm(playerId, limit);
  if (!form.length) return '<span class="form-dots-empty">—</span>';
  return `<span class="form-dots" aria-label="Forme récente"><span class="form-dot marker" title="Lecture : dernier match à droite du point gris"></span>${form.map((item) => `<span class="form-dot ${item.result === 'V' ? 'win' : item.result === 'D' ? 'loss' : 'draw'}" title="${item.date} · ${item.result}"></span>`).join('')}</span>`;
}

function summarizeRepeatedNames(list = []) {
  const ordered = [];
  const map = new Map();
  list.forEach((raw) => {
    const name = normalizeName(raw);
    if (!name || name === '-') return;
    if (!map.has(name)) {
      const entry = { name, count: 1 };
      map.set(name, entry);
      ordered.push(entry);
      return;
    }
    map.get(name).count += 1;
  });
  return ordered.map((entry) => entry.count > 1 ? `${entry.name} x${entry.count}` : entry.name);
}

function slotPriorityForPlayer(player, slotPosition) {
  const positions = getPlayerPositions(player);
  const allowed = COMPO_SLOT_TO_GENERIC[slotPosition] || [];
  if (!positions.length || !allowed.length) return 2;
  if (allowed.includes(positions[0])) return 0;
  if (positions.slice(1).some((position) => allowed.includes(position))) return 1;
  return 2;
}

function fmtPct(value) {
  return `${Math.round(Number(value || 0))}%`;
}

function signed(value) {
  const n = Number(value || 0);
  return n > 0 ? `+${n}` : `${n}`;
}

function ordinal(n) {
  if (n === 1) return '1er';
  return `${n}e`;
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeString(value = '') {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}


function closeModalSafe(dialog) {
  try {
    if (dialog?.open) dialog.close();
  } catch {}
}

function showAppDialog({ title = 'C.O.V', message = '', confirmText = 'OK', cancelText = '', danger = false } = {}) {
  if (!els.actionDialog || !els.actionDialogTitle || !els.actionDialogBody || !els.actionDialogConfirm) {
    return Promise.resolve(true);
  }
  return new Promise((resolve) => {
    let settled = false;
    const finish = (value) => {
      if (settled) return;
      settled = true;
      els.actionDialogConfirm?.removeEventListener('click', onConfirm);
      els.actionDialogCancel?.removeEventListener('click', onCancel);
      els.actionDialogClose?.removeEventListener('click', onCancel);
      els.actionDialog?.removeEventListener('cancel', onCancelEvent);
      els.actionDialog?.removeEventListener('close', onClose);
      closeModalSafe(els.actionDialog);
      resolve(value);
    };
    const onConfirm = () => finish(true);
    const onCancel = () => finish(false);
    const onCancelEvent = (event) => { event.preventDefault(); finish(false); };
    const onClose = () => finish(false);

    els.actionDialogTitle.textContent = title;
    els.actionDialogBody.innerHTML = `<p class="action-dialog-text">${escapeHtml(message)}</p>`;
    els.actionDialogConfirm.textContent = confirmText;
    els.actionDialogConfirm.className = danger ? 'danger-btn' : 'primary-btn';
    if (els.actionDialogCancel) {
      els.actionDialogCancel.textContent = cancelText || 'Annuler';
      els.actionDialogCancel.hidden = !cancelText;
    }
    els.actionDialogConfirm.addEventListener('click', onConfirm);
    els.actionDialogCancel?.addEventListener('click', onCancel);
    els.actionDialogClose?.addEventListener('click', onCancel);
    els.actionDialog.addEventListener('cancel', onCancelEvent);
    els.actionDialog.addEventListener('close', onClose);
    closeModalSafe(els.actionDialog);
    els.actionDialog.showModal();
  });
}

async function showAppAlert(message, title = 'Information') {
  await showAppDialog({ title, message, confirmText: 'OK' });
}

async function showAppConfirm(message, title = 'Confirmation', confirmText = 'Confirmer', danger = false) {
  return showAppDialog({ title, message, confirmText, cancelText: 'Annuler', danger });
}
function persistRole() {}

function restoreRole() {
  state.userMode = null;
}

function updateHeader() {
  const isBoot = !state.userMode;
  const isTrophyView = state.activeView === 'trophy';
  if (els.topbar) els.topbar.hidden = isBoot || isTrophyView;
  if (els.bottomNav) els.bottomNav.hidden = isBoot;
  if (isBoot) return;

  const moreViews = ['more','compo','trophy','cup','ucl','supercup','ballonor','admin','elevenmanage','archives','collectiveStats','betting'];
  let left = '';
  if (state.activeView === 'home') {
    left = `<button class="tab-btn season-open-btn" data-open-seasons="1" type="button">Saisons</button>`;
  } else if (state.activeView === 'ranking') {
    left = canShareGeneral() ? shareButtonMarkup('data-share-ranking="1"') : (canPlayerDownloadClosedSeason() ? downloadButtonMarkup('data-download-ranking="1"') : '');
  } else if (state.activeView === 'compo') {
    left = canShareCompo() ? shareButtonMarkup('data-share-compo="1"') : '';
  } else if (['cup','ucl','supercup'].includes(state.activeView)) {
    left = `<button class="tab-btn" data-view-switch="home">Retour</button>`;
  } else if (['completeMatch','archives','collectiveStats','betting','ballonor','admin','elevenmanage'].includes(state.activeView)) {
    left = `<button class="tab-btn" data-view-switch="more">Retour</button>`;
  }
  els.headerLeft.innerHTML = left;
  if (els.seasonBtn) {
    els.seasonBtn.textContent = currentSeasonDisplay();
    els.seasonBtn.classList.add('season-chip-display');
    els.seasonBtn.classList.remove('season-chip-attention');
    els.seasonBtn.disabled = true;
    els.seasonBtn.setAttribute('aria-label', `Saison affichée ${currentSeasonDisplay()}`);
  }

  if (!isPresident() && (state.activeView === 'admin' || state.activeView === 'elevenmanage')) state.activeView = 'home';
  const mainViews = ['home','results','players','ranking','more'];
  navButtons.forEach((btn) => {
    const view = btn.dataset.view;
    const active = view === state.activeView || (view === 'more' && moreViews.includes(state.activeView));
    btn.classList.toggle('active', active);
  });
  if (els.bottomNav) els.bottomNav.hidden = ![...mainViews, ...moreViews, 'completeMatch', 'modifyMatches'].includes(state.activeView);

  els.headerLeft.querySelectorAll('[data-share-ranking]').forEach((btn) => btn.addEventListener('click', () => shareRanking()));
  els.headerLeft.querySelectorAll('[data-download-ranking]').forEach((btn) => btn.addEventListener('click', () => downloadRanking()));
  els.headerLeft.querySelectorAll('[data-share-compo]').forEach((btn) => btn.addEventListener('click', () => shareCurrentCompo()));
  els.headerLeft.querySelectorAll('[data-open-install]').forEach((btn) => btn.addEventListener('click', () => showInstallDialog()));
  els.headerLeft.querySelectorAll('[data-open-seasons]').forEach((btn) => btn.addEventListener('click', () => els.seasonDialog.showModal()));
  els.headerLeft.querySelectorAll('[data-view-switch]').forEach((btn) => btn.addEventListener('click', () => setView(btn.dataset.viewSwitch)));
}

function linesFromIds(ids = []) {
  const rows = arrangeTeamSimple(ids);
  return { gb: [...rows.goalkeeper], dc: [...rows.defense], mc: [...rows.midfield], bu: [...rows.attack, ...rows.extras] };
}

function normalizeDraftLines(lines, fallbackIds = []) {
  const base = lines && typeof lines === 'object' ? lines : linesFromIds(fallbackIds);
  return {
    gb: [...(base.gb || [])],
    dc: [...(base.dc || [])],
    mc: [...(base.mc || [])],
    bu: [...(base.bu || [])],
  };
}

function flattenLines(lines) {
  const norm = normalizeDraftLines(lines);
  return [...norm.gb, ...norm.dc, ...norm.mc, ...norm.bu];
}

function currentDraft() {
  const draft = seasonData()?.draftMatch || {};
  const upcoming = upcomingMatchFromSeason();
  const yellowSlots = normalizeDetailedSlots(draft.yellowSlots || upcoming?.yellowSlots, draft.yellowLines || upcoming?.yellowLines, draft.teamYellowPlayerIds || upcoming?.teamYellowPlayerIds || []);
  const blueSlots = normalizeDetailedSlots(draft.blueSlots || upcoming?.blueSlots, draft.blueLines || upcoming?.blueLines, draft.teamBluePlayerIds || upcoming?.teamBluePlayerIds || []);
  return {
    dateIso: draft.dateIso || upcoming?.dateIso || currentUpcomingInfo().dateIso,
    dateLabel: draft.dateLabel || upcoming?.dateLabel || currentUpcomingInfo().dateLabel,
    time: draft.time || upcoming?.time || currentUpcomingInfo().time,
    presences: Array.isArray(draft.presences) ? draft.presences : Array.isArray(upcoming?.presences) ? upcoming.presences : [],
    teamYellowPlayerIds: Array.isArray(draft.teamYellowPlayerIds) ? draft.teamYellowPlayerIds : flattenDetailedSlots(yellowSlots),
    teamBluePlayerIds: Array.isArray(draft.teamBluePlayerIds) ? draft.teamBluePlayerIds : flattenDetailedSlots(blueSlots),
    yellowLines: draft.yellowLines || legacyLinesFromDetailedSlots(yellowSlots),
    blueLines: draft.blueLines || legacyLinesFromDetailedSlots(blueSlots),
    yellowSlots,
    blueSlots,
    yellowGoals: Array.isArray(draft.yellowGoals) ? draft.yellowGoals : Array.isArray(upcoming?.yellowGoals) ? upcoming.yellowGoals : [],
    blueGoals: Array.isArray(draft.blueGoals) ? draft.blueGoals : Array.isArray(upcoming?.blueGoals) ? upcoming.blueGoals : [],
    yellowMvpPlayerId: draft.yellowMvpPlayerId || upcoming?.yellowMvpPlayerId || '',
    blueMvpPlayerId: draft.blueMvpPlayerId || upcoming?.blueMvpPlayerId || '',
    updatedAt: draft.updatedAt || null
  };
}

function ensureCoachEditors() {
  const draft = currentEditableMatch() || currentDraft();
  if (!state.coachPresenceEdits) {
    const map = {};
    const draftMode = !state.editingMatchId;
    (draft.presences || []).forEach((item) => { map[item.playerId] = presenceStatusFromRow(item, draftMode); });
    playersInMatch(draft).forEach((player) => { if (!(player.playerId in map)) map[player.playerId] = draftMode ? 'pending' : 'absent'; });
    state.coachPresenceEdits = map;
  }
  if (!state.coachYellowSlots) state.coachYellowSlots = normalizeDetailedSlots(draft.yellowSlots, draft.yellowLines, draft.teamYellowPlayerIds || []);
  if (!state.coachBlueSlots) state.coachBlueSlots = normalizeDetailedSlots(draft.blueSlots, draft.blueLines, draft.teamBluePlayerIds || []);
}

function resetCoachEditors() {
  state.coachPresenceEdits = null;
  state.coachYellowEdits = null;
  state.coachBlueEdits = null;
  state.coachYellowLines = null;
  state.coachBlueLines = null;
  state.coachYellowSlots = null;
  state.coachBlueSlots = null;
  state.coachSelectedLane = 'GB';
}

function draftPresenceMap() {
  ensureCoachEditors();
  const map = new Map();
  Object.entries(state.coachPresenceEdits || {}).forEach(([id, status]) => map.set(id, String(status || 'pending')));
  return map;
}


function presentPlayerIdsFromDraft() {
  const map = draftPresenceMap();
  return [...map.entries()]
    .filter(([, status]) => status === 'present')
    .map(([playerId]) => playerId);
}

function laneQuota(lane) {
  return 1;
}

function laneKey(lane) {
  return lane;
}

function laneLabel(lane) {
  return compoPositionLabel(lane);
}

function teamLineCount(lines, lane) {
  return lines?.[lane] ? 1 : 0;
}

function canAssignToTeam(lines, lane) {
  return true;
}

function assignPlayerToSlot(playerId, team, position) {
  COMPO_POSITION_OPTIONS.forEach((slot) => {
    if (state.coachYellowSlots?.[slot] === playerId) state.coachYellowSlots[slot] = '';
    if (state.coachBlueSlots?.[slot] === playerId) state.coachBlueSlots[slot] = '';
  });
  const target = team === 'yellow' ? state.coachYellowSlots : state.coachBlueSlots;
  target[position] = playerId;
}

function unassignPlayer(playerId) {
  COMPO_POSITION_OPTIONS.forEach((slot) => {
    if (state.coachYellowSlots?.[slot] === playerId) state.coachYellowSlots[slot] = '';
    if (state.coachBlueSlots?.[slot] === playerId) state.coachBlueSlots[slot] = '';
  });
}

function isCoach() {
  return state.userMode === 'coach';
}

function isPresident() {
  return state.userMode === 'president';
}

function canCompleteMatch() {
  return isCoach() || isPresident();
}

function canShareGeneral() {
  return isPresident();
}

function activeSeasonIsClosed() {
  return !!seasonData()?.closedAt;
}

function canPlayerDownloadClosedSeason() {
  return state.userMode === 'player' && activeSeasonIsClosed();
}

function canShareCompo() {
  return isPresident();
}

function canEditPositions() {
  return isPresident();
}


function nextMatchId(list) {
  const ids = list.map((m) => Number(String(m.matchId || '').replace(/\D/g, ''))).filter(Boolean);
  const maxId = ids.length ? Math.max(...ids) : Number(seasonData()?.nextMatchNumber || 0);
  return `match_${String(maxId + 1).padStart(3, '0')}`;
}

function upsertMatch(list, match) {
  const out = [...list];
  const index = out.findIndex((item) => item.matchId === match.matchId || ((item.dateIso || '') === (match.dateIso || '') && item.statsApplied === false));
  if (index >= 0) out[index] = match;
  else out.push(match);
  out.sort((a, b) => (a.dateIso || '').localeCompare(b.dateIso || ''));
  return out;
}

function createOrUpdateUpcomingMatch(nextDraft) {
  const season = seasonData();
  const list = Array.isArray(season?.matches) ? [...season.matches] : [];
  const existing = upcomingMatchFromSeason();
  const base = existing ? { ...existing } : {};
  const presences = Array.isArray(nextDraft.presences) ? nextDraft.presences.filter((row) => activePlayers().some((player) => player.playerId === row.playerId)).map((row) => createPresenceRow(row.playerId, presenceStatusFromRow(row, true))) : activePlayers().map((player) => createPresenceRow(player.playerId, 'pending'));
  const yellowSlots = normalizeDetailedSlots(nextDraft.yellowSlots, nextDraft.yellowLines, nextDraft.teamYellowPlayerIds || []);
  const blueSlots = normalizeDetailedSlots(nextDraft.blueSlots, nextDraft.blueLines, nextDraft.teamBluePlayerIds || []);
  const synced = {
    matchId: base.matchId || nextMatchId(list),
    dateIso: nextDraft.dateIso,
    dateLabel: nextDraft.dateLabel,
    time: nextDraft.time || '9h00 - 10h30',
    yellowScore: typeof base.yellowScore === 'number' ? base.yellowScore : 0,
    blueScore: typeof base.blueScore === 'number' ? base.blueScore : 0,
    presences,
    teamYellowPlayerIds: Array.isArray(nextDraft.teamYellowPlayerIds) ? nextDraft.teamYellowPlayerIds : flattenDetailedSlots(yellowSlots),
    teamBluePlayerIds: Array.isArray(nextDraft.teamBluePlayerIds) ? nextDraft.teamBluePlayerIds : flattenDetailedSlots(blueSlots),
    yellowLines: legacyLinesFromDetailedSlots(yellowSlots),
    blueLines: legacyLinesFromDetailedSlots(blueSlots),
    yellowSlots,
    blueSlots,
    yellowGoals: Array.isArray(nextDraft.yellowGoals) ? nextDraft.yellowGoals : Array.isArray(base.yellowGoals) ? base.yellowGoals : [],
    blueGoals: Array.isArray(nextDraft.blueGoals) ? nextDraft.blueGoals : Array.isArray(base.blueGoals) ? base.blueGoals : [],
    yellowMvpPlayerId: nextDraft.yellowMvpPlayerId || base.yellowMvpPlayerId || '',
    blueMvpPlayerId: nextDraft.blueMvpPlayerId || base.blueMvpPlayerId || '',
    contributions: Array.isArray(base.contributions) ? base.contributions : [],
    statsApplied: typeof base.statsApplied === 'boolean' ? base.statsApplied : false,
    closedAt: base.closedAt || null
  };
  return upsertMatch(list, synced);
}

function emptyPlayerSeason(base) {
  return {
    ...base,
    classement: 0,
    points: 0,
    matchesPlayed: 0,
    wins: 0,
    draws: 0,
    losses: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    goalDifference: 0,
    goals: 0,
    assists: 0,
    mvps: 0,
    presences: 0,
    absences: 0,
    victoryRate: 0,
  };
}

function buildMatchContributions(match) {
  const matchPlayers = playersInMatch(match);
  const templates = matchPlayers.map(emptyPlayerSeason).map((player) => ({
    playerId: player.playerId,
    points: 0,
    matchesPlayed: 0,
    wins: 0,
    draws: 0,
    losses: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    goals: 0,
    assists: 0,
    mvps: 0,
    presences: 0,
    absences: 0,
  }));
  const map = new Map(templates.map((item) => [item.playerId, item]));
  const yellowIds = new Set(match.teamYellowPlayerIds || []);
  const blueIds = new Set(match.teamBluePlayerIds || []);
  const ys = Number(match.yellowScore || 0);
  const bs = Number(match.blueScore || 0);
  const presences = Array.isArray(match.presences) ? match.presences : [];
  const presentMap = new Map(presences.map((item) => [item.playerId, !!item.present]));
  matchPlayers.forEach((player) => {
    const row = map.get(player.playerId);
    const present = presentMap.has(player.playerId) ? presentMap.get(player.playerId) : (yellowIds.has(player.playerId) || blueIds.has(player.playerId));
    if (!present) {
      row.absences += 1;
      return;
    }
    row.presences += 1;
    let team = yellowIds.has(player.playerId) ? 'yellow' : blueIds.has(player.playerId) ? 'blue' : null;
    if (!team) return;
    row.matchesPlayed += 1;
    const gf = team === 'yellow' ? ys : bs;
    const ga = team === 'yellow' ? bs : ys;
    row.goalsFor += gf;
    row.goalsAgainst += ga;
    if (gf > ga) {
      row.wins += 1;
      row.points += 3;
    } else if (gf === ga) {
      row.draws += 1;
      row.points += 1;
    } else {
      row.losses += 1;
    }
  });
  [...(match.yellowGoals || []), ...(match.blueGoals || [])].forEach((goal) => {
    if (goal.scorerPlayerId && map.has(goal.scorerPlayerId)) map.get(goal.scorerPlayerId).goals += 1;
    if (goal.assistPlayerId && map.has(goal.assistPlayerId)) map.get(goal.assistPlayerId).assists += 1;
  });
  if (match.yellowMvpPlayerId && map.has(match.yellowMvpPlayerId)) map.get(match.yellowMvpPlayerId).mvps += 1;
  if (match.blueMvpPlayerId && map.has(match.blueMvpPlayerId)) map.get(match.blueMvpPlayerId).mvps += 1;
  return [...map.values()].map((row) => ({ ...row }));
}

function aggregatePlayersFromMatches(matchesList) {
  const templateById = new Map(players().map((player) => [player.playerId, emptyPlayerSeason(player)]));
  const out = new Map([...templateById.entries()].map(([id, p]) => [id, { ...p }]));
  completedMatches(matchesList).forEach((match) => {
    const contributions = Array.isArray(match.contributions) && match.contributions.length ? match.contributions : buildMatchContributions(match);
    contributions.forEach((row) => {
      if (!out.has(row.playerId)) {
        const fallback = playerById(row.playerId) || { playerId: row.playerId, displayName: row.displayName || row.playerId, avatarId: 'Avatar_N1', preferredPositions: ['MC'], archived: true };
        out.set(row.playerId, emptyPlayerSeason(fallback));
      }
      const target = out.get(row.playerId);
      ['points','matchesPlayed','wins','draws','losses','goalsFor','goalsAgainst','goals','assists','mvps','presences','absences'].forEach((key) => {
        target[key] += Number(row[key] || 0);
      });
    });
  });
  const list = [...out.values()].map((player) => ({
    ...player,
    goalDifference: Number(player.goalsFor || 0) - Number(player.goalsAgainst || 0),
    victoryRate: Number(player.matchesPlayed || 0) ? Math.round((Number(player.wins || 0) / Number(player.matchesPlayed || 0)) * 100) : 0,
  }));
  const sorter = (a, b) => Number(b.points || 0) - Number(a.points || 0)
    || Number(b.goalDifference || 0) - Number(a.goalDifference || 0)
    || Number(b.goals || 0) - Number(a.goals || 0)
    || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName));
  const visible = list.filter((player) => !isPlayerArchived(player) && !isPlayerExcludedFromRanking(player)).sort(sorter);
  visible.forEach((player, index) => { player.classement = index + 1; });
  list.filter((player) => isPlayerArchived(player) || isPlayerExcludedFromRanking(player)).forEach((player) => { player.classement = 0; });
  return list.sort((a, b) => Number(a.classement || 9999) - Number(b.classement || 9999) || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)));
}

async function applySeasonUpdate(nextMatches, nextDraft, nextPlayers = null) {
  const seasonId = state.activeSeasonId;
  const season = state.root?.seasons?.[seasonId];
  if (!seasonId || !season) throw new Error('Saison active introuvable.');

  const hasPlayersUpdate = nextPlayers !== null && nextPlayers !== undefined;
  const updates = {
    [`seasons/${seasonId}/draftMatch`]: nextDraft,
    [`seasons/${seasonId}/matches`]: nextMatches,
  };
  if (hasPlayersUpdate) updates[`seasons/${seasonId}/players`] = nextPlayers;

  await update(ref(db), updates);

  const updatedSeason = {
    ...season,
    draftMatch: nextDraft,
    matches: nextMatches,
    players: hasPlayersUpdate ? nextPlayers : season.players,
  };
  state.root = {
    ...state.root,
    seasons: {
      ...state.root.seasons,
      [seasonId]: updatedSeason,
    }
  };
  cacheRoot(state.root);
}

async function saveDraftPatch(patch) {
  state.coachSaving = true;
  renderCurrentView();
  try {
    const draft = currentDraft();
    const nextDraft = { ...draft, ...patch, updatedAt: Date.now() };
    const nextMatches = createOrUpdateUpcomingMatch(nextDraft);
    await applySeasonUpdate(nextMatches, nextDraft);
    return true;
  } catch (error) {
    console.error(error);
    await showAppAlert('Sauvegarde impossible. Réessaie dans quelques secondes.', 'Erreur');
    throw error;
  } finally {
    state.coachSaving = false;
    renderCurrentView();
  }
}

async function saveHistoricalMatch(matchId, patch, options = {}) {
  state.coachSaving = true;
  renderCurrentView();
  try {
    const current = matches().find((item) => item.matchId === matchId);
    if (!current) throw new Error('Match introuvable.');
    const merged = { ...current, ...patch };
    if (options.rebuildContributions || current.statsApplied) merged.contributions = buildMatchContributions(merged);
    const nextMatches = upsertMatch(matches(), merged);
    const shouldReaggregate = options.reaggregate || current.statsApplied;
    const nextPlayers = shouldReaggregate ? aggregatePlayersFromMatches(nextMatches) : null;
    await applySeasonUpdate(nextMatches, currentDraft(), nextPlayers);
    if (merged.statsApplied === true) await settleBettingForClosedMatch(merged);
    return true;
  } catch (error) {
    console.error(error);
    await showAppAlert('Modification du match impossible.', 'Erreur');
    throw error;
  } finally {
    state.coachSaving = false;
    renderCurrentView();
  }
}

async function deleteHistoricalMatch(matchId) {
  state.coachSaving = true;
  renderCurrentView();
  try {
    const nextMatches = matches().filter((item) => item.matchId !== matchId);
    const nextPlayers = aggregatePlayersFromMatches(nextMatches);
    const nextBetting = recomputeBettingAfterMatchRemoval(matchId, nextMatches);
    await applySeasonUpdate(nextMatches, currentDraft(), nextPlayers);
    await saveBettingConfig(nextBetting);
    if (state.bettingSelectedMatchId === matchId) state.bettingSelectedMatchId = '';
    return true;
  } catch (error) {
    console.error(error);
    await showAppAlert('Suppression du match impossible.', 'Erreur');
    throw error;
  } finally {
    state.coachSaving = false;
    renderCurrentView();
  }
}

async function closeCurrentMatch(match) {
  state.coachSaving = true;
  renderCurrentView();
  try {
    const closed = {
      ...match,
      yellowScore: Array.isArray(match.yellowGoals) ? match.yellowGoals.length : Number(match.yellowScore || 0),
      blueScore: Array.isArray(match.blueGoals) ? match.blueGoals.length : Number(match.blueScore || 0),
      statsApplied: true,
      closedAt: Date.now(),
    };
    closed.contributions = buildMatchContributions(closed);
    let nextMatches = upsertMatch(matches(), closed);
    const nextPlayers = archiveTemporaryPlayers(aggregatePlayersFromMatches(nextMatches));
    const nextInfo = nextSundayInfo(closed.dateIso || currentDraft().dateIso);
    const nextDraft = {
      dateIso: nextInfo.iso,
      dateLabel: nextInfo.date,
      time: nextInfo.time,
      presences: activePlayers(nextPlayers).map((player) => createPresenceRow(player.playerId, 'pending')),
      teamYellowPlayerIds: [],
      teamBluePlayerIds: [],
      yellowLines: { gb: [], dc: [], mc: [], bu: [] },
      blueLines: { gb: [], dc: [], mc: [], bu: [] },
      yellowSlots: emptyDetailedSlots(),
      blueSlots: emptyDetailedSlots(),
      yellowGoals: [],
      blueGoals: [],
      yellowMvpPlayerId: '',
      blueMvpPlayerId: '',
      updatedAt: Date.now(),
    };
    await applySeasonUpdate(nextMatches, nextDraft, nextPlayers);
    await settleBettingForClosedMatch(closed);
    state.editingMatchId = null;
    resetCoachEditors();
    return true;
  } catch (error) {
    console.error(error);
    await showAppAlert('Clôture du match impossible.', 'Erreur');
    throw error;
  } finally {
    state.coachSaving = false;
    renderCurrentView();
  }
}

async function skipUpcomingMatch() {
  state.coachSaving = true;
  renderCurrentView();
  try {
    const open = upcomingMatchFromSeason();
    let nextMatches = open ? matches().filter((item) => item.matchId !== open.matchId) : matches();
    const nextPlayers = archiveTemporaryPlayers(players());
    const nextInfo = nextSundayInfo((open?.dateIso) || currentDraft().dateIso);
    const nextDraft = {
      dateIso: nextInfo.iso,
      dateLabel: nextInfo.date,
      time: nextInfo.time,
      presences: activePlayers(nextPlayers).map((player) => createPresenceRow(player.playerId, 'pending')),
      teamYellowPlayerIds: [],
      teamBluePlayerIds: [],
      yellowLines: { gb: [], dc: [], mc: [], bu: [] },
      blueLines: { gb: [], dc: [], mc: [], bu: [] },
      yellowSlots: emptyDetailedSlots(),
      blueSlots: emptyDetailedSlots(),
      yellowGoals: [],
      blueGoals: [],
      yellowMvpPlayerId: '',
      blueMvpPlayerId: '',
      updatedAt: Date.now(),
    };
    await applySeasonUpdate(nextMatches, nextDraft, nextPlayers);
    state.editingMatchId = null;
    resetCoachEditors();
    return true;
  } catch (error) {
    console.error(error);
    await showAppAlert('Passage au prochain match impossible.', 'Erreur');
    throw error;
  } finally {
    state.coachSaving = false;
    renderCurrentView();
  }
}

async function savePlayerPositions(playerId, positions) {
  state.playerPositionsSaving = true;
  try {
    const updated = players().map((player) => player.playerId === playerId ? { ...player, preferredPositions: positions } : player);
    await set(ref(db, `/seasons/${state.activeSeasonId}/players`), updated);
    if (state.root?.seasons?.[state.activeSeasonId]) {
      state.root = {
        ...state.root,
        seasons: {
          ...state.root.seasons,
          [state.activeSeasonId]: {
            ...state.root.seasons[state.activeSeasonId],
            players: updated
          }
        }
      };
      cacheRoot(state.root);
    }
    return true;
  } catch (error) {
    console.error(error);
    await showAppAlert('Sauvegarde des postes impossible.', 'Erreur');
    throw error;
  } finally {
    state.playerPositionsSaving = false;
  }
}

function splitByFormation(ids = []) {
  const list = [...ids];
  return {
    goalkeeper: list.slice(0,1),
    defense: list.slice(1,5),
    midfield: list.slice(5,9),
    attack: list.slice(9,11),
    extras: list.slice(11)
  };
}

function recentHistorySummary(limit = 5) {
  const recent = completedMatches().slice(0, limit);
  return {
    count: recent.length,
    yellowWins: recent.filter((m) => Number(m.yellowScore || 0) > Number(m.blueScore || 0)).length,
    draws: recent.filter((m) => Number(m.yellowScore || 0) === Number(m.blueScore || 0)).length,
    blueWins: recent.filter((m) => Number(m.yellowScore || 0) < Number(m.blueScore || 0)).length,
    yellowGoals: recent.reduce((sum, m) => sum + Number(m.yellowScore || 0), 0),
    blueGoals: recent.reduce((sum, m) => sum + Number(m.blueScore || 0), 0),
  };
}

function formatUpdatedAt(date) {
  if (!date) return 'Maj --';
  return `Maj ${date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`;
}

function updateLastUpdatedMeta() {}

function formatDateShort(iso) {
  if (!iso) return '—';
  const [year, month, day] = String(iso).split('-');
  if (!year || !month || !day) return iso;
  return `${day}/${month}`;
}

function matchesAscending() {
  return [...(seasonData()?.matches ?? [])].sort((a, b) => (a.dateIso || '').localeCompare(b.dateIso || ''));
}

function matchPerspectiveResult(match) {
  if (Number(match.yellowScore || 0) > Number(match.blueScore || 0)) return 'yellow';
  if (Number(match.yellowScore || 0) < Number(match.blueScore || 0)) return 'blue';
  return 'draw';
}

function filteredMatches(baseMatches = matches()) {
  if (state.resultsFilter === 'all') return [...baseMatches];
  return baseMatches.filter((match) => matchPerspectiveResult(match) === state.resultsFilter);
}

function recentForm(playerId, limit = 5) {
  return matchesAscending()
    .filter((match) => (match.contributions || []).some((c) => c.playerId === playerId && Number(c.matchesPlayed || 0) > 0))
    .slice(-limit)
    .reverse()
    .map((match) => {
      const contribution = (match.contributions || []).find((c) => c.playerId === playerId) || {};
      const points = Number(contribution.points || 0);
      const result = points >= 3 ? 'V' : points === 1 ? 'N' : 'D';
      return { result, date: match.dateLabel };
    });
}

function formMarkup(playerId) {
  const form = recentForm(playerId, 5);
  if (!form.length) return '<div class="detail-empty">Aucun match récent</div>';
  return `<div class="form-strip">${form.map((item) => `<span class="form-pill ${item.result === 'V' ? 'win' : item.result === 'N' ? 'draw' : 'loss'}" title="${item.date}">${item.result}</span>`).join('')}</div>`;
}

function topCategoryLeaders() {
  const list = rankingPlayers();
  const leaderFor = (metric, ascending = false) => [...list].sort((a, b) => ascending ? Number(a[metric] || 0) - Number(b[metric] || 0) : Number(b[metric] || 0) - Number(a[metric] || 0))[0]?.playerId;
  return {
    classement: [...list].sort((a, b) => Number(a.classement || 999) - Number(b.classement || 999))[0]?.playerId,
    buteur: leaderFor('goals'),
    passeur: leaderFor('assists'),
    mvp: leaderFor('mvps'),
    presence: leaderFor('presences')
  };
}

function badgeChipsForPlayer(player) {
  const leaders = topCategoryLeaders();
  const badges = [];
  if (leaders.classement === player.playerId) badges.push('👑 #1 classement');
  if (leaders.buteur === player.playerId) badges.push('⚽ #1 buteur');
  if (leaders.passeur === player.playerId) badges.push('🎯 #1 passeur');
  if (leaders.mvp === player.playerId) badges.push('⭐ #1 MVP');
  if (leaders.presence === player.playerId) badges.push('🟢 #1 présence');
  return badges;
}

function badgesMarkup(player) {
  const badges = badgeChipsForPlayer(player);
  if (!badges.length) return '';
  return `<div class="badge-row">${badges.map((badge) => `<span class="mini-badge">${badge}</span>`).join('')}</div>`;
}


function metricRankForPlayer(playerId, metric, descending = true) {
  const list = rankingPlayers().filter((player) => Number(player.matchesPlayed || 0) > 0 || Number(player[metric] || 0) > 0);
  const ordered = [...list].sort((a, b) => {
    const diff = descending ? Number(b[metric] || 0) - Number(a[metric] || 0) : Number(a[metric] || 0) - Number(b[metric] || 0);
    return diff || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName));
  });
  const index = ordered.findIndex((player) => player.playerId === playerId);
  return index >= 0 ? index + 1 : null;
}

function overallRankForPlayer(playerId, key = 'rating', descending = true) {
  const list = rankingPlayers().filter((player) => Number(player.matchesPlayed || 0) > 0);
  const ordered = [...list].sort((a, b) => {
    const av = Number(playerOverallRating(a.playerId)?.[key] || 0);
    const bv = Number(playerOverallRating(b.playerId)?.[key] || 0);
    const diff = descending ? bv - av : av - bv;
    return diff || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName));
  });
  const index = ordered.findIndex((player) => player.playerId === playerId);
  return index >= 0 ? index + 1 : null;
}

function playerBestStatLabel(player) {
  const ranks = [
    { label: 'buts', rank: metricRankForPlayer(player.playerId, 'goals') },
    { label: 'passes', rank: metricRankForPlayer(player.playerId, 'assists') },
    { label: 'MVP', rank: metricRankForPlayer(player.playerId, 'mvps') },
    { label: '% victoire', rank: metricRankForPlayer(player.playerId, 'victoryRate') },
    { label: 'note', rank: overallRankForPlayer(player.playerId, 'rating') },
  ].filter((item) => item.rank);
  if (!ranks.length) return '—';
  const best = ranks.sort((a, b) => a.rank - b.rank || a.label.localeCompare(b.label))[0];
  return `${best.label} · ${ordinal(best.rank)}`;
}

function playerProfileSummary(player) {
  const mainPos = getPlayerPositions(player)[0] || '';
  if (['GB'].includes(mainPos)) return 'Gardien · impact défensif';
  if (['DD','DC','DG'].includes(mainPos)) return 'Défenseur · équilibre équipe';
  if (['MDC','MC','MOC','MD','MG'].includes(mainPos)) return Number(player.assists || 0) >= Number(player.goals || 0) ? 'Milieu · création' : 'Milieu · impact complet';
  if (['AD','AC','AG','BU'].includes(mainPos)) return Number(player.goals || 0) >= Number(player.assists || 0) ? 'Attaquant · finition' : 'Attaquant · collectif';
  return 'Profil complet';
}

function previousMatchesFor(match, limit = 5) {
  return matchesAscending().filter((item) => (item.dateIso || '') < (match.dateIso || '')).slice(-limit);
}

function recentColorHistory(match) {
  const previous = previousMatchesFor(match, 5);
  return {
    yellowWins: previous.filter((m) => Number(m.yellowScore || 0) > Number(m.blueScore || 0)).length,
    blueWins: previous.filter((m) => Number(m.blueScore || 0) > Number(m.yellowScore || 0)).length,
    draws: previous.filter((m) => Number(m.blueScore || 0) === Number(m.yellowScore || 0)).length,
    total: previous.length
  };
}

function computeRecords() {
  const allPlayers = rankingPlayers();
  const allMatches = matches();
  const biggestTeamScore = allMatches.reduce((best, match) => {
    const maxScore = Math.max(Number(match.yellowScore || 0), Number(match.blueScore || 0));
    return !best || maxScore > best.value ? { value: maxScore, match } : best;
  }, null);
  const biggestCombined = allMatches.reduce((best, match) => {
    const total = Number(match.yellowScore || 0) + Number(match.blueScore || 0);
    return !best || total > best.value ? { value: total, match } : best;
  }, null);

  const bestScorerMatch = allMatches.reduce((best, match) => {
    const counts = {};
    [...(match.yellowGoals || []), ...(match.blueGoals || [])].forEach((goal) => {
      const id = goal.scorerPlayerId;
      if (!id) return;
      counts[id] = (counts[id] || 0) + 1;
    });
    const winner = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    if (!winner) return best;
    return !best || winner[1] > best.value ? { value: winner[1], playerId: winner[0], match } : best;
  }, null);

  const bestAssistMatch = allMatches.reduce((best, match) => {
    const counts = {};
    [...(match.yellowGoals || []), ...(match.blueGoals || [])].forEach((goal) => {
      const id = goal.assistPlayerId;
      if (!id) return;
      counts[id] = (counts[id] || 0) + 1;
    });
    const winner = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    if (!winner) return best;
    return !best || winner[1] > best.value ? { value: winner[1], playerId: winner[0], match } : best;
  }, null);

  const multiGoalMatches = computeMultiStatMatchCounts(allMatches, 'scorerPlayerId', allPlayers);
  const multiAssistMatches = computeMultiStatMatchCounts(allMatches, 'assistPlayerId', allPlayers);

  const sortedBy = (metric) => [...allPlayers].sort((a, b) => Number(b[metric] || 0) - Number(a[metric] || 0))[0];
  return {
    bestScorerSeason: sortedBy('goals'),
    bestAssistSeason: sortedBy('assists'),
    bestMvpSeason: sortedBy('mvps'),
    bestPresenceSeason: sortedBy('presences'),
    biggestTeamScore,
    biggestCombined,
    bestScorerMatch,
    bestAssistMatch,
    multiGoalMatches,
    multiAssistMatches,
    bestPresenceStreak: computeBestPresenceStreak(),
  };
}

function computeMultiStatMatchCounts(allMatches = [], statKey = 'scorerPlayerId', allPlayers = rankingPlayers()) {
  const playerMeta = new Map(allPlayers.map((player) => [player.playerId, {
    classement: Number(player.classement || 9999),
    name: normalizeString(player.displayName)
  }]));
  const counters = new Map();

  completedMatches(allMatches).forEach((match) => {
    const perMatchCounts = {};
    [...(match.yellowGoals || []), ...(match.blueGoals || [])].forEach((goal) => {
      const playerId = goal?.[statKey];
      if (!playerId) return;
      perMatchCounts[playerId] = (perMatchCounts[playerId] || 0) + 1;
    });

    Object.entries(perMatchCounts).forEach(([playerId, total]) => {
      if (Number(total || 0) < 3) return;
      const current = counters.get(playerId) || { playerId, value: 0, matches: [] };
      current.value += 1;
      current.matches.push({ match, total: Number(total || 0) });
      counters.set(playerId, current);
    });
  });

  return [...counters.values()].map((item) => {
    const meta = playerMeta.get(item.playerId) || { classement: 9999, name: normalizeString(playerDisplayName(item.playerId)) };
    return { ...item, classement: meta.classement, name: meta.name };
  }).sort((a, b) => Number(b.value || 0) - Number(a.value || 0)
    || Number(a.classement || 9999) - Number(b.classement || 9999)
    || String(a.name || '').localeCompare(String(b.name || ''))
  );
}

function formatMultiMatchRecord(entries = []) {
  if (!entries.length) return '—';
  const item = entries[0];
  const total = Number(item.value || 0);
  const label = total > 1 ? 'matchs' : 'match';
  return `${playerDisplayName(item.playerId)} - ${total} ${label}`;
}

function isPlayerPresentInMatch(match, playerId) {
  const explicit = (match.presences || []).find((presence) => presence.playerId === playerId);
  if (explicit) return !!explicit.present;
  const yellowIds = flattenDetailedSlots(normalizeDetailedSlots(match.yellowSlots, match.yellowLines, match.teamYellowPlayerIds || []));
  const blueIds = flattenDetailedSlots(normalizeDetailedSlots(match.blueSlots, match.blueLines, match.teamBluePlayerIds || []));
  return yellowIds.includes(playerId) || blueIds.includes(playerId);
}

function computeBestPresenceStreak() {
  const all = completedMatches(matchesAscending());
  if (!all.length) return { playerId: '', value: 0 };
  const candidates = rankingPlayers().map((player) => {
    let streak = 0;
    all.forEach((match) => {
      streak = isPlayerPresentInMatch(match, player.playerId) ? streak + 1 : 0;
    });
    return {
      playerId: player.playerId,
      value: streak,
      classement: Number(player.classement || 999),
      name: normalizeString(player.displayName)
    };
  }).filter((item) => item.value > 0);
  candidates.sort((a, b) => Number(b.value || 0) - Number(a.value || 0)
    || Number(a.classement || 999) - Number(b.classement || 999)
    || a.name.localeCompare(b.name)
  );
  return candidates[0] || { playerId: '', value: 0 };
}


function metricMax(list, metric) {
  return Math.max(0, ...list.map((player) => Number(player[metric] || 0)));
}

function normalizeMetric(value, max) {
  if (!max) return 0;
  return Math.max(0, Math.min(1, Number(value || 0) / max));
}

let classOnzeCompetitionScoreCache = { key: '', maps: null };

function classOnzeCompetitionScoreCacheKey() {
  const signature = rankingPlayers().map((player) => [
    player.playerId,
    Number(player.points || 0),
    Number(player.matchesPlayed || 0),
    Number(player.goals || 0),
    Number(player.assists || 0),
    Number(player.mvps || 0),
  ].join(':')).join('|');
  const season = seasonData() || {};
  const draw = Array.isArray(season.covCupGroupsDraw) ? season.covCupGroupsDraw.map((group) => `${group.name || ''}:${(group.playerIds || []).join(',')}`).join(';') : String(season.covCupDrawSeed || '');
  return `${state.activeSeasonId || ''}|${completedMatchesChronological().length}|${season.ballonOrActive === true ? 1 : 0}|${draw}|${signature}`;
}

function classOnzeCompetitionScoreMaps() {
  const key = classOnzeCompetitionScoreCacheKey();
  if (classOnzeCompetitionScoreCache.key === key && classOnzeCompetitionScoreCache.maps) return classOnzeCompetitionScoreCache.maps;
  let cupScoreById = new Map();
  let championsLeagueScoreById = new Map();
  const ballonOrScoreById = new Map();
  try { cupScoreById = covCupBallonScoreMap(); } catch (error) { console.warn('Onze type Vincennes Coupe score unavailable', error); }
  try { championsLeagueScoreById = championsLeagueBallonScoreMap(); } catch (error) { console.warn('Onze type Champions League score unavailable', error); }
  try {
    ballonOrPlayers().forEach((player) => {
      if (player?.playerId) ballonOrScoreById.set(player.playerId, Number(player.ballonOrScore || 0));
    });
  } catch (error) { console.warn('Onze type Ballon d’Or score unavailable', error); }
  const maps = { cupScoreById, championsLeagueScoreById, ballonOrScoreById };
  classOnzeCompetitionScoreCache = { key, maps };
  return maps;
}

function classOnzeAdjustedScore(player, baseScore, maps = classOnzeCompetitionScoreMaps()) {
  if (!player) return clampNumber(Math.round(baseScore || 0), 0, 100);
  const playerId = player.playerId;
  let weighted = Number(baseScore || 0) * 0.7;
  let totalWeight = 0.7;
  if (maps.cupScoreById?.size) { weighted += Number(maps.cupScoreById.get(playerId) || 0) * 0.1; totalWeight += 0.1; }
  if (maps.championsLeagueScoreById?.size) { weighted += Number(maps.championsLeagueScoreById.get(playerId) || 0) * 0.1; totalWeight += 0.1; }
  if (maps.ballonOrScoreById?.size) { weighted += Number(maps.ballonOrScoreById.get(playerId) || 0) * 0.1; totalWeight += 0.1; }
  return Math.round(clampNumber(weighted / Math.max(0.1, totalWeight), 0, 100));
}

function computeClassOnzeScores() {
  const list = rankingPlayers();
  if (!list.length) return [];
  const pool = rankingPlayers(list);
  const competitionMaps = classOnzeCompetitionScoreMaps();
  return list.map((player) => {
    const baseScore = Math.round(playerGeneralPerformanceScore(player, pool, state.activeSeasonId));
    const score = classOnzeAdjustedScore(player, baseScore, competitionMaps);
    return { player, score, raw: score, baseScore };
  }).sort((a, b) => Number(b.score || 0) - Number(a.score || 0)
    || Number(a.player.classement || 999) - Number(b.player.classement || 999)
    || normalizeString(a.player.displayName).localeCompare(normalizeString(b.player.displayName))
  );
}

function clampNumber(value, min, max) {
  return Math.max(min, Math.min(max, Number(value || 0)));
}

function seasonIdsChronological() {
  const seasons = [...(state.root?.seasonIndex?.seasons || [])];
  const ids = seasons.map((season) => season.id).filter(Boolean);
  const known = Object.keys(state.root?.seasons || {});
  known.forEach((id) => { if (!ids.includes(id)) ids.push(id); });
  return ids;
}

function seasonStartNumber(seasonId = state.activeSeasonId) {
  const label = seasonLabelById(seasonId);
  const labelMatch = String(label || '').match(/(\d{2})\s*\/\s*(\d{2})/);
  if (labelMatch) return Number(labelMatch[1]);
  const idMatch = String(seasonId || '').match(/(\d{2})[_-](\d{2})/);
  if (idMatch) return Number(idMatch[1]);
  return 0;
}

function seasonUsesSecondaryPositions(seasonId = state.activeSeasonId) {
  return seasonStartNumber(seasonId) >= 26;
}

function ratingFamiliesForPlayer(player, seasonId = state.activeSeasonId) {
  const positions = getPlayerPositions(player);
  const primaryFamily = roleFamily(positions[0] || 'MC');
  if (!seasonUsesSecondaryPositions(seasonId)) return [{ family: primaryFamily, weight: 1 }];
  const families = [];
  positions.forEach((position, index) => {
    const family = roleFamily(position || 'MC');
    if (!family) return;
    const existing = families.find((item) => item.family === family);
    const rawWeight = index === 0 ? 0.65 : 0.35 / Math.max(1, positions.length - 1);
    if (existing) existing.weight += rawWeight;
    else families.push({ family, weight: rawWeight });
  });
  if (!families.length) return [{ family: primaryFamily || 'mid', weight: 1 }];
  const total = families.reduce((sum, item) => sum + Number(item.weight || 0), 0) || 1;
  return families.map((item) => ({ family: item.family, weight: Number(item.weight || 0) / total }));
}

function playerMatchesForRating(player) {
  return Math.max(0, Number(player?.matchesPlayed || 0));
}

function seasonMatchdayCountForRating(seasonId = state.activeSeasonId, pool = []) {
  const completedCount = completedMatches(matchesForSeason(seasonId)).length;
  if (completedCount > 0) return completedCount;
  const source = pool && pool.length ? pool : playersForSeason(seasonId);
  return Math.max(1, ...source.map((player) => Number(player.matchesPlayed || 0)));
}

function rateForBasis(player, key, basis = 'match', seasonId = state.activeSeasonId, pool = []) {
  const denominator = basis === 'journee'
    ? seasonMatchdayCountForRating(seasonId, pool)
    : Math.max(1, playerMatchesForRating(player));
  return Number(player?.[key] || 0) / Math.max(1, denominator);
}

function perMatch(player, key) {
  return rateForBasis(player, key, 'match');
}

function positiveNorm(value, max) {
  const safeMax = Math.max(1e-6, Number(max || 0));
  return clampNumber(Number(value || 0) / safeMax, 0, 1);
}

function rangeNorm(value, values = []) {
  const nums = values.map((item) => Number(item || 0)).filter((item) => Number.isFinite(item));
  if (!nums.length) return 0;
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  if (Math.abs(max - min) < 1e-6) return 0.5;
  return clampNumber((Number(value || 0) - min) / (max - min), 0, 1);
}

function inverseRangeNorm(value, values = []) {
  const nums = values.map((item) => Number(item || 0)).filter((item) => Number.isFinite(item));
  if (!nums.length) return 0.5;
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  if (Math.abs(max - min) < 1e-6) return 0.5;
  return clampNumber((max - Number(value || 0)) / (max - min), 0, 1);
}

function familyPoolForRating(pool, family, seasonId = state.activeSeasonId, context = 'default') {
  const source = (pool && pool.length ? pool : rankingPlayers(playersForSeason(seasonId))).filter((candidate) => playerMatchesForRating(candidate) > 0);
  if (context === 'eleven' && family === 'gk') {
    const withGoalkeeperRole = source.filter((candidate) => getPlayerPositions(candidate).includes('GB'));
    return withGoalkeeperRole.length ? withGoalkeeperRole : source;
  }
  const allowedFamilies = context === 'ballon' && family === 'gk' ? ['gk', 'def'] : [family];
  const filtered = source.filter((candidate) => ratingFamiliesForPlayer(candidate, seasonId).some((item) => allowedFamilies.includes(item.family)));
  return filtered.length ? filtered : source;
}

function playerImpactScoreForFamily(player, family, pool = [], seasonId = state.activeSeasonId, basis = 'match', context = 'default') {
  const played = playerMatchesForRating(player);
  if (!played) return 50;
  const familyPool = familyPoolForRating(pool, family, seasonId, context);
  const rate = (candidate, key) => rateForBasis(candidate, key, basis, seasonId, familyPool);
  const denominator = basis === 'journee' ? seasonMatchdayCountForRating(seasonId, familyPool) : Math.max(1, played);
  const rates = {
    ppm: rate(player, 'points'),
    gpm: rate(player, 'goals'),
    apm: rate(player, 'assists'),
    cpm: (Number(player.goals || 0) + Number(player.assists || 0)) / Math.max(1, denominator),
    mpm: rate(player, 'mvps'),
    diff: rate(player, 'goalDifference'),
    gapm: rate(player, 'goalsAgainst'),
    win: basis === 'journee'
      ? Number(player.wins || 0) / Math.max(1, seasonMatchdayCountForRating(seasonId, familyPool))
      : clampNumber(Number(player.victoryRate || 0) / 100, 0, 1),
  };
  const maxOf = (getter) => Math.max(1e-6, ...familyPool.map((candidate) => Number(getter(candidate) || 0)));
  const diffValues = familyPool.map((candidate) => rate(candidate, 'goalDifference'));
  const gaValues = familyPool.map((candidate) => rate(candidate, 'goalsAgainst'));
  const ppm = positiveNorm(rates.ppm, maxOf((candidate) => rate(candidate, 'points')));
  const gpm = positiveNorm(rates.gpm, maxOf((candidate) => rate(candidate, 'goals')));
  const apm = positiveNorm(rates.apm, maxOf((candidate) => rate(candidate, 'assists')));
  const cpm = positiveNorm(rates.cpm, maxOf((candidate) => {
    const base = basis === 'journee' ? seasonMatchdayCountForRating(seasonId, familyPool) : Math.max(1, playerMatchesForRating(candidate));
    return (Number(candidate.goals || 0) + Number(candidate.assists || 0)) / Math.max(1, base);
  }));
  const mpm = positiveNorm(rates.mpm, maxOf((candidate) => rate(candidate, 'mvps')));
  const diff = rangeNorm(rates.diff, diffValues);
  const defensive = inverseRangeNorm(rates.gapm, gaValues);

  let raw = 0;
  if (family === 'gk') {
    raw = ppm * 22 + rates.win * 13 + diff * 20 + defensive * 30 + mpm * 15;
  } else if (family === 'def') {
    raw = diff * 28 + defensive * 22 + ppm * 18 + rates.win * 8 + apm * 8 + gpm * 4 + mpm * 12;
  } else if (family === 'mid') {
    raw = apm * 28 + ppm * 18 + diff * 17 + gpm * 15 + mpm * 17 + rates.win * 5;
  } else if (family === 'att') {
    raw = gpm * 38 + apm * 20 + cpm * 12 + ppm * 12 + diff * 8 + mpm * 10;
  } else {
    raw = ppm * 25 + diff * 25 + gpm * 20 + apm * 20 + mpm * 10;
  }
  return clampNumber(Math.round(raw), 0, 100);
}

function playerSeasonPerformanceScore(player, pool = [], seasonId = state.activeSeasonId, basis = 'match', context = 'default') {
  const played = playerMatchesForRating(player);
  if (!played) return 50;
  const families = ratingFamiliesForPlayer(player, seasonId);
  const weighted = families.reduce((sum, item) => sum + playerImpactScoreForFamily(player, item.family, pool, seasonId, basis, context) * Number(item.weight || 0), 0);
  return clampNumber(Math.round(weighted), 0, 100);
}

function playerHarmonizedMatchScore(player, pool = [], seasonId = state.activeSeasonId, context = 'default') {
  const matchScore = playerSeasonPerformanceScore(player, pool, seasonId, 'match', context);
  const played = playerMatchesForRating(player);
  const confidence = played / (played + 3);
  return clampNumber(Math.round(matchScore * confidence + 50 * (1 - confidence)), 0, 100);
}

function playerHybridPerformanceScore(player, pool = [], seasonId = state.activeSeasonId, seasonWeight = 0.3, context = 'default') {
  const seasonScore = playerSeasonPerformanceScore(player, pool, seasonId, 'journee', context);
  const harmonized = playerHarmonizedMatchScore(player, pool, seasonId, context);
  return clampNumber(Math.round(seasonScore * seasonWeight + harmonized * (1 - seasonWeight)), 0, 100);
}

function playerGeneralPerformanceScore(player, pool = [], seasonId = state.activeSeasonId) {
  return playerHybridPerformanceScore(player, pool, seasonId, 0.3);
}

function playerBallonOrPerformanceScore(player, pool = [], seasonId = state.activeSeasonId) {
  return playerHybridPerformanceScore(player, pool, seasonId, 0.7, 'ballon');
}

function playerOverallRating(playerId, seasonId = state.activeSeasonId, memo = new Map()) {
  const ids = seasonIdsChronological();
  const key = `${seasonId}:${playerId}`;
  if (memo.has(key)) return memo.get(key);
  const idx = ids.indexOf(seasonId);
  const previousId = idx > 0 ? ids[idx - 1] : '';
  const previous = previousId ? playerOverallRating(playerId, previousId, memo) : null;
  const base = previous ? previous.rating : 60;
  const player = playerByIdFromSeason(seasonId, playerId);
  if (!player || !playerMatchesForRating(player)) {
    const missing = { rating: base, base, delta: 0, performance: 50 };
    memo.set(key, missing);
    return missing;
  }
  const pool = rankingPlayers(playersForSeason(seasonId));
  const performance = playerGeneralPerformanceScore(player, pool.length ? pool : playersForSeason(seasonId), seasonId);
  const seasonTarget = clampNumber(45 + performance * 0.55, 40, 99);
  const limits = seasonStartNumber(seasonId) <= 24 ? { min: -15, max: 20 } : { min: -7, max: 7 };
  const adjustment = Math.round(clampNumber((seasonTarget - base) * 0.65, limits.min, limits.max));
  const rating = Math.round(clampNumber(base + adjustment, 40, 99));
  const result = { rating, base, delta: rating - base, performance };
  memo.set(key, result);
  return result;
}

function playerOverallBadgeMarkup(player) {
  const overall = playerOverallRating(player.playerId);
  const positive = Number(overall.delta || 0) >= 0;
  return `
    <div class="player-overall-badge ${positive ? 'positive' : 'negative'}" title="Note de base + évolution de saison">
      <span class="player-overall-delta">${positive ? '+' : ''}${overall.delta}</span>
      <strong>${overall.base}</strong>
    </div>
  `;
}

function classOnzeMarkup() {
  if (!isPresident()) {
    return '<section class="card center-card error-card"><h2>Accès réservé</h2><p>Cette analyse est visible uniquement pour le profil président.</p></section>';
  }
  const rows = computeClassOnzeScores();
  return `
    <section class="card class-onze-card">
      <div class="card-head"><h3>Classement ClassOnze</h3></div>
      <div class="card-body class-onze-intro">
        Score sur 100 basé sur la note générale, avec bonus intégré pour Vincennes Coupe, Champion's League et Ballon d'Or.
      </div>
      <div class="card-body table-wrap">
        <table class="ranking-table class-onze-table">
          <thead><tr><th>#</th><th>Joueur</th><th>Note</th><th>Classement</th><th>PTS</th><th>MJ</th><th>Prés.</th><th>Buts</th><th>Pass.</th><th>MVP</th></tr></thead>
          <tbody>
            ${rows.map((row, index) => `
              <tr class="player-trigger" data-player-id="${escapeHtml(row.player.playerId)}">
                <td>${index + 1}</td>
                <td><div class="table-player-name">${escapeHtml(row.player.displayName)}</div><div class="positions-order-text">${escapeHtml(positionsText(row.player))}</div></td>
                <td><div class="class-score"><strong>${row.score}</strong><span><i style="width:${row.score}%"></i></span></div></td>
                <td>${row.player.classement}</td>
                <td>${row.player.points}</td>
                <td>${row.player.matchesPlayed}</td>
                <td>${row.player.presences}</td>
                <td>${row.player.goals}</td>
                <td>${row.player.assists}</td>
                <td>${row.player.mvps}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function openClassOnzeDialog() {
  if (!isPresident()) return;
  els.featureDialogTitle.textContent = 'classOnze';
  els.featureDialogBody.innerHTML = classOnzeMarkup();
  attachPlayerTriggers(els.featureDialogBody);
  els.featureDialog.showModal();
}

function attachClassOnzeTriggers(root = document) {
  root.querySelectorAll('[data-open-class-onze]').forEach((btn) => btn.addEventListener('click', () => openClassOnzeDialog()));
}

function roleScore(player, lane) {
  const family = lane === 'gk' ? 'gk' : lane === 'def' ? 'def' : lane === 'mid' ? 'mid' : 'att';
  const baseScore = playerImpactScoreForFamily(player, family, rankingPlayers(), state.activeSeasonId);
  return classOnzeAdjustedScore(player, baseScore);
}

function playerRoles(playerId) {
  const player = playerById(playerId) || players().find((item) => item.playerId === playerId) || { playerId };
  return getPlayerPositions(player);
}

function autoElevenRoleImpactScore(player, role) {
  const family = roleFamily(role);
  const context = role === 'GB' ? 'eleven' : 'default';
  const baseScore = playerImpactScoreForFamily(player, family, rankingPlayers(), state.activeSeasonId, 'match', context);
  return classOnzeAdjustedScore(player, baseScore);
}

function autoElevenCandidateScore(player, role) {
  const roles = playerRoles(player.playerId);
  const roleIndex = roles.indexOf(role);
  const family = roleFamily(role);
  const familyIndex = roles.findIndex((item) => roleFamily(item) === family);
  const affinity = roleIndex === 0 ? 18 : roleIndex > 0 ? 8 - Math.min(4, roleIndex - 1) : familyIndex === 0 ? 10 : familyIndex > 0 ? 3 : -12;
  return playerOverallScore(player) * 0.6 + autoElevenRoleImpactScore(player, role) * 0.4 + affinity;
}

function pickByRoles(pool, desiredRoles, lane) {
  let bestIndex = -1;
  let bestScore = -Infinity;
  pool.forEach((player, index) => {
    const roles = playerRoles(player.playerId);
    const matchingIndex = roles.findIndex((role) => desiredRoles.includes(role));
    if (matchingIndex === -1) return;
    const score = roleScore(player, lane) - matchingIndex * 0.6;
    if (score > bestScore) {
      bestScore = score;
      bestIndex = index;
    }
  });
  if (bestIndex === -1) return null;
  return pool.splice(bestIndex, 1)[0];
}

function roleFamily(role = '') {
  if (role === 'GB') return 'gk';
  if (['DD','DC','DG'].includes(role)) return 'def';
  if (['MDC','MC','MOC','MD','MG'].includes(role)) return 'mid';
  if (['AD','AC','AG','BU'].includes(role)) return 'att';
  return 'mid';
}

function playerSeasonStat(player, key) {
  return Number(player?.[key] || 0);
}

function playerScoreForFamily(player, family) {
  return playerImpactScoreForFamily(player, family, rankingPlayers(), state.activeSeasonId);
}

function playerOverallScore(player) {
  const baseScore = playerSeasonPerformanceScore(player, rankingPlayers(), state.activeSeasonId);
  return classOnzeAdjustedScore(player, baseScore);
}

function bestSlotCandidatesForRole(role = '') {
  const map = {
    GB: ['GB'],
    DG: ['DG','DD'],
    DD: ['DD','DG'],
    DC: ['DC','DCG','DCD'],
    MDC: ['MDCG','MDCD','MCG','MCD'],
    MC: ['MCG','MCD','MOC','MG','MD'],
    MOC: ['MOC','MCG','MCD','ACG','ACD'],
    MG: ['MG','AG','MCG'],
    MD: ['MD','AD','MCD'],
    AG: ['AG','ACG','AD'],
    AD: ['AD','ACD','AG'],
    AC: ['ACG','ACD','BU'],
    BU: ['BU','ACG','ACD']
  };
  return map[role] || [];
}

function buildElevenOfSeason() {
  const rankedPool = [...topSixteenPlayers()].sort((a, b) => playerOverallScore(b) - playerOverallScore(a) || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)));
  if (!rankedPool.length) return null;

  const slots = emptyDetailedSlots();
  const occupied = new Set();
  const formationSlots = ['GB','DD','DCD','DCG','DG','MDC','MCD','MCG','MOC','ACD','ACG'];
  const slotToBaseRole = { GB: 'GB', DD: 'DD', DCD: 'DC', DCG: 'DC', DG: 'DG', MDC: 'MDC', MCD: 'MC', MCG: 'MC', MOC: 'MOC', ACD: 'AC', ACG: 'AC' };
  const slotRolePreferences = {
    GB: ['GB'],
    DD: ['DD', 'DG'],
    DCD: ['DC'],
    DCG: ['DC'],
    DG: ['DG', 'DD'],
    MDC: ['MDC', 'MC'],
    MCD: ['MC', 'MDC', 'MD', 'MG'],
    MCG: ['MC', 'MDC', 'MG', 'MD'],
    MOC: ['MOC', 'MC'],
    ACD: ['AC', 'BU', 'AD', 'AG'],
    ACG: ['AC', 'BU', 'AG', 'AD'],
  };

  const assign = (slot, player) => {
    if (!formationSlots.includes(slot) || slots[slot] || occupied.has(player.playerId)) return false;
    slots[slot] = player.playerId;
    occupied.add(player.playerId);
    return true;
  };

  const slotCandidateScore = (player, slot, role, primaryOnly = false) => {
    const roles = playerRoles(player.playerId);
    const roleIndex = roles.indexOf(role);
    if (primaryOnly && roleIndex !== 0) return -Infinity;
    if (!primaryOnly && roleIndex === -1) return -Infinity;
    const baseRole = slotToBaseRole[slot] || role;
    const impactRole = baseRole === 'GB' ? 'GB' : baseRole;
    const impactScore = autoElevenRoleImpactScore(player, impactRole);
    const affinity = roleIndex === 0 ? 16 : Math.max(4, 10 - roleIndex * 2);
    if (baseRole === 'GB' && role !== 'GB') return playerOverallScore(player) * 0.5 + impactScore * 0.5 + 2;
    return playerOverallScore(player) * 0.6 + impactScore * 0.4 + affinity;
  };

  for (const slot of formationSlots) {
    const preferredRoles = slotRolePreferences[slot] || [slotToBaseRole[slot] || 'MC'];
    let candidates = rankedPool
      .filter((player) => !occupied.has(player.playerId) && preferredRoles.some((role) => playerRoles(player.playerId)[0] === role))
      .sort((a, b) => Math.max(...preferredRoles.map((role) => slotCandidateScore(b, slot, role, true))) - Math.max(...preferredRoles.map((role) => slotCandidateScore(a, slot, role, true))) || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)));
    if (candidates.length) {
      assign(slot, candidates[0]);
      continue;
    }
    candidates = rankedPool
      .filter((player) => !occupied.has(player.playerId) && preferredRoles.some((role) => playerRoles(player.playerId).slice(1).includes(role)))
      .sort((a, b) => Math.max(...preferredRoles.map((role) => slotCandidateScore(b, slot, role, false))) - Math.max(...preferredRoles.map((role) => slotCandidateScore(a, slot, role, false))) || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)));
    if (candidates.length) assign(slot, candidates[0]);
  }

  const leftovers = rankedPool.filter((player) => !occupied.has(player.playerId)).sort((a, b) => playerOverallScore(b) - playerOverallScore(a) || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)));
  for (const slot of formationSlots.filter((name) => !slots[name])) {
    const preferredRoles = slotRolePreferences[slot] || [slotToBaseRole[slot] || 'MC'];
    const exact = leftovers.find((player) => preferredRoles.some((role) => playerRoles(player.playerId).includes(role)));
    const fallback = exact || leftovers[0];
    if (!fallback) break;
    assign(slot, fallback);
    const idx = leftovers.findIndex((player) => player.playerId === fallback.playerId);
    if (idx >= 0) leftovers.splice(idx, 1);
  }

  return slots;
}

function dynamicFieldMarkup(lines, teamColor = 'yellow', mirror = false, opts = {}) {
  const order = mirror ? ['bu','mc','dc','gb'] : ['gb','dc','mc','bu'];
  return `<div class="compo-board field-mode ${mirror ? 'mirror' : ''} team-${teamColor}">${order.map((key)=>`
    <div class="dynamic-row-wrap no-label"><div class="compo-row dynamic slots-${Math.max(1, (lines[key]||[]).length)}">${((mirror ? [...(lines[key]||[])].reverse() : (lines[key]||[]))).map((id)=>compoPlayerCard(id, teamColor)).join('') || '<div class="detail-empty">—</div>'}</div></div>`).join('')}</div>`;
}


function familyPositionsForTop16(family) {
  if (family === 'gk') return ['GB'];
  if (family === 'def') return ['DD','DC','DG'];
  if (family === 'mid') return ['MDC','MC','MOC','MD','MG'];
  if (family === 'att') return ['AD','AC','AG','BU'];
  return [];
}

function top16EligibleForFamily(player, family) {
  return ratingFamiliesForPlayer(player, state.activeSeasonId).some((item) => item.family === family);
}

function computeTop16FamilyScore(player, family, pool = []) {
  const roles = getPlayerPositions(player);
  const familyRoles = familyPositionsForTop16(family);
  const roleIndex = roles.findIndex((position) => familyRoles.includes(position));
  const positionBonus = roleIndex === 0 ? 6 : (seasonUsesSecondaryPositions(state.activeSeasonId) && roleIndex > 0 ? 3 : 0);
  return playerImpactScoreForFamily(player, family, pool.length ? pool : rankingPlayers(), state.activeSeasonId) + positionBonus;
}

function topSixteenPlayers() {
  const quotas = [
    { family: 'gk', count: 2 },
    { family: 'def', count: 6 },
    { family: 'mid', count: 5 },
    { family: 'att', count: 3 },
  ];
  const selected = [];
  const used = new Set();
  for (const quota of quotas) {
    const pool = rankingPlayers().filter((player) => top16EligibleForFamily(player, quota.family));
    const ordered = [...pool].sort((a, b) => computeTop16FamilyScore(b, quota.family, pool) - computeTop16FamilyScore(a, quota.family, pool) || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)));
    for (const player of ordered) {
      if (used.has(player.playerId)) continue;
      selected.push({ ...player, top16Family: quota.family, top16Score: computeTop16FamilyScore(player, quota.family, pool) });
      used.add(player.playerId);
      if (selected.filter((item) => item.top16Family === quota.family).length >= quota.count) break;
    }
  }
  return selected;
}

function publishedElevenData() {
  const raw = seasonData()?.publishedEleven;
  if (!raw || typeof raw !== 'object') return null;
  return {
    slots: normalizeDetailedSlots(raw.slots || raw),
    benchPlayerIds: Array.isArray(raw.benchPlayerIds) ? raw.benchPlayerIds.filter(Boolean) : [],
    sourceTop16PlayerIds: Array.isArray(raw.sourceTop16PlayerIds) ? raw.sourceTop16PlayerIds.filter(Boolean) : [],
    publishedAt: raw.publishedAt || 0,
  };
}

function publishedElevenSource() {
  const published = publishedElevenData();
  if (!published) return null;
  return {
    seasonId: state.activeSeasonId,
    dateLabel: currentSeasonDisplay(),
    yellowSlots: published.slots,
    blueSlots: null,
    benchPlayerIds: published.benchPlayerIds,
    sourceTop16PlayerIds: published.sourceTop16PlayerIds,
  };
}

function benchPlayersFromSlots(slots, baseIds = []) {
  const assigned = new Set(flattenDetailedSlots(slots));
  return (baseIds || []).filter((id) => id && !assigned.has(id));
}

function ensureAdminElevenState() {
  const published = publishedElevenData();
  if (!state.adminElevenSlots) {
    state.adminElevenSlots = normalizeDetailedSlots(published?.slots || emptyDetailedSlots());
  }
  if (!Array.isArray(state.adminElevenBenchIds)) {
    state.adminElevenBenchIds = Array.isArray(published?.benchPlayerIds) ? [...published.benchPlayerIds] : [];
  }
  if (!state.adminElevenSelectedSlot) state.adminElevenSelectedSlot = 'GB';
}

function resetAdminElevenState(fromPublished = true) {
  const published = fromPublished ? publishedElevenData() : null;
  state.adminElevenSlots = normalizeDetailedSlots(published?.slots || emptyDetailedSlots());
  state.adminElevenBenchIds = Array.isArray(published?.benchPlayerIds) ? [...published.benchPlayerIds] : [];
  state.adminElevenSelectedSlot = 'GB';
}

function renderBenchMarkup(benchIds = [], className = '') {
  if (!benchIds.length) return `<div class="empty-state">Aucun remplaçant.</div>`;
  return `<div class="bench-list ${className}">${benchIds.map((playerId) => `<span class="bench-pill">${escapeHtml(playerDisplayName(playerId))}</span>`).join('')}</div>`;
}

function renderEditableBenchMarkup(benchIds = []) {
  if (!benchIds.length) return `<div class="empty-state">Aucun remplaçant.</div>`;
  return `<div class="bench-list bench-edit-list">${benchIds.map((playerId) => `<button class="bench-pill bench-pill-btn" data-eleven-unbench="${playerId}" type="button">${escapeHtml(playerDisplayName(playerId))} ×</button>`).join('')}</div>`;
}

function currentElevenEditorSource() {
  ensureAdminElevenState();
  return {
    seasonId: state.activeSeasonId,
    dateLabel: currentSeasonDisplay(),
    yellowSlots: normalizeDetailedSlots(state.adminElevenSlots),
    blueSlots: null,
    benchPlayerIds: Array.isArray(state.adminElevenBenchIds) ? [...state.adminElevenBenchIds] : [],
  };
}


function renderElevenManage() {
  if (!isPresident()) {
    return `
      <section class="card center-card error-card">
        <h2>Accès réservé</h2>
        <p>Cette page est visible uniquement pour le profil président.</p>
      </section>
    `;
  }
  ensureAdminElevenState();
  const published = publishedElevenData();
  const allPlayers = rankingPlayers().sort((a, b) => normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)));
  const onzeScores = new Map(computeClassOnzeScores().map((row) => [row.player.playerId, row.score]));
  const assigned = new Set(flattenDetailedSlots(state.adminElevenSlots));
  const benched = new Set(state.adminElevenBenchIds || []);
  const available = allPlayers.filter((player) => !assigned.has(player.playerId) && !benched.has(player.playerId)).sort((a, b) => (onzeScores.get(b.playerId) ?? 0) - (onzeScores.get(a.playerId) ?? 0) || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)));
  return `
    <section class="card admin-card eleven-manager-card">
      <div class="card-head"><h2>Onze type</h2></div>
      ${published ? `<div class="card-body"><div class="muted">Onze type actuellement publié pour la saison ${currentSeasonDisplay()}.</div></div>` : ''}

      <div class="card-body compo-shell mode-field feature-eleven-shell eleven-manager-pitch">
        <section class="team-box compo-team-card yellow-soft">
          <div class="coach-team-board admin-eleven-board">${renderDetailedPitchBoard(state.adminElevenSlots, 'neutral-edit')}</div>
        </section>
      </div>

      <div class="card-body eleven-bench-zone">
        <div class="mini-section-title">Remplaçants</div>
        ${renderEditableBenchMarkup(state.adminElevenBenchIds || [])}
      </div>

      <div class="card-body eleven-available-zone">
        <div class="mini-section-title">Joueurs disponibles</div>
        <div class="available-list vertical-scroll eleven-players-list" data-preserve-scroll-key="eleven-players-list">
          ${available.length ? available.map((player) => `
            <div class="available-row eleven-player-row">
              <img class="presence-avatar" src="${avatarFor(player)}" alt="${escapeHtml(player.displayName)}" />
              <div>
                <div class="presence-name-row"><div class="presence-name">${escapeHtml(player.displayName)}</div><div class="eleven-score-badge">${onzeScores.get(player.playerId) ?? 0}</div></div>
                <div class="positions-order-text">${escapeHtml(positionsText(player))}</div>
              </div>
              <div class="assign-buttons">
                <button class="assign-btn yellow" data-eleven-open-assign="${escapeHtml(player.playerId)}" type="button">Ajouter</button>
              </div>
            </div>
          `).join('') : '<div class="empty-state">Aucun joueur disponible.</div>'}
        </div>
      </div>

      <div class="card-body admin-actions-row wrap-actions eleven-actions-row">
        <button class="primary-btn" data-eleven-publish="1" type="button">Enregistrer</button>
        <button class="secondary-btn" data-eleven-auto="1" type="button">Proposer automatiquement</button>
        <button class="danger-btn" data-eleven-delete="1" type="button">Supprimer</button>
        <button class="secondary-btn" data-eleven-reset="1" type="button">Réinitialiser</button>
        <button class="secondary-btn" data-eleven-share="1" type="button">Partager</button>
      </div>
    </section>
  `;
}

function seasonLabelById(seasonId) {
  return state.root?.seasonIndex?.seasons?.find((season) => season.id === seasonId)?.displayName || seasonId || '--/--';
}

function normalizedSeasonLabel(seasonId = state.activeSeasonId) {
  return String(seasonLabelById(seasonId) || '').replace(/\s+/g, '');
}

function isLegacy2425Season(seasonId = state.activeSeasonId) {
  const label = normalizedSeasonLabel(seasonId);
  return label === '24/25' || String(seasonId || '').includes('24_25');
}

function seasonHasAssistStats(seasonId = state.activeSeasonId) {
  return !isLegacy2425Season(seasonId);
}

function playerMatchdayTotal(player) {
  return Number(player?.presences || 0) + Number(player?.absences || 0);
}

function seasonMatchdayTotal(seasonId = state.activeSeasonId) {
  const playerTotals = playersForSeason(seasonId).map(playerMatchdayTotal).filter((value) => value > 0);
  if (isLegacy2425Season(seasonId) && playerTotals.length) return Math.max(...playerTotals);
  const completedCount = completedMatches(matchesForSeason(seasonId)).length;
  return Math.max(completedCount, ...playerTotals, 0);
}

function seasonGoalsFromPlayers(seasonId = state.activeSeasonId) {
  return playersForSeason(seasonId).reduce((sum, player) => sum + Number(player.goals || 0), 0);
}

function seasonAssistsFromPlayers(seasonId = state.activeSeasonId) {
  if (!seasonHasAssistStats(seasonId)) return null;
  return playersForSeason(seasonId).reduce((sum, player) => sum + Number(player.assists || 0), 0);
}

function seasonAveragePresenceFromPlayers(seasonId = state.activeSeasonId) {
  const matchdays = seasonMatchdayTotal(seasonId);
  if (!matchdays) return 0;
  const totalPresences = playersForSeason(seasonId).reduce((sum, player) => sum + Number(player.presences || 0), 0);
  return totalPresences / matchdays;
}


function trophySeasonIdFromStart(startYear) {
  const a = String(startYear).padStart(2, '0');
  const b = String((startYear + 1) % 100).padStart(2, '0');
  return `saison_${a}_${b}`;
}

function trophySeasonLabelFromStart(startYear) {
  const a = String(startYear).padStart(2, '0');
  const b = String((startYear + 1) % 100).padStart(2, '0');
  return `${a}/${b}`;
}

function actualSeasonForLabel(label, fallbackId) {
  const normalizedLabel = String(label || '').replace(/\s+/g, '');
  const found = (state.root?.seasonIndex?.seasons || []).find((season) => String(season.displayName || '').replace(/\s+/g, '') === normalizedLabel);
  if (found?.id) return found.id;
  return state.root?.seasons?.[fallbackId] ? fallbackId : fallbackId;
}

function trophyPagedSeasonDefinitions() {
  const pages = [];
  for (let page = 0; page < 5; page += 1) {
    const start = 24 + page * 4;
    const seasons = [0,1,2,3].map((offset) => {
      const year = start + offset;
      const displayName = trophySeasonLabelFromStart(year);
      const fallbackId = trophySeasonIdFromStart(year);
      return { seasonId: actualSeasonForLabel(displayName, fallbackId), displayName };
    });
    pages.push({ index: page, label: `${seasons[0].displayName} - ${seasons[3].displayName}`, seasons });
  }
  return pages;
}

function trophyShelfDefinitions() {
  const pages = trophyPagedSeasonDefinitions();
  const safePage = Math.min(4, Math.max(0, Number(state.trophyPage || 0)));
  return pages[safePage]?.seasons || pages[0].seasons;
}

function seasonExists(seasonId) {
  return !!state.root?.seasons?.[seasonId];
}

function trophyOrderRank(type = '') {
  const order = { champion: 1, scorer: 2, playmaker: 3, mvp: 4 };
  return order[type] || 99;
}

function trophyMetricForType(type = '') {
  if (type === 'champion') return 'points';
  if (type === 'playmaker') return 'assists';
  if (type === 'mvp') return 'mvps';
  return 'goals';
}

function trophyTitleForType(type = '') {
  const map = {
    champion: 'Champion',
    scorer: 'Meilleur buteur',
    playmaker: 'Meilleur passeur',
    mvp: 'MVP de la saison',
  };
  return map[type] || 'Trophée';
}

function seasonHasStarted(seasonId) {
  const season = seasonDataById(seasonId);
  if (!season) return false;
  const hasMatches = Array.isArray(season.matches) && season.matches.length > 0;
  const hasStats = playersForSeason(seasonId).some((player) => Number(player.matchesPlayed || 0) > 0 || Number(player.points || 0) > 0 || Number(player.goals || 0) > 0 || Number(player.assists || 0) > 0 || Number(player.mvps || 0) > 0);
  return !!(season.closedAt || hasMatches || hasStats);
}

function trophySeasonStatus(seasonId) {
  if (!seasonExists(seasonId)) return 'not_started';
  const activeSeasonId = state.root?.seasonIndex?.activeSeasonId || state.activeSeasonId;
  if (seasonId === activeSeasonId) return 'current';
  return seasonHasStarted(seasonId) ? 'closed' : 'not_started';
}

function bestPlayerForSeasonMetric(seasonId, metric) {
  const seasonPlayers = playersForSeason(seasonId);
  if (!seasonPlayers.length) return null;
  return [...seasonPlayers].sort((a, b) => Number(b[metric] || 0) - Number(a[metric] || 0)
    || Number(b.points || 0) - Number(a.points || 0)
    || Number(b.matchesPlayed || 0) - Number(a.matchesPlayed || 0)
    || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)))[0] || null;
}

function resolvedTrophyForSeason(seasonId, type) {
  const status = trophySeasonStatus(seasonId);
  const title = trophyTitleForType(type);
  if (status === 'not_started') {
    return { id: `placeholder_${seasonId}_${type}`, seasonId, type, title, status };
  }
  const player = bestPlayerForSeasonMetric(seasonId, trophyMetricForType(type));
  if (!player) {
    return { id: `placeholder_${seasonId}_${type}`, seasonId, type, title, status: 'not_started' };
  }
  return { id: `resolved_${seasonId}_${type}`, seasonId, type, title, winnerPlayerId: player.playerId, status };
}

function getTrophyDetailsById(trophyId) {
  const parts = String(trophyId || '').split('_');
  if (parts.length >= 4 && (parts[0] === 'resolved' || parts[0] === 'placeholder')) {
    const seasonId = `${parts[1]}_${parts[2]}_${parts[3]}`;
    const type = parts.slice(4).join('_') || 'champion';
    return resolvedTrophyForSeason(seasonId, type);
  }
  return null;
}

function trophyVisualForType(type) {
  if (type === 'champion') return assetPath('ChampionTrophy', 'ChampionTrophy.webp');
  if (type === 'mvp') return assetPath('MVPTrophy', 'MVPTrophy.webp');
  if (type === 'playmaker') return assetPath('PlaymakerTrophy', 'PlaymakerTrophy.webp');
  return assetPath('GoldenBootTrophy', 'GoldenBootTrophy.webp');
}

function trophyPlayerImage(player, type) {
  const family = avatarFamily(player);
  if (type === 'champion') return assetPath(`Champion_${family}`, `Champion_${family}.webp`);
  if (type === 'mvp') return assetPath(`MVP_${family}`, `MVP_${family}.webp`);
  if (type === 'playmaker') return assetPath(`Playmaker_${family}`, `Playmaker_${family}.webp`);
  return assetPath(`Scorer_${family}`, `Scorer_${family}.webp`);
}

function trophyDetailStats(trophy, player) {
  const stats = [
    { label: 'Saison', value: seasonLabelById(trophy.seasonId) },
    { label: 'MJ', value: Number(player.matchesPlayed || 0) },
  ];
  if (trophy.type === 'champion') {
    stats.push({ label: 'Points', value: Number(player.points || 0) });
    stats.push({ label: 'Buts', value: Number(player.goals || 0) });
    stats.push({ label: 'Passes', value: Number(player.assists || 0) });
    stats.push({ label: 'MVP', value: Number(player.mvps || 0) });
    stats.push({ label: '% victoire', value: `${Math.round(Number(player.victoryRate || 0))}%` });
  } else if (trophy.type === 'mvp') {
    stats.push({ label: 'MVP', value: Number(player.mvps || 0) });
    stats.push({ label: 'Points', value: Number(player.points || 0) });
  } else if (trophy.type === 'playmaker') {
    stats.push({ label: 'Passes', value: Number(player.assists || 0) });
    stats.push({ label: 'Points', value: Number(player.points || 0) });
  } else {
    stats.push({ label: 'Buts', value: Number(player.goals || 0) });
    stats.push({ label: 'Points', value: Number(player.points || 0) });
  }
  return stats;
}

function renderTrophyDetail(trophyId) {
  const trophy = getTrophyDetailsById(trophyId);
  if (!trophy) return '<section class="card center-card"><p>Trophée introuvable.</p></section>';
  if (trophy.status === 'not_started' || !trophy.winnerPlayerId) {
    return `
      <section class="card trophy-detail-card premium-card">
        <div class="card-body trophy-detail-body trophy-empty-detail">
          <div class="trophy-empty-message">La saison n'a pas commencé</div>
        </div>
      </section>
    `;
  }
  const player = playerByIdFromSeason(trophy.seasonId, trophy.winnerPlayerId) || playerById(trophy.winnerPlayerId);
  if (!player) return '<section class="card center-card"><p>Joueur introuvable.</p></section>';
  const stats = trophyDetailStats(trophy, player);
  const crownLabel = trophy.status === 'current' ? 'Leader actuel' : 'Vainqueur';
  return `
    <section class="card trophy-detail-card premium-card">
      <div class="card-body trophy-detail-body">
        <div class="trophy-detail-toprow">
          <div class="trophy-detail-badge">${escapeHtml(crownLabel)}</div>
          ${canShareGeneral() ? shareButtonMarkup(`data-share-trophy="${trophy.id}"`, 'tab-btn icon-only-btn trophy-share-btn') : ''}
        </div>
        <h2 class="trophy-player-title">${escapeHtml(player.displayName)}</h2>
        <div class="trophy-player-visual-wrap">
          <img class="trophy-player-visual" src="${trophyPlayerImage(player, trophy.type)}" alt="${escapeHtml(player.displayName)}" />
        </div>
        <div class="trophy-stats-grid">
          ${stats.map((item) => `<div class="trophy-stat-box"><span>${item.label}</span><strong>${item.value}</strong></div>`).join('')}
        </div>
      </div>
    </section>
  `;
}

function openTrophyDetail(trophyId) {
  els.featureDialogTitle.textContent = ''; 
  els.featureDialogBody.innerHTML = renderTrophyDetail(trophyId);
  els.featureDialogBody.querySelectorAll('[data-share-trophy]').forEach((btn) => btn.addEventListener('click', () => shareTrophyDetail(btn.dataset.shareTrophy)));
  els.featureDialog.showModal();
}

function renderTrophy() {
  const pages = trophyPagedSeasonDefinitions();
  const pageIndex = Math.min(4, Math.max(0, Number(state.trophyPage || 0)));
  const currentPage = pages[pageIndex] || pages[0];
  const shelves = currentPage.seasons;
  const typesForShelf = (shelf) => shelf.displayName === '24/25' ? ['champion', 'scorer'] : ['champion', 'scorer', 'playmaker', 'mvp'];
  const header = `
    <section class="card trophy-page-card">
      <div class="card-head trophy-page-head"><button class="tab-btn trophy-back-btn" data-view-switch="more" type="button">Retour</button><h2>Trophées</h2><span></span></div>
      <div class="card-body tab-row compact-tabs trophy-page-tabs">
        ${pages.map((page) => `<button class="tab-btn ${page.index === pageIndex ? 'active' : ''}" data-trophy-page="${page.index}" type="button">${escapeHtml(page.label)}</button>`).join('')}
      </div>
    </section>
  `;
  if (pageIndex > 0) {
    return `${header}<section class="card trophy-delivery-card"><div class="card-body trophy-delivery-message">En cours de livraison.</div></section>`;
  }
  return `
    ${header}
    <section class="trophy-room-cabinet-wrap full-room-only">
      <div class="trophy-room-cabinet trophy-showcase">
        <img class="trophy-showcase-img" src="${assetPath('TrophyRoomLayout', 'TrophyRoomShowcase.webp')}" alt="Salle des trophées" />
        ${shelves.map((shelf, shelfIndex) => `
          <div class="trophy-hotspot-row shelf-${shelfIndex + 1} ${typesForShelf(shelf).length === 2 ? 'two-slots' : 'four-slots'}">
            ${typesForShelf(shelf).map((type, typeIndex) => `
              <button class="trophy-hotspot-card slot-${typeIndex + 1}" data-open-trophy="${resolvedTrophyForSeason(shelf.seasonId, type).id}" type="button" aria-label="${escapeHtml(trophyTitleForType(type))} ${escapeHtml(shelf.displayName)}"></button>
            `).join('')}
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

function trophyShareCongrats(type = '') {
  if (type === 'champion') return 'Félicitations pour cette saison au sommet.';
  if (type === 'scorer') return 'Félicitations pour ce titre de meilleur buteur.';
  if (type === 'playmaker') return 'Félicitations pour ce titre de meilleur passeur.';
  if (type === 'mvp') return 'Félicitations pour cette saison de MVP.';
  return 'Félicitations pour ce trophée.';
}

function drawImageContain(ctx, img, x, y, w, h) {
  const iw = img.naturalWidth || img.width || w;
  const ih = img.naturalHeight || img.height || h;
  const scale = Math.min(w / iw, h / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = x + (w - dw) / 2;
  const dy = y + (h - dh) / 2;
  ctx.drawImage(img, dx, dy, dw, dh);
}

async function createTrophyDetailShareBlob(trophyId) {
  const trophy = getTrophyDetailsById(trophyId);
  if (!trophy || trophy.status === 'not_started' || !trophy.winnerPlayerId) return null;
  const player = playerByIdFromSeason(trophy.seasonId, trophy.winnerPlayerId) || playerById(trophy.winnerPlayerId);
  if (!player) return null;
  const stats = trophyDetailStats(trophy, player).slice(0, 8);
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 1800;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const roundRect = (x,y,w,h,r=28)=>{ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();};
  ctx.fillStyle = '#07142c';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const grad = ctx.createLinearGradient(0,0,0,canvas.height);
  grad.addColorStop(0,'#173c76');
  grad.addColorStop(.55,'#07142c');
  grad.addColorStop(1,'#030814');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,canvas.width,canvas.height);

  ctx.strokeStyle='rgba(255,213,92,.38)';
  ctx.lineWidth=4;
  roundRect(28,28,1144,1744,38);
  ctx.stroke();

  try {
    const logo = await loadImage(assetPath('logo', 'logo-cov.webp'));
    drawImageContain(ctx, logo, 490, 44, 220, 170);
  } catch {}

  ctx.textAlign='center';
  ctx.fillStyle='#ffd55c';
  ctx.font='900 56px Inter, Arial';
  ctx.fillText(trophy.title.toUpperCase(), 600, 270);
  ctx.fillStyle='rgba(255,255,255,.86)';
  ctx.font='800 34px Inter, Arial';
  ctx.fillText(`Saison ${seasonLabelById(trophy.seasonId)}`, 600, 320);

  const visualBox = {x: 210, y: 360, w: 780, h: 620};
  try {
    const visual = await loadImage(trophyPlayerImage(player, trophy.type));
    drawImageContain(ctx, visual, visualBox.x, visualBox.y, visualBox.w, visualBox.h);
  } catch {}

  ctx.fillStyle='#ffffff';
  ctx.font='900 64px Inter, Arial';
  ctx.fillText(player.displayName.toUpperCase(), 600, 1060);

  const cardX = 70; const cardY = 1120; const cardW = 1060; const cardH = 390;
  ctx.fillStyle='rgba(7,18,40,.92)';
  roundRect(cardX,cardY,cardW,cardH,30);
  ctx.fill();
  ctx.strokeStyle='rgba(255,213,92,.24)';
  ctx.lineWidth=2;
  ctx.stroke();

  const boxW=480; const boxH=72; const gapX=40; const gapY=22;
  stats.forEach((item, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = 100 + col * (boxW + gapX);
    const by = 1152 + row * (boxH + gapY);
    ctx.fillStyle='rgba(255,255,255,.055)';
    roundRect(bx,by,boxW,boxH,18);
    ctx.fill();
    ctx.fillStyle='rgba(255,213,92,.88)';
    ctx.font='800 22px Inter, Arial';
    ctx.textAlign='left';
    ctx.fillText(item.label, bx+22, by+45);
    ctx.fillStyle='#ffffff';
    ctx.font='900 30px Inter, Arial';
    ctx.textAlign='right';
    ctx.fillText(String(item.value), bx+boxW-22, by+45);
  });

  ctx.textAlign='center';
  ctx.fillStyle='rgba(255,255,255,.9)';
  ctx.font='800 32px Inter, Arial';
  ctx.fillText(trophyShareCongrats(trophy.type), 600, 1590);

  return blobFromCanvas(canvas);
}

async function shareTrophyDetail(trophyId) {
  const trophy = getTrophyDetailsById(trophyId);
  if (!trophy || trophy.status === 'not_started' || !trophy.winnerPlayerId) return;
  const player = playerByIdFromSeason(trophy.seasonId, trophy.winnerPlayerId) || playerById(trophy.winnerPlayerId);
  if (!player) return;
  const blob = await createTrophyDetailShareBlob(trophyId);
  if (!blob) return;
  await shareBlob(blob, `cov-trophee-${normalizeString(player.displayName)}-${seasonLabelById(trophy.seasonId).replace('/', '-')}.png`, 'C.O.V', `${trophy.title} - ${player.displayName}`);
}

function featureDialogMarkup(kind) {
  if (kind === 'eleven') {
    const published = publishedElevenSource();
    if (!published) return '<section class="card center-card"><p>Onze type disponible après le dernier match de la saison.</p></section>';
    return `
      <section class="card detail-compo-card eleven-feature-card">
        <div class="card-head compo-head eleven-head-row">
          <div class="compo-head-actions eleven-share-left">
            ${canShareCompo() ? shareButtonMarkup('data-share-compo-source="eleven"', 'tab-btn icon-only-btn') : ''}
          </div>
          <div class="eleven-title-block">
            <h3>ONZE TYPE</h3>
            <div class="compo-date-sub">${currentSeasonDisplay()}</div>
          </div>
          <div class="eleven-head-spacer"></div>
        </div>
        <div class="card-body compo-shell mode-field feature-eleven-shell">
          ${renderTeamCompo(published.yellowSlots, 'neutral', 'field', false)}
        </div>
        <div class="card-body eleven-bench-card">
          <h4>Remplaçants</h4>
          ${renderBenchMarkup(published.benchPlayerIds || [], 'bench-inline')}
        </div>
      </section>
    `;
  }
  const records = computeRecords();
  const summaryRows = seasonSummaryRows();
  return `
    <section class="records-grid">
      <article class="card"><div class="card-head centered-head"><h3>Résumé saison</h3>${canShareGeneral() ? shareButtonMarkup('data-share-season-summary="1"', 'tab-btn icon-only-btn') : ''}</div><div class="card-body stats-table">
        ${summaryRows.map(([label, value]) => statsRow(label, value)).join('')}
      </div></article>
      <article class="card"><div class="card-head centered-head"><h3>Records matchs</h3></div><div class="card-body stats-table">
        ${statsRow('Plus gros score équipe', records.biggestTeamScore ? `${records.biggestTeamScore.value} buts · ${records.biggestTeamScore.match.dateLabel}` : '—')}
        ${statsRow('Match le plus prolifique', records.biggestCombined ? `${records.biggestCombined.value} buts · ${records.biggestCombined.match.dateLabel}` : '—')}
        ${statsRow('Buteur sur un match', records.bestScorerMatch ? `${playerDisplayName(records.bestScorerMatch.playerId)} · ${records.bestScorerMatch.value}` : '—')}
        ${statsRow('Passeur sur un match', records.bestAssistMatch ? `${playerDisplayName(records.bestAssistMatch.playerId)} · ${records.bestAssistMatch.value}` : '—')}
        ${statsRow('3+ buts', formatMultiMatchRecord(records.multiGoalMatches || []))}
        ${statsRow('3+ passes', formatMultiMatchRecord(records.multiAssistMatches || []))}
      </div></article>
    </section>
  `;
}


function archiveEligiblePlayers(base = players()) {
  return rankingPlayers(base).filter((player) => !isPlayerArchived(player));
}

function seasonSummaryAwards(options = {}) {
  const basePlayers = options.excludeArchived ? archiveEligiblePlayers(players()) : rankingPlayers();
  const list = basePlayers.filter((player) => Number(player.matchesPlayed || 0) > 0 || Number(player.points || 0) > 0);
  const byMetric = (metric) => [...list].sort((a, b) => Number(b[metric] || 0) - Number(a[metric] || 0) || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)))[0] || null;
  const champion = [...list].sort((a, b) => Number(a.classement || 999) - Number(b.classement || 999) || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)))[0] || null;
  const ballon = isBallonOrActive() ? (ballonOrPlayers().find((player) => Number(player.ballonOrRank || 0) === 1 && (!options.excludeArchived || !isPlayerArchived(playerById(player.playerId)))) || null) : null;
  const bestNote = [...list].sort((a, b) => Number(playerOverallRating(b.playerId).rating || 0) - Number(playerOverallRating(a.playerId).rating || 0) || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)))[0] || null;
  const bestProgress = [...list].sort((a, b) => Number(playerOverallRating(b.playerId).delta || 0) - Number(playerOverallRating(a.playerId).delta || 0) || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)))[0] || null;
  const bestWinRate = [...list].sort((a, b) => Number(b.victoryRate || 0) - Number(a.victoryRate || 0) || Number(b.matchesPlayed || 0) - Number(a.matchesPlayed || 0) || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)))[0] || null;
  const published = publishedElevenSource();
  const elevenIds = published ? flattenDetailedSlots(published.yellowSlots || {}) : [];
  const elevenNames = elevenIds
    .filter((id) => !options.excludeArchived || !isPlayerArchived(playerById(id)))
    .map((id) => playerDisplayName(id)).filter(Boolean).slice(0, 11);
  let cupWinner = null;
  let championsLeagueWinner = null;
  let superCupWinner = null;
  const allowedWinner = (winner) => winner && !winner.isBye && (!options.excludeArchived || !isPlayerArchived(playerById(winner.playerId)));
  try { const builtCup = covCupBuild(); cupWinner = allowedWinner(builtCup?.winner) ? builtCup.winner : null; } catch {}
  try { const builtUcl = championsLeagueBuild(); championsLeagueWinner = allowedWinner(builtUcl?.winner) ? builtUcl.winner : null; } catch {}
  try { const builtSuperCup = superCupBuild(); superCupWinner = allowedWinner(builtSuperCup?.winner) ? builtSuperCup.winner : null; } catch {}
  return {
    champion,
    ballon,
    cupWinner,
    championsLeagueWinner,
    superCupWinner,
    scorer: byMetric('goals'),
    playmaker: seasonHasAssistStats(state.activeSeasonId) ? byMetric('assists') : null,
    mvp: byMetric('mvps'),
    bestNote,
    bestProgress,
    bestWinRate,
    elevenNames,
  };
}

function seasonTotalsFromMatches(matchesList = matchesAscending(), seasonId = state.activeSeasonId) {
  const completed = completedMatches(matchesList);
  if (isLegacy2425Season(seasonId)) {
    return { completed, totalGoals: seasonGoalsFromPlayers(seasonId), totalAssists: null };
  }
  const totalGoals = completed.reduce((sum, match) => sum + Number(match.yellowScore || 0) + Number(match.blueScore || 0), 0);
  const totalAssists = completed.reduce((sum, match) => {
    const goals = [...(match.yellowGoals || []), ...(match.blueGoals || [])];
    return sum + goals.filter((goal) => !!goal.assistPlayerId).length;
  }, 0);
  return { completed, totalGoals, totalAssists };
}

function seasonSummaryRows() {
  const awards = seasonSummaryAwards();
  const seasonId = state.activeSeasonId;
  const totals = seasonTotalsFromMatches(matchesAscending(), seasonId);
  const matchCount = seasonMatchdayTotal(seasonId);
  const hasAssists = seasonHasAssistStats(seasonId);
  const averageGoals = matchCount ? (totals.totalGoals / matchCount).toFixed(2) : '0.00';
  const averageAssists = hasAssists && matchCount ? (Number(totals.totalAssists || 0) / matchCount).toFixed(2) : '—';
  return [
    ['Champion', awards.champion ? `${awards.champion.displayName} · ${awards.champion.points} pts` : '—'],
    ['Ballon d’or', awards.ballon ? `${awards.ballon.displayName}` : '—'],
    ['Vainqueur Vincennes Coupe', awards.cupWinner ? `${awards.cupWinner.displayName}` : '—'],
    ["Vainqueur Champion's League", awards.championsLeagueWinner ? `${awards.championsLeagueWinner.displayName}` : '—'],
    ['Vainqueur Trophée des Champions', awards.superCupWinner ? `${awards.superCupWinner.displayName}` : '—'],
    ['Meilleur buteur', awards.scorer ? `${awards.scorer.displayName} · ${awards.scorer.goals}` : '—'],
    ['Meilleur passeur', hasAssists && awards.playmaker ? `${awards.playmaker.displayName} · ${awards.playmaker.assists}` : '—'],
    ['Roi des MVP', awards.mvp ? `${awards.mvp.displayName} · ${awards.mvp.mvps}` : '—'],
    ['Meilleur % victoire', awards.bestWinRate ? `${awards.bestWinRate.displayName} · ${fmtPct(awards.bestWinRate.victoryRate)}` : '—'],
    ['Total buts', totals.totalGoals],
    ['Total passes', hasAssists ? Number(totals.totalAssists || 0) : '—'],
    ['Buts / match', averageGoals],
    ['Passes / match', averageAssists],
  ];
}

function seasonIdsList() {
  const fromIndex = (state.root?.seasonIndex?.seasons || []).map((season) => season.id).filter(Boolean);
  const fromData = Object.keys(state.root?.seasons || {});
  return [...new Set([...fromIndex, ...fromData])];
}

function topPlayerByMetricForSeason(seasonId, metric) {
  const list = rankingPlayers(playersForSeason(seasonId)).filter((player) => Number(player.matchesPlayed || 0) > 0 || Number(player.points || 0) > 0 || Number(player[metric] || 0) > 0);
  if (!list.length) return null;
  const top = [...list].sort((a, b) => Number(b[metric] || 0) - Number(a[metric] || 0) || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)))[0] || null;
  if (['goals', 'assists', 'mvps'].includes(metric) && Number(top?.[metric] || 0) <= 0) return null;
  return top;
}

function championForSeason(seasonId) {
  const list = rankingPlayers(playersForSeason(seasonId)).filter((player) => Number(player.matchesPlayed || 0) > 0 || Number(player.points || 0) > 0);
  return [...list].sort((a, b) => Number(a.classement || 999) - Number(b.classement || 999) || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)))[0] || null;
}

function playerTrophyCountAcrossSeasons(playerId) {
  if (!playerId) return 0;
  const originalSeasonId = state.activeSeasonId;
  let total = 0;
  try {
    seasonIdsList().forEach((seasonId) => {
      if (!seasonDataById(seasonId)) return;
      const seasonPlayers = playersForSeason(seasonId);
      if (!seasonPlayers.some((player) => player.playerId === playerId)) return;
      const champion = championForSeason(seasonId);
      if (champion?.playerId === playerId) total += 1;
      if (topPlayerByMetricForSeason(seasonId, 'goals')?.playerId === playerId) total += 1;
      if (topPlayerByMetricForSeason(seasonId, 'assists')?.playerId === playerId) total += 1;
      if (topPlayerByMetricForSeason(seasonId, 'mvps')?.playerId === playerId) total += 1;
      state.activeSeasonId = seasonId;
      try { const builtCup = covCupBuild(); if (builtCup?.winner?.playerId === playerId && !builtCup.winner.isBye) total += 1; } catch {}
      try { const builtUcl = championsLeagueBuild(); if (builtUcl?.winner?.playerId === playerId && !builtUcl.winner.isBye) total += 1; } catch {}
      try { const builtSuperCup = superCupBuild(); if (builtSuperCup?.winner?.playerId === playerId && !builtSuperCup.winner.isBye) total += 1; } catch {}
      try {
        if (isBallonOrActive()) {
          const ballon = ballonOrPlayers().find((item) => Number(item.ballonOrRank || 0) === 1);
          if (ballon?.playerId === playerId) total += 1;
        }
      } catch {}
    });
  } finally {
    state.activeSeasonId = originalSeasonId;
  }
  return total;
}

function filteredPlayers(basePlayers = players()) {
  return activePlayers(basePlayers);
}

function nextSundayInfo(baseIso = null) {
  const now = baseIso ? new Date(`${baseIso}T12:00:00`) : new Date();
  const day = now.getDay();
  const delta = day === 0 ? 7 : 7 - day;
  const next = new Date(now);
  next.setDate(now.getDate() + delta);
  const dd = String(next.getDate()).padStart(2, '0');
  const mm = String(next.getMonth() + 1).padStart(2, '0');
  const yyyy = next.getFullYear();
  return {
    date: `${dd}/${mm}/${yyyy}`,
    iso: `${yyyy}-${mm}-${dd}`,
    time: '9h00 - 10h30'
  };
}

function upcomingMatchFromSeason() {
  return [...matches()]
    .filter((match) => match && match.statsApplied === false)
    .sort((a, b) => (a.dateIso || '').localeCompare(b.dateIso || ''))[0] || null;
}

function currentUpcomingInfo() {
  const draft = seasonData()?.draftMatch || {};
  const match = upcomingMatchFromSeason();
  const info = {
    dateLabel: draft.dateLabel || match?.dateLabel || nextSundayInfo().date,
    dateIso: draft.dateIso || match?.dateIso || nextSundayInfo().iso,
    time: draft.time || match?.time || '9h00 - 10h30'
  };
  return info;
}


function currentCompoSource() {
  const draft = currentDraft();
  const draftHasTeams = flattenDetailedSlots(draft.yellowSlots || draft.yellowLines || draft.teamYellowPlayerIds || []).length
    || flattenDetailedSlots(draft.blueSlots || draft.blueLines || draft.teamBluePlayerIds || []).length;
  if (draftHasTeams) return draft;
  const upcoming = upcomingMatchFromSeason();
  if (upcoming) {
    const upcomingHasTeams = flattenDetailedSlots(upcoming.yellowSlots || upcoming.yellowLines || upcoming.teamYellowPlayerIds || []).length
      || flattenDetailedSlots(upcoming.blueSlots || upcoming.blueLines || upcoming.teamBluePlayerIds || []).length;
    if (upcomingHasTeams) return upcoming;
  }
  return null;
}

function currentEditableMatch() {
  if (state.editingMatchId) {
    return matches().find((item) => item.matchId === state.editingMatchId) || null;
  }
  const draft = currentDraft();
  const existing = upcomingMatchFromSeason();
  return existing || {
    matchId: `match_${String((seasonData()?.nextMatchNumber || matches().length + 1)).padStart(3, '0')}`,
    dateIso: draft.dateIso,
    dateLabel: draft.dateLabel,
    time: draft.time,
    yellowScore: 0,
    blueScore: 0,
    presences: draft.presences,
    teamYellowPlayerIds: draft.teamYellowPlayerIds,
    teamBluePlayerIds: draft.teamBluePlayerIds,
    yellowLines: draft.yellowLines,
    blueLines: draft.blueLines,
    yellowSlots: draft.yellowSlots || normalizeDetailedSlots(draft.yellowLines, draft.yellowLines, draft.teamYellowPlayerIds || []),
    blueSlots: draft.blueSlots || normalizeDetailedSlots(draft.blueLines, draft.blueLines, draft.teamBluePlayerIds || []),
    yellowGoals: draft.yellowGoals || [],
    blueGoals: draft.blueGoals || [],
    yellowMvpPlayerId: draft.yellowMvpPlayerId || '',
    blueMvpPlayerId: draft.blueMvpPlayerId || '',
    contributions: draft.contributions || [],
    statsApplied: false
  };
}

function computeSummary() {
  const seasonId = state.activeSeasonId;
  const completed = completedMatches(matchesAscending());
  const totals = seasonTotalsFromMatches(matchesAscending(), seasonId);
  const matchdays = seasonMatchdayTotal(seasonId);
  const avgPresence = isLegacy2425Season(seasonId)
    ? Math.round(seasonAveragePresenceFromPlayers(seasonId))
    : (completed.length ? Math.round(completed.reduce((sum, match) => sum + presentIdsForCompletedMatch(match).size, 0) / completed.length) : 0);
  return {
    journee: matchdays || currentMatchdayNumber(),
    totalButs: totals.totalGoals,
    totalPasses: seasonHasAssistStats(seasonId) ? Number(totals.totalAssists || 0) : '—',
    moyennePresent: avgPresence
  };
}

function topPlayers(metric, count = 3) {
  const labelMap = {
    points: 'PTS',
    goals: 'BUTS',
    assists: 'PASSES',
    mvps: 'MVP'
  };
  const source = metric === 'points' ? rankingPlayers() : players().filter((player) => !isPlayerArchived(player) || Number(player[metric] || 0) > 0);
  return source
    .sort((a, b) => Number(b[metric] || 0) - Number(a[metric] || 0) || Number(a.classement || 999) - Number(b.classement || 999) || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)))
    .slice(0, count)
    .map((player, index) => ({ player, rank: index + 1, label: labelMap[metric], value: Number(player[metric] || 0) }));
}

function playerDisplayName(playerId) {
  return playerById(playerId)?.displayName || '-';
}

function normalizeName(value) {
  return value && String(value).trim() ? String(value).trim() : '-';
}

function scorersForGoals(goals = []) {
  return goals.map((goal) => normalizeName(playerDisplayName(goal.scorerPlayerId))).filter((name) => name !== '-');
}

function assistsForGoals(goals = []) {
  return goals.map((goal) => normalizeName(playerDisplayName(goal.assistPlayerId))).filter((name) => name !== '-');
}

function matchPresentAbsents(match) {
  const present = [];
  const absent = [];
  for (const item of match.presences || []) {
    const name = playerDisplayName(item.playerId);
    (item.present ? present : absent).push(name);
  }
  return { present, absent };
}

function arrangeTeamSimple(teamIds = []) {
  const ids = [...teamIds].filter(Boolean);
  return {
    goalkeeper: ids.slice(0, 1),
    defense: ids.slice(1, 5),
    midfield: ids.slice(5, 9),
    attack: ids.slice(9, 11),
    extras: ids.slice(11)
  };
}

function compoPlayerCard(playerId, teamColor, slotPosition = '') {
  const player = playerById(playerId);
  const name = player?.displayName || playerId || '';
  const avatar = player ? avatarForSlot(player, teamColor, slotPosition) : `Avatar_${teamColor === 'yellow' ? 'J1' : 'B1'}.webp`;
  return `
    <div class="compo-player">
      <img class="compo-avatar" src="${avatar}" alt="${escapeHtml(name)}" loading="lazy" />
      <div class="compo-name">${escapeHtml(name)}</div>
    </div>
  `;
}

function compoSlotsRow(ids = [], size = 1, teamColor = 'yellow', rowClass = '', reverse = false) {
  const filled = [...ids];
  while (filled.length < size) filled.push(null);
  if (reverse) filled.reverse();
  return `
    <div class="compo-row ${rowClass} slots-${size}">
      ${filled.map((playerId) => playerId ? compoPlayerCard(playerId, teamColor) : '<div class="compo-player ghost"></div>').join('')}
    </div>
  `;
}


function renderSimpleSlotsList(slots, teamColor = 'yellow') {
  const groups = [
    { label: 'Gardien', ids: [slots.GB].filter(Boolean) },
    { label: 'Défense', ids: [slots.DG, slots.DCG, slots.DC, slots.DCD, slots.DD].filter(Boolean) },
    { label: 'Milieu', ids: [slots.MDCG, slots.MDCD, slots.MG, slots.MCG, slots.MCD, slots.MD, slots.MOC].filter(Boolean) },
    { label: 'Attaque', ids: [slots.AG, slots.ACG, slots.BU, slots.ACD, slots.AD].filter(Boolean) }
  ].filter((group) => group.ids.length);
  return `
    <div class="simple-compo-list">
      ${groups.map((group) => `
        <div class="simple-line">
          <span>${group.label}</span>
          <div class="simple-grid">${group.ids.map((id) => compoPlayerCard(id, teamColor)).join('')}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderDetailedPitchBoard(slotsInput, teamColor = 'yellow') {
  const slots = normalizeDetailedSlots(slotsInput);
  const filledPositions = COMPO_POSITION_OPTIONS.filter((position) => slots[position]);
  const visualTeam = teamColor === 'neutral-edit' ? 'neutral' : teamColor;
  const editable = ['yellow', 'blue', 'neutral-edit'].includes(teamColor);
  return `
    <div class="pitch-board team-${visualTeam}">
      <img class="pitch-board-bg" src="${assetPath('Terrain', 'Terrain.webp')}" alt="Terrain" />
      ${filledPositions.map((position) => {
        const coords = positionFieldPercent(position);
        const playerId = slots[position];
        const player = playerId ? playerById(playerId) : null;
        if (!player) return '';
        return `
          <div class="pitch-slot filled ${position === 'GB' ? 'goalkeeper-slot' : ''}" style="left:${coords.left}%;top:${coords.top}%;width:${coords.width}%;height:${coords.height}% ;">
            <button class="pitch-player-card ${visualTeam} ${position === 'GB' ? 'goalkeeper-card' : ''}" ${editable ? `data-unassign-player="${escapeHtml(playerId)}"` : ''} type="button">
              <img class="pitch-player-avatar" src="${avatarForSlot(player, visualTeam, position)}" alt="${escapeHtml(player.displayName)}" />
              <span class="pitch-player-name">${escapeHtml(player.displayName)}</span>
            </button>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderTeamCompo(teamIds = [], teamColor = 'yellow', mode = 'field', mirror = false) {
  const slots = normalizeDetailedSlots(
    hasDetailedSlots(teamIds) ? teamIds : null,
    teamIds && typeof teamIds === 'object' && !Array.isArray(teamIds) ? teamIds : null,
    Array.isArray(teamIds) ? teamIds : []
  );
  if (mode === 'simple') return renderSimpleSlotsList(slots, teamColor);
  return renderDetailedPitchBoard(slots, teamColor);
}

function statPill(label, value) {
  return `<div class="stat-pill"><div class="label">${escapeHtml(label)}</div><div class="value">${escapeHtml(value ?? 0)}</div></div>`;
}

function statsRow(label, value) {
  if (!String(label || '').trim()) return `<div class="stats-row stats-row-center"><strong>${escapeHtml(value)}</strong></div>`;
  return `<div class="stats-row"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`;
}

function playerRank(metric, playerId, descending = true) {
  const ordered = [...players()].sort((a, b) => {
    const av = Number(a[metric] || 0);
    const bv = Number(b[metric] || 0);
    return descending ? bv - av : av - bv;
  });
  return ordered.findIndex((p) => p.playerId === playerId) + 1;
}

function seasonBadge() {
  return '';
}

function searchBox() { return ''; }

function leaderSection(title, leaders) {
  return `
    <section class="card">
      <div class="card-head"><h2>${escapeHtml(title)}</h2></div>
      <div class="card-body leaders-grid">
        ${leaders.map(({ player, label, value }) => `
          <button class="leader-card player-trigger" data-player-id="${escapeHtml(player.playerId)}" type="button">
            <div class="player-mini">
              <img class="avatar" src="${avatarFor(player)}" alt="${escapeHtml(player.displayName)}" />
              <div>
                <div class="name">${escapeHtml(player.displayName)}</div>
                <div class="stat">${escapeHtml(value)}</div>
              </div>
            </div>
          </button>
        `).join('')}
      </div>
    </section>
  `;
}

function matchCard(match) {
  const yellowMvp = playerById(match.yellowMvpPlayerId)?.displayName || '-';
  const blueMvp = playerById(match.blueMvpPlayerId)?.displayName || '-';
  return `
    <button class="result-row match-trigger" data-match-id="${escapeHtml(match.matchId)}" type="button">
      <div class="result-date">${escapeHtml(match.dateLabel)}</div>
      <div class="result-score-layout">
        <span class="team-label yellow">JAUNE</span>
        <div class="result-score-box">
          <span class="score-value yellow">${match.yellowScore}</span>
          <span class="score-dash">—</span>
          <span class="score-value blue">${match.blueScore}</span>
        </div>
        <span class="team-label blue">BLEU</span>
      </div>
      <div class="result-mvp-layout">
        <span class="mvp-player-name yellow">${escapeHtml(yellowMvp)}</span>
        <span class="mvp-center">MVP</span>
        <span class="mvp-player-name blue">${escapeHtml(blueMvp)}</span>
      </div>
    </button>
  `;
}


function positionsBlockMarkup(player) {
  const editing = canEditPositions() && state.playerPositionsEditId === player.playerId;
  const current = editing ? [...state.playerPositionsDraft] : getPlayerPositions(player);
  if (!editing) {
    const main = current[0] || '';
    const secondary = current.slice(1);
    const layout = current.length <= 1
      ? `<div class="positions-single"><span class="position-main-badge">${main || '—'}</span></div>`
      : `<div class="positions-split"><div class="positions-main-wrap"><span class="position-main-badge">${main}</span></div><div class="positions-secondary-wrap">${secondary.map((pos) => `<span class="position-chip">${pos}</span>`).join('')}</div></div>`;
    return `
      <section class="card positions-card">
        <div class="card-head"><h3>Postes</h3>${canEditPositions() ? '<button class="tab-btn" data-edit-positions="1" type="button">Modifier</button>' : ''}</div>
        <div class="card-body positions-readonly compact">${layout}</div>
      </section>
    `;
  }
  return `
    <section class="card positions-card">
      <div class="card-head"><h3>Postes</h3></div>
      <div class="card-body positions-editor">
        <div class="positions-palette">${POSITION_OPTIONS.map((pos) => `<button class="position-toggle ${current.includes(pos) ? 'active' : ''}" data-toggle-position="${pos}" type="button">${pos}</button>`).join('')}</div>
        <div class="positions-priority-list">
          ${current.length ? current.map((pos, index) => `
            <div class="position-priority-row">
              <span class="position-chip active">${pos}</span>
              <div class="position-priority-actions">
                <button class="mini-btn" data-move-position="up" data-position-index="${index}" type="button" ${index === 0 ? 'disabled' : ''}>↑</button>
                <button class="mini-btn" data-move-position="down" data-position-index="${index}" type="button" ${index === current.length - 1 ? 'disabled' : ''}>↓</button>
                <button class="mini-btn danger" data-remove-position="${pos}" type="button">×</button>
              </div>
            </div>
          `).join('') : '<div class="empty-state compact">Sélectionne au moins un poste.</div>'}
        </div>
        <div class="coach-save-row">
          <button class="secondary-btn" data-cancel-positions="1" type="button">Annuler</button>
          <button class="primary-btn" data-save-positions="1" type="button">${state.playerPositionsSaving ? 'Enregistrement...' : 'Enregistrer'}</button>
        </div>
      </div>
    </section>
  `;
}

function listMarkup(items, empty = '—', itemClass = '') {
  if (!items.length) return `<div class="detail-empty">${empty}</div>`;
  return items.map((item) => `<div class="detail-name ${itemClass}">${escapeHtml(item)}</div>`).join('');
}


function playerDetailMarkup(player) {
  const impact = playerTeamImpact(player.playerId);
  const positions = getPlayerPositions(player);
  const mainPos = positions[0] || '—';
  const badges = badgeChipsForPlayer(player);
  const isAttacking = ['BU', 'AC', 'AG', 'AD'].includes(mainPos);
  const involvement = (Number(player.goals || 0) + Number(player.assists || 0)) / Math.max(1, Number(player.matchesPlayed || 1));
  return `
    <div class="player-showcase">
      <section class="card player-showcase-hero">
        <div class="player-showcase-avatar-wrap player-avatar-stage">
          <div class="player-avatar-season">SAISON ${currentSeasonDisplay()}</div>
          ${playerOverallBadgeMarkup(player)}
          <img class="avatar" src="${avatarFor(player)}" alt="${escapeHtml(player.displayName)}" />
          <div class="player-avatar-name">${escapeHtml(player.displayName.toUpperCase())}</div>
        </div>
        <div class="player-showcase-meta player-showcase-summary">
          ${badges.length ? `<div class="badge-row">${badges.map((badge) => `<span class="mini-badge">${badge}</span>`).join('')}</div>` : ''}
          <div class="stat-strip">
            ${statPill('MJ', player.matchesPlayed)}
            ${statPill('Buts', player.goals)}
            ${statPill('Passes', player.assists)}
            ${statPill('MVP', player.mvps)}
          </div>
        </div>
      </section>

      <section class="detail-team-grid">
        <section class="card">
          <div class="card-head"><h3>Saison</h3></div>
          <div class="card-body stats-table">
            ${statsRow('Classement', ordinal(player.classement))}
            ${statsRow('Rang buteur', metricRankForPlayer(player.playerId, 'goals') ? ordinal(metricRankForPlayer(player.playerId, 'goals')) : '—')}
            ${statsRow('Rang passeur', metricRankForPlayer(player.playerId, 'assists') ? ordinal(metricRankForPlayer(player.playerId, 'assists')) : '—')}
            ${statsRow('Rang MVP', metricRankForPlayer(player.playerId, 'mvps') ? ordinal(metricRankForPlayer(player.playerId, 'mvps')) : '—')}
            ${statsRow('Note', `${playerOverallRating(player.playerId).base}${playerOverallRating(player.playerId).delta >= 0 ? '+' : ''}${playerOverallRating(player.playerId).delta} = ${playerOverallRating(player.playerId).rating}`)}
            ${statsRow('Points', player.points)}
            ${statsRow('V / N / D', `${player.wins} / ${player.draws} / ${player.losses}`)}
            ${statsRow('BP / BC', `${player.goalsFor} / ${player.goalsAgainst}`)}
            ${statsRow('Différence', signed(player.goalDifference))}
            ${statsRow('% victoire', fmtPct(player.victoryRate))}
            ${statsRow('Présences', player.presences)}
            ${statsRow('Absences', player.absences)}
          </div>
        </section>

        ${positionsBlockMarkup(player)}
      </section>

      <section class="card">
        <div class="card-head"><h3>Impact équipe</h3></div>
        <div class="card-body impact-split-grid">
          <section class="impact-side impact-yellow-night">
            <h4 class="yellow">En jaune</h4>
            <div class="stats-table">
              ${statsRow('Matchs joués', impact.yellowMatches)}
              ${statsRow('Victoires', impact.yellowWins)}
              ${statsRow('Nuls', impact.yellowDraws)}
              ${statsRow('Défaites', impact.yellowLosses)}
              ${statsRow('Marqués', impact.yellowGoalsFor)}
              ${statsRow('Encaissés', impact.yellowGoalsAgainst)}
            </div>
          </section>
          <section class="impact-side impact-blue-night">
            <h4 class="blue">En bleu</h4>
            <div class="stats-table">
              ${statsRow('Matchs joués', impact.blueMatches)}
              ${statsRow('Victoires', impact.blueWins)}
              ${statsRow('Nuls', impact.blueDraws)}
              ${statsRow('Défaites', impact.blueLosses)}
              ${statsRow('Marqués', impact.blueGoalsFor)}
              ${statsRow('Encaissés', impact.blueGoalsAgainst)}
            </div>
          </section>
        </div>
      </section>

      <section class="card">
        <div class="card-head"><h3>${isAttacking ? 'Efficience offensive' : 'Efficience'}</h3></div>
        <div class="card-body summary-grid">
          <div class="summary-tile"><div>Buts / match</div><div class="value">${(Number(player.goals || 0) / Math.max(1, Number(player.matchesPlayed || 1))).toFixed(2)}</div></div>
          <div class="summary-tile"><div>Passes / match</div><div class="value">${(Number(player.assists || 0) / Math.max(1, Number(player.matchesPlayed || 1))).toFixed(2)}</div></div>
          <div class="summary-tile"><div>MVP / match</div><div class="value">${(Number(player.mvps || 0) / Math.max(1, Number(player.matchesPlayed || 1))).toFixed(2)}</div></div>
          <div class="summary-tile"><div>Implication / match</div><div class="value">${involvement.toFixed(2)}</div></div>
          <div class="summary-tile"><div>% victoire</div><div class="value">${fmtPct(player.victoryRate)}</div></div>
          <div class="summary-tile"><div>Forme</div><div class="value form-value">${recentFormDotsMarkup(player.playerId, 5)}</div></div>
        </div>
      </section>

      ${playerCareerMarkup(player.playerId)}
    </div>
  `;
}

function matchStatsMarkup(match) {
  const yellowMvp = playerById(match.yellowMvpPlayerId);
  const blueMvp = playerById(match.blueMvpPlayerId);
  const yellowScorers = scorersForGoals(match.yellowGoals || []);
  const yellowAssists = assistsForGoals(match.yellowGoals || []);
  const blueScorers = scorersForGoals(match.blueGoals || []);
  const blueAssists = assistsForGoals(match.blueGoals || []);
  const attendance = matchPresentAbsents(match);

  return `
    <section class="card">
      <div class="card-head"><h3>MVP du match</h3></div>
      <div class="card-body detail-mvp-grid">
        <div class="mvp-player yellow-side yellow-soft">
          ${yellowMvp ? `<img class="avatar" src="${mvpAvatarFor(yellowMvp, 'yellow')}" alt="${escapeHtml(yellowMvp.displayName)}" />` : ''}
          <div class="mvp-name yellow">${escapeHtml(yellowMvp?.displayName || '—')}</div>
        </div>
        <div class="mvp-player blue-side blue-soft">
          ${blueMvp ? `<img class="avatar" src="${mvpAvatarFor(blueMvp, 'blue')}" alt="${escapeHtml(blueMvp.displayName)}" />` : ''}
          <div class="mvp-name blue">${escapeHtml(blueMvp?.displayName || '—')}</div>
        </div>
      </div>
    </section>

    <section class="detail-team-grid">
      <article class="card detail-team-card yellow-soft">
        <div class="card-head"><h3 class="yellow">Jaune</h3></div>
        <div class="card-body detail-team-body">
          <div class="detail-group">
            <div class="detail-group-title yellow">Buteurs</div>
            <div class="detail-list yellow-list">${listMarkup(yellowScorers, 'Aucun')}</div>
          </div>
          <div class="detail-group">
            <div class="detail-group-title orange">Passeurs</div>
            <div class="detail-list orange-list">${listMarkup(yellowAssists, 'Aucun')}</div>
          </div>
        </div>
      </article>
      <article class="card detail-team-card blue-soft">
        <div class="card-head"><h3 class="blue">Bleu</h3></div>
        <div class="card-body detail-team-body">
          <div class="detail-group">
            <div class="detail-group-title blue">Buteurs</div>
            <div class="detail-list blue-list">${listMarkup(blueScorers, 'Aucun')}</div>
          </div>
          <div class="detail-group">
            <div class="detail-group-title blue-dark">Passeurs</div>
            <div class="detail-list blue-dark-list">${listMarkup(blueAssists, 'Aucun')}</div>
          </div>
        </div>
      </article>
    </section>

    <section class="card">
      <div class="card-head"><h3>Présences</h3></div>
      <div class="card-body attendance-grid">
        <div class="attendance-box present-box">
          <div class="attendance-title">Présents (${attendance.present.length})</div>
          <div class="attendance-list">${listMarkup(attendance.present, 'Aucun')}</div>
        </div>
        <div class="attendance-box absent-box">
          <div class="attendance-title">Absents (${attendance.absent.length})</div>
          <div class="attendance-list">${listMarkup(attendance.absent, 'Aucun')}</div>
        </div>
      </div>
    </section>
  `;
}

function matchCompoMarkup(match) {
  const modeLabel = state.compoMode === 'field' ? 'Vue sobre' : 'Vue terrain';
  return `
    <section class="card detail-compo-card">
      <div class="card-head compo-head">
        <div>
          <h3>Compo du match</h3>
          <div class="compo-date-sub">${escapeHtml(match.dateLabel)}</div>
        </div>
        <div class="compo-head-actions">
          <button class="tab-btn active compo-toggle-btn" data-compo-toggle-dialog="1">${escapeHtml(modeLabel)}</button>
        </div>
      </div>
      <div class="card-body compo-shell ${state.compoMode === 'field' ? 'mode-field' : 'mode-simple'}">
        <section class="team-box compo-team-card">
          ${renderTeamCompo(match.yellowSlots || match.yellowLines || match.teamYellowPlayerIds || [], 'yellow', state.compoMode, false)}
        </section>
        <section class="team-box compo-team-card">
          ${renderTeamCompo(match.blueSlots || match.blueLines || match.teamBluePlayerIds || [], 'blue', state.compoMode, false)}
        </section>
      </div>
    </section>
  `;
}

function matchDetailMarkup(match) {
  return `
    <div class="match-detail">
      <section class="card detail-hero">
        <div class="detail-date">${escapeHtml(match.dateLabel)}</div>
        <div class="detail-score-row">
          <span class="team-label score-team-yellow">JAUNE</span>
          <div class="detail-score-box">
            <span class="detail-score score-team-yellow">${match.yellowScore}</span>
            <span class="detail-score-sep">—</span>
            <span class="detail-score score-team-blue">${match.blueScore}</span>
          </div>
          <span class="team-label score-team-blue">BLEU</span>
        </div>
      </section>

      ${matchBalanceMarkup(match)}

      <section class="detail-actions-row match-detail-tabs-3">
        <button class="tab-btn ${state.matchDetailMode === 'stats' ? 'active' : ''}" data-match-view="stats">Stats</button>
        <button class="tab-btn ${state.matchDetailMode === 'compo' ? 'active' : ''}" data-match-view="compo">Compo</button>
        ${canShareGeneral() ? `<button class="tab-btn" data-share-match-bundle="${escapeHtml(match.matchId)}" type="button">Partager</button>` : ''}
      </section>

      ${state.matchDetailMode === 'stats' ? matchStatsMarkup(match) : matchCompoMarkup(match)}
    </div>
  `;
}

function attachPlayerDialogInteractions() {
  els.playerDialogBody.querySelectorAll('[data-edit-positions]').forEach((btn) => btn.addEventListener('click', () => {
    const player = playerById(state.activePlayerId);
    if (!player) return;
    state.playerPositionsEditId = player.playerId;
    state.playerPositionsDraft = [...getPlayerPositions(player)];
    els.playerDialogBody.innerHTML = playerDetailMarkup(player);
    attachPlayerDialogInteractions();
  }));
  els.playerDialogBody.querySelectorAll('[data-toggle-position]').forEach((btn) => btn.addEventListener('click', () => {
    const pos = btn.dataset.togglePosition;
    const current = [...state.playerPositionsDraft];
    if (current.includes(pos)) state.playerPositionsDraft = current.filter((v) => v !== pos);
    else state.playerPositionsDraft = [...current, pos];
    const player = playerById(state.activePlayerId);
    if (!player) return;
    els.playerDialogBody.innerHTML = playerDetailMarkup(player);
    attachPlayerDialogInteractions();
  }));
  els.playerDialogBody.querySelectorAll('[data-remove-position]').forEach((btn) => btn.addEventListener('click', () => {
    state.playerPositionsDraft = state.playerPositionsDraft.filter((v) => v !== btn.dataset.removePosition);
    const player = playerById(state.activePlayerId);
    if (!player) return;
    els.playerDialogBody.innerHTML = playerDetailMarkup(player);
    attachPlayerDialogInteractions();
  }));
  els.playerDialogBody.querySelectorAll('[data-move-position]').forEach((btn) => btn.addEventListener('click', () => {
    const index = Number(btn.dataset.positionIndex || 0);
    const dir = btn.dataset.movePosition;
    const arr = [...state.playerPositionsDraft];
    const target = dir === 'up' ? index - 1 : index + 1;
    if (target < 0 || target >= arr.length) return;
    [arr[index], arr[target]] = [arr[target], arr[index]];
    state.playerPositionsDraft = arr;
    const player = playerById(state.activePlayerId);
    if (!player) return;
    els.playerDialogBody.innerHTML = playerDetailMarkup(player);
    attachPlayerDialogInteractions();
  }));
  els.playerDialogBody.querySelectorAll('[data-cancel-positions]').forEach((btn) => btn.addEventListener('click', () => {
    state.playerPositionsEditId = null;
    state.playerPositionsDraft = [];
    const player = playerById(state.activePlayerId);
    if (!player) return;
    els.playerDialogBody.innerHTML = playerDetailMarkup(player);
    attachPlayerDialogInteractions();
  }));
  document.querySelectorAll('[data-share-player]').forEach((btn) => btn.addEventListener('click', () => sharePlayer(state.activePlayerId)));
  document.querySelectorAll('[data-download-player]').forEach((btn) => btn.addEventListener('click', () => downloadPlayer(state.activePlayerId)));
  els.playerDialogBody.querySelectorAll('[data-save-positions]').forEach((btn) => btn.addEventListener('click', async () => {
    const positions = [...new Set(state.playerPositionsDraft.map((v) => String(v || '').trim()).filter(Boolean))];
    await savePlayerPositions(state.activePlayerId, positions);
    state.playerPositionsEditId = null;
    state.playerPositionsDraft = [];
    const player = playerById(state.activePlayerId);
    if (!player) return;
    els.playerDialogBody.innerHTML = playerDetailMarkup(player);
    attachPlayerDialogInteractions();
  }));
}

function openPlayer(playerId) {
  const player = playerById(playerId);
  if (!player) return;
  state.activePlayerId = playerId;
  state.playerPositionsEditId = null;
  state.playerPositionsDraft = [];
  els.playerDialogTitle.innerHTML = canPlayerDownloadClosedSeason() ? downloadButtonMarkup('data-download-player="1"') : '';
  els.playerDialogBody.innerHTML = playerDetailMarkup(player);
  attachPlayerDialogInteractions();
  els.playerDialog.showModal();
}

function openMatch(matchId, mode = 'stats') {
  const match = matches().find((item) => item.matchId === matchId);
  if (!match) return;
  state.activeMatchId = matchId;
  state.matchDetailMode = mode;
  els.matchDialogTitle.textContent = `Détail du match · ${match.dateLabel}`;
  els.matchDialogBody.innerHTML = matchDetailMarkup(match);
  attachMatchDialogInteractions();
  els.matchDialog.showModal();
}


function openFeature(kind) {
  const title = kind === 'eleven' ? 'Onze type' : 'Résumé saison';
  els.featureDialogTitle.textContent = title;
  els.featureDialogBody.innerHTML = featureDialogMarkup(kind);
  attachPlayerTriggers(els.featureDialogBody);
  els.featureDialogBody.querySelectorAll('[data-share-compo-source]').forEach((btn) => {
    btn.addEventListener('click', () => shareCompoFromSource(btn.dataset.shareCompoSource));
  });
  els.featureDialogBody.querySelectorAll('[data-share-season-summary]').forEach((btn) => {
    btn.addEventListener('click', () => shareSeasonSummary());
  });
  attachClassOnzeTriggers(els.featureDialogBody);
  els.featureDialog.showModal();
}

function showInstallDialog() {
  if (state.deferredInstallPrompt) {
    state.deferredInstallPrompt.prompt();
    state.deferredInstallPrompt.userChoice.catch(() => {}).finally(() => { state.deferredInstallPrompt = null; });
    return;
  }
  els.installDialogBody.innerHTML = `
    <div class="install-steps compact-install">
      <p class="muted">iPhone : Safari → Partager → Sur l’écran d’accueil.</p>
      <p class="muted">Android : menu du navigateur → Installer l’app, si le prompt ne s’ouvre pas automatiquement.</p>
    </div>
  `;
  els.installDialog.showModal();
}

function renderBoot() {
  const accessLabel = state.bootAccessRole === 'president' ? 'président' : 'entraîneur';
  return `
    <section class="boot-screen">
      <img class="boot-logo" src="${assetPath('logo', 'logo-cov.webp')}" alt="Logo COV" />
      <div class="boot-options">
        <button class="boot-role-btn" data-boot-role="player" type="button">
          <img src="${assetPath('Boot_Player', 'MaillotDomicile.webp')}" alt="Joueur" />
          <span>Joueur</span>
          <small>Libre</small>
        </button>
        <button class="boot-role-btn coach" data-open-secure="coach" type="button">
          <img src="${assetPath('Boot_Coach', 'MaillotExterier.webp')}" alt="Entraîneur" />
          <span>Entraîneur</span>
          <small>Code</small>
        </button>
        <button class="boot-role-btn president" data-open-secure="president" type="button">
          <img src="${assetPath('Boot_President', 'MaillotThird.webp')}" alt="Président" />
          <span>Président</span>
          <small>Code</small>
        </button>
      </div>
      ${state.bootCoachOpen ? `
        <section class="card boot-coach-card">
          <div class="card-head"><h3>Code ${escapeHtml(accessLabel)}</h3></div>
          <div class="card-body boot-coach-form">
            <input id="coachCodeInput" class="coach-code-input" type="password" inputmode="numeric" placeholder="Entrer le code" value="${escapeHtml(state.coachCodeInput)}" />
            ${state.coachCodeError ? `<div class="boot-error">${escapeHtml(state.coachCodeError)}</div>` : ''}
            <div class="boot-actions">
              <button class="secondary-btn" data-close-coach="1" type="button">Fermer</button>
              <button class="primary-btn" data-submit-coach="1" type="button">Entrer sur le terrain</button>
            </div>
          </div>
        </section>
      ` : ''}
    </section>
  `;
}

function isBallonOrActive() {
  return seasonData()?.ballonOrActive === true;
}

function covCupBallonScoreMap() {
  const cup = covCupBuild();
  const rawById = new Map();
  const addRaw = (player, value) => {
    if (!player || player.isBye) return;
    const amount = Number(value || 0);
    if (!Number.isFinite(amount) || amount <= 0) return;
    rawById.set(player.playerId, Number((rawById.get(player.playerId) || 0) + amount));
  };

  (cup.groups || []).forEach((group) => {
    (group.standings || []).forEach((row, index) => {
      if (!row?.player || row.player.isBye) return;
      addRaw(row.player, Number(row.total || 0));
      addRaw(row.player, Number(row.pts || 0) * 22);
      addRaw(row.player, Math.max(0, Number(row.diff || 0)) * 0.35);
      addRaw(row.player, Number(row.best || 0) * 0.25);
      if (index < 2) addRaw(row.player, 30);
      if (index === 0) addRaw(row.player, 14);
    });
  });

  const roundMultipliers = { r32: 1.00, r16: 1.10, qf: 1.22, sf: 1.38, final: 1.60 };
  const winBonuses = { r32: 45, r16: 60, qf: 78, sf: 98, final: 125 };
  (cup.rounds || []).forEach((round) => {
    const multiplier = roundMultipliers[round.key] || 1;
    (round.duels || []).forEach((duel) => {
      if (duel?.a && !duel.a.isBye) addRaw(duel.a, Number(duel.scoreA || 0) * multiplier);
      if (duel?.b && !duel.b.isBye) addRaw(duel.b, Number(duel.scoreB || 0) * multiplier);
      if (duel?.winner && !duel.winner.isBye) addRaw(duel.winner, winBonuses[round.key] || 0);
    });
  });
  if (cup.winner && !cup.winner.isBye) addRaw(cup.winner, 60);

  const maxRaw = Math.max(0, ...rawById.values());
  if (!maxRaw) return new Map();
  const scoreById = new Map();
  for (const [playerId, raw] of rawById.entries()) {
    scoreById.set(playerId, Math.round(clampNumber((raw / maxRaw) * 100, 0, 100)));
  }
  return scoreById;
}

function ballonOrPlayers() {
  const base = aggregatePlayersFromMatches(matches());
  const pool = rankingPlayers(base.length ? base : players()).filter((player) => Number(player.matchesPlayed || 0) > 0 || Number(player.points || 0) > 0);
  const source = pool.length ? pool : rankingPlayers();
  if (!source.length) return [];
  let cupScoreById = new Map();
  let championsLeagueScoreById = new Map();
  try { cupScoreById = covCupBallonScoreMap(); } catch (error) { console.warn('Vincennes Coupe score unavailable', error); }
  try { championsLeagueScoreById = championsLeagueBallonScoreMap(); } catch (error) { console.warn('Champions League score unavailable', error); }
  const ranked = source.map((player) => {
    const seasonScore = playerSeasonPerformanceScore(player, source, state.activeSeasonId, 'journee', 'ballon');
    const matchScore = playerSeasonPerformanceScore(player, source, state.activeSeasonId, 'match', 'ballon');
    const harmonized = playerHarmonizedMatchScore(player, source, state.activeSeasonId, 'ballon');
    const cupScore = Number(cupScoreById.get(player.playerId) || 0);
    const championsLeagueScore = Number(championsLeagueScoreById.get(player.playerId) || 0);
    let superCupWinnerBonus = 0;
    try {
      const superCup = superCupBuild();
      superCupWinnerBonus = superCup?.winner?.playerId === player.playerId ? 5 : 0;
    } catch {}
    const raw = seasonScore * 0.3 + harmonized * 0.1 + cupScore * 0.3 + championsLeagueScore * 0.3;
    const score = Math.round(clampNumber(raw + superCupWinnerBonus, 0, 100));
    const note = playerOverallRating(player.playerId).rating;
    const mj = Math.max(1, Number(player.matchesPlayed || 0));
    const contribRate = (Number(player.goals || 0) + Number(player.assists || 0)) / mj;
    return {
      ...player,
      ballonOrScore: score,
      ballonOrRaw: raw,
      ballonOrNote: note,
      ballonOrStatsScore: Math.round(clampNumber(seasonScore * 0.3 + harmonized * 0.1, 0, 100)),
      ballonOrSeasonScore: seasonScore,
      ballonOrMatchScore: matchScore,
      ballonOrHarmonizedScore: harmonized,
      ballonOrCupScore: cupScore,
      ballonOrChampionsLeagueScore: championsLeagueScore,
      ballonOrSuperCupBonus: superCupWinnerBonus,
      implicationPerMatch: contribRate,
    };
  });
  ranked.sort((a, b) => Number(b.ballonOrScore || 0) - Number(a.ballonOrScore || 0)
    || (Number(b.ballonOrCupScore || 0) + Number(b.ballonOrChampionsLeagueScore || 0) + Number(b.ballonOrSuperCupBonus || 0)) - (Number(a.ballonOrCupScore || 0) + Number(a.ballonOrChampionsLeagueScore || 0) + Number(a.ballonOrSuperCupBonus || 0))
    || Number(a.classement || 999) - Number(b.classement || 999)
    || Number(b.ballonOrRaw || 0) - Number(a.ballonOrRaw || 0)
    || Number(b.points || 0) - Number(a.points || 0)
    || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName))
  );
  ranked.forEach((player, index) => { player.ballonOrRank = index + 1; });
  return ranked.reverse();
}

function resetBallonOrPlayback() {
  if (state.ballonOrTimer) clearTimeout(state.ballonOrTimer);
  state.ballonOrTimer = null;
  state.ballonOrIndex = 0;
  state.ballonOrPaused = false;
}

async function setBallonOrActive(active) {
  const season = seasonData();
  if (!season) return;
  const nextRoot = structuredClone(state.root);
  nextRoot.seasons[state.activeSeasonId] = {
    ...nextRoot.seasons[state.activeSeasonId],
    ballonOrActive: active === true,
  };
  await persistWholeRoot(nextRoot);
  resetBallonOrPlayback();
}

function renderBallonOrHomeCard() {
  return `
    <section class="card hero-card next-match-card ballon-home-card">
      <div class="hero-grid hero-center next-match-home-grid">
        <div>
          <div class="eyebrow">Voir classement Ballon d'Or</div>
          <div class="next-match-date">Ballon d'Or</div>
          <div class="next-match-time">Saison ${escapeHtml(currentSeasonDisplay())}</div>
        </div>
        <div class="home-actions-scroll">
          <button class="primary-btn" data-view-switch="ballonor" type="button">Voir classement</button>
        </div>
      </div>
    </section>
  `;
}

function renderBallonOr() {
  const list = ballonOrPlayers();
  if (!list.length) {
    return `<section class="card center-card error-card"><h2>Ballon d'Or</h2><p>Aucun joueur disponible.</p></section>`;
  }
  if (state.ballonOrIndex < 0 || state.ballonOrIndex >= list.length) state.ballonOrIndex = 0;
  const player = list[state.ballonOrIndex];
  const isWinner = Number(player.ballonOrRank || 0) === 1;
  const total = list.length;
  const progress = total <= 1 ? 100 : Math.round(((state.ballonOrIndex + 1) / total) * 100);
  const rankLabel = Number(player.ballonOrRank || 0) === 1 ? '1ER' : `${player.ballonOrRank}ÈME`;
  return `
    <section class="ballon-page ${isWinner ? 'winner' : ''}">
      <div class="ballon-topbar">
        <button class="secondary-btn" data-view-switch="home" type="button">← Retour</button>
        <button class="secondary-btn" data-ballon-pause="1" type="button">${state.ballonOrPaused ? '▶ Reprendre' : '⏸ Pause'}</button>
      </div>
      <div class="ballon-title"><div class="ballon-trophy">🏆</div><h1>BALLON D'OR</h1><p>CLASSEMENT SAISON ${escapeHtml(currentSeasonDisplay())}</p></div>
      <div class="ballon-rank ${isWinner ? 'rank-winner' : ''}">${rankLabel}</div>
      ${isWinner ? '<div class="ballon-winner-label">BALLON D’OR DE LA SAISON</div>' : ''}
      <div class="ballon-main-grid">
        <div class="ballon-avatar-card"><img src="${avatarFor(player)}" alt="${escapeHtml(player.displayName)}" /></div>
        <div class="ballon-player-info">
          <h2>${escapeHtml(String(player.displayName || '').toUpperCase())}</h2>
          <div class="ballon-club-line">COV · ${escapeHtml((getPlayerPositions(player)[0] || 'JOUEUR').toUpperCase())}</div>
          <div class="ballon-score-label">Score Ballon d'Or</div>
          <div class="ballon-score"><strong>${Number(player.ballonOrScore || 0)}</strong><span>/ 100</span></div>
        </div>
      </div>
      <div class="ballon-stats-title">STATS SAISON ${escapeHtml(currentSeasonDisplay())}</div>
      <div class="ballon-stats-grid">
        <div><span>Points</span><strong>${Number(player.points || 0)}</strong></div>
        <div><span>MJ</span><strong>${Number(player.matchesPlayed || 0)}</strong></div>
        <div><span>Buts</span><strong>${Number(player.goals || 0)}</strong></div>
        <div><span>Passes</span><strong>${Number(player.assists || 0)}</strong></div>
        <div><span>Victoires</span><strong>${Number(player.wins || 0)}</strong></div>
        <div><span>MVP</span><strong>${Number(player.mvps || 0)}</strong></div>
        <div><span>%V</span><strong>${fmtPct(player.victoryRate)}</strong></div>
      </div>
      <div class="ballon-actions">
        <button class="secondary-btn" data-ballon-pause="1" type="button">${state.ballonOrPaused ? 'Reprendre' : 'Pause / Reprendre'}</button>
        <button class="primary-btn" data-ballon-top5="1" type="button">Passer au top 5</button>
        <button class="secondary-btn" data-view-switch="home" type="button">Retour accueil</button>
      </div>
      ${isWinner ? `<div class="ballon-final-message">FÉLICITATIONS ${escapeHtml(String(player.displayName || '').toUpperCase())} !</div>` : ''}
      <div class="ballon-progress-label">${state.ballonOrIndex + 1} / ${total} JOUEURS</div>
      <div class="ballon-progress"><span style="width:${progress}%"></span></div>
    </section>`;
}

function scheduleBallonOrAutoAdvance() {
  if (state.activeView !== 'ballonor' || state.ballonOrPaused) return;
  if (state.ballonOrTimer) clearTimeout(state.ballonOrTimer);
  const list = ballonOrPlayers();
  if (!list.length) return;
  const current = list[state.ballonOrIndex] || list[0];
  const rank = Number(current.ballonOrRank || 999);
  const delay = ballonOrDelayForRank(rank);
  state.ballonOrTimer = setTimeout(() => {
    if (state.activeView !== 'ballonor' || state.ballonOrPaused) return;
    if (state.ballonOrIndex < list.length - 1) state.ballonOrIndex += 1;
    renderCurrentView();
  }, delay);
}


function ballonOrRangeRows(range) {
  const ordered = [...ballonOrPlayers()].sort((a, b) => Number(a.ballonOrRank || 999) - Number(b.ballonOrRank || 999));
  if (range === 'all') return ordered;
  if (range === 'podium') return ordered.filter((player) => Number(player.ballonOrRank || 0) <= 3);
  if (range === 'ten4') return ordered.filter((player) => Number(player.ballonOrRank || 0) >= 4 && Number(player.ballonOrRank || 0) <= 10);
  const tail = ordered.filter((player) => Number(player.ballonOrRank || 0) >= 11);
  return tail.sort((a, b) => Number(b.ballonOrRank || 0) - Number(a.ballonOrRank || 0));
}

function ballonOrRangeTitle(range) {
  if (range === 'all') return 'Ballon d’Or';
  if (range === 'podium') return 'Podium Ballon d’Or';
  if (range === 'ten4') return 'Ballon d’Or · 10e à 4e';
  return 'Ballon d’Or · dernière place à 11e';
}

async function createBallonOrRankingShareBlob(range) {
  const rows = ballonOrRangeRows(range);
  if (!rows.length) return null;
  const rowH = 112;
  const width = 1200;
  const height = 280 + rows.length * rowH + 80;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const rounded = (x, y, w, h, r = 26) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  ctx.fillStyle = '#07142c';
  ctx.fillRect(0, 0, width, height);
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, '#173c76');
  grad.addColorStop(1, '#030814');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);
  try { const logo = await loadImage(assetPath('logo', 'logo-cov.webp')); ctx.drawImage(logo, 54, 42, 130, 130); } catch {}
  ctx.fillStyle = '#ffd55c';
  ctx.font = '800 34px Inter, Arial';
  ctx.textAlign = 'left';
  ctx.fillText(currentSeasonDisplay(), 220, 84);
  ctx.fillStyle = '#ffffff';
  ctx.font = '950 58px Inter, Arial';
  ctx.fillText('C.O.V', 220, 150);
  rows.forEach((player, index) => {
    const y = 278 + index * rowH;
    rounded(54, y, width - 108, rowH - 16, 24);
    ctx.fillStyle = index % 2 === 0 ? 'rgba(255,255,255,.065)' : 'rgba(255,255,255,.035)';
    ctx.fill();
    ctx.fillStyle = Number(player.ballonOrRank || 0) <= 3 ? '#ffd55c' : '#ffffff';
    ctx.font = '950 40px Inter, Arial';
    ctx.textAlign = 'center';
    ctx.fillText(`#${player.ballonOrRank}`, 122, y + 61);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 34px Inter, Arial';
    ctx.fillText(String(player.displayName || '').toUpperCase(), 200, y + 48);
    ctx.fillStyle = 'rgba(255,255,255,.7)';
    ctx.font = '700 22px Inter, Arial';
    ctx.fillText(`${player.points} pts · ${player.matchesPlayed} MJ · ${player.goals} buts · ${player.assists} passes · ${player.mvps} MVP`, 200, y + 82);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ffd55c';
    ctx.font = '950 46px Inter, Arial';
    ctx.fillText(`${Number(player.ballonOrScore || 0)}/100`, width - 88, y + 58);
    ctx.fillStyle = 'rgba(255,255,255,.72)';
    ctx.font = '800 22px Inter, Arial';
    ctx.fillText(`J ${Number(player.matchesPlayed || 0)} · B+A ${Number(player.goals || 0) + Number(player.assists || 0)}`, width - 88, y + 86);
  });
  return blobFromCanvas(canvas);
}

async function shareBallonOrRanking(range) {
  if (!isPresident()) return;
  const blob = await createBallonOrRankingShareBlob(range);
  if (!blob) return;
  const label = range === 'all' ? 'global' : range === 'podium' ? 'podium' : range === 'ten4' ? '10-4' : 'derniere-11';
  await shareBlob(blob, `cov-ballon-or-${label}-${currentSeasonDisplay().replace('/', '-')}.png`, 'C.O.V', currentSeasonDisplay());
}

async function imageDataUrlForShare(src, size = 420) {
  try {
    const img = await loadImage(src);
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';
    ctx.fillStyle = '#0b1730';
    ctx.fillRect(0, 0, size, size);
    drawImageContain(ctx, img, 0, 0, size, size);
    return canvas.toDataURL('image/png');
  } catch {
    return '';
  }
}

async function paintBallonOrCardBackground(ctx, canvas) {
  try {
    const bg = await loadImage(assetPath('BallonOrCardTemplate', 'BallonOrCardTemplate.webp'));
    ctx.drawImage(bg, 0, 0, canvas.width, canvas.height);
  } catch {
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, '#0a2f6f');
    grad.addColorStop(1, '#031126');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
}

function renderBallonOrCardCanvas(ctx, player) {
  const canvas = ctx.canvas;
  const rank = Number(player.ballonOrRank || 0);
  const rankLabel = rank === 1 ? '1ER' : `${rank}ÈME`;
  const score = Math.round(Number(player.ballonOrScore || 0));
  const name = String(player.displayName || '').toUpperCase();

  const fitCenterText = (value, x, y, maxWidth, size, weight = 950, color = '#fff') => {
    let fontSize = size;
    do {
      ctx.font = `${weight} ${fontSize}px Inter, Arial, sans-serif`;
      if (ctx.measureText(String(value)).width <= maxWidth || fontSize <= 18) break;
      fontSize -= 2;
    } while (fontSize > 18);
    ctx.fillStyle = color;
    ctx.fillText(String(value), x, y);
  };

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f7d86a';
  ctx.font = '900 32px Inter, Arial, sans-serif';
  ctx.fillText(currentSeasonDisplay(), canvas.width / 2, 190);

  ctx.save();
  ctx.shadowColor = 'rgba(255,213,92,.28)';
  ctx.shadowBlur = 18;
  fitCenterText(rankLabel, canvas.width / 2, 372, 720, rank === 1 ? 164 : 154, 950, '#f7d86a');
  ctx.restore();

  if (player._vodAvatar) {
    ctx.save();
    ctx.shadowColor = 'rgba(255,213,92,.18)';
    ctx.shadowBlur = 14;
    drawImageContain(ctx, player._vodAvatar, 206, 405, 530, 650);
    ctx.restore();
  }

  fitCenterText(name, canvas.width / 2, 1118, 700, 82, 950, '#ffffff');

  ctx.fillStyle = '#f7d86a';
  ctx.font = '950 112px Inter, Arial, sans-serif';
  ctx.fillText(String(score), 425, 1246);
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 40px Inter, Arial, sans-serif';
  ctx.fillText('/100', 560, 1237);

  const statBoxes = [
    { x: 48, value: Number(player.goals || 0) },
    { x: 224, value: Number(player.assists || 0) },
    { x: 400, value: Number(player.mvps || 0) },
    { x: 576, value: fmtPct(player.victoryRate) },
    { x: 752, value: ordinal(player.classement) },
  ];

  statBoxes.forEach((box) => {
    ctx.fillStyle = '#ffffff';
    const valueStr = String(box.value);
    let valueSize = 66;
    if (valueStr.length >= 7) valueSize = 30;
    else if (valueStr.length >= 6) valueSize = 34;
    else if (valueStr.length >= 5) valueSize = 40;
    else if (valueStr.length >= 4) valueSize = 50;
    else if (valueStr.length >= 3) valueSize = 58;
    ctx.font = `950 ${valueSize}px Inter, Arial, sans-serif`;
    ctx.fillText(valueStr, box.x + 78, 1518);
  });
}

async function createBallonOrCardBlob(player) {
  const canvas = document.createElement('canvas');
  canvas.width = 941;
  canvas.height = 1672;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  await paintBallonOrCardBackground(ctx, canvas);
  renderBallonOrCardCanvas(ctx, player);
  return blobFromCanvas(canvas);
}

async function createBallonOrCardItems() {
  const season = currentSeasonDisplay().replace('/', '-');
  const rows = ballonOrRangeRows('all');
  for (const player of rows) {
    try { player._vodAvatar = await loadImage(avatarFor(player)); } catch { player._vodAvatar = null; }
  }
  const items = [];
  for (const player of rows) {
    const blob = await createBallonOrCardBlob(player);
    if (!blob) continue;
    items.push({ blob, filename: `cov-ballon-or-card-${String(player.ballonOrRank || '').padStart(2, '0')}-${normalizeString(player.displayName)}-${season}.png` });
  }
  return items;
}

async function shareBallonOrCards() {
  if (!isPresident()) return;
  const items = await createBallonOrCardItems();
  if (!items.length) return;
  await shareNamedBlobs(items, 'C.O.V', `Ballon d'Or Card ${currentSeasonDisplay()}`);
}

async function createAllPlayerCardItems() {
  const season = currentSeasonDisplay().replace('/', '-');
  const pool = rankingPlayers(activePlayers());
  const items = [];
  for (const player of pool) {
    const blob = await createPlayerPremiumFullShareBlob(player);
    if (!blob) continue;
    items.push({ blob, filename: `cov-fiche-card-${String(player.classement || '').padStart(2, '0')}-${normalizeString(player.displayName)}-${season}.png` });
  }
  return items;
}

async function shareAllPlayerCards() {
  if (!isPresident()) return;
  const items = await createAllPlayerCardItems();
  if (!items.length) return;
  await shareNamedBlobs(items, 'C.O.V', `Fiche Card ${currentSeasonDisplay()}`);
}

function ballonOrDelayForRank(rank) {
  const value = Number(rank || 999);
  return value === 1 ? 8000 : value <= 5 ? 4500 : 2200;
}

function showVodGenerationOverlay(message = 'Génération vidéo Ballon d’Or...') {
  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:fixed;inset:0;z-index:100000;background:rgba(2,6,18,.86);display:grid;place-items:center;padding:24px;color:#fff;text-align:center;';
  overlay.innerHTML = `<div style="max-width:420px;background:#07142c;border:1px solid rgba(255,213,92,.28);border-radius:22px;padding:24px;box-shadow:0 24px 80px rgba(0,0,0,.45);"><div style="font:950 22px Inter,Arial;color:#ffd55c;margin-bottom:10px;">${escapeHtml(message)}</div><div style="font:700 14px Inter,Arial;color:rgba(255,255,255,.72);line-height:1.5;">Le fichier vidéo se crée en temps réel pour garder les durées exactes du défilement.</div><div data-vod-progress style="margin-top:14px;font:900 16px Inter,Arial;color:#fff;">Préparation…</div></div>`;
  document.body.appendChild(overlay);
  return {
    set(text) { const node = overlay.querySelector('[data-vod-progress]'); if (node) node.textContent = text; },
    close() { overlay.remove(); }
  };
}

function drawBallonOrVodFrame(ctx, player, progress = 0) {
  const canvas = ctx.canvas;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (player._vodTemplate) ctx.drawImage(player._vodTemplate, 0, 0, canvas.width, canvas.height);
  else {
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, '#0a2f6f');
    grad.addColorStop(1, '#031126');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  renderBallonOrCardCanvas(ctx, player);
}

async function createBallonOrVodVideoBlob() {
  const rows = ballonOrRangeRows('all').sort((a, b) => Number(b.ballonOrRank || 0) - Number(a.ballonOrRank || 0));
  if (!rows.length) return null;
  if (typeof MediaRecorder === 'undefined') {
    await showAppAlert('Création vidéo indisponible sur ce navigateur. Utilise Chrome/Edge/Android récent.', 'Vidéo indisponible');
    return null;
  }
  const status = showVodGenerationOverlay();
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 941;
    canvas.height = 1672;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas indisponible');
    const stream = canvas.captureStream(24);
    const preferredType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9') ? 'video/webm;codecs=vp9' : MediaRecorder.isTypeSupported('video/webm;codecs=vp8') ? 'video/webm;codecs=vp8' : 'video/webm';
    const recorder = new MediaRecorder(stream, { mimeType: preferredType, videoBitsPerSecond: 3500000 });
    const chunks = [];
    recorder.ondataavailable = (event) => { if (event.data && event.data.size) chunks.push(event.data); };
    const stopped = new Promise((resolve) => { recorder.onstop = resolve; });
    recorder.start(500);
    const totalDuration = rows.reduce((sum, player) => sum + ballonOrDelayForRank(player.ballonOrRank), 0);
    let elapsed = 0;
    for (let i = 0; i < rows.length; i += 1) {
      const player = rows[i];
      status.set(`${i + 1}/${rows.length} · ${player.displayName}`);
      try { player._vodAvatar = await loadImage(avatarFor(player)); } catch { player._vodAvatar = null; }
      try { player._vodTemplate = await loadImage(assetPath('BallonOrCardTemplate', 'BallonOrCardTemplate.webp')); } catch { player._vodTemplate = null; }
      const delay = ballonOrDelayForRank(player.ballonOrRank);
      const start = performance.now();
      await new Promise((resolve) => {
        const tick = () => {
          const now = performance.now();
          const local = Math.min(delay, now - start);
          drawBallonOrVodFrame(ctx, player, (elapsed + local) / Math.max(1, totalDuration));
          if (local >= delay) resolve();
          else requestAnimationFrame(tick);
        };
        tick();
      });
      elapsed += delay;
    }
    drawBallonOrVodFrame(ctx, rows[rows.length - 1], 1);
    recorder.stop();
    await stopped;
    stream.getTracks().forEach((track) => track.stop());
    return new Blob(chunks, { type: preferredType.split(';')[0] || 'video/webm' });
  } finally {
    status.close();
  }
}

async function shareBallonOrVod() {
  if (!isPresident()) return;
  const blob = await createBallonOrVodVideoBlob();
  if (!blob) return;
  const filename = `cov-ballon-or-vod-${currentSeasonDisplay().replace('/', '-')}.webm`;
  await previewShareItems([{ blob, filename }], 'C.O.V', currentSeasonDisplay());
}


function attachBallonOrInteractions() {
  els.viewMount.querySelectorAll('[data-ballon-pause]').forEach((btn) => btn.addEventListener('click', () => {
    state.ballonOrPaused = !state.ballonOrPaused;
    if (state.ballonOrTimer) clearTimeout(state.ballonOrTimer);
    state.ballonOrTimer = null;
    renderCurrentView();
    requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' }));
  }));
  els.viewMount.querySelectorAll('[data-share-ballon-range]').forEach((btn) => btn.addEventListener('click', async () => {
    await shareBallonOrRanking(btn.dataset.shareBallonRange);
  }));
  els.viewMount.querySelectorAll('[data-ballon-top5]').forEach((btn) => btn.addEventListener('click', () => {
    const list = ballonOrPlayers();
    const top5Start = list.findIndex((player) => Number(player.ballonOrRank || 0) === Math.min(5, list.length));
    state.ballonOrIndex = top5Start >= 0 ? top5Start : Math.max(0, list.length - 5);
    state.ballonOrPaused = false;
    renderCurrentView();
  }));
  scheduleBallonOrAutoAdvance();
}

function withActiveSeason(seasonId, fn) {
  const previous = state.activeSeasonId;
  state.activeSeasonId = seasonId;
  try { return fn(); }
  finally { state.activeSeasonId = previous; }
}

function playerCareerStats(playerId) {
  const rows = seasonIdsChronological().map((seasonId) => {
    const player = playerByIdFromSeason(seasonId, playerId);
    if (!player) return null;
    const rating = playerOverallRating(playerId, seasonId);
    const awards = [];
    if (championForSeason(seasonId)?.playerId === playerId) awards.push('Champion');
    if (topPlayerByMetricForSeason(seasonId, 'goals')?.playerId === playerId) awards.push('Buteur');
    if (topPlayerByMetricForSeason(seasonId, 'assists')?.playerId === playerId) awards.push('Passeur');
    if (topPlayerByMetricForSeason(seasonId, 'mvps')?.playerId === playerId) awards.push('MVP');
    withActiveSeason(seasonId, () => {
      try { const cup = covCupBuild(); if (cup?.winner?.playerId === playerId && !cup.winner.isBye) awards.push('Vincennes Coupe'); } catch {}
      try { const ucl = championsLeagueBuild(); if (ucl?.winner?.playerId === playerId && !ucl.winner.isBye) awards.push("Champion's League"); } catch {}
      try { const superCup = superCupBuild(); if (superCup?.winner?.playerId === playerId && !superCup.winner.isBye) awards.push('Trophée des Champions'); } catch {}
      try { if (isBallonOrActive() && ballonOrPlayers().find((item) => Number(item.ballonOrRank || 0) === 1)?.playerId === playerId) awards.push('Ballon d’Or'); } catch {}
    });
    return { seasonId, label: seasonLabelById(seasonId), player, rating, awards };
  }).filter(Boolean);
  const totals = rows.reduce((acc, row) => {
    const p = row.player;
    acc.points += Number(p.points || 0);
    acc.matchesPlayed += Number(p.matchesPlayed || 0);
    acc.wins += Number(p.wins || 0);
    acc.draws += Number(p.draws || 0);
    acc.losses += Number(p.losses || 0);
    acc.goals += Number(p.goals || 0);
    acc.assists += Number(p.assists || 0);
    acc.mvps += Number(p.mvps || 0);
    acc.presences += Number(p.presences || 0);
    acc.trophies += row.awards.length;
    return acc;
  }, { points: 0, matchesPlayed: 0, wins: 0, draws: 0, losses: 0, goals: 0, assists: 0, mvps: 0, presences: 0, trophies: 0 });
  const bestSeason = [...rows].sort((a, b) => Number(b.rating.rating || 0) - Number(a.rating.rating || 0) || Number(b.player.points || 0) - Number(a.player.points || 0))[0] || null;
  return { rows, totals, bestSeason };
}

function playerCareerMarkup(playerId) {
  const career = playerCareerStats(playerId);
  if (!career.rows.length) return '';
  return `
    <section class="card career-card">
      <div class="card-head"><h3>Carrière C.O.V</h3></div>
      <div class="card-body summary-grid career-summary-grid">
        <div class="summary-tile"><div>Saisons</div><div class="value">${career.rows.length}</div></div>
        <div class="summary-tile"><div>Points</div><div class="value">${career.totals.points}</div></div>
        <div class="summary-tile"><div>Buts + passes</div><div class="value">${career.totals.goals + career.totals.assists}</div></div>
        <div class="summary-tile"><div>Trophées</div><div class="value">${career.totals.trophies}</div></div>
      </div>
      <div class="card-body stats-table career-best-row">
        ${statsRow('Meilleure saison', career.bestSeason ? `${career.bestSeason.label} · note ${career.bestSeason.rating.rating}` : '—')}
        ${statsRow('Bilan total', `${career.totals.wins}V / ${career.totals.draws}N / ${career.totals.losses}D`)}
        ${statsRow('Moyenne B+A / match', career.totals.matchesPlayed ? ((career.totals.goals + career.totals.assists) / career.totals.matchesPlayed).toFixed(2) : '0.00')}
      </div>
      <div class="card-body career-season-list">
        ${career.rows.map((row) => `<div class="career-season-row"><div><strong>${escapeHtml(row.label)}</strong><small>${row.player.matchesPlayed || 0} MJ · ${row.player.points || 0} pts · note ${row.rating.rating}</small></div><div class="career-season-stats"><span>${row.player.goals || 0} B</span><span>${row.player.assists || 0} P</span><span>${row.player.mvps || 0} MVP</span></div>${row.awards.length ? `<div class="career-awards">${row.awards.map((award) => `<span>${escapeHtml(award)}</span>`).join('')}</div>` : ''}</div>`).join('')}
      </div>
    </section>`;
}

function seasonArchiveSummary(seasonId) {
  return withActiveSeason(seasonId, () => {
    const awards = seasonSummaryAwards({ excludeArchived: true });
    const completed = completedMatches(matchesForSeason(seasonId));
    const totals = seasonTotalsFromMatches(matchesForSeason(seasonId), seasonId);
    const matchdays = seasonMatchdayTotal(seasonId);
    const hasAssists = seasonHasAssistStats(seasonId);
    const biggest = [...completed].sort((a, b) => (Number(b.yellowScore || 0) + Number(b.blueScore || 0)) - (Number(a.yellowScore || 0) + Number(a.blueScore || 0)))[0] || null;
    const averageGoals = matchdays ? Number(totals.totalGoals || 0) / matchdays : 0;
    const averageAssists = hasAssists && matchdays ? Number(totals.totalAssists || 0) / matchdays : null;
    const averagePresence = isLegacy2425Season(seasonId)
      ? seasonAveragePresenceFromPlayers(seasonId)
      : (completed.length ? completed.reduce((sum, match) => sum + presentIdsForCompletedMatch(match).size, 0) / completed.length : 0);
    return { awards, completed, matchdays, goals: totals.totalGoals, assists: hasAssists ? Number(totals.totalAssists || 0) : null, hasAssists, averageGoals, averageAssists, averagePresence, biggest };
  });
}

function archiveComparisonRows(seasons) {
  const summaries = seasons.map((seasonId) => ({ seasonId, label: seasonLabelById(seasonId), summary: seasonArchiveSummary(seasonId) }));
  const bestBy = (getter, filter = null) => summaries
    .filter((item) => !filter || filter(item.summary, item))
    .map((item) => ({ ...item, value: Number(getter(item.summary) || 0) }))
    .filter((item) => Number.isFinite(item.value))
    .sort((a, b) => b.value - a.value)[0] || null;
  const formatSeason = (item, valueLabel) => item ? `${escapeHtml(item.label)} · ${valueLabel(item)}` : '—';
  const withAssists = (summary) => summary.hasAssists;
  const topScorer = bestBy((s) => s.awards.scorer?.goals || 0);
  const topPasser = bestBy((s) => s.awards.playmaker?.assists || 0, withAssists);
  const topMvp = bestBy((s) => s.awards.mvp?.mvps || 0);
  const topChampion = bestBy((s) => s.awards.champion?.points || 0);
  const bestWinRate = summaries
    .flatMap((item) => archiveEligiblePlayers(playersForSeason(item.seasonId)).map((player) => ({ item, player, value: Number(player.victoryRate || 0), played: Number(player.matchesPlayed || 0) })))
    .filter((entry) => entry.played > 0)
    .sort((a, b) => b.value - a.value || b.played - a.played)[0] || null;
  const biggestMatch = summaries
    .map((item) => ({ item, match: item.summary.biggest, value: item.summary.biggest ? Number(item.summary.biggest.yellowScore || 0) + Number(item.summary.biggest.blueScore || 0) : 0 }))
    .sort((a, b) => b.value - a.value)[0] || null;
  return [
    ['Buts total', formatSeason(bestBy((s) => s.goals), (item) => `${item.value} buts`)],
    ['Passes total', formatSeason(bestBy((s) => s.assists, withAssists), (item) => `${item.value} passes`)],
    ['Champion le plus haut', formatSeason(topChampion, (item) => `${escapeHtml(item.summary.awards.champion?.displayName || '—')} · ${item.value} pts`)],
    ['Meilleur buteur le plus haut', formatSeason(topScorer, (item) => `${escapeHtml(item.summary.awards.scorer?.displayName || '—')} · ${item.value} buts`)],
    ['Meilleur passeur le plus haut', formatSeason(topPasser, (item) => `${escapeHtml(item.summary.awards.playmaker?.displayName || '—')} · ${item.value} passes`)],
    ['MVP de saison le plus haut', formatSeason(topMvp, (item) => `${escapeHtml(item.summary.awards.mvp?.displayName || '—')} · ${item.value} MVP`)],
    ['Meilleur %V', bestWinRate ? `${escapeHtml(bestWinRate.item.label)} · ${escapeHtml(bestWinRate.player.displayName)} · ${fmtPct(bestWinRate.value)}` : '—'],
    ['Plus de journées', formatSeason(bestBy((s) => s.matchdays), (item) => `${item.value} journées`)],
    ['Meilleure moyenne buts', formatSeason(bestBy((s) => s.averageGoals), (item) => `${item.value.toFixed(2)} buts/journée`)],
    ['Meilleure moyenne passes', formatSeason(bestBy((s) => s.averageAssists, withAssists), (item) => `${item.value.toFixed(2)} passes/journée`)],
    ['Meilleure moyenne présents', formatSeason(bestBy((s) => s.averagePresence), (item) => `${item.value.toFixed(1)} présents/journée`)],
    ['Match le plus prolifique', biggestMatch?.match ? `${escapeHtml(biggestMatch.item.label)} · ${escapeHtml(biggestMatch.match.dateLabel)} · ${biggestMatch.match.yellowScore}-${biggestMatch.match.blueScore}` : '—'],
  ];
}

function renderArchiveSeasonDetail(seasonId) {
  const summary = seasonArchiveSummary(seasonId);
  const awards = summary.awards;
  return `<article class="card archive-season-card">
    <div class="card-head"><h3>Saison ${escapeHtml(seasonLabelById(seasonId))}</h3>${seasonId === state.activeSeasonId ? '<span class="season-active-badge">Active</span>' : ''}</div>
    <div class="card-body summary-grid archive-summary-grid">
      <div class="summary-tile"><div>Journées</div><div class="value">${summary.matchdays}</div></div>
      <div class="summary-tile"><div>Buts</div><div class="value">${summary.goals}</div></div>
      <div class="summary-tile"><div>Passes</div><div class="value">${summary.hasAssists ? summary.assists : '—'}</div></div>
      <div class="summary-tile"><div>Champion</div><div class="value small-value">${escapeHtml(awards.champion?.displayName || '—')}</div></div>
    </div>
    <div class="card-body stats-table">
      ${statsRow('Ballon d’Or', awards.ballon ? escapeHtml(awards.ballon.displayName) : '—')}
      ${statsRow('Meilleur buteur', awards.scorer ? `${escapeHtml(awards.scorer.displayName)} · ${awards.scorer.goals}` : '—')}
      ${statsRow('Meilleur passeur', summary.hasAssists && awards.playmaker ? `${escapeHtml(awards.playmaker.displayName)} · ${awards.playmaker.assists}` : '—')}
      ${statsRow('Roi des MVP', awards.mvp ? `${escapeHtml(awards.mvp.displayName)} · ${awards.mvp.mvps}` : '—')}
      ${statsRow('Moyenne présents', summary.averagePresence ? summary.averagePresence.toFixed(1) : '0.0')}
      ${statsRow('Buts / journée', summary.averageGoals.toFixed(2))}
      ${statsRow('Passes / journée', summary.hasAssists && summary.averageAssists !== null ? summary.averageAssists.toFixed(2) : '—')}
      ${statsRow('Vincennes Coupe', awards.cupWinner ? escapeHtml(awards.cupWinner.displayName) : '—')}
      ${statsRow("Champion's League", awards.championsLeagueWinner ? escapeHtml(awards.championsLeagueWinner.displayName) : '—')}
      ${statsRow('Trophée des Champions', awards.superCupWinner ? escapeHtml(awards.superCupWinner.displayName) : '—')}
      ${statsRow('Match référence', summary.biggest ? `${escapeHtml(summary.biggest.dateLabel)} · ${summary.biggest.yellowScore}-${summary.biggest.blueScore}` : '—')}
    </div>
  </article>`;
}

function renderArchives() {
  const seasons = seasonIdsChronological().filter((seasonId) => seasonDataById(seasonId));
  const selected = state.archiveSelectedSeasonId && seasons.includes(state.archiveSelectedSeasonId) ? state.archiveSelectedSeasonId : (seasons[0] || '');
  if (!state.archiveSelectedSeasonId && selected) state.archiveSelectedSeasonId = selected;
  return `
    <section class="card"><div class="card-head"><h2>Archives</h2><div class="muted">${seasons.length} saison${seasons.length > 1 ? 's' : ''}</div></div>
      <div class="card-body tab-row compact-tabs archive-tabs">
        ${seasons.map((seasonId) => `<button class="tab-btn ${!state.archiveCompare && selected === seasonId ? 'active' : ''}" data-archive-season="${escapeHtml(seasonId)}" type="button">${escapeHtml(seasonLabelById(seasonId))}</button>`).join('')}
        <button class="tab-btn ${state.archiveCompare ? 'active' : ''}" data-archive-compare="1" type="button">Comparer</button>
      </div>
    </section>
    ${state.archiveCompare ? `<section class="card"><div class="card-head"><h3>Comparaison saisons</h3></div><div class="card-body stats-table">${archiveComparisonRows(seasons).map(([label, value]) => statsRow(label, value)).join('')}</div></section>` : (selected ? renderArchiveSeasonDetail(selected) : '<section class="card center-card"><p>Aucune archive disponible.</p></section>')}
  `;
}

function pairKey(a, b) { return [a, b].sort().join('::'); }
function computeCollectiveStats() {
  const completed = completedMatches(matchesAscending());
  const totalGoals = completed.reduce((sum, match) => sum + Number(match.yellowScore || 0) + Number(match.blueScore || 0), 0);
  const totalAssists = completed.reduce((sum, match) => sum + [...(match.yellowGoals || []), ...(match.blueGoals || [])].filter((goal) => !!goal.assistPlayerId).length, 0);
  const yellowGoals = completed.reduce((sum, match) => sum + Number(match.yellowScore || 0), 0);
  const blueGoals = completed.reduce((sum, match) => sum + Number(match.blueScore || 0), 0);
  const yellowWins = completed.filter((m) => matchPerspectiveResult(m) === 'yellow').length;
  const blueWins = completed.filter((m) => matchPerspectiveResult(m) === 'blue').length;
  const draws = completed.filter((m) => matchPerspectiveResult(m) === 'draw').length;
  const avgPresence = completed.length ? Math.round(completed.reduce((sum, match) => sum + presentIdsForCompletedMatch(match).size, 0) / completed.length) : 0;
  const streak = { yellow: 0, blue: 0, draw: 0, bestYellow: 0, bestBlue: 0, bestDraw: 0, currentType: '—', currentValue: 0 };
  completed.forEach((match) => {
    const result = matchPerspectiveResult(match);
    if (result === 'yellow') { streak.yellow += 1; streak.blue = 0; streak.draw = 0; streak.bestYellow = Math.max(streak.bestYellow, streak.yellow); }
    else if (result === 'blue') { streak.blue += 1; streak.yellow = 0; streak.draw = 0; streak.bestBlue = Math.max(streak.bestBlue, streak.blue); }
    else { streak.draw += 1; streak.yellow = 0; streak.blue = 0; streak.bestDraw = Math.max(streak.bestDraw, streak.draw); }
  });
  [...completed].reverse().some((match, index) => {
    const result = matchPerspectiveResult(match);
    if (index === 0) { streak.currentType = result === 'yellow' ? 'Jaune' : result === 'blue' ? 'Bleu' : 'Nul'; streak.currentValue = 1; return false; }
    const label = result === 'yellow' ? 'Jaune' : result === 'blue' ? 'Bleu' : 'Nul';
    if (label === streak.currentType) { streak.currentValue += 1; return false; }
    return true;
  });
  const pairs = new Map();
  const trios = new Map();
  const lucky = new Map();
  const addPresence = (playerId, won) => {
    const item = lucky.get(playerId) || { playerId, played: 0, wins: 0 };
    item.played += 1; if (won) item.wins += 1;
    lucky.set(playerId, item);
  };
  const addCombo = (map, ids, size, won) => {
    const arr = [...ids].sort();
    const walk = (start, picked) => {
      if (picked.length === size) {
        const key = picked.join('::');
        const item = map.get(key) || { ids: [...picked], played: 0, wins: 0 };
        item.played += 1; if (won) item.wins += 1;
        map.set(key, item);
        return;
      }
      for (let i = start; i < arr.length; i += 1) walk(i + 1, [...picked, arr[i]]);
    };
    walk(0, []);
  };
  completed.forEach((match) => {
    const yellowIds = new Set(match.teamYellowPlayerIds || []);
    const blueIds = new Set(match.teamBluePlayerIds || []);
    const result = matchPerspectiveResult(match);
    yellowIds.forEach((id) => addPresence(id, result === 'yellow'));
    blueIds.forEach((id) => addPresence(id, result === 'blue'));
    addCombo(pairs, yellowIds, 2, result === 'yellow');
    addCombo(pairs, blueIds, 2, result === 'blue');
    addCombo(trios, yellowIds, 3, result === 'yellow');
    addCombo(trios, blueIds, 3, result === 'blue');
  });
  const comboSorter = (a, b) => (b.wins / b.played) - (a.wins / a.played) || b.played - a.played;
  const bestDuo = [...pairs.values()].filter((p) => p.played >= 3).sort(comboSorter)[0] || null;
  const bestTrio = [...trios.values()].filter((p) => p.played >= 3).sort(comboSorter)[0] || null;
  const luckyPlayer = [...lucky.values()].filter((p) => p.played >= 3).sort((a, b) => (b.wins / b.played) - (a.wins / a.played) || b.played - a.played)[0] || null;
  const recent = players().filter((player) => !isPlayerArchived(player)).map((player) => ({ player, score: recentForm(player.playerId, 5).reduce((sum, item) => sum + (item.result === 'V' ? 3 : item.result === 'N' ? 1 : 0), 0) })).sort((a, b) => b.score - a.score || normalizeString(a.player.displayName).localeCompare(normalizeString(b.player.displayName)))[0] || null;
  const biggest = [...completed].sort((a, b) => (Number(b.yellowScore || 0) + Number(b.blueScore || 0)) - (Number(a.yellowScore || 0) + Number(a.blueScore || 0)))[0] || null;
  const biggestGap = [...completed].sort((a, b) => Math.abs(Number(b.yellowScore || 0) - Number(b.blueScore || 0)) - Math.abs(Number(a.yellowScore || 0) - Number(a.blueScore || 0)))[0] || null;
  const avgGap = completed.length ? completed.reduce((sum, match) => sum + Math.abs(Number(match.yellowScore || 0) - Number(match.blueScore || 0)), 0) / completed.length : 0;
  const closeMatches = completed.filter((match) => Math.abs(Number(match.yellowScore || 0) - Number(match.blueScore || 0)) <= 1).length;
  const blowouts = completed.filter((match) => Math.abs(Number(match.yellowScore || 0) - Number(match.blueScore || 0)) >= 4).length;
  const highScoring = completed.filter((match) => Number(match.yellowScore || 0) + Number(match.blueScore || 0) >= 10).length;
  const yellowCleanSheets = completed.filter((match) => Number(match.blueScore || 0) === 0 && Number(match.yellowScore || 0) > 0).length;
  const blueCleanSheets = completed.filter((match) => Number(match.yellowScore || 0) === 0 && Number(match.blueScore || 0) > 0).length;
  const yellowTop = [...completed].sort((a, b) => Number(b.yellowScore || 0) - Number(a.yellowScore || 0))[0] || null;
  const blueTop = [...completed].sort((a, b) => Number(b.blueScore || 0) - Number(a.blueScore || 0))[0] || null;
  const scoreFreq = new Map();
  completed.forEach((match) => {
    const key = `${Number(match.yellowScore || 0)}-${Number(match.blueScore || 0)}`;
    scoreFreq.set(key, (scoreFreq.get(key) || 0) + 1);
  });
  const commonScore = [...scoreFreq.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0] || null;
  return { completed, totalGoals, totalAssists, yellowGoals, blueGoals, yellowWins, blueWins, draws, avgPresence, averageGoals: completed.length ? totalGoals / completed.length : 0, averageAssists: completed.length ? totalAssists / completed.length : 0, streak, bestDuo, bestTrio, luckyPlayer, recent, biggest, biggestGap, avgGap, closeMatches, blowouts, highScoring, yellowCleanSheets, blueCleanSheets, yellowTop, blueTop, commonScore };
}

function formatCombo(combo) {
  return combo ? `${escapeHtml(combo.ids.map(playerDisplayName).join(' + '))} · ${fmtPct((combo.wins / combo.played) * 100)} sur ${combo.played} matchs` : '—';
}

function renderCollectiveStats() {
  const stats = computeCollectiveStats();
  return `
    <section class="card"><div class="card-head"><h2>Stats collectives</h2><div class="muted">Saison ${escapeHtml(currentSeasonDisplay())}</div></div></section>
    <section class="card"><div class="card-body summary-grid">
      <div class="summary-tile"><div>Matchs joués</div><div class="value">${stats.completed.length}</div></div>
      <div class="summary-tile"><div>Total buts</div><div class="value">${stats.totalGoals}</div></div>
      <div class="summary-tile"><div>Total passes</div><div class="value">${stats.totalAssists}</div></div>
      <div class="summary-tile"><div>Moyenne présents</div><div class="value">${stats.avgPresence}</div></div>
    </div></section>
    <section class="records-grid">
      <article class="card"><div class="card-head"><h3>Rythme</h3></div><div class="card-body stats-table">
        ${statsRow('Buts / match', stats.averageGoals.toFixed(2))}
        ${statsRow('Passes / match', stats.averageAssists.toFixed(2))}
        ${statsRow('Buts jaunes', `${stats.yellowGoals} · ${(stats.completed.length ? stats.yellowGoals / stats.completed.length : 0).toFixed(2)}/match`)}
        ${statsRow('Buts bleus', `${stats.blueGoals} · ${(stats.completed.length ? stats.blueGoals / stats.completed.length : 0).toFixed(2)}/match`)}
        ${statsRow('Plus gros match', stats.biggest ? `${escapeHtml(stats.biggest.dateLabel)} · ${stats.biggest.yellowScore}-${stats.biggest.blueScore}` : '—')}
        ${statsRow('Plus gros écart', stats.biggestGap ? `${escapeHtml(stats.biggestGap.dateLabel)} · ${stats.biggestGap.yellowScore}-${stats.biggestGap.blueScore}` : '—')}
      </div></article>
      <article class="card"><div class="card-head"><h3>Séries</h3></div><div class="card-body stats-table">
        ${statsRow('Victoires jaunes', stats.yellowWins)}
        ${statsRow('Victoires bleues', stats.blueWins)}
        ${statsRow('Nuls', stats.draws)}
        ${statsRow('Meilleure série jaune', stats.streak.bestYellow)}
        ${statsRow('Meilleure série bleu', stats.streak.bestBlue)}
        ${statsRow('Meilleure série nuls', stats.streak.bestDraw)}
        ${statsRow('Série actuelle', `${stats.streak.currentType} · ${stats.streak.currentValue}`)}
      </div></article>
      <article class="card"><div class="card-head"><h3>Répartition</h3></div><div class="card-body stats-table">
        ${statsRow('% victoires jaunes', stats.completed.length ? fmtPct((stats.yellowWins / stats.completed.length) * 100) : '0%')}
        ${statsRow('% victoires bleues', stats.completed.length ? fmtPct((stats.blueWins / stats.completed.length) * 100) : '0%')}
        ${statsRow('% nuls', stats.completed.length ? fmtPct((stats.draws / stats.completed.length) * 100) : '0%')}
        ${statsRow('Écart moyen', stats.avgGap.toFixed(2))}
        ${statsRow('Matchs serrés', `${stats.closeMatches} · écart ≤ 1`)}
        ${statsRow('Grosses victoires', `${stats.blowouts} · écart ≥ 4`)}
      </div></article>
      <article class="card"><div class="card-head"><h3>Scores</h3></div><div class="card-body stats-table">
        ${statsRow('Matchs à 10+ buts', stats.highScoring)}
        ${statsRow('Score le plus fréquent', stats.commonScore ? `${stats.commonScore[0]} · ${stats.commonScore[1]} fois` : '—')}
        ${statsRow('Record buts jaune', stats.yellowTop ? `${stats.yellowTop.yellowScore} · ${escapeHtml(stats.yellowTop.dateLabel)}` : '—')}
        ${statsRow('Record buts bleu', stats.blueTop ? `${stats.blueTop.blueScore} · ${escapeHtml(stats.blueTop.dateLabel)}` : '—')}
        ${statsRow('Clean sheet jaune', stats.yellowCleanSheets)}
        ${statsRow('Clean sheet bleu', stats.blueCleanSheets)}
      </div></article>
      <article class="card"><div class="card-head"><h3>Associations</h3></div><div class="card-body stats-table">
        ${statsRow('Meilleur duo', formatCombo(stats.bestDuo))}
        ${statsRow('Meilleur trio', formatCombo(stats.bestTrio))}
        ${statsRow('Porte-bonheur', stats.luckyPlayer ? `${escapeHtml(playerDisplayName(stats.luckyPlayer.playerId))} · ${fmtPct((stats.luckyPlayer.wins / stats.luckyPlayer.played) * 100)} sur ${stats.luckyPlayer.played} matchs` : '—')}
        ${statsRow('Joueur en forme', stats.recent ? `${escapeHtml(stats.recent.player.displayName)} · ${stats.recent.score}/15` : '—')}
      </div></article>
    </section>`;
}


const BETTING_CHOICES = [
  { key: 'yellow', label: 'Victoire Jaune', shortLabel: 'Jaune', colorClass: 'yellow' },
  { key: 'draw', label: 'Nul', shortLabel: 'Nul', colorClass: 'draw' },
  { key: 'blue', label: 'Victoire Bleu', shortLabel: 'Bleu', colorClass: 'blue' },
];

function bettingConfig() {
  const raw = seasonData()?.betting || {};
  return {
    startingBalance: Number.isFinite(Number(raw.startingBalance)) ? Number(raw.startingBalance) : 100,
    defaultStake: Number.isFinite(Number(raw.defaultStake)) ? Number(raw.defaultStake) : 10,
    balances: { ...(raw.balances || {}) },
    matchBets: { ...(raw.matchBets || {}) },
  };
}

function fullDateLabelFromMatch(match) {
  if (match?.dateIso) {
    const [year, month, day] = String(match.dateIso).split('-');
    if (year && month && day) return `${day}/${month}/${year}`;
  }
  const raw = String(match?.dateLabel || '').trim();
  return raw || currentUpcomingInfo().dateLabel || '';
}

function bettingMatchCandidates() {
  const map = new Map();
  matchesAscending().forEach((match) => {
    if (match?.matchId) map.set(match.matchId, match);
  });
  const current = currentEditableMatch();
  if (current?.matchId && !map.has(current.matchId)) map.set(current.matchId, current);
  return [...map.values()].sort((a, b) => {
    const date = String(a.dateIso || a.dateLabel || '').localeCompare(String(b.dateIso || b.dateLabel || ''));
    if (date) return date;
    return String(a.matchId || '').localeCompare(String(b.matchId || ''));
  });
}

function bettingMatchdayLabel(match, index = 0) {
  return `J${String(index + 1).padStart(2, '0')} - ${fullDateLabelFromMatch(match)}`;
}

function bettingMatchSource() {
  const candidates = bettingMatchCandidates();
  const selectedId = String(state.bettingSelectedMatchId || '');
  if (selectedId) {
    const selected = candidates.find((match) => match.matchId === selectedId);
    if (selected) return selected;
  }
  const upcoming = upcomingMatchFromSeason();
  if (upcoming) return upcoming;
  return currentEditableMatch();
}

function bettingMatchId(match = bettingMatchSource()) {
  return match?.matchId || `match_${String((seasonData()?.nextMatchNumber || matches().length + 1)).padStart(3, '0')}`;
}

function emptyBetEntry() {
  return { yellow: [], draw: [], blue: [], stakes: {}, odds: null, settled: false, result: null };
}

function normalizedBetEntry(matchId = bettingMatchId(), betting = bettingConfig()) {
  const raw = betting.matchBets?.[matchId] || {};
  return {
    yellow: Array.isArray(raw.yellow) ? [...new Set(raw.yellow.filter(Boolean))] : [],
    draw: Array.isArray(raw.draw) ? [...new Set(raw.draw.filter(Boolean))] : [],
    blue: Array.isArray(raw.blue) ? [...new Set(raw.blue.filter(Boolean))] : [],
    stakes: { ...(raw.stakes || {}) },
    odds: raw.odds && typeof raw.odds === 'object' ? { ...raw.odds } : null,
    settled: raw.settled === true,
    result: raw.result || null,
    settledAt: raw.settledAt || null,
  };
}

function bettingBalance(playerId, betting = bettingConfig()) {
  const start = Number(betting.startingBalance || 100);
  const value = betting.balances && Object.prototype.hasOwnProperty.call(betting.balances, playerId) ? Number(betting.balances[playerId]) : start;
  return Math.max(0, Number.isFinite(value) ? value : start);
}

function formatVirtualMoney(value) {
  const amount = Number(value || 0);
  const rounded = Math.round(amount * 100) / 100;
  if (Math.abs(rounded - Math.round(rounded)) < 0.005) return `${Math.round(rounded)}€`;
  return `${rounded.toFixed(2).replace('.', ',')}€`;
}

function formatOdd(value) {
  const odd = Number(value || 1);
  return odd.toFixed(2);
}

function effectiveBettingDiff(match = bettingMatchSource()) {
  const yellow = teamBalanceSummary(sourceTeamSlots(match, 'yellow'));
  const blue = teamBalanceSummary(sourceTeamSlots(match, 'blue'));
  const globalDiff = Number(yellow.global || 0) - Number(blue.global || 0);
  const attackVsDefense = (Number(yellow.attack || 0) - Number(blue.defense || 0)) - (Number(blue.attack || 0) - Number(yellow.defense || 0));
  const midfieldDiff = Number(yellow.middle || 0) - Number(blue.middle || 0);
  return globalDiff + attackVsDefense * 0.25 + midfieldDiff * 0.15;
}

function computeBettingOdds(match = bettingMatchSource()) {
  const diff = effectiveBettingDiff(match);
  const drawProb = clampNumber(0.18 - Math.min(Math.abs(diff), 120) * 0.00075, 0.09, 0.22);
  const yellowShare = 1 / (1 + Math.exp(-diff / 38));
  const yellowProb = clampNumber((1 - drawProb) * yellowShare, 0.05, 0.9);
  const blueProb = clampNumber((1 - drawProb) * (1 - yellowShare), 0.05, 0.9);
  const total = yellowProb + drawProb + blueProb;
  const probabilities = {
    yellow: yellowProb / total,
    draw: drawProb / total,
    blue: blueProb / total,
  };
  const odds = {
    yellow: Math.max(1.01, 1 / probabilities.yellow),
    draw: Math.max(1.01, 1 / probabilities.draw),
    blue: Math.max(1.01, 1 / probabilities.blue),
  };
  return { probabilities, odds, diff };
}

function betVoteCounts(entry) {
  return {
    yellow: Array.isArray(entry?.yellow) ? entry.yellow.length : 0,
    draw: Array.isArray(entry?.draw) ? entry.draw.length : 0,
    blue: Array.isArray(entry?.blue) ? entry.blue.length : 0,
  };
}

function betVotePercentages(entry) {
  const counts = betVoteCounts(entry);
  const total = counts.yellow + counts.draw + counts.blue;
  if (!total) return { yellow: 0, draw: 0, blue: 0, total: 0 };
  const exact = BETTING_CHOICES.map((choice) => ({ key: choice.key, value: (counts[choice.key] / total) * 100 }));
  const floors = Object.fromEntries(exact.map((item) => [item.key, Math.floor(item.value)]));
  let missing = 100 - Object.values(floors).reduce((sum, value) => sum + value, 0);
  exact
    .map((item, index) => ({ ...item, index, decimal: item.value - Math.floor(item.value) }))
    .sort((a, b) => b.decimal - a.decimal || a.index - b.index)
    .forEach((item) => {
      if (missing > 0) {
        floors[item.key] += 1;
        missing -= 1;
      }
    });
  return { ...floors, total };
}

function betResultFromMatch(match) {
  const ys = Number(match?.yellowScore || 0);
  const bs = Number(match?.blueScore || 0);
  if (ys > bs) return 'yellow';
  if (bs > ys) return 'blue';
  return 'draw';
}

async function saveBettingConfig(nextBetting) {
  const seasonId = state.activeSeasonId;
  if (!seasonId) return false;
  await update(ref(db), { [`seasons/${seasonId}/betting`]: nextBetting });
  state.root = {
    ...state.root,
    seasons: {
      ...state.root.seasons,
      [seasonId]: {
        ...state.root.seasons[seasonId],
        betting: nextBetting,
      }
    }
  };
  cacheRoot(state.root);
  return true;
}

function activeBettingPlayers() {
  return activePlayers().sort((a, b) => normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)));
}

function assignedBetPlayerIds(entry) {
  return new Set([...(entry.yellow || []), ...(entry.draw || []), ...(entry.blue || [])]);
}

function addPlayersToBetChoice(choiceKey, playerIds = []) {
  const match = bettingMatchSource();
  const matchId = bettingMatchId(match);
  const betting = bettingConfig();
  const entry = normalizedBetEntry(matchId, betting);
  const odds = computeBettingOdds(match).odds;
  const allowed = new Set(BETTING_CHOICES.map((choice) => choice.key));
  if (!allowed.has(choiceKey) || entry.settled) return betting;
  const assigned = assignedBetPlayerIds(entry);
  playerIds.forEach((playerId) => {
    if (!playerId || assigned.has(playerId)) return;
    const balance = bettingBalance(playerId, betting);
    if (balance <= 0) return;
    const stake = Math.min(Number(betting.defaultStake || 10), balance);
    entry[choiceKey].push(playerId);
    entry.stakes[playerId] = Math.round(stake * 100) / 100;
    assigned.add(playerId);
  });
  entry.odds = odds;
  betting.matchBets = { ...betting.matchBets, [matchId]: entry };
  return betting;
}

async function openBettingAssignDialog(choiceKey) {
  if (!isPresident()) return;
  const choice = BETTING_CHOICES.find((item) => item.key === choiceKey);
  if (!choice) return;
  const matchId = bettingMatchId();
  const betting = bettingConfig();
  const entry = normalizedBetEntry(matchId, betting);
  if (entry.settled) {
    await showAppAlert('Les paris de ce match sont déjà calculés.', 'Paris');
    return;
  }
  const assigned = assignedBetPlayerIds(entry);
  const rows = activeBettingPlayers().filter((player) => !assigned.has(player.playerId));
  els.featureDialogTitle.textContent = `Ajouter parieurs · ${choice.label}`;
  els.featureDialogBody.innerHTML = `
    <div class="bet-dialog-body">
      ${rows.length ? `<div class="bet-player-list">
        ${rows.map((player) => {
          const balance = bettingBalance(player.playerId, betting);
          const disabled = balance <= 0;
          const stake = Math.min(Number(betting.defaultStake || 10), balance);
          return `<label class="bet-player-row ${disabled ? 'disabled' : ''}">
            <input type="checkbox" data-bet-player="${escapeHtml(player.playerId)}" ${disabled ? 'disabled' : ''} />
            <span>${escapeHtml(player.displayName)}</span>
            <small>${disabled ? 'Éliminé' : `mise ${formatVirtualMoney(stake)} · solde ${formatVirtualMoney(balance)}`}</small>
          </label>`;
        }).join('')}
      </div>` : `<p class="muted">Aucun joueur disponible pour ce choix.</p>`}
      <div class="modal-actions">
        <button class="secondary-btn" data-close-feature="1" type="button">Fermer</button>
        ${rows.length ? `<button class="primary-btn" data-confirm-bet-add="1" type="button">Ajouter</button>` : ''}
      </div>
    </div>`;
  els.featureDialogBody.querySelector('[data-close-feature]')?.addEventListener('click', () => closeModalSafe(els.featureDialog));
  els.featureDialogBody.querySelector('[data-confirm-bet-add]')?.addEventListener('click', async () => {
    const ids = [...els.featureDialogBody.querySelectorAll('[data-bet-player]:checked')].map((input) => input.dataset.betPlayer).filter(Boolean);
    if (!ids.length) return;
    try {
      await saveBettingConfig(addPlayersToBetChoice(choiceKey, ids));
      closeModalSafe(els.featureDialog);
      renderCurrentView();
    } catch (error) {
      console.error(error);
      await showAppAlert('Ajout des parieurs impossible.', 'Erreur');
    }
  });
  closeModalSafe(els.featureDialog);
  els.featureDialog.showModal();
}

async function resetCurrentMatchBets() {
  if (!isPresident()) return;
  const ok = await showAppConfirm('Réinitialiser les paris du match en cours ?', 'Paris', 'Réinitialiser', true);
  if (!ok) return;
  const betting = bettingConfig();
  const matchId = bettingMatchId();
  const matchBets = { ...(betting.matchBets || {}) };
  delete matchBets[matchId];
  await saveBettingConfig({ ...betting, matchBets });
  renderCurrentView();
}

async function settleBettingForClosedMatch(match) {
  const matchId = match?.matchId;
  if (!matchId) return false;
  const betting = bettingConfig();
  const entry = normalizedBetEntry(matchId, betting);
  const totalVotes = betVoteCounts(entry).yellow + betVoteCounts(entry).draw + betVoteCounts(entry).blue;
  if (!totalVotes || entry.settled) return false;
  const result = betResultFromMatch(match);
  const odds = entry.odds || computeBettingOdds(match).odds;
  const balances = { ...(betting.balances || {}) };
  const payouts = { ...(entry.payouts || {}) };
  BETTING_CHOICES.forEach((choice) => {
    (entry[choice.key] || []).forEach((playerId) => {
      const current = bettingBalance(playerId, { ...betting, balances });
      const stake = Math.min(Number(betting.defaultStake || 10), current);
      if (stake <= 0) return;
      let next = current - stake;
      if (choice.key === result) next += stake * Number(odds[result] || 1);
      next = Math.max(0, Math.round(next * 100) / 100);
      const delta = Math.round((next - current) * 100) / 100;
      balances[playerId] = next;
      payouts[playerId] = { choice: choice.key, stake: Math.round(stake * 100) / 100, before: Math.round(current * 100) / 100, after: next, delta };
    });
  });
  const nextEntry = { ...entry, odds, result, settled: true, settledAt: Date.now(), payouts };
  const nextBetting = { ...betting, balances, matchBets: { ...(betting.matchBets || {}), [matchId]: nextEntry } };
  await saveBettingConfig(nextBetting);
  return true;
}

function recomputeBettingAfterMatchRemoval(removedMatchId, remainingMatches = matches()) {
  const betting = bettingConfig();
  const matchMap = new Map(remainingMatches.filter((match) => match?.matchId).map((match) => [match.matchId, match]));
  const matchBets = {};
  Object.keys(betting.matchBets || {}).forEach((matchId) => {
    if (matchId !== removedMatchId) matchBets[matchId] = normalizedBetEntry(matchId, betting);
  });
  const nextBetting = { ...betting, balances: {}, matchBets };
  const settled = Object.keys(matchBets)
    .map((matchId) => ({ matchId, entry: matchBets[matchId], match: matchMap.get(matchId) }))
    .filter((item) => item.match && item.entry.settled)
    .sort((a, b) => String(a.match.dateIso || a.match.dateLabel || '').localeCompare(String(b.match.dateIso || b.match.dateLabel || '')) || String(a.matchId).localeCompare(String(b.matchId)));
  const start = Number(nextBetting.startingBalance || 100);
  const defaultStake = Number(nextBetting.defaultStake || 10);

  settled.forEach(({ matchId, entry, match }) => {
    const result = betResultFromMatch(match);
    const odds = entry.odds || computeBettingOdds(match).odds;
    const payouts = {};
    const stakes = { ...(entry.stakes || {}) };
    BETTING_CHOICES.forEach((choice) => {
      (entry[choice.key] || []).forEach((playerId) => {
        const current = Object.prototype.hasOwnProperty.call(nextBetting.balances, playerId) ? Number(nextBetting.balances[playerId]) : start;
        const safeCurrent = Math.max(0, Number.isFinite(current) ? current : start);
        const stake = Math.min(defaultStake, safeCurrent);
        if (stake <= 0) return;
        let next = safeCurrent - stake;
        if (choice.key === result) next += stake * Number(odds[result] || 1);
        next = Math.max(0, Math.round(next * 100) / 100);
        const roundedStake = Math.round(stake * 100) / 100;
        const delta = Math.round((next - safeCurrent) * 100) / 100;
        nextBetting.balances[playerId] = next;
        stakes[playerId] = roundedStake;
        payouts[playerId] = { choice: choice.key, stake: roundedStake, before: Math.round(safeCurrent * 100) / 100, after: next, delta };
      });
    });
    nextBetting.matchBets[matchId] = { ...entry, stakes, odds, result, settled: true, payouts };
  });

  return nextBetting;
}

function renderBettingOption(choice, entry, percentages, odds, canEdit) {
  const pct = Number(percentages[choice.key] || 0);
  return `
    <article class="bet-option-card ${choice.colorClass}">
      <div class="bet-option-line">
        <span>${choice.label}</span>
        <strong>${formatOdd(odds[choice.key])}</strong>
        ${canEdit ? `<button class="bet-add-btn" data-bet-add="${choice.key}" type="button" aria-label="Ajouter parieurs ${escapeHtml(choice.label)}">+</button>` : ''}
      </div>
      <div class="bet-progress"><span style="width:${pct}%"></span></div>
      <div class="bet-percent">${pct}%</div>
    </article>`;
}

function renderBetting() {
  const candidates = bettingMatchCandidates();
  const match = bettingMatchSource();
  const matchId = bettingMatchId(match);
  const betting = bettingConfig();
  const entry = normalizedBetEntry(matchId, betting);
  const percentages = betVotePercentages(entry);
  const dynamic = computeBettingOdds(match);
  const odds = entry.settled && entry.odds ? entry.odds : dynamic.odds;
  const canEdit = isPresident() && !entry.settled;
  const canShare = isPresident();
  const resultLabel = entry.settled ? (BETTING_CHOICES.find((choice) => choice.key === entry.result)?.label || '—') : '';
  const selectedIndex = Math.max(0, candidates.findIndex((item) => item.matchId === matchId));
  const dateTitle = bettingMatchdayLabel(match, selectedIndex >= 0 ? selectedIndex : 0);
  return `
    <section class="card betting-hero-card covxbet-card">
      <div class="card-head">
        <h2>COVxBet</h2>
        ${canShare ? `<button class="tab-btn" data-share-betting="1" type="button">Partager</button>` : ''}
      </div>
      <div class="card-body betting-clean-head">
        <div class="betting-match-select-wrap">
          <select class="betting-match-select" data-betting-match-select aria-label="Choisir une journée">
            ${candidates.map((item, index) => `<option value="${escapeHtml(item.matchId)}" ${item.matchId === matchId ? 'selected' : ''}>${escapeHtml(bettingMatchdayLabel(item, index))}</option>`).join('')}
          </select>
        </div>
        <div class="betting-date-big">${escapeHtml(dateTitle)}</div>
        <div class="betting-voters-big">${percentages.total} parieur${percentages.total > 1 ? 's' : ''}</div>
        ${entry.settled ? `<div class="betting-result-big">${escapeHtml(resultLabel)}</div>` : ''}
      </div>
    </section>
    <section class="betting-board">
      ${BETTING_CHOICES.map((choice) => renderBettingOption(choice, entry, percentages, odds, canEdit)).join('')}
    </section>
    ${isPresident() ? `<section class="card"><div class="card-body betting-admin-row"><button class="secondary-btn" data-reset-betting-match="1" type="button">Réinitialiser</button></div></section>` : ''}`;
}

function bettingLeaderboard() {
  const betting = bettingConfig();
  return activeBettingPlayers().map((player) => ({
    player,
    balance: bettingBalance(player.playerId, betting),
    stats: bettingPlayerStats(player.playerId, betting),
  })).sort((a, b) => Number(b.balance || 0) - Number(a.balance || 0) || normalizeString(a.player.displayName).localeCompare(normalizeString(b.player.displayName)));
}

function bettingPlayerChoice(entry, playerId) {
  const id = String(playerId || '');
  const found = BETTING_CHOICES.find((choice) => Array.isArray(entry?.[choice.key]) && entry[choice.key].includes(id));
  return found ? found.key : null;
}

function bettingPlayerStats(playerId, betting = bettingConfig()) {
  let total = 0;
  let good = 0;
  let wrong = 0;
  Object.keys(betting.matchBets || {}).forEach((matchId) => {
    const entry = normalizedBetEntry(matchId, betting);
    if (!entry.settled || !entry.result) return;
    const choice = bettingPlayerChoice(entry, playerId);
    if (!choice) return;
    total += 1;
    if (choice === entry.result) good += 1;
    else wrong += 1;
  });
  return { total, good, wrong };
}

function bettingSettlementRowsForMatch(match, betting = bettingConfig()) {
  const entry = normalizedBetEntry(match?.matchId, betting);
  if (!match?.matchId || !entry.settled) return [];
  const odds = entry.odds || computeBettingOdds(match).odds;
  const result = entry.result || betResultFromMatch(match);
  return activeBettingPlayers().map((player) => {
    const payout = entry.payouts?.[player.playerId];
    const choice = payout?.choice || bettingPlayerChoice(entry, player.playerId);
    const stake = Number(payout?.stake || entry.stakes?.[player.playerId] || 0);
    let delta = Number(payout?.delta || 0);
    if (!payout && choice && stake > 0) {
      delta = choice === result ? stake * (Number(odds[result] || 1) - 1) : -stake;
      delta = Math.round(delta * 100) / 100;
    }
    const after = Number.isFinite(Number(payout?.after)) ? Number(payout.after) : bettingBalance(player.playerId, betting);
    return { player, balance: Math.max(0, Math.round(after * 100) / 100), delta };
  }).sort((a, b) => Number(b.balance || 0) - Number(a.balance || 0) || normalizeString(a.player.displayName).localeCompare(normalizeString(b.player.displayName)));
}

function renderBettorsRanking() {
  const rows = bettingLeaderboard();
  if (!rows.length) return '<section class="card center-card"><p>Aucun parieur.</p></section>';
  return rows.map((row, index) => {
    const total = Number(row.stats?.total || 0);
    const good = Number(row.stats?.good || 0);
    const wrong = Number(row.stats?.wrong || 0);
    return `
    <article class="bettor-ranking-card ${row.balance <= 0 ? 'eliminated' : ''}">
      <div class="bettor-rank-side">
        <div class="bettor-rank-number">#${index + 1}</div>
        <img class="bettor-rank-avatar" src="${avatarFor(row.player)}" alt="${escapeHtml(row.player.displayName)}" loading="lazy" />
      </div>
      <div class="bettor-rank-main">
        <strong class="bettor-rank-name">${escapeHtml(row.player.displayName)}</strong>
        <div class="bettor-rank-money">${formatVirtualMoney(row.balance)}</div>
        <div class="bettor-rank-stats">
          <span><b>${good}/${total}</b><small>bons paris</small></span>
          <span><b>${wrong}/${total}</b><small>mauvais paris</small></span>
        </div>
      </div>
    </article>`;
  }).join('');
}

async function createBettingShareBlob() {
  const match = bettingMatchSource();
  const matchId = bettingMatchId(match);
  const betting = bettingConfig();
  const entry = normalizedBetEntry(matchId, betting);
  const percentages = betVotePercentages(entry);
  const odds = entry.settled && entry.odds ? entry.odds : computeBettingOdds(match).odds;
  const candidates = bettingMatchCandidates();
  const selectedIndex = Math.max(0, candidates.findIndex((item) => item.matchId === matchId));
  const dateTitle = bettingMatchdayLabel(match, selectedIndex >= 0 ? selectedIndex : 0);
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const rounded = (x, y, w, h, r = 28) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bg.addColorStop(0, '#07142c');
  bg.addColorStop(1, '#020716');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  try { const logo = await loadImage(assetPath('logo', 'logo-cov.webp')); ctx.drawImage(logo, 60, 54, 118, 118); } catch {}
  ctx.fillStyle = '#ffd55c';
  ctx.font = '950 64px Inter, Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('COVxBet', 210, 118);
  ctx.fillStyle = '#ffffff';
  ctx.font = '950 52px Inter, Arial, sans-serif';
  ctx.fillText(dateTitle, 60, 245);
  ctx.fillStyle = 'rgba(255,255,255,.78)';
  ctx.font = '850 34px Inter, Arial, sans-serif';
  ctx.fillText(`${percentages.total} parieur${percentages.total > 1 ? 's' : ''}`, 60, 300);
  BETTING_CHOICES.forEach((choice, index) => {
    const y = 390 + index * 255;
    const pct = Number(percentages[choice.key] || 0);
    rounded(60, y, 960, 205, 34);
    ctx.fillStyle = 'rgba(255,255,255,.07)';
    ctx.fill();
    ctx.fillStyle = choice.key === 'yellow' ? '#ffd55c' : choice.key === 'blue' ? '#70a7ff' : '#ffffff';
    ctx.font = '950 44px Inter, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(choice.label, 100, y + 66);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ffffff';
    ctx.font = '950 50px Inter, Arial, sans-serif';
    ctx.fillText(formatOdd(odds[choice.key]), 980, y + 68);
    ctx.textAlign = 'left';
    rounded(100, y + 112, 760, 38, 19);
    ctx.fillStyle = 'rgba(255,255,255,.16)';
    ctx.fill();
    if (pct > 0) {
      rounded(100, y + 112, Math.max(12, 760 * pct / 100), 38, 19);
      ctx.fillStyle = choice.key === 'yellow' ? '#ffd55c' : choice.key === 'blue' ? '#70a7ff' : '#d7e0ef';
      ctx.fill();
    }
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ffffff';
    ctx.font = '950 42px Inter, Arial, sans-serif';
    ctx.fillText(`${pct}%`, 980, y + 151);
  });
  return blobFromCanvas(canvas);
}

async function shareBettingBoard() {
  if (!isPresident()) return;
  const blob = await createBettingShareBlob();
  if (!blob) return;
  await shareBlob(blob, `covxbet-${currentSeasonDisplay().replace('/', '-')}.png`, 'COVxBet', currentSeasonDisplay());
}

async function createMatchBettingBalancesShareBlob(match) {
  if (!match?.matchId) return null;
  const betting = bettingConfig();
  const rows = bettingSettlementRowsForMatch(match, betting);
  if (!rows.length) return null;
  const rowH = 88;
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = Math.max(1180, 245 + rows.length * rowH + 80);
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const rounded = (x, y, w, h, r = 18) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bg.addColorStop(0, '#07142c');
  bg.addColorStop(1, '#020716');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  try { const logo = await loadImage(assetPath('logo', 'logo-cov.webp')); ctx.drawImage(logo, 60, 48, 116, 116); } catch {}
  ctx.fillStyle = '#ffd55c';
  ctx.textAlign = 'left';
  ctx.font = '950 58px Inter, Arial, sans-serif';
  ctx.fillText('Soldes parieurs', 210, 102);
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 38px Inter, Arial, sans-serif';
  ctx.fillText(match.dateLabel || currentSeasonDisplay(), 210, 154);
  let y = 245;
  for (let i = 0; i < rows.length; i += 1) {
    const row = rows[i];
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,.065)' : 'rgba(255,255,255,.035)';
    rounded(54, y - 56, 972, 74, 18);
    ctx.fill();
    try {
      const avatar = await loadImage(avatarFor(row.player));
      drawImageContain(ctx, avatar, 70, y - 60, 58, 78);
    } catch {}
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 30px Inter, Arial, sans-serif';
    ctx.fillText(row.player.displayName, 145, y - 12);
    const delta = Number(row.delta || 0);
    ctx.textAlign = 'right';
    ctx.fillStyle = delta > 0 ? '#3ee27a' : delta < 0 ? '#ff5c5c' : '#ffffff';
    ctx.font = '950 34px Inter, Arial, sans-serif';
    ctx.fillText(formatVirtualMoney(row.balance), 980, y - 12);
    y += rowH;
  }
  return blobFromCanvas(canvas);
}


function renderMore() {
  const adminLinks = isPresident() ? `
    <button class="more-tile" data-view-switch="admin" type="button"><strong>Admin</strong></button>
    <button class="more-tile" data-view-switch="elevenmanage" type="button"><strong>Onze type</strong></button>` : '';
  return `
    <section class="card"><div class="card-head"><h2>Plus</h2></div></section>
    <section class="more-grid">
      <button class="more-tile" data-view-switch="trophy" type="button"><strong>Trophées</strong></button>
      <button class="more-tile" data-view-switch="archives" type="button"><strong>Archives</strong></button>
      <button class="more-tile" data-view-switch="collectiveStats" type="button"><strong>Stats collectives</strong></button>
      <button class="more-tile" data-view-switch="betting" type="button"><strong>COVxBet</strong></button>
      ${adminLinks}
    </section>`;
}

function renderHome() {
  const summary = computeSummary();
  const nextMatch = currentUpcomingInfo();
  const recentMatches = completedMatches().slice(0, 3);
  const history = recentHistorySummary(5);
  const canManage = canCompleteMatch();
  return `
    <section class="home-logout-row">
      <button class="secondary-btn" data-logout="1" type="button">Déconnecter</button>
    </section>

    ${isBallonOrActive() ? renderBallonOrHomeCard() : `
    <section class="card hero-card next-match-card">
      <div class="hero-grid hero-center next-match-home-grid">
        <div>
          <div class="eyebrow">Prochain match</div>
          <div class="next-match-date">${escapeHtml(nextMatch.dateLabel)}</div>
          <div class="next-match-time">${escapeHtml(nextMatch.time)}</div>
          ${isPresident() ? `<div class="match-day-picker"><input class="match-date-input" data-match-date-input="1" type="date" value="${escapeHtml(nextMatch.dateIso || '')}" /></div>` : ''}
        </div>
        ${canManage ? `
          <div class="home-actions-scroll">
            <button class="primary-btn" data-view-switch="completeMatch" type="button">Faire compo</button>
            ${isPresident() ? `<button class="secondary-btn" data-save-match-day="1" type="button">Jour de match</button>` : ''}
            ${isPresident() ? `<button class="secondary-btn" data-view-switch="modifyMatches" type="button">Modifier</button>` : ''}
          </div>
        ` : ''}
      </div>
    </section>

    `}

    <section class="card home-cup-card split">
      <div class="home-cup-stack">
        <div class="home-cup-split">
          <button class="home-cup-btn cov" data-view-switch="cup" type="button">
            <span>Vincennes Coupe</span>
          </button>
          <button class="home-cup-btn ucl" data-view-switch="ucl" type="button">
            <span>Champion's League</span>
          </button>
        </div>
        <button class="home-cup-btn supercup" data-view-switch="supercup" type="button">
          <span>Trophée des Champions</span>
        </button>
      </div>
    </section>

    <section class="card">
      <div class="card-head"><h2>Saison ${escapeHtml(currentSeasonDisplay())}</h2></div>
      <div class="card-body summary-grid">
        <div class="summary-tile"><div>Journée</div><div class="value">${summary.journee}</div></div>
        <div class="summary-tile"><div>Total buts</div><div class="value">${summary.totalButs}</div></div>
        <div class="summary-tile"><div>Total passes</div><div class="value">${summary.totalPasses}</div></div>
        <div class="summary-tile"><div>Moyenne présent</div><div class="value">${summary.moyennePresent}</div></div>
      </div>
    </section>

    <section class="section-stack">
      ${leaderSection('Classement', topPlayers('points'))}
      ${leaderSection('Buteurs', topPlayers('goals'))}
      ${seasonHasAssistStats(state.activeSeasonId) ? leaderSection('Passeurs', topPlayers('assists')) : ''}
    </section>

    <section class="card home-feature-actions-card">
      <div class="card-body action-grid home-feature-actions">
        <button class="feature-btn" data-open-feature="eleven" type="button">11 Type</button>
        <button class="feature-btn" data-open-feature="records" type="button">Résumé Saison</button>
      </div>
    </section>

    <section class="card">
      <div class="card-head"><h2>Résultats récents</h2></div>
      <div class="card-body results-list">
        ${recentMatches.length ? recentMatches.map(matchCard).join('') : '<div class="empty-state">Aucun match enregistré pour cette saison.</div>'}
      </div>
    </section>

    <section class="card">
      <div class="card-head"><h2>5 derniers matchs</h2></div>
      <div class="card-body recent-summary-grid">
        <div class="recent-summary-line yellow"><span>Victoire jaune</span><strong>${history.yellowWins}</strong></div>
        <div class="recent-summary-line"><span>Nul</span><strong>${history.draws}</strong></div>
        <div class="recent-summary-line blue"><span>Victoire bleu</span><strong>${history.blueWins}</strong></div>
        <div class="recent-goals-row"><span class="yellow">Buts jaune : <strong>${history.yellowGoals}</strong></span><span class="blue">Buts bleu : <strong>${history.blueGoals}</strong></span></div>
      </div>
    </section>
  `;
}

function sortPlayersForMode(mode) {
  const list = filteredPlayers(players());
  const sorters = {
    general: (a, b) => normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)),
    goals: (a, b) => Number(b.goals || 0) - Number(a.goals || 0),
    assists: (a, b) => Number(b.assists || 0) - Number(a.assists || 0),
    mvps: (a, b) => Number(b.mvps || 0) - Number(a.mvps || 0),
    presences: (a, b) => Number(b.presences || 0) - Number(a.presences || 0),
    absences: (a, b) => Number(b.absences || 0) - Number(a.absences || 0),
  };
  return list.sort((a, b) => sorters[mode](a, b) || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)));
}

function playerSortValue(player, key) {
  if (key === 'rating') return Number(playerOverallRating(player.playerId).rating || 0);
  if (key === 'form') return recentForm(player.playerId, 5).reduce((sum, item) => sum + (item.result === 'V' ? 3 : item.result === 'N' ? 1 : 0), 0);
  if (key === 'winrate') return Number(player.victoryRate || 0);
  return Number(player[key] || 0);
}

function playersV2List() {
  const status = ['active','archived','all'].includes(state.playersStatus) ? state.playersStatus : 'active';
  const source = players().filter((player) => {
    if (status === 'active' && isPlayerArchived(player)) return false;
    if (status === 'archived' && !isPlayerArchived(player)) return false;
    return true;
  });
  return source.sort((a, b) => normalizeString(a.displayName).localeCompare(normalizeString(b.displayName), 'fr', { sensitivity: 'base' }));
}

function playerRankLabel(player) {
  const rank = Number(player?.classement || 0);
  if (!rank || rank >= 999) return 'Classement —';
  return `Classement ${ordinal(rank)}`;
}

function renderPlayers() {
  const list = playersV2List();
  const countLabel = `${list.length} joueur${list.length > 1 ? 's' : ''}`;
  const statusButtons = [['active','Actifs'], ['archived','Archivés'], ['all','Tous']];
  const cardMarkup = list.map((player) => {
    const rating = playerOverallRating(player.playerId);
    const mainPos = getPlayerPositions(player)[0] || '—';
    return `
      <button class="player-card player-trigger players-v2-card" data-player-id="${escapeHtml(player.playerId)}" type="button">
        <img class="avatar" src="${avatarFor(player)}" alt="${escapeHtml(player.displayName)}" loading="lazy" />
        <div class="name">${escapeHtml(player.displayName)}</div>
        <div class="player-card-position">${escapeHtml(mainPos)} · note ${rating.rating}</div>
        <div class="meta"><span>${Number(player.matchesPlayed || 0)} MJ</span><span>${Number(player.points || 0)} pts</span></div>
        <div class="player-card-best">${escapeHtml(playerRankLabel(player))}</div>
        <div class="player-card-form">${recentFormDotsMarkup(player.playerId, 5)}</div>
      </button>`;
  }).join('');
  return `
    <section class="card players-toolbar-card">
      <div class="card-head"><h2>Joueurs</h2><div class="muted">${escapeHtml(countLabel)}</div></div>
      <div class="card-body tab-row compact-tabs players-status-tabs">
        ${statusButtons.map(([key, label]) => `<button class="tab-btn ${state.playersStatus === key ? 'active' : ''}" data-players-status="${key}" type="button">${label}</button>`).join('')}
      </div>
    </section>
    ${list.length ? `<section class="players-grid players-v2-grid">${cardMarkup}</section>` : `<section class="card center-card"><p>Aucun joueur trouvé.</p></section>`}
  `;
}

function renderResults() {
  const allMatches = filteredMatches(completedMatches());
  const next = currentUpcomingInfo();
  const labels = { all: 'Tous', yellow: 'Victoires Jaune', draw: 'Nul', blue: 'Victoires Bleu' };
  return `
    <section class="card hero-card">
      <div class="hero-grid hero-center">
        <div>
          <div class="eyebrow">Prochain match</div>
          <div class="next-match-date">${escapeHtml(next.dateLabel)}</div>
          <div class="next-match-time">${escapeHtml(next.time)}</div>
        </div>
      </div>
    </section>
    <section class="card">
      <div class="card-head"><h2>Anciens matchs</h2></div>
      <div class="card-body header-stack">
        <div class="tab-row compact-tabs" data-preserve-scroll-key="results-filters">
          ${Object.entries(labels).map(([key, label]) => `<button class="tab-btn ${state.resultsFilter === key ? 'active' : ''}" data-results-filter="${key}">${label}</button>`).join('')}
        </div>
      </div>
      <div class="card-body match-list">
        ${allMatches.length ? allMatches.map(matchCard).join('') : '<div class="empty-state">Aucun match ne correspond à ce filtre.</div>'}
      </div>
    </section>
  `;
}

function renderModifyMatches() {
  const all = completedMatches();
  return `
    <section class="card">
      <div class="card-head"><h2>Modifier un match</h2></div>
      <div class="card-body match-list">
        ${all.length ? all.map((match) => `
          <button class="result-row" data-edit-match="${escapeHtml(match.matchId)}" type="button">
            <div class="result-date">${escapeHtml(match.dateLabel)}</div>
            <div class="result-score-layout">
              <span class="team-label yellow">JAUNE</span>
              <div class="result-score-box">
                <span class="score-value yellow">${match.yellowScore}</span>
                <span class="score-dash">—</span>
                <span class="score-value blue">${match.blueScore}</span>
              </div>
              <span class="team-label blue">BLEU</span>
            </div>
          </button>`).join('') : '<div class="empty-state">Aucun match terminé à modifier.</div>'}
      </div>
    </section>
  `;
}

function renderCompo() {
  const source = currentCompoSource();
  const modeLabel = state.compoMode === 'field' ? 'Vue sobre' : 'Vue terrain';
  if (!source) {
    return `
      <section class="card center-card">
        <h2>Compo indisponible</h2>
        <p>Aucune compo disponible pour le moment.</p>
      </section>
    `;
  }
  const yellowSource = source?.yellowSlots || source?.yellowLines || source?.teamYellowPlayerIds || [];
  const blueSource = source?.blueSlots || source?.blueLines || source?.teamBluePlayerIds || [];
  return `
    <section class="card">
      <div class="card-head compo-head">
        <div>
          <h2>Compo du match</h2>
          <div class="compo-date-sub">${escapeHtml(source.dateLabel || currentUpcomingInfo().dateLabel)}</div>
        </div>
        <div class="compo-head-actions">
          ${canShareCompo() ? shareButtonMarkup(`data-share-compo-source="${source.matchId ? `match:${escapeHtml(source.matchId)}` : 'draft'}"`, 'tab-btn icon-only-btn') : ''}
          <button class="tab-btn active compo-toggle-btn" data-compo-toggle="1">${escapeHtml(modeLabel)}</button>
        </div>
      </div>
      <div class="card-body compo-shell ${state.compoMode === 'field' ? 'mode-field' : 'mode-simple'} compo-dual-grid">
        <section class="team-box compo-team-card yellow-soft">
          ${renderTeamCompo(yellowSource, 'yellow', state.compoMode, false)}
        </section>
        <section class="team-box compo-team-card blue-soft">
          ${renderTeamCompo(blueSource, 'blue', state.compoMode, false)}
        </section>
      </div>
    </section>
  `;
}



function completedMatchesChronological() {
  return completedMatches().sort((a, b) => String(a.dateIso || a.dateLabel || '').localeCompare(String(b.dateIso || b.dateLabel || '')) || String(a.matchId || '').localeCompare(String(b.matchId || '')));
}

function matchTeamForPlayer(match, playerId) {
  const yellow = normalizeDetailedSlots(match.yellowSlots, match.yellowLines, match.teamYellowPlayerIds || []);
  const blue = normalizeDetailedSlots(match.blueSlots, match.blueLines, match.teamBluePlayerIds || []);
  if (flattenDetailedSlots(yellow).includes(playerId)) return 'yellow';
  if (flattenDetailedSlots(blue).includes(playerId)) return 'blue';
  if ((match.teamYellowPlayerIds || []).includes(playerId)) return 'yellow';
  if ((match.teamBluePlayerIds || []).includes(playerId)) return 'blue';
  return null;
}

function goalsAndAssistsForPlayerInMatch(match, playerId) {
  let goals = 0;
  let assists = 0;
  [...(match.yellowGoals || []), ...(match.blueGoals || [])].forEach((goal) => {
    if (goal?.scorerPlayerId === playerId) goals += 1;
    if (goal?.assistPlayerId === playerId) assists += 1;
  });
  return { goals, assists };
}

function covCupNoteForMatch(player, match) {
  if (!player || player.isBye) return 0;
  const playerId = player.playerId;
  const team = matchTeamForPlayer(match, playerId);
  const present = presentIdsForCompletedMatch(match).has(playerId) && !!team;
  if (!present) return 0;
  const yellowScore = Number(match.yellowScore || 0);
  const blueScore = Number(match.blueScore || 0);
  const gf = team === 'yellow' ? yellowScore : blueScore;
  const ga = team === 'yellow' ? blueScore : yellowScore;
  const won = gf > ga;
  const draw = gf === ga;
  const { goals, assists } = goalsAndAssistsForPlayerInMatch(match, playerId);
  const isMvp = match.yellowMvpPlayerId === playerId || match.blueMvpPlayerId === playerId;
  let note = 50;
  note += won ? 18 : draw ? 9 : 0;
  note += Math.min(25, goals * 8 + assists * 5 + (isMvp ? 10 : 0));
  const main = String(getPlayerPositions(player)[0] || '').toUpperCase();
  if (main === 'GB') {
    note += won ? 6 : draw ? 3 : 0;
    note += ga === 0 ? 10 : ga === 1 ? 5 : 0;
  } else if (['DC','DD','DG'].includes(main) || main.startsWith('D')) {
    note += won ? 5 : draw ? 3 : 0;
    note += ga === 0 ? 8 : ga === 1 ? 4 : 0;
  } else if (main.startsWith('M')) {
    note += won ? 3 : 0;
  }
  return clampNumber(Math.round(note), 0, 100);
}

function covCupPhaseScore(player, startDay, endDay, matchesAsc = completedMatchesChronological()) {
  if (!player || player.isBye) return 0;
  return matchesAsc.reduce((sum, match, index) => {
    const day = index + 1;
    if (day < startDay || day > endDay) return sum;
    return sum + covCupNoteForMatch(player, match);
  }, 0);
}

function covCupRankingTie(player) {
  const rank = Number(player?.classement || 9999);
  return Number.isFinite(rank) && rank > 0 ? rank : 9999;
}

function makeByePlayer(index = 1) {
  const n = Number(index || 1);
  return { playerId: `__bye_${n}`, displayName: n === 1 ? 'Écurie' : `Écurie_${n}`, classement: 9999 + n, isBye: true, preferredPositions: [] };
}

function covGroupCountForPlayers(count = 0) {
  return Math.max(1, Math.ceil(Math.max(1, Number(count || 1)) / 4));
}

function covPadPlayersToGroups(players = []) {
  const groupCount = covGroupCountForPlayers(players.length);
  const padded = [...players];
  let byeIndex = 1;
  while (padded.length < groupCount * 4) padded.push(makeByePlayer(byeIndex++));
  return { groupCount, players: padded };
}

function covCupBaseGoalsFromScore(score = 0) {
  const value = Math.max(0, Number(score || 0));
  return Math.floor(value / 100);
}

function covCupGoalMarginFromAverageGap(gap = 0) {
  const value = Math.abs(Number(gap || 0));
  if (value >= 15) return 4;
  if (value >= 8) return 3;
  if (value >= 3) return 2;
  return 1;
}

function covCupVirtualScore(scoreA = 0, scoreB = 0, startDay = 1, endDay = startDay, winner = null, a = null, b = null) {
  if (a?.isBye && b?.isBye) return { displayScoreA: 0, displayScoreB: 0, shootoutA: null, shootoutB: null };
  if (a?.isBye) return { displayScoreA: 0, displayScoreB: 3, shootoutA: null, shootoutB: null };
  if (b?.isBye) return { displayScoreA: 3, displayScoreB: 0, shootoutA: null, shootoutB: null };

  const days = Math.max(1, Number(endDay || 0) - Number(startDay || 0) + 1);
  const averageA = Number(scoreA || 0) / days;
  const averageB = Number(scoreB || 0) / days;

  if (Number(scoreA || 0) === Number(scoreB || 0)) {
    const winnerIsA = winner?.playerId === a?.playerId;
    const winnerIsB = winner?.playerId === b?.playerId;
    return {
      displayScoreA: 2,
      displayScoreB: 2,
      shootoutA: winnerIsA ? 3 : winnerIsB ? 0 : null,
      shootoutB: winnerIsB ? 3 : winnerIsA ? 0 : null,
    };
  }

  const aWins = Number(scoreA || 0) > Number(scoreB || 0);
  const baseGoalsA = covCupBaseGoalsFromScore(scoreA);
  const baseGoalsB = covCupBaseGoalsFromScore(scoreB);
  const margin = covCupGoalMarginFromAverageGap(averageA - averageB);
  return {
    displayScoreA: aWins ? baseGoalsA + margin : baseGoalsA,
    displayScoreB: aWins ? baseGoalsB : baseGoalsB + margin,
    shootoutA: null,
    shootoutB: null,
  };
}

function covCupDisplayScoreText(duel) {
  const a = Number.isFinite(Number(duel?.displayScoreA)) ? Number(duel.displayScoreA) : Number(duel?.scoreA || 0);
  const b = Number.isFinite(Number(duel?.displayScoreB)) ? Number(duel.displayScoreB) : Number(duel?.scoreB || 0);
  return `${a} - ${b}`;
}

function covCupShootoutText(duel) {
  if (!duel || duel.shootoutA === null || duel.shootoutA === undefined || duel.shootoutB === null || duel.shootoutB === undefined) return '';
  return `TAB ${Number(duel.shootoutA || 0)} - ${Number(duel.shootoutB || 0)}`;
}

function covCupComparePlayers(a, b, startDay, endDay, matchesAsc = completedMatchesChronological()) {
  const scoreA = covCupPhaseScore(a, startDay, endDay, matchesAsc);
  const scoreB = covCupPhaseScore(b, startDay, endDay, matchesAsc);
  let winner = null;
  if (a?.isBye && b?.isBye) winner = null;
  else if (a?.isBye) winner = b;
  else if (b?.isBye) winner = a;
  else if (scoreA > scoreB) winner = a;
  else if (scoreB > scoreA) winner = b;
  else winner = covCupRankingTie(a) <= covCupRankingTie(b) ? a : b;
  const virtualScore = covCupVirtualScore(scoreA, scoreB, startDay, endDay, winner, a, b);
  return { a, b, scoreA, scoreB, ...virtualScore, winner, startDay, endDay };
}

function covCupParticipants() {
  const aggregate = aggregatePlayersFromMatches(completedMatches());
  const byId = new Map(aggregate.map((player) => [player.playerId, player]));
  const base = rankingPlayers(activePlayers()).map((player) => ({ ...(byId.get(player.playerId) || player), ...player }));
  return base
    .filter((player) => !isPlayerArchived(player) && !isPlayerExcludedFromRanking(player))
    .sort((a, b) => covCupRankingTie(a) - covCupRankingTie(b) || Number(b.points || 0) - Number(a.points || 0) || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)));
}

function covCupShuffleSeed(participants = []) {
  const ids = [...participants].map((player) => String(player?.playerId || '')).sort().join('|');
  return `${state.activeSeasonId || 'season'}|${ids}`;
}

function seededHash(input = '') {
  let hash = 2166136261;
  const value = String(input || '');
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function seededRandomFactory(seedValue = '') {
  let seed = seededHash(seedValue) || 1;
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function covCupDrawPlayers(participants = covCupParticipants()) {
  const list = [...participants].sort((a, b) => normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)) || String(a.playerId || '').localeCompare(String(b.playerId || '')));
  const random = seededRandomFactory(covCupShuffleSeed(list));
  for (let index = list.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [list[index], list[swapIndex]] = [list[swapIndex], list[index]];
  }
  return list;
}

function covCupDrawRecord() {
  const record = seasonData()?.covCupDraw || null;
  return record && Array.isArray(record.groups) ? record : null;
}

function covCupPlayerFromDrawEntry(entry) {
  if (!entry) return null;
  if (entry.isBye || String(entry.playerId || '').startsWith('__bye_')) {
    const id = String(entry.playerId || '__bye_1');
    const n = Number(String(id).replace(/\D+/g, '') || 1);
    return { ...makeByePlayer(n || 1), displayName: entry.displayName || 'Écurie' };
  }
  return playerById(entry.playerId) || covCupParticipants().find((player) => player.playerId === entry.playerId) || null;
}

function covCupGroupsFromDraw(record = covCupDrawRecord()) {
  if (!record || !Array.isArray(record.groups)) return null;
  const groups = record.groups.map((group, groupIndex) => ({
    name: group.name || String.fromCharCode(65 + groupIndex),
    players: (group.players || []).map(covCupPlayerFromDrawEntry).filter(Boolean),
  })).filter((group) => group.players.length);
  return groups.length ? groups : null;
}

function covCupDrawIsComplete(record = covCupDrawRecord()) {
  const groups = covCupGroupsFromDraw(record);
  if (!groups?.length) return false;
  if (groups.some((group) => group.players.length !== 4)) return false;
  const realIds = groups.flatMap((group) => group.players.filter((player) => !player.isBye).map((player) => player.playerId));
  const expectedIds = covCupParticipants().map((player) => player.playerId);
  if (new Set(realIds).size !== realIds.length) return false;
  return expectedIds.every((id) => realIds.includes(id));
}

function covCupSerializeGroups(groups = []) {
  return groups.map((group) => ({
    name: group.name,
    players: (group.players || []).map((player) => ({
      playerId: player.playerId,
      displayName: player.displayName || playerLabel(player),
      isBye: !!player.isBye,
    })),
  }));
}

function covCupCreateRandomDrawGroups() {
  const participants = covCupParticipants();
  const sorted = [...participants].sort((a, b) => normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)) || String(a.playerId || '').localeCompare(String(b.playerId || '')));
  const random = seededRandomFactory(`${Date.now()}|${Math.random()}|${state.activeSeasonId || 'season'}|${sorted.map((player) => player.playerId).join('|')}`);
  for (let index = sorted.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [sorted[index], sorted[swapIndex]] = [sorted[swapIndex], sorted[index]];
  }
  const prepared = covPadPlayersToGroups(sorted);
  const groups = Array.from({ length: prepared.groupCount }, (_, index) => ({ name: String.fromCharCode(65 + index), players: [] }));
  prepared.players.forEach((player, index) => {
    const groupIndex = Math.floor(index / 4);
    groups[groupIndex].players.push(player);
  });
  return groups;
}

async function saveCovCupDraw() {
  const groups = covCupCreateRandomDrawGroups();
  const draw = {
    generatedAt: new Date().toISOString(),
    groups: covCupSerializeGroups(groups),
  };
  const season = { ...(seasonData() || {}) };
  state.root = {
    ...(state.root || {}),
    seasons: {
      ...(state.root?.seasons || {}),
      [state.activeSeasonId]: { ...season, covCupDraw: draw },
    },
  };
  cacheRoot(state.root);
  await set(ref(db, `/seasons/${state.activeSeasonId}/covCupDraw`), draw);
  return draw;
}

function covCupGroups(participants = covCupParticipants()) {
  const savedGroups = covCupGroupsFromDraw();
  if (covCupDrawIsComplete() && savedGroups?.length) return savedGroups;
  const drawnPlayers = covCupDrawPlayers(participants);
  const prepared = covPadPlayersToGroups(drawnPlayers);
  const groups = Array.from({ length: prepared.groupCount }, (_, index) => ({ name: String.fromCharCode(65 + index), players: [] }));
  prepared.players.forEach((player, index) => {
    const groupIndex = Math.floor(index / 4);
    groups[groupIndex].players.push(player);
  });
  return groups;
}

function covCupGroupPairings(players) {
  const [p1, p2, p3, p4] = players;
  return [
    { label: 'Tour 1', startDay: 1, endDay: 3, pairs: [[p1, p4], [p2, p3]] },
    { label: 'Tour 2', startDay: 4, endDay: 6, pairs: [[p1, p3], [p4, p2]] },
    { label: 'Tour 3', startDay: 7, endDay: 9, pairs: [[p1, p2], [p3, p4]] },
  ];
}

function covCupBuild() {
  const matchesAsc = completedMatchesChronological();
  const lastDay = matchesAsc.length;
  const participants = covCupParticipants();
  const groups = covCupGroups(participants).map((group) => {
    const table = new Map(group.players.map((player) => [player.playerId, { player, pts: 0, diff: 0, total: 0, best: 0, played: 0 }]));
    const duels = [];
    covCupGroupPairings(group.players).forEach((round) => {
      round.pairs.forEach(([a, b]) => {
        const duel = covCupComparePlayers(a, b, round.startDay, round.endDay, matchesAsc);
        duels.push({ ...duel, label: round.label, group: group.name });
        if (!duel.winner) return;
        const rowA = table.get(a.playerId);
        const rowB = table.get(b.playerId);
        if (!a.isBye) { rowA.played += 1; rowA.diff += duel.scoreA - duel.scoreB; rowA.total += duel.scoreA; rowA.best = Math.max(rowA.best, duel.scoreA); }
        if (!b.isBye) { rowB.played += 1; rowB.diff += duel.scoreB - duel.scoreA; rowB.total += duel.scoreB; rowB.best = Math.max(rowB.best, duel.scoreB); }
        if (a.isBye || b.isBye) {
          if (!duel.winner.isBye) table.get(duel.winner.playerId).pts += 3;
        } else if (duel.scoreA === duel.scoreB) {
          table.get(duel.winner.playerId).pts += 3;
        } else {
          table.get(duel.winner.playerId).pts += 3;
        }
      });
    });
    const standings = [...table.values()].sort((a, b) => Number(b.pts || 0) - Number(a.pts || 0)
      || Number(b.diff || 0) - Number(a.diff || 0)
      || Number(b.total || 0) - Number(a.total || 0)
      || Number(b.best || 0) - Number(a.best || 0)
      || covCupRankingTie(a.player) - covCupRankingTie(b.player)
      || normalizeString(a.player.displayName).localeCompare(normalizeString(b.player.displayName))
    );
    return { ...group, standings, duels };
  });

  const seeds = groups.flatMap((group) => (group.standings || []).slice(0, 2))
    .sort((a, b) => (a.player.isBye ? 1 : 0) - (b.player.isBye ? 1 : 0)
      || Number(b.pts || 0) - Number(a.pts || 0)
      || Number(b.diff || 0) - Number(a.diff || 0)
      || Number(b.total || 0) - Number(a.total || 0)
      || covCupRankingTie(a.player) - covCupRankingTie(b.player)
    ).map((row) => row.player)
    .slice(0, 16);
  let knockoutByeIndex = 1;
  while (seeds.length < 16) seeds.push(makeByePlayer(knockoutByeIndex++));

  const phases = [
    { key: 'r16', title: '8èmes', startDay: 10, endDay: 15, count: 8 },
    { key: 'qf', title: 'Quarts', startDay: 16, endDay: 21, count: 4 },
    { key: 'sf', title: 'Demies', startDay: 22, endDay: 27, count: 2 },
    { key: 'final', title: 'Finale', startDay: 28, endDay: 36, count: 1 },
  ];
  const rounds = [];
  let current = Array.from({ length: 8 }, (_, index) => [seeds[index], seeds[15 - index]]);
  for (const phase of phases) {
    const duels = current.map(([a, b]) => covCupComparePlayers(a, b, phase.startDay, phase.endDay, matchesAsc));
    rounds.push({ ...phase, duels });
    if (lastDay < phase.endDay) break;
    current = duels.map((duel) => duel.winner).filter(Boolean).reduce((pairs, player, index, list) => {
      if (index % 2 === 0) pairs.push([player, list[index + 1] || makeByePlayer(index + 1)]);
      return pairs;
    }, []);
  }
  const finalRound = rounds.find((round) => round.key === 'final');
  const winner = finalRound && lastDay >= 36 ? finalRound.duels[0]?.winner : null;
  return { participants, groups, seeds, rounds, winner, lastDay, matchesAsc };
}

function playerLabel(player) {
  return String(player?.displayName || '—').toUpperCase();
}

function renderCovCupAdminCard() {
  return '';
}


function covCupPhaseConfigs() {
  return [
    { key: 'groups', title: 'Phase groupe', shortTitle: 'Phase groupe', startDay: 1, endDay: 9 },
    { key: 'r16', title: '8ème', shortTitle: '8ème', startDay: 10, endDay: 15 },
    { key: 'qf', title: 'Quart', shortTitle: 'Quart', startDay: 16, endDay: 21 },
    { key: 'sf', title: 'Demi', shortTitle: 'Demi', startDay: 22, endDay: 27 },
    { key: 'final', title: 'Finale', shortTitle: 'Finale', startDay: 28, endDay: 36 },
    { key: 'winner', title: 'Vainqueur', shortTitle: 'Vainqueur', startDay: 36, endDay: 36 },
  ];
}

function covCupCurrentPhaseKey(lastDay = completedMatchesChronological().length) {
  if (lastDay >= 28) return 'final';
  if (lastDay >= 22) return 'sf';
  if (lastDay >= 16) return 'qf';
  if (lastDay >= 10) return 'r16';
  return 'groups';
}

function covCupPhaseIsAvailable(phase, cup) {
  if (!phase) return false;
  if (phase.key === 'groups') return cup.lastDay >= 1;
  if (phase.key === 'winner') return cup.lastDay >= 36 && !!cup.winner;
  return cup.lastDay >= phase.startDay;
}

function covCupWaitingMessage(phase) {
  if (!phase || phase.key === 'groups') return 'En attente.';
  if (phase.key === 'winner') return 'En attente de la finale.';
  return 'En attente de la phase précédente.';
}

function renderCovCupHomeButton() {
  return `
    <section class="card home-cup-card split">
      <div class="home-cup-stack">
        <div class="home-cup-split">
          <button class="home-cup-btn cov" data-view-switch="cup" type="button">
            <span>Vincennes Coupe</span>
          </button>
          <button class="home-cup-btn ucl" data-view-switch="ucl" type="button">
            <span>Champion's League</span>
          </button>
        </div>
        <button class="home-cup-btn supercup" data-view-switch="supercup" type="button">
          <span>Trophée des Champions</span>
        </button>
      </div>
    </section>
  `;
}

function renderCovCupPhaseButtons(cup) {
  const selected = state.cupPhase || covCupCurrentPhaseKey(cup.lastDay);
  const current = covCupCurrentPhaseKey(cup.lastDay);
  return `
    <div class="cup-phase-tabs" data-preserve-scroll-key="cup-phase-tabs">
      ${covCupPhaseConfigs().map((phase) => `
        <button class="tab-btn cup-phase-btn ${selected === phase.key ? 'active' : ''} ${current === phase.key ? 'current' : ''}" data-cup-phase="${phase.key}" type="button">
          ${phase.shortTitle}
        </button>
      `).join('')}
    </div>
  `;
}


function renderCovCupShareButtons() {
  if (!isPresident()) return '';
  return `
    <div class="cup-share-tabs" data-preserve-scroll-key="cup-share-tabs">
      <button class="primary-btn cup-share-btn cup-draw-btn" data-open-cup-draw="1" type="button">Tirage</button>
      ${covCupPhaseConfigs().map((phase) => `<button class="secondary-btn cup-share-btn" data-share-cup-phase="${phase.key}" type="button">Partager ${phase.shortTitle}</button>`).join('')}
    </div>
  `;
}

function restoreCupScrollBars() {
  const phaseTabs = els.viewMount?.querySelector('.cup-phase-tabs');
  const groupTabs = els.viewMount?.querySelector('.cup-group-tabs');
  const shareTabs = els.viewMount?.querySelector('.cup-share-tabs');
  if (phaseTabs) phaseTabs.scrollLeft = state.cupPhaseScrollLeft || 0;
  if (groupTabs) groupTabs.scrollLeft = state.cupGroupScrollLeft || 0;
  if (shareTabs) shareTabs.scrollLeft = state.cupShareScrollLeft || 0;
}

function renderCovCupGroups(cup) {
  const groups = cup.groups || [];
  if (!groups.length) return '<section class="card"><div class="card-body empty-state">En attente.</div></section>';
  const selectedGroupName = groups.some((group) => group.name === state.cupGroup) ? state.cupGroup : groups[0].name;
  state.cupGroup = selectedGroupName;
  const group = groups.find((item) => item.name === selectedGroupName) || groups[0];
  const rows = group.standings || [];
  return `
    <section class="card cup-groups-card">
      <div class="card-body cup-group-tabs" data-preserve-scroll-key="cup-group-tabs">
        ${groups.map((item) => `<button class="tab-btn ${item.name === selectedGroupName ? 'active' : ''}" data-cup-group="${item.name}" type="button">Groupe ${item.name}</button>`).join('')}
      </div>
      <div class="card-body cup-group-panel">
        <div class="cup-group-title">Groupe ${escapeHtml(group.name)}</div>
        <div class="cup-group-header"><span>Nom</span><span>Points</span><span>Note</span></div>
        <div class="cup-standings-list">
          ${rows.map((row, index) => {
            const qualified = index < 2;
            const playerName = String(row.player?.displayName || '').toUpperCase();
            return `
              <div class="cup-standings-row cup-group-row ${qualified ? 'qualified' : 'eliminated'}">
                <div class="cup-player-main cup-player-name">
                  <strong>${escapeHtml(playerName)}</strong>
                </div>
                <div class="cup-score-block cup-points-block"><strong>${Number(row.pts || 0)}</strong><span>pts</span></div>
                <div class="cup-score-block cup-note-block"><strong>${Number(row.total || 0)}</strong><span>note</span></div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderCovCupKnockout(cup, phase) {
  const round = cup.rounds.find((item) => item.key === phase.key);
  if (!round) {
    return `<section class="card"><div class="card-body empty-state">${escapeHtml(covCupWaitingMessage(phase))}</div></section>`;
  }
  return `
    <section class="card cup-round-card">
      <div class="card-body cup-duel-list">
        ${round.duels.map((duel) => {
          const aWin = duel.winner?.playerId === duel.a?.playerId;
          const bWin = duel.winner?.playerId === duel.b?.playerId;
          return `
            <div class="cup-duel-row">
              <div class="cup-duel-player ${aWin ? 'winner' : ''}">
                ${duel.a?.isBye ? `<div class="cup-bye">${escapeHtml(playerLabel(duel.a))}</div>` : `<img class="cup-avatar" src="${avatarFor(duel.a)}" alt="${escapeHtml(duel.a?.displayName || '')}" loading="lazy" />`}
                <span>${escapeHtml(playerLabel(duel.a))}</span>
              </div>
              <div class="cup-duel-score">
                <strong>${escapeHtml(covCupDisplayScoreText(duel))}</strong>
                ${covCupShootoutText(duel) ? `<small class="cup-duel-tab">${escapeHtml(covCupShootoutText(duel))}</small>` : ''}
              </div>
              <div class="cup-duel-player right ${bWin ? 'winner' : ''}">
                <span>${escapeHtml(playerLabel(duel.b))}</span>
                ${duel.b?.isBye ? `<div class="cup-bye">${escapeHtml(playerLabel(duel.b))}</div>` : `<img class="cup-avatar" src="${avatarFor(duel.b)}" alt="${escapeHtml(duel.b?.displayName || '')}" loading="lazy" />`}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;
}


function cupWinnerTemplate(player) {
  const family = avatarFamily(player) === '2' ? '2' : '1';
  return assetPath(`WinCup_N${family}`, `WinCup_N${family}.webp`);
}

function championsLeagueWinnerTemplate(player) {
  const family = avatarFamily(player) === '2' ? '2' : '1';
  return assetPath(`UclWinner_N${family}`, `UclWinner_N${family}.webp`);
}


function superCupWinnerTemplate(player) {
  const family = avatarFamily(player) === '2' ? '2' : '1';
  return assetPath(`SuperCup_N${family}`, `SuperCup_N${family}.webp`);
}

function superCupFirstName(player) {
  const name = String(player?.displayName || '').trim();
  return name ? name.split(/\s+/)[0] : '';
}

function superCupVirtualScore(scoreA = 0, scoreB = 0, commonCount = 0, winner = null, a = null, b = null) {
  const baseGoalsA = covCupBaseGoalsFromScore(scoreA);
  const baseGoalsB = covCupBaseGoalsFromScore(scoreB);
  if (Number(scoreA || 0) === Number(scoreB || 0)) {
    const winnerIsA = winner?.playerId === a?.playerId;
    const winnerIsB = winner?.playerId === b?.playerId;
    return {
      displayScoreA: baseGoalsA,
      displayScoreB: baseGoalsB,
      shootoutA: winnerIsA ? 5 : winnerIsB ? 3 : null,
      shootoutB: winnerIsB ? 5 : winnerIsA ? 3 : null,
    };
  }
  const matchesCount = Math.max(1, Number(commonCount || 0));
  const averageGap = (Number(scoreA || 0) - Number(scoreB || 0)) / matchesCount;
  const margin = covCupGoalMarginFromAverageGap(averageGap);
  const aWins = Number(scoreA || 0) > Number(scoreB || 0);
  return {
    displayScoreA: aWins ? baseGoalsA + margin : baseGoalsA,
    displayScoreB: aWins ? baseGoalsB : baseGoalsB + margin,
    shootoutA: null,
    shootoutB: null,
  };
}

function superCupBuild() {
  const cupWinner = covCupBuild().winner;
  const uclWinner = championsLeagueBuild().winner;
  const duel = {
    a: cupWinner && !cupWinner.isBye ? cupWinner : null,
    b: uclWinner && !uclWinner.isBye ? uclWinner : null,
    commonMatches: [],
    commonCount: 0,
    scoreA: 0,
    scoreB: 0,
    displayScoreA: 0,
    displayScoreB: 0,
    shootoutA: null,
    shootoutB: null,
    winner: null,
    sameWinner: false,
    isReady: false,
  };
  if (!duel.a || !duel.b) return duel;
  duel.isReady = true;
  duel.sameWinner = duel.a.playerId === duel.b.playerId;
  duel.commonMatches = completedMatchesChronological().filter((match) => {
    const aPresent = presentIdsForCompletedMatch(match).has(duel.a.playerId) && !!matchTeamForPlayer(match, duel.a.playerId);
    const bPresent = presentIdsForCompletedMatch(match).has(duel.b.playerId) && !!matchTeamForPlayer(match, duel.b.playerId);
    return aPresent && bPresent;
  });
  duel.commonCount = duel.commonMatches.length;
  duel.scoreA = duel.commonMatches.reduce((sum, match) => sum + covCupNoteForMatch(duel.a, match), 0);
  duel.scoreB = duel.commonMatches.reduce((sum, match) => sum + covCupNoteForMatch(duel.b, match), 0);
  if (duel.sameWinner) {
    duel.winner = duel.a;
    duel.scoreB = duel.scoreA;
  } else if (duel.scoreA > duel.scoreB) duel.winner = duel.a;
  else if (duel.scoreB > duel.scoreA) duel.winner = duel.b;
  else duel.winner = covCupRankingTie(duel.a) <= covCupRankingTie(duel.b) ? duel.a : duel.b;
  Object.assign(duel, superCupVirtualScore(duel.scoreA, duel.scoreB, duel.commonCount, duel.winner, duel.a, duel.b));
  return duel;
}

function renderSuperCupFilterTabs() {
  const selected = state.superCupTab || 'match';
  return `
    <div class="supercup-filter-tabs">
      <button class="tab-btn supercup-filter-btn ${selected === 'match' ? 'active' : ''}" data-supercup-tab="match" type="button">Match</button>
      <button class="tab-btn supercup-filter-btn ${selected === 'winner' ? 'active' : ''}" data-supercup-tab="winner" type="button">Vainqueur</button>
    </div>
  `;
}

function renderSuperCupShareButtons() {
  if (!isPresident()) return '';
  return `
    <div class="supercup-share-tabs">
      <button class="secondary-btn cup-share-btn" data-share-supercup="match" type="button">Partager Match</button>
      <button class="secondary-btn cup-share-btn" data-share-supercup="winner" type="button">Partager Vainqueur</button>
    </div>
  `;
}

function renderSuperCupWinnerCard(duel) {
  if (!duel?.winner) return `<section class="card"><div class="card-body empty-state">—</div></section>`;
  return `
    <section class="card cup-winner-card supercup-winner-card">
      <div class="card-body cup-winner-body">
        <div class="cup-winner-visual">
          <img class="cup-winner-image" src="${superCupWinnerTemplate(duel.winner)}" alt="" loading="lazy" />
          <div class="cup-winner-season-top">${escapeHtml(currentSeasonDisplay())}</div>
          <div class="cup-winner-plaque">
            <div class="cup-winner-name">${escapeHtml(String(duel.winner.displayName || '').toUpperCase())}</div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderSuperCupMatchCard(duel) {
  if (!duel.isReady || !duel.a || !duel.b) return `<section class="card"><div class="card-body empty-state">—</div></section>`;
  const tabText = (!duel.sameWinner && covCupShootoutText(duel)) ? covCupShootoutText(duel) : '';
  return `
    <section class="card supercup-match-card">
      <div class="card-body supercup-match-body">
        <div class="supercup-versus-layout">
          <div class="supercup-side supercup-side-left">
            <div class="supercup-face-name">${escapeHtml(superCupFirstName(duel.a))}</div>
            <img class="supercup-face-avatar" src="${avatarFor(duel.a)}" alt="" loading="lazy" />
            <div class="supercup-face-score">${duel.displayScoreA}</div>
          </div>
          <div class="supercup-vs-wrap">
            <div class="supercup-vs-text">VS</div>
            ${tabText ? `<div class="supercup-face-tab">${escapeHtml(tabText)}</div>` : ''}
          </div>
          <div class="supercup-side supercup-side-right">
            <div class="supercup-face-name">${escapeHtml(superCupFirstName(duel.b))}</div>
            <img class="supercup-face-avatar" src="${avatarFor(duel.b)}" alt="" loading="lazy" />
            <div class="supercup-face-score">${duel.displayScoreB}</div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderSuperCup() {
  const duel = superCupBuild();
  const active = state.superCupTab || 'match';
  return `
    <section class="cup-page supercup-page">
      <section class="card cup-nav-card"><div class="card-body">${renderSuperCupFilterTabs()}</div></section>
      ${renderSuperCupShareButtons() ? `<section class="card cup-nav-card"><div class="card-body">${renderSuperCupShareButtons()}</div></section>` : ''}
      ${active === 'winner' ? renderSuperCupWinnerCard(duel) : renderSuperCupMatchCard(duel)}
    </section>
  `;
}

function renderCovCupWinner(cup) {
  if (!cup.winner || cup.winner.isBye) {
    return `<section class="card"><div class="card-body empty-state">${escapeHtml(covCupWaitingMessage({ key: 'winner' }))}</div></section>`;
  }
  const player = cup.winner;
  const template = cupWinnerTemplate(player);
  return `
    <section class="card cup-winner-card">
      <div class="card-body cup-winner-body">
        <div class="cup-winner-visual">
          <img class="cup-winner-image" src="${template}" alt="Vainqueur de la coupe" loading="lazy" />
          <div class="cup-winner-season-top">${escapeHtml(currentSeasonDisplay())}</div>
          <div class="cup-winner-plaque">
            <div class="cup-winner-name">${escapeHtml(String(player.displayName || '').toUpperCase())}</div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderCovCup() {
  const cup = covCupBuild();
  if (!state.cupPhase) state.cupPhase = covCupCurrentPhaseKey(cup.lastDay);
  const phases = covCupPhaseConfigs();
  const selectedPhase = phases.find((phase) => phase.key === state.cupPhase) || phases[0];
  const available = covCupPhaseIsAvailable(selectedPhase, cup);
  const content = available
    ? (selectedPhase.key === 'groups'
      ? renderCovCupGroups(cup)
      : selectedPhase.key === 'winner'
        ? renderCovCupWinner(cup)
        : renderCovCupKnockout(cup, selectedPhase))
    : `<section class="card"><div class="card-body empty-state">${escapeHtml(covCupWaitingMessage(selectedPhase))}</div></section>`;
  return `
    <section class="cup-page">
      <section class="card cup-nav-card"><div class="card-body">${renderCovCupPhaseButtons(cup)}${renderCovCupShareButtons()}</div></section>
      ${content}
    </section>
  `;
}


function championsLeagueParticipants() {
  const aggregate = aggregatePlayersFromMatches(completedMatches());
  const byId = new Map(aggregate.map((player) => [player.playerId, player]));
  const base = rankingPlayers(activePlayers()).map((player) => ({ ...(byId.get(player.playerId) || player), ...player }));
  return base
    .filter((player) => !isPlayerArchived(player) && !isPlayerExcludedFromRanking(player))
    .sort((a, b) => covCupRankingTie(a) - covCupRankingTie(b) || Number(b.points || 0) - Number(a.points || 0) || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)));
}

function championsLeaguePointsFromNote(note = 0) {
  const value = Number(note || 0);
  if (value >= 82) return 3;
  if (value >= 65) return 1;
  return 0;
}

function championsLeagueLeagueRows(participants = championsLeagueParticipants(), matchesAsc = completedMatchesChronological()) {
  return participants.map((player) => {
    const notes = matchesAsc.slice(0, 18)
      .filter((match) => matchTeamForPlayer(match, player.playerId))
      .map((match) => covCupNoteForMatch(player, match));
    const total = notes.reduce((sum, value) => sum + value, 0);
    const played = notes.length;
    const average = played ? total / played : 0;
    const points = notes.reduce((sum, value) => sum + championsLeaguePointsFromNote(value), 0);
    return { player, total, played, average, points };
  }).sort((a, b) => Number(b.points || 0) - Number(a.points || 0)
      || Number(b.total || 0) - Number(a.total || 0)
      || Number(b.average || 0) - Number(a.average || 0)
      || covCupRankingTie(a.player) - covCupRankingTie(b.player)
      || normalizeString(a.player.displayName).localeCompare(normalizeString(b.player.displayName))
    );
}

function championsLeaguePhaseConfigs() {
  return [
    { key: 'league', title: 'Ligue', shortTitle: 'Ligue', startDay: 1, endDay: 18 },
    { key: 'playoff', title: 'Barrage', shortTitle: 'Barrage', startDay: 19, endDay: 22 },
    { key: 'r16', title: '8ème', shortTitle: '8ème', startDay: 23, endDay: 26 },
    { key: 'qf', title: 'Quart', shortTitle: 'Quart', startDay: 27, endDay: 30 },
    { key: 'sf', title: 'Demi', shortTitle: 'Demi', startDay: 31, endDay: 33 },
    { key: 'final', title: 'Finale', shortTitle: 'Finale', startDay: 34, endDay: 36 },
    { key: 'winner', title: 'Vainqueur', shortTitle: 'Vainqueur', startDay: 36, endDay: 36 },
  ];
}

function championsLeagueBuild() {
  const matchesAsc = completedMatchesChronological();
  const lastDay = matchesAsc.length;
  const participants = championsLeagueParticipants();
  const leagueRows = championsLeagueLeagueRows(participants, matchesAsc);
  const direct = leagueRows.slice(0, 8).map((row) => row.player);
  const playoffRows = leagueRows.slice(8, 24);
  const playoffPairs = [];
  for (let i = 0; i < 8; i += 1) playoffPairs.push([playoffRows[i]?.player || makeByePlayer(201 + i), playoffRows[15 - i]?.player || makeByePlayer(301 + i)]);
  const playoffRound = { key: 'playoff', title: 'Barrage', startDay: 19, endDay: 22, duels: playoffPairs.map(([a, b]) => covCupComparePlayers(a, b, 19, 22, matchesAsc)) };
  const playoffWinners = playoffRound.duels.map((duel) => duel.winner || makeByePlayer(401)).filter(Boolean);
  const r16Seeds = [...direct, ...playoffWinners];
  while (r16Seeds.length < 16) r16Seeds.push(makeByePlayer(500 + r16Seeds.length));
  const rounds = [playoffRound];
  const knockoutPhases = [
    { key: 'r16', title: '8ème', startDay: 23, endDay: 26 },
    { key: 'qf', title: 'Quart', startDay: 27, endDay: 30 },
    { key: 'sf', title: 'Demi', startDay: 31, endDay: 33 },
    { key: 'final', title: 'Finale', startDay: 34, endDay: 36 },
  ];
  let currentPairs = Array.from({ length: 8 }, (_, index) => [r16Seeds[index], r16Seeds[15 - index]]);
  for (const phase of knockoutPhases) {
    const duels = currentPairs.map(([a, b]) => covCupComparePlayers(a, b, phase.startDay, phase.endDay, matchesAsc));
    rounds.push({ ...phase, duels });
    if (lastDay < phase.endDay) break;
    const winners = duels.map((duel) => duel.winner).filter(Boolean);
    currentPairs = winners.reduce((pairs, player, index, list) => {
      if (index % 2 === 0) pairs.push([player, list[index + 1] || makeByePlayer(600 + index)]);
      return pairs;
    }, []);
  }
  const finalRound = rounds.find((round) => round.key === 'final');
  const winner = finalRound && lastDay >= 36 ? finalRound.duels[0]?.winner : null;
  return { participants, leagueRows, rounds, direct, lastDay, winner };
}

function championsLeagueCurrentPhaseKey(lastDay = completedMatchesChronological().length) {
  if (lastDay >= 34) return 'final';
  if (lastDay >= 31) return 'sf';
  if (lastDay >= 27) return 'qf';
  if (lastDay >= 23) return 'r16';
  if (lastDay >= 19) return 'playoff';
  return 'league';
}

function championsLeaguePhaseIsAvailable(phase, competition) {
  if (!phase) return false;
  if (phase.key === 'league') return competition.lastDay >= 1;
  if (phase.key === 'winner') return competition.lastDay >= 36 && !!competition.winner;
  return competition.lastDay >= phase.startDay;
}

function championsLeagueWaitingMessage(phase) {
  if (!phase || phase.key === 'league') return 'En attente.';
  if (phase.key === 'winner') return 'En attente de la finale.';
  return 'En attente de la phase précédente.';
}

function renderChampionsLeaguePhaseButtons(competition) {
  const selected = state.uclPhase || championsLeagueCurrentPhaseKey(competition.lastDay);
  const current = championsLeagueCurrentPhaseKey(competition.lastDay);
  return `
    <div class="cup-phase-tabs ucl-phase-tabs" data-preserve-scroll-key="ucl-phase-tabs">
      ${championsLeaguePhaseConfigs().map((phase) => `
        <button class="tab-btn cup-phase-btn ${selected === phase.key ? 'active' : ''} ${current === phase.key ? 'current' : ''}" data-ucl-phase="${phase.key}" type="button">
          ${phase.shortTitle}
        </button>
      `).join('')}
    </div>
  `;
}

function renderChampionsLeagueShareButtons() {
  if (!isPresident()) return '';
  return `
    <div class="cup-share-tabs ucl-share-tabs" data-preserve-scroll-key="ucl-share-tabs">
      ${championsLeaguePhaseConfigs().map((phase) => `<button class="secondary-btn cup-share-btn" data-share-ucl-phase="${phase.key}" type="button">Partager ${phase.shortTitle}</button>`).join('')}
    </div>
  `;
}

function restoreChampionsLeagueScrollBars() {
  const phaseTabs = els.viewMount?.querySelector('.ucl-phase-tabs');
  const shareTabs = els.viewMount?.querySelector('.ucl-share-tabs');
  if (phaseTabs) phaseTabs.scrollLeft = state.uclPhaseScrollLeft || 0;
  if (shareTabs) shareTabs.scrollLeft = state.uclShareScrollLeft || 0;
}

function renderChampionsLeagueLeague(competition) {
  const rows = competition.leagueRows || [];
  return `
    <section class="card cup-groups-card ucl-card">
      <div class="card-body cup-group-panel">
        <div class="cup-group-title">Phase de ligue</div>
        <div class="cup-standings-list">
          ${rows.map((row, index) => {
            const statusClass = index < 8 ? 'qualified' : index < 24 ? 'playoff' : 'eliminated';
            const statusLabel = index < 8 ? '8ème' : index < 24 ? 'Barrage' : 'Éliminé';
            return `
              <div class="cup-standings-row ${statusClass}">
                <div class="cup-rank">${index + 1}</div>
                <img class="cup-avatar" src="${avatarFor(row.player)}" alt="${escapeHtml(row.player.displayName)}" loading="lazy" />
                <div class="cup-player-main">
                  <strong>${escapeHtml(String(row.player.displayName || '').toUpperCase())}</strong>
                  <span>${statusLabel}</span>
                </div>
                <div class="cup-score-block"><strong>${Number(row.points || 0)}</strong><span>pts</span></div>
                <div class="cup-score-block"><strong>${Math.round(Number(row.total || 0))}</strong><span>note</span></div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderChampionsLeagueKnockout(competition, phase) {
  const round = competition.rounds.find((item) => item.key === phase.key);
  if (!round) return `<section class="card"><div class="card-body empty-state">${escapeHtml(championsLeagueWaitingMessage(phase))}</div></section>`;
  return renderCovCupKnockout({ rounds: [round] }, phase);
}

function renderChampionsLeagueWinner(competition) {
  if (!competition.winner || competition.winner.isBye) return `<section class="card"><div class="card-body empty-state">${escapeHtml(championsLeagueWaitingMessage({ key: 'winner' }))}</div></section>`;
  const player = competition.winner;
  const template = championsLeagueWinnerTemplate(player);
  return `
    <section class="card cup-winner-card ucl-winner-card">
      <div class="card-body cup-winner-body">
        <div class="cup-winner-visual">
          <img class="cup-winner-image" src="${template}" alt="Vainqueur Champion's League" loading="lazy" />
          <div class="cup-winner-season-top">${escapeHtml(currentSeasonDisplay())}</div>
          <div class="cup-winner-plaque">
            <div class="cup-winner-name">${escapeHtml(String(player.displayName || '').toUpperCase())}</div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderChampionsLeague() {
  const competition = championsLeagueBuild();
  if (!state.uclPhase) state.uclPhase = championsLeagueCurrentPhaseKey(competition.lastDay);
  const phases = championsLeaguePhaseConfigs();
  const selectedPhase = phases.find((phase) => phase.key === state.uclPhase) || phases[0];
  const available = championsLeaguePhaseIsAvailable(selectedPhase, competition);
  const content = available
    ? (selectedPhase.key === 'league'
      ? renderChampionsLeagueLeague(competition)
      : selectedPhase.key === 'winner'
        ? renderChampionsLeagueWinner(competition)
        : renderChampionsLeagueKnockout(competition, selectedPhase))
    : `<section class="card"><div class="card-body empty-state">${escapeHtml(championsLeagueWaitingMessage(selectedPhase))}</div></section>`;
  return `
    <section class="cup-page ucl-page">
      <section class="card cup-nav-card"><div class="card-body">${renderChampionsLeaguePhaseButtons(competition)}${renderChampionsLeagueShareButtons()}</div></section>
      ${content}
    </section>
  `;
}

function championsLeagueBallonScoreMap() {
  const competition = championsLeagueBuild();
  const rawById = new Map();
  const addRaw = (player, value) => {
    if (!player || player.isBye) return;
    const amount = Number(value || 0);
    if (!Number.isFinite(amount) || amount <= 0) return;
    rawById.set(player.playerId, Number((rawById.get(player.playerId) || 0) + amount));
  };
  (competition.leagueRows || []).forEach((row, index) => {
    addRaw(row.player, Number(row.points || 0) * 28);
    addRaw(row.player, Number(row.total || 0));
    addRaw(row.player, Number(row.average || 0) * 0.6);
    if (index < 8) addRaw(row.player, 42);
    else if (index < 24) addRaw(row.player, 18);
  });
  const roundMultipliers = { playoff: 1.05, r16: 1.18, qf: 1.32, sf: 1.48, final: 1.72 };
  const winBonuses = { playoff: 38, r16: 56, qf: 74, sf: 96, final: 130 };
  (competition.rounds || []).forEach((round) => {
    const multiplier = roundMultipliers[round.key] || 1;
    (round.duels || []).forEach((duel) => {
      if (duel?.a && !duel.a.isBye) addRaw(duel.a, Number(duel.scoreA || 0) * multiplier);
      if (duel?.b && !duel.b.isBye) addRaw(duel.b, Number(duel.scoreB || 0) * multiplier);
      if (duel?.winner && !duel.winner.isBye) addRaw(duel.winner, winBonuses[round.key] || 0);
    });
  });
  if (competition.winner && !competition.winner.isBye) addRaw(competition.winner, 70);
  const maxRaw = Math.max(0, ...rawById.values());
  if (!maxRaw) return new Map();
  const scoreById = new Map();
  for (const [playerId, raw] of rawById.entries()) {
    scoreById.set(playerId, Math.round(clampNumber((raw / maxRaw) * 100, 0, 100)));
  }
  return scoreById;
}

async function createCovCupShareBlob() {
  const cup = covCupBuild();
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 1800;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const rounded = (x, y, w, h, r = 24) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, '#173c76'); grad.addColorStop(1, '#030814'); ctx.fillStyle = grad; ctx.fillRect(0, 0, canvas.width, canvas.height);
  try { const logo = await loadImage(assetPath('logo', 'logo-cov.webp')); ctx.drawImage(logo, 500, 44, 200, 200); } catch {}
  ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = '950 62px Inter,Arial,sans-serif'; ctx.fillText('COUPE C.O.V', 600, 292);
  ctx.fillStyle = '#ffd55c'; ctx.font = '850 34px Inter,Arial,sans-serif'; ctx.fillText(currentSeasonDisplay(), 600, 340);
  ctx.fillStyle = 'rgba(255,255,255,.78)'; ctx.font = '800 24px Inter,Arial,sans-serif'; ctx.fillText(`Journées clôturées : ${cup.lastDay}/36`, 600, 382);
  const phaseY = 440;
  ctx.textAlign = 'left';
  cup.rounds.slice(0, 5).forEach((round, index) => {
    const x = 60 + (index % 2) * 560;
    const y = phaseY + Math.floor(index / 2) * 315;
    rounded(x, y, 520, 280, 24); ctx.fillStyle = 'rgba(7,18,40,.72)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,213,92,.24)'; ctx.stroke();
    ctx.fillStyle = '#ffd55c'; ctx.font = '950 30px Inter,Arial,sans-serif'; ctx.fillText(`${round.title} · J${round.startDay}-J${round.endDay}`, x + 24, y + 48);
    round.duels.slice(0, 4).forEach((duel, i) => {
      const yy = y + 88 + i * 42;
      const winnerA = duel.winner?.playerId === duel.a?.playerId;
      const winnerB = duel.winner?.playerId === duel.b?.playerId;
      ctx.fillStyle = winnerA ? '#ffffff' : 'rgba(255,255,255,.62)'; ctx.font = winnerA ? '900 22px Inter,Arial' : '700 22px Inter,Arial'; ctx.fillText(playerLabel(duel.a).slice(0, 13), x + 24, yy);
      ctx.textAlign = 'center'; ctx.fillStyle = '#ffd55c'; ctx.font = '900 21px Inter,Arial'; ctx.fillText(covCupDisplayScoreText(duel).replace(/\s+/g, ''), x + 260, yy - (covCupShootoutText(duel) ? 6 : 0));
      if (covCupShootoutText(duel)) { ctx.fillStyle = 'rgba(255,255,255,.72)'; ctx.font = '800 13px Inter,Arial'; ctx.fillText(covCupShootoutText(duel).replace(/\s+/g, ''), x + 260, yy + 12); }
      ctx.textAlign = 'right'; ctx.fillStyle = winnerB ? '#ffffff' : 'rgba(255,255,255,.62)'; ctx.font = winnerB ? '900 22px Inter,Arial' : '700 22px Inter,Arial'; ctx.fillText(playerLabel(duel.b).slice(0, 13), x + 496, yy);
      ctx.textAlign = 'left';
    });
  });
  const groupsY = 1384;
  ctx.fillStyle = '#ffd55c'; ctx.font = '950 34px Inter,Arial'; ctx.fillText('TÊTES DE GROUPE', 60, groupsY);
  cup.groups.forEach((group, index) => {
    const x = 60 + (index % 4) * 280;
    const y = groupsY + 48 + Math.floor(index / 4) * 132;
    rounded(x, y, 250, 104, 18); ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,213,92,.18)'; ctx.stroke();
    ctx.fillStyle = '#ffd55c'; ctx.font = '900 21px Inter,Arial'; ctx.fillText(`Groupe ${group.name}`, x + 18, y + 34);
    ctx.fillStyle = '#fff'; ctx.font = '900 23px Inter,Arial'; ctx.fillText(playerLabel(group.standings[0]?.player).slice(0, 14), x + 18, y + 72);
  });
  return blobFromCanvas(canvas);
}

async function createCovCupPhaseShareBlob(phaseKey = 'groups') {
  const cup = covCupBuild();
  const phase = covCupPhaseConfigs().find((item) => item.key === phaseKey) || covCupPhaseConfigs()[0];
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const rounded = (x, y, w, h, r = 28) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bg.addColorStop(0, '#0c2a55');
  bg.addColorStop(0.48, '#071a36');
  bg.addColorStop(1, '#030814');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(255,213,92,.07)';
  ctx.beginPath(); ctx.arc(80, 90, 190, 0, Math.PI * 2); ctx.fill();
  try { const logo = await loadImage(assetPath('logo', 'logo-cov.webp')); ctx.drawImage(logo, 440, 40, 200, 200); } catch {}
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd55c';
  ctx.font = '950 72px Inter, Arial, sans-serif';
  ctx.fillText('COUPE', 540, 305);
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 40px Inter, Arial, sans-serif';
  ctx.fillText(phase.shortTitle.toUpperCase(), 540, 365);
  ctx.fillStyle = 'rgba(255,255,255,.72)';
  ctx.font = '800 28px Inter, Arial, sans-serif';
  ctx.fillText(currentSeasonDisplay(), 540, 408);

  if (phase.key === 'winner') {
    if (cup.winner && !cup.winner.isBye) {
      const template = await loadImage(cupWinnerTemplate(cup.winner));
      canvas.width = template.naturalWidth || template.width || 1024;
      canvas.height = template.naturalHeight || template.height || 1536;
      const fullCtx = canvas.getContext('2d');
      if (!fullCtx) return null;
      fullCtx.clearRect(0, 0, canvas.width, canvas.height);
      fullCtx.drawImage(template, 0, 0, canvas.width, canvas.height);
      const name = String(cup.winner.displayName || '').toUpperCase();
      const season = currentSeasonDisplay();
      const fitFont = (base, min, value, maxWidth) => {
        let size = base;
        while (size > min) {
          fullCtx.font = `950 ${size}px Inter, Arial, sans-serif`;
          if (fullCtx.measureText(value).width <= maxWidth) break;
          size -= 2;
        }
        return size;
      };
      fullCtx.textAlign = 'center';
      fullCtx.textBaseline = 'middle';
      fullCtx.shadowColor = 'rgba(0,0,0,.45)';
      fullCtx.shadowBlur = 18;
      fullCtx.shadowOffsetY = 4;
      const seasonFont = fitFont(56, 32, season, canvas.width * 0.22);
      fullCtx.fillStyle = '#ffffff';
      fullCtx.font = `950 ${seasonFont}px Inter, Arial, sans-serif`;
      fullCtx.fillText(season, canvas.width * 0.81, canvas.height * 0.202);
      const nameFont = fitFont(70, 38, name, canvas.width * 0.62);
      fullCtx.fillStyle = '#ffffff';
      fullCtx.font = `950 ${nameFont}px Inter, Arial, sans-serif`;
      fullCtx.fillText(name, canvas.width / 2, canvas.height * 0.846);
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 40px Inter, Arial, sans-serif';
      ctx.fillText('EN ATTENTE', 540, 960);
    }
    return blobFromCanvas(canvas);
  }

  if (phase.key === 'groups') {
    const groups = cup.groups || [];
    let y = 480;
    groups.forEach((group) => {
      const x = group.name.charCodeAt(0) % 2 === 1 ? 60 : 560;
      if (group.name.charCodeAt(0) % 2 === 1 && group.name !== 'A') y += 326;
      rounded(x, y, 460, 286, 24);
      ctx.fillStyle = 'rgba(255,255,255,.055)'; ctx.fill();
      ctx.strokeStyle = 'rgba(255,213,92,.18)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.textAlign = 'left'; ctx.fillStyle = '#ffd55c'; ctx.font = '950 30px Inter, Arial, sans-serif'; ctx.fillText(`Groupe ${group.name}`, x + 24, y + 42);
      (group.standings || []).slice(0, 4).forEach((row, index) => {
        const yy = y + 82 + index * 46;
        ctx.fillStyle = index < 2 ? 'rgba(53,213,107,.22)' : 'rgba(255,108,108,.18)';
        rounded(x + 18, yy - 28, 424, 36, 12); ctx.fill();
        ctx.fillStyle = index < 2 ? '#59df82' : '#ff6b6b'; ctx.font = '900 20px Inter, Arial, sans-serif';
        ctx.fillText(`${playerLabel(row.player).slice(0, 16)}`, x + 34, yy);
        ctx.textAlign = 'center'; ctx.fillStyle = '#ffd55c'; ctx.fillText(`${Number(row.pts || 0)} pts`, x + 298, yy); ctx.textAlign = 'right'; ctx.fillStyle = '#ffffff'; ctx.fillText(`${Number(row.total || 0)}`, x + 432, yy); ctx.textAlign = 'left';
      });
    });
    return blobFromCanvas(canvas);
  }

  const round = cup.rounds.find((item) => item.key === phase.key);
  if (!round) {
    ctx.fillStyle = '#ffffff'; ctx.font = '900 40px Inter, Arial, sans-serif'; ctx.fillText('EN ATTENTE', 540, 960);
    return blobFromCanvas(canvas);
  }
  const startY = 500;
  const rowH = phase.key === 'r16' ? 92 : 120;
  round.duels.forEach((duel, index) => {
    const y = startY + index * rowH;
    if (y > 1760) return;
    const aWin = duel.winner?.playerId === duel.a?.playerId;
    const bWin = duel.winner?.playerId === duel.b?.playerId;
    rounded(70, y, 940, rowH - 16, 22);
    ctx.fillStyle = 'rgba(255,255,255,.055)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,213,92,.14)'; ctx.stroke();
    ctx.textAlign = 'left'; ctx.fillStyle = aWin ? '#59df82' : '#ff6b6b'; ctx.font = aWin ? '950 30px Inter, Arial' : '850 30px Inter, Arial'; ctx.fillText(playerLabel(duel.a).slice(0, 15), 102, y + rowH / 2);
    ctx.textAlign = 'center'; ctx.fillStyle = '#ffd55c'; ctx.font = '950 30px Inter, Arial'; ctx.fillText(covCupDisplayScoreText(duel), 540, y + rowH / 2 - (covCupShootoutText(duel) ? 12 : 0));
    if (covCupShootoutText(duel)) { ctx.fillStyle = 'rgba(255,255,255,.78)'; ctx.font = '850 20px Inter, Arial'; ctx.fillText(covCupShootoutText(duel), 540, y + rowH / 2 + 22); }
    ctx.textAlign = 'right'; ctx.fillStyle = bWin ? '#59df82' : '#ff6b6b'; ctx.font = bWin ? '950 30px Inter, Arial' : '850 30px Inter, Arial'; ctx.fillText(playerLabel(duel.b).slice(0, 15), 978, y + rowH / 2);
  });
  return blobFromCanvas(canvas);
}


async function createNeutralKnockoutPhaseShareBlob(round, title = 'COUPE', subtitle = '') {
  if (!round) return null;
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = Math.max(1280, 500 + (round.duels || []).length * 92 + 80);
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const rounded = (x, y, w, h, r = 28) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bg.addColorStop(0, '#0c2a55'); bg.addColorStop(0.48, '#071a36'); bg.addColorStop(1, '#030814');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
  try { const logo = await loadImage(assetPath('logo', 'logo-cov.webp')); ctx.drawImage(logo, 440, 40, 200, 200); } catch {}
  ctx.textAlign = 'center'; ctx.fillStyle = '#ffd55c'; ctx.font = '950 68px Inter, Arial, sans-serif'; ctx.fillText(title, 540, 305);
  ctx.fillStyle = '#ffffff'; ctx.font = '900 40px Inter, Arial, sans-serif'; ctx.fillText(subtitle, 540, 365);
  ctx.fillStyle = 'rgba(255,255,255,.72)'; ctx.font = '800 28px Inter, Arial, sans-serif'; ctx.fillText(currentSeasonDisplay(), 540, 408);
  let y = 500;
  (round.duels || []).forEach((duel) => {
    rounded(70, y, 940, 72, 22);
    ctx.fillStyle = 'rgba(255,255,255,.055)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,213,92,.14)'; ctx.stroke();
    ctx.textAlign = 'left'; ctx.fillStyle = '#ffffff'; ctx.font = '900 28px Inter, Arial'; ctx.fillText(playerLabel(duel.a).slice(0, 18), 102, y + 45);
    ctx.textAlign = 'center'; ctx.fillStyle = '#ffd55c'; ctx.font = '900 24px Inter, Arial'; ctx.fillText('VS', 540, y + 45);
    ctx.textAlign = 'right'; ctx.fillStyle = '#ffffff'; ctx.font = '900 28px Inter, Arial'; ctx.fillText(playerLabel(duel.b).slice(0, 18), 978, y + 45);
    y += 92;
  });
  return blobFromCanvas(canvas);
}

async function createChampionsLeagueLeagueShareBlob() {
  const competition = championsLeagueBuild();
  const rows = competition.leagueRows || [];
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = Math.max(1500, 480 + rows.length * 54 + 90);
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const rounded = (x, y, w, h, r = 20) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  const bg = ctx.createLinearGradient(0, 0, 0, canvas.height); bg.addColorStop(0, '#071a46'); bg.addColorStop(1, '#020716'); ctx.fillStyle = bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
  try { const logo = await loadImage(assetPath('logo', 'logo-cov.webp')); ctx.drawImage(logo, 440, 40, 200, 200); } catch {}
  ctx.textAlign = 'center'; ctx.fillStyle = '#ffd55c'; ctx.font = '950 58px Inter, Arial'; ctx.fillText('CHAMPION\'S LEAGUE', 540, 305);
  ctx.fillStyle = '#ffffff'; ctx.font = '900 38px Inter, Arial'; ctx.fillText('LIGUE', 540, 360);
  ctx.fillStyle = 'rgba(255,255,255,.72)'; ctx.font = '800 26px Inter, Arial'; ctx.fillText(currentSeasonDisplay(), 540, 404);
  let y = 480;
  rows.forEach((row, index) => {
    const status = index < 8 ? 'rgba(53,213,107,.20)' : index < 24 ? 'rgba(255,213,92,.15)' : 'rgba(255,108,108,.16)';
    rounded(58, y, 964, 42, 14); ctx.fillStyle = status; ctx.fill();
    ctx.textAlign = 'left'; ctx.fillStyle = '#ffffff'; ctx.font = '900 23px Inter, Arial'; ctx.fillText(`${index + 1}. ${playerLabel(row.player).slice(0, 20)}`, 78, y + 28);
    ctx.textAlign = 'center'; ctx.fillStyle = '#ffd55c'; ctx.font = '900 22px Inter, Arial'; ctx.fillText(`${Number(row.points || 0)} pts`, 780, y + 28);
    ctx.textAlign = 'right'; ctx.fillStyle = '#ffffff'; ctx.fillText(`${Math.round(Number(row.total || 0))} note`, 990, y + 28);
    y += 54;
  });
  return blobFromCanvas(canvas);
}

async function createCovCupPhaseShareBlobs(phaseKey = 'groups') {
  const scoreBlob = await createCovCupPhaseShareBlob(phaseKey);
  const cup = covCupBuild();
  const phase = covCupPhaseConfigs().find((item) => item.key === phaseKey) || covCupPhaseConfigs()[0];
  const items = [];
  if (scoreBlob) items.push({ blob: scoreBlob, filename: `cov-coupe-${phase.key}-score-${currentSeasonDisplay().replace('/', '-')}.png` });
  if (!['groups', 'winner'].includes(phase.key)) {
    const round = cup.rounds.find((item) => item.key === phase.key);
    const neutralBlob = await createNeutralKnockoutPhaseShareBlob(round, 'COUPE', phase.shortTitle.toUpperCase());
    if (neutralBlob) items.push({ blob: neutralBlob, filename: `cov-coupe-${phase.key}-neutre-${currentSeasonDisplay().replace('/', '-')}.png` });
  }
  return items;
}

async function createChampionLeagueWinnerShareBlob(player) {
  if (!player || player.isBye) return null;
  const template = await loadImage(championsLeagueWinnerTemplate(player));
  const canvas = document.createElement('canvas');
  canvas.width = template.naturalWidth || template.width || 1024;
  canvas.height = template.naturalHeight || template.height || 1536;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.drawImage(template, 0, 0, canvas.width, canvas.height);
  const name = String(player.displayName || '').toUpperCase();
  const season = currentSeasonDisplay();
  const fitFont = (base, min, value, maxWidth) => {
    let size = base;
    while (size > min) {
      ctx.font = `950 ${size}px Inter, Arial, sans-serif`;
      if (ctx.measureText(value).width <= maxWidth) break;
      size -= 2;
    }
    return size;
  };
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,.55)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 4;
  const seasonFont = fitFont(84, 48, season, canvas.width * 0.28);
  ctx.fillStyle = '#ffffff';
  ctx.font = `950 ${seasonFont}px Inter, Arial, sans-serif`;
  ctx.fillText(season, canvas.width * 0.845, canvas.height * 0.302);
  const nameFont = fitFont(98, 54, name, canvas.width * 0.78);
  ctx.fillStyle = '#ffffff';
  ctx.font = `950 ${nameFont}px Inter, Arial, sans-serif`;
  ctx.fillText(name, canvas.width / 2, canvas.height * 0.858);
  return blobFromCanvas(canvas);
}

async function createChampionsLeaguePhaseShareBlobs(phaseKey = 'league') {
  const competition = championsLeagueBuild();
  const phase = championsLeaguePhaseConfigs().find((item) => item.key === phaseKey) || championsLeaguePhaseConfigs()[0];
  if (phase.key === 'league') {
    const blob = await createChampionsLeagueLeagueShareBlob();
    return blob ? [{ blob, filename: `cov-ucl-ligue-${currentSeasonDisplay().replace('/', '-')}.png` }] : [];
  }
  if (phase.key === 'winner') {
    if (!competition.winner || competition.winner.isBye) return [];
    const blob = await createChampionLeagueWinnerShareBlob(competition.winner);
    return blob ? [{ blob, filename: `cov-ucl-winner-${currentSeasonDisplay().replace('/', '-')}.png` }] : [];
  }
  const round = competition.rounds.find((item) => item.key === phase.key);
  const scoreBlob = round ? await createKnockoutScoreShareBlob(round, 'CHAMPION\'S LEAGUE', phase.shortTitle.toUpperCase()) : null;
  const neutralBlob = await createNeutralKnockoutPhaseShareBlob(round, 'CHAMPION\'S LEAGUE', phase.shortTitle.toUpperCase());
  return [
    scoreBlob ? { blob: scoreBlob, filename: `cov-ucl-${phase.key}-score-${currentSeasonDisplay().replace('/', '-')}.png` } : null,
    neutralBlob ? { blob: neutralBlob, filename: `cov-ucl-${phase.key}-neutre-${currentSeasonDisplay().replace('/', '-')}.png` } : null,
  ].filter(Boolean);
}

async function createKnockoutScoreShareBlob(round, title = 'COUPE', subtitle = '') {
  if (!round) return null;
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = Math.max(1280, 500 + (round.duels || []).length * 92 + 80);
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const rounded = (x, y, w, h, r = 28) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  const bg = ctx.createLinearGradient(0, 0, 0, canvas.height); bg.addColorStop(0, '#071a46'); bg.addColorStop(1, '#020716'); ctx.fillStyle = bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
  try { const logo = await loadImage(assetPath('logo', 'logo-cov.webp')); ctx.drawImage(logo, 440, 40, 200, 200); } catch {}
  ctx.textAlign = 'center'; ctx.fillStyle = '#ffd55c'; ctx.font = '950 58px Inter, Arial'; ctx.fillText(title, 540, 305);
  ctx.fillStyle = '#ffffff'; ctx.font = '900 38px Inter, Arial'; ctx.fillText(subtitle, 540, 360);
  ctx.fillStyle = 'rgba(255,255,255,.72)'; ctx.font = '800 26px Inter, Arial'; ctx.fillText(currentSeasonDisplay(), 540, 404);
  let y = 500;
  (round.duels || []).forEach((duel) => {
    const aWin = duel.winner?.playerId === duel.a?.playerId;
    const bWin = duel.winner?.playerId === duel.b?.playerId;
    rounded(70, y, 940, 72, 22); ctx.fillStyle = 'rgba(255,255,255,.055)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,213,92,.14)'; ctx.stroke();
    ctx.textAlign = 'left'; ctx.fillStyle = aWin ? '#59df82' : '#ff6b6b'; ctx.font = '900 28px Inter, Arial'; ctx.fillText(playerLabel(duel.a).slice(0, 16), 102, y + 45);
    ctx.textAlign = 'center'; ctx.fillStyle = '#ffd55c'; ctx.font = '950 28px Inter, Arial'; ctx.fillText(covCupDisplayScoreText(duel), 540, y + 36);
    if (covCupShootoutText(duel)) { ctx.fillStyle = 'rgba(255,255,255,.78)'; ctx.font = '850 18px Inter, Arial'; ctx.fillText(covCupShootoutText(duel), 540, y + 58); }
    ctx.textAlign = 'right'; ctx.fillStyle = bWin ? '#59df82' : '#ff6b6b'; ctx.font = '900 28px Inter, Arial'; ctx.fillText(playerLabel(duel.b).slice(0, 16), 978, y + 45);
    y += 92;
  });
  return blobFromCanvas(canvas);
}



async function createSuperCupMatchShareBlob(showResult = false, duel = superCupBuild()) {
  if (!duel?.isReady || !duel.a || !duel.b) return null;
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const rounded = (x, y, w, h, r = 28) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bg.addColorStop(0, '#07142c');
  bg.addColorStop(1, '#020716');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const drawSide = async (player, x, score) => {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#ffffff';
    ctx.font = '950 58px Inter, Arial, sans-serif';
    ctx.fillText(superCupFirstName(player).toUpperCase().slice(0, 14), x + 170, 325);
    try {
      const avatar = await loadImage(avatarFor(player));
      ctx.drawImage(avatar, x + 32, 390, 276, 430);
    } catch {}
    if (showResult) {
      ctx.fillStyle = '#ffd55c';
      ctx.font = '950 132px Inter, Arial, sans-serif';
      ctx.fillText(String(score), x + 170, 955);
    }
  };

  await drawSide(duel.a, 90, duel.displayScoreA);
  await drawSide(duel.b, 650, duel.displayScoreB);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd55c';
  ctx.font = '950 62px Inter, Arial, sans-serif';
  ctx.fillText('VS', 540, 647);
  if (showResult && covCupShootoutText(duel)) {
    ctx.fillStyle = '#ffffff';
    ctx.font = '850 28px Inter, Arial, sans-serif';
    ctx.fillText(covCupShootoutText(duel), 540, 1120);
  }
  return blobFromCanvas(canvas);
}

async function createSuperCupWinnerShareBlob(duel = superCupBuild()) {
  if (!duel?.winner) return null;
  const template = await loadImage(superCupWinnerTemplate(duel.winner));
  const canvas = document.createElement('canvas');
  canvas.width = template.naturalWidth || template.width || 1024;
  canvas.height = template.naturalHeight || template.height || 1536;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.drawImage(template, 0, 0, canvas.width, canvas.height);
  const name = String(duel.winner.displayName || '').toUpperCase();
  const season = currentSeasonDisplay();
  const fitFont = (base, min, value, maxWidth) => {
    let size = base;
    while (size > min) {
      ctx.font = `950 ${size}px Inter, Arial, sans-serif`;
      if (ctx.measureText(value).width <= maxWidth) break;
      size -= 2;
    }
    return size;
  };
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,.55)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 4;
  const seasonFont = fitFont(74, 42, season, canvas.width * 0.22);
  ctx.fillStyle = '#ffffff';
  ctx.font = `950 ${seasonFont}px Inter, Arial, sans-serif`;
  ctx.fillText(season, canvas.width * 0.848, canvas.height * 0.334);
  const nameFont = fitFont(94, 50, name, canvas.width * 0.78);
  ctx.font = `950 ${nameFont}px Inter, Arial, sans-serif`;
  ctx.fillText(name, canvas.width / 2, canvas.height * 0.882);
  return blobFromCanvas(canvas);
}

async function shareSuperCup(kind = 'match') {
  if (!isPresident()) return;
  const duel = superCupBuild();
  if (kind === 'winner') {
    const item = await createSuperCupWinnerShareBlob(duel);
    if (!item) return;
    await previewShareItems([{ blob: item, filename: `cov-trophee-des-champions-vainqueur-${currentSeasonDisplay().replace('/', '-')}.png` }], 'C.O.V', `Trophée des Champions ${currentSeasonDisplay()}`);
    return;
  }
  const withoutResult = await createSuperCupMatchShareBlob(false, duel);
  const withResult = await createSuperCupMatchShareBlob(true, duel);
  const items = [];
  if (withoutResult) items.push({ blob: withoutResult, filename: `cov-trophee-des-champions-match-${currentSeasonDisplay().replace('/', '-')}-sans-resultat.png` });
  if (withResult) items.push({ blob: withResult, filename: `cov-trophee-des-champions-match-${currentSeasonDisplay().replace('/', '-')}-avec-resultat.png` });
  if (!items.length) return;
  await previewShareItems(items, 'C.O.V', `Trophée des Champions ${currentSeasonDisplay()}`);
}

async function shareCovCup(phaseKey = 'groups') {
  if (!isPresident()) return;
  const items = await createCovCupPhaseShareBlobs(phaseKey);
  if (!items.length) return;
  const phase = covCupPhaseConfigs().find((item) => item.key === phaseKey) || covCupPhaseConfigs()[0];
  await previewShareItems(items, 'C.O.V', `Coupe ${phase.shortTitle} ${currentSeasonDisplay()}`);
}

async function shareChampionsLeague(phaseKey = 'league') {
  if (!isPresident()) return;
  const items = await createChampionsLeaguePhaseShareBlobs(phaseKey);
  if (!items.length) return;
  const phase = championsLeaguePhaseConfigs().find((item) => item.key === phaseKey) || championsLeaguePhaseConfigs()[0];
  await previewShareItems(items, 'C.O.V', `Champion's League ${phase.shortTitle} ${currentSeasonDisplay()}`);
}

function drawCovCupDrawVideoFrame(ctx, groups = [], activeIndex = -1, progress = 1) {
  const canvas = ctx.canvas;
  const rounded = (x, y, w, h, r = 24) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  const flat = [];
  const drawIndexByCell = new Map();
  for (let playerIndex = 0; playerIndex < 4; playerIndex += 1) {
    groups.forEach((group, groupIndex) => {
      const player = (group.players || [])[playerIndex];
      if (!player) return;
      const drawIndex = flat.length;
      drawIndexByCell.set(`${groupIndex}:${playerIndex}`, drawIndex);
      flat.push({ group, groupIndex, player, playerIndex, index: drawIndex });
    });
  }
  const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bg.addColorStop(0, '#0c2a55'); bg.addColorStop(.48, '#071a36'); bg.addColorStop(1, '#030814');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(255,213,92,.07)'; ctx.beginPath(); ctx.arc(84, 94, 190, 0, Math.PI * 2); ctx.fill();
  ctx.textAlign = 'center'; ctx.fillStyle = '#ffd55c'; ctx.font = '950 72px Inter, Arial, sans-serif'; ctx.fillText('TIRAGE', 540, 130);
  ctx.fillStyle = '#ffffff'; ctx.font = '900 44px Inter, Arial, sans-serif'; ctx.fillText('VINCENNES COUPE', 540, 190);
  ctx.fillStyle = 'rgba(255,255,255,.72)'; ctx.font = '800 28px Inter, Arial, sans-serif'; ctx.fillText(currentSeasonDisplay(), 540, 236);

  const cols = 2;
  const blockW = 470;
  const blockH = 276;
  const startX = 55;
  const startY = 345;
  const gapX = 30;
  const gapY = 34;
  const cellByIndex = new Map();

  groups.forEach((group, groupIndex) => {
    const col = groupIndex % cols;
    const row = Math.floor(groupIndex / cols);
    const x = startX + col * (blockW + gapX);
    const y = startY + row * (blockH + gapY);
    rounded(x, y, blockW, blockH, 24); ctx.fillStyle = 'rgba(255,255,255,.055)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,213,92,.24)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.textAlign = 'left'; ctx.fillStyle = '#ffd55c'; ctx.font = '950 30px Inter, Arial, sans-serif'; ctx.fillText(`Groupe ${group.name}`, x + 24, y + 42);
    (group.players || []).forEach((player, playerIndex) => {
      const drawIndex = drawIndexByCell.get(`${groupIndex}:${playerIndex}`);
      const yy = y + 74 + playerIndex * 46;
      if (typeof drawIndex === 'number') cellByIndex.set(drawIndex, { x: x + 20, y: yy - 28, w: blockW - 40, h: 36, textX: x + 38, textY: yy });
      rounded(x + 20, yy - 28, blockW - 40, 36, 12);
      ctx.fillStyle = typeof drawIndex === 'number' && drawIndex < activeIndex ? 'rgba(53,213,107,.20)' : 'rgba(255,255,255,.06)'; ctx.fill();
      if (typeof drawIndex === 'number' && drawIndex < activeIndex) {
        ctx.fillStyle = '#ffffff'; ctx.font = '900 22px Inter, Arial, sans-serif'; ctx.fillText(playerLabel(player).slice(0, 22), x + 38, yy);
      }
    });
  });

  if (activeIndex >= 0 && activeIndex < flat.length) {
    const item = flat[activeIndex];
    const cell = cellByIndex.get(activeIndex);
    if (cell) {
      const eased = 1 - Math.pow(1 - Math.max(0, Math.min(1, progress)), 3);
      const fromX = canvas.width / 2 - 215;
      const fromY = 270;
      const x = fromX + (cell.x - fromX) * eased;
      const y = fromY + (cell.y - fromY) * eased;
      rounded(x, y, cell.w, cell.h, 12); ctx.fillStyle = item.player?.isBye ? 'rgba(255,213,92,.22)' : 'rgba(53,213,107,.28)'; ctx.fill();
      ctx.strokeStyle = item.player?.isBye ? 'rgba(255,213,92,.7)' : 'rgba(89,223,130,.7)'; ctx.stroke();
      ctx.textAlign = 'left'; ctx.fillStyle = '#ffffff'; ctx.font = '950 22px Inter, Arial, sans-serif'; ctx.fillText(playerLabel(item.player).slice(0, 22), x + 18, y + 25);
    }
  }
}

async function createCovCupDrawVideoBlob() {
  const groups = covCupGroupsFromDraw();
  if (!covCupDrawIsComplete() || !groups?.length) { await showAppAlert('Aucun tirage complet généré.', 'Tirage'); return null; }
  if (typeof MediaRecorder === 'undefined') { await showAppAlert('Création vidéo indisponible sur ce navigateur.', 'Tirage'); return null; }
  const status = showVodGenerationOverlay('Génération du tirage...');
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 1080; canvas.height = 1920;
    const ctx = canvas.getContext('2d'); if (!ctx) return null;
    const fps = 24;
    const stream = canvas.captureStream(fps);
    const preferredType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9') ? 'video/webm;codecs=vp9' : MediaRecorder.isTypeSupported('video/webm;codecs=vp8') ? 'video/webm;codecs=vp8' : 'video/webm';
    const recorder = new MediaRecorder(stream, { mimeType: preferredType, videoBitsPerSecond: 5200000 });
    const chunks = [];
    recorder.ondataavailable = (event) => { if (event.data && event.data.size) chunks.push(event.data); };
    const stopped = new Promise((resolve) => { recorder.onstop = resolve; });
    recorder.start(500);
    const total = groups.reduce((sum, group) => sum + (group.players || []).length, 0);
    for (let index = 0; index < total; index += 1) {
      status.set(`${index + 1}/${total}`);
      for (let frame = 0; frame < fps; frame += 1) {
        drawCovCupDrawVideoFrame(ctx, groups, index, 0);
        await new Promise((resolve) => setTimeout(resolve, 1000 / fps));
      }
      for (let frame = 0; frame < 18; frame += 1) {
        drawCovCupDrawVideoFrame(ctx, groups, index, frame / 17);
        await new Promise((resolve) => setTimeout(resolve, 1000 / fps));
      }
      for (let frame = 0; frame < 5; frame += 1) {
        drawCovCupDrawVideoFrame(ctx, groups, index + 1, 1);
        await new Promise((resolve) => setTimeout(resolve, 1000 / fps));
      }
    }
    for (let frame = 0; frame < 24; frame += 1) {
      drawCovCupDrawVideoFrame(ctx, groups, total, 1);
      await new Promise((resolve) => setTimeout(resolve, 1000 / fps));
    }
    recorder.stop(); await stopped; stream.getTracks().forEach((track) => track.stop());
    return new Blob(chunks, { type: preferredType.split(';')[0] || 'video/webm' });
  } finally { status.close(); }
}

async function shareCovCupDrawVideo() {
  if (!isPresident()) return;
  const blob = await createCovCupDrawVideoBlob();
  if (!blob) return;
  await previewShareItems([{ blob, filename: `cov-tirage-vincennes-coupe-${currentSeasonDisplay().replace('/', '-')}.webm` }], 'C.O.V', `Tirage Vincennes Coupe ${currentSeasonDisplay()}`);
}

function showCovCupDrawDialog() {
  if (!isPresident()) return Promise.resolve(false);
  if (!els.actionDialog || !els.actionDialogTitle || !els.actionDialogBody || !els.actionDialogConfirm || !els.actionDialogCancel) return Promise.resolve(false);
  return new Promise((resolve) => {
    let settled = false;
    const hasGenerated = covCupDrawIsComplete();
    const generatedBtn = document.createElement('button');
    generatedBtn.type = 'button';
    generatedBtn.className = 'secondary-btn cup-draw-video-btn';
    generatedBtn.textContent = 'Généré';
    generatedBtn.disabled = !hasGenerated;
    const finish = (value) => {
      if (settled) return;
      settled = true;
      generatedBtn.removeEventListener('click', onGenerated);
      els.actionDialogConfirm?.removeEventListener('click', onConfirm);
      els.actionDialogCancel?.removeEventListener('click', onCancel);
      els.actionDialogClose?.removeEventListener('click', onCancel);
      els.actionDialog?.removeEventListener('cancel', onCancelEvent);
      els.actionDialog?.removeEventListener('close', onClose);
      generatedBtn.remove();
      closeModalSafe(els.actionDialog);
      resolve(value);
    };
    const onGenerated = async () => { if (!generatedBtn.disabled) await shareCovCupDrawVideo(); };
    const onConfirm = async () => {
      els.actionDialogConfirm.disabled = true;
      generatedBtn.disabled = true;
      try {
        await saveCovCupDraw();
        finish(true);
        rerenderPreservePageScroll();
      } catch (error) {
        console.error(error);
        els.actionDialogConfirm.disabled = false;
        generatedBtn.disabled = !covCupDrawIsComplete();
        await showAppAlert('Impossible de générer le tirage.', 'Tirage');
      }
    };
    const onCancel = () => finish(false);
    const onCancelEvent = (event) => { event.preventDefault(); finish(false); };
    const onClose = () => finish(false);
    els.actionDialogTitle.textContent = 'Tirage Vincennes Coupe';
    els.actionDialogBody.innerHTML = `<p class="action-dialog-text">Faire/refaire le tirage des groupes ?</p><p class="action-dialog-text small">Le bouton Généré crée la vidéo du tirage déjà validé.</p>`;
    els.actionDialogCancel.textContent = 'Non';
    els.actionDialogCancel.hidden = false;
    els.actionDialogConfirm.textContent = 'Oui';
    els.actionDialogConfirm.className = 'primary-btn';
    els.actionDialogConfirm.disabled = false;
    const actions = els.actionDialog.querySelector('.action-dialog-actions') || els.actionDialogConfirm.parentElement;
    actions?.insertBefore(generatedBtn, els.actionDialogConfirm);
    generatedBtn.addEventListener('click', onGenerated);
    els.actionDialogConfirm.addEventListener('click', onConfirm);
    els.actionDialogCancel.addEventListener('click', onCancel);
    els.actionDialogClose?.addEventListener('click', onCancel);
    els.actionDialog.addEventListener('cancel', onCancelEvent);
    els.actionDialog.addEventListener('close', onClose);
    closeModalSafe(els.actionDialog);
    els.actionDialog.showModal();
  });
}

function raceRankSnapshots(matchesAsc = completedMatchesChronological()) {
  return matchesAsc.map((match, index) => {
    const rows = aggregatePlayersFromMatches(matchesAsc.slice(0, index + 1))
      .filter((player) => Number(player.classement || 0) > 0)
      .sort((a, b) => Number(a.classement || 999) - Number(b.classement || 999))
      .slice(0, 15)
      .map((player, rowIndex) => ({
        playerId: player.playerId,
        displayName: String(player.displayName || '').toUpperCase(),
        points: Number(player.points || 0),
        rank: rowIndex + 1,
      }));
    return { day: index + 1, rows };
  });
}

function drawRaceRankFrame(ctx, snapshots, dayIndex = 0, progress = 1) {
  const canvas = ctx.canvas;
  const current = snapshots[Math.max(0, Math.min(dayIndex, snapshots.length - 1))] || { day: 1, rows: [] };
  const previous = snapshots[Math.max(0, dayIndex - 1)] || { day: current.day, rows: current.rows };
  const prevMap = new Map(previous.rows.map((row, index) => [row.playerId, { ...row, pos: index + 1 }]));
  const currMap = new Map(current.rows.map((row, index) => [row.playerId, { ...row, pos: index + 1 }]));
  const ids = Array.from(new Set([...previous.rows.map((row) => row.playerId), ...current.rows.map((row) => row.playerId)]));
  const items = ids.map((id) => {
    const prev = prevMap.get(id) || null;
    const curr = currMap.get(id) || null;
    const startPos = prev?.pos ?? 16;
    const endPos = curr?.pos ?? 16;
    const interpPos = startPos + (endPos - startPos) * progress;
    const startPts = Number(prev?.points || 0);
    const endPts = Number(curr?.points || 0);
    const opacity = !curr ? (1 - progress) : !prev ? progress : 1;
    return {
      playerId: id,
      name: (curr?.displayName || prev?.displayName || '').slice(0, 22),
      points: Math.round(startPts + (endPts - startPts) * progress),
      labelRank: curr?.pos || prev?.pos || 16,
      move: prev && curr ? curr.pos - prev.pos : 0,
      yPos: interpPos,
      opacity,
    };
  }).filter((item) => item.yPos < 16.2).sort((a, b) => a.yPos - b.yPos);

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bg.addColorStop(0, '#0a604d');
  bg.addColorStop(.45, '#0d7059');
  bg.addColorStop(1, '#0a4538');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = 'rgba(255,255,255,.06)';
  ctx.beginPath(); ctx.arc(70, 90, 48, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(canvas.width - 88, 150, 58, 0, Math.PI * 2); ctx.fill();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f4fff9';
  ctx.font = '950 80px Inter, Arial, sans-serif';
  ctx.fillText('COURSE AU SOMMET', canvas.width / 2, 126);
  ctx.font = '800 42px Inter, Arial, sans-serif';
  ctx.fillText(`SAISON ${currentSeasonDisplay()}`, canvas.width / 2, 184);
  ctx.font = '800 38px Inter, Arial, sans-serif';
  ctx.fillText('JOURNÉE', canvas.width / 2, 238);
  ctx.font = '950 82px Inter, Arial, sans-serif';
  ctx.fillText(String(current.day), canvas.width / 2, 322);

  const rounded = (x, y, w, h, r = 24) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };

  const listX = 74;
  const rowTop = 370;
  const rowH = 84;
  const rowGap = 12;
  const rowW = canvas.width - 148;

  for (let i = 0; i < 15; i += 1) {
    const y = rowTop + i * (rowH + rowGap);
    rounded(listX, y, rowW, rowH, 22);
    ctx.fillStyle = i % 2 === 0 ? '#79bd41' : '#68af36';
    ctx.fill();
  }

  items.forEach((item) => {
    const y = rowTop + (item.yPos - 1) * (rowH + rowGap);
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, item.opacity));
    rounded(listX, y, rowW, rowH, 22);
    ctx.fillStyle = 'rgba(8, 72, 57, .12)';
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 48px Inter, Arial, sans-serif';
    ctx.fillText(String(item.labelRank), listX + 42, y + 55);

    ctx.textAlign = 'left';
    ctx.font = '900 34px Inter, Arial, sans-serif';
    ctx.fillStyle = '#f7fff9';
    const nameX = listX + 88;
    ctx.fillText(item.name, nameX, y + 52);
    if (item.move !== 0) {
      ctx.font = '900 24px Inter, Arial, sans-serif';
      ctx.fillStyle = item.move < 0 ? '#eafff3' : '#fff1b2';
      ctx.fillText(item.move < 0 ? '↑' : '↓', nameX + 520, y + 50);
    }

    ctx.textAlign = 'right';
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 36px Inter, Arial, sans-serif';
    ctx.fillText(String(item.points), listX + rowW - 26, y + 50);
    ctx.font = '800 20px Inter, Arial, sans-serif';
    ctx.fillText('PTS', listX + rowW - 26, y + 72);
    ctx.restore();
  });
}

async function createRaceRankVideoBlob() {
  const snapshots = raceRankSnapshots(completedMatchesChronological());
  if (!snapshots.length) { await showAppAlert('Aucune journée clôturée.', 'Race Rank'); return null; }
  if (typeof MediaRecorder === 'undefined') { await showAppAlert('Création vidéo indisponible sur ce navigateur.', 'Race Rank'); return null; }
  const status = showVodGenerationOverlay('Génération Race Rank...');
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext('2d'); if (!ctx) return null;
    const fps = 24;
    const stream = canvas.captureStream(fps);
    const preferredType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9') ? 'video/webm;codecs=vp9' : MediaRecorder.isTypeSupported('video/webm;codecs=vp8') ? 'video/webm;codecs=vp8' : 'video/webm';
    const recorder = new MediaRecorder(stream, { mimeType: preferredType, videoBitsPerSecond: 5200000 });
    const chunks = []; recorder.ondataavailable = (event) => { if (event.data && event.data.size) chunks.push(event.data); };
    const stopped = new Promise((resolve) => { recorder.onstop = resolve; });
    recorder.start(500);
    const transitionFrames = 18;
    const holdFrames = 8;
    for (let i = 0; i < snapshots.length; i += 1) {
      status.set(`${i + 1}/${snapshots.length} · Journée ${snapshots[i].day}`);
      const totalFrames = i === 0 ? holdFrames + 4 : transitionFrames + holdFrames;
      for (let frame = 0; frame < totalFrames; frame += 1) {
        const progress = i === 0 ? 1 : Math.min(1, frame / Math.max(1, transitionFrames - 1));
        drawRaceRankFrame(ctx, snapshots, i, progress);
        await new Promise((resolve) => setTimeout(resolve, 1000 / fps));
      }
    }
    recorder.stop(); await stopped; stream.getTracks().forEach((track) => track.stop());
    return new Blob(chunks, { type: preferredType.split(';')[0] || 'video/webm' });
  } finally { status.close(); }
}

async function shareRaceRank() {
  if (!isPresident()) return;
  const blob = await createRaceRankVideoBlob();
  if (!blob) return;
  await previewShareItems([{ blob, filename: `cov-course-au-sommet-${currentSeasonDisplay().replace('/', '-')}.webm` }], 'C.O.V', `Course au sommet ${currentSeasonDisplay()}`);
}

function renderAdmin() {
  if (!isPresident()) {
    return `
      <section class="card center-card error-card">
        <h2>Accès réservé</h2>
        <p>Cette page est visible uniquement pour le profil président.</p>
      </section>
    `;
  }
  const config = state.root?.appConfig || {};
  const seasonsList = [...(state.root?.seasonIndex?.seasons || [])];
  const playerOptions = activePlayers().sort((a, b) => normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)));
  const archivedOptions = players().filter((player) => isPlayerArchived(player)).sort((a, b) => normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)));
  const selectedPlayer = playerOptions[0] || null;
  const selectedArchived = archivedOptions[0] || null;
  return `
    <section class="card"><div class="card-head"><h2>Administration</h2><div class="muted">Saison ${escapeHtml(currentSeasonDisplay())}</div></div></section>

    <section class="admin-section-grid">
      <section class="card admin-card admin-group-card">
        <div class="card-head"><h3>Données</h3></div>
        <div class="card-body admin-actions-row wrap-actions">
          <button class="primary-btn" data-admin-export-data="1" type="button">Exporter Excel</button>
          <button class="secondary-btn" data-admin-export-json="1" type="button">Backup JSON</button>
          <label class="secondary-btn file-import-btn">Importer JSON<input data-admin-import-json="1" type="file" accept="application/json,.json" hidden /></label>
        </div>
      </section>

      <section class="card admin-card admin-group-card">
        <div class="card-head"><h3>Partage</h3></div>
        <div class="card-body admin-actions-row wrap-actions">
          <button class="${isBallonOrActive() ? 'danger-btn' : 'primary-btn'}" data-admin-toggle-ballon="${isBallonOrActive() ? '0' : '1'}" type="button">${isBallonOrActive() ? 'Désactiver Ballon d’Or' : 'Activer Ballon d’Or'}</button>
          <button class="primary-btn" data-share-ballon-range="all" type="button">Ballon global</button>
          <button class="primary-btn" data-share-ballon-vod="1" type="button">VoD</button>
          <button class="primary-btn" data-share-ballon-cards="1" type="button">Ballon Card</button>
          <button class="primary-btn" data-share-fiche-cards="1" type="button">Fiches joueurs</button>
          <button class="primary-btn" data-share-race-rank="1" type="button">Race Rank</button>
        </div>
      </section>

      <section class="card admin-card admin-group-card">
        <div class="card-head"><h3>Joueurs</h3></div>
        <div class="card-body admin-grid-two">
          <label class="form-field"><span>Nom du joueur</span><input id="adminNewPlayerName" type="text" placeholder="Nom du joueur" /></label>
          <label class="form-field"><span>Poste principal</span><select id="adminNewPlayerPosition">${POSITION_OPTIONS.map((pos) => `<option value="${pos}" ${pos === 'MC' ? 'selected' : ''}>${pos}</option>`).join('')}</select></label>
          <label class="form-field"><span>Variante avatar</span><select id="adminNewPlayerVariant"><option value="1">Avatar_N1</option><option value="2">Avatar_N2</option></select></label>
          <label class="form-field switch-field"><span>Inscrit au classement</span><span class="switch-line"><input id="adminNewPlayerRegistered" type="checkbox" checked /><span class="switch-ui"></span><small>ON = permanent · OFF = match uniquement</small></span></label>
        </div>
        <div class="card-body admin-actions-row"><button class="primary-btn" data-admin-add-player="1" type="button">Ajouter</button></div>

        <div class="card-body admin-divider"></div>
        <div class="card-body admin-grid-two">
          <label class="form-field"><span>Joueur actif</span><select id="adminPlayerSelect">${playerOptions.map((player, index) => `<option value="${player.playerId}" ${index === 0 ? 'selected' : ''}>${escapeHtml(player.displayName)}</option>`).join('')}</select></label>
          <label class="form-field"><span>Nouveau nom</span><input id="adminPlayerNameEdit" type="text" value="${escapeHtml(selectedPlayer?.displayName || '')}" placeholder="Nom du joueur" /></label>
          <label class="form-field"><span>Variante avatar</span><select id="adminPlayerVariantEdit"><option value="1" ${selectedPlayer && avatarFamily(selectedPlayer) === '1' ? 'selected' : ''}>Avatar_N1</option><option value="2" ${selectedPlayer && avatarFamily(selectedPlayer) === '2' ? 'selected' : ''}>Avatar_N2</option></select></label>
        </div>
        <div class="card-body admin-actions-row"><button class="secondary-btn" data-admin-update-selected-player="1" type="button">Enregistrer</button><button class="danger-btn" data-admin-delete-selected-player="1" type="button">Archiver</button></div>

        <div class="card-body admin-divider"></div>
        ${archivedOptions.length ? `
          <div class="card-body admin-grid-two">
            <label class="form-field"><span>Joueur archivé</span><select id="adminArchivedPlayerSelect">${archivedOptions.map((player, index) => `<option value="${player.playerId}" ${index === 0 ? 'selected' : ''}>${escapeHtml(player.displayName)} · ${escapeHtml((getPlayerPositions(player)[0] || 'Joueur').toUpperCase())}</option>`).join('')}</select></label>
            <div class="form-field"><span>Statut</span><div class="muted">${escapeHtml(selectedArchived?.displayName || '')} · archivé</div></div>
          </div>
          <div class="card-body admin-actions-row"><button class="secondary-btn" data-admin-restore-selected-player="1" type="button">Récupérer</button><button class="danger-btn" data-admin-hard-delete-selected-player="1" type="button">Supprimer définitivement</button></div>
        ` : '<div class="card-body"><p class="muted">Aucun joueur archivé.</p></div>'}
      </section>

      <section class="card admin-card admin-group-card">
        <div class="card-head"><h3>Saisons</h3></div>
        <div class="card-body admin-grid-two">
          <label class="form-field"><span>Nom affiché</span><input id="adminNewSeasonDisplay" type="text" placeholder="Ex : 26/27" /></label>
          <label class="form-field"><span>Copier les joueurs actifs</span><select id="adminSeasonCopyPlayers"><option value="1">Oui</option><option value="0">Non</option></select></label>
        </div>
        <div class="card-body admin-actions-row"><button class="primary-btn" data-admin-add-season="1" type="button">Créer</button><button class="secondary-btn" data-admin-close-season="1" type="button">Clôturer active</button></div>
        <div class="card-body admin-list">
          ${seasonsList.map((season) => `
            <div class="admin-season-row">
              <div><strong>${escapeHtml(season.displayName)}</strong><div class="muted">${escapeHtml(season.id)}${season.id === state.activeSeasonId ? ' · affichée' : ''}${season.id === state.root?.seasonIndex?.activeSeasonId ? ' · active' : ''}</div></div>
              <div class="admin-player-actions">
                ${season.id === state.activeSeasonId ? '<span class="season-active-badge">Affichée</span>' : `<button class="secondary-btn" data-admin-activate-season="${escapeHtml(season.id)}" type="button">Activer</button>`}
                ${seasonsList.length > 1 ? `<button class="danger-btn" data-admin-delete-season="${escapeHtml(season.id)}" type="button">Supprimer</button>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="card admin-card admin-group-card">
        <div class="card-head"><h3>Codes d'accès</h3></div>
        <div class="card-body admin-grid-two">
          <label class="form-field"><span>Code entraîneur</span><input id="adminCoachCodeInput" type="text" value="${escapeHtml(String(config.coachCode || ''))}" /></label>
          <label class="form-field"><span>Code président</span><input id="adminPresidentCodeInput" type="text" value="${escapeHtml(String(config.presidentCode || config.adminCode || ''))}" /></label>
        </div>
        <div class="card-body admin-actions-row"><button class="primary-btn" data-admin-save-codes="1" type="button">Enregistrer les codes</button></div>
      </section>
    </section>
  `;
}

async function saveAdminCodes() {
  const coachCode = document.getElementById('adminCoachCodeInput')?.value?.trim() || '';
  const presidentCode = document.getElementById('adminPresidentCodeInput')?.value?.trim() || '';
  if (!coachCode || !presidentCode) {
    await showAppAlert('Renseigne les deux codes.', 'Codes d’accès');
    return;
  }
  await persistWholeRoot({
    ...state.root,
    appConfig: {
      ...(state.root?.appConfig || {}),
      coachCode,
      presidentCode,
    }
  });
}

async function addAdminPlayer() {
  const name = document.getElementById('adminNewPlayerName')?.value?.trim() || '';
  const variant = document.getElementById('adminNewPlayerVariant')?.value || '1';
  const mainPosition = document.getElementById('adminNewPlayerPosition')?.value || 'MC';
  const registered = document.getElementById('adminNewPlayerRegistered')?.checked !== false;
  if (!name) {
    await showAppAlert('Entre un nom de joueur.', 'Ajouter un joueur');
    return;
  }
  const newPlayer = {
    ...createDefaultPlayer(name, variant, [mainPosition]),
    excludedFromRanking: registered ? false : true,
    temporaryMatchOnly: registered ? false : true,
    createdAt: Date.now(),
  };
  if (players().some((player) => player.playerId === newPlayer.playerId)) {
    await showAppAlert('Un joueur avec ce nom existe déjà.', 'Ajouter un joueur');
    return;
  }
  const nextPlayers = [...players(), newPlayer].sort((a, b) => normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)));
  const season = seasonData();
  const nextSeason = {
    ...season,
    players: nextPlayers,
    draftMatch: season?.draftMatch ? (() => {
      const previousPresence = new Map((season.draftMatch.presences || []).map((row) => [row.playerId, presenceStatusFromRow(row, true)]));
      return {
        ...season.draftMatch,
        presences: activePlayers(nextPlayers).map((player) => createPresenceRow(player.playerId, previousPresence.get(player.playerId) || 'pending'))
      };
    })() : createEmptyDraftMatch(activePlayers(nextPlayers))
  };
  await persistWholeRoot({
    ...state.root,
    seasons: {
      ...state.root.seasons,
      [state.activeSeasonId]: nextSeason,
    }
  });
  await showAppAlert(`${name} a été ajouté.`, 'Joueur créé');
}

async function updateAdminSelectedPlayer() {
  const playerId = document.getElementById('adminPlayerSelect')?.value || '';
  if (!playerId) return;
  const nextName = document.getElementById('adminPlayerNameEdit')?.value?.trim() || '';
  const variant = document.getElementById('adminPlayerVariantEdit')?.value || '1';
  const nextPlayers = players().map((player) => player.playerId === playerId ? {
    ...player,
    displayName: nextName || player.displayName,
    avatarId: `Avatar_N${variant === '2' ? '2' : '1'}`,
  } : player);
  await persistWholeRoot({
    ...state.root,
    seasons: {
      ...state.root.seasons,
      [state.activeSeasonId]: {
        ...seasonData(),
        players: nextPlayers,
      }
    }
  });
}

async function deleteAdminPlayer(playerId) {
  if (!(await showAppConfirm('Retirer ce joueur des prochaines compos ? Ses anciens matchs et ses stats restent conservés.', 'Supprimer joueur', 'Supprimer', true))) return;
  const season = seasonData();
  const currentPlayers = players();
  const target = currentPlayers.find((player) => player.playerId === playerId);
  if (!target) return;

  const nextPlayers = currentPlayers.map((player) => player.playerId === playerId ? {
    ...player,
    archived: true,
    archivedAt: Date.now(),
  } : player);

  const stripId = (list = []) => list.filter((id) => id !== playerId);
  const stripPresence = (list = []) => list.filter((row) => row.playerId !== playerId);
  const stripSlots = (slots, lines, ids) => {
    const next = normalizeDetailedSlots(slots, lines, ids || []);
    Object.keys(next).forEach((key) => { if (next[key] === playerId) next[key] = ''; });
    return next;
  };
  const sanitizeEditableMatch = (match = {}) => ({
    ...match,
    presences: stripPresence(match.presences || []),
    teamYellowPlayerIds: stripId(match.teamYellowPlayerIds || []),
    teamBluePlayerIds: stripId(match.teamBluePlayerIds || []),
    yellowSlots: stripSlots(match.yellowSlots, match.yellowLines, match.teamYellowPlayerIds || []),
    blueSlots: stripSlots(match.blueSlots, match.blueLines, match.teamBluePlayerIds || []),
  });

  const nextDraft = sanitizeEditableMatch(season?.draftMatch || createEmptyDraftMatch(activePlayers(nextPlayers)));
  const nextMatches = Array.isArray(season?.matches) ? season.matches.map((match) => {
    if (match.statsApplied === true || (typeof match.yellowScore === 'number' && typeof match.blueScore === 'number' && match.closedAt)) return match;
    if (upcomingMatchFromSeason()?.matchId && match.matchId !== upcomingMatchFromSeason().matchId) return match;
    return sanitizeEditableMatch(match);
  }) : [];

  await persistWholeRoot({
    ...state.root,
    seasons: {
      ...state.root.seasons,
      [state.activeSeasonId]: {
        ...season,
        players: nextPlayers,
        draftMatch: nextDraft,
        matches: nextMatches,
      }
    }
  });
}

async function restoreArchivedPlayer(playerId) {
  const season = seasonData();
  const currentPlayers = players();
  const target = currentPlayers.find((player) => player.playerId === playerId && isPlayerArchived(player));
  if (!target) return;
  const nextPlayers = currentPlayers.map((player) => {
    if (player.playerId !== playerId) return player;
    const restored = { ...player, archived: false };
    delete restored.archivedAt;
    delete restored.deletedAt;
    return restored;
  });
  const draft = season?.draftMatch || createEmptyDraftMatch(activePlayers(nextPlayers));
  const presenceById = new Map((draft.presences || []).map((row) => [row.playerId, presenceStatusFromRow(row, true)]));
  if (!presenceById.has(playerId)) presenceById.set(playerId, 'pending');
  const nextDraft = {
    ...draft,
    presences: activePlayers(nextPlayers).map((player) => createPresenceRow(player.playerId, presenceById.get(player.playerId) || 'pending')),
  };
  await persistWholeRoot({
    ...state.root,
    seasons: {
      ...state.root.seasons,
      [state.activeSeasonId]: {
        ...season,
        players: nextPlayers,
        draftMatch: nextDraft,
      }
    }
  });
}

async function hardDeleteArchivedPlayer(playerId) {
  const season = seasonData();
  const target = players().find((player) => player.playerId === playerId && isPlayerArchived(player));
  if (!target) return;
  if (!(await showAppConfirm(`Supprimer définitivement ${target.displayName} de la liste des joueurs ? Les anciens matchs et stats déjà passés restent conservés.`, 'Suppression définitive', 'Continuer', true))) return;
  if (!(await showAppConfirm('Confirmation finale : le joueur disparaîtra de la liste active/archivée, mais ses anciens matchs ne seront pas effacés.', 'Confirmation finale', 'Supprimer définitivement', true))) return;

  const stripId = (list = []) => list.filter((id) => id !== playerId);
  const stripRows = (list = []) => list.filter((row) => row.playerId !== playerId);
  const stripGoals = (list = []) => (list || []).filter((goal) => goal.scorerPlayerId !== playerId && goal.assistPlayerId !== playerId);
  const stripSlots = (slots, lines, ids) => {
    const next = normalizeDetailedSlots(slots, lines, ids || []);
    Object.keys(next).forEach((key) => { if (next[key] === playerId) next[key] = ''; });
    return next;
  };
  const sanitizeFutureMatch = (match = {}) => ({
    ...match,
    presences: stripRows(match.presences || []),
    contributions: stripRows(match.contributions || []),
    teamYellowPlayerIds: stripId(match.teamYellowPlayerIds || []),
    teamBluePlayerIds: stripId(match.teamBluePlayerIds || []),
    yellowSlots: stripSlots(match.yellowSlots, match.yellowLines, match.teamYellowPlayerIds || []),
    blueSlots: stripSlots(match.blueSlots, match.blueLines, match.teamBluePlayerIds || []),
    yellowGoals: stripGoals(match.yellowGoals || []),
    blueGoals: stripGoals(match.blueGoals || []),
    yellowMvpPlayerId: match.yellowMvpPlayerId === playerId ? '' : match.yellowMvpPlayerId,
    blueMvpPlayerId: match.blueMvpPlayerId === playerId ? '' : match.blueMvpPlayerId,
  });
  const isCompletedMatch = (match = {}) => match.statsApplied === true || (typeof match.yellowScore === 'number' && typeof match.blueScore === 'number' && !!match.closedAt);
  const nextPlayers = players().filter((player) => player.playerId !== playerId);
  await persistWholeRoot({
    ...state.root,
    seasons: {
      ...state.root.seasons,
      [state.activeSeasonId]: {
        ...season,
        players: nextPlayers,
        draftMatch: sanitizeFutureMatch(season?.draftMatch || createEmptyDraftMatch(activePlayers(nextPlayers))),
        matches: Array.isArray(season?.matches) ? season.matches.map((match) => isCompletedMatch(match) ? match : sanitizeFutureMatch(match)) : [],
      }
    }
  });
}


async function publishAdminEleven() {
  ensureAdminElevenState();
  const slots = normalizeDetailedSlots(state.adminElevenSlots);
  const benchPlayerIds = [...new Set((state.adminElevenBenchIds || []).filter(Boolean))];
  await persistWholeRoot({
    ...state.root,
    seasons: {
      ...state.root.seasons,
      [state.activeSeasonId]: {
        ...seasonData(),
        publishedEleven: {
          slots,
          benchPlayerIds,
          sourceTop16PlayerIds: [],
          publishedAt: Date.now(),
        }
      }
    }
  });
}

async function deletePublishedEleven() {
  const season = { ...(seasonData() || {}) };
  delete season.publishedEleven;
  await persistWholeRoot({
    ...state.root,
    seasons: {
      ...state.root.seasons,
      [state.activeSeasonId]: season,
    }
  });
}

async function addAdminTrophy() {
  const trophyType = document.getElementById('trophyTypeInput')?.value || 'champion';
  const winnerPlayerId = document.getElementById('adminTrophyWinnerSelect')?.value || document.getElementById('trophyWinnerSelect')?.value || '';
  if (!winnerPlayerId) {
    await showAppAlert('Choisis le gagnant du trophée.', 'Trophée');
    return;
  }
  const titleMap = { champion: 'Champion', scorer: 'Golden Boot', playmaker: 'Playmaker', mvp: 'MVP' };
  const title = titleMap[trophyType] || trophyType;
  const nextItems = [...(state.root?.trophyRoom?.items || []), {
    id: `trophy_${Date.now()}`,
    type: trophyType,
    title,
    winnerPlayerId,
    seasonId: state.activeSeasonId,
    createdAt: Date.now(),
  }];
  await persistWholeRoot({
    ...state.root,
    trophyRoom: {
      ...(state.root?.trophyRoom || {}),
      items: nextItems,
    }
  });
}

async function addAdminSeason() {
  const displayName = document.getElementById('adminNewSeasonDisplay')?.value?.trim() || '';
  const copyPlayers = document.getElementById('adminSeasonCopyPlayers')?.value !== '0';
  if (!displayName) {
    await showAppAlert('Entre un nom de saison.', 'Ajouter une saison');
    return;
  }
  const seasonId = seasonDisplayToId(displayName);
  if (!seasonId) {
    await showAppAlert('Nom de saison invalide.', 'Ajouter une saison');
    return;
  }
  if (state.root?.seasons?.[seasonId]) {
    await showAppAlert('Cette saison existe déjà.', 'Ajouter une saison');
    return;
  }
  const sourcePlayers = copyPlayers ? rankingPlayers().map((player) => ({ ...emptyPlayerSeason(player), archived: false, archivedAt: null })) : [];
  const seasonTemplate = createSeasonTemplate(seasonId, displayName, sourcePlayers);
  await persistWholeRoot({
    ...state.root,
    seasons: {
      ...state.root.seasons,
      [seasonId]: seasonTemplate,
    },
    seasonIndex: {
      ...(state.root?.seasonIndex || {}),
      activeSeasonId: state.root?.seasonIndex?.activeSeasonId || seasonId,
      seasons: [...(state.root?.seasonIndex?.seasons || []), { id: seasonId, displayName, resourceName: seasonId }]
    }
  });
}

async function activateAdminSeason(seasonId) {
  state.activeSeasonId = seasonId;
  await persistWholeRoot({
    ...state.root,
    seasonIndex: {
      ...(state.root?.seasonIndex || {}),
      activeSeasonId: seasonId,
      seasons: [...(state.root?.seasonIndex?.seasons || [])]
    }
  });
}

async function deleteAdminSeason(seasonId) {
  if (!(state.root?.seasonIndex?.seasons || []).some((season) => season.id === seasonId)) return;
  if (!(await showAppConfirm('Supprimer cette saison ?', 'Supprimer saison', 'Supprimer', true))) return;
  const seasonsMap = { ...(state.root?.seasons || {}) };
  delete seasonsMap[seasonId];
  const nextSeasonList = (state.root?.seasonIndex?.seasons || []).filter((season) => season.id !== seasonId);
  const nextActive = state.activeSeasonId === seasonId ? (nextSeasonList[0]?.id || '') : state.activeSeasonId;
  state.activeSeasonId = nextActive;
  await persistWholeRoot({
    ...state.root,
    seasons: seasonsMap,
    seasonIndex: {
      ...(state.root?.seasonIndex || {}),
      activeSeasonId: nextActive,
      seasons: nextSeasonList,
    }
  });
}


function nextSeasonDisplayName(displayName = currentSeasonDisplay()) {
  const match = String(displayName || '').match(/(\d{2})\/(\d{2})/);
  if (!match) return '';
  const start = Number(match[1]);
  const end = Number(match[2]);
  return `${String((start + 1) % 100).padStart(2, '0')}/${String((end + 1) % 100).padStart(2, '0')}`;
}

async function closeActiveSeasonAndCreateNext() {
  const currentId = state.root?.seasonIndex?.activeSeasonId || state.activeSeasonId;
  const current = state.root?.seasons?.[currentId];
  if (!current) return;
  const nextDisplay = nextSeasonDisplayName(current.displayName || currentSeasonDisplay());
  if (!nextDisplay) {
    await showAppAlert('Impossible de calculer la prochaine saison.', 'Clôturer la saison');
    return;
  }
  const nextId = seasonDisplayToId(nextDisplay);
  if (state.root?.seasons?.[nextId]) {
    state.activeSeasonId = nextId;
    await persistWholeRoot({
      ...state.root,
      seasonIndex: {
        ...(state.root?.seasonIndex || {}),
        activeSeasonId: nextId,
        seasons: [...(state.root?.seasonIndex?.seasons || [])]
      },
      seasons: {
        ...state.root.seasons,
        [currentId]: { ...current, closedAt: Date.now() }
      }
    });
    return;
  }
  const sourcePlayers = rankingPlayers().map((player) => ({ ...emptyPlayerSeason(player), preferredPositions: [...getPlayerPositions(player)], avatarId: player.avatarId, displayName: player.displayName, playerId: player.playerId, archived: false, archivedAt: null }));
  const seasonTemplate = createSeasonTemplate(nextId, nextDisplay, sourcePlayers);
  state.activeSeasonId = nextId;
  await persistWholeRoot({
    ...state.root,
    seasonIndex: {
      ...(state.root?.seasonIndex || {}),
      activeSeasonId: nextId,
      seasons: [...(state.root?.seasonIndex?.seasons || []), { id: nextId, displayName: nextDisplay, resourceName: nextId }]
    },
    seasons: {
      ...state.root.seasons,
      [currentId]: { ...current, closedAt: Date.now() },
      [nextId]: seasonTemplate,
    }
  });
}

async function toggleAdminTrophies() {
  const enabled = !(state.root?.appConfig?.trophyRoomEnabled);
  await persistWholeRoot({
    ...state.root,
    appConfig: {
      ...(state.root?.appConfig || {}),
      trophyRoomEnabled: enabled,
    }
  });
}

function attachAdminInteractions() {
  const playerSelect = document.getElementById('adminPlayerSelect');
  const playerNameInput = document.getElementById('adminPlayerNameEdit');
  const playerVariantSelect = document.getElementById('adminPlayerVariantEdit');
  if (playerSelect && playerNameInput && playerVariantSelect) {
    playerSelect.addEventListener('change', () => {
      const player = playerById(playerSelect.value);
      if (!player) return;
      playerNameInput.value = player.displayName || '';
      playerVariantSelect.value = avatarFamily(player) === '2' ? '2' : '1';
    });
  }
  els.viewMount.querySelectorAll('[data-admin-save-codes]').forEach((btn) => btn.addEventListener('click', async () => { await saveAdminCodes(); renderCurrentView(); }));
  els.viewMount.querySelectorAll('[data-admin-export-data]').forEach((btn) => btn.addEventListener('click', async () => { await exportAdminData(); }));
  els.viewMount.querySelectorAll('[data-admin-export-json]').forEach((btn) => btn.addEventListener('click', async () => { await exportAdminJsonBackup(); }));
  els.viewMount.querySelectorAll('[data-admin-import-json]').forEach((input) => input.addEventListener('change', async () => { await importAdminJsonBackup(input.files?.[0]); input.value = ''; }));
  els.viewMount.querySelectorAll('[data-admin-toggle-ballon]').forEach((btn) => btn.addEventListener('click', async () => { await setBallonOrActive(btn.dataset.adminToggleBallon === '1'); renderCurrentView(); }));
  els.viewMount.querySelectorAll('[data-share-ballon-range]').forEach((btn) => btn.addEventListener('click', async () => { await shareBallonOrRanking(btn.dataset.shareBallonRange); }));
  els.viewMount.querySelectorAll('[data-share-ballon-vod]').forEach((btn) => btn.addEventListener('click', async () => { await shareBallonOrVod(); }));
  els.viewMount.querySelectorAll('[data-share-ballon-cards]').forEach((btn) => btn.addEventListener('click', async () => { await shareBallonOrCards(); }));
  els.viewMount.querySelectorAll('[data-share-fiche-cards]').forEach((btn) => btn.addEventListener('click', async () => { await shareAllPlayerCards(); }));
  els.viewMount.querySelectorAll('[data-share-cov-cup]').forEach((btn) => btn.addEventListener('click', async () => { await shareCovCup(btn.dataset.shareCovCup || 'groups'); }));
  els.viewMount.querySelectorAll('[data-share-race-rank]').forEach((btn) => btn.addEventListener('click', async () => { await shareRaceRank(); }));
  els.viewMount.querySelectorAll('[data-admin-add-player]').forEach((btn) => btn.addEventListener('click', async () => { await addAdminPlayer(); renderCurrentView(); }));
  els.viewMount.querySelectorAll('[data-admin-update-selected-player]').forEach((btn) => btn.addEventListener('click', async () => { await updateAdminSelectedPlayer(); renderCurrentView(); }));
  els.viewMount.querySelectorAll('[data-admin-delete-selected-player]').forEach((btn) => btn.addEventListener('click', async () => {
    const playerId = document.getElementById('adminPlayerSelect')?.value || '';
    if (!playerId) return;
    await deleteAdminPlayer(playerId);
    renderCurrentView();
  }));
  els.viewMount.querySelectorAll('[data-admin-restore-selected-player]').forEach((btn) => btn.addEventListener('click', async () => {
    const playerId = document.getElementById('adminArchivedPlayerSelect')?.value || '';
    if (!playerId) return;
    await restoreArchivedPlayer(playerId);
    renderCurrentView();
  }));
  els.viewMount.querySelectorAll('[data-admin-hard-delete-selected-player]').forEach((btn) => btn.addEventListener('click', async () => {
    const playerId = document.getElementById('adminArchivedPlayerSelect')?.value || '';
    if (!playerId) return;
    await hardDeleteArchivedPlayer(playerId);
    renderCurrentView();
  }));
  els.viewMount.querySelectorAll('[data-admin-add-season]').forEach((btn) => btn.addEventListener('click', async () => { await addAdminSeason(); renderCurrentView(); }));
  els.viewMount.querySelectorAll('[data-admin-close-season]').forEach((btn) => btn.addEventListener('click', async () => { await closeActiveSeasonAndCreateNext(); renderCurrentView(); }));
  els.viewMount.querySelectorAll('[data-admin-activate-season]').forEach((btn) => btn.addEventListener('click', async () => { await activateAdminSeason(btn.dataset.adminActivateSeason); resetAdminElevenState(); renderCurrentView(); }));
  els.viewMount.querySelectorAll('[data-admin-delete-season]').forEach((btn) => btn.addEventListener('click', async () => { await deleteAdminSeason(btn.dataset.adminDeleteSeason); resetAdminElevenState(); renderCurrentView(); }));
}


function openElevenAssignDialog(playerId) {
  const player = playerById(playerId);
  if (!player) return;
  els.featureDialogTitle.textContent = `Ajouter ${player.displayName}`;
  els.featureDialogBody.innerHTML = `
    <section class="card">
      <div class="card-body eleven-assign-popup">
        <div class="player-mini popup-player-mini">
          <img class="avatar" src="${avatarFor(player)}" alt="${escapeHtml(player.displayName)}" />
          <div>
            <div class="name">${escapeHtml(player.displayName)}</div>
            <div class="stat">${escapeHtml(positionsText(player))}</div>
          </div>
        </div>
        <div class="eleven-position-popup-grid">
          ${COMPO_POSITION_OPTIONS.map((position) => `
            <button class="tab-btn" data-eleven-popup-position="${position}" data-player-id="${escapeHtml(player.playerId)}" type="button">${compoPositionLabel(position)}</button>
          `).join('')}
          <button class="tab-btn active" data-eleven-popup-bench="1" data-player-id="${escapeHtml(player.playerId)}" type="button">Rempl</button>
        </div>
      </div>
    </section>
  `;
  els.featureDialogBody.querySelectorAll('[data-eleven-popup-position]').forEach((btn) => btn.addEventListener('click', () => {
    placeElevenPlayer(btn.dataset.playerId, btn.dataset.elevenPopupPosition);
    els.featureDialog.close();
  }));
  els.featureDialogBody.querySelectorAll('[data-eleven-popup-bench]').forEach((btn) => btn.addEventListener('click', () => {
    benchElevenPlayer(btn.dataset.playerId);
    els.featureDialog.close();
  }));
  els.featureDialog.showModal();
}

function placeElevenPlayer(playerId, position) {
  ensureAdminElevenState();
  state.adminElevenBenchIds = (state.adminElevenBenchIds || []).filter((id) => id !== playerId);
  Object.keys(state.adminElevenSlots).forEach((key) => { if (state.adminElevenSlots[key] === playerId) state.adminElevenSlots[key] = ''; });
  state.adminElevenSlots[position] = playerId;
  rerenderPreservePageScroll();
}

function benchElevenPlayer(playerId) {
  ensureAdminElevenState();
  Object.keys(state.adminElevenSlots).forEach((key) => { if (state.adminElevenSlots[key] === playerId) state.adminElevenSlots[key] = ''; });
  if (!state.adminElevenBenchIds.includes(playerId)) state.adminElevenBenchIds.push(playerId);
  rerenderPreservePageScroll();
}


function applyAutoElevenProposal() {
  const slots = buildElevenOfSeason();
  if (!slots) return;
  state.adminElevenSlots = normalizeDetailedSlots(slots);
  const assigned = new Set(flattenDetailedSlots(state.adminElevenSlots));
  state.adminElevenBenchIds = topSixteenPlayers()
    .map((player) => player.playerId)
    .filter((id) => !assigned.has(id))
    .slice(0, 5);
  rerenderPreservePageScroll();
}


function attachElevenManagerInteractions() {
  els.viewMount.querySelectorAll('[data-eleven-open-assign]').forEach((btn) => btn.addEventListener('click', () => {
    openElevenAssignDialog(btn.dataset.elevenOpenAssign);
  }));
  els.viewMount.querySelectorAll('.admin-eleven-board [data-unassign-player]').forEach((btn) => btn.addEventListener('click', () => {
    ensureAdminElevenState();
    Object.keys(state.adminElevenSlots).forEach((key) => { if (state.adminElevenSlots[key] === btn.dataset.unassignPlayer) state.adminElevenSlots[key] = ''; });
    rerenderPreservePageScroll();
  }));
  els.viewMount.querySelectorAll('[data-eleven-unbench]').forEach((btn) => btn.addEventListener('click', () => {
    ensureAdminElevenState();
    state.adminElevenBenchIds = (state.adminElevenBenchIds || []).filter((id) => id !== btn.dataset.elevenUnbench);
    rerenderPreservePageScroll();
  }));
  els.viewMount.querySelectorAll('[data-eleven-reset]').forEach((btn) => btn.addEventListener('click', () => { resetAdminElevenState(false); rerenderPreservePageScroll(); }));
  els.viewMount.querySelectorAll('[data-eleven-auto]').forEach((btn) => btn.addEventListener('click', () => applyAutoElevenProposal()));
  els.viewMount.querySelectorAll('[data-eleven-publish]').forEach((btn) => btn.addEventListener('click', async () => { await publishAdminEleven(); renderCurrentView(); }));
  els.viewMount.querySelectorAll('[data-eleven-delete]').forEach((btn) => btn.addEventListener('click', async () => { await deletePublishedEleven(); resetAdminElevenState(false); renderCurrentView(); }));
  els.viewMount.querySelectorAll('[data-eleven-share]').forEach((btn) => btn.addEventListener('click', async () => { await shareCompoFromSource('eleven_editor'); }));
}

function autoCompoPlayerScore(player) {
  const rating = Number(playerOverallRating(player.playerId).rating || 60);
  const form = recentForm(player.playerId, 5).reduce((sum, item) => sum + (item.result === 'V' ? 3 : item.result === 'N' ? 1 : 0), 0);
  return rating + form * 0.6 + Number(player.points || 0) * 0.04;
}

function autoSlotsForTeam(teamIds = []) {
  const slots = emptyDetailedSlots();
  const playersById = new Map(teamIds.map((id) => [id, playerById(id)]).filter(([, player]) => player));
  const ids = [...teamIds].filter((id) => playersById.has(id));
  const taken = new Set();
  const preferredSlotOrder = ['GB','DC','MC','BU','DG','DD','MDC','MoC','MG','MD','AG','AD','DCG','DCD','MCG','MCD','MDCG','MDCD','MoCG','MoCD','ACG','ACD'];
  const place = (id, preferredSlots = preferredSlotOrder) => {
    const player = playersById.get(id);
    if (!player || taken.has(id)) return false;
    const sortedSlots = [...preferredSlots].sort((a, b) => slotPriorityForPlayer(player, a) - slotPriorityForPlayer(player, b) || preferredSlotOrder.indexOf(a) - preferredSlotOrder.indexOf(b));
    const slot = sortedSlots.find((candidate) => !slots[candidate]);
    if (!slot) return false;
    slots[slot] = id;
    taken.add(id);
    return true;
  };
  const gk = ids.find((id) => getPlayerPositions(playersById.get(id)).includes('GB'));
  if (gk) place(gk, ['GB']);
  [...ids].sort((a, b) => autoCompoPlayerScore(playersById.get(b)) - autoCompoPlayerScore(playersById.get(a))).forEach((id) => place(id));
  return slots;
}

function applyBalancedCompoProposal(mode = 'fresh') {
  ensureCoachEditors();
  const presentIds = presentPlayerIdsFromDraft();
  if (!presentIds.length) return;
  const keepExisting = mode === 'complete';
  const yellowLocked = keepExisting ? flattenDetailedSlots(state.coachYellowSlots || {}) : [];
  const blueLocked = keepExisting ? flattenDetailedSlots(state.coachBlueSlots || {}) : [];
  const locked = new Set([...yellowLocked, ...blueLocked]);
  const yellowIds = [...yellowLocked];
  const blueIds = [...blueLocked];
  const teamPower = (ids) => ids.reduce((sum, id) => sum + autoCompoPlayerScore(playerById(id) || {}), 0);
  presentIds
    .filter((id) => !locked.has(id))
    .map((id) => playerById(id))
    .filter(Boolean)
    .sort((a, b) => autoCompoPlayerScore(b) - autoCompoPlayerScore(a) || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)))
    .forEach((player) => {
      if (yellowIds.length < blueIds.length) yellowIds.push(player.playerId);
      else if (blueIds.length < yellowIds.length) blueIds.push(player.playerId);
      else if (teamPower(yellowIds) <= teamPower(blueIds)) yellowIds.push(player.playerId);
      else blueIds.push(player.playerId);
    });
  state.coachYellowSlots = autoSlotsForTeam(yellowIds);
  state.coachBlueSlots = autoSlotsForTeam(blueIds);
}

function teamBalanceSummary(slots) {
  const ids = flattenDetailedSlots(slots || {});
  const attack = ['AG','ACG','BU','ACD','AD'];
  const middle = ['MoCG','MoC','MoCD','MG','MCG','MC','MCD','MD','MDCG','MDC','MDCD'];
  const defense = ['DG','DCG','DC','DCD','DD','GB'];
  const valueFor = (positions) => positions.reduce((sum, pos) => {
    const player = playerById(slots?.[pos]);
    return sum + (player ? autoCompoPlayerScore(player) : 0);
  }, 0);
  return {
    count: ids.length,
    global: Math.round(ids.reduce((sum, id) => sum + autoCompoPlayerScore(playerById(id) || {}), 0)),
    attack: Math.round(valueFor(attack)),
    middle: Math.round(valueFor(middle)),
    defense: Math.round(valueFor(defense)),
  };
}

function teamLineNotesText(summary) {
  return `DEF ${Number(summary?.defense || 0)} · MIL ${Number(summary?.middle || 0)} · ATT ${Number(summary?.attack || 0)}`;
}

function balanceDiffText(yellow, blue) {
  const diff = Number(yellow?.global || 0) - Number(blue?.global || 0);
  return `${diff > 0 ? '+' : ''}${diff} ${diff > 0 ? 'Jaune' : diff < 0 ? 'Bleu' : 'équilibré'}`;
}

function matchBalanceMarkup(match) {
  const yellowSlots = sourceTeamSlots(match, 'yellow');
  const blueSlots = sourceTeamSlots(match, 'blue');
  const yellow = teamBalanceSummary(yellowSlots);
  const blue = teamBalanceSummary(blueSlots);
  return `
    <section class="card match-balance-card">
      <div class="card-head"><h3>Notes par ligne</h3></div>
      <div class="card-body compo-balance-grid match-balance-grid">
        <div class="balance-team yellow-soft"><strong>Jaune</strong><span>${yellow.count} joueurs · ${yellow.global}</span><small>${teamLineNotesText(yellow)}</small></div>
        <div class="balance-team blue-soft"><strong>Bleu</strong><span>${blue.count} joueurs · ${blue.global}</span><small>${teamLineNotesText(blue)}</small></div>
        <div class="balance-diff"><strong>Écart</strong><span>${balanceDiffText(yellow, blue)}</span></div>
      </div>
    </section>`;
}

function renderCompoBalancePanel(yellowSlots, blueSlots) {
  const yellow = teamBalanceSummary(yellowSlots);
  const blue = teamBalanceSummary(blueSlots);
  const diff = yellow.global - blue.global;
  return `
    <section class="card compo-balance-card">
      <div class="card-head"><h3>Assistant compo</h3></div>
      <div class="card-body compo-balance-actions">
        <button class="primary-btn" data-auto-compo="fresh" type="button">Proposer équilibre</button>
        <button class="secondary-btn" data-auto-compo="complete" type="button">Compléter les vides</button>
      </div>
      <div class="card-body compo-balance-grid">
        <div class="balance-team yellow-soft"><strong>Jaune</strong><span>${yellow.count} joueurs · ${yellow.global}</span><small>${teamLineNotesText(yellow)}</small></div>
        <div class="balance-team blue-soft"><strong>Bleu</strong><span>${blue.count} joueurs · ${blue.global}</span><small>${teamLineNotesText(blue)}</small></div>
        <div class="balance-diff"><strong>Écart</strong><span>${balanceDiffText(yellow, blue)}</span></div>
      </div>
    </section>`;
}

function renderCompleteMatch() {
  const target = currentEditableMatch();
  const presentCount = presentPlayerIdsFromDraft().length;
  const canScore = isPresident();
  const title = state.editingMatchId ? `Modifier match · ${target?.dateLabel || ''}` : 'Compléter match';
  return `
    <section class="card hero-card">
      <div class="hero-grid hero-center">
        <div>
          <div class="eyebrow">${escapeHtml(title)}</div>
          <div class="next-match-date">${escapeHtml(target?.dateLabel || currentUpcomingInfo().dateLabel)}</div>
          <div class="next-match-time">${escapeHtml(target?.time || currentUpcomingInfo().time)}</div>
        </div>
        <div class="coach-home-actions"><button class="secondary-btn" data-view-switch="home" type="button">Retour</button></div>
      </div>
    </section>
    <section class="card">
      <div class="card-body coach-entry-grid">
        <button class="coach-entry-btn ${state.completeMatchStep === 'presence' ? 'active' : ''}" data-complete-step="presence" type="button">Présence</button>
        <button class="coach-entry-btn ${state.completeMatchStep === 'compo' ? 'active' : ''}" data-complete-step="compo" type="button" ${presentCount ? '' : 'disabled'}>Faire compo</button>
        ${canScore ? `<button class="coach-entry-btn ${state.completeMatchStep === 'score' ? 'active' : ''}" data-complete-step="score" type="button" ${(target?.teamYellowPlayerIds?.length || target?.teamBluePlayerIds?.length || state.coachYellowEdits?.length || state.coachBlueEdits?.length) ? '' : 'disabled'}>Score</button>` : ''}
      </div>
    </section>
    ${state.completeMatchStep === 'presence' ? renderPresenceEditor(target) : state.completeMatchStep === 'compo' ? renderCompoEditor(target) : renderScoreEditor(target)}
  `;
}

function renderPresenceEditor(target) {
  const map = draftPresenceMap();
  const list = playersInMatch(target).sort((a, b) => normalizeString(a.displayName).localeCompare(normalizeString(b.displayName)));
  const presentCount = [...map.values()].filter((status) => status === 'present').length;
  return `
    <section class="card">
      <div class="card-head"><h2>Total présents : ${presentCount}</h2></div>
      <div class="card-body coach-presence-list">
        ${list.map((player) => {
          const status = map.get(player.playerId) || 'pending';
          return `
            <div class="presence-row">
              <img class="presence-avatar" src="${avatarFor(player)}" alt="${escapeHtml(player.displayName)}" />
              <div class="presence-name">${escapeHtml(player.displayName)}</div>
              <button class="presence-toggle ${status}" data-toggle-presence="${escapeHtml(player.playerId)}" type="button">${presenceStatusLabel(status)}</button>
            </div>
          `;
        }).join('')}
      </div>
      <div class="card-body coach-save-row">
        <button class="primary-btn" data-save-presence="1" type="button">${state.coachSaving ? 'Enregistrement...' : 'Enregistrer'}</button>
      </div>
    </section>
  `;
}

function renderAvailablePlayerTile(playerId) {
  const player = playerById(playerId);
  if (!player) return '';
  const lane = state.coachSelectedLane || 'GB';
  const yellowDisabled = !canAssignToTeam(state.coachYellowLines, lane);
  const blueDisabled = !canAssignToTeam(state.coachBlueLines, lane);
  return `
    <div class="available-row">
      <img class="presence-avatar" src="${avatarFor(player)}" alt="${escapeHtml(player.displayName)}" />
      <div class="presence-name">${escapeHtml(player.displayName)}</div>
      <div class="assign-buttons">
        <button class="assign-btn yellow" data-assign-team="yellow" data-player-id="${escapeHtml(playerId)}" type="button" ${yellowDisabled ? 'disabled' : ''}>Jaune</button>
        <button class="assign-btn blue" data-assign-team="blue" data-player-id="${escapeHtml(playerId)}" type="button" ${blueDisabled ? 'disabled' : ''}>Bleu</button>
      </div>
    </div>
  `;
}

function renderLaneCount(lines, lane, teamColor) {
  return `<span class="lane-count ${teamColor}">${laneLabel(lane)} ${teamLineCount(lines, lane)}/${laneQuota(lane)}</span>`;
}

function renderCompoEditor(target) {
  const presentIds = presentPlayerIdsFromDraft();
  ensureCoachEditors();
  const yellowSlots = state.coachYellowSlots;
  const blueSlots = state.coachBlueSlots;
  const selectedPosition = state.coachSelectedLane || 'GB';
  const assigned = new Set([...flattenDetailedSlots(yellowSlots), ...flattenDetailedSlots(blueSlots)]);
  const available = presentIds
    .filter((id) => !assigned.has(id))
    .map((id) => playerById(id))
    .filter(Boolean)
    .sort((a, b) => {
      const pa = slotPriorityForPlayer(a, selectedPosition);
      const pb = slotPriorityForPlayer(b, selectedPosition);
      return pa - pb || normalizeString(a.displayName).localeCompare(normalizeString(b.displayName));
    });
  const yellowOccupant = playerDisplayName(yellowSlots[selectedPosition]);
  const blueOccupant = playerDisplayName(blueSlots[selectedPosition]);
  return `
    <section class="card">
      <div class="card-head compo-head">
        <div>
          <h2>Faire compo</h2>
          <div class="compo-date-sub">${escapeHtml(target?.dateLabel || currentUpcomingInfo().dateLabel)}</div>
        </div>
        <button class="tab-btn icon-with-label" data-open-model-info="1" type="button">ℹ︎ <span>Modèle</span></button>
      </div>
      <div class="card-body coach-position-toolbar" data-preserve-scroll-key="compo-position-toolbar">
        ${COMPO_POSITION_OPTIONS.map((position) => `<button class="tab-btn ${selectedPosition === position ? 'active' : ''}" data-select-slot="${position}" type="button">${compoPositionLabel(position)}</button>`).join('')}
      </div>
      <div class="card-body slot-occupancy-row">
        <div class="slot-occupancy yellow-soft"><strong>Jaune</strong><span>${escapeHtml(yellowOccupant || 'Libre')}</span></div>
        <div class="slot-occupancy blue-soft"><strong>Bleu</strong><span>${escapeHtml(blueOccupant || 'Libre')}</span></div>
      </div>
      <div class="card-body available-list vertical-scroll" data-preserve-scroll-key="compo-players-list">
        ${available.length ? available.map((player) => {
          const priority = slotPriorityForPlayer(player, selectedPosition);
          const priorityLabel = priority === 0 ? 'Poste principal' : priority === 1 ? 'Poste secondaire' : 'Autre poste';
          return `
            <div class="available-row priority-${priority}">
              <img class="presence-avatar" src="${avatarFor(player)}" alt="${escapeHtml(player.displayName)}" />
              <div>
                <div class="presence-name">${escapeHtml(player.displayName)}</div>
                <div class="positions-order-text">${escapeHtml(positionsText(player))}</div>
                <div class="position-priority-badge">${escapeHtml(priorityLabel)}</div>
              </div>
              <div class="assign-buttons">
                <button class="assign-btn yellow" data-assign-slot-team="yellow" data-player-id="${escapeHtml(player.playerId)}" type="button">Jaune</button>
                <button class="assign-btn blue" data-assign-slot-team="blue" data-player-id="${escapeHtml(player.playerId)}" type="button">Bleu</button>
              </div>
            </div>
          `;
        }).join('') : '<div class="empty-state">Aucun joueur disponible.</div>'}
      </div>
    </section>
    ${renderCompoBalancePanel(yellowSlots, blueSlots)}
    <section class="card">
      <div class="card-head compo-head">
        <div>
          <h2>Compo du match</h2>
          <div class="compo-date-sub">${escapeHtml(target?.dateLabel || currentUpcomingInfo().dateLabel)}</div>
        </div>
        <div class="compo-head-actions">
          ${canShareCompo() ? shareButtonMarkup(`data-share-compo-source="${target?.matchId ? `match:${escapeHtml(target.matchId)}` : 'draft'}"`, 'tab-btn icon-only-btn') : ''}
        </div>
      </div>
      <div class="card-body compo-shell mode-field coach-compo-editor compo-dual-grid">
        <section class="team-box compo-team-card yellow-soft">
          <div class="coach-team-board">${renderDetailedPitchBoard(yellowSlots, 'yellow')}</div>
        </section>
        <section class="team-box compo-team-card blue-soft">
          <div class="coach-team-board">${renderDetailedPitchBoard(blueSlots, 'blue')}</div>
        </section>
      </div>
      <div class="card-body coach-save-row">
        <button class="secondary-btn" data-reset-compo="1" type="button">Réinitialiser</button>
        <button class="primary-btn" data-save-compo="1" type="button">${state.coachSaving ? 'Enregistrement...' : 'Enregistrer'}</button>
      </div>
    </section>
  `;
}

function initializeScoreEditors(match) {
  if (!match) return;
  if (!state.scoreYellowGoals) {
    state.scoreYellowGoals = {};
    (match.yellowGoals || []).forEach((goal) => { state.scoreYellowGoals[goal.scorerPlayerId] = (state.scoreYellowGoals[goal.scorerPlayerId] || 0) + 1; });
  }
  if (!state.scoreYellowAssists) {
    state.scoreYellowAssists = {};
    (match.yellowGoals || []).forEach((goal) => { if (goal.assistPlayerId) state.scoreYellowAssists[goal.assistPlayerId] = (state.scoreYellowAssists[goal.assistPlayerId] || 0) + 1; });
  }
  if (!state.scoreBlueGoals) {
    state.scoreBlueGoals = {};
    (match.blueGoals || []).forEach((goal) => { state.scoreBlueGoals[goal.scorerPlayerId] = (state.scoreBlueGoals[goal.scorerPlayerId] || 0) + 1; });
  }
  if (!state.scoreBlueAssists) {
    state.scoreBlueAssists = {};
    (match.blueGoals || []).forEach((goal) => { if (goal.assistPlayerId) state.scoreBlueAssists[goal.assistPlayerId] = (state.scoreBlueAssists[goal.assistPlayerId] || 0) + 1; });
  }
  if (!state.scoreYellowMvpId) state.scoreYellowMvpId = match.yellowMvpPlayerId || '';
  if (!state.scoreBlueMvpId) state.scoreBlueMvpId = match.blueMvpPlayerId || '';
}

function scoreBlockPlayerIds(team) {
  const target = currentEditableMatch() || currentDraft();
  const primary = team === 'yellow' ? (target.teamYellowPlayerIds || []) : (target.teamBluePlayerIds || []);
  const secondary = team === 'yellow' ? (target.teamBluePlayerIds || []) : (target.teamYellowPlayerIds || []);
  const seen = new Set();
  return [...primary, ...secondary].filter((id) => {
    if (!id || seen.has(id)) return false;
    seen.add(id); return true;
  });
}

function playerBaseTeamColor(playerId, target) {
  if ((target.teamYellowPlayerIds || []).includes(playerId)) return 'yellow';
  if ((target.teamBluePlayerIds || []).includes(playerId)) return 'blue';
  return 'red';
}

function goalsCountFor(team, playerId) { return Number((team === 'yellow' ? state.scoreYellowGoals : state.scoreBlueGoals)?.[playerId] || 0); }
function assistsCountFor(team, playerId) { return Number((team === 'yellow' ? state.scoreYellowAssists : state.scoreBlueAssists)?.[playerId] || 0); }
function totalGoalsForTeam(team) { return scoreBlockPlayerIds(team).reduce((n,id)=>n+goalsCountFor(team,id),0); }

function scoreEditorColumn(team, target) {
  const ids = scoreBlockPlayerIds(team);
  const mainIds = team === 'yellow' ? (target.teamYellowPlayerIds || []) : (target.teamBluePlayerIds || []);
  const secondIds = ids.filter((id) => !mainIds.includes(id));
  const renderRow = (playerId) => {
    const player = playerById(playerId); if (!player) return '';
    const baseColor = playerBaseTeamColor(playerId, target);
    const goals = goalsCountFor(team, playerId);
    const assists = assistsCountFor(team, playerId);
    return `<div class="score-row-player" data-score-anchor="${team}:${playerId}"><img class="presence-avatar" src="${avatarFor(player, baseColor)}" alt="${escapeHtml(player.displayName)}" /><div class="score-player-main"><div class="presence-name">${escapeHtml(player.displayName)}</div><div class="score-actions-stack"><div class="score-adjust goals" data-label="Buts"><button class="mini-btn" data-score-op="minus-goal" data-score-team="${team}" data-player-id="${escapeHtml(playerId)}" type="button">−</button><span class="score-count">${goals}</span><button class="mini-btn" data-score-op="plus-goal" data-score-team="${team}" data-player-id="${escapeHtml(playerId)}" type="button">+</button></div><div class="score-adjust assists" data-label="Passes"><button class="mini-btn" data-score-op="minus-assist" data-score-team="${team}" data-player-id="${escapeHtml(playerId)}" type="button">−</button><span class="score-count">${assists}</span><button class="mini-btn" data-score-op="plus-assist" data-score-team="${team}" data-player-id="${escapeHtml(playerId)}" type="button">+</button></div></div></div></div>`;
  };
  const mvpId = team === 'yellow' ? state.scoreYellowMvpId : state.scoreBlueMvpId;
  return `
    <section class="card detail-team-card ${team === 'yellow' ? 'yellow-soft' : 'blue-soft'} score-team-card">
      <div class="card-head"><h3 class="${team === 'yellow' ? 'yellow' : 'blue'}">${team === 'yellow' ? 'Équipe jaune' : 'Équipe bleue'}</h3></div>
      <div class="card-body score-table-head score-table-head-new"><span>Joueurs</span><span class="score-head-stack score-head-stack-double"><span><strong>Buts</strong><small>− / +</small></span><span><strong>Passes</strong><small>− / +</small></span></span></div>
      <div class="card-body score-player-list" data-preserve-scroll-key="score-list-${team}">${mainIds.map(renderRow).join('')}${secondIds.length ? `<div class="score-subtitle">Joueurs adverses</div>${secondIds.map(renderRow).join('')}` : ''}</div>
      <div class="card-body score-mvp-box">
        <div class="score-mvp-title">MVP ${team === 'yellow' ? 'jaune' : 'bleu'}</div>
        <div class="score-mvp-chips">${mainIds.map((id) => `<button class="tab-btn ${mvpId === id ? 'active' : ''}" data-select-mvp="${team}:${id}" type="button">${escapeHtml(playerDisplayName(id))}</button>`).join('')}</div>
      </div>
    </section>
  `;
}

function buildGoalsArrayFromCounts(goalMap = {}, assistMap = {}) {
  const goals = [];
  const scorers = Object.entries(goalMap).flatMap(([playerId, count]) => Array.from({ length: Number(count || 0) }, () => ({ scorerPlayerId: playerId, assistPlayerId: '' })));
  const assists = Object.entries(assistMap).flatMap(([playerId, count]) => Array.from({ length: Number(count || 0) }, () => playerId));
  scorers.forEach((goal, index) => { goal.assistPlayerId = assists[index] || ''; goals.push(goal); });
  return goals;
}

function renderScoreEditor(target) {
  initializeScoreEditors(target);
  const yellowScore = totalGoalsForTeam('yellow');
  const blueScore = totalGoalsForTeam('blue');
  return `
    <section class="card hero-card score-top-card">
      <div class="hero-grid hero-center score-hero-grid">
        <button class="secondary-btn" data-petit-terrain="1" type="button">Petit terrain</button>
        <div class="score-big-board"><span class="yellow">${yellowScore}</span><span>—</span><span class="blue">${blueScore}</span></div>
        <div></div>
      </div>
    </section>
    <section class="detail-team-grid score-editor-grid">
      ${scoreEditorColumn('yellow', target)}
      ${scoreEditorColumn('blue', target)}
    </section>
    <section class="card coach-save-row score-bottom-actions">
      ${isPresident() && state.editingMatchId ? `<button class="danger-btn" data-delete-match="${state.editingMatchId}" type="button">Supprimer le match</button>` : ''}
      ${isPresident() && !state.editingMatchId ? `<button class="secondary-btn" data-skip-match="1" type="button">Pas de match</button>` : ''}
      <button class="primary-btn" data-save-score="1" type="button">Enregistrer score</button>
      ${isPresident() ? `<button class="primary-btn success" data-close-match="1" type="button">Clôturer match</button>` : ''}
    </section>
  `;
}
function rankingCards(list, metricLabel = 'pts') {
  return list.map((player, index) => `
    <button class="ranking-card player-trigger" data-player-id="${escapeHtml(player.playerId)}" type="button">
      <img class="avatar" src="${avatarFor(player)}" alt="${escapeHtml(player.displayName)}" loading="lazy" />
      <div>
        <div class="name-line"><span class="rank">#${index + 1}</span><span>${escapeHtml(player.displayName)}</span><span>${escapeHtml(metricLabel === 'pts' ? player.points + ' pts' : player[metricLabel])}</span></div>
        <div class="substats">
          <div>MJ: ${player.matchesPlayed} · V/N/D: ${player.wins}/${player.draws}/${player.losses}</div>
          <div>Buts: ${player.goals} · Passes: ${player.assists} · MVP: ${player.mvps}</div>
        </div>
      </div>
    </button>
  `).join('');
}

function rankingTable(list) {
  return `
    <table class="ranking-table">
      <thead>
        <tr>
          <th>#</th><th>Joueur</th><th>J</th><th>PTS</th><th>MJ</th><th>V</th><th>N</th><th>D</th><th>BP</th><th>BC</th><th>Diff</th><th>Buts</th><th>Pass.</th><th>MVP</th><th>Prés.</th><th>Abs.</th><th>%V</th>
        </tr>
      </thead>
      <tbody>
        ${list.map((player) => `
          <tr class="player-trigger" data-player-id="${escapeHtml(player.playerId)}">
            <td>${player.classement}</td>
            <td><div class="table-player-name">${escapeHtml(player.displayName)}</div></td>
            <td>${currentMatchdayNumber()}</td>
            <td>${player.points}</td>
            <td>${player.matchesPlayed}</td>
            <td>${player.wins}</td>
            <td>${player.draws}</td>
            <td>${player.losses}</td>
            <td>${player.goalsFor}</td>
            <td>${player.goalsAgainst}</td>
            <td>${signed(player.goalDifference)}</td>
            <td>${player.goals}</td>
            <td>${player.assists}</td>
            <td>${player.mvps}</td>
            <td>${player.presences}</td>
            <td>${player.absences}</td>
            <td>${fmtPct(player.victoryRate)}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function rankingModeConfig() {
  return {
    table: { label: 'Tableau' },
    cards: { label: 'Cartes' },
    goals: { label: 'Buteurs', metric: 'goals' },
    assists: { label: 'Passeurs', metric: 'assists' },
    mvps: { label: 'MVP', metric: 'mvps' },
    presences: { label: 'Prés.', metric: 'presences' },
    absences: { label: 'Abs.', metric: 'absences' },
    bettors: { label: 'Parieurs' }
  };
}

function renderRanking() {
  const config = rankingModeConfig();
  const mode = config[state.rankingMode] || config.table;
  if (state.rankingMode === 'bettors') {
    return `
    <section class="card">
      <div class="card-head"><h2>Classement</h2></div>
      <div class="card-body header-stack">
        <div class="tab-row compact-tabs ranking-tabs-row">
          ${Object.entries(config).map(([key, value]) => `<button class="tab-btn ${state.rankingMode === key ? 'active' : ''}" data-ranking-mode="${key}">${value.label}</button>`).join('')}
        </div>
      </div>
      <div class="card-body ranking-list betting-ranking-list">${renderBettorsRanking()}</div>
    </section>`;
  }
  let list = rankingPlayers();
  if (state.rankingMode === 'table') list.sort((a, b) => Number(a.classement || 999) - Number(b.classement || 999));
  else if (state.rankingMode === 'cards') list.sort((a, b) => Number(a.classement || 999) - Number(b.classement || 999));
  else list.sort((a, b) => Number(b[mode.metric] || 0) - Number(a[mode.metric] || 0) || Number(a.classement || 999) - Number(b.classement || 999));
  return `
    <section class="card">
      <div class="card-head">
        <h2>Classement</h2>
      </div>
      <div class="card-body header-stack">
        <div class="tab-row compact-tabs ranking-tabs-row">
          ${Object.entries(config).map(([key, value]) => `<button class="tab-btn ${state.rankingMode === key ? 'active' : ''}" data-ranking-mode="${key}">${value.label}</button>`).join('')}
        </div>
      </div>
      <div class="card-body ${state.rankingMode === 'table' ? 'table-wrap' : 'ranking-list'}">
        ${list.length ? (state.rankingMode === 'table' ? rankingTable(list) : rankingCards(list, mode.metric || 'pts')) : '<section class="card center-card"><p>Aucun joueur trouvé.</p></section>'}
      </div>
    </section>
  `;
}

function attachPlayerTriggers(root) {
  root.querySelectorAll('.player-trigger').forEach((el) => {
    el.addEventListener('click', () => openPlayer(el.dataset.playerId));
  });
}

function attachMatchTriggers(root) {
  root.querySelectorAll('.match-trigger').forEach((el) => {
    el.addEventListener('click', () => openMatch(el.dataset.matchId));
  });
}

async function loadImage(src) {
  return await new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function blobFromCanvas(canvas) {
  return await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
}


async function createMatchShareBlob(match) {
  const yellowScorers = summarizeRepeatedNames(scorersForGoals(match.yellowGoals || []));
  const blueScorers = summarizeRepeatedNames(scorersForGoals(match.blueGoals || []));
  const yellowAssists = summarizeRepeatedNames(assistsForGoals(match.yellowGoals || []));
  const blueAssists = summarizeRepeatedNames(assistsForGoals(match.blueGoals || []));
  const yellowBalance = teamBalanceSummary(sourceTeamSlots(match, 'yellow'));
  const blueBalance = teamBalanceSummary(sourceTeamSlots(match, 'blue'));
  const listMax = Math.max(yellowScorers.length + yellowAssists.length, blueScorers.length + blueAssists.length, 1);
  const canvas = document.createElement('canvas');
  canvas.width = 1300;
  canvas.height = Math.max(1280, 660 + listMax * 40 + 260);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas indisponible');
  const rounded = (x,y,w,h,r=28)=>{ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();};
  ctx.fillStyle = '#07142c';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, '#173c76');
  grad.addColorStop(1, '#030814');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  rounded(28, 28, canvas.width - 56, canvas.height - 56, 28);
  ctx.strokeStyle = 'rgba(255,213,92,.24)';
  ctx.lineWidth = 2;
  ctx.stroke();
  try { const logo = await loadImage(assetPath('logo', 'logo-cov.webp')); ctx.drawImage(logo, 556, 40, 188, 188); } catch {}
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 64px Inter, Arial';
  ctx.textAlign = 'center';
  ctx.fillText(`Match du ${match.dateLabel}`, 650, 270);
  ctx.font = '900 164px Inter, Arial';
  ctx.fillText(`${match.yellowScore}  -  ${match.blueScore}`, 650, 450);
  ctx.font = '800 34px Inter, Arial';
  ctx.fillStyle = '#ffd000';
  ctx.fillText(`MVP jaune : ${playerDisplayName(match.yellowMvpPlayerId)}`, 280, 520);
  ctx.fillStyle = '#55b8ff';
  ctx.fillText(`MVP bleu : ${playerDisplayName(match.blueMvpPlayerId)}`, 1020, 520);
  ctx.font = '800 30px Inter, Arial';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(`Écart : ${balanceDiffText(yellowBalance, blueBalance)}`, 650, 590);

  const drawListBlock = (title, color, items, x, y) => {
    ctx.fillStyle = color;
    ctx.font = '800 34px Inter, Arial';
    ctx.textAlign = 'left';
    ctx.fillText(title, x, y);
    ctx.fillStyle = '#ffffff';
    ctx.font = '600 28px Inter, Arial';
    if (!items.length) {
      ctx.fillText('• Aucun', x, y + 44);
      return y + 84;
    }
    items.forEach((item, index) => {
      ctx.fillText(`• ${item}`, x, y + 44 + index * 38);
    });
    return y + 44 + items.length * 38;
  };

  rounded(60, 680, 540, canvas.height - 740, 24);
  rounded(700, 680, 540, canvas.height - 740, 24);
  ctx.strokeStyle = 'rgba(255,255,255,.10)';
  ctx.stroke();
  ctx.beginPath();
  rounded(700, 680, 540, canvas.height - 740, 24);
  ctx.stroke();

  let yLeft = drawListBlock('Buteurs jaune', '#ffd000', yellowScorers, 92, 740);
  yLeft = drawListBlock('Passeurs jaune', '#ffb347', yellowAssists, 92, yLeft + 34);
  let yRight = drawListBlock('Buteurs bleu', '#55b8ff', blueScorers, 732, 740);
  yRight = drawListBlock('Passeurs bleu', '#88c8ff', blueAssists, 732, yRight + 34);
  return blobFromCanvas(canvas);
}

async function createRankingShareBlob() {
  const list = rankingPlayers().sort((a, b) => Number(a.classement || 999) - Number(b.classement || 999));
  const rowH = 42;
  const headerH = 180;
  const width = 1620;
  const height = headerH + rowH * (list.length + 2) + 40;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas indisponible');
  ctx.fillStyle = '#07142c';
  ctx.fillRect(0,0,width,height);
  const grad = ctx.createLinearGradient(0,0,width,height);
  grad.addColorStop(0,'#173c76');
  grad.addColorStop(1,'#030814');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,width,height);
  try { const logo = await loadImage(assetPath('logo', 'logo-cov.webp')); ctx.drawImage(logo, 60, 36, 110, 110); } catch {}
  ctx.fillStyle = '#ffd55c';
  ctx.font = '700 36px Inter, Arial';
  ctx.fillText(`Saison ${currentSeasonDisplay()}`, 200, 90);
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 62px Inter, Arial';
  ctx.fillText('C.O.V', 200, 145);
  const cols = [40, 110, 360, 485, 570, 640, 700, 760, 825, 895, 970, 1065, 1155, 1245, 1335, 1425];
  const headers = ['#','Joueur','J','PTS','MJ','V','N','D','BP','BC','Diff','Buts','Pass.','MVP','Prés.','Abs.'];
  ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(30, headerH-10, width-60, rowH);
  ctx.fillStyle = '#ffd55c'; ctx.font = '700 24px Inter, Arial';
  headers.forEach((h,i)=>ctx.fillText(h, cols[i], headerH+18));
  list.forEach((player, idx) => {
    const y = headerH + rowH * (idx + 1);
    if (idx % 2 === 0) { ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fillRect(30, y-20, width-60, rowH); }
    ctx.fillStyle = '#ffffff'; ctx.font = '600 22px Inter, Arial';
    const vals = [player.classement, player.displayName, currentMatchdayNumber(), player.points, player.matchesPlayed, player.wins, player.draws, player.losses, player.goalsFor, player.goalsAgainst, signed(player.goalDifference), player.goals, player.assists, player.mvps, player.presences, player.absences];
    vals.forEach((v,i)=>ctx.fillText(String(v), cols[i], y+8));
  });
  return blobFromCanvas(canvas);
}

async function createSeasonSummaryShareBlob() {
  const rows = seasonSummaryRows();
  const canvas = document.createElement('canvas');
  const width = 1400;
  const rowHeight = 92;
  const rowGap = 16;
  const topY = 390;
  const footerSpace = 70;
  const height = topY + rows.length * (rowHeight + rowGap) + footerSpace;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas indisponible');
  const roundedRect = (x, y, w, h, r = 26) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };
  const fillRounded = (x, y, w, h, r = 26, fill = '#ffffff') => {
    roundedRect(x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
  };
  const fitFont = (textValue, maxWidth, baseSize, minSize, weight = 800) => {
    let size = baseSize;
    while (size > minSize) {
      ctx.font = `${weight} ${size}px Inter, Arial, sans-serif`;
      if (ctx.measureText(textValue).width <= maxWidth) break;
      size -= 1;
    }
    return size;
  };

  ctx.fillStyle = '#081225';
  ctx.fillRect(0, 0, width, height);
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#123a72');
  bg.addColorStop(0.48, '#0b1d3a');
  bg.addColorStop(1, '#030814');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // ambient glow
  ctx.fillStyle = 'rgba(255,213,92,.10)';
  ctx.beginPath(); ctx.arc(180, 120, 180, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(width - 120, 180, 220, 0, Math.PI * 2); ctx.fill();

  try {
    const logo = await loadImage(assetPath('logo', 'logo-cov.webp'));
    ctx.drawImage(logo, width / 2 - 90, 34, 180, 180);
  } catch {}

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#ffffff';
  ctx.font = '950 70px Inter, Arial, sans-serif';
  ctx.fillText('C.O.V', width / 2, 250);
  ctx.fillStyle = '#ffd55c';
  ctx.font = '850 38px Inter, Arial, sans-serif';
  ctx.fillText(currentSeasonDisplay(), width / 2, 302);

  const leftX = 74;
  const cardW = width - leftX * 2;
  rows.forEach(([label, value], index) => {
    const y = topY + index * (rowHeight + rowGap);
    const bgFill = index % 2 === 0 ? 'rgba(255,255,255,.095)' : 'rgba(255,255,255,.06)';
    fillRounded(leftX, y, cardW, rowHeight, 24, bgFill);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(255,255,255,.06)';
    roundedRect(leftX, y, cardW, rowHeight, 24);
    ctx.stroke();

    const cleanLabel = String(label || '').trim();
    const cleanValue = String(value || '—').trim();
    if (!cleanLabel) {
      const size = fitFont(cleanValue, cardW - 80, 38, 24, 900);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffffff';
      ctx.font = `900 ${size}px Inter, Arial, sans-serif`;
      ctx.fillText(cleanValue, width / 2, y + 58);
      return;
    }

    const labelSize = fitFont(cleanLabel.toUpperCase(), 430, 30, 22, 800);
    const valueSize = fitFont(cleanValue, 700, 32, 22, 850);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffd55c';
    ctx.font = `800 ${labelSize}px Inter, Arial, sans-serif`;
    ctx.fillText(cleanLabel.toUpperCase(), leftX + 38, y + 56);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ffffff';
    ctx.font = `850 ${valueSize}px Inter, Arial, sans-serif`;
    ctx.fillText(cleanValue, leftX + cardW - 38, y + 57);
  });

  return blobFromCanvas(canvas);
}

async function shareSeasonSummary() {
  const blob = await createSeasonSummaryShareBlob();
  await shareBlob(blob, `cov-resume-saison-${currentSeasonDisplay().replace('/', '-')}.png`, 'C.O.V', currentSeasonDisplay());
}

function downloadNamedBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1200);
}

async function downloadShareItems(items = []) {
  for (const item of items) {
    downloadNamedBlob(item.blob, item.filename);
    await new Promise((resolve) => setTimeout(resolve, 260));
  }
}

async function nativeShareItems(items = [], title = 'C.O.V', text = '') {
  const files = items.map((item) => new File([item.blob], item.filename, { type: item.blob?.type || item.type || 'application/octet-stream' }));
  if (navigator.canShare && navigator.canShare({ files })) {
    await navigator.share({ files, title, text });
    return true;
  }
  return false;
}

function previewShareItems(items = [], title = 'C.O.V', text = '') {
  const safeItems = items.filter((item) => item?.blob && item?.filename);
  if (!safeItems.length) return Promise.resolve(false);
  return new Promise((resolve) => {
    const urls = safeItems.map((item) => URL.createObjectURL(item.blob));
    const overlay = document.createElement('div');
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(2,6,18,.88);display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box;';
    const card = document.createElement('div');
    card.style.cssText = 'width:min(980px,100%);max-height:92vh;background:#07142c;border:1px solid rgba(255,213,92,.28);border-radius:24px;box-shadow:0 24px 70px rgba(0,0,0,.55);display:flex;flex-direction:column;overflow:hidden;';
    const images = safeItems.map((item, index) => {
      const mime = item.blob?.type || '';
      const media = mime.startsWith('video/')
        ? `<video src="${urls[index]}" controls playsinline style="display:block;width:100%;max-height:66vh;object-fit:contain;border-radius:16px;background:#020716;"></video>`
        : mime.startsWith('image/')
          ? `<img src="${urls[index]}" alt="${escapeHtml(item.filename)}" style="display:block;width:100%;max-height:66vh;object-fit:contain;border-radius:16px;background:#020716;" />`
          : `<div style="display:grid;place-items:center;width:100%;height:260px;border-radius:16px;background:#020716;color:#ffd55c;font:900 18px Inter,Arial;">${escapeHtml(item.filename)}</div>`;
      return `
      <figure style="margin:0;min-width:min(360px,86vw);max-width:520px;">
        ${media}
        <figcaption style="padding:8px 4px 0;text-align:center;color:rgba(255,255,255,.72);font:700 12px Inter,Arial,sans-serif;word-break:break-word;">${escapeHtml(item.filename)}</figcaption>
      </figure>`;
    }).join('');
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;gap:12px;align-items:center;padding:16px 18px;border-bottom:1px solid rgba(255,255,255,.08);">
        <div><div style="color:#ffd55c;font:900 18px Inter,Arial,sans-serif;">Aperçu avant partage</div><div style="color:rgba(255,255,255,.64);font:700 12px Inter,Arial,sans-serif;">${safeItems.length} fichier${safeItems.length > 1 ? 's' : ''}</div></div>
        <button type="button" data-preview-close="1" style="border:0;background:rgba(255,255,255,.1);color:#fff;border-radius:999px;width:36px;height:36px;font:900 18px Inter,Arial;">×</button>
      </div>
      <div style="display:flex;gap:16px;overflow:auto;padding:18px;align-items:center;justify-content:${safeItems.length === 1 ? 'center' : 'flex-start'};">${images}</div>
      <div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;padding:14px 18px;border-top:1px solid rgba(255,255,255,.08);">
        <button type="button" data-preview-download="1" style="border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.08);color:#fff;border-radius:14px;padding:12px 16px;font:900 13px Inter,Arial;">Télécharger</button>
        <button type="button" data-preview-share="1" style="border:0;background:#ffd55c;color:#07142c;border-radius:14px;padding:12px 18px;font:950 13px Inter,Arial;">Partager</button>
      </div>
    `;
    overlay.appendChild(card);
    document.body.appendChild(overlay);
    const cleanup = (value) => {
      urls.forEach((url) => URL.revokeObjectURL(url));
      overlay.remove();
      resolve(value);
    };
    overlay.querySelector('[data-preview-close]').addEventListener('click', () => cleanup(false));
    overlay.addEventListener('click', (event) => { if (event.target === overlay) cleanup(false); });
    overlay.querySelector('[data-preview-download]').addEventListener('click', async () => {
      await downloadShareItems(safeItems);
      cleanup(true);
    });
    overlay.querySelector('[data-preview-share]').addEventListener('click', async () => {
      try {
        const shared = await nativeShareItems(safeItems, title, text);
        if (!shared) await downloadShareItems(safeItems);
        cleanup(true);
      } catch {
        cleanup(false);
      }
    });
  });
}

async function shareBlob(blob, filename, title, text) {
  if (!blob) return;
  await previewShareItems([{ blob, filename }], title, text);
}

async function shareMany(blobs, filenameBase, title, text) {
  const items = blobs.map((blob, index) => ({ blob, filename: `${filenameBase}-${index === 0 ? 'terrain' : 'sobre'}.png` }));
  await previewShareItems(items, title, text);
}

async function shareMatch(matchId) {
  const match = matches().find((item) => item.matchId === matchId);
  if (!match) return;
  const blob = await createMatchShareBlob(match);
  await shareBlob(blob, `cov-score-${match.dateLabel.replaceAll('/', '-')}.png`, 'C.O.V', `Match du ${match.dateLabel}`);
}

async function shareMatchBundle(matchId) {
  const match = matches().find((item) => item.matchId === matchId);
  if (!match) return;
  const datePart = (match.dateLabel || currentSeasonDisplay()).replaceAll('/', '-');
  const scoreBlob = await createMatchShareBlob(match);
  const yellowBlob = await createSingleTeamCompoShareBlob(match, 'yellow');
  const blueBlob = await createSingleTeamCompoShareBlob(match, 'blue');
  const bettingBlob = await createMatchBettingBalancesShareBlob(match);
  const items = [
    scoreBlob ? { blob: scoreBlob, filename: `cov-score-${datePart}.png` } : null,
    yellowBlob ? { blob: yellowBlob, filename: `cov-compo-jaune-${datePart}.png` } : null,
    blueBlob ? { blob: blueBlob, filename: `cov-compo-bleu-${datePart}.png` } : null,
    bettingBlob ? { blob: bettingBlob, filename: `cov-soldes-parieurs-${datePart}.png` } : null,
  ].filter(Boolean);
  if (items.length === 1) await shareBlob(items[0].blob, items[0].filename, 'C.O.V', `Match du ${match.dateLabel}`);
  else await shareNamedBlobs(items, 'C.O.V', `Match du ${match.dateLabel}`);
}

async function shareRanking() {
  const blob = await createRankingShareBlob();
  await shareBlob(blob, `cov-classement-${currentSeasonDisplay().replace('/', '-')}.png`, 'C.O.V', currentSeasonDisplay());
}

async function downloadRanking() {
  const blob = await createRankingShareBlob();
  await downloadNamedBlob(blob, `cov-classement-${currentSeasonDisplay().replace('/', '-')}.png`);
}


async function shareNamedBlobs(items, title, text) {
  await previewShareItems(items, title, text);
}

function sourceTeamSlots(source, teamKey = 'yellow') {
  if (teamKey === 'blue') return normalizeDetailedSlots(source.blueSlots, source.blueLines, source.teamBluePlayerIds || []);
  return normalizeDetailedSlots(source.yellowSlots, source.yellowLines, source.teamYellowPlayerIds || []);
}


function teamGoalAssistMarkers(source, teamKey = 'yellow') {
  const goals = teamKey === 'blue' ? (source.blueGoals || []) : (source.yellowGoals || []);
  const map = {};
  goals.forEach((goal) => {
    if (goal?.scorerPlayerId) {
      if (!map[goal.scorerPlayerId]) map[goal.scorerPlayerId] = { goals: 0, assists: 0 };
      map[goal.scorerPlayerId].goals += 1;
    }
    if (goal?.assistPlayerId) {
      if (!map[goal.assistPlayerId]) map[goal.assistPlayerId] = { goals: 0, assists: 0 };
      map[goal.assistPlayerId].assists += 1;
    }
  });
  return map;
}

function playerMatchEmojiLine(playerId, markers = {}) {
  const data = markers[playerId] || { goals: 0, assists: 0 };
  return `${'⚽'.repeat(Number(data.goals || 0))}${'👟'.repeat(Number(data.assists || 0))}`;
}

async function createSingleTeamCompoShareBlob(source, teamKey = 'yellow') {
  const teamColor = teamKey === 'blue' ? 'blue' : 'yellow';
  const label = teamColor === 'blue' ? 'BLEU' : 'JAUNE';
  const slots = sourceTeamSlots(source, teamColor);
  const statMarkers = teamGoalAssistMarkers(source, teamColor);
  const lineNotes = teamLineNotesText(teamBalanceSummary(slots));
  if (!flattenDetailedSlots(slots).length) return null;

  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 1800;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const rounded = (x, y, w, h, r = 28) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };

  ctx.fillStyle = teamColor === 'yellow' ? '#171101' : '#07142c';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  if (teamColor === 'yellow') {
    grad.addColorStop(0, '#171101');
    grad.addColorStop(0.42, '#3d3000');
    grad.addColorStop(1, '#d79d00');
  } else {
    grad.addColorStop(0, '#173c76');
    grad.addColorStop(1, '#030814');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = teamColor === 'yellow' ? 'rgba(255,213,92,.24)' : 'rgba(85,184,255,.24)';
  ctx.lineWidth = 3;
  rounded(24, 24, canvas.width - 48, canvas.height - 48, 32);
  ctx.stroke();

  try { const logo = await loadImage(assetPath('logo', 'logo-cov.webp')); ctx.drawImage(logo, 500, 38, 200, 200); } catch {}
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 58px Inter, Arial';
  ctx.fillText('C.O.V', 600, 292);
  ctx.fillStyle = teamColor === 'yellow' ? '#ffffff' : '#55b8ff';
  ctx.font = '800 34px Inter, Arial';
  ctx.fillText(source.dateLabel || currentSeasonDisplay(), 600, 340);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 27px Inter, Arial';
  ctx.fillText(lineNotes, 600, 382);

  const field = { x: 80, y: 430, width: 1040, height: 1220 };
  try {
    const terrain = await loadImage(assetPath('Terrain', 'Terrain.webp'));
    rounded(field.x, field.y, field.width, field.height, 34);
    ctx.save();
    ctx.clip();
    ctx.drawImage(terrain, field.x, field.y, field.width, field.height);
    ctx.restore();
  } catch {
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    ctx.fillRect(field.x, field.y, field.width, field.height);
  }
  ctx.strokeStyle = teamColor === 'yellow' ? 'rgba(255,213,92,.86)' : 'rgba(85,184,255,.86)';
  ctx.lineWidth = 5;
  ctx.strokeRect(field.x, field.y, field.width, field.height);

  const drawPlayerCard = async (playerId, slotPosition, x, y, w, h) => {
    const player = playerById(playerId);
    if (!player) return;
    const r = Math.max(12, Math.round(w * 0.12));
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,.26)';
    ctx.shadowBlur = 10;
    rounded(x, y, w, h, r);
    ctx.fillStyle = 'rgba(7,18,40,.93)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,213,92,.74)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    ctx.save();
    rounded(x, y, w, h, r);
    ctx.clip();
    const nameBarHeight = Math.round(h * 0.24);
    try {
      const avatar = await loadImage(avatarForSlot(player, teamColor, slotPosition));
      const isGk = slotPosition === 'GB';
      const avatarX = x - w * (isGk ? 0.07 : 0.06);
      const avatarY = y - h * (isGk ? 0.02 : 0.03);
      const avatarW = w * (isGk ? 1.14 : 1.12);
      const avatarH = h * (isGk ? 0.90 : 0.92);
      drawImageContain(ctx, avatar, avatarX, avatarY, avatarW, avatarH);
    } catch {}
    ctx.fillStyle = 'rgba(255,255,255,.055)';
    ctx.fillRect(x, y + h - nameBarHeight, w, nameBarHeight);
    ctx.strokeStyle = 'rgba(255,213,92,.30)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y + h - nameBarHeight);
    ctx.lineTo(x + w, y + h - nameBarHeight);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    let fontSize = Math.max(12, Math.round(h * 0.105));
    const label = String(player.displayName || '').slice(0, 13);
    do {
      ctx.font = `900 ${fontSize}px Inter, Arial, sans-serif`;
      if (ctx.measureText(label).width <= w - 8 || fontSize <= 10) break;
      fontSize -= 1;
    } while (fontSize > 10);
    ctx.fillText(label, x + w / 2, y + h - nameBarHeight / 2 + 1);
    const emojiLine = playerMatchEmojiLine(player.playerId, statMarkers);
    if (emojiLine) {
      let emojiSize = Math.max(14, Math.round(h * 0.15));
      ctx.font = `900 ${emojiSize}px Arial, sans-serif`;
      while (emojiSize > 10 && ctx.measureText(emojiLine).width > w - 8) {
        emojiSize -= 1;
        ctx.font = `900 ${emojiSize}px Arial, sans-serif`;
      }
      ctx.fillText(emojiLine, x + w / 2, y + h - nameBarHeight - Math.max(8, emojiSize * 0.22));
    }
    ctx.restore();
  };

  for (const position of COMPO_POSITION_OPTIONS) {
    const playerId = slots[position];
    if (!playerId) continue;
    const coords = getAdjustedFieldCoords(position);
    const x = field.x + (coords.x / MODEL_FIELD_SIZE.width) * field.width;
    const y = field.y + (coords.y / MODEL_FIELD_SIZE.height) * field.height;
    const w = (coords.w / MODEL_FIELD_SIZE.width) * field.width;
    const h = (coords.h / MODEL_FIELD_SIZE.height) * field.height;
    await drawPlayerCard(playerId, position, x, y, w, h);
  }
  return blobFromCanvas(canvas);
}

async function createCompoShareItems(source) {
  const datePart = (source.dateLabel || currentSeasonDisplay()).replaceAll('/', '-');
  const yellowBlob = await createSingleTeamCompoShareBlob(source, 'yellow');
  const blueBlob = await createSingleTeamCompoShareBlob(source, 'blue');
  return [
    yellowBlob ? { blob: yellowBlob, filename: `cov-compo-jaune-${datePart}.png` } : null,
    blueBlob ? { blob: blueBlob, filename: `cov-compo-bleu-${datePart}.png` } : null,
  ].filter(Boolean);
}

async function createCompoShareBlob(source) {
  const yellowSlots = sourceTeamSlots(source, 'yellow');
  const blueSlots = sourceTeamSlots(source, 'blue');
  const boards = [
    flattenDetailedSlots(yellowSlots).length ? { key: 'yellow', slots: yellowSlots, notes: teamLineNotesText(teamBalanceSummary(yellowSlots)) } : null,
    flattenDetailedSlots(blueSlots).length ? { key: 'blue', slots: blueSlots, notes: teamLineNotesText(teamBalanceSummary(blueSlots)) } : null,
  ].filter(Boolean);
  if (!boards.length) return null;

  const canvas = document.createElement('canvas');
  const fieldW = 1040;
  const fieldH = Math.round(fieldW * MODEL_FIELD_SIZE.height / MODEL_FIELD_SIZE.width);
  const panelPad = 36;
  const panelW = fieldW + panelPad * 2;
  const panelH = fieldH + panelPad * 2;
  const marginX = 44;
  const headerH = 246;
  const gap = 44;
  canvas.width = 1200;
  canvas.height = headerH + boards.length * panelH + Math.max(0, boards.length - 1) * gap + 72;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const rounded = (x, y, w, h, r = 22) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };

  const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bg.addColorStop(0, '#173c76');
  bg.addColorStop(.36, '#07142c');
  bg.addColorStop(1, '#030814');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(255,213,92,.08)';
  ctx.beginPath();
  ctx.arc(92, 92, 210, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(58,140,255,.08)';
  ctx.beginPath();
  ctx.arc(canvas.width - 80, 120, 230, 0, Math.PI * 2);
  ctx.fill();

  try {
    const logo = await loadImage(assetPath('logo', 'logo-cov.webp'));
    ctx.drawImage(logo, 506, 24, 188, 188);
  } catch {}
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '950 54px Inter, Arial, sans-serif';
  ctx.fillText('C.O.V', 600, 178);
  ctx.fillStyle = '#ffffff';
  ctx.font = '850 30px Inter, Arial, sans-serif';
  ctx.fillText(source.dateLabel || currentSeasonDisplay(), 600, 219);

  const terrain = await loadImage(assetPath('Terrain', 'Terrain.webp'));

  const drawPlayerCard = async (playerId, teamColor, slotPosition, x, y, w, h) => {
    const player = playerById(playerId);
    if (!player) return;
    const r = Math.max(12, Math.round(w * 0.12));
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,.26)';
    ctx.shadowBlur = 10;
    rounded(x, y, w, h, r);
    ctx.fillStyle = 'rgba(7,18,40,.93)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,213,92,.74)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    ctx.save();
    rounded(x, y, w, h, r);
    ctx.clip();
    const nameBarHeight = Math.round(h * 0.24);
    try {
      const avatar = await loadImage(avatarForSlot(player, teamColor, slotPosition));
      const isGk = slotPosition === 'GB';
      const avatarX = x - w * (isGk ? 0.07 : 0.06);
      const avatarY = y - h * (isGk ? 0.02 : 0.03);
      const avatarW = w * (isGk ? 1.14 : 1.12);
      const avatarH = h * (isGk ? 0.90 : 0.92);
      drawImageContain(ctx, avatar, avatarX, avatarY, avatarW, avatarH);
    } catch {}
    ctx.fillStyle = 'rgba(255,255,255,.055)';
    ctx.fillRect(x, y + h - nameBarHeight, w, nameBarHeight);
    ctx.strokeStyle = 'rgba(255,213,92,.30)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y + h - nameBarHeight);
    ctx.lineTo(x + w, y + h - nameBarHeight);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    let fontSize = Math.max(12, Math.round(h * 0.105));
    const label = String(player.displayName || '').slice(0, 13);
    do {
      ctx.font = `900 ${fontSize}px Inter, Arial, sans-serif`;
      if (ctx.measureText(label).width <= w - 8 || fontSize <= 10) break;
      fontSize -= 1;
    } while (fontSize > 10);
    ctx.fillText(label, x + w / 2, y + h - nameBarHeight / 2 + 1);
    ctx.restore();
  };

  for (let boardIndex = 0; boardIndex < boards.length; boardIndex += 1) {
    const board = boards[boardIndex];
    const panelX = marginX;
    const panelY = headerH + boardIndex * (panelH + gap);
    rounded(panelX, panelY, panelW, panelH, 18);
    ctx.fillStyle = 'rgba(9,26,56,.82)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.06)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = board.key === 'yellow' ? '#ffd55c' : '#55b8ff';
    ctx.font = '900 28px Inter, Arial, sans-serif';
    ctx.fillText(board.key === 'yellow' ? 'JAUNE' : 'BLEU', canvas.width / 2, panelY + 34);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 24px Inter, Arial, sans-serif';
    ctx.fillText(board.notes || '', canvas.width / 2, panelY + 66);
    const field = { x: panelX + panelPad, y: panelY + panelPad + 54, width: fieldW, height: fieldH - 54 };
    ctx.save();
    rounded(field.x, field.y, field.width, field.height, 22);
    ctx.clip();
    ctx.drawImage(terrain, field.x, field.y, field.width, field.height);
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,.10)';
    ctx.lineWidth = 1;
    rounded(field.x, field.y, field.width, field.height, 22);
    ctx.stroke();

    const slots = normalizeDetailedSlots(board.slots);
    for (const position of COMPO_POSITION_OPTIONS) {
      const playerId = slots[position];
      if (!playerId) continue;
      const coords = getAdjustedFieldCoords(position);
      if (!coords) continue;
      const x = field.x + (coords.x / MODEL_FIELD_SIZE.width) * field.width;
      const y = field.y + (coords.y / MODEL_FIELD_SIZE.height) * field.height;
      const w = (coords.w / MODEL_FIELD_SIZE.width) * field.width;
      const h = (coords.h / MODEL_FIELD_SIZE.height) * field.height;
      await drawPlayerCard(playerId, board.key, position, x, y, w, h);
    }
  }

  return blobFromCanvas(canvas);
}

async function shareCurrentCompo() {
  const source = currentCompoSource();
  if (!source) return;
  const items = await createCompoShareItems(source);
  if (!items.length) return;
  if (items.length === 1) await shareBlob(items[0].blob, items[0].filename, 'C.O.V', 'Compo du match');
  else await shareNamedBlobs(items, 'C.O.V', 'Compo du match');
}

function elevenCompoShareSource() {
  const published = publishedElevenSource();
  if (!published) return null;
  return published;
}

function resolveCompoShareSource(value = '') {
  if (!value || value === 'current') {
    return currentCompoSource();
  }
  if (value === 'draft') return currentDraft();
  if (value === 'eleven') return elevenCompoShareSource();
  if (value === 'eleven_editor') return currentElevenEditorSource();
  if (value.startsWith('match:')) {
    const matchId = value.slice(6);
    const match = matches().find((item) => item.matchId === matchId) || null;
    if (!match) return null;
    return {
      matchId: match.matchId,
      dateLabel: match.dateLabel,
      yellowSlots: normalizeDetailedSlots(match.yellowSlots || match.yellowLines || match.teamYellowPlayerIds || []),
      blueSlots: normalizeDetailedSlots(match.blueSlots || match.blueLines || match.teamBluePlayerIds || []),
      benchPlayerIds: [],
    };
  }
  return null;
}

async function shareCompoFromSource(sourceKey = 'current') {
  const source = resolveCompoShareSource(sourceKey);
  if (!source) return;
  const items = await createCompoShareItems(source);
  if (!items.length) return;
  if (items.length === 1) await shareBlob(items[0].blob, items[0].filename, 'C.O.V', sourceKey === 'eleven' || sourceKey === 'eleven_editor' ? 'Onze type' : 'Compo du match');
  else await shareNamedBlobs(items, 'C.O.V', 'Compo du match');
}

async function createPlayerShareBlob(player) {
  const impact = playerTeamImpact(player.playerId);
  const positions = getPlayerPositions(player);
  const mainPos = positions[0] || '—';
  const secondary = positions.slice(1);
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 2050;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas indisponible');
  const rounded = (x,y,w,h,r=24)=>{ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();};
  ctx.fillStyle = '#07142c';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  const grad = ctx.createLinearGradient(0,0,0,canvas.height); grad.addColorStop(0,'#173c76'); grad.addColorStop(1,'#030814'); ctx.fillStyle = grad; ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle = 'rgba(255,213,92,.22)'; ctx.lineWidth = 2; rounded(22,22,1156,2006,28); ctx.stroke();

  try { const avatar = await loadImage(avatarFor(player)); drawImageContain(ctx, avatar, 44, 92, 320, 392); } catch {}
  try { const logo = await loadImage(assetPath('logo', 'logo-cov.webp')); ctx.drawImage(logo, 968, 72, 156, 156); } catch {}
  const overall = playerOverallRating(player.playerId);
  rounded(286, 92, 96, 96, 20); ctx.fillStyle='rgba(7,18,40,.94)'; ctx.fill(); ctx.strokeStyle='rgba(255,213,92,.55)'; ctx.stroke();
  ctx.fillStyle='#ffd55c'; ctx.font='950 48px Inter, Arial'; ctx.textAlign='center'; ctx.fillText(String(overall.rating), 334, 154);
  ctx.fillStyle=overall.delta >= 0 ? '#49d28c' : '#ff6b6b'; ctx.font='900 22px Inter, Arial'; ctx.fillText(`${overall.delta >= 0 ? '+' : ''}${overall.delta}`, 374, 92);

  ctx.fillStyle='#fff'; ctx.font='900 72px Inter, Arial'; ctx.textAlign='left'; ctx.fillText(player.displayName.toUpperCase(), 400, 142);
  ctx.fillStyle='#ffd55c'; ctx.font='700 42px Inter, Arial'; ctx.fillText(`SAISON ${currentSeasonDisplay()}`, 400, 198);

  const badges = badgeChipsForPlayer(player).slice(0,3);
  let bx = 400;
  badges.forEach((badge, i) => {
    const x = bx + i * 185;
    rounded(x, 238, 170, 52, 24);
    ctx.strokeStyle='rgba(255,213,92,.18)'; ctx.stroke();
    ctx.fillStyle='#ffd55c'; ctx.font='800 22px Inter, Arial'; ctx.textAlign='center';
    ctx.fillText(badge, x + 85, 271);
  });

  const statCard = (label, val, x, y) => {
    rounded(x, y, 170, 128, 20); ctx.strokeStyle='rgba(255,213,92,.16)'; ctx.stroke();
    ctx.fillStyle='#ffffff'; ctx.font='700 28px Inter, Arial'; ctx.textAlign='center'; ctx.fillText(label, x + 85, y + 40);
    ctx.fillStyle='#ffd55c'; ctx.font='900 58px Inter, Arial'; ctx.fillText(String(val), x + 85, y + 100);
  };
  [ ['MJ', player.matchesPlayed], ['BUTS', player.goals], ['PASSES', player.assists], ['MVP', player.mvps] ].forEach(([label, value], i) => statCard(label, value, 400 + i * 182, 326));

  rounded(40, 540, 520, 400, 22); ctx.strokeStyle='rgba(255,213,92,.16)'; ctx.stroke();
  ctx.fillStyle='#fff'; ctx.font='800 34px Inter, Arial'; ctx.textAlign='center'; ctx.fillText('SAISON', 300, 590);
  const seasonRows=[['Classement', ordinal(player.classement)],['Points',player.points],['V / N / D', `${player.wins} / ${player.draws} / ${player.losses}`],['BP / BC', `${player.goalsFor} / ${player.goalsAgainst}`],['Différence', signed(player.goalDifference)],['% victoire', `${fmtPct(player.victoryRate)}`],['Présences', player.presences],['Absences', player.absences]];
  let sy=648; seasonRows.forEach(([l,v])=>{ctx.fillStyle='#fff'; ctx.font='600 28px Inter, Arial'; ctx.textAlign='left'; ctx.fillText(l, 82, sy); ctx.font='800 30px Inter, Arial'; ctx.textAlign='right'; ctx.fillStyle=l==='Différence' && String(v).startsWith('+') ? '#7bf07b' : '#fff'; ctx.fillText(String(v), 510, sy); sy += 42;});

  rounded(590, 540, 570, 400, 22); ctx.strokeStyle='rgba(255,213,92,.16)'; ctx.stroke();
  ctx.fillStyle='#fff'; ctx.font='800 34px Inter, Arial'; ctx.textAlign='center'; ctx.fillText('POSTES', 875, 590);
  rounded(640, 654, 160, 160, 80); ctx.strokeStyle='#ffd55c'; ctx.stroke();
  ctx.fillStyle='#ffd55c'; ctx.font='900 56px Inter, Arial'; ctx.fillText(mainPos, 720, 748);
  const chipW = 108, chipH = 56, startX = 830, startY = 646, gap = 12, maxPerRow = 3;
  secondary.forEach((pos, i) => {
    const row = Math.floor(i / maxPerRow);
    const col = i % maxPerRow;
    const x = startX + col * (chipW + gap);
    const y = startY + row * (chipH + gap);
    rounded(x, y, chipW, chipH, 28); ctx.strokeStyle='rgba(255,255,255,.18)'; ctx.stroke();
    ctx.fillStyle='#fff'; ctx.font='800 28px Inter, Arial'; ctx.fillText(pos, x + chipW / 2, y + 37);
  });

  rounded(40, 980, 1120, 430, 22); ctx.strokeStyle='rgba(255,213,92,.16)'; ctx.stroke();
  ctx.fillStyle='#ffd55c'; ctx.font='800 34px Inter, Arial'; ctx.textAlign='center'; ctx.fillText('IMPACT ÉQUIPE', 600, 1032);
  const impactBox=(title,color,x,data)=>{
    rounded(x,1064,500,292,22); ctx.strokeStyle='rgba(255,213,92,.12)'; ctx.stroke(); ctx.fillStyle=color; ctx.font='800 32px Inter, Arial'; ctx.fillText(title, x+250, 1108);
    const rows=[['Matchs joués',data[0]],['Victoires',data[1]],['Nuls',data[2]],['Défaites',data[3]],['Marqués',data[4]],['Encaissés',data[5]]];
    let ry=1168; rows.forEach(([label,val])=>{ctx.fillStyle='#ffffff'; ctx.font='600 27px Inter, Arial'; ctx.textAlign='left'; ctx.fillText(label, x+28, ry); ctx.font='800 31px Inter, Arial'; ctx.textAlign='right'; ctx.fillText(String(val), x+460, ry); ry += 42;});
  };
  impactBox('EN JAUNE', '#ffd000', 60, [impact.yellowMatches, impact.yellowWins, impact.yellowDraws, impact.yellowLosses, impact.yellowGoalsFor, impact.yellowGoalsAgainst]);
  impactBox('EN BLEU', '#55b8ff', 640, [impact.blueMatches, impact.blueWins, impact.blueDraws, impact.blueLosses, impact.blueGoalsFor, impact.blueGoalsAgainst]);

  rounded(40, 1448, 1120, 96, 22); ctx.strokeStyle='rgba(255,213,92,.16)'; ctx.stroke();
  const totals=[['VICTOIRES', impact.yellowWins + impact.blueWins], ['NULS', impact.yellowDraws + impact.blueDraws], ['DÉFAITES', impact.yellowLosses + impact.blueLosses], ['MARQUÉS', impact.yellowGoalsFor + impact.blueGoalsFor], ['ENCAISSÉS', impact.yellowGoalsAgainst + impact.blueGoalsAgainst]];
  const tx=[150,370,590,810,1030]; totals.forEach(([label,val],i)=>{ctx.fillStyle='#fff'; ctx.font='700 22px Inter, Arial'; ctx.textAlign='center'; ctx.fillText(label, tx[i], 1488); ctx.fillStyle='#ffd55c'; ctx.font='900 50px Inter, Arial'; ctx.fillText(String(val), tx[i], 1536);});

  const isAtt = ['BU','AC','AG','AD'].includes(mainPos);
  const effTitle = isAtt ? 'EFFICIENCE OFFENSIVE' : 'EFFICIENCE';
  rounded(40, 1578, 1120, 300, 22); ctx.strokeStyle='rgba(255,213,92,.16)'; ctx.stroke();
  ctx.fillStyle='#fff'; ctx.font='800 34px Inter, Arial'; ctx.textAlign='center'; ctx.fillText(effTitle, 600, 1630);
  const eff=[['Buts / match', (Number(player.goals||0)/Math.max(1,Number(player.matchesPlayed||1))).toFixed(2)], ['Passes / match', (Number(player.assists||0)/Math.max(1,Number(player.matchesPlayed||1))).toFixed(2)], ['MVP / match', (Number(player.mvps||0)/Math.max(1,Number(player.matchesPlayed||1))).toFixed(2)], ['% victoire', fmtPct(player.victoryRate)], ['Implication / match', ((Number(player.goals||0)+Number(player.assists||0))/Math.max(1,Number(player.matchesPlayed||1))).toFixed(2)]];
  eff.forEach(([label,val],i)=>{
    const x = 58 + i * 222;
    rounded(x, 1670, 196, 140, 18); ctx.strokeStyle='rgba(255,213,92,.12)'; ctx.stroke();
    ctx.fillStyle='#fff'; ctx.font='600 20px Inter, Arial'; ctx.textAlign='center'; ctx.fillText(label, x + 98, 1716);
    ctx.fillStyle='#ffd55c'; ctx.font='900 44px Inter, Arial'; ctx.fillText(String(val), x + 98, 1785);
  });
  return blobFromCanvas(canvas);
}


function playerBallonOrRank(playerId) {
  const found = ballonOrPlayers().find((item) => item.playerId === playerId);
  return found ? { rank: found.ballonOrRank, score: found.ballonOrScore } : { rank: null, score: null };
}

function drawPremiumCardHelpers(ctx) {
  const rounded = (x, y, w, h, r = 24) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };
  const textFit = (text, x, y, maxWidth, size, weight = 900, color = '#fff', align = 'center') => {
    let fontSize = size;
    ctx.textAlign = align;
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = color;
    do {
      ctx.font = `${weight} ${fontSize}px Inter, Arial, sans-serif`;
      if (ctx.measureText(String(text)).width <= maxWidth || fontSize <= 18) break;
      fontSize -= 2;
    } while (fontSize > 18);
    ctx.fillText(String(text), x, y);
  };
  const panel = (x, y, w, h, alpha = 0.74) => {
    rounded(x, y, w, h, 26);
    ctx.fillStyle = `rgba(3, 10, 27, ${alpha})`;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 216, 112, .48)';
    ctx.lineWidth = 2;
    ctx.stroke();
  };
  return { rounded, textFit, panel };
}

function playerSeasonShareStats(player) {
  const overall = playerOverallRating(player.playerId);
  const ballon = playerBallonOrRank(player.playerId);
  const played = Math.max(1, Number(player.matchesPlayed || 0));
  const leaders = topCategoryLeaders();
  const badges = [];
  if (leaders.buteur === player.playerId) badges.push('⚽');
  if (leaders.passeur === player.playerId) badges.push('👟');
  if (leaders.classement === player.playerId) badges.push('👑');
  if (leaders.mvp === player.playerId) badges.push('⭐');
  if (ballon.rank === 1) badges.push('🏆');
  return {
    overall,
    ballon,
    badges,
    trophies: playerTrophyCountAcrossSeasons(player.playerId),
    positions: getPlayerPositions(player),
    involvement: Number(player.goals || 0) + Number(player.assists || 0),
    goalsPerMatch: (Number(player.goals || 0) / played).toFixed(2),
    assistsPerMatch: (Number(player.assists || 0) / played).toFixed(2),
    pointsPerMatch: (Number(player.points || 0) / played).toFixed(2),
    mvpPerMatch: (Number(player.mvps || 0) / played).toFixed(2),
    winRate: fmtPct(player.victoryRate),
  };
}

async function paintPlayerPremiumBackground(ctx, canvas) {
  try {
    const bg = await loadImage(assetPath('PlayerCardTemplate', 'PlayerCardTemplate.webp'));
    ctx.drawImage(bg, 0, 0, canvas.width, canvas.height);
  } catch {
    ctx.fillStyle = '#07142c';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, '#0b2d70');
    grad.addColorStop(1, '#020716');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  const bottom = ctx.createLinearGradient(0, 560, 0, canvas.height);
  bottom.addColorStop(0, 'rgba(2, 8, 24, 0)');
  bottom.addColorStop(0.42, 'rgba(2, 8, 24, .72)');
  bottom.addColorStop(1, 'rgba(2, 8, 24, .94)');
  ctx.fillStyle = bottom;
  ctx.fillRect(0, 560, canvas.width, canvas.height - 560);
}

async function createPlayerPremiumFullShareBlob(player) {
  const stats = playerSeasonShareStats(player);
  const canvas = document.createElement('canvas');
  canvas.width = 1056;
  canvas.height = 1536;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas indisponible');
  const { textFit, panel } = drawPremiumCardHelpers(ctx);
  await paintPlayerPremiumBackground(ctx, canvas);

  try {
    const avatar = await loadImage(avatarFor(player));
    drawImageContain(ctx, avatar, 150, 130, 756, 800);
  } catch {}

  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffd55c';
  ctx.font = '950 94px Inter, Arial, sans-serif';
  ctx.fillText(String(stats.overall.base), 72, 270);
  ctx.fillStyle = Number(stats.overall.delta || 0) >= 0 ? '#52e58e' : '#ff6969';
  ctx.font = '900 34px Inter, Arial, sans-serif';
  ctx.fillText(`${Number(stats.overall.delta || 0) >= 0 ? '+' : ''}${stats.overall.delta}`, 190, 268);
  ctx.fillStyle = '#ffffff';
  ctx.font = '850 34px Inter, Arial, sans-serif';
  ctx.fillText(stats.positions[0] || '—', 74, 330);


  const firstName = String(player.displayName || '').trim().split(/\s+/)[0] || player.displayName;
  textFit(firstName.toUpperCase(), 528, 940, 820, 78, 950, '#ffffff');
  textFit(currentSeasonDisplay(), 528, 992, 220, 34, 850, '#ffd55c');

  panel(98, 1036, 860, 126, .62);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd55c';
  ctx.font = '900 26px Inter, Arial, sans-serif';
  ctx.fillText('CLASSEMENT', 528, 1078);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 28px Inter, Arial, sans-serif';
  ctx.fillText(`Général : ${ordinal(player.classement)}`, 300, 1130);
  ctx.fillText(`Ballon d'or : ${stats.ballon.rank ? ordinal(stats.ballon.rank) : '—'}`, 760, 1130);

  const statGrid = [
    ['TROPHÉES', stats.trophies], ['PTS', player.points], ['BUTS', player.goals], ['PASSES', player.assists],
    ['%V', stats.winRate], ['MVP', player.mvps], ['V/N/D', `${player.wins}/${player.draws}/${player.losses}`], ['DIFF', signed(player.goalDifference)],
  ];
  statGrid.forEach(([label, value], index) => {
    const col = index % 4;
    const row = Math.floor(index / 4);
    const x = 98 + col * 215;
    const y = 1190 + row * 132;
    panel(x, y, 184, 104, .58);
    ctx.fillStyle = '#ffffff';
    ctx.font = '750 22px Inter, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, x + 92, y + 34);
    ctx.fillStyle = '#ffd55c';
    ctx.font = '950 40px Inter, Arial, sans-serif';
    ctx.fillText(String(value ?? 0), x + 92, y + 82);
  });
  return blobFromCanvas(canvas);
}

async function createPlayerPremiumCompactShareBlob(player) {
  const stats = playerSeasonShareStats(player);
  const canvas = document.createElement('canvas');
  canvas.width = 1056;
  canvas.height = 1536;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas indisponible');
  const { textFit, panel } = drawPremiumCardHelpers(ctx);
  await paintPlayerPremiumBackground(ctx, canvas);

  try {
    const avatar = await loadImage(avatarFor(player));
    drawImageContain(ctx, avatar, 250, 360, 560, 620);
  } catch {}

  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffd55c';
  ctx.font = '950 98px Inter, Arial, sans-serif';
  ctx.fillText(String(stats.overall.rating), 82, 284);
  ctx.fillStyle = Number(stats.overall.delta || 0) >= 0 ? '#52e58e' : '#ff6969';
  ctx.font = '900 32px Inter, Arial, sans-serif';
  ctx.fillText(`${Number(stats.overall.delta || 0) >= 0 ? '+' : ''}${stats.overall.delta}`, 202, 282);
  ctx.fillStyle = '#ffffff';
  ctx.font = '850 34px Inter, Arial, sans-serif';
  ctx.fillText(stats.positions[0] || '—', 84, 332);

  const firstName = String(player.displayName || '').trim().split(/\s+/)[0] || player.displayName;
  textFit(firstName.toUpperCase(), 528, 1022, 850, 80, 950, '#ffffff');
  textFit(currentSeasonDisplay(), 528, 1078, 260, 34, 850, '#ffd55c');

  const topStats = [
    ['J', player.matchesPlayed], ['PTS', player.points], ['B+A', stats.involvement],
    ['MVP', player.mvps], ['BO', stats.ballon.rank ? `#${stats.ballon.rank}` : '—'], ['GÉN', ordinal(player.classement)],
  ];
  topStats.forEach(([label, value], index) => {
    const col = index % 3;
    const row = Math.floor(index / 3);
    const x = 116 + col * 285;
    const y = 1166 + row * 132;
    panel(x, y, 240, 104, .60);
    ctx.fillStyle = '#ffffff';
    ctx.font = '750 23px Inter, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, x + 120, y + 34);
    ctx.fillStyle = '#ffd55c';
    ctx.font = '950 44px Inter, Arial, sans-serif';
    ctx.fillText(String(value ?? 0), x + 120, y + 82);
  });

  return blobFromCanvas(canvas);
}

async function createPlayerShareItems(player) {
  const safeName = normalizeString(player.displayName);
  const season = currentSeasonDisplay().replace('/', '-');
  const full = await createPlayerPremiumFullShareBlob(player);
  return [
    { blob: full, filename: `cov-fiche-joueur-${safeName}-${season}.png` },
  ];
}

async function sharePlayer(playerId) {
  const player = playerById(playerId);
  if (!player) return;
  const items = await createPlayerShareItems(player);
  await shareNamedBlobs(items, 'C.O.V', `Fiche joueur ${player.displayName}`);
}

async function downloadPlayer(playerId) {
  const player = playerById(playerId);
  if (!player) return;
  const items = await createPlayerShareItems(player);
  await downloadShareItems(items);
}


function attachMatchDialogInteractions() {
  els.matchDialogBody.querySelectorAll('[data-match-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.matchDetailMode = btn.dataset.matchView;
      const match = matches().find((item) => item.matchId === state.activeMatchId);
      if (!match) return;
      els.matchDialogBody.innerHTML = matchDetailMarkup(match);
      attachMatchDialogInteractions();
    });
  });

  els.matchDialogBody.querySelectorAll('[data-compo-toggle-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.compoMode = state.compoMode === 'field' ? 'simple' : 'field';
      const match = matches().find((item) => item.matchId === state.activeMatchId);
      if (!match) return;
      els.matchDialogBody.innerHTML = matchDetailMarkup(match);
      attachMatchDialogInteractions();
    });
  });

  els.matchDialogBody.querySelectorAll('[data-share-match]').forEach((btn) => {
    btn.addEventListener('click', () => shareMatch(btn.dataset.shareMatch));
  });
  els.matchDialogBody.querySelectorAll('[data-share-match-bundle]').forEach((btn) => {
    btn.addEventListener('click', () => shareMatchBundle(btn.dataset.shareMatchBundle));
  });
  els.matchDialogBody.querySelectorAll('[data-share-compo-source]').forEach((btn) => {
    btn.addEventListener('click', () => shareCompoFromSource(btn.dataset.shareCompoSource));
  });
}


function openModelInfoDialog() {
  els.featureDialogTitle.textContent = 'Référence des postes';
  els.featureDialogBody.innerHTML = `
    <section class="card">
      <div class="card-body model-info-body">
        <img class="model-info-image" src="${assetPath('ModelCompo', 'ModelCompo.webp')}" alt="Modèle des postes disponibles" />
      </div>
    </section>
  `;
  els.featureDialog.showModal();
}

function captureScrollState() {
  const memory = { __windowY: window.scrollY || document.documentElement.scrollTop || 0, __windowX: window.scrollX || document.documentElement.scrollLeft || 0 };
  els.viewMount.querySelectorAll('[data-preserve-scroll-key]').forEach((el) => {
    const key = el.dataset.preserveScrollKey;
    if (!key) return;
    memory[key] = { top: el.scrollTop, left: el.scrollLeft };
  });
  return memory;
}

function restoreScrollState(memory = {}) {
  const { __windowY = 0, __windowX = 0, ...areas } = memory || {};
  window.scrollTo(__windowX, __windowY);
  els.viewMount.querySelectorAll('[data-preserve-scroll-key]').forEach((el) => {
    const key = el.dataset.preserveScrollKey;
    const saved = areas[key];
    if (!saved) return;
    el.scrollTop = saved.top || 0;
    el.scrollLeft = saved.left || 0;
  });
}

function rerenderPreservePageScroll() {
  const memory = captureScrollState();
  renderCurrentView();
  requestAnimationFrame(() => {
    restoreScrollState(memory);
    requestAnimationFrame(() => restoreScrollState(memory));
  });
}

function renderSeasonDialog() {
  const seasonIndex = state.root?.seasonIndex?.seasons ?? [];
  els.seasonList.innerHTML = seasonIndex.map((season) => `
    <button class="chip-btn ${season.id === state.activeSeasonId ? 'active' : ''}" data-season-id="${escapeHtml(season.id)}" type="button">${escapeHtml(season.displayName)}</button>
  `).join('');
  els.seasonList.querySelectorAll('[data-season-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.activeSeasonId === btn.dataset.seasonId) {
        els.seasonDialog.close();
        return;
      }
      state.activeSeasonId = btn.dataset.seasonId;
      resetCoachEditors();
      resetAdminElevenState();
      els.seasonDialog.close();
      renderCurrentView();
      requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' }));
    });
  });
}

function attachSearchHandler() {}

function attachBootInteractions() {
  els.viewMount.querySelectorAll('[data-boot-role="player"]').forEach((btn) => btn.addEventListener('click', () => {
    state.userMode = 'player';
    state.activeSeasonId = state.root?.seasonIndex?.activeSeasonId || state.activeSeasonId;
    persistRole();
    state.activeView = 'home';
    renderCurrentView();
  }));
  els.viewMount.querySelectorAll('[data-open-secure]').forEach((btn) => btn.addEventListener('click', () => {
    state.bootAccessRole = btn.dataset.openSecure || 'coach';
    state.bootCoachOpen = true;
    state.coachCodeError = '';
    state.coachCodeInput = '';
    renderCurrentView();
  }));
  els.viewMount.querySelectorAll('[data-close-coach]').forEach((btn) => btn.addEventListener('click', () => {
    state.bootCoachOpen = false;
    state.coachCodeInput = '';
    state.coachCodeError = '';
    renderCurrentView();
  }));
  const input = document.getElementById('coachCodeInput');
  if (input) input.addEventListener('input', (e) => { state.coachCodeInput = e.target.value; });
  els.viewMount.querySelectorAll('[data-submit-coach]').forEach((btn) => btn.addEventListener('click', () => {
    const role = state.bootAccessRole || 'coach';
    const expected = role === 'president'
      ? String(state.root?.appConfig?.presidentCode || state.root?.appConfig?.adminCode || '')
      : String(state.root?.appConfig?.coachCode || '');
    if (String(state.coachCodeInput).trim() === expected) {
      state.userMode = role === 'president' ? 'president' : 'coach';
      state.activeSeasonId = state.root?.seasonIndex?.activeSeasonId || state.activeSeasonId;
      resetCoachEditors();
      state.bootCoachOpen = false;
      state.coachCodeInput = '';
      state.coachCodeError = '';
      persistRole();
      state.activeView = 'home';
      renderCurrentView();
      requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' }));
    } else {
      state.coachCodeError = 'Code incorrect';
      renderCurrentView();
    }
  }));
}

function bumpScoreMap(team, kind, playerId, delta) {
  const target = team === 'yellow'
    ? (kind === 'goal' ? state.scoreYellowGoals : state.scoreYellowAssists)
    : (kind === 'goal' ? state.scoreBlueGoals : state.scoreBlueAssists);
  target[playerId] = Math.max(0, Number(target[playerId] || 0) + delta);
  if (!target[playerId]) delete target[playerId];
}

function resetScoreEditors() {
  state.scoreYellowGoals = null;
  state.scoreYellowAssists = null;
  state.scoreBlueGoals = null;
  state.scoreBlueAssists = null;
  state.scoreYellowMvpId = '';
  state.scoreBlueMvpId = '';
  state.lastScoreAnchor = null;
}

function matchFromCurrentEditors(target) {
  const yellowGoals = buildGoalsArrayFromCounts(state.scoreYellowGoals || {}, state.scoreYellowAssists || {});
  const blueGoals = buildGoalsArrayFromCounts(state.scoreBlueGoals || {}, state.scoreBlueAssists || {});
  const yellowSlots = state.coachYellowSlots || normalizeDetailedSlots(target.yellowSlots, target.yellowLines, target.teamYellowPlayerIds || []);
  const blueSlots = state.coachBlueSlots || normalizeDetailedSlots(target.blueSlots, target.blueLines, target.teamBluePlayerIds || []);
  return {
    ...target,
    yellowSlots,
    blueSlots,
    yellowLines: legacyLinesFromDetailedSlots(yellowSlots),
    blueLines: legacyLinesFromDetailedSlots(blueSlots),
    teamYellowPlayerIds: flattenDetailedSlots(yellowSlots),
    teamBluePlayerIds: flattenDetailedSlots(blueSlots),
    presences: [...(target.presences || [])],
    yellowGoals,
    blueGoals,
    yellowScore: yellowGoals.length,
    blueScore: blueGoals.length,
    yellowMvpPlayerId: state.scoreYellowMvpId || '',
    blueMvpPlayerId: state.scoreBlueMvpId || '',
  };
}

function attachCoachInteractions() {
  ensureCoachEditors();
  const target = currentEditableMatch();
  els.viewMount.querySelectorAll('[data-complete-step]').forEach((btn) => btn.addEventListener('click', () => {
    if (btn.disabled) return;
    state.completeMatchStep = btn.dataset.completeStep;
    renderCurrentView();
  }));
  els.viewMount.querySelectorAll('[data-toggle-presence]').forEach((btn) => btn.addEventListener('click', () => {
    const listEl = els.viewMount.querySelector('.coach-presence-list');
    state.presenceScrollTop = listEl ? listEl.scrollTop : 0;
    const id = btn.dataset.togglePresence;
    const current = state.coachPresenceEdits[id] || 'pending';
    state.coachPresenceEdits[id] = nextPresenceStatus(current);
    if (state.coachPresenceEdits[id] !== 'present') {
      state.coachYellowEdits = (state.coachYellowEdits || []).filter((pid) => pid !== id);
      state.coachBlueEdits = (state.coachBlueEdits || []).filter((pid) => pid !== id);
    }
    renderCurrentView();
  }));
  els.viewMount.querySelectorAll('[data-save-presence]').forEach((btn) => btn.addEventListener('click', async () => {
    const updated = playersInMatch(target).sort((a,b)=>normalizeString(a.displayName).localeCompare(normalizeString(b.displayName))).map((player) => createPresenceRow(player.playerId, state.coachPresenceEdits[player.playerId] || 'pending'));
    const present = new Set(updated.filter((x) => x.present).map((x) => x.playerId));
    COMPO_POSITION_OPTIONS.forEach((position) => {
      if (state.coachYellowSlots?.[position] && !present.has(state.coachYellowSlots[position])) state.coachYellowSlots[position] = '';
      if (state.coachBlueSlots?.[position] && !present.has(state.coachBlueSlots[position])) state.coachBlueSlots[position] = '';
    });
    const patch = {
      presences: updated,
      teamYellowPlayerIds: flattenDetailedSlots(state.coachYellowSlots),
      teamBluePlayerIds: flattenDetailedSlots(state.coachBlueSlots),
      yellowLines: legacyLinesFromDetailedSlots(state.coachYellowSlots),
      blueLines: legacyLinesFromDetailedSlots(state.coachBlueSlots),
      yellowSlots: state.coachYellowSlots,
      blueSlots: state.coachBlueSlots
    };
    if (state.editingMatchId) await saveHistoricalMatch(state.editingMatchId, patch, { reaggregate: false, rebuildContributions: false });
    else await saveDraftPatch(patch);
    resetCoachEditors();
    resetScoreEditors();
    state.completeMatchStep = present.size ? 'compo' : 'presence';
    renderCurrentView();
  }));
  els.viewMount.querySelectorAll('[data-select-slot]').forEach((btn) => btn.addEventListener('click', () => { state.coachSelectedLane = btn.dataset.selectSlot; rerenderPreservePageScroll(); }));
  els.viewMount.querySelectorAll('[data-assign-slot-team]').forEach((btn) => btn.addEventListener('click', () => {
    assignPlayerToSlot(btn.dataset.playerId, btn.dataset.assignSlotTeam, state.coachSelectedLane || 'GB');
    rerenderPreservePageScroll();
  }));
  els.viewMount.querySelectorAll('[data-unassign-player]').forEach((btn) => btn.addEventListener('click', () => {
    unassignPlayer(btn.dataset.unassignPlayer);
    rerenderPreservePageScroll();
  }));
  els.viewMount.querySelectorAll('[data-reset-compo]').forEach((btn) => btn.addEventListener('click', () => {
    state.coachYellowSlots = emptyDetailedSlots();
    state.coachBlueSlots = emptyDetailedSlots();
    renderCurrentView();
  }));
  els.viewMount.querySelectorAll('[data-auto-compo]').forEach((btn) => btn.addEventListener('click', () => {
    applyBalancedCompoProposal(btn.dataset.autoCompo || 'fresh');
    rerenderPreservePageScroll();
  }));
  els.viewMount.querySelectorAll('[data-save-compo]').forEach((btn) => btn.addEventListener('click', async () => {
    const patch = {
      teamYellowPlayerIds: flattenDetailedSlots(state.coachYellowSlots),
      teamBluePlayerIds: flattenDetailedSlots(state.coachBlueSlots),
      yellowLines: legacyLinesFromDetailedSlots(state.coachYellowSlots),
      blueLines: legacyLinesFromDetailedSlots(state.coachBlueSlots),
      yellowSlots: state.coachYellowSlots,
      blueSlots: state.coachBlueSlots
    };
    if (state.editingMatchId) await saveHistoricalMatch(state.editingMatchId, patch, { reaggregate: false, rebuildContributions: false });
    else await saveDraftPatch(patch);
    resetCoachEditors();
    state.completeMatchStep = isPresident() ? 'score' : 'menu';
    renderCurrentView();
  }));
  els.viewMount.querySelectorAll('[data-score-op]').forEach((btn) => btn.addEventListener('click', () => {
    const op = btn.dataset.scoreOp;
    const team = btn.dataset.scoreTeam;
    const id = btn.dataset.playerId;
    state.lastScoreAnchor = `${team}:${id}`;
    if (op === 'plus-goal') bumpScoreMap(team, 'goal', id, 1);
    if (op === 'minus-goal') bumpScoreMap(team, 'goal', id, -1);
    if (op === 'plus-assist') bumpScoreMap(team, 'assist', id, 1);
    if (op === 'minus-assist') bumpScoreMap(team, 'assist', id, -1);
    rerenderPreservePageScroll();
  }));
  els.viewMount.querySelectorAll('[data-select-mvp]').forEach((btn) => btn.addEventListener('click', () => {
    const [team, id] = btn.dataset.selectMvp.split(':');
    if (team === 'yellow') state.scoreYellowMvpId = state.scoreYellowMvpId === id ? '' : id;
    else state.scoreBlueMvpId = state.scoreBlueMvpId === id ? '' : id;
    rerenderPreservePageScroll();
  }));
  els.viewMount.querySelectorAll('[data-petit-terrain]').forEach((btn) => btn.addEventListener('click', () => {
    const yellowIds = target?.teamYellowPlayerIds || [];
    const blueIds = target?.teamBluePlayerIds || [];
    state.scoreYellowGoals = Object.fromEntries(yellowIds.map((id) => [id, 1]));
    state.scoreYellowAssists = Object.fromEntries(yellowIds.map((id) => [id, 1]));
    state.scoreBlueGoals = Object.fromEntries(blueIds.map((id) => [id, 1]));
    state.scoreBlueAssists = Object.fromEntries(blueIds.map((id) => [id, 1]));
    state.scoreYellowMvpId = '';
    state.scoreBlueMvpId = '';
    rerenderPreservePageScroll();
  }));
  els.viewMount.querySelectorAll('[data-save-score]').forEach((btn) => btn.addEventListener('click', async () => {
    const updatedMatch = matchFromCurrentEditors(target);
    if (state.editingMatchId) await saveHistoricalMatch(state.editingMatchId, updatedMatch, { reaggregate: false, rebuildContributions: false });
    else await saveDraftPatch(updatedMatch);
    renderCurrentView();
  }));
  els.viewMount.querySelectorAll('[data-close-match]').forEach((btn) => btn.addEventListener('click', async () => {
    const updatedMatch = matchFromCurrentEditors(target);
    if (state.editingMatchId) {
      await saveHistoricalMatch(state.editingMatchId, { ...updatedMatch, statsApplied: true, closedAt: Date.now() }, { reaggregate: true, rebuildContributions: true });
      state.activeView = 'modifyMatches';
      state.editingMatchId = null;
    } else {
      await closeCurrentMatch(updatedMatch);
      state.activeView = 'home';
    }
    state.completeMatchStep = 'presence';
    resetScoreEditors();
    renderCurrentView();
  }));
  els.viewMount.querySelectorAll('[data-delete-match]').forEach((btn) => btn.addEventListener('click', async () => {
    const ok = await showAppConfirm('Supprimer ce match ? Le pari lié à ce match sera annulé aussi.', 'Supprimer match', 'Supprimer', true);
    if (!ok) return;
    await deleteHistoricalMatch(btn.dataset.deleteMatch);
    state.activeView = 'modifyMatches';
    state.editingMatchId = null;
    resetScoreEditors();
    renderCurrentView();
  }));
  els.viewMount.querySelectorAll('[data-skip-match]').forEach((btn) => btn.addEventListener('click', async () => {
    await skipUpcomingMatch();
    state.activeView = 'home';
    resetScoreEditors();
    renderCurrentView();
  }));
}

function renderCurrentView() {
  if (!state.authReady) {
    els.viewMount.innerHTML = '';
    els.viewMount.appendChild(cloneTemplate(els.loadingTemplate));
    updateHeader();
    return;
  }

  if (!state.root) {
    els.viewMount.innerHTML = '';
    els.viewMount.appendChild(cloneTemplate(els.loadingTemplate));
    updateHeader();
    return;
  }

  renderSeasonDialog();

  let html = '';
  if (!state.userMode) html = renderBoot();
  else if (state.activeView === 'home') html = renderHome();
  else if (state.activeView === 'players') html = renderPlayers();
  else if (state.activeView === 'more') html = renderMore();
  else if (state.activeView === 'results') html = renderResults();
  else if (state.activeView === 'compo') html = renderCompo();
  else if (state.activeView === 'ranking') html = renderRanking();
  else if (state.activeView === 'trophy') html = renderTrophy();
  else if (state.activeView === 'ballonor') html = renderBallonOr();
  else if (state.activeView === 'archives') html = renderArchives();
  else if (state.activeView === 'collectiveStats') html = renderCollectiveStats();
  else if (state.activeView === 'betting') html = renderBetting();
  else if (state.activeView === 'cup') html = renderCovCup();
  else if (state.activeView === 'ucl') html = renderChampionsLeague();
  else if (state.activeView === 'supercup') html = renderSuperCup();
  else if (state.activeView === 'admin') html = renderAdmin();
  else if (state.activeView === 'elevenmanage') html = renderElevenManage();
  else if (state.activeView === 'modifyMatches') html = renderModifyMatches();
  else if (state.activeView === 'completeMatch') html = renderCompleteMatch();

  els.viewMount.innerHTML = html;
  updateHeader();
  if (els.backTopBtn && state.activeView === 'home') {
    els.backTopBtn.hidden = true;
    els.backTopBtn.classList.remove('visible');
  }

  if (!state.userMode) attachBootInteractions();

  if (state.activeView === 'ranking') {
    els.viewMount.querySelectorAll('[data-ranking-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.rankingMode === btn.dataset.rankingMode) return;
        state.rankingMode = btn.dataset.rankingMode;
        rerenderPreservePageScroll();
      });
    });
  }

  if (state.activeView === 'players') {
    els.viewMount.querySelectorAll('[data-players-status]').forEach((btn) => btn.addEventListener('click', () => { state.playersStatus = btn.dataset.playersStatus || 'active'; renderCurrentView(); }));
  }

  if (state.activeView === 'betting') {
    els.viewMount.querySelector('[data-betting-match-select]')?.addEventListener('change', (event) => {
      state.bettingSelectedMatchId = event.target.value || '';
      renderCurrentView();
    });
    els.viewMount.querySelectorAll('[data-bet-add]').forEach((btn) => btn.addEventListener('click', () => openBettingAssignDialog(btn.dataset.betAdd)));
    els.viewMount.querySelectorAll('[data-share-betting]').forEach((btn) => btn.addEventListener('click', () => shareBettingBoard()));
    els.viewMount.querySelectorAll('[data-reset-betting-match]').forEach((btn) => btn.addEventListener('click', () => resetCurrentMatchBets()));
  }

  if (state.activeView === 'compo') {
    els.viewMount.querySelectorAll('[data-compo-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.compoMode = state.compoMode === 'field' ? 'simple' : 'field';
        rerenderPreservePageScroll();
      });
    });
  }

  if (state.activeView === 'completeMatch') {
    if (canCompleteMatch()) attachCoachInteractions();
    if (state.completeMatchStep === 'presence') {
      const listEl = els.viewMount.querySelector('.coach-presence-list');
      if (listEl) requestAnimationFrame(() => { listEl.scrollTop = state.presenceScrollTop || 0; });
    }
  }

  if (state.activeView === 'admin') {
    attachAdminInteractions();
  }
  if (state.activeView === 'elevenmanage') {
    attachElevenManagerInteractions();
  }
  if (state.activeView === 'cup') {
    requestAnimationFrame(() => { restoreCupScrollBars(); requestAnimationFrame(() => restoreCupScrollBars()); setTimeout(restoreCupScrollBars, 120); });
    const phaseScroller = els.viewMount.querySelector('.cup-phase-tabs');
    const groupScroller = els.viewMount.querySelector('.cup-group-tabs');
    const shareScroller = els.viewMount.querySelector('.cup-share-tabs');
    if (phaseScroller) phaseScroller.addEventListener('scroll', () => { state.cupPhaseScrollLeft = phaseScroller.scrollLeft; }, { passive: true });
    if (groupScroller) groupScroller.addEventListener('scroll', () => { state.cupGroupScrollLeft = groupScroller.scrollLeft; }, { passive: true });
    if (shareScroller) shareScroller.addEventListener('scroll', () => { state.cupShareScrollLeft = shareScroller.scrollLeft; }, { passive: true });
    els.viewMount.querySelectorAll('[data-cup-phase]').forEach((btn) => btn.addEventListener('click', () => {
      const scroller = btn.closest('.cup-phase-tabs');
      state.cupPhaseScrollLeft = scroller ? scroller.scrollLeft : (state.cupPhaseScrollLeft || 0);
      state.cupPhase = btn.dataset.cupPhase;
      rerenderPreservePageScroll();
      requestAnimationFrame(() => { restoreCupScrollBars(); requestAnimationFrame(() => restoreCupScrollBars()); setTimeout(restoreCupScrollBars, 120); });
    }));
    els.viewMount.querySelectorAll('[data-cup-group]').forEach((btn) => btn.addEventListener('click', () => {
      const scroller = btn.closest('.cup-group-tabs');
      state.cupGroupScrollLeft = scroller ? scroller.scrollLeft : (state.cupGroupScrollLeft || 0);
      state.cupGroup = btn.dataset.cupGroup;
      rerenderPreservePageScroll();
      requestAnimationFrame(() => { restoreCupScrollBars(); requestAnimationFrame(() => restoreCupScrollBars()); setTimeout(restoreCupScrollBars, 120); });
    }));
    els.viewMount.querySelectorAll('[data-open-cup-draw]').forEach((btn) => btn.addEventListener('click', () => showCovCupDrawDialog()));
    els.viewMount.querySelectorAll('[data-share-cup-phase]').forEach((btn) => btn.addEventListener('click', () => shareCovCup(btn.dataset.shareCupPhase || state.cupPhase || 'groups')));
  }
  if (state.activeView === 'ucl') {
    requestAnimationFrame(() => { restoreChampionsLeagueScrollBars(); requestAnimationFrame(() => restoreChampionsLeagueScrollBars()); setTimeout(restoreChampionsLeagueScrollBars, 120); });
    const phaseScroller = els.viewMount.querySelector('.ucl-phase-tabs');
    const shareScroller = els.viewMount.querySelector('.ucl-share-tabs');
    if (phaseScroller) phaseScroller.addEventListener('scroll', () => { state.uclPhaseScrollLeft = phaseScroller.scrollLeft; }, { passive: true });
    if (shareScroller) shareScroller.addEventListener('scroll', () => { state.uclShareScrollLeft = shareScroller.scrollLeft; }, { passive: true });
    els.viewMount.querySelectorAll('[data-ucl-phase]').forEach((btn) => btn.addEventListener('click', () => {
      const scroller = btn.closest('.ucl-phase-tabs');
      state.uclPhaseScrollLeft = scroller ? scroller.scrollLeft : (state.uclPhaseScrollLeft || 0);
      state.uclPhase = btn.dataset.uclPhase;
      rerenderPreservePageScroll();
      requestAnimationFrame(() => { restoreChampionsLeagueScrollBars(); requestAnimationFrame(() => restoreChampionsLeagueScrollBars()); setTimeout(restoreChampionsLeagueScrollBars, 120); });
    }));
    els.viewMount.querySelectorAll('[data-share-ucl-phase]').forEach((btn) => btn.addEventListener('click', () => shareChampionsLeague(btn.dataset.shareUclPhase || state.uclPhase || 'league')));
  }
  if (state.activeView === 'supercup') {
    els.viewMount.querySelectorAll('[data-supercup-tab]').forEach((btn) => btn.addEventListener('click', () => { state.superCupTab = btn.dataset.supercupTab || 'match'; renderCurrentView(); }));
    els.viewMount.querySelectorAll('[data-share-supercup]').forEach((btn) => btn.addEventListener('click', () => shareSuperCup(btn.dataset.shareSupercup || 'match')));
  }
  if (state.activeView === 'trophy') {
    els.viewMount.querySelectorAll('[data-trophy-page]').forEach((btn) => btn.addEventListener('click', () => { state.trophyPage = Number(btn.dataset.trophyPage || 0); renderCurrentView(); }));
    els.viewMount.querySelectorAll('[data-open-trophy]').forEach((btn) => btn.addEventListener('click', () => openTrophyDetail(btn.dataset.openTrophy)));
  }
  if (state.activeView === 'archives') {
    els.viewMount.querySelectorAll('[data-archive-season]').forEach((btn) => btn.addEventListener('click', () => { state.archiveCompare = false; state.archiveSelectedSeasonId = btn.dataset.archiveSeason || state.archiveSelectedSeasonId; renderCurrentView(); }));
    els.viewMount.querySelectorAll('[data-archive-compare]').forEach((btn) => btn.addEventListener('click', () => { state.archiveCompare = true; renderCurrentView(); }));
  }
  if (state.activeView === 'ballonor') {
    attachBallonOrInteractions();
  } else if (state.ballonOrTimer) {
    clearTimeout(state.ballonOrTimer);
    state.ballonOrTimer = null;
  }

  els.viewMount.querySelectorAll('[data-view-switch]').forEach((btn) => btn.addEventListener('click', () => setView(btn.dataset.viewSwitch)));
  els.viewMount.querySelectorAll('[data-open-feature]').forEach((btn) => btn.addEventListener('click', () => openFeature(btn.dataset.openFeature)));
  els.viewMount.querySelectorAll('[data-open-model-info]').forEach((btn) => btn.addEventListener('click', () => openModelInfoDialog()));
  els.viewMount.querySelectorAll('[data-open-install]').forEach((btn) => btn.addEventListener('click', () => showInstallDialog()));
  els.viewMount.querySelectorAll('[data-results-filter]').forEach((btn) => btn.addEventListener('click', () => { state.resultsFilter = btn.dataset.resultsFilter; rerenderPreservePageScroll(); }));
  els.viewMount.querySelectorAll('[data-edit-match]').forEach((btn) => btn.addEventListener('click', () => openCompleteMatch(btn.dataset.editMatch)));
  els.viewMount.querySelectorAll('[data-save-match-day]').forEach((btn) => btn.addEventListener('click', async () => {
    const input = els.viewMount.querySelector('[data-match-date-input]');
    const iso = input?.value || currentUpcomingInfo().dateIso;
    if (!iso) return;
    const [year, month, day] = iso.split('-');
    await saveDraftPatch({ dateIso: iso, dateLabel: `${day}/${month}/${year}` });
    renderCurrentView();
  }));

  attachPlayerTriggers(els.viewMount);
  attachMatchTriggers(els.viewMount);
  els.viewMount.querySelectorAll('[data-share-compo-source]').forEach((btn) => {
    btn.addEventListener('click', () => shareCompoFromSource(btn.dataset.shareCompoSource));
  });
  els.viewMount.querySelectorAll('[data-share-match-bundle]').forEach((btn) => {
    btn.addEventListener('click', () => shareMatchBundle(btn.dataset.shareMatchBundle));
  });
  if (state.lastScoreAnchor) {
    const anchor = els.viewMount.querySelector(`[data-score-anchor="${state.lastScoreAnchor}"]`);
    if (anchor) requestAnimationFrame(() => anchor.scrollIntoView({ block: 'center', behavior: 'auto' }));
  }
  els.viewMount.querySelectorAll('[data-logout]').forEach((btn)=>btn.addEventListener('click', ()=>{ state.userMode = null; persistRole(); state.activeView='home'; resetCoachEditors(); resetAdminElevenState(false); renderCurrentView(); }));
}


function showFirebaseBanner(show) {
  els.firebaseBanner.hidden = !show;
}

function setView(viewName) {
  const previousView = state.activeView;
  if ((viewName === 'admin' || viewName === 'elevenmanage') && !isPresident()) {
    viewName = 'home';
  }
  if (previousView === 'cup' && viewName !== 'cup') {
    state.cupPhase = 'groups';
    state.cupGroup = 'A';
    state.cupPhaseScrollLeft = 0;
    state.cupGroupScrollLeft = 0;
    state.cupShareScrollLeft = 0;
  }
  if (previousView === 'ucl' && viewName !== 'ucl') {
    state.uclPhase = 'league';
    state.uclPhaseScrollLeft = 0;
  }
  if (viewName === 'completeMatch') {
    openCompleteMatch();
    return;
  }
  if (viewName === 'ballonor' && previousView !== 'ballonor') {
    if (state.ballonOrTimer) clearTimeout(state.ballonOrTimer);
    state.ballonOrTimer = null;
    state.ballonOrIndex = 0;
    state.ballonOrPaused = false;
  }
  state.activeView = viewName;
  if (viewName !== 'completeMatch') {
    state.editingMatchId = null;
    resetScoreEditors();
  }
  renderCurrentView();
  requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' }));
}

function openCompleteMatch(matchId = null) {
  if (!canCompleteMatch()) return;
  state.editingMatchId = matchId || null;
  resetCoachEditors();
  resetScoreEditors();
  state.completeMatchStep = 'presence';
  state.activeView = 'completeMatch';
  renderCurrentView();
}
els.seasonBtn?.addEventListener('click', (event) => event.preventDefault());
els.headerHomeBtn?.addEventListener('click', () => {
  if (!state.userMode) return;
  setView('home');
});
if (els.bottomNav) {
  els.bottomNav.addEventListener('click', (event) => {
    const btn = event.target.closest('.nav-btn');
    if (!btn || !els.bottomNav.contains(btn)) return;
    setView(btn.dataset.view);
  });
}

restoreRole();

const cachedRoot = loadCachedRoot();
if (cachedRoot) {
  state.root = cachedRoot;
  state.activeSeasonId = cachedRoot.seasonIndex?.activeSeasonId || 'saison_25_26';
  showFirebaseBanner(false);
}
renderCurrentView();

async function bootFirebase() {
  try {
    const auth = getAuth(app);
    await signInAnonymously(auth);
    state.authReady = true;
    renderCurrentView();
    onValue(ref(db, '/'), (snapshot) => {
      const value = snapshot.val();
      if (!value) {
        state.hasFirebaseError = true;
        showFirebaseBanner(true);
        if (!state.root) {
          els.viewMount.innerHTML = '';
          els.viewMount.appendChild(cloneTemplate(els.errorTemplate));
        }
        return;
      }
      state.root = value;
      cacheRoot(value);
      state.activeSeasonId = state.activeSeasonId || value.seasonIndex?.activeSeasonId || 'saison_25_26';
      state.hasFirebaseError = false;
      state.lastUpdated = new Date();
      showFirebaseBanner(false);
      renderCurrentView();
    }, () => {
      state.hasFirebaseError = true;
      showFirebaseBanner(true);
      if (!state.root) {
        els.viewMount.innerHTML = '';
        els.viewMount.appendChild(cloneTemplate(els.errorTemplate));
      }
    });
  } catch (error) {
    state.authReady = true;
    state.hasFirebaseError = true;
    showFirebaseBanner(true);
    if (!state.root) {
      els.viewMount.innerHTML = '';
      els.viewMount.appendChild(cloneTemplate(els.errorTemplate));
    }
  }
}

bootFirebase();

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return;
  const activeSeason = state.root?.seasonIndex?.activeSeasonId;
  if (activeSeason && state.activeSeasonId !== activeSeason) {
    state.activeSeasonId = activeSeason;
    resetCoachEditors();
    resetAdminElevenState();
    renderCurrentView();
  }
});

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  state.deferredInstallPrompt = event;
});

window.addEventListener('scroll', () => {
  if (!els.backTopBtn) return;
  const shouldShow = window.scrollY > 420 && !!state.userMode && state.activeView !== 'home';
  els.backTopBtn.hidden = !shouldShow;
  els.backTopBtn.classList.toggle('visible', shouldShow);
});

els.backTopBtn?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
