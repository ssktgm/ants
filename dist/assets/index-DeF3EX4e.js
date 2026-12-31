(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();let Yn=new Date,Zt=[],Dt=[],St=[],ao=[],ar=[],dn=[],dt=[],qn=[],Nn=[],Do=!1,Cr=[],jn=[],Re=[];window.att_multiSelectMode=!1;window.att_selectedDates=new Set;window.att_selectedCategories=new Set;window.att_selectedGroups=new Set;function Ra(e){let t=e.target_group_ids||[];if(t.length===0&&e.target_group_id&&(t=[e.target_group_id]),t.length===0)return{ids:[],name:"全体",color:"#e5e7eb"};const n=Dt.filter(a=>t.includes(a.id));return n.length===0?{ids:[],name:"全体",color:"#e5e7eb"}:{ids:t,name:n.map(a=>a.name).join(", "),color:n[0].color||"#e5e7eb",groups:n}}function Ei(e){return e.ids.length===0?'<span class="text-xs border border-gray-300 text-gray-800 px-2 py-0.5 rounded shadow-sm" style="background-color: #e5e7eb">全体</span>':e.groups.map(t=>`<span class="text-xs border border-gray-300 text-gray-800 px-2 py-0.5 rounded shadow-sm" style="background-color: ${t.color||"#e5e7eb"}">${t.name}</span>`).join(" ")}function _i(e){if(!e)return"-";try{const t=new Date(e);if(isNaN(t.getTime()))return"-";const n=t.getMonth()+1,a=t.getDate(),s=String(t.getHours()).padStart(2,"0"),r=String(t.getMinutes()).padStart(2,"0");return`${n}/${a} ${s}:${r}`}catch{return"-"}}async function Dr(){try{Do||(kd(),Do=!0),await ua(),Nt(),Ld(),Bd()}catch(e){console.error("Attendance App Init Error:",e),typeof It=="function"&&It()}}function kd(){var n,a,s,r,o,d,i,l,c,u,p,f,b,y,g,m,h,v,E,k,$,_,S,x,I;const e=document.getElementById("btn-logout-att");if(e&&!document.getElementById("btn-change-password-att")){const w=document.createElement("button");w.id="btn-change-password-att",w.className="text-xs md:text-sm bg-gray-500 hover:bg-gray-600 text-white px-2 py-1 md:px-3 md:py-1 rounded shadow mr-2 font-bold",w.textContent="パスワード変更",w.onclick=()=>ko(),e.parentNode.insertBefore(w,e)}(n=document.getElementById("tab-calendar"))==null||n.addEventListener("click",()=>No("calendar")),(a=document.getElementById("tab-list"))==null||a.addEventListener("click",()=>{No("list"),kn()}),(s=document.getElementById("cal-prev-month"))==null||s.addEventListener("click",()=>{Yn.setMonth(Yn.getMonth()-1),Nt()}),(r=document.getElementById("cal-next-month"))==null||r.addEventListener("click",()=>{Yn.setMonth(Yn.getMonth()+1),Nt()}),(o=document.getElementById("cal-today"))==null||o.addEventListener("click",()=>{Yn=new Date,Nt()}),(d=document.getElementById("btn-add-event"))==null||d.addEventListener("click",()=>ps()),(i=document.getElementById("btn-export-events"))==null||i.addEventListener("click",Wd),(l=document.getElementById("btn-import-events"))==null||l.addEventListener("click",()=>document.getElementById("input-import-events-csv").click()),(c=document.getElementById("btn-import-ics-events"))==null||c.addEventListener("click",()=>document.getElementById("input-import-events-ics").click()),(u=document.getElementById("btn-download-events-sample"))==null||u.addEventListener("click",Yd),(p=document.getElementById("input-import-events-csv"))==null||p.addEventListener("change",Jd),(f=document.getElementById("input-import-events-ics"))==null||f.addEventListener("change",Xd),(b=document.getElementById("btn-close-ics-modal-x"))==null||b.addEventListener("click",Nr),(y=document.getElementById("btn-close-ics-modal"))==null||y.addEventListener("click",Nr),(g=document.getElementById("btn-execute-ics-import"))==null||g.addEventListener("click",el),(m=document.getElementById("ics-import-list"))==null||m.addEventListener("change",w=>{if(w.target&&w.target.classList.contains("ics-row-location-select")){const B=w.target,N=B.closest(".ics-row").querySelector(".ics-row-location");B.value&&B.value!=="custom"?N.value=B.value:B.value==="custom"&&(N.value="",N.focus())}});const t=document.getElementById("btn-group-manage");t&&(t.style.display="none"),(h=document.getElementById("btn-toggle-multiselect"))==null||h.addEventListener("click",function(){window.att_multiSelectMode=!window.att_multiSelectMode,window.att_multiSelectMode||window.att_selectedDates.clear(),this.classList.toggle("bg-blue-600",window.att_multiSelectMode),this.classList.toggle("text-white",window.att_multiSelectMode),this.classList.toggle("bg-blue-50",!window.att_multiSelectMode),this.classList.toggle("text-blue-600",!window.att_multiSelectMode),Nt(),window.att_updateMultiselectBar()}),(v=document.getElementById("btn-cal-filter"))==null||v.addEventListener("click",Mo),(E=document.getElementById("btn-cal-filter-clear"))==null||E.addEventListener("click",hr),(k=document.getElementById("btn-list-filter"))==null||k.addEventListener("click",Mo),($=document.getElementById("btn-list-filter-clear"))==null||$.addEventListener("click",hr),(_=document.getElementById("btn-close-filter-modal-x"))==null||_.addEventListener("click",Rs),(S=document.getElementById("btn-close-filter-modal"))==null||S.addEventListener("click",Rs),(x=document.getElementById("btn-apply-filter"))==null||x.addEventListener("click",Ad),(I=document.getElementById("btn-filter-clear"))==null||I.addEventListener("click",hr)}function No(e){const t=document.getElementById("tab-calendar"),n=document.getElementById("tab-list");e==="calendar"?(document.getElementById("calendar-container").classList.remove("hidden"),document.getElementById("list-container").classList.add("hidden"),t.classList.replace("bg-white","bg-green-600"),t.classList.replace("text-green-600","text-white"),n.classList.replace("bg-green-600","bg-white"),n.classList.replace("text-white","text-green-600")):(document.getElementById("calendar-container").classList.add("hidden"),document.getElementById("list-container").classList.remove("hidden"),n.classList.replace("bg-white","bg-green-600"),n.classList.replace("text-green-600","text-white"),t.classList.replace("bg-green-600","bg-white"),t.classList.replace("text-white","text-green-600"))}async function ua(){ee("イベント・出欠データ読み込み中...");try{const{data:e}=await C.from("groups").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});e&&(Dt=e);const{data:t}=await C.from("event_categories").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});t&&t.length>0?St=t:St=[{id:"1",name:"練習"},{id:"2",name:"試合"},{id:"3",name:"イベント"}];const n=new Date,a=new Date(n.getFullYear(),n.getMonth()-6,1),s=new Date(n.getFullYear(),n.getMonth()+7,1),{data:r}=await C.from("events").select("*").gte("start_time",a.toISOString()).lt("start_time",s.toISOString()).order("start_time");r&&(Zt=r);const{data:o}=await C.from("app_users").select("email, name, attribute_id, can_use_attendance");o&&(qn=o);const{data:d}=await C.from("user_attributes").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});d&&(Nn=d);try{const{data:c}=await C.from("event_locations").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});c&&(jn=c)}catch(c){console.warn("event_locations table might not exist yet:",c),jn=[]}const{data:i}=await C.from("user_groups").select("*");i&&(dn=i,ne&&(ao=i.filter(c=>c.user_email===ne.email)));let l=[];if(Zt&&Zt.length>0){const c=Zt.map(p=>p.id),{data:u}=await C.from("attendances").select("*").in("event_id",c);u&&(l=u)}dt=l,ne&&(ar=l.filter(c=>c.user_email===ne.email));try{const{data:c}=await C.from("master_data").select("data").eq("key","ATTENDANCE_DELEGATIONS").single();c&&c.data&&ne&&(Cr=c.data[ne.email]||[])}catch{Cr=[]}}catch(e){console.error("Attendance DB Error:",e)}finally{typeof It=="function"?It():Q()}}function Ld(){const e=document.getElementById("filter-group");e&&(e.innerHTML='<option value="">すべてのグループ</option>'+Dt.map(t=>`<option value="${t.id}">${t.name}</option>`).join(""))}function Bd(){const e=document.getElementById("filter-category");if(!e)return;const t=e.value;e.innerHTML='<option value="">すべてのカテゴリ</option>'+St.map(n=>`<option value="${n.name}">${n.name}</option>`).join(""),St.some(n=>n.name===t)&&(e.value=t)}function Mo(){const e=document.getElementById("filter-modal-content");if(!e)return;let t="";t+='<div class="mb-5">',t+='<h4 class="text-xs font-bold text-gray-400 tracking-wider uppercase mb-2">カテゴリ（複数選択）</h4>',St.length===0?t+='<p class="text-xs text-gray-400">カテゴリが登録されていません</p>':(t+='<div class="grid grid-cols-2 gap-2">',St.forEach(a=>{const s=window.att_selectedCategories.has(a.name)?"checked":"";t+=`
                <label class="flex items-center space-x-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50 p-1.5 rounded transition">
                    <input type="checkbox" class="filter-cat-checkbox w-4 h-4 rounded text-green-600 focus:ring-green-500 border-gray-300" value="${a.name}" ${s}>
                    <span class="select-none">${a.name}</span>
                </label>
            `}),t+="</div>"),t+="</div>",t+='<div class="mb-2">',t+='<h4 class="text-xs font-bold text-gray-400 tracking-wider uppercase mb-2">対象グループ（複数選択）</h4>',t+='<div class="grid grid-cols-2 gap-2">';const n=window.att_selectedGroups.has("all")?"checked":"";t+=`
        <label class="flex items-center space-x-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50 p-1.5 rounded transition font-medium">
            <input type="checkbox" class="filter-group-checkbox w-4 h-4 rounded text-green-600 focus:ring-green-500 border-gray-300" value="all" ${n}>
            <span class="select-none font-semibold text-gray-900">全体（全員対象）</span>
        </label>
    `,Dt.length>0&&Dt.forEach(a=>{const s=window.att_selectedGroups.has(a.id)?"checked":"";t+=`
                <label class="flex items-center space-x-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50 p-1.5 rounded transition">
                    <input type="checkbox" class="filter-group-checkbox w-4 h-4 rounded text-green-600 focus:ring-green-500 border-gray-300" value="${a.id}" ${s}>
                    <span class="select-none">${a.name}</span>
                </label>
            `}),t+="</div>",t+="</div>",e.innerHTML=t,document.getElementById("filter-modal").classList.remove("hidden")}function Rs(){document.getElementById("filter-modal").classList.add("hidden")}function Ad(){const e=document.querySelectorAll(".filter-cat-checkbox"),t=document.querySelectorAll(".filter-group-checkbox");window.att_selectedCategories.clear(),e.forEach(n=>{n.checked&&window.att_selectedCategories.add(n.value)}),window.att_selectedGroups.clear(),t.forEach(n=>{n.checked&&window.att_selectedGroups.add(n.value)}),$i(),Nt(),kn(),Rs()}function hr(){window.att_selectedCategories.clear(),window.att_selectedGroups.clear(),$i(),Nt(),kn(),Rs()}function $i(){const e=window.att_selectedCategories.size+window.att_selectedGroups.size,t=document.getElementById("cal-filter-badge"),n=document.getElementById("btn-cal-filter-clear"),a=document.getElementById("btn-cal-filter"),s=document.getElementById("list-filter-badge"),r=document.getElementById("btn-list-filter-clear"),o=document.getElementById("btn-list-filter");e>0?(t&&(t.textContent=e,t.classList.remove("hidden")),n&&n.classList.remove("hidden"),a&&(a.classList.remove("bg-[#e6e5dd]","hover:bg-[#dcdad2]","text-slate-800"),a.classList.add("bg-green-100","hover:bg-green-200","text-green-800","border-green-300")),s&&(s.textContent=e,s.classList.remove("hidden")),r&&r.classList.remove("hidden"),o&&(o.classList.remove("bg-gray-100","hover:bg-gray-200","text-gray-800"),o.classList.add("bg-green-100","hover:bg-green-200","text-green-800","border-green-300"))):(t&&t.classList.add("hidden"),n&&n.classList.add("hidden"),a&&(a.classList.remove("bg-green-100","hover:bg-green-200","text-green-800","border-green-300"),a.classList.add("bg-[#e6e5dd]","hover:bg-[#dcdad2]","text-slate-800")),s&&s.classList.add("hidden"),r&&r.classList.add("hidden"),o&&(o.classList.remove("bg-green-100","hover:bg-green-200","text-green-800","border-green-300"),o.classList.add("bg-gray-100","hover:bg-gray-200","text-gray-800")))}function Ii(){return Zt.filter(e=>{if(window.att_selectedCategories&&window.att_selectedCategories.size>0&&!window.att_selectedCategories.has(e.category))return!1;if(window.att_selectedGroups&&window.att_selectedGroups.size>0){const t=Ra(e);if(t.ids.length===0){if(!window.att_selectedGroups.has("all"))return!1}else if(!t.ids.some(a=>window.att_selectedGroups.has(a)))return!1}return!0})}function Nt(){const e=Yn.getFullYear(),t=Yn.getMonth();document.getElementById("cal-current-month").textContent=`${e}年${t+1}月`;const n=document.getElementById("calendar-grid");n&&n.classList.remove("gap-1","gap-px","gap-2","p-1","p-2","p-4"),Array.from(n.children).forEach((d,i)=>{i>=7&&n.removeChild(d)});const s=new Date(e,t,1).getDay(),r=new Date(e,t,1-s),o=new Date;for(let d=0;d<42;d++){const i=new Date(r);i.setDate(r.getDate()+d);const l=i.getFullYear(),c=i.getMonth(),u=i.getDate(),p=c===t,f=`${l}-${String(c+1).padStart(2,"0")}-${String(u).padStart(2,"0")}`,b=window.att_multiSelectMode&&window.att_selectedDates.has(f),y=i.getDay(),g=zd(i),m=l===o.getFullYear()&&c===o.getMonth()&&u===o.getDate(),h=document.createElement("div");let v="border-r border-b min-h-[100px] flex flex-col p-0 cursor-pointer";p?g||y===0?v+=" bg-sunday-hatch":y===6?v+=" bg-saturday-hatch":v+=" bg-white":v+=" bg-gray-50 opacity-60",b&&(v="border-2 border-blue-500 min-h-[100px] flex flex-col p-0 bg-blue-50/70 cursor-pointer z-10"),m&&!window.att_multiSelectMode&&(v+=" today-cell-border"),h.className=v,h.onclick=()=>{window.att_multiSelectMode?(window.att_selectedDates.has(f)?window.att_selectedDates.delete(f):window.att_selectedDates.add(f),Nt(),window.att_updateMultiselectBar()):ps(f)};const E=document.createElement("div");let k="text-gray-700";p&&(g||y===0?k="text-red-600 font-bold":y===6&&(k="text-blue-600 font-bold")),E.className=`text-right text-[11px] ${k} mb-0 pr-1 pt-1 leading-none`,E.textContent=u,h.appendChild(E);const $=document.createElement("div");$.className="flex-1 overflow-hidden flex flex-col gap-0";const S=Ii().filter(w=>w.start_time&&w.start_time.startsWith(f)),x=S.slice(0,5),I=S.length>5;if(x.forEach(w=>{const B=document.createElement("div"),N=ar.find(R=>R.event_id===w.id);let D="",P="text-gray-800";if(w.requires_attendance){const R=N?N.status:"未入力";R==="出席"?(D='<span class="inline-block text-[9px] font-bold text-white bg-blue-600 rounded px-0.5 mr-0.5 leading-none shrink-0 align-middle">出</span>',P="text-blue-700 font-bold"):R==="欠席"?(D='<span class="inline-block text-[9px] font-bold text-white bg-gray-400 rounded px-0.5 mr-0.5 leading-none shrink-0 align-middle">欠</span>',P="text-gray-800 opacity-70"):R==="保留"||R==="未定"?(D='<span class="inline-block text-[9px] font-bold text-white bg-amber-500 rounded px-0.5 mr-0.5 leading-none shrink-0 align-middle">保</span>',P="text-gray-800"):(D='<span class="inline-block text-[9px] font-bold text-white bg-red-500 rounded px-0.5 mr-0.5 leading-none shrink-0 align-middle">未</span>',P="text-red-600 font-bold")}const F=St.find(R=>R.name===w.category),T=(F==null?void 0:F.color)||"#bfdbfe",L=(w.title||"").replace(/[\r\n]+/g," ");B.className=`text-[10px] rounded px-0.5 py-px truncate whitespace-nowrap overflow-hidden text-ellipsis w-full text-left cursor-pointer hover:opacity-80 leading-tight mb-0.5 ${P}`,B.style.backgroundColor=T,B.innerHTML=`${D}${L}`,B.title=w.title,B.onclick=R=>{R.stopPropagation(),window.att_openEventDetail(w.id)},$.appendChild(B)}),I){const w=document.createElement("div");w.className="text-[10px] text-gray-500 text-center mt-[1px] cursor-pointer hover:underline",w.textContent=`他 ${S.length-5} 件`,w.onclick=B=>{B.stopPropagation(),alert(`${f} の予定が多すぎます。リストビューで確認してください。`)},$.appendChild(w)}h.appendChild($),n.appendChild(h)}}const so=["日","月","火","水","木","金","土"];function Td(e){const t=new Date(e);if(isNaN(t.getTime()))return e;const n=t.getDate(),a=so[t.getDay()];return`${n}日(${a})`}function Cd(e,t,n){const a=new Date(e);if(isNaN(a.getTime()))return"日時未定";const s=a.getMonth()+1,r=a.getDate(),o=so[a.getDay()],d=`${s}/${r}(${o})`;if(n)return`${d} 終日`;const i=e.substring(11,16);let l="";if(t){const c=new Date(t);isNaN(c.getTime())||(l=` - ${t.substring(11,16)}`)}return`${d}${i}${l}`}function Dd(e){if(!e)return"";const t=new Date(e);if(isNaN(t.getTime()))return"";const n=t.getFullYear(),a=t.getMonth()+1,s=t.getDate(),r=String(t.getHours()).padStart(2,"0"),o=String(t.getMinutes()).padStart(2,"0");return`${n}/${a}/${s} ${r}:${o}`}function kn(){const e=Ii(),t=document.getElementById("event-list-content");if(e.length===0){t.innerHTML='<p class="text-gray-500 p-4">表示するイベントがありません。</p>';return}const n=[...e].sort((d,i)=>d.start_time?i.start_time?d.start_time.localeCompare(i.start_time):-1:1),a={};n.forEach(d=>{const i=d.start_time?d.start_time.split("T")[0]:"未定";a[i]||(a[i]=[]),a[i].push(d)});const s=new Date,r=`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`;let o="";Object.keys(a).forEach(d=>{const i=a[d];let l="日時未定",c="";d!=="未定"&&(l=Td(d),d===r&&(c=`<span class="ml-2 bg-green-600 text-white text-xs px-2.5 py-0.5 rounded-full font-bold shadow-sm">${new Date(d).getDate()}日(今日)</span>`)),o+=`
        <div class="space-y-2 mb-4">
            <div class="flex items-center text-sm font-bold text-gray-700 border-b border-gray-200 pb-1 px-1">
                <span>${l}</span>
                ${c}
            </div>
        `,i.forEach(u=>{const p=Ra(u);p.name,p.color;const f=St.find($=>$.name===u.category),b=(f==null?void 0:f.color)||"#bfdbfe",y=ar.find($=>$.event_id===u.id);let g=y&&y.status?y.status:"未回答";g==="未定"&&(g="保留");const m=Cd(u.start_time,u.end_time,u.is_all_day);let h="不明";if(u.created_by){const $=qn.find(_=>_.email===u.created_by);h=$&&$.name||u.created_by.split("@")[0]}const v=Dd(u.created_at),E=u.created_by?`
                <div class="flex items-center text-gray-400 text-[10px] mt-1 space-x-1">
                    <span class="w-4 h-4 rounded-full bg-green-50 flex items-center justify-center text-[10px] text-green-700 font-bold">👤</span>
                    <span>${h} ${v}</span>
                </div>
            `:"";let k="";if(u.requires_attendance){const $=u.attendance_deadline?new Date>new Date(u.attendance_deadline):!1;let _="bg-gray-100 text-gray-600",S="";if($)S="回答期限切れ",_="bg-gray-200 text-gray-500";else if(u.attendance_deadline){const w=new Date(u.attendance_deadline),B=w.getMonth()+1,N=w.getDate(),D=String(w.getHours()).padStart(2,"0"),P=String(w.getMinutes()).padStart(2,"0");S=`回答期限: ${B}/${N} ${D}:${P}`}const x=S?`<span class="text-[10px] px-1.5 py-0.5 rounded ${_} font-semibold">${S}</span>`:"";let I="";g==="出席"?I='<div class="flex items-center justify-center w-5 h-5 bg-green-600 text-white rounded-full text-[10px] font-bold shadow-sm" title="出席">O</div>':g==="欠席"?I='<div class="flex items-center justify-center w-5 h-5 bg-black text-white rounded text-[10px] font-bold shadow-sm" title="欠席">X</div>':g==="保留"?I='<div class="flex items-center justify-center w-5 h-5 bg-yellow-600 text-white rounded-full text-[10px] font-bold shadow-sm" title="保留">-</div>':I='<div class="flex items-center justify-center w-5 h-5 bg-red-600 text-white rounded-full text-[10px] font-bold shadow-sm animate-pulse" title="未回答">?</div>',k=`
                    <div class="flex items-center space-x-2 shrink-0">
                        ${x}
                        ${I}
                    </div>
                `}o+=`
            <div class="p-2 px-3 border border-gray-200/60 rounded-lg hover:shadow-md transition bg-white flex flex-col justify-between cursor-pointer relative shadow-sm" onclick="window.att_openEventDetail('${u.id}')">
                
                <!-- カード上部（タイトルと右上バッジ） -->
                <div class="flex justify-between items-start mb-1 gap-2">
                    <h3 class="font-bold text-sm md:text-base text-gray-800 flex items-center pr-2">
                        <span class="mr-1 text-base">📅</span>
                        <span>${u.title}</span>
                    </h3>
                    ${k}
                </div>

                <!-- カード中部（カテゴリと詳細） -->
                <div class="flex flex-wrap items-center gap-2 text-[11px] md:text-xs text-gray-600">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold" style="background-color: ${b}; color: #1f2937">${u.category||"イベント"}</span>
                    ${Ei(p)}
                    <span class="flex items-center space-x-1">
                        <span>🕒</span>
                        <span>${m}</span>
                    </span>
                    <span class="flex items-center space-x-0.5">
                        <span>📍</span>
                        <span>${ki(u.location)}</span>
                    </span>
                </div>

                <!-- カード下部（登録者と詳細矢印） -->
                <div class="flex justify-between items-end mt-1">
                    ${E}
                    <!-- 詳細矢印 (緑の右向き) -->
                    <div class="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center hover:bg-green-100 transition absolute right-2 bottom-2">
                        <span class="text-green-700 text-[10px] font-bold leading-none">&#10095;</span>
                    </div>
                </div>

            </div>
            `}),o+="</div>"}),t.innerHTML=o}function ps(e="",t=null,n=!1,a=null){let s="";t&&(s=t.title.replace(/"/g,"&quot;"),n||(s+=" (コピー)"));const r=!t&&!n;a&&a.length>0?Re=[...a]:t?Re=[t.start_time.split("T")[0]]:e?Re=[e]:Re=[new Date().toISOString().split("T")[0]],window.att_modalSelectedDates=Re,window.att_isEditingModal=n;const o=t&&t.start_time&&!t.is_all_day?t.start_time.split("T")[1].substring(0,5):r?"12:30":"",d=t&&t.end_time&&!t.is_all_day?t.end_time.split("T")[1].substring(0,5):r?"17:00":"",i=t?t.is_all_day:!1,l=t?t.category:"",c=t?(t.location||"").replace(/"/g,"&quot;"):"",u=t?(t.description||"").replace(/</g,"&lt;").replace(/>/g,"&gt;"):"",p=t?t.requires_attendance:!0,f=t?t.require_detailed_attendance:!1,b=o?o.split(":")[0]:"",y=o?o.split(":")[1]:"",g=d?d.split(":")[0]:"",m=d?d.split(":")[1]:"",h=!c||!jn.some(M=>(M.url?`${M.name} ${M.url}`:M.name)===c);let v="",E="";if(c){const M=c.match(/(https?:\/\/[^\s\<\>\"]+)/);M?(E=M[0],v=c.replace(E,"").trim()):v=c}const k=!!(t&&t.attendance_deadline&&t.attendance_deadline!==vn(t.start_time.split("T")[0])),$=vn(Re[0])?vn(Re[0]).split("T")[0]:"",_=t&&t.attendance_deadline?t.attendance_deadline.split("T")[0]:$,S=t&&t.attendance_deadline?t.attendance_deadline.split("T")[1].substring(0,5):"12:00",x=S?S.split(":")[0]:"12",I=S?S.split(":")[1]:"00",w=M=>'<option value="">--</option>'+Array.from({length:24},(q,V)=>String(V).padStart(2,"0")).map(q=>`<option value="${q}" ${q===M?"selected":""}>${q}</option>`).join(""),B=M=>'<option value="">--</option>'+Array.from({length:60},(q,V)=>String(V).padStart(2,"0")).map(q=>`<option value="${q}" ${q===M?"selected":""}>${q}</option>`).join(""),N=t?t.target_group_ids&&t.target_group_ids.length>0?t.target_group_ids:t.target_group_id?[t.target_group_id]:[]:[],D=n?"イベントを編集":t?"イベントを複製":"新規イベント登録",P=`
        <div class="border p-2 rounded max-h-32 overflow-y-auto space-y-1 bg-white">
            <label class="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" id="ev-group-all" value="all" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500" ${N.length===0?"checked":""}>
                <span class="text-xs font-medium">全体</span>
            </label>
            ${Dt.map(M=>`
                <label class="flex items-center space-x-2 cursor-pointer">
                    <input type="checkbox" name="ev-group-cb" value="${M.id}" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500" ${N.includes(M.id)?"checked":""}>
                    <span class="text-xs">${M.name}</span>
                </label>
            `).join("")}
        </div>
    `;let F="";n?F=`
            <div>
                <label class="text-xs font-bold text-gray-600">日付*</label>
                <div id="ev-dates-container" class="mt-1">
                    <input type="date" value="${Re[0]}" class="w-full border p-1.5 rounded text-xs px-1" onchange="window.att_onSingleDateChange(this.value)">
                </div>
            </div>
        `:F=`
            <div>
                <label class="text-xs font-bold text-gray-600">日付*</label>
                <div id="ev-dates-container" class="space-y-1.5 max-h-32 overflow-y-auto border p-2 rounded bg-gray-50 mt-1">
                    <!-- Rendered by renderDateRows() -->
                </div>
                <button type="button" onclick="window.att_addDateRow()" class="mt-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-2.5 py-1 rounded text-xs font-bold flex items-center space-x-1 transition shadow-sm border border-gray-200">
                    <span>＋ 日付を追加</span>
                </button>
            </div>
        `;const T=`
    <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100] p-4">
        <div class="bg-white p-6 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col text-sm text-gray-800">
            <h3 class="text-lg font-bold mb-3 shrink-0">${D}</h3>
            <div class="space-y-3 overflow-y-auto pr-1 flex-1">
                <div>
                    <label class="text-xs font-bold text-gray-600">イベント名*</label>
                    <input type="text" id="ev-title" value="${s}" placeholder="イベント名" class="w-full border p-1.5 rounded text-xs">
                </div>
                
                <!-- Date input block -->
                ${F}
                
                <!-- Time and AllDay Row -->
                <div class="flex space-x-4 items-end">
                    <div id="ev-time-container" class="flex-1 ${i?"opacity-50":""}">
                        <label class="text-xs font-bold text-gray-600">開始時間</label>
                        <div class="flex items-center space-x-1 mt-1">
                            <select id="ev-time-h" class="w-full border py-1.5 px-1.5 rounded text-xs bg-white" ${i?"disabled":""}>${w(b)}</select>
                            <span class="font-bold text-gray-500">:</span>
                            <select id="ev-time-m" class="w-full border py-1.5 px-1.5 rounded text-xs bg-white" ${i?"disabled":""}>${B(y)}</select>
                        </div>
                    </div>
                    <div id="ev-end-time-container" class="flex-1 ${i?"opacity-50":""}">
                        <label class="text-xs font-bold text-gray-600">終了時間</label>
                        <div class="flex items-center space-x-1 mt-1">
                            <select id="ev-end-time-h" class="w-full border py-1.5 px-1.5 rounded text-xs bg-white" ${i?"disabled":""}>${w(g)}</select>
                            <span class="font-bold text-gray-500">:</span>
                            <select id="ev-end-time-m" class="w-full border py-1.5 px-1.5 rounded text-xs bg-white" ${i?"disabled":""}>${B(m)}</select>
                        </div>
                    </div>
                    <div class="flex items-center space-x-2 pb-1.5">
                        <input type="checkbox" id="ev-all-day" class="w-4 h-4 text-blue-600 cursor-pointer rounded border-gray-300 focus:ring-blue-500" ${i?"checked":""} onchange="['ev-time-h','ev-time-m','ev-end-time-h','ev-end-time-m'].forEach(id=>{const el=document.getElementById(id); el.disabled=this.checked; if(this.checked)el.value='';}); document.getElementById('ev-time-container').classList.toggle('opacity-50', this.checked); document.getElementById('ev-end-time-container').classList.toggle('opacity-50', this.checked);">
                        <label for="ev-all-day" class="font-bold text-gray-700 text-xs cursor-pointer select-none">終日</label>
                    </div>
                </div>
                
                <div class="flex space-x-2 pb-2 mb-2 border-b">
                    <div class="w-1/2">
                        <label class="text-xs font-bold text-gray-600">出欠設定</label>
                        <select id="ev-attendance-type" class="w-full border p-1.5 rounded font-bold text-xs bg-white" onchange="document.getElementById('ev-deadline-container').style.display = this.value === 'none' ? 'none' : 'block';">
                            <option value="none" ${p?"":"selected"}>なし</option>
                            <option value="simple" ${p&&!f?"selected":""}>簡易</option>
                            <option value="detailed" ${p&&f?"selected":""}>詳細 (車・同伴者)</option>
                        </select>
                    </div>
                    
                    <div class="w-1/2" id="ev-deadline-container" style="display: ${p?"block":"none"}">
                        <div class="flex items-center justify-between mb-0.5">
                            <label class="text-xs font-bold text-gray-600">回答期限</label>
                            <div class="flex items-center space-x-1">
                                <input type="checkbox" id="ev-deadline-custom-cb" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5 cursor-pointer" ${k?"checked":""} onchange="window.att_toggleDeadlineCustom(this.checked)">
                                <label for="ev-deadline-custom-cb" class="text-[11px] font-bold text-gray-500 cursor-pointer select-none">個別指定</label>
                            </div>
                        </div>
                        
                        <!-- Custom Deadline Inputs -->
                        <div id="ev-deadline-custom-inputs" class="flex items-center space-x-0.5 ${k?"":"hidden"}">
                            <input type="date" id="ev-deadline-date" value="${_}" class="w-[50%] border p-1.5 rounded text-xs px-1" onchange="this.blur()">
                            <select id="ev-deadline-time-h" class="w-[25%] border py-1.5 px-1 rounded text-xs bg-white">${w(x)}</select>
                            <span class="font-bold text-gray-500">:</span>
                            <select id="ev-deadline-time-m" class="w-[25%] border py-1.5 px-1 rounded text-xs bg-white">${B(I)}</select>
                        </div>
                        
                        <!-- Default Deadline Auto Label -->
                        <div id="ev-deadline-auto-preview" class="text-[11px] text-gray-600 bg-gray-50 border border-dashed border-gray-200 rounded p-1.5 font-medium leading-normal ${k?"hidden":""}">
                        </div>
                    </div>
                </div>

                <div class="flex space-x-2">
                    <div class="w-1/2">
                        <label class="text-xs font-bold text-gray-600">カテゴリ</label>
                        <select id="ev-category" class="w-full border p-1.5 rounded text-xs bg-white">
                            ${St.map(M=>`<option value="${M.name}" ${M.name===l?"selected":""}>${M.name}</option>`).join("")}
                        </select>
                    </div>
                    <div class="w-1/2 flex flex-col">
                        <label class="text-xs font-bold text-gray-600 mb-1">対象グループ</label>
                        ${P}
                    </div>
                </div>
                
                <!-- Place selection using Master Data -->
                <div class="flex flex-col space-y-1.5">
                    <label class="text-xs font-bold text-gray-600">場所</label>
                    <select id="ev-location-select" class="w-full border p-1.5 rounded text-xs font-medium bg-white" onchange="window.att_onLocationSelectChange(this.value)">
                        <option value="custom">-- 直接入力 / 新規マスタ追加 --</option>
                        ${jn.map(M=>{const q=M.url?`${M.name} ${M.url}`:M.name;return`<option value="${q}" ${c===q?"selected":""}>${M.name}${M.url?" (URLあり)":""}</option>`}).join("")}
                    </select>
                    
                    <!-- Direct Input & Inline Master Register container -->
                    <div id="ev-location-custom-container" class="border p-2.5 rounded bg-gray-50 space-y-2 mt-1 ${h?"":"hidden"}">
                        <div class="flex space-x-2">
                            <div class="flex-1">
                                <label class="text-[10px] font-bold text-gray-500">場所名</label>
                                <input type="text" id="ev-location-custom-name" value="${v}" placeholder="例: 〇〇グラウンド" class="w-full border p-1 rounded text-xs bg-white">
                            </div>
                            <div class="flex-1">
                                <label class="text-[10px] font-bold text-gray-500">URL (Google Map 等、任意)</label>
                                <input type="text" id="ev-location-custom-url" value="${E}" placeholder="https://..." class="w-full border p-1 rounded text-xs bg-white">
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
                    <textarea id="ev-description" placeholder="説明" class="w-full border p-1.5 rounded text-xs" rows="3">${u}</textarea>
                </div>
            </div>
            <div class="flex justify-end space-x-3 mt-4 pt-4 border-t shrink-0">
                <button onclick="window.att_closeModal()" class="bg-gray-300 hover:bg-gray-400 px-4 py-1.5 rounded font-bold text-xs">キャンセル</button>
                <button onclick="window.att_saveEvent(${n?`'${t.id}'`:"null"})" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded font-bold text-xs shadow">${n?"更新":"保存"}</button>
            </div>
        </div>
    </div>`;document.getElementById("attendance-modals").innerHTML=T,Un(),n||gs();const L=document.getElementById("ev-group-all"),R=document.querySelectorAll('input[name="ev-group-cb"]');L.addEventListener("change",function(){this.checked&&R.forEach(M=>M.checked=!1)}),R.forEach(M=>{M.addEventListener("change",function(){this.checked&&(L.checked=!1)})})}async function Nd(e=null){var B,N,D,P,F,T;const t=document.getElementById("ev-title").value.trim(),n=document.querySelectorAll('#ev-dates-container input[type="date"]'),a=Array.from(n).map(L=>L.value).filter(Boolean);if(!t)return alert("イベント名は必須です");if(a.length===0)return alert("日付を1つ以上指定してください");const s=document.getElementById("ev-time-h").value,r=document.getElementById("ev-time-m").value;let o="";(s||r)&&(o=`${s||"00"}:${r||"00"}`);const d=document.getElementById("ev-end-time-h").value,i=document.getElementById("ev-end-time-m").value;let l="";(d||i)&&(l=`${d||"00"}:${i||"00"}`);const c=document.getElementById("ev-all-day").checked,u=document.getElementById("ev-category").value,p=document.getElementById("ev-description").value,f=document.getElementById("ev-location-select");let b="";if(f)if(f.value==="custom"){const L=((B=document.getElementById("ev-location-custom-name"))==null?void 0:B.value.trim())||"",R=((N=document.getElementById("ev-location-custom-url"))==null?void 0:N.value.trim())||"";b=R?`${L} ${R}`:L}else b=f.value;const y=document.getElementById("ev-attendance-type").value,g=y!=="none",m=y==="detailed",h=((D=document.getElementById("ev-deadline-custom-cb"))==null?void 0:D.checked)||!1,v=(P=document.getElementById("ev-deadline-date"))==null?void 0:P.value,E=(F=document.getElementById("ev-deadline-time-h"))==null?void 0:F.value,k=(T=document.getElementById("ev-deadline-time-m"))==null?void 0:T.value,$=document.getElementById("ev-group-all").checked;let _=[];$||document.querySelectorAll('input[name="ev-group-cb"]:checked').forEach(L=>_.push(L.value));const S=_.length>0?_[0]:null,x=L=>new Promise(R=>setTimeout(R,L)),I=3;let w=0;for(;w<I;){w++,w>1?(ee(`通信リトライ中 (${w-1}/${I-1}回目)...`),await x(1500)):ee("イベント保存中...");try{if(e){const L=a[0],R=`${L}T${o||"00:00"}:00`;let M=null;l&&(M=`${L}T${l}:00`);let q=null;g&&(h?v&&E&&k&&(q=`${v}T${E}:${k}:00`):q=vn(L));const V={title:t,category:u,description:p,location:b,start_time:R,end_time:M,is_all_day:c,requires_attendance:g,require_detailed_attendance:m,attendance_deadline:q,target_group_id:S,target_group_ids:_.length>0?_:null},{error:U}=await C.from("events").update(V).eq("id",e);if(U)throw U;await xe("UPDATE_EVENT",`イベント「${t}」を更新しました`)}else{const L=a.map(M=>{const q=`${M}T${o||"00:00"}:00`;let V=null;l&&(V=`${M}T${l}:00`);let U=null;return g&&(h?v&&E&&k&&(U=`${v}T${E}:${k}:00`):U=vn(M)),{title:t,category:u,description:p,location:b,start_time:q,end_time:V,is_all_day:c,requires_attendance:g,require_detailed_attendance:m,attendance_deadline:U,target_group_id:S,target_group_ids:_.length>0?_:null,created_by:ne==null?void 0:ne.email}}),{error:R}=await C.from("events").insert(L);if(R)throw R;await xe("CREATE_EVENT",`イベント「${t}」を${L.length}件作成しました`)}await ua(),Nt(),document.getElementById("list-container").classList.contains("hidden")||kn(),!e&&typeof window.att_clearDateSelection=="function"&&window.att_clearDateSelection(),window.att_closeModal();break}catch(L){console.error(`Save Event Attempt ${w} Error:`,L);const R=L.message==="Load failed"||L.message==="Failed to fetch"||!L.code;if(w<I&&R)continue;{let M=L.message||String(L);L.details&&(M+=`
Details: `+L.details),L.hint&&(M+=`
Hint: `+L.hint),L.code&&(M+=`
Code: `+L.code),alert("保存エラー: "+M+`
（ネットワーク接続をご確認のうえ、再度お試しください）`);break}}}Q()}async function Md(e){if(confirm("このイベントを削除しますか？")){ee("イベント削除中...");try{await C.from("events").delete().eq("id",e),await xe("DELETE_EVENT",`イベント(ID:${e})を削除しました`),await ua(),Nt(),kn(),window.att_closeModal()}catch(t){console.error(t)}finally{Q()}}}function Si(e,t,n=!1){const a=t.ids.length===0||ao.some(l=>t.ids.includes(l.group_id)),s=qn.find(l=>l.email===ne.email),r=s?s.can_use_attendance!==!1:!0,o=[];r&&o.push({email:ne.email,name:"自分 ( "+((ne==null?void 0:ne.name)||ne.email.split("@")[0])+" )",canAttend:a}),Cr.forEach(l=>{const c=qn.find(u=>u.email===l);if(c&&c.can_use_attendance!==!1){const u=t.ids.length===0||dn.some(p=>t.ids.includes(p.group_id)&&p.user_email===l);o.push({email:l,name:c.name||l.split("@")[0],canAttend:u})}});let d=!1;return{formsHtml:o.map((l,c)=>{if(!l.canAttend)return`<div class="p-3 bg-gray-50 border rounded mb-2">
                <h4 class="font-bold text-gray-700 mb-1">${l.name}</h4>
                <p class="text-xs text-red-500">※対象グループに所属していないため入力できません</p>
            </div>`;d=!0;const u=dt.find(y=>y.event_id===e.id&&y.user_email===l.email)||{};let p=u.status||"未回答";p==="未定"&&(p="保留");let f="否",b=u.comment||"";return b.startsWith("[荷物車:可]")?(f="可",b=b.substring(8)):b.startsWith("[荷物車:否]")&&(f="否",b=b.substring(8)),`
        <div class="p-3 bg-blue-50 border border-blue-100 rounded mb-3" data-target-email="${l.email}">
            <h4 class="font-bold text-blue-800 mb-2 border-b border-blue-200 pb-1">${l.name}</h4>
            <div>
                <label class="block text-xs font-bold text-gray-700 mb-1">ステータス*</label>
                <select id="att-status-${c}" class="w-full border p-1.5 rounded text-sm font-bold" ${n?"disabled":""}>
                    <option value="未回答" ${p==="未回答"?"selected":""}>未回答</option>
                    <option value="出席" ${p==="出席"?"selected":""}>出席</option>
                    <option value="欠席" ${p==="欠席"?"selected":""}>欠席</option>
                    <option value="保留" ${p==="保留"?"selected":""}>保留</option>
                </select>
            </div>
            ${e.require_detailed_attendance?`
                <div class="flex items-center space-x-2 mt-2">
                    <div class="w-1/3">
                        <label class="block text-xs font-bold text-gray-700 mb-1">車出し可否</label>
                        <select id="att-car-flag-${c}" class="w-full border p-1.5 rounded text-sm font-bold" onchange="const isCar = this.value === '可'; document.getElementById('att-car-cap-${c}').disabled = !isCar; document.getElementById('att-luggage-flag-${c}').disabled = !isCar; if(isCar && document.getElementById('att-car-cap-${c}').value == 0) document.getElementById('att-car-cap-${c}').value = 1;" ${n?"disabled":""}>
                            <option value="否" ${!u.car_capacity||u.car_capacity===0?"selected":""}>否</option>
                            <option value="可" ${u.car_capacity>0?"selected":""}>可</option>
                        </select>
                    </div>
                    <div class="w-1/3">
                        <label class="block text-xs font-bold text-gray-700 mb-1">乗車可能人数</label>
                        <input type="number" id="att-car-cap-${c}" value="${u.car_capacity||0}" min="0" class="w-full border p-1.5 rounded text-sm" ${n||!u.car_capacity||u.car_capacity===0?"disabled":""}>
                    </div>
                    <div class="w-1/3">
                        <label class="block text-xs font-bold text-gray-700 mb-1">荷物車対応</label>
                        <select id="att-luggage-flag-${c}" class="w-full border p-1.5 rounded text-sm font-bold" ${n||!u.car_capacity||u.car_capacity===0?"disabled":""}>
                            <option value="否" ${f==="否"?"selected":""}>否</option>
                            <option value="可" ${f==="可"?"selected":""}>可</option>
                        </select>
                    </div>
                </div>
                <div class="mt-2">
                    <label class="block text-xs font-bold text-gray-700 mb-1">同伴者 (例: 父、母、弟)</label>
                    <input type="text" id="att-acc-${c}" value="${u.accompanying_persons||""}" class="w-full border p-1.5 rounded text-sm" ${n?"disabled":""}>
                </div>
            `:""}
            <div class="mt-2">
                <label class="block text-xs font-bold text-gray-700 mb-1">コメント ${n?'<span class="text-red-500 font-normal">(期限後も修正可)</span>':""}</label>
                <textarea id="att-comment-${c}" class="w-full border p-1.5 rounded text-sm" rows="1">${b}</textarea>
            </div>
        </div>`}).join(""),hasAnyForm:d}}window.att_openEventDetail=window.openEventDetailModal=function(e,t="basic"){const n=Zt.find(T=>T.id===e);if(!n)return;const a=Ra(n);a.name,a.color;const s=St.find(T=>T.name===n.category),r=(s==null?void 0:s.color)||"#bfdbfe";let o="日時未定";n.is_all_day&&n.start_time?o=n.start_time.substring(0,10)+" (終日)":n.start_time&&(o=n.start_time.substring(0,16).replace("T"," "),n.end_time&&(o+=" 〜 "+n.end_time.substring(11,16)));const d=ar.find(T=>T.event_id===n.id)||{};let i=d&&d.status?d.status:"未回答";i==="未定"&&(i="保留");const l=n.attendance_deadline?new Date>new Date(n.attendance_deadline):!1;let c=n.attendance_deadline?n.attendance_deadline.replace("T"," ").substring(0,16):"設定なし";a.ids.length===0||ao.some(T=>a.ids.includes(T.group_id));let u=[];if(a.ids.length===0)u=qn.filter(T=>T.can_use_attendance!==!1);else{const T=dn.filter(M=>a.ids.includes(M.group_id)).map(M=>M.user_email),R=dt.filter(M=>M.event_id===n.id).map(M=>M.user_email);u=qn.filter(M=>M.can_use_attendance!==!1&&(T.includes(M.email)||R.includes(M.email)))}window.att_statusViewType||(window.att_statusViewType="group"),window.att_statusFilter||(window.att_statusFilter="all");const p=window.att_statusViewType==="group";let f=0,b=0,y=0;u.forEach(T=>{const L=dt.find(R=>R.event_id===n.id&&R.user_email===T.email);L&&L.status==="出席"?f++:L&&L.status==="欠席"?b++:y++});const g=[];p?Dt.forEach(T=>{const L=dn.filter(K=>K.group_id===T.id).map(K=>K.user_email),R=u.filter(K=>L.includes(K.email));let M=0,q=0,V=0,U=!1;R.forEach(K=>{const A=dt.find(j=>j.event_id===n.id&&j.user_email===K.email);A&&A.status&&A.status!=="未回答"?(U=!0,A.status==="出席"?M++:A.status==="欠席"?q++:V++):V++}),U&&g.push({name:T.name,attending:M,absent:q,pending:V})}):Nn.forEach(T=>{const L=u.filter(U=>U.attribute_id===T.id);let R=0,M=0,q=0,V=!1;L.forEach(U=>{const K=dt.find(A=>A.event_id===n.id&&A.user_email===U.email);K&&K.status&&K.status!=="未回答"?(V=!0,K.status==="出席"?R++:K.status==="欠席"?M++:q++):q++}),V&&g.push({name:T.name,attending:R,absent:M,pending:q})});const m=`
        <div class="flex items-center space-x-1 mb-4 p-1 bg-gray-100/80 rounded-lg w-fit shrink-0">
            <button onclick="window.att_setStatusViewType('${n.id}', 'group')" class="px-4 py-1.5 rounded-md text-xs font-bold transition shadow-sm ${p?"bg-green-600 text-white":"text-gray-600 hover:text-gray-900"}">📂 グループ別</button>
            <button onclick="window.att_setStatusViewType('${n.id}', 'attribute')" class="px-4 py-1.5 rounded-md text-xs font-bold transition shadow-sm ${p?"text-gray-600 hover:text-gray-900":"bg-green-600 text-white"}">👥 属性別</button>
        </div>
    `,h=p?"※出欠の入力があるグループのみ表示しています。":"※出欠の入力がある属性のみ表示しています。";let v=`
        <tr class="bg-gray-50/50 font-bold border-b border-gray-200">
            <td class="px-4 py-2.5 text-gray-800">全体</td>
            <td class="px-4 py-2.5 text-center text-green-600 font-extrabold">${f}</td>
            <td class="px-4 py-2.5 text-center text-red-500 font-extrabold">${b}</td>
            <td class="px-4 py-2.5 text-center text-gray-600">${y}</td>
        </tr>
    `;g.length===0?v+=`
            <tr>
                <td colspan="4" class="px-4 py-6 text-center text-gray-400 text-xs">出欠の入力がある${p?"グループ":"属性"}はありません。</td>
            </tr>
        `:v+=g.map(T=>`
            <tr class="border-b border-gray-100 hover:bg-gray-50/30 transition">
                <td class="px-4 py-2.5 text-gray-700 font-semibold text-xs">${T.name}</td>
                <td class="px-4 py-2.5 text-center text-green-600 font-bold text-xs">${T.attending}</td>
                <td class="px-4 py-2.5 text-center text-red-500 font-bold text-xs">${T.absent}</td>
                <td class="px-4 py-2.5 text-center text-gray-500 text-xs">${T.pending}</td>
            </tr>
        `).join("");const E=`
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
                    ${v}
                </tbody>
            </table>
        </div>
        <p class="text-[10px] text-gray-400 font-semibold mb-4">${h}</p>
    `,k=u.filter(T=>{const L=dt.find(M=>M.event_id===n.id&&M.user_email===T.email),R=(L==null?void 0:L.status)||"未回答";return window.att_statusFilter==="all"?!0:window.att_statusFilter==="answered"?R==="出席"||R==="欠席"||R==="保留"||R==="未定":window.att_statusFilter==="attending"?R==="出席":window.att_statusFilter==="absent"?R==="欠席":window.att_statusFilter==="pending"?R==="保留"||R==="未定":window.att_statusFilter==="unanswered"?R==="未回答"||!R:!0});window.att_statusSortKey||(window.att_statusSortKey="default"),window.att_statusSortOrder||(window.att_statusSortOrder="asc");const $=window.att_statusSortKey,_=window.att_statusSortOrder;$!=="default"&&k.sort((T,L)=>{var q,V;let R,M;if($==="name")R=T.name||T.email.split("@")[0],M=L.name||L.email.split("@")[0];else if($==="group")if(p){const U=dn.filter(A=>A.user_email===T.email).map(A=>A.group_id);R=Dt.filter(A=>U.includes(A.id)).map(A=>A.name).join(", ")||"-";const K=dn.filter(A=>A.user_email===L.email).map(A=>A.group_id);M=Dt.filter(A=>K.includes(A.id)).map(A=>A.name).join(", ")||"-"}else R=((q=Nn.find(U=>U.id===T.attribute_id))==null?void 0:q.name)||"-",M=((V=Nn.find(U=>U.id===L.attribute_id))==null?void 0:V.name)||"-";else if($==="status"){const U=K=>{const A=dt.find(W=>W.event_id===n.id&&W.user_email===K.email),j=(A==null?void 0:A.status)||"未回答";return j==="出席"?1:j==="保留"||j==="未定"?2:j==="未回答"?3:j==="欠席"?4:5};R=U(T),M=U(L)}else if($==="comment"){const U=K=>{const A=dt.find(re=>re.event_id===n.id&&re.user_email===K.email);if(!A||!A.status||A.status==="未回答")return"";let j=A.comment||"",W="否";j.startsWith("[荷物車:可]")?(W="可",j=j.substring(8)):j.startsWith("[荷物車:否]")&&(W="否",j=j.substring(8));let de=[];return n.require_detailed_attendance&&(A.accompanying_persons&&de.push(`同伴: ${A.accompanying_persons}`),A.car_capacity&&A.car_capacity>0&&(de.push(`車出: 可[${A.car_capacity}人]`),de.push(`荷物車: ${W}`))),j.trim()&&de.push(`メモ: ${j.trim()}`),de.join(", ")};R=U(T),M=U(L)}else if($==="updated_at"){const U=dt.find(A=>A.event_id===n.id&&A.user_email===T.email),K=dt.find(A=>A.event_id===n.id&&A.user_email===L.email);R=U?new Date(U.updated_at).getTime():0,M=K?new Date(K.updated_at).getTime():0}return R<M?_==="asc"?-1:1:R>M?_==="asc"?1:-1:0});const x=[{type:"all",label:"すべて"},{type:"answered",label:"回答済"},{type:"attending",label:"出席"},{type:"absent",label:"欠席"},{type:"pending",label:"保留"},{type:"unanswered",label:"未回答"}].map(T=>{const L=window.att_statusFilter===T.type;return`<button onclick="window.att_setStatusFilter('${n.id}', '${T.type}')" class="px-2.5 py-1 rounded-full text-xs font-bold transition ${L?"bg-blue-600 text-white shadow-sm":"bg-gray-100 text-gray-600 hover:bg-gray-200"}">${T.label}</button>`}).join(" ");let I="";k.length===0?I=`
            <tr>
                <td colspan="5" class="px-4 py-6 text-center text-gray-400 text-xs">該当するメンバーはいません。</td>
            </tr>
        `:I=k.map(T=>{var de;const L=T.name||T.email.split("@")[0];let R="-";if(p){const re=dn.filter(le=>le.user_email===T.email).map(le=>le.group_id);R=Dt.filter(le=>re.includes(le.id)).map(le=>le.name).join(", ")||"-"}else R=((de=Nn.find(re=>re.id===T.attribute_id))==null?void 0:de.name)||"-";const M=dt.find(re=>re.event_id===n.id&&re.user_email===T.email);let q=(M==null?void 0:M.status)||"未回答";q==="未定"&&(q="保留");let V="";q==="出席"?V='<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-green-100 text-green-800 border border-green-200">🟢 参加</span>':q==="欠席"?V='<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-red-100 text-red-800 border border-red-200">❌ 不参加</span>':q==="保留"?V='<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-yellow-100 text-yellow-800 border border-yellow-200">❓ 未定/その他</span>':V='<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-gray-100 text-gray-500 border border-gray-200">❓ 未定/その他</span>';let U=(M==null?void 0:M.comment)||"",K="否";U.startsWith("[荷物車:可]")?(K="可",U=U.substring(8)):U.startsWith("[荷物車:否]")&&(K="否",U=U.substring(8));let A=[];M&&M.status&&M.status!=="未回答"&&(n.require_detailed_attendance&&(M.accompanying_persons&&A.push(`同伴: ${M.accompanying_persons}`),M.car_capacity&&M.car_capacity>0&&(A.push(`車出: 可[${M.car_capacity}人]`),A.push(`荷物車: ${K}`))),U.trim()&&A.push(`メモ: ${U.trim()}`));const j=A.length>0?A.join(", "):"-",W=M?_i(M.updated_at):"-";return`
                <tr class="hover:bg-gray-50/50 border-b border-gray-100 transition">
                    <td class="px-4 py-2 font-bold text-gray-800 text-[11px]">${L}</td>
                    <td class="px-4 py-2 text-gray-500 text-[11px] font-semibold">${R}</td>
                    <td class="px-4 py-2">${V}</td>
                    <td class="px-4 py-2 text-gray-600 text-[11px] max-w-[180px] truncate" title="${j}">${j}</td>
                    <td class="px-4 py-2 text-gray-400 text-[11px] font-semibold">${W}</td>
                </tr>
            `}).join("");const w=T=>$!==T?'<span class="text-gray-300 ml-1">⇅</span>':_==="asc"?'<span class="text-blue-600 ml-1">▲</span>':'<span class="text-blue-600 ml-1">▼</span>',B=`
        <div class="mt-4 border-t pt-4">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                <h4 class="font-bold text-gray-700 text-xs shrink-0">参加者リスト</h4>
                <div class="flex flex-wrap items-center gap-2">
                    <div class="flex items-center space-x-1">
                        ${x}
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
                            <th onclick="window.att_toggleSort('${n.id}', 'name')" class="px-4 py-2 font-bold text-gray-600 text-left text-xs cursor-pointer hover:bg-gray-100 transition">名前 ${w("name")}</th>
                            <th onclick="window.att_toggleSort('${n.id}', 'group')" class="px-4 py-2 font-bold text-gray-600 text-left text-xs cursor-pointer hover:bg-gray-100 transition">${p?"グループ":"属性"} ${w("group")}</th>
                            <th onclick="window.att_toggleSort('${n.id}', 'status')" class="px-4 py-2 font-bold text-gray-600 text-left text-xs cursor-pointer hover:bg-gray-100 transition">出欠 ${w("status")}</th>
                            <th onclick="window.att_toggleSort('${n.id}', 'comment')" class="px-4 py-2 font-bold text-gray-600 text-left text-xs cursor-pointer hover:bg-gray-100 transition">出欠メモ ${w("comment")}</th>
                            <th onclick="window.att_toggleSort('${n.id}', 'updated_at')" class="px-4 py-2 font-bold text-gray-600 text-left text-xs cursor-pointer hover:bg-gray-100 transition">更新日時 ${w("updated_at")}</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${I}
                    </tbody>
                </table>
            </div>
        </div>
    `,N=t==="basic"?"border-b-2 border-blue-500 text-blue-600 font-bold":"text-gray-500 hover:text-gray-700",D=t==="attendance"?"border-b-2 border-blue-500 text-blue-600 font-bold":"text-gray-500 hover:text-gray-700",P=t==="status"?"border-b-2 border-blue-500 text-blue-600 font-bold":"text-gray-500 hover:text-gray-700",F=`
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
                <button onclick="window.att_openEventDetail('${n.id}', 'basic')" class="flex-1 py-2 text-sm font-medium ${N}">基本情報</button>
                ${n.requires_attendance?`
                    <button onclick="window.att_openEventDetail('${n.id}', 'attendance')" class="flex-1 py-2 text-sm font-medium ${D}">出欠登録</button>
                    <button onclick="window.att_openEventDetail('${n.id}', 'status')" class="flex-1 py-2 text-sm font-medium ${P}">出欠状況</button>
                `:""}
            </div>

            <div class="p-4 overflow-y-auto">
                ${t==="basic"?`
                    <div class="text-sm text-gray-600 mb-4 space-y-1">
                        <p><strong>日時:</strong> ${o}</p>
                        <p><strong>場所:</strong> ${ki(n.location)}</p>
                        <p class="flex items-center gap-1 mt-1"><strong>カテゴリ:</strong> <span class="px-2 py-0.5 rounded text-xs text-gray-800 shadow-sm" style="background-color: ${r}">${n.category||"未設定"}</span></p>
                        <p class="flex items-center gap-1 mt-1"><strong>対象:</strong> ${Ei(a)}</p>
                        <p class="mt-2 whitespace-pre-wrap border p-2 bg-gray-50 rounded min-h-[60px] text-gray-800">${n.description||"説明なし"}</p>
                    </div>
                `:t==="attendance"?`
                    <div class="space-y-4">
                        <div class="text-sm border-b pb-2 mb-2">
                            現在のステータス: <span class="font-bold ${i==="出席"?"text-green-600":i==="欠席"?"text-red-500":"text-gray-800"}">${i}</span>
                            <br><span class="text-xs text-gray-500">回答期限: ${c}</span>
                            ${l?'<span class="ml-2 text-red-500 font-bold text-xs bg-red-100 px-2 py-0.5 rounded shadow-sm">期限切れ</span>':""}
                        </div>
                        ${(()=>{const{formsHtml:T,hasAnyForm:L}=Si(n,a,l);return T+(L?`
                                <div class="mt-4 text-right">
                                    <button onclick="window.att_saveAttendance('${n.id}')" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-bold shadow">出欠を一括保存</button>
                                </div>
                            `:"")})()}
                    </div>
                `:`
                    <div class="space-y-4">
                        ${m}
                        ${E}
                        ${B}
                    </div>
                `}
            </div>
        </div>
    </div>`;document.getElementById("attendance-modals").innerHTML=F};function Pd(e){const t=Zt.find(d=>d.id===e);if(!t)return;const n=Ra(t),a=t.attendance_deadline?new Date>new Date(t.attendance_deadline):!1,{formsHtml:s,hasAnyForm:r}=Si(t,n,a),o=`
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
    </div>`;document.getElementById("attendance-modals").innerHTML=o}async function Rd(e){const t=document.querySelectorAll("[data-target-email]");if(t.length===0)return window.att_closeModal();const n=Zt.find(s=>s.id===e);if(!n)return;const a=[];t.forEach(s=>{const r=s.getAttribute("data-target-email"),o=s.querySelector('select[id^="att-status-"]');if(o){const d=s.querySelector('input[id^="att-acc-"]'),i=s.querySelector('select[id^="att-car-flag-"]'),l=s.querySelector('input[id^="att-car-cap-"]'),c=s.querySelector('select[id^="att-luggage-flag-"]'),u=s.querySelector('textarea[id^="att-comment-"]'),p=i?i.value:"否",f=p==="可"&&l&&parseInt(l.value)||0;let b=u?u.value.trim():"";n.require_detailed_attendance&&p==="可"&&(b=`[荷物車:${c?c.value:"否"}]`+b),a.push({event_id:e,user_email:r,status:o.value,accompanying_persons:d?d.value:"",car_capacity:f,separate_action:null,comment:b,updated_at:new Date().toISOString()})}}),ee("出欠保存中...");try{const{error:s}=await C.from("attendances").upsert(a,{onConflict:"event_id, user_email"});if(s)throw s;await xe("UPDATE_ATTENDANCE",`イベント(ID:${e})の出欠を ${a.length}件更新しました`),await ua(),Nt(),kn(),window.att_openEventDetail(e,"status")}catch(s){console.error("Save Attendance Error:",s),s.message==="Load failed"||s.message==="Failed to fetch"?alert("出欠登録エラー: 通信に失敗しました。ネットワーク接続やデータベースの状態を確認してください。"):alert("出欠登録エラー: "+s.message)}finally{Q()}}function Od(){const t=[["タイトル","日付","開始時刻","終了時刻","終日","カテゴリ","対象グループ","場所","出欠管理","詳細出欠","説明","回答期限"].join(",")];Zt.forEach(o=>{const d=o.start_time?o.start_time.split("T")[0]:"",i=o.start_time&&!o.is_all_day?o.start_time.split("T")[1].substring(0,5):"",l=o.end_time&&!o.is_all_day?o.end_time.split("T")[1].substring(0,5):"",u=Ra(o).name,p=f=>f==null?'""':`"${String(f).replace(/"/g,'""')}"`;t.push([p(o.title),p(d),p(i),p(l),o.is_all_day?"TRUE":"FALSE",p(o.category),p(u),p(o.location),o.requires_attendance?"TRUE":"FALSE",o.require_detailed_attendance?"TRUE":"FALSE",p(o.description),p(o.attendance_deadline)].join(","))});const n=new Uint8Array([239,187,191]),a=new Blob([n,t.join(`
`)],{type:"text/csv;charset=utf-8;"}),s=URL.createObjectURL(a),r=document.createElement("a");r.href=s,r.download=`events_${new Date().toISOString().split("T")[0]}.csv`,r.click(),URL.revokeObjectURL(s)}function Fd(e){const t=[];let n=[],a="",s=!1;for(let r=0;r<e.length;r++){const o=e[r];s?o==='"'?r+1<e.length&&e[r+1]==='"'?(a+='"',r++):s=!1:a+=o:o==='"'?s=!0:o===","?(n.push(a),a=""):o===`
`||o==="\r"?(n.push(a),t.push(n),n=[],a="",o==="\r"&&r+1<e.length&&e[r+1]===`
`&&r++):a+=o}return(a||n.length>0)&&(n.push(a),t.push(n)),t}window.att_importCsv=async function(e){const t=e.target.files[0];if(!t)return;const n=new FileReader;n.onload=async a=>{const s=a.target.result,r=Fd(s);if(r.length<2)return alert("インポートするデータがありません。");const o=[];for(let c=1;c<r.length;c++){const u=r[c];if(u.length<2||!u[0]||!u[1])continue;const p=u[0],f=u[1],b=u[2],y=u[3],g=(u[4]||"").toUpperCase()==="TRUE",m=u[5],h=u[6]||"",v=u[7],E=(u[8]||"").toUpperCase()==="TRUE"||(u[8]||"").trim()==="",k=(u[9]||"").toUpperCase()==="TRUE",$=u[10],_=u[11]||null,S=`${f}T${b||"00:00"}:00`;let x=null;y&&(x=`${f}T${y}:00`);const I=h.split(",").map(D=>D.trim()),w=Dt.filter(D=>I.includes(D.name)),B=w.length>0?w.map(D=>D.id):null,N=B?B[0]:null;o.push({title:p,category:m||null,description:$||null,location:v||null,start_time:S,end_time:x,is_all_day:g,requires_attendance:E,require_detailed_attendance:k,attendance_deadline:_,target_group_id:N,target_group_ids:B,created_by:ne==null?void 0:ne.email})}if(o.length===0)return alert(`インポート可能なイベントがありませんでした。
タイトルと日付は必須です。`);const d=o.map(c=>{const u=c.is_all_day?c.start_time.split("T")[0]+" (終日)":c.start_time.replace("T"," ").substring(0,16);return`<div class="text-sm border-b py-2 border-gray-200">
                <div class="font-bold text-gray-800">${c.title}</div>
                <div class="text-gray-600 text-xs">${u}</div>
            </div>`}).join(""),i=`
        <div id="csv-import-confirm-modal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[120]">
            <div class="bg-white p-6 rounded-lg shadow-xl w-full max-w-md max-h-[90vh] flex flex-col">
                <h3 class="text-lg font-bold mb-4">インポート確認 (${o.length}件)</h3>
                <div class="overflow-y-auto flex-1 mb-4 border rounded p-2 bg-gray-50 min-h-[150px]">
                    ${d}
                </div>
                <div class="flex justify-end space-x-3 mt-2">
                    <button id="btn-cancel-import" class="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded font-bold">キャンセル</button>
                    <button id="btn-exec-import" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-bold shadow">インポート実行</button>
                </div>
            </div>
        </div>`,l=document.createElement("div");l.innerHTML=i,document.body.appendChild(l.firstElementChild),document.getElementById("btn-cancel-import").onclick=()=>{document.getElementById("csv-import-confirm-modal").remove(),document.getElementById("file-import-csv").value=""},document.getElementById("btn-exec-import").onclick=async()=>{document.getElementById("csv-import-confirm-modal").remove(),ee("インポート実行中...");try{const{error:c}=await C.from("events").insert(o);if(c)throw c;await xe("IMPORT_EVENTS",`イベントデータを${o.length}件インポートしました`),alert(`${o.length}件のインポートが完了しました。`),await ua(),Nt(),kn()}catch(c){alert(`インポート中にエラーが発生しました:
`+c.message)}finally{Q(),document.getElementById("file-import-csv").value=""}}},n.readAsText(t)};function vn(e){if(!e)return null;const t=new Date(e+"T00:00:00");if(isNaN(t.getTime()))return null;const n=new Date(t.getTime()-3*24*60*60*1e3),a=n.getFullYear(),s=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${a}-${s}-${r}T12:00:00`}function Po(e){const t=vn(e);if(!t)return"";const n=new Date(t),a=n.getFullYear(),s=n.getMonth()+1,r=n.getDate(),o=so[n.getDay()];return`${a}/${s}/${r}(${o}) 12:00`}function ki(e){if(!e)return"未定";let t=e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;");const n=/(https?:\/\/[^\s\<\>\"]+)/g;return t.replace(n,a=>`<a href="${a}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="text-blue-600 hover:underline inline-flex items-center space-x-0.5 ml-1 font-semibold">
            <span>地図/リンク</span>
            <svg class="w-3.5 h-3.5 inline ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
        </a>`)}function Li(){const e=document.getElementById("multiselect-bar"),t=document.getElementById("multiselect-count");!e||!t||(window.att_multiSelectMode&&window.att_selectedDates.size>0?(t.textContent=window.att_selectedDates.size,e.classList.remove("hidden")):e.classList.add("hidden"))}function Hd(){window.att_selectedDates.clear(),Nt(),Li()}function qd(){if(window.att_selectedDates.size===0){alert("日程が選択されていません。");return}const e=Array.from(window.att_selectedDates).sort();ps("",null,!1,e)}function gs(){const e=document.getElementById("ev-dates-container");if(e){if(e.innerHTML="",Re.length===0){e.innerHTML='<div class="text-xs text-gray-500 py-1.5 text-center">日付が選択されていません</div>';return}Re.forEach((t,n)=>{const a=document.createElement("div");a.className="flex items-center space-x-2 bg-white p-1.5 rounded border shadow-sm";const s=document.createElement("input");if(s.type="date",s.value=t,s.className="border rounded text-xs px-2 py-1 flex-1 min-w-0 font-medium focus:ring-1 focus:ring-blue-500 focus:border-blue-500",s.onchange=r=>{Re[n]=r.target.value,Un()},a.appendChild(s),!window.att_isEditingModal){const r=document.createElement("button");r.type="button",r.className="text-red-500 hover:text-red-700 font-bold p-1 transition rounded hover:bg-red-50",r.innerHTML=`
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
            `,r.onclick=()=>{Re.splice(n,1),gs(),Un()},a.appendChild(r)}e.appendChild(a)})}}function jd(){let e=new Date().toISOString().split("T")[0];if(Re.length>0){const t=new Date(Re[Re.length-1]);isNaN(t.getTime())||(t.setDate(t.getDate()+1),e=t.toISOString().split("T")[0])}Re.push(e),gs(),Un()}function Ud(e){Re.splice(e,1),gs(),Un()}function Un(){const e=document.getElementById("ev-deadline-auto-preview");if(e){if(Re.length===0){e.innerHTML='<span class="text-red-500 font-semibold text-xs">日付を入力してください</span>';return}if(Re.length===1)if(vn(Re[0])){const n=Po(Re[0]);e.innerHTML=`<span class="text-blue-600 font-bold">自動算出:</span> ${n}`}else e.innerHTML='<span class="text-red-500 font-semibold text-xs">日付が不正です</span>';else{const t=Po(Re[0]);e.innerHTML=`<span class="text-blue-600 font-bold">自動算出:</span> 各日程の3日前の12:00<br><span class="text-[10px] text-gray-400 font-semibold">(例: ${Re[0]}分 → ${t})</span>`}}}function Gd(e){const t=document.getElementById("ev-location-custom-container");t&&(e==="custom"?t.classList.remove("hidden"):t.classList.add("hidden"))}async function Vd(){const e=document.getElementById("ev-location-custom-name"),t=document.getElementById("ev-location-custom-url");if(!e)return;const n=e.value.trim(),a=t?t.value.trim():"";if(!n)return alert("場所名は必須です");ee("場所マスタに登録中...");try{const{error:s}=await C.from("event_locations").insert({name:n,url:a||null});if(s)throw s;const{data:r}=await C.from("event_locations").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});r&&(jn=r);const o=document.getElementById("ev-location-select");if(o){const d=a?`${n} ${a}`:n;o.innerHTML=`
                <option value="custom">-- 直接入力 / 新規マスタ追加 --</option>
                ${jn.map(l=>{const c=l.url?`${l.name} ${l.url}`:l.name;return`<option value="${c}" ${c===d?"selected":""}>${l.name}${l.url?" (URLあり)":""}</option>`}).join("")}
            `;const i=document.getElementById("ev-location-custom-container");i&&i.classList.add("hidden"),e.value="",t&&(t.value="")}alert("場所マスタに登録しました")}catch(s){console.error("Failed to register location:",s),alert("マスタ登録エラー: "+(s.message||String(s)))}finally{Q()}}window.att_closeModal=()=>{const e=document.getElementById("attendance-modals");e&&(e.innerHTML="")};window.att_saveEvent=Nd;window.att_deleteEvent=Md;window.att_openEventDetail=openEventDetailModal;window.att_openAttendanceForm=Pd;window.att_saveAttendance=Rd;window.att_exportCsv=Od;window.att_statusViewType=window.att_statusViewType||"group";window.att_statusFilter=window.att_statusFilter||"all";window.att_setStatusViewType=(e,t)=>{window.att_statusViewType=t,window.att_openEventDetail(e,"status")};window.att_setStatusFilter=(e,t)=>{window.att_statusFilter=t,window.att_openEventDetail(e,"status")};window.att_copyEvent=function(e){const t=Zt.find(a=>a.id===e);if(!t)return;const n=window.att_selectedDates&&window.att_selectedDates.size>0?Array.from(window.att_selectedDates).sort():null;ps("",t,!1,n)};window.att_editEvent=function(e){const t=Zt.find(n=>n.id===e);t&&ps("",t,!0)};window.att_addDateRow=jd;window.att_removeDateRow=Ud;window.att_renderDateRows=gs;window.att_updateDefaultDeadlineLabel=Un;window.att_openBulkAddEvent=qd;window.att_clearDateSelection=Hd;window.att_onLocationSelectChange=Gd;window.att_registerNewLocation=Vd;window.att_updateMultiselectBar=Li;window.att_onSingleDateChange=e=>{Re=[e],Un();const t=vn(e);if(t){const n=t.split("T")[0],a=t.split("T")[1].substring(0,5),s=a.split(":")[0],r=a.split(":")[1],o=document.getElementById("ev-deadline-date"),d=document.getElementById("ev-deadline-time-h"),i=document.getElementById("ev-deadline-time-m");o&&(o.value=n),d&&(d.value=s),i&&(i.value=r)}};window.att_toggleDeadlineCustom=e=>{const t=document.getElementById("ev-deadline-custom-inputs"),n=document.getElementById("ev-deadline-auto-preview");if(!(!t||!n))if(e){t.classList.remove("hidden"),n.classList.add("hidden");const a=Re[0],s=vn(a);if(s){const r=s.split("T")[0],o=s.split("T")[1].substring(0,5),d=o.split(":")[0],i=o.split(":")[1],l=document.getElementById("ev-deadline-date"),c=document.getElementById("ev-deadline-time-h"),u=document.getElementById("ev-deadline-time-m");l&&!l.value&&(l.value=r),c&&!c.value&&(c.value=d),u&&!u.value&&(u.value=i)}}else t.classList.add("hidden"),n.classList.remove("hidden"),Un()};function $s(e){const t=e.getFullYear(),n=e.getMonth()+1,a=e.getDate();if(n===1&&a===1||n===2&&a===11||n===2&&a===23||n===4&&a===29||n===5&&a===3||n===5&&a===4||n===5&&a===5||n===8&&a===11||n===11&&a===3||n===11&&a===23)return!0;if(e.getDay()===1){const r=Math.floor((a-1)/7)+1;if(n===1&&r===2||n===7&&r===3||n===9&&r===3||n===10&&r===2)return!0}if(n===3){const r=Math.floor(20.8431+.242194*(t-1980)-Math.floor((t-1980)/4));if(a===r)return!0}if(n===9){const r=Math.floor(23.2488+.242194*(t-1980)-Math.floor((t-1980)/4));if(a===r)return!0}return!1}function zd(e){if($s(e))return!0;const t=e.getFullYear(),n=e.getMonth(),a=e.getDate(),s=e.getDay();if(s===1){const d=new Date(t,n,a-1);if($s(d))return!0}const r=new Date(t,n,a-1),o=new Date(t,n,a+1);return!!($s(r)&&$s(o)&&s!==0)}async function Wd(){ee("予定情報をエクスポート中...");try{const{data:e}=await C.from("events").select("*").order("start_time",{ascending:!0}),{data:t}=await C.from("groups").select("*"),n=new Map(t.map(i=>[i.id,i.name])),s=[["ID","タイトル","カテゴリ","場所","開始日時","終了日時","説明","終日(1/0)","出欠回答要(1/0)","詳細回答要(1/0)","回答期限","対象グループ名","削除(1/0)"]];e.forEach(i=>{let l="";i.target_group_ids&&i.target_group_ids.length>0?l=i.target_group_ids.map(f=>n.get(f)||"").filter(f=>f).join(", "):i.target_group_id&&(l=n.get(i.target_group_id)||"");const c=i.start_time?i.start_time.replace("T"," ").substring(0,16):"",u=i.end_time?i.end_time.replace("T"," ").substring(0,16):"",p=i.attendance_deadline?i.attendance_deadline.replace("T"," ").substring(0,16):"";s.push([i.id,i.title||"",i.category||"",i.location||"",c,u,i.description||"",i.is_all_day?"1":"0",i.requires_attendance?"1":"0",i.require_detailed_attendance?"1":"0",p,l,"0"])});const r=s.map(i=>i.map(window.escapeCSV).join(",")).join(`
`),o=new Blob([new Uint8Array([239,187,191]),r],{type:"text/csv;charset=utf-8;"}),d=document.createElement("a");d.href=URL.createObjectURL(o),d.download=`schedule_${new Date().toISOString().split("T")[0]}.csv`,d.click()}catch(e){console.error(e),alert("予定のエクスポートに失敗しました: "+e.message)}finally{Q()}}async function Jd(e){const t=e.target.files[0];if(!t)return;ee("CSVファイルを解析中...");const n=new FileReader;n.onload=async a=>{try{const s=a.target.result,r=window.parseCSV(s);if(r.length<2){alert("有効なデータがありません。"),Q();return}const o=r[0].map(D=>D.trim()),d=o.indexOf("ID"),i=o.indexOf("タイトル"),l=o.indexOf("カテゴリ"),c=o.indexOf("場所"),u=o.indexOf("開始日時"),p=o.indexOf("終了日時"),f=o.indexOf("説明"),b=o.findIndex(D=>D.includes("終日")),y=o.findIndex(D=>D.includes("出欠回答要")),g=o.findIndex(D=>D.includes("詳細回答要")),m=o.findIndex(D=>D.includes("回答期限")),h=o.findIndex(D=>D.includes("対象グループ名")),v=o.findIndex(D=>D.includes("削除"));if(i===-1||u===-1){alert("「タイトル」および「開始日時」列は必須です。"),Q();return}const{data:E}=await C.from("events").select("*"),{data:k}=await C.from("groups").select("*"),$=new Map(k.map(D=>[D.name,D.id])),_=new Map(E.map(D=>[D.id,D])),S=new Map(E.map(D=>[`${D.title}_${D.start_time?D.start_time.substring(0,16).replace("T"," "):""}`,D])),x=[],I=[],w=[],B=D=>{if(!D)return null;let P=D.trim().replace(/\//g,"-").replace(" ","T");return P.length===10?P+="T00:00:00":P.length===16&&(P+=":00"),P};for(let D=1;D<r.length;D++){const P=r[D];if(P.length<2)continue;const F=(P[i]||"").trim(),T=(P[u]||"").trim();if(!F||!T)continue;const L=B(T),R=d!==-1?(P[d]||"").trim():"",M=l!==-1?(P[l]||"").trim():"",q=c!==-1?(P[c]||"").trim():"",V=p!==-1?B(P[p]):null,U=f!==-1?(P[f]||"").trim():"",K=b!==-1?P[b]==="1"||P[b]==="true":!1,A=y!==-1?!(P[y]==="0"||P[y]==="false"):!0,j=g!==-1?P[g]==="1"||P[g]==="true":!1,W=m!==-1?B(P[m]):null,de=v!==-1?P[v]==="1"||P[v]==="削除":!1,re=h!==-1?(P[h]||"").trim():"";let le=[],ce="";if(re){const Ge=re.split(",").map($e=>$e.trim()).filter($e=>$e);le=Ge.map($e=>$.get($e)).filter($e=>$e),ce=Ge.join(", ")}const be={id:R,title:F,category:M,location:q,start_time:L,end_time:V,description:U,is_all_day:K,requires_attendance:A,require_detailed_attendance:j,attendance_deadline:W,target_group_ids:le,target_group_name:ce};let oe=null;if(R&&(oe=_.get(R)),!oe){const Ge=`${F}_${T.substring(0,16).replace(/\//g,"-")}`;oe=S.get(Ge)}if(oe)if(be.id=oe.id,de)w.push(be);else{const Ge=oe.title!==F,$e=oe.category!==M,ht=oe.location!==q,ct=oe.description!==U,at=(oe.start_time?oe.start_time.substring(0,16):"")!==(L?L.substring(0,16):""),yt=(oe.end_time?oe.end_time.substring(0,16):"")!==(V?V.substring(0,16):""),st=oe.is_all_day!==K,Qe=oe.requires_attendance!==A,Te=oe.require_detailed_attendance!==j,je=(oe.attendance_deadline?oe.attendance_deadline.substring(0,16):"")!==(W?W.substring(0,16):""),Ve=oe.target_group_ids||(oe.target_group_id?[oe.target_group_id]:[]),te=JSON.stringify([...Ve].sort())!==JSON.stringify([...le].sort());(Ge||$e||ht||ct||at||yt||st||Qe||Te||je||te)&&I.push(be)}else de||x.push(be)}Q();let N="";w.length>0&&(N=`⚠️ 警告: ${w.length}件の予定が削除されます。予定を削除すると、その予定に紐づいているメンバー全員の出欠データや配車データも自動的に削除されます。`),window.showCSVConfirmModal("events",x,I,w,"予定CSVインポート確認",N)}catch(s){console.error(s),alert("CSVの解析に失敗しました: "+s.message),Q()}},n.readAsText(t)}async function Kd(){const{add:e,update:t,delete:n}=$n;ee("予定データを保存中...");try{if(n.length>0){const a=n.map(r=>r.id),{error:s}=await C.from("events").delete().in("id",a);if(s)throw s;await xe("IMPORT_EVENTS_DELETE",`${n.length}件の予定をインポートで削除しました`)}if(e.length>0){const a=e.map(r=>({title:r.title,category:r.category,location:r.location,start_time:r.start_time,end_time:r.end_time,description:r.description,is_all_day:r.is_all_day,requires_attendance:r.requires_attendance,require_detailed_attendance:r.requires_attendance?r.require_detailed_attendance:!1,attendance_deadline:r.attendance_deadline,target_group_ids:r.target_group_ids.length>0?r.target_group_ids:null,created_by:ne==null?void 0:ne.email})),{error:s}=await C.from("events").insert(a);if(s)throw s;await xe("IMPORT_EVENTS_ADD",`${e.length}件の予定をインポートで追加しました`)}if(t.length>0){for(let a of t){const{error:s}=await C.from("events").update({title:a.title,category:a.category,location:a.location,start_time:a.start_time,end_time:a.end_time,description:a.description,is_all_day:a.is_all_day,requires_attendance:a.requires_attendance,require_detailed_attendance:a.requires_attendance?a.require_detailed_attendance:!1,attendance_deadline:a.attendance_deadline,target_group_ids:a.target_group_ids.length>0?a.target_group_ids:null}).eq("id",a.id);if(s)throw s}await xe("IMPORT_EVENTS_UPDATE",`${t.length}件の予定をインポートで更新しました`)}alert("予定のインポートが完了しました。"),window.closeCSVConfirmModal(),await ua(),Nt(),document.getElementById("list-container").classList.contains("hidden")||kn()}catch(a){console.error(a),alert("予定データの保存に失敗しました: "+a.message)}finally{Q()}}window.executeEventsImport=Kd;function Yd(){const n=[["ID","タイトル","カテゴリ","場所","開始日時","終了日時","説明","終日(1/0)","出欠回答要(1/0)","詳細回答要(1/0)","回答期限","対象グループ名","削除(1/0)"],["","土曜練習","練習","第一グラウンド","2026-06-20 09:00","2026-06-20 12:00","通常練習を行います。","0","1","1","2026-06-19 18:00","選手・保護者","0"],["","練習試合(イーグルス戦)","試合","イーグルス球場","2026-06-21 13:00","2026-06-21 16:00","遠征試合です。車出しをお願いします。","0","1","1","2026-06-20 12:00","選手・保護者","0"]].map(r=>r.map(window.escapeCSV).join(",")).join(`
`),a=new Blob([new Uint8Array([239,187,191]),n],{type:"text/csv;charset=utf-8;"}),s=document.createElement("a");s.href=URL.createObjectURL(a),s.download="schedule_sample.csv",s.click()}window.att_toggleSort=function(e,t){window.att_statusSortKey===t?window.att_statusSortOrder==="asc"?window.att_statusSortOrder="desc":(window.att_statusSortKey="default",window.att_statusSortOrder="asc"):(window.att_statusSortKey=t,window.att_statusSortOrder="asc"),window.att_openEventDetail(e,"status")};window.att_exportParticipantList=function(e){const t=Zt.find(b=>b.id===e);if(!t)return;const n=Ra(t),a=window.att_statusViewType==="group";let s=[];if(n.ids.length===0)s=qn.filter(b=>b.can_use_attendance!==!1);else{const b=dn.filter(m=>n.ids.includes(m.group_id)).map(m=>m.user_email),g=dt.filter(m=>m.event_id===t.id).map(m=>m.user_email);s=qn.filter(m=>m.can_use_attendance!==!1&&(b.includes(m.email)||g.includes(m.email)))}const r=s.filter(b=>{const y=dt.find(m=>m.event_id===t.id&&m.user_email===b.email),g=(y==null?void 0:y.status)||"未回答";return window.att_statusFilter==="all"?!0:window.att_statusFilter==="answered"?g==="出席"||g==="欠席"||g==="保留"||g==="未定":window.att_statusFilter==="attending"?g==="出席":window.att_statusFilter==="absent"?g==="欠席":window.att_statusFilter==="pending"?g==="保留"||g==="未定":window.att_statusFilter==="unanswered"?g==="未回答"||!g:!0}),o=window.att_statusSortKey||"default",d=window.att_statusSortOrder||"asc";o!=="default"&&r.sort((b,y)=>{var h,v;let g,m;if(o==="name")g=b.name||b.email.split("@")[0],m=y.name||y.email.split("@")[0];else if(o==="group")if(a){const E=dn.filter($=>$.user_email===b.email).map($=>$.group_id);g=Dt.filter($=>E.includes($.id)).map($=>$.name).join(", ")||"-";const k=dn.filter($=>$.user_email===y.email).map($=>$.group_id);m=Dt.filter($=>k.includes($.id)).map($=>$.name).join(", ")||"-"}else g=((h=Nn.find(E=>E.id===b.attribute_id))==null?void 0:h.name)||"-",m=((v=Nn.find(E=>E.id===y.attribute_id))==null?void 0:v.name)||"-";else if(o==="status"){const E=k=>{const $=dt.find(S=>S.event_id===t.id&&S.user_email===k.email),_=($==null?void 0:$.status)||"未回答";return _==="出席"?1:_==="保留"||_==="未定"?2:_==="未回答"?3:_==="欠席"?4:5};g=E(b),m=E(y)}else if(o==="comment"){const E=k=>{const $=dt.find(I=>I.event_id===t.id&&I.user_email===k.email);if(!$||!$.status||$.status==="未回答")return"";let _=$.comment||"",S="否";_.startsWith("[荷物車:可]")?(S="可",_=_.substring(8)):_.startsWith("[荷物車:否]")&&(S="否",_=_.substring(8));let x=[];return t.require_detailed_attendance&&($.accompanying_persons&&x.push(`同伴: ${$.accompanying_persons}`),$.car_capacity&&$.car_capacity>0&&(x.push(`車出: 可[${$.car_capacity}人]`),x.push(`荷物車: ${S}`))),_.trim()&&x.push(`メモ: ${_.trim()}`),x.join(", ")};g=E(b),m=E(y)}else if(o==="updated_at"){const E=dt.find($=>$.event_id===t.id&&$.user_email===b.email),k=dt.find($=>$.event_id===t.id&&$.user_email===y.email);g=E?new Date(E.updated_at).getTime():0,m=k?new Date(k.updated_at).getTime():0}return g<m?d==="asc"?-1:1:g>m?d==="asc"?1:-1:0});const l=[["名前",a?"グループ":"属性","出欠ステータス","同伴者","車出し可否","乗車人数","荷物車対応","コメント","更新日時"]];r.forEach(b=>{var x;const y=b.name||b.email.split("@")[0];let g="-";if(a){const I=dn.filter(w=>w.user_email===b.email).map(w=>w.group_id);g=Dt.filter(w=>I.includes(w.id)).map(w=>w.name).join(", ")||"-"}else g=((x=Nn.find(I=>I.id===b.attribute_id))==null?void 0:x.name)||"-";const m=dt.find(I=>I.event_id===t.id&&I.user_email===b.email);let h=(m==null?void 0:m.status)||"未回答";h==="未定"&&(h="保留");let v=(m==null?void 0:m.comment)||"",E="否";v.startsWith("[荷物車:可]")?(E="可",v=v.substring(8)):v.startsWith("[荷物車:否]")&&(E="否",v=v.substring(8));const k=(m==null?void 0:m.accompanying_persons)||"",$=(m==null?void 0:m.car_capacity)||0,_=$>0?"可":"否",S=m?_i(m.updated_at):"-";l.push([y,g,h,k,_,$,E,v,S])});const c=l.map(b=>b.map(window.escapeCSV).join(",")).join(`
`),u=new Blob([new Uint8Array([239,187,191]),c],{type:"text/csv;charset=utf-8;"}),p=document.createElement("a"),f=t.title.replace(/[\/\\?%*:|"<>]/g,"_");p.href=URL.createObjectURL(u),p.setAttribute("download",`参加者リスト_${f}_${window.att_statusFilter}.csv`),document.body.removeChild(p)};function yr(e){if(!e||isNaN(e.getTime()))return"";const t=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),a=String(e.getDate()).padStart(2,"0"),s=String(e.getHours()).padStart(2,"0"),r=String(e.getMinutes()).padStart(2,"0");return`${t}-${n}-${a}T${s}:${r}`}function Qd(e){const t=e.split(/\r?\n/),n=[];let a=null,s=!1;const r=[];for(let o of t)o.startsWith(" ")||o.startsWith("	")?r.length>0&&(r[r.length-1]+=o.substring(1)):r.push(o);for(let o of r){const d=o.trim();if(d){if(d==="BEGIN:VEVENT")a={title:"",description:"",location:"",start:null,end:null,isAllDay:!1},s=!0;else if(d==="END:VEVENT")a&&n.push(a),s=!1,a=null;else if(s&&a){const i=d.indexOf(":");if(i===-1)continue;const l=d.substring(0,i),c=d.substring(i+1),u=l.split(";")[0],p=l.split(";").slice(1);if(u==="SUMMARY")a.title=xr(c);else if(u==="DESCRIPTION")a.description=xr(c);else if(u==="LOCATION")a.location=xr(c);else if(u==="DTSTART"){const f=p.some(b=>b.toUpperCase()==="VALUE=DATE");a.start=Ro(c,f),f&&(a.isAllDay=!0)}else if(u==="DTEND"){const f=p.some(b=>b.toUpperCase()==="VALUE=DATE");a.end=Ro(c,f)}}}}return n}function xr(e){return e.replace(/\\n/g,`
`).replace(/\\r/g,"\r").replace(/\\t/g,"	").replace(/\\,/g,",").replace(/\\;/g,";").replace(/\\\\/g,"\\")}function Ro(e,t){if(!e)return null;const n=parseInt(e.substring(0,4)),a=parseInt(e.substring(4,6))-1,s=parseInt(e.substring(6,8));if(t||e.indexOf("T")===-1)return new Date(n,a,s);const r=e.indexOf("T"),o=parseInt(e.substring(r+1,r+3)),d=parseInt(e.substring(r+3,r+5)),i=parseInt(e.substring(r+5,r+7))||0;return e.endsWith("Z")?new Date(Date.UTC(n,a,s,o,d,i)):new Date(n,a,s,o,d,i)}async function Xd(e){const t=e.target.files[0];if(!t)return;ee("ICSファイルを解析中...");const n=new FileReader;n.onload=async a=>{try{const s=a.target.result,r=Qd(s);if(Q(),r.length===0){alert("ICSファイルから有効な予定が見つかりませんでした。");return}Zd(r)}catch(s){console.error(s),alert("ICSファイルの解析に失敗しました: "+s.message),Q()}},n.readAsText(t),e.target.value=""}function Zd(e){const t=document.getElementById("ics-import-list");if(!t)return;const n=document.getElementById("ics-import-count");n&&(n.textContent=e.length),t.innerHTML=e.map((r,o)=>{var y,g;const d=r.title||"",i=d.toLowerCase();let l=((y=St[0])==null?void 0:y.name)||"練習";for(let m of St)if(i.includes(m.name)){l=m.name;break}l===((g=St[0])==null?void 0:g.name)&&(i.includes("試合")||i.includes("vs")||i.includes("戦")?St.find(h=>h.name==="試合")&&(l="試合"):(i.includes("イベント")||i.includes("会")||i.includes("式")||i.includes("フェス"))&&St.find(h=>h.name==="イベント")&&(l="イベント"));let c="";if(r.location){const m=jn.find(h=>h.name===r.location);m?c=m.name:c="custom"}const u=yr(r.start),p=yr(r.end||(r.start?new Date(r.start.getTime()+2*60*60*1e3):null));let f=r.start?new Date(r.start.getTime()-3*24*60*60*1e3):null;f&&f.setHours(12,0,0,0);const b=yr(f);return`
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
                            <input type="text" class="ics-row-title w-full border p-2 rounded-lg font-bold text-sm bg-white focus:ring-2 focus:ring-blue-500" value="${d}">
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-gray-700 mb-1">カテゴリ</label>
                            <select class="ics-row-category w-full border p-2 rounded-lg font-semibold text-sm bg-white focus:ring-2 focus:ring-blue-500">
                                ${St.map(m=>`<option value="${m.name}" ${m.name===l?"selected":""}>${m.name}</option>`).join("")}
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-gray-700 mb-1">場所</label>
                            <div class="flex gap-2">
                                <select class="ics-row-location-select w-1/2 border p-2 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500">
                                    <option value="">(登録場所から選択...)</option>
                                    ${jn.map(m=>`<option value="${m.name}" ${m.name===c?"selected":""}>${m.name}</option>`).join("")}
                                    <option value="custom" ${c==="custom"?"selected":""}>直接入力...</option>
                                </select>
                                <input type="text" class="ics-row-location w-1/2 border p-2 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500" placeholder="直接入力" value="${r.location||""}">
                            </div>
                        </div>
                    </div>

                    <!-- 2行目: 日時 (開始, 終了, 終日) -->
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div>
                            <label class="block text-xs font-bold text-gray-700 mb-1">開始日時</label>
                            <input type="datetime-local" class="ics-row-start w-full border p-2 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500" value="${u}">
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-gray-700 mb-1">終了日時</label>
                            <input type="datetime-local" class="ics-row-end w-full border p-2 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500" value="${p}">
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
                            ${Dt.map(m=>`
                                <label class="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-700 cursor-pointer select-none mr-2">
                                    <input type="checkbox" class="ics-row-group-cb h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" value="${m.id}">
                                    <span>${m.name}</span>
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
        `}).join("");const a=document.getElementById("ics-select-all");a&&(a.checked=!0,a.onclick=r=>{document.querySelectorAll(".ics-row-select").forEach(o=>o.checked=r.target.checked)});const s=document.getElementById("ics-import-modal");s&&s.classList.remove("hidden")}function Nr(){var e;(e=document.getElementById("ics-import-modal"))==null||e.classList.add("hidden")}async function el(){const e=document.querySelectorAll(".ics-row"),t=[];if(e.forEach(n=>{var g,m,h,v,E,k,$,_,S,x;const a=n.querySelector(".ics-row-select");if(!a||!a.checked)return;const s=((g=n.querySelector(".ics-row-title"))==null?void 0:g.value)||"";if(!s)return;const r=((m=n.querySelector(".ics-row-category"))==null?void 0:m.value)||"",o=((h=n.querySelector(".ics-row-location"))==null?void 0:h.value)||"",d=((v=n.querySelector(".ics-row-start"))==null?void 0:v.value)||"",i=((E=n.querySelector(".ics-row-end"))==null?void 0:E.value)||"",l=((k=n.querySelector(".ics-row-allday"))==null?void 0:k.checked)||!1,c=[];n.querySelectorAll(".ics-row-group-cb:checked").forEach(I=>{c.push(I.value)});const u=(($=n.querySelector(".ics-row-req-att"))==null?void 0:$.checked)||!1,p=((_=n.querySelector(".ics-row-req-det"))==null?void 0:_.checked)||!1,f=((S=n.querySelector(".ics-row-deadline"))==null?void 0:S.value)||"",b=((x=n.querySelector(".ics-row-description"))==null?void 0:x.value)||"",y=I=>I?new Date(I).toISOString():null;t.push({title:s,category:r,location:o,start_time:y(d),end_time:y(i),is_all_day:l,target_group_ids:c.length>0?c:null,requires_attendance:u,require_detailed_attendance:u?p:!1,attendance_deadline:u?y(f):null,description:b,created_by:ne==null?void 0:ne.email})}),t.length===0){alert("登録対象の予定が選択されていません。");return}ee("予定データを登録中...");try{const{error:n}=await C.from("events").insert(t);if(n)throw n;await xe("IMPORT_ICS_EVENTS",`${t.length}件の予定をICSファイルから一括登録しました`),alert(`${t.length}件の予定を登録しました。`),Nr(),await ua(),Nt(),document.getElementById("list-container").classList.contains("hidden")||kn()}catch(n){console.error(n),alert("予定の登録に失敗しました: "+n.message)}finally{Q()}}const tl="modulepreload",nl=function(e){return"/"+e},Oo={},al=function(t,n,a){let s=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),d=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));s=Promise.allSettled(n.map(i=>{if(i=nl(i),i in Oo)return;Oo[i]=!0;const l=i.endsWith(".css"),c=l?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${i}"]${c}`))return;const u=document.createElement("link");if(u.rel=l?"stylesheet":tl,l||(u.as="script"),u.crossOrigin="",u.href=i,d&&u.setAttribute("nonce",d),document.head.appendChild(u),l)return new Promise((p,f)=>{u.addEventListener("load",p),u.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${i}`)))})}))}function r(o){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=o,window.dispatchEvent(d),!d.defaultPrevented)throw o}return s.then(o=>{for(const d of o||[])d.status==="rejected"&&r(d.reason);return t().catch(r)})};let Fo=!1,Wt=[],pn=[],wn=[],wt=[],Pt=[],qt=[],fe={homeTeamNames:["ありんこアントス@A軍"],homeTeamRegex:"ありんこアントス@A軍",defaultFilterDate:{from:"",to:"",teamRegex:"",category:"",outcome:"all",firstScore:"all"},regulationPaMultiplier:2},xa=null;function Ea(e){const t=parseFloat(e);return!Number.isFinite(t)||t<=0?2:Math.min(10,Math.max(.1,Math.round(t*10)/10))}function Ho(e){return String(e||"").replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Ba(e){const t=Array.isArray(e)?e.map(s=>String(s||"").trim()).filter(Boolean):[];if(t.length===0)return"ありんこアントス@A軍";if(t.length===1)try{return new RegExp(t[0],"i"),t[0]}catch{return Ho(t[0])}const n=t.map(Ho);return t.some(s=>s.includes("@")||/\[[^\]]+\]/.test(s))?`^(?:${n.join("|")})$`:n.join("|")}function Vt(e){const t=String(e??"").trim();if(!t)return{regex:null,error:null,empty:!0};try{return{regex:new RegExp(t,"i"),error:null,empty:!1}}catch(n){return{regex:null,error:(n==null?void 0:n.message)||"正規表現が不正です",empty:!1}}}function sl(){if(xa)return xa;const e=Vt(fe.homeTeamRegex);return e.regex?e.regex:Vt(Ba(fe.homeTeamNames)).regex}function Mr(e,t){if(!e||!t)return!1;const n=String(e).trim();if(!n||n==="ありんこ"||n==="アントス")return!1;if(t.test(n))return!0;const a=n.replace(/\[([^\]]+)\]/g,"@$1").trim();return a!==n&&t.test(a)}let qo=!1,Os=!0,ss=!1,Qn="all",Ua={},kt={},vr={},Bs={batter:[],pitcher:[],fielder:[]},Cn={batter:{key:"ops",order:"desc"},pitcher:{key:"era",order:"asc"},fielder:{key:"fpct",order:"desc"}},fa={batter:{key:"ops",order:"desc"},pitcher:{key:"era",order:"asc"},fielder:{key:"fpct",order:"desc"}},Ct=null,Yt={};async function Pr(){Fo||(ol(),Fo=!0);const e=document.querySelector('button[data-tab="import-data"]');e&&(it==="admin"?e.classList.remove("hidden"):e.classList.add("hidden")),await fs()}function rl(e){const t=[];let n=[],a="",s=!1;for(let r=0;r<e.length;r++){const o=e[r];s?o==='"'?r+1<e.length&&e[r+1]==='"'?(a+='"',r++):s=!1:a+=o:o==='"'?s=!0:o===","?(n.push(a),a=""):o===`
`||o==="\r"?(n.push(a),t.push(n),n=[],a="",o==="\r"&&r+1<e.length&&e[r+1]===`
`&&r++):a+=o}return(a||n.length>0)&&(n.push(a),t.push(n)),t}function ol(){var t,n,a,s,r,o,d,i,l,c,u,p,f,b,y,g,m,h,v,E,k,$,_,S,x,I,w,B,N,D,P,F,T,L,R,M,q,V,U;let e=document.getElementById("dashboard-view");if(!e){e=document.createElement("div"),e.id="dashboard-view",e.className="hidden min-h-screen bg-gray-50 pb-8";const K=typeof window<"u"&&window.innerWidth>=640;e.innerHTML=`
            <header class="bg-slate-800 text-white px-3 sm:px-6 h-[48px] sm:h-[52px] flex justify-between items-center sticky top-0 z-40 shadow-md">
                <h2 class="text-base sm:text-xl font-bold truncate">成績ダッシュボード</h2>
                <button id="btn-back-to-menu-dash" class="bg-slate-700 hover:bg-slate-600 text-white px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors">&lt; メニュー</button>
            </header>

            <div class="sticky top-[48px] sm:top-[52px] z-30 bg-white border-b shadow-sm">
                <div id="dashboard-tabs" class="max-w-6xl mx-auto px-2 sm:px-4 flex overflow-x-auto no-scrollbar gap-1">
                    <button data-tab="team-summary" class="px-3 py-2.5 text-xs sm:text-sm min-h-[42px] font-bold text-blue-600 border-b-2 border-blue-600 whitespace-nowrap shrink-0 transition-colors">チーム</button>
                    <button data-tab="personal-summary" class="px-3 py-2.5 text-xs sm:text-sm min-h-[42px] font-bold text-gray-500 border-b-2 border-transparent hover:text-gray-700 whitespace-nowrap shrink-0 transition-colors">個人</button>
                    <button data-tab="ranking" class="px-3 py-2.5 text-xs sm:text-sm min-h-[42px] font-bold text-gray-500 border-b-2 border-transparent hover:text-gray-700 whitespace-nowrap shrink-0 transition-colors">ランキング</button>
                    <button data-tab="comparison" class="px-3 py-2.5 text-xs sm:text-sm min-h-[42px] font-bold text-gray-500 border-b-2 border-transparent hover:text-gray-700 whitespace-nowrap shrink-0 transition-colors">選手比較</button>
                    <button data-tab="detail-analysis" class="px-3 py-2.5 text-xs sm:text-sm min-h-[42px] font-bold text-gray-500 border-b-2 border-transparent hover:text-gray-700 whitespace-nowrap shrink-0 transition-colors">詳細分析</button>
                    <button data-tab="settings" class="px-3 py-2.5 text-xs sm:text-sm min-h-[42px] font-bold text-gray-500 border-b-2 border-transparent hover:text-gray-700 whitespace-nowrap shrink-0 transition-colors">設定</button>
                    <button data-tab="import-data" class="px-3 py-2.5 text-xs sm:text-sm min-h-[42px] font-bold text-gray-500 border-b-2 border-transparent hover:text-gray-700 whitespace-nowrap shrink-0 transition-colors">データ管理</button>
                </div>
            </div>

            <div class="max-w-6xl mx-auto px-2.5 sm:px-4 pt-3 sm:pt-5 space-y-4">
                <!-- 共通絞り込みフィルタ -->
                <div id="dashboard-common-filter" class="bg-white p-3 sm:p-4 rounded-xl shadow-sm border border-gray-100 text-sm">
                    <div class="flex items-center justify-between gap-2 flex-wrap">
                        <div class="flex items-center gap-2 min-w-0 flex-1 flex-wrap">
                            <span class="font-bold text-gray-800 text-xs sm:text-sm whitespace-nowrap">🔍 絞り込み</span>
                            <span id="db-filter-match-count" class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 whitespace-nowrap">0試合</span>
                            <div id="db-filter-active-chips" class="hidden flex items-center gap-1 flex-wrap"></div>
                        </div>
                        <span class="text-[11px] text-gray-400 font-medium hidden md:inline">変更すると即時反映されます</span>
                        <button type="button" id="btn-toggle-db-filter" aria-expanded="false" class="md:hidden px-2.5 py-1.5 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 text-xs font-bold text-gray-700 whitespace-nowrap shrink-0 min-h-[34px]">条件 ▼</button>
                    </div>

                    <div id="db-filter-body" class="hidden md:block pt-3 mt-2.5 border-t border-gray-100 space-y-3">
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                            <div class="bg-gray-50/70 p-2.5 rounded-lg border border-gray-100">
                                <label class="block text-xs font-bold text-gray-600 mb-1">📅 期間</label>
                                <div class="grid grid-cols-2 gap-1.5">
                                    <input type="date" id="db-filter-date-from" class="border border-gray-300 p-2 sm:p-1.5 rounded-md w-full text-base sm:text-xs bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none">
                                    <input type="date" id="db-filter-date-to" class="border border-gray-300 p-2 sm:p-1.5 rounded-md w-full text-base sm:text-xs bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none">
                                </div>
                            </div>
                            <div class="bg-gray-50/70 p-2.5 rounded-lg border border-gray-100">
                                <label class="block text-xs font-bold text-gray-600 mb-1">🏠 対象チーム (正規表現)</label>
                                <input type="text" id="db-filter-home-team-regex" class="border border-gray-300 p-2 sm:p-1.5 rounded-md w-full text-base sm:text-xs bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none" placeholder="例: ありんこアントス@A軍">
                                <div id="db-filter-home-team-regex-error" class="hidden text-[10px] text-red-600 font-bold mt-1"></div>
                                <div id="db-filter-home-team-regex-matched" class="text-[10px] text-gray-500 mt-1 truncate"></div>
                            </div>
                            <div class="bg-gray-50/70 p-2.5 rounded-lg border border-gray-100">
                                <label class="block text-xs font-bold text-gray-600 mb-1">⚔️ 相手チーム (正規表現可)</label>
                                <input type="text" id="db-filter-team-regex" class="border border-gray-300 p-2 sm:p-1.5 rounded-md w-full text-base sm:text-xs bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none" placeholder="例: イーグルス|シャークス">
                            </div>
                        </div>

                        <div class="grid grid-cols-2 md:grid-cols-4 gap-2.5 items-end">
                            <div class="bg-gray-50/70 p-2.5 rounded-lg border border-gray-100 col-span-2 md:col-span-1">
                                <label class="block text-xs font-bold text-gray-600 mb-1">🏆 大会・カテゴリ</label>
                                <input type="text" id="db-filter-category" class="border border-gray-300 p-2 sm:p-1.5 rounded-md w-full text-base sm:text-xs bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none" placeholder="例: 練習試合, 東部近隣大会">
                            </div>
                            <div class="bg-gray-50/70 p-2.5 rounded-lg border border-gray-100">
                                <label class="block text-xs font-bold text-gray-600 mb-1">📊 勝敗</label>
                                <select id="db-filter-outcome" class="border border-gray-300 p-2 sm:p-1.5 rounded-md w-full text-base sm:text-xs font-bold text-gray-800 bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none cursor-pointer">
                                    <option value="all">すべて</option>
                                    <option value="win">⭕ 勝ち</option>
                                    <option value="loss">❌ 負け</option>
                                    <option value="draw">🔺 引分</option>
                                </select>
                            </div>
                            <div class="bg-gray-50/70 p-2.5 rounded-lg border border-gray-100">
                                <label class="block text-xs font-bold text-gray-600 mb-1">⚡ 先制点</label>
                                <select id="db-filter-first-score" class="border border-gray-300 p-2 sm:p-1.5 rounded-md w-full text-base sm:text-xs font-bold text-gray-800 bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none cursor-pointer">
                                    <option value="all">すべて</option>
                                    <option value="scored">⚡ 先制あり</option>
                                    <option value="conceded">🛡️ 先制され</option>
                                </select>
                            </div>
                            <div class="flex items-center gap-2 col-span-2 md:col-span-1">
                                <button id="btn-apply-dashboard-filter" class="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold py-2 px-3 rounded-lg shadow-sm hover:shadow transition-all duration-200 cursor-pointer flex items-center justify-center min-h-[40px] sm:min-h-0">
                                    <span>適用</span>
                                </button>
                                <button id="btn-clear-dashboard-filter" class="bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs font-semibold py-2 px-3 rounded-lg border border-gray-200 transition-all duration-200 cursor-pointer whitespace-nowrap min-h-[40px] sm:min-h-0">
                                    リセット
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="tab-content-team-summary">
                    <div class="space-y-4 sm:space-y-6">
                        <div class="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4">
                            <div class="bg-white p-3 sm:p-4 rounded-lg shadow-md text-center">
                                <div class="text-gray-500 font-bold text-xs mb-1">試合数</div>
                                <div class="text-2xl sm:text-3xl font-black text-gray-800" id="summary-games">0</div>
                            </div>
                            <div class="bg-white p-3 sm:p-4 rounded-lg shadow-md text-center">
                                <div class="text-gray-500 font-bold text-xs mb-1">打率</div>
                                <div class="text-2xl sm:text-3xl font-black text-blue-600" id="summary-avg">.000</div>
                            </div>
                            <div class="bg-white p-3 sm:p-4 rounded-lg shadow-md text-center">
                                <div class="text-gray-500 font-bold text-xs mb-1">得点</div>
                                <div class="text-2xl sm:text-3xl font-black text-green-600" id="summary-runs">0</div>
                            </div>
                            <div class="bg-white p-3 sm:p-4 rounded-lg shadow-md text-center">
                                <div class="text-gray-500 font-bold text-xs mb-1">防御率</div>
                                <div class="text-2xl sm:text-3xl font-black text-red-600" id="summary-era">0.00</div>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                            <div class="bg-white p-3 sm:p-4 rounded-lg shadow-md">
                                <h4 class="font-bold text-gray-700 mb-3 text-sm text-center border-b pb-2">月別 打撃推移</h4>
                                <div class="h-60 sm:h-72 relative">
                                    <canvas id="chart-batting-monthly"></canvas>
                                </div>
                            </div>
                            <div class="bg-white p-3 sm:p-4 rounded-lg shadow-md">
                                <h4 class="font-bold text-gray-700 mb-3 text-sm text-center border-b pb-2">月別 投手推移</h4>
                                <div class="h-64 sm:h-72 relative">
                                    <canvas id="chart-pitching-monthly"></canvas>
                                </div>
                            </div>
                        </div>
                        <div class="bg-white p-3 sm:p-4 rounded-lg shadow-md">
                            <h4 class="font-bold text-gray-700 mb-2 text-sm text-center border-b pb-2">試合別 得失点・累積勝率</h4>
                            <div class="sm:hidden text-[10px] text-gray-400 text-right mb-1">← 試合が多い場合は横スクロール →</div>
                            <div class="overflow-x-auto pb-1">
                                <div id="chart-games-wl-wrap" class="h-64 sm:h-72 relative min-w-full">
                                    <canvas id="chart-games-wl"></canvas>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="tab-content-personal-summary" class="hidden space-y-4 sm:space-y-6">
                    <!-- コントロールパネル -->
                    <div class="bg-white p-3 sm:p-4 rounded-lg shadow-md text-sm space-y-3 no-print">
                        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 items-end">
                            <div>
                                <label class="block text-xs font-bold text-gray-700 mb-1">表示</label>
                                <select id="ps-mode" class="border-2 border-blue-500 font-bold p-2 rounded-md w-full text-base sm:text-xs bg-blue-50 text-blue-900">
                                    <option value="single">👤 個人詳細</option>
                                    <option value="all">👥 全選手一括</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-xs font-bold text-gray-700 mb-1">役割</label>
                                <select id="ps-role" class="border p-2 rounded-md w-full text-base sm:text-xs font-bold bg-white">
                                    <option value="batter">⚾ 打撃</option>
                                    <option value="pitcher">🥎 投手</option>
                                    <option value="fielder">🛡️ 守備</option>
                                </select>
                            </div>
                            <div id="ps-player-select-wrap" class="col-span-2 sm:col-span-1">
                                <label class="block text-xs font-bold text-gray-700 mb-1">選手</label>
                                <select id="ps-player" class="border p-2 rounded-md w-full text-base sm:text-xs font-bold text-gray-800 bg-white"></select>
                            </div>
                            <div>
                                <label class="block text-xs font-bold text-gray-700 mb-1">対象試合</label>
                                <select id="ps-limit-games" class="border p-2 rounded-md w-full text-base sm:text-xs font-bold bg-white">
                                    <option value="all">全試合</option>
                                    <option value="3">直近 3試合</option>
                                    <option value="5" selected>直近 5試合</option>
                                    <option value="10">直近 10試合</option>
                                    <option value="20">直近 20試合</option>
                                </select>
                            </div>
                        </div>

                        <details ${K?"open":""} class="border-t border-gray-100 pt-2.5">
                            <summary class="cursor-pointer text-xs font-bold text-gray-600 select-none">⚙️ 移動平均・出力オプション</summary>
                            <div class="pt-2.5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                                <div class="grid grid-cols-2 gap-2.5 sm:flex sm:items-end">
                                    <div>
                                        <label class="block text-xs font-bold text-gray-700 mb-1">移動平均 単位</label>
                                        <select id="ps-ma-unit" class="border p-2 rounded-md w-full sm:w-32 text-base sm:text-xs bg-white">
                                            <option value="ab">打数/登板単位</option>
                                            <option value="game">試合単位</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label class="block text-xs font-bold text-gray-700 mb-1">ウィンドウ</label>
                                        <div class="flex items-center gap-1.5">
                                            <input type="number" id="ps-ma-window" value="10" min="1" max="100" class="border p-2 rounded-md w-full sm:w-20 text-center text-base sm:text-xs font-bold bg-white">
                                            <span class="text-xs text-gray-500 font-semibold whitespace-nowrap" id="ps-ma-window-label">打数</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="flex gap-2">
                                    <button id="btn-export-ps-csv" class="flex-1 sm:flex-none bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-md font-bold shadow-sm text-xs flex items-center justify-center min-h-[38px] sm:min-h-0">
                                        <span>📥 CSV出力</span>
                                    </button>
                                    <button id="btn-print-ps" class="flex-1 sm:flex-none bg-gray-700 hover:bg-gray-800 text-white px-3 py-2 rounded-md font-bold shadow-sm text-xs flex items-center justify-center min-h-[38px] sm:min-h-0">
                                        <span>🖨️ 印刷/PDF</span>
                                    </button>
                                </div>
                            </div>
                        </details>
                    </div>

                    <!-- 個人詳細コンテナ -->
                    <div id="ps-single-container" class="space-y-4 sm:space-y-6">
                        <!-- 直近コンディション & ハイライト -->
                        <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4" id="ps-highlight-cards">
                            <!-- 動的に挿入 -->
                        </div>

                        <!-- グラフ表示エリア -->
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                            <div class="bg-white p-3 sm:p-4 rounded-lg shadow-md">
                                <div class="flex justify-between items-center mb-2 border-b pb-2">
                                    <h4 class="font-bold text-gray-800 text-sm">📊 累積推移</h4>
                                </div>
                                <div class="h-56 sm:h-72 relative">
                                    <canvas id="chart-ps-raw-stats"></canvas>
                                </div>
                            </div>

                            <div class="bg-white p-3 sm:p-4 rounded-lg shadow-md">
                                <div class="flex flex-wrap justify-between items-baseline gap-1 mb-2 border-b pb-2">
                                    <h4 class="font-bold text-gray-800 text-sm">📈 移動平均推移</h4>
                                    <span id="ps-ma-graph-subtitle" class="text-[11px] font-normal text-gray-500"></span>
                                </div>
                                <div class="h-56 sm:h-72 relative">
                                    <canvas id="chart-ps-moving-avg"></canvas>
                                </div>
                            </div>
                        </div>

                        <!-- 試合別詳細成績一覧テーブル -->
                        <div class="bg-white p-3 sm:p-4 rounded-lg shadow-md">
                            <div class="flex justify-between items-center border-b pb-2 mb-2">
                                <h4 class="font-bold text-gray-800 text-sm">📋 試合別ログ</h4>
                                <span class="text-xs text-gray-500" id="ps-game-count-label"></span>
                            </div>
                            <div class="sm:hidden text-[10px] text-gray-400 text-right mb-1">← 横スクロールできます →</div>
                            <div class="overflow-x-auto">
                                <table class="w-full text-xs text-left border border-gray-200 dash-table">
                                    <thead class="bg-gray-100 text-gray-700" id="ps-game-thead"></thead>
                                    <tbody id="ps-game-tbody" class="divide-y divide-gray-200"></tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <!-- 全選手一括コンテナ -->
                    <div id="ps-all-container" class="space-y-4 sm:space-y-6 hidden">
                        <div class="bg-white p-3 sm:p-4 rounded-lg shadow-md">
                            <div class="flex flex-wrap justify-between items-center gap-2 border-b pb-2 mb-2">
                                <h4 class="font-bold text-gray-800 text-sm sm:text-base" id="ps-all-title">👥 全選手一覧</h4>
                                <span class="text-[11px] sm:text-xs text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full font-bold border border-blue-200" id="ps-all-subtitle"></span>
                            </div>
                            <div class="sm:hidden text-[10px] text-gray-400 text-right mb-1">← 横スクロールできます →</div>
                            <div class="overflow-x-auto">
                                <table class="w-full text-xs text-left border border-gray-200 dash-table">
                                    <thead class="bg-gray-100 text-gray-700" id="ps-all-thead"></thead>
                                    <tbody id="ps-all-tbody" class="divide-y divide-gray-200"></tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

            <div id="tab-content-ranking" class="hidden space-y-3 sm:space-y-4">
                <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2.5">
                    <div class="grid grid-cols-3 sm:inline-flex border border-gray-300 rounded-lg overflow-hidden bg-white shadow-sm w-full sm:w-auto">
                        <button type="button" data-ranking-tab="batter" class="px-4 py-2 text-xs sm:text-sm font-bold bg-blue-600 text-white whitespace-nowrap transition-colors min-h-[40px] sm:min-h-0">打撃</button>
                        <button type="button" data-ranking-tab="pitcher" class="px-4 py-2 text-xs sm:text-sm font-bold bg-white text-gray-700 hover:bg-gray-50 whitespace-nowrap transition-colors min-h-[40px] sm:min-h-0 border-l border-gray-200">投手</button>
                        <button type="button" data-ranking-tab="fielder" class="px-4 py-2 text-xs sm:text-sm font-bold bg-white text-gray-700 hover:bg-gray-50 whitespace-nowrap transition-colors min-h-[40px] sm:min-h-0 border-l border-gray-200">守備</button>
                    </div>
                    <div id="ranking-regulation-bar" class="flex flex-wrap items-center justify-between sm:justify-end gap-2 text-xs bg-blue-50/80 border border-blue-200 px-3 py-2 rounded-lg">
                        <span id="ranking-summary-info" class="font-bold text-blue-900">対象: 0試合 / 規定: 0打席 (×2)</span>
                        <label class="flex items-center space-x-1.5 cursor-pointer font-bold text-blue-800 bg-white px-2.5 py-1 rounded border border-blue-200 shadow-xs select-none" title="ON: 規定打席到達者を上位・規定未満を下段に薄グレー網掛けで表示 / OFF: 全選手を順位付け">
                            <input type="checkbox" id="ranking-regulation-cb" checked class="rounded text-blue-600 focus:ring-blue-500">
                            <span>規定打席を考慮</span>
                        </label>
                    </div>
                </div>

                <!-- モバイル用クイック並び替えバー -->
                <div id="ranking-mobile-sort-wrap" class="sm:hidden flex items-center gap-2 bg-white border border-gray-200 p-2 rounded-lg shadow-sm">
                    <span class="text-[11px] font-bold text-gray-500 whitespace-nowrap">並替:</span>
                    <select id="ranking-mobile-sort" class="flex-1 border border-gray-300 rounded-md px-2 py-1.5 text-base font-bold text-gray-800 bg-white"></select>
                    <button type="button" id="btn-ranking-sort-dir" class="px-3 py-1.5 rounded-md border border-gray-300 bg-gray-50 text-xs font-bold text-gray-700 whitespace-nowrap min-h-[38px]">↓ 降順</button>
                </div>

                <div id="ranking-content-batter" class="bg-white p-2.5 sm:p-4 rounded-lg shadow-md space-y-2">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <details class="text-[11px] text-gray-500">
                            <summary class="cursor-pointer font-semibold text-gray-600 select-none">算出条件・計算式</summary>
                            <div class="mt-1.5 space-y-1 pl-2 border-l-2 border-gray-200">
                                <div id="ranking-mode-note">規定＝対象試合数×2打席（到達者を上位、未満を網掛けで下段に表示）</div>
                                <div>出塁率＝(安打＋四球＋死球)÷(打数＋四球＋死球＋犠飛) ／ 長打率＝塁打÷打数 ／ OPS＝出塁率＋長打率 ／ 得点圏打率＝得点圏安打÷得点圏打数</div>
                            </div>
                        </details>
                        <div class="sm:hidden text-[10px] text-gray-400 ml-auto">← 横スクロールできます →</div>
                    </div>
                    <div class="overflow-x-auto"><table class="w-full text-xs sm:text-sm text-left border dash-table">
                        <thead class="bg-gray-100">
                            <tr>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none dash-sticky-col bg-gray-100" data-sort="name" data-role="batter">選手<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="pa" data-role="batter">打席<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="ab" data-role="batter">打数<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="avg" data-role="batter">打率<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="spAvg" data-role="batter">得点圏打率<span></span></th>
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
                <div id="ranking-content-pitcher" class="bg-white p-2.5 sm:p-4 rounded-lg shadow-md space-y-2 hidden">
                    <div class="sm:hidden text-[10px] text-gray-400 text-right">← 横スクロールできます →</div>
                    <div class="overflow-x-auto"><table class="w-full text-xs sm:text-sm text-left border dash-table">
                        <thead class="bg-gray-100">
                            <tr>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none dash-sticky-col bg-gray-100" data-sort="name" data-role="pitcher">選手<span></span></th>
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
                <div id="ranking-content-fielder" class="bg-white p-2.5 sm:p-4 rounded-lg shadow-md space-y-2 hidden">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <details class="text-[11px] text-gray-500">
                            <summary class="cursor-pointer font-semibold text-gray-600 select-none">算出条件・計算式</summary>
                            <div class="mt-1.5 space-y-1 pl-2 border-l-2 border-gray-200">
                                <div>守備率＝(刺殺＋捕殺)÷(刺殺＋捕殺＋失策) ／ 捕逸＝捕手記録(cat)または1捕手試合のパスボール記録から算出</div>
                                <div class="text-amber-700">UZR・DRSは打球速度・詳細ゾーン別リーグ平均等がないため算出対象外</div>
                            </div>
                        </details>
                        <div class="sm:hidden text-[10px] text-gray-400 ml-auto">← 横スクロールできます →</div>
                    </div>
                    <div class="overflow-x-auto"><table class="w-full text-xs sm:text-sm text-left border dash-table">
                        <thead class="bg-gray-100">
                            <tr>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none dash-sticky-col bg-gray-100" data-sort="name" data-role="fielder">選手<span></span></th>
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

            <div id="tab-content-comparison" class="hidden space-y-4 sm:space-y-6">
                <div class="bg-white p-3.5 sm:p-4 rounded-lg shadow-md text-sm space-y-3 sm:space-y-4">
                    <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 items-end">
                        <div>
                            <label class="block text-xs font-bold text-gray-600 mb-1">役割</label>
                            <select id="comp-role" class="border p-2 rounded-md w-full text-base sm:text-xs font-bold bg-white">
                                <option value="batter">⚾ 打撃</option>
                                <option value="pitcher">🥎 投手</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-gray-600 mb-1">計算方法</label>
                            <select id="comp-calc-mode" class="border p-2 rounded-md w-full text-base sm:text-xs font-bold bg-white">
                                <option value="cumulative">📊 累積</option>
                                <option value="moving_avg">📈 移動平均</option>
                            </select>
                        </div>
                        <div id="comp-window-wrap" class="hidden col-span-2 sm:col-span-1">
                            <label class="block text-xs font-bold text-gray-600 mb-1">直近試合数</label>
                            <div class="flex items-center space-x-1.5">
                                <input type="number" id="comp-ma-window" value="5" min="1" max="100" class="border p-2 rounded-md w-full sm:w-20 text-center text-base sm:text-xs font-bold bg-white">
                                <span class="text-xs text-gray-500 font-semibold whitespace-nowrap">試合</span>
                            </div>
                        </div>
                    </div>
                    <div id="comp-ma-note" class="hidden bg-yellow-50 p-2.5 rounded border border-yellow-200 text-xs text-yellow-800 font-bold">
                        ※各時点の直近指定試合数での移動平均で比較します。
                    </div>
                    <div class="border-t pt-2.5">
                        <div class="flex items-center justify-between mb-2">
                            <label class="text-xs font-bold text-gray-600">対象選手</label>
                            <div class="flex items-center gap-1.5">
                                <button type="button" id="btn-comp-select-all" class="px-2.5 py-1 rounded border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-700 text-[11px] font-bold">全選択</button>
                                <button type="button" id="btn-comp-clear-all" class="px-2.5 py-1 rounded border border-gray-200 bg-gray-100 hover:bg-gray-200 text-gray-600 text-[11px] font-bold">解除</button>
                            </div>
                        </div>
                        <div class="max-h-48 overflow-y-auto border p-2 sm:p-3 rounded-lg grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 bg-gray-50" id="comp-players-list"></div>
                    </div>
                </div>
                <div id="comp-charts-container" class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"></div>
            </div>

            <div id="tab-content-settings" class="hidden space-y-4 sm:space-y-6">
                <div class="bg-white p-3.5 sm:p-5 rounded-lg shadow-md">
                    <div class="flex flex-wrap items-baseline justify-between gap-2 border-b pb-2 mb-4">
                        <h3 class="font-bold text-base sm:text-lg text-gray-800">集計設定</h3>
                        <span class="text-[11px] text-emerald-700 font-semibold">※すべてDB（Supabase）に保存・全端末同期されます</span>
                    </div>
                    <div class="space-y-5">
                        <div>
                            <label class="block text-sm font-bold text-gray-700 mb-2">対象チーム正規表現</label>
                            <div class="flex flex-col sm:flex-row sm:items-center gap-2">
                                <input type="text" id="setting-default-home-team-regex" placeholder="例: ありんこアントス@A軍 または ありんこアントス@[AB]軍" class="border p-2 rounded-md w-full sm:flex-1 text-base sm:text-sm font-mono bg-white">
                                <button type="button" id="btn-save-home-team-regex" class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-bold shadow-sm text-sm whitespace-nowrap min-h-[42px] sm:min-h-0">正規表現を保存</button>
                            </div>
                            <div id="setting-home-team-regex-preview" class="mt-2 text-xs"></div>
                            <p class="text-xs text-gray-500 mt-2">
                                ※大文字/小文字は区別されません。例: <code>ありんこアントス@A軍</code>（A軍のみ）、<code>ありんこアントス@[AB]軍</code>（A軍・B軍両方）、<code>^(ありんこアントス@A軍|ありんこアントス)$</code>（A軍と無印のみ）。
                            </p>
                        </div>
                        <div class="border-t pt-4">
                            <label class="block text-sm font-bold text-gray-700 mb-2">初期フィルタ</label>
                            <div class="space-y-3 max-w-md">
                                <div class="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                                    <span class="text-xs sm:text-sm font-semibold text-gray-600 sm:w-24 shrink-0">期間</span>
                                    <div class="grid grid-cols-2 gap-1.5 w-full">
                                        <input type="date" id="setting-default-date-from" class="border p-2 sm:p-1.5 rounded-md text-base sm:text-sm w-full bg-white">
                                        <input type="date" id="setting-default-date-to" class="border p-2 sm:p-1.5 rounded-md text-base sm:text-sm w-full bg-white">
                                    </div>
                                </div>
                                <div class="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                                    <span class="text-xs sm:text-sm font-semibold text-gray-600 sm:w-24 shrink-0">相手チーム</span>
                                    <input type="text" id="setting-default-team-regex" placeholder="例: イーグルス|シャークス" class="border p-2 sm:p-1.5 rounded-md text-base sm:text-sm w-full bg-white">
                                </div>
                                <div class="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                                    <span class="text-xs sm:text-sm font-semibold text-gray-600 sm:w-24 shrink-0">カテゴリ</span>
                                    <input type="text" id="setting-default-category" placeholder="例: 練習試合" class="border p-2 sm:p-1.5 rounded-md text-base sm:text-sm w-full bg-white">
                                </div>
                                <div class="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                                    <span class="text-xs sm:text-sm font-semibold text-gray-600 sm:w-24 shrink-0">勝敗</span>
                                    <select id="setting-default-outcome" class="border p-2 sm:p-1.5 rounded-md text-base sm:text-sm w-full bg-white">
                                        <option value="all">すべて</option>
                                        <option value="win">⭕ 勝ち</option>
                                        <option value="loss">❌ 負け</option>
                                        <option value="draw">🔺 引分</option>
                                    </select>
                                </div>
                                <div class="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                                    <span class="text-xs sm:text-sm font-semibold text-gray-600 sm:w-24 shrink-0">先制点</span>
                                    <select id="setting-default-first-score" class="border p-2 sm:p-1.5 rounded-md text-base sm:text-sm w-full bg-white">
                                        <option value="all">すべて</option>
                                        <option value="scored">⚡ 先制あり</option>
                                        <option value="conceded">🛡️ 先制され</option>
                                    </select>
                                </div>
                            </div>
                            <div id="settings-db-sync-status" class="text-xs font-bold mt-3 mb-2 text-gray-500"></div>
                            <button id="btn-save-default-date" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-bold shadow-sm text-sm w-full sm:w-auto min-h-[42px] sm:min-h-0">設定を保存</button>
                        </div>
                        <div class="border-t pt-4">
                            <label class="block text-sm font-bold text-gray-700 mb-2">規定打席係数</label>
                            <div class="flex flex-col sm:flex-row sm:items-center gap-2 text-sm">
                                <div class="flex items-center gap-2">
                                    <span class="text-gray-700 font-semibold whitespace-nowrap">規定打席 ＝ 試合数 ×</span>
                                    <input type="number" id="setting-regulation-pa-multiplier" value="2" min="0.1" max="10" step="0.1" class="border p-2 sm:p-1.5 rounded-md w-24 text-center text-base sm:text-sm font-bold bg-white">
                                </div>
                                <button type="button" id="btn-save-regulation-pa" class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 sm:py-1.5 rounded-md font-bold shadow-sm text-sm sm:text-xs min-h-[42px] sm:min-h-0">係数を保存</button>
                            </div>
                            <p class="text-xs text-gray-500 mt-2">※初期値は <code>2</code>（小数第1位まで設定可・四捨五入で算出）。</p>
                        </div>
                    </div>
                </div>
            </div>

            <div id="tab-content-import-data" class="hidden space-y-4 sm:space-y-6 mb-6">
                <div class="bg-white p-4 sm:p-6 rounded-lg shadow-md">
                    <h3 class="text-base sm:text-lg font-bold mb-3 sm:mb-4 border-b pb-2">① CSVデータインポート</h3>
                    <div class="space-y-3 sm:space-y-4">
                        <div>
                            <label class="block text-sm font-bold text-gray-700 mb-1">データ種別</label>
                            <select id="csv-import-type" class="w-full md:w-1/2 border p-2 rounded-md text-base sm:text-sm bg-white">
                                <option value="batter">打者成績 (scorer_stats_raw_b.csv)</option>
                                <option value="pitcher">投手成績 (scorer_stats_raw_p.csv)</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-sm font-bold text-gray-700 mb-1">CSVファイルを選択</label>
                            <input type="file" id="csv-import-file" accept=".csv" class="w-full border p-1.5 rounded-md text-xs sm:text-sm bg-white">
                        </div>
                        <button id="btn-exec-csv-import" class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 sm:py-2 rounded-md shadow font-bold text-sm mt-1 w-full sm:w-auto disabled:bg-gray-400">
                            インポート実行
                        </button>
                    </div>
                    <div id="import-result-msg" class="mt-4 text-sm font-bold hidden"></div>
                </div>

                <div class="bg-white p-4 sm:p-6 rounded-lg shadow-md">
                    <h3 class="text-base sm:text-lg font-bold mb-2 border-b pb-2">② Scorerバックアップの一括インポート＆抽出</h3>
                    <p class="text-xs text-gray-600 mb-3 sm:mb-4">
                        Scorerアプリのバックアップ（<code>scorer_dataYYYYMMDD.txt</code>）または単一試合ファイル（<code>scorer_gameYYYYMMDD.txt</code>）から、DB一括登録やCSV・文字起こし抽出が行えます。
                    </p>
                    <div class="space-y-3 sm:space-y-4">
                        <div>
                            <label class="block text-sm font-bold text-gray-700 mb-1">ファイル選択 (scorer_data*.txt / scorer_game*.txt)</label>
                            <input type="file" id="backup-extract-file" accept=".txt,.json" class="w-full border p-1.5 rounded-md text-xs sm:text-sm bg-white">
                        </div>
                        <div class="flex flex-col sm:flex-row sm:flex-wrap gap-2">
                            <button id="btn-backup-import-db" class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 sm:py-2 rounded-md shadow font-bold text-xs">
                                📥 DBへ一括インポート
                            </button>
                            <button id="btn-extract-raw-b" class="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 sm:py-2 rounded-md shadow font-bold text-xs">
                                📄 raw_b.csv を抽出
                            </button>
                            <button id="btn-extract-raw-p" class="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 sm:py-2 rounded-md shadow font-bold text-xs">
                                📄 raw_p.csv を抽出
                            </button>
                        </div>
                        <div id="backup-game-extract-area" class="hidden border-t pt-4 mt-4 space-y-3">
                            <label class="block text-sm font-bold text-gray-700">試合別抽出 / プレビュー</label>
                            <div class="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:items-center">
                                <select id="backup-game-select" class="border p-2 rounded-md text-base sm:text-xs font-bold bg-white w-full sm:flex-1 sm:min-w-[240px]"></select>
                                <button id="btn-extract-single-game" class="bg-amber-600 hover:bg-amber-700 text-white px-3 py-2.5 sm:py-2 rounded-md shadow font-bold text-xs">
                                    ⚾ 試合(.txt)抽出
                                </button>
                                <button id="btn-extract-game-transcript" class="bg-purple-600 hover:bg-purple-700 text-white px-3 py-2.5 sm:py-2 rounded-md shadow font-bold text-xs">
                                    📝 文字起こし(.txt)
                                </button>
                                <button id="btn-preview-backup-detail" class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2.5 sm:py-2 rounded-md shadow font-bold text-xs">
                                    👁️ 詳細を見る
                                </button>
                            </div>
                        </div>
                        <div id="backup-extract-msg" class="mt-2 text-sm font-bold hidden"></div>
                    </div>
                </div>

                <div class="bg-white p-4 sm:p-6 rounded-lg shadow-md border border-amber-200">
                    <h3 class="text-base sm:text-lg font-bold mb-2 border-b pb-2">③ 重複試合データの確認・統合整理</h3>
                    <p class="text-xs text-gray-600 mb-3">
                        「同じ日付・対戦カード・スコア」のままID違いで重複登録された試合を検出し、1試合に統合します。
                    </p>
                    <div class="flex flex-col sm:flex-row sm:flex-wrap gap-2 mb-3">
                        <button type="button" id="btn-scan-dup-games" class="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2.5 sm:py-2 rounded-md shadow font-bold text-xs">
                            🔍 重複試合を再チェック
                        </button>
                        <button type="button" id="btn-cleanup-dup-games" class="hidden bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 sm:py-2 rounded-md shadow font-bold text-xs">
                            🧹 重複試合を統合・整理
                        </button>
                    </div>
                    <div id="dup-games-status" class="text-xs text-gray-600">DB読み込み後に自動判定されます</div>
                </div>

                <div class="bg-white p-4 sm:p-6 rounded-lg shadow-md border border-red-200">
                    <h3 class="text-base sm:text-lg font-bold mb-2 border-b pb-2 text-red-700">④ 成績データの全削除</h3>
                    <p class="text-xs text-gray-600 mb-3">
                        試合・打撃・投手・選手マスタ・詳細分析データをすべて削除します。<br>
                        <span class="text-emerald-700 font-bold">※ ダッシュボード設定や他機能のデータは削除されません。</span>
                    </p>
                    <div id="reset-db-counts" class="mb-3 p-3 bg-red-50 border border-red-200 rounded text-xs text-gray-700">
                        DB読み込み後に件数が表示されます
                    </div>
                    <label class="flex items-start sm:items-center gap-2 text-xs font-bold text-red-800 mb-3 cursor-pointer select-none">
                        <input type="checkbox" id="confirm-reset-dashboard-db" class="rounded border-red-400 text-red-600 mt-0.5 sm:mt-0 shrink-0">
                        <span>上記データをすべて削除することを確認しました（元に戻せません）</span>
                    </label>
                    <div class="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 sm:gap-3">
                        <button type="button" id="btn-reset-dashboard-db" disabled class="bg-red-600 hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2.5 sm:py-2 rounded-md shadow font-bold text-xs transition-colors">
                            🗑️ 全削除する
                        </button>
                        <span id="reset-db-result-msg" class="text-xs text-gray-600"></span>
                    </div>
                </div>
            </div>

            <div id="tab-content-detail-analysis" class="hidden space-y-4 sm:space-y-6 mb-6">
                <div class="bg-white p-3.5 sm:p-5 rounded-xl shadow-sm border border-gray-100">
                    <div class="flex flex-wrap justify-between items-center gap-2 border-b pb-2.5 mb-3">
                        <div>
                            <h3 class="text-base sm:text-lg font-bold text-gray-800">📊 詳細分析・文字起こし</h3>
                            <p class="text-[11px] sm:text-xs text-gray-500 mt-0.5">上部の絞り込み条件と連動して表示します。</p>
                        </div>
                        <div class="flex items-center gap-2 flex-wrap">
                            <span id="detail-db-status-badge" class="text-[11px] sm:text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">DBデータ確認中...</span>
                            <button id="btn-detail-exit-preview" class="hidden text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-800 border border-amber-300">DB表示に戻す</button>
                        </div>
                    </div>

                    <div id="detail-empty-notice" class="hidden bg-amber-50 border border-amber-200 text-amber-900 p-3.5 rounded-lg text-xs sm:text-sm space-y-1.5 mb-3">
                        <div class="font-bold">まだDBに詳細プレイデータがインポートされていません（または一致する試合がありません）。</div>
                        <p class="text-xs">「データ管理」タブの ② Scorerバックアップから <code>scorer_data*.txt</code> / <code>scorer_game*.txt</code> を一括インポートしてください。</p>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 items-end">
                        <div>
                            <label class="block text-xs font-bold text-gray-700 mb-1">対象試合</label>
                            <select id="detail-scope-select" class="border-2 border-indigo-300 p-2 rounded-lg w-full text-base sm:text-sm font-bold bg-white text-gray-800"></select>
                        </div>
                        <details class="text-xs bg-gray-50 border rounded-lg p-2.5">
                            <summary class="cursor-pointer font-bold text-gray-700 select-none">📂 ローカルファイルを一時読み込み（任意）</summary>
                            <div class="mt-2 flex flex-col sm:flex-row gap-2 sm:items-center">
                                <input type="file" id="detail-analysis-file" accept=".txt,.json" class="w-full sm:flex-1 text-xs border p-1 rounded bg-white">
                                <button id="btn-load-detail-data" class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 sm:py-1.5 rounded font-bold text-xs min-h-[38px] sm:min-h-0 whitespace-nowrap">一時プレビュー</button>
                            </div>
                        </details>
                    </div>
                    <div id="detail-games-quicklist" class="hidden mt-3 pt-3 border-t border-gray-100"></div>
                    <div id="detail-jump-transcript-bar" class="hidden mt-3 pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 bg-purple-50/70 px-3 py-2 rounded-lg border border-purple-200">
                        <span class="text-xs font-bold text-purple-900">📋 下部にスコア表・経過文字起こしを表示中</span>
                        <button type="button" id="btn-jump-to-transcript" class="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm whitespace-nowrap cursor-pointer">📝 文字起こしへ ↓</button>
                    </div>
                </div>

                <!-- チーム詳細サマリー（エラー発生・イニング別得点アウト状況） -->
                <div id="detail-team-overview" class="hidden grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    <div class="bg-white p-3.5 sm:p-4 rounded-lg shadow border">
                        <h4 class="font-black text-gray-800 text-sm border-b pb-2 mb-3">📈 イニング別 得失点</h4>
                        <div class="h-56 relative">
                            <canvas id="chart-detail-innings"></canvas>
                        </div>
                    </div>
                    <div class="bg-white p-3.5 sm:p-4 rounded-lg shadow border">
                        <h4 class="font-black text-gray-800 text-sm border-b pb-2 mb-3">🛡️ ポジション別エラー</h4>
                        <div id="detail-team-errors-summary" class="text-xs space-y-2 max-h-56 overflow-y-auto"></div>
                    </div>
                </div>

                <div id="detail-analysis-dashboard" class="space-y-4 sm:space-y-6 hidden">
                    <!-- 選手選択エリア -->
                    <div class="bg-blue-50 border border-blue-200 p-3.5 sm:p-4 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div class="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 w-full sm:w-auto">
                            <label class="font-black text-blue-900 text-sm sm:text-base whitespace-nowrap">対象選手</label>
                            <select id="detail-player-select" class="border-2 border-blue-400 p-2 rounded-lg text-base sm:text-sm font-bold bg-white text-gray-800 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"></select>
                        </div>
                        <div class="text-[11px] sm:text-xs text-blue-700 font-semibold bg-blue-100/50 px-2.5 py-1 rounded-full border border-blue-200 self-start sm:self-auto">
                            ※ありんこアントス所属選手のみ
                        </div>
                    </div>

                    <!-- 一括表示グリッド -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                        
                        <!-- 1. 打撃結果内訳 & ドーナツグラフ -->
                        <div class="bg-white p-3.5 sm:p-4 rounded-lg shadow border flex flex-col justify-between">
                            <h4 class="font-black text-gray-800 text-sm border-b pb-2 mb-3">⚾ 打撃結果</h4>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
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
                        <div class="bg-white p-3.5 sm:p-4 rounded-lg shadow border min-h-[250px] flex flex-col">
                            <h4 class="font-black text-gray-800 text-sm border-b pb-2 mb-3">🎯 打球方向</h4>
                            <div class="h-48 relative flex-grow">
                                <canvas id="chart-detail-player-direction"></canvas>
                            </div>
                        </div>

                        <!-- 3. チャンス・得点圏状況 & 盗塁 -->
                        <div class="bg-white p-3.5 sm:p-4 rounded-lg shadow border flex flex-col justify-between">
                            <h4 class="font-black text-gray-800 text-sm border-b pb-2 mb-3">🔥 得点圏・走塁</h4>
                            <div class="space-y-4 text-sm flex-grow flex flex-col justify-around">
                                <div class="grid grid-cols-2 gap-3">
                                    <div class="bg-red-50 p-3 rounded-lg border border-red-100 text-center">
                                        <div class="text-xs text-red-700 font-bold mb-1">得点圏安打率</div>
                                        <div class="text-xl sm:text-2xl font-black text-red-600" id="stat-p-chance-avg">.000</div>
                                        <div class="text-[10px] text-red-500 mt-1" id="stat-p-chance-detail">0打席 0安打</div>
                                    </div>
                                    <div class="bg-green-50 p-3 rounded-lg border border-green-100 text-center">
                                        <div class="text-xs text-green-700 font-bold mb-1">盗塁成功率</div>
                                        <div class="text-xl sm:text-2xl font-black text-green-600" id="stat-p-steal-rate">0.0%</div>
                                        <div class="text-[10px] text-green-500 mt-1" id="stat-p-steal-detail">成功0 / 企図0</div>
                                    </div>
                                </div>
                                <div class="bg-gray-50 p-2.5 rounded-lg border text-xs space-y-1 text-gray-700">
                                    <div>・<strong>総打点 (RBI):</strong> <span class="font-bold text-gray-900" id="stat-p-rbi">0</span> 点</div>
                                    <div>・走者2塁以上のシチュエーションを集計</div>
                                </div>
                            </div>
                        </div>

                        <!-- 4. 守備・エラー状況 -->
                        <div class="bg-white p-3.5 sm:p-4 rounded-lg shadow border">
                            <h4 class="font-black text-gray-800 text-sm border-b pb-2 mb-3">🛡️ エラー内訳</h4>
                            <div class="space-y-3 text-sm">
                                <div class="bg-yellow-50 p-3 rounded-lg border border-yellow-100 text-center">
                                    <div class="text-xs text-yellow-700 font-bold mb-1">期間内総エラー数</div>
                                    <div class="text-xl sm:text-2xl font-black text-yellow-600" id="stat-p-errors-count">0 件</div>
                                </div>
                                <div class="overflow-y-auto max-h-28 text-xs border rounded bg-gray-50 p-2 space-y-1 text-gray-700" id="stat-p-errors-detail">
                                    <!-- エラーのあったポジションやイニングが表示される -->
                                </div>
                            </div>
                        </div>

                        <!-- 5. カウント別分析 -->
                        <div class="bg-white p-3.5 sm:p-4 rounded-lg shadow border md:col-span-2 min-h-[280px] flex flex-col">
                            <h4 class="font-black text-gray-800 text-sm border-b pb-2 mb-3">📊 カウント別打撃</h4>
                            <div class="h-56 sm:h-60 relative flex-grow">
                                <canvas id="chart-detail-player-count"></canvas>
                            </div>
                        </div>

                    </div>
                </div>

                <!-- 試合ごとの文字起こし・スコアボード表示エリア（詳細分析の下に配置・個別試合選択時に表示） -->
                <div id="detail-transcript-panel" class="hidden bg-white p-3.5 sm:p-5 rounded-xl shadow-md border border-gray-200 space-y-3 sm:space-y-4">
                    <div class="flex flex-wrap justify-between items-center gap-2 border-b pb-2.5">
                        <div>
                            <h4 class="font-black text-gray-800 text-sm sm:text-base" id="detail-transcript-title">📋 スコア・経過</h4>
                            <div class="text-xs text-gray-500 mt-0.5" id="detail-transcript-meta"></div>
                        </div>
                        <div class="flex flex-wrap gap-1.5 sm:gap-2">
                            <button type="button" id="btn-jump-to-detail-top" class="bg-gray-50 hover:bg-gray-100 text-gray-700 border px-2.5 py-1.5 rounded-lg text-xs font-bold">↑ 上へ</button>
                            <button type="button" id="btn-detail-back-to-all" class="bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 px-2.5 py-1.5 rounded-lg text-xs font-bold">← 全試合</button>
                            <button type="button" id="btn-detail-copy-transcript" class="bg-gray-100 hover:bg-gray-200 text-gray-800 border px-2.5 py-1.5 rounded-lg text-xs font-bold">📋 コピー</button>
                            <button type="button" id="btn-detail-download-transcript" class="bg-purple-600 hover:bg-purple-700 text-white px-2.5 py-1.5 rounded-lg text-xs font-bold shadow-sm">📥 .txt</button>
                        </div>
                    </div>

                    <!-- イニングスコア表 (R H B E) -->
                    <div class="sm:hidden text-[10px] text-gray-400 text-right">← 横スクロールできます →</div>
                    <div class="overflow-x-auto">
                        <table class="w-full text-xs text-center border border-gray-300 dash-table" id="detail-scoreboard-table"></table>
                    </div>
                    <div class="text-xs text-gray-600 space-y-0.5 bg-gray-50 p-2.5 rounded border" id="detail-battery-hr-info"></div>

                    <!-- Scorer風コントローラ (全体 / 各攻撃回 + 投球表示トグル) -->
                    <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 pt-1">
                        <div class="flex flex-nowrap overflow-x-auto no-scrollbar gap-1.5 pb-1 sm:flex-wrap" id="detail-transcript-half-tabs"></div>
                        <label class="flex items-center space-x-1.5 text-xs font-bold text-gray-700 cursor-pointer select-none bg-gray-100 px-3 py-1.5 rounded-lg border self-start sm:self-auto shrink-0">
                            <input type="checkbox" id="detail-transcript-show-pitches" class="rounded text-blue-600">
                            <span>投球カウントも表示</span>
                        </label>
                    </div>

                    <!-- タイムラインカード一覧 -->
                    <div id="detail-transcript-timeline" class="max-h-[540px] overflow-y-auto space-y-1.5 border rounded-lg p-2.5 sm:p-3 bg-stone-50"></div>
                </div>
            </div>
            </div>
        `,(t=document.getElementById("app-view"))==null||t.parentNode.appendChild(e),document.getElementById("btn-back-to-menu-dash").addEventListener("click",()=>{al(()=>Promise.resolve().then(()=>Km),void 0).then(A=>A.switchAuthScreen("app-menu-view"))}),document.getElementById("btn-exec-csv-import").addEventListener("click",$l),(n=document.getElementById("backup-extract-file"))==null||n.addEventListener("change",Sl),(a=document.getElementById("btn-backup-import-db"))==null||a.addEventListener("click",Tl),(s=document.getElementById("btn-extract-raw-b"))==null||s.addEventListener("click",()=>Wo("batter")),(r=document.getElementById("btn-extract-raw-p"))==null||r.addEventListener("click",()=>Wo("pitcher")),(o=document.getElementById("btn-extract-single-game"))==null||o.addEventListener("click",Cl),(d=document.getElementById("btn-extract-game-transcript"))==null||d.addEventListener("click",Dl),(i=document.getElementById("btn-preview-backup-detail"))==null||i.addEventListener("click",Nl),(l=document.getElementById("btn-scan-dup-games"))==null||l.addEventListener("click",Oi),(c=document.getElementById("btn-cleanup-dup-games"))==null||c.addEventListener("click",Ll),(u=document.getElementById("confirm-reset-dashboard-db"))==null||u.addEventListener("change",A=>{const j=document.getElementById("btn-reset-dashboard-db");j&&(j.disabled=!A.target.checked)}),(p=document.getElementById("btn-reset-dashboard-db"))==null||p.addEventListener("click",Al),(f=document.getElementById("btn-load-detail-data"))==null||f.addEventListener("click",Ol),(b=document.getElementById("detail-scope-select"))==null||b.addEventListener("change",A=>sa(!0,A.target.value)),(y=document.getElementById("btn-detail-back-to-all"))==null||y.addEventListener("click",()=>sa(!0,"all")),(g=document.getElementById("btn-detail-exit-preview"))==null||g.addEventListener("click",()=>{qt=[],sa(!1,"all")}),(m=document.getElementById("detail-transcript-show-pitches"))==null||m.addEventListener("change",A=>{ss=A.target.checked,mo()}),(h=document.getElementById("btn-detail-copy-transcript"))==null||h.addEventListener("click",Pl),(v=document.getElementById("btn-detail-download-transcript"))==null||v.addEventListener("click",Rl),(E=document.getElementById("btn-jump-to-transcript"))==null||E.addEventListener("click",()=>{var A;(A=document.getElementById("detail-transcript-panel"))==null||A.scrollIntoView({behavior:"smooth",block:"start"})}),(k=document.getElementById("btn-jump-to-detail-top"))==null||k.addEventListener("click",()=>{var A;(A=document.getElementById("tab-content-detail-analysis"))==null||A.scrollIntoView({behavior:"smooth",block:"start"})}),document.querySelectorAll("#dashboard-tabs button").forEach(A=>{A.addEventListener("click",j=>{Bi(j.currentTarget.dataset.tab)})}),($=document.getElementById("btn-toggle-db-filter"))==null||$.addEventListener("click",A=>{const j=document.getElementById("db-filter-body");if(!j)return;const W=j.classList.contains("hidden");j.classList.toggle("hidden",!W),A.currentTarget.setAttribute("aria-expanded",W?"true":"false"),A.currentTarget.textContent=W?"閉じる ▲":"条件 ▼"}),document.querySelectorAll("button[data-ranking-tab]").forEach(A=>{A.addEventListener("click",j=>{var re,le;const W=j.currentTarget,de=W.dataset.rankingTab||"batter";Dn=de,document.querySelectorAll("button[data-ranking-tab]").forEach(ce=>{ce.classList.remove("bg-blue-600","text-white"),ce.classList.add("bg-white","text-gray-700","hover:bg-gray-50")}),["batter","pitcher","fielder"].forEach(ce=>{var be;return(be=document.getElementById(`ranking-content-${ce}`))==null?void 0:be.classList.add("hidden")}),W.classList.remove("bg-white","text-gray-700","hover:bg-gray-50"),W.classList.add("bg-blue-600","text-white"),(re=document.getElementById(`ranking-content-${de}`))==null||re.classList.remove("hidden"),(le=document.getElementById("ranking-regulation-bar"))==null||le.classList.toggle("hidden",de!=="batter"),qs(de)})}),(_=document.getElementById("ranking-mobile-sort"))==null||_.addEventListener("change",A=>{Vo(Dn,A.target.value,!0)}),(S=document.getElementById("btn-ranking-sort-dir"))==null||S.addEventListener("click",()=>{const A=Cn[Dn];A&&(A.order=A.order==="asc"?"desc":"asc",Qa(Dn))}),qs(Dn),(x=document.getElementById("ranking-regulation-cb"))==null||x.addEventListener("change",A=>{Os=A.target.checked,co()}),document.querySelectorAll("#tab-content-ranking th[data-sort]").forEach(A=>{A.addEventListener("click",j=>{const W=j.currentTarget.dataset.role,de=j.currentTarget.dataset.sort;Vo(W,de)})}),document.getElementById("btn-apply-dashboard-filter").addEventListener("click",An),["db-filter-date-from","db-filter-date-to","db-filter-outcome","db-filter-first-score"].forEach(A=>{var j;(j=document.getElementById(A))==null||j.addEventListener("change",An)}),["db-filter-home-team-regex","db-filter-team-regex","db-filter-category"].forEach(A=>{var j,W;(j=document.getElementById(A))==null||j.addEventListener("change",An),(W=document.getElementById(A))==null||W.addEventListener("input",An)}),document.getElementById("btn-clear-dashboard-filter").addEventListener("click",()=>{document.getElementById("db-filter-date-from").value=fe.defaultFilterDate.from||"",document.getElementById("db-filter-date-to").value=fe.defaultFilterDate.to||"";const A=document.getElementById("db-filter-home-team-regex");A&&(A.value=fe.homeTeamRegex||""),document.getElementById("db-filter-team-regex").value=fe.defaultFilterDate.teamRegex||"",document.getElementById("db-filter-category").value=fe.defaultFilterDate.category||"";const j=document.getElementById("db-filter-outcome");j&&(j.value=fe.defaultFilterDate.outcome||"all");const W=document.getElementById("db-filter-first-score");W&&(W.value=fe.defaultFilterDate.firstScore||"all"),An()}),["ps-mode","ps-player","ps-role","ps-limit-games","ps-ma-unit","ps-ma-window"].forEach(A=>{var j;return(j=document.getElementById(A))==null?void 0:j.addEventListener("change",()=>{var ce,be,oe,Ge;A==="ps-role"&&Or("ps");const W=(ce=document.getElementById("ps-ma-unit"))==null?void 0:ce.value,de=((be=document.getElementById("ps-role"))==null?void 0:be.value)||"batter",re=document.getElementById("ps-ma-window-label");re&&(re.textContent=W==="ab"?de==="fielder"?"機会":"打数/登板":"試合");const le=((oe=document.getElementById("ps-mode"))==null?void 0:oe.value)==="single";(Ge=document.getElementById("ps-player-select-wrap"))==null||Ge.classList.toggle("hidden",!le),lo()})}),(I=document.getElementById("btn-export-ps-csv"))==null||I.addEventListener("click",vl),(w=document.getElementById("btn-print-ps"))==null||w.addEventListener("click",()=>window.print()),(B=document.getElementById("comp-players-list"))==null||B.addEventListener("change",Bn),(N=document.getElementById("btn-comp-select-all"))==null||N.addEventListener("click",()=>{document.querySelectorAll(".comp-player-cb").forEach(A=>{A.checked=!0}),Bn()}),(D=document.getElementById("btn-comp-clear-all"))==null||D.addEventListener("click",()=>{document.querySelectorAll(".comp-player-cb").forEach(A=>{A.checked=!1}),Bn()}),(P=document.getElementById("comp-role"))==null||P.addEventListener("change",()=>{Or("comp"),Bn()}),(F=document.getElementById("comp-calc-mode"))==null||F.addEventListener("change",Bn),(T=document.getElementById("comp-ma-window"))==null||T.addEventListener("change",Bn),(L=document.getElementById("comp-ma-window"))==null||L.addEventListener("input",Bn),(R=document.getElementById("btn-save-home-team-regex"))==null||R.addEventListener("click",El),(M=document.getElementById("setting-default-home-team-regex"))==null||M.addEventListener("input",()=>Xa()),(q=document.getElementById("setting-default-home-team-regex"))==null||q.addEventListener("change",()=>Xa()),(V=document.getElementById("btn-save-regulation-pa"))==null||V.addEventListener("click",_l),(U=document.getElementById("btn-save-default-date"))==null||U.addEventListener("click",async()=>{var we,O;const A=document.getElementById("setting-default-date-from").value,j=document.getElementById("setting-default-date-to").value,W=document.getElementById("setting-default-team-regex").value.trim(),de=document.getElementById("setting-default-category").value.trim(),re=((we=document.getElementById("setting-default-outcome"))==null?void 0:we.value)||"all",le=((O=document.getElementById("setting-default-first-score"))==null?void 0:O.value)||"all",ce=document.getElementById("setting-regulation-pa-multiplier"),be=Ea(ce?ce.value:fe.regulationPaMultiplier);ce&&(ce.value=String(be));const oe=document.getElementById("setting-default-home-team-regex"),$e=((oe==null?void 0:oe.value)??"").trim()||fe.homeTeamRegex||Ba(fe.homeTeamNames),ht=Vt($e);if(ht.error){alert(`集計対象チームの正規表現に誤りがあります: ${ht.error}`);return}oe&&(oe.value=$e);const ct={from:A,to:j,teamRegex:W,category:de,outcome:re,firstScore:le,_updatedAt:Date.now()},at={multiplier:be,_updatedAt:Date.now()},yt={regex:$e,_updatedAt:Date.now()};localStorage.setItem("ants_defaultFilterDate",JSON.stringify(ct)),localStorage.setItem("ants_regulationPaMultiplier",String(be)),localStorage.setItem("ants_homeTeamRegex",$e),ee("デフォルト設定を保存中...");try{await Promise.all([Ya("defaultFilterDate",ct,"DASHBOARD_DEFAULT_FILTER",ct),Ya("regulationPaMultiplier",at,"DASHBOARD_REGULATION_PA",at),Ya("homeTeamRegex",yt,"DASHBOARD_HOME_TEAM_REGEX",yt)]),la(!0,"デフォルト設定をSupabase DBへ保存・同期しました"),alert("デフォルト設定（集計対象チーム正規表現・フィルタ・規定打席係数）をDBに保存し、同期しました。")}catch(G){console.error("Supabase sync failed",G),la(!1,`DB同期に失敗 (このブラウザのみ保存): ${G.message}`),alert("DBへの同期に失敗しましたが、このブラウザには保存されました: "+G.message)}finally{Q()}fe.defaultFilterDate=ct,fe.regulationPaMultiplier=be,fe.homeTeamRegex=$e;const st=document.getElementById("db-filter-date-from"),Qe=document.getElementById("db-filter-date-to"),Te=document.getElementById("db-filter-home-team-regex"),je=document.getElementById("db-filter-team-regex"),Ve=document.getElementById("db-filter-category"),te=document.getElementById("db-filter-outcome"),Y=document.getElementById("db-filter-first-score");st&&(st.value=A),Qe&&(Qe.value=j),Te&&(Te.value=$e),je&&(je.value=W),Ve&&(Ve.value=de),te&&(te.value=re),Y&&(Y.value=le),Xa($e),An()})}}function Bi(e){var s;const t=new Set(["team-summary","personal-summary","ranking","comparison","detail-analysis"]);document.querySelectorAll("#dashboard-tabs button").forEach(r=>{r.classList.remove("text-blue-600","border-blue-600"),r.classList.add("text-gray-500","border-transparent")}),["team-summary","personal-summary","ranking","comparison","settings","import-data","detail-analysis"].forEach(r=>{var o;(o=document.getElementById(`tab-content-${r}`))==null||o.classList.add("hidden")});const n=document.querySelector(`#dashboard-tabs button[data-tab="${e}"]`);n&&(n.classList.remove("text-gray-500","border-transparent"),n.classList.add("text-blue-600","border-blue-600")),(s=document.getElementById(`tab-content-${e}`))==null||s.classList.remove("hidden");const a=document.getElementById("dashboard-common-filter");a&&a.classList.toggle("hidden",!t.has(e))}async function Ya(e,t,n,a){const[s,r]=await Promise.all([C.from("master_data").upsert({key:n,data:a},{onConflict:"key"}),C.from("dashboard_settings").upsert({key:e,value:t},{onConflict:"key"})]);if(s.error&&r.error)throw s.error;s.error&&console.warn("master_data upsert warning:",s.error),r.error&&console.warn("dashboard_settings upsert warning:",r.error)}function la(e,t=""){const n=document.getElementById("settings-db-sync-status");n&&(e?(n.textContent=`✅ ${t||"DB (Supabase) と同期済みです（LocalStorageによる上書きは無効化）"}`,n.className="text-xs font-bold mb-3 text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded"):(n.textContent=`⚠️ ${t||"DBに設定が未登録のため初期値・ローカルキャッシュを表示中（「設定を保存」でDB同期できます）"}`,n.className="text-xs font-bold mb-3 text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded"))}async function Ga(e,t=1e3){const n=e();if(typeof(n==null?void 0:n.range)!="function")return await n;const a=[];let s=0;for(;;){const{data:r,error:o}=await e().range(s,s+t-1);if(o)return{data:null,error:o};const d=Array.isArray(r)?r:[];if(a.push(...d),d.length<t)break;s+=t}return{data:a,error:null}}async function fs(){ee("成績データを読み込み中...");try{const[{data:e,error:t},{data:n,error:a},{data:s,error:r},{data:o,error:d},{data:i},{data:l},{data:c,error:u}]=await Promise.all([Ga(()=>C.from("games").select("*").order("date",{ascending:!0}).order("id",{ascending:!0})),Ga(()=>C.from("batter_stats").select("*").order("game_id",{ascending:!0}).order("player_id",{ascending:!0})),Ga(()=>C.from("pitcher_stats").select("*").order("game_id",{ascending:!0}).order("player_id",{ascending:!0})),Ga(()=>C.from("players").select("*").order("id",{ascending:!0})),C.from("dashboard_settings").select("*"),C.from("master_data").select("key, data").in("key",["DASHBOARD_DEFAULT_FILTER","DASHBOARD_HOME_TEAMS","DASHBOARD_HOME_TEAM_REGEX","DASHBOARD_REGULATION_PA"]),Ga(()=>C.from("master_data").select("key, data").like("key","SCORER_GAME_DETAIL_%").order("key",{ascending:!0}))]);if(t)throw t;if(a)throw a;if(r)throw r;if(d)throw d;u&&console.warn("detailRowsData fetch warning:",u),Wt=e||[],pn=n||[],wn=s||[],wt=o||[],Pt=(c||[]).map(T=>T==null?void 0:T.data).filter(T=>T&&(T.gid!==void 0||T.cd)).sort((T,L)=>String(L.date||"").localeCompare(String(T.date||""))||(L.gid||0)-(T.gid||0));let p=["ありんこアントス@A軍"],f="ありんこアントス@A軍",b={from:"",to:"",teamRegex:"",category:"",outcome:"all",firstScore:"all"},y=2,g=!1,m=!1,h=!1,v=!1,E=-1,k=-1,$=-1,_=-1;const S=T=>{if(typeof T=="string")try{return JSON.parse(T)}catch{return null}return T};if(Array.isArray(i)){const T=i.find(A=>A.key==="homeTeamNames"),L=S(T==null?void 0:T.value);Array.isArray(L)&&L.length>0&&(p=L,g=!0,E=0);const R=i.find(A=>A.key==="defaultFilterDate"),M=S(R==null?void 0:R.value);M&&typeof M=="object"&&(b={from:M.from||"",to:M.to||"",teamRegex:M.teamRegex||"",category:M.category||"",outcome:M.outcome||"all",firstScore:M.firstScore||"all"},h=!0,$=Number(M._updatedAt||0));const q=i.find(A=>A.key==="regulationPaMultiplier"),V=S(q==null?void 0:q.value);if(V!=null){const A=typeof V=="object"?V.multiplier:V;Number.isFinite(parseFloat(A))&&parseFloat(A)>0&&(y=Ea(A),v=!0,_=typeof V=="object"?Number(V._updatedAt||0):0)}const U=i.find(A=>A.key==="homeTeamRegex"),K=S(U==null?void 0:U.value);if(K!=null){const A=typeof K=="object"?K.regex:K;typeof A=="string"&&A.trim()&&!Vt(A).error&&(f=A.trim(),m=!0,k=typeof K=="object"?Number(K._updatedAt||0):0)}}if(Array.isArray(l)){const T=l.find(A=>A.key==="DASHBOARD_HOME_TEAMS"),L=S(T==null?void 0:T.data);if(L){const A=Array.isArray(L)?L:Array.isArray(L.teams)?L.teams:null,j=Number(L._updatedAt||1);A&&A.length>0&&(!g||j>=E)&&(p=A,g=!0,E=j)}const R=l.find(A=>A.key==="DASHBOARD_DEFAULT_FILTER"),M=S(R==null?void 0:R.data);if(M&&typeof M=="object"){const A=Number(M._updatedAt||1);(!h||A>=$)&&(b={from:M.from||"",to:M.to||"",teamRegex:M.teamRegex||"",category:M.category||"",outcome:M.outcome||"all",firstScore:M.firstScore||"all"},h=!0,$=A)}const q=l.find(A=>A.key==="DASHBOARD_REGULATION_PA"),V=S(q==null?void 0:q.data);if(V!=null){const A=typeof V=="object"?V.multiplier:V,j=typeof V=="object"?Number(V._updatedAt||1):1;Number.isFinite(parseFloat(A))&&parseFloat(A)>0&&(!v||j>=_)&&(y=Ea(A),v=!0,_=j)}const U=l.find(A=>A.key==="DASHBOARD_HOME_TEAM_REGEX"),K=S(U==null?void 0:U.data);if(K!=null){const A=typeof K=="object"?K.regex:K,j=typeof K=="object"?Number(K._updatedAt||1):1;typeof A=="string"&&A.trim()&&!Vt(A).error&&(!m||j>=k)&&(f=A.trim(),m=!0,k=j)}}if(g)localStorage.setItem("ants_homeTeamNames",JSON.stringify(p));else{const T=localStorage.getItem("ants_homeTeamNames");if(T)try{const L=JSON.parse(T);Array.isArray(L)&&L.length>0&&(p=L)}catch{}}if(h)localStorage.setItem("ants_defaultFilterDate",JSON.stringify(b));else{const T=localStorage.getItem("ants_defaultFilterDate");if(T)try{const L=JSON.parse(T);b={from:L.from||"",to:L.to||"",teamRegex:L.teamRegex||"",category:L.category||"",outcome:L.outcome||"all",firstScore:L.firstScore||"all"}}catch{}}if(v)localStorage.setItem("ants_regulationPaMultiplier",String(y));else{const T=localStorage.getItem("ants_regulationPaMultiplier");T&&Number.isFinite(parseFloat(T))&&parseFloat(T)>0&&(y=Ea(T))}if(m)localStorage.setItem("ants_homeTeamRegex",f);else if(g)f=Ba(p);else{const T=localStorage.getItem("ants_homeTeamRegex");T&&T.trim()&&!Vt(T).error?f=T.trim():f=Ba(p)}la(h||g||m||v),fe.homeTeamNames=p,fe.homeTeamRegex=f,fe.defaultFilterDate=b,fe.regulationPaMultiplier=y;const x=document.getElementById("setting-default-home-team-regex");x&&(x.value=fe.homeTeamRegex||""),Xa(fe.homeTeamRegex);const I=document.getElementById("setting-default-date-from"),w=document.getElementById("setting-default-date-to"),B=document.getElementById("setting-default-team-regex"),N=document.getElementById("setting-default-category"),D=document.getElementById("setting-default-outcome"),P=document.getElementById("setting-default-first-score"),F=document.getElementById("setting-regulation-pa-multiplier");if(I&&(I.value=fe.defaultFilterDate.from||""),w&&(w.value=fe.defaultFilterDate.to||""),B&&(B.value=fe.defaultFilterDate.teamRegex||""),N&&(N.value=fe.defaultFilterDate.category||""),D&&(D.value=fe.defaultFilterDate.outcome||"all"),P&&(P.value=fe.defaultFilterDate.firstScore||"all"),F&&(F.value=String(fe.regulationPaMultiplier)),!qo)document.getElementById("btn-clear-dashboard-filter").click(),qo=!0;else{const T=document.getElementById("db-filter-home-team-regex");T&&!T.value.trim()&&(T.value=fe.homeTeamRegex||""),An()}Oi(),Bl()}catch(e){console.error(e),alert("成績データの取得に失敗しました: "+e.message)}finally{Q()}}function Ye(e){return Mr(e,sl())}function ro(e){const t=Ye(e.team_first);let n=0,a=0;if(e.score&&typeof e.score=="string"){const o=e.score.match(/\d+/g);if(o&&o.length>=2){const d=parseInt(o[0],10),i=parseInt(o[1],10);return t?(n=d,a=i):(n=i,a=d),{tr:n,or:a,isAntsFirst:t}}}const s=parseInt(e.runs_first??e.score_first??0,10)||0,r=parseInt(e.runs_second??e.score_second??0,10)||0;return t?(n=s,a=r):(n=r,a=s),{tr:n,or:a,isAntsFirst:t}}function il(e){const t=Ye(e.team_first);if(e.first_score_team)return Ye(e.first_score_team)?"scored":"conceded";if(e.first_scored!==void 0&&e.first_scored!==null){if(e.first_scored==="home"||e.first_scored===!0||e.first_scored===1)return"scored";if(e.first_scored==="opp"||e.first_scored===!1||e.first_scored===0)return"conceded"}const n=e.inning_scores||e.score_detail||e.innings;if(n&&typeof n=="string"&&n.includes("|")){const[r,o]=n.split("|"),d=r.split(/[,-]/).map(c=>parseInt(c.trim(),10)||0),i=o.split(/[,-]/).map(c=>parseInt(c.trim(),10)||0),l=Math.max(d.length,i.length);for(let c=0;c<l;c++){const u=d[c]||0,p=i[c]||0;if(u>0&&p===0)return t?"scored":"conceded";if(p>0&&u===0)return t?"conceded":"scored";if(u>0&&p>0)return t?"scored":"conceded"}}const{tr:a,or:s}=ro(e);return a===0&&s===0?"unknown":a>0&&s===0?"scored":s>0&&a===0?"conceded":t?a>0?"scored":"conceded":s>0?"conceded":"scored"}function Rt(e){if(!e)return"";const t=String(e).split("T")[0].replace(/\//g,"-").split("-");if(t.length===3){const n=parseInt(t[0],10),a=parseInt(t[1],10),s=parseInt(t[2],10);if(!isNaN(n)&&!isNaN(a)&&!isNaN(s))return`${n}-${String(a).padStart(2,"0")}-${String(s).padStart(2,"0")}`}return""}function en(e){return String(e||"").replace(/髙/g,"高").replace(/[\s　]+/g,"").trim()}function dl(e){var c,u,p,f,b,y;const t=document.getElementById("db-filter-match-count");t&&(t.textContent=`${e}試合`);const n=document.getElementById("db-filter-active-chips");if(!n)return;const a=((c=document.getElementById("db-filter-date-from"))==null?void 0:c.value)||"",s=((u=document.getElementById("db-filter-date-to"))==null?void 0:u.value)||"",r=(((p=document.getElementById("db-filter-team-regex"))==null?void 0:p.value)||"").trim(),o=(((f=document.getElementById("db-filter-category"))==null?void 0:f.value)||"").trim(),d=((b=document.getElementById("db-filter-outcome"))==null?void 0:b.value)||"all",i=((y=document.getElementById("db-filter-first-score"))==null?void 0:y.value)||"all",l=[];(a||s)&&l.push(`${a||"〜"}〜${s||""}`),r&&l.push(`相手: ${r}`),o&&l.push(o),d==="win"?l.push("勝ち"):d==="loss"?l.push("負け"):d==="draw"&&l.push("引分"),i==="scored"?l.push("先制あり"):i==="conceded"&&l.push("先制され"),l.length===0?(n.innerHTML="",n.classList.add("hidden")):(n.innerHTML=l.map(g=>`<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200 whitespace-nowrap">${X(g)}</span>`).join(""),n.classList.remove("hidden"))}let nn={games:[],bStats:[],pStats:[]};function An(){var k,$;const e=document.getElementById("db-filter-home-team-regex"),t=document.getElementById("db-filter-home-team-regex-error"),n=Vt((e==null?void 0:e.value)??"");n.error?(t&&(t.textContent=`⚠️ 正規表現エラー: ${n.error}`,t.classList.remove("hidden")),e==null||e.classList.add("border-red-500"),xa||(xa=Vt(fe.homeTeamRegex).regex||Vt(Ba(fe.homeTeamNames)).regex)):n.empty?(t&&(t.textContent="",t.classList.add("hidden")),e==null||e.classList.remove("border-red-500"),xa=Vt(fe.homeTeamRegex).regex||Vt(Ba(fe.homeTeamNames)).regex):(t&&(t.textContent="",t.classList.add("hidden")),e==null||e.classList.remove("border-red-500"),xa=n.regex);const a=document.getElementById("db-filter-date-from").value,s=document.getElementById("db-filter-date-to").value,r=document.getElementById("db-filter-team-regex").value,o=document.getElementById("db-filter-category").value,d=((k=document.getElementById("db-filter-outcome"))==null?void 0:k.value)||"all",i=(($=document.getElementById("db-filter-first-score"))==null?void 0:$.value)||"all";let l=null;if(r)try{l=new RegExp(r,"i")}catch{}const c=o?o.split(/[,、]/).map(_=>_.trim()).filter(_=>_):[],u=Wt.filter(_=>{const S=(_.team_first||"").trim(),x=(_.team_second||"").trim(),I=(_.title||"")+(_.category||"");if(S==="ありんこ"||S==="アントス"||x==="ありんこ"||x==="アントス"||I.includes("紅白")||S.includes("紅白")||x.includes("紅白"))return!1;const w=Ye(_.team_first),B=Ye(_.team_second);if(w&&B||!w&&!B)return!1;const N=Rt(_.date);if((a||s)&&!N||a&&N<a||s&&N>s||c.length>0&&!c.some(D=>(_.title||"").includes(D)||(_.category||"").includes(D)))return!1;if(l){const D=w?x:S;if(!l.test(D))return!1}if(d!=="all"){const{tr:D,or:P}=ro(_);if(d==="win"&&D<=P||d==="loss"&&D>=P||d==="draw"&&D!==P)return!1}if(i!=="all"){const D=il(_);if(i==="scored"&&D!=="scored"||i==="conceded"&&D!=="conceded")return!1}return!0}),p=document.getElementById("db-filter-home-team-regex-matched");if(p){const _=new Set;u.forEach(x=>{Ye(x.team_first)?_.add((x.team_first||"").trim()):Ye(x.team_second)&&_.add((x.team_second||"").trim())});const S=Array.from(_).filter(Boolean).sort((x,I)=>x.localeCompare(I));if(S.length===0)p.className="text-[10px] text-amber-700 font-bold mt-1 truncate",p.textContent="一致チーム: なし (0試合)";else{const x=S.join(", ");p.className="text-[10px] text-emerald-700 font-semibold mt-1 truncate",p.title=`${x} (${u.length}試合)`,p.textContent=`一致チーム: ${x} (${u.length}試合)`}}dl(u.length);const f=new Set(u.map(_=>String(_.id))),b=Pt.length>0?Pt:qt,y=Array.isArray(b)&&b.length>0?oo(b):null,g=cl(u,y),m=new Map((wt||[]).map(_=>[String(_.id),_])),h=pn.filter(_=>f.has(String(_.game_id))&&jo(_,g,m)),v=wn.filter(_=>f.has(String(_.game_id))&&jo(_,g,m)),E=ul(u,g,y);nn={games:u,bStats:h,pStats:v,fStats:E},Or("all"),ml(u,h,v),co(),lo(),Bn(),sa(!0)}function ll(e,t,n){const a=String((e==null?void 0:e.cd)||"").split("=");let s=0,r=0;for(const o of a)/^I([tb])(\d+)$/.test(o)?s=o[1]==="t"?0:1:/^(Ep|Kp)/.test(o)&&(s===0?n:t)&&r++;return r}function oo(e){const t=new Map,n=new Map;return(e||[]).forEach(a=>{if(!a)return;a.gid!==void 0&&a.gid!==null&&t.set(String(a.gid),a);const s=`${Rt(a.date)}__${(a.tn||"").trim()}__${(a.bn||"").trim()}`;n.has(s)||n.set(s,a)}),{detailByGid:t,detailByKey:n}}function Ai(e,t,n){if(!e)return null;const a=Rt(e.date),s=t.get(String(e.id));if(s){const o=Rt(s.date);if(!a||!o||a===o)return s}const r=`${a}__${(e.team_first||"").trim()}__${(e.team_second||"").trim()}`;return n.get(r)||null}function cl(e,t=null){const n=new Map,a=Pt.length>0?Pt:qt;if(!Array.isArray(a)||a.length===0||!Array.isArray(e)||e.length===0)return n;const{detailByGid:s,detailByKey:r}=t||oo(a),o=new Map((wt||[]).map(d=>[String(d.id),d]));return e.forEach(d=>{var E,k,$,_,S;const i=Ai(d,s,r);if(!i)return;let l=Ye(i.tn||d.team_first),c=Ye(i.bn||d.team_second);if(l===c&&(l=Ye(d.team_first),c=Ye(d.team_second)),l===c)return;const u=l?0:1,p=Ze(i.cf,{}),f=Ze(i.te,[]),b=Ze(i.pl,[]),y=Array.isArray(f)&&((E=f[u])==null?void 0:E.id)!=null?f[u].id:(($=(k=p==null?void 0:p.gteams)==null?void 0:k[u])==null?void 0:$.id)??null,g=new Map;Array.isArray(b)&&b.forEach(x=>{const I=parseInt(x.id??x.pid,10);!isNaN(I)&&I>0&&g.set(String(I),rs(x))});const m=new Set,h=(S=(_=p==null?void 0:p.gteams)==null?void 0:_[u])==null?void 0:S.players;if(Array.isArray(h)&&h.forEach(x=>{const I=parseInt((x==null?void 0:x.id)??(x==null?void 0:x.pid),10);!isNaN(I)&&I>0&&m.add(String(I))}),y!=null){const x=I=>{Array.isArray(I)&&I.forEach(w=>{if((w==null?void 0:w.tid)!=null&&String(w.tid)!==String(y))return;const B=parseInt(w==null?void 0:w.pid,10);!isNaN(B)&&B>0&&m.add(String(B))})};x(i.fld),x(i.cat)}if(m.size===0)return;const v=new Set;m.forEach(x=>{var B;const I=g.get(x);I&&I!=="不明"&&v.add(en(I));const w=(B=o.get(x))==null?void 0:B.name;w&&w!=="不明"&&v.add(en(w))}),n.set(String(d.id),{allowedPids:m,allowedNormNames:v,homeTid:y,homeSide:u})}),n}function jo(e,t,n){var r;const a=t.get(String(e.game_id));if(!a||a.allowedPids.has(String(e.player_id)))return!0;const s=(r=n.get(String(e.player_id)))==null?void 0:r.name;return!!(s&&a.allowedNormNames.has(en(s)))}function ul(e,t=null,n=null){const a=Pt.length>0?Pt:qt;if(!Array.isArray(a)||a.length===0||!Array.isArray(e)||e.length===0)return[];const{detailByGid:s,detailByKey:r}=n||oo(a),o=new Map,d=new Map;(wt||[]).forEach(l=>{o.set(String(l.id),l);const c=en(l.name);c&&!d.has(c)&&d.set(c,l)});const i=[];return e.forEach(l=>{const c=Ai(l,s,r);if(!c)return;const u=Array.isArray(c.fld)?c.fld:[],p=Array.isArray(c.cat)?c.cat:[];if(u.length===0&&p.length===0)return;const f=(t==null?void 0:t.get(String(l.id)))||null,b=Ye(c.tn||l.team_first),y=Ye(c.bn||l.team_second);let g=(f==null?void 0:f.homeTid)??null;if(g==null){const S=Ze(c.te,[]);(b&&!y||!b&&y)&&Array.isArray(S)&&S.length>=2&&(g=b?S[0].id:S[1].id)}const m=Ze(c.pl,[]),h=new Map;Array.isArray(m)&&m.forEach(S=>{const x=parseInt(S.id??S.pid,10);!isNaN(x)&&x>0&&h.set(x,rs(S))});const v=S=>{const x=parseInt(S,10),I=o.get(String(x));if(I)return{id:I.id,name:I.name};const w=h.get(x)||"",B=w?d.get(en(w)):null;return B?{id:B.id,name:B.name}:{id:x,name:w||"不明"}},E=(S,x)=>{const I=g!=null&&(S==null?void 0:S.tid)!=null&&String(S.tid)===String(g);if(g!=null&&(S==null?void 0:S.tid)!=null&&!I)return!1;if(f&&!I){if(f.allowedPids.has(String(x)))return!0;const w=v(x).name;return!!(w&&f.allowedNormNames.has(en(w)))}return!0},k=new Map,$=S=>{const x=v(S),I=String(x.id);return k.has(I)||k.set(I,{player_id:x.id,player_name:x.name,game_id:l.id,po:0,assists:0,errors:0,chances:0,dp:0,pb:0,positions:new Set}),k.get(I)},_=new Set;if(u.forEach(S=>{const x=parseInt(S.pid,10);if(isNaN(x)||x<=0||!Array.isArray(S.st)||!E(S,x))return;const I=$(x),w=parseInt(S.st[0],10),B=Ni[w]||"";B&&I.positions.add(B),w===1&&_.add(String(I.player_id)),I.po+=parseInt(S.st[2],10)||0,I.assists+=parseInt(S.st[3],10)||0,I.errors+=parseInt(S.st[4],10)||0,I.dp+=parseInt(S.st[5],10)||0}),p.length>0)p.forEach(S=>{const x=parseInt(S.pid,10);if(isNaN(x)||x<=0||!Array.isArray(S.st)||!E(S,x))return;const I=$(x);I.positions.add("キャッチャー"),I.pb+=parseInt(S.st[0],10)||0});else if(_.size===1&&c.cd){const S=Array.from(_)[0],x=k.get(S);x&&(x.pb+=ll(c,b,y))}k.forEach(S=>{S.chances=S.po+S.assists+S.errors,S.positions=Array.from(S.positions),i.push(S)})}),i}function Ti(e,t){return e?t==="pitcher"?(e.outs||0)>0||(e.batters_faced||0)>0:t==="fielder"?(e.chances||0)>0||(e.pb||0)>0||(e.dp||0)>0||Array.isArray(e.positions)&&e.positions.length>0:(e.plate_appearances||0)>0||(e.at_bats||0)>0:!1}function Rr(e){const t=e==="pitcher"?nn.pStats:e==="fielder"?nn.fStats:nn.bStats,n=new Set,a=new Map;(t||[]).forEach(o=>{Ti(o,e)&&(n.add(String(o.player_id)),o.player_name&&a.set(String(o.player_id),o.player_name))});const s=new Map((wt||[]).map(o=>[String(o.id),o])),r=Array.from(n).map(o=>s.get(o)||{id:o,name:a.get(o)||"不明"}).sort((o,d)=>o.name.localeCompare(d.name));return{activeIds:n,players:r}}function Or(e="all"){var t,n;if(e==="all"||e==="ps"){const a=document.getElementById("ps-player");if(a){const s=((t=document.getElementById("ps-role"))==null?void 0:t.value)||"batter",{activeIds:r,players:o}=Rr(s),d=a.value;a.innerHTML=o.map(i=>`<option value="${i.id}">${X(i.name)}</option>`).join(""),d&&r.has(String(d))&&(a.value=d)}}if(e==="all"||e==="comp"){const a=document.getElementById("comp-players-list");if(a){const s=((n=document.getElementById("comp-role"))==null?void 0:n.value)||"batter",{players:r}=Rr(s),o=new Set(Array.from(document.querySelectorAll(".comp-player-cb:checked")).map(d=>d.value));a.innerHTML=r.length===0?'<div class="col-span-full text-xs text-gray-400">対象条件に出場した選手データがありません</div>':r.map(d=>`<label class="flex items-center gap-1.5 min-h-[38px] px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-semibold cursor-pointer hover:bg-blue-50/40"><input type="checkbox" value="${d.id}" class="comp-player-cb rounded text-blue-600 shrink-0" ${o.has(String(d.id))?"checked":""}><span class="truncate">${X(d.name)}</span></label>`).join("")}}}function ml(e,t,n){document.getElementById("summary-games").textContent=e.length;const a=t.reduce((c,u)=>c+(u.at_bats||0),0),s=t.reduce((c,u)=>c+(u.hits||0),0),r=a>0?(s/a).toFixed(3).replace(/^0/,""):".000";document.getElementById("summary-avg").textContent=r;const o=t.reduce((c,u)=>c+(u.runs||0),0);document.getElementById("summary-runs").textContent=o;const d=n.reduce((c,u)=>c+(u.earned_runs||0),0),i=n.reduce((c,u)=>c+(u.outs||0),0),l=i>0?(d*7/(i/3)).toFixed(2):"0.00";document.getElementById("summary-era").textContent=l,pl(e,t,n)}let Uo=!1;function bs(){return Uo||window.Chart?Promise.resolve():new Promise((e,t)=>{const n=document.createElement("script");n.src="https://cdn.jsdelivr.net/npm/chart.js",n.onload=()=>{Uo=!0,e()},n.onerror=t,document.head.appendChild(n)})}async function pl(e,t,n){await bs(),Object.values(Ua).forEach(w=>w.destroy()),Ua={};const a={};e.forEach(w=>{const B=w.date?w.date.split("T")[0]:"";if(!B)return;const N=B.substring(0,7);a[N]||(a[N]={atBats:0,hits:0,runs:0,strikeOuts:0,hitsAllowed:0,walksAllowed:0,strikes:0,pitchCount:0,earnedRuns:0,outs:0})}),t.forEach(w=>{const B=e.find(D=>D.id===w.game_id);if(!B||!B.date)return;const N=B.date.split("T")[0].substring(0,7);a[N]&&(a[N].atBats+=w.at_bats||0,a[N].hits+=w.hits||0,a[N].runs+=w.runs||0)}),n.forEach(w=>{const B=e.find(D=>D.id===w.game_id);if(!B||!B.date)return;const N=B.date.split("T")[0].substring(0,7);a[N]&&(a[N].strikeOuts+=w.strike_outs||0,a[N].hitsAllowed+=w.hits_allowed||0,a[N].walksAllowed+=w.walks_allowed||0,a[N].strikes+=w.strikes||0,a[N].pitchCount+=w.pitch_count||0,a[N].earnedRuns+=w.earned_runs||0,a[N].outs+=w.outs||0)});const s=Object.keys(a).sort();let r=0,o=0,d=0,i=0;const l=[],c=[],u=[],p=[],f=[],b=[],y=[],g=[];s.forEach(w=>{r+=a[w].atBats,o+=a[w].hits,l.push(r>0?o/r:0),c.push(a[w].runs),u.push(a[w].strikeOuts),p.push(a[w].hitsAllowed),f.push(a[w].walksAllowed),b.push(a[w].pitchCount>0?(a[w].strikes/a[w].pitchCount*100).toFixed(1):0);const B=a[w].earnedRuns,D=a[w].outs/3;g.push(D>0?B*7/D:0),d+=a[w].earnedRuns,i+=a[w].outs;const P=i/3;y.push(P>0?d*7/P:0)});const m={labels:{boxWidth:10,padding:8,font:{size:10}}},h={font:{size:10}};Ua.batting=new window.Chart(document.getElementById("chart-batting-monthly").getContext("2d"),{type:"bar",data:{labels:s,datasets:[{label:"月間得点",type:"bar",data:c,backgroundColor:"rgba(75, 192, 192, 0.6)",yAxisID:"y"},{label:"累積打率",type:"line",data:l,borderColor:"rgba(255, 99, 132, 1)",yAxisID:"y1"}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:m},scales:{x:{ticks:h},y:{position:"left",beginAtZero:!0,ticks:h},y1:{position:"right",beginAtZero:!0,min:0,max:1,ticks:h}}}}),Ua.pitching=new window.Chart(document.getElementById("chart-pitching-monthly").getContext("2d"),{type:"bar",data:{labels:s,datasets:[{label:"奪三振",data:u,backgroundColor:"rgba(54, 162, 235, 0.6)"},{label:"被安打",data:p,backgroundColor:"rgba(255, 159, 64, 0.6)"},{label:"与四死球",data:f,backgroundColor:"rgba(255, 205, 86, 0.6)"},{label:"S率(%)",type:"line",data:b,borderColor:"rgba(153, 102, 255, 1)",yAxisID:"y1"},{label:"累積防御率",type:"line",data:y,borderColor:"rgba(255, 99, 132, 1)",yAxisID:"y2"},{label:"月別防御率",type:"line",data:g,borderColor:"rgba(75, 192, 192, 1)",borderDash:[5,5],yAxisID:"y2"}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:m},scales:{x:{ticks:h},y:{position:"left",beginAtZero:!0,ticks:h},y1:{position:"right",beginAtZero:!0,min:0,max:100,grid:{drawOnChartArea:!1},ticks:h},y2:{position:"right",beginAtZero:!0,grid:{drawOnChartArea:!1},ticks:h}}}});const v=[],E=[],k=[],$=[],_=[];let S=0,x=0;e.forEach((w,B)=>{const N=w.date?w.date.split("T")[0]:"",{tr:D,or:P,isAntsFirst:F}=ro(w),T=F?w.team_first:w.team_second,L=F?w.team_second:w.team_first,R=w.title||w.category||"試合";_.push({date:N,title:R,myTeam:T||"自チーム",oppTeam:L||"相手チーム",tr:D,or:P,isAntsFirst:F}),E.push(D),k.push(-P),D>P&&S++,x++,$.push(x>0?(S/x*100).toFixed(1):0),v.push([N?N.substring(5):`G${B+1}`,L||""])});const I=document.getElementById("chart-games-wl-wrap");I&&(I.style.minWidth=e.length>7?`${e.length*46}px`:""),Ua.games=new window.Chart(document.getElementById("chart-games-wl").getContext("2d"),{type:"bar",data:{labels:v,datasets:[{label:"得点",data:E,backgroundColor:"rgba(75, 192, 192, 0.8)"},{label:"失点",data:k,backgroundColor:"rgba(255, 99, 132, 0.8)"},{label:"累積勝率(%)",type:"line",data:$,borderColor:"rgba(255, 205, 86, 1)",yAxisID:"y1"}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:m,tooltip:{callbacks:{title:function(w){if(!w.length)return"";const B=w[0].dataIndex,N=_[B];return N?`${N.date} 【${N.title}】
${N.myTeam} vs ${N.oppTeam}`:""},label:function(w){const B=w.dataIndex,N=_[B],D=w.dataset.label||"";return D==="得点"?`得点 (${(N==null?void 0:N.myTeam)||"自チーム"}): ${w.raw} 点`:D==="失点"?`失点 (${(N==null?void 0:N.oppTeam)||"相手チーム"}): ${Math.abs(w.raw)} 点`:D==="累積勝率(%)"?`累積勝率: ${w.raw} %`:`${D}: ${w.raw}`}}}},scales:{x:{stacked:!0,ticks:h},y:{stacked:!0,position:"left",ticks:h},y1:{position:"right",beginAtZero:!0,min:0,max:100,ticks:h}}}})}function Fs(e){let t=0,n=0,a=0,s=0,r=0,o=0,d=0,i=0,l=0,c=0,u=0,p=0,f=0,b=0,y=0,g=0,m=0;e.forEach(F=>{const T=F.plate_appearances||0,L=F.at_bats||0,R=F.hits||0,M=F.doubles||0,q=F.triples||0,V=F.home_runs||0,U=F.walks||0,K=F.hit_by_pitch||0,A=F.strike_outs||F.strikeouts||0,j=F.sacrifice_flies||F.sac_flies||0,W=F.sacrifice_hits||F.sac_bunts||0,de=F.runs_batted_in||0,re=F.runs||0,le=F.stolen_bases||0;t+=T,n+=L,a+=R,p+=M,f+=q,u+=V,i+=U,l+=K,c+=A,b+=j,y+=W,r+=de,o+=re,d+=le,g+=F.scoring_position_at_bats||0,m+=F.scoring_position_hits||0;const be=(F.singles!==void 0?F.singles:Math.max(0,R-M-q-V))*1+M*2+q*3+V*4,oe=be>0?be:F.total_bases||0;s+=oe});const h=n>0?a/n:0,v=Math.round(h*1e3)/1e3,E=g>0?m/g:0,k=g>0?Math.round(E*1e3)/1e3:0,$=g>0?k:-1,_=g>0?k.toFixed(3).replace(/^0/,""):"-",S=n+i+l+b,x=S>0?(a+i+l)/S:t>0?(a+i+l)/t:0,I=Math.round(x*1e3)/1e3,w=n>0?s/n:0,B=Math.round(w*1e3)/1e3,N=Math.round((I+B)*1e3)/1e3,D=a+i+l,P=D>0?o/D:0;return{pa:t,ab:n,h:a,doubles:p,triples:f,hr:u,tb:s,sf:b,sh:y,bb:i,hbp:l,rbi:r,r:o,sb:d,so:c,ob:D,spAb:g,spH:m,spAvg:$,spAvgVal:k,spAvgStr:_,avg:v,obp:I,slg:B,ops:N,runRate:P,avgStr:v.toFixed(3).replace(/^0/,""),obpStr:I.toFixed(3).replace(/^0/,""),slgStr:B.toFixed(3).replace(/^0/,""),opsStr:N.toFixed(3),runRateStr:D>0?(P*100).toFixed(1)+"%":"0.0%",bbRate:t>0?(i+l)/t:0,soRate:t>0?c/t:0}}function Hs(e){let t=0,n=0,a=0,s=0,r=0,o=0,d=0,i=0,l=0,c=0;e.forEach(g=>{t+=g.outs||0,n+=g.earned_runs||0,a+=g.hits_allowed||0,s+=(g.walks_allowed||0)+(g.hit_batters||0),r+=g.strike_outs||0,o+=g.batters_faced||0,d+=g.pitch_count||0,i+=g.strikes||0,l+=g.wins||0,c+=g.losses||0});const u=t/3,p=u>0?n*7/u:0,f=u>0?(a+s)/u:0,b=u>0?r*7/u:0,y=u>0?s*7/u:0;return{outs:t,er:n,h:a,bb:s,so:r,bf:o,pc:d,st:i,wins:l,losses:c,era:p,whip:f,k7:b,bb7:y,eraStr:p.toFixed(2),whipStr:f.toFixed(2),k7Str:b.toFixed(2),bb7Str:y.toFixed(2),kRate:o>0?r/o:0,bbRate:o>0?s/o:0,kbb:s>0?r/s:r>0?99.9:0,sRate:d>0?i/d:0}}function io(e){let t=0,n=0,a=0,s=0,r=0,o=0;const d=new Set;(e||[]).forEach(f=>{o++,t+=f.po||0,n+=f.assists||0,a+=f.errors||0,s+=f.pb||0,r+=f.dp||0,Array.isArray(f.positions)&&f.positions.forEach(b=>d.add(b))});const i=t+n+a,l=i>0?(t+n)/i:0,c=i>0?Math.round(l*1e3)/1e3:-1,u=i>0?Math.round(l*1e3)/1e3:0,p=i>0?u.toFixed(3).replace(/^0/,""):"-";return{games:o,chances:i,po:t,a:n,e:a,pb:s,dp:r,positionsText:Array.from(d).join("・")||"-",fpct:c,fpctVal:u,fpctStr:p}}function Aa(e,t){return e==="pitcher"?Hs(t):e==="fielder"?io(t):Fs(t)}async function lo(){var i,l,c,u,p,f;await bs();const e=((i=document.getElementById("ps-mode"))==null?void 0:i.value)||"single",t=(l=document.getElementById("ps-player"))==null?void 0:l.value,n=((c=document.getElementById("ps-role"))==null?void 0:c.value)||"batter",a=((u=document.getElementById("ps-limit-games"))==null?void 0:u.value)||"5",s=((p=document.getElementById("ps-ma-unit"))==null?void 0:p.value)||"ab",r=parseInt(((f=document.getElementById("ps-ma-window"))==null?void 0:f.value)||"10",10),o=document.getElementById("ps-single-container"),d=document.getElementById("ps-all-container");if(e==="single")if(o==null||o.classList.remove("hidden"),d==null||d.classList.add("hidden"),t)gl(t,n,a,s,r);else{const b=document.getElementById("ps-highlight-cards");b&&(b.innerHTML=""),kt.rawGraph&&(kt.rawGraph.destroy(),kt.rawGraph=null),kt.maGraph&&(kt.maGraph.destroy(),kt.maGraph=null);const y=document.getElementById("ps-game-count-label");y&&(y.textContent="対象全 0 試合");const g=document.getElementById("ps-game-tbody");g&&(g.innerHTML='<tr><td colspan="19" class="p-4 text-center text-gray-500">対象条件に出場した選手データがありません</td></tr>')}else o==null||o.classList.add("hidden"),d==null||d.classList.remove("hidden"),xl(n,a,s,r)}function Ci(e,t){const{games:n,bStats:a,pStats:s,fStats:r}=nn;return(t==="batter"?a:t==="pitcher"?s:r||[]).filter(i=>i.player_id==e&&Ti(i,t)).map(i=>{const l=n.find(c=>c.id===i.game_id);return{date:Rt(l==null?void 0:l.date)||(l==null?void 0:l.date)||"",game:l,stats:i}}).filter(i=>i.date).sort((i,l)=>{var c,u;return i.date.localeCompare(l.date)||(((c=i.game)==null?void 0:c.id)||0)-(((u=l.game)==null?void 0:u.id)||0)})}function gl(e,t,n,a,s){var u,p;const r=((u=wt.find(f=>f.id==e))==null?void 0:u.name)||((p=(nn.fStats||[]).find(f=>f.player_id==e))==null?void 0:p.player_name)||"選手",o=Ci(e,t),d=Aa(t,o.map(f=>f.stats));let i=[...o];if(n!=="all"){const f=parseInt(n,10);i.length>f&&(i=i.slice(i.length-f))}const l=Aa(t,i.map(f=>f.stats));fl(r,t,l,d,i);const c=Di(i,t,a,s);bl(r,t,i),hl(r,t,c,a,s),yl(t,i)}function fl(e,t,n,a,s){const r=document.getElementById("ps-highlight-cards");if(r)if(t==="batter"){const o=n.avg-a.avg,d=(o>=0?"+":"")+o.toFixed(3).replace(/^0/,""),i=o>=.03,l=o<=-.05,c=i?"🔥 好調":l?"❄️ 不調":"⚖️ 安定",u=i?"bg-red-100 text-red-700 border-red-200":l?"bg-blue-100 text-blue-700 border-blue-200":"bg-gray-100 text-gray-700 border-gray-200";let p=0;for(let f=s.length-1;f>=0;f--){const b=s[f].stats.hits||0,y=s[f].stats.at_bats||0;if(b>0)p++;else if(y>0)break}r.innerHTML=`
            <div class="bg-white p-2.5 sm:p-3.5 rounded-lg shadow border border-gray-100">
                <div class="text-[11px] sm:text-xs text-gray-500 font-bold mb-1 flex justify-between items-center gap-1">
                    <span class="truncate">打率 (通算比)</span>
                    <span class="text-[10px] px-1.5 py-0.5 rounded border shrink-0 ${u}">${c}</span>
                </div>
                <div class="text-xl sm:text-2xl font-black text-blue-600">${n.avgStr}</div>
                <div class="text-[11px] sm:text-xs ${o>=0?"text-red-500":"text-blue-500"} font-bold mt-0.5">
                    通算 (${a.avgStr}) 比: ${d}
                </div>
            </div>
            <div class="bg-white p-2.5 sm:p-3.5 rounded-lg shadow border border-gray-100">
                <div class="text-[11px] sm:text-xs text-gray-500 font-bold mb-1">OPS</div>
                <div class="text-xl sm:text-2xl font-black text-purple-600">${n.opsStr}</div>
                <div class="text-[11px] sm:text-xs text-gray-500 mt-0.5">出塁: <span class="font-bold text-gray-800">${n.obpStr}</span> / 長打: <span class="font-bold text-gray-800">${n.slgStr}</span></div>
            </div>
            <div class="bg-white p-2.5 sm:p-3.5 rounded-lg shadow border border-gray-100">
                <div class="text-[11px] sm:text-xs text-gray-500 font-bold mb-1">生還率 (R/OB)</div>
                <div class="text-xl sm:text-2xl font-black text-amber-600">${n.runRateStr}</div>
                <div class="text-[11px] sm:text-xs text-gray-500 mt-0.5">出塁: <span class="font-bold text-gray-800">${n.ob}</span> / 得点: <span class="font-bold text-green-600">${n.r}</span></div>
            </div>
            <div class="bg-white p-2.5 sm:p-3.5 rounded-lg shadow border border-gray-100">
                <div class="text-[11px] sm:text-xs text-gray-500 font-bold mb-1">連続安打・打点</div>
                <div class="text-xl sm:text-2xl font-black text-gray-800">${p}<span class="text-xs font-normal text-gray-600">試合連続</span> <span class="text-xs font-bold text-gray-600">(${n.h}H)</span></div>
                <div class="text-[11px] sm:text-xs text-gray-500 mt-0.5">打点: <span class="font-bold text-gray-800">${n.rbi}</span> / HR: <span class="font-bold text-red-600">${n.hr}</span></div>
            </div>
        `}else if(t==="pitcher"){const o=n.era-a.era,d=(o<=0?"":"+")+o.toFixed(2);r.innerHTML=`
            <div class="bg-white p-2.5 sm:p-3.5 rounded-lg shadow border border-gray-100">
                <div class="text-[11px] sm:text-xs text-gray-500 font-bold mb-1">防御率 (通算比)</div>
                <div class="text-xl sm:text-2xl font-black text-red-600">${n.eraStr}</div>
                <div class="text-[11px] sm:text-xs ${o<=0?"text-green-600":"text-red-500"} font-bold mt-0.5">
                    通算 (${a.eraStr}) 比: ${d}
                </div>
            </div>
            <div class="bg-white p-2.5 sm:p-3.5 rounded-lg shadow border border-gray-100">
                <div class="text-[11px] sm:text-xs text-gray-500 font-bold mb-1">WHIP</div>
                <div class="text-xl sm:text-2xl font-black text-blue-600">${n.whipStr}</div>
                <div class="text-[11px] sm:text-xs text-gray-500 mt-0.5">被安打: ${n.h} / 四死球: ${n.bb}</div>
            </div>
            <div class="bg-white p-2.5 sm:p-3.5 rounded-lg shadow border border-gray-100">
                <div class="text-[11px] sm:text-xs text-gray-500 font-bold mb-1">投球回・奪三振</div>
                <div class="text-xl sm:text-2xl font-black text-gray-800">${(n.outs/3).toFixed(1)}<span class="text-xs font-normal text-gray-500">回</span> ${n.so}<span class="text-xs font-normal text-gray-500">K</span></div>
                <div class="text-[11px] sm:text-xs text-gray-500 mt-0.5">K/7: <span class="font-bold text-gray-800">${n.k7Str}</span></div>
            </div>
            <div class="bg-white p-2.5 sm:p-3.5 rounded-lg shadow border border-gray-100">
                <div class="text-[11px] sm:text-xs text-gray-500 font-bold mb-1">S率</div>
                <div class="text-xl sm:text-2xl font-black text-green-600">${(n.sRate*100).toFixed(1)}%</div>
                <div class="text-[11px] sm:text-xs text-gray-500 mt-0.5">球数: ${n.pc} (S: ${n.st})</div>
            </div>
        `}else{const o=n.chances>0&&a.chances>0,d=o?n.fpctVal-a.fpctVal:0,i=o?(d>=0?"+":"")+d.toFixed(3).replace(/^0/,""):"-";r.innerHTML=`
            <div class="bg-white p-2.5 sm:p-3.5 rounded-lg shadow border border-gray-100">
                <div class="text-[11px] sm:text-xs text-gray-500 font-bold mb-1">守備率 (通算比)</div>
                <div class="text-xl sm:text-2xl font-black text-indigo-700">${n.fpctStr}</div>
                <div class="text-[11px] sm:text-xs ${d>=0?"text-green-600":"text-red-500"} font-bold mt-0.5">
                    通算 (${a.fpctStr}) 比: ${i}
                </div>
            </div>
            <div class="bg-white p-2.5 sm:p-3.5 rounded-lg shadow border border-gray-100">
                <div class="text-[11px] sm:text-xs text-gray-500 font-bold mb-1">守備機会</div>
                <div class="text-xl sm:text-2xl font-black text-gray-800">${n.chances}<span class="text-xs font-normal text-gray-500">機会</span></div>
                <div class="text-[11px] sm:text-xs text-gray-500 mt-0.5">刺殺: <span class="font-bold text-gray-800">${n.po}</span> / 捕殺: <span class="font-bold text-gray-800">${n.a}</span></div>
            </div>
            <div class="bg-white p-2.5 sm:p-3.5 rounded-lg shadow border border-gray-100">
                <div class="text-[11px] sm:text-xs text-gray-500 font-bold mb-1">失策・捕逸</div>
                <div class="text-xl sm:text-2xl font-black text-red-600">${n.e}<span class="text-xs font-normal text-gray-500">E</span> / <span class="text-amber-600">${n.pb}</span><span class="text-xs font-normal text-gray-500">PB</span></div>
                <div class="text-[11px] sm:text-xs text-gray-500 mt-0.5">併殺: <span class="font-bold text-gray-800">${n.dp}</span></div>
            </div>
            <div class="bg-white p-2.5 sm:p-3.5 rounded-lg shadow border border-gray-100">
                <div class="text-[11px] sm:text-xs text-gray-500 font-bold mb-1">出場・守備位置</div>
                <div class="text-xl sm:text-2xl font-black text-blue-600">${n.games}<span class="text-xs font-normal text-gray-500">試合</span></div>
                <div class="text-[11px] sm:text-xs text-gray-500 mt-0.5 truncate" title="${X(n.positionsText)}">${X(n.positionsText)}</div>
            </div>
        `}}function Di(e,t,n,a){var r,o,d,i,l,c;const s=[];if(e.length===0)return s;if(n==="game")for(let u=0;u<e.length;u++){const p=Math.max(0,u-a+1),f=e.slice(p,u+1),b=f.map(h=>h.stats),y=Aa(t,b),g=e[u],m=Ye((r=g.game)==null?void 0:r.team_first)?(o=g.game)==null?void 0:o.team_second:(d=g.game)==null?void 0:d.team_first;s.push({label:`${g.date.substring(5)} vs ${m||""}`,date:g.date,windowSpan:`${p+1}〜${u+1}試合目 (${f.length}試合)`,calc:y,stats:b})}else for(let u=0;u<e.length;u++){let p=0;const f=[];for(let h=u;h>=0;h--){f.unshift(e[h]);const v=t==="batter"?e[h].stats.at_bats||0:t==="fielder"?e[h].stats.chances||0:1;if(p+=v,p>=a)break}const b=f.map(h=>h.stats),y=Aa(t,b),g=e[u],m=Ye((i=g.game)==null?void 0:i.team_first)?(l=g.game)==null?void 0:l.team_second:(c=g.game)==null?void 0:c.team_first;s.push({label:`${g.date.substring(5)} vs ${m||""}`,date:g.date,windowSpan:t==="batter"?`直近 ${y.ab} 打数`:t==="fielder"?`直近 ${y.chances} 機会`:`直近 ${f.length} 登板`,calc:y,stats:b})}return s}function bl(e,t,n){kt.rawGraph&&kt.rawGraph.destroy();const a=document.getElementById("chart-ps-raw-stats");if(!a||n.length===0)return;const s=[],r=[];let o=[];n.forEach(i=>{var u,p,f;o.push(i.stats);const l=Ye((u=i.game)==null?void 0:u.team_first)?(p=i.game)==null?void 0:p.team_second:(f=i.game)==null?void 0:f.team_first;s.push(`${i.date.substring(5)} vs ${l||""}`);const c=Aa(t,o);r.push(c)});const d={position:"top",labels:{boxWidth:10,padding:8,font:{size:10}}};t==="batter"?kt.rawGraph=new window.Chart(a.getContext("2d"),{type:"line",data:{labels:s,datasets:[{label:"打率",data:r.map(i=>i.avg),borderColor:"#ef4444",backgroundColor:"#ef4444",tension:.2},{label:"出塁率",data:r.map(i=>i.obp),borderColor:"#3b82f6",backgroundColor:"#3b82f6",tension:.2},{label:"OPS",data:r.map(i=>i.ops),borderColor:"#8b5cf6",backgroundColor:"#8b5cf6",borderDash:[4,4],tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:d},scales:{y:{min:0,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}}):t==="pitcher"?kt.rawGraph=new window.Chart(a.getContext("2d"),{type:"line",data:{labels:s,datasets:[{label:"防御率",data:r.map(i=>i.era),borderColor:"#ef4444",backgroundColor:"#ef4444",tension:.2},{label:"WHIP",data:r.map(i=>i.whip),borderColor:"#3b82f6",backgroundColor:"#3b82f6",tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:d},scales:{y:{min:0,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}}):kt.rawGraph=new window.Chart(a.getContext("2d"),{type:"line",data:{labels:s,datasets:[{label:"守備率",data:r.map(i=>i.fpctVal),borderColor:"#4f46e5",backgroundColor:"#4f46e5",tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:d},scales:{y:{min:0,max:1,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}})}function hl(e,t,n,a,s){const r=document.getElementById("ps-ma-graph-subtitle");if(r){const l=a==="ab"?t==="fielder"?"守備機会":"打数/登板":"試合";r.textContent=`(${e} / ${s}${l})`}kt.maGraph&&kt.maGraph.destroy();const o=n.map(l=>l.label),d=document.getElementById("chart-ps-moving-avg");if(!d)return;const i={position:"top",labels:{boxWidth:10,padding:8,font:{size:10}}};t==="batter"?kt.maGraph=new window.Chart(d.getContext("2d"),{type:"line",data:{labels:o,datasets:[{label:"打率",data:n.map(l=>l.calc.avg),borderColor:"#ef4444",backgroundColor:"#ef4444",tension:.2},{label:"出塁率",data:n.map(l=>l.calc.obp),borderColor:"#3b82f6",backgroundColor:"#3b82f6",tension:.2},{label:"OPS",data:n.map(l=>l.calc.ops),borderColor:"#8b5cf6",backgroundColor:"#8b5cf6",borderDash:[4,4],tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:i},scales:{y:{min:0,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}}):t==="pitcher"?kt.maGraph=new window.Chart(d.getContext("2d"),{type:"line",data:{labels:o,datasets:[{label:"防御率",data:n.map(l=>l.calc.era),borderColor:"#ef4444",backgroundColor:"#ef4444",tension:.2},{label:"WHIP",data:n.map(l=>l.calc.whip),borderColor:"#3b82f6",backgroundColor:"#3b82f6",tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:i},scales:{y:{min:0,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}}):kt.maGraph=new window.Chart(d.getContext("2d"),{type:"line",data:{labels:o,datasets:[{label:"守備率",data:n.map(l=>l.calc.fpctVal),borderColor:"#4f46e5",backgroundColor:"#4f46e5",tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:i},scales:{y:{min:0,max:1,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}})}function yl(e,t){const n=document.getElementById("ps-game-thead"),a=document.getElementById("ps-game-tbody"),s=document.getElementById("ps-game-count-label");if(!n||!a)return;s&&(s.textContent=`${t.length}試合（最新順）`);const r=[...t].reverse();e==="batter"?(n.innerHTML=`
            <tr>
                <th class="p-2 border bg-gray-100 dash-sticky-col">日付</th>
                <th class="p-2 border">相手</th>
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
        `,a.innerHTML=r.map(o=>{var L,R,M,q,V;const d=o.stats,i=Ye((L=o.game)==null?void 0:L.team_first)?(R=o.game)==null?void 0:R.team_second:(M=o.game)==null?void 0:M.team_first,l=d.plate_appearances||0,c=d.at_bats||0,u=d.hits||0,p=d.doubles||0,f=d.triples||0,b=d.home_runs||0,y=d.singles!==void 0?d.singles:Math.max(0,u-p-f-b),g=d.runs_batted_in||0,m=d.runs||0,h=d.walks||0,v=d.hit_by_pitch||0,E=d.strikeouts||d.strike_outs||0,k=d.sacrifice_flies||d.sac_flies||0,$=(d.sacrifice_hits||d.sac_bunts||0)+k,_=d.stolen_bases||0,S=d.errors??(((V=(q=nn.fStats)==null?void 0:q.find(U=>U.player_id==d.player_id&&U.game_id==d.game_id))==null?void 0:V.errors)||0),x=c>0?(u/c).toFixed(3).replace(/^0/,""):".000",I=c+h+v+k,w=I>0?(u+h+v)/I:l>0?(u+h+v)/l:0,B=Math.round(w*1e3)/1e3;B.toFixed(3).replace(/^0/,"");const N=y+p*2+f*3+b*4,D=N>0?N:d.total_bases||0,P=c>0?D/c:0,F=Math.round(P*1e3)/1e3;F.toFixed(3).replace(/^0/,"");const T=(Math.round((B+F)*1e3)/1e3).toFixed(3);return`
                <tr class="hover:bg-gray-50">
                    <td class="p-2 border font-bold bg-white dash-sticky-col">${o.date}</td>
                    <td class="p-2 border">${X(i||"不明")}</td>
                    <td class="p-2 border text-center">${l}</td>
                    <td class="p-2 border text-center font-bold">${c}</td>
                    <td class="p-2 border text-center text-green-600 font-bold ${u>0?"bg-green-50":""}">${u}</td>
                    <td class="p-2 border text-center">${y}</td>
                    <td class="p-2 border text-center">${p}</td>
                    <td class="p-2 border text-center">${f}</td>
                    <td class="p-2 border text-center text-red-600 font-bold ${b>0?"bg-red-50":""}">${b}</td>
                    <td class="p-2 border text-center font-bold">${g}</td>
                    <td class="p-2 border text-center">${m}</td>
                    <td class="p-2 border text-center">${h}</td>
                    <td class="p-2 border text-center">${v}</td>
                    <td class="p-2 border text-center text-gray-500">${E}</td>
                    <td class="p-2 border text-center">${$}</td>
                    <td class="p-2 border text-center">${_}</td>
                    <td class="p-2 border text-center text-gray-500">${S}</td>
                    <td class="p-2 border text-center font-black text-red-600">${x}</td>
                    <td class="p-2 border text-center font-bold text-purple-700 bg-purple-50">${T}</td>
                </tr>
            `}).join("")):e==="pitcher"?(n.innerHTML=`
            <tr>
                <th class="p-2 border bg-gray-100 dash-sticky-col">日付</th>
                <th class="p-2 border">相手</th>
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
        `,a.innerHTML=r.map(o=>{var _,S,x;const d=o.stats,i=Ye((_=o.game)==null?void 0:_.team_first)?(S=o.game)==null?void 0:S.team_second:(x=o.game)==null?void 0:x.team_first,l=d.outs||0,c=`${Math.floor(l/3)}${l%3!==0?"."+l%3:""}`,u=d.pitch_count||0,p=d.strikes||0,f=d.hits_allowed||0,b=d.home_runs_allowed||0,y=d.walks_allowed||0,g=d.hit_batters||0,m=d.strike_outs||0,h=d.runs_allowed||0,v=d.earned_runs||0,E=l/3,k=E>0?(v*7/E).toFixed(2):"0.00",$=E>0?((f+y)/E).toFixed(2):"0.00";return`
                <tr class="hover:bg-gray-50">
                    <td class="p-2 border font-bold bg-white dash-sticky-col">${o.date}</td>
                    <td class="p-2 border">${X(i||"不明")}</td>
                    <td class="p-2 border text-center font-bold">${c}</td>
                    <td class="p-2 border text-center">${u} (${p})</td>
                    <td class="p-2 border text-center">${f}</td>
                    <td class="p-2 border text-center text-red-600">${b}</td>
                    <td class="p-2 border text-center">${y}</td>
                    <td class="p-2 border text-center">${g}</td>
                    <td class="p-2 border text-center text-green-600 font-bold">${m}</td>
                    <td class="p-2 border text-center text-red-600">${h}</td>
                    <td class="p-2 border text-center text-red-600 font-bold">${v}</td>
                    <td class="p-2 border text-center font-black text-red-600">${k}</td>
                    <td class="p-2 border text-center font-bold text-blue-600">${$}</td>
                </tr>
            `}).join("")):(n.innerHTML=`
            <tr>
                <th class="p-2 border bg-gray-100 dash-sticky-col">日付</th>
                <th class="p-2 border">相手</th>
                <th class="p-2 border">守備位置</th>
                <th class="p-2 border text-center">守備機会</th>
                <th class="p-2 border text-center">刺殺</th>
                <th class="p-2 border text-center">捕殺</th>
                <th class="p-2 border text-center text-red-600">失策</th>
                <th class="p-2 border text-center text-amber-700">捕逸</th>
                <th class="p-2 border text-center">併殺</th>
                <th class="p-2 border text-center font-bold text-indigo-700">守備率</th>
            </tr>
        `,a.innerHTML=r.map(o=>{var c,u,p;const d=o.stats,i=Ye((c=o.game)==null?void 0:c.team_first)?(u=o.game)==null?void 0:u.team_second:(p=o.game)==null?void 0:p.team_first,l=io([d]);return`
                <tr class="hover:bg-gray-50">
                    <td class="p-2 border font-bold bg-white dash-sticky-col">${o.date}</td>
                    <td class="p-2 border">${X(i||"不明")}</td>
                    <td class="p-2 border text-xs">${X(l.positionsText)}</td>
                    <td class="p-2 border text-center font-bold">${l.chances}</td>
                    <td class="p-2 border text-center">${l.po}</td>
                    <td class="p-2 border text-center">${l.a}</td>
                    <td class="p-2 border text-center ${l.e>0?"text-red-600 font-bold bg-red-50":""}">${l.e}</td>
                    <td class="p-2 border text-center ${l.pb>0?"text-amber-700 font-bold bg-amber-50":""}">${l.pb}</td>
                    <td class="p-2 border text-center">${l.dp}</td>
                    <td class="p-2 border text-center font-black text-indigo-700 bg-indigo-50">${l.fpctStr}</td>
                </tr>
            `}).join(""))}function xl(e,t,n,a){const s=document.getElementById("ps-all-title"),r=document.getElementById("ps-all-subtitle"),o=document.getElementById("ps-all-thead"),d=document.getElementById("ps-all-tbody");if(!o||!d)return;const i=t==="all"?"全試合":`直近${t}試合`,l=e==="batter"?"打撃":e==="pitcher"?"投手":"守備",c=n==="ab"?e==="fielder"?"守備機会":"打数/登板":"試合";s&&(s.textContent=`👥 全選手一覧 (${l})`),r&&(r.textContent=`${i} / 移動平均: ${a}${c} (列タップで並替)`);const{players:u}=Rr(e),p=u.map(y=>{const g=Ci(y.id,e);if(g.length===0)return null;let m=[...g];if(t!=="all"){const k=parseInt(t,10);m.length>k&&(m=m.slice(m.length-k))}const h=Aa(e,m.map(k=>k.stats)),v=Di(m,e,n,a),E=v.length>0?v[v.length-1].calc:h;return{player:y,name:y.name,gameCount:m.length,calcPeriod:h,latestMa:E,ab:h.ab,h:h.h,hr:h.hr,rbi:h.rbi,r:h.r,bb:(h.bb||0)+(h.hbp||0),avg:h.avg,obp:h.obp,slg:h.slg,ops:h.ops,runRate:h.runRate,maAvg:E.avg,maOps:E.ops,outs:h.outs,so:h.so,pBb:h.bb,wins:h.wins,losses:h.losses,era:h.era,whip:h.whip,maEra:E.era,maWhip:E.whip,chances:h.chances,po:h.po,a:h.a,e:h.e,pb:h.pb,dp:h.dp,fpct:h.fpct,maFpct:E.fpct}}).filter(Boolean),f=fa[e];p.sort((y,g)=>{let m=y[f.key],h=g[f.key];return m===void 0&&(m=0),h===void 0&&(h=0),typeof m=="string"?f.order==="asc"?m.localeCompare(h):h.localeCompare(m):f.order==="asc"?m-h:h-m});const b=y=>f.key===y?f.order==="asc"?" ▲":" ▼":"";e==="batter"?(o.innerHTML=`
            <tr>
                <th class="p-2 border cursor-pointer select-none hover:bg-gray-200 bg-gray-100 dash-sticky-col" data-ps-sort="name">選手<span>${b("name")}</span></th>
                <th class="p-2 border text-center cursor-pointer select-none hover:bg-gray-200" data-ps-sort="gameCount">試合<span>${b("gameCount")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="ab">打数<span>${b("ab")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="h">安打<span>${b("h")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="hr">HR<span>${b("hr")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="rbi">打点<span>${b("rbi")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 text-green-700 font-bold" data-ps-sort="r">得点<span>${b("r")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 text-blue-700 font-bold" data-ps-sort="bb">四死球<span>${b("bb")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-red-600" data-ps-sort="avg">打率<span>${b("avg")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-blue-600" data-ps-sort="obp">出塁率<span>${b("obp")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-teal-600" data-ps-sort="slg">長打率<span>${b("slg")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-purple-600" data-ps-sort="ops">OPS<span>${b("ops")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-amber-600" data-ps-sort="runRate">生還率<span>${b("runRate")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-blue-600" data-ps-sort="maAvg">移動打率<span>${b("maAvg")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-indigo-600" data-ps-sort="maOps">移動OPS<span>${b("maOps")}</span></th>
            </tr>
        `,d.innerHTML=p.length===0?'<tr><td colspan="15" class="p-4 text-center text-gray-500">該当する選手データがありません</td></tr>':p.map(y=>`
            <tr class="hover:bg-gray-50">
                <td class="p-2 border font-bold text-gray-800 bg-white dash-sticky-col">${X(y.player.name)}</td>
                <td class="p-2 border text-center">${y.gameCount}</td>
                <td class="p-2 border text-right font-semibold">${y.calcPeriod.ab}</td>
                <td class="p-2 border text-right text-green-600 font-bold">${y.calcPeriod.h}</td>
                <td class="p-2 border text-right">${y.calcPeriod.hr}</td>
                <td class="p-2 border text-right">${y.calcPeriod.rbi}</td>
                <td class="p-2 border text-right font-bold text-green-700">${y.calcPeriod.r}</td>
                <td class="p-2 border text-right font-bold text-blue-700">${y.calcPeriod.bb+y.calcPeriod.hbp}</td>
                <td class="p-2 border text-right font-black text-red-600">${y.calcPeriod.avgStr}</td>
                <td class="p-2 border text-right font-bold text-blue-600">${y.calcPeriod.obpStr}</td>
                <td class="p-2 border text-right font-bold text-teal-600">${y.calcPeriod.slgStr}</td>
                <td class="p-2 border text-right font-black text-purple-700 bg-purple-50">${y.calcPeriod.opsStr}</td>
                <td class="p-2 border text-right font-bold text-amber-600 bg-amber-50">${y.calcPeriod.runRateStr}</td>
                <td class="p-2 border text-right font-bold text-blue-600">${y.latestMa.avgStr}</td>
                <td class="p-2 border text-right font-bold text-indigo-600">${y.latestMa.opsStr}</td>
            </tr>
        `).join("")):e==="pitcher"?(o.innerHTML=`
            <tr>
                <th class="p-2 border cursor-pointer select-none hover:bg-gray-200 bg-gray-100 dash-sticky-col" data-ps-sort="name">選手<span>${b("name")}</span></th>
                <th class="p-2 border text-center cursor-pointer select-none hover:bg-gray-200" data-ps-sort="gameCount">登板<span>${b("gameCount")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 text-green-700 font-bold" data-ps-sort="wins">勝<span>${b("wins")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 text-red-600 font-bold" data-ps-sort="losses">負<span>${b("losses")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="outs">投球回<span>${b("outs")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="so">奪三振<span>${b("so")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="pBb">与四死<span>${b("pBb")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-red-600" data-ps-sort="era">防御率<span>${b("era")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-blue-600" data-ps-sort="whip">WHIP<span>${b("whip")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-red-500" data-ps-sort="maEra">移動防御率<span>${b("maEra")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-blue-500" data-ps-sort="maWhip">移動WHIP<span>${b("maWhip")}</span></th>
            </tr>
        `,d.innerHTML=p.length===0?'<tr><td colspan="11" class="p-4 text-center text-gray-500">該当する選手データがありません</td></tr>':p.map(y=>`
            <tr class="hover:bg-gray-50">
                <td class="p-2 border font-bold text-gray-800 bg-white dash-sticky-col">${X(y.player.name)}</td>
                <td class="p-2 border text-center">${y.gameCount}</td>
                <td class="p-2 border text-right font-bold text-green-700">${y.calcPeriod.wins}</td>
                <td class="p-2 border text-right font-bold text-red-600">${y.calcPeriod.losses}</td>
                <td class="p-2 border text-right font-semibold">${(y.calcPeriod.outs/3).toFixed(1)}</td>
                <td class="p-2 border text-right text-green-600 font-bold">${y.calcPeriod.so}</td>
                <td class="p-2 border text-right">${y.calcPeriod.bb}</td>
                <td class="p-2 border text-right font-black text-red-600">${y.calcPeriod.eraStr}</td>
                <td class="p-2 border text-right font-black text-blue-600 bg-blue-50">${y.calcPeriod.whipStr}</td>
                <td class="p-2 border text-right font-bold text-red-500">${y.latestMa.eraStr}</td>
                <td class="p-2 border text-right font-bold text-blue-500">${y.latestMa.whipStr}</td>
            </tr>
        `).join("")):(o.innerHTML=`
            <tr>
                <th class="p-2 border cursor-pointer select-none hover:bg-gray-200 bg-gray-100 dash-sticky-col" data-ps-sort="name">選手<span>${b("name")}</span></th>
                <th class="p-2 border text-center cursor-pointer select-none hover:bg-gray-200" data-ps-sort="gameCount">試合<span>${b("gameCount")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="chances">守備機会<span>${b("chances")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="po">刺殺<span>${b("po")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="a">捕殺<span>${b("a")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 text-red-600" data-ps-sort="e">失策<span>${b("e")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 text-amber-700" data-ps-sort="pb">捕逸<span>${b("pb")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="dp">併殺<span>${b("dp")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-indigo-700" data-ps-sort="fpct">守備率<span>${b("fpct")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-indigo-500" data-ps-sort="maFpct">移動守備率<span>${b("maFpct")}</span></th>
            </tr>
        `,d.innerHTML=p.length===0?'<tr><td colspan="10" class="p-4 text-center text-gray-500">該当する守備データがありません</td></tr>':p.map(y=>`
            <tr class="hover:bg-gray-50">
                <td class="p-2 border font-bold text-gray-800 bg-white dash-sticky-col">${X(y.player.name)}</td>
                <td class="p-2 border text-center">${y.gameCount}</td>
                <td class="p-2 border text-right font-semibold">${y.calcPeriod.chances}</td>
                <td class="p-2 border text-right">${y.calcPeriod.po}</td>
                <td class="p-2 border text-right">${y.calcPeriod.a}</td>
                <td class="p-2 border text-right ${y.calcPeriod.e>0?"text-red-600 font-bold":""}">${y.calcPeriod.e}</td>
                <td class="p-2 border text-right ${y.calcPeriod.pb>0?"text-amber-700 font-bold":""}">${y.calcPeriod.pb}</td>
                <td class="p-2 border text-right">${y.calcPeriod.dp}</td>
                <td class="p-2 border text-right font-black text-indigo-700 bg-indigo-50">${y.calcPeriod.fpctStr}</td>
                <td class="p-2 border text-right font-bold text-indigo-500">${y.latestMa.fpctStr}</td>
            </tr>
        `).join("")),o.querySelectorAll("th[data-ps-sort]").forEach(y=>{y.addEventListener("click",()=>{const g=y.dataset.psSort;fa[e].key===g?fa[e].order=fa[e].order==="asc"?"desc":"asc":(fa[e].key=g,fa[e].order=g==="era"||g==="whip"||g==="maEra"||g==="maWhip"||g==="e"||g==="pb"||g==="name"?"asc":"desc"),lo()})})}function vl(){var c,u,p,f,b,y;const e=((c=document.getElementById("ps-mode"))==null?void 0:c.value)||"single",t=((u=document.getElementById("ps-role"))==null?void 0:u.value)||"batter",n=(p=document.getElementById("ps-player"))==null?void 0:p.value,a=((f=wt.find(g=>g.id==n))==null?void 0:f.name)||"全選手";let s="\uFEFF",r=`ants_stats_${e}_${t}_${a}_${new Date().toISOString().substring(0,10)}.csv`,o=null;if(e==="single"?o=(b=document.querySelector("#ps-game-tbody"))==null?void 0:b.closest("table"):o=(y=document.querySelector("#ps-all-tbody"))==null?void 0:y.closest("table"),!o){alert("出力対象のテーブルが見つかりません。");return}Array.from(o.querySelectorAll("tr")).forEach(g=>{const h=Array.from(g.querySelectorAll("th, td")).map(v=>`"${v.textContent.trim().replace(/"/g,'""')}"`).join(",");s+=h+`
`});const i=new Blob([s],{type:"text/csv;charset=utf-8;"}),l=document.createElement("a");l.href=URL.createObjectURL(i),l.download=r,l.click(),URL.revokeObjectURL(l.href)}const Go={batter:[{key:"ops",label:"OPS"},{key:"avg",label:"打率"},{key:"spAvg",label:"得点圏打率"},{key:"obp",label:"出塁率"},{key:"slg",label:"長打率"},{key:"h",label:"安打"},{key:"tb",label:"塁打"},{key:"rbi",label:"打点"},{key:"r",label:"得点"},{key:"sb",label:"盗塁"},{key:"hr",label:"本塁打"},{key:"pa",label:"打席"},{key:"ab",label:"打数"},{key:"bb",label:"四球"},{key:"hbp",label:"死球"},{key:"name",label:"選手名"}],pitcher:[{key:"era",label:"防御率"},{key:"whip",label:"WHIP"},{key:"wins",label:"勝"},{key:"losses",label:"負"},{key:"outs",label:"アウト"},{key:"k7",label:"K/7"},{key:"bb7",label:"BB/7"},{key:"kRate",label:"奪三振率"},{key:"bbRate",label:"与四死球率"},{key:"sRate",label:"S率(%)"},{key:"kbb",label:"K/BB"},{key:"name",label:"選手名"}],fielder:[{key:"fpct",label:"守備率"},{key:"chances",label:"守備機会"},{key:"games",label:"試合"},{key:"po",label:"刺殺"},{key:"a",label:"捕殺"},{key:"e",label:"失策"},{key:"pb",label:"捕逸"},{key:"dp",label:"併殺"},{key:"name",label:"選手名"}]};let Dn="batter";function qs(e=Dn){const t=document.getElementById("ranking-mobile-sort"),n=document.getElementById("btn-ranking-sort-dir"),a=Go[e]||Go.batter,s=Cn[e]||{key:a[0].key,order:"desc"};t&&(t.innerHTML=a.map(r=>`<option value="${r.key}">${r.label}</option>`).join(""),t.value=s.key),n&&(n.textContent=s.order==="asc"?"↑ 昇順":"↓ 降順")}function wl(e){return e==="era"||e==="whip"||e==="bb7"||e==="bbRate"||e==="e"||e==="pb"||e==="name"?"asc":"desc"}function co(){const{games:e,bStats:t,pStats:n,fStats:a}=nn,s=e?e.length:0,r=Ea(fe.regulationPaMultiplier),o=Math.round(s*r),d=document.getElementById("ranking-summary-info");d&&(d.textContent=`対象: ${s}試合 / 規定: ${o}打席 (×${r})`);const i=document.getElementById("ranking-mode-note");i&&(i.textContent=Os?`規定＝${s}試合×${r}＝${o}打席（到達者を上位、未満を網掛けで下段に表示）`:`規定打席を考慮せず全打者を合算順位で表示中（規定基準: ${o}打席）`);const l={},c={},u={};t.forEach(p=>{l[p.player_id]||(l[p.player_id]=[]),l[p.player_id].push(p)}),n.forEach(p=>{c[p.player_id]||(c[p.player_id]=[]),c[p.player_id].push(p)}),(a||[]).forEach(p=>{u[p.player_id]||(u[p.player_id]=[]),u[p.player_id].push(p)}),Bs.batter=Object.keys(l).map(p=>{var b;const f=Fs(l[p]);return{name:((b=wt.find(y=>y.id==p))==null?void 0:b.name)||"不明",...f,meetsRegulation:f.pa>=o}}).filter(p=>p.pa>0),Bs.pitcher=Object.keys(c).map(p=>{var f;return{name:((f=wt.find(b=>b.id==p))==null?void 0:f.name)||"不明",...Hs(c[p])}}).filter(p=>p.outs>0),Bs.fielder=Object.keys(u).map(p=>{var g,m;const f=u[p],b=io(f);return{name:((g=wt.find(h=>h.id==p))==null?void 0:g.name)||((m=f[0])==null?void 0:m.player_name)||"不明",...b}}).filter(p=>p.chances>0||p.pb>0||p.dp>0),Qa("batter"),Qa("pitcher"),Qa("fielder"),qs(Dn)}function Vo(e,t,n=!1){!n&&Cn[e].key===t?Cn[e].order=Cn[e].order==="asc"?"desc":"asc":(Cn[e].key=t,Cn[e].order=wl(t)),Qa(e)}function wr(e,t=!1){if(t)return'<span class="inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold bg-gray-300/80 text-gray-600 shrink-0">-</span>';let n="bg-gray-100 text-gray-600";return e===1?n="bg-amber-400 text-amber-950":e===2?n="bg-slate-300 text-slate-900":e===3&&(n="bg-orange-300 text-orange-950"),`<span class="inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-black shrink-0 ${n}">${e}</span>`}function Qa(e){const t=Cn[e],n=Bs[e];if(n.sort((s,r)=>{if(e==="batter"&&Os&&s.meetsRegulation!==r.meetsRegulation)return s.meetsRegulation?-1:1;if(e==="batter"&&t.key==="spAvg"){const l=(s.spAb||0)>0,c=(r.spAb||0)>0;if(l!==c)return l?-1:1}let o=s[t.key],d=r[t.key];if(typeof o=="string")return t.order==="asc"?o.localeCompare(d):d.localeCompare(o);const i=t.order==="asc"?o-d:d-o;return i!==0?i:e==="batter"&&t.key==="spAvg"?(r.spAb||0)-(s.spAb||0):e==="fielder"&&t.key==="fpct"?(r.chances||0)-(s.chances||0):0}),e==="batter"){const s=document.getElementById("ranking-batter-tbody");if(s)if(n.length===0)s.innerHTML='<tr><td colspan="16" class="p-4 text-center text-gray-500">該当する選手データがありません</td></tr>';else{const r="background-image: repeating-linear-gradient(135deg, #f3f4f6 0px, #f3f4f6 6px, #e5e7eb 6px, #e5e7eb 12px);";let o=!1,d=0;s.innerHTML=n.map(i=>{const l=Os&&!i.meetsRegulation,c=l&&!o;l?o=!0:d++;const u=l?`border-b text-gray-500 ${c?"border-t-2 border-t-gray-300":""}`:"border-b hover:bg-gray-50",p=l?`style="${r}"`:"",f=l?`style="${r}"`:"",b=l?"":"bg-white",y=l?'<span class="ml-1 text-[10px] font-normal px-1 py-0.5 rounded bg-gray-300/80 text-gray-700 shrink-0">未満</span>':"",g=l?"font-bold text-gray-600":"font-bold text-red-600",m=l?"font-bold text-gray-600":"font-bold text-amber-700",h=l?"font-bold text-gray-600":"text-purple-700 font-bold bg-purple-50",v=l?"text-gray-600":"text-blue-600",E=l?"text-gray-600":"text-teal-600",k=`<td class="p-2 whitespace-nowrap ${m}" title="得点圏: ${i.spH}安打 / ${i.spAb}打数">${i.spAvgStr}${i.spAb>0?`<span class="ml-1 text-[10px] font-normal text-gray-500">(${i.spH}/${i.spAb})</span>`:""}</td>`;return`<tr class="${u}" ${p}><td class="p-2 font-bold dash-sticky-col ${b}" ${f}><div class="flex items-center gap-1.5">${wr(d,l)}<span>${X(i.name)}</span>${y}</div></td><td class="p-2">${i.pa}</td><td class="p-2">${i.ab}</td><td class="p-2 ${g}">${i.avgStr}</td>${k}<td class="p-2 ${h}">${i.opsStr}</td><td class="p-2 ${v}">${i.obpStr}</td><td class="p-2 ${E}">${i.slgStr}</td><td class="p-2">${i.h}</td><td class="p-2">${i.tb}</td><td class="p-2">${i.bb}</td><td class="p-2">${i.hbp}</td><td class="p-2">${i.rbi}</td><td class="p-2">${i.r}</td><td class="p-2">${i.sb}</td><td class="p-2">${i.hr}</td></tr>`}).join("")}}else if(e==="pitcher"){const s=document.getElementById("ranking-pitcher-tbody");s&&(s.innerHTML=n.length===0?'<tr><td colspan="12" class="p-4 text-center text-gray-500">該当する選手データがありません</td></tr>':n.map((r,o)=>`<tr class="border-b hover:bg-gray-50"><td class="p-2 font-bold dash-sticky-col bg-white"><div class="flex items-center gap-1.5">${wr(o+1)}<span>${X(r.name)}</span></div></td><td class="p-2 text-green-700 font-bold">${r.wins}</td><td class="p-2 text-red-600 font-bold">${r.losses}</td><td class="p-2">${r.outs}</td><td class="p-2 text-red-600 font-bold">${r.era.toFixed(2)}</td><td class="p-2">${r.whip.toFixed(2)}</td><td class="p-2">${r.k7.toFixed(2)}</td><td class="p-2">${r.bb7.toFixed(2)}</td><td class="p-2">${r.kRate.toFixed(3)}</td><td class="p-2">${r.bbRate.toFixed(3)}</td><td class="p-2">${(r.sRate*100).toFixed(1)}</td><td class="p-2">${r.kbb.toFixed(2)}</td></tr>`).join(""))}else{const s=document.getElementById("ranking-fielder-tbody");s&&(s.innerHTML=n.length===0?'<tr><td colspan="9" class="p-4 text-center text-gray-500">該当する守備データがありません</td></tr>':n.map((r,o)=>`<tr class="border-b hover:bg-gray-50"><td class="p-2 font-bold dash-sticky-col bg-white"><div class="flex items-center gap-1.5">${wr(o+1)}<span>${X(r.name)}</span></div></td><td class="p-2">${r.games}</td><td class="p-2 font-semibold">${r.chances}</td><td class="p-2 font-bold text-indigo-700 bg-indigo-50">${r.fpctStr}</td><td class="p-2">${r.po}</td><td class="p-2">${r.a}</td><td class="p-2 ${r.e>0?"text-red-600 font-bold":""}">${r.e}</td><td class="p-2 ${r.pb>0?"text-amber-700 font-bold":""}">${r.pb}</td><td class="p-2">${r.dp}</td></tr>`).join(""))}document.querySelectorAll(`#tab-content-ranking th[data-role="${e}"] span`).forEach(s=>s.textContent="");const a=document.querySelector(`#tab-content-ranking th[data-role="${e}"][data-sort="${t.key}"] span`);a&&(a.textContent=t.order==="asc"?" ▲":" ▼"),e===Dn&&qs(e)}async function Bn(){var p,f,b,y,g;await bs();const e=((p=document.getElementById("comp-role"))==null?void 0:p.value)||"batter",n=(((f=document.getElementById("comp-calc-mode"))==null?void 0:f.value)||"cumulative")==="moving_avg",a=Math.max(1,parseInt((b=document.getElementById("comp-ma-window"))==null?void 0:b.value,10)||5),s=Array.from(document.querySelectorAll(".comp-player-cb:checked")).map(m=>m.value);(y=document.getElementById("comp-window-wrap"))==null||y.classList.toggle("hidden",!n),(g=document.getElementById("comp-ma-note"))==null||g.classList.toggle("hidden",!n),Object.values(vr).forEach(m=>m.destroy()),vr={};const r=document.getElementById("comp-charts-container");if(r&&(r.innerHTML=""),s.length===0)return;const{games:o,bStats:d,pStats:i}=nn,l=[...new Set(o.map(m=>Rt(m.date)).filter(Boolean))].sort(),c=["#ef4444","#3b82f6","#10b981","#f59e0b","#8b5cf6","#06b6d4","#ec4899"];(e==="batter"?[{key:"avg",name:"打率"},{key:"ops",name:"OPS"},{key:"obp",name:"出塁率"},{key:"slg",name:"長打率"}]:[{key:"era",name:"防御率"},{key:"whip",name:"WHIP"},{key:"k7",name:"K/7"},{key:"bb7",name:"BB/7"},{key:"sRate",name:"S率(%)"}]).forEach((m,h)=>{const v=`chart-comp-${h}`,E=document.createElement("div");E.className="bg-white p-3 sm:p-4 rounded-lg shadow-md relative h-[260px] sm:h-[340px]",E.innerHTML=`<canvas id="${v}"></canvas>`,r.appendChild(E);const k=s.map((_,S)=>{var D;const I=(e==="batter"?d:i).filter(P=>P.player_id==_).map(P=>{var F;return{date:Rt((F=o.find(T=>T.id===P.game_id))==null?void 0:F.date),stats:P}}).filter(P=>P.date).sort((P,F)=>P.date.localeCompare(F.date)),w={};if(n)for(let P=0;P<I.length;P++){const F=I.slice(Math.max(0,P-a+1),P+1).map(R=>R.stats);let L=(e==="batter"?Fs(F):Hs(F))[m.key];m.key==="sRate"&&(L=L*100),w[I[P].date]=L}else{const P=[];I.forEach(F=>{P.push(F.stats);let L=(e==="batter"?Fs(P):Hs(P))[m.key];m.key==="sRate"&&(L=L*100),w[F.date]=L})}let B=null;const N=l.map(P=>(w[P]!==void 0&&(B=w[P]),B));return{label:((D=wt.find(P=>P.id==_))==null?void 0:D.name)||"不明",data:N,borderColor:c[S%c.length],spanGaps:!0,tension:.1}}),$=n?`${m.name}（直近${a}試合 移動平均）`:`${m.name}（累積）`;vr[v]=new window.Chart(document.getElementById(v).getContext("2d"),{type:"line",data:{labels:l,datasets:k},options:{responsive:!0,maintainAspectRatio:!1,plugins:{title:{display:!0,text:$,font:{size:12}},legend:{position:"top",labels:{boxWidth:10,padding:8,font:{size:10}}}},scales:{x:{ticks:{font:{size:10},maxRotation:45}},y:{ticks:{font:{size:10}}}}}})})}function Xa(e=null){const t=document.getElementById("setting-home-team-regex-preview");if(!t)return;const n=document.getElementById("setting-default-home-team-regex"),a=e!==null?e:n?n.value:fe.homeTeamRegex,s=Vt(a);if(s.empty){t.className="mt-2 text-xs text-red-600 font-bold bg-red-50 border border-red-200 rounded p-2",t.textContent="⚠️ 正規表現を入力してください（空欄のままでは保存できません）";return}if(s.error){t.className="mt-2 text-xs text-red-600 font-bold bg-red-50 border border-red-200 rounded p-2",t.textContent=`⚠️ 正規表現エラー: ${s.error}`;return}const r=s.regex,o=new Set;let d=0;(Wt||[]).forEach(l=>{const c=(l.team_first||"").trim(),u=(l.team_second||"").trim(),p=(l.title||"")+(l.category||"");if(c==="ありんこ"||c==="アントス"||u==="ありんこ"||u==="アントス"||p.includes("紅白")||c.includes("紅白")||u.includes("紅白"))return;const f=Mr(c,r),b=Mr(u,r);f&&o.add(c),b&&o.add(u),(f&&!b||!f&&b)&&d++});const i=Array.from(o).sort((l,c)=>l.localeCompare(c));if(i.length===0){t.className="mt-2 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded p-2",t.textContent="現在のDB内の試合データには一致するチーム名がありません（例: ありんこアントス@A軍）。";return}t.className="mt-2 text-xs bg-emerald-50 border border-emerald-200 rounded p-2 space-y-1 text-emerald-900",t.innerHTML=`
        <div class="font-bold">✅ 現在のDBで一致: <span class="text-emerald-700">${i.length}チーム / ${d}試合</span></div>
        <div class="flex flex-wrap gap-1.5">${i.map(l=>`<span class="bg-white border border-emerald-300 text-emerald-800 px-2 py-0.5 rounded-full font-semibold">${X(l)}</span>`).join("")}</div>
    `}async function El(){const e=document.getElementById("setting-default-home-team-regex"),t=String((e==null?void 0:e.value)??"").trim();if(!t){alert("集計対象チームの正規表現を入力してください。");return}const n=Vt(t);if(n.error){alert(`正規表現に誤りがあります: ${n.error}`);return}e&&(e.value=t);const a={regex:t,_updatedAt:Date.now()};localStorage.setItem("ants_homeTeamRegex",t),fe.homeTeamRegex=t,ee("対象チーム正規表現を保存中...");try{await Ya("homeTeamRegex",a,"DASHBOARD_HOME_TEAM_REGEX",a),la(!0,"集計対象チーム正規表現をSupabase DBへ保存・同期しました"),alert(`集計対象チームのデフォルト正規表現を「${t}」に保存し、DBと同期しました。`)}catch(r){console.error("Supabase sync failed",r),la(!1,`DB同期に失敗 (このブラウザのみ保存): ${r.message}`),alert("DBへの同期に失敗しましたが、このブラウザには保存されました: "+r.message)}finally{Q()}const s=document.getElementById("db-filter-home-team-regex");s&&(s.value=t),Xa(t),An()}async function _l(){const e=document.getElementById("setting-regulation-pa-multiplier"),t=parseFloat(e==null?void 0:e.value);if(!Number.isFinite(t)||t<=0)return alert("規定打席数の係数は 0.1 以上の数値を入力してください。");const n=Ea(t);e&&(e.value=String(n));const a={multiplier:n,_updatedAt:Date.now()};localStorage.setItem("ants_regulationPaMultiplier",String(n)),fe.regulationPaMultiplier=n,ee("規定打席係数を保存中...");try{await Ya("regulationPaMultiplier",a,"DASHBOARD_REGULATION_PA",a),la(!0,`規定打席係数 (×${n}) をSupabase DBへ保存・同期しました`),alert(`規定打席係数を「${n}」に保存し、DBと同期しました。`)}catch(s){console.error("Supabase sync failed",s),la(!1,`DB同期に失敗 (このブラウザのみ保存): ${s.message}`),alert("DBへの同期に失敗しましたが、このブラウザには保存されました: "+s.message)}finally{Q()}co()}async function $l(){const e=document.getElementById("csv-import-file"),t=document.getElementById("csv-import-type").value,n=document.getElementById("import-result-msg");if(!e.files||e.files.length===0)return alert("CSVファイルを選択してください。");const a=e.files[0],s=new FileReader;s.onload=async r=>{let o=r.target.result;o=o.replace(/^\uFEFF/,""),o=o.replace(/([A-Za-z0-9]+)(\d{3},[^0-9,])/g,`$1
$2`);const d=rl(o);if(d.length<2)return alert("データが空かフォーマットが不正です。");ee("データベースへ保存中..."),n.classList.add("hidden");try{const i=new Map,l=new Map,c=[];for(let S=1;S<d.length;S++){const x=d[S];if(x.length<30)continue;const I=parseInt(x[0]),w=parseInt(x[3]);if(isNaN(I)||isNaN(w))continue;i.set(I,{id:I,name:x[1]||"不明",uniform_number:x[2]||null});let B=null;if(x[4]&&x[4].trim()){const D=x[4].trim().replace(/\//g,"-"),P=new Date(D);if(isNaN(P.getTime())){const F=D.split("-");if(F.length===3){const T=parseInt(F[0],10),L=parseInt(F[1],10),R=parseInt(F[2],10);!isNaN(T)&&!isNaN(L)&&!isNaN(R)&&(B=`${T}-${String(L).padStart(2,"0")}-${String(R).padStart(2,"0")}`)}}else{const F=P.getFullYear(),T=String(P.getMonth()+1).padStart(2,"0"),L=String(P.getDate()).padStart(2,"0");B=`${F}-${T}-${L}`}}l.set(w,{id:w,date:B,team_first:x[5]||null,score:x[6]||null,team_second:x[7]||null,title:x[8]||null,category:x[9]||null,stadium:x[10]||null});const N={player_id:I,game_id:w};t==="batter"?["plate_appearances","at_bats","runs","hits","doubles","triples","home_runs","total_bases","runs_batted_in","stolen_bases","caught_stealing","sacrifice_hits","sacrifice_flies","walks","hit_by_pitch","strike_outs","left_on_base","double_plays","scoring_position_at_bats","scoring_position_hits","go","fo"].forEach((P,F)=>N[P]=parseInt(x[11+F])||0):t==="pitcher"&&["is_starter","wins","losses","saves","holds","qs","outs","pitch_count","strikes","batters_faced","at_bats","hits_allowed","home_runs_allowed","walks_allowed","hit_batters","strike_outs","runs_allowed","earned_runs","wild_pitches","balks","sacrifice_hits_allowed","sacrifice_flies_allowed","go","fo"].forEach((P,F)=>N[P]=parseInt(x[11+F])||0),c.push(N)}const u=Array.from(l.values()),{idMap:p,remappedCount:f,collisionReassignedCount:b}=Pi(u),y=new Map;u.forEach(S=>{const x=p.get(S.id)??S.id;y.set(x,{...S,id:x})});const g=new Map;c.forEach(S=>{const x=p.get(S.game_id)??S.game_id;g.set(`${S.player_id}_${x}`,{...S,game_id:x})});const m=Array.from(g.values()),{error:h}=await C.from("players").upsert(Array.from(i.values()));if(h)throw h;const{error:v}=await C.from("games").upsert(Array.from(y.values()));if(v)throw v;const E=t==="batter"?"batter_stats":"pitcher_stats",{error:k}=await C.from(E).upsert(m,{onConflict:"player_id, game_id"});if(k)throw k;const $=[];f>0&&$.push(`既存試合統合: ${f}件`),b>0&&$.push(`別試合ID衝突を新規採番で保護: ${b}件`);const _=$.length>0?` (${$.join(" / ")})`:"";await xe("IMPORT_CSV",`成績データ(${t==="batter"?"打者":"投手"})を${m.length}件インポートしました${_}`),n.textContent=`成功: ${m.length} 件のデータをインポートしました${_}。`,n.className="mt-4 text-sm font-bold text-green-600",n.classList.remove("hidden"),e.value="",fs()}catch(i){n.textContent=`エラー: ${i.message}`,n.className="mt-4 text-sm font-bold text-red-600",n.classList.remove("hidden")}finally{Q()}},s.readAsText(a)}let At=null,Xe=null,Rn=null;const xt={0:"ピッチャー",1:"キャッチャー",2:"ファースト",3:"セカンド",4:"サード",5:"ショート",6:"レフト",7:"センター",8:"ライト",9:"指名打者"},Ni={0:"ピッチャー",1:"キャッチャー",2:"ファースト",3:"セカンド",4:"サード",5:"ショート",6:"外野"};function X(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ze(e,t=null){if(e==null||e==="")return t;if(typeof e!="string")return e;try{return JSON.parse(e)}catch{return t}}function Il(e){if(!e||isNaN(Number(e)))return"";const t=new Date(Number(e));return isNaN(t.getTime())?"":`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}function As(e,t=null){const n=t||Ze(e==null?void 0:e.cf,{});return(n==null?void 0:n.date)||(e==null?void 0:e.da)||Il(e==null?void 0:e.tm)||""}function zo(e){if(!e)return"";const t=String(e).split("T")[0].replace(/\//g,"-").split("-");if(t.length===3){const n=parseInt(t[0],10),a=parseInt(t[1],10),s=parseInt(t[2],10);if(!isNaN(n)&&!isNaN(a)&&!isNaN(s))return`${n}-${a}-${s}`}return e}function aa(e){if(!e||!e.sc)return"";const t=Ze(e.sc,null);return Array.isArray(t)&&t[1]&&Array.isArray(t[1])&&t[1][0]&&t[1][1]?`${t[1][0][0]}-${t[1][1][0]}`:""}function rs(e){return e&&(e.disp||e.di||((e.la||e.last||"")+(e.fi||e.first?" "+(e.fi||e.first):"")).trim()||e.na)||"不明"}function Mi(e){const t=new Map,n=new Map,a=new Map,s=[],r=[],o=[["選手ID","選手名","背番号","試合ID","日付","先攻チーム","得点","後攻チーム","タイトル","カテゴリ","球場","打席","打数","得点","安打","二塁打","三塁打","本塁打","塁打","打点","盗塁","盗塁死","犠打","犠飛","四球","死球","三振","残塁","併殺打","得点圏打数","得点圏安打","GO","FO"]],d=[["選手ID","選手名","背番号","試合ID","日付","先攻チーム","得点","後攻チーム","タイトル","カテゴリ","球場","先発","勝数","負数","セーブ","ホールド","QS","アウト数","球数","S数","打者","打数","安打","本塁打","四球","死球","三振","失点","自責点","暴投","ボーク","犠打","犠飛","GO","FO"]],i=new Map;Array.isArray(e.fld)&&e.fld.forEach(g=>{const m=parseInt(g.gid,10),h=parseInt(g.pid,10);isNaN(m)||isNaN(h)||h<=0||(i.has(m)||i.set(m,[]),i.get(m).push(g))});const l=new Map;Array.isArray(e.cat)&&e.cat.forEach(g=>{const m=parseInt(g.gid,10),h=parseInt(g.pid,10);isNaN(m)||isNaN(h)||h<=0||(l.has(m)||l.set(m,[]),l.get(m).push(g))});const c=new Map;(Array.isArray(e.game)?e.game:e.game?[e.game]:e.cd&&e.cf?[e]:[]).forEach(g=>{const m=parseInt(g.gid??g._id,10);if(isNaN(m))return;c.set(m,g);const h=Ze(g.cf,{}),v=As(g,h),E=Rt(v)||null,k=aa(g),$=g.tt||(h==null?void 0:h.title)||null,_=g.pa||(h==null?void 0:h.stadi)||null;n.set(m,{id:m,date:E,team_first:g.tn||null,score:k||null,team_second:g.bn||null,title:$,category:g.ca||null,stadium:_}),a.set(m,{gid:m,date:E||"",rawDate:v,tn:g.tn||"",bn:g.bn||"",tt:$||"",ca:g.ca||"",pa:_||"",ti:g.ti||"",bi:g.bi||"",sc:g.sc||"",cf:g.cf||"",cd:g.cd||"",pl:g.pl||"",te:g.te||"",fld:i.get(m)||[],cat:l.get(m)||[],updatedAt:Date.now()});const S=Ze(g.pl,[]);Array.isArray(S)&&S.forEach(x=>{const I=parseInt(x.id??x.pid,10);isNaN(I)||I<=0||t.has(I)||t.set(I,{id:I,name:rs(x),uniform_number:x.num!==void 0&&x.num!==null&&x.num!==""?String(x.num):null})})}),Array.isArray(e.player)&&e.player.forEach(g=>{const m=parseInt(g.pid??g._id,10);if(isNaN(m)||m<=0)return;const h=rs(g),v=g.nu!==void 0&&g.nu!==null&&String(g.nu)!==""?String(g.nu):"";t.set(m,{id:m,name:h,uniform_number:v||null})});const p=(g,m,h)=>{if(isNaN(g)||g<=0||isNaN(m)||!Array.isArray(h)||h.length<22)return;const v=c.get(m),E=v?Ze(v.cf,{}):null,k=v?aa(v):"",$=v?zo(As(v,E)):"",_=t.get(g)||{name:"不明",uniform_number:null},S=h.length>=23?h[21]??0:h[20]??0,x=h.length>=23?h[22]??0:h[21]??0,I=[h[0]??0,h[1]??0,h[2]??0,h[3]??0,h[4]??0,h[5]??0,h[6]??0,h[7]??0,h[8]??0,h[9]??0,h[10]??0,h[11]??0,h[12]??0,h[13]??0,h[14]??0,h[15]??0,h[16]??0,h[17]??0,h[18]??0,h[19]??0,S,x];o.push([g,_.name,_.uniform_number||"",m,$,(v==null?void 0:v.tn)||"",k,(v==null?void 0:v.bn)||"",(v==null?void 0:v.tt)||(E==null?void 0:E.title)||"",(v==null?void 0:v.ca)||"",(v==null?void 0:v.pa)||(E==null?void 0:E.stadi)||"",...I]);const w=["plate_appearances","at_bats","runs","hits","doubles","triples","home_runs","total_bases","runs_batted_in","stolen_bases","caught_stealing","sacrifice_hits","sacrifice_flies","walks","hit_by_pitch","strike_outs","left_on_base","double_plays","scoring_position_at_bats","scoring_position_hits","go","fo"],B={player_id:g,game_id:m};w.forEach((N,D)=>{B[N]=parseInt(I[D],10)||0}),s.push(B)},f=(g,m,h)=>{if(isNaN(g)||g<=0||isNaN(m)||!Array.isArray(h)||h.length<24)return;const v=c.get(m),E=v?Ze(v.cf,{}):null,k=v?aa(v):"",$=v?zo(As(v,E)):"",_=t.get(g)||{name:"不明",uniform_number:null},S=parseInt(h[5],10)||0,x=parseInt(h[19],10)||0,I=Math.max(0,S-x),w=[h[0]??0,h[1]??0,h[2]??0,h[3]??0,h[21]??0,h[20]??0,h[4]??0,S,I,h[6]??0,h[7]??0,h[8]??0,h[9]??0,h[10]??0,h[11]??0,h[12]??0,h[13]??0,h[14]??0,h[15]??0,h[16]??0,h[17]??0,h[18]??0,h[22]??0,h[23]??0];d.push([g,_.name,_.uniform_number||"",m,$,(v==null?void 0:v.tn)||"",k,(v==null?void 0:v.bn)||"",(v==null?void 0:v.tt)||(E==null?void 0:E.title)||"",(v==null?void 0:v.ca)||"",(v==null?void 0:v.pa)||(E==null?void 0:E.stadi)||"",...w]);const B=["is_starter","wins","losses","saves","holds","qs","outs","pitch_count","strikes","batters_faced","at_bats","hits_allowed","home_runs_allowed","walks_allowed","hit_batters","strike_outs","runs_allowed","earned_runs","wild_pitches","balks","sacrifice_hits_allowed","sacrifice_flies_allowed","go","fo"],N={player_id:g,game_id:m};B.forEach((D,P)=>{N[D]=parseInt(w[P],10)||0}),r.push(N)};Array.isArray(e.bat)&&e.bat.forEach(g=>{p(parseInt(g.pid,10),parseInt(g.gid,10),g.st)}),Array.isArray(e.pit)&&e.pit.forEach(g=>{f(parseInt(g.pid,10),parseInt(g.gid,10),g.st)}),s.length===0&&r.length===0&&Array.isArray(e.player)&&e.player.forEach(g=>{const m=parseInt(g.pid??g._id,10);if(isNaN(m)||m<=0||!g.st)return;const h=Ze(g.st,null);h&&(Array.isArray(h.bat)&&h.bat.forEach(v=>p(m,parseInt(v.id??v.gid,10),v.st)),Array.isArray(h.pit)&&h.pit.forEach(v=>f(m,parseInt(v.id??v.gid,10),v.st)))});const b=new Set;return s.forEach(g=>b.add(g.player_id)),r.forEach(g=>b.add(g.player_id)),b.size===0&&t.forEach((g,m)=>b.add(m)),{players:Array.from(t.values()).filter(g=>b.has(g.id)),allPlayersMap:t,games:Array.from(n.values()),gameDetails:Array.from(a.values()),batterStats:s,pitcherStats:r,rawBRows:o,rawPRows:d,rawGamesById:c}}function Sl(e){var o;const t=(o=e.target.files)==null?void 0:o[0],n=document.getElementById("backup-extract-msg"),a=document.getElementById("backup-game-select"),s=document.getElementById("backup-game-extract-area");if(!t)return;const r=new FileReader;r.onload=d=>{try{const i=String(d.target.result||"").replace(/^\uFEFF/,""),l=JSON.parse(i);if(!(Array.isArray(l.game)?l.game.length>0:!!(l.game||l.cd&&l.cf)))throw new Error("Scorerのバックアップ／試合データ (gameデータを含むJSON) ではありません。");if(At=l,Xe=Mi(l),a){const u=[...Xe.gameDetails].sort((p,f)=>String(f.date||"").localeCompare(String(p.date||""))||(f.gid||0)-(p.gid||0));a.innerHTML=u.map(p=>{const f=aa(p);return`<option value="${p.gid}">${X(p.date||"日付不明")} | ${X(p.tn)} ${X(f)} ${X(p.bn)} (${X(p.tt||"試合")}) [ID:${p.gid}]</option>`}).join("")}s&&s.classList.toggle("hidden",Xe.gameDetails.length===0),n&&(n.textContent=`読み込み完了: 試合 ${Xe.games.length}件 / 詳細プレイログ ${Xe.gameDetails.filter(u=>u.cd).length}件 / 打者成績 ${Xe.batterStats.length}件 / 投手成績 ${Xe.pitcherStats.length}件`,n.className="mt-3 text-sm font-bold text-indigo-700",n.classList.remove("hidden"))}catch(i){At=null,Xe=null,s==null||s.classList.add("hidden"),n&&(n.textContent=`読み込みエラー: ${i.message}`,n.className="mt-3 text-sm font-bold text-red-600",n.classList.remove("hidden"))}},r.readAsText(t)}async function hn(e,t,n,a=void 0){for(let s=0;s<t.length;s+=n){const r=t.slice(s,s+n),{error:o}=a?await C.from(e).upsert(r,a):await C.from(e).upsert(r);if(o)throw o}}function kl(e){const t=String(e||"").match(/(\d+)\s*[-－〜~]\s*(\d+)/);return t?`${parseInt(t[1],10)}-${parseInt(t[2],10)}`:String(e||"").replace(/\s+/g,"").trim()}function Wa(e){const t=Rt(e==null?void 0:e.date),n=((e==null?void 0:e.team_first)??(e==null?void 0:e.tn)??"").trim(),a=((e==null?void 0:e.team_second)??(e==null?void 0:e.bn)??"").trim(),s=kl((e==null?void 0:e.score)||aa(e));return{date:t,t1:n,t2:a,score:s,baseKey:t&&n&&a?`${t}__${n}__${a}`:""}}function Pi(e){const t=new Map,n=Array.isArray(Wt)?Wt:[],a=new Map,s=new Set;let r=0;n.forEach(u=>{const p=Number(u.id);isNaN(p)||(a.set(p,u),s.add(p),p>r&&(r=p))}),e.forEach(u=>{const p=Number(u.id);isNaN(p)||(s.add(p),p>r&&(r=p))});const o=(u,p)=>{const f=Wa(u),b=Wa(p);return f.baseKey&&b.baseKey?f.baseKey!==b.baseKey?!1:!f.score||!b.score||f.score===b.score:!0},d=new Set;e.forEach(u=>{const p=Number(u.id);if(isNaN(p))return;const f=a.get(p);f&&o(f,u)&&(t.set(p,p),d.add(p))});const i=()=>{let u=Math.max(r+1,1);for(;s.has(u);)u++;return r=u,s.add(u),u};let l=0,c=0;return e.forEach(u=>{const p=Number(u.id);if(isNaN(p)||t.has(p))return;const f=Wa(u);if(f.baseKey){const b=n.find(y=>{const g=Number(y.id);if(isNaN(g)||d.has(g))return!1;const m=Wa(y);return m.baseKey!==f.baseKey?!1:!m.score||!f.score||m.score===f.score});if(b){const y=Number(b.id);t.set(p,y),d.add(y),l++;return}}a.has(p)&&(t.set(p,i()),c++)}),{idMap:t,remappedCount:l,collisionReassignedCount:c}}function Ri(){const e=new Map;return(Wt||[]).forEach(t=>{const n=Wa(t);if(!n.baseKey)return;const a=`${n.baseKey}__${n.score||"NOSCORE"}`;e.has(a)||e.set(a,[]),e.get(a).push(t)}),Array.from(e.values()).filter(t=>t.length>=2).map(t=>[...t].sort((n,a)=>Number(n.id)-Number(a.id))).sort((t,n)=>String(Rt(n[0].date)).localeCompare(String(Rt(t[0].date))))}function Oi(){const e=document.getElementById("dup-games-status"),t=document.getElementById("btn-cleanup-dup-games");if(!e)return;const n=Ri();if(n.length===0){e.className="text-xs font-bold text-green-700 bg-green-50 border border-green-200 rounded p-2.5",e.textContent="✅ DB内に重複している試合はありません。",t==null||t.classList.add("hidden");return}const a=new Set((Pt||[]).map(r=>Number(r.gid))),s=new Map;(pn||[]).forEach(r=>s.set(Number(r.game_id),(s.get(Number(r.game_id))||0)+1)),e.className="text-xs bg-amber-50 border border-amber-200 rounded p-3 space-y-2 text-amber-950",e.innerHTML=`
        <div class="font-bold text-red-700">⚠️ 同じ日付・対戦カード・スコアの重複試合が ${n.length} 組見つかりました（「重複試合を1件に統合・整理する」で解消できます）：</div>
        <ul class="space-y-1 pl-4 list-disc">
            ${n.map(r=>{const o=r[0],d=r.map(i=>{const l=Number(i.id),c=s.get(l)||0,u=a.has(l)?"・詳細あり":"";return`ID:${l} (打者${c}件${u})`}).join(" / ");return`<li><span class="font-bold">${X(Rt(o.date)||o.date||"")}</span> | ${X(o.team_first||"")} ${X(o.score||"")} ${X(o.team_second||"")} → <span class="text-gray-700">${X(d)}</span></li>`}).join("")}
        </ul>
    `,t==null||t.classList.remove("hidden")}async function Ll(){const e=Ri();if(e.length===0)return alert("現在、DB内に重複している試合はありません。");if(confirm(`重複している ${e.length} 組の試合データを1件ずつに統合し、余分な重複行をDBから削除します。よろしいですか？`)){ee("重複試合データを1件に統合・整理中...");try{const t=new Map((Pt||[]).map(d=>[Number(d.gid),d])),n=[],a=[],s=[],r=[],o=[];if(e.forEach(d=>{const i=g=>(pn||[]).filter(m=>Number(m.game_id)===Number(g)).length,l=g=>(wn||[]).filter(m=>Number(m.game_id)===Number(g)).length,c=[...d].sort((g,m)=>{const h=i(g.id)+l(g.id)>0?1:0,v=i(m.id)+l(m.id)>0?1:0;return h!==v?v-h:Number(g.id)-Number(m.id)}),u={...c[0]},p=Number(u.id),f=new Set((pn||[]).filter(g=>Number(g.game_id)===p).map(g=>Number(g.player_id))),b=new Set((wn||[]).filter(g=>Number(g.game_id)===p).map(g=>Number(g.player_id)));let y=t.get(p)||null;c.slice(1).forEach(g=>{const m=Number(g.id);o.push(m),!u.title&&g.title&&(u.title=g.title),!u.category&&g.category&&(u.category=g.category),!u.stadium&&g.stadium&&(u.stadium=g.stadium),!u.score&&g.score&&(u.score=g.score);const h=t.get(m);!y&&h&&(y={...h,gid:p},a.push({key:`SCORER_GAME_DETAIL_${p}`,data:y})),(pn||[]).filter(v=>Number(v.game_id)===m).forEach(v=>{const E=Number(v.player_id);if(!f.has(E)){f.add(E);const k={...v,game_id:p};delete k.id,s.push(k)}}),(wn||[]).filter(v=>Number(v.game_id)===m).forEach(v=>{const E=Number(v.player_id);if(!b.has(E)){b.add(E);const k={...v,game_id:p};delete k.id,r.push(k)}})}),n.push(u)}),n.length>0&&await hn("games",n,100),s.length>0&&await hn("batter_stats",s,200,{onConflict:"player_id, game_id"}),r.length>0&&await hn("pitcher_stats",r,200,{onConflict:"player_id, game_id"}),a.length>0&&await hn("master_data",a,15,{onConflict:"key"}),o.length>0){const{error:d}=await C.from("batter_stats").delete().in("game_id",o);if(d)throw d;const{error:i}=await C.from("pitcher_stats").delete().in("game_id",o);if(i)throw i;const{error:l}=await C.from("games").delete().in("id",o);if(l)throw l;const c=o.map(p=>`SCORER_GAME_DETAIL_${p}`),{error:u}=await C.from("master_data").delete().in("key",c);u&&console.warn("master_data cleanup warning:",u)}await xe("CLEANUP_DUPLICATE_GAMES",`重複試合を整理: ${e.length}組統合 / 重複行 ${o.length}件削除`),await fs(),alert(`重複していた ${e.length} 組の試合を統合し、余分な ${o.length} 件を削除しました。`)}catch(t){console.error(t),alert(`重複試合の整理に失敗しました: ${t.message}`)}finally{Q()}}}function Bl(){const e=document.getElementById("reset-db-counts");e&&(e.innerHTML=`現在の削除対象: <span class="font-bold">試合 ${Wt.length}件</span> / <span class="font-bold">打撃 ${pn.length}件</span> / <span class="font-bold">投手 ${wn.length}件</span> / <span class="font-bold">詳細分析 ${Pt.length}件</span> / <span class="font-bold">選手 ${wt.length}名</span>`);const t=document.getElementById("confirm-reset-dashboard-db"),n=document.getElementById("btn-reset-dashboard-db");t&&(t.checked=!1),n&&(n.disabled=!0)}async function Al(){const e=document.getElementById("confirm-reset-dashboard-db");if(!(e!=null&&e.checked)){alert("先に確認チェックボックスにチェックを入れてください。");return}const t=`試合 ${Wt.length}件 / 打撃 ${pn.length}件 / 投手 ${wn.length}件 / 詳細分析 ${Pt.length}件 / 選手 ${wt.length}名`;if(!confirm(`本当にダッシュボードの成績データを全削除しますか？
対象: ${t}

※ この操作は元に戻せません。設定や他機能（出欠・配車等）は保持されます。`))return;const n=document.getElementById("reset-db-result-msg");ee();try{const{error:s}=await C.from("batter_stats").delete().gte("game_id",-2147483648);if(s)throw s;const{error:r}=await C.from("pitcher_stats").delete().gte("game_id",-2147483648);if(r)throw r;const{error:o}=await C.from("games").delete().gte("id",-2147483648);if(o)throw o;const{error:d}=await C.from("players").delete().gte("id",-2147483648);if(d)throw d;const{error:i}=await C.from("master_data").delete().like("key","SCORER_GAME_DETAIL_%");if(i)throw i;if(qt=[],await xe("RESET_DASHBOARD_DATA",`成績データ全削除: ${t}`),await fs(),Wt.length+pn.length+wn.length+wt.length+Pt.length>0){const c=`⚠️ 削除を実行しましたが一部データが残っています（試合 ${Wt.length}件 / 打撃 ${pn.length}件 / 投手 ${wn.length}件 / 詳細 ${Pt.length}件 / 選手 ${wt.length}名）。Supabase の DELETE 権限 (RLSポリシー) をご確認ください。`;n&&(n.textContent=c,n.className="text-xs font-bold text-amber-700"),alert(c)}else n&&(n.textContent="✅ 全削除が完了しました。上の①または②からデータを再読み込みしてください。",n.className="text-xs font-bold text-emerald-700"),alert(`成績・選手・詳細分析データをすべて削除しました。
上の①（CSV）または②（scorer_data*.txt）から読み込み直してください。`)}catch(a){console.error(a),n&&(n.textContent=`❌ 削除に失敗しました: ${a.message}`,n.className="text-xs font-bold text-red-700"),alert(`成績データの全削除に失敗しました: ${a.message}`)}finally{Q()}}async function Tl(){const e=document.getElementById("backup-extract-msg");if(!Xe)return alert("先に scorer_data*.txt または scorer_game*.txt を選択してください。");ee("バックアップデータから成績・詳細分析データをDBへ一括インポート中...");try{const{players:t,games:n,gameDetails:a,batterStats:s,pitcherStats:r}=Xe,{idMap:o,remappedCount:d,collisionReassignedCount:i}=Pi(n),l=new Map;n.forEach(v=>{const E=o.get(v.id)??v.id;l.set(E,{...v,id:E})});const c=Array.from(l.values()),u=v=>{const E=new Map;return v.forEach(k=>{const $=o.get(k.game_id)??k.game_id;E.set(`${k.player_id}_${$}`,{...k,game_id:$})}),Array.from(E.values())},p=u(s),f=u(r),b=new Map;a.forEach(v=>{const E=o.get(v.gid)??v.gid;b.set(E,{...v,gid:E})});const y=Array.from(b.values());t.length>0&&await hn("players",t,200),c.length>0&&await hn("games",c,100),p.length>0&&await hn("batter_stats",p,200,{onConflict:"player_id, game_id"}),f.length>0&&await hn("pitcher_stats",f,200,{onConflict:"player_id, game_id"});const g=y.map(v=>({key:`SCORER_GAME_DETAIL_${v.gid}`,data:v}));g.length>0&&await hn("master_data",g,15,{onConflict:"key"});const m=[];d>0&&m.push(`既存試合統合: ${d}件`),i>0&&m.push(`別試合ID衝突を新規採番で保護: ${i}件`);const h=m.length>0?` (${m.join(" / ")})`:"";await xe("IMPORT_BACKUP",`Scorerデータ一括インポート: 試合=${c.length}件, 詳細ログ=${g.length}件, 打者=${p.length}件, 投手=${f.length}件${h}`),e&&(e.textContent=`DBインポート完了: 試合 ${c.length}件 / 詳細プレイ ${g.length}件 / 打者成績 ${p.length}件 / 投手成績 ${f.length}件を保存しました${h}（「詳細分析」タブから即座に参照できます）。`,e.className="mt-3 text-sm font-bold text-green-600",e.classList.remove("hidden")),qt=[],await fs()}catch(t){console.error(t),e&&(e.textContent=`DBインポートエラー: ${t.message}`,e.className="mt-3 text-sm font-bold text-red-600",e.classList.remove("hidden"))}finally{Q()}}function sr(e,t,n){const a=new Blob([e],{type:t}),s=document.createElement("a");s.href=URL.createObjectURL(a),s.download=n,s.click(),URL.revokeObjectURL(s.href)}function Wo(e){if(!Xe)return alert("先に scorer_data*.txt ファイルを選択してください。");const t=e==="batter"?Xe.rawBRows:Xe.rawPRows;if(t.length<=1)return alert("このファイルには該当する集計成績レコード（bat/pit配列）が含まれていません。");const n=e==="batter"?"scorer_stats_raw_b.csv":"scorer_stats_raw_p.csv",a="\uFEFF"+t.map(s=>s.map(r=>{const o=r==null?"":String(r);return o.includes(",")||o.includes('"')||o.includes(`
`)?`"${o.replace(/"/g,'""')}"`:o}).join(",")).join(`
`)+`
`;sr(a,"text/csv;charset=utf-8;",n)}function Cl(){var l;if(!At||!Xe)return alert("先に scorer_data*.txt ファイルを選択してください。");const e=parseInt((l=document.getElementById("backup-game-select"))==null?void 0:l.value,10);if(isNaN(e))return alert("抽出する試合を選択してください。");const t=Xe.rawGamesById.get(e);if(!t)return alert("選択された試合データが見つかりません。");const n=Ze(t.cf,{}),a=Ze(t.te,[]),s=Ze(t.pl,[]),r=new Set(a.map(c=>c.id).filter(Boolean)),o=new Set(s.map(c=>c.id).filter(Boolean)),d={kind:"GD",team:Array.isArray(At.team)?At.team.filter(c=>r.has(c.tid??c.id)):[],player:Array.isArray(At.player)?At.player.filter(c=>o.has(c.pid??c.id)):[],game:[t],bat:Array.isArray(At.bat)?At.bat.filter(c=>parseInt(c.gid,10)===e):[],pit:Array.isArray(At.pit)?At.pit.filter(c=>parseInt(c.gid,10)===e):[],fld:Array.isArray(At.fld)?At.fld.filter(c=>parseInt(c.gid,10)===e):[],cat:Array.isArray(At.cat)?At.cat.filter(c=>parseInt(c.gid,10)===e):[]},i=Rt(As(t,n)).replace(/[^0-9]/g,"")||String(e);sr(JSON.stringify(d),"text/plain;charset=utf-8;",`scorer_game${i}.txt`)}function Dl(){var o;if(!Xe)return alert("先にバックアップ／試合ファイルを選択してください。");const e=parseInt((o=document.getElementById("backup-game-select"))==null?void 0:o.value,10);if(isNaN(e))return alert("抽出する試合を選択してください。");const t=Xe.gameDetails.find(d=>d.gid===e);if(!t)return alert("選択された試合データが見つかりません。");const n=Hi(t),a=confirm(`1球ごとの投球カウント（[1]ボール等）もテキストに含めますか？
（「キャンセル」を押すと打席結果・重要イベントのみのすっきりした戦績表を保存します）`),s=uo(n,a),r=(t.date||"").replace(/[^0-9]/g,"")||String(e);sr("\uFEFF"+s,"text/plain;charset=utf-8;",`戦績文字起こし_${r}_${t.tn}_vs_${t.bn}.txt`)}function Nl(){var t;if(!Xe||Xe.gameDetails.length===0)return alert("先にバックアップ／試合ファイルを選択してください。");const e=(t=document.getElementById("backup-game-select"))==null?void 0:t.value;qt=Xe.gameDetails,Bi("detail-analysis"),sa(!0,e?String(e):"all")}function Jo(e){const t=[];return e&1&&t.push("1"),e&2&&t.push("2"),e&4&&t.push("3"),t.length?t.join("･")+"塁":""}function Fi(e){const t=[];return e&1&&t.push("1"),e&2&&t.push("2"),e&4&&t.push("3"),t.length?`◆(${t.join(",")}塁)`:"◇"}function Hi(e){var q,V,U,K,A,j,W,de,re,le,ce,be,oe,Ge,$e,ht,ct,at,yt,st,Qe,Te,je,Ve,te,Y,we;const t=Ze(e==null?void 0:e.cf,{}),n=Ze(e==null?void 0:e.te,[]),a=Ze(e==null?void 0:e.pl,[]),s=Ze(e==null?void 0:e.sc,[[[],[]],[[0,0,0,0],[0,0,0,0]]]),r=new Map;Array.isArray(a)&&a.forEach(O=>{const G=parseInt(O.id??O.pid,10);isNaN(G)||r.set(G,{id:G,name:rs(O),num:String(O.num??O.nu??"")})});const o=O=>r.get(parseInt(O,10))||{id:parseInt(O,10),name:`選手${O}`,num:""},d=Array.isArray(t==null?void 0:t.gteams)?t.gteams:[],i=[[],[]];[0,1].forEach(O=>{const G=d[O];G&&Array.isArray(G.players)&&(i[O]=G.players.filter(Ce=>Ce.ord>=0).sort((Ce,Le)=>Ce.ord-Le.ord).map(Ce=>{const Le=o(Ce.id);return{ord:Ce.ord,pos:Ce.pos,id:Ce.id,name:Le.name,num:Le.num}}))});const l=(e==null?void 0:e.tn)||((q=n[0])==null?void 0:q.disp)||((V=n[0])==null?void 0:V.name)||"先攻",c=(e==null?void 0:e.bn)||((U=n[1])==null?void 0:U.disp)||((K=n[1])==null?void 0:K.name)||"後攻",u=Ye(l),p=Ye(c),f=[0,0];let b=0,y=0,g=0,m=0,h=0,v=0,E={1:null,2:null,3:null},k=[0,0],$=!1,_="1回表";const S=[],x=[],I=[],w=()=>(E[1]?1:0)+(E[2]?2:0)+(E[3]?4:0),B=(O,G)=>i[O].find(Ce=>Ce&&String(Ce.pos)===String(G)),N=(O,G,Ce)=>{const Le=i[O].findIndex(_t=>_t&&_t.ord===G);Le>=0?i[O][Le]=Ce:i[O].push(Ce)};function D(O,G,Ce=null){const Le=[],_t=[];let rt=Ce!=null?String(Ce):null;const Kn=/(J)(\d)([1-4a-g])|([OT])(\d)(\d)|(Th|Tb|Es|Ek|Ec|Ej|Eu)(\d+)|(Cb|Ch|Cf)/g;for(const $t of O.matchAll(Kn))if($t[1]==="J"){const He=parseInt($t[2],10),Ne=$t[3],Be=/[1-4]/.test(Ne)?parseInt(Ne,10):{a:1,b:2,c:3,d:4,e:2,f:3,g:4}[Ne]||1,Kt=He===0?G:E[He],H=Kt?Kt.name:G.name,J=He===0?`打者${H}`:`${He}塁ランナー${H}`;He>0&&He!==Be&&(E[He]=null),Be===4?(k[b]++,Le.push(`${J}生還`)):He!==Be&&(Be>=1&&Be<=3&&(E[Be]=Kt),Le.push(`${J}${Be}塁へ`))}else if($t[4]==="O"||$t[4]==="T"){const He=$t[4],Ne=parseInt($t[5],10),Be=parseInt($t[6],10);if(h++,Ne===0&&Be===0)Le.push(He==="T"?"タッチアウト":"アウト");else{const Kt=Ne===0?G:E[Ne],H=Kt?Kt.name:G.name,J=Ne===0?`打者${H}`:`${Ne}塁ランナー${H}`,se=Be===4?"本塁":Be>0?`${Be}塁`:"";Le.push(`${J}${se}${He==="T"?"タッチアウト":"アウト"}`),Ne>0&&(E[Ne]=null)}}else if($t[7]){const He=$t[7],Be=$t[8].slice(-1),Kt=J=>J==="9"?"その他":xt[J]||"その他",H=rt!=null&&rt!=="9"?rt:Be!=="9"?Be:null;He==="Th"?(Le.push(`${xt[Be]||""}に送球`),rt=Be):He==="Tb"?(Le.push(`${xt[Be]||""}`),rt=Be):He==="Es"?(Le.push(`${xt[Be]||""}に送球エラー`),_t.push({pos:H||void 0,posName:H?Kt(H):"送球エラー"})):He==="Ek"||He==="Ej"?(Le.push(H&&xt[H]?`${xt[H]}エラー`:"エラー"),_t.push({pos:H||void 0,posName:H?Kt(H):"その他"})):He==="Ec"?Le.push(Be!=="9"&&xt[Be]?`${xt[Be]}送球(野選)`:"送球選択(野選)"):He==="Eu"&&Le.push("送球間の進塁")}return{msgs:Le,errDetails:_t}}const P=String((e==null?void 0:e.cd)||"").split("=").filter(Boolean);for(const O of P){let G="",Ce="play",Le=!1,_t=[];const rt=1-b,Kn=b===0?l:c,$t=b===0?u:p,He=b===0?p:u,Ne=i[b][f[b]]||{name:"",num:"",id:null};if(/^I([tb])(\d+)$/.test(O)){const H=O.match(/^I([tb])(\d+)$/);b=H[1]==="t"?0:1;const J=parseInt(H[2],10);y=(J-1)*2+b,_=`${J}回${b===0?"表":"ｳﾗ"}`,h=0,g=0,m=0,v=0,E={1:null,2:null,3:null},$=!1,G=`${_} `,Ce="inning_header"}else if(/^A([tb])(\d+)(?:Lb(\d+))?$/.test(O)){const H=O.match(/^A([tb])(\d+)(?:Lb(\d+))?$/),J=parseInt(H[2],10),se=H[1]==="t"?"表":"ｳﾗ",ae=H[3]?` ${Jo(parseInt(H[3],10))}ランナー残塁`:"";G=`${J}回${se}終了${ae} `,Ce="inning_end",$&&i[b].length>0&&(f[b]=(f[b]+1)%i[b].length,$=!1)}else if(O==="Ah")G="試合終了 ",Ce="game_end";else if(/^(Am|Ag|Ap|Odp|Sc|Sw|Qw|Qx)/.test(O))G="";else if(O==="Nb")i[b].length>0&&(f[b]=(f[b]+1)%i[b].length),g=0,m=0,v=0,$=!1;else if(O==="Na"){g=0,m=0,v=0,$=!1;const H=f[b]+1,J=i[b][f[b]];G=J?`${H}番${J.name}${J.num?"#"+J.num:""}`:`${H}番`,Ce="batter"}else if(/^Iz/.test(O)){const H=i[b].length||9;E[1]=i[b][(f[b]-1+H)%H],E[2]=i[b][(f[b]-2+H)%H],G="タイブレーク (1･2塁ランナー設定) "}else if(/^P([bslf])$/.test(O)||O==="Px"||O==="Pt")v++,Le=!0,O==="Pb"?(g<4&&g++,G=`[${v}]ボール `):O==="Ps"?(m<3&&m++,G=`[${v}]空振りストライク `):O==="Pl"?(m<3&&m++,G=`[${v}]見逃しストライク `):O==="Pf"?(m<2&&m++,G=`[${v}]ファウル `):O==="Pt"?(m<3&&m++,G=`[${v}]ファウルチップ `):(m<3&&m++,G=`[${v}]バント/カット `);else if(O==="Ko")h++,$=!0,G=`[${Math.max(1,v)}]三振アウト `;else if(/^(Bb|Db|Dn|Dk)/.test(O)){const H=O.slice(0,2);H==="Db"&&v++,H!=="Dk"&&($=!0);const J={Bb:"フォアボール",Db:`[${v}]デッドボール`,Dn:"打撃妨害",Dk:"ボーク"}[H],se=D(O.slice(2),Ne,H==="Dn"?"1":null);_t=H==="Dn"?[{pos:"1",posName:xt[1]},...se.errDetails]:se.errDetails,G=[J,...se.msgs].join(" ")+" "}else if(/^E([wp])/.test(O)){const H=O[1]==="w"?"ワイルドピッチ":"パスボール",J=D(O.slice(2),Ne,"1");_t=J.errDetails,G=[H,...J.msgs].join(" ")+" "}else if(O==="Kr")G="";else if(/^K([wpt])/.test(O)){$=!0;const H=O[1],J=H==="t"?"振り逃げ失敗":`振り逃げ (${H==="w"?"暴投":"捕逸"})`,se=D(O.slice(2),Ne,"1");_t=se.errDetails,G=[J,...se.msgs].join(" ")+" "}else if(/^H([1-4])([a-z-])([a-z-])(\d)(.*)/.test(O)){const H=O.match(/^H([1-4])([a-z-])([a-z-])(\d)(.*)/);v++,$=!0;const J=parseInt(H[1],10),se=H[2],ae=H[3],he=H[4],Je=H[5];let Bt=["","ヒット","ツーベース","スリーベース","ホームラン"][J];J===1&&se==="b"&&ae==="i"?Bt="バント内野安打":J===1&&se==="h"&&ae==="i"?Bt="強襲ヒット":J===1&&se==="i"?Bt="内野安打":J===4&&se==="r"&&(Bt="ランニングホームラン");const Co=D(Je,Ne,he);_t=Co.errDetails,G=[`[${v}]${xt[he]||""}${Bt}`,...Co.msgs].join(" ")+" "}else if(/^(Gob|Go|Fob|Fof|Fol|Fo)[-]*(\d)?\d?(.*)/.test(O)){const H=O.match(/^(Gob|Go|Fob|Fof|Fol|Fo)[-]*(\d)?\d?(.*)/);v++,$=!0;const J={Go:"ゴロ",Gob:"バントゴロ",Fo:"フライ",Fol:"ライナー",Fof:"ファウルフライ",Fob:"バントフライ"}[H[1]]||"アウト",se=D(H[3]||"",Ne,H[2]);_t=se.errDetails,G=[`[${v}]${H[2]!==void 0&&xt[H[2]]||""}${J}`,...se.msgs].join(" ")+" "}else if(/^Rq(\d)(\d)/.test(O)){const H=O.match(/^Rq(\d)(\d)/);G=`${H[1]==="1"?"キャッチャー":"ピッチャー"}${{1:"1塁",2:"2塁",4:"3塁"}[H[2]]||"塁"}牽制 `,Le=!0}else if(/^Ru(\d+)/.test(O))G=`${Jo(parseInt(O.slice(2),10))}ランナースタート `,Le=!0;else if(/^(Rs|Rd|Rc|Rf|Rg|Rr|Rz)(.*)/.test(O)){const H=O.slice(0,2),J={Rs:"盗塁",Rd:"ダブルスチール",Rc:"守備無関心",Rf:"盗塁失敗",Rg:"牽制アウト",Rr:"走塁アウト",Rz:""}[H],se=(H==="Rr"||H==="Rg")&&/^[01]$/.test(O[2])?O[2]:"1",ae=D(O.slice(2),Ne,se);_t=ae.errDetails,G=(J?[J,...ae.msgs]:ae.msgs).join(" ")+" "}else if(/^Sh([0-9a-z])#(\d+):/.test(O)){const[,H,J]=O.match(/^Sh([0-9a-z])#(\d+):/),se=parseInt(H,36),ae=o(J),he=i[b].find(Je=>Je&&Je.ord===se);G=`${se+1}番${(he==null?void 0:he.name)||""}に代打${ae.name}${ae.num?"#"+ae.num:""}`,N(b,se,{...he,ord:se,id:parseInt(J,10),name:ae.name,num:ae.num})}else if(/^Sha#(\d+):/.test(O)){const[,H]=O.match(/^Sha#(\d+):/),J=o(H),se=f[b],ae=i[b][se];G=`${se+1}番${(ae==null?void 0:ae.name)||""}に代打${J.name}${J.num?"#"+J.num:""}`,N(b,(ae==null?void 0:ae.ord)??se,{...ae,ord:(ae==null?void 0:ae.ord)??se,id:parseInt(H,10),name:J.name,num:J.num})}else if(/^Sr([0-9a-z])#(\d+):/.test(O)){const[,H,J]=O.match(/^Sr([0-9a-z])#(\d+):/),se=parseInt(H,36),ae=o(J),he=i[b].find(Bt=>Bt&&Bt.ord===se);let Je="";for(const Bt of[1,2,3])((A=E[Bt])==null?void 0:A.id)===(he==null?void 0:he.id)&&(Je=`${Bt}塁ランナー`,E[Bt]={id:parseInt(J,10),name:ae.name,num:ae.num});G=`${Je}${(he==null?void 0:he.name)||""}に代走${ae.name}${ae.num?"#"+ae.num:""}`,N(b,se,{...he,ord:se,id:parseInt(J,10),name:ae.name,num:ae.num})}else if(/^S(ih|ir)(\d)#(\d+):/.test(O)){const[,H,J,se]=O.match(/^S(ih|ir)(\d)#(\d+):/),ae=o(se),he=i[rt].find(Je=>Je&&Je.id===parseInt(se,10));he&&(he.pos=parseInt(J,10)),G=`${H==="ih"?"代打":"代走"}${ae.name}が${xt[J]||""}へ`}else if(/^Sk(\d)(\d)#(\d+):/.test(O)){const[,H,J,se]=O.match(/^Sk(\d)(\d)#(\d+):/),ae=o(se),he=i[rt].find(Je=>Je&&Je.id===parseInt(se,10));he&&(he.pos=parseInt(J,10)),G=`${xt[H]||""}${ae.name}が${xt[J]||""}へ`}else if(/^Skh(\d)#(\d+):/.test(O)){const[,H,J]=O.match(/^Skh(\d)#(\d+):/),se=o(J),ae=i[rt].find(he=>he&&he.id===parseInt(J,10));ae&&(ae.pos=parseInt(H,10)),G=`${se.name}が${xt[H]||""}へ`}else if(/^Sd([0-9a-z])(\d)#(\d+):/.test(O)){const[,H,J,se]=O.match(/^Sd([0-9a-z])(\d)#(\d+):/),ae=parseInt(H,36),he=o(se),Je=i[rt].find(Bt=>Bt&&Bt.ord===ae);G=`${ae+1}番${(Je==null?void 0:Je.name)||""}に代わり${he.name}が${xt[J]||""}へ`,N(rt,ae,{...Je,ord:ae,pos:parseInt(J,10),id:parseInt(se,10),name:he.name,num:he.num})}else if(/^Sda(\d)#(\d+):/.test(O)){const[,H,J]=O.match(/^Sda(\d)#(\d+):/),se=o(J),ae=10,he=i[rt].find(Je=>Je&&Je.ord===ae);G=`${ae+1}番${(he==null?void 0:he.name)||""}に代わり${se.name}が${xt[H]||""}へ`,N(rt,ae,{...he,ord:ae,pos:parseInt(H,10),id:parseInt(J,10),name:se.name,num:se.num})}else if(/^W/.test(O)){if(Le=!0,O==="Wtf")G=`${Kn}：チーム初安打 `;else if(/^Wtc(\d+)/.test(O))G=`${Kn}：チーム${O.slice(3)}者連続安打 `;else if(/^Whm(\d+)/.test(O))G=`バッター${Ne.name}：${O.slice(3)}安打 `;else if(/^Wh(\d+)/.test(O))G=`バッター${Ne.name}：猛打賞 `;else if(/^Wkb(\d+)/.test(O))G=`バッター${Ne.name}：三振${O.slice(3)}個目 `;else if(/^Wkc(\d+)/.test(O)){const H=B(rt,"0");G=`ピッチャー${(H==null?void 0:H.name)||""}：${O.slice(3)}者連続三振 `}}_t.forEach(H=>{const J=H.pos!==void 0?B(rt,H.pos):null;I.push({inning:_,posName:H.posName,fielderName:(J==null?void 0:J.name)||"",play:G.trim(),isHomeFielding:He})});const Be=w();S.push({inn:y,ball:g,strk:m,out:h,rnr:Be,trun:k[0],brun:k[1],isHomeBatting:$t,isHomeFielding:He,currentBatterName:Ne.name,codes:[{cd:O,pli:{sPlay:G}}]});const Kt=G.trim();Kt&&x.push({type:Ce,cd:O,inningLabel:_,half:b===0?"top":"bot",isHomeBatting:$t,text:Kt,scoreTop:k[0],scoreBot:k[1],topTeam:l,botTeam:c,ball:g,strk:m,out:h,rnr:Be,basesText:Fi(Be),isPitchOnly:Le})}const F=Array.isArray((j=s==null?void 0:s[0])==null?void 0:j[0])?s[0][0]:[],T=Array.isArray((W=s==null?void 0:s[0])==null?void 0:W[1])?s[0][1]:[];let L=7;for(let O=Math.max(F.length,T.length)-1;O>=0;O--)if(F[O]!==void 0&&F[O]!==-1||T[O]!==void 0&&T[O]!==-1){L=Math.max(7,O+1);break}const R=O=>O==null||O===-1?"":O===300?"x":O>=200?`${O-200}x`:String(O);return{meta:{gid:e==null?void 0:e.gid,date:(e==null?void 0:e.date)||"",title:(e==null?void 0:e.tt)||(t==null?void 0:t.title)||"",stadium:(e==null?void 0:e.pa)||(t==null?void 0:t.stadi)||"",start:(t==null?void 0:t.start)||"",end:(t==null?void 0:t.end)||"",weather:(t==null?void 0:t.weath)||"",topTeam:l,botTeam:c,isHomeTop:u,isHomeBot:p,homeTid:u&&!p?((de=n[0])==null?void 0:de.id)??((re=d[0])==null?void 0:re.id)??null:p&&!u?((le=n[1])==null?void 0:le.id)??((ce=d[1])==null?void 0:ce.id)??null:null,ti:(e==null?void 0:e.ti)||"",bi:(e==null?void 0:e.bi)||"",maxInnings:L,topInnings:Array.from({length:L},(O,G)=>R(F[G])),botInnings:Array.from({length:L},(O,G)=>R(T[G])),topSum:{r:((oe=(be=s==null?void 0:s[1])==null?void 0:be[0])==null?void 0:oe[0])??k[0],h:(($e=(Ge=s==null?void 0:s[1])==null?void 0:Ge[0])==null?void 0:$e[1])??0,b:((ct=(ht=s==null?void 0:s[1])==null?void 0:ht[0])==null?void 0:ct[2])??0,e:((yt=(at=s==null?void 0:s[1])==null?void 0:at[0])==null?void 0:yt[3])??0},botSum:{r:((Qe=(st=s==null?void 0:s[1])==null?void 0:st[1])==null?void 0:Qe[0])??k[1],h:((je=(Te=s==null?void 0:s[1])==null?void 0:Te[1])==null?void 0:je[1])??0,b:((te=(Ve=s==null?void 0:s[1])==null?void 0:Ve[1])==null?void 0:te[2])??0,e:((we=(Y=s==null?void 0:s[1])==null?void 0:Y[1])==null?void 0:we[3])??0}},timeline:x,pcl:S,errorEvents:I,fld:(e==null?void 0:e.fld)||[],playerMap:r}}function uo(e,t=!1,n="all"){const{meta:a,timeline:s}=e,r=[];r.push("=================================================="),r.push(`試合戦績文字起こし: ${a.topTeam} vs ${a.botTeam}`),r.push(`日時: ${a.date||"不明"}${a.start?` (${a.start}〜${a.end||""})`:""} / 球場: ${a.stadium||"不明"} / 大会: ${a.title||"記録"}`),r.push("=================================================="),r.push("");const o=Array.from({length:a.maxInnings},(i,l)=>String(l+1));r.push(["チーム",...o,"R","H","B","E"].join(" | ")),r.push([a.topTeam,...a.topInnings.map(i=>i||"-"),a.topSum.r,a.topSum.h,a.topSum.b,a.topSum.e].join(" | ")),r.push([a.botTeam,...a.botInnings.map(i=>i||"-"),a.botSum.r,a.botSum.h,a.botSum.b,a.botSum.e].join(" | ")),a.ti&&r.push(a.ti),a.bi&&r.push(a.bi),r.push("");const d=(i,l)=>{const c=Math.max(0,Math.min(l,i||0));return"●".repeat(c)+"○".repeat(l-c)};return s.forEach(i=>{if(!(n!=="all"&&i.inningLabel!==n)&&!(!t&&i.isPitchOnly))if(i.type==="inning_header")r.push(`
--- ${i.text} ---`);else if(i.type==="batter")r.push(`■ ${i.text}`);else if(i.type==="inning_end"||i.type==="game_end")r.push(`  ▶ ${i.text} (${a.topTeam} ${i.scoreTop}-${i.scoreBot} ${a.botTeam})`);else{const l=t?`[B:${d(i.ball,4)} S:${d(i.strk,3)} O:${d(i.out,3)}]`:`[O:${d(i.out,3)}]`,c=`${a.topTeam} ${i.scoreTop}-${i.scoreBot} ${a.botTeam} ${l} ${i.basesText}`;r.push(`  ${i.text}`),r.push(`    ${c}`)}}),r.join(`
`)}function Ml(){const e=qt.length>0?qt:Pt;if(qt.length>0)return e;const t=new Set((Wt||[]).map(s=>String(s.id))),n=new Set((nn.games||[]).map(s=>String(s.id))),a=new Set((nn.games||[]).map(s=>`${Rt(s.date)}_${(s.team_first||"").trim()}_${(s.team_second||"").trim()}`));return n.size===0&&Wt.length>0?[]:e.filter(s=>{if(Wt.length===0)return!0;const r=s.gid!==void 0&&s.gid!==null?String(s.gid):"";if(r&&t.has(r))return n.has(r);const o=`${Rt(s.date)}_${(s.tn||"").trim()}_${(s.bn||"").trim()}`;return a.has(o)})}function sa(e=!0,t=null){const n=document.getElementById("detail-db-status-badge"),a=document.getElementById("btn-detail-exit-preview"),s=document.getElementById("detail-empty-notice"),r=document.getElementById("detail-scope-select"),o=document.getElementById("detail-games-quicklist"),d=document.getElementById("detail-jump-transcript-bar"),i=document.getElementById("detail-team-overview"),l=document.getElementById("detail-analysis-dashboard"),c=document.getElementById("detail-transcript-panel");if(!r)return;const u=Ml(),p=qt.length>0;if(n&&(n.textContent=p?`一時プレビュー表示中 (${u.length}試合)`:`DB保存詳細データ: 全${Pt.length}試合（フィルタ一致: ${u.length}試合 / 集計対象: ${(nn.games||[]).length}試合）`),a==null||a.classList.toggle("hidden",!p),u.length===0){s==null||s.classList.remove("hidden"),o==null||o.classList.add("hidden"),d==null||d.classList.add("hidden"),i==null||i.classList.add("hidden"),l==null||l.classList.add("hidden"),c==null||c.classList.add("hidden"),r.innerHTML='<option value="">表示できる詳細データがありません</option>';return}s==null||s.classList.add("hidden");const f=t||(e?r.value:"all")||"all",b=[`<option value="all">📊 フィルタ一致 全試合合算 (${u.length}試合) ※選手打撃・打球方向・エラー傾向</option>`,...u.map(h=>{const v=aa(h);return`<option value="${h.gid}">📋 ${X(h.date||"日付不明")} | ${X(h.tn)} ${X(v)} ${X(h.bn)} (${X(h.tt||"試合")})</option>`})].join("");r.innerHTML=b,f==="all"||u.some(h=>String(h.gid)===String(f))?r.value=f:r.value="all";const y=r.value,m=(y==="all"?u:u.filter(h=>String(h.gid)===String(y))).map(h=>Hi(h));y!=="all"&&m.length===1?(Rn=m[0],Qn="all",mo(),c==null||c.classList.remove("hidden"),d==null||d.classList.remove("hidden"),o==null||o.classList.add("hidden")):(Rn=null,c==null||c.classList.add("hidden"),d==null||d.classList.add("hidden"),o&&(o.innerHTML=`
                <div class="text-xs font-bold text-gray-700 mb-2">📝 試合ごとのスコアボード＆戦績文字起こしを見る（クリックで切り替え）:</div>
                <div class="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto">
                    ${u.map(h=>{const v=aa(h);return`<button type="button" data-quick-gid="${h.gid}" class="text-xs px-2.5 py-1 rounded-lg border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100 text-indigo-900 font-semibold transition-colors">${X(h.date||"")} ${X(h.tn)} ${X(v)} ${X(h.bn)}</button>`}).join("")}
                </div>
            `,o.classList.remove("hidden"),o.querySelectorAll("button[data-quick-gid]").forEach(h=>{h.addEventListener("click",()=>{var v;sa(!0,h.dataset.quickGid),(v=document.getElementById("detail-transcript-panel"))==null||v.scrollIntoView({behavior:"smooth",block:"start"})})}))),Ct=qi(m),i==null||i.classList.remove("hidden"),l==null||l.classList.remove("hidden"),Hl(Ct),ji()}function mo(){const e=Rn;if(!e)return;const{meta:t,timeline:n}=e;document.getElementById("detail-transcript-title").textContent=`📋 ${t.topTeam} ${t.topSum.r} - ${t.botSum.r} ${t.botTeam}`,document.getElementById("detail-transcript-meta").textContent=`${t.date||""}${t.start?` (${t.start}〜${t.end||""})`:""} | ${t.title||"記録"} | 球場: ${t.stadium||"不明"}${t.weather?` | 天候: ${t.weather}`:""}`;const a=document.getElementById("detail-scoreboard-table");if(a){const u=Array.from({length:t.maxInnings},(b,y)=>`<th class="p-1.5 border bg-gray-100 w-7">${y+1}</th>`).join(""),p=t.topInnings.map(b=>`<td class="p-1.5 border">${X(b)}</td>`).join(""),f=t.botInnings.map(b=>`<td class="p-1.5 border">${X(b)}</td>`).join("");a.innerHTML=`
            <thead>
                <tr>
                    <th class="p-1.5 border bg-gray-100 text-left min-w-[112px] dash-sticky-col">チーム</th>
                    ${u}
                    <th class="p-1.5 border bg-gray-200 font-black w-8">R</th>
                    <th class="p-1.5 border bg-gray-200 font-bold w-8">H</th>
                    <th class="p-1.5 border bg-gray-200 font-bold w-8">B</th>
                    <th class="p-1.5 border bg-gray-200 font-bold w-8">E</th>
                </tr>
            </thead>
            <tbody>
                <tr class="${t.isHomeTop?"bg-purple-50 font-bold":"bg-white"}">
                    <td class="p-1.5 border text-left dash-sticky-col ${t.isHomeTop?"bg-purple-50 text-purple-800 font-black":"bg-white text-green-800 font-bold"}">${X(t.topTeam)}</td>
                    ${p}
                    <td class="p-1.5 border font-black bg-gray-50">${t.topSum.r}</td>
                    <td class="p-1.5 border bg-gray-50">${t.topSum.h}</td>
                    <td class="p-1.5 border bg-gray-50">${t.topSum.b}</td>
                    <td class="p-1.5 border bg-gray-50">${t.topSum.e}</td>
                </tr>
                <tr class="${t.isHomeBot?"bg-purple-50 font-bold":"bg-white"}">
                    <td class="p-1.5 border text-left dash-sticky-col ${t.isHomeBot?"bg-purple-50 text-purple-800 font-black":"bg-white text-green-800 font-bold"}">${X(t.botTeam)}</td>
                    ${f}
                    <td class="p-1.5 border font-black bg-gray-50">${t.botSum.r}</td>
                    <td class="p-1.5 border bg-gray-50">${t.botSum.h}</td>
                    <td class="p-1.5 border bg-gray-50">${t.botSum.b}</td>
                    <td class="p-1.5 border bg-gray-50">${t.botSum.e}</td>
                </tr>
            </tbody>
        `}const s=document.getElementById("detail-battery-hr-info");if(s){const u=[];t.ti&&u.push(`<div>${X(t.ti)}</div>`),t.bi&&u.push(`<div>${X(t.bi)}</div>`),s.innerHTML=u.join(""),s.classList.toggle("hidden",u.length===0)}const r=document.getElementById("detail-transcript-half-tabs");if(r){const u=[];n.forEach(f=>{f.type==="inning_header"&&!u.includes(f.inningLabel)&&u.push(f.inningLabel)});const p=(f,b)=>{const y=Qn===f;return`<button type="button" data-half-filter="${X(f)}" class="px-2.5 py-1 rounded-full text-xs font-bold border transition-colors shrink-0 whitespace-nowrap ${y?"bg-emerald-700 text-white border-emerald-700":"bg-white text-gray-700 border-gray-300 hover:bg-gray-100"}">${X(b)}</button>`};r.innerHTML=p("all","全体")+u.map(f=>p(f,f)).join(""),r.querySelectorAll("button[data-half-filter]").forEach(f=>{f.addEventListener("click",()=>{Qn=f.dataset.halfFilter,mo()})})}const o=document.getElementById("detail-transcript-timeline");if(!o)return;const d=n.filter(u=>!(Qn!=="all"&&u.inningLabel!==Qn||!ss&&u.isPitchOnly)),i=u=>{const p=u&1?"#f59e0b":"#ffffff",f=u&2?"#f59e0b":"#ffffff",b=u&4?"#f59e0b":"#ffffff";return`<svg viewBox="0 0 36 24" class="w-8 h-5 inline-block align-middle shrink-0" aria-label="${X(Fi(u))}">
            <polygon points="18,2 23,7 18,12 13,7" fill="${f}" stroke="#9ca3af" stroke-width="1.2"/>
            <polygon points="25,9 30,14 25,19 20,14" fill="${p}" stroke="#9ca3af" stroke-width="1.2"/>
            <polygon points="11,9 16,14 11,19 6,14" fill="${b}" stroke="#9ca3af" stroke-width="1.2"/>
        </svg>`},l=(u,p,f,b,y)=>{const g=Math.max(0,Math.min(b,f||0)),m=Array.from({length:b},(h,v)=>`<span class="inline-block w-2.5 h-2.5 rounded-full border ${v<g?y:"bg-white border-gray-300"}"></span>`).join("");return`<span class="inline-flex items-center gap-0.5 shrink-0" data-count-type="${u}"><span class="inline-block w-2.5 text-center font-black text-[11px] leading-none mr-0.5 ${p}">${u}</span>${m}</span>`},c=u=>{if(!ss)return`<span class="inline-flex items-center shrink-0" title="O:${u.out||0}">${l("O","text-red-600",u.out,3,"bg-red-500 border-red-600")}</span>`;const p=Math.max(0,Math.min(4,u.ball||0)),f=Math.max(0,Math.min(3,u.strk||0)),b=Math.max(0,Math.min(3,u.out||0));return`<span class="inline-flex items-center gap-x-2 shrink-0" title="B:${p} S:${f} O:${b}">${l("B","text-green-700",p,4,"bg-green-500 border-green-600")}${l("S","text-amber-600",f,3,"bg-amber-400 border-amber-500")}${l("O","text-red-600",b,3,"bg-red-500 border-red-600")}</span>`};o.innerHTML=d.map(u=>u.type==="inning_header"?`<div class="bg-amber-50 border border-amber-200 text-amber-950 font-black px-3 py-1.5 rounded text-sm mt-2">${X(u.text)}</div>`:u.type==="batter"?`<div class="bg-emerald-900 text-white font-bold px-3 py-1.5 rounded text-xs tracking-wide">${X(u.text)}</div>`:u.type==="inning_end"||u.type==="game_end"?`<div class="bg-gray-200 text-gray-800 font-bold px-3 py-1 rounded text-xs flex justify-between items-center">
                <span>${X(u.text)}</span>
                <span class="text-[11px] text-gray-600">${X(u.topTeam)} ${u.scoreTop}-${u.scoreBot} ${X(u.botTeam)}</span>
            </div>`:`<div class="border px-3 py-2 rounded shadow-2xs ${u.isPitchOnly?"bg-gray-50 border-gray-200 text-gray-600":"bg-white border-emerald-200 text-emerald-950"}">
            <div class="text-xs font-bold">${X(u.text)}</div>
            <div class="text-[11px] text-gray-600 mt-1 flex flex-wrap items-center justify-between gap-2">
                <span>${X(u.topTeam)} <strong class="text-gray-900">${u.scoreTop}-${u.scoreBot}</strong> ${X(u.botTeam)}</span>
                <span class="ml-auto flex flex-wrap items-center justify-end gap-2 shrink-0">${c(u)}<span class="inline-flex items-center gap-1 w-[104px] shrink-0" data-runner-slot="fixed">${i(u.rnr)}<span class="text-[10px] text-gray-500 whitespace-nowrap">${X(u.basesText)}</span></span></span>
            </div>
        </div>`).join("")}async function Pl(){if(!Rn)return;const e=uo(Rn,ss,Qn);try{await navigator.clipboard.writeText(e),alert("試合経過のテキストをクリップボードにコピーしました。")}catch{alert("クリップボードへのコピーに失敗しました。ダウンロードボタンをご利用ください。")}}function Rl(){if(!Rn)return;const{meta:e}=Rn,t=uo(Rn,ss,Qn),n=(e.date||"").replace(/[^0-9]/g,"")||String(e.gid||"game");sr("\uFEFF"+t,"text/plain;charset=utf-8;",`戦績文字起こし_${n}_${e.topTeam}_vs_${e.botTeam}.txt`)}function Ol(){const e=document.getElementById("detail-analysis-file");if(!e||!e.files||e.files.length===0)return alert("ファイルを選択してください。");const t=e.files[0],n=new FileReader;n.onload=function(a){var s;try{const r=String(a.target.result||"").replace(/^\uFEFF/,""),o=JSON.parse(r);if(Array.isArray(o.game)?o.game.length>0:!!(o.game||o.cd&&o.cf)){qt=Mi(o).gameDetails,sa(!1,qt.length===1?String(qt[0].gid):"all");return}const i=Fl(o);if(!i)return alert("詳細データのパースに失敗しました (game配列またはsysdata23が見つかりません)。");Ct=i,(s=document.getElementById("detail-analysis-dashboard"))==null||s.classList.remove("hidden"),ji()}catch(r){console.error(r),alert("JSONデータのパースに失敗しました。ファイル形式を確認してください。")}},n.readAsText(t)}function qi(e){const t={innings:{},batters:{},batterDisplayNames:{},steals:{},errors:{byInning:{},byPosition:{},byPlayer:{}},counts:{}},n=r=>{const o=String(r).match(/^(\d+回)/),d=o?o[1]:r;return t.innings[d]||(t.innings[d]={ourRuns:0,oppRuns:0,outs:{strikeout:0,groundout:0,flyout:0,other:0}}),t.innings[d]},a=r=>{const o=en(r);return o?(t.batters[o]||(t.batterDisplayNames[o]=r,t.batters[o]={pa:0,ab:0,hits:0,strikeout:0,walk:0,groundout:0,flyout:0,otherout:0,rbi:0,chances:{pa:0,hits:0,rbi:0},directions:{left:0,center:0,right:0,inner:0,other:0},counts:{}}),t.batters[o]):null},s=r=>[2,3,4,5,6,7].includes(r);return e.forEach(r=>{var E,k;const{meta:o,pcl:d,errorEvents:i,fld:l,playerMap:c}=r,u=o.isHomeTop&&!o.isHomeBot||!o.isHomeTop&&o.isHomeBot;if(e.length>1){const $=(o.topTeam||"").trim(),_=(o.botTeam||"").trim();if($==="ありんこ"||$==="アントス"||_==="ありんこ"||_==="アントス"||o.isHomeTop&&o.isHomeBot||(o.title||"").includes("紅白"))return}for(let $=0;$<o.maxInnings;$++){const _=o.topInnings[$],S=o.botInnings[$];if(!_&&!S)continue;const x=n(`${$+1}回`),I=_&&_!=="x"&&parseInt(_,10)||0,w=S&&S!=="x"&&parseInt(S,10)||0;o.isHomeTop?(x.ourRuns+=I,x.oppRuns+=w):o.isHomeBot?(x.ourRuns+=w,x.oppRuns+=I):x.ourRuns+=I+w}const p=new Map;let f=0;i.forEach($=>{if(u&&!$.isHomeFielding)return;f++,t.errors.byInning[$.inning]=(t.errors.byInning[$.inning]||0)+1;const _=$.posName||"その他";if(t.errors.byPosition[_]=(t.errors.byPosition[_]||0)+1,$.fielderName){const S=en($.fielderName);p.set(S,(p.get(S)||0)+1),t.errors.byPlayer[S]||(t.errors.byPlayer[S]=[]),t.errors.byPlayer[S].push({inning:`${o.date?o.date+" ":""}${$.inning}`,play:`[${_}] ${$.play}`})}});const b=o.isHomeTop?((E=o.topSum)==null?void 0:E.e)||0:o.isHomeBot&&((k=o.botSum)==null?void 0:k.e)||0;if(Array.isArray(l)&&(f===0||b>0&&f<b)){const $=new Map;l.forEach(_=>{var N,D;if(o.homeTid!=null&&_.tid!=null&&String(_.tid)!==String(o.homeTid))return;const S=Array.isArray(_.st)&&parseInt(_.st[4],10)||0;if(S<=0)return;const x=((N=c.get(parseInt(_.pid,10)))==null?void 0:N.name)||((D=wt.find(P=>P.id==_.pid))==null?void 0:D.name);if(!x)return;const I=en(x),w=Ni[_.st[0]]||"守備";$.has(I)||$.set(I,{total:0,items:[]});const B=$.get(I);B.total+=S,B.items.push({posLabel:w,cnt:S})}),$.forEach((_,S)=>{let x=_.total-(p.get(S)||0);x<=0||(t.errors.byPlayer[S]||(t.errors.byPlayer[S]=[]),_.items.forEach(({posLabel:I,cnt:w})=>{const B=Math.min(x,w);for(let N=0;N<B;N++)t.errors.byPosition[I]=(t.errors.byPosition[I]||0)+1,t.errors.byInning.記録集計=(t.errors.byInning.記録集計||0)+1,t.errors.byPlayer[S].push({inning:o.date||"試合内",play:`記録失策 (${I})`});x-=B}))})}let y="1回表",g=null,m=null,h=0,v=0;d.forEach($=>{const _=$.rnr,S=!u||$.isHomeBatting;($.codes||[]).forEach(x=>{var P;const I=x.cd||"",w=(((P=x.pli)==null?void 0:P.sPlay)||"").trim();if(!w){h=$.ball,v=$.strk;return}const B=w.match(/^(\d+回(?:表|ｳﾗ|裏))/);B&&(y=B[1]);const N=w.match(/^\d+番(.+?)(?:#\d+)?$/);if(N){S?(g=N[1].trim(),m=a(g),m&&(m.pa++,s(_)&&m.chances.pa++)):(g=null,m=null),h=0,v=0;return}const D=w.match(/^\d+番.+?に代打(.+?)(?:#\d+)?$/);if(D&&S&&(g=D[1].trim(),m=a(g)),S&&(I.startsWith("Rs")||I.startsWith("Rf")||I.startsWith("Rd")||w.includes("盗塁"))){const F=w.match(/(?:ランナー|打者)([^0-9\s]+(?:\s[^0-9\s]+)?)(?:\d+塁|本塁|$)/);if(F){const T=en(F[1]);T&&T!=="打者"&&(t.steals[T]||(t.steals[T]={attempts:0,success:0,fail:0}),t.steals[T].attempts++,w.includes("失敗")||w.includes("アウト")?t.steals[T].fail++:t.steals[T].success++)}}if(S&&m){const F=w.match(/生還/g);if(F&&!I.startsWith("Ew")&&!I.startsWith("Ep")&&!I.startsWith("Dk")&&!I.startsWith("Rs")&&(m.rbi+=F.length,s(_)&&(m.chances.rbi+=F.length)),/^(H[1-4]|Go|Gob|Fo|Fob|Fof|Fol|Ko|Bb|Db|K[wpt])/.test(I)){const R=`${Math.min(3,h)}-${Math.min(2,v)}`;t.counts[R]||(t.counts[R]={pa:0,hits:0}),t.counts[R].pa++,/^H[1-4]/.test(I)&&t.counts[R].hits++,m.counts[R]||(m.counts[R]={pa:0,hits:0}),m.counts[R].pa++,/^H[1-4]/.test(I)&&m.counts[R].hits++}const L=n(y);/^H[1-4]/.test(I)?(m.hits++,m.ab++,s(_)&&m.chances.hits++,w.includes("レフト")?m.directions.left++:w.includes("センター")?m.directions.center++:w.includes("ライト")?m.directions.right++:w.includes("内野")||/ピッチャー|キャッチャー|ファースト|セカンド|サード|ショート/.test(w)?m.directions.inner++:m.directions.other++):/^(Bb|Db)/.test(I)?m.walk++:I==="Ko"||/^K[wpt]/.test(I)?(m.strikeout++,m.ab++,L.outs.strikeout++):/^Gob?/.test(I)?(I.includes("Cb")||m.ab++,m.groundout++,L.outs.groundout++,w.includes("サード")||w.includes("ショート")?m.directions.left++:w.includes("セカンド")||w.includes("ファースト")?m.directions.right++:m.directions.inner++):/^Fo/.test(I)&&(m.flyout++,I.includes("Cf")||m.ab++,L.outs.flyout++,w.includes("レフト")?m.directions.left++:w.includes("センター")?m.directions.center++:w.includes("ライト")?m.directions.right++:m.directions.inner++)}h=$.ball,v=$.strk})})}),t}function Fl(e){const t=e!=null&&e.sys?e.sys.find(a=>a.ke==="sysdata23"):null;if(!t||!t.va)return null;const n=Ze(t.va,null);return!n||!Array.isArray(n.pcl)?null:qi([{meta:{date:"",isHomeTop:!1,isHomeBot:!1,maxInnings:0,topInnings:[],botInnings:[]},pcl:n.pcl,errorEvents:[],fld:[],playerMap:new Map}])}async function Hl(e){if(!e)return;await bs();const t=Object.keys(e.innings).sort((o,d)=>(parseInt(o,10)||99)-(parseInt(d,10)||99)),n=t.map(o=>e.innings[o].ourRuns),a=t.map(o=>e.innings[o].oppRuns);Yt.innings&&Yt.innings.destroy();const s=document.getElementById("chart-detail-innings");s&&(Yt.innings=new window.Chart(s.getContext("2d"),{type:"bar",data:{labels:t,datasets:[{label:"自チーム得点",data:n,backgroundColor:"rgba(16, 185, 129, 0.75)"},{label:"失点",data:a,backgroundColor:"rgba(239, 68, 68, 0.75)"}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"top",labels:{boxWidth:10,padding:8,font:{size:10}}}},scales:{x:{ticks:{font:{size:10}}},y:{beginAtZero:!0,ticks:{stepSize:1,font:{size:10}}}}}}));const r=document.getElementById("detail-team-errors-summary");if(r){const o=Object.entries(e.errors.byPosition).sort((c,u)=>u[1]-c[1]),d=c=>{const u=String(c).match(/^(\d+)回(表|ｳﾗ|裏)?/);return u?parseInt(u[1],10)*10+(u[2]==="表"?0:1):9999},i=Object.entries(e.errors.byInning).sort((c,u)=>d(c[0])-d(u[0])||c[0].localeCompare(u[0])),l=o.reduce((c,[,u])=>c+u,0);o.length===0?r.innerHTML='<div class="text-gray-400 text-center py-6">対象試合で記録されたエラーはありません</div>':r.innerHTML=`
                <div class="flex items-center justify-between text-[11px] font-bold text-yellow-900 bg-yellow-100/70 border border-yellow-200 rounded px-2.5 py-1 mb-2">
                    <span>総記録エラー数</span>
                    <span class="text-sm font-black">${l} 件</span>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3">
                    ${o.map(([c,u])=>`
                        <div class="bg-yellow-50 border border-yellow-200 rounded p-2 text-center">
                            <div class="text-[11px] font-bold text-yellow-800">${X(c)}</div>
                            <div class="text-lg font-black text-yellow-700">${u} 件</div>
                        </div>
                    `).join("")}
                </div>
                <div class="text-[11px] text-gray-600 border-t pt-2">
                    <strong>発生イニング別:</strong> ${i.map(([c,u])=>`${X(c)}(${u})`).join(" / ")}
                </div>
            `}}function ji(){if(!Ct)return;const e=document.getElementById("detail-player-select");if(!e)return;const t=wt.map(o=>en(o.name)),n=Object.keys(Ct.batters),a=n.filter(o=>t.length===0?!0:t.some(d=>d&&(o.includes(d)||d.includes(o)))),s=(a.length>0?a:n).sort((o,d)=>(Ct.batterDisplayNames[o]||o).localeCompare(Ct.batterDisplayNames[d]||d));if(s.length===0){e.innerHTML='<option value="">該当する選手がいません</option>';return}const r=e.value;e.innerHTML=s.map(o=>`<option value="${X(o)}">${X(Ct.batterDisplayNames[o]||o)}</option>`).join(""),r&&s.includes(r)&&(e.value=r),e.onchange=function(o){Ko(o.target.value)},Ko(e.value||s[0])}async function Ko(e){if(!Ct||!e)return;await bs();const t=en(e),n=Ct.batters[t]||Ct.batters[e]||{pa:0,ab:0,hits:0,strikeout:0,walk:0,groundout:0,flyout:0,otherout:0,rbi:0,chances:{pa:0,hits:0},directions:{left:0,center:0,right:0,inner:0,other:0},counts:{}};document.getElementById("stat-p-hits").textContent=n.hits,document.getElementById("stat-p-strikeouts").textContent=n.strikeout,document.getElementById("stat-p-groundouts").textContent=n.groundout,document.getElementById("stat-p-flyouts").textContent=n.flyout,document.getElementById("stat-p-walks").textContent=n.walk||0,document.getElementById("stat-p-others").textContent=n.otherout;const a=n.ab||Math.max(0,n.pa-(n.walk||0)),s=a>0?n.hits/a:0;document.getElementById("stat-p-avg").textContent=s.toFixed(3).replace(/^0/,""),Yt.playerBattingResult&&Yt.playerBattingResult.destroy();const r=document.getElementById("chart-detail-player-batting-result").getContext("2d");Yt.playerBattingResult=new window.Chart(r,{type:"doughnut",data:{labels:["安打","三振","ゴロ","フライ","四死球","他"],datasets:[{data:[n.hits,n.strikeout,n.groundout,n.flyout,n.walk||0,n.otherout],backgroundColor:["#10B981","#EF4444","#FBBF24","#3B82F6","#6366F1","#9CA3AF"]}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1}}}}),Yt.playerDirection&&Yt.playerDirection.destroy();const o=[n.directions.left,n.directions.center,n.directions.right,n.directions.inner,n.directions.other],d=document.getElementById("chart-detail-player-direction").getContext("2d");Yt.playerDirection=new window.Chart(d,{type:"doughnut",data:{labels:["レフト","センター","ライト","内野・投捕","その他"],datasets:[{data:o,backgroundColor:["#EC4899","#3B82F6","#14B8A6","#F59E0B","#8B5CF6"]}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"bottom",labels:{boxWidth:10,padding:8,font:{size:10}}}}}});const i=n.chances.pa,l=n.chances.hits,c=i>0?l/i:0;document.getElementById("stat-p-chance-avg").textContent=c.toFixed(3).replace(/^0/,""),document.getElementById("stat-p-chance-detail").textContent=`${i}打席 ${l}安打`,document.getElementById("stat-p-rbi").textContent=n.rbi;let u=Ct.steals[t]||{attempts:0,success:0};if(u.attempts===0){const E=Object.keys(Ct.steals).find(k=>t.includes(k)||k.includes(t));E&&(u=Ct.steals[E])}const p=u.attempts>0?u.success/u.attempts*100:0;document.getElementById("stat-p-steal-rate").textContent=p.toFixed(1)+"%",document.getElementById("stat-p-steal-detail").textContent=`成功 ${u.success} / 企図 ${u.attempts}`;const f=Ct.errors.byPlayer[t]||[];document.getElementById("stat-p-errors-count").textContent=`${f.length} 件`;const b=document.getElementById("stat-p-errors-detail");b&&(f.length===0?b.innerHTML='<div class="text-gray-400 text-center py-2">対象期間・試合でエラーの記録はありません</div>':b.innerHTML=f.map(E=>`
                <div class="border-b pb-1 last:border-0 mb-1">
                    <span class="font-bold text-blue-600 bg-blue-50 px-1 rounded">${X(E.inning)}</span>
                    <span class="text-gray-700">${X(E.play)}</span>
                </div>
            `).join(""));const y=n.counts||{},g=["0-0","1-0","2-0","3-0","0-1","1-1","2-1","3-1","0-2","1-2","2-2","3-2"],m=g.map(E=>y[E]?y[E].pa:0),h=g.map(E=>y[E]?y[E].hits:0);Yt.playerCount&&Yt.playerCount.destroy();const v=document.getElementById("chart-detail-player-count").getContext("2d");Yt.playerCount=new window.Chart(v,{type:"bar",data:{labels:g,datasets:[{label:"打席数",data:m,backgroundColor:"rgba(99, 102, 241, 0.6)"},{label:"安打数",data:h,backgroundColor:"rgba(16, 185, 129, 0.8)"}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"top",labels:{boxWidth:10,padding:8,font:{size:10}}}},scales:{x:{ticks:{font:{size:10}}},y:{beginAtZero:!0,ticks:{stepSize:1,font:{size:10}}}}}})}const ql="https://arcdgbzqfengqyvfbodt.supabase.co",jl="sb_publishable_Ei6ti5lKjAECmi36haftpw_DQsKMp4p";let lt=null;try{!window.supabaseClient&&window.supabase&&window.supabase.createClient&&(window.supabaseClient=window.supabase.createClient(ql,jl)),lt=window.supabaseClient}catch(e){console.error("Supabase Client initialize error:",e)}const hs=11;let We=[],Oe="team_default",an=[],Et=[],et=[],jt="",Za=null,Z="normal",z=1,Yo=!1,Mn=null,Er=null;function bt(e){const t=Math.floor(Number(e));return!Number.isFinite(t)||t<1?1:Math.min(hs,t)}function ma(){return We.find(e=>e.id===Oe)||We[0]||{id:"team_default",name:"ありんこアントス (A軍)"}}function cn(){return Et.filter(e=>(e.teamId||"team_default")===Oe)}function Ul(){if(!Za){const e=ma();Za={id:"",name:"新規配置データ",teamId:Oe,ruleMode:Z,edhCount:z,mode:Jt(Z,z),basePositions:{},customSubstitutions:[],battingOrder:{},playerSnapshots:{},headerInfo:{date:"",tournament:"",teamHome:e.name||"ありんこアントス",teamVisitor:"",manager:"",captain:"",scorer:"",stadium:"",time:""}}}return Za}function ke(){return et.find(e=>e.id===jt)||Ul()}let Fe=null,_e=null,Gt=9;const Qo={p:"投手",c:"捕手","1b":"一塁手","2b":"二塁手","3b":"三塁手",ss:"遊撃手",lf:"左翼手",cf:"中堅手",rf:"右翼手",dh:"指名打者"},Gl={p:"投",c:"捕","1b":"一","2b":"二","3b":"三",ss:"遊",lf:"左",cf:"中",rf:"右"},Xo={p:"1",c:"2","1b":"3","2b":"4","3b":"5",ss:"6",lf:"7",cf:"8",rf:"9",dh:"DH"},Zo={1:"p",2:"c",3:"1b",4:"2b",5:"3b",6:"ss",7:"lf",8:"cf",9:"rf",10:"dh",d:"dh",dh:"dh"},os=["p","c","1b","2b","3b","ss","lf","cf","rf"],Vl=["p","c","1b","2b","3b","ss","lf","cf","rf","dh"],zl=["c","1b","2b","3b","ss","lf","cf","rf","dh"];function Jt(e,t=z){return e==="dh"?10:e==="edh"?9+bt(t):9}function po(e=z){const t=bt(e),n=[];for(let a=1;a<=t;a++)n.push(`edh${a}`);return n}function Ln(e=Z,t=z){return e==="dh"?Vl:e==="edh"?[...os,...po(t)]:os}function Oa(e=Z,t=z){return e==="dh"?zl:e==="edh"?[...os,...po(t)]:os}function Lt(e,t=z){if(Qo[e])return Qo[e];const n=/^edh(\d+)$/i.exec(String(e||""));if(n){const a=parseInt(n[1],10);return bt(t)===1&&a===1?"EDH":`EDH${a}`}return String(e||"")}function Pn(e,t=z){if(Xo[e])return Xo[e];const n=/^edh(\d+)$/i.exec(String(e||""));if(n){const a=parseInt(n[1],10);return bt(t)===1&&a===1?"EDH":`EDH${a}`}return String(e||"")}function Wl(e){const t=String(e||"").trim().toLowerCase();if(!t)return null;if(Zo[t])return Zo[t];if(t==="edh")return"edh1";const n=/^edh(\d+)$/.exec(t);if(n){const a=parseInt(n[1],10);if(a>=1&&a<=hs)return`edh${a}`}return null}function go(e=Z,t=z){return e==="dh"?"DH制 (打順9人+投手)":e==="edh"?`EDH制 (${9+bt(t)}人打ち)`:"通常 (9人制)"}function rr(e,t,n){if(!(!e||!t||!t.details)){if(t.type==="swap"){const{pos1:a,pos2:s}=t.details;if(n.includes(a)&&n.includes(s)){const r=e[a];e[a]=e[s],e[s]=r}}else if(t.type==="sub"){const{outPlayerId:a,inPlayerId:s,pos:r}=t.details;if(a){const o=Object.keys(e).find(d=>n.includes(d)&&e[d]===a);o&&(e[o]=s)}else r&&n.includes(r)&&(e[r]=s)}else if(t.type==="rotation"){const s=(t.details.positions||[]).filter(r=>n.includes(r));if(s.length>1){const r=s.map(o=>e[o]);for(let o=0;o<s.length;o++){const d=r[(o-1+s.length)%s.length];e[s[o]]=d}}}}}function Ue(e,t=!1){const n=document.getElementById("sim-toast");n&&(n.textContent=e,n.classList.remove("hidden","bg-gray-900/95","bg-red-700/95"),n.classList.add(t?"bg-red-700/95":"bg-gray-900/95"),Er&&clearTimeout(Er),Er=setTimeout(()=>{n.classList.add("hidden")},2500))}async function Ts(){try{if(Pc(),await Jl(),In(),ir(),Wn(),et.length>0){jt=et[0].id;const e=document.getElementById("sim-pattern-select");e&&(e.value=jt);const t=ke();t&&(Z=t.ruleMode||"normal",z=bt(t.edhCount||1),Gt=Jt(Z,z),t.teamId&&We.some(n=>n.id===t.teamId)&&(Oe=t.teamId,In()))}else Z="normal",z=1,Gt=9;Jn(),js("setup"),nt(),Ie()}catch(e){console.error("Fatal initialization error:",e),alert(`アプリケーションの初期化中にエラーが発生しました。
詳細: `+e.message)}}function En(e){if(!e)return e;e.basePositions||(e.basePositions={}),e.customSubstitutions||(e.customSubstitutions=[]),e.battingOrder||(e.battingOrder={}),e.headerInfo||(e.headerInfo={}),e.teamId||(e.teamId=e.headerInfo.teamId||"team_default"),e.playerSnapshots||(e.playerSnapshots=e.headerInfo.playerSnapshots||{});let t=0;Object.keys(e.basePositions).forEach(s=>{const r=/^edh(\d+)$/i.exec(s);if(r&&e.basePositions[s]){const o=parseInt(r[1],10);o>t&&(t=o)}});const n=e.ruleMode||e.headerInfo.ruleMode;n==="normal"||n==="dh"||n==="edh"?e.ruleMode=n:e.has_dh===!0||e.mode===10?e.ruleMode="dh":t>0?e.ruleMode="edh":e.ruleMode="normal";const a=e.edhCount??e.headerInfo.edhCount??1;return e.edhCount=bt(Math.max(bt(a),t)),e.mode=Jt(e.ruleMode,e.edhCount),e}function or(e,t=!1){const n=e&&!t&&e.playerSnapshots?{...e.playerSnapshots}:{},a=new Set;return e&&(e.basePositions&&Object.values(e.basePositions).forEach(r=>r&&a.add(r)),e.battingOrder&&Object.values(e.battingOrder).forEach(r=>r&&a.add(r)),e.customSubstitutions&&e.customSubstitutions.forEach(r=>{var o,d;r.type==="sub"&&((o=r.details)!=null&&o.outPlayerId&&a.add(r.details.outPlayerId),(d=r.details)!=null&&d.inPlayerId&&a.add(r.details.inPlayerId))})),cn().forEach(r=>a.add(r.id)),a.forEach(r=>{if(t||!n[r]){const o=Et.find(d=>d.id===r);o&&(n[r]={id:o.id,name:o.name,number:o.number||""})}}),n}function tt(e,t=null){if(!e)return null;const n=t||ke();if(n&&n.playerSnapshots&&n.playerSnapshots[e])return n.playerSnapshots[e];const a=Et.find(s=>s.id===e);return a||{id:e,name:"未配置選手",number:""}}async function Jl(){let e=!1;if(lt)try{const{data:t,error:n}=await lt.from("sim_players").select("*").order("created_at",{ascending:!0}),{data:a,error:s}=await lt.from("sim_patterns").select("*").order("created_at",{ascending:!1}),{data:r}=await lt.from("master_data").select("data").eq("key","SIM_TEAMS").single(),{data:o}=await lt.from("master_data").select("data").eq("key","SIM_TEMPLATES").single(),{data:d}=await lt.from("master_data").select("data").eq("key","SIM_PLAYERS_MAP").single();if(r&&Array.isArray(r.data)&&r.data.length>0?We=r.data:We=[{id:"team_default",name:"ありんこアントス (A軍)"},{id:"team_b",name:"ありんこアントス (B軍・ジュニア)"}],Oe=We[0].id,o&&Array.isArray(o.data)?an=o.data:an=[],!n&&!s&&t&&a){const i=d&&typeof d.data=="object"?d.data:{};Et=t.map(l=>({id:l.id,name:l.name,number:l.number||"",teamId:l.team_id||i[l.id]||"team_default"})),et=a.map(l=>{var c,u,p,f;return En({id:l.id,name:l.name,teamId:((c=l.header_info)==null?void 0:c.teamId)||"team_default",has_dh:l.has_dh,mode:l.has_dh?10:9,ruleMode:(u=l.header_info)==null?void 0:u.ruleMode,edhCount:(p=l.header_info)==null?void 0:p.edhCount,basePositions:l.base_positions||{},customSubstitutions:l.custom_substitutions||[],battingOrder:l.batting_order||{},playerSnapshots:((f=l.header_info)==null?void 0:f.playerSnapshots)||{},headerInfo:l.header_info||{},created_at:l.created_at,updated_at:l.updated_at,isSynced:!0})}),et.sort((l,c)=>{const u=new Date(l.updated_at||l.created_at||(l.id.startsWith("pat_")?parseInt(l.id.replace("pat_","")):0)).getTime()||0;return(new Date(c.updated_at||c.created_at||(c.id.startsWith("pat_")?parseInt(c.id.replace("pat_","")):0)).getTime()||0)-u}),e=!0}else n&&console.error("Supabase load players error:",n),s&&console.error("Supabase load patterns error:",s)}catch(t){console.error("Supabase load failed:",t)}e||(We=[{id:"team_default",name:"ありんこアントス (A軍)"},{id:"team_b",name:"ありんこアントス (B軍・ジュニア)"}],Oe=We[0].id,an=[],Et=[{id:"p1",name:"とあ",number:"2",teamId:"team_default"},{id:"p2",name:"そうま",number:"10",teamId:"team_default"},{id:"p3",name:"あきと",number:"3",teamId:"team_default"},{id:"p4",name:"ゆうき",number:"4",teamId:"team_default"},{id:"p5",name:"あいのすけ",number:"1",teamId:"team_default"},{id:"p6",name:"けんせい",number:"6",teamId:"team_default"},{id:"p7",name:"りゅうと",number:"7",teamId:"team_default"},{id:"p8",name:"ながまさ",number:"8",teamId:"team_default"},{id:"p9",name:"そうすけ",number:"9",teamId:"team_default"},{id:"p10",name:"たいち",number:"5",teamId:"team_default"}],et=[])}async function fo(){if(!lt)return null;try{const e=await lt.from("master_data").upsert({key:"SIM_TEAMS",data:We});return e?e.error:null}catch(e){return console.error("Supabase teams sync error:",e),e}}async function Ui(){if(!lt)return null;try{const e=await lt.from("master_data").upsert({key:"SIM_TEMPLATES",data:an});return e?e.error:null}catch(e){return console.error("Supabase templates sync error:",e),e}}async function Kl(){if(!lt)return null;try{const e={};Et.forEach(t=>{e[t.id]=t.teamId||"team_default"}),await lt.from("master_data").upsert({key:"SIM_PLAYERS_MAP",data:e})}catch(e){console.error("Supabase players map sync error:",e)}}async function ys(e,t=!1){if(!lt)return null;try{let n;return t?n=await lt.from("sim_players").delete().eq("id",e.id):n=await lt.from("sim_players").upsert({id:e.id,name:e.name,number:e.number}),await Kl(),n?n.error:null}catch(n){return console.error("Supabase player sync error:",n),n}}async function is(e,t=!1){if(!lt)return null;try{let n;if(t)n=await lt.from("sim_patterns").delete().eq("id",e.id);else{En(e);const a=or(e);e.playerSnapshots=a;const s={...e.headerInfo||{},teamId:e.teamId||Oe,ruleMode:e.ruleMode,edhCount:e.edhCount,playerSnapshots:a};e.headerInfo=s,n=await lt.from("sim_patterns").upsert({id:e.id,name:e.name,has_dh:e.ruleMode!=="normal",base_positions:e.basePositions,custom_substitutions:e.customSubstitutions,batting_order:e.battingOrder||{},header_info:s,updated_at:new Date().toISOString()})}return n?n.error:null}catch(n){return console.error("Supabase pattern sync error:",n),n}}async function Ft(e){e&&(await is(e),Wn())}function In(){const e=document.getElementById("sim-team-select"),t=document.getElementById("new-sim-team"),n=document.getElementById("sim-current-team-label"),a=ma();n&&(n.textContent=`[${a.name}]`),e&&(e.innerHTML="",We.forEach(s=>{const r=document.createElement("option");r.value=s.id,r.textContent=s.name,e.appendChild(r)}),e.value=Oe),t&&(t.innerHTML="",We.forEach(s=>{const r=document.createElement("option");r.value=s.id,r.textContent=s.name,t.appendChild(r)}),t.value=Oe)}function ir(){const e=document.getElementById("sim-template-select-inline"),t=document.getElementById("new-sim-template");e&&(e.innerHTML='<option value="">(選択して適用)</option>',an.forEach(n=>{const a=document.createElement("option");a.value=n.id,a.textContent=n.name,e.appendChild(a)})),t&&(t.innerHTML='<option value="">(未配置から開始)</option>',an.forEach(n=>{const a=document.createElement("option");a.value=n.id,a.textContent=n.name,t.appendChild(a)}))}async function Yl(e="",t=null,n=null,a=null,s=null){const r="pat_"+Date.now(),o=t||Oe,d=We.find(b=>b.id===o)||ma();let i={},l={},c=a==="normal"||a==="dh"||a==="edh"?a:Z,u=s!==null?bt(s):z;if(n){const b=an.find(y=>y.id===n);b&&(i=JSON.parse(JSON.stringify(b.basePositions||{})),l=JSON.parse(JSON.stringify(b.battingOrder||{})),b.ruleMode==="normal"||b.ruleMode==="dh"||b.ruleMode==="edh"?c=b.ruleMode:b.mode===10?c="dh":b.mode===9&&(c="normal"),b.edhCount&&(u=bt(b.edhCount)))}Z=c,z=u,Gt=Jt(Z,z),Oe=o;const p=En({id:r,name:e||"新規データ",teamId:o,ruleMode:Z,edhCount:z,mode:Gt,basePositions:i,customSubstitutions:[],battingOrder:l,playerSnapshots:or({basePositions:i,battingOrder:l}),headerInfo:{date:"",tournament:"",teamHome:d.name||"ありんこアントス",teamVisitor:"",manager:"",captain:"",scorer:"",stadium:"",time:"",ruleMode:Z,edhCount:z}});et.unshift(p),jt=r,await Ft(p),In(),Jn(),Wn();const f=document.getElementById("sim-pattern-select");f&&(f.value=r)}function Wn(){const e=document.getElementById("sim-pattern-select");e&&(e.innerHTML='<option value="">選択してください...</option>',et.forEach(t=>{const n=document.createElement("option");n.value=t.id;const a=t.isSynced===!1?" (未同期)":"",s=We.find(o=>o.id===t.teamId),r=s?`[${s.name}] `:"";n.textContent=r+t.name+a,e.appendChild(n)}),jt&&(e.value=jt))}function Jn(){const e=document.getElementById("btn-sim-mode-normal"),t=document.getElementById("btn-sim-mode-dh"),n=document.getElementById("btn-sim-mode-edh"),a=document.getElementById("sim-edh-count-bar"),s=document.getElementById("sim-edh-count-label"),r=document.getElementById("btn-edh-dec"),o=document.getElementById("btn-edh-inc"),d=document.getElementById("btn-edh-dec-inline"),i=document.getElementById("btn-edh-inc-inline"),l="px-2.5 sm:px-3 py-1.5 text-xs font-bold bg-amber-600 text-white transition whitespace-nowrap",c="px-2.5 sm:px-3 py-1.5 text-xs font-bold bg-white text-gray-700 hover:bg-gray-50 transition whitespace-nowrap",u=" border-l border-gray-300";if(e&&(e.className=Z==="normal"?l:c),t&&(t.className=(Z==="dh"?l:c)+u),n&&(n.className=(Z==="edh"?l:c)+u),a&&(Z==="edh"?a.classList.remove("hidden"):a.classList.add("hidden")),s){const b=bt(z);s.textContent=`${b}人 (計${9+b}人打ち)`}const p=z<=1,f=z>=hs;[r,d].forEach(b=>{b&&(b.disabled=p)}),[o,i].forEach(b=>{b&&(b.disabled=f)})}async function _r(e){if(e!=="normal"&&e!=="dh"&&e!=="edh"||e===Z)return;const t=Z,n=ke();Z=e,n?(n.basePositions||(n.basePositions={}),t==="dh"&&e==="edh"?n.basePositions.dh&&!n.basePositions.edh1&&(n.basePositions.edh1=n.basePositions.dh,delete n.basePositions.dh):t==="edh"&&e==="dh"&&n.basePositions.edh1&&!n.basePositions.dh&&(n.basePositions.dh=n.basePositions.edh1,delete n.basePositions.edh1),n.ruleMode=Z,n.edhCount=z,n.mode=Jt(Z,z),Gt=n.mode,pa(n),await Ft(n)):Gt=Jt(Z,z),Fe=null,_e=null,Jn(),nt(),Ie(),Ue(`試合形式を「${go(Z,z)}」に切り替えました`)}async function Ja(e){const t=bt(e);if(t===z)return;const n=ke();if(t<z&&n&&n.basePositions){const a=[];for(let s=t+1;s<=z;s++){const r=`edh${s}`;if(n.basePositions[r]){const o=tt(n.basePositions[r],n);a.push({key:r,name:o?o.name:r})}}if(a.length>0){const s=a.map(r=>r.name).join("、");if(!confirm(`EDH人数を${t}人に減らしますか？
配置済みの ${a.length}名（${s}）はベンチに戻ります。`))return}for(let s=t+1;s<=z;s++)delete n.basePositions[`edh${s}`]}z=t,Gt=Jt(Z,z),n&&(n.edhCount=t,n.mode=Gt,pa(n),await Ft(n)),Jn(),nt(),Ie()}async function Ql(){const e=cn();if(e.length<10){Ue("全員打ちにするには10人以上の選手登録が必要です。",!0);return}const t=e.length-9,n=bt(t);if(n===z){Ue(`すでに${9+n}人打ちです`);return}await Ja(n),t>hs?Ue(`上限の${9+n}人打ち（EDH${n}人）に設定しました`):Ue(`全員打ち（計${9+n}人）に設定しました`)}function xs(e){const t={...e.basePositions||{}},n=Ln(e.ruleMode||Z,e.edhCount||z);return Object.keys(t).forEach(s=>{n.includes(s)||delete t[s]}),(e.customSubstitutions||[]).filter(s=>s.active).forEach(s=>{rr(t,s,n)}),t}function vs(e){const t=new Set;return(e.customSubstitutions||[]).filter(a=>a.active).forEach(a=>{a.type==="sub"&&a.details.outPlayerId&&t.add(a.details.outPlayerId)}),t}function pa(e){e.battingOrder||(e.battingOrder={});const t=e.ruleMode||Z,n=e.edhCount||z,a=Oa(t,n),s=a.length,r=e.basePositions||{},o=new Set;a.forEach(l=>{r[l]&&o.add(r[l])}),Object.keys(e.battingOrder).forEach(l=>{const c=parseInt(l,10),u=e.battingOrder[l];(!Number.isFinite(c)||c<1||c>s||!o.has(u))&&delete e.battingOrder[l]});const d=new Set(Object.values(e.battingOrder)),i=[];o.forEach(l=>{d.has(l)||i.push(l)});for(let l=1;l<=s&&i.length!==0;l++)if(!e.battingOrder[l]){const c=i.shift();e.battingOrder[l]=c}}function Xl(){const e=document.getElementById("sim-selection-banner"),t=document.getElementById("sim-selection-banner-text");if(!e||!t)return;if(!Fe){e.classList.add("hidden"),t.textContent="";return}const n=tt(Fe),a=n&&n.number?`#${n.number} `:"",s=n?n.name:"選手";if(_e==="players-list"||_e==="bench")t.textContent=`選択中: ${a}${s} — 配置先のポジション枠をタップしてください`;else{const r=Lt(_e);t.textContent=`入替元: ${r} (${a}${s}) — 入替先の枠をタップしてください`}e.classList.remove("hidden")}function Ie(){const e=ke();if(!e)return;const t=xs(e),n=vs(e),a=new Set(Object.values(t).filter(Boolean));pa(e),Zl(a,n),ec(a,n),tc(t,e),nc(e),ac(e),sc(e),Xl()}function Zl(e,t){const n=document.getElementById("sim-players-list"),a=document.getElementById("sim-player-count");if(!n)return;n.innerHTML="";const s=cn();if(a&&(a.textContent=`${s.length} 人`),s.length===0){n.innerHTML='<span class="text-xs text-gray-400 p-2">このチームに登録されている選手がいません。</span>';return}s.forEach(r=>{const o=e.has(r.id),d=t.has(r.id),i=Fe===r.id&&_e==="players-list",l=document.createElement("div");l.className=`sim-player-badge ${o?"assigned":""} ${d?"retired":""} ${i?"selected":""}`,l.setAttribute("data-player-id",r.id),!o&&!d&&(l.setAttribute("draggable","true"),l.addEventListener("dragstart",Gi));const c=r.number?`#${r.number} `:"";l.innerHTML=`
            <span>${c}${ge(r.name)}${d?" (交代済)":""}</span>
            <span class="sim-player-edit-btn" data-player-id="${r.id}" title="選手名・背番号を編集">✏️</span>
            <span class="sim-player-delete-btn" data-player-id="${r.id}" title="削除">×</span>
        `,l.addEventListener("click",u=>{if(u.target.classList.contains("sim-player-edit-btn")){u.stopPropagation(),_c(r.id);return}if(u.target.classList.contains("sim-player-delete-btn")){u.stopPropagation(),Ic(r.id);return}o||d||Vi(r.id,"players-list")}),n.appendChild(l)})}function ec(e,t){const n=document.getElementById("sim-bench-list");if(!n)return;n.innerHTML="";const s=cn().filter(r=>!e.has(r.id)&&!t.has(r.id));if(s.length===0){n.innerHTML='<span class="text-xs text-gray-400 p-1">控え選手はいません。</span>';return}s.forEach(r=>{const o=Fe===r.id&&_e==="bench",d=document.createElement("div");d.className=`sim-player-badge sim-bench-badge ${o?"selected":""}`,d.setAttribute("data-player-id",r.id),d.setAttribute("draggable","true");const i=r.number?`#${r.number} `:"";d.innerHTML=`<span>${i}${ge(r.name)}</span>`,d.addEventListener("dragstart",Gi),d.addEventListener("click",()=>{Vi(r.id,"bench")}),n.appendChild(d)})}function tc(e,t){var g;const n=document.getElementById("sim-field-positions");if(!n)return;n.innerHTML="";const a=t.ruleMode||Z,s=t.edhCount||z,o=Oa(a,s).length,d=t.basePositions||{},i={};for(let m=1;m<=o;m++){const h=(g=t.battingOrder)==null?void 0:g[m];h&&(i[h]=m)}const l=m=>{if(a==="dh"&&m==="p")return'<span class="sim-pos-order-badge defense-only">守専</span>';const h=d[m],v=h?i[h]:null;return v?`<span class="sim-pos-order-badge">${v}番</span>`:""},c=(m,h=!1)=>{const v=e[m],E=tt(v,t),k=d[m]!==v&&v,$=Fe&&_e===m,_=document.createElement("div");_.className=h?`sim-extra-slot ${$?"swap-selected":""}`:`sim-pos-slot pos-${m} ${$?"swap-selected":""}`,_.setAttribute("data-position",m),_.addEventListener("dragover",lc),_.addEventListener("dragleave",cc),_.addEventListener("drop",uc),_.addEventListener("click",()=>{mc(m)});const S=E&&E.number?`#${E.number} `:"";return _.innerHTML=`
            ${l(m)}
            <div class="sim-pos-title">${ge(Lt(m,s))}</div>
            <div class="sim-pos-player ${k?"player-changed":""}">
                ${E?S+ge(E.name):'<span class="text-gray-300 text-[10px] sm:text-xs font-normal">未配置</span>'}
            </div>
        `,_};os.forEach(m=>{n.appendChild(c(m,!1))});const u=document.getElementById("sim-extra-positions-area"),p=document.getElementById("sim-extra-positions-title"),f=document.getElementById("sim-extra-positions-note"),b=document.getElementById("sim-extra-edh-controls"),y=document.getElementById("sim-extra-positions-slots");if(u&&y)if(y.innerHTML="",a==="normal")u.classList.add("hidden");else if(a==="dh"){u.classList.remove("hidden"),p&&(p.textContent="指名打者 (DH)"),f&&(f.textContent="※投手は守備専任（打順外）"),b&&b.classList.add("hidden"),y.className="flex justify-center";const m=c("dh",!0);m.classList.add("w-full","max-w-[180px]"),y.appendChild(m)}else{u.classList.remove("hidden");const m=po(s);p&&(p.textContent=`特別指名打者 (EDH: ${m.length}枠)`),f&&(f.textContent=`計${9+m.length}人打ち（全員打順に入ります）`),b&&b.classList.remove("hidden"),y.className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2",m.forEach(h=>{y.appendChild(c(h,!0))})}}function nc(e){const t=document.getElementById("sim-batting-order-list");if(!t)return;t.innerHTML="";const n=e.ruleMode||Z,a=e.edhCount||z,s=Oa(n,a),r=s.length,o=e.basePositions||{},d={};s.forEach(i=>{const l=o[i];l&&(d[l]=i)});for(let i=1;i<=r;i++){const l=e.battingOrder[i],c=l?tt(l,e):null,u=c?d[c.id]:null,p=u?Lt(u,a):"未配置",f=document.createElement("div");c?f.className="flex items-center justify-between gap-2 bg-amber-50/50 border border-amber-100 rounded-lg p-2 text-xs transition-colors duration-150":f.className="flex items-center justify-between gap-2 bg-gray-50/50 border border-dashed border-gray-200 rounded-lg p-2 text-xs text-gray-400 transition-colors duration-150";const b=document.createElement("div");b.className="flex items-center gap-1 shrink-0";const y=document.createElement("button");y.type="button",y.className="min-w-[36px] min-h-[36px] flex items-center justify-center bg-amber-100 hover:bg-amber-200 disabled:opacity-30 disabled:cursor-not-allowed text-amber-900 font-bold rounded-lg text-xs leading-none transition shadow-sm",y.textContent="▲",i===1&&(y.disabled=!0),y.addEventListener("click",()=>ei(i,"up"));const g=document.createElement("button");g.type="button",g.className="min-w-[36px] min-h-[36px] flex items-center justify-center bg-amber-100 hover:bg-amber-200 disabled:opacity-30 disabled:cursor-not-allowed text-amber-900 font-bold rounded-lg text-xs leading-none transition shadow-sm",g.textContent="▼",i===r&&(g.disabled=!0),g.addEventListener("click",()=>ei(i,"down")),b.appendChild(y),b.appendChild(g);let m="";if(c){const h=c.number?`#${c.number} `:"";m=`
                <div class="flex items-center gap-2 min-w-0 flex-1">
                    <span class="bg-amber-600 text-white font-bold rounded-full w-6 h-6 shrink-0 flex items-center justify-center text-[11px]">${i}</span>
                    <span class="font-bold text-gray-800 truncate">${h}${ge(c.name)}</span>
                </div>
                <div class="flex items-center gap-1 shrink-0">
                    <span class="text-[10px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded whitespace-nowrap">${ge(p)}</span>
                </div>
            `}else m=`
                <div class="flex items-center gap-2 min-w-0 flex-1">
                    <span class="bg-gray-400 text-white font-bold rounded-full w-6 h-6 shrink-0 flex items-center justify-center text-[11px]">${i}</span>
                    <span class="italic text-gray-400">（未設定）</span>
                </div>
                <div class="flex items-center gap-1 shrink-0">
                    <span class="text-[10px] bg-gray-100 text-gray-400 font-bold px-1.5 py-0.5 rounded whitespace-nowrap">${ge(p)}</span>
                </div>
            `;f.innerHTML=m,f.appendChild(b),t.appendChild(f)}if(n==="dh"){const i=document.createElement("div");i.className="border-t border-dashed border-gray-300 my-2",t.appendChild(i);const l=o.p,c=l?tt(l,e):null,u=document.createElement("div");u.className="flex items-center justify-between gap-2 bg-slate-100 border border-slate-200 rounded-lg p-2 text-xs";const p=c&&c.number?`#${c.number} `:"";u.innerHTML=`
            <div class="flex items-center gap-2 min-w-0 flex-1">
                <span class="bg-slate-600 text-white font-bold rounded-full w-6 h-6 shrink-0 flex items-center justify-center text-[11px]">投</span>
                <span class="font-bold ${c?"text-slate-800":"text-slate-400 italic"} truncate">${c?p+ge(c.name):"（未配置）"}</span>
            </div>
            <span class="text-[10px] bg-slate-200 text-slate-700 font-bold px-2 py-0.5 rounded shrink-0 whitespace-nowrap">守備専任・打順外</span>
        `,t.appendChild(u)}}async function ei(e,t){const n=ke();if(!n)return;n.battingOrder||(n.battingOrder={});const a=t==="up"?e-1:e+1,r=Oa(n.ruleMode||Z,n.edhCount||z).length;if(a<1||a>r)return;const o=n.battingOrder[e],d=n.battingOrder[a];o&&d?(n.battingOrder[e]=d,n.battingOrder[a]=o):o?(n.battingOrder[a]=o,delete n.battingOrder[e]):d&&(n.battingOrder[e]=d,delete n.battingOrder[a]),await Ft(n),Ie()}function bo(e,t,n,a=null){if(!e)return{code:"",desc:"",fullDesc:""};const s=a||ke(),r=s&&s.edhCount||z;if(e.type==="sub"){const{outPlayerId:o,inPlayerId:d}=e.details,i=tt(o,s),l=tt(d,s),c=i?i.name:"不明",u=l?l.name:"不明",p=Object.keys(t).find(h=>t[h]===o),f=p?Pn(p,r):"",b=p?Lt(p,r):"選手",y=f?`交代 (${f})`:"交代",g=n?`<span class="font-bold text-amber-900">${ge(c)}</span>に代わって<span class="font-bold text-amber-900">${ge(u)}</span>`:`${c}に代わって${u}`,m=`${b}の${c}に代わりまして、${u}が入ります。`;return{code:y,desc:g,fullDesc:m}}else if(e.type==="rotation"){const o=e.details.positions||[],i=o.map(p=>Pn(p,r)).join("-"),l=[];for(let p=0;p<o.length-1;p++){const f=o[p],b=o[p+1],y=t[f],g=tt(y,s);if(g){const m=n?`<span class="font-bold text-amber-900">${ge(g.name)}</span>`:g.name;l.push(`${m}が${Lt(b,r)}`)}}const c=l.join("、"),u=c?`${c}へ。`:"ポジション交代";return{code:i,desc:c,fullDesc:u}}else if(e.type==="swap"){const{pos1:o,pos2:d}=e.details,i=t[o],l=t[d],c=tt(i,s),u=tt(l,s),p=Pn(o,r),f=Pn(d,r),b=Lt(o,r),y=Lt(d,r),g=c?c.name:"未配置",m=u?u.name:"未配置",h=`${p}⇔${f}`,v=n?`<span class="font-bold text-amber-900">${ge(g)}</span>と<span class="font-bold text-amber-900">${ge(m)}</span>の入れ替え`:`${g}と${m}の入れ替え`,E=`${b}の${g}と${y}の${m}が入れ替わります。`;return{code:h,desc:v,fullDesc:E}}return{code:"",desc:"",fullDesc:""}}function ac(e){const t=document.getElementById("sim-sub-rules-list");if(!t)return;t.innerHTML="";const n=e.customSubstitutions||[];if(n.length===0){t.innerHTML='<p class="text-xs text-gray-400 text-center py-4">登録された交代はありません。</p>';return}const a=Ln(e.ruleMode||Z,e.edhCount||z);let s={...e.basePositions||{}};n.forEach(r=>{const o=bo(r,s,!0,e);r.active&&rr(s,r,a);const d=document.createElement("div");d.className=`sub-rule-card ${r.active?"active":""}`;const i=r.name?`<span class="text-[10px] font-bold text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded leading-none inline-block mb-1 border border-amber-200/50">${ge(r.name)}</span>`:"";d.innerHTML=`
            <div class="flex items-center gap-2">
                <label class="sim-switch shrink-0">
                    <input type="checkbox" ${r.active?"checked":""} data-rule-id="${r.id}">
                    <span class="sim-slider"></span>
                </label>
                <div class="flex flex-col min-w-0">
                    ${i}
                    <span class="text-xs font-bold text-gray-800">${ge(o.code)}</span>
                    <span class="text-[11px] text-gray-600 leading-tight">${o.desc}</span>
                </div>
            </div>
            <button type="button" class="text-gray-400 hover:text-red-500 font-bold text-sm px-2 py-1 transition btn-delete-rule shrink-0" data-rule-id="${r.id}">×</button>
        `,d.querySelector('input[type="checkbox"]').addEventListener("change",l=>{oc(r.id,l.target.checked)}),d.querySelector(".btn-delete-rule").addEventListener("click",()=>{dc(r.id)}),t.appendChild(d)})}function sc(e){const t=document.getElementById("sim-announcement-logs");if(!t)return;t.innerHTML="";const n=(e.customSubstitutions||[]).filter(r=>r.active);if(n.length===0){t.innerHTML='<p class="text-xs text-gray-400 text-center py-2">適用中の交代はありません（基本配置のままです）。</p>';return}const a=Ln(e.ruleMode||Z,e.edhCount||z);let s={...e.basePositions||{}};n.forEach(r=>{const o=bo(r,s,!1,e);rr(s,r,a);const d=r.name?`【${ge(r.name)}】`:"",i=document.createElement("div");i.className="announcement-item",i.innerHTML=`
            <span class="bg-amber-100 text-amber-800 text-[10px] px-1.5 py-0.5 rounded font-mono shrink-0">${ge(o.code)}</span>
            <span class="text-xs font-semibold truncate text-amber-900">${d}${ge(o.fullDesc)}</span>
        `,t.appendChild(i)})}function rc(){const e=document.getElementById("sim-rot-quick-buttons"),t=document.getElementById("rot-input-text");if(!e||!t)return;e.innerHTML="",Ln(Z,z).forEach(r=>{const o=Pn(r,z),d=Gl[r],i=document.createElement("button");i.type="button",i.className="px-2 py-1.5 min-h-[34px] text-xs font-bold bg-amber-50 hover:bg-amber-100 active:bg-amber-200 text-amber-900 border border-amber-300 rounded-lg transition",i.textContent=d?`${o}${d}`:o,i.addEventListener("click",()=>{const l=t.value.trim(),c=r.startsWith("edh")&&z===1?"EDH1":o;t.value=l?`${l}-${c}`:c}),e.appendChild(i)});const a=document.createElement("button");a.type="button",a.className="px-2.5 py-1.5 min-h-[34px] text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-300 rounded-lg transition",a.textContent="⌫ 戻す",a.addEventListener("click",()=>{const r=t.value.trim().split("-").filter(Boolean);r.pop(),t.value=r.join("-")}),e.appendChild(a);const s=document.createElement("button");s.type="button",s.className="px-2.5 py-1.5 min-h-[34px] text-xs font-bold bg-white hover:bg-red-50 text-red-600 border border-red-200 rounded-lg transition",s.textContent="クリア",s.addEventListener("click",()=>{t.value=""}),e.appendChild(s)}function nt(){const e=ke();if(!e)return;const t=e.ruleMode||Z,n=e.edhCount||z,a=Ln(t,n),s=document.getElementById("sub-player-out"),r=document.getElementById("sub-player-in"),o=xs(e),d=new Set(Object.values(o).filter(Boolean)),i=vs(e);if(s&&(s.innerHTML="",a.forEach(c=>{var p;const u=o[c];if(u){const f=((p=tt(u,e))==null?void 0:p.name)||"未配置",b=document.createElement("option");b.value=u,b.textContent=`${f} (${Lt(c,n)})`,s.appendChild(b)}})),r){r.innerHTML="";const u=cn().filter(p=>!d.has(p.id)&&!i.has(p.id));u.length===0?r.innerHTML='<option value="">控え選手なし</option>':u.forEach(p=>{const f=document.createElement("option");f.value=p.id,f.textContent=p.name,r.appendChild(f)})}const l=document.getElementById("rot-input-text");l&&(l.value=""),rc()}async function oc(e,t){const n=ke();if(!n)return;const a=n.customSubstitutions.find(s=>s.id===e);a&&(a.active=t,await Ft(n),nt(),Ie())}async function ic(){const e=ke();if(!e)return;const t=document.getElementById("rule-type-select"),n=t?t.value:"rotation";let a={};if(n==="sub"){const i=document.getElementById("sub-player-out").value,l=document.getElementById("sub-player-in").value;if(!i){alert("退く選手を選択してください。");return}if(!l){alert("入る控え選手を選択してください。");return}a={outPlayerId:i,inPlayerId:l}}else if(n==="rotation"){const i=document.getElementById("rot-input-text"),l=i?i.value.trim():"";if(!l){alert("交代ルートを入力してください（例: 1-3-1）。");return}if(!/^[0-9a-zA-Z]+(-[0-9a-zA-Z]+)*$/.test(l)){alert("入力形式が正しくありません。半角数字・英字とハイフンで入力してください（例: 1-3-1）。");return}const c=l.split("-").filter(Boolean);if(c.length<2){alert("交代には最低2つのポジションが必要です（例: 1-3）。");return}const u=e.ruleMode||Z,p=e.edhCount||z,f=Ln(u,p),b=[];for(const y of c){const g=Wl(y);if(!g){alert(`無効なポジション番号「${y}」が含まれています。1〜9、DH、またはEDH1〜EDH${hs}を指定してください。`);return}if(!f.includes(g)){alert(`ポジション「${y}」(${Lt(g,p)})は、現在の試合形式（${go(u,p)}）では使用できません。`);return}b.push(g)}for(let y=0;y<b.length-1;y++)if(b[y]===b[y+1]){alert("隣り合うポジションに同じものを指定することはできません（例: 1-1-3 は不可）。");return}a={positions:b}}const s=document.getElementById("rule-name-input"),r=s?s.value.trim():"",o={id:"rule_"+Date.now(),name:r,type:n,active:!1,details:a};e.customSubstitutions||(e.customSubstitutions=[]),e.customSubstitutions.push(o),await Ft(e),s&&(s.value="");const d=document.getElementById("rot-input-text");d&&(d.value=""),nt(),Ie(),js("subrules")}async function dc(e){const t=ke();t&&(t.customSubstitutions=t.customSubstitutions.filter(n=>n.id!==e),await Ft(t),nt(),Ie())}function js(e){const t=document.getElementById("tab-btn-setup"),n=document.getElementById("tab-btn-subrules"),a=document.getElementById("panel-setup"),s=document.getElementById("panel-subrules");e==="setup"?(t.className="flex-1 py-2 px-3 text-center text-sm font-bold bg-amber-600 text-white transition",n.className="flex-1 py-2 px-3 text-center text-sm font-bold bg-white text-gray-700 border-l hover:bg-gray-50 transition",a.classList.remove("hidden"),s.classList.add("hidden")):(t.className="flex-1 py-2 px-3 text-center text-sm font-bold bg-white text-gray-700 transition",n.className="flex-1 py-2 px-3 text-center text-sm font-bold bg-amber-600 text-white border-l hover:bg-gray-50 transition font-bold",a.classList.add("hidden"),s.classList.remove("hidden"))}function Gi(e){const t=e.currentTarget.getAttribute("data-player-id");e.dataTransfer.setData("text/plain",t);let n="bench";e.currentTarget.parentNode.id==="sim-players-list"&&(n="players-list"),e.dataTransfer.setData("source-pos",n)}function lc(e){e.preventDefault(),e.currentTarget.classList.add("drag-over")}function cc(e){e.currentTarget.classList.remove("drag-over")}function uc(e){e.preventDefault(),e.currentTarget.classList.remove("drag-over");const t=e.dataTransfer.getData("text/plain"),n=e.currentTarget.getAttribute("data-position");!t||!n||Us(t,n)}async function Us(e,t){const n=ke();if(!n)return;n.basePositions||(n.basePositions={});const a=Ln(n.ruleMode||Z,n.edhCount||z);let s=null;Object.keys(n.basePositions).forEach(o=>{n.basePositions[o]===e&&(a.includes(o)?s=o:delete n.basePositions[o])});const r=n.basePositions[t];s&&(n.basePositions[s]=r||null),n.basePositions[t]=e,pa(n),await Ft(n),Fe=null,_e=null,nt(),Ie()}function Vi(e,t){Fe===e&&_e===t?(Fe=null,_e=null):(Fe=e,_e=t),Ie()}async function mc(e){const t=ke();if(!t)return;t.basePositions||(t.basePositions={});const n=t.basePositions[e];if(Fe)if(_e!=="players-list"&&_e!=="bench"){if(_e===e){Fe=null,_e=null,Ie();return}const a=t.basePositions[_e];t.basePositions[_e]=n||null,t.basePositions[e]=a,pa(t),await Ft(t),Fe=null,_e=null,nt(),Ie(),Ue("ポジションを入れ替えました")}else await Us(Fe,e),Ue(`${Lt(e)}に配置しました`);else pc(e)}function pc(e){const t=ke();if(!t)return;const n=document.getElementById("sim-position-picker-modal");if(!n)return;Mn=e;const a=t.ruleMode||Z,s=t.edhCount||z,r=Ln(a,s),o=t.basePositions||{},d=o[e]||null,i=document.getElementById("picker-title");i&&(i.textContent=`${Lt(e,s)} (${Pn(e,s)}) の選手を選択`);const l=document.getElementById("picker-sub-warning"),c=(t.customSubstitutions||[]).some(m=>m.active);l&&(c?l.classList.remove("hidden"):l.classList.add("hidden"));const u=document.getElementById("picker-current-area"),p=document.getElementById("picker-current-player");if(u&&p)if(d){const m=tt(d,t),h=m&&m.number?`#${m.number} `:"";p.textContent=m?`${h}${m.name}`:"未配置選手",u.classList.remove("hidden")}else u.classList.add("hidden"),p.textContent="";const f=new Set;r.forEach(m=>{o[m]&&f.add(o[m])});const b=cn(),y=document.getElementById("picker-bench-list");if(y){y.innerHTML="";const m=b.filter(h=>!f.has(h.id));m.length===0?y.innerHTML='<p class="col-span-2 text-xs text-gray-400 py-1">控え選手はいません。</p>':m.forEach(h=>{const v=document.createElement("button");v.type="button",v.className="min-h-[44px] px-2.5 py-2 rounded-lg border border-amber-200 bg-amber-50 hover:bg-amber-100 active:bg-amber-200 text-amber-950 font-bold text-xs sm:text-sm text-left transition flex items-center gap-1.5 truncate";const E=h.number?`#${h.number}`:"";v.innerHTML=`${E?`<span class="text-[11px] text-amber-700 shrink-0">${ge(E)}</span>`:""}<span class="truncate">${ge(h.name)}</span>`,v.addEventListener("click",async()=>{const k=Mn;va(),k&&(await Us(h.id,k),Ue(`${h.name}を${Lt(k,s)}に配置しました`))}),y.appendChild(v)})}const g=document.getElementById("picker-assigned-list");if(g){g.innerHTML="";const m=[];r.forEach(h=>{if(h!==e&&o[h]){const v=tt(o[h],t);m.push({posKey:h,playerId:o[h],info:v})}}),m.length===0?g.innerHTML='<p class="col-span-2 text-xs text-gray-400 py-1">入れ替え可能な配置済み選手はいません。</p>':m.forEach(h=>{const v=document.createElement("button");v.type="button",v.className="min-h-[44px] px-2.5 py-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 active:bg-gray-100 text-gray-800 font-bold text-xs text-left transition flex items-center justify-between gap-1";const E=h.info&&h.info.number?`#${h.info.number} `:"",k=h.info?h.info.name:"未配置選手",$=Lt(h.posKey,s);v.innerHTML=`
                    <span class="truncate">${ge(E+k)}</span>
                    <span class="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded shrink-0 whitespace-nowrap">${ge($)}</span>
                `,v.addEventListener("click",async()=>{const _=Mn;va(),_&&(await Us(h.playerId,_),Ue(`${Lt(_,s)}と${$}を入れ替えました`))}),g.appendChild(v)})}n.classList.remove("hidden")}function va(){const e=document.getElementById("sim-position-picker-modal");e&&e.classList.add("hidden"),Mn=null}async function ti(e){const t=ke();t&&(t.basePositions||(t.basePositions={}),t.basePositions[e]=null,pa(t),await Ft(t),Fe=null,_e=null,nt(),Ie())}async function gc(){const e=prompt(`新しいチーム名を入力してください:
(例: ありんこアントス (B軍), ジュニア選抜など)`);if(!e||!e.trim())return;const t=e.trim();if(We.some(a=>a.name===t)){alert("同じ名前のチームが既に存在します。");return}const n={id:"team_"+Date.now(),name:t};We.push(n),Oe=n.id,await fo(),In(),Ie()}async function fc(){const e=ma(),t=prompt("チーム名を変更してください:",e.name);if(!t||!t.trim())return;const n=t.trim();if(n!==e.name){if(We.some(a=>a.id!==e.id&&a.name===n)){alert("同じ名前のチームが既に存在します。");return}e.name=n,await fo(),In(),Wn(),Ie()}}async function bc(){if(We.length<=1){alert("登録チームが1つのみのため、削除できません。");return}const e=ma(),t=cn();let n=`チーム「${e.name}」を削除しますか？`;if(t.length>0&&(n+=`
※このチームに登録されている ${t.length} 名の選手データも削除されます。`),!confirm(n))return;const a=new Set(t.map(s=>s.id));Et=Et.filter(s=>!a.has(s.id));for(const s of t)await ys(s,!0);We=We.filter(s=>s.id!==e.id),Oe=We[0].id,await fo(),In(),Ie()}function hc(e){Oe=e.target.value;const t=document.getElementById("sim-current-team-label"),n=ma();t&&(t.textContent=`[${n.name}]`),Fe=null,_e=null,nt(),Ie()}async function yc(){const e=ke();if(!e)return;const t=e.name?`${e.name}の基本形`:"基本配置パターン",n=prompt(`初期パターン（テンプレート）の登録名を入力してください:
(例: A軍 守備基本形、DH基本配置、EDH11人打ちなど)`,t);if(!n||!n.trim())return;const a=n.trim(),s={id:"tmpl_"+Date.now(),name:a,ruleMode:Z,edhCount:z,mode:Jt(Z,z),basePositions:JSON.parse(JSON.stringify(e.basePositions||{})),battingOrder:JSON.parse(JSON.stringify(e.battingOrder||{}))};an.push(s),await Ui(),ir(),Ue(`初期パターン「${a}」を登録しました`)}async function xc(e){if(!e)return;const t=an.find(s=>s.id===e);if(!t)return;if(!confirm(`初期パターン「${t.name}」を現在のグラウンドに適用しますか？
（現在のスタメン配置・打順が上書きされます）`)){const s=document.getElementById("sim-template-select-inline");s&&(s.value="");return}const n=ke();n&&(n.basePositions=JSON.parse(JSON.stringify(t.basePositions||{})),n.battingOrder=JSON.parse(JSON.stringify(t.battingOrder||{})),t.ruleMode==="normal"||t.ruleMode==="dh"||t.ruleMode==="edh"?Z=t.ruleMode:t.mode===10?Z="dh":Z="normal",z=bt(t.edhCount||1),n.ruleMode=Z,n.edhCount=z,n.mode=Jt(Z,z),Gt=n.mode,En(n),Z=n.ruleMode,z=n.edhCount,Gt=n.mode,pa(n),Jn(),await Ft(n));const a=document.getElementById("sim-template-select-inline");a&&(a.value=""),nt(),Ie(),Ue(`初期パターン「${t.name}」を適用しました`)}async function vc(){const e=document.getElementById("sim-template-select-inline"),t=e?e.value:"";if(!t){alert("削除したい初期パターンを選択してください。");return}const n=an.find(a=>a.id===t);n&&confirm(`初期パターン「${n.name}」を削除しますか？`)&&(an=an.filter(a=>a.id!==t),await Ui(),ir(),Ue(`初期パターン「${n.name}」を削除しました`))}function wc(){const e=document.getElementById("sim-new-modal");if(!e)return;In(),ir();const t=document.getElementById("new-sim-name");if(t){const d=new Date,i=`${d.getFullYear()}/${String(d.getMonth()+1).padStart(2,"0")}/${String(d.getDate()).padStart(2,"0")}`;t.value=`${i} 練習試合`}const n=document.getElementById("new-sim-team");n&&(n.value=Oe);const a=document.getElementById("new-sim-template");a&&(a.value="");const s=document.querySelector(`input[name="new-sim-dh-mode"][value="${Z}"]`);s&&(s.checked=!0);const r=document.getElementById("new-sim-edh-count-wrap"),o=document.getElementById("new-sim-edh-count");o&&(o.value=String(bt(z))),r&&(Z==="edh"?r.classList.remove("hidden"):r.classList.add("hidden")),e.classList.remove("hidden")}function Fr(){const e=document.getElementById("sim-new-modal");e&&e.classList.add("hidden")}async function Ec(){const e=document.getElementById("new-sim-name"),t=document.getElementById("new-sim-team"),n=document.getElementById("new-sim-template"),a=document.querySelector('input[name="new-sim-dh-mode"]:checked'),s=document.getElementById("new-sim-edh-count"),r=e?e.value.trim():"",o=t?t.value:Oe,d=n?n.value:null,i=a?a.value:"normal",l=s?bt(s.value):1;if(!r){alert("シミュレーションデータ名を入力してください。");return}await Yl(r,o,d,i,l),Fr(),nt(),Ie(),Ue(`「${r}」を作成しました`)}async function $r(){const e=document.getElementById("sim-new-player-input"),t=document.getElementById("sim-new-player-number");if(!e)return;const n=e.value.trim(),a=t?t.value.trim():"";if(!n)return;if(cn().some(o=>o.name===n)){alert("このチームには同じフルネームの選手が既に登録されています。");return}const r={id:"p_"+Date.now()+"_"+Math.random().toString(36).substr(2,5),name:n,number:a,teamId:Oe};Et.push(r),await ys(r),e.value="",t&&(t.value=""),nt(),Ie()}function _c(e){const t=Et.find(o=>o.id===e);if(!t)return;const n=document.getElementById("sim-edit-player-modal"),a=document.getElementById("edit-player-id"),s=document.getElementById("edit-player-name"),r=document.getElementById("edit-player-number");a&&(a.value=t.id),s&&(s.value=t.name),r&&(r.value=t.number||""),n&&n.classList.remove("hidden"),s&&(s.focus(),s.select())}function Hr(){const e=document.getElementById("sim-edit-player-modal");e&&e.classList.add("hidden")}async function Ir(){const e=document.getElementById("edit-player-id"),t=document.getElementById("edit-player-name"),n=document.getElementById("edit-player-number"),a=e?e.value:"",s=t?t.value.trim():"",r=n?n.value.trim():"";if(!a)return;if(!s){alert("選手フルネームを入力してください。");return}const o=Et.find(i=>i.id===a);if(!o)return;if(cn().some(i=>i.id!==a&&i.name===s)){alert("このチームには同じフルネームの別の選手が既に登録されています。");return}o.name=s,o.number=r,await ys(o),Hr(),nt(),Ie()}async function $c(){const e=ke();if(!e){alert("配置データが選択されていません。");return}e.playerSnapshots=or(e,!0),e.headerInfo||(e.headerInfo={}),e.headerInfo.playerSnapshots=e.playerSnapshots,await Ft(e),nt(),Ie(),alert(`配置データ「${e.name||"現在のデータ"}」の選手情報（氏名・背番号）をマスターの最新データで上書き更新しました。`)}async function Ic(e){const t=Et.find(n=>n.id===e);if(t&&confirm(`選手「${t.name}」を削除しますか？
（データベースの全データ配置・交代設定からも削除されます）`)){Et=Et.filter(n=>n.id!==e),await ys(t,!0);for(const n of et){let a=!1;if(n.basePositions||(n.basePositions={}),Object.keys(n.basePositions).forEach(s=>{n.basePositions[s]===e&&(n.basePositions[s]=null,a=!0)}),n.battingOrder&&Object.keys(n.battingOrder).forEach(s=>{n.battingOrder[s]===e&&(delete n.battingOrder[s],a=!0)}),n.customSubstitutions){const s=n.customSubstitutions.length;n.customSubstitutions=n.customSubstitutions.filter(r=>r.type==="sub"?r.details.outPlayerId!==e&&r.details.inPlayerId!==e:!0),n.customSubstitutions.length!==s&&(a=!0)}a&&await Ft(n)}Fe===e&&(Fe=null,_e=null),nt(),Ie()}}function Sc(){const e=ke();if(!e||!e.id){Ue("名称変更する保存データが選択されていません。",!0);return}const t=document.getElementById("sim-rename-pattern-modal"),n=document.getElementById("rename-pattern-input");n&&(n.value=e.name||""),t&&t.classList.remove("hidden"),n&&(n.focus(),n.select())}function _a(){const e=document.getElementById("sim-rename-pattern-modal");e&&e.classList.add("hidden")}async function ni(){const e=ke();if(!e||!e.id){_a();return}const t=document.getElementById("rename-pattern-input"),n=t?t.value.trim():"";if(!n){alert("保存データ名を入力してください。");return}if(n===e.name){_a();return}const a=e.name,s=e.updated_at;e.name=n,e.updated_at=new Date().toISOString();const r=await is(e);if(r){e.name=a,e.updated_at=s,alert(`名称変更の保存に失敗しました。
エラー詳細: ${r.message||r}`);return}Wn();const o=document.getElementById("sim-pattern-select");o&&(o.value=e.id),_a(),Ue(`名称を「${n}」に変更しました`)}async function kc(){const e=document.getElementById("sim-pattern-select");if(!e)return;const t=e.value;let n=!1,a=null,s="";const r=ke();if(t){const o=et.find(l=>l.id===t),d=o?o.name:r?r.name:"";confirm(`現在「${d}」が選択されています。
このデータに上書き保存しますか？
（「キャンセル」を選ぶと新規保存になります）`)&&(n=!0,s=d,a=t)}if(!n){const o=r?r.name:"新規配置データ",d=prompt("保存名を入力してください：",o);if(!d)return;if(s=d.trim(),!s){alert("有効な保存名を入力してください。");return}}try{if(n&&a){if(r){r.name=s,r.teamId=Oe,r.ruleMode=Z,r.edhCount=z,r.mode=Jt(Z,z),r.updated_at=new Date().toISOString();const d=await is(r);if(d)throw d;const i=et.findIndex(l=>l.id===r.id);i>0&&(et.splice(i,1),et.unshift(r)),Ue(`データ「${s}」を上書き保存しました`)}}else{const d="pat_"+Date.now(),i=ma(),l=new Date().toISOString(),c=En({id:d,name:s,teamId:Oe,ruleMode:Z,edhCount:z,mode:Jt(Z,z),created_at:l,updated_at:l,basePositions:r?{...r.basePositions||{}}:{},customSubstitutions:r?JSON.parse(JSON.stringify(r.customSubstitutions||[])):[],battingOrder:r?{...r.battingOrder||{}}:{},playerSnapshots:r&&r.playerSnapshots?{...r.playerSnapshots}:or(r),headerInfo:r?JSON.parse(JSON.stringify(r.headerInfo||{})):{date:"",tournament:"",teamHome:i.name||"ありんこアントス",teamVisitor:"",manager:"",captain:"",scorer:"",stadium:"",time:""}});et.unshift(c),jt=d;const u=await is(c);if(u)throw u;Ue(`データ「${s}」を保存しました`)}Wn();const o=document.getElementById("sim-pattern-select");o&&(o.value=jt),Ie()}catch(o){console.error("Save pattern error:",o),alert(`保存に失敗しました。
エラー詳細: ${o.message||o}`)}}async function Lc(){const e=ke();if(!e||!e.id){alert("削除する配置データが選択されていません。");return}if(!confirm(`配置データ「${e.name}」を削除しますか？
（データベースから削除されます）`))return;et=et.filter(n=>n.id!==jt);const t=await is(e,!0);if(et.length>0){jt=et[0].id;const n=et[0];Z=n.ruleMode||"normal",z=bt(n.edhCount||1),Gt=Jt(Z,z),n.teamId&&We.some(a=>a.id===n.teamId)&&(Oe=n.teamId,In())}else jt="",Za=null,Z="normal",z=1,Gt=9;Wn(),t?alert(`データ「${e.name}」のデータベースからの削除に失敗しました。
エラー詳細: ${t.message||t}`):Ue(`データ「${e.name}」を削除しました`),Fe=null,_e=null,Jn(),nt(),Ie()}async function Bc(e){const t=e.target.value;if(!t)jt="",Za=null,Fe=null,_e=null,nt(),Ie();else{jt=t;const n=ke();n&&(Z=n.ruleMode||"normal",z=bt(n.edhCount||1),Gt=Jt(Z,z),n.teamId&&We.some(a=>a.id===n.teamId)&&(Oe=n.teamId,In())),Fe=null,_e=null,Jn(),nt(),Ie()}}function Ac(){const e=ke();if(!e)return;const t=xs(e),n=vs(e),a=e.headerInfo||{};document.getElementById("member-input-date").value=a.date||"",document.getElementById("member-input-tournament").value=a.tournament||"",document.getElementById("member-input-team-home").value=a.teamHome||"ありんこアントス",document.getElementById("member-input-team-visitor").value=a.teamVisitor||"",document.getElementById("member-input-manager").value=a.manager||"",document.getElementById("member-input-captain").value=a.captain||"",document.getElementById("member-input-scorer").value=a.scorer||"",document.getElementById("member-input-stadium").value=a.stadium||"",document.getElementById("member-input-time").value=a.time||"",zi(e,t,n);const s=document.getElementById("sim-member-modal");s&&s.classList.remove("hidden")}function Tc(){const e=ke();if(!e)return;e.headerInfo||(e.headerInfo={}),e.headerInfo.date=document.getElementById("member-input-date").value.trim(),e.headerInfo.tournament=document.getElementById("member-input-tournament").value.trim(),e.headerInfo.teamHome=document.getElementById("member-input-team-home").value.trim(),e.headerInfo.teamVisitor=document.getElementById("member-input-team-visitor").value.trim(),e.headerInfo.manager=document.getElementById("member-input-manager").value.trim(),e.headerInfo.captain=document.getElementById("member-input-captain").value.trim(),e.headerInfo.scorer=document.getElementById("member-input-scorer").value.trim(),e.headerInfo.stadium=document.getElementById("member-input-stadium").value.trim(),e.headerInfo.time=document.getElementById("member-input-time").value.trim(),Ft(e);const t=xs(e),n=vs(e);zi(e,t,n)}function zi(e,t,n){const a=e.ruleMode||Z,s=e.edhCount||z,r=Ln(a,s),o=Oa(a,s),d=e.headerInfo||{};let i=`【 メンバー表 (Ants) 】
`;i+=`形式: ${go(a,s)}
`,i+=`日時: ${d.date||"未設定"}  時間: ${d.time||"未設定"}
`,i+=`大会: ${d.tournament||"未設定"}  球場: ${d.stadium||"未設定"}
`,i+=`対戦: ${d.teamHome||"未設定"} vs ${d.teamVisitor||"未設定"}
`,i+=`監督: ${d.manager||"未設定"}  主将: ${d.captain||"未設定"}  スコアラー: ${d.scorer||"未設定"}
`,i+=`------------------------------------

`,i+=`◆ スターティングメンバー (打順順)
`;const l=o.length,c=e.basePositions||{},u={};o.forEach(g=>{const m=c[g];m&&(u[m]=g)});for(let g=1;g<=l;g++){const m=e.battingOrder[g];if(m){const h=tt(m,e),v=u[m];if(h&&v){const E=Pn(v,s),k=h.number?` [#${h.number}]`:"";i+=`${g}. [${E}] ${Lt(v,s)} : ${h.name}${k}
`}}}if(a==="dh"){const g=c.p;if(g){const m=tt(g,e);if(m){const h=m.number?` [#${m.number}]`:"";i+=`投. [1] 投手 (守備専任) : ${m.name}${h}
`}}else i+=`投. [1] 投手 (守備専任) : (未配置)
`}i+=`
◆ 控え選手 (ベンチ)
`;const p=new Set(Object.values(t).filter(Boolean)),f=cn().filter(g=>!p.has(g.id)&&!n.has(g.id));f.length===0?i+=`(なし)
`:f.forEach(g=>{const m=tt(g.id,e),h=m.number?` [#${m.number}]`:"";i+=`・${m.name}${h}
`}),i+=`
◆ 交代履歴
`;const b=(e.customSubstitutions||[]).filter(g=>g.active);if(b.length===0)i+=`(なし: 基本配置のままです)
`;else{let g={...e.basePositions||{}};b.forEach((m,h)=>{const v=bo(m,g,!1,e);i+=`${h+1}. [${v.code}] ${v.fullDesc}
`,rr(g,m,r)})}const y=document.getElementById("sim-member-text");y&&(y.value=i)}function Cc(){const e=document.getElementById("sim-member-text");e&&(e.select(),e.setSelectionRange(0,e.value.length),navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e.value).then(()=>Ue("メンバー表をコピーしました")).catch(()=>{document.execCommand("copy"),Ue("メンバー表をコピーしました")}):(document.execCommand("copy"),Ue("メンバー表をコピーしました")))}function ai(){const e=document.getElementById("sim-member-modal");e&&e.classList.add("hidden")}function Dc(){const e=ke();if(!e)return;const t=e.ruleMode||Z,n=e.edhCount||z,a=xs(e),s=vs(e),r=Oa(t,n),o=e.headerInfo||{},d=e.basePositions||{},i={};r.forEach($=>{const _=d[$];_&&(i[_]=$)});const l=r.length,c=[];for(let $=1;$<=l;$++){const _=e.battingOrder[$],S=_?tt(_,e):null,x=_?i[_]:null;_&&S&&x?c.push({order:String($),posNum:Pn(x,n),name:S.name,number:S.number||"",isDefenseOnly:!1}):c.push({order:String($),posNum:"",name:"",number:"",isDefenseOnly:!1})}for(;c.length<l;)c.push({order:String(c.length+1),posNum:"",name:"",number:"",isDefenseOnly:!1});if(t==="dh"){const $=d.p?tt(d.p,e):null;c.push({order:"投",posNum:"1",name:$?$.name:"",number:$&&$.number||"",isDefenseOnly:!0})}let u=0;(t==="normal"||t==="dh"||t==="edh"&&l<=11)&&(u=1);const p=c.length+u,f=new Set(Object.values(a).filter(Boolean)),b=cn().filter($=>!f.has($.id)&&!s.has($.id));let y=7.2,g=14,m=6,h=5.6;p===11?(y=6.6,g=13,m=6,h=5.4):p>=12&&p<=14?(y=5.6,g=12,m=Math.min(6,Math.max(4,Math.ceil(b.length/2))),h=5):p>=15&&(y=4.5,g=10,m=Math.min(6,Math.max(3,Math.ceil(b.length/2))),h=4.4);const v=[];for(let $=0;$<m;$++){const _=$*2,S=$*2+1,x=b[_],I=b[S],w=x?tt(x.id,e):null,B=I?tt(I.id,e):null;v.push({leftName:w?w.name:"",leftNumber:w&&w.number||"",rightName:B?B.name:"",rightNumber:B&&B.number||""})}let E="";for(let $=1;$<=4;$++){let _="";c.forEach(x=>{const I=String(x.posNum||"").length>=3?"cell-pos cell-pos-long":"cell-pos",w=x.isDefenseOnly?' class="row-defense-only"':"";_+=`
                <tr${w}>
                    <td class="cell-order">${ge(String(x.order))}</td>
                    <td class="${I}">${ge(String(x.posNum))}</td>
                    <td class="cell-name">${ge(x.name)}</td>
                    <td class="cell-number">${ge(String(x.number))}</td>
                </tr>
            `});for(let x=0;x<u;x++)_+='<tr><td class="cell-order"></td><td class="cell-pos"></td><td class="cell-name"></td><td class="cell-number"></td></tr>';let S="";v.forEach(x=>{S+=`
                <tr>
                    <td class="cell-bench-name">${ge(x.leftName)}</td>
                    <td class="cell-bench-num">${x.leftNumber}</td>
                    <td class="cell-bench-name">${ge(x.rightName)}</td>
                    <td class="cell-bench-num">${x.rightNumber}</td>
                </tr>
            `}),E+=`
            <div class="sheet-card">
                <div class="card-page-idx">(${$}/4)</div>
                <div class="card-title">メンバー表</div>
                
                <div class="header-table-wrapper">
                    <!-- 1行目: 日付・大会名 -->
                    <table class="table-header table-header-top">
                        <tr>
                            <td class="cell-date font-variable">${ge(o.date||"")}</td>
                            <td class="cell-tournament font-variable">${ge(o.tournament||"")}</td>
                        </tr>
                    </table>
                    <!-- 2行目: 自チーム・相手チーム -->
                    <table class="table-header table-header-bottom">
                        <tr>
                            <td class="cell-team-label-l cell-label-vertical"><span class="label-v-wrap">チーム</span></td>
                            <td class="cell-team-val font-variable">${ge(o.teamHome||"")}</td>
                            <td class="cell-team-label-r cell-label-vertical"><span class="label-v-wrap">相手チーム</span></td>
                            <td class="cell-team-val font-variable">${ge(o.teamVisitor||"")}</td>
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
                        ${_}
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
                        ${S}
                    </tbody>
                </table>
                
                <table class="table-footer">
                    <tr>
                        <td class="footer-label">監督</td>
                        <td class="footer-val font-variable">${ge(o.manager||"")}</td>
                        <td class="footer-label">主将</td>
                        <td class="footer-val font-variable">${ge(o.captain||"")}</td>
                        <td class="footer-label font-sans leading-none" style="font-size: 6.5px; padding: 0; text-align: center; white-space: nowrap;"><span style="display: inline-block; transform: scaleX(0.75); transform-origin: center;">スコアラー</span></td>
                        <td class="footer-val font-variable">${ge(o.scorer||"")}</td>
                    </tr>
                    <tr>
                        <td class="footer-label">球場</td>
                        <td colspan="3" class="footer-val font-variable">${ge(o.stadium||"")}</td>
                        <td class="footer-label">時間</td>
                        <td class="footer-val font-variable">${ge(o.time||"")}</td>
                    </tr>
                </table>
            </div>
        `}const k=window.open("","_blank");if(!k){alert("ポップアップブロックが有効になっているため、印刷用画面を開けませんでした。許可してください。");return}k.document.write(`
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
                    height: ${y}mm;
                }
                .cell-order {
                    font-size: ${Math.max(9,g-2)}px;
                }
                .cell-pos {
                    font-size: ${g}px;
                }
                .cell-pos-long {
                    font-size: ${Math.min(10,Math.max(8,g-2))}px;
                    letter-spacing: -0.5px;
                    white-space: nowrap;
                }
                .cell-name {
                    font-size: ${g}px;
                }
                .cell-number {
                    font-size: ${g}px;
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
                    height: ${h}mm;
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
                ${E}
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
    `),k.document.close()}function Nc(){const e=ke();if(!e)return;En(e);const t={version:"ants-sim-3.0",players:Et,pattern:e},n=new Blob([JSON.stringify(t,null,2)],{type:"application/json"}),a=URL.createObjectURL(n),s=document.createElement("a");s.href=a,s.download=`ants_positions_${e.name.replace(/[\s/\\?%*:|"<>\.]/g,"_")}.json`,document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL(a)}function Mc(e){const t=e.target.files[0];if(!t)return;const n=new FileReader;n.onload=async function(a){try{const s=JSON.parse(a.target.result);if(s.version!=="ants-sim-3.0"&&s.version!=="ants-sim-2.0"&&s.version!=="ants-sim-1.0"){alert("ファイル形式が正しくありません。");return}if(confirm(`インポートを実行しますか？
※既存の選手リストと配置データがマージ/追加されます。`)){for(const o of s.players||[])Et.some(d=>d.id===o.id||d.name===o.name)||(Et.push({...o,teamId:o.teamId||Oe}),await ys(o));let r;if(s.version==="ants-sim-3.0")r=En({...s.pattern,id:"pat_"+Date.now(),name:(s.pattern.name||"データ")+" (インポート)",teamId:s.pattern.teamId||Oe});else if(s.version==="ants-sim-2.0")r=En({...s.pattern,id:"pat_"+Date.now(),name:(s.pattern.name||"データ")+" (インポート)",teamId:s.pattern.teamId||Oe,mode:s.pattern.mode||9,battingOrder:{},headerInfo:{}});else{const o=s.pattern,d=o.innings&&o.innings[0]?o.innings[0].positions:{};r=En({id:"pat_"+Date.now(),name:(o.name||"データ")+" (旧移行)",teamId:Oe,mode:o.mode||9,basePositions:d,customSubstitutions:[],battingOrder:{},headerInfo:{}})}et.unshift(r),jt=r.id,Z=r.ruleMode,z=r.edhCount,Gt=r.mode,await Ft(r),Wn(),Jn(),nt(),Ie(),Ue("インポートが完了しました")}}catch(s){console.error(s),alert("ファイルの読み込みに失敗しました。")}e.target.value=""},n.readAsText(t)}function Pc(){var o,d,i,l,c,u,p,f,b,y,g,m,h,v,E,k,$,_,S,x,I,w,B,N,D,P,F,T,L,R,M,q,V,U,K,A,j,W,de,re,le,ce,be,oe,Ge,$e,ht,ct,at,yt,st,Qe,Te,je,Ve,te;if(Yo)return;Yo=!0;const e=document.getElementById("btn-toggle-players-panel"),t=document.getElementById("players-panel-content"),n=document.getElementById("icon-toggle-players");e&&t&&n&&(e.addEventListener("click",()=>{const we=t.classList.toggle("hidden");n.textContent=we?"▼":"▲",localStorage.setItem("ants_sim_players_panel_collapsed",we?"true":"false")}),localStorage.getItem("ants_sim_players_panel_collapsed")==="true"&&(t.classList.add("hidden"),n.textContent="▼"));const a=document.getElementById("btn-toggle-sim-tools"),s=document.getElementById("sim-tools-drawer");a&&s&&a.addEventListener("click",()=>{const Y=s.classList.toggle("hidden");s.classList.toggle("flex",!Y),a.setAttribute("aria-expanded",Y?"false":"true"),a.textContent=Y?"⚙️ その他 ▼":"⚙️ 閉じる ▲"}),(o=document.getElementById("btn-cancel-sim-selection"))==null||o.addEventListener("click",()=>{Fe=null,_e=null,Ie()}),(d=document.getElementById("tab-btn-setup"))==null||d.addEventListener("click",()=>js("setup")),(i=document.getElementById("tab-btn-subrules"))==null||i.addEventListener("click",()=>js("subrules")),(l=document.getElementById("rule-type-select"))==null||l.addEventListener("change",Y=>{const we=Y.target.value;document.getElementById("form-sub").classList.add("hidden"),document.getElementById("form-rotation").classList.add("hidden"),we==="sub"?document.getElementById("form-sub").classList.remove("hidden"):we==="rotation"&&document.getElementById("form-rotation").classList.remove("hidden")}),(c=document.getElementById("btn-export-member-table"))==null||c.addEventListener("click",Ac),(u=document.getElementById("btn-copy-member-text"))==null||u.addEventListener("click",Cc),(p=document.getElementById("btn-close-member-modal"))==null||p.addEventListener("click",ai),(f=document.getElementById("btn-close-member-modal-footer"))==null||f.addEventListener("click",ai),(b=document.getElementById("btn-print-member-table"))==null||b.addEventListener("click",Dc),["member-input-date","member-input-tournament","member-input-team-home","member-input-team-visitor","member-input-manager","member-input-captain","member-input-scorer","member-input-stadium","member-input-time"].forEach(Y=>{var we;(we=document.getElementById(Y))==null||we.addEventListener("input",Tc)}),(y=document.getElementById("btn-create-sub-rule"))==null||y.addEventListener("click",ic),(g=document.getElementById("btn-add-sim-player"))==null||g.addEventListener("click",$r),(m=document.getElementById("sim-new-player-input"))==null||m.addEventListener("keypress",Y=>{Y.key==="Enter"&&$r()}),(h=document.getElementById("sim-new-player-number"))==null||h.addEventListener("keypress",Y=>{Y.key==="Enter"&&$r()}),(v=document.getElementById("sim-team-select"))==null||v.addEventListener("change",hc),(E=document.getElementById("btn-add-sim-team"))==null||E.addEventListener("click",gc),(k=document.getElementById("btn-edit-sim-team"))==null||k.addEventListener("click",fc),($=document.getElementById("btn-delete-sim-team"))==null||$.addEventListener("click",bc),(_=document.getElementById("sim-template-select-inline"))==null||_.addEventListener("change",Y=>xc(Y.target.value)),(S=document.getElementById("btn-save-as-template"))==null||S.addEventListener("click",yc),(x=document.getElementById("btn-delete-template"))==null||x.addEventListener("click",vc),(I=document.getElementById("btn-open-new-sim-modal"))==null||I.addEventListener("click",wc),(w=document.getElementById("btn-close-new-sim-modal"))==null||w.addEventListener("click",Fr),(B=document.getElementById("btn-close-new-sim-modal-footer"))==null||B.addEventListener("click",Fr),(N=document.getElementById("btn-create-new-sim"))==null||N.addEventListener("click",Ec),document.querySelectorAll('input[name="new-sim-dh-mode"]').forEach(Y=>{Y.addEventListener("change",()=>{const we=document.getElementById("new-sim-edh-count-wrap");if(!we)return;const O=document.querySelector('input[name="new-sim-dh-mode"]:checked');O&&O.value==="edh"?we.classList.remove("hidden"):we.classList.add("hidden")})}),(D=document.getElementById("sim-pattern-select"))==null||D.addEventListener("change",Bc),(P=document.getElementById("btn-save-sim-pattern"))==null||P.addEventListener("click",kc),(F=document.getElementById("btn-delete-sim-pattern"))==null||F.addEventListener("click",Lc),(T=document.getElementById("btn-refresh-sim-pattern"))==null||T.addEventListener("click",$c),(L=document.getElementById("btn-rename-sim-pattern"))==null||L.addEventListener("click",Sc),(R=document.getElementById("btn-close-rename-pattern-modal"))==null||R.addEventListener("click",_a),(M=document.getElementById("btn-close-rename-pattern-modal-footer"))==null||M.addEventListener("click",_a),(q=document.getElementById("btn-save-rename-pattern"))==null||q.addEventListener("click",ni),(V=document.getElementById("rename-pattern-input"))==null||V.addEventListener("keypress",Y=>{Y.key==="Enter"&&ni()}),(U=document.getElementById("sim-rename-pattern-modal"))==null||U.addEventListener("click",Y=>{Y.target.id==="sim-rename-pattern-modal"&&_a()}),(K=document.getElementById("btn-close-picker-modal"))==null||K.addEventListener("click",va),(A=document.getElementById("sim-position-picker-modal"))==null||A.addEventListener("click",Y=>{Y.target.id==="sim-position-picker-modal"&&va()}),(j=document.getElementById("btn-picker-clear"))==null||j.addEventListener("click",async()=>{if(!Mn)return;const Y=Mn;va(),await ti(Y),Ue(`${Lt(Y)}の選手をベンチに戻しました`)}),(W=document.getElementById("btn-picker-swap-mode"))==null||W.addEventListener("click",()=>{if(!Mn)return;const Y=ke(),we=Mn,O=Y&&Y.basePositions?Y.basePositions[we]:null;va(),O&&(Fe=O,_e=we,Ie())}),(de=document.getElementById("btn-close-edit-player-modal"))==null||de.addEventListener("click",Hr),(re=document.getElementById("btn-close-edit-player-modal-footer"))==null||re.addEventListener("click",Hr),(le=document.getElementById("btn-save-edit-player"))==null||le.addEventListener("click",Ir),(ce=document.getElementById("edit-player-name"))==null||ce.addEventListener("keypress",Y=>{Y.key==="Enter"&&Ir()}),(be=document.getElementById("edit-player-number"))==null||be.addEventListener("keypress",Y=>{Y.key==="Enter"&&Ir()}),(oe=document.getElementById("btn-sim-mode-normal"))==null||oe.addEventListener("click",()=>_r("normal")),(Ge=document.getElementById("btn-sim-mode-dh"))==null||Ge.addEventListener("click",()=>_r("dh")),($e=document.getElementById("btn-sim-mode-edh"))==null||$e.addEventListener("click",()=>_r("edh")),(ht=document.getElementById("btn-edh-dec"))==null||ht.addEventListener("click",()=>Ja(z-1)),(ct=document.getElementById("btn-edh-inc"))==null||ct.addEventListener("click",()=>Ja(z+1)),(at=document.getElementById("btn-edh-dec-inline"))==null||at.addEventListener("click",()=>Ja(z-1)),(yt=document.getElementById("btn-edh-inc-inline"))==null||yt.addEventListener("click",()=>Ja(z+1)),(st=document.getElementById("btn-edh-all"))==null||st.addEventListener("click",Ql),(Qe=document.getElementById("btn-export-sim"))==null||Qe.addEventListener("click",Nc),(Te=document.getElementById("import-sim-input"))==null||Te.addEventListener("change",Mc),(je=document.getElementById("btn-back-to-menu-sim"))==null||je.addEventListener("click",()=>{Fe=null,_e=null,ue("app-menu-view")}),(Ve=document.getElementById("btn-logout-sim"))==null||Ve.addEventListener("click",()=>{var Y;(Y=document.getElementById("btn-logout"))==null||Y.click()}),(te=document.getElementById("sim-bench-list"))==null||te.addEventListener("click",Y=>{Y.target.id==="sim-bench-list"&&Fe&&_e!=="players-list"&&_e!=="bench"&&ti(_e)})}function ge(e){return typeof e!="string"?"":e.replace(/[&<>'"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[t]||t)}let Wi=null,On=null,ra=!1;const oa="ants_surveys_v1",$a="ants_survey_responses_v1";let Ee=[],qe=[];const si=[{id:"survey_sample_1",title:"【夏季合宿】参加日程調整 & お弁当・合宿Tシャツ注文とりまとめ",description:`少年野球チーム Arinko Ants 夏季合宿（8月開催）の出欠日程および備品・お弁当の事前注文確認です。
**1回の送信で、保護者様ご本人と選手（兄弟含む）全員分の出欠・注文をまとめてご登録いただけます。**
ご不明な点がありましたら役員までお問い合わせください。`,status:"active",deadline:"2026-07-20 23:59",public_results:!0,enable_schedule:!0,schedule_options:["8/8(土) 午前 (練習・遠征)","8/8(土) 午後 (練習試合・BBQ)","8/8(土) 宿泊","8/9(日) 終日 (紅白戦・グラウンド納め)"],enable_family:!0,enable_orders:!0,order_items:[{id:"item_lunch_sat",name:"8/8(土) 選手・保護者弁当",price:650,max:10},{id:"item_lunch_sun",name:"8/9(日) 選手・保護者弁当",price:650,max:10},{id:"item_tshirt",name:"合宿記念チームTシャツ",price:2200,max:5},{id:"item_cap",name:" Ants オリジナル冷感タオル",price:800,max:5}],questions:[{id:"q_attendance",type:"single",title:"合宿全体の参加可否をお選びください",required:!0,options:[{label:"参加する（部分参加含む）",skip_to:null},{label:"不参加（全日程）",skip_to:"q_remarks"}],help:"不参加を選択された場合、日程詳細およびお弁当等の注文設問はスキップされます。"},{id:"q_transport",type:"single",title:"現地までの移動手段について",required:!1,options:[{label:"配車（チーム車）を利用希望",skip_to:null},{label:"自車で現地直行（他メンバー同乗可）",skip_to:null},{label:"自車で現地直行（家族のみ）",skip_to:null}],help:""},{id:"q_remarks",type:"text",title:"特記事項・アレルギー・連絡事項など",required:!1,options:[],help:"食物アレルギーや遅刻・早退のご予定等があればご記入ください。"}],created_by:"役員会",created_at:"2026-06-01",updated_at:"2026-06-01"}],ri=[{id:"resp_sample_1",survey_id:"survey_sample_1",respondent_name:"菱沼 (保護者)",family_members:[{name:"菱沼 健一 (保護者・指導者)",role:"保護者"},{name:"菱沼 翔太 (6年・主将)",role:"選手"}],schedules:{"8/8(土) 午前 (練習・遠征)":"○","8/8(土) 午後 (練習試合・BBQ)":"○","8/8(土) 宿泊":"○","8/9(日) 終日 (紅白戦・グラウンド納め)":"○"},answers:{q_attendance:"参加する（部分参加含む）",q_transport:"自車で現地直行（他メンバー同乗可）",q_remarks:"車出し可能です。道具車としても利用できます。"},orders:{item_lunch_sat:2,item_lunch_sun:2,item_tshirt:1,item_cap:2},total_amount:6400,created_at:"2026-06-02 10:15"}];async function Rc({supabaseClient:e,currentUser:t,currentUserRole:n,canManageInfo:a=null}){Wi=e,On=t,a!==null?ra=a:ra=n==="admin"||(t==null?void 0:t.can_edit_info)===!0||n==="leader"&&(t==null?void 0:t.can_edit_info)!==!1,await qr(),ra&&Oc(),Qi(),ga()}async function Oc(){const e=Fa();if(e)try{const t=localStorage.getItem(oa);if(t){const n=JSON.parse(t);Array.isArray(n)&&n.length>0&&(await e.from("master_data").upsert({key:"ANTS_SURVEYS",data:n}),console.log("Auto-synced surveys to master_data:",n.length))}}catch(t){console.warn("Auto-sync surveys to DB failed:",t)}}function Fa(){return Wi||window.supabaseClient||null}async function qr(){let e=!1,t=!1;const n=Fa();if(n){try{const{data:a,error:s}=await n.from("surveys").select("*").order("created_at",{ascending:!1});!s&&a&&a.length>0&&(Ee=a,e=!0)}catch(a){console.warn("Supabase surveys load failed, trying master_data fallback:",a)}if(!e)try{const{data:a,error:s}=await n.from("master_data").select("data").eq("key","ANTS_SURVEYS");!s&&a&&a.length>0&&Array.isArray(a[0].data)&&a[0].data.length>0&&(Ee=a[0].data,e=!0)}catch(a){console.warn("Supabase master_data ANTS_SURVEYS load skipped:",a)}try{const{data:a,error:s}=await n.from("survey_responses").select("*").order("created_at",{ascending:!1});!s&&a&&a.length>0&&(qe=a,t=!0)}catch(a){console.warn("Supabase survey_responses load failed, trying master_data fallback:",a)}if(!t)try{const{data:a,error:s}=await n.from("master_data").select("data").eq("key","ANTS_SURVEY_RESPONSES");!s&&a&&a.length>0&&Array.isArray(a[0].data)&&(qe=a[0].data,t=!0)}catch(a){console.warn("Supabase master_data ANTS_SURVEY_RESPONSES load skipped:",a)}}if(e)try{localStorage.setItem(oa,JSON.stringify(Ee))}catch{}else try{const a=localStorage.getItem(oa);a?Ee=JSON.parse(a):(Ee=[...si],localStorage.setItem(oa,JSON.stringify(Ee)))}catch{Ee=[...si]}if(t)try{localStorage.setItem($a,JSON.stringify(qe))}catch{}else try{const a=localStorage.getItem($a);a?qe=JSON.parse(a):(qe=[...ri],localStorage.setItem($a,JSON.stringify(qe)))}catch{qe=[...ri]}}async function Ji(e,t=!1){const n=Ee.findIndex(s=>s.id===e.id);n>=0?Ee[n]=e:Ee.unshift(e);try{localStorage.setItem(oa,JSON.stringify(Ee))}catch(s){console.error(s)}const a=Fa();if(a){try{t?await a.from("surveys").insert([e]):await a.from("surveys").update(e).eq("id",e.id)}catch(s){console.warn("Supabase survey table save skipped:",s)}try{await a.from("master_data").upsert({key:"ANTS_SURVEYS",data:Ee})}catch(s){console.warn("Supabase master_data ANTS_SURVEYS upsert failed:",s)}}}async function Fc(e){Ee=Ee.filter(n=>n.id!==e),qe=qe.filter(n=>n.survey_id!==e);try{localStorage.setItem(oa,JSON.stringify(Ee)),localStorage.setItem($a,JSON.stringify(qe))}catch(n){console.error(n)}const t=Fa();if(t){try{await t.from("survey_responses").delete().eq("survey_id",e),await t.from("surveys").delete().eq("id",e)}catch{}try{await t.from("master_data").upsert({key:"ANTS_SURVEYS",data:Ee}),await t.from("master_data").upsert({key:"ANTS_SURVEY_RESPONSES",data:qe})}catch{}}}async function Hc(e){const t=qe.findIndex(s=>s.id===e.id),n=t>=0;n?qe[t]=e:qe.unshift(e);try{localStorage.setItem($a,JSON.stringify(qe))}catch(s){console.error(s)}const a=Fa();if(a){try{n?await a.from("survey_responses").update(e).eq("id",e.id):await a.from("survey_responses").insert([e])}catch(s){console.warn("Supabase survey_responses table save skipped:",s)}try{await a.from("master_data").upsert({key:"ANTS_SURVEY_RESPONSES",data:qe})}catch(s){console.warn("Supabase master_data ANTS_SURVEY_RESPONSES upsert failed:",s)}}}async function qc(e){qe=qe.filter(n=>n.id!==e);try{localStorage.setItem($a,JSON.stringify(qe))}catch(n){console.error(n)}const t=Fa();if(t){try{await t.from("survey_responses").delete().eq("id",e)}catch{}try{await t.from("master_data").upsert({key:"ANTS_SURVEY_RESPONSES",data:qe})}catch{}}Ta&&lr(Ta.id),ga()}function ga(){const e=document.getElementById("info-surveys-container"),t=document.getElementById("info-surveys-empty"),n=document.getElementById("btn-survey-new");if(e){if(n&&(ra?n.classList.remove("hidden"):n.classList.add("hidden")),Ee.length===0){e.innerHTML="",t&&t.classList.remove("hidden");return}t&&t.classList.add("hidden"),e.innerHTML=Ee.map(a=>{const s=qe.filter(l=>l.survey_id===a.id),r=s.length,o=s.reduce((l,c)=>l+(Number(c.total_amount)||0),0);let d="";a.status==="active"?d='<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">🟢 受付中</span>':a.status==="closed"?d='<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-gray-100 text-gray-700 border border-gray-200">⚪ 締切済み</span>':d='<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">🟡 下書き</span>';const i=[];return a.enable_schedule&&i.push("📅 日程調整"),a.enable_family&&i.push("👨‍👩‍👧 家族一括"),a.enable_orders&&i.push("🛒 注文集計"),`
            <div class="bg-white rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-3">
                        ${d}
                        <span class="text-xs text-gray-400 font-mono">期限: ${a.deadline||"なし"}</span>
                    </div>
                    <h3 class="text-base font-bold text-gray-900 mb-2 leading-snug">
                        ${ve(a.title)}
                    </h3>
                    <p class="text-xs text-gray-600 line-clamp-2 mb-3 leading-relaxed">
                        ${ve(a.description||"")}
                    </p>
                    <div class="flex flex-wrap gap-1.5 mb-4">
                        ${i.map(l=>`<span class="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-gray-100 text-gray-600 border border-gray-200">${l}</span>`).join("")}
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
                        ${ra?`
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
        `}).join(""),e.querySelectorAll(".btn-survey-respond").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id");Ia(s)})}),e.querySelectorAll(".btn-survey-share").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id");Vc(s)})}),e.querySelectorAll(".btn-survey-results").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id");lr(s)})}),ra&&(e.querySelectorAll(".btn-survey-duplicate").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id");await jc(s)})}),e.querySelectorAll(".btn-survey-edit").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id"),r=Ee.find(o=>o.id===s);r&&Ki(r)})}),e.querySelectorAll(".btn-survey-delete").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id"),r=Ee.find(o=>o.id===s);r&&confirm(`アンケート「${r.title}」と、そのすべての回答データを削除しますか？`)&&(await Fc(s),ga())})}))}}async function jc(e){const t=Ee.find(s=>s.id===e);if(!t)return;const n=`survey_${Date.now()}`,a=JSON.parse(JSON.stringify(t));if(a.id=n,a.title=`(複製) ${t.title}`,a.created_at=new Date().toISOString(),a.status=t.status||"active",a.questions&&Array.isArray(a.questions)){const s={};a.questions.forEach((r,o)=>{const d=r.id,i=`q_${Date.now()}_${o+1}`;s[d]=i,r.id=i}),a.questions.forEach(r=>{r.options&&Array.isArray(r.options)&&r.options.forEach(o=>{o.skip_to&&s[o.skip_to]&&(o.skip_to=s[o.skip_to])})})}a.order_items&&Array.isArray(a.order_items)&&a.order_items.forEach((s,r)=>{s.id=`item_${Date.now()}_${r+1}`}),await Ji(a,!0),ga(),alert(`アンケート「${a.title}」を作成（複製）しました！`)}function Uc(e){try{const t={id:e.id,title:e.title,description:e.description,deadline:e.deadline,public_results:e.public_results,enable_schedule:e.enable_schedule,schedule_options:e.schedule_options,enable_family:e.enable_family,enable_orders:e.enable_orders,order_items:e.order_items,questions:e.questions},n=JSON.stringify(t);return btoa(encodeURIComponent(n).replace(/%([0-9A-F]{2})/g,(a,s)=>String.fromCharCode("0x"+s)))}catch(t){return console.warn("Survey encode error:",t),""}}function Gc(e){if(!e)return null;try{let t=decodeURIComponent(e).trim();t=t.replace(/ /g,"+"),t=t.replace(/-/g,"+").replace(/_/g,"/");const n=t.length%4;n===2?t+="==":n===3?t+="=":n===1&&(t+="===");const a=atob(t),s=decodeURIComponent(Array.prototype.map.call(a,r=>"%"+("00"+r.charCodeAt(0).toString(16)).slice(-2)).join(""));return JSON.parse(s)}catch(t){return console.warn("Survey decode error:",t),null}}function Vc(e){const t=Ee.find(a=>a.id===e);let n=`${window.location.origin}${window.location.pathname}#survey-${e}`;if(t){const a=Uc(t);a&&(n+=`&d=${a}`)}navigator.clipboard.writeText(n).then(()=>{alert(`アンケート回答用URLをコピーしました！
どの端末・Safari・LINEでも確実に開くURLです。

${n}`)}).catch(()=>{prompt("アンケート回答用URL:",n)})}let wa=null,pe=[],Fn=[],yn=[];function Ki(e=null){const t=document.getElementById("modal-survey-editor");if(!t)return;wa=e?e.id:null,document.getElementById("survey-editor-modal-title").textContent=e?"アンケートの編集":"新規アンケート作成",document.getElementById("input-survey-title").value=e?e.title:"",document.getElementById("input-survey-desc").value=e&&e.description||"",document.getElementById("select-survey-status").value=e?e.status:"active",document.getElementById("input-survey-deadline").value=e&&e.deadline||"";const n=document.getElementById("chk-survey-enable-schedule"),a=document.getElementById("chk-survey-enable-family"),s=document.getElementById("chk-survey-enable-orders"),r=document.getElementById("chk-survey-public-results");n.checked=e?!!e.enable_schedule:!0,a.checked=e?!!e.enable_family:!0,s.checked=e?!!e.enable_orders:!1,r&&(r.checked=e?e.public_results!==!1:!0),Fn=e&&e.schedule_options?[...e.schedule_options]:["7/18(土) 午前","7/18(土) 午後","7/19(日) 終日"],yn=e&&e.order_items?JSON.parse(JSON.stringify(e.order_items)):[{id:`item_${Date.now()}_1`,name:"選手用お弁当",price:600,max:10},{id:`item_${Date.now()}_2`,name:"保護者用お弁当",price:700,max:10}],pe=e&&e.questions?JSON.parse(JSON.stringify(e.questions)):[],dr(),yo(),fn(),Gr(),t.classList.remove("hidden")}function jr(){const e=document.getElementById("modal-survey-editor");e&&e.classList.add("hidden"),wa=null}function Is(e){const t=e.getFullYear(),n=e.getMonth()+1,a=e.getDate(),s=e.getDay();if(n===1&&a===1)return"元日";if(n===2&&a===11)return"建国記念の日";if(n===2&&a===23)return"天皇誕生日";if(n===4&&a===29)return"昭和の日";if(n===5&&a===3)return"憲法記念日";if(n===5&&a===4)return"みどりの日";if(n===5&&a===5)return"こどもの日";if(n===8&&a===11)return"山の日";if(n===11&&a===3)return"文化の日";if(n===11&&a===23)return"勤労感謝の日";if(s===1){const r=Math.floor((a-1)/7)+1;if(n===1&&r===2)return"成人の日";if(n===7&&r===3)return"海の日";if(n===9&&r===3)return"敬老の日";if(n===10&&r===2)return"スポーツの日"}if(n===3){const r=Math.floor(20.8431+.242194*(t-1980)-Math.floor((t-1980)/4));if(a===r)return"春分の日"}if(n===9){const r=Math.floor(23.2488+.242194*(t-1980)-Math.floor((t-1980)/4));if(a===r)return"秋分の日"}return null}function ho(e){const t=Is(e);if(t)return{isHoliday:!0,name:t};const n=e.getFullYear(),a=e.getMonth(),s=e.getDate(),r=e.getDay();let o=new Date(n,a,s-1);for(;Is(o);){if(o.getDay()===0)return{isHoliday:!0,name:"振替休日"};o.setDate(o.getDate()-1)}if(r!==0){const d=new Date(n,a,s-1),i=new Date(n,a,s+1);if(Is(d)&&Is(i))return{isHoliday:!0,name:"国民の休日"}}return null}let Pe={targetType:null,targetQIdx:null,viewYear:new Date().getFullYear(),viewMonth:new Date().getMonth(),selectedDates:new Set};function Yi(e,t=null){Pe.targetType=e,Pe.targetQIdx=t;const n=new Date;Pe.viewYear=n.getFullYear(),Pe.viewMonth=n.getMonth(),Pe.selectedDates.clear(),Xn();const a=document.getElementById("modal-survey-date-picker");a&&a.classList.remove("hidden")}function Ur(){const e=document.getElementById("modal-survey-date-picker");e&&e.classList.add("hidden")}function Xn(){const e=document.getElementById("dp-current-month-label"),t=document.getElementById("dp-calendar-grid"),n=document.getElementById("dp-selected-count-badge"),a=document.getElementById("btn-apply-date-picker");if(!t)return;const{viewYear:s,viewMonth:r,selectedDates:o}=Pe;e&&(e.textContent=`${s}年 ${r+1}月`),n&&(n.textContent=`${o.size} 日選択中`),a&&(a.disabled=o.size===0);const d=new Date(s,r,1).getDay(),i=new Date(s,r+1,0).getDate();let l="";for(let c=0;c<d;c++)l+='<div class="h-11 border border-transparent rounded-lg"></div>';for(let c=1;c<=i;c++){const u=new Date(s,r,c),p=u.getDay(),f=`${s}-${String(r+1).padStart(2,"0")}-${String(c).padStart(2,"0")}`,b=o.has(f),y=ho(u);let g="",m="";b?(g="bg-teal-600 text-white font-bold shadow-xs",y&&(m=`<span class="text-[9px] block leading-tight truncate px-0.5 text-teal-100">${ve(y.name)}</span>`)):y?(g="text-red-600 bg-red-50/70 hover:bg-red-100 font-bold border-red-100",m=`<span class="text-[9px] block leading-tight truncate px-0.5 text-red-600 font-bold">${ve(y.name)}</span>`):p===0?g="text-red-500 hover:bg-red-50 font-bold":p===6?g="text-blue-600 hover:bg-blue-50 font-bold":g="text-gray-800 hover:bg-gray-100",l+=`
            <button type="button" class="dp-day-cell h-11 p-1 flex flex-col items-center justify-between rounded-lg border border-gray-100 transition cursor-pointer text-xs ${g}" data-date="${f}">
                <span class="text-xs font-bold leading-none">${c}</span>
                ${m}
            </button>
        `}t.innerHTML=l,t.querySelectorAll(".dp-day-cell").forEach(c=>{c.addEventListener("click",()=>{const u=c.getAttribute("data-date");o.has(u)?o.delete(u):o.add(u),Xn()})})}function zc(){const e=new Date(Pe.viewYear,Pe.viewMonth+1,0).getDate();for(let t=1;t<=e;t++){const n=new Date(Pe.viewYear,Pe.viewMonth,t),a=n.getDay(),s=ho(n);if(a===0||a===6||s){const r=`${Pe.viewYear}-${String(Pe.viewMonth+1).padStart(2,"0")}-${String(t).padStart(2,"0")}`;Pe.selectedDates.add(r)}}Xn()}function Wc(){var d;const{targetType:e,targetQIdx:t,selectedDates:n}=Pe;if(n.size===0)return;const a=((d=document.querySelector('input[name="dp-format"]:checked'))==null?void 0:d.value)||"simple",s=["日","月","火","水","木","金","土"],r=Array.from(n).sort(),o=[];if(r.forEach(i=>{const[l,c,u]=i.split("-").map(Number),p=new Date(l,c-1,u),f=s[p.getDay()],y=ho(p)?`${f}・祝`:f;a==="time_slots"?(o.push(`${c}/${u}(${y}) 午前`),o.push(`${c}/${u}(${y}) 午後`),o.push(`${c}/${u}(${y}) 終日`)):a==="with_year"?o.push(`${l}/${String(c).padStart(2,"0")}/${String(u).padStart(2,"0")}(${y})`):a==="kanji"?o.push(`${c}月${u}日(${y})`):o.push(`${c}/${u}(${y})`)}),e==="schedule")Fn.push(...o),dr();else if(e==="question"&&t!==null){pe[t].options||(pe[t].options=[]);const i=pe[t].options;i.length===2&&i[0].label==="選択肢 1"&&i[1].label==="選択肢 2"?pe[t].options=o.map(c=>({label:c,skip_to:null})):o.forEach(c=>{pe[t].options.push({label:c,skip_to:null})}),fn()}Ur()}function Gr(){var s,r;const e=(s=document.getElementById("chk-survey-enable-schedule"))==null?void 0:s.checked,t=(r=document.getElementById("chk-survey-enable-orders"))==null?void 0:r.checked,n=document.getElementById("editor-schedule-section"),a=document.getElementById("editor-orders-section");n&&(n.style.display=e?"block":"none"),a&&(a.style.display=t?"block":"none")}function dr(){const e=document.getElementById("editor-schedule-list");e&&(e.innerHTML=Fn.map((t,n)=>`
        <div class="flex items-center gap-2 mb-2">
            <span class="text-xs font-bold text-gray-400 w-5">#${n+1}</span>
            <input type="text" class="input-sched-opt flex-grow border border-gray-300 rounded-lg p-1.5 text-xs focus:ring-2 focus:ring-teal-500" value="${ve(t)}" data-index="${n}" placeholder="例: 7/18(土) 午前 (9:00〜12:00)">
            <button class="btn-del-sched-opt text-xs text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded" data-index="${n}">🗑️</button>
        </div>
    `).join(""),e.querySelectorAll(".input-sched-opt").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-index"));Fn[a]=n.target.value})}),e.querySelectorAll(".btn-del-sched-opt").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-index"));Fn.splice(n,1),dr()})}))}function yo(){const e=document.getElementById("editor-orders-list");e&&(e.innerHTML=yn.map((t,n)=>`
        <div class="grid grid-cols-12 gap-2 mb-2 items-center bg-gray-50/70 p-2 rounded-lg border border-gray-200">
            <div class="col-span-6">
                <input type="text" class="input-order-name w-full border border-gray-300 rounded p-1 text-xs" value="${ve(t.name)}" data-index="${n}" placeholder="商品・品目名 (例: お弁当)">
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
    `).join(""),e.querySelectorAll(".input-order-name").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-index"));yn[a].name=n.target.value})}),e.querySelectorAll(".input-order-price").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-index"));yn[a].price=Number(n.target.value)||0})}),e.querySelectorAll(".input-order-max").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-index"));yn[a].max=Number(n.target.value)||10})}),e.querySelectorAll(".btn-del-order-item").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-index"));yn.splice(n,1),yo()})}))}function fn(){const e=document.getElementById("editor-questions-list");if(e){if(pe.length===0){e.innerHTML='<p class="text-xs text-gray-400 py-3 text-center border border-dashed rounded-lg">設問がありません。「＋ 設問を追加」ボタンで追加してください。</p>';return}e.innerHTML=pe.map((t,n)=>{const a=pe.filter((s,r)=>r>n);return`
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
                        ${n<pe.length-1?`<button class="btn-move-q-down text-xs text-gray-500 hover:text-gray-800 p-1" data-q-index="${n}" title="下に移動">▼</button>`:""}
                        <button class="btn-del-q text-xs text-red-500 hover:text-red-700 p-1 font-bold ml-1" data-q-index="${n}">削除</button>
                    </div>
                </div>

                <div class="mb-3">
                    <input type="text" class="input-q-title w-full border border-gray-300 rounded-lg p-2 text-xs font-bold text-gray-800" value="${ve(t.title)}" data-q-index="${n}" placeholder="設問のタイトルを入力してください">
                </div>

                <!-- 選択肢セクション (single または multiple の場合) -->
                ${t.type==="single"||t.type==="multiple"?`
                <div class="pl-3 border-l-2 border-teal-300 mb-2">
                    <label class="block text-[11px] font-bold text-gray-500 mb-1.5">選択肢一覧 &amp; 設問スキップ設定:</label>
                    <div class="space-y-2">
                        ${(t.options||[]).map((s,r)=>`
                            <div class="flex items-center gap-2">
                                <input type="text" class="input-opt-label flex-grow border border-gray-300 rounded p-1.5 text-xs" value="${ve(s.label)}" data-q-index="${n}" data-opt-index="${r}" placeholder="選択肢 ${r+1}">
                                ${t.type==="single"?`
                                <div class="flex items-center gap-1 shrink-0 bg-white border border-gray-200 rounded px-2 py-1">
                                    <span class="text-[10px] text-gray-500 font-bold">スキップ先:</span>
                                    <select class="select-opt-skip text-xs border-0 bg-transparent text-teal-700 font-bold focus:ring-0" data-q-index="${n}" data-opt-index="${r}">
                                        <option value="">(通常通り次へ)</option>
                                        <option value="__END__" ${s.skip_to==="__END__"?"selected":""}>🏁 回答を終了（以降すべてスキップ）</option>
                                        ${a.map((o,d)=>`<option value="${o.id}" ${s.skip_to===o.id?"selected":""}>設問 ${n+2+d}へジャンプ</option>`).join("")}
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
                    <input type="text" class="input-q-help w-full border border-gray-200 rounded p-1.5 text-[11px] text-gray-500 bg-white" value="${ve(t.help||"")}" data-q-index="${n}" placeholder="補足説明・注釈 (任意)">
                </div>
            </div>
        `}).join(""),e.querySelectorAll(".input-q-title").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-q-index"));pe[a].title=n.target.value})}),e.querySelectorAll(".input-q-help").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-q-index"));pe[a].help=n.target.value})}),e.querySelectorAll(".select-q-type").forEach(t=>{t.addEventListener("change",n=>{const a=Number(n.target.getAttribute("data-q-index"));pe[a].type=n.target.value,(!pe[a].options||pe[a].options.length===0)&&(pe[a].options=[{label:"選択肢 1",skip_to:null},{label:"選択肢 2",skip_to:null}]),fn()})}),e.querySelectorAll(".chk-q-req").forEach(t=>{t.addEventListener("change",n=>{const a=Number(n.target.getAttribute("data-q-index"));pe[a].required=n.target.checked})}),e.querySelectorAll(".btn-del-q").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index"));pe.splice(n,1),fn()})}),e.querySelectorAll(".btn-move-q-up").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index"));if(n>0){const a=pe[n];pe[n]=pe[n-1],pe[n-1]=a,fn()}})}),e.querySelectorAll(".btn-move-q-down").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index"));if(n<pe.length-1){const a=pe[n];pe[n]=pe[n+1],pe[n+1]=a,fn()}})}),e.querySelectorAll(".btn-add-opt").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index"));pe[n].options||(pe[n].options=[]),pe[n].options.push({label:`選択肢 ${pe[n].options.length+1}`,skip_to:null}),fn()})}),e.querySelectorAll(".btn-add-date-opt").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index"));Yi("question",n)})}),e.querySelectorAll(".input-opt-label").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-q-index")),s=Number(n.target.getAttribute("data-opt-index"));pe[a].options[s].label=n.target.value})}),e.querySelectorAll(".select-opt-skip").forEach(t=>{t.addEventListener("change",n=>{const a=Number(n.target.getAttribute("data-q-index")),s=Number(n.target.getAttribute("data-opt-index"));pe[a].options[s].skip_to=n.target.value||null})}),e.querySelectorAll(".btn-del-opt").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index")),a=Number(t.getAttribute("data-opt-index"));pe[n].options.splice(a,1),fn()})})}}async function Jc(){var u,p,f,b,y,g,m,h,v;const e=(u=document.getElementById("input-survey-title"))==null?void 0:u.value.trim();if(!e){alert("アンケートのタイトルを入力してください");return}const t=((p=document.getElementById("input-survey-desc"))==null?void 0:p.value.trim())||"",n=((f=document.getElementById("select-survey-status"))==null?void 0:f.value)||"active",a=((b=document.getElementById("input-survey-deadline"))==null?void 0:b.value.trim())||"",s=((y=document.getElementById("chk-survey-enable-schedule"))==null?void 0:y.checked)||!1,r=((g=document.getElementById("chk-survey-enable-family"))==null?void 0:g.checked)||!1,o=((m=document.getElementById("chk-survey-enable-orders"))==null?void 0:m.checked)||!1,d=((h=document.getElementById("chk-survey-public-results"))==null?void 0:h.checked)??!0,i=!wa,l=new Date().toISOString().split("T")[0],c={id:wa||`survey_${Date.now()}`,title:e,description:t,status:n,deadline:a,public_results:d,enable_schedule:s,schedule_options:s?Fn.filter(E=>E.trim()):[],enable_family:r,enable_orders:o,order_items:o?yn.filter(E=>E.name.trim()):[],questions:pe,created_by:(On==null?void 0:On.name)||"管理者",created_at:wa&&((v=Ee.find(E=>E.id===wa))==null?void 0:v.created_at)||l,updated_at:l};await Ji(c,i),jr(),ga()}let Ta=null;function lr(e,t=!1){const n=document.getElementById("modal-survey-results");if(!n)return;const a=Ee.find(d=>d.id===e);if(!a)return;Ta=a;const s=qe.filter(d=>d.survey_id===e),r=t||!ra;document.getElementById("results-survey-title").textContent=a.title,document.getElementById("results-survey-subtitle").textContent=`回答数: ${s.length}件 | 締切: ${a.deadline||"なし"}${r?" (閲覧モード)":""}`;const o=document.getElementById("btn-export-survey-csv");o&&(r?o.classList.add("hidden"):o.classList.remove("hidden")),Yc(a,s),Qc(a,s),Xc(a,s),Zc(a,s),eu(a,s,r),n.classList.remove("hidden")}function Kc(){const e=document.getElementById("modal-survey-results");e&&e.classList.add("hidden"),Ta=null}function Yc(e,t){const n=t.length;let a=0;t.forEach(o=>{o.family_members&&o.family_members.length>0?a+=o.family_members.length:a+=1});const s=t.reduce((o,d)=>o+(Number(d.total_amount)||0),0),r=document.getElementById("results-summary-cards");r&&(r.innerHTML=`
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
    `)}function Qc(e,t){const n=document.getElementById("results-schedule-container");if(!n)return;if(!e.enable_schedule||!e.schedule_options||e.schedule_options.length===0){n.classList.add("hidden");return}n.classList.remove("hidden");const a={};e.schedule_options.forEach(r=>{a[r]={ok:[],maybe:[],ng:[]}}),t.forEach(r=>{const o=r.respondent_name||"無名";r.schedules&&Object.entries(r.schedules).forEach(([d,i])=>{a[d]&&(i==="○"||i==="ok"?a[d].ok.push(o):i==="△"||i==="maybe"?a[d].maybe.push(o):(i==="×"||i==="ng")&&a[d].ng.push(o))})});const s=document.getElementById("results-schedule-tbody");s&&(s.innerHTML=e.schedule_options.map(r=>{const o=a[r],d=o.ok.join("、 ");return`
            <tr class="border-b border-gray-100 hover:bg-gray-50/50">
                <td class="px-3 py-2.5 font-bold text-gray-800 whitespace-nowrap">${ve(r)}</td>
                <td class="px-3 py-2.5 text-center font-extrabold text-emerald-600 bg-emerald-50/30">
                    ${o.ok.length}
                </td>
                <td class="px-3 py-2.5 text-center font-bold text-amber-600">
                    ${o.maybe.length}
                </td>
                <td class="px-3 py-2.5 text-center font-bold text-gray-400">
                    ${o.ng.length}
                </td>
                <td class="px-3 py-2.5 text-xs text-gray-600 max-w-xs truncate" title="${ve(d)}">
                    ${ve(d)||'<span class="text-gray-300">なし</span>'}
                </td>
            </tr>
        `}).join(""))}function Xc(e,t){const n=document.getElementById("results-orders-container");if(!n)return;if(!e.enable_orders||!e.order_items||e.order_items.length===0){n.classList.add("hidden");return}n.classList.remove("hidden");const a={};e.order_items.forEach(r=>{a[r.id]={name:r.name,price:r.price,count:0}}),t.forEach(r=>{r.orders&&Object.entries(r.orders).forEach(([o,d])=>{a[o]&&(a[o].count+=Number(d)||0)})});const s=document.getElementById("results-orders-tbody");s&&(s.innerHTML=e.order_items.map(r=>{const o=a[r.id]||{count:0},d=o.count*r.price;return`
            <tr class="border-b border-gray-100 hover:bg-gray-50/50">
                <td class="px-3 py-2.5 font-bold text-gray-800">${ve(r.name)}</td>
                <td class="px-3 py-2.5 text-right font-mono text-gray-600">¥${r.price.toLocaleString()}</td>
                <td class="px-3 py-2.5 text-center font-extrabold text-purple-600">${o.count} <span class="text-xs font-normal">個</span></td>
                <td class="px-3 py-2.5 text-right font-extrabold text-purple-800 font-mono">¥${d.toLocaleString()}</td>
            </tr>
        `}).join(""))}function Zc(e,t){const n=document.getElementById("results-questions-list");if(n){if(!e.questions||e.questions.length===0){n.innerHTML='<p class="text-xs text-gray-400">設問はありません</p>';return}n.innerHTML=e.questions.map((a,s)=>{const r=t.map(o=>o.answers&&o.answers[a.id]).filter(o=>o!=null&&o!=="");if(a.type==="single"||a.type==="multiple"){const o={};(a.options||[]).forEach(i=>o[i.label]=0),o["(未回答)"]=0,r.forEach(i=>{Array.isArray(i)?i.forEach(l=>{o[l]=(o[l]||0)+1}):o[i]!==void 0?o[i]+=1:o[i]=(o[i]||0)+1});const d=t.length;return`
                <div class="bg-gray-50 rounded-xl p-4 border border-gray-200 mb-3">
                    <h4 class="text-xs font-bold text-gray-800 mb-2">設問 ${s+1}: ${ve(a.title)}</h4>
                    <div class="space-y-1.5">
                        ${Object.entries(o).filter(([i,l])=>i!=="(未回答)"||l>0).map(([i,l])=>{const c=d>0?Math.round(l/d*100):0;return`
                                <div>
                                    <div class="flex justify-between text-xs mb-0.5">
                                        <span class="text-gray-700">${ve(i)}</span>
                                        <span class="font-bold text-gray-900">${l}票 (${c}%)</span>
                                    </div>
                                    <div class="w-full bg-gray-200 rounded-full h-2">
                                        <div class="bg-teal-600 h-2 rounded-full" style="width: ${c}%"></div>
                                    </div>
                                </div>
                            `}).join("")}
                    </div>
                </div>
            `}else return`
                <div class="bg-gray-50 rounded-xl p-4 border border-gray-200 mb-3">
                    <h4 class="text-xs font-bold text-gray-800 mb-2">設問 ${s+1}: ${ve(a.title)} (${r.length}件の回答)</h4>
                    <div class="max-h-36 overflow-y-auto space-y-1.5 pr-2 scrollbar-thin">
                        ${r.length>0?r.map(o=>`
                            <div class="bg-white p-2 rounded border border-gray-200 text-xs text-gray-700">
                                ${ve(String(o))}
                            </div>
                        `).join(""):'<span class="text-xs text-gray-400">回答がありません</span>'}
                    </div>
                </div>
            `}).join("")}}function eu(e,t,n=!1){const a=document.getElementById("th-results-actions");a&&(n?a.classList.add("hidden"):a.classList.remove("hidden"));const s=document.getElementById("results-responses-tbody");if(!s)return;const r=n?5:6;if(t.length===0){s.innerHTML=`<tr><td colspan="${r}" class="text-center py-6 text-xs text-gray-400">まだ回答がありません</td></tr>`;return}s.innerHTML=t.map(o=>{const d=(o.family_members||[]).map(l=>l.name).join("、 ")||"-",i=o.orders?Object.entries(o.orders).filter(([l,c])=>c>0).map(([l,c])=>{const u=(e.order_items||[]).find(p=>p.id===l);return`${u?u.name:l} ×${c}`}).join(", "):"-";return`
            <tr class="border-b border-gray-100 hover:bg-gray-50/50 text-xs">
                <td class="px-3 py-2 text-gray-400 whitespace-nowrap">${o.created_at||"-"}</td>
                <td class="px-3 py-2 font-bold text-gray-900 whitespace-nowrap">${ve(o.respondent_name)}</td>
                <td class="px-3 py-2 text-gray-600 max-w-xs truncate" title="${ve(d)}">${ve(d)}</td>
                <td class="px-3 py-2 text-gray-600 max-w-xs truncate" title="${ve(i)}">${ve(i)}</td>
                <td class="px-3 py-2 text-right font-mono font-bold text-purple-700">¥${(Number(o.total_amount)||0).toLocaleString()}</td>
                ${n?"":`
                <td class="px-3 py-2 text-center whitespace-nowrap">
                    <div class="flex items-center justify-center gap-1.5">
                        <button class="btn-copy-response-edit-url px-2 py-1 text-[11px] font-bold text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded transition cursor-pointer" data-id="${o.id}" title="本人用の修正URLを発行してコピー">
                            🔗 修正URL
                        </button>
                        <button class="btn-delete-response px-2 py-1 text-[11px] font-bold text-red-600 hover:bg-red-50 rounded transition cursor-pointer" data-id="${o.id}" data-name="${ve(o.respondent_name)}" title="この回答を削除">
                            🗑️
                        </button>
                    </div>
                </td>
                `}
            </tr>
        `}).join(""),n||(s.querySelectorAll(".btn-copy-response-edit-url").forEach(o=>{o.addEventListener("click",()=>{const d=o.getAttribute("data-id"),i=`${window.location.origin}${window.location.pathname}#survey-${e.id}&response=${d}`;navigator.clipboard.writeText(i).then(()=>{alert(`回答修正用URLをコピーしました！
ご本人に案内してください。

${i}`)}).catch(()=>{prompt("以下のURLをコピーしてください:",i)})})}),s.querySelectorAll(".btn-delete-response").forEach(o=>{o.addEventListener("click",async()=>{const d=o.getAttribute("data-id"),i=o.getAttribute("data-name")||"この回答者";confirm(`「${i}」さんの回答データを削除しますか？
（集計や出欠、注文数から除外されます）`)&&await qc(d)})}))}function tu(){if(!Ta)return;const e=Ta,t=qe.filter(i=>i.survey_id===e.id),n=["回答ID","回答日時","回答者(代表者名)"];e.enable_family&&n.push("家族メンバー一覧"),e.enable_schedule&&e.schedule_options&&e.schedule_options.forEach(i=>{n.push(`日程: ${i}`)}),e.questions&&e.questions.forEach((i,l)=>{n.push(`設問${l+1}: ${i.title}`)}),e.enable_orders&&e.order_items&&(e.order_items.forEach(i=>{n.push(`注文: ${i.name} (${i.price}円)`)}),n.push("注文合計金額(円)"));const a=[n];t.forEach(i=>{const l=[i.id,i.created_at||"",i.respondent_name||""];if(e.enable_family){const c=(i.family_members||[]).map(u=>`${u.name}${u.role?`(${u.role})`:""}`).join(", ");l.push(c)}e.enable_schedule&&e.schedule_options&&e.schedule_options.forEach(c=>{l.push(i.schedules&&i.schedules[c]||"")}),e.questions&&e.questions.forEach(c=>{const u=i.answers?i.answers[c.id]:"";Array.isArray(u)?l.push(u.join("; ")):l.push(u||"")}),e.enable_orders&&e.order_items&&(e.order_items.forEach(c=>{const u=i.orders&&i.orders[c.id]||0;l.push(u)}),l.push(i.total_amount||0)),a.push(l)});const s=a.map(i=>i.map(l=>`"${String(l||"").replace(/"/g,'""')}"`).join(",")).join(`
`),r=new Blob([new Uint8Array([239,187,191]),s],{type:"text/csv;charset=utf-8;"}),o=document.createElement("a");o.href=URL.createObjectURL(r);const d=new Date().toISOString().split("T")[0];o.download=`survey_${e.id}_${d}.csv`,o.click()}let ds=null,xn=[],Gs=null;async function Ia(e,t=null,n=null){var i;(i=document.getElementById("loading-overlay"))==null||i.classList.add("hidden");const a=document.getElementById("loading-detail-text");a&&(a.style.opacity="0"),["auth-view","signup-view","password-reset-view","password-update-view","app-menu-view","app-view","attendance-view","view-users","dashboard-view","dashboard-settings","position-simulator-view","info-view"].forEach(l=>{const c=document.getElementById(l);c&&c.classList.add("hidden")});const s=document.getElementById("survey-respond-view");s&&s.classList.remove("hidden");const r=document.getElementById("survey-respond-form-container"),o=document.getElementById("survey-respond-error-container"),d=document.getElementById("survey-respond-success-container");d&&d.classList.add("hidden");try{if(Qi(),(!Ee||Ee.length===0)&&await qr(),!n){const y=window.location.hash||"",g=window.location.search||"",m=(y+"&"+g).match(/[?&#]d=([^&]+)/);m&&m[1]&&(n=m[1])}let l=Ee.find(y=>y.id===e);if(!l&&n)try{const y=Gc(n);if(y&&(y.id===e||!e)){l=y,Ee.unshift(l);try{localStorage.setItem(oa,JSON.stringify(Ee))}catch{}}}catch(y){console.warn("Embedded survey restore failed:",y)}if(l||(await qr(),l=Ee.find(y=>y.id===e)),!l&&e)try{const y=decodeURIComponent(e).trim();l=Ee.find(g=>g.id===y)}catch{}if(!l){if(r&&r.classList.add("hidden"),o){o.classList.remove("hidden");const y=document.getElementById("survey-respond-error-title"),g=document.getElementById("survey-respond-error-desc");y&&(y.textContent="アンケートが見つかりませんでした"),g&&(g.innerHTML=`指定されたアンケート（ID: <span class="font-mono font-bold">${e||"未指定"}</span>）が存在しないか、URLが正しくない可能性があります。<br>最新のアンケートURLをご確認ください。`)}return}o&&o.classList.add("hidden"),r&&r.classList.remove("hidden"),ds=l,xn=[];let c=null;t&&(c=qe.find(y=>y.id===t));const u=document.getElementById("respond-edit-mode-banner"),p=document.getElementById("btn-submit-survey-response");c?(Gs=c.id,u&&u.classList.remove("hidden"),p&&(p.textContent="回答を更新する")):(Gs=null,u&&u.classList.add("hidden"),p&&(p.textContent="回答を送信する")),document.getElementById("respond-survey-title").textContent=l.title,document.getElementById("respond-survey-desc").innerHTML=l.description?l.description.replace(/\n/g,"<br>"):"",document.getElementById("respond-survey-deadline").textContent=l.deadline?`回答期限: ${l.deadline}`:"";const f=document.getElementById("btn-view-public-results");f&&(l.public_results!==!1?(f.classList.remove("hidden"),f.onclick=()=>lr(l.id,!0)):f.classList.add("hidden"));const b=document.getElementById("input-respondent-name");b&&(c?b.value=c.respondent_name||"":b.value=On&&On.name?On.name:""),c&&c.family_members?xn=JSON.parse(JSON.stringify(c.family_members)):xn=[],xo(l),nu(l,c?c.schedules:null),au(l,c?c.answers:null),ru(l,c?c.orders:null),window.scrollTo({top:0,behavior:"smooth"})}catch(l){if(console.error("Error in openSurveyResponsePage:",l),r&&r.classList.add("hidden"),o){o.classList.remove("hidden");const c=document.getElementById("survey-respond-error-title"),u=document.getElementById("survey-respond-error-desc");c&&(c.textContent="エラーが発生しました"),u&&(u.innerHTML=`アンケートの読み込み中にエラーが発生しました。<br><span class="text-xs text-red-500 font-mono">${l.message||l}</span>`)}}}function xo(e){const t=document.getElementById("respond-family-section");if(!t)return;if(!e.enable_family){t.classList.add("hidden");return}t.classList.remove("hidden");const n=document.getElementById("respond-family-list");n&&(n.innerHTML=xn.map((a,s)=>`
        <div class="flex items-center gap-2 mb-2 bg-gray-50 p-2 rounded-xl border border-gray-200">
            <input type="text" class="input-fam-name flex-grow border border-gray-300 rounded-lg p-2 text-xs" value="${ve(a.name)}" data-index="${s}" placeholder="ご家族・選手のお名前 (例: 翔太)">
            <select class="select-fam-role border border-gray-300 rounded-lg p-2 text-xs bg-white font-bold" data-index="${s}">
                <option value="選手" ${a.role==="選手"?"selected":""}>選手</option>
                <option value="保護者" ${a.role==="保護者"?"selected":""}>保護者</option>
                <option value="兄弟・姉妹" ${a.role==="兄弟・姉妹"?"selected":""}>兄弟・姉妹</option>
                <option value="その他" ${a.role==="その他"?"selected":""}>その他</option>
            </select>
            <button class="btn-del-fam text-xs text-red-500 hover:text-red-700 p-2" data-index="${s}">🗑️</button>
        </div>
    `).join(""),n.querySelectorAll(".input-fam-name").forEach(a=>{a.addEventListener("input",s=>{const r=Number(s.target.getAttribute("data-index"));xn[r].name=s.target.value})}),n.querySelectorAll(".select-fam-role").forEach(a=>{a.addEventListener("change",s=>{const r=Number(s.target.getAttribute("data-index"));xn[r].role=s.target.value})}),n.querySelectorAll(".btn-del-fam").forEach(a=>{a.addEventListener("click",()=>{const s=Number(a.getAttribute("data-index"));xn.splice(s,1),xo(e)})}))}function nu(e,t=null){const n=document.getElementById("respond-schedule-section");if(!n)return;if(!e.enable_schedule||!e.schedule_options||e.schedule_options.length===0){n.classList.add("hidden");return}n.classList.remove("hidden");const a=document.getElementById("respond-schedule-list");a&&(a.innerHTML=e.schedule_options.map((s,r)=>{const o=t&&t[s]?t[s]:"○";return`
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl border border-gray-200 bg-white mb-2.5">
            <span class="text-xs font-bold text-gray-800">${ve(s)}</span>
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
        `}).join(""))}function au(e,t=null){const n=document.getElementById("respond-questions-section");if(!n)return;if(!e.questions||e.questions.length===0){n.classList.add("hidden");return}n.classList.remove("hidden");const a=document.getElementById("respond-questions-list");a&&(a.innerHTML=e.questions.map((s,r)=>{const o=t?t[s.id]:void 0;return`
        <div id="respond-q-block-${s.id}" class="respond-q-block p-4 rounded-xl border border-gray-200 bg-white mb-4 transition-all" data-q-id="${s.id}">
            <div class="flex items-start gap-2 mb-2">
                <span class="px-2 py-0.5 rounded bg-teal-100 text-teal-800 text-xs font-bold shrink-0">Q${r+1}</span>
                <div>
                    <h4 class="text-xs font-bold text-gray-900 leading-snug">
                        ${ve(s.title)}
                        ${s.required?'<span class="text-red-500 ml-1">*必須</span>':""}
                    </h4>
                    ${s.help?`<p class="text-[11px] text-gray-500 mt-0.5">${ve(s.help)}</p>`:""}
                </div>
            </div>

            <div class="mt-3 pl-2">
                ${su(s,o)}
            </div>
        </div>
        `}).join(""),a.querySelectorAll('input[type="radio"].q-opt-radio').forEach(s=>{s.addEventListener("change",()=>{oi(e)})}),oi(e))}function su(e,t=void 0){if(e.type==="single")return(e.options||[]).map((n,a)=>{const s=t!==void 0?t===n.label:a===0;return`
            <label class="flex items-center gap-2 cursor-pointer text-xs text-gray-700 mb-2 hover:text-teal-700">
                <input type="radio" name="respond_ans_${e.id}" value="${ve(n.label)}" class="q-opt-radio text-teal-600 focus:ring-teal-500" data-q-id="${e.id}" data-skip-to="${n.skip_to||""}" ${s?"checked":""}>
                <span>${ve(n.label)}</span>
            </label>
            `}).join("");if(e.type==="multiple")return(e.options||[]).map(n=>{const a=Array.isArray(t)?t.includes(n.label):!1;return`
            <label class="flex items-center gap-2 cursor-pointer text-xs text-gray-700 mb-2 hover:text-teal-700">
                <input type="checkbox" name="respond_ans_${e.id}" value="${ve(n.label)}" ${a?"checked":""} class="rounded text-teal-600 focus:ring-teal-500">
                <span>${ve(n.label)}</span>
            </label>
            `}).join("");{const n=t!==void 0?String(t):"";return`
            <textarea name="respond_ans_${e.id}" rows="3" class="w-full border border-gray-300 rounded-lg p-2 text-xs focus:ring-2 focus:ring-teal-500 outline-none" placeholder="回答を入力してください...">${ve(n)}</textarea>
        `}}function oi(e){if(!e.questions)return;let t=new Set;e.questions.forEach((n,a)=>{if(n.type==="single"){const s=document.querySelector(`input[name="respond_ans_${n.id}"]:checked`);if(s){const r=s.getAttribute("data-skip-to");if(r==="__END__")for(let o=a+1;o<e.questions.length;o++)t.add(e.questions[o].id);else if(r){const o=e.questions.findIndex(d=>d.id===r);if(o>a)for(let d=a+1;d<o;d++)t.add(e.questions[d].id)}}}}),e.questions.forEach(n=>{var s,r;const a=document.getElementById(`respond-q-block-${n.id}`);if(a)if(t.has(n.id)){if(a.classList.add("opacity-40","bg-gray-100","pointer-events-none"),!a.querySelector(".skip-badge")){const d=document.createElement("span");d.className="skip-badge text-[10px] bg-gray-300 text-gray-700 font-bold px-1.5 py-0.5 rounded ml-2",d.textContent="スキップされました",(s=a.querySelector("h4"))==null||s.appendChild(d)}}else a.classList.remove("opacity-40","bg-gray-100","pointer-events-none"),(r=a.querySelector(".skip-badge"))==null||r.remove()})}function ru(e,t=null){const n=document.getElementById("respond-orders-section");if(!n)return;if(!e.enable_orders||!e.order_items||e.order_items.length===0){n.classList.add("hidden");return}n.classList.remove("hidden");const a=document.getElementById("respond-orders-list");a&&(a.innerHTML=e.order_items.map(s=>{const r=t&&t[s.id]!==void 0?Number(t[s.id]):0;return`
        <div class="flex items-center justify-between p-3 rounded-xl border border-gray-200 bg-white mb-2.5">
            <div>
                <span class="block text-xs font-bold text-gray-900">${ve(s.name)}</span>
                <span class="text-xs text-teal-700 font-mono font-bold">¥${s.price.toLocaleString()}</span>
            </div>
            <div class="flex items-center gap-2">
                <span class="text-xs text-gray-500">数量:</span>
                <select class="select-order-qty border border-gray-300 rounded-lg p-1.5 text-xs bg-white font-bold" data-item-id="${s.id}" data-price="${s.price}">
                    ${Array.from({length:(s.max||10)+1},(o,d)=>`<option value="${d}" ${d===r?"selected":""}>${d}</option>`).join("")}
                </select>
            </div>
        </div>
        `}).join(""),a.querySelectorAll(".select-order-qty").forEach(s=>{s.addEventListener("change",ii)}),ii())}function ii(){let e=0;document.querySelectorAll(".select-order-qty").forEach(n=>{const a=Number(n.value)||0,s=Number(n.getAttribute("data-price"))||0;e+=a*s});const t=document.getElementById("respond-orders-total-amount");t&&(t.textContent=`¥${e.toLocaleString()}`)}async function ou(){var v,E,k,$;if(!ds)return;const e=ds,t=(v=document.getElementById("input-respondent-name"))==null?void 0:v.value.trim();if(!t){alert("保護者氏名（選手氏名）を入力してください"),(E=document.getElementById("input-respondent-name"))==null||E.focus();return}const n={};e.enable_schedule&&e.schedule_options&&e.schedule_options.forEach((_,S)=>{const x=document.querySelector(`input[name="respond_sched_${S}"]:checked`);x&&(n[_]=x.value)});const a={};let s=!1;if(e.questions&&e.questions.forEach(_=>{var I;const S=document.getElementById(`respond-q-block-${_.id}`);if(!(S&&S.classList.contains("opacity-40")))if(_.type==="single"){const w=document.querySelector(`input[name="respond_ans_${_.id}"]:checked`);w?a[_.id]=w.value:_.required&&(s=!0)}else if(_.type==="multiple"){const w=Array.from(document.querySelectorAll(`input[name="respond_ans_${_.id}"]:checked`)).map(B=>B.value);a[_.id]=w,_.required&&w.length===0&&(s=!0)}else{const w=(I=document.querySelector(`textarea[name="respond_ans_${_.id}"]`))==null?void 0:I.value.trim();a[_.id]=w||"",_.required&&!w&&(s=!0)}}),s){alert("必須の設問に回答してください。");return}const r={};let o=0;e.enable_orders&&e.order_items&&document.querySelectorAll(".select-order-qty").forEach(_=>{const S=_.getAttribute("data-item-id"),x=Number(_.value)||0,I=Number(_.getAttribute("data-price"))||0;r[S]=x,o+=x*I});const d=!!Gs,i=Gs||`resp_${Date.now()}`,l=new Date,c=`${l.getFullYear()}-${String(l.getMonth()+1).padStart(2,"0")}-${String(l.getDate()).padStart(2,"0")} ${String(l.getHours()).padStart(2,"0")}:${String(l.getMinutes()).padStart(2,"0")}`,u={id:i,survey_id:e.id,respondent_name:t,family_members:xn.filter(_=>_.name.trim()),schedules:n,answers:a,orders:r,total_amount:o,created_at:c};await Hc(u);const p=`${window.location.origin}${window.location.pathname}#survey-${e.id}&response=${u.id}`,f=document.getElementById("input-edit-response-url");f&&(f.value=p);const b=document.getElementById("btn-copy-edit-url");b&&(b.onclick=()=>{navigator.clipboard.writeText(p).then(()=>{alert(`回答修正用URLをコピーしました！
後から回答を変更する場合は、このURLから修正できます。`)}).catch(()=>{prompt("以下のURLをコピーしてください:",p)})});const y=document.getElementById("btn-re-edit-response");y&&(y.onclick=()=>{Ia(e.id,u.id)});const g=document.getElementById("btn-view-results-from-success");g&&(e.public_results!==!1?(g.classList.remove("hidden"),g.onclick=()=>lr(e.id,!0)):g.classList.add("hidden"));const m=document.getElementById("survey-respond-success-title"),h=document.getElementById("survey-respond-success-desc");m&&(m.textContent=d?"回答を更新しました！":"回答を受け付けました！"),h&&(h.innerHTML=d?"回答内容の変更が正常に保存されました。<br>内容は役員・担当者へ最新状態で共有されます。":"ご回答いただきありがとうございました。<br>内容は役員・担当者へ共有されます。"),(k=document.getElementById("survey-respond-form-container"))==null||k.classList.add("hidden"),($=document.getElementById("survey-respond-success-container"))==null||$.classList.remove("hidden"),window.scrollTo({top:0,behavior:"smooth"})}function ve(e){return e?String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}let di=!1;function Qi(){var e,t,n,a,s,r,o,d,i,l,c,u,p,f,b,y,g,m,h,v,E,k,$,_,S;di||(di=!0,(e=document.getElementById("btn-survey-new"))==null||e.addEventListener("click",()=>Ki()),(t=document.getElementById("chk-survey-enable-schedule"))==null||t.addEventListener("change",Gr),(n=document.getElementById("chk-survey-enable-orders"))==null||n.addEventListener("change",Gr),(a=document.getElementById("btn-add-sched-opt"))==null||a.addEventListener("click",()=>{Fn.push(`候補日 ${Fn.length+1}`),dr()}),(s=document.getElementById("btn-open-date-picker-sched"))==null||s.addEventListener("click",()=>{Yi("schedule")}),(r=document.getElementById("btn-close-date-picker"))==null||r.addEventListener("click",Ur),(o=document.getElementById("btn-cancel-date-picker"))==null||o.addEventListener("click",Ur),(d=document.getElementById("btn-dp-prev-month"))==null||d.addEventListener("click",()=>{Pe.viewMonth--,Pe.viewMonth<0&&(Pe.viewMonth=11,Pe.viewYear--),Xn()}),(i=document.getElementById("btn-dp-next-month"))==null||i.addEventListener("click",()=>{Pe.viewMonth++,Pe.viewMonth>11&&(Pe.viewMonth=0,Pe.viewYear++),Xn()}),(l=document.getElementById("btn-dp-today"))==null||l.addEventListener("click",()=>{const x=new Date;Pe.viewYear=x.getFullYear(),Pe.viewMonth=x.getMonth(),Xn()}),(c=document.getElementById("btn-dp-select-weekends"))==null||c.addEventListener("click",zc),(u=document.getElementById("btn-dp-clear-all"))==null||u.addEventListener("click",()=>{Pe.selectedDates.clear(),Xn()}),(p=document.getElementById("btn-apply-date-picker"))==null||p.addEventListener("click",Wc),(f=document.getElementById("btn-add-order-item"))==null||f.addEventListener("click",()=>{yn.push({id:`item_${Date.now()}`,name:`注文品目 ${yn.length+1}`,price:500,max:10}),yo()}),(b=document.getElementById("btn-add-question"))==null||b.addEventListener("click",()=>{pe.push({id:`q_${Date.now()}`,type:"single",title:`設問 ${pe.length+1}`,required:!1,options:[{label:"選択肢 1",skip_to:null},{label:"選択肢 2",skip_to:null}],help:""}),fn()}),(y=document.getElementById("btn-save-survey"))==null||y.addEventListener("click",Jc),(g=document.getElementById("btn-close-survey-editor"))==null||g.addEventListener("click",jr),(m=document.getElementById("btn-cancel-survey-editor"))==null||m.addEventListener("click",jr),(h=document.getElementById("btn-close-survey-results"))==null||h.addEventListener("click",Kc),(v=document.getElementById("btn-export-survey-csv"))==null||v.addEventListener("click",tu),(E=document.getElementById("btn-respond-add-family"))==null||E.addEventListener("click",()=>{xn.push({name:"",role:"選手"}),ds&&xo(ds)}),(k=document.getElementById("btn-submit-survey-response"))==null||k.addEventListener("click",ou),($=document.getElementById("btn-back-from-survey-respond"))==null||$.addEventListener("click",()=>{if(On){const x=document.getElementById("survey-respond-view");x&&x.classList.add("hidden");const I=document.getElementById("info-view");I&&I.classList.remove("hidden"),ga()}else{const x=document.getElementById("survey-respond-view");x&&x.classList.add("hidden");const I=document.getElementById("auth-view");I&&I.classList.remove("hidden")}}),(_=document.getElementById("btn-survey-error-reload"))==null||_.addEventListener("click",()=>{window.location.reload()}),(S=document.getElementById("btn-survey-error-home"))==null||S.addEventListener("click",()=>{window.location.href=window.location.pathname}))}let ft=null,Ut=null,Vr="user",Sn=!1,ln="docs",vt=[],gt=[],Vs="すべて",zs="すべて",ls="",ia="";const Ws="ants_info_documents_v1",Js="ants_info_links_v1",Xi="ants_info_top_md_v1",iu=`## 🐜 Arinko Ants チーム情報 &amp; ドキュメントポータル
本ポータルでは、チーム運営に関する**各種マニュアル（配車・当番・緊急対応）**の閲覧、**合宿・イベント出欠アンケート（日程調整・お弁当注文）**の実施、および**グラウンド地図や公式連盟などの便利リンク集**を一元管理しています。

> [!NOTE]
> - **配車調整マニュアル**や**当番業務の手引き**は「ドキュメント」タブよりいつでも閲覧・ダウンロード可能です。
> - 夏季合宿やイベントの日程調整・注文アンケートは「アンケート」タブから回答できます（ゲスト回答も可能）。
`,li=[{id:"doc-manual-dispatch",title:"配車調整機能 利用者マニュアル",category:"配車マニュアル",summary:"少年野球チーム「Arinko Ants」の活動におけるイベント配車の自動作成・手動微調整・LINE案内出力までの全体操作マニュアルです。",content:`# 配車調整機能 利用者マニュアル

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
  - [ ] 倉庫施錠および学校鍵の返却`,files:[],created_by:"父母会",updated_at:"2026-04-01"}],ci=[{id:"link-official-site",title:"Arinko Ants 公式ホームページ",url:"https://arinkoants.sakura.ne.jp/",category:"公式・連盟",description:"チームの公式Webサイト。チーム紹介、選手募集案内、活動予定などが掲載されています。",icon:"🐜",display_order:1},{id:"link-google-calendar",title:"チーム活動予定 Googleカレンダー",url:"https://calendar.google.com/",category:"スケジュール・連絡",description:"練習日、遠征試合、大会スケジュールが登録されているGoogleカレンダーです。",icon:"📅",display_order:2},{id:"link-nagareyama-league",title:"流山市少年野球連盟 公式サイト",url:"http://nagareyama-baseball.jp/",category:"公式・連盟",description:"市内大会の組み合わせトーナメント表、試合日程、グラウンド規程などが確認できます。",icon:"⚾",display_order:3},{id:"link-chiba-league",title:"千葉県少年野球連盟",url:"http://chiba-baseball.jp/",category:"公式・連盟",description:"千葉県大会の要項、大会結果、競技規則の最新情報が掲載されています。",icon:"🏆",display_order:4},{id:"link-ground-map",title:"主な活動グラウンド案内 (Google Maps)",url:"https://maps.google.com/",category:"グラウンド・施設",description:"ホームグラウンド（東小学校）および近隣の流山市内グラウンドへのアクセス地図一覧です。",icon:"📍",display_order:5},{id:"link-weather-forecast",title:"流山市のピンポイント天気予報 (tenki.jp)",url:"https://tenki.jp/forecast/3/15/4510/12220/",category:"便利ツール",description:"当日の雨雲レーダー、1時間ごとの降水確率、風速、WBGT（熱中症指数）を確認できます。",icon:"☀️",display_order:6},{id:"link-baseball-rules",title:"公認野球規則 & 少年野球特別規則",url:"https://japan-baseball.jp/",category:"便利ツール",description:"全日本軟式野球連盟（JSBB）による少年野球特別規程および公認野球規則の解説です。",icon:"📖",display_order:7}],Zi=["すべて","配車マニュアル","チーム運営・規約","野球ルール・スコア","その他"],ed=["すべて","公式・連盟","グラウンド・施設","スケジュール・連絡","便利ツール","その他"];async function Cs({supabaseClient:e,currentUser:t,currentUserRole:n}){ft=e,Ut=t,Vr=n,Sn=n==="admin"||(t==null?void 0:t.can_edit_info)===!0||n==="leader"&&(t==null?void 0:t.can_edit_info)!==!1,du(),await lu(),await Rc({supabaseClient:ft,currentUser:Ut,currentUserRole:Vr,canManageInfo:Sn}),ku(),ad(),sd()}function du(){document.querySelectorAll(".info-admin-only").forEach(n=>{Sn?n.classList.remove("hidden"):n.classList.add("hidden")});const t=document.getElementById("info-user-role-badge");t&&(Vr==="admin"?(t.className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-purple-100 text-purple-700 border border-purple-200",t.textContent="管理者 (編集可)"):Sn?(t.className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-teal-100 text-teal-700 border border-teal-200",t.textContent="編集可"):(t.className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-gray-100 text-gray-700 border border-gray-200",t.textContent="閲覧専用"))}async function lu(){let e=!1,t=!1,n=!1;if(ft){try{const{data:a,error:s}=await ft.from("info_documents").select("*").order("updated_at",{ascending:!1});!s&&a&&a.length>0&&(vt=a,e=!0)}catch(a){console.warn("Supabase info_documents select failed:",a)}try{const{data:a,error:s}=await ft.from("info_links").select("*").order("display_order",{ascending:!0});!s&&a&&a.length>0&&(gt=a,t=!0)}catch(a){console.warn("Supabase info_links select failed:",a)}try{const{data:a,error:s}=await ft.from("info_pages").select("*").eq("id","top_announcement").single();!s&&a&&a.content&&(ia=a.content,n=!0)}catch(a){console.warn("Supabase info_pages select failed:",a)}}if(!e)try{const a=localStorage.getItem(Ws);a?vt=JSON.parse(a):(vt=[...li],localStorage.setItem(Ws,JSON.stringify(vt)))}catch{vt=[...li]}if(!t)try{const a=localStorage.getItem(Js);a?gt=JSON.parse(a):(gt=[...ci],localStorage.setItem(Js,JSON.stringify(gt)))}catch{gt=[...ci]}if(!n){const a=localStorage.getItem(Xi);ia=a!==null?a:iu}}async function td(e,t=!1){const n=vt.findIndex(a=>a.id===e.id);n>=0?vt[n]=e:vt.unshift(e);try{localStorage.setItem(Ws,JSON.stringify(vt))}catch(a){console.error(a)}if(ft)try{t?await ft.from("info_documents").insert([e]):await ft.from("info_documents").update(e).eq("id",e.id)}catch(a){console.warn("Supabase document save failed:",a)}}async function cu(e){vt=vt.filter(t=>t.id!==e);try{localStorage.setItem(Ws,JSON.stringify(vt))}catch(t){console.error(t)}if(ft)try{await ft.from("info_documents").delete().eq("id",e)}catch(t){console.warn("Supabase document delete failed:",t)}}async function nd(e,t=!1){const n=gt.findIndex(a=>a.id===e.id);n>=0?gt[n]=e:gt.push(e);try{localStorage.setItem(Js,JSON.stringify(gt))}catch(a){console.error(a)}if(ft)try{t?await ft.from("info_links").insert([e]):await ft.from("info_links").update(e).eq("id",e.id)}catch(a){console.warn("Supabase link save failed:",a)}}async function uu(e){gt=gt.filter(t=>t.id!==e);try{localStorage.setItem(Js,JSON.stringify(gt))}catch(t){console.error(t)}if(ft)try{await ft.from("info_links").delete().eq("id",e)}catch(t){console.warn("Supabase link delete failed:",t)}}async function mu(e){ia=e;try{localStorage.setItem(Xi,e)}catch(t){console.error(t)}if(ft)try{await ft.from("info_pages").upsert([{id:"top_announcement",content:e,updated_at:new Date().toISOString(),updated_by:(Ut==null?void 0:Ut.name)||"管理者"}])}catch(t){console.warn("Supabase top_announcement save failed:",t)}ad()}function ad(){const e=document.getElementById("info-top-announcement-rendered"),t=document.getElementById("info-top-announcement-wrap");!e||!t||(ia&&ia.trim()?(t.classList.remove("hidden"),e.innerHTML=cr(ia)):t.classList.add("hidden"))}function sd(){rd(),ln==="docs"?Ha():ln==="surveys"?ga():qa()}function rd(){const e=document.getElementById("info-category-filters");if(!e)return;if(ln==="surveys"){e.classList.add("hidden");return}e.classList.remove("hidden");const t=ln==="docs"?Zi:ed,n=ln==="docs"?Vs:zs;e.innerHTML=t.map(a=>`<button class="info-cat-btn px-3.5 py-1.5 text-xs rounded-full transition-all cursor-pointer ${n===a?"bg-teal-600 text-white shadow-sm font-bold":"bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"}" data-category="${a}">${a}</button>`).join(""),e.querySelectorAll(".info-cat-btn").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-category");ln==="docs"?(Vs=s,Ha()):(zs=s,qa()),rd()})})}function Ha(){const e=document.getElementById("info-docs-container"),t=document.getElementById("info-docs-empty");if(!e)return;let n=vt;if(Vs!=="すべて"&&(n=n.filter(a=>a.category===Vs)),ls.trim()){const a=ls.toLowerCase().trim();n=n.filter(s=>s.title&&s.title.toLowerCase().includes(a)||s.summary&&s.summary.toLowerCase().includes(a)||s.content&&s.content.toLowerCase().includes(a)||s.category&&s.category.toLowerCase().includes(a))}if(n.length===0){e.innerHTML="",t&&t.classList.remove("hidden");return}t&&t.classList.add("hidden"),e.innerHTML=n.map(a=>{const s=vo(a.category),r=a.files?a.files.length:0;return`
            <div class="bg-white rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between group">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-2.5">
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${s}">
                            ${a.category||"その他"}
                        </span>
                        <span class="text-[11px] text-gray-400 font-mono">更新: ${a.updated_at||"-"}</span>
                    </div>
                    <h3 class="text-base font-bold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors line-clamp-2">
                        ${zt(a.title)}
                    </h3>
                    <p class="text-xs text-gray-600 line-clamp-3 mb-3 leading-relaxed">
                        ${zt(a.summary||a.content.slice(0,100))}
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
                    ${Sn?`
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
        `}).join(""),e.querySelectorAll(".btn-view-doc").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id"),r=vt.find(o=>o.id===s);r&&fu(r)})}),Sn&&(e.querySelectorAll(".btn-duplicate-doc").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id");await pu(s)})}),e.querySelectorAll(".btn-edit-doc").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id"),r=vt.find(o=>o.id===s);r&&od(r)})}),e.querySelectorAll(".btn-delete-doc").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id"),r=vt.find(o=>o.id===s);r&&confirm(`ドキュメント「${r.title}」を削除しますか？`)&&(await cu(s),Ha())})}))}async function pu(e){const t=vt.find(a=>a.id===e);if(!t)return;const n=JSON.parse(JSON.stringify(t));n.id=`doc_${Date.now()}`,n.title=`(複製) ${t.title}`,n.created_at=new Date().toISOString(),n.updated_at=new Date().toISOString(),n.author_name=(Ut==null?void 0:Ut.name)||"管理者",await td(n,!0),Ha(),alert(`ドキュメント「${n.title}」を作成（複製）しました！`)}function qa(){const e=document.getElementById("info-links-container"),t=document.getElementById("info-links-empty");if(!e)return;let n=gt;if(zs!=="すべて"&&(n=n.filter(a=>a.category===zs)),ls.trim()){const a=ls.toLowerCase().trim();n=n.filter(s=>s.title&&s.title.toLowerCase().includes(a)||s.description&&s.description.toLowerCase().includes(a)||s.url&&s.url.toLowerCase().includes(a)||s.category&&s.category.toLowerCase().includes(a))}if(n.length===0){e.innerHTML="",t&&t.classList.remove("hidden");return}t&&t.classList.add("hidden"),e.innerHTML=n.map(a=>{const s=vo(a.category),r=a.icon||"🔗",o=a.url?a.url.replace(/^https?:\/\//,"").replace(/\/$/,""):"";return`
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
                        ${zt(a.title)}
                    </h3>
                    <p class="text-xs text-gray-400 font-mono mb-2 truncate" title="${zt(a.url)}">
                        ${zt(o)}
                    </p>
                    <p class="text-xs text-gray-600 leading-relaxed mb-4 line-clamp-3">
                        ${zt(a.description||"説明はありません")}
                    </p>
                </div>
                <div class="pt-3 border-t border-gray-100 flex items-center justify-between">
                    <a href="${zt(a.url)}" target="_blank" rel="noopener noreferrer" 
                       class="inline-flex items-center text-xs font-bold bg-teal-50 hover:bg-teal-600 text-teal-700 hover:text-white px-3 py-1.5 rounded-lg transition duration-150 cursor-pointer">
                        <span>サイトを開く</span>
                        <svg class="w-3.5 h-3.5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                    </a>
                    ${Sn?`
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
        `}).join(""),Sn&&(e.querySelectorAll(".btn-duplicate-link").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id");await gu(s)})}),e.querySelectorAll(".btn-edit-link").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id"),r=gt.find(o=>o.id===s);r&&id(r)})}),e.querySelectorAll(".btn-delete-link").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id"),r=gt.find(o=>o.id===s);r&&confirm(`リンク「${r.title}」を削除しますか？`)&&(await uu(s),qa())})}))}async function gu(e){const t=gt.find(a=>a.id===e);if(!t)return;const n=JSON.parse(JSON.stringify(t));n.id=`link_${Date.now()}`,n.title=`(複製) ${t.title}`,n.created_at=new Date().toISOString(),n.display_order=(t.display_order||0)+1,await nd(n,!0),qa(),alert(`リンク「${n.title}」を作成（複製）しました！`)}function vo(e){switch(e){case"配車マニュアル":return"bg-blue-100 text-blue-800 border border-blue-200";case"チーム運営・規約":return"bg-amber-100 text-amber-800 border border-amber-200";case"野球ルール・スコア":return"bg-green-100 text-green-800 border border-green-200";case"公式・連盟":return"bg-purple-100 text-purple-800 border border-purple-200";case"グラウンド・施設":return"bg-emerald-100 text-emerald-800 border border-emerald-200";case"スケジュール・連絡":return"bg-sky-100 text-sky-800 border border-sky-200";case"便利ツール":return"bg-indigo-100 text-indigo-800 border border-indigo-200";default:return"bg-gray-100 text-gray-700 border border-gray-200"}}let Ks=null;function fu(e){const t=document.getElementById("modal-info-doc-reader");if(!t)return;Ks=e,document.getElementById("reader-doc-title").textContent=e.title,document.getElementById("reader-doc-category").textContent=e.category||"その他",document.getElementById("reader-doc-category").className=`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${vo(e.category)}`,document.getElementById("reader-doc-updated").textContent=`最終更新: ${e.updated_at||"-"} (作成: ${e.created_by||"チーム"})`;const n=document.getElementById("reader-doc-files-container"),a=document.getElementById("reader-doc-files-list");n&&a&&(e.files&&e.files.length>0?(n.classList.remove("hidden"),a.innerHTML=e.files.map(r=>`
                <a href="${r.dataUrl||"#"}" download="${zt(r.name)}" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-teal-50 text-gray-700 hover:text-teal-700 border border-gray-200 text-xs font-bold transition">
                    <span>📎</span>
                    <span>${zt(r.name)}</span>
                    <span class="text-[10px] text-gray-400 font-normal">(${Math.round((r.size||0)/1024)}KB)</span>
                </a>
            `).join("")):(n.classList.add("hidden"),a.innerHTML=""));const s=document.getElementById("reader-doc-content");s&&(s.innerHTML=cr(e.content||"",!0),Eo(s)),t.classList.remove("hidden")}function bu(){const e=document.getElementById("modal-info-doc-reader");e&&e.classList.add("hidden"),Ks=null}function hu(){if(!Ks)return;const e=Ks,t=new Blob([e.content||""],{type:"text/markdown;charset=utf-8;"}),n=document.createElement("a");n.href=URL.createObjectURL(t),n.download=`${e.title||"document"}.md`,n.click()}let Ys=null,da=[];function od(e=null){const t=document.getElementById("modal-info-doc-editor");if(!t)return;Ys=e?e.id:null,da=e&&e.files?JSON.parse(JSON.stringify(e.files)):[],document.getElementById("doc-editor-modal-title").textContent=e?"ドキュメントの編集":"新規ドキュメント作成",document.getElementById("input-doc-title").value=e?e.title:"",document.getElementById("input-doc-summary").value=e&&e.summary||"",document.getElementById("input-doc-content").value=e?e.content:"";const n=document.getElementById("select-doc-category");n.innerHTML=Zi.filter(a=>a!=="すべて").map(a=>`<option value="${a}" ${e&&e.category===a?"selected":""}>${a}</option>`).join(""),wo(),Wr("write"),t.classList.remove("hidden")}function zr(){const e=document.getElementById("modal-info-doc-editor");e&&e.classList.add("hidden"),Ys=null,da=[]}function wo(){const e=document.getElementById("doc-editor-files-list");if(e){if(da.length===0){e.innerHTML='<span class="text-xs text-gray-400">添付ファイルはありません</span>';return}e.innerHTML=da.map((t,n)=>`
        <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-100 border border-gray-200 text-xs text-gray-700">
            <span>📎 ${zt(t.name)} (${Math.round((t.size||0)/1024)}KB)</span>
            <button class="btn-del-file text-red-500 hover:text-red-700 font-bold ml-1" data-index="${n}">✕</button>
        </div>
    `).join(""),e.querySelectorAll(".btn-del-file").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-index"));da.splice(n,1),wo()})})}}function yu(e){Array.from(e).forEach(t=>{if(t.size>5*1024*1024){alert(`ファイル「${t.name}」が5MBを超えているため添付できません。`);return}const n=new FileReader;n.onload=a=>{da.push({name:t.name,size:t.size,type:t.type,dataUrl:a.target.result}),wo()},n.readAsDataURL(t)})}function xu(e){if(!e)return;const t=new FileReader;t.onload=n=>{const a=n.target.result,s=document.getElementById("input-doc-title"),r=document.getElementById("input-doc-content");s&&(!s.value||s.value.trim()==="")&&(s.value=e.name.replace(/\.md$/i,"")),r&&(r.value=a)},t.readAsText(e)}function Wr(e){const t=document.getElementById("btn-doc-tab-write"),n=document.getElementById("btn-doc-tab-preview"),a=document.getElementById("input-doc-content"),s=document.getElementById("doc-preview-content");e==="write"?(t==null||t.classList.add("bg-white","text-teal-700","shadow-xs"),t==null||t.classList.remove("text-gray-500"),n==null||n.classList.remove("bg-white","text-teal-700","shadow-xs"),n==null||n.classList.add("text-gray-500"),a==null||a.classList.remove("hidden"),s==null||s.classList.add("hidden")):(n==null||n.classList.add("bg-white","text-teal-700","shadow-xs"),n==null||n.classList.remove("text-gray-500"),t==null||t.classList.remove("bg-white","text-teal-700","shadow-xs"),t==null||t.classList.add("text-gray-500"),a==null||a.classList.add("hidden"),s==null||s.classList.remove("hidden"),s&&a&&(s.innerHTML=cr(a.value||"*本文が入力されていません*"),Eo(s)))}async function vu(){var d,i,l,c;const e=(d=document.getElementById("input-doc-title"))==null?void 0:d.value.trim(),t=(i=document.getElementById("select-doc-category"))==null?void 0:i.value,n=(l=document.getElementById("input-doc-summary"))==null?void 0:l.value.trim(),a=(c=document.getElementById("input-doc-content"))==null?void 0:c.value.trim();if(!e){alert("タイトルを入力してください");return}if(!a){alert("本文を入力してください");return}const s=new Date().toISOString().split("T")[0],r=!Ys,o={id:Ys||`doc_${Date.now()}`,title:e,category:t,summary:n||a.slice(0,100),content:a,files:da,created_by:(Ut==null?void 0:Ut.name)||"管理者",updated_at:s};await td(o,r),zr(),Ha()}function wu(){const e=document.getElementById("modal-info-top-editor");if(!e)return;const t=document.getElementById("input-info-top-content");t&&(t.value=ia),Kr("write"),e.classList.remove("hidden")}function Jr(){const e=document.getElementById("modal-info-top-editor");e&&e.classList.add("hidden")}function Kr(e){const t=document.getElementById("btn-top-tab-write"),n=document.getElementById("btn-top-tab-preview"),a=document.getElementById("input-info-top-content"),s=document.getElementById("top-preview-content");e==="write"?(t==null||t.classList.add("bg-white","text-teal-700","shadow-xs"),t==null||t.classList.remove("text-gray-500"),n==null||n.classList.remove("bg-white","text-teal-700","shadow-xs"),n==null||n.classList.add("text-gray-500"),a==null||a.classList.remove("hidden"),s==null||s.classList.add("hidden")):(n==null||n.classList.add("bg-white","text-teal-700","shadow-xs"),n==null||n.classList.remove("text-gray-500"),t==null||t.classList.remove("bg-white","text-teal-700","shadow-xs"),t==null||t.classList.add("text-gray-500"),a==null||a.classList.add("hidden"),s==null||s.classList.remove("hidden"),s&&a&&(s.innerHTML=cr(a.value||"*内容が入力されていません*"),Eo(s)))}async function Eu(){var t;const e=(t=document.getElementById("input-info-top-content"))==null?void 0:t.value;await mu(e),Jr()}let es=null;function id(e=null){const t=document.getElementById("modal-info-link-editor");if(!t)return;es=e?e.id:null,document.getElementById("link-editor-modal-title").textContent=e?"リンクの編集":"新規リンク追加",document.getElementById("input-link-title").value=e?e.title:"",document.getElementById("input-link-url").value=e?e.url:"",document.getElementById("input-link-desc").value=e&&e.description||"",document.getElementById("input-link-icon").value=e&&e.icon||"🔗";const n=document.getElementById("select-link-category");n.innerHTML=ed.filter(a=>a!=="すべて").map(a=>`<option value="${a}" ${e&&e.category===a?"selected":""}>${a}</option>`).join(""),t.classList.remove("hidden")}function Yr(){const e=document.getElementById("modal-info-link-editor");e&&e.classList.add("hidden"),es=null}async function _u(){var d,i,l,c,u,p;const e=(d=document.getElementById("input-link-title"))==null?void 0:d.value.trim(),t=(i=document.getElementById("input-link-url"))==null?void 0:i.value.trim(),n=(l=document.getElementById("select-link-category"))==null?void 0:l.value,a=(c=document.getElementById("input-link-desc"))==null?void 0:c.value.trim(),s=((u=document.getElementById("input-link-icon"))==null?void 0:u.value.trim())||"🔗";if(!e){alert("タイトルを入力してください");return}if(!t){alert("URLを入力してください");return}if(!t.startsWith("http://")&&!t.startsWith("https://")){alert("URLは http:// または https:// から入力してください");return}const r=!es,o={id:es||`link_${Date.now()}`,title:e,url:t,category:n,description:a,icon:s,display_order:r?gt.length+1:((p=gt.find(f=>f.id===es))==null?void 0:p.display_order)||1,created_by:(Ut==null?void 0:Ut.name)||"管理者",updated_at:new Date().toISOString().split("T")[0]};await nd(o,r),Yr(),qa()}const dd=`-- ==========================================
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
`;function $u(){const e=document.getElementById("modal-info-sql");if(!e)return;const t=document.getElementById("info-sql-code");t&&(t.textContent=dd),e.classList.remove("hidden")}function Iu(){const e=document.getElementById("modal-info-sql");e&&e.classList.add("hidden")}function Su(){navigator.clipboard.writeText(dd).then(()=>{alert(`SQL文をクリップボードにコピーしました！
Supabase Dashboardの「SQL Editor」で実行してください。`)}).catch(e=>{console.error("Copy failed:",e)})}let ui=!1;function ku(){var p,f,b,y,g,m,h,v,E,k,$,_,S,x,I,w,B,N,D;if(ui)return;ui=!0;const e=document.getElementById("tab-info-docs"),t=document.getElementById("tab-info-surveys"),n=document.getElementById("tab-info-links"),a=document.getElementById("view-info-docs"),s=document.getElementById("view-info-surveys"),r=document.getElementById("view-info-links"),o=document.getElementById("btn-info-new"),d=document.getElementById("btn-survey-new");function i(P){ln=P,[e,t,n].forEach(F=>{F&&(F.className="px-4 py-2 font-bold text-gray-500 hover:text-gray-700 border-b-2 border-transparent transition-colors flex items-center space-x-2 cursor-pointer")}),[a,s,r].forEach(F=>F==null?void 0:F.classList.add("hidden")),P==="docs"?(e.className="px-4 py-2 font-bold text-teal-600 border-b-2 border-teal-600 transition-colors flex items-center space-x-2 cursor-pointer",a==null||a.classList.remove("hidden"),o&&(o.classList.remove("hidden"),o.textContent="＋ 新規ドキュメント"),d&&d.classList.add("hidden")):P==="surveys"?(t.className="px-4 py-2 font-bold text-teal-600 border-b-2 border-teal-600 transition-colors flex items-center space-x-2 cursor-pointer",s==null||s.classList.remove("hidden"),o&&o.classList.add("hidden"),d&&Sn&&d.classList.remove("hidden")):(n.className="px-4 py-2 font-bold text-teal-600 border-b-2 border-teal-600 transition-colors flex items-center space-x-2 cursor-pointer",r==null||r.classList.remove("hidden"),o&&(o.classList.remove("hidden"),o.textContent="＋ 新規リンク"),d&&d.classList.add("hidden")),sd()}e==null||e.addEventListener("click",()=>i("docs")),t==null||t.addEventListener("click",()=>i("surveys")),n==null||n.addEventListener("click",()=>i("links"));const l=document.getElementById("input-info-search");l==null||l.addEventListener("input",P=>{ls=P.target.value,ln==="docs"?Ha():ln==="links"&&qa()}),o==null||o.addEventListener("click",()=>{ln==="docs"?od():ln==="links"&&id()}),(p=document.getElementById("btn-edit-top-announcement"))==null||p.addEventListener("click",wu),(f=document.getElementById("btn-close-top-editor"))==null||f.addEventListener("click",Jr),(b=document.getElementById("btn-cancel-top-editor"))==null||b.addEventListener("click",Jr),(y=document.getElementById("btn-top-tab-write"))==null||y.addEventListener("click",()=>Kr("write")),(g=document.getElementById("btn-top-tab-preview"))==null||g.addEventListener("click",()=>Kr("preview")),(m=document.getElementById("btn-save-top-announcement"))==null||m.addEventListener("click",Eu),(h=document.getElementById("btn-close-doc-reader"))==null||h.addEventListener("click",bu),(v=document.getElementById("btn-export-doc-md"))==null||v.addEventListener("click",hu),(E=document.getElementById("btn-close-doc-editor"))==null||E.addEventListener("click",zr),(k=document.getElementById("btn-cancel-doc-editor"))==null||k.addEventListener("click",zr),($=document.getElementById("btn-doc-tab-write"))==null||$.addEventListener("click",()=>Wr("write")),(_=document.getElementById("btn-doc-tab-preview"))==null||_.addEventListener("click",()=>Wr("preview")),(S=document.getElementById("btn-save-doc"))==null||S.addEventListener("click",vu);const c=document.getElementById("input-doc-attach-files");c==null||c.addEventListener("change",P=>{P.target.files&&yu(P.target.files)});const u=document.getElementById("input-doc-import-md");u==null||u.addEventListener("change",P=>{P.target.files&&P.target.files[0]&&xu(P.target.files[0])}),(x=document.getElementById("btn-close-link-editor"))==null||x.addEventListener("click",Yr),(I=document.getElementById("btn-cancel-link-editor"))==null||I.addEventListener("click",Yr),(w=document.getElementById("btn-save-link"))==null||w.addEventListener("click",_u),(B=document.getElementById("btn-info-sql-modal"))==null||B.addEventListener("click",$u),(N=document.getElementById("btn-close-info-sql"))==null||N.addEventListener("click",Iu),(D=document.getElementById("btn-copy-info-sql"))==null||D.addEventListener("click",Su)}function cr(e,t=!1){if(!e)return"";const n=e.split(`
`);let a="",s=!1,r=!1,o=!1,d="",i=!1,l=[],c=!1,u="",p="";const f=[];function b(){s&&(a+=`</ul>
`,s=!1),r&&(a+=`</ol>
`,r=!1),i&&(a+=mi(l),l=[],i=!1),c&&(a+=Lu(u,p),p="",c=!1)}for(let y=0;y<n.length;y++){let g=n[y];if(g.trim().startsWith("```")){o?(a+=`
                    <div class="relative my-3 group">
                        <pre class="bg-gray-900 text-gray-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-gray-800 leading-relaxed"><code>${zt(d.trim())}</code></pre>
                        <button class="btn-copy-code absolute top-2 right-2 px-2 py-1 text-[10px] font-bold rounded bg-gray-800 text-gray-300 hover:text-white border border-gray-700 opacity-0 group-hover:opacity-100 transition">コピー</button>
                    </div>
`,d="",o=!1):(b(),o=!0,g.trim().slice(3).trim());continue}if(o){d+=g+`
`;continue}const m=g.trim().match(/^>\s*\[!(NOTE|TIP|WARNING|IMPORTANT|CAUTION)\]/i);if(m){b(),c=!0,u=m[1].toUpperCase(),p="";continue}if(c)if(g.startsWith(">")){p+=g.replace(/^>\s?/,"")+`
`;continue}else b();if(g.trim().startsWith("|")&&g.trim().endsWith("|")){i||(b(),i=!0,l=[]),l.push(g.trim());continue}else i&&(a+=mi(l),l=[],i=!1);if(g.trim()===""){b();continue}if(/^(\*{3,}|-{3,}|_{3,})$/.test(g.trim())){b(),a+=`<hr class="my-6 border-t border-gray-200">
`;continue}if(g.startsWith("# ")){b();const E=g.slice(2).trim(),k=`heading-${f.length}`;f.push({level:1,text:E,id:k}),a+=`<h1 id="${k}" class="text-2xl font-bold text-gray-900 mt-6 mb-3 pb-2 border-b border-gray-200">${Qt(E)}</h1>
`;continue}if(g.startsWith("## ")){b();const E=g.slice(3).trim(),k=`heading-${f.length}`;f.push({level:2,text:E,id:k}),a+=`<h2 id="${k}" class="text-xl font-bold text-gray-800 mt-5 mb-2.5">${Qt(E)}</h2>
`;continue}if(g.startsWith("### ")){b();const E=g.slice(4).trim(),k=`heading-${f.length}`;f.push({level:3,text:E,id:k}),a+=`<h3 id="${k}" class="text-lg font-bold text-gray-800 mt-4 mb-2">${Qt(E)}</h3>
`;continue}if(g.startsWith("#### ")){b();const E=g.slice(5).trim();a+=`<h4 class="text-base font-semibold text-gray-700 mt-3 mb-1.5">${Qt(E)}</h4>
`;continue}if(g.startsWith("> ")){b(),a+=`<blockquote class="border-l-4 border-teal-500 pl-4 py-1.5 my-3 bg-teal-50/50 text-xs text-gray-700 rounded-r">${Qt(g.slice(2))}</blockquote>
`;continue}const h=g.trim().match(/^[-*]\s*\[([ xX])\]\s*(.*)/);if(h){b();const E=h[1].toLowerCase()==="x";a+=`
                <div class="flex items-center gap-2 my-1 text-xs text-gray-700">
                    <input type="checkbox" ${E?"checked":""} disabled class="rounded text-teal-600">
                    <span class="${E?"line-through text-gray-400":""}">${Qt(h[2])}</span>
                </div>
`;continue}if(g.trim().startsWith("- ")||g.trim().startsWith("* ")){r&&(a+=`</ol>
`,r=!1),s||(a+=`<ul class="list-disc list-inside my-2 space-y-1 text-xs text-gray-700 leading-relaxed">
`,s=!0);const E=g.trim().slice(2);a+=`  <li>${Qt(E)}</li>
`;continue}const v=g.trim().match(/^(\d+)\.\s+(.*)/);if(v){s&&(a+=`</ul>
`,s=!1),r||(a+=`<ol class="list-decimal list-inside my-2 space-y-1 text-xs text-gray-700 leading-relaxed">
`,r=!0),a+=`  <li>${Qt(v[2])}</li>
`;continue}b(),a+=`<p class="my-2 text-xs text-gray-700 leading-relaxed">${Qt(g)}</p>
`}return b(),t&&f.length>=2&&(a=`
            <div class="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6">
                <span class="text-xs font-bold text-gray-700 block mb-2">📑 目次</span>
                <ul class="space-y-1 text-xs">
                    ${f.map(g=>`
                        <li class="${g.level===2?"pl-3":g.level===3?"pl-6":""}">
                            <a href="#${g.id}" class="text-teal-600 hover:text-teal-800 hover:underline">
                                ${zt(g.text)}
                            </a>
                        </li>
                    `).join("")}
                </ul>
            </div>
        `+a),a}function Lu(e,t){let n="border-teal-500",a="bg-teal-50/70",s="text-teal-800",r="ℹ️",o="NOTE";e==="TIP"?(n="border-emerald-500",a="bg-emerald-50/70",s="text-emerald-800",r="💡",o="TIP"):e==="WARNING"||e==="CAUTION"?(n="border-amber-500",a="bg-amber-50/70",s="text-amber-800",r="⚠️",o="WARNING"):e==="IMPORTANT"&&(n="border-blue-500",a="bg-blue-50/70",s="text-blue-800",r="📌",o="IMPORTANT");const d=t.split(`
`).filter(i=>i.trim()).map(i=>`<p class="my-1 text-xs text-gray-700 leading-relaxed">${Qt(i)}</p>`).join("");return`
        <div class="border-l-4 ${n} ${a} p-3.5 my-3 rounded-r-xl border border-gray-200/50">
            <div class="flex items-center gap-1.5 font-bold text-xs ${s} mb-1">
                <span>${r}</span>
                <span>${o}</span>
            </div>
            ${d}
        </div>
    `}function mi(e){if(e.length<2)return"";let t='<div class="overflow-x-auto my-4 scrollbar-thin"><table class="min-w-full text-xs border border-gray-200 rounded-xl overflow-hidden">';const n=e[0].split("|").slice(1,-1).map(a=>a.trim());t+='<thead class="bg-gray-50 border-b border-gray-200"><tr>',n.forEach(a=>{t+=`<th class="px-3.5 py-2.5 text-left font-bold text-gray-700 border-r border-gray-200 last:border-r-0">${Qt(a)}</th>`}),t+="</tr></thead><tbody>";for(let a=2;a<e.length;a++){const s=e[a].split("|").slice(1,-1).map(r=>r.trim());t+=`<tr class="${a%2===0?"bg-white":"bg-gray-50/40"} border-b border-gray-100 last:border-b-0 hover:bg-teal-50/30">`,s.forEach(r=>{t+=`<td class="px-3.5 py-2.5 text-gray-600 border-r border-gray-100 last:border-r-0">${Qt(r)}</td>`}),t+="</tr>"}return t+="</tbody></table></div>",t}function Qt(e){if(!e)return"";let t=zt(e);return t=t.replace(/\*\*(.*?)\*\*/g,'<strong class="font-bold text-gray-900">$1</strong>'),t=t.replace(/\*(.*?)\*/g,'<em class="italic">$1</em>'),t=t.replace(/`([^`]+)`/g,'<code class="px-1.5 py-0.5 bg-gray-100 text-teal-700 rounded text-[11px] font-mono border border-gray-200">$1</code>'),t=t.replace(/\[(.*?)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer" class="text-teal-600 hover:text-teal-800 underline font-semibold">$1 ↗</a>'),t}function Eo(e){e.querySelectorAll(".btn-copy-code").forEach(t=>{t.addEventListener("click",()=>{var a;const n=((a=t.parentElement.querySelector("code"))==null?void 0:a.textContent)||"";navigator.clipboard.writeText(n).then(()=>{const s=t.textContent;t.textContent="コピー完了！",setTimeout(()=>{t.textContent=s},2e3)})})})}function zt(e){return e?String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}const ld="ants_training_settings_v1",_o=16,cd=1,ud=5,md=600,Bu=500,pi=50,$o=[{badge:"bg-rose-600 text-white",border:"border-rose-300",bar:"bg-rose-500",soft:"bg-rose-50 text-rose-800"},{badge:"bg-blue-600 text-white",border:"border-blue-300",bar:"bg-blue-500",soft:"bg-blue-50 text-blue-800"},{badge:"bg-emerald-600 text-white",border:"border-emerald-300",bar:"bg-emerald-500",soft:"bg-emerald-50 text-emerald-800"},{badge:"bg-amber-500 text-white",border:"border-amber-300",bar:"bg-amber-500",soft:"bg-amber-50 text-amber-800"},{badge:"bg-purple-600 text-white",border:"border-purple-300",bar:"bg-purple-500",soft:"bg-purple-50 text-purple-800"},{badge:"bg-cyan-600 text-white",border:"border-cyan-300",bar:"bg-cyan-500",soft:"bg-cyan-50 text-cyan-800"},{badge:"bg-orange-600 text-white",border:"border-orange-300",bar:"bg-orange-500",soft:"bg-orange-50 text-orange-800"},{badge:"bg-indigo-600 text-white",border:"border-indigo-300",bar:"bg-indigo-500",soft:"bg-indigo-50 text-indigo-800"}];function Ds(){return{groupCount:3,restSeconds:30,warningEnabled:!0,warningSeconds:5,startSoundEnabled:!0,voiceEnabled:!0,customNames:{}}}let ie=Ds(),Ae=[],Sa=[],ts=null,Va=null,Ss=null,un=null,gi=!1,fi=!1;function mn(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function pd(e){return`${String.fromCharCode(65+e)}組`}function gd(e){var n;const t=(n=ie.customNames)==null?void 0:n[String(e)];return t&&t.trim()?t.trim():pd(e)}function Io(e){return{id:`group-${e}`,index:e,label:gd(e),colorIdx:e%$o.length,status:"idle",reps:0,runStartAt:null,prevRunStartAt:null,restStartAt:null,restEndAt:null,restDurationMs:ie.restSeconds*1e3,lastLapMs:null,justStartedUntil:0,preWarnFired:!1,lastTickSec:null,lastTapAt:0}}function ka(e){const t=Math.max(0,Math.floor(e/1e3)),n=Math.floor(t/60),a=t%60,s=Math.floor(Math.max(0,e)%1e3/100);return n>0?`${n}:${String(a).padStart(2,"0")}`:`${a}.${s}`}function Sr(e){return Math.max(0,Math.ceil(e/1e3))}function Au(e){const t=new Date(e);return`${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}:${String(t.getSeconds()).padStart(2,"0")}`}function Ca(e,t,n){return Math.min(n,Math.max(t,e))}function Tu(){try{const e=localStorage.getItem(ld);if(!e){ie=Ds();return}const t=JSON.parse(e),n=Ds();ie={groupCount:Ca(Number(t.groupCount)||n.groupCount,cd,_o),restSeconds:Ca(Number(t.restSeconds)||n.restSeconds,ud,md),warningEnabled:typeof t.warningEnabled=="boolean"?t.warningEnabled:n.warningEnabled,warningSeconds:[3,5,10].includes(Number(t.warningSeconds))?Number(t.warningSeconds):n.warningSeconds,startSoundEnabled:typeof t.startSoundEnabled=="boolean"?t.startSoundEnabled:n.startSoundEnabled,voiceEnabled:typeof t.voiceEnabled=="boolean"?t.voiceEnabled:n.voiceEnabled,customNames:t.customNames&&typeof t.customNames=="object"?t.customNames:{}}}catch(e){console.warn("Training settings load failed:",e),ie=Ds()}}function Zn(){try{localStorage.setItem(ld,JSON.stringify(ie))}catch(e){console.warn("Training settings save failed:",e)}}function ot(){try{const e=window.AudioContext||window.webkitAudioContext;return e?(Va||(Va=new e),Va.state==="suspended"&&Va.resume().catch(()=>{}),Va):null}catch{return null}}function Qs(e,t,n="sine",a=.35,s=0){try{const r=ot();if(!r)return;const o=r.currentTime+s,d=r.createOscillator(),i=r.createGain();d.type=n,d.frequency.setValueAtTime(e,o),i.gain.setValueAtTime(1e-4,o),i.gain.exponentialRampToValueAtTime(Math.max(.001,a),o+.012),i.gain.exponentialRampToValueAtTime(1e-4,o+t),d.connect(i),i.connect(r.destination),d.start(o),d.stop(o+t+.02)}catch{}}function fd(){Qs(523.25,.08,"sine",.25,0)}function bd(){Qs(659.25,.09,"triangle",.38,0),Qs(659.25,.09,"triangle",.38,.14)}function Cu(){Qs(783.99,.09,"sine",.42,0)}function Du(e){if(!Ss||Ss.sampleRate!==e.sampleRate){const t=Math.floor(e.sampleRate*.6),n=e.createBuffer(1,t,e.sampleRate),a=n.getChannelData(0);for(let s=0;s<t;s++)a[s]=Math.random()*2-1;Ss=n}return Ss}function cs(){try{const e=ot();if(!e)return;const t=e.currentTime,n=t+.55,a=e.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.55,t+.025),a.gain.setValueAtTime(.5,t+.42),a.gain.exponentialRampToValueAtTime(1e-4,t+.52),a.connect(e.destination);const s=e.createGain();s.gain.setValueAtTime(.78,t),s.connect(a);const r=e.createOscillator();r.type="sine",r.frequency.setValueAtTime(2450,t),r.frequency.linearRampToValueAtTime(2780,t+.04),r.frequency.linearRampToValueAtTime(2680,t+.52),r.connect(s);const o=e.createOscillator();o.type="sine",o.frequency.setValueAtTime(4900,t),o.frequency.linearRampToValueAtTime(5560,t+.04);const d=e.createGain();d.gain.setValueAtTime(.08,t),o.connect(d),d.connect(s);const i=e.createOscillator();i.type="sine",i.frequency.setValueAtTime(38,t);const l=e.createGain();l.gain.setValueAtTime(95,t),i.connect(l),l.connect(r.frequency);const c=e.createGain();c.gain.setValueAtTime(.22,t),i.connect(c),c.connect(s.gain);const u=e.createBufferSource();u.buffer=Du(e);const p=e.createBiquadFilter();p.type="bandpass",p.frequency.setValueAtTime(2780,t),p.Q.setValueAtTime(3.5,t);const f=e.createGain();f.gain.setValueAtTime(1e-4,t),f.gain.exponentialRampToValueAtTime(.18,t+.025),f.gain.linearRampToValueAtTime(.1,t+.12),f.gain.setValueAtTime(.1,t+.42),f.gain.exponentialRampToValueAtTime(1e-4,t+.52),u.connect(p),p.connect(f),f.connect(a),r.start(t),o.start(t),i.start(t),u.start(t),r.stop(n),o.stop(n),i.stop(n),u.stop(n)}catch{}}function ns(e,{priority:t=!1}={}){if(ie.voiceEnabled)try{if(!("speechSynthesis"in window)||typeof SpeechSynthesisUtterance>"u")return;t&&window.speechSynthesis.cancel();const n=new SpeechSynthesisUtterance(e);n.lang="ja-JP",n.rate=1.15,n.pitch=1.05,n.volume=1,window.speechSynthesis.speak(n)}catch{}}function Qr(e){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(e)}catch{}}function Ka(){const e=document.getElementById("training-wakelock-badge");if(!e)return;if(!(typeof navigator<"u"&&"wakeLock"in navigator)){e.className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-900/70 text-rose-200 border border-rose-700",e.textContent="自動消灯注意";return}un?(e.className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-400/50",e.textContent="☀️ 常時点灯中"):(e.className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-900/70 text-rose-200 border border-rose-700",e.textContent="常時点灯OFF")}async function hd(){try{if(typeof navigator>"u"||!("wakeLock"in navigator)){Ka();return}if(un)return;const e=document.getElementById("training-view");if(e&&e.classList.contains("hidden")||document.visibilityState!=="visible")return;un=await navigator.wakeLock.request("screen"),un.addEventListener("release",()=>{un=null,Ka()}),Ka()}catch{un=null,Ka()}}async function Nu(){try{if(un){const e=un;un=null,await e.release()}}catch{un=null}finally{Ka()}}function ja(e,t,n="info"){Sa.unshift({time:Au(Date.now()),groupLabel:e,message:t,tone:n}),Sa.length>pi&&(Sa.length=pi),So()}function So(){const e=document.getElementById("training-log-list");if(e){if(Sa.length===0){e.innerHTML='<li class="text-xs text-gray-400 py-2 text-center">まだ記録はありません</li>';return}e.innerHTML=Sa.map(t=>{const n=t.tone==="start"?"bg-emerald-100 text-emerald-800":t.tone==="arrive"?"bg-amber-100 text-amber-800":"bg-gray-100 text-gray-700";return`
            <li class="flex items-center justify-between gap-2 py-1.5 px-2.5 rounded-lg bg-gray-50 border border-gray-100 text-xs">
                <div class="flex items-center gap-2 min-w-0">
                    <span class="font-mono text-[11px] text-gray-400 shrink-0">${mn(t.time)}</span>
                    <span class="px-1.5 py-0.5 rounded font-bold text-[11px] shrink-0 ${n}">${mn(t.groupLabel)}</span>
                    <span class="text-gray-700 truncate">${mn(t.message)}</span>
                </div>
            </li>
        `}).join("")}}function yd(e){for(;Ae.length<e;)Ae.push(Io(Ae.length));Ae.length>e&&(Ae.length=e)}function Ns(e){const t=Ca(Number(e)||1,cd,_o);if(t<Ae.length){const n=Ae.slice(t);if(n.some(s=>s.status!=="idle"||s.reps>0)){const s=n.map(r=>r.label).join("・");if(!window.confirm(`${s} は計測中または記録があります。組数を減らしてもよろしいですか？`)){Da();return}}}ie.groupCount=t,Zn(),yd(t),Da(),Mt(),rn(Date.now())}function Mu(){Ae.length>=_o||Ns(Ae.length+1)}function Pu(e){const t=Ae.find(r=>r.id===e);if(!t)return;const n=pd(t.index),a=window.prompt(`組名を入力してください（空欄で「${n}」に戻ります）`,t.label);if(a===null)return;const s=a.trim();s?ie.customNames[String(t.index)]=s:delete ie.customNames[String(t.index)],t.label=gd(t.index),Zn(),Mt(),rn(Date.now())}function ks(e){const t=Ca(Math.round(Number(e)||30),ud,md);ie.restSeconds=t,Zn(),Da()}function Ru(e){ot();const t=Ae.find(a=>a.id===e);if(!t)return;const n=Date.now();t.status="running",t.runStartAt=n,t.justStartedUntil=n+2e3,ja(t.label,`${t.reps+1}本目 スタート`,"start"),Mt(),rn(n)}function Ou(){ot();const e=Date.now(),t=Ae.filter(n=>n.status==="idle");t.length!==0&&(t.forEach(n=>{n.status="running",n.runStartAt=e,n.justStartedUntil=e+2e3}),ie.startSoundEnabled&&cs(),ja("一斉",`${t.map(n=>n.label).join("・")} スタート`,"start"),Mt(),rn(e))}function Fu(e){ot();const t=Ae.find(s=>s.id===e);if(!t)return;const n=Date.now();if(n-t.lastTapAt<Bu||(t.lastTapAt=n,t.status==="resting"))return;t.prevRunStartAt=t.runStartAt,t.status==="running"&&t.runStartAt?t.lastLapMs=Math.max(0,n-t.runStartAt):t.lastLapMs=null,t.reps+=1,t.status="resting",t.restStartAt=n,t.restDurationMs=ie.restSeconds*1e3,t.restEndAt=n+t.restDurationMs,t.preWarnFired=!1,t.lastTickSec=null,t.justStartedUntil=0,fd(),Qr(40);const a=t.lastLapMs!=null?`（走タイム ${ka(t.lastLapMs)}秒）`:"";ja(t.label,`${t.reps}本目 到着 → ${ie.restSeconds}秒休憩開始${a}`,"arrive"),Mt(),ws(n),rn(n)}function Hu(e){ot();const t=Ae.find(a=>a.id===e);if(!t||t.status!=="resting")return;const n=Date.now();t.reps=Math.max(0,t.reps-1),t.status=t.prevRunStartAt?"running":"idle",t.runStartAt=t.prevRunStartAt,t.prevRunStartAt=null,t.restStartAt=null,t.restEndAt=null,t.preWarnFired=!1,t.lastTickSec=null,ja(t.label,"到着タップを取り消しました","info"),Mt(),ws(n),rn(n)}function qu(e){ot();const t=Ae.find(a=>a.id===e);if(!t||t.status!=="resting")return;const n=Date.now();t.status="running",t.runStartAt=n,t.restStartAt=null,t.restEndAt=null,t.preWarnFired=!1,t.lastTickSec=null,t.justStartedUntil=n+2500,ie.startSoundEnabled&&cs(),ja(t.label,`${t.reps+1}本目 手動スタート`,"start"),Mt(),rn(n)}function bi(e,t){ot();const n=Ae.find(o=>o.id===e);if(!n||n.status!=="resting"||!n.restEndAt)return;const a=Date.now(),s=Math.max(a+1e3,n.restEndAt+t*1e3);n.restEndAt=s,n.restDurationMs=Math.max(1e3,s-(n.restStartAt||a));const r=(s-a)/1e3;r>ie.warningSeconds&&(n.preWarnFired=!1),r>3&&(n.lastTickSec=null),ws(a),rn(a)}function ju(e){const t=Ae.find(a=>a.id===e);if(!t||(t.status!=="idle"||t.reps>0)&&!window.confirm(`${t.label} をリセットしますか？（本数・計測が初期化されます）`))return;const n=t.index;Ae[n]=Io(n),Mt(),rn(Date.now())}function Uu(){Ae.some(t=>t.status!=="idle"||t.reps>0)&&!window.confirm("全ての組の本数とタイマーをリセットしますか？")||(Ae=Ae.map(t=>Io(t.index)),Mt(),rn(Date.now()))}function Xr(){const e=Date.now();let t=!1;for(const n of Ae){if(n.status!=="resting"||!n.restEndAt)continue;const a=n.restEndAt-e;if(a<=0){const s=-a;n.status="running",n.runStartAt=n.restEndAt,n.restStartAt=null,n.restEndAt=null,n.preWarnFired=!1,n.lastTickSec=null,n.justStartedUntil=e+3e3,t=!0,s<=5e3&&(ie.startSoundEnabled&&cs(),ns(`${n.label}、スタート`,{priority:!0}),Qr([200,80,200])),ja(n.label,`${n.reps+1}本目 スタート！`,"start")}else if(ie.warningEnabled){const s=Math.ceil(a/1e3),r=ie.warningSeconds;s<=r&&!n.preWarnFired&&a>3e3&&(n.preWarnFired=!0,bd(),ns(`${n.label}、あと${r}秒`),Qr([80,50,80])),s<=Math.min(3,r)&&s>=1&&n.lastTickSec!==s&&(n.lastTickSec=s,r===3&&s===3&&!n.preWarnFired&&(n.preWarnFired=!0,ns(`${n.label}、あと3秒`)),Cu())}}t&&Mt(),ws(e),rn(e)}function ws(e){const t=document.getElementById("training-groups-grid");if(t)for(const n of Ae){const a=t.querySelector(`[data-group-id="${n.id}"][data-role="card"]`);if(a){if(n.status==="resting"&&n.restEndAt){const s=Math.max(0,n.restEndAt-e),r=Math.ceil(s/1e3),o=Ca(s/Math.max(1e3,n.restDurationMs)*100,0,100),d=ie.warningEnabled&&r<=ie.warningSeconds,i=a.querySelector('[data-role="countdown"]');i&&(i.textContent=ka(s),i.className=d?"font-mono font-black text-5xl sm:text-6xl tracking-tight text-red-600 tabular-nums":"font-mono font-black text-5xl sm:text-6xl tracking-tight text-gray-900 tabular-nums");const l=a.querySelector('[data-role="progress"]');l&&(l.style.width=`${o.toFixed(1)}%`,l.className=d?"h-full transition-all duration-100 bg-red-500 rounded-full":`h-full transition-all duration-100 ${$o[n.colorIdx].bar} rounded-full`),d&&r<=3?a.classList.add("training-urgent-pulse","border-red-500","bg-red-50/70"):d?(a.classList.remove("training-urgent-pulse"),a.classList.add("border-amber-400","bg-amber-50/50"),a.classList.remove("border-red-500","bg-red-50/70")):a.classList.remove("training-urgent-pulse","border-red-500","bg-red-50/70","border-amber-400","bg-amber-50/50")}else if(n.status==="running"&&n.runStartAt){const s=Math.max(0,e-n.runStartAt),r=a.querySelector('[data-role="elapsed"]');r&&(r.textContent=ka(s)),n.justStartedUntil>e?a.classList.add("training-go-flash"):a.classList.remove("training-go-flash")}}}}function rn(e){const t=document.getElementById("training-next-banner");if(!t)return;const n=Ae.filter(r=>r.status==="running"&&r.justStartedUntil>e),a=Ae.filter(r=>r.status==="resting"&&r.restEndAt).sort((r,o)=>r.restEndAt-o.restEndAt);if(n.length>0){const r=n.map(d=>mn(d.label)).join("・"),o=a.length>0?`<span class="text-xs sm:text-sm font-bold text-emerald-100 ml-auto">次: ${mn(a[0].label)} あと ${Sr(a[0].restEndAt-e)}秒</span>`:"";t.className="rounded-2xl p-3.5 sm:p-4 shadow-md border-2 border-emerald-400 bg-emerald-600 text-white flex items-center gap-3 flex-wrap",t.innerHTML=`
            <span class="text-2xl">🚀</span>
            <div class="font-black text-lg sm:text-xl tracking-wide">${r} スタート！</div>
            ${o}
        `;return}if(a.length>0){const r=a[0],o=Sr(r.restEndAt-e),d=ie.warningEnabled&&o<=ie.warningSeconds,i=a.slice(1).map(l=>`${mn(l.label)} (${Sr(l.restEndAt-e)}秒)`).join(" / ");t.className=d?"rounded-2xl p-3.5 sm:p-4 shadow-md border-2 border-red-400 bg-red-600 text-white flex items-center justify-between gap-3 flex-wrap":"rounded-2xl p-3.5 sm:p-4 shadow-sm border border-amber-300 bg-amber-50 text-amber-950 flex items-center justify-between gap-3 flex-wrap",t.innerHTML=`
            <div class="flex items-center gap-2.5">
                <span class="text-xl">${d?"🔔":"⏱️"}</span>
                <div>
                    <div class="text-[11px] font-bold ${d?"text-red-100":"text-amber-700"}">次のスタート</div>
                    <div class="text-base sm:text-lg font-black leading-tight">
                        ${mn(r.label)}：あと <span class="font-mono text-2xl tabular-nums">${o}</span> 秒
                    </div>
                </div>
            </div>
            ${i?`<div class="text-xs font-semibold ${d?"text-red-100":"text-amber-800"}">待機: ${i}</div>`:""}
        `;return}const s=Ae.filter(r=>r.status==="running").length;t.className="rounded-2xl p-3 sm:p-3.5 shadow-xs border border-gray-200 bg-white text-gray-700 flex items-center justify-between gap-2 flex-wrap",t.innerHTML=s>0?`<div class="flex items-center gap-2 text-sm font-bold text-blue-700"><span>🏃</span><span>${s}組が走行中です。ゴールした組の「到着」をタップしてください。</span></div>`:'<div class="flex items-center gap-2 text-sm font-semibold text-gray-500"><span>🏁</span><span>「全組スタート」または各組のボタンから開始してください（到着タップから休憩スタートも可）。</span></div>'}function Da(){const e=document.getElementById("training-group-count-display");e&&(e.textContent=`${ie.groupCount}組`),document.querySelectorAll(".training-group-preset").forEach(o=>{Number(o.dataset.count)===ie.groupCount?o.className="training-group-preset px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-600 text-white shadow-xs transition cursor-pointer":o.className="training-group-preset px-2.5 py-1 rounded-lg text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 transition cursor-pointer"});const t=document.getElementById("input-training-rest-sec");t&&(t.value=String(ie.restSeconds)),document.querySelectorAll(".training-rest-preset").forEach(o=>{Number(o.dataset.sec)===ie.restSeconds?o.className="training-rest-preset px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-600 text-white shadow-xs transition cursor-pointer":o.className="training-rest-preset px-2.5 py-1 rounded-lg text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 transition cursor-pointer"});const n=document.getElementById("training-toggle-warning");n&&(n.checked=ie.warningEnabled);const a=document.getElementById("select-training-warning-sec");a&&(a.value=String(ie.warningSeconds),a.disabled=!ie.warningEnabled);const s=document.getElementById("training-toggle-start-sound");s&&(s.checked=ie.startSoundEnabled);const r=document.getElementById("training-toggle-voice");r&&(r.checked=ie.voiceEnabled)}function Mt(){const e=document.getElementById("training-groups-grid");if(!e)return;const t=Date.now();e.innerHTML=Ae.map(n=>{const a=$o[n.colorIdx],s=mn(n.label),r=n.lastLapMs!=null?`前回走: ${ka(n.lastLapMs)}秒`:"";if(n.status==="resting"&&n.restEndAt){const o=Math.max(0,n.restEndAt-t),d=Ca(o/Math.max(1e3,n.restDurationMs)*100,0,100);return`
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
                        <div data-role="countdown" class="font-mono font-black text-5xl sm:text-6xl tracking-tight text-gray-900 tabular-nums">${ka(o)}</div>
                        <div class="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden mt-2.5">
                            <div data-role="progress" class="h-full transition-all duration-100 ${a.bar} rounded-full" style="width: ${d.toFixed(1)}%"></div>
                        </div>
                        ${r?`<div class="text-[11px] font-semibold text-gray-500 mt-1.5">${mn(r)}</div>`:""}
                    </div>

                    <div class="grid grid-cols-4 gap-1.5 pt-1">
                        <button type="button" data-action="adjust-minus" data-group-id="${n.id}" class="py-2 rounded-xl bg-gray-100 hover:bg-gray-200 active:scale-95 text-gray-700 font-bold text-xs transition cursor-pointer">-5秒</button>
                        <button type="button" data-action="adjust-plus" data-group-id="${n.id}" class="py-2 rounded-xl bg-gray-100 hover:bg-gray-200 active:scale-95 text-gray-700 font-bold text-xs transition cursor-pointer">+5秒</button>
                        <button type="button" data-action="undo" data-group-id="${n.id}" class="py-2 rounded-xl bg-amber-100 hover:bg-amber-200 active:scale-95 text-amber-900 font-bold text-xs transition cursor-pointer">戻す</button>
                        <button type="button" data-action="skip" data-group-id="${n.id}" class="py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-xs transition cursor-pointer shadow-xs">即GO</button>
                    </div>
                </div>
            `}if(n.status==="running"){const o=n.runStartAt?Math.max(0,t-n.runStartAt):0,d=n.justStartedUntil>t?"training-go-flash":"";return`
                <div data-group-id="${n.id}" data-role="card" class="rounded-2xl bg-white border-2 border-blue-300 shadow-sm p-4 flex flex-col gap-3 transition-colors ${d}">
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
                        <div data-role="elapsed" class="font-mono font-bold text-3xl text-gray-800 tabular-nums">${ka(o)}</div>
                        ${r?`<div class="text-[11px] font-semibold text-gray-500 mt-1">${mn(r)}</div>`:'<div class="text-[11px] text-gray-400 mt-1">ゴールしたら下をタップ</div>'}
                    </div>

                    <button type="button" data-action="arrive" data-group-id="${n.id}" class="w-full py-4 px-4 rounded-2xl bg-rose-600 hover:bg-rose-700 active:scale-[0.98] text-white font-black text-lg shadow-md transition cursor-pointer">
                        🏁 到着（${ie.restSeconds}秒休憩）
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
                        🏁 到着(${ie.restSeconds}s)
                    </button>
                </div>
            </div>
        `}).join("")}function Gu(){ts||(ts=setInterval(Xr,100),Xr())}function Vu(){ts&&(clearInterval(ts),ts=null)}function zu(){var e,t,n,a,s,r,o,d,i,l,c,u,p,f,b;gi||(gi=!0,(e=document.getElementById("btn-training-group-minus"))==null||e.addEventListener("click",()=>{ot(),Ns(ie.groupCount-1)}),(t=document.getElementById("btn-training-group-plus"))==null||t.addEventListener("click",()=>{ot(),Ns(ie.groupCount+1)}),document.querySelectorAll(".training-group-preset").forEach(y=>{y.addEventListener("click",()=>{ot(),Ns(Number(y.dataset.count))})}),(n=document.getElementById("btn-training-rest-minus"))==null||n.addEventListener("click",()=>{ot(),ks(ie.restSeconds-5),Mt()}),(a=document.getElementById("btn-training-rest-plus"))==null||a.addEventListener("click",()=>{ot(),ks(ie.restSeconds+5),Mt()}),(s=document.getElementById("input-training-rest-sec"))==null||s.addEventListener("change",y=>{ks(Number(y.target.value)),Mt()}),document.querySelectorAll(".training-rest-preset").forEach(y=>{y.addEventListener("click",()=>{ot(),ks(Number(y.dataset.sec)),Mt()})}),(r=document.getElementById("training-toggle-warning"))==null||r.addEventListener("change",y=>{ot(),ie.warningEnabled=!!y.target.checked,Zn(),Da(),ws(Date.now()),rn(Date.now())}),(o=document.getElementById("select-training-warning-sec"))==null||o.addEventListener("change",y=>{ie.warningSeconds=Number(y.target.value),Zn(),Da()}),(d=document.getElementById("training-toggle-start-sound"))==null||d.addEventListener("change",y=>{ot(),ie.startSoundEnabled=!!y.target.checked,Zn()}),(i=document.getElementById("training-toggle-voice"))==null||i.addEventListener("change",y=>{ot(),ie.voiceEnabled=!!y.target.checked,Zn()}),(l=document.getElementById("btn-training-test-sound"))==null||l.addEventListener("click",()=>{ot(),ie.warningEnabled?(bd(),setTimeout(()=>{ie.startSoundEnabled&&cs(),ns("A組、スタート",{priority:!0})},350)):(ie.startSoundEnabled?cs():fd(),ns("A組、スタート",{priority:!0}))}),(c=document.getElementById("btn-training-start-all"))==null||c.addEventListener("click",Ou),(u=document.getElementById("btn-training-add-group"))==null||u.addEventListener("click",()=>{ot(),Mu()}),(p=document.getElementById("btn-training-reset-all"))==null||p.addEventListener("click",Uu),(f=document.getElementById("btn-training-clear-log"))==null||f.addEventListener("click",()=>{Sa=[],So()}),(b=document.getElementById("training-groups-grid"))==null||b.addEventListener("click",y=>{const g=y.target.closest("button[data-action]");if(!g)return;const m=g.dataset.action,h=g.dataset.groupId;if(h)switch(m){case"start":Ru(h);break;case"arrive":Fu(h);break;case"undo":Hu(h);break;case"skip":qu(h);break;case"adjust-minus":bi(h,-5);break;case"adjust-plus":bi(h,5);break;case"rename":Pu(h);break;case"reset":ju(h);break}}),document.addEventListener("visibilitychange",()=>{const y=document.getElementById("training-view");!y||y.classList.contains("hidden")||document.visibilityState==="visible"&&(hd(),Xr())}))}function Xs(){fi||(Tu(),yd(ie.groupCount),fi=!0),zu(),Da(),Mt(),So(),Gu(),hd()}function Wu(){Vu(),Nu()}const xd={},Ju="https://arcdgbzqfengqyvfbodt.supabase.co",Ku="sb_publishable_Ei6ti5lKjAECmi36haftpw_DQsKMp4p",Na=xd?"https://arcdgbzqfengqyvfbodt.supabase.co":Ju,Zs=xd?"sb_publishable_Ei6ti5lKjAECmi36haftpw_DQsKMp4p":Ku;Na.startsWith("https://")||console.warn("設定警告: VITE_SUPABASE_URL に https:// が含まれていません。値: "+Na);console.log("Checking Supabase URL:","Exists");if(!window.supabaseClient&&window.supabase&&window.supabase.createClient&&Na&&Zs)try{window.supabaseClient=window.supabase.createClient(Na,Zs)}catch(e){console.error("Supabase初期化エラー:",e)}const C=window.supabaseClient||null;let ne=null,Ma=!1,it="user";function ur(e){return e=e.trim(),e?e.includes("@")?e:`${e}@ants.local`:""}function ca(e){return e?e.endsWith("@ants.local")?e.split("@")[0]:e:""}let La=0,on=null;function Yu(e){const t=document.getElementById("loading-overlay");if(t){const n=t.querySelector("span");n&&(n.textContent=e)}on||(on=document.createElement("div"),on.id="loading-detail-text",on.className="fixed bottom-2 right-2 text-xs md:text-sm font-bold text-gray-600 bg-white/90 border border-gray-300 px-3 py-1.5 rounded shadow-lg pointer-events-none z-[9999] transition-opacity duration-300",document.body.appendChild(on)),on.textContent=e,on.style.opacity="1"}function ee(e="通信中..."){La++;const t=document.getElementById("loading-overlay");t&&La===1&&t.classList.remove("hidden"),Yu(e)}function Q(){var e;La--,La<=0&&(La=0,(e=document.getElementById("loading-overlay"))==null||e.classList.add("hidden"),on&&(on.style.opacity="0"))}function It(){var e;La=0,(e=document.getElementById("loading-overlay"))==null||e.classList.add("hidden"),on&&(on.style.opacity="0")}async function Ke(e,t="通信中..."){ee(t);try{return await e()}catch(n){throw console.error("Supabase DB Error:",n),It(),n.message==="Load failed"||n.message==="Failed to fetch"?alert(`サーバー通信エラー: 通信に失敗しました。
ネットワーク接続、または環境変数(Supabase URL)の設定が正しいか確認してください。`):alert(`サーバー通信エラー:
`+n.message),n}finally{Q()}}async function xe(e,t){if(ne&&e!=="NAVIGATE")try{await C.from("action_logs").insert({user_email:ne.email,action_type:e,details:t})}catch(n){console.error("Log error:",n)}}function hi(){var e,t,n,a,s,r,o,d,i,l,c,u,p,f,b,y,g,m,h,v,E,k,$,_,S,x,I,w,B,N,D,P,F,T,L,R,M,q,V,U,K,A,j,W,de,re,le,ce,be;if(!window.isDomInitialized)try{if(window.isDomInitialized=!0,document.title="bb-sys for arinko ants.",document.body){const te=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,!1);let Y;for(;Y=te.nextNode();)Y.nodeValue.includes("配車調整アプリ")&&(Y.nodeValue=Y.nodeValue.replace(/配車調整アプリ/g,"bb-sys for arinko ants.")),Y.nodeValue.includes("少年野球に役立つツール for arinko ants.")&&(Y.nodeValue=Y.nodeValue.replace(/少年野球に役立つツール for arinko ants./g,"bb-sys for arinko ants."))}document.documentElement.style.setProperty("--layout-columns",to),window.addEventListener("resize",xi),xi(),(e=document.getElementById("btn-login"))==null||e.addEventListener("click",yi),(t=document.getElementById("auth-form"))==null||t.addEventListener("submit",yi),(n=document.getElementById("btn-logout"))==null||n.addEventListener("click",za),(a=document.getElementById("btn-logout-menu"))==null||a.addEventListener("click",za),(s=document.getElementById("btn-clear-cache"))==null||s.addEventListener("click",Qu),(r=document.getElementById("link-to-signup"))==null||r.addEventListener("click",te=>{te.preventDefault(),ue("signup-view")}),(o=document.getElementById("link-to-reset"))==null||o.addEventListener("click",te=>{te.preventDefault(),ue("password-reset-view")}),document.querySelectorAll(".link-back-to-login").forEach(te=>te.addEventListener("click",Y=>{Y.preventDefault(),ue("auth-view")})),(d=document.getElementById("btn-submit-signup"))==null||d.addEventListener("click",Xu),(i=document.getElementById("btn-send-reset"))==null||i.addEventListener("click",Zu),(l=document.getElementById("btn-update-password"))==null||l.addEventListener("click",em),(c=document.getElementById("btn-change-password"))==null||c.addEventListener("click",()=>{var te;(te=document.getElementById("change-password-modal"))==null||te.classList.remove("hidden")}),(u=document.getElementById("btn-close-change-password"))==null||u.addEventListener("click",()=>{var te;(te=document.getElementById("change-password-modal"))==null||te.classList.add("hidden")}),(p=document.getElementById("btn-submit-change-password"))==null||p.addEventListener("click",tm);const oe=document.getElementById("btn-change-password");oe&&(oe.textContent="パスワード変更"),(f=document.getElementById("nav-users"))==null||f.addEventListener("click",us),(b=document.getElementById("btn-admin-add-user"))==null||b.addEventListener("click",adminAddUser),(y=document.getElementById("btn-reload-users"))==null||y.addEventListener("click",Se),(g=document.getElementById("btn-save-all-users"))==null||g.addEventListener("click",nm),(m=document.getElementById("admin-users-sort"))==null||m.addEventListener("change",te=>{localStorage.setItem("admin_users_sort",te.target.value),Se()}),(h=document.getElementById("btn-export-users"))==null||h.addEventListener("click",Gm),(v=document.getElementById("btn-import-users"))==null||v.addEventListener("click",()=>document.getElementById("input-import-users-csv").click()),(E=document.getElementById("btn-download-users-sample"))==null||E.addEventListener("click",Jm),(k=document.getElementById("input-import-users-csv"))==null||k.addEventListener("change",Vm),($=document.getElementById("btn-close-csv-modal"))==null||$.addEventListener("click",nr),(_=document.getElementById("btn-close-csv-modal-x"))==null||_.addEventListener("click",nr),(S=document.getElementById("btn-execute-csv-import"))==null||S.addEventListener("click",zm);const Ge=document.getElementById("btn-admin-add-user");if(Ge&&!document.getElementById("btn-admin-add-dummy-user")){const te=document.createElement("button");te.id="btn-admin-add-dummy-user",te.className="ml-2 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded shadow font-bold text-sm",te.textContent="代行専用メンバー追加",te.onclick=adminAddDummyUser,(x=Ge.parentNode)==null||x.appendChild(te)}const $e=document.querySelector("#view-master #btn-load-logs");$e&&$e.remove();const ht=document.querySelector("#view-master #log-list");if(ht){const te=ht.closest(".bg-white");te?te.remove():ht.remove()}document.querySelectorAll("#view-master h2").forEach(te=>{te.textContent.includes("操作ログ")&&te.remove()});const ct=document.getElementById("tab-master-admin");if(ct&&!document.getElementById("tab-logs-admin")){const te=ct.parentElement,Y=document.createElement("button");Y.id="tab-logs-admin",Y.className="px-4 py-2 font-bold text-gray-500 hover:text-gray-700 border-b-2 border-transparent transition-colors",Y.textContent="操作ログ",te==null||te.appendChild(Y);const we=document.createElement("div");we.id="tab-content-logs-admin",we.className="hidden",we.innerHTML=`
                <div class="mb-4 flex space-x-2 mt-4">
                    <button id="btn-load-logs" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow font-bold">最新を読み込み</button>
                </div>
                <div class="bg-white p-4 rounded-lg shadow-md overflow-x-auto">
                    <div id="log-list" class="min-w-[600px] text-sm flex flex-col">
                        <p class="text-gray-500 py-4 text-center">「最新を読み込み」ボタンを押してください</p>
                    </div>
                </div>
            `;const O=document.getElementById("tab-content-master-admin");O&&O.parentElement&&O.parentElement.appendChild(we)}const at=te=>{[{btnId:"tab-users-admin",contentId:"tab-content-users-admin"},{btnId:"tab-master-admin",contentId:"tab-content-master-admin"},{btnId:"tab-logs-admin",contentId:"tab-content-logs-admin"}].forEach(we=>{const O=document.getElementById(we.btnId),G=document.getElementById(we.contentId);!O||!G||(we.btnId===te?(O.className="px-4 py-2 font-bold text-blue-600 border-b-2 border-blue-600 transition-colors",G.classList.remove("hidden"),te==="tab-logs-admin"&&ms()):(O.className="px-4 py-2 font-bold text-gray-500 hover:text-gray-700 border-b-2 border-transparent transition-colors",G.classList.add("hidden")))})};(I=document.getElementById("tab-users-admin"))==null||I.addEventListener("click",()=>at("tab-users-admin")),(w=document.getElementById("tab-master-admin"))==null||w.addEventListener("click",()=>at("tab-master-admin")),(B=document.getElementById("tab-logs-admin"))==null||B.addEventListener("click",()=>at("tab-logs-admin")),(N=document.getElementById("btn-load-logs"))==null||N.addEventListener("click",ms),(D=document.getElementById("btn-app-dispatch"))==null||D.addEventListener("click",()=>{var te;ue("app-view","dispatch"),Ma?(te=document.getElementById("nav-dispatch"))==null||te.click():eo()}),(P=document.getElementById("btn-app-attendance"))==null||P.addEventListener("click",async()=>{ue("attendance-view"),await Ke(Dr,"出欠管理画面を準備中...")}),(F=document.getElementById("btn-app-dashboard"))==null||F.addEventListener("click",async()=>{await Ke(Pr,"ダッシュボードを準備中..."),ue("dashboard-view")}),(T=document.getElementById("btn-app-info"))==null||T.addEventListener("click",async()=>{await Ke(async()=>{await Cs({supabaseClient:C,currentUser:ne,currentUserRole:it})},"Info画面を準備中..."),ue("info-view")}),(L=document.getElementById("btn-back-to-menu-info"))==null||L.addEventListener("click",()=>ue("app-menu-view")),(R=document.getElementById("btn-logout-info"))==null||R.addEventListener("click",za),(M=document.getElementById("btn-back-to-menu"))==null||M.addEventListener("click",()=>{ue("app-menu-view")}),(q=document.getElementById("btn-back-to-menu-att"))==null||q.addEventListener("click",()=>ue("app-menu-view")),(V=document.getElementById("btn-logout-att"))==null||V.addEventListener("click",za),(U=document.getElementById("btn-change-password-menu"))==null||U.addEventListener("click",ko);const yt=(K=document.getElementById("app-menu-view"))==null?void 0:K.querySelector(".space-y-4");yt&&(yt.className="w-full max-w-xs mx-auto space-y-3 mt-4");const st=document.getElementById("btn-app-dispatch");st&&(st.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-blue-600 hover:bg-blue-700 hover:shadow-lg text-white text-left",st.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">🚗</span><span>配車調整</span></div><span class="text-white/60 text-sm font-normal">❯</span>');const Qe=document.getElementById("btn-app-attendance");Qe&&(Qe.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-green-600 hover:bg-green-700 hover:shadow-lg text-white text-left",Qe.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">📅</span><span>出欠管理</span></div><span class="text-white/60 text-sm font-normal">❯</span>');const Te=document.getElementById("btn-app-simulator");Te&&(Te.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-amber-600 hover:bg-amber-700 hover:shadow-lg text-white text-left",Te.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">⚾</span><span>ポジション設定</span></div><span class="text-white/60 text-sm font-normal">❯</span>',Te.onclick=()=>{ue("position-simulator-view"),Ts()});const je=document.getElementById("btn-app-info");je&&(je.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-teal-600 hover:bg-teal-700 hover:shadow-lg text-white text-left",je.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">ℹ️</span><span>Info</span></div><span class="text-white/60 text-sm font-normal">❯</span>',je.onclick=async()=>{await Ke(async()=>{await Cs({supabaseClient:C,currentUser:ne,currentUserRole:it})},"Info画面を準備中..."),ue("info-view")});const Ve=document.getElementById("btn-app-training");Ve&&(Ve.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-rose-600 hover:bg-rose-700 hover:shadow-lg text-white text-left",Ve.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">⏱️</span><span>トレーニング</span></div><span class="text-white/60 text-sm font-normal">❯</span>',Ve.onclick=()=>{ue("training-view"),Xs()}),(A=document.getElementById("btn-back-to-menu-training"))==null||A.addEventListener("click",()=>ue("app-menu-view")),(j=document.getElementById("btn-logout-training"))==null||j.addEventListener("click",za),(W=document.getElementById("nav-info"))==null||W.addEventListener("click",async()=>{await Ke(async()=>{await Cs({supabaseClient:C,currentUser:ne,currentUserRole:it})},"Info画面を準備中..."),ue("info-view")}),(de=document.getElementById("nav-training"))==null||de.addEventListener("click",()=>{ue("training-view"),Xs()}),(re=document.getElementById("nav-simulator"))==null||re.addEventListener("click",()=>{ue("position-simulator-view"),Ts()}),(le=document.getElementById("nav-simulator-att"))==null||le.addEventListener("click",()=>{ue("position-simulator-view"),Ts()}),(ce=document.getElementById("nav-dispatch-sim"))==null||ce.addEventListener("click",()=>{var te;ue("app-view","dispatch"),Ma?(te=document.getElementById("nav-dispatch"))==null||te.click():eo()}),(be=document.getElementById("nav-attendance-sim"))==null||be.addEventListener("click",async()=>{ue("attendance-view"),await Ke(Dr,"出欠管理画面を準備中...")})}catch(oe){console.error("DOM Initialization failed:",oe),It(),ue("auth-view")}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",hi):setTimeout(hi,0);let Zr=!1;function er(e,t=null){if(Zr)return;const n="#"+e+(t?"-"+t:"");window.location.hash!==n&&history.pushState({screenId:e,subView:t},"",n)}function ue(e,t=null){["auth-view","signup-view","password-reset-view","password-update-view","app-menu-view","app-view","attendance-view","view-users","dashboard-view","dashboard-settings","position-simulator-view","info-view","training-view","survey-respond-view"].forEach(a=>{const s=document.getElementById(a);s&&s.classList.add("hidden")}),e!=="training-view"&&Wu();const n=document.getElementById(e);n&&n.classList.remove("hidden"),er(e,t),e!=="auth-view"&&e!=="survey-respond-view"&&ne&&xe("NAVIGATE",`画面遷移: ${e}${t?" > "+t:""}`)}function Ms(){let e=null,t=null,n=null;try{const a=new URLSearchParams(window.location.search);e=a.get("survey"),t=a.get("response"),n=a.get("d");let s=window.location.hash||"";if(s.startsWith("#/")&&(s="#"+s.substring(2)),s.includes("?")){const[r,o]=s.split("?");s=r;try{const d=new URLSearchParams(o);e||(e=d.get("survey")),t||(t=d.get("response")),n||(n=d.get("d"))}catch{}}if(s.startsWith("#survey-")||s.startsWith("#survey=")){const o=(s.startsWith("#survey-")?s.replace("#survey-",""):s.replace("#survey=","")).split("&");e||(e=o[0]);for(let d=1;d<o.length;d++){const i=o[d],l=i.indexOf("=");if(l!==-1){const c=i.substring(0,l),u=i.substring(l+1);c==="response"&&u&&!t&&(t=u),c==="d"&&u&&!n&&(n=u)}}}}catch(a){console.warn("parseSurveyUrlParams error:",a)}if(e)try{e=decodeURIComponent(e).trim().replace(/^\/+|\/+$/g,"")}catch{}if(t)try{t=decodeURIComponent(t).trim()}catch{}return{surveyId:e,responseId:t,surveyData:n||null}}window.addEventListener("popstate",async e=>{var t,n;Zr=!0;try{const{surveyId:a,responseId:s,surveyData:r}=Ms();if(a){await Ia(a,s,r);return}e.state&&e.state.screenId?(ue(e.state.screenId,e.state.subView),e.state.screenId==="training-view"&&Xs(),e.state.screenId==="app-view"&&(e.state.subView==="users"?await us():e.state.subView==="master"?(t=document.getElementById("nav-master"))==null||t.click():(n=document.getElementById("nav-dispatch"))==null||n.click())):ue(ne?"app-menu-view":"auth-view")}finally{Zr=!1}});C&&C.auth.onAuthStateChange(async(e,t)=>{if(e==="PASSWORD_RECOVERY"){ue("password-update-view");return}if(t&&Ma&&ne&&(e==="TOKEN_REFRESHED"||e==="USER_UPDATED")){console.log(`Bypassing auth state change handling for event: ${e}`);return}const n=async()=>{var o,d,i,l,c,u,p,f;const{surveyId:a,responseId:s,surveyData:r}=Ms();if(a){if(It(),t){ne={...t.user};try{const{data:b}=await C.from("app_users").select("name, role").eq("email",ne.email).single();b&&(ne.name=b.name,it=b.role)}catch{}}await Ia(a,s,r);return}if(t){ee("ユーザー権限確認中...");try{const b=!ne||ne.id!==t.user.id;ne={...t.user},b&&await xe("LOGIN","ログインしました");let y=!0,g=!0,m=!0,h=!0,v=!0,E=!1;try{let{data:W,error:de}=await C.from("app_users").select("role, name, can_use_dispatch, can_use_dashboard, can_use_attendance, can_use_simulator, can_use_info, can_edit_info").eq("email",ne.email).single();if(de){const{data:re}=await C.from("app_users").select("role, name, can_use_dispatch, can_use_dashboard, can_use_attendance, can_use_simulator, can_use_info").eq("email",ne.email).single();W=re}W?(it=W.role,ne.name=W.name,W.can_use_dispatch===!1&&(y=!1),W.can_use_dashboard===!1&&(g=!1),W.can_use_attendance===!1&&(m=!1),W.can_use_simulator===!1&&(h=!1),W.can_use_info===!1&&(v=!1),E=W.can_edit_info===!0):it="user"}catch{it="user"}ne.email==="hishinumak@gmail.com"&&(it="admin"),it==="admin"?(y=!0,g=!0,m=!0,h=!0,v=!0,E=!0):it==="leader"&&E===!1&&(E=!0),ne.can_use_info=v,ne.can_edit_info=E;let k=document.getElementById("btn-app-dashboard");if(g)if(k)k.classList.remove("hidden");else{const W=((o=document.getElementById("app-menu-view"))==null?void 0:o.querySelector(".space-y-3"))||((d=document.getElementById("app-menu-view"))==null?void 0:d.querySelector(".space-y-4"))||((i=document.getElementById("app-menu-view"))==null?void 0:i.querySelector(".grid"));W&&(k=document.createElement("button"),k.id="btn-app-dashboard",k.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg text-white text-left",k.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">📊</span><span>分析</span></div><span class="text-white/60 text-sm font-normal">❯</span>',k.onclick=async()=>{await Ke(Pr,"ダッシュボードを準備中..."),ue("dashboard-view")},W.appendChild(k))}else k&&k.classList.add("hidden");const $=document.getElementById("nav-users"),_=document.getElementById("nav-master"),S=document.getElementById("nav-dispatch"),x=document.getElementById("btn-app-dispatch"),I=document.getElementById("btn-goto-master"),w=document.getElementById("clear-db-button");let B=document.getElementById("btn-app-users-admin");if($==null||$.classList.add("hidden"),it==="admin"?(S==null||S.classList.remove("hidden"),_==null||_.classList.remove("hidden")):it==="leader"?(S==null||S.classList.remove("hidden"),_==null||_.classList.add("hidden")):(S==null||S.classList.add("hidden"),_==null||_.classList.add("hidden")),it==="admin")if(I==null||I.classList.remove("hidden"),w==null||w.classList.remove("hidden"),B)B.classList.remove("hidden");else{const W=((l=document.getElementById("app-menu-view"))==null?void 0:l.querySelector(".space-y-3"))||((c=document.getElementById("app-menu-view"))==null?void 0:c.querySelector(".space-y-4"))||((u=document.getElementById("app-menu-view"))==null?void 0:u.querySelector(".grid"));W&&(B=document.createElement("button"),B.id="btn-app-users-admin",B.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-purple-600 hover:bg-purple-700 hover:shadow-lg text-white text-left order-last",B.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">⚙️</span><span>管理者メニュー</span></div><span class="text-white/60 text-sm font-normal">❯</span>',B.onclick=()=>vd(),W.appendChild(B))}else I==null||I.classList.add("hidden"),w==null||w.classList.add("hidden"),B&&B.classList.add("hidden");y?x==null||x.classList.remove("hidden"):x==null||x.classList.add("hidden");const N=document.getElementById("btn-app-attendance");m?N==null||N.classList.remove("hidden"):N==null||N.classList.add("hidden");const D=document.getElementById("btn-app-simulator"),P=document.getElementById("nav-simulator"),F=document.getElementById("nav-simulator-att"),T=document.getElementById("nav-dispatch-sim"),L=document.getElementById("nav-attendance-sim");h?(D==null||D.classList.remove("hidden"),P==null||P.classList.remove("hidden"),F==null||F.classList.remove("hidden")):(D==null||D.classList.add("hidden"),P==null||P.classList.add("hidden"),F==null||F.classList.add("hidden")),y?T==null||T.classList.remove("hidden"):T==null||T.classList.add("hidden"),m?L==null||L.classList.remove("hidden"):L==null||L.classList.add("hidden");const R=document.getElementById("btn-app-info"),M=document.getElementById("nav-info");v?(R==null||R.classList.remove("hidden"),M==null||M.classList.remove("hidden")):(R==null||R.classList.add("hidden"),M==null||M.classList.add("hidden"));const q=document.getElementById("user-email-display");q&&(q.textContent=ne.name||ca(ne.email));const V=document.getElementById("sim-user-email-display");V&&(V.textContent=ne.name||ca(ne.email));const{surveyId:U,responseId:K,surveyData:A}=Ms();if(U){await Ia(U,K,A);return}const j=window.location.hash;if(j&&j!=="#app-menu-view"&&j!=="#auth-view"){const W=["app-view","attendance-view","dashboard-view","position-simulator-view","info-view","training-view"];let de=!1;for(const re of W)if(j.startsWith("#"+re)){const le=j.length>re.length+1?j.substring(re.length+2):null;re==="app-view"?(ue("app-view",le),Ma?le==="users"?us():le==="master"?(p=document.getElementById("nav-master"))==null||p.click():(f=document.getElementById("nav-dispatch"))==null||f.click():eo().then(()=>{var ce,be;le==="users"?us():le==="master"?(ce=document.getElementById("nav-master"))==null||ce.click():(be=document.getElementById("nav-dispatch"))==null||be.click()}).catch(ce=>{console.error("App init error:",ce),It()})):re==="attendance-view"?(ue("attendance-view"),Dr().catch(ce=>{console.error("Attendance init error:",ce),It()})):re==="dashboard-view"?(ue("dashboard-view"),Pr().catch(ce=>{console.error("Dashboard init error:",ce),It()})):re==="position-simulator-view"?(ue("position-simulator-view"),Ts()):re==="info-view"?(ue("info-view"),Cs({supabaseClient:C,currentUser:ne,currentUserRole:it}).catch(ce=>{console.error("Info init error:",ce),It()})):re==="training-view"&&(ue("training-view"),Xs()),de=!0;break}de||ue("app-menu-view")}else ue("app-menu-view")}catch(b){console.error("Auth state handling error:",b),It()}finally{Q()}}else{ne=null,It();const{surveyId:b,responseId:y,surveyData:g}=Ms();if(b){await Ia(b,y,g);return}const m=document.getElementById("password-update-view");(!m||m.classList.contains("hidden"))&&ue("auth-view")}};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{n().catch(console.error)}):setTimeout(()=>{n().catch(console.error)},0)});async function Qu(e){if(e&&e.preventDefault&&e.preventDefault(),!!confirm(`ブラウザに保存されているログイン情報（キャッシュ）をクリアして、ページを再読み込みしますか？
（動作がおかしい・ログインできない場合にお試しください）`)){ee("キャッシュクリア中...");try{await C.auth.signOut().catch(()=>{});const t=[];for(let n=0;n<localStorage.length;n++){const a=localStorage.key(n);a&&a.startsWith("sb-")&&t.push(a)}t.forEach(n=>localStorage.removeItem(n)),alert("キャッシュをクリアしました。ページを再読み込みします。"),location.reload()}catch{It()}}}let kr=!1;async function yi(e){var r,o;if(e&&e.preventDefault&&e.preventDefault(),kr)return;const t=((r=document.getElementById("email-address"))==null?void 0:r.value)||"",n=ur(t),a=((o=document.getElementById("password"))==null?void 0:o.value)||"",s=document.getElementById("auth-message");if(s&&s.classList.add("hidden"),!(!n||!a)){kr=!0,ee("ログイン認証中...");try{const{error:d}=await C.auth.signInWithPassword({email:n,password:a});d&&(s?(s.textContent="ログイン失敗: "+d.message,s.classList.remove("hidden"),s.classList.add("text-red-500")):alert("ログイン失敗: "+d.message))}catch(d){console.error("Login Error:",d);const i=d.message+`
`+JSON.stringify(d,Object.getOwnPropertyNames(d));s?(s.textContent="通信エラー詳細: "+i,s.classList.remove("hidden"),s.classList.add("text-red-500")):alert(`通信エラー詳細:
`+i)}finally{Q(),kr=!1}}}async function vd(){ue("app-view","users"),await us()}function ko(){const e=document.getElementById("change-password-modal");e&&(document.body.appendChild(e),e.classList.remove("hidden"),e.style.zIndex="9999")}let Lr=!1;async function Xu(e){var d,i,l,c;if(e&&e.preventDefault&&e.preventDefault(),Lr)return;const t=((d=document.getElementById("signup-parent-name"))==null?void 0:d.value)||"",n=((i=document.getElementById("signup-player-name"))==null?void 0:i.value)||"",a=((l=document.getElementById("signup-email"))==null?void 0:l.value)||"";let s=((c=document.getElementById("signup-password"))==null?void 0:c.value)||"";const r=document.getElementById("signup-message");r&&r.classList.add("hidden");const o=document.getElementById("signup-password")!==null;if(o||(s=Math.random().toString(36).slice(-10)+"A1!"),!t||!n||!a||o&&s.length<6){r&&(r.textContent=o?"すべての項目を正しく入力してください(パスワードは6文字以上)":"すべての項目を正しく入力してください"),r&&r.classList.remove("hidden","text-green-600"),r&&r.classList.add("text-red-500");return}Lr=!0,ee("利用申請を送信中...");try{const{data:u,error:p}=await C.auth.signUp({email:a,password:s});if(p){r&&(r.textContent="登録エラー: "+p.message),r&&r.classList.remove("hidden","text-green-600"),r&&r.classList.add("text-red-500");return}const{error:f}=await C.from("signup_requests").insert([{parent_name:t,player_name:n,email:a,status:"pending"}]);await C.auth.signOut(),f?(r&&(r.textContent="申請失敗: "+f.message),r&&r.classList.remove("hidden","text-green-600"),r&&r.classList.add("text-red-500")):(r&&(r.textContent=o?"アカウントが作成され、利用申請が送信されました。管理者の承認をお待ちください。":"利用申請が送信されました。管理者の承認後、「パスワードを忘れた場合」からパスワードを再設定してログインしてください。"),r&&r.classList.remove("text-red-500"),r&&r.classList.add("text-green-600"),r&&r.classList.remove("hidden"),document.getElementById("signup-parent-name")&&(document.getElementById("signup-parent-name").value=""),document.getElementById("signup-player-name")&&(document.getElementById("signup-player-name").value=""),document.getElementById("signup-email")&&(document.getElementById("signup-email").value=""),document.getElementById("signup-password")&&(document.getElementById("signup-password").value=""))}catch(u){It(),console.error("Signup Error:",u),r&&(r.textContent="登録処理中にエラーが発生しました。",r.classList.remove("hidden","text-green-600"),r.classList.add("text-red-500"))}finally{Q(),Lr=!1}}async function Zu(e){var a;e&&e.preventDefault&&e.preventDefault();const t=((a=document.getElementById("reset-email"))==null?void 0:a.value)||"",n=document.getElementById("reset-message");if(n&&n.classList.add("hidden"),!!t){ee("パスワード再設定メール送信中...");try{const{error:s}=await C.auth.resetPasswordForEmail(t,{redirectTo:window.location.origin});s?n?(n.textContent="送信失敗: "+s.message,n.classList.remove("hidden","text-green-600"),n.classList.add("text-red-500")):alert("送信失敗: "+s.message):n?(n.textContent="パスワード再設定メールを送信しました。",n.classList.remove("text-red-500"),n.classList.add("text-green-600"),n.classList.remove("hidden")):alert("パスワード再設定メールを送信しました。")}catch(s){console.error("Password reset error:",s)}finally{Q()}}}async function em(e){var a;e&&e.preventDefault&&e.preventDefault();const t=((a=document.getElementById("new-password"))==null?void 0:a.value)||"",n=document.getElementById("update-password-message");if(n&&n.classList.add("hidden"),!t||t.length<6){n?(n.textContent="6文字以上のパスワードを入力してください",n.classList.remove("hidden","text-green-600"),n.classList.add("text-red-500")):alert("6文字以上のパスワードを入力してください");return}ee("パスワード更新中...");try{const{error:s}=await C.auth.updateUser({password:t});s?n?(n.textContent="更新失敗: "+s.message,n.classList.remove("hidden","text-green-600"),n.classList.add("text-red-500")):alert("更新失敗: "+s.message):(alert("パスワードが更新されました。再度ログインしてください。"),ue("auth-view"))}catch(s){console.error("Password update error:",s)}finally{Q()}}async function tm(e){var n;e&&e.preventDefault&&e.preventDefault();const t=((n=document.getElementById("change-new-password"))==null?void 0:n.value)||"";if(!t||t.length<6)return alert("6文字以上のパスワードを入力してください");ee("パスワード変更中...");try{const{error:a}=await C.auth.updateUser({password:t});if(a)alert("更新失敗: "+a.message);else{alert("パスワードが変更されました。");const s=document.getElementById("change-password-modal");s&&s.classList.add("hidden");const r=document.getElementById("change-new-password");r&&(r.value="")}}catch(a){console.error("Password change error:",a)}finally{Q()}}async function za(e){e&&e.preventDefault&&e.preventDefault(),ne&&await xe("LOGOUT","ログアウトしました"),ee("ログアウト処理中...");try{await C.auth.signOut().catch(()=>{})}finally{Q(),Ma=!1,history.pushState(null,"",window.location.pathname)}}function Ps(e){const t=document.getElementById("nav-dispatch"),n=document.getElementById("nav-master"),a=document.getElementById("nav-users");e==="users"?(t==null||t.classList.add("hidden"),n==null||n.classList.add("hidden"),a==null||a.classList.add("hidden")):(a==null||a.classList.add("hidden"),it==="admin"?(t==null||t.classList.remove("hidden"),n==null||n.classList.remove("hidden")):it==="leader"?(t==null||t.classList.remove("hidden"),n==null||n.classList.add("hidden")):(t==null||t.classList.add("hidden"),n==null||n.classList.add("hidden")))}let De=[],Me=[],Tt=[],as=new Set;async function eo(){var e,t,n;Ma=!0,Ps("dispatch"),ut==null||ut.addEventListener("click",async()=>{var a,s;ba==null||ba.classList.remove("hidden"),ha==null||ha.classList.add("hidden"),(a=document.getElementById("view-users"))==null||a.classList.add("hidden"),Ps("dispatch"),ut==null||ut.classList.add("text-blue-300"),ut==null||ut.classList.remove("text-gray-400"),mt==null||mt.classList.remove("text-blue-300"),mt==null||mt.classList.add("text-gray-400"),(s=document.getElementById("nav-users"))==null||s.classList.remove("text-blue-300"),er("app-view","dispatch"),await vi()}),mt==null||mt.addEventListener("click",async()=>{var a,s;ha==null||ha.classList.remove("hidden"),ba==null||ba.classList.add("hidden"),(a=document.getElementById("view-users"))==null||a.classList.add("hidden"),Ps("master"),mt==null||mt.classList.add("text-blue-300"),mt==null||mt.classList.remove("text-gray-400"),ut==null||ut.classList.remove("text-blue-300"),ut==null||ut.classList.add("text-gray-400"),(s=document.getElementById("nav-users"))==null||s.classList.remove("text-blue-300"),er("app-view","master"),await om(),ms()}),(e=document.getElementById("btn-goto-master"))==null||e.addEventListener("click",()=>{mt==null||mt.click()}),(t=document.getElementById("btn-back-to-dispatch"))==null||t.addEventListener("click",()=>{ut==null||ut.click()});try{await me.initMasterData(),De.length===0&&Me.length===0&&(await me.bulkAddFamilies(sm),await me.bulkAddCars(rm),await me.syncMaster(),await me.initMasterData()),await vi(),dm(),Bm(),(n=document.getElementById("btn-load-logs"))==null||n.addEventListener("click",ms)}catch(a){console.error(a),Ot("データの読み込みに失敗しました。","error")}}async function us(){it==="admin"&&(document.getElementById("view-users").classList.remove("hidden"),document.getElementById("view-master").classList.add("hidden"),document.getElementById("view-dispatch").classList.add("hidden"),Ps("users"),document.getElementById("nav-users").classList.add("text-blue-300"),document.getElementById("nav-users").classList.remove("text-gray-400"),document.getElementById("nav-dispatch").classList.remove("text-blue-300"),document.getElementById("nav-master").classList.remove("text-blue-300"),er("app-view","users"),await Se())}async function Se(){ee("メンバー・マスタ情報読み込み中...");try{const{data:e}=await C.from("app_users").select("*").order("created_at",{ascending:!1});let t=[],n=[],a=[],s=[],r=[];try{const{data:m}=await C.from("groups").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});m&&(t=m);const{data:h}=await C.from("user_groups").select("*");h&&(n=h);const{data:v}=await C.from("event_categories").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});v&&(a=v);const{data:E}=await C.from("user_attributes").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});E&&(s=E);try{const{data:$}=await C.from("event_locations").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});$&&(r=$)}catch($){console.warn("event_locations table not created yet:",$)}const{data:k}=await C.from("master_data").select("*").eq("key","ATTENDANCE_DELEGATIONS").single();k&&k.data?window.adminDelegations=k.data:window.adminDelegations={}}catch(m){console.error("Groups DB Error:",m)}const o=localStorage.getItem("admin_users_sort")||"created_desc",d=document.getElementById("admin-users-sort");if(d&&(d.value=o),e&&e.length>0){const m=new Map(t.map(E=>[E.id,E.name])),h=new Map(s.map(E=>[E.id,E.name])),v=new Map(n.map(E=>[E.user_email,E.group_id]));if(o==="manual"){let E=[];try{const k=localStorage.getItem("admin_users_manual_order");k&&(E=JSON.parse(k))}catch(k){console.error("Failed to parse manual user order:",k)}e.sort((k,$)=>{let _=E.indexOf(k.email),S=E.indexOf($.email);return _===-1&&(_=999999),S===-1&&(S=999999),_!==S?_-S:new Date($.created_at||0)-new Date(k.created_at||0)})}else if(o==="created_desc")e.sort((E,k)=>new Date(k.created_at||0)-new Date(E.created_at||0));else if(o==="created_asc")e.sort((E,k)=>new Date(E.created_at||0)-new Date(k.created_at||0));else if(o==="name_asc")e.sort((E,k)=>(E.name||"").localeCompare(k.name||"","ja"));else if(o==="name_desc")e.sort((E,k)=>(k.name||"").localeCompare(E.name||"","ja"));else if(o==="email_asc")e.sort((E,k)=>(E.email||"").localeCompare(k.email||"","en"));else if(o==="email_desc")e.sort((E,k)=>(k.email||"").localeCompare(E.email||"","en"));else if(o==="role_desc"){const E={admin:3,leader:2,user:1};e.sort((k,$)=>{const _=E[k.role]||0,S=E[$.role]||0;return _!==S?S-_:new Date($.created_at||0)-new Date(k.created_at||0)})}else o==="group_asc"?e.sort((E,k)=>{const $=m.get(v.get(E.email))||"",_=m.get(v.get(k.email))||"";return!$&&_?1:$&&!_?-1:$.localeCompare(_,"ja")}):o==="attribute_asc"&&e.sort((E,k)=>{const $=h.get(E.attribute_id)||"",_=h.get(k.attribute_id)||"";return!$&&_?1:$&&!_?-1:$.localeCompare(_,"ja")})}const i=document.getElementById("allowed-users-list");let l=`
        <div class="mb-6 p-4 bg-orange-50 border border-orange-200 rounded shadow-sm">
            <h3 class="font-bold text-orange-800 mb-2">ユーザー属性の管理</h3>
            <div id="admin-attribute-list" class="flex flex-wrap gap-2 mb-3">
                ${s.length===0?'<span class="text-sm text-gray-500">属性なし</span>':""}
                ${s.map(m=>`<div data-id="${m.id}" draggable="true" class="bg-white border rounded px-2 py-1 flex items-center text-sm w-fit cursor-move select-none hover:shadow-sm"><span class="mr-2 font-bold">${m.name}</span><button onclick="renameUserAttributeAdmin('${m.id}', '${m.name}')" class="text-blue-500 hover:text-blue-700 mr-2 font-bold" title="名称変更">✎</button><button onclick="deleteUserAttributeAdmin('${m.id}')" class="text-red-500 hover:text-red-700 font-bold" title="削除">×</button></div>`).join("")}
            </div>
            <div class="flex space-x-2 items-center">
                <input type="text" id="admin-new-attribute-name" placeholder="新しい属性名" class="border p-1 rounded text-sm w-48">
                <button onclick="saveNewUserAttributeAdmin()" class="bg-orange-600 hover:bg-orange-700 text-white px-3 py-1 rounded text-sm shadow font-bold">追加</button>
            </div>
        </div>
        `,c=`
        <div class="mb-6 p-4 bg-blue-50 border border-blue-200 rounded shadow-sm">
            <h3 class="font-bold text-blue-800 mb-2">イベントカテゴリの管理</h3>
            <div id="admin-category-list" class="flex flex-wrap gap-2 mb-3">
                ${a.length===0?'<span class="text-sm text-gray-500">カテゴリなし</span>':""}
                ${a.map(m=>`<div data-id="${m.id}" draggable="true" class="bg-white border rounded px-2 py-1 flex items-center text-sm w-fit cursor-move select-none hover:shadow-sm"><input type="color" value="${m.color||"#bfdbfe"}" onchange="updateCategoryColorAdmin('${m.id}', this.value)" class="w-6 h-6 mr-2 border-0 p-0 cursor-pointer" title="色を変更"><span class="mr-2 font-bold">${m.name}</span><button onclick="renameCategoryAdmin('${m.id}', '${m.name}')" class="text-blue-500 hover:text-blue-700 mr-2 font-bold" title="名称変更">✎</button><button onclick="deleteCategoryAdmin('${m.id}')" class="text-red-500 hover:text-red-700 font-bold" title="削除">×</button></div>`).join("")}
            </div>
            <div class="flex space-x-2 items-center">
                <input type="color" id="admin-new-category-color" value="#bfdbfe" class="w-8 h-8 border p-0 rounded cursor-pointer" title="カテゴリの色">
                <input type="text" id="admin-new-category-name" placeholder="新しいカテゴリ名" class="border p-1 rounded text-sm w-48">
                <button onclick="saveNewCategoryAdmin()" class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm shadow font-bold">追加</button>
            </div>
        </div>
        `,u=`
        <div class="mb-6 p-4 bg-purple-50 border border-purple-200 rounded shadow-sm">
            <h3 class="font-bold text-purple-800 mb-2">出欠グループの管理</h3>
            <div id="admin-group-list" class="flex flex-wrap gap-2 mb-3">
                ${t.length===0?'<span class="text-sm text-gray-500">グループなし</span>':""}
                ${t.map(m=>`<div data-id="${m.id}" draggable="true" class="bg-white border rounded px-2 py-1 flex items-center text-sm w-fit cursor-move select-none hover:shadow-sm"><input type="color" value="${m.color||"#d1fae5"}" onchange="updateGroupColorAdmin('${m.id}', this.value)" class="w-6 h-6 mr-2 border-0 p-0 cursor-pointer" title="色を変更"><span class="mr-2 font-bold">${m.name}</span><button onclick="renameGroupAdmin('${m.id}', '${m.name}')" class="text-blue-500 hover:text-blue-700 mr-2 font-bold" title="名称変更">✎</button><button onclick="deleteGroupAdmin('${m.id}')" class="text-red-500 hover:text-red-700 font-bold" title="削除">×</button></div>`).join("")}
            </div>
            <div class="flex space-x-2 items-center">
                <input type="color" id="admin-new-group-color" value="#d1fae5" class="w-8 h-8 border p-0 rounded cursor-pointer" title="グループの色">
                <input type="text" id="admin-new-group-name" placeholder="新しいグループ名" class="border p-1 rounded text-sm w-48">
                <button onclick="saveNewGroupAdmin()" class="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded text-sm shadow font-bold">追加</button>
            </div>
        </div>
        `,p=`
        <div class="mb-6 p-4 bg-teal-50 border border-teal-200 rounded shadow-sm">
            <h3 class="font-bold text-teal-800 mb-2">場所マスタの管理</h3>
            <div id="admin-location-list" class="flex flex-wrap gap-2 mb-3">
                ${r.length===0?'<span class="text-sm text-gray-500">登録済みの場所はありません</span>':""}
                ${r.map(m=>`
                    <div data-id="${m.id}" draggable="true" class="bg-white border rounded px-2 py-1 flex items-center text-sm w-fit gap-2 cursor-move select-none hover:shadow-sm">
                        <span class="font-bold text-teal-900">${m.name}</span>
                        ${m.url?`<a href="${m.url}" target="_blank" class="text-blue-500 text-xs hover:underline truncate max-w-xs">${m.url}</a>`:""}
                        <button onclick="renameLocationAdmin('${m.id}')" class="text-blue-500 hover:text-blue-700 font-bold ml-2" title="名称変更">✎</button>
                        <button onclick="deleteLocationAdmin('${m.id}')" class="text-red-500 hover:text-red-700 font-bold" title="削除">×</button>
                    </div>
                `).join("")}
            </div>
            <div class="flex flex-wrap gap-2 items-center">
                <input type="text" id="admin-new-location-name" placeholder="場所の名前" class="border p-1 rounded text-sm w-48">
                <input type="text" id="admin-new-location-url" placeholder="URL (任意)" class="border p-1 rounded text-sm w-64">
                <button onclick="saveNewLocationAdmin()" class="bg-teal-600 hover:bg-teal-700 text-white px-3 py-1 rounded text-sm shadow font-bold">追加</button>
            </div>
        </div>
        `;const f=(e||[]).map((m,h)=>{var I;const v=m.email.endsWith("@local.dummy"),E=((I=n.find(w=>w.user_email===m.email))==null?void 0:I.group_id)||"",k=t.map(w=>`<option value="${w.id}" ${E===w.id?"selected":""}>${w.name}</option>`).join(""),$=`
                <select id="edit-group-${h}" class="border p-1 rounded text-sm w-36 font-semibold text-gray-700 bg-white">
                    <option value="">選択なし</option>
                    ${k}
                </select>
            `,_=(e||[]).filter(w=>w.email!==m.email).map(w=>`
                <label class="inline-flex items-center text-xs mr-3 mb-1 w-32 truncate" title="${w.email}">
                    <input type="checkbox" name="edit-delegation-${h}" value="${w.email}" ${window.adminDelegations[m.email]&&window.adminDelegations[m.email].includes(w.email)?"checked":""} class="mr-1 rounded text-blue-600">
                    <span class="truncate">${w.name||w.email}</span>
                </label>
            `).join(""),x=o==="manual"?`
                <div class="user-drag-handle cursor-grab select-none text-gray-400 hover:text-gray-600 px-2 flex items-center justify-center text-xl font-bold border-r border-gray-100 mr-2" title="ドラッグして並べ替え">
                    ⋮⋮
                </div>
            `:"";return`
            <div class="user-admin-card flex items-stretch p-3 bg-white border rounded shadow-sm mb-2 hover:bg-gray-50 transition" data-email="${m.email}" data-index="${h}" data-old-role="${m.role}">
                ${x}
                <div class="flex-grow flex flex-col">
                    <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-gray-100 pb-2 mb-2">
                        <div class="flex-grow flex flex-col md:flex-row md:items-center gap-2">
                        <input type="text" id="edit-name-${h}" value="${m.name||""}" placeholder="氏名" class="border p-1 rounded text-sm w-32 font-bold">
                        <input type="text" id="edit-email-${h}" value="${ca(m.email)}" class="border p-1 rounded text-sm w-48 font-bold" ${m.email===ne.email||v?"disabled":""}>
                        <select id="edit-attribute-${h}" class="border p-1 rounded text-sm w-28">
                            <option value="">属性なし</option>
                            ${s.map(w=>`<option value="${w.id}" ${m.attribute_id===w.id?"selected":""}>${w.name}</option>`).join("")}
                        </select>
                        <select id="edit-role-${h}" class="border p-1 rounded text-sm" ${m.email===ne.email?"disabled":""}>
                            <option value="user" ${m.role==="user"?"selected":""}>一般ユーザー</option>
                            <option value="leader" ${m.role==="leader"?"selected":""}>リーダー</option>
                            <option value="admin" ${m.role==="admin"?"selected":""}>管理者</option>
                        </select>
                         <div class="flex items-center space-x-3 ml-2 border-l pl-2 flex-wrap gap-y-1">
                            <label class="flex items-center space-x-1 text-xs font-bold text-gray-600"><input type="checkbox" id="edit-use-dispatch-${h}" class="rounded text-blue-600" ${m.can_use_dispatch!==!1?"checked":""}><span>配車可</span></label>
                            <label class="flex items-center space-x-1 text-xs font-bold text-gray-600"><input type="checkbox" id="edit-use-dashboard-${h}" class="rounded text-blue-600" ${m.can_use_dashboard!==!1?"checked":""}><span>成績可</span></label>
                            <label class="flex items-center space-x-1 text-xs font-bold text-gray-600"><input type="checkbox" id="edit-use-attendance-${h}" class="rounded text-blue-600" ${m.can_use_attendance!==!1?"checked":""}><span>出欠可</span></label>
                            <label class="flex items-center space-x-1 text-xs font-bold text-gray-600"><input type="checkbox" id="edit-use-simulator-${h}" class="rounded text-blue-600" ${m.can_use_simulator!==!1?"checked":""}><span>シミュレータ可</span></label>
                            <label class="flex items-center space-x-1 text-xs font-bold text-gray-600"><input type="checkbox" id="edit-use-info-${h}" class="rounded text-teal-600" ${m.can_use_info!==!1?"checked":""}><span>Info閲覧可</span></label>
                            <label class="flex items-center space-x-1 text-xs font-bold text-teal-800"><input type="checkbox" id="edit-manage-info-${h}" class="rounded text-teal-600 edit-manage-info-chk" data-index="${h}" ${m.can_edit_info===!0||m.role==="admin"||m.role==="leader"&&m.can_edit_info!==!1?"checked":""}><span>Info編集可</span></label>
                        </div>
                    </div>
                    <div class="flex items-center space-x-2 shrink-0">
                        ${v?"":`<button onclick="adminChangeUserPassword('${m.email}')" class="text-xs bg-yellow-500 hover:bg-yellow-600 text-white px-2 py-1 rounded shadow">パスワード変更</button>`}
                        ${m.email!==ne.email?`<button onclick="deleteAdminUser('${m.email}')" class="text-xs bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded shadow">削除</button>`:""}
                    </div>
                </div>
                    <div class="flex flex-col md:flex-row md:items-start justify-between gap-2">
                        <div class="flex-grow">
                            <div class="text-xs font-bold text-gray-500 mb-1">所属グループ:</div>
                            <div id="group-container-${h}">${$}</div>
                        </div>
                        <div class="flex-grow mt-2 md:mt-0 border-t md:border-t-0 md:border-l border-gray-200 pt-2 md:pt-0 md:pl-4">
                            <div class="text-xs font-bold text-gray-500 mb-1">代行権限 (他メンバーの出欠を代理で入力できる権限):</div>
                            <details class="text-xs border p-2 bg-gray-50 rounded shadow-inner">
                                <summary class="cursor-pointer text-gray-700 font-bold">代行入力できるメンバーを選択 (複数可)</summary>
                                <div class="flex flex-wrap mt-2 max-h-32 overflow-y-auto border-t border-gray-200 pt-2">${_||'<span class="text-gray-400">他のメンバーがいません</span>'}</div>
                            </details>
                        </div>
                    </div>
                </div>
            </div>
            `}).join("");i.innerHTML=f,am(),i.querySelectorAll(".edit-manage-info-chk").forEach(m=>{m.addEventListener("change",h=>{if(h.target.checked){const v=h.target.getAttribute("data-index"),E=document.getElementById(`edit-use-info-${v}`);E&&(E.checked=!0)}})});const b=document.getElementById("admin-master-list");b&&(b.innerHTML=l+c+u+p,Ls("admin-attribute-list","user_attributes",Se),Ls("admin-category-list","event_categories",Se),Ls("admin-group-list","groups",Se),Ls("admin-location-list","event_locations",Se));const{data:y}=await C.from("signup_requests").select("*").eq("status","pending").order("created_at",{ascending:!1}),g=document.getElementById("signup-requests-list");!y||y.length===0?g.innerHTML='<p class="text-gray-500 text-sm">現在、承認待ちの申請はありません。</p>':g.innerHTML=y.map(m=>`
                <div class="p-3 bg-white border rounded shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div>
                        <div class="font-bold">${m.parent_name} <span class="text-sm font-normal text-gray-600">様 (選手: ${m.player_name})</span></div>
                        <div class="text-sm text-gray-500">${m.email}</div>
                    </div>
                    <div class="flex space-x-2">
                        <button onclick="approveRequest('${m.id}', '${m.email}')" class="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm font-bold shadow">承認</button>
                        <button onclick="rejectRequest('${m.id}')" class="bg-gray-300 hover:bg-gray-400 text-gray-800 px-3 py-1 rounded text-sm shadow">拒否</button>
                    </div>
                </div>
            `).join("")}finally{Q()}}async function nm(){const e=document.querySelectorAll(".user-admin-card");if(e.length!==0&&confirm("全メンバーの設定を一括保存しますか？")){ee("全メンバー設定を保存中...");try{const t=[],n=[],a=[];e.forEach(i=>{const l=i.getAttribute("data-email"),c=i.getAttribute("data-index"),u=i.getAttribute("data-old-role"),p=document.getElementById(`edit-email-${c}`),f=document.getElementById(`edit-name-${c}`),b=document.getElementById(`edit-attribute-${c}`),y=document.getElementById(`edit-role-${c}`),g=document.getElementById(`edit-use-dispatch-${c}`),m=document.getElementById(`edit-use-dashboard-${c}`),h=document.getElementById(`edit-use-attendance-${c}`),v=document.getElementById(`edit-use-simulator-${c}`),E=document.getElementById(`edit-use-info-${c}`),k=document.getElementById(`edit-manage-info-${c}`),$=p.disabled?l:ur(p.value.trim()),_=f.value.trim(),S=b&&b.value||null,x=y.disabled?u:y.value,I=g?g.checked:!0,w=m?m.checked:!0,B=h?h.checked:!0,N=v?v.checked:!0,D=E?E.checked:!0,P=k?k.checked:x==="admin"||x==="leader"&&!0;if(!$)throw new Error("メールアドレスが空のレコードがあります。");a.push(l);const F={email:$,name:_,attribute_id:S,role:x,can_use_dispatch:I,can_use_dashboard:w,can_use_attendance:B,can_use_simulator:N,can_use_info:D,can_edit_info:P};t.push({oldEmail:l,updatePayload:F});const T=document.getElementById(`edit-group-${c}`),L=T?T.value:"";L&&n.push({user_email:$,group_id:L});const R=document.querySelectorAll(`input[name="edit-delegation-${c}"]:checked`),M=Array.from(R).map(q=>q.value);l!==$&&window.adminDelegations[l]&&delete window.adminDelegations[l],window.adminDelegations[$]=M});const s=t.map(async i=>{let l=await C.from("app_users").update(i.updatePayload).eq("email",i.oldEmail);if(l.error&&l.error.message&&l.error.message.includes("can_edit_info")){const c={...i.updatePayload};delete c.can_edit_info,l=await C.from("app_users").update(c).eq("email",i.oldEmail)}return l}),r=await Promise.all(s);for(const i of r)if(i.error)throw i.error;const{error:o}=await C.from("user_groups").delete().in("user_email",a);if(o)throw o;if(n.length>0){const{error:i}=await C.from("user_groups").insert(n);if(i)throw i}const{error:d}=await C.from("master_data").upsert({key:"ATTENDANCE_DELEGATIONS",data:window.adminDelegations});if(d)throw d;await xe("UPDATE_USERS_ALL","全メンバーの設定を一括更新しました"),alert("全メンバーの設定を一括保存しました"),await Se()}catch(t){console.error(t),alert("保存中にエラーが発生しました: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Q()}}}window.forceResetPassword=async function(e){if(confirm(`${e} 宛にパスワード再設定メールを送信し、強制的にパスワードをリセットさせますか？`)){ee("パスワード再設定メール送信中...");try{const{error:t}=await C.auth.resetPasswordForEmail(e,{redirectTo:window.location.origin});alert(t?"送信失敗: "+t.message:"パスワード再設定メールを送信しました。")}catch(t){console.error(t)}finally{Q()}}};window.adminChangeUserPassword=async function(e){const t=ca(e),n=prompt(`「${t}」の新しいパスワードを入力してください（6文字以上）：`);if(n===null)return;const a=n.trim();if(a.length<6)return alert("パスワードは6文字以上で設定してください。");ee("パスワード変更中...");try{const{error:s}=await C.rpc("admin_update_user_password",{user_email:e,new_password:a});if(s)throw new Error(s.message);await xe("ADMIN_CHANGE_PASSWORD",`ユーザー「${e}」のパスワードを変更しました`),alert(`「${t}」のパスワードを正常に変更しました。`)}catch(s){console.error(s),alert(`パスワード変更エラー:
`+s.message+`

※この機能を使用するには、あらかじめSupabaseのSQLエディタで専用のデータベース関数（admin_update_user_password）を設定する必要があります。詳細はマニュアルまたはエージェントのメッセージを参照してください。`)}finally{Q()}};window.adminAddUser=async function(){var r,o,d,i;const e=((r=document.getElementById("admin-add-email"))==null?void 0:r.value.trim())||"",t=ur(e),n=((o=document.getElementById("admin-add-name"))==null?void 0:o.value.trim())||"",a=((d=document.getElementById("admin-add-password"))==null?void 0:d.value.trim())||"",s=((i=document.getElementById("admin-add-role"))==null?void 0:i.value)||"user";if(!e||!n||!a)return alert("ユーザーID（またはメールアドレス）、氏名、仮パスワードは必須入力項目です。");if(a.length<6)return alert("仮パスワードは6文字以上で設定してください。");ee("アカウント払い出し中...");try{const l=window.supabase.createClient(Na,Zs,{auth:{persistSession:!1,autoRefreshToken:!1}}),{data:c,error:u}=await l.auth.signUp({email:t,password:a});if(u)throw new Error(`Authアカウント作成失敗: ${u.message}`);const{error:p}=await C.from("app_users").insert([{email:t,name:n,role:s}]);if(p)throw new Error(`データベース登録失敗: ${p.message}`);await xe("ADD_USER_COMPLETED",`アカウント「${t}」を仮パスワード付きで払い出しました`),document.getElementById("admin-add-email").value="",document.getElementById("admin-add-name").value="",document.getElementById("admin-add-password").value="",alert(`アカウントの払い出しが完了しました！

【ユーザー通知内容】
ログインID: ${ca(t)}
仮パスワード: ${a}

上記情報をLINE等の別手段でユーザーに通知してください。`),await Se()}catch(l){console.error(l),alert(`アカウント払い出しエラー:
`+l.message)}finally{Q()}};window.adminAddDummyUser=async function(){const e=prompt(`追加する代行専用メンバーの「氏名」を入力してください。
（※ログインはできず、他のメンバーからの代行入力専用アカウントとなります）`);if(!e||e.trim()==="")return;const t=`dummy_${Date.now()}@local.dummy`;ee("代行専用メンバー追加処理中...");try{await C.from("app_users").insert([{email:t,name:e.trim(),role:"user"}]),await xe("ADD_DUMMY_USER",`代行専用メンバー「${e.trim()}」を追加しました`),await Se()}catch(n){console.error(n),alert("追加エラー: "+(n.message==="Load failed"||n.message==="Failed to fetch"?"通信に失敗しました。":n.message))}finally{Q()}};window.deleteAdminUser=async function(e){if(confirm(`${e} のアクセス許可を取り消しますか？`)){ee("ユーザー削除処理中...");try{await C.from("app_users").delete().eq("email",e),await xe("DELETE_USER",`ユーザー「${e}」を削除しました`),await Se()}catch(t){console.error(t),alert("削除エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Q()}}};window.saveNewCategoryAdmin=async function(){var n;const e=document.getElementById("admin-new-category-name").value.trim(),t=((n=document.getElementById("admin-new-category-color"))==null?void 0:n.value)||"#bfdbfe";if(!e)return alert("カテゴリ名を入力してください");ee("カテゴリ追加中...");try{const{error:a}=await C.from("event_categories").insert([{name:e,color:t}]);if(a)throw a;await Se()}catch(a){alert("追加エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{Q()}};window.deleteCategoryAdmin=async function(e){if(confirm(`このカテゴリを削除しますか？
※既存のイベントに設定されているカテゴリ名には影響しませんが、新規作成・編集時に選択できなくなります。`)){ee("カテゴリ削除中...");try{const{error:t}=await C.from("event_categories").delete().eq("id",e);if(t)throw t;await Se()}catch(t){alert("削除エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Q()}}};window.renameCategoryAdmin=async function(e,t){const n=prompt("新しいカテゴリ名を入力してください:",t);if(!(!n||n.trim()===""||n===t)){ee("カテゴリ名称変更中...");try{const{error:a}=await C.from("event_categories").update({name:n.trim()}).eq("id",e);if(a)throw a;await Se()}catch(a){alert("変更エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{Q()}}};window.updateCategoryColorAdmin=async function(e,t){ee("カテゴリ色変更中...");try{const{error:n}=await C.from("event_categories").update({color:t}).eq("id",e);if(n)throw n;await Se()}catch(n){alert("変更エラー: "+(n.message==="Load failed"||n.message==="Failed to fetch"?"通信に失敗しました。":n.message))}finally{Q()}};window.updateGroupColorAdmin=async function(e,t){ee("グループ色変更中...");try{const{error:n}=await C.from("groups").update({color:t}).eq("id",e);if(n)throw n;await Se()}catch(n){alert("色変更エラー: "+(n.message==="Load failed"||n.message==="Failed to fetch"?"通信に失敗しました。":n.message))}finally{Q()}};window.saveNewGroupAdmin=async function(){var n;const e=document.getElementById("admin-new-group-name").value.trim(),t=((n=document.getElementById("admin-new-group-color"))==null?void 0:n.value)||"#d1fae5";if(!e)return alert("グループ名を入力してください");ee("グループ追加中...");try{const{error:a}=await C.from("groups").insert([{name:e,color:t}]);if(a)throw a;await Se()}catch(a){alert("追加エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{Q()}};window.deleteGroupAdmin=async function(e){if(confirm(`このグループを削除しますか？
※関連する出欠データやメンバー設定にも影響が出る可能性があります。`)){ee("グループ削除中...");try{const{error:t}=await C.from("groups").delete().eq("id",e);if(t)throw t;await Se()}catch(t){alert("削除エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Q()}}};window.renameGroupAdmin=async function(e,t){const n=prompt("新しいグループ名を入力してください:",t);if(!(!n||n.trim()===""||n===t)){ee("グループ名称変更中...");try{const{error:a}=await C.from("groups").update({name:n.trim()}).eq("id",e);if(a)throw a;await Se()}catch(a){alert("変更エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{Q()}}};window.saveNewLocationAdmin=async function(){const e=document.getElementById("admin-new-location-name").value.trim(),t=document.getElementById("admin-new-location-url").value.trim();if(!e)return alert("場所名を入力してください");ee("場所追加中...");try{const{error:n}=await C.from("event_locations").insert([{name:e,url:t||null}]);if(n)throw n;await Se()}catch(n){alert("追加エラー: "+(n.message==="Load failed"||n.message==="Failed to fetch"?"通信に失敗しました。":n.message))}finally{Q()}};window.deleteLocationAdmin=async function(e){if(confirm(`この場所をマスタから削除しますか？
※既存の予定データ内の場所テキスト自体は削除されません。`)){ee("場所削除中...");try{const{error:t}=await C.from("event_locations").delete().eq("id",e);if(t)throw t;await Se()}catch(t){alert("削除エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Q()}}};window.renameLocationAdmin=async function(e){ee("場所データ読み込み中...");try{const{data:t,error:n}=await C.from("event_locations").select("*").eq("id",e).single();if(n)throw n;const a=document.getElementById("admin-edit-location-modal");a&&a.remove();const s=t.name||"",r=t.url||"",o=`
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
        `;document.body.insertAdjacentHTML("beforeend",o)}catch(t){alert("読み込みエラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Q()}};window.saveLocationEditAdmin=async function(e){const t=document.getElementById("edit-location-name").value.trim(),n=document.getElementById("edit-location-url").value.trim();if(t==="")return alert("場所の名前は必須項目です。");ee("場所マスタ更新中...");try{const{error:a}=await C.from("event_locations").update({name:t,url:n||null}).eq("id",e);if(a)throw a;const s=document.getElementById("admin-edit-location-modal");s&&s.remove(),await Se()}catch(a){alert("更新エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{Q()}};function Ls(e,t,n){const a=document.getElementById(e);if(!a)return;let s=null;Array.from(a.children).forEach(r=>{r.setAttribute("draggable","true"),r.classList.add("cursor-move","select-none"),r.addEventListener("dragstart",o=>{s=r,o.dataTransfer.effectAllowed="move",r.classList.add("opacity-50")}),r.addEventListener("dragover",o=>{o.preventDefault(),o.dataTransfer.dropEffect="move";const d=o.target.closest('[draggable="true"]');if(d&&d!==s&&d.parentNode===a){const i=d.getBoundingClientRect(),l=(o.clientY-i.top)/(i.bottom-i.top)>.5;a.insertBefore(s,l?d.nextSibling:d)}}),r.addEventListener("dragend",async()=>{r.classList.remove("opacity-50"),s=null;const d=Array.from(a.children).map((i,l)=>{const c=i.dataset.id;return C.from(t).update({sort_order:l}).eq("id",c)});ee("順序を保存中...");try{await Promise.all(d),n&&await n()}catch(i){console.error("Sort order save error:",i),alert("順序の保存に失敗しました。")}finally{Q()}})})}function am(){const e=document.getElementById("allowed-users-list");if(!e)return;if((localStorage.getItem("admin_users_sort")||"created_desc")!=="manual"){Array.from(e.children).forEach(a=>{a.removeAttribute("draggable"),a.classList.remove("cursor-move","select-none");const s=a.querySelector(".user-drag-handle");s&&(s.style.display="none")});return}let n=null;Array.from(e.children).forEach(a=>{const s=a.querySelector(".user-drag-handle");s?(s.style.display="flex",s.addEventListener("mousedown",()=>{a.setAttribute("draggable","true")}),s.addEventListener("mouseup",()=>{a.removeAttribute("draggable")})):a.setAttribute("draggable","true"),a.addEventListener("dragstart",r=>{if(a.getAttribute("draggable")!=="true"){r.preventDefault();return}n=a,r.dataTransfer.effectAllowed="move",a.classList.add("opacity-50")}),a.addEventListener("dragover",r=>{r.preventDefault(),r.dataTransfer.dropEffect="move";const o=r.target.closest(".user-admin-card");if(o&&o!==n&&o.parentNode===e){const d=o.getBoundingClientRect(),i=(r.clientY-d.top)/(d.bottom-d.top)>.5;e.insertBefore(n,i?o.nextSibling:o)}}),a.addEventListener("dragend",()=>{a.classList.remove("opacity-50"),a.removeAttribute("draggable"),n=null;const o=Array.from(e.children).map(d=>d.getAttribute("data-email")).filter(Boolean);localStorage.setItem("admin_users_manual_order",JSON.stringify(o))})})}window.saveNewUserAttributeAdmin=async function(){const e=document.getElementById("admin-new-attribute-name").value.trim();if(!e)return alert("属性名を入力してください");ee("属性追加中...");try{const{error:t}=await C.from("user_attributes").insert([{name:e}]);if(t)throw t;await Se()}catch(t){alert("追加エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Q()}};window.deleteUserAttributeAdmin=async function(e){if(confirm(`この属性を削除しますか？
※ユーザーに設定されている属性は解除されます。`)){ee("属性削除中...");try{const{error:t}=await C.from("user_attributes").delete().eq("id",e);if(t)throw t;await Se()}catch(t){alert("削除エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Q()}}};window.renameUserAttributeAdmin=async function(e,t){const n=prompt("新しい属性名を入力してください:",t);if(!(!n||n.trim()===""||n===t)){ee("属性名称変更中...");try{const{error:a}=await C.from("user_attributes").update({name:n.trim()}).eq("id",e);if(a)throw a;await Se()}catch(a){alert("変更エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{Q()}}};window.approveRequest=async function(e,t){ee("申請承認中...");try{const{data:n}=await C.from("signup_requests").select("parent_name, player_name").eq("id",e).single(),a=n?`${n.parent_name} (${n.player_name})`:"";await C.from("app_users").insert([{email:t,role:"user",name:a}]),await C.from("signup_requests").update({status:"approved"}).eq("id",e);try{const{error:s}=await C.auth.resetPasswordForEmail(t,{redirectTo:window.location.origin});s&&(console.warn("Auto password reset email failed (rate limit):",s.message),alert(`メンバー承認は完了しました！

※ただし、Supabaseのメール送信制限（レートリミット等）により、パスワード設定案内メールの自動送信に失敗しました（エラー: `+s.message+`）。

お手数ですが、ログイン画面の『パスワードを忘れた場合』からユーザー自身で再設定を行っていただくよう案内するか、時間をおいてメンバーリストの『PWリセット送信』から再送信してください。`))}catch(s){console.error("Auto password reset email exception:",s)}await Se()}catch(n){console.error(n),alert("承認エラー: "+(n.message==="Load failed"||n.message==="Failed to fetch"?"通信に失敗しました。":n.message))}finally{Q()}};window.rejectRequest=async function(e){if(confirm("この申請を拒否しますか？")){ee("申請拒否中...");try{await C.from("signup_requests").update({status:"rejected"}).eq("id",e),await Se()}catch(t){console.error(t),alert("拒否エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Q()}}};const me={initMasterData:async()=>Ke(async()=>{const{data:e,error:t}=await C.from("master_data").select("*");if(t)throw t;if(De=[],Me=[],e){const n=e.find(s=>s.key==="FAMILIES"),a=e.find(s=>s.key==="CARS");n&&(De=n.data||[]),a&&(Me=a.data||[])}},"マスターデータ初期化中..."),getAllFamilies:async()=>De,getFamily:async e=>De.find(t=>t.familyName===e),addFamily:e=>{De.push(e)},updateFamily:e=>{const t=De.findIndex(n=>n.familyName===e.familyName);t>-1&&(De[t]=e)},deleteFamily:e=>{De=De.filter(t=>t.familyName!==e)},bulkAddFamilies:e=>{De=e},getAllCars:async()=>Me,getCar:async e=>Me.find(t=>t.id===e),addCar:e=>{Me.push(e)},updateCar:e=>{const t=Me.findIndex(n=>n.id===e.id);t>-1&&(Me[t]=e)},deleteCar:e=>{Me=Me.filter(t=>t.id!==e)},bulkAddCars:e=>{Me=e},syncMaster:async()=>Ke(async()=>{const{error:e}=await C.from("master_data").upsert([{key:"FAMILIES",data:De},{key:"CARS",data:Me}]);if(e)throw e;await xe("UPDATE_MASTER","初期データ(または強制)のマスター保存を実行しました")},"マスターデータ同期中..."),saveState:async(e,t)=>Ke(async()=>{const n=Date.now().toString(),{error:a}=await C.from("states").insert({id:n,name:t,created_at:Date.now(),state_data:e});if(a)throw a;return await xe("SAVE_DISPATCH",`配車データ「${t}」を保存しました`),!0},"配車状態を保存中..."),getAllSavedStates:async()=>Ke(async()=>{const{data:e,error:t}=await C.from("states").select("*").order("created_at",{ascending:!1});if(t)throw t;return e.map(n=>({id:n.id,name:n.name,timestamp:n.created_at,state:n.state_data}))},"配車状態一覧を取得中..."),getState:async e=>Ke(async()=>{const{data:t,error:n}=await C.from("states").select("*").eq("id",e).single();if(n)throw n;return t?{id:t.id,name:t.name,timestamp:t.created_at,state:t.state_data}:null},"配車状態を取得中..."),deleteState:async e=>Ke(async()=>{const{error:t}=await C.from("states").delete().eq("id",e);if(t)throw t;return await xe("DELETE_DISPATCH",`配車データ(ID:${e})を削除しました`),!0},"配車状態を削除中..."),saveParking:async(e,t)=>Ke(async()=>{const n="p"+Date.now()+Math.floor(Math.random()*1e3),{error:a}=await C.from("parkings").insert({id:n,name:t,created_at:Date.now(),parking_data:e});if(a)throw a;return await xe("SAVE_PARKING",`駐車場データ「${t}」を保存しました`),!0},"駐車場データを保存中..."),getAllSavedParking:async()=>Ke(async()=>{const{data:e,error:t}=await C.from("parkings").select("*").order("created_at",{ascending:!1});if(t)throw t;return e.map(n=>({id:n.id,name:n.name,timestamp:n.created_at,parking:n.parking_data}))},"駐車場データ一覧を取得中..."),getParking:async e=>Ke(async()=>{const{data:t,error:n}=await C.from("parkings").select("*").eq("id",e).single();if(n)throw n;return t?{id:t.id,name:t.name,timestamp:t.created_at,parking:t.parking_data}:null},"駐車場データを取得中..."),updateParking:async e=>Ke(async()=>{const{error:t}=await C.from("parkings").update({name:e.name,parking_data:e.parking}).eq("id",e.id);if(t)throw t;return!0},"駐車場データを更新中..."),deleteParking:async e=>Ke(async()=>{const{error:t}=await C.from("parkings").delete().eq("id",e);if(t)throw t;return await xe("DELETE_PARKING",`駐車場データ(ID:${e})を削除しました`),!0},"駐車場データを削除中..."),addParkingMaster:(e,t)=>{Tt.push({id:"p"+Date.now()+Math.floor(Math.random()*1e3),name:t,timestamp:Date.now(),parking:e,isNew:!0})},updateParkingMaster:e=>{const t=Tt.findIndex(n=>n.id===e.id);t>-1&&(Tt[t]=e,Tt[t].isModified=!0)},deleteParkingMaster:e=>{const t=Tt.find(n=>n.id===e);t&&!t.isNew&&as.add(e),Tt=Tt.filter(n=>n.id!==e)},syncAllMaster:async()=>Ke(async()=>{const{error:e}=await C.from("master_data").upsert([{key:"FAMILIES",data:De},{key:"CARS",data:Me}]);if(e)throw e;for(const t of as)await C.from("parkings").delete().eq("id",t);as.clear();for(const t of Tt)if(t.isNew||t.isModified){const{error:n}=await C.from("parkings").upsert({id:t.id,name:t.name,created_at:t.timestamp,parking_data:t.parking});if(n)throw n;t.isNew=!1,t.isModified=!1}await xe("UPDATE_MASTER","マスターデータ(家族・車・駐車場)を一括保存しました")},"マスターデータ一括同期中..."),clearDatabase:async()=>Ke(async()=>{De=[],Me=[],await C.from("master_data").delete().neq("key",""),await C.from("states").delete().neq("id",""),await C.from("parkings").delete().neq("id",""),await xe("CLEAR_DB","データベースの全リセットを実行しました")},"データベース初期化中...")},sm=[{familyName:"山田家",order:1,members:[{id:"p1",name:"太郎",type:"選手",isFlagTarget:!0,data:{grade:"5年",school:"A小",other:"",memo:""}},{id:"p2",name:"山田父",type:"保護者",data:{memo:""}}]},{familyName:"佐藤家",order:2,members:[{id:"p3",name:"次郎",type:"選手",isFlagTarget:!0,data:{grade:"5年",school:"B小",other:"",memo:""}},{id:"p4",name:"佐藤母",type:"保護者",data:{memo:""}}]},{familyName:"スタッフ・個人",order:99,members:[{id:"p99",name:"監督",type:"その他",data:{memo:""}}]}],rm=[{id:"c1",name:"山田カー",familyName:"山田家",baseCapacity:6,order:1},{id:"c2",name:"佐藤カー",familyName:"佐藤家",baseCapacity:5,order:2}];let Gn=[],tr=[],mr=[],Vn=new Set,zn=new Set,_n=new Map,Hn=new Set,tn=new Set,sn=new Map,ze={groundName:"",designated:{name:"",limit:0,memo:""},other:{name:"",memo:""}},pt={date:"",name:"",timeline:"",notes:""},ye=[],gn={car:null,seat:null},Br=null,Ar=null;const to=3,ut=document.getElementById("nav-dispatch"),mt=document.getElementById("nav-master"),ba=document.getElementById("view-dispatch"),ha=document.getElementById("view-master"),Ht=document.getElementById("participant-list"),ea=document.getElementById("car-list"),ta=document.getElementById("exclusion-list"),Tr=document.getElementById("results");document.getElementById("text-output");const Xt=document.getElementById("family-list"),bn=document.getElementById("car-list-master"),Tn=document.getElementById("parking-list-master");function xi(){const e=document.getElementById("results-section"),t=document.getElementById("main-content");t&&(t.style.display="grid",t.style.gap="1.5rem",window.innerWidth>=768?(t.style.gridTemplateColumns=`repeat(${to}, minmax(0, 1fr))`,e&&(e.style.gridColumn=`span ${to}`)):(t.style.gridTemplateColumns="repeat(1, minmax(0, 1fr))",e&&(e.style.gridColumn="auto")))}async function vi(){Gn=await me.getAllFamilies(),tr=await me.getAllCars(),mr=Gn.flatMap(e=>e.members),wd(),pr(),gr(),Es(),await Lo(),await Bo()}async function om(){Tt=await me.getAllSavedParking()||[],as.clear(),na(),Pa(),br()}async function ms(){const e=document.getElementById("btn-load-logs");if(e&&!document.getElementById("btn-download-logs-csv")){const s=document.createElement("button");s.id="btn-download-logs-csv",s.className="ml-2 bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm font-bold shadow",s.textContent="CSVダウンロード",s.onclick=im,e.parentNode.insertBefore(s,e.nextSibling)}try{const s=new Date;s.setMonth(s.getMonth()-6),await C.from("action_logs").delete().lt("created_at",s.toISOString())}catch(s){console.error("Log rotation error:",s)}e&&(e.textContent="読込中...");const{data:t,error:n}=await C.from("action_logs").select("*").order("created_at",{ascending:!1}).limit(50);if(e&&(e.textContent="最新を読み込み"),n){console.error("Failed to load logs:",n);return}const a=document.getElementById("log-list");if(a){if(!t||t.length===0){a.innerHTML='<p class="text-gray-500 text-center py-4">ログはありません</p>';return}a.innerHTML=t.map(s=>`
        <div class="border-b border-gray-100 py-2 flex flex-col md:flex-row md:items-center">
            <span class="font-mono text-gray-500 text-xs w-32 shrink-0">${new Date(s.created_at).toLocaleString("ja-JP",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit"})}</span>
            <span class="text-blue-600 font-semibold text-xs w-28 shrink-0">${s.action_type}</span>
            <span class="flex-grow text-gray-700 truncate pr-2" title="${s.details}">${s.details}</span>
            <span class="text-gray-400 text-xs text-right w-40 shrink-0 truncate" title="${s.user_email}">${s.user_email}</span>
        </div>
        `).join("")}}async function im(){ee("ログ取得中...");try{const{data:e,error:t}=await C.from("action_logs").select("*").order("created_at",{ascending:!1}).limit(1e4);if(t)throw t;if(!e||e.length===0)return alert("ログデータがありません");const n=[["日時","アクション","ユーザー","詳細"]];e.forEach(d=>{const i=new Date(d.created_at).toLocaleString("ja-JP"),l=c=>`"${String(c||"").replace(/"/g,'""')}"`;n.push([l(i),l(d.action_type),l(d.user_email),l(d.details)])});const a=new Uint8Array([239,187,191]),s=new Blob([a,n.map(d=>d.join(",")).join(`
`)],{type:"text/csv;charset=utf-8;"}),r=URL.createObjectURL(s),o=document.createElement("a");o.href=r,o.download=`action_logs_${new Date().toISOString().split("T")[0]}.csv`,o.click(),URL.revokeObjectURL(r)}catch(e){console.error(e),alert("CSVの作成に失敗しました: "+e.message)}finally{Q()}}function dm(){var e,t,n,a,s,r,o,d,i,l,c,u,p,f,b;Ht==null||Ht.addEventListener("change",cm),Ht==null||Ht.addEventListener("input",um),Ht==null||Ht.addEventListener("click",lm),ea==null||ea.addEventListener("change",mm),ta==null||ta.addEventListener("change",pm),(e=document.getElementById("assign-button"))==null||e.addEventListener("click",gm),(t=document.getElementById("dispatch-message-close"))==null||t.addEventListener("click",Ao),Tr==null||Tr.addEventListener("change",bm),(n=document.getElementById("export-state-button"))==null||n.addEventListener("click",xm),(a=document.getElementById("import-state-input"))==null||a.addEventListener("change",vm),(s=document.getElementById("show-text-output-button"))==null||s.addEventListener("click",()=>{var y;(y=document.getElementById("text-output-container"))==null||y.classList.toggle("hidden"),_s()}),(r=document.getElementById("copy-text-output-button"))==null||r.addEventListener("click",hm),(o=document.getElementById("toggle-details-button"))==null||o.addEventListener("click",ym),(d=document.getElementById("save-state-db-button"))==null||d.addEventListener("click",wm),(i=document.getElementById("load-state-db-button"))==null||i.addEventListener("click",Em),(l=document.getElementById("delete-state-db-button"))==null||l.addEventListener("click",_m),(c=document.getElementById("save-parking-db-button"))==null||c.addEventListener("click",$m),(u=document.getElementById("load-parking-db-button"))==null||u.addEventListener("click",Im),(p=document.getElementById("delete-parking-db-button"))==null||p.addEventListener("click",Sm),(f=document.getElementById("clear-db-button"))==null||f.addEventListener("click",km),(b=document.getElementById("btn-clear-inputs"))==null||b.addEventListener("click",window.clearCurrentInputs)}function wd(){sn.clear(),Gn.forEach(e=>{e.members.forEach(t=>{const n={grade:"",school:"",other:"",memo:"",...t.data||{}};t.isFlagTarget||(n.grade="",n.school="",n.other=""),sn.set(t.id,n)})})}function pr(){if(Ht){if(Ht.innerHTML="",Gn.length===0)return Ht.innerHTML='<p class="text-gray-500">データなし</p>';Gn.forEach(e=>{const t=document.createElement("details");t.className="bg-gray-50 rounded border",t.open=!0;const n=document.createElement("summary");n.className="p-3 cursor-pointer select-none flex justify-between items-center",n.innerHTML=`<span class="font-semibold">${e.familyName}</span><div class="space-x-1"><button data-family-id="${e.familyName}" data-check-action="check" class="text-xs bg-blue-500 hover:bg-blue-600 text-white py-1 px-2 rounded">全員参加</button><button data-family-id="${e.familyName}" data-check-action="uncheck" class="text-xs bg-gray-400 hover:bg-gray-500 text-white py-1 px-2 rounded">全員不参加</button></div>`;const a=document.createElement("div");a.className="p-3 border-t border-gray-200 space-y-3",e.members.forEach(s=>{const r=Vn.has(s.id),o=sn.get(s.id)||{grade:"",school:"",other:"",memo:""};let d=s.isFlagTarget?`<input type="text" data-id="${s.id}" data-type="grade" value="${o.grade}" placeholder="学年" class="w-full text-sm p-1 border rounded" ${r?"":"disabled"}>
                 <input type="text" data-id="${s.id}" data-type="school" value="${o.school}" placeholder="学校" class="w-full text-sm p-1 border rounded" ${r?"":"disabled"}>
                 <input type="text" data-id="${s.id}" data-type="other" value="${o.other}" placeholder="その他" class="w-full text-sm p-1 border rounded" ${r?"":"disabled"}>
                 <input type="text" data-id="${s.id}" data-type="memo" value="${o.memo}" placeholder="備考" class="w-full text-sm p-1 border rounded" ${r?"":"disabled"}>`:`<div class="col-span-3"></div><input type="text" data-id="${s.id}" data-type="memo" value="${o.memo}" placeholder="備考" class="w-full text-sm p-1 border rounded" ${r?"":"disabled"}`;a.innerHTML+=`<div class="ml-4"><div class="flex items-center"><input type="checkbox" id="p-${s.id}" data-id="${s.id}" data-action="select-participant" class="mr-3 rounded border-gray-300 text-blue-600" ${r?"checked":""}><label for="p-${s.id}">${s.name} (${s.type})</label></div><div id="data-inputs-${s.id}" class="ml-8 mt-1.5 grid grid-cols-4 gap-2 ${r?"":"opacity-50"}">${d}</div></div>`}),t.appendChild(n),t.appendChild(a),Ht.appendChild(t)})}}function lm(e){const t=e.target.closest("button[data-check-action]");if(!t)return;e.preventDefault();const n=t.dataset.checkAction==="check",a=Gn.find(s=>s.familyName===t.dataset.familyId);a&&a.members.forEach(s=>{const r=document.getElementById(`p-${s.id}`);r&&r.checked!==n&&(r.checked=n,r.dispatchEvent(new Event("change",{bubbles:!0})))})}function gr(){if(ea){if(ea.innerHTML="",tr.length===0)return ea.innerHTML='<p class="text-gray-500">データなし</p>';tr.forEach(e=>{const t=Gn.find(d=>d.familyName===e.familyName),n=(t?t.members:mr).filter(d=>d.type!=="選手"&&d.type!=="兄弟"),a=zn.has(e.id);let s="";if(t){const d=n.find(l=>l.type==="保護者"&&(l.name.includes("父")||l.name.includes("監督"))),i=n.find(l=>l.type==="保護者"&&l.name.includes("母"));s=d?d.id:i?i.id:""}const r=_n.get(e.id)||s;s&&!_n.has(e.id)&&_n.set(e.id,s);const o=Hn.has(e.id);ea.innerHTML+=`<div class="bg-gray-50 rounded border p-3" data-car-id="${e.id}">
            <div class="flex items-center"><input type="checkbox" id="c-${e.id}" data-id="${e.id}" data-action="select-car" class="mr-3 rounded text-blue-600" ${a?"checked":""}><label for="c-${e.id}" class="font-semibold">${e.name} (定員${e.baseCapacity}名)</label></div>
            <div id="car-options-${e.id}" class="ml-8 mt-3 space-y-3 ${a?"":"hidden"}">
                <select id="driver-${e.id}" data-action="select-driver" class="w-full p-2 border rounded text-sm"><option value="">ドライバー選択...</option>${n.map(d=>`<option value="${d.id}" ${r===d.id?"selected":""}>${d.name}</option>`).join("")}</select>
                <label class="flex items-center"><input type="checkbox" data-action="select-luggage" class="mr-2" ${o?"checked":""}>荷物あり(2名制限)</label>
            </div></div>`})}}function Es(){if(!ta)return;ta.innerHTML="";const e=mr.filter(t=>Vn.has(t.id));if(e.length===0)return ta.innerHTML='<p class="text-gray-500 text-sm">参加者を選択してください</p>';e.forEach(t=>{ta.innerHTML+=`<div class="flex items-center"><input type="checkbox" id="ex-${t.id}" data-id="${t.id}" data-action="exclude-participant" class="mr-3" ${tn.has(t.id)?"checked":""}><label for="ex-${t.id}">${t.name} (${t.type})</label></div>`})}function cm(e){const t=e.target;if(t.dataset.action==="select-participant"){const n=t.dataset.id,a=document.getElementById(`data-inputs-${n}`);t.checked?(Vn.add(n),a&&(a.classList.remove("opacity-50"),a.querySelectorAll("input").forEach(s=>s.disabled=!1))):(Vn.delete(n),tn.delete(n),a&&(a.classList.add("opacity-50"),a.querySelectorAll("input").forEach(s=>s.disabled=!0))),Es()}}function um(e){const t=e.target;if(t.dataset.type){const n=sn.get(t.dataset.id);n[t.dataset.type]=t.value,sn.set(t.dataset.id,n)}}function mm(e){var a;const t=e.target,n=(a=t.closest("[data-car-id]"))==null?void 0:a.dataset.carId;n&&(t.dataset.action==="select-car"?t.checked?(zn.add(n),document.getElementById(`car-options-${n}`).classList.remove("hidden")):(zn.delete(n),Hn.delete(n),document.getElementById(`car-options-${n}`).classList.add("hidden")):t.dataset.action==="select-driver"?t.value?_n.set(n,t.value):_n.delete(n):t.dataset.action==="select-luggage"&&(t.checked?Hn.add(n):Hn.delete(n)))}function pm(e){const t=e.target;t.dataset.action==="exclude-participant"&&(t.checked?tn.add(t.dataset.id):tn.delete(t.dataset.id))}function gm(){var y,g,m,h,v,E,k,$,_,S;if(zn.size===0)return Ot("車を選択してください","error");pt={date:((y=document.getElementById("event-date"))==null?void 0:y.value)||"",name:((g=document.getElementById("event-name"))==null?void 0:g.value)||"",timeline:((m=document.getElementById("event-timeline"))==null?void 0:m.value)||"",notes:((h=document.getElementById("event-notes"))==null?void 0:h.value)||""},ze={groundName:((v=document.getElementById("ground-name"))==null?void 0:v.value)||"",designated:{name:((E=document.getElementById("parking-designated-name"))==null?void 0:E.value)||"指定駐車場",limit:parseInt((k=document.getElementById("parking-designated-limit"))==null?void 0:k.value)||999,memo:(($=document.getElementById("parking-designated-memo"))==null?void 0:$.value)||""},other:{name:((_=document.getElementById("parking-other-name"))==null?void 0:_.value)||"指定以外",memo:((S=document.getElementById("parking-other-memo"))==null?void 0:S.value)||""}};let e=!1;if(ye&&ye.length>0&&ye.some(x=>x.id!=="excluded-car")){if(confirm(`すでに配車結果が存在します。
現在の配車状態を【維持】して、追加・変更分のみを反映しますか？
（「キャンセル」を選ぶと、全てリセットして最初からやり直すか確認します）`))e=!0;else if(!confirm(`現在の状態を【全てリセット】して、最初から割り当てをやり直しますか？
（キャンセルを選ぶと処理を中断します）`))return}let t=[],n=new Map,a=[];const s=mr.filter(x=>Vn.has(x.id)).map(x=>{const I=Gn.find(B=>B.members.some(N=>N.id===x.id)),w=sn.get(x.id)||{};return{...x,grade:w.grade,school:w.school,other:w.other,memo:w.memo,familyName:I?I.familyName:null}});if(zn.forEach(x=>{const I=_n.get(x),w=tr.find(D=>D.id===x);if(!w)return;if(!I)return t.push(`${w.name}のドライバー未選択`);const B=s.find(D=>D.id===I);if(!B)return t.push(`${w.name}のドライバーが参加者にいません`);n.set(x,B);const N=Hn.has(x);a.push({id:x,name:w.name,familyName:w.familyName,baseCapacity:N?2:w.baseCapacity,driverId:I,capacity:N?1:w.baseCapacity-1,hasLuggage:N})}),t.length>0)return Ot(t.join("<br>"),"error");const r=new Set(Array.from(n.values()).map(x=>x.id));let o=s.filter(x=>tn.has(x.id)&&!r.has(x.id)),d=[];e?a.forEach(x=>{let I=ye.find(B=>B.id===x.id),w=[];I&&(w=I.members.filter(B=>{if(!B)return!1;let N=s.some(F=>F.id===B.id),D=tn.has(B.id),P=r.has(B.id);return N&&!D&&!P}),w.length>x.capacity&&(w=w.slice(0,x.capacity))),d.push({...x,driver:n.get(x.id),members:w})}):d=a.map(x=>({...x,driver:n.get(x.id),members:[]}));let i=new Set(r);d.forEach(x=>x.members.forEach(I=>{I&&i.add(I.id)}));let l=s.filter(x=>!i.has(x.id)&&!tn.has(x.id));d.reduce((x,I)=>x+I.capacity,0),d.reduce((x,I)=>x+I.members.length,0);let c=[...l];const u={保護者:1,兄弟:2,選手:3,その他:4};d.forEach(x=>{x.driver&&x.familyName&&c.filter(w=>w.familyName===x.familyName).sort((w,B)=>(u[w.type]||9)-(u[B.type]||9)).forEach(w=>{x.members.length<x.capacity&&(x.members.push(w),c=c.filter(B=>B.id!==w.id))})}),c.sort((x,I)=>x.isFlagTarget===I.isFlagTarget?Math.random()-.5:x.isFlagTarget?-1:1).forEach(x=>{let I=[],w=0;if(d.forEach(B=>{if(B.members.length>=B.capacity)return;let N=B.members.filter(D=>D).reduce((D,P)=>D+(P.isFlagTarget&&x.isFlagTarget?(x.grade===P.grade?1:0)+(x.school===P.school?1:0):0),0);N>w?(w=N,I=[B]):N===w&&I.push(B)}),I.length>0)I[Math.floor(Math.random()*I.length)].members.push(x);else{let B=d.filter(N=>N.members.length<N.capacity);B.length>0&&B[0].members.push(x)}}),d.forEach(x=>{for(x.members=x.members.filter(I=>I);x.members.length<x.capacity;)x.members.push(null)}),e?d.sort((x,I)=>{let w=ye.findIndex(N=>N.id===x.id),B=ye.findIndex(N=>N.id===I.id);return w!==-1&&B!==-1?w-B:w!==-1?-1:B!==-1?1:I.members.filter(N=>N&&N.type==="選手").length-x.members.filter(N=>N&&N.type==="選手").length}):d.sort((x,I)=>I.members.filter(w=>w&&w.type==="選手").length-x.members.filter(w=>w&&w.type==="選手").length);let p=0;d.forEach(x=>{if(e){let I=ye.find(w=>w.id===x.id);I?(x.assignedParking=I.assignedParking,x.assignedParking==="designated"&&p++):p<ze.designated.limit?(x.assignedParking="designated",p++):x.assignedParking="other"}else p<ze.designated.limit?(x.assignedParking="designated",p++):x.assignedParking="other"});const f=new Set(r);d.forEach(x=>{x.members.forEach(I=>{I&&f.add(I.id)})}),s.filter(x=>!f.has(x.id)&&!tn.has(x.id)).forEach(x=>{o.some(I=>I.id===x.id)||o.push(x)}),d.push({id:"excluded-car",name:"別便",capacity:999,baseCapacity:999,driver:null,members:o,hasLuggage:!1,assignedParking:"excluded"}),ye=d,fr(),_s()}function fr(){const e=document.getElementById("results");if(!e)return;if(e.innerHTML="",gn={car:null,seat:null},ye.length===0){e.innerHTML='<p class="text-gray-500 bg-white p-4 rounded shadow">結果なし</p>',wi();return}(pt.name||pt.date)&&(e.innerHTML+=`<h2 class="text-2xl font-bold mb-2">${pt.date} ${pt.name} ${ze.groundName?`@${ze.groundName}`:""}</h2>`);const t=ye.filter(r=>r.assignedParking==="designated"),n=ye.filter(r=>r.assignedParking==="other"),a=ye.filter(r=>r.id==="excluded-car"),s=(r,o,d)=>`<div class="bg-white rounded shadow p-4"><h3 class="font-bold text-lg mb-2">◆${o.name||"別便"} ${r==="designated"&&o.limit<999?`(${o.limit}台)`:""}</h3><p class="text-sm text-gray-600 mb-4 whitespace-pre-line">${o.memo}</p><div class="grid grid-cols-1 md:grid-cols-3 gap-4">${d.map(fm).join("")}</div></div>`;e.innerHTML+=s("designated",ze.designated,t),e.innerHTML+=s("other",ze.other,n),a[0].members.length>0&&(e.innerHTML+=s("excluded",{name:"別便",memo:""},a)),wi()}function fm(e){var r,o;`${e.id}`;let t="",n="",a="";const s=`swap-car-${e.id}`;if(e.id==="excluded-car"){t=`<div class="p-4 border-b bg-gray-100 flex-shrink-0"><h4 class="font-bold text-lg text-gray-700">合計: ${e.members.length}名</h4></div>`,a=e.members.map((i,l)=>{var f;if(!i)return"";const c=(((f=sn.get(i.id))==null?void 0:f.memo)||"").trim(),u=i.isFlagTarget&&(i.grade||i.school||i.other)?[i.grade,i.school,i.other].filter(Boolean).join(" "):"",p=`seat-${e.id}-${i.id}`;return`<li class="p-2 bg-gray-100 rounded shadow-sm flex items-center justify-between">
                        <div class="flex items-center min-w-0">
                            <input type="checkbox" id="${p}" data-swap-type="seat" data-car-id="${e.id}" data-participant-id="${i.id}" data-is-driver="false" data-slot-index="${l}" class="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                            <label for="${p}" class="flex flex-col min-w-0">
                                <span class="break-words">${i.name} (${i.type})</span>
                                ${c?`<span class="text-xs text-gray-500 break-words">[${c}]</span>`:""}
                            </label>
                        </div>
                        <span class="text-xs text-gray-400 ml-2 flex-shrink-0">${u}</span>
                    </li>`}).join("");const d="seat-excluded-car-empty";a+=`<li class="p-2 bg-gray-50 rounded shadow-sm flex items-center">
                            <input type="checkbox" id="${d}" data-swap-type="seat" data-car-id="${e.id}" data-participant-id="empty" data-is-driver="false" data-slot-index="-1" class="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                            <label for="${d}" class="text-gray-400 italic">-- 別便へ移動 --</label>
                        </li>`}else{const d=(e.driver?1:0)+e.members.filter(g=>g!==null).length,i=e.baseCapacity-d,l=e.capacity-e.members.filter(g=>g!==null).length,c=e.hasLuggage?" (荷物あり)":"";t=`
            <div class="p-4 border-b flex-shrink-0 flex items-center car-header">
                <input type="checkbox" id="${s}" data-swap-type="car" data-car-id="${e.id}" class="mr-3 rounded border-gray-400 text-green-600 focus:ring-green-500">
                <div>
                    <h4 class="font-bold text-lg"><label for="${s}">${e.name} ${c}</label></h4>
                    <p class="text-sm font-medium ${l<0?"text-red-600":"text-blue-600"}">
                    総定員 ${e.baseCapacity}名 (空き ${i}名)
                    </p>
                </div>
            </div>`;const u=e.driver,p=u?u.id:"empty",f=u?`[D] ${u.name} (${u.type})`:"ドライバー空席",b=u&&(((r=sn.get(u.id))==null?void 0:r.memo)||"").trim(),y=`seat-${e.id}-driver`;n=`
        <div id="driver-dropzone-${e.id}" class="p-4 border-b driver-dropzone flex-shrink-0">
            <li class="p-2 ${u?"bg-blue-100":"bg-red-50"} rounded shadow-sm flex items-center">
                 <input type="checkbox" id="${y}" data-swap-type="seat" data-car-id="${e.id}" data-participant-id="${p}" data-is-driver="true" data-slot-index="-1" class="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                 <label for="${y}" class="flex flex-col min-w-0 ${u?"text-blue-800":"text-red-700"}">
                    <span class="font-semibold break-words">${f}</span>
                    ${b?`<span class="text-xs ${u?"text-blue-600":"text-red-600"} ml-2 break-words">[${b}]</span>`:""}
                 </label>
            </li>
        </div>`;for(let g=0;g<e.capacity;g++){const m=e.members[g];if(m){const h=(((o=sn.get(m.id))==null?void 0:o.memo)||"").trim(),v=m.isFlagTarget&&(m.grade||m.school||m.other)?[m.grade,m.school,m.other].filter(Boolean).join(" "):"",E=`seat-${e.id}-${m.id}`;a+=`<li class="p-2 bg-gray-100 rounded shadow-sm flex items-center justify-between">
                                    <div class="flex items-center min-w-0">
                                        <input type="checkbox" id="${E}" data-swap-type="seat" data-car-id="${e.id}" data-participant-id="${m.id}" data-is-driver="false" data-slot-index="${g}" class="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                                        <label for="${E}" class="flex flex-col min-w-0">
                                            <span class="break-words">${m.name} (${m.type})</span>
                                            ${h?`<span class="text-xs text-gray-500 break-words">[${h}]</span>`:""}
                                        </label>
                                    </div>
                                    <span class="text-xs text-gray-400 ml-2 flex-shrink-0">${v}</span>
                                </li>`}else{const h=`seat-${e.id}-empty-${g}`;a+=`<li class="p-2 bg-gray-50 rounded shadow-sm flex items-center">
                                    <input type="checkbox" id="${h}" data-swap-type="seat" data-car-id="${e.id}" data-participant-id="empty" data-is-driver="false" data-slot-index="${g}" class="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                                    <label for="${h}" class="text-gray-400 italic">-- 空席 --</label>
                                </li>`}}}return`<div class="bg-white border rounded-lg shadow-md car-dropzone flex flex-col">${t}${n}<ul id="members-dropzone-${e.id}" class="p-4 space-y-2 min-h-[50px] members-dropzone flex-grow overflow-y-auto">${a}</ul></div>`}function bm(e){const t=e.target;if(t.type!=="checkbox"||!t.dataset.swapType)return;const n=t.dataset.swapType;if(gn[n]&&gn[n].el===t){gn[n]=null,t.closest("div").classList.remove("swap-selected");return}const a={carId:t.dataset.carId,pid:t.dataset.participantId,isD:t.dataset.isDriver==="true",idx:parseInt(t.dataset.slotIndex),el:t};if(t.closest("div").classList.add("swap-selected"),n==="car"&&gn.seat||n==="seat"&&gn.car)return t.checked=!1,Ot("車と席の混在不可","error");if(!gn[n]){gn[n]=a;return}const s=gn[n],r=a;if(n==="car"){const o=ye.find(i=>i.id===s.carId),d=ye.find(i=>i.id===r.carId);if(o&&d)if(o.assignedParking===d.assignedParking){const i=ye.indexOf(o),l=ye.indexOf(d);i>-1&&l>-1&&([ye[i],ye[l]]=[ye[l],ye[i]])}else{const i=o.assignedParking;o.assignedParking=d.assignedParking,d.assignedParking=i}}else{const o=ye.find(c=>c.id===s.carId),d=ye.find(c=>c.id===r.carId),i=s.pid==="empty"?null:s.isD?o.driver:o.members[s.idx],l=r.pid==="empty"?null:r.isD?d.driver:d.members[r.idx];s.isD?o.driver=l:o.id!=="excluded-car"?o.members[s.idx]=l:(o.members=o.members.filter(c=>c&&c.id!==(i==null?void 0:i.id)),l&&o.members.push(l)),r.isD?d.driver=i:d.id!=="excluded-car"?d.members[r.idx]=i:(d.members=d.members.filter(c=>c&&c.id!==(l==null?void 0:l.id)),i&&d.members.push(i)),[o,d].forEach(c=>{if(c.id!=="excluded-car")for(c.members=c.members.filter(u=>u);c.members.length<c.capacity;)c.members.push(null);else c.members=c.members.filter(u=>u)})}fr(),_s()}function _s(){const e=document.getElementById("text-output");if(!e)return;if(ye.length===0){e.value="";return}const t=ze.groundName?`@${ze.groundName}`:"";let n=[`${pt.date} ${pt.name}${t}
`];pt.timeline&&n.push(pt.timeline+`
`);const a=o=>`${o.name.replace(/の車|家の車/g,"カー")} (${o.driver?o.driver.name:"未定"}, ${o.members.filter(d=>d).map(d=>(d.type==="選手"?"★":"")+d.name).join(", ")}${o.hasLuggage?", 荷物":""})`;n.push(`◆${ze.designated.name}
${ze.designated.memo}`),ye.filter(o=>o.assignedParking==="designated").forEach(o=>n.push("・"+a(o)));const s=ye.filter(o=>o.assignedParking==="other");s.length>0&&(n.push(`
◆${ze.other.name}
${ze.other.memo}`),s.forEach(o=>n.push("・"+a(o))));const r=ye.find(o=>o.id==="excluded-car");r&&r.members.length>0&&(n.push(`
◆別便`),r.members.filter(o=>o).forEach(o=>n.push("・"+(o.type==="選手"?"★":"")+o.name))),pt.notes&&n.push(`
◆その他
`+pt.notes),e.value=n.join(`
`)}function hm(){const e=document.getElementById("text-output");e&&(navigator.clipboard.writeText(e.value),Ot("コピーしました","success"))}function ym(){const e=document.getElementById("toggle-details-button"),t=e.textContent==="すべて開く";Ht.querySelectorAll("details").forEach(n=>n.open=t),e.textContent=t?"すべて閉じる":"すべて開く"}function Ed(){var e,t,n,a,s,r,o,d,i,l;return pt={date:((e=document.getElementById("event-date"))==null?void 0:e.value)||"",name:((t=document.getElementById("event-name"))==null?void 0:t.value)||"",timeline:((n=document.getElementById("event-timeline"))==null?void 0:n.value)||"",notes:((a=document.getElementById("event-notes"))==null?void 0:a.value)||""},ze={groundName:((s=document.getElementById("ground-name"))==null?void 0:s.value)||"",designated:{name:((r=document.getElementById("parking-designated-name"))==null?void 0:r.value)||"指定駐車場",limit:parseInt((o=document.getElementById("parking-designated-limit"))==null?void 0:o.value)||999,memo:((d=document.getElementById("parking-designated-memo"))==null?void 0:d.value)||""},other:{name:((i=document.getElementById("parking-other-name"))==null?void 0:i.value)||"指定以外",memo:((l=document.getElementById("parking-other-memo"))==null?void 0:l.value)||""}},{selectedParticipantIds:Array.from(Vn),selectedCarIds:Array.from(zn),selectedDrivers:Array.from(_n.entries()),selectedLuggage:Array.from(Hn),excludedParticipantIds:Array.from(tn),participantData:Array.from(sn.entries()),currentAssignments:ye,parkingInfo:ze,eventInfo:pt}}function _d(e){var t,n,a,s,r;Vn=new Set(e.selectedParticipantIds||[]),zn=new Set(e.selectedCarIds||[]),_n=new Map(e.selectedDrivers||[]),Hn=new Set(e.selectedLuggage||[]),tn=new Set(e.excludedParticipantIds||[]),sn=new Map(e.participantData||[]),ze=e.parkingInfo||{groundName:"",designated:{name:"",limit:0,memo:""},other:{name:"",memo:""}},pt=e.eventInfo||{date:"",name:"",timeline:"",notes:""},document.getElementById("event-date")&&(document.getElementById("event-date").value=pt.date||""),document.getElementById("event-name")&&(document.getElementById("event-name").value=pt.name||""),document.getElementById("event-timeline")&&(document.getElementById("event-timeline").value=pt.timeline||""),document.getElementById("event-notes")&&(document.getElementById("event-notes").value=pt.notes||""),document.getElementById("ground-name")&&(document.getElementById("ground-name").value=ze.groundName||""),document.getElementById("parking-designated-name")&&(document.getElementById("parking-designated-name").value=((t=ze.designated)==null?void 0:t.name)||""),document.getElementById("parking-designated-limit")&&(document.getElementById("parking-designated-limit").value=((n=ze.designated)==null?void 0:n.limit)||""),document.getElementById("parking-designated-memo")&&(document.getElementById("parking-designated-memo").value=((a=ze.designated)==null?void 0:a.memo)||""),document.getElementById("parking-other-name")&&(document.getElementById("parking-other-name").value=((s=ze.other)==null?void 0:s.name)||""),document.getElementById("parking-other-memo")&&(document.getElementById("parking-other-memo").value=((r=ze.other)==null?void 0:r.memo)||""),ye=e.currentAssignments||[],fr(),_s()}function xm(){const e=new Blob([JSON.stringify(Ed(),null,2)],{type:"application/json"}),t=document.createElement("a");t.href=URL.createObjectURL(e),t.download="state.json",t.click()}function vm(e){const t=e.target.files[0];if(!t)return;const n=new FileReader;n.onload=a=>{_d(JSON.parse(a.target.result)),pr(),gr(),Es()},n.readAsText(t)}async function wm(){const e=document.getElementById("saved-state-select"),t=e.value;let n=`${document.getElementById("event-date").value}_${document.getElementById("event-name").value}`,a=!1,s=null;if(t){const r=e.options[e.selectedIndex];confirm(`現在「${r.text}」が選択されています。
このデータに上書き保存しますか？
（「キャンセル」を選ぶと新規保存になります）`)&&(a=!0,n=r.text,s=t)}if(!a){const r=prompt("保存名",n);if(!r)return;n=r}try{a&&s&&await me.deleteState(s),await me.saveState(Ed(),n),await Lo();const r=document.getElementById("saved-state-select");for(let o=0;o<r.options.length;o++)if(r.options[o].text===n){r.selectedIndex=o;break}Ot(a?"上書き保存しました":"保存しました","success")}catch{Ot("保存に失敗しました","error")}}async function Em(){const e=document.getElementById("saved-state-select").value;if(!e)return;const t=await me.getState(e);t&&(_d(t.state),pr(),gr(),Es(),Ot("読込完了","success"))}async function _m(){const e=document.getElementById("saved-state-select").value;e&&(await me.deleteState(e),await Lo(),Ot("削除完了","success"))}async function Lo(){const e=await me.getAllSavedStates(),t=document.getElementById("saved-state-select");t&&(t.innerHTML='<option value="">作業一覧...</option>'+e.map(n=>`<option value="${n.id}">${n.name}</option>`).join(""))}async function $m(){const e=document.getElementById("saved-parking-select"),t=e.value;let n=document.getElementById("ground-name").value||"新規駐車場",a=!1,s=null;if(t){const o=e.options[e.selectedIndex];confirm(`現在「${o.text}」が選択されています。
このデータに上書き保存しますか？
（「キャンセル」を選ぶと新規保存になります）`)&&(a=!0,n=o.text,s=t)}if(!a){const o=prompt("駐車場保存名",n);if(!o)return;n=o}const r={groundName:document.getElementById("ground-name").value,designated:{name:document.getElementById("parking-designated-name").value,limit:parseInt(document.getElementById("parking-designated-limit").value),memo:document.getElementById("parking-designated-memo").value},other:{name:document.getElementById("parking-other-name").value,memo:document.getElementById("parking-other-memo").value}};try{a&&s&&await me.deleteParking(s),await me.saveParking(r,n),await Bo();const o=document.getElementById("saved-parking-select");for(let d=0;d<o.options.length;d++)if(o.options[d].text===n){o.selectedIndex=d;break}Ot(a?"駐車場を上書き保存しました":"駐車場を保存しました","success")}catch{Ot("保存に失敗しました","error")}}async function Im(){const e=document.getElementById("saved-parking-select").value;if(!e)return;const t=await me.getParking(e);t&&(document.getElementById("ground-name").value=t.parking.groundName,document.getElementById("parking-designated-name").value=t.parking.designated.name,document.getElementById("parking-designated-limit").value=t.parking.designated.limit,document.getElementById("parking-designated-memo").value=t.parking.designated.memo,document.getElementById("parking-other-name").value=t.parking.other.name,document.getElementById("parking-other-memo").value=t.parking.other.memo,Ot("駐車場読込完了","success"))}async function Sm(){const e=document.getElementById("saved-parking-select").value;e&&(await me.deleteParking(e),await Bo(),Ot("駐車場削除完了","success"))}async function Bo(){const e=await me.getAllSavedParking(),t=document.getElementById("saved-parking-select");t&&(t.innerHTML='<option value="">駐車場一覧...</option>'+e.map(n=>`<option value="${n.id}">${n.name}</option>`).join(""))}async function km(){confirm("全データをリセットしますか？")&&(await me.clearDatabase(),location.reload())}window.clearCurrentInputs=function(){if(!confirm(`現在の入力内容（イベント情報、選択メンバー、車、駐車場、配車結果など）をすべてクリアして、初期状態に戻しますか？
（※データベースに保存されているマスタデータや過去の保存データは削除されません）`))return;const e=document.getElementById("event-date");e&&(e.value="");const t=document.getElementById("event-name");t&&(t.value="");const n=document.getElementById("event-timeline");n&&(n.value="");const a=document.getElementById("event-remarks");a&&(a.value="");const s=document.getElementById("ground-name");s&&(s.value="");const r=document.getElementById("parking-name");r&&(r.value="");const o=document.getElementById("parking-limit");o&&(o.value="99");const d=document.getElementById("parking-remarks");d&&(d.value="");const i=document.getElementById("other-parking-name");i&&(i.value="");const l=document.getElementById("other-parking-remarks");l&&(l.value=""),Vn.clear(),zn.clear(),_n.clear(),Hn.clear(),tn.clear(),sn.clear(),wd(),ye=[],pr(),gr(),Es(),fr(),_s(),window.att_swapSelectedMember=null,window.att_swapSelectedCar=null,Ot("画面の入力をクリアしました。","success")};function Ot(e,t="info"){const n=document.getElementById("dispatch-message");let a="bg-blue-100 text-blue-700 border-blue-200";t==="error"?a="bg-red-100 text-red-700 border-red-200":t==="success"?a="bg-green-100 text-green-700 border-green-200":t==="warning"&&(a="bg-yellow-100 text-yellow-800 border-yellow-200"),n.className=`p-4 h-full border rounded-lg ${a}`,document.getElementById("dispatch-message-text").innerHTML=e,n.classList.remove("hidden"),Br&&clearTimeout(Br),t!=="warning"&&(Br=setTimeout(Ao,5e3))}function Ao(){document.getElementById("dispatch-message").classList.add("hidden")}function Lm(){if(!ye||ye.length===0)return!1;for(const t of ye){if(t.id==="excluded-car")continue;if((t.driver?1:0)+t.members.filter(a=>a!==null).length>t.baseCapacity)return!0}const e=ye.find(t=>t.id==="excluded-car");return e?e.members.some(t=>t&&!tn.has(t.id)):!1}function wi(){if(Lm())Ot("定員オーバーです。車の台数が足りないか、定員を超過している車があります。","warning");else{const e=document.getElementById("dispatch-message"),t=document.getElementById("dispatch-message-text");e&&!e.classList.contains("hidden")&&t&&t.innerHTML.includes("定員オーバー")&&Ao()}}function Bm(){var t,n,a,s,r,o,d;const e=document.querySelector("#view-master h2");if(e&&!document.getElementById("btn-back-to-dispatch-master")){const i=document.createElement("button");i.id="btn-back-to-dispatch-master",i.className="bg-blue-50 text-blue-600 border border-blue-200 hover:bg-blue-100 px-4 py-2 rounded shadow font-bold text-sm mb-4 flex items-center w-fit",i.innerHTML='<span class="mr-1">◀</span> 配車調整に戻る',i.addEventListener("click",()=>{var l;return(l=document.getElementById("nav-dispatch"))==null?void 0:l.click()}),e.parentElement.insertBefore(i,e)}(t=document.getElementById("add-family-button"))==null||t.addEventListener("click",Tm),Xt==null||Xt.addEventListener("click",Cm),Xt==null||Xt.addEventListener("input",Nm),Xt==null||Xt.addEventListener("change",Dm),(n=document.getElementById("add-car-button"))==null||n.addEventListener("click",Mm),bn==null||bn.addEventListener("click",Pm),bn==null||bn.addEventListener("input",Rm),(a=document.getElementById("add-parking-button-master"))==null||a.addEventListener("click",Om),Tn==null||Tn.addEventListener("click",Fm),Tn==null||Tn.addEventListener("input",Hm),(s=document.getElementById("export-master-button"))==null||s.addEventListener("click",qm),(r=document.getElementById("import-master-input"))==null||r.addEventListener("change",jm),(o=document.getElementById("master-message-close"))==null||o.addEventListener("click",$d),(d=document.getElementById("save-master-db-button"))==null||d.addEventListener("click",Am)}async function Am(){const e=document.getElementById("save-master-db-button");try{e.textContent="保存中...",await me.syncAllMaster(),no("マスターデータをサーバーに保存しました","success"),Tt=await me.getAllSavedParking()||[],ms()}catch(t){no("保存に失敗しました: "+t.message,"error")}finally{e.textContent="マスターデータを保存 (更新)"}}function na(){Xt&&(Xt.innerHTML="",De.sort((e,t)=>(e.order??99)-(t.order??99)).forEach((e,t)=>{const n=e.members.map(a=>`<div class="p-2 border rounded bg-gray-50 member-grid"><input data-id="${a.id}" data-f="name" value="${a.name}" class="col-span-3 md:col-span-1 p-1 border"><select data-id="${a.id}" data-f="type" class="col-span-2 md:col-span-1 p-1 border"><option ${a.type==="選手"?"selected":""}>選手</option><option ${a.type==="保護者"?"selected":""}>保護者</option><option ${a.type==="兄弟"?"selected":""}>兄弟</option><option ${a.type==="その他"?"selected":""}>その他</option></select><input data-id="${a.id}" data-f="data.grade" value="${a.data.grade||""}" placeholder="学年" class="col-span-1 border"><input data-id="${a.id}" data-f="data.school" value="${a.data.school||""}" placeholder="学校" class="col-span-2 md:col-span-1 border"><input data-id="${a.id}" data-f="data.other" value="${a.data.other||""}" placeholder="他" class="col-span-2 md:col-span-1 border"><input data-id="${a.id}" data-f="data.memo" value="${a.data.memo||""}" placeholder="備考" class="col-span-2 md:col-span-1 border"><div class="col-span-3 md:col-span-1 flex items-center justify-between"><label class="text-xs"><input type="checkbox" data-id="${a.id}" data-f="isFlagTarget" ${a.isFlagTarget?"checked":""}>同乗優先</label><button data-action="del-m" data-id="${a.id}" class="bg-red-500 text-white px-2 py-1 rounded text-xs">削</button></div></div>`).join("");Xt.innerHTML+=`<div class="bg-white border rounded shadow" data-fname="${e.familyName}"><div class="family-header"><input data-action="ren-f" value="${e.familyName}" class="font-bold border p-1"><div class="space-x-2"><button data-action="up" class="bg-gray-400 text-white px-2 rounded text-xs">▲</button><button data-action="down" class="bg-gray-400 text-white px-2 rounded text-xs">▼</button><button data-action="del-f" class="bg-red-500 text-white px-2 py-1 rounded text-xs">家族削除</button></div></div><div class="p-3 space-y-2">${n}</div><button data-action="add-m" class="ml-3 mb-3 bg-blue-500 text-white px-2 py-1 rounded text-xs">＋メンバー</button></div>`}))}function Tm(){const e=prompt("家族名");e&&(me.addFamily({familyName:e,order:99,members:[{id:"p"+Date.now(),name:"新規",type:"選手",isFlagTarget:!0,data:{}}]}),na())}async function Cm(e){const t=e.target,n=t.dataset.action,a=t.closest("[data-fname]");if(!a)return;const s=a.dataset.fname;if(n==="del-f"&&confirm("削除?")&&(me.deleteFamily(s),na()),n==="add-m"){const r=await me.getFamily(s);r.members.push({id:"p"+Date.now(),name:"新規",type:"保護者",isFlagTarget:!1,data:{}}),me.updateFamily(r),na()}if(n==="del-m"){const r=await me.getFamily(s);r.members=r.members.filter(o=>o.id!==t.dataset.id),me.updateFamily(r),na()}if(n==="up"||n==="down"){De.sort((d,i)=>(d.order??99)-(i.order??99)),De.forEach((d,i)=>{d.order=i});const r=De.findIndex(d=>d.familyName===s),o=n==="up"?r-1:r+1;if(o>=0&&o<De.length){const d=De[r].order;De[r].order=De[o].order,De[o].order=d,na()}}}function Dm(e){const t=e.target,n=t.closest("[data-fname]");if(!n)return;const a=n.dataset.fname;if(t.dataset.action==="ren-f"){const s=t.value.trim();if(s&&s!==a){if(De.find(d=>d.familyName===s)){alert(`家族名「${s}」は既に存在します。別の名前を入力してください。`),t.value=a;return}const o=De.find(d=>d.familyName===a);if(o){o.familyName=s,n.dataset.fname=s;let d=!1;Me.forEach(i=>{i.familyName===a&&(i.familyName=s,d=!0)}),d&&Pa()}}else s||(t.value=a)}}async function Nm(e){const t=e.target;if(t.dataset.action==="ren-f")return;const n=t.dataset.id,a=t.dataset.f,s=t.closest("[data-fname]").dataset.fname;if(!n||!a)return;const r=await me.getFamily(s),o=r.members.find(i=>i.id===n),d=t.type==="checkbox"?t.checked:t.value;a.startsWith("data.")?o.data[a.split(".")[1]]=d:o[a]=d,me.updateFamily(r)}function Pa(){bn&&(bn.innerHTML="",Me.sort((e,t)=>(e.order??99)-(t.order??99)).forEach(e=>{bn.innerHTML+=`<div class="p-3 border rounded bg-gray-50 flex flex-wrap gap-2 items-center" data-cid="${e.id}"><button data-act="up" class="bg-gray-400 text-white px-2 py-1 text-xs">▲</button><button data-act="down" class="bg-gray-400 text-white px-2 py-1 text-xs">▼</button><input data-f="name" value="${e.name}" class="p-1 border text-sm w-32"><input data-f="familyName" value="${e.familyName}" class="p-1 border text-sm w-32"><input type="number" data-f="baseCapacity" value="${e.baseCapacity}" class="p-1 border text-sm w-16"><button data-act="del" class="bg-red-500 text-white px-2 py-1 rounded text-xs">削</button></div>`}))}function Mm(){me.addCar({id:"c"+Date.now(),name:"新規車",familyName:"",baseCapacity:5,order:99}),Pa()}function Pm(e){const t=e.target,n=t.dataset.act,a=t.closest("[data-cid]");if(!a)return;const s=a.dataset.cid;if(n==="del"&&(me.deleteCar(s),Pa()),n==="up"||n==="down"){Me.sort((d,i)=>(d.order??99)-(i.order??99)),Me.forEach((d,i)=>{d.order=i});const r=Me.findIndex(d=>d.id===s),o=n==="up"?r-1:r+1;if(o>=0&&o<Me.length){const d=Me[r].order;Me[r].order=Me[o].order,Me[o].order=d,Pa()}}}async function Rm(e){const t=e.target,n=t.dataset.f,a=t.closest("[data-cid]").dataset.cid;if(!n)return;const s=await me.getCar(a);s[n]=t.type==="number"?parseInt(t.value):t.value,me.updateCar(s)}function br(){Tn.innerHTML="",Tt.forEach(e=>{Tn.innerHTML+=`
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
        </div>`})}function Om(){me.addParkingMaster({groundName:"",designated:{name:"",limit:0,memo:""},other:{name:"",memo:""}},"新規P"),br()}function Fm(e){e.target.dataset.act==="del"&&(me.deleteParkingMaster(e.target.closest("[data-pid]").dataset.pid),br())}function Hm(e){const t=e.target,n=t.dataset.f,a=t.closest("[data-pid]").dataset.pid;if(!n)return;const s=Tt.find(o=>o.id===a),r=t.type==="number"?parseInt(t.value):t.value;if(n==="name")s.name=r;else{const o=n.split(".");o.length===2?s[o[0]][o[1]]=r:s[o[0]][o[1]][o[2]]=r}me.updateParkingMaster(s)}async function qm(){const e={families:De,cars:Me,parking:await me.getAllSavedParking()},t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(e)],{type:"application/json"})),t.download="master.json",t.click()}function jm(e){const t=e.target.files[0];if(!t)return;const n=new FileReader;n.onload=a=>{const s=JSON.parse(a.target.result);if(me.bulkAddFamilies(s.families),me.bulkAddCars(s.cars),s.parking){Tt.forEach(r=>as.add(r.id)),Tt=[];for(let r of s.parking)Tt.push({id:r.id||"p"+Date.now()+Math.floor(Math.random()*1e3),name:r.name,timestamp:r.timestamp||Date.now(),parking:r.parking,isNew:!0})}na(),Pa(),br(),no("読込完了 (※まだ保存されていません。保存ボタンを押してください)","info")},n.readAsText(t)}function no(e,t="info"){const n=document.getElementById("master-message");n.className=`p-4 mb-4 border rounded-lg ${t==="error"?"bg-red-100 text-red-700":t==="success"?"bg-green-100 text-green-700":"bg-blue-100 text-blue-700"}`,document.getElementById("master-message-text").innerHTML=e,n.classList.remove("hidden"),Ar&&clearTimeout(Ar),Ar=setTimeout($d,5e3)}function $d(){document.getElementById("master-message").classList.add("hidden")}let $n={type:"",add:[],update:[],delete:[]};function Id(e,t,n,a,s,r=""){$n={type:e,add:t,update:n,delete:a},document.getElementById("csv-confirm-title").textContent=s,document.getElementById("csv-add-count").textContent=t.length,document.getElementById("csv-update-count").textContent=n.length,document.getElementById("csv-delete-count").textContent=a.length;const o=document.getElementById("csv-confirm-warning");r?(o.innerHTML=r,o.classList.remove("hidden")):o.classList.add("hidden"),document.getElementById("tab-csv-add").onclick=()=>ya("add"),document.getElementById("tab-csv-update").onclick=()=>ya("update"),document.getElementById("tab-csv-delete").onclick=()=>ya("delete"),t.length>0?ya("add"):n.length>0?ya("update"):ya("delete"),document.getElementById("csv-confirm-modal").classList.remove("hidden")}function nr(){document.getElementById("csv-confirm-modal").classList.add("hidden");const e=document.getElementById("input-import-users-csv");e&&(e.value="");const t=document.getElementById("input-import-events-csv");t&&(t.value="")}function ya(e){["add","update","delete"].forEach(n=>{const a=document.getElementById(`tab-csv-${n}`);n===e?(a.classList.add("text-blue-600","border-blue-600"),a.classList.remove("text-gray-500","border-transparent")):(a.classList.remove("text-blue-600","border-blue-600"),a.classList.add("text-gray-500","border-transparent"))}),Um(e)}function Um(e){const t=document.getElementById("csv-confirm-content"),n=$n[e];if(!n||n.length===0){t.innerHTML='<p class="text-gray-500 p-4">対象のデータはありません。</p>';return}let a="";if($n.type==="users"){const s=e==="add",r=e==="update";a+=`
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
        </div>`}else $n.type==="events"&&(a+=`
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
        </div>`);t.innerHTML=a}function Sd(e){const t=[];let n=[],a="",s=!1;for(let r=0;r<e.length;r++){const o=e[r];s?o==='"'?r+1<e.length&&e[r+1]==='"'?(a+='"',r++):s=!1:a+=o:o==='"'?s=!0:o===","?(n.push(a),a=""):o===`
`||o==="\r"?(n.push(a),t.push(n),n=[],a="",o==="\r"&&r+1<e.length&&e[r+1]===`
`&&r++):a+=o}return(a||n.length>0)&&(n.push(a),t.push(n)),t}function To(e){if(e==null)return"";const t=String(e);return t.includes(",")||t.includes('"')||t.includes(`
`)||t.includes("\r")?'"'+t.replace(/"/g,'""')+'"':t}async function Gm(){ee("メンバー情報をエクスポート中...");try{const{data:e}=await C.from("app_users").select("*").order("created_at",{ascending:!1}),{data:t}=await C.from("user_groups").select("*"),{data:n}=await C.from("groups").select("*"),{data:a}=await C.from("user_attributes").select("*"),s=new Map(n.map(f=>[f.id,f.name])),r=new Map(a.map(f=>[f.id,f.name])),o=new Map(t.map(f=>[f.user_email,f.group_id]));let d=window.adminDelegations;if(!d){const{data:f}=await C.from("master_data").select("*").eq("key","ATTENDANCE_DELEGATIONS").single();d=f&&f.data?f.data:{},window.adminDelegations=d}const l=[["メールアドレス","氏名","役割","所属グループ名","ユーザー属性名","配車利用可(1/0)","成績利用可(1/0)","出欠利用可(1/0)","シミュレータ利用可(1/0)","Info利用可(1/0)","Info編集可(1/0)","代行入力先(カンマ区切りメールアドレス)","代行専用(1/0)","初期パスワード","削除(1/0)"]];e.forEach(f=>{const b=f.role==="admin"?"管理者":f.role==="leader"?"リーダー":"一般ユーザー",y=o.get(f.email),g=y&&s.get(y)||"",m=f.attribute_id&&r.get(f.attribute_id)||"",h=d[f.email]?d[f.email].join(","):"",v=f.email.endsWith("@local.dummy");l.push([f.email,f.name||"",b,g,m,f.can_use_dispatch!==!1?"1":"0",f.can_use_dashboard!==!1?"1":"0",f.can_use_attendance!==!1?"1":"0",f.can_use_simulator!==!1?"1":"0",f.can_use_info!==!1?"1":"0",f.can_edit_info===!0||f.role==="admin"||f.role==="leader"&&f.can_edit_info!==!1?"1":"0",h,v?"1":"0","","0"])});const c=l.map(f=>f.map(To).join(",")).join(`
`),u=new Blob([new Uint8Array([239,187,191]),c],{type:"text/csv;charset=utf-8;"}),p=document.createElement("a");p.href=URL.createObjectURL(u),p.download=`members_${new Date().toISOString().split("T")[0]}.csv`,p.click()}catch(e){console.error(e),alert("エクスポートに失敗しました: "+e.message)}finally{Q()}}async function Vm(e){const t=e.target.files[0];if(!t)return;ee("CSVファイルを解析中...");const n=new FileReader;n.onload=async a=>{try{const s=a.target.result,r=Sd(s);if(r.length<2){alert("有効なデータがありません。"),Q();return}const o=r[0].map(L=>L.trim()),d=o.indexOf("メールアドレス"),i=o.indexOf("氏名"),l=o.indexOf("役割"),c=o.indexOf("所属グループ名"),u=o.indexOf("ユーザー属性名"),p=o.findIndex(L=>L.includes("配車")),f=o.findIndex(L=>L.includes("成績")),b=o.findIndex(L=>L.includes("出欠")),y=o.findIndex(L=>L.includes("シミュレータ")),g=o.findIndex(L=>(L.includes("Info")||L.includes("インフォ"))&&!L.includes("編集")),m=o.findIndex(L=>(L.includes("Info")||L.includes("インフォ"))&&L.includes("編集")),h=o.findIndex(L=>L.includes("代行入力先")),v=o.findIndex(L=>L.includes("代行専用")),E=o.findIndex(L=>L.includes("初期パスワード")),k=o.findIndex(L=>L.includes("削除"));if(d===-1||i===-1){alert("「メールアドレス」および「氏名」列は必須です。"),Q();return}const{data:$}=await C.from("app_users").select("*"),{data:_}=await C.from("user_groups").select("*"),{data:S}=await C.from("groups").select("*"),{data:x}=await C.from("user_attributes").select("*");let I=window.adminDelegations;if(!I){const{data:L}=await C.from("master_data").select("*").eq("key","ATTENDANCE_DELEGATIONS").single();I=L&&L.data?L.data:{},window.adminDelegations=I}const w=new Map(S.map(L=>[L.name,L.id])),B=new Map(x.map(L=>[L.name,L.id])),N=new Map($.map(L=>[L.email,L])),D=new Map(_.map(L=>[L.user_email,L.group_id])),P=[],F=[],T=[];for(let L=1;L<r.length;L++){const R=r[L];if(R.length<2)continue;const M=(R[i]||"").trim();if(!M)continue;let q=(R[d]||"").trim();const V=v!==-1?R[v]==="1"||R[v]==="true"||R[v]==="代行専用":!1,U=q.endsWith("@local.dummy"),K=V||U;if(q)K&&!U&&(q.includes("@")?q=q.split("@")[0]+"@local.dummy":q=q+"@local.dummy");else if(K)q=`dummy_${Date.now()}_${L}@local.dummy`;else continue;q=ur(q);const A=(R[l]||"").trim();let j="user";A==="管理者"||A==="admin"?j="admin":(A==="リーダー"||A==="leader")&&(j="leader");const W=c!==-1?(R[c]||"").trim():"",de=W&&w.get(W)||null,re=u!==-1?(R[u]||"").trim():"",le=re&&B.get(re)||null,ce=p!==-1?!(R[p]==="0"||R[p]==="false"):!0,be=f!==-1?!(R[f]==="0"||R[f]==="false"):!0,oe=b!==-1?!(R[b]==="0"||R[b]==="false"):!0,Ge=y!==-1?!(R[y]==="0"||R[y]==="false"):!0,$e=g!==-1?!(R[g]==="0"||R[g]==="false"):!0,ht=m!==-1?R[m]==="1"||R[m]==="true"||R[m]==="可":j==="admin"||j==="leader"&&!0,ct=k!==-1?R[k]==="1"||R[k]==="削除":!1;let at=null;h!==-1&&(at=(R[h]||"").split(",").map(Ve=>Ve.trim()).filter(Boolean));let yt="",st=null;if(!K){const je=E!==-1?(R[E]||"").trim():"";if(N.has(q))je.length>=6&&(st=je);else if(je.length>=6)yt=je;else{const Ve="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";let te="pw-";for(let Y=0;Y<6;Y++)te+=Ve.charAt(Math.floor(Math.random()*Ve.length));yt=te}}const Qe={email:q,name:M,role:j,group_id:de,group_name:W,attribute_id:le,attribute_name:re,can_use_dispatch:ce,can_use_dashboard:be,can_use_attendance:oe,can_use_simulator:Ge,can_use_info:$e,can_edit_info:ht,delegations:at,is_dummy:K,initial_password:st!==null?st:yt},Te=N.get(q);if(Te)if(ct)T.push(Qe);else{const je=D.get(q)!==de,Ve=Te.role!==j,te=Te.name!==M,Y=Te.attribute_id!==le,we=Te.can_use_dispatch!==!1!==ce,O=Te.can_use_dashboard!==!1!==be,G=Te.can_use_attendance!==!1!==oe,Ce=Te.can_use_simulator!==!1!==Ge,Le=Te.can_use_info!==!1!==$e,_t=Te.can_edit_info===!0!==ht;let rt=!1;if(at!==null){const $t=I[q]||[],He=[...at].sort().join(","),Ne=[...$t].sort().join(",");He!==Ne&&(rt=!0)}let Kn=!1;st!==null&&(Kn=!0),(je||Ve||te||Y||we||O||G||Ce||Le||_t||rt||Kn)&&F.push(Qe)}else ct||(Qe.delegations===null&&(Qe.delegations=[]),P.push(Qe))}Q(),Id("users",P,F,T,"メンバーCSVインポート確認")}catch(s){console.error(s),alert("CSVの解析に失敗しました: "+s.message),Q()}},n.readAsText(t)}async function zm(){$n.type==="users"?await Wm():$n.type==="events"&&typeof window.executeEventsImport=="function"&&await window.executeEventsImport()}async function Wm(){ee("インポートデータを保存中...");try{const{add:e,update:t,delete:n}=$n;let a=window.adminDelegations;if(!a){const{data:i}=await C.from("master_data").select("*").eq("key","ATTENDANCE_DELEGATIONS").single();a=i&&i.data?i.data:{},window.adminDelegations=a}if(n.length>0){const i=n.map(c=>c.email),{error:l}=await C.from("app_users").delete().in("email",i);if(l)throw l;i.forEach(c=>{delete window.adminDelegations[c]}),Object.keys(window.adminDelegations).forEach(c=>{window.adminDelegations[c]=(window.adminDelegations[c]||[]).filter(u=>!i.includes(u))}),await xe("IMPORT_USERS_DELETE",`${n.length}件のユーザーをインポートで削除しました`)}if(e.length>0){const i=[];for(let p of e)if(!p.is_dummy)try{const f=window.supabase.createClient(Na,Zs,{auth:{persistSession:!1,autoRefreshToken:!1}}),{error:b}=await f.auth.signUp({email:p.email,password:p.initial_password});if(b)throw new Error(`Auth作成失敗: ${b.message}`)}catch(f){console.error(`Sign up error for ${p.email}:`,f),i.push(`${p.email}: ${f.message}`)}if(i.length>0&&!confirm(`一部のアカウント払い出し（Auth）に失敗しました。データベース登録を続行しますか？

エラー内容:
${i.join(`
`)}`))throw new Error("インポート処理を中断しました。");const l=e.map(p=>({email:p.email,name:p.name,role:p.role,attribute_id:p.attribute_id,can_use_dispatch:p.can_use_dispatch,can_use_dashboard:p.can_use_dashboard,can_use_attendance:p.can_use_attendance,can_use_simulator:p.can_use_simulator,can_use_info:p.can_use_info,can_edit_info:p.can_edit_info}));let{error:c}=await C.from("app_users").insert(l);if(c&&c.message&&c.message.includes("can_edit_info")){const p=l.map(b=>{const y={...b};return delete y.can_edit_info,y});c=(await C.from("app_users").insert(p)).error}if(c)throw c;const u=e.filter(p=>p.group_id).map(p=>({user_email:p.email,group_id:p.group_id}));if(u.length>0){const{error:p}=await C.from("user_groups").insert(u);if(p)throw p}e.forEach(p=>{p.delegations&&(window.adminDelegations[p.email]=p.delegations)}),await xe("IMPORT_USERS_ADD",`${e.length}件のユーザーをインポートで追加しました`)}if(t.length>0){const i=[];for(let l of t){if(l.initial_password)try{const{error:f}=await C.rpc("admin_update_user_password",{user_email:l.email,new_password:l.initial_password});if(f)throw f;await xe("ADMIN_CHANGE_PASSWORD",`ユーザー「${l.email}」のパスワードをインポートで変更しました`)}catch(f){console.error(`Failed to update password for ${l.email}:`,f),i.push(`${l.email}: ${f.message}`)}const c={name:l.name,role:l.role,attribute_id:l.attribute_id,can_use_dispatch:l.can_use_dispatch,can_use_dashboard:l.can_use_dashboard,can_use_attendance:l.can_use_attendance,can_use_simulator:l.can_use_simulator,can_use_info:l.can_use_info,can_edit_info:l.can_edit_info};let{error:u}=await C.from("app_users").update(c).eq("email",l.email);if(u&&u.message&&u.message.includes("can_edit_info")){const f={...c};delete f.can_edit_info,u=(await C.from("app_users").update(f).eq("email",l.email)).error}if(u)throw u;const{data:p}=await C.from("user_groups").select("*").eq("user_email",l.email);if(l.group_id)if(p&&p.length>0){const{error:f}=await C.from("user_groups").update({group_id:l.group_id}).eq("user_email",l.email);if(f)throw f}else{const{error:f}=await C.from("user_groups").insert([{user_email:l.email,group_id:l.group_id}]);if(f)throw f}else if(p&&p.length>0){const{error:f}=await C.from("user_groups").delete().eq("user_email",l.email);if(f)throw f}l.delegations!==null&&(window.adminDelegations[l.email]=l.delegations)}i.length>0&&alert(`一部のパスワード更新に失敗しました。詳細は開発者コンソールを確認してください。

失敗したユーザー:
${i.join(`
`)}`),await xe("IMPORT_USERS_UPDATE",`${t.length}件のユーザーをインポートで更新しました`)}const{error:s}=await C.from("master_data").upsert({key:"ATTENDANCE_DELEGATIONS",data:window.adminDelegations});if(s)throw s;let r="インポートが完了しました。";const o=e.filter(i=>!i.is_dummy),d=t.filter(i=>i.initial_password);(o.length>0||d.length>0)&&(r+=`

【アカウントのログイン情報・変更内容】`,o.length>0&&(r+=`
[新規アカウントの仮パスワード]`,o.forEach(i=>{r+=`
氏名: ${i.name}
ログインID: ${ca(i.email)}
仮パスワード: ${i.initial_password}
------------------------`})),d.length>0&&(r+=`
[更新アカウントの新パスワード]`,d.forEach(i=>{r+=`
氏名: ${i.name}
ログインID: ${ca(i.email)}
新パスワード: ${i.initial_password}
------------------------`})),r+=`

※上記情報をコピーし、対象のユーザーへお伝えください。`),alert(r),nr(),await Se()}catch(e){console.error(e),alert("保存に失敗しました: "+e.message)}finally{Q()}}window.showCSVConfirmModal=Id;window.closeCSVConfirmModal=nr;window.parseCSV=Sd;window.escapeCSV=To;function Jm(){const n=[["メールアドレス","氏名","役割","所属グループ名","ユーザー属性名","配車利用可(1/0)","成績利用可(1/0)","出欠利用可(1/0)","代行入力先(カンマ区切りメールアドレス)","代行専用(1/0)","初期パスワード","削除(1/0)"],["sample_parent@example.com","山田 太郎","一般ユーザー","選手・保護者","A軍","1","1","1","sample_child1@example.com,sample_child2@example.com","0","tempPw123","0"],["sample_child1@example.com","山田 一郎","一般ユーザー","選手・保護者","A軍","1","0","1","","0","tempPw123","0"],["sample_child2@example.com","山田 二郎","一般ユーザー","選手・保護者","A軍","1","0","1","","0","tempPw123","0"],["","代行専用の子ども","一般ユーザー","選手・保護者","A軍","0","0","1","","1","","0"]].map(r=>r.map(To).join(",")).join(`
`),a=new Blob([new Uint8Array([239,187,191]),n],{type:"text/csv;charset=utf-8;"}),s=document.createElement("a");s.href=URL.createObjectURL(a),s.download="members_sample.csv",s.click()}const Km=Object.freeze(Object.defineProperty({__proto__:null,get csvImportState(){return $n},get currentUser(){return ne},get currentUserRole(){return it},forceHideLoading:It,goToUsersAdmin:vd,hideLoading:Q,logAction:xe,openChangePasswordModal:ko,showLoading:ee,supabaseClient:C,switchAuthScreen:ue,withLoading:Ke},Symbol.toStringTag,{value:"Module"}));
