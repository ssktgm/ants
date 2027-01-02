// ==========================================
// サーキットトレーニング 休憩管理タイマーモジュール
// ==========================================

const STORAGE_KEY = 'ants_training_settings_v1';
const MAX_GROUPS = 16;
const MIN_GROUPS = 1;
const MIN_REST_SEC = 5;
const MAX_REST_SEC = 600;
const DOUBLE_TAP_MS = 500;
const MAX_LOGS = 50;

const GROUP_COLORS = [
    { badge: 'bg-[#1E2B7A] text-white', border: 'border-[#C7D2FE]', bar: 'bg-[#1E2B7A]', soft: 'bg-[#EEF1FA] text-[#1E2B7A]' },
    { badge: 'bg-blue-600 text-white', border: 'border-blue-300', bar: 'bg-blue-500', soft: 'bg-blue-50 text-blue-800' },
    { badge: 'bg-emerald-600 text-white', border: 'border-emerald-300', bar: 'bg-emerald-500', soft: 'bg-emerald-50 text-emerald-800' },
    { badge: 'bg-amber-500 text-white', border: 'border-amber-300', bar: 'bg-amber-500', soft: 'bg-amber-50 text-amber-800' },
    { badge: 'bg-purple-600 text-white', border: 'border-purple-300', bar: 'bg-purple-500', soft: 'bg-purple-50 text-purple-800' },
    { badge: 'bg-cyan-600 text-white', border: 'border-cyan-300', bar: 'bg-cyan-500', soft: 'bg-cyan-50 text-cyan-800' },
    { badge: 'bg-orange-600 text-white', border: 'border-orange-300', bar: 'bg-orange-500', soft: 'bg-orange-50 text-orange-800' },
    { badge: 'bg-indigo-600 text-white', border: 'border-indigo-300', bar: 'bg-indigo-500', soft: 'bg-indigo-50 text-indigo-800' },
];

function defaultSettings() {
    return {
        groupCount: 3,
        restSeconds: 30,
        warningEnabled: true,
        warningSeconds: 5,
        startSoundEnabled: true,
        voiceEnabled: true,
        customNames: {},
    };
}

let settings = defaultSettings();
let groups = [];
let logs = [];
let tickInterval = null;
let audioCtx = null;
let whistleNoiseBuffer = null;
let wakeLockSentinel = null;
let isBound = false;
let isInitialized = false;

// ==========================================
// ユーティリティ
// ==========================================
function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function defaultGroupLabel(index) {
    const letter = String.fromCharCode(65 + index); // A..P
    return `${letter}組`;
}

function getGroupLabel(index) {
    const custom = settings.customNames?.[String(index)];
    return custom && custom.trim() ? custom.trim() : defaultGroupLabel(index);
}

function createGroup(index) {
    return {
        id: `group-${index}`,
        index,
        label: getGroupLabel(index),
        colorIdx: index % GROUP_COLORS.length,
        status: 'idle', // 'idle' | 'running' | 'resting'
        reps: 0,
        runStartAt: null,
        prevRunStartAt: null,
        restStartAt: null,
        restEndAt: null,
        restDurationMs: settings.restSeconds * 1000,
        lastLapMs: null,
        justStartedUntil: 0,
        preWarnFired: false,
        lastTickSec: null,
        lastTapAt: 0,
    };
}

function formatMsShort(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    const tenths = Math.floor((Math.max(0, ms) % 1000) / 100);
    if (min > 0) {
        return `${min}:${String(sec).padStart(2, '0')}`;
    }
    return `${sec}.${tenths}`;
}

function formatSecCeil(ms) {
    return Math.max(0, Math.ceil(ms / 1000));
}

function formatClockTime(epochMs) {
    const d = new Date(epochMs);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
}

function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
}

// ==========================================
// 設定の保存・読込
// ==========================================
function loadSettings() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            settings = defaultSettings();
            return;
        }
        const parsed = JSON.parse(raw);
        const defaults = defaultSettings();
        settings = {
            groupCount: clamp(Number(parsed.groupCount) || defaults.groupCount, MIN_GROUPS, MAX_GROUPS),
            restSeconds: clamp(Number(parsed.restSeconds) || defaults.restSeconds, MIN_REST_SEC, MAX_REST_SEC),
            warningEnabled: typeof parsed.warningEnabled === 'boolean' ? parsed.warningEnabled : defaults.warningEnabled,
            warningSeconds: [3, 5, 10].includes(Number(parsed.warningSeconds)) ? Number(parsed.warningSeconds) : defaults.warningSeconds,
            startSoundEnabled: typeof parsed.startSoundEnabled === 'boolean' ? parsed.startSoundEnabled : defaults.startSoundEnabled,
            voiceEnabled: typeof parsed.voiceEnabled === 'boolean' ? parsed.voiceEnabled : defaults.voiceEnabled,
            customNames: parsed.customNames && typeof parsed.customNames === 'object' ? parsed.customNames : {},
        };
    } catch (e) {
        console.warn('Training settings load failed:', e);
        settings = defaultSettings();
    }
}

function saveSettings() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (e) {
        console.warn('Training settings save failed:', e);
    }
}

// ==========================================
// 音響・音声エンジン (Web Audio API + Web Speech API)
// ==========================================
function unlockAudio() {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        if (!audioCtx) {
            audioCtx = new AudioCtx();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume().catch(() => {});
        }
        return audioCtx;
    } catch (e) {
        return null;
    }
}

