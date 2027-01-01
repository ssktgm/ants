// ==========================================
// ANTS_BB ポジションシミュレーター (打順・印刷 ＆ Supabase 同期対応)
// ==========================================

import { switchAuthScreen } from './main.js';

// Supabase クライアント初期化
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
let supabaseClient = null;

if (SUPABASE_URL && SUPABASE_ANON_KEY) {
    try {
        if (!window.supabaseClient && window.supabase && window.supabase.createClient) {
            window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        }
        supabaseClient = window.supabaseClient;
    } catch (e) {
        console.error('Supabase Client initialize error:', e);
    }
}

// 状態管理
const MAX_EDH_COUNT = 11; // 9 + 11 = 最大20人打ち
let teams = []; // [{ id, name }]
let currentTeamId = 'team_default';
let templates = []; // [{ id, name, ruleMode, edhCount, mode, basePositions, battingOrder }]
let players = []; // { id, name, number, teamId }
let patterns = []; // { id, name, teamId, ruleMode ('normal'|'dh'|'edh'), edhCount, mode, basePositions, customSubstitutions, battingOrder, headerInfo }
let currentPatternId = '';
let tempPattern = null;
let currentRuleMode = 'normal'; // 'normal' | 'dh' | 'edh'
let currentEdhCount = 1;
let isSimListenersInitialized = false;
let pickerTargetPos = null;
let toastTimer = null;

function clampEdhCount(val) {
    const n = Math.floor(Number(val));
    if (!Number.isFinite(n) || n < 1) return 1;
    return Math.min(MAX_EDH_COUNT, n);
}

function getCurrentTeam() {
    return teams.find(t => t.id === currentTeamId) || teams[0] || { id: 'team_default', name: 'ありんこアントス (A軍)' };
}

function getPlayersForCurrentTeam() {
    return players.filter(p => (p.teamId || 'team_default') === currentTeamId);
}

function getTempPattern() {
    if (!tempPattern) {
        const currentTeam = getCurrentTeam();
        tempPattern = {
            id: '',
            name: '新規配置データ',
            teamId: currentTeamId,
            ruleMode: currentRuleMode,
            edhCount: currentEdhCount,
            mode: getLegacyModeNumber(currentRuleMode, currentEdhCount),
            basePositions: {},
            customSubstitutions: [],
            battingOrder: {},
            playerSnapshots: {},
            headerInfo: {
                date: '',
                tournament: '',
                teamHome: currentTeam.name || 'ありんこアントス',
                teamVisitor: '',
                manager: '',
                captain: '',
                scorer: '',
                stadium: '',
                time: ''
            }
        };
    }
    return tempPattern;
}

function getCurrentPattern() {
    return patterns.find(p => p.id === currentPatternId) || getTempPattern();
}

let activeTab = 'setup';
let selectedPlayerId = null;
let selectedSourcePos = null;
let simulatorMode = 9; // 互換用数値 (9: 通常, 10: DH制, 10+: EDH制)

// 守備位置の日本語ラベル
const POSITION_LABELS = {
    p: '投手',
    c: '捕手',
    '1b': '一塁手',
    '2b': '二塁手',
    '3b': '三塁手',
    ss: '遊撃手',
    lf: '左翼手',
    cf: '中堅手',
    rf: '右翼手',
    dh: '指名打者'
};

// 守備位置の短縮ラベル（クイック入力用）
const POSITION_SHORT_LABELS = {
    p: '投',
    c: '捕',
    '1b': '一',
    '2b': '二',
    '3b': '三',
    ss: '遊',
    lf: '左',
    cf: '中',
    rf: '右'
};

// 守備番号 (スコアブック・アナウンス用)
const POSITION_NUMBERS = {
    p: '1',
    c: '2',
    '1b': '3',
    '2b': '4',
    '3b': '5',
    ss: '6',
    lf: '7',
    cf: '8',
    rf: '9',
    dh: 'DH'
};

const NUMBER_TO_POSITION = {
    '1': 'p',
    '2': 'c',
    '3': '1b',
    '4': '2b',
    '5': '3b',
    '6': 'ss',
    '7': 'lf',
    '8': 'cf',
    '9': 'rf',
    '10': 'dh',
    'd': 'dh',
    'dh': 'dh'
};

const POSITIONS_9 = ['p', 'c', '1b', '2b', '3b', 'ss', 'lf', 'cf', 'rf'];
const POSITIONS_DH = ['p', 'c', '1b', '2b', '3b', 'ss', 'lf', 'cf', 'rf', 'dh'];
const BATTING_POSITIONS_DH = ['c', '1b', '2b', '3b', 'ss', 'lf', 'cf', 'rf', 'dh'];

function getLegacyModeNumber(ruleMode, edhCount = currentEdhCount) {
    if (ruleMode === 'dh') return 10;
    if (ruleMode === 'edh') return 9 + clampEdhCount(edhCount);
    return 9;
}

function getEdhKeys(edhCount = currentEdhCount) {
    const count = clampEdhCount(edhCount);
    const keys = [];
    for (let i = 1; i <= count; i++) {
        keys.push(`edh${i}`);
    }
    return keys;
}

function getActivePositions(ruleMode = currentRuleMode, edhCount = currentEdhCount) {
    if (ruleMode === 'dh') return POSITIONS_DH;
    if (ruleMode === 'edh') return [...POSITIONS_9, ...getEdhKeys(edhCount)];
    return POSITIONS_9;
}

function getBattingPositions(ruleMode = currentRuleMode, edhCount = currentEdhCount) {
    if (ruleMode === 'dh') return BATTING_POSITIONS_DH;
    if (ruleMode === 'edh') return [...POSITIONS_9, ...getEdhKeys(edhCount)];
    return POSITIONS_9;
}

function getPositionLabel(pos, edhCount = currentEdhCount) {
    if (POSITION_LABELS[pos]) return POSITION_LABELS[pos];
    const match = /^edh(\d+)$/i.exec(String(pos || ''));
    if (match) {
        const n = parseInt(match[1], 10);
        return (clampEdhCount(edhCount) === 1 && n === 1) ? 'EDH' : `EDH${n}`;
    }
    return String(pos || '');
}

function getPositionNumber(pos, edhCount = currentEdhCount) {
    if (POSITION_NUMBERS[pos]) return POSITION_NUMBERS[pos];
    const match = /^edh(\d+)$/i.exec(String(pos || ''));
    if (match) {
        const n = parseInt(match[1], 10);
        return (clampEdhCount(edhCount) === 1 && n === 1) ? 'EDH' : `EDH${n}`;
    }
    return String(pos || '');
}

function parsePositionToken(token) {
    const normalized = String(token || '').trim().toLowerCase();
    if (!normalized) return null;
    if (NUMBER_TO_POSITION[normalized]) return NUMBER_TO_POSITION[normalized];
    if (normalized === 'edh') return 'edh1';
    const match = /^edh(\d+)$/.exec(normalized);
    if (match) {
        const n = parseInt(match[1], 10);
        if (n >= 1 && n <= MAX_EDH_COUNT) return `edh${n}`;
    }
    return null;
}

function getRuleModeLabel(ruleMode = currentRuleMode, edhCount = currentEdhCount) {
    if (ruleMode === 'dh') return 'DH制 (打順9人+投手)';
    if (ruleMode === 'edh') return `EDH制 (${9 + clampEdhCount(edhCount)}人打ち)`;
    return '通常 (9人制)';
}

function applySubstitutionRule(positionsMap, rule, activePositions) {
    if (!positionsMap || !rule || !rule.details) return;
    if (rule.type === 'swap') {
        const { pos1, pos2 } = rule.details;
        if (activePositions.includes(pos1) && activePositions.includes(pos2)) {
            const temp = positionsMap[pos1];
            positionsMap[pos1] = positionsMap[pos2];
            positionsMap[pos2] = temp;
        }
    } else if (rule.type === 'sub') {
        const { outPlayerId, inPlayerId, pos } = rule.details;
        if (outPlayerId) {
            const posKey = Object.keys(positionsMap).find(k => activePositions.includes(k) && positionsMap[k] === outPlayerId);
            if (posKey) {
                positionsMap[posKey] = inPlayerId;
            }
        } else if (pos && activePositions.includes(pos)) {
            positionsMap[pos] = inPlayerId;
        }
    } else if (rule.type === 'rotation') {
        const keys = rule.details.positions || [];
        const validKeys = keys.filter(k => activePositions.includes(k));
        if (validKeys.length > 1) {
            const originalVals = validKeys.map(k => positionsMap[k]);
            for (let i = 0; i < validKeys.length; i++) {
                const prevVal = originalVals[(i - 1 + validKeys.length) % validKeys.length];
                positionsMap[validKeys[i]] = prevVal;
            }
        }
    }
}

function showToast(message, isError = false) {
    const el = document.getElementById('sim-toast');
    if (!el) return;
    el.textContent = message;
    el.classList.remove('hidden', 'bg-gray-900/95', 'bg-red-700/95');
    el.classList.add(isError ? 'bg-red-700/95' : 'bg-gray-900/95');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        el.classList.add('hidden');
    }, 2500);
}

/**
 * 初期化関数
 */
export async function initPositionSimulator() {
    try {
        setupEventListeners();
        await loadData();
        
        renderTeamSelect();
        renderTemplateSelects();
        updatePatternSelectOptions();
        
        if (patterns.length > 0) {
            currentPatternId = patterns[0].id;
            const select = document.getElementById('sim-pattern-select');
            if (select) select.value = currentPatternId;
            const pattern = getCurrentPattern();
            if (pattern) {
                currentRuleMode = pattern.ruleMode || 'normal';
                currentEdhCount = clampEdhCount(pattern.edhCount || 1);
                simulatorMode = getLegacyModeNumber(currentRuleMode, currentEdhCount);
                if (pattern.teamId && teams.some(t => t.id === pattern.teamId)) {
                    currentTeamId = pattern.teamId;
                    renderTeamSelect();
                }
            }
        } else {
            currentRuleMode = 'normal';
            currentEdhCount = 1;
            simulatorMode = 9;
        }
        
        updateModeUI();
        switchTab('setup');
        initRuleFormSelects();
        renderSimulator();
    } catch (e) {
        console.error('Fatal initialization error:', e);
        alert('アプリケーションの初期化中にエラーが発生しました。\n詳細: ' + e.message);
    }
}

/**
 * パターンデータの構造を補正・健全化するヘルパー
 */
function sanitizePattern(pat) {
    if (!pat) return pat;
    if (!pat.basePositions) pat.basePositions = {};
    if (!pat.customSubstitutions) pat.customSubstitutions = [];
    if (!pat.battingOrder) pat.battingOrder = {};
    if (!pat.headerInfo) pat.headerInfo = {};
    if (!pat.teamId) pat.teamId = pat.headerInfo.teamId || 'team_default';
    if (!pat.playerSnapshots) {
        pat.playerSnapshots = pat.headerInfo.playerSnapshots || {};
    }

    let maxEdhKeyNum = 0;
    Object.keys(pat.basePositions).forEach(k => {
        const match = /^edh(\d+)$/i.exec(k);
        if (match && pat.basePositions[k]) {
            const n = parseInt(match[1], 10);
            if (n > maxEdhKeyNum) maxEdhKeyNum = n;
        }
    });

    const explicitRuleMode = pat.ruleMode || pat.headerInfo.ruleMode;
    if (explicitRuleMode === 'normal' || explicitRuleMode === 'dh' || explicitRuleMode === 'edh') {
        pat.ruleMode = explicitRuleMode;
    } else if (pat.has_dh === true || pat.mode === 10) {
        pat.ruleMode = 'dh';
    } else if (maxEdhKeyNum > 0) {
        pat.ruleMode = 'edh';
    } else {
        pat.ruleMode = 'normal';
    }

    const rawEdhCount = pat.edhCount ?? pat.headerInfo.edhCount ?? 1;
    pat.edhCount = clampEdhCount(Math.max(clampEdhCount(rawEdhCount), maxEdhKeyNum));
    pat.mode = getLegacyModeNumber(pat.ruleMode, pat.edhCount);

    return pat;
}

/**
 * パターン内の選手、およびチームの選手から氏名・背番号の生データ（スナップショット）を構築
 */
function buildPlayerSnapshots(pattern, forceUpdateFromMaster = false) {
    const snapshots = (pattern && !forceUpdateFromMaster && pattern.playerSnapshots) 
        ? { ...pattern.playerSnapshots } 
        : {};
    
    // パターン内のすべての選手IDを抽出
    const playerIds = new Set();
    if (pattern) {
        if (pattern.basePositions) {
            Object.values(pattern.basePositions).forEach(id => id && playerIds.add(id));
        }
        if (pattern.battingOrder) {
            Object.values(pattern.battingOrder).forEach(id => id && playerIds.add(id));
        }
        if (pattern.customSubstitutions) {
            pattern.customSubstitutions.forEach(rule => {
                if (rule.type === 'sub') {
                    if (rule.details?.outPlayerId) playerIds.add(rule.details.outPlayerId);
                    if (rule.details?.inPlayerId) playerIds.add(rule.details.inPlayerId);
                }
            });
        }
    }
    
    // 現在のチームの選手IDも追加
    const teamPlayers = getPlayersForCurrentTeam();
    teamPlayers.forEach(p => playerIds.add(p.id));

    // 各選手IDについて、まだスナップショットが無い、または強制更新の場合、マスターから取得
    playerIds.forEach(id => {
        if (forceUpdateFromMaster || !snapshots[id]) {
            const master = players.find(p => p.id === id);
            if (master) {
                snapshots[id] = {
                    id: master.id,
                    name: master.name,
                    number: master.number || ''
                };
            }
        }
    });

    return snapshots;
}

/**
 * 選手の氏名・背番号情報を取得する
 * パターンに生データ（スナップショット）が保持されていればそれを優先し、
 * なければ登録選手マスターから取得する
 */
function getPlayerInfo(playerId, pattern = null) {
    if (!playerId) return null;
    const pat = pattern || getCurrentPattern();
    if (pat && pat.playerSnapshots && pat.playerSnapshots[playerId]) {
        return pat.playerSnapshots[playerId];
    }
    const master = players.find(p => p.id === playerId);
    if (master) return master;
    return { id: playerId, name: '未配置選手', number: '' };
}

/**
 * サーバー（Supabase）からデータ読み込み
 */
async function loadData() {
    let success = false;
    
    if (supabaseClient) {
        try {
            const { data: dbPlayers, error: pError } = await supabaseClient.from('sim_players').select('*').order('created_at', { ascending: true });
            const { data: dbPatterns, error: patError } = await supabaseClient.from('sim_patterns').select('*').order('created_at', { ascending: false });
            
            // master_data からチーム情報とテンプレート情報を取得
            const { data: mdTeams } = await supabaseClient.from('master_data').select('data').eq('key', 'SIM_TEAMS').single();
            const { data: mdTemplates } = await supabaseClient.from('master_data').select('data').eq('key', 'SIM_TEMPLATES').single();
            const { data: mdPlayersMap } = await supabaseClient.from('master_data').select('data').eq('key', 'SIM_PLAYERS_MAP').single();

            // チームの初期化
            if (mdTeams && Array.isArray(mdTeams.data) && mdTeams.data.length > 0) {
                teams = mdTeams.data;
            } else {
                teams = [
                    { id: 'team_default', name: 'ありんこアントス (A軍)' },
                    { id: 'team_b', name: 'ありんこアントス (B軍・ジュニア)' }
                ];
            }
            currentTeamId = teams[0].id;

            // テンプレート（初期パターン）の初期化
            if (mdTemplates && Array.isArray(mdTemplates.data)) {
                templates = mdTemplates.data;
            } else {
                templates = [];
            }
            
            if (!pError && !patError && dbPlayers && dbPatterns) {
                // 選手データのチームIDマッピング
                const playerTeamMap = (mdPlayersMap && typeof mdPlayersMap.data === 'object') ? mdPlayersMap.data : {};
                
                players = dbPlayers.map(p => ({
                    id: p.id,
                    name: p.name,
                    number: p.number || '',
                    teamId: p.team_id || playerTeamMap[p.id] || 'team_default'
                }));

                patterns = dbPatterns.map(p => sanitizePattern({
                    id: p.id,
                    name: p.name,
                    teamId: p.header_info?.teamId || 'team_default',
                    has_dh: p.has_dh,
                    mode: p.has_dh ? 10 : 9,
                    ruleMode: p.header_info?.ruleMode,
                    edhCount: p.header_info?.edhCount,
                    basePositions: p.base_positions || {},
                    customSubstitutions: p.custom_substitutions || [],
                    battingOrder: p.batting_order || {},
                    playerSnapshots: p.header_info?.playerSnapshots || {},
                    headerInfo: p.header_info || {},
                    created_at: p.created_at,
                    updated_at: p.updated_at,
                    isSynced: true
                }));

                // 保存データは新しいものを上（先頭）にソート
                patterns.sort((a, b) => {
                    const timeA = new Date(a.updated_at || a.created_at || (a.id.startsWith('pat_') ? parseInt(a.id.replace('pat_', '')) : 0)).getTime() || 0;
                    const timeB = new Date(b.updated_at || b.created_at || (b.id.startsWith('pat_') ? parseInt(b.id.replace('pat_', '')) : 0)).getTime() || 0;
                    return timeB - timeA;
                });

                success = true;
            } else {
                if (pError) console.error('Supabase load players error:', pError);
                if (patError) console.error('Supabase load patterns error:', patError);
            }
        } catch (err) {
            console.error('Supabase load failed:', err);
        }
    }
    
    if (!success) {
        // サーバーからの取得失敗時のデフォルト初期選手
        teams = [
            { id: 'team_default', name: 'ありんこアントス (A軍)' },
            { id: 'team_b', name: 'ありんこアントス (B軍・ジュニア)' }
        ];
        currentTeamId = teams[0].id;
        templates = [];
        players = [
            { id: 'p1', name: 'とあ', number: '2', teamId: 'team_default' },
            { id: 'p2', name: 'そうま', number: '10', teamId: 'team_default' },
            { id: 'p3', name: 'あきと', number: '3', teamId: 'team_default' },
            { id: 'p4', name: 'ゆうき', number: '4', teamId: 'team_default' },
            { id: 'p5', name: 'あいのすけ', number: '1', teamId: 'team_default' },
            { id: 'p6', name: 'けんせい', number: '6', teamId: 'team_default' },
            { id: 'p7', name: 'りゅうと', number: '7', teamId: 'team_default' },
            { id: 'p8', name: 'ながまさ', number: '8', teamId: 'team_default' },
            { id: 'p9', name: 'そうすけ', number: '9', teamId: 'team_default' },
            { id: 'p10', name: 'たいち', number: '5', teamId: 'team_default' }
        ];
        patterns = [];
    }
}

