// ==========================================
// ユーティリティ: ホイッスルアプリ
// ==========================================

import { unlockAudio, getWhistleNoiseBuffer, vibrate } from './training.js';

const STORAGE_KEY = 'ants_utility_whistle_v1';

export const WHISTLE_TONES = [
    {
        id: 'cork',
        name: 'コルク玉（定番）',
        desc: '震えのある王道スポーツ笛',
        baseFreq: 2720,
        overtoneFreq: 5440,
        overtoneGain: 0.09,
        trillHz: 38,
        trillFreqDepth: 95,
        trillAmpDepth: 0.22,
        noiseGain: 0.16,
        noiseQ: 3.5,
        oscType: 'sine',
    },
    {
        id: 'fox40',
        name: 'コルクなし（高音）',
        desc: '屋外によく通る澄んだ高音',
        baseFreq: 3080,
        secondaryFreq: 3360,
        overtoneFreq: 6160,
        overtoneGain: 0.05,
        trillHz: 0,
        noiseGain: 0.08,
        noiseQ: 4.5,
        oscType: 'sine',
    },
    {
        id: 'referee',
        name: '審判（中低音）',
        desc: '太く重厚な審判用トーン',
        baseFreq: 2240,
        overtoneFreq: 4480,
        overtoneGain: 0.11,
        trillHz: 30,
        trillFreqDepth: 80,
        trillAmpDepth: 0.24,
        noiseGain: 0.18,
        noiseQ: 3.0,
        oscType: 'sine',
    },
    {
        id: 'electronic',
        name: '電子ホイッスル',
        desc: 'クリアで均質なコーチ用電子音',
        baseFreq: 2950,
        overtoneFreq: 5900,
        overtoneGain: 0.06,
        trillHz: 0,
        noiseGain: 0,
        noiseQ: 4.0,
        oscType: 'triangle',
    },
    {
        id: 'soft',
        name: '室内・ソフト',
        desc: '体育館や近距離で耳に優しい音',
        baseFreq: 1950,
        overtoneFreq: 3900,
        overtoneGain: 0.04,
        trillHz: 24,
        trillFreqDepth: 45,
        trillAmpDepth: 0.12,
        noiseGain: 0.08,
        noiseQ: 2.5,
        oscType: 'sine',
    },
];

// segments: [吹鳴ms, 休止ms, 吹鳴ms, ...]
export const WHISTLE_PATTERNS = [
    {
        id: 'short',
        name: 'ピッ',
        notation: '●',
        desc: '注目・スタート',
        segments: [160],
    },
    {
        id: 'pipi',
        name: 'ピピー！',
        notation: '● ━',
        desc: '開始・終了・合図',
        segments: [120, 80, 460],
    },
    {
        id: 'double',
        name: 'ピッ・ピッ',
        notation: '● ●',
        desc: '交代・次セット',
        segments: [130, 90, 130],
    },
    {
        id: 'pipipi',
        name: 'ピッ・ピッ・ピッ',
        notation: '● ● ●',
        desc: '停止・注目・注意',
        segments: [120, 85, 120, 85, 120],
    },
    {
        id: 'long',
        name: 'ピーーー',
        notation: '━━━',
        desc: 'タイムアップ・終了',
        segments: [900],
    },
    {
        id: 'gather',
        name: 'ピッ・ピッ・ピーーー',
        notation: '● ● ━━',
        desc: '全体集合',
        segments: [120, 85, 120, 100, 650],
    },
];

let state = {
    toneId: 'cork',
    volume: 0.85,
};

let isBound = false;
let isInitialized = false;
let activeVoices = [];
let activeTimers = [];
let holdVoice = null;
let playingPatternId = null;

function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
}

function getSelectedTone() {
    return WHISTLE_TONES.find((t) => t.id === state.toneId) || WHISTLE_TONES[0];
}

function loadWhistleState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (WHISTLE_TONES.some((t) => t.id === parsed.toneId)) {
            state.toneId = parsed.toneId;
        }
        if (typeof parsed.volume === 'number' && Number.isFinite(parsed.volume)) {
            state.volume = clamp(parsed.volume, 0.2, 1.0);
        }
    } catch (e) {
        // ignore storage errors
    }
}

function saveWhistleState() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
        // ignore storage errors
    }
}

