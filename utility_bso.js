// ==========================================
// ユーティリティ: BSOカウンター（スコアボード・球数・全操作戻る機能）
// ==========================================

const STORAGE_KEY = 'ants_utility_bso_v1';
const MAX_HISTORY = 200;
const PITCH_WARN_AMBER = 60;
const PITCH_WARN_RED = 70;

function cloneObj(obj) {
    if (typeof structuredClone === 'function') {
        try {
            return structuredClone(obj);
        } catch (e) {
            // fallback below
        }
    }
    return JSON.parse(JSON.stringify(obj));
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

export function createInitialBsoState() {
    return {
        balls: 0,
        strikes: 0,
        outs: 0,
        inning: 1,
        half: 'top', // 'top' = 表 (先攻攻撃 / 後攻守備), 'bottom' = 裏 (後攻攻撃 / 先攻守備)
        totalInnings: 7,
        teams: { top: '先攻', bottom: '後攻' },
        scores: {
            top: [0, 0, 0, 0, 0, 0, 0],
            bottom: [0, 0, 0, 0, 0, 0, 0],
        },
        autoPitchOnBSO: true,
        pitchers: {
            bottom: { name: '投手1', count: 0, number: 1, history: [] }, // 表で投げる後攻チーム投手
            top: { name: '投手1', count: 0, number: 1, history: [] }, // 裏で投げる先攻チーム投手
        },
        pitchTargetSide: 'auto', // 'auto' | 'bottom' | 'top'
    };
}

export function createInitialBsoStore() {
    return {
        state: createInitialBsoState(),
        history: [],
        future: [],
        lastNotice: '',
    };
}

export function computeTeamTotal(scoreArray) {
    if (!Array.isArray(scoreArray)) return 0;
    return scoreArray.reduce((sum, n) => sum + (Number(n) || 0), 0);
}

function ensureInningLength(state, minLength) {
    while (state.scores.top.length < minLength) state.scores.top.push(0);
    while (state.scores.bottom.length < minLength) state.scores.bottom.push(0);
    state.totalInnings = Math.max(state.totalInnings, state.scores.top.length);
}

function getFieldingSide(state) {
    return state.half === 'top' ? 'bottom' : 'top';
}

function resolvePitchSide(state) {
    if (state.pitchTargetSide === 'top' || state.pitchTargetSide === 'bottom') {
        return state.pitchTargetSide;
    }
    return getFieldingSide(state);
}

function formatInningHalf(inning, half) {
    return `${inning}回${half === 'top' ? '表' : '裏'}`;
}

function advanceHalfInning(state) {
    state.balls = 0;
    state.strikes = 0;
    state.outs = 0;
    if (state.half === 'top') {
        state.half = 'bottom';
    } else {
        state.half = 'top';
        state.inning += 1;
        ensureInningLength(state, state.inning);
    }
}

function stepBackHalfInning(state) {
    if (state.half === 'bottom') {
        state.half = 'top';
    } else if (state.inning > 1) {
        state.inning -= 1;
        state.half = 'bottom';
    }
    state.balls = 0;
    state.strikes = 0;
    state.outs = 0;
}

function pushSnapshot(store, label) {
    const history = store.history.slice();
    history.push({ state: cloneObj(store.state), label });
    if (history.length > MAX_HISTORY) {
        history.splice(0, history.length - MAX_HISTORY);
    }
    return history;
}

function sanitizeBsoState(raw) {
    const base = createInitialBsoState();
    if (!raw || typeof raw !== 'object') return base;

    const topScores = Array.isArray(raw.scores?.top) ? raw.scores.top.map((n) => Math.max(0, Math.floor(Number(n) || 0))) : base.scores.top;
    const botScores = Array.isArray(raw.scores?.bottom) ? raw.scores.bottom.map((n) => Math.max(0, Math.floor(Number(n) || 0))) : base.scores.bottom;
    const inning = Math.max(1, Math.floor(Number(raw.inning) || 1));
    const totalInnings = Math.max(7, inning, Number(raw.totalInnings) || 7, topScores.length, botScores.length);

    const normalizePitcher = (p) => ({
        name: typeof p?.name === 'string' && p.name.trim() ? p.name.trim() : '投手1',
        count: Math.max(0, Math.floor(Number(p?.count) || 0)),
        number: Math.max(1, Math.floor(Number(p?.number) || 1)),
        history: Array.isArray(p?.history) ? p.history.map((h) => ({
            name: String(h?.name || '投手'),
            count: Math.max(0, Math.floor(Number(h?.count) || 0)),
            endedAt: String(h?.endedAt || ''),
        })) : [],
    });

    const state = {
        balls: Math.min(3, Math.max(0, Math.floor(Number(raw.balls) || 0))),
        strikes: Math.min(2, Math.max(0, Math.floor(Number(raw.strikes) || 0))),
        outs: Math.min(2, Math.max(0, Math.floor(Number(raw.outs) || 0))),
        inning,
        half: raw.half === 'bottom' ? 'bottom' : 'top',
        totalInnings,
        teams: {
            top: typeof raw.teams?.top === 'string' && raw.teams.top.trim() ? raw.teams.top.trim() : '先攻',
            bottom: typeof raw.teams?.bottom === 'string' && raw.teams.bottom.trim() ? raw.teams.bottom.trim() : '後攻',
        },
        scores: {
            top: topScores.slice(),
            bottom: botScores.slice(),
        },
        autoPitchOnBSO: typeof raw.autoPitchOnBSO === 'boolean' ? raw.autoPitchOnBSO : true,
        pitchers: {
            bottom: normalizePitcher(raw.pitchers?.bottom),
            top: normalizePitcher(raw.pitchers?.top),
        },
        pitchTargetSide: ['auto', 'top', 'bottom'].includes(raw.pitchTargetSide) ? raw.pitchTargetSide : 'auto',
    };
    ensureInningLength(state, totalInnings);
    return state;
}

export function applyBsoAction(store, action) {
    if (!store || !action || !action.type) return store;

    const next = cloneObj(store.state);
    let label = '';
    let notice = '';
    const activeSide = next.half; // attacking team
    const pitchSide = resolvePitchSide(next);

    switch (action.type) {
        case 'BALL': {
            if (next.autoPitchOnBSO) next.pitchers[pitchSide].count += 1;
            if (next.balls >= 3) {
                next.balls = 0;
                next.strikes = 0;
                label = '四球';
                notice = '四球（B/Sリセット）';
            } else {
                next.balls += 1;
                label = `ボール (${next.balls}-${next.strikes})`;
            }
            break;
        }
        case 'STRIKE': {
            if (next.autoPitchOnBSO) next.pitchers[pitchSide].count += 1;
            if (next.strikes >= 2) {
                next.balls = 0;
                next.strikes = 0;
                if (next.outs >= 2) {
                    const prevHalfLabel = formatInningHalf(next.inning, next.half);
                    advanceHalfInning(next);
                    label = '三振・チェンジ';
                    notice = `三振・3アウトチェンジ！（${prevHalfLabel}終了）`;
                } else {
                    next.outs += 1;
                    label = `三振 (${next.outs}アウト)`;
                    notice = `三振（${next.outs}アウト）`;
                }
            } else {
                next.strikes += 1;
                label = `ストライク (${next.balls}-${next.strikes})`;
            }
            break;
        }
        case 'FOUL': {
            if (next.autoPitchOnBSO) next.pitchers[pitchSide].count += 1;
            if (next.strikes < 2) {
                next.strikes += 1;
                label = `ファウル (${next.balls}-${next.strikes})`;
            } else {
                label = 'ファウル (2S維持)';
                notice = '2ストライク後のファウル（球数カウントのみ更新）';
            }
            break;
        }
        case 'OUT': {
            if (action.countPitch && next.autoPitchOnBSO) {
                next.pitchers[pitchSide].count += 1;
            }
            next.balls = 0;
            next.strikes = 0;
            if (next.outs >= 2) {
                const prevHalfLabel = formatInningHalf(next.inning, next.half);
                advanceHalfInning(next);
                label = '3アウト・チェンジ';
                notice = `3アウトチェンジ！（${prevHalfLabel}終了）`;
            } else {
                next.outs += 1;
                label = `アウト (${next.outs}アウト)`;
            }
            break;
        }
        case 'CLEAR_BS': {
            next.balls = 0;
            next.strikes = 0;
            label = '打者クリア';
            notice = 'B/Sをリセットしました';
            break;
        }
        case 'NEXT_HALF': {
            advanceHalfInning(next);
            label = `次イニング (${formatInningHalf(next.inning, next.half)})`;
            notice = `${formatInningHalf(next.inning, next.half)} に切り替えました`;
            break;
        }
        case 'PREV_HALF': {
            if (next.inning === 1 && next.half === 'top') return store;
            stepBackHalfInning(next);
            label = `前イニング (${formatInningHalf(next.inning, next.half)})`;
            notice = `${formatInningHalf(next.inning, next.half)} に戻しました`;
            break;
        }
        case 'ADD_RUN': {
            ensureInningLength(next, next.inning);
            next.scores[activeSide][next.inning - 1] += 1;
            label = `${next.teams[activeSide]} +1点`;
            notice = `${next.teams[activeSide]}に1点追加（${formatInningHalf(next.inning, next.half)}）`;
            break;
        }
        case 'SUB_RUN': {
            ensureInningLength(next, next.inning);
            if (next.scores[activeSide][next.inning - 1] === 0) return store;
            next.scores[activeSide][next.inning - 1] -= 1;
            label = `${next.teams[activeSide]} -1点`;
            break;
        }
        case 'SET_INNING_SCORE': {
            const side = action.side === 'bottom' ? 'bottom' : 'top';
            const idx = Math.floor(Number(action.inningIndex));
            const val = Math.max(0, Math.floor(Number(action.value) || 0));
            if (!Number.isInteger(idx) || idx < 0) return store;
            ensureInningLength(next, idx + 1);
            if (next.scores[side][idx] === val) return store;
            next.scores[side][idx] = val;
            label = `${next.teams[side]} ${idx + 1}回修正(${val})`;
            break;
        }
        case 'ADD_INNING': {
            ensureInningLength(next, next.totalInnings + 1);
            label = `${next.totalInnings}回追加`;
            notice = `延長 ${next.totalInnings}回 を追加しました`;
            break;
        }
        case 'PITCH_INC': {
            const side = action.side === 'top' || action.side === 'bottom' ? action.side : pitchSide;
            next.pitchers[side].count += 1;
            label = `${next.teams[side]}投手 +1球`;
            break;
        }
        case 'PITCH_DEC': {
            const side = action.side === 'top' || action.side === 'bottom' ? action.side : pitchSide;
            if (next.pitchers[side].count === 0) return store;
            next.pitchers[side].count -= 1;
            label = `${next.teams[side]}投手 -1球`;
            break;
        }
        case 'TOGGLE_AUTO_PITCH': {
            next.autoPitchOnBSO = Boolean(action.enabled);
            label = `BSO球数連動 ${next.autoPitchOnBSO ? 'ON' : 'OFF'}`;
            break;
        }
        case 'SET_PITCH_TARGET': {
            if (!['auto', 'top', 'bottom'].includes(action.side)) return store;
            if (next.pitchTargetSide === action.side) return store;
            next.pitchTargetSide = action.side;
            label = '球数対象切替';
            break;
        }
        case 'CHANGE_PITCHER': {
            const side = action.side === 'top' || action.side === 'bottom' ? action.side : pitchSide;
            const currentP = next.pitchers[side];
            currentP.history.push({
                name: currentP.name,
                count: currentP.count,
                endedAt: formatInningHalf(next.inning, next.half),
            });
            const nextNum = currentP.number + 1;
            const newName = typeof action.name === 'string' && action.name.trim()
                ? action.name.trim()
                : `投手${nextNum}`;
            next.pitchers[side] = {
                name: newName,
                count: 0,
                number: nextNum,
                history: currentP.history,
            };
            label = `${next.teams[side]} 投手交代`;
            notice = `${currentP.name}（${currentP.count}球）→ ${newName}（球数リセット）`;
            break;
        }
        case 'RENAME_PITCHER': {
            const side = action.side === 'top' || action.side === 'bottom' ? action.side : pitchSide;
            const newName = typeof action.name === 'string' ? action.name.trim() : '';
            if (!newName || newName === next.pitchers[side].name) return store;
            next.pitchers[side].name = newName;
            label = '投手名変更';
            break;
        }
        case 'RENAME_TEAMS': {
            const top = typeof action.top === 'string' && action.top.trim() ? action.top.trim() : next.teams.top;
            const bottom = typeof action.bottom === 'string' && action.bottom.trim() ? action.bottom.trim() : next.teams.bottom;
            if (top === next.teams.top && bottom === next.teams.bottom) return store;
            next.teams = { top, bottom };
            label = 'チーム名変更';
            break;
        }
        case 'RESET_GAME': {
            const fresh = createInitialBsoState();
            fresh.teams = cloneObj(next.teams);
            fresh.autoPitchOnBSO = next.autoPitchOnBSO;
            return {
                state: fresh,
                history: pushSnapshot(store, '試合リセット'),
                future: [],
                lastNotice: '試合をリセットしました（「戻る」で復元できます）',
            };
        }
        default:
            return store;
    }

    return {
        state: next,
        history: pushSnapshot(store, label),
        future: [],
        lastNotice: notice,
    };
}

export function undoBsoState(store) {
    if (!store || !store.history || store.history.length === 0) return store;
    const history = store.history.slice();
    const prevEntry = history.pop();
    const future = store.future.slice();
    future.push({ state: cloneObj(store.state), label: prevEntry.label });
    if (future.length > MAX_HISTORY) {
        future.splice(0, future.length - MAX_HISTORY);
    }
    return {
        state: cloneObj(prevEntry.state),
        history,
        future,
        lastNotice: `「${prevEntry.label}」を取り消しました`,
    };
}

export function redoBsoState(store) {
    if (!store || !store.future || store.future.length === 0) return store;
    const future = store.future.slice();
    const nextEntry = future.pop();
    const history = pushSnapshot(store, nextEntry.label);
    return {
        state: cloneObj(nextEntry.state),
        history,
        future,
        lastNotice: `「${nextEntry.label}」をやり直しました`,
    };
}

// ==========================================
// 永続化・UI描画
// ==========================================
let bsoStore = createInitialBsoStore();
let isBound = false;
let isInitialized = false;

function loadBsoStore() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            bsoStore = createInitialBsoStore();
            return;
        }
        const parsed = JSON.parse(raw);
        bsoStore = {
            state: sanitizeBsoState(parsed.state),
            history: Array.isArray(parsed.history) ? parsed.history.slice(-MAX_HISTORY).map((h) => ({
                state: sanitizeBsoState(h.state),
                label: String(h.label || '操作'),
            })) : [],
            future: Array.isArray(parsed.future) ? parsed.future.slice(-MAX_HISTORY).map((h) => ({
                state: sanitizeBsoState(h.state),
                label: String(h.label || '操作'),
            })) : [],
            lastNotice: '',
        };
    } catch (e) {
        bsoStore = createInitialBsoStore();
    }
}