function playTone(freq, durationSec, type = 'sine', volume = 0.35, delaySec = 0) {
    try {
        const ctx = unlockAudio();
        if (!ctx) return;
        const startAt = ctx.currentTime + delaySec;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, startAt);

        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.exponentialRampToValueAtTime(Math.max(0.001, volume), startAt + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + durationSec);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(startAt);
        osc.stop(startAt + durationSec + 0.02);
    } catch (e) {
        // 無音フォールバック
    }
}

function playArrivalFeedback() {
    playTone(523.25, 0.08, 'sine', 0.25, 0);
}

function playPreWarningSound() {
    playTone(659.25, 0.09, 'triangle', 0.38, 0);
    playTone(659.25, 0.09, 'triangle', 0.38, 0.14);
}

function playCountdownBeep() {
    playTone(783.99, 0.09, 'sine', 0.42, 0);
}

function getWhistleNoiseBuffer(ctx) {
    if (!whistleNoiseBuffer || whistleNoiseBuffer.sampleRate !== ctx.sampleRate) {
        const length = Math.floor(ctx.sampleRate * 0.6);
        const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < length; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        whistleNoiseBuffer = buffer;
    }
    return whistleNoiseBuffer;
}

function playStartSound() {
    try {
        const ctx = unlockAudio();
        if (!ctx) return;
        const startAt = ctx.currentTime;
        const stopAt = startAt + 0.55;

        // 全体エンベロープ
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0.0001, startAt);
        masterGain.gain.exponentialRampToValueAtTime(0.55, startAt + 0.025);
        masterGain.gain.setValueAtTime(0.5, startAt + 0.42);
        masterGain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.52);
        masterGain.connect(ctx.destination);

        // トレモロ用ゲイン
        const tremoloGain = ctx.createGain();
        tremoloGain.gain.setValueAtTime(0.78, startAt);
        tremoloGain.connect(masterGain);

        // 主音（吹き始めの立ち上がりピッチ変化）
        const osc1 = ctx.createOscillator();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(2450, startAt);
        osc1.frequency.linearRampToValueAtTime(2780, startAt + 0.04);
        osc1.frequency.linearRampToValueAtTime(2680, startAt + 0.52);
        osc1.connect(tremoloGain);

        // 倍音（ホイッスルの輪郭）
        const osc2 = ctx.createOscillator();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(4900, startAt);
        osc2.frequency.linearRampToValueAtTime(5560, startAt + 0.04);
        const osc2Gain = ctx.createGain();
        osc2Gain.gain.setValueAtTime(0.08, startAt);
        osc2.connect(osc2Gain);
        osc2Gain.connect(tremoloGain);

        // コルク玉の震え LFO (FM + AM)
        const lfo = ctx.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(38, startAt);

        const lfoFreqGain = ctx.createGain();
        lfoFreqGain.gain.setValueAtTime(95, startAt);
        lfo.connect(lfoFreqGain);
        lfoFreqGain.connect(osc1.frequency);

        const lfoAmpGain = ctx.createGain();
        lfoAmpGain.gain.setValueAtTime(0.22, startAt);
        lfo.connect(lfoAmpGain);
        lfoAmpGain.connect(tremoloGain.gain);

        // 息の空気音（バンドパスフィルタを通したホワイトノイズ）
        const noiseSrc = ctx.createBufferSource();
        noiseSrc.buffer = getWhistleNoiseBuffer(ctx);

        const bandpass = ctx.createBiquadFilter();
        bandpass.type = 'bandpass';
        bandpass.frequency.setValueAtTime(2780, startAt);
        bandpass.Q.setValueAtTime(3.5, startAt);

        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(0.0001, startAt);
        noiseGain.gain.exponentialRampToValueAtTime(0.18, startAt + 0.025);
        noiseGain.gain.linearRampToValueAtTime(0.1, startAt + 0.12);
        noiseGain.gain.setValueAtTime(0.1, startAt + 0.42);
        noiseGain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.52);

        noiseSrc.connect(bandpass);
        bandpass.connect(noiseGain);
        noiseGain.connect(masterGain);

        osc1.start(startAt);
        osc2.start(startAt);
        lfo.start(startAt);
        noiseSrc.start(startAt);

        osc1.stop(stopAt);
        osc2.stop(stopAt);
        lfo.stop(stopAt);
        noiseSrc.stop(stopAt);
    } catch (e) {
        // 無音フォールバック
    }
}

function speakJapanese(text, { priority = false } = {}) {
    if (!settings.voiceEnabled) return;
    try {
        if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return;
        if (priority) {
            window.speechSynthesis.cancel();
        }
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'ja-JP';
        utter.rate = 1.15;
        utter.pitch = 1.05;
        utter.volume = 1.0;
        window.speechSynthesis.speak(utter);
    } catch (e) {
        // 読み上げ非対応ブラウザは無視
    }
}

function vibrate(pattern) {
    try {
        if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
            navigator.vibrate(pattern);
        }
    } catch (e) {
        // ignore
    }
}

// ==========================================
// Screen Wake Lock API (画面スリープ防止)
// ==========================================
function updateWakeLockUI() {
    const badge = document.getElementById('training-wakelock-badge');
    if (!badge) return;
    const supported = typeof navigator !== 'undefined' && 'wakeLock' in navigator;
    if (!supported) {
        badge.className = 'hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-white/15 text-[#C7D2FE] border border-white/20';
        badge.textContent = '自動消灯注意';
        return;
    }
    if (wakeLockSentinel) {
        badge.className = 'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#00A58B]/25 text-[#A7F3D0] border border-[#00A58B]/50';
        badge.textContent = '☀️ 常時点灯中';
    } else {
        badge.className = 'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/15 text-[#C7D2FE] border border-white/20';
        badge.textContent = '常時点灯OFF';
    }
}

