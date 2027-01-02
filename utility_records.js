// ==========================================
// ユーティリティ: 記録会（遠投・50m走・ベーラン）
// ==========================================

const STORAGE_KEY = 'ants_utility_records_v1';
const MASTER_DATA_KEY = 'UTILITY_RECORDS_V1';

export const RECORD_EVENTS = {
    throw: {
        key: 'throw',
        label: '遠投',
        unit: 'm',
        better: 'max',
        decimals: 1,
        placeholder: '例: 45.5',
        step: '0.1',
    },
    sprint50: {
        key: 'sprint50',
        label: '50m走',
        unit: '秒',
        better: 'min',
        decimals: 2,
        placeholder: '例: 8.15',
        step: '0.01',
    },
    baserun: {
        key: 'baserun',
        label: 'ベーラン',
        unit: '秒',
        better: 'min',
        decimals: 2,
        placeholder: '例: 13.40',
        step: '0.01',
    },
};

export const RECORD_EVENT_LIST = Object.values(RECORD_EVENTS);
export const RECORD_GRADES = ['6年', '5年', '4年', '3年', '2年', '1年', '年長', '年中', 'その他'];

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function makeId(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function gradeRankIndex(grade) {
    const idx = RECORD_GRADES.indexOf(grade);
    return idx === -1 ? RECORD_GRADES.length : idx;
}

export function createInitialRecordsStore() {
    const sid = makeId('sess');
    return {
        version: 1,
        athletes: [], // { id, name, grade }
        sessions: [
            {
                id: sid,
                date: todayStr(),
                title: '記録会',
                records: { throw: {}, sprint50: {}, baserun: {} }, // { [athleteId]: number[] }
            },
        ],
        activeSessionId: sid,
    };
}

export function sanitizeRecordsStore(raw) {
    if (!raw || typeof raw !== 'object') return createInitialRecordsStore();
    const athletes = Array.isArray(raw.athletes)
        ? raw.athletes
            .filter((a) => a && typeof a.name === 'string' && a.name.trim())
            .map((a) => ({
                id: String(a.id || makeId('ath')),
                name: a.name.trim(),
                grade: RECORD_GRADES.includes(a.grade) ? a.grade : 'その他',
            }))
        : [];

    const sanitizeEventMap = (obj) => {
        const out = {};
        if (!obj || typeof obj !== 'object') return out;
        Object.entries(obj).forEach(([athId, arr]) => {
            if (!Array.isArray(arr)) return;
            const nums = arr.map((v) => Number(v)).filter((v) => Number.isFinite(v) && v > 0);
            if (nums.length > 0) out[athId] = nums;
        });
        return out;
    };

    const sessions = Array.isArray(raw.sessions)
        ? raw.sessions
            .filter((s) => s && typeof s === 'object')
            .map((s) => ({
                id: String(s.id || makeId('sess')),
                date: typeof s.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s.date) ? s.date : todayStr(),
                title: typeof s.title === 'string' && s.title.trim() ? s.title.trim() : '記録会',
                records: {
                    throw: sanitizeEventMap(s.records?.throw),
                    sprint50: sanitizeEventMap(s.records?.sprint50),
                    baserun: sanitizeEventMap(s.records?.baserun),
                },
            }))
        : [];

    if (sessions.length === 0) {
        return {
            ...createInitialRecordsStore(),
            athletes,
        };
    }

    const activeSessionId = sessions.some((s) => s.id === raw.activeSessionId)
        ? raw.activeSessionId
        : sessions[0].id;

    return { version: 1, athletes, sessions, activeSessionId };
}

export function getBestAttempt(eventKey, attempts) {
    const meta = RECORD_EVENTS[eventKey];
    if (!meta || !Array.isArray(attempts) || attempts.length === 0) return null;
    const valid = attempts.map((v) => Number(v)).filter((v) => Number.isFinite(v) && v > 0);
    if (valid.length === 0) return null;
    return meta.better === 'min' ? Math.min(...valid) : Math.max(...valid);
}

export function formatRecordValue(eventKey, value) {
    const meta = RECORD_EVENTS[eventKey];
    if (!meta || value === null || value === undefined || !Number.isFinite(Number(value))) return '-';
    return `${Number(value).toFixed(meta.decimals)}${meta.unit}`;
}

export function computeEventRankings(store, { eventKey, gradeFilter = 'ALL', scope = 'session', sessionId = null } = {}) {
    const meta = RECORD_EVENTS[eventKey];
    if (!meta || !store) return [];

    const targetSession = store.sessions.find((s) => s.id === (sessionId || store.activeSessionId)) || store.sessions[0];
    const candidates = (store.athletes || []).filter((a) => gradeFilter === 'ALL' || a.grade === gradeFilter);

    const entries = [];
    candidates.forEach((athlete) => {
        if (scope === 'all') {
            let best = null;
            let bestDate = '';
            let bestAttempts = [];
            store.sessions.forEach((sess) => {
                const list = sess.records?.[eventKey]?.[athlete.id] || [];
                const sessBest = getBestAttempt(eventKey, list);
                if (sessBest === null) return;
                const isBetter = best === null
                    || (meta.better === 'min' ? sessBest < best : sessBest > best);
                if (isBetter) {
                    best = sessBest;
                    bestDate = sess.date;
                    bestAttempts = list.slice();
                }
            });
            if (best !== null) {
                entries.push({ athlete, best, attempts: bestAttempts, sessionDate: bestDate });
            }
        } else if (targetSession) {
            const list = targetSession.records?.[eventKey]?.[athlete.id] || [];
            const best = getBestAttempt(eventKey, list);
            if (best !== null) {
                entries.push({ athlete, best, attempts: list.slice(), sessionDate: targetSession.date });
            }
        }
    });

    entries.sort((a, b) => {
        if (a.best !== b.best) {
            return meta.better === 'min' ? a.best - b.best : b.best - a.best;
        }
        const gDiff = gradeRankIndex(a.athlete.grade) - gradeRankIndex(b.athlete.grade);
        if (gDiff !== 0) return gDiff;
        return a.athlete.name.localeCompare(b.athlete.name, 'ja');
    });

    // 同率順位（1, 1, 3...）を付与
    let currentRank = 0;
    let prevBest = null;
    return entries.map((entry, idx) => {
        if (prevBest === null || entry.best !== prevBest) {
            currentRank = idx + 1;
            prevBest = entry.best;
        }
        return { ...entry, rank: currentRank };
    });
}