function saveBsoStore() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
            state: bsoStore.state,
            history: bsoStore.history.slice(-MAX_HISTORY),
            future: bsoStore.future.slice(-MAX_HISTORY),
        }));
    } catch (e) {
        // ignore storage errors
    }
}

function dispatch(action) {
    const next = applyBsoAction(bsoStore, action);
    if (next !== bsoStore) {
        bsoStore = next;
        saveBsoStore();
        renderBso();
    }
}

function renderDots(containerId, count, total, activeClass) {
    const el = document.getElementById(containerId);
    if (!el) return;
    let html = '';
    for (let i = 0; i < total; i++) {
        const on = i < count;
        html += `<span class="bso-dot ${on ? activeClass : 'bso-dot--off'}" aria-hidden="true"></span>`;
    }
    el.innerHTML = html;
}

function renderScoreboard(s) {
    const container = document.getElementById('bso-scoreboard-container');
    if (!container) return;
    const cols = s.scores.top.length;
    const topTotal = computeTeamTotal(s.scores.top);
    const botTotal = computeTeamTotal(s.scores.bottom);

    let ths = '<th class="sticky left-0 z-10 bg-[#F4F6FA] px-2.5 py-2 text-left text-[11px] font-bold text-[#4B5565] border-b border-r border-[#DCE3EE] min-w-[76px]">チーム</th>';
    for (let i = 1; i <= cols; i++) {
        const activeCol = i === s.inning;
        ths += `<th class="px-2 py-2 text-center text-[11px] font-extrabold border-b border-[#DCE3EE] min-w-[34px] ants-tabular ${activeCol ? 'bg-[#EEF1FA] text-[#1E2B7A]' : 'bg-[#F4F6FA] text-[#4B5565]'}">${i}</th>`;
    }
    ths += '<th class="sticky right-0 z-10 px-2.5 py-2 text-center text-[11px] font-black text-[#1E2B7A] bg-[#EEF1FA] border-b border-l border-[#DCE3EE] min-w-[40px]">計</th>';

    const buildRow = (side, total) => {
        const isAttack = s.half === side;
        let cells = `<td class="sticky left-0 z-10 px-2.5 py-2 text-xs font-bold border-r border-[#DCE3EE] whitespace-nowrap ${isAttack ? 'bg-[#EEF1FA] text-[#1E2B7A]' : 'bg-white text-[#111827]'}">${isAttack ? '▸ ' : ''}${escapeHtml(s.teams[side])}</td>`;
        for (let i = 0; i < cols; i++) {
            const val = s.scores[side][i] ?? 0;
            const isCurrentCell = isAttack && i === s.inning - 1;
            const cellCls = isCurrentCell
                ? 'bg-[#1E2B7A] text-white font-black ring-1 ring-inset ring-[#00A58B]'
                : 'bg-white hover:bg-[#F4F6FA] text-[#111827] font-bold';
            cells += `<td class="p-0.5 text-center"><button type="button" data-score-side="${side}" data-score-idx="${i}" class="w-full min-w-[30px] h-8 rounded text-sm ants-tabular transition-colors cursor-pointer ${cellCls}" title="${escapeHtml(s.teams[side])} ${i + 1}回の得点を変更">${val}</button></td>`;
        }
        cells += `<td class="sticky right-0 z-10 px-2.5 py-2 text-center text-base font-black text-[#1E2B7A] bg-[#EEF1FA] border-l border-[#DCE3EE] ants-tabular">${total}</td>`;
        return `<tr class="${side === 'top' ? 'border-b border-[#DCE3EE]' : ''}">${cells}</tr>`;
    };

    container.innerHTML = `
        <table class="w-full border-collapse">
            <thead><tr>${ths}</tr></thead>
            <tbody>
                ${buildRow('top', topTotal)}
                ${buildRow('bottom', botTotal)}
            </tbody>
        </table>
    `;
}