async function acquireWakeLock() {
    try {
        if (typeof navigator === 'undefined' || !('wakeLock' in navigator)) {
            updateWakeLockUI();
            return;
        }
        if (wakeLockSentinel) return;
        const view = document.getElementById('training-view');
        if (view && view.classList.contains('hidden')) return;
        if (document.visibilityState !== 'visible') return;

        wakeLockSentinel = await navigator.wakeLock.request('screen');
        wakeLockSentinel.addEventListener('release', () => {
            wakeLockSentinel = null;
            updateWakeLockUI();
        });
        updateWakeLockUI();
    } catch (e) {
        wakeLockSentinel = null;
        updateWakeLockUI();
    }
}

async function releaseWakeLock() {
    try {
        if (wakeLockSentinel) {
            const s = wakeLockSentinel;
            wakeLockSentinel = null;
            await s.release();
        }
    } catch (e) {
        wakeLockSentinel = null;
    } finally {
        updateWakeLockUI();
    }
}

// ==========================================
// ログ管理
// ==========================================
function addLog(groupLabel, message, tone = 'info') {
    logs.unshift({
        time: formatClockTime(Date.now()),
        groupLabel,
        message,
        tone,
    });
    if (logs.length > MAX_LOGS) {
        logs.length = MAX_LOGS;
    }
    renderLogs();
}

function renderLogs() {
    const list = document.getElementById('training-log-list');
    if (!list) return;
    if (logs.length === 0) {
        list.innerHTML = '<li class="text-xs text-gray-400 py-2 text-center">まだ記録はありません</li>';
        return;
    }
    list.innerHTML = logs.map((item) => {
        const badgeCls = item.tone === 'start'
            ? 'bg-emerald-100 text-emerald-800'
            : item.tone === 'arrive'
                ? 'bg-amber-100 text-amber-800'
                : 'bg-gray-100 text-gray-700';
        return `
            <li class="flex items-center justify-between gap-2 py-1.5 px-2.5 rounded-lg bg-gray-50 border border-gray-100 text-xs">
                <div class="flex items-center gap-2 min-w-0">
                    <span class="font-mono text-[11px] text-gray-400 shrink-0">${escapeHtml(item.time)}</span>
                    <span class="px-1.5 py-0.5 rounded font-bold text-[11px] shrink-0 ${badgeCls}">${escapeHtml(item.groupLabel)}</span>
                    <span class="text-gray-700 truncate">${escapeHtml(item.message)}</span>
                </div>
            </li>
        `;
    }).join('');
}

// ==========================================
// 組数・操作ロジック
// ==========================================
function syncGroupsToCount(targetCount) {
    while (groups.length < targetCount) {
        groups.push(createGroup(groups.length));
    }
    if (groups.length > targetCount) {
        groups.length = targetCount;
    }
}

function setGroupCount(newCount) {
    const clamped = clamp(Number(newCount) || 1, MIN_GROUPS, MAX_GROUPS);
    if (clamped < groups.length) {
        const removed = groups.slice(clamped);
        const hasActive = removed.some((g) => g.status !== 'idle' || g.reps > 0);
        if (hasActive) {
            const names = removed.map((g) => g.label).join('・');
            if (!window.confirm(`${names} は計測中または記録があります。組数を減らしてもよろしいですか？`)) {
                syncSettingsUI();
                return;
            }
        }
    }
    settings.groupCount = clamped;
    saveSettings();
    syncGroupsToCount(clamped);
    syncSettingsUI();
    renderGroupGrid();
    updateNextBanner(Date.now());
}

function addGroup() {
    if (groups.length >= MAX_GROUPS) return;
    setGroupCount(groups.length + 1);
}

function renameGroup(groupId) {
    const group = groups.find((g) => g.id === groupId);
    if (!group) return;
    const defName = defaultGroupLabel(group.index);
    const input = window.prompt(`組名を入力してください（空欄で「${defName}」に戻ります）`, group.label);
    if (input === null) return;
    const trimmed = input.trim();
    if (trimmed) {
        settings.customNames[String(group.index)] = trimmed;
    } else {
        delete settings.customNames[String(group.index)];
    }
    group.label = getGroupLabel(group.index);
    saveSettings();
    renderGroupGrid();
    updateNextBanner(Date.now());
}

function setRestSeconds(sec) {
    const clamped = clamp(Math.round(Number(sec) || 30), MIN_REST_SEC, MAX_REST_SEC);
    settings.restSeconds = clamped;
    saveSettings();
    syncSettingsUI();
}

function startGroupRun(groupId) {
    unlockAudio();
    const group = groups.find((g) => g.id === groupId);
    if (!group) return;
    const now = Date.now();
    group.status = 'running';
    group.runStartAt = now;
    group.justStartedUntil = now + 2000;
    addLog(group.label, `${group.reps + 1}本目 スタート`, 'start');
    renderGroupGrid();
    updateNextBanner(now);
}

function startAllGroups() {
    unlockAudio();
    const now = Date.now();
    const idleGroups = groups.filter((g) => g.status === 'idle');
    if (idleGroups.length === 0) {
        return;
    }
    idleGroups.forEach((g) => {
        g.status = 'running';
        g.runStartAt = now;
        g.justStartedUntil = now + 2000;
    });
    if (settings.startSoundEnabled) {
        playStartSound();
    }
    addLog('一斉', `${idleGroups.map((g) => g.label).join('・')} スタート`, 'start');
    renderGroupGrid();
    updateNextBanner(now);
}