/**
 * チーム情報の Supabase 同期
 */
async function syncTeamsToDB() {
    if (!supabaseClient) return null;
    try {
        const res = await supabaseClient.from('master_data').upsert({
            key: 'SIM_TEAMS',
            data: teams
        });
        return res ? res.error : null;
    } catch (e) {
        console.error('Supabase teams sync error:', e);
        return e;
    }
}

/**
 * テンプレート（初期パターン）の Supabase 同期
 */
async function syncTemplatesToDB() {
    if (!supabaseClient) return null;
    try {
        const res = await supabaseClient.from('master_data').upsert({
            key: 'SIM_TEMPLATES',
            data: templates
        });
        return res ? res.error : null;
    } catch (e) {
        console.error('Supabase templates sync error:', e);
        return e;
    }
}

/**
 * 選手チーム所属マッピングの Supabase 同期
 */
async function syncPlayersTeamMapToDB() {
    if (!supabaseClient) return null;
    try {
        const map = {};
        players.forEach(p => {
            map[p.id] = p.teamId || 'team_default';
        });
        await supabaseClient.from('master_data').upsert({
            key: 'SIM_PLAYERS_MAP',
            data: map
        });
    } catch (e) {
        console.error('Supabase players map sync error:', e);
    }
}

/**
 * Supabase 同期処理
 */
async function syncPlayerToDB(player, isDelete = false) {
    if (!supabaseClient) return null;
    try {
        let res;
        if (isDelete) {
            res = await supabaseClient.from('sim_players').delete().eq('id', player.id);
        } else {
            res = await supabaseClient.from('sim_players').upsert({
                id: player.id,
                name: player.name,
                number: player.number
            });
        }
        await syncPlayersTeamMapToDB();
        return res ? res.error : null;
    } catch (e) {
        console.error('Supabase player sync error:', e);
        return e;
    }
}

async function syncPatternToDB(pattern, isDelete = false) {
    if (!supabaseClient) return null;
    try {
        let res;
        if (isDelete) {
            res = await supabaseClient.from('sim_patterns').delete().eq('id', pattern.id);
        } else {
            sanitizePattern(pattern);
            const playerSnapshots = buildPlayerSnapshots(pattern);
            pattern.playerSnapshots = playerSnapshots;
            const headerInfo = { 
                ...(pattern.headerInfo || {}), 
                teamId: pattern.teamId || currentTeamId,
                ruleMode: pattern.ruleMode,
                edhCount: pattern.edhCount,
                playerSnapshots: playerSnapshots
            };
            pattern.headerInfo = headerInfo;
            res = await supabaseClient.from('sim_patterns').upsert({
                id: pattern.id,
                name: pattern.name,
                has_dh: pattern.ruleMode !== 'normal',
                base_positions: pattern.basePositions,
                custom_substitutions: pattern.customSubstitutions,
                batting_order: pattern.battingOrder || {},
                header_info: headerInfo,
                updated_at: new Date().toISOString()
            });
        }
        return res ? res.error : null;
    } catch (e) {
        console.error('Supabase pattern sync error:', e);
        return e;
    }
}

/**
 * 自動セーブ＆同期ステータス更新処理
 */
async function autoSavePattern(pattern) {
    if (!pattern) return;
    await syncPatternToDB(pattern);
    updatePatternSelectOptions();
}

/**
 * チーム選択UIの描画
 */
function renderTeamSelect() {
    const select = document.getElementById('sim-team-select');
    const newSelect = document.getElementById('new-sim-team');
    const label = document.getElementById('sim-current-team-label');
    
    const currentTeam = getCurrentTeam();
    if (label) {
        label.textContent = `[${currentTeam.name}]`;
    }
    
    if (select) {
        select.innerHTML = '';
        teams.forEach(t => {
            const opt = document.createElement('option');
            opt.value = t.id;
            opt.textContent = t.name;
            select.appendChild(opt);
        });
        select.value = currentTeamId;
    }
    
    if (newSelect) {
        newSelect.innerHTML = '';
        teams.forEach(t => {
            const opt = document.createElement('option');
            opt.value = t.id;
            opt.textContent = t.name;
            newSelect.appendChild(opt);
        });
        newSelect.value = currentTeamId;
    }
}

/**
 * テンプレート（初期パターン）選択UIの描画
 */
function renderTemplateSelects() {
    const inlineSelect = document.getElementById('sim-template-select-inline');
    const newSimSelect = document.getElementById('new-sim-template');
    
    if (inlineSelect) {
        inlineSelect.innerHTML = '<option value="">(選択して適用)</option>';
        templates.forEach(tmpl => {
            const opt = document.createElement('option');
            opt.value = tmpl.id;
            opt.textContent = tmpl.name;
            inlineSelect.appendChild(opt);
        });
    }
    
    if (newSimSelect) {
        newSimSelect.innerHTML = '<option value="">(未配置から開始)</option>';
        templates.forEach(tmpl => {
            const opt = document.createElement('option');
            opt.value = tmpl.id;
            opt.textContent = tmpl.name;
            newSimSelect.appendChild(opt);
        });
    }
}

/**
 * 新規パターンの作成
 */
async function createNewPattern(name = '', teamId = null, templateId = null, ruleMode = null, edhCount = null) {
    const id = 'pat_' + Date.now();
    const targetTeamId = teamId || currentTeamId;
    const teamObj = teams.find(t => t.id === targetTeamId) || getCurrentTeam();
    
    let basePos = {};
    let battOrd = {};
    let targetRuleMode = (ruleMode === 'normal' || ruleMode === 'dh' || ruleMode === 'edh') ? ruleMode : currentRuleMode;
    let targetEdhCount = edhCount !== null ? clampEdhCount(edhCount) : currentEdhCount;
    
    if (templateId) {
        const tmpl = templates.find(t => t.id === templateId);
        if (tmpl) {
            basePos = JSON.parse(JSON.stringify(tmpl.basePositions || {}));
            battOrd = JSON.parse(JSON.stringify(tmpl.battingOrder || {}));
            if (tmpl.ruleMode === 'normal' || tmpl.ruleMode === 'dh' || tmpl.ruleMode === 'edh') {
                targetRuleMode = tmpl.ruleMode;
            } else if (tmpl.mode === 10) {
                targetRuleMode = 'dh';
            } else if (tmpl.mode === 9) {
                targetRuleMode = 'normal';
            }
            if (tmpl.edhCount) {
                targetEdhCount = clampEdhCount(tmpl.edhCount);
            }
        }
    }
    
    currentRuleMode = targetRuleMode;
    currentEdhCount = targetEdhCount;
    simulatorMode = getLegacyModeNumber(currentRuleMode, currentEdhCount);
    currentTeamId = targetTeamId;
    
    const newPat = sanitizePattern({
        id: id,
        name: name || '新規データ',
        teamId: targetTeamId,
        ruleMode: currentRuleMode,
        edhCount: currentEdhCount,
        mode: simulatorMode,
        basePositions: basePos,
        customSubstitutions: [],
        battingOrder: battOrd,
        playerSnapshots: buildPlayerSnapshots({ basePositions: basePos, battingOrder: battOrd }),
        headerInfo: {
            date: '',
            tournament: '',
            teamHome: teamObj.name || 'ありんこアントス',
            teamVisitor: '',
            manager: '',
            captain: '',
            scorer: '',
            stadium: '',
            time: '',
            ruleMode: currentRuleMode,
            edhCount: currentEdhCount
        }
    });
    
    patterns.unshift(newPat);
    currentPatternId = id;
    
    await autoSavePattern(newPat);
    
    renderTeamSelect();
    updateModeUI();
    updatePatternSelectOptions();
    
    const select = document.getElementById('sim-pattern-select');
    if (select) select.value = id;
}

function updatePatternSelectOptions() {
    const select = document.getElementById('sim-pattern-select');
    if (!select) return;
    
    select.innerHTML = '<option value="">選択してください...</option>';
    patterns.forEach(p => {
        const option = document.createElement('option');
        option.value = p.id;
        const suffix = p.isSynced === false ? ' (未同期)' : '';
        const teamObj = teams.find(t => t.id === p.teamId);
        const teamBadge = teamObj ? `[${teamObj.name}] ` : '';
        option.textContent = teamBadge + p.name + suffix;
        select.appendChild(option);
    });
    
    if (currentPatternId) {
        select.value = currentPatternId;
    }
}

function updateModeUI() {
    const btnNormal = document.getElementById('btn-sim-mode-normal');
    const btnDh = document.getElementById('btn-sim-mode-dh');
    const btnEdh = document.getElementById('btn-sim-mode-edh');
    const edhBar = document.getElementById('sim-edh-count-bar');
    const edhLabel = document.getElementById('sim-edh-count-label');
    const btnDec = document.getElementById('btn-edh-dec');
    const btnInc = document.getElementById('btn-edh-inc');
    const btnDecInline = document.getElementById('btn-edh-dec-inline');
    const btnIncInline = document.getElementById('btn-edh-inc-inline');

    const activeCls = 'px-2.5 sm:px-3 py-1.5 text-xs font-bold bg-[#1E2B7A] text-white transition-colors whitespace-nowrap';
    const inactiveCls = 'px-2.5 sm:px-3 py-1.5 text-xs font-bold bg-white text-[#4B5565] hover:bg-[#F4F6FA] transition-colors whitespace-nowrap';
    const borderL = ' border-l border-[#DCE3EE]';

    if (btnNormal) btnNormal.className = currentRuleMode === 'normal' ? activeCls : inactiveCls;
    if (btnDh) btnDh.className = (currentRuleMode === 'dh' ? activeCls : inactiveCls) + borderL;
    if (btnEdh) btnEdh.className = (currentRuleMode === 'edh' ? activeCls : inactiveCls) + borderL;

    if (edhBar) {
        if (currentRuleMode === 'edh') edhBar.classList.remove('hidden');
        else edhBar.classList.add('hidden');
    }
    if (edhLabel) {
        const count = clampEdhCount(currentEdhCount);
        edhLabel.textContent = `${count}人 (計${9 + count}人打ち)`;
    }
    const atMin = currentEdhCount <= 1;
    const atMax = currentEdhCount >= MAX_EDH_COUNT;
    [btnDec, btnDecInline].forEach(b => { if (b) b.disabled = atMin; });
    [btnInc, btnIncInline].forEach(b => { if (b) b.disabled = atMax; });
}

/**
 * 試合形式（通常 / DH制 / EDH制）の切替
 */
async function handleChangeRuleMode(newMode) {
    if (newMode !== 'normal' && newMode !== 'dh' && newMode !== 'edh') return;
    if (newMode === currentRuleMode) return;

    const prevMode = currentRuleMode;
    const pat = getCurrentPattern();
    currentRuleMode = newMode;

    if (pat) {
        if (!pat.basePositions) pat.basePositions = {};
        if (prevMode === 'dh' && newMode === 'edh') {
            if (pat.basePositions.dh && !pat.basePositions.edh1) {
                pat.basePositions.edh1 = pat.basePositions.dh;
                delete pat.basePositions.dh;
            }
        } else if (prevMode === 'edh' && newMode === 'dh') {
            if (pat.basePositions.edh1 && !pat.basePositions.dh) {
                pat.basePositions.dh = pat.basePositions.edh1;
                delete pat.basePositions.edh1;
            }
        }
        pat.ruleMode = currentRuleMode;
        pat.edhCount = currentEdhCount;
        pat.mode = getLegacyModeNumber(currentRuleMode, currentEdhCount);
        simulatorMode = pat.mode;
        assignDefaultBattingOrder(pat);
        await autoSavePattern(pat);
    } else {
        simulatorMode = getLegacyModeNumber(currentRuleMode, currentEdhCount);
    }

    selectedPlayerId = null;
    selectedSourcePos = null;
    updateModeUI();
    initRuleFormSelects();
    renderSimulator();
    showToast(`試合形式を「${getRuleModeLabel(currentRuleMode, currentEdhCount)}」に切り替えました`);
}

/**
 * EDH人数の変更
 */
async function handleChangeEdhCount(newCount) {
    const clamped = clampEdhCount(newCount);
    if (clamped === currentEdhCount) return;

    const pat = getCurrentPattern();
    if (clamped < currentEdhCount && pat && pat.basePositions) {
        const assignedToRemove = [];
        for (let k = clamped + 1; k <= currentEdhCount; k++) {
            const key = `edh${k}`;
            if (pat.basePositions[key]) {
                const info = getPlayerInfo(pat.basePositions[key], pat);
                assignedToRemove.push({ key, name: info ? info.name : key });
            }
        }
        if (assignedToRemove.length > 0) {
            const names = assignedToRemove.map(a => a.name).join('、');
            if (!confirm(`EDH人数を${clamped}人に減らしますか？\n配置済みの ${assignedToRemove.length}名（${names}）はベンチに戻ります。`)) {
                return;
            }
        }
        for (let k = clamped + 1; k <= currentEdhCount; k++) {
            delete pat.basePositions[`edh${k}`];
        }
    }

    currentEdhCount = clamped;
    simulatorMode = getLegacyModeNumber(currentRuleMode, currentEdhCount);

    if (pat) {
        pat.edhCount = clamped;
        pat.mode = simulatorMode;
        assignDefaultBattingOrder(pat);
        await autoSavePattern(pat);
    }

    updateModeUI();
    initRuleFormSelects();
    renderSimulator();
}

/**
 * ワンタップ全員打ち
 */
async function handleSetEdhAll() {
    const teamPlayers = getPlayersForCurrentTeam();
    if (teamPlayers.length < 10) {
        showToast('全員打ちにするには10人以上の選手登録が必要です。', true);
        return;
    }
    const rawTarget = teamPlayers.length - 9;
    const target = clampEdhCount(rawTarget);
    if (target === currentEdhCount) {
        showToast(`すでに${9 + target}人打ちです`);
        return;
    }
    await handleChangeEdhCount(target);
    if (rawTarget > MAX_EDH_COUNT) {
        showToast(`上限の${9 + target}人打ち（EDH${target}人）に設定しました`);
    } else {
        showToast(`全員打ち（計${9 + target}人）に設定しました`);
    }
}

/**
 * 交代を重ね合わせた最終的なポジション配置を算出する
 */
function getPositionsToDraw(pattern) {
    const currentPositions = { ...(pattern.basePositions || {}) };
    const activePositions = getActivePositions(pattern.ruleMode || currentRuleMode, pattern.edhCount || currentEdhCount);
    
    Object.keys(currentPositions).forEach(k => {
        if (!activePositions.includes(k)) {
            delete currentPositions[k];
        }
    });
    
    const activeSubs = (pattern.customSubstitutions || []).filter(s => s.active);
    activeSubs.forEach(sub => {
        applySubstitutionRule(currentPositions, sub, activePositions);
    });
    
    return currentPositions;
}

/**
 * 選手がすでに交代により退いている（再出場不可）かを調べる
 */
function getRetiredPlayerIds(pattern) {
    const retired = new Set();
    const activeSubs = (pattern.customSubstitutions || []).filter(s => s.active);
    activeSubs.forEach(sub => {
        if (sub.type === 'sub') {
            if (sub.details.outPlayerId) {
                retired.add(sub.details.outPlayerId);
            }
        }
    });
    return retired;
}

/**
 * 打順の自動整合性・デフォルト割当ロジック
 */