function renderPitcherHistory(s) {
    const el = document.getElementById('bso-pitcher-history-list');
    if (!el) return;
    const renderSideBlock = (side) => {
        const p = s.pitchers[side];
        const rows = [
            ...p.history.map((h) => `<li class="flex items-center justify-between text-xs py-1 border-b border-[#DCE3EE]/60 last:border-b-0"><span class="text-[#4B5565] truncate">${escapeHtml(h.name)} <span class="text-[10px] text-[#5C6678]">(${escapeHtml(h.endedAt)}交代)</span></span><span class="font-bold text-[#111827] ants-tabular shrink-0 ml-2">${h.count}球</span></li>`),
            `<li class="flex items-center justify-between text-xs py-1"><span class="font-bold text-[#1E2B7A] truncate">${escapeHtml(p.name)} <span class="text-[10px] px-1.5 py-0.5 rounded bg-[#EEF1FA] text-[#1E2B7A]">登板中</span></span><span class="font-black text-[#1E2B7A] ants-tabular shrink-0 ml-2">${p.count}球</span></li>`,
        ];
        const total = p.history.reduce((acc, h) => acc + h.count, 0) + p.count;
        return `
            <div class="bg-[#F4F6FA] rounded-xl border border-[#DCE3EE] p-3">
                <div class="flex items-center justify-between mb-1.5">
                    <span class="text-xs font-bold text-[#111827]">${escapeHtml(s.teams[side])} 投手陣</span>
                    <span class="text-[11px] font-bold text-[#5C6678] ants-tabular">合計 ${total}球</span>
                </div>
                <ul>${rows.join('')}</ul>
            </div>
        `;
    };
    el.innerHTML = `${renderSideBlock('bottom')}${renderSideBlock('top')}`;
}

