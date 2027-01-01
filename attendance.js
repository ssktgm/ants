import { supabaseClient, currentUser, showLoading, hideLoading, forceHideLoading, currentUserRole, openChangePasswordModal, logAction, csvImportState } from './main.js';

let currentDate = new Date();
let events = [];
let groups = [];
let categories = [];
let userGroups = [];
let attendances = [];
let allUserGroups = [];
let allAttendances = [];
let appUsers = [];
let userAttributes = [];
let isAttendanceInitialized = false;
let myDelegations = [];
let eventLocations = [];
let modalSelectedDates = [];

window.att_multiSelectMode = false;
window.att_selectedDates = new Set();
window.att_selectedCategories = new Set();
window.att_selectedGroups = new Set();


// イベントの対象グループ情報を取得するヘルパー
function getEventTargetGroupsInfo(ev) {
    let gIds = ev.target_group_ids || [];
    if (gIds.length === 0 && ev.target_group_id) gIds = [ev.target_group_id];
    
    if (gIds.length === 0) return { ids: [], name: '全体', color: '#e5e7eb' };
    
    const matchedGroups = groups.filter(g => gIds.includes(g.id));
    if (matchedGroups.length === 0) return { ids: [], name: '全体', color: '#e5e7eb' };
    
    return {
        ids: gIds,
        name: matchedGroups.map(g => g.name).join(', '),
        color: matchedGroups[0].color || '#e5e7eb',
        groups: matchedGroups
    };
}

// ヘルパー関数: グループのタグHTMLを生成
function generateGroupTagsHtml(groupInfo) {
    if (groupInfo.ids.length === 0) {
        return `<span class="text-xs border border-gray-300 text-gray-800 px-2 py-0.5 rounded shadow-sm" style="background-color: #e5e7eb">全体</span>`;
    }
    return groupInfo.groups.map(g => `<span class="text-xs border border-gray-300 text-gray-800 px-2 py-0.5 rounded shadow-sm" style="background-color: ${g.color || '#e5e7eb'}">${g.name}</span>`).join(' ');
}

function formatUpdatedAt(isoStr) {
    if (!isoStr) return '-';
    try {
        const d = new Date(isoStr);
        if (isNaN(d.getTime())) return '-';
        const m = d.getMonth() + 1;
        const date = d.getDate();
        const h = String(d.getHours()).padStart(2, '0');
        const min = String(d.getMinutes()).padStart(2, '0');
        return `${m}/${date} ${h}:${min}`;
    } catch (e) {
        return '-';
    }
}

// =====================================
// 初期化とイベントリスナー設定
// =====================================
export async function initAttendanceApp() {
    try {
        if (!isAttendanceInitialized) {
            setupEventListeners();
            isAttendanceInitialized = true;
        }
        await loadData();
        renderCalendar();
        updateGroupFilter();
        updateCategoryFilter();
    } catch (err) {
        console.error("Attendance App Init Error:", err);
        if (typeof forceHideLoading === 'function') forceHideLoading();
    }
}

function setupEventListeners() {
    // パスワード変更ボタンの追加
    const logoutBtn = document.getElementById('btn-logout-att');
    if (logoutBtn && !document.getElementById('btn-change-password-att')) {
        const changePwBtn = document.createElement('button');
        changePwBtn.id = 'btn-change-password-att';
        changePwBtn.className = 'text-xs md:text-sm bg-gray-500 hover:bg-gray-600 text-white px-2 py-1 md:px-3 md:py-1 rounded shadow mr-2 font-bold';
        changePwBtn.textContent = 'パスワード変更';
        changePwBtn.onclick = () => openChangePasswordModal();
        logoutBtn.parentNode.insertBefore(changePwBtn, logoutBtn);
    }

    // タブ切り替え
    document.getElementById('tab-calendar')?.addEventListener('click', () => switchTab('calendar'));
    document.getElementById('tab-list')?.addEventListener('click', () => {
        switchTab('list');
        renderList();
    });

    // カレンダー月・今日移動
    document.getElementById('cal-prev-month')?.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar();
    });
    document.getElementById('cal-next-month')?.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar();
    });
    document.getElementById('cal-today')?.addEventListener('click', () => {
        currentDate = new Date();
        renderCalendar();
    });

    // モーダルオープン系
    document.getElementById('btn-add-event')?.addEventListener('click', () => openAddEventModal());
    document.getElementById('btn-export-events')?.addEventListener('click', exportEventsCSV);
    document.getElementById('btn-import-events')?.addEventListener('click', () => document.getElementById('input-import-events-csv').click());
    document.getElementById('btn-import-ics-events')?.addEventListener('click', () => document.getElementById('input-import-events-ics').click());
    document.getElementById('btn-download-events-sample')?.addEventListener('click', downloadEventsCSVSample);
    document.getElementById('input-import-events-csv')?.addEventListener('change', handleImportEventsCSVFile);
    document.getElementById('input-import-events-ics')?.addEventListener('change', handleImportEventsICSFile);
    document.getElementById('btn-close-ics-modal-x')?.addEventListener('click', closeICSModal);
    document.getElementById('btn-close-ics-modal')?.addEventListener('click', closeICSModal);
    document.getElementById('btn-execute-ics-import')?.addEventListener('click', executeICSImport);
    document.getElementById('ics-import-list')?.addEventListener('change', (e) => {
        if (e.target && e.target.classList.contains('ics-row-location-select')) {
            const select = e.target;
            const textInput = select.closest('.ics-row').querySelector('.ics-row-location');
            if (select.value && select.value !== 'custom') {
                textInput.value = select.value;
            } else if (select.value === 'custom') {
                textInput.value = '';
                textInput.focus();
            }
        }
    });
    
    // 古いグループ管理ボタンは非表示化
    const manageBtn = document.getElementById('btn-group-manage');
    if(manageBtn) manageBtn.style.display = 'none';

    document.getElementById('btn-toggle-multiselect')?.addEventListener('click', function() {
        window.att_multiSelectMode = !window.att_multiSelectMode;
        if (!window.att_multiSelectMode) {
            window.att_selectedDates.clear();
        }
        this.classList.toggle('bg-[#1E2B7A]', window.att_multiSelectMode);
        this.classList.toggle('text-white', window.att_multiSelectMode);
        this.classList.toggle('border-[#1E2B7A]', window.att_multiSelectMode);
        this.classList.toggle('bg-[#EEF1FA]', !window.att_multiSelectMode);
        this.classList.toggle('text-[#1E2B7A]', !window.att_multiSelectMode);
        this.classList.toggle('border-[#C7D2FE]', !window.att_multiSelectMode);
        
        renderCalendar();
        window.att_updateMultiselectBar();
    });

    // カレンダーおよびリスト用フィルター
    document.getElementById('btn-cal-filter')?.addEventListener('click', openFilterModal);
    document.getElementById('btn-cal-filter-clear')?.addEventListener('click', clearFilters);
    document.getElementById('btn-list-filter')?.addEventListener('click', openFilterModal);
    document.getElementById('btn-list-filter-clear')?.addEventListener('click', clearFilters);
    document.getElementById('btn-close-filter-modal-x')?.addEventListener('click', closeFilterModal);
    document.getElementById('btn-close-filter-modal')?.addEventListener('click', closeFilterModal);
    document.getElementById('btn-apply-filter')?.addEventListener('click', applyFilters);
    document.getElementById('btn-filter-clear')?.addEventListener('click', clearFilters);
}

function switchTab(tab) {
    const btnCal = document.getElementById('tab-calendar');
    const btnList = document.getElementById('tab-list');
    const activeClasses = ['bg-[#1E2B7A]', 'text-white'];
    const inactiveClasses = ['bg-white', 'text-[#4B5565]', 'hover:bg-[#F4F6FA]'];
    
    if (tab === 'calendar') {
        document.getElementById('calendar-container').classList.remove('hidden');
        document.getElementById('list-container').classList.add('hidden');
        btnCal.classList.remove(...inactiveClasses, 'bg-green-600', 'text-green-600');
        btnCal.classList.add(...activeClasses);
        btnList.classList.remove(...activeClasses, 'bg-green-600', 'text-green-600');
        btnList.classList.add(...inactiveClasses);
    } else {
        document.getElementById('calendar-container').classList.add('hidden');
        document.getElementById('list-container').classList.remove('hidden');
        btnList.classList.remove(...inactiveClasses, 'bg-green-600', 'text-green-600');
        btnList.classList.add(...activeClasses);
        btnCal.classList.remove(...activeClasses, 'bg-green-600', 'text-green-600');
        btnCal.classList.add(...inactiveClasses);
    }
}

async function loadData() {
    showLoading('イベント・出欠データ読み込み中...');
    
    try {
        // グループ読み込み
        const { data: gData } = await supabaseClient.from('groups').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: true });
        if (gData) groups = gData;

        // カテゴリ読み込み
        const { data: cData } = await supabaseClient.from('event_categories').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: true });
        if (cData && cData.length > 0) {
            categories = cData;
        } else {
            categories = [{id:'1', name:'練習'}, {id:'2', name:'試合'}, {id:'3', name:'イベント'}];
        }

        // 取得するイベントの日付範囲を計算（現在日時から前後6ヶ月）
        const now = new Date();
        const rangeStart = new Date(now.getFullYear(), now.getMonth() - 6, 1);
        const rangeEnd = new Date(now.getFullYear(), now.getMonth() + 7, 1);

        // イベント読み込み
        const { data: eData } = await supabaseClient.from('events')
            .select('*')
            .gte('start_time', rangeStart.toISOString())
            .lt('start_time', rangeEnd.toISOString())
            .order('start_time');
        if (eData) events = eData;

        // 全ユーザー情報（出欠集計用）
        const { data: uData } = await supabaseClient.from('app_users').select('email, name, attribute_id, can_use_attendance');
        if (uData) appUsers = uData;

        // ユーザー属性情報（出欠集計用）
        const { data: attrData } = await supabaseClient.from('user_attributes').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: true });
        if (attrData) userAttributes = attrData;

        // 場所情報（場所マスタ）
        try {
            const { data: locData } = await supabaseClient.from('event_locations').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: true });
            if (locData) eventLocations = locData;
        } catch (e) {
            console.warn("event_locations table might not exist yet:", e);
            eventLocations = [];
        }

        // 全員の所属グループ
        const { data: ugData } = await supabaseClient.from('user_groups').select('*');
        if (ugData) {
            allUserGroups = ugData;
            if (currentUser) userGroups = ugData.filter(u => u.user_email === currentUser.email);
        }

        // 全員の出欠情報
        let aData = [];
        if (events && events.length > 0) {
            const eventIds = events.map(e => e.id);
            const { data } = await supabaseClient.from('attendances')
                .select('*')
                .in('event_id', eventIds);
            if (data) aData = data;
        }
        allAttendances = aData;
        if (currentUser) attendances = aData.filter(a => a.user_email === currentUser.email);
        
        // 代行権限情報の読み込み
        try {
            const { data: mdData } = await supabaseClient.from('master_data').select('data').eq('key', 'ATTENDANCE_DELEGATIONS').single();
            if (mdData && mdData.data && currentUser) {
                myDelegations = mdData.data[currentUser.email] || [];
            }
        } catch (err) { myDelegations = []; }

    } catch (e) {
        console.error("Attendance DB Error:", e);
        // テーブルがない場合などのエラーを握りつぶし、空の状態で動作させる
    } finally {
        if (typeof forceHideLoading === 'function') {
            forceHideLoading();
        } else {
            hideLoading();
        }
    }
}

function updateGroupFilter() {
    const sel = document.getElementById('filter-group');
    if (!sel) return;
    sel.innerHTML = '<option value="">すべてのグループ</option>' + groups.map(g => `<option value="${g.id}">${g.name}</option>`).join('');
}

function updateCategoryFilter() {
    const sel = document.getElementById('filter-category');
    if (!sel) return;
    const currentVal = sel.value;
    sel.innerHTML = '<option value="">すべてのカテゴリ</option>' + categories.map(c => `<option value="${c.name}">${c.name}</option>`).join('');
    if(categories.some(c => c.name === currentVal)) sel.value = currentVal;
}

// =====================================
// カレンダーフィルター機能 (複数選択モーダル制御)
// =====================================
function openFilterModal() {
    const container = document.getElementById('filter-modal-content');
    if (!container) return;
    
    let html = '';
    
    // カテゴリセクション
    html += '<div class="mb-5">';
    html += '<h4 class="text-xs font-bold text-gray-400 tracking-wider uppercase mb-2">カテゴリ（複数選択）</h4>';
    if (categories.length === 0) {
        html += '<p class="text-xs text-gray-400">カテゴリが登録されていません</p>';
    } else {
        html += '<div class="grid grid-cols-2 gap-2">';
        categories.forEach(c => {
            const checked = window.att_selectedCategories.has(c.name) ? 'checked' : '';
            html += `
                <label class="flex items-center space-x-2 text-sm text-[#111827] cursor-pointer hover:bg-[#F4F6FA] p-1.5 rounded transition-colors">
                    <input type="checkbox" class="filter-cat-checkbox w-4 h-4 rounded text-[#1E2B7A] focus:ring-[#21349E] border-[#DCE3EE]" value="${c.name}" ${checked}>
                    <span class="select-none">${c.name}</span>
                </label>
            `;
        });
        html += '</div>';
    }
    html += '</div>';
    
    // グループセクション
    html += '<div class="mb-2">';
    html += '<h4 class="text-xs font-bold text-[#5C6678] tracking-wider uppercase mb-2">対象グループ（複数選択）</h4>';
    html += '<div class="grid grid-cols-2 gap-2">';
    
    // 「全体（全員対象）」のチェックボックスを先頭に追加
    const allChecked = window.att_selectedGroups.has('all') ? 'checked' : '';
    html += `
        <label class="flex items-center space-x-2 text-sm text-[#111827] cursor-pointer hover:bg-[#F4F6FA] p-1.5 rounded transition-colors font-medium">
            <input type="checkbox" class="filter-group-checkbox w-4 h-4 rounded text-[#1E2B7A] focus:ring-[#21349E] border-[#DCE3EE]" value="all" ${allChecked}>
            <span class="select-none font-semibold text-[#111827]">全体（全員対象）</span>
        </label>
    `;

    if (groups.length > 0) {
        groups.forEach(g => {
            const checked = window.att_selectedGroups.has(g.id) ? 'checked' : '';
            html += `
                <label class="flex items-center space-x-2 text-sm text-[#111827] cursor-pointer hover:bg-[#F4F6FA] p-1.5 rounded transition-colors">
                    <input type="checkbox" class="filter-group-checkbox w-4 h-4 rounded text-[#1E2B7A] focus:ring-[#21349E] border-[#DCE3EE]" value="${g.id}" ${checked}>
                    <span class="select-none">${g.name}</span>
                </label>
            `;
        });
    }
    html += '</div>';
    html += '</div>';
    
    container.innerHTML = html;
    document.getElementById('filter-modal').classList.remove('hidden');
}

function closeFilterModal() {
    document.getElementById('filter-modal').classList.add('hidden');
}

function applyFilters() {
    const catCheckboxes = document.querySelectorAll('.filter-cat-checkbox');
    const groupCheckboxes = document.querySelectorAll('.filter-group-checkbox');
    
    window.att_selectedCategories.clear();
    catCheckboxes.forEach(cb => {
        if (cb.checked) window.att_selectedCategories.add(cb.value);
    });
    
    window.att_selectedGroups.clear();
    groupCheckboxes.forEach(cb => {
        if (cb.checked) window.att_selectedGroups.add(cb.value);
    });
    
    updateFilterUI();
    renderCalendar();
    renderList();
    closeFilterModal();
}

function clearFilters() {
    window.att_selectedCategories.clear();
    window.att_selectedGroups.clear();
    
    updateFilterUI();
    renderCalendar();
    renderList();
    closeFilterModal();
}

function updateFilterUI() {
    const totalFilters = window.att_selectedCategories.size + window.att_selectedGroups.size;
    
    // カレンダー用 UI
    const calBadge = document.getElementById('cal-filter-badge');
    const calClearBtn = document.getElementById('btn-cal-filter-clear');
    const calFilterBtn = document.getElementById('btn-cal-filter');
    
    // リスト用 UI
    const listBadge = document.getElementById('list-filter-badge');
    const listClearBtn = document.getElementById('btn-list-filter-clear');
    const listFilterBtn = document.getElementById('btn-list-filter');
    
    if (totalFilters > 0) {
        // カレンダー側更新
        if (calBadge) {
            calBadge.textContent = totalFilters;
            calBadge.classList.remove('hidden');
        }
        if (calClearBtn) calClearBtn.classList.remove('hidden');
        if (calFilterBtn) {
            calFilterBtn.classList.remove('bg-[#EDF1F7]', 'hover:bg-[#DCE3EE]', 'text-[#111827]', 'border-[#DCE3EE]', 'bg-[#e6e5dd]', 'hover:bg-[#dcdad2]', 'text-slate-800');
            calFilterBtn.classList.add('bg-[#EEF1FA]', 'hover:bg-[#E0E7FF]', 'text-[#1E2B7A]', 'border-[#C7D2FE]');
        }
        
        // リスト側更新
        if (listBadge) {
            listBadge.textContent = totalFilters;
            listBadge.classList.remove('hidden');
        }
        if (listClearBtn) listClearBtn.classList.remove('hidden');
        if (listFilterBtn) {
            listFilterBtn.classList.remove('bg-[#EDF1F7]', 'hover:bg-[#DCE3EE]', 'text-[#111827]', 'border-[#DCE3EE]', 'bg-gray-100', 'hover:bg-gray-200', 'text-gray-800');
            listFilterBtn.classList.add('bg-[#EEF1FA]', 'hover:bg-[#E0E7FF]', 'text-[#1E2B7A]', 'border-[#C7D2FE]');
        }
    } else {
        // カレンダー側更新
        if (calBadge) calBadge.classList.add('hidden');
        if (calClearBtn) calClearBtn.classList.add('hidden');
        if (calFilterBtn) {
            calFilterBtn.classList.remove('bg-[#EEF1FA]', 'hover:bg-[#E0E7FF]', 'text-[#1E2B7A]', 'border-[#C7D2FE]', 'bg-green-100', 'hover:bg-green-200', 'text-green-800', 'border-green-300');
            calFilterBtn.classList.add('bg-[#EDF1F7]', 'hover:bg-[#DCE3EE]', 'text-[#111827]', 'border-[#DCE3EE]');
        }
        
        // リスト側更新
        if (listBadge) listBadge.classList.add('hidden');
        if (listClearBtn) listClearBtn.classList.add('hidden');
        if (listFilterBtn) {
            listFilterBtn.classList.remove('bg-[#EEF1FA]', 'hover:bg-[#E0E7FF]', 'text-[#1E2B7A]', 'border-[#C7D2FE]', 'bg-green-100', 'hover:bg-green-200', 'text-green-800', 'border-green-300');
            listFilterBtn.classList.add('bg-[#EDF1F7]', 'hover:bg-[#DCE3EE]', 'text-[#111827]', 'border-[#DCE3EE]');
        }
    }
}