function assignDefaultBattingOrder(pattern) {
    if (!pattern.battingOrder) pattern.battingOrder = {};
    
    const ruleMode = pattern.ruleMode || currentRuleMode;
    const edhCount = pattern.edhCount || currentEdhCount;
    const battingPositions = getBattingPositions(ruleMode, edhCount);
    const maxOrder = battingPositions.length;
    const base = pattern.basePositions || {};
    
    // 打順対象のスタメン選手ID集合（DH制時は投手 p を除外）
    const currentLineupPlayerIds = new Set();
    battingPositions.forEach(pos => {
        if (base[pos]) {
            currentLineupPlayerIds.add(base[pos]);
        }
    });
    
    // 1. 打順範囲外・対象外の選手を打順から削除
    Object.keys(pattern.battingOrder).forEach(ordKey => {
        const ordNum = parseInt(ordKey, 10);
        const pId = pattern.battingOrder[ordKey];
        if (!Number.isFinite(ordNum) || ordNum < 1 || ordNum > maxOrder || !currentLineupPlayerIds.has(pId)) {
            delete pattern.battingOrder[ordKey];
        }
    });
    
    // 2. 打順がまだ決まっていない打順対象選手を抽出
    const assignedPlayerIds = new Set(Object.values(pattern.battingOrder));
    const unassignedPlayerIds = [];
    currentLineupPlayerIds.forEach(pId => {
        if (!assignedPlayerIds.has(pId)) {
            unassignedPlayerIds.push(pId);
        }
    });
    
    // 3. 空いている打順番号に順次割り当て
    for (let ord = 1; ord <= maxOrder; ord++) {
        if (unassignedPlayerIds.length === 0) break;
        if (!pattern.battingOrder[ord]) {
            const nextPlayerId = unassignedPlayerIds.shift();
            pattern.battingOrder[ord] = nextPlayerId;
        }
    }
}

/**
 * 選択中ガイドバナーの描画
 */
function renderSelectionBanner() {
    const banner = document.getElementById('sim-selection-banner');
    const textEl = document.getElementById('sim-selection-banner-text');
    if (!banner || !textEl) return;

    if (!selectedPlayerId) {
        banner.classList.add('hidden');
        textEl.textContent = '';
        return;
    }

    const player = getPlayerInfo(selectedPlayerId);
    const numLabel = (player && player.number) ? `#${player.number} ` : '';
    const pName = player ? player.name : '選手';

    if (selectedSourcePos === 'players-list' || selectedSourcePos === 'bench') {
        textEl.textContent = `選択中: ${numLabel}${pName} — 配置先のポジション枠をタップしてください`;
    } else {
        const posLabel = getPositionLabel(selectedSourcePos);
        textEl.textContent = `入替元: ${posLabel} (${numLabel}${pName}) — 入替先の枠をタップしてください`;
    }
    banner.classList.remove('hidden');
}

/**
 * 全体レンダリング
 */
function renderSimulator() {
    const currentPattern = getCurrentPattern();
    if (!currentPattern) return;
    
    // 交代適用後のポジション算出
    const drawPositions = getPositionsToDraw(currentPattern);
    const retiredPlayerIds = getRetiredPlayerIds(currentPattern);
    
    // 1. 配置済み選手IDのリスト
    const assignedPlayerIds = new Set(Object.values(drawPositions).filter(Boolean));
    
    // 2. 打順のデフォルト整合性補正
    assignDefaultBattingOrder(currentPattern);
    
    // 3. 選手リストの描画
    renderPlayersList(assignedPlayerIds, retiredPlayerIds);
    
    // 4. ベンチ（控え選手）の描画
    renderBenchList(assignedPlayerIds, retiredPlayerIds);
    
    // 5. グラウンドポジションスロットの描画
    renderFieldPositions(drawPositions, currentPattern);
    
    // 6. 打順設定リストの描画
    renderBattingOrderList(currentPattern);
    
    // 7. 交代ルールリストの描画
    renderSubRulesList(currentPattern);
    
    // 8. アナウンスログの描画
    renderAnnouncementLogs(currentPattern);

    // 9. 選択中ガイドバナーの描画
    renderSelectionBanner();
}

/**
 * 登録選手リストの描画
 */
function renderPlayersList(assignedPlayerIds, retiredPlayerIds) {
    const listEl = document.getElementById('sim-players-list');
    const countEl = document.getElementById('sim-player-count');
    if (!listEl) return;
    
    listEl.innerHTML = '';
    const teamPlayers = getPlayersForCurrentTeam();
    if (countEl) countEl.textContent = `${teamPlayers.length} 人`;
    
    if (teamPlayers.length === 0) {
        listEl.innerHTML = '<span class="text-xs text-gray-400 p-2">このチームに登録されている選手がいません。</span>';
        return;
    }
    
    teamPlayers.forEach(player => {
        const isAssigned = assignedPlayerIds.has(player.id);
        const isRetired = retiredPlayerIds.has(player.id);
        const isSelected = selectedPlayerId === player.id && selectedSourcePos === 'players-list';
        
        const badge = document.createElement('div');
        badge.className = `sim-player-badge ${isAssigned ? 'assigned' : ''} ${isRetired ? 'retired' : ''} ${isSelected ? 'selected' : ''}`;
        badge.setAttribute('data-player-id', player.id);
        
        if (!isAssigned && !isRetired) {
            badge.setAttribute('draggable', 'true');
            badge.addEventListener('dragstart', handleDragStart);
        }
        
        const numLabel = player.number ? `#${player.number} ` : '';
        badge.innerHTML = `
            <span>${numLabel}${escapeHTML(player.name)}${isRetired ? ' (交代済)' : ''}</span>
            <span class="sim-player-edit-btn" data-player-id="${player.id}" title="選手名・背番号を編集">✏️</span>
            <span class="sim-player-delete-btn" data-player-id="${player.id}" title="削除">×</span>
        `;
        
        badge.addEventListener('click', (e) => {
            if (e.target.classList.contains('sim-player-edit-btn')) {
                e.stopPropagation();
                handleOpenEditPlayerModal(player.id);
                return;
            }
            if (e.target.classList.contains('sim-player-delete-btn')) {
                e.stopPropagation();
                handleDeletePlayer(player.id);
                return;
            }
            if (isAssigned || isRetired) return;
            handleSelectPlayer(player.id, 'players-list');
        });
        
        listEl.appendChild(badge);
    });
}

/**
 * ベンチ（控え選手）の描画
 */
function renderBenchList(assignedPlayerIds, retiredPlayerIds) {
    const benchEl = document.getElementById('sim-bench-list');
    if (!benchEl) return;
    
    benchEl.innerHTML = '';
    
    const teamPlayers = getPlayersForCurrentTeam();
    const benchPlayers = teamPlayers.filter(p => !assignedPlayerIds.has(p.id) && !retiredPlayerIds.has(p.id));
    
    if (benchPlayers.length === 0) {
        benchEl.innerHTML = '<span class="text-xs text-gray-400 p-1">控え選手はいません。</span>';
        return;
    }
    
    benchPlayers.forEach(player => {
        const isSelected = selectedPlayerId === player.id && selectedSourcePos === 'bench';
        
        const badge = document.createElement('div');
        badge.className = `sim-player-badge sim-bench-badge ${isSelected ? 'selected' : ''}`;
        badge.setAttribute('data-player-id', player.id);
        badge.setAttribute('draggable', 'true');
        
        const numLabel = player.number ? `#${player.number} ` : '';
        badge.innerHTML = `<span>${numLabel}${escapeHTML(player.name)}</span>`;
        
        badge.addEventListener('dragstart', handleDragStart);
        badge.addEventListener('click', () => {
            handleSelectPlayer(player.id, 'bench');
        });
        
        benchEl.appendChild(badge);
    });
}

/**
 * グラウンド上のポジションスロットおよび DH/EDH スロットの描画
 */
function renderFieldPositions(drawPositions, currentPattern) {
    const container = document.getElementById('sim-field-positions');
    if (!container) return;
    
    container.innerHTML = '';

    const ruleMode = currentPattern.ruleMode || currentRuleMode;
    const edhCount = currentPattern.edhCount || currentEdhCount;
    const battingPositions = getBattingPositions(ruleMode, edhCount);
    const maxOrder = battingPositions.length;
    const base = currentPattern.basePositions || {};

    // 打順逆引きマップ（基本配置の選手ID -> 打順番号）
    const playerToOrder = {};
    for (let ord = 1; ord <= maxOrder; ord++) {
        const pId = currentPattern.battingOrder?.[ord];
        if (pId) playerToOrder[pId] = ord;
    }

    const buildBadgeHtml = (pos) => {
        if (ruleMode === 'dh' && pos === 'p') {
            return `<span class="sim-pos-order-badge defense-only">守専</span>`;
        }
        const basePlayerId = base[pos];
        const ordNum = basePlayerId ? playerToOrder[basePlayerId] : null;
        if (ordNum) {
            return `<span class="sim-pos-order-badge">${ordNum}番</span>`;
        }
        return '';
    };

    const createSlotElement = (pos, isExtra = false) => {
        const playerId = drawPositions[pos];
        const player = getPlayerInfo(playerId, currentPattern);
        const isChanged = base[pos] !== playerId && playerId;
        const isSelected = selectedPlayerId && selectedSourcePos === pos;

        const slot = document.createElement('div');
        slot.className = isExtra
            ? `sim-extra-slot ${isSelected ? 'swap-selected' : ''}`
            : `sim-pos-slot pos-${pos} ${isSelected ? 'swap-selected' : ''}`;
        slot.setAttribute('data-position', pos);

        slot.addEventListener('dragover', handleDragOver);
        slot.addEventListener('dragleave', handleDragLeave);
        slot.addEventListener('drop', handleDrop);
        slot.addEventListener('click', () => {
            handleFieldSlotClick(pos);
        });

        const numLabel = (player && player.number) ? `#${player.number} ` : '';
        slot.innerHTML = `
            ${buildBadgeHtml(pos)}
            <div class="sim-pos-title">${escapeHTML(getPositionLabel(pos, edhCount))}</div>
            <div class="sim-pos-player ${isChanged ? 'player-changed' : ''}">
                ${player ? numLabel + escapeHTML(player.name) : '<span class="text-gray-300 text-[10px] sm:text-xs font-normal">未配置</span>'}
            </div>
        `;
        return slot;
    };

    // グラウンド内9守備位置
    POSITIONS_9.forEach(pos => {
        container.appendChild(createSlotElement(pos, false));
    });

    // グラウンド下の DH / EDH 専用エリア
    const extraArea = document.getElementById('sim-extra-positions-area');
    const extraTitle = document.getElementById('sim-extra-positions-title');
    const extraNote = document.getElementById('sim-extra-positions-note');
    const extraEdhControls = document.getElementById('sim-extra-edh-controls');
    const extraSlots = document.getElementById('sim-extra-positions-slots');

    if (extraArea && extraSlots) {
        extraSlots.innerHTML = '';
        if (ruleMode === 'normal') {
            extraArea.classList.add('hidden');
        } else if (ruleMode === 'dh') {
            extraArea.classList.remove('hidden');
            if (extraTitle) extraTitle.textContent = '指名打者 (DH)';
            if (extraNote) extraNote.textContent = '※投手は守備専任（打順外）';
            if (extraEdhControls) extraEdhControls.classList.add('hidden');
            extraSlots.className = 'flex justify-center';
            const dhCard = createSlotElement('dh', true);
            dhCard.classList.add('w-full', 'max-w-[180px]');
            extraSlots.appendChild(dhCard);
        } else {
            extraArea.classList.remove('hidden');
            const edhKeys = getEdhKeys(edhCount);
            if (extraTitle) extraTitle.textContent = `特別指名打者 (EDH: ${edhKeys.length}枠)`;
            if (extraNote) extraNote.textContent = `計${9 + edhKeys.length}人打ち（全員打順に入ります）`;
            if (extraEdhControls) extraEdhControls.classList.remove('hidden');
            extraSlots.className = 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2';
            edhKeys.forEach(key => {
                extraSlots.appendChild(createSlotElement(key, true));
            });
        }
    }
}

/**
 * 打順設定リストの描画
 */
function renderBattingOrderList(pattern) {
    const container = document.getElementById('sim-batting-order-list');
    if (!container) return;
    
    container.innerHTML = '';
    
    const ruleMode = pattern.ruleMode || currentRuleMode;
    const edhCount = pattern.edhCount || currentEdhCount;
    const battingPositions = getBattingPositions(ruleMode, edhCount);
    const maxOrder = battingPositions.length;
    const base = pattern.basePositions || {};
    
    // 打順対象スタメン選手とポジションの逆引きマップ
    const playerToPos = {};
    battingPositions.forEach(pos => {
        const pId = base[pos];
        if (pId) {
            playerToPos[pId] = pos;
        }
    });
    
    // 打順 1番〜最大数 順に行をレンダリング
    for (let ord = 1; ord <= maxOrder; ord++) {
        const playerId = pattern.battingOrder[ord];
        const player = playerId ? getPlayerInfo(playerId, pattern) : null;
        
        const pos = player ? playerToPos[player.id] : null;
        const posLabel = pos ? getPositionLabel(pos, edhCount) : '未配置';
        
        const row = document.createElement('div');
        if (player) {
            row.className = 'flex items-center justify-between gap-2 bg-[#EEF1FA]/70 border border-[#C7D2FE] rounded-lg p-2 text-xs transition-colors duration-150';
        } else {
            row.className = 'flex items-center justify-between gap-2 bg-[#F4F6FA] border border-dashed border-[#DCE3EE] rounded-lg p-2 text-xs text-[#5C6678] transition-colors duration-150';
        }
        
        // 矢印ボタンエリア（スマホタップ配慮サイズ）
        const btnContainer = document.createElement('div');
        btnContainer.className = 'flex items-center gap-1 shrink-0';
        
        const btnUp = document.createElement('button');
        btnUp.type = 'button';
        btnUp.className = 'min-w-[36px] min-h-[36px] flex items-center justify-center bg-[#EEF1FA] hover:bg-[#E0E7FF] disabled:opacity-30 disabled:cursor-not-allowed text-[#1E2B7A] border border-[#C7D2FE] font-bold rounded-lg text-xs leading-none transition-colors shadow-sm';
        btnUp.textContent = '▲';
        if (ord === 1) btnUp.disabled = true;
        btnUp.addEventListener('click', () => handleSwapBattingOrder(ord, 'up'));
        
        const btnDown = document.createElement('button');
        btnDown.type = 'button';
        btnDown.className = 'min-w-[36px] min-h-[36px] flex items-center justify-center bg-[#EEF1FA] hover:bg-[#E0E7FF] disabled:opacity-30 disabled:cursor-not-allowed text-[#1E2B7A] border border-[#C7D2FE] font-bold rounded-lg text-xs leading-none transition-colors shadow-sm';
        btnDown.textContent = '▼';
        if (ord === maxOrder) btnDown.disabled = true;
        btnDown.addEventListener('click', () => handleSwapBattingOrder(ord, 'down'));
        
        btnContainer.appendChild(btnUp);
        btnContainer.appendChild(btnDown);
        
        let playerDisplay = '';
        if (player) {
            const numText = player.number ? `#${player.number} ` : '';
            playerDisplay = `
                <div class="flex items-center gap-2 min-w-0 flex-1">
                    <span class="bg-[#1E2B7A] text-white font-bold rounded-full w-6 h-6 shrink-0 flex items-center justify-center text-[11px] ants-tabular">${ord}</span>
                    <span class="font-bold text-[#141A26] truncate">${numText}${escapeHTML(player.name)}</span>
                </div>
                <div class="flex items-center gap-1 shrink-0">
                    <span class="text-[10px] bg-white border border-[#C7D2FE] text-[#1E2B7A] font-bold px-1.5 py-0.5 rounded whitespace-nowrap">${escapeHTML(posLabel)}</span>
                </div>
            `;
        } else {
            playerDisplay = `
                <div class="flex items-center gap-2 min-w-0 flex-1">
                    <span class="bg-[#94A3B8] text-white font-bold rounded-full w-6 h-6 shrink-0 flex items-center justify-center text-[11px] ants-tabular">${ord}</span>
                    <span class="italic text-[#5C6678]">（未設定）</span>
                </div>
                <div class="flex items-center gap-1 shrink-0">
                    <span class="text-[10px] bg-white border border-[#DCE3EE] text-[#5C6678] font-bold px-1.5 py-0.5 rounded whitespace-nowrap">${escapeHTML(posLabel)}</span>
                </div>
            `;
        }
        
        row.innerHTML = playerDisplay;
        row.appendChild(btnContainer);
        container.appendChild(row);
    }

    // DHモード時: 投手（守備専任・打順外）カードを表示
    if (ruleMode === 'dh') {
        const divider = document.createElement('div');
        divider.className = 'border-t border-dashed border-gray-300 my-2';
        container.appendChild(divider);

        const pId = base.p;
        const pitcher = pId ? getPlayerInfo(pId, pattern) : null;
        const pRow = document.createElement('div');
        pRow.className = 'flex items-center justify-between gap-2 bg-slate-100 border border-slate-200 rounded-lg p-2 text-xs';
        const pNumText = (pitcher && pitcher.number) ? `#${pitcher.number} ` : '';
        pRow.innerHTML = `
            <div class="flex items-center gap-2 min-w-0 flex-1">
                <span class="bg-slate-600 text-white font-bold rounded-full w-6 h-6 shrink-0 flex items-center justify-center text-[11px]">投</span>
                <span class="font-bold ${pitcher ? 'text-slate-800' : 'text-slate-400 italic'} truncate">${pitcher ? pNumText + escapeHTML(pitcher.name) : '（未配置）'}</span>
            </div>
            <span class="text-[10px] bg-slate-200 text-slate-700 font-bold px-2 py-0.5 rounded shrink-0 whitespace-nowrap">守備専任・打順外</span>
        `;
        container.appendChild(pRow);
    }
}

/**
 * 打順スワップハンドラー
 */