function startVoice(tone, volume, startAtOffsetSec = 0, durationSec = null) {
    const ctx = unlockAudio();
    if (!ctx) return null;

    const startAt = ctx.currentTime + Math.max(0, startAtOffsetSec);
    const nodes = [];

    const masterGain = ctx.createGain();
    const targetVol = clamp(volume, 0.05, 1.0) * (tone.id === 'soft' ? 0.36 : 0.52);
    masterGain.gain.setValueAtTime(0.0001, startAt);
    masterGain.gain.exponentialRampToValueAtTime(Math.max(0.001, targetVol), startAt + 0.018);
    masterGain.connect(ctx.destination);

    const tremoloGain = ctx.createGain();
    tremoloGain.gain.setValueAtTime(0.84, startAt);
    tremoloGain.connect(masterGain);

    // メイン発振
    const osc1 = ctx.createOscillator();
    osc1.type = tone.oscType || 'sine';
    osc1.frequency.setValueAtTime(tone.baseFreq * 0.92, startAt);
    osc1.frequency.linearRampToValueAtTime(tone.baseFreq, startAt + 0.032);
    osc1.connect(tremoloGain);
    nodes.push(osc1);

    // 電子ホイッスルは軽くローパスして刺さりすぎを抑制
    if (tone.id === 'electronic') {
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(4600, startAt);
        tremoloGain.disconnect(masterGain);
        tremoloGain.connect(lp);
        lp.connect(masterGain);
    }

    // デュアルチャンバー（コルクなし笛のうなり音）
    if (tone.secondaryFreq) {
        const oscDual = ctx.createOscillator();
        oscDual.type = 'sine';
        oscDual.frequency.setValueAtTime(tone.secondaryFreq * 0.93, startAt);
        oscDual.frequency.linearRampToValueAtTime(tone.secondaryFreq, startAt + 0.032);
        const dualGain = ctx.createGain();
        dualGain.gain.setValueAtTime(0.55, startAt);
        oscDual.connect(dualGain);
        dualGain.connect(tremoloGain);
        nodes.push(oscDual);
    }

    // 倍音
    if (tone.overtoneFreq && tone.overtoneGain > 0) {
        const osc2 = ctx.createOscillator();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(tone.overtoneFreq * 0.93, startAt);
        osc2.frequency.linearRampToValueAtTime(tone.overtoneFreq, startAt + 0.035);
        const g2 = ctx.createGain();
        g2.gain.setValueAtTime(tone.overtoneGain, startAt);
        osc2.connect(g2);
        g2.connect(tremoloGain);
        nodes.push(osc2);
    }

    // コルク玉の震え LFO
    if (tone.trillHz > 0) {
        const lfo = ctx.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(tone.trillHz, startAt);

        const lfoFreqGain = ctx.createGain();
        lfoFreqGain.gain.setValueAtTime(tone.trillFreqDepth || 70, startAt);
        lfo.connect(lfoFreqGain);
        lfoFreqGain.connect(osc1.frequency);

        const lfoAmpGain = ctx.createGain();
        lfoAmpGain.gain.setValueAtTime(tone.trillAmpDepth || 0.2, startAt);
        lfo.connect(lfoAmpGain);
        lfoAmpGain.connect(tremoloGain.gain);
        nodes.push(lfo);
    }

    // 息のノイズ
    if (tone.noiseGain > 0) {
        const noiseSrc = ctx.createBufferSource();
        noiseSrc.buffer = getWhistleNoiseBuffer(ctx);
        noiseSrc.loop = true;

        const bandpass = ctx.createBiquadFilter();
        bandpass.type = 'bandpass';
        bandpass.frequency.setValueAtTime(tone.baseFreq, startAt);
        bandpass.Q.setValueAtTime(tone.noiseQ || 3.5, startAt);

        const nGain = ctx.createGain();
        nGain.gain.setValueAtTime(0.0001, startAt);
        nGain.gain.exponentialRampToValueAtTime(tone.noiseGain, startAt + 0.02);
        noiseSrc.connect(bandpass);
        bandpass.connect(nGain);
        nGain.connect(masterGain);
        nodes.push(noiseSrc);
    }

    nodes.forEach((n) => n.start(startAt));

    let stopped = false;
    const stopAtTime = (when) => {
        if (stopped) return;
        stopped = true;
        try {
            masterGain.gain.cancelScheduledValues(when);
            masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value || targetVol), when);
            masterGain.gain.exponentialRampToValueAtTime(0.0001, when + 0.028);
            nodes.forEach((n) => {
                try {
                    n.stop(when + 0.045);
                } catch (e) {
                    // already stopped
                }
            });
        } catch (e) {
            // ignore
        }
    };

    if (durationSec !== null) {
        const endAt = startAt + Math.max(0.05, durationSec);
        masterGain.gain.setValueAtTime(Math.max(0.001, targetVol * 0.92), Math.max(startAt + 0.025, endAt - 0.02));
        masterGain.gain.exponentialRampToValueAtTime(0.0001, endAt + 0.015);
        nodes.forEach((n) => {
            try {
                n.stop(endAt + 0.035);
            } catch (e) {
                // ignore
            }
        });
    }

    const voice = {
        stopNow: () => stopAtTime(ctx.currentTime),
    };
    activeVoices.push(voice);
    return voice;
}