export function formatRankingsText(store, { eventKey, gradeFilter = 'ALL', scope = 'session', sessionId = null } = {}) {
    const sess = store.sessions.find((s) => s.id === (sessionId || store.activeSessionId)) || store.sessions[0];
    const scopeLabel = scope === 'all' ? '全記録会ベスト' : `${sess?.date || ''} ${sess?.title || '記録会'}`;
    const gradeLabel = gradeFilter === 'ALL' ? '全学年' : gradeFilter;

    if (eventKey === 'summary') {
        const lines = [`【記録会ランキングまとめ】${scopeLabel}（${gradeLabel}）`];
        RECORD_EVENT_LIST.forEach((ev) => {
            const rows = computeEventRankings(store, { eventKey: ev.key, gradeFilter, scope, sessionId });
            lines.push(`\n■ ${ev.label}`);
            if (rows.length === 0) {
                lines.push('  記録なし');
            } else {
                rows.forEach((r) => {
                    lines.push(`  ${r.rank}位 ${r.athlete.name}（${r.athlete.grade}） ${formatRecordValue(ev.key, r.best)}`);
                });
            }
        });
        return lines.join('\n');
    }

    const meta = RECORD_EVENTS[eventKey];
    if (!meta) return '';
    const rows = computeEventRankings(store, { eventKey, gradeFilter, scope, sessionId });
    const lines = [`【${meta.label}ランキング】${scopeLabel}（${gradeLabel}）`];
    if (rows.length === 0) {
        lines.push('記録なし');
        return lines.join('\n');
    }
    rows.forEach((r) => {
        const detail = r.attempts.map((v, i) => `${i + 1}:${Number(v).toFixed(meta.decimals)}`).join(' / ');
        lines.push(`${r.rank}位 ${r.athlete.name}（${r.athlete.grade}） ${formatRecordValue(eventKey, r.best)} [${detail}]`);
    });
    return lines.join('\n');
}

function csvCell(val) {
    const s = String(val ?? '');
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function formatRankingsCsv(store, { eventKey, gradeFilter = 'ALL', scope = 'session', sessionId = null } = {}) {
    const BOM = '\uFEFF';
    if (eventKey === 'summary') {
        const header = ['選手名', '学年', '遠投ベスト(m)', '遠投順位', '50m走ベスト(秒)', '50m走順位', 'ベーランベスト(秒)', 'ベーラン順位'];
        const maps = {};
        RECORD_EVENT_LIST.forEach((ev) => {
            maps[ev.key] = new Map(
                computeEventRankings(store, { eventKey: ev.key, gradeFilter, scope, sessionId }).map((r) => [r.athlete.id, r])
            );
        });
        const athletes = (store.athletes || [])
            .filter((a) => gradeFilter === 'ALL' || a.grade === gradeFilter)
            .sort((a, b) => gradeRankIndex(a.grade) - gradeRankIndex(b.grade) || a.name.localeCompare(b.name, 'ja'));
        const rows = athletes.map((a) => [
            a.name,
            a.grade,
            maps.throw.get(a.id)?.best ?? '',
            maps.throw.get(a.id)?.rank ?? '',
            maps.sprint50.get(a.id)?.best ?? '',
            maps.sprint50.get(a.id)?.rank ?? '',
            maps.baserun.get(a.id)?.best ?? '',
            maps.baserun.get(a.id)?.rank ?? '',
        ]);
        return BOM + [header, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n');
    }

    const meta = RECORD_EVENTS[eventKey];
    if (!meta) return BOM;
    const rows = computeEventRankings(store, { eventKey, gradeFilter, scope, sessionId });
    const maxAttempts = rows.reduce((m, r) => Math.max(m, r.attempts.length), 0);
    const attemptHeaders = Array.from({ length: maxAttempts }, (_, i) => `${i + 1}回目(${meta.unit})`);
    const header = ['順位', '選手名', '学年', `ベスト(${meta.unit})`, '記録日', ...attemptHeaders];
    const body = rows.map((r) => [
        r.rank,
        r.athlete.name,
        r.athlete.grade,
        r.best.toFixed(meta.decimals),
        r.sessionDate,
        ...Array.from({ length: maxAttempts }, (_, i) => (r.attempts[i] !== undefined ? r.attempts[i].toFixed(meta.decimals) : '')),
    ]);
    return BOM + [header, ...body].map((row) => row.map(csvCell).join(',')).join('\r\n');
}

// ==========================================
// 状態・永続化・ストップウォッチ・UI描画
// ==========================================
let store = createInitialRecordsStore();
let supabaseRef = null;
let subTab = 'input'; // 'input' | 'ranking' | 'athletes'
let inputEvent = 'throw';
let inputGrade = 'ALL';
let rankingEvent = 'throw';
let rankingGrade = 'ALL';
let rankingScope = 'session'; // 'session' | 'all'
let isBound = false;
let isInitialized = false;
let cloudLoaded = false;

// ストップウォッチ
let swRunning = false;
let swStartAt = 0;
let swElapsedMs = 0;
let swTimer = null;

function getActiveSession() {
    return store.sessions.find((s) => s.id === store.activeSessionId) || store.sessions[0];
}

function setSyncBadge(text, tone = 'muted') {
    const el = document.getElementById('records-sync-badge');
    if (!el) return;
    const clsMap = {
        ok: 'bg-[#E6F6F2] text-[#0A7A66] border-[#A7F3D0]',
        saving: 'bg-[#EEF1FA] text-[#1E2B7A] border-[#C7D2FE]',
        local: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]',
        muted: 'bg-[#F4F6FA] text-[#5C6678] border-[#DCE3EE]',
    };
    el.className = `inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold border whitespace-nowrap ${clsMap[tone] || clsMap.muted}`;
    el.textContent = text;
}

function loadLocalStore() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            store = createInitialRecordsStore();
            return;
        }
        store = sanitizeRecordsStore(JSON.parse(raw));
    } catch (e) {
        store = createInitialRecordsStore();
    }
}