// =====================================
// カレンダー・リスト 描画
// =====================================
function getFilteredEvents() {
    return events.filter(e => {
        if (window.att_selectedCategories && window.att_selectedCategories.size > 0 && !window.att_selectedCategories.has(e.category)) return false;
        if (window.att_selectedGroups && window.att_selectedGroups.size > 0) {
            const groupInfo = getEventTargetGroupsInfo(e);
            if (groupInfo.ids.length === 0) {
                // 全体予定の場合、フィルターで「全体 (all)」が選択されていれば表示する
                if (!window.att_selectedGroups.has('all')) return false;
            } else {
                // 特定グループ予定の場合、選択されたグループIDのいずれかと一致すれば表示する
                const hasMatchingGroup = groupInfo.ids.some(id => window.att_selectedGroups.has(id));
                if (!hasMatchingGroup) return false;
            }
        }
        return true;
    });
}

function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    document.getElementById('cal-current-month').textContent = `${year}年${month + 1}月`;
    
    const grid = document.getElementById('calendar-grid');
    if (grid) {
        // 余白を詰めるためにgapやpaddingを削除する
        grid.classList.remove('gap-1', 'gap-px', 'gap-2', 'p-1', 'p-2', 'p-4');
    }
    // ヘッダー（曜日）は残してクリア
    Array.from(grid.children).forEach((child, index) => {
        if (index >= 7) grid.removeChild(child);
    });
    
    // 月の初日と、その週の日曜日を計算
    const firstDayOfMonth = new Date(year, month, 1);
    const startOffset = firstDayOfMonth.getDay(); 
    const startDate = new Date(year, month, 1 - startOffset);
    
    // 6週間 (42日) 分を描画
    const now = new Date();
    for (let i = 0; i < 42; i++) {
        const targetDate = new Date(startDate);
        targetDate.setDate(startDate.getDate() + i);
        
        const cellYear = targetDate.getFullYear();
        const cellMonth = targetDate.getMonth();
        const cellDate = targetDate.getDate();
        const isCurrentMonth = (cellMonth === month);
        
        const targetDateStr = `${cellYear}-${String(cellMonth+1).padStart(2, '0')}-${String(cellDate).padStart(2, '0')}`;
        const isSelected = window.att_multiSelectMode && window.att_selectedDates.has(targetDateStr);
        
        const dayOfWeek = targetDate.getDay();
        const isHoliday = isJapaneseHoliday(targetDate);
        const isToday = (cellYear === now.getFullYear() && cellMonth === now.getMonth() && cellDate === now.getDate());

        const cell = document.createElement('div');
        let cellClass = `border-r border-b min-h-[100px] flex flex-col p-0 cursor-pointer`;
        
        if (!isCurrentMonth) {
            cellClass += ' bg-gray-50 opacity-60';
        } else {
            if (isHoliday || dayOfWeek === 0) {
                cellClass += ' bg-sunday-hatch';
            } else if (dayOfWeek === 6) {
                cellClass += ' bg-saturday-hatch';
            } else {
                cellClass += ' bg-white';
            }
        }
        
        if (isSelected) {
            cellClass = `border-2 border-[#1E2B7A] min-h-[100px] flex flex-col p-0 bg-[#EEF1FA]/80 cursor-pointer z-10`;
        }
        
        if (isToday && !window.att_multiSelectMode) {
            cellClass += ' today-cell-border';
        }
        
        cell.className = cellClass;
        
        cell.onclick = () => {
            if (window.att_multiSelectMode) {
                if (window.att_selectedDates.has(targetDateStr)) {
                    window.att_selectedDates.delete(targetDateStr);
                } else {
                    window.att_selectedDates.add(targetDateStr);
                }
                renderCalendar();
                window.att_updateMultiselectBar();
            } else {
                openAddEventModal(targetDateStr);
            }
        };
        
        // 日付は右上に配置（土日祝の色分け）
        const dateHeader = document.createElement('div');
        let dateColorClass = 'text-[#4B5565]';
        if (isCurrentMonth) {
            if (isHoliday || dayOfWeek === 0) {
                dateColorClass = 'text-[#C41E24] font-bold';
            } else if (dayOfWeek === 6) {
                dateColorClass = 'text-[#1E2B7A] font-bold';
            }
        }
        dateHeader.className = `text-right text-[11px] ants-tabular ${dateColorClass} mb-0 pr-1 pt-1 leading-none`;
        dateHeader.textContent = cellDate;
        cell.appendChild(dateHeader);
        
        // 予定格納コンテナ
        const eventsContainer = document.createElement('div');
        eventsContainer.className = 'flex-1 overflow-hidden flex flex-col gap-0';
        
        const filteredEvents = getFilteredEvents();
        const dayEvents = filteredEvents.filter(e => e.start_time && e.start_time.startsWith(targetDateStr));
        
        const displayEvents = dayEvents.slice(0, 5); // 1日5件まで表示
        const hasMore = dayEvents.length > 5;
        
        displayEvents.forEach(e => {
            const evEl = document.createElement('div');
            
            const myAtt = attendances.find(a => a.event_id === e.id);
            let iconHtml = '';
            let statusClass = 'text-gray-800'; // 出欠なしのデフォルト
            if (e.requires_attendance) {
                const status = myAtt ? myAtt.status : '未入力';
                if (status === '出席') {
                    iconHtml = '<span class="inline-block text-[9px] font-bold text-white bg-blue-600 rounded px-0.5 mr-0.5 leading-none shrink-0 align-middle">出</span>';
                    statusClass = 'text-blue-700 font-bold';
                } else if (status === '欠席') {
                    iconHtml = '<span class="inline-block text-[9px] font-bold text-white bg-gray-400 rounded px-0.5 mr-0.5 leading-none shrink-0 align-middle">欠</span>';
                    statusClass = 'text-gray-800 opacity-70'; // 少し薄くする
                } else if (status === '保留' || status === '未定') {
                    iconHtml = '<span class="inline-block text-[9px] font-bold text-white bg-amber-500 rounded px-0.5 mr-0.5 leading-none shrink-0 align-middle">保</span>';
                    statusClass = 'text-gray-800';
                } else {
                    iconHtml = '<span class="inline-block text-[9px] font-bold text-white bg-red-500 rounded px-0.5 mr-0.5 leading-none shrink-0 align-middle">未</span>';
                    statusClass = 'text-red-600 font-bold';
                }
            }
            
            const categoryObj = categories.find(c => c.name === e.category);
            const categoryColor = categoryObj?.color || '#bfdbfe';
            // タイトル内の改行コードを半角スペースに置換して表示崩れを防ぐ
            const cleanTitle = (e.title || '').replace(/[\r\n]+/g, ' ');
            
            evEl.className = `text-[10px] rounded px-0.5 py-px truncate whitespace-nowrap overflow-hidden text-ellipsis w-full text-left cursor-pointer hover:opacity-80 leading-tight mb-0.5 ${statusClass}`;
            evEl.style.backgroundColor = categoryColor;
            evEl.innerHTML = `${iconHtml}${cleanTitle}`;
            evEl.title = e.title;
            evEl.onclick = (ev) => {
                ev.stopPropagation();
                window.att_openEventDetail(e.id);
            };
            eventsContainer.appendChild(evEl);
        });
        
        if (hasMore) {
            const moreEl = document.createElement('div');
            moreEl.className = 'text-[10px] text-gray-500 text-center mt-[1px] cursor-pointer hover:underline';
            moreEl.textContent = `他 ${dayEvents.length - 5} 件`;
            moreEl.onclick = (ev) => {
                ev.stopPropagation();
                alert(`${targetDateStr} の予定が多すぎます。リストビューで確認してください。`);
            };
            eventsContainer.appendChild(moreEl);
        }
        
        cell.appendChild(eventsContainer);
        grid.appendChild(cell);
    }
}

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

function formatEventHeaderDate(dateStr) {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    const dateNum = d.getDate();
    const day = WEEKDAYS[d.getDay()];
    return `${dateNum}日(${day})`;
}

function formatEventDateTime(startStr, endStr, isAllDay) {
    const start = new Date(startStr);
    if (isNaN(start.getTime())) return '日時未定';
    
    const month = start.getMonth() + 1;
    const date = start.getDate();
    const day = WEEKDAYS[start.getDay()];
    const datePart = `${month}/${date}(${day})`;
    
    if (isAllDay) {
        return `${datePart} 終日`;
    }
    
    const timePart = startStr.substring(11, 16);
    let endPart = '';
    if (endStr) {
        const end = new Date(endStr);
        if (!isNaN(end.getTime())) {
            endPart = ` - ${endStr.substring(11, 16)}`;
        }
    }
    return `${datePart}${timePart}${endPart}`;
}

function formatCreatedAt(createdStr) {
    if (!createdStr) return '';
    const d = new Date(createdStr);
    if (isNaN(d.getTime())) return '';
    const year = d.getFullYear();
    const month = d.getMonth() + 1;
    const date = d.getDate();
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    return `${year}/${month}/${date} ${hours}:${minutes}`;
}

function renderList() {
    const filtered = getFilteredEvents();

    const container = document.getElementById('event-list-content');
    if (filtered.length === 0) {
        container.innerHTML = '<p class="text-gray-500 p-4">表示するイベントがありません。</p>';
        return;
    }

    // 1. 日付順にソート (start_time 昇順)
    const sorted = [...filtered].sort((a, b) => {
        if (!a.start_time) return 1;
        if (!b.start_time) return -1;
        return a.start_time.localeCompare(b.start_time);
    });

    // 2. 日付ごとにグループ化
    const groupsMap = {};
    sorted.forEach(e => {
        const dateKey = e.start_time ? e.start_time.split('T')[0] : '未定';
        if (!groupsMap[dateKey]) {
            groupsMap[dateKey] = [];
        }
        groupsMap[dateKey].push(e);
    });

    // 今日の日付文字列 (JST対応でローカル時間を基準にする)
    const now = new Date();
    const todayStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    // 3. HTMLを構築
    let html = '';
    
    Object.keys(groupsMap).forEach(dateStr => {
        const dateEvents = groupsMap[dateStr];
        
        // 日付ヘッダーのフォーマット
        let headerText = '日時未定';
        let todayBadgeHtml = '';
        
        if (dateStr !== '未定') {
            headerText = formatEventHeaderDate(dateStr);
            if (dateStr === todayStr) {
                const d = new Date(dateStr);
                todayBadgeHtml = `<span class="ml-2 bg-[#1E2B7A] text-white text-xs px-2.5 py-0.5 rounded-full font-bold shadow-sm ants-tabular">${d.getDate()}日(今日)</span>`;
            }
        }

        html += `
        <div class="space-y-2 mb-4">
            <div class="flex items-center text-sm font-bold text-[#111827] border-b border-[#DCE3EE] pb-1 px-1">
                <span>${headerText}</span>
                ${todayBadgeHtml}
            </div>
        `;

        dateEvents.forEach(e => {
            const groupInfo = getEventTargetGroupsInfo(e);
            const groupName = groupInfo.name;
            const groupColor = groupInfo.color;
            const categoryObj = categories.find(c => c.name === e.category);
            const categoryColor = categoryObj?.color || '#bfdbfe';
            
            // 出欠状況
            const myAtt = attendances.find(a => a.event_id === e.id);
            let statusStr = myAtt && myAtt.status ? myAtt.status : '未回答';
            if (statusStr === '未定') statusStr = '保留';
            
            // 日時フォーマット
            const dt = formatEventDateTime(e.start_time, e.end_time, e.is_all_day);

            // 登録者名と作成日時のフォーマット
            let creatorName = '不明';
            if (e.created_by) {
                const userObj = appUsers.find(u => u.email === e.created_by);
                creatorName = userObj ? (userObj.name || e.created_by.split('@')[0]) : e.created_by.split('@')[0];
            }
            const createdAtStr = formatCreatedAt(e.created_at);
            const creatorHtml = e.created_by ? `
                <div class="flex items-center text-[#5C6678] text-[10px] mt-1 space-x-1">
                    <span class="w-4 h-4 rounded-full bg-[#EEF1FA] flex items-center justify-center text-[10px] text-[#1E2B7A] font-bold">👤</span>
                    <span>${creatorName} ${createdAtStr}</span>
                </div>
            ` : '';

            // 右上のバッジ（回答期限と出欠マーク）
            let rightHeaderHtml = '';
            if (e.requires_attendance) {
                const isPastDeadline = e.attendance_deadline ? new Date() > new Date(e.attendance_deadline) : false;
                let deadlineBadgeClass = 'bg-[#EDF1F7] text-[#4B5565]';
                let deadlineText = '';
                
                if (isPastDeadline) {
                    deadlineText = '回答期限切れ';
                    deadlineBadgeClass = 'bg-[#EDF1F7] text-[#5C6678]';
                } else if (e.attendance_deadline) {
                    const dl = new Date(e.attendance_deadline);
                    const dlMonth = dl.getMonth() + 1;
                    const dlDate = dl.getDate();
                    const dlHours = String(dl.getHours()).padStart(2, '0');
                    const dlMinutes = String(dl.getMinutes()).padStart(2, '0');
                    deadlineText = `回答期限: ${dlMonth}/${dlDate} ${dlHours}:${dlMinutes}`;
                }

                const deadlineHtml = deadlineText ? `<span class="text-[10px] px-1.5 py-0.5 rounded ${deadlineBadgeClass} font-semibold ants-tabular">${deadlineText}</span>` : '';

                // 出欠アイコン (画像に近いスタイル)
                let statusIconHtml = '';
                if (statusStr === '出席') {
                    statusIconHtml = `<div class="flex items-center justify-center w-5 h-5 bg-[#0A7A66] text-white rounded-full text-[10px] font-bold shadow-sm" title="出席">O</div>`;
                } else if (statusStr === '欠席') {
                    statusIconHtml = `<div class="flex items-center justify-center w-5 h-5 bg-[#4B5565] text-white rounded text-[10px] font-bold shadow-sm" title="欠席">X</div>`;
                } else if (statusStr === '保留') {
                    statusIconHtml = `<div class="flex items-center justify-center w-5 h-5 bg-[#B45309] text-white rounded-full text-[10px] font-bold shadow-sm" title="保留">-</div>`;
                } else {
                    statusIconHtml = `<div class="flex items-center justify-center w-5 h-5 bg-[#C41E24] text-white rounded-full text-[10px] font-bold shadow-sm" title="未回答">?</div>`;
                }

                rightHeaderHtml = `
                    <div class="flex items-center space-x-2 shrink-0">
                        ${deadlineHtml}
                        ${statusIconHtml}
                    </div>
                `;
            }

            html += `
            <div class="p-2.5 px-3 border border-[#DCE3EE] rounded-xl hover:shadow-md transition-[box-shadow,border-color] bg-white flex flex-col justify-between cursor-pointer relative shadow-sm" onclick="window.att_openEventDetail('${e.id}')">
                
                <!-- カード上部（タイトルと右上バッジ） -->
                <div class="flex justify-between items-start mb-1 gap-2">
                    <h3 class="font-bold text-sm md:text-base text-gray-800 flex items-center pr-2">
                        <span class="mr-1 text-base">📅</span>
                        <span>${e.title}</span>
                    </h3>
                    ${rightHeaderHtml}
                </div>

                <!-- カード中部（カテゴリと詳細） -->
                <div class="flex flex-wrap items-center gap-2 text-[11px] md:text-xs text-gray-600">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold" style="background-color: ${categoryColor}; color: #1f2937">${e.category || 'イベント'}</span>
                    ${generateGroupTagsHtml(groupInfo)}
                    <span class="flex items-center space-x-1">
                        <span>🕒</span>
                        <span>${dt}</span>
                    </span>
                    <span class="flex items-center space-x-0.5">
                        <span>📍</span>
                        <span>${formatLocationHtml(e.location)}</span>
                    </span>
                </div>

                <!-- カード下部（登録者と詳細矢印） -->
                <div class="flex justify-between items-end mt-1">
                    ${creatorHtml}
                    <!-- 詳細矢印 (緑の右向き) -->
                    <div class="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center hover:bg-green-100 transition absolute right-2 bottom-2">
                        <span class="text-green-700 text-[10px] font-bold leading-none">&#10095;</span>
                    </div>
                </div>

            </div>
            `;
        });

        html += `</div>`;
    });

    container.innerHTML = html;
}