function updateActiveVisual(active, labelText = '') {
    const holdBtn = document.getElementById('btn-whistle-hold');
    const indicator = document.getElementById('whistle-active-indicator');
    const statusText = document.getElementById('whistle-status-text');
    const stopBtn = document.getElementById('btn-whistle-stop');

    if (holdBtn) {
        holdBtn.classList.toggle('whistle-btn-active', Boolean(active));
        holdBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
    if (indicator) {
        indicator.classList.toggle('opacity-100', Boolean(active));
        indicator.classList.toggle('opacity-0', !active);
        indicator.classList.toggle('whistle-btn-ring', Boolean(active));
    }
    if (statusText) {
        statusText.textContent = labelText || (active ? '吹鳴中…' : 'ボタンを押している間、音が鳴ります');
    }
    if (stopBtn) {
        stopBtn.disabled = !active;
        stopBtn.classList.toggle('opacity-40', !active);
        stopBtn.classList.toggle('cursor-not-allowed', !active);
    }

    document.querySelectorAll('.whistle-pattern-btn').forEach((btn) => {
        const isCurrent = playingPatternId && btn.dataset.patternId === playingPatternId;
        btn.classList.toggle('border-[#00A58B]', Boolean(isCurrent));
        btn.classList.toggle('bg-[#E6F6F2]', Boolean(isCurrent));
    });
}

export function stopWhistlePlayback() {
    activeTimers.forEach((id) => clearTimeout(id));
    activeTimers = [];
    activeVoices.forEach((v) => v.stopNow());
    activeVoices = [];
    holdVoice = null;
    playingPatternId = null;
    updateActiveVisual(false);
}

function startHoldBlow() {
    stopWhistlePlayback();
    const tone = getSelectedTone();
    holdVoice = startVoice(tone, state.volume, 0, null);
    vibrate(25);
    updateActiveVisual(true, `${tone.name} を吹鳴中…`);
}

function endHoldBlow() {
    if (!holdVoice) return;
    holdVoice.stopNow();
    activeVoices = activeVoices.filter((v) => v !== holdVoice);
    holdVoice = null;
    updateActiveVisual(false);
}

function playPattern(patternId) {
    const pattern = WHISTLE_PATTERNS.find((p) => p.id === patternId);
    if (!pattern) return;
    stopWhistlePlayback();

    const tone = getSelectedTone();
    playingPatternId = pattern.id;

    let offsetMs = 0;
    const vibPattern = [];
    pattern.segments.forEach((durMs, idx) => {
        if (idx % 2 === 0) {
            startVoice(tone, state.volume, offsetMs / 1000, durMs / 1000);
            vibPattern.push(Math.min(durMs, 220));
        } else {
            vibPattern.push(durMs);
        }
        offsetMs += durMs;
    });
    vibrate(vibPattern);
    updateActiveVisual(true, `パターン再生中: ${pattern.name}`);

    const timer = setTimeout(() => {
        playingPatternId = null;
        activeVoices = [];
        updateActiveVisual(false);
    }, offsetMs + 60);
    activeTimers.push(timer);
}

function renderTones() {
    const container = document.getElementById('whistle-tones-grid');
    if (!container) return;
    container.innerHTML = WHISTLE_TONES.map((tone) => {
        const selected = tone.id === state.toneId;
        const cls = selected
            ? 'bg-[#EEF1FA] border-[#1E2B7A] ring-1 ring-[#1E2B7A] text-[#1E2B7A]'
            : 'bg-white border-[#DCE3EE] hover:bg-[#F4F6FA] text-[#111827]';
        return `
            <button type="button" data-tone-id="${tone.id}" class="whistle-tone-btn rounded-xl border p-2.5 text-left transition-colors cursor-pointer ${cls}">
                <div class="flex items-center justify-between gap-1">
                    <span class="text-xs sm:text-sm font-bold truncate">${tone.name}</span>
                    ${selected ? '<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#1E2B7A] text-white shrink-0">選択中</span>' : ''}
                </div>
                <div class="text-[11px] text-[#5C6678] mt-0.5 leading-snug">${tone.desc}</div>
            </button>
        `;
    }).join('');
}

function renderPatterns() {
    const container = document.getElementById('whistle-patterns-grid');
    if (!container) return;
    container.innerHTML = WHISTLE_PATTERNS.map((p) => {
        const active = playingPatternId === p.id;
        return `
            <button type="button" data-pattern-id="${p.id}" class="whistle-pattern-btn rounded-xl border p-2.5 sm:p-3 text-left transition-colors cursor-pointer shadow-sm ${active ? 'border-[#00A58B] bg-[#E6F6F2]' : 'border-[#DCE3EE] bg-white hover:bg-[#EEF1FA] hover:border-[#C7D2FE]'}">
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2">
                    <span class="text-xs sm:text-sm font-black text-[#1E2B7A] leading-snug whitespace-nowrap">${p.name}</span>
                    <span class="text-[11px] font-mono font-bold text-[#0A7A66] whitespace-nowrap shrink-0">${p.notation}</span>
                </div>
                <div class="text-[11px] text-[#5C6678] mt-1">${p.desc}</div>
            </button>
        `;
    }).join('');
}

function syncVolumeUI() {
    const slider = document.getElementById('input-whistle-volume');
    const label = document.getElementById('whistle-volume-label');
    const pct = Math.round(state.volume * 100);
    if (slider) slider.value = String(pct);
    if (label) label.textContent = `${pct}%`;
}

function bindEventsOnce() {
    if (isBound) return;
    isBound = true;

    const holdBtn = document.getElementById('btn-whistle-hold');
    if (holdBtn) {
        holdBtn.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            if (holdBtn.setPointerCapture && e.pointerId !== undefined) {
                try {
                    holdBtn.setPointerCapture(e.pointerId);
                } catch (err) {
                    // ignore
                }
            }
            startHoldBlow();
        });
        ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((evt) => {
            holdBtn.addEventListener(evt, () => endHoldBlow());
        });
        holdBtn.addEventListener('contextmenu', (e) => e.preventDefault());
        holdBtn.addEventListener('keydown', (e) => {
            if ((e.code === 'Space' || e.code === 'Enter') && !e.repeat) {
                e.preventDefault();
                startHoldBlow();
            }
        });
        holdBtn.addEventListener('keyup', (e) => {
            if (e.code === 'Space' || e.code === 'Enter') {
                e.preventDefault();
                endHoldBlow();
            }
        });
    }

    document.getElementById('btn-whistle-stop')?.addEventListener('click', () => {
        stopWhistlePlayback();
    });

    document.getElementById('whistle-tones-grid')?.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-tone-id]');
        if (!btn) return;
        const toneId = btn.dataset.toneId;
        if (!WHISTLE_TONES.some((t) => t.id === toneId)) return;
        state.toneId = toneId;
        saveWhistleState();
        renderTones();
        // 選んだ音色を短く試聴
        stopWhistlePlayback();
        startVoice(getSelectedTone(), state.volume, 0, 0.14);
        vibrate(15);
    });

    document.getElementById('whistle-patterns-grid')?.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-pattern-id]');
        if (!btn) return;
        playPattern(btn.dataset.patternId);
    });

    document.getElementById('input-whistle-volume')?.addEventListener('input', (e) => {
        state.volume = clamp(Number(e.target.value) / 100, 0.2, 1.0);
        saveWhistleState();
        syncVolumeUI();
    });

    window.addEventListener('blur', () => {
        if (holdVoice) endHoldBlow();
    });
}

export function initWhistleApp() {
    if (!isInitialized) {
        loadWhistleState();
        isInitialized = true;
    }
    bindEventsOnce();
    syncVolumeUI();
    renderTones();
    renderPatterns();
    updateActiveVisual(Boolean(holdVoice || playingPatternId));
}