function saveLocalStore() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (e) {
        // ignore storage errors
    }
}

async function syncToCloud() {
    saveLocalStore();
    if (!supabaseRef) {
        setSyncBadge('端末保存のみ', 'local');
        return;
    }
    setSyncBadge('保存中…', 'saving');
    try {
        const { error } = await supabaseRef.from('master_data').upsert({
            key: MASTER_DATA_KEY,
            data: store,
        });
        if (error) {
            console.warn('Records cloud save warning:', error);
            setSyncBadge('端末保存（同期失敗）', 'local');
            return;
        }
        setSyncBadge('クラウド同期済', 'ok');
    } catch (e) {
        console.warn('Records cloud save error:', e);
        setSyncBadge('端末保存のみ', 'local');
    }
}

async function loadFromCloud() {
    if (!supabaseRef) {
        setSyncBadge('端末保存のみ', 'local');
        return;
    }
    try {
        const { data, error } = await supabaseRef
            .from('master_data')
            .select('data')
            .eq('key', MASTER_DATA_KEY)
            .single();
        if (!error && data && data.data) {
            store = sanitizeRecordsStore(data.data);
            saveLocalStore();
            setSyncBadge('クラウド同期済', 'ok');
            renderAll();
        } else {
            setSyncBadge('端末保存（未同期）', 'muted');
        }
    } catch (e) {
        setSyncBadge('端末保存のみ', 'local');
    }
}

function getPresentGrades() {
    const present = new Set(store.athletes.map((a) => a.grade));
    return RECORD_GRADES.filter((g) => present.has(g));
}

function renderSessionBar() {
    const sel = document.getElementById('records-session-select');
    const dateInput = document.getElementById('records-session-date');
    const titleInput = document.getElementById('records-session-title');
    const active = getActiveSession();

    if (sel) {
        const sorted = store.sessions.slice().sort((a, b) => b.date.localeCompare(a.date));
        sel.innerHTML = sorted.map((s) => `<option value="${escapeHtml(s.id)}" ${s.id === active?.id ? 'selected' : ''}>${escapeHtml(s.date)}｜${escapeHtml(s.title)}</option>`).join('');
    }
    if (dateInput && active) dateInput.value = active.date;
    if (titleInput && active) titleInput.value = active.title;
}

function renderSubTabs() {
    ['input', 'ranking', 'athletes'].forEach((id) => {
        const btn = document.getElementById(`tab-records-${id}`);
        const panel = document.getElementById(`records-subpanel-${id}`);
        const active = id === subTab;
        if (btn) {
            btn.className = active
                ? 'flex-1 py-2 px-3 rounded-lg text-xs sm:text-sm font-bold bg-[#1E2B7A] text-white shadow-sm transition-colors cursor-pointer whitespace-nowrap'
                : 'flex-1 py-2 px-3 rounded-lg text-xs sm:text-sm font-bold bg-transparent text-[#4B5565] hover:bg-white hover:text-[#1E2B7A] transition-colors cursor-pointer whitespace-nowrap';
        }
        if (panel) panel.classList.toggle('hidden', !active);
    });
}

function renderEventPills(containerId, activeKey, includeSummary = false) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const list = includeSummary
        ? [...RECORD_EVENT_LIST, { key: 'summary', label: '3種目まとめ', unit: '' }]
        : RECORD_EVENT_LIST;
    el.innerHTML = list.map((ev) => {
        const active = ev.key === activeKey;
        const cls = active
            ? 'bg-[#1E2B7A] text-white border-[#1E2B7A] shadow-sm'
            : 'bg-white text-[#4B5565] border-[#DCE3EE] hover:bg-[#EEF1FA] hover:text-[#1E2B7A]';
        return `<button type="button" data-event-key="${ev.key}" class="px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${cls}">${ev.label}${ev.unit ? ` (${ev.unit})` : ''}</button>`;
    }).join('');
}

function renderGradePills(containerId, activeGrade) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const grades = ['ALL', ...getPresentGrades()];
    el.innerHTML = grades.map((g) => {
        const active = g === activeGrade;
        const label = g === 'ALL' ? '全学年' : g;
        const cls = active
            ? 'bg-[#0A7A66] text-white border-[#0A7A66]'
            : 'bg-[#F4F6FA] text-[#4B5565] border-[#DCE3EE] hover:bg-[#E6F6F2] hover:text-[#0A7A66]';
        return `<button type="button" data-grade="${escapeHtml(g)}" class="px-2.5 py-1 rounded-full border text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${cls}">${escapeHtml(label)}</button>`;
    }).join('');
}