function markGroupArrived(groupId) {
    unlockAudio();
    const group = groups.find((g) => g.id === groupId);
    if (!group) return;
    const now = Date.now();
    if (now - group.lastTapAt < DOUBLE_TAP_MS) return;
    group.lastTapAt = now;

    if (group.status === 'resting') return;

    group.prevRunStartAt = group.runStartAt;
    if (group.status === 'running' && group.runStartAt) {
        group.lastLapMs = Math.max(0, now - group.runStartAt);
    } else {
        group.lastLapMs = null;
    }

    group.reps += 1;
    group.status = 'resting';
    group.restStartAt = now;
    group.restDurationMs = settings.restSeconds * 1000;
    group.restEndAt = now + group.restDurationMs;
    group.preWarnFired = false;
    group.lastTickSec = null;
    group.justStartedUntil = 0;

    playArrivalFeedback();
    vibrate(40);

    const lapText = group.lastLapMs != null ? `（走タイム ${formatMsShort(group.lastLapMs)}秒）` : '';
    addLog(group.label, `${group.reps}本目 到着 → ${settings.restSeconds}秒休憩開始${lapText}`, 'arrive');

    renderGroupGrid();
    updateLiveDisplays(now);
    updateNextBanner(now);
}

function undoGroupArrival(groupId) {
    unlockAudio();
    const group = groups.find((g) => g.id === groupId);
    if (!group || group.status !== 'resting') return;
    const now = Date.now();
    group.reps = Math.max(0, group.reps - 1);
    group.status = group.prevRunStartAt ? 'running' : 'idle';
    group.runStartAt = group.prevRunStartAt;
    group.prevRunStartAt = null;
    group.restStartAt = null;
    group.restEndAt = null;
    group.preWarnFired = false;
    group.lastTickSec = null;

    addLog(group.label, '到着タップを取り消しました', 'info');
    renderGroupGrid();
    updateLiveDisplays(now);
    updateNextBanner(now);
}

function skipRestAndStart(groupId) {
    unlockAudio();
    const group = groups.find((g) => g.id === groupId);
    if (!group || group.status !== 'resting') return;
    const now = Date.now();
    group.status = 'running';
    group.runStartAt = now;
    group.restStartAt = null;
    group.restEndAt = null;
    group.preWarnFired = false;
    group.lastTickSec = null;
    group.justStartedUntil = now + 2500;

    if (settings.startSoundEnabled) {
        playStartSound();
    }
    addLog(group.label, `${group.reps + 1}本目 手動スタート`, 'start');
    renderGroupGrid();
    updateNextBanner(now);
}

function adjustGroupRest(groupId, deltaSec) {
    unlockAudio();
    const group = groups.find((g) => g.id === groupId);
    if (!group || group.status !== 'resting' || !group.restEndAt) return;
    const now = Date.now();
    const nextEnd = Math.max(now + 1000, group.restEndAt + deltaSec * 1000);
    group.restEndAt = nextEnd;
    group.restDurationMs = Math.max(1000, nextEnd - (group.restStartAt || now));
    // 延長により再び予告秒数を超えた場合は再発火可能にする
    const remSec = (nextEnd - now) / 1000;
    if (remSec > settings.warningSeconds) {
        group.preWarnFired = false;
    }
    if (remSec > 3) {
        group.lastTickSec = null;
    }
    updateLiveDisplays(now);
    updateNextBanner(now);
}

function resetGroup(groupId) {
    const group = groups.find((g) => g.id === groupId);
    if (!group) return;
    if (group.status !== 'idle' || group.reps > 0) {
        if (!window.confirm(`${group.label} をリセットしますか？（本数・計測が初期化されます）`)) return;
    }
    const idx = group.index;
    groups[idx] = createGroup(idx);
    renderGroupGrid();
    updateNextBanner(Date.now());
}

function resetAllGroups() {
    const hasProgress = groups.some((g) => g.status !== 'idle' || g.reps > 0);
    if (hasProgress) {
        if (!window.confirm('全ての組の本数とタイマーをリセットしますか？')) return;
    }
    groups = groups.map((g) => createGroup(g.index));
    renderGroupGrid();
    updateNextBanner(Date.now());
}

// ==========================================
// タイマーループ & ライブDOM更新
// ==========================================
function tick() {
    const now = Date.now();
    let stateChanged = false;

    for (const group of groups) {
        if (group.status !== 'resting' || !group.restEndAt) continue;

        const remainingMs = group.restEndAt - now;
        if (remainingMs <= 0) {
            const overdueMs = -remainingMs;
            group.status = 'running';
            group.runStartAt = group.restEndAt;
            group.restStartAt = null;
            group.restEndAt = null;
            group.preWarnFired = false;
            group.lastTickSec = null;
            group.justStartedUntil = now + 3000;
            stateChanged = true;

            if (overdueMs <= 5000) {
                if (settings.startSoundEnabled) {
                    playStartSound();
                }
                speakJapanese(`${group.label}、スタート`, { priority: true });
                vibrate([200, 80, 200]);
            }
            addLog(group.label, `${group.reps + 1}本目 スタート！`, 'start');
        } else if (settings.warningEnabled) {
            const remainingSecCeil = Math.ceil(remainingMs / 1000);
            const warnSec = settings.warningSeconds;

            if (remainingSecCeil <= warnSec && !group.preWarnFired && remainingMs > 3000) {
                group.preWarnFired = true;
                playPreWarningSound();
                speakJapanese(`${group.label}、あと${warnSec}秒`);
                vibrate([80, 50, 80]);
            }

            if (remainingSecCeil <= Math.min(3, warnSec) && remainingSecCeil >= 1 && group.lastTickSec !== remainingSecCeil) {
                group.lastTickSec = remainingSecCeil;
                if (warnSec === 3 && remainingSecCeil === 3 && !group.preWarnFired) {
                    group.preWarnFired = true;
                    speakJapanese(`${group.label}、あと3秒`);
                }
                playCountdownBeep();
            }
        }
    }

    if (stateChanged) {
        renderGroupGrid();
    }
    updateLiveDisplays(now);
    updateNextBanner(now);
}