async function handleSwapBattingOrder(order, direction) {
    const currentPattern = getCurrentPattern();
    if (!currentPattern) return;
    
    if (!currentPattern.battingOrder) currentPattern.battingOrder = {};
    
    const targetOrder = direction === 'up' ? order - 1 : order + 1;
    
    const battingPositions = getBattingPositions(currentPattern.ruleMode || currentRuleMode, currentPattern.edhCount || currentEdhCount);
    const maxOrder = battingPositions.length;
    
    if (targetOrder < 1 || targetOrder > maxOrder) return;
    
    const playerA = currentPattern.battingOrder[order];
    const playerB = currentPattern.battingOrder[targetOrder];
    
    // スワップ実行
    if (playerA && playerB) {
        currentPattern.battingOrder[order] = playerB;
        currentPattern.battingOrder[targetOrder] = playerA;
    } else if (playerA) {
        currentPattern.battingOrder[targetOrder] = playerA;
        delete currentPattern.battingOrder[order];
    } else if (playerB) {
        currentPattern.battingOrder[order] = playerB;
        delete currentPattern.battingOrder[targetOrder];
    }
    
    await autoSavePattern(currentPattern);
    
    renderSimulator();
}

/**
 * 交代ルールの概要テキスト（守備番号・アナウンス調テキスト）を取得
 */
function getRuleSummaryText(rule, tempPositions, isHTML, pattern = null) {
    if (!rule) return { code: '', desc: '', fullDesc: '' };
    const pat = pattern || getCurrentPattern();
    const edhCount = (pat && pat.edhCount) || currentEdhCount;
    
    if (rule.type === 'sub') {
        const { outPlayerId, inPlayerId } = rule.details;
        const outPlayer = getPlayerInfo(outPlayerId, pat);
        const inPlayer = getPlayerInfo(inPlayerId, pat);
        
        const outName = outPlayer ? outPlayer.name : '不明';
        const inName = inPlayer ? inPlayer.name : '不明';
        
        // 元の守備位置を探す
        const posKey = Object.keys(tempPositions).find(k => tempPositions[k] === outPlayerId);
        const posNum = posKey ? getPositionNumber(posKey, edhCount) : '';
        const posLabel = posKey ? getPositionLabel(posKey, edhCount) : '選手';
        
        const code = posNum ? `交代 (${posNum})` : '交代';
        
        const desc = isHTML 
            ? `<span class="font-bold text-[#1E2B7A]">${escapeHTML(outName)}</span>に代わって<span class="font-bold text-[#1E2B7A]">${escapeHTML(inName)}</span>`
            : `${outName}に代わって${inName}`;
            
        const fullDesc = `${posLabel}の${outName}に代わりまして、${inName}が入ります。`;
        
        return { code, desc, fullDesc };
        
    } else if (rule.type === 'rotation') {
        const keys = rule.details.positions || [];
        const nums = keys.map(k => getPositionNumber(k, edhCount));
        const code = nums.join('-');
        
        const steps = [];
        for (let i = 0; i < keys.length - 1; i++) {
            const fromPos = keys[i];
            const toPos = keys[i + 1];
            const pId = tempPositions[fromPos];
            const player = getPlayerInfo(pId, pat);
            if (player) {
                const name = isHTML 
                    ? `<span class="font-bold text-[#1E2B7A]">${escapeHTML(player.name)}</span>` 
                    : player.name;
                steps.push(`${name}が${getPositionLabel(toPos, edhCount)}`);
            }
        }
        
        const desc = steps.join('、');
        const fullDesc = desc ? `${desc}へ。` : 'ポジション交代';
        
        return { code, desc, fullDesc };
        
    } else if (rule.type === 'swap') {
        const { pos1, pos2 } = rule.details;
        const pId1 = tempPositions[pos1];
        const pId2 = tempPositions[pos2];
        const player1 = getPlayerInfo(pId1, pat);
        const player2 = getPlayerInfo(pId2, pat);
        
        const num1 = getPositionNumber(pos1, edhCount);
        const num2 = getPositionNumber(pos2, edhCount);
        const label1 = getPositionLabel(pos1, edhCount);
        const label2 = getPositionLabel(pos2, edhCount);
        
        const name1 = player1 ? player1.name : '未配置';
        const name2 = player2 ? player2.name : '未配置';
        
        const code = `${num1}⇔${num2}`;
        const desc = isHTML
            ? `<span class="font-bold text-[#1E2B7A]">${escapeHTML(name1)}</span>と<span class="font-bold text-[#1E2B7A]">${escapeHTML(name2)}</span>の入れ替え`
            : `${name1}と${name2}の入れ替え`;
            
        const fullDesc = `${label1}の${name1}と${label2}の${name2}が入れ替わります。`;
        
        return { code, desc, fullDesc };
    }
    
    return { code: '', desc: '', fullDesc: '' };
}

/**
 * 交代定義リストの描画
 */
function renderSubRulesList(pattern) {
    const listEl = document.getElementById('sim-sub-rules-list');
    if (!listEl) return;
    
    listEl.innerHTML = '';
    const rules = pattern.customSubstitutions || [];
    
    if (rules.length === 0) {
        listEl.innerHTML = '<p class="text-xs text-gray-400 text-center py-4">登録された交代はありません。</p>';
        return;
    }
    
    const activePositions = getActivePositions(pattern.ruleMode || currentRuleMode, pattern.edhCount || currentEdhCount);
    let tempPositions = { ...(pattern.basePositions || {}) };
    
    rules.forEach(rule => {
        const title = getRuleSummaryText(rule, tempPositions, true, pattern);
        
        if (rule.active) {
            applySubstitutionRule(tempPositions, rule, activePositions);
        }
        
        const card = document.createElement('div');
        card.className = `sub-rule-card ${rule.active ? 'active' : ''}`;
        
        const nameDisplay = rule.name ? `<span class="text-[10px] font-bold text-[#1E2B7A] bg-[#EEF1FA] px-1.5 py-0.5 rounded leading-none inline-block mb-1 border border-[#C7D2FE]">${escapeHTML(rule.name)}</span>` : '';
        
        card.innerHTML = `
            <div class="flex items-center gap-2">
                <label class="sim-switch shrink-0">
                    <input type="checkbox" ${rule.active ? 'checked' : ''} data-rule-id="${rule.id}">
                    <span class="sim-slider"></span>
                </label>
                <div class="flex flex-col min-w-0">
                    ${nameDisplay}
                    <span class="text-xs font-bold text-gray-800">${escapeHTML(title.code)}</span>
                    <span class="text-[11px] text-gray-600 leading-tight">${title.desc}</span>
                </div>
            </div>
            <button type="button" class="text-gray-400 hover:text-red-500 font-bold text-sm px-2 py-1 transition btn-delete-rule shrink-0" data-rule-id="${rule.id}">×</button>
        `;
        
        card.querySelector('input[type="checkbox"]').addEventListener('change', (e) => {
            handleToggleSubRule(rule.id, e.target.checked);
        });
        
        card.querySelector('.btn-delete-rule').addEventListener('click', () => {
            handleDeleteSubRule(rule.id);
        });
        
        listEl.appendChild(card);
    });
}

/**
 * アナウンスログの描画
 */
function renderAnnouncementLogs(pattern) {
    const container = document.getElementById('sim-announcement-logs');
    if (!container) return;
    
    container.innerHTML = '';
    const activeRules = (pattern.customSubstitutions || []).filter(s => s.active);
    
    if (activeRules.length === 0) {
        container.innerHTML = '<p class="text-xs text-gray-400 text-center py-2">適用中の交代はありません（基本配置のままです）。</p>';
        return;
    }
    
    const activePositions = getActivePositions(pattern.ruleMode || currentRuleMode, pattern.edhCount || currentEdhCount);
    let tempPositions = { ...(pattern.basePositions || {}) };
    
    activeRules.forEach(rule => {
        const textObj = getRuleSummaryText(rule, tempPositions, false, pattern);
        applySubstitutionRule(tempPositions, rule, activePositions);
        
        const namePrefix = rule.name ? `【${escapeHTML(rule.name)}】` : '';
        const item = document.createElement('div');
        item.className = 'announcement-item';
        item.innerHTML = `
            <span class="bg-[#1E2B7A] text-white text-[10px] px-1.5 py-0.5 rounded font-mono ants-tabular shrink-0">${escapeHTML(textObj.code)}</span>
            <span class="text-xs font-semibold truncate text-[#1E2B7A]">${namePrefix}${escapeHTML(textObj.fullDesc)}</span>
        `;
        container.appendChild(item);
    });
}

/**
 * 交代ルート入力用クイックボタンを描画
 */
function renderRotationQuickButtons() {
    const container = document.getElementById('sim-rot-quick-buttons');
    const rotInput = document.getElementById('rot-input-text');
    if (!container || !rotInput) return;

    container.innerHTML = '';
    const activePositions = getActivePositions(currentRuleMode, currentEdhCount);

    activePositions.forEach(pos => {
        const num = getPositionNumber(pos, currentEdhCount);
        const shortLabel = POSITION_SHORT_LABELS[pos];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'px-2 py-1.5 min-h-[34px] text-xs font-bold bg-[#EEF1FA] hover:bg-[#E0E7FF] active:bg-[#C7D2FE] text-[#1E2B7A] border border-[#C7D2FE] rounded-lg transition-colors';
        btn.textContent = shortLabel ? `${num}${shortLabel}` : num;
        btn.addEventListener('click', () => {
            const cur = rotInput.value.trim();
            const token = (pos.startsWith('edh') && currentEdhCount === 1) ? 'EDH1' : num;
            rotInput.value = cur ? `${cur}-${token}` : token;
        });
        container.appendChild(btn);
    });

    const btnBack = document.createElement('button');
    btnBack.type = 'button';
    btnBack.className = 'px-2.5 py-1.5 min-h-[34px] text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-300 rounded-lg transition';
    btnBack.textContent = '⌫ 戻す';
    btnBack.addEventListener('click', () => {
        const parts = rotInput.value.trim().split('-').filter(Boolean);
        parts.pop();
        rotInput.value = parts.join('-');
    });
    container.appendChild(btnBack);

    const btnClear = document.createElement('button');
    btnClear.type = 'button';
    btnClear.className = 'px-2.5 py-1.5 min-h-[34px] text-xs font-bold bg-white hover:bg-red-50 text-red-600 border border-red-200 rounded-lg transition';
    btnClear.textContent = 'クリア';
    btnClear.addEventListener('click', () => {
        rotInput.value = '';
    });
    container.appendChild(btnClear);
}

// ==========================================
// 交代作成フォームのセレクトボックス初期化
// ==========================================
function initRuleFormSelects() {
    const currentPattern = getCurrentPattern();
    if (!currentPattern) return;
    
    const ruleMode = currentPattern.ruleMode || currentRuleMode;
    const edhCount = currentPattern.edhCount || currentEdhCount;
    const activePositions = getActivePositions(ruleMode, edhCount);
    
    const subPlayerOut = document.getElementById('sub-player-out');
    const subPlayerIn = document.getElementById('sub-player-in');
    
    const currentPositions = getPositionsToDraw(currentPattern);
    const assignedPlayerIds = new Set(Object.values(currentPositions).filter(Boolean));
    const retiredIds = getRetiredPlayerIds(currentPattern);
    
    if (subPlayerOut) {
        subPlayerOut.innerHTML = '';
        activePositions.forEach(pos => {
            const pId = currentPositions[pos];
            if (pId) {
                const name = getPlayerInfo(pId, currentPattern)?.name || '未配置';
                const opt = document.createElement('option');
                opt.value = pId;
                opt.textContent = `${name} (${getPositionLabel(pos, edhCount)})`;
                subPlayerOut.appendChild(opt);
            }
        });
    }
    
    if (subPlayerIn) {
        subPlayerIn.innerHTML = '';
        const teamPlayers = getPlayersForCurrentTeam();
        const availableIn = teamPlayers.filter(p => !assignedPlayerIds.has(p.id) && !retiredIds.has(p.id));
        
        if (availableIn.length === 0) {
            subPlayerIn.innerHTML = '<option value="">控え選手なし</option>';
        } else {
            availableIn.forEach(p => {
                const opt = document.createElement('option');
                opt.value = p.id;
                opt.textContent = p.name;
                subPlayerIn.appendChild(opt);
            });
        }
    }
    
    const rotInput = document.getElementById('rot-input-text');
    if (rotInput) {
        rotInput.value = '';
    }
    renderRotationQuickButtons();
}

// ==========================================
// 交代の適用・解除ロジック & 競合チェック
// ==========================================

async function handleToggleSubRule(ruleId, active) {
    const currentPattern = getCurrentPattern();
    if (!currentPattern) return;
    
    const rule = currentPattern.customSubstitutions.find(s => s.id === ruleId);
    if (!rule) return;
    
    if (active) {
        const conflict = checkSubstitutionConflict(rule, currentPattern);
        if (conflict) {
            alert(`適用エラー: 他の有効な交代と競合するため適用できません。\n理由: ${conflict}`);
            renderSimulator();
            return;
        }
    }
    
    rule.active = active;
    
    await autoSavePattern(currentPattern);
    
    initRuleFormSelects();
    renderSimulator();
}

/**
 * 競合検出
 */
function checkSubstitutionConflict(newRule, pattern) {
    // ユーザーが自由に重ね合わせの交代をシミュレーションできるように競合チェックを緩和（常に競合なしとする）
    return null;
}

/**
 * 交代ルールの新規作成
 */
async function handleCreateSubRule() {
    const currentPattern = getCurrentPattern();
    if (!currentPattern) return;
    
    const typeSelect = document.getElementById('rule-type-select');
    const type = typeSelect ? typeSelect.value : 'rotation';
    
    let details = {};
    
    if (type === 'sub') {
        const outPlayerId = document.getElementById('sub-player-out').value;
        const inPlayerId = document.getElementById('sub-player-in').value;
        
        if (!outPlayerId) {
            alert('退く選手を選択してください。');
            return;
        }
        if (!inPlayerId) {
            alert('入る控え選手を選択してください。');
            return;
        }
        
        details = { outPlayerId, inPlayerId };
    } else if (type === 'rotation') {
        const textInput = document.getElementById('rot-input-text');
        const text = textInput ? textInput.value.trim() : '';
        
        if (!text) {
            alert('交代ルートを入力してください（例: 1-3-1）。');
            return;
        }
        
        if (!/^[0-9a-zA-Z]+(-[0-9a-zA-Z]+)*$/.test(text)) {
            alert('入力形式が正しくありません。半角数字・英字とハイフンで入力してください（例: 1-3-1）。');
            return;
        }
        
        const nums = text.split('-').filter(Boolean);
        
        if (nums.length < 2) {
            alert('交代には最低2つのポジションが必要です（例: 1-3）。');
            return;
        }
        
        const ruleMode = currentPattern.ruleMode || currentRuleMode;
        const edhCount = currentPattern.edhCount || currentEdhCount;
        const activePositions = getActivePositions(ruleMode, edhCount);
        
        const rotPositions = [];
        for (const num of nums) {
            const posKey = parsePositionToken(num);
            if (!posKey) {
                alert(`無効なポジション番号「${num}」が含まれています。1〜9、DH、またはEDH1〜EDH${MAX_EDH_COUNT}を指定してください。`);
                return;
            }
            if (!activePositions.includes(posKey)) {
                alert(`ポジション「${num}」(${getPositionLabel(posKey, edhCount)})は、現在の試合形式（${getRuleModeLabel(ruleMode, edhCount)}）では使用できません。`);
                return;
            }
            rotPositions.push(posKey);
        }
        
        // 隣り合う同一ポジションの重複のみ禁止（循環や再移動は許可）
        for (let i = 0; i < rotPositions.length - 1; i++) {
            if (rotPositions[i] === rotPositions[i + 1]) {
                alert('隣り合うポジションに同じものを指定することはできません（例: 1-1-3 は不可）。');
                return;
            }
        }
        
        details = { positions: rotPositions };
    }
    
    const nameInput = document.getElementById('rule-name-input');
    const ruleName = nameInput ? nameInput.value.trim() : '';
    
    const newRule = {
        id: 'rule_' + Date.now(),
        name: ruleName,
        type: type,
        active: false,
        details: details
    };
    
    if (!currentPattern.customSubstitutions) {
        currentPattern.customSubstitutions = [];
    }
    
    currentPattern.customSubstitutions.push(newRule);
    
    await autoSavePattern(currentPattern);
    
    if (nameInput) nameInput.value = '';
    const rotTextInput = document.getElementById('rot-input-text');
    if (rotTextInput) rotTextInput.value = '';
    
    initRuleFormSelects();
    renderSimulator();
    switchTab('subrules');
}

/**
 * 交代ルールの削除
 */
async function handleDeleteSubRule(ruleId) {
    const currentPattern = getCurrentPattern();
    if (!currentPattern) return;
    
    currentPattern.customSubstitutions = currentPattern.customSubstitutions.filter(s => s.id !== ruleId);
    
    await autoSavePattern(currentPattern);
    
    initRuleFormSelects();
    renderSimulator();
}

// ==========================================
// タブ切り替え制御
// ==========================================
function switchTab(tabName) {
    activeTab = tabName;
    const tabSetup = document.getElementById('tab-btn-setup');
    const tabSubrules = document.getElementById('tab-btn-subrules');
    const panelSetup = document.getElementById('panel-setup');
    const panelSubrules = document.getElementById('panel-subrules');
    
    if (tabName === 'setup') {
        tabSetup.className = 'flex-1 py-2 px-3 text-center text-sm font-bold bg-[#1E2B7A] text-white transition-colors';
        tabSubrules.className = 'flex-1 py-2 px-3 text-center text-sm font-bold bg-white text-[#4B5565] border-l border-[#DCE3EE] hover:bg-[#F4F6FA] transition-colors';
        panelSetup.classList.remove('hidden');
        panelSubrules.classList.add('hidden');
    } else {
        tabSetup.className = 'flex-1 py-2 px-3 text-center text-sm font-bold bg-white text-[#4B5565] hover:bg-[#F4F6FA] transition-colors';
        tabSubrules.className = 'flex-1 py-2 px-3 text-center text-sm font-bold bg-[#1E2B7A] text-white border-l border-[#DCE3EE] transition-colors';
        panelSetup.classList.add('hidden');
        panelSubrules.classList.remove('hidden');
    }
}