function renderStopwatchSection() {
    const wrap = document.getElementById('records-stopwatch-wrap');
    const athSelect = document.getElementById('records-sw-athlete');
    const show = inputEvent === 'sprint50' || inputEvent === 'baserun';
    if (wrap) wrap.classList.toggle('hidden', !show);
    if (athSelect) {
        const prev = athSelect.value;
        const filtered = store.athletes
            .filter((a) => inputGrade === 'ALL' || a.grade === inputGrade)
            .sort((a, b) => gradeRankIndex(a.grade) - gradeRankIndex(b.grade) || a.name.localeCompare(b.name, 'ja'));
        athSelect.innerHTML = filtered.length === 0
            ? '<option value="">選手を先に登録してください</option>'
            : filtered.map((a) => `<option value="${escapeHtml(a.id)}" ${a.id === prev ? 'selected' : ''}>${escapeHtml(a.name)}（${escapeHtml(a.grade)}）</option>`).join('');
    }
    updateStopwatchDisplay();
}

function updateStopwatchDisplay() {
    const el = document.getElementById('records-sw-display');
    const toggleBtn = document.getElementById('btn-records-sw-toggle');
    const saveBtn = document.getElementById('btn-records-sw-save');
    const currentMs = swRunning ? swElapsedMs + (Date.now() - swStartAt) : swElapsedMs;
    if (el) el.textContent = `${(currentMs / 1000).toFixed(2)}`;
    if (toggleBtn) {
        toggleBtn.textContent = swRunning ? '■ ストップ' : (swElapsedMs > 0 ? '▶ 再開' : '▶ スタート');
        toggleBtn.className = swRunning
            ? 'bg-[#C41E24] hover:bg-[#A6191E] text-white font-bold px-4 py-2 rounded-lg text-xs sm:text-sm cursor-pointer transition-colors whitespace-nowrap'
            : 'ants-btn-primary font-bold px-4 py-2 rounded-lg text-xs sm:text-sm cursor-pointer whitespace-nowrap';
    }
    if (saveBtn) {
        const canSave = !swRunning && swElapsedMs > 0 && store.athletes.length > 0;
        saveBtn.disabled = !canSave;
        saveBtn.classList.toggle('opacity-40', !canSave);
        saveBtn.classList.toggle('cursor-not-allowed', !canSave);
    }
}

export function stopRecordsStopwatch() {
    if (swRunning) {
        swElapsedMs += Date.now() - swStartAt;
        swRunning = false;
    }
    if (swTimer) {
        clearInterval(swTimer);
        swTimer = null;
    }
    updateStopwatchDisplay();
}

function renderInputList() {
    renderEventPills('records-input-events', inputEvent, false);
    renderGradePills('records-input-grades', inputGrade);
    renderStopwatchSection();

    const listEl = document.getElementById('records-input-list');
    if (!listEl) return;

    if (store.athletes.length === 0) {
        listEl.innerHTML = `
            <div class="bg-white rounded-2xl border border-dashed border-[#DCE3EE] p-6 text-center space-y-3">
                <p class="text-sm font-bold text-[#4B5565]">まだ選手が登録されていません</p>
                <p class="text-xs text-[#5C6678]">先に「選手登録」タブで名前と学年を登録してください。</p>
                <button type="button" id="btn-records-goto-athletes" class="ants-btn-primary px-4 py-2 rounded-lg text-xs font-bold cursor-pointer">👥 選手登録へ進む</button>
            </div>
        `;
        return;
    }

    const session = getActiveSession();
    const meta = RECORD_EVENTS[inputEvent];
    const filtered = store.athletes
        .filter((a) => inputGrade === 'ALL' || a.grade === inputGrade)
        .sort((a, b) => gradeRankIndex(a.grade) - gradeRankIndex(b.grade) || a.name.localeCompare(b.name, 'ja'));

    if (filtered.length === 0) {
        listEl.innerHTML = '<div class="bg-white rounded-xl border border-[#DCE3EE] p-5 text-center text-xs text-[#5C6678]">該当学年の選手がいません</div>';
        return;
    }

    listEl.innerHTML = filtered.map((athlete) => {
        const attempts = session?.records?.[inputEvent]?.[athlete.id] || [];
        const best = getBestAttempt(inputEvent, attempts);
        const nextNum = attempts.length + 1;
        const chips = attempts.length === 0
            ? '<span class="text-[11px] text-[#5C6678]">まだ記録なし</span>'
            : attempts.map((val, idx) => {
                const isBest = best !== null && val === best;
                const chipCls = isBest
                    ? 'bg-[#EEF1FA] border-[#1E2B7A] text-[#1E2B7A]'
                    : 'bg-[#F4F6FA] border-[#DCE3EE] text-[#4B5565]';
                return `
                    <span class="inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-xs font-bold ants-tabular ${chipCls}">
                        <button type="button" data-action="edit-attempt" data-athlete-id="${escapeHtml(athlete.id)}" data-idx="${idx}" class="cursor-pointer hover:underline">${idx + 1}回目: ${Number(val).toFixed(meta.decimals)}${meta.unit}</button>
                        <button type="button" data-action="del-attempt" data-athlete-id="${escapeHtml(athlete.id)}" data-idx="${idx}" class="text-[#5C6678] hover:text-[#C41E24] font-bold pl-0.5 cursor-pointer" title="削除">×</button>
                    </span>
                `;
            }).join('');

        return `
            <div class="bg-white rounded-2xl border border-[#DCE3EE] shadow-sm p-3.5 flex flex-col gap-2.5">
                <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#EEF1FA] text-[#1E2B7A] border border-[#C7D2FE] shrink-0">${escapeHtml(athlete.grade)}</span>
                        <span class="text-sm sm:text-base font-bold text-[#111827] truncate">${escapeHtml(athlete.name)}</span>
                    </div>
                    <div class="text-right shrink-0">
                        <span class="text-[10px] font-bold text-[#5C6678] block leading-none">ベスト</span>
                        <span class="text-sm sm:text-base font-black text-[#1E2B7A] ants-tabular">${best !== null ? formatRecordValue(inputEvent, best) : '-'}</span>
                    </div>
                </div>
                <div class="flex flex-wrap gap-1.5">${chips}</div>
                <form data-action="add-attempt" data-athlete-id="${escapeHtml(athlete.id)}" class="flex items-center gap-2">
                    <input type="number" name="val" step="${meta.step}" min="0.01" inputmode="decimal" placeholder="${meta.placeholder}" class="flex-1 min-w-0 border border-[#DCE3EE] rounded-lg px-3 py-2 text-base sm:text-sm bg-white focus:ring-2 focus:ring-[#21349E]/20 focus:border-[#21349E] outline-none ants-tabular">
                    <button type="submit" class="shrink-0 bg-[#0A7A66] hover:bg-[#086352] text-white font-bold px-3.5 py-2 rounded-lg text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap">＋ ${nextNum}回目</button>
                </form>
            </div>
        `;
    }).join('');
}