// =====================================
// モーダルとDB操作（イベント）
// =====================================
function openAddEventModal(dateStr = '', sourceEvent = null, isEdit = false, initialDates = null) {
    let titleVal = '';
    if (sourceEvent) {
        titleVal = sourceEvent.title.replace(/"/g, '&quot;');
        if (!isEdit) titleVal += ' (コピー)';
    }
    const isNew = !sourceEvent && !isEdit;
    
    // Initialize modalSelectedDates
    if (initialDates && initialDates.length > 0) {
        modalSelectedDates = [...initialDates];
    } else if (sourceEvent) {
        modalSelectedDates = [sourceEvent.start_time.split('T')[0]];
    } else if (dateStr) {
        modalSelectedDates = [dateStr];
    } else {
        modalSelectedDates = [new Date().toISOString().split('T')[0]];
    }
    window.att_modalSelectedDates = modalSelectedDates;
    window.att_isEditingModal = isEdit;

    const timeVal = sourceEvent && sourceEvent.start_time && !sourceEvent.is_all_day ? sourceEvent.start_time.split('T')[1].substring(0,5) : (isNew ? '12:30' : '');
    const endTimeVal = sourceEvent && sourceEvent.end_time && !sourceEvent.is_all_day ? sourceEvent.end_time.split('T')[1].substring(0,5) : (isNew ? '17:00' : '');
    const isAllDay = sourceEvent ? sourceEvent.is_all_day : false;
    const categoryVal = sourceEvent ? sourceEvent.category : '';
    const locationVal = sourceEvent ? (sourceEvent.location || '').replace(/"/g, '&quot;') : '';
    const descVal = sourceEvent ? (sourceEvent.description || '').replace(/</g, '&lt;').replace(/>/g, '&gt;') : '';
    const reqAtt = sourceEvent ? sourceEvent.requires_attendance : true;
    const reqDetAtt = sourceEvent ? sourceEvent.require_detailed_attendance : false;

    const timeH = timeVal ? timeVal.split(':')[0] : '';
    const timeM = timeVal ? timeVal.split(':')[1] : '';
    const endTimeH = endTimeVal ? endTimeVal.split(':')[0] : '';
    const endTimeM = endTimeVal ? endTimeVal.split(':')[1] : '';

    // Check if the current event's location is in the master list
    const isCustomLocation = !locationVal || !eventLocations.some(loc => {
        const fullVal = loc.url ? `${loc.name} ${loc.url}` : loc.name;
        return fullVal === locationVal;
    });
    
    let customName = '';
    let customUrl = '';
    if (locationVal) {
        const urlMatch = locationVal.match(/(https?:\/\/[^\s\<\>\"]+)/);
        if (urlMatch) {
            customUrl = urlMatch[0];
            customName = locationVal.replace(customUrl, '').trim();
        } else {
            customName = locationVal;
        }
    }

    // Determine custom deadline or auto-deadline status
    const hasCustomDeadline = !!(sourceEvent && sourceEvent.attendance_deadline && (sourceEvent.attendance_deadline !== getDefaultDeadline(sourceEvent.start_time.split('T')[0])));
    
    const defaultDlDate = getDefaultDeadline(modalSelectedDates[0]) ? getDefaultDeadline(modalSelectedDates[0]).split('T')[0] : '';
    const dlDate = sourceEvent && sourceEvent.attendance_deadline ? sourceEvent.attendance_deadline.split('T')[0] : defaultDlDate;
    const dlTime = sourceEvent && sourceEvent.attendance_deadline ? sourceEvent.attendance_deadline.split('T')[1].substring(0,5) : '12:00';
    const dlTimeH = dlTime ? dlTime.split(':')[0] : '12';
    const dlTimeM = dlTime ? dlTime.split(':')[1] : '00';

    const hoursOptions = (selectedVal) => '<option value="">--</option>' + Array.from({length: 24}, (_, i) => String(i).padStart(2, '0')).map(h => `<option value="${h}" ${h === selectedVal ? 'selected' : ''}>${h}</option>`).join('');
    const minutesOptions = (selectedVal) => '<option value="">--</option>' + Array.from({length: 60}, (_, i) => String(i).padStart(2, '0')).map(m => `<option value="${m}" ${m === selectedVal ? 'selected' : ''}>${m}</option>`).join('');

    const copyGroupIds = sourceEvent ? (sourceEvent.target_group_ids && sourceEvent.target_group_ids.length > 0 ? sourceEvent.target_group_ids : (sourceEvent.target_group_id ? [sourceEvent.target_group_id] : [])) : [];

    const modalTitle = isEdit ? 'イベントを編集' : (sourceEvent ? 'イベントを複製' : '新規イベント登録');

    const groupCheckboxes = `
        <div class="border p-2 rounded max-h-32 overflow-y-auto space-y-1 bg-white">
            <label class="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" id="ev-group-all" value="all" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500" ${(copyGroupIds.length === 0) ? 'checked' : ''}>
                <span class="text-xs font-medium">全体</span>
            </label>
            ${groups.map(g => `
                <label class="flex items-center space-x-2 cursor-pointer">
                    <input type="checkbox" name="ev-group-cb" value="${g.id}" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500" ${copyGroupIds.includes(g.id) ? 'checked' : ''}>
                    <span class="text-xs">${g.name}</span>
                </label>
            `).join('')}
        </div>
    `;

    let datesHtml = '';
    if (isEdit) {
        datesHtml = `
            <div>
                <label class="text-xs font-bold text-gray-600">日付*</label>
                <div id="ev-dates-container" class="mt-1">
                    <input type="date" value="${modalSelectedDates[0]}" class="w-full border p-1.5 rounded text-xs px-1" onchange="window.att_onSingleDateChange(this.value)">
                </div>
            </div>
        `;
    } else {
        datesHtml = `
            <div>
                <label class="text-xs font-bold text-gray-600">日付*</label>
                <div id="ev-dates-container" class="space-y-1.5 max-h-32 overflow-y-auto border p-2 rounded bg-gray-50 mt-1">
                    <!-- Rendered by renderDateRows() -->
                </div>
                <button type="button" onclick="window.att_addDateRow()" class="mt-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-2.5 py-1 rounded text-xs font-bold flex items-center space-x-1 transition shadow-sm border border-gray-200">
                    <span>＋ 日付を追加</span>
                </button>
            </div>
        `;
    }


    const modalHtml = `
    <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100] p-4">
        <div class="bg-white p-6 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col text-sm text-gray-800">
            <h3 class="text-lg font-bold mb-3 shrink-0">${modalTitle}</h3>
            <div class="space-y-3 overflow-y-auto pr-1 flex-1">
                <div>
                    <label class="text-xs font-bold text-gray-600">イベント名*</label>
                    <input type="text" id="ev-title" value="${titleVal}" placeholder="イベント名" class="w-full border p-1.5 rounded text-xs">
                </div>
                
                <!-- Date input block -->
                ${datesHtml}
                
                <!-- Time and AllDay Row -->
                <div class="flex space-x-4 items-end">
                    <div id="ev-time-container" class="flex-1 ${isAllDay ? 'opacity-50' : ''}">
                        <label class="text-xs font-bold text-gray-600">開始時間</label>
                        <div class="flex items-center space-x-1 mt-1">
                            <select id="ev-time-h" class="w-full border py-1.5 px-1.5 rounded text-xs bg-white" ${isAllDay ? 'disabled' : ''}>${hoursOptions(timeH)}</select>
                            <span class="font-bold text-gray-500">:</span>
                            <select id="ev-time-m" class="w-full border py-1.5 px-1.5 rounded text-xs bg-white" ${isAllDay ? 'disabled' : ''}>${minutesOptions(timeM)}</select>
                        </div>
                    </div>
                    <div id="ev-end-time-container" class="flex-1 ${isAllDay ? 'opacity-50' : ''}">
                        <label class="text-xs font-bold text-gray-600">終了時間</label>
                        <div class="flex items-center space-x-1 mt-1">
                            <select id="ev-end-time-h" class="w-full border py-1.5 px-1.5 rounded text-xs bg-white" ${isAllDay ? 'disabled' : ''}>${hoursOptions(endTimeH)}</select>
                            <span class="font-bold text-gray-500">:</span>
                            <select id="ev-end-time-m" class="w-full border py-1.5 px-1.5 rounded text-xs bg-white" ${isAllDay ? 'disabled' : ''}>${minutesOptions(endTimeM)}</select>
                        </div>
                    </div>
                    <div class="flex items-center space-x-2 pb-1.5">
                        <input type="checkbox" id="ev-all-day" class="w-4 h-4 text-blue-600 cursor-pointer rounded border-gray-300 focus:ring-blue-500" ${isAllDay ? 'checked' : ''} onchange="['ev-time-h','ev-time-m','ev-end-time-h','ev-end-time-m'].forEach(id=>{const el=document.getElementById(id); el.disabled=this.checked; if(this.checked)el.value='';}); document.getElementById('ev-time-container').classList.toggle('opacity-50', this.checked); document.getElementById('ev-end-time-container').classList.toggle('opacity-50', this.checked);">
                        <label for="ev-all-day" class="font-bold text-gray-700 text-xs cursor-pointer select-none">終日</label>
                    </div>
                </div>
                
                <div class="flex space-x-2 pb-2 mb-2 border-b">
                    <div class="w-1/2">
                        <label class="text-xs font-bold text-gray-600">出欠設定</label>
                        <select id="ev-attendance-type" class="w-full border p-1.5 rounded font-bold text-xs bg-white" onchange="document.getElementById('ev-deadline-container').style.display = this.value === 'none' ? 'none' : 'block';">
                            <option value="none" ${!reqAtt ? 'selected' : ''}>なし</option>
                            <option value="simple" ${reqAtt && !reqDetAtt ? 'selected' : ''}>簡易</option>
                            <option value="detailed" ${reqAtt && reqDetAtt ? 'selected' : ''}>詳細 (車・同伴者)</option>
                        </select>
                    </div>
                    
                    <div class="w-1/2" id="ev-deadline-container" style="display: ${!reqAtt ? 'none' : 'block'}">
                        <div class="flex items-center justify-between mb-0.5">
                            <label class="text-xs font-bold text-gray-600">回答期限</label>
                            <div class="flex items-center space-x-1">
                                <input type="checkbox" id="ev-deadline-custom-cb" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5 cursor-pointer" ${hasCustomDeadline ? 'checked' : ''} onchange="window.att_toggleDeadlineCustom(this.checked)">
                                <label for="ev-deadline-custom-cb" class="text-[11px] font-bold text-gray-500 cursor-pointer select-none">個別指定</label>
                            </div>
                        </div>
                        
                        <!-- Custom Deadline Inputs -->
                        <div id="ev-deadline-custom-inputs" class="flex items-center space-x-0.5 ${hasCustomDeadline ? '' : 'hidden'}">
                            <input type="date" id="ev-deadline-date" value="${dlDate}" class="w-[50%] border p-1.5 rounded text-xs px-1" onchange="this.blur()">
                            <select id="ev-deadline-time-h" class="w-[25%] border py-1.5 px-1 rounded text-xs bg-white">${hoursOptions(dlTimeH)}</select>
                            <span class="font-bold text-gray-500">:</span>
                            <select id="ev-deadline-time-m" class="w-[25%] border py-1.5 px-1 rounded text-xs bg-white">${minutesOptions(dlTimeM)}</select>
                        </div>
                        
                        <!-- Default Deadline Auto Label -->
                        <div id="ev-deadline-auto-preview" class="text-[11px] text-gray-600 bg-gray-50 border border-dashed border-gray-200 rounded p-1.5 font-medium leading-normal ${hasCustomDeadline ? 'hidden' : ''}">
                        </div>
                    </div>
                </div>

                <div class="flex space-x-2">
                    <div class="w-1/2">
                        <label class="text-xs font-bold text-gray-600">カテゴリ</label>
                        <select id="ev-category" class="w-full border p-1.5 rounded text-xs bg-white">
                            ${categories.map(c => `<option value="${c.name}" ${c.name === categoryVal ? 'selected' : ''}>${c.name}</option>`).join('')}
                        </select>
                    </div>
                    <div class="w-1/2 flex flex-col">
                        <label class="text-xs font-bold text-gray-600 mb-1">対象グループ</label>
                        ${groupCheckboxes}
                    </div>
                </div>
                
                <!-- Place selection using Master Data -->
                <div class="flex flex-col space-y-1.5">
                    <label class="text-xs font-bold text-gray-600">場所</label>
                    <select id="ev-location-select" class="w-full border p-1.5 rounded text-xs font-medium bg-white" onchange="window.att_onLocationSelectChange(this.value)">
                        <option value="custom">-- 直接入力 / 新規マスタ追加 --</option>
                        ${eventLocations.map(loc => {
                            const fullVal = loc.url ? `${loc.name} ${loc.url}` : loc.name;
                            const isSelected = (locationVal === fullVal);
                            return `<option value="${fullVal}" ${isSelected ? 'selected' : ''}>${loc.name}${loc.url ? ' (URLあり)' : ''}</option>`;
                        }).join('')}
                    </select>
                    
                    <!-- Direct Input & Inline Master Register container -->
                    <div id="ev-location-custom-container" class="border p-2.5 rounded bg-gray-50 space-y-2 mt-1 ${isCustomLocation ? '' : 'hidden'}">
                        <div class="flex space-x-2">
                            <div class="flex-1">
                                <label class="text-[10px] font-bold text-gray-500">場所名</label>
                                <input type="text" id="ev-location-custom-name" value="${customName}" placeholder="例: 〇〇グラウンド" class="w-full border p-1 rounded text-xs bg-white">
                            </div>
                            <div class="flex-1">
                                <label class="text-[10px] font-bold text-gray-500">URL (Google Map 等、任意)</label>
                                <input type="text" id="ev-location-custom-url" value="${customUrl}" placeholder="https://..." class="w-full border p-1 rounded text-xs bg-white">
                            </div>
                        </div>
                        <div class="flex justify-end">
                            <button type="button" onclick="window.att_registerNewLocation()" class="bg-blue-50 text-blue-600 border border-blue-200 hover:bg-blue-100 px-3 py-1 rounded text-xs font-bold transition shadow-sm">
                                場所マスタに登録して選択する
                            </button>
                        </div>
                    </div>
                </div>

                <div>
                    <label class="text-xs font-bold text-gray-600">説明</label>
                    <textarea id="ev-description" placeholder="説明" class="w-full border p-1.5 rounded text-xs" rows="3">${descVal}</textarea>
                </div>
            </div>
            <div class="flex justify-end space-x-3 mt-4 pt-4 border-t shrink-0">
                <button onclick="window.att_closeModal()" class="bg-gray-300 hover:bg-gray-400 px-4 py-1.5 rounded font-bold text-xs">キャンセル</button>
                <button onclick="window.att_saveEvent(${isEdit ? `'${sourceEvent.id}'` : 'null'})" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded font-bold text-xs shadow">${isEdit ? '更新' : '保存'}</button>
            </div>
        </div>
    </div>`;
    document.getElementById('attendance-modals').innerHTML = modalHtml;

    // Call helpers to render default deadline
    updateDefaultDeadlineLabel();

    if (!isEdit) {
        renderDateRows();
    }

    // 全体と個別の排他制御イベントリスナー
    const allCb = document.getElementById('ev-group-all');
    const groupCbs = document.querySelectorAll('input[name="ev-group-cb"]');
    
    allCb.addEventListener('change', function() {
        if (this.checked) {
            groupCbs.forEach(cb => cb.checked = false);
        }
    });
    groupCbs.forEach(cb => {
        cb.addEventListener('change', function() {
            if (this.checked) {
                allCb.checked = false;
            }
        });
    });
}

async function saveEvent(editEventId = null) {
    const title = document.getElementById('ev-title').value.trim();
    
    // Get all date values from the container
    const dateInputs = document.querySelectorAll('#ev-dates-container input[type="date"]');
    const dates = Array.from(dateInputs).map(inp => inp.value).filter(Boolean);
    
    if (!title) return alert('イベント名は必須です');
    if (dates.length === 0) return alert('日付を1つ以上指定してください');

    const th = document.getElementById('ev-time-h').value;
    const tm = document.getElementById('ev-time-m').value;
    let time = '';
    if (th || tm) {
        time = `${th || '00'}:${tm || '00'}`;
    }
    
    const eth = document.getElementById('ev-end-time-h').value;
    const etm = document.getElementById('ev-end-time-m').value;
    let endTimeStr = '';
    if (eth || etm) {
        endTimeStr = `${eth || '00'}:${etm || '00'}`;
    }
    
    const isAllDay = document.getElementById('ev-all-day').checked;

    // モーダルを閉じてDOMが削除される前に、すべての入力値を取得する
    const category = document.getElementById('ev-category').value;
    const description = document.getElementById('ev-description').value;
    
    // Location handling
    const locationSelect = document.getElementById('ev-location-select');
    let location = '';
    if (locationSelect) {
        if (locationSelect.value === 'custom') {
            const custName = document.getElementById('ev-location-custom-name')?.value.trim() || '';
            const custUrl = document.getElementById('ev-location-custom-url')?.value.trim() || '';
            location = custUrl ? `${custName} ${custUrl}` : custName;
        } else {
            location = locationSelect.value;
        }
    }
    
    const attType = document.getElementById('ev-attendance-type').value;
    const requires_attendance = attType !== 'none';
    const require_detailed_attendance = attType === 'detailed';
    
    const isCustomDeadline = document.getElementById('ev-deadline-custom-cb')?.checked || false;
    const dlDate = document.getElementById('ev-deadline-date')?.value;
    const dlH = document.getElementById('ev-deadline-time-h')?.value;
    const dlM = document.getElementById('ev-deadline-time-m')?.value;

    const isAll = document.getElementById('ev-group-all').checked;
    let target_group_ids = [];
    if (!isAll) {
        document.querySelectorAll('input[name="ev-group-cb"]:checked').forEach(cb => target_group_ids.push(cb.value));
    }
    const target_group_id = target_group_ids.length > 0 ? target_group_ids[0] : null;

    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
    const MAX_RETRIES = 3;
    let attempt = 0;

    while (attempt < MAX_RETRIES) {
        attempt++;
        if (attempt > 1) {
            showLoading(`通信リトライ中 (${attempt - 1}/${MAX_RETRIES - 1}回目)...`);
            await sleep(1500);
        } else {
            showLoading('イベント保存中...');
        }

        try {
            if (editEventId) {
                const dateVal = dates[0];
                const startTime = `${dateVal}T${time || '00:00'}:00`;
                let endTime = null;
                if (endTimeStr) endTime = `${dateVal}T${endTimeStr}:00`;
                
                let attendanceDeadline = null;
                if (requires_attendance) {
                    if (isCustomDeadline) {
                        if (dlDate && dlH && dlM) {
                            attendanceDeadline = `${dlDate}T${dlH}:${dlM}:00`;
                        }
                    } else {
                        attendanceDeadline = getDefaultDeadline(dateVal);
                    }
                }
                
                const payload = {
                    title, category: category,
                    description: description,
                    location: location,
                    start_time: startTime,
                    end_time: endTime,
                    is_all_day: isAllDay,
                    requires_attendance: requires_attendance,
                    require_detailed_attendance: require_detailed_attendance,
                    attendance_deadline: attendanceDeadline,
                    target_group_id: target_group_id,
                    target_group_ids: target_group_ids.length > 0 ? target_group_ids : null,
                };
                
                const { error } = await supabaseClient.from('events').update(payload).eq('id', editEventId);
                if (error) throw error;
                await logAction('UPDATE_EVENT', `イベント「${title}」を更新しました`);
            } else {
                const payloads = dates.map(dVal => {
                    const startTime = `${dVal}T${time || '00:00'}:00`;
                    let endTime = null;
                    if (endTimeStr) endTime = `${dVal}T${endTimeStr}:00`;
                    
                    let attendanceDeadline = null;
                    if (requires_attendance) {
                        if (isCustomDeadline) {
                            if (dlDate && dlH && dlM) {
                                attendanceDeadline = `${dlDate}T${dlH}:${dlM}:00`;
                            }
                        } else {
                            attendanceDeadline = getDefaultDeadline(dVal);
                        }
                    }
                    
                    return {
                        title, category: category,
                        description: description,
                        location: location,
                        start_time: startTime,
                        end_time: endTime,
                        is_all_day: isAllDay,
                        requires_attendance: requires_attendance,
                        require_detailed_attendance: require_detailed_attendance,
                        attendance_deadline: attendanceDeadline,
                        target_group_id: target_group_id,
                        target_group_ids: target_group_ids.length > 0 ? target_group_ids : null,
                        created_by: currentUser?.email
                    };
                });
                
                const { error } = await supabaseClient.from('events').insert(payloads);
                if (error) throw error;
                await logAction('CREATE_EVENT', `イベント「${title}」を${payloads.length}件作成しました`);
            }
            
            await loadData();
            renderCalendar();
            if (!document.getElementById('list-container').classList.contains('hidden')) renderList();
            
            if (!editEventId && typeof window.att_clearDateSelection === 'function') {
                window.att_clearDateSelection();
            }
            window.att_closeModal();
            break;
        } catch (e) {
            console.error(`Save Event Attempt ${attempt} Error:`, e);
            
            const isNetworkError = e.message === 'Load failed' || e.message === 'Failed to fetch' || !e.code;
            
            if (attempt < MAX_RETRIES && isNetworkError) {
                continue;
            } else {
                let errMsg = e.message || String(e);
                if (e.details) errMsg += '\nDetails: ' + e.details;
                if (e.hint) errMsg += '\nHint: ' + e.hint;
                if (e.code) errMsg += '\nCode: ' + e.code;
                alert('保存エラー: ' + errMsg + '\n（ネットワーク接続をご確認のうえ、再度お試しください）');
                break;
            }
        }
    }
    hideLoading();
}


async function deleteEvent(id) {
    if(!confirm("このイベントを削除しますか？")) return;
    showLoading('イベント削除中...');
    try {
        await supabaseClient.from('events').delete().eq('id', id);
        await logAction('DELETE_EVENT', `イベント(ID:${id})を削除しました`);
        await loadData();
        renderCalendar();
        renderList();
        window.att_closeModal();
    } catch (e) {
        console.error(e);
    } finally { hideLoading(); }
}

// 出欠フォームを生成する共通ヘルパー（代行分も含む）
function generateAttendanceFormsHtml(ev, groupInfo, isPastDeadline = false) {
    const canAttend = groupInfo.ids.length === 0 || userGroups.some(ug => groupInfo.ids.includes(ug.group_id));
    const currentUserInDb = appUsers.find(u => u.email === currentUser.email);
    const currentUserCanUse = currentUserInDb ? currentUserInDb.can_use_attendance !== false : true;
    const targets = [];
    if (currentUserCanUse) {
        targets.push({ email: currentUser.email, name: '自分 ( ' + (currentUser?.name || currentUser.email.split('@')[0]) + ' )', canAttend: canAttend });
    }
    
    myDelegations.forEach(targetEmail => {
        const targetUser = appUsers.find(u => u.email === targetEmail);
        if (targetUser && targetUser.can_use_attendance !== false) {
            const canAttendTarget = groupInfo.ids.length === 0 || allUserGroups.some(ug => groupInfo.ids.includes(ug.group_id) && ug.user_email === targetEmail);
            targets.push({ email: targetEmail, name: targetUser.name || targetEmail.split('@')[0], canAttend: canAttendTarget });
        }
    });

    let hasAnyForm = false;

    const formsHtml = targets.map((target, idx) => {
        if (!target.canAttend) {
            return `<div class="p-3 bg-gray-50 border rounded mb-2">
                <h4 class="font-bold text-gray-700 mb-1">${target.name}</h4>
                <p class="text-xs text-red-500">※対象グループに所属していないため入力できません</p>
            </div>`;
        }
        hasAnyForm = true;
        const tAtt = allAttendances.find(a => a.event_id === ev.id && a.user_email === target.email) || {};
        let tStatus = tAtt.status || '未回答';
        if (tStatus === '未定') tStatus = '保留';
        
        // 荷物車対応のパース
        let luggageCarInit = '否';
        let displayComment = tAtt.comment || '';
        if (displayComment.startsWith('[荷物車:可]')) {
            luggageCarInit = '可';
            displayComment = displayComment.substring(8);
        } else if (displayComment.startsWith('[荷物車:否]')) {
            luggageCarInit = '否';
            displayComment = displayComment.substring(8);
        }
        
        return `
        <div class="p-3 bg-blue-50 border border-blue-100 rounded mb-3" data-target-email="${target.email}">
            <h4 class="font-bold text-blue-800 mb-2 border-b border-blue-200 pb-1">${target.name}</h4>
            <div>
                <label class="block text-xs font-bold text-gray-700 mb-1">ステータス*</label>
                <select id="att-status-${idx}" class="w-full border p-1.5 rounded text-sm font-bold" ${isPastDeadline ? 'disabled' : ''}>
                    <option value="未回答" ${tStatus==='未回答'?'selected':''}>未回答</option>
                    <option value="出席" ${tStatus==='出席'?'selected':''}>出席</option>
                    <option value="欠席" ${tStatus==='欠席'?'selected':''}>欠席</option>
                    <option value="保留" ${tStatus==='保留'?'selected':''}>保留</option>
                </select>
            </div>
            ${ev.require_detailed_attendance ? `
                <div class="flex items-center space-x-2 mt-2">
                    <div class="w-1/3">
                        <label class="block text-xs font-bold text-gray-700 mb-1">車出し可否</label>
                        <select id="att-car-flag-${idx}" class="w-full border p-1.5 rounded text-sm font-bold" onchange="const isCar = this.value === '可'; document.getElementById('att-car-cap-${idx}').disabled = !isCar; document.getElementById('att-luggage-flag-${idx}').disabled = !isCar; if(isCar && document.getElementById('att-car-cap-${idx}').value == 0) document.getElementById('att-car-cap-${idx}').value = 1;" ${isPastDeadline ? 'disabled' : ''}>
                            <option value="否" ${!tAtt.car_capacity || tAtt.car_capacity === 0 ? 'selected' : ''}>否</option>
                            <option value="可" ${tAtt.car_capacity > 0 ? 'selected' : ''}>可</option>
                        </select>
                    </div>
                    <div class="w-1/3">
                        <label class="block text-xs font-bold text-gray-700 mb-1">乗車可能人数</label>
                        <input type="number" id="att-car-cap-${idx}" value="${tAtt.car_capacity||0}" min="0" class="w-full border p-1.5 rounded text-sm" ${isPastDeadline || !tAtt.car_capacity || tAtt.car_capacity === 0 ? 'disabled' : ''}>
                    </div>
                    <div class="w-1/3">
                        <label class="block text-xs font-bold text-gray-700 mb-1">荷物車対応</label>
                        <select id="att-luggage-flag-${idx}" class="w-full border p-1.5 rounded text-sm font-bold" ${isPastDeadline || !tAtt.car_capacity || tAtt.car_capacity === 0 ? 'disabled' : ''}>
                            <option value="否" ${luggageCarInit === '否' ? 'selected' : ''}>否</option>
                            <option value="可" ${luggageCarInit === '可' ? 'selected' : ''}>可</option>
                        </select>
                    </div>
                </div>
                <div class="mt-2">
                    <label class="block text-xs font-bold text-gray-700 mb-1">同伴者 (例: 父、母、弟)</label>
                    <input type="text" id="att-acc-${idx}" value="${tAtt.accompanying_persons||''}" class="w-full border p-1.5 rounded text-sm" ${isPastDeadline ? 'disabled' : ''}>
                </div>
            ` : ''}
            <div class="mt-2">
                <label class="block text-xs font-bold text-gray-700 mb-1">コメント ${isPastDeadline ? '<span class="text-red-500 font-normal">(期限後も修正可)</span>' : ''}</label>
                <textarea id="att-comment-${idx}" class="w-full border p-1.5 rounded text-sm" rows="1">${displayComment}</textarea>
            </div>
        </div>`;
    }).join('');

    return { formsHtml, hasAnyForm };
}

window.att_openEventDetail = window.openEventDetailModal = function(eventId, activeTab = 'basic') {
    const ev = events.find(e => e.id === eventId);
    if(!ev) return;

    const groupInfo = getEventTargetGroupsInfo(ev);
    const groupName = groupInfo.name;
    const groupColor = groupInfo.color;
    const categoryObj = categories.find(c => c.name === ev.category);
    const categoryColor = categoryObj?.color || '#bfdbfe';
    let dt = '日時未定';
    if (ev.is_all_day && ev.start_time) {
        dt = ev.start_time.substring(0, 10) + ' (終日)';
    } else if (ev.start_time) {
        dt = ev.start_time.substring(0, 16).replace('T', ' ');
        if (ev.end_time) dt += ' 〜 ' + ev.end_time.substring(11, 16);
    }
    
    const myAtt = attendances.find(a => a.event_id === ev.id) || {};
    let statusStr = myAtt && myAtt.status ? myAtt.status : '未回答';
    if (statusStr === '未定') statusStr = '保留';

    const isPastDeadline = ev.attendance_deadline ? new Date() > new Date(ev.attendance_deadline) : false;
    let deadlineStr = ev.attendance_deadline ? ev.attendance_deadline.replace('T', ' ').substring(0, 16) : '設定なし';

    // 所属グループ判定 (全体 or 所属しているか)
    const canAttend = groupInfo.ids.length === 0 || userGroups.some(ug => groupInfo.ids.includes(ug.group_id));

    // 対象ユーザー一覧の収集 (グループ対象者 + 回答実績者)
    let targetUsers = [];
    if (groupInfo.ids.length === 0) {
        targetUsers = appUsers.filter(u => u.can_use_attendance !== false);
    } else {
        const memberEmails = allUserGroups.filter(ug => groupInfo.ids.includes(ug.group_id)).map(ug => ug.user_email);
        const evAtts = allAttendances.filter(a => a.event_id === ev.id);
        const answeredEmails = evAtts.map(a => a.user_email);
        targetUsers = appUsers.filter(u => u.can_use_attendance !== false && (memberEmails.includes(u.email) || answeredEmails.includes(u.email)));
    }

    // 表示切替とフィルター設定の初期値
    if (!window.att_statusViewType) window.att_statusViewType = 'group';
    if (!window.att_statusFilter) window.att_statusFilter = 'all';

    const isGroupView = (window.att_statusViewType === 'group');

    // 1. 全体集計
    let totalAttending = 0;
    let totalAbsent = 0;
    let totalPending = 0;

    targetUsers.forEach(u => {
        const att = allAttendances.find(a => a.event_id === ev.id && a.user_email === u.email);
        if (att && att.status === '出席') totalAttending++;
        else if (att && att.status === '欠席') totalAbsent++;
        else totalPending++;
    });

    // 2. グループ/属性別集計
    const rowsData = [];
    if (isGroupView) {
        groups.forEach(g => {
            const memberEmails = allUserGroups.filter(ug => ug.group_id === g.id).map(ug => ug.user_email);
            const groupMembers = targetUsers.filter(u => memberEmails.includes(u.email));
            
            let attendingCount = 0;
            let absentCount = 0;
            let pendingCount = 0;
            let hasInput = false;
            
            groupMembers.forEach(u => {
                const att = allAttendances.find(a => a.event_id === ev.id && a.user_email === u.email);
                if (att && att.status && att.status !== '未回答') {
                    hasInput = true;
                    if (att.status === '出席') attendingCount++;
                    else if (att.status === '欠席') absentCount++;
                    else pendingCount++;
                } else {
                    pendingCount++;
                }
            });
            
            if (hasInput) {
                rowsData.push({
                    name: g.name,
                    attending: attendingCount,
                    absent: absentCount,
                    pending: pendingCount
                });
            }
        });
    } else {
        userAttributes.forEach(attr => {
            const attrMembers = targetUsers.filter(u => u.attribute_id === attr.id);
            
            let attendingCount = 0;
            let absentCount = 0;
            let pendingCount = 0;
            let hasInput = false;
            
            attrMembers.forEach(u => {
                const att = allAttendances.find(a => a.event_id === ev.id && a.user_email === u.email);
                if (att && att.status && att.status !== '未回答') {
                    hasInput = true;
                    if (att.status === '出席') attendingCount++;
                    else if (att.status === '欠席') absentCount++;
                    else pendingCount++;
                } else {
                    pendingCount++;
                }
            });
            
            if (hasInput) {
                rowsData.push({
                    name: attr.name,
                    attending: attendingCount,
                    absent: absentCount,
                    pending: pendingCount
                });
            }
        });
    }

    // 表示切替トグルHTML
    const viewToggleHtml = `
        <div class="flex items-center space-x-1 mb-4 p-1 bg-[#EDF1F7] rounded-lg w-fit shrink-0">
            <button onclick="window.att_setStatusViewType('${ev.id}', 'group')" class="px-4 py-1.5 rounded-md text-xs font-bold transition-colors shadow-sm ${isGroupView ? 'bg-[#1E2B7A] text-white' : 'text-[#4B5565] hover:text-[#111827]'}">📂 グループ別</button>
            <button onclick="window.att_setStatusViewType('${ev.id}', 'attribute')" class="px-4 py-1.5 rounded-md text-xs font-bold transition-colors shadow-sm ${!isGroupView ? 'bg-[#1E2B7A] text-white' : 'text-[#4B5565] hover:text-[#111827]'}">👥 属性別</button>
        </div>
    `;

    const footnoteText = isGroupView ? '※出欠の入力があるグループのみ表示しています。' : '※出欠の入力がある属性のみ表示しています。';
    
    let tableRowsHtml = `
        <tr class="bg-[#F4F6FA] font-bold border-b border-[#DCE3EE]">
            <td class="px-4 py-2.5 text-[#111827]">全体</td>
            <td class="px-4 py-2.5 text-center text-[#0A7A66] font-extrabold ants-tabular">${totalAttending}</td>
            <td class="px-4 py-2.5 text-center text-[#C41E24] font-extrabold ants-tabular">${totalAbsent}</td>
            <td class="px-4 py-2.5 text-center text-[#4B5565] ants-tabular">${totalPending}</td>
        </tr>
    `;
    
    if (rowsData.length === 0) {
        tableRowsHtml += `
            <tr>
                <td colspan="4" class="px-4 py-6 text-center text-[#5C6678] text-xs">出欠の入力がある${isGroupView ? 'グループ' : '属性'}はありません。</td>
            </tr>
        `;
    } else {
        tableRowsHtml += rowsData.map(r => `
            <tr class="border-b border-[#DCE3EE]/60 hover:bg-[#F4F6FA]/70 transition-colors">
                <td class="px-4 py-2.5 text-[#111827] font-semibold text-xs">${r.name}</td>
                <td class="px-4 py-2.5 text-center text-[#0A7A66] font-bold text-xs ants-tabular">${r.attending}</td>
                <td class="px-4 py-2.5 text-center text-[#C41E24] font-bold text-xs ants-tabular">${r.absent}</td>
                <td class="px-4 py-2.5 text-center text-[#5C6678] text-xs ants-tabular">${r.pending}</td>
            </tr>
        `).join('');
    }

    const summaryTableHtml = `
        <div class="overflow-hidden border border-gray-200 rounded-lg shadow-sm bg-white mb-1">
            <table class="min-w-full text-xs">
                <thead>
                    <tr class="bg-gray-50 border-b border-gray-200">
                        <th class="px-4 py-2.5 text-left font-bold text-gray-600"></th>
                        <th class="px-4 py-2.5 text-center font-bold text-gray-600">🟢 参加</th>
                        <th class="px-4 py-2.5 text-center font-bold text-gray-600">❌ 不参加</th>
                        <th class="px-4 py-2.5 text-center font-bold text-gray-600">❓ 未定/その他</th>
                    </tr>
                </thead>
                <tbody>
                    ${tableRowsHtml}
                </tbody>
            </table>
        </div>
        <p class="text-[10px] text-gray-400 font-semibold mb-4">${footnoteText}</p>
    `;

    // 参加者リストの構築
    const filteredUsers = targetUsers.filter(u => {
        const att = allAttendances.find(a => a.event_id === ev.id && a.user_email === u.email);
        const statusVal = att?.status || '未回答';
        
        if (window.att_statusFilter === 'all') return true;
        if (window.att_statusFilter === 'answered') return statusVal === '出席' || statusVal === '欠席' || statusVal === '保留' || statusVal === '未定';
        if (window.att_statusFilter === 'attending') return statusVal === '出席';
        if (window.att_statusFilter === 'absent') return statusVal === '欠席';
        if (window.att_statusFilter === 'pending') return statusVal === '保留' || statusVal === '未定';
        if (window.att_statusFilter === 'unanswered') return statusVal === '未回答' || !statusVal;
        return true;
    });

    // ソートステートの初期化
    if (!window.att_statusSortKey) window.att_statusSortKey = 'default';
    if (!window.att_statusSortOrder) window.att_statusSortOrder = 'asc';

    // 参加者リストのソート
    const sortKey = window.att_statusSortKey;
    const sortOrder = window.att_statusSortOrder;

    if (sortKey !== 'default') {
        filteredUsers.sort((a, b) => {
            let valA, valB;
            if (sortKey === 'name') {
                valA = a.name || a.email.split('@')[0];
                valB = b.name || b.email.split('@')[0];
            } else if (sortKey === 'group') {
                if (isGroupView) {
                    const userGIdsA = allUserGroups.filter(ug => ug.user_email === a.email).map(ug => ug.group_id);
                    valA = groups.filter(g => userGIdsA.includes(g.id)).map(g => g.name).join(', ') || '-';
                    const userGIdsB = allUserGroups.filter(ug => ug.user_email === b.email).map(ug => ug.group_id);
                    valB = groups.filter(g => userGIdsB.includes(g.id)).map(g => g.name).join(', ') || '-';
                } else {
                    valA = userAttributes.find(attr => attr.id === a.attribute_id)?.name || '-';
                    valB = userAttributes.find(attr => attr.id === b.attribute_id)?.name || '-';
                }
            } else if (sortKey === 'status') {
                const getStatusWeight = (u) => {
                    const att = allAttendances.find(at => at.event_id === ev.id && at.user_email === u.email);
                    const statusVal = att?.status || '未回答';
                    if (statusVal === '出席') return 1;
                    if (statusVal === '保留' || statusVal === '未定') return 2;
                    if (statusVal === '未回答') return 3;
                    if (statusVal === '欠席') return 4;
                    return 5;
                };
                valA = getStatusWeight(a);
                valB = getStatusWeight(b);
            } else if (sortKey === 'comment') {
                const getMemoText = (u) => {
                    const att = allAttendances.find(at => at.event_id === ev.id && at.user_email === u.email);
                    if (!att || !att.status || att.status === '未回答') return '';
                    let displayComment = att.comment || '';
                    let luggageCar = '否';
                    if (displayComment.startsWith('[荷物車:可]')) {
                        luggageCar = '可';
                        displayComment = displayComment.substring(8);
                    } else if (displayComment.startsWith('[荷物車:否]')) {
                        luggageCar = '否';
                        displayComment = displayComment.substring(8);
                    }
                    let details = [];
                    if (ev.require_detailed_attendance) {
                        if (att.accompanying_persons) details.push(`同伴: ${att.accompanying_persons}`);
                        if (att.car_capacity && att.car_capacity > 0) {
                            details.push(`車出: 可[${att.car_capacity}人]`);
                            details.push(`荷物車: ${luggageCar}`);
                        }
                    }
                    if (displayComment.trim()) details.push(`メモ: ${displayComment.trim()}`);
                    return details.join(', ');
                };
                valA = getMemoText(a);
                valB = getMemoText(b);
            } else if (sortKey === 'updated_at') {
                const attA = allAttendances.find(at => at.event_id === ev.id && at.user_email === a.email);
                const attB = allAttendances.find(at => at.event_id === ev.id && at.user_email === b.email);
                valA = attA ? new Date(attA.updated_at).getTime() : 0;
                valB = attB ? new Date(attB.updated_at).getTime() : 0;
            }

            if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
            if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
            return 0;
        });
    }

    const filters = [
        { type: 'all', label: 'すべて' },
        { type: 'answered', label: '回答済' },
        { type: 'attending', label: '出席' },
        { type: 'absent', label: '欠席' },
        { type: 'pending', label: '保留' },
        { type: 'unanswered', label: '未回答' }
    ];
    
    const pillsHtml = filters.map(f => {
        const isActive = (window.att_statusFilter === f.type);
        return `<button onclick="window.att_setStatusFilter('${ev.id}', '${f.type}')" class="px-2.5 py-1 rounded-full text-xs font-bold transition ${isActive ? 'bg-blue-600 text-white shadow-sm' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}">${f.label}</button>`;
    }).join(' ');

    let listRowsHtml = '';
    if (filteredUsers.length === 0) {
        listRowsHtml = `
            <tr>
                <td colspan="5" class="px-4 py-6 text-center text-gray-400 text-xs">該当するメンバーはいません。</td>
            </tr>
        `;
    } else {
        listRowsHtml = filteredUsers.map(u => {
            const userName = u.name || u.email.split('@')[0];
            
            let matched = '-';
            if (isGroupView) {
                const userGIds = allUserGroups.filter(ug => ug.user_email === u.email).map(ug => ug.group_id);
                matched = groups.filter(g => userGIds.includes(g.id)).map(g => g.name).join(', ') || '-';
            } else {
                matched = userAttributes.find(a => a.id === u.attribute_id)?.name || '-';
            }
            
            const att = allAttendances.find(a => a.event_id === ev.id && a.user_email === u.email);
            let statusVal = att?.status || '未回答';
            if (statusVal === '未定') statusVal = '保留';
            
            let statusBadgeHtml = '';
            if (statusVal === '出席') {
                statusBadgeHtml = `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-green-100 text-green-800 border border-green-200">🟢 参加</span>`;
            } else if (statusVal === '欠席') {
                statusBadgeHtml = `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-red-100 text-red-800 border border-red-200">❌ 不参加</span>`;
            } else if (statusVal === '保留') {
                statusBadgeHtml = `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-yellow-100 text-yellow-800 border border-yellow-200">❓ 未定/その他</span>`;
            } else {
                statusBadgeHtml = `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-gray-100 text-gray-500 border border-gray-200">❓ 未定/その他</span>`;
            }
            
            let displayComment = att?.comment || '';
            let luggageCar = '否';
            if (displayComment.startsWith('[荷物車:可]')) {
                luggageCar = '可';
                displayComment = displayComment.substring(8);
            } else if (displayComment.startsWith('[荷物車:否]')) {
                luggageCar = '否';
                displayComment = displayComment.substring(8);
            }
            
            let details = [];
            if (att && att.status && att.status !== '未回答') {
                if (ev.require_detailed_attendance) {
                    if (att.accompanying_persons) {
                        details.push(`同伴: ${att.accompanying_persons}`);
                    }
                    if (att.car_capacity && att.car_capacity > 0) {
                        details.push(`車出: 可[${att.car_capacity}人]`);
                        details.push(`荷物車: ${luggageCar}`);
                    }
                }
                if (displayComment.trim()) {
                    details.push(`メモ: ${displayComment.trim()}`);
                }
            }
            
            const memoText = details.length > 0 ? details.join(', ') : '-';
            const updatedTimeText = att ? formatUpdatedAt(att.updated_at) : '-';
            
            return `
                <tr class="hover:bg-gray-50/50 border-b border-gray-100 transition">
                    <td class="px-4 py-2 font-bold text-gray-800 text-[11px]">${userName}</td>
                    <td class="px-4 py-2 text-gray-500 text-[11px] font-semibold">${matched}</td>
                    <td class="px-4 py-2">${statusBadgeHtml}</td>
                    <td class="px-4 py-2 text-gray-600 text-[11px] max-w-[180px] truncate" title="${memoText}">${memoText}</td>
                    <td class="px-4 py-2 text-gray-400 text-[11px] font-semibold">${updatedTimeText}</td>
                </tr>
            `;
        }).join('');
    }

    const getArrow = (key) => {
        if (sortKey !== key) return '<span class="text-gray-300 ml-1">⇅</span>';
        return sortOrder === 'asc' ? '<span class="text-blue-600 ml-1">▲</span>' : '<span class="text-blue-600 ml-1">▼</span>';
    };

    const participantListHtml = `
        <div class="mt-4 border-t pt-4">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                <h4 class="font-bold text-gray-700 text-xs shrink-0">参加者リスト</h4>
                <div class="flex flex-wrap items-center gap-2">
                    <div class="flex items-center space-x-1">
                        ${pillsHtml}
                    </div>
                    <button onclick="window.att_exportParticipantList('${ev.id}')" class="px-3 py-1.5 rounded-lg bg-[#0A7A66] hover:bg-[#086352] text-white font-bold text-xs shadow-sm transition-colors flex items-center gap-1 shrink-0">
                        📥 CSVエクスポート
                    </button>
                </div>
            </div>
            <div class="overflow-x-auto border border-[#DCE3EE] rounded-lg shadow-sm bg-white">
                <table class="min-w-full text-xs">
                    <thead>
                        <tr class="bg-[#EDF1F7] border-b border-[#DCE3EE] select-none">
                            <th onclick="window.att_toggleSort('${ev.id}', 'name')" class="px-4 py-2 font-bold text-[#4B5565] text-left text-xs cursor-pointer hover:bg-[#DCE3EE]/60 transition-colors">名前 ${getArrow('name')}</th>
                            <th onclick="window.att_toggleSort('${ev.id}', 'group')" class="px-4 py-2 font-bold text-[#4B5565] text-left text-xs cursor-pointer hover:bg-[#DCE3EE]/60 transition-colors">${isGroupView ? 'グループ' : '属性'} ${getArrow('group')}</th>
                            <th onclick="window.att_toggleSort('${ev.id}', 'status')" class="px-4 py-2 font-bold text-[#4B5565] text-left text-xs cursor-pointer hover:bg-[#DCE3EE]/60 transition-colors">出欠 ${getArrow('status')}</th>
                            <th onclick="window.att_toggleSort('${ev.id}', 'comment')" class="px-4 py-2 font-bold text-[#4B5565] text-left text-xs cursor-pointer hover:bg-[#DCE3EE]/60 transition-colors">出欠メモ ${getArrow('comment')}</th>
                            <th onclick="window.att_toggleSort('${ev.id}', 'updated_at')" class="px-4 py-2 font-bold text-[#4B5565] text-left text-xs cursor-pointer hover:bg-[#DCE3EE]/60 transition-colors">更新日時 ${getArrow('updated_at')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${listRowsHtml}
                    </tbody>
                </table>
            </div>
        </div>
    `;

    const basicTabClass = activeTab === 'basic' ? 'border-b-2 border-[#1E2B7A] text-[#1E2B7A] font-bold' : 'text-[#5C6678] hover:text-[#111827]';
    const attTabClass = activeTab === 'attendance' ? 'border-b-2 border-[#1E2B7A] text-[#1E2B7A] font-bold' : 'text-[#5C6678] hover:text-[#111827]';
    const statusTabClass = activeTab === 'status' ? 'border-b-2 border-[#1E2B7A] text-[#1E2B7A] font-bold' : 'text-[#5C6678] hover:text-[#111827]';

    const modalHtml = `
    <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100]">
        <div class="bg-white rounded-xl shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col border border-[#DCE3EE]">
            <div class="flex justify-between items-center p-4 border-b border-[#DCE3EE] shrink-0">
                <h3 class="text-lg font-bold text-[#111827] truncate pr-2">${ev.title}</h3>
                <div class="flex items-center shrink-0">
                    <button onclick="window.att_editEvent('${ev.id}')" class="text-[#1E2B7A] text-xs font-bold border border-[#C7D2FE] bg-[#EEF1FA] px-2.5 py-1 rounded-lg hover:bg-[#E0E7FF] mr-2 transition-colors">編集</button>
                    <button onclick="window.att_copyEvent('${ev.id}')" class="text-[#4B5565] text-xs font-bold border border-[#DCE3EE] bg-white px-2.5 py-1 rounded-lg hover:bg-[#EDF1F7] mr-2 transition-colors">複製</button>
                    <button onclick="window.att_deleteEvent('${ev.id}')" class="text-[#C41E24] text-xs font-bold border border-[#FECACA] bg-[#FEF2F2] px-2.5 py-1 rounded-lg hover:bg-[#FEE2E2] mr-2 transition-colors">削除</button>
                    <button onclick="window.att_closeModal()" class="text-[#5C6678] hover:text-[#111827] text-2xl leading-none">&times;</button>
                </div>
            </div>

            <div class="flex border-b border-[#DCE3EE] shrink-0">
                <button onclick="window.att_openEventDetail('${ev.id}', 'basic')" class="flex-1 py-2 text-sm font-medium ${basicTabClass}">基本情報</button>
                ${ev.requires_attendance ? `
                    <button onclick="window.att_openEventDetail('${ev.id}', 'attendance')" class="flex-1 py-2 text-sm font-medium ${attTabClass}">出欠登録</button>
                    <button onclick="window.att_openEventDetail('${ev.id}', 'status')" class="flex-1 py-2 text-sm font-medium ${statusTabClass}">出欠状況</button>
                ` : ''}
            </div>

            <div class="p-4 overflow-y-auto">
                ${activeTab === 'basic' ? `
                    <div class="text-sm text-[#4B5565] mb-4 space-y-1">
                        <p><strong>日時:</strong> ${dt}</p>
                        <p><strong>場所:</strong> ${formatLocationHtml(ev.location)}</p>
                        <p class="flex items-center gap-1 mt-1"><strong>カテゴリ:</strong> <span class="px-2 py-0.5 rounded text-xs text-[#111827] shadow-sm" style="background-color: ${categoryColor}">${ev.category || '未設定'}</span></p>
                        <p class="flex items-center gap-1 mt-1"><strong>対象:</strong> ${generateGroupTagsHtml(groupInfo)}</p>
                        <p class="mt-2 whitespace-pre-wrap border border-[#DCE3EE] p-2 bg-[#F4F6FA] rounded-lg min-h-[60px] text-[#111827]">${ev.description || '説明なし'}</p>
                    </div>
                ` : activeTab === 'attendance' ? `
                    <div class="space-y-4">
                        <div class="text-sm border-b border-[#DCE3EE] pb-2 mb-2">
                            現在のステータス: <span class="font-bold ${statusStr==='出席'?'text-[#0A7A66]':statusStr==='欠席'?'text-[#C41E24]':'text-[#111827]'}">${statusStr}</span>
                            <br><span class="text-xs text-[#5C6678]">回答期限: ${deadlineStr}</span>
                            ${isPastDeadline ? `<span class="ml-2 text-[#C41E24] font-bold text-xs bg-[#FEF2F2] border border-[#FECACA] px-2 py-0.5 rounded shadow-sm">期限切れ</span>` : ''}
                        </div>
                        ${(() => {
                            const { formsHtml, hasAnyForm } = generateAttendanceFormsHtml(ev, groupInfo, isPastDeadline);
                            return formsHtml + (hasAnyForm ? `
                                <div class="mt-4 text-right">
                                    <button onclick="window.att_saveAttendance('${ev.id}')" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-bold shadow">出欠を一括保存</button>
                                </div>
                            ` : '');
                        })()}
                    </div>
                ` : `
                    <div class="space-y-4">
                        ${viewToggleHtml}
                        ${summaryTableHtml}
                        ${participantListHtml}
                    </div>
                `}
            </div>
        </div>
    </div>`;
    document.getElementById('attendance-modals').innerHTML = modalHtml;
}

// =====================================
// 出欠登録フォーム
// =====================================
function openAttendanceFormModal(eventId) {
    const ev = events.find(e => e.id === eventId);
    if (!ev) return;
    const groupInfo = getEventTargetGroupsInfo(ev);
    
    const isPastDeadline = ev.attendance_deadline ? new Date() > new Date(ev.attendance_deadline) : false;
    const { formsHtml, hasAnyForm } = generateAttendanceFormsHtml(ev, groupInfo, isPastDeadline);
    
    const modalHtml = `
    <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[110]">
        <div class="bg-white p-6 rounded-lg shadow-xl w-full max-w-sm max-h-[90vh] overflow-y-auto">
            <h3 class="text-lg font-bold mb-4">出欠入力</h3>
            <div class="space-y-4">
                ${formsHtml}
            </div>
            <div class="flex justify-end space-x-3 mt-6">
                <button onclick="window.att_openEventDetail('${eventId}')" class="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded font-bold">戻る</button>
                ${hasAnyForm ? `<button onclick="window.att_saveAttendance('${eventId}')" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-bold shadow">一括保存</button>` : ''}
            </div>
        </div>
    </div>`;
    document.getElementById('attendance-modals').innerHTML = modalHtml;
}

async function saveAttendance(eventId) {
    const containers = document.querySelectorAll('[data-target-email]');
    if (containers.length === 0) return window.att_closeModal();

    const ev = events.find(e => e.id === eventId);
    if (!ev) return;
    
    const payloads = [];
    containers.forEach((container) => {
        const targetEmail = container.getAttribute('data-target-email');
        const statusEl = container.querySelector('select[id^="att-status-"]');
        if (statusEl) {
            const accEl = container.querySelector('input[id^="att-acc-"]');
            const carFlagEl = container.querySelector('select[id^="att-car-flag-"]');
            const carCapEl = container.querySelector('input[id^="att-car-cap-"]');
            const luggageFlagEl = container.querySelector('select[id^="att-luggage-flag-"]');
            const commentEl = container.querySelector('textarea[id^="att-comment-"]');
            
            const carFlag = carFlagEl ? carFlagEl.value : '否';
            const carCapacity = carFlag === '可' && carCapEl ? (parseInt(carCapEl.value) || 0) : 0;
            
            let finalComment = commentEl ? commentEl.value.trim() : '';
            
            // 詳細出欠かつ車出し「可」の場合、荷物車フラグをコメントのプレフィックスに埋め込む
            if (ev.require_detailed_attendance && carFlag === '可') {
                const luggageCar = luggageFlagEl ? luggageFlagEl.value : '否';
                finalComment = `[荷物車:${luggageCar}]` + finalComment;
            }
            
            payloads.push({
                event_id: eventId,
                user_email: targetEmail,
                status: statusEl.value,
                accompanying_persons: accEl ? accEl.value : '',
                car_capacity: carCapacity,
                separate_action: null,
                comment: finalComment,
                updated_at: new Date().toISOString()
            });
        }
    });

    showLoading('出欠保存中...');
    try {
        const { error } = await supabaseClient.from('attendances').upsert(payloads, { onConflict: 'event_id, user_email' });
        if (error) throw error;
        
        await logAction('UPDATE_ATTENDANCE', `イベント(ID:${eventId})の出欠を ${payloads.length}件更新しました`);
        
        await loadData(); // 再取得
        renderCalendar(); // カレンダーの表示を更新
        renderList();     // リストの表示を更新
        
        window.att_openEventDetail(eventId, 'status'); // 保存成功後に詳細画面の出欠状況タブに切り替える
    } catch (e) {
        console.error('Save Attendance Error:', e);
        if (e.message === 'Load failed' || e.message === 'Failed to fetch') {
            alert('出欠登録エラー: 通信に失敗しました。ネットワーク接続やデータベースの状態を確認してください。');
        } else {
            alert('出欠登録エラー: ' + e.message);
        }
    } finally { hideLoading(); }
}

// =====================================
// CSV インポート・エクスポート
// =====================================
function exportCsv() {
    const header = ['タイトル', '日付', '開始時刻', '終了時刻', '終日', 'カテゴリ', '対象グループ', '場所', '出欠管理', '詳細出欠', '説明', '回答期限'];
    const rows = [header.join(',')];
    
    events.forEach(e => {
        const date = e.start_time ? e.start_time.split('T')[0] : '';
        const startTime = e.start_time && !e.is_all_day ? e.start_time.split('T')[1].substring(0,5) : '';
        const endTime = e.end_time && !e.is_all_day ? e.end_time.split('T')[1].substring(0,5) : '';
        
        const groupInfo = getEventTargetGroupsInfo(e);
        const groupName = groupInfo.name;
        
        const escapeCsv = (str) => {
            if (str === null || str === undefined) return '""';
            const s = String(str).replace(/"/g, '""');
            return `"${s}"`;
        };
        
        rows.push([
            escapeCsv(e.title),
            escapeCsv(date),
            escapeCsv(startTime),
            escapeCsv(endTime),
            e.is_all_day ? 'TRUE' : 'FALSE',
            escapeCsv(e.category),
            escapeCsv(groupName),
            escapeCsv(e.location),
            e.requires_attendance ? 'TRUE' : 'FALSE',
            e.require_detailed_attendance ? 'TRUE' : 'FALSE',
            escapeCsv(e.description),
            escapeCsv(e.attendance_deadline)
        ].join(','));
    });
    
    const bom = new Uint8Array([0xEF, 0xBB, 0xBF]); // UTF-8 BOM
    const blob = new Blob([bom, rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `events_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

function parseCSV(text) {
    const result = [];
    let row = [];
    let field = '';
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        if (inQuotes) {
            if (char === '"') {
                if (i + 1 < text.length && text[i + 1] === '"') { field += '"'; i++; }
                else { inQuotes = false; }
            } else { field += char; }
        } else {
            if (char === '"') { inQuotes = true; }
            else if (char === ',') { row.push(field); field = ''; }
            else if (char === '\n' || char === '\r') {
                row.push(field); result.push(row); row = []; field = '';
                if (char === '\r' && i + 1 < text.length && text[i + 1] === '\n') i++;
            } else { field += char; }
        }
    }
    if (field || row.length > 0) { row.push(field); result.push(row); }
    return result;
}

window.att_importCsv = async function(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = async (e) => {
        const text = e.target.result;
        const rows = parseCSV(text);
        if (rows.length < 2) return alert('インポートするデータがありません。');
        
        const newEvents = [];
        for (let i = 1; i < rows.length; i++) {
            const row = rows[i];
            if (row.length < 2) continue;
            if (!row[0] || !row[1]) continue;
            
            const title = row[0];
            const date = row[1];
            const startTime = row[2];
            const endTime = row[3];
            const isAllDay = (row[4] || '').toUpperCase() === 'TRUE';
            const category = row[5];
            const groupNameStr = row[6] || '';
            const location = row[7];
            const reqAtt = (row[8] || '').toUpperCase() === 'TRUE' || (row[8] || '').trim() === '';
            const reqDetAtt = (row[9] || '').toUpperCase() === 'TRUE';
            const description = row[10];
            const attendanceDeadline = row[11] || null;
            
            const startDt = `${date}T${startTime || '00:00'}:00`;
            let endDt = null;
            if (endTime) endDt = `${date}T${endTime}:00`;
            
            const groupNames = groupNameStr.split(',').map(s => s.trim());
            const matchedGroups = groups.filter(g => groupNames.includes(g.name));
            const target_group_ids = matchedGroups.length > 0 ? matchedGroups.map(g => g.id) : null;
            const target_group_id = target_group_ids ? target_group_ids[0] : null;
            
            newEvents.push({
                title,
                category: category || null,
                description: description || null,
                location: location || null,
                start_time: startDt,
                end_time: endDt,
                is_all_day: isAllDay,
                requires_attendance: reqAtt,
                require_detailed_attendance: reqDetAtt,
                attendance_deadline: attendanceDeadline,
                target_group_id: target_group_id,
                target_group_ids: target_group_ids,
                created_by: currentUser?.email
            });
        }
        
        if (newEvents.length === 0) return alert('インポート可能なイベントがありませんでした。\nタイトルと日付は必須です。');

        const listHtml = newEvents.map(ev => {
            const dt = ev.is_all_day ? ev.start_time.split('T')[0] + ' (終日)' : ev.start_time.replace('T', ' ').substring(0, 16);
            return `<div class="text-sm border-b py-2 border-gray-200">
                <div class="font-bold text-gray-800">${ev.title}</div>
                <div class="text-gray-600 text-xs">${dt}</div>
            </div>`;
        }).join('');

        const modalHtml = `
        <div id="csv-import-confirm-modal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[120]">
            <div class="bg-white p-6 rounded-lg shadow-xl w-full max-w-md max-h-[90vh] flex flex-col">
                <h3 class="text-lg font-bold mb-4">インポート確認 (${newEvents.length}件)</h3>
                <div class="overflow-y-auto flex-1 mb-4 border rounded p-2 bg-gray-50 min-h-[150px]">
                    ${listHtml}
                </div>
                <div class="flex justify-end space-x-3 mt-2">
                    <button id="btn-cancel-import" class="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded font-bold">キャンセル</button>
                    <button id="btn-exec-import" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-bold shadow">インポート実行</button>
                </div>
            </div>
        </div>`;

        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = modalHtml;
        document.body.appendChild(tempDiv.firstElementChild);

        document.getElementById('btn-cancel-import').onclick = () => {
            document.getElementById('csv-import-confirm-modal').remove();
            document.getElementById('file-import-csv').value = '';
        };

        document.getElementById('btn-exec-import').onclick = async () => {
            document.getElementById('csv-import-confirm-modal').remove();
            showLoading('インポート実行中...');
            try {
                const { error } = await supabaseClient.from('events').insert(newEvents);
                if (error) throw error;
                await logAction('IMPORT_EVENTS', `イベントデータを${newEvents.length}件インポートしました`);
                alert(`${newEvents.length}件のインポートが完了しました。`);
                await loadData();
                renderCalendar();
                renderList();
            } catch (err) {
                alert('インポート中にエラーが発生しました:\n' + err.message);
            } finally {
                hideLoading();
                document.getElementById('file-import-csv').value = '';
            }
        };
    };
    reader.readAsText(file);
};

// =====================================
// 一括登録・場所マスタ・回答期限自動算出のヘルパー関数群
// =====================================
function getDefaultDeadline(eventDateStr) {
    if (!eventDateStr) return null;
    const d = new Date(eventDateStr + 'T00:00:00');
    if (isNaN(d.getTime())) return null;
    const deadlineDate = new Date(d.getTime() - 3 * 24 * 60 * 60 * 1000);
    const year = deadlineDate.getFullYear();
    const month = String(deadlineDate.getMonth() + 1).padStart(2, '0');
    const date = String(deadlineDate.getDate()).padStart(2, '0');
    return `${year}-${month}-${date}T12:00:00`;
}

function formatDefaultDeadlineDisplay(eventDateStr) {
    const dlStr = getDefaultDeadline(eventDateStr);
    if (!dlStr) return '';
    const d = new Date(dlStr);
    const year = d.getFullYear();
    const month = d.getMonth() + 1;
    const date = d.getDate();
    const day = WEEKDAYS[d.getDay()];
    return `${year}/${month}/${date}(${day}) 12:00`;
}

function formatLocationHtml(locationStr) {
    if (!locationStr) return '未定';
    let escaped = locationStr
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    
    const urlRegex = /(https?:\/\/[^\s\<\>\"]+)/g;
    return escaped.replace(urlRegex, (url) => {
        return `<a href="${url}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="text-blue-600 hover:underline inline-flex items-center space-x-0.5 ml-1 font-semibold">
            <span>地図/リンク</span>
            <svg class="w-3.5 h-3.5 inline ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
        </a>`;
    });
}

function updateMultiselectBar() {
    const bar = document.getElementById('multiselect-bar');
    const count = document.getElementById('multiselect-count');
    if (!bar || !count) return;
    
    if (window.att_multiSelectMode && window.att_selectedDates.size > 0) {
        count.textContent = window.att_selectedDates.size;
        bar.classList.remove('hidden');
    } else {
        bar.classList.add('hidden');
    }
}

function clearDateSelection() {
    window.att_selectedDates.clear();
    renderCalendar();
    updateMultiselectBar();
}

function openBulkAddEvent() {
    if (window.att_selectedDates.size === 0) {
        alert('日程が選択されていません。');
        return;
    }
    const sortedDates = Array.from(window.att_selectedDates).sort();
    openAddEventModal('', null, false, sortedDates);
}

function renderDateRows() {
    const container = document.getElementById('ev-dates-container');
    if (!container) return;
    
    container.innerHTML = '';
    if (modalSelectedDates.length === 0) {
        container.innerHTML = '<div class="text-xs text-gray-500 py-1.5 text-center">日付が選択されていません</div>';
        return;
    }
    
    modalSelectedDates.forEach((dVal, idx) => {
        const row = document.createElement('div');
        row.className = 'flex items-center space-x-2 bg-white p-1.5 rounded border shadow-sm';
        
        const input = document.createElement('input');
        input.type = 'date';
        input.value = dVal;
        input.className = 'border rounded text-xs px-2 py-1 flex-1 min-w-0 font-medium focus:ring-1 focus:ring-blue-500 focus:border-blue-500';
        input.onchange = (e) => {
            modalSelectedDates[idx] = e.target.value;
            updateDefaultDeadlineLabel();
        };
        row.appendChild(input);
        
        if (!window.att_isEditingModal) {
            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'text-red-500 hover:text-red-700 font-bold p-1 transition rounded hover:bg-red-50';
            delBtn.innerHTML = `
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
            `;
            delBtn.onclick = () => {
                modalSelectedDates.splice(idx, 1);
                renderDateRows();
                updateDefaultDeadlineLabel();
            };
            row.appendChild(delBtn);
        }
        
        container.appendChild(row);
    });
}

function addDateRow() {
    let nextDateStr = new Date().toISOString().split('T')[0];
    if (modalSelectedDates.length > 0) {
        const lastDate = new Date(modalSelectedDates[modalSelectedDates.length - 1]);
        if (!isNaN(lastDate.getTime())) {
            lastDate.setDate(lastDate.getDate() + 1);
            nextDateStr = lastDate.toISOString().split('T')[0];
        }
    }
    modalSelectedDates.push(nextDateStr);
    renderDateRows();
    updateDefaultDeadlineLabel();
}

function removeDateRow(idx) {
    modalSelectedDates.splice(idx, 1);
    renderDateRows();
    updateDefaultDeadlineLabel();
}

function updateDefaultDeadlineLabel() {
    const previewEl = document.getElementById('ev-deadline-auto-preview');
    if (!previewEl) return;
    
    if (modalSelectedDates.length === 0) {
        previewEl.innerHTML = '<span class="text-red-500 font-semibold text-xs">日付を入力してください</span>';
        return;
    }
    
    if (modalSelectedDates.length === 1) {
        const dl = getDefaultDeadline(modalSelectedDates[0]);
        if (dl) {
            const formatted = formatDefaultDeadlineDisplay(modalSelectedDates[0]);
            previewEl.innerHTML = `<span class="text-blue-600 font-bold">自動算出:</span> ${formatted}`;
        } else {
            previewEl.innerHTML = '<span class="text-red-500 font-semibold text-xs">日付が不正です</span>';
        }
    } else {
        const formatted1 = formatDefaultDeadlineDisplay(modalSelectedDates[0]);
        previewEl.innerHTML = `<span class="text-blue-600 font-bold">自動算出:</span> 各日程の3日前の12:00<br><span class="text-[10px] text-gray-400 font-semibold">(例: ${modalSelectedDates[0]}分 → ${formatted1})</span>`;
    }
}

function onLocationSelectChange(value) {
    const customContainer = document.getElementById('ev-location-custom-container');
    if (!customContainer) return;
    if (value === 'custom') {
        customContainer.classList.remove('hidden');
    } else {
        customContainer.classList.add('hidden');
    }
}

async function registerNewLocation() {
    const nameInput = document.getElementById('ev-location-custom-name');
    const urlInput = document.getElementById('ev-location-custom-url');
    if (!nameInput) return;
    
    const name = nameInput.value.trim();
    const url = urlInput ? urlInput.value.trim() : '';
    
    if (!name) return alert('場所名は必須です');
    
    showLoading('場所マスタに登録中...');
    try {
        const { error } = await supabaseClient.from('event_locations').insert({ name, url: url || null });
        if (error) throw error;
        
        const { data: locData } = await supabaseClient.from('event_locations').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: true });
        if (locData) eventLocations = locData;
        
        const selectEl = document.getElementById('ev-location-select');
        if (selectEl) {
            const fullVal = url ? `${name} ${url}` : name;
            selectEl.innerHTML = `
                <option value="custom">-- 直接入力 / 新規マスタ追加 --</option>
                ${eventLocations.map(loc => {
                    const fVal = loc.url ? `${loc.name} ${loc.url}` : loc.name;
                    return `<option value="${fVal}" ${fVal === fullVal ? 'selected' : ''}>${loc.name}${loc.url ? ' (URLあり)' : ''}</option>`;
                }).join('')}
            `;
            
            const customContainer = document.getElementById('ev-location-custom-container');
            if (customContainer) customContainer.classList.add('hidden');
            
            nameInput.value = '';
            if (urlInput) urlInput.value = '';
        }
        alert('場所マスタに登録しました');
    } catch (err) {
        console.error("Failed to register location:", err);
        alert('マスタ登録エラー: ' + (err.message || String(err)));
    } finally {
        hideLoading();
    }
}

// =====================================
// Global Window API Bindings
// =====================================
window.att_closeModal = () => {
    const modalsContainer = document.getElementById('attendance-modals');
    if (modalsContainer) modalsContainer.innerHTML = '';
};
window.att_saveEvent = saveEvent;
window.att_deleteEvent = deleteEvent;
window.att_openEventDetail = openEventDetailModal;
window.att_openAttendanceForm = openAttendanceFormModal;
window.att_saveAttendance = saveAttendance;
window.att_exportCsv = exportCsv;
window.att_statusViewType = window.att_statusViewType || 'group';
window.att_statusFilter = window.att_statusFilter || 'all';
window.att_setStatusViewType = (eventId, viewType) => {
    window.att_statusViewType = viewType;
    window.att_openEventDetail(eventId, 'status');
};
window.att_setStatusFilter = (eventId, filterType) => {
    window.att_statusFilter = filterType;
    window.att_openEventDetail(eventId, 'status');
};
window.att_copyEvent = function(eventId) {
    const ev = events.find(e => e.id === eventId);
    if (!ev) return;
    const initialDates = window.att_selectedDates && window.att_selectedDates.size > 0 ? Array.from(window.att_selectedDates).sort() : null;
    openAddEventModal('', ev, false, initialDates);
};
window.att_editEvent = function(eventId) {
    const ev = events.find(e => e.id === eventId);
    if (!ev) return;
    openAddEventModal('', ev, true);
};

window.att_addDateRow = addDateRow;
window.att_removeDateRow = removeDateRow;
window.att_renderDateRows = renderDateRows;
window.att_updateDefaultDeadlineLabel = updateDefaultDeadlineLabel;
window.att_openBulkAddEvent = openBulkAddEvent;
window.att_clearDateSelection = clearDateSelection;
window.att_onLocationSelectChange = onLocationSelectChange;
window.att_registerNewLocation = registerNewLocation;
window.att_updateMultiselectBar = updateMultiselectBar;

window.att_onSingleDateChange = (val) => {
    modalSelectedDates = [val];
    updateDefaultDeadlineLabel();
    
    // Also update the custom deadline inputs to match the new date's default deadline
    const dl = getDefaultDeadline(val);
    if (dl) {
        const dlDate = dl.split('T')[0];
        const dlTime = dl.split('T')[1].substring(0,5);
        const dlH = dlTime.split(':')[0];
        const dlM = dlTime.split(':')[1];
        
        const dateInput = document.getElementById('ev-deadline-date');
        const hSelect = document.getElementById('ev-deadline-time-h');
        const mSelect = document.getElementById('ev-deadline-time-m');
        
        if (dateInput) dateInput.value = dlDate;
        if (hSelect) hSelect.value = dlH;
        if (mSelect) mSelect.value = dlM;
    }
};

window.att_toggleDeadlineCustom = (isChecked) => {
    const customInputs = document.getElementById('ev-deadline-custom-inputs');
    const autoPreview = document.getElementById('ev-deadline-auto-preview');
    if (!customInputs || !autoPreview) return;
    if (isChecked) {
        customInputs.classList.remove('hidden');
        autoPreview.classList.add('hidden');
        
        // Populate custom inputs if they are empty
        const dateVal = modalSelectedDates[0];
        const dl = getDefaultDeadline(dateVal);
        if (dl) {
            const dlDate = dl.split('T')[0];
            const dlTime = dl.split('T')[1].substring(0,5);
            const dlH = dlTime.split(':')[0];
            const dlM = dlTime.split(':')[1];
            
            const dateInput = document.getElementById('ev-deadline-date');
            const hSelect = document.getElementById('ev-deadline-time-h');
            const mSelect = document.getElementById('ev-deadline-time-m');
            
            if (dateInput && !dateInput.value) dateInput.value = dlDate;
            if (hSelect && !hSelect.value) hSelect.value = dlH;
            if (mSelect && !mSelect.value) mSelect.value = dlM;
        }
    } else {
        customInputs.classList.add('hidden');
        autoPreview.classList.remove('hidden');
        updateDefaultDeadlineLabel();
    }
};

function isBasicHoliday(date) {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    
    // 静的祝日
    if (month === 1 && day === 1) return true; // 元日
    if (month === 2 && day === 11) return true; // 建国記念の日
    if (month === 2 && day === 23) return true; // 天皇誕生日
    if (month === 4 && day === 29) return true; // 昭和の日
    if (month === 5 && day === 3) return true; // 憲法記念日
    if (month === 5 && day === 4) return true; // みどりの日
    if (month === 5 && day === 5) return true; // こどもの日
    if (month === 8 && day === 11) return true; // 山の日
    if (month === 11 && day === 3) return true; // 文化の日
    if (month === 11 && day === 23) return true; // 勤労感謝の日
    
    // ハッピーマンデー (第2月曜日など)
    const dayOfWeek = date.getDay();
    if (dayOfWeek === 1) { // 月曜日
        const nth = Math.floor((day - 1) / 7) + 1;
        if (month === 1 && nth === 2) return true; // 成人の日
        if (month === 7 && nth === 3) return true; // 海の日 (第3月曜日)
        if (month === 9 && nth === 3) return true; // 敬老の日 (第3月曜日)
        if (month === 10 && nth === 2) return true; // スポーツの日 (第2月曜日)
    }
    
    // 春分の日・秋分の日の簡易計算
    if (month === 3) {
        const syunbun = Math.floor(20.8431 + 0.242194 * (year - 1980) - Math.floor((year - 1980) / 4));
        if (day === syunbun) return true;
    }
    if (month === 9) {
        const syubun = Math.floor(23.2488 + 0.242194 * (year - 1980) - Math.floor((year - 1980) / 4));
        if (day === syubun) return true;
    }
    
    return false;
}

function isJapaneseHoliday(date) {
    // 1. 基本的な祝日に該当するか
    if (isBasicHoliday(date)) return true;
    
    const year = date.getFullYear();
    const month = date.getMonth();
    const day = date.getDate();
    const dayOfWeek = date.getDay();
    
    // 2. 振替休日判定（日曜日の翌日が祝日の場合）
    // 月曜日が平日の場合、前日の日曜日が基本祝日なら振替休日
    if (dayOfWeek === 1) {
        const prevDate = new Date(year, month, day - 1);
        if (isBasicHoliday(prevDate)) return true;
    }
    
    // 3. 国民の休日判定（祝日と祝日に挟まれた平日）
    // 前日と翌日が基本祝日であり、かつ当日が日曜日・祝日ではない場合
    const prevDate = new Date(year, month, day - 1);
    const nextDate = new Date(year, month, day + 1);
    if (isBasicHoliday(prevDate) && isBasicHoliday(nextDate) && dayOfWeek !== 0) {
        return true;
    }
    
    return false;
}

// =====================================
// イベント（予定）CSVインポート・エクスポート
// =====================================
async function exportEventsCSV() {
    showLoading('予定情報をエクスポート中...');
    try {
        const { data: dbEvents } = await supabaseClient.from('events').select('*').order('start_time', { ascending: true });
        const { data: groups } = await supabaseClient.from('groups').select('*');

        const groupMap = new Map(groups.map(g => [g.id, g.name]));

        const headers = ['ID', 'タイトル', 'カテゴリ', '場所', '開始日時', '終了日時', '説明', '終日(1/0)', '出欠回答要(1/0)', '詳細回答要(1/0)', '回答期限', '対象グループ名', '削除(1/0)'];
        const rows = [headers];

        dbEvents.forEach(e => {
            let targetGroupStr = '';
            if (e.target_group_ids && e.target_group_ids.length > 0) {
                targetGroupStr = e.target_group_ids.map(id => groupMap.get(id) || '').filter(name => name).join(', ');
            } else if (e.target_group_id) {
                targetGroupStr = groupMap.get(e.target_group_id) || '';
            }

            const startTime = e.start_time ? e.start_time.replace('T', ' ').substring(0, 16) : '';
            const endTime = e.end_time ? e.end_time.replace('T', ' ').substring(0, 16) : '';
            const deadline = e.attendance_deadline ? e.attendance_deadline.replace('T', ' ').substring(0, 16) : '';

            rows.push([
                e.id,
                e.title || '',
                e.category || '',
                e.location || '',
                startTime,
                endTime,
                e.description || '',
                e.is_all_day ? '1' : '0',
                e.requires_attendance ? '1' : '0',
                e.require_detailed_attendance ? '1' : '0',
                deadline,
                targetGroupStr,
                '0'
            ]);
        });

        const csvContent = rows.map(r => r.map(window.escapeCSV).join(',')).join('\n');
        const blob = new Blob([new Uint8Array([0xEF, 0xBB, 0xBF]), csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `schedule_${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
    } catch (e) {
        console.error(e);
        alert('予定のエクスポートに失敗しました: ' + e.message);
    } finally {
        hideLoading();
    }
}

async function handleImportEventsCSVFile(e) {
    const file = e.target.files[0];
    if (!file) return;

    showLoading('CSVファイルを解析中...');
    const reader = new FileReader();
    reader.onload = async (event) => {
        try {
            const text = event.target.result;
            const rows = window.parseCSV(text);
            if (rows.length < 2) {
                alert('有効なデータがありません。');
                hideLoading();
                return;
            }

            const headers = rows[0].map(h => h.trim());
            const idIdx = headers.indexOf('ID');
            const titleIdx = headers.indexOf('タイトル');
            const categoryIdx = headers.indexOf('カテゴリ');
            const locationIdx = headers.indexOf('場所');
            const startIdx = headers.indexOf('開始日時');
            const endIdx = headers.indexOf('終了日時');
            const descIdx = headers.indexOf('説明');
            const allDayIdx = headers.findIndex(h => h.includes('終日'));
            const reqAttIdx = headers.findIndex(h => h.includes('出欠回答要'));
            const reqDetIdx = headers.findIndex(h => h.includes('詳細回答要'));
            const deadlineIdx = headers.findIndex(h => h.includes('回答期限'));
            const groupIdx = headers.findIndex(h => h.includes('対象グループ名'));
            const deleteIdx = headers.findIndex(h => h.includes('削除'));

            if (titleIdx === -1 || startIdx === -1) {
                alert('「タイトル」および「開始日時」列は必須です。');
                hideLoading();
                return;
            }

            const { data: dbEvents } = await supabaseClient.from('events').select('*');
            const { data: groups } = await supabaseClient.from('groups').select('*');

            const groupMap = new Map(groups.map(g => [g.name, g.id]));
            const existingEventsById = new Map(dbEvents.map(ev => [ev.id, ev]));
            
            const existingEventsByKey = new Map(dbEvents.map(ev => {
                const key = `${ev.title}_${ev.start_time ? ev.start_time.substring(0, 16).replace('T', ' ') : ''}`;
                return [key, ev];
            }));

            const addList = [];
            const updateList = [];
            const deleteList = [];

            const formatDateTimeStr = (str) => {
                if (!str) return null;
                let formatted = str.trim().replace(/\//g, '-').replace(' ', 'T');
                if (formatted.length === 10) formatted += 'T00:00:00';
                else if (formatted.length === 16) formatted += ':00';
                return formatted;
            };

            for (let i = 1; i < rows.length; i++) {
                const row = rows[i];
                if (row.length < 2) continue;

                const title = (row[titleIdx] || '').trim();
                const rawStart = (row[startIdx] || '').trim();
                if (!title || !rawStart) continue;

                const start_time = formatDateTimeStr(rawStart);
                const id = idIdx !== -1 ? (row[idIdx] || '').trim() : '';
                const category = categoryIdx !== -1 ? (row[categoryIdx] || '').trim() : '';
                const location = locationIdx !== -1 ? (row[locationIdx] || '').trim() : '';
                const end_time = endIdx !== -1 ? formatDateTimeStr(row[endIdx]) : null;
                const description = descIdx !== -1 ? (row[descIdx] || '').trim() : '';

                const isAllDay = allDayIdx !== -1 ? (row[allDayIdx] === '1' || row[allDayIdx] === 'true' ? true : false) : false;
                const requiresAttendance = reqAttIdx !== -1 ? (row[reqAttIdx] === '0' || row[reqAttIdx] === 'false' ? false : true) : true;
                const requireDetailed = reqDetIdx !== -1 ? (row[reqDetIdx] === '1' || row[reqDetIdx] === 'true' ? true : false) : false;
                const deadline = deadlineIdx !== -1 ? formatDateTimeStr(row[deadlineIdx]) : null;
                const isDelete = deleteIdx !== -1 ? (row[deleteIdx] === '1' || row[deleteIdx] === '削除' ? true : false) : false;

                const rawGroupsStr = groupIdx !== -1 ? (row[groupIdx] || '').trim() : '';
                let target_group_ids = [];
                let target_group_name = '';
                if (rawGroupsStr) {
                    const groupNames = rawGroupsStr.split(',').map(name => name.trim()).filter(name => name);
                    target_group_ids = groupNames.map(name => groupMap.get(name)).filter(id => id);
                    target_group_name = groupNames.join(', ');
                }

                const item = {
                    id, title, category, location, start_time, end_time, description,
                    is_all_day: isAllDay, requires_attendance: requiresAttendance,
                    require_detailed_attendance: requireDetailed, attendance_deadline: deadline,
                    target_group_ids, target_group_name
                };

                let existing = null;
                if (id) {
                    existing = existingEventsById.get(id);
                }
                if (!existing) {
                    const key = `${title}_${rawStart.substring(0, 16).replace(/\//g, '-')}`;
                    existing = existingEventsByKey.get(key);
                }

                if (existing) {
                    item.id = existing.id;
                    if (isDelete) {
                        deleteList.push(item);
                    } else {
                        const titleChanged = existing.title !== title;
                        const catChanged = existing.category !== category;
                        const locChanged = existing.location !== location;
                        const descChanged = existing.description !== description;
                        const startChanged = (existing.start_time ? existing.start_time.substring(0, 16) : '') !== (start_time ? start_time.substring(0, 16) : '');
                        const endChanged = (existing.end_time ? existing.end_time.substring(0, 16) : '') !== (end_time ? end_time.substring(0, 16) : '');
                        const allDayChanged = existing.is_all_day !== isAllDay;
                        const reqAttChanged = existing.requires_attendance !== requiresAttendance;
                        const reqDetChanged = existing.require_detailed_attendance !== requireDetailed;
                        const deadlineChanged = (existing.attendance_deadline ? existing.attendance_deadline.substring(0, 16) : '') !== (deadline ? deadline.substring(0, 16) : '');
                        
                        const existingGroupIds = existing.target_group_ids || (existing.target_group_id ? [existing.target_group_id] : []);
                        const groupChanged = JSON.stringify([...existingGroupIds].sort()) !== JSON.stringify([...target_group_ids].sort());

                        if (titleChanged || catChanged || locChanged || descChanged || startChanged || endChanged || allDayChanged || reqAttChanged || reqDetChanged || deadlineChanged || groupChanged) {
                            updateList.push(item);
                        }
                    }
                } else {
                    if (!isDelete) {
                        addList.push(item);
                    }
                }
            }

            hideLoading();
            let warningMsg = '';
            if (deleteList.length > 0) {
                warningMsg = `⚠️ 警告: ${deleteList.length}件の予定が削除されます。予定を削除すると、その予定に紐づいているメンバー全員の出欠データや配車データも自動的に削除されます。`;
            }
            window.showCSVConfirmModal('events', addList, updateList, deleteList, '予定CSVインポート確認', warningMsg);
        } catch (err) {
            console.error(err);
            alert('CSVの解析に失敗しました: ' + err.message);
            hideLoading();
        }
    };
    reader.readAsText(file);
}

async function executeEventsImport() {
    const { add, update, delete: delList } = csvImportState;
    showLoading('予定データを保存中...');
    try {
        // 1. 削除処理
        if (delList.length > 0) {
            const delIds = delList.map(e => e.id);
            const { error: delErr } = await supabaseClient.from('events').delete().in('id', delIds);
            if (delErr) throw delErr;
            await logAction('IMPORT_EVENTS_DELETE', `${delList.length}件の予定をインポートで削除しました`);
        }

        // 2. 新規追加
        if (add.length > 0) {
            const insertPayload = add.map(e => ({
                title: e.title,
                category: e.category,
                location: e.location,
                start_time: e.start_time,
                end_time: e.end_time,
                description: e.description,
                is_all_day: e.is_all_day,
                requires_attendance: e.requires_attendance,
                require_detailed_attendance: e.requires_attendance ? e.require_detailed_attendance : false,
                attendance_deadline: e.attendance_deadline,
                target_group_ids: e.target_group_ids.length > 0 ? e.target_group_ids : null,
                created_by: currentUser?.email
            }));
            const { error: addErr } = await supabaseClient.from('events').insert(insertPayload);
            if (addErr) throw addErr;
            await logAction('IMPORT_EVENTS_ADD', `${add.length}件の予定をインポートで追加しました`);
        }

        // 3. 更新
        if (update.length > 0) {
            for (let e of update) {
                const { error: updErr } = await supabaseClient.from('events').update({
                    title: e.title,
                    category: e.category,
                    location: e.location,
                    start_time: e.start_time,
                    end_time: e.end_time,
                    description: e.description,
                    is_all_day: e.is_all_day,
                    requires_attendance: e.requires_attendance,
                    require_detailed_attendance: e.requires_attendance ? e.require_detailed_attendance : false,
                    attendance_deadline: e.attendance_deadline,
                    target_group_ids: e.target_group_ids.length > 0 ? e.target_group_ids : null
                }).eq('id', e.id);
                if (updErr) throw updErr;
            }
            await logAction('IMPORT_EVENTS_UPDATE', `${update.length}件の予定をインポートで更新しました`);
        }

        alert('予定のインポートが完了しました。');
        window.closeCSVConfirmModal();
        await loadData();
        renderCalendar();
        if (!document.getElementById('list-container').classList.contains('hidden')) renderList();
    } catch (err) {
        console.error(err);
        alert('予定データの保存に失敗しました: ' + err.message);
    } finally {
        hideLoading();
    }
}

window.executeEventsImport = executeEventsImport;

function downloadEventsCSVSample() {
    const headers = ['ID', 'タイトル', 'カテゴリ', '場所', '開始日時', '終了日時', '説明', '終日(1/0)', '出欠回答要(1/0)', '詳細回答要(1/0)', '回答期限', '対象グループ名', '削除(1/0)'];
    const rows = [
        headers,
        ['', '土曜練習', '練習', '第一グラウンド', '2026-06-20 09:00', '2026-06-20 12:00', '通常練習を行います。', '0', '1', '1', '2026-06-19 18:00', '選手・保護者', '0'],
        ['', '練習試合(イーグルス戦)', '試合', 'イーグルス球場', '2026-06-21 13:00', '2026-06-21 16:00', '遠征試合です。車出しをお願いします。', '0', '1', '1', '2026-06-20 12:00', '選手・保護者', '0']
    ];

    const csvContent = rows.map(r => r.map(window.escapeCSV).join(',')).join('\n');
    const blob = new Blob([new Uint8Array([0xEF, 0xBB, 0xBF]), csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'schedule_sample.csv';
    link.click();
}

window.att_toggleSort = function(eventId, key) {
    if (window.att_statusSortKey === key) {
        if (window.att_statusSortOrder === 'asc') {
            window.att_statusSortOrder = 'desc';
        } else {
            window.att_statusSortKey = 'default';
            window.att_statusSortOrder = 'asc';
        }
    } else {
        window.att_statusSortKey = key;
        window.att_statusSortOrder = 'asc';
    }
    window.att_openEventDetail(eventId, 'status');
};

window.att_exportParticipantList = function(eventId) {
    const ev = events.find(e => e.id === eventId);
    if (!ev) return;
    
    const groupInfo = getEventTargetGroupsInfo(ev);
    const isGroupView = (window.att_statusViewType === 'group');

    // Get target users (same filtering as UI)
    let targetUsers = [];
    if (groupInfo.ids.length === 0) {
        targetUsers = appUsers.filter(u => u.can_use_attendance !== false);
    } else {
        const memberEmails = allUserGroups.filter(ug => groupInfo.ids.includes(ug.group_id)).map(ug => ug.user_email);
        const evAtts = allAttendances.filter(a => a.event_id === ev.id);
        const answeredEmails = evAtts.map(a => a.user_email);
        targetUsers = appUsers.filter(u => u.can_use_attendance !== false && (memberEmails.includes(u.email) || answeredEmails.includes(u.email)));
    }

    // Filter target users (same as UI filters)
    const filteredUsers = targetUsers.filter(u => {
        const att = allAttendances.find(a => a.event_id === ev.id && a.user_email === u.email);
        const statusVal = att?.status || '未回答';
        
        if (window.att_statusFilter === 'all') return true;
        if (window.att_statusFilter === 'answered') return statusVal === '出席' || statusVal === '欠席' || statusVal === '保留' || statusVal === '未定';
        if (window.att_statusFilter === 'attending') return statusVal === '出席';
        if (window.att_statusFilter === 'absent') return statusVal === '欠席';
        if (window.att_statusFilter === 'pending') return statusVal === '保留' || statusVal === '未定';
        if (window.att_statusFilter === 'unanswered') return statusVal === '未回答' || !statusVal;
        return true;
    });

    // Sort target users (same as UI sorting)
    const sortKey = window.att_statusSortKey || 'default';
    const sortOrder = window.att_statusSortOrder || 'asc';
    
    if (sortKey !== 'default') {
        filteredUsers.sort((a, b) => {
            let valA, valB;
            if (sortKey === 'name') {
                valA = a.name || a.email.split('@')[0];
                valB = b.name || b.email.split('@')[0];
            } else if (sortKey === 'group') {
                if (isGroupView) {
                    const userGIdsA = allUserGroups.filter(ug => ug.user_email === a.email).map(ug => ug.group_id);
                    valA = groups.filter(g => userGIdsA.includes(g.id)).map(g => g.name).join(', ') || '-';
                    const userGIdsB = allUserGroups.filter(ug => ug.user_email === b.email).map(ug => ug.group_id);
                    valB = groups.filter(g => userGIdsB.includes(g.id)).map(g => g.name).join(', ') || '-';
                } else {
                    valA = userAttributes.find(attr => attr.id === a.attribute_id)?.name || '-';
                    valB = userAttributes.find(attr => attr.id === b.attribute_id)?.name || '-';
                }
            } else if (sortKey === 'status') {
                const getStatusWeight = (u) => {
                    const att = allAttendances.find(at => at.event_id === ev.id && at.user_email === u.email);
                    const statusVal = att?.status || '未回答';
                    if (statusVal === '出席') return 1;
                    if (statusVal === '保留' || statusVal === '未定') return 2;
                    if (statusVal === '未回答') return 3;
                    if (statusVal === '欠席') return 4;
                    return 5;
                };
                valA = getStatusWeight(a);
                valB = getStatusWeight(b);
            } else if (sortKey === 'comment') {
                const getMemoText = (u) => {
                    const att = allAttendances.find(at => at.event_id === ev.id && at.user_email === u.email);
                    if (!att || !att.status || att.status === '未回答') return '';
                    let displayComment = att.comment || '';
                    let luggageCar = '否';
                    if (displayComment.startsWith('[荷物車:可]')) {
                        luggageCar = '可';
                        displayComment = displayComment.substring(8);
                    } else if (displayComment.startsWith('[荷物車:否]')) {
                        luggageCar = '否';
                        displayComment = displayComment.substring(8);
                    }
                    let details = [];
                    if (ev.require_detailed_attendance) {
                        if (att.accompanying_persons) details.push(`同伴: ${att.accompanying_persons}`);
                        if (att.car_capacity && att.car_capacity > 0) {
                            details.push(`車出: 可[${att.car_capacity}人]`);
                            details.push(`荷物車: ${luggageCar}`);
                        }
                    }
                    if (displayComment.trim()) details.push(`メモ: ${displayComment.trim()}`);
                    return details.join(', ');
                };
                valA = getMemoText(a);
                valB = getMemoText(b);
            } else if (sortKey === 'updated_at') {
                const attA = allAttendances.find(at => at.event_id === ev.id && at.user_email === a.email);
                const attB = allAttendances.find(at => at.event_id === ev.id && at.user_email === b.email);
                valA = attA ? new Date(attA.updated_at).getTime() : 0;
                valB = attB ? new Date(attB.updated_at).getTime() : 0;
            }

            if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
            if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
            return 0;
        });
    }

    // Generate CSV content
    const headers = ['名前', isGroupView ? 'グループ' : '属性', '出欠ステータス', '同伴者', '車出し可否', '乗車人数', '荷物車対応', 'コメント', '更新日時'];
    const rows = [headers];

    filteredUsers.forEach(u => {
        const userName = u.name || u.email.split('@')[0];
        let matched = '-';
        if (isGroupView) {
            const userGIds = allUserGroups.filter(ug => ug.user_email === u.email).map(ug => ug.group_id);
            matched = groups.filter(g => userGIds.includes(g.id)).map(g => g.name).join(', ') || '-';
        } else {
            matched = userAttributes.find(attr => attr.id === u.attribute_id)?.name || '-';
        }

        const att = allAttendances.find(a => a.event_id === ev.id && a.user_email === u.email);
        let statusVal = att?.status || '未回答';
        if (statusVal === '未定') statusVal = '保留';

        let displayComment = att?.comment || '';
        let luggageCar = '否';
        if (displayComment.startsWith('[荷物車:可]')) {
            luggageCar = '可';
            displayComment = displayComment.substring(8);
        } else if (displayComment.startsWith('[荷物車:否]')) {
            luggageCar = '否';
            displayComment = displayComment.substring(8);
        }

        const accompanying = att?.accompanying_persons || '';
        const carCapacity = att?.car_capacity || 0;
        const carFlag = carCapacity > 0 ? '可' : '否';
        const updatedTimeText = att ? formatUpdatedAt(att.updated_at) : '-';

        rows.push([
            userName,
            matched,
            statusVal,
            accompanying,
            carFlag,
            carCapacity,
            luggageCar,
            displayComment,
            updatedTimeText
        ]);
    });

    const csvContent = rows.map(r => r.map(window.escapeCSV).join(',')).join('\n');
    const blob = new Blob([new Uint8Array([0xEF, 0xBB, 0xBF]), csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const cleanTitle = ev.title.replace(/[\/\\?%*:|"<>]/g, '_');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `参加者リスト_${cleanTitle}_${window.att_statusFilter}.csv`);
    document.body.removeChild(link);
};

// =====================================
// ICS (iCalendar) インポート処理
// =====================================
function formatDateTimeLocal(date) {
    if (!date || isNaN(date.getTime())) return '';
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    const h = String(date.getHours()).padStart(2, '0');
    const min = String(date.getMinutes()).padStart(2, '0');
    return `${y}-${m}-${d}T${h}:${min}`;
}

function parseICS(text) {
    const lines = text.split(/\r?\n/);
    const parsedEvents = [];
    let currentEvent = null;
    let inEvent = false;

    // 行連結処理 (前行がスペース/タブで始まっている場合、前行の続きとする)
    const unfoldedLines = [];
    for (let line of lines) {
        if (line.startsWith(' ') || line.startsWith('\t')) {
            if (unfoldedLines.length > 0) {
                unfoldedLines[unfoldedLines.length - 1] += line.substring(1);
            }
        } else {
            unfoldedLines.push(line);
        }
    }

    for (let line of unfoldedLines) {
        const cleanLine = line.trim();
        if (!cleanLine) continue;

        if (cleanLine === 'BEGIN:VEVENT') {
            currentEvent = { title: '', description: '', location: '', start: null, end: null, isAllDay: false };
            inEvent = true;
        } else if (cleanLine === 'END:VEVENT') {
            if (currentEvent) parsedEvents.push(currentEvent);
            inEvent = false;
            currentEvent = null;
        } else if (inEvent && currentEvent) {
            const colonIndex = cleanLine.indexOf(':');
            if (colonIndex === -1) continue;
            const namePart = cleanLine.substring(0, colonIndex);
            const valuePart = cleanLine.substring(colonIndex + 1);

            const name = namePart.split(';')[0];
            const params = namePart.split(';').slice(1);

            if (name === 'SUMMARY') {
                currentEvent.title = cleanICSValue(valuePart);
            } else if (name === 'DESCRIPTION') {
                currentEvent.description = cleanICSValue(valuePart);
            } else if (name === 'LOCATION') {
                currentEvent.location = cleanICSValue(valuePart);
            } else if (name === 'DTSTART') {
                const isDateOnly = params.some(p => p.toUpperCase() === 'VALUE=DATE');
                currentEvent.start = parseICSDateTime(valuePart, isDateOnly);
                if (isDateOnly) currentEvent.isAllDay = true;
            } else if (name === 'DTEND') {
                const isDateOnly = params.some(p => p.toUpperCase() === 'VALUE=DATE');
                currentEvent.end = parseICSDateTime(valuePart, isDateOnly);
            }
        }
    }
    return parsedEvents;
}

function cleanICSValue(val) {
    return val.replace(/\\n/g, '\n').replace(/\\r/g, '\r').replace(/\\t/g, '\t').replace(/\\,/g, ',').replace(/\\;/g, ';').replace(/\\\\/g, '\\');
}

function parseICSDateTime(str, isDateOnly) {
    if (!str) return null;
    const year = parseInt(str.substring(0, 4));
    const month = parseInt(str.substring(4, 6)) - 1;
    const day = parseInt(str.substring(6, 8));
    if (isDateOnly || str.indexOf('T') === -1) return new Date(year, month, day);
    
    const tIndex = str.indexOf('T');
    const hour = parseInt(str.substring(tIndex + 1, tIndex + 3));
    const min = parseInt(str.substring(tIndex + 3, tIndex + 5));
    const sec = parseInt(str.substring(tIndex + 5, tIndex + 7)) || 0;
    
    if (str.endsWith('Z')) return new Date(Date.UTC(year, month, day, hour, min, sec));
    return new Date(year, month, day, hour, min, sec);
}

async function handleImportEventsICSFile(e) {
    const file = e.target.files[0];
    if (!file) return;

    showLoading('ICSファイルを解析中...');
    const reader = new FileReader();
    reader.onload = async (ev) => {
        try {
            const text = ev.target.result;
            const parsedEvents = parseICS(text);
            hideLoading();

            if (parsedEvents.length === 0) {
                alert('ICSファイルから有効な予定が見つかりませんでした。');
                return;
            }

            renderICSImportTable(parsedEvents);
        } catch (err) {
            console.error(err);
            alert('ICSファイルの解析に失敗しました: ' + err.message);
            hideLoading();
        }
    };
    reader.readAsText(file);
    e.target.value = ''; // リセット
}

function renderICSImportTable(parsedEvents) {
    const listContainer = document.getElementById('ics-import-list');
    if (!listContainer) return;

    const countEl = document.getElementById('ics-import-count');
    if (countEl) countEl.textContent = parsedEvents.length;

    listContainer.innerHTML = parsedEvents.map((ev, idx) => {
        // カテゴリの自動推測
        const title = ev.title || '';
        const lowerTitle = title.toLowerCase();
        let guessedCategory = categories[0]?.name || '練習';
        for (let c of categories) {
            if (lowerTitle.includes(c.name)) {
                guessedCategory = c.name;
                break;
            }
        }
        if (guessedCategory === categories[0]?.name) {
            if (lowerTitle.includes('試合') || lowerTitle.includes('vs') || lowerTitle.includes('戦')) {
                const gameCat = categories.find(c => c.name === '試合');
                if (gameCat) guessedCategory = '試合';
            } else if (lowerTitle.includes('イベント') || lowerTitle.includes('会') || lowerTitle.includes('式') || lowerTitle.includes('フェス')) {
                const evCat = categories.find(c => c.name === 'イベント');
                if (evCat) guessedCategory = 'イベント';
            }
        }

        // 場所の自動推測とオプション生成
        let guessedLocationSelectVal = '';
        if (ev.location) {
            const matchedLoc = eventLocations.find(l => l.name === ev.location);
            if (matchedLoc) {
                guessedLocationSelectVal = matchedLoc.name;
            } else {
                guessedLocationSelectVal = 'custom';
            }
        }

        const startStr = formatDateTimeLocal(ev.start);
        const endStr = formatDateTimeLocal(ev.end || (ev.start ? new Date(ev.start.getTime() + 2 * 60 * 60 * 1000) : null)); // デフォルトは2時間
        
        let deadlineDate = ev.start ? new Date(ev.start.getTime() - 3 * 24 * 60 * 60 * 1000) : null;
        if (deadlineDate) {
            deadlineDate.setHours(12, 0, 0, 0); // 3日前の12:00
        }
        const deadlineStr = formatDateTimeLocal(deadlineDate);

        return `
            <div class="ics-row p-4 border border-gray-200 rounded-xl bg-gray-50/30 hover:bg-gray-50/70 transition flex gap-4" data-idx="${idx}">
                <!-- 左側: 選択チェックボックス -->
                <div class="flex items-start pt-2 justify-center shrink-0 w-8">
                    <input type="checkbox" class="ics-row-select h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500" checked>
                </div>
                
                <!-- 右側: フィールド群 -->
                <div class="flex-1 space-y-3">
                    <!-- 1行目: タイトル, カテゴリ, 場所 -->
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div>
                            <label class="block text-xs font-bold text-gray-700 mb-1">タイトル *</label>
                            <input type="text" class="ics-row-title w-full border p-2 rounded-lg font-bold text-sm bg-white focus:ring-2 focus:ring-blue-500" value="${title}">
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-gray-700 mb-1">カテゴリ</label>
                            <select class="ics-row-category w-full border p-2 rounded-lg font-semibold text-sm bg-white focus:ring-2 focus:ring-blue-500">
                                ${categories.map(c => `<option value="${c.name}" ${c.name === guessedCategory ? 'selected' : ''}>${c.name}</option>`).join('')}
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-gray-700 mb-1">場所</label>
                            <div class="flex gap-2">
                                <select class="ics-row-location-select w-1/2 border p-2 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500">
                                    <option value="">(登録場所から選択...)</option>
                                    ${eventLocations.map(l => `<option value="${l.name}" ${l.name === guessedLocationSelectVal ? 'selected' : ''}>${l.name}</option>`).join('')}
                                    <option value="custom" ${guessedLocationSelectVal === 'custom' ? 'selected' : ''}>直接入力...</option>
                                </select>
                                <input type="text" class="ics-row-location w-1/2 border p-2 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500" placeholder="直接入力" value="${ev.location || ''}">
                            </div>
                        </div>
                    </div>

                    <!-- 2行目: 日時 (開始, 終了, 終日) -->
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div>
                            <label class="block text-xs font-bold text-gray-700 mb-1">開始日時</label>
                            <input type="datetime-local" class="ics-row-start w-full border p-2 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500" value="${startStr}">
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-gray-700 mb-1">終了日時</label>
                            <input type="datetime-local" class="ics-row-end w-full border p-2 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500" value="${endStr}">
                        </div>
                        <div class="flex items-end pb-2">
                            <label class="inline-flex items-center text-sm font-semibold text-gray-700 cursor-pointer select-none">
                                <input type="checkbox" class="ics-row-allday mr-2 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" ${ev.isAllDay ? 'checked' : ''}>
                                終日イベント
                            </label>
                        </div>
                    </div>

                    <!-- 3行目: 出欠要否, 詳細回答, 回答期限 -->
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div class="flex items-center gap-4">
                            <label class="inline-flex items-center text-sm font-semibold text-gray-700 cursor-pointer select-none">
                                <input type="checkbox" class="ics-row-req-att mr-2 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" checked>
                                出欠回答を求める
                            </label>
                            <label class="inline-flex items-center text-sm font-semibold text-gray-700 cursor-pointer select-none">
                                <input type="checkbox" class="ics-row-req-det mr-2 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                                詳細回答 (車・同伴等)
                            </label>
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-gray-700 mb-1">回答期限</label>
                            <input type="datetime-local" class="ics-row-deadline w-full border p-2 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500" value="${deadlineStr}">
                        </div>
                    </div>

                    <!-- 4行目: 対象グループ (横並び) -->
                    <div>
                        <label class="block text-xs font-bold text-gray-700 mb-1">対象グループ</label>
                        <div class="flex flex-wrap gap-3 p-2.5 bg-white border rounded-lg max-h-28 overflow-y-auto">
                            ${groups.map(g => `
                                <label class="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-700 cursor-pointer select-none mr-2">
                                    <input type="checkbox" class="ics-row-group-cb h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" value="${g.id}">
                                    <span>${g.name}</span>
                                </label>
                            `).join('')}
                        </div>
                    </div>

                    <!-- 5行目: 説明 (複数行) -->
                    <div>
                        <label class="block text-xs font-bold text-gray-700 mb-1">説明 (詳細・連絡事項など)</label>
                        <textarea class="ics-row-description w-full border p-2 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500" rows="2" placeholder="改行を含む説明文を入力できます">${ev.description || ''}</textarea>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    const selectAllCb = document.getElementById('ics-select-all');
    if (selectAllCb) {
        selectAllCb.checked = true;
        selectAllCb.onclick = (e) => {
            document.querySelectorAll('.ics-row-select').forEach(cb => cb.checked = e.target.checked);
        };
    }

    const modal = document.getElementById('ics-import-modal');
    if (modal) modal.classList.remove('hidden');
}

function closeICSModal() {
    document.getElementById('ics-import-modal')?.classList.add('hidden');
}

async function executeICSImport() {
    const rows = document.querySelectorAll('.ics-row');
    const importPayload = [];

    rows.forEach(row => {
        const selectCb = row.querySelector('.ics-row-select');
        if (!selectCb || !selectCb.checked) return;

        const title = row.querySelector('.ics-row-title')?.value || '';
        if (!title) return;

        const category = row.querySelector('.ics-row-category')?.value || '';
        const location = row.querySelector('.ics-row-location')?.value || '';
        const startVal = row.querySelector('.ics-row-start')?.value || '';
        const endVal = row.querySelector('.ics-row-end')?.value || '';
        const isAllDay = row.querySelector('.ics-row-allday')?.checked || false;
        
        const target_group_ids = [];
        row.querySelectorAll('.ics-row-group-cb:checked').forEach(cb => {
            target_group_ids.push(cb.value);
        });

        const requires_attendance = row.querySelector('.ics-row-req-att')?.checked || false;
        const require_detailed_attendance = row.querySelector('.ics-row-req-det')?.checked || false;
        const deadlineVal = row.querySelector('.ics-row-deadline')?.value || '';
        const description = row.querySelector('.ics-row-description')?.value || '';

        const formatISO = (val) => {
            if (!val) return null;
            return new Date(val).toISOString();
        };

        importPayload.push({
            title,
            category,
            location,
            start_time: formatISO(startVal),
            end_time: formatISO(endVal),
            is_all_day: isAllDay,
            target_group_ids: target_group_ids.length > 0 ? target_group_ids : null,
            requires_attendance,
            require_detailed_attendance: requires_attendance ? require_detailed_attendance : false,
            attendance_deadline: requires_attendance ? formatISO(deadlineVal) : null,
            description,
            created_by: currentUser?.email
        });
    });

    if (importPayload.length === 0) {
        alert('登録対象の予定が選択されていません。');
        return;
    }

    showLoading('予定データを登録中...');
    try {
        const { error } = await supabaseClient.from('events').insert(importPayload);
        if (error) throw error;

        await logAction('IMPORT_ICS_EVENTS', `${importPayload.length}件の予定をICSファイルから一括登録しました`);
        alert(`${importPayload.length}件の予定を登録しました。`);
        closeICSModal();
        await loadData();
        renderCalendar();
        if (!document.getElementById('list-container').classList.contains('hidden')) renderList();
    } catch (err) {
        console.error(err);
        alert('予定の登録に失敗しました: ' + err.message);
    } finally {
        hideLoading();
    }
}