// ==========================================
// スタメン基本配置設定の D&D / タップロジック
// ==========================================

function handleDragStart(e) {
    const playerId = e.currentTarget.getAttribute('data-player-id');
    e.dataTransfer.setData('text/plain', playerId);
    
    let source = 'bench';
    if (e.currentTarget.parentNode.id === 'sim-players-list') {
        source = 'players-list';
    }
    e.dataTransfer.setData('source-pos', source);
}

function handleDragOver(e) {
    e.preventDefault();
    e.currentTarget.classList.add('drag-over');
}

function handleDragLeave(e) {
    e.currentTarget.classList.remove('drag-over');
}

function handleDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    
    const playerId = e.dataTransfer.getData('text/plain');
    const targetPos = e.currentTarget.getAttribute('data-position');
    
    if (!playerId || !targetPos) return;
    
    assignPlayerToMasterPosition(playerId, targetPos);
}

/**
 * 選手を基本配置（スタメン）に登録する
 */
async function assignPlayerToMasterPosition(playerId, targetPos) {
    const currentPattern = getCurrentPattern();
    if (!currentPattern) return;
    
    if (!currentPattern.basePositions) currentPattern.basePositions = {};

    const activePositions = getActivePositions(currentPattern.ruleMode || currentRuleMode, currentPattern.edhCount || currentEdhCount);
    
    let currentPosOfPlayer = null;
    Object.keys(currentPattern.basePositions).forEach(pos => {
        if (currentPattern.basePositions[pos] === playerId) {
            if (activePositions.includes(pos)) {
                currentPosOfPlayer = pos;
            } else {
                delete currentPattern.basePositions[pos];
            }
        }
    });
    
    const previousPlayerAtTarget = currentPattern.basePositions[targetPos];
    
    if (currentPosOfPlayer) {
        currentPattern.basePositions[currentPosOfPlayer] = previousPlayerAtTarget || null;
        currentPattern.basePositions[targetPos] = playerId;
    } else {
        currentPattern.basePositions[targetPos] = playerId;
    }
    
    // 打順の同期
    assignDefaultBattingOrder(currentPattern);
    
    await autoSavePattern(currentPattern);
    
    selectedPlayerId = null;
    selectedSourcePos = null;
    
    initRuleFormSelects();
    renderSimulator();
}

/**
 * タップ選択時の処理
 */
function handleSelectPlayer(playerId, source) {
    if (selectedPlayerId === playerId && selectedSourcePos === source) {
        selectedPlayerId = null;
        selectedSourcePos = null;
    } else {
        selectedPlayerId = playerId;
        selectedSourcePos = source;
    }
    renderSimulator();
}

/**
 * 基本配置のグラウンド枠／DH・EDH枠タップ処理
 */
async function handleFieldSlotClick(clickedPos) {
    const currentPattern = getCurrentPattern();
    if (!currentPattern) return;
    
    if (!currentPattern.basePositions) currentPattern.basePositions = {};
    
    const playerAtSlot = currentPattern.basePositions[clickedPos];
    
    if (selectedPlayerId) {
        if (selectedSourcePos !== 'players-list' && selectedSourcePos !== 'bench') {
            if (selectedSourcePos === clickedPos) {
                selectedPlayerId = null;
                selectedSourcePos = null;
                renderSimulator();
                return;
            }
            const playerAtSource = currentPattern.basePositions[selectedSourcePos];
            
            currentPattern.basePositions[selectedSourcePos] = playerAtSlot || null;
            currentPattern.basePositions[clickedPos] = playerAtSource;
            
            // 打順の同期
            assignDefaultBattingOrder(currentPattern);
            
            await autoSavePattern(currentPattern);
            
            selectedPlayerId = null;
            selectedSourcePos = null;
            initRuleFormSelects();
            renderSimulator();
            showToast('ポジションを入れ替えました');
        } else {
            await assignPlayerToMasterPosition(selectedPlayerId, clickedPos);
            showToast(`${getPositionLabel(clickedPos)}に配置しました`);
        }
    } else {
        openPositionPicker(clickedPos);
    }
}

/**
 * ポジション選手選択ボトムシート／モーダルを開く
 */
function openPositionPicker(pos) {
    const currentPattern = getCurrentPattern();
    if (!currentPattern) return;

    const modal = document.getElementById('sim-position-picker-modal');
    if (!modal) return;

    pickerTargetPos = pos;
    const ruleMode = currentPattern.ruleMode || currentRuleMode;
    const edhCount = currentPattern.edhCount || currentEdhCount;
    const activePositions = getActivePositions(ruleMode, edhCount);
    const base = currentPattern.basePositions || {};
    const currentBasePlayerId = base[pos] || null;

    const titleEl = document.getElementById('picker-title');
    if (titleEl) {
        titleEl.textContent = `${getPositionLabel(pos, edhCount)} (${getPositionNumber(pos, edhCount)}) の選手を選択`;
    }

    const subWarning = document.getElementById('picker-sub-warning');
    const hasActiveSub = (currentPattern.customSubstitutions || []).some(s => s.active);
    if (subWarning) {
        if (hasActiveSub) subWarning.classList.remove('hidden');
        else subWarning.classList.add('hidden');
    }

    const currentArea = document.getElementById('picker-current-area');
    const currentPlayerEl = document.getElementById('picker-current-player');
    if (currentArea && currentPlayerEl) {
        if (currentBasePlayerId) {
            const info = getPlayerInfo(currentBasePlayerId, currentPattern);
            const numLabel = (info && info.number) ? `#${info.number} ` : '';
            currentPlayerEl.textContent = info ? `${numLabel}${info.name}` : '未配置選手';
            currentArea.classList.remove('hidden');
        } else {
            currentArea.classList.add('hidden');
            currentPlayerEl.textContent = '';
        }
    }

    // 現在基本配置でどこかに配置されている選手ID集合
    const baseAssignedIds = new Set();
    activePositions.forEach(k => {
        if (base[k]) baseAssignedIds.add(base[k]);
    });

    const teamPlayers = getPlayersForCurrentTeam();
    const benchListEl = document.getElementById('picker-bench-list');
    if (benchListEl) {
        benchListEl.innerHTML = '';
        const benchPlayers = teamPlayers.filter(p => !baseAssignedIds.has(p.id));
        if (benchPlayers.length === 0) {
            benchListEl.innerHTML = '<p class="col-span-2 text-xs text-gray-400 py-1">控え選手はいません。</p>';
        } else {
            benchPlayers.forEach(player => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'min-h-[44px] px-2.5 py-2 rounded-lg border border-[#C7D2FE] bg-[#EEF1FA] hover:bg-[#E0E7FF] active:bg-[#C7D2FE]/70 text-[#1E2B7A] font-bold text-xs sm:text-sm text-left transition-colors flex items-center gap-1.5 truncate';
                const numLabel = player.number ? `#${player.number}` : '';
                btn.innerHTML = `${numLabel ? `<span class="text-[11px] text-[#4B5565] ants-tabular shrink-0">${escapeHTML(numLabel)}</span>` : ''}<span class="truncate">${escapeHTML(player.name)}</span>`;
                btn.addEventListener('click', async () => {
                    const target = pickerTargetPos;
                    closePositionPicker();
                    if (!target) return;
                    await assignPlayerToMasterPosition(player.id, target);
                    showToast(`${player.name}を${getPositionLabel(target, edhCount)}に配置しました`);
                });
                benchListEl.appendChild(btn);
            });
        }
    }

    const assignedListEl = document.getElementById('picker-assigned-list');
    if (assignedListEl) {
        assignedListEl.innerHTML = '';
        const otherEntries = [];
        activePositions.forEach(k => {
            if (k !== pos && base[k]) {
                const pInfo = getPlayerInfo(base[k], currentPattern);
                otherEntries.push({ posKey: k, playerId: base[k], info: pInfo });
            }
        });
        if (otherEntries.length === 0) {
            assignedListEl.innerHTML = '<p class="col-span-2 text-xs text-gray-400 py-1">入れ替え可能な配置済み選手はいません。</p>';
        } else {
            otherEntries.forEach(entry => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'min-h-[44px] px-2.5 py-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 active:bg-gray-100 text-gray-800 font-bold text-xs text-left transition flex items-center justify-between gap-1';
                const numLabel = (entry.info && entry.info.number) ? `#${entry.info.number} ` : '';
                const nameText = entry.info ? entry.info.name : '未配置選手';
                const posLabel = getPositionLabel(entry.posKey, edhCount);
                btn.innerHTML = `
                    <span class="truncate">${escapeHTML(numLabel + nameText)}</span>
                    <span class="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded shrink-0 whitespace-nowrap">${escapeHTML(posLabel)}</span>
                `;
                btn.addEventListener('click', async () => {
                    const target = pickerTargetPos;
                    closePositionPicker();
                    if (!target) return;
                    await assignPlayerToMasterPosition(entry.playerId, target);
                    showToast(`${getPositionLabel(target, edhCount)}と${posLabel}を入れ替えました`);
                });
                assignedListEl.appendChild(btn);
            });
        }
    }

    modal.classList.remove('hidden');
}

function closePositionPicker() {
    const modal = document.getElementById('sim-position-picker-modal');
    if (modal) modal.classList.add('hidden');
    pickerTargetPos = null;
}

/**
 * 基本配置から選手を外す
 */
async function removePlayerFromMasterPosition(pos) {
    const currentPattern = getCurrentPattern();
    if (!currentPattern) return;
    
    if (!currentPattern.basePositions) currentPattern.basePositions = {};
    
    currentPattern.basePositions[pos] = null;
    
    // 打順の同期
    assignDefaultBattingOrder(currentPattern);
    
    await autoSavePattern(currentPattern);
    
    selectedPlayerId = null;
    selectedSourcePos = null;
    
    initRuleFormSelects();
    renderSimulator();
}

// ==========================================
// チーム管理 (追加・編集・削除・切り替え)
// ==========================================

async function handleAddTeam() {
    const name = prompt('新しいチーム名を入力してください:\n(例: ありんこアントス (B軍), ジュニア選抜など)');
    if (!name || !name.trim()) return;
    
    const trimmedName = name.trim();
    if (teams.some(t => t.name === trimmedName)) {
        alert('同じ名前のチームが既に存在します。');
        return;
    }
    
    const newTeam = {
        id: 'team_' + Date.now(),
        name: trimmedName
    };
    
    teams.push(newTeam);
    currentTeamId = newTeam.id;
    
    await syncTeamsToDB();
    renderTeamSelect();
    renderSimulator();
}

async function handleEditTeam() {
    const currentTeam = getCurrentTeam();
    const newName = prompt('チーム名を変更してください:', currentTeam.name);
    if (!newName || !newName.trim()) return;
    
    const trimmedName = newName.trim();
    if (trimmedName === currentTeam.name) return;
    
    if (teams.some(t => t.id !== currentTeam.id && t.name === trimmedName)) {
        alert('同じ名前のチームが既に存在します。');
        return;
    }
    
    currentTeam.name = trimmedName;
    await syncTeamsToDB();
    renderTeamSelect();
    updatePatternSelectOptions();
    renderSimulator();
}

async function handleDeleteTeam() {
    if (teams.length <= 1) {
        alert('登録チームが1つのみのため、削除できません。');
        return;
    }
    
    const currentTeam = getCurrentTeam();
    const teamPlayers = getPlayersForCurrentTeam();
    
    let confirmMsg = `チーム「${currentTeam.name}」を削除しますか？`;
    if (teamPlayers.length > 0) {
        confirmMsg += `\n※このチームに登録されている ${teamPlayers.length} 名の選手データも削除されます。`;
    }
    
    if (!confirm(confirmMsg)) return;
    
    // チームの選手も削除
    const deletePlayerIds = new Set(teamPlayers.map(p => p.id));
    players = players.filter(p => !deletePlayerIds.has(p.id));
    
    for (const p of teamPlayers) {
        await syncPlayerToDB(p, true);
    }
    
    teams = teams.filter(t => t.id !== currentTeam.id);
    currentTeamId = teams[0].id;
    
    await syncTeamsToDB();
    renderTeamSelect();
    renderSimulator();
}

function handleTeamSelectChange(e) {
    currentTeamId = e.target.value;
    const label = document.getElementById('sim-current-team-label');
    const currentTeam = getCurrentTeam();
    if (label) label.textContent = `[${currentTeam.name}]`;
    
    selectedPlayerId = null;
    selectedSourcePos = null;
    initRuleFormSelects();
    renderSimulator();
}

// ==========================================
// テンプレート（初期パターン）管理
// ==========================================

async function handleSaveAsTemplate() {
    const currentPattern = getCurrentPattern();
    if (!currentPattern) return;
    
    const defaultName = (currentPattern.name ? `${currentPattern.name}の基本形` : '基本配置パターン');
    const name = prompt('初期パターン（テンプレート）の登録名を入力してください:\n(例: A軍 守備基本形、DH基本配置、EDH11人打ちなど)', defaultName);
    if (!name || !name.trim()) return;
    
    const trimmedName = name.trim();
    const newTmpl = {
        id: 'tmpl_' + Date.now(),
        name: trimmedName,
        ruleMode: currentRuleMode,
        edhCount: currentEdhCount,
        mode: getLegacyModeNumber(currentRuleMode, currentEdhCount),
        basePositions: JSON.parse(JSON.stringify(currentPattern.basePositions || {})),
        battingOrder: JSON.parse(JSON.stringify(currentPattern.battingOrder || {}))
    };
    
    templates.push(newTmpl);
    await syncTemplatesToDB();
    renderTemplateSelects();
    showToast(`初期パターン「${trimmedName}」を登録しました`);
}

async function handleApplyTemplate(templateId) {
    if (!templateId) return;
    const tmpl = templates.find(t => t.id === templateId);
    if (!tmpl) return;
    
    if (!confirm(`初期パターン「${tmpl.name}」を現在のグラウンドに適用しますか？\n（現在のスタメン配置・打順が上書きされます）`)) {
        const select = document.getElementById('sim-template-select-inline');
        if (select) select.value = '';
        return;
    }
    
    const currentPattern = getCurrentPattern();
    if (currentPattern) {
        currentPattern.basePositions = JSON.parse(JSON.stringify(tmpl.basePositions || {}));
        currentPattern.battingOrder = JSON.parse(JSON.stringify(tmpl.battingOrder || {}));
        if (tmpl.ruleMode === 'normal' || tmpl.ruleMode === 'dh' || tmpl.ruleMode === 'edh') {
            currentRuleMode = tmpl.ruleMode;
        } else if (tmpl.mode === 10) {
            currentRuleMode = 'dh';
        } else {
            currentRuleMode = 'normal';
        }
        currentEdhCount = clampEdhCount(tmpl.edhCount || 1);
        currentPattern.ruleMode = currentRuleMode;
        currentPattern.edhCount = currentEdhCount;
        currentPattern.mode = getLegacyModeNumber(currentRuleMode, currentEdhCount);
        simulatorMode = currentPattern.mode;
        sanitizePattern(currentPattern);
        currentRuleMode = currentPattern.ruleMode;
        currentEdhCount = currentPattern.edhCount;
        simulatorMode = currentPattern.mode;
        assignDefaultBattingOrder(currentPattern);
        updateModeUI();
        await autoSavePattern(currentPattern);
    }
    
    const select = document.getElementById('sim-template-select-inline');
    if (select) select.value = '';
    
    initRuleFormSelects();
    renderSimulator();
    showToast(`初期パターン「${tmpl.name}」を適用しました`);
}

async function handleDeleteTemplate() {
    const select = document.getElementById('sim-template-select-inline');
    const templateId = select ? select.value : '';
    if (!templateId) {
        alert('削除したい初期パターンを選択してください。');
        return;
    }
    
    const tmpl = templates.find(t => t.id === templateId);
    if (!tmpl) return;
    
    if (!confirm(`初期パターン「${tmpl.name}」を削除しますか？`)) return;
    
    templates = templates.filter(t => t.id !== templateId);
    await syncTemplatesToDB();
    renderTemplateSelects();
    showToast(`初期パターン「${tmpl.name}」を削除しました`);
}

// ==========================================
// 新規シミュレーション作成モーダル
// ==========================================

function handleOpenNewSimModal() {
    const modal = document.getElementById('sim-new-modal');
    if (!modal) return;
    
    renderTeamSelect();
    renderTemplateSelects();
    
    const nameInput = document.getElementById('new-sim-name');
    if (nameInput) {
        const today = new Date();
        const dateStr = `${today.getFullYear()}/${String(today.getMonth() + 1).padStart(2, '0')}/${String(today.getDate()).padStart(2, '0')}`;
        nameInput.value = `${dateStr} 練習試合`;
    }
    
    const teamSelect = document.getElementById('new-sim-team');
    if (teamSelect) teamSelect.value = currentTeamId;
    
    const templateSelect = document.getElementById('new-sim-template');
    if (templateSelect) templateSelect.value = '';
    
    const modeRadio = document.querySelector(`input[name="new-sim-dh-mode"][value="${currentRuleMode}"]`);
    if (modeRadio) modeRadio.checked = true;

    const edhWrap = document.getElementById('new-sim-edh-count-wrap');
    const edhInput = document.getElementById('new-sim-edh-count');
    if (edhInput) edhInput.value = String(clampEdhCount(currentEdhCount));
    if (edhWrap) {
        if (currentRuleMode === 'edh') edhWrap.classList.remove('hidden');
        else edhWrap.classList.add('hidden');
    }
    
    modal.classList.remove('hidden');
}