function renderRankingPanel() {
    renderEventPills('records-ranking-events', rankingEvent, true);
    renderGradePills('records-ranking-grades', rankingGrade);

    const sessBtn = document.getElementById('records-ranking-scope-session');
    const allBtn = document.getElementById('records-ranking-scope-all');
    if (sessBtn && allBtn) {
        sessBtn.className = rankingScope === 'session'
            ? 'px-3 py-1 rounded-lg text-xs font-bold bg-[#1E2B7A] text-white cursor-pointer'
            : 'px-3 py-1 rounded-lg text-xs font-bold bg-white text-[#4B5565] hover:bg-[#EEF1FA] cursor-pointer';
        allBtn.className = rankingScope === 'all'
            ? 'px-3 py-1 rounded-lg text-xs font-bold bg-[#1E2B7A] text-white cursor-pointer'
            : 'px-3 py-1 rounded-lg text-xs font-bold bg-white text-[#4B5565] hover:bg-[#EEF1FA] cursor-pointer';
    }

    const container = document.getElementById('records-ranking-container');
    if (!container) return;

    if (rankingEvent === 'summary') {
        const blocks = RECORD_EVENT_LIST.map((ev) => {
            const rows = computeEventRankings(store, { eventKey: ev.key, gradeFilter: rankingGrade, scope: rankingScope });
            const listHtml = rows.length === 0
                ? '<p class="text-xs text-[#5C6678] py-2">記録なし</p>'
                : rows.slice(0, 10).map((r) => `
                    <div class="flex items-center justify-between gap-2 py-1.5 border-b border-[#DCE3EE]/60 last:border-b-0 text-xs">
                        <div class="flex items-center gap-2 min-w-0">
                            <span class="w-7 text-center font-black ants-tabular ${r.rank <= 3 ? 'text-[#1E2B7A]' : 'text-[#5C6678]'}">${r.rank}位</span>
                            <span class="font-bold text-[#111827] truncate">${escapeHtml(r.athlete.name)}</span>
                            <span class="text-[10px] px-1.5 py-0.5 rounded bg-[#F4F6FA] text-[#4B5565] border border-[#DCE3EE] shrink-0">${escapeHtml(r.athlete.grade)}</span>
                        </div>
                        <span class="font-black text-[#1E2B7A] ants-tabular shrink-0">${formatRecordValue(ev.key, r.best)}</span>
                    </div>
                `).join('');
            return `
                <div class="bg-white rounded-2xl border border-[#DCE3EE] shadow-sm p-3.5">
                    <h4 class="text-sm font-black text-[#1E2B7A] pb-2 mb-1 border-b border-[#DCE3EE]">${ev.label}（${ev.unit}）</h4>
                    ${listHtml}
                </div>
            `;
        }).join('');
        container.innerHTML = `<div class="grid grid-cols-1 md:grid-cols-3 gap-3">${blocks}</div>`;
        return;
    }

    const meta = RECORD_EVENTS[rankingEvent];
    const rows = computeEventRankings(store, { eventKey: rankingEvent, gradeFilter: rankingGrade, scope: rankingScope });
    if (rows.length === 0) {
        container.innerHTML = '<div class="bg-white rounded-2xl border border-dashed border-[#DCE3EE] p-6 text-center text-xs text-[#5C6678]">表示できる記録がありません。先に「記録入力」タブで記録を追加してください。</div>';
        return;
    }

    const badgeCls = (rank) => {
        if (rank === 1) return 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]';
        if (rank === 2) return 'bg-[#EDF1F7] text-[#334155] border-[#CBD5E1]';
        if (rank === 3) return 'bg-[#FFEDD5] text-[#9A3412] border-[#FED7AA]';
        return 'bg-white text-[#5C6678] border-[#DCE3EE]';
    };

    const trs = rows.map((r) => {
        const attemptsText = r.attempts.map((v, i) => `${i + 1}:${Number(v).toFixed(meta.decimals)}`).join(' / ');
        return `
            <tr class="border-b border-[#DCE3EE] last:border-b-0">
                <td class="px-2.5 py-2.5 text-center w-14">
                    <span class="inline-flex items-center justify-center min-w-[2.2rem] px-1.5 py-0.5 rounded-full border text-xs font-black ants-tabular ${badgeCls(r.rank)}">${r.rank}位</span>
                </td>
                <td class="px-2 py-2.5">
                    <div class="font-bold text-sm text-[#111827]">${escapeHtml(r.athlete.name)}</div>
                    <div class="flex items-center gap-1.5 mt-0.5">
                        <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#EEF1FA] text-[#1E2B7A]">${escapeHtml(r.athlete.grade)}</span>
                        ${rankingScope === 'all' ? `<span class="text-[10px] text-[#5C6678] ants-tabular">${escapeHtml(r.sessionDate)}</span>` : ''}
                    </div>
                </td>
                <td class="px-2.5 py-2.5 text-right whitespace-nowrap">
                    <div class="text-base font-black text-[#1E2B7A] ants-tabular">${formatRecordValue(rankingEvent, r.best)}</div>
                    <div class="text-[10px] text-[#5C6678] ants-tabular">${escapeHtml(attemptsText)}</div>
                </td>
            </tr>
        `;
    }).join('');

    container.innerHTML = `
        <div class="bg-white rounded-2xl border border-[#DCE3EE] shadow-sm overflow-hidden">
            <table class="w-full border-collapse">
                <thead class="bg-[#F4F6FA] border-b border-[#DCE3EE] text-[11px] text-[#4B5565] font-bold">
                    <tr>
                        <th class="px-2.5 py-2 text-center w-14">順位</th>
                        <th class="px-2 py-2 text-left">選手</th>
                        <th class="px-2.5 py-2 text-right">ベスト（試技一覧）</th>
                    </tr>
                </thead>
                <tbody>${trs}</tbody>
            </table>
        </div>
    `;
}