function updateLiveDisplays(now) {
    const grid = document.getElementById('training-groups-grid');
    if (!grid) return;

    for (const group of groups) {
        const card = grid.querySelector(`[data-group-id="${group.id}"][data-role="card"]`);
        if (!card) continue;

        if (group.status === 'resting' && group.restEndAt) {
            const remainingMs = Math.max(0, group.restEndAt - now);
            const remainingSecCeil = Math.ceil(remainingMs / 1000);
            const pct = clamp((remainingMs / Math.max(1000, group.restDurationMs)) * 100, 0, 100);
            const isUrgent = settings.warningEnabled && remainingSecCeil <= settings.warningSeconds;

            const cdEl = card.querySelector('[data-role="countdown"]');
            if (cdEl) {
                cdEl.textContent = formatMsShort(remainingMs);
                cdEl.className = isUrgent
                    ? 'font-mono font-black text-5xl sm:text-6xl tracking-tight text-red-600 tabular-nums'
                    : 'font-mono font-black text-5xl sm:text-6xl tracking-tight text-gray-900 tabular-nums';
            }

            const barEl = card.querySelector('[data-role="progress"]');
            if (barEl) {
                barEl.style.width = `${pct.toFixed(1)}%`;
                barEl.className = isUrgent
                    ? 'h-full transition-[width,background-color] duration-100 bg-[#C41E24] rounded-full'
                    : `h-full transition-[width,background-color] duration-100 ${GROUP_COLORS[group.colorIdx].bar} rounded-full`;
            }

            if (isUrgent && remainingSecCeil <= 3) {
                card.classList.add('training-urgent-pulse', 'border-red-500', 'bg-red-50/70');
            } else if (isUrgent) {
                card.classList.remove('training-urgent-pulse');
                card.classList.add('border-amber-400', 'bg-amber-50/50');
                card.classList.remove('border-red-500', 'bg-red-50/70');
            } else {
                card.classList.remove('training-urgent-pulse', 'border-red-500', 'bg-red-50/70', 'border-amber-400', 'bg-amber-50/50');
            }
        } else if (group.status === 'running' && group.runStartAt) {
            const elapsedMs = Math.max(0, now - group.runStartAt);
            const elEl = card.querySelector('[data-role="elapsed"]');
            if (elEl) {
                elEl.textContent = formatMsShort(elapsedMs);
            }
            if (group.justStartedUntil > now) {
                card.classList.add('training-go-flash');
            } else {
                card.classList.remove('training-go-flash');
            }
        }
    }
}

function updateNextBanner(now) {
    const banner = document.getElementById('training-next-banner');
    if (!banner) return;

    const justStarted = groups.filter((g) => g.status === 'running' && g.justStartedUntil > now);
    const resting = groups
        .filter((g) => g.status === 'resting' && g.restEndAt)
        .sort((a, b) => a.restEndAt - b.restEndAt);

    if (justStarted.length > 0) {
        const labels = justStarted.map((g) => escapeHtml(g.label)).join('・');
        const nextHint = resting.length > 0
            ? `<span class="text-xs sm:text-sm font-bold text-emerald-100 ml-auto">次: ${escapeHtml(resting[0].label)} あと ${formatSecCeil(resting[0].restEndAt - now)}秒</span>`
            : '';
        banner.className = 'rounded-2xl p-3.5 sm:p-4 shadow-md border-2 border-emerald-400 bg-emerald-600 text-white flex items-center gap-3 flex-wrap';
        banner.innerHTML = `
            <span class="text-2xl">🚀</span>
            <div class="font-black text-lg sm:text-xl tracking-wide">${labels} スタート！</div>
            ${nextHint}
        `;
        return;
    }

    if (resting.length > 0) {
        const next = resting[0];
        const remSec = formatSecCeil(next.restEndAt - now);
        const isUrgent = settings.warningEnabled && remSec <= settings.warningSeconds;
        const others = resting.slice(1).map((g) => `${escapeHtml(g.label)} (${formatSecCeil(g.restEndAt - now)}秒)`).join(' / ');

        banner.className = isUrgent
            ? 'rounded-2xl p-3.5 sm:p-4 shadow-md border-2 border-red-400 bg-red-600 text-white flex items-center justify-between gap-3 flex-wrap'
            : 'rounded-2xl p-3.5 sm:p-4 shadow-sm border border-amber-300 bg-amber-50 text-amber-950 flex items-center justify-between gap-3 flex-wrap';

        banner.innerHTML = `
            <div class="flex items-center gap-2.5">
                <span class="text-xl">${isUrgent ? '🔔' : '⏱️'}</span>
                <div>
                    <div class="text-[11px] font-bold ${isUrgent ? 'text-red-100' : 'text-amber-700'}">次のスタート</div>
                    <div class="text-base sm:text-lg font-black leading-tight">
                        ${escapeHtml(next.label)}：あと <span class="font-mono text-2xl tabular-nums">${remSec}</span> 秒
                    </div>
                </div>
            </div>
            ${others ? `<div class="text-xs font-semibold ${isUrgent ? 'text-red-100' : 'text-amber-800'}">待機: ${others}</div>` : ''}
        `;
        return;
    }

    const runningCount = groups.filter((g) => g.status === 'running').length;
    banner.className = 'rounded-2xl p-3 sm:p-3.5 shadow-sm border border-[#DCE3EE] bg-white text-[#4B5565] flex items-center justify-between gap-2 flex-wrap';
    banner.innerHTML = runningCount > 0
        ? `<div class="flex items-center gap-2 text-sm font-bold text-[#1E2B7A]"><span>🏃</span><span>${runningCount}組が走行中です。ゴールした組の「到着」をタップしてください。</span></div>`
        : `<div class="flex items-center gap-2 text-sm font-semibold text-[#5C6678]"><span>🏁</span><span>「全組スタート」または各組のボタンから開始してください（到着タップから休憩スタートも可）。</span></div>`;
}