function renderBso() {
    const s = bsoStore.state;
    const undoBtn = document.getElementById('btn-bso-undo');
    const undoLabel = document.getElementById('bso-undo-label');
    const undoCount = document.getElementById('bso-undo-count');
    const redoBtn = document.getElementById('btn-bso-redo');
    const noticeBar = document.getElementById('bso-notice-bar');

    const lastHist = bsoStore.history[bsoStore.history.length - 1];
    if (undoBtn) {
        undoBtn.disabled = bsoStore.history.length === 0;
        undoBtn.classList.toggle('opacity-40', bsoStore.history.length === 0);
        undoBtn.classList.toggle('cursor-not-allowed', bsoStore.history.length === 0);
    }
    if (undoLabel) {
        undoLabel.textContent = lastHist ? `直前: ${lastHist.label}` : '履歴なし';
    }
    if (undoCount) {
        undoCount.textContent = `${bsoStore.history.length}件`;
    }
    if (redoBtn) {
        redoBtn.disabled = bsoStore.future.length === 0;
        redoBtn.classList.toggle('opacity-40', bsoStore.future.length === 0);
        redoBtn.classList.toggle('cursor-not-allowed', bsoStore.future.length === 0);
    }
    if (noticeBar) {
        if (bsoStore.lastNotice) {
            noticeBar.textContent = bsoStore.lastNotice;
            noticeBar.classList.remove('hidden');
        } else {
            noticeBar.classList.add('hidden');
        }
    }

    // スコアボード & 得点クイックボタン
    renderScoreboard(s);
    const runTarget = document.getElementById('bso-run-target-label');
    if (runTarget) {
        runTarget.textContent = `${s.teams[s.half]}（${formatInningHalf(s.inning, s.half)}）`;
    }

    // BSOインジケーター
    const inningLabel = document.getElementById('bso-inning-label');
    if (inningLabel) {
        inningLabel.textContent = formatInningHalf(s.inning, s.half);
    }
    renderDots('bso-dots-ball', s.balls, 3, 'bso-dot--ball');
    renderDots('bso-dots-strike', s.strikes, 2, 'bso-dot--strike');
    renderDots('bso-dots-out', s.outs, 2, 'bso-dot--out');

    // 投手・球数
    const pitchSide = resolvePitchSide(s);
    const pitcher = s.pitchers[pitchSide];
    const autoPitchChk = document.getElementById('chk-bso-auto-pitch');
    if (autoPitchChk) autoPitchChk.checked = s.autoPitchOnBSO;

    const targetBtns = [
        ['btn-bso-pitch-target-auto', 'auto'],
        ['btn-bso-pitch-target-bottom', 'bottom'],
        ['btn-bso-pitch-target-top', 'top'],
    ];
    targetBtns.forEach(([id, mode]) => {
        const btn = document.getElementById(id);
        if (!btn) return;
        const active = s.pitchTargetSide === mode;
        btn.className = active
            ? 'px-2.5 py-1 rounded-lg text-xs font-bold bg-[#1E2B7A] text-white border border-[#1E2B7A] transition-colors cursor-pointer whitespace-nowrap'
            : 'px-2.5 py-1 rounded-lg text-xs font-bold bg-white text-[#4B5565] border border-[#DCE3EE] hover:bg-[#EEF1FA] transition-colors cursor-pointer whitespace-nowrap';
        if (mode === 'bottom') btn.textContent = `${s.teams.bottom}投手`;
        if (mode === 'top') btn.textContent = `${s.teams.top}投手`;
    });

    const pNameEl = document.getElementById('bso-pitcher-name');
    const pSideBadge = document.getElementById('bso-pitcher-side-badge');
    const pCountEl = document.getElementById('bso-pitch-count');
    const pWarnEl = document.getElementById('bso-pitch-warn-badge');
    if (pNameEl) pNameEl.textContent = pitcher.name;
    if (pSideBadge) {
        pSideBadge.textContent = `${s.teams[pitchSide]}（${pitchSide === 'bottom' ? '表の守備' : '裏の守備'}）`;
    }
    if (pCountEl) {
        pCountEl.textContent = String(pitcher.count);
        pCountEl.classList.remove('text-[#1E2B7A]', 'text-[#B45309]', 'text-[#C41E24]');
        if (pitcher.count >= PITCH_WARN_RED) {
            pCountEl.classList.add('text-[#C41E24]');
        } else if (pitcher.count >= PITCH_WARN_AMBER) {
            pCountEl.classList.add('text-[#B45309]');
        } else {
            pCountEl.classList.add('text-[#1E2B7A]');
        }
    }
    if (pWarnEl) {
        if (pitcher.count >= PITCH_WARN_RED) {
            pWarnEl.textContent = '70球到達';
            pWarnEl.className = 'text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FEF2F2] text-[#C41E24] border border-[#FECACA]';
        } else if (pitcher.count >= PITCH_WARN_AMBER) {
            pWarnEl.textContent = '残り注意 (60球+)';
            pWarnEl.className = 'text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]';
        } else {
            pWarnEl.className = 'hidden';
        }
    }

    renderPitcherHistory(s);
}