function renderAthletesPanel() {
    const countEl = document.getElementById('records-athlete-count');
    const listEl = document.getElementById('records-athletes-list');
    if (countEl) countEl.textContent = `${store.athletes.length}名`;
    if (!listEl) return;

    if (store.athletes.length === 0) {
        listEl.innerHTML = '<div class="text-center text-xs text-[#5C6678] py-4">登録選手はいません。上のフォームまたはまとめて登録から追加できます。</div>';
        return;
    }

    const sorted = store.athletes.slice().sort((a, b) => gradeRankIndex(a.grade) - gradeRankIndex(b.grade) || a.name.localeCompare(b.name, 'ja'));
    listEl.innerHTML = sorted.map((a) => `
        <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#F4F6FA] border border-[#DCE3EE]">
            <div class="flex items-center gap-2 min-w-0">
                <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white text-[#1E2B7A] border border-[#C7D2FE] shrink-0">${escapeHtml(a.grade)}</span>
                <span class="text-sm font-bold text-[#111827] truncate">${escapeHtml(a.name)}</span>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
                <button type="button" data-action="edit-athlete" data-athlete-id="${escapeHtml(a.id)}" class="px-2 py-1 rounded-lg bg-white border border-[#DCE3EE] text-[11px] font-bold text-[#4B5565] hover:text-[#1E2B7A] cursor-pointer">編集</button>
                <button type="button" data-action="del-athlete" data-athlete-id="${escapeHtml(a.id)}" class="px-2 py-1 rounded-lg bg-white border border-[#FECACA] text-[11px] font-bold text-[#C41E24] hover:bg-[#FEF2F2] cursor-pointer">削除</button>
            </div>
        </div>
    `).join('');
}

function renderAll() {
    renderSessionBar();
    renderSubTabs();
    if (subTab === 'input') renderInputList();
    if (subTab === 'ranking') renderRankingPanel();
    if (subTab === 'athletes') renderAthletesPanel();
}

function populateGradeSelect(selectId, defaultGrade = '6年') {
    const sel = document.getElementById(selectId);
    if (!sel) return;
    sel.innerHTML = RECORD_GRADES.map((g) => `<option value="${g}" ${g === defaultGrade ? 'selected' : ''}>${g}</option>`).join('');
}

function addAttemptToSession(athleteId, value) {
    const num = Number(value);
    if (!Number.isFinite(num) || num <= 0) return false;
    const session = getActiveSession();
    if (!session) return false;
    if (!session.records[inputEvent]) session.records[inputEvent] = {};
    if (!Array.isArray(session.records[inputEvent][athleteId])) {
        session.records[inputEvent][athleteId] = [];
    }
    const meta = RECORD_EVENTS[inputEvent];
    const rounded = Number(num.toFixed(meta.decimals));
    session.records[inputEvent][athleteId].push(rounded);
    syncToCloud();
    renderInputList();
    return true;
}