// ==========================================
// UI レンダリング
// ==========================================
function syncSettingsUI() {
    const countDisp = document.getElementById('training-group-count-display');
    if (countDisp) countDisp.textContent = `${settings.groupCount}組`;

    document.querySelectorAll('.training-group-preset').forEach((btn) => {
        const c = Number(btn.dataset.count);
        if (c === settings.groupCount) {
            btn.className = 'training-group-preset px-2.5 py-1 rounded-lg text-xs font-bold bg-[#1E2B7A] text-white shadow-sm transition-colors cursor-pointer';
        } else {
            btn.className = 'training-group-preset px-2.5 py-1 rounded-lg text-xs font-bold bg-[#EDF1F7] hover:bg-[#DCE3EE] text-[#4B5565] transition-colors cursor-pointer';
        }
    });

    const restInput = document.getElementById('input-training-rest-sec');
    if (restInput) restInput.value = String(settings.restSeconds);

    document.querySelectorAll('.training-rest-preset').forEach((btn) => {
        const s = Number(btn.dataset.sec);
        if (s === settings.restSeconds) {
            btn.className = 'training-rest-preset px-2.5 py-1 rounded-lg text-xs font-bold bg-[#1E2B7A] text-white shadow-sm transition-colors cursor-pointer';
        } else {
            btn.className = 'training-rest-preset px-2.5 py-1 rounded-lg text-xs font-bold bg-[#EDF1F7] hover:bg-[#DCE3EE] text-[#4B5565] transition-colors cursor-pointer';
        }
    });

    const warnToggle = document.getElementById('training-toggle-warning');
    if (warnToggle) warnToggle.checked = settings.warningEnabled;

    const warnSel = document.getElementById('select-training-warning-sec');
    if (warnSel) {
        warnSel.value = String(settings.warningSeconds);
        warnSel.disabled = !settings.warningEnabled;
    }

    const startToggle = document.getElementById('training-toggle-start-sound');
    if (startToggle) startToggle.checked = settings.startSoundEnabled;

    const voiceToggle = document.getElementById('training-toggle-voice');
    if (voiceToggle) voiceToggle.checked = settings.voiceEnabled;
}