function handleCloseNewSimModal() {
    const modal = document.getElementById('sim-new-modal');
    if (modal) modal.classList.add('hidden');
}

async function handleCreateNewSim() {
    const nameInput = document.getElementById('new-sim-name');
    const teamSelect = document.getElementById('new-sim-team');
    const templateSelect = document.getElementById('new-sim-template');
    const modeRadio = document.querySelector('input[name="new-sim-dh-mode"]:checked');
    const edhInput = document.getElementById('new-sim-edh-count');
    
    const name = nameInput ? nameInput.value.trim() : '';
    const teamId = teamSelect ? teamSelect.value : currentTeamId;
    const templateId = templateSelect ? templateSelect.value : null;
    const ruleMode = modeRadio ? modeRadio.value : 'normal';
    const edhCount = edhInput ? clampEdhCount(edhInput.value) : 1;
    
    if (!name) {
        alert('シミュレーションデータ名を入力してください。');
        return;
    }
    
    await createNewPattern(name, teamId, templateId, ruleMode, edhCount);
    handleCloseNewSimModal();
    initRuleFormSelects();
    renderSimulator();
    showToast(`「${name}」を作成しました`);
}

// ==========================================
// 選手管理 (登録・削除)
// ==========================================

async function handleAddPlayer() {
    const input = document.getElementById('sim-new-player-input');
    const numberInput = document.getElementById('sim-new-player-number');
    if (!input) return;
    
    const name = input.value.trim();
    const number = numberInput ? numberInput.value.trim() : '';
    if (!name) return;
    
    const teamPlayers = getPlayersForCurrentTeam();
    if (teamPlayers.some(p => p.name === name)) {
        alert('このチームには同じフルネームの選手が既に登録されています。');
        return;
    }
    
    const newPlayer = {
        id: 'p_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
        name: name,
        number: number,
        teamId: currentTeamId
    };
    
    players.push(newPlayer);
    await syncPlayerToDB(newPlayer);
    
    input.value = '';
    if (numberInput) numberInput.value = '';
    
    initRuleFormSelects();
    renderSimulator();
}

/**
 * 選手情報編集モーダルのオープン
 */
function handleOpenEditPlayerModal(playerId) {
    const player = players.find(p => p.id === playerId);
    if (!player) return;

    const modal = document.getElementById('sim-edit-player-modal');
    const idInput = document.getElementById('edit-player-id');
    const nameInput = document.getElementById('edit-player-name');
    const numInput = document.getElementById('edit-player-number');

    if (idInput) idInput.value = player.id;
    if (nameInput) nameInput.value = player.name;
    if (numInput) numInput.value = player.number || '';

    if (modal) modal.classList.remove('hidden');
    if (nameInput) {
        nameInput.focus();
        nameInput.select();
    }
}

/**
 * 選手情報編集モーダルのクローズ
 */
function handleCloseEditPlayerModal() {
    const modal = document.getElementById('sim-edit-player-modal');
    if (modal) modal.classList.add('hidden');
}

/**
 * 選手情報の変更（氏名・背番号）保存処理
 */
async function handleSaveEditPlayer() {
    const idInput = document.getElementById('edit-player-id');
    const nameInput = document.getElementById('edit-player-name');
    const numInput = document.getElementById('edit-player-number');

    const playerId = idInput ? idInput.value : '';
    const name = nameInput ? nameInput.value.trim() : '';
    const number = numInput ? numInput.value.trim() : '';

    if (!playerId) return;
    if (!name) {
        alert('選手フルネームを入力してください。');
        return;
    }

    const player = players.find(p => p.id === playerId);
    if (!player) return;

    // 同チーム内の他選手との重複チェック（自分自身は除く）
    const teamPlayers = getPlayersForCurrentTeam();
    if (teamPlayers.some(p => p.id !== playerId && p.name === name)) {
        alert('このチームには同じフルネームの別の選手が既に登録されています。');
        return;
    }

    player.name = name;
    player.number = number;

    await syncPlayerToDB(player);

    handleCloseEditPlayerModal();
    initRuleFormSelects();
    renderSimulator();
}

/**
 * 配置データ内の選手生データ（氏名・背番号）をマスターの最新情報で上書き更新する
 */
async function handleRefreshPlayerSnapshots() {
    const currentPattern = getCurrentPattern();
    if (!currentPattern) {
        alert('配置データが選択されていません。');
        return;
    }

    // マスターの最新情報でスナップショットを強制上書き
    currentPattern.playerSnapshots = buildPlayerSnapshots(currentPattern, true);
    if (!currentPattern.headerInfo) currentPattern.headerInfo = {};
    currentPattern.headerInfo.playerSnapshots = currentPattern.playerSnapshots;

    await autoSavePattern(currentPattern);
    initRuleFormSelects();
    renderSimulator();

    alert(`配置データ「${currentPattern.name || '現在のデータ'}」の選手情報（氏名・背番号）をマスターの最新データで上書き更新しました。`);
}

async function handleDeletePlayer(playerId) {
    const player = players.find(p => p.id === playerId);
    if (!player) return;
    
    if (!confirm(`選手「${player.name}」を削除しますか？\n（データベースの全データ配置・交代設定からも削除されます）`)) {
        return;
    }
    
    players = players.filter(p => p.id !== playerId);
    await syncPlayerToDB(player, true);
    
    for (const pat of patterns) {
        let changed = false;
        if (!pat.basePositions) pat.basePositions = {};
        
        Object.keys(pat.basePositions).forEach(pos => {
            if (pat.basePositions[pos] === playerId) {
                pat.basePositions[pos] = null;
                changed = true;
            }
        });
        
        if (pat.battingOrder) {
            Object.keys(pat.battingOrder).forEach(ord => {
                if (pat.battingOrder[ord] === playerId) {
                    delete pat.battingOrder[ord];
                    changed = true;
                }
            });
        }
        
        if (pat.customSubstitutions) {
            const beforeCount = pat.customSubstitutions.length;
            pat.customSubstitutions = pat.customSubstitutions.filter(rule => {
                if (rule.type === 'sub') {
                    return rule.details.outPlayerId !== playerId && rule.details.inPlayerId !== playerId;
                }
                return true;
            });
            if (pat.customSubstitutions.length !== beforeCount) {
                changed = true;
            }
        }
        
        if (changed) {
            await autoSavePattern(pat);
        }
    }
    
    if (selectedPlayerId === playerId) {
        selectedPlayerId = null;
        selectedSourcePos = null;
    }
    
    initRuleFormSelects();
    renderSimulator();
}

// ==========================================
// 保存データの読み込み・保存・削除
// ==========================================

/**
 * 保存データの名称変更モーダルを開く
 */
function handleOpenRenamePatternModal() {
    const currentPattern = getCurrentPattern();
    if (!currentPattern || !currentPattern.id) {
        showToast('名称変更する保存データが選択されていません。', true);
        return;
    }

    const modal = document.getElementById('sim-rename-pattern-modal');
    const input = document.getElementById('rename-pattern-input');
    if (input) {
        input.value = currentPattern.name || '';
    }
    if (modal) {
        modal.classList.remove('hidden');
    }
    if (input) {
        input.focus();
        input.select();
    }
}

function handleCloseRenamePatternModal() {
    const modal = document.getElementById('sim-rename-pattern-modal');
    if (modal) modal.classList.add('hidden');
}

async function handleSaveRenamePattern() {
    const currentPattern = getCurrentPattern();
    if (!currentPattern || !currentPattern.id) {
        handleCloseRenamePatternModal();
        return;
    }

    const input = document.getElementById('rename-pattern-input');
    const newName = input ? input.value.trim() : '';
    if (!newName) {
        alert('保存データ名を入力してください。');
        return;
    }

    if (newName === currentPattern.name) {
        handleCloseRenamePatternModal();
        return;
    }

    const oldName = currentPattern.name;
    const oldUpdatedAt = currentPattern.updated_at;
    currentPattern.name = newName;
    currentPattern.updated_at = new Date().toISOString();

    const err = await syncPatternToDB(currentPattern);
    if (err) {
        currentPattern.name = oldName;
        currentPattern.updated_at = oldUpdatedAt;
        alert(`名称変更の保存に失敗しました。\nエラー詳細: ${err.message || err}`);
        return;
    }

    updatePatternSelectOptions();
    const select = document.getElementById('sim-pattern-select');
    if (select) select.value = currentPattern.id;

    handleCloseRenamePatternModal();
    showToast(`名称を「${newName}」に変更しました`);
}

async function handleSavePattern() {
    const selectEl = document.getElementById('sim-pattern-select');
    if (!selectEl) return;
    const selectedId = selectEl.value;
    
    let isOverwrite = false;
    let targetIdToOverwrite = null;
    let nameToSave = '';
    
    const currentPattern = getCurrentPattern();
    
    if (selectedId) {
        const existingPat = patterns.find(p => p.id === selectedId);
        const targetDisplayName = existingPat ? existingPat.name : (currentPattern ? currentPattern.name : '');
        const confirmOverwrite = confirm(`現在「${targetDisplayName}」が選択されています。\nこのデータに上書き保存しますか？\n（「キャンセル」を選ぶと新規保存になります）`);
        
        if (confirmOverwrite) {
            isOverwrite = true;
            nameToSave = targetDisplayName;
            targetIdToOverwrite = selectedId;
        }
    }
    
    if (!isOverwrite) {
        const defaultName = currentPattern ? currentPattern.name : '新規配置データ';
        const promptName = prompt("保存名を入力してください：", defaultName);
        if (!promptName) return; // キャンセルされた場合は何もしない
        nameToSave = promptName.trim();
        if (!nameToSave) {
            alert('有効な保存名を入力してください。');
            return;
        }
    }
    
    try {
        if (isOverwrite && targetIdToOverwrite) {
            if (currentPattern) {
                currentPattern.name = nameToSave;
                currentPattern.teamId = currentTeamId;
                currentPattern.ruleMode = currentRuleMode;
                currentPattern.edhCount = currentEdhCount;
                currentPattern.mode = getLegacyModeNumber(currentRuleMode, currentEdhCount);
                currentPattern.updated_at = new Date().toISOString();
                const err = await syncPatternToDB(currentPattern);
                if (err) throw err;

                // 上書きしたパターンを最新データとして先頭に移動
                const idx = patterns.findIndex(p => p.id === currentPattern.id);
                if (idx > 0) {
                    patterns.splice(idx, 1);
                    patterns.unshift(currentPattern);
                }

                showToast(`データ「${nameToSave}」を上書き保存しました`);
            }
        } else {
            const id = 'pat_' + Date.now();
            const currentTeam = getCurrentTeam();
            const nowIso = new Date().toISOString();
            const newPat = sanitizePattern({
                id: id,
                name: nameToSave,
                teamId: currentTeamId,
                ruleMode: currentRuleMode,
                edhCount: currentEdhCount,
                mode: getLegacyModeNumber(currentRuleMode, currentEdhCount),
                created_at: nowIso,
                updated_at: nowIso,
                basePositions: currentPattern ? { ...(currentPattern.basePositions || {}) } : {},
                customSubstitutions: currentPattern ? JSON.parse(JSON.stringify(currentPattern.customSubstitutions || [])) : [],
                battingOrder: currentPattern ? { ...(currentPattern.battingOrder || {}) } : {},
                playerSnapshots: currentPattern && currentPattern.playerSnapshots 
                    ? { ...currentPattern.playerSnapshots } 
                    : buildPlayerSnapshots(currentPattern),
                headerInfo: currentPattern ? JSON.parse(JSON.stringify(currentPattern.headerInfo || {})) : {
                    date: '',
                    tournament: '',
                    teamHome: currentTeam.name || 'ありんこアントス',
                    teamVisitor: '',
                    manager: '',
                    captain: '',
                    scorer: '',
                    stadium: '',
                    time: ''
                }
            });
            
            patterns.unshift(newPat);
            currentPatternId = id;
            
            const err = await syncPatternToDB(newPat);
            if (err) throw err;
            showToast(`データ「${nameToSave}」を保存しました`);
        }
        
        updatePatternSelectOptions();
        
        const newSelect = document.getElementById('sim-pattern-select');
        if (newSelect) newSelect.value = currentPatternId;
        
        renderSimulator();
    } catch (err) {
        console.error('Save pattern error:', err);
        alert(`保存に失敗しました。\nエラー詳細: ${err.message || err}`);
    }
}

async function handleDeletePattern() {
    const currentPattern = getCurrentPattern();
    if (!currentPattern || !currentPattern.id) {
        alert('削除する配置データが選択されていません。');
        return;
    }
    
    if (!confirm(`配置データ「${currentPattern.name}」を削除しますか？\n（データベースから削除されます）`)) {
        return;
    }
    
    patterns = patterns.filter(p => p.id !== currentPatternId);
    
    const err = await syncPatternToDB(currentPattern, true);
    
    if (patterns.length > 0) {
        currentPatternId = patterns[0].id;
        const nextPat = patterns[0];
        currentRuleMode = nextPat.ruleMode || 'normal';
        currentEdhCount = clampEdhCount(nextPat.edhCount || 1);
        simulatorMode = getLegacyModeNumber(currentRuleMode, currentEdhCount);
        if (nextPat.teamId && teams.some(t => t.id === nextPat.teamId)) {
            currentTeamId = nextPat.teamId;
            renderTeamSelect();
        }
    } else {
        currentPatternId = '';
        tempPattern = null;
        currentRuleMode = 'normal';
        currentEdhCount = 1;
        simulatorMode = 9;
    }
    
    updatePatternSelectOptions();
    
    if (err) {
        alert(`データ「${currentPattern.name}」のデータベースからの削除に失敗しました。\nエラー詳細: ${err.message || err}`);
    } else {
        showToast(`データ「${currentPattern.name}」を削除しました`);
    }
    
    selectedPlayerId = null;
    selectedSourcePos = null;
    
    updateModeUI();
    initRuleFormSelects();
    renderSimulator();
}

async function handlePatternSelectChange(e) {
    const targetId = e.target.value;
    
    if (!targetId) {
        currentPatternId = '';
        tempPattern = null; // リセットして新規作成状態にする
        selectedPlayerId = null;
        selectedSourcePos = null;
        initRuleFormSelects();
        renderSimulator();
    } else {
        currentPatternId = targetId;
        const pattern = getCurrentPattern();
        if (pattern) {
            currentRuleMode = pattern.ruleMode || 'normal';
            currentEdhCount = clampEdhCount(pattern.edhCount || 1);
            simulatorMode = getLegacyModeNumber(currentRuleMode, currentEdhCount);
            if (pattern.teamId && teams.some(t => t.id === pattern.teamId)) {
                currentTeamId = pattern.teamId;
                renderTeamSelect();
            }
        }
        selectedPlayerId = null;
        selectedSourcePos = null;
        
        updateModeUI();
        initRuleFormSelects();
        renderSimulator();
    }
}

// ==========================================
// メンバー表テキスト生成＆モーダル制御
// ==========================================
function handleExportMemberTable() {
    const currentPattern = getCurrentPattern();
    if (!currentPattern) return;
    
    const drawPositions = getPositionsToDraw(currentPattern);
    const retiredPlayerIds = getRetiredPlayerIds(currentPattern);
    
    // モーダル入力欄の初期化（headerInfo から復元）
    const info = currentPattern.headerInfo || {};
    document.getElementById('member-input-date').value = info.date || '';
    document.getElementById('member-input-tournament').value = info.tournament || '';
    document.getElementById('member-input-team-home').value = info.teamHome || 'ありんこアントス';
    document.getElementById('member-input-team-visitor').value = info.teamVisitor || '';
    document.getElementById('member-input-manager').value = info.manager || '';
    document.getElementById('member-input-captain').value = info.captain || '';
    document.getElementById('member-input-scorer').value = info.scorer || '';
    document.getElementById('member-input-stadium').value = info.stadium || '';
    document.getElementById('member-input-time').value = info.time || '';
    
    // コピー用のテキストエリア生成
    updateMemberTextarea(currentPattern, drawPositions, retiredPlayerIds);
    
    const modal = document.getElementById('sim-member-modal');
    if (modal) {
        modal.classList.remove('hidden');
    }
}

/**
 * 試合詳細変更の監視と自動DB保存
 */
function handleHeaderInfoChange() {
    const currentPattern = getCurrentPattern();
    if (!currentPattern) return;
    
    if (!currentPattern.headerInfo) currentPattern.headerInfo = {};
    
    currentPattern.headerInfo.date = document.getElementById('member-input-date').value.trim();
    currentPattern.headerInfo.tournament = document.getElementById('member-input-tournament').value.trim();
    currentPattern.headerInfo.teamHome = document.getElementById('member-input-team-home').value.trim();
    currentPattern.headerInfo.teamVisitor = document.getElementById('member-input-team-visitor').value.trim();
    currentPattern.headerInfo.manager = document.getElementById('member-input-manager').value.trim();
    currentPattern.headerInfo.captain = document.getElementById('member-input-captain').value.trim();
    currentPattern.headerInfo.scorer = document.getElementById('member-input-scorer').value.trim();
    currentPattern.headerInfo.stadium = document.getElementById('member-input-stadium').value.trim();
    currentPattern.headerInfo.time = document.getElementById('member-input-time').value.trim();
    
    // 保存
    autoSavePattern(currentPattern);
    
    // テキストエリア更新
    const drawPositions = getPositionsToDraw(currentPattern);
    const retiredPlayerIds = getRetiredPlayerIds(currentPattern);
    updateMemberTextarea(currentPattern, drawPositions, retiredPlayerIds);
}