function bindEventsOnce() {
    if (isBound) return;
    isBound = true;

    // 記録会セッション切替・編集
    document.getElementById('records-session-select')?.addEventListener('change', (e) => {
        store.activeSessionId = e.target.value;
        saveLocalStore();
        renderAll();
    });
    document.getElementById('records-session-date')?.addEventListener('change', (e) => {
        const s = getActiveSession();
        if (!s || !e.target.value) return;
        s.date = e.target.value;
        syncToCloud();
        renderSessionBar();
    });
    document.getElementById('records-session-title')?.addEventListener('change', (e) => {
        const s = getActiveSession();
        if (!s) return;
        s.title = e.target.value.trim() || '記録会';
        syncToCloud();
        renderSessionBar();
    });
    document.getElementById('btn-records-new-session')?.addEventListener('click', () => {
        const date = prompt('新しい記録会の日付 (YYYY-MM-DD)', todayStr());
        if (date === null) return;
        const cleanDate = /^\d{4}-\d{2}-\d{2}$/.test(date.trim()) ? date.trim() : todayStr();
        const title = prompt('記録会の名称（例: 春合宿記録会）', '記録会');
        if (title === null) return;
        const sid = makeId('sess');
        store.sessions.unshift({
            id: sid,
            date: cleanDate,
            title: title.trim() || '記録会',
            records: { throw: {}, sprint50: {}, baserun: {} },
        });
        store.activeSessionId = sid;
        syncToCloud();
        renderAll();
    });
    document.getElementById('btn-records-delete-session')?.addEventListener('click', () => {
        if (store.sessions.length <= 1) {
            alert('最後の1件は削除できません。日付や名称を変更して利用してください。');
            return;
        }
        const active = getActiveSession();
        if (!active) return;
        if (!confirm(`「${active.date}｜${active.title}」を削除しますか？`)) return;
        store.sessions = store.sessions.filter((s) => s.id !== active.id);
        store.activeSessionId = store.sessions[0].id;
        syncToCloud();
        renderAll();
    });

    // サブタブ切替
    ['input', 'ranking', 'athletes'].forEach((id) => {
        document.getElementById(`tab-records-${id}`)?.addEventListener('click', () => {
            subTab = id;
            renderAll();
        });
    });

    // 記録入力フィルター
    document.getElementById('records-input-events')?.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-event-key]');
        if (!btn) return;
        inputEvent = btn.dataset.eventKey;
        renderInputList();
    });
    document.getElementById('records-input-grades')?.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-grade]');
        if (!btn) return;
        inputGrade = btn.dataset.grade;
        renderInputList();
    });

    // ストップウォッチ
    document.getElementById('btn-records-sw-toggle')?.addEventListener('click', () => {
        if (swRunning) {
            swElapsedMs += Date.now() - swStartAt;
            swRunning = false;
            if (swTimer) {
                clearInterval(swTimer);
                swTimer = null;
            }
        } else {
            swStartAt = Date.now();
            swRunning = true;
            if (!swTimer) {
                swTimer = setInterval(updateStopwatchDisplay, 50);
            }
        }
        updateStopwatchDisplay();
    });
    document.getElementById('btn-records-sw-reset')?.addEventListener('click', () => {
        swRunning = false;
        swElapsedMs = 0;
        if (swTimer) {
            clearInterval(swTimer);
            swTimer = null;
        }
        updateStopwatchDisplay();
    });
    document.getElementById('btn-records-sw-save')?.addEventListener('click', () => {
        const athId = document.getElementById('records-sw-athlete')?.value;
        if (!athId || swElapsedMs <= 0 || swRunning) return;
        const sec = (swElapsedMs / 1000).toFixed(2);
        if (addAttemptToSession(athId, sec)) {
            swElapsedMs = 0;
            updateStopwatchDisplay();
        }
    });

    // 記録追加・編集・削除（イベント委譲）
    document.getElementById('records-input-list')?.addEventListener('submit', (e) => {
        const form = e.target.closest('form[data-action="add-attempt"]');
        if (!form) return;
        e.preventDefault();
        const athId = form.dataset.athleteId;
        const input = form.querySelector('input[name="val"]');
        if (!input || !input.value) return;
        if (addAttemptToSession(athId, input.value)) {
            input.value = '';
        }
    });
    document.getElementById('records-input-list')?.addEventListener('click', (e) => {
        if (e.target.closest('#btn-records-goto-athletes')) {
            subTab = 'athletes';
            renderAll();
            return;
        }
        const editBtn = e.target.closest('button[data-action="edit-attempt"]');
        if (editBtn) {
            const session = getActiveSession();
            const athId = editBtn.dataset.athleteId;
            const idx = Number(editBtn.dataset.idx);
            const list = session?.records?.[inputEvent]?.[athId];
            if (!list || list[idx] === undefined) return;
            const meta = RECORD_EVENTS[inputEvent];
            const raw = prompt(`${idx + 1}回目の記録を修正（${meta.unit}）`, String(list[idx]));
            if (raw === null) return;
            const num = Number(raw);
            if (!Number.isFinite(num) || num <= 0) return;
            list[idx] = Number(num.toFixed(meta.decimals));
            syncToCloud();
            renderInputList();
            return;
        }
        const delBtn = e.target.closest('button[data-action="del-attempt"]');
        if (delBtn) {
            const session = getActiveSession();
            const athId = delBtn.dataset.athleteId;
            const idx = Number(delBtn.dataset.idx);
            const list = session?.records?.[inputEvent]?.[athId];
            if (!list) return;
            list.splice(idx, 1);
            if (list.length === 0) delete session.records[inputEvent][athId];
            syncToCloud();
            renderInputList();
        }
    });

    // ランキング操作
    document.getElementById('records-ranking-events')?.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-event-key]');
        if (!btn) return;
        rankingEvent = btn.dataset.eventKey;
        renderRankingPanel();
    });
    document.getElementById('records-ranking-grades')?.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-grade]');
        if (!btn) return;
        rankingGrade = btn.dataset.grade;
        renderRankingPanel();
    });
    document.getElementById('records-ranking-scope-session')?.addEventListener('click', () => {
        rankingScope = 'session';
        renderRankingPanel();
    });
    document.getElementById('records-ranking-scope-all')?.addEventListener('click', () => {
        rankingScope = 'all';
        renderRankingPanel();
    });
    document.getElementById('btn-records-copy-ranking')?.addEventListener('click', async () => {
        const text = formatRankingsText(store, { eventKey: rankingEvent, gradeFilter: rankingGrade, scope: rankingScope });
        try {
            await navigator.clipboard.writeText(text);
            alert('ランキングをコピーしました！LINEなどに貼り付けできます。');
        } catch (e) {
            prompt('以下をコピーしてください', text);
        }
    });
    document.getElementById('btn-records-export-csv')?.addEventListener('click', () => {
        const csv = formatRankingsCsv(store, { eventKey: rankingEvent, gradeFilter: rankingGrade, scope: rankingScope });
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        const sess = getActiveSession();
        a.href = url;
        a.download = `records_${rankingEvent}_${sess?.date || todayStr()}.csv`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
    });

    // 選手登録（1名）
    document.getElementById('btn-record-add-athlete')?.addEventListener('click', () => {
        const nameEl = document.getElementById('input-record-athlete-name');
        const gradeEl = document.getElementById('select-record-athlete-grade');
        const name = nameEl?.value.trim();
        const grade = gradeEl?.value || '6年';
        if (!name) return;
        store.athletes.push({ id: makeId('ath'), name, grade });
        if (nameEl) nameEl.value = '';
        syncToCloud();
        renderAthletesPanel();
    });
    document.getElementById('input-record-athlete-name')?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            document.getElementById('btn-record-add-athlete')?.click();
        }
    });

    // 選手まとめて登録
    document.getElementById('btn-record-bulk-add')?.addEventListener('click', () => {
        const textarea = document.getElementById('input-record-bulk-text');
        const defaultGrade = document.getElementById('records-bulk-default-grade')?.value || '6年';
        if (!textarea || !textarea.value.trim()) return;
        const lines = textarea.value.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
        let added = 0;
        lines.forEach((line) => {
            const parts = line.split(/[,、\t\s]+/).map((p) => p.trim()).filter(Boolean);
            const name = parts[0];
            if (!name) return;
            const rawGrade = parts[1] || '';
            const grade = RECORD_GRADES.includes(rawGrade) ? rawGrade : defaultGrade;
            if (!store.athletes.some((a) => a.name === name && a.grade === grade)) {
                store.athletes.push({ id: makeId('ath'), name, grade });
                added += 1;
            }
        });
        textarea.value = '';
        if (added > 0) {
            syncToCloud();
            renderAthletesPanel();
            alert(`${added}名の選手を登録しました。`);
        }
    });

    // ポジション設定（sim_players）から取り込み
    document.getElementById('btn-record-import-sim-players')?.addEventListener('click', async () => {
        if (!supabaseRef) {
            alert('クラウド未接続のため取り込みできません。');
            return;
        }
        const defaultGrade = document.getElementById('records-bulk-default-grade')?.value || '6年';
        try {
            const { data, error } = await supabaseRef.from('sim_players').select('name').order('created_at', { ascending: true });
            if (error || !data || data.length === 0) {
                alert('取り込めるチーム選手データが見つかりませんでした。');
                return;
            }
            const existing = new Set(store.athletes.map((a) => a.name));
            const newPlayers = data.map((p) => (p.name || '').trim()).filter((n) => n && !existing.has(n));
            if (newPlayers.length === 0) {
                alert('すべての選手はすでに登録済みです。');
                return;
            }
            if (!confirm(`${newPlayers.length}名を学年「${defaultGrade}」で取り込みますか？（後で個別に学年変更できます）`)) return;
            newPlayers.forEach((name) => {
                store.athletes.push({ id: makeId('ath'), name, grade: defaultGrade });
            });
            syncToCloud();
            renderAthletesPanel();
        } catch (e) {
            alert('選手データの取得に失敗しました。');
        }
    });

    // 選手編集・削除
    document.getElementById('records-athletes-list')?.addEventListener('click', (e) => {
        const editBtn = e.target.closest('button[data-action="edit-athlete"]');
        if (editBtn) {
            const ath = store.athletes.find((a) => a.id === editBtn.dataset.athleteId);
            if (!ath) return;
            const newName = prompt('選手名を修正', ath.name);
            if (newName === null || !newName.trim()) return;
            const newGrade = prompt(`学年を入力（${RECORD_GRADES.join(' / ')}）`, ath.grade);
            if (newGrade === null) return;
            ath.name = newName.trim();
            if (RECORD_GRADES.includes(newGrade.trim())) ath.grade = newGrade.trim();
            syncToCloud();
            renderAll();
            return;
        }
        const delBtn = e.target.closest('button[data-action="del-athlete"]');
        if (delBtn) {
            const athId = delBtn.dataset.athleteId;
            const ath = store.athletes.find((a) => a.id === athId);
            if (!ath) return;
            const hasRecords = store.sessions.some((s) =>
                Object.values(s.records || {}).some((map) => Array.isArray(map[athId]) && map[athId].length > 0)
            );
            if (hasRecords && !confirm(`「${ath.name}」には記録データがあります。選手と記録を削除しますか？`)) return;
            store.athletes = store.athletes.filter((a) => a.id !== athId);
            store.sessions.forEach((s) => {
                RECORD_EVENT_LIST.forEach((ev) => {
                    if (s.records?.[ev.key]) delete s.records[ev.key][athId];
                });
            });
            syncToCloud();
            renderAll();
        }
    });
}

export function initRecordsApp(ctx = {}) {
    if (ctx.supabaseClient) {
        supabaseRef = ctx.supabaseClient;
    }
    if (!isInitialized) {
        loadLocalStore();
        populateGradeSelect('select-record-athlete-grade', '6年');
        populateGradeSelect('records-bulk-default-grade', '6年');
        isInitialized = true;
    }
    bindEventsOnce();
    renderAll();
    if (supabaseRef && !cloudLoaded) {
        cloudLoaded = true;
        loadFromCloud();
    }
}