function renderGroupGrid() {
    const grid = document.getElementById('training-groups-grid');
    if (!grid) return;
    const now = Date.now();

    grid.innerHTML = groups.map((group) => {
        const color = GROUP_COLORS[group.colorIdx];
        const safeLabel = escapeHtml(group.label);
        const lapText = group.lastLapMs != null ? `前回走: ${formatMsShort(group.lastLapMs)}秒` : '';

        if (group.status === 'resting' && group.restEndAt) {
            const remainingMs = Math.max(0, group.restEndAt - now);
            const pct = clamp((remainingMs / Math.max(1000, group.restDurationMs)) * 100, 0, 100);
            return `
                <div data-group-id="${group.id}" data-role="card" class="rounded-2xl bg-white border-2 ${color.border} shadow-md p-4 flex flex-col gap-3 transition-colors">
                    <div class="flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2 min-w-0">
                            <button type="button" data-action="rename" data-group-id="${group.id}" title="組名を変更" class="px-3 py-1 rounded-xl text-base font-black ${color.badge} shadow-sm cursor-pointer hover:opacity-90 truncate">
                                ${safeLabel} ✎
                            </button>
                            <span class="px-2 py-0.5 rounded-full text-xs font-bold bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A] shrink-0">休憩中</span>
                        </div>
                        <div class="flex items-center gap-1.5 shrink-0">
                            <span class="text-xs font-extrabold text-[#4B5565] bg-[#EDF1F7] px-2 py-0.5 rounded-lg ants-tabular">${group.reps}本目済</span>
                            <button type="button" data-action="reset" data-group-id="${group.id}" title="リセット" class="text-xs text-[#5C6678] hover:text-[#C41E24] px-1.5 py-0.5 rounded cursor-pointer">↺</button>
                        </div>
                    </div>

                    <div class="text-center py-1">
                        <div class="text-[11px] font-bold text-[#5C6678] mb-0.5">スタートまで</div>
                        <div data-role="countdown" class="font-mono font-black text-5xl sm:text-6xl tracking-tight text-[#111827] ants-tabular">${formatMsShort(remainingMs)}</div>
                        <div class="w-full h-2.5 bg-[#EDF1F7] rounded-full overflow-hidden mt-2.5">
                            <div data-role="progress" class="h-full transition-[width,background-color] duration-100 ${color.bar} rounded-full" style="width: ${pct.toFixed(1)}%"></div>
                        </div>
                        ${lapText ? `<div class="text-[11px] font-semibold text-[#5C6678] mt-1.5 ants-tabular">${escapeHtml(lapText)}</div>` : ''}
                    </div>

                    <div class="grid grid-cols-4 gap-1.5 pt-1">
                        <button type="button" data-action="adjust-minus" data-group-id="${group.id}" class="py-2 rounded-xl bg-[#EDF1F7] hover:bg-[#DCE3EE] active:scale-95 text-[#111827] font-bold text-xs transition-colors cursor-pointer">-5秒</button>
                        <button type="button" data-action="adjust-plus" data-group-id="${group.id}" class="py-2 rounded-xl bg-[#EDF1F7] hover:bg-[#DCE3EE] active:scale-95 text-[#111827] font-bold text-xs transition-colors cursor-pointer">+5秒</button>
                        <button type="button" data-action="undo" data-group-id="${group.id}" class="py-2 rounded-xl bg-[#FFFBEB] hover:bg-[#FEF3C7] active:scale-95 text-[#B45309] border border-[#FDE68A] font-bold text-xs transition-colors cursor-pointer">戻す</button>
                        <button type="button" data-action="skip" data-group-id="${group.id}" class="py-2 rounded-xl bg-[#0A7A66] hover:bg-[#086352] active:scale-95 text-white font-bold text-xs transition-colors cursor-pointer shadow-sm">即GO</button>
                    </div>
                </div>
            `;
        }

        if (group.status === 'running') {
            const elapsedMs = group.runStartAt ? Math.max(0, now - group.runStartAt) : 0;
            const flashClass = group.justStartedUntil > now ? 'training-go-flash' : '';
            return `
                <div data-group-id="${group.id}" data-role="card" class="rounded-2xl bg-white border-2 border-[#1E2B7A]/40 shadow-sm p-4 flex flex-col gap-3 transition-colors ${flashClass}">
                    <div class="flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2 min-w-0">
                            <button type="button" data-action="rename" data-group-id="${group.id}" title="組名を変更" class="px-3 py-1 rounded-xl text-base font-black ${color.badge} shadow-sm cursor-pointer hover:opacity-90 truncate">
                                ${safeLabel} ✎
                            </button>
                            <span class="px-2 py-0.5 rounded-full text-xs font-bold bg-[#EEF1FA] text-[#1E2B7A] shrink-0">走行中</span>
                        </div>
                        <div class="flex items-center gap-1.5 shrink-0">
                            <span class="text-xs font-extrabold text-[#4B5565] bg-[#EDF1F7] px-2 py-0.5 rounded-lg ants-tabular">${group.reps + 1}本目</span>
                            <button type="button" data-action="reset" data-group-id="${group.id}" title="リセット" class="text-xs text-[#5C6678] hover:text-[#C41E24] px-1.5 py-0.5 rounded cursor-pointer">↺</button>
                        </div>
                    </div>

                    <div class="text-center py-1">
                        <div class="text-[11px] font-bold text-[#1E2B7A] mb-0.5">走行経過</div>
                        <div data-role="elapsed" class="font-mono font-bold text-3xl text-[#111827] ants-tabular">${formatMsShort(elapsedMs)}</div>
                        ${lapText ? `<div class="text-[11px] font-semibold text-[#5C6678] mt-1 ants-tabular">${escapeHtml(lapText)}</div>` : '<div class="text-[11px] text-[#5C6678] mt-1">ゴールしたら下をタップ</div>'}
                    </div>

                    <button type="button" data-action="arrive" data-group-id="${group.id}" class="w-full py-4 px-4 rounded-2xl bg-[#C41E24] hover:bg-[#A1181D] active:scale-[0.98] text-white font-black text-lg shadow-md transition-colors cursor-pointer">
                        🏁 到着（${settings.restSeconds}秒休憩）
                    </button>
                </div>
            `;
        }

        // idle
        return `
            <div data-group-id="${group.id}" data-role="card" class="rounded-2xl bg-white border border-[#DCE3EE] shadow-sm p-4 flex flex-col gap-3">
                <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <button type="button" data-action="rename" data-group-id="${group.id}" title="組名を変更" class="px-3 py-1 rounded-xl text-base font-black ${color.badge} shadow-sm cursor-pointer hover:opacity-90 truncate">
                            ${safeLabel} ✎
                        </button>
                        <span class="px-2 py-0.5 rounded-full text-xs font-bold bg-[#EDF1F7] text-[#4B5565] shrink-0">待機中</span>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <span class="text-xs font-bold text-[#5C6678] bg-[#EDF1F7] px-2 py-0.5 rounded-lg ants-tabular">${group.reps}本済</span>
                        <button type="button" data-action="reset" data-group-id="${group.id}" title="リセット" class="text-xs text-[#5C6678] hover:text-[#C41E24] px-1.5 py-0.5 rounded cursor-pointer">↺</button>
                    </div>
                </div>

                <div class="text-center py-2 text-xs text-[#5C6678] font-semibold">
                    スタートするか、到着から直接休憩を開始できます
                </div>

                <div class="grid grid-cols-2 gap-2">
                    <button type="button" data-action="start" data-group-id="${group.id}" class="ants-btn-primary py-3.5 px-3 rounded-xl font-black text-sm shadow-sm cursor-pointer">
                        ▶ スタート
                    </button>
                    <button type="button" data-action="arrive" data-group-id="${group.id}" class="py-3.5 px-3 rounded-xl bg-[#C41E24] hover:bg-[#A1181D] active:scale-[0.98] text-white font-black text-sm shadow-sm transition-colors cursor-pointer">
                        🏁 到着(${settings.restSeconds}s)
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// ==========================================
// ループ開始・停止 & イベント登録
// ==========================================
function startTickLoop() {
    if (tickInterval) return;
    tickInterval = setInterval(tick, 100);
    tick();
}

function stopTickLoop() {
    if (tickInterval) {
        clearInterval(tickInterval);
        tickInterval = null;
    }
}

function bindEventsOnce() {
    if (isBound) return;
    isBound = true;

    // 組数コントロール
    document.getElementById('btn-training-group-minus')?.addEventListener('click', () => {
        unlockAudio();
        setGroupCount(settings.groupCount - 1);
    });
    document.getElementById('btn-training-group-plus')?.addEventListener('click', () => {
        unlockAudio();
        setGroupCount(settings.groupCount + 1);
    });
    document.querySelectorAll('.training-group-preset').forEach((btn) => {
        btn.addEventListener('click', () => {
            unlockAudio();
            setGroupCount(Number(btn.dataset.count));
        });
    });

    // 休憩秒数コントロール
    document.getElementById('btn-training-rest-minus')?.addEventListener('click', () => {
        unlockAudio();
        setRestSeconds(settings.restSeconds - 5);
        renderGroupGrid();
    });
    document.getElementById('btn-training-rest-plus')?.addEventListener('click', () => {
        unlockAudio();
        setRestSeconds(settings.restSeconds + 5);
        renderGroupGrid();
    });
    document.getElementById('input-training-rest-sec')?.addEventListener('change', (e) => {
        setRestSeconds(Number(e.target.value));
        renderGroupGrid();
    });
    document.querySelectorAll('.training-rest-preset').forEach((btn) => {
        btn.addEventListener('click', () => {
            unlockAudio();
            setRestSeconds(Number(btn.dataset.sec));
            renderGroupGrid();
        });
    });

    // 予告音・音声トグル
    document.getElementById('training-toggle-warning')?.addEventListener('change', (e) => {
        unlockAudio();
        settings.warningEnabled = Boolean(e.target.checked);
        saveSettings();
        syncSettingsUI();
        updateLiveDisplays(Date.now());
        updateNextBanner(Date.now());
    });
    document.getElementById('select-training-warning-sec')?.addEventListener('change', (e) => {
        settings.warningSeconds = Number(e.target.value);
        saveSettings();
        syncSettingsUI();
    });
    document.getElementById('training-toggle-start-sound')?.addEventListener('change', (e) => {
        unlockAudio();
        settings.startSoundEnabled = Boolean(e.target.checked);
        saveSettings();
    });
    document.getElementById('training-toggle-voice')?.addEventListener('change', (e) => {
        unlockAudio();
        settings.voiceEnabled = Boolean(e.target.checked);
        saveSettings();
    });

    // 音テスト
    document.getElementById('btn-training-test-sound')?.addEventListener('click', () => {
        unlockAudio();
        if (settings.warningEnabled) {
            playPreWarningSound();
            setTimeout(() => {
                if (settings.startSoundEnabled) playStartSound();
                speakJapanese('A組、スタート', { priority: true });
            }, 350);
        } else {
            if (settings.startSoundEnabled) playStartSound();
            else playArrivalFeedback();
            speakJapanese('A組、スタート', { priority: true });
        }
    });

    // 全体アクションバー
    document.getElementById('btn-training-start-all')?.addEventListener('click', startAllGroups);
    document.getElementById('btn-training-add-group')?.addEventListener('click', () => {
        unlockAudio();
        addGroup();
    });
    document.getElementById('btn-training-reset-all')?.addEventListener('click', resetAllGroups);

    // ログクリア
    document.getElementById('btn-training-clear-log')?.addEventListener('click', () => {
        logs = [];
        renderLogs();
    });

    // グリッドのイベント委譲（100msループの影響を受けない安全設計）
    document.getElementById('training-groups-grid')?.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-action]');
        if (!btn) return;
        const action = btn.dataset.action;
        const groupId = btn.dataset.groupId;
        if (!groupId) return;

        switch (action) {
            case 'start':
                startGroupRun(groupId);
                break;
            case 'arrive':
                markGroupArrived(groupId);
                break;
            case 'undo':
                undoGroupArrival(groupId);
                break;
            case 'skip':
                skipRestAndStart(groupId);
                break;
            case 'adjust-minus':
                adjustGroupRest(groupId, -5);
                break;
            case 'adjust-plus':
                adjustGroupRest(groupId, 5);
                break;
            case 'rename':
                renameGroup(groupId);
                break;
            case 'reset':
                resetGroup(groupId);
                break;
        }
    });

    // 画面復帰時にWake Lock再取得 & 即時tick
    document.addEventListener('visibilitychange', () => {
        const view = document.getElementById('training-view');
        if (!view || view.classList.contains('hidden')) return;
        if (document.visibilityState === 'visible') {
            acquireWakeLock();
            tick();
        }
    });
}

// ==========================================
// エクスポート関数
// ==========================================
export function initTrainingApp() {
    if (!isInitialized) {
        loadSettings();
        syncGroupsToCount(settings.groupCount);
        isInitialized = true;
    }
    bindEventsOnce();
    syncSettingsUI();
    renderGroupGrid();
    renderLogs();
    startTickLoop();
    acquireWakeLock();
}

export function cleanupTrainingView() {
    stopTickLoop();
    releaseWakeLock();
}

export { unlockAudio, getWhistleNoiseBuffer, vibrate, acquireWakeLock, releaseWakeLock };