function bindEventsOnce() {
    if (isBound) return;
    isBound = true;

    document.getElementById('btn-bso-undo')?.addEventListener('click', () => {
        const next = undoBsoState(bsoStore);
        if (next !== bsoStore) {
            bsoStore = next;
            saveBsoStore();
            renderBso();
        }
    });
    document.getElementById('btn-bso-redo')?.addEventListener('click', () => {
        const next = redoBsoState(bsoStore);
        if (next !== bsoStore) {
            bsoStore = next;
            saveBsoStore();
            renderBso();
        }
    });
    document.getElementById('btn-bso-reset-game')?.addEventListener('click', () => {
        if (typeof confirm === 'function' && !confirm('試合スコア・BSO・球数をリセットしますか？（リセット後も「戻る」で復元できます）')) return;
        dispatch({ type: 'RESET_GAME' });
    });

    // BSOボタン
    document.getElementById('btn-bso-ball')?.addEventListener('click', () => dispatch({ type: 'BALL' }));
    document.getElementById('btn-bso-strike')?.addEventListener('click', () => dispatch({ type: 'STRIKE' }));
    document.getElementById('btn-bso-foul')?.addEventListener('click', () => dispatch({ type: 'FOUL' }));
    document.getElementById('btn-bso-out')?.addEventListener('click', () => dispatch({ type: 'OUT', countPitch: false }));
    document.getElementById('btn-bso-clear-bs')?.addEventListener('click', () => dispatch({ type: 'CLEAR_BS' }));
    document.getElementById('btn-bso-prev-half')?.addEventListener('click', () => dispatch({ type: 'PREV_HALF' }));
    document.getElementById('btn-bso-next-half')?.addEventListener('click', () => dispatch({ type: 'NEXT_HALF' }));

    // スコアボード操作
    document.getElementById('btn-bso-run-plus')?.addEventListener('click', () => dispatch({ type: 'ADD_RUN' }));
    document.getElementById('btn-bso-run-minus')?.addEventListener('click', () => dispatch({ type: 'SUB_RUN' }));
    document.getElementById('btn-bso-add-inning')?.addEventListener('click', () => dispatch({ type: 'ADD_INNING' }));
    document.getElementById('btn-bso-edit-teams')?.addEventListener('click', () => {
        const top = prompt('先攻チーム名を入力してください', bsoStore.state.teams.top);
        if (top === null) return;
        const bottom = prompt('後攻チーム名を入力してください', bsoStore.state.teams.bottom);
        if (bottom === null) return;
        dispatch({ type: 'RENAME_TEAMS', top, bottom });
    });
    document.getElementById('bso-scoreboard-container')?.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-score-side]');
        if (!btn) return;
        const side = btn.dataset.scoreSide;
        const idx = Number(btn.dataset.scoreIdx);
        const cur = bsoStore.state.scores[side][idx] ?? 0;
        const raw = prompt(`${bsoStore.state.teams[side]} ${idx + 1}回の得点を入力（0以上）`, String(cur));
        if (raw === null) return;
        const num = Number(raw);
        if (!Number.isFinite(num) || num < 0) return;
        dispatch({ type: 'SET_INNING_SCORE', side, inningIndex: idx, value: Math.floor(num) });
    });

    // 球数・投手交代
    document.getElementById('btn-bso-pitch-target-auto')?.addEventListener('click', () => dispatch({ type: 'SET_PITCH_TARGET', side: 'auto' }));
    document.getElementById('btn-bso-pitch-target-bottom')?.addEventListener('click', () => dispatch({ type: 'SET_PITCH_TARGET', side: 'bottom' }));
    document.getElementById('btn-bso-pitch-target-top')?.addEventListener('click', () => dispatch({ type: 'SET_PITCH_TARGET', side: 'top' }));
    document.getElementById('btn-bso-pitch-minus')?.addEventListener('click', () => dispatch({ type: 'PITCH_DEC' }));
    document.getElementById('btn-bso-pitch-plus')?.addEventListener('click', () => dispatch({ type: 'PITCH_INC' }));
    document.getElementById('chk-bso-auto-pitch')?.addEventListener('change', (e) => {
        dispatch({ type: 'TOGGLE_AUTO_PITCH', enabled: e.target.checked });
    });
    document.getElementById('btn-bso-rename-pitcher')?.addEventListener('click', () => {
        const side = resolvePitchSide(bsoStore.state);
        const curName = bsoStore.state.pitchers[side].name;
        const name = prompt(`${bsoStore.state.teams[side]}の現在投手名を入力してください`, curName);
        if (name === null) return;
        dispatch({ type: 'RENAME_PITCHER', side, name });
    });
    document.getElementById('btn-bso-change-pitcher')?.addEventListener('click', () => {
        const side = resolvePitchSide(bsoStore.state);
        const curP = bsoStore.state.pitchers[side];
        const nextDefault = `投手${curP.number + 1}`;
        const name = prompt(
            `${sLabel(bsoStore.state, side)} ${curP.name}（${curP.count}球）から交代します。\n次の投手名を入力してください（空欄で「${nextDefault}」）`,
            nextDefault
        );
        if (name === null) return;
        dispatch({ type: 'CHANGE_PITCHER', side, name });
    });
}

function sLabel(s, side) {
    return s.teams[side] || (side === 'top' ? '先攻' : '後攻');
}

export function initBsoApp() {
    if (!isInitialized) {
        loadBsoStore();
        isInitialized = true;
    }
    bindEventsOnce();
    renderBso();
}