function updateMemberTextarea(currentPattern, drawPositions, retiredPlayerIds) {
    const ruleMode = currentPattern.ruleMode || currentRuleMode;
    const edhCount = currentPattern.edhCount || currentEdhCount;
    const activePositions = getActivePositions(ruleMode, edhCount);
    const battingPositions = getBattingPositions(ruleMode, edhCount);
    const info = currentPattern.headerInfo || {};
    
    let text = `【 メンバー表 (Ants) 】\n`;
    text += `形式: ${getRuleModeLabel(ruleMode, edhCount)}\n`;
    text += `日時: ${info.date || '未設定'}  時間: ${info.time || '未設定'}\n`;
    text += `大会: ${info.tournament || '未設定'}  球場: ${info.stadium || '未設定'}\n`;
    text += `対戦: ${info.teamHome || '未設定'} vs ${info.teamVisitor || '未設定'}\n`;
    text += `監督: ${info.manager || '未設定'}  主将: ${info.captain || '未設定'}  スコアラー: ${info.scorer || '未設定'}\n`;
    text += `------------------------------------\n\n`;
    
    text += `◆ スターティングメンバー (打順順)\n`;
    
    const maxOrder = battingPositions.length;
    const base = currentPattern.basePositions || {};
    
    // 打順対象スタメンの選手IDとポジションの逆引き
    const playerToPos = {};
    battingPositions.forEach(pos => {
        const pId = base[pos];
        if (pId) playerToPos[pId] = pos;
    });
    
    for (let ord = 1; ord <= maxOrder; ord++) {
        const pId = currentPattern.battingOrder[ord];
        if (pId) {
            const player = getPlayerInfo(pId, currentPattern);
            const pos = playerToPos[pId];
            if (player && pos) {
                const posNum = getPositionNumber(pos, edhCount);
                const numText = player.number ? ` [#${player.number}]` : '';
                text += `${ord}. [${posNum}] ${getPositionLabel(pos, edhCount)} : ${player.name}${numText}\n`;
            }
        }
    }

    // DH制時: 守備専任の投手を枠外追記
    if (ruleMode === 'dh') {
        const pId = base.p;
        if (pId) {
            const pitcher = getPlayerInfo(pId, currentPattern);
            if (pitcher) {
                const numText = pitcher.number ? ` [#${pitcher.number}]` : '';
                text += `投. [1] 投手 (守備専任) : ${pitcher.name}${numText}\n`;
            }
        } else {
            text += `投. [1] 投手 (守備専任) : (未配置)\n`;
        }
    }
    
    text += `\n◆ 控え選手 (ベンチ)\n`;
    const assignedPlayerIds = new Set(Object.values(drawPositions).filter(Boolean));
    const benchPlayers = getPlayersForCurrentTeam().filter(p => !assignedPlayerIds.has(p.id) && !retiredPlayerIds.has(p.id));
    
    if (benchPlayers.length === 0) {
        text += `(なし)\n`;
    } else {
        benchPlayers.forEach(p => {
            const pInfo = getPlayerInfo(p.id, currentPattern);
            const numText = pInfo.number ? ` [#${pInfo.number}]` : '';
            text += `・${pInfo.name}${numText}\n`;
        });
    }
    
    text += `\n◆ 交代履歴\n`;
    const activeRules = (currentPattern.customSubstitutions || []).filter(s => s.active);
    if (activeRules.length === 0) {
        text += `(なし: 基本配置のままです)\n`;
    } else {
        let tempPositions = { ...(currentPattern.basePositions || {}) };
        activeRules.forEach((rule, idx) => {
            const textObj = getRuleSummaryText(rule, tempPositions, false, currentPattern);
            text += `${idx + 1}. [${textObj.code}] ${textObj.fullDesc}\n`;
            applySubstitutionRule(tempPositions, rule, activePositions);
        });
    }
    
    const textarea = document.getElementById('sim-member-text');
    if (textarea) {
        textarea.value = text;
    }
}

function handleCopyMemberText() {
    const textarea = document.getElementById('sim-member-text');
    if (!textarea) return;
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textarea.value)
            .then(() => showToast('メンバー表をコピーしました'))
            .catch(() => {
                document.execCommand('copy');
                showToast('メンバー表をコピーしました');
            });
    } else {
        document.execCommand('copy');
        showToast('メンバー表をコピーしました');
    }
}

