// ==========================================
// ユーティリティハブ（サーキットタイマー・ホイッスル・BSO・記録会）
// ==========================================

import { initTrainingApp, cleanupTrainingView, acquireWakeLock, releaseWakeLock } from './training.js';
import { initWhistleApp, stopWhistlePlayback } from './utility_whistle.js';
import { initBsoApp } from './utility_bso.js';
import { initRecordsApp, stopRecordsStopwatch } from './utility_records.js';

const ACTIVE_TAB_KEY = 'ants_utility_active_tab_v1';

const UTILITY_TABS = [
    { id: 'circuit', label: 'サーキットタイマー', subtitle: 'サーキット休憩管理タイマー' },
    { id: 'whistle', label: 'ホイッスル', subtitle: 'ホイッスル（音色・定型パターン）' },
    { id: 'bso', label: 'BSOカウンター', subtitle: 'BSO・スコアボード・球数カウンター' },
    { id: 'records', label: '記録会', subtitle: '記録会（遠投・50m走・ベーラン）' },
];

const ACTIVE_TAB_CLASSES = ['bg-[#1E2B7A]', 'text-white', 'border-[#1E2B7A]', 'shadow-sm'];
const INACTIVE_TAB_CLASSES = ['bg-white', 'text-[#4B5565]', 'border-[#DCE3EE]', 'hover:bg-[#EEF1FA]', 'hover:text-[#1E2B7A]'];

let currentTab = 'circuit';
let currentCtx = {};
let isBound = false;

function isValidTab(tab) {
    return UTILITY_TABS.some((t) => t.id === tab);
}

function loadSavedTab() {
    try {
        const raw = localStorage.getItem(ACTIVE_TAB_KEY);
        if (raw && isValidTab(raw)) return raw;
    } catch (e) {
        // ignore storage errors
    }
    return 'circuit';
}

function saveTab(tab) {
    try {
        localStorage.setItem(ACTIVE_TAB_KEY, tab);
    } catch (e) {
        // ignore storage errors
    }
}

function switchUtilityTab(tab) {
    const nextTab = isValidTab(tab) ? tab : 'circuit';
    if (currentTab === 'whistle' && nextTab !== 'whistle') {
        stopWhistlePlayback();
    }
    currentTab = nextTab;
    saveTab(nextTab);

    const meta = UTILITY_TABS.find((t) => t.id === nextTab) || UTILITY_TABS[0];
    const subtitleEl = document.getElementById('utility-header-subtitle');
    if (subtitleEl) {
        subtitleEl.textContent = meta.subtitle;
    }

    UTILITY_TABS.forEach((t) => {
        const btn = document.getElementById(`tab-utility-${t.id}`);
        const panel = document.getElementById(`utility-panel-${t.id}`);
        const active = t.id === nextTab;

        if (btn) {
            btn.setAttribute('aria-selected', active ? 'true' : 'false');
            btn.classList.remove(...(active ? INACTIVE_TAB_CLASSES : ACTIVE_TAB_CLASSES));
            btn.classList.add(...(active ? ACTIVE_TAB_CLASSES : INACTIVE_TAB_CLASSES));
        }
        if (panel) {
            panel.classList.toggle('hidden', !active);
        }
    });

    if (nextTab === 'circuit') {
        initTrainingApp();
    } else if (nextTab === 'whistle') {
        initWhistleApp();
    } else if (nextTab === 'bso') {
        initBsoApp();
    } else if (nextTab === 'records') {
        initRecordsApp(currentCtx);
    }
}

function bindTabsOnce() {
    if (isBound) return;
    isBound = true;
    UTILITY_TABS.forEach((t) => {
        document.getElementById(`tab-utility-${t.id}`)?.addEventListener('click', () => {
            switchUtilityTab(t.id);
        });
    });
}

export function initUtilityApp(ctx = {}, subView = null) {
    currentCtx = { ...currentCtx, ...ctx };
    bindTabsOnce();
    // サーキットタイマーは他タブ切替中も裏で継続できるよう一度だけ初期化しておく
    initTrainingApp();
    const targetTab = subView && isValidTab(subView) ? subView : loadSavedTab();
    switchUtilityTab(targetTab);
    acquireWakeLock();
}

export function cleanupUtilityView() {
    stopWhistlePlayback();
    stopRecordsStopwatch();
    cleanupTrainingView();
    releaseWakeLock();
}
