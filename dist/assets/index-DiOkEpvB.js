(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();let Fn=new Date,qt=[],wt=[],ft=[],Cr=[],Os=[],Qt=[],Ye=[],Bn=[],_n=[],oo=!1,lr=[],An=[],Le=[];window.att_multiSelectMode=!1;window.att_selectedDates=new Set;window.att_selectedCategories=new Set;window.att_selectedGroups=new Set;function $a(e){let t=e.target_group_ids||[];if(t.length===0&&e.target_group_id&&(t=[e.target_group_id]),t.length===0)return{ids:[],name:"全体",color:"#e5e7eb"};const n=wt.filter(a=>t.includes(a.id));return n.length===0?{ids:[],name:"全体",color:"#e5e7eb"}:{ids:t,name:n.map(a=>a.name).join(", "),color:n[0].color||"#e5e7eb",groups:n}}function qo(e){return e.ids.length===0?'<span class="text-xs border border-gray-300 text-gray-800 px-2 py-0.5 rounded shadow-sm" style="background-color: #e5e7eb">全体</span>':e.groups.map(t=>`<span class="text-xs border border-gray-300 text-gray-800 px-2 py-0.5 rounded shadow-sm" style="background-color: ${t.color||"#e5e7eb"}">${t.name}</span>`).join(" ")}function Ho(e){if(!e)return"-";try{const t=new Date(e);if(isNaN(t.getTime()))return"-";const n=t.getMonth()+1,a=t.getDate(),s=String(t.getHours()).padStart(2,"0"),r=String(t.getMinutes()).padStart(2,"0");return`${n}/${a} ${s}:${r}`}catch{return"-"}}async function cr(){try{oo||(Vi(),oo=!0),await Zn(),Et(),Wi(),zi()}catch(e){console.error("Attendance App Init Error:",e),typeof pt=="function"&&pt()}}function Vi(){var n,a,s,r,o,i,d,l,u,c,m,f,b,h,g,p,y,x,v,L,w,S,I,E,_;const e=document.getElementById("btn-logout-att");if(e&&!document.getElementById("btn-change-password-att")){const $=document.createElement("button");$.id="btn-change-password-att",$.className="text-xs md:text-sm bg-gray-500 hover:bg-gray-600 text-white px-2 py-1 md:px-3 md:py-1 rounded shadow mr-2 font-bold",$.textContent="パスワード変更",$.onclick=()=>eo(),e.parentNode.insertBefore($,e)}(n=document.getElementById("tab-calendar"))==null||n.addEventListener("click",()=>io("calendar")),(a=document.getElementById("tab-list"))==null||a.addEventListener("click",()=>{io("list"),wn()}),(s=document.getElementById("cal-prev-month"))==null||s.addEventListener("click",()=>{Fn.setMonth(Fn.getMonth()-1),Et()}),(r=document.getElementById("cal-next-month"))==null||r.addEventListener("click",()=>{Fn.setMonth(Fn.getMonth()+1),Et()}),(o=document.getElementById("cal-today"))==null||o.addEventListener("click",()=>{Fn=new Date,Et()}),(i=document.getElementById("btn-add-event"))==null||i.addEventListener("click",()=>za()),(d=document.getElementById("btn-export-events"))==null||d.addEventListener("click",ud),(l=document.getElementById("btn-import-events"))==null||l.addEventListener("click",()=>document.getElementById("input-import-events-csv").click()),(u=document.getElementById("btn-import-ics-events"))==null||u.addEventListener("click",()=>document.getElementById("input-import-events-ics").click()),(c=document.getElementById("btn-download-events-sample"))==null||c.addEventListener("click",fd),(m=document.getElementById("input-import-events-csv"))==null||m.addEventListener("change",md),(f=document.getElementById("input-import-events-ics"))==null||f.addEventListener("change",bd),(b=document.getElementById("btn-close-ics-modal-x"))==null||b.addEventListener("click",ur),(h=document.getElementById("btn-close-ics-modal"))==null||h.addEventListener("click",ur),(g=document.getElementById("btn-execute-ics-import"))==null||g.addEventListener("click",yd),(p=document.getElementById("ics-import-list"))==null||p.addEventListener("change",$=>{if($.target&&$.target.classList.contains("ics-row-location-select")){const P=$.target,C=P.closest(".ics-row").querySelector(".ics-row-location");P.value&&P.value!=="custom"?C.value=P.value:P.value==="custom"&&(C.value="",C.focus())}});const t=document.getElementById("btn-group-manage");t&&(t.style.display="none"),(y=document.getElementById("btn-toggle-multiselect"))==null||y.addEventListener("click",function(){window.att_multiSelectMode=!window.att_multiSelectMode,window.att_multiSelectMode||window.att_selectedDates.clear(),this.classList.toggle("bg-blue-600",window.att_multiSelectMode),this.classList.toggle("text-white",window.att_multiSelectMode),this.classList.toggle("bg-blue-50",!window.att_multiSelectMode),this.classList.toggle("text-blue-600",!window.att_multiSelectMode),Et(),window.att_updateMultiselectBar()}),(x=document.getElementById("btn-cal-filter"))==null||x.addEventListener("click",lo),(v=document.getElementById("btn-cal-filter-clear"))==null||v.addEventListener("click",Qs),(L=document.getElementById("btn-list-filter"))==null||L.addEventListener("click",lo),(w=document.getElementById("btn-list-filter-clear"))==null||w.addEventListener("click",Qs),(S=document.getElementById("btn-close-filter-modal-x"))==null||S.addEventListener("click",ys),(I=document.getElementById("btn-close-filter-modal"))==null||I.addEventListener("click",ys),(E=document.getElementById("btn-apply-filter"))==null||E.addEventListener("click",Ji),(_=document.getElementById("btn-filter-clear"))==null||_.addEventListener("click",Qs)}function io(e){const t=document.getElementById("tab-calendar"),n=document.getElementById("tab-list");e==="calendar"?(document.getElementById("calendar-container").classList.remove("hidden"),document.getElementById("list-container").classList.add("hidden"),t.classList.replace("bg-white","bg-green-600"),t.classList.replace("text-green-600","text-white"),n.classList.replace("bg-green-600","bg-white"),n.classList.replace("text-white","text-green-600")):(document.getElementById("calendar-container").classList.add("hidden"),document.getElementById("list-container").classList.remove("hidden"),n.classList.replace("bg-white","bg-green-600"),n.classList.replace("text-green-600","text-white"),t.classList.replace("bg-green-600","bg-white"),t.classList.replace("text-white","text-green-600"))}async function Zn(){z("イベント・出欠データ読み込み中...");try{const{data:e}=await T.from("groups").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});e&&(wt=e);const{data:t}=await T.from("event_categories").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});t&&t.length>0?ft=t:ft=[{id:"1",name:"練習"},{id:"2",name:"試合"},{id:"3",name:"イベント"}];const n=new Date,a=new Date(n.getFullYear(),n.getMonth()-6,1),s=new Date(n.getFullYear(),n.getMonth()+7,1),{data:r}=await T.from("events").select("*").gte("start_time",a.toISOString()).lt("start_time",s.toISOString()).order("start_time");r&&(qt=r);const{data:o}=await T.from("app_users").select("email, name, attribute_id, can_use_attendance");o&&(Bn=o);const{data:i}=await T.from("user_attributes").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});i&&(_n=i);try{const{data:u}=await T.from("event_locations").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});u&&(An=u)}catch(u){console.warn("event_locations table might not exist yet:",u),An=[]}const{data:d}=await T.from("user_groups").select("*");d&&(Qt=d,Q&&(Cr=d.filter(u=>u.user_email===Q.email)));let l=[];if(qt&&qt.length>0){const u=qt.map(m=>m.id),{data:c}=await T.from("attendances").select("*").in("event_id",u);c&&(l=c)}Ye=l,Q&&(Os=l.filter(u=>u.user_email===Q.email));try{const{data:u}=await T.from("master_data").select("data").eq("key","ATTENDANCE_DELEGATIONS").single();u&&u.data&&Q&&(lr=u.data[Q.email]||[])}catch{lr=[]}}catch(e){console.error("Attendance DB Error:",e)}finally{typeof pt=="function"?pt():W()}}function Wi(){const e=document.getElementById("filter-group");e&&(e.innerHTML='<option value="">すべてのグループ</option>'+wt.map(t=>`<option value="${t.id}">${t.name}</option>`).join(""))}function zi(){const e=document.getElementById("filter-category");if(!e)return;const t=e.value;e.innerHTML='<option value="">すべてのカテゴリ</option>'+ft.map(n=>`<option value="${n.name}">${n.name}</option>`).join(""),ft.some(n=>n.name===t)&&(e.value=t)}function lo(){const e=document.getElementById("filter-modal-content");if(!e)return;let t="";t+='<div class="mb-5">',t+='<h4 class="text-xs font-bold text-gray-400 tracking-wider uppercase mb-2">カテゴリ（複数選択）</h4>',ft.length===0?t+='<p class="text-xs text-gray-400">カテゴリが登録されていません</p>':(t+='<div class="grid grid-cols-2 gap-2">',ft.forEach(a=>{const s=window.att_selectedCategories.has(a.name)?"checked":"";t+=`
                <label class="flex items-center space-x-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50 p-1.5 rounded transition">
                    <input type="checkbox" class="filter-cat-checkbox w-4 h-4 rounded text-green-600 focus:ring-green-500 border-gray-300" value="${a.name}" ${s}>
                    <span class="select-none">${a.name}</span>
                </label>
            `}),t+="</div>"),t+="</div>",t+='<div class="mb-2">',t+='<h4 class="text-xs font-bold text-gray-400 tracking-wider uppercase mb-2">対象グループ（複数選択）</h4>',t+='<div class="grid grid-cols-2 gap-2">';const n=window.att_selectedGroups.has("all")?"checked":"";t+=`
        <label class="flex items-center space-x-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50 p-1.5 rounded transition font-medium">
            <input type="checkbox" class="filter-group-checkbox w-4 h-4 rounded text-green-600 focus:ring-green-500 border-gray-300" value="all" ${n}>
            <span class="select-none font-semibold text-gray-900">全体（全員対象）</span>
        </label>
    `,wt.length>0&&wt.forEach(a=>{const s=window.att_selectedGroups.has(a.id)?"checked":"";t+=`
                <label class="flex items-center space-x-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50 p-1.5 rounded transition">
                    <input type="checkbox" class="filter-group-checkbox w-4 h-4 rounded text-green-600 focus:ring-green-500 border-gray-300" value="${a.id}" ${s}>
                    <span class="select-none">${a.name}</span>
                </label>
            `}),t+="</div>",t+="</div>",e.innerHTML=t,document.getElementById("filter-modal").classList.remove("hidden")}function ys(){document.getElementById("filter-modal").classList.add("hidden")}function Ji(){const e=document.querySelectorAll(".filter-cat-checkbox"),t=document.querySelectorAll(".filter-group-checkbox");window.att_selectedCategories.clear(),e.forEach(n=>{n.checked&&window.att_selectedCategories.add(n.value)}),window.att_selectedGroups.clear(),t.forEach(n=>{n.checked&&window.att_selectedGroups.add(n.value)}),jo(),Et(),wn(),ys()}function Qs(){window.att_selectedCategories.clear(),window.att_selectedGroups.clear(),jo(),Et(),wn(),ys()}function jo(){const e=window.att_selectedCategories.size+window.att_selectedGroups.size,t=document.getElementById("cal-filter-badge"),n=document.getElementById("btn-cal-filter-clear"),a=document.getElementById("btn-cal-filter"),s=document.getElementById("list-filter-badge"),r=document.getElementById("btn-list-filter-clear"),o=document.getElementById("btn-list-filter");e>0?(t&&(t.textContent=e,t.classList.remove("hidden")),n&&n.classList.remove("hidden"),a&&(a.classList.remove("bg-[#e6e5dd]","hover:bg-[#dcdad2]","text-slate-800"),a.classList.add("bg-green-100","hover:bg-green-200","text-green-800","border-green-300")),s&&(s.textContent=e,s.classList.remove("hidden")),r&&r.classList.remove("hidden"),o&&(o.classList.remove("bg-gray-100","hover:bg-gray-200","text-gray-800"),o.classList.add("bg-green-100","hover:bg-green-200","text-green-800","border-green-300"))):(t&&t.classList.add("hidden"),n&&n.classList.add("hidden"),a&&(a.classList.remove("bg-green-100","hover:bg-green-200","text-green-800","border-green-300"),a.classList.add("bg-[#e6e5dd]","hover:bg-[#dcdad2]","text-slate-800")),s&&s.classList.add("hidden"),r&&r.classList.add("hidden"),o&&(o.classList.remove("bg-green-100","hover:bg-green-200","text-green-800","border-green-300"),o.classList.add("bg-gray-100","hover:bg-gray-200","text-gray-800")))}function Uo(){return qt.filter(e=>{if(window.att_selectedCategories&&window.att_selectedCategories.size>0&&!window.att_selectedCategories.has(e.category))return!1;if(window.att_selectedGroups&&window.att_selectedGroups.size>0){const t=$a(e);if(t.ids.length===0){if(!window.att_selectedGroups.has("all"))return!1}else if(!t.ids.some(a=>window.att_selectedGroups.has(a)))return!1}return!0})}function Et(){const e=Fn.getFullYear(),t=Fn.getMonth();document.getElementById("cal-current-month").textContent=`${e}年${t+1}月`;const n=document.getElementById("calendar-grid");n&&n.classList.remove("gap-1","gap-px","gap-2","p-1","p-2","p-4"),Array.from(n.children).forEach((i,d)=>{d>=7&&n.removeChild(i)});const s=new Date(e,t,1).getDay(),r=new Date(e,t,1-s),o=new Date;for(let i=0;i<42;i++){const d=new Date(r);d.setDate(r.getDate()+i);const l=d.getFullYear(),u=d.getMonth(),c=d.getDate(),m=u===t,f=`${l}-${String(u+1).padStart(2,"0")}-${String(c).padStart(2,"0")}`,b=window.att_multiSelectMode&&window.att_selectedDates.has(f),h=d.getDay(),g=cd(d),p=l===o.getFullYear()&&u===o.getMonth()&&c===o.getDate(),y=document.createElement("div");let x="border-r border-b min-h-[100px] flex flex-col p-0 cursor-pointer";m?g||h===0?x+=" bg-sunday-hatch":h===6?x+=" bg-saturday-hatch":x+=" bg-white":x+=" bg-gray-50 opacity-60",b&&(x="border-2 border-blue-500 min-h-[100px] flex flex-col p-0 bg-blue-50/70 cursor-pointer z-10"),p&&!window.att_multiSelectMode&&(x+=" today-cell-border"),y.className=x,y.onclick=()=>{window.att_multiSelectMode?(window.att_selectedDates.has(f)?window.att_selectedDates.delete(f):window.att_selectedDates.add(f),Et(),window.att_updateMultiselectBar()):za(f)};const v=document.createElement("div");let L="text-gray-700";m&&(g||h===0?L="text-red-600 font-bold":h===6&&(L="text-blue-600 font-bold")),v.className=`text-right text-[11px] ${L} mb-0 pr-1 pt-1 leading-none`,v.textContent=c,y.appendChild(v);const w=document.createElement("div");w.className="flex-1 overflow-hidden flex flex-col gap-0";const I=Uo().filter($=>$.start_time&&$.start_time.startsWith(f)),E=I.slice(0,5),_=I.length>5;if(E.forEach($=>{const P=document.createElement("div"),C=Os.find(B=>B.event_id===$.id);let D="",N="text-gray-800";if($.requires_attendance){const B=C?C.status:"未入力";B==="出席"?(D='<span class="inline-block text-[9px] font-bold text-white bg-blue-600 rounded px-0.5 mr-0.5 leading-none shrink-0 align-middle">出</span>',N="text-blue-700 font-bold"):B==="欠席"?(D='<span class="inline-block text-[9px] font-bold text-white bg-gray-400 rounded px-0.5 mr-0.5 leading-none shrink-0 align-middle">欠</span>',N="text-gray-800 opacity-70"):B==="保留"||B==="未定"?(D='<span class="inline-block text-[9px] font-bold text-white bg-amber-500 rounded px-0.5 mr-0.5 leading-none shrink-0 align-middle">保</span>',N="text-gray-800"):(D='<span class="inline-block text-[9px] font-bold text-white bg-red-500 rounded px-0.5 mr-0.5 leading-none shrink-0 align-middle">未</span>',N="text-red-600 font-bold")}const O=ft.find(B=>B.name===$.category),A=(O==null?void 0:O.color)||"#bfdbfe",k=($.title||"").replace(/[\r\n]+/g," ");P.className=`text-[10px] rounded px-0.5 py-px truncate whitespace-nowrap overflow-hidden text-ellipsis w-full text-left cursor-pointer hover:opacity-80 leading-tight mb-0.5 ${N}`,P.style.backgroundColor=A,P.innerHTML=`${D}${k}`,P.title=$.title,P.onclick=B=>{B.stopPropagation(),window.att_openEventDetail($.id)},w.appendChild(P)}),_){const $=document.createElement("div");$.className="text-[10px] text-gray-500 text-center mt-[1px] cursor-pointer hover:underline",$.textContent=`他 ${I.length-5} 件`,$.onclick=P=>{P.stopPropagation(),alert(`${f} の予定が多すぎます。リストビューで確認してください。`)},w.appendChild($)}y.appendChild(w),n.appendChild(y)}}const Nr=["日","月","火","水","木","金","土"];function Yi(e){const t=new Date(e);if(isNaN(t.getTime()))return e;const n=t.getDate(),a=Nr[t.getDay()];return`${n}日(${a})`}function Ki(e,t,n){const a=new Date(e);if(isNaN(a.getTime()))return"日時未定";const s=a.getMonth()+1,r=a.getDate(),o=Nr[a.getDay()],i=`${s}/${r}(${o})`;if(n)return`${i} 終日`;const d=e.substring(11,16);let l="";if(t){const u=new Date(t);isNaN(u.getTime())||(l=` - ${t.substring(11,16)}`)}return`${i}${d}${l}`}function Qi(e){if(!e)return"";const t=new Date(e);if(isNaN(t.getTime()))return"";const n=t.getFullYear(),a=t.getMonth()+1,s=t.getDate(),r=String(t.getHours()).padStart(2,"0"),o=String(t.getMinutes()).padStart(2,"0");return`${n}/${a}/${s} ${r}:${o}`}function wn(){const e=Uo(),t=document.getElementById("event-list-content");if(e.length===0){t.innerHTML='<p class="text-gray-500 p-4">表示するイベントがありません。</p>';return}const n=[...e].sort((i,d)=>i.start_time?d.start_time?i.start_time.localeCompare(d.start_time):-1:1),a={};n.forEach(i=>{const d=i.start_time?i.start_time.split("T")[0]:"未定";a[d]||(a[d]=[]),a[d].push(i)});const s=new Date,r=`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`;let o="";Object.keys(a).forEach(i=>{const d=a[i];let l="日時未定",u="";i!=="未定"&&(l=Yi(i),i===r&&(u=`<span class="ml-2 bg-green-600 text-white text-xs px-2.5 py-0.5 rounded-full font-bold shadow-sm">${new Date(i).getDate()}日(今日)</span>`)),o+=`
        <div class="space-y-2 mb-4">
            <div class="flex items-center text-sm font-bold text-gray-700 border-b border-gray-200 pb-1 px-1">
                <span>${l}</span>
                ${u}
            </div>
        `,d.forEach(c=>{const m=$a(c);m.name,m.color;const f=ft.find(w=>w.name===c.category),b=(f==null?void 0:f.color)||"#bfdbfe",h=Os.find(w=>w.event_id===c.id);let g=h&&h.status?h.status:"未回答";g==="未定"&&(g="保留");const p=Ki(c.start_time,c.end_time,c.is_all_day);let y="不明";if(c.created_by){const w=Bn.find(S=>S.email===c.created_by);y=w&&w.name||c.created_by.split("@")[0]}const x=Qi(c.created_at),v=c.created_by?`
                <div class="flex items-center text-gray-400 text-[10px] mt-1 space-x-1">
                    <span class="w-4 h-4 rounded-full bg-green-50 flex items-center justify-center text-[10px] text-green-700 font-bold">👤</span>
                    <span>${y} ${x}</span>
                </div>
            `:"";let L="";if(c.requires_attendance){const w=c.attendance_deadline?new Date>new Date(c.attendance_deadline):!1;let S="bg-gray-100 text-gray-600",I="";if(w)I="回答期限切れ",S="bg-gray-200 text-gray-500";else if(c.attendance_deadline){const $=new Date(c.attendance_deadline),P=$.getMonth()+1,C=$.getDate(),D=String($.getHours()).padStart(2,"0"),N=String($.getMinutes()).padStart(2,"0");I=`回答期限: ${P}/${C} ${D}:${N}`}const E=I?`<span class="text-[10px] px-1.5 py-0.5 rounded ${S} font-semibold">${I}</span>`:"";let _="";g==="出席"?_='<div class="flex items-center justify-center w-5 h-5 bg-green-600 text-white rounded-full text-[10px] font-bold shadow-sm" title="出席">O</div>':g==="欠席"?_='<div class="flex items-center justify-center w-5 h-5 bg-black text-white rounded text-[10px] font-bold shadow-sm" title="欠席">X</div>':g==="保留"?_='<div class="flex items-center justify-center w-5 h-5 bg-yellow-600 text-white rounded-full text-[10px] font-bold shadow-sm" title="保留">-</div>':_='<div class="flex items-center justify-center w-5 h-5 bg-red-600 text-white rounded-full text-[10px] font-bold shadow-sm animate-pulse" title="未回答">?</div>',L=`
                    <div class="flex items-center space-x-2 shrink-0">
                        ${E}
                        ${_}
                    </div>
                `}o+=`
            <div class="p-2 px-3 border border-gray-200/60 rounded-lg hover:shadow-md transition bg-white flex flex-col justify-between cursor-pointer relative shadow-sm" onclick="window.att_openEventDetail('${c.id}')">
                
                <!-- カード上部（タイトルと右上バッジ） -->
                <div class="flex justify-between items-start mb-1 gap-2">
                    <h3 class="font-bold text-sm md:text-base text-gray-800 flex items-center pr-2">
                        <span class="mr-1 text-base">📅</span>
                        <span>${c.title}</span>
                    </h3>
                    ${L}
                </div>

                <!-- カード中部（カテゴリと詳細） -->
                <div class="flex flex-wrap items-center gap-2 text-[11px] md:text-xs text-gray-600">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold" style="background-color: ${b}; color: #1f2937">${c.category||"イベント"}</span>
                    ${qo(m)}
                    <span class="flex items-center space-x-1">
                        <span>🕒</span>
                        <span>${p}</span>
                    </span>
                    <span class="flex items-center space-x-0.5">
                        <span>📍</span>
                        <span>${Vo(c.location)}</span>
                    </span>
                </div>

                <!-- カード下部（登録者と詳細矢印） -->
                <div class="flex justify-between items-end mt-1">
                    ${v}
                    <!-- 詳細矢印 (緑の右向き) -->
                    <div class="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center hover:bg-green-100 transition absolute right-2 bottom-2">
                        <span class="text-green-700 text-[10px] font-bold leading-none">&#10095;</span>
                    </div>
                </div>

            </div>
            `}),o+="</div>"}),t.innerHTML=o}function za(e="",t=null,n=!1,a=null){let s="";t&&(s=t.title.replace(/"/g,"&quot;"),n||(s+=" (コピー)"));const r=!t&&!n;a&&a.length>0?Le=[...a]:t?Le=[t.start_time.split("T")[0]]:e?Le=[e]:Le=[new Date().toISOString().split("T")[0]],window.att_modalSelectedDates=Le,window.att_isEditingModal=n;const o=t&&t.start_time&&!t.is_all_day?t.start_time.split("T")[1].substring(0,5):r?"12:30":"",i=t&&t.end_time&&!t.is_all_day?t.end_time.split("T")[1].substring(0,5):r?"17:00":"",d=t?t.is_all_day:!1,l=t?t.category:"",u=t?(t.location||"").replace(/"/g,"&quot;"):"",c=t?(t.description||"").replace(/</g,"&lt;").replace(/>/g,"&gt;"):"",m=t?t.requires_attendance:!0,f=t?t.require_detailed_attendance:!1,b=o?o.split(":")[0]:"",h=o?o.split(":")[1]:"",g=i?i.split(":")[0]:"",p=i?i.split(":")[1]:"",y=!u||!An.some(M=>(M.url?`${M.name} ${M.url}`:M.name)===u);let x="",v="";if(u){const M=u.match(/(https?:\/\/[^\s\<\>\"]+)/);M?(v=M[0],x=u.replace(v,"").trim()):x=u}const L=!!(t&&t.attendance_deadline&&t.attendance_deadline!==gn(t.start_time.split("T")[0])),w=gn(Le[0])?gn(Le[0]).split("T")[0]:"",S=t&&t.attendance_deadline?t.attendance_deadline.split("T")[0]:w,I=t&&t.attendance_deadline?t.attendance_deadline.split("T")[1].substring(0,5):"12:00",E=I?I.split(":")[0]:"12",_=I?I.split(":")[1]:"00",$=M=>'<option value="">--</option>'+Array.from({length:24},(q,J)=>String(J).padStart(2,"0")).map(q=>`<option value="${q}" ${q===M?"selected":""}>${q}</option>`).join(""),P=M=>'<option value="">--</option>'+Array.from({length:60},(q,J)=>String(J).padStart(2,"0")).map(q=>`<option value="${q}" ${q===M?"selected":""}>${q}</option>`).join(""),C=t?t.target_group_ids&&t.target_group_ids.length>0?t.target_group_ids:t.target_group_id?[t.target_group_id]:[]:[],D=n?"イベントを編集":t?"イベントを複製":"新規イベント登録",N=`
        <div class="border p-2 rounded max-h-32 overflow-y-auto space-y-1 bg-white">
            <label class="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" id="ev-group-all" value="all" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500" ${C.length===0?"checked":""}>
                <span class="text-xs font-medium">全体</span>
            </label>
            ${wt.map(M=>`
                <label class="flex items-center space-x-2 cursor-pointer">
                    <input type="checkbox" name="ev-group-cb" value="${M.id}" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500" ${C.includes(M.id)?"checked":""}>
                    <span class="text-xs">${M.name}</span>
                </label>
            `).join("")}
        </div>
    `;let O="";n?O=`
            <div>
                <label class="text-xs font-bold text-gray-600">日付*</label>
                <div id="ev-dates-container" class="mt-1">
                    <input type="date" value="${Le[0]}" class="w-full border p-1.5 rounded text-xs px-1" onchange="window.att_onSingleDateChange(this.value)">
                </div>
            </div>
        `:O=`
            <div>
                <label class="text-xs font-bold text-gray-600">日付*</label>
                <div id="ev-dates-container" class="space-y-1.5 max-h-32 overflow-y-auto border p-2 rounded bg-gray-50 mt-1">
                    <!-- Rendered by renderDateRows() -->
                </div>
                <button type="button" onclick="window.att_addDateRow()" class="mt-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-2.5 py-1 rounded text-xs font-bold flex items-center space-x-1 transition shadow-sm border border-gray-200">
                    <span>＋ 日付を追加</span>
                </button>
            </div>
        `;const A=`
    <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100] p-4">
        <div class="bg-white p-6 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col text-sm text-gray-800">
            <h3 class="text-lg font-bold mb-3 shrink-0">${D}</h3>
            <div class="space-y-3 overflow-y-auto pr-1 flex-1">
                <div>
                    <label class="text-xs font-bold text-gray-600">イベント名*</label>
                    <input type="text" id="ev-title" value="${s}" placeholder="イベント名" class="w-full border p-1.5 rounded text-xs">
                </div>
                
                <!-- Date input block -->
                ${O}
                
                <!-- Time and AllDay Row -->
                <div class="flex space-x-4 items-end">
                    <div id="ev-time-container" class="flex-1 ${d?"opacity-50":""}">
                        <label class="text-xs font-bold text-gray-600">開始時間</label>
                        <div class="flex items-center space-x-1 mt-1">
                            <select id="ev-time-h" class="w-full border py-1.5 px-1.5 rounded text-xs bg-white" ${d?"disabled":""}>${$(b)}</select>
                            <span class="font-bold text-gray-500">:</span>
                            <select id="ev-time-m" class="w-full border py-1.5 px-1.5 rounded text-xs bg-white" ${d?"disabled":""}>${P(h)}</select>
                        </div>
                    </div>
                    <div id="ev-end-time-container" class="flex-1 ${d?"opacity-50":""}">
                        <label class="text-xs font-bold text-gray-600">終了時間</label>
                        <div class="flex items-center space-x-1 mt-1">
                            <select id="ev-end-time-h" class="w-full border py-1.5 px-1.5 rounded text-xs bg-white" ${d?"disabled":""}>${$(g)}</select>
                            <span class="font-bold text-gray-500">:</span>
                            <select id="ev-end-time-m" class="w-full border py-1.5 px-1.5 rounded text-xs bg-white" ${d?"disabled":""}>${P(p)}</select>
                        </div>
                    </div>
                    <div class="flex items-center space-x-2 pb-1.5">
                        <input type="checkbox" id="ev-all-day" class="w-4 h-4 text-blue-600 cursor-pointer rounded border-gray-300 focus:ring-blue-500" ${d?"checked":""} onchange="['ev-time-h','ev-time-m','ev-end-time-h','ev-end-time-m'].forEach(id=>{const el=document.getElementById(id); el.disabled=this.checked; if(this.checked)el.value='';}); document.getElementById('ev-time-container').classList.toggle('opacity-50', this.checked); document.getElementById('ev-end-time-container').classList.toggle('opacity-50', this.checked);">
                        <label for="ev-all-day" class="font-bold text-gray-700 text-xs cursor-pointer select-none">終日</label>
                    </div>
                </div>
                
                <div class="flex space-x-2 pb-2 mb-2 border-b">
                    <div class="w-1/2">
                        <label class="text-xs font-bold text-gray-600">出欠設定</label>
                        <select id="ev-attendance-type" class="w-full border p-1.5 rounded font-bold text-xs bg-white" onchange="document.getElementById('ev-deadline-container').style.display = this.value === 'none' ? 'none' : 'block';">
                            <option value="none" ${m?"":"selected"}>なし</option>
                            <option value="simple" ${m&&!f?"selected":""}>簡易</option>
                            <option value="detailed" ${m&&f?"selected":""}>詳細 (車・同伴者)</option>
                        </select>
                    </div>
                    
                    <div class="w-1/2" id="ev-deadline-container" style="display: ${m?"block":"none"}">
                        <div class="flex items-center justify-between mb-0.5">
                            <label class="text-xs font-bold text-gray-600">回答期限</label>
                            <div class="flex items-center space-x-1">
                                <input type="checkbox" id="ev-deadline-custom-cb" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5 cursor-pointer" ${L?"checked":""} onchange="window.att_toggleDeadlineCustom(this.checked)">
                                <label for="ev-deadline-custom-cb" class="text-[11px] font-bold text-gray-500 cursor-pointer select-none">個別指定</label>
                            </div>
                        </div>
                        
                        <!-- Custom Deadline Inputs -->
                        <div id="ev-deadline-custom-inputs" class="flex items-center space-x-0.5 ${L?"":"hidden"}">
                            <input type="date" id="ev-deadline-date" value="${S}" class="w-[50%] border p-1.5 rounded text-xs px-1" onchange="this.blur()">
                            <select id="ev-deadline-time-h" class="w-[25%] border py-1.5 px-1 rounded text-xs bg-white">${$(E)}</select>
                            <span class="font-bold text-gray-500">:</span>
                            <select id="ev-deadline-time-m" class="w-[25%] border py-1.5 px-1 rounded text-xs bg-white">${P(_)}</select>
                        </div>
                        
                        <!-- Default Deadline Auto Label -->
                        <div id="ev-deadline-auto-preview" class="text-[11px] text-gray-600 bg-gray-50 border border-dashed border-gray-200 rounded p-1.5 font-medium leading-normal ${L?"hidden":""}">
                        </div>
                    </div>
                </div>

                <div class="flex space-x-2">
                    <div class="w-1/2">
                        <label class="text-xs font-bold text-gray-600">カテゴリ</label>
                        <select id="ev-category" class="w-full border p-1.5 rounded text-xs bg-white">
                            ${ft.map(M=>`<option value="${M.name}" ${M.name===l?"selected":""}>${M.name}</option>`).join("")}
                        </select>
                    </div>
                    <div class="w-1/2 flex flex-col">
                        <label class="text-xs font-bold text-gray-600 mb-1">対象グループ</label>
                        ${N}
                    </div>
                </div>
                
                <!-- Place selection using Master Data -->
                <div class="flex flex-col space-y-1.5">
                    <label class="text-xs font-bold text-gray-600">場所</label>
                    <select id="ev-location-select" class="w-full border p-1.5 rounded text-xs font-medium bg-white" onchange="window.att_onLocationSelectChange(this.value)">
                        <option value="custom">-- 直接入力 / 新規マスタ追加 --</option>
                        ${An.map(M=>{const q=M.url?`${M.name} ${M.url}`:M.name;return`<option value="${q}" ${u===q?"selected":""}>${M.name}${M.url?" (URLあり)":""}</option>`}).join("")}
                    </select>
                    
                    <!-- Direct Input & Inline Master Register container -->
                    <div id="ev-location-custom-container" class="border p-2.5 rounded bg-gray-50 space-y-2 mt-1 ${y?"":"hidden"}">
                        <div class="flex space-x-2">
                            <div class="flex-1">
                                <label class="text-[10px] font-bold text-gray-500">場所名</label>
                                <input type="text" id="ev-location-custom-name" value="${x}" placeholder="例: 〇〇グラウンド" class="w-full border p-1 rounded text-xs bg-white">
                            </div>
                            <div class="flex-1">
                                <label class="text-[10px] font-bold text-gray-500">URL (Google Map 等、任意)</label>
                                <input type="text" id="ev-location-custom-url" value="${v}" placeholder="https://..." class="w-full border p-1 rounded text-xs bg-white">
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
                    <textarea id="ev-description" placeholder="説明" class="w-full border p-1.5 rounded text-xs" rows="3">${c}</textarea>
                </div>
            </div>
            <div class="flex justify-end space-x-3 mt-4 pt-4 border-t shrink-0">
                <button onclick="window.att_closeModal()" class="bg-gray-300 hover:bg-gray-400 px-4 py-1.5 rounded font-bold text-xs">キャンセル</button>
                <button onclick="window.att_saveEvent(${n?`'${t.id}'`:"null"})" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded font-bold text-xs shadow">${n?"更新":"保存"}</button>
            </div>
        </div>
    </div>`;document.getElementById("attendance-modals").innerHTML=A,Tn(),n||Ja();const k=document.getElementById("ev-group-all"),B=document.querySelectorAll('input[name="ev-group-cb"]');k.addEventListener("change",function(){this.checked&&B.forEach(M=>M.checked=!1)}),B.forEach(M=>{M.addEventListener("change",function(){this.checked&&(k.checked=!1)})})}async function Xi(e=null){var P,C,D,N,O,A;const t=document.getElementById("ev-title").value.trim(),n=document.querySelectorAll('#ev-dates-container input[type="date"]'),a=Array.from(n).map(k=>k.value).filter(Boolean);if(!t)return alert("イベント名は必須です");if(a.length===0)return alert("日付を1つ以上指定してください");const s=document.getElementById("ev-time-h").value,r=document.getElementById("ev-time-m").value;let o="";(s||r)&&(o=`${s||"00"}:${r||"00"}`);const i=document.getElementById("ev-end-time-h").value,d=document.getElementById("ev-end-time-m").value;let l="";(i||d)&&(l=`${i||"00"}:${d||"00"}`);const u=document.getElementById("ev-all-day").checked,c=document.getElementById("ev-category").value,m=document.getElementById("ev-description").value,f=document.getElementById("ev-location-select");let b="";if(f)if(f.value==="custom"){const k=((P=document.getElementById("ev-location-custom-name"))==null?void 0:P.value.trim())||"",B=((C=document.getElementById("ev-location-custom-url"))==null?void 0:C.value.trim())||"";b=B?`${k} ${B}`:k}else b=f.value;const h=document.getElementById("ev-attendance-type").value,g=h!=="none",p=h==="detailed",y=((D=document.getElementById("ev-deadline-custom-cb"))==null?void 0:D.checked)||!1,x=(N=document.getElementById("ev-deadline-date"))==null?void 0:N.value,v=(O=document.getElementById("ev-deadline-time-h"))==null?void 0:O.value,L=(A=document.getElementById("ev-deadline-time-m"))==null?void 0:A.value,w=document.getElementById("ev-group-all").checked;let S=[];w||document.querySelectorAll('input[name="ev-group-cb"]:checked').forEach(k=>S.push(k.value));const I=S.length>0?S[0]:null,E=k=>new Promise(B=>setTimeout(B,k)),_=3;let $=0;for(;$<_;){$++,$>1?(z(`通信リトライ中 (${$-1}/${_-1}回目)...`),await E(1500)):z("イベント保存中...");try{if(e){const k=a[0],B=`${k}T${o||"00:00"}:00`;let M=null;l&&(M=`${k}T${l}:00`);let q=null;g&&(y?x&&v&&L&&(q=`${x}T${v}:${L}:00`):q=gn(k));const J={title:t,category:c,description:m,location:b,start_time:B,end_time:M,is_all_day:u,requires_attendance:g,require_detailed_attendance:p,attendance_deadline:q,target_group_id:I,target_group_ids:S.length>0?S:null},{error:U}=await T.from("events").update(J).eq("id",e);if(U)throw U;await ue("UPDATE_EVENT",`イベント「${t}」を更新しました`)}else{const k=a.map(M=>{const q=`${M}T${o||"00:00"}:00`;let J=null;l&&(J=`${M}T${l}:00`);let U=null;return g&&(y?x&&v&&L&&(U=`${x}T${v}:${L}:00`):U=gn(M)),{title:t,category:c,description:m,location:b,start_time:q,end_time:J,is_all_day:u,requires_attendance:g,require_detailed_attendance:p,attendance_deadline:U,target_group_id:I,target_group_ids:S.length>0?S:null,created_by:Q==null?void 0:Q.email}}),{error:B}=await T.from("events").insert(k);if(B)throw B;await ue("CREATE_EVENT",`イベント「${t}」を${k.length}件作成しました`)}await Zn(),Et(),document.getElementById("list-container").classList.contains("hidden")||wn(),!e&&typeof window.att_clearDateSelection=="function"&&window.att_clearDateSelection(),window.att_closeModal();break}catch(k){console.error(`Save Event Attempt ${$} Error:`,k);const B=k.message==="Load failed"||k.message==="Failed to fetch"||!k.code;if($<_&&B)continue;{let M=k.message||String(k);k.details&&(M+=`
Details: `+k.details),k.hint&&(M+=`
Hint: `+k.hint),k.code&&(M+=`
Code: `+k.code),alert("保存エラー: "+M+`
（ネットワーク接続をご確認のうえ、再度お試しください）`);break}}}W()}async function Zi(e){if(confirm("このイベントを削除しますか？")){z("イベント削除中...");try{await T.from("events").delete().eq("id",e),await ue("DELETE_EVENT",`イベント(ID:${e})を削除しました`),await Zn(),Et(),wn(),window.att_closeModal()}catch(t){console.error(t)}finally{W()}}}function Go(e,t,n=!1){const a=t.ids.length===0||Cr.some(l=>t.ids.includes(l.group_id)),s=Bn.find(l=>l.email===Q.email),r=s?s.can_use_attendance!==!1:!0,o=[];r&&o.push({email:Q.email,name:"自分 ( "+((Q==null?void 0:Q.name)||Q.email.split("@")[0])+" )",canAttend:a}),lr.forEach(l=>{const u=Bn.find(c=>c.email===l);if(u&&u.can_use_attendance!==!1){const c=t.ids.length===0||Qt.some(m=>t.ids.includes(m.group_id)&&m.user_email===l);o.push({email:l,name:u.name||l.split("@")[0],canAttend:c})}});let i=!1;return{formsHtml:o.map((l,u)=>{if(!l.canAttend)return`<div class="p-3 bg-gray-50 border rounded mb-2">
                <h4 class="font-bold text-gray-700 mb-1">${l.name}</h4>
                <p class="text-xs text-red-500">※対象グループに所属していないため入力できません</p>
            </div>`;i=!0;const c=Ye.find(h=>h.event_id===e.id&&h.user_email===l.email)||{};let m=c.status||"未回答";m==="未定"&&(m="保留");let f="否",b=c.comment||"";return b.startsWith("[荷物車:可]")?(f="可",b=b.substring(8)):b.startsWith("[荷物車:否]")&&(f="否",b=b.substring(8)),`
        <div class="p-3 bg-blue-50 border border-blue-100 rounded mb-3" data-target-email="${l.email}">
            <h4 class="font-bold text-blue-800 mb-2 border-b border-blue-200 pb-1">${l.name}</h4>
            <div>
                <label class="block text-xs font-bold text-gray-700 mb-1">ステータス*</label>
                <select id="att-status-${u}" class="w-full border p-1.5 rounded text-sm font-bold" ${n?"disabled":""}>
                    <option value="未回答" ${m==="未回答"?"selected":""}>未回答</option>
                    <option value="出席" ${m==="出席"?"selected":""}>出席</option>
                    <option value="欠席" ${m==="欠席"?"selected":""}>欠席</option>
                    <option value="保留" ${m==="保留"?"selected":""}>保留</option>
                </select>
            </div>
            ${e.require_detailed_attendance?`
                <div class="flex items-center space-x-2 mt-2">
                    <div class="w-1/3">
                        <label class="block text-xs font-bold text-gray-700 mb-1">車出し可否</label>
                        <select id="att-car-flag-${u}" class="w-full border p-1.5 rounded text-sm font-bold" onchange="const isCar = this.value === '可'; document.getElementById('att-car-cap-${u}').disabled = !isCar; document.getElementById('att-luggage-flag-${u}').disabled = !isCar; if(isCar && document.getElementById('att-car-cap-${u}').value == 0) document.getElementById('att-car-cap-${u}').value = 1;" ${n?"disabled":""}>
                            <option value="否" ${!c.car_capacity||c.car_capacity===0?"selected":""}>否</option>
                            <option value="可" ${c.car_capacity>0?"selected":""}>可</option>
                        </select>
                    </div>
                    <div class="w-1/3">
                        <label class="block text-xs font-bold text-gray-700 mb-1">乗車可能人数</label>
                        <input type="number" id="att-car-cap-${u}" value="${c.car_capacity||0}" min="0" class="w-full border p-1.5 rounded text-sm" ${n||!c.car_capacity||c.car_capacity===0?"disabled":""}>
                    </div>
                    <div class="w-1/3">
                        <label class="block text-xs font-bold text-gray-700 mb-1">荷物車対応</label>
                        <select id="att-luggage-flag-${u}" class="w-full border p-1.5 rounded text-sm font-bold" ${n||!c.car_capacity||c.car_capacity===0?"disabled":""}>
                            <option value="否" ${f==="否"?"selected":""}>否</option>
                            <option value="可" ${f==="可"?"selected":""}>可</option>
                        </select>
                    </div>
                </div>
                <div class="mt-2">
                    <label class="block text-xs font-bold text-gray-700 mb-1">同伴者 (例: 父、母、弟)</label>
                    <input type="text" id="att-acc-${u}" value="${c.accompanying_persons||""}" class="w-full border p-1.5 rounded text-sm" ${n?"disabled":""}>
                </div>
            `:""}
            <div class="mt-2">
                <label class="block text-xs font-bold text-gray-700 mb-1">コメント ${n?'<span class="text-red-500 font-normal">(期限後も修正可)</span>':""}</label>
                <textarea id="att-comment-${u}" class="w-full border p-1.5 rounded text-sm" rows="1">${b}</textarea>
            </div>
        </div>`}).join(""),hasAnyForm:i}}window.att_openEventDetail=window.openEventDetailModal=function(e,t="basic"){const n=qt.find(A=>A.id===e);if(!n)return;const a=$a(n);a.name,a.color;const s=ft.find(A=>A.name===n.category),r=(s==null?void 0:s.color)||"#bfdbfe";let o="日時未定";n.is_all_day&&n.start_time?o=n.start_time.substring(0,10)+" (終日)":n.start_time&&(o=n.start_time.substring(0,16).replace("T"," "),n.end_time&&(o+=" 〜 "+n.end_time.substring(11,16)));const i=Os.find(A=>A.event_id===n.id)||{};let d=i&&i.status?i.status:"未回答";d==="未定"&&(d="保留");const l=n.attendance_deadline?new Date>new Date(n.attendance_deadline):!1;let u=n.attendance_deadline?n.attendance_deadline.replace("T"," ").substring(0,16):"設定なし";a.ids.length===0||Cr.some(A=>a.ids.includes(A.group_id));let c=[];if(a.ids.length===0)c=Bn.filter(A=>A.can_use_attendance!==!1);else{const A=Qt.filter(M=>a.ids.includes(M.group_id)).map(M=>M.user_email),B=Ye.filter(M=>M.event_id===n.id).map(M=>M.user_email);c=Bn.filter(M=>M.can_use_attendance!==!1&&(A.includes(M.email)||B.includes(M.email)))}window.att_statusViewType||(window.att_statusViewType="group"),window.att_statusFilter||(window.att_statusFilter="all");const m=window.att_statusViewType==="group";let f=0,b=0,h=0;c.forEach(A=>{const k=Ye.find(B=>B.event_id===n.id&&B.user_email===A.email);k&&k.status==="出席"?f++:k&&k.status==="欠席"?b++:h++});const g=[];m?wt.forEach(A=>{const k=Qt.filter(Y=>Y.group_id===A.id).map(Y=>Y.user_email),B=c.filter(Y=>k.includes(Y.email));let M=0,q=0,J=0,U=!1;B.forEach(Y=>{const H=Ye.find(K=>K.event_id===n.id&&K.user_email===Y.email);H&&H.status&&H.status!=="未回答"?(U=!0,H.status==="出席"?M++:H.status==="欠席"?q++:J++):J++}),U&&g.push({name:A.name,attending:M,absent:q,pending:J})}):_n.forEach(A=>{const k=c.filter(U=>U.attribute_id===A.id);let B=0,M=0,q=0,J=!1;k.forEach(U=>{const Y=Ye.find(H=>H.event_id===n.id&&H.user_email===U.email);Y&&Y.status&&Y.status!=="未回答"?(J=!0,Y.status==="出席"?B++:Y.status==="欠席"?M++:q++):q++}),J&&g.push({name:A.name,attending:B,absent:M,pending:q})});const p=`
        <div class="flex items-center space-x-1 mb-4 p-1 bg-gray-100/80 rounded-lg w-fit shrink-0">
            <button onclick="window.att_setStatusViewType('${n.id}', 'group')" class="px-4 py-1.5 rounded-md text-xs font-bold transition shadow-sm ${m?"bg-green-600 text-white":"text-gray-600 hover:text-gray-900"}">📂 グループ別</button>
            <button onclick="window.att_setStatusViewType('${n.id}', 'attribute')" class="px-4 py-1.5 rounded-md text-xs font-bold transition shadow-sm ${m?"text-gray-600 hover:text-gray-900":"bg-green-600 text-white"}">👥 属性別</button>
        </div>
    `,y=m?"※出欠の入力があるグループのみ表示しています。":"※出欠の入力がある属性のみ表示しています。";let x=`
        <tr class="bg-gray-50/50 font-bold border-b border-gray-200">
            <td class="px-4 py-2.5 text-gray-800">全体</td>
            <td class="px-4 py-2.5 text-center text-green-600 font-extrabold">${f}</td>
            <td class="px-4 py-2.5 text-center text-red-500 font-extrabold">${b}</td>
            <td class="px-4 py-2.5 text-center text-gray-600">${h}</td>
        </tr>
    `;g.length===0?x+=`
            <tr>
                <td colspan="4" class="px-4 py-6 text-center text-gray-400 text-xs">出欠の入力がある${m?"グループ":"属性"}はありません。</td>
            </tr>
        `:x+=g.map(A=>`
            <tr class="border-b border-gray-100 hover:bg-gray-50/30 transition">
                <td class="px-4 py-2.5 text-gray-700 font-semibold text-xs">${A.name}</td>
                <td class="px-4 py-2.5 text-center text-green-600 font-bold text-xs">${A.attending}</td>
                <td class="px-4 py-2.5 text-center text-red-500 font-bold text-xs">${A.absent}</td>
                <td class="px-4 py-2.5 text-center text-gray-500 text-xs">${A.pending}</td>
            </tr>
        `).join("");const v=`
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
                    ${x}
                </tbody>
            </table>
        </div>
        <p class="text-[10px] text-gray-400 font-semibold mb-4">${y}</p>
    `,L=c.filter(A=>{const k=Ye.find(M=>M.event_id===n.id&&M.user_email===A.email),B=(k==null?void 0:k.status)||"未回答";return window.att_statusFilter==="all"?!0:window.att_statusFilter==="answered"?B==="出席"||B==="欠席"||B==="保留"||B==="未定":window.att_statusFilter==="attending"?B==="出席":window.att_statusFilter==="absent"?B==="欠席":window.att_statusFilter==="pending"?B==="保留"||B==="未定":window.att_statusFilter==="unanswered"?B==="未回答"||!B:!0});window.att_statusSortKey||(window.att_statusSortKey="default"),window.att_statusSortOrder||(window.att_statusSortOrder="asc");const w=window.att_statusSortKey,S=window.att_statusSortOrder;w!=="default"&&L.sort((A,k)=>{var q,J;let B,M;if(w==="name")B=A.name||A.email.split("@")[0],M=k.name||k.email.split("@")[0];else if(w==="group")if(m){const U=Qt.filter(H=>H.user_email===A.email).map(H=>H.group_id);B=wt.filter(H=>U.includes(H.id)).map(H=>H.name).join(", ")||"-";const Y=Qt.filter(H=>H.user_email===k.email).map(H=>H.group_id);M=wt.filter(H=>Y.includes(H.id)).map(H=>H.name).join(", ")||"-"}else B=((q=_n.find(U=>U.id===A.attribute_id))==null?void 0:q.name)||"-",M=((J=_n.find(U=>U.id===k.attribute_id))==null?void 0:J.name)||"-";else if(w==="status"){const U=Y=>{const H=Ye.find(j=>j.event_id===n.id&&j.user_email===Y.email),K=(H==null?void 0:H.status)||"未回答";return K==="出席"?1:K==="保留"||K==="未定"?2:K==="未回答"?3:K==="欠席"?4:5};B=U(A),M=U(k)}else if(w==="comment"){const U=Y=>{const H=Ye.find(oe=>oe.event_id===n.id&&oe.user_email===Y.email);if(!H||!H.status||H.status==="未回答")return"";let K=H.comment||"",j="否";K.startsWith("[荷物車:可]")?(j="可",K=K.substring(8)):K.startsWith("[荷物車:否]")&&(j="否",K=K.substring(8));let re=[];return n.require_detailed_attendance&&(H.accompanying_persons&&re.push(`同伴: ${H.accompanying_persons}`),H.car_capacity&&H.car_capacity>0&&(re.push(`車出: 可[${H.car_capacity}人]`),re.push(`荷物車: ${j}`))),K.trim()&&re.push(`メモ: ${K.trim()}`),re.join(", ")};B=U(A),M=U(k)}else if(w==="updated_at"){const U=Ye.find(H=>H.event_id===n.id&&H.user_email===A.email),Y=Ye.find(H=>H.event_id===n.id&&H.user_email===k.email);B=U?new Date(U.updated_at).getTime():0,M=Y?new Date(Y.updated_at).getTime():0}return B<M?S==="asc"?-1:1:B>M?S==="asc"?1:-1:0});const E=[{type:"all",label:"すべて"},{type:"answered",label:"回答済"},{type:"attending",label:"出席"},{type:"absent",label:"欠席"},{type:"pending",label:"保留"},{type:"unanswered",label:"未回答"}].map(A=>{const k=window.att_statusFilter===A.type;return`<button onclick="window.att_setStatusFilter('${n.id}', '${A.type}')" class="px-2.5 py-1 rounded-full text-xs font-bold transition ${k?"bg-blue-600 text-white shadow-sm":"bg-gray-100 text-gray-600 hover:bg-gray-200"}">${A.label}</button>`}).join(" ");let _="";L.length===0?_=`
            <tr>
                <td colspan="5" class="px-4 py-6 text-center text-gray-400 text-xs">該当するメンバーはいません。</td>
            </tr>
        `:_=L.map(A=>{var re;const k=A.name||A.email.split("@")[0];let B="-";if(m){const oe=Qt.filter(ge=>ge.user_email===A.email).map(ge=>ge.group_id);B=wt.filter(ge=>oe.includes(ge.id)).map(ge=>ge.name).join(", ")||"-"}else B=((re=_n.find(oe=>oe.id===A.attribute_id))==null?void 0:re.name)||"-";const M=Ye.find(oe=>oe.event_id===n.id&&oe.user_email===A.email);let q=(M==null?void 0:M.status)||"未回答";q==="未定"&&(q="保留");let J="";q==="出席"?J='<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-green-100 text-green-800 border border-green-200">🟢 参加</span>':q==="欠席"?J='<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-red-100 text-red-800 border border-red-200">❌ 不参加</span>':q==="保留"?J='<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-yellow-100 text-yellow-800 border border-yellow-200">❓ 未定/その他</span>':J='<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-gray-100 text-gray-500 border border-gray-200">❓ 未定/その他</span>';let U=(M==null?void 0:M.comment)||"",Y="否";U.startsWith("[荷物車:可]")?(Y="可",U=U.substring(8)):U.startsWith("[荷物車:否]")&&(Y="否",U=U.substring(8));let H=[];M&&M.status&&M.status!=="未回答"&&(n.require_detailed_attendance&&(M.accompanying_persons&&H.push(`同伴: ${M.accompanying_persons}`),M.car_capacity&&M.car_capacity>0&&(H.push(`車出: 可[${M.car_capacity}人]`),H.push(`荷物車: ${Y}`))),U.trim()&&H.push(`メモ: ${U.trim()}`));const K=H.length>0?H.join(", "):"-",j=M?Ho(M.updated_at):"-";return`
                <tr class="hover:bg-gray-50/50 border-b border-gray-100 transition">
                    <td class="px-4 py-2 font-bold text-gray-800 text-[11px]">${k}</td>
                    <td class="px-4 py-2 text-gray-500 text-[11px] font-semibold">${B}</td>
                    <td class="px-4 py-2">${J}</td>
                    <td class="px-4 py-2 text-gray-600 text-[11px] max-w-[180px] truncate" title="${K}">${K}</td>
                    <td class="px-4 py-2 text-gray-400 text-[11px] font-semibold">${j}</td>
                </tr>
            `}).join("");const $=A=>w!==A?'<span class="text-gray-300 ml-1">⇅</span>':S==="asc"?'<span class="text-blue-600 ml-1">▲</span>':'<span class="text-blue-600 ml-1">▼</span>',P=`
        <div class="mt-4 border-t pt-4">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                <h4 class="font-bold text-gray-700 text-xs shrink-0">参加者リスト</h4>
                <div class="flex flex-wrap items-center gap-2">
                    <div class="flex items-center space-x-1">
                        ${E}
                    </div>
                    <button onclick="window.att_exportParticipantList('${n.id}')" class="px-3 py-1.5 rounded bg-green-600 hover:bg-green-700 text-white font-bold text-xs shadow transition flex items-center gap-1 shrink-0">
                        📥 CSVエクスポート
                    </button>
                </div>
            </div>
            <div class="overflow-x-auto border border-gray-200 rounded-lg shadow-sm bg-white">
                <table class="min-w-full text-xs">
                    <thead>
                        <tr class="bg-gray-50 border-b border-gray-200 select-none">
                            <th onclick="window.att_toggleSort('${n.id}', 'name')" class="px-4 py-2 font-bold text-gray-600 text-left text-xs cursor-pointer hover:bg-gray-100 transition">名前 ${$("name")}</th>
                            <th onclick="window.att_toggleSort('${n.id}', 'group')" class="px-4 py-2 font-bold text-gray-600 text-left text-xs cursor-pointer hover:bg-gray-100 transition">${m?"グループ":"属性"} ${$("group")}</th>
                            <th onclick="window.att_toggleSort('${n.id}', 'status')" class="px-4 py-2 font-bold text-gray-600 text-left text-xs cursor-pointer hover:bg-gray-100 transition">出欠 ${$("status")}</th>
                            <th onclick="window.att_toggleSort('${n.id}', 'comment')" class="px-4 py-2 font-bold text-gray-600 text-left text-xs cursor-pointer hover:bg-gray-100 transition">出欠メモ ${$("comment")}</th>
                            <th onclick="window.att_toggleSort('${n.id}', 'updated_at')" class="px-4 py-2 font-bold text-gray-600 text-left text-xs cursor-pointer hover:bg-gray-100 transition">更新日時 ${$("updated_at")}</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${_}
                    </tbody>
                </table>
            </div>
        </div>
    `,C=t==="basic"?"border-b-2 border-blue-500 text-blue-600 font-bold":"text-gray-500 hover:text-gray-700",D=t==="attendance"?"border-b-2 border-blue-500 text-blue-600 font-bold":"text-gray-500 hover:text-gray-700",N=t==="status"?"border-b-2 border-blue-500 text-blue-600 font-bold":"text-gray-500 hover:text-gray-700",O=`
    <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100]">
        <div class="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col">
            <div class="flex justify-between items-center p-4 border-b shrink-0">
                <h3 class="text-lg font-bold text-gray-800 truncate pr-2">${n.title}</h3>
                <div class="flex items-center shrink-0">
                    <button onclick="window.att_editEvent('${n.id}')" class="text-green-600 text-xs border border-green-600 px-2 py-1 rounded hover:bg-green-50 mr-2">編集</button>
                    <button onclick="window.att_copyEvent('${n.id}')" class="text-blue-500 text-xs border border-blue-500 px-2 py-1 rounded hover:bg-blue-50 mr-2">複製</button>
                    <button onclick="window.att_deleteEvent('${n.id}')" class="text-red-500 text-xs border border-red-500 px-2 py-1 rounded hover:bg-red-50 mr-2">削除</button>
                    <button onclick="window.att_closeModal()" class="text-gray-400 hover:text-gray-600 text-2xl leading-none">&times;</button>
                </div>
            </div>

            <div class="flex border-b shrink-0">
                <button onclick="window.att_openEventDetail('${n.id}', 'basic')" class="flex-1 py-2 text-sm font-medium ${C}">基本情報</button>
                ${n.requires_attendance?`
                    <button onclick="window.att_openEventDetail('${n.id}', 'attendance')" class="flex-1 py-2 text-sm font-medium ${D}">出欠登録</button>
                    <button onclick="window.att_openEventDetail('${n.id}', 'status')" class="flex-1 py-2 text-sm font-medium ${N}">出欠状況</button>
                `:""}
            </div>

            <div class="p-4 overflow-y-auto">
                ${t==="basic"?`
                    <div class="text-sm text-gray-600 mb-4 space-y-1">
                        <p><strong>日時:</strong> ${o}</p>
                        <p><strong>場所:</strong> ${Vo(n.location)}</p>
                        <p class="flex items-center gap-1 mt-1"><strong>カテゴリ:</strong> <span class="px-2 py-0.5 rounded text-xs text-gray-800 shadow-sm" style="background-color: ${r}">${n.category||"未設定"}</span></p>
                        <p class="flex items-center gap-1 mt-1"><strong>対象:</strong> ${qo(a)}</p>
                        <p class="mt-2 whitespace-pre-wrap border p-2 bg-gray-50 rounded min-h-[60px] text-gray-800">${n.description||"説明なし"}</p>
                    </div>
                `:t==="attendance"?`
                    <div class="space-y-4">
                        <div class="text-sm border-b pb-2 mb-2">
                            現在のステータス: <span class="font-bold ${d==="出席"?"text-green-600":d==="欠席"?"text-red-500":"text-gray-800"}">${d}</span>
                            <br><span class="text-xs text-gray-500">回答期限: ${u}</span>
                            ${l?'<span class="ml-2 text-red-500 font-bold text-xs bg-red-100 px-2 py-0.5 rounded shadow-sm">期限切れ</span>':""}
                        </div>
                        ${(()=>{const{formsHtml:A,hasAnyForm:k}=Go(n,a,l);return A+(k?`
                                <div class="mt-4 text-right">
                                    <button onclick="window.att_saveAttendance('${n.id}')" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-bold shadow">出欠を一括保存</button>
                                </div>
                            `:"")})()}
                    </div>
                `:`
                    <div class="space-y-4">
                        ${p}
                        ${v}
                        ${P}
                    </div>
                `}
            </div>
        </div>
    </div>`;document.getElementById("attendance-modals").innerHTML=O};function ed(e){const t=qt.find(i=>i.id===e);if(!t)return;const n=$a(t),a=t.attendance_deadline?new Date>new Date(t.attendance_deadline):!1,{formsHtml:s,hasAnyForm:r}=Go(t,n,a),o=`
    <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[110]">
        <div class="bg-white p-6 rounded-lg shadow-xl w-full max-w-sm max-h-[90vh] overflow-y-auto">
            <h3 class="text-lg font-bold mb-4">出欠入力</h3>
            <div class="space-y-4">
                ${s}
            </div>
            <div class="flex justify-end space-x-3 mt-6">
                <button onclick="window.att_openEventDetail('${e}')" class="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded font-bold">戻る</button>
                ${r?`<button onclick="window.att_saveAttendance('${e}')" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-bold shadow">一括保存</button>`:""}
            </div>
        </div>
    </div>`;document.getElementById("attendance-modals").innerHTML=o}async function td(e){const t=document.querySelectorAll("[data-target-email]");if(t.length===0)return window.att_closeModal();const n=qt.find(s=>s.id===e);if(!n)return;const a=[];t.forEach(s=>{const r=s.getAttribute("data-target-email"),o=s.querySelector('select[id^="att-status-"]');if(o){const i=s.querySelector('input[id^="att-acc-"]'),d=s.querySelector('select[id^="att-car-flag-"]'),l=s.querySelector('input[id^="att-car-cap-"]'),u=s.querySelector('select[id^="att-luggage-flag-"]'),c=s.querySelector('textarea[id^="att-comment-"]'),m=d?d.value:"否",f=m==="可"&&l&&parseInt(l.value)||0;let b=c?c.value.trim():"";n.require_detailed_attendance&&m==="可"&&(b=`[荷物車:${u?u.value:"否"}]`+b),a.push({event_id:e,user_email:r,status:o.value,accompanying_persons:i?i.value:"",car_capacity:f,separate_action:null,comment:b,updated_at:new Date().toISOString()})}}),z("出欠保存中...");try{const{error:s}=await T.from("attendances").upsert(a,{onConflict:"event_id, user_email"});if(s)throw s;await ue("UPDATE_ATTENDANCE",`イベント(ID:${e})の出欠を ${a.length}件更新しました`),await Zn(),Et(),wn(),window.att_openEventDetail(e,"status")}catch(s){console.error("Save Attendance Error:",s),s.message==="Load failed"||s.message==="Failed to fetch"?alert("出欠登録エラー: 通信に失敗しました。ネットワーク接続やデータベースの状態を確認してください。"):alert("出欠登録エラー: "+s.message)}finally{W()}}function nd(){const t=[["タイトル","日付","開始時刻","終了時刻","終日","カテゴリ","対象グループ","場所","出欠管理","詳細出欠","説明","回答期限"].join(",")];qt.forEach(o=>{const i=o.start_time?o.start_time.split("T")[0]:"",d=o.start_time&&!o.is_all_day?o.start_time.split("T")[1].substring(0,5):"",l=o.end_time&&!o.is_all_day?o.end_time.split("T")[1].substring(0,5):"",c=$a(o).name,m=f=>f==null?'""':`"${String(f).replace(/"/g,'""')}"`;t.push([m(o.title),m(i),m(d),m(l),o.is_all_day?"TRUE":"FALSE",m(o.category),m(c),m(o.location),o.requires_attendance?"TRUE":"FALSE",o.require_detailed_attendance?"TRUE":"FALSE",m(o.description),m(o.attendance_deadline)].join(","))});const n=new Uint8Array([239,187,191]),a=new Blob([n,t.join(`
`)],{type:"text/csv;charset=utf-8;"}),s=URL.createObjectURL(a),r=document.createElement("a");r.href=s,r.download=`events_${new Date().toISOString().split("T")[0]}.csv`,r.click(),URL.revokeObjectURL(s)}function ad(e){const t=[];let n=[],a="",s=!1;for(let r=0;r<e.length;r++){const o=e[r];s?o==='"'?r+1<e.length&&e[r+1]==='"'?(a+='"',r++):s=!1:a+=o:o==='"'?s=!0:o===","?(n.push(a),a=""):o===`
`||o==="\r"?(n.push(a),t.push(n),n=[],a="",o==="\r"&&r+1<e.length&&e[r+1]===`
`&&r++):a+=o}return(a||n.length>0)&&(n.push(a),t.push(n)),t}window.att_importCsv=async function(e){const t=e.target.files[0];if(!t)return;const n=new FileReader;n.onload=async a=>{const s=a.target.result,r=ad(s);if(r.length<2)return alert("インポートするデータがありません。");const o=[];for(let u=1;u<r.length;u++){const c=r[u];if(c.length<2||!c[0]||!c[1])continue;const m=c[0],f=c[1],b=c[2],h=c[3],g=(c[4]||"").toUpperCase()==="TRUE",p=c[5],y=c[6]||"",x=c[7],v=(c[8]||"").toUpperCase()==="TRUE"||(c[8]||"").trim()==="",L=(c[9]||"").toUpperCase()==="TRUE",w=c[10],S=c[11]||null,I=`${f}T${b||"00:00"}:00`;let E=null;h&&(E=`${f}T${h}:00`);const _=y.split(",").map(D=>D.trim()),$=wt.filter(D=>_.includes(D.name)),P=$.length>0?$.map(D=>D.id):null,C=P?P[0]:null;o.push({title:m,category:p||null,description:w||null,location:x||null,start_time:I,end_time:E,is_all_day:g,requires_attendance:v,require_detailed_attendance:L,attendance_deadline:S,target_group_id:C,target_group_ids:P,created_by:Q==null?void 0:Q.email})}if(o.length===0)return alert(`インポート可能なイベントがありませんでした。
タイトルと日付は必須です。`);const i=o.map(u=>{const c=u.is_all_day?u.start_time.split("T")[0]+" (終日)":u.start_time.replace("T"," ").substring(0,16);return`<div class="text-sm border-b py-2 border-gray-200">
                <div class="font-bold text-gray-800">${u.title}</div>
                <div class="text-gray-600 text-xs">${c}</div>
            </div>`}).join(""),d=`
        <div id="csv-import-confirm-modal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[120]">
            <div class="bg-white p-6 rounded-lg shadow-xl w-full max-w-md max-h-[90vh] flex flex-col">
                <h3 class="text-lg font-bold mb-4">インポート確認 (${o.length}件)</h3>
                <div class="overflow-y-auto flex-1 mb-4 border rounded p-2 bg-gray-50 min-h-[150px]">
                    ${i}
                </div>
                <div class="flex justify-end space-x-3 mt-2">
                    <button id="btn-cancel-import" class="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded font-bold">キャンセル</button>
                    <button id="btn-exec-import" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-bold shadow">インポート実行</button>
                </div>
            </div>
        </div>`,l=document.createElement("div");l.innerHTML=d,document.body.appendChild(l.firstElementChild),document.getElementById("btn-cancel-import").onclick=()=>{document.getElementById("csv-import-confirm-modal").remove(),document.getElementById("file-import-csv").value=""},document.getElementById("btn-exec-import").onclick=async()=>{document.getElementById("csv-import-confirm-modal").remove(),z("インポート実行中...");try{const{error:u}=await T.from("events").insert(o);if(u)throw u;await ue("IMPORT_EVENTS",`イベントデータを${o.length}件インポートしました`),alert(`${o.length}件のインポートが完了しました。`),await Zn(),Et(),wn()}catch(u){alert(`インポート中にエラーが発生しました:
`+u.message)}finally{W(),document.getElementById("file-import-csv").value=""}}},n.readAsText(t)};function gn(e){if(!e)return null;const t=new Date(e+"T00:00:00");if(isNaN(t.getTime()))return null;const n=new Date(t.getTime()-3*24*60*60*1e3),a=n.getFullYear(),s=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${a}-${s}-${r}T12:00:00`}function co(e){const t=gn(e);if(!t)return"";const n=new Date(t),a=n.getFullYear(),s=n.getMonth()+1,r=n.getDate(),o=Nr[n.getDay()];return`${a}/${s}/${r}(${o}) 12:00`}function Vo(e){if(!e)return"未定";let t=e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;");const n=/(https?:\/\/[^\s\<\>\"]+)/g;return t.replace(n,a=>`<a href="${a}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="text-blue-600 hover:underline inline-flex items-center space-x-0.5 ml-1 font-semibold">
            <span>地図/リンク</span>
            <svg class="w-3.5 h-3.5 inline ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
        </a>`)}function Wo(){const e=document.getElementById("multiselect-bar"),t=document.getElementById("multiselect-count");!e||!t||(window.att_multiSelectMode&&window.att_selectedDates.size>0?(t.textContent=window.att_selectedDates.size,e.classList.remove("hidden")):e.classList.add("hidden"))}function sd(){window.att_selectedDates.clear(),Et(),Wo()}function rd(){if(window.att_selectedDates.size===0){alert("日程が選択されていません。");return}const e=Array.from(window.att_selectedDates).sort();za("",null,!1,e)}function Ja(){const e=document.getElementById("ev-dates-container");if(e){if(e.innerHTML="",Le.length===0){e.innerHTML='<div class="text-xs text-gray-500 py-1.5 text-center">日付が選択されていません</div>';return}Le.forEach((t,n)=>{const a=document.createElement("div");a.className="flex items-center space-x-2 bg-white p-1.5 rounded border shadow-sm";const s=document.createElement("input");if(s.type="date",s.value=t,s.className="border rounded text-xs px-2 py-1 flex-1 min-w-0 font-medium focus:ring-1 focus:ring-blue-500 focus:border-blue-500",s.onchange=r=>{Le[n]=r.target.value,Tn()},a.appendChild(s),!window.att_isEditingModal){const r=document.createElement("button");r.type="button",r.className="text-red-500 hover:text-red-700 font-bold p-1 transition rounded hover:bg-red-50",r.innerHTML=`
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
            `,r.onclick=()=>{Le.splice(n,1),Ja(),Tn()},a.appendChild(r)}e.appendChild(a)})}}function od(){let e=new Date().toISOString().split("T")[0];if(Le.length>0){const t=new Date(Le[Le.length-1]);isNaN(t.getTime())||(t.setDate(t.getDate()+1),e=t.toISOString().split("T")[0])}Le.push(e),Ja(),Tn()}function id(e){Le.splice(e,1),Ja(),Tn()}function Tn(){const e=document.getElementById("ev-deadline-auto-preview");if(e){if(Le.length===0){e.innerHTML='<span class="text-red-500 font-semibold text-xs">日付を入力してください</span>';return}if(Le.length===1)if(gn(Le[0])){const n=co(Le[0]);e.innerHTML=`<span class="text-blue-600 font-bold">自動算出:</span> ${n}`}else e.innerHTML='<span class="text-red-500 font-semibold text-xs">日付が不正です</span>';else{const t=co(Le[0]);e.innerHTML=`<span class="text-blue-600 font-bold">自動算出:</span> 各日程の3日前の12:00<br><span class="text-[10px] text-gray-400 font-semibold">(例: ${Le[0]}分 → ${t})</span>`}}}function dd(e){const t=document.getElementById("ev-location-custom-container");t&&(e==="custom"?t.classList.remove("hidden"):t.classList.add("hidden"))}async function ld(){const e=document.getElementById("ev-location-custom-name"),t=document.getElementById("ev-location-custom-url");if(!e)return;const n=e.value.trim(),a=t?t.value.trim():"";if(!n)return alert("場所名は必須です");z("場所マスタに登録中...");try{const{error:s}=await T.from("event_locations").insert({name:n,url:a||null});if(s)throw s;const{data:r}=await T.from("event_locations").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});r&&(An=r);const o=document.getElementById("ev-location-select");if(o){const i=a?`${n} ${a}`:n;o.innerHTML=`
                <option value="custom">-- 直接入力 / 新規マスタ追加 --</option>
                ${An.map(l=>{const u=l.url?`${l.name} ${l.url}`:l.name;return`<option value="${u}" ${u===i?"selected":""}>${l.name}${l.url?" (URLあり)":""}</option>`}).join("")}
            `;const d=document.getElementById("ev-location-custom-container");d&&d.classList.add("hidden"),e.value="",t&&(t.value="")}alert("場所マスタに登録しました")}catch(s){console.error("Failed to register location:",s),alert("マスタ登録エラー: "+(s.message||String(s)))}finally{W()}}window.att_closeModal=()=>{const e=document.getElementById("attendance-modals");e&&(e.innerHTML="")};window.att_saveEvent=Xi;window.att_deleteEvent=Zi;window.att_openEventDetail=openEventDetailModal;window.att_openAttendanceForm=ed;window.att_saveAttendance=td;window.att_exportCsv=nd;window.att_statusViewType=window.att_statusViewType||"group";window.att_statusFilter=window.att_statusFilter||"all";window.att_setStatusViewType=(e,t)=>{window.att_statusViewType=t,window.att_openEventDetail(e,"status")};window.att_setStatusFilter=(e,t)=>{window.att_statusFilter=t,window.att_openEventDetail(e,"status")};window.att_copyEvent=function(e){const t=qt.find(a=>a.id===e);if(!t)return;const n=window.att_selectedDates&&window.att_selectedDates.size>0?Array.from(window.att_selectedDates).sort():null;za("",t,!1,n)};window.att_editEvent=function(e){const t=qt.find(n=>n.id===e);t&&za("",t,!0)};window.att_addDateRow=od;window.att_removeDateRow=id;window.att_renderDateRows=Ja;window.att_updateDefaultDeadlineLabel=Tn;window.att_openBulkAddEvent=rd;window.att_clearDateSelection=sd;window.att_onLocationSelectChange=dd;window.att_registerNewLocation=ld;window.att_updateMultiselectBar=Wo;window.att_onSingleDateChange=e=>{Le=[e],Tn();const t=gn(e);if(t){const n=t.split("T")[0],a=t.split("T")[1].substring(0,5),s=a.split(":")[0],r=a.split(":")[1],o=document.getElementById("ev-deadline-date"),i=document.getElementById("ev-deadline-time-h"),d=document.getElementById("ev-deadline-time-m");o&&(o.value=n),i&&(i.value=s),d&&(d.value=r)}};window.att_toggleDeadlineCustom=e=>{const t=document.getElementById("ev-deadline-custom-inputs"),n=document.getElementById("ev-deadline-auto-preview");if(!(!t||!n))if(e){t.classList.remove("hidden"),n.classList.add("hidden");const a=Le[0],s=gn(a);if(s){const r=s.split("T")[0],o=s.split("T")[1].substring(0,5),i=o.split(":")[0],d=o.split(":")[1],l=document.getElementById("ev-deadline-date"),u=document.getElementById("ev-deadline-time-h"),c=document.getElementById("ev-deadline-time-m");l&&!l.value&&(l.value=r),u&&!u.value&&(u.value=i),c&&!c.value&&(c.value=d)}}else t.classList.add("hidden"),n.classList.remove("hidden"),Tn()};function as(e){const t=e.getFullYear(),n=e.getMonth()+1,a=e.getDate();if(n===1&&a===1||n===2&&a===11||n===2&&a===23||n===4&&a===29||n===5&&a===3||n===5&&a===4||n===5&&a===5||n===8&&a===11||n===11&&a===3||n===11&&a===23)return!0;if(e.getDay()===1){const r=Math.floor((a-1)/7)+1;if(n===1&&r===2||n===7&&r===3||n===9&&r===3||n===10&&r===2)return!0}if(n===3){const r=Math.floor(20.8431+.242194*(t-1980)-Math.floor((t-1980)/4));if(a===r)return!0}if(n===9){const r=Math.floor(23.2488+.242194*(t-1980)-Math.floor((t-1980)/4));if(a===r)return!0}return!1}function cd(e){if(as(e))return!0;const t=e.getFullYear(),n=e.getMonth(),a=e.getDate(),s=e.getDay();if(s===1){const i=new Date(t,n,a-1);if(as(i))return!0}const r=new Date(t,n,a-1),o=new Date(t,n,a+1);return!!(as(r)&&as(o)&&s!==0)}async function ud(){z("予定情報をエクスポート中...");try{const{data:e}=await T.from("events").select("*").order("start_time",{ascending:!0}),{data:t}=await T.from("groups").select("*"),n=new Map(t.map(d=>[d.id,d.name])),s=[["ID","タイトル","カテゴリ","場所","開始日時","終了日時","説明","終日(1/0)","出欠回答要(1/0)","詳細回答要(1/0)","回答期限","対象グループ名","削除(1/0)"]];e.forEach(d=>{let l="";d.target_group_ids&&d.target_group_ids.length>0?l=d.target_group_ids.map(f=>n.get(f)||"").filter(f=>f).join(", "):d.target_group_id&&(l=n.get(d.target_group_id)||"");const u=d.start_time?d.start_time.replace("T"," ").substring(0,16):"",c=d.end_time?d.end_time.replace("T"," ").substring(0,16):"",m=d.attendance_deadline?d.attendance_deadline.replace("T"," ").substring(0,16):"";s.push([d.id,d.title||"",d.category||"",d.location||"",u,c,d.description||"",d.is_all_day?"1":"0",d.requires_attendance?"1":"0",d.require_detailed_attendance?"1":"0",m,l,"0"])});const r=s.map(d=>d.map(window.escapeCSV).join(",")).join(`
`),o=new Blob([new Uint8Array([239,187,191]),r],{type:"text/csv;charset=utf-8;"}),i=document.createElement("a");i.href=URL.createObjectURL(o),i.download=`schedule_${new Date().toISOString().split("T")[0]}.csv`,i.click()}catch(e){console.error(e),alert("予定のエクスポートに失敗しました: "+e.message)}finally{W()}}async function md(e){const t=e.target.files[0];if(!t)return;z("CSVファイルを解析中...");const n=new FileReader;n.onload=async a=>{try{const s=a.target.result,r=window.parseCSV(s);if(r.length<2){alert("有効なデータがありません。"),W();return}const o=r[0].map(D=>D.trim()),i=o.indexOf("ID"),d=o.indexOf("タイトル"),l=o.indexOf("カテゴリ"),u=o.indexOf("場所"),c=o.indexOf("開始日時"),m=o.indexOf("終了日時"),f=o.indexOf("説明"),b=o.findIndex(D=>D.includes("終日")),h=o.findIndex(D=>D.includes("出欠回答要")),g=o.findIndex(D=>D.includes("詳細回答要")),p=o.findIndex(D=>D.includes("回答期限")),y=o.findIndex(D=>D.includes("対象グループ名")),x=o.findIndex(D=>D.includes("削除"));if(d===-1||c===-1){alert("「タイトル」および「開始日時」列は必須です。"),W();return}const{data:v}=await T.from("events").select("*"),{data:L}=await T.from("groups").select("*"),w=new Map(L.map(D=>[D.name,D.id])),S=new Map(v.map(D=>[D.id,D])),I=new Map(v.map(D=>[`${D.title}_${D.start_time?D.start_time.substring(0,16).replace("T"," "):""}`,D])),E=[],_=[],$=[],P=D=>{if(!D)return null;let N=D.trim().replace(/\//g,"-").replace(" ","T");return N.length===10?N+="T00:00:00":N.length===16&&(N+=":00"),N};for(let D=1;D<r.length;D++){const N=r[D];if(N.length<2)continue;const O=(N[d]||"").trim(),A=(N[c]||"").trim();if(!O||!A)continue;const k=P(A),B=i!==-1?(N[i]||"").trim():"",M=l!==-1?(N[l]||"").trim():"",q=u!==-1?(N[u]||"").trim():"",J=m!==-1?P(N[m]):null,U=f!==-1?(N[f]||"").trim():"",Y=b!==-1?N[b]==="1"||N[b]==="true":!1,H=h!==-1?!(N[h]==="0"||N[h]==="false"):!0,K=g!==-1?N[g]==="1"||N[g]==="true":!1,j=p!==-1?P(N[p]):null,re=x!==-1?N[x]==="1"||N[x]==="削除":!1,oe=y!==-1?(N[y]||"").trim():"";let ge=[],$e="";if(oe){const Ze=oe.split(",").map(Me=>Me.trim()).filter(Me=>Me);ge=Ze.map(Me=>w.get(Me)).filter(Me=>Me),$e=Ze.join(", ")}const Ve={id:B,title:O,category:M,location:q,start_time:k,end_time:J,description:U,is_all_day:Y,requires_attendance:H,require_detailed_attendance:K,attendance_deadline:j,target_group_ids:ge,target_group_name:$e};let de=null;if(B&&(de=S.get(B)),!de){const Ze=`${O}_${A.substring(0,16).replace(/\//g,"-")}`;de=I.get(Ze)}if(de)if(Ve.id=de.id,re)$.push(Ve);else{const Ze=de.title!==O,Me=de.category!==M,Jt=de.location!==q,nn=de.description!==U,Tt=(de.start_time?de.start_time.substring(0,16):"")!==(k?k.substring(0,16):""),Yt=(de.end_time?de.end_time.substring(0,16):"")!==(J?J.substring(0,16):""),Dt=de.is_all_day!==Y,kt=de.requires_attendance!==H,qe=de.require_detailed_attendance!==K,rt=(de.attendance_deadline?de.attendance_deadline.substring(0,16):"")!==(j?j.substring(0,16):""),ct=de.target_group_ids||(de.target_group_id?[de.target_group_id]:[]),Z=JSON.stringify([...ct].sort())!==JSON.stringify([...ge].sort());(Ze||Me||Jt||nn||Tt||Yt||Dt||kt||qe||rt||Z)&&_.push(Ve)}else re||E.push(Ve)}W();let C="";$.length>0&&(C=`⚠️ 警告: ${$.length}件の予定が削除されます。予定を削除すると、その予定に紐づいているメンバー全員の出欠データや配車データも自動的に削除されます。`),window.showCSVConfirmModal("events",E,_,$,"予定CSVインポート確認",C)}catch(s){console.error(s),alert("CSVの解析に失敗しました: "+s.message),W()}},n.readAsText(t)}async function pd(){const{add:e,update:t,delete:n}=yn;z("予定データを保存中...");try{if(n.length>0){const a=n.map(r=>r.id),{error:s}=await T.from("events").delete().in("id",a);if(s)throw s;await ue("IMPORT_EVENTS_DELETE",`${n.length}件の予定をインポートで削除しました`)}if(e.length>0){const a=e.map(r=>({title:r.title,category:r.category,location:r.location,start_time:r.start_time,end_time:r.end_time,description:r.description,is_all_day:r.is_all_day,requires_attendance:r.requires_attendance,require_detailed_attendance:r.requires_attendance?r.require_detailed_attendance:!1,attendance_deadline:r.attendance_deadline,target_group_ids:r.target_group_ids.length>0?r.target_group_ids:null,created_by:Q==null?void 0:Q.email})),{error:s}=await T.from("events").insert(a);if(s)throw s;await ue("IMPORT_EVENTS_ADD",`${e.length}件の予定をインポートで追加しました`)}if(t.length>0){for(let a of t){const{error:s}=await T.from("events").update({title:a.title,category:a.category,location:a.location,start_time:a.start_time,end_time:a.end_time,description:a.description,is_all_day:a.is_all_day,requires_attendance:a.requires_attendance,require_detailed_attendance:a.requires_attendance?a.require_detailed_attendance:!1,attendance_deadline:a.attendance_deadline,target_group_ids:a.target_group_ids.length>0?a.target_group_ids:null}).eq("id",a.id);if(s)throw s}await ue("IMPORT_EVENTS_UPDATE",`${t.length}件の予定をインポートで更新しました`)}alert("予定のインポートが完了しました。"),window.closeCSVConfirmModal(),await Zn(),Et(),document.getElementById("list-container").classList.contains("hidden")||wn()}catch(a){console.error(a),alert("予定データの保存に失敗しました: "+a.message)}finally{W()}}window.executeEventsImport=pd;function fd(){const n=[["ID","タイトル","カテゴリ","場所","開始日時","終了日時","説明","終日(1/0)","出欠回答要(1/0)","詳細回答要(1/0)","回答期限","対象グループ名","削除(1/0)"],["","土曜練習","練習","第一グラウンド","2026-06-20 09:00","2026-06-20 12:00","通常練習を行います。","0","1","1","2026-06-19 18:00","選手・保護者","0"],["","練習試合(イーグルス戦)","試合","イーグルス球場","2026-06-21 13:00","2026-06-21 16:00","遠征試合です。車出しをお願いします。","0","1","1","2026-06-20 12:00","選手・保護者","0"]].map(r=>r.map(window.escapeCSV).join(",")).join(`
`),a=new Blob([new Uint8Array([239,187,191]),n],{type:"text/csv;charset=utf-8;"}),s=document.createElement("a");s.href=URL.createObjectURL(a),s.download="schedule_sample.csv",s.click()}window.att_toggleSort=function(e,t){window.att_statusSortKey===t?window.att_statusSortOrder==="asc"?window.att_statusSortOrder="desc":(window.att_statusSortKey="default",window.att_statusSortOrder="asc"):(window.att_statusSortKey=t,window.att_statusSortOrder="asc"),window.att_openEventDetail(e,"status")};window.att_exportParticipantList=function(e){const t=qt.find(b=>b.id===e);if(!t)return;const n=$a(t),a=window.att_statusViewType==="group";let s=[];if(n.ids.length===0)s=Bn.filter(b=>b.can_use_attendance!==!1);else{const b=Qt.filter(p=>n.ids.includes(p.group_id)).map(p=>p.user_email),g=Ye.filter(p=>p.event_id===t.id).map(p=>p.user_email);s=Bn.filter(p=>p.can_use_attendance!==!1&&(b.includes(p.email)||g.includes(p.email)))}const r=s.filter(b=>{const h=Ye.find(p=>p.event_id===t.id&&p.user_email===b.email),g=(h==null?void 0:h.status)||"未回答";return window.att_statusFilter==="all"?!0:window.att_statusFilter==="answered"?g==="出席"||g==="欠席"||g==="保留"||g==="未定":window.att_statusFilter==="attending"?g==="出席":window.att_statusFilter==="absent"?g==="欠席":window.att_statusFilter==="pending"?g==="保留"||g==="未定":window.att_statusFilter==="unanswered"?g==="未回答"||!g:!0}),o=window.att_statusSortKey||"default",i=window.att_statusSortOrder||"asc";o!=="default"&&r.sort((b,h)=>{var y,x;let g,p;if(o==="name")g=b.name||b.email.split("@")[0],p=h.name||h.email.split("@")[0];else if(o==="group")if(a){const v=Qt.filter(w=>w.user_email===b.email).map(w=>w.group_id);g=wt.filter(w=>v.includes(w.id)).map(w=>w.name).join(", ")||"-";const L=Qt.filter(w=>w.user_email===h.email).map(w=>w.group_id);p=wt.filter(w=>L.includes(w.id)).map(w=>w.name).join(", ")||"-"}else g=((y=_n.find(v=>v.id===b.attribute_id))==null?void 0:y.name)||"-",p=((x=_n.find(v=>v.id===h.attribute_id))==null?void 0:x.name)||"-";else if(o==="status"){const v=L=>{const w=Ye.find(I=>I.event_id===t.id&&I.user_email===L.email),S=(w==null?void 0:w.status)||"未回答";return S==="出席"?1:S==="保留"||S==="未定"?2:S==="未回答"?3:S==="欠席"?4:5};g=v(b),p=v(h)}else if(o==="comment"){const v=L=>{const w=Ye.find(_=>_.event_id===t.id&&_.user_email===L.email);if(!w||!w.status||w.status==="未回答")return"";let S=w.comment||"",I="否";S.startsWith("[荷物車:可]")?(I="可",S=S.substring(8)):S.startsWith("[荷物車:否]")&&(I="否",S=S.substring(8));let E=[];return t.require_detailed_attendance&&(w.accompanying_persons&&E.push(`同伴: ${w.accompanying_persons}`),w.car_capacity&&w.car_capacity>0&&(E.push(`車出: 可[${w.car_capacity}人]`),E.push(`荷物車: ${I}`))),S.trim()&&E.push(`メモ: ${S.trim()}`),E.join(", ")};g=v(b),p=v(h)}else if(o==="updated_at"){const v=Ye.find(w=>w.event_id===t.id&&w.user_email===b.email),L=Ye.find(w=>w.event_id===t.id&&w.user_email===h.email);g=v?new Date(v.updated_at).getTime():0,p=L?new Date(L.updated_at).getTime():0}return g<p?i==="asc"?-1:1:g>p?i==="asc"?1:-1:0});const l=[["名前",a?"グループ":"属性","出欠ステータス","同伴者","車出し可否","乗車人数","荷物車対応","コメント","更新日時"]];r.forEach(b=>{var E;const h=b.name||b.email.split("@")[0];let g="-";if(a){const _=Qt.filter($=>$.user_email===b.email).map($=>$.group_id);g=wt.filter($=>_.includes($.id)).map($=>$.name).join(", ")||"-"}else g=((E=_n.find(_=>_.id===b.attribute_id))==null?void 0:E.name)||"-";const p=Ye.find(_=>_.event_id===t.id&&_.user_email===b.email);let y=(p==null?void 0:p.status)||"未回答";y==="未定"&&(y="保留");let x=(p==null?void 0:p.comment)||"",v="否";x.startsWith("[荷物車:可]")?(v="可",x=x.substring(8)):x.startsWith("[荷物車:否]")&&(v="否",x=x.substring(8));const L=(p==null?void 0:p.accompanying_persons)||"",w=(p==null?void 0:p.car_capacity)||0,S=w>0?"可":"否",I=p?Ho(p.updated_at):"-";l.push([h,g,y,L,S,w,v,x,I])});const u=l.map(b=>b.map(window.escapeCSV).join(",")).join(`
`),c=new Blob([new Uint8Array([239,187,191]),u],{type:"text/csv;charset=utf-8;"}),m=document.createElement("a"),f=t.title.replace(/[\/\\?%*:|"<>]/g,"_");m.href=URL.createObjectURL(c),m.setAttribute("download",`参加者リスト_${f}_${window.att_statusFilter}.csv`),document.body.removeChild(m)};function Xs(e){if(!e||isNaN(e.getTime()))return"";const t=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),a=String(e.getDate()).padStart(2,"0"),s=String(e.getHours()).padStart(2,"0"),r=String(e.getMinutes()).padStart(2,"0");return`${t}-${n}-${a}T${s}:${r}`}function gd(e){const t=e.split(/\r?\n/),n=[];let a=null,s=!1;const r=[];for(let o of t)o.startsWith(" ")||o.startsWith("	")?r.length>0&&(r[r.length-1]+=o.substring(1)):r.push(o);for(let o of r){const i=o.trim();if(i){if(i==="BEGIN:VEVENT")a={title:"",description:"",location:"",start:null,end:null,isAllDay:!1},s=!0;else if(i==="END:VEVENT")a&&n.push(a),s=!1,a=null;else if(s&&a){const d=i.indexOf(":");if(d===-1)continue;const l=i.substring(0,d),u=i.substring(d+1),c=l.split(";")[0],m=l.split(";").slice(1);if(c==="SUMMARY")a.title=Zs(u);else if(c==="DESCRIPTION")a.description=Zs(u);else if(c==="LOCATION")a.location=Zs(u);else if(c==="DTSTART"){const f=m.some(b=>b.toUpperCase()==="VALUE=DATE");a.start=uo(u,f),f&&(a.isAllDay=!0)}else if(c==="DTEND"){const f=m.some(b=>b.toUpperCase()==="VALUE=DATE");a.end=uo(u,f)}}}}return n}function Zs(e){return e.replace(/\\n/g,`
`).replace(/\\r/g,"\r").replace(/\\t/g,"	").replace(/\\,/g,",").replace(/\\;/g,";").replace(/\\\\/g,"\\")}function uo(e,t){if(!e)return null;const n=parseInt(e.substring(0,4)),a=parseInt(e.substring(4,6))-1,s=parseInt(e.substring(6,8));if(t||e.indexOf("T")===-1)return new Date(n,a,s);const r=e.indexOf("T"),o=parseInt(e.substring(r+1,r+3)),i=parseInt(e.substring(r+3,r+5)),d=parseInt(e.substring(r+5,r+7))||0;return e.endsWith("Z")?new Date(Date.UTC(n,a,s,o,i,d)):new Date(n,a,s,o,i,d)}async function bd(e){const t=e.target.files[0];if(!t)return;z("ICSファイルを解析中...");const n=new FileReader;n.onload=async a=>{try{const s=a.target.result,r=gd(s);if(W(),r.length===0){alert("ICSファイルから有効な予定が見つかりませんでした。");return}hd(r)}catch(s){console.error(s),alert("ICSファイルの解析に失敗しました: "+s.message),W()}},n.readAsText(t),e.target.value=""}function hd(e){const t=document.getElementById("ics-import-list");if(!t)return;const n=document.getElementById("ics-import-count");n&&(n.textContent=e.length),t.innerHTML=e.map((r,o)=>{var h,g;const i=r.title||"",d=i.toLowerCase();let l=((h=ft[0])==null?void 0:h.name)||"練習";for(let p of ft)if(d.includes(p.name)){l=p.name;break}l===((g=ft[0])==null?void 0:g.name)&&(d.includes("試合")||d.includes("vs")||d.includes("戦")?ft.find(y=>y.name==="試合")&&(l="試合"):(d.includes("イベント")||d.includes("会")||d.includes("式")||d.includes("フェス"))&&ft.find(y=>y.name==="イベント")&&(l="イベント"));let u="";if(r.location){const p=An.find(y=>y.name===r.location);p?u=p.name:u="custom"}const c=Xs(r.start),m=Xs(r.end||(r.start?new Date(r.start.getTime()+2*60*60*1e3):null));let f=r.start?new Date(r.start.getTime()-3*24*60*60*1e3):null;f&&f.setHours(12,0,0,0);const b=Xs(f);return`
            <div class="ics-row p-4 border border-gray-200 rounded-xl bg-gray-50/30 hover:bg-gray-50/70 transition flex gap-4" data-idx="${o}">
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
                            <input type="text" class="ics-row-title w-full border p-2 rounded-lg font-bold text-sm bg-white focus:ring-2 focus:ring-blue-500" value="${i}">
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-gray-700 mb-1">カテゴリ</label>
                            <select class="ics-row-category w-full border p-2 rounded-lg font-semibold text-sm bg-white focus:ring-2 focus:ring-blue-500">
                                ${ft.map(p=>`<option value="${p.name}" ${p.name===l?"selected":""}>${p.name}</option>`).join("")}
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-gray-700 mb-1">場所</label>
                            <div class="flex gap-2">
                                <select class="ics-row-location-select w-1/2 border p-2 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500">
                                    <option value="">(登録場所から選択...)</option>
                                    ${An.map(p=>`<option value="${p.name}" ${p.name===u?"selected":""}>${p.name}</option>`).join("")}
                                    <option value="custom" ${u==="custom"?"selected":""}>直接入力...</option>
                                </select>
                                <input type="text" class="ics-row-location w-1/2 border p-2 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500" placeholder="直接入力" value="${r.location||""}">
                            </div>
                        </div>
                    </div>

                    <!-- 2行目: 日時 (開始, 終了, 終日) -->
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div>
                            <label class="block text-xs font-bold text-gray-700 mb-1">開始日時</label>
                            <input type="datetime-local" class="ics-row-start w-full border p-2 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500" value="${c}">
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-gray-700 mb-1">終了日時</label>
                            <input type="datetime-local" class="ics-row-end w-full border p-2 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500" value="${m}">
                        </div>
                        <div class="flex items-end pb-2">
                            <label class="inline-flex items-center text-sm font-semibold text-gray-700 cursor-pointer select-none">
                                <input type="checkbox" class="ics-row-allday mr-2 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" ${r.isAllDay?"checked":""}>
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
                            <input type="datetime-local" class="ics-row-deadline w-full border p-2 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500" value="${b}">
                        </div>
                    </div>

                    <!-- 4行目: 対象グループ (横並び) -->
                    <div>
                        <label class="block text-xs font-bold text-gray-700 mb-1">対象グループ</label>
                        <div class="flex flex-wrap gap-3 p-2.5 bg-white border rounded-lg max-h-28 overflow-y-auto">
                            ${wt.map(p=>`
                                <label class="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-700 cursor-pointer select-none mr-2">
                                    <input type="checkbox" class="ics-row-group-cb h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" value="${p.id}">
                                    <span>${p.name}</span>
                                </label>
                            `).join("")}
                        </div>
                    </div>

                    <!-- 5行目: 説明 (複数行) -->
                    <div>
                        <label class="block text-xs font-bold text-gray-700 mb-1">説明 (詳細・連絡事項など)</label>
                        <textarea class="ics-row-description w-full border p-2 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500" rows="2" placeholder="改行を含む説明文を入力できます">${r.description||""}</textarea>
                    </div>
                </div>
            </div>
        `}).join("");const a=document.getElementById("ics-select-all");a&&(a.checked=!0,a.onclick=r=>{document.querySelectorAll(".ics-row-select").forEach(o=>o.checked=r.target.checked)});const s=document.getElementById("ics-import-modal");s&&s.classList.remove("hidden")}function ur(){var e;(e=document.getElementById("ics-import-modal"))==null||e.classList.add("hidden")}async function yd(){const e=document.querySelectorAll(".ics-row"),t=[];if(e.forEach(n=>{var g,p,y,x,v,L,w,S,I,E;const a=n.querySelector(".ics-row-select");if(!a||!a.checked)return;const s=((g=n.querySelector(".ics-row-title"))==null?void 0:g.value)||"";if(!s)return;const r=((p=n.querySelector(".ics-row-category"))==null?void 0:p.value)||"",o=((y=n.querySelector(".ics-row-location"))==null?void 0:y.value)||"",i=((x=n.querySelector(".ics-row-start"))==null?void 0:x.value)||"",d=((v=n.querySelector(".ics-row-end"))==null?void 0:v.value)||"",l=((L=n.querySelector(".ics-row-allday"))==null?void 0:L.checked)||!1,u=[];n.querySelectorAll(".ics-row-group-cb:checked").forEach(_=>{u.push(_.value)});const c=((w=n.querySelector(".ics-row-req-att"))==null?void 0:w.checked)||!1,m=((S=n.querySelector(".ics-row-req-det"))==null?void 0:S.checked)||!1,f=((I=n.querySelector(".ics-row-deadline"))==null?void 0:I.value)||"",b=((E=n.querySelector(".ics-row-description"))==null?void 0:E.value)||"",h=_=>_?new Date(_).toISOString():null;t.push({title:s,category:r,location:o,start_time:h(i),end_time:h(d),is_all_day:l,target_group_ids:u.length>0?u:null,requires_attendance:c,require_detailed_attendance:c?m:!1,attendance_deadline:c?h(f):null,description:b,created_by:Q==null?void 0:Q.email})}),t.length===0){alert("登録対象の予定が選択されていません。");return}z("予定データを登録中...");try{const{error:n}=await T.from("events").insert(t);if(n)throw n;await ue("IMPORT_ICS_EVENTS",`${t.length}件の予定をICSファイルから一括登録しました`),alert(`${t.length}件の予定を登録しました。`),ur(),await Zn(),Et(),document.getElementById("list-container").classList.contains("hidden")||wn()}catch(n){console.error(n),alert("予定の登録に失敗しました: "+n.message)}finally{W()}}const xd="modulepreload",vd=function(e){return"/"+e},mo={},wd=function(t,n,a){let s=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),i=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));s=Promise.allSettled(n.map(d=>{if(d=vd(d),d in mo)return;mo[d]=!0;const l=d.endsWith(".css"),u=l?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${u}`))return;const c=document.createElement("link");if(c.rel=l?"stylesheet":xd,l||(c.as="script"),c.crossOrigin="",c.href=d,i&&c.setAttribute("nonce",i),document.head.appendChild(c),l)return new Promise((m,f)=>{c.addEventListener("load",m),c.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(o){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=o,window.dispatchEvent(i),!i.defaultPrevented)throw o}return s.then(o=>{for(const i of o||[])i.status==="rejected"&&r(i.reason);return t().catch(r)})};let po=!1,jt=[],rn=[],bn=[],$t=[],Zt=[],Ut=[],be={homeTeamNames:["ありんこアントス@A軍"],defaultFilterDate:{from:"",to:"",teamRegex:"",category:"",outcome:"all",firstScore:"all"},regulationPaMultiplier:2};function ca(e){const t=parseFloat(e);return!Number.isFinite(t)||t<=0?2:Math.min(10,Math.max(.1,Math.round(t*10)/10))}let fo=!1,xs=!0,qa=!1,qn="all",Aa={},gt={},er={},ds={batter:[],pitcher:[],fielder:[]},On={batter:{key:"ops",order:"desc"},pitcher:{key:"era",order:"asc"},fielder:{key:"fpct",order:"desc"}},aa={batter:{key:"ops",order:"desc"},pitcher:{key:"era",order:"asc"},fielder:{key:"fpct",order:"desc"}},vt=null,Rt={};async function mr(){po||(_d(),po=!0);const e=document.querySelector('button[data-tab="import-data"]');e&&(Je==="admin"?e.classList.remove("hidden"):e.classList.add("hidden")),await Ya()}function Ed(e){const t=[];let n=[],a="",s=!1;for(let r=0;r<e.length;r++){const o=e[r];s?o==='"'?r+1<e.length&&e[r+1]==='"'?(a+='"',r++):s=!1:a+=o:o==='"'?s=!0:o===","?(n.push(a),a=""):o===`
`||o==="\r"?(n.push(a),t.push(n),n=[],a="",o==="\r"&&r+1<e.length&&e[r+1]===`
`&&r++):a+=o}return(a||n.length>0)&&(n.push(a),t.push(n)),t}function _d(){var t,n,a,s,r,o,i,d,l,u,c,m,f,b,h,g,p,y,x,v,L,w,S,I,E,_,$,P,C,D,N,O;let e=document.getElementById("dashboard-view");e||(e=document.createElement("div"),e.id="dashboard-view",e.className="hidden p-4 max-w-4xl mx-auto",e.innerHTML=`
            <div class="flex justify-between items-center mb-6">
                <h2 class="text-2xl font-bold text-gray-800">成績ダッシュボード</h2>
                <button id="btn-back-to-menu-dash" class="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded shadow font-bold">メニューに戻る</button>
            </div>

            <div id="dashboard-tabs" class="flex border-b mb-4 overflow-x-auto space-x-2">
                <button data-tab="team-summary" class="px-4 py-2 font-bold text-blue-600 border-b-2 border-blue-600 whitespace-nowrap transition-colors">チーム成績</button>
                <button data-tab="personal-summary" class="px-4 py-2 font-bold text-gray-500 border-b-2 border-transparent hover:text-gray-700 whitespace-nowrap transition-colors">個人成績</button>
                <button data-tab="ranking" class="px-4 py-2 font-bold text-gray-500 border-b-2 border-transparent hover:text-gray-700 whitespace-nowrap transition-colors">ランキング</button>
                <button data-tab="comparison" class="px-4 py-2 font-bold text-gray-500 border-b-2 border-transparent hover:text-gray-700 whitespace-nowrap transition-colors">選手比較</button>
                <button data-tab="settings" class="px-4 py-2 font-bold text-gray-500 border-b-2 border-transparent hover:text-gray-700 whitespace-nowrap transition-colors">設定</button>
                <button data-tab="import-data" class="px-4 py-2 font-bold text-gray-500 border-b-2 border-transparent hover:text-gray-700 whitespace-nowrap transition-colors">データインポート</button>
                <button data-tab="detail-analysis" class="px-4 py-2 font-bold text-gray-500 border-b-2 border-transparent hover:text-gray-700 whitespace-nowrap transition-colors">詳細分析・文字起こし</button>
            </div>
            
            <!-- 共通絞り込みフィルタ（チーム成績・個人成績・ランキング・選手比較・テストモードで共有） -->
            <div id="dashboard-common-filter" class="bg-white p-5 rounded-xl shadow-sm border border-gray-100 mb-6 text-sm">
                <div class="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
                    <div class="flex items-center space-x-2">
                        <span class="p-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-black">🔍</span>
                        <h3 class="font-bold text-gray-800 text-sm">成績・ランキング 共通絞り込みフィルタ</h3>
                    </div>
                    <span class="text-[11px] text-gray-400 font-medium hidden sm:inline">選択項目を変更すると自動で即時再集計されます</span>
                </div>

                <!-- 1行目: 期間 / 相手チーム / 大会カテゴリ -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                    <div class="bg-gray-50/70 p-2.5 rounded-lg border border-gray-100">
                        <label class="block text-xs font-bold text-gray-600 mb-1">📅 期間指定</label>
                        <div class="flex items-center space-x-1.5">
                            <input type="date" id="db-filter-date-from" class="border border-gray-300 p-1.5 rounded-md w-full text-xs bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none">
                            <span class="text-gray-400 font-bold text-xs">〜</span>
                            <input type="date" id="db-filter-date-to" class="border border-gray-300 p-1.5 rounded-md w-full text-xs bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none">
                        </div>
                    </div>
                    <div class="bg-gray-50/70 p-2.5 rounded-lg border border-gray-100">
                        <label class="block text-xs font-bold text-gray-600 mb-1">⚔️ 相手チーム名 (正規表現可)</label>
                        <input type="text" id="db-filter-team-regex" class="border border-gray-300 p-1.5 rounded-md w-full text-xs bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none" placeholder="例: イーグルス|シャークス">
                    </div>
                    <div class="bg-gray-50/70 p-2.5 rounded-lg border border-gray-100">
                        <label class="block text-xs font-bold text-gray-600 mb-1">🏆 大会・カテゴリ (カンマ区切り)</label>
                        <input type="text" id="db-filter-category" class="border border-gray-300 p-1.5 rounded-md w-full text-xs bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none" placeholder="例: 練習試合, 東部近隣大会">
                    </div>
                </div>

                <!-- 2行目: 勝敗結果 / 先制点 / 操作ボタン -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
                    <div class="bg-gray-50/70 p-2.5 rounded-lg border border-gray-100">
                        <label class="block text-xs font-bold text-gray-600 mb-1">📊 勝敗結果</label>
                        <select id="db-filter-outcome" class="border border-gray-300 p-1.5 rounded-md w-full text-xs font-bold text-gray-800 bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none cursor-pointer">
                            <option value="all">全試合 (問わない)</option>
                            <option value="win">⭕ 勝ち試合のみ</option>
                            <option value="loss">❌ 負け試合のみ</option>
                            <option value="draw">🔺 引き分けのみ</option>
                        </select>
                    </div>
                    <div class="bg-gray-50/70 p-2.5 rounded-lg border border-gray-100">
                        <label class="block text-xs font-bold text-gray-600 mb-1">⚡ 先制点</label>
                        <select id="db-filter-first-score" class="border border-gray-300 p-1.5 rounded-md w-full text-xs font-bold text-gray-800 bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none cursor-pointer">
                            <option value="all">全試合 (問わない)</option>
                            <option value="scored">⚡ 先制点を取った試合</option>
                            <option value="conceded">🛡️ 先制点を取られた試合</option>
                        </select>
                    </div>
                    <div class="flex items-center space-x-2">
                        <button id="btn-apply-dashboard-filter" class="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold py-2 px-3 rounded-lg shadow-sm hover:shadow transition-all duration-200 cursor-pointer flex items-center justify-center space-x-1">
                            <span>適用</span>
                        </button>
                        <button id="btn-clear-dashboard-filter" class="bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs font-semibold py-2 px-3 rounded-lg border border-gray-200 transition-all duration-200 cursor-pointer whitespace-nowrap">
                            デフォルトに戻す
                        </button>
                    </div>
                </div>
            </div>

            <div id="tab-content-team-summary">

                <div class="space-y-6">
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div class="bg-white p-4 rounded shadow-md text-center">
                            <div class="text-gray-500 font-bold text-xs mb-1">集計試合数</div>
                            <div class="text-3xl font-black text-gray-800" id="summary-games">0</div>
                        </div>
                        <div class="bg-white p-4 rounded shadow-md text-center">
                            <div class="text-gray-500 font-bold text-xs mb-1">チーム打率</div>
                            <div class="text-3xl font-black text-blue-600" id="summary-avg">.000</div>
                        </div>
                        <div class="bg-white p-4 rounded shadow-md text-center">
                            <div class="text-gray-500 font-bold text-xs mb-1">総得点</div>
                            <div class="text-3xl font-black text-green-600" id="summary-runs">0</div>
                        </div>
                        <div class="bg-white p-4 rounded shadow-md text-center">
                            <div class="text-gray-500 font-bold text-xs mb-1">チーム防御率</div>
                            <div class="text-3xl font-black text-red-600" id="summary-era">0.00</div>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="bg-white p-4 rounded shadow-md">
                            <h4 class="font-bold text-gray-700 mb-4 text-sm text-center border-b pb-2">打撃推移 (月別)</h4>
                            <canvas id="chart-batting-monthly"></canvas>
                        </div>
                        <div class="bg-white p-4 rounded shadow-md">
                            <h4 class="font-bold text-gray-700 mb-4 text-sm text-center border-b pb-2">投手推移 (月別)</h4>
                            <canvas id="chart-pitching-monthly"></canvas>
                        </div>
                    </div>
                    <div class="bg-white p-4 rounded shadow-md">
                        <h4 class="font-bold text-gray-700 mb-4 text-sm text-center border-b pb-2">試合別 得失点と累積勝率推移</h4>
                        <canvas id="chart-games-wl"></canvas>
                    </div>
                </div>
            </div>

            <div id="tab-content-personal-summary" class="hidden space-y-6">
                <!-- コントロールパネル -->
                <div class="bg-white p-4 rounded-lg shadow-md text-sm space-y-4 no-print">
                    <div class="flex flex-wrap gap-4 items-end">
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">表示モード</label>
                            <select id="ps-mode" class="border-2 border-blue-500 font-bold p-2 rounded w-44 bg-blue-50 text-blue-900">
                                <option value="single">👤 個人詳細モード</option>
                                <option value="all">👥 全選手一括モード</option>
                            </select>
                        </div>
                        <div id="ps-player-select-wrap">
                            <label class="block font-bold text-gray-700 mb-1">選手</label>
                            <select id="ps-player" class="border p-2 rounded w-48 font-bold text-gray-800 bg-white"></select>
                        </div>
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">役割</label>
                            <select id="ps-role" class="border p-2 rounded w-28 font-bold">
                                <option value="batter">⚾ 打撃</option>
                                <option value="pitcher">🥎 投手</option>
                                <option value="fielder">🛡️ 守備</option>
                            </select>
                        </div>
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">直近試合数</label>
                            <select id="ps-limit-games" class="border p-2 rounded w-36 font-bold">
                                <option value="all">全試合</option>
                                <option value="3">直近 3 試合</option>
                                <option value="5" selected>直近 5 試合</option>
                                <option value="10">直近 10 試合</option>
                                <option value="20">直近 20 試合</option>
                            </select>
                        </div>
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">移動平均 単位</label>
                            <select id="ps-ma-unit" class="border p-2 rounded w-32">
                                <option value="ab">打数/登板単位</option>
                                <option value="game">試合単位</option>
                            </select>
                        </div>
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">平均ウィンドウ</label>
                            <div class="flex items-center space-x-1">
                                <input type="number" id="ps-ma-window" value="10" min="1" max="100" class="border p-2 rounded w-20 text-center font-bold">
                                <span class="text-xs text-gray-500 font-semibold" id="ps-ma-window-label">打数</span>
                            </div>
                        </div>
                        <div class="flex space-x-2 ml-auto">
                            <button id="btn-export-ps-csv" class="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded font-bold shadow-sm text-xs flex items-center space-x-1">
                                <span>📥 CSV出力</span>
                            </button>
                            <button id="btn-print-ps" class="bg-gray-700 hover:bg-gray-800 text-white px-3 py-2 rounded font-bold shadow-sm text-xs flex items-center space-x-1">
                                <span>🖨️ 印刷/PDF</span>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- 個人選択モード用コンテナ -->
                <div id="ps-single-container" class="space-y-6">
                    <!-- 直近コンディション & ハイライト -->
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-4" id="ps-highlight-cards">
                        <!-- 動的に挿入 -->
                    </div>

                    <!-- グラフ表示エリア（純粋グラフ ＆ 移動平均グラフ） -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <!-- ① 純粋な成績推移グラフ -->
                        <div class="bg-white p-4 rounded-lg shadow-md">
                            <div class="flex justify-between items-center mb-2 border-b pb-2">
                                <h4 class="font-bold text-gray-800 text-sm flex items-center space-x-2">
                                    <span>📊 成績推移グラフ（累積・実数値）</span>
                                </h4>
                            </div>
                            <div class="h-64 md:h-80 relative">
                                <canvas id="chart-ps-raw-stats"></canvas>
                            </div>
                        </div>

                        <!-- ② 移動平均 推移グラフ -->
                        <div class="bg-white p-4 rounded-lg shadow-md">
                            <div class="flex justify-between items-center mb-2 border-b pb-2">
                                <h4 class="font-bold text-gray-800 text-sm flex items-center space-x-2">
                                    <span>📈 移動平均 推移グラフ</span>
                                    <span id="ps-ma-graph-subtitle" class="text-xs font-normal text-gray-500"></span>
                                </h4>
                            </div>
                            <div class="h-64 md:h-80 relative">
                                <canvas id="chart-ps-moving-avg"></canvas>
                            </div>
                        </div>
                    </div>

                    <!-- 試合別詳細成績一覧テーブル -->
                    <div class="bg-white p-4 rounded-lg shadow-md">
                        <div class="flex justify-between items-center border-b pb-2 mb-3">
                            <h4 class="font-bold text-gray-800 text-sm">📋 試合別 詳細成績一覧</h4>
                            <span class="text-xs text-gray-500" id="ps-game-count-label"></span>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="w-full text-xs text-left border border-gray-200">
                                <thead class="bg-gray-100 text-gray-700" id="ps-game-thead"></thead>
                                <tbody id="ps-game-tbody" class="divide-y divide-gray-200"></tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <!-- 全選手一括モード用コンテナ -->
                <div id="ps-all-container" class="space-y-6 hidden">
                    <div class="bg-white p-4 rounded-lg shadow-md">
                        <div class="flex justify-between items-center border-b pb-2 mb-4">
                            <h4 class="font-bold text-gray-800 text-base" id="ps-all-title">👥 全選手成績一覧（直近試合＆移動平均）</h4>
                            <span class="text-xs text-blue-600 bg-blue-50 px-3 py-1 rounded-full font-bold border border-blue-200" id="ps-all-subtitle"></span>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="w-full text-xs text-left border border-gray-200">
                                <thead class="bg-gray-100 text-gray-700" id="ps-all-thead"></thead>
                                <tbody id="ps-all-tbody" class="divide-y divide-gray-200"></tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <div id="tab-content-ranking" class="hidden space-y-6">
                <div class="flex flex-wrap justify-between items-center border-b pb-2 mb-4 gap-3">
                    <div class="flex space-x-2">
                        <button data-ranking-tab="batter" class="px-4 py-2 font-bold text-blue-600 border-b-2 border-blue-600 whitespace-nowrap transition-colors">打撃ランキング</button>
                        <button data-ranking-tab="pitcher" class="px-4 py-2 font-bold text-gray-500 border-b-2 border-transparent hover:text-gray-700 whitespace-nowrap transition-colors">投手ランキング</button>
                        <button data-ranking-tab="fielder" class="px-4 py-2 font-bold text-gray-500 border-b-2 border-transparent hover:text-gray-700 whitespace-nowrap transition-colors">守備ランキング</button>
                    </div>
                    <div class="flex flex-wrap items-center gap-3 text-xs bg-blue-50/80 border border-blue-200 px-3 py-2 rounded-lg">
                        <span id="ranking-summary-info" class="font-bold text-blue-900">対象試合: 0試合 / 規定打席: 0打席 (試合数×2)</span>
                        <label class="flex items-center space-x-1.5 cursor-pointer font-bold text-blue-800 bg-white px-2.5 py-1 rounded border border-blue-200 shadow-xs select-none" title="ON: 規定打席到達者を上位・規定未満を下段に薄グレー網掛けで表示 / OFF: 規定打席を考慮せず全選手を順位付け">
                            <input type="checkbox" id="ranking-regulation-cb" checked class="rounded text-blue-600 focus:ring-blue-500">
                            <span>規定打席を考慮してランキング表示</span>
                        </label>
                    </div>
                </div>
                
                <div id="ranking-content-batter" class="bg-white p-4 rounded-lg shadow-md space-y-2">
                    <div class="text-[11px] text-gray-500 flex flex-wrap justify-between gap-2 pb-1">
                        <span id="ranking-mode-note">※規定打席＝対象試合数×2打席（規定到達者を上位、規定未満を薄グレー網掛けで下段に表示）</span>
                        <span>※出塁率＝(安打＋四球＋死球)÷(打数＋四球＋死球＋犠飛) ／ 長打率＝塁打÷打数 ／ OPS＝出塁率＋長打率</span>
                    </div>
                    <div class="overflow-x-auto"><table class="w-full text-sm text-left border">
                        <thead class="bg-gray-100">
                            <tr>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="name" data-role="batter">選手<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="pa" data-role="batter">打席<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="ab" data-role="batter">打数<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="avg" data-role="batter">打率<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="ops" data-role="batter">OPS<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="obp" data-role="batter">出塁率<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="slg" data-role="batter">長打率<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="h" data-role="batter">安打<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="tb" data-role="batter">塁打<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="bb" data-role="batter">四球<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="hbp" data-role="batter">死球<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="rbi" data-role="batter">打点<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="r" data-role="batter">得点<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="sb" data-role="batter">盗塁<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="hr" data-role="batter">本塁打<span></span></th>
                            </tr>
                        </thead>
                        <tbody id="ranking-batter-tbody"></tbody>
                    </table></div>
                </div>
                <div id="ranking-content-pitcher" class="bg-white p-4 rounded-lg shadow-md hidden">
                    <div class="overflow-x-auto"><table class="w-full text-sm text-left border">
                        <thead class="bg-gray-100">
                            <tr>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="name" data-role="pitcher">選手<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none font-bold text-green-700" data-sort="wins" data-role="pitcher">勝<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none font-bold text-red-600" data-sort="losses" data-role="pitcher">負<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="outs" data-role="pitcher">アウト<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="era" data-role="pitcher">防御率<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="whip" data-role="pitcher">WHIP<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="k7" data-role="pitcher">K/7<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="bb7" data-role="pitcher">BB/7<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="kRate" data-role="pitcher">奪三振率<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="bbRate" data-role="pitcher">与四死球率<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="sRate" data-role="pitcher">S率(%)<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="kbb" data-role="pitcher">K/BB<span></span></th>
                            </tr>
                        </thead>
                        <tbody id="ranking-pitcher-tbody"></tbody>
                    </table></div>
                </div>
                <div id="ranking-content-fielder" class="bg-white p-4 rounded-lg shadow-md space-y-2 hidden">
                    <div class="text-[11px] text-gray-500 flex flex-wrap justify-between gap-2 pb-1">
                        <span>※守備率＝(刺殺＋捕殺)÷(刺殺＋捕殺＋失策) ／ 捕逸＝捕手記録(cat)または1捕手試合のパスボール記録から算出</span>
                        <span class="text-amber-700">※UZR・DRSは打球速度・詳細ゾーン別リーグ平均等がないため算出対象外</span>
                    </div>
                    <div class="overflow-x-auto"><table class="w-full text-sm text-left border">
                        <thead class="bg-gray-100">
                            <tr>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="name" data-role="fielder">選手<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="games" data-role="fielder">試合<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="chances" data-role="fielder">守備機会<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none font-bold text-indigo-700" data-sort="fpct" data-role="fielder">守備率<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="po" data-role="fielder">刺殺<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="a" data-role="fielder">捕殺<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none text-red-600" data-sort="e" data-role="fielder">失策<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none text-amber-700" data-sort="pb" data-role="fielder">捕逸<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="dp" data-role="fielder">併殺<span></span></th>
                            </tr>
                        </thead>
                        <tbody id="ranking-fielder-tbody"></tbody>
                    </table></div>
                </div>
            </div>

            <div id="tab-content-comparison" class="hidden space-y-6">
                <div class="bg-white p-4 rounded-lg shadow-md text-sm space-y-4">
                    <div class="flex flex-wrap gap-4 items-end">
                        <div>
                            <label class="block font-bold text-gray-600 mb-1">役割</label>
                            <select id="comp-role" class="border p-2 rounded w-28 font-bold bg-white">
                                <option value="batter">⚾ 打撃</option>
                                <option value="pitcher">🥎 投手</option>
                            </select>
                        </div>
                        <div>
                            <label class="block font-bold text-gray-600 mb-1">計算方法</label>
                            <select id="comp-calc-mode" class="border p-2 rounded font-bold bg-white">
                                <option value="cumulative">📊 累積成績</option>
                                <option value="moving_avg">📈 移動平均（直近N試合）</option>
                            </select>
                        </div>
                        <div id="comp-window-wrap" class="hidden">
                            <label class="block font-bold text-gray-600 mb-1">移動平均 試合数</label>
                            <div class="flex items-center space-x-1">
                                <input type="number" id="comp-ma-window" value="5" min="1" max="100" class="border p-2 rounded w-20 text-center font-bold">
                                <span class="text-xs text-gray-500 font-semibold">試合</span>
                            </div>
                        </div>
                    </div>
                    <div id="comp-ma-note" class="hidden bg-yellow-50 p-2.5 rounded border border-yellow-200 text-xs text-yellow-800 font-bold">
                        ※移動平均モード: 累積ではなく、各時点の直近指定試合数での「移動平均」で選手間の調子の推移を比較します。
                    </div>
                    <div>
                        <label class="block font-bold text-gray-600 mb-2 border-t pt-2">比較する選手を選択</label>
                        <div class="mb-2 max-h-40 overflow-y-auto border p-3 rounded grid grid-cols-2 md:grid-cols-4 gap-2 bg-gray-50" id="comp-players-list"></div>
                    </div>
                </div>
                <div id="comp-charts-container" class="grid grid-cols-1 md:grid-cols-2 gap-6"></div>
            </div>

            <div id="tab-content-settings" class="hidden space-y-6">
                <div class="bg-white p-4 rounded-lg shadow-md">
                    <h3 class="font-bold text-lg mb-4 text-gray-800 border-b pb-2">集計設定</h3>
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-bold text-gray-700 mb-2">自チームとして集計するチーム名 (DB同期)</label>
                            <div id="home-team-list" class="flex flex-wrap gap-2 mb-3"></div>
                            <div class="flex items-center space-x-2">
                                <input type="text" id="new-home-team-name" placeholder="チーム名を追加 (例: ありんこアントス@A軍)" class="border p-2 rounded w-full md:w-1/2">
                                <button id="btn-add-home-team" class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-bold shadow-sm">追加</button>
                            </div>
                        </div>
                        <div class="mt-6 border-t pt-4">
                            <label class="block text-sm font-bold text-gray-700 mb-2">デフォルトのフィルタ設定 (DB同期)</label>
                            <div class="space-y-3 max-w-md">
                                <div class="flex items-center space-x-2">
                                    <span class="text-sm font-semibold text-gray-600 w-24">期間:</span>
                                    <input type="date" id="setting-default-date-from" class="border p-1.5 rounded text-sm w-full">
                                    <span class="text-gray-500">〜</span>
                                    <input type="date" id="setting-default-date-to" class="border p-1.5 rounded text-sm w-full">
                                </div>
                                <div class="flex items-center space-x-2">
                                    <span class="text-sm font-semibold text-gray-600 w-24">相手チーム:</span>
                                    <input type="text" id="setting-default-team-regex" placeholder="例: イーグルス|シャークス" class="border p-1.5 rounded text-sm w-full">
                                </div>
                                <div class="flex items-center space-x-2">
                                    <span class="text-sm font-semibold text-gray-600 w-24">カテゴリ:</span>
                                    <input type="text" id="setting-default-category" placeholder="例: 練習試合" class="border p-1.5 rounded text-sm w-full">
                                </div>
                                <div class="flex items-center space-x-2">
                                    <span class="text-sm font-semibold text-gray-600 w-24">勝敗結果:</span>
                                    <select id="setting-default-outcome" class="border p-1.5 rounded text-sm w-full bg-white">
                                        <option value="all">全試合 (問わない)</option>
                                        <option value="win">⭕ 勝ち試合のみ</option>
                                        <option value="loss">❌ 負け試合のみ</option>
                                        <option value="draw">🔺 引き分けのみ</option>
                                    </select>
                                </div>
                                <div class="flex items-center space-x-2">
                                    <span class="text-sm font-semibold text-gray-600 w-24">先制点:</span>
                                    <select id="setting-default-first-score" class="border p-1.5 rounded text-sm w-full bg-white">
                                        <option value="all">全試合 (問わない)</option>
                                        <option value="scored">⚡ 先制点を取った試合</option>
                                        <option value="conceded">🛡️ 先制点を取られた試合</option>
                                    </select>
                                </div>
                            </div>
                            <p class="text-xs text-gray-500 mt-2 mb-2">※DB（Supabase）に保存され、全端末・全ブラウザで共通の初期設定値として同期されます。</p>
                            <div id="settings-db-sync-status" class="text-xs font-bold mb-3 text-gray-500"></div>
                            <button id="btn-save-default-date" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-bold shadow-sm">設定を保存 (DB同期)</button>
                        </div>
                        <div class="mt-6 border-t pt-4">
                            <label class="block text-sm font-bold text-gray-700 mb-2">規定打席数の係数設定 (DB同期)</label>
                            <div class="flex flex-wrap items-center gap-2 text-sm">
                                <span class="text-gray-700 font-semibold">規定打席 ＝ 対象試合数 ×</span>
                                <input type="number" id="setting-regulation-pa-multiplier" value="2" min="0.1" max="10" step="0.1" class="border p-1.5 rounded w-24 text-center font-bold bg-white">
                                <button type="button" id="btn-save-regulation-pa" class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-1.5 rounded font-bold shadow-sm text-xs">係数を保存 (DB同期)</button>
                            </div>
                            <p class="text-xs text-gray-500 mt-2">※初期値は <code>2</code>（例: <code>1.5</code> や <code>1.2</code> に下げると出場機会が少なめの選手も規定到達しやすくなります）。小数第1位まで設定でき、四捨五入で規定打席数を算出します。</p>
                        </div>
                    </div>
                </div>
            </div>

            <div id="tab-content-import-data" class="hidden space-y-6 mb-6">
                <div class="bg-white p-6 rounded-lg shadow-md">
                    <h3 class="text-lg font-bold mb-4 border-b pb-2">① CSVデータインポート</h3>
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-bold text-gray-700 mb-1">データ種別</label>
                            <select id="csv-import-type" class="w-full md:w-1/2 border p-2 rounded">
                                <option value="batter">打者成績 (scorer_stats_raw_b.csv)</option>
                                <option value="pitcher">投手成績 (scorer_stats_raw_p.csv)</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-sm font-bold text-gray-700 mb-1">CSVファイルを選択</label>
                            <input type="file" id="csv-import-file" accept=".csv" class="w-full border p-1 rounded">
                        </div>
                        <button id="btn-exec-csv-import" class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded shadow font-bold mt-2 disabled:bg-gray-400">
                            インポート実行
                        </button>
                    </div>
                    <div id="import-result-msg" class="mt-4 text-sm font-bold hidden"></div>
                </div>

                <div class="bg-white p-6 rounded-lg shadow-md">
                    <h3 class="text-lg font-bold mb-2 border-b pb-2">② Scorerバックアップデータ (scorer_data*.txt) の一括インポート＆データ抽出</h3>
                    <p class="text-xs text-gray-600 mb-4">
                        Scorerアプリのバックアップファイル（<code>scorer_dataYYYYMMDD.txt</code>）または単一試合ファイル（<code>scorer_gameYYYYMMDD.txt</code>）から、DBへの直接一括インポート（通常成績＋詳細プレイ・文字起こしデータ）や、<code>scorer_stats_raw_b.csv</code>・<code>scorer_stats_raw_p.csv</code>・個別試合・試合文字起こしテキストの抽出が行えます。
                    </p>
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-bold text-gray-700 mb-1">バックアップ / 試合ファイル (scorer_data*.txt / scorer_game*.txt) を選択</label>
                            <input type="file" id="backup-extract-file" accept=".txt,.json" class="w-full border p-1.5 rounded bg-white">
                        </div>
                        <div class="flex flex-wrap gap-2">
                            <button id="btn-backup-import-db" class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded shadow font-bold text-xs">
                                📥 DBへ一括インポート (打者・投手・試合・詳細分析データ)
                            </button>
                            <button id="btn-extract-raw-b" class="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded shadow font-bold text-xs">
                                📄 scorer_stats_raw_b.csv を抽出保存
                            </button>
                            <button id="btn-extract-raw-p" class="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded shadow font-bold text-xs">
                                📄 scorer_stats_raw_p.csv を抽出保存
                            </button>
                        </div>
                        <div id="backup-game-extract-area" class="hidden border-t pt-4 mt-4 space-y-3">
                            <label class="block text-sm font-bold text-gray-700">試合別データ・戦績文字起こしを抽出 / プレビュー</label>
                            <div class="flex flex-wrap gap-2 items-center">
                                <select id="backup-game-select" class="border p-2 rounded text-xs font-bold bg-white flex-1 min-w-[240px]"></select>
                                <button id="btn-extract-single-game" class="bg-amber-600 hover:bg-amber-700 text-white px-3 py-2 rounded shadow font-bold text-xs">
                                    ⚾ 試合ファイル(.txt)抽出
                                </button>
                                <button id="btn-extract-game-transcript" class="bg-purple-600 hover:bg-purple-700 text-white px-3 py-2 rounded shadow font-bold text-xs">
                                    📝 戦績文字起こし(.txt)保存
                                </button>
                                <button id="btn-preview-backup-detail" class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded shadow font-bold text-xs">
                                    👁️ 詳細分析・文字起こしを見る
                                </button>
                            </div>
                        </div>
                        <div id="backup-extract-msg" class="mt-2 text-sm font-bold hidden"></div>
                    </div>
                </div>

                <div class="bg-white p-6 rounded-lg shadow-md border border-amber-200">
                    <h3 class="text-lg font-bold mb-2 border-b pb-2">③ DB内の重複試合データの確認・統合整理</h3>
                    <p class="text-xs text-gray-600 mb-3">
                        別ファイル・別端末からの再取り込みなどで「同じ日付・対戦カード・スコア」のまま試合ID違いで重複登録された試合を検出し、成績・詳細分析（文字起こし）データを1試合に統合して余分な重複行を削除します。
                    </p>
                    <div class="flex flex-wrap gap-2 mb-3">
                        <button type="button" id="btn-scan-dup-games" class="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded shadow font-bold text-xs">
                            🔍 重複試合を再チェック
                        </button>
                        <button type="button" id="btn-cleanup-dup-games" class="hidden bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded shadow font-bold text-xs">
                            🧹 重複試合を1件に統合・整理する
                        </button>
                    </div>
                    <div id="dup-games-status" class="text-xs text-gray-600">DB読み込み後に自動判定されます</div>
                </div>

                <div class="bg-white p-6 rounded-lg shadow-md border border-red-200">
                    <h3 class="text-lg font-bold mb-2 border-b pb-2 text-red-700">④ 成績データの全削除（リセット＆読み込み直し用）</h3>
                    <p class="text-xs text-gray-600 mb-3">
                        重複や過去の不整合をゼロからやり直したい場合に使用します。試合・打撃成績・投手成績・選手マスタ・詳細分析（文字起こし）データをすべて削除します。<br>
                        <span class="text-emerald-700 font-bold">※ ダッシュボード設定（初期フィルタ・自チーム登録）や、出欠・配車・アンケート・ポジションシミュレーター等の他機能データは削除されません。</span>
                    </p>
                    <div id="reset-db-counts" class="mb-3 p-3 bg-red-50 border border-red-200 rounded text-xs text-gray-700">
                        DB読み込み後に件数が表示されます
                    </div>
                    <label class="flex items-center gap-2 text-xs font-bold text-red-800 mb-3 cursor-pointer select-none">
                        <input type="checkbox" id="confirm-reset-dashboard-db" class="rounded border-red-400 text-red-600">
                        <span>上記の成績・選手・詳細ログデータをすべて削除することを確認しました（元に戻せません）</span>
                    </label>
                    <div class="flex flex-wrap items-center gap-3">
                        <button type="button" id="btn-reset-dashboard-db" disabled class="bg-red-600 hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded shadow font-bold text-xs transition-colors">
                            🗑️ 成績データを全削除する
                        </button>
                        <span id="reset-db-result-msg" class="text-xs text-gray-600"></span>
                    </div>
                </div>
            </div>

            <div id="tab-content-detail-analysis" class="hidden space-y-6 mb-6">
                <div class="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                    <div class="flex flex-wrap justify-between items-center gap-3 border-b pb-3 mb-4">
                        <div>
                            <h3 class="text-lg font-bold text-gray-800">📊 詳細分析 ＆ 試合経過文字起こし</h3>
                            <p class="text-xs text-gray-500 mt-0.5">DBに保存されたScorerの詳細プレイ履歴を参照し、上部の共通絞り込みフィルタと連動して集計・文字起こしを表示します。</p>
                        </div>
                        <div class="flex items-center gap-2">
                            <span id="detail-db-status-badge" class="text-xs font-bold px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">DBデータ確認中...</span>
                            <button id="btn-detail-exit-preview" class="hidden text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-800 border border-amber-300">DB表示に戻す</button>
                        </div>
                    </div>

                    <div id="detail-empty-notice" class="hidden bg-amber-50 border border-amber-200 text-amber-900 p-4 rounded-lg text-sm space-y-2 mb-4">
                        <div class="font-bold">まだDBに詳細プレイデータがインポートされていません（またはフィルタ条件に一致する試合がありません）。</div>
                        <p class="text-xs">「データインポート」タブの ② Scorerバックアップデータ から <code>scorer_data*.txt</code>（または <code>scorer_game*.txt</code>）を一括インポートすると、以降すべての端末・ブラウザから都度読み込み不要で詳細分析＆試合文字起こしを参照できます。</p>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 items-end">
                        <div>
                            <label class="block text-xs font-bold text-gray-700 mb-1">分析・表示対象を選択</label>
                            <select id="detail-scope-select" class="border-2 border-indigo-300 p-2 rounded-lg w-full text-sm font-bold bg-white text-gray-800"></select>
                        </div>
                        <details class="text-xs bg-gray-50 border rounded-lg p-2.5">
                            <summary class="cursor-pointer font-bold text-gray-700 select-none">📂 ローカルの scorer_data / scorer_game ファイルを一時読み込み（任意）</summary>
                            <div class="mt-2 flex flex-wrap gap-2 items-center">
                                <input type="file" id="detail-analysis-file" accept=".txt,.json" class="flex-1 text-xs border p-1 rounded bg-white">
                                <button id="btn-load-detail-data" class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded font-bold text-xs">一時プレビュー</button>
                            </div>
                        </details>
                    </div>
                    <div id="detail-games-quicklist" class="hidden mt-3 pt-3 border-t border-gray-100"></div>
                    <div id="detail-jump-transcript-bar" class="hidden mt-3 pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 bg-purple-50/70 px-3 py-2 rounded-lg border border-purple-200">
                        <span class="text-xs font-bold text-purple-900">📋 選択した試合の詳細スコアボード ＆ 試合経過文字起こしが下の分析エリアの下に表示されています</span>
                        <button type="button" id="btn-jump-to-transcript" class="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm whitespace-nowrap cursor-pointer">📝 文字起こしへジャンプ ↓</button>
                    </div>
                </div>

                <!-- チーム詳細サマリー（エラー発生・イニング別得点アウト状況） -->
                <div id="detail-team-overview" class="hidden grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div class="bg-white p-4 rounded-lg shadow border">
                        <h4 class="font-black text-gray-800 text-sm border-b pb-2 mb-3">📈 イニング別 得点＆アウト構成</h4>
                        <div class="h-56 relative">
                            <canvas id="chart-detail-innings"></canvas>
                        </div>
                    </div>
                    <div class="bg-white p-4 rounded-lg shadow border">
                        <h4 class="font-black text-gray-800 text-sm border-b pb-2 mb-3">🛡️ チーム守備・ポジション別エラー状況</h4>
                        <div id="detail-team-errors-summary" class="text-xs space-y-2 max-h-56 overflow-y-auto"></div>
                    </div>
                </div>

                <div id="detail-analysis-dashboard" class="space-y-6 hidden">
                    <!-- 選手選択エリア -->
                    <div class="bg-blue-50 border border-blue-200 p-4 rounded-lg flex flex-wrap gap-4 items-center justify-between">
                        <div class="flex items-center space-x-3">
                            <label class="font-black text-blue-900 text-base">対象選手を選択:</label>
                            <select id="detail-player-select" class="border-2 border-blue-400 p-2 rounded-lg text-base font-bold bg-white text-gray-800 w-56 focus:outline-none focus:ring-2 focus:ring-blue-500"></select>
                        </div>
                        <div class="text-xs text-blue-700 font-semibold bg-blue-100/50 px-3 py-1.5 rounded-full border border-blue-200">
                            ※「ありんこアントス」所属選手のみに絞り込まれています
                        </div>
                    </div>

                    <!-- 一括表示グリッド -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        
                        <!-- 1. 打撃結果内訳 & ドーナツグラフ -->
                        <div class="bg-white p-4 rounded-lg shadow border flex flex-col justify-between">
                            <h4 class="font-black text-gray-800 text-sm border-b pb-2 mb-4">⚾ 打撃結果の内訳</h4>
                            <div class="grid grid-cols-2 gap-4 items-center">
                                <div class="h-48 relative">
                                    <canvas id="chart-detail-player-batting-result"></canvas>
                                </div>
                                <div class="overflow-x-auto text-xs">
                                    <table class="w-full text-left">
                                        <tbody>
                                            <tr class="border-b"><td class="py-1">安打(H)</td><td class="py-1 text-right font-bold text-green-600" id="stat-p-hits">0</td></tr>
                                            <tr class="border-b"><td class="py-1">三振(SO)</td><td class="py-1 text-right font-bold text-red-500" id="stat-p-strikeouts">0</td></tr>
                                            <tr class="border-b"><td class="py-1">ゴロアウト</td><td class="py-1 text-right" id="stat-p-groundouts">0</td></tr>
                                            <tr class="border-b"><td class="py-1">フライアウト</td><td class="py-1 text-right" id="stat-p-flyouts">0</td></tr>
                                            <tr class="border-b"><td class="py-1">四死球(BB/HBP)</td><td class="py-1 text-right text-blue-600" id="stat-p-walks">0</td></tr>
                                            <tr class="border-b"><td class="py-1">その他</td><td class="py-1 text-right" id="stat-p-others">0</td></tr>
                                            <tr class="font-bold bg-gray-50"><td class="py-1.5 pl-1">打率</td><td class="py-1.5 pr-1 text-right text-blue-700" id="stat-p-avg">.000</td></tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        <!-- 2. 打球方向の割合 -->
                        <div class="bg-white p-4 rounded-lg shadow border min-h-[250px] flex flex-col">
                            <h4 class="font-black text-gray-800 text-sm border-b pb-2 mb-4">🎯 打球方向の傾向</h4>
                            <div class="h-48 relative flex-grow">
                                <canvas id="chart-detail-player-direction"></canvas>
                            </div>
                        </div>

                        <!-- 3. チャンス・得点圏状況 & 盗塁 -->
                        <div class="bg-white p-4 rounded-lg shadow border flex flex-col justify-between">
                            <h4 class="font-black text-gray-800 text-sm border-b pb-2 mb-4">🔥 チャンス（得点圏）＆ 走塁スタッツ</h4>
                            <div class="space-y-6 text-sm flex-grow flex flex-col justify-around">
                                <div class="grid grid-cols-2 gap-4">
                                    <div class="bg-red-50 p-3 rounded-lg border border-red-100 text-center">
                                        <div class="text-xs text-red-700 font-bold mb-1">得点圏安打率</div>
                                        <div class="text-2xl font-black text-red-600" id="stat-p-chance-avg">.000</div>
                                        <div class="text-[10px] text-red-500 mt-1" id="stat-p-chance-detail">0打席 0安打</div>
                                    </div>
                                    <div class="bg-green-50 p-3 rounded-lg border border-green-100 text-center">
                                        <div class="text-xs text-green-700 font-bold mb-1">盗塁成功率</div>
                                        <div class="text-2xl font-black text-green-600" id="stat-p-steal-rate">0.0%</div>
                                        <div class="text-[10px] text-green-500 mt-1" id="stat-p-steal-detail">成功0 / 企図0</div>
                                    </div>
                                </div>
                                <div class="bg-gray-50 p-3 rounded-lg border text-xs space-y-1 text-gray-700">
                                    <div>・<strong>総打点 (RBI):</strong> <span class="font-bold text-gray-900" id="stat-p-rbi">0</span> 点</div>
                                    <div>・得点圏では走者が2塁以上のシチュエーションを集計しています。</div>
                                </div>
                            </div>
                        </div>

                        <!-- 4. 守備・エラー状況 -->
                        <div class="bg-white p-4 rounded-lg shadow border">
                            <h4 class="font-black text-gray-800 text-sm border-b pb-2 mb-4">🛡️ 守備・エラー状況</h4>
                            <div class="space-y-4 text-sm">
                                <div class="bg-yellow-50 p-3 rounded-lg border border-yellow-100 text-center">
                                    <div class="text-xs text-yellow-700 font-bold mb-1">期間内総エラー数</div>
                                    <div class="text-2xl font-black text-yellow-600" id="stat-p-errors-count">0 件</div>
                                </div>
                                <div class="overflow-y-auto max-h-28 text-xs border rounded bg-gray-50 p-2 space-y-1 text-gray-700" id="stat-p-errors-detail">
                                    <!-- エラーのあったポジションやイニングが表示される -->
                                </div>
                            </div>
                        </div>

                        <!-- 5. カウント別分析 -->
                        <div class="bg-white p-4 rounded-lg shadow border md:col-span-2 min-h-[300px] flex flex-col">
                            <h4 class="font-black text-gray-800 text-sm border-b pb-2 mb-4">📊 投球カウント（Ball-Strike）別の打撃結果</h4>
                            <div class="h-60 relative flex-grow">
                                <canvas id="chart-detail-player-count"></canvas>
                            </div>
                        </div>

                    </div>
                </div>

                <!-- 試合ごとの文字起こし・スコアボード表示エリア（詳細分析の下に配置・個別試合選択時に表示） -->
                <div id="detail-transcript-panel" class="hidden bg-white p-5 rounded-xl shadow-md border border-gray-200 space-y-4">
                    <div class="flex flex-wrap justify-between items-center gap-2 border-b pb-3">
                        <div>
                            <h4 class="font-black text-gray-800 text-base" id="detail-transcript-title">📋 試合スコア ＆ 戦績文字起こし</h4>
                            <div class="text-xs text-gray-500 mt-0.5" id="detail-transcript-meta"></div>
                        </div>
                        <div class="flex flex-wrap gap-2">
                            <button type="button" id="btn-jump-to-detail-top" class="bg-gray-50 hover:bg-gray-100 text-gray-700 border px-3 py-1.5 rounded-lg text-xs font-bold">↑ 分析トップへ</button>
                            <button type="button" id="btn-detail-back-to-all" class="bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 px-3 py-1.5 rounded-lg text-xs font-bold">← 全試合合算に戻る</button>
                            <button type="button" id="btn-detail-copy-transcript" class="bg-gray-100 hover:bg-gray-200 text-gray-800 border px-3 py-1.5 rounded-lg text-xs font-bold">📋 テキストをコピー</button>
                            <button type="button" id="btn-detail-download-transcript" class="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm">📥 .txt ダウンロード</button>
                        </div>
                    </div>

                    <!-- イニングスコア表 (R H B E) -->
                    <div class="overflow-x-auto">
                        <table class="w-full text-xs text-center border border-gray-300" id="detail-scoreboard-table"></table>
                    </div>
                    <div class="text-xs text-gray-600 space-y-0.5 bg-gray-50 p-2.5 rounded border" id="detail-battery-hr-info"></div>

                    <!-- Scorer風コントローラ (試合全体 / 各攻撃回 + 投球表示トグル) -->
                    <div class="flex flex-wrap justify-between items-center gap-3 pt-1">
                        <div class="flex flex-wrap items-center gap-1.5" id="detail-transcript-half-tabs"></div>
                        <label class="flex items-center space-x-1.5 text-xs font-bold text-gray-700 cursor-pointer select-none bg-gray-100 px-3 py-1.5 rounded-lg border">
                            <input type="checkbox" id="detail-transcript-show-pitches" class="rounded text-blue-600">
                            <span>投球カウント (BSO・全投球) もすべて表示</span>
                        </label>
                    </div>

                    <!-- タイムラインカード一覧 -->
                    <div id="detail-transcript-timeline" class="max-h-[540px] overflow-y-auto space-y-1.5 border rounded-lg p-3 bg-stone-50"></div>
                </div>
            </div>
        `,(t=document.getElementById("app-view"))==null||t.parentNode.appendChild(e),document.getElementById("btn-back-to-menu-dash").addEventListener("click",()=>{wd(()=>Promise.resolve().then(()=>sm),void 0).then(A=>A.switchAuthScreen("app-menu-view"))}),document.getElementById("btn-exec-csv-import").addEventListener("click",Fd),(n=document.getElementById("backup-extract-file"))==null||n.addEventListener("change",Hd),(a=document.getElementById("btn-backup-import-db"))==null||a.addEventListener("click",Wd),(s=document.getElementById("btn-extract-raw-b"))==null||s.addEventListener("click",()=>ho("batter")),(r=document.getElementById("btn-extract-raw-p"))==null||r.addEventListener("click",()=>ho("pitcher")),(o=document.getElementById("btn-extract-single-game"))==null||o.addEventListener("click",zd),(i=document.getElementById("btn-extract-game-transcript"))==null||i.addEventListener("click",Jd),(d=document.getElementById("btn-preview-backup-detail"))==null||d.addEventListener("click",Yd),(l=document.getElementById("btn-scan-dup-games"))==null||l.addEventListener("click",ti),(u=document.getElementById("btn-cleanup-dup-games"))==null||u.addEventListener("click",Ud),(c=document.getElementById("confirm-reset-dashboard-db"))==null||c.addEventListener("change",A=>{const k=document.getElementById("btn-reset-dashboard-db");k&&(k.disabled=!A.target.checked)}),(m=document.getElementById("btn-reset-dashboard-db"))==null||m.addEventListener("click",Vd),(f=document.getElementById("btn-load-detail-data"))==null||f.addEventListener("click",Zd),(b=document.getElementById("detail-scope-select"))==null||b.addEventListener("change",A=>zn(!0,A.target.value)),(h=document.getElementById("btn-detail-back-to-all"))==null||h.addEventListener("click",()=>zn(!0,"all")),(g=document.getElementById("btn-detail-exit-preview"))==null||g.addEventListener("click",()=>{Ut=[],zn(!1,"all")}),(p=document.getElementById("detail-transcript-show-pitches"))==null||p.addEventListener("change",A=>{qa=A.target.checked,Hr()}),(y=document.getElementById("btn-detail-copy-transcript"))==null||y.addEventListener("click",Qd),(x=document.getElementById("btn-detail-download-transcript"))==null||x.addEventListener("click",Xd),(v=document.getElementById("btn-jump-to-transcript"))==null||v.addEventListener("click",()=>{var A;(A=document.getElementById("detail-transcript-panel"))==null||A.scrollIntoView({behavior:"smooth",block:"start"})}),(L=document.getElementById("btn-jump-to-detail-top"))==null||L.addEventListener("click",()=>{var A;(A=document.getElementById("tab-content-detail-analysis"))==null||A.scrollIntoView({behavior:"smooth",block:"start"})}),document.querySelectorAll("#dashboard-tabs button").forEach(A=>{A.addEventListener("click",k=>{zo(k.currentTarget.dataset.tab)})}),document.querySelectorAll("button[data-ranking-tab]").forEach(A=>{A.addEventListener("click",k=>{var M;document.querySelectorAll("button[data-ranking-tab]").forEach(q=>{q.classList.remove("text-blue-600","border-blue-600"),q.classList.add("text-gray-500","border-transparent")}),["batter","pitcher","fielder"].forEach(q=>{var J;return(J=document.getElementById(`ranking-content-${q}`))==null?void 0:J.classList.add("hidden")});const B=k.currentTarget;B.classList.remove("text-gray-500","border-transparent"),B.classList.add("text-blue-600","border-blue-600"),(M=document.getElementById(`ranking-content-${B.dataset.rankingTab}`))==null||M.classList.remove("hidden")})}),(w=document.getElementById("ranking-regulation-cb"))==null||w.addEventListener("change",A=>{xs=A.target.checked,Or()}),document.querySelectorAll("#tab-content-ranking th[data-sort]").forEach(A=>{A.addEventListener("click",k=>{const B=k.currentTarget.dataset.role,M=k.currentTarget.dataset.sort;Pd(B,M)})}),document.getElementById("btn-apply-dashboard-filter").addEventListener("click",dn),["db-filter-date-from","db-filter-date-to","db-filter-outcome","db-filter-first-score"].forEach(A=>{var k;(k=document.getElementById(A))==null||k.addEventListener("change",dn)}),["db-filter-team-regex","db-filter-category"].forEach(A=>{var k,B;(k=document.getElementById(A))==null||k.addEventListener("change",dn),(B=document.getElementById(A))==null||B.addEventListener("input",dn)}),document.getElementById("btn-clear-dashboard-filter").addEventListener("click",()=>{document.getElementById("db-filter-date-from").value=be.defaultFilterDate.from||"",document.getElementById("db-filter-date-to").value=be.defaultFilterDate.to||"",document.getElementById("db-filter-team-regex").value=be.defaultFilterDate.teamRegex||"",document.getElementById("db-filter-category").value=be.defaultFilterDate.category||"";const A=document.getElementById("db-filter-outcome");A&&(A.value=be.defaultFilterDate.outcome||"all");const k=document.getElementById("db-filter-first-score");k&&(k.value=be.defaultFilterDate.firstScore||"all"),dn()}),["ps-mode","ps-player","ps-role","ps-limit-games","ps-ma-unit","ps-ma-window"].forEach(A=>{var k;return(k=document.getElementById(A))==null?void 0:k.addEventListener("change",()=>{var U,Y,H,K;A==="ps-role"&&fr("ps");const B=(U=document.getElementById("ps-ma-unit"))==null?void 0:U.value,M=((Y=document.getElementById("ps-role"))==null?void 0:Y.value)||"batter",q=document.getElementById("ps-ma-window-label");q&&(q.textContent=B==="ab"?M==="fielder"?"機会":"打数/登板":"試合");const J=((H=document.getElementById("ps-mode"))==null?void 0:H.value)==="single";(K=document.getElementById("ps-player-select-wrap"))==null||K.classList.toggle("hidden",!J),Rr()})}),(S=document.getElementById("btn-export-ps-csv"))==null||S.addEventListener("click",Md),(I=document.getElementById("btn-print-ps"))==null||I.addEventListener("click",()=>window.print()),(E=document.getElementById("comp-players-list"))==null||E.addEventListener("change",ia),(_=document.getElementById("comp-role"))==null||_.addEventListener("change",()=>{fr("comp"),ia()}),($=document.getElementById("comp-calc-mode"))==null||$.addEventListener("change",ia),(P=document.getElementById("comp-ma-window"))==null||P.addEventListener("change",ia),(C=document.getElementById("comp-ma-window"))==null||C.addEventListener("input",ia),(D=document.getElementById("btn-add-home-team"))==null||D.addEventListener("click",Od),(N=document.getElementById("btn-save-regulation-pa"))==null||N.addEventListener("click",Rd),(O=document.getElementById("btn-save-default-date"))==null||O.addEventListener("click",async()=>{var de,Ze;const A=document.getElementById("setting-default-date-from").value,k=document.getElementById("setting-default-date-to").value,B=document.getElementById("setting-default-team-regex").value.trim(),M=document.getElementById("setting-default-category").value.trim(),q=((de=document.getElementById("setting-default-outcome"))==null?void 0:de.value)||"all",J=((Ze=document.getElementById("setting-default-first-score"))==null?void 0:Ze.value)||"all",U=document.getElementById("setting-regulation-pa-multiplier"),Y=ca(U?U.value:be.regulationPaMultiplier);U&&(U.value=String(Y));const H={from:A,to:k,teamRegex:B,category:M,outcome:q,firstScore:J,_updatedAt:Date.now()},K={multiplier:Y,_updatedAt:Date.now()};localStorage.setItem("ants_defaultFilterDate",JSON.stringify(H)),localStorage.setItem("ants_regulationPaMultiplier",String(Y)),z("デフォルト設定を保存中 (DB同期)...");try{await Promise.all([Ha("defaultFilterDate",H,"DASHBOARD_DEFAULT_FILTER",H),Ha("regulationPaMultiplier",K,"DASHBOARD_REGULATION_PA",K)]),xn(!0,"デフォルト設定をSupabase DBへ保存・同期しました"),alert("デフォルトのフィルタ・規定打席係数をDBに保存し、同期しました。")}catch(Me){console.error("Supabase sync failed",Me),xn(!1,`DB同期に失敗 (このブラウザのみ保存): ${Me.message}`),alert("DBへの同期に失敗しましたが、このブラウザには保存されました: "+Me.message)}finally{W()}be.defaultFilterDate=H,be.regulationPaMultiplier=Y;const j=document.getElementById("db-filter-date-from"),re=document.getElementById("db-filter-date-to"),oe=document.getElementById("db-filter-team-regex"),ge=document.getElementById("db-filter-category"),$e=document.getElementById("db-filter-outcome"),Ve=document.getElementById("db-filter-first-score");j&&(j.value=A),re&&(re.value=k),oe&&(oe.value=B),ge&&(ge.value=M),$e&&($e.value=q),Ve&&(Ve.value=J),dn()}))}function zo(e){var s;const t=new Set(["team-summary","personal-summary","ranking","comparison","detail-analysis"]);document.querySelectorAll("#dashboard-tabs button").forEach(r=>{r.classList.remove("text-blue-600","border-blue-600"),r.classList.add("text-gray-500","border-transparent")}),["team-summary","personal-summary","ranking","comparison","settings","import-data","detail-analysis"].forEach(r=>{var o;(o=document.getElementById(`tab-content-${r}`))==null||o.classList.add("hidden")});const n=document.querySelector(`#dashboard-tabs button[data-tab="${e}"]`);n&&(n.classList.remove("text-gray-500","border-transparent"),n.classList.add("text-blue-600","border-blue-600")),(s=document.getElementById(`tab-content-${e}`))==null||s.classList.remove("hidden");const a=document.getElementById("dashboard-common-filter");a&&a.classList.toggle("hidden",!t.has(e))}async function Ha(e,t,n,a){const[s,r]=await Promise.all([T.from("master_data").upsert({key:n,data:a},{onConflict:"key"}),T.from("dashboard_settings").upsert({key:e,value:t},{onConflict:"key"})]);if(s.error&&r.error)throw s.error;s.error&&console.warn("master_data upsert warning:",s.error),r.error&&console.warn("dashboard_settings upsert warning:",r.error)}function xn(e,t=""){const n=document.getElementById("settings-db-sync-status");n&&(e?(n.textContent=`✅ ${t||"DB (Supabase) と同期済みです（LocalStorageによる上書きは無効化）"}`,n.className="text-xs font-bold mb-3 text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded"):(n.textContent=`⚠️ ${t||"DBに設定が未登録のため初期値・ローカルキャッシュを表示中（「設定を保存」でDB同期できます）"}`,n.className="text-xs font-bold mb-3 text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded"))}async function Ta(e,t=1e3){const n=e();if(typeof(n==null?void 0:n.range)!="function")return await n;const a=[];let s=0;for(;;){const{data:r,error:o}=await e().range(s,s+t-1);if(o)return{data:null,error:o};const i=Array.isArray(r)?r:[];if(a.push(...i),i.length<t)break;s+=t}return{data:a,error:null}}async function Ya(){z("成績データを読み込み中...");try{const[{data:e,error:t},{data:n,error:a},{data:s,error:r},{data:o,error:i},{data:d},{data:l},{data:u,error:c}]=await Promise.all([Ta(()=>T.from("games").select("*").order("date",{ascending:!0}).order("id",{ascending:!0})),Ta(()=>T.from("batter_stats").select("*").order("game_id",{ascending:!0}).order("player_id",{ascending:!0})),Ta(()=>T.from("pitcher_stats").select("*").order("game_id",{ascending:!0}).order("player_id",{ascending:!0})),Ta(()=>T.from("players").select("*").order("id",{ascending:!0})),T.from("dashboard_settings").select("*"),T.from("master_data").select("key, data").in("key",["DASHBOARD_DEFAULT_FILTER","DASHBOARD_HOME_TEAMS","DASHBOARD_REGULATION_PA"]),Ta(()=>T.from("master_data").select("key, data").like("key","SCORER_GAME_DETAIL_%").order("key",{ascending:!0}))]);if(t)throw t;if(a)throw a;if(r)throw r;if(i)throw i;c&&console.warn("detailRowsData fetch warning:",c),jt=e||[],rn=n||[],bn=s||[],$t=o||[],Zt=(u||[]).map(C=>C==null?void 0:C.data).filter(C=>C&&(C.gid!==void 0||C.cd)).sort((C,D)=>String(D.date||"").localeCompare(String(C.date||""))||(D.gid||0)-(C.gid||0));let m=["ありんこアントス@A軍"],f={from:"",to:"",teamRegex:"",category:"",outcome:"all",firstScore:"all"},b=2,h=!1,g=!1,p=!1,y=-1,x=-1,v=-1;const L=C=>{if(typeof C=="string")try{return JSON.parse(C)}catch{return null}return C};if(Array.isArray(d)){const C=d.find(B=>B.key==="homeTeamNames"),D=L(C==null?void 0:C.value);Array.isArray(D)&&D.length>0&&(m=D,h=!0,y=0);const N=d.find(B=>B.key==="defaultFilterDate"),O=L(N==null?void 0:N.value);O&&typeof O=="object"&&(f={from:O.from||"",to:O.to||"",teamRegex:O.teamRegex||"",category:O.category||"",outcome:O.outcome||"all",firstScore:O.firstScore||"all"},g=!0,x=Number(O._updatedAt||0));const A=d.find(B=>B.key==="regulationPaMultiplier"),k=L(A==null?void 0:A.value);if(k!=null){const B=typeof k=="object"?k.multiplier:k;Number.isFinite(parseFloat(B))&&parseFloat(B)>0&&(b=ca(B),p=!0,v=typeof k=="object"?Number(k._updatedAt||0):0)}}if(Array.isArray(l)){const C=l.find(B=>B.key==="DASHBOARD_HOME_TEAMS"),D=L(C==null?void 0:C.data);if(D){const B=Array.isArray(D)?D:Array.isArray(D.teams)?D.teams:null,M=Number(D._updatedAt||1);B&&B.length>0&&(!h||M>=y)&&(m=B,h=!0,y=M)}const N=l.find(B=>B.key==="DASHBOARD_DEFAULT_FILTER"),O=L(N==null?void 0:N.data);if(O&&typeof O=="object"){const B=Number(O._updatedAt||1);(!g||B>=x)&&(f={from:O.from||"",to:O.to||"",teamRegex:O.teamRegex||"",category:O.category||"",outcome:O.outcome||"all",firstScore:O.firstScore||"all"},g=!0,x=B)}const A=l.find(B=>B.key==="DASHBOARD_REGULATION_PA"),k=L(A==null?void 0:A.data);if(k!=null){const B=typeof k=="object"?k.multiplier:k,M=typeof k=="object"?Number(k._updatedAt||1):1;Number.isFinite(parseFloat(B))&&parseFloat(B)>0&&(!p||M>=v)&&(b=ca(B),p=!0,v=M)}}if(h)localStorage.setItem("ants_homeTeamNames",JSON.stringify(m));else{const C=localStorage.getItem("ants_homeTeamNames");if(C)try{const D=JSON.parse(C);Array.isArray(D)&&D.length>0&&(m=D)}catch{}}if(g)localStorage.setItem("ants_defaultFilterDate",JSON.stringify(f));else{const C=localStorage.getItem("ants_defaultFilterDate");if(C)try{const D=JSON.parse(C);f={from:D.from||"",to:D.to||"",teamRegex:D.teamRegex||"",category:D.category||"",outcome:D.outcome||"all",firstScore:D.firstScore||"all"}}catch{}}if(p)localStorage.setItem("ants_regulationPaMultiplier",String(b));else{const C=localStorage.getItem("ants_regulationPaMultiplier");C&&Number.isFinite(parseFloat(C))&&parseFloat(C)>0&&(b=ca(C))}xn(g||h||p),be.homeTeamNames=m,be.defaultFilterDate=f,be.regulationPaMultiplier=b,Fr();const w=document.getElementById("setting-default-date-from"),S=document.getElementById("setting-default-date-to"),I=document.getElementById("setting-default-team-regex"),E=document.getElementById("setting-default-category"),_=document.getElementById("setting-default-outcome"),$=document.getElementById("setting-default-first-score"),P=document.getElementById("setting-regulation-pa-multiplier");w&&(w.value=be.defaultFilterDate.from||""),S&&(S.value=be.defaultFilterDate.to||""),I&&(I.value=be.defaultFilterDate.teamRegex||""),E&&(E.value=be.defaultFilterDate.category||""),_&&(_.value=be.defaultFilterDate.outcome||"all"),$&&($.value=be.defaultFilterDate.firstScore||"all"),P&&(P.value=String(be.regulationPaMultiplier)),fo?dn():(document.getElementById("btn-clear-dashboard-filter").click(),fo=!0),ti(),Gd()}catch(e){console.error(e),alert("成績データの取得に失敗しました: "+e.message)}finally{W()}}function It(e){if(!e)return!1;const t=e.trim();if(t==="ありんこ"||t==="アントス")return!1;const n=r=>{const o=String(r||"").replace(/\[([^\]]+)\]/g,"@$1").trim(),i=o.indexOf("@");return i===-1?{base:o,squad:""}:{base:o.slice(0,i).trim(),squad:o.slice(i+1).trim()}},a=n(t),s=be.homeTeamNames.map(r=>r?{raw:r.trim(),...n(r)}:null).filter(Boolean);return s.some(r=>{if(t===r.raw)return!0;try{if(new RegExp(`^${r.raw}$`,"i").test(t))return!0}catch{}return!r.base||!a.base||!(a.base.toLowerCase()===r.base.toLowerCase()||a.base.includes(r.base)||r.base.includes(a.base))?!1:r.squad?a.squad.toLowerCase()===r.squad.toLowerCase():s.some(d=>d.squad&&d.base.toLowerCase()===r.base.toLowerCase())?!a.squad:!0})}function Mr(e){const t=It(e.team_first);let n=0,a=0;if(e.score&&typeof e.score=="string"){const o=e.score.match(/\d+/g);if(o&&o.length>=2){const i=parseInt(o[0],10),d=parseInt(o[1],10);return t?(n=i,a=d):(n=d,a=i),{tr:n,or:a,isAntsFirst:t}}}const s=parseInt(e.runs_first??e.score_first??0,10)||0,r=parseInt(e.runs_second??e.score_second??0,10)||0;return t?(n=s,a=r):(n=r,a=s),{tr:n,or:a,isAntsFirst:t}}function $d(e){const t=It(e.team_first);if(e.first_score_team)return It(e.first_score_team)?"scored":"conceded";if(e.first_scored!==void 0&&e.first_scored!==null){if(e.first_scored==="home"||e.first_scored===!0||e.first_scored===1)return"scored";if(e.first_scored==="opp"||e.first_scored===!1||e.first_scored===0)return"conceded"}const n=e.inning_scores||e.score_detail||e.innings;if(n&&typeof n=="string"&&n.includes("|")){const[r,o]=n.split("|"),i=r.split(/[,-]/).map(u=>parseInt(u.trim(),10)||0),d=o.split(/[,-]/).map(u=>parseInt(u.trim(),10)||0),l=Math.max(i.length,d.length);for(let u=0;u<l;u++){const c=i[u]||0,m=d[u]||0;if(c>0&&m===0)return t?"scored":"conceded";if(m>0&&c===0)return t?"conceded":"scored";if(c>0&&m>0)return t?"scored":"conceded"}}const{tr:a,or:s}=Mr(e);return a===0&&s===0?"unknown":a>0&&s===0?"scored":s>0&&a===0?"conceded":t?a>0?"scored":"conceded":s>0?"conceded":"scored"}function At(e){if(!e)return"";const t=String(e).split("T")[0].replace(/\//g,"-").split("-");if(t.length===3){const n=parseInt(t[0],10),a=parseInt(t[1],10),s=parseInt(t[2],10);if(!isNaN(n)&&!isNaN(a)&&!isNaN(s))return`${n}-${String(a).padStart(2,"0")}-${String(s).padStart(2,"0")}`}return""}function $n(e){return String(e||"").replace(/髙/g,"高").replace(/[\s　]+/g,"").trim()}let Gt={games:[],bStats:[],pStats:[]};function dn(){var f,b;const e=document.getElementById("db-filter-date-from").value,t=document.getElementById("db-filter-date-to").value,n=document.getElementById("db-filter-team-regex").value,a=document.getElementById("db-filter-category").value,s=((f=document.getElementById("db-filter-outcome"))==null?void 0:f.value)||"all",r=((b=document.getElementById("db-filter-first-score"))==null?void 0:b.value)||"all";let o=null;if(n)try{o=new RegExp(n,"i")}catch{}const i=a?a.split(/[,、]/).map(h=>h.trim()).filter(h=>h):[],d=jt.filter(h=>{const g=(h.team_first||"").trim(),p=(h.team_second||"").trim(),y=(h.title||"")+(h.category||"");if(g==="ありんこ"||g==="アントス"||p==="ありんこ"||p==="アントス"||y.includes("紅白")||g.includes("紅白")||p.includes("紅白"))return!1;const x=It(h.team_first),v=It(h.team_second);if(x&&v||!x&&!v)return!1;const L=At(h.date);if((e||t)&&!L||e&&L<e||t&&L>t||i.length>0&&!i.some(w=>(h.title||"").includes(w)||(h.category||"").includes(w)))return!1;if(o){const w=x?p:g;if(!o.test(w))return!1}if(s!=="all"){const{tr:w,or:S}=Mr(h);if(s==="win"&&w<=S||s==="loss"&&w>=S||s==="draw"&&w!==S)return!1}if(r!=="all"){const w=$d(h);if(r==="scored"&&w!=="scored"||r==="conceded"&&w!=="conceded")return!1}return!0}),l=new Set(d.map(h=>h.id)),u=rn.filter(h=>l.has(h.game_id)),c=bn.filter(h=>l.has(h.game_id)),m=Sd(d);Gt={games:d,bStats:u,pStats:c,fStats:m},fr("all"),kd(d,u,c),Or(),Rr(),ia(),zn(!0)}function Id(e,t,n){const a=String((e==null?void 0:e.cd)||"").split("=");let s=0,r=0;for(const o of a)/^I([tb])(\d+)$/.test(o)?s=o[1]==="t"?0:1:/^(Ep|Kp)/.test(o)&&(s===0?n:t)&&r++;return r}function Sd(e){const t=Zt.length>0?Zt:Ut;if(!Array.isArray(t)||t.length===0||!Array.isArray(e)||e.length===0)return[];const n=new Map,a=new Map;t.forEach(i=>{if(!i)return;i.gid!==void 0&&i.gid!==null&&n.set(String(i.gid),i);const d=`${At(i.date)}__${(i.tn||"").trim()}__${(i.bn||"").trim()}`;a.has(d)||a.set(d,i)});const s=new Map,r=new Map;($t||[]).forEach(i=>{s.set(String(i.id),i);const d=$n(i.name);d&&!r.has(d)&&r.set(d,i)});const o=[];return e.forEach(i=>{const d=`${At(i.date)}__${(i.team_first||"").trim()}__${(i.team_second||"").trim()}`,l=n.get(String(i.id))||a.get(d);if(!l)return;const u=Array.isArray(l.fld)?l.fld:[],c=Array.isArray(l.cat)?l.cat:[];if(u.length===0&&c.length===0)return;const m=It(l.tn||i.team_first),f=It(l.bn||i.team_second);let b=null;const h=it(l.te,[]);(m&&!f||!m&&f)&&Array.isArray(h)&&h.length>=2&&(b=m?h[0].id:h[1].id);const g=it(l.pl,[]),p=new Map;Array.isArray(g)&&g.forEach(w=>{const S=parseInt(w.id??w.pid,10);!isNaN(S)&&S>0&&p.set(S,Es(w))});const y=w=>{const S=parseInt(w,10),I=s.get(String(S));if(I)return{id:I.id,name:I.name};const E=p.get(S)||"",_=E?r.get($n(E)):null;return _?{id:_.id,name:_.name}:{id:S,name:E||"不明"}},x=new Map,v=w=>{const S=y(w),I=String(S.id);return x.has(I)||x.set(I,{player_id:S.id,player_name:S.name,game_id:i.id,po:0,assists:0,errors:0,chances:0,dp:0,pb:0,positions:new Set}),x.get(I)},L=new Set;if(u.forEach(w=>{if(b!=null&&w.tid!=null&&String(w.tid)!==String(b))return;const S=parseInt(w.pid,10);if(isNaN(S)||S<=0||!Array.isArray(w.st))return;const I=v(S),E=parseInt(w.st[0],10),_=Qo[E]||"";_&&I.positions.add(_),E===1&&L.add(String(I.player_id)),I.po+=parseInt(w.st[2],10)||0,I.assists+=parseInt(w.st[3],10)||0,I.errors+=parseInt(w.st[4],10)||0,I.dp+=parseInt(w.st[5],10)||0}),c.length>0)c.forEach(w=>{if(b!=null&&w.tid!=null&&String(w.tid)!==String(b))return;const S=parseInt(w.pid,10);if(isNaN(S)||S<=0||!Array.isArray(w.st))return;const I=v(S);I.positions.add("キャッチャー"),I.pb+=parseInt(w.st[0],10)||0});else if(L.size===1&&l.cd){const w=Array.from(L)[0],S=x.get(w);S&&(S.pb+=Id(l,m,f))}x.forEach(w=>{w.chances=w.po+w.assists+w.errors,w.positions=Array.from(w.positions),o.push(w)})}),o}function Jo(e,t){return e?t==="pitcher"?(e.outs||0)>0||(e.batters_faced||0)>0:t==="fielder"?(e.chances||0)>0||(e.pb||0)>0||(e.dp||0)>0||Array.isArray(e.positions)&&e.positions.length>0:(e.plate_appearances||0)>0||(e.at_bats||0)>0:!1}function pr(e){const t=e==="pitcher"?Gt.pStats:e==="fielder"?Gt.fStats:Gt.bStats,n=new Set,a=new Map;(t||[]).forEach(o=>{Jo(o,e)&&(n.add(String(o.player_id)),o.player_name&&a.set(String(o.player_id),o.player_name))});const s=new Map(($t||[]).map(o=>[String(o.id),o])),r=Array.from(n).map(o=>s.get(o)||{id:o,name:a.get(o)||"不明"}).sort((o,i)=>o.name.localeCompare(i.name));return{activeIds:n,players:r}}function fr(e="all"){var t,n;if(e==="all"||e==="ps"){const a=document.getElementById("ps-player");if(a){const s=((t=document.getElementById("ps-role"))==null?void 0:t.value)||"batter",{activeIds:r,players:o}=pr(s),i=a.value;a.innerHTML=o.map(d=>`<option value="${d.id}">${X(d.name)}</option>`).join(""),i&&r.has(String(i))&&(a.value=i)}}if(e==="all"||e==="comp"){const a=document.getElementById("comp-players-list");if(a){const s=((n=document.getElementById("comp-role"))==null?void 0:n.value)||"batter",{players:r}=pr(s),o=new Set(Array.from(document.querySelectorAll(".comp-player-cb:checked")).map(i=>i.value));a.innerHTML=r.length===0?'<div class="col-span-full text-xs text-gray-400">対象条件に出場した選手データがありません</div>':r.map(i=>`<label class="flex items-center space-x-1 cursor-pointer"><input type="checkbox" value="${i.id}" class="comp-player-cb rounded text-blue-600" ${o.has(String(i.id))?"checked":""}><span>${X(i.name)}</span></label>`).join("")}}}function kd(e,t,n){document.getElementById("summary-games").textContent=e.length;const a=t.reduce((u,c)=>u+(c.at_bats||0),0),s=t.reduce((u,c)=>u+(c.hits||0),0),r=a>0?(s/a).toFixed(3).replace(/^0/,""):".000";document.getElementById("summary-avg").textContent=r;const o=t.reduce((u,c)=>u+(c.runs||0),0);document.getElementById("summary-runs").textContent=o;const i=n.reduce((u,c)=>u+(c.earned_runs||0),0),d=n.reduce((u,c)=>u+(c.outs||0),0),l=d>0?(i*7/(d/3)).toFixed(2):"0.00";document.getElementById("summary-era").textContent=l,Ld(e,t,n)}let go=!1;function Ka(){return go||window.Chart?Promise.resolve():new Promise((e,t)=>{const n=document.createElement("script");n.src="https://cdn.jsdelivr.net/npm/chart.js",n.onload=()=>{go=!0,e()},n.onerror=t,document.head.appendChild(n)})}async function Ld(e,t,n){await Ka(),Object.values(Aa).forEach(I=>I.destroy()),Aa={};const a={};e.forEach(I=>{const E=I.date?I.date.split("T")[0]:"";if(!E)return;const _=E.substring(0,7);a[_]||(a[_]={atBats:0,hits:0,runs:0,strikeOuts:0,hitsAllowed:0,walksAllowed:0,strikes:0,pitchCount:0,earnedRuns:0,outs:0})}),t.forEach(I=>{const E=e.find($=>$.id===I.game_id);if(!E||!E.date)return;const _=E.date.split("T")[0].substring(0,7);a[_]&&(a[_].atBats+=I.at_bats||0,a[_].hits+=I.hits||0,a[_].runs+=I.runs||0)}),n.forEach(I=>{const E=e.find($=>$.id===I.game_id);if(!E||!E.date)return;const _=E.date.split("T")[0].substring(0,7);a[_]&&(a[_].strikeOuts+=I.strike_outs||0,a[_].hitsAllowed+=I.hits_allowed||0,a[_].walksAllowed+=I.walks_allowed||0,a[_].strikes+=I.strikes||0,a[_].pitchCount+=I.pitch_count||0,a[_].earnedRuns+=I.earned_runs||0,a[_].outs+=I.outs||0)});const s=Object.keys(a).sort();let r=0,o=0,i=0,d=0;const l=[],u=[],c=[],m=[],f=[],b=[],h=[],g=[];s.forEach(I=>{r+=a[I].atBats,o+=a[I].hits,l.push(r>0?o/r:0),u.push(a[I].runs),c.push(a[I].strikeOuts),m.push(a[I].hitsAllowed),f.push(a[I].walksAllowed),b.push(a[I].pitchCount>0?(a[I].strikes/a[I].pitchCount*100).toFixed(1):0);const E=a[I].earnedRuns,$=a[I].outs/3;g.push($>0?E*7/$:0),i+=a[I].earnedRuns,d+=a[I].outs;const P=d/3;h.push(P>0?i*7/P:0)}),Aa.batting=new window.Chart(document.getElementById("chart-batting-monthly").getContext("2d"),{type:"bar",data:{labels:s,datasets:[{label:"月間得点",type:"bar",data:u,backgroundColor:"rgba(75, 192, 192, 0.6)",yAxisID:"y"},{label:"累積打率",type:"line",data:l,borderColor:"rgba(255, 99, 132, 1)",yAxisID:"y1"}]},options:{responsive:!0,scales:{y:{position:"left",beginAtZero:!0},y1:{position:"right",beginAtZero:!0,min:0,max:1}}}}),Aa.pitching=new window.Chart(document.getElementById("chart-pitching-monthly").getContext("2d"),{type:"bar",data:{labels:s,datasets:[{label:"奪三振",data:c,backgroundColor:"rgba(54, 162, 235, 0.6)"},{label:"被安打",data:m,backgroundColor:"rgba(255, 159, 64, 0.6)"},{label:"与四死球",data:f,backgroundColor:"rgba(255, 205, 86, 0.6)"},{label:"S率(%)",type:"line",data:b,borderColor:"rgba(153, 102, 255, 1)",yAxisID:"y1"},{label:"累積防御率",type:"line",data:h,borderColor:"rgba(255, 99, 132, 1)",yAxisID:"y2"},{label:"月別防御率",type:"line",data:g,borderColor:"rgba(75, 192, 192, 1)",borderDash:[5,5],yAxisID:"y2"}]},options:{responsive:!0,scales:{y:{position:"left",beginAtZero:!0},y1:{position:"right",beginAtZero:!0,min:0,max:100,grid:{drawOnChartArea:!1}},y2:{position:"right",beginAtZero:!0,grid:{drawOnChartArea:!1}}}}});const p=[],y=[],x=[],v=[],L=[];let w=0,S=0;e.forEach((I,E)=>{const _=I.date?I.date.split("T")[0]:"",{tr:$,or:P,isAntsFirst:C}=Mr(I),D=C?I.team_first:I.team_second,N=C?I.team_second:I.team_first,O=I.title||I.category||"試合";L.push({date:_,title:O,myTeam:D||"自チーム",oppTeam:N||"相手チーム",tr:$,or:P,isAntsFirst:C}),y.push($),x.push(-P),$>P&&w++,S++,v.push(S>0?(w/S*100).toFixed(1):0),p.push([_?_.substring(5):`G${E+1}`,N||""])}),Aa.games=new window.Chart(document.getElementById("chart-games-wl").getContext("2d"),{type:"bar",data:{labels:p,datasets:[{label:"得点",data:y,backgroundColor:"rgba(75, 192, 192, 0.8)"},{label:"失点",data:x,backgroundColor:"rgba(255, 99, 132, 0.8)"},{label:"累積勝率(%)",type:"line",data:v,borderColor:"rgba(255, 205, 86, 1)",yAxisID:"y1"}]},options:{responsive:!0,plugins:{tooltip:{callbacks:{title:function(I){if(!I.length)return"";const E=I[0].dataIndex,_=L[E];return _?`${_.date} 【${_.title}】
${_.myTeam} vs ${_.oppTeam}`:""},label:function(I){const E=I.dataIndex,_=L[E],$=I.dataset.label||"";return $==="得点"?`得点 (${(_==null?void 0:_.myTeam)||"自チーム"}): ${I.raw} 点`:$==="失点"?`失点 (${(_==null?void 0:_.oppTeam)||"相手チーム"}): ${Math.abs(I.raw)} 点`:$==="累積勝率(%)"?`累積勝率: ${I.raw} %`:`${$}: ${I.raw}`}}}},scales:{x:{stacked:!0,ticks:{font:{size:10}}},y:{stacked:!0,position:"left"},y1:{position:"right",beginAtZero:!0,min:0,max:100}}}})}function vs(e){let t=0,n=0,a=0,s=0,r=0,o=0,i=0,d=0,l=0,u=0,c=0,m=0,f=0,b=0,h=0;e.forEach(_=>{const $=_.plate_appearances||0,P=_.at_bats||0,C=_.hits||0,D=_.doubles||0,N=_.triples||0,O=_.home_runs||0,A=_.walks||0,k=_.hit_by_pitch||0,B=_.strike_outs||_.strikeouts||0,M=_.sacrifice_flies||_.sac_flies||0,q=_.sacrifice_hits||_.sac_bunts||0,J=_.runs_batted_in||0,U=_.runs||0,Y=_.stolen_bases||0;t+=$,n+=P,a+=C,m+=D,f+=N,c+=O,d+=A,l+=k,u+=B,b+=M,h+=q,r+=J,o+=U,i+=Y;const K=(_.singles!==void 0?_.singles:Math.max(0,C-D-N-O))*1+D*2+N*3+O*4,j=K>0?K:_.total_bases||0;s+=j});const g=n>0?a/n:0,p=Math.round(g*1e3)/1e3,y=n+d+l+b,x=y>0?(a+d+l)/y:t>0?(a+d+l)/t:0,v=Math.round(x*1e3)/1e3,L=n>0?s/n:0,w=Math.round(L*1e3)/1e3,S=Math.round((v+w)*1e3)/1e3,I=a+d+l,E=I>0?o/I:0;return{pa:t,ab:n,h:a,doubles:m,triples:f,hr:c,tb:s,sf:b,sh:h,bb:d,hbp:l,rbi:r,r:o,sb:i,so:u,ob:I,avg:p,obp:v,slg:w,ops:S,runRate:E,avgStr:p.toFixed(3).replace(/^0/,""),obpStr:v.toFixed(3).replace(/^0/,""),slgStr:w.toFixed(3).replace(/^0/,""),opsStr:S.toFixed(3),runRateStr:I>0?(E*100).toFixed(1)+"%":"0.0%",bbRate:t>0?(d+l)/t:0,soRate:t>0?u/t:0}}function ws(e){let t=0,n=0,a=0,s=0,r=0,o=0,i=0,d=0,l=0,u=0;e.forEach(g=>{t+=g.outs||0,n+=g.earned_runs||0,a+=g.hits_allowed||0,s+=(g.walks_allowed||0)+(g.hit_batters||0),r+=g.strike_outs||0,o+=g.batters_faced||0,i+=g.pitch_count||0,d+=g.strikes||0,l+=g.wins||0,u+=g.losses||0});const c=t/3,m=c>0?n*7/c:0,f=c>0?(a+s)/c:0,b=c>0?r*7/c:0,h=c>0?s*7/c:0;return{outs:t,er:n,h:a,bb:s,so:r,bf:o,pc:i,st:d,wins:l,losses:u,era:m,whip:f,k7:b,bb7:h,eraStr:m.toFixed(2),whipStr:f.toFixed(2),k7Str:b.toFixed(2),bb7Str:h.toFixed(2),kRate:o>0?r/o:0,bbRate:o>0?s/o:0,kbb:s>0?r/s:r>0?99.9:0,sRate:i>0?d/i:0}}function Pr(e){let t=0,n=0,a=0,s=0,r=0,o=0;const i=new Set;(e||[]).forEach(f=>{o++,t+=f.po||0,n+=f.assists||0,a+=f.errors||0,s+=f.pb||0,r+=f.dp||0,Array.isArray(f.positions)&&f.positions.forEach(b=>i.add(b))});const d=t+n+a,l=d>0?(t+n)/d:0,u=d>0?Math.round(l*1e3)/1e3:-1,c=d>0?Math.round(l*1e3)/1e3:0,m=d>0?c.toFixed(3).replace(/^0/,""):"-";return{games:o,chances:d,po:t,a:n,e:a,pb:s,dp:r,positionsText:Array.from(i).join("・")||"-",fpct:u,fpctVal:c,fpctStr:m}}function ba(e,t){return e==="pitcher"?ws(t):e==="fielder"?Pr(t):vs(t)}async function Rr(){var d,l,u,c,m,f;await Ka();const e=((d=document.getElementById("ps-mode"))==null?void 0:d.value)||"single",t=(l=document.getElementById("ps-player"))==null?void 0:l.value,n=((u=document.getElementById("ps-role"))==null?void 0:u.value)||"batter",a=((c=document.getElementById("ps-limit-games"))==null?void 0:c.value)||"5",s=((m=document.getElementById("ps-ma-unit"))==null?void 0:m.value)||"ab",r=parseInt(((f=document.getElementById("ps-ma-window"))==null?void 0:f.value)||"10",10),o=document.getElementById("ps-single-container"),i=document.getElementById("ps-all-container");if(e==="single")if(o==null||o.classList.remove("hidden"),i==null||i.classList.add("hidden"),t)Bd(t,n,a,s,r);else{const b=document.getElementById("ps-highlight-cards");b&&(b.innerHTML=""),gt.rawGraph&&(gt.rawGraph.destroy(),gt.rawGraph=null),gt.maGraph&&(gt.maGraph.destroy(),gt.maGraph=null);const h=document.getElementById("ps-game-count-label");h&&(h.textContent="対象全 0 試合");const g=document.getElementById("ps-game-tbody");g&&(g.innerHTML='<tr><td colspan="19" class="p-4 text-center text-gray-500">対象条件に出場した選手データがありません</td></tr>')}else o==null||o.classList.add("hidden"),i==null||i.classList.remove("hidden"),Nd(n,a,s,r)}function Yo(e,t){const{games:n,bStats:a,pStats:s,fStats:r}=Gt;return(t==="batter"?a:t==="pitcher"?s:r||[]).filter(d=>d.player_id==e&&Jo(d,t)).map(d=>{const l=n.find(u=>u.id===d.game_id);return{date:At(l==null?void 0:l.date)||(l==null?void 0:l.date)||"",game:l,stats:d}}).filter(d=>d.date).sort((d,l)=>{var u,c;return d.date.localeCompare(l.date)||(((u=d.game)==null?void 0:u.id)||0)-(((c=l.game)==null?void 0:c.id)||0)})}function Bd(e,t,n,a,s){var c,m;const r=((c=$t.find(f=>f.id==e))==null?void 0:c.name)||((m=(Gt.fStats||[]).find(f=>f.player_id==e))==null?void 0:m.player_name)||"選手",o=Yo(e,t),i=ba(t,o.map(f=>f.stats));let d=[...o];if(n!=="all"){const f=parseInt(n,10);d.length>f&&(d=d.slice(d.length-f))}const l=ba(t,d.map(f=>f.stats));Ad(r,t,l,i,d);const u=Ko(d,t,a,s);Td(r,t,d),Dd(r,t,u,a,s),Cd(t,d)}function Ad(e,t,n,a,s){const r=document.getElementById("ps-highlight-cards");if(r){if(t==="batter"){const o=n.avg-a.avg,i=(o>=0?"+":"")+o.toFixed(3).replace(/^0/,""),d=o>=.03,l=o<=-.05,u=d?"🔥 好調":l?"❄️ 不調":"⚖️ 安定",c=d?"bg-red-100 text-red-700 border-red-200":l?"bg-blue-100 text-blue-700 border-blue-200":"bg-gray-100 text-gray-700 border-gray-200";let m=0;for(let f=s.length-1;f>=0;f--){const b=s[f].stats.hits||0,h=s[f].stats.at_bats||0;if(b>0)m++;else if(h>0)break}r.innerHTML=`
            <div class="bg-white p-3 rounded-lg shadow border border-gray-100">
                <div class="text-xs text-gray-500 font-bold mb-1 flex justify-between items-center">
                    <span>直近打率 vs 通算</span>
                    <span class="text-[10px] px-1.5 py-0.5 rounded border ${c}">${u}</span>
                </div>
                <div class="text-2xl font-black text-blue-600">${n.avgStr}</div>
                <div class="text-xs ${o>=0?"text-red-500":"text-blue-500"} font-bold mt-0.5">
                    通算 (${a.avgStr}) 比: ${i}
                </div>
            </div>
            <div class="bg-white p-3 rounded-lg shadow border border-gray-100">
                <div class="text-xs text-gray-500 font-bold mb-1">直近 OPS / 出塁率・長打率</div>
                <div class="text-2xl font-black text-purple-600">${n.opsStr}</div>
                <div class="text-xs text-gray-500 mt-0.5">出塁率: <span class="font-bold text-gray-800">${n.obpStr}</span> / 長打率: <span class="font-bold text-gray-800">${n.slgStr}</span></div>
            </div>
            <div class="bg-white p-3 rounded-lg shadow border border-gray-100">
                <div class="text-xs text-gray-500 font-bold mb-1">直近 生還率 (R/OB)</div>
                <div class="text-2xl font-black text-amber-600">${n.runRateStr}</div>
                <div class="text-xs text-gray-500 mt-0.5">出塁: <span class="font-bold text-gray-800">${n.ob}</span>回 / 得点: <span class="font-bold text-green-600">${n.r}</span></div>
            </div>
            <div class="bg-white p-3 rounded-lg shadow border border-gray-100">
                <div class="text-xs text-gray-500 font-bold mb-1">連続安打 / 打撃内訳</div>
                <div class="text-xl font-black text-gray-800">${m} <span class="text-xs font-normal text-gray-600">試合連続</span> (${n.h}H)</div>
                <div class="text-xs text-gray-500 mt-0.5">打点: <span class="font-bold text-gray-800">${n.rbi}</span> / HR: <span class="font-bold text-red-600">${n.hr}</span></div>
            </div>
        `}else{const o=n.era-a.era,i=(o<=0?"":"+")+o.toFixed(2);r.innerHTML=`
            <div class="bg-white p-3 rounded-lg shadow border border-gray-100">
                <div class="text-xs text-gray-500 font-bold mb-1">直近 防御率 vs 通算</div>
                <div class="text-2xl font-black text-red-600">${n.eraStr}</div>
                <div class="text-xs ${o<=0?"text-green-600":"text-red-500"} font-bold mt-0.5">
                    通算 (${a.eraStr}) 比: ${i}
                </div>
            </div>
            <div class="bg-white p-3 rounded-lg shadow border border-gray-100">
                <div class="text-xs text-gray-500 font-bold mb-1">直近 WHIP</div>
                <div class="text-2xl font-black text-blue-600">${n.whipStr}</div>
                <div class="text-xs text-gray-500 mt-0.5">被安打: ${n.h} / 与四死: ${n.bb}</div>
            </div>
            <div class="bg-white p-3 rounded-lg shadow border border-gray-100">
                <div class="text-xs text-gray-500 font-bold mb-1">直近 投球回・奪三振</div>
                <div class="text-xl font-black text-gray-800">${(n.outs/3).toFixed(1)} <span class="text-xs font-normal text-gray-500">回</span> ${n.so} <span class="text-xs font-normal text-gray-500">K</span></div>
                <div class="text-xs text-gray-500 mt-0.5">K/7: <span class="font-bold text-gray-800">${n.k7Str}</span></div>
            </div>
            <div class="bg-white p-3 rounded-lg shadow border border-gray-100">
                <div class="text-xs text-gray-500 font-bold mb-1">ストライク率</div>
                <div class="text-2xl font-black text-green-600">${(n.sRate*100).toFixed(1)}%</div>
                <div class="text-xs text-gray-500 mt-0.5">球数: ${n.pc} (S: ${n.st})</div>
            </div>
        `}if(t==="fielder"){const o=n.chances>0&&a.chances>0,i=o?n.fpctVal-a.fpctVal:0,d=o?(i>=0?"+":"")+i.toFixed(3).replace(/^0/,""):"-";r.innerHTML=`
            <div class="bg-white p-3 rounded-lg shadow border border-gray-100">
                <div class="text-xs text-gray-500 font-bold mb-1">直近 守備率 vs 通算</div>
                <div class="text-2xl font-black text-indigo-700">${n.fpctStr}</div>
                <div class="text-xs ${i>=0?"text-green-600":"text-red-500"} font-bold mt-0.5">
                    通算 (${a.fpctStr}) 比: ${d}
                </div>
            </div>
            <div class="bg-white p-3 rounded-lg shadow border border-gray-100">
                <div class="text-xs text-gray-500 font-bold mb-1">守備機会 / 刺殺・捕殺</div>
                <div class="text-2xl font-black text-gray-800">${n.chances} <span class="text-xs font-normal text-gray-500">機会</span></div>
                <div class="text-xs text-gray-500 mt-0.5">刺殺: <span class="font-bold text-gray-800">${n.po}</span> / 捕殺: <span class="font-bold text-gray-800">${n.a}</span></div>
            </div>
            <div class="bg-white p-3 rounded-lg shadow border border-gray-100">
                <div class="text-xs text-gray-500 font-bold mb-1">失策 / 捕逸</div>
                <div class="text-2xl font-black text-red-600">${n.e} <span class="text-xs font-normal text-gray-500">E</span> / <span class="text-amber-600">${n.pb}</span> <span class="text-xs font-normal text-gray-500">PB</span></div>
                <div class="text-xs text-gray-500 mt-0.5">併殺: <span class="font-bold text-gray-800">${n.dp}</span></div>
            </div>
            <div class="bg-white p-3 rounded-lg shadow border border-gray-100">
                <div class="text-xs text-gray-500 font-bold mb-1">守備試合 / 守備位置</div>
                <div class="text-2xl font-black text-blue-600">${n.games} <span class="text-xs font-normal text-gray-500">試合</span></div>
                <div class="text-xs text-gray-500 mt-0.5 truncate" title="${X(n.positionsText)}">${X(n.positionsText)}</div>
            </div>
        `}}}function Ko(e,t,n,a){var r,o,i,d,l,u;const s=[];if(e.length===0)return s;if(n==="game")for(let c=0;c<e.length;c++){const m=Math.max(0,c-a+1),f=e.slice(m,c+1),b=f.map(y=>y.stats),h=ba(t,b),g=e[c],p=It((r=g.game)==null?void 0:r.team_first)?(o=g.game)==null?void 0:o.team_second:(i=g.game)==null?void 0:i.team_first;s.push({label:`${g.date.substring(5)} vs ${p||""}`,date:g.date,windowSpan:`${m+1}〜${c+1}試合目 (${f.length}試合)`,calc:h,stats:b})}else for(let c=0;c<e.length;c++){let m=0;const f=[];for(let y=c;y>=0;y--){f.unshift(e[y]);const x=t==="batter"?e[y].stats.at_bats||0:t==="fielder"?e[y].stats.chances||0:1;if(m+=x,m>=a)break}const b=f.map(y=>y.stats),h=ba(t,b),g=e[c],p=It((d=g.game)==null?void 0:d.team_first)?(l=g.game)==null?void 0:l.team_second:(u=g.game)==null?void 0:u.team_first;s.push({label:`${g.date.substring(5)} vs ${p||""}`,date:g.date,windowSpan:t==="batter"?`直近 ${h.ab} 打数`:t==="fielder"?`直近 ${h.chances} 機会`:`直近 ${f.length} 登板`,calc:h,stats:b})}return s}function Td(e,t,n){gt.rawGraph&&gt.rawGraph.destroy();const a=document.getElementById("chart-ps-raw-stats");if(!a||n.length===0)return;const s=[],r=[];let o=[];n.forEach(i=>{var u,c,m;o.push(i.stats);const d=It((u=i.game)==null?void 0:u.team_first)?(c=i.game)==null?void 0:c.team_second:(m=i.game)==null?void 0:m.team_first;s.push(`${i.date.substring(5)} vs ${d||""}`);const l=ba(t,o);r.push(l)}),t==="batter"?gt.rawGraph=new window.Chart(a.getContext("2d"),{type:"line",data:{labels:s,datasets:[{label:"累積打率",data:r.map(i=>i.avg),borderColor:"#ef4444",backgroundColor:"#ef4444",tension:.2},{label:"累積出塁率",data:r.map(i=>i.obp),borderColor:"#3b82f6",backgroundColor:"#3b82f6",tension:.2},{label:"累積OPS",data:r.map(i=>i.ops),borderColor:"#8b5cf6",backgroundColor:"#8b5cf6",borderDash:[4,4],tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"top"}},scales:{y:{min:0,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}}):t==="pitcher"?gt.rawGraph=new window.Chart(a.getContext("2d"),{type:"line",data:{labels:s,datasets:[{label:"累積防御率",data:r.map(i=>i.era),borderColor:"#ef4444",backgroundColor:"#ef4444",tension:.2},{label:"累積WHIP",data:r.map(i=>i.whip),borderColor:"#3b82f6",backgroundColor:"#3b82f6",tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"top"}},scales:{y:{min:0,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}}):gt.rawGraph=new window.Chart(a.getContext("2d"),{type:"line",data:{labels:s,datasets:[{label:"累積守備率",data:r.map(i=>i.fpctVal),borderColor:"#4f46e5",backgroundColor:"#4f46e5",tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"top"}},scales:{y:{min:0,max:1,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}})}function Dd(e,t,n,a,s){const r=document.getElementById("ps-ma-graph-subtitle");if(r){const d=a==="ab"?t==="fielder"?"守備機会":"打数/登板":"試合";r.textContent=`(${e} - 直近${s}${d}移動平均)`}gt.maGraph&&gt.maGraph.destroy();const o=n.map(d=>d.label),i=document.getElementById("chart-ps-moving-avg");i&&(t==="batter"?gt.maGraph=new window.Chart(i.getContext("2d"),{type:"line",data:{labels:o,datasets:[{label:"移動平均 打率",data:n.map(d=>d.calc.avg),borderColor:"#ef4444",backgroundColor:"#ef4444",tension:.2},{label:"移動平均 出塁率",data:n.map(d=>d.calc.obp),borderColor:"#3b82f6",backgroundColor:"#3b82f6",tension:.2},{label:"移動平均 OPS",data:n.map(d=>d.calc.ops),borderColor:"#8b5cf6",backgroundColor:"#8b5cf6",borderDash:[4,4],tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"top"}},scales:{y:{min:0,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}}):t==="pitcher"?gt.maGraph=new window.Chart(i.getContext("2d"),{type:"line",data:{labels:o,datasets:[{label:"移動平均 防御率",data:n.map(d=>d.calc.era),borderColor:"#ef4444",backgroundColor:"#ef4444",tension:.2},{label:"移動平均 WHIP",data:n.map(d=>d.calc.whip),borderColor:"#3b82f6",backgroundColor:"#3b82f6",tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"top"}},scales:{y:{min:0,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}}):gt.maGraph=new window.Chart(i.getContext("2d"),{type:"line",data:{labels:o,datasets:[{label:"移動平均 守備率",data:n.map(d=>d.calc.fpctVal),borderColor:"#4f46e5",backgroundColor:"#4f46e5",tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"top"}},scales:{y:{min:0,max:1,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}}))}function Cd(e,t){const n=document.getElementById("ps-game-thead"),a=document.getElementById("ps-game-tbody"),s=document.getElementById("ps-game-count-label");if(!n||!a)return;s&&(s.textContent=`対象全 ${t.length} 試合（最新順）`);const r=[...t].reverse();e==="batter"?(n.innerHTML=`
            <tr>
                <th class="p-2 border">日付</th>
                <th class="p-2 border">相手チーム</th>
                <th class="p-2 border text-center">打席</th>
                <th class="p-2 border text-center">打数</th>
                <th class="p-2 border text-center font-bold text-green-600">安打</th>
                <th class="p-2 border text-center">1B</th>
                <th class="p-2 border text-center">2B</th>
                <th class="p-2 border text-center">3B</th>
                <th class="p-2 border text-center text-red-600">HR</th>
                <th class="p-2 border text-center">打点</th>
                <th class="p-2 border text-center">得点</th>
                <th class="p-2 border text-center">四球</th>
                <th class="p-2 border text-center">死球</th>
                <th class="p-2 border text-center">三振</th>
                <th class="p-2 border text-center">犠打/飛</th>
                <th class="p-2 border text-center">盗塁</th>
                <th class="p-2 border text-center">失策</th>
                <th class="p-2 border text-center font-bold text-red-600">打率</th>
                <th class="p-2 border text-center font-bold text-purple-600">OPS</th>
            </tr>
        `,a.innerHTML=r.map(o=>{var k,B,M,q,J;const i=o.stats,d=It((k=o.game)==null?void 0:k.team_first)?(B=o.game)==null?void 0:B.team_second:(M=o.game)==null?void 0:M.team_first,l=i.plate_appearances||0,u=i.at_bats||0,c=i.hits||0,m=i.doubles||0,f=i.triples||0,b=i.home_runs||0,h=i.singles!==void 0?i.singles:Math.max(0,c-m-f-b),g=i.runs_batted_in||0,p=i.runs||0,y=i.walks||0,x=i.hit_by_pitch||0,v=i.strikeouts||i.strike_outs||0,L=i.sacrifice_flies||i.sac_flies||0,w=(i.sacrifice_hits||i.sac_bunts||0)+L,S=i.stolen_bases||0,I=i.errors??(((J=(q=Gt.fStats)==null?void 0:q.find(U=>U.player_id==i.player_id&&U.game_id==i.game_id))==null?void 0:J.errors)||0),E=u>0?(c/u).toFixed(3).replace(/^0/,""):".000",_=u+y+x+L,$=_>0?(c+y+x)/_:l>0?(c+y+x)/l:0,P=Math.round($*1e3)/1e3;P.toFixed(3).replace(/^0/,"");const C=h+m*2+f*3+b*4,D=C>0?C:i.total_bases||0,N=u>0?D/u:0,O=Math.round(N*1e3)/1e3;O.toFixed(3).replace(/^0/,"");const A=(Math.round((P+O)*1e3)/1e3).toFixed(3);return`
                <tr class="hover:bg-gray-50">
                    <td class="p-2 border font-bold">${o.date}</td>
                    <td class="p-2 border">${d||"不明"}</td>
                    <td class="p-2 border text-center">${l}</td>
                    <td class="p-2 border text-center font-bold">${u}</td>
                    <td class="p-2 border text-center text-green-600 font-bold ${c>0?"bg-green-50":""}">${c}</td>
                    <td class="p-2 border text-center">${h}</td>
                    <td class="p-2 border text-center">${m}</td>
                    <td class="p-2 border text-center">${f}</td>
                    <td class="p-2 border text-center text-red-600 font-bold ${b>0?"bg-red-50":""}">${b}</td>
                    <td class="p-2 border text-center font-bold">${g}</td>
                    <td class="p-2 border text-center">${p}</td>
                    <td class="p-2 border text-center">${y}</td>
                    <td class="p-2 border text-center">${x}</td>
                    <td class="p-2 border text-center text-gray-500">${v}</td>
                    <td class="p-2 border text-center">${w}</td>
                    <td class="p-2 border text-center">${S}</td>
                    <td class="p-2 border text-center text-gray-500">${I}</td>
                    <td class="p-2 border text-center font-black text-red-600">${E}</td>
                    <td class="p-2 border text-center font-bold text-purple-700 bg-purple-50">${A}</td>
                </tr>
            `}).join("")):e==="pitcher"?(n.innerHTML=`
            <tr>
                <th class="p-2 border">日付</th>
                <th class="p-2 border">相手チーム</th>
                <th class="p-2 border text-center">投球回</th>
                <th class="p-2 border text-center">球数(S)</th>
                <th class="p-2 border text-center">被安打</th>
                <th class="p-2 border text-center">被HR</th>
                <th class="p-2 border text-center">与四球</th>
                <th class="p-2 border text-center">与死球</th>
                <th class="p-2 border text-center font-bold text-green-600">奪三振</th>
                <th class="p-2 border text-center text-red-600">失点</th>
                <th class="p-2 border text-center text-red-600">自責点</th>
                <th class="p-2 border text-center font-bold text-red-600">防御率</th>
                <th class="p-2 border text-center font-bold text-blue-600">WHIP</th>
            </tr>
        `,a.innerHTML=r.map(o=>{var S,I,E;const i=o.stats,d=It((S=o.game)==null?void 0:S.team_first)?(I=o.game)==null?void 0:I.team_second:(E=o.game)==null?void 0:E.team_first,l=i.outs||0,u=`${Math.floor(l/3)}${l%3!==0?"."+l%3:""}`,c=i.pitch_count||0,m=i.strikes||0,f=i.hits_allowed||0,b=i.home_runs_allowed||0,h=i.walks_allowed||0,g=i.hit_batters||0,p=i.strike_outs||0,y=i.runs_allowed||0,x=i.earned_runs||0,v=l/3,L=v>0?(x*7/v).toFixed(2):"0.00",w=v>0?((f+h)/v).toFixed(2):"0.00";return`
                <tr class="hover:bg-gray-50">
                    <td class="p-2 border font-bold">${o.date}</td>
                    <td class="p-2 border">${d||"不明"}</td>
                    <td class="p-2 border text-center font-bold">${u}</td>
                    <td class="p-2 border text-center">${c} (${m})</td>
                    <td class="p-2 border text-center">${f}</td>
                    <td class="p-2 border text-center text-red-600">${b}</td>
                    <td class="p-2 border text-center">${h}</td>
                    <td class="p-2 border text-center">${g}</td>
                    <td class="p-2 border text-center text-green-600 font-bold">${p}</td>
                    <td class="p-2 border text-center text-red-600">${y}</td>
                    <td class="p-2 border text-center text-red-600 font-bold">${x}</td>
                    <td class="p-2 border text-center font-black text-red-600">${L}</td>
                    <td class="p-2 border text-center font-bold text-blue-600">${w}</td>
                </tr>
            `}).join("")):(n.innerHTML=`
            <tr>
                <th class="p-2 border">日付</th>
                <th class="p-2 border">相手チーム</th>
                <th class="p-2 border">守備位置</th>
                <th class="p-2 border text-center">守備機会</th>
                <th class="p-2 border text-center">刺殺</th>
                <th class="p-2 border text-center">捕殺</th>
                <th class="p-2 border text-center text-red-600">失策</th>
                <th class="p-2 border text-center text-amber-700">捕逸</th>
                <th class="p-2 border text-center">併殺</th>
                <th class="p-2 border text-center font-bold text-indigo-700">守備率</th>
            </tr>
        `,a.innerHTML=r.map(o=>{var u,c,m;const i=o.stats,d=It((u=o.game)==null?void 0:u.team_first)?(c=o.game)==null?void 0:c.team_second:(m=o.game)==null?void 0:m.team_first,l=Pr([i]);return`
                <tr class="hover:bg-gray-50">
                    <td class="p-2 border font-bold">${o.date}</td>
                    <td class="p-2 border">${X(d||"不明")}</td>
                    <td class="p-2 border text-xs">${X(l.positionsText)}</td>
                    <td class="p-2 border text-center font-bold">${l.chances}</td>
                    <td class="p-2 border text-center">${l.po}</td>
                    <td class="p-2 border text-center">${l.a}</td>
                    <td class="p-2 border text-center ${l.e>0?"text-red-600 font-bold bg-red-50":""}">${l.e}</td>
                    <td class="p-2 border text-center ${l.pb>0?"text-amber-700 font-bold bg-amber-50":""}">${l.pb}</td>
                    <td class="p-2 border text-center">${l.dp}</td>
                    <td class="p-2 border text-center font-black text-indigo-700 bg-indigo-50">${l.fpctStr}</td>
                </tr>
            `}).join(""))}function Nd(e,t,n,a){const s=document.getElementById("ps-all-title"),r=document.getElementById("ps-all-subtitle"),o=document.getElementById("ps-all-thead"),i=document.getElementById("ps-all-tbody");if(!o||!i)return;const d=t==="all"?"全試合":`直近 ${t} 試合`,l=e==="batter"?"打撃":e==="pitcher"?"投手":"守備",u=n==="ab"?e==="fielder"?"守備機会":"打数/登板":"試合";s&&(s.textContent=`👥 全選手成績一覧 (${l})`),r&&(r.textContent=`対象: ${d} / 移動平均: 直近${a}${u} (各列クリックでソート)`);const{players:c}=pr(e),m=c.map(h=>{const g=Yo(h.id,e);if(g.length===0)return null;let p=[...g];if(t!=="all"){const L=parseInt(t,10);p.length>L&&(p=p.slice(p.length-L))}const y=ba(e,p.map(L=>L.stats)),x=Ko(p,e,n,a),v=x.length>0?x[x.length-1].calc:y;return{player:h,name:h.name,gameCount:p.length,calcPeriod:y,latestMa:v,ab:y.ab,h:y.h,hr:y.hr,rbi:y.rbi,r:y.r,bb:(y.bb||0)+(y.hbp||0),avg:y.avg,obp:y.obp,slg:y.slg,ops:y.ops,runRate:y.runRate,maAvg:v.avg,maOps:v.ops,outs:y.outs,so:y.so,pBb:y.bb,wins:y.wins,losses:y.losses,era:y.era,whip:y.whip,maEra:v.era,maWhip:v.whip,chances:y.chances,po:y.po,a:y.a,e:y.e,pb:y.pb,dp:y.dp,fpct:y.fpct,maFpct:v.fpct}}).filter(Boolean),f=aa[e];m.sort((h,g)=>{let p=h[f.key],y=g[f.key];return p===void 0&&(p=0),y===void 0&&(y=0),typeof p=="string"?f.order==="asc"?p.localeCompare(y):y.localeCompare(p):f.order==="asc"?p-y:y-p});const b=h=>f.key===h?f.order==="asc"?" ▲":" ▼":"";e==="batter"?(o.innerHTML=`
            <tr>
                <th class="p-2 border cursor-pointer select-none hover:bg-gray-200" data-ps-sort="name">選手名<span>${b("name")}</span></th>
                <th class="p-2 border text-center cursor-pointer select-none hover:bg-gray-200" data-ps-sort="gameCount">試合数<span>${b("gameCount")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="ab">打数<span>${b("ab")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="h">安打<span>${b("h")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="hr">HR<span>${b("hr")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="rbi">打点<span>${b("rbi")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 text-green-700 font-bold" data-ps-sort="r">得点<span>${b("r")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 text-blue-700 font-bold" data-ps-sort="bb">四死球<span>${b("bb")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-red-600" data-ps-sort="avg">打率 (${d})<span>${b("avg")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-blue-600" data-ps-sort="obp">出塁率 (${d})<span>${b("obp")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-teal-600" data-ps-sort="slg">長打率 (${d})<span>${b("slg")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-purple-600" data-ps-sort="ops">OPS (${d})<span>${b("ops")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-amber-600" data-ps-sort="runRate">生還率 (R/OB)<span>${b("runRate")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-blue-600" data-ps-sort="maAvg">移動平均 打率<span>${b("maAvg")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-indigo-600" data-ps-sort="maOps">移動平均 OPS<span>${b("maOps")}</span></th>
            </tr>
        `,i.innerHTML=m.length===0?'<tr><td colspan="15" class="p-4 text-center text-gray-500">該当する選手データがありません</td></tr>':m.map(h=>`
            <tr class="hover:bg-gray-50">
                <td class="p-2 border font-bold text-gray-800">${X(h.player.name)}</td>
                <td class="p-2 border text-center">${h.gameCount}</td>
                <td class="p-2 border text-right font-semibold">${h.calcPeriod.ab}</td>
                <td class="p-2 border text-right text-green-600 font-bold">${h.calcPeriod.h}</td>
                <td class="p-2 border text-right">${h.calcPeriod.hr}</td>
                <td class="p-2 border text-right">${h.calcPeriod.rbi}</td>
                <td class="p-2 border text-right font-bold text-green-700">${h.calcPeriod.r}</td>
                <td class="p-2 border text-right font-bold text-blue-700">${h.calcPeriod.bb+h.calcPeriod.hbp}</td>
                <td class="p-2 border text-right font-black text-red-600">${h.calcPeriod.avgStr}</td>
                <td class="p-2 border text-right font-bold text-blue-600">${h.calcPeriod.obpStr}</td>
                <td class="p-2 border text-right font-bold text-teal-600">${h.calcPeriod.slgStr}</td>
                <td class="p-2 border text-right font-black text-purple-700 bg-purple-50">${h.calcPeriod.opsStr}</td>
                <td class="p-2 border text-right font-bold text-amber-600 bg-amber-50">${h.calcPeriod.runRateStr}</td>
                <td class="p-2 border text-right font-bold text-blue-600">${h.latestMa.avgStr}</td>
                <td class="p-2 border text-right font-bold text-indigo-600">${h.latestMa.opsStr}</td>
            </tr>
        `).join("")):e==="pitcher"?(o.innerHTML=`
            <tr>
                <th class="p-2 border cursor-pointer select-none hover:bg-gray-200" data-ps-sort="name">選手名<span>${b("name")}</span></th>
                <th class="p-2 border text-center cursor-pointer select-none hover:bg-gray-200" data-ps-sort="gameCount">登板数<span>${b("gameCount")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 text-green-700 font-bold" data-ps-sort="wins">勝利<span>${b("wins")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 text-red-600 font-bold" data-ps-sort="losses">敗戦<span>${b("losses")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="outs">投球回<span>${b("outs")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="so">奪三振<span>${b("so")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="pBb">与四死<span>${b("pBb")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-red-600" data-ps-sort="era">防御率 (${d})<span>${b("era")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-blue-600" data-ps-sort="whip">WHIP (${d})<span>${b("whip")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-red-500" data-ps-sort="maEra">移動平均 防御率<span>${b("maEra")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-blue-500" data-ps-sort="maWhip">移動平均 WHIP<span>${b("maWhip")}</span></th>
            </tr>
        `,i.innerHTML=m.length===0?'<tr><td colspan="11" class="p-4 text-center text-gray-500">該当する選手データがありません</td></tr>':m.map(h=>`
            <tr class="hover:bg-gray-50">
                <td class="p-2 border font-bold text-gray-800">${X(h.player.name)}</td>
                <td class="p-2 border text-center">${h.gameCount}</td>
                <td class="p-2 border text-right font-bold text-green-700">${h.calcPeriod.wins}</td>
                <td class="p-2 border text-right font-bold text-red-600">${h.calcPeriod.losses}</td>
                <td class="p-2 border text-right font-semibold">${(h.calcPeriod.outs/3).toFixed(1)}</td>
                <td class="p-2 border text-right text-green-600 font-bold">${h.calcPeriod.so}</td>
                <td class="p-2 border text-right">${h.calcPeriod.bb}</td>
                <td class="p-2 border text-right font-black text-red-600">${h.calcPeriod.eraStr}</td>
                <td class="p-2 border text-right font-black text-blue-600 bg-blue-50">${h.calcPeriod.whipStr}</td>
                <td class="p-2 border text-right font-bold text-red-500">${h.latestMa.eraStr}</td>
                <td class="p-2 border text-right font-bold text-blue-500">${h.latestMa.whipStr}</td>
            </tr>
        `).join("")):(o.innerHTML=`
            <tr>
                <th class="p-2 border cursor-pointer select-none hover:bg-gray-200" data-ps-sort="name">選手名<span>${b("name")}</span></th>
                <th class="p-2 border text-center cursor-pointer select-none hover:bg-gray-200" data-ps-sort="gameCount">試合数<span>${b("gameCount")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="chances">守備機会<span>${b("chances")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="po">刺殺<span>${b("po")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="a">捕殺<span>${b("a")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 text-red-600" data-ps-sort="e">失策<span>${b("e")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 text-amber-700" data-ps-sort="pb">捕逸<span>${b("pb")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="dp">併殺<span>${b("dp")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-indigo-700" data-ps-sort="fpct">守備率 (${d})<span>${b("fpct")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-indigo-500" data-ps-sort="maFpct">移動平均 守備率<span>${b("maFpct")}</span></th>
            </tr>
        `,i.innerHTML=m.length===0?'<tr><td colspan="10" class="p-4 text-center text-gray-500">該当する守備データがありません</td></tr>':m.map(h=>`
            <tr class="hover:bg-gray-50">
                <td class="p-2 border font-bold text-gray-800">${X(h.player.name)}</td>
                <td class="p-2 border text-center">${h.gameCount}</td>
                <td class="p-2 border text-right font-semibold">${h.calcPeriod.chances}</td>
                <td class="p-2 border text-right">${h.calcPeriod.po}</td>
                <td class="p-2 border text-right">${h.calcPeriod.a}</td>
                <td class="p-2 border text-right ${h.calcPeriod.e>0?"text-red-600 font-bold":""}">${h.calcPeriod.e}</td>
                <td class="p-2 border text-right ${h.calcPeriod.pb>0?"text-amber-700 font-bold":""}">${h.calcPeriod.pb}</td>
                <td class="p-2 border text-right">${h.calcPeriod.dp}</td>
                <td class="p-2 border text-right font-black text-indigo-700 bg-indigo-50">${h.calcPeriod.fpctStr}</td>
                <td class="p-2 border text-right font-bold text-indigo-500">${h.latestMa.fpctStr}</td>
            </tr>
        `).join("")),o.querySelectorAll("th[data-ps-sort]").forEach(h=>{h.addEventListener("click",()=>{const g=h.dataset.psSort;aa[e].key===g?aa[e].order=aa[e].order==="asc"?"desc":"asc":(aa[e].key=g,aa[e].order=g==="era"||g==="whip"||g==="maEra"||g==="maWhip"||g==="e"||g==="pb"||g==="name"?"asc":"desc"),Rr()})})}function Md(){var u,c,m,f,b,h;const e=((u=document.getElementById("ps-mode"))==null?void 0:u.value)||"single",t=((c=document.getElementById("ps-role"))==null?void 0:c.value)||"batter",n=(m=document.getElementById("ps-player"))==null?void 0:m.value,a=((f=$t.find(g=>g.id==n))==null?void 0:f.name)||"全選手";let s="\uFEFF",r=`ants_stats_${e}_${t}_${a}_${new Date().toISOString().substring(0,10)}.csv`,o=null;if(e==="single"?o=(b=document.querySelector("#ps-game-tbody"))==null?void 0:b.closest("table"):o=(h=document.querySelector("#ps-all-tbody"))==null?void 0:h.closest("table"),!o){alert("出力対象のテーブルが見つかりません。");return}Array.from(o.querySelectorAll("tr")).forEach(g=>{const y=Array.from(g.querySelectorAll("th, td")).map(x=>`"${x.textContent.trim().replace(/"/g,'""')}"`).join(",");s+=y+`
`});const d=new Blob([s],{type:"text/csv;charset=utf-8;"}),l=document.createElement("a");l.href=URL.createObjectURL(d),l.download=r,l.click(),URL.revokeObjectURL(l.href)}function Or(){const{games:e,bStats:t,pStats:n,fStats:a}=Gt,s=e?e.length:0,r=ca(be.regulationPaMultiplier),o=Math.round(s*r),i=document.getElementById("ranking-summary-info");i&&(i.textContent=`対象試合: ${s}試合 / 規定打席: ${o}打席 (試合数×${r})`);const d=document.getElementById("ranking-mode-note");d&&(d.textContent=xs?`※規定打席＝対象試合数×${r}打席（規定到達者を上位、規定未満を薄グレー網掛けで下段に表示）`:`※規定打席を考慮せず全打者を合算順位で表示中（規定打席＝対象試合数×${r}打席）`);const l={},u={},c={};t.forEach(m=>{l[m.player_id]||(l[m.player_id]=[]),l[m.player_id].push(m)}),n.forEach(m=>{u[m.player_id]||(u[m.player_id]=[]),u[m.player_id].push(m)}),(a||[]).forEach(m=>{c[m.player_id]||(c[m.player_id]=[]),c[m.player_id].push(m)}),ds.batter=Object.keys(l).map(m=>{var b;const f=vs(l[m]);return{name:((b=$t.find(h=>h.id==m))==null?void 0:b.name)||"不明",...f,meetsRegulation:f.pa>=o}}).filter(m=>m.pa>0),ds.pitcher=Object.keys(u).map(m=>{var f;return{name:((f=$t.find(b=>b.id==m))==null?void 0:f.name)||"不明",...ws(u[m])}}).filter(m=>m.outs>0),ds.fielder=Object.keys(c).map(m=>{var g,p;const f=c[m],b=Pr(f);return{name:((g=$t.find(y=>y.id==m))==null?void 0:g.name)||((p=f[0])==null?void 0:p.player_name)||"不明",...b}}).filter(m=>m.chances>0||m.pb>0||m.dp>0),ls("batter"),ls("pitcher"),ls("fielder")}function Pd(e,t){On[e].key===t?On[e].order=On[e].order==="asc"?"desc":"asc":(On[e].key=t,t==="era"||t==="whip"||t==="bb7"||t==="bbRate"||t==="e"||t==="pb"||t==="name"?On[e].order="asc":On[e].order="desc"),ls(e)}function ls(e){const t=On[e],n=ds[e];if(n.sort((s,r)=>{if(e==="batter"&&xs&&s.meetsRegulation!==r.meetsRegulation)return s.meetsRegulation?-1:1;let o=s[t.key],i=r[t.key];if(typeof o=="string")return t.order==="asc"?o.localeCompare(i):i.localeCompare(o);const d=t.order==="asc"?o-i:i-o;return d!==0?d:e==="fielder"&&t.key==="fpct"?(r.chances||0)-(s.chances||0):0}),e==="batter"){const s=document.getElementById("ranking-batter-tbody");if(s)if(n.length===0)s.innerHTML='<tr><td colspan="15" class="p-4 text-center text-gray-500">該当する選手データがありません</td></tr>';else{const r="background-image: repeating-linear-gradient(135deg, #f3f4f6 0px, #f3f4f6 6px, #e5e7eb 6px, #e5e7eb 12px);";let o=!1;s.innerHTML=n.map(i=>{const d=xs&&!i.meetsRegulation,l=d&&!o;d&&(o=!0);const u=d?`border-b text-gray-500 ${l?"border-t-2 border-t-gray-300":""}`:"border-b hover:bg-gray-50",c=d?`style="${r}"`:"",m=d?'<span class="ml-1 text-[10px] font-normal px-1 py-0.5 rounded bg-gray-300/80 text-gray-700">規定未満</span>':"",f=d?"font-bold text-gray-600":"font-bold text-red-600",b=d?"font-bold text-gray-600":"text-purple-700 font-bold bg-purple-50",h=d?"text-gray-600":"text-blue-600",g=d?"text-gray-600":"text-teal-600";return`<tr class="${u}" ${c}><td class="p-2 font-bold">${X(i.name)}${m}</td><td class="p-2">${i.pa}</td><td class="p-2">${i.ab}</td><td class="p-2 ${f}">${i.avgStr}</td><td class="p-2 ${b}">${i.opsStr}</td><td class="p-2 ${h}">${i.obpStr}</td><td class="p-2 ${g}">${i.slgStr}</td><td class="p-2">${i.h}</td><td class="p-2">${i.tb}</td><td class="p-2">${i.bb}</td><td class="p-2">${i.hbp}</td><td class="p-2">${i.rbi}</td><td class="p-2">${i.r}</td><td class="p-2">${i.sb}</td><td class="p-2">${i.hr}</td></tr>`}).join("")}}else if(e==="pitcher"){const s=document.getElementById("ranking-pitcher-tbody");s&&(s.innerHTML=n.length===0?'<tr><td colspan="12" class="p-4 text-center text-gray-500">該当する選手データがありません</td></tr>':n.map(r=>`<tr class="border-b hover:bg-gray-50"><td class="p-2 font-bold">${X(r.name)}</td><td class="p-2 text-green-700 font-bold">${r.wins}</td><td class="p-2 text-red-600 font-bold">${r.losses}</td><td class="p-2">${r.outs}</td><td class="p-2 text-red-600 font-bold">${r.era.toFixed(2)}</td><td class="p-2">${r.whip.toFixed(2)}</td><td class="p-2">${r.k7.toFixed(2)}</td><td class="p-2">${r.bb7.toFixed(2)}</td><td class="p-2">${r.kRate.toFixed(3)}</td><td class="p-2">${r.bbRate.toFixed(3)}</td><td class="p-2">${(r.sRate*100).toFixed(1)}</td><td class="p-2">${r.kbb.toFixed(2)}</td></tr>`).join(""))}else{const s=document.getElementById("ranking-fielder-tbody");s&&(s.innerHTML=n.length===0?'<tr><td colspan="9" class="p-4 text-center text-gray-500">該当する守備データがありません</td></tr>':n.map(r=>`<tr class="border-b hover:bg-gray-50"><td class="p-2 font-bold">${X(r.name)}</td><td class="p-2">${r.games}</td><td class="p-2 font-semibold">${r.chances}</td><td class="p-2 font-bold text-indigo-700 bg-indigo-50">${r.fpctStr}</td><td class="p-2">${r.po}</td><td class="p-2">${r.a}</td><td class="p-2 ${r.e>0?"text-red-600 font-bold":""}">${r.e}</td><td class="p-2 ${r.pb>0?"text-amber-700 font-bold":""}">${r.pb}</td><td class="p-2">${r.dp}</td></tr>`).join(""))}document.querySelectorAll(`#tab-content-ranking th[data-role="${e}"] span`).forEach(s=>s.textContent="");const a=document.querySelector(`#tab-content-ranking th[data-role="${e}"][data-sort="${t.key}"] span`);a&&(a.textContent=t.order==="asc"?" ▲":" ▼")}async function ia(){var m,f,b,h,g;await Ka();const e=((m=document.getElementById("comp-role"))==null?void 0:m.value)||"batter",n=(((f=document.getElementById("comp-calc-mode"))==null?void 0:f.value)||"cumulative")==="moving_avg",a=Math.max(1,parseInt((b=document.getElementById("comp-ma-window"))==null?void 0:b.value,10)||5),s=Array.from(document.querySelectorAll(".comp-player-cb:checked")).map(p=>p.value);(h=document.getElementById("comp-window-wrap"))==null||h.classList.toggle("hidden",!n),(g=document.getElementById("comp-ma-note"))==null||g.classList.toggle("hidden",!n),Object.values(er).forEach(p=>p.destroy()),er={};const r=document.getElementById("comp-charts-container");if(r&&(r.innerHTML=""),s.length===0)return;const{games:o,bStats:i,pStats:d}=Gt,l=[...new Set(o.map(p=>At(p.date)).filter(Boolean))].sort(),u=["#ef4444","#3b82f6","#10b981","#f59e0b","#8b5cf6","#06b6d4","#ec4899"];(e==="batter"?[{key:"avg",name:"打率"},{key:"ops",name:"OPS"},{key:"obp",name:"出塁率"},{key:"slg",name:"長打率"}]:[{key:"era",name:"防御率"},{key:"whip",name:"WHIP"},{key:"k7",name:"K/7"},{key:"bb7",name:"BB/7"},{key:"sRate",name:"S率(%)"}]).forEach((p,y)=>{const x=`chart-comp-${y}`,v=document.createElement("div");v.className="bg-white p-4 rounded shadow-md relative h-[300px] md:h-[400px]",v.innerHTML=`<canvas id="${x}"></canvas>`,r.appendChild(v);const L=s.map((S,I)=>{var D;const _=(e==="batter"?i:d).filter(N=>N.player_id==S).map(N=>{var O;return{date:At((O=o.find(A=>A.id===N.game_id))==null?void 0:O.date),stats:N}}).filter(N=>N.date).sort((N,O)=>N.date.localeCompare(O.date)),$={};if(n)for(let N=0;N<_.length;N++){const O=_.slice(Math.max(0,N-a+1),N+1).map(B=>B.stats);let k=(e==="batter"?vs(O):ws(O))[p.key];p.key==="sRate"&&(k=k*100),$[_[N].date]=k}else{const N=[];_.forEach(O=>{N.push(O.stats);let k=(e==="batter"?vs(N):ws(N))[p.key];p.key==="sRate"&&(k=k*100),$[O.date]=k})}let P=null;const C=l.map(N=>($[N]!==void 0&&(P=$[N]),P));return{label:((D=$t.find(N=>N.id==S))==null?void 0:D.name)||"不明",data:C,borderColor:u[I%u.length],spanGaps:!0,tension:.1}}),w=n?`選手比較・直近${a}試合 移動平均 (${p.name})`:`選手比較・累積 (${p.name})`;er[x]=new window.Chart(document.getElementById(x).getContext("2d"),{type:"line",data:{labels:l,datasets:L},options:{responsive:!0,maintainAspectRatio:!1,plugins:{title:{display:!0,text:w}}}})})}function Fr(){const e=document.getElementById("home-team-list");e&&(e.innerHTML=be.homeTeamNames.map(t=>`<div class="bg-gray-200 text-gray-800 text-sm font-medium px-3 py-1 rounded-full flex items-center gap-2">
            <span>${t}</span>
            <button onclick="window.dashboard_removeHomeTeam('${t}')" class="text-red-500 hover:text-red-700 font-bold">&times;</button>
        </div>`).join(""))}async function Rd(){const e=document.getElementById("setting-regulation-pa-multiplier"),t=parseFloat(e==null?void 0:e.value);if(!Number.isFinite(t)||t<=0)return alert("規定打席数の係数は 0.1 以上の数値を入力してください。");const n=ca(t);e&&(e.value=String(n));const a={multiplier:n,_updatedAt:Date.now()};localStorage.setItem("ants_regulationPaMultiplier",String(n)),be.regulationPaMultiplier=n,z("規定打席係数を保存中 (DB同期)...");try{await Ha("regulationPaMultiplier",a,"DASHBOARD_REGULATION_PA",a),xn(!0,`規定打席係数 (×${n}) をSupabase DBへ保存・同期しました`),alert(`規定打席係数を「${n}」に保存し、DBと同期しました。`)}catch(s){console.error("Supabase sync failed",s),xn(!1,`DB同期に失敗 (このブラウザのみ保存): ${s.message}`),alert("DBへの同期に失敗しましたが、このブラウザには保存されました: "+s.message)}finally{W()}Or()}async function Od(){const e=document.getElementById("new-home-team-name"),t=e.value.trim();if(!t||be.homeTeamNames.includes(t))return;const n=[...be.homeTeamNames,t];localStorage.setItem("ants_homeTeamNames",JSON.stringify(n)),z("自チーム名を追加中 (DB同期)...");try{await Ha("homeTeamNames",n,"DASHBOARD_HOME_TEAMS",{teams:n,_updatedAt:Date.now()}),xn(!0,"自チーム名をSupabase DBへ保存・同期しました")}catch(a){console.error("Supabase sync failed",a),xn(!1,`DB同期に失敗 (このブラウザのみ保存): ${a.message}`)}finally{W()}be.homeTeamNames=n,Fr(),e.value="",dn()}window.dashboard_removeHomeTeam=async function(e){if(!confirm(`「${e}」を自チームから削除しますか？`))return;const t=be.homeTeamNames.filter(n=>n!==e);localStorage.setItem("ants_homeTeamNames",JSON.stringify(t)),z("自チーム名を削除中 (DB同期)...");try{await Ha("homeTeamNames",t,"DASHBOARD_HOME_TEAMS",{teams:t,_updatedAt:Date.now()}),xn(!0,"自チーム名をSupabase DBから更新・同期しました")}catch(n){console.error("Supabase sync failed",n),xn(!1,`DB同期に失敗 (このブラウザのみ保存): ${n.message}`)}finally{W()}be.homeTeamNames=t,Fr(),dn()};async function Fd(){const e=document.getElementById("csv-import-file"),t=document.getElementById("csv-import-type").value,n=document.getElementById("import-result-msg");if(!e.files||e.files.length===0)return alert("CSVファイルを選択してください。");const a=e.files[0],s=new FileReader;s.onload=async r=>{let o=r.target.result;o=o.replace(/^\uFEFF/,""),o=o.replace(/([A-Za-z0-9]+)(\d{3},[^0-9,])/g,`$1
$2`);const i=Ed(o);if(i.length<2)return alert("データが空かフォーマットが不正です。");z("データベースへ保存中..."),n.classList.add("hidden");try{const d=new Map,l=new Map,u=[];for(let I=1;I<i.length;I++){const E=i[I];if(E.length<30)continue;const _=parseInt(E[0]),$=parseInt(E[3]);if(isNaN(_)||isNaN($))continue;d.set(_,{id:_,name:E[1]||"不明",uniform_number:E[2]||null});let P=null;if(E[4]&&E[4].trim()){const D=E[4].trim().replace(/\//g,"-"),N=new Date(D);if(isNaN(N.getTime())){const O=D.split("-");if(O.length===3){const A=parseInt(O[0],10),k=parseInt(O[1],10),B=parseInt(O[2],10);!isNaN(A)&&!isNaN(k)&&!isNaN(B)&&(P=`${A}-${String(k).padStart(2,"0")}-${String(B).padStart(2,"0")}`)}}else{const O=N.getFullYear(),A=String(N.getMonth()+1).padStart(2,"0"),k=String(N.getDate()).padStart(2,"0");P=`${O}-${A}-${k}`}}l.set($,{id:$,date:P,team_first:E[5]||null,score:E[6]||null,team_second:E[7]||null,title:E[8]||null,category:E[9]||null,stadium:E[10]||null});const C={player_id:_,game_id:$};t==="batter"?["plate_appearances","at_bats","runs","hits","doubles","triples","home_runs","total_bases","runs_batted_in","stolen_bases","caught_stealing","sacrifice_hits","sacrifice_flies","walks","hit_by_pitch","strike_outs","left_on_base","double_plays","scoring_position_at_bats","scoring_position_hits","go","fo"].forEach((N,O)=>C[N]=parseInt(E[11+O])||0):t==="pitcher"&&["is_starter","wins","losses","saves","holds","qs","outs","pitch_count","strikes","batters_faced","at_bats","hits_allowed","home_runs_allowed","walks_allowed","hit_batters","strike_outs","runs_allowed","earned_runs","wild_pitches","balks","sacrifice_hits_allowed","sacrifice_flies_allowed","go","fo"].forEach((N,O)=>C[N]=parseInt(E[11+O])||0),u.push(C)}const c=Array.from(l.values()),{idMap:m,remappedCount:f,collisionReassignedCount:b}=Zo(c),h=new Map;c.forEach(I=>{const E=m.get(I.id)??I.id;h.set(E,{...I,id:E})});const g=new Map;u.forEach(I=>{const E=m.get(I.game_id)??I.game_id;g.set(`${I.player_id}_${E}`,{...I,game_id:E})});const p=Array.from(g.values()),{error:y}=await T.from("players").upsert(Array.from(d.values()));if(y)throw y;const{error:x}=await T.from("games").upsert(Array.from(h.values()));if(x)throw x;const v=t==="batter"?"batter_stats":"pitcher_stats",{error:L}=await T.from(v).upsert(p,{onConflict:"player_id, game_id"});if(L)throw L;const w=[];f>0&&w.push(`既存試合統合: ${f}件`),b>0&&w.push(`別試合ID衝突を新規採番で保護: ${b}件`);const S=w.length>0?` (${w.join(" / ")})`:"";await ue("IMPORT_CSV",`成績データ(${t==="batter"?"打者":"投手"})を${p.length}件インポートしました${S}`),n.textContent=`成功: ${p.length} 件のデータをインポートしました${S}。`,n.className="mt-4 text-sm font-bold text-green-600",n.classList.remove("hidden"),e.value="",Ya()}catch(d){n.textContent=`エラー: ${d.message}`,n.className="mt-4 text-sm font-bold text-red-600",n.classList.remove("hidden")}finally{W()}},s.readAsText(a)}let yt=null,He=null,In=null;const ot={0:"ピッチャー",1:"キャッチャー",2:"ファースト",3:"セカンド",4:"サード",5:"ショート",6:"レフト",7:"センター",8:"ライト",9:"指名打者"},Qo={0:"ピッチャー",1:"キャッチャー",2:"ファースト",3:"セカンド",4:"サード",5:"ショート",6:"外野"};function X(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function it(e,t=null){if(e==null||e==="")return t;if(typeof e!="string")return e;try{return JSON.parse(e)}catch{return t}}function qd(e){if(!e||isNaN(Number(e)))return"";const t=new Date(Number(e));return isNaN(t.getTime())?"":`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}function cs(e,t=null){const n=t||it(e==null?void 0:e.cf,{});return(n==null?void 0:n.date)||(e==null?void 0:e.da)||qd(e==null?void 0:e.tm)||""}function bo(e){if(!e)return"";const t=String(e).split("T")[0].replace(/\//g,"-").split("-");if(t.length===3){const n=parseInt(t[0],10),a=parseInt(t[1],10),s=parseInt(t[2],10);if(!isNaN(n)&&!isNaN(a)&&!isNaN(s))return`${n}-${a}-${s}`}return e}function Wn(e){if(!e||!e.sc)return"";const t=it(e.sc,null);return Array.isArray(t)&&t[1]&&Array.isArray(t[1])&&t[1][0]&&t[1][1]?`${t[1][0][0]}-${t[1][1][0]}`:""}function Es(e){return e&&(e.disp||e.di||((e.la||e.last||"")+(e.fi||e.first?" "+(e.fi||e.first):"")).trim()||e.na)||"不明"}function Xo(e){const t=new Map,n=new Map,a=new Map,s=[],r=[],o=[["選手ID","選手名","背番号","試合ID","日付","先攻チーム","得点","後攻チーム","タイトル","カテゴリ","球場","打席","打数","得点","安打","二塁打","三塁打","本塁打","塁打","打点","盗塁","盗塁死","犠打","犠飛","四球","死球","三振","残塁","併殺打","得点圏打数","得点圏安打","GO","FO"]],i=[["選手ID","選手名","背番号","試合ID","日付","先攻チーム","得点","後攻チーム","タイトル","カテゴリ","球場","先発","勝数","負数","セーブ","ホールド","QS","アウト数","球数","S数","打者","打数","安打","本塁打","四球","死球","三振","失点","自責点","暴投","ボーク","犠打","犠飛","GO","FO"]],d=new Map;Array.isArray(e.fld)&&e.fld.forEach(g=>{const p=parseInt(g.gid,10),y=parseInt(g.pid,10);isNaN(p)||isNaN(y)||y<=0||(d.has(p)||d.set(p,[]),d.get(p).push(g))});const l=new Map;Array.isArray(e.cat)&&e.cat.forEach(g=>{const p=parseInt(g.gid,10),y=parseInt(g.pid,10);isNaN(p)||isNaN(y)||y<=0||(l.has(p)||l.set(p,[]),l.get(p).push(g))});const u=new Map;(Array.isArray(e.game)?e.game:e.game?[e.game]:e.cd&&e.cf?[e]:[]).forEach(g=>{const p=parseInt(g.gid??g._id,10);if(isNaN(p))return;u.set(p,g);const y=it(g.cf,{}),x=cs(g,y),v=At(x)||null,L=Wn(g),w=g.tt||(y==null?void 0:y.title)||null,S=g.pa||(y==null?void 0:y.stadi)||null;n.set(p,{id:p,date:v,team_first:g.tn||null,score:L||null,team_second:g.bn||null,title:w,category:g.ca||null,stadium:S}),a.set(p,{gid:p,date:v||"",rawDate:x,tn:g.tn||"",bn:g.bn||"",tt:w||"",ca:g.ca||"",pa:S||"",ti:g.ti||"",bi:g.bi||"",sc:g.sc||"",cf:g.cf||"",cd:g.cd||"",pl:g.pl||"",te:g.te||"",fld:d.get(p)||[],cat:l.get(p)||[],updatedAt:Date.now()});const I=it(g.pl,[]);Array.isArray(I)&&I.forEach(E=>{const _=parseInt(E.id??E.pid,10);isNaN(_)||_<=0||t.has(_)||t.set(_,{id:_,name:Es(E),uniform_number:E.num!==void 0&&E.num!==null&&E.num!==""?String(E.num):null})})}),Array.isArray(e.player)&&e.player.forEach(g=>{const p=parseInt(g.pid??g._id,10);if(isNaN(p)||p<=0)return;const y=Es(g),x=g.nu!==void 0&&g.nu!==null&&String(g.nu)!==""?String(g.nu):"";t.set(p,{id:p,name:y,uniform_number:x||null})});const m=(g,p,y)=>{if(isNaN(g)||g<=0||isNaN(p)||!Array.isArray(y)||y.length<22)return;const x=u.get(p),v=x?it(x.cf,{}):null,L=x?Wn(x):"",w=x?bo(cs(x,v)):"",S=t.get(g)||{name:"不明",uniform_number:null},I=y.length>=23?y[21]??0:y[20]??0,E=y.length>=23?y[22]??0:y[21]??0,_=[y[0]??0,y[1]??0,y[2]??0,y[3]??0,y[4]??0,y[5]??0,y[6]??0,y[7]??0,y[8]??0,y[9]??0,y[10]??0,y[11]??0,y[12]??0,y[13]??0,y[14]??0,y[15]??0,y[16]??0,y[17]??0,y[18]??0,y[19]??0,I,E];o.push([g,S.name,S.uniform_number||"",p,w,(x==null?void 0:x.tn)||"",L,(x==null?void 0:x.bn)||"",(x==null?void 0:x.tt)||(v==null?void 0:v.title)||"",(x==null?void 0:x.ca)||"",(x==null?void 0:x.pa)||(v==null?void 0:v.stadi)||"",..._]);const $=["plate_appearances","at_bats","runs","hits","doubles","triples","home_runs","total_bases","runs_batted_in","stolen_bases","caught_stealing","sacrifice_hits","sacrifice_flies","walks","hit_by_pitch","strike_outs","left_on_base","double_plays","scoring_position_at_bats","scoring_position_hits","go","fo"],P={player_id:g,game_id:p};$.forEach((C,D)=>{P[C]=parseInt(_[D],10)||0}),s.push(P)},f=(g,p,y)=>{if(isNaN(g)||g<=0||isNaN(p)||!Array.isArray(y)||y.length<24)return;const x=u.get(p),v=x?it(x.cf,{}):null,L=x?Wn(x):"",w=x?bo(cs(x,v)):"",S=t.get(g)||{name:"不明",uniform_number:null},I=parseInt(y[5],10)||0,E=parseInt(y[19],10)||0,_=Math.max(0,I-E),$=[y[0]??0,y[1]??0,y[2]??0,y[3]??0,y[21]??0,y[20]??0,y[4]??0,I,_,y[6]??0,y[7]??0,y[8]??0,y[9]??0,y[10]??0,y[11]??0,y[12]??0,y[13]??0,y[14]??0,y[15]??0,y[16]??0,y[17]??0,y[18]??0,y[22]??0,y[23]??0];i.push([g,S.name,S.uniform_number||"",p,w,(x==null?void 0:x.tn)||"",L,(x==null?void 0:x.bn)||"",(x==null?void 0:x.tt)||(v==null?void 0:v.title)||"",(x==null?void 0:x.ca)||"",(x==null?void 0:x.pa)||(v==null?void 0:v.stadi)||"",...$]);const P=["is_starter","wins","losses","saves","holds","qs","outs","pitch_count","strikes","batters_faced","at_bats","hits_allowed","home_runs_allowed","walks_allowed","hit_batters","strike_outs","runs_allowed","earned_runs","wild_pitches","balks","sacrifice_hits_allowed","sacrifice_flies_allowed","go","fo"],C={player_id:g,game_id:p};P.forEach((D,N)=>{C[D]=parseInt($[N],10)||0}),r.push(C)};Array.isArray(e.bat)&&e.bat.forEach(g=>{m(parseInt(g.pid,10),parseInt(g.gid,10),g.st)}),Array.isArray(e.pit)&&e.pit.forEach(g=>{f(parseInt(g.pid,10),parseInt(g.gid,10),g.st)}),s.length===0&&r.length===0&&Array.isArray(e.player)&&e.player.forEach(g=>{const p=parseInt(g.pid??g._id,10);if(isNaN(p)||p<=0||!g.st)return;const y=it(g.st,null);y&&(Array.isArray(y.bat)&&y.bat.forEach(x=>m(p,parseInt(x.id??x.gid,10),x.st)),Array.isArray(y.pit)&&y.pit.forEach(x=>f(p,parseInt(x.id??x.gid,10),x.st)))});const b=new Set;return s.forEach(g=>b.add(g.player_id)),r.forEach(g=>b.add(g.player_id)),b.size===0&&t.forEach((g,p)=>b.add(p)),{players:Array.from(t.values()).filter(g=>b.has(g.id)),allPlayersMap:t,games:Array.from(n.values()),gameDetails:Array.from(a.values()),batterStats:s,pitcherStats:r,rawBRows:o,rawPRows:i,rawGamesById:u}}function Hd(e){var o;const t=(o=e.target.files)==null?void 0:o[0],n=document.getElementById("backup-extract-msg"),a=document.getElementById("backup-game-select"),s=document.getElementById("backup-game-extract-area");if(!t)return;const r=new FileReader;r.onload=i=>{try{const d=String(i.target.result||"").replace(/^\uFEFF/,""),l=JSON.parse(d);if(!(Array.isArray(l.game)?l.game.length>0:!!(l.game||l.cd&&l.cf)))throw new Error("Scorerのバックアップ／試合データ (gameデータを含むJSON) ではありません。");if(yt=l,He=Xo(l),a){const c=[...He.gameDetails].sort((m,f)=>String(f.date||"").localeCompare(String(m.date||""))||(f.gid||0)-(m.gid||0));a.innerHTML=c.map(m=>{const f=Wn(m);return`<option value="${m.gid}">${X(m.date||"日付不明")} | ${X(m.tn)} ${X(f)} ${X(m.bn)} (${X(m.tt||"試合")}) [ID:${m.gid}]</option>`}).join("")}s&&s.classList.toggle("hidden",He.gameDetails.length===0),n&&(n.textContent=`読み込み完了: 試合 ${He.games.length}件 / 詳細プレイログ ${He.gameDetails.filter(c=>c.cd).length}件 / 打者成績 ${He.batterStats.length}件 / 投手成績 ${He.pitcherStats.length}件`,n.className="mt-3 text-sm font-bold text-indigo-700",n.classList.remove("hidden"))}catch(d){yt=null,He=null,s==null||s.classList.add("hidden"),n&&(n.textContent=`読み込みエラー: ${d.message}`,n.className="mt-3 text-sm font-bold text-red-600",n.classList.remove("hidden"))}},r.readAsText(t)}async function un(e,t,n,a=void 0){for(let s=0;s<t.length;s+=n){const r=t.slice(s,s+n),{error:o}=a?await T.from(e).upsert(r,a):await T.from(e).upsert(r);if(o)throw o}}function jd(e){const t=String(e||"").match(/(\d+)\s*[-－〜~]\s*(\d+)/);return t?`${parseInt(t[1],10)}-${parseInt(t[2],10)}`:String(e||"").replace(/\s+/g,"").trim()}function Na(e){const t=At(e==null?void 0:e.date),n=((e==null?void 0:e.team_first)??(e==null?void 0:e.tn)??"").trim(),a=((e==null?void 0:e.team_second)??(e==null?void 0:e.bn)??"").trim(),s=jd((e==null?void 0:e.score)||Wn(e));return{date:t,t1:n,t2:a,score:s,baseKey:t&&n&&a?`${t}__${n}__${a}`:""}}function Zo(e){const t=new Map,n=Array.isArray(jt)?jt:[],a=new Map,s=new Set;let r=0;n.forEach(c=>{const m=Number(c.id);isNaN(m)||(a.set(m,c),s.add(m),m>r&&(r=m))}),e.forEach(c=>{const m=Number(c.id);isNaN(m)||(s.add(m),m>r&&(r=m))});const o=(c,m)=>{const f=Na(c),b=Na(m);return f.baseKey&&b.baseKey?f.baseKey!==b.baseKey?!1:!f.score||!b.score||f.score===b.score:!0},i=new Set;e.forEach(c=>{const m=Number(c.id);if(isNaN(m))return;const f=a.get(m);f&&o(f,c)&&(t.set(m,m),i.add(m))});const d=()=>{let c=Math.max(r+1,1);for(;s.has(c);)c++;return r=c,s.add(c),c};let l=0,u=0;return e.forEach(c=>{const m=Number(c.id);if(isNaN(m)||t.has(m))return;const f=Na(c);if(f.baseKey){const b=n.find(h=>{const g=Number(h.id);if(isNaN(g)||i.has(g))return!1;const p=Na(h);return p.baseKey!==f.baseKey?!1:!p.score||!f.score||p.score===f.score});if(b){const h=Number(b.id);t.set(m,h),i.add(h),l++;return}}a.has(m)&&(t.set(m,d()),u++)}),{idMap:t,remappedCount:l,collisionReassignedCount:u}}function ei(){const e=new Map;return(jt||[]).forEach(t=>{const n=Na(t);if(!n.baseKey)return;const a=`${n.baseKey}__${n.score||"NOSCORE"}`;e.has(a)||e.set(a,[]),e.get(a).push(t)}),Array.from(e.values()).filter(t=>t.length>=2).map(t=>[...t].sort((n,a)=>Number(n.id)-Number(a.id))).sort((t,n)=>String(At(n[0].date)).localeCompare(String(At(t[0].date))))}function ti(){const e=document.getElementById("dup-games-status"),t=document.getElementById("btn-cleanup-dup-games");if(!e)return;const n=ei();if(n.length===0){e.className="text-xs font-bold text-green-700 bg-green-50 border border-green-200 rounded p-2.5",e.textContent="✅ DB内に重複している試合はありません。",t==null||t.classList.add("hidden");return}const a=new Set((Zt||[]).map(r=>Number(r.gid))),s=new Map;(rn||[]).forEach(r=>s.set(Number(r.game_id),(s.get(Number(r.game_id))||0)+1)),e.className="text-xs bg-amber-50 border border-amber-200 rounded p-3 space-y-2 text-amber-950",e.innerHTML=`
        <div class="font-bold text-red-700">⚠️ 同じ日付・対戦カード・スコアの重複試合が ${n.length} 組見つかりました（「重複試合を1件に統合・整理する」で解消できます）：</div>
        <ul class="space-y-1 pl-4 list-disc">
            ${n.map(r=>{const o=r[0],i=r.map(d=>{const l=Number(d.id),u=s.get(l)||0,c=a.has(l)?"・詳細あり":"";return`ID:${l} (打者${u}件${c})`}).join(" / ");return`<li><span class="font-bold">${X(At(o.date)||o.date||"")}</span> | ${X(o.team_first||"")} ${X(o.score||"")} ${X(o.team_second||"")} → <span class="text-gray-700">${X(i)}</span></li>`}).join("")}
        </ul>
    `,t==null||t.classList.remove("hidden")}async function Ud(){const e=ei();if(e.length===0)return alert("現在、DB内に重複している試合はありません。");if(confirm(`重複している ${e.length} 組の試合データを1件ずつに統合し、余分な重複行をDBから削除します。よろしいですか？`)){z("重複試合データを1件に統合・整理中...");try{const t=new Map((Zt||[]).map(i=>[Number(i.gid),i])),n=[],a=[],s=[],r=[],o=[];if(e.forEach(i=>{const d=g=>(rn||[]).filter(p=>Number(p.game_id)===Number(g)).length,l=g=>(bn||[]).filter(p=>Number(p.game_id)===Number(g)).length,u=[...i].sort((g,p)=>{const y=d(g.id)+l(g.id)>0?1:0,x=d(p.id)+l(p.id)>0?1:0;return y!==x?x-y:Number(g.id)-Number(p.id)}),c={...u[0]},m=Number(c.id),f=new Set((rn||[]).filter(g=>Number(g.game_id)===m).map(g=>Number(g.player_id))),b=new Set((bn||[]).filter(g=>Number(g.game_id)===m).map(g=>Number(g.player_id)));let h=t.get(m)||null;u.slice(1).forEach(g=>{const p=Number(g.id);o.push(p),!c.title&&g.title&&(c.title=g.title),!c.category&&g.category&&(c.category=g.category),!c.stadium&&g.stadium&&(c.stadium=g.stadium),!c.score&&g.score&&(c.score=g.score);const y=t.get(p);!h&&y&&(h={...y,gid:m},a.push({key:`SCORER_GAME_DETAIL_${m}`,data:h})),(rn||[]).filter(x=>Number(x.game_id)===p).forEach(x=>{const v=Number(x.player_id);if(!f.has(v)){f.add(v);const L={...x,game_id:m};delete L.id,s.push(L)}}),(bn||[]).filter(x=>Number(x.game_id)===p).forEach(x=>{const v=Number(x.player_id);if(!b.has(v)){b.add(v);const L={...x,game_id:m};delete L.id,r.push(L)}})}),n.push(c)}),n.length>0&&await un("games",n,100),s.length>0&&await un("batter_stats",s,200,{onConflict:"player_id, game_id"}),r.length>0&&await un("pitcher_stats",r,200,{onConflict:"player_id, game_id"}),a.length>0&&await un("master_data",a,15,{onConflict:"key"}),o.length>0){const{error:i}=await T.from("batter_stats").delete().in("game_id",o);if(i)throw i;const{error:d}=await T.from("pitcher_stats").delete().in("game_id",o);if(d)throw d;const{error:l}=await T.from("games").delete().in("id",o);if(l)throw l;const u=o.map(m=>`SCORER_GAME_DETAIL_${m}`),{error:c}=await T.from("master_data").delete().in("key",u);c&&console.warn("master_data cleanup warning:",c)}await ue("CLEANUP_DUPLICATE_GAMES",`重複試合を整理: ${e.length}組統合 / 重複行 ${o.length}件削除`),await Ya(),alert(`重複していた ${e.length} 組の試合を統合し、余分な ${o.length} 件を削除しました。`)}catch(t){console.error(t),alert(`重複試合の整理に失敗しました: ${t.message}`)}finally{W()}}}function Gd(){const e=document.getElementById("reset-db-counts");e&&(e.innerHTML=`現在の削除対象: <span class="font-bold">試合 ${jt.length}件</span> / <span class="font-bold">打撃 ${rn.length}件</span> / <span class="font-bold">投手 ${bn.length}件</span> / <span class="font-bold">詳細分析 ${Zt.length}件</span> / <span class="font-bold">選手 ${$t.length}名</span>`);const t=document.getElementById("confirm-reset-dashboard-db"),n=document.getElementById("btn-reset-dashboard-db");t&&(t.checked=!1),n&&(n.disabled=!0)}async function Vd(){const e=document.getElementById("confirm-reset-dashboard-db");if(!(e!=null&&e.checked)){alert("先に確認チェックボックスにチェックを入れてください。");return}const t=`試合 ${jt.length}件 / 打撃 ${rn.length}件 / 投手 ${bn.length}件 / 詳細分析 ${Zt.length}件 / 選手 ${$t.length}名`;if(!confirm(`本当にダッシュボードの成績データを全削除しますか？
対象: ${t}

※ この操作は元に戻せません。設定や他機能（出欠・配車等）は保持されます。`))return;const n=document.getElementById("reset-db-result-msg");z();try{const{error:s}=await T.from("batter_stats").delete().gte("game_id",-2147483648);if(s)throw s;const{error:r}=await T.from("pitcher_stats").delete().gte("game_id",-2147483648);if(r)throw r;const{error:o}=await T.from("games").delete().gte("id",-2147483648);if(o)throw o;const{error:i}=await T.from("players").delete().gte("id",-2147483648);if(i)throw i;const{error:d}=await T.from("master_data").delete().like("key","SCORER_GAME_DETAIL_%");if(d)throw d;if(Ut=[],await ue("RESET_DASHBOARD_DATA",`成績データ全削除: ${t}`),await Ya(),jt.length+rn.length+bn.length+$t.length+Zt.length>0){const u=`⚠️ 削除を実行しましたが一部データが残っています（試合 ${jt.length}件 / 打撃 ${rn.length}件 / 投手 ${bn.length}件 / 詳細 ${Zt.length}件 / 選手 ${$t.length}名）。Supabase の DELETE 権限 (RLSポリシー) をご確認ください。`;n&&(n.textContent=u,n.className="text-xs font-bold text-amber-700"),alert(u)}else n&&(n.textContent="✅ 全削除が完了しました。上の①または②からデータを再読み込みしてください。",n.className="text-xs font-bold text-emerald-700"),alert(`成績・選手・詳細分析データをすべて削除しました。
上の①（CSV）または②（scorer_data*.txt）から読み込み直してください。`)}catch(a){console.error(a),n&&(n.textContent=`❌ 削除に失敗しました: ${a.message}`,n.className="text-xs font-bold text-red-700"),alert(`成績データの全削除に失敗しました: ${a.message}`)}finally{W()}}async function Wd(){const e=document.getElementById("backup-extract-msg");if(!He)return alert("先に scorer_data*.txt または scorer_game*.txt を選択してください。");z("バックアップデータから成績・詳細分析データをDBへ一括インポート中...");try{const{players:t,games:n,gameDetails:a,batterStats:s,pitcherStats:r}=He,{idMap:o,remappedCount:i,collisionReassignedCount:d}=Zo(n),l=new Map;n.forEach(x=>{const v=o.get(x.id)??x.id;l.set(v,{...x,id:v})});const u=Array.from(l.values()),c=x=>{const v=new Map;return x.forEach(L=>{const w=o.get(L.game_id)??L.game_id;v.set(`${L.player_id}_${w}`,{...L,game_id:w})}),Array.from(v.values())},m=c(s),f=c(r),b=new Map;a.forEach(x=>{const v=o.get(x.gid)??x.gid;b.set(v,{...x,gid:v})});const h=Array.from(b.values());t.length>0&&await un("players",t,200),u.length>0&&await un("games",u,100),m.length>0&&await un("batter_stats",m,200,{onConflict:"player_id, game_id"}),f.length>0&&await un("pitcher_stats",f,200,{onConflict:"player_id, game_id"});const g=h.map(x=>({key:`SCORER_GAME_DETAIL_${x.gid}`,data:x}));g.length>0&&await un("master_data",g,15,{onConflict:"key"});const p=[];i>0&&p.push(`既存試合統合: ${i}件`),d>0&&p.push(`別試合ID衝突を新規採番で保護: ${d}件`);const y=p.length>0?` (${p.join(" / ")})`:"";await ue("IMPORT_BACKUP",`Scorerデータ一括インポート: 試合=${u.length}件, 詳細ログ=${g.length}件, 打者=${m.length}件, 投手=${f.length}件${y}`),e&&(e.textContent=`DBインポート完了: 試合 ${u.length}件 / 詳細プレイ ${g.length}件 / 打者成績 ${m.length}件 / 投手成績 ${f.length}件を保存しました${y}（「詳細分析・文字起こし」タブから即座に参照できます）。`,e.className="mt-3 text-sm font-bold text-green-600",e.classList.remove("hidden")),Ut=[],await Ya()}catch(t){console.error(t),e&&(e.textContent=`DBインポートエラー: ${t.message}`,e.className="mt-3 text-sm font-bold text-red-600",e.classList.remove("hidden"))}finally{W()}}function Fs(e,t,n){const a=new Blob([e],{type:t}),s=document.createElement("a");s.href=URL.createObjectURL(a),s.download=n,s.click(),URL.revokeObjectURL(s.href)}function ho(e){if(!He)return alert("先に scorer_data*.txt ファイルを選択してください。");const t=e==="batter"?He.rawBRows:He.rawPRows;if(t.length<=1)return alert("このファイルには該当する集計成績レコード（bat/pit配列）が含まれていません。");const n=e==="batter"?"scorer_stats_raw_b.csv":"scorer_stats_raw_p.csv",a="\uFEFF"+t.map(s=>s.map(r=>{const o=r==null?"":String(r);return o.includes(",")||o.includes('"')||o.includes(`
`)?`"${o.replace(/"/g,'""')}"`:o}).join(",")).join(`
`)+`
`;Fs(a,"text/csv;charset=utf-8;",n)}function zd(){var l;if(!yt||!He)return alert("先に scorer_data*.txt ファイルを選択してください。");const e=parseInt((l=document.getElementById("backup-game-select"))==null?void 0:l.value,10);if(isNaN(e))return alert("抽出する試合を選択してください。");const t=He.rawGamesById.get(e);if(!t)return alert("選択された試合データが見つかりません。");const n=it(t.cf,{}),a=it(t.te,[]),s=it(t.pl,[]),r=new Set(a.map(u=>u.id).filter(Boolean)),o=new Set(s.map(u=>u.id).filter(Boolean)),i={kind:"GD",team:Array.isArray(yt.team)?yt.team.filter(u=>r.has(u.tid??u.id)):[],player:Array.isArray(yt.player)?yt.player.filter(u=>o.has(u.pid??u.id)):[],game:[t],bat:Array.isArray(yt.bat)?yt.bat.filter(u=>parseInt(u.gid,10)===e):[],pit:Array.isArray(yt.pit)?yt.pit.filter(u=>parseInt(u.gid,10)===e):[],fld:Array.isArray(yt.fld)?yt.fld.filter(u=>parseInt(u.gid,10)===e):[],cat:Array.isArray(yt.cat)?yt.cat.filter(u=>parseInt(u.gid,10)===e):[]},d=At(cs(t,n)).replace(/[^0-9]/g,"")||String(e);Fs(JSON.stringify(i),"text/plain;charset=utf-8;",`scorer_game${d}.txt`)}function Jd(){var o;if(!He)return alert("先にバックアップ／試合ファイルを選択してください。");const e=parseInt((o=document.getElementById("backup-game-select"))==null?void 0:o.value,10);if(isNaN(e))return alert("抽出する試合を選択してください。");const t=He.gameDetails.find(i=>i.gid===e);if(!t)return alert("選択された試合データが見つかりません。");const n=ai(t),a=confirm(`1球ごとの投球カウント（[1]ボール等）もテキストに含めますか？
（「キャンセル」を押すと打席結果・重要イベントのみのすっきりした戦績表を保存します）`),s=qr(n,a),r=(t.date||"").replace(/[^0-9]/g,"")||String(e);Fs("\uFEFF"+s,"text/plain;charset=utf-8;",`戦績文字起こし_${r}_${t.tn}_vs_${t.bn}.txt`)}function Yd(){var t;if(!He||He.gameDetails.length===0)return alert("先にバックアップ／試合ファイルを選択してください。");const e=(t=document.getElementById("backup-game-select"))==null?void 0:t.value;Ut=He.gameDetails,zo("detail-analysis"),zn(!0,e?String(e):"all")}function yo(e){const t=[];return e&1&&t.push("1"),e&2&&t.push("2"),e&4&&t.push("3"),t.length?t.join("･")+"塁":""}function ni(e){const t=[];return e&1&&t.push("1"),e&2&&t.push("2"),e&4&&t.push("3"),t.length?`◆(${t.join(",")}塁)`:"◇"}function ai(e){var q,J,U,Y,H,K,j,re,oe,ge,$e,Ve,de,Ze,Me,Jt,nn,Tt,Yt,Dt,kt,qe,rt,ct,Z,De,Ct;const t=it(e==null?void 0:e.cf,{}),n=it(e==null?void 0:e.te,[]),a=it(e==null?void 0:e.pl,[]),s=it(e==null?void 0:e.sc,[[[],[]],[[0,0,0,0],[0,0,0,0]]]),r=new Map;Array.isArray(a)&&a.forEach(R=>{const V=parseInt(R.id??R.pid,10);isNaN(V)||r.set(V,{id:V,name:Es(R),num:String(R.num??R.nu??"")})});const o=R=>r.get(parseInt(R,10))||{id:parseInt(R,10),name:`選手${R}`,num:""},i=Array.isArray(t==null?void 0:t.gteams)?t.gteams:[],d=[[],[]];[0,1].forEach(R=>{const V=i[R];V&&Array.isArray(V.players)&&(d[R]=V.players.filter(Ee=>Ee.ord>=0).sort((Ee,ye)=>Ee.ord-ye.ord).map(Ee=>{const ye=o(Ee.id);return{ord:Ee.ord,pos:Ee.pos,id:Ee.id,name:ye.name,num:ye.num}}))});const l=(e==null?void 0:e.tn)||((q=n[0])==null?void 0:q.disp)||((J=n[0])==null?void 0:J.name)||"先攻",u=(e==null?void 0:e.bn)||((U=n[1])==null?void 0:U.disp)||((Y=n[1])==null?void 0:Y.name)||"後攻",c=It(l),m=It(u),f=[0,0];let b=0,h=0,g=0,p=0,y=0,x=0,v={1:null,2:null,3:null},L=[0,0],w=!1,S="1回表";const I=[],E=[],_=[],$=()=>(v[1]?1:0)+(v[2]?2:0)+(v[3]?4:0),P=(R,V)=>d[R].find(Ee=>Ee&&String(Ee.pos)===String(V)),C=(R,V,Ee)=>{const ye=d[R].findIndex(ut=>ut&&ut.ord===V);ye>=0?d[R][ye]=Ee:d[R].push(Ee)};function D(R,V,Ee=null){const ye=[],ut=[];let We=Ee!=null?String(Ee):null;const Rn=/(J)(\d)([1-4a-g])|([OT])(\d)(\d)|(Th|Tb|Es|Ek|Ec|Ej|Eu)(\d+)|(Cb|Ch|Cf)/g;for(const mt of R.matchAll(Rn))if(mt[1]==="J"){const Be=parseInt(mt[2],10),Ie=mt[3],xe=/[1-4]/.test(Ie)?parseInt(Ie,10):{a:1,b:2,c:3,d:4,e:2,f:3,g:4}[Ie]||1,Pt=Be===0?V:v[Be],F=Pt?Pt.name:V.name,G=Be===0?`打者${F}`:`${Be}塁ランナー${F}`;Be>0&&Be!==xe&&(v[Be]=null),xe===4?(L[b]++,ye.push(`${G}生還`)):Be!==xe&&(xe>=1&&xe<=3&&(v[xe]=Pt),ye.push(`${G}${xe}塁へ`))}else if(mt[4]==="O"||mt[4]==="T"){const Be=mt[4],Ie=parseInt(mt[5],10),xe=parseInt(mt[6],10);if(y++,Ie===0&&xe===0)ye.push(Be==="T"?"タッチアウト":"アウト");else{const Pt=Ie===0?V:v[Ie],F=Pt?Pt.name:V.name,G=Ie===0?`打者${F}`:`${Ie}塁ランナー${F}`,te=xe===4?"本塁":xe>0?`${xe}塁`:"";ye.push(`${G}${te}${Be==="T"?"タッチアウト":"アウト"}`),Ie>0&&(v[Ie]=null)}}else if(mt[7]){const Be=mt[7],xe=mt[8].slice(-1),Pt=G=>G==="9"?"その他":ot[G]||"その他",F=We!=null&&We!=="9"?We:xe!=="9"?xe:null;Be==="Th"?(ye.push(`${ot[xe]||""}に送球`),We=xe):Be==="Tb"?(ye.push(`${ot[xe]||""}`),We=xe):Be==="Es"?(ye.push(`${ot[xe]||""}に送球エラー`),ut.push({pos:F||void 0,posName:F?Pt(F):"送球エラー"})):Be==="Ek"||Be==="Ej"?(ye.push(F&&ot[F]?`${ot[F]}エラー`:"エラー"),ut.push({pos:F||void 0,posName:F?Pt(F):"その他"})):Be==="Ec"?ye.push(xe!=="9"&&ot[xe]?`${ot[xe]}送球(野選)`:"送球選択(野選)"):Be==="Eu"&&ye.push("送球間の進塁")}return{msgs:ye,errDetails:ut}}const N=String((e==null?void 0:e.cd)||"").split("=").filter(Boolean);for(const R of N){let V="",Ee="play",ye=!1,ut=[];const We=1-b,Rn=b===0?l:u,mt=b===0?c:m,Be=b===0?m:c,Ie=d[b][f[b]]||{name:"",num:"",id:null};if(/^I([tb])(\d+)$/.test(R)){const F=R.match(/^I([tb])(\d+)$/);b=F[1]==="t"?0:1;const G=parseInt(F[2],10);h=(G-1)*2+b,S=`${G}回${b===0?"表":"ｳﾗ"}`,y=0,g=0,p=0,x=0,v={1:null,2:null,3:null},w=!1,V=`${S} `,Ee="inning_header"}else if(/^A([tb])(\d+)(?:Lb(\d+))?$/.test(R)){const F=R.match(/^A([tb])(\d+)(?:Lb(\d+))?$/),G=parseInt(F[2],10),te=F[1]==="t"?"表":"ｳﾗ",ee=F[3]?` ${yo(parseInt(F[3],10))}ランナー残塁`:"";V=`${G}回${te}終了${ee} `,Ee="inning_end",w&&d[b].length>0&&(f[b]=(f[b]+1)%d[b].length,w=!1)}else if(R==="Ah")V="試合終了 ",Ee="game_end";else if(/^(Am|Ag|Ap|Odp|Sc|Sw|Qw|Qx)/.test(R))V="";else if(R==="Nb")d[b].length>0&&(f[b]=(f[b]+1)%d[b].length),g=0,p=0,x=0,w=!1;else if(R==="Na"){g=0,p=0,x=0,w=!1;const F=f[b]+1,G=d[b][f[b]];V=G?`${F}番${G.name}${G.num?"#"+G.num:""}`:`${F}番`,Ee="batter"}else if(/^Iz/.test(R)){const F=d[b].length||9;v[1]=d[b][(f[b]-1+F)%F],v[2]=d[b][(f[b]-2+F)%F],V="タイブレーク (1･2塁ランナー設定) "}else if(/^P([bslf])$/.test(R)||R==="Px"||R==="Pt")x++,ye=!0,R==="Pb"?(g<4&&g++,V=`[${x}]ボール `):R==="Ps"?(p<3&&p++,V=`[${x}]空振りストライク `):R==="Pl"?(p<3&&p++,V=`[${x}]見逃しストライク `):R==="Pf"?(p<2&&p++,V=`[${x}]ファウル `):R==="Pt"?(p<3&&p++,V=`[${x}]ファウルチップ `):(p<3&&p++,V=`[${x}]バント/カット `);else if(R==="Ko")y++,w=!0,V=`[${Math.max(1,x)}]三振アウト `;else if(/^(Bb|Db|Dn|Dk)/.test(R)){const F=R.slice(0,2);F==="Db"&&x++,F!=="Dk"&&(w=!0);const G={Bb:"フォアボール",Db:`[${x}]デッドボール`,Dn:"打撃妨害",Dk:"ボーク"}[F],te=D(R.slice(2),Ie,F==="Dn"?"1":null);ut=F==="Dn"?[{pos:"1",posName:ot[1]},...te.errDetails]:te.errDetails,V=[G,...te.msgs].join(" ")+" "}else if(/^E([wp])/.test(R)){const F=R[1]==="w"?"ワイルドピッチ":"パスボール",G=D(R.slice(2),Ie,"1");ut=G.errDetails,V=[F,...G.msgs].join(" ")+" "}else if(R==="Kr")V="";else if(/^K([wpt])/.test(R)){w=!0;const F=R[1],G=F==="t"?"振り逃げ失敗":`振り逃げ (${F==="w"?"暴投":"捕逸"})`,te=D(R.slice(2),Ie,"1");ut=te.errDetails,V=[G,...te.msgs].join(" ")+" "}else if(/^H([1-4])([a-z-])([a-z-])(\d)(.*)/.test(R)){const F=R.match(/^H([1-4])([a-z-])([a-z-])(\d)(.*)/);x++,w=!0;const G=parseInt(F[1],10),te=F[2],ee=F[3],le=F[4],Re=F[5];let ht=["","ヒット","ツーベース","スリーベース","ホームラン"][G];G===1&&te==="b"&&ee==="i"?ht="バント内野安打":G===1&&te==="h"&&ee==="i"?ht="強襲ヒット":G===1&&te==="i"?ht="内野安打":G===4&&te==="r"&&(ht="ランニングホームラン");const ro=D(Re,Ie,le);ut=ro.errDetails,V=[`[${x}]${ot[le]||""}${ht}`,...ro.msgs].join(" ")+" "}else if(/^(Gob|Go|Fob|Fof|Fol|Fo)[-]*(\d)?\d?(.*)/.test(R)){const F=R.match(/^(Gob|Go|Fob|Fof|Fol|Fo)[-]*(\d)?\d?(.*)/);x++,w=!0;const G={Go:"ゴロ",Gob:"バントゴロ",Fo:"フライ",Fol:"ライナー",Fof:"ファウルフライ",Fob:"バントフライ"}[F[1]]||"アウト",te=D(F[3]||"",Ie,F[2]);ut=te.errDetails,V=[`[${x}]${F[2]!==void 0&&ot[F[2]]||""}${G}`,...te.msgs].join(" ")+" "}else if(/^Rq(\d)(\d)/.test(R)){const F=R.match(/^Rq(\d)(\d)/);V=`${F[1]==="1"?"キャッチャー":"ピッチャー"}${{1:"1塁",2:"2塁",4:"3塁"}[F[2]]||"塁"}牽制 `,ye=!0}else if(/^Ru(\d+)/.test(R))V=`${yo(parseInt(R.slice(2),10))}ランナースタート `,ye=!0;else if(/^(Rs|Rd|Rc|Rf|Rg|Rr|Rz)(.*)/.test(R)){const F=R.slice(0,2),G={Rs:"盗塁",Rd:"ダブルスチール",Rc:"守備無関心",Rf:"盗塁失敗",Rg:"牽制アウト",Rr:"走塁アウト",Rz:""}[F],te=(F==="Rr"||F==="Rg")&&/^[01]$/.test(R[2])?R[2]:"1",ee=D(R.slice(2),Ie,te);ut=ee.errDetails,V=(G?[G,...ee.msgs]:ee.msgs).join(" ")+" "}else if(/^Sh([0-9a-z])#(\d+):/.test(R)){const[,F,G]=R.match(/^Sh([0-9a-z])#(\d+):/),te=parseInt(F,36),ee=o(G),le=d[b].find(Re=>Re&&Re.ord===te);V=`${te+1}番${(le==null?void 0:le.name)||""}に代打${ee.name}${ee.num?"#"+ee.num:""}`,C(b,te,{...le,ord:te,id:parseInt(G,10),name:ee.name,num:ee.num})}else if(/^Sha#(\d+):/.test(R)){const[,F]=R.match(/^Sha#(\d+):/),G=o(F),te=f[b],ee=d[b][te];V=`${te+1}番${(ee==null?void 0:ee.name)||""}に代打${G.name}${G.num?"#"+G.num:""}`,C(b,(ee==null?void 0:ee.ord)??te,{...ee,ord:(ee==null?void 0:ee.ord)??te,id:parseInt(F,10),name:G.name,num:G.num})}else if(/^Sr([0-9a-z])#(\d+):/.test(R)){const[,F,G]=R.match(/^Sr([0-9a-z])#(\d+):/),te=parseInt(F,36),ee=o(G),le=d[b].find(ht=>ht&&ht.ord===te);let Re="";for(const ht of[1,2,3])((H=v[ht])==null?void 0:H.id)===(le==null?void 0:le.id)&&(Re=`${ht}塁ランナー`,v[ht]={id:parseInt(G,10),name:ee.name,num:ee.num});V=`${Re}${(le==null?void 0:le.name)||""}に代走${ee.name}${ee.num?"#"+ee.num:""}`,C(b,te,{...le,ord:te,id:parseInt(G,10),name:ee.name,num:ee.num})}else if(/^S(ih|ir)(\d)#(\d+):/.test(R)){const[,F,G,te]=R.match(/^S(ih|ir)(\d)#(\d+):/),ee=o(te),le=d[We].find(Re=>Re&&Re.id===parseInt(te,10));le&&(le.pos=parseInt(G,10)),V=`${F==="ih"?"代打":"代走"}${ee.name}が${ot[G]||""}へ`}else if(/^Sk(\d)(\d)#(\d+):/.test(R)){const[,F,G,te]=R.match(/^Sk(\d)(\d)#(\d+):/),ee=o(te),le=d[We].find(Re=>Re&&Re.id===parseInt(te,10));le&&(le.pos=parseInt(G,10)),V=`${ot[F]||""}${ee.name}が${ot[G]||""}へ`}else if(/^Skh(\d)#(\d+):/.test(R)){const[,F,G]=R.match(/^Skh(\d)#(\d+):/),te=o(G),ee=d[We].find(le=>le&&le.id===parseInt(G,10));ee&&(ee.pos=parseInt(F,10)),V=`${te.name}が${ot[F]||""}へ`}else if(/^Sd([0-9a-z])(\d)#(\d+):/.test(R)){const[,F,G,te]=R.match(/^Sd([0-9a-z])(\d)#(\d+):/),ee=parseInt(F,36),le=o(te),Re=d[We].find(ht=>ht&&ht.ord===ee);V=`${ee+1}番${(Re==null?void 0:Re.name)||""}に代わり${le.name}が${ot[G]||""}へ`,C(We,ee,{...Re,ord:ee,pos:parseInt(G,10),id:parseInt(te,10),name:le.name,num:le.num})}else if(/^Sda(\d)#(\d+):/.test(R)){const[,F,G]=R.match(/^Sda(\d)#(\d+):/),te=o(G),ee=10,le=d[We].find(Re=>Re&&Re.ord===ee);V=`${ee+1}番${(le==null?void 0:le.name)||""}に代わり${te.name}が${ot[F]||""}へ`,C(We,ee,{...le,ord:ee,pos:parseInt(F,10),id:parseInt(G,10),name:te.name,num:te.num})}else if(/^W/.test(R)){if(ye=!0,R==="Wtf")V=`${Rn}：チーム初安打 `;else if(/^Wtc(\d+)/.test(R))V=`${Rn}：チーム${R.slice(3)}者連続安打 `;else if(/^Whm(\d+)/.test(R))V=`バッター${Ie.name}：${R.slice(3)}安打 `;else if(/^Wh(\d+)/.test(R))V=`バッター${Ie.name}：猛打賞 `;else if(/^Wkb(\d+)/.test(R))V=`バッター${Ie.name}：三振${R.slice(3)}個目 `;else if(/^Wkc(\d+)/.test(R)){const F=P(We,"0");V=`ピッチャー${(F==null?void 0:F.name)||""}：${R.slice(3)}者連続三振 `}}ut.forEach(F=>{const G=F.pos!==void 0?P(We,F.pos):null;_.push({inning:S,posName:F.posName,fielderName:(G==null?void 0:G.name)||"",play:V.trim(),isHomeFielding:Be})});const xe=$();I.push({inn:h,ball:g,strk:p,out:y,rnr:xe,trun:L[0],brun:L[1],isHomeBatting:mt,isHomeFielding:Be,currentBatterName:Ie.name,codes:[{cd:R,pli:{sPlay:V}}]});const Pt=V.trim();Pt&&E.push({type:Ee,cd:R,inningLabel:S,half:b===0?"top":"bot",isHomeBatting:mt,text:Pt,scoreTop:L[0],scoreBot:L[1],topTeam:l,botTeam:u,ball:g,strk:p,out:y,rnr:xe,basesText:ni(xe),isPitchOnly:ye})}const O=Array.isArray((K=s==null?void 0:s[0])==null?void 0:K[0])?s[0][0]:[],A=Array.isArray((j=s==null?void 0:s[0])==null?void 0:j[1])?s[0][1]:[];let k=7;for(let R=Math.max(O.length,A.length)-1;R>=0;R--)if(O[R]!==void 0&&O[R]!==-1||A[R]!==void 0&&A[R]!==-1){k=Math.max(7,R+1);break}const B=R=>R==null||R===-1?"":R===300?"x":R>=200?`${R-200}x`:String(R);return{meta:{gid:e==null?void 0:e.gid,date:(e==null?void 0:e.date)||"",title:(e==null?void 0:e.tt)||(t==null?void 0:t.title)||"",stadium:(e==null?void 0:e.pa)||(t==null?void 0:t.stadi)||"",start:(t==null?void 0:t.start)||"",end:(t==null?void 0:t.end)||"",weather:(t==null?void 0:t.weath)||"",topTeam:l,botTeam:u,isHomeTop:c,isHomeBot:m,homeTid:c&&!m?((re=n[0])==null?void 0:re.id)??((oe=i[0])==null?void 0:oe.id)??null:m&&!c?((ge=n[1])==null?void 0:ge.id)??(($e=i[1])==null?void 0:$e.id)??null:null,ti:(e==null?void 0:e.ti)||"",bi:(e==null?void 0:e.bi)||"",maxInnings:k,topInnings:Array.from({length:k},(R,V)=>B(O[V])),botInnings:Array.from({length:k},(R,V)=>B(A[V])),topSum:{r:((de=(Ve=s==null?void 0:s[1])==null?void 0:Ve[0])==null?void 0:de[0])??L[0],h:((Me=(Ze=s==null?void 0:s[1])==null?void 0:Ze[0])==null?void 0:Me[1])??0,b:((nn=(Jt=s==null?void 0:s[1])==null?void 0:Jt[0])==null?void 0:nn[2])??0,e:((Yt=(Tt=s==null?void 0:s[1])==null?void 0:Tt[0])==null?void 0:Yt[3])??0},botSum:{r:((kt=(Dt=s==null?void 0:s[1])==null?void 0:Dt[1])==null?void 0:kt[0])??L[1],h:((rt=(qe=s==null?void 0:s[1])==null?void 0:qe[1])==null?void 0:rt[1])??0,b:((Z=(ct=s==null?void 0:s[1])==null?void 0:ct[1])==null?void 0:Z[2])??0,e:((Ct=(De=s==null?void 0:s[1])==null?void 0:De[1])==null?void 0:Ct[3])??0}},timeline:E,pcl:I,errorEvents:_,fld:(e==null?void 0:e.fld)||[],playerMap:r}}function qr(e,t=!1,n="all"){const{meta:a,timeline:s}=e,r=[];r.push("=================================================="),r.push(`試合戦績文字起こし: ${a.topTeam} vs ${a.botTeam}`),r.push(`日時: ${a.date||"不明"}${a.start?` (${a.start}〜${a.end||""})`:""} / 球場: ${a.stadium||"不明"} / 大会: ${a.title||"記録"}`),r.push("=================================================="),r.push("");const o=Array.from({length:a.maxInnings},(d,l)=>String(l+1));r.push(["チーム",...o,"R","H","B","E"].join(" | ")),r.push([a.topTeam,...a.topInnings.map(d=>d||"-"),a.topSum.r,a.topSum.h,a.topSum.b,a.topSum.e].join(" | ")),r.push([a.botTeam,...a.botInnings.map(d=>d||"-"),a.botSum.r,a.botSum.h,a.botSum.b,a.botSum.e].join(" | ")),a.ti&&r.push(a.ti),a.bi&&r.push(a.bi),r.push("");const i=(d,l)=>{const u=Math.max(0,Math.min(l,d||0));return"●".repeat(u)+"○".repeat(l-u)};return s.forEach(d=>{if(!(n!=="all"&&d.inningLabel!==n)&&!(!t&&d.isPitchOnly))if(d.type==="inning_header")r.push(`
--- ${d.text} ---`);else if(d.type==="batter")r.push(`■ ${d.text}`);else if(d.type==="inning_end"||d.type==="game_end")r.push(`  ▶ ${d.text} (${a.topTeam} ${d.scoreTop}-${d.scoreBot} ${a.botTeam})`);else{const l=t?`[B:${i(d.ball,4)} S:${i(d.strk,3)} O:${i(d.out,3)}]`:`[O:${i(d.out,3)}]`,u=`${a.topTeam} ${d.scoreTop}-${d.scoreBot} ${a.botTeam} ${l} ${d.basesText}`;r.push(`  ${d.text}`),r.push(`    ${u}`)}}),r.join(`
`)}function Kd(){const e=Ut.length>0?Ut:Zt;if(Ut.length>0)return e;const t=new Set((jt||[]).map(s=>String(s.id))),n=new Set((Gt.games||[]).map(s=>String(s.id))),a=new Set((Gt.games||[]).map(s=>`${At(s.date)}_${(s.team_first||"").trim()}_${(s.team_second||"").trim()}`));return n.size===0&&jt.length>0?[]:e.filter(s=>{if(jt.length===0)return!0;const r=s.gid!==void 0&&s.gid!==null?String(s.gid):"";if(r&&t.has(r))return n.has(r);const o=`${At(s.date)}_${(s.tn||"").trim()}_${(s.bn||"").trim()}`;return a.has(o)})}function zn(e=!0,t=null){const n=document.getElementById("detail-db-status-badge"),a=document.getElementById("btn-detail-exit-preview"),s=document.getElementById("detail-empty-notice"),r=document.getElementById("detail-scope-select"),o=document.getElementById("detail-games-quicklist"),i=document.getElementById("detail-jump-transcript-bar"),d=document.getElementById("detail-team-overview"),l=document.getElementById("detail-analysis-dashboard"),u=document.getElementById("detail-transcript-panel");if(!r)return;const c=Kd(),m=Ut.length>0;if(n&&(n.textContent=m?`一時プレビュー表示中 (${c.length}試合)`:`DB保存詳細データ: 全${Zt.length}試合（フィルタ一致: ${c.length}試合 / 集計対象: ${(Gt.games||[]).length}試合）`),a==null||a.classList.toggle("hidden",!m),c.length===0){s==null||s.classList.remove("hidden"),o==null||o.classList.add("hidden"),i==null||i.classList.add("hidden"),d==null||d.classList.add("hidden"),l==null||l.classList.add("hidden"),u==null||u.classList.add("hidden"),r.innerHTML='<option value="">表示できる詳細データがありません</option>';return}s==null||s.classList.add("hidden");const f=t||(e?r.value:"all")||"all",b=[`<option value="all">📊 フィルタ一致 全試合合算 (${c.length}試合) ※選手打撃・打球方向・エラー傾向</option>`,...c.map(y=>{const x=Wn(y);return`<option value="${y.gid}">📋 ${X(y.date||"日付不明")} | ${X(y.tn)} ${X(x)} ${X(y.bn)} (${X(y.tt||"試合")})</option>`})].join("");r.innerHTML=b,f==="all"||c.some(y=>String(y.gid)===String(f))?r.value=f:r.value="all";const h=r.value,p=(h==="all"?c:c.filter(y=>String(y.gid)===String(h))).map(y=>ai(y));h!=="all"&&p.length===1?(In=p[0],qn="all",Hr(),u==null||u.classList.remove("hidden"),i==null||i.classList.remove("hidden"),o==null||o.classList.add("hidden")):(In=null,u==null||u.classList.add("hidden"),i==null||i.classList.add("hidden"),o&&(o.innerHTML=`
                <div class="text-xs font-bold text-gray-700 mb-2">📝 試合ごとのスコアボード＆戦績文字起こしを見る（クリックで切り替え）:</div>
                <div class="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto">
                    ${c.map(y=>{const x=Wn(y);return`<button type="button" data-quick-gid="${y.gid}" class="text-xs px-2.5 py-1 rounded-lg border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100 text-indigo-900 font-semibold transition-colors">${X(y.date||"")} ${X(y.tn)} ${X(x)} ${X(y.bn)}</button>`}).join("")}
                </div>
            `,o.classList.remove("hidden"),o.querySelectorAll("button[data-quick-gid]").forEach(y=>{y.addEventListener("click",()=>{var x;zn(!0,y.dataset.quickGid),(x=document.getElementById("detail-transcript-panel"))==null||x.scrollIntoView({behavior:"smooth",block:"start"})})}))),vt=si(p),d==null||d.classList.remove("hidden"),l==null||l.classList.remove("hidden"),tl(vt),ri()}function Hr(){const e=In;if(!e)return;const{meta:t,timeline:n}=e;document.getElementById("detail-transcript-title").textContent=`📋 ${t.topTeam} ${t.topSum.r} - ${t.botSum.r} ${t.botTeam}`,document.getElementById("detail-transcript-meta").textContent=`${t.date||""}${t.start?` (${t.start}〜${t.end||""})`:""} | ${t.title||"記録"} | 球場: ${t.stadium||"不明"}${t.weather?` | 天候: ${t.weather}`:""}`;const a=document.getElementById("detail-scoreboard-table");if(a){const c=Array.from({length:t.maxInnings},(b,h)=>`<th class="p-1.5 border bg-gray-100 w-7">${h+1}</th>`).join(""),m=t.topInnings.map(b=>`<td class="p-1.5 border">${X(b)}</td>`).join(""),f=t.botInnings.map(b=>`<td class="p-1.5 border">${X(b)}</td>`).join("");a.innerHTML=`
            <thead>
                <tr>
                    <th class="p-1.5 border bg-gray-100 text-left min-w-[120px]">チーム</th>
                    ${c}
                    <th class="p-1.5 border bg-gray-200 font-black w-8">R</th>
                    <th class="p-1.5 border bg-gray-200 font-bold w-8">H</th>
                    <th class="p-1.5 border bg-gray-200 font-bold w-8">B</th>
                    <th class="p-1.5 border bg-gray-200 font-bold w-8">E</th>
                </tr>
            </thead>
            <tbody>
                <tr class="${t.isHomeTop?"bg-purple-50/60 font-bold":"bg-white"}">
                    <td class="p-1.5 border text-left ${t.isHomeTop?"text-purple-800 font-black":"text-green-800 font-bold"}">${X(t.topTeam)}</td>
                    ${m}
                    <td class="p-1.5 border font-black bg-gray-50">${t.topSum.r}</td>
                    <td class="p-1.5 border bg-gray-50">${t.topSum.h}</td>
                    <td class="p-1.5 border bg-gray-50">${t.topSum.b}</td>
                    <td class="p-1.5 border bg-gray-50">${t.topSum.e}</td>
                </tr>
                <tr class="${t.isHomeBot?"bg-purple-50/60 font-bold":"bg-white"}">
                    <td class="p-1.5 border text-left ${t.isHomeBot?"text-purple-800 font-black":"text-green-800 font-bold"}">${X(t.botTeam)}</td>
                    ${f}
                    <td class="p-1.5 border font-black bg-gray-50">${t.botSum.r}</td>
                    <td class="p-1.5 border bg-gray-50">${t.botSum.h}</td>
                    <td class="p-1.5 border bg-gray-50">${t.botSum.b}</td>
                    <td class="p-1.5 border bg-gray-50">${t.botSum.e}</td>
                </tr>
            </tbody>
        `}const s=document.getElementById("detail-battery-hr-info");if(s){const c=[];t.ti&&c.push(`<div>${X(t.ti)}</div>`),t.bi&&c.push(`<div>${X(t.bi)}</div>`),s.innerHTML=c.join(""),s.classList.toggle("hidden",c.length===0)}const r=document.getElementById("detail-transcript-half-tabs");if(r){const c=[];n.forEach(f=>{f.type==="inning_header"&&!c.includes(f.inningLabel)&&c.push(f.inningLabel)});const m=(f,b)=>{const h=qn===f;return`<button type="button" data-half-filter="${X(f)}" class="px-2.5 py-1 rounded-full text-xs font-bold border transition-colors ${h?"bg-emerald-700 text-white border-emerald-700":"bg-white text-gray-700 border-gray-300 hover:bg-gray-100"}">${X(b)}</button>`};r.innerHTML=m("all","試合全体")+c.map(f=>m(f,f)).join(""),r.querySelectorAll("button[data-half-filter]").forEach(f=>{f.addEventListener("click",()=>{qn=f.dataset.halfFilter,Hr()})})}const o=document.getElementById("detail-transcript-timeline");if(!o)return;const i=n.filter(c=>!(qn!=="all"&&c.inningLabel!==qn||!qa&&c.isPitchOnly)),d=c=>{const m=c&1?"#f59e0b":"#ffffff",f=c&2?"#f59e0b":"#ffffff",b=c&4?"#f59e0b":"#ffffff";return`<svg viewBox="0 0 36 24" class="w-8 h-5 inline-block align-middle shrink-0" aria-label="${X(ni(c))}">
            <polygon points="18,2 23,7 18,12 13,7" fill="${f}" stroke="#9ca3af" stroke-width="1.2"/>
            <polygon points="25,9 30,14 25,19 20,14" fill="${m}" stroke="#9ca3af" stroke-width="1.2"/>
            <polygon points="11,9 16,14 11,19 6,14" fill="${b}" stroke="#9ca3af" stroke-width="1.2"/>
        </svg>`},l=(c,m,f,b,h)=>{const g=Math.max(0,Math.min(b,f||0)),p=Array.from({length:b},(y,x)=>`<span class="inline-block w-2.5 h-2.5 rounded-full border ${x<g?h:"bg-white border-gray-300"}"></span>`).join("");return`<span class="inline-flex items-center gap-0.5 shrink-0" data-count-type="${c}"><span class="inline-block w-2.5 text-center font-black text-[11px] leading-none mr-0.5 ${m}">${c}</span>${p}</span>`},u=c=>{if(!qa)return`<span class="inline-flex items-center shrink-0" title="O:${c.out||0}">${l("O","text-red-600",c.out,3,"bg-red-500 border-red-600")}</span>`;const m=Math.max(0,Math.min(4,c.ball||0)),f=Math.max(0,Math.min(3,c.strk||0)),b=Math.max(0,Math.min(3,c.out||0));return`<span class="inline-flex items-center gap-x-2 shrink-0" title="B:${m} S:${f} O:${b}">${l("B","text-green-700",m,4,"bg-green-500 border-green-600")}${l("S","text-amber-600",f,3,"bg-amber-400 border-amber-500")}${l("O","text-red-600",b,3,"bg-red-500 border-red-600")}</span>`};o.innerHTML=i.map(c=>c.type==="inning_header"?`<div class="bg-amber-50 border border-amber-200 text-amber-950 font-black px-3 py-1.5 rounded text-sm mt-2">${X(c.text)}</div>`:c.type==="batter"?`<div class="bg-emerald-900 text-white font-bold px-3 py-1.5 rounded text-xs tracking-wide">${X(c.text)}</div>`:c.type==="inning_end"||c.type==="game_end"?`<div class="bg-gray-200 text-gray-800 font-bold px-3 py-1 rounded text-xs flex justify-between items-center">
                <span>${X(c.text)}</span>
                <span class="text-[11px] text-gray-600">${X(c.topTeam)} ${c.scoreTop}-${c.scoreBot} ${X(c.botTeam)}</span>
            </div>`:`<div class="border px-3 py-2 rounded shadow-2xs ${c.isPitchOnly?"bg-gray-50 border-gray-200 text-gray-600":"bg-white border-emerald-200 text-emerald-950"}">
            <div class="text-xs font-bold">${X(c.text)}</div>
            <div class="text-[11px] text-gray-600 mt-1 flex flex-wrap items-center justify-between gap-2">
                <span>${X(c.topTeam)} <strong class="text-gray-900">${c.scoreTop}-${c.scoreBot}</strong> ${X(c.botTeam)}</span>
                <span class="ml-auto flex flex-wrap items-center justify-end gap-2 shrink-0">${u(c)}<span class="inline-flex items-center gap-1 w-[104px] shrink-0" data-runner-slot="fixed">${d(c.rnr)}<span class="text-[10px] text-gray-500 whitespace-nowrap">${X(c.basesText)}</span></span></span>
            </div>
        </div>`).join("")}async function Qd(){if(!In)return;const e=qr(In,qa,qn);try{await navigator.clipboard.writeText(e),alert("試合経過のテキストをクリップボードにコピーしました。")}catch{alert("クリップボードへのコピーに失敗しました。ダウンロードボタンをご利用ください。")}}function Xd(){if(!In)return;const{meta:e}=In,t=qr(In,qa,qn),n=(e.date||"").replace(/[^0-9]/g,"")||String(e.gid||"game");Fs("\uFEFF"+t,"text/plain;charset=utf-8;",`戦績文字起こし_${n}_${e.topTeam}_vs_${e.botTeam}.txt`)}function Zd(){const e=document.getElementById("detail-analysis-file");if(!e||!e.files||e.files.length===0)return alert("ファイルを選択してください。");const t=e.files[0],n=new FileReader;n.onload=function(a){var s;try{const r=String(a.target.result||"").replace(/^\uFEFF/,""),o=JSON.parse(r);if(Array.isArray(o.game)?o.game.length>0:!!(o.game||o.cd&&o.cf)){Ut=Xo(o).gameDetails,zn(!1,Ut.length===1?String(Ut[0].gid):"all");return}const d=el(o);if(!d)return alert("詳細データのパースに失敗しました (game配列またはsysdata23が見つかりません)。");vt=d,(s=document.getElementById("detail-analysis-dashboard"))==null||s.classList.remove("hidden"),ri()}catch(r){console.error(r),alert("JSONデータのパースに失敗しました。ファイル形式を確認してください。")}},n.readAsText(t)}function si(e){const t={innings:{},batters:{},batterDisplayNames:{},steals:{},errors:{byInning:{},byPosition:{},byPlayer:{}},counts:{}},n=r=>{const o=String(r).match(/^(\d+回)/),i=o?o[1]:r;return t.innings[i]||(t.innings[i]={ourRuns:0,oppRuns:0,outs:{strikeout:0,groundout:0,flyout:0,other:0}}),t.innings[i]},a=r=>{const o=$n(r);return o?(t.batters[o]||(t.batterDisplayNames[o]=r,t.batters[o]={pa:0,ab:0,hits:0,strikeout:0,walk:0,groundout:0,flyout:0,otherout:0,rbi:0,chances:{pa:0,hits:0,rbi:0},directions:{left:0,center:0,right:0,inner:0,other:0},counts:{}}),t.batters[o]):null},s=r=>[2,3,4,5,6,7].includes(r);return e.forEach(r=>{var v,L;const{meta:o,pcl:i,errorEvents:d,fld:l,playerMap:u}=r,c=o.isHomeTop&&!o.isHomeBot||!o.isHomeTop&&o.isHomeBot;if(e.length>1){const w=(o.topTeam||"").trim(),S=(o.botTeam||"").trim();if(w==="ありんこ"||w==="アントス"||S==="ありんこ"||S==="アントス"||o.isHomeTop&&o.isHomeBot||(o.title||"").includes("紅白"))return}for(let w=0;w<o.maxInnings;w++){const S=o.topInnings[w],I=o.botInnings[w];if(!S&&!I)continue;const E=n(`${w+1}回`),_=S&&S!=="x"&&parseInt(S,10)||0,$=I&&I!=="x"&&parseInt(I,10)||0;o.isHomeTop?(E.ourRuns+=_,E.oppRuns+=$):o.isHomeBot?(E.ourRuns+=$,E.oppRuns+=_):E.ourRuns+=_+$}const m=new Map;let f=0;d.forEach(w=>{if(c&&!w.isHomeFielding)return;f++,t.errors.byInning[w.inning]=(t.errors.byInning[w.inning]||0)+1;const S=w.posName||"その他";if(t.errors.byPosition[S]=(t.errors.byPosition[S]||0)+1,w.fielderName){const I=$n(w.fielderName);m.set(I,(m.get(I)||0)+1),t.errors.byPlayer[I]||(t.errors.byPlayer[I]=[]),t.errors.byPlayer[I].push({inning:`${o.date?o.date+" ":""}${w.inning}`,play:`[${S}] ${w.play}`})}});const b=o.isHomeTop?((v=o.topSum)==null?void 0:v.e)||0:o.isHomeBot&&((L=o.botSum)==null?void 0:L.e)||0;if(Array.isArray(l)&&(f===0||b>0&&f<b)){const w=new Map;l.forEach(S=>{var C,D;if(o.homeTid!=null&&S.tid!=null&&String(S.tid)!==String(o.homeTid))return;const I=Array.isArray(S.st)&&parseInt(S.st[4],10)||0;if(I<=0)return;const E=((C=u.get(parseInt(S.pid,10)))==null?void 0:C.name)||((D=$t.find(N=>N.id==S.pid))==null?void 0:D.name);if(!E)return;const _=$n(E),$=Qo[S.st[0]]||"守備";w.has(_)||w.set(_,{total:0,items:[]});const P=w.get(_);P.total+=I,P.items.push({posLabel:$,cnt:I})}),w.forEach((S,I)=>{let E=S.total-(m.get(I)||0);E<=0||(t.errors.byPlayer[I]||(t.errors.byPlayer[I]=[]),S.items.forEach(({posLabel:_,cnt:$})=>{const P=Math.min(E,$);for(let C=0;C<P;C++)t.errors.byPosition[_]=(t.errors.byPosition[_]||0)+1,t.errors.byInning.記録集計=(t.errors.byInning.記録集計||0)+1,t.errors.byPlayer[I].push({inning:o.date||"試合内",play:`記録失策 (${_})`});E-=P}))})}let h="1回表",g=null,p=null,y=0,x=0;i.forEach(w=>{const S=w.rnr,I=!c||w.isHomeBatting;(w.codes||[]).forEach(E=>{var N;const _=E.cd||"",$=(((N=E.pli)==null?void 0:N.sPlay)||"").trim();if(!$){y=w.ball,x=w.strk;return}const P=$.match(/^(\d+回(?:表|ｳﾗ|裏))/);P&&(h=P[1]);const C=$.match(/^\d+番(.+?)(?:#\d+)?$/);if(C){I?(g=C[1].trim(),p=a(g),p&&(p.pa++,s(S)&&p.chances.pa++)):(g=null,p=null),y=0,x=0;return}const D=$.match(/^\d+番.+?に代打(.+?)(?:#\d+)?$/);if(D&&I&&(g=D[1].trim(),p=a(g)),I&&(_.startsWith("Rs")||_.startsWith("Rf")||_.startsWith("Rd")||$.includes("盗塁"))){const O=$.match(/(?:ランナー|打者)([^0-9\s]+(?:\s[^0-9\s]+)?)(?:\d+塁|本塁|$)/);if(O){const A=$n(O[1]);A&&A!=="打者"&&(t.steals[A]||(t.steals[A]={attempts:0,success:0,fail:0}),t.steals[A].attempts++,$.includes("失敗")||$.includes("アウト")?t.steals[A].fail++:t.steals[A].success++)}}if(I&&p){const O=$.match(/生還/g);if(O&&!_.startsWith("Ew")&&!_.startsWith("Ep")&&!_.startsWith("Dk")&&!_.startsWith("Rs")&&(p.rbi+=O.length,s(S)&&(p.chances.rbi+=O.length)),/^(H[1-4]|Go|Gob|Fo|Fob|Fof|Fol|Ko|Bb|Db|K[wpt])/.test(_)){const B=`${Math.min(3,y)}-${Math.min(2,x)}`;t.counts[B]||(t.counts[B]={pa:0,hits:0}),t.counts[B].pa++,/^H[1-4]/.test(_)&&t.counts[B].hits++,p.counts[B]||(p.counts[B]={pa:0,hits:0}),p.counts[B].pa++,/^H[1-4]/.test(_)&&p.counts[B].hits++}const k=n(h);/^H[1-4]/.test(_)?(p.hits++,p.ab++,s(S)&&p.chances.hits++,$.includes("レフト")?p.directions.left++:$.includes("センター")?p.directions.center++:$.includes("ライト")?p.directions.right++:$.includes("内野")||/ピッチャー|キャッチャー|ファースト|セカンド|サード|ショート/.test($)?p.directions.inner++:p.directions.other++):/^(Bb|Db)/.test(_)?p.walk++:_==="Ko"||/^K[wpt]/.test(_)?(p.strikeout++,p.ab++,k.outs.strikeout++):/^Gob?/.test(_)?(_.includes("Cb")||p.ab++,p.groundout++,k.outs.groundout++,$.includes("サード")||$.includes("ショート")?p.directions.left++:$.includes("セカンド")||$.includes("ファースト")?p.directions.right++:p.directions.inner++):/^Fo/.test(_)&&(p.flyout++,_.includes("Cf")||p.ab++,k.outs.flyout++,$.includes("レフト")?p.directions.left++:$.includes("センター")?p.directions.center++:$.includes("ライト")?p.directions.right++:p.directions.inner++)}y=w.ball,x=w.strk})})}),t}function el(e){const t=e!=null&&e.sys?e.sys.find(a=>a.ke==="sysdata23"):null;if(!t||!t.va)return null;const n=it(t.va,null);return!n||!Array.isArray(n.pcl)?null:si([{meta:{date:"",isHomeTop:!1,isHomeBot:!1,maxInnings:0,topInnings:[],botInnings:[]},pcl:n.pcl,errorEvents:[],fld:[],playerMap:new Map}])}async function tl(e){if(!e)return;await Ka();const t=Object.keys(e.innings).sort((o,i)=>(parseInt(o,10)||99)-(parseInt(i,10)||99)),n=t.map(o=>e.innings[o].ourRuns),a=t.map(o=>e.innings[o].oppRuns);Rt.innings&&Rt.innings.destroy();const s=document.getElementById("chart-detail-innings");s&&(Rt.innings=new window.Chart(s.getContext("2d"),{type:"bar",data:{labels:t,datasets:[{label:"自チーム得点",data:n,backgroundColor:"rgba(16, 185, 129, 0.75)"},{label:"失点",data:a,backgroundColor:"rgba(239, 68, 68, 0.75)"}]},options:{responsive:!0,maintainAspectRatio:!1,scales:{y:{beginAtZero:!0,ticks:{stepSize:1}}}}}));const r=document.getElementById("detail-team-errors-summary");if(r){const o=Object.entries(e.errors.byPosition).sort((u,c)=>c[1]-u[1]),i=u=>{const c=String(u).match(/^(\d+)回(表|ｳﾗ|裏)?/);return c?parseInt(c[1],10)*10+(c[2]==="表"?0:1):9999},d=Object.entries(e.errors.byInning).sort((u,c)=>i(u[0])-i(c[0])||u[0].localeCompare(c[0])),l=o.reduce((u,[,c])=>u+c,0);o.length===0?r.innerHTML='<div class="text-gray-400 text-center py-6">対象試合で記録されたエラーはありません</div>':r.innerHTML=`
                <div class="flex items-center justify-between text-[11px] font-bold text-yellow-900 bg-yellow-100/70 border border-yellow-200 rounded px-2.5 py-1 mb-2">
                    <span>総記録エラー数</span>
                    <span class="text-sm font-black">${l} 件</span>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3">
                    ${o.map(([u,c])=>`
                        <div class="bg-yellow-50 border border-yellow-200 rounded p-2 text-center">
                            <div class="text-[11px] font-bold text-yellow-800">${X(u)}</div>
                            <div class="text-lg font-black text-yellow-700">${c} 件</div>
                        </div>
                    `).join("")}
                </div>
                <div class="text-[11px] text-gray-600 border-t pt-2">
                    <strong>発生イニング別:</strong> ${d.map(([u,c])=>`${X(u)}(${c})`).join(" / ")}
                </div>
            `}}function ri(){if(!vt)return;const e=document.getElementById("detail-player-select");if(!e)return;const t=$t.map(o=>$n(o.name)),n=Object.keys(vt.batters),a=n.filter(o=>t.length===0?!0:t.some(i=>i&&(o.includes(i)||i.includes(o)))),s=(a.length>0?a:n).sort((o,i)=>(vt.batterDisplayNames[o]||o).localeCompare(vt.batterDisplayNames[i]||i));if(s.length===0){e.innerHTML='<option value="">該当する選手がいません</option>';return}const r=e.value;e.innerHTML=s.map(o=>`<option value="${X(o)}">${X(vt.batterDisplayNames[o]||o)}</option>`).join(""),r&&s.includes(r)&&(e.value=r),e.onchange=function(o){xo(o.target.value)},xo(e.value||s[0])}async function xo(e){if(!vt||!e)return;await Ka();const t=$n(e),n=vt.batters[t]||vt.batters[e]||{pa:0,ab:0,hits:0,strikeout:0,walk:0,groundout:0,flyout:0,otherout:0,rbi:0,chances:{pa:0,hits:0},directions:{left:0,center:0,right:0,inner:0,other:0},counts:{}};document.getElementById("stat-p-hits").textContent=n.hits,document.getElementById("stat-p-strikeouts").textContent=n.strikeout,document.getElementById("stat-p-groundouts").textContent=n.groundout,document.getElementById("stat-p-flyouts").textContent=n.flyout,document.getElementById("stat-p-walks").textContent=n.walk||0,document.getElementById("stat-p-others").textContent=n.otherout;const a=n.ab||Math.max(0,n.pa-(n.walk||0)),s=a>0?n.hits/a:0;document.getElementById("stat-p-avg").textContent=s.toFixed(3).replace(/^0/,""),Rt.playerBattingResult&&Rt.playerBattingResult.destroy();const r=document.getElementById("chart-detail-player-batting-result").getContext("2d");Rt.playerBattingResult=new window.Chart(r,{type:"doughnut",data:{labels:["安打","三振","ゴロ","フライ","四死球","他"],datasets:[{data:[n.hits,n.strikeout,n.groundout,n.flyout,n.walk||0,n.otherout],backgroundColor:["#10B981","#EF4444","#FBBF24","#3B82F6","#6366F1","#9CA3AF"]}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1}}}}),Rt.playerDirection&&Rt.playerDirection.destroy();const o=[n.directions.left,n.directions.center,n.directions.right,n.directions.inner,n.directions.other],i=document.getElementById("chart-detail-player-direction").getContext("2d");Rt.playerDirection=new window.Chart(i,{type:"doughnut",data:{labels:["レフト方向","センター方向","ライト方向","内野・投捕","その他"],datasets:[{data:o,backgroundColor:["#EC4899","#3B82F6","#14B8A6","#F59E0B","#8B5CF6"]}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"bottom",labels:{boxWidth:10,font:{size:10}}}}}});const d=n.chances.pa,l=n.chances.hits,u=d>0?l/d:0;document.getElementById("stat-p-chance-avg").textContent=u.toFixed(3).replace(/^0/,""),document.getElementById("stat-p-chance-detail").textContent=`${d}打席 ${l}安打`,document.getElementById("stat-p-rbi").textContent=n.rbi;let c=vt.steals[t]||{attempts:0,success:0};if(c.attempts===0){const v=Object.keys(vt.steals).find(L=>t.includes(L)||L.includes(t));v&&(c=vt.steals[v])}const m=c.attempts>0?c.success/c.attempts*100:0;document.getElementById("stat-p-steal-rate").textContent=m.toFixed(1)+"%",document.getElementById("stat-p-steal-detail").textContent=`成功 ${c.success} / 企図 ${c.attempts}`;const f=vt.errors.byPlayer[t]||[];document.getElementById("stat-p-errors-count").textContent=`${f.length} 件`;const b=document.getElementById("stat-p-errors-detail");b&&(f.length===0?b.innerHTML='<div class="text-gray-400 text-center py-2">対象期間・試合でエラーの記録はありません</div>':b.innerHTML=f.map(v=>`
                <div class="border-b pb-1 last:border-0 mb-1">
                    <span class="font-bold text-blue-600 bg-blue-50 px-1 rounded">${X(v.inning)}</span>
                    <span class="text-gray-700">${X(v.play)}</span>
                </div>
            `).join(""));const h=n.counts||{},g=["0-0","1-0","2-0","3-0","0-1","1-1","2-1","3-1","0-2","1-2","2-2","3-2"],p=g.map(v=>h[v]?h[v].pa:0),y=g.map(v=>h[v]?h[v].hits:0);Rt.playerCount&&Rt.playerCount.destroy();const x=document.getElementById("chart-detail-player-count").getContext("2d");Rt.playerCount=new window.Chart(x,{type:"bar",data:{labels:g.map(v=>v+" count"),datasets:[{label:"打席数",data:p,backgroundColor:"rgba(99, 102, 241, 0.6)"},{label:"安打数",data:y,backgroundColor:"rgba(16, 185, 129, 0.8)"}]},options:{responsive:!0,maintainAspectRatio:!1,scales:{y:{beginAtZero:!0,ticks:{stepSize:1}}}}})}const nl="https://arcdgbzqfengqyvfbodt.supabase.co",al="sb_publishable_Ei6ti5lKjAECmi36haftpw_DQsKMp4p";let Ke=null;try{!window.supabaseClient&&window.supabase&&window.supabase.createClient&&(window.supabaseClient=window.supabase.createClient(nl,al)),Ke=window.supabaseClient}catch(e){console.error("Supabase Client initialize error:",e)}let Fe=[],Ge="team_default",Vt=[],Qe=[],je=[],bt="",us=null;function ea(){return Fe.find(e=>e.id===Ge)||Fe[0]||{id:"team_default",name:"ありんこアントス (A軍)"}}function ta(){return Qe.filter(e=>(e.teamId||"team_default")===Ge)}function sl(){if(!us){const e=ea();us={id:"",name:"新規配置データ",teamId:Ge,mode:pe,basePositions:{},customSubstitutions:[],battingOrder:{},playerSnapshots:{},headerInfo:{date:"",tournament:"",teamHome:e.name||"ありんこアントス",teamVisitor:"",manager:"",captain:"",scorer:"",stadium:"",time:""}}}return us}function Te(){return je.find(e=>e.id===bt)||sl()}let Ue=null,Ne=null,pe=9;const pn={p:"投手",c:"捕手","1b":"一塁手","2b":"二塁手","3b":"三塁手",ss:"遊撃手",lf:"左翼手",cf:"中堅手",rf:"右翼手",dh:"指名打者"},da={p:"1",c:"2","1b":"3","2b":"4","3b":"5",ss:"6",lf:"7",cf:"8",rf:"9",dh:"DH"},rl={1:"p",2:"c",3:"1b",4:"2b",5:"3b",6:"ss",7:"lf",8:"cf",9:"rf",10:"dh",d:"dh",dh:"dh",DH:"dh"},en=["p","c","1b","2b","3b","ss","lf","cf","rf"],tn=["p","c","1b","2b","3b","ss","lf","cf","rf","dh"];async function ms(){try{if(Vl(),await il(),Dn(),Hs(),Ia(),je.length>0){bt=je[0].id;const e=document.getElementById("sim-pattern-select");e&&(e.value=bt);const t=Te();t&&(pe=t.mode||9,t.teamId&&Fe.some(n=>n.id===t.teamId)&&(Ge=t.teamId,Dn()))}Cn(),$s("setup"),Xe(),we()}catch(e){console.error("Fatal initialization error:",e),alert(`アプリケーションの初期化中にエラーが発生しました。
詳細: `+e.message)}}function ol(e){return e&&(e.basePositions||(e.basePositions={}),e.customSubstitutions||(e.customSubstitutions=[]),e.battingOrder||(e.battingOrder={}),e.headerInfo||(e.headerInfo={}),e.teamId||(e.teamId=e.headerInfo.teamId||"team_default"),e.mode===void 0&&(e.mode=9),e.playerSnapshots||(e.playerSnapshots=e.headerInfo.playerSnapshots||{}),e)}function qs(e,t=!1){const n=e&&!t&&e.playerSnapshots?{...e.playerSnapshots}:{},a=new Set;return e&&(e.basePositions&&Object.values(e.basePositions).forEach(r=>r&&a.add(r)),e.battingOrder&&Object.values(e.battingOrder).forEach(r=>r&&a.add(r)),e.customSubstitutions&&e.customSubstitutions.forEach(r=>{var o,i;r.type==="sub"&&((o=r.details)!=null&&o.outPlayerId&&a.add(r.details.outPlayerId),(i=r.details)!=null&&i.inPlayerId&&a.add(r.details.inPlayerId))})),ta().forEach(r=>a.add(r.id)),a.forEach(r=>{if(t||!n[r]){const o=Qe.find(i=>i.id===r);o&&(n[r]={id:o.id,name:o.name,number:o.number||""})}}),n}function Nt(e,t=null){if(!e)return null;const n=t||Te();if(n&&n.playerSnapshots&&n.playerSnapshots[e])return n.playerSnapshots[e];const a=Qe.find(s=>s.id===e);return a||{id:e,name:"未配置選手",number:""}}async function il(){let e=!1;if(Ke)try{const{data:t,error:n}=await Ke.from("sim_players").select("*").order("created_at",{ascending:!0}),{data:a,error:s}=await Ke.from("sim_patterns").select("*").order("created_at",{ascending:!1}),{data:r}=await Ke.from("master_data").select("data").eq("key","SIM_TEAMS").single(),{data:o}=await Ke.from("master_data").select("data").eq("key","SIM_TEMPLATES").single(),{data:i}=await Ke.from("master_data").select("data").eq("key","SIM_PLAYERS_MAP").single();if(r&&Array.isArray(r.data)&&r.data.length>0?Fe=r.data:Fe=[{id:"team_default",name:"ありんこアントス (A軍)"},{id:"team_b",name:"ありんこアントス (B軍・ジュニア)"}],Ge=Fe[0].id,o&&Array.isArray(o.data)?Vt=o.data:Vt=[],!n&&!s&&t&&a){const d=i&&typeof i.data=="object"?i.data:{};Qe=t.map(l=>({id:l.id,name:l.name,number:l.number||"",teamId:l.team_id||d[l.id]||"team_default"})),je=a.map(l=>{var u,c;return ol({id:l.id,name:l.name,teamId:((u=l.header_info)==null?void 0:u.teamId)||"team_default",mode:l.has_dh?10:9,basePositions:l.base_positions||{},customSubstitutions:l.custom_substitutions||[],battingOrder:l.batting_order||{},playerSnapshots:((c=l.header_info)==null?void 0:c.playerSnapshots)||{},headerInfo:l.header_info||{},created_at:l.created_at,updated_at:l.updated_at,isSynced:!0})}),je.sort((l,u)=>{const c=new Date(l.updated_at||l.created_at||(l.id.startsWith("pat_")?parseInt(l.id.replace("pat_","")):0)).getTime()||0;return(new Date(u.updated_at||u.created_at||(u.id.startsWith("pat_")?parseInt(u.id.replace("pat_","")):0)).getTime()||0)-c}),e=!0}else n&&console.error("Supabase load players error:",n),s&&console.error("Supabase load patterns error:",s)}catch(t){console.error("Supabase load failed:",t)}e||(Fe=[{id:"team_default",name:"ありんこアントス (A軍)"},{id:"team_b",name:"ありんこアントス (B軍・ジュニア)"}],Ge=Fe[0].id,Vt=[],Qe=[{id:"p1",name:"とあ",number:"2",teamId:"team_default"},{id:"p2",name:"そうま",number:"10",teamId:"team_default"},{id:"p3",name:"あきと",number:"3",teamId:"team_default"},{id:"p4",name:"ゆうき",number:"4",teamId:"team_default"},{id:"p5",name:"あいのすけ",number:"1",teamId:"team_default"},{id:"p6",name:"けんせい",number:"6",teamId:"team_default"},{id:"p7",name:"りゅうと",number:"7",teamId:"team_default"},{id:"p8",name:"ながまさ",number:"8",teamId:"team_default"},{id:"p9",name:"そうすけ",number:"9",teamId:"team_default"},{id:"p10",name:"たいち",number:"5",teamId:"team_default"}],je=[])}async function jr(){if(!Ke)return null;try{const e=await Ke.from("master_data").upsert({key:"SIM_TEAMS",data:Fe});return e?e.error:null}catch(e){return console.error("Supabase teams sync error:",e),e}}async function oi(){if(!Ke)return null;try{const e=await Ke.from("master_data").upsert({key:"SIM_TEMPLATES",data:Vt});return e?e.error:null}catch(e){return console.error("Supabase templates sync error:",e),e}}async function dl(){if(!Ke)return null;try{const e={};Qe.forEach(t=>{e[t.id]=t.teamId||"team_default"}),await Ke.from("master_data").upsert({key:"SIM_PLAYERS_MAP",data:e})}catch(e){console.error("Supabase players map sync error:",e)}}async function Qa(e,t=!1){if(!Ke)return null;try{let n;return t?n=await Ke.from("sim_players").delete().eq("id",e.id):n=await Ke.from("sim_players").upsert({id:e.id,name:e.name,number:e.number}),await dl(),n?n.error:null}catch(n){return console.error("Supabase player sync error:",n),n}}async function _s(e,t=!1){if(!Ke)return null;try{let n;if(t)n=await Ke.from("sim_patterns").delete().eq("id",e.id);else{const a=qs(e);e.playerSnapshots=a;const s={...e.headerInfo||{},teamId:e.teamId||Ge,playerSnapshots:a};n=await Ke.from("sim_patterns").upsert({id:e.id,name:e.name,has_dh:e.mode===10,base_positions:e.basePositions,custom_substitutions:e.customSubstitutions,batting_order:e.battingOrder||{},header_info:s,updated_at:new Date().toISOString()})}return n?n.error:null}catch(n){return console.error("Supabase pattern sync error:",n),n}}async function lt(e){e&&(await _s(e),Ia())}function Dn(){const e=document.getElementById("sim-team-select"),t=document.getElementById("new-sim-team"),n=document.getElementById("sim-current-team-label"),a=ea();n&&(n.textContent=`[${a.name}]`),e&&(e.innerHTML="",Fe.forEach(s=>{const r=document.createElement("option");r.value=s.id,r.textContent=s.name,e.appendChild(r)}),e.value=Ge),t&&(t.innerHTML="",Fe.forEach(s=>{const r=document.createElement("option");r.value=s.id,r.textContent=s.name,t.appendChild(r)}),t.value=Ge)}function Hs(){const e=document.getElementById("sim-template-select-inline"),t=document.getElementById("new-sim-template");e&&(e.innerHTML='<option value="">(選択して適用)</option>',Vt.forEach(n=>{const a=document.createElement("option");a.value=n.id,a.textContent=n.name,e.appendChild(a)})),t&&(t.innerHTML='<option value="">(未配置から開始)</option>',Vt.forEach(n=>{const a=document.createElement("option");a.value=n.id,a.textContent=n.name,t.appendChild(a)}))}async function ll(e="",t=null,n=null,a=null){const s="pat_"+Date.now(),r=t||Ge,o=Fe.find(m=>m.id===r)||ea();let i={},d={},l=a!==null?a:pe;if(n){const m=Vt.find(f=>f.id===n);m&&(i=JSON.parse(JSON.stringify(m.basePositions||{})),d=JSON.parse(JSON.stringify(m.battingOrder||{})),l=m.mode||l)}pe=l,Ge=r;const u={id:s,name:e||"新規データ",teamId:r,mode:pe,basePositions:i,customSubstitutions:[],battingOrder:d,playerSnapshots:qs({basePositions:i,battingOrder:d}),headerInfo:{date:"",tournament:"",teamHome:o.name||"ありんこアントス",teamVisitor:"",manager:"",captain:"",scorer:"",stadium:"",time:""}};je.unshift(u),bt=s,await lt(u),Dn(),Cn(),Ia();const c=document.getElementById("sim-pattern-select");c&&(c.value=s)}function Ia(){const e=document.getElementById("sim-pattern-select");e&&(e.innerHTML='<option value="">選択してください...</option>',je.forEach(t=>{const n=document.createElement("option");n.value=t.id;const a=t.isSynced===!1?" (未同期)":"",s=Fe.find(o=>o.id===t.teamId),r=s?`[${s.name}] `:"";n.textContent=r+t.name+a,e.appendChild(n)}),bt&&(e.value=bt))}function Cn(){const e=document.getElementById("btn-sim-mode-9"),t=document.getElementById("btn-sim-mode-10");pe===9?(e.className="px-3 py-1.5 text-xs font-bold bg-amber-600 text-white transition",t.className="px-3 py-1.5 text-xs font-bold bg-white text-gray-700 border-l hover:bg-gray-50 transition"):(e.className="px-3 py-1.5 text-xs font-bold bg-white text-gray-700 transition",t.className="px-3 py-1.5 text-xs font-bold bg-amber-600 text-white border-l hover:bg-gray-50 transition")}function Xa(e){const t={...e.basePositions||{}},n=pe===9?en:tn;return Object.keys(t).forEach(s=>{n.includes(s)||delete t[s]}),(e.customSubstitutions||[]).filter(s=>s.active).forEach(s=>{if(s.type==="swap"){const{pos1:r,pos2:o}=s.details;if(n.includes(r)&&n.includes(o)){const i=t[r];t[r]=t[o],t[o]=i}}else if(s.type==="sub"){const{outPlayerId:r,inPlayerId:o,pos:i}=s.details;if(r){const d=Object.keys(t).find(l=>t[l]===r);d&&(t[d]=o)}else i&&n.includes(i)&&(t[i]=o)}else if(s.type==="rotation"){const o=s.details.positions.filter(i=>n.includes(i));if(o.length>1){const i=o.map(d=>t[d]);for(let d=0;d<o.length;d++){const l=i[(d-1+o.length)%o.length];t[o[d]]=l}}}}),t}function Za(e){const t=new Set;return(e.customSubstitutions||[]).filter(a=>a.active).forEach(a=>{a.type==="sub"&&a.details.outPlayerId&&t.add(a.details.outPlayerId)}),t}function ha(e){e.battingOrder||(e.battingOrder={});const t=pe===9?en:tn,n=e.basePositions||{},a=new Set;t.forEach(i=>{n[i]&&a.add(n[i])}),Object.keys(e.battingOrder).forEach(i=>{const d=e.battingOrder[i];a.has(d)||delete e.battingOrder[i]});const s=new Set(Object.values(e.battingOrder)),r=[];a.forEach(i=>{s.has(i)||r.push(i)});const o=t.length;for(let i=1;i<=o&&r.length!==0;i++)if(!e.battingOrder[i]){const d=r.shift();e.battingOrder[i]=d}}function we(){const e=Te();if(!e)return;const t=Xa(e),n=Za(e),a=new Set(Object.values(t).filter(Boolean));ha(e),cl(a,n),ul(a,n),ml(t,e),pl(e),fl(e),gl(e)}function cl(e,t){const n=document.getElementById("sim-players-list"),a=document.getElementById("sim-player-count");if(!n)return;n.innerHTML="";const s=ta();if(a&&(a.textContent=`${s.length} 人`),s.length===0){n.innerHTML='<span class="text-xs text-gray-400 p-2">このチームに登録されている選手がいません。</span>';return}s.forEach(r=>{const o=e.has(r.id),i=t.has(r.id),d=Ue===r.id&&Ne==="players-list",l=document.createElement("div");l.className=`sim-player-badge ${o?"assigned":""} ${i?"retired":""} ${d?"selected":""}`,l.setAttribute("data-player-id",r.id),!o&&!i&&(l.setAttribute("draggable","true"),l.addEventListener("dragstart",ii));const u=r.number?`#${r.number} `:"";l.innerHTML=`
            <span>${u}${Ce(r.name)}${i?" (交代済)":""}</span>
            <span class="sim-player-edit-btn" data-player-id="${r.id}" title="選手名・背番号を編集">✏️</span>
            <span class="sim-player-delete-btn" data-player-id="${r.id}" title="削除">×</span>
        `,l.addEventListener("click",c=>{if(c.target.classList.contains("sim-player-edit-btn")){c.stopPropagation(),Cl(r.id);return}if(c.target.classList.contains("sim-player-delete-btn")){c.stopPropagation(),Ml(r.id);return}o||i||li(r.id,"players-list")}),n.appendChild(l)})}function ul(e,t){const n=document.getElementById("sim-bench-list");if(!n)return;n.innerHTML="";const s=ta().filter(r=>!e.has(r.id)&&!t.has(r.id));if(s.length===0){n.innerHTML='<span class="text-xs text-gray-400 p-1">控え選手はいません。</span>';return}s.forEach(r=>{const o=Ue===r.id&&Ne==="bench",i=document.createElement("div");i.className=`sim-player-badge sim-bench-badge ${o?"selected":""}`,i.setAttribute("data-player-id",r.id),i.setAttribute("draggable","true");const d=r.number?`#${r.number} `:"";i.innerHTML=`<span>${d}${Ce(r.name)}</span>`,i.addEventListener("dragstart",ii),i.addEventListener("click",()=>{li(r.id,"bench")}),n.appendChild(i)})}function ml(e,t){const n=document.getElementById("sim-field-positions");if(!n)return;n.innerHTML="",(pe===9?en:tn).forEach(s=>{const r=e[s],o=Nt(r,t),i=(t.basePositions||{})[s]!==r&&r,d=Ue&&Ne===s,l=document.createElement("div");l.className=`sim-pos-slot pos-${s} ${d?"swap-selected":""}`,l.setAttribute("data-position",s),l.addEventListener("dragover",xl),l.addEventListener("dragleave",vl),l.addEventListener("drop",wl),l.addEventListener("click",()=>{El(s)});const u=o&&o.number?`#${o.number} `:"";l.innerHTML=`
            <div class="sim-pos-title">${pn[s]}</div>
            <div class="sim-pos-player ${i?"player-changed":""}">
                ${o?u+Ce(o.name):'<span class="text-gray-300 text-xs font-normal">未配置</span>'}
            </div>
        `,n.appendChild(l)})}function pl(e){const t=document.getElementById("sim-batting-order-list");if(!t)return;t.innerHTML="";const n=pe===9?en:tn,a=n.length,s=e.basePositions||{},r={};n.forEach(o=>{const i=s[o];i&&(r[i]=o)});for(let o=1;o<=a;o++){const i=e.battingOrder[o],d=i?Nt(i,e):null,l=d?r[d.id]:null,u=l?pn[l]:"未配置",c=document.createElement("div");d?c.className="flex items-center justify-between bg-amber-50/50 border border-amber-100 rounded-lg p-2 text-xs transition-colors duration-150":c.className="flex items-center justify-between bg-gray-50/50 border border-dashed border-gray-200 rounded-lg p-2 text-xs text-gray-400 transition-colors duration-150";const m=document.createElement("div");m.className="flex items-center gap-1 shrink-0";const f=document.createElement("button");f.className="px-2 py-1 bg-amber-100 hover:bg-amber-200 disabled:opacity-30 disabled:cursor-not-allowed text-amber-900 font-bold rounded text-[10px] leading-none transition shadow-sm",f.textContent="▲",o===1&&(f.disabled=!0),f.addEventListener("click",()=>vo(o,"up"));const b=document.createElement("button");b.className="px-2 py-1 bg-amber-100 hover:bg-amber-200 disabled:opacity-30 disabled:cursor-not-allowed text-amber-900 font-bold rounded text-[10px] leading-none transition shadow-sm",b.textContent="▼",o===a&&(b.disabled=!0),b.addEventListener("click",()=>vo(o,"down")),m.appendChild(f),m.appendChild(b);let h="";if(d){const g=d.number?`#${d.number} `:"";h=`
                <div class="flex items-center gap-2">
                    <span class="bg-amber-600 text-white font-bold rounded-full w-5 h-5 flex items-center justify-center text-[10px]">${o}</span>
                    <span class="font-bold text-gray-800">${g}${Ce(d.name)}</span>
                </div>
                <div class="flex items-center gap-2">
                    <span class="text-[10px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded">${u}</span>
                </div>
            `}else h=`
                <div class="flex items-center gap-2">
                    <span class="bg-gray-400 text-white font-bold rounded-full w-5 h-5 flex items-center justify-center text-[10px]">${o}</span>
                    <span class="italic text-gray-400">（未設定）</span>
                </div>
                <div class="flex items-center gap-2">
                    <span class="text-[10px] bg-gray-100 text-gray-400 font-bold px-1.5 py-0.5 rounded">${u}</span>
                </div>
            `;c.innerHTML=h,c.appendChild(m),t.appendChild(c)}}async function vo(e,t){const n=Te();if(!n)return;n.battingOrder||(n.battingOrder={});const a=t==="up"?e-1:e+1,r=(pe===9?en:tn).length;if(a<1||a>r)return;const o=n.battingOrder[e],i=n.battingOrder[a];o&&i?(n.battingOrder[e]=i,n.battingOrder[a]=o):o?(n.battingOrder[a]=o,delete n.battingOrder[e]):i&&(n.battingOrder[e]=i,delete n.battingOrder[a]),await lt(n),we()}function Ur(e,t,n,a=null){if(!e)return{code:"",desc:"",fullDesc:""};const s=a||Te();if(e.type==="sub"){const{outPlayerId:r,inPlayerId:o}=e.details,i=Nt(r,s),d=Nt(o,s),l=i?i.name:"不明",u=d?d.name:"不明",c=Object.keys(t).find(p=>t[p]===r),m=c&&da[c]||"",f=c?pn[c]||"":"選手",b=m?`交代 (${m})`:"交代",h=n?`<span class="font-bold text-amber-900">${Ce(l)}</span>に代わって<span class="font-bold text-amber-900">${Ce(u)}</span>`:`${l}に代わって${u}`,g=`${f}の${l}に代わりまして、${u}が入ります。`;return{code:b,desc:h,fullDesc:g}}else if(e.type==="rotation"){const r=e.details.positions||[],i=r.map(c=>da[c]||c).join("-"),d=[];for(let c=0;c<r.length-1;c++){const m=r[c],f=r[c+1],b=t[m],h=Nt(b,s);if(h){const g=n?`<span class="font-bold text-amber-900">${Ce(h.name)}</span>`:h.name;d.push(`${g}が${pn[f]}`)}}const l=d.join("、"),u=l?`${l}へ。`:"ポジション交代";return{code:i,desc:l,fullDesc:u}}else if(e.type==="swap"){const{pos1:r,pos2:o}=e.details,i=t[r],d=t[o],l=Nt(i,s),u=Nt(d,s),c=da[r]||r,m=da[o]||o,f=pn[r]||"",b=pn[o]||"",h=l?l.name:"未配置",g=u?u.name:"未配置",p=`${c}⇔${m}`,y=n?`<span class="font-bold text-amber-900">${Ce(h)}</span>と<span class="font-bold text-amber-900">${Ce(g)}</span>の入れ替え`:`${h}と${g}の入れ替え`,x=`${f}の${h}と${b}の${g}が入れ替わります。`;return{code:p,desc:y,fullDesc:x}}return{code:"",desc:"",fullDesc:""}}function fl(e){const t=document.getElementById("sim-sub-rules-list");if(!t)return;t.innerHTML="";const n=e.customSubstitutions||[];if(n.length===0){t.innerHTML='<p class="text-xs text-gray-400 text-center py-4">登録された交代はありません。</p>';return}const a=pe===9?en:tn;let s={...e.basePositions||{}};n.forEach(r=>{const o=Ur(r,s,!0);if(r.active){if(r.type==="swap"){const{pos1:l,pos2:u}=r.details;if(a.includes(l)&&a.includes(u)){const c=s[l];s[l]=s[u],s[u]=c}}else if(r.type==="sub"){const{outPlayerId:l,inPlayerId:u,pos:c}=r.details;if(l){const m=Object.keys(s).find(f=>s[f]===l);m&&(s[m]=u)}else c&&a.includes(c)&&(s[c]=u)}else if(r.type==="rotation"){const u=r.details.positions.filter(c=>a.includes(c));if(u.length>1){const c=u.map(m=>s[m]);for(let m=0;m<u.length;m++){const f=c[(m-1+u.length)%u.length];s[u[m]]=f}}}}const i=document.createElement("div");i.className=`sub-rule-card ${r.active?"active":""}`;const d=r.name?`<span class="text-[10px] font-bold text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded leading-none inline-block mb-1 border border-amber-200/50">${Ce(r.name)}</span>`:"";i.innerHTML=`
            <div class="flex items-center gap-2">
                <label class="sim-switch">
                    <input type="checkbox" ${r.active?"checked":""} data-rule-id="${r.id}">
                    <span class="sim-slider"></span>
                </label>
                <div class="flex flex-col">
                    ${d}
                    <span class="text-xs font-bold text-gray-800">${o.code}</span>
                    <span class="text-[11px] text-gray-600 leading-tight">${o.desc}</span>
                </div>
            </div>
            <button class="text-gray-400 hover:text-red-500 font-bold text-sm px-2 py-1 transition btn-delete-rule" data-rule-id="${r.id}">×</button>
        `,i.querySelector('input[type="checkbox"]').addEventListener("change",l=>{bl(r.id,l.target.checked)}),i.querySelector(".btn-delete-rule").addEventListener("click",()=>{yl(r.id)}),t.appendChild(i)})}function gl(e){const t=document.getElementById("sim-announcement-logs");if(!t)return;t.innerHTML="";const n=(e.customSubstitutions||[]).filter(r=>r.active);if(n.length===0){t.innerHTML='<p class="text-xs text-gray-400 text-center py-2">適用中の交代はありません（基本配置のままです）。</p>';return}const a=pe===9?en:tn;let s={...e.basePositions||{}};n.forEach(r=>{const o=Ur(r,s,!1);if(r.type==="swap"){const{pos1:l,pos2:u}=r.details;if(a.includes(l)&&a.includes(u)){const c=s[l];s[l]=s[u],s[u]=c}}else if(r.type==="sub"){const{outPlayerId:l,inPlayerId:u,pos:c}=r.details;if(l){const m=Object.keys(s).find(f=>s[f]===l);m&&(s[m]=u)}else c&&a.includes(c)&&(s[c]=u)}else if(r.type==="rotation"){const u=r.details.positions.filter(c=>a.includes(c));if(u.length>1){const c=u.map(m=>s[m]);for(let m=0;m<u.length;m++){const f=c[(m-1+u.length)%u.length];s[u[m]]=f}}}const i=r.name?`【${Ce(r.name)}】`:"",d=document.createElement("div");d.className="announcement-item",d.innerHTML=`
            <span class="bg-amber-100 text-amber-800 text-[10px] px-1.5 py-0.5 rounded font-mono shrink-0">${o.code}</span>
            <span class="text-xs font-semibold truncate text-amber-900">${i}${o.fullDesc}</span>
        `,t.appendChild(d)})}function Xe(){const e=Te();if(!e)return;const t=pe===9?en:tn,n=document.getElementById("sub-player-out"),a=document.getElementById("sub-player-in"),s=Xa(e),r=new Set(Object.values(s).filter(Boolean)),o=Za(e);if(n&&(n.innerHTML="",t.forEach(d=>{var u;const l=s[d];if(l){const c=((u=Nt(l,e))==null?void 0:u.name)||"未配置",m=document.createElement("option");m.value=l,m.textContent=`${c} (${pn[d]})`,n.appendChild(m)}})),a){a.innerHTML="";const l=ta().filter(u=>!r.has(u.id)&&!o.has(u.id));l.length===0?a.innerHTML='<option value="">控え選手なし</option>':l.forEach(u=>{const c=document.createElement("option");c.value=u.id,c.textContent=u.name,a.appendChild(c)})}const i=document.getElementById("rot-input-text");i&&(i.value="")}async function bl(e,t){const n=Te();if(!n)return;const a=n.customSubstitutions.find(s=>s.id===e);a&&(a.active=t,await lt(n),Xe(),we())}async function hl(){const e=Te();if(!e)return;const t=document.getElementById("rule-type-select"),n=t?t.value:"rotation";let a={};if(n==="sub"){const d=document.getElementById("sub-player-out").value,l=document.getElementById("sub-player-in").value;if(!d){alert("退く選手を選択してください。");return}if(!l){alert("入る控え選手を選択してください。");return}a={outPlayerId:d,inPlayerId:l}}else if(n==="rotation"){const d=document.getElementById("rot-input-text"),l=d?d.value.trim():"";if(!l){alert("交代ルートを入力してください（例: 1-3-1）。");return}if(!/^[0-9a-zA-Z]+(-[0-9a-zA-Z]+)*$/.test(l)){alert("入力形式が正しくありません。半角数字・英字とハイフンで入力してください（例: 1-3-1）。");return}const u=l.split("-").filter(Boolean);if(u.length<2){alert("交代には最低2つのポジションが必要です（例: 1-3）。");return}const c=pe===9?en:tn,m=[];for(const f of u){const b=rl[f];if(!b){alert(`無効なポジション番号「${f}」が含まれています。1〜9またはDHを指定してください。`);return}if(!c.includes(b)){alert(`ポジション「${f}」(${pn[b]||b})は、現在の守備モード（DH${pe===10?"あり":"なし"}）では使用できません。`);return}m.push(b)}for(let f=0;f<m.length-1;f++)if(m[f]===m[f+1]){alert("隣り合うポジションに同じものを指定することはできません（例: 1-1-3 は不可）。");return}a={positions:m}}const s=document.getElementById("rule-name-input"),r=s?s.value.trim():"",o={id:"rule_"+Date.now(),name:r,type:n,active:!1,details:a};e.customSubstitutions||(e.customSubstitutions=[]),e.customSubstitutions.push(o),await lt(e),s&&(s.value="");const i=document.getElementById("rot-input-text");i&&(i.value=""),Xe(),we(),$s("subrules")}async function yl(e){const t=Te();t&&(t.customSubstitutions=t.customSubstitutions.filter(n=>n.id!==e),await lt(t),Xe(),we())}function $s(e){const t=document.getElementById("tab-btn-setup"),n=document.getElementById("tab-btn-subrules"),a=document.getElementById("panel-setup"),s=document.getElementById("panel-subrules");e==="setup"?(t.className="flex-1 py-2 px-3 text-center text-sm font-bold bg-amber-600 text-white transition",n.className="flex-1 py-2 px-3 text-center text-sm font-bold bg-white text-gray-700 border-l hover:bg-gray-50 transition",a.classList.remove("hidden"),s.classList.add("hidden")):(t.className="flex-1 py-2 px-3 text-center text-sm font-bold bg-white text-gray-700 transition",n.className="flex-1 py-2 px-3 text-center text-sm font-bold bg-amber-600 text-white border-l hover:bg-gray-50 transition font-bold",a.classList.add("hidden"),s.classList.remove("hidden"))}function ii(e){const t=e.currentTarget.getAttribute("data-player-id");e.dataTransfer.setData("text/plain",t);let n="bench";e.currentTarget.parentNode.id==="sim-players-list"&&(n="players-list"),e.dataTransfer.setData("source-pos",n)}function xl(e){e.preventDefault(),e.currentTarget.classList.add("drag-over")}function vl(e){e.currentTarget.classList.remove("drag-over")}function wl(e){e.preventDefault(),e.currentTarget.classList.remove("drag-over");const t=e.dataTransfer.getData("text/plain"),n=e.currentTarget.getAttribute("data-position");!t||!n||di(t,n)}async function di(e,t){const n=Te();if(!n)return;n.basePositions||(n.basePositions={});let a=null;Object.keys(n.basePositions).forEach(r=>{n.basePositions[r]===e&&(a=r)});const s=n.basePositions[t];a&&(n.basePositions[a]=s),n.basePositions[t]=e,ha(n),await lt(n),Ue=null,Ne=null,Xe(),we()}function li(e,t){Ue===e&&Ne===t?(Ue=null,Ne=null):(Ue=e,Ne=t),we()}async function El(e){const t=Te();if(!t)return;t.basePositions||(t.basePositions={});const n=t.basePositions[e];if(Ue)if(Ne!=="players-list"&&Ne!=="bench"){const a=t.basePositions[Ne];t.basePositions[Ne]=n,t.basePositions[e]=a,ha(t),await lt(t),Ue=null,Ne=null,Xe(),we()}else di(Ue,e);else n&&(Ue=n,Ne=e,we())}async function _l(e){const t=Te();t&&(t.basePositions||(t.basePositions={}),t.basePositions[e]=null,ha(t),await lt(t),Ue=null,Ne=null,Xe(),we())}async function $l(){const e=prompt(`新しいチーム名を入力してください:
(例: ありんこアントス (B軍), ジュニア選抜など)`);if(!e||!e.trim())return;const t=e.trim();if(Fe.some(a=>a.name===t)){alert("同じ名前のチームが既に存在します。");return}const n={id:"team_"+Date.now(),name:t};Fe.push(n),Ge=n.id,await jr(),Dn(),we()}async function Il(){const e=ea(),t=prompt("チーム名を変更してください:",e.name);if(!t||!t.trim())return;const n=t.trim();if(n!==e.name){if(Fe.some(a=>a.id!==e.id&&a.name===n)){alert("同じ名前のチームが既に存在します。");return}e.name=n,await jr(),Dn(),Ia(),we()}}async function Sl(){if(Fe.length<=1){alert("登録チームが1つのみのため、削除できません。");return}const e=ea(),t=ta();let n=`チーム「${e.name}」を削除しますか？`;if(t.length>0&&(n+=`
※このチームに登録されている ${t.length} 名の選手データも削除されます。`),!confirm(n))return;const a=new Set(t.map(s=>s.id));Qe=Qe.filter(s=>!a.has(s.id));for(const s of t)await Qa(s,!0);Fe=Fe.filter(s=>s.id!==e.id),Ge=Fe[0].id,await jr(),Dn(),we()}function kl(e){Ge=e.target.value;const t=document.getElementById("sim-current-team-label"),n=ea();t&&(t.textContent=`[${n.name}]`),Ue=null,Ne=null,Xe(),we()}async function Ll(){const e=Te();if(!e)return;const t=e.name?`${e.name}の基本形`:"基本配置パターン",n=prompt(`初期パターン（テンプレート）の登録名を入力してください:
(例: A軍 守備基本形、10人制DH基本配置など)`,t);if(!n||!n.trim())return;const a=n.trim(),s={id:"tmpl_"+Date.now(),name:a,mode:pe,basePositions:JSON.parse(JSON.stringify(e.basePositions||{})),battingOrder:JSON.parse(JSON.stringify(e.battingOrder||{}))};Vt.push(s),await oi(),Hs(),alert(`初期パターン「${a}」を登録しました。
新規作成時や初期パターンセレクタからいつでも適用できます。`)}async function Bl(e){if(!e)return;const t=Vt.find(s=>s.id===e);if(!t)return;if(!confirm(`初期パターン「${t.name}」を現在のグラウンドに適用しますか？
（現在のスタメン配置・打順が上書きされます）`)){const s=document.getElementById("sim-template-select-inline");s&&(s.value="");return}const n=Te();n&&(n.basePositions=JSON.parse(JSON.stringify(t.basePositions||{})),n.battingOrder=JSON.parse(JSON.stringify(t.battingOrder||{})),t.mode&&(n.mode=t.mode,pe=t.mode,Cn()),await lt(n));const a=document.getElementById("sim-template-select-inline");a&&(a.value=""),Xe(),we()}async function Al(){const e=document.getElementById("sim-template-select-inline"),t=e?e.value:"";if(!t){alert("削除したい初期パターンを選択してください。");return}const n=Vt.find(a=>a.id===t);n&&confirm(`初期パターン「${n.name}」を削除しますか？`)&&(Vt=Vt.filter(a=>a.id!==t),await oi(),Hs(),alert(`初期パターン「${n.name}」を削除しました。`))}function Tl(){const e=document.getElementById("sim-new-modal");if(!e)return;Dn(),Hs();const t=document.getElementById("new-sim-name");if(t){const r=new Date,o=`${r.getFullYear()}/${String(r.getMonth()+1).padStart(2,"0")}/${String(r.getDate()).padStart(2,"0")}`;t.value=`${o} 練習試合`}const n=document.getElementById("new-sim-team");n&&(n.value=Ge);const a=document.getElementById("new-sim-template");a&&(a.value="");const s=document.querySelector(`input[name="new-sim-dh-mode"][value="${pe}"]`);s&&(s.checked=!0),e.classList.remove("hidden")}function gr(){const e=document.getElementById("sim-new-modal");e&&e.classList.add("hidden")}async function Dl(){const e=document.getElementById("new-sim-name"),t=document.getElementById("new-sim-team"),n=document.getElementById("new-sim-template"),a=document.querySelector('input[name="new-sim-dh-mode"]:checked'),s=e?e.value.trim():"",r=t?t.value:Ge,o=n?n.value:null,i=a?parseInt(a.value,10):9;if(!s){alert("シミュレーションデータ名を入力してください。");return}await ll(s,r,o,i),gr(),Xe(),we()}async function tr(){const e=document.getElementById("sim-new-player-input"),t=document.getElementById("sim-new-player-number");if(!e)return;const n=e.value.trim(),a=t?t.value.trim():"";if(!n)return;if(ta().some(o=>o.name===n)){alert("このチームには同じフルネームの選手が既に登録されています。");return}const r={id:"p_"+Date.now()+"_"+Math.random().toString(36).substr(2,5),name:n,number:a,teamId:Ge};Qe.push(r),await Qa(r),e.value="",t&&(t.value=""),Xe(),we()}function Cl(e){const t=Qe.find(o=>o.id===e);if(!t)return;const n=document.getElementById("sim-edit-player-modal"),a=document.getElementById("edit-player-id"),s=document.getElementById("edit-player-name"),r=document.getElementById("edit-player-number");a&&(a.value=t.id),s&&(s.value=t.name),r&&(r.value=t.number||""),n&&n.classList.remove("hidden"),s&&(s.focus(),s.select())}function br(){const e=document.getElementById("sim-edit-player-modal");e&&e.classList.add("hidden")}async function nr(){const e=document.getElementById("edit-player-id"),t=document.getElementById("edit-player-name"),n=document.getElementById("edit-player-number"),a=e?e.value:"",s=t?t.value.trim():"",r=n?n.value.trim():"";if(!a)return;if(!s){alert("選手フルネームを入力してください。");return}const o=Qe.find(d=>d.id===a);if(!o)return;if(ta().some(d=>d.id!==a&&d.name===s)){alert("このチームには同じフルネームの別の選手が既に登録されています。");return}o.name=s,o.number=r,await Qa(o),br(),Xe(),we()}async function Nl(){const e=Te();if(!e){alert("配置データが選択されていません。");return}e.playerSnapshots=qs(e,!0),e.headerInfo||(e.headerInfo={}),e.headerInfo.playerSnapshots=e.playerSnapshots,await lt(e),Xe(),we(),alert(`配置データ「${e.name||"現在のデータ"}」の選手情報（氏名・背番号）をマスターの最新データで上書き更新しました。`)}async function Ml(e){const t=Qe.find(n=>n.id===e);if(t&&confirm(`選手「${t.name}」を削除しますか？
（データベースの全データ配置・交代設定からも削除されます）`)){Qe=Qe.filter(n=>n.id!==e),await Qa(t,!0);for(const n of je){let a=!1;if(n.basePositions||(n.basePositions={}),Object.keys(n.basePositions).forEach(s=>{n.basePositions[s]===e&&(n.basePositions[s]=null,a=!0)}),n.battingOrder&&Object.keys(n.battingOrder).forEach(s=>{n.battingOrder[s]===e&&(delete n.battingOrder[s],a=!0)}),n.customSubstitutions){const s=n.customSubstitutions.length;n.customSubstitutions=n.customSubstitutions.filter(r=>r.type==="sub"?r.details.outPlayerId!==e&&r.details.inPlayerId!==e:!0),n.customSubstitutions.length!==s&&(a=!0)}a&&await lt(n)}Ue===e&&(Ue=null,Ne=null),Xe(),we()}}async function Pl(){const e=document.getElementById("sim-pattern-select");if(!e)return;const t=e.value;let n=!1,a=null,s="";const r=Te();if(t){const o=e.options[e.selectedIndex];confirm(`現在「${o.text}」が選択されています。
このデータに上書き保存しますか？
（「キャンセル」を選ぶと新規保存になります）`)&&(n=!0,s=o.text,a=t)}if(!n){const o=r?r.name:"新規配置データ",i=prompt("保存名を入力してください：",o);if(!i)return;if(s=i.trim(),!s){alert("有効な保存名を入力してください。");return}}try{if(n&&a){if(r){r.name=s,r.teamId=Ge,r.mode=pe,r.updated_at=new Date().toISOString();const i=await _s(r);if(i)throw i;const d=je.findIndex(l=>l.id===r.id);d>0&&(je.splice(d,1),je.unshift(r)),alert(`データ「${s}」を上書き保存しました。`)}}else{const i="pat_"+Date.now(),d=ea(),l=new Date().toISOString(),u={id:i,name:s,teamId:Ge,mode:pe,created_at:l,updated_at:l,basePositions:r?{...r.basePositions||{}}:{},customSubstitutions:r?JSON.parse(JSON.stringify(r.customSubstitutions||[])):[],battingOrder:r?{...r.battingOrder||{}}:{},playerSnapshots:r&&r.playerSnapshots?{...r.playerSnapshots}:qs(r),headerInfo:r?JSON.parse(JSON.stringify(r.headerInfo||{})):{date:"",tournament:"",teamHome:d.name||"ありんこアントス",teamVisitor:"",manager:"",captain:"",scorer:"",stadium:"",time:""}};je.unshift(u),bt=i;const c=await _s(u);if(c)throw c;alert(`データ「${s}」を保存しました。`)}Ia();const o=document.getElementById("sim-pattern-select");o&&(o.value=bt),we()}catch(o){console.error("Save pattern error:",o),alert(`保存に失敗しました。
エラー詳細: ${o.message||o}`)}}async function Rl(){const e=Te();if(!e||!e.id){alert("削除する配置データが選択されていません。");return}if(!confirm(`配置データ「${e.name}」を削除しますか？
（データベースから削除されます）`))return;je=je.filter(n=>n.id!==bt);const t=await _s(e,!0);je.length>0?bt=je[0].id:bt="",Ia(),alert(t?`データ「${e.name}」のデータベースからの削除に失敗しました。
エラー詳細: ${t.message||t}`:`データ「${e.name}」を削除しました。`),Ue=null,Ne=null,Cn(),Xe(),we()}async function Ol(e){const t=e.target.value;if(!t)bt="",us=null,Ue=null,Ne=null,we();else{bt=t;const n=Te();n&&(pe=n.mode||9,n.teamId&&Fe.some(a=>a.id===n.teamId)&&(Ge=n.teamId,Dn())),Ue=null,Ne=null,Cn(),Xe(),we()}}function Fl(){const e=Te();if(!e)return;const t=Xa(e),n=Za(e),a=e.headerInfo||{};document.getElementById("member-input-date").value=a.date||"",document.getElementById("member-input-tournament").value=a.tournament||"",document.getElementById("member-input-team-home").value=a.teamHome||"ありんこアントス",document.getElementById("member-input-team-visitor").value=a.teamVisitor||"",document.getElementById("member-input-manager").value=a.manager||"",document.getElementById("member-input-captain").value=a.captain||"",document.getElementById("member-input-scorer").value=a.scorer||"",document.getElementById("member-input-stadium").value=a.stadium||"",document.getElementById("member-input-time").value=a.time||"",ci(e,t,n);const s=document.getElementById("sim-member-modal");s&&s.classList.remove("hidden")}function ql(){const e=Te();if(!e)return;e.headerInfo||(e.headerInfo={}),e.headerInfo.date=document.getElementById("member-input-date").value.trim(),e.headerInfo.tournament=document.getElementById("member-input-tournament").value.trim(),e.headerInfo.teamHome=document.getElementById("member-input-team-home").value.trim(),e.headerInfo.teamVisitor=document.getElementById("member-input-team-visitor").value.trim(),e.headerInfo.manager=document.getElementById("member-input-manager").value.trim(),e.headerInfo.captain=document.getElementById("member-input-captain").value.trim(),e.headerInfo.scorer=document.getElementById("member-input-scorer").value.trim(),e.headerInfo.stadium=document.getElementById("member-input-stadium").value.trim(),e.headerInfo.time=document.getElementById("member-input-time").value.trim(),lt(e);const t=Xa(e),n=Za(e);ci(e,t,n)}function ci(e,t,n){const a=pe===9?en:tn,s=e.headerInfo||{};let r=`【 メンバー表 (Ants) 】
`;r+=`日時: ${s.date||"未設定"}  時間: ${s.time||"未設定"}
`,r+=`大会: ${s.tournament||"未設定"}  球場: ${s.stadium||"未設定"}
`,r+=`対戦: ${s.teamHome||"未設定"} vs ${s.teamVisitor||"未設定"}
`,r+=`監督: ${s.manager||"未設定"}  主将: ${s.captain||"未設定"}  スコアラー: ${s.scorer||"未設定"}
`,r+=`------------------------------------

`,r+=`◆ スターティングメンバー (打順順)
`;const o=a.length,i=e.basePositions||{},d={};a.forEach(f=>{const b=i[f];b&&(d[b]=f)});for(let f=1;f<=o;f++){const b=e.battingOrder[f];if(b){const h=Nt(b,e),g=d[b];if(h&&g){const p=da[g],y=h.number?` [#${h.number}]`:"";r+=`${f}. [${p}] ${pn[g]} : ${h.name}${y}
`}}}r+=`
◆ 控え選手 (ベンチ)
`;const l=new Set(Object.values(t).filter(Boolean)),u=Qe.filter(f=>!l.has(f.id)&&!n.has(f.id));u.length===0?r+=`(なし)
`:u.forEach(f=>{const b=Nt(f.id,e),h=b.number?` [#${b.number}]`:"";r+=`・${b.name}${h}
`}),r+=`
◆ 交代履歴
`;const c=(e.customSubstitutions||[]).filter(f=>f.active);if(c.length===0)r+=`(なし: 基本配置のままです)
`;else{let f={...e.basePositions||{}};c.forEach((b,h)=>{const g=Ur(b,f,!1,e);if(r+=`${h+1}. [${g.code}] ${g.fullDesc}
`,b.type==="swap"){const{pos1:p,pos2:y}=b.details,x=f[p];f[p]=f[y],f[y]=x}else if(b.type==="sub"){const{outPlayerId:p,inPlayerId:y}=b.details,x=Object.keys(f).find(v=>f[v]===p);x&&(f[x]=y)}else if(b.type==="rotation"){const p=b.details.positions,y=p.map(x=>f[x]);for(let x=0;x<p.length;x++){const v=y[(x-1+p.length)%p.length];f[p[x]]=v}}})}const m=document.getElementById("sim-member-text");m&&(m.value=r)}function Hl(){const e=document.getElementById("sim-member-text");e&&(e.select(),document.execCommand("copy"),alert("メンバー表をクリップボードにコピーしました！"))}function wo(){const e=document.getElementById("sim-member-modal");e&&e.classList.add("hidden")}function jl(){const e=Te();if(!e)return;const t=Xa(e),n=Za(e),a=pe===9?en:tn,s=e.headerInfo||{},r=e.basePositions||{},o={};a.forEach(b=>{const h=r[b];h&&(o[h]=b)});const i=a.length,d=[];for(let b=1;b<=i;b++){const h=e.battingOrder[b];if(h){const g=Nt(h,e),p=o[h];g&&p&&d.push({order:b,posNum:da[p],name:g.name,number:g.number||""})}}for(;d.length<9;)d.push({order:d.length+1,posNum:"",name:"",number:""});const l=new Set(Object.values(t).filter(Boolean)),u=Qe.filter(b=>!l.has(b.id)&&!n.has(b.id)),c=[];for(let b=0;b<6;b++){const h=b*2,g=b*2+1,p=u[h],y=u[g],x=p?Nt(p.id,e):null,v=y?Nt(y.id,e):null;c.push({leftName:x?x.name:"",leftNumber:x&&x.number||"",rightName:v?v.name:"",rightNumber:v&&v.number||""})}let m="";for(let b=1;b<=4;b++){let h="";d.forEach(x=>{h+=`
                <tr>
                    <td class="cell-order">${x.order}</td>
                    <td class="cell-pos">${x.posNum}</td>
                    <td class="cell-name">${Ce(x.name)}</td>
                    <td class="cell-number">${x.number}</td>
                </tr>
            `}),pe===10&&d.length<10&&(h+='<tr><td class="cell-order">10</td><td class="cell-pos"></td><td class="cell-name"></td><td class="cell-number"></td></tr>');const g=pe===10?11:10,p=d.length;for(let x=p;x<g;x++)h+='<tr><td class="cell-order"></td><td class="cell-pos"></td><td class="cell-name"></td><td class="cell-number"></td></tr>';let y="";c.forEach(x=>{y+=`
                <tr>
                    <td class="cell-bench-name">${Ce(x.leftName)}</td>
                    <td class="cell-bench-num">${x.leftNumber}</td>
                    <td class="cell-bench-name">${Ce(x.rightName)}</td>
                    <td class="cell-bench-num">${x.rightNumber}</td>
                </tr>
            `}),m+=`
            <div class="sheet-card">
                <div class="card-page-idx">(${b}/4)</div>
                <div class="card-title">メンバー表</div>
                
                <div class="header-table-wrapper">
                    <!-- 1行目: 日付・大会名 -->
                    <table class="table-header table-header-top">
                        <tr>
                            <td class="cell-date font-variable">${Ce(s.date||"")}</td>
                            <td class="cell-tournament font-variable">${Ce(s.tournament||"")}</td>
                        </tr>
                    </table>
                    <!-- 2行目: 自チーム・相手チーム -->
                    <table class="table-header table-header-bottom">
                        <tr>
                            <td class="cell-team-label-l cell-label-vertical"><span class="label-v-wrap">チーム</span></td>
                            <td class="cell-team-val font-variable">${Ce(s.teamHome||"")}</td>
                            <td class="cell-team-label-r cell-label-vertical"><span class="label-v-wrap">相手チーム</span></td>
                            <td class="cell-team-val font-variable">${Ce(s.teamVisitor||"")}</td>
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
                        ${h}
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
                        ${y}
                    </tbody>
                </table>
                
                <table class="table-footer">
                    <tr>
                        <td class="footer-label">監督</td>
                        <td class="footer-val font-variable">${Ce(s.manager||"")}</td>
                        <td class="footer-label">主将</td>
                        <td class="footer-val font-variable">${Ce(s.captain||"")}</td>
                        <td class="footer-label font-sans leading-none" style="font-size: 6.5px; padding: 0; text-align: center; white-space: nowrap;"><span style="display: inline-block; transform: scaleX(0.75); transform-origin: center;">スコアラー</span></td>
                        <td class="footer-val font-variable">${Ce(s.scorer||"")}</td>
                    </tr>
                    <tr>
                        <td class="footer-label">球場</td>
                        <td colspan="3" class="footer-val font-variable">${Ce(s.stadium||"")}</td>
                        <td class="footer-label">時間</td>
                        <td class="footer-val font-variable">${Ce(s.time||"")}</td>
                    </tr>
                </table>
            </div>
        `}const f=window.open("","_blank");if(!f){alert("ポップアップブロックが有効になっているため、印刷用画面を開けませんでした。許可してください。");return}f.document.write(`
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
                    height: 7.2mm;
                }
                .cell-order {
                    font-size: 11px;
                }
                .cell-pos {
                    font-size: 14px;
                }
                .cell-name {
                    font-size: 14px;
                }
                .cell-number {
                    font-size: 14px;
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
                    height: 5.6mm;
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
                ${m}
            </div>
            <script>
                // 読み込み完了後に自動的に印刷ダイアログを表示
                window.onload = function() {
                    setTimeout(function() {
                        window.print();
                    }, 500);
                };
            <\/script>
        </body>
        </html>
    `),f.document.close()}function Ul(){const e=Te();if(!e)return;const t={version:"ants-sim-3.0",players:Qe,pattern:e},n=new Blob([JSON.stringify(t,null,2)],{type:"application/json"}),a=URL.createObjectURL(n),s=document.createElement("a");s.href=a,s.download=`ants_positions_${e.name.replace(/[\s/\\?%*:|"<>\.]/g,"_")}.json`,document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL(a)}function Gl(e){const t=e.target.files[0];if(!t)return;const n=new FileReader;n.onload=async function(a){try{const s=JSON.parse(a.target.result);if(s.version!=="ants-sim-3.0"&&s.version!=="ants-sim-2.0"&&s.version!=="ants-sim-1.0"){alert("ファイル形式が正しくありません。");return}if(confirm(`インポートを実行しますか？
※既存の選手リストと配置データがマージ/追加されます。`)){for(const r of s.players)Qe.some(o=>o.id===r.id||o.name===r.name)||(Qe.push(r),await Qa(r));if(s.version==="ants-sim-3.0"){const r=s.pattern;r.id="pat_"+Date.now(),r.name=r.name+" (インポート)",je.push(r),bt=r.id,pe=r.mode,await lt(r)}else if(s.version==="ants-sim-2.0"){const r=s.pattern;r.id="pat_"+Date.now(),r.name=r.name+" (インポート)",r.mode=r.mode||9,r.battingOrder={},r.headerInfo={},je.push(r),bt=r.id,pe=r.mode,await lt(r)}else{const r=s.pattern,o=r.innings&&r.innings[0]?r.innings[0].positions:{},i={id:"pat_"+Date.now(),name:r.name+" (旧移行)",mode:r.mode||9,basePositions:o,customSubstitutions:[],battingOrder:{},headerInfo:{}};je.push(i),bt=i.id,pe=i.mode,await lt(i)}Cn(),Xe(),we(),alert("インポートが完了しました。")}}catch(s){console.error(s),alert("ファイルの読み込みに失敗しました。")}e.target.value=""},n.readAsText(t)}function Vl(){var s,r,o,i,d,l,u,c,m,f,b,h,g,p,y,x,v,L,w,S,I,E,_,$,P,C,D,N,O,A,k,B,M,q,J,U,Y,H,K;const e=document.getElementById("btn-toggle-players-panel"),t=document.getElementById("players-panel-content"),n=document.getElementById("icon-toggle-players");e&&t&&n&&(e.addEventListener("click",()=>{const re=t.classList.toggle("hidden");n.textContent=re?"▼":"▲",localStorage.setItem("ants_sim_players_panel_collapsed",re?"true":"false")}),localStorage.getItem("ants_sim_players_panel_collapsed")==="true"&&(t.classList.add("hidden"),n.textContent="▼")),(s=document.getElementById("tab-btn-setup"))==null||s.addEventListener("click",()=>$s("setup")),(r=document.getElementById("tab-btn-subrules"))==null||r.addEventListener("click",()=>$s("subrules")),(o=document.getElementById("rule-type-select"))==null||o.addEventListener("change",j=>{const re=j.target.value;document.getElementById("form-sub").classList.add("hidden"),document.getElementById("form-rotation").classList.add("hidden"),re==="sub"?document.getElementById("form-sub").classList.remove("hidden"):re==="rotation"&&document.getElementById("form-rotation").classList.remove("hidden")}),(i=document.getElementById("btn-export-member-table"))==null||i.addEventListener("click",Fl),(d=document.getElementById("btn-copy-member-text"))==null||d.addEventListener("click",Hl),(l=document.getElementById("btn-close-member-modal"))==null||l.addEventListener("click",wo),(u=document.getElementById("btn-close-member-modal-footer"))==null||u.addEventListener("click",wo),(c=document.getElementById("btn-print-member-table"))==null||c.addEventListener("click",jl),["member-input-date","member-input-tournament","member-input-team-home","member-input-team-visitor","member-input-manager","member-input-captain","member-input-scorer","member-input-stadium","member-input-time"].forEach(j=>{var re;(re=document.getElementById(j))==null||re.addEventListener("input",ql)}),(m=document.getElementById("btn-create-sub-rule"))==null||m.addEventListener("click",hl),(f=document.getElementById("btn-add-sim-player"))==null||f.addEventListener("click",tr),(b=document.getElementById("sim-new-player-input"))==null||b.addEventListener("keypress",j=>{j.key==="Enter"&&tr()}),(h=document.getElementById("sim-new-player-number"))==null||h.addEventListener("keypress",j=>{j.key==="Enter"&&tr()}),(g=document.getElementById("sim-team-select"))==null||g.addEventListener("change",kl),(p=document.getElementById("btn-add-sim-team"))==null||p.addEventListener("click",$l),(y=document.getElementById("btn-edit-sim-team"))==null||y.addEventListener("click",Il),(x=document.getElementById("btn-delete-sim-team"))==null||x.addEventListener("click",Sl),(v=document.getElementById("sim-template-select-inline"))==null||v.addEventListener("change",j=>Bl(j.target.value)),(L=document.getElementById("btn-save-as-template"))==null||L.addEventListener("click",Ll),(w=document.getElementById("btn-delete-template"))==null||w.addEventListener("click",Al),(S=document.getElementById("btn-open-new-sim-modal"))==null||S.addEventListener("click",Tl),(I=document.getElementById("btn-close-new-sim-modal"))==null||I.addEventListener("click",gr),(E=document.getElementById("btn-close-new-sim-modal-footer"))==null||E.addEventListener("click",gr),(_=document.getElementById("btn-create-new-sim"))==null||_.addEventListener("click",Dl),($=document.getElementById("sim-pattern-select"))==null||$.addEventListener("change",Ol),(P=document.getElementById("btn-save-sim-pattern"))==null||P.addEventListener("click",Pl),(C=document.getElementById("btn-delete-sim-pattern"))==null||C.addEventListener("click",Rl),(D=document.getElementById("btn-refresh-sim-pattern"))==null||D.addEventListener("click",Nl),(N=document.getElementById("btn-close-edit-player-modal"))==null||N.addEventListener("click",br),(O=document.getElementById("btn-close-edit-player-modal-footer"))==null||O.addEventListener("click",br),(A=document.getElementById("btn-save-edit-player"))==null||A.addEventListener("click",nr),(k=document.getElementById("edit-player-name"))==null||k.addEventListener("keypress",j=>{j.key==="Enter"&&nr()}),(B=document.getElementById("edit-player-number"))==null||B.addEventListener("keypress",j=>{j.key==="Enter"&&nr()}),(M=document.getElementById("btn-sim-mode-9"))==null||M.addEventListener("click",async()=>{if(pe!==9){pe=9,Cn();const j=Te();j&&(j.mode=9,ha(j),await lt(j)),Xe(),we()}}),(q=document.getElementById("btn-sim-mode-10"))==null||q.addEventListener("click",async()=>{if(pe!==10){pe=10,Cn();const j=Te();j&&(j.mode=10,ha(j),await lt(j)),Xe(),we()}}),(J=document.getElementById("btn-export-sim"))==null||J.addEventListener("click",Ul),(U=document.getElementById("import-sim-input"))==null||U.addEventListener("change",Gl),(Y=document.getElementById("btn-back-to-menu-sim"))==null||Y.addEventListener("click",()=>{Ue=null,Ne=null,ae("app-menu-view")}),(H=document.getElementById("btn-logout-sim"))==null||H.addEventListener("click",()=>{var j;(j=document.getElementById("btn-logout"))==null||j.click()}),(K=document.getElementById("sim-bench-list"))==null||K.addEventListener("click",j=>{j.target.id==="sim-bench-list"&&Ue&&Ne!=="players-list"&&Ne!=="bench"&&_l(Ne)})}function Ce(e){return typeof e!="string"?"":e.replace(/[&<>'"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[t]||t)}let ui=null,Sn=null,Jn=!1;const Yn="ants_surveys_v1",ua="ants_survey_responses_v1";let fe=[],Ae=[];const Eo=[{id:"survey_sample_1",title:"【夏季合宿】参加日程調整 & お弁当・合宿Tシャツ注文とりまとめ",description:`少年野球チーム Arinko Ants 夏季合宿（8月開催）の出欠日程および備品・お弁当の事前注文確認です。
**1回の送信で、保護者様ご本人と選手（兄弟含む）全員分の出欠・注文をまとめてご登録いただけます。**
ご不明な点がありましたら役員までお問い合わせください。`,status:"active",deadline:"2026-07-20 23:59",public_results:!0,enable_schedule:!0,schedule_options:["8/8(土) 午前 (練習・遠征)","8/8(土) 午後 (練習試合・BBQ)","8/8(土) 宿泊","8/9(日) 終日 (紅白戦・グラウンド納め)"],enable_family:!0,enable_orders:!0,order_items:[{id:"item_lunch_sat",name:"8/8(土) 選手・保護者弁当",price:650,max:10},{id:"item_lunch_sun",name:"8/9(日) 選手・保護者弁当",price:650,max:10},{id:"item_tshirt",name:"合宿記念チームTシャツ",price:2200,max:5},{id:"item_cap",name:" Ants オリジナル冷感タオル",price:800,max:5}],questions:[{id:"q_attendance",type:"single",title:"合宿全体の参加可否をお選びください",required:!0,options:[{label:"参加する（部分参加含む）",skip_to:null},{label:"不参加（全日程）",skip_to:"q_remarks"}],help:"不参加を選択された場合、日程詳細およびお弁当等の注文設問はスキップされます。"},{id:"q_transport",type:"single",title:"現地までの移動手段について",required:!1,options:[{label:"配車（チーム車）を利用希望",skip_to:null},{label:"自車で現地直行（他メンバー同乗可）",skip_to:null},{label:"自車で現地直行（家族のみ）",skip_to:null}],help:""},{id:"q_remarks",type:"text",title:"特記事項・アレルギー・連絡事項など",required:!1,options:[],help:"食物アレルギーや遅刻・早退のご予定等があればご記入ください。"}],created_by:"役員会",created_at:"2026-06-01",updated_at:"2026-06-01"}],_o=[{id:"resp_sample_1",survey_id:"survey_sample_1",respondent_name:"菱沼 (保護者)",family_members:[{name:"菱沼 健一 (保護者・指導者)",role:"保護者"},{name:"菱沼 翔太 (6年・主将)",role:"選手"}],schedules:{"8/8(土) 午前 (練習・遠征)":"○","8/8(土) 午後 (練習試合・BBQ)":"○","8/8(土) 宿泊":"○","8/9(日) 終日 (紅白戦・グラウンド納め)":"○"},answers:{q_attendance:"参加する（部分参加含む）",q_transport:"自車で現地直行（他メンバー同乗可）",q_remarks:"車出し可能です。道具車としても利用できます。"},orders:{item_lunch_sat:2,item_lunch_sun:2,item_tshirt:1,item_cap:2},total_amount:6400,created_at:"2026-06-02 10:15"}];async function Wl({supabaseClient:e,currentUser:t,currentUserRole:n,canManageInfo:a=null}){ui=e,Sn=t,a!==null?Jn=a:Jn=n==="admin"||(t==null?void 0:t.can_edit_info)===!0||n==="leader"&&(t==null?void 0:t.can_edit_info)!==!1,await hr(),Jn&&zl(),gi(),na()}async function zl(){const e=Sa();if(e)try{const t=localStorage.getItem(Yn);if(t){const n=JSON.parse(t);Array.isArray(n)&&n.length>0&&(await e.from("master_data").upsert({key:"ANTS_SURVEYS",data:n}),console.log("Auto-synced surveys to master_data:",n.length))}}catch(t){console.warn("Auto-sync surveys to DB failed:",t)}}function Sa(){return ui||window.supabaseClient||null}async function hr(){let e=!1,t=!1;const n=Sa();if(n){try{const{data:a,error:s}=await n.from("surveys").select("*").order("created_at",{ascending:!1});!s&&a&&a.length>0&&(fe=a,e=!0)}catch(a){console.warn("Supabase surveys load failed, trying master_data fallback:",a)}if(!e)try{const{data:a,error:s}=await n.from("master_data").select("data").eq("key","ANTS_SURVEYS");!s&&a&&a.length>0&&Array.isArray(a[0].data)&&a[0].data.length>0&&(fe=a[0].data,e=!0)}catch(a){console.warn("Supabase master_data ANTS_SURVEYS load skipped:",a)}try{const{data:a,error:s}=await n.from("survey_responses").select("*").order("created_at",{ascending:!1});!s&&a&&a.length>0&&(Ae=a,t=!0)}catch(a){console.warn("Supabase survey_responses load failed, trying master_data fallback:",a)}if(!t)try{const{data:a,error:s}=await n.from("master_data").select("data").eq("key","ANTS_SURVEY_RESPONSES");!s&&a&&a.length>0&&Array.isArray(a[0].data)&&(Ae=a[0].data,t=!0)}catch(a){console.warn("Supabase master_data ANTS_SURVEY_RESPONSES load skipped:",a)}}if(e)try{localStorage.setItem(Yn,JSON.stringify(fe))}catch{}else try{const a=localStorage.getItem(Yn);a?fe=JSON.parse(a):(fe=[...Eo],localStorage.setItem(Yn,JSON.stringify(fe)))}catch{fe=[...Eo]}if(t)try{localStorage.setItem(ua,JSON.stringify(Ae))}catch{}else try{const a=localStorage.getItem(ua);a?Ae=JSON.parse(a):(Ae=[..._o],localStorage.setItem(ua,JSON.stringify(Ae)))}catch{Ae=[..._o]}}async function mi(e,t=!1){const n=fe.findIndex(s=>s.id===e.id);n>=0?fe[n]=e:fe.unshift(e);try{localStorage.setItem(Yn,JSON.stringify(fe))}catch(s){console.error(s)}const a=Sa();if(a){try{t?await a.from("surveys").insert([e]):await a.from("surveys").update(e).eq("id",e.id)}catch(s){console.warn("Supabase survey table save skipped:",s)}try{await a.from("master_data").upsert({key:"ANTS_SURVEYS",data:fe})}catch(s){console.warn("Supabase master_data ANTS_SURVEYS upsert failed:",s)}}}async function Jl(e){fe=fe.filter(n=>n.id!==e),Ae=Ae.filter(n=>n.survey_id!==e);try{localStorage.setItem(Yn,JSON.stringify(fe)),localStorage.setItem(ua,JSON.stringify(Ae))}catch(n){console.error(n)}const t=Sa();if(t){try{await t.from("survey_responses").delete().eq("survey_id",e),await t.from("surveys").delete().eq("id",e)}catch{}try{await t.from("master_data").upsert({key:"ANTS_SURVEYS",data:fe}),await t.from("master_data").upsert({key:"ANTS_SURVEY_RESPONSES",data:Ae})}catch{}}}async function Yl(e){const t=Ae.findIndex(s=>s.id===e.id),n=t>=0;n?Ae[t]=e:Ae.unshift(e);try{localStorage.setItem(ua,JSON.stringify(Ae))}catch(s){console.error(s)}const a=Sa();if(a){try{n?await a.from("survey_responses").update(e).eq("id",e.id):await a.from("survey_responses").insert([e])}catch(s){console.warn("Supabase survey_responses table save skipped:",s)}try{await a.from("master_data").upsert({key:"ANTS_SURVEY_RESPONSES",data:Ae})}catch(s){console.warn("Supabase master_data ANTS_SURVEY_RESPONSES upsert failed:",s)}}}async function Kl(e){Ae=Ae.filter(n=>n.id!==e);try{localStorage.setItem(ua,JSON.stringify(Ae))}catch(n){console.error(n)}const t=Sa();if(t){try{await t.from("survey_responses").delete().eq("id",e)}catch{}try{await t.from("master_data").upsert({key:"ANTS_SURVEY_RESPONSES",data:Ae})}catch{}}ya&&Us(ya.id),na()}function na(){const e=document.getElementById("info-surveys-container"),t=document.getElementById("info-surveys-empty"),n=document.getElementById("btn-survey-new");if(e){if(n&&(Jn?n.classList.remove("hidden"):n.classList.add("hidden")),fe.length===0){e.innerHTML="",t&&t.classList.remove("hidden");return}t&&t.classList.add("hidden"),e.innerHTML=fe.map(a=>{const s=Ae.filter(l=>l.survey_id===a.id),r=s.length,o=s.reduce((l,u)=>l+(Number(u.total_amount)||0),0);let i="";a.status==="active"?i='<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">🟢 受付中</span>':a.status==="closed"?i='<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-gray-100 text-gray-700 border border-gray-200">⚪ 締切済み</span>':i='<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">🟡 下書き</span>';const d=[];return a.enable_schedule&&d.push("📅 日程調整"),a.enable_family&&d.push("👨‍👩‍👧 家族一括"),a.enable_orders&&d.push("🛒 注文集計"),`
            <div class="bg-white rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-3">
                        ${i}
                        <span class="text-xs text-gray-400 font-mono">期限: ${a.deadline||"なし"}</span>
                    </div>
                    <h3 class="text-base font-bold text-gray-900 mb-2 leading-snug">
                        ${me(a.title)}
                    </h3>
                    <p class="text-xs text-gray-600 line-clamp-2 mb-3 leading-relaxed">
                        ${me(a.description||"")}
                    </p>
                    <div class="flex flex-wrap gap-1.5 mb-4">
                        ${d.map(l=>`<span class="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-gray-100 text-gray-600 border border-gray-200">${l}</span>`).join("")}
                    </div>
                    <!-- 回答統計サマリー -->
                    <div class="bg-gray-50 rounded-xl p-3 border border-gray-100 flex items-center justify-around text-center mb-4">
                        <div>
                            <span class="block text-[11px] text-gray-400 font-bold">回答数</span>
                            <span class="text-base font-extrabold text-teal-600">${r} <span class="text-xs font-normal">件</span></span>
                        </div>
                        ${a.enable_orders?`
                        <div class="border-l border-gray-200 pl-4">
                            <span class="block text-[11px] text-gray-400 font-bold">注文合計額</span>
                            <span class="text-base font-extrabold text-purple-600">¥${o.toLocaleString()}</span>
                        </div>
                        `:""}
                    </div>
                </div>

                <!-- アクションボタン群 -->
                <div class="pt-3 border-t border-gray-100 flex items-center justify-between flex-wrap gap-2">
                    <div class="flex items-center gap-2">
                        <button class="btn-survey-respond px-3 py-1.5 text-xs font-bold bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition shadow-xs flex items-center gap-1 cursor-pointer" data-id="${a.id}">
                            <span>📝</span><span>回答する</span>
                        </button>
                        <button class="btn-survey-share px-2.5 py-1.5 text-xs font-semibold bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition border border-gray-200 cursor-pointer" data-id="${a.id}" title="回答用URLをコピー">
                            <span>🔗 共有URL</span>
                        </button>
                    </div>
                    <div class="flex items-center gap-1.5">
                        ${Jn?`
                        <button class="btn-survey-results px-3 py-1.5 text-xs font-bold bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-lg transition border border-purple-200 cursor-pointer" data-id="${a.id}">
                            📊 集計・CSV
                        </button>
                        <button class="btn-survey-duplicate text-xs text-gray-400 hover:text-green-600 p-1.5 rounded hover:bg-gray-100 transition cursor-pointer" data-id="${a.id}" title="アンケートを複製">
                            📄
                        </button>
                        <button class="btn-survey-edit text-xs text-gray-400 hover:text-blue-600 p-1.5 rounded hover:bg-gray-100 transition cursor-pointer" data-id="${a.id}" title="編集">
                            ✏️
                        </button>
                        <button class="btn-survey-delete text-xs text-gray-400 hover:text-red-600 p-1.5 rounded hover:bg-gray-100 transition cursor-pointer" data-id="${a.id}" title="削除">
                            🗑️
                        </button>
                        `:`
                        ${a.public_results!==!1?`
                        <button class="btn-survey-results px-3 py-1.5 text-xs font-bold bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg transition border border-blue-200 cursor-pointer" data-id="${a.id}">
                            📊 回答状況
                        </button>
                        `:""}
                        `}
                    </div>
                </div>
            </div>
        `}).join(""),e.querySelectorAll(".btn-survey-respond").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id");ma(s)})}),e.querySelectorAll(".btn-survey-share").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id");ec(s)})}),e.querySelectorAll(".btn-survey-results").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id");Us(s)})}),Jn&&(e.querySelectorAll(".btn-survey-duplicate").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id");await Ql(s)})}),e.querySelectorAll(".btn-survey-edit").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id"),r=fe.find(o=>o.id===s);r&&pi(r)})}),e.querySelectorAll(".btn-survey-delete").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id"),r=fe.find(o=>o.id===s);r&&confirm(`アンケート「${r.title}」と、そのすべての回答データを削除しますか？`)&&(await Jl(s),na())})}))}}async function Ql(e){const t=fe.find(s=>s.id===e);if(!t)return;const n=`survey_${Date.now()}`,a=JSON.parse(JSON.stringify(t));if(a.id=n,a.title=`(複製) ${t.title}`,a.created_at=new Date().toISOString(),a.status=t.status||"active",a.questions&&Array.isArray(a.questions)){const s={};a.questions.forEach((r,o)=>{const i=r.id,d=`q_${Date.now()}_${o+1}`;s[i]=d,r.id=d}),a.questions.forEach(r=>{r.options&&Array.isArray(r.options)&&r.options.forEach(o=>{o.skip_to&&s[o.skip_to]&&(o.skip_to=s[o.skip_to])})})}a.order_items&&Array.isArray(a.order_items)&&a.order_items.forEach((s,r)=>{s.id=`item_${Date.now()}_${r+1}`}),await mi(a,!0),na(),alert(`アンケート「${a.title}」を作成（複製）しました！`)}function Xl(e){try{const t={id:e.id,title:e.title,description:e.description,deadline:e.deadline,public_results:e.public_results,enable_schedule:e.enable_schedule,schedule_options:e.schedule_options,enable_family:e.enable_family,enable_orders:e.enable_orders,order_items:e.order_items,questions:e.questions},n=JSON.stringify(t);return btoa(encodeURIComponent(n).replace(/%([0-9A-F]{2})/g,(a,s)=>String.fromCharCode("0x"+s)))}catch(t){return console.warn("Survey encode error:",t),""}}function Zl(e){if(!e)return null;try{let t=decodeURIComponent(e).trim();t=t.replace(/ /g,"+"),t=t.replace(/-/g,"+").replace(/_/g,"/");const n=t.length%4;n===2?t+="==":n===3?t+="=":n===1&&(t+="===");const a=atob(t),s=decodeURIComponent(Array.prototype.map.call(a,r=>"%"+("00"+r.charCodeAt(0).toString(16)).slice(-2)).join(""));return JSON.parse(s)}catch(t){return console.warn("Survey decode error:",t),null}}function ec(e){const t=fe.find(a=>a.id===e);let n=`${window.location.origin}${window.location.pathname}#survey-${e}`;if(t){const a=Xl(t);a&&(n+=`&d=${a}`)}navigator.clipboard.writeText(n).then(()=>{alert(`アンケート回答用URLをコピーしました！
どの端末・Safari・LINEでも確実に開くURLです。

${n}`)}).catch(()=>{prompt("アンケート回答用URL:",n)})}let la=null,ie=[],kn=[],mn=[];function pi(e=null){const t=document.getElementById("modal-survey-editor");if(!t)return;la=e?e.id:null,document.getElementById("survey-editor-modal-title").textContent=e?"アンケートの編集":"新規アンケート作成",document.getElementById("input-survey-title").value=e?e.title:"",document.getElementById("input-survey-desc").value=e&&e.description||"",document.getElementById("select-survey-status").value=e?e.status:"active",document.getElementById("input-survey-deadline").value=e&&e.deadline||"";const n=document.getElementById("chk-survey-enable-schedule"),a=document.getElementById("chk-survey-enable-family"),s=document.getElementById("chk-survey-enable-orders"),r=document.getElementById("chk-survey-public-results");n.checked=e?!!e.enable_schedule:!0,a.checked=e?!!e.enable_family:!0,s.checked=e?!!e.enable_orders:!1,r&&(r.checked=e?e.public_results!==!1:!0),kn=e&&e.schedule_options?[...e.schedule_options]:["7/18(土) 午前","7/18(土) 午後","7/19(日) 終日"],mn=e&&e.order_items?JSON.parse(JSON.stringify(e.order_items)):[{id:`item_${Date.now()}_1`,name:"選手用お弁当",price:600,max:10},{id:`item_${Date.now()}_2`,name:"保護者用お弁当",price:700,max:10}],ie=e&&e.questions?JSON.parse(JSON.stringify(e.questions)):[],js(),Vr(),ln(),vr(),t.classList.remove("hidden")}function yr(){const e=document.getElementById("modal-survey-editor");e&&e.classList.add("hidden"),la=null}function ss(e){const t=e.getFullYear(),n=e.getMonth()+1,a=e.getDate(),s=e.getDay();if(n===1&&a===1)return"元日";if(n===2&&a===11)return"建国記念の日";if(n===2&&a===23)return"天皇誕生日";if(n===4&&a===29)return"昭和の日";if(n===5&&a===3)return"憲法記念日";if(n===5&&a===4)return"みどりの日";if(n===5&&a===5)return"こどもの日";if(n===8&&a===11)return"山の日";if(n===11&&a===3)return"文化の日";if(n===11&&a===23)return"勤労感謝の日";if(s===1){const r=Math.floor((a-1)/7)+1;if(n===1&&r===2)return"成人の日";if(n===7&&r===3)return"海の日";if(n===9&&r===3)return"敬老の日";if(n===10&&r===2)return"スポーツの日"}if(n===3){const r=Math.floor(20.8431+.242194*(t-1980)-Math.floor((t-1980)/4));if(a===r)return"春分の日"}if(n===9){const r=Math.floor(23.2488+.242194*(t-1980)-Math.floor((t-1980)/4));if(a===r)return"秋分の日"}return null}function Gr(e){const t=ss(e);if(t)return{isHoliday:!0,name:t};const n=e.getFullYear(),a=e.getMonth(),s=e.getDate(),r=e.getDay();let o=new Date(n,a,s-1);for(;ss(o);){if(o.getDay()===0)return{isHoliday:!0,name:"振替休日"};o.setDate(o.getDate()-1)}if(r!==0){const i=new Date(n,a,s-1),d=new Date(n,a,s+1);if(ss(i)&&ss(d))return{isHoliday:!0,name:"国民の休日"}}return null}let ke={targetType:null,targetQIdx:null,viewYear:new Date().getFullYear(),viewMonth:new Date().getMonth(),selectedDates:new Set};function fi(e,t=null){ke.targetType=e,ke.targetQIdx=t;const n=new Date;ke.viewYear=n.getFullYear(),ke.viewMonth=n.getMonth(),ke.selectedDates.clear(),Hn();const a=document.getElementById("modal-survey-date-picker");a&&a.classList.remove("hidden")}function xr(){const e=document.getElementById("modal-survey-date-picker");e&&e.classList.add("hidden")}function Hn(){const e=document.getElementById("dp-current-month-label"),t=document.getElementById("dp-calendar-grid"),n=document.getElementById("dp-selected-count-badge"),a=document.getElementById("btn-apply-date-picker");if(!t)return;const{viewYear:s,viewMonth:r,selectedDates:o}=ke;e&&(e.textContent=`${s}年 ${r+1}月`),n&&(n.textContent=`${o.size} 日選択中`),a&&(a.disabled=o.size===0);const i=new Date(s,r,1).getDay(),d=new Date(s,r+1,0).getDate();let l="";for(let u=0;u<i;u++)l+='<div class="h-11 border border-transparent rounded-lg"></div>';for(let u=1;u<=d;u++){const c=new Date(s,r,u),m=c.getDay(),f=`${s}-${String(r+1).padStart(2,"0")}-${String(u).padStart(2,"0")}`,b=o.has(f),h=Gr(c);let g="",p="";b?(g="bg-teal-600 text-white font-bold shadow-xs",h&&(p=`<span class="text-[9px] block leading-tight truncate px-0.5 text-teal-100">${me(h.name)}</span>`)):h?(g="text-red-600 bg-red-50/70 hover:bg-red-100 font-bold border-red-100",p=`<span class="text-[9px] block leading-tight truncate px-0.5 text-red-600 font-bold">${me(h.name)}</span>`):m===0?g="text-red-500 hover:bg-red-50 font-bold":m===6?g="text-blue-600 hover:bg-blue-50 font-bold":g="text-gray-800 hover:bg-gray-100",l+=`
            <button type="button" class="dp-day-cell h-11 p-1 flex flex-col items-center justify-between rounded-lg border border-gray-100 transition cursor-pointer text-xs ${g}" data-date="${f}">
                <span class="text-xs font-bold leading-none">${u}</span>
                ${p}
            </button>
        `}t.innerHTML=l,t.querySelectorAll(".dp-day-cell").forEach(u=>{u.addEventListener("click",()=>{const c=u.getAttribute("data-date");o.has(c)?o.delete(c):o.add(c),Hn()})})}function tc(){const e=new Date(ke.viewYear,ke.viewMonth+1,0).getDate();for(let t=1;t<=e;t++){const n=new Date(ke.viewYear,ke.viewMonth,t),a=n.getDay(),s=Gr(n);if(a===0||a===6||s){const r=`${ke.viewYear}-${String(ke.viewMonth+1).padStart(2,"0")}-${String(t).padStart(2,"0")}`;ke.selectedDates.add(r)}}Hn()}function nc(){var i;const{targetType:e,targetQIdx:t,selectedDates:n}=ke;if(n.size===0)return;const a=((i=document.querySelector('input[name="dp-format"]:checked'))==null?void 0:i.value)||"simple",s=["日","月","火","水","木","金","土"],r=Array.from(n).sort(),o=[];if(r.forEach(d=>{const[l,u,c]=d.split("-").map(Number),m=new Date(l,u-1,c),f=s[m.getDay()],h=Gr(m)?`${f}・祝`:f;a==="time_slots"?(o.push(`${u}/${c}(${h}) 午前`),o.push(`${u}/${c}(${h}) 午後`),o.push(`${u}/${c}(${h}) 終日`)):a==="with_year"?o.push(`${l}/${String(u).padStart(2,"0")}/${String(c).padStart(2,"0")}(${h})`):a==="kanji"?o.push(`${u}月${c}日(${h})`):o.push(`${u}/${c}(${h})`)}),e==="schedule")kn.push(...o),js();else if(e==="question"&&t!==null){ie[t].options||(ie[t].options=[]);const d=ie[t].options;d.length===2&&d[0].label==="選択肢 1"&&d[1].label==="選択肢 2"?ie[t].options=o.map(u=>({label:u,skip_to:null})):o.forEach(u=>{ie[t].options.push({label:u,skip_to:null})}),ln()}xr()}function vr(){var s,r;const e=(s=document.getElementById("chk-survey-enable-schedule"))==null?void 0:s.checked,t=(r=document.getElementById("chk-survey-enable-orders"))==null?void 0:r.checked,n=document.getElementById("editor-schedule-section"),a=document.getElementById("editor-orders-section");n&&(n.style.display=e?"block":"none"),a&&(a.style.display=t?"block":"none")}function js(){const e=document.getElementById("editor-schedule-list");e&&(e.innerHTML=kn.map((t,n)=>`
        <div class="flex items-center gap-2 mb-2">
            <span class="text-xs font-bold text-gray-400 w-5">#${n+1}</span>
            <input type="text" class="input-sched-opt flex-grow border border-gray-300 rounded-lg p-1.5 text-xs focus:ring-2 focus:ring-teal-500" value="${me(t)}" data-index="${n}" placeholder="例: 7/18(土) 午前 (9:00〜12:00)">
            <button class="btn-del-sched-opt text-xs text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded" data-index="${n}">🗑️</button>
        </div>
    `).join(""),e.querySelectorAll(".input-sched-opt").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-index"));kn[a]=n.target.value})}),e.querySelectorAll(".btn-del-sched-opt").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-index"));kn.splice(n,1),js()})}))}function Vr(){const e=document.getElementById("editor-orders-list");e&&(e.innerHTML=mn.map((t,n)=>`
        <div class="grid grid-cols-12 gap-2 mb-2 items-center bg-gray-50/70 p-2 rounded-lg border border-gray-200">
            <div class="col-span-6">
                <input type="text" class="input-order-name w-full border border-gray-300 rounded p-1 text-xs" value="${me(t.name)}" data-index="${n}" placeholder="商品・品目名 (例: お弁当)">
            </div>
            <div class="col-span-3 flex items-center gap-1">
                <span class="text-xs text-gray-500">¥</span>
                <input type="number" class="input-order-price w-full border border-gray-300 rounded p-1 text-xs" value="${t.price}" data-index="${n}" placeholder="単価">
            </div>
            <div class="col-span-2">
                <input type="number" class="input-order-max w-full border border-gray-300 rounded p-1 text-xs" value="${t.max||10}" data-index="${n}" placeholder="上限">
            </div>
            <div class="col-span-1 text-right">
                <button class="btn-del-order-item text-xs text-red-500 hover:text-red-700 p-1" data-index="${n}">🗑️</button>
            </div>
        </div>
    `).join(""),e.querySelectorAll(".input-order-name").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-index"));mn[a].name=n.target.value})}),e.querySelectorAll(".input-order-price").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-index"));mn[a].price=Number(n.target.value)||0})}),e.querySelectorAll(".input-order-max").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-index"));mn[a].max=Number(n.target.value)||10})}),e.querySelectorAll(".btn-del-order-item").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-index"));mn.splice(n,1),Vr()})}))}function ln(){const e=document.getElementById("editor-questions-list");if(e){if(ie.length===0){e.innerHTML='<p class="text-xs text-gray-400 py-3 text-center border border-dashed rounded-lg">設問がありません。「＋ 設問を追加」ボタンで追加してください。</p>';return}e.innerHTML=ie.map((t,n)=>{const a=ie.filter((s,r)=>r>n);return`
            <div class="bg-gray-50 rounded-xl p-4 border border-gray-200 mb-4" data-q-index="${n}">
                <div class="flex items-center justify-between gap-2 mb-2">
                    <div class="flex items-center gap-2">
                        <span class="px-2 py-0.5 rounded bg-teal-600 text-white text-xs font-bold">設問 ${n+1}</span>
                        <select class="select-q-type border border-gray-300 rounded p-1 text-xs bg-white font-bold text-gray-700" data-q-index="${n}">
                            <option value="single" ${t.type==="single"?"selected":""}>単一選択 (ラジオボタン)</option>
                            <option value="multiple" ${t.type==="multiple"?"selected":""}>複数選択 (チェックボックス)</option>
                            <option value="text" ${t.type==="text"?"selected":""}>自由記述 (テキスト入力)</option>
                        </select>
                        <label class="flex items-center gap-1 text-xs text-gray-600 font-bold ml-2">
                            <input type="checkbox" class="chk-q-req rounded text-teal-600" data-q-index="${n}" ${t.required?"checked":""}>
                            <span>必須</span>
                        </label>
                    </div>
                    <div class="flex items-center gap-1">
                        ${n>0?`<button class="btn-move-q-up text-xs text-gray-500 hover:text-gray-800 p-1" data-q-index="${n}" title="上に移動">▲</button>`:""}
                        ${n<ie.length-1?`<button class="btn-move-q-down text-xs text-gray-500 hover:text-gray-800 p-1" data-q-index="${n}" title="下に移動">▼</button>`:""}
                        <button class="btn-del-q text-xs text-red-500 hover:text-red-700 p-1 font-bold ml-1" data-q-index="${n}">削除</button>
                    </div>
                </div>

                <div class="mb-3">
                    <input type="text" class="input-q-title w-full border border-gray-300 rounded-lg p-2 text-xs font-bold text-gray-800" value="${me(t.title)}" data-q-index="${n}" placeholder="設問のタイトルを入力してください">
                </div>

                <!-- 選択肢セクション (single または multiple の場合) -->
                ${t.type==="single"||t.type==="multiple"?`
                <div class="pl-3 border-l-2 border-teal-300 mb-2">
                    <label class="block text-[11px] font-bold text-gray-500 mb-1.5">選択肢一覧 &amp; 設問スキップ設定:</label>
                    <div class="space-y-2">
                        ${(t.options||[]).map((s,r)=>`
                            <div class="flex items-center gap-2">
                                <input type="text" class="input-opt-label flex-grow border border-gray-300 rounded p-1.5 text-xs" value="${me(s.label)}" data-q-index="${n}" data-opt-index="${r}" placeholder="選択肢 ${r+1}">
                                ${t.type==="single"?`
                                <div class="flex items-center gap-1 shrink-0 bg-white border border-gray-200 rounded px-2 py-1">
                                    <span class="text-[10px] text-gray-500 font-bold">スキップ先:</span>
                                    <select class="select-opt-skip text-xs border-0 bg-transparent text-teal-700 font-bold focus:ring-0" data-q-index="${n}" data-opt-index="${r}">
                                        <option value="">(通常通り次へ)</option>
                                        <option value="__END__" ${s.skip_to==="__END__"?"selected":""}>🏁 回答を終了（以降すべてスキップ）</option>
                                        ${a.map((o,i)=>`<option value="${o.id}" ${s.skip_to===o.id?"selected":""}>設問 ${n+2+i}へジャンプ</option>`).join("")}
                                    </select>
                                </div>
                                `:""}
                                <button class="btn-del-opt text-xs text-gray-400 hover:text-red-600 p-1" data-q-index="${n}" data-opt-index="${r}">✕</button>
                            </div>
                        `).join("")}
                    </div>
                    <div class="flex items-center gap-2 mt-2">
                        <button class="btn-add-opt text-xs font-bold text-teal-600 hover:text-teal-800 flex items-center gap-1 cursor-pointer" data-q-index="${n}">
                            <span>＋ 選択肢を追加</span>
                        </button>
                        <button class="btn-add-date-opt text-xs font-bold text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-200 px-2.5 py-1 rounded-lg flex items-center gap-1 cursor-pointer transition shadow-2xs" data-q-index="${n}">
                            <span>📅 カレンダーから日程を追加</span>
                        </button>
                    </div>
                </div>
                `:""}

                <div>
                    <input type="text" class="input-q-help w-full border border-gray-200 rounded p-1.5 text-[11px] text-gray-500 bg-white" value="${me(t.help||"")}" data-q-index="${n}" placeholder="補足説明・注釈 (任意)">
                </div>
            </div>
        `}).join(""),e.querySelectorAll(".input-q-title").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-q-index"));ie[a].title=n.target.value})}),e.querySelectorAll(".input-q-help").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-q-index"));ie[a].help=n.target.value})}),e.querySelectorAll(".select-q-type").forEach(t=>{t.addEventListener("change",n=>{const a=Number(n.target.getAttribute("data-q-index"));ie[a].type=n.target.value,(!ie[a].options||ie[a].options.length===0)&&(ie[a].options=[{label:"選択肢 1",skip_to:null},{label:"選択肢 2",skip_to:null}]),ln()})}),e.querySelectorAll(".chk-q-req").forEach(t=>{t.addEventListener("change",n=>{const a=Number(n.target.getAttribute("data-q-index"));ie[a].required=n.target.checked})}),e.querySelectorAll(".btn-del-q").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index"));ie.splice(n,1),ln()})}),e.querySelectorAll(".btn-move-q-up").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index"));if(n>0){const a=ie[n];ie[n]=ie[n-1],ie[n-1]=a,ln()}})}),e.querySelectorAll(".btn-move-q-down").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index"));if(n<ie.length-1){const a=ie[n];ie[n]=ie[n+1],ie[n+1]=a,ln()}})}),e.querySelectorAll(".btn-add-opt").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index"));ie[n].options||(ie[n].options=[]),ie[n].options.push({label:`選択肢 ${ie[n].options.length+1}`,skip_to:null}),ln()})}),e.querySelectorAll(".btn-add-date-opt").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index"));fi("question",n)})}),e.querySelectorAll(".input-opt-label").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-q-index")),s=Number(n.target.getAttribute("data-opt-index"));ie[a].options[s].label=n.target.value})}),e.querySelectorAll(".select-opt-skip").forEach(t=>{t.addEventListener("change",n=>{const a=Number(n.target.getAttribute("data-q-index")),s=Number(n.target.getAttribute("data-opt-index"));ie[a].options[s].skip_to=n.target.value||null})}),e.querySelectorAll(".btn-del-opt").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index")),a=Number(t.getAttribute("data-opt-index"));ie[n].options.splice(a,1),ln()})})}}async function ac(){var c,m,f,b,h,g,p,y,x;const e=(c=document.getElementById("input-survey-title"))==null?void 0:c.value.trim();if(!e){alert("アンケートのタイトルを入力してください");return}const t=((m=document.getElementById("input-survey-desc"))==null?void 0:m.value.trim())||"",n=((f=document.getElementById("select-survey-status"))==null?void 0:f.value)||"active",a=((b=document.getElementById("input-survey-deadline"))==null?void 0:b.value.trim())||"",s=((h=document.getElementById("chk-survey-enable-schedule"))==null?void 0:h.checked)||!1,r=((g=document.getElementById("chk-survey-enable-family"))==null?void 0:g.checked)||!1,o=((p=document.getElementById("chk-survey-enable-orders"))==null?void 0:p.checked)||!1,i=((y=document.getElementById("chk-survey-public-results"))==null?void 0:y.checked)??!0,d=!la,l=new Date().toISOString().split("T")[0],u={id:la||`survey_${Date.now()}`,title:e,description:t,status:n,deadline:a,public_results:i,enable_schedule:s,schedule_options:s?kn.filter(v=>v.trim()):[],enable_family:r,enable_orders:o,order_items:o?mn.filter(v=>v.name.trim()):[],questions:ie,created_by:(Sn==null?void 0:Sn.name)||"管理者",created_at:la&&((x=fe.find(v=>v.id===la))==null?void 0:x.created_at)||l,updated_at:l};await mi(u,d),yr(),na()}let ya=null;function Us(e,t=!1){const n=document.getElementById("modal-survey-results");if(!n)return;const a=fe.find(i=>i.id===e);if(!a)return;ya=a;const s=Ae.filter(i=>i.survey_id===e),r=t||!Jn;document.getElementById("results-survey-title").textContent=a.title,document.getElementById("results-survey-subtitle").textContent=`回答数: ${s.length}件 | 締切: ${a.deadline||"なし"}${r?" (閲覧モード)":""}`;const o=document.getElementById("btn-export-survey-csv");o&&(r?o.classList.add("hidden"):o.classList.remove("hidden")),rc(a,s),oc(a,s),ic(a,s),dc(a,s),lc(a,s,r),n.classList.remove("hidden")}function sc(){const e=document.getElementById("modal-survey-results");e&&e.classList.add("hidden"),ya=null}function rc(e,t){const n=t.length;let a=0;t.forEach(o=>{o.family_members&&o.family_members.length>0?a+=o.family_members.length:a+=1});const s=t.reduce((o,i)=>o+(Number(i.total_amount)||0),0),r=document.getElementById("results-summary-cards");r&&(r.innerHTML=`
        <div class="bg-teal-50 border border-teal-200 rounded-xl p-4 text-center">
            <span class="text-xs text-teal-700 font-bold block mb-1">総回答件数</span>
            <span class="text-2xl font-black text-teal-800">${n} <span class="text-xs font-normal">件</span></span>
        </div>
        <div class="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
            <span class="text-xs text-blue-700 font-bold block mb-1">参加予定人数 (家族含む)</span>
            <span class="text-2xl font-black text-blue-800">${a} <span class="text-xs font-normal">名</span></span>
        </div>
        ${e.enable_orders?`
        <div class="bg-purple-50 border border-purple-200 rounded-xl p-4 text-center">
            <span class="text-xs text-purple-700 font-bold block mb-1">注文総額</span>
            <span class="text-2xl font-black text-purple-800">¥${s.toLocaleString()}</span>
        </div>
        `:""}
    `)}function oc(e,t){const n=document.getElementById("results-schedule-container");if(!n)return;if(!e.enable_schedule||!e.schedule_options||e.schedule_options.length===0){n.classList.add("hidden");return}n.classList.remove("hidden");const a={};e.schedule_options.forEach(r=>{a[r]={ok:[],maybe:[],ng:[]}}),t.forEach(r=>{const o=r.respondent_name||"無名";r.schedules&&Object.entries(r.schedules).forEach(([i,d])=>{a[i]&&(d==="○"||d==="ok"?a[i].ok.push(o):d==="△"||d==="maybe"?a[i].maybe.push(o):(d==="×"||d==="ng")&&a[i].ng.push(o))})});const s=document.getElementById("results-schedule-tbody");s&&(s.innerHTML=e.schedule_options.map(r=>{const o=a[r],i=o.ok.join("、 ");return`
            <tr class="border-b border-gray-100 hover:bg-gray-50/50">
                <td class="px-3 py-2.5 font-bold text-gray-800 whitespace-nowrap">${me(r)}</td>
                <td class="px-3 py-2.5 text-center font-extrabold text-emerald-600 bg-emerald-50/30">
                    ${o.ok.length}
                </td>
                <td class="px-3 py-2.5 text-center font-bold text-amber-600">
                    ${o.maybe.length}
                </td>
                <td class="px-3 py-2.5 text-center font-bold text-gray-400">
                    ${o.ng.length}
                </td>
                <td class="px-3 py-2.5 text-xs text-gray-600 max-w-xs truncate" title="${me(i)}">
                    ${me(i)||'<span class="text-gray-300">なし</span>'}
                </td>
            </tr>
        `}).join(""))}function ic(e,t){const n=document.getElementById("results-orders-container");if(!n)return;if(!e.enable_orders||!e.order_items||e.order_items.length===0){n.classList.add("hidden");return}n.classList.remove("hidden");const a={};e.order_items.forEach(r=>{a[r.id]={name:r.name,price:r.price,count:0}}),t.forEach(r=>{r.orders&&Object.entries(r.orders).forEach(([o,i])=>{a[o]&&(a[o].count+=Number(i)||0)})});const s=document.getElementById("results-orders-tbody");s&&(s.innerHTML=e.order_items.map(r=>{const o=a[r.id]||{count:0},i=o.count*r.price;return`
            <tr class="border-b border-gray-100 hover:bg-gray-50/50">
                <td class="px-3 py-2.5 font-bold text-gray-800">${me(r.name)}</td>
                <td class="px-3 py-2.5 text-right font-mono text-gray-600">¥${r.price.toLocaleString()}</td>
                <td class="px-3 py-2.5 text-center font-extrabold text-purple-600">${o.count} <span class="text-xs font-normal">個</span></td>
                <td class="px-3 py-2.5 text-right font-extrabold text-purple-800 font-mono">¥${i.toLocaleString()}</td>
            </tr>
        `}).join(""))}function dc(e,t){const n=document.getElementById("results-questions-list");if(n){if(!e.questions||e.questions.length===0){n.innerHTML='<p class="text-xs text-gray-400">設問はありません</p>';return}n.innerHTML=e.questions.map((a,s)=>{const r=t.map(o=>o.answers&&o.answers[a.id]).filter(o=>o!=null&&o!=="");if(a.type==="single"||a.type==="multiple"){const o={};(a.options||[]).forEach(d=>o[d.label]=0),o["(未回答)"]=0,r.forEach(d=>{Array.isArray(d)?d.forEach(l=>{o[l]=(o[l]||0)+1}):o[d]!==void 0?o[d]+=1:o[d]=(o[d]||0)+1});const i=t.length;return`
                <div class="bg-gray-50 rounded-xl p-4 border border-gray-200 mb-3">
                    <h4 class="text-xs font-bold text-gray-800 mb-2">設問 ${s+1}: ${me(a.title)}</h4>
                    <div class="space-y-1.5">
                        ${Object.entries(o).filter(([d,l])=>d!=="(未回答)"||l>0).map(([d,l])=>{const u=i>0?Math.round(l/i*100):0;return`
                                <div>
                                    <div class="flex justify-between text-xs mb-0.5">
                                        <span class="text-gray-700">${me(d)}</span>
                                        <span class="font-bold text-gray-900">${l}票 (${u}%)</span>
                                    </div>
                                    <div class="w-full bg-gray-200 rounded-full h-2">
                                        <div class="bg-teal-600 h-2 rounded-full" style="width: ${u}%"></div>
                                    </div>
                                </div>
                            `}).join("")}
                    </div>
                </div>
            `}else return`
                <div class="bg-gray-50 rounded-xl p-4 border border-gray-200 mb-3">
                    <h4 class="text-xs font-bold text-gray-800 mb-2">設問 ${s+1}: ${me(a.title)} (${r.length}件の回答)</h4>
                    <div class="max-h-36 overflow-y-auto space-y-1.5 pr-2 scrollbar-thin">
                        ${r.length>0?r.map(o=>`
                            <div class="bg-white p-2 rounded border border-gray-200 text-xs text-gray-700">
                                ${me(String(o))}
                            </div>
                        `).join(""):'<span class="text-xs text-gray-400">回答がありません</span>'}
                    </div>
                </div>
            `}).join("")}}function lc(e,t,n=!1){const a=document.getElementById("th-results-actions");a&&(n?a.classList.add("hidden"):a.classList.remove("hidden"));const s=document.getElementById("results-responses-tbody");if(!s)return;const r=n?5:6;if(t.length===0){s.innerHTML=`<tr><td colspan="${r}" class="text-center py-6 text-xs text-gray-400">まだ回答がありません</td></tr>`;return}s.innerHTML=t.map(o=>{const i=(o.family_members||[]).map(l=>l.name).join("、 ")||"-",d=o.orders?Object.entries(o.orders).filter(([l,u])=>u>0).map(([l,u])=>{const c=(e.order_items||[]).find(m=>m.id===l);return`${c?c.name:l} ×${u}`}).join(", "):"-";return`
            <tr class="border-b border-gray-100 hover:bg-gray-50/50 text-xs">
                <td class="px-3 py-2 text-gray-400 whitespace-nowrap">${o.created_at||"-"}</td>
                <td class="px-3 py-2 font-bold text-gray-900 whitespace-nowrap">${me(o.respondent_name)}</td>
                <td class="px-3 py-2 text-gray-600 max-w-xs truncate" title="${me(i)}">${me(i)}</td>
                <td class="px-3 py-2 text-gray-600 max-w-xs truncate" title="${me(d)}">${me(d)}</td>
                <td class="px-3 py-2 text-right font-mono font-bold text-purple-700">¥${(Number(o.total_amount)||0).toLocaleString()}</td>
                ${n?"":`
                <td class="px-3 py-2 text-center whitespace-nowrap">
                    <div class="flex items-center justify-center gap-1.5">
                        <button class="btn-copy-response-edit-url px-2 py-1 text-[11px] font-bold text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded transition cursor-pointer" data-id="${o.id}" title="本人用の修正URLを発行してコピー">
                            🔗 修正URL
                        </button>
                        <button class="btn-delete-response px-2 py-1 text-[11px] font-bold text-red-600 hover:bg-red-50 rounded transition cursor-pointer" data-id="${o.id}" data-name="${me(o.respondent_name)}" title="この回答を削除">
                            🗑️
                        </button>
                    </div>
                </td>
                `}
            </tr>
        `}).join(""),n||(s.querySelectorAll(".btn-copy-response-edit-url").forEach(o=>{o.addEventListener("click",()=>{const i=o.getAttribute("data-id"),d=`${window.location.origin}${window.location.pathname}#survey-${e.id}&response=${i}`;navigator.clipboard.writeText(d).then(()=>{alert(`回答修正用URLをコピーしました！
ご本人に案内してください。

${d}`)}).catch(()=>{prompt("以下のURLをコピーしてください:",d)})})}),s.querySelectorAll(".btn-delete-response").forEach(o=>{o.addEventListener("click",async()=>{const i=o.getAttribute("data-id"),d=o.getAttribute("data-name")||"この回答者";confirm(`「${d}」さんの回答データを削除しますか？
（集計や出欠、注文数から除外されます）`)&&await Kl(i)})}))}function cc(){if(!ya)return;const e=ya,t=Ae.filter(d=>d.survey_id===e.id),n=["回答ID","回答日時","回答者(代表者名)"];e.enable_family&&n.push("家族メンバー一覧"),e.enable_schedule&&e.schedule_options&&e.schedule_options.forEach(d=>{n.push(`日程: ${d}`)}),e.questions&&e.questions.forEach((d,l)=>{n.push(`設問${l+1}: ${d.title}`)}),e.enable_orders&&e.order_items&&(e.order_items.forEach(d=>{n.push(`注文: ${d.name} (${d.price}円)`)}),n.push("注文合計金額(円)"));const a=[n];t.forEach(d=>{const l=[d.id,d.created_at||"",d.respondent_name||""];if(e.enable_family){const u=(d.family_members||[]).map(c=>`${c.name}${c.role?`(${c.role})`:""}`).join(", ");l.push(u)}e.enable_schedule&&e.schedule_options&&e.schedule_options.forEach(u=>{l.push(d.schedules&&d.schedules[u]||"")}),e.questions&&e.questions.forEach(u=>{const c=d.answers?d.answers[u.id]:"";Array.isArray(c)?l.push(c.join("; ")):l.push(c||"")}),e.enable_orders&&e.order_items&&(e.order_items.forEach(u=>{const c=d.orders&&d.orders[u.id]||0;l.push(c)}),l.push(d.total_amount||0)),a.push(l)});const s=a.map(d=>d.map(l=>`"${String(l||"").replace(/"/g,'""')}"`).join(",")).join(`
`),r=new Blob([new Uint8Array([239,187,191]),s],{type:"text/csv;charset=utf-8;"}),o=document.createElement("a");o.href=URL.createObjectURL(r);const i=new Date().toISOString().split("T")[0];o.download=`survey_${e.id}_${i}.csv`,o.click()}let ja=null,fn=[],Is=null;async function ma(e,t=null,n=null){var d;(d=document.getElementById("loading-overlay"))==null||d.classList.add("hidden");const a=document.getElementById("loading-detail-text");a&&(a.style.opacity="0"),["auth-view","signup-view","password-reset-view","password-update-view","app-menu-view","app-view","attendance-view","view-users","dashboard-view","dashboard-settings","position-simulator-view","info-view"].forEach(l=>{const u=document.getElementById(l);u&&u.classList.add("hidden")});const s=document.getElementById("survey-respond-view");s&&s.classList.remove("hidden");const r=document.getElementById("survey-respond-form-container"),o=document.getElementById("survey-respond-error-container"),i=document.getElementById("survey-respond-success-container");i&&i.classList.add("hidden");try{if(gi(),(!fe||fe.length===0)&&await hr(),!n){const h=window.location.hash||"",g=window.location.search||"",p=(h+"&"+g).match(/[?&#]d=([^&]+)/);p&&p[1]&&(n=p[1])}let l=fe.find(h=>h.id===e);if(!l&&n)try{const h=Zl(n);if(h&&(h.id===e||!e)){l=h,fe.unshift(l);try{localStorage.setItem(Yn,JSON.stringify(fe))}catch{}}}catch(h){console.warn("Embedded survey restore failed:",h)}if(l||(await hr(),l=fe.find(h=>h.id===e)),!l&&e)try{const h=decodeURIComponent(e).trim();l=fe.find(g=>g.id===h)}catch{}if(!l){if(r&&r.classList.add("hidden"),o){o.classList.remove("hidden");const h=document.getElementById("survey-respond-error-title"),g=document.getElementById("survey-respond-error-desc");h&&(h.textContent="アンケートが見つかりませんでした"),g&&(g.innerHTML=`指定されたアンケート（ID: <span class="font-mono font-bold">${e||"未指定"}</span>）が存在しないか、URLが正しくない可能性があります。<br>最新のアンケートURLをご確認ください。`)}return}o&&o.classList.add("hidden"),r&&r.classList.remove("hidden"),ja=l,fn=[];let u=null;t&&(u=Ae.find(h=>h.id===t));const c=document.getElementById("respond-edit-mode-banner"),m=document.getElementById("btn-submit-survey-response");u?(Is=u.id,c&&c.classList.remove("hidden"),m&&(m.textContent="回答を更新する")):(Is=null,c&&c.classList.add("hidden"),m&&(m.textContent="回答を送信する")),document.getElementById("respond-survey-title").textContent=l.title,document.getElementById("respond-survey-desc").innerHTML=l.description?l.description.replace(/\n/g,"<br>"):"",document.getElementById("respond-survey-deadline").textContent=l.deadline?`回答期限: ${l.deadline}`:"";const f=document.getElementById("btn-view-public-results");f&&(l.public_results!==!1?(f.classList.remove("hidden"),f.onclick=()=>Us(l.id,!0)):f.classList.add("hidden"));const b=document.getElementById("input-respondent-name");b&&(u?b.value=u.respondent_name||"":b.value=Sn&&Sn.name?Sn.name:""),u&&u.family_members?fn=JSON.parse(JSON.stringify(u.family_members)):fn=[],Wr(l),uc(l,u?u.schedules:null),mc(l,u?u.answers:null),fc(l,u?u.orders:null),window.scrollTo({top:0,behavior:"smooth"})}catch(l){if(console.error("Error in openSurveyResponsePage:",l),r&&r.classList.add("hidden"),o){o.classList.remove("hidden");const u=document.getElementById("survey-respond-error-title"),c=document.getElementById("survey-respond-error-desc");u&&(u.textContent="エラーが発生しました"),c&&(c.innerHTML=`アンケートの読み込み中にエラーが発生しました。<br><span class="text-xs text-red-500 font-mono">${l.message||l}</span>`)}}}function Wr(e){const t=document.getElementById("respond-family-section");if(!t)return;if(!e.enable_family){t.classList.add("hidden");return}t.classList.remove("hidden");const n=document.getElementById("respond-family-list");n&&(n.innerHTML=fn.map((a,s)=>`
        <div class="flex items-center gap-2 mb-2 bg-gray-50 p-2 rounded-xl border border-gray-200">
            <input type="text" class="input-fam-name flex-grow border border-gray-300 rounded-lg p-2 text-xs" value="${me(a.name)}" data-index="${s}" placeholder="ご家族・選手のお名前 (例: 翔太)">
            <select class="select-fam-role border border-gray-300 rounded-lg p-2 text-xs bg-white font-bold" data-index="${s}">
                <option value="選手" ${a.role==="選手"?"selected":""}>選手</option>
                <option value="保護者" ${a.role==="保護者"?"selected":""}>保護者</option>
                <option value="兄弟・姉妹" ${a.role==="兄弟・姉妹"?"selected":""}>兄弟・姉妹</option>
                <option value="その他" ${a.role==="その他"?"selected":""}>その他</option>
            </select>
            <button class="btn-del-fam text-xs text-red-500 hover:text-red-700 p-2" data-index="${s}">🗑️</button>
        </div>
    `).join(""),n.querySelectorAll(".input-fam-name").forEach(a=>{a.addEventListener("input",s=>{const r=Number(s.target.getAttribute("data-index"));fn[r].name=s.target.value})}),n.querySelectorAll(".select-fam-role").forEach(a=>{a.addEventListener("change",s=>{const r=Number(s.target.getAttribute("data-index"));fn[r].role=s.target.value})}),n.querySelectorAll(".btn-del-fam").forEach(a=>{a.addEventListener("click",()=>{const s=Number(a.getAttribute("data-index"));fn.splice(s,1),Wr(e)})}))}function uc(e,t=null){const n=document.getElementById("respond-schedule-section");if(!n)return;if(!e.enable_schedule||!e.schedule_options||e.schedule_options.length===0){n.classList.add("hidden");return}n.classList.remove("hidden");const a=document.getElementById("respond-schedule-list");a&&(a.innerHTML=e.schedule_options.map((s,r)=>{const o=t&&t[s]?t[s]:"○";return`
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl border border-gray-200 bg-white mb-2.5">
            <span class="text-xs font-bold text-gray-800">${me(s)}</span>
            <div class="flex items-center gap-4">
                <label class="flex items-center gap-1.5 cursor-pointer text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 hover:bg-emerald-100 transition">
                    <input type="radio" name="respond_sched_${r}" value="○" ${o==="○"?"checked":""} class="text-emerald-600 focus:ring-emerald-500">
                    <span>○ (参加)</span>
                </label>
                <label class="flex items-center gap-1.5 cursor-pointer text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-200 hover:bg-amber-100 transition">
                    <input type="radio" name="respond_sched_${r}" value="△" ${o==="△"?"checked":""} class="text-amber-600 focus:ring-amber-500">
                    <span>△ (未定)</span>
                </label>
                <label class="flex items-center gap-1.5 cursor-pointer text-xs font-bold text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-100 transition">
                    <input type="radio" name="respond_sched_${r}" value="×" ${o==="×"?"checked":""} class="text-gray-600 focus:ring-gray-500">
                    <span>× (不参加)</span>
                </label>
            </div>
        </div>
        `}).join(""))}function mc(e,t=null){const n=document.getElementById("respond-questions-section");if(!n)return;if(!e.questions||e.questions.length===0){n.classList.add("hidden");return}n.classList.remove("hidden");const a=document.getElementById("respond-questions-list");a&&(a.innerHTML=e.questions.map((s,r)=>{const o=t?t[s.id]:void 0;return`
        <div id="respond-q-block-${s.id}" class="respond-q-block p-4 rounded-xl border border-gray-200 bg-white mb-4 transition-all" data-q-id="${s.id}">
            <div class="flex items-start gap-2 mb-2">
                <span class="px-2 py-0.5 rounded bg-teal-100 text-teal-800 text-xs font-bold shrink-0">Q${r+1}</span>
                <div>
                    <h4 class="text-xs font-bold text-gray-900 leading-snug">
                        ${me(s.title)}
                        ${s.required?'<span class="text-red-500 ml-1">*必須</span>':""}
                    </h4>
                    ${s.help?`<p class="text-[11px] text-gray-500 mt-0.5">${me(s.help)}</p>`:""}
                </div>
            </div>

            <div class="mt-3 pl-2">
                ${pc(s,o)}
            </div>
        </div>
        `}).join(""),a.querySelectorAll('input[type="radio"].q-opt-radio').forEach(s=>{s.addEventListener("change",()=>{$o(e)})}),$o(e))}function pc(e,t=void 0){if(e.type==="single")return(e.options||[]).map((n,a)=>{const s=t!==void 0?t===n.label:a===0;return`
            <label class="flex items-center gap-2 cursor-pointer text-xs text-gray-700 mb-2 hover:text-teal-700">
                <input type="radio" name="respond_ans_${e.id}" value="${me(n.label)}" class="q-opt-radio text-teal-600 focus:ring-teal-500" data-q-id="${e.id}" data-skip-to="${n.skip_to||""}" ${s?"checked":""}>
                <span>${me(n.label)}</span>
            </label>
            `}).join("");if(e.type==="multiple")return(e.options||[]).map(n=>{const a=Array.isArray(t)?t.includes(n.label):!1;return`
            <label class="flex items-center gap-2 cursor-pointer text-xs text-gray-700 mb-2 hover:text-teal-700">
                <input type="checkbox" name="respond_ans_${e.id}" value="${me(n.label)}" ${a?"checked":""} class="rounded text-teal-600 focus:ring-teal-500">
                <span>${me(n.label)}</span>
            </label>
            `}).join("");{const n=t!==void 0?String(t):"";return`
            <textarea name="respond_ans_${e.id}" rows="3" class="w-full border border-gray-300 rounded-lg p-2 text-xs focus:ring-2 focus:ring-teal-500 outline-none" placeholder="回答を入力してください...">${me(n)}</textarea>
        `}}function $o(e){if(!e.questions)return;let t=new Set;e.questions.forEach((n,a)=>{if(n.type==="single"){const s=document.querySelector(`input[name="respond_ans_${n.id}"]:checked`);if(s){const r=s.getAttribute("data-skip-to");if(r==="__END__")for(let o=a+1;o<e.questions.length;o++)t.add(e.questions[o].id);else if(r){const o=e.questions.findIndex(i=>i.id===r);if(o>a)for(let i=a+1;i<o;i++)t.add(e.questions[i].id)}}}}),e.questions.forEach(n=>{var s,r;const a=document.getElementById(`respond-q-block-${n.id}`);if(a)if(t.has(n.id)){if(a.classList.add("opacity-40","bg-gray-100","pointer-events-none"),!a.querySelector(".skip-badge")){const i=document.createElement("span");i.className="skip-badge text-[10px] bg-gray-300 text-gray-700 font-bold px-1.5 py-0.5 rounded ml-2",i.textContent="スキップされました",(s=a.querySelector("h4"))==null||s.appendChild(i)}}else a.classList.remove("opacity-40","bg-gray-100","pointer-events-none"),(r=a.querySelector(".skip-badge"))==null||r.remove()})}function fc(e,t=null){const n=document.getElementById("respond-orders-section");if(!n)return;if(!e.enable_orders||!e.order_items||e.order_items.length===0){n.classList.add("hidden");return}n.classList.remove("hidden");const a=document.getElementById("respond-orders-list");a&&(a.innerHTML=e.order_items.map(s=>{const r=t&&t[s.id]!==void 0?Number(t[s.id]):0;return`
        <div class="flex items-center justify-between p-3 rounded-xl border border-gray-200 bg-white mb-2.5">
            <div>
                <span class="block text-xs font-bold text-gray-900">${me(s.name)}</span>
                <span class="text-xs text-teal-700 font-mono font-bold">¥${s.price.toLocaleString()}</span>
            </div>
            <div class="flex items-center gap-2">
                <span class="text-xs text-gray-500">数量:</span>
                <select class="select-order-qty border border-gray-300 rounded-lg p-1.5 text-xs bg-white font-bold" data-item-id="${s.id}" data-price="${s.price}">
                    ${Array.from({length:(s.max||10)+1},(o,i)=>`<option value="${i}" ${i===r?"selected":""}>${i}</option>`).join("")}
                </select>
            </div>
        </div>
        `}).join(""),a.querySelectorAll(".select-order-qty").forEach(s=>{s.addEventListener("change",Io)}),Io())}function Io(){let e=0;document.querySelectorAll(".select-order-qty").forEach(n=>{const a=Number(n.value)||0,s=Number(n.getAttribute("data-price"))||0;e+=a*s});const t=document.getElementById("respond-orders-total-amount");t&&(t.textContent=`¥${e.toLocaleString()}`)}async function gc(){var x,v,L,w;if(!ja)return;const e=ja,t=(x=document.getElementById("input-respondent-name"))==null?void 0:x.value.trim();if(!t){alert("保護者氏名（選手氏名）を入力してください"),(v=document.getElementById("input-respondent-name"))==null||v.focus();return}const n={};e.enable_schedule&&e.schedule_options&&e.schedule_options.forEach((S,I)=>{const E=document.querySelector(`input[name="respond_sched_${I}"]:checked`);E&&(n[S]=E.value)});const a={};let s=!1;if(e.questions&&e.questions.forEach(S=>{var _;const I=document.getElementById(`respond-q-block-${S.id}`);if(!(I&&I.classList.contains("opacity-40")))if(S.type==="single"){const $=document.querySelector(`input[name="respond_ans_${S.id}"]:checked`);$?a[S.id]=$.value:S.required&&(s=!0)}else if(S.type==="multiple"){const $=Array.from(document.querySelectorAll(`input[name="respond_ans_${S.id}"]:checked`)).map(P=>P.value);a[S.id]=$,S.required&&$.length===0&&(s=!0)}else{const $=(_=document.querySelector(`textarea[name="respond_ans_${S.id}"]`))==null?void 0:_.value.trim();a[S.id]=$||"",S.required&&!$&&(s=!0)}}),s){alert("必須の設問に回答してください。");return}const r={};let o=0;e.enable_orders&&e.order_items&&document.querySelectorAll(".select-order-qty").forEach(S=>{const I=S.getAttribute("data-item-id"),E=Number(S.value)||0,_=Number(S.getAttribute("data-price"))||0;r[I]=E,o+=E*_});const i=!!Is,d=Is||`resp_${Date.now()}`,l=new Date,u=`${l.getFullYear()}-${String(l.getMonth()+1).padStart(2,"0")}-${String(l.getDate()).padStart(2,"0")} ${String(l.getHours()).padStart(2,"0")}:${String(l.getMinutes()).padStart(2,"0")}`,c={id:d,survey_id:e.id,respondent_name:t,family_members:fn.filter(S=>S.name.trim()),schedules:n,answers:a,orders:r,total_amount:o,created_at:u};await Yl(c);const m=`${window.location.origin}${window.location.pathname}#survey-${e.id}&response=${c.id}`,f=document.getElementById("input-edit-response-url");f&&(f.value=m);const b=document.getElementById("btn-copy-edit-url");b&&(b.onclick=()=>{navigator.clipboard.writeText(m).then(()=>{alert(`回答修正用URLをコピーしました！
後から回答を変更する場合は、このURLから修正できます。`)}).catch(()=>{prompt("以下のURLをコピーしてください:",m)})});const h=document.getElementById("btn-re-edit-response");h&&(h.onclick=()=>{ma(e.id,c.id)});const g=document.getElementById("btn-view-results-from-success");g&&(e.public_results!==!1?(g.classList.remove("hidden"),g.onclick=()=>Us(e.id,!0)):g.classList.add("hidden"));const p=document.getElementById("survey-respond-success-title"),y=document.getElementById("survey-respond-success-desc");p&&(p.textContent=i?"回答を更新しました！":"回答を受け付けました！"),y&&(y.innerHTML=i?"回答内容の変更が正常に保存されました。<br>内容は役員・担当者へ最新状態で共有されます。":"ご回答いただきありがとうございました。<br>内容は役員・担当者へ共有されます。"),(L=document.getElementById("survey-respond-form-container"))==null||L.classList.add("hidden"),(w=document.getElementById("survey-respond-success-container"))==null||w.classList.remove("hidden"),window.scrollTo({top:0,behavior:"smooth"})}function me(e){return e?String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}let So=!1;function gi(){var e,t,n,a,s,r,o,i,d,l,u,c,m,f,b,h,g,p,y,x,v,L,w,S,I;So||(So=!0,(e=document.getElementById("btn-survey-new"))==null||e.addEventListener("click",()=>pi()),(t=document.getElementById("chk-survey-enable-schedule"))==null||t.addEventListener("change",vr),(n=document.getElementById("chk-survey-enable-orders"))==null||n.addEventListener("change",vr),(a=document.getElementById("btn-add-sched-opt"))==null||a.addEventListener("click",()=>{kn.push(`候補日 ${kn.length+1}`),js()}),(s=document.getElementById("btn-open-date-picker-sched"))==null||s.addEventListener("click",()=>{fi("schedule")}),(r=document.getElementById("btn-close-date-picker"))==null||r.addEventListener("click",xr),(o=document.getElementById("btn-cancel-date-picker"))==null||o.addEventListener("click",xr),(i=document.getElementById("btn-dp-prev-month"))==null||i.addEventListener("click",()=>{ke.viewMonth--,ke.viewMonth<0&&(ke.viewMonth=11,ke.viewYear--),Hn()}),(d=document.getElementById("btn-dp-next-month"))==null||d.addEventListener("click",()=>{ke.viewMonth++,ke.viewMonth>11&&(ke.viewMonth=0,ke.viewYear++),Hn()}),(l=document.getElementById("btn-dp-today"))==null||l.addEventListener("click",()=>{const E=new Date;ke.viewYear=E.getFullYear(),ke.viewMonth=E.getMonth(),Hn()}),(u=document.getElementById("btn-dp-select-weekends"))==null||u.addEventListener("click",tc),(c=document.getElementById("btn-dp-clear-all"))==null||c.addEventListener("click",()=>{ke.selectedDates.clear(),Hn()}),(m=document.getElementById("btn-apply-date-picker"))==null||m.addEventListener("click",nc),(f=document.getElementById("btn-add-order-item"))==null||f.addEventListener("click",()=>{mn.push({id:`item_${Date.now()}`,name:`注文品目 ${mn.length+1}`,price:500,max:10}),Vr()}),(b=document.getElementById("btn-add-question"))==null||b.addEventListener("click",()=>{ie.push({id:`q_${Date.now()}`,type:"single",title:`設問 ${ie.length+1}`,required:!1,options:[{label:"選択肢 1",skip_to:null},{label:"選択肢 2",skip_to:null}],help:""}),ln()}),(h=document.getElementById("btn-save-survey"))==null||h.addEventListener("click",ac),(g=document.getElementById("btn-close-survey-editor"))==null||g.addEventListener("click",yr),(p=document.getElementById("btn-cancel-survey-editor"))==null||p.addEventListener("click",yr),(y=document.getElementById("btn-close-survey-results"))==null||y.addEventListener("click",sc),(x=document.getElementById("btn-export-survey-csv"))==null||x.addEventListener("click",cc),(v=document.getElementById("btn-respond-add-family"))==null||v.addEventListener("click",()=>{fn.push({name:"",role:"選手"}),ja&&Wr(ja)}),(L=document.getElementById("btn-submit-survey-response"))==null||L.addEventListener("click",gc),(w=document.getElementById("btn-back-from-survey-respond"))==null||w.addEventListener("click",()=>{if(Sn){const E=document.getElementById("survey-respond-view");E&&E.classList.add("hidden");const _=document.getElementById("info-view");_&&_.classList.remove("hidden"),na()}else{const E=document.getElementById("survey-respond-view");E&&E.classList.add("hidden");const _=document.getElementById("auth-view");_&&_.classList.remove("hidden")}}),(S=document.getElementById("btn-survey-error-reload"))==null||S.addEventListener("click",()=>{window.location.reload()}),(I=document.getElementById("btn-survey-error-home"))==null||I.addEventListener("click",()=>{window.location.href=window.location.pathname}))}let st=null,Bt=null,wr="user",vn=!1,Xt="docs",dt=[],at=[],Ss="すべて",ks="すべて",Ua="",Kn="";const Ls="ants_info_documents_v1",Bs="ants_info_links_v1",bi="ants_info_top_md_v1",bc=`## 🐜 Arinko Ants チーム情報 &amp; ドキュメントポータル
本ポータルでは、チーム運営に関する**各種マニュアル（配車・当番・緊急対応）**の閲覧、**合宿・イベント出欠アンケート（日程調整・お弁当注文）**の実施、および**グラウンド地図や公式連盟などの便利リンク集**を一元管理しています。

> [!NOTE]
> - **配車調整マニュアル**や**当番業務の手引き**は「ドキュメント」タブよりいつでも閲覧・ダウンロード可能です。
> - 夏季合宿やイベントの日程調整・注文アンケートは「アンケート」タブから回答できます（ゲスト回答も可能）。
`,ko=[{id:"doc-manual-dispatch",title:"配車調整機能 利用者マニュアル",category:"配車マニュアル",summary:"少年野球チーム「Arinko Ants」の活動におけるイベント配車の自動作成・手動微調整・LINE案内出力までの全体操作マニュアルです。",content:`# 配車調整機能 利用者マニュアル

本システムは、少年野球チーム「Arinko Ants（ありんこアントス）」の活動におけるイベント時の配車（メンバーの乗り分け・駐車場の割り当て）を自動的に行い、手動での微調整を経て、LINE等にそのまま貼り付けられる案内テキストを素早く作成・共有するためのシステムです。

> [!TIP]
> 配車作成はイベント前日の夜までに行い、LINE等で保護者グループへ共有してください。

---

## 1. 配車調整の全体フロー

配車作成は、以下のステップで進めます。

1. **イベント・タイムラインの入力**: 日時・相手チーム名・集合場所・タイムラインを入力
2. **グラウンド・駐車場情報の入力**: 目的地グラウンドと指定駐車場の上限台数を入力
3. **参加者・車とドライバーの選択**: 参加する選手・保護者、出す車と運転手をチェック
4. **別便メンバーの指定**: 自車で直接現地へ向かうメンバーを指定
5. **割り当て実行（自動配車）**: ボタン1クリックで家族・学年・台数制限を自動最適化
6. **結果の確認・手動入れ替え調整**: ドラッグ＆ドロップまたはプルダウンで微調整
7. **テキスト出力・LINE等へ共有**: 連絡用テキストを生成してワンクリックコピー

---

## 2. 各セクションの入力と操作方法

### 2.1. イベント情報・タイムライン
- **イベント日**: 例：\`2026/6/14(日)\`
- **イベント名**: 例：\`vs向小金ファイターズ(富士見橋大会A)\`
- **イベントタイムライン**: 集合時間や出発時間などを入力（改行可）
  - *例*:
    - ⭕️東小集合 08:30
    - ⭕️東小出発 08:40
    - ⭕️グランドイン 08:50
    - ⭕️試合開始 10:00

### 2.2. グラウンド・駐車場情報
- **グラウンド名**: 遠征先や会場のグラウンド名
- **指定駐車場の名称 & 台数制限**: 指定枠の上限台数を設定すると、上限を超えた車は自動的に「指定以外（第2駐車場等）」へ割り振られます。
- **備考**: GoogleマップURLや「奥から順に駐車」などの現地ルールを記載できます。

### 2.3. 参加者・車・ドライバー選択
- **参加チェック**: 参加するメンバーにチェックを入れます。学年や学校も考慮されます。
- **車とドライバー**: 当日出動可能な車にチェックを入れ、ドライバーを選択します。
- **荷物車設定**: 道具車の場合「荷物あり (2名制限)」にチェックすると、定員を自動制限します。

### 2.4. 自動配車ルール
- **家族優先**: ドライバーと同じ家族（選手・保護者）が最優先で同乗します。
- **同学年・同学校優先**: 低学年の選手が一人きりにならないよう考慮して割り当てられます。
- **別便指定**: 自車直行のメンバーは配車から除外され「◆別便」枠にまとまります。`,files:[],created_by:"管理者",updated_at:"2026-06-01"},{id:"doc-emergency-guide",title:"緊急時対応・熱中症予防ガイドライン",category:"チーム運営・規約",summary:"練習中・試合中の負傷や熱中症発生時の応急手当手順、緊急搬送先リスト、連絡体制に関するガイドラインです。",content:`# 緊急時対応・熱中症予防ガイドライン

Arinko Antsでは、選手および指導者・保護者の安全確保を最優先として活動しています。

> [!WARNING]
> 意識障害・激しい痙攣・呼名に反応しない等の症状が見られた場合は、躊躇せず直ちに119番通報を行ってください。

---

## 1. 熱中症予防方針
- **WBGT（暑さ指数）の計測**: 夏季はグラウンド本部にてWBGTを定期計測します。
  - **WBGT 28〜31℃ (厳重警戒)**: 20〜30分おきに日陰での強制給水・塩分補給を実施。
  - **WBGT 31℃以上 (危険)**: 原則として激しい運動を中止または短縮練習に切り替え。
- **氷嚢・冷却タオルの常備**: ベンチ内にクーラーボックス（氷・保冷剤・スポドリ）を常備。

---

## 2. 負傷・体調不良発生時の対応フロー
1. **初期対応**: 直ちにプレーを止め、日陰の涼しい場所またはベンチへ移動。
2. **応急手当 (RICE処置)**:
   - Rest (安静)
   - Ice (冷却)
   - Compression (圧迫)
   - Elevation (挙上)
3. **保護者・責任者への連絡**: 当番保護者より保護者へ状況報告。
4. **救急搬送の判断**: 119番通報時は正確な場所（住所または学校名）を伝達。

---

## 3. 主な救急連絡先
- **流山市消防本部**: 119
- **流山中央病院**: 04-7154-1521
- **千葉県立東葛飾病院**: 04-7152-8111`,files:[],created_by:"チーム本部",updated_at:"2026-05-10"},{id:"doc-scorer-guide",title:"スコアラー記入の手引き・基本ルール",category:"野球ルール・スコア",summary:"公式戦・練習試合における早稲田式スコアブックの記入方法、凡例記号、打撃・走塁判定のポイント解説です。",content:"# スコアラー記入の手引き・基本ルール\n\n少年野球の試合記録を正確に残すための基本的なスコアブックの付け方です。\n\n---\n\n## 1. 基本記号一覧\n| プレー内容 | 記号 / 記入法 | 備考 |\n| :--- | :--- | :--- |\n| **単打 (ヒット)** | `-` | 1塁方向へ線を引く |\n| **二塁打** | `=` | 2塁方向へ線を引く |\n| **三塁打** | `≡` | 3塁方向へ線を引く |\n| **本塁打** | `HR` | ひし形を一周塗りつぶす |\n| **四球 / 死球** | `B` / `DB` | 1塁へ進塁 |\n| **三振** | `K` (空振り) / 逆さK (見逃し) | アウトカウント |\n| **ゴロ凡打** | `4-3` (セカンドゴロ) | 守備位置番号で記録 |\n| **フライ凡打** | `8` または `F8` (センターフライ) | - |\n| **失策 (エラー)** | `E` (例: `E5` サードエラー) | 打点なし |\n\n---\n\n## 2. 投球数・イニング管理\n- 大会規定による球数制限（1日あたり最大投球数）に注意し、1球ごとにカウントを記録します。\n- 交代時の打者・イニング・カウント・走者状況を明確に記載してください。",files:[],created_by:"スコア担当",updated_at:"2026-04-15"},{id:"doc-ground-rules",title:"ホームグラウンド利用規則 &amp; 当番業務マニュアル",category:"チーム運営・規約",summary:"東小学校グラウンド等の施設利用ルール、鍵の開錠・施錠手順、道具・倉庫の整理整頓、当番保護者の業務一覧です。",content:`# ホームグラウンド利用規則 & 当番業務マニュアル

## 1. 施設利用上の遵守事項
- 車両の乗り入れは原則指定の台数のみとし、正門付近のアイドリングは禁止です。
- 校舎内・体育館周辺への無断立ち入りは厳禁です。
- トイレ利用時は泥を落としてから利用し、トイレットペーパーの補充確認を行ってください。

---

## 2. 当番保護者の業務内容チェックリスト
- [ ] **朝の準備**:
  - [ ] 救急箱・クーラーボックス（氷・水・スポドリ）の準備
  - [ ] 日除けテントの設営（夏季）
  - [ ] 来客・指導者用ベンチの設置
- [ ] **練習中・試合中**:
  - [ ] 選手の体調変化（顔色・給水状況）の見守り
  - [ ] ファウルボール拾いの補助
- [ ] **終了時**:
  - [ ] グラウンド整備（トンボがけ・ベース撤去・散水）
  - [ ] ゴミの持ち帰り確認
  - [ ] 倉庫施錠および学校鍵の返却`,files:[],created_by:"父母会",updated_at:"2026-04-01"}],Lo=[{id:"link-official-site",title:"Arinko Ants 公式ホームページ",url:"https://arinkoants.sakura.ne.jp/",category:"公式・連盟",description:"チームの公式Webサイト。チーム紹介、選手募集案内、活動予定などが掲載されています。",icon:"🐜",display_order:1},{id:"link-google-calendar",title:"チーム活動予定 Googleカレンダー",url:"https://calendar.google.com/",category:"スケジュール・連絡",description:"練習日、遠征試合、大会スケジュールが登録されているGoogleカレンダーです。",icon:"📅",display_order:2},{id:"link-nagareyama-league",title:"流山市少年野球連盟 公式サイト",url:"http://nagareyama-baseball.jp/",category:"公式・連盟",description:"市内大会の組み合わせトーナメント表、試合日程、グラウンド規程などが確認できます。",icon:"⚾",display_order:3},{id:"link-chiba-league",title:"千葉県少年野球連盟",url:"http://chiba-baseball.jp/",category:"公式・連盟",description:"千葉県大会の要項、大会結果、競技規則の最新情報が掲載されています。",icon:"🏆",display_order:4},{id:"link-ground-map",title:"主な活動グラウンド案内 (Google Maps)",url:"https://maps.google.com/",category:"グラウンド・施設",description:"ホームグラウンド（東小学校）および近隣の流山市内グラウンドへのアクセス地図一覧です。",icon:"📍",display_order:5},{id:"link-weather-forecast",title:"流山市のピンポイント天気予報 (tenki.jp)",url:"https://tenki.jp/forecast/3/15/4510/12220/",category:"便利ツール",description:"当日の雨雲レーダー、1時間ごとの降水確率、風速、WBGT（熱中症指数）を確認できます。",icon:"☀️",display_order:6},{id:"link-baseball-rules",title:"公認野球規則 & 少年野球特別規則",url:"https://japan-baseball.jp/",category:"便利ツール",description:"全日本軟式野球連盟（JSBB）による少年野球特別規程および公認野球規則の解説です。",icon:"📖",display_order:7}],hi=["すべて","配車マニュアル","チーム運営・規約","野球ルール・スコア","その他"],yi=["すべて","公式・連盟","グラウンド・施設","スケジュール・連絡","便利ツール","その他"];async function ps({supabaseClient:e,currentUser:t,currentUserRole:n}){st=e,Bt=t,wr=n,vn=n==="admin"||(t==null?void 0:t.can_edit_info)===!0||n==="leader"&&(t==null?void 0:t.can_edit_info)!==!1,hc(),await yc(),await Wl({supabaseClient:st,currentUser:Bt,currentUserRole:wr,canManageInfo:vn}),Pc(),wi(),Ei()}function hc(){document.querySelectorAll(".info-admin-only").forEach(n=>{vn?n.classList.remove("hidden"):n.classList.add("hidden")});const t=document.getElementById("info-user-role-badge");t&&(wr==="admin"?(t.className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-purple-100 text-purple-700 border border-purple-200",t.textContent="管理者 (編集可)"):vn?(t.className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-teal-100 text-teal-700 border border-teal-200",t.textContent="編集可"):(t.className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-gray-100 text-gray-700 border border-gray-200",t.textContent="閲覧専用"))}async function yc(){let e=!1,t=!1,n=!1;if(st){try{const{data:a,error:s}=await st.from("info_documents").select("*").order("updated_at",{ascending:!1});!s&&a&&a.length>0&&(dt=a,e=!0)}catch(a){console.warn("Supabase info_documents select failed:",a)}try{const{data:a,error:s}=await st.from("info_links").select("*").order("display_order",{ascending:!0});!s&&a&&a.length>0&&(at=a,t=!0)}catch(a){console.warn("Supabase info_links select failed:",a)}try{const{data:a,error:s}=await st.from("info_pages").select("*").eq("id","top_announcement").single();!s&&a&&a.content&&(Kn=a.content,n=!0)}catch(a){console.warn("Supabase info_pages select failed:",a)}}if(!e)try{const a=localStorage.getItem(Ls);a?dt=JSON.parse(a):(dt=[...ko],localStorage.setItem(Ls,JSON.stringify(dt)))}catch{dt=[...ko]}if(!t)try{const a=localStorage.getItem(Bs);a?at=JSON.parse(a):(at=[...Lo],localStorage.setItem(Bs,JSON.stringify(at)))}catch{at=[...Lo]}if(!n){const a=localStorage.getItem(bi);Kn=a!==null?a:bc}}async function xi(e,t=!1){const n=dt.findIndex(a=>a.id===e.id);n>=0?dt[n]=e:dt.unshift(e);try{localStorage.setItem(Ls,JSON.stringify(dt))}catch(a){console.error(a)}if(st)try{t?await st.from("info_documents").insert([e]):await st.from("info_documents").update(e).eq("id",e.id)}catch(a){console.warn("Supabase document save failed:",a)}}async function xc(e){dt=dt.filter(t=>t.id!==e);try{localStorage.setItem(Ls,JSON.stringify(dt))}catch(t){console.error(t)}if(st)try{await st.from("info_documents").delete().eq("id",e)}catch(t){console.warn("Supabase document delete failed:",t)}}async function vi(e,t=!1){const n=at.findIndex(a=>a.id===e.id);n>=0?at[n]=e:at.push(e);try{localStorage.setItem(Bs,JSON.stringify(at))}catch(a){console.error(a)}if(st)try{t?await st.from("info_links").insert([e]):await st.from("info_links").update(e).eq("id",e.id)}catch(a){console.warn("Supabase link save failed:",a)}}async function vc(e){at=at.filter(t=>t.id!==e);try{localStorage.setItem(Bs,JSON.stringify(at))}catch(t){console.error(t)}if(st)try{await st.from("info_links").delete().eq("id",e)}catch(t){console.warn("Supabase link delete failed:",t)}}async function wc(e){Kn=e;try{localStorage.setItem(bi,e)}catch(t){console.error(t)}if(st)try{await st.from("info_pages").upsert([{id:"top_announcement",content:e,updated_at:new Date().toISOString(),updated_by:(Bt==null?void 0:Bt.name)||"管理者"}])}catch(t){console.warn("Supabase top_announcement save failed:",t)}wi()}function wi(){const e=document.getElementById("info-top-announcement-rendered"),t=document.getElementById("info-top-announcement-wrap");!e||!t||(Kn&&Kn.trim()?(t.classList.remove("hidden"),e.innerHTML=Gs(Kn)):t.classList.add("hidden"))}function Ei(){_i(),Xt==="docs"?ka():Xt==="surveys"?na():La()}function _i(){const e=document.getElementById("info-category-filters");if(!e)return;if(Xt==="surveys"){e.classList.add("hidden");return}e.classList.remove("hidden");const t=Xt==="docs"?hi:yi,n=Xt==="docs"?Ss:ks;e.innerHTML=t.map(a=>`<button class="info-cat-btn px-3.5 py-1.5 text-xs rounded-full transition-all cursor-pointer ${n===a?"bg-teal-600 text-white shadow-sm font-bold":"bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"}" data-category="${a}">${a}</button>`).join(""),e.querySelectorAll(".info-cat-btn").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-category");Xt==="docs"?(Ss=s,ka()):(ks=s,La()),_i()})})}function ka(){const e=document.getElementById("info-docs-container"),t=document.getElementById("info-docs-empty");if(!e)return;let n=dt;if(Ss!=="すべて"&&(n=n.filter(a=>a.category===Ss)),Ua.trim()){const a=Ua.toLowerCase().trim();n=n.filter(s=>s.title&&s.title.toLowerCase().includes(a)||s.summary&&s.summary.toLowerCase().includes(a)||s.content&&s.content.toLowerCase().includes(a)||s.category&&s.category.toLowerCase().includes(a))}if(n.length===0){e.innerHTML="",t&&t.classList.remove("hidden");return}t&&t.classList.add("hidden"),e.innerHTML=n.map(a=>{const s=zr(a.category),r=a.files?a.files.length:0;return`
            <div class="bg-white rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between group">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-2.5">
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${s}">
                            ${a.category||"その他"}
                        </span>
                        <span class="text-[11px] text-gray-400 font-mono">更新: ${a.updated_at||"-"}</span>
                    </div>
                    <h3 class="text-base font-bold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors line-clamp-2">
                        ${Mt(a.title)}
                    </h3>
                    <p class="text-xs text-gray-600 line-clamp-3 mb-3 leading-relaxed">
                        ${Mt(a.summary||a.content.slice(0,100))}
                    </p>
                    ${r>0?`
                    <div class="flex items-center gap-1.5 text-[11px] text-gray-500 mb-3 bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-200">
                        <span>📎 添付ファイル:</span>
                        <span class="font-bold text-teal-700">${r} 件</span>
                    </div>
                    `:""}
                </div>
                <div class="pt-3 border-t border-gray-100 flex items-center justify-between">
                    <button class="btn-view-doc inline-flex items-center text-xs font-bold text-teal-600 hover:text-teal-700 transition cursor-pointer" data-id="${a.id}">
                        <span>閲覧する</span>
                        <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
                    </button>
                    ${vn?`
                    <div class="flex items-center space-x-1">
                        <button class="btn-duplicate-doc text-xs text-gray-500 hover:text-green-600 p-1.5 rounded hover:bg-gray-100 transition cursor-pointer" data-id="${a.id}" title="複製">
                            📄
                        </button>
                        <button class="btn-edit-doc text-xs text-gray-500 hover:text-blue-600 p-1.5 rounded hover:bg-gray-100 transition cursor-pointer" data-id="${a.id}" title="編集">
                            ✏️
                        </button>
                        <button class="btn-delete-doc text-xs text-gray-500 hover:text-red-600 p-1.5 rounded hover:bg-gray-100 transition cursor-pointer" data-id="${a.id}" title="削除">
                            🗑️
                        </button>
                    </div>
                    `:""}
                </div>
            </div>
        `}).join(""),e.querySelectorAll(".btn-view-doc").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id"),r=dt.find(o=>o.id===s);r&&$c(r)})}),vn&&(e.querySelectorAll(".btn-duplicate-doc").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id");await Ec(s)})}),e.querySelectorAll(".btn-edit-doc").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id"),r=dt.find(o=>o.id===s);r&&$i(r)})}),e.querySelectorAll(".btn-delete-doc").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id"),r=dt.find(o=>o.id===s);r&&confirm(`ドキュメント「${r.title}」を削除しますか？`)&&(await xc(s),ka())})}))}async function Ec(e){const t=dt.find(a=>a.id===e);if(!t)return;const n=JSON.parse(JSON.stringify(t));n.id=`doc_${Date.now()}`,n.title=`(複製) ${t.title}`,n.created_at=new Date().toISOString(),n.updated_at=new Date().toISOString(),n.author_name=(Bt==null?void 0:Bt.name)||"管理者",await xi(n,!0),ka(),alert(`ドキュメント「${n.title}」を作成（複製）しました！`)}function La(){const e=document.getElementById("info-links-container"),t=document.getElementById("info-links-empty");if(!e)return;let n=at;if(ks!=="すべて"&&(n=n.filter(a=>a.category===ks)),Ua.trim()){const a=Ua.toLowerCase().trim();n=n.filter(s=>s.title&&s.title.toLowerCase().includes(a)||s.description&&s.description.toLowerCase().includes(a)||s.url&&s.url.toLowerCase().includes(a)||s.category&&s.category.toLowerCase().includes(a))}if(n.length===0){e.innerHTML="",t&&t.classList.remove("hidden");return}t&&t.classList.add("hidden"),e.innerHTML=n.map(a=>{const s=zr(a.category),r=a.icon||"🔗",o=a.url?a.url.replace(/^https?:\/\//,"").replace(/\/$/,""):"";return`
            <div class="bg-white rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between group">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-3">
                        <div class="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center text-xl shrink-0 border border-teal-100 shadow-xs">
                            ${r}
                        </div>
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${s}">
                            ${a.category||"その他"}
                        </span>
                    </div>
                    <h3 class="text-base font-bold text-gray-900 mb-1.5 group-hover:text-teal-600 transition-colors">
                        ${Mt(a.title)}
                    </h3>
                    <p class="text-xs text-gray-400 font-mono mb-2 truncate" title="${Mt(a.url)}">
                        ${Mt(o)}
                    </p>
                    <p class="text-xs text-gray-600 leading-relaxed mb-4 line-clamp-3">
                        ${Mt(a.description||"説明はありません")}
                    </p>
                </div>
                <div class="pt-3 border-t border-gray-100 flex items-center justify-between">
                    <a href="${Mt(a.url)}" target="_blank" rel="noopener noreferrer" 
                       class="inline-flex items-center text-xs font-bold bg-teal-50 hover:bg-teal-600 text-teal-700 hover:text-white px-3 py-1.5 rounded-lg transition duration-150 cursor-pointer">
                        <span>サイトを開く</span>
                        <svg class="w-3.5 h-3.5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                    </a>
                    ${vn?`
                    <div class="flex items-center space-x-1">
                        <button class="btn-duplicate-link text-xs text-gray-500 hover:text-green-600 p-1.5 rounded hover:bg-gray-100 transition cursor-pointer" data-id="${a.id}" title="複製">
                            📄
                        </button>
                        <button class="btn-edit-link text-xs text-gray-500 hover:text-blue-600 p-1.5 rounded hover:bg-gray-100 transition cursor-pointer" data-id="${a.id}" title="編集">
                            ✏️
                        </button>
                        <button class="btn-delete-link text-xs text-gray-500 hover:text-red-600 p-1.5 rounded hover:bg-gray-100 transition cursor-pointer" data-id="${a.id}" title="削除">
                            🗑️
                        </button>
                    </div>
                    `:""}
                </div>
            </div>
        `}).join(""),vn&&(e.querySelectorAll(".btn-duplicate-link").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id");await _c(s)})}),e.querySelectorAll(".btn-edit-link").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id"),r=at.find(o=>o.id===s);r&&Ii(r)})}),e.querySelectorAll(".btn-delete-link").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id"),r=at.find(o=>o.id===s);r&&confirm(`リンク「${r.title}」を削除しますか？`)&&(await vc(s),La())})}))}async function _c(e){const t=at.find(a=>a.id===e);if(!t)return;const n=JSON.parse(JSON.stringify(t));n.id=`link_${Date.now()}`,n.title=`(複製) ${t.title}`,n.created_at=new Date().toISOString(),n.display_order=(t.display_order||0)+1,await vi(n,!0),La(),alert(`リンク「${n.title}」を作成（複製）しました！`)}function zr(e){switch(e){case"配車マニュアル":return"bg-blue-100 text-blue-800 border border-blue-200";case"チーム運営・規約":return"bg-amber-100 text-amber-800 border border-amber-200";case"野球ルール・スコア":return"bg-green-100 text-green-800 border border-green-200";case"公式・連盟":return"bg-purple-100 text-purple-800 border border-purple-200";case"グラウンド・施設":return"bg-emerald-100 text-emerald-800 border border-emerald-200";case"スケジュール・連絡":return"bg-sky-100 text-sky-800 border border-sky-200";case"便利ツール":return"bg-indigo-100 text-indigo-800 border border-indigo-200";default:return"bg-gray-100 text-gray-700 border border-gray-200"}}let As=null;function $c(e){const t=document.getElementById("modal-info-doc-reader");if(!t)return;As=e,document.getElementById("reader-doc-title").textContent=e.title,document.getElementById("reader-doc-category").textContent=e.category||"その他",document.getElementById("reader-doc-category").className=`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${zr(e.category)}`,document.getElementById("reader-doc-updated").textContent=`最終更新: ${e.updated_at||"-"} (作成: ${e.created_by||"チーム"})`;const n=document.getElementById("reader-doc-files-container"),a=document.getElementById("reader-doc-files-list");n&&a&&(e.files&&e.files.length>0?(n.classList.remove("hidden"),a.innerHTML=e.files.map(r=>`
                <a href="${r.dataUrl||"#"}" download="${Mt(r.name)}" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-teal-50 text-gray-700 hover:text-teal-700 border border-gray-200 text-xs font-bold transition">
                    <span>📎</span>
                    <span>${Mt(r.name)}</span>
                    <span class="text-[10px] text-gray-400 font-normal">(${Math.round((r.size||0)/1024)}KB)</span>
                </a>
            `).join("")):(n.classList.add("hidden"),a.innerHTML=""));const s=document.getElementById("reader-doc-content");s&&(s.innerHTML=Gs(e.content||"",!0),Yr(s)),t.classList.remove("hidden")}function Ic(){const e=document.getElementById("modal-info-doc-reader");e&&e.classList.add("hidden"),As=null}function Sc(){if(!As)return;const e=As,t=new Blob([e.content||""],{type:"text/markdown;charset=utf-8;"}),n=document.createElement("a");n.href=URL.createObjectURL(t),n.download=`${e.title||"document"}.md`,n.click()}let Ts=null,Qn=[];function $i(e=null){const t=document.getElementById("modal-info-doc-editor");if(!t)return;Ts=e?e.id:null,Qn=e&&e.files?JSON.parse(JSON.stringify(e.files)):[],document.getElementById("doc-editor-modal-title").textContent=e?"ドキュメントの編集":"新規ドキュメント作成",document.getElementById("input-doc-title").value=e?e.title:"",document.getElementById("input-doc-summary").value=e&&e.summary||"",document.getElementById("input-doc-content").value=e?e.content:"";const n=document.getElementById("select-doc-category");n.innerHTML=hi.filter(a=>a!=="すべて").map(a=>`<option value="${a}" ${e&&e.category===a?"selected":""}>${a}</option>`).join(""),Jr(),_r("write"),t.classList.remove("hidden")}function Er(){const e=document.getElementById("modal-info-doc-editor");e&&e.classList.add("hidden"),Ts=null,Qn=[]}function Jr(){const e=document.getElementById("doc-editor-files-list");if(e){if(Qn.length===0){e.innerHTML='<span class="text-xs text-gray-400">添付ファイルはありません</span>';return}e.innerHTML=Qn.map((t,n)=>`
        <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-100 border border-gray-200 text-xs text-gray-700">
            <span>📎 ${Mt(t.name)} (${Math.round((t.size||0)/1024)}KB)</span>
            <button class="btn-del-file text-red-500 hover:text-red-700 font-bold ml-1" data-index="${n}">✕</button>
        </div>
    `).join(""),e.querySelectorAll(".btn-del-file").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-index"));Qn.splice(n,1),Jr()})})}}function kc(e){Array.from(e).forEach(t=>{if(t.size>5*1024*1024){alert(`ファイル「${t.name}」が5MBを超えているため添付できません。`);return}const n=new FileReader;n.onload=a=>{Qn.push({name:t.name,size:t.size,type:t.type,dataUrl:a.target.result}),Jr()},n.readAsDataURL(t)})}function Lc(e){if(!e)return;const t=new FileReader;t.onload=n=>{const a=n.target.result,s=document.getElementById("input-doc-title"),r=document.getElementById("input-doc-content");s&&(!s.value||s.value.trim()==="")&&(s.value=e.name.replace(/\.md$/i,"")),r&&(r.value=a)},t.readAsText(e)}function _r(e){const t=document.getElementById("btn-doc-tab-write"),n=document.getElementById("btn-doc-tab-preview"),a=document.getElementById("input-doc-content"),s=document.getElementById("doc-preview-content");e==="write"?(t==null||t.classList.add("bg-white","text-teal-700","shadow-xs"),t==null||t.classList.remove("text-gray-500"),n==null||n.classList.remove("bg-white","text-teal-700","shadow-xs"),n==null||n.classList.add("text-gray-500"),a==null||a.classList.remove("hidden"),s==null||s.classList.add("hidden")):(n==null||n.classList.add("bg-white","text-teal-700","shadow-xs"),n==null||n.classList.remove("text-gray-500"),t==null||t.classList.remove("bg-white","text-teal-700","shadow-xs"),t==null||t.classList.add("text-gray-500"),a==null||a.classList.add("hidden"),s==null||s.classList.remove("hidden"),s&&a&&(s.innerHTML=Gs(a.value||"*本文が入力されていません*"),Yr(s)))}async function Bc(){var i,d,l,u;const e=(i=document.getElementById("input-doc-title"))==null?void 0:i.value.trim(),t=(d=document.getElementById("select-doc-category"))==null?void 0:d.value,n=(l=document.getElementById("input-doc-summary"))==null?void 0:l.value.trim(),a=(u=document.getElementById("input-doc-content"))==null?void 0:u.value.trim();if(!e){alert("タイトルを入力してください");return}if(!a){alert("本文を入力してください");return}const s=new Date().toISOString().split("T")[0],r=!Ts,o={id:Ts||`doc_${Date.now()}`,title:e,category:t,summary:n||a.slice(0,100),content:a,files:Qn,created_by:(Bt==null?void 0:Bt.name)||"管理者",updated_at:s};await xi(o,r),Er(),ka()}function Ac(){const e=document.getElementById("modal-info-top-editor");if(!e)return;const t=document.getElementById("input-info-top-content");t&&(t.value=Kn),Ir("write"),e.classList.remove("hidden")}function $r(){const e=document.getElementById("modal-info-top-editor");e&&e.classList.add("hidden")}function Ir(e){const t=document.getElementById("btn-top-tab-write"),n=document.getElementById("btn-top-tab-preview"),a=document.getElementById("input-info-top-content"),s=document.getElementById("top-preview-content");e==="write"?(t==null||t.classList.add("bg-white","text-teal-700","shadow-xs"),t==null||t.classList.remove("text-gray-500"),n==null||n.classList.remove("bg-white","text-teal-700","shadow-xs"),n==null||n.classList.add("text-gray-500"),a==null||a.classList.remove("hidden"),s==null||s.classList.add("hidden")):(n==null||n.classList.add("bg-white","text-teal-700","shadow-xs"),n==null||n.classList.remove("text-gray-500"),t==null||t.classList.remove("bg-white","text-teal-700","shadow-xs"),t==null||t.classList.add("text-gray-500"),a==null||a.classList.add("hidden"),s==null||s.classList.remove("hidden"),s&&a&&(s.innerHTML=Gs(a.value||"*内容が入力されていません*"),Yr(s)))}async function Tc(){var t;const e=(t=document.getElementById("input-info-top-content"))==null?void 0:t.value;await wc(e),$r()}let Pa=null;function Ii(e=null){const t=document.getElementById("modal-info-link-editor");if(!t)return;Pa=e?e.id:null,document.getElementById("link-editor-modal-title").textContent=e?"リンクの編集":"新規リンク追加",document.getElementById("input-link-title").value=e?e.title:"",document.getElementById("input-link-url").value=e?e.url:"",document.getElementById("input-link-desc").value=e&&e.description||"",document.getElementById("input-link-icon").value=e&&e.icon||"🔗";const n=document.getElementById("select-link-category");n.innerHTML=yi.filter(a=>a!=="すべて").map(a=>`<option value="${a}" ${e&&e.category===a?"selected":""}>${a}</option>`).join(""),t.classList.remove("hidden")}function Sr(){const e=document.getElementById("modal-info-link-editor");e&&e.classList.add("hidden"),Pa=null}async function Dc(){var i,d,l,u,c,m;const e=(i=document.getElementById("input-link-title"))==null?void 0:i.value.trim(),t=(d=document.getElementById("input-link-url"))==null?void 0:d.value.trim(),n=(l=document.getElementById("select-link-category"))==null?void 0:l.value,a=(u=document.getElementById("input-link-desc"))==null?void 0:u.value.trim(),s=((c=document.getElementById("input-link-icon"))==null?void 0:c.value.trim())||"🔗";if(!e){alert("タイトルを入力してください");return}if(!t){alert("URLを入力してください");return}if(!t.startsWith("http://")&&!t.startsWith("https://")){alert("URLは http:// または https:// から入力してください");return}const r=!Pa,o={id:Pa||`link_${Date.now()}`,title:e,url:t,category:n,description:a,icon:s,display_order:r?at.length+1:((m=at.find(f=>f.id===Pa))==null?void 0:m.display_order)||1,created_by:(Bt==null?void 0:Bt.name)||"管理者",updated_at:new Date().toISOString().split("T")[0]};await vi(o,r),Sr(),La()}const Si=`-- ==========================================
-- Arinko Ants: Info & Surveys テーブル定義
-- Supabase の SQL Editor に貼り付けて実行してください
-- ==========================================

-- 1. app_users に can_use_info, can_edit_info カラムを追加
ALTER TABLE app_users 
ADD COLUMN IF NOT EXISTS can_use_info boolean DEFAULT true;
ALTER TABLE app_users 
ADD COLUMN IF NOT EXISTS can_edit_info boolean DEFAULT false;

-- 2. info_pages (トップ構成Markdown)
CREATE TABLE IF NOT EXISTS info_pages (
    id text PRIMARY KEY,
    content text NOT NULL,
    updated_at text,
    updated_by text
);
ALTER TABLE info_pages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow authenticated info_pages" ON info_pages FOR ALL TO authenticated USING (true);
CREATE POLICY "Allow public read info_pages" ON info_pages FOR SELECT TO anon USING (true);

-- 3. info_documents (ドキュメント)
CREATE TABLE IF NOT EXISTS info_documents (
    id text PRIMARY KEY,
    title text NOT NULL,
    category text DEFAULT 'その他',
    summary text,
    content text NOT NULL,
    files jsonb DEFAULT '[]'::jsonb,
    created_by text,
    updated_at text,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);
ALTER TABLE info_documents ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow authenticated info_documents" ON info_documents FOR ALL TO authenticated USING (true);

-- 4. info_links (リンク集)
CREATE TABLE IF NOT EXISTS info_links (
    id text PRIMARY KEY,
    title text NOT NULL,
    url text NOT NULL,
    category text DEFAULT 'その他',
    description text,
    icon text DEFAULT '🔗',
    display_order integer DEFAULT 1,
    created_by text,
    updated_at text,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);
ALTER TABLE info_links ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow authenticated info_links" ON info_links FOR ALL TO authenticated USING (true);

-- 5. surveys (アンケート本体)
CREATE TABLE IF NOT EXISTS surveys (
    id text PRIMARY KEY,
    title text NOT NULL,
    description text,
    status text DEFAULT 'active',
    deadline text,
    enable_schedule boolean DEFAULT false,
    schedule_options jsonb DEFAULT '[]'::jsonb,
    enable_family boolean DEFAULT false,
    enable_orders boolean DEFAULT false,
    order_items jsonb DEFAULT '[]'::jsonb,
    questions jsonb DEFAULT '[]'::jsonb,
    created_by text,
    created_at text,
    updated_at text
);
ALTER TABLE surveys ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow all surveys select" ON surveys FOR SELECT USING (true);
CREATE POLICY "Allow authenticated surveys modify" ON surveys FOR ALL TO authenticated USING (true);

-- 6. survey_responses (アンケート回答: ゲスト回答対応)
CREATE TABLE IF NOT EXISTS survey_responses (
    id text PRIMARY KEY,
    survey_id text NOT NULL,
    respondent_name text NOT NULL,
    family_members jsonb DEFAULT '[]'::jsonb,
    schedules jsonb DEFAULT '{}'::jsonb,
    answers jsonb DEFAULT '{}'::jsonb,
    orders jsonb DEFAULT '{}'::jsonb,
    total_amount integer DEFAULT 0,
    created_at text
);
ALTER TABLE survey_responses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow anyone to insert survey_responses" ON survey_responses FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anyone to select survey_responses" ON survey_responses FOR SELECT USING (true);
`;function Cc(){const e=document.getElementById("modal-info-sql");if(!e)return;const t=document.getElementById("info-sql-code");t&&(t.textContent=Si),e.classList.remove("hidden")}function Nc(){const e=document.getElementById("modal-info-sql");e&&e.classList.add("hidden")}function Mc(){navigator.clipboard.writeText(Si).then(()=>{alert(`SQL文をクリップボードにコピーしました！
Supabase Dashboardの「SQL Editor」で実行してください。`)}).catch(e=>{console.error("Copy failed:",e)})}let Bo=!1;function Pc(){var m,f,b,h,g,p,y,x,v,L,w,S,I,E,_,$,P,C,D;if(Bo)return;Bo=!0;const e=document.getElementById("tab-info-docs"),t=document.getElementById("tab-info-surveys"),n=document.getElementById("tab-info-links"),a=document.getElementById("view-info-docs"),s=document.getElementById("view-info-surveys"),r=document.getElementById("view-info-links"),o=document.getElementById("btn-info-new"),i=document.getElementById("btn-survey-new");function d(N){Xt=N,[e,t,n].forEach(O=>{O&&(O.className="px-4 py-2 font-bold text-gray-500 hover:text-gray-700 border-b-2 border-transparent transition-colors flex items-center space-x-2 cursor-pointer")}),[a,s,r].forEach(O=>O==null?void 0:O.classList.add("hidden")),N==="docs"?(e.className="px-4 py-2 font-bold text-teal-600 border-b-2 border-teal-600 transition-colors flex items-center space-x-2 cursor-pointer",a==null||a.classList.remove("hidden"),o&&(o.classList.remove("hidden"),o.textContent="＋ 新規ドキュメント"),i&&i.classList.add("hidden")):N==="surveys"?(t.className="px-4 py-2 font-bold text-teal-600 border-b-2 border-teal-600 transition-colors flex items-center space-x-2 cursor-pointer",s==null||s.classList.remove("hidden"),o&&o.classList.add("hidden"),i&&vn&&i.classList.remove("hidden")):(n.className="px-4 py-2 font-bold text-teal-600 border-b-2 border-teal-600 transition-colors flex items-center space-x-2 cursor-pointer",r==null||r.classList.remove("hidden"),o&&(o.classList.remove("hidden"),o.textContent="＋ 新規リンク"),i&&i.classList.add("hidden")),Ei()}e==null||e.addEventListener("click",()=>d("docs")),t==null||t.addEventListener("click",()=>d("surveys")),n==null||n.addEventListener("click",()=>d("links"));const l=document.getElementById("input-info-search");l==null||l.addEventListener("input",N=>{Ua=N.target.value,Xt==="docs"?ka():Xt==="links"&&La()}),o==null||o.addEventListener("click",()=>{Xt==="docs"?$i():Xt==="links"&&Ii()}),(m=document.getElementById("btn-edit-top-announcement"))==null||m.addEventListener("click",Ac),(f=document.getElementById("btn-close-top-editor"))==null||f.addEventListener("click",$r),(b=document.getElementById("btn-cancel-top-editor"))==null||b.addEventListener("click",$r),(h=document.getElementById("btn-top-tab-write"))==null||h.addEventListener("click",()=>Ir("write")),(g=document.getElementById("btn-top-tab-preview"))==null||g.addEventListener("click",()=>Ir("preview")),(p=document.getElementById("btn-save-top-announcement"))==null||p.addEventListener("click",Tc),(y=document.getElementById("btn-close-doc-reader"))==null||y.addEventListener("click",Ic),(x=document.getElementById("btn-export-doc-md"))==null||x.addEventListener("click",Sc),(v=document.getElementById("btn-close-doc-editor"))==null||v.addEventListener("click",Er),(L=document.getElementById("btn-cancel-doc-editor"))==null||L.addEventListener("click",Er),(w=document.getElementById("btn-doc-tab-write"))==null||w.addEventListener("click",()=>_r("write")),(S=document.getElementById("btn-doc-tab-preview"))==null||S.addEventListener("click",()=>_r("preview")),(I=document.getElementById("btn-save-doc"))==null||I.addEventListener("click",Bc);const u=document.getElementById("input-doc-attach-files");u==null||u.addEventListener("change",N=>{N.target.files&&kc(N.target.files)});const c=document.getElementById("input-doc-import-md");c==null||c.addEventListener("change",N=>{N.target.files&&N.target.files[0]&&Lc(N.target.files[0])}),(E=document.getElementById("btn-close-link-editor"))==null||E.addEventListener("click",Sr),(_=document.getElementById("btn-cancel-link-editor"))==null||_.addEventListener("click",Sr),($=document.getElementById("btn-save-link"))==null||$.addEventListener("click",Dc),(P=document.getElementById("btn-info-sql-modal"))==null||P.addEventListener("click",Cc),(C=document.getElementById("btn-close-info-sql"))==null||C.addEventListener("click",Nc),(D=document.getElementById("btn-copy-info-sql"))==null||D.addEventListener("click",Mc)}function Gs(e,t=!1){if(!e)return"";const n=e.split(`
`);let a="",s=!1,r=!1,o=!1,i="",d=!1,l=[],u=!1,c="",m="";const f=[];function b(){s&&(a+=`</ul>
`,s=!1),r&&(a+=`</ol>
`,r=!1),d&&(a+=Ao(l),l=[],d=!1),u&&(a+=Rc(c,m),m="",u=!1)}for(let h=0;h<n.length;h++){let g=n[h];if(g.trim().startsWith("```")){o?(a+=`
                    <div class="relative my-3 group">
                        <pre class="bg-gray-900 text-gray-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-gray-800 leading-relaxed"><code>${Mt(i.trim())}</code></pre>
                        <button class="btn-copy-code absolute top-2 right-2 px-2 py-1 text-[10px] font-bold rounded bg-gray-800 text-gray-300 hover:text-white border border-gray-700 opacity-0 group-hover:opacity-100 transition">コピー</button>
                    </div>
`,i="",o=!1):(b(),o=!0,g.trim().slice(3).trim());continue}if(o){i+=g+`
`;continue}const p=g.trim().match(/^>\s*\[!(NOTE|TIP|WARNING|IMPORTANT|CAUTION)\]/i);if(p){b(),u=!0,c=p[1].toUpperCase(),m="";continue}if(u)if(g.startsWith(">")){m+=g.replace(/^>\s?/,"")+`
`;continue}else b();if(g.trim().startsWith("|")&&g.trim().endsWith("|")){d||(b(),d=!0,l=[]),l.push(g.trim());continue}else d&&(a+=Ao(l),l=[],d=!1);if(g.trim()===""){b();continue}if(/^(\*{3,}|-{3,}|_{3,})$/.test(g.trim())){b(),a+=`<hr class="my-6 border-t border-gray-200">
`;continue}if(g.startsWith("# ")){b();const v=g.slice(2).trim(),L=`heading-${f.length}`;f.push({level:1,text:v,id:L}),a+=`<h1 id="${L}" class="text-2xl font-bold text-gray-900 mt-6 mb-3 pb-2 border-b border-gray-200">${Ot(v)}</h1>
`;continue}if(g.startsWith("## ")){b();const v=g.slice(3).trim(),L=`heading-${f.length}`;f.push({level:2,text:v,id:L}),a+=`<h2 id="${L}" class="text-xl font-bold text-gray-800 mt-5 mb-2.5">${Ot(v)}</h2>
`;continue}if(g.startsWith("### ")){b();const v=g.slice(4).trim(),L=`heading-${f.length}`;f.push({level:3,text:v,id:L}),a+=`<h3 id="${L}" class="text-lg font-bold text-gray-800 mt-4 mb-2">${Ot(v)}</h3>
`;continue}if(g.startsWith("#### ")){b();const v=g.slice(5).trim();a+=`<h4 class="text-base font-semibold text-gray-700 mt-3 mb-1.5">${Ot(v)}</h4>
`;continue}if(g.startsWith("> ")){b(),a+=`<blockquote class="border-l-4 border-teal-500 pl-4 py-1.5 my-3 bg-teal-50/50 text-xs text-gray-700 rounded-r">${Ot(g.slice(2))}</blockquote>
`;continue}const y=g.trim().match(/^[-*]\s*\[([ xX])\]\s*(.*)/);if(y){b();const v=y[1].toLowerCase()==="x";a+=`
                <div class="flex items-center gap-2 my-1 text-xs text-gray-700">
                    <input type="checkbox" ${v?"checked":""} disabled class="rounded text-teal-600">
                    <span class="${v?"line-through text-gray-400":""}">${Ot(y[2])}</span>
                </div>
`;continue}if(g.trim().startsWith("- ")||g.trim().startsWith("* ")){r&&(a+=`</ol>
`,r=!1),s||(a+=`<ul class="list-disc list-inside my-2 space-y-1 text-xs text-gray-700 leading-relaxed">
`,s=!0);const v=g.trim().slice(2);a+=`  <li>${Ot(v)}</li>
`;continue}const x=g.trim().match(/^(\d+)\.\s+(.*)/);if(x){s&&(a+=`</ul>
`,s=!1),r||(a+=`<ol class="list-decimal list-inside my-2 space-y-1 text-xs text-gray-700 leading-relaxed">
`,r=!0),a+=`  <li>${Ot(x[2])}</li>
`;continue}b(),a+=`<p class="my-2 text-xs text-gray-700 leading-relaxed">${Ot(g)}</p>
`}return b(),t&&f.length>=2&&(a=`
            <div class="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6">
                <span class="text-xs font-bold text-gray-700 block mb-2">📑 目次</span>
                <ul class="space-y-1 text-xs">
                    ${f.map(g=>`
                        <li class="${g.level===2?"pl-3":g.level===3?"pl-6":""}">
                            <a href="#${g.id}" class="text-teal-600 hover:text-teal-800 hover:underline">
                                ${Mt(g.text)}
                            </a>
                        </li>
                    `).join("")}
                </ul>
            </div>
        `+a),a}function Rc(e,t){let n="border-teal-500",a="bg-teal-50/70",s="text-teal-800",r="ℹ️",o="NOTE";e==="TIP"?(n="border-emerald-500",a="bg-emerald-50/70",s="text-emerald-800",r="💡",o="TIP"):e==="WARNING"||e==="CAUTION"?(n="border-amber-500",a="bg-amber-50/70",s="text-amber-800",r="⚠️",o="WARNING"):e==="IMPORTANT"&&(n="border-blue-500",a="bg-blue-50/70",s="text-blue-800",r="📌",o="IMPORTANT");const i=t.split(`
`).filter(d=>d.trim()).map(d=>`<p class="my-1 text-xs text-gray-700 leading-relaxed">${Ot(d)}</p>`).join("");return`
        <div class="border-l-4 ${n} ${a} p-3.5 my-3 rounded-r-xl border border-gray-200/50">
            <div class="flex items-center gap-1.5 font-bold text-xs ${s} mb-1">
                <span>${r}</span>
                <span>${o}</span>
            </div>
            ${i}
        </div>
    `}function Ao(e){if(e.length<2)return"";let t='<div class="overflow-x-auto my-4 scrollbar-thin"><table class="min-w-full text-xs border border-gray-200 rounded-xl overflow-hidden">';const n=e[0].split("|").slice(1,-1).map(a=>a.trim());t+='<thead class="bg-gray-50 border-b border-gray-200"><tr>',n.forEach(a=>{t+=`<th class="px-3.5 py-2.5 text-left font-bold text-gray-700 border-r border-gray-200 last:border-r-0">${Ot(a)}</th>`}),t+="</tr></thead><tbody>";for(let a=2;a<e.length;a++){const s=e[a].split("|").slice(1,-1).map(r=>r.trim());t+=`<tr class="${a%2===0?"bg-white":"bg-gray-50/40"} border-b border-gray-100 last:border-b-0 hover:bg-teal-50/30">`,s.forEach(r=>{t+=`<td class="px-3.5 py-2.5 text-gray-600 border-r border-gray-100 last:border-r-0">${Ot(r)}</td>`}),t+="</tr>"}return t+="</tbody></table></div>",t}function Ot(e){if(!e)return"";let t=Mt(e);return t=t.replace(/\*\*(.*?)\*\*/g,'<strong class="font-bold text-gray-900">$1</strong>'),t=t.replace(/\*(.*?)\*/g,'<em class="italic">$1</em>'),t=t.replace(/`([^`]+)`/g,'<code class="px-1.5 py-0.5 bg-gray-100 text-teal-700 rounded text-[11px] font-mono border border-gray-200">$1</code>'),t=t.replace(/\[(.*?)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer" class="text-teal-600 hover:text-teal-800 underline font-semibold">$1 ↗</a>'),t}function Yr(e){e.querySelectorAll(".btn-copy-code").forEach(t=>{t.addEventListener("click",()=>{var a;const n=((a=t.parentElement.querySelector("code"))==null?void 0:a.textContent)||"";navigator.clipboard.writeText(n).then(()=>{const s=t.textContent;t.textContent="コピー完了！",setTimeout(()=>{t.textContent=s},2e3)})})})}function Mt(e){return e?String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}const ki="ants_training_settings_v1",Kr=16,Li=1,Bi=5,Ai=600,Oc=500,To=50,Qr=[{badge:"bg-rose-600 text-white",border:"border-rose-300",bar:"bg-rose-500",soft:"bg-rose-50 text-rose-800"},{badge:"bg-blue-600 text-white",border:"border-blue-300",bar:"bg-blue-500",soft:"bg-blue-50 text-blue-800"},{badge:"bg-emerald-600 text-white",border:"border-emerald-300",bar:"bg-emerald-500",soft:"bg-emerald-50 text-emerald-800"},{badge:"bg-amber-500 text-white",border:"border-amber-300",bar:"bg-amber-500",soft:"bg-amber-50 text-amber-800"},{badge:"bg-purple-600 text-white",border:"border-purple-300",bar:"bg-purple-500",soft:"bg-purple-50 text-purple-800"},{badge:"bg-cyan-600 text-white",border:"border-cyan-300",bar:"bg-cyan-500",soft:"bg-cyan-50 text-cyan-800"},{badge:"bg-orange-600 text-white",border:"border-orange-300",bar:"bg-orange-500",soft:"bg-orange-50 text-orange-800"},{badge:"bg-indigo-600 text-white",border:"border-indigo-300",bar:"bg-indigo-500",soft:"bg-indigo-50 text-indigo-800"}];function fs(){return{groupCount:3,restSeconds:30,warningEnabled:!0,warningSeconds:5,startSoundEnabled:!0,voiceEnabled:!0,customNames:{}}}let ne=fs(),ve=[],pa=[],Ra=null,Da=null,rs=null,an=null,Do=!1,Co=!1;function sn(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ti(e){return`${String.fromCharCode(65+e)}組`}function Di(e){var n;const t=(n=ne.customNames)==null?void 0:n[String(e)];return t&&t.trim()?t.trim():Ti(e)}function Xr(e){return{id:`group-${e}`,index:e,label:Di(e),colorIdx:e%Qr.length,status:"idle",reps:0,runStartAt:null,prevRunStartAt:null,restStartAt:null,restEndAt:null,restDurationMs:ne.restSeconds*1e3,lastLapMs:null,justStartedUntil:0,preWarnFired:!1,lastTickSec:null,lastTapAt:0}}function fa(e){const t=Math.max(0,Math.floor(e/1e3)),n=Math.floor(t/60),a=t%60,s=Math.floor(Math.max(0,e)%1e3/100);return n>0?`${n}:${String(a).padStart(2,"0")}`:`${a}.${s}`}function ar(e){return Math.max(0,Math.ceil(e/1e3))}function Fc(e){const t=new Date(e);return`${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}:${String(t.getSeconds()).padStart(2,"0")}`}function xa(e,t,n){return Math.min(n,Math.max(t,e))}function qc(){try{const e=localStorage.getItem(ki);if(!e){ne=fs();return}const t=JSON.parse(e),n=fs();ne={groupCount:xa(Number(t.groupCount)||n.groupCount,Li,Kr),restSeconds:xa(Number(t.restSeconds)||n.restSeconds,Bi,Ai),warningEnabled:typeof t.warningEnabled=="boolean"?t.warningEnabled:n.warningEnabled,warningSeconds:[3,5,10].includes(Number(t.warningSeconds))?Number(t.warningSeconds):n.warningSeconds,startSoundEnabled:typeof t.startSoundEnabled=="boolean"?t.startSoundEnabled:n.startSoundEnabled,voiceEnabled:typeof t.voiceEnabled=="boolean"?t.voiceEnabled:n.voiceEnabled,customNames:t.customNames&&typeof t.customNames=="object"?t.customNames:{}}}catch(e){console.warn("Training settings load failed:",e),ne=fs()}}function jn(){try{localStorage.setItem(ki,JSON.stringify(ne))}catch(e){console.warn("Training settings save failed:",e)}}function ze(){try{const e=window.AudioContext||window.webkitAudioContext;return e?(Da||(Da=new e),Da.state==="suspended"&&Da.resume().catch(()=>{}),Da):null}catch{return null}}function Ds(e,t,n="sine",a=.35,s=0){try{const r=ze();if(!r)return;const o=r.currentTime+s,i=r.createOscillator(),d=r.createGain();i.type=n,i.frequency.setValueAtTime(e,o),d.gain.setValueAtTime(1e-4,o),d.gain.exponentialRampToValueAtTime(Math.max(.001,a),o+.012),d.gain.exponentialRampToValueAtTime(1e-4,o+t),i.connect(d),d.connect(r.destination),i.start(o),i.stop(o+t+.02)}catch{}}function Ci(){Ds(523.25,.08,"sine",.25,0)}function Ni(){Ds(659.25,.09,"triangle",.38,0),Ds(659.25,.09,"triangle",.38,.14)}function Hc(){Ds(783.99,.09,"sine",.42,0)}function jc(e){if(!rs||rs.sampleRate!==e.sampleRate){const t=Math.floor(e.sampleRate*.6),n=e.createBuffer(1,t,e.sampleRate),a=n.getChannelData(0);for(let s=0;s<t;s++)a[s]=Math.random()*2-1;rs=n}return rs}function Ga(){try{const e=ze();if(!e)return;const t=e.currentTime,n=t+.55,a=e.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.55,t+.025),a.gain.setValueAtTime(.5,t+.42),a.gain.exponentialRampToValueAtTime(1e-4,t+.52),a.connect(e.destination);const s=e.createGain();s.gain.setValueAtTime(.78,t),s.connect(a);const r=e.createOscillator();r.type="sine",r.frequency.setValueAtTime(2450,t),r.frequency.linearRampToValueAtTime(2780,t+.04),r.frequency.linearRampToValueAtTime(2680,t+.52),r.connect(s);const o=e.createOscillator();o.type="sine",o.frequency.setValueAtTime(4900,t),o.frequency.linearRampToValueAtTime(5560,t+.04);const i=e.createGain();i.gain.setValueAtTime(.08,t),o.connect(i),i.connect(s);const d=e.createOscillator();d.type="sine",d.frequency.setValueAtTime(38,t);const l=e.createGain();l.gain.setValueAtTime(95,t),d.connect(l),l.connect(r.frequency);const u=e.createGain();u.gain.setValueAtTime(.22,t),d.connect(u),u.connect(s.gain);const c=e.createBufferSource();c.buffer=jc(e);const m=e.createBiquadFilter();m.type="bandpass",m.frequency.setValueAtTime(2780,t),m.Q.setValueAtTime(3.5,t);const f=e.createGain();f.gain.setValueAtTime(1e-4,t),f.gain.exponentialRampToValueAtTime(.18,t+.025),f.gain.linearRampToValueAtTime(.1,t+.12),f.gain.setValueAtTime(.1,t+.42),f.gain.exponentialRampToValueAtTime(1e-4,t+.52),c.connect(m),m.connect(f),f.connect(a),r.start(t),o.start(t),d.start(t),c.start(t),r.stop(n),o.stop(n),d.stop(n),c.stop(n)}catch{}}function Oa(e,{priority:t=!1}={}){if(ne.voiceEnabled)try{if(!("speechSynthesis"in window)||typeof SpeechSynthesisUtterance>"u")return;t&&window.speechSynthesis.cancel();const n=new SpeechSynthesisUtterance(e);n.lang="ja-JP",n.rate=1.15,n.pitch=1.05,n.volume=1,window.speechSynthesis.speak(n)}catch{}}function kr(e){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(e)}catch{}}function Ma(){const e=document.getElementById("training-wakelock-badge");if(!e)return;if(!(typeof navigator<"u"&&"wakeLock"in navigator)){e.className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-900/70 text-rose-200 border border-rose-700",e.textContent="自動消灯注意";return}an?(e.className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-400/50",e.textContent="☀️ 常時点灯中"):(e.className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-900/70 text-rose-200 border border-rose-700",e.textContent="常時点灯OFF")}async function Mi(){try{if(typeof navigator>"u"||!("wakeLock"in navigator)){Ma();return}if(an)return;const e=document.getElementById("training-view");if(e&&e.classList.contains("hidden")||document.visibilityState!=="visible")return;an=await navigator.wakeLock.request("screen"),an.addEventListener("release",()=>{an=null,Ma()}),Ma()}catch{an=null,Ma()}}async function Uc(){try{if(an){const e=an;an=null,await e.release()}}catch{an=null}finally{Ma()}}function Ba(e,t,n="info"){pa.unshift({time:Fc(Date.now()),groupLabel:e,message:t,tone:n}),pa.length>To&&(pa.length=To),Zr()}function Zr(){const e=document.getElementById("training-log-list");if(e){if(pa.length===0){e.innerHTML='<li class="text-xs text-gray-400 py-2 text-center">まだ記録はありません</li>';return}e.innerHTML=pa.map(t=>{const n=t.tone==="start"?"bg-emerald-100 text-emerald-800":t.tone==="arrive"?"bg-amber-100 text-amber-800":"bg-gray-100 text-gray-700";return`
            <li class="flex items-center justify-between gap-2 py-1.5 px-2.5 rounded-lg bg-gray-50 border border-gray-100 text-xs">
                <div class="flex items-center gap-2 min-w-0">
                    <span class="font-mono text-[11px] text-gray-400 shrink-0">${sn(t.time)}</span>
                    <span class="px-1.5 py-0.5 rounded font-bold text-[11px] shrink-0 ${n}">${sn(t.groupLabel)}</span>
                    <span class="text-gray-700 truncate">${sn(t.message)}</span>
                </div>
            </li>
        `}).join("")}}function Pi(e){for(;ve.length<e;)ve.push(Xr(ve.length));ve.length>e&&(ve.length=e)}function gs(e){const t=xa(Number(e)||1,Li,Kr);if(t<ve.length){const n=ve.slice(t);if(n.some(s=>s.status!=="idle"||s.reps>0)){const s=n.map(r=>r.label).join("・");if(!window.confirm(`${s} は計測中または記録があります。組数を減らしてもよろしいですか？`)){va();return}}}ne.groupCount=t,jn(),Pi(t),va(),_t(),zt(Date.now())}function Gc(){ve.length>=Kr||gs(ve.length+1)}function Vc(e){const t=ve.find(r=>r.id===e);if(!t)return;const n=Ti(t.index),a=window.prompt(`組名を入力してください（空欄で「${n}」に戻ります）`,t.label);if(a===null)return;const s=a.trim();s?ne.customNames[String(t.index)]=s:delete ne.customNames[String(t.index)],t.label=Di(t.index),jn(),_t(),zt(Date.now())}function os(e){const t=xa(Math.round(Number(e)||30),Bi,Ai);ne.restSeconds=t,jn(),va()}function Wc(e){ze();const t=ve.find(a=>a.id===e);if(!t)return;const n=Date.now();t.status="running",t.runStartAt=n,t.justStartedUntil=n+2e3,Ba(t.label,`${t.reps+1}本目 スタート`,"start"),_t(),zt(n)}function zc(){ze();const e=Date.now(),t=ve.filter(n=>n.status==="idle");t.length!==0&&(t.forEach(n=>{n.status="running",n.runStartAt=e,n.justStartedUntil=e+2e3}),ne.startSoundEnabled&&Ga(),Ba("一斉",`${t.map(n=>n.label).join("・")} スタート`,"start"),_t(),zt(e))}function Jc(e){ze();const t=ve.find(s=>s.id===e);if(!t)return;const n=Date.now();if(n-t.lastTapAt<Oc||(t.lastTapAt=n,t.status==="resting"))return;t.prevRunStartAt=t.runStartAt,t.status==="running"&&t.runStartAt?t.lastLapMs=Math.max(0,n-t.runStartAt):t.lastLapMs=null,t.reps+=1,t.status="resting",t.restStartAt=n,t.restDurationMs=ne.restSeconds*1e3,t.restEndAt=n+t.restDurationMs,t.preWarnFired=!1,t.lastTickSec=null,t.justStartedUntil=0,Ci(),kr(40);const a=t.lastLapMs!=null?`（走タイム ${fa(t.lastLapMs)}秒）`:"";Ba(t.label,`${t.reps}本目 到着 → ${ne.restSeconds}秒休憩開始${a}`,"arrive"),_t(),es(n),zt(n)}function Yc(e){ze();const t=ve.find(a=>a.id===e);if(!t||t.status!=="resting")return;const n=Date.now();t.reps=Math.max(0,t.reps-1),t.status=t.prevRunStartAt?"running":"idle",t.runStartAt=t.prevRunStartAt,t.prevRunStartAt=null,t.restStartAt=null,t.restEndAt=null,t.preWarnFired=!1,t.lastTickSec=null,Ba(t.label,"到着タップを取り消しました","info"),_t(),es(n),zt(n)}function Kc(e){ze();const t=ve.find(a=>a.id===e);if(!t||t.status!=="resting")return;const n=Date.now();t.status="running",t.runStartAt=n,t.restStartAt=null,t.restEndAt=null,t.preWarnFired=!1,t.lastTickSec=null,t.justStartedUntil=n+2500,ne.startSoundEnabled&&Ga(),Ba(t.label,`${t.reps+1}本目 手動スタート`,"start"),_t(),zt(n)}function No(e,t){ze();const n=ve.find(o=>o.id===e);if(!n||n.status!=="resting"||!n.restEndAt)return;const a=Date.now(),s=Math.max(a+1e3,n.restEndAt+t*1e3);n.restEndAt=s,n.restDurationMs=Math.max(1e3,s-(n.restStartAt||a));const r=(s-a)/1e3;r>ne.warningSeconds&&(n.preWarnFired=!1),r>3&&(n.lastTickSec=null),es(a),zt(a)}function Qc(e){const t=ve.find(a=>a.id===e);if(!t||(t.status!=="idle"||t.reps>0)&&!window.confirm(`${t.label} をリセットしますか？（本数・計測が初期化されます）`))return;const n=t.index;ve[n]=Xr(n),_t(),zt(Date.now())}function Xc(){ve.some(t=>t.status!=="idle"||t.reps>0)&&!window.confirm("全ての組の本数とタイマーをリセットしますか？")||(ve=ve.map(t=>Xr(t.index)),_t(),zt(Date.now()))}function Lr(){const e=Date.now();let t=!1;for(const n of ve){if(n.status!=="resting"||!n.restEndAt)continue;const a=n.restEndAt-e;if(a<=0){const s=-a;n.status="running",n.runStartAt=n.restEndAt,n.restStartAt=null,n.restEndAt=null,n.preWarnFired=!1,n.lastTickSec=null,n.justStartedUntil=e+3e3,t=!0,s<=5e3&&(ne.startSoundEnabled&&Ga(),Oa(`${n.label}、スタート`,{priority:!0}),kr([200,80,200])),Ba(n.label,`${n.reps+1}本目 スタート！`,"start")}else if(ne.warningEnabled){const s=Math.ceil(a/1e3),r=ne.warningSeconds;s<=r&&!n.preWarnFired&&a>3e3&&(n.preWarnFired=!0,Ni(),Oa(`${n.label}、あと${r}秒`),kr([80,50,80])),s<=Math.min(3,r)&&s>=1&&n.lastTickSec!==s&&(n.lastTickSec=s,r===3&&s===3&&!n.preWarnFired&&(n.preWarnFired=!0,Oa(`${n.label}、あと3秒`)),Hc())}}t&&_t(),es(e),zt(e)}function es(e){const t=document.getElementById("training-groups-grid");if(t)for(const n of ve){const a=t.querySelector(`[data-group-id="${n.id}"][data-role="card"]`);if(a){if(n.status==="resting"&&n.restEndAt){const s=Math.max(0,n.restEndAt-e),r=Math.ceil(s/1e3),o=xa(s/Math.max(1e3,n.restDurationMs)*100,0,100),i=ne.warningEnabled&&r<=ne.warningSeconds,d=a.querySelector('[data-role="countdown"]');d&&(d.textContent=fa(s),d.className=i?"font-mono font-black text-5xl sm:text-6xl tracking-tight text-red-600 tabular-nums":"font-mono font-black text-5xl sm:text-6xl tracking-tight text-gray-900 tabular-nums");const l=a.querySelector('[data-role="progress"]');l&&(l.style.width=`${o.toFixed(1)}%`,l.className=i?"h-full transition-all duration-100 bg-red-500 rounded-full":`h-full transition-all duration-100 ${Qr[n.colorIdx].bar} rounded-full`),i&&r<=3?a.classList.add("training-urgent-pulse","border-red-500","bg-red-50/70"):i?(a.classList.remove("training-urgent-pulse"),a.classList.add("border-amber-400","bg-amber-50/50"),a.classList.remove("border-red-500","bg-red-50/70")):a.classList.remove("training-urgent-pulse","border-red-500","bg-red-50/70","border-amber-400","bg-amber-50/50")}else if(n.status==="running"&&n.runStartAt){const s=Math.max(0,e-n.runStartAt),r=a.querySelector('[data-role="elapsed"]');r&&(r.textContent=fa(s)),n.justStartedUntil>e?a.classList.add("training-go-flash"):a.classList.remove("training-go-flash")}}}}function zt(e){const t=document.getElementById("training-next-banner");if(!t)return;const n=ve.filter(r=>r.status==="running"&&r.justStartedUntil>e),a=ve.filter(r=>r.status==="resting"&&r.restEndAt).sort((r,o)=>r.restEndAt-o.restEndAt);if(n.length>0){const r=n.map(i=>sn(i.label)).join("・"),o=a.length>0?`<span class="text-xs sm:text-sm font-bold text-emerald-100 ml-auto">次: ${sn(a[0].label)} あと ${ar(a[0].restEndAt-e)}秒</span>`:"";t.className="rounded-2xl p-3.5 sm:p-4 shadow-md border-2 border-emerald-400 bg-emerald-600 text-white flex items-center gap-3 flex-wrap",t.innerHTML=`
            <span class="text-2xl">🚀</span>
            <div class="font-black text-lg sm:text-xl tracking-wide">${r} スタート！</div>
            ${o}
        `;return}if(a.length>0){const r=a[0],o=ar(r.restEndAt-e),i=ne.warningEnabled&&o<=ne.warningSeconds,d=a.slice(1).map(l=>`${sn(l.label)} (${ar(l.restEndAt-e)}秒)`).join(" / ");t.className=i?"rounded-2xl p-3.5 sm:p-4 shadow-md border-2 border-red-400 bg-red-600 text-white flex items-center justify-between gap-3 flex-wrap":"rounded-2xl p-3.5 sm:p-4 shadow-sm border border-amber-300 bg-amber-50 text-amber-950 flex items-center justify-between gap-3 flex-wrap",t.innerHTML=`
            <div class="flex items-center gap-2.5">
                <span class="text-xl">${i?"🔔":"⏱️"}</span>
                <div>
                    <div class="text-[11px] font-bold ${i?"text-red-100":"text-amber-700"}">次のスタート</div>
                    <div class="text-base sm:text-lg font-black leading-tight">
                        ${sn(r.label)}：あと <span class="font-mono text-2xl tabular-nums">${o}</span> 秒
                    </div>
                </div>
            </div>
            ${d?`<div class="text-xs font-semibold ${i?"text-red-100":"text-amber-800"}">待機: ${d}</div>`:""}
        `;return}const s=ve.filter(r=>r.status==="running").length;t.className="rounded-2xl p-3 sm:p-3.5 shadow-xs border border-gray-200 bg-white text-gray-700 flex items-center justify-between gap-2 flex-wrap",t.innerHTML=s>0?`<div class="flex items-center gap-2 text-sm font-bold text-blue-700"><span>🏃</span><span>${s}組が走行中です。ゴールした組の「到着」をタップしてください。</span></div>`:'<div class="flex items-center gap-2 text-sm font-semibold text-gray-500"><span>🏁</span><span>「全組スタート」または各組のボタンから開始してください（到着タップから休憩スタートも可）。</span></div>'}function va(){const e=document.getElementById("training-group-count-display");e&&(e.textContent=`${ne.groupCount}組`),document.querySelectorAll(".training-group-preset").forEach(o=>{Number(o.dataset.count)===ne.groupCount?o.className="training-group-preset px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-600 text-white shadow-xs transition cursor-pointer":o.className="training-group-preset px-2.5 py-1 rounded-lg text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 transition cursor-pointer"});const t=document.getElementById("input-training-rest-sec");t&&(t.value=String(ne.restSeconds)),document.querySelectorAll(".training-rest-preset").forEach(o=>{Number(o.dataset.sec)===ne.restSeconds?o.className="training-rest-preset px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-600 text-white shadow-xs transition cursor-pointer":o.className="training-rest-preset px-2.5 py-1 rounded-lg text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 transition cursor-pointer"});const n=document.getElementById("training-toggle-warning");n&&(n.checked=ne.warningEnabled);const a=document.getElementById("select-training-warning-sec");a&&(a.value=String(ne.warningSeconds),a.disabled=!ne.warningEnabled);const s=document.getElementById("training-toggle-start-sound");s&&(s.checked=ne.startSoundEnabled);const r=document.getElementById("training-toggle-voice");r&&(r.checked=ne.voiceEnabled)}function _t(){const e=document.getElementById("training-groups-grid");if(!e)return;const t=Date.now();e.innerHTML=ve.map(n=>{const a=Qr[n.colorIdx],s=sn(n.label),r=n.lastLapMs!=null?`前回走: ${fa(n.lastLapMs)}秒`:"";if(n.status==="resting"&&n.restEndAt){const o=Math.max(0,n.restEndAt-t),i=xa(o/Math.max(1e3,n.restDurationMs)*100,0,100);return`
                <div data-group-id="${n.id}" data-role="card" class="rounded-2xl bg-white border-2 ${a.border} shadow-md p-4 flex flex-col gap-3 transition-colors">
                    <div class="flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2 min-w-0">
                            <button type="button" data-action="rename" data-group-id="${n.id}" title="組名を変更" class="px-3 py-1 rounded-xl text-base font-black ${a.badge} shadow-xs cursor-pointer hover:opacity-90 truncate">
                                ${s} ✎
                            </button>
                            <span class="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 shrink-0">休憩中</span>
                        </div>
                        <div class="flex items-center gap-1.5 shrink-0">
                            <span class="text-xs font-extrabold text-gray-600 bg-gray-100 px-2 py-0.5 rounded-lg">${n.reps}本目済</span>
                            <button type="button" data-action="reset" data-group-id="${n.id}" title="リセット" class="text-xs text-gray-400 hover:text-red-600 px-1.5 py-0.5 rounded cursor-pointer">↺</button>
                        </div>
                    </div>

                    <div class="text-center py-1">
                        <div class="text-[11px] font-bold text-gray-500 mb-0.5">スタートまで</div>
                        <div data-role="countdown" class="font-mono font-black text-5xl sm:text-6xl tracking-tight text-gray-900 tabular-nums">${fa(o)}</div>
                        <div class="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden mt-2.5">
                            <div data-role="progress" class="h-full transition-all duration-100 ${a.bar} rounded-full" style="width: ${i.toFixed(1)}%"></div>
                        </div>
                        ${r?`<div class="text-[11px] font-semibold text-gray-500 mt-1.5">${sn(r)}</div>`:""}
                    </div>

                    <div class="grid grid-cols-4 gap-1.5 pt-1">
                        <button type="button" data-action="adjust-minus" data-group-id="${n.id}" class="py-2 rounded-xl bg-gray-100 hover:bg-gray-200 active:scale-95 text-gray-700 font-bold text-xs transition cursor-pointer">-5秒</button>
                        <button type="button" data-action="adjust-plus" data-group-id="${n.id}" class="py-2 rounded-xl bg-gray-100 hover:bg-gray-200 active:scale-95 text-gray-700 font-bold text-xs transition cursor-pointer">+5秒</button>
                        <button type="button" data-action="undo" data-group-id="${n.id}" class="py-2 rounded-xl bg-amber-100 hover:bg-amber-200 active:scale-95 text-amber-900 font-bold text-xs transition cursor-pointer">戻す</button>
                        <button type="button" data-action="skip" data-group-id="${n.id}" class="py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-xs transition cursor-pointer shadow-xs">即GO</button>
                    </div>
                </div>
            `}if(n.status==="running"){const o=n.runStartAt?Math.max(0,t-n.runStartAt):0,i=n.justStartedUntil>t?"training-go-flash":"";return`
                <div data-group-id="${n.id}" data-role="card" class="rounded-2xl bg-white border-2 border-blue-300 shadow-sm p-4 flex flex-col gap-3 transition-colors ${i}">
                    <div class="flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2 min-w-0">
                            <button type="button" data-action="rename" data-group-id="${n.id}" title="組名を変更" class="px-3 py-1 rounded-xl text-base font-black ${a.badge} shadow-xs cursor-pointer hover:opacity-90 truncate">
                                ${s} ✎
                            </button>
                            <span class="px-2 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800 shrink-0">走行中</span>
                        </div>
                        <div class="flex items-center gap-1.5 shrink-0">
                            <span class="text-xs font-extrabold text-gray-600 bg-gray-100 px-2 py-0.5 rounded-lg">${n.reps+1}本目</span>
                            <button type="button" data-action="reset" data-group-id="${n.id}" title="リセット" class="text-xs text-gray-400 hover:text-red-600 px-1.5 py-0.5 rounded cursor-pointer">↺</button>
                        </div>
                    </div>

                    <div class="text-center py-1">
                        <div class="text-[11px] font-bold text-blue-600 mb-0.5">走行経過</div>
                        <div data-role="elapsed" class="font-mono font-bold text-3xl text-gray-800 tabular-nums">${fa(o)}</div>
                        ${r?`<div class="text-[11px] font-semibold text-gray-500 mt-1">${sn(r)}</div>`:'<div class="text-[11px] text-gray-400 mt-1">ゴールしたら下をタップ</div>'}
                    </div>

                    <button type="button" data-action="arrive" data-group-id="${n.id}" class="w-full py-4 px-4 rounded-2xl bg-rose-600 hover:bg-rose-700 active:scale-[0.98] text-white font-black text-lg shadow-md transition cursor-pointer">
                        🏁 到着（${ne.restSeconds}秒休憩）
                    </button>
                </div>
            `}return`
            <div data-group-id="${n.id}" data-role="card" class="rounded-2xl bg-white border border-gray-200 shadow-sm p-4 flex flex-col gap-3">
                <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <button type="button" data-action="rename" data-group-id="${n.id}" title="組名を変更" class="px-3 py-1 rounded-xl text-base font-black ${a.badge} shadow-xs cursor-pointer hover:opacity-90 truncate">
                            ${s} ✎
                        </button>
                        <span class="px-2 py-0.5 rounded-full text-xs font-bold bg-gray-100 text-gray-600 shrink-0">待機中</span>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <span class="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-lg">${n.reps}本済</span>
                        <button type="button" data-action="reset" data-group-id="${n.id}" title="リセット" class="text-xs text-gray-400 hover:text-red-600 px-1.5 py-0.5 rounded cursor-pointer">↺</button>
                    </div>
                </div>

                <div class="text-center py-2 text-xs text-gray-500 font-semibold">
                    スタートするか、到着から直接休憩を開始できます
                </div>

                <div class="grid grid-cols-2 gap-2">
                    <button type="button" data-action="start" data-group-id="${n.id}" class="py-3.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-black text-sm shadow-sm transition cursor-pointer">
                        ▶ スタート
                    </button>
                    <button type="button" data-action="arrive" data-group-id="${n.id}" class="py-3.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 active:scale-[0.98] text-white font-black text-sm shadow-sm transition cursor-pointer">
                        🏁 到着(${ne.restSeconds}s)
                    </button>
                </div>
            </div>
        `}).join("")}function Zc(){Ra||(Ra=setInterval(Lr,100),Lr())}function eu(){Ra&&(clearInterval(Ra),Ra=null)}function tu(){var e,t,n,a,s,r,o,i,d,l,u,c,m,f,b;Do||(Do=!0,(e=document.getElementById("btn-training-group-minus"))==null||e.addEventListener("click",()=>{ze(),gs(ne.groupCount-1)}),(t=document.getElementById("btn-training-group-plus"))==null||t.addEventListener("click",()=>{ze(),gs(ne.groupCount+1)}),document.querySelectorAll(".training-group-preset").forEach(h=>{h.addEventListener("click",()=>{ze(),gs(Number(h.dataset.count))})}),(n=document.getElementById("btn-training-rest-minus"))==null||n.addEventListener("click",()=>{ze(),os(ne.restSeconds-5),_t()}),(a=document.getElementById("btn-training-rest-plus"))==null||a.addEventListener("click",()=>{ze(),os(ne.restSeconds+5),_t()}),(s=document.getElementById("input-training-rest-sec"))==null||s.addEventListener("change",h=>{os(Number(h.target.value)),_t()}),document.querySelectorAll(".training-rest-preset").forEach(h=>{h.addEventListener("click",()=>{ze(),os(Number(h.dataset.sec)),_t()})}),(r=document.getElementById("training-toggle-warning"))==null||r.addEventListener("change",h=>{ze(),ne.warningEnabled=!!h.target.checked,jn(),va(),es(Date.now()),zt(Date.now())}),(o=document.getElementById("select-training-warning-sec"))==null||o.addEventListener("change",h=>{ne.warningSeconds=Number(h.target.value),jn(),va()}),(i=document.getElementById("training-toggle-start-sound"))==null||i.addEventListener("change",h=>{ze(),ne.startSoundEnabled=!!h.target.checked,jn()}),(d=document.getElementById("training-toggle-voice"))==null||d.addEventListener("change",h=>{ze(),ne.voiceEnabled=!!h.target.checked,jn()}),(l=document.getElementById("btn-training-test-sound"))==null||l.addEventListener("click",()=>{ze(),ne.warningEnabled?(Ni(),setTimeout(()=>{ne.startSoundEnabled&&Ga(),Oa("A組、スタート",{priority:!0})},350)):(ne.startSoundEnabled?Ga():Ci(),Oa("A組、スタート",{priority:!0}))}),(u=document.getElementById("btn-training-start-all"))==null||u.addEventListener("click",zc),(c=document.getElementById("btn-training-add-group"))==null||c.addEventListener("click",()=>{ze(),Gc()}),(m=document.getElementById("btn-training-reset-all"))==null||m.addEventListener("click",Xc),(f=document.getElementById("btn-training-clear-log"))==null||f.addEventListener("click",()=>{pa=[],Zr()}),(b=document.getElementById("training-groups-grid"))==null||b.addEventListener("click",h=>{const g=h.target.closest("button[data-action]");if(!g)return;const p=g.dataset.action,y=g.dataset.groupId;if(y)switch(p){case"start":Wc(y);break;case"arrive":Jc(y);break;case"undo":Yc(y);break;case"skip":Kc(y);break;case"adjust-minus":No(y,-5);break;case"adjust-plus":No(y,5);break;case"rename":Vc(y);break;case"reset":Qc(y);break}}),document.addEventListener("visibilitychange",()=>{const h=document.getElementById("training-view");!h||h.classList.contains("hidden")||document.visibilityState==="visible"&&(Mi(),Lr())}))}function Cs(){Co||(qc(),Pi(ne.groupCount),Co=!0),tu(),va(),_t(),Zr(),Zc(),Mi()}function nu(){eu(),Uc()}const Ri={},au="https://arcdgbzqfengqyvfbodt.supabase.co",su="sb_publishable_Ei6ti5lKjAECmi36haftpw_DQsKMp4p",wa=Ri?"https://arcdgbzqfengqyvfbodt.supabase.co":au,Ns=Ri?"sb_publishable_Ei6ti5lKjAECmi36haftpw_DQsKMp4p":su;wa.startsWith("https://")||console.warn("設定警告: VITE_SUPABASE_URL に https:// が含まれていません。値: "+wa);console.log("Checking Supabase URL:","Exists");if(!window.supabaseClient&&window.supabase&&window.supabase.createClient&&wa&&Ns)try{window.supabaseClient=window.supabase.createClient(wa,Ns)}catch(e){console.error("Supabase初期化エラー:",e)}const T=window.supabaseClient||null;let Q=null,Ea=!1,Je="user";function Vs(e){return e=e.trim(),e?e.includes("@")?e:`${e}@ants.local`:""}function Xn(e){return e?e.endsWith("@ants.local")?e.split("@")[0]:e:""}let ga=0,Kt=null;function ru(e){const t=document.getElementById("loading-overlay");if(t){const n=t.querySelector("span");n&&(n.textContent=e)}Kt||(Kt=document.createElement("div"),Kt.id="loading-detail-text",Kt.className="fixed bottom-2 right-2 text-xs md:text-sm font-bold text-gray-600 bg-white/90 border border-gray-300 px-3 py-1.5 rounded shadow-lg pointer-events-none z-[9999] transition-opacity duration-300",document.body.appendChild(Kt)),Kt.textContent=e,Kt.style.opacity="1"}function z(e="通信中..."){ga++;const t=document.getElementById("loading-overlay");t&&ga===1&&t.classList.remove("hidden"),ru(e)}function W(){var e;ga--,ga<=0&&(ga=0,(e=document.getElementById("loading-overlay"))==null||e.classList.add("hidden"),Kt&&(Kt.style.opacity="0"))}function pt(){var e;ga=0,(e=document.getElementById("loading-overlay"))==null||e.classList.add("hidden"),Kt&&(Kt.style.opacity="0")}async function Oe(e,t="通信中..."){z(t);try{return await e()}catch(n){throw console.error("Supabase DB Error:",n),pt(),n.message==="Load failed"||n.message==="Failed to fetch"?alert(`サーバー通信エラー: 通信に失敗しました。
ネットワーク接続、または環境変数(Supabase URL)の設定が正しいか確認してください。`):alert(`サーバー通信エラー:
`+n.message),n}finally{W()}}async function ue(e,t){if(Q&&e!=="NAVIGATE")try{await T.from("action_logs").insert({user_email:Q.email,action_type:e,details:t})}catch(n){console.error("Log error:",n)}}function Mo(){var e,t,n,a,s,r,o,i,d,l,u,c,m,f,b,h,g,p,y,x,v,L,w,S,I,E,_,$,P,C,D,N,O,A,k,B,M,q,J,U,Y,H,K,j,re,oe,ge,$e,Ve;if(!window.isDomInitialized)try{if(window.isDomInitialized=!0,document.title="bb-sys for arinko ants.",document.body){const Z=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,!1);let De;for(;De=Z.nextNode();)De.nodeValue.includes("配車調整アプリ")&&(De.nodeValue=De.nodeValue.replace(/配車調整アプリ/g,"bb-sys for arinko ants.")),De.nodeValue.includes("少年野球に役立つツール for arinko ants.")&&(De.nodeValue=De.nodeValue.replace(/少年野球に役立つツール for arinko ants./g,"bb-sys for arinko ants."))}document.documentElement.style.setProperty("--layout-columns",Tr),window.addEventListener("resize",Ro),Ro(),(e=document.getElementById("btn-login"))==null||e.addEventListener("click",Po),(t=document.getElementById("auth-form"))==null||t.addEventListener("submit",Po),(n=document.getElementById("btn-logout"))==null||n.addEventListener("click",Ca),(a=document.getElementById("btn-logout-menu"))==null||a.addEventListener("click",Ca),(s=document.getElementById("btn-clear-cache"))==null||s.addEventListener("click",ou),(r=document.getElementById("link-to-signup"))==null||r.addEventListener("click",Z=>{Z.preventDefault(),ae("signup-view")}),(o=document.getElementById("link-to-reset"))==null||o.addEventListener("click",Z=>{Z.preventDefault(),ae("password-reset-view")}),document.querySelectorAll(".link-back-to-login").forEach(Z=>Z.addEventListener("click",De=>{De.preventDefault(),ae("auth-view")})),(i=document.getElementById("btn-submit-signup"))==null||i.addEventListener("click",iu),(d=document.getElementById("btn-send-reset"))==null||d.addEventListener("click",du),(l=document.getElementById("btn-update-password"))==null||l.addEventListener("click",lu),(u=document.getElementById("btn-change-password"))==null||u.addEventListener("click",()=>{var Z;(Z=document.getElementById("change-password-modal"))==null||Z.classList.remove("hidden")}),(c=document.getElementById("btn-close-change-password"))==null||c.addEventListener("click",()=>{var Z;(Z=document.getElementById("change-password-modal"))==null||Z.classList.add("hidden")}),(m=document.getElementById("btn-submit-change-password"))==null||m.addEventListener("click",cu);const de=document.getElementById("btn-change-password");de&&(de.textContent="パスワード変更"),(f=document.getElementById("nav-users"))==null||f.addEventListener("click",Va),(b=document.getElementById("btn-admin-add-user"))==null||b.addEventListener("click",adminAddUser),(h=document.getElementById("btn-reload-users"))==null||h.addEventListener("click",he),(g=document.getElementById("btn-save-all-users"))==null||g.addEventListener("click",uu),(p=document.getElementById("admin-users-sort"))==null||p.addEventListener("change",Z=>{localStorage.setItem("admin_users_sort",Z.target.value),he()}),(y=document.getElementById("btn-export-users"))==null||y.addEventListener("click",Zu),(x=document.getElementById("btn-import-users"))==null||x.addEventListener("click",()=>document.getElementById("input-import-users-csv").click()),(v=document.getElementById("btn-download-users-sample"))==null||v.addEventListener("click",am),(L=document.getElementById("input-import-users-csv"))==null||L.addEventListener("change",em),(w=document.getElementById("btn-close-csv-modal"))==null||w.addEventListener("click",Rs),(S=document.getElementById("btn-close-csv-modal-x"))==null||S.addEventListener("click",Rs),(I=document.getElementById("btn-execute-csv-import"))==null||I.addEventListener("click",tm);const Ze=document.getElementById("btn-admin-add-user");if(Ze&&!document.getElementById("btn-admin-add-dummy-user")){const Z=document.createElement("button");Z.id="btn-admin-add-dummy-user",Z.className="ml-2 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded shadow font-bold text-sm",Z.textContent="代行専用メンバー追加",Z.onclick=adminAddDummyUser,(E=Ze.parentNode)==null||E.appendChild(Z)}const Me=document.querySelector("#view-master #btn-load-logs");Me&&Me.remove();const Jt=document.querySelector("#view-master #log-list");if(Jt){const Z=Jt.closest(".bg-white");Z?Z.remove():Jt.remove()}document.querySelectorAll("#view-master h2").forEach(Z=>{Z.textContent.includes("操作ログ")&&Z.remove()});const nn=document.getElementById("tab-master-admin");if(nn&&!document.getElementById("tab-logs-admin")){const Z=nn.parentElement,De=document.createElement("button");De.id="tab-logs-admin",De.className="px-4 py-2 font-bold text-gray-500 hover:text-gray-700 border-b-2 border-transparent transition-colors",De.textContent="操作ログ",Z==null||Z.appendChild(De);const Ct=document.createElement("div");Ct.id="tab-content-logs-admin",Ct.className="hidden",Ct.innerHTML=`
                <div class="mb-4 flex space-x-2 mt-4">
                    <button id="btn-load-logs" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow font-bold">最新を読み込み</button>
                </div>
                <div class="bg-white p-4 rounded-lg shadow-md overflow-x-auto">
                    <div id="log-list" class="min-w-[600px] text-sm flex flex-col">
                        <p class="text-gray-500 py-4 text-center">「最新を読み込み」ボタンを押してください</p>
                    </div>
                </div>
            `;const R=document.getElementById("tab-content-master-admin");R&&R.parentElement&&R.parentElement.appendChild(Ct)}const Tt=Z=>{[{btnId:"tab-users-admin",contentId:"tab-content-users-admin"},{btnId:"tab-master-admin",contentId:"tab-content-master-admin"},{btnId:"tab-logs-admin",contentId:"tab-content-logs-admin"}].forEach(Ct=>{const R=document.getElementById(Ct.btnId),V=document.getElementById(Ct.contentId);!R||!V||(Ct.btnId===Z?(R.className="px-4 py-2 font-bold text-blue-600 border-b-2 border-blue-600 transition-colors",V.classList.remove("hidden"),Z==="tab-logs-admin"&&Wa()):(R.className="px-4 py-2 font-bold text-gray-500 hover:text-gray-700 border-b-2 border-transparent transition-colors",V.classList.add("hidden")))})};(_=document.getElementById("tab-users-admin"))==null||_.addEventListener("click",()=>Tt("tab-users-admin")),($=document.getElementById("tab-master-admin"))==null||$.addEventListener("click",()=>Tt("tab-master-admin")),(P=document.getElementById("tab-logs-admin"))==null||P.addEventListener("click",()=>Tt("tab-logs-admin")),(C=document.getElementById("btn-load-logs"))==null||C.addEventListener("click",Wa),(D=document.getElementById("btn-app-dispatch"))==null||D.addEventListener("click",()=>{var Z;ae("app-view","dispatch"),Ea?(Z=document.getElementById("nav-dispatch"))==null||Z.click():Ar()}),(N=document.getElementById("btn-app-attendance"))==null||N.addEventListener("click",async()=>{ae("attendance-view"),await Oe(cr,"出欠管理画面を準備中...")}),(O=document.getElementById("btn-app-dashboard"))==null||O.addEventListener("click",async()=>{await Oe(mr,"ダッシュボードを準備中..."),ae("dashboard-view")}),(A=document.getElementById("btn-app-info"))==null||A.addEventListener("click",async()=>{await Oe(async()=>{await ps({supabaseClient:T,currentUser:Q,currentUserRole:Je})},"Info画面を準備中..."),ae("info-view")}),(k=document.getElementById("btn-back-to-menu-info"))==null||k.addEventListener("click",()=>ae("app-menu-view")),(B=document.getElementById("btn-logout-info"))==null||B.addEventListener("click",Ca),(M=document.getElementById("btn-back-to-menu"))==null||M.addEventListener("click",()=>{ae("app-menu-view")}),(q=document.getElementById("btn-back-to-menu-att"))==null||q.addEventListener("click",()=>ae("app-menu-view")),(J=document.getElementById("btn-logout-att"))==null||J.addEventListener("click",Ca),(U=document.getElementById("btn-change-password-menu"))==null||U.addEventListener("click",eo);const Yt=(Y=document.getElementById("app-menu-view"))==null?void 0:Y.querySelector(".space-y-4");Yt&&(Yt.className="w-full max-w-xs mx-auto space-y-3 mt-4");const Dt=document.getElementById("btn-app-dispatch");Dt&&(Dt.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-blue-600 hover:bg-blue-700 hover:shadow-lg text-white text-left",Dt.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">🚗</span><span>配車調整</span></div><span class="text-white/60 text-sm font-normal">❯</span>');const kt=document.getElementById("btn-app-attendance");kt&&(kt.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-green-600 hover:bg-green-700 hover:shadow-lg text-white text-left",kt.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">📅</span><span>出欠管理</span></div><span class="text-white/60 text-sm font-normal">❯</span>');const qe=document.getElementById("btn-app-simulator");qe&&(qe.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-amber-600 hover:bg-amber-700 hover:shadow-lg text-white text-left",qe.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">⚾</span><span>ポジション設定</span></div><span class="text-white/60 text-sm font-normal">❯</span>',qe.onclick=()=>{ae("position-simulator-view"),ms()});const rt=document.getElementById("btn-app-info");rt&&(rt.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-teal-600 hover:bg-teal-700 hover:shadow-lg text-white text-left",rt.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">ℹ️</span><span>Info</span></div><span class="text-white/60 text-sm font-normal">❯</span>',rt.onclick=async()=>{await Oe(async()=>{await ps({supabaseClient:T,currentUser:Q,currentUserRole:Je})},"Info画面を準備中..."),ae("info-view")});const ct=document.getElementById("btn-app-training");ct&&(ct.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-rose-600 hover:bg-rose-700 hover:shadow-lg text-white text-left",ct.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">⏱️</span><span>トレーニング</span></div><span class="text-white/60 text-sm font-normal">❯</span>',ct.onclick=()=>{ae("training-view"),Cs()}),(H=document.getElementById("btn-back-to-menu-training"))==null||H.addEventListener("click",()=>ae("app-menu-view")),(K=document.getElementById("btn-logout-training"))==null||K.addEventListener("click",Ca),(j=document.getElementById("nav-info"))==null||j.addEventListener("click",async()=>{await Oe(async()=>{await ps({supabaseClient:T,currentUser:Q,currentUserRole:Je})},"Info画面を準備中..."),ae("info-view")}),(re=document.getElementById("nav-training"))==null||re.addEventListener("click",()=>{ae("training-view"),Cs()}),(oe=document.getElementById("nav-simulator"))==null||oe.addEventListener("click",()=>{ae("position-simulator-view"),ms()}),(ge=document.getElementById("nav-simulator-att"))==null||ge.addEventListener("click",()=>{ae("position-simulator-view"),ms()}),($e=document.getElementById("nav-dispatch-sim"))==null||$e.addEventListener("click",()=>{var Z;ae("app-view","dispatch"),Ea?(Z=document.getElementById("nav-dispatch"))==null||Z.click():Ar()}),(Ve=document.getElementById("nav-attendance-sim"))==null||Ve.addEventListener("click",async()=>{ae("attendance-view"),await Oe(cr,"出欠管理画面を準備中...")})}catch(de){console.error("DOM Initialization failed:",de),pt(),ae("auth-view")}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Mo):setTimeout(Mo,0);let Br=!1;function Ms(e,t=null){if(Br)return;const n="#"+e+(t?"-"+t:"");window.location.hash!==n&&history.pushState({screenId:e,subView:t},"",n)}function ae(e,t=null){["auth-view","signup-view","password-reset-view","password-update-view","app-menu-view","app-view","attendance-view","view-users","dashboard-view","dashboard-settings","position-simulator-view","info-view","training-view","survey-respond-view"].forEach(a=>{const s=document.getElementById(a);s&&s.classList.add("hidden")}),e!=="training-view"&&nu();const n=document.getElementById(e);n&&n.classList.remove("hidden"),Ms(e,t),e!=="auth-view"&&e!=="survey-respond-view"&&Q&&ue("NAVIGATE",`画面遷移: ${e}${t?" > "+t:""}`)}function bs(){let e=null,t=null,n=null;try{const a=new URLSearchParams(window.location.search);e=a.get("survey"),t=a.get("response"),n=a.get("d");let s=window.location.hash||"";if(s.startsWith("#/")&&(s="#"+s.substring(2)),s.includes("?")){const[r,o]=s.split("?");s=r;try{const i=new URLSearchParams(o);e||(e=i.get("survey")),t||(t=i.get("response")),n||(n=i.get("d"))}catch{}}if(s.startsWith("#survey-")||s.startsWith("#survey=")){const o=(s.startsWith("#survey-")?s.replace("#survey-",""):s.replace("#survey=","")).split("&");e||(e=o[0]);for(let i=1;i<o.length;i++){const d=o[i],l=d.indexOf("=");if(l!==-1){const u=d.substring(0,l),c=d.substring(l+1);u==="response"&&c&&!t&&(t=c),u==="d"&&c&&!n&&(n=c)}}}}catch(a){console.warn("parseSurveyUrlParams error:",a)}if(e)try{e=decodeURIComponent(e).trim().replace(/^\/+|\/+$/g,"")}catch{}if(t)try{t=decodeURIComponent(t).trim()}catch{}return{surveyId:e,responseId:t,surveyData:n||null}}window.addEventListener("popstate",async e=>{var t,n;Br=!0;try{const{surveyId:a,responseId:s,surveyData:r}=bs();if(a){await ma(a,s,r);return}e.state&&e.state.screenId?(ae(e.state.screenId,e.state.subView),e.state.screenId==="training-view"&&Cs(),e.state.screenId==="app-view"&&(e.state.subView==="users"?await Va():e.state.subView==="master"?(t=document.getElementById("nav-master"))==null||t.click():(n=document.getElementById("nav-dispatch"))==null||n.click())):ae(Q?"app-menu-view":"auth-view")}finally{Br=!1}});T&&T.auth.onAuthStateChange(async(e,t)=>{if(e==="PASSWORD_RECOVERY"){ae("password-update-view");return}if(t&&Ea&&Q&&(e==="TOKEN_REFRESHED"||e==="USER_UPDATED")){console.log(`Bypassing auth state change handling for event: ${e}`);return}const n=async()=>{var o,i,d,l,u,c,m,f;const{surveyId:a,responseId:s,surveyData:r}=bs();if(a){if(pt(),t){Q={...t.user};try{const{data:b}=await T.from("app_users").select("name, role").eq("email",Q.email).single();b&&(Q.name=b.name,Je=b.role)}catch{}}await ma(a,s,r);return}if(t){z("ユーザー権限確認中...");try{const b=!Q||Q.id!==t.user.id;Q={...t.user},b&&await ue("LOGIN","ログインしました");let h=!0,g=!0,p=!0,y=!0,x=!0,v=!1;try{let{data:j,error:re}=await T.from("app_users").select("role, name, can_use_dispatch, can_use_dashboard, can_use_attendance, can_use_simulator, can_use_info, can_edit_info").eq("email",Q.email).single();if(re){const{data:oe}=await T.from("app_users").select("role, name, can_use_dispatch, can_use_dashboard, can_use_attendance, can_use_simulator, can_use_info").eq("email",Q.email).single();j=oe}j?(Je=j.role,Q.name=j.name,j.can_use_dispatch===!1&&(h=!1),j.can_use_dashboard===!1&&(g=!1),j.can_use_attendance===!1&&(p=!1),j.can_use_simulator===!1&&(y=!1),j.can_use_info===!1&&(x=!1),v=j.can_edit_info===!0):Je="user"}catch{Je="user"}Q.email==="hishinumak@gmail.com"&&(Je="admin"),Je==="admin"?(h=!0,g=!0,p=!0,y=!0,x=!0,v=!0):Je==="leader"&&v===!1&&(v=!0),Q.can_use_info=x,Q.can_edit_info=v;let L=document.getElementById("btn-app-dashboard");if(g)if(L)L.classList.remove("hidden");else{const j=((o=document.getElementById("app-menu-view"))==null?void 0:o.querySelector(".space-y-3"))||((i=document.getElementById("app-menu-view"))==null?void 0:i.querySelector(".space-y-4"))||((d=document.getElementById("app-menu-view"))==null?void 0:d.querySelector(".grid"));j&&(L=document.createElement("button"),L.id="btn-app-dashboard",L.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg text-white text-left",L.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">📊</span><span>分析</span></div><span class="text-white/60 text-sm font-normal">❯</span>',L.onclick=async()=>{await Oe(mr,"ダッシュボードを準備中..."),ae("dashboard-view")},j.appendChild(L))}else L&&L.classList.add("hidden");const w=document.getElementById("nav-users"),S=document.getElementById("nav-master"),I=document.getElementById("nav-dispatch"),E=document.getElementById("btn-app-dispatch"),_=document.getElementById("btn-goto-master"),$=document.getElementById("clear-db-button");let P=document.getElementById("btn-app-users-admin");if(w==null||w.classList.add("hidden"),Je==="admin"?(I==null||I.classList.remove("hidden"),S==null||S.classList.remove("hidden")):Je==="leader"?(I==null||I.classList.remove("hidden"),S==null||S.classList.add("hidden")):(I==null||I.classList.add("hidden"),S==null||S.classList.add("hidden")),Je==="admin")if(_==null||_.classList.remove("hidden"),$==null||$.classList.remove("hidden"),P)P.classList.remove("hidden");else{const j=((l=document.getElementById("app-menu-view"))==null?void 0:l.querySelector(".space-y-3"))||((u=document.getElementById("app-menu-view"))==null?void 0:u.querySelector(".space-y-4"))||((c=document.getElementById("app-menu-view"))==null?void 0:c.querySelector(".grid"));j&&(P=document.createElement("button"),P.id="btn-app-users-admin",P.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-purple-600 hover:bg-purple-700 hover:shadow-lg text-white text-left order-last",P.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">⚙️</span><span>管理者メニュー</span></div><span class="text-white/60 text-sm font-normal">❯</span>',P.onclick=()=>Oi(),j.appendChild(P))}else _==null||_.classList.add("hidden"),$==null||$.classList.add("hidden"),P&&P.classList.add("hidden");h?E==null||E.classList.remove("hidden"):E==null||E.classList.add("hidden");const C=document.getElementById("btn-app-attendance");p?C==null||C.classList.remove("hidden"):C==null||C.classList.add("hidden");const D=document.getElementById("btn-app-simulator"),N=document.getElementById("nav-simulator"),O=document.getElementById("nav-simulator-att"),A=document.getElementById("nav-dispatch-sim"),k=document.getElementById("nav-attendance-sim");y?(D==null||D.classList.remove("hidden"),N==null||N.classList.remove("hidden"),O==null||O.classList.remove("hidden")):(D==null||D.classList.add("hidden"),N==null||N.classList.add("hidden"),O==null||O.classList.add("hidden")),h?A==null||A.classList.remove("hidden"):A==null||A.classList.add("hidden"),p?k==null||k.classList.remove("hidden"):k==null||k.classList.add("hidden");const B=document.getElementById("btn-app-info"),M=document.getElementById("nav-info");x?(B==null||B.classList.remove("hidden"),M==null||M.classList.remove("hidden")):(B==null||B.classList.add("hidden"),M==null||M.classList.add("hidden"));const q=document.getElementById("user-email-display");q&&(q.textContent=Q.name||Xn(Q.email));const J=document.getElementById("sim-user-email-display");J&&(J.textContent=Q.name||Xn(Q.email));const{surveyId:U,responseId:Y,surveyData:H}=bs();if(U){await ma(U,Y,H);return}const K=window.location.hash;if(K&&K!=="#app-menu-view"&&K!=="#auth-view"){const j=["app-view","attendance-view","dashboard-view","position-simulator-view","info-view","training-view"];let re=!1;for(const oe of j)if(K.startsWith("#"+oe)){const ge=K.length>oe.length+1?K.substring(oe.length+2):null;oe==="app-view"?(ae("app-view",ge),Ea?ge==="users"?Va():ge==="master"?(m=document.getElementById("nav-master"))==null||m.click():(f=document.getElementById("nav-dispatch"))==null||f.click():Ar().then(()=>{var $e,Ve;ge==="users"?Va():ge==="master"?($e=document.getElementById("nav-master"))==null||$e.click():(Ve=document.getElementById("nav-dispatch"))==null||Ve.click()}).catch($e=>{console.error("App init error:",$e),pt()})):oe==="attendance-view"?(ae("attendance-view"),cr().catch($e=>{console.error("Attendance init error:",$e),pt()})):oe==="dashboard-view"?(ae("dashboard-view"),mr().catch($e=>{console.error("Dashboard init error:",$e),pt()})):oe==="position-simulator-view"?(ae("position-simulator-view"),ms()):oe==="info-view"?(ae("info-view"),ps({supabaseClient:T,currentUser:Q,currentUserRole:Je}).catch($e=>{console.error("Info init error:",$e),pt()})):oe==="training-view"&&(ae("training-view"),Cs()),re=!0;break}re||ae("app-menu-view")}else ae("app-menu-view")}catch(b){console.error("Auth state handling error:",b),pt()}finally{W()}}else{Q=null,pt();const{surveyId:b,responseId:h,surveyData:g}=bs();if(b){await ma(b,h,g);return}const p=document.getElementById("password-update-view");(!p||p.classList.contains("hidden"))&&ae("auth-view")}};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{n().catch(console.error)}):setTimeout(()=>{n().catch(console.error)},0)});async function ou(e){if(e&&e.preventDefault&&e.preventDefault(),!!confirm(`ブラウザに保存されているログイン情報（キャッシュ）をクリアして、ページを再読み込みしますか？
（動作がおかしい・ログインできない場合にお試しください）`)){z("キャッシュクリア中...");try{await T.auth.signOut().catch(()=>{});const t=[];for(let n=0;n<localStorage.length;n++){const a=localStorage.key(n);a&&a.startsWith("sb-")&&t.push(a)}t.forEach(n=>localStorage.removeItem(n)),alert("キャッシュをクリアしました。ページを再読み込みします。"),location.reload()}catch{pt()}}}let sr=!1;async function Po(e){var r,o;if(e&&e.preventDefault&&e.preventDefault(),sr)return;const t=((r=document.getElementById("email-address"))==null?void 0:r.value)||"",n=Vs(t),a=((o=document.getElementById("password"))==null?void 0:o.value)||"",s=document.getElementById("auth-message");if(s&&s.classList.add("hidden"),!(!n||!a)){sr=!0,z("ログイン認証中...");try{const{error:i}=await T.auth.signInWithPassword({email:n,password:a});i&&(s?(s.textContent="ログイン失敗: "+i.message,s.classList.remove("hidden"),s.classList.add("text-red-500")):alert("ログイン失敗: "+i.message))}catch(i){console.error("Login Error:",i);const d=i.message+`
`+JSON.stringify(i,Object.getOwnPropertyNames(i));s?(s.textContent="通信エラー詳細: "+d,s.classList.remove("hidden"),s.classList.add("text-red-500")):alert(`通信エラー詳細:
`+d)}finally{W(),sr=!1}}}async function Oi(){ae("app-view","users"),await Va()}function eo(){const e=document.getElementById("change-password-modal");e&&(document.body.appendChild(e),e.classList.remove("hidden"),e.style.zIndex="9999")}let rr=!1;async function iu(e){var i,d,l,u;if(e&&e.preventDefault&&e.preventDefault(),rr)return;const t=((i=document.getElementById("signup-parent-name"))==null?void 0:i.value)||"",n=((d=document.getElementById("signup-player-name"))==null?void 0:d.value)||"",a=((l=document.getElementById("signup-email"))==null?void 0:l.value)||"";let s=((u=document.getElementById("signup-password"))==null?void 0:u.value)||"";const r=document.getElementById("signup-message");r&&r.classList.add("hidden");const o=document.getElementById("signup-password")!==null;if(o||(s=Math.random().toString(36).slice(-10)+"A1!"),!t||!n||!a||o&&s.length<6){r&&(r.textContent=o?"すべての項目を正しく入力してください(パスワードは6文字以上)":"すべての項目を正しく入力してください"),r&&r.classList.remove("hidden","text-green-600"),r&&r.classList.add("text-red-500");return}rr=!0,z("利用申請を送信中...");try{const{data:c,error:m}=await T.auth.signUp({email:a,password:s});if(m){r&&(r.textContent="登録エラー: "+m.message),r&&r.classList.remove("hidden","text-green-600"),r&&r.classList.add("text-red-500");return}const{error:f}=await T.from("signup_requests").insert([{parent_name:t,player_name:n,email:a,status:"pending"}]);await T.auth.signOut(),f?(r&&(r.textContent="申請失敗: "+f.message),r&&r.classList.remove("hidden","text-green-600"),r&&r.classList.add("text-red-500")):(r&&(r.textContent=o?"アカウントが作成され、利用申請が送信されました。管理者の承認をお待ちください。":"利用申請が送信されました。管理者の承認後、「パスワードを忘れた場合」からパスワードを再設定してログインしてください。"),r&&r.classList.remove("text-red-500"),r&&r.classList.add("text-green-600"),r&&r.classList.remove("hidden"),document.getElementById("signup-parent-name")&&(document.getElementById("signup-parent-name").value=""),document.getElementById("signup-player-name")&&(document.getElementById("signup-player-name").value=""),document.getElementById("signup-email")&&(document.getElementById("signup-email").value=""),document.getElementById("signup-password")&&(document.getElementById("signup-password").value=""))}catch(c){pt(),console.error("Signup Error:",c),r&&(r.textContent="登録処理中にエラーが発生しました。",r.classList.remove("hidden","text-green-600"),r.classList.add("text-red-500"))}finally{W(),rr=!1}}async function du(e){var a;e&&e.preventDefault&&e.preventDefault();const t=((a=document.getElementById("reset-email"))==null?void 0:a.value)||"",n=document.getElementById("reset-message");if(n&&n.classList.add("hidden"),!!t){z("パスワード再設定メール送信中...");try{const{error:s}=await T.auth.resetPasswordForEmail(t,{redirectTo:window.location.origin});s?n?(n.textContent="送信失敗: "+s.message,n.classList.remove("hidden","text-green-600"),n.classList.add("text-red-500")):alert("送信失敗: "+s.message):n?(n.textContent="パスワード再設定メールを送信しました。",n.classList.remove("text-red-500"),n.classList.add("text-green-600"),n.classList.remove("hidden")):alert("パスワード再設定メールを送信しました。")}catch(s){console.error("Password reset error:",s)}finally{W()}}}async function lu(e){var a;e&&e.preventDefault&&e.preventDefault();const t=((a=document.getElementById("new-password"))==null?void 0:a.value)||"",n=document.getElementById("update-password-message");if(n&&n.classList.add("hidden"),!t||t.length<6){n?(n.textContent="6文字以上のパスワードを入力してください",n.classList.remove("hidden","text-green-600"),n.classList.add("text-red-500")):alert("6文字以上のパスワードを入力してください");return}z("パスワード更新中...");try{const{error:s}=await T.auth.updateUser({password:t});s?n?(n.textContent="更新失敗: "+s.message,n.classList.remove("hidden","text-green-600"),n.classList.add("text-red-500")):alert("更新失敗: "+s.message):(alert("パスワードが更新されました。再度ログインしてください。"),ae("auth-view"))}catch(s){console.error("Password update error:",s)}finally{W()}}async function cu(e){var n;e&&e.preventDefault&&e.preventDefault();const t=((n=document.getElementById("change-new-password"))==null?void 0:n.value)||"";if(!t||t.length<6)return alert("6文字以上のパスワードを入力してください");z("パスワード変更中...");try{const{error:a}=await T.auth.updateUser({password:t});if(a)alert("更新失敗: "+a.message);else{alert("パスワードが変更されました。");const s=document.getElementById("change-password-modal");s&&s.classList.add("hidden");const r=document.getElementById("change-new-password");r&&(r.value="")}}catch(a){console.error("Password change error:",a)}finally{W()}}async function Ca(e){e&&e.preventDefault&&e.preventDefault(),Q&&await ue("LOGOUT","ログアウトしました"),z("ログアウト処理中...");try{await T.auth.signOut().catch(()=>{})}finally{W(),Ea=!1,history.pushState(null,"",window.location.pathname)}}function hs(e){const t=document.getElementById("nav-dispatch"),n=document.getElementById("nav-master"),a=document.getElementById("nav-users");e==="users"?(t==null||t.classList.add("hidden"),n==null||n.classList.add("hidden"),a==null||a.classList.add("hidden")):(a==null||a.classList.add("hidden"),Je==="admin"?(t==null||t.classList.remove("hidden"),n==null||n.classList.remove("hidden")):Je==="leader"?(t==null||t.classList.remove("hidden"),n==null||n.classList.add("hidden")):(t==null||t.classList.add("hidden"),n==null||n.classList.add("hidden")))}let _e=[],Se=[],xt=[],Fa=new Set;async function Ar(){var e,t,n;Ea=!0,hs("dispatch"),et==null||et.addEventListener("click",async()=>{var a,s;sa==null||sa.classList.remove("hidden"),ra==null||ra.classList.add("hidden"),(a=document.getElementById("view-users"))==null||a.classList.add("hidden"),hs("dispatch"),et==null||et.classList.add("text-blue-300"),et==null||et.classList.remove("text-gray-400"),tt==null||tt.classList.remove("text-blue-300"),tt==null||tt.classList.add("text-gray-400"),(s=document.getElementById("nav-users"))==null||s.classList.remove("text-blue-300"),Ms("app-view","dispatch"),await Oo()}),tt==null||tt.addEventListener("click",async()=>{var a,s;ra==null||ra.classList.remove("hidden"),sa==null||sa.classList.add("hidden"),(a=document.getElementById("view-users"))==null||a.classList.add("hidden"),hs("master"),tt==null||tt.classList.add("text-blue-300"),tt==null||tt.classList.remove("text-gray-400"),et==null||et.classList.remove("text-blue-300"),et==null||et.classList.add("text-gray-400"),(s=document.getElementById("nav-users"))==null||s.classList.remove("text-blue-300"),Ms("app-view","master"),await gu(),Wa()}),(e=document.getElementById("btn-goto-master"))==null||e.addEventListener("click",()=>{tt==null||tt.click()}),(t=document.getElementById("btn-back-to-dispatch"))==null||t.addEventListener("click",()=>{et==null||et.click()});try{await se.initMasterData(),_e.length===0&&Se.length===0&&(await se.bulkAddFamilies(pu),await se.bulkAddCars(fu),await se.syncMaster(),await se.initMasterData()),await Oo(),hu(),Ou(),(n=document.getElementById("btn-load-logs"))==null||n.addEventListener("click",Wa)}catch(a){console.error(a),St("データの読み込みに失敗しました。","error")}}async function Va(){Je==="admin"&&(document.getElementById("view-users").classList.remove("hidden"),document.getElementById("view-master").classList.add("hidden"),document.getElementById("view-dispatch").classList.add("hidden"),hs("users"),document.getElementById("nav-users").classList.add("text-blue-300"),document.getElementById("nav-users").classList.remove("text-gray-400"),document.getElementById("nav-dispatch").classList.remove("text-blue-300"),document.getElementById("nav-master").classList.remove("text-blue-300"),Ms("app-view","users"),await he())}async function he(){z("メンバー・マスタ情報読み込み中...");try{const{data:e}=await T.from("app_users").select("*").order("created_at",{ascending:!1});let t=[],n=[],a=[],s=[],r=[];try{const{data:p}=await T.from("groups").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});p&&(t=p);const{data:y}=await T.from("user_groups").select("*");y&&(n=y);const{data:x}=await T.from("event_categories").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});x&&(a=x);const{data:v}=await T.from("user_attributes").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});v&&(s=v);try{const{data:w}=await T.from("event_locations").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});w&&(r=w)}catch(w){console.warn("event_locations table not created yet:",w)}const{data:L}=await T.from("master_data").select("*").eq("key","ATTENDANCE_DELEGATIONS").single();L&&L.data?window.adminDelegations=L.data:window.adminDelegations={}}catch(p){console.error("Groups DB Error:",p)}const o=localStorage.getItem("admin_users_sort")||"created_desc",i=document.getElementById("admin-users-sort");if(i&&(i.value=o),e&&e.length>0){const p=new Map(t.map(v=>[v.id,v.name])),y=new Map(s.map(v=>[v.id,v.name])),x=new Map(n.map(v=>[v.user_email,v.group_id]));if(o==="manual"){let v=[];try{const L=localStorage.getItem("admin_users_manual_order");L&&(v=JSON.parse(L))}catch(L){console.error("Failed to parse manual user order:",L)}e.sort((L,w)=>{let S=v.indexOf(L.email),I=v.indexOf(w.email);return S===-1&&(S=999999),I===-1&&(I=999999),S!==I?S-I:new Date(w.created_at||0)-new Date(L.created_at||0)})}else if(o==="created_desc")e.sort((v,L)=>new Date(L.created_at||0)-new Date(v.created_at||0));else if(o==="created_asc")e.sort((v,L)=>new Date(v.created_at||0)-new Date(L.created_at||0));else if(o==="name_asc")e.sort((v,L)=>(v.name||"").localeCompare(L.name||"","ja"));else if(o==="name_desc")e.sort((v,L)=>(L.name||"").localeCompare(v.name||"","ja"));else if(o==="email_asc")e.sort((v,L)=>(v.email||"").localeCompare(L.email||"","en"));else if(o==="email_desc")e.sort((v,L)=>(L.email||"").localeCompare(v.email||"","en"));else if(o==="role_desc"){const v={admin:3,leader:2,user:1};e.sort((L,w)=>{const S=v[L.role]||0,I=v[w.role]||0;return S!==I?I-S:new Date(w.created_at||0)-new Date(L.created_at||0)})}else o==="group_asc"?e.sort((v,L)=>{const w=p.get(x.get(v.email))||"",S=p.get(x.get(L.email))||"";return!w&&S?1:w&&!S?-1:w.localeCompare(S,"ja")}):o==="attribute_asc"&&e.sort((v,L)=>{const w=y.get(v.attribute_id)||"",S=y.get(L.attribute_id)||"";return!w&&S?1:w&&!S?-1:w.localeCompare(S,"ja")})}const d=document.getElementById("allowed-users-list");let l=`
        <div class="mb-6 p-4 bg-orange-50 border border-orange-200 rounded shadow-sm">
            <h3 class="font-bold text-orange-800 mb-2">ユーザー属性の管理</h3>
            <div id="admin-attribute-list" class="flex flex-wrap gap-2 mb-3">
                ${s.length===0?'<span class="text-sm text-gray-500">属性なし</span>':""}
                ${s.map(p=>`<div data-id="${p.id}" draggable="true" class="bg-white border rounded px-2 py-1 flex items-center text-sm w-fit cursor-move select-none hover:shadow-sm"><span class="mr-2 font-bold">${p.name}</span><button onclick="renameUserAttributeAdmin('${p.id}', '${p.name}')" class="text-blue-500 hover:text-blue-700 mr-2 font-bold" title="名称変更">✎</button><button onclick="deleteUserAttributeAdmin('${p.id}')" class="text-red-500 hover:text-red-700 font-bold" title="削除">×</button></div>`).join("")}
            </div>
            <div class="flex space-x-2 items-center">
                <input type="text" id="admin-new-attribute-name" placeholder="新しい属性名" class="border p-1 rounded text-sm w-48">
                <button onclick="saveNewUserAttributeAdmin()" class="bg-orange-600 hover:bg-orange-700 text-white px-3 py-1 rounded text-sm shadow font-bold">追加</button>
            </div>
        </div>
        `,u=`
        <div class="mb-6 p-4 bg-blue-50 border border-blue-200 rounded shadow-sm">
            <h3 class="font-bold text-blue-800 mb-2">イベントカテゴリの管理</h3>
            <div id="admin-category-list" class="flex flex-wrap gap-2 mb-3">
                ${a.length===0?'<span class="text-sm text-gray-500">カテゴリなし</span>':""}
                ${a.map(p=>`<div data-id="${p.id}" draggable="true" class="bg-white border rounded px-2 py-1 flex items-center text-sm w-fit cursor-move select-none hover:shadow-sm"><input type="color" value="${p.color||"#bfdbfe"}" onchange="updateCategoryColorAdmin('${p.id}', this.value)" class="w-6 h-6 mr-2 border-0 p-0 cursor-pointer" title="色を変更"><span class="mr-2 font-bold">${p.name}</span><button onclick="renameCategoryAdmin('${p.id}', '${p.name}')" class="text-blue-500 hover:text-blue-700 mr-2 font-bold" title="名称変更">✎</button><button onclick="deleteCategoryAdmin('${p.id}')" class="text-red-500 hover:text-red-700 font-bold" title="削除">×</button></div>`).join("")}
            </div>
            <div class="flex space-x-2 items-center">
                <input type="color" id="admin-new-category-color" value="#bfdbfe" class="w-8 h-8 border p-0 rounded cursor-pointer" title="カテゴリの色">
                <input type="text" id="admin-new-category-name" placeholder="新しいカテゴリ名" class="border p-1 rounded text-sm w-48">
                <button onclick="saveNewCategoryAdmin()" class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm shadow font-bold">追加</button>
            </div>
        </div>
        `,c=`
        <div class="mb-6 p-4 bg-purple-50 border border-purple-200 rounded shadow-sm">
            <h3 class="font-bold text-purple-800 mb-2">出欠グループの管理</h3>
            <div id="admin-group-list" class="flex flex-wrap gap-2 mb-3">
                ${t.length===0?'<span class="text-sm text-gray-500">グループなし</span>':""}
                ${t.map(p=>`<div data-id="${p.id}" draggable="true" class="bg-white border rounded px-2 py-1 flex items-center text-sm w-fit cursor-move select-none hover:shadow-sm"><input type="color" value="${p.color||"#d1fae5"}" onchange="updateGroupColorAdmin('${p.id}', this.value)" class="w-6 h-6 mr-2 border-0 p-0 cursor-pointer" title="色を変更"><span class="mr-2 font-bold">${p.name}</span><button onclick="renameGroupAdmin('${p.id}', '${p.name}')" class="text-blue-500 hover:text-blue-700 mr-2 font-bold" title="名称変更">✎</button><button onclick="deleteGroupAdmin('${p.id}')" class="text-red-500 hover:text-red-700 font-bold" title="削除">×</button></div>`).join("")}
            </div>
            <div class="flex space-x-2 items-center">
                <input type="color" id="admin-new-group-color" value="#d1fae5" class="w-8 h-8 border p-0 rounded cursor-pointer" title="グループの色">
                <input type="text" id="admin-new-group-name" placeholder="新しいグループ名" class="border p-1 rounded text-sm w-48">
                <button onclick="saveNewGroupAdmin()" class="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded text-sm shadow font-bold">追加</button>
            </div>
        </div>
        `,m=`
        <div class="mb-6 p-4 bg-teal-50 border border-teal-200 rounded shadow-sm">
            <h3 class="font-bold text-teal-800 mb-2">場所マスタの管理</h3>
            <div id="admin-location-list" class="flex flex-wrap gap-2 mb-3">
                ${r.length===0?'<span class="text-sm text-gray-500">登録済みの場所はありません</span>':""}
                ${r.map(p=>`
                    <div data-id="${p.id}" draggable="true" class="bg-white border rounded px-2 py-1 flex items-center text-sm w-fit gap-2 cursor-move select-none hover:shadow-sm">
                        <span class="font-bold text-teal-900">${p.name}</span>
                        ${p.url?`<a href="${p.url}" target="_blank" class="text-blue-500 text-xs hover:underline truncate max-w-xs">${p.url}</a>`:""}
                        <button onclick="renameLocationAdmin('${p.id}')" class="text-blue-500 hover:text-blue-700 font-bold ml-2" title="名称変更">✎</button>
                        <button onclick="deleteLocationAdmin('${p.id}')" class="text-red-500 hover:text-red-700 font-bold" title="削除">×</button>
                    </div>
                `).join("")}
            </div>
            <div class="flex flex-wrap gap-2 items-center">
                <input type="text" id="admin-new-location-name" placeholder="場所の名前" class="border p-1 rounded text-sm w-48">
                <input type="text" id="admin-new-location-url" placeholder="URL (任意)" class="border p-1 rounded text-sm w-64">
                <button onclick="saveNewLocationAdmin()" class="bg-teal-600 hover:bg-teal-700 text-white px-3 py-1 rounded text-sm shadow font-bold">追加</button>
            </div>
        </div>
        `;const f=(e||[]).map((p,y)=>{var _;const x=p.email.endsWith("@local.dummy"),v=((_=n.find($=>$.user_email===p.email))==null?void 0:_.group_id)||"",L=t.map($=>`<option value="${$.id}" ${v===$.id?"selected":""}>${$.name}</option>`).join(""),w=`
                <select id="edit-group-${y}" class="border p-1 rounded text-sm w-36 font-semibold text-gray-700 bg-white">
                    <option value="">選択なし</option>
                    ${L}
                </select>
            `,S=(e||[]).filter($=>$.email!==p.email).map($=>`
                <label class="inline-flex items-center text-xs mr-3 mb-1 w-32 truncate" title="${$.email}">
                    <input type="checkbox" name="edit-delegation-${y}" value="${$.email}" ${window.adminDelegations[p.email]&&window.adminDelegations[p.email].includes($.email)?"checked":""} class="mr-1 rounded text-blue-600">
                    <span class="truncate">${$.name||$.email}</span>
                </label>
            `).join(""),E=o==="manual"?`
                <div class="user-drag-handle cursor-grab select-none text-gray-400 hover:text-gray-600 px-2 flex items-center justify-center text-xl font-bold border-r border-gray-100 mr-2" title="ドラッグして並べ替え">
                    ⋮⋮
                </div>
            `:"";return`
            <div class="user-admin-card flex items-stretch p-3 bg-white border rounded shadow-sm mb-2 hover:bg-gray-50 transition" data-email="${p.email}" data-index="${y}" data-old-role="${p.role}">
                ${E}
                <div class="flex-grow flex flex-col">
                    <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-gray-100 pb-2 mb-2">
                        <div class="flex-grow flex flex-col md:flex-row md:items-center gap-2">
                        <input type="text" id="edit-name-${y}" value="${p.name||""}" placeholder="氏名" class="border p-1 rounded text-sm w-32 font-bold">
                        <input type="text" id="edit-email-${y}" value="${Xn(p.email)}" class="border p-1 rounded text-sm w-48 font-bold" ${p.email===Q.email||x?"disabled":""}>
                        <select id="edit-attribute-${y}" class="border p-1 rounded text-sm w-28">
                            <option value="">属性なし</option>
                            ${s.map($=>`<option value="${$.id}" ${p.attribute_id===$.id?"selected":""}>${$.name}</option>`).join("")}
                        </select>
                        <select id="edit-role-${y}" class="border p-1 rounded text-sm" ${p.email===Q.email?"disabled":""}>
                            <option value="user" ${p.role==="user"?"selected":""}>一般ユーザー</option>
                            <option value="leader" ${p.role==="leader"?"selected":""}>リーダー</option>
                            <option value="admin" ${p.role==="admin"?"selected":""}>管理者</option>
                        </select>
                         <div class="flex items-center space-x-3 ml-2 border-l pl-2 flex-wrap gap-y-1">
                            <label class="flex items-center space-x-1 text-xs font-bold text-gray-600"><input type="checkbox" id="edit-use-dispatch-${y}" class="rounded text-blue-600" ${p.can_use_dispatch!==!1?"checked":""}><span>配車可</span></label>
                            <label class="flex items-center space-x-1 text-xs font-bold text-gray-600"><input type="checkbox" id="edit-use-dashboard-${y}" class="rounded text-blue-600" ${p.can_use_dashboard!==!1?"checked":""}><span>成績可</span></label>
                            <label class="flex items-center space-x-1 text-xs font-bold text-gray-600"><input type="checkbox" id="edit-use-attendance-${y}" class="rounded text-blue-600" ${p.can_use_attendance!==!1?"checked":""}><span>出欠可</span></label>
                            <label class="flex items-center space-x-1 text-xs font-bold text-gray-600"><input type="checkbox" id="edit-use-simulator-${y}" class="rounded text-blue-600" ${p.can_use_simulator!==!1?"checked":""}><span>シミュレータ可</span></label>
                            <label class="flex items-center space-x-1 text-xs font-bold text-gray-600"><input type="checkbox" id="edit-use-info-${y}" class="rounded text-teal-600" ${p.can_use_info!==!1?"checked":""}><span>Info閲覧可</span></label>
                            <label class="flex items-center space-x-1 text-xs font-bold text-teal-800"><input type="checkbox" id="edit-manage-info-${y}" class="rounded text-teal-600 edit-manage-info-chk" data-index="${y}" ${p.can_edit_info===!0||p.role==="admin"||p.role==="leader"&&p.can_edit_info!==!1?"checked":""}><span>Info編集可</span></label>
                        </div>
                    </div>
                    <div class="flex items-center space-x-2 shrink-0">
                        ${x?"":`<button onclick="adminChangeUserPassword('${p.email}')" class="text-xs bg-yellow-500 hover:bg-yellow-600 text-white px-2 py-1 rounded shadow">パスワード変更</button>`}
                        ${p.email!==Q.email?`<button onclick="deleteAdminUser('${p.email}')" class="text-xs bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded shadow">削除</button>`:""}
                    </div>
                </div>
                    <div class="flex flex-col md:flex-row md:items-start justify-between gap-2">
                        <div class="flex-grow">
                            <div class="text-xs font-bold text-gray-500 mb-1">所属グループ:</div>
                            <div id="group-container-${y}">${w}</div>
                        </div>
                        <div class="flex-grow mt-2 md:mt-0 border-t md:border-t-0 md:border-l border-gray-200 pt-2 md:pt-0 md:pl-4">
                            <div class="text-xs font-bold text-gray-500 mb-1">代行権限 (他メンバーの出欠を代理で入力できる権限):</div>
                            <details class="text-xs border p-2 bg-gray-50 rounded shadow-inner">
                                <summary class="cursor-pointer text-gray-700 font-bold">代行入力できるメンバーを選択 (複数可)</summary>
                                <div class="flex flex-wrap mt-2 max-h-32 overflow-y-auto border-t border-gray-200 pt-2">${S||'<span class="text-gray-400">他のメンバーがいません</span>'}</div>
                            </details>
                        </div>
                    </div>
                </div>
            </div>
            `}).join("");d.innerHTML=f,mu(),d.querySelectorAll(".edit-manage-info-chk").forEach(p=>{p.addEventListener("change",y=>{if(y.target.checked){const x=y.target.getAttribute("data-index"),v=document.getElementById(`edit-use-info-${x}`);v&&(v.checked=!0)}})});const b=document.getElementById("admin-master-list");b&&(b.innerHTML=l+u+c+m,is("admin-attribute-list","user_attributes",he),is("admin-category-list","event_categories",he),is("admin-group-list","groups",he),is("admin-location-list","event_locations",he));const{data:h}=await T.from("signup_requests").select("*").eq("status","pending").order("created_at",{ascending:!1}),g=document.getElementById("signup-requests-list");!h||h.length===0?g.innerHTML='<p class="text-gray-500 text-sm">現在、承認待ちの申請はありません。</p>':g.innerHTML=h.map(p=>`
                <div class="p-3 bg-white border rounded shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div>
                        <div class="font-bold">${p.parent_name} <span class="text-sm font-normal text-gray-600">様 (選手: ${p.player_name})</span></div>
                        <div class="text-sm text-gray-500">${p.email}</div>
                    </div>
                    <div class="flex space-x-2">
                        <button onclick="approveRequest('${p.id}', '${p.email}')" class="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm font-bold shadow">承認</button>
                        <button onclick="rejectRequest('${p.id}')" class="bg-gray-300 hover:bg-gray-400 text-gray-800 px-3 py-1 rounded text-sm shadow">拒否</button>
                    </div>
                </div>
            `).join("")}finally{W()}}async function uu(){const e=document.querySelectorAll(".user-admin-card");if(e.length!==0&&confirm("全メンバーの設定を一括保存しますか？")){z("全メンバー設定を保存中...");try{const t=[],n=[],a=[];e.forEach(d=>{const l=d.getAttribute("data-email"),u=d.getAttribute("data-index"),c=d.getAttribute("data-old-role"),m=document.getElementById(`edit-email-${u}`),f=document.getElementById(`edit-name-${u}`),b=document.getElementById(`edit-attribute-${u}`),h=document.getElementById(`edit-role-${u}`),g=document.getElementById(`edit-use-dispatch-${u}`),p=document.getElementById(`edit-use-dashboard-${u}`),y=document.getElementById(`edit-use-attendance-${u}`),x=document.getElementById(`edit-use-simulator-${u}`),v=document.getElementById(`edit-use-info-${u}`),L=document.getElementById(`edit-manage-info-${u}`),w=m.disabled?l:Vs(m.value.trim()),S=f.value.trim(),I=b&&b.value||null,E=h.disabled?c:h.value,_=g?g.checked:!0,$=p?p.checked:!0,P=y?y.checked:!0,C=x?x.checked:!0,D=v?v.checked:!0,N=L?L.checked:E==="admin"||E==="leader"&&!0;if(!w)throw new Error("メールアドレスが空のレコードがあります。");a.push(l);const O={email:w,name:S,attribute_id:I,role:E,can_use_dispatch:_,can_use_dashboard:$,can_use_attendance:P,can_use_simulator:C,can_use_info:D,can_edit_info:N};t.push({oldEmail:l,updatePayload:O});const A=document.getElementById(`edit-group-${u}`),k=A?A.value:"";k&&n.push({user_email:w,group_id:k});const B=document.querySelectorAll(`input[name="edit-delegation-${u}"]:checked`),M=Array.from(B).map(q=>q.value);l!==w&&window.adminDelegations[l]&&delete window.adminDelegations[l],window.adminDelegations[w]=M});const s=t.map(async d=>{let l=await T.from("app_users").update(d.updatePayload).eq("email",d.oldEmail);if(l.error&&l.error.message&&l.error.message.includes("can_edit_info")){const u={...d.updatePayload};delete u.can_edit_info,l=await T.from("app_users").update(u).eq("email",d.oldEmail)}return l}),r=await Promise.all(s);for(const d of r)if(d.error)throw d.error;const{error:o}=await T.from("user_groups").delete().in("user_email",a);if(o)throw o;if(n.length>0){const{error:d}=await T.from("user_groups").insert(n);if(d)throw d}const{error:i}=await T.from("master_data").upsert({key:"ATTENDANCE_DELEGATIONS",data:window.adminDelegations});if(i)throw i;await ue("UPDATE_USERS_ALL","全メンバーの設定を一括更新しました"),alert("全メンバーの設定を一括保存しました"),await he()}catch(t){console.error(t),alert("保存中にエラーが発生しました: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{W()}}}window.forceResetPassword=async function(e){if(confirm(`${e} 宛にパスワード再設定メールを送信し、強制的にパスワードをリセットさせますか？`)){z("パスワード再設定メール送信中...");try{const{error:t}=await T.auth.resetPasswordForEmail(e,{redirectTo:window.location.origin});alert(t?"送信失敗: "+t.message:"パスワード再設定メールを送信しました。")}catch(t){console.error(t)}finally{W()}}};window.adminChangeUserPassword=async function(e){const t=Xn(e),n=prompt(`「${t}」の新しいパスワードを入力してください（6文字以上）：`);if(n===null)return;const a=n.trim();if(a.length<6)return alert("パスワードは6文字以上で設定してください。");z("パスワード変更中...");try{const{error:s}=await T.rpc("admin_update_user_password",{user_email:e,new_password:a});if(s)throw new Error(s.message);await ue("ADMIN_CHANGE_PASSWORD",`ユーザー「${e}」のパスワードを変更しました`),alert(`「${t}」のパスワードを正常に変更しました。`)}catch(s){console.error(s),alert(`パスワード変更エラー:
`+s.message+`

※この機能を使用するには、あらかじめSupabaseのSQLエディタで専用のデータベース関数（admin_update_user_password）を設定する必要があります。詳細はマニュアルまたはエージェントのメッセージを参照してください。`)}finally{W()}};window.adminAddUser=async function(){var r,o,i,d;const e=((r=document.getElementById("admin-add-email"))==null?void 0:r.value.trim())||"",t=Vs(e),n=((o=document.getElementById("admin-add-name"))==null?void 0:o.value.trim())||"",a=((i=document.getElementById("admin-add-password"))==null?void 0:i.value.trim())||"",s=((d=document.getElementById("admin-add-role"))==null?void 0:d.value)||"user";if(!e||!n||!a)return alert("ユーザーID（またはメールアドレス）、氏名、仮パスワードは必須入力項目です。");if(a.length<6)return alert("仮パスワードは6文字以上で設定してください。");z("アカウント払い出し中...");try{const l=window.supabase.createClient(wa,Ns,{auth:{persistSession:!1,autoRefreshToken:!1}}),{data:u,error:c}=await l.auth.signUp({email:t,password:a});if(c)throw new Error(`Authアカウント作成失敗: ${c.message}`);const{error:m}=await T.from("app_users").insert([{email:t,name:n,role:s}]);if(m)throw new Error(`データベース登録失敗: ${m.message}`);await ue("ADD_USER_COMPLETED",`アカウント「${t}」を仮パスワード付きで払い出しました`),document.getElementById("admin-add-email").value="",document.getElementById("admin-add-name").value="",document.getElementById("admin-add-password").value="",alert(`アカウントの払い出しが完了しました！

【ユーザー通知内容】
ログインID: ${Xn(t)}
仮パスワード: ${a}

上記情報をLINE等の別手段でユーザーに通知してください。`),await he()}catch(l){console.error(l),alert(`アカウント払い出しエラー:
`+l.message)}finally{W()}};window.adminAddDummyUser=async function(){const e=prompt(`追加する代行専用メンバーの「氏名」を入力してください。
（※ログインはできず、他のメンバーからの代行入力専用アカウントとなります）`);if(!e||e.trim()==="")return;const t=`dummy_${Date.now()}@local.dummy`;z("代行専用メンバー追加処理中...");try{await T.from("app_users").insert([{email:t,name:e.trim(),role:"user"}]),await ue("ADD_DUMMY_USER",`代行専用メンバー「${e.trim()}」を追加しました`),await he()}catch(n){console.error(n),alert("追加エラー: "+(n.message==="Load failed"||n.message==="Failed to fetch"?"通信に失敗しました。":n.message))}finally{W()}};window.deleteAdminUser=async function(e){if(confirm(`${e} のアクセス許可を取り消しますか？`)){z("ユーザー削除処理中...");try{await T.from("app_users").delete().eq("email",e),await ue("DELETE_USER",`ユーザー「${e}」を削除しました`),await he()}catch(t){console.error(t),alert("削除エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{W()}}};window.saveNewCategoryAdmin=async function(){var n;const e=document.getElementById("admin-new-category-name").value.trim(),t=((n=document.getElementById("admin-new-category-color"))==null?void 0:n.value)||"#bfdbfe";if(!e)return alert("カテゴリ名を入力してください");z("カテゴリ追加中...");try{const{error:a}=await T.from("event_categories").insert([{name:e,color:t}]);if(a)throw a;await he()}catch(a){alert("追加エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{W()}};window.deleteCategoryAdmin=async function(e){if(confirm(`このカテゴリを削除しますか？
※既存のイベントに設定されているカテゴリ名には影響しませんが、新規作成・編集時に選択できなくなります。`)){z("カテゴリ削除中...");try{const{error:t}=await T.from("event_categories").delete().eq("id",e);if(t)throw t;await he()}catch(t){alert("削除エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{W()}}};window.renameCategoryAdmin=async function(e,t){const n=prompt("新しいカテゴリ名を入力してください:",t);if(!(!n||n.trim()===""||n===t)){z("カテゴリ名称変更中...");try{const{error:a}=await T.from("event_categories").update({name:n.trim()}).eq("id",e);if(a)throw a;await he()}catch(a){alert("変更エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{W()}}};window.updateCategoryColorAdmin=async function(e,t){z("カテゴリ色変更中...");try{const{error:n}=await T.from("event_categories").update({color:t}).eq("id",e);if(n)throw n;await he()}catch(n){alert("変更エラー: "+(n.message==="Load failed"||n.message==="Failed to fetch"?"通信に失敗しました。":n.message))}finally{W()}};window.updateGroupColorAdmin=async function(e,t){z("グループ色変更中...");try{const{error:n}=await T.from("groups").update({color:t}).eq("id",e);if(n)throw n;await he()}catch(n){alert("色変更エラー: "+(n.message==="Load failed"||n.message==="Failed to fetch"?"通信に失敗しました。":n.message))}finally{W()}};window.saveNewGroupAdmin=async function(){var n;const e=document.getElementById("admin-new-group-name").value.trim(),t=((n=document.getElementById("admin-new-group-color"))==null?void 0:n.value)||"#d1fae5";if(!e)return alert("グループ名を入力してください");z("グループ追加中...");try{const{error:a}=await T.from("groups").insert([{name:e,color:t}]);if(a)throw a;await he()}catch(a){alert("追加エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{W()}};window.deleteGroupAdmin=async function(e){if(confirm(`このグループを削除しますか？
※関連する出欠データやメンバー設定にも影響が出る可能性があります。`)){z("グループ削除中...");try{const{error:t}=await T.from("groups").delete().eq("id",e);if(t)throw t;await he()}catch(t){alert("削除エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{W()}}};window.renameGroupAdmin=async function(e,t){const n=prompt("新しいグループ名を入力してください:",t);if(!(!n||n.trim()===""||n===t)){z("グループ名称変更中...");try{const{error:a}=await T.from("groups").update({name:n.trim()}).eq("id",e);if(a)throw a;await he()}catch(a){alert("変更エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{W()}}};window.saveNewLocationAdmin=async function(){const e=document.getElementById("admin-new-location-name").value.trim(),t=document.getElementById("admin-new-location-url").value.trim();if(!e)return alert("場所名を入力してください");z("場所追加中...");try{const{error:n}=await T.from("event_locations").insert([{name:e,url:t||null}]);if(n)throw n;await he()}catch(n){alert("追加エラー: "+(n.message==="Load failed"||n.message==="Failed to fetch"?"通信に失敗しました。":n.message))}finally{W()}};window.deleteLocationAdmin=async function(e){if(confirm(`この場所をマスタから削除しますか？
※既存の予定データ内の場所テキスト自体は削除されません。`)){z("場所削除中...");try{const{error:t}=await T.from("event_locations").delete().eq("id",e);if(t)throw t;await he()}catch(t){alert("削除エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{W()}}};window.renameLocationAdmin=async function(e){z("場所データ読み込み中...");try{const{data:t,error:n}=await T.from("event_locations").select("*").eq("id",e).single();if(n)throw n;const a=document.getElementById("admin-edit-location-modal");a&&a.remove();const s=t.name||"",r=t.url||"",o=`
        <div id="admin-edit-location-modal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]">
            <div class="bg-white rounded-xl shadow-2xl max-w-md w-full mx-4 p-6 flex flex-col">
                <h3 class="text-lg font-bold text-teal-800 mb-4">場所情報の編集</h3>
                <div class="space-y-4 mb-6">
                    <div>
                        <label class="block text-xs font-bold text-gray-500 mb-1">場所の名前</label>
                        <input type="text" id="edit-location-name" value="${s}" class="w-full border p-2 rounded text-sm focus:ring-teal-500 focus:border-teal-500 text-gray-800">
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-gray-500 mb-1">URL (任意)</label>
                        <input type="text" id="edit-location-url" value="${r}" class="w-full border p-2 rounded text-sm focus:ring-teal-500 focus:border-teal-500 text-gray-800">
                    </div>
                </div>
                <div class="flex justify-end gap-2">
                    <button onclick="document.getElementById('admin-edit-location-modal').remove()" class="px-4 py-2 text-sm font-bold text-gray-500 hover:bg-gray-100 rounded transition">キャンセル</button>
                    <button onclick="saveLocationEditAdmin('${e}')" class="px-4 py-2 text-sm font-bold text-white bg-teal-600 hover:bg-teal-700 rounded shadow transition">保存する</button>
                </div>
            </div>
        </div>
        `;document.body.insertAdjacentHTML("beforeend",o)}catch(t){alert("読み込みエラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{W()}};window.saveLocationEditAdmin=async function(e){const t=document.getElementById("edit-location-name").value.trim(),n=document.getElementById("edit-location-url").value.trim();if(t==="")return alert("場所の名前は必須項目です。");z("場所マスタ更新中...");try{const{error:a}=await T.from("event_locations").update({name:t,url:n||null}).eq("id",e);if(a)throw a;const s=document.getElementById("admin-edit-location-modal");s&&s.remove(),await he()}catch(a){alert("更新エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{W()}};function is(e,t,n){const a=document.getElementById(e);if(!a)return;let s=null;Array.from(a.children).forEach(r=>{r.setAttribute("draggable","true"),r.classList.add("cursor-move","select-none"),r.addEventListener("dragstart",o=>{s=r,o.dataTransfer.effectAllowed="move",r.classList.add("opacity-50")}),r.addEventListener("dragover",o=>{o.preventDefault(),o.dataTransfer.dropEffect="move";const i=o.target.closest('[draggable="true"]');if(i&&i!==s&&i.parentNode===a){const d=i.getBoundingClientRect(),l=(o.clientY-d.top)/(d.bottom-d.top)>.5;a.insertBefore(s,l?i.nextSibling:i)}}),r.addEventListener("dragend",async()=>{r.classList.remove("opacity-50"),s=null;const i=Array.from(a.children).map((d,l)=>{const u=d.dataset.id;return T.from(t).update({sort_order:l}).eq("id",u)});z("順序を保存中...");try{await Promise.all(i),n&&await n()}catch(d){console.error("Sort order save error:",d),alert("順序の保存に失敗しました。")}finally{W()}})})}function mu(){const e=document.getElementById("allowed-users-list");if(!e)return;if((localStorage.getItem("admin_users_sort")||"created_desc")!=="manual"){Array.from(e.children).forEach(a=>{a.removeAttribute("draggable"),a.classList.remove("cursor-move","select-none");const s=a.querySelector(".user-drag-handle");s&&(s.style.display="none")});return}let n=null;Array.from(e.children).forEach(a=>{const s=a.querySelector(".user-drag-handle");s?(s.style.display="flex",s.addEventListener("mousedown",()=>{a.setAttribute("draggable","true")}),s.addEventListener("mouseup",()=>{a.removeAttribute("draggable")})):a.setAttribute("draggable","true"),a.addEventListener("dragstart",r=>{if(a.getAttribute("draggable")!=="true"){r.preventDefault();return}n=a,r.dataTransfer.effectAllowed="move",a.classList.add("opacity-50")}),a.addEventListener("dragover",r=>{r.preventDefault(),r.dataTransfer.dropEffect="move";const o=r.target.closest(".user-admin-card");if(o&&o!==n&&o.parentNode===e){const i=o.getBoundingClientRect(),d=(r.clientY-i.top)/(i.bottom-i.top)>.5;e.insertBefore(n,d?o.nextSibling:o)}}),a.addEventListener("dragend",()=>{a.classList.remove("opacity-50"),a.removeAttribute("draggable"),n=null;const o=Array.from(e.children).map(i=>i.getAttribute("data-email")).filter(Boolean);localStorage.setItem("admin_users_manual_order",JSON.stringify(o))})})}window.saveNewUserAttributeAdmin=async function(){const e=document.getElementById("admin-new-attribute-name").value.trim();if(!e)return alert("属性名を入力してください");z("属性追加中...");try{const{error:t}=await T.from("user_attributes").insert([{name:e}]);if(t)throw t;await he()}catch(t){alert("追加エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{W()}};window.deleteUserAttributeAdmin=async function(e){if(confirm(`この属性を削除しますか？
※ユーザーに設定されている属性は解除されます。`)){z("属性削除中...");try{const{error:t}=await T.from("user_attributes").delete().eq("id",e);if(t)throw t;await he()}catch(t){alert("削除エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{W()}}};window.renameUserAttributeAdmin=async function(e,t){const n=prompt("新しい属性名を入力してください:",t);if(!(!n||n.trim()===""||n===t)){z("属性名称変更中...");try{const{error:a}=await T.from("user_attributes").update({name:n.trim()}).eq("id",e);if(a)throw a;await he()}catch(a){alert("変更エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{W()}}};window.approveRequest=async function(e,t){z("申請承認中...");try{const{data:n}=await T.from("signup_requests").select("parent_name, player_name").eq("id",e).single(),a=n?`${n.parent_name} (${n.player_name})`:"";await T.from("app_users").insert([{email:t,role:"user",name:a}]),await T.from("signup_requests").update({status:"approved"}).eq("id",e);try{const{error:s}=await T.auth.resetPasswordForEmail(t,{redirectTo:window.location.origin});s&&(console.warn("Auto password reset email failed (rate limit):",s.message),alert(`メンバー承認は完了しました！

※ただし、Supabaseのメール送信制限（レートリミット等）により、パスワード設定案内メールの自動送信に失敗しました（エラー: `+s.message+`）。

お手数ですが、ログイン画面の『パスワードを忘れた場合』からユーザー自身で再設定を行っていただくよう案内するか、時間をおいてメンバーリストの『PWリセット送信』から再送信してください。`))}catch(s){console.error("Auto password reset email exception:",s)}await he()}catch(n){console.error(n),alert("承認エラー: "+(n.message==="Load failed"||n.message==="Failed to fetch"?"通信に失敗しました。":n.message))}finally{W()}};window.rejectRequest=async function(e){if(confirm("この申請を拒否しますか？")){z("申請拒否中...");try{await T.from("signup_requests").update({status:"rejected"}).eq("id",e),await he()}catch(t){console.error(t),alert("拒否エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{W()}}};const se={initMasterData:async()=>Oe(async()=>{const{data:e,error:t}=await T.from("master_data").select("*");if(t)throw t;if(_e=[],Se=[],e){const n=e.find(s=>s.key==="FAMILIES"),a=e.find(s=>s.key==="CARS");n&&(_e=n.data||[]),a&&(Se=a.data||[])}},"マスターデータ初期化中..."),getAllFamilies:async()=>_e,getFamily:async e=>_e.find(t=>t.familyName===e),addFamily:e=>{_e.push(e)},updateFamily:e=>{const t=_e.findIndex(n=>n.familyName===e.familyName);t>-1&&(_e[t]=e)},deleteFamily:e=>{_e=_e.filter(t=>t.familyName!==e)},bulkAddFamilies:e=>{_e=e},getAllCars:async()=>Se,getCar:async e=>Se.find(t=>t.id===e),addCar:e=>{Se.push(e)},updateCar:e=>{const t=Se.findIndex(n=>n.id===e.id);t>-1&&(Se[t]=e)},deleteCar:e=>{Se=Se.filter(t=>t.id!==e)},bulkAddCars:e=>{Se=e},syncMaster:async()=>Oe(async()=>{const{error:e}=await T.from("master_data").upsert([{key:"FAMILIES",data:_e},{key:"CARS",data:Se}]);if(e)throw e;await ue("UPDATE_MASTER","初期データ(または強制)のマスター保存を実行しました")},"マスターデータ同期中..."),saveState:async(e,t)=>Oe(async()=>{const n=Date.now().toString(),{error:a}=await T.from("states").insert({id:n,name:t,created_at:Date.now(),state_data:e});if(a)throw a;return await ue("SAVE_DISPATCH",`配車データ「${t}」を保存しました`),!0},"配車状態を保存中..."),getAllSavedStates:async()=>Oe(async()=>{const{data:e,error:t}=await T.from("states").select("*").order("created_at",{ascending:!1});if(t)throw t;return e.map(n=>({id:n.id,name:n.name,timestamp:n.created_at,state:n.state_data}))},"配車状態一覧を取得中..."),getState:async e=>Oe(async()=>{const{data:t,error:n}=await T.from("states").select("*").eq("id",e).single();if(n)throw n;return t?{id:t.id,name:t.name,timestamp:t.created_at,state:t.state_data}:null},"配車状態を取得中..."),deleteState:async e=>Oe(async()=>{const{error:t}=await T.from("states").delete().eq("id",e);if(t)throw t;return await ue("DELETE_DISPATCH",`配車データ(ID:${e})を削除しました`),!0},"配車状態を削除中..."),saveParking:async(e,t)=>Oe(async()=>{const n="p"+Date.now()+Math.floor(Math.random()*1e3),{error:a}=await T.from("parkings").insert({id:n,name:t,created_at:Date.now(),parking_data:e});if(a)throw a;return await ue("SAVE_PARKING",`駐車場データ「${t}」を保存しました`),!0},"駐車場データを保存中..."),getAllSavedParking:async()=>Oe(async()=>{const{data:e,error:t}=await T.from("parkings").select("*").order("created_at",{ascending:!1});if(t)throw t;return e.map(n=>({id:n.id,name:n.name,timestamp:n.created_at,parking:n.parking_data}))},"駐車場データ一覧を取得中..."),getParking:async e=>Oe(async()=>{const{data:t,error:n}=await T.from("parkings").select("*").eq("id",e).single();if(n)throw n;return t?{id:t.id,name:t.name,timestamp:t.created_at,parking:t.parking_data}:null},"駐車場データを取得中..."),updateParking:async e=>Oe(async()=>{const{error:t}=await T.from("parkings").update({name:e.name,parking_data:e.parking}).eq("id",e.id);if(t)throw t;return!0},"駐車場データを更新中..."),deleteParking:async e=>Oe(async()=>{const{error:t}=await T.from("parkings").delete().eq("id",e);if(t)throw t;return await ue("DELETE_PARKING",`駐車場データ(ID:${e})を削除しました`),!0},"駐車場データを削除中..."),addParkingMaster:(e,t)=>{xt.push({id:"p"+Date.now()+Math.floor(Math.random()*1e3),name:t,timestamp:Date.now(),parking:e,isNew:!0})},updateParkingMaster:e=>{const t=xt.findIndex(n=>n.id===e.id);t>-1&&(xt[t]=e,xt[t].isModified=!0)},deleteParkingMaster:e=>{const t=xt.find(n=>n.id===e);t&&!t.isNew&&Fa.add(e),xt=xt.filter(n=>n.id!==e)},syncAllMaster:async()=>Oe(async()=>{const{error:e}=await T.from("master_data").upsert([{key:"FAMILIES",data:_e},{key:"CARS",data:Se}]);if(e)throw e;for(const t of Fa)await T.from("parkings").delete().eq("id",t);Fa.clear();for(const t of xt)if(t.isNew||t.isModified){const{error:n}=await T.from("parkings").upsert({id:t.id,name:t.name,created_at:t.timestamp,parking_data:t.parking});if(n)throw n;t.isNew=!1,t.isModified=!1}await ue("UPDATE_MASTER","マスターデータ(家族・車・駐車場)を一括保存しました")},"マスターデータ一括同期中..."),clearDatabase:async()=>Oe(async()=>{_e=[],Se=[],await T.from("master_data").delete().neq("key",""),await T.from("states").delete().neq("id",""),await T.from("parkings").delete().neq("id",""),await ue("CLEAR_DB","データベースの全リセットを実行しました")},"データベース初期化中...")},pu=[{familyName:"山田家",order:1,members:[{id:"p1",name:"太郎",type:"選手",isFlagTarget:!0,data:{grade:"5年",school:"A小",other:"",memo:""}},{id:"p2",name:"山田父",type:"保護者",data:{memo:""}}]},{familyName:"佐藤家",order:2,members:[{id:"p3",name:"次郎",type:"選手",isFlagTarget:!0,data:{grade:"5年",school:"B小",other:"",memo:""}},{id:"p4",name:"佐藤母",type:"保護者",data:{memo:""}}]},{familyName:"スタッフ・個人",order:99,members:[{id:"p99",name:"監督",type:"その他",data:{memo:""}}]}],fu=[{id:"c1",name:"山田カー",familyName:"山田家",baseCapacity:6,order:1},{id:"c2",name:"佐藤カー",familyName:"佐藤家",baseCapacity:5,order:2}];let Nn=[],Ps=[],Ws=[],Mn=new Set,Pn=new Set,hn=new Map,Ln=new Set,Ht=new Set,Wt=new Map,Pe={groundName:"",designated:{name:"",limit:0,memo:""},other:{name:"",memo:""}},nt={date:"",name:"",timeline:"",notes:""},ce=[],on={car:null,seat:null},or=null,ir=null;const Tr=3,et=document.getElementById("nav-dispatch"),tt=document.getElementById("nav-master"),sa=document.getElementById("view-dispatch"),ra=document.getElementById("view-master"),Lt=document.getElementById("participant-list"),Un=document.getElementById("car-list"),Gn=document.getElementById("exclusion-list"),dr=document.getElementById("results");document.getElementById("text-output");const Ft=document.getElementById("family-list"),cn=document.getElementById("car-list-master"),En=document.getElementById("parking-list-master");function Ro(){const e=document.getElementById("results-section"),t=document.getElementById("main-content");t&&(t.style.display="grid",t.style.gap="1.5rem",window.innerWidth>=768?(t.style.gridTemplateColumns=`repeat(${Tr}, minmax(0, 1fr))`,e&&(e.style.gridColumn=`span ${Tr}`)):(t.style.gridTemplateColumns="repeat(1, minmax(0, 1fr))",e&&(e.style.gridColumn="auto")))}async function Oo(){Nn=await se.getAllFamilies(),Ps=await se.getAllCars(),Ws=Nn.flatMap(e=>e.members),Fi(),zs(),Js(),ts(),await to(),await no()}async function gu(){xt=await se.getAllSavedParking()||[],Fa.clear(),Vn(),_a(),Ks()}async function Wa(){const e=document.getElementById("btn-load-logs");if(e&&!document.getElementById("btn-download-logs-csv")){const s=document.createElement("button");s.id="btn-download-logs-csv",s.className="ml-2 bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm font-bold shadow",s.textContent="CSVダウンロード",s.onclick=bu,e.parentNode.insertBefore(s,e.nextSibling)}try{const s=new Date;s.setMonth(s.getMonth()-6),await T.from("action_logs").delete().lt("created_at",s.toISOString())}catch(s){console.error("Log rotation error:",s)}e&&(e.textContent="読込中...");const{data:t,error:n}=await T.from("action_logs").select("*").order("created_at",{ascending:!1}).limit(50);if(e&&(e.textContent="最新を読み込み"),n){console.error("Failed to load logs:",n);return}const a=document.getElementById("log-list");if(a){if(!t||t.length===0){a.innerHTML='<p class="text-gray-500 text-center py-4">ログはありません</p>';return}a.innerHTML=t.map(s=>`
        <div class="border-b border-gray-100 py-2 flex flex-col md:flex-row md:items-center">
            <span class="font-mono text-gray-500 text-xs w-32 shrink-0">${new Date(s.created_at).toLocaleString("ja-JP",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit"})}</span>
            <span class="text-blue-600 font-semibold text-xs w-28 shrink-0">${s.action_type}</span>
            <span class="flex-grow text-gray-700 truncate pr-2" title="${s.details}">${s.details}</span>
            <span class="text-gray-400 text-xs text-right w-40 shrink-0 truncate" title="${s.user_email}">${s.user_email}</span>
        </div>
        `).join("")}}async function bu(){z("ログ取得中...");try{const{data:e,error:t}=await T.from("action_logs").select("*").order("created_at",{ascending:!1}).limit(1e4);if(t)throw t;if(!e||e.length===0)return alert("ログデータがありません");const n=[["日時","アクション","ユーザー","詳細"]];e.forEach(i=>{const d=new Date(i.created_at).toLocaleString("ja-JP"),l=u=>`"${String(u||"").replace(/"/g,'""')}"`;n.push([l(d),l(i.action_type),l(i.user_email),l(i.details)])});const a=new Uint8Array([239,187,191]),s=new Blob([a,n.map(i=>i.join(",")).join(`
`)],{type:"text/csv;charset=utf-8;"}),r=URL.createObjectURL(s),o=document.createElement("a");o.href=r,o.download=`action_logs_${new Date().toISOString().split("T")[0]}.csv`,o.click(),URL.revokeObjectURL(r)}catch(e){console.error(e),alert("CSVの作成に失敗しました: "+e.message)}finally{W()}}function hu(){var e,t,n,a,s,r,o,i,d,l,u,c,m,f,b;Lt==null||Lt.addEventListener("change",xu),Lt==null||Lt.addEventListener("input",vu),Lt==null||Lt.addEventListener("click",yu),Un==null||Un.addEventListener("change",wu),Gn==null||Gn.addEventListener("change",Eu),(e=document.getElementById("assign-button"))==null||e.addEventListener("click",_u),(t=document.getElementById("dispatch-message-close"))==null||t.addEventListener("click",ao),dr==null||dr.addEventListener("change",Iu),(n=document.getElementById("export-state-button"))==null||n.addEventListener("click",Lu),(a=document.getElementById("import-state-input"))==null||a.addEventListener("change",Bu),(s=document.getElementById("show-text-output-button"))==null||s.addEventListener("click",()=>{var h;(h=document.getElementById("text-output-container"))==null||h.classList.toggle("hidden"),ns()}),(r=document.getElementById("copy-text-output-button"))==null||r.addEventListener("click",Su),(o=document.getElementById("toggle-details-button"))==null||o.addEventListener("click",ku),(i=document.getElementById("save-state-db-button"))==null||i.addEventListener("click",Au),(d=document.getElementById("load-state-db-button"))==null||d.addEventListener("click",Tu),(l=document.getElementById("delete-state-db-button"))==null||l.addEventListener("click",Du),(u=document.getElementById("save-parking-db-button"))==null||u.addEventListener("click",Cu),(c=document.getElementById("load-parking-db-button"))==null||c.addEventListener("click",Nu),(m=document.getElementById("delete-parking-db-button"))==null||m.addEventListener("click",Mu),(f=document.getElementById("clear-db-button"))==null||f.addEventListener("click",Pu),(b=document.getElementById("btn-clear-inputs"))==null||b.addEventListener("click",window.clearCurrentInputs)}function Fi(){Wt.clear(),Nn.forEach(e=>{e.members.forEach(t=>{const n={grade:"",school:"",other:"",memo:"",...t.data||{}};t.isFlagTarget||(n.grade="",n.school="",n.other=""),Wt.set(t.id,n)})})}function zs(){if(Lt){if(Lt.innerHTML="",Nn.length===0)return Lt.innerHTML='<p class="text-gray-500">データなし</p>';Nn.forEach(e=>{const t=document.createElement("details");t.className="bg-gray-50 rounded border",t.open=!0;const n=document.createElement("summary");n.className="p-3 cursor-pointer select-none flex justify-between items-center",n.innerHTML=`<span class="font-semibold">${e.familyName}</span><div class="space-x-1"><button data-family-id="${e.familyName}" data-check-action="check" class="text-xs bg-blue-500 hover:bg-blue-600 text-white py-1 px-2 rounded">全員参加</button><button data-family-id="${e.familyName}" data-check-action="uncheck" class="text-xs bg-gray-400 hover:bg-gray-500 text-white py-1 px-2 rounded">全員不参加</button></div>`;const a=document.createElement("div");a.className="p-3 border-t border-gray-200 space-y-3",e.members.forEach(s=>{const r=Mn.has(s.id),o=Wt.get(s.id)||{grade:"",school:"",other:"",memo:""};let i=s.isFlagTarget?`<input type="text" data-id="${s.id}" data-type="grade" value="${o.grade}" placeholder="学年" class="w-full text-sm p-1 border rounded" ${r?"":"disabled"}>
                 <input type="text" data-id="${s.id}" data-type="school" value="${o.school}" placeholder="学校" class="w-full text-sm p-1 border rounded" ${r?"":"disabled"}>
                 <input type="text" data-id="${s.id}" data-type="other" value="${o.other}" placeholder="その他" class="w-full text-sm p-1 border rounded" ${r?"":"disabled"}>
                 <input type="text" data-id="${s.id}" data-type="memo" value="${o.memo}" placeholder="備考" class="w-full text-sm p-1 border rounded" ${r?"":"disabled"}>`:`<div class="col-span-3"></div><input type="text" data-id="${s.id}" data-type="memo" value="${o.memo}" placeholder="備考" class="w-full text-sm p-1 border rounded" ${r?"":"disabled"}`;a.innerHTML+=`<div class="ml-4"><div class="flex items-center"><input type="checkbox" id="p-${s.id}" data-id="${s.id}" data-action="select-participant" class="mr-3 rounded border-gray-300 text-blue-600" ${r?"checked":""}><label for="p-${s.id}">${s.name} (${s.type})</label></div><div id="data-inputs-${s.id}" class="ml-8 mt-1.5 grid grid-cols-4 gap-2 ${r?"":"opacity-50"}">${i}</div></div>`}),t.appendChild(n),t.appendChild(a),Lt.appendChild(t)})}}function yu(e){const t=e.target.closest("button[data-check-action]");if(!t)return;e.preventDefault();const n=t.dataset.checkAction==="check",a=Nn.find(s=>s.familyName===t.dataset.familyId);a&&a.members.forEach(s=>{const r=document.getElementById(`p-${s.id}`);r&&r.checked!==n&&(r.checked=n,r.dispatchEvent(new Event("change",{bubbles:!0})))})}function Js(){if(Un){if(Un.innerHTML="",Ps.length===0)return Un.innerHTML='<p class="text-gray-500">データなし</p>';Ps.forEach(e=>{const t=Nn.find(i=>i.familyName===e.familyName),n=(t?t.members:Ws).filter(i=>i.type!=="選手"&&i.type!=="兄弟"),a=Pn.has(e.id);let s="";if(t){const i=n.find(l=>l.type==="保護者"&&(l.name.includes("父")||l.name.includes("監督"))),d=n.find(l=>l.type==="保護者"&&l.name.includes("母"));s=i?i.id:d?d.id:""}const r=hn.get(e.id)||s;s&&!hn.has(e.id)&&hn.set(e.id,s);const o=Ln.has(e.id);Un.innerHTML+=`<div class="bg-gray-50 rounded border p-3" data-car-id="${e.id}">
            <div class="flex items-center"><input type="checkbox" id="c-${e.id}" data-id="${e.id}" data-action="select-car" class="mr-3 rounded text-blue-600" ${a?"checked":""}><label for="c-${e.id}" class="font-semibold">${e.name} (定員${e.baseCapacity}名)</label></div>
            <div id="car-options-${e.id}" class="ml-8 mt-3 space-y-3 ${a?"":"hidden"}">
                <select id="driver-${e.id}" data-action="select-driver" class="w-full p-2 border rounded text-sm"><option value="">ドライバー選択...</option>${n.map(i=>`<option value="${i.id}" ${r===i.id?"selected":""}>${i.name}</option>`).join("")}</select>
                <label class="flex items-center"><input type="checkbox" data-action="select-luggage" class="mr-2" ${o?"checked":""}>荷物あり(2名制限)</label>
            </div></div>`})}}function ts(){if(!Gn)return;Gn.innerHTML="";const e=Ws.filter(t=>Mn.has(t.id));if(e.length===0)return Gn.innerHTML='<p class="text-gray-500 text-sm">参加者を選択してください</p>';e.forEach(t=>{Gn.innerHTML+=`<div class="flex items-center"><input type="checkbox" id="ex-${t.id}" data-id="${t.id}" data-action="exclude-participant" class="mr-3" ${Ht.has(t.id)?"checked":""}><label for="ex-${t.id}">${t.name} (${t.type})</label></div>`})}function xu(e){const t=e.target;if(t.dataset.action==="select-participant"){const n=t.dataset.id,a=document.getElementById(`data-inputs-${n}`);t.checked?(Mn.add(n),a&&(a.classList.remove("opacity-50"),a.querySelectorAll("input").forEach(s=>s.disabled=!1))):(Mn.delete(n),Ht.delete(n),a&&(a.classList.add("opacity-50"),a.querySelectorAll("input").forEach(s=>s.disabled=!0))),ts()}}function vu(e){const t=e.target;if(t.dataset.type){const n=Wt.get(t.dataset.id);n[t.dataset.type]=t.value,Wt.set(t.dataset.id,n)}}function wu(e){var a;const t=e.target,n=(a=t.closest("[data-car-id]"))==null?void 0:a.dataset.carId;n&&(t.dataset.action==="select-car"?t.checked?(Pn.add(n),document.getElementById(`car-options-${n}`).classList.remove("hidden")):(Pn.delete(n),Ln.delete(n),document.getElementById(`car-options-${n}`).classList.add("hidden")):t.dataset.action==="select-driver"?t.value?hn.set(n,t.value):hn.delete(n):t.dataset.action==="select-luggage"&&(t.checked?Ln.add(n):Ln.delete(n)))}function Eu(e){const t=e.target;t.dataset.action==="exclude-participant"&&(t.checked?Ht.add(t.dataset.id):Ht.delete(t.dataset.id))}function _u(){var h,g,p,y,x,v,L,w,S,I;if(Pn.size===0)return St("車を選択してください","error");nt={date:((h=document.getElementById("event-date"))==null?void 0:h.value)||"",name:((g=document.getElementById("event-name"))==null?void 0:g.value)||"",timeline:((p=document.getElementById("event-timeline"))==null?void 0:p.value)||"",notes:((y=document.getElementById("event-notes"))==null?void 0:y.value)||""},Pe={groundName:((x=document.getElementById("ground-name"))==null?void 0:x.value)||"",designated:{name:((v=document.getElementById("parking-designated-name"))==null?void 0:v.value)||"指定駐車場",limit:parseInt((L=document.getElementById("parking-designated-limit"))==null?void 0:L.value)||999,memo:((w=document.getElementById("parking-designated-memo"))==null?void 0:w.value)||""},other:{name:((S=document.getElementById("parking-other-name"))==null?void 0:S.value)||"指定以外",memo:((I=document.getElementById("parking-other-memo"))==null?void 0:I.value)||""}};let e=!1;if(ce&&ce.length>0&&ce.some(E=>E.id!=="excluded-car")){if(confirm(`すでに配車結果が存在します。
現在の配車状態を【維持】して、追加・変更分のみを反映しますか？
（「キャンセル」を選ぶと、全てリセットして最初からやり直すか確認します）`))e=!0;else if(!confirm(`現在の状態を【全てリセット】して、最初から割り当てをやり直しますか？
（キャンセルを選ぶと処理を中断します）`))return}let t=[],n=new Map,a=[];const s=Ws.filter(E=>Mn.has(E.id)).map(E=>{const _=Nn.find(P=>P.members.some(C=>C.id===E.id)),$=Wt.get(E.id)||{};return{...E,grade:$.grade,school:$.school,other:$.other,memo:$.memo,familyName:_?_.familyName:null}});if(Pn.forEach(E=>{const _=hn.get(E),$=Ps.find(D=>D.id===E);if(!$)return;if(!_)return t.push(`${$.name}のドライバー未選択`);const P=s.find(D=>D.id===_);if(!P)return t.push(`${$.name}のドライバーが参加者にいません`);n.set(E,P);const C=Ln.has(E);a.push({id:E,name:$.name,familyName:$.familyName,baseCapacity:C?2:$.baseCapacity,driverId:_,capacity:C?1:$.baseCapacity-1,hasLuggage:C})}),t.length>0)return St(t.join("<br>"),"error");const r=new Set(Array.from(n.values()).map(E=>E.id));let o=s.filter(E=>Ht.has(E.id)&&!r.has(E.id)),i=[];e?a.forEach(E=>{let _=ce.find(P=>P.id===E.id),$=[];_&&($=_.members.filter(P=>{if(!P)return!1;let C=s.some(O=>O.id===P.id),D=Ht.has(P.id),N=r.has(P.id);return C&&!D&&!N}),$.length>E.capacity&&($=$.slice(0,E.capacity))),i.push({...E,driver:n.get(E.id),members:$})}):i=a.map(E=>({...E,driver:n.get(E.id),members:[]}));let d=new Set(r);i.forEach(E=>E.members.forEach(_=>{_&&d.add(_.id)}));let l=s.filter(E=>!d.has(E.id)&&!Ht.has(E.id));i.reduce((E,_)=>E+_.capacity,0),i.reduce((E,_)=>E+_.members.length,0);let u=[...l];const c={保護者:1,兄弟:2,選手:3,その他:4};i.forEach(E=>{E.driver&&E.familyName&&u.filter($=>$.familyName===E.familyName).sort(($,P)=>(c[$.type]||9)-(c[P.type]||9)).forEach($=>{E.members.length<E.capacity&&(E.members.push($),u=u.filter(P=>P.id!==$.id))})}),u.sort((E,_)=>E.isFlagTarget===_.isFlagTarget?Math.random()-.5:E.isFlagTarget?-1:1).forEach(E=>{let _=[],$=0;if(i.forEach(P=>{if(P.members.length>=P.capacity)return;let C=P.members.filter(D=>D).reduce((D,N)=>D+(N.isFlagTarget&&E.isFlagTarget?(E.grade===N.grade?1:0)+(E.school===N.school?1:0):0),0);C>$?($=C,_=[P]):C===$&&_.push(P)}),_.length>0)_[Math.floor(Math.random()*_.length)].members.push(E);else{let P=i.filter(C=>C.members.length<C.capacity);P.length>0&&P[0].members.push(E)}}),i.forEach(E=>{for(E.members=E.members.filter(_=>_);E.members.length<E.capacity;)E.members.push(null)}),e?i.sort((E,_)=>{let $=ce.findIndex(C=>C.id===E.id),P=ce.findIndex(C=>C.id===_.id);return $!==-1&&P!==-1?$-P:$!==-1?-1:P!==-1?1:_.members.filter(C=>C&&C.type==="選手").length-E.members.filter(C=>C&&C.type==="選手").length}):i.sort((E,_)=>_.members.filter($=>$&&$.type==="選手").length-E.members.filter($=>$&&$.type==="選手").length);let m=0;i.forEach(E=>{if(e){let _=ce.find($=>$.id===E.id);_?(E.assignedParking=_.assignedParking,E.assignedParking==="designated"&&m++):m<Pe.designated.limit?(E.assignedParking="designated",m++):E.assignedParking="other"}else m<Pe.designated.limit?(E.assignedParking="designated",m++):E.assignedParking="other"});const f=new Set(r);i.forEach(E=>{E.members.forEach(_=>{_&&f.add(_.id)})}),s.filter(E=>!f.has(E.id)&&!Ht.has(E.id)).forEach(E=>{o.some(_=>_.id===E.id)||o.push(E)}),i.push({id:"excluded-car",name:"別便",capacity:999,baseCapacity:999,driver:null,members:o,hasLuggage:!1,assignedParking:"excluded"}),ce=i,Ys(),ns()}function Ys(){const e=document.getElementById("results");if(!e)return;if(e.innerHTML="",on={car:null,seat:null},ce.length===0){e.innerHTML='<p class="text-gray-500 bg-white p-4 rounded shadow">結果なし</p>',Fo();return}(nt.name||nt.date)&&(e.innerHTML+=`<h2 class="text-2xl font-bold mb-2">${nt.date} ${nt.name} ${Pe.groundName?`@${Pe.groundName}`:""}</h2>`);const t=ce.filter(r=>r.assignedParking==="designated"),n=ce.filter(r=>r.assignedParking==="other"),a=ce.filter(r=>r.id==="excluded-car"),s=(r,o,i)=>`<div class="bg-white rounded shadow p-4"><h3 class="font-bold text-lg mb-2">◆${o.name||"別便"} ${r==="designated"&&o.limit<999?`(${o.limit}台)`:""}</h3><p class="text-sm text-gray-600 mb-4 whitespace-pre-line">${o.memo}</p><div class="grid grid-cols-1 md:grid-cols-3 gap-4">${i.map($u).join("")}</div></div>`;e.innerHTML+=s("designated",Pe.designated,t),e.innerHTML+=s("other",Pe.other,n),a[0].members.length>0&&(e.innerHTML+=s("excluded",{name:"別便",memo:""},a)),Fo()}function $u(e){var r,o;`${e.id}`;let t="",n="",a="";const s=`swap-car-${e.id}`;if(e.id==="excluded-car"){t=`<div class="p-4 border-b bg-gray-100 flex-shrink-0"><h4 class="font-bold text-lg text-gray-700">合計: ${e.members.length}名</h4></div>`,a=e.members.map((d,l)=>{var f;if(!d)return"";const u=(((f=Wt.get(d.id))==null?void 0:f.memo)||"").trim(),c=d.isFlagTarget&&(d.grade||d.school||d.other)?[d.grade,d.school,d.other].filter(Boolean).join(" "):"",m=`seat-${e.id}-${d.id}`;return`<li class="p-2 bg-gray-100 rounded shadow-sm flex items-center justify-between">
                        <div class="flex items-center min-w-0">
                            <input type="checkbox" id="${m}" data-swap-type="seat" data-car-id="${e.id}" data-participant-id="${d.id}" data-is-driver="false" data-slot-index="${l}" class="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                            <label for="${m}" class="flex flex-col min-w-0">
                                <span class="break-words">${d.name} (${d.type})</span>
                                ${u?`<span class="text-xs text-gray-500 break-words">[${u}]</span>`:""}
                            </label>
                        </div>
                        <span class="text-xs text-gray-400 ml-2 flex-shrink-0">${c}</span>
                    </li>`}).join("");const i="seat-excluded-car-empty";a+=`<li class="p-2 bg-gray-50 rounded shadow-sm flex items-center">
                            <input type="checkbox" id="${i}" data-swap-type="seat" data-car-id="${e.id}" data-participant-id="empty" data-is-driver="false" data-slot-index="-1" class="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                            <label for="${i}" class="text-gray-400 italic">-- 別便へ移動 --</label>
                        </li>`}else{const i=(e.driver?1:0)+e.members.filter(g=>g!==null).length,d=e.baseCapacity-i,l=e.capacity-e.members.filter(g=>g!==null).length,u=e.hasLuggage?" (荷物あり)":"";t=`
            <div class="p-4 border-b flex-shrink-0 flex items-center car-header">
                <input type="checkbox" id="${s}" data-swap-type="car" data-car-id="${e.id}" class="mr-3 rounded border-gray-400 text-green-600 focus:ring-green-500">
                <div>
                    <h4 class="font-bold text-lg"><label for="${s}">${e.name} ${u}</label></h4>
                    <p class="text-sm font-medium ${l<0?"text-red-600":"text-blue-600"}">
                    総定員 ${e.baseCapacity}名 (空き ${d}名)
                    </p>
                </div>
            </div>`;const c=e.driver,m=c?c.id:"empty",f=c?`[D] ${c.name} (${c.type})`:"ドライバー空席",b=c&&(((r=Wt.get(c.id))==null?void 0:r.memo)||"").trim(),h=`seat-${e.id}-driver`;n=`
        <div id="driver-dropzone-${e.id}" class="p-4 border-b driver-dropzone flex-shrink-0">
            <li class="p-2 ${c?"bg-blue-100":"bg-red-50"} rounded shadow-sm flex items-center">
                 <input type="checkbox" id="${h}" data-swap-type="seat" data-car-id="${e.id}" data-participant-id="${m}" data-is-driver="true" data-slot-index="-1" class="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                 <label for="${h}" class="flex flex-col min-w-0 ${c?"text-blue-800":"text-red-700"}">
                    <span class="font-semibold break-words">${f}</span>
                    ${b?`<span class="text-xs ${c?"text-blue-600":"text-red-600"} ml-2 break-words">[${b}]</span>`:""}
                 </label>
            </li>
        </div>`;for(let g=0;g<e.capacity;g++){const p=e.members[g];if(p){const y=(((o=Wt.get(p.id))==null?void 0:o.memo)||"").trim(),x=p.isFlagTarget&&(p.grade||p.school||p.other)?[p.grade,p.school,p.other].filter(Boolean).join(" "):"",v=`seat-${e.id}-${p.id}`;a+=`<li class="p-2 bg-gray-100 rounded shadow-sm flex items-center justify-between">
                                    <div class="flex items-center min-w-0">
                                        <input type="checkbox" id="${v}" data-swap-type="seat" data-car-id="${e.id}" data-participant-id="${p.id}" data-is-driver="false" data-slot-index="${g}" class="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                                        <label for="${v}" class="flex flex-col min-w-0">
                                            <span class="break-words">${p.name} (${p.type})</span>
                                            ${y?`<span class="text-xs text-gray-500 break-words">[${y}]</span>`:""}
                                        </label>
                                    </div>
                                    <span class="text-xs text-gray-400 ml-2 flex-shrink-0">${x}</span>
                                </li>`}else{const y=`seat-${e.id}-empty-${g}`;a+=`<li class="p-2 bg-gray-50 rounded shadow-sm flex items-center">
                                    <input type="checkbox" id="${y}" data-swap-type="seat" data-car-id="${e.id}" data-participant-id="empty" data-is-driver="false" data-slot-index="${g}" class="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                                    <label for="${y}" class="text-gray-400 italic">-- 空席 --</label>
                                </li>`}}}return`<div class="bg-white border rounded-lg shadow-md car-dropzone flex flex-col">${t}${n}<ul id="members-dropzone-${e.id}" class="p-4 space-y-2 min-h-[50px] members-dropzone flex-grow overflow-y-auto">${a}</ul></div>`}function Iu(e){const t=e.target;if(t.type!=="checkbox"||!t.dataset.swapType)return;const n=t.dataset.swapType;if(on[n]&&on[n].el===t){on[n]=null,t.closest("div").classList.remove("swap-selected");return}const a={carId:t.dataset.carId,pid:t.dataset.participantId,isD:t.dataset.isDriver==="true",idx:parseInt(t.dataset.slotIndex),el:t};if(t.closest("div").classList.add("swap-selected"),n==="car"&&on.seat||n==="seat"&&on.car)return t.checked=!1,St("車と席の混在不可","error");if(!on[n]){on[n]=a;return}const s=on[n],r=a;if(n==="car"){const o=ce.find(d=>d.id===s.carId),i=ce.find(d=>d.id===r.carId);if(o&&i)if(o.assignedParking===i.assignedParking){const d=ce.indexOf(o),l=ce.indexOf(i);d>-1&&l>-1&&([ce[d],ce[l]]=[ce[l],ce[d]])}else{const d=o.assignedParking;o.assignedParking=i.assignedParking,i.assignedParking=d}}else{const o=ce.find(u=>u.id===s.carId),i=ce.find(u=>u.id===r.carId),d=s.pid==="empty"?null:s.isD?o.driver:o.members[s.idx],l=r.pid==="empty"?null:r.isD?i.driver:i.members[r.idx];s.isD?o.driver=l:o.id!=="excluded-car"?o.members[s.idx]=l:(o.members=o.members.filter(u=>u&&u.id!==(d==null?void 0:d.id)),l&&o.members.push(l)),r.isD?i.driver=d:i.id!=="excluded-car"?i.members[r.idx]=d:(i.members=i.members.filter(u=>u&&u.id!==(l==null?void 0:l.id)),d&&i.members.push(d)),[o,i].forEach(u=>{if(u.id!=="excluded-car")for(u.members=u.members.filter(c=>c);u.members.length<u.capacity;)u.members.push(null);else u.members=u.members.filter(c=>c)})}Ys(),ns()}function ns(){const e=document.getElementById("text-output");if(!e)return;if(ce.length===0){e.value="";return}const t=Pe.groundName?`@${Pe.groundName}`:"";let n=[`${nt.date} ${nt.name}${t}
`];nt.timeline&&n.push(nt.timeline+`
`);const a=o=>`${o.name.replace(/の車|家の車/g,"カー")} (${o.driver?o.driver.name:"未定"}, ${o.members.filter(i=>i).map(i=>(i.type==="選手"?"★":"")+i.name).join(", ")}${o.hasLuggage?", 荷物":""})`;n.push(`◆${Pe.designated.name}
${Pe.designated.memo}`),ce.filter(o=>o.assignedParking==="designated").forEach(o=>n.push("・"+a(o)));const s=ce.filter(o=>o.assignedParking==="other");s.length>0&&(n.push(`
◆${Pe.other.name}
${Pe.other.memo}`),s.forEach(o=>n.push("・"+a(o))));const r=ce.find(o=>o.id==="excluded-car");r&&r.members.length>0&&(n.push(`
◆別便`),r.members.filter(o=>o).forEach(o=>n.push("・"+(o.type==="選手"?"★":"")+o.name))),nt.notes&&n.push(`
◆その他
`+nt.notes),e.value=n.join(`
`)}function Su(){const e=document.getElementById("text-output");e&&(navigator.clipboard.writeText(e.value),St("コピーしました","success"))}function ku(){const e=document.getElementById("toggle-details-button"),t=e.textContent==="すべて開く";Lt.querySelectorAll("details").forEach(n=>n.open=t),e.textContent=t?"すべて閉じる":"すべて開く"}function qi(){var e,t,n,a,s,r,o,i,d,l;return nt={date:((e=document.getElementById("event-date"))==null?void 0:e.value)||"",name:((t=document.getElementById("event-name"))==null?void 0:t.value)||"",timeline:((n=document.getElementById("event-timeline"))==null?void 0:n.value)||"",notes:((a=document.getElementById("event-notes"))==null?void 0:a.value)||""},Pe={groundName:((s=document.getElementById("ground-name"))==null?void 0:s.value)||"",designated:{name:((r=document.getElementById("parking-designated-name"))==null?void 0:r.value)||"指定駐車場",limit:parseInt((o=document.getElementById("parking-designated-limit"))==null?void 0:o.value)||999,memo:((i=document.getElementById("parking-designated-memo"))==null?void 0:i.value)||""},other:{name:((d=document.getElementById("parking-other-name"))==null?void 0:d.value)||"指定以外",memo:((l=document.getElementById("parking-other-memo"))==null?void 0:l.value)||""}},{selectedParticipantIds:Array.from(Mn),selectedCarIds:Array.from(Pn),selectedDrivers:Array.from(hn.entries()),selectedLuggage:Array.from(Ln),excludedParticipantIds:Array.from(Ht),participantData:Array.from(Wt.entries()),currentAssignments:ce,parkingInfo:Pe,eventInfo:nt}}function Hi(e){var t,n,a,s,r;Mn=new Set(e.selectedParticipantIds||[]),Pn=new Set(e.selectedCarIds||[]),hn=new Map(e.selectedDrivers||[]),Ln=new Set(e.selectedLuggage||[]),Ht=new Set(e.excludedParticipantIds||[]),Wt=new Map(e.participantData||[]),Pe=e.parkingInfo||{groundName:"",designated:{name:"",limit:0,memo:""},other:{name:"",memo:""}},nt=e.eventInfo||{date:"",name:"",timeline:"",notes:""},document.getElementById("event-date")&&(document.getElementById("event-date").value=nt.date||""),document.getElementById("event-name")&&(document.getElementById("event-name").value=nt.name||""),document.getElementById("event-timeline")&&(document.getElementById("event-timeline").value=nt.timeline||""),document.getElementById("event-notes")&&(document.getElementById("event-notes").value=nt.notes||""),document.getElementById("ground-name")&&(document.getElementById("ground-name").value=Pe.groundName||""),document.getElementById("parking-designated-name")&&(document.getElementById("parking-designated-name").value=((t=Pe.designated)==null?void 0:t.name)||""),document.getElementById("parking-designated-limit")&&(document.getElementById("parking-designated-limit").value=((n=Pe.designated)==null?void 0:n.limit)||""),document.getElementById("parking-designated-memo")&&(document.getElementById("parking-designated-memo").value=((a=Pe.designated)==null?void 0:a.memo)||""),document.getElementById("parking-other-name")&&(document.getElementById("parking-other-name").value=((s=Pe.other)==null?void 0:s.name)||""),document.getElementById("parking-other-memo")&&(document.getElementById("parking-other-memo").value=((r=Pe.other)==null?void 0:r.memo)||""),ce=e.currentAssignments||[],Ys(),ns()}function Lu(){const e=new Blob([JSON.stringify(qi(),null,2)],{type:"application/json"}),t=document.createElement("a");t.href=URL.createObjectURL(e),t.download="state.json",t.click()}function Bu(e){const t=e.target.files[0];if(!t)return;const n=new FileReader;n.onload=a=>{Hi(JSON.parse(a.target.result)),zs(),Js(),ts()},n.readAsText(t)}async function Au(){const e=document.getElementById("saved-state-select"),t=e.value;let n=`${document.getElementById("event-date").value}_${document.getElementById("event-name").value}`,a=!1,s=null;if(t){const r=e.options[e.selectedIndex];confirm(`現在「${r.text}」が選択されています。
このデータに上書き保存しますか？
（「キャンセル」を選ぶと新規保存になります）`)&&(a=!0,n=r.text,s=t)}if(!a){const r=prompt("保存名",n);if(!r)return;n=r}try{a&&s&&await se.deleteState(s),await se.saveState(qi(),n),await to();const r=document.getElementById("saved-state-select");for(let o=0;o<r.options.length;o++)if(r.options[o].text===n){r.selectedIndex=o;break}St(a?"上書き保存しました":"保存しました","success")}catch{St("保存に失敗しました","error")}}async function Tu(){const e=document.getElementById("saved-state-select").value;if(!e)return;const t=await se.getState(e);t&&(Hi(t.state),zs(),Js(),ts(),St("読込完了","success"))}async function Du(){const e=document.getElementById("saved-state-select").value;e&&(await se.deleteState(e),await to(),St("削除完了","success"))}async function to(){const e=await se.getAllSavedStates(),t=document.getElementById("saved-state-select");t&&(t.innerHTML='<option value="">作業一覧...</option>'+e.map(n=>`<option value="${n.id}">${n.name}</option>`).join(""))}async function Cu(){const e=document.getElementById("saved-parking-select"),t=e.value;let n=document.getElementById("ground-name").value||"新規駐車場",a=!1,s=null;if(t){const o=e.options[e.selectedIndex];confirm(`現在「${o.text}」が選択されています。
このデータに上書き保存しますか？
（「キャンセル」を選ぶと新規保存になります）`)&&(a=!0,n=o.text,s=t)}if(!a){const o=prompt("駐車場保存名",n);if(!o)return;n=o}const r={groundName:document.getElementById("ground-name").value,designated:{name:document.getElementById("parking-designated-name").value,limit:parseInt(document.getElementById("parking-designated-limit").value),memo:document.getElementById("parking-designated-memo").value},other:{name:document.getElementById("parking-other-name").value,memo:document.getElementById("parking-other-memo").value}};try{a&&s&&await se.deleteParking(s),await se.saveParking(r,n),await no();const o=document.getElementById("saved-parking-select");for(let i=0;i<o.options.length;i++)if(o.options[i].text===n){o.selectedIndex=i;break}St(a?"駐車場を上書き保存しました":"駐車場を保存しました","success")}catch{St("保存に失敗しました","error")}}async function Nu(){const e=document.getElementById("saved-parking-select").value;if(!e)return;const t=await se.getParking(e);t&&(document.getElementById("ground-name").value=t.parking.groundName,document.getElementById("parking-designated-name").value=t.parking.designated.name,document.getElementById("parking-designated-limit").value=t.parking.designated.limit,document.getElementById("parking-designated-memo").value=t.parking.designated.memo,document.getElementById("parking-other-name").value=t.parking.other.name,document.getElementById("parking-other-memo").value=t.parking.other.memo,St("駐車場読込完了","success"))}async function Mu(){const e=document.getElementById("saved-parking-select").value;e&&(await se.deleteParking(e),await no(),St("駐車場削除完了","success"))}async function no(){const e=await se.getAllSavedParking(),t=document.getElementById("saved-parking-select");t&&(t.innerHTML='<option value="">駐車場一覧...</option>'+e.map(n=>`<option value="${n.id}">${n.name}</option>`).join(""))}async function Pu(){confirm("全データをリセットしますか？")&&(await se.clearDatabase(),location.reload())}window.clearCurrentInputs=function(){if(!confirm(`現在の入力内容（イベント情報、選択メンバー、車、駐車場、配車結果など）をすべてクリアして、初期状態に戻しますか？
（※データベースに保存されているマスタデータや過去の保存データは削除されません）`))return;const e=document.getElementById("event-date");e&&(e.value="");const t=document.getElementById("event-name");t&&(t.value="");const n=document.getElementById("event-timeline");n&&(n.value="");const a=document.getElementById("event-remarks");a&&(a.value="");const s=document.getElementById("ground-name");s&&(s.value="");const r=document.getElementById("parking-name");r&&(r.value="");const o=document.getElementById("parking-limit");o&&(o.value="99");const i=document.getElementById("parking-remarks");i&&(i.value="");const d=document.getElementById("other-parking-name");d&&(d.value="");const l=document.getElementById("other-parking-remarks");l&&(l.value=""),Mn.clear(),Pn.clear(),hn.clear(),Ln.clear(),Ht.clear(),Wt.clear(),Fi(),ce=[],zs(),Js(),ts(),Ys(),ns(),window.att_swapSelectedMember=null,window.att_swapSelectedCar=null,St("画面の入力をクリアしました。","success")};function St(e,t="info"){const n=document.getElementById("dispatch-message");let a="bg-blue-100 text-blue-700 border-blue-200";t==="error"?a="bg-red-100 text-red-700 border-red-200":t==="success"?a="bg-green-100 text-green-700 border-green-200":t==="warning"&&(a="bg-yellow-100 text-yellow-800 border-yellow-200"),n.className=`p-4 h-full border rounded-lg ${a}`,document.getElementById("dispatch-message-text").innerHTML=e,n.classList.remove("hidden"),or&&clearTimeout(or),t!=="warning"&&(or=setTimeout(ao,5e3))}function ao(){document.getElementById("dispatch-message").classList.add("hidden")}function Ru(){if(!ce||ce.length===0)return!1;for(const t of ce){if(t.id==="excluded-car")continue;if((t.driver?1:0)+t.members.filter(a=>a!==null).length>t.baseCapacity)return!0}const e=ce.find(t=>t.id==="excluded-car");return e?e.members.some(t=>t&&!Ht.has(t.id)):!1}function Fo(){if(Ru())St("定員オーバーです。車の台数が足りないか、定員を超過している車があります。","warning");else{const e=document.getElementById("dispatch-message"),t=document.getElementById("dispatch-message-text");e&&!e.classList.contains("hidden")&&t&&t.innerHTML.includes("定員オーバー")&&ao()}}function Ou(){var t,n,a,s,r,o,i;const e=document.querySelector("#view-master h2");if(e&&!document.getElementById("btn-back-to-dispatch-master")){const d=document.createElement("button");d.id="btn-back-to-dispatch-master",d.className="bg-blue-50 text-blue-600 border border-blue-200 hover:bg-blue-100 px-4 py-2 rounded shadow font-bold text-sm mb-4 flex items-center w-fit",d.innerHTML='<span class="mr-1">◀</span> 配車調整に戻る',d.addEventListener("click",()=>{var l;return(l=document.getElementById("nav-dispatch"))==null?void 0:l.click()}),e.parentElement.insertBefore(d,e)}(t=document.getElementById("add-family-button"))==null||t.addEventListener("click",qu),Ft==null||Ft.addEventListener("click",Hu),Ft==null||Ft.addEventListener("input",Uu),Ft==null||Ft.addEventListener("change",ju),(n=document.getElementById("add-car-button"))==null||n.addEventListener("click",Gu),cn==null||cn.addEventListener("click",Vu),cn==null||cn.addEventListener("input",Wu),(a=document.getElementById("add-parking-button-master"))==null||a.addEventListener("click",zu),En==null||En.addEventListener("click",Ju),En==null||En.addEventListener("input",Yu),(s=document.getElementById("export-master-button"))==null||s.addEventListener("click",Ku),(r=document.getElementById("import-master-input"))==null||r.addEventListener("change",Qu),(o=document.getElementById("master-message-close"))==null||o.addEventListener("click",ji),(i=document.getElementById("save-master-db-button"))==null||i.addEventListener("click",Fu)}async function Fu(){const e=document.getElementById("save-master-db-button");try{e.textContent="保存中...",await se.syncAllMaster(),Dr("マスターデータをサーバーに保存しました","success"),xt=await se.getAllSavedParking()||[],Wa()}catch(t){Dr("保存に失敗しました: "+t.message,"error")}finally{e.textContent="マスターデータを保存 (更新)"}}function Vn(){Ft&&(Ft.innerHTML="",_e.sort((e,t)=>(e.order??99)-(t.order??99)).forEach((e,t)=>{const n=e.members.map(a=>`<div class="p-2 border rounded bg-gray-50 member-grid"><input data-id="${a.id}" data-f="name" value="${a.name}" class="col-span-3 md:col-span-1 p-1 border"><select data-id="${a.id}" data-f="type" class="col-span-2 md:col-span-1 p-1 border"><option ${a.type==="選手"?"selected":""}>選手</option><option ${a.type==="保護者"?"selected":""}>保護者</option><option ${a.type==="兄弟"?"selected":""}>兄弟</option><option ${a.type==="その他"?"selected":""}>その他</option></select><input data-id="${a.id}" data-f="data.grade" value="${a.data.grade||""}" placeholder="学年" class="col-span-1 border"><input data-id="${a.id}" data-f="data.school" value="${a.data.school||""}" placeholder="学校" class="col-span-2 md:col-span-1 border"><input data-id="${a.id}" data-f="data.other" value="${a.data.other||""}" placeholder="他" class="col-span-2 md:col-span-1 border"><input data-id="${a.id}" data-f="data.memo" value="${a.data.memo||""}" placeholder="備考" class="col-span-2 md:col-span-1 border"><div class="col-span-3 md:col-span-1 flex items-center justify-between"><label class="text-xs"><input type="checkbox" data-id="${a.id}" data-f="isFlagTarget" ${a.isFlagTarget?"checked":""}>同乗優先</label><button data-action="del-m" data-id="${a.id}" class="bg-red-500 text-white px-2 py-1 rounded text-xs">削</button></div></div>`).join("");Ft.innerHTML+=`<div class="bg-white border rounded shadow" data-fname="${e.familyName}"><div class="family-header"><input data-action="ren-f" value="${e.familyName}" class="font-bold border p-1"><div class="space-x-2"><button data-action="up" class="bg-gray-400 text-white px-2 rounded text-xs">▲</button><button data-action="down" class="bg-gray-400 text-white px-2 rounded text-xs">▼</button><button data-action="del-f" class="bg-red-500 text-white px-2 py-1 rounded text-xs">家族削除</button></div></div><div class="p-3 space-y-2">${n}</div><button data-action="add-m" class="ml-3 mb-3 bg-blue-500 text-white px-2 py-1 rounded text-xs">＋メンバー</button></div>`}))}function qu(){const e=prompt("家族名");e&&(se.addFamily({familyName:e,order:99,members:[{id:"p"+Date.now(),name:"新規",type:"選手",isFlagTarget:!0,data:{}}]}),Vn())}async function Hu(e){const t=e.target,n=t.dataset.action,a=t.closest("[data-fname]");if(!a)return;const s=a.dataset.fname;if(n==="del-f"&&confirm("削除?")&&(se.deleteFamily(s),Vn()),n==="add-m"){const r=await se.getFamily(s);r.members.push({id:"p"+Date.now(),name:"新規",type:"保護者",isFlagTarget:!1,data:{}}),se.updateFamily(r),Vn()}if(n==="del-m"){const r=await se.getFamily(s);r.members=r.members.filter(o=>o.id!==t.dataset.id),se.updateFamily(r),Vn()}if(n==="up"||n==="down"){_e.sort((i,d)=>(i.order??99)-(d.order??99)),_e.forEach((i,d)=>{i.order=d});const r=_e.findIndex(i=>i.familyName===s),o=n==="up"?r-1:r+1;if(o>=0&&o<_e.length){const i=_e[r].order;_e[r].order=_e[o].order,_e[o].order=i,Vn()}}}function ju(e){const t=e.target,n=t.closest("[data-fname]");if(!n)return;const a=n.dataset.fname;if(t.dataset.action==="ren-f"){const s=t.value.trim();if(s&&s!==a){if(_e.find(i=>i.familyName===s)){alert(`家族名「${s}」は既に存在します。別の名前を入力してください。`),t.value=a;return}const o=_e.find(i=>i.familyName===a);if(o){o.familyName=s,n.dataset.fname=s;let i=!1;Se.forEach(d=>{d.familyName===a&&(d.familyName=s,i=!0)}),i&&_a()}}else s||(t.value=a)}}async function Uu(e){const t=e.target;if(t.dataset.action==="ren-f")return;const n=t.dataset.id,a=t.dataset.f,s=t.closest("[data-fname]").dataset.fname;if(!n||!a)return;const r=await se.getFamily(s),o=r.members.find(d=>d.id===n),i=t.type==="checkbox"?t.checked:t.value;a.startsWith("data.")?o.data[a.split(".")[1]]=i:o[a]=i,se.updateFamily(r)}function _a(){cn&&(cn.innerHTML="",Se.sort((e,t)=>(e.order??99)-(t.order??99)).forEach(e=>{cn.innerHTML+=`<div class="p-3 border rounded bg-gray-50 flex flex-wrap gap-2 items-center" data-cid="${e.id}"><button data-act="up" class="bg-gray-400 text-white px-2 py-1 text-xs">▲</button><button data-act="down" class="bg-gray-400 text-white px-2 py-1 text-xs">▼</button><input data-f="name" value="${e.name}" class="p-1 border text-sm w-32"><input data-f="familyName" value="${e.familyName}" class="p-1 border text-sm w-32"><input type="number" data-f="baseCapacity" value="${e.baseCapacity}" class="p-1 border text-sm w-16"><button data-act="del" class="bg-red-500 text-white px-2 py-1 rounded text-xs">削</button></div>`}))}function Gu(){se.addCar({id:"c"+Date.now(),name:"新規車",familyName:"",baseCapacity:5,order:99}),_a()}function Vu(e){const t=e.target,n=t.dataset.act,a=t.closest("[data-cid]");if(!a)return;const s=a.dataset.cid;if(n==="del"&&(se.deleteCar(s),_a()),n==="up"||n==="down"){Se.sort((i,d)=>(i.order??99)-(d.order??99)),Se.forEach((i,d)=>{i.order=d});const r=Se.findIndex(i=>i.id===s),o=n==="up"?r-1:r+1;if(o>=0&&o<Se.length){const i=Se[r].order;Se[r].order=Se[o].order,Se[o].order=i,_a()}}}async function Wu(e){const t=e.target,n=t.dataset.f,a=t.closest("[data-cid]").dataset.cid;if(!n)return;const s=await se.getCar(a);s[n]=t.type==="number"?parseInt(t.value):t.value,se.updateCar(s)}function Ks(){En.innerHTML="",xt.forEach(e=>{En.innerHTML+=`
        <div class="p-4 border rounded bg-gray-50 text-sm shadow-sm" data-pid="${e.id}">
            <div class="flex justify-between items-center mb-3">
                <div class="flex-1 flex items-center space-x-2">
                    <label class="font-bold text-gray-700">保存名:</label>
                    <input data-f="name" value="${e.name}" class="border p-1.5 rounded w-1/2 font-bold bg-white" placeholder="駐車場データの保存名">
                </div>
                <button data-act="del" class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded shadow text-xs">削除</button>
            </div>
            <div class="space-y-3">
                <div>
                    <input data-f="parking.groundName" value="${e.parking.groundName||""}" placeholder="グラウンド名 (例: 東谷グラウンド)" class="border p-1.5 rounded w-full bg-white font-semibold">
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div class="border p-3 rounded bg-white shadow-sm">
                        <label class="block text-xs font-bold text-blue-800 mb-2 border-b pb-1">指定駐車場</label>
                        <input data-f="parking.designated.name" value="${e.parking.designated.name||""}" placeholder="名称 (例: SF-A面)" class="border p-1.5 rounded w-full mb-2">
                        <div class="flex items-center space-x-2 mb-2">
                            <span class="text-xs text-gray-600">台数制限:</span>
                            <input type="number" data-f="parking.designated.limit" value="${e.parking.designated.limit||""}" placeholder="台数" class="border p-1.5 rounded w-24">
                        </div>
                        <textarea data-f="parking.designated.memo" placeholder="備考 (地図URLや注意事項など)" rows="2" class="border p-1.5 rounded w-full">${e.parking.designated.memo||""}</textarea>
                    </div>
                    <div class="border p-3 rounded bg-white shadow-sm">
                        <label class="block text-xs font-bold text-green-800 mb-2 border-b pb-1">指定以外の駐車場</label>
                        <input data-f="parking.other.name" value="${e.parking.other.name||""}" placeholder="名称 (例: 丘の上)" class="border p-1.5 rounded w-full mb-2">
                        <textarea data-f="parking.other.memo" placeholder="備考" rows="4" class="border p-1.5 rounded w-full">${e.parking.other.memo||""}</textarea>
                    </div>
                </div>
            </div>
        </div>`})}function zu(){se.addParkingMaster({groundName:"",designated:{name:"",limit:0,memo:""},other:{name:"",memo:""}},"新規P"),Ks()}function Ju(e){e.target.dataset.act==="del"&&(se.deleteParkingMaster(e.target.closest("[data-pid]").dataset.pid),Ks())}function Yu(e){const t=e.target,n=t.dataset.f,a=t.closest("[data-pid]").dataset.pid;if(!n)return;const s=xt.find(o=>o.id===a),r=t.type==="number"?parseInt(t.value):t.value;if(n==="name")s.name=r;else{const o=n.split(".");o.length===2?s[o[0]][o[1]]=r:s[o[0]][o[1]][o[2]]=r}se.updateParkingMaster(s)}async function Ku(){const e={families:_e,cars:Se,parking:await se.getAllSavedParking()},t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(e)],{type:"application/json"})),t.download="master.json",t.click()}function Qu(e){const t=e.target.files[0];if(!t)return;const n=new FileReader;n.onload=a=>{const s=JSON.parse(a.target.result);if(se.bulkAddFamilies(s.families),se.bulkAddCars(s.cars),s.parking){xt.forEach(r=>Fa.add(r.id)),xt=[];for(let r of s.parking)xt.push({id:r.id||"p"+Date.now()+Math.floor(Math.random()*1e3),name:r.name,timestamp:r.timestamp||Date.now(),parking:r.parking,isNew:!0})}Vn(),_a(),Ks(),Dr("読込完了 (※まだ保存されていません。保存ボタンを押してください)","info")},n.readAsText(t)}function Dr(e,t="info"){const n=document.getElementById("master-message");n.className=`p-4 mb-4 border rounded-lg ${t==="error"?"bg-red-100 text-red-700":t==="success"?"bg-green-100 text-green-700":"bg-blue-100 text-blue-700"}`,document.getElementById("master-message-text").innerHTML=e,n.classList.remove("hidden"),ir&&clearTimeout(ir),ir=setTimeout(ji,5e3)}function ji(){document.getElementById("master-message").classList.add("hidden")}let yn={type:"",add:[],update:[],delete:[]};function Ui(e,t,n,a,s,r=""){yn={type:e,add:t,update:n,delete:a},document.getElementById("csv-confirm-title").textContent=s,document.getElementById("csv-add-count").textContent=t.length,document.getElementById("csv-update-count").textContent=n.length,document.getElementById("csv-delete-count").textContent=a.length;const o=document.getElementById("csv-confirm-warning");r?(o.innerHTML=r,o.classList.remove("hidden")):o.classList.add("hidden"),document.getElementById("tab-csv-add").onclick=()=>oa("add"),document.getElementById("tab-csv-update").onclick=()=>oa("update"),document.getElementById("tab-csv-delete").onclick=()=>oa("delete"),t.length>0?oa("add"):n.length>0?oa("update"):oa("delete"),document.getElementById("csv-confirm-modal").classList.remove("hidden")}function Rs(){document.getElementById("csv-confirm-modal").classList.add("hidden");const e=document.getElementById("input-import-users-csv");e&&(e.value="");const t=document.getElementById("input-import-events-csv");t&&(t.value="")}function oa(e){["add","update","delete"].forEach(n=>{const a=document.getElementById(`tab-csv-${n}`);n===e?(a.classList.add("text-blue-600","border-blue-600"),a.classList.remove("text-gray-500","border-transparent")):(a.classList.remove("text-blue-600","border-blue-600"),a.classList.add("text-gray-500","border-transparent"))}),Xu(e)}function Xu(e){const t=document.getElementById("csv-confirm-content"),n=yn[e];if(!n||n.length===0){t.innerHTML='<p class="text-gray-500 p-4">対象のデータはありません。</p>';return}let a="";if(yn.type==="users"){const s=e==="add",r=e==="update";a+=`
        <div class="overflow-x-auto border rounded">
            <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50">
                    <tr>
                        <th class="px-3 py-2 text-left text-xs font-bold text-gray-500">氏名</th>
                        <th class="px-3 py-2 text-left text-xs font-bold text-gray-500">メールアドレス</th>
                        <th class="px-3 py-2 text-left text-xs font-bold text-gray-500">役割</th>
                        <th class="px-3 py-2 text-left text-xs font-bold text-gray-500">グループ</th>
                        <th class="px-3 py-2 text-left text-xs font-bold text-gray-500">属性</th>
                        <th class="px-3 py-2 text-left text-xs font-bold text-gray-500">代行入力先</th>
                        ${s?'<th class="px-3 py-2 text-left text-xs font-bold text-gray-500">初期パスワード</th>':""}
                        ${r?'<th class="px-3 py-2 text-left text-xs font-bold text-gray-500">パスワード更新</th>':""}
                    </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                    ${n.map(o=>`
                        <tr>
                            <td class="px-3 py-2 whitespace-nowrap">${o.name}</td>
                            <td class="px-3 py-2 whitespace-nowrap">${o.email}</td>
                            <td class="px-3 py-2 whitespace-nowrap">${o.role==="admin"?"管理者":o.role==="leader"?"リーダー":"一般"}</td>
                            <td class="px-3 py-2 whitespace-nowrap">${o.group_name||"なし"}</td>
                            <td class="px-3 py-2 whitespace-nowrap">${o.attribute_name||"なし"}</td>
                            <td class="px-3 py-2 whitespace-nowrap">${o.delegations!==null?o.delegations.length>0?o.delegations.join(", "):"なし":"-(変更なし)"}</td>
                            ${s?`<td class="px-3 py-2 whitespace-nowrap font-mono text-blue-600 font-bold">${o.is_dummy?'<span class="text-gray-400 font-normal">不要(代行専用)</span>':o.initial_password}</td>`:""}
                            ${r?`<td class="px-3 py-2 whitespace-nowrap font-mono text-orange-600 font-bold">${o.initial_password?o.initial_password:'<span class="text-gray-400 font-normal">変更なし</span>'}</td>`:""}
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>`}else yn.type==="events"&&(a+=`
        <div class="overflow-x-auto border rounded">
            <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50">
                    <tr>
                        <th class="px-3 py-2 text-left text-xs font-bold text-gray-500">タイトル</th>
                        <th class="px-3 py-2 text-left text-xs font-bold text-gray-500">カテゴリ</th>
                        <th class="px-3 py-2 text-left text-xs font-bold text-gray-500">場所</th>
                        <th class="px-3 py-2 text-left text-xs font-bold text-gray-500">開始日時</th>
                        <th class="px-3 py-2 text-left text-xs font-bold text-gray-500">対象グループ</th>
                    </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                    ${n.map(s=>`
                        <tr>
                            <td class="px-3 py-2 whitespace-nowrap font-bold text-gray-900">${s.title}</td>
                            <td class="px-3 py-2 whitespace-nowrap">${s.category||""}</td>
                            <td class="px-3 py-2 whitespace-nowrap">${s.location||""}</td>
                            <td class="px-3 py-2 whitespace-nowrap">${s.start_time.replace("T"," ")}</td>
                            <td class="px-3 py-2 whitespace-nowrap">${s.target_group_name||"全体"}</td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>`);t.innerHTML=a}function Gi(e){const t=[];let n=[],a="",s=!1;for(let r=0;r<e.length;r++){const o=e[r];s?o==='"'?r+1<e.length&&e[r+1]==='"'?(a+='"',r++):s=!1:a+=o:o==='"'?s=!0:o===","?(n.push(a),a=""):o===`
`||o==="\r"?(n.push(a),t.push(n),n=[],a="",o==="\r"&&r+1<e.length&&e[r+1]===`
`&&r++):a+=o}return(a||n.length>0)&&(n.push(a),t.push(n)),t}function so(e){if(e==null)return"";const t=String(e);return t.includes(",")||t.includes('"')||t.includes(`
`)||t.includes("\r")?'"'+t.replace(/"/g,'""')+'"':t}async function Zu(){z("メンバー情報をエクスポート中...");try{const{data:e}=await T.from("app_users").select("*").order("created_at",{ascending:!1}),{data:t}=await T.from("user_groups").select("*"),{data:n}=await T.from("groups").select("*"),{data:a}=await T.from("user_attributes").select("*"),s=new Map(n.map(f=>[f.id,f.name])),r=new Map(a.map(f=>[f.id,f.name])),o=new Map(t.map(f=>[f.user_email,f.group_id]));let i=window.adminDelegations;if(!i){const{data:f}=await T.from("master_data").select("*").eq("key","ATTENDANCE_DELEGATIONS").single();i=f&&f.data?f.data:{},window.adminDelegations=i}const l=[["メールアドレス","氏名","役割","所属グループ名","ユーザー属性名","配車利用可(1/0)","成績利用可(1/0)","出欠利用可(1/0)","シミュレータ利用可(1/0)","Info利用可(1/0)","Info編集可(1/0)","代行入力先(カンマ区切りメールアドレス)","代行専用(1/0)","初期パスワード","削除(1/0)"]];e.forEach(f=>{const b=f.role==="admin"?"管理者":f.role==="leader"?"リーダー":"一般ユーザー",h=o.get(f.email),g=h&&s.get(h)||"",p=f.attribute_id&&r.get(f.attribute_id)||"",y=i[f.email]?i[f.email].join(","):"",x=f.email.endsWith("@local.dummy");l.push([f.email,f.name||"",b,g,p,f.can_use_dispatch!==!1?"1":"0",f.can_use_dashboard!==!1?"1":"0",f.can_use_attendance!==!1?"1":"0",f.can_use_simulator!==!1?"1":"0",f.can_use_info!==!1?"1":"0",f.can_edit_info===!0||f.role==="admin"||f.role==="leader"&&f.can_edit_info!==!1?"1":"0",y,x?"1":"0","","0"])});const u=l.map(f=>f.map(so).join(",")).join(`
`),c=new Blob([new Uint8Array([239,187,191]),u],{type:"text/csv;charset=utf-8;"}),m=document.createElement("a");m.href=URL.createObjectURL(c),m.download=`members_${new Date().toISOString().split("T")[0]}.csv`,m.click()}catch(e){console.error(e),alert("エクスポートに失敗しました: "+e.message)}finally{W()}}async function em(e){const t=e.target.files[0];if(!t)return;z("CSVファイルを解析中...");const n=new FileReader;n.onload=async a=>{try{const s=a.target.result,r=Gi(s);if(r.length<2){alert("有効なデータがありません。"),W();return}const o=r[0].map(k=>k.trim()),i=o.indexOf("メールアドレス"),d=o.indexOf("氏名"),l=o.indexOf("役割"),u=o.indexOf("所属グループ名"),c=o.indexOf("ユーザー属性名"),m=o.findIndex(k=>k.includes("配車")),f=o.findIndex(k=>k.includes("成績")),b=o.findIndex(k=>k.includes("出欠")),h=o.findIndex(k=>k.includes("シミュレータ")),g=o.findIndex(k=>(k.includes("Info")||k.includes("インフォ"))&&!k.includes("編集")),p=o.findIndex(k=>(k.includes("Info")||k.includes("インフォ"))&&k.includes("編集")),y=o.findIndex(k=>k.includes("代行入力先")),x=o.findIndex(k=>k.includes("代行専用")),v=o.findIndex(k=>k.includes("初期パスワード")),L=o.findIndex(k=>k.includes("削除"));if(i===-1||d===-1){alert("「メールアドレス」および「氏名」列は必須です。"),W();return}const{data:w}=await T.from("app_users").select("*"),{data:S}=await T.from("user_groups").select("*"),{data:I}=await T.from("groups").select("*"),{data:E}=await T.from("user_attributes").select("*");let _=window.adminDelegations;if(!_){const{data:k}=await T.from("master_data").select("*").eq("key","ATTENDANCE_DELEGATIONS").single();_=k&&k.data?k.data:{},window.adminDelegations=_}const $=new Map(I.map(k=>[k.name,k.id])),P=new Map(E.map(k=>[k.name,k.id])),C=new Map(w.map(k=>[k.email,k])),D=new Map(S.map(k=>[k.user_email,k.group_id])),N=[],O=[],A=[];for(let k=1;k<r.length;k++){const B=r[k];if(B.length<2)continue;const M=(B[d]||"").trim();if(!M)continue;let q=(B[i]||"").trim();const J=x!==-1?B[x]==="1"||B[x]==="true"||B[x]==="代行専用":!1,U=q.endsWith("@local.dummy"),Y=J||U;if(q)Y&&!U&&(q.includes("@")?q=q.split("@")[0]+"@local.dummy":q=q+"@local.dummy");else if(Y)q=`dummy_${Date.now()}_${k}@local.dummy`;else continue;q=Vs(q);const H=(B[l]||"").trim();let K="user";H==="管理者"||H==="admin"?K="admin":(H==="リーダー"||H==="leader")&&(K="leader");const j=u!==-1?(B[u]||"").trim():"",re=j&&$.get(j)||null,oe=c!==-1?(B[c]||"").trim():"",ge=oe&&P.get(oe)||null,$e=m!==-1?!(B[m]==="0"||B[m]==="false"):!0,Ve=f!==-1?!(B[f]==="0"||B[f]==="false"):!0,de=b!==-1?!(B[b]==="0"||B[b]==="false"):!0,Ze=h!==-1?!(B[h]==="0"||B[h]==="false"):!0,Me=g!==-1?!(B[g]==="0"||B[g]==="false"):!0,Jt=p!==-1?B[p]==="1"||B[p]==="true"||B[p]==="可":K==="admin"||K==="leader"&&!0,nn=L!==-1?B[L]==="1"||B[L]==="削除":!1;let Tt=null;y!==-1&&(Tt=(B[y]||"").split(",").map(ct=>ct.trim()).filter(Boolean));let Yt="",Dt=null;if(!Y){const rt=v!==-1?(B[v]||"").trim():"";if(C.has(q))rt.length>=6&&(Dt=rt);else if(rt.length>=6)Yt=rt;else{const ct="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";let Z="pw-";for(let De=0;De<6;De++)Z+=ct.charAt(Math.floor(Math.random()*ct.length));Yt=Z}}const kt={email:q,name:M,role:K,group_id:re,group_name:j,attribute_id:ge,attribute_name:oe,can_use_dispatch:$e,can_use_dashboard:Ve,can_use_attendance:de,can_use_simulator:Ze,can_use_info:Me,can_edit_info:Jt,delegations:Tt,is_dummy:Y,initial_password:Dt!==null?Dt:Yt},qe=C.get(q);if(qe)if(nn)A.push(kt);else{const rt=D.get(q)!==re,ct=qe.role!==K,Z=qe.name!==M,De=qe.attribute_id!==ge,Ct=qe.can_use_dispatch!==!1!==$e,R=qe.can_use_dashboard!==!1!==Ve,V=qe.can_use_attendance!==!1!==de,Ee=qe.can_use_simulator!==!1!==Ze,ye=qe.can_use_info!==!1!==Me,ut=qe.can_edit_info===!0!==Jt;let We=!1;if(Tt!==null){const mt=_[q]||[],Be=[...Tt].sort().join(","),Ie=[...mt].sort().join(",");Be!==Ie&&(We=!0)}let Rn=!1;Dt!==null&&(Rn=!0),(rt||ct||Z||De||Ct||R||V||Ee||ye||ut||We||Rn)&&O.push(kt)}else nn||(kt.delegations===null&&(kt.delegations=[]),N.push(kt))}W(),Ui("users",N,O,A,"メンバーCSVインポート確認")}catch(s){console.error(s),alert("CSVの解析に失敗しました: "+s.message),W()}},n.readAsText(t)}async function tm(){yn.type==="users"?await nm():yn.type==="events"&&typeof window.executeEventsImport=="function"&&await window.executeEventsImport()}async function nm(){z("インポートデータを保存中...");try{const{add:e,update:t,delete:n}=yn;let a=window.adminDelegations;if(!a){const{data:d}=await T.from("master_data").select("*").eq("key","ATTENDANCE_DELEGATIONS").single();a=d&&d.data?d.data:{},window.adminDelegations=a}if(n.length>0){const d=n.map(u=>u.email),{error:l}=await T.from("app_users").delete().in("email",d);if(l)throw l;d.forEach(u=>{delete window.adminDelegations[u]}),Object.keys(window.adminDelegations).forEach(u=>{window.adminDelegations[u]=(window.adminDelegations[u]||[]).filter(c=>!d.includes(c))}),await ue("IMPORT_USERS_DELETE",`${n.length}件のユーザーをインポートで削除しました`)}if(e.length>0){const d=[];for(let m of e)if(!m.is_dummy)try{const f=window.supabase.createClient(wa,Ns,{auth:{persistSession:!1,autoRefreshToken:!1}}),{error:b}=await f.auth.signUp({email:m.email,password:m.initial_password});if(b)throw new Error(`Auth作成失敗: ${b.message}`)}catch(f){console.error(`Sign up error for ${m.email}:`,f),d.push(`${m.email}: ${f.message}`)}if(d.length>0&&!confirm(`一部のアカウント払い出し（Auth）に失敗しました。データベース登録を続行しますか？

エラー内容:
${d.join(`
`)}`))throw new Error("インポート処理を中断しました。");const l=e.map(m=>({email:m.email,name:m.name,role:m.role,attribute_id:m.attribute_id,can_use_dispatch:m.can_use_dispatch,can_use_dashboard:m.can_use_dashboard,can_use_attendance:m.can_use_attendance,can_use_simulator:m.can_use_simulator,can_use_info:m.can_use_info,can_edit_info:m.can_edit_info}));let{error:u}=await T.from("app_users").insert(l);if(u&&u.message&&u.message.includes("can_edit_info")){const m=l.map(b=>{const h={...b};return delete h.can_edit_info,h});u=(await T.from("app_users").insert(m)).error}if(u)throw u;const c=e.filter(m=>m.group_id).map(m=>({user_email:m.email,group_id:m.group_id}));if(c.length>0){const{error:m}=await T.from("user_groups").insert(c);if(m)throw m}e.forEach(m=>{m.delegations&&(window.adminDelegations[m.email]=m.delegations)}),await ue("IMPORT_USERS_ADD",`${e.length}件のユーザーをインポートで追加しました`)}if(t.length>0){const d=[];for(let l of t){if(l.initial_password)try{const{error:f}=await T.rpc("admin_update_user_password",{user_email:l.email,new_password:l.initial_password});if(f)throw f;await ue("ADMIN_CHANGE_PASSWORD",`ユーザー「${l.email}」のパスワードをインポートで変更しました`)}catch(f){console.error(`Failed to update password for ${l.email}:`,f),d.push(`${l.email}: ${f.message}`)}const u={name:l.name,role:l.role,attribute_id:l.attribute_id,can_use_dispatch:l.can_use_dispatch,can_use_dashboard:l.can_use_dashboard,can_use_attendance:l.can_use_attendance,can_use_simulator:l.can_use_simulator,can_use_info:l.can_use_info,can_edit_info:l.can_edit_info};let{error:c}=await T.from("app_users").update(u).eq("email",l.email);if(c&&c.message&&c.message.includes("can_edit_info")){const f={...u};delete f.can_edit_info,c=(await T.from("app_users").update(f).eq("email",l.email)).error}if(c)throw c;const{data:m}=await T.from("user_groups").select("*").eq("user_email",l.email);if(l.group_id)if(m&&m.length>0){const{error:f}=await T.from("user_groups").update({group_id:l.group_id}).eq("user_email",l.email);if(f)throw f}else{const{error:f}=await T.from("user_groups").insert([{user_email:l.email,group_id:l.group_id}]);if(f)throw f}else if(m&&m.length>0){const{error:f}=await T.from("user_groups").delete().eq("user_email",l.email);if(f)throw f}l.delegations!==null&&(window.adminDelegations[l.email]=l.delegations)}d.length>0&&alert(`一部のパスワード更新に失敗しました。詳細は開発者コンソールを確認してください。

失敗したユーザー:
${d.join(`
`)}`),await ue("IMPORT_USERS_UPDATE",`${t.length}件のユーザーをインポートで更新しました`)}const{error:s}=await T.from("master_data").upsert({key:"ATTENDANCE_DELEGATIONS",data:window.adminDelegations});if(s)throw s;let r="インポートが完了しました。";const o=e.filter(d=>!d.is_dummy),i=t.filter(d=>d.initial_password);(o.length>0||i.length>0)&&(r+=`

【アカウントのログイン情報・変更内容】`,o.length>0&&(r+=`
[新規アカウントの仮パスワード]`,o.forEach(d=>{r+=`
氏名: ${d.name}
ログインID: ${Xn(d.email)}
仮パスワード: ${d.initial_password}
------------------------`})),i.length>0&&(r+=`
[更新アカウントの新パスワード]`,i.forEach(d=>{r+=`
氏名: ${d.name}
ログインID: ${Xn(d.email)}
新パスワード: ${d.initial_password}
------------------------`})),r+=`

※上記情報をコピーし、対象のユーザーへお伝えください。`),alert(r),Rs(),await he()}catch(e){console.error(e),alert("保存に失敗しました: "+e.message)}finally{W()}}window.showCSVConfirmModal=Ui;window.closeCSVConfirmModal=Rs;window.parseCSV=Gi;window.escapeCSV=so;function am(){const n=[["メールアドレス","氏名","役割","所属グループ名","ユーザー属性名","配車利用可(1/0)","成績利用可(1/0)","出欠利用可(1/0)","代行入力先(カンマ区切りメールアドレス)","代行専用(1/0)","初期パスワード","削除(1/0)"],["sample_parent@example.com","山田 太郎","一般ユーザー","選手・保護者","A軍","1","1","1","sample_child1@example.com,sample_child2@example.com","0","tempPw123","0"],["sample_child1@example.com","山田 一郎","一般ユーザー","選手・保護者","A軍","1","0","1","","0","tempPw123","0"],["sample_child2@example.com","山田 二郎","一般ユーザー","選手・保護者","A軍","1","0","1","","0","tempPw123","0"],["","代行専用の子ども","一般ユーザー","選手・保護者","A軍","0","0","1","","1","","0"]].map(r=>r.map(so).join(",")).join(`
`),a=new Blob([new Uint8Array([239,187,191]),n],{type:"text/csv;charset=utf-8;"}),s=document.createElement("a");s.href=URL.createObjectURL(a),s.download="members_sample.csv",s.click()}const sm=Object.freeze(Object.defineProperty({__proto__:null,get csvImportState(){return yn},get currentUser(){return Q},get currentUserRole(){return Je},forceHideLoading:pt,goToUsersAdmin:Oi,hideLoading:W,logAction:ue,openChangePasswordModal:eo,showLoading:z,supabaseClient:T,switchAuthScreen:ae,withLoading:Oe},Symbol.toStringTag,{value:"Module"}));