function handleCloseMemberModal() {
    const modal = document.getElementById('sim-member-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// ==========================================
// 4枚綴り (A4横) 印刷画面の生成と出力
// ==========================================
function handlePrintMemberTable() {
    const currentPattern = getCurrentPattern();
    if (!currentPattern) return;
    
    const ruleMode = currentPattern.ruleMode || currentRuleMode;
    const edhCount = currentPattern.edhCount || currentEdhCount;
    const drawPositions = getPositionsToDraw(currentPattern);
    const retiredPlayerIds = getRetiredPlayerIds(currentPattern);
    const battingPositions = getBattingPositions(ruleMode, edhCount);
    const info = currentPattern.headerInfo || {};
    
    // スタメン打順順のリストを取得
    const base = currentPattern.basePositions || {};
    const playerToPos = {};
    battingPositions.forEach(pos => {
        const pId = base[pos];
        if (pId) playerToPos[pId] = pos;
    });
    
    const maxOrder = battingPositions.length;
    const lineup = [];
    for (let ord = 1; ord <= maxOrder; ord++) {
        const pId = currentPattern.battingOrder[ord];
        const player = pId ? getPlayerInfo(pId, currentPattern) : null;
        const pos = pId ? playerToPos[pId] : null;
        if (pId && player && pos) {
            lineup.push({
                order: String(ord),
                posNum: getPositionNumber(pos, edhCount),
                name: player.name,
                number: player.number || '',
                isDefenseOnly: false
            });
        } else {
            lineup.push({
                order: String(ord),
                posNum: '',
                name: '',
                number: '',
                isDefenseOnly: false
            });
        }
    }
    
    // もし打順数が少ない場合の空き枠確保
    while (lineup.length < maxOrder) {
        lineup.push({ order: String(lineup.length + 1), posNum: '', name: '', number: '', isDefenseOnly: false });
    }

    // DH制時: 投手（守備専任）の行を追加
    if (ruleMode === 'dh') {
        const pitcher = base.p ? getPlayerInfo(base.p, currentPattern) : null;
        lineup.push({
            order: '投',
            posNum: '1',
            name: pitcher ? pitcher.name : '',
            number: pitcher ? (pitcher.number || '') : '',
            isDefenseOnly: true
        });
    }

    // 予備空行数の決定
    let blankRowsNeeded = 0;
    if (ruleMode === 'normal' || ruleMode === 'dh') {
        blankRowsNeeded = 1;
    } else if (ruleMode === 'edh' && maxOrder <= 11) {
        blankRowsNeeded = 1;
    }
    const totalLineupRows = lineup.length + blankRowsNeeded;
    
    // 控え選手（現在チームのみ・左右2列表示用にペア化）
    const assignedPlayerIds = new Set(Object.values(drawPositions).filter(Boolean));
    const benchPlayers = getPlayersForCurrentTeam().filter(p => !assignedPlayerIds.has(p.id) && !retiredPlayerIds.has(p.id));

    // 行数に応じた動的サイズ調整（A4横 204mm高さ内に必ず収める）
    let lineupCellMm = 7.2;
    let lineupFontPx = 14;
    let benchRowCount = 6;
    let benchCellMm = 5.6;

    if (totalLineupRows === 11) {
        lineupCellMm = 6.6;
        lineupFontPx = 13;
        benchRowCount = 6;
        benchCellMm = 5.4;
    } else if (totalLineupRows >= 12 && totalLineupRows <= 14) {
        lineupCellMm = 5.6;
        lineupFontPx = 12;
        benchRowCount = Math.min(6, Math.max(4, Math.ceil(benchPlayers.length / 2)));
        benchCellMm = 5.0;
    } else if (totalLineupRows >= 15) {
        lineupCellMm = 4.5;
        lineupFontPx = 10;
        benchRowCount = Math.min(6, Math.max(3, Math.ceil(benchPlayers.length / 2)));
        benchCellMm = 4.4;
    }
    
    const benchPairs = [];
    for (let i = 0; i < benchRowCount; i++) {
        const leftIdx = i * 2;
        const rightIdx = i * 2 + 1;
        const rawLeft = benchPlayers[leftIdx];
        const rawRight = benchPlayers[rightIdx];
        const leftPlayer = rawLeft ? getPlayerInfo(rawLeft.id, currentPattern) : null;
        const rightPlayer = rawRight ? getPlayerInfo(rawRight.id, currentPattern) : null;
        
        benchPairs.push({
            leftName: leftPlayer ? leftPlayer.name : '',
            leftNumber: leftPlayer ? (leftPlayer.number || '') : '',
            rightName: rightPlayer ? rightPlayer.name : '',
            rightNumber: rightPlayer ? (rightPlayer.number || '') : ''
        });
    }
    
    // HTML構築
    let cardsHtml = '';
    for (let sheet = 1; sheet <= 4; sheet++) {
        // 各カード（1/4 〜 4/4）
        let lineupRows = '';
        lineup.forEach(item => {
            const posClass = String(item.posNum || '').length >= 3 ? 'cell-pos cell-pos-long' : 'cell-pos';
            const rowClass = item.isDefenseOnly ? ' class="row-defense-only"' : '';
            lineupRows += `
                <tr${rowClass}>
                    <td class="cell-order">${escapeHTML(String(item.order))}</td>
                    <td class="${posClass}">${escapeHTML(String(item.posNum))}</td>
                    <td class="cell-name">${escapeHTML(item.name)}</td>
                    <td class="cell-number">${escapeHTML(String(item.number))}</td>
                </tr>
            `;
        });
        for (let j = 0; j < blankRowsNeeded; j++) {
            lineupRows += `<tr><td class="cell-order"></td><td class="cell-pos"></td><td class="cell-name"></td><td class="cell-number"></td></tr>`;
        }
        
        // 控え選手行
        let benchRows = '';
        benchPairs.forEach(pair => {
            benchRows += `
                <tr>
                    <td class="cell-bench-name">${escapeHTML(pair.leftName)}</td>
                    <td class="cell-bench-num">${pair.leftNumber}</td>
                    <td class="cell-bench-name">${escapeHTML(pair.rightName)}</td>
                    <td class="cell-bench-num">${pair.rightNumber}</td>
                </tr>
            `;
        });
        
        cardsHtml += `
            <div class="sheet-card">
                <div class="card-page-idx">(${sheet}/4)</div>
                <div class="card-title">メンバー表</div>
                
                <div class="header-table-wrapper">
                    <!-- 1行目: 日付・大会名 -->
                    <table class="table-header table-header-top">
                        <tr>
                            <td class="cell-date font-variable">${escapeHTML(info.date || '')}</td>
                            <td class="cell-tournament font-variable">${escapeHTML(info.tournament || '')}</td>
                        </tr>
                    </table>
                    <!-- 2行目: 自チーム・相手チーム -->
                    <table class="table-header table-header-bottom">
                        <tr>
                            <td class="cell-team-label-l cell-label-vertical"><span class="label-v-wrap">チーム</span></td>
                            <td class="cell-team-val font-variable">${escapeHTML(info.teamHome || '')}</td>
                            <td class="cell-team-label-r cell-label-vertical"><span class="label-v-wrap">相手チーム</span></td>
                            <td class="cell-team-val font-variable">${escapeHTML(info.teamVisitor || '')}</td>
                        </tr>
                    </table>
                </div>
                
                <table class="table-lineup">
                    <thead>
                        <tr>
                            <th style="width: 13%;">打順</th>
                            <th style="width: 15%; line-height: 1.1;">守備<br>位置</th>
                            <th style="width: 54%;">選手名</th>
                            <th style="width: 18%;">背番号</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${lineupRows}
                    </tbody>
                </table>
                
                <div class="bench-section-label">控え選手</div>
                <table class="table-bench">
                    <thead>
                        <tr>
                            <th style="width: 37%;">選手名</th>
                            <th style="width: 13%;">背番号</th>
                            <th style="width: 37%;">選手名</th>
                            <th style="width: 13%;">背番号</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${benchRows}
                    </tbody>
                </table>
                
                <table class="table-footer">
                    <tr>
                        <td class="footer-label">監督</td>
                        <td class="footer-val font-variable">${escapeHTML(info.manager || '')}</td>
                        <td class="footer-label">主将</td>
                        <td class="footer-val font-variable">${escapeHTML(info.captain || '')}</td>
                        <td class="footer-label font-sans leading-none" style="font-size: 6.5px; padding: 0; text-align: center; white-space: nowrap;"><span style="display: inline-block; transform: scaleX(0.75); transform-origin: center;">スコアラー</span></td>
                        <td class="footer-val font-variable">${escapeHTML(info.scorer || '')}</td>
                    </tr>
                    <tr>
                        <td class="footer-label">球場</td>
                        <td colspan="3" class="footer-val font-variable">${escapeHTML(info.stadium || '')}</td>
                        <td class="footer-label">時間</td>
                        <td class="footer-val font-variable">${escapeHTML(info.time || '')}</td>
                    </tr>
                </table>
            </div>
        `;
    }
    
    // 印刷ウィンドウを開く
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
        alert('ポップアップブロックが有効になっているため、印刷用画面を開けませんでした。許可してください。');
        return;
    }
    
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>印刷用メンバー表 (4枚綴り)</title>
            <meta charset="utf-8">
            <link rel="preconnect" href="https://fonts.googleapis.com">
            <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
            <link href="https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@400;700;900&family=Zen+Kurenaido&display=swap" rel="stylesheet">
            <style>
                @page {
                    size: A4 landscape;
                    margin: 0;
                }
                body {
                    margin: 0;
                    padding: 0;
                    font-family: "Helvetica Neue", Arial, "Hiragino Kaku Gothic ProN", "Segoe UI", sans-serif;
                    background-color: #fff;
                    -webkit-print-color-adjust: exact;
                    -webkit-font-smoothing: antialiased;
                    -moz-osx-font-smoothing: grayscale;
                    text-rendering: optimizeLegibility;
                    color: #000;
                }
                .print-container {
                    width: 297mm;
                    height: 210mm;
                    box-sizing: border-box;
                    padding: 3mm 4mm;
                    display: flex;
                    justify-content: space-between;
                }
                .sheet-card {
                    width: 68mm;
                    height: 204mm;
                    box-sizing: border-box;
                    /* 一番外側の外枠は不要のためborder削除 */
                    border: none;
                    padding: 4mm 3.5mm;
                    display: flex;
                    flex-direction: column;
                    position: relative;
                }
                /* カット用の境界点線 (隣のカードとの間) */
                .sheet-card:not(:last-child) {
                    position: relative;
                }
                /* カット用点線ガイド（印刷用紙の外側） */
                .sheet-card:not(:last-child)::after {
                    content: "";
                    position: absolute;
                    top: 0;
                    right: -2.83mm;
                    width: 1px;
                    height: 204mm;
                    border-right: 0.5px dashed #ccc;
                }
                .card-page-idx {
                    position: absolute;
                    top: 1.5mm;
                    right: 2.5mm;
                    font-size: 8px;
                    font-family: "Helvetica Neue", Arial, sans-serif;
                    color: #555;
                    font-weight: bold;
                }
                .card-title {
                    text-align: center;
                    font-size: 17px;
                    font-weight: bold;
                    letter-spacing: 2px;
                    margin-top: 3mm;
                    margin-bottom: 4mm;
                    text-decoration: underline;
                    text-underline-offset: 3px;
                    font-family: "Helvetica Neue", Arial, sans-serif;
                }
                .header-table-wrapper {
                    margin-bottom: 2.5mm;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    font-size: 9px;
                    table-layout: fixed;
                }
                th, td {
                    border: 0.05px solid #000;
                    text-align: center;
                    vertical-align: middle;
                    height: 5.2mm;
                    box-sizing: border-box;
                }
                
                /* フォントファミリーの差別化（固定値：Noto Serif JP、可変値：M PLUS Rounded 1c） */
                th, .card-title, .bench-section-label, .cell-tournament-label, 
                .cell-team-label-l, .cell-team-label-r, .footer-label {
                    font-family: 'Noto Serif JP', serif;
                    font-weight: 400;
                }
                .font-variable, .cell-date, .cell-tournament, .cell-team-val, 
                .cell-name, .cell-bench-name, .footer-val,
                .cell-order, .cell-pos, .cell-number, .cell-bench-num {
                    font-family: 'Zen Kurenaido', sans-serif;
                    font-weight: 400;
                }

                /* ヘッダーテーブル */
                .table-header {
                    font-size: 8px;
                    width: 100%;
                    border-collapse: collapse;
                    table-layout: fixed;
                }
                .table-header td {
                    height: 7.5mm;
                    padding: 0 2px;
                    border: 0.05px solid #000;
                    box-sizing: border-box;
                    vertical-align: middle;
                }
                .table-header-bottom {
                    margin-top: -0.05px;
                }
                .table-header-top .cell-date {
                    width: 45%;
                    font-size: 10px;
                    border-right: none;
                }
                .cell-label-vertical {
                    width: 6%;
                    padding: 0 !important;
                    margin: 0;
                    background-color: #f2f2f2;
                    text-align: center;
                    vertical-align: middle;
                }
                .label-v-wrap {
                    display: inline-block;
                    writing-mode: vertical-rl;
                    -webkit-writing-mode: vertical-rl;
                    text-align: center;
                    line-height: 1.0;
                    white-space: nowrap;
                    margin: 0 auto;
                }
                .cell-team-label-l .label-v-wrap {
                    font-size: 5.5px;
                    letter-spacing: 0px;
                }
                .cell-team-label-r .label-v-wrap {
                    font-size: 4.8px;
                    letter-spacing: -0.5px;
                }
                .table-header-top .cell-tournament {
                    width: 55%;
                    font-size: 10px;
                    text-align: center;
                    border-left: none;
                    white-space: normal;
                    word-break: break-all;
                    line-height: 1.1;
                    letter-spacing: -0.1px;
                }
                .table-header-bottom .cell-team-val {
                    width: 44%;
                    font-size: 10px;
                    white-space: normal;
                    word-break: break-all;
                    line-height: 1.1;
                }
                
                /* スタメンテーブル */
                .table-lineup {
                    margin-bottom: 2.5mm;
                }
                .table-lineup th {
                    background-color: #f2f2f2;
                    font-size: 8.5px;
                    height: 5.2mm;
                }
                .table-lineup td {
                    height: ${lineupCellMm}mm;
                }
                .cell-order {
                    font-size: ${Math.max(9, lineupFontPx - 2)}px;
                }
                .cell-pos {
                    font-size: ${lineupFontPx}px;
                }
                .cell-pos-long {
                    font-size: ${Math.min(10, Math.max(8, lineupFontPx - 2))}px;
                    letter-spacing: -0.5px;
                    white-space: nowrap;
                }
                .cell-name {
                    font-size: ${lineupFontPx}px;
                }
                .cell-number {
                    font-size: ${lineupFontPx}px;
                }
                .row-defense-only td {
                    background-color: #f3f4f6;
                }
                
                /* 控え選手 */
                .bench-section-label {
                    font-size: 11px;
                    background-color: #e5e5e5;
                    border: 0.05px solid #000;
                    border-bottom: none;
                    text-align: center;
                    height: 4mm;
                    line-height: 4mm;
                    box-sizing: border-box;
                    margin-top: 1.5mm;
                }
                .table-bench {
                    margin-bottom: 2.5mm;
                }
                .table-bench th {
                    background-color: #f2f2f2;
                    font-size: 7px;
                    height: 3.5mm;
                }
                .table-bench td {
                    height: ${benchCellMm}mm;
                    font-size: 10.5px;
                }
                .cell-bench-name {
                    text-align: center;
                    font-size: 11.5px;
                    padding: 0 1px;
                    white-space: normal;
                    word-break: break-all;
                    line-height: 1.1;
                }
                .cell-bench-num {
                    font-size: 10.5px;
                }
                
                /* フッターテーブル */
                .table-footer {
                    font-size: 8px;
                }
                .table-footer td {
                    height: 4.8mm;
                }
                .footer-label {
                    width: 14%;
                    background-color: #f2f2f2;
                }
                .footer-val {
                    width: 19%;
                    font-size: 8.5px;
                    white-space: normal;
                    word-break: break-all;
                    line-height: 1.1;
                }
                
                /* 印刷時の設定 */
                @media print {
                    .sheet-card::after {
                        border-right-color: #bbb;
                    }
                }
            </style>
        </head>
        <body>
            <div class="print-container">
                ${cardsHtml}
            </div>
            <script>
                // 読み込み完了後に自動的に印刷ダイアログを表示
                window.onload = function() {
                    setTimeout(function() {
                        window.print();
                    }, 500);
                };
            </script>
        </body>
        </html>
    `);
    printWindow.document.close();
}

// ==========================================
// JSON インポート/エクスポート
// ==========================================

function handleExportJSON() {
    const currentPattern = getCurrentPattern();
    if (!currentPattern) return;
    
    sanitizePattern(currentPattern);
    const exportData = {
        version: 'ants-sim-3.0',
        players: players,
        pattern: currentPattern
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ants_positions_${currentPattern.name.replace(/[\s/\\?%*:|"<>\.]/g, '_')}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function handleImportJSON(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = async function(evt) {
        try {
            const data = JSON.parse(evt.target.result);
            if (data.version !== 'ants-sim-3.0' && data.version !== 'ants-sim-2.0' && data.version !== 'ants-sim-1.0') {
                alert('ファイル形式が正しくありません。');
                return;
            }
            
            if (confirm('インポートを実行しますか？\n※既存の選手リストと配置データがマージ/追加されます。')) {
                for (const newP of data.players || []) {
                    if (!players.some(p => p.id === newP.id || p.name === newP.name)) {
                        players.push({ ...newP, teamId: newP.teamId || currentTeamId });
                        await syncPlayerToDB(newP);
                    }
                }
                
                let newPat;
                if (data.version === 'ants-sim-3.0') {
                    newPat = sanitizePattern({
                        ...data.pattern,
                        id: 'pat_' + Date.now(),
                        name: (data.pattern.name || 'データ') + ' (インポート)',
                        teamId: data.pattern.teamId || currentTeamId
                    });
                } else if (data.version === 'ants-sim-2.0') {
                    newPat = sanitizePattern({
                        ...data.pattern,
                        id: 'pat_' + Date.now(),
                        name: (data.pattern.name || 'データ') + ' (インポート)',
                        teamId: data.pattern.teamId || currentTeamId,
                        mode: data.pattern.mode || 9,
                        battingOrder: {},
                        headerInfo: {}
                    });
                } else {
                    const oldPat = data.pattern;
                    const baseInning = oldPat.innings && oldPat.innings[0] ? oldPat.innings[0].positions : {};
                    newPat = sanitizePattern({
                        id: 'pat_' + Date.now(),
                        name: (oldPat.name || 'データ') + ' (旧移行)',
                        teamId: currentTeamId,
                        mode: oldPat.mode || 9,
                        basePositions: baseInning,
                        customSubstitutions: [],
                        battingOrder: {},
                        headerInfo: {}
                    });
                }

                patterns.unshift(newPat);
                currentPatternId = newPat.id;
                currentRuleMode = newPat.ruleMode;
                currentEdhCount = newPat.edhCount;
                simulatorMode = newPat.mode;
                await autoSavePattern(newPat);
                
                updatePatternSelectOptions();
                updateModeUI();
                initRuleFormSelects();
                renderSimulator();
                showToast('インポートが完了しました');
            }
        } catch (err) {
            console.error(err);
            alert('ファイルの読み込みに失敗しました。');
        }
        e.target.value = '';
    };
    reader.readAsText(file);
}

// ==========================================
// イベントリスナー設定
// ==========================================
function setupEventListeners() {
    if (isSimListenersInitialized) return;
    isSimListenersInitialized = true;

    // 登録選手パネルのアコーディオン開閉
    const toggleHeader = document.getElementById('btn-toggle-players-panel');
    const panelContent = document.getElementById('players-panel-content');
    const toggleIcon = document.getElementById('icon-toggle-players');
    
    if (toggleHeader && panelContent && toggleIcon) {
        toggleHeader.addEventListener('click', () => {
            const isHidden = panelContent.classList.toggle('hidden');
            toggleIcon.textContent = isHidden ? '▼' : '▲';
            localStorage.setItem('ants_sim_players_panel_collapsed', isHidden ? 'true' : 'false');
        });
        
        // 初期状態の復元
        const isCollapsed = localStorage.getItem('ants_sim_players_panel_collapsed') === 'true';
        if (isCollapsed) {
            panelContent.classList.add('hidden');
            toggleIcon.textContent = '▼';
        }
    }

    // 詳細ツール折りたたみ (モバイル用)
    const btnToggleTools = document.getElementById('btn-toggle-sim-tools');
    const toolsDrawer = document.getElementById('sim-tools-drawer');
    if (btnToggleTools && toolsDrawer) {
        btnToggleTools.addEventListener('click', () => {
            const isNowHidden = toolsDrawer.classList.toggle('hidden');
            toolsDrawer.classList.toggle('flex', !isNowHidden);
            btnToggleTools.setAttribute('aria-expanded', isNowHidden ? 'false' : 'true');
            btnToggleTools.textContent = isNowHidden ? '⚙️ その他 ▼' : '⚙️ 閉じる ▲';
        });
    }

    // 選択中バナー解除ボタン
    document.getElementById('btn-cancel-sim-selection')?.addEventListener('click', () => {
        selectedPlayerId = null;
        selectedSourcePos = null;
        renderSimulator();
    });

    // タブ制御
    document.getElementById('tab-btn-setup')?.addEventListener('click', () => switchTab('setup'));
    document.getElementById('tab-btn-subrules')?.addEventListener('click', () => switchTab('subrules'));
    
    // 交代種別切り替え
    document.getElementById('rule-type-select')?.addEventListener('change', (e) => {
        const val = e.target.value;
        document.getElementById('form-sub').classList.add('hidden');
        document.getElementById('form-rotation').classList.add('hidden');
        
        if (val === 'sub') document.getElementById('form-sub').classList.remove('hidden');
        else if (val === 'rotation') document.getElementById('form-rotation').classList.remove('hidden');
    });
    
    // メンバー表モーダルイベント
    document.getElementById('btn-export-member-table')?.addEventListener('click', handleExportMemberTable);
    document.getElementById('btn-copy-member-text')?.addEventListener('click', handleCopyMemberText);
    document.getElementById('btn-close-member-modal')?.addEventListener('click', handleCloseMemberModal);
    document.getElementById('btn-close-member-modal-footer')?.addEventListener('click', handleCloseMemberModal);
    document.getElementById('btn-print-member-table')?.addEventListener('click', handlePrintMemberTable);
    
    // 試合情報入力の自動セーブ登録
    const headerInputs = [
        'member-input-date', 'member-input-tournament', 'member-input-team-home', 'member-input-team-visitor',
        'member-input-manager', 'member-input-captain', 'member-input-scorer', 'member-input-stadium', 'member-input-time'
    ];
    headerInputs.forEach(id => {
        document.getElementById(id)?.addEventListener('input', handleHeaderInfoChange);
    });
    
    // 交代ルール追加実行
    document.getElementById('btn-create-sub-rule')?.addEventListener('click', handleCreateSubRule);
    
    // 選手追加
    document.getElementById('btn-add-sim-player')?.addEventListener('click', handleAddPlayer);
    document.getElementById('sim-new-player-input')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleAddPlayer();
    });
    document.getElementById('sim-new-player-number')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleAddPlayer();
    });
    
    // チーム操作
    document.getElementById('sim-team-select')?.addEventListener('change', handleTeamSelectChange);
    document.getElementById('btn-add-sim-team')?.addEventListener('click', handleAddTeam);
    document.getElementById('btn-edit-sim-team')?.addEventListener('click', handleEditTeam);
    document.getElementById('btn-delete-sim-team')?.addEventListener('click', handleDeleteTeam);

    // テンプレート（初期パターン）操作
    document.getElementById('sim-template-select-inline')?.addEventListener('change', (e) => handleApplyTemplate(e.target.value));
    document.getElementById('btn-save-as-template')?.addEventListener('click', handleSaveAsTemplate);
    document.getElementById('btn-delete-template')?.addEventListener('click', handleDeleteTemplate);

    // 新規シミュレーション作成モーダル
    document.getElementById('btn-open-new-sim-modal')?.addEventListener('click', handleOpenNewSimModal);
    document.getElementById('btn-close-new-sim-modal')?.addEventListener('click', handleCloseNewSimModal);
    document.getElementById('btn-close-new-sim-modal-footer')?.addEventListener('click', handleCloseNewSimModal);
    document.getElementById('btn-create-new-sim')?.addEventListener('click', handleCreateNewSim);
    document.querySelectorAll('input[name="new-sim-dh-mode"]').forEach(radio => {
        radio.addEventListener('change', () => {
            const wrap = document.getElementById('new-sim-edh-count-wrap');
            if (!wrap) return;
            const checked = document.querySelector('input[name="new-sim-dh-mode"]:checked');
            if (checked && checked.value === 'edh') wrap.classList.remove('hidden');
            else wrap.classList.add('hidden');
        });
    });

    // パターン操作
    document.getElementById('sim-pattern-select')?.addEventListener('change', handlePatternSelectChange);
    document.getElementById('btn-save-sim-pattern')?.addEventListener('click', handleSavePattern);
    document.getElementById('btn-delete-sim-pattern')?.addEventListener('click', handleDeletePattern);
    document.getElementById('btn-refresh-sim-pattern')?.addEventListener('click', handleRefreshPlayerSnapshots);

    // 保存データ名称変更モーダル
    document.getElementById('btn-rename-sim-pattern')?.addEventListener('click', handleOpenRenamePatternModal);
    document.getElementById('btn-close-rename-pattern-modal')?.addEventListener('click', handleCloseRenamePatternModal);
    document.getElementById('btn-close-rename-pattern-modal-footer')?.addEventListener('click', handleCloseRenamePatternModal);
    document.getElementById('btn-save-rename-pattern')?.addEventListener('click', handleSaveRenamePattern);
    document.getElementById('rename-pattern-input')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSaveRenamePattern();
    });
    document.getElementById('sim-rename-pattern-modal')?.addEventListener('click', (e) => {
        if (e.target.id === 'sim-rename-pattern-modal') handleCloseRenamePatternModal();
    });

    // ポジション選手選択ピッカーモーダル
    document.getElementById('btn-close-picker-modal')?.addEventListener('click', closePositionPicker);
    document.getElementById('sim-position-picker-modal')?.addEventListener('click', (e) => {
        if (e.target.id === 'sim-position-picker-modal') closePositionPicker();
    });
    document.getElementById('btn-picker-clear')?.addEventListener('click', async () => {
        if (!pickerTargetPos) return;
        const pos = pickerTargetPos;
        closePositionPicker();
        await removePlayerFromMasterPosition(pos);
        showToast(`${getPositionLabel(pos)}の選手をベンチに戻しました`);
    });
    document.getElementById('btn-picker-swap-mode')?.addEventListener('click', () => {
        if (!pickerTargetPos) return;
        const pat = getCurrentPattern();
        const pos = pickerTargetPos;
        const pId = pat && pat.basePositions ? pat.basePositions[pos] : null;
        closePositionPicker();
        if (pId) {
            selectedPlayerId = pId;
            selectedSourcePos = pos;
            renderSimulator();
        }
    });

    // 選手編集モーダル
    document.getElementById('btn-close-edit-player-modal')?.addEventListener('click', handleCloseEditPlayerModal);
    document.getElementById('btn-close-edit-player-modal-footer')?.addEventListener('click', handleCloseEditPlayerModal);
    document.getElementById('btn-save-edit-player')?.addEventListener('click', handleSaveEditPlayer);
    document.getElementById('edit-player-name')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSaveEditPlayer();
    });
    document.getElementById('edit-player-number')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSaveEditPlayer();
    });
    
    // 試合形式切替 (通常 / DH / EDH)
    document.getElementById('btn-sim-mode-normal')?.addEventListener('click', () => handleChangeRuleMode('normal'));
    document.getElementById('btn-sim-mode-dh')?.addEventListener('click', () => handleChangeRuleMode('dh'));
    document.getElementById('btn-sim-mode-edh')?.addEventListener('click', () => handleChangeRuleMode('edh'));

    // EDH人数変更・全員打ち
    document.getElementById('btn-edh-dec')?.addEventListener('click', () => handleChangeEdhCount(currentEdhCount - 1));
    document.getElementById('btn-edh-inc')?.addEventListener('click', () => handleChangeEdhCount(currentEdhCount + 1));
    document.getElementById('btn-edh-dec-inline')?.addEventListener('click', () => handleChangeEdhCount(currentEdhCount - 1));
    document.getElementById('btn-edh-inc-inline')?.addEventListener('click', () => handleChangeEdhCount(currentEdhCount + 1));
    document.getElementById('btn-edh-all')?.addEventListener('click', handleSetEdhAll);
    
    // JSON操作
    document.getElementById('btn-export-sim')?.addEventListener('click', handleExportJSON);
    document.getElementById('import-sim-input')?.addEventListener('change', handleImportJSON);
    
    // 戻る/ログアウト
    document.getElementById('btn-back-to-menu-sim')?.addEventListener('click', () => {
        selectedPlayerId = null;
        selectedSourcePos = null;
        switchAuthScreen('app-menu-view');
    });
    
    document.getElementById('btn-logout-sim')?.addEventListener('click', () => {
        document.getElementById('btn-logout')?.click();
    });
    
    // ベンチ背景タップでスタメン解除
    document.getElementById('sim-bench-list')?.addEventListener('click', (e) => {
        if (e.target.id === 'sim-bench-list' && selectedPlayerId && selectedSourcePos !== 'players-list' && selectedSourcePos !== 'bench') {
            removePlayerFromMasterPosition(selectedSourcePos);
        }
    });
}

function escapeHTML(str) {
    if (typeof str !== 'string') return '';
    return str.replace(/[&<>'"]/g, tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
    }[tag] || tag));
}
