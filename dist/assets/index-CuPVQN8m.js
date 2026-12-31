(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();let ta=new Date,on=[],Ft=[],Lt=[],vo=[],yr=[],fn=[],ct=[],Wn=[],Hn=[],Jo=!1,Kr=[],Kn=[],Fe=[];window.att_multiSelectMode=!1;window.att_selectedDates=new Set;window.att_selectedCategories=new Set;window.att_selectedGroups=new Set;function ja(e){let t=e.target_group_ids||[];if(t.length===0&&e.target_group_id&&(t=[e.target_group_id]),t.length===0)return{ids:[],name:"全体",color:"#e5e7eb"};const n=Ft.filter(a=>t.includes(a.id));return n.length===0?{ids:[],name:"全体",color:"#e5e7eb"}:{ids:t,name:n.map(a=>a.name).join(", "),color:n[0].color||"#e5e7eb",groups:n}}function Pi(e){return e.ids.length===0?'<span class="text-xs border border-gray-300 text-gray-800 px-2 py-0.5 rounded shadow-sm" style="background-color: #e5e7eb">全体</span>':e.groups.map(t=>`<span class="text-xs border border-gray-300 text-gray-800 px-2 py-0.5 rounded shadow-sm" style="background-color: ${t.color||"#e5e7eb"}">${t.name}</span>`).join(" ")}function Fi(e){if(!e)return"-";try{const t=new Date(e);if(isNaN(t.getTime()))return"-";const n=t.getMonth()+1,a=t.getDate(),s=String(t.getHours()).padStart(2,"0"),r=String(t.getMinutes()).padStart(2,"0");return`${n}/${a} ${s}:${r}`}catch{return"-"}}async function Jr(){try{Jo||(Ud(),Jo=!0),await ba(),Ot(),jd(),Gd()}catch(e){console.error("Attendance App Init Error:",e),typeof Bt=="function"&&Bt()}}function Ud(){var n,a,s,r,o,d,i,l,c,u,m,g,y,h,f,p,b,v,E,$,B,k,_,x,I;const e=document.getElementById("btn-logout-att");if(e&&!document.getElementById("btn-change-password-att")){const w=document.createElement("button");w.id="btn-change-password-att",w.className="text-xs md:text-sm bg-gray-500 hover:bg-gray-600 text-white px-2 py-1 md:px-3 md:py-1 rounded shadow mr-2 font-bold",w.textContent="パスワード変更",w.onclick=()=>jo(),e.parentNode.insertBefore(w,e)}(n=document.getElementById("tab-calendar"))==null||n.addEventListener("click",()=>Yo("calendar")),(a=document.getElementById("tab-list"))==null||a.addEventListener("click",()=>{Yo("list"),Dn()}),(s=document.getElementById("cal-prev-month"))==null||s.addEventListener("click",()=>{ta.setMonth(ta.getMonth()-1),Ot()}),(r=document.getElementById("cal-next-month"))==null||r.addEventListener("click",()=>{ta.setMonth(ta.getMonth()+1),Ot()}),(o=document.getElementById("cal-today"))==null||o.addEventListener("click",()=>{ta=new Date,Ot()}),(d=document.getElementById("btn-add-event"))==null||d.addEventListener("click",()=>ws()),(i=document.getElementById("btn-export-events"))==null||i.addEventListener("click",dl),(l=document.getElementById("btn-import-events"))==null||l.addEventListener("click",()=>document.getElementById("input-import-events-csv").click()),(c=document.getElementById("btn-import-ics-events"))==null||c.addEventListener("click",()=>document.getElementById("input-import-events-ics").click()),(u=document.getElementById("btn-download-events-sample"))==null||u.addEventListener("click",ul),(m=document.getElementById("input-import-events-csv"))==null||m.addEventListener("change",ll),(g=document.getElementById("input-import-events-ics"))==null||g.addEventListener("change",pl),(y=document.getElementById("btn-close-ics-modal-x"))==null||y.addEventListener("click",Yr),(h=document.getElementById("btn-close-ics-modal"))==null||h.addEventListener("click",Yr),(f=document.getElementById("btn-execute-ics-import"))==null||f.addEventListener("click",gl),(p=document.getElementById("ics-import-list"))==null||p.addEventListener("change",w=>{if(w.target&&w.target.classList.contains("ics-row-location-select")){const C=w.target,D=C.closest(".ics-row").querySelector(".ics-row-location");C.value&&C.value!=="custom"?D.value=C.value:C.value==="custom"&&(D.value="",D.focus())}});const t=document.getElementById("btn-group-manage");t&&(t.style.display="none"),(b=document.getElementById("btn-toggle-multiselect"))==null||b.addEventListener("click",function(){window.att_multiSelectMode=!window.att_multiSelectMode,window.att_multiSelectMode||window.att_selectedDates.clear(),this.classList.toggle("bg-blue-600",window.att_multiSelectMode),this.classList.toggle("text-white",window.att_multiSelectMode),this.classList.toggle("bg-blue-50",!window.att_multiSelectMode),this.classList.toggle("text-blue-600",!window.att_multiSelectMode),Ot(),window.att_updateMultiselectBar()}),(v=document.getElementById("btn-cal-filter"))==null||v.addEventListener("click",Qo),(E=document.getElementById("btn-cal-filter-clear"))==null||E.addEventListener("click",Tr),($=document.getElementById("btn-list-filter"))==null||$.addEventListener("click",Qo),(B=document.getElementById("btn-list-filter-clear"))==null||B.addEventListener("click",Tr),(k=document.getElementById("btn-close-filter-modal-x"))==null||k.addEventListener("click",Xs),(_=document.getElementById("btn-close-filter-modal"))==null||_.addEventListener("click",Xs),(x=document.getElementById("btn-apply-filter"))==null||x.addEventListener("click",Vd),(I=document.getElementById("btn-filter-clear"))==null||I.addEventListener("click",Tr)}function Yo(e){const t=document.getElementById("tab-calendar"),n=document.getElementById("tab-list");e==="calendar"?(document.getElementById("calendar-container").classList.remove("hidden"),document.getElementById("list-container").classList.add("hidden"),t.classList.replace("bg-white","bg-green-600"),t.classList.replace("text-green-600","text-white"),n.classList.replace("bg-green-600","bg-white"),n.classList.replace("text-white","text-green-600")):(document.getElementById("calendar-container").classList.add("hidden"),document.getElementById("list-container").classList.remove("hidden"),n.classList.replace("bg-white","bg-green-600"),n.classList.replace("text-green-600","text-white"),t.classList.replace("bg-green-600","bg-white"),t.classList.replace("text-white","text-green-600"))}async function ba(){ae("イベント・出欠データ読み込み中...");try{const{data:e}=await M.from("groups").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});e&&(Ft=e);const{data:t}=await M.from("event_categories").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});t&&t.length>0?Lt=t:Lt=[{id:"1",name:"練習"},{id:"2",name:"試合"},{id:"3",name:"イベント"}];const n=new Date,a=new Date(n.getFullYear(),n.getMonth()-6,1),s=new Date(n.getFullYear(),n.getMonth()+7,1),{data:r}=await M.from("events").select("*").gte("start_time",a.toISOString()).lt("start_time",s.toISOString()).order("start_time");r&&(on=r);const{data:o}=await M.from("app_users").select("email, name, attribute_id, can_use_attendance");o&&(Wn=o);const{data:d}=await M.from("user_attributes").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});d&&(Hn=d);try{const{data:c}=await M.from("event_locations").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});c&&(Kn=c)}catch(c){console.warn("event_locations table might not exist yet:",c),Kn=[]}const{data:i}=await M.from("user_groups").select("*");i&&(fn=i,re&&(vo=i.filter(c=>c.user_email===re.email)));let l=[];if(on&&on.length>0){const c=on.map(m=>m.id),{data:u}=await M.from("attendances").select("*").in("event_id",c);u&&(l=u)}ct=l,re&&(yr=l.filter(c=>c.user_email===re.email));try{const{data:c}=await M.from("master_data").select("data").eq("key","ATTENDANCE_DELEGATIONS").single();c&&c.data&&re&&(Kr=c.data[re.email]||[])}catch{Kr=[]}}catch(e){console.error("Attendance DB Error:",e)}finally{typeof Bt=="function"?Bt():Q()}}function jd(){const e=document.getElementById("filter-group");e&&(e.innerHTML='<option value="">すべてのグループ</option>'+Ft.map(t=>`<option value="${t.id}">${t.name}</option>`).join(""))}function Gd(){const e=document.getElementById("filter-category");if(!e)return;const t=e.value;e.innerHTML='<option value="">すべてのカテゴリ</option>'+Lt.map(n=>`<option value="${n.name}">${n.name}</option>`).join(""),Lt.some(n=>n.name===t)&&(e.value=t)}function Qo(){const e=document.getElementById("filter-modal-content");if(!e)return;let t="";t+='<div class="mb-5">',t+='<h4 class="text-xs font-bold text-gray-400 tracking-wider uppercase mb-2">カテゴリ（複数選択）</h4>',Lt.length===0?t+='<p class="text-xs text-gray-400">カテゴリが登録されていません</p>':(t+='<div class="grid grid-cols-2 gap-2">',Lt.forEach(a=>{const s=window.att_selectedCategories.has(a.name)?"checked":"";t+=`
                <label class="flex items-center space-x-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50 p-1.5 rounded transition">
                    <input type="checkbox" class="filter-cat-checkbox w-4 h-4 rounded text-green-600 focus:ring-green-500 border-gray-300" value="${a.name}" ${s}>
                    <span class="select-none">${a.name}</span>
                </label>
            `}),t+="</div>"),t+="</div>",t+='<div class="mb-2">',t+='<h4 class="text-xs font-bold text-gray-400 tracking-wider uppercase mb-2">対象グループ（複数選択）</h4>',t+='<div class="grid grid-cols-2 gap-2">';const n=window.att_selectedGroups.has("all")?"checked":"";t+=`
        <label class="flex items-center space-x-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50 p-1.5 rounded transition font-medium">
            <input type="checkbox" class="filter-group-checkbox w-4 h-4 rounded text-green-600 focus:ring-green-500 border-gray-300" value="all" ${n}>
            <span class="select-none font-semibold text-gray-900">全体（全員対象）</span>
        </label>
    `,Ft.length>0&&Ft.forEach(a=>{const s=window.att_selectedGroups.has(a.id)?"checked":"";t+=`
                <label class="flex items-center space-x-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50 p-1.5 rounded transition">
                    <input type="checkbox" class="filter-group-checkbox w-4 h-4 rounded text-green-600 focus:ring-green-500 border-gray-300" value="${a.id}" ${s}>
                    <span class="select-none">${a.name}</span>
                </label>
            `}),t+="</div>",t+="</div>",e.innerHTML=t,document.getElementById("filter-modal").classList.remove("hidden")}function Xs(){document.getElementById("filter-modal").classList.add("hidden")}function Vd(){const e=document.querySelectorAll(".filter-cat-checkbox"),t=document.querySelectorAll(".filter-group-checkbox");window.att_selectedCategories.clear(),e.forEach(n=>{n.checked&&window.att_selectedCategories.add(n.value)}),window.att_selectedGroups.clear(),t.forEach(n=>{n.checked&&window.att_selectedGroups.add(n.value)}),Oi(),Ot(),Dn(),Xs()}function Tr(){window.att_selectedCategories.clear(),window.att_selectedGroups.clear(),Oi(),Ot(),Dn(),Xs()}function Oi(){const e=window.att_selectedCategories.size+window.att_selectedGroups.size,t=document.getElementById("cal-filter-badge"),n=document.getElementById("btn-cal-filter-clear"),a=document.getElementById("btn-cal-filter"),s=document.getElementById("list-filter-badge"),r=document.getElementById("btn-list-filter-clear"),o=document.getElementById("btn-list-filter");e>0?(t&&(t.textContent=e,t.classList.remove("hidden")),n&&n.classList.remove("hidden"),a&&(a.classList.remove("bg-[#e6e5dd]","hover:bg-[#dcdad2]","text-slate-800"),a.classList.add("bg-green-100","hover:bg-green-200","text-green-800","border-green-300")),s&&(s.textContent=e,s.classList.remove("hidden")),r&&r.classList.remove("hidden"),o&&(o.classList.remove("bg-gray-100","hover:bg-gray-200","text-gray-800"),o.classList.add("bg-green-100","hover:bg-green-200","text-green-800","border-green-300"))):(t&&t.classList.add("hidden"),n&&n.classList.add("hidden"),a&&(a.classList.remove("bg-green-100","hover:bg-green-200","text-green-800","border-green-300"),a.classList.add("bg-[#e6e5dd]","hover:bg-[#dcdad2]","text-slate-800")),s&&s.classList.add("hidden"),r&&r.classList.add("hidden"),o&&(o.classList.remove("bg-green-100","hover:bg-green-200","text-green-800","border-green-300"),o.classList.add("bg-gray-100","hover:bg-gray-200","text-gray-800")))}function Hi(){return on.filter(e=>{if(window.att_selectedCategories&&window.att_selectedCategories.size>0&&!window.att_selectedCategories.has(e.category))return!1;if(window.att_selectedGroups&&window.att_selectedGroups.size>0){const t=ja(e);if(t.ids.length===0){if(!window.att_selectedGroups.has("all"))return!1}else if(!t.ids.some(a=>window.att_selectedGroups.has(a)))return!1}return!0})}function Ot(){const e=ta.getFullYear(),t=ta.getMonth();document.getElementById("cal-current-month").textContent=`${e}年${t+1}月`;const n=document.getElementById("calendar-grid");n&&n.classList.remove("gap-1","gap-px","gap-2","p-1","p-2","p-4"),Array.from(n.children).forEach((d,i)=>{i>=7&&n.removeChild(d)});const s=new Date(e,t,1).getDay(),r=new Date(e,t,1-s),o=new Date;for(let d=0;d<42;d++){const i=new Date(r);i.setDate(r.getDate()+d);const l=i.getFullYear(),c=i.getMonth(),u=i.getDate(),m=c===t,g=`${l}-${String(c+1).padStart(2,"0")}-${String(u).padStart(2,"0")}`,y=window.att_multiSelectMode&&window.att_selectedDates.has(g),h=i.getDay(),f=il(i),p=l===o.getFullYear()&&c===o.getMonth()&&u===o.getDate(),b=document.createElement("div");let v="border-r border-b min-h-[100px] flex flex-col p-0 cursor-pointer";m?f||h===0?v+=" bg-sunday-hatch":h===6?v+=" bg-saturday-hatch":v+=" bg-white":v+=" bg-gray-50 opacity-60",y&&(v="border-2 border-blue-500 min-h-[100px] flex flex-col p-0 bg-blue-50/70 cursor-pointer z-10"),p&&!window.att_multiSelectMode&&(v+=" today-cell-border"),b.className=v,b.onclick=()=>{window.att_multiSelectMode?(window.att_selectedDates.has(g)?window.att_selectedDates.delete(g):window.att_selectedDates.add(g),Ot(),window.att_updateMultiselectBar()):ws(g)};const E=document.createElement("div");let $="text-gray-700";m&&(f||h===0?$="text-red-600 font-bold":h===6&&($="text-blue-600 font-bold")),E.className=`text-right text-[11px] ${$} mb-0 pr-1 pt-1 leading-none`,E.textContent=u,b.appendChild(E);const B=document.createElement("div");B.className="flex-1 overflow-hidden flex flex-col gap-0";const _=Hi().filter(w=>w.start_time&&w.start_time.startsWith(g)),x=_.slice(0,5),I=_.length>5;if(x.forEach(w=>{const C=document.createElement("div"),D=yr.find(T=>T.event_id===w.id);let N="",P="text-gray-800";if(w.requires_attendance){const T=D?D.status:"未入力";T==="出席"?(N='<span class="inline-block text-[9px] font-bold text-white bg-blue-600 rounded px-0.5 mr-0.5 leading-none shrink-0 align-middle">出</span>',P="text-blue-700 font-bold"):T==="欠席"?(N='<span class="inline-block text-[9px] font-bold text-white bg-gray-400 rounded px-0.5 mr-0.5 leading-none shrink-0 align-middle">欠</span>',P="text-gray-800 opacity-70"):T==="保留"||T==="未定"?(N='<span class="inline-block text-[9px] font-bold text-white bg-amber-500 rounded px-0.5 mr-0.5 leading-none shrink-0 align-middle">保</span>',P="text-gray-800"):(N='<span class="inline-block text-[9px] font-bold text-white bg-red-500 rounded px-0.5 mr-0.5 leading-none shrink-0 align-middle">未</span>',P="text-red-600 font-bold")}const U=Lt.find(T=>T.name===w.category),R=(U==null?void 0:U.color)||"#bfdbfe",S=(w.title||"").replace(/[\r\n]+/g," ");C.className=`text-[10px] rounded px-0.5 py-px truncate whitespace-nowrap overflow-hidden text-ellipsis w-full text-left cursor-pointer hover:opacity-80 leading-tight mb-0.5 ${P}`,C.style.backgroundColor=R,C.innerHTML=`${N}${S}`,C.title=w.title,C.onclick=T=>{T.stopPropagation(),window.att_openEventDetail(w.id)},B.appendChild(C)}),I){const w=document.createElement("div");w.className="text-[10px] text-gray-500 text-center mt-[1px] cursor-pointer hover:underline",w.textContent=`他 ${_.length-5} 件`,w.onclick=C=>{C.stopPropagation(),alert(`${g} の予定が多すぎます。リストビューで確認してください。`)},B.appendChild(w)}b.appendChild(B),n.appendChild(b)}}const wo=["日","月","火","水","木","金","土"];function zd(e){const t=new Date(e);if(isNaN(t.getTime()))return e;const n=t.getDate(),a=wo[t.getDay()];return`${n}日(${a})`}function Wd(e,t,n){const a=new Date(e);if(isNaN(a.getTime()))return"日時未定";const s=a.getMonth()+1,r=a.getDate(),o=wo[a.getDay()],d=`${s}/${r}(${o})`;if(n)return`${d} 終日`;const i=e.substring(11,16);let l="";if(t){const c=new Date(t);isNaN(c.getTime())||(l=` - ${t.substring(11,16)}`)}return`${d}${i}${l}`}function Kd(e){if(!e)return"";const t=new Date(e);if(isNaN(t.getTime()))return"";const n=t.getFullYear(),a=t.getMonth()+1,s=t.getDate(),r=String(t.getHours()).padStart(2,"0"),o=String(t.getMinutes()).padStart(2,"0");return`${n}/${a}/${s} ${r}:${o}`}function Dn(){const e=Hi(),t=document.getElementById("event-list-content");if(e.length===0){t.innerHTML='<p class="text-gray-500 p-4">表示するイベントがありません。</p>';return}const n=[...e].sort((d,i)=>d.start_time?i.start_time?d.start_time.localeCompare(i.start_time):-1:1),a={};n.forEach(d=>{const i=d.start_time?d.start_time.split("T")[0]:"未定";a[i]||(a[i]=[]),a[i].push(d)});const s=new Date,r=`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`;let o="";Object.keys(a).forEach(d=>{const i=a[d];let l="日時未定",c="";d!=="未定"&&(l=zd(d),d===r&&(c=`<span class="ml-2 bg-green-600 text-white text-xs px-2.5 py-0.5 rounded-full font-bold shadow-sm">${new Date(d).getDate()}日(今日)</span>`)),o+=`
        <div class="space-y-2 mb-4">
            <div class="flex items-center text-sm font-bold text-gray-700 border-b border-gray-200 pb-1 px-1">
                <span>${l}</span>
                ${c}
            </div>
        `,i.forEach(u=>{const m=ja(u);m.name,m.color;const g=Lt.find(B=>B.name===u.category),y=(g==null?void 0:g.color)||"#bfdbfe",h=yr.find(B=>B.event_id===u.id);let f=h&&h.status?h.status:"未回答";f==="未定"&&(f="保留");const p=Wd(u.start_time,u.end_time,u.is_all_day);let b="不明";if(u.created_by){const B=Wn.find(k=>k.email===u.created_by);b=B&&B.name||u.created_by.split("@")[0]}const v=Kd(u.created_at),E=u.created_by?`
                <div class="flex items-center text-gray-400 text-[10px] mt-1 space-x-1">
                    <span class="w-4 h-4 rounded-full bg-green-50 flex items-center justify-center text-[10px] text-green-700 font-bold">👤</span>
                    <span>${b} ${v}</span>
                </div>
            `:"";let $="";if(u.requires_attendance){const B=u.attendance_deadline?new Date>new Date(u.attendance_deadline):!1;let k="bg-gray-100 text-gray-600",_="";if(B)_="回答期限切れ",k="bg-gray-200 text-gray-500";else if(u.attendance_deadline){const w=new Date(u.attendance_deadline),C=w.getMonth()+1,D=w.getDate(),N=String(w.getHours()).padStart(2,"0"),P=String(w.getMinutes()).padStart(2,"0");_=`回答期限: ${C}/${D} ${N}:${P}`}const x=_?`<span class="text-[10px] px-1.5 py-0.5 rounded ${k} font-semibold">${_}</span>`:"";let I="";f==="出席"?I='<div class="flex items-center justify-center w-5 h-5 bg-green-600 text-white rounded-full text-[10px] font-bold shadow-sm" title="出席">O</div>':f==="欠席"?I='<div class="flex items-center justify-center w-5 h-5 bg-black text-white rounded text-[10px] font-bold shadow-sm" title="欠席">X</div>':f==="保留"?I='<div class="flex items-center justify-center w-5 h-5 bg-yellow-600 text-white rounded-full text-[10px] font-bold shadow-sm" title="保留">-</div>':I='<div class="flex items-center justify-center w-5 h-5 bg-red-600 text-white rounded-full text-[10px] font-bold shadow-sm animate-pulse" title="未回答">?</div>',$=`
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
                    ${$}
                </div>

                <!-- カード中部（カテゴリと詳細） -->
                <div class="flex flex-wrap items-center gap-2 text-[11px] md:text-xs text-gray-600">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold" style="background-color: ${y}; color: #1f2937">${u.category||"イベント"}</span>
                    ${Pi(m)}
                    <span class="flex items-center space-x-1">
                        <span>🕒</span>
                        <span>${p}</span>
                    </span>
                    <span class="flex items-center space-x-0.5">
                        <span>📍</span>
                        <span>${Ui(u.location)}</span>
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
            `}),o+="</div>"}),t.innerHTML=o}function ws(e="",t=null,n=!1,a=null){let s="";t&&(s=t.title.replace(/"/g,"&quot;"),n||(s+=" (コピー)"));const r=!t&&!n;a&&a.length>0?Fe=[...a]:t?Fe=[t.start_time.split("T")[0]]:e?Fe=[e]:Fe=[new Date().toISOString().split("T")[0]],window.att_modalSelectedDates=Fe,window.att_isEditingModal=n;const o=t&&t.start_time&&!t.is_all_day?t.start_time.split("T")[1].substring(0,5):r?"12:30":"",d=t&&t.end_time&&!t.is_all_day?t.end_time.split("T")[1].substring(0,5):r?"17:00":"",i=t?t.is_all_day:!1,l=t?t.category:"",c=t?(t.location||"").replace(/"/g,"&quot;"):"",u=t?(t.description||"").replace(/</g,"&lt;").replace(/>/g,"&gt;"):"",m=t?t.requires_attendance:!0,g=t?t.require_detailed_attendance:!1,y=o?o.split(":")[0]:"",h=o?o.split(":")[1]:"",f=d?d.split(":")[0]:"",p=d?d.split(":")[1]:"",b=!c||!Kn.some(A=>(A.url?`${A.name} ${A.url}`:A.name)===c);let v="",E="";if(c){const A=c.match(/(https?:\/\/[^\s\<\>\"]+)/);A?(E=A[0],v=c.replace(E,"").trim()):v=c}const $=!!(t&&t.attendance_deadline&&t.attendance_deadline!==Sn(t.start_time.split("T")[0])),B=Sn(Fe[0])?Sn(Fe[0]).split("T")[0]:"",k=t&&t.attendance_deadline?t.attendance_deadline.split("T")[0]:B,_=t&&t.attendance_deadline?t.attendance_deadline.split("T")[1].substring(0,5):"12:00",x=_?_.split(":")[0]:"12",I=_?_.split(":")[1]:"00",w=A=>'<option value="">--</option>'+Array.from({length:24},(H,O)=>String(O).padStart(2,"0")).map(H=>`<option value="${H}" ${H===A?"selected":""}>${H}</option>`).join(""),C=A=>'<option value="">--</option>'+Array.from({length:60},(H,O)=>String(O).padStart(2,"0")).map(H=>`<option value="${H}" ${H===A?"selected":""}>${H}</option>`).join(""),D=t?t.target_group_ids&&t.target_group_ids.length>0?t.target_group_ids:t.target_group_id?[t.target_group_id]:[]:[],N=n?"イベントを編集":t?"イベントを複製":"新規イベント登録",P=`
        <div class="border p-2 rounded max-h-32 overflow-y-auto space-y-1 bg-white">
            <label class="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" id="ev-group-all" value="all" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500" ${D.length===0?"checked":""}>
                <span class="text-xs font-medium">全体</span>
            </label>
            ${Ft.map(A=>`
                <label class="flex items-center space-x-2 cursor-pointer">
                    <input type="checkbox" name="ev-group-cb" value="${A.id}" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500" ${D.includes(A.id)?"checked":""}>
                    <span class="text-xs">${A.name}</span>
                </label>
            `).join("")}
        </div>
    `;let U="";n?U=`
            <div>
                <label class="text-xs font-bold text-gray-600">日付*</label>
                <div id="ev-dates-container" class="mt-1">
                    <input type="date" value="${Fe[0]}" class="w-full border p-1.5 rounded text-xs px-1" onchange="window.att_onSingleDateChange(this.value)">
                </div>
            </div>
        `:U=`
            <div>
                <label class="text-xs font-bold text-gray-600">日付*</label>
                <div id="ev-dates-container" class="space-y-1.5 max-h-32 overflow-y-auto border p-2 rounded bg-gray-50 mt-1">
                    <!-- Rendered by renderDateRows() -->
                </div>
                <button type="button" onclick="window.att_addDateRow()" class="mt-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-2.5 py-1 rounded text-xs font-bold flex items-center space-x-1 transition shadow-sm border border-gray-200">
                    <span>＋ 日付を追加</span>
                </button>
            </div>
        `;const R=`
    <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100] p-4">
        <div class="bg-white p-6 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col text-sm text-gray-800">
            <h3 class="text-lg font-bold mb-3 shrink-0">${N}</h3>
            <div class="space-y-3 overflow-y-auto pr-1 flex-1">
                <div>
                    <label class="text-xs font-bold text-gray-600">イベント名*</label>
                    <input type="text" id="ev-title" value="${s}" placeholder="イベント名" class="w-full border p-1.5 rounded text-xs">
                </div>
                
                <!-- Date input block -->
                ${U}
                
                <!-- Time and AllDay Row -->
                <div class="flex space-x-4 items-end">
                    <div id="ev-time-container" class="flex-1 ${i?"opacity-50":""}">
                        <label class="text-xs font-bold text-gray-600">開始時間</label>
                        <div class="flex items-center space-x-1 mt-1">
                            <select id="ev-time-h" class="w-full border py-1.5 px-1.5 rounded text-xs bg-white" ${i?"disabled":""}>${w(y)}</select>
                            <span class="font-bold text-gray-500">:</span>
                            <select id="ev-time-m" class="w-full border py-1.5 px-1.5 rounded text-xs bg-white" ${i?"disabled":""}>${C(h)}</select>
                        </div>
                    </div>
                    <div id="ev-end-time-container" class="flex-1 ${i?"opacity-50":""}">
                        <label class="text-xs font-bold text-gray-600">終了時間</label>
                        <div class="flex items-center space-x-1 mt-1">
                            <select id="ev-end-time-h" class="w-full border py-1.5 px-1.5 rounded text-xs bg-white" ${i?"disabled":""}>${w(f)}</select>
                            <span class="font-bold text-gray-500">:</span>
                            <select id="ev-end-time-m" class="w-full border py-1.5 px-1.5 rounded text-xs bg-white" ${i?"disabled":""}>${C(p)}</select>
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
                            <option value="none" ${m?"":"selected"}>なし</option>
                            <option value="simple" ${m&&!g?"selected":""}>簡易</option>
                            <option value="detailed" ${m&&g?"selected":""}>詳細 (車・同伴者)</option>
                        </select>
                    </div>
                    
                    <div class="w-1/2" id="ev-deadline-container" style="display: ${m?"block":"none"}">
                        <div class="flex items-center justify-between mb-0.5">
                            <label class="text-xs font-bold text-gray-600">回答期限</label>
                            <div class="flex items-center space-x-1">
                                <input type="checkbox" id="ev-deadline-custom-cb" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5 cursor-pointer" ${$?"checked":""} onchange="window.att_toggleDeadlineCustom(this.checked)">
                                <label for="ev-deadline-custom-cb" class="text-[11px] font-bold text-gray-500 cursor-pointer select-none">個別指定</label>
                            </div>
                        </div>
                        
                        <!-- Custom Deadline Inputs -->
                        <div id="ev-deadline-custom-inputs" class="flex items-center space-x-0.5 ${$?"":"hidden"}">
                            <input type="date" id="ev-deadline-date" value="${k}" class="w-[50%] border p-1.5 rounded text-xs px-1" onchange="this.blur()">
                            <select id="ev-deadline-time-h" class="w-[25%] border py-1.5 px-1 rounded text-xs bg-white">${w(x)}</select>
                            <span class="font-bold text-gray-500">:</span>
                            <select id="ev-deadline-time-m" class="w-[25%] border py-1.5 px-1 rounded text-xs bg-white">${C(I)}</select>
                        </div>
                        
                        <!-- Default Deadline Auto Label -->
                        <div id="ev-deadline-auto-preview" class="text-[11px] text-gray-600 bg-gray-50 border border-dashed border-gray-200 rounded p-1.5 font-medium leading-normal ${$?"hidden":""}">
                        </div>
                    </div>
                </div>

                <div class="flex space-x-2">
                    <div class="w-1/2">
                        <label class="text-xs font-bold text-gray-600">カテゴリ</label>
                        <select id="ev-category" class="w-full border p-1.5 rounded text-xs bg-white">
                            ${Lt.map(A=>`<option value="${A.name}" ${A.name===l?"selected":""}>${A.name}</option>`).join("")}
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
                        ${Kn.map(A=>{const H=A.url?`${A.name} ${A.url}`:A.name;return`<option value="${H}" ${c===H?"selected":""}>${A.name}${A.url?" (URLあり)":""}</option>`}).join("")}
                    </select>
                    
                    <!-- Direct Input & Inline Master Register container -->
                    <div id="ev-location-custom-container" class="border p-2.5 rounded bg-gray-50 space-y-2 mt-1 ${b?"":"hidden"}">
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
    </div>`;document.getElementById("attendance-modals").innerHTML=R,Jn(),n||Es();const S=document.getElementById("ev-group-all"),T=document.querySelectorAll('input[name="ev-group-cb"]');S.addEventListener("change",function(){this.checked&&T.forEach(A=>A.checked=!1)}),T.forEach(A=>{A.addEventListener("change",function(){this.checked&&(S.checked=!1)})})}async function Jd(e=null){var C,D,N,P,U,R;const t=document.getElementById("ev-title").value.trim(),n=document.querySelectorAll('#ev-dates-container input[type="date"]'),a=Array.from(n).map(S=>S.value).filter(Boolean);if(!t)return alert("イベント名は必須です");if(a.length===0)return alert("日付を1つ以上指定してください");const s=document.getElementById("ev-time-h").value,r=document.getElementById("ev-time-m").value;let o="";(s||r)&&(o=`${s||"00"}:${r||"00"}`);const d=document.getElementById("ev-end-time-h").value,i=document.getElementById("ev-end-time-m").value;let l="";(d||i)&&(l=`${d||"00"}:${i||"00"}`);const c=document.getElementById("ev-all-day").checked,u=document.getElementById("ev-category").value,m=document.getElementById("ev-description").value,g=document.getElementById("ev-location-select");let y="";if(g)if(g.value==="custom"){const S=((C=document.getElementById("ev-location-custom-name"))==null?void 0:C.value.trim())||"",T=((D=document.getElementById("ev-location-custom-url"))==null?void 0:D.value.trim())||"";y=T?`${S} ${T}`:S}else y=g.value;const h=document.getElementById("ev-attendance-type").value,f=h!=="none",p=h==="detailed",b=((N=document.getElementById("ev-deadline-custom-cb"))==null?void 0:N.checked)||!1,v=(P=document.getElementById("ev-deadline-date"))==null?void 0:P.value,E=(U=document.getElementById("ev-deadline-time-h"))==null?void 0:U.value,$=(R=document.getElementById("ev-deadline-time-m"))==null?void 0:R.value,B=document.getElementById("ev-group-all").checked;let k=[];B||document.querySelectorAll('input[name="ev-group-cb"]:checked').forEach(S=>k.push(S.value));const _=k.length>0?k[0]:null,x=S=>new Promise(T=>setTimeout(T,S)),I=3;let w=0;for(;w<I;){w++,w>1?(ae(`通信リトライ中 (${w-1}/${I-1}回目)...`),await x(1500)):ae("イベント保存中...");try{if(e){const S=a[0],T=`${S}T${o||"00:00"}:00`;let A=null;l&&(A=`${S}T${l}:00`);let H=null;f&&(b?v&&E&&$&&(H=`${v}T${E}:${$}:00`):H=Sn(S));const O={title:t,category:u,description:m,location:y,start_time:T,end_time:A,is_all_day:c,requires_attendance:f,require_detailed_attendance:p,attendance_deadline:H,target_group_id:_,target_group_ids:k.length>0?k:null},{error:q}=await M.from("events").update(O).eq("id",e);if(q)throw q;await _e("UPDATE_EVENT",`イベント「${t}」を更新しました`)}else{const S=a.map(A=>{const H=`${A}T${o||"00:00"}:00`;let O=null;l&&(O=`${A}T${l}:00`);let q=null;return f&&(b?v&&E&&$&&(q=`${v}T${E}:${$}:00`):q=Sn(A)),{title:t,category:u,description:m,location:y,start_time:H,end_time:O,is_all_day:c,requires_attendance:f,require_detailed_attendance:p,attendance_deadline:q,target_group_id:_,target_group_ids:k.length>0?k:null,created_by:re==null?void 0:re.email}}),{error:T}=await M.from("events").insert(S);if(T)throw T;await _e("CREATE_EVENT",`イベント「${t}」を${S.length}件作成しました`)}await ba(),Ot(),document.getElementById("list-container").classList.contains("hidden")||Dn(),!e&&typeof window.att_clearDateSelection=="function"&&window.att_clearDateSelection(),window.att_closeModal();break}catch(S){console.error(`Save Event Attempt ${w} Error:`,S);const T=S.message==="Load failed"||S.message==="Failed to fetch"||!S.code;if(w<I&&T)continue;{let A=S.message||String(S);S.details&&(A+=`
Details: `+S.details),S.hint&&(A+=`
Hint: `+S.hint),S.code&&(A+=`
Code: `+S.code),alert("保存エラー: "+A+`
（ネットワーク接続をご確認のうえ、再度お試しください）`);break}}}Q()}async function Yd(e){if(confirm("このイベントを削除しますか？")){ae("イベント削除中...");try{await M.from("events").delete().eq("id",e),await _e("DELETE_EVENT",`イベント(ID:${e})を削除しました`),await ba(),Ot(),Dn(),window.att_closeModal()}catch(t){console.error(t)}finally{Q()}}}function qi(e,t,n=!1){const a=t.ids.length===0||vo.some(l=>t.ids.includes(l.group_id)),s=Wn.find(l=>l.email===re.email),r=s?s.can_use_attendance!==!1:!0,o=[];r&&o.push({email:re.email,name:"自分 ( "+((re==null?void 0:re.name)||re.email.split("@")[0])+" )",canAttend:a}),Kr.forEach(l=>{const c=Wn.find(u=>u.email===l);if(c&&c.can_use_attendance!==!1){const u=t.ids.length===0||fn.some(m=>t.ids.includes(m.group_id)&&m.user_email===l);o.push({email:l,name:c.name||l.split("@")[0],canAttend:u})}});let d=!1;return{formsHtml:o.map((l,c)=>{if(!l.canAttend)return`<div class="p-3 bg-gray-50 border rounded mb-2">
                <h4 class="font-bold text-gray-700 mb-1">${l.name}</h4>
                <p class="text-xs text-red-500">※対象グループに所属していないため入力できません</p>
            </div>`;d=!0;const u=ct.find(h=>h.event_id===e.id&&h.user_email===l.email)||{};let m=u.status||"未回答";m==="未定"&&(m="保留");let g="否",y=u.comment||"";return y.startsWith("[荷物車:可]")?(g="可",y=y.substring(8)):y.startsWith("[荷物車:否]")&&(g="否",y=y.substring(8)),`
        <div class="p-3 bg-blue-50 border border-blue-100 rounded mb-3" data-target-email="${l.email}">
            <h4 class="font-bold text-blue-800 mb-2 border-b border-blue-200 pb-1">${l.name}</h4>
            <div>
                <label class="block text-xs font-bold text-gray-700 mb-1">ステータス*</label>
                <select id="att-status-${c}" class="w-full border p-1.5 rounded text-sm font-bold" ${n?"disabled":""}>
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
                            <option value="否" ${g==="否"?"selected":""}>否</option>
                            <option value="可" ${g==="可"?"selected":""}>可</option>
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
                <textarea id="att-comment-${c}" class="w-full border p-1.5 rounded text-sm" rows="1">${y}</textarea>
            </div>
        </div>`}).join(""),hasAnyForm:d}}window.att_openEventDetail=window.openEventDetailModal=function(e,t="basic"){const n=on.find(R=>R.id===e);if(!n)return;const a=ja(n);a.name,a.color;const s=Lt.find(R=>R.name===n.category),r=(s==null?void 0:s.color)||"#bfdbfe";let o="日時未定";n.is_all_day&&n.start_time?o=n.start_time.substring(0,10)+" (終日)":n.start_time&&(o=n.start_time.substring(0,16).replace("T"," "),n.end_time&&(o+=" 〜 "+n.end_time.substring(11,16)));const d=yr.find(R=>R.event_id===n.id)||{};let i=d&&d.status?d.status:"未回答";i==="未定"&&(i="保留");const l=n.attendance_deadline?new Date>new Date(n.attendance_deadline):!1;let c=n.attendance_deadline?n.attendance_deadline.replace("T"," ").substring(0,16):"設定なし";a.ids.length===0||vo.some(R=>a.ids.includes(R.group_id));let u=[];if(a.ids.length===0)u=Wn.filter(R=>R.can_use_attendance!==!1);else{const R=fn.filter(A=>a.ids.includes(A.group_id)).map(A=>A.user_email),T=ct.filter(A=>A.event_id===n.id).map(A=>A.user_email);u=Wn.filter(A=>A.can_use_attendance!==!1&&(R.includes(A.email)||T.includes(A.email)))}window.att_statusViewType||(window.att_statusViewType="group"),window.att_statusFilter||(window.att_statusFilter="all");const m=window.att_statusViewType==="group";let g=0,y=0,h=0;u.forEach(R=>{const S=ct.find(T=>T.event_id===n.id&&T.user_email===R.email);S&&S.status==="出席"?g++:S&&S.status==="欠席"?y++:h++});const f=[];m?Ft.forEach(R=>{const S=fn.filter(z=>z.group_id===R.id).map(z=>z.user_email),T=u.filter(z=>S.includes(z.email));let A=0,H=0,O=0,q=!1;T.forEach(z=>{const L=ct.find(j=>j.event_id===n.id&&j.user_email===z.email);L&&L.status&&L.status!=="未回答"?(q=!0,L.status==="出席"?A++:L.status==="欠席"?H++:O++):O++}),q&&f.push({name:R.name,attending:A,absent:H,pending:O})}):Hn.forEach(R=>{const S=u.filter(q=>q.attribute_id===R.id);let T=0,A=0,H=0,O=!1;S.forEach(q=>{const z=ct.find(L=>L.event_id===n.id&&L.user_email===q.email);z&&z.status&&z.status!=="未回答"?(O=!0,z.status==="出席"?T++:z.status==="欠席"?A++:H++):H++}),O&&f.push({name:R.name,attending:T,absent:A,pending:H})});const p=`
        <div class="flex items-center space-x-1 mb-4 p-1 bg-gray-100/80 rounded-lg w-fit shrink-0">
            <button onclick="window.att_setStatusViewType('${n.id}', 'group')" class="px-4 py-1.5 rounded-md text-xs font-bold transition shadow-sm ${m?"bg-green-600 text-white":"text-gray-600 hover:text-gray-900"}">📂 グループ別</button>
            <button onclick="window.att_setStatusViewType('${n.id}', 'attribute')" class="px-4 py-1.5 rounded-md text-xs font-bold transition shadow-sm ${m?"text-gray-600 hover:text-gray-900":"bg-green-600 text-white"}">👥 属性別</button>
        </div>
    `,b=m?"※出欠の入力があるグループのみ表示しています。":"※出欠の入力がある属性のみ表示しています。";let v=`
        <tr class="bg-gray-50/50 font-bold border-b border-gray-200">
            <td class="px-4 py-2.5 text-gray-800">全体</td>
            <td class="px-4 py-2.5 text-center text-green-600 font-extrabold">${g}</td>
            <td class="px-4 py-2.5 text-center text-red-500 font-extrabold">${y}</td>
            <td class="px-4 py-2.5 text-center text-gray-600">${h}</td>
        </tr>
    `;f.length===0?v+=`
            <tr>
                <td colspan="4" class="px-4 py-6 text-center text-gray-400 text-xs">出欠の入力がある${m?"グループ":"属性"}はありません。</td>
            </tr>
        `:v+=f.map(R=>`
            <tr class="border-b border-gray-100 hover:bg-gray-50/30 transition">
                <td class="px-4 py-2.5 text-gray-700 font-semibold text-xs">${R.name}</td>
                <td class="px-4 py-2.5 text-center text-green-600 font-bold text-xs">${R.attending}</td>
                <td class="px-4 py-2.5 text-center text-red-500 font-bold text-xs">${R.absent}</td>
                <td class="px-4 py-2.5 text-center text-gray-500 text-xs">${R.pending}</td>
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
        <p class="text-[10px] text-gray-400 font-semibold mb-4">${b}</p>
    `,$=u.filter(R=>{const S=ct.find(A=>A.event_id===n.id&&A.user_email===R.email),T=(S==null?void 0:S.status)||"未回答";return window.att_statusFilter==="all"?!0:window.att_statusFilter==="answered"?T==="出席"||T==="欠席"||T==="保留"||T==="未定":window.att_statusFilter==="attending"?T==="出席":window.att_statusFilter==="absent"?T==="欠席":window.att_statusFilter==="pending"?T==="保留"||T==="未定":window.att_statusFilter==="unanswered"?T==="未回答"||!T:!0});window.att_statusSortKey||(window.att_statusSortKey="default"),window.att_statusSortOrder||(window.att_statusSortOrder="asc");const B=window.att_statusSortKey,k=window.att_statusSortOrder;B!=="default"&&$.sort((R,S)=>{var H,O;let T,A;if(B==="name")T=R.name||R.email.split("@")[0],A=S.name||S.email.split("@")[0];else if(B==="group")if(m){const q=fn.filter(L=>L.user_email===R.email).map(L=>L.group_id);T=Ft.filter(L=>q.includes(L.id)).map(L=>L.name).join(", ")||"-";const z=fn.filter(L=>L.user_email===S.email).map(L=>L.group_id);A=Ft.filter(L=>z.includes(L.id)).map(L=>L.name).join(", ")||"-"}else T=((H=Hn.find(q=>q.id===R.attribute_id))==null?void 0:H.name)||"-",A=((O=Hn.find(q=>q.id===S.attribute_id))==null?void 0:O.name)||"-";else if(B==="status"){const q=z=>{const L=ct.find(W=>W.event_id===n.id&&W.user_email===z.email),j=(L==null?void 0:L.status)||"未回答";return j==="出席"?1:j==="保留"||j==="未定"?2:j==="未回答"?3:j==="欠席"?4:5};T=q(R),A=q(S)}else if(B==="comment"){const q=z=>{const L=ct.find(oe=>oe.event_id===n.id&&oe.user_email===z.email);if(!L||!L.status||L.status==="未回答")return"";let j=L.comment||"",W="否";j.startsWith("[荷物車:可]")?(W="可",j=j.substring(8)):j.startsWith("[荷物車:否]")&&(W="否",j=j.substring(8));let de=[];return n.require_detailed_attendance&&(L.accompanying_persons&&de.push(`同伴: ${L.accompanying_persons}`),L.car_capacity&&L.car_capacity>0&&(de.push(`車出: 可[${L.car_capacity}人]`),de.push(`荷物車: ${W}`))),j.trim()&&de.push(`メモ: ${j.trim()}`),de.join(", ")};T=q(R),A=q(S)}else if(B==="updated_at"){const q=ct.find(L=>L.event_id===n.id&&L.user_email===R.email),z=ct.find(L=>L.event_id===n.id&&L.user_email===S.email);T=q?new Date(q.updated_at).getTime():0,A=z?new Date(z.updated_at).getTime():0}return T<A?k==="asc"?-1:1:T>A?k==="asc"?1:-1:0});const x=[{type:"all",label:"すべて"},{type:"answered",label:"回答済"},{type:"attending",label:"出席"},{type:"absent",label:"欠席"},{type:"pending",label:"保留"},{type:"unanswered",label:"未回答"}].map(R=>{const S=window.att_statusFilter===R.type;return`<button onclick="window.att_setStatusFilter('${n.id}', '${R.type}')" class="px-2.5 py-1 rounded-full text-xs font-bold transition ${S?"bg-blue-600 text-white shadow-sm":"bg-gray-100 text-gray-600 hover:bg-gray-200"}">${R.label}</button>`}).join(" ");let I="";$.length===0?I=`
            <tr>
                <td colspan="5" class="px-4 py-6 text-center text-gray-400 text-xs">該当するメンバーはいません。</td>
            </tr>
        `:I=$.map(R=>{var de;const S=R.name||R.email.split("@")[0];let T="-";if(m){const oe=fn.filter(Z=>Z.user_email===R.email).map(Z=>Z.group_id);T=Ft.filter(Z=>oe.includes(Z.id)).map(Z=>Z.name).join(", ")||"-"}else T=((de=Hn.find(oe=>oe.id===R.attribute_id))==null?void 0:de.name)||"-";const A=ct.find(oe=>oe.event_id===n.id&&oe.user_email===R.email);let H=(A==null?void 0:A.status)||"未回答";H==="未定"&&(H="保留");let O="";H==="出席"?O='<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-green-100 text-green-800 border border-green-200">🟢 参加</span>':H==="欠席"?O='<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-red-100 text-red-800 border border-red-200">❌ 不参加</span>':H==="保留"?O='<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-yellow-100 text-yellow-800 border border-yellow-200">❓ 未定/その他</span>':O='<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-gray-100 text-gray-500 border border-gray-200">❓ 未定/その他</span>';let q=(A==null?void 0:A.comment)||"",z="否";q.startsWith("[荷物車:可]")?(z="可",q=q.substring(8)):q.startsWith("[荷物車:否]")&&(z="否",q=q.substring(8));let L=[];A&&A.status&&A.status!=="未回答"&&(n.require_detailed_attendance&&(A.accompanying_persons&&L.push(`同伴: ${A.accompanying_persons}`),A.car_capacity&&A.car_capacity>0&&(L.push(`車出: 可[${A.car_capacity}人]`),L.push(`荷物車: ${z}`))),q.trim()&&L.push(`メモ: ${q.trim()}`));const j=L.length>0?L.join(", "):"-",W=A?Fi(A.updated_at):"-";return`
                <tr class="hover:bg-gray-50/50 border-b border-gray-100 transition">
                    <td class="px-4 py-2 font-bold text-gray-800 text-[11px]">${S}</td>
                    <td class="px-4 py-2 text-gray-500 text-[11px] font-semibold">${T}</td>
                    <td class="px-4 py-2">${O}</td>
                    <td class="px-4 py-2 text-gray-600 text-[11px] max-w-[180px] truncate" title="${j}">${j}</td>
                    <td class="px-4 py-2 text-gray-400 text-[11px] font-semibold">${W}</td>
                </tr>
            `}).join("");const w=R=>B!==R?'<span class="text-gray-300 ml-1">⇅</span>':k==="asc"?'<span class="text-blue-600 ml-1">▲</span>':'<span class="text-blue-600 ml-1">▼</span>',C=`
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
                            <th onclick="window.att_toggleSort('${n.id}', 'group')" class="px-4 py-2 font-bold text-gray-600 text-left text-xs cursor-pointer hover:bg-gray-100 transition">${m?"グループ":"属性"} ${w("group")}</th>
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
    `,D=t==="basic"?"border-b-2 border-blue-500 text-blue-600 font-bold":"text-gray-500 hover:text-gray-700",N=t==="attendance"?"border-b-2 border-blue-500 text-blue-600 font-bold":"text-gray-500 hover:text-gray-700",P=t==="status"?"border-b-2 border-blue-500 text-blue-600 font-bold":"text-gray-500 hover:text-gray-700",U=`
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
                <button onclick="window.att_openEventDetail('${n.id}', 'basic')" class="flex-1 py-2 text-sm font-medium ${D}">基本情報</button>
                ${n.requires_attendance?`
                    <button onclick="window.att_openEventDetail('${n.id}', 'attendance')" class="flex-1 py-2 text-sm font-medium ${N}">出欠登録</button>
                    <button onclick="window.att_openEventDetail('${n.id}', 'status')" class="flex-1 py-2 text-sm font-medium ${P}">出欠状況</button>
                `:""}
            </div>

            <div class="p-4 overflow-y-auto">
                ${t==="basic"?`
                    <div class="text-sm text-gray-600 mb-4 space-y-1">
                        <p><strong>日時:</strong> ${o}</p>
                        <p><strong>場所:</strong> ${Ui(n.location)}</p>
                        <p class="flex items-center gap-1 mt-1"><strong>カテゴリ:</strong> <span class="px-2 py-0.5 rounded text-xs text-gray-800 shadow-sm" style="background-color: ${r}">${n.category||"未設定"}</span></p>
                        <p class="flex items-center gap-1 mt-1"><strong>対象:</strong> ${Pi(a)}</p>
                        <p class="mt-2 whitespace-pre-wrap border p-2 bg-gray-50 rounded min-h-[60px] text-gray-800">${n.description||"説明なし"}</p>
                    </div>
                `:t==="attendance"?`
                    <div class="space-y-4">
                        <div class="text-sm border-b pb-2 mb-2">
                            現在のステータス: <span class="font-bold ${i==="出席"?"text-green-600":i==="欠席"?"text-red-500":"text-gray-800"}">${i}</span>
                            <br><span class="text-xs text-gray-500">回答期限: ${c}</span>
                            ${l?'<span class="ml-2 text-red-500 font-bold text-xs bg-red-100 px-2 py-0.5 rounded shadow-sm">期限切れ</span>':""}
                        </div>
                        ${(()=>{const{formsHtml:R,hasAnyForm:S}=qi(n,a,l);return R+(S?`
                                <div class="mt-4 text-right">
                                    <button onclick="window.att_saveAttendance('${n.id}')" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-bold shadow">出欠を一括保存</button>
                                </div>
                            `:"")})()}
                    </div>
                `:`
                    <div class="space-y-4">
                        ${p}
                        ${E}
                        ${C}
                    </div>
                `}
            </div>
        </div>
    </div>`;document.getElementById("attendance-modals").innerHTML=U};function Qd(e){const t=on.find(d=>d.id===e);if(!t)return;const n=ja(t),a=t.attendance_deadline?new Date>new Date(t.attendance_deadline):!1,{formsHtml:s,hasAnyForm:r}=qi(t,n,a),o=`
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
    </div>`;document.getElementById("attendance-modals").innerHTML=o}async function Xd(e){const t=document.querySelectorAll("[data-target-email]");if(t.length===0)return window.att_closeModal();const n=on.find(s=>s.id===e);if(!n)return;const a=[];t.forEach(s=>{const r=s.getAttribute("data-target-email"),o=s.querySelector('select[id^="att-status-"]');if(o){const d=s.querySelector('input[id^="att-acc-"]'),i=s.querySelector('select[id^="att-car-flag-"]'),l=s.querySelector('input[id^="att-car-cap-"]'),c=s.querySelector('select[id^="att-luggage-flag-"]'),u=s.querySelector('textarea[id^="att-comment-"]'),m=i?i.value:"否",g=m==="可"&&l&&parseInt(l.value)||0;let y=u?u.value.trim():"";n.require_detailed_attendance&&m==="可"&&(y=`[荷物車:${c?c.value:"否"}]`+y),a.push({event_id:e,user_email:r,status:o.value,accompanying_persons:d?d.value:"",car_capacity:g,separate_action:null,comment:y,updated_at:new Date().toISOString()})}}),ae("出欠保存中...");try{const{error:s}=await M.from("attendances").upsert(a,{onConflict:"event_id, user_email"});if(s)throw s;await _e("UPDATE_ATTENDANCE",`イベント(ID:${e})の出欠を ${a.length}件更新しました`),await ba(),Ot(),Dn(),window.att_openEventDetail(e,"status")}catch(s){console.error("Save Attendance Error:",s),s.message==="Load failed"||s.message==="Failed to fetch"?alert("出欠登録エラー: 通信に失敗しました。ネットワーク接続やデータベースの状態を確認してください。"):alert("出欠登録エラー: "+s.message)}finally{Q()}}function Zd(){const t=[["タイトル","日付","開始時刻","終了時刻","終日","カテゴリ","対象グループ","場所","出欠管理","詳細出欠","説明","回答期限"].join(",")];on.forEach(o=>{const d=o.start_time?o.start_time.split("T")[0]:"",i=o.start_time&&!o.is_all_day?o.start_time.split("T")[1].substring(0,5):"",l=o.end_time&&!o.is_all_day?o.end_time.split("T")[1].substring(0,5):"",u=ja(o).name,m=g=>g==null?'""':`"${String(g).replace(/"/g,'""')}"`;t.push([m(o.title),m(d),m(i),m(l),o.is_all_day?"TRUE":"FALSE",m(o.category),m(u),m(o.location),o.requires_attendance?"TRUE":"FALSE",o.require_detailed_attendance?"TRUE":"FALSE",m(o.description),m(o.attendance_deadline)].join(","))});const n=new Uint8Array([239,187,191]),a=new Blob([n,t.join(`
`)],{type:"text/csv;charset=utf-8;"}),s=URL.createObjectURL(a),r=document.createElement("a");r.href=s,r.download=`events_${new Date().toISOString().split("T")[0]}.csv`,r.click(),URL.revokeObjectURL(s)}function el(e){const t=[];let n=[],a="",s=!1;for(let r=0;r<e.length;r++){const o=e[r];s?o==='"'?r+1<e.length&&e[r+1]==='"'?(a+='"',r++):s=!1:a+=o:o==='"'?s=!0:o===","?(n.push(a),a=""):o===`
`||o==="\r"?(n.push(a),t.push(n),n=[],a="",o==="\r"&&r+1<e.length&&e[r+1]===`
`&&r++):a+=o}return(a||n.length>0)&&(n.push(a),t.push(n)),t}window.att_importCsv=async function(e){const t=e.target.files[0];if(!t)return;const n=new FileReader;n.onload=async a=>{const s=a.target.result,r=el(s);if(r.length<2)return alert("インポートするデータがありません。");const o=[];for(let c=1;c<r.length;c++){const u=r[c];if(u.length<2||!u[0]||!u[1])continue;const m=u[0],g=u[1],y=u[2],h=u[3],f=(u[4]||"").toUpperCase()==="TRUE",p=u[5],b=u[6]||"",v=u[7],E=(u[8]||"").toUpperCase()==="TRUE"||(u[8]||"").trim()==="",$=(u[9]||"").toUpperCase()==="TRUE",B=u[10],k=u[11]||null,_=`${g}T${y||"00:00"}:00`;let x=null;h&&(x=`${g}T${h}:00`);const I=b.split(",").map(N=>N.trim()),w=Ft.filter(N=>I.includes(N.name)),C=w.length>0?w.map(N=>N.id):null,D=C?C[0]:null;o.push({title:m,category:p||null,description:B||null,location:v||null,start_time:_,end_time:x,is_all_day:f,requires_attendance:E,require_detailed_attendance:$,attendance_deadline:k,target_group_id:D,target_group_ids:C,created_by:re==null?void 0:re.email})}if(o.length===0)return alert(`インポート可能なイベントがありませんでした。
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
        </div>`,l=document.createElement("div");l.innerHTML=i,document.body.appendChild(l.firstElementChild),document.getElementById("btn-cancel-import").onclick=()=>{document.getElementById("csv-import-confirm-modal").remove(),document.getElementById("file-import-csv").value=""},document.getElementById("btn-exec-import").onclick=async()=>{document.getElementById("csv-import-confirm-modal").remove(),ae("インポート実行中...");try{const{error:c}=await M.from("events").insert(o);if(c)throw c;await _e("IMPORT_EVENTS",`イベントデータを${o.length}件インポートしました`),alert(`${o.length}件のインポートが完了しました。`),await ba(),Ot(),Dn()}catch(c){alert(`インポート中にエラーが発生しました:
`+c.message)}finally{Q(),document.getElementById("file-import-csv").value=""}}},n.readAsText(t)};function Sn(e){if(!e)return null;const t=new Date(e+"T00:00:00");if(isNaN(t.getTime()))return null;const n=new Date(t.getTime()-3*24*60*60*1e3),a=n.getFullYear(),s=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${a}-${s}-${r}T12:00:00`}function Xo(e){const t=Sn(e);if(!t)return"";const n=new Date(t),a=n.getFullYear(),s=n.getMonth()+1,r=n.getDate(),o=wo[n.getDay()];return`${a}/${s}/${r}(${o}) 12:00`}function Ui(e){if(!e)return"未定";let t=e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;");const n=/(https?:\/\/[^\s\<\>\"]+)/g;return t.replace(n,a=>`<a href="${a}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="text-blue-600 hover:underline inline-flex items-center space-x-0.5 ml-1 font-semibold">
            <span>地図/リンク</span>
            <svg class="w-3.5 h-3.5 inline ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
        </a>`)}function ji(){const e=document.getElementById("multiselect-bar"),t=document.getElementById("multiselect-count");!e||!t||(window.att_multiSelectMode&&window.att_selectedDates.size>0?(t.textContent=window.att_selectedDates.size,e.classList.remove("hidden")):e.classList.add("hidden"))}function tl(){window.att_selectedDates.clear(),Ot(),ji()}function nl(){if(window.att_selectedDates.size===0){alert("日程が選択されていません。");return}const e=Array.from(window.att_selectedDates).sort();ws("",null,!1,e)}function Es(){const e=document.getElementById("ev-dates-container");if(e){if(e.innerHTML="",Fe.length===0){e.innerHTML='<div class="text-xs text-gray-500 py-1.5 text-center">日付が選択されていません</div>';return}Fe.forEach((t,n)=>{const a=document.createElement("div");a.className="flex items-center space-x-2 bg-white p-1.5 rounded border shadow-sm";const s=document.createElement("input");if(s.type="date",s.value=t,s.className="border rounded text-xs px-2 py-1 flex-1 min-w-0 font-medium focus:ring-1 focus:ring-blue-500 focus:border-blue-500",s.onchange=r=>{Fe[n]=r.target.value,Jn()},a.appendChild(s),!window.att_isEditingModal){const r=document.createElement("button");r.type="button",r.className="text-red-500 hover:text-red-700 font-bold p-1 transition rounded hover:bg-red-50",r.innerHTML=`
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
            `,r.onclick=()=>{Fe.splice(n,1),Es(),Jn()},a.appendChild(r)}e.appendChild(a)})}}function al(){let e=new Date().toISOString().split("T")[0];if(Fe.length>0){const t=new Date(Fe[Fe.length-1]);isNaN(t.getTime())||(t.setDate(t.getDate()+1),e=t.toISOString().split("T")[0])}Fe.push(e),Es(),Jn()}function sl(e){Fe.splice(e,1),Es(),Jn()}function Jn(){const e=document.getElementById("ev-deadline-auto-preview");if(e){if(Fe.length===0){e.innerHTML='<span class="text-red-500 font-semibold text-xs">日付を入力してください</span>';return}if(Fe.length===1)if(Sn(Fe[0])){const n=Xo(Fe[0]);e.innerHTML=`<span class="text-blue-600 font-bold">自動算出:</span> ${n}`}else e.innerHTML='<span class="text-red-500 font-semibold text-xs">日付が不正です</span>';else{const t=Xo(Fe[0]);e.innerHTML=`<span class="text-blue-600 font-bold">自動算出:</span> 各日程の3日前の12:00<br><span class="text-[10px] text-gray-400 font-semibold">(例: ${Fe[0]}分 → ${t})</span>`}}}function rl(e){const t=document.getElementById("ev-location-custom-container");t&&(e==="custom"?t.classList.remove("hidden"):t.classList.add("hidden"))}async function ol(){const e=document.getElementById("ev-location-custom-name"),t=document.getElementById("ev-location-custom-url");if(!e)return;const n=e.value.trim(),a=t?t.value.trim():"";if(!n)return alert("場所名は必須です");ae("場所マスタに登録中...");try{const{error:s}=await M.from("event_locations").insert({name:n,url:a||null});if(s)throw s;const{data:r}=await M.from("event_locations").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});r&&(Kn=r);const o=document.getElementById("ev-location-select");if(o){const d=a?`${n} ${a}`:n;o.innerHTML=`
                <option value="custom">-- 直接入力 / 新規マスタ追加 --</option>
                ${Kn.map(l=>{const c=l.url?`${l.name} ${l.url}`:l.name;return`<option value="${c}" ${c===d?"selected":""}>${l.name}${l.url?" (URLあり)":""}</option>`}).join("")}
            `;const i=document.getElementById("ev-location-custom-container");i&&i.classList.add("hidden"),e.value="",t&&(t.value="")}alert("場所マスタに登録しました")}catch(s){console.error("Failed to register location:",s),alert("マスタ登録エラー: "+(s.message||String(s)))}finally{Q()}}window.att_closeModal=()=>{const e=document.getElementById("attendance-modals");e&&(e.innerHTML="")};window.att_saveEvent=Jd;window.att_deleteEvent=Yd;window.att_openEventDetail=openEventDetailModal;window.att_openAttendanceForm=Qd;window.att_saveAttendance=Xd;window.att_exportCsv=Zd;window.att_statusViewType=window.att_statusViewType||"group";window.att_statusFilter=window.att_statusFilter||"all";window.att_setStatusViewType=(e,t)=>{window.att_statusViewType=t,window.att_openEventDetail(e,"status")};window.att_setStatusFilter=(e,t)=>{window.att_statusFilter=t,window.att_openEventDetail(e,"status")};window.att_copyEvent=function(e){const t=on.find(a=>a.id===e);if(!t)return;const n=window.att_selectedDates&&window.att_selectedDates.size>0?Array.from(window.att_selectedDates).sort():null;ws("",t,!1,n)};window.att_editEvent=function(e){const t=on.find(n=>n.id===e);t&&ws("",t,!0)};window.att_addDateRow=al;window.att_removeDateRow=sl;window.att_renderDateRows=Es;window.att_updateDefaultDeadlineLabel=Jn;window.att_openBulkAddEvent=nl;window.att_clearDateSelection=tl;window.att_onLocationSelectChange=rl;window.att_registerNewLocation=ol;window.att_updateMultiselectBar=ji;window.att_onSingleDateChange=e=>{Fe=[e],Jn();const t=Sn(e);if(t){const n=t.split("T")[0],a=t.split("T")[1].substring(0,5),s=a.split(":")[0],r=a.split(":")[1],o=document.getElementById("ev-deadline-date"),d=document.getElementById("ev-deadline-time-h"),i=document.getElementById("ev-deadline-time-m");o&&(o.value=n),d&&(d.value=s),i&&(i.value=r)}};window.att_toggleDeadlineCustom=e=>{const t=document.getElementById("ev-deadline-custom-inputs"),n=document.getElementById("ev-deadline-auto-preview");if(!(!t||!n))if(e){t.classList.remove("hidden"),n.classList.add("hidden");const a=Fe[0],s=Sn(a);if(s){const r=s.split("T")[0],o=s.split("T")[1].substring(0,5),d=o.split(":")[0],i=o.split(":")[1],l=document.getElementById("ev-deadline-date"),c=document.getElementById("ev-deadline-time-h"),u=document.getElementById("ev-deadline-time-m");l&&!l.value&&(l.value=r),c&&!c.value&&(c.value=d),u&&!u.value&&(u.value=i)}}else t.classList.add("hidden"),n.classList.remove("hidden"),Jn()};function Os(e){const t=e.getFullYear(),n=e.getMonth()+1,a=e.getDate();if(n===1&&a===1||n===2&&a===11||n===2&&a===23||n===4&&a===29||n===5&&a===3||n===5&&a===4||n===5&&a===5||n===8&&a===11||n===11&&a===3||n===11&&a===23)return!0;if(e.getDay()===1){const r=Math.floor((a-1)/7)+1;if(n===1&&r===2||n===7&&r===3||n===9&&r===3||n===10&&r===2)return!0}if(n===3){const r=Math.floor(20.8431+.242194*(t-1980)-Math.floor((t-1980)/4));if(a===r)return!0}if(n===9){const r=Math.floor(23.2488+.242194*(t-1980)-Math.floor((t-1980)/4));if(a===r)return!0}return!1}function il(e){if(Os(e))return!0;const t=e.getFullYear(),n=e.getMonth(),a=e.getDate(),s=e.getDay();if(s===1){const d=new Date(t,n,a-1);if(Os(d))return!0}const r=new Date(t,n,a-1),o=new Date(t,n,a+1);return!!(Os(r)&&Os(o)&&s!==0)}async function dl(){ae("予定情報をエクスポート中...");try{const{data:e}=await M.from("events").select("*").order("start_time",{ascending:!0}),{data:t}=await M.from("groups").select("*"),n=new Map(t.map(i=>[i.id,i.name])),s=[["ID","タイトル","カテゴリ","場所","開始日時","終了日時","説明","終日(1/0)","出欠回答要(1/0)","詳細回答要(1/0)","回答期限","対象グループ名","削除(1/0)"]];e.forEach(i=>{let l="";i.target_group_ids&&i.target_group_ids.length>0?l=i.target_group_ids.map(g=>n.get(g)||"").filter(g=>g).join(", "):i.target_group_id&&(l=n.get(i.target_group_id)||"");const c=i.start_time?i.start_time.replace("T"," ").substring(0,16):"",u=i.end_time?i.end_time.replace("T"," ").substring(0,16):"",m=i.attendance_deadline?i.attendance_deadline.replace("T"," ").substring(0,16):"";s.push([i.id,i.title||"",i.category||"",i.location||"",c,u,i.description||"",i.is_all_day?"1":"0",i.requires_attendance?"1":"0",i.require_detailed_attendance?"1":"0",m,l,"0"])});const r=s.map(i=>i.map(window.escapeCSV).join(",")).join(`
`),o=new Blob([new Uint8Array([239,187,191]),r],{type:"text/csv;charset=utf-8;"}),d=document.createElement("a");d.href=URL.createObjectURL(o),d.download=`schedule_${new Date().toISOString().split("T")[0]}.csv`,d.click()}catch(e){console.error(e),alert("予定のエクスポートに失敗しました: "+e.message)}finally{Q()}}async function ll(e){const t=e.target.files[0];if(!t)return;ae("CSVファイルを解析中...");const n=new FileReader;n.onload=async a=>{try{const s=a.target.result,r=window.parseCSV(s);if(r.length<2){alert("有効なデータがありません。"),Q();return}const o=r[0].map(N=>N.trim()),d=o.indexOf("ID"),i=o.indexOf("タイトル"),l=o.indexOf("カテゴリ"),c=o.indexOf("場所"),u=o.indexOf("開始日時"),m=o.indexOf("終了日時"),g=o.indexOf("説明"),y=o.findIndex(N=>N.includes("終日")),h=o.findIndex(N=>N.includes("出欠回答要")),f=o.findIndex(N=>N.includes("詳細回答要")),p=o.findIndex(N=>N.includes("回答期限")),b=o.findIndex(N=>N.includes("対象グループ名")),v=o.findIndex(N=>N.includes("削除"));if(i===-1||u===-1){alert("「タイトル」および「開始日時」列は必須です。"),Q();return}const{data:E}=await M.from("events").select("*"),{data:$}=await M.from("groups").select("*"),B=new Map($.map(N=>[N.name,N.id])),k=new Map(E.map(N=>[N.id,N])),_=new Map(E.map(N=>[`${N.title}_${N.start_time?N.start_time.substring(0,16).replace("T"," "):""}`,N])),x=[],I=[],w=[],C=N=>{if(!N)return null;let P=N.trim().replace(/\//g,"-").replace(" ","T");return P.length===10?P+="T00:00:00":P.length===16&&(P+=":00"),P};for(let N=1;N<r.length;N++){const P=r[N];if(P.length<2)continue;const U=(P[i]||"").trim(),R=(P[u]||"").trim();if(!U||!R)continue;const S=C(R),T=d!==-1?(P[d]||"").trim():"",A=l!==-1?(P[l]||"").trim():"",H=c!==-1?(P[c]||"").trim():"",O=m!==-1?C(P[m]):null,q=g!==-1?(P[g]||"").trim():"",z=y!==-1?P[y]==="1"||P[y]==="true":!1,L=h!==-1?!(P[h]==="0"||P[h]==="false"):!0,j=f!==-1?P[f]==="1"||P[f]==="true":!1,W=p!==-1?C(P[p]):null,de=v!==-1?P[v]==="1"||P[v]==="削除":!1,oe=b!==-1?(P[b]||"").trim():"";let Z=[],X="";if(oe){const Me=oe.split(",").map(Be=>Be.trim()).filter(Be=>Be);Z=Me.map(Be=>B.get(Be)).filter(Be=>Be),X=Me.join(", ")}const le={id:T,title:U,category:A,location:H,start_time:S,end_time:O,description:q,is_all_day:z,requires_attendance:L,require_detailed_attendance:j,attendance_deadline:W,target_group_ids:Z,target_group_name:X};let ee=null;if(T&&(ee=k.get(T)),!ee){const Me=`${U}_${R.substring(0,16).replace(/\//g,"-")}`;ee=_.get(Me)}if(ee)if(le.id=ee.id,de)w.push(le);else{const Me=ee.title!==U,Be=ee.category!==A,vt=ee.location!==H,mt=ee.description!==q,ot=(ee.start_time?ee.start_time.substring(0,16):"")!==(S?S.substring(0,16):""),wt=(ee.end_time?ee.end_time.substring(0,16):"")!==(O?O.substring(0,16):""),it=ee.is_all_day!==z,Ze=ee.requires_attendance!==L,De=ee.require_detailed_attendance!==j,Ge=(ee.attendance_deadline?ee.attendance_deadline.substring(0,16):"")!==(W?W.substring(0,16):""),ze=ee.target_group_ids||(ee.target_group_id?[ee.target_group_id]:[]),se=JSON.stringify([...ze].sort())!==JSON.stringify([...Z].sort());(Me||Be||vt||mt||ot||wt||it||Ze||De||Ge||se)&&I.push(le)}else de||x.push(le)}Q();let D="";w.length>0&&(D=`⚠️ 警告: ${w.length}件の予定が削除されます。予定を削除すると、その予定に紐づいているメンバー全員の出欠データや配車データも自動的に削除されます。`),window.showCSVConfirmModal("events",x,I,w,"予定CSVインポート確認",D)}catch(s){console.error(s),alert("CSVの解析に失敗しました: "+s.message),Q()}},n.readAsText(t)}async function cl(){const{add:e,update:t,delete:n}=An;ae("予定データを保存中...");try{if(n.length>0){const a=n.map(r=>r.id),{error:s}=await M.from("events").delete().in("id",a);if(s)throw s;await _e("IMPORT_EVENTS_DELETE",`${n.length}件の予定をインポートで削除しました`)}if(e.length>0){const a=e.map(r=>({title:r.title,category:r.category,location:r.location,start_time:r.start_time,end_time:r.end_time,description:r.description,is_all_day:r.is_all_day,requires_attendance:r.requires_attendance,require_detailed_attendance:r.requires_attendance?r.require_detailed_attendance:!1,attendance_deadline:r.attendance_deadline,target_group_ids:r.target_group_ids.length>0?r.target_group_ids:null,created_by:re==null?void 0:re.email})),{error:s}=await M.from("events").insert(a);if(s)throw s;await _e("IMPORT_EVENTS_ADD",`${e.length}件の予定をインポートで追加しました`)}if(t.length>0){for(let a of t){const{error:s}=await M.from("events").update({title:a.title,category:a.category,location:a.location,start_time:a.start_time,end_time:a.end_time,description:a.description,is_all_day:a.is_all_day,requires_attendance:a.requires_attendance,require_detailed_attendance:a.requires_attendance?a.require_detailed_attendance:!1,attendance_deadline:a.attendance_deadline,target_group_ids:a.target_group_ids.length>0?a.target_group_ids:null}).eq("id",a.id);if(s)throw s}await _e("IMPORT_EVENTS_UPDATE",`${t.length}件の予定をインポートで更新しました`)}alert("予定のインポートが完了しました。"),window.closeCSVConfirmModal(),await ba(),Ot(),document.getElementById("list-container").classList.contains("hidden")||Dn()}catch(a){console.error(a),alert("予定データの保存に失敗しました: "+a.message)}finally{Q()}}window.executeEventsImport=cl;function ul(){const n=[["ID","タイトル","カテゴリ","場所","開始日時","終了日時","説明","終日(1/0)","出欠回答要(1/0)","詳細回答要(1/0)","回答期限","対象グループ名","削除(1/0)"],["","土曜練習","練習","第一グラウンド","2026-06-20 09:00","2026-06-20 12:00","通常練習を行います。","0","1","1","2026-06-19 18:00","選手・保護者","0"],["","練習試合(イーグルス戦)","試合","イーグルス球場","2026-06-21 13:00","2026-06-21 16:00","遠征試合です。車出しをお願いします。","0","1","1","2026-06-20 12:00","選手・保護者","0"]].map(r=>r.map(window.escapeCSV).join(",")).join(`
`),a=new Blob([new Uint8Array([239,187,191]),n],{type:"text/csv;charset=utf-8;"}),s=document.createElement("a");s.href=URL.createObjectURL(a),s.download="schedule_sample.csv",s.click()}window.att_toggleSort=function(e,t){window.att_statusSortKey===t?window.att_statusSortOrder==="asc"?window.att_statusSortOrder="desc":(window.att_statusSortKey="default",window.att_statusSortOrder="asc"):(window.att_statusSortKey=t,window.att_statusSortOrder="asc"),window.att_openEventDetail(e,"status")};window.att_exportParticipantList=function(e){const t=on.find(y=>y.id===e);if(!t)return;const n=ja(t),a=window.att_statusViewType==="group";let s=[];if(n.ids.length===0)s=Wn.filter(y=>y.can_use_attendance!==!1);else{const y=fn.filter(p=>n.ids.includes(p.group_id)).map(p=>p.user_email),f=ct.filter(p=>p.event_id===t.id).map(p=>p.user_email);s=Wn.filter(p=>p.can_use_attendance!==!1&&(y.includes(p.email)||f.includes(p.email)))}const r=s.filter(y=>{const h=ct.find(p=>p.event_id===t.id&&p.user_email===y.email),f=(h==null?void 0:h.status)||"未回答";return window.att_statusFilter==="all"?!0:window.att_statusFilter==="answered"?f==="出席"||f==="欠席"||f==="保留"||f==="未定":window.att_statusFilter==="attending"?f==="出席":window.att_statusFilter==="absent"?f==="欠席":window.att_statusFilter==="pending"?f==="保留"||f==="未定":window.att_statusFilter==="unanswered"?f==="未回答"||!f:!0}),o=window.att_statusSortKey||"default",d=window.att_statusSortOrder||"asc";o!=="default"&&r.sort((y,h)=>{var b,v;let f,p;if(o==="name")f=y.name||y.email.split("@")[0],p=h.name||h.email.split("@")[0];else if(o==="group")if(a){const E=fn.filter(B=>B.user_email===y.email).map(B=>B.group_id);f=Ft.filter(B=>E.includes(B.id)).map(B=>B.name).join(", ")||"-";const $=fn.filter(B=>B.user_email===h.email).map(B=>B.group_id);p=Ft.filter(B=>$.includes(B.id)).map(B=>B.name).join(", ")||"-"}else f=((b=Hn.find(E=>E.id===y.attribute_id))==null?void 0:b.name)||"-",p=((v=Hn.find(E=>E.id===h.attribute_id))==null?void 0:v.name)||"-";else if(o==="status"){const E=$=>{const B=ct.find(_=>_.event_id===t.id&&_.user_email===$.email),k=(B==null?void 0:B.status)||"未回答";return k==="出席"?1:k==="保留"||k==="未定"?2:k==="未回答"?3:k==="欠席"?4:5};f=E(y),p=E(h)}else if(o==="comment"){const E=$=>{const B=ct.find(I=>I.event_id===t.id&&I.user_email===$.email);if(!B||!B.status||B.status==="未回答")return"";let k=B.comment||"",_="否";k.startsWith("[荷物車:可]")?(_="可",k=k.substring(8)):k.startsWith("[荷物車:否]")&&(_="否",k=k.substring(8));let x=[];return t.require_detailed_attendance&&(B.accompanying_persons&&x.push(`同伴: ${B.accompanying_persons}`),B.car_capacity&&B.car_capacity>0&&(x.push(`車出: 可[${B.car_capacity}人]`),x.push(`荷物車: ${_}`))),k.trim()&&x.push(`メモ: ${k.trim()}`),x.join(", ")};f=E(y),p=E(h)}else if(o==="updated_at"){const E=ct.find(B=>B.event_id===t.id&&B.user_email===y.email),$=ct.find(B=>B.event_id===t.id&&B.user_email===h.email);f=E?new Date(E.updated_at).getTime():0,p=$?new Date($.updated_at).getTime():0}return f<p?d==="asc"?-1:1:f>p?d==="asc"?1:-1:0});const l=[["名前",a?"グループ":"属性","出欠ステータス","同伴者","車出し可否","乗車人数","荷物車対応","コメント","更新日時"]];r.forEach(y=>{var x;const h=y.name||y.email.split("@")[0];let f="-";if(a){const I=fn.filter(w=>w.user_email===y.email).map(w=>w.group_id);f=Ft.filter(w=>I.includes(w.id)).map(w=>w.name).join(", ")||"-"}else f=((x=Hn.find(I=>I.id===y.attribute_id))==null?void 0:x.name)||"-";const p=ct.find(I=>I.event_id===t.id&&I.user_email===y.email);let b=(p==null?void 0:p.status)||"未回答";b==="未定"&&(b="保留");let v=(p==null?void 0:p.comment)||"",E="否";v.startsWith("[荷物車:可]")?(E="可",v=v.substring(8)):v.startsWith("[荷物車:否]")&&(E="否",v=v.substring(8));const $=(p==null?void 0:p.accompanying_persons)||"",B=(p==null?void 0:p.car_capacity)||0,k=B>0?"可":"否",_=p?Fi(p.updated_at):"-";l.push([h,f,b,$,k,B,E,v,_])});const c=l.map(y=>y.map(window.escapeCSV).join(",")).join(`
`),u=new Blob([new Uint8Array([239,187,191]),c],{type:"text/csv;charset=utf-8;"}),m=document.createElement("a"),g=t.title.replace(/[\/\\?%*:|"<>]/g,"_");m.href=URL.createObjectURL(u),m.setAttribute("download",`参加者リスト_${g}_${window.att_statusFilter}.csv`),document.body.removeChild(m)};function Dr(e){if(!e||isNaN(e.getTime()))return"";const t=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),a=String(e.getDate()).padStart(2,"0"),s=String(e.getHours()).padStart(2,"0"),r=String(e.getMinutes()).padStart(2,"0");return`${t}-${n}-${a}T${s}:${r}`}function ml(e){const t=e.split(/\r?\n/),n=[];let a=null,s=!1;const r=[];for(let o of t)o.startsWith(" ")||o.startsWith("	")?r.length>0&&(r[r.length-1]+=o.substring(1)):r.push(o);for(let o of r){const d=o.trim();if(d){if(d==="BEGIN:VEVENT")a={title:"",description:"",location:"",start:null,end:null,isAllDay:!1},s=!0;else if(d==="END:VEVENT")a&&n.push(a),s=!1,a=null;else if(s&&a){const i=d.indexOf(":");if(i===-1)continue;const l=d.substring(0,i),c=d.substring(i+1),u=l.split(";")[0],m=l.split(";").slice(1);if(u==="SUMMARY")a.title=Nr(c);else if(u==="DESCRIPTION")a.description=Nr(c);else if(u==="LOCATION")a.location=Nr(c);else if(u==="DTSTART"){const g=m.some(y=>y.toUpperCase()==="VALUE=DATE");a.start=Zo(c,g),g&&(a.isAllDay=!0)}else if(u==="DTEND"){const g=m.some(y=>y.toUpperCase()==="VALUE=DATE");a.end=Zo(c,g)}}}}return n}function Nr(e){return e.replace(/\\n/g,`
`).replace(/\\r/g,"\r").replace(/\\t/g,"	").replace(/\\,/g,",").replace(/\\;/g,";").replace(/\\\\/g,"\\")}function Zo(e,t){if(!e)return null;const n=parseInt(e.substring(0,4)),a=parseInt(e.substring(4,6))-1,s=parseInt(e.substring(6,8));if(t||e.indexOf("T")===-1)return new Date(n,a,s);const r=e.indexOf("T"),o=parseInt(e.substring(r+1,r+3)),d=parseInt(e.substring(r+3,r+5)),i=parseInt(e.substring(r+5,r+7))||0;return e.endsWith("Z")?new Date(Date.UTC(n,a,s,o,d,i)):new Date(n,a,s,o,d,i)}async function pl(e){const t=e.target.files[0];if(!t)return;ae("ICSファイルを解析中...");const n=new FileReader;n.onload=async a=>{try{const s=a.target.result,r=ml(s);if(Q(),r.length===0){alert("ICSファイルから有効な予定が見つかりませんでした。");return}fl(r)}catch(s){console.error(s),alert("ICSファイルの解析に失敗しました: "+s.message),Q()}},n.readAsText(t),e.target.value=""}function fl(e){const t=document.getElementById("ics-import-list");if(!t)return;const n=document.getElementById("ics-import-count");n&&(n.textContent=e.length),t.innerHTML=e.map((r,o)=>{var h,f;const d=r.title||"",i=d.toLowerCase();let l=((h=Lt[0])==null?void 0:h.name)||"練習";for(let p of Lt)if(i.includes(p.name)){l=p.name;break}l===((f=Lt[0])==null?void 0:f.name)&&(i.includes("試合")||i.includes("vs")||i.includes("戦")?Lt.find(b=>b.name==="試合")&&(l="試合"):(i.includes("イベント")||i.includes("会")||i.includes("式")||i.includes("フェス"))&&Lt.find(b=>b.name==="イベント")&&(l="イベント"));let c="";if(r.location){const p=Kn.find(b=>b.name===r.location);p?c=p.name:c="custom"}const u=Dr(r.start),m=Dr(r.end||(r.start?new Date(r.start.getTime()+2*60*60*1e3):null));let g=r.start?new Date(r.start.getTime()-3*24*60*60*1e3):null;g&&g.setHours(12,0,0,0);const y=Dr(g);return`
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
                                ${Lt.map(p=>`<option value="${p.name}" ${p.name===l?"selected":""}>${p.name}</option>`).join("")}
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-gray-700 mb-1">場所</label>
                            <div class="flex gap-2">
                                <select class="ics-row-location-select w-1/2 border p-2 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500">
                                    <option value="">(登録場所から選択...)</option>
                                    ${Kn.map(p=>`<option value="${p.name}" ${p.name===c?"selected":""}>${p.name}</option>`).join("")}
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
                            <input type="datetime-local" class="ics-row-deadline w-full border p-2 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500" value="${y}">
                        </div>
                    </div>

                    <!-- 4行目: 対象グループ (横並び) -->
                    <div>
                        <label class="block text-xs font-bold text-gray-700 mb-1">対象グループ</label>
                        <div class="flex flex-wrap gap-3 p-2.5 bg-white border rounded-lg max-h-28 overflow-y-auto">
                            ${Ft.map(p=>`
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
        `}).join("");const a=document.getElementById("ics-select-all");a&&(a.checked=!0,a.onclick=r=>{document.querySelectorAll(".ics-row-select").forEach(o=>o.checked=r.target.checked)});const s=document.getElementById("ics-import-modal");s&&s.classList.remove("hidden")}function Yr(){var e;(e=document.getElementById("ics-import-modal"))==null||e.classList.add("hidden")}async function gl(){const e=document.querySelectorAll(".ics-row"),t=[];if(e.forEach(n=>{var f,p,b,v,E,$,B,k,_,x;const a=n.querySelector(".ics-row-select");if(!a||!a.checked)return;const s=((f=n.querySelector(".ics-row-title"))==null?void 0:f.value)||"";if(!s)return;const r=((p=n.querySelector(".ics-row-category"))==null?void 0:p.value)||"",o=((b=n.querySelector(".ics-row-location"))==null?void 0:b.value)||"",d=((v=n.querySelector(".ics-row-start"))==null?void 0:v.value)||"",i=((E=n.querySelector(".ics-row-end"))==null?void 0:E.value)||"",l=(($=n.querySelector(".ics-row-allday"))==null?void 0:$.checked)||!1,c=[];n.querySelectorAll(".ics-row-group-cb:checked").forEach(I=>{c.push(I.value)});const u=((B=n.querySelector(".ics-row-req-att"))==null?void 0:B.checked)||!1,m=((k=n.querySelector(".ics-row-req-det"))==null?void 0:k.checked)||!1,g=((_=n.querySelector(".ics-row-deadline"))==null?void 0:_.value)||"",y=((x=n.querySelector(".ics-row-description"))==null?void 0:x.value)||"",h=I=>I?new Date(I).toISOString():null;t.push({title:s,category:r,location:o,start_time:h(d),end_time:h(i),is_all_day:l,target_group_ids:c.length>0?c:null,requires_attendance:u,require_detailed_attendance:u?m:!1,attendance_deadline:u?h(g):null,description:y,created_by:re==null?void 0:re.email})}),t.length===0){alert("登録対象の予定が選択されていません。");return}ae("予定データを登録中...");try{const{error:n}=await M.from("events").insert(t);if(n)throw n;await _e("IMPORT_ICS_EVENTS",`${t.length}件の予定をICSファイルから一括登録しました`),alert(`${t.length}件の予定を登録しました。`),Yr(),await ba(),Ot(),document.getElementById("list-container").classList.contains("hidden")||Dn()}catch(n){console.error(n),alert("予定の登録に失敗しました: "+n.message)}finally{Q()}}const bl="modulepreload",hl=function(e){return"/"+e},ei={},yl=function(t,n,a){let s=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),d=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));s=Promise.allSettled(n.map(i=>{if(i=hl(i),i in ei)return;ei[i]=!0;const l=i.endsWith(".css"),c=l?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${i}"]${c}`))return;const u=document.createElement("link");if(u.rel=l?"stylesheet":bl,l||(u.as="script"),u.crossOrigin="",u.href=i,d&&u.setAttribute("nonce",d),document.head.appendChild(u),l)return new Promise((m,g)=>{u.addEventListener("load",m),u.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${i}`)))})}))}function r(o){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=o,window.dispatchEvent(d),!d.defaultPrevented)throw o}return s.then(o=>{for(const d of o||[])d.status==="rejected"&&r(d.reason);return t().catch(r)})};let ti=!1,qt=[],xn=[],kn=[],yt=[],Ut=[],Jt=[],xe={homeTeamNames:["ありんこアントス@A軍"],homeTeamRegex:"ありんこアントス@A軍",defaultFilterDate:{from:"",to:"",teamRegex:"",category:"",outcome:"all",firstScore:"all"},regulationPaMultiplier:2},$a=null;function Ba(e){const t=parseFloat(e);return!Number.isFinite(t)||t<=0?2:Math.min(10,Math.max(.1,Math.round(t*10)/10))}function ni(e){return String(e||"").replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Ma(e){const t=Array.isArray(e)?e.map(s=>String(s||"").trim()).filter(Boolean):[];if(t.length===0)return"ありんこアントス@A軍";if(t.length===1)try{return new RegExp(t[0],"i"),t[0]}catch{return ni(t[0])}const n=t.map(ni);return t.some(s=>s.includes("@")||/\[[^\]]+\]/.test(s))?`^(?:${n.join("|")})$`:n.join("|")}function en(e){const t=String(e??"").trim();if(!t)return{regex:null,error:null,empty:!0};try{return{regex:new RegExp(t,"i"),error:null,empty:!1}}catch(n){return{regex:null,error:(n==null?void 0:n.message)||"正規表現が不正です",empty:!1}}}function xl(){if($a)return $a;const e=en(xe.homeTeamRegex);return e.regex?e.regex:en(Ma(xe.homeTeamNames)).regex}function Qr(e,t){if(!e||!t)return!1;const n=String(e).trim();if(!n||n==="ありんこ"||n==="アントス")return!1;if(t.test(n))return!0;const a=n.replace(/\[([^\]]+)\]/g,"@$1").trim();return a!==n&&t.test(a)}let ai=!1,Zs=!0,ms=!1,na="all",Qa={},At={},Mr={},Gs={batter:[],pitcher:[],fielder:[]},Fn={batter:{key:"ops",order:"desc"},pitcher:{key:"era",order:"asc"},fielder:{key:"fpct",order:"desc"}},va={batter:{key:"ops",order:"desc"},pitcher:{key:"era",order:"asc"},fielder:{key:"fpct",order:"desc"}},It=null,Rt={};async function Xr(){ti||(wl(),ti=!0);const e=document.querySelector('button[data-tab="import-data"]');e&&(lt==="admin"?e.classList.remove("hidden"):e.classList.add("hidden")),await _s()}function vl(e){const t=[];let n=[],a="",s=!1;for(let r=0;r<e.length;r++){const o=e[r];s?o==='"'?r+1<e.length&&e[r+1]==='"'?(a+='"',r++):s=!1:a+=o:o==='"'?s=!0:o===","?(n.push(a),a=""):o===`
`||o==="\r"?(n.push(a),t.push(n),n=[],a="",o==="\r"&&r+1<e.length&&e[r+1]===`
`&&r++):a+=o}return(a||n.length>0)&&(n.push(a),t.push(n)),t}function wl(){var t,n,a,s,r,o,d,i,l,c,u,m,g,y,h,f,p,b,v,E,$,B,k,_,x,I,w,C,D,N,P,U,R,S,T,A,H,O,q;let e=document.getElementById("dashboard-view");if(!e){e=document.createElement("div"),e.id="dashboard-view",e.className="hidden min-h-screen bg-[#F4F6FA] pb-8";const z=typeof window<"u"&&window.innerWidth>=640;e.innerHTML=`
            <header class="ants-header px-3 sm:px-6 h-[52px] sm:h-[56px] flex justify-between items-center gap-2 sticky top-0 z-40 shadow-md">
                <div class="flex items-center gap-2 min-w-0">
                    <img src="./logo.jpg" alt="Arinko Ants" class="w-7 h-7 sm:w-8 sm:h-8 object-contain rounded-full border border-white/25 bg-white shrink-0">
                    <h2 class="text-base sm:text-xl font-bold truncate">成績ダッシュボード</h2>
                </div>
                <button id="btn-back-to-menu-dash" class="ants-header-btn px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap shrink-0">&lt; メニュー</button>
            </header>

            <div class="sticky top-[52px] sm:top-[56px] z-30 bg-white border-b border-[#DCE3EE] shadow-sm">
                <div id="dashboard-tabs" class="max-w-6xl mx-auto px-2 sm:px-4 flex overflow-x-auto no-scrollbar gap-1">
                    <button data-tab="team-summary" class="px-3 py-2.5 text-xs sm:text-sm min-h-[42px] font-bold text-[#1E2B7A] border-b-2 border-[#1E2B7A] whitespace-nowrap shrink-0 transition-colors">チーム</button>
                    <button data-tab="personal-summary" class="px-3 py-2.5 text-xs sm:text-sm min-h-[42px] font-bold text-[#5C6678] border-b-2 border-transparent hover:text-[#111827] whitespace-nowrap shrink-0 transition-colors">個人</button>
                    <button data-tab="ranking" class="px-3 py-2.5 text-xs sm:text-sm min-h-[42px] font-bold text-[#5C6678] border-b-2 border-transparent hover:text-[#111827] whitespace-nowrap shrink-0 transition-colors">ランキング</button>
                    <button data-tab="comparison" class="px-3 py-2.5 text-xs sm:text-sm min-h-[42px] font-bold text-[#5C6678] border-b-2 border-transparent hover:text-[#111827] whitespace-nowrap shrink-0 transition-colors">選手比較</button>
                    <button data-tab="detail-analysis" class="px-3 py-2.5 text-xs sm:text-sm min-h-[42px] font-bold text-[#5C6678] border-b-2 border-transparent hover:text-[#111827] whitespace-nowrap shrink-0 transition-colors">詳細分析</button>
                    <button data-tab="settings" class="px-3 py-2.5 text-xs sm:text-sm min-h-[42px] font-bold text-[#5C6678] border-b-2 border-transparent hover:text-[#111827] whitespace-nowrap shrink-0 transition-colors">設定</button>
                    <button data-tab="import-data" class="px-3 py-2.5 text-xs sm:text-sm min-h-[42px] font-bold text-[#5C6678] border-b-2 border-transparent hover:text-[#111827] whitespace-nowrap shrink-0 transition-colors">データ管理</button>
                </div>
            </div>

            <div class="max-w-6xl mx-auto px-2.5 sm:px-4 pt-3 sm:pt-5 space-y-4">
                <!-- 共通絞り込みフィルタ -->
                <div id="dashboard-common-filter" class="bg-white p-3 sm:p-4 rounded-xl shadow-sm border border-[#DCE3EE] text-sm">
                    <div class="flex items-center justify-between gap-2 flex-wrap">
                        <div class="flex items-center gap-2 min-w-0 flex-1 flex-wrap">
                            <span class="font-bold text-[#111827] text-xs sm:text-sm whitespace-nowrap">絞り込み</span>
                            <span id="db-filter-match-count" class="ants-tabular text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#EEF1FA] text-[#1E2B7A] border border-[#C7D2FE] whitespace-nowrap">0試合</span>
                            <div id="db-filter-active-chips" class="hidden flex items-center gap-1 flex-wrap"></div>
                        </div>
                        <span class="text-xs text-[#5C6678] font-medium hidden md:inline">変更すると即時反映されます</span>
                        <button type="button" id="btn-toggle-db-filter" aria-expanded="false" class="md:hidden px-2.5 py-1.5 rounded-lg border border-[#DCE3EE] bg-[#EDF1F7] hover:bg-[#DCE3EE] text-xs font-bold text-[#111827] whitespace-nowrap shrink-0 min-h-[34px] transition-colors">条件 ▼</button>
                    </div>

                    <div id="db-filter-body" class="hidden md:block pt-3 mt-2.5 border-t border-[#DCE3EE] space-y-3">
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <div>
                                <label class="block text-xs font-bold text-[#4B5565] mb-1">期間</label>
                                <div class="grid grid-cols-2 gap-1.5">
                                    <input type="date" id="db-filter-date-from" class="border border-[#DCE3EE] p-2 sm:p-1.5 rounded-md w-full text-base sm:text-xs bg-white text-[#111827] focus:ring-2 focus:ring-[#21349E]/20 focus:border-[#21349E] transition-colors outline-none">
                                    <input type="date" id="db-filter-date-to" class="border border-[#DCE3EE] p-2 sm:p-1.5 rounded-md w-full text-base sm:text-xs bg-white text-[#111827] focus:ring-2 focus:ring-[#21349E]/20 focus:border-[#21349E] transition-colors outline-none">
                                </div>
                            </div>
                            <div>
                                <label class="block text-xs font-bold text-[#4B5565] mb-1">対象チーム (正規表現)</label>
                                <input type="text" id="db-filter-home-team-regex" class="border border-[#DCE3EE] p-2 sm:p-1.5 rounded-md w-full text-base sm:text-xs bg-white text-[#111827] focus:ring-2 focus:ring-[#21349E]/20 focus:border-[#21349E] transition-colors outline-none" placeholder="例: ありんこアントス@A軍">
                                <div id="db-filter-home-team-regex-error" class="hidden text-[11px] text-[#C41E24] font-bold mt-1"></div>
                                <div id="db-filter-home-team-regex-matched" class="text-[11px] text-[#5C6678] mt-1 truncate"></div>
                            </div>
                            <div>
                                <label class="block text-xs font-bold text-[#4B5565] mb-1">相手チーム (正規表現可)</label>
                                <input type="text" id="db-filter-team-regex" class="border border-[#DCE3EE] p-2 sm:p-1.5 rounded-md w-full text-base sm:text-xs bg-white text-[#111827] focus:ring-2 focus:ring-[#21349E]/20 focus:border-[#21349E] transition-colors outline-none" placeholder="例: イーグルス|シャークス">
                            </div>
                        </div>

                        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 items-end">
                            <div class="col-span-2 md:col-span-1">
                                <label class="block text-xs font-bold text-[#4B5565] mb-1">大会・カテゴリ</label>
                                <input type="text" id="db-filter-category" class="border border-[#DCE3EE] p-2 sm:p-1.5 rounded-md w-full text-base sm:text-xs bg-white text-[#111827] focus:ring-2 focus:ring-[#21349E]/20 focus:border-[#21349E] transition-colors outline-none" placeholder="例: 練習試合, 東部近隣大会">
                            </div>
                            <div>
                                <label class="block text-xs font-bold text-[#4B5565] mb-1">勝敗</label>
                                <select id="db-filter-outcome" class="border border-[#DCE3EE] p-2 sm:p-1.5 rounded-md w-full text-base sm:text-xs font-bold text-[#111827] bg-white focus:ring-2 focus:ring-[#21349E]/20 focus:border-[#21349E] transition-colors outline-none cursor-pointer">
                                    <option value="all">すべて</option>
                                    <option value="win">⭕ 勝ち</option>
                                    <option value="loss">❌ 負け</option>
                                    <option value="draw">🔺 引分</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-xs font-bold text-[#4B5565] mb-1">先制点</label>
                                <select id="db-filter-first-score" class="border border-[#DCE3EE] p-2 sm:p-1.5 rounded-md w-full text-base sm:text-xs font-bold text-[#111827] bg-white focus:ring-2 focus:ring-[#21349E]/20 focus:border-[#21349E] transition-colors outline-none cursor-pointer">
                                    <option value="all">すべて</option>
                                    <option value="scored">⚡ 先制あり</option>
                                    <option value="conceded">🛡️ 先制され</option>
                                </select>
                            </div>
                            <div class="flex items-center gap-2 col-span-2 md:col-span-1">
                                <button id="btn-apply-dashboard-filter" class="flex-1 ants-btn-primary text-xs font-bold py-2 px-3 rounded-lg shadow-sm cursor-pointer flex items-center justify-center min-h-[40px] sm:min-h-0">
                                    <span>適用</span>
                                </button>
                                <button id="btn-clear-dashboard-filter" class="bg-[#EDF1F7] hover:bg-[#DCE3EE] text-[#4B5565] text-xs font-semibold py-2 px-3 rounded-lg border border-[#DCE3EE] transition-colors cursor-pointer whitespace-nowrap min-h-[40px] sm:min-h-0">
                                    リセット
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="tab-content-team-summary">
                    <div class="space-y-4 sm:space-y-6">
                        <div class="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4">
                            <div class="bg-white p-3 sm:p-4 rounded-xl shadow-sm border border-[#DCE3EE] text-center">
                                <div class="text-[#5C6678] font-bold text-xs mb-1">試合数</div>
                                <div class="text-2xl sm:text-3xl font-black text-[#111827] ants-tabular" id="summary-games">0</div>
                            </div>
                            <div class="bg-white p-3 sm:p-4 rounded-xl shadow-sm border border-[#DCE3EE] text-center">
                                <div class="text-[#5C6678] font-bold text-xs mb-1">打率</div>
                                <div class="text-2xl sm:text-3xl font-black text-[#1E2B7A] ants-tabular" id="summary-avg">.000</div>
                            </div>
                            <div class="bg-white p-3 sm:p-4 rounded-xl shadow-sm border border-[#DCE3EE] text-center">
                                <div class="text-[#5C6678] font-bold text-xs mb-1">得点</div>
                                <div class="text-2xl sm:text-3xl font-black text-[#0A7A66] ants-tabular" id="summary-runs">0</div>
                            </div>
                            <div class="bg-white p-3 sm:p-4 rounded-xl shadow-sm border border-[#DCE3EE] text-center">
                                <div class="text-[#5C6678] font-bold text-xs mb-1">防御率</div>
                                <div class="text-2xl sm:text-3xl font-black text-[#C41E24] ants-tabular" id="summary-era">0.00</div>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                            <div class="bg-white p-3 sm:p-4 rounded-xl shadow-sm border border-[#DCE3EE]">
                                <h4 class="font-bold text-[#111827] mb-3 text-sm text-center border-b border-[#DCE3EE] pb-2">月別 打撃推移</h4>
                                <div class="h-60 sm:h-72 relative">
                                    <canvas id="chart-batting-monthly"></canvas>
                                </div>
                            </div>
                            <div class="bg-white p-3 sm:p-4 rounded-xl shadow-sm border border-[#DCE3EE]">
                                <h4 class="font-bold text-[#111827] mb-3 text-sm text-center border-b border-[#DCE3EE] pb-2">月別 投手推移</h4>
                                <div class="h-64 sm:h-72 relative">
                                    <canvas id="chart-pitching-monthly"></canvas>
                                </div>
                            </div>
                        </div>
                        <div class="bg-white p-3 sm:p-4 rounded-xl shadow-sm border border-[#DCE3EE]">
                            <h4 class="font-bold text-[#111827] mb-2 text-sm text-center border-b border-[#DCE3EE] pb-2">試合別 得失点・累積勝率</h4>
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

                        <details ${z?"open":""} class="border-t border-gray-100 pt-2.5">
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
                        <button type="button" data-ranking-tab="batter" class="px-4 py-2 text-xs sm:text-sm font-bold bg-[#1E2B7A] text-white whitespace-nowrap transition-colors min-h-[40px] sm:min-h-0">打撃</button>
                        <button type="button" data-ranking-tab="pitcher" class="px-4 py-2 text-xs sm:text-sm font-bold bg-white text-gray-700 hover:bg-gray-50 whitespace-nowrap transition-colors min-h-[40px] sm:min-h-0 border-l border-gray-200">投手</button>
                        <button type="button" data-ranking-tab="fielder" class="px-4 py-2 text-xs sm:text-sm font-bold bg-white text-gray-700 hover:bg-gray-50 whitespace-nowrap transition-colors min-h-[40px] sm:min-h-0 border-l border-gray-200">守備</button>
                    </div>
                    <div id="ranking-regulation-bar" class="flex flex-wrap items-center justify-between sm:justify-end gap-2 text-xs bg-[#EEF1FA] border border-[#C7D2FE] px-3 py-2 rounded-lg">
                        <span id="ranking-summary-info" class="font-bold text-[#1E2B7A] ants-tabular">対象: 0試合 / 規定: 0打席 (×2)</span>
                        <label class="flex items-center space-x-1.5 cursor-pointer font-bold text-[#1E2B7A] bg-white px-2.5 py-1 rounded border border-[#C7D2FE] shadow-sm select-none" title="ON: 規定打席到達者を上位・規定未満を下段に薄グレー網掛けで表示 / OFF: 全選手を順位付け">
                            <input type="checkbox" id="ranking-regulation-cb" checked class="rounded text-[#1E2B7A] focus:ring-[#21349E]">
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
                            <button id="btn-save-default-date" class="ants-btn-primary px-4 py-2 rounded-md font-bold shadow-sm text-sm w-full sm:w-auto min-h-[42px] sm:min-h-0">設定を保存</button>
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
                        <button id="btn-exec-csv-import" class="ants-btn-primary px-6 py-2.5 sm:py-2 rounded-md shadow font-bold text-sm mt-1 w-full sm:w-auto disabled:bg-gray-400">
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
                                <button id="btn-preview-backup-detail" class="ants-btn-primary px-3 py-2.5 sm:py-2 rounded-md shadow font-bold text-xs">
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
                                <button id="btn-load-detail-data" class="ants-btn-primary px-3 py-2 sm:py-1.5 rounded font-bold text-xs min-h-[38px] sm:min-h-0 whitespace-nowrap">一時プレビュー</button>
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
                            ※対象チーム所属選手のみ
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
                                            <tr class="border-b"><td class="py-1">安打(H)</td><td class="py-1 text-right font-bold text-[#0A7A66] ants-tabular" id="stat-p-hits">0</td></tr>
                                            <tr class="border-b"><td class="py-1">三振(SO)</td><td class="py-1 text-right font-bold text-[#C41E24] ants-tabular" id="stat-p-strikeouts">0</td></tr>
                                            <tr class="border-b"><td class="py-1">ゴロアウト</td><td class="py-1 text-right ants-tabular" id="stat-p-groundouts">0</td></tr>
                                            <tr class="border-b"><td class="py-1">フライアウト</td><td class="py-1 text-right ants-tabular" id="stat-p-flyouts">0</td></tr>
                                            <tr class="border-b"><td class="py-1">四死球(BB/HBP)</td><td class="py-1 text-right text-[#1E2B7A] ants-tabular" id="stat-p-walks">0</td></tr>
                                            <tr class="border-b"><td class="py-1">その他</td><td class="py-1 text-right ants-tabular" id="stat-p-others">0</td></tr>
                                            <tr class="font-bold bg-[#F4F6FA]"><td class="py-1.5 pl-1">打率</td><td class="py-1.5 pr-1 text-right text-[#1E2B7A] ants-tabular" id="stat-p-avg">.000</td></tr>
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
                                    <div class="bg-[#FEF2F2] p-3 rounded-lg border border-[#FECACA] text-center">
                                        <div class="text-xs text-[#C41E24] font-bold mb-1">得点圏安打率</div>
                                        <div class="text-xl sm:text-2xl font-black text-[#C41E24] ants-tabular" id="stat-p-chance-avg">.000</div>
                                        <div class="text-[10px] text-[#991B1B] mt-1 ants-tabular" id="stat-p-chance-detail">0打席 0安打</div>
                                    </div>
                                    <div class="bg-[#E6F6F2] p-3 rounded-lg border border-[#A7F3D0] text-center">
                                        <div class="text-xs text-[#0A7A66] font-bold mb-1">盗塁成功率</div>
                                        <div class="text-xl sm:text-2xl font-black text-[#0A7A66] ants-tabular" id="stat-p-steal-rate">0.0%</div>
                                        <div class="text-[10px] text-[#065F46] mt-1 ants-tabular" id="stat-p-steal-detail">成功0 / 企図0</div>
                                    </div>
                                </div>
                                <div class="bg-[#F4F6FA] p-2.5 rounded-lg border border-[#DCE3EE] text-xs space-y-1 text-gray-700">
                                    <div>・<strong>総打点 (RBI):</strong> <span class="font-bold text-[#111827] ants-tabular" id="stat-p-rbi">0</span> 点</div>
                                    <div>・走者2塁以上のシチュエーションを集計</div>
                                </div>
                            </div>
                        </div>

                        <!-- 4. 守備・エラー状況 -->
                        <div class="bg-white p-3.5 sm:p-4 rounded-lg shadow border">
                            <h4 class="font-black text-gray-800 text-sm border-b pb-2 mb-3">🛡️ エラー内訳</h4>
                            <div class="space-y-3 text-sm">
                                <div class="bg-[#FFFBEB] p-3 rounded-lg border border-[#FDE68A] text-center">
                                    <div class="text-xs text-[#B45309] font-bold mb-1">期間内総エラー数</div>
                                    <div class="text-xl sm:text-2xl font-black text-[#B45309] ants-tabular" id="stat-p-errors-count">0 件</div>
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
        `,(t=document.getElementById("app-view"))==null||t.parentNode.appendChild(e),document.getElementById("btn-back-to-menu-dash").addEventListener("click",()=>{yl(()=>Promise.resolve().then(()=>up),void 0).then(L=>L.switchAuthScreen("app-menu-view"))}),document.getElementById("btn-exec-csv-import").addEventListener("click",Ol),(n=document.getElementById("backup-extract-file"))==null||n.addEventListener("change",ql),(a=document.getElementById("btn-backup-import-db"))==null||a.addEventListener("click",zl),(s=document.getElementById("btn-extract-raw-b"))==null||s.addEventListener("click",()=>li("batter")),(r=document.getElementById("btn-extract-raw-p"))==null||r.addEventListener("click",()=>li("pitcher")),(o=document.getElementById("btn-extract-single-game"))==null||o.addEventListener("click",Wl),(d=document.getElementById("btn-extract-game-transcript"))==null||d.addEventListener("click",Kl),(i=document.getElementById("btn-preview-backup-detail"))==null||i.addEventListener("click",Jl),(l=document.getElementById("btn-scan-dup-games"))==null||l.addEventListener("click",Zi),(c=document.getElementById("btn-cleanup-dup-games"))==null||c.addEventListener("click",jl),(u=document.getElementById("confirm-reset-dashboard-db"))==null||u.addEventListener("change",L=>{const j=document.getElementById("btn-reset-dashboard-db");j&&(j.disabled=!L.target.checked)}),(m=document.getElementById("btn-reset-dashboard-db"))==null||m.addEventListener("click",Vl),(g=document.getElementById("btn-load-detail-data"))==null||g.addEventListener("click",Zl),(y=document.getElementById("detail-scope-select"))==null||y.addEventListener("change",L=>la(!0,L.target.value)),(h=document.getElementById("btn-detail-back-to-all"))==null||h.addEventListener("click",()=>la(!0,"all")),(f=document.getElementById("btn-detail-exit-preview"))==null||f.addEventListener("click",()=>{Jt=[],la(!1,"all")}),(p=document.getElementById("detail-transcript-show-pitches"))==null||p.addEventListener("change",L=>{ms=L.target.checked,Bo()}),(b=document.getElementById("btn-detail-copy-transcript"))==null||b.addEventListener("click",Ql),(v=document.getElementById("btn-detail-download-transcript"))==null||v.addEventListener("click",Xl),(E=document.getElementById("btn-jump-to-transcript"))==null||E.addEventListener("click",()=>{var L;(L=document.getElementById("detail-transcript-panel"))==null||L.scrollIntoView({behavior:"smooth",block:"start"})}),($=document.getElementById("btn-jump-to-detail-top"))==null||$.addEventListener("click",()=>{var L;(L=document.getElementById("tab-content-detail-analysis"))==null||L.scrollIntoView({behavior:"smooth",block:"start"})}),document.querySelectorAll("#dashboard-tabs button").forEach(L=>{L.addEventListener("click",j=>{Gi(j.currentTarget.dataset.tab)})}),(B=document.getElementById("btn-toggle-db-filter"))==null||B.addEventListener("click",L=>{const j=document.getElementById("db-filter-body");if(!j)return;const W=j.classList.contains("hidden");j.classList.toggle("hidden",!W),L.currentTarget.setAttribute("aria-expanded",W?"true":"false"),L.currentTarget.textContent=W?"閉じる ▲":"条件 ▼"}),document.querySelectorAll("button[data-ranking-tab]").forEach(L=>{L.addEventListener("click",j=>{var oe,Z;const W=j.currentTarget,de=W.dataset.rankingTab||"batter";On=de,document.querySelectorAll("button[data-ranking-tab]").forEach(X=>{X.classList.remove("bg-[#1E2B7A]","text-white"),X.classList.add("bg-white","text-gray-700","hover:bg-gray-50")}),["batter","pitcher","fielder"].forEach(X=>{var le;return(le=document.getElementById(`ranking-content-${X}`))==null?void 0:le.classList.add("hidden")}),W.classList.remove("bg-white","text-gray-700","hover:bg-gray-50"),W.classList.add("bg-[#1E2B7A]","text-white"),(oe=document.getElementById(`ranking-content-${de}`))==null||oe.classList.remove("hidden"),(Z=document.getElementById("ranking-regulation-bar"))==null||Z.classList.toggle("hidden",de!=="batter"),nr(de)})}),(k=document.getElementById("ranking-mobile-sort"))==null||k.addEventListener("change",L=>{ii(On,L.target.value,!0)}),(_=document.getElementById("btn-ranking-sort-dir"))==null||_.addEventListener("click",()=>{const L=Fn[On];L&&(L.order=L.order==="asc"?"desc":"asc",rs(On))}),nr(On),(x=document.getElementById("ranking-regulation-cb"))==null||x.addEventListener("change",L=>{Zs=L.target.checked,So()}),document.querySelectorAll("#tab-content-ranking th[data-sort]").forEach(L=>{L.addEventListener("click",j=>{const W=j.currentTarget.dataset.role,de=j.currentTarget.dataset.sort;ii(W,de)})}),document.getElementById("btn-apply-dashboard-filter").addEventListener("click",Rn),["db-filter-date-from","db-filter-date-to","db-filter-outcome","db-filter-first-score"].forEach(L=>{var j;(j=document.getElementById(L))==null||j.addEventListener("change",Rn)}),["db-filter-home-team-regex","db-filter-team-regex","db-filter-category"].forEach(L=>{var j,W;(j=document.getElementById(L))==null||j.addEventListener("change",Rn),(W=document.getElementById(L))==null||W.addEventListener("input",Rn)}),document.getElementById("btn-clear-dashboard-filter").addEventListener("click",()=>{document.getElementById("db-filter-date-from").value=xe.defaultFilterDate.from||"",document.getElementById("db-filter-date-to").value=xe.defaultFilterDate.to||"";const L=document.getElementById("db-filter-home-team-regex");L&&(L.value=xe.homeTeamRegex||""),document.getElementById("db-filter-team-regex").value=xe.defaultFilterDate.teamRegex||"",document.getElementById("db-filter-category").value=xe.defaultFilterDate.category||"";const j=document.getElementById("db-filter-outcome");j&&(j.value=xe.defaultFilterDate.outcome||"all");const W=document.getElementById("db-filter-first-score");W&&(W.value=xe.defaultFilterDate.firstScore||"all"),Rn()}),["ps-mode","ps-player","ps-role","ps-limit-games","ps-ma-unit","ps-ma-window"].forEach(L=>{var j;return(j=document.getElementById(L))==null?void 0:j.addEventListener("change",()=>{var X,le,ee,Me;L==="ps-role"&&eo("ps");const W=(X=document.getElementById("ps-ma-unit"))==null?void 0:X.value,de=((le=document.getElementById("ps-role"))==null?void 0:le.value)||"batter",oe=document.getElementById("ps-ma-window-label");oe&&(oe.textContent=W==="ab"?de==="fielder"?"機会":"打数/登板":"試合");const Z=((ee=document.getElementById("ps-mode"))==null?void 0:ee.value)==="single";(Me=document.getElementById("ps-player-select-wrap"))==null||Me.classList.toggle("hidden",!Z),Io()})}),(I=document.getElementById("btn-export-ps-csv"))==null||I.addEventListener("click",Ml),(w=document.getElementById("btn-print-ps"))==null||w.addEventListener("click",()=>window.print()),(C=document.getElementById("comp-players-list"))==null||C.addEventListener("change",Mn),(D=document.getElementById("btn-comp-select-all"))==null||D.addEventListener("click",()=>{document.querySelectorAll(".comp-player-cb").forEach(L=>{L.checked=!0}),Mn()}),(N=document.getElementById("btn-comp-clear-all"))==null||N.addEventListener("click",()=>{document.querySelectorAll(".comp-player-cb").forEach(L=>{L.checked=!1}),Mn()}),(P=document.getElementById("comp-role"))==null||P.addEventListener("change",()=>{eo("comp"),Mn()}),(U=document.getElementById("comp-calc-mode"))==null||U.addEventListener("change",Mn),(R=document.getElementById("comp-ma-window"))==null||R.addEventListener("change",Mn),(S=document.getElementById("comp-ma-window"))==null||S.addEventListener("input",Mn),(T=document.getElementById("btn-save-home-team-regex"))==null||T.addEventListener("click",Pl),(A=document.getElementById("setting-default-home-team-regex"))==null||A.addEventListener("input",()=>os()),(H=document.getElementById("setting-default-home-team-regex"))==null||H.addEventListener("change",()=>os()),(O=document.getElementById("btn-save-regulation-pa"))==null||O.addEventListener("click",Fl),(q=document.getElementById("btn-save-default-date"))==null||q.addEventListener("click",async()=>{var Ie,Je;const L=document.getElementById("setting-default-date-from").value,j=document.getElementById("setting-default-date-to").value,W=document.getElementById("setting-default-team-regex").value.trim(),de=document.getElementById("setting-default-category").value.trim(),oe=((Ie=document.getElementById("setting-default-outcome"))==null?void 0:Ie.value)||"all",Z=((Je=document.getElementById("setting-default-first-score"))==null?void 0:Je.value)||"all",X=document.getElementById("setting-regulation-pa-multiplier"),le=Ba(X?X.value:xe.regulationPaMultiplier);X&&(X.value=String(le));const ee=document.getElementById("setting-default-home-team-regex"),Be=((ee==null?void 0:ee.value)??"").trim()||xe.homeTeamRegex||Ma(xe.homeTeamNames),vt=en(Be);if(vt.error){alert(`集計対象チームの正規表現に誤りがあります: ${vt.error}`);return}ee&&(ee.value=Be);const mt={from:L,to:j,teamRegex:W,category:de,outcome:oe,firstScore:Z,_updatedAt:Date.now()},ot={multiplier:le,_updatedAt:Date.now()},wt={regex:Be,_updatedAt:Date.now()};localStorage.setItem("ants_defaultFilterDate",JSON.stringify(mt)),localStorage.setItem("ants_regulationPaMultiplier",String(le)),localStorage.setItem("ants_homeTeamRegex",Be),ae("デフォルト設定を保存中...");try{await Promise.all([ss("defaultFilterDate",mt,"DASHBOARD_DEFAULT_FILTER",mt),ss("regulationPaMultiplier",ot,"DASHBOARD_REGULATION_PA",ot),ss("homeTeamRegex",wt,"DASHBOARD_HOME_TEAM_REGEX",wt)]),fa(!0,"デフォルト設定をSupabase DBへ保存・同期しました"),alert("デフォルト設定（集計対象チーム正規表現・フィルタ・規定打席係数）をDBに保存し、同期しました。")}catch(an){console.error("Supabase sync failed",an),fa(!1,`DB同期に失敗 (このブラウザのみ保存): ${an.message}`),alert("DBへの同期に失敗しましたが、このブラウザには保存されました: "+an.message)}finally{Q()}xe.defaultFilterDate=mt,xe.regulationPaMultiplier=le,xe.homeTeamRegex=Be;const it=document.getElementById("db-filter-date-from"),Ze=document.getElementById("db-filter-date-to"),De=document.getElementById("db-filter-home-team-regex"),Ge=document.getElementById("db-filter-team-regex"),ze=document.getElementById("db-filter-category"),se=document.getElementById("db-filter-outcome"),Y=document.getElementById("db-filter-first-score");it&&(it.value=L),Ze&&(Ze.value=j),De&&(De.value=Be),Ge&&(Ge.value=W),ze&&(ze.value=de),se&&(se.value=oe),Y&&(Y.value=Z),os(Be),Rn()})}}function Gi(e){var s;const t=new Set(["team-summary","personal-summary","ranking","comparison","detail-analysis"]);document.querySelectorAll("#dashboard-tabs button").forEach(r=>{r.classList.remove("text-[#1E2B7A]","border-[#1E2B7A]"),r.classList.add("text-[#5C6678]","border-transparent")}),["team-summary","personal-summary","ranking","comparison","settings","import-data","detail-analysis"].forEach(r=>{var o;(o=document.getElementById(`tab-content-${r}`))==null||o.classList.add("hidden")});const n=document.querySelector(`#dashboard-tabs button[data-tab="${e}"]`);n&&(n.classList.remove("text-[#5C6678]","border-transparent"),n.classList.add("text-[#1E2B7A]","border-[#1E2B7A]")),(s=document.getElementById(`tab-content-${e}`))==null||s.classList.remove("hidden");const a=document.getElementById("dashboard-common-filter");a&&a.classList.toggle("hidden",!t.has(e))}async function ss(e,t,n,a){const[s,r]=await Promise.all([M.from("master_data").upsert({key:n,data:a},{onConflict:"key"}),M.from("dashboard_settings").upsert({key:e,value:t},{onConflict:"key"})]);if(s.error&&r.error)throw s.error;s.error&&console.warn("master_data upsert warning:",s.error),r.error&&console.warn("dashboard_settings upsert warning:",r.error)}function fa(e,t=""){const n=document.getElementById("settings-db-sync-status");n&&(e?(n.textContent=`✅ ${t||"DB (Supabase) と同期済みです（LocalStorageによる上書きは無効化）"}`,n.className="text-xs font-bold mb-3 text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded"):(n.textContent=`⚠️ ${t||"DBに設定が未登録のため初期値・ローカルキャッシュを表示中（「設定を保存」でDB同期できます）"}`,n.className="text-xs font-bold mb-3 text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded"))}async function Xa(e,t=1e3){const n=e();if(typeof(n==null?void 0:n.range)!="function")return await n;const a=[];let s=0;for(;;){const{data:r,error:o}=await e().range(s,s+t-1);if(o)return{data:null,error:o};const d=Array.isArray(r)?r:[];if(a.push(...d),d.length<t)break;s+=t}return{data:a,error:null}}async function _s(){ae("成績データを読み込み中...");try{const[{data:e,error:t},{data:n,error:a},{data:s,error:r},{data:o,error:d},{data:i},{data:l},{data:c,error:u}]=await Promise.all([Xa(()=>M.from("games").select("*").order("date",{ascending:!0}).order("id",{ascending:!0})),Xa(()=>M.from("batter_stats").select("*").order("game_id",{ascending:!0}).order("player_id",{ascending:!0})),Xa(()=>M.from("pitcher_stats").select("*").order("game_id",{ascending:!0}).order("player_id",{ascending:!0})),Xa(()=>M.from("players").select("*").order("id",{ascending:!0})),M.from("dashboard_settings").select("*"),M.from("master_data").select("key, data").in("key",["DASHBOARD_DEFAULT_FILTER","DASHBOARD_HOME_TEAMS","DASHBOARD_HOME_TEAM_REGEX","DASHBOARD_REGULATION_PA"]),Xa(()=>M.from("master_data").select("key, data").like("key","SCORER_GAME_DETAIL_%").order("key",{ascending:!0}))]);if(t)throw t;if(a)throw a;if(r)throw r;if(d)throw d;u&&console.warn("detailRowsData fetch warning:",u),qt=e||[],xn=n||[],kn=s||[],yt=o||[],Ut=(c||[]).map(R=>R==null?void 0:R.data).filter(R=>R&&(R.gid!==void 0||R.cd)).sort((R,S)=>String(S.date||"").localeCompare(String(R.date||""))||(S.gid||0)-(R.gid||0));let m=["ありんこアントス@A軍"],g="ありんこアントス@A軍",y={from:"",to:"",teamRegex:"",category:"",outcome:"all",firstScore:"all"},h=2,f=!1,p=!1,b=!1,v=!1,E=-1,$=-1,B=-1,k=-1;const _=R=>{if(typeof R=="string")try{return JSON.parse(R)}catch{return null}return R};if(Array.isArray(i)){const R=i.find(L=>L.key==="homeTeamNames"),S=_(R==null?void 0:R.value);Array.isArray(S)&&S.length>0&&(m=S,f=!0,E=0);const T=i.find(L=>L.key==="defaultFilterDate"),A=_(T==null?void 0:T.value);A&&typeof A=="object"&&(y={from:A.from||"",to:A.to||"",teamRegex:A.teamRegex||"",category:A.category||"",outcome:A.outcome||"all",firstScore:A.firstScore||"all"},b=!0,B=Number(A._updatedAt||0));const H=i.find(L=>L.key==="regulationPaMultiplier"),O=_(H==null?void 0:H.value);if(O!=null){const L=typeof O=="object"?O.multiplier:O;Number.isFinite(parseFloat(L))&&parseFloat(L)>0&&(h=Ba(L),v=!0,k=typeof O=="object"?Number(O._updatedAt||0):0)}const q=i.find(L=>L.key==="homeTeamRegex"),z=_(q==null?void 0:q.value);if(z!=null){const L=typeof z=="object"?z.regex:z;typeof L=="string"&&L.trim()&&!en(L).error&&(g=L.trim(),p=!0,$=typeof z=="object"?Number(z._updatedAt||0):0)}}if(Array.isArray(l)){const R=l.find(L=>L.key==="DASHBOARD_HOME_TEAMS"),S=_(R==null?void 0:R.data);if(S){const L=Array.isArray(S)?S:Array.isArray(S.teams)?S.teams:null,j=Number(S._updatedAt||1);L&&L.length>0&&(!f||j>=E)&&(m=L,f=!0,E=j)}const T=l.find(L=>L.key==="DASHBOARD_DEFAULT_FILTER"),A=_(T==null?void 0:T.data);if(A&&typeof A=="object"){const L=Number(A._updatedAt||1);(!b||L>=B)&&(y={from:A.from||"",to:A.to||"",teamRegex:A.teamRegex||"",category:A.category||"",outcome:A.outcome||"all",firstScore:A.firstScore||"all"},b=!0,B=L)}const H=l.find(L=>L.key==="DASHBOARD_REGULATION_PA"),O=_(H==null?void 0:H.data);if(O!=null){const L=typeof O=="object"?O.multiplier:O,j=typeof O=="object"?Number(O._updatedAt||1):1;Number.isFinite(parseFloat(L))&&parseFloat(L)>0&&(!v||j>=k)&&(h=Ba(L),v=!0,k=j)}const q=l.find(L=>L.key==="DASHBOARD_HOME_TEAM_REGEX"),z=_(q==null?void 0:q.data);if(z!=null){const L=typeof z=="object"?z.regex:z,j=typeof z=="object"?Number(z._updatedAt||1):1;typeof L=="string"&&L.trim()&&!en(L).error&&(!p||j>=$)&&(g=L.trim(),p=!0,$=j)}}if(f)localStorage.setItem("ants_homeTeamNames",JSON.stringify(m));else{const R=localStorage.getItem("ants_homeTeamNames");if(R)try{const S=JSON.parse(R);Array.isArray(S)&&S.length>0&&(m=S)}catch{}}if(b)localStorage.setItem("ants_defaultFilterDate",JSON.stringify(y));else{const R=localStorage.getItem("ants_defaultFilterDate");if(R)try{const S=JSON.parse(R);y={from:S.from||"",to:S.to||"",teamRegex:S.teamRegex||"",category:S.category||"",outcome:S.outcome||"all",firstScore:S.firstScore||"all"}}catch{}}if(v)localStorage.setItem("ants_regulationPaMultiplier",String(h));else{const R=localStorage.getItem("ants_regulationPaMultiplier");R&&Number.isFinite(parseFloat(R))&&parseFloat(R)>0&&(h=Ba(R))}if(p)localStorage.setItem("ants_homeTeamRegex",g);else if(f)g=Ma(m);else{const R=localStorage.getItem("ants_homeTeamRegex");R&&R.trim()&&!en(R).error?g=R.trim():g=Ma(m)}fa(b||f||p||v),xe.homeTeamNames=m,xe.homeTeamRegex=g,xe.defaultFilterDate=y,xe.regulationPaMultiplier=h;const x=document.getElementById("setting-default-home-team-regex");x&&(x.value=xe.homeTeamRegex||""),os(xe.homeTeamRegex);const I=document.getElementById("setting-default-date-from"),w=document.getElementById("setting-default-date-to"),C=document.getElementById("setting-default-team-regex"),D=document.getElementById("setting-default-category"),N=document.getElementById("setting-default-outcome"),P=document.getElementById("setting-default-first-score"),U=document.getElementById("setting-regulation-pa-multiplier");if(I&&(I.value=xe.defaultFilterDate.from||""),w&&(w.value=xe.defaultFilterDate.to||""),C&&(C.value=xe.defaultFilterDate.teamRegex||""),D&&(D.value=xe.defaultFilterDate.category||""),N&&(N.value=xe.defaultFilterDate.outcome||"all"),P&&(P.value=xe.defaultFilterDate.firstScore||"all"),U&&(U.value=String(xe.regulationPaMultiplier)),!ai)document.getElementById("btn-clear-dashboard-filter").click(),ai=!0;else{const R=document.getElementById("db-filter-home-team-regex");R&&!R.value.trim()&&(R.value=xe.homeTeamRegex||""),Rn()}Zi(),Gl()}catch(e){console.error(e),alert("成績データの取得に失敗しました: "+e.message)}finally{Q()}}function Oe(e){return Qr(e,xl())}function Eo(e){const t=Oe(e.team_first);let n=0,a=0;if(e.score&&typeof e.score=="string"){const o=e.score.match(/\d+/g);if(o&&o.length>=2){const d=parseInt(o[0],10),i=parseInt(o[1],10);return t?(n=d,a=i):(n=i,a=d),{tr:n,or:a,isAntsFirst:t}}}const s=parseInt(e.runs_first??e.score_first??0,10)||0,r=parseInt(e.runs_second??e.score_second??0,10)||0;return t?(n=s,a=r):(n=r,a=s),{tr:n,or:a,isAntsFirst:t}}function El(e){const t=Oe(e.team_first);if(e.first_score_team)return Oe(e.first_score_team)?"scored":"conceded";if(e.first_scored!==void 0&&e.first_scored!==null){if(e.first_scored==="home"||e.first_scored===!0||e.first_scored===1)return"scored";if(e.first_scored==="opp"||e.first_scored===!1||e.first_scored===0)return"conceded"}const n=e.inning_scores||e.score_detail||e.innings;if(n&&typeof n=="string"&&n.includes("|")){const[r,o]=n.split("|"),d=r.split(/[,-]/).map(c=>parseInt(c.trim(),10)||0),i=o.split(/[,-]/).map(c=>parseInt(c.trim(),10)||0),l=Math.max(d.length,i.length);for(let c=0;c<l;c++){const u=d[c]||0,m=i[c]||0;if(u>0&&m===0)return t?"scored":"conceded";if(m>0&&u===0)return t?"conceded":"scored";if(u>0&&m>0)return t?"scored":"conceded"}}const{tr:a,or:s}=Eo(e);return a===0&&s===0?"unknown":a>0&&s===0?"scored":s>0&&a===0?"conceded":t?a>0?"scored":"conceded":s>0?"conceded":"scored"}function Gt(e){if(!e)return"";const t=String(e).split("T")[0].replace(/\//g,"-").split("-");if(t.length===3){const n=parseInt(t[0],10),a=parseInt(t[1],10),s=parseInt(t[2],10);if(!isNaN(n)&&!isNaN(a)&&!isNaN(s))return`${n}-${String(a).padStart(2,"0")}-${String(s).padStart(2,"0")}`}return""}function et(e){return String(e||"").replace(/髙/g,"高").replace(/[\s　]+/g,"").trim()}function _l(e){var c,u,m,g,y,h;const t=document.getElementById("db-filter-match-count");t&&(t.textContent=`${e}試合`);const n=document.getElementById("db-filter-active-chips");if(!n)return;const a=((c=document.getElementById("db-filter-date-from"))==null?void 0:c.value)||"",s=((u=document.getElementById("db-filter-date-to"))==null?void 0:u.value)||"",r=(((m=document.getElementById("db-filter-team-regex"))==null?void 0:m.value)||"").trim(),o=(((g=document.getElementById("db-filter-category"))==null?void 0:g.value)||"").trim(),d=((y=document.getElementById("db-filter-outcome"))==null?void 0:y.value)||"all",i=((h=document.getElementById("db-filter-first-score"))==null?void 0:h.value)||"all",l=[];(a||s)&&l.push(`${a||"〜"}〜${s||""}`),r&&l.push(`相手: ${r}`),o&&l.push(o),d==="win"?l.push("勝ち"):d==="loss"?l.push("負け"):d==="draw"&&l.push("引分"),i==="scored"?l.push("先制あり"):i==="conceded"&&l.push("先制され"),l.length===0?(n.innerHTML="",n.classList.add("hidden")):(n.innerHTML=l.map(f=>`<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200 whitespace-nowrap">${te(f)}</span>`).join(""),n.classList.remove("hidden"))}let jt={games:[],bStats:[],pStats:[]};function Rn(){var $,B;const e=document.getElementById("db-filter-home-team-regex"),t=document.getElementById("db-filter-home-team-regex-error"),n=en((e==null?void 0:e.value)??"");n.error?(t&&(t.textContent=`⚠️ 正規表現エラー: ${n.error}`,t.classList.remove("hidden")),e==null||e.classList.add("border-red-500"),$a||($a=en(xe.homeTeamRegex).regex||en(Ma(xe.homeTeamNames)).regex)):n.empty?(t&&(t.textContent="",t.classList.add("hidden")),e==null||e.classList.remove("border-red-500"),$a=en(xe.homeTeamRegex).regex||en(Ma(xe.homeTeamNames)).regex):(t&&(t.textContent="",t.classList.add("hidden")),e==null||e.classList.remove("border-red-500"),$a=n.regex);const a=document.getElementById("db-filter-date-from").value,s=document.getElementById("db-filter-date-to").value,r=document.getElementById("db-filter-team-regex").value,o=document.getElementById("db-filter-category").value,d=(($=document.getElementById("db-filter-outcome"))==null?void 0:$.value)||"all",i=((B=document.getElementById("db-filter-first-score"))==null?void 0:B.value)||"all";let l=null;if(r)try{l=new RegExp(r,"i")}catch{}const c=o?o.split(/[,、]/).map(k=>k.trim()).filter(k=>k):[],u=qt.filter(k=>{const _=(k.team_first||"").trim(),x=(k.team_second||"").trim(),I=(k.title||"")+(k.category||"");if(_==="ありんこ"||_==="アントス"||x==="ありんこ"||x==="アントス"||I.includes("紅白")||_.includes("紅白")||x.includes("紅白"))return!1;const w=Oe(k.team_first),C=Oe(k.team_second);if(w&&C||!w&&!C)return!1;const D=Gt(k.date);if((a||s)&&!D||a&&D<a||s&&D>s||c.length>0&&!c.some(N=>(k.title||"").includes(N)||(k.category||"").includes(N)))return!1;if(l){const N=w?x:_;if(!l.test(N))return!1}if(d!=="all"){const{tr:N,or:P}=Eo(k);if(d==="win"&&N<=P||d==="loss"&&N>=P||d==="draw"&&N!==P)return!1}if(i!=="all"){const N=El(k);if(i==="scored"&&N!=="scored"||i==="conceded"&&N!=="conceded")return!1}return!0}),m=document.getElementById("db-filter-home-team-regex-matched");if(m){const k=new Set;u.forEach(x=>{Oe(x.team_first)?k.add((x.team_first||"").trim()):Oe(x.team_second)&&k.add((x.team_second||"").trim())});const _=Array.from(k).filter(Boolean).sort((x,I)=>x.localeCompare(I));if(_.length===0)m.className="text-[10px] text-amber-700 font-bold mt-1 truncate",m.textContent="一致チーム: なし (0試合)";else{const x=_.join(", ");m.className="text-[10px] text-emerald-700 font-semibold mt-1 truncate",m.title=`${x} (${u.length}試合)`,m.textContent=`一致チーム: ${x} (${u.length}試合)`}}_l(u.length);const g=new Set(u.map(k=>String(k.id))),y=Ut.length>0?Ut:Jt,h=Array.isArray(y)&&y.length>0?_o(y):null,f=Il(u,h),p=new Map((yt||[]).map(k=>[String(k.id),k])),b=xn.filter(k=>g.has(String(k.game_id))&&si(k,f,p)),v=kn.filter(k=>g.has(String(k.game_id))&&si(k,f,p)),E=Sl(u,f,h);jt={games:u,bStats:b,pStats:v,fStats:E},eo("all"),kl(u,b,v),So(),Io(),Mn(),la(!0)}function $l(e,t,n){const a=String((e==null?void 0:e.cd)||"").split("=");let s=0,r=0;for(const o of a)/^I([tb])(\d+)$/.test(o)?s=o[1]==="t"?0:1:/^(Ep|Kp)/.test(o)&&(s===0?n:t)&&r++;return r}function _o(e){const t=new Map,n=new Map;return(e||[]).forEach(a=>{if(!a)return;a.gid!==void 0&&a.gid!==null&&t.set(String(a.gid),a);const s=`${Gt(a.date)}__${(a.tn||"").trim()}__${(a.bn||"").trim()}`;n.has(s)||n.set(s,a)}),{detailByGid:t,detailByKey:n}}function Vi(e,t,n){if(!e)return null;const a=Gt(e.date),s=t.get(String(e.id));if(s){const o=Gt(s.date);if(!a||!o||a===o)return s}const r=`${a}__${(e.team_first||"").trim()}__${(e.team_second||"").trim()}`;return n.get(r)||null}function Il(e,t=null){const n=new Map,a=Ut.length>0?Ut:Jt;if(!Array.isArray(a)||a.length===0||!Array.isArray(e)||e.length===0)return n;const{detailByGid:s,detailByKey:r}=t||_o(a),o=new Map((yt||[]).map(d=>[String(d.id),d]));return e.forEach(d=>{var E,$,B,k,_;const i=Vi(d,s,r);if(!i)return;let l=Oe(i.tn||d.team_first),c=Oe(i.bn||d.team_second);if(l===c&&(l=Oe(d.team_first),c=Oe(d.team_second)),l===c)return;const u=l?0:1,m=nt(i.cf,{}),g=nt(i.te,[]),y=nt(i.pl,[]),h=Array.isArray(g)&&((E=g[u])==null?void 0:E.id)!=null?g[u].id:((B=($=m==null?void 0:m.gteams)==null?void 0:$[u])==null?void 0:B.id)??null,f=new Map;Array.isArray(y)&&y.forEach(x=>{const I=parseInt(x.id??x.pid,10);!isNaN(I)&&I>0&&f.set(String(I),ps(x))});const p=new Set,b=(_=(k=m==null?void 0:m.gteams)==null?void 0:k[u])==null?void 0:_.players;if(Array.isArray(b)&&b.forEach(x=>{const I=parseInt((x==null?void 0:x.id)??(x==null?void 0:x.pid),10);!isNaN(I)&&I>0&&p.add(String(I))}),h!=null){const x=I=>{Array.isArray(I)&&I.forEach(w=>{if((w==null?void 0:w.tid)!=null&&String(w.tid)!==String(h))return;const C=parseInt(w==null?void 0:w.pid,10);!isNaN(C)&&C>0&&p.add(String(C))})};x(i.fld),x(i.cat)}if(p.size===0)return;const v=new Set;p.forEach(x=>{var C;const I=f.get(x);I&&I!=="不明"&&v.add(et(I));const w=(C=o.get(x))==null?void 0:C.name;w&&w!=="不明"&&v.add(et(w))}),n.set(String(d.id),{allowedPids:p,allowedNormNames:v,homeTid:h,homeSide:u})}),n}function si(e,t,n){var r;const a=t.get(String(e.game_id));if(!a||a.allowedPids.has(String(e.player_id)))return!0;const s=(r=n.get(String(e.player_id)))==null?void 0:r.name;return!!(s&&a.allowedNormNames.has(et(s)))}function Sl(e,t=null,n=null){const a=Ut.length>0?Ut:Jt;if(!Array.isArray(a)||a.length===0||!Array.isArray(e)||e.length===0)return[];const{detailByGid:s,detailByKey:r}=n||_o(a),o=new Map,d=new Map;(yt||[]).forEach(l=>{o.set(String(l.id),l);const c=et(l.name);c&&!d.has(c)&&d.set(c,l)});const i=[];return e.forEach(l=>{const c=Vi(l,s,r);if(!c)return;const u=Array.isArray(c.fld)?c.fld:[],m=Array.isArray(c.cat)?c.cat:[];if(u.length===0&&m.length===0)return;const g=(t==null?void 0:t.get(String(l.id)))||null,y=Oe(c.tn||l.team_first),h=Oe(c.bn||l.team_second);let f=(g==null?void 0:g.homeTid)??null;if(f==null){const _=nt(c.te,[]);(y&&!h||!y&&h)&&Array.isArray(_)&&_.length>=2&&(f=y?_[0].id:_[1].id)}const p=nt(c.pl,[]),b=new Map;Array.isArray(p)&&p.forEach(_=>{const x=parseInt(_.id??_.pid,10);!isNaN(x)&&x>0&&b.set(x,ps(_))});const v=_=>{const x=parseInt(_,10),I=o.get(String(x));if(I)return{id:I.id,name:I.name};const w=b.get(x)||"",C=w?d.get(et(w)):null;return C?{id:C.id,name:C.name}:{id:x,name:w||"不明"}},E=(_,x)=>{const I=f!=null&&(_==null?void 0:_.tid)!=null&&String(_.tid)===String(f);if(f!=null&&(_==null?void 0:_.tid)!=null&&!I)return!1;if(g&&!I){if(g.allowedPids.has(String(x)))return!0;const w=v(x).name;return!!(w&&g.allowedNormNames.has(et(w)))}return!0},$=new Map,B=_=>{const x=v(_),I=String(x.id);return $.has(I)||$.set(I,{player_id:x.id,player_name:x.name,game_id:l.id,po:0,assists:0,errors:0,chances:0,dp:0,pb:0,positions:new Set}),$.get(I)},k=new Set;if(u.forEach(_=>{const x=parseInt(_.pid,10);if(isNaN(x)||x<=0||!Array.isArray(_.st)||!E(_,x))return;const I=B(x),w=parseInt(_.st[0],10),C=Ji[w]||"";C&&I.positions.add(C),w===1&&k.add(String(I.player_id)),I.po+=parseInt(_.st[2],10)||0,I.assists+=parseInt(_.st[3],10)||0,I.errors+=parseInt(_.st[4],10)||0,I.dp+=parseInt(_.st[5],10)||0}),m.length>0)m.forEach(_=>{const x=parseInt(_.pid,10);if(isNaN(x)||x<=0||!Array.isArray(_.st)||!E(_,x))return;const I=B(x);I.positions.add("キャッチャー"),I.pb+=parseInt(_.st[0],10)||0});else if(k.size===1&&c.cd){const _=Array.from(k)[0],x=$.get(_);x&&(x.pb+=$l(c,y,h))}$.forEach(_=>{_.chances=_.po+_.assists+_.errors,_.positions=Array.from(_.positions),i.push(_)})}),i}function zi(e,t){return e?t==="pitcher"?(e.outs||0)>0||(e.batters_faced||0)>0:t==="fielder"?(e.chances||0)>0||(e.pb||0)>0||(e.dp||0)>0||Array.isArray(e.positions)&&e.positions.length>0:(e.plate_appearances||0)>0||(e.at_bats||0)>0:!1}function Zr(e){const t=e==="pitcher"?jt.pStats:e==="fielder"?jt.fStats:jt.bStats,n=new Set,a=new Map;(t||[]).forEach(o=>{zi(o,e)&&(n.add(String(o.player_id)),o.player_name&&a.set(String(o.player_id),o.player_name))});const s=new Map((yt||[]).map(o=>[String(o.id),o])),r=Array.from(n).map(o=>s.get(o)||{id:o,name:a.get(o)||"不明"}).sort((o,d)=>o.name.localeCompare(d.name));return{activeIds:n,players:r}}function eo(e="all"){var t,n;if(e==="all"||e==="ps"){const a=document.getElementById("ps-player");if(a){const s=((t=document.getElementById("ps-role"))==null?void 0:t.value)||"batter",{activeIds:r,players:o}=Zr(s),d=a.value;a.innerHTML=o.map(i=>`<option value="${i.id}">${te(i.name)}</option>`).join(""),d&&r.has(String(d))&&(a.value=d)}}if(e==="all"||e==="comp"){const a=document.getElementById("comp-players-list");if(a){const s=((n=document.getElementById("comp-role"))==null?void 0:n.value)||"batter",{players:r}=Zr(s),o=new Set(Array.from(document.querySelectorAll(".comp-player-cb:checked")).map(d=>d.value));a.innerHTML=r.length===0?'<div class="col-span-full text-xs text-gray-400">対象条件に出場した選手データがありません</div>':r.map(d=>`<label class="flex items-center gap-1.5 min-h-[38px] px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-semibold cursor-pointer hover:bg-blue-50/40"><input type="checkbox" value="${d.id}" class="comp-player-cb rounded text-blue-600 shrink-0" ${o.has(String(d.id))?"checked":""}><span class="truncate">${te(d.name)}</span></label>`).join("")}}}function kl(e,t,n){document.getElementById("summary-games").textContent=e.length;const a=t.reduce((c,u)=>c+(u.at_bats||0),0),s=t.reduce((c,u)=>c+(u.hits||0),0),r=a>0?(s/a).toFixed(3).replace(/^0/,""):".000";document.getElementById("summary-avg").textContent=r;const o=t.reduce((c,u)=>c+(u.runs||0),0);document.getElementById("summary-runs").textContent=o;const d=n.reduce((c,u)=>c+(u.earned_runs||0),0),i=n.reduce((c,u)=>c+(u.outs||0),0),l=i>0?(d*7/(i/3)).toFixed(2):"0.00";document.getElementById("summary-era").textContent=l,Bl(e,t,n)}let ri=!1;function $s(){return ri||window.Chart?Promise.resolve():new Promise((e,t)=>{const n=document.createElement("script");n.src="https://cdn.jsdelivr.net/npm/chart.js",n.onload=()=>{ri=!0,e()},n.onerror=t,document.head.appendChild(n)})}async function Bl(e,t,n){await $s(),Object.values(Qa).forEach(w=>w.destroy()),Qa={};const a={};e.forEach(w=>{const C=w.date?w.date.split("T")[0]:"";if(!C)return;const D=C.substring(0,7);a[D]||(a[D]={atBats:0,hits:0,runs:0,strikeOuts:0,hitsAllowed:0,walksAllowed:0,strikes:0,pitchCount:0,earnedRuns:0,outs:0})}),t.forEach(w=>{const C=e.find(N=>N.id===w.game_id);if(!C||!C.date)return;const D=C.date.split("T")[0].substring(0,7);a[D]&&(a[D].atBats+=w.at_bats||0,a[D].hits+=w.hits||0,a[D].runs+=w.runs||0)}),n.forEach(w=>{const C=e.find(N=>N.id===w.game_id);if(!C||!C.date)return;const D=C.date.split("T")[0].substring(0,7);a[D]&&(a[D].strikeOuts+=w.strike_outs||0,a[D].hitsAllowed+=w.hits_allowed||0,a[D].walksAllowed+=w.walks_allowed||0,a[D].strikes+=w.strikes||0,a[D].pitchCount+=w.pitch_count||0,a[D].earnedRuns+=w.earned_runs||0,a[D].outs+=w.outs||0)});const s=Object.keys(a).sort();let r=0,o=0,d=0,i=0;const l=[],c=[],u=[],m=[],g=[],y=[],h=[],f=[];s.forEach(w=>{r+=a[w].atBats,o+=a[w].hits,l.push(r>0?o/r:0),c.push(a[w].runs),u.push(a[w].strikeOuts),m.push(a[w].hitsAllowed),g.push(a[w].walksAllowed),y.push(a[w].pitchCount>0?(a[w].strikes/a[w].pitchCount*100).toFixed(1):0);const C=a[w].earnedRuns,N=a[w].outs/3;f.push(N>0?C*7/N:0),d+=a[w].earnedRuns,i+=a[w].outs;const P=i/3;h.push(P>0?d*7/P:0)});const p={labels:{boxWidth:10,padding:8,font:{size:10}}},b={font:{size:10}};Qa.batting=new window.Chart(document.getElementById("chart-batting-monthly").getContext("2d"),{type:"bar",data:{labels:s,datasets:[{label:"月間得点",type:"bar",data:c,backgroundColor:"rgba(0, 165, 139, 0.75)",yAxisID:"y"},{label:"累積打率",type:"line",data:l,borderColor:"#1E2B7A",backgroundColor:"#1E2B7A",yAxisID:"y1"}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:p},scales:{x:{ticks:b},y:{position:"left",beginAtZero:!0,ticks:b},y1:{position:"right",beginAtZero:!0,min:0,max:1,ticks:b}}}}),Qa.pitching=new window.Chart(document.getElementById("chart-pitching-monthly").getContext("2d"),{type:"bar",data:{labels:s,datasets:[{label:"奪三振",data:u,backgroundColor:"rgba(30, 43, 122, 0.72)"},{label:"被安打",data:m,backgroundColor:"rgba(217, 119, 6, 0.7)"},{label:"与四死球",data:g,backgroundColor:"rgba(100, 116, 139, 0.55)"},{label:"S率(%)",type:"line",data:y,borderColor:"#4F46E5",backgroundColor:"#4F46E5",yAxisID:"y1"},{label:"累積防御率",type:"line",data:h,borderColor:"#C41E24",backgroundColor:"#C41E24",yAxisID:"y2"},{label:"月別防御率",type:"line",data:f,borderColor:"#00A58B",backgroundColor:"#00A58B",borderDash:[5,5],yAxisID:"y2"}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:p},scales:{x:{ticks:b},y:{position:"left",beginAtZero:!0,ticks:b},y1:{position:"right",beginAtZero:!0,min:0,max:100,grid:{drawOnChartArea:!1},ticks:b},y2:{position:"right",beginAtZero:!0,grid:{drawOnChartArea:!1},ticks:b}}}});const v=[],E=[],$=[],B=[],k=[];let _=0,x=0;e.forEach((w,C)=>{const D=w.date?w.date.split("T")[0]:"",{tr:N,or:P,isAntsFirst:U}=Eo(w),R=U?w.team_first:w.team_second,S=U?w.team_second:w.team_first,T=w.title||w.category||"試合";k.push({date:D,title:T,myTeam:R||"自チーム",oppTeam:S||"相手チーム",tr:N,or:P,isAntsFirst:U}),E.push(N),$.push(-P),N>P&&_++,x++,B.push(x>0?(_/x*100).toFixed(1):0),v.push([D?D.substring(5):`G${C+1}`,S||""])});const I=document.getElementById("chart-games-wl-wrap");I&&(I.style.minWidth=e.length>7?`${e.length*46}px`:""),Qa.games=new window.Chart(document.getElementById("chart-games-wl").getContext("2d"),{type:"bar",data:{labels:v,datasets:[{label:"得点",data:E,backgroundColor:"rgba(0, 165, 139, 0.8)"},{label:"失点",data:$,backgroundColor:"rgba(196, 30, 36, 0.78)"},{label:"累積勝率(%)",type:"line",data:B,borderColor:"#1E2B7A",backgroundColor:"#1E2B7A",yAxisID:"y1"}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:p,tooltip:{callbacks:{title:function(w){if(!w.length)return"";const C=w[0].dataIndex,D=k[C];return D?`${D.date} 【${D.title}】
${D.myTeam} vs ${D.oppTeam}`:""},label:function(w){const C=w.dataIndex,D=k[C],N=w.dataset.label||"";return N==="得点"?`得点 (${(D==null?void 0:D.myTeam)||"自チーム"}): ${w.raw} 点`:N==="失点"?`失点 (${(D==null?void 0:D.oppTeam)||"相手チーム"}): ${Math.abs(w.raw)} 点`:N==="累積勝率(%)"?`累積勝率: ${w.raw} %`:`${N}: ${w.raw}`}}}},scales:{x:{stacked:!0,ticks:b},y:{stacked:!0,position:"left",ticks:b},y1:{position:"right",beginAtZero:!0,min:0,max:100,ticks:b}}}})}function er(e){let t=0,n=0,a=0,s=0,r=0,o=0,d=0,i=0,l=0,c=0,u=0,m=0,g=0,y=0,h=0,f=0,p=0;e.forEach(U=>{const R=U.plate_appearances||0,S=U.at_bats||0,T=U.hits||0,A=U.doubles||0,H=U.triples||0,O=U.home_runs||0,q=U.walks||0,z=U.hit_by_pitch||0,L=U.strike_outs||U.strikeouts||0,j=U.sacrifice_flies||U.sac_flies||0,W=U.sacrifice_hits||U.sac_bunts||0,de=U.runs_batted_in||0,oe=U.runs||0,Z=U.stolen_bases||0;t+=R,n+=S,a+=T,m+=A,g+=H,u+=O,i+=q,l+=z,c+=L,y+=j,h+=W,r+=de,o+=oe,d+=Z,f+=U.scoring_position_at_bats||0,p+=U.scoring_position_hits||0;const le=(U.singles!==void 0?U.singles:Math.max(0,T-A-H-O))*1+A*2+H*3+O*4,ee=le>0?le:U.total_bases||0;s+=ee});const b=n>0?a/n:0,v=Math.round(b*1e3)/1e3,E=f>0?p/f:0,$=f>0?Math.round(E*1e3)/1e3:0,B=f>0?$:-1,k=f>0?$.toFixed(3).replace(/^0/,""):"-",_=n+i+l+y,x=_>0?(a+i+l)/_:t>0?(a+i+l)/t:0,I=Math.round(x*1e3)/1e3,w=n>0?s/n:0,C=Math.round(w*1e3)/1e3,D=Math.round((I+C)*1e3)/1e3,N=a+i+l,P=N>0?o/N:0;return{pa:t,ab:n,h:a,doubles:m,triples:g,hr:u,tb:s,sf:y,sh:h,bb:i,hbp:l,rbi:r,r:o,sb:d,so:c,ob:N,spAb:f,spH:p,spAvg:B,spAvgVal:$,spAvgStr:k,avg:v,obp:I,slg:C,ops:D,runRate:P,avgStr:v.toFixed(3).replace(/^0/,""),obpStr:I.toFixed(3).replace(/^0/,""),slgStr:C.toFixed(3).replace(/^0/,""),opsStr:D.toFixed(3),runRateStr:N>0?(P*100).toFixed(1)+"%":"0.0%",bbRate:t>0?(i+l)/t:0,soRate:t>0?c/t:0}}function tr(e){let t=0,n=0,a=0,s=0,r=0,o=0,d=0,i=0,l=0,c=0;e.forEach(f=>{t+=f.outs||0,n+=f.earned_runs||0,a+=f.hits_allowed||0,s+=(f.walks_allowed||0)+(f.hit_batters||0),r+=f.strike_outs||0,o+=f.batters_faced||0,d+=f.pitch_count||0,i+=f.strikes||0,l+=f.wins||0,c+=f.losses||0});const u=t/3,m=u>0?n*7/u:0,g=u>0?(a+s)/u:0,y=u>0?r*7/u:0,h=u>0?s*7/u:0;return{outs:t,er:n,h:a,bb:s,so:r,bf:o,pc:d,st:i,wins:l,losses:c,era:m,whip:g,k7:y,bb7:h,eraStr:m.toFixed(2),whipStr:g.toFixed(2),k7Str:y.toFixed(2),bb7Str:h.toFixed(2),kRate:o>0?r/o:0,bbRate:o>0?s/o:0,kbb:s>0?r/s:r>0?99.9:0,sRate:d>0?i/d:0}}function $o(e){let t=0,n=0,a=0,s=0,r=0,o=0;const d=new Set;(e||[]).forEach(g=>{o++,t+=g.po||0,n+=g.assists||0,a+=g.errors||0,s+=g.pb||0,r+=g.dp||0,Array.isArray(g.positions)&&g.positions.forEach(y=>d.add(y))});const i=t+n+a,l=i>0?(t+n)/i:0,c=i>0?Math.round(l*1e3)/1e3:-1,u=i>0?Math.round(l*1e3)/1e3:0,m=i>0?u.toFixed(3).replace(/^0/,""):"-";return{games:o,chances:i,po:t,a:n,e:a,pb:s,dp:r,positionsText:Array.from(d).join("・")||"-",fpct:c,fpctVal:u,fpctStr:m}}function Ra(e,t){return e==="pitcher"?tr(t):e==="fielder"?$o(t):er(t)}async function Io(){var i,l,c,u,m,g;await $s();const e=((i=document.getElementById("ps-mode"))==null?void 0:i.value)||"single",t=(l=document.getElementById("ps-player"))==null?void 0:l.value,n=((c=document.getElementById("ps-role"))==null?void 0:c.value)||"batter",a=((u=document.getElementById("ps-limit-games"))==null?void 0:u.value)||"5",s=((m=document.getElementById("ps-ma-unit"))==null?void 0:m.value)||"ab",r=parseInt(((g=document.getElementById("ps-ma-window"))==null?void 0:g.value)||"10",10),o=document.getElementById("ps-single-container"),d=document.getElementById("ps-all-container");if(e==="single")if(o==null||o.classList.remove("hidden"),d==null||d.classList.add("hidden"),t)Ll(t,n,a,s,r);else{const y=document.getElementById("ps-highlight-cards");y&&(y.innerHTML=""),At.rawGraph&&(At.rawGraph.destroy(),At.rawGraph=null),At.maGraph&&(At.maGraph.destroy(),At.maGraph=null);const h=document.getElementById("ps-game-count-label");h&&(h.textContent="対象全 0 試合");const f=document.getElementById("ps-game-tbody");f&&(f.innerHTML='<tr><td colspan="19" class="p-4 text-center text-gray-500">対象条件に出場した選手データがありません</td></tr>')}else o==null||o.classList.add("hidden"),d==null||d.classList.remove("hidden"),Nl(n,a,s,r)}function Wi(e,t){const{games:n,bStats:a,pStats:s,fStats:r}=jt;return(t==="batter"?a:t==="pitcher"?s:r||[]).filter(i=>i.player_id==e&&zi(i,t)).map(i=>{const l=n.find(c=>c.id===i.game_id);return{date:Gt(l==null?void 0:l.date)||(l==null?void 0:l.date)||"",game:l,stats:i}}).filter(i=>i.date).sort((i,l)=>{var c,u;return i.date.localeCompare(l.date)||(((c=i.game)==null?void 0:c.id)||0)-(((u=l.game)==null?void 0:u.id)||0)})}function Ll(e,t,n,a,s){var u,m;const r=((u=yt.find(g=>g.id==e))==null?void 0:u.name)||((m=(jt.fStats||[]).find(g=>g.player_id==e))==null?void 0:m.player_name)||"選手",o=Wi(e,t),d=Ra(t,o.map(g=>g.stats));let i=[...o];if(n!=="all"){const g=parseInt(n,10);i.length>g&&(i=i.slice(i.length-g))}const l=Ra(t,i.map(g=>g.stats));Al(r,t,l,d,i);const c=Ki(i,t,a,s);Cl(r,t,i),Tl(r,t,c,a,s),Dl(t,i)}function Al(e,t,n,a,s){const r=document.getElementById("ps-highlight-cards");if(r)if(t==="batter"){const o=n.avg-a.avg,d=(o>=0?"+":"")+o.toFixed(3).replace(/^0/,""),i=o>=.03,l=o<=-.05,c=i?"🔥 好調":l?"❄️ 不調":"⚖️ 安定",u=i?"bg-[#FEF2F2] text-[#C41E24] border-[#FECACA]":l?"bg-[#EEF1FA] text-[#1E2B7A] border-[#C7D2FE]":"bg-[#EDF1F7] text-[#4B5565] border-[#DCE3EE]";let m=0;for(let g=s.length-1;g>=0;g--){const y=s[g].stats.hits||0,h=s[g].stats.at_bats||0;if(y>0)m++;else if(h>0)break}r.innerHTML=`
            <div class="bg-white p-2.5 sm:p-3.5 rounded-xl shadow-sm border border-[#DCE3EE]">
                <div class="text-[11px] sm:text-xs text-[#5C6678] font-bold mb-1 flex justify-between items-center gap-1">
                    <span class="truncate">打率 (通算比)</span>
                    <span class="text-[10px] px-1.5 py-0.5 rounded border shrink-0 ${u}">${c}</span>
                </div>
                <div class="text-xl sm:text-2xl font-black text-[#1E2B7A] ants-tabular">${n.avgStr}</div>
                <div class="text-[11px] sm:text-xs ${o>=0?"text-[#C41E24]":"text-[#1E2B7A]"} font-bold mt-0.5 ants-tabular">
                    通算 (${a.avgStr}) 比: ${d}
                </div>
            </div>
            <div class="bg-white p-2.5 sm:p-3.5 rounded-xl shadow-sm border border-[#DCE3EE]">
                <div class="text-[11px] sm:text-xs text-[#5C6678] font-bold mb-1">OPS</div>
                <div class="text-xl sm:text-2xl font-black text-[#111827] ants-tabular">${n.opsStr}</div>
                <div class="text-[11px] sm:text-xs text-[#5C6678] mt-0.5 ants-tabular">出塁: <span class="font-bold text-[#111827]">${n.obpStr}</span> / 長打: <span class="font-bold text-[#111827]">${n.slgStr}</span></div>
            </div>
            <div class="bg-white p-2.5 sm:p-3.5 rounded-xl shadow-sm border border-[#DCE3EE]">
                <div class="text-[11px] sm:text-xs text-[#5C6678] font-bold mb-1">生還率 (R/OB)</div>
                <div class="text-xl sm:text-2xl font-black text-[#0A7A66] ants-tabular">${n.runRateStr}</div>
                <div class="text-[11px] sm:text-xs text-[#5C6678] mt-0.5 ants-tabular">出塁: <span class="font-bold text-[#111827]">${n.ob}</span> / 得点: <span class="font-bold text-[#0A7A66]">${n.r}</span></div>
            </div>
            <div class="bg-white p-2.5 sm:p-3.5 rounded-xl shadow-sm border border-[#DCE3EE]">
                <div class="text-[11px] sm:text-xs text-[#5C6678] font-bold mb-1">連続安打・打点</div>
                <div class="text-xl sm:text-2xl font-black text-[#111827] ants-tabular">${m}<span class="text-xs font-normal text-[#4B5565]">試合連続</span> <span class="text-xs font-bold text-[#4B5565]">(${n.h}H)</span></div>
                <div class="text-[11px] sm:text-xs text-[#5C6678] mt-0.5 ants-tabular">打点: <span class="font-bold text-[#111827]">${n.rbi}</span> / HR: <span class="font-bold text-[#C41E24]">${n.hr}</span></div>
            </div>
        `}else if(t==="pitcher"){const o=n.era-a.era,d=(o<=0?"":"+")+o.toFixed(2);r.innerHTML=`
            <div class="bg-white p-2.5 sm:p-3.5 rounded-xl shadow-sm border border-[#DCE3EE]">
                <div class="text-[11px] sm:text-xs text-[#5C6678] font-bold mb-1">防御率 (通算比)</div>
                <div class="text-xl sm:text-2xl font-black text-[#C41E24] ants-tabular">${n.eraStr}</div>
                <div class="text-[11px] sm:text-xs ${o<=0?"text-[#0A7A66]":"text-[#C41E24]"} font-bold mt-0.5 ants-tabular">
                    通算 (${a.eraStr}) 比: ${d}
                </div>
            </div>
            <div class="bg-white p-2.5 sm:p-3.5 rounded-xl shadow-sm border border-[#DCE3EE]">
                <div class="text-[11px] sm:text-xs text-[#5C6678] font-bold mb-1">WHIP</div>
                <div class="text-xl sm:text-2xl font-black text-[#1E2B7A] ants-tabular">${n.whipStr}</div>
                <div class="text-[11px] sm:text-xs text-[#5C6678] mt-0.5 ants-tabular">被安打: ${n.h} / 四死球: ${n.bb}</div>
            </div>
            <div class="bg-white p-2.5 sm:p-3.5 rounded-xl shadow-sm border border-[#DCE3EE]">
                <div class="text-[11px] sm:text-xs text-[#5C6678] font-bold mb-1">投球回・奪三振</div>
                <div class="text-xl sm:text-2xl font-black text-[#111827] ants-tabular">${(n.outs/3).toFixed(1)}<span class="text-xs font-normal text-[#5C6678]">回</span> ${n.so}<span class="text-xs font-normal text-[#5C6678]">K</span></div>
                <div class="text-[11px] sm:text-xs text-[#5C6678] mt-0.5 ants-tabular">K/7: <span class="font-bold text-[#111827]">${n.k7Str}</span></div>
            </div>
            <div class="bg-white p-2.5 sm:p-3.5 rounded-xl shadow-sm border border-[#DCE3EE]">
                <div class="text-[11px] sm:text-xs text-[#5C6678] font-bold mb-1">S率</div>
                <div class="text-xl sm:text-2xl font-black text-[#0A7A66] ants-tabular">${(n.sRate*100).toFixed(1)}%</div>
                <div class="text-[11px] sm:text-xs text-[#5C6678] mt-0.5 ants-tabular">球数: ${n.pc} (S: ${n.st})</div>
            </div>
        `}else{const o=n.chances>0&&a.chances>0,d=o?n.fpctVal-a.fpctVal:0,i=o?(d>=0?"+":"")+d.toFixed(3).replace(/^0/,""):"-";r.innerHTML=`
            <div class="bg-white p-2.5 sm:p-3.5 rounded-xl shadow-sm border border-[#DCE3EE]">
                <div class="text-[11px] sm:text-xs text-[#5C6678] font-bold mb-1">守備率 (通算比)</div>
                <div class="text-xl sm:text-2xl font-black text-[#1E2B7A] ants-tabular">${n.fpctStr}</div>
                <div class="text-[11px] sm:text-xs ${d>=0?"text-[#0A7A66]":"text-[#C41E24]"} font-bold mt-0.5 ants-tabular">
                    通算 (${a.fpctStr}) 比: ${i}
                </div>
            </div>
            <div class="bg-white p-2.5 sm:p-3.5 rounded-xl shadow-sm border border-[#DCE3EE]">
                <div class="text-[11px] sm:text-xs text-[#5C6678] font-bold mb-1">守備機会</div>
                <div class="text-xl sm:text-2xl font-black text-[#111827] ants-tabular">${n.chances}<span class="text-xs font-normal text-[#5C6678]">機会</span></div>
                <div class="text-[11px] sm:text-xs text-[#5C6678] mt-0.5 ants-tabular">刺殺: <span class="font-bold text-[#111827]">${n.po}</span> / 捕殺: <span class="font-bold text-[#111827]">${n.a}</span></div>
            </div>
            <div class="bg-white p-2.5 sm:p-3.5 rounded-xl shadow-sm border border-[#DCE3EE]">
                <div class="text-[11px] sm:text-xs text-[#5C6678] font-bold mb-1">失策・捕逸</div>
                <div class="text-xl sm:text-2xl font-black text-[#C41E24] ants-tabular">${n.e}<span class="text-xs font-normal text-[#5C6678]">E</span> / <span class="text-[#B45309]">${n.pb}</span><span class="text-xs font-normal text-[#5C6678]">PB</span></div>
                <div class="text-[11px] sm:text-xs text-[#5C6678] mt-0.5 ants-tabular">併殺: <span class="font-bold text-[#111827]">${n.dp}</span></div>
            </div>
            <div class="bg-white p-2.5 sm:p-3.5 rounded-xl shadow-sm border border-[#DCE3EE]">
                <div class="text-[11px] sm:text-xs text-[#5C6678] font-bold mb-1">出場・守備位置</div>
                <div class="text-xl sm:text-2xl font-black text-[#1E2B7A] ants-tabular">${n.games}<span class="text-xs font-normal text-[#5C6678]">試合</span></div>
                <div class="text-[11px] sm:text-xs text-[#5C6678] mt-0.5 truncate" title="${te(n.positionsText)}">${te(n.positionsText)}</div>
            </div>
        `}}function Ki(e,t,n,a){var r,o,d,i,l,c;const s=[];if(e.length===0)return s;if(n==="game")for(let u=0;u<e.length;u++){const m=Math.max(0,u-a+1),g=e.slice(m,u+1),y=g.map(b=>b.stats),h=Ra(t,y),f=e[u],p=Oe((r=f.game)==null?void 0:r.team_first)?(o=f.game)==null?void 0:o.team_second:(d=f.game)==null?void 0:d.team_first;s.push({label:`${f.date.substring(5)} vs ${p||""}`,date:f.date,windowSpan:`${m+1}〜${u+1}試合目 (${g.length}試合)`,calc:h,stats:y})}else for(let u=0;u<e.length;u++){let m=0;const g=[];for(let b=u;b>=0;b--){g.unshift(e[b]);const v=t==="batter"?e[b].stats.at_bats||0:t==="fielder"?e[b].stats.chances||0:1;if(m+=v,m>=a)break}const y=g.map(b=>b.stats),h=Ra(t,y),f=e[u],p=Oe((i=f.game)==null?void 0:i.team_first)?(l=f.game)==null?void 0:l.team_second:(c=f.game)==null?void 0:c.team_first;s.push({label:`${f.date.substring(5)} vs ${p||""}`,date:f.date,windowSpan:t==="batter"?`直近 ${h.ab} 打数`:t==="fielder"?`直近 ${h.chances} 機会`:`直近 ${g.length} 登板`,calc:h,stats:y})}return s}function Cl(e,t,n){At.rawGraph&&At.rawGraph.destroy();const a=document.getElementById("chart-ps-raw-stats");if(!a||n.length===0)return;const s=[],r=[];let o=[];n.forEach(i=>{var u,m,g;o.push(i.stats);const l=Oe((u=i.game)==null?void 0:u.team_first)?(m=i.game)==null?void 0:m.team_second:(g=i.game)==null?void 0:g.team_first;s.push(`${i.date.substring(5)} vs ${l||""}`);const c=Ra(t,o);r.push(c)});const d={position:"top",labels:{boxWidth:10,padding:8,font:{size:10}}};t==="batter"?At.rawGraph=new window.Chart(a.getContext("2d"),{type:"line",data:{labels:s,datasets:[{label:"打率",data:r.map(i=>i.avg),borderColor:"#1E2B7A",backgroundColor:"#1E2B7A",tension:.2},{label:"出塁率",data:r.map(i=>i.obp),borderColor:"#00A58B",backgroundColor:"#00A58B",tension:.2},{label:"OPS",data:r.map(i=>i.ops),borderColor:"#C41E24",backgroundColor:"#C41E24",borderDash:[4,4],tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:d},scales:{y:{min:0,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}}):t==="pitcher"?At.rawGraph=new window.Chart(a.getContext("2d"),{type:"line",data:{labels:s,datasets:[{label:"防御率",data:r.map(i=>i.era),borderColor:"#C41E24",backgroundColor:"#C41E24",tension:.2},{label:"WHIP",data:r.map(i=>i.whip),borderColor:"#1E2B7A",backgroundColor:"#1E2B7A",tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:d},scales:{y:{min:0,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}}):At.rawGraph=new window.Chart(a.getContext("2d"),{type:"line",data:{labels:s,datasets:[{label:"守備率",data:r.map(i=>i.fpctVal),borderColor:"#1E2B7A",backgroundColor:"#1E2B7A",tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:d},scales:{y:{min:0,max:1,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}})}function Tl(e,t,n,a,s){const r=document.getElementById("ps-ma-graph-subtitle");if(r){const l=a==="ab"?t==="fielder"?"守備機会":"打数/登板":"試合";r.textContent=`(${e} / ${s}${l})`}At.maGraph&&At.maGraph.destroy();const o=n.map(l=>l.label),d=document.getElementById("chart-ps-moving-avg");if(!d)return;const i={position:"top",labels:{boxWidth:10,padding:8,font:{size:10}}};t==="batter"?At.maGraph=new window.Chart(d.getContext("2d"),{type:"line",data:{labels:o,datasets:[{label:"打率",data:n.map(l=>l.calc.avg),borderColor:"#1E2B7A",backgroundColor:"#1E2B7A",tension:.2},{label:"出塁率",data:n.map(l=>l.calc.obp),borderColor:"#00A58B",backgroundColor:"#00A58B",tension:.2},{label:"OPS",data:n.map(l=>l.calc.ops),borderColor:"#C41E24",backgroundColor:"#C41E24",borderDash:[4,4],tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:i},scales:{y:{min:0,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}}):t==="pitcher"?At.maGraph=new window.Chart(d.getContext("2d"),{type:"line",data:{labels:o,datasets:[{label:"防御率",data:n.map(l=>l.calc.era),borderColor:"#C41E24",backgroundColor:"#C41E24",tension:.2},{label:"WHIP",data:n.map(l=>l.calc.whip),borderColor:"#1E2B7A",backgroundColor:"#1E2B7A",tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:i},scales:{y:{min:0,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}}):At.maGraph=new window.Chart(d.getContext("2d"),{type:"line",data:{labels:o,datasets:[{label:"守備率",data:n.map(l=>l.calc.fpctVal),borderColor:"#1E2B7A",backgroundColor:"#1E2B7A",tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:i},scales:{y:{min:0,max:1,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}})}function Dl(e,t){const n=document.getElementById("ps-game-thead"),a=document.getElementById("ps-game-tbody"),s=document.getElementById("ps-game-count-label");if(!n||!a)return;s&&(s.textContent=`${t.length}試合（最新順）`);const r=[...t].reverse();e==="batter"?(n.innerHTML=`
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
        `,a.innerHTML=r.map(o=>{var S,T,A,H,O;const d=o.stats,i=Oe((S=o.game)==null?void 0:S.team_first)?(T=o.game)==null?void 0:T.team_second:(A=o.game)==null?void 0:A.team_first,l=d.plate_appearances||0,c=d.at_bats||0,u=d.hits||0,m=d.doubles||0,g=d.triples||0,y=d.home_runs||0,h=d.singles!==void 0?d.singles:Math.max(0,u-m-g-y),f=d.runs_batted_in||0,p=d.runs||0,b=d.walks||0,v=d.hit_by_pitch||0,E=d.strikeouts||d.strike_outs||0,$=d.sacrifice_flies||d.sac_flies||0,B=(d.sacrifice_hits||d.sac_bunts||0)+$,k=d.stolen_bases||0,_=d.errors??(((O=(H=jt.fStats)==null?void 0:H.find(q=>q.player_id==d.player_id&&q.game_id==d.game_id))==null?void 0:O.errors)||0),x=c>0?(u/c).toFixed(3).replace(/^0/,""):".000",I=c+b+v+$,w=I>0?(u+b+v)/I:l>0?(u+b+v)/l:0,C=Math.round(w*1e3)/1e3;C.toFixed(3).replace(/^0/,"");const D=h+m*2+g*3+y*4,N=D>0?D:d.total_bases||0,P=c>0?N/c:0,U=Math.round(P*1e3)/1e3;U.toFixed(3).replace(/^0/,"");const R=(Math.round((C+U)*1e3)/1e3).toFixed(3);return`
                <tr class="hover:bg-gray-50">
                    <td class="p-2 border font-bold bg-white dash-sticky-col">${o.date}</td>
                    <td class="p-2 border">${te(i||"不明")}</td>
                    <td class="p-2 border text-center">${l}</td>
                    <td class="p-2 border text-center font-bold">${c}</td>
                    <td class="p-2 border text-center text-green-600 font-bold ${u>0?"bg-green-50":""}">${u}</td>
                    <td class="p-2 border text-center">${h}</td>
                    <td class="p-2 border text-center">${m}</td>
                    <td class="p-2 border text-center">${g}</td>
                    <td class="p-2 border text-center text-red-600 font-bold ${y>0?"bg-red-50":""}">${y}</td>
                    <td class="p-2 border text-center font-bold">${f}</td>
                    <td class="p-2 border text-center">${p}</td>
                    <td class="p-2 border text-center">${b}</td>
                    <td class="p-2 border text-center">${v}</td>
                    <td class="p-2 border text-center text-gray-500">${E}</td>
                    <td class="p-2 border text-center">${B}</td>
                    <td class="p-2 border text-center">${k}</td>
                    <td class="p-2 border text-center text-gray-500">${_}</td>
                    <td class="p-2 border text-center font-black text-red-600">${x}</td>
                    <td class="p-2 border text-center font-bold text-purple-700 bg-purple-50">${R}</td>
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
        `,a.innerHTML=r.map(o=>{var k,_,x;const d=o.stats,i=Oe((k=o.game)==null?void 0:k.team_first)?(_=o.game)==null?void 0:_.team_second:(x=o.game)==null?void 0:x.team_first,l=d.outs||0,c=`${Math.floor(l/3)}${l%3!==0?"."+l%3:""}`,u=d.pitch_count||0,m=d.strikes||0,g=d.hits_allowed||0,y=d.home_runs_allowed||0,h=d.walks_allowed||0,f=d.hit_batters||0,p=d.strike_outs||0,b=d.runs_allowed||0,v=d.earned_runs||0,E=l/3,$=E>0?(v*7/E).toFixed(2):"0.00",B=E>0?((g+h)/E).toFixed(2):"0.00";return`
                <tr class="hover:bg-gray-50">
                    <td class="p-2 border font-bold bg-white dash-sticky-col">${o.date}</td>
                    <td class="p-2 border">${te(i||"不明")}</td>
                    <td class="p-2 border text-center font-bold">${c}</td>
                    <td class="p-2 border text-center">${u} (${m})</td>
                    <td class="p-2 border text-center">${g}</td>
                    <td class="p-2 border text-center text-red-600">${y}</td>
                    <td class="p-2 border text-center">${h}</td>
                    <td class="p-2 border text-center">${f}</td>
                    <td class="p-2 border text-center text-green-600 font-bold">${p}</td>
                    <td class="p-2 border text-center text-red-600">${b}</td>
                    <td class="p-2 border text-center text-red-600 font-bold">${v}</td>
                    <td class="p-2 border text-center font-black text-red-600">${$}</td>
                    <td class="p-2 border text-center font-bold text-blue-600">${B}</td>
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
        `,a.innerHTML=r.map(o=>{var c,u,m;const d=o.stats,i=Oe((c=o.game)==null?void 0:c.team_first)?(u=o.game)==null?void 0:u.team_second:(m=o.game)==null?void 0:m.team_first,l=$o([d]);return`
                <tr class="hover:bg-gray-50">
                    <td class="p-2 border font-bold bg-white dash-sticky-col">${o.date}</td>
                    <td class="p-2 border">${te(i||"不明")}</td>
                    <td class="p-2 border text-xs">${te(l.positionsText)}</td>
                    <td class="p-2 border text-center font-bold">${l.chances}</td>
                    <td class="p-2 border text-center">${l.po}</td>
                    <td class="p-2 border text-center">${l.a}</td>
                    <td class="p-2 border text-center ${l.e>0?"text-red-600 font-bold bg-red-50":""}">${l.e}</td>
                    <td class="p-2 border text-center ${l.pb>0?"text-amber-700 font-bold bg-amber-50":""}">${l.pb}</td>
                    <td class="p-2 border text-center">${l.dp}</td>
                    <td class="p-2 border text-center font-black text-indigo-700 bg-indigo-50">${l.fpctStr}</td>
                </tr>
            `}).join(""))}function Nl(e,t,n,a){const s=document.getElementById("ps-all-title"),r=document.getElementById("ps-all-subtitle"),o=document.getElementById("ps-all-thead"),d=document.getElementById("ps-all-tbody");if(!o||!d)return;const i=t==="all"?"全試合":`直近${t}試合`,l=e==="batter"?"打撃":e==="pitcher"?"投手":"守備",c=n==="ab"?e==="fielder"?"守備機会":"打数/登板":"試合";s&&(s.textContent=`👥 全選手一覧 (${l})`),r&&(r.textContent=`${i} / 移動平均: ${a}${c} (列タップで並替)`);const{players:u}=Zr(e),m=u.map(h=>{const f=Wi(h.id,e);if(f.length===0)return null;let p=[...f];if(t!=="all"){const $=parseInt(t,10);p.length>$&&(p=p.slice(p.length-$))}const b=Ra(e,p.map($=>$.stats)),v=Ki(p,e,n,a),E=v.length>0?v[v.length-1].calc:b;return{player:h,name:h.name,gameCount:p.length,calcPeriod:b,latestMa:E,ab:b.ab,h:b.h,hr:b.hr,rbi:b.rbi,r:b.r,bb:(b.bb||0)+(b.hbp||0),avg:b.avg,obp:b.obp,slg:b.slg,ops:b.ops,runRate:b.runRate,maAvg:E.avg,maOps:E.ops,outs:b.outs,so:b.so,pBb:b.bb,wins:b.wins,losses:b.losses,era:b.era,whip:b.whip,maEra:E.era,maWhip:E.whip,chances:b.chances,po:b.po,a:b.a,e:b.e,pb:b.pb,dp:b.dp,fpct:b.fpct,maFpct:E.fpct}}).filter(Boolean),g=va[e];m.sort((h,f)=>{let p=h[g.key],b=f[g.key];return p===void 0&&(p=0),b===void 0&&(b=0),typeof p=="string"?g.order==="asc"?p.localeCompare(b):b.localeCompare(p):g.order==="asc"?p-b:b-p});const y=h=>g.key===h?g.order==="asc"?" ▲":" ▼":"";e==="batter"?(o.innerHTML=`
            <tr>
                <th class="p-2 border cursor-pointer select-none hover:bg-gray-200 bg-gray-100 dash-sticky-col" data-ps-sort="name">選手<span>${y("name")}</span></th>
                <th class="p-2 border text-center cursor-pointer select-none hover:bg-gray-200" data-ps-sort="gameCount">試合<span>${y("gameCount")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="ab">打数<span>${y("ab")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="h">安打<span>${y("h")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="hr">HR<span>${y("hr")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="rbi">打点<span>${y("rbi")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 text-green-700 font-bold" data-ps-sort="r">得点<span>${y("r")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 text-blue-700 font-bold" data-ps-sort="bb">四死球<span>${y("bb")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-red-600" data-ps-sort="avg">打率<span>${y("avg")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-blue-600" data-ps-sort="obp">出塁率<span>${y("obp")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-teal-600" data-ps-sort="slg">長打率<span>${y("slg")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-purple-600" data-ps-sort="ops">OPS<span>${y("ops")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-amber-600" data-ps-sort="runRate">生還率<span>${y("runRate")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-blue-600" data-ps-sort="maAvg">移動打率<span>${y("maAvg")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-indigo-600" data-ps-sort="maOps">移動OPS<span>${y("maOps")}</span></th>
            </tr>
        `,d.innerHTML=m.length===0?'<tr><td colspan="15" class="p-4 text-center text-gray-500">該当する選手データがありません</td></tr>':m.map(h=>`
            <tr class="hover:bg-gray-50">
                <td class="p-2 border font-bold text-gray-800 bg-white dash-sticky-col">${te(h.player.name)}</td>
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
                <th class="p-2 border cursor-pointer select-none hover:bg-gray-200 bg-gray-100 dash-sticky-col" data-ps-sort="name">選手<span>${y("name")}</span></th>
                <th class="p-2 border text-center cursor-pointer select-none hover:bg-gray-200" data-ps-sort="gameCount">登板<span>${y("gameCount")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 text-green-700 font-bold" data-ps-sort="wins">勝<span>${y("wins")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 text-red-600 font-bold" data-ps-sort="losses">負<span>${y("losses")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="outs">投球回<span>${y("outs")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="so">奪三振<span>${y("so")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="pBb">与四死<span>${y("pBb")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-red-600" data-ps-sort="era">防御率<span>${y("era")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-blue-600" data-ps-sort="whip">WHIP<span>${y("whip")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-red-500" data-ps-sort="maEra">移動防御率<span>${y("maEra")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-blue-500" data-ps-sort="maWhip">移動WHIP<span>${y("maWhip")}</span></th>
            </tr>
        `,d.innerHTML=m.length===0?'<tr><td colspan="11" class="p-4 text-center text-gray-500">該当する選手データがありません</td></tr>':m.map(h=>`
            <tr class="hover:bg-gray-50">
                <td class="p-2 border font-bold text-gray-800 bg-white dash-sticky-col">${te(h.player.name)}</td>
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
                <th class="p-2 border cursor-pointer select-none hover:bg-gray-200 bg-gray-100 dash-sticky-col" data-ps-sort="name">選手<span>${y("name")}</span></th>
                <th class="p-2 border text-center cursor-pointer select-none hover:bg-gray-200" data-ps-sort="gameCount">試合<span>${y("gameCount")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="chances">守備機会<span>${y("chances")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="po">刺殺<span>${y("po")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="a">捕殺<span>${y("a")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 text-red-600" data-ps-sort="e">失策<span>${y("e")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 text-amber-700" data-ps-sort="pb">捕逸<span>${y("pb")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200" data-ps-sort="dp">併殺<span>${y("dp")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-indigo-700" data-ps-sort="fpct">守備率<span>${y("fpct")}</span></th>
                <th class="p-2 border text-right cursor-pointer select-none hover:bg-gray-200 font-bold text-indigo-500" data-ps-sort="maFpct">移動守備率<span>${y("maFpct")}</span></th>
            </tr>
        `,d.innerHTML=m.length===0?'<tr><td colspan="10" class="p-4 text-center text-gray-500">該当する守備データがありません</td></tr>':m.map(h=>`
            <tr class="hover:bg-gray-50">
                <td class="p-2 border font-bold text-gray-800 bg-white dash-sticky-col">${te(h.player.name)}</td>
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
        `).join("")),o.querySelectorAll("th[data-ps-sort]").forEach(h=>{h.addEventListener("click",()=>{const f=h.dataset.psSort;va[e].key===f?va[e].order=va[e].order==="asc"?"desc":"asc":(va[e].key=f,va[e].order=f==="era"||f==="whip"||f==="maEra"||f==="maWhip"||f==="e"||f==="pb"||f==="name"?"asc":"desc"),Io()})})}function Ml(){var c,u,m,g,y,h;const e=((c=document.getElementById("ps-mode"))==null?void 0:c.value)||"single",t=((u=document.getElementById("ps-role"))==null?void 0:u.value)||"batter",n=(m=document.getElementById("ps-player"))==null?void 0:m.value,a=((g=yt.find(f=>f.id==n))==null?void 0:g.name)||"全選手";let s="\uFEFF",r=`ants_stats_${e}_${t}_${a}_${new Date().toISOString().substring(0,10)}.csv`,o=null;if(e==="single"?o=(y=document.querySelector("#ps-game-tbody"))==null?void 0:y.closest("table"):o=(h=document.querySelector("#ps-all-tbody"))==null?void 0:h.closest("table"),!o){alert("出力対象のテーブルが見つかりません。");return}Array.from(o.querySelectorAll("tr")).forEach(f=>{const b=Array.from(f.querySelectorAll("th, td")).map(v=>`"${v.textContent.trim().replace(/"/g,'""')}"`).join(",");s+=b+`
`});const i=new Blob([s],{type:"text/csv;charset=utf-8;"}),l=document.createElement("a");l.href=URL.createObjectURL(i),l.download=r,l.click(),URL.revokeObjectURL(l.href)}const oi={batter:[{key:"ops",label:"OPS"},{key:"avg",label:"打率"},{key:"spAvg",label:"得点圏打率"},{key:"obp",label:"出塁率"},{key:"slg",label:"長打率"},{key:"h",label:"安打"},{key:"tb",label:"塁打"},{key:"rbi",label:"打点"},{key:"r",label:"得点"},{key:"sb",label:"盗塁"},{key:"hr",label:"本塁打"},{key:"pa",label:"打席"},{key:"ab",label:"打数"},{key:"bb",label:"四球"},{key:"hbp",label:"死球"},{key:"name",label:"選手名"}],pitcher:[{key:"era",label:"防御率"},{key:"whip",label:"WHIP"},{key:"wins",label:"勝"},{key:"losses",label:"負"},{key:"outs",label:"アウト"},{key:"k7",label:"K/7"},{key:"bb7",label:"BB/7"},{key:"kRate",label:"奪三振率"},{key:"bbRate",label:"与四死球率"},{key:"sRate",label:"S率(%)"},{key:"kbb",label:"K/BB"},{key:"name",label:"選手名"}],fielder:[{key:"fpct",label:"守備率"},{key:"chances",label:"守備機会"},{key:"games",label:"試合"},{key:"po",label:"刺殺"},{key:"a",label:"捕殺"},{key:"e",label:"失策"},{key:"pb",label:"捕逸"},{key:"dp",label:"併殺"},{key:"name",label:"選手名"}]};let On="batter";function nr(e=On){const t=document.getElementById("ranking-mobile-sort"),n=document.getElementById("btn-ranking-sort-dir"),a=oi[e]||oi.batter,s=Fn[e]||{key:a[0].key,order:"desc"};t&&(t.innerHTML=a.map(r=>`<option value="${r.key}">${r.label}</option>`).join(""),t.value=s.key),n&&(n.textContent=s.order==="asc"?"↑ 昇順":"↓ 降順")}function Rl(e){return e==="era"||e==="whip"||e==="bb7"||e==="bbRate"||e==="e"||e==="pb"||e==="name"?"asc":"desc"}function So(){const{games:e,bStats:t,pStats:n,fStats:a}=jt,s=e?e.length:0,r=Ba(xe.regulationPaMultiplier),o=Math.round(s*r),d=document.getElementById("ranking-summary-info");d&&(d.textContent=`対象: ${s}試合 / 規定: ${o}打席 (×${r})`);const i=document.getElementById("ranking-mode-note");i&&(i.textContent=Zs?`規定＝${s}試合×${r}＝${o}打席（到達者を上位、未満を網掛けで下段に表示）`:`規定打席を考慮せず全打者を合算順位で表示中（規定基準: ${o}打席）`);const l={},c={},u={};t.forEach(m=>{l[m.player_id]||(l[m.player_id]=[]),l[m.player_id].push(m)}),n.forEach(m=>{c[m.player_id]||(c[m.player_id]=[]),c[m.player_id].push(m)}),(a||[]).forEach(m=>{u[m.player_id]||(u[m.player_id]=[]),u[m.player_id].push(m)}),Gs.batter=Object.keys(l).map(m=>{var y;const g=er(l[m]);return{name:((y=yt.find(h=>h.id==m))==null?void 0:y.name)||"不明",...g,meetsRegulation:g.pa>=o}}).filter(m=>m.pa>0),Gs.pitcher=Object.keys(c).map(m=>{var g;return{name:((g=yt.find(y=>y.id==m))==null?void 0:g.name)||"不明",...tr(c[m])}}).filter(m=>m.outs>0),Gs.fielder=Object.keys(u).map(m=>{var f,p;const g=u[m],y=$o(g);return{name:((f=yt.find(b=>b.id==m))==null?void 0:f.name)||((p=g[0])==null?void 0:p.player_name)||"不明",...y}}).filter(m=>m.chances>0||m.pb>0||m.dp>0),rs("batter"),rs("pitcher"),rs("fielder"),nr(On)}function ii(e,t,n=!1){!n&&Fn[e].key===t?Fn[e].order=Fn[e].order==="asc"?"desc":"asc":(Fn[e].key=t,Fn[e].order=Rl(t)),rs(e)}function Rr(e,t=!1){if(t)return'<span class="inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold bg-gray-300/80 text-gray-600 shrink-0">-</span>';let n="bg-gray-100 text-gray-600";return e===1?n="bg-amber-400 text-amber-950":e===2?n="bg-slate-300 text-slate-900":e===3&&(n="bg-orange-300 text-orange-950"),`<span class="inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-black shrink-0 ${n}">${e}</span>`}function rs(e){const t=Fn[e],n=Gs[e];if(n.sort((s,r)=>{if(e==="batter"&&Zs&&s.meetsRegulation!==r.meetsRegulation)return s.meetsRegulation?-1:1;if(e==="batter"&&t.key==="spAvg"){const l=(s.spAb||0)>0,c=(r.spAb||0)>0;if(l!==c)return l?-1:1}let o=s[t.key],d=r[t.key];if(typeof o=="string")return t.order==="asc"?o.localeCompare(d):d.localeCompare(o);const i=t.order==="asc"?o-d:d-o;return i!==0?i:e==="batter"&&t.key==="spAvg"?(r.spAb||0)-(s.spAb||0):e==="fielder"&&t.key==="fpct"?(r.chances||0)-(s.chances||0):0}),e==="batter"){const s=document.getElementById("ranking-batter-tbody");if(s)if(n.length===0)s.innerHTML='<tr><td colspan="16" class="p-4 text-center text-gray-500">該当する選手データがありません</td></tr>';else{const r="background-image: repeating-linear-gradient(135deg, #f3f4f6 0px, #f3f4f6 6px, #e5e7eb 6px, #e5e7eb 12px);";let o=!1,d=0;s.innerHTML=n.map(i=>{const l=Zs&&!i.meetsRegulation,c=l&&!o;l?o=!0:d++;const u=l?`border-b text-gray-500 ${c?"border-t-2 border-t-gray-300":""}`:"border-b hover:bg-gray-50",m=l?`style="${r}"`:"",g=l?`style="${r}"`:"",y=l?"":"bg-white",h=l?'<span class="ml-1 text-[10px] font-normal px-1 py-0.5 rounded bg-gray-300/80 text-gray-700 shrink-0">未満</span>':"",f=l?"font-bold text-gray-600":"font-bold text-red-600",p=l?"font-bold text-gray-600":"font-bold text-amber-700",b=l?"font-bold text-gray-600":"text-purple-700 font-bold bg-purple-50",v=l?"text-gray-600":"text-blue-600",E=l?"text-gray-600":"text-teal-600",$=`<td class="p-2 whitespace-nowrap ${p}" title="得点圏: ${i.spH}安打 / ${i.spAb}打数">${i.spAvgStr}${i.spAb>0?`<span class="ml-1 text-[10px] font-normal text-gray-500">(${i.spH}/${i.spAb})</span>`:""}</td>`;return`<tr class="${u}" ${m}><td class="p-2 font-bold dash-sticky-col ${y}" ${g}><div class="flex items-center gap-1.5">${Rr(d,l)}<span>${te(i.name)}</span>${h}</div></td><td class="p-2">${i.pa}</td><td class="p-2">${i.ab}</td><td class="p-2 ${f}">${i.avgStr}</td>${$}<td class="p-2 ${b}">${i.opsStr}</td><td class="p-2 ${v}">${i.obpStr}</td><td class="p-2 ${E}">${i.slgStr}</td><td class="p-2">${i.h}</td><td class="p-2">${i.tb}</td><td class="p-2">${i.bb}</td><td class="p-2">${i.hbp}</td><td class="p-2">${i.rbi}</td><td class="p-2">${i.r}</td><td class="p-2">${i.sb}</td><td class="p-2">${i.hr}</td></tr>`}).join("")}}else if(e==="pitcher"){const s=document.getElementById("ranking-pitcher-tbody");s&&(s.innerHTML=n.length===0?'<tr><td colspan="12" class="p-4 text-center text-gray-500">該当する選手データがありません</td></tr>':n.map((r,o)=>`<tr class="border-b hover:bg-gray-50"><td class="p-2 font-bold dash-sticky-col bg-white"><div class="flex items-center gap-1.5">${Rr(o+1)}<span>${te(r.name)}</span></div></td><td class="p-2 text-green-700 font-bold">${r.wins}</td><td class="p-2 text-red-600 font-bold">${r.losses}</td><td class="p-2">${r.outs}</td><td class="p-2 text-red-600 font-bold">${r.era.toFixed(2)}</td><td class="p-2">${r.whip.toFixed(2)}</td><td class="p-2">${r.k7.toFixed(2)}</td><td class="p-2">${r.bb7.toFixed(2)}</td><td class="p-2">${r.kRate.toFixed(3)}</td><td class="p-2">${r.bbRate.toFixed(3)}</td><td class="p-2">${(r.sRate*100).toFixed(1)}</td><td class="p-2">${r.kbb.toFixed(2)}</td></tr>`).join(""))}else{const s=document.getElementById("ranking-fielder-tbody");s&&(s.innerHTML=n.length===0?'<tr><td colspan="9" class="p-4 text-center text-gray-500">該当する守備データがありません</td></tr>':n.map((r,o)=>`<tr class="border-b hover:bg-gray-50"><td class="p-2 font-bold dash-sticky-col bg-white"><div class="flex items-center gap-1.5">${Rr(o+1)}<span>${te(r.name)}</span></div></td><td class="p-2">${r.games}</td><td class="p-2 font-semibold">${r.chances}</td><td class="p-2 font-bold text-indigo-700 bg-indigo-50">${r.fpctStr}</td><td class="p-2">${r.po}</td><td class="p-2">${r.a}</td><td class="p-2 ${r.e>0?"text-red-600 font-bold":""}">${r.e}</td><td class="p-2 ${r.pb>0?"text-amber-700 font-bold":""}">${r.pb}</td><td class="p-2">${r.dp}</td></tr>`).join(""))}document.querySelectorAll(`#tab-content-ranking th[data-role="${e}"] span`).forEach(s=>s.textContent="");const a=document.querySelector(`#tab-content-ranking th[data-role="${e}"][data-sort="${t.key}"] span`);a&&(a.textContent=t.order==="asc"?" ▲":" ▼"),e===On&&nr(e)}async function Mn(){var m,g,y,h,f;await $s();const e=((m=document.getElementById("comp-role"))==null?void 0:m.value)||"batter",n=(((g=document.getElementById("comp-calc-mode"))==null?void 0:g.value)||"cumulative")==="moving_avg",a=Math.max(1,parseInt((y=document.getElementById("comp-ma-window"))==null?void 0:y.value,10)||5),s=Array.from(document.querySelectorAll(".comp-player-cb:checked")).map(p=>p.value);(h=document.getElementById("comp-window-wrap"))==null||h.classList.toggle("hidden",!n),(f=document.getElementById("comp-ma-note"))==null||f.classList.toggle("hidden",!n),Object.values(Mr).forEach(p=>p.destroy()),Mr={};const r=document.getElementById("comp-charts-container");if(r&&(r.innerHTML=""),s.length===0)return;const{games:o,bStats:d,pStats:i}=jt,l=[...new Set(o.map(p=>Gt(p.date)).filter(Boolean))].sort(),c=["#1E2B7A","#00A58B","#C41E24","#D97706","#4F46E5","#0284C7","#64748B"];(e==="batter"?[{key:"avg",name:"打率"},{key:"ops",name:"OPS"},{key:"obp",name:"出塁率"},{key:"slg",name:"長打率"}]:[{key:"era",name:"防御率"},{key:"whip",name:"WHIP"},{key:"k7",name:"K/7"},{key:"bb7",name:"BB/7"},{key:"sRate",name:"S率(%)"}]).forEach((p,b)=>{const v=`chart-comp-${b}`,E=document.createElement("div");E.className="bg-white p-3 sm:p-4 rounded-lg shadow-md relative h-[260px] sm:h-[340px]",E.innerHTML=`<canvas id="${v}"></canvas>`,r.appendChild(E);const $=s.map((k,_)=>{var N;const I=(e==="batter"?d:i).filter(P=>P.player_id==k).map(P=>{var U;return{date:Gt((U=o.find(R=>R.id===P.game_id))==null?void 0:U.date),stats:P}}).filter(P=>P.date).sort((P,U)=>P.date.localeCompare(U.date)),w={};if(n)for(let P=0;P<I.length;P++){const U=I.slice(Math.max(0,P-a+1),P+1).map(T=>T.stats);let S=(e==="batter"?er(U):tr(U))[p.key];p.key==="sRate"&&(S=S*100),w[I[P].date]=S}else{const P=[];I.forEach(U=>{P.push(U.stats);let S=(e==="batter"?er(P):tr(P))[p.key];p.key==="sRate"&&(S=S*100),w[U.date]=S})}let C=null;const D=l.map(P=>(w[P]!==void 0&&(C=w[P]),C));return{label:((N=yt.find(P=>P.id==k))==null?void 0:N.name)||"不明",data:D,borderColor:c[_%c.length],spanGaps:!0,tension:.1}}),B=n?`${p.name}（直近${a}試合 移動平均）`:`${p.name}（累積）`;Mr[v]=new window.Chart(document.getElementById(v).getContext("2d"),{type:"line",data:{labels:l,datasets:$},options:{responsive:!0,maintainAspectRatio:!1,plugins:{title:{display:!0,text:B,font:{size:12}},legend:{position:"top",labels:{boxWidth:10,padding:8,font:{size:10}}}},scales:{x:{ticks:{font:{size:10},maxRotation:45}},y:{ticks:{font:{size:10}}}}}})})}function os(e=null){const t=document.getElementById("setting-home-team-regex-preview");if(!t)return;const n=document.getElementById("setting-default-home-team-regex"),a=e!==null?e:n?n.value:xe.homeTeamRegex,s=en(a);if(s.empty){t.className="mt-2 text-xs text-red-600 font-bold bg-red-50 border border-red-200 rounded p-2",t.textContent="⚠️ 正規表現を入力してください（空欄のままでは保存できません）";return}if(s.error){t.className="mt-2 text-xs text-red-600 font-bold bg-red-50 border border-red-200 rounded p-2",t.textContent=`⚠️ 正規表現エラー: ${s.error}`;return}const r=s.regex,o=new Set;let d=0;(qt||[]).forEach(l=>{const c=(l.team_first||"").trim(),u=(l.team_second||"").trim(),m=(l.title||"")+(l.category||"");if(c==="ありんこ"||c==="アントス"||u==="ありんこ"||u==="アントス"||m.includes("紅白")||c.includes("紅白")||u.includes("紅白"))return;const g=Qr(c,r),y=Qr(u,r);g&&o.add(c),y&&o.add(u),(g&&!y||!g&&y)&&d++});const i=Array.from(o).sort((l,c)=>l.localeCompare(c));if(i.length===0){t.className="mt-2 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded p-2",t.textContent="現在のDB内の試合データには一致するチーム名がありません（例: ありんこアントス@A軍）。";return}t.className="mt-2 text-xs bg-emerald-50 border border-emerald-200 rounded p-2 space-y-1 text-emerald-900",t.innerHTML=`
        <div class="font-bold">✅ 現在のDBで一致: <span class="text-emerald-700">${i.length}チーム / ${d}試合</span></div>
        <div class="flex flex-wrap gap-1.5">${i.map(l=>`<span class="bg-white border border-emerald-300 text-emerald-800 px-2 py-0.5 rounded-full font-semibold">${te(l)}</span>`).join("")}</div>
    `}async function Pl(){const e=document.getElementById("setting-default-home-team-regex"),t=String((e==null?void 0:e.value)??"").trim();if(!t){alert("集計対象チームの正規表現を入力してください。");return}const n=en(t);if(n.error){alert(`正規表現に誤りがあります: ${n.error}`);return}e&&(e.value=t);const a={regex:t,_updatedAt:Date.now()};localStorage.setItem("ants_homeTeamRegex",t),xe.homeTeamRegex=t,ae("対象チーム正規表現を保存中...");try{await ss("homeTeamRegex",a,"DASHBOARD_HOME_TEAM_REGEX",a),fa(!0,"集計対象チーム正規表現をSupabase DBへ保存・同期しました"),alert(`集計対象チームのデフォルト正規表現を「${t}」に保存し、DBと同期しました。`)}catch(r){console.error("Supabase sync failed",r),fa(!1,`DB同期に失敗 (このブラウザのみ保存): ${r.message}`),alert("DBへの同期に失敗しましたが、このブラウザには保存されました: "+r.message)}finally{Q()}const s=document.getElementById("db-filter-home-team-regex");s&&(s.value=t),os(t),Rn()}async function Fl(){const e=document.getElementById("setting-regulation-pa-multiplier"),t=parseFloat(e==null?void 0:e.value);if(!Number.isFinite(t)||t<=0)return alert("規定打席数の係数は 0.1 以上の数値を入力してください。");const n=Ba(t);e&&(e.value=String(n));const a={multiplier:n,_updatedAt:Date.now()};localStorage.setItem("ants_regulationPaMultiplier",String(n)),xe.regulationPaMultiplier=n,ae("規定打席係数を保存中...");try{await ss("regulationPaMultiplier",a,"DASHBOARD_REGULATION_PA",a),fa(!0,`規定打席係数 (×${n}) をSupabase DBへ保存・同期しました`),alert(`規定打席係数を「${n}」に保存し、DBと同期しました。`)}catch(s){console.error("Supabase sync failed",s),fa(!1,`DB同期に失敗 (このブラウザのみ保存): ${s.message}`),alert("DBへの同期に失敗しましたが、このブラウザには保存されました: "+s.message)}finally{Q()}So()}async function Ol(){const e=document.getElementById("csv-import-file"),t=document.getElementById("csv-import-type").value,n=document.getElementById("import-result-msg");if(!e.files||e.files.length===0)return alert("CSVファイルを選択してください。");const a=e.files[0],s=new FileReader;s.onload=async r=>{let o=r.target.result;o=o.replace(/^\uFEFF/,""),o=o.replace(/([A-Za-z0-9]+)(\d{3},[^0-9,])/g,`$1
$2`);const d=vl(o);if(d.length<2)return alert("データが空かフォーマットが不正です。");ae("データベースへ保存中..."),n.classList.add("hidden");try{const i=new Map,l=new Map,c=[];for(let _=1;_<d.length;_++){const x=d[_];if(x.length<30)continue;const I=parseInt(x[0]),w=parseInt(x[3]);if(isNaN(I)||isNaN(w))continue;i.set(I,{id:I,name:x[1]||"不明",uniform_number:x[2]||null});let C=null;if(x[4]&&x[4].trim()){const N=x[4].trim().replace(/\//g,"-"),P=new Date(N);if(isNaN(P.getTime())){const U=N.split("-");if(U.length===3){const R=parseInt(U[0],10),S=parseInt(U[1],10),T=parseInt(U[2],10);!isNaN(R)&&!isNaN(S)&&!isNaN(T)&&(C=`${R}-${String(S).padStart(2,"0")}-${String(T).padStart(2,"0")}`)}}else{const U=P.getFullYear(),R=String(P.getMonth()+1).padStart(2,"0"),S=String(P.getDate()).padStart(2,"0");C=`${U}-${R}-${S}`}}l.set(w,{id:w,date:C,team_first:x[5]||null,score:x[6]||null,team_second:x[7]||null,title:x[8]||null,category:x[9]||null,stadium:x[10]||null});const D={player_id:I,game_id:w};t==="batter"?["plate_appearances","at_bats","runs","hits","doubles","triples","home_runs","total_bases","runs_batted_in","stolen_bases","caught_stealing","sacrifice_hits","sacrifice_flies","walks","hit_by_pitch","strike_outs","left_on_base","double_plays","scoring_position_at_bats","scoring_position_hits","go","fo"].forEach((P,U)=>D[P]=parseInt(x[11+U])||0):t==="pitcher"&&["is_starter","wins","losses","saves","holds","qs","outs","pitch_count","strikes","batters_faced","at_bats","hits_allowed","home_runs_allowed","walks_allowed","hit_batters","strike_outs","runs_allowed","earned_runs","wild_pitches","balks","sacrifice_hits_allowed","sacrifice_flies_allowed","go","fo"].forEach((P,U)=>D[P]=parseInt(x[11+U])||0),c.push(D)}const u=Array.from(l.values()),{idMap:m,remappedCount:g,collisionReassignedCount:y}=Qi(u),h=new Map;u.forEach(_=>{const x=m.get(_.id)??_.id;h.set(x,{..._,id:x})});const f=new Map;c.forEach(_=>{const x=m.get(_.game_id)??_.game_id;f.set(`${_.player_id}_${x}`,{..._,game_id:x})});const p=Array.from(f.values()),{error:b}=await M.from("players").upsert(Array.from(i.values()));if(b)throw b;const{error:v}=await M.from("games").upsert(Array.from(h.values()));if(v)throw v;const E=t==="batter"?"batter_stats":"pitcher_stats",{error:$}=await M.from(E).upsert(p,{onConflict:"player_id, game_id"});if($)throw $;const B=[];g>0&&B.push(`既存試合統合: ${g}件`),y>0&&B.push(`別試合ID衝突を新規採番で保護: ${y}件`);const k=B.length>0?` (${B.join(" / ")})`:"";await _e("IMPORT_CSV",`成績データ(${t==="batter"?"打者":"投手"})を${p.length}件インポートしました${k}`),n.textContent=`成功: ${p.length} 件のデータをインポートしました${k}。`,n.className="mt-4 text-sm font-bold text-green-600",n.classList.remove("hidden"),e.value="",_s()}catch(i){n.textContent=`エラー: ${i.message}`,n.className="mt-4 text-sm font-bold text-red-600",n.classList.remove("hidden")}finally{Q()}},s.readAsText(a)}let Mt=null,tt=null,jn=null;const $t={0:"ピッチャー",1:"キャッチャー",2:"ファースト",3:"セカンド",4:"サード",5:"ショート",6:"レフト",7:"センター",8:"ライト",9:"指名打者"},Ji={0:"ピッチャー",1:"キャッチャー",2:"ファースト",3:"セカンド",4:"サード",5:"ショート",6:"外野"};function te(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function nt(e,t=null){if(e==null||e==="")return t;if(typeof e!="string")return e;try{return JSON.parse(e)}catch{return t}}function Hl(e){if(!e||isNaN(Number(e)))return"";const t=new Date(Number(e));return isNaN(t.getTime())?"":`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}function Vs(e,t=null){const n=t||nt(e==null?void 0:e.cf,{});return(n==null?void 0:n.date)||(e==null?void 0:e.da)||Hl(e==null?void 0:e.tm)||""}function di(e){if(!e)return"";const t=String(e).split("T")[0].replace(/\//g,"-").split("-");if(t.length===3){const n=parseInt(t[0],10),a=parseInt(t[1],10),s=parseInt(t[2],10);if(!isNaN(n)&&!isNaN(a)&&!isNaN(s))return`${n}-${a}-${s}`}return e}function da(e){if(!e||!e.sc)return"";const t=nt(e.sc,null);return Array.isArray(t)&&t[1]&&Array.isArray(t[1])&&t[1][0]&&t[1][1]?`${t[1][0][0]}-${t[1][1][0]}`:""}function ps(e){return e&&(e.disp||e.di||((e.la||e.last||"")+(e.fi||e.first?" "+(e.fi||e.first):"")).trim()||e.na)||"不明"}function Yi(e){const t=new Map,n=new Map,a=new Map,s=[],r=[],o=[["選手ID","選手名","背番号","試合ID","日付","先攻チーム","得点","後攻チーム","タイトル","カテゴリ","球場","打席","打数","得点","安打","二塁打","三塁打","本塁打","塁打","打点","盗塁","盗塁死","犠打","犠飛","四球","死球","三振","残塁","併殺打","得点圏打数","得点圏安打","GO","FO"]],d=[["選手ID","選手名","背番号","試合ID","日付","先攻チーム","得点","後攻チーム","タイトル","カテゴリ","球場","先発","勝数","負数","セーブ","ホールド","QS","アウト数","球数","S数","打者","打数","安打","本塁打","四球","死球","三振","失点","自責点","暴投","ボーク","犠打","犠飛","GO","FO"]],i=new Map;Array.isArray(e.fld)&&e.fld.forEach(f=>{const p=parseInt(f.gid,10),b=parseInt(f.pid,10);isNaN(p)||isNaN(b)||b<=0||(i.has(p)||i.set(p,[]),i.get(p).push(f))});const l=new Map;Array.isArray(e.cat)&&e.cat.forEach(f=>{const p=parseInt(f.gid,10),b=parseInt(f.pid,10);isNaN(p)||isNaN(b)||b<=0||(l.has(p)||l.set(p,[]),l.get(p).push(f))});const c=new Map;(Array.isArray(e.game)?e.game:e.game?[e.game]:e.cd&&e.cf?[e]:[]).forEach(f=>{const p=parseInt(f.gid??f._id,10);if(isNaN(p))return;c.set(p,f);const b=nt(f.cf,{}),v=Vs(f,b),E=Gt(v)||null,$=da(f),B=f.tt||(b==null?void 0:b.title)||null,k=f.pa||(b==null?void 0:b.stadi)||null;n.set(p,{id:p,date:E,team_first:f.tn||null,score:$||null,team_second:f.bn||null,title:B,category:f.ca||null,stadium:k}),a.set(p,{gid:p,date:E||"",rawDate:v,tn:f.tn||"",bn:f.bn||"",tt:B||"",ca:f.ca||"",pa:k||"",ti:f.ti||"",bi:f.bi||"",sc:f.sc||"",cf:f.cf||"",cd:f.cd||"",pl:f.pl||"",te:f.te||"",fld:i.get(p)||[],cat:l.get(p)||[],updatedAt:Date.now()});const _=nt(f.pl,[]);Array.isArray(_)&&_.forEach(x=>{const I=parseInt(x.id??x.pid,10);isNaN(I)||I<=0||t.has(I)||t.set(I,{id:I,name:ps(x),uniform_number:x.num!==void 0&&x.num!==null&&x.num!==""?String(x.num):null})})}),Array.isArray(e.player)&&e.player.forEach(f=>{const p=parseInt(f.pid??f._id,10);if(isNaN(p)||p<=0)return;const b=ps(f),v=f.nu!==void 0&&f.nu!==null&&String(f.nu)!==""?String(f.nu):"";t.set(p,{id:p,name:b,uniform_number:v||null})});const m=(f,p,b)=>{if(isNaN(f)||f<=0||isNaN(p)||!Array.isArray(b)||b.length<22)return;const v=c.get(p),E=v?nt(v.cf,{}):null,$=v?da(v):"",B=v?di(Vs(v,E)):"",k=t.get(f)||{name:"不明",uniform_number:null},_=b.length>=23?b[21]??0:b[20]??0,x=b.length>=23?b[22]??0:b[21]??0,I=[b[0]??0,b[1]??0,b[2]??0,b[3]??0,b[4]??0,b[5]??0,b[6]??0,b[7]??0,b[8]??0,b[9]??0,b[10]??0,b[11]??0,b[12]??0,b[13]??0,b[14]??0,b[15]??0,b[16]??0,b[17]??0,b[18]??0,b[19]??0,_,x];o.push([f,k.name,k.uniform_number||"",p,B,(v==null?void 0:v.tn)||"",$,(v==null?void 0:v.bn)||"",(v==null?void 0:v.tt)||(E==null?void 0:E.title)||"",(v==null?void 0:v.ca)||"",(v==null?void 0:v.pa)||(E==null?void 0:E.stadi)||"",...I]);const w=["plate_appearances","at_bats","runs","hits","doubles","triples","home_runs","total_bases","runs_batted_in","stolen_bases","caught_stealing","sacrifice_hits","sacrifice_flies","walks","hit_by_pitch","strike_outs","left_on_base","double_plays","scoring_position_at_bats","scoring_position_hits","go","fo"],C={player_id:f,game_id:p};w.forEach((D,N)=>{C[D]=parseInt(I[N],10)||0}),s.push(C)},g=(f,p,b)=>{if(isNaN(f)||f<=0||isNaN(p)||!Array.isArray(b)||b.length<24)return;const v=c.get(p),E=v?nt(v.cf,{}):null,$=v?da(v):"",B=v?di(Vs(v,E)):"",k=t.get(f)||{name:"不明",uniform_number:null},_=parseInt(b[5],10)||0,x=parseInt(b[19],10)||0,I=Math.max(0,_-x),w=[b[0]??0,b[1]??0,b[2]??0,b[3]??0,b[21]??0,b[20]??0,b[4]??0,_,I,b[6]??0,b[7]??0,b[8]??0,b[9]??0,b[10]??0,b[11]??0,b[12]??0,b[13]??0,b[14]??0,b[15]??0,b[16]??0,b[17]??0,b[18]??0,b[22]??0,b[23]??0];d.push([f,k.name,k.uniform_number||"",p,B,(v==null?void 0:v.tn)||"",$,(v==null?void 0:v.bn)||"",(v==null?void 0:v.tt)||(E==null?void 0:E.title)||"",(v==null?void 0:v.ca)||"",(v==null?void 0:v.pa)||(E==null?void 0:E.stadi)||"",...w]);const C=["is_starter","wins","losses","saves","holds","qs","outs","pitch_count","strikes","batters_faced","at_bats","hits_allowed","home_runs_allowed","walks_allowed","hit_batters","strike_outs","runs_allowed","earned_runs","wild_pitches","balks","sacrifice_hits_allowed","sacrifice_flies_allowed","go","fo"],D={player_id:f,game_id:p};C.forEach((N,P)=>{D[N]=parseInt(w[P],10)||0}),r.push(D)};Array.isArray(e.bat)&&e.bat.forEach(f=>{m(parseInt(f.pid,10),parseInt(f.gid,10),f.st)}),Array.isArray(e.pit)&&e.pit.forEach(f=>{g(parseInt(f.pid,10),parseInt(f.gid,10),f.st)}),s.length===0&&r.length===0&&Array.isArray(e.player)&&e.player.forEach(f=>{const p=parseInt(f.pid??f._id,10);if(isNaN(p)||p<=0||!f.st)return;const b=nt(f.st,null);b&&(Array.isArray(b.bat)&&b.bat.forEach(v=>m(p,parseInt(v.id??v.gid,10),v.st)),Array.isArray(b.pit)&&b.pit.forEach(v=>g(p,parseInt(v.id??v.gid,10),v.st)))});const y=new Set;return s.forEach(f=>y.add(f.player_id)),r.forEach(f=>y.add(f.player_id)),y.size===0&&t.forEach((f,p)=>y.add(p)),{players:Array.from(t.values()).filter(f=>y.has(f.id)),allPlayersMap:t,games:Array.from(n.values()),gameDetails:Array.from(a.values()),batterStats:s,pitcherStats:r,rawBRows:o,rawPRows:d,rawGamesById:c}}function ql(e){var o;const t=(o=e.target.files)==null?void 0:o[0],n=document.getElementById("backup-extract-msg"),a=document.getElementById("backup-game-select"),s=document.getElementById("backup-game-extract-area");if(!t)return;const r=new FileReader;r.onload=d=>{try{const i=String(d.target.result||"").replace(/^\uFEFF/,""),l=JSON.parse(i);if(!(Array.isArray(l.game)?l.game.length>0:!!(l.game||l.cd&&l.cf)))throw new Error("Scorerのバックアップ／試合データ (gameデータを含むJSON) ではありません。");if(Mt=l,tt=Yi(l),a){const u=[...tt.gameDetails].sort((m,g)=>String(g.date||"").localeCompare(String(m.date||""))||(g.gid||0)-(m.gid||0));a.innerHTML=u.map(m=>{const g=da(m);return`<option value="${m.gid}">${te(m.date||"日付不明")} | ${te(m.tn)} ${te(g)} ${te(m.bn)} (${te(m.tt||"試合")}) [ID:${m.gid}]</option>`}).join("")}s&&s.classList.toggle("hidden",tt.gameDetails.length===0),n&&(n.textContent=`読み込み完了: 試合 ${tt.games.length}件 / 詳細プレイログ ${tt.gameDetails.filter(u=>u.cd).length}件 / 打者成績 ${tt.batterStats.length}件 / 投手成績 ${tt.pitcherStats.length}件`,n.className="mt-3 text-sm font-bold text-indigo-700",n.classList.remove("hidden"))}catch(i){Mt=null,tt=null,s==null||s.classList.add("hidden"),n&&(n.textContent=`読み込みエラー: ${i.message}`,n.className="mt-3 text-sm font-bold text-red-600",n.classList.remove("hidden"))}},r.readAsText(t)}async function _n(e,t,n,a=void 0){for(let s=0;s<t.length;s+=n){const r=t.slice(s,s+n),{error:o}=a?await M.from(e).upsert(r,a):await M.from(e).upsert(r);if(o)throw o}}function Ul(e){const t=String(e||"").match(/(\d+)\s*[-－〜~]\s*(\d+)/);return t?`${parseInt(t[1],10)}-${parseInt(t[2],10)}`:String(e||"").replace(/\s+/g,"").trim()}function ts(e){const t=Gt(e==null?void 0:e.date),n=((e==null?void 0:e.team_first)??(e==null?void 0:e.tn)??"").trim(),a=((e==null?void 0:e.team_second)??(e==null?void 0:e.bn)??"").trim(),s=Ul((e==null?void 0:e.score)||da(e));return{date:t,t1:n,t2:a,score:s,baseKey:t&&n&&a?`${t}__${n}__${a}`:""}}function Qi(e){const t=new Map,n=Array.isArray(qt)?qt:[],a=new Map,s=new Set;let r=0;n.forEach(u=>{const m=Number(u.id);isNaN(m)||(a.set(m,u),s.add(m),m>r&&(r=m))}),e.forEach(u=>{const m=Number(u.id);isNaN(m)||(s.add(m),m>r&&(r=m))});const o=(u,m)=>{const g=ts(u),y=ts(m);return g.baseKey&&y.baseKey?g.baseKey!==y.baseKey?!1:!g.score||!y.score||g.score===y.score:!0},d=new Set;e.forEach(u=>{const m=Number(u.id);if(isNaN(m))return;const g=a.get(m);g&&o(g,u)&&(t.set(m,m),d.add(m))});const i=()=>{let u=Math.max(r+1,1);for(;s.has(u);)u++;return r=u,s.add(u),u};let l=0,c=0;return e.forEach(u=>{const m=Number(u.id);if(isNaN(m)||t.has(m))return;const g=ts(u);if(g.baseKey){const y=n.find(h=>{const f=Number(h.id);if(isNaN(f)||d.has(f))return!1;const p=ts(h);return p.baseKey!==g.baseKey?!1:!p.score||!g.score||p.score===g.score});if(y){const h=Number(y.id);t.set(m,h),d.add(h),l++;return}}a.has(m)&&(t.set(m,i()),c++)}),{idMap:t,remappedCount:l,collisionReassignedCount:c}}function Xi(){const e=new Map;return(qt||[]).forEach(t=>{const n=ts(t);if(!n.baseKey)return;const a=`${n.baseKey}__${n.score||"NOSCORE"}`;e.has(a)||e.set(a,[]),e.get(a).push(t)}),Array.from(e.values()).filter(t=>t.length>=2).map(t=>[...t].sort((n,a)=>Number(n.id)-Number(a.id))).sort((t,n)=>String(Gt(n[0].date)).localeCompare(String(Gt(t[0].date))))}function Zi(){const e=document.getElementById("dup-games-status"),t=document.getElementById("btn-cleanup-dup-games");if(!e)return;const n=Xi();if(n.length===0){e.className="text-xs font-bold text-green-700 bg-green-50 border border-green-200 rounded p-2.5",e.textContent="✅ DB内に重複している試合はありません。",t==null||t.classList.add("hidden");return}const a=new Set((Ut||[]).map(r=>Number(r.gid))),s=new Map;(xn||[]).forEach(r=>s.set(Number(r.game_id),(s.get(Number(r.game_id))||0)+1)),e.className="text-xs bg-amber-50 border border-amber-200 rounded p-3 space-y-2 text-amber-950",e.innerHTML=`
        <div class="font-bold text-red-700">⚠️ 同じ日付・対戦カード・スコアの重複試合が ${n.length} 組見つかりました（「重複試合を1件に統合・整理する」で解消できます）：</div>
        <ul class="space-y-1 pl-4 list-disc">
            ${n.map(r=>{const o=r[0],d=r.map(i=>{const l=Number(i.id),c=s.get(l)||0,u=a.has(l)?"・詳細あり":"";return`ID:${l} (打者${c}件${u})`}).join(" / ");return`<li><span class="font-bold">${te(Gt(o.date)||o.date||"")}</span> | ${te(o.team_first||"")} ${te(o.score||"")} ${te(o.team_second||"")} → <span class="text-gray-700">${te(d)}</span></li>`}).join("")}
        </ul>
    `,t==null||t.classList.remove("hidden")}async function jl(){const e=Xi();if(e.length===0)return alert("現在、DB内に重複している試合はありません。");if(confirm(`重複している ${e.length} 組の試合データを1件ずつに統合し、余分な重複行をDBから削除します。よろしいですか？`)){ae("重複試合データを1件に統合・整理中...");try{const t=new Map((Ut||[]).map(d=>[Number(d.gid),d])),n=[],a=[],s=[],r=[],o=[];if(e.forEach(d=>{const i=f=>(xn||[]).filter(p=>Number(p.game_id)===Number(f)).length,l=f=>(kn||[]).filter(p=>Number(p.game_id)===Number(f)).length,c=[...d].sort((f,p)=>{const b=i(f.id)+l(f.id)>0?1:0,v=i(p.id)+l(p.id)>0?1:0;return b!==v?v-b:Number(f.id)-Number(p.id)}),u={...c[0]},m=Number(u.id),g=new Set((xn||[]).filter(f=>Number(f.game_id)===m).map(f=>Number(f.player_id))),y=new Set((kn||[]).filter(f=>Number(f.game_id)===m).map(f=>Number(f.player_id)));let h=t.get(m)||null;c.slice(1).forEach(f=>{const p=Number(f.id);o.push(p),!u.title&&f.title&&(u.title=f.title),!u.category&&f.category&&(u.category=f.category),!u.stadium&&f.stadium&&(u.stadium=f.stadium),!u.score&&f.score&&(u.score=f.score);const b=t.get(p);!h&&b&&(h={...b,gid:m},a.push({key:`SCORER_GAME_DETAIL_${m}`,data:h})),(xn||[]).filter(v=>Number(v.game_id)===p).forEach(v=>{const E=Number(v.player_id);if(!g.has(E)){g.add(E);const $={...v,game_id:m};delete $.id,s.push($)}}),(kn||[]).filter(v=>Number(v.game_id)===p).forEach(v=>{const E=Number(v.player_id);if(!y.has(E)){y.add(E);const $={...v,game_id:m};delete $.id,r.push($)}})}),n.push(u)}),n.length>0&&await _n("games",n,100),s.length>0&&await _n("batter_stats",s,200,{onConflict:"player_id, game_id"}),r.length>0&&await _n("pitcher_stats",r,200,{onConflict:"player_id, game_id"}),a.length>0&&await _n("master_data",a,15,{onConflict:"key"}),o.length>0){const{error:d}=await M.from("batter_stats").delete().in("game_id",o);if(d)throw d;const{error:i}=await M.from("pitcher_stats").delete().in("game_id",o);if(i)throw i;const{error:l}=await M.from("games").delete().in("id",o);if(l)throw l;const c=o.map(m=>`SCORER_GAME_DETAIL_${m}`),{error:u}=await M.from("master_data").delete().in("key",c);u&&console.warn("master_data cleanup warning:",u)}await _e("CLEANUP_DUPLICATE_GAMES",`重複試合を整理: ${e.length}組統合 / 重複行 ${o.length}件削除`),await _s(),alert(`重複していた ${e.length} 組の試合を統合し、余分な ${o.length} 件を削除しました。`)}catch(t){console.error(t),alert(`重複試合の整理に失敗しました: ${t.message}`)}finally{Q()}}}function Gl(){const e=document.getElementById("reset-db-counts");e&&(e.innerHTML=`現在の削除対象: <span class="font-bold">試合 ${qt.length}件</span> / <span class="font-bold">打撃 ${xn.length}件</span> / <span class="font-bold">投手 ${kn.length}件</span> / <span class="font-bold">詳細分析 ${Ut.length}件</span> / <span class="font-bold">選手 ${yt.length}名</span>`);const t=document.getElementById("confirm-reset-dashboard-db"),n=document.getElementById("btn-reset-dashboard-db");t&&(t.checked=!1),n&&(n.disabled=!0)}async function Vl(){const e=document.getElementById("confirm-reset-dashboard-db");if(!(e!=null&&e.checked)){alert("先に確認チェックボックスにチェックを入れてください。");return}const t=`試合 ${qt.length}件 / 打撃 ${xn.length}件 / 投手 ${kn.length}件 / 詳細分析 ${Ut.length}件 / 選手 ${yt.length}名`;if(!confirm(`本当にダッシュボードの成績データを全削除しますか？
対象: ${t}

※ この操作は元に戻せません。設定や他機能（出欠・配車等）は保持されます。`))return;const n=document.getElementById("reset-db-result-msg");ae();try{const{error:s}=await M.from("batter_stats").delete().gte("game_id",-2147483648);if(s)throw s;const{error:r}=await M.from("pitcher_stats").delete().gte("game_id",-2147483648);if(r)throw r;const{error:o}=await M.from("games").delete().gte("id",-2147483648);if(o)throw o;const{error:d}=await M.from("players").delete().gte("id",-2147483648);if(d)throw d;const{error:i}=await M.from("master_data").delete().like("key","SCORER_GAME_DETAIL_%");if(i)throw i;if(Jt=[],await _e("RESET_DASHBOARD_DATA",`成績データ全削除: ${t}`),await _s(),qt.length+xn.length+kn.length+yt.length+Ut.length>0){const c=`⚠️ 削除を実行しましたが一部データが残っています（試合 ${qt.length}件 / 打撃 ${xn.length}件 / 投手 ${kn.length}件 / 詳細 ${Ut.length}件 / 選手 ${yt.length}名）。Supabase の DELETE 権限 (RLSポリシー) をご確認ください。`;n&&(n.textContent=c,n.className="text-xs font-bold text-amber-700"),alert(c)}else n&&(n.textContent="✅ 全削除が完了しました。上の①または②からデータを再読み込みしてください。",n.className="text-xs font-bold text-emerald-700"),alert(`成績・選手・詳細分析データをすべて削除しました。
上の①（CSV）または②（scorer_data*.txt）から読み込み直してください。`)}catch(a){console.error(a),n&&(n.textContent=`❌ 削除に失敗しました: ${a.message}`,n.className="text-xs font-bold text-red-700"),alert(`成績データの全削除に失敗しました: ${a.message}`)}finally{Q()}}async function zl(){const e=document.getElementById("backup-extract-msg");if(!tt)return alert("先に scorer_data*.txt または scorer_game*.txt を選択してください。");ae("バックアップデータから成績・詳細分析データをDBへ一括インポート中...");try{const{players:t,games:n,gameDetails:a,batterStats:s,pitcherStats:r}=tt,{idMap:o,remappedCount:d,collisionReassignedCount:i}=Qi(n),l=new Map;n.forEach(v=>{const E=o.get(v.id)??v.id;l.set(E,{...v,id:E})});const c=Array.from(l.values()),u=v=>{const E=new Map;return v.forEach($=>{const B=o.get($.game_id)??$.game_id;E.set(`${$.player_id}_${B}`,{...$,game_id:B})}),Array.from(E.values())},m=u(s),g=u(r),y=new Map;a.forEach(v=>{const E=o.get(v.gid)??v.gid;y.set(E,{...v,gid:E})});const h=Array.from(y.values());t.length>0&&await _n("players",t,200),c.length>0&&await _n("games",c,100),m.length>0&&await _n("batter_stats",m,200,{onConflict:"player_id, game_id"}),g.length>0&&await _n("pitcher_stats",g,200,{onConflict:"player_id, game_id"});const f=h.map(v=>({key:`SCORER_GAME_DETAIL_${v.gid}`,data:v}));f.length>0&&await _n("master_data",f,15,{onConflict:"key"});const p=[];d>0&&p.push(`既存試合統合: ${d}件`),i>0&&p.push(`別試合ID衝突を新規採番で保護: ${i}件`);const b=p.length>0?` (${p.join(" / ")})`:"";await _e("IMPORT_BACKUP",`Scorerデータ一括インポート: 試合=${c.length}件, 詳細ログ=${f.length}件, 打者=${m.length}件, 投手=${g.length}件${b}`),e&&(e.textContent=`DBインポート完了: 試合 ${c.length}件 / 詳細プレイ ${f.length}件 / 打者成績 ${m.length}件 / 投手成績 ${g.length}件を保存しました${b}（「詳細分析」タブから即座に参照できます）。`,e.className="mt-3 text-sm font-bold text-green-600",e.classList.remove("hidden")),Jt=[],await _s()}catch(t){console.error(t),e&&(e.textContent=`DBインポートエラー: ${t.message}`,e.className="mt-3 text-sm font-bold text-red-600",e.classList.remove("hidden"))}finally{Q()}}function xr(e,t,n){const a=new Blob([e],{type:t}),s=document.createElement("a");s.href=URL.createObjectURL(a),s.download=n,s.click(),URL.revokeObjectURL(s.href)}function li(e){if(!tt)return alert("先に scorer_data*.txt ファイルを選択してください。");const t=e==="batter"?tt.rawBRows:tt.rawPRows;if(t.length<=1)return alert("このファイルには該当する集計成績レコード（bat/pit配列）が含まれていません。");const n=e==="batter"?"scorer_stats_raw_b.csv":"scorer_stats_raw_p.csv",a="\uFEFF"+t.map(s=>s.map(r=>{const o=r==null?"":String(r);return o.includes(",")||o.includes('"')||o.includes(`
`)?`"${o.replace(/"/g,'""')}"`:o}).join(",")).join(`
`)+`
`;xr(a,"text/csv;charset=utf-8;",n)}function Wl(){var l;if(!Mt||!tt)return alert("先に scorer_data*.txt ファイルを選択してください。");const e=parseInt((l=document.getElementById("backup-game-select"))==null?void 0:l.value,10);if(isNaN(e))return alert("抽出する試合を選択してください。");const t=tt.rawGamesById.get(e);if(!t)return alert("選択された試合データが見つかりません。");const n=nt(t.cf,{}),a=nt(t.te,[]),s=nt(t.pl,[]),r=new Set(a.map(c=>c.id).filter(Boolean)),o=new Set(s.map(c=>c.id).filter(Boolean)),d={kind:"GD",team:Array.isArray(Mt.team)?Mt.team.filter(c=>r.has(c.tid??c.id)):[],player:Array.isArray(Mt.player)?Mt.player.filter(c=>o.has(c.pid??c.id)):[],game:[t],bat:Array.isArray(Mt.bat)?Mt.bat.filter(c=>parseInt(c.gid,10)===e):[],pit:Array.isArray(Mt.pit)?Mt.pit.filter(c=>parseInt(c.gid,10)===e):[],fld:Array.isArray(Mt.fld)?Mt.fld.filter(c=>parseInt(c.gid,10)===e):[],cat:Array.isArray(Mt.cat)?Mt.cat.filter(c=>parseInt(c.gid,10)===e):[]},i=Gt(Vs(t,n)).replace(/[^0-9]/g,"")||String(e);xr(JSON.stringify(d),"text/plain;charset=utf-8;",`scorer_game${i}.txt`)}function Kl(){var o;if(!tt)return alert("先にバックアップ／試合ファイルを選択してください。");const e=parseInt((o=document.getElementById("backup-game-select"))==null?void 0:o.value,10);if(isNaN(e))return alert("抽出する試合を選択してください。");const t=tt.gameDetails.find(d=>d.gid===e);if(!t)return alert("選択された試合データが見つかりません。");const n=td(t),a=confirm(`1球ごとの投球カウント（[1]ボール等）もテキストに含めますか？
（「キャンセル」を押すと打席結果・重要イベントのみのすっきりした戦績表を保存します）`),s=ko(n,a),r=(t.date||"").replace(/[^0-9]/g,"")||String(e);xr("\uFEFF"+s,"text/plain;charset=utf-8;",`戦績文字起こし_${r}_${t.tn}_vs_${t.bn}.txt`)}function Jl(){var t;if(!tt||tt.gameDetails.length===0)return alert("先にバックアップ／試合ファイルを選択してください。");const e=(t=document.getElementById("backup-game-select"))==null?void 0:t.value;Jt=tt.gameDetails,Gi("detail-analysis"),la(!0,e?String(e):"all")}function ci(e){const t=[];return e&1&&t.push("1"),e&2&&t.push("2"),e&4&&t.push("3"),t.length?t.join("･")+"塁":""}function ed(e){const t=[];return e&1&&t.push("1"),e&2&&t.push("2"),e&4&&t.push("3"),t.length?`◆(${t.join(",")}塁)`:"◇"}function td(e){var de,oe,Z,X,le,ee,Me,Be,vt,mt,ot,wt,it,Ze,De,Ge,ze,se,Y,Ie,Je,an,Ts,Ds,Ns,Ja,Ya,Ms,Rs,Ps;const t=nt(e==null?void 0:e.cf,{}),n=nt(e==null?void 0:e.te,[]),a=nt(e==null?void 0:e.pl,[]),s=nt(e==null?void 0:e.sc,[[[],[]],[[0,0,0,0],[0,0,0,0]]]),r=new Map;Array.isArray(a)&&a.forEach(F=>{const G=parseInt(F.id??F.pid,10);isNaN(G)||r.set(G,{id:G,name:ps(F),num:String(F.num??F.nu??"")})});const o=F=>r.get(parseInt(F,10))||{id:parseInt(F,10),name:`選手${F}`,num:""},d=(e==null?void 0:e.tn)||((de=n[0])==null?void 0:de.disp)||((oe=n[0])==null?void 0:oe.name)||"先攻",i=(e==null?void 0:e.bn)||((Z=n[1])==null?void 0:Z.disp)||((X=n[1])==null?void 0:X.name)||"後攻";let l=Oe(d),c=Oe(i);if(l===c){const F=[e==null?void 0:e.tn,(le=n[0])==null?void 0:le.disp,(ee=n[0])==null?void 0:ee.name].some(me=>Oe(me)),G=[e==null?void 0:e.bn,(Me=n[1])==null?void 0:Me.disp,(Be=n[1])==null?void 0:Be.name].some(me=>Oe(me));F!==G&&(l=F,c=G)}if(l===c&&(e==null?void 0:e.gid)!=null&&Array.isArray(qt)){const F=qt.find(G=>String(G.id)===String(e.gid));if(F){const G=Oe(F.team_first),me=Oe(F.team_second);G!==me&&(l=G,c=me)}}const u=l&&!c?0:!l&&c?1:-1,m=Array.isArray(t==null?void 0:t.gteams)?t.gteams:[],g=[0,1].map(F=>{var G;return(((G=n[F])==null?void 0:G.id)!=null?m.find(me=>me&&String(me.id)===String(n[F].id)):null)||m[F]}),y=u>=0?((vt=n[u])==null?void 0:vt.id)??((mt=g[u])==null?void 0:mt.id)??null:null,h=[[],[]];[0,1].forEach(F=>{const G=g[F];G&&Array.isArray(G.players)&&(h[F]=G.players.filter(me=>me.ord>=0).sort((me,pe)=>me.ord-pe.ord).map(me=>{const pe=o(me.id);return{ord:me.ord,pos:me.pos,id:me.id,name:pe.name,num:pe.num}}))});const f=new Map((yt||[]).map(F=>[String(F.id),F])),p=new Set,b=new Set,v=(F,G="")=>{var pe,Et;if(u===-1)return;const me=parseInt(F,10);if(!isNaN(me)&&me>0){p.add(String(me));const _t=(pe=r.get(me))==null?void 0:pe.name;if(_t&&_t!=="不明"){const Zt=et(_t);Zt&&b.add(Zt)}const Tt=(Et=f.get(String(me)))==null?void 0:Et.name;if(Tt&&Tt!=="不明"){const Zt=et(Tt);Zt&&b.add(Zt)}}if(G&&G!=="不明"){const _t=et(G);_t&&b.add(_t)}};if(u!==-1){const F=(ot=g[u])==null?void 0:ot.players;if(Array.isArray(F)&&F.forEach(G=>v((G==null?void 0:G.id)??(G==null?void 0:G.pid))),y!=null){const G=me=>{Array.isArray(me)&&me.forEach(pe=>{(pe==null?void 0:pe.tid)!=null&&String(pe.tid)!==String(y)||(pe==null?void 0:pe.tid)!=null&&v(pe==null?void 0:pe.pid)})};G(e==null?void 0:e.fld),G(e==null?void 0:e.cat)}}const E=[0,0];let $=0,B=0,k=0,_=0,x=0,I=0,w={1:null,2:null,3:null},C=[0,0],D=!1,N="1回表";const P=[],U=[],R=[],S=()=>(w[1]?1:0)+(w[2]?2:0)+(w[3]?4:0),T=(F,G)=>h[F].find(me=>me&&String(me.pos)===String(G)),A=(F,G,me)=>{const pe=h[F].findIndex(Et=>Et&&Et.ord===G);pe>=0?h[F][pe]=me:h[F].push(me)};function H(F,G,me=null){const pe=[],Et=[],_t=[];let Tt=me!=null?String(me):null;const Zt=/(J)(\d)([1-4a-g])|([OT])(\d)(\d)|(Th|Tb|Es|Ek|Ec|Ej|Eu)(\d+)|(Cb|Ch|Cf)/g;for(const Wt of F.matchAll(Zt))if(Wt[1]==="J"){const ve=parseInt(Wt[2],10),Dt=Wt[3],we=/[1-4]/.test(Dt)?parseInt(Dt,10):{a:1,b:2,c:3,d:4,e:2,f:3,g:4}[Dt]||1,Ye=ve===0?G:w[ve],Qe=Ye?Ye.name:G.name,mn=ve===0?`打者${Qe}`:`${ve}塁ランナー${Qe}`;ve>0&&ve!==we&&(w[ve]=null),we===4?(C[$]++,pe.push(`${mn}生還`),_t.push({id:(Ye==null?void 0:Ye.id)??null,name:Qe,isOut:!1})):ve!==we&&(we>=1&&we<=3&&(w[we]=Ye),pe.push(`${mn}${we}塁へ`),_t.push({id:(Ye==null?void 0:Ye.id)??null,name:Qe,isOut:!1}))}else if(Wt[4]==="O"||Wt[4]==="T"){const ve=Wt[4],Dt=parseInt(Wt[5],10),we=parseInt(Wt[6],10);if(x++,Dt===0&&we===0)pe.push(ve==="T"?"タッチアウト":"アウト");else{const Ye=Dt===0?G:w[Dt],Qe=Ye?Ye.name:G.name,mn=Dt===0?`打者${Qe}`:`${Dt}塁ランナー${Qe}`,Fs=we===4?"本塁":we>0?`${we}塁`:"";pe.push(`${mn}${Fs}${ve==="T"?"タッチアウト":"アウト"}`),_t.push({id:(Ye==null?void 0:Ye.id)??null,name:Qe,isOut:!0}),Dt>0&&(w[Dt]=null)}}else if(Wt[7]){const ve=Wt[7],we=Wt[8].slice(-1),Ye=mn=>mn==="9"?"その他":$t[mn]||"その他",Qe=Tt!=null&&Tt!=="9"?Tt:we!=="9"?we:null;ve==="Th"?(pe.push(`${$t[we]||""}に送球`),Tt=we):ve==="Tb"?(pe.push(`${$t[we]||""}`),Tt=we):ve==="Es"?(pe.push(`${$t[we]||""}に送球エラー`),Et.push({pos:Qe||void 0,posName:Qe?Ye(Qe):"送球エラー"})):ve==="Ek"||ve==="Ej"?(pe.push(Qe&&$t[Qe]?`${$t[Qe]}エラー`:"エラー"),Et.push({pos:Qe||void 0,posName:Qe?Ye(Qe):"その他"})):ve==="Ec"?pe.push(we!=="9"&&$t[we]?`${$t[we]}送球(野選)`:"送球選択(野選)"):ve==="Eu"&&pe.push("送球間の進塁")}return{msgs:pe,errDetails:Et,runnerActions:_t}}const O=String((e==null?void 0:e.cd)||"").split("=").filter(Boolean);for(const F of O){let G="",me="play",pe=!1,Et=[],_t=null,Tt=null,Zt="",Wt=[];const ve=1-$,Dt=$===0?d:i,we=h[$][E[$]]||{name:"",num:"",id:null};if(/^I([tb])(\d+)$/.test(F)){const V=F.match(/^I([tb])(\d+)$/);$=V[1]==="t"?0:1;const K=parseInt(V[2],10);B=(K-1)*2+$,N=`${K}回${$===0?"表":"ｳﾗ"}`,x=0,k=0,_=0,I=0,w={1:null,2:null,3:null},D=!1,G=`${N} `,me="inning_header"}else if(/^A([tb])(\d+)(?:Lb(\d+))?$/.test(F)){const V=F.match(/^A([tb])(\d+)(?:Lb(\d+))?$/),K=parseInt(V[2],10),ce=V[1]==="t"?"表":"ｳﾗ",ie=V[3]?` ${ci(parseInt(V[3],10))}ランナー残塁`:"";G=`${K}回${ce}終了${ie} `,me="inning_end",D&&h[$].length>0&&(E[$]=(E[$]+1)%h[$].length,D=!1)}else if(F==="Ah")G="試合終了 ",me="game_end";else if(/^(Am|Ag|Ap|Odp|Sc|Sw|Qw|Qx)/.test(F))G="";else if(F==="Nb")h[$].length>0&&(E[$]=(E[$]+1)%h[$].length),k=0,_=0,I=0,D=!1;else if(F==="Na"){k=0,_=0,I=0,D=!1;const V=E[$]+1,K=h[$][E[$]];G=K?`${V}番${K.name}${K.num?"#"+K.num:""}`:`${V}番`,me="batter",_t="pa_start",Tt=(K==null?void 0:K.id)??null,Zt=(K==null?void 0:K.name)||""}else if(/^Iz/.test(F)){const V=h[$].length||9;w[1]=h[$][(E[$]-1+V)%V],w[2]=h[$][(E[$]-2+V)%V],G="タイブレーク (1･2塁ランナー設定) "}else if(/^P([bslf])$/.test(F)||F==="Px"||F==="Pt")I++,pe=!0,F==="Pb"?(k<4&&k++,G=`[${I}]ボール `):F==="Ps"?(_<3&&_++,G=`[${I}]空振りストライク `):F==="Pl"?(_<3&&_++,G=`[${I}]見逃しストライク `):F==="Pf"?(_<2&&_++,G=`[${I}]ファウル `):F==="Pt"?(_<3&&_++,G=`[${I}]ファウルチップ `):(_<3&&_++,G=`[${I}]バント/カット `);else if(F==="Ko")x++,D=!0,G=`[${Math.max(1,I)}]三振アウト `;else if(/^(Bb|Db|Dn|Dk)/.test(F)){const V=F.slice(0,2);V==="Db"&&I++,V!=="Dk"&&(D=!0);const K={Bb:"フォアボール",Db:`[${I}]デッドボール`,Dn:"打撃妨害",Dk:"ボーク"}[V],ce=H(F.slice(2),we,V==="Dn"?"1":null);Et=V==="Dn"?[{pos:"1",posName:$t[1]},...ce.errDetails]:ce.errDetails,G=[K,...ce.msgs].join(" ")+" "}else if(/^E([wp])/.test(F)){const V=F[1]==="w"?"ワイルドピッチ":"パスボール",K=H(F.slice(2),we,"1");Et=K.errDetails,G=[V,...K.msgs].join(" ")+" "}else if(F==="Kr")G="";else if(/^K([wpt])/.test(F)){D=!0;const V=F[1],K=V==="t"?"振り逃げ失敗":`振り逃げ (${V==="w"?"暴投":"捕逸"})`,ce=H(F.slice(2),we,"1");Et=ce.errDetails,G=[K,...ce.msgs].join(" ")+" "}else if(/^H([1-4])([a-z-])([a-z-])(\d)(.*)/.test(F)){const V=F.match(/^H([1-4])([a-z-])([a-z-])(\d)(.*)/);I++,D=!0;const K=parseInt(V[1],10),ce=V[2],ie=V[3],be=V[4],Ue=V[5];let Nt=["","ヒット","ツーベース","スリーベース","ホームラン"][K];K===1&&ce==="b"&&ie==="i"?Nt="バント内野安打":K===1&&ce==="h"&&ie==="i"?Nt="強襲ヒット":K===1&&ce==="i"?Nt="内野安打":K===4&&ce==="r"&&(Nt="ランニングホームラン");const Ko=H(Ue,we,be);Et=Ko.errDetails,G=[`[${I}]${$t[be]||""}${Nt}`,...Ko.msgs].join(" ")+" "}else if(/^(Gob|Go|Fob|Fof|Fol|Fo)[-]*(\d)?\d?(.*)/.test(F)){const V=F.match(/^(Gob|Go|Fob|Fof|Fol|Fo)[-]*(\d)?\d?(.*)/);I++,D=!0;const K={Go:"ゴロ",Gob:"バントゴロ",Fo:"フライ",Fol:"ライナー",Fof:"ファウルフライ",Fob:"バントフライ"}[V[1]]||"アウト",ce=H(V[3]||"",we,V[2]);Et=ce.errDetails,G=[`[${I}]${V[2]!==void 0&&$t[V[2]]||""}${K}`,...ce.msgs].join(" ")+" "}else if(/^Rq(\d)(\d)/.test(F)){const V=F.match(/^Rq(\d)(\d)/);G=`${V[1]==="1"?"キャッチャー":"ピッチャー"}${{1:"1塁",2:"2塁",4:"3塁"}[V[2]]||"塁"}牽制 `,pe=!0}else if(/^Ru(\d+)/.test(F))G=`${ci(parseInt(F.slice(2),10))}ランナースタート `,pe=!0;else if(/^(Rs|Rd|Rc|Rf|Rg|Rr|Rz)(.*)/.test(F)){const V=F.slice(0,2),K={Rs:"盗塁",Rd:"ダブルスチール",Rc:"守備無関心",Rf:"盗塁失敗",Rg:"牽制アウト",Rr:"走塁アウト",Rz:""}[V],ce=(V==="Rr"||V==="Rg")&&/^[01]$/.test(F[2])?F[2]:"1",ie=H(F.slice(2),we,ce);Et=ie.errDetails,(V==="Rs"||V==="Rd"||V==="Rf")&&(Wt=ie.runnerActions),G=(K?[K,...ie.msgs]:ie.msgs).join(" ")+" "}else if(/^Sha#(\d+):/.test(F)){const[,V]=F.match(/^Sha#(\d+):/),K=o(V),ie=h[$].find(Ue=>Ue&&Ue.ord===10)||h[$][E[$]],be=(ie==null?void 0:ie.ord)??E[$];G=`${be+1}番${(ie==null?void 0:ie.name)||""}に代打${K.name}${K.num?"#"+K.num:""}`,A($,be,{...ie,ord:be,id:parseInt(V,10),name:K.name,num:K.num}),_t="pinch_hit",Tt=parseInt(V,10),Zt=K.name,$===u&&v(V,K.name)}else if(/^Sh([0-9a-z])#(\d+):/.test(F)){const[,V,K]=F.match(/^Sh([0-9a-z])#(\d+):/),ce=parseInt(V,36),ie=o(K),be=h[$].find(Ue=>Ue&&Ue.ord===ce);G=`${ce+1}番${(be==null?void 0:be.name)||""}に代打${ie.name}${ie.num?"#"+ie.num:""}`,A($,ce,{...be,ord:ce,id:parseInt(K,10),name:ie.name,num:ie.num}),_t="pinch_hit",Tt=parseInt(K,10),Zt=ie.name,$===u&&v(K,ie.name)}else if(/^Sr([0-9a-z])#(\d+):/.test(F)){const[,V,K]=F.match(/^Sr([0-9a-z])#(\d+):/),ce=parseInt(V,36),ie=o(K),be=h[$].find(Nt=>Nt&&Nt.ord===ce);let Ue="";for(const Nt of[1,2,3])((wt=w[Nt])==null?void 0:wt.id)===(be==null?void 0:be.id)&&(Ue=`${Nt}塁ランナー`,w[Nt]={id:parseInt(K,10),name:ie.name,num:ie.num});G=`${Ue}${(be==null?void 0:be.name)||""}に代走${ie.name}${ie.num?"#"+ie.num:""}`,A($,ce,{...be,ord:ce,id:parseInt(K,10),name:ie.name,num:ie.num}),$===u&&v(K,ie.name)}else if(/^S(ih|ir)(\d)#(\d+):/.test(F)){const[,V,K,ce]=F.match(/^S(ih|ir)(\d)#(\d+):/),ie=o(ce),be=h[ve].find(Ue=>Ue&&Ue.id===parseInt(ce,10));be&&(be.pos=parseInt(K,10)),G=`${V==="ih"?"代打":"代走"}${ie.name}が${$t[K]||""}へ`,ve===u&&v(ce,ie.name)}else if(/^Sk(\d)(\d)#(\d+):/.test(F)){const[,V,K,ce]=F.match(/^Sk(\d)(\d)#(\d+):/),ie=o(ce),be=h[ve].find(Ue=>Ue&&Ue.id===parseInt(ce,10));be&&(be.pos=parseInt(K,10)),G=`${$t[V]||""}${ie.name}が${$t[K]||""}へ`,ve===u&&v(ce,ie.name)}else if(/^Skh(\d)#(\d+):/.test(F)){const[,V,K]=F.match(/^Skh(\d)#(\d+):/),ce=o(K),ie=h[ve].find(be=>be&&be.id===parseInt(K,10));ie&&(ie.pos=parseInt(V,10)),G=`${ce.name}が${$t[V]||""}へ`,ve===u&&v(K,ce.name)}else if(/^Sd([0-9a-z])(\d)#(\d+):/.test(F)){const[,V,K,ce]=F.match(/^Sd([0-9a-z])(\d)#(\d+):/),ie=parseInt(V,36),be=o(ce),Ue=h[ve].find(Nt=>Nt&&Nt.ord===ie);G=`${ie+1}番${(Ue==null?void 0:Ue.name)||""}に代わり${be.name}が${$t[K]||""}へ`,A(ve,ie,{...Ue,ord:ie,pos:parseInt(K,10),id:parseInt(ce,10),name:be.name,num:be.num}),ve===u&&v(ce,be.name)}else if(/^Sda(\d)#(\d+):/.test(F)){const[,V,K]=F.match(/^Sda(\d)#(\d+):/),ce=o(K),ie=10,be=h[ve].find(Ue=>Ue&&Ue.ord===ie);G=`${ie+1}番${(be==null?void 0:be.name)||""}に代わり${ce.name}が${$t[V]||""}へ`,A(ve,ie,{...be,ord:ie,pos:parseInt(V,10),id:parseInt(K,10),name:ce.name,num:ce.num}),ve===u&&v(K,ce.name)}else if(/^W/.test(F)){if(pe=!0,F==="Wtf")G=`${Dt}：チーム初安打 `;else if(/^Wtc(\d+)/.test(F))G=`${Dt}：チーム${F.slice(3)}者連続安打 `;else if(/^Whm(\d+)/.test(F))G=`バッター${we.name}：${F.slice(3)}安打 `;else if(/^Wh(\d+)/.test(F))G=`バッター${we.name}：猛打賞 `;else if(/^Wkb(\d+)/.test(F))G=`バッター${we.name}：三振${F.slice(3)}個目 `;else if(/^Wkc(\d+)/.test(F)){const V=T(ve,"0");G=`ピッチャー${(V==null?void 0:V.name)||""}：${F.slice(3)}者連続三振 `}}const Ye=$===0?l:c,Qe=$===0?c:l;Et.forEach(V=>{const K=V.pos!==void 0?T(ve,V.pos):null;R.push({inning:N,posName:V.posName,fielderName:(K==null?void 0:K.name)||"",play:G.trim(),isHomeFielding:Qe})});const mn=S();P.push({inn:B,ball:k,strk:_,out:x,rnr:mn,trun:C[0],brun:C[1],isHomeBatting:Ye,isHomeFielding:Qe,currentBatterName:_t==="pinch_hit"?Zt:we.name,batterEvent:_t,batterId:Tt,batterName:Zt,runnerActions:Wt,codes:[{cd:F,pli:{sPlay:G}}]});const Fs=G.trim();Fs&&U.push({type:me,cd:F,inningLabel:N,half:$===0?"top":"bot",isHomeBatting:Ye,text:Fs,scoreTop:C[0],scoreBot:C[1],topTeam:d,botTeam:i,ball:k,strk:_,out:x,rnr:mn,basesText:ed(mn),isPitchOnly:pe})}const q=Array.isArray((it=s==null?void 0:s[0])==null?void 0:it[0])?s[0][0]:[],z=Array.isArray((Ze=s==null?void 0:s[0])==null?void 0:Ze[1])?s[0][1]:[];let L=7;for(let F=Math.max(q.length,z.length)-1;F>=0;F--)if(q[F]!==void 0&&q[F]!==-1||z[F]!==void 0&&z[F]!==-1){L=Math.max(7,F+1);break}const j=F=>F==null||F===-1?"":F===300?"x":F>=200?`${F-200}x`:String(F);return{meta:{gid:e==null?void 0:e.gid,date:(e==null?void 0:e.date)||"",title:(e==null?void 0:e.tt)||(t==null?void 0:t.title)||"",stadium:(e==null?void 0:e.pa)||(t==null?void 0:t.stadi)||"",start:(t==null?void 0:t.start)||"",end:(t==null?void 0:t.end)||"",weather:(t==null?void 0:t.weath)||"",topTeam:d,botTeam:i,isHomeTop:l,isHomeBot:c,homeSide:u,homeTid:y,homeRosterIds:p,homeRosterNormNames:b,ti:(e==null?void 0:e.ti)||"",bi:(e==null?void 0:e.bi)||"",maxInnings:L,topInnings:Array.from({length:L},(F,G)=>j(q[G])),botInnings:Array.from({length:L},(F,G)=>j(z[G])),topSum:{r:((Ge=(De=s==null?void 0:s[1])==null?void 0:De[0])==null?void 0:Ge[0])??C[0],h:((se=(ze=s==null?void 0:s[1])==null?void 0:ze[0])==null?void 0:se[1])??0,b:((Ie=(Y=s==null?void 0:s[1])==null?void 0:Y[0])==null?void 0:Ie[2])??0,e:((an=(Je=s==null?void 0:s[1])==null?void 0:Je[0])==null?void 0:an[3])??0},botSum:{r:((Ds=(Ts=s==null?void 0:s[1])==null?void 0:Ts[1])==null?void 0:Ds[0])??C[1],h:((Ja=(Ns=s==null?void 0:s[1])==null?void 0:Ns[1])==null?void 0:Ja[1])??0,b:((Ms=(Ya=s==null?void 0:s[1])==null?void 0:Ya[1])==null?void 0:Ms[2])??0,e:((Ps=(Rs=s==null?void 0:s[1])==null?void 0:Rs[1])==null?void 0:Ps[3])??0}},timeline:U,pcl:P,errorEvents:R,fld:(e==null?void 0:e.fld)||[],playerMap:r}}function ko(e,t=!1,n="all"){const{meta:a,timeline:s}=e,r=[];r.push("=================================================="),r.push(`試合戦績文字起こし: ${a.topTeam} vs ${a.botTeam}`),r.push(`日時: ${a.date||"不明"}${a.start?` (${a.start}〜${a.end||""})`:""} / 球場: ${a.stadium||"不明"} / 大会: ${a.title||"記録"}`),r.push("=================================================="),r.push("");const o=Array.from({length:a.maxInnings},(i,l)=>String(l+1));r.push(["チーム",...o,"R","H","B","E"].join(" | ")),r.push([a.topTeam,...a.topInnings.map(i=>i||"-"),a.topSum.r,a.topSum.h,a.topSum.b,a.topSum.e].join(" | ")),r.push([a.botTeam,...a.botInnings.map(i=>i||"-"),a.botSum.r,a.botSum.h,a.botSum.b,a.botSum.e].join(" | ")),a.ti&&r.push(a.ti),a.bi&&r.push(a.bi),r.push("");const d=(i,l)=>{const c=Math.max(0,Math.min(l,i||0));return"●".repeat(c)+"○".repeat(l-c)};return s.forEach(i=>{if(!(n!=="all"&&i.inningLabel!==n)&&!(!t&&i.isPitchOnly))if(i.type==="inning_header")r.push(`
--- ${i.text} ---`);else if(i.type==="batter")r.push(`■ ${i.text}`);else if(i.type==="inning_end"||i.type==="game_end")r.push(`  ▶ ${i.text} (${a.topTeam} ${i.scoreTop}-${i.scoreBot} ${a.botTeam})`);else{const l=t?`[B:${d(i.ball,4)} S:${d(i.strk,3)} O:${d(i.out,3)}]`:`[O:${d(i.out,3)}]`,c=`${a.topTeam} ${i.scoreTop}-${i.scoreBot} ${a.botTeam} ${l} ${i.basesText}`;r.push(`  ${i.text}`),r.push(`    ${c}`)}}),r.join(`
`)}function Yl(){const e=Jt.length>0?Jt:Ut;if(Jt.length>0)return e;const t=new Set((qt||[]).map(s=>String(s.id))),n=new Set((jt.games||[]).map(s=>String(s.id))),a=new Set((jt.games||[]).map(s=>`${Gt(s.date)}_${(s.team_first||"").trim()}_${(s.team_second||"").trim()}`));return n.size===0&&qt.length>0?[]:e.filter(s=>{if(qt.length===0)return!0;const r=s.gid!==void 0&&s.gid!==null?String(s.gid):"";if(r&&t.has(r))return n.has(r);const o=`${Gt(s.date)}_${(s.tn||"").trim()}_${(s.bn||"").trim()}`;return a.has(o)})}function la(e=!0,t=null){const n=document.getElementById("detail-db-status-badge"),a=document.getElementById("btn-detail-exit-preview"),s=document.getElementById("detail-empty-notice"),r=document.getElementById("detail-scope-select"),o=document.getElementById("detail-games-quicklist"),d=document.getElementById("detail-jump-transcript-bar"),i=document.getElementById("detail-team-overview"),l=document.getElementById("detail-analysis-dashboard"),c=document.getElementById("detail-transcript-panel");if(!r)return;const u=Yl(),m=Jt.length>0;if(n&&(n.textContent=m?`一時プレビュー表示中 (${u.length}試合)`:`DB保存詳細データ: 全${Ut.length}試合（フィルタ一致: ${u.length}試合 / 集計対象: ${(jt.games||[]).length}試合）`),a==null||a.classList.toggle("hidden",!m),u.length===0){s==null||s.classList.remove("hidden"),o==null||o.classList.add("hidden"),d==null||d.classList.add("hidden"),i==null||i.classList.add("hidden"),l==null||l.classList.add("hidden"),c==null||c.classList.add("hidden"),r.innerHTML='<option value="">表示できる詳細データがありません</option>';return}s==null||s.classList.add("hidden");const g=t||(e?r.value:"all")||"all",y=[`<option value="all">📊 フィルタ一致 全試合合算 (${u.length}試合) ※選手打撃・打球方向・エラー傾向</option>`,...u.map(b=>{const v=da(b);return`<option value="${b.gid}">📋 ${te(b.date||"日付不明")} | ${te(b.tn)} ${te(v)} ${te(b.bn)} (${te(b.tt||"試合")})</option>`})].join("");r.innerHTML=y,g==="all"||u.some(b=>String(b.gid)===String(g))?r.value=g:r.value="all";const h=r.value,p=(h==="all"?u:u.filter(b=>String(b.gid)===String(h))).map(b=>td(b));h!=="all"&&p.length===1?(jn=p[0],na="all",Bo(),c==null||c.classList.remove("hidden"),d==null||d.classList.remove("hidden"),o==null||o.classList.add("hidden")):(jn=null,c==null||c.classList.add("hidden"),d==null||d.classList.add("hidden"),o&&(o.innerHTML=`
                <div class="text-xs font-bold text-gray-700 mb-2">📝 試合ごとのスコアボード＆戦績文字起こしを見る（クリックで切り替え）:</div>
                <div class="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto">
                    ${u.map(b=>{const v=da(b);return`<button type="button" data-quick-gid="${b.gid}" class="text-xs px-2.5 py-1 rounded-lg border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100 text-indigo-900 font-semibold transition-colors">${te(b.date||"")} ${te(b.tn)} ${te(v)} ${te(b.bn)}</button>`}).join("")}
                </div>
            `,o.classList.remove("hidden"),o.querySelectorAll("button[data-quick-gid]").forEach(b=>{b.addEventListener("click",()=>{var v;la(!0,b.dataset.quickGid),(v=document.getElementById("detail-transcript-panel"))==null||v.scrollIntoView({behavior:"smooth",block:"start"})})}))),It=nd(p),i==null||i.classList.remove("hidden"),l==null||l.classList.remove("hidden"),nc(It),ad()}function Bo(){const e=jn;if(!e)return;const{meta:t,timeline:n}=e;document.getElementById("detail-transcript-title").textContent=`📋 ${t.topTeam} ${t.topSum.r} - ${t.botSum.r} ${t.botTeam}`,document.getElementById("detail-transcript-meta").textContent=`${t.date||""}${t.start?` (${t.start}〜${t.end||""})`:""} | ${t.title||"記録"} | 球場: ${t.stadium||"不明"}${t.weather?` | 天候: ${t.weather}`:""}`;const a=document.getElementById("detail-scoreboard-table");if(a){const u=Array.from({length:t.maxInnings},(y,h)=>`<th class="p-1.5 border bg-gray-100 w-7">${h+1}</th>`).join(""),m=t.topInnings.map(y=>`<td class="p-1.5 border">${te(y)}</td>`).join(""),g=t.botInnings.map(y=>`<td class="p-1.5 border">${te(y)}</td>`).join("");a.innerHTML=`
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
                    <td class="p-1.5 border text-left dash-sticky-col ${t.isHomeTop?"bg-purple-50 text-purple-800 font-black":"bg-white text-green-800 font-bold"}">${te(t.topTeam)}</td>
                    ${m}
                    <td class="p-1.5 border font-black bg-gray-50">${t.topSum.r}</td>
                    <td class="p-1.5 border bg-gray-50">${t.topSum.h}</td>
                    <td class="p-1.5 border bg-gray-50">${t.topSum.b}</td>
                    <td class="p-1.5 border bg-gray-50">${t.topSum.e}</td>
                </tr>
                <tr class="${t.isHomeBot?"bg-purple-50 font-bold":"bg-white"}">
                    <td class="p-1.5 border text-left dash-sticky-col ${t.isHomeBot?"bg-purple-50 text-purple-800 font-black":"bg-white text-green-800 font-bold"}">${te(t.botTeam)}</td>
                    ${g}
                    <td class="p-1.5 border font-black bg-gray-50">${t.botSum.r}</td>
                    <td class="p-1.5 border bg-gray-50">${t.botSum.h}</td>
                    <td class="p-1.5 border bg-gray-50">${t.botSum.b}</td>
                    <td class="p-1.5 border bg-gray-50">${t.botSum.e}</td>
                </tr>
            </tbody>
        `}const s=document.getElementById("detail-battery-hr-info");if(s){const u=[];t.ti&&u.push(`<div>${te(t.ti)}</div>`),t.bi&&u.push(`<div>${te(t.bi)}</div>`),s.innerHTML=u.join(""),s.classList.toggle("hidden",u.length===0)}const r=document.getElementById("detail-transcript-half-tabs");if(r){const u=[];n.forEach(g=>{g.type==="inning_header"&&!u.includes(g.inningLabel)&&u.push(g.inningLabel)});const m=(g,y)=>{const h=na===g;return`<button type="button" data-half-filter="${te(g)}" class="px-2.5 py-1 rounded-full text-xs font-bold border transition-colors shrink-0 whitespace-nowrap ${h?"bg-emerald-700 text-white border-emerald-700":"bg-white text-gray-700 border-gray-300 hover:bg-gray-100"}">${te(y)}</button>`};r.innerHTML=m("all","全体")+u.map(g=>m(g,g)).join(""),r.querySelectorAll("button[data-half-filter]").forEach(g=>{g.addEventListener("click",()=>{na=g.dataset.halfFilter,Bo()})})}const o=document.getElementById("detail-transcript-timeline");if(!o)return;const d=n.filter(u=>!(na!=="all"&&u.inningLabel!==na||!ms&&u.isPitchOnly)),i=u=>{const m=u&1?"#f59e0b":"#ffffff",g=u&2?"#f59e0b":"#ffffff",y=u&4?"#f59e0b":"#ffffff";return`<svg viewBox="0 0 36 24" class="w-8 h-5 inline-block align-middle shrink-0" aria-label="${te(ed(u))}">
            <polygon points="18,2 23,7 18,12 13,7" fill="${g}" stroke="#9ca3af" stroke-width="1.2"/>
            <polygon points="25,9 30,14 25,19 20,14" fill="${m}" stroke="#9ca3af" stroke-width="1.2"/>
            <polygon points="11,9 16,14 11,19 6,14" fill="${y}" stroke="#9ca3af" stroke-width="1.2"/>
        </svg>`},l=(u,m,g,y,h)=>{const f=Math.max(0,Math.min(y,g||0)),p=Array.from({length:y},(b,v)=>`<span class="inline-block w-2.5 h-2.5 rounded-full border ${v<f?h:"bg-white border-gray-300"}"></span>`).join("");return`<span class="inline-flex items-center gap-0.5 shrink-0" data-count-type="${u}"><span class="inline-block w-2.5 text-center font-black text-[11px] leading-none mr-0.5 ${m}">${u}</span>${p}</span>`},c=u=>{if(!ms)return`<span class="inline-flex items-center shrink-0" title="O:${u.out||0}">${l("O","text-red-600",u.out,3,"bg-red-500 border-red-600")}</span>`;const m=Math.max(0,Math.min(4,u.ball||0)),g=Math.max(0,Math.min(3,u.strk||0)),y=Math.max(0,Math.min(3,u.out||0));return`<span class="inline-flex items-center gap-x-2 shrink-0" title="B:${m} S:${g} O:${y}">${l("B","text-green-700",m,4,"bg-green-500 border-green-600")}${l("S","text-amber-600",g,3,"bg-amber-400 border-amber-500")}${l("O","text-red-600",y,3,"bg-red-500 border-red-600")}</span>`};o.innerHTML=d.map(u=>u.type==="inning_header"?`<div class="bg-amber-50 border border-amber-200 text-amber-950 font-black px-3 py-1.5 rounded text-sm mt-2">${te(u.text)}</div>`:u.type==="batter"?`<div class="bg-emerald-900 text-white font-bold px-3 py-1.5 rounded text-xs tracking-wide">${te(u.text)}</div>`:u.type==="inning_end"||u.type==="game_end"?`<div class="bg-gray-200 text-gray-800 font-bold px-3 py-1 rounded text-xs flex justify-between items-center">
                <span>${te(u.text)}</span>
                <span class="text-[11px] text-gray-600">${te(u.topTeam)} ${u.scoreTop}-${u.scoreBot} ${te(u.botTeam)}</span>
            </div>`:`<div class="border px-3 py-2 rounded shadow-sm ${u.isPitchOnly?"bg-gray-50 border-gray-200 text-gray-600":"bg-white border-emerald-200 text-emerald-950"}">
            <div class="text-xs font-bold">${te(u.text)}</div>
            <div class="text-[11px] text-gray-600 mt-1 flex flex-wrap items-center justify-between gap-2">
                <span>${te(u.topTeam)} <strong class="text-gray-900">${u.scoreTop}-${u.scoreBot}</strong> ${te(u.botTeam)}</span>
                <span class="ml-auto flex flex-wrap items-center justify-end gap-2 shrink-0">${c(u)}<span class="inline-flex items-center gap-1 w-[104px] shrink-0" data-runner-slot="fixed">${i(u.rnr)}<span class="text-[10px] text-gray-500 whitespace-nowrap">${te(u.basesText)}</span></span></span>
            </div>
        </div>`).join("")}async function Ql(){if(!jn)return;const e=ko(jn,ms,na);try{await navigator.clipboard.writeText(e),alert("試合経過のテキストをクリップボードにコピーしました。")}catch{alert("クリップボードへのコピーに失敗しました。ダウンロードボタンをご利用ください。")}}function Xl(){if(!jn)return;const{meta:e}=jn,t=ko(jn,ms,na),n=(e.date||"").replace(/[^0-9]/g,"")||String(e.gid||"game");xr("\uFEFF"+t,"text/plain;charset=utf-8;",`戦績文字起こし_${n}_${e.topTeam}_vs_${e.botTeam}.txt`)}function Zl(){const e=document.getElementById("detail-analysis-file");if(!e||!e.files||e.files.length===0)return alert("ファイルを選択してください。");const t=e.files[0],n=new FileReader;n.onload=function(a){var s;try{const r=String(a.target.result||"").replace(/^\uFEFF/,""),o=JSON.parse(r);if(Array.isArray(o.game)?o.game.length>0:!!(o.game||o.cd&&o.cf)){Jt=Yi(o).gameDetails,la(!1,Jt.length===1?String(Jt[0].gid):"all");return}const i=tc(o);if(!i)return alert("詳細データのパースに失敗しました (game配列またはsysdata23が見つかりません)。");It=i,(s=document.getElementById("detail-analysis-dashboard"))==null||s.classList.remove("hidden"),ad()}catch(r){console.error(r),alert("JSONデータのパースに失敗しました。ファイル形式を確認してください。")}},n.readAsText(t)}function Ia(e){const t=String(e||"").trim();return!t||t==="不明"?!0:/に代わり|に代打|に代走|が(?:ピッチャー|キャッチャー|ファースト|セカンド|サード|ショート|レフト|センター|ライト|DH|指名打者)へ/.test(t)}function ec(e){return!e||e.pa===0&&e.ab===0&&e.hits===0&&e.strikeout===0&&e.walk===0&&e.groundout===0&&e.flyout===0&&e.otherout===0&&e.rbi===0}function nd(e){const t={innings:{},batters:{},batterDisplayNames:{},homeRosterNormNames:new Set,steals:{},errors:{byInning:{},byPosition:{},byPlayer:{}},counts:{}},n=r=>{const o=String(r).match(/^(\d+回)/),d=o?o[1]:r;return t.innings[d]||(t.innings[d]={ourRuns:0,oppRuns:0,outs:{strikeout:0,groundout:0,flyout:0,other:0}}),t.innings[d]},a=r=>{if(Ia(r))return null;const o=et(r);return o?(t.batters[o]||(t.batterDisplayNames[o]=r,t.batters[o]={pa:0,ab:0,hits:0,strikeout:0,walk:0,groundout:0,flyout:0,otherout:0,rbi:0,chances:{pa:0,hits:0,rbi:0},directions:{left:0,center:0,right:0,inner:0,other:0},counts:{}}),t.batters[o]):null},s=r=>[2,3,4,5,6,7].includes(r);return e.forEach(r=>{var U,R;const{meta:o,pcl:d,errorEvents:i,fld:l,playerMap:c}=r,u=!!o.isLegacy,m=o.isHomeTop&&!o.isHomeBot||!o.isHomeTop&&o.isHomeBot,g=(o.topTeam||"").trim(),y=(o.botTeam||"").trim(),h=!!(o.isHomeTop&&o.isHomeBot||g==="ありんこ"||g==="アントス"||y==="ありんこ"||y==="アントス"||(o.title||"").includes("紅白"));if(e.length>1&&!u&&(!m||h))return;for(let S=0;S<o.maxInnings;S++){const T=o.topInnings[S],A=o.botInnings[S];if(!T&&!A)continue;const H=n(`${S+1}回`),O=T&&T!=="x"&&parseInt(T,10)||0,q=A&&A!=="x"&&parseInt(A,10)||0;o.isHomeTop?(H.ourRuns+=O,H.oppRuns+=q):o.isHomeBot?(H.ourRuns+=q,H.oppRuns+=O):H.ourRuns+=O+q}if(!u&&!o.isHomeTop&&!o.isHomeBot)return;const f=o.homeRosterIds instanceof Set?o.homeRosterIds:null,p=o.homeRosterNormNames instanceof Set?o.homeRosterNormNames:null;p&&m&&p.forEach(S=>{S&&t.homeRosterNormNames.add(S)});const b=S=>{if(Ia(S))return!1;const T=et(S);return T?m&&p&&p.size>0?p.has(T):!0:!1},v=new Map;let E=0;i.forEach(S=>{if(m&&!S.isHomeFielding)return;E++,t.errors.byInning[S.inning]=(t.errors.byInning[S.inning]||0)+1;const T=S.posName||"その他";if(t.errors.byPosition[T]=(t.errors.byPosition[T]||0)+1,S.fielderName&&b(S.fielderName)){const A=et(S.fielderName);v.set(A,(v.get(A)||0)+1),t.errors.byPlayer[A]||(t.errors.byPlayer[A]=[]),t.errors.byPlayer[A].push({inning:`${o.date?o.date+" ":""}${S.inning}`,play:`[${T}] ${S.play}`})}});const $=o.isHomeTop?((U=o.topSum)==null?void 0:U.e)||0:o.isHomeBot&&((R=o.botSum)==null?void 0:R.e)||0;if(!u&&(m||h)&&Array.isArray(l)&&(E===0||$>0&&E<$)){const S=new Map;l.forEach(T=>{var j,W;const A=parseInt(T.pid,10),H=((j=c.get(A))==null?void 0:j.name)||((W=yt.find(de=>de.id==T.pid))==null?void 0:W.name);if(o.homeTid!=null&&T.tid!=null){if(String(T.tid)!==String(o.homeTid))return}else if(m&&f&&f.size>0){const de=!isNaN(A)&&f.has(String(A)),oe=!!(H&&(p!=null&&p.has(et(H))));if(!de&&!oe)return}const O=Array.isArray(T.st)&&parseInt(T.st[4],10)||0;if(O<=0||!H||Ia(H))return;const q=et(H),z=Ji[T.st[0]]||"守備";S.has(q)||S.set(q,{total:0,items:[]});const L=S.get(q);L.total+=O,L.items.push({posLabel:z,cnt:O})}),S.forEach((T,A)=>{let H=T.total-(v.get(A)||0);H<=0||(t.errors.byPlayer[A]||(t.errors.byPlayer[A]=[]),T.items.forEach(({posLabel:O,cnt:q})=>{const z=Math.min(H,q);for(let L=0;L<z;L++)t.errors.byPosition[O]=(t.errors.byPosition[O]||0)+1,t.errors.byInning.記録集計=(t.errors.byInning.記録集計||0)+1,t.errors.byPlayer[A].push({inning:o.date||"試合内",play:`記録失策 (${O})`});H-=z}))})}let B="1回表",k=null,_=null,x=null,I=null,w=!1,C=!1,D=0,N=0;const P=()=>{k=null,_=null,x=null,I=null,w=!1,C=!1};d.forEach(S=>{const T=S.rnr,A=u?!0:m?!!S.isHomeBatting:!!(o.isHomeTop&&o.isHomeBot);(S.codes||[]).forEach(H=>{var de,oe;const O=H.cd||"",q=(((de=H.pli)==null?void 0:de.sPlay)||"").trim();if(!q){if(/^I[tb]\d+$/.test(O)||/^A[tb]\d+/.test(O)||O==="Ah"||O==="Nb"){P(),D=0,N=0;return}D=S.ball,N=S.strk;return}const z=q.match(/^(\d+回(?:表|ｳﾗ|裏))/);if(z&&(B=z[1]),/^I[tb]\d+$/.test(O)||/^A[tb]\d+/.test(O)||O==="Ah"||O==="Nb"){P(),D=0,N=0;return}const L=Ia(q)||/に代わり|に代打|に代走/.test(q),j=q.match(/^\d+番.+?に代打(.+?)(?:#\d+)?$/),W=!j&&!L?q.match(/^\d+番(.+?)(?:#\d+)?$/):null;if(S.batterEvent==="pa_start"||O==="Na"||u&&!S.batterEvent&&W){if(A){const Z=(S.batterName||(W?W[1]:"")||((oe=q.match(/^\d+番(.+?)(?:#\d+)?$/))==null?void 0:oe[1])||"").trim();if(b(Z)){const X=et(Z),le=a(Z);if(le){k=X,_=le,_.pa++;const ee=s(T);ee&&_.chances.pa++,x=X,I=le,w=ee,C=!1}else P()}else P()}else P();D=0,N=0;return}if(S.batterEvent==="pinch_hit"||/^Sh(?:a|[0-9a-z])#\d+:/.test(O)||u&&!S.batterEvent&&j){if(A){const Z=(S.batterName||(j?j[1]:"")).trim();if(b(Z)){const X=et(Z),le=a(Z);if(le){if(I&&!C&&I!==le){I.pa=Math.max(0,I.pa-1),w&&(I.chances.pa=Math.max(0,I.chances.pa-1)),x&&ec(I)&&(delete t.batters[x],delete t.batterDisplayNames[x]),le.pa++;const ee=w||s(T);ee&&le.chances.pa++,x=X,I=le,w=ee}k=X,_=le}}}D=S.ball,N=S.strk;return}if(/^S/.test(O)||u&&L){D=S.ball,N=S.strk;return}if(A&&(O.startsWith("Rs")||O.startsWith("Rf")||O.startsWith("Rd")||!/^S/.test(O)&&q.includes("盗塁")))if(Array.isArray(S.runnerActions)&&S.runnerActions.length>0)S.runnerActions.forEach(Z=>{if(!b(Z==null?void 0:Z.name))return;const X=et(Z.name);!X||X==="打者"||(t.steals[X]||(t.steals[X]={attempts:0,success:0,fail:0}),t.steals[X].attempts++,Z.isOut||q.includes("失敗")?t.steals[X].fail++:t.steals[X].success++)});else{const Z=q.match(/(?:ランナー|打者)([^0-9\s]+(?:\s[^0-9\s]+)?)(?:\d+塁|本塁|$)/);if(Z&&b(Z[1])){const X=et(Z[1]);X&&X!=="打者"&&(t.steals[X]||(t.steals[X]={attempts:0,success:0,fail:0}),t.steals[X].attempts++,q.includes("失敗")||q.includes("アウト")?t.steals[X].fail++:t.steals[X].success++)}}if(A&&_){const Z=q.match(/生還/g);if(Z&&!O.startsWith("Ew")&&!O.startsWith("Ep")&&!O.startsWith("Dk")&&!O.startsWith("Rs")&&(_.rbi+=Z.length,s(T)&&(_.chances.rbi+=Z.length)),/^(H[1-4]|Go|Gob|Fo|Fob|Fof|Fol|Ko|Bb|Db|K[wpt])/.test(O)){if(!I){_.pa++;const Me=s(T);Me&&_.chances.pa++,x=k,I=_,w=Me}C=!0;const ee=`${Math.min(3,D)}-${Math.min(2,N)}`;t.counts[ee]||(t.counts[ee]={pa:0,hits:0}),t.counts[ee].pa++,/^H[1-4]/.test(O)&&t.counts[ee].hits++,_.counts[ee]||(_.counts[ee]={pa:0,hits:0}),_.counts[ee].pa++,/^H[1-4]/.test(O)&&_.counts[ee].hits++}const le=n(B);/^H[1-4]/.test(O)?(_.hits++,_.ab++,s(T)&&_.chances.hits++,q.includes("レフト")?_.directions.left++:q.includes("センター")?_.directions.center++:q.includes("ライト")?_.directions.right++:q.includes("内野")||/ピッチャー|キャッチャー|ファースト|セカンド|サード|ショート/.test(q)?_.directions.inner++:_.directions.other++):/^(Bb|Db)/.test(O)?_.walk++:O==="Ko"||/^K[wpt]/.test(O)?(_.strikeout++,_.ab++,le.outs.strikeout++):/^Gob?/.test(O)?(O.includes("Cb")||_.ab++,_.groundout++,le.outs.groundout++,q.includes("サード")||q.includes("ショート")?_.directions.left++:q.includes("セカンド")||q.includes("ファースト")?_.directions.right++:_.directions.inner++):/^Fo/.test(O)&&(_.flyout++,O.includes("Cf")||_.ab++,le.outs.flyout++,q.includes("レフト")?_.directions.left++:q.includes("センター")?_.directions.center++:q.includes("ライト")?_.directions.right++:_.directions.inner++)}D=S.ball,N=S.strk})})}),t}function tc(e){const t=e!=null&&e.sys?e.sys.find(a=>a.ke==="sysdata23"):null;if(!t||!t.va)return null;const n=nt(t.va,null);return!n||!Array.isArray(n.pcl)?null:nd([{meta:{date:"",isLegacy:!0,isHomeTop:!1,isHomeBot:!1,maxInnings:0,topInnings:[],botInnings:[]},pcl:n.pcl,errorEvents:[],fld:[],playerMap:new Map}])}async function nc(e){if(!e)return;await $s();const t=Object.keys(e.innings).sort((o,d)=>(parseInt(o,10)||99)-(parseInt(d,10)||99)),n=t.map(o=>e.innings[o].ourRuns),a=t.map(o=>e.innings[o].oppRuns);Rt.innings&&Rt.innings.destroy();const s=document.getElementById("chart-detail-innings");s&&(Rt.innings=new window.Chart(s.getContext("2d"),{type:"bar",data:{labels:t,datasets:[{label:"自チーム得点",data:n,backgroundColor:"rgba(0, 165, 139, 0.8)"},{label:"失点",data:a,backgroundColor:"rgba(196, 30, 36, 0.78)"}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"top",labels:{boxWidth:10,padding:8,font:{size:10}}}},scales:{x:{ticks:{font:{size:10}}},y:{beginAtZero:!0,ticks:{stepSize:1,font:{size:10}}}}}}));const r=document.getElementById("detail-team-errors-summary");if(r){const o=Object.entries(e.errors.byPosition).sort((c,u)=>u[1]-c[1]),d=c=>{const u=String(c).match(/^(\d+)回(表|ｳﾗ|裏)?/);return u?parseInt(u[1],10)*10+(u[2]==="表"?0:1):9999},i=Object.entries(e.errors.byInning).sort((c,u)=>d(c[0])-d(u[0])||c[0].localeCompare(u[0])),l=o.reduce((c,[,u])=>c+u,0);o.length===0?r.innerHTML='<div class="text-gray-400 text-center py-6">対象試合で記録されたエラーはありません</div>':r.innerHTML=`
                <div class="flex items-center justify-between text-[11px] font-bold text-yellow-900 bg-yellow-100/70 border border-yellow-200 rounded px-2.5 py-1 mb-2">
                    <span>総記録エラー数</span>
                    <span class="text-sm font-black">${l} 件</span>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3">
                    ${o.map(([c,u])=>`
                        <div class="bg-yellow-50 border border-yellow-200 rounded p-2 text-center">
                            <div class="text-[11px] font-bold text-yellow-800">${te(c)}</div>
                            <div class="text-lg font-black text-yellow-700">${u} 件</div>
                        </div>
                    `).join("")}
                </div>
                <div class="text-[11px] text-gray-600 border-t pt-2">
                    <strong>発生イニング別:</strong> ${i.map(([c,u])=>`${te(c)}(${u})`).join(" / ")}
                </div>
            `}}function ad(){if(!It)return;const e=document.getElementById("detail-player-select");if(!e)return;const t=new Set;if(It.homeRosterNormNames instanceof Set&&It.homeRosterNormNames.size>0)It.homeRosterNormNames.forEach(o=>{o&&t.add(o)});else{const o=new Map((yt||[]).map(i=>[String(i.id),i])),d=i=>{(i||[]).forEach(l=>{var m;const c=((m=o.get(String(l.player_id)))==null?void 0:m.name)||l.player_name||"",u=et(c);u&&c!=="不明"&&!Ia(c)&&t.add(u)})};d(jt.bStats),d(jt.pStats),d(jt.fStats)}const s=Object.keys(It.batters).filter(o=>{const d=It.batterDisplayNames[o]||o;return Ia(d)||t.size===0?!1:t.has(o)}).sort((o,d)=>(It.batterDisplayNames[o]||o).localeCompare(It.batterDisplayNames[d]||d));if(s.length===0){e.innerHTML='<option value="">該当する対象チームの選手がいません</option>',e.value="",e.onchange=null,Pr("");return}const r=e.value;e.innerHTML=s.map(o=>`<option value="${te(o)}">${te(It.batterDisplayNames[o]||o)}</option>`).join(""),r&&s.includes(r)?e.value=r:e.value=s[0],e.onchange=function(o){Pr(o.target.value)},Pr(e.value||s[0])}async function Pr(e){if(!It)return;await $s();const t=e?et(e):"",n={pa:0,ab:0,hits:0,strikeout:0,walk:0,groundout:0,flyout:0,otherout:0,rbi:0,chances:{pa:0,hits:0},directions:{left:0,center:0,right:0,inner:0,other:0},counts:{}},a=t&&(It.batters[t]||It.batters[e])||n;document.getElementById("stat-p-hits").textContent=a.hits,document.getElementById("stat-p-strikeouts").textContent=a.strikeout,document.getElementById("stat-p-groundouts").textContent=a.groundout,document.getElementById("stat-p-flyouts").textContent=a.flyout,document.getElementById("stat-p-walks").textContent=a.walk||0,document.getElementById("stat-p-others").textContent=a.otherout;const s=a.ab||Math.max(0,a.pa-(a.walk||0)),r=s>0?a.hits/s:0;document.getElementById("stat-p-avg").textContent=r.toFixed(3).replace(/^0/,""),Rt.playerBattingResult&&(Rt.playerBattingResult.destroy(),Rt.playerBattingResult=null);const o=document.getElementById("chart-detail-player-batting-result");if(o&&t){const E=o.getContext("2d");Rt.playerBattingResult=new window.Chart(E,{type:"doughnut",data:{labels:["安打","三振","ゴロ","フライ","四死球","他"],datasets:[{data:[a.hits,a.strikeout,a.groundout,a.flyout,a.walk||0,a.otherout],backgroundColor:["#00A58B","#C41E24","#D97706","#1E2B7A","#4F46E5","#94A3B8"]}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1}}}})}Rt.playerDirection&&(Rt.playerDirection.destroy(),Rt.playerDirection=null);const d=document.getElementById("chart-detail-player-direction");if(d&&t){const E=[a.directions.left,a.directions.center,a.directions.right,a.directions.inner,a.directions.other],$=d.getContext("2d");Rt.playerDirection=new window.Chart($,{type:"doughnut",data:{labels:["レフト","センター","ライト","内野・投捕","その他"],datasets:[{data:E,backgroundColor:["#C41E24","#1E2B7A","#00A58B","#D97706","#64748B"]}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"bottom",labels:{boxWidth:10,padding:8,font:{size:10}}}}}})}const i=a.chances.pa,l=a.chances.hits,c=i>0?l/i:0;document.getElementById("stat-p-chance-avg").textContent=c.toFixed(3).replace(/^0/,""),document.getElementById("stat-p-chance-detail").textContent=`${i}打席 ${l}安打`,document.getElementById("stat-p-rbi").textContent=a.rbi;const u=t&&It.steals[t]||{attempts:0,success:0},m=u.attempts>0?u.success/u.attempts*100:0;document.getElementById("stat-p-steal-rate").textContent=m.toFixed(1)+"%",document.getElementById("stat-p-steal-detail").textContent=`成功 ${u.success} / 企図 ${u.attempts}`;const g=t&&It.errors.byPlayer[t]||[];document.getElementById("stat-p-errors-count").textContent=`${g.length} 件`;const y=document.getElementById("stat-p-errors-detail");y&&(g.length===0?y.innerHTML='<div class="text-gray-400 text-center py-2">対象期間・試合でエラーの記録はありません</div>':y.innerHTML=g.map(E=>`
                <div class="border-b pb-1 last:border-0 mb-1">
                    <span class="font-bold text-[#1E2B7A] bg-[#EEF1FA] px-1 rounded">${te(E.inning)}</span>
                    <span class="text-gray-700">${te(E.play)}</span>
                </div>
            `).join(""));const h=a.counts||{},f=["0-0","1-0","2-0","3-0","0-1","1-1","2-1","3-1","0-2","1-2","2-2","3-2"],p=f.map(E=>h[E]?h[E].pa:0),b=f.map(E=>h[E]?h[E].hits:0);Rt.playerCount&&(Rt.playerCount.destroy(),Rt.playerCount=null);const v=document.getElementById("chart-detail-player-count");if(v&&t){const E=v.getContext("2d");Rt.playerCount=new window.Chart(E,{type:"bar",data:{labels:f,datasets:[{label:"打席数",data:p,backgroundColor:"rgba(30, 43, 122, 0.72)"},{label:"安打数",data:b,backgroundColor:"rgba(0, 165, 139, 0.82)"}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"top",labels:{boxWidth:10,padding:8,font:{size:10}}}},scales:{x:{ticks:{font:{size:10}}},y:{beginAtZero:!0,ticks:{stepSize:1,font:{size:10}}}}}})}}const ac="https://arcdgbzqfengqyvfbodt.supabase.co",sc="sb_publishable_Ei6ti5lKjAECmi36haftpw_DQsKMp4p";let ut=null;try{!window.supabaseClient&&window.supabase&&window.supabase.createClient&&(window.supabaseClient=window.supabase.createClient(ac,sc)),ut=window.supabaseClient}catch(e){console.error("Supabase Client initialize error:",e)}const Is=11;let Ke=[],He="team_default",ln=[],kt=[],at=[],Yt="",is=null,ne="normal",J=1,ui=!1,qn=null,Fr=null;function xt(e){const t=Math.floor(Number(e));return!Number.isFinite(t)||t<1?1:Math.min(Is,t)}function ha(){return Ke.find(e=>e.id===He)||Ke[0]||{id:"team_default",name:"ありんこアントス (A軍)"}}function bn(){return kt.filter(e=>(e.teamId||"team_default")===He)}function rc(){if(!is){const e=ha();is={id:"",name:"新規配置データ",teamId:He,ruleMode:ne,edhCount:J,mode:nn(ne,J),basePositions:{},customSubstitutions:[],battingOrder:{},playerSnapshots:{},headerInfo:{date:"",tournament:"",teamHome:e.name||"ありんこアントス",teamVisitor:"",manager:"",captain:"",scorer:"",stadium:"",time:""}}}return is}function Ce(){return at.find(e=>e.id===Yt)||rc()}let qe=null,ke=null,Xt=9;const mi={p:"投手",c:"捕手","1b":"一塁手","2b":"二塁手","3b":"三塁手",ss:"遊撃手",lf:"左翼手",cf:"中堅手",rf:"右翼手",dh:"指名打者"},oc={p:"投",c:"捕","1b":"一","2b":"二","3b":"三",ss:"遊",lf:"左",cf:"中",rf:"右"},pi={p:"1",c:"2","1b":"3","2b":"4","3b":"5",ss:"6",lf:"7",cf:"8",rf:"9",dh:"DH"},fi={1:"p",2:"c",3:"1b",4:"2b",5:"3b",6:"ss",7:"lf",8:"cf",9:"rf",10:"dh",d:"dh",dh:"dh"},fs=["p","c","1b","2b","3b","ss","lf","cf","rf"],ic=["p","c","1b","2b","3b","ss","lf","cf","rf","dh"],dc=["c","1b","2b","3b","ss","lf","cf","rf","dh"];function nn(e,t=J){return e==="dh"?10:e==="edh"?9+xt(t):9}function Lo(e=J){const t=xt(e),n=[];for(let a=1;a<=t;a++)n.push(`edh${a}`);return n}function Nn(e=ne,t=J){return e==="dh"?ic:e==="edh"?[...fs,...Lo(t)]:fs}function Ga(e=ne,t=J){return e==="dh"?dc:e==="edh"?[...fs,...Lo(t)]:fs}function Ct(e,t=J){if(mi[e])return mi[e];const n=/^edh(\d+)$/i.exec(String(e||""));if(n){const a=parseInt(n[1],10);return xt(t)===1&&a===1?"EDH":`EDH${a}`}return String(e||"")}function Un(e,t=J){if(pi[e])return pi[e];const n=/^edh(\d+)$/i.exec(String(e||""));if(n){const a=parseInt(n[1],10);return xt(t)===1&&a===1?"EDH":`EDH${a}`}return String(e||"")}function lc(e){const t=String(e||"").trim().toLowerCase();if(!t)return null;if(fi[t])return fi[t];if(t==="edh")return"edh1";const n=/^edh(\d+)$/.exec(t);if(n){const a=parseInt(n[1],10);if(a>=1&&a<=Is)return`edh${a}`}return null}function Ao(e=ne,t=J){return e==="dh"?"DH制 (打順9人+投手)":e==="edh"?`EDH制 (${9+xt(t)}人打ち)`:"通常 (9人制)"}function vr(e,t,n){if(!(!e||!t||!t.details)){if(t.type==="swap"){const{pos1:a,pos2:s}=t.details;if(n.includes(a)&&n.includes(s)){const r=e[a];e[a]=e[s],e[s]=r}}else if(t.type==="sub"){const{outPlayerId:a,inPlayerId:s,pos:r}=t.details;if(a){const o=Object.keys(e).find(d=>n.includes(d)&&e[d]===a);o&&(e[o]=s)}else r&&n.includes(r)&&(e[r]=s)}else if(t.type==="rotation"){const s=(t.details.positions||[]).filter(r=>n.includes(r));if(s.length>1){const r=s.map(o=>e[o]);for(let o=0;o<s.length;o++){const d=r[(o-1+s.length)%s.length];e[s[o]]=d}}}}}function Ve(e,t=!1){const n=document.getElementById("sim-toast");n&&(n.textContent=e,n.classList.remove("hidden","bg-gray-900/95","bg-red-700/95"),n.classList.add(t?"bg-red-700/95":"bg-gray-900/95"),Fr&&clearTimeout(Fr),Fr=setTimeout(()=>{n.classList.add("hidden")},2500))}async function zs(){try{if(Xc(),await cc(),Cn(),Er(),Zn(),at.length>0){Yt=at[0].id;const e=document.getElementById("sim-pattern-select");e&&(e.value=Yt);const t=Ce();t&&(ne=t.ruleMode||"normal",J=xt(t.edhCount||1),Xt=nn(ne,J),t.teamId&&Ke.some(n=>n.id===t.teamId)&&(He=t.teamId,Cn()))}else ne="normal",J=1,Xt=9;ea(),ar("setup"),rt(),Le()}catch(e){console.error("Fatal initialization error:",e),alert(`アプリケーションの初期化中にエラーが発生しました。
詳細: `+e.message)}}function Bn(e){if(!e)return e;e.basePositions||(e.basePositions={}),e.customSubstitutions||(e.customSubstitutions=[]),e.battingOrder||(e.battingOrder={}),e.headerInfo||(e.headerInfo={}),e.teamId||(e.teamId=e.headerInfo.teamId||"team_default"),e.playerSnapshots||(e.playerSnapshots=e.headerInfo.playerSnapshots||{});let t=0;Object.keys(e.basePositions).forEach(s=>{const r=/^edh(\d+)$/i.exec(s);if(r&&e.basePositions[s]){const o=parseInt(r[1],10);o>t&&(t=o)}});const n=e.ruleMode||e.headerInfo.ruleMode;n==="normal"||n==="dh"||n==="edh"?e.ruleMode=n:e.has_dh===!0||e.mode===10?e.ruleMode="dh":t>0?e.ruleMode="edh":e.ruleMode="normal";const a=e.edhCount??e.headerInfo.edhCount??1;return e.edhCount=xt(Math.max(xt(a),t)),e.mode=nn(e.ruleMode,e.edhCount),e}function wr(e,t=!1){const n=e&&!t&&e.playerSnapshots?{...e.playerSnapshots}:{},a=new Set;return e&&(e.basePositions&&Object.values(e.basePositions).forEach(r=>r&&a.add(r)),e.battingOrder&&Object.values(e.battingOrder).forEach(r=>r&&a.add(r)),e.customSubstitutions&&e.customSubstitutions.forEach(r=>{var o,d;r.type==="sub"&&((o=r.details)!=null&&o.outPlayerId&&a.add(r.details.outPlayerId),(d=r.details)!=null&&d.inPlayerId&&a.add(r.details.inPlayerId))})),bn().forEach(r=>a.add(r.id)),a.forEach(r=>{if(t||!n[r]){const o=kt.find(d=>d.id===r);o&&(n[r]={id:o.id,name:o.name,number:o.number||""})}}),n}function st(e,t=null){if(!e)return null;const n=t||Ce();if(n&&n.playerSnapshots&&n.playerSnapshots[e])return n.playerSnapshots[e];const a=kt.find(s=>s.id===e);return a||{id:e,name:"未配置選手",number:""}}async function cc(){let e=!1;if(ut)try{const{data:t,error:n}=await ut.from("sim_players").select("*").order("created_at",{ascending:!0}),{data:a,error:s}=await ut.from("sim_patterns").select("*").order("created_at",{ascending:!1}),{data:r}=await ut.from("master_data").select("data").eq("key","SIM_TEAMS").single(),{data:o}=await ut.from("master_data").select("data").eq("key","SIM_TEMPLATES").single(),{data:d}=await ut.from("master_data").select("data").eq("key","SIM_PLAYERS_MAP").single();if(r&&Array.isArray(r.data)&&r.data.length>0?Ke=r.data:Ke=[{id:"team_default",name:"ありんこアントス (A軍)"},{id:"team_b",name:"ありんこアントス (B軍・ジュニア)"}],He=Ke[0].id,o&&Array.isArray(o.data)?ln=o.data:ln=[],!n&&!s&&t&&a){const i=d&&typeof d.data=="object"?d.data:{};kt=t.map(l=>({id:l.id,name:l.name,number:l.number||"",teamId:l.team_id||i[l.id]||"team_default"})),at=a.map(l=>{var c,u,m,g;return Bn({id:l.id,name:l.name,teamId:((c=l.header_info)==null?void 0:c.teamId)||"team_default",has_dh:l.has_dh,mode:l.has_dh?10:9,ruleMode:(u=l.header_info)==null?void 0:u.ruleMode,edhCount:(m=l.header_info)==null?void 0:m.edhCount,basePositions:l.base_positions||{},customSubstitutions:l.custom_substitutions||[],battingOrder:l.batting_order||{},playerSnapshots:((g=l.header_info)==null?void 0:g.playerSnapshots)||{},headerInfo:l.header_info||{},created_at:l.created_at,updated_at:l.updated_at,isSynced:!0})}),at.sort((l,c)=>{const u=new Date(l.updated_at||l.created_at||(l.id.startsWith("pat_")?parseInt(l.id.replace("pat_","")):0)).getTime()||0;return(new Date(c.updated_at||c.created_at||(c.id.startsWith("pat_")?parseInt(c.id.replace("pat_","")):0)).getTime()||0)-u}),e=!0}else n&&console.error("Supabase load players error:",n),s&&console.error("Supabase load patterns error:",s)}catch(t){console.error("Supabase load failed:",t)}e||(Ke=[{id:"team_default",name:"ありんこアントス (A軍)"},{id:"team_b",name:"ありんこアントス (B軍・ジュニア)"}],He=Ke[0].id,ln=[],kt=[{id:"p1",name:"とあ",number:"2",teamId:"team_default"},{id:"p2",name:"そうま",number:"10",teamId:"team_default"},{id:"p3",name:"あきと",number:"3",teamId:"team_default"},{id:"p4",name:"ゆうき",number:"4",teamId:"team_default"},{id:"p5",name:"あいのすけ",number:"1",teamId:"team_default"},{id:"p6",name:"けんせい",number:"6",teamId:"team_default"},{id:"p7",name:"りゅうと",number:"7",teamId:"team_default"},{id:"p8",name:"ながまさ",number:"8",teamId:"team_default"},{id:"p9",name:"そうすけ",number:"9",teamId:"team_default"},{id:"p10",name:"たいち",number:"5",teamId:"team_default"}],at=[])}async function Co(){if(!ut)return null;try{const e=await ut.from("master_data").upsert({key:"SIM_TEAMS",data:Ke});return e?e.error:null}catch(e){return console.error("Supabase teams sync error:",e),e}}async function sd(){if(!ut)return null;try{const e=await ut.from("master_data").upsert({key:"SIM_TEMPLATES",data:ln});return e?e.error:null}catch(e){return console.error("Supabase templates sync error:",e),e}}async function uc(){if(!ut)return null;try{const e={};kt.forEach(t=>{e[t.id]=t.teamId||"team_default"}),await ut.from("master_data").upsert({key:"SIM_PLAYERS_MAP",data:e})}catch(e){console.error("Supabase players map sync error:",e)}}async function Ss(e,t=!1){if(!ut)return null;try{let n;return t?n=await ut.from("sim_players").delete().eq("id",e.id):n=await ut.from("sim_players").upsert({id:e.id,name:e.name,number:e.number}),await uc(),n?n.error:null}catch(n){return console.error("Supabase player sync error:",n),n}}async function gs(e,t=!1){if(!ut)return null;try{let n;if(t)n=await ut.from("sim_patterns").delete().eq("id",e.id);else{Bn(e);const a=wr(e);e.playerSnapshots=a;const s={...e.headerInfo||{},teamId:e.teamId||He,ruleMode:e.ruleMode,edhCount:e.edhCount,playerSnapshots:a};e.headerInfo=s,n=await ut.from("sim_patterns").upsert({id:e.id,name:e.name,has_dh:e.ruleMode!=="normal",base_positions:e.basePositions,custom_substitutions:e.customSubstitutions,batting_order:e.battingOrder||{},header_info:s,updated_at:new Date().toISOString()})}return n?n.error:null}catch(n){return console.error("Supabase pattern sync error:",n),n}}async function zt(e){e&&(await gs(e),Zn())}function Cn(){const e=document.getElementById("sim-team-select"),t=document.getElementById("new-sim-team"),n=document.getElementById("sim-current-team-label"),a=ha();n&&(n.textContent=`[${a.name}]`),e&&(e.innerHTML="",Ke.forEach(s=>{const r=document.createElement("option");r.value=s.id,r.textContent=s.name,e.appendChild(r)}),e.value=He),t&&(t.innerHTML="",Ke.forEach(s=>{const r=document.createElement("option");r.value=s.id,r.textContent=s.name,t.appendChild(r)}),t.value=He)}function Er(){const e=document.getElementById("sim-template-select-inline"),t=document.getElementById("new-sim-template");e&&(e.innerHTML='<option value="">(選択して適用)</option>',ln.forEach(n=>{const a=document.createElement("option");a.value=n.id,a.textContent=n.name,e.appendChild(a)})),t&&(t.innerHTML='<option value="">(未配置から開始)</option>',ln.forEach(n=>{const a=document.createElement("option");a.value=n.id,a.textContent=n.name,t.appendChild(a)}))}async function mc(e="",t=null,n=null,a=null,s=null){const r="pat_"+Date.now(),o=t||He,d=Ke.find(y=>y.id===o)||ha();let i={},l={},c=a==="normal"||a==="dh"||a==="edh"?a:ne,u=s!==null?xt(s):J;if(n){const y=ln.find(h=>h.id===n);y&&(i=JSON.parse(JSON.stringify(y.basePositions||{})),l=JSON.parse(JSON.stringify(y.battingOrder||{})),y.ruleMode==="normal"||y.ruleMode==="dh"||y.ruleMode==="edh"?c=y.ruleMode:y.mode===10?c="dh":y.mode===9&&(c="normal"),y.edhCount&&(u=xt(y.edhCount)))}ne=c,J=u,Xt=nn(ne,J),He=o;const m=Bn({id:r,name:e||"新規データ",teamId:o,ruleMode:ne,edhCount:J,mode:Xt,basePositions:i,customSubstitutions:[],battingOrder:l,playerSnapshots:wr({basePositions:i,battingOrder:l}),headerInfo:{date:"",tournament:"",teamHome:d.name||"ありんこアントス",teamVisitor:"",manager:"",captain:"",scorer:"",stadium:"",time:"",ruleMode:ne,edhCount:J}});at.unshift(m),Yt=r,await zt(m),Cn(),ea(),Zn();const g=document.getElementById("sim-pattern-select");g&&(g.value=r)}function Zn(){const e=document.getElementById("sim-pattern-select");e&&(e.innerHTML='<option value="">選択してください...</option>',at.forEach(t=>{const n=document.createElement("option");n.value=t.id;const a=t.isSynced===!1?" (未同期)":"",s=Ke.find(o=>o.id===t.teamId),r=s?`[${s.name}] `:"";n.textContent=r+t.name+a,e.appendChild(n)}),Yt&&(e.value=Yt))}function ea(){const e=document.getElementById("btn-sim-mode-normal"),t=document.getElementById("btn-sim-mode-dh"),n=document.getElementById("btn-sim-mode-edh"),a=document.getElementById("sim-edh-count-bar"),s=document.getElementById("sim-edh-count-label"),r=document.getElementById("btn-edh-dec"),o=document.getElementById("btn-edh-inc"),d=document.getElementById("btn-edh-dec-inline"),i=document.getElementById("btn-edh-inc-inline"),l="px-2.5 sm:px-3 py-1.5 text-xs font-bold bg-amber-600 text-white transition whitespace-nowrap",c="px-2.5 sm:px-3 py-1.5 text-xs font-bold bg-white text-gray-700 hover:bg-gray-50 transition whitespace-nowrap",u=" border-l border-gray-300";if(e&&(e.className=ne==="normal"?l:c),t&&(t.className=(ne==="dh"?l:c)+u),n&&(n.className=(ne==="edh"?l:c)+u),a&&(ne==="edh"?a.classList.remove("hidden"):a.classList.add("hidden")),s){const y=xt(J);s.textContent=`${y}人 (計${9+y}人打ち)`}const m=J<=1,g=J>=Is;[r,d].forEach(y=>{y&&(y.disabled=m)}),[o,i].forEach(y=>{y&&(y.disabled=g)})}async function Or(e){if(e!=="normal"&&e!=="dh"&&e!=="edh"||e===ne)return;const t=ne,n=Ce();ne=e,n?(n.basePositions||(n.basePositions={}),t==="dh"&&e==="edh"?n.basePositions.dh&&!n.basePositions.edh1&&(n.basePositions.edh1=n.basePositions.dh,delete n.basePositions.dh):t==="edh"&&e==="dh"&&n.basePositions.edh1&&!n.basePositions.dh&&(n.basePositions.dh=n.basePositions.edh1,delete n.basePositions.edh1),n.ruleMode=ne,n.edhCount=J,n.mode=nn(ne,J),Xt=n.mode,ya(n),await zt(n)):Xt=nn(ne,J),qe=null,ke=null,ea(),rt(),Le(),Ve(`試合形式を「${Ao(ne,J)}」に切り替えました`)}async function ns(e){const t=xt(e);if(t===J)return;const n=Ce();if(t<J&&n&&n.basePositions){const a=[];for(let s=t+1;s<=J;s++){const r=`edh${s}`;if(n.basePositions[r]){const o=st(n.basePositions[r],n);a.push({key:r,name:o?o.name:r})}}if(a.length>0){const s=a.map(r=>r.name).join("、");if(!confirm(`EDH人数を${t}人に減らしますか？
配置済みの ${a.length}名（${s}）はベンチに戻ります。`))return}for(let s=t+1;s<=J;s++)delete n.basePositions[`edh${s}`]}J=t,Xt=nn(ne,J),n&&(n.edhCount=t,n.mode=Xt,ya(n),await zt(n)),ea(),rt(),Le()}async function pc(){const e=bn();if(e.length<10){Ve("全員打ちにするには10人以上の選手登録が必要です。",!0);return}const t=e.length-9,n=xt(t);if(n===J){Ve(`すでに${9+n}人打ちです`);return}await ns(n),t>Is?Ve(`上限の${9+n}人打ち（EDH${n}人）に設定しました`):Ve(`全員打ち（計${9+n}人）に設定しました`)}function ks(e){const t={...e.basePositions||{}},n=Nn(e.ruleMode||ne,e.edhCount||J);return Object.keys(t).forEach(s=>{n.includes(s)||delete t[s]}),(e.customSubstitutions||[]).filter(s=>s.active).forEach(s=>{vr(t,s,n)}),t}function Bs(e){const t=new Set;return(e.customSubstitutions||[]).filter(a=>a.active).forEach(a=>{a.type==="sub"&&a.details.outPlayerId&&t.add(a.details.outPlayerId)}),t}function ya(e){e.battingOrder||(e.battingOrder={});const t=e.ruleMode||ne,n=e.edhCount||J,a=Ga(t,n),s=a.length,r=e.basePositions||{},o=new Set;a.forEach(l=>{r[l]&&o.add(r[l])}),Object.keys(e.battingOrder).forEach(l=>{const c=parseInt(l,10),u=e.battingOrder[l];(!Number.isFinite(c)||c<1||c>s||!o.has(u))&&delete e.battingOrder[l]});const d=new Set(Object.values(e.battingOrder)),i=[];o.forEach(l=>{d.has(l)||i.push(l)});for(let l=1;l<=s&&i.length!==0;l++)if(!e.battingOrder[l]){const c=i.shift();e.battingOrder[l]=c}}function fc(){const e=document.getElementById("sim-selection-banner"),t=document.getElementById("sim-selection-banner-text");if(!e||!t)return;if(!qe){e.classList.add("hidden"),t.textContent="";return}const n=st(qe),a=n&&n.number?`#${n.number} `:"",s=n?n.name:"選手";if(ke==="players-list"||ke==="bench")t.textContent=`選択中: ${a}${s} — 配置先のポジション枠をタップしてください`;else{const r=Ct(ke);t.textContent=`入替元: ${r} (${a}${s}) — 入替先の枠をタップしてください`}e.classList.remove("hidden")}function Le(){const e=Ce();if(!e)return;const t=ks(e),n=Bs(e),a=new Set(Object.values(t).filter(Boolean));ya(e),gc(a,n),bc(a,n),hc(t,e),yc(e),xc(e),vc(e),fc()}function gc(e,t){const n=document.getElementById("sim-players-list"),a=document.getElementById("sim-player-count");if(!n)return;n.innerHTML="";const s=bn();if(a&&(a.textContent=`${s.length} 人`),s.length===0){n.innerHTML='<span class="text-xs text-gray-400 p-2">このチームに登録されている選手がいません。</span>';return}s.forEach(r=>{const o=e.has(r.id),d=t.has(r.id),i=qe===r.id&&ke==="players-list",l=document.createElement("div");l.className=`sim-player-badge ${o?"assigned":""} ${d?"retired":""} ${i?"selected":""}`,l.setAttribute("data-player-id",r.id),!o&&!d&&(l.setAttribute("draggable","true"),l.addEventListener("dragstart",rd));const c=r.number?`#${r.number} `:"";l.innerHTML=`
            <span>${c}${ye(r.name)}${d?" (交代済)":""}</span>
            <span class="sim-player-edit-btn" data-player-id="${r.id}" title="選手名・背番号を編集">✏️</span>
            <span class="sim-player-delete-btn" data-player-id="${r.id}" title="削除">×</span>
        `,l.addEventListener("click",u=>{if(u.target.classList.contains("sim-player-edit-btn")){u.stopPropagation(),Oc(r.id);return}if(u.target.classList.contains("sim-player-delete-btn")){u.stopPropagation(),qc(r.id);return}o||d||od(r.id,"players-list")}),n.appendChild(l)})}function bc(e,t){const n=document.getElementById("sim-bench-list");if(!n)return;n.innerHTML="";const s=bn().filter(r=>!e.has(r.id)&&!t.has(r.id));if(s.length===0){n.innerHTML='<span class="text-xs text-gray-400 p-1">控え選手はいません。</span>';return}s.forEach(r=>{const o=qe===r.id&&ke==="bench",d=document.createElement("div");d.className=`sim-player-badge sim-bench-badge ${o?"selected":""}`,d.setAttribute("data-player-id",r.id),d.setAttribute("draggable","true");const i=r.number?`#${r.number} `:"";d.innerHTML=`<span>${i}${ye(r.name)}</span>`,d.addEventListener("dragstart",rd),d.addEventListener("click",()=>{od(r.id,"bench")}),n.appendChild(d)})}function hc(e,t){var f;const n=document.getElementById("sim-field-positions");if(!n)return;n.innerHTML="";const a=t.ruleMode||ne,s=t.edhCount||J,o=Ga(a,s).length,d=t.basePositions||{},i={};for(let p=1;p<=o;p++){const b=(f=t.battingOrder)==null?void 0:f[p];b&&(i[b]=p)}const l=p=>{if(a==="dh"&&p==="p")return'<span class="sim-pos-order-badge defense-only">守専</span>';const b=d[p],v=b?i[b]:null;return v?`<span class="sim-pos-order-badge">${v}番</span>`:""},c=(p,b=!1)=>{const v=e[p],E=st(v,t),$=d[p]!==v&&v,B=qe&&ke===p,k=document.createElement("div");k.className=b?`sim-extra-slot ${B?"swap-selected":""}`:`sim-pos-slot pos-${p} ${B?"swap-selected":""}`,k.setAttribute("data-position",p),k.addEventListener("dragover",Ic),k.addEventListener("dragleave",Sc),k.addEventListener("drop",kc),k.addEventListener("click",()=>{Bc(p)});const _=E&&E.number?`#${E.number} `:"";return k.innerHTML=`
            ${l(p)}
            <div class="sim-pos-title">${ye(Ct(p,s))}</div>
            <div class="sim-pos-player ${$?"player-changed":""}">
                ${E?_+ye(E.name):'<span class="text-gray-300 text-[10px] sm:text-xs font-normal">未配置</span>'}
            </div>
        `,k};fs.forEach(p=>{n.appendChild(c(p,!1))});const u=document.getElementById("sim-extra-positions-area"),m=document.getElementById("sim-extra-positions-title"),g=document.getElementById("sim-extra-positions-note"),y=document.getElementById("sim-extra-edh-controls"),h=document.getElementById("sim-extra-positions-slots");if(u&&h)if(h.innerHTML="",a==="normal")u.classList.add("hidden");else if(a==="dh"){u.classList.remove("hidden"),m&&(m.textContent="指名打者 (DH)"),g&&(g.textContent="※投手は守備専任（打順外）"),y&&y.classList.add("hidden"),h.className="flex justify-center";const p=c("dh",!0);p.classList.add("w-full","max-w-[180px]"),h.appendChild(p)}else{u.classList.remove("hidden");const p=Lo(s);m&&(m.textContent=`特別指名打者 (EDH: ${p.length}枠)`),g&&(g.textContent=`計${9+p.length}人打ち（全員打順に入ります）`),y&&y.classList.remove("hidden"),h.className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2",p.forEach(b=>{h.appendChild(c(b,!0))})}}function yc(e){const t=document.getElementById("sim-batting-order-list");if(!t)return;t.innerHTML="";const n=e.ruleMode||ne,a=e.edhCount||J,s=Ga(n,a),r=s.length,o=e.basePositions||{},d={};s.forEach(i=>{const l=o[i];l&&(d[l]=i)});for(let i=1;i<=r;i++){const l=e.battingOrder[i],c=l?st(l,e):null,u=c?d[c.id]:null,m=u?Ct(u,a):"未配置",g=document.createElement("div");c?g.className="flex items-center justify-between gap-2 bg-amber-50/50 border border-amber-100 rounded-lg p-2 text-xs transition-colors duration-150":g.className="flex items-center justify-between gap-2 bg-gray-50/50 border border-dashed border-gray-200 rounded-lg p-2 text-xs text-gray-400 transition-colors duration-150";const y=document.createElement("div");y.className="flex items-center gap-1 shrink-0";const h=document.createElement("button");h.type="button",h.className="min-w-[36px] min-h-[36px] flex items-center justify-center bg-amber-100 hover:bg-amber-200 disabled:opacity-30 disabled:cursor-not-allowed text-amber-900 font-bold rounded-lg text-xs leading-none transition shadow-sm",h.textContent="▲",i===1&&(h.disabled=!0),h.addEventListener("click",()=>gi(i,"up"));const f=document.createElement("button");f.type="button",f.className="min-w-[36px] min-h-[36px] flex items-center justify-center bg-amber-100 hover:bg-amber-200 disabled:opacity-30 disabled:cursor-not-allowed text-amber-900 font-bold rounded-lg text-xs leading-none transition shadow-sm",f.textContent="▼",i===r&&(f.disabled=!0),f.addEventListener("click",()=>gi(i,"down")),y.appendChild(h),y.appendChild(f);let p="";if(c){const b=c.number?`#${c.number} `:"";p=`
                <div class="flex items-center gap-2 min-w-0 flex-1">
                    <span class="bg-amber-600 text-white font-bold rounded-full w-6 h-6 shrink-0 flex items-center justify-center text-[11px]">${i}</span>
                    <span class="font-bold text-gray-800 truncate">${b}${ye(c.name)}</span>
                </div>
                <div class="flex items-center gap-1 shrink-0">
                    <span class="text-[10px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded whitespace-nowrap">${ye(m)}</span>
                </div>
            `}else p=`
                <div class="flex items-center gap-2 min-w-0 flex-1">
                    <span class="bg-gray-400 text-white font-bold rounded-full w-6 h-6 shrink-0 flex items-center justify-center text-[11px]">${i}</span>
                    <span class="italic text-gray-400">（未設定）</span>
                </div>
                <div class="flex items-center gap-1 shrink-0">
                    <span class="text-[10px] bg-gray-100 text-gray-400 font-bold px-1.5 py-0.5 rounded whitespace-nowrap">${ye(m)}</span>
                </div>
            `;g.innerHTML=p,g.appendChild(y),t.appendChild(g)}if(n==="dh"){const i=document.createElement("div");i.className="border-t border-dashed border-gray-300 my-2",t.appendChild(i);const l=o.p,c=l?st(l,e):null,u=document.createElement("div");u.className="flex items-center justify-between gap-2 bg-slate-100 border border-slate-200 rounded-lg p-2 text-xs";const m=c&&c.number?`#${c.number} `:"";u.innerHTML=`
            <div class="flex items-center gap-2 min-w-0 flex-1">
                <span class="bg-slate-600 text-white font-bold rounded-full w-6 h-6 shrink-0 flex items-center justify-center text-[11px]">投</span>
                <span class="font-bold ${c?"text-slate-800":"text-slate-400 italic"} truncate">${c?m+ye(c.name):"（未配置）"}</span>
            </div>
            <span class="text-[10px] bg-slate-200 text-slate-700 font-bold px-2 py-0.5 rounded shrink-0 whitespace-nowrap">守備専任・打順外</span>
        `,t.appendChild(u)}}async function gi(e,t){const n=Ce();if(!n)return;n.battingOrder||(n.battingOrder={});const a=t==="up"?e-1:e+1,r=Ga(n.ruleMode||ne,n.edhCount||J).length;if(a<1||a>r)return;const o=n.battingOrder[e],d=n.battingOrder[a];o&&d?(n.battingOrder[e]=d,n.battingOrder[a]=o):o?(n.battingOrder[a]=o,delete n.battingOrder[e]):d&&(n.battingOrder[e]=d,delete n.battingOrder[a]),await zt(n),Le()}function To(e,t,n,a=null){if(!e)return{code:"",desc:"",fullDesc:""};const s=a||Ce(),r=s&&s.edhCount||J;if(e.type==="sub"){const{outPlayerId:o,inPlayerId:d}=e.details,i=st(o,s),l=st(d,s),c=i?i.name:"不明",u=l?l.name:"不明",m=Object.keys(t).find(b=>t[b]===o),g=m?Un(m,r):"",y=m?Ct(m,r):"選手",h=g?`交代 (${g})`:"交代",f=n?`<span class="font-bold text-amber-900">${ye(c)}</span>に代わって<span class="font-bold text-amber-900">${ye(u)}</span>`:`${c}に代わって${u}`,p=`${y}の${c}に代わりまして、${u}が入ります。`;return{code:h,desc:f,fullDesc:p}}else if(e.type==="rotation"){const o=e.details.positions||[],i=o.map(m=>Un(m,r)).join("-"),l=[];for(let m=0;m<o.length-1;m++){const g=o[m],y=o[m+1],h=t[g],f=st(h,s);if(f){const p=n?`<span class="font-bold text-amber-900">${ye(f.name)}</span>`:f.name;l.push(`${p}が${Ct(y,r)}`)}}const c=l.join("、"),u=c?`${c}へ。`:"ポジション交代";return{code:i,desc:c,fullDesc:u}}else if(e.type==="swap"){const{pos1:o,pos2:d}=e.details,i=t[o],l=t[d],c=st(i,s),u=st(l,s),m=Un(o,r),g=Un(d,r),y=Ct(o,r),h=Ct(d,r),f=c?c.name:"未配置",p=u?u.name:"未配置",b=`${m}⇔${g}`,v=n?`<span class="font-bold text-amber-900">${ye(f)}</span>と<span class="font-bold text-amber-900">${ye(p)}</span>の入れ替え`:`${f}と${p}の入れ替え`,E=`${y}の${f}と${h}の${p}が入れ替わります。`;return{code:b,desc:v,fullDesc:E}}return{code:"",desc:"",fullDesc:""}}function xc(e){const t=document.getElementById("sim-sub-rules-list");if(!t)return;t.innerHTML="";const n=e.customSubstitutions||[];if(n.length===0){t.innerHTML='<p class="text-xs text-gray-400 text-center py-4">登録された交代はありません。</p>';return}const a=Nn(e.ruleMode||ne,e.edhCount||J);let s={...e.basePositions||{}};n.forEach(r=>{const o=To(r,s,!0,e);r.active&&vr(s,r,a);const d=document.createElement("div");d.className=`sub-rule-card ${r.active?"active":""}`;const i=r.name?`<span class="text-[10px] font-bold text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded leading-none inline-block mb-1 border border-amber-200/50">${ye(r.name)}</span>`:"";d.innerHTML=`
            <div class="flex items-center gap-2">
                <label class="sim-switch shrink-0">
                    <input type="checkbox" ${r.active?"checked":""} data-rule-id="${r.id}">
                    <span class="sim-slider"></span>
                </label>
                <div class="flex flex-col min-w-0">
                    ${i}
                    <span class="text-xs font-bold text-gray-800">${ye(o.code)}</span>
                    <span class="text-[11px] text-gray-600 leading-tight">${o.desc}</span>
                </div>
            </div>
            <button type="button" class="text-gray-400 hover:text-red-500 font-bold text-sm px-2 py-1 transition btn-delete-rule shrink-0" data-rule-id="${r.id}">×</button>
        `,d.querySelector('input[type="checkbox"]').addEventListener("change",l=>{Ec(r.id,l.target.checked)}),d.querySelector(".btn-delete-rule").addEventListener("click",()=>{$c(r.id)}),t.appendChild(d)})}function vc(e){const t=document.getElementById("sim-announcement-logs");if(!t)return;t.innerHTML="";const n=(e.customSubstitutions||[]).filter(r=>r.active);if(n.length===0){t.innerHTML='<p class="text-xs text-gray-400 text-center py-2">適用中の交代はありません（基本配置のままです）。</p>';return}const a=Nn(e.ruleMode||ne,e.edhCount||J);let s={...e.basePositions||{}};n.forEach(r=>{const o=To(r,s,!1,e);vr(s,r,a);const d=r.name?`【${ye(r.name)}】`:"",i=document.createElement("div");i.className="announcement-item",i.innerHTML=`
            <span class="bg-amber-100 text-amber-800 text-[10px] px-1.5 py-0.5 rounded font-mono shrink-0">${ye(o.code)}</span>
            <span class="text-xs font-semibold truncate text-amber-900">${d}${ye(o.fullDesc)}</span>
        `,t.appendChild(i)})}function wc(){const e=document.getElementById("sim-rot-quick-buttons"),t=document.getElementById("rot-input-text");if(!e||!t)return;e.innerHTML="",Nn(ne,J).forEach(r=>{const o=Un(r,J),d=oc[r],i=document.createElement("button");i.type="button",i.className="px-2 py-1.5 min-h-[34px] text-xs font-bold bg-amber-50 hover:bg-amber-100 active:bg-amber-200 text-amber-900 border border-amber-300 rounded-lg transition",i.textContent=d?`${o}${d}`:o,i.addEventListener("click",()=>{const l=t.value.trim(),c=r.startsWith("edh")&&J===1?"EDH1":o;t.value=l?`${l}-${c}`:c}),e.appendChild(i)});const a=document.createElement("button");a.type="button",a.className="px-2.5 py-1.5 min-h-[34px] text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-300 rounded-lg transition",a.textContent="⌫ 戻す",a.addEventListener("click",()=>{const r=t.value.trim().split("-").filter(Boolean);r.pop(),t.value=r.join("-")}),e.appendChild(a);const s=document.createElement("button");s.type="button",s.className="px-2.5 py-1.5 min-h-[34px] text-xs font-bold bg-white hover:bg-red-50 text-red-600 border border-red-200 rounded-lg transition",s.textContent="クリア",s.addEventListener("click",()=>{t.value=""}),e.appendChild(s)}function rt(){const e=Ce();if(!e)return;const t=e.ruleMode||ne,n=e.edhCount||J,a=Nn(t,n),s=document.getElementById("sub-player-out"),r=document.getElementById("sub-player-in"),o=ks(e),d=new Set(Object.values(o).filter(Boolean)),i=Bs(e);if(s&&(s.innerHTML="",a.forEach(c=>{var m;const u=o[c];if(u){const g=((m=st(u,e))==null?void 0:m.name)||"未配置",y=document.createElement("option");y.value=u,y.textContent=`${g} (${Ct(c,n)})`,s.appendChild(y)}})),r){r.innerHTML="";const u=bn().filter(m=>!d.has(m.id)&&!i.has(m.id));u.length===0?r.innerHTML='<option value="">控え選手なし</option>':u.forEach(m=>{const g=document.createElement("option");g.value=m.id,g.textContent=m.name,r.appendChild(g)})}const l=document.getElementById("rot-input-text");l&&(l.value=""),wc()}async function Ec(e,t){const n=Ce();if(!n)return;const a=n.customSubstitutions.find(s=>s.id===e);a&&(a.active=t,await zt(n),rt(),Le())}async function _c(){const e=Ce();if(!e)return;const t=document.getElementById("rule-type-select"),n=t?t.value:"rotation";let a={};if(n==="sub"){const i=document.getElementById("sub-player-out").value,l=document.getElementById("sub-player-in").value;if(!i){alert("退く選手を選択してください。");return}if(!l){alert("入る控え選手を選択してください。");return}a={outPlayerId:i,inPlayerId:l}}else if(n==="rotation"){const i=document.getElementById("rot-input-text"),l=i?i.value.trim():"";if(!l){alert("交代ルートを入力してください（例: 1-3-1）。");return}if(!/^[0-9a-zA-Z]+(-[0-9a-zA-Z]+)*$/.test(l)){alert("入力形式が正しくありません。半角数字・英字とハイフンで入力してください（例: 1-3-1）。");return}const c=l.split("-").filter(Boolean);if(c.length<2){alert("交代には最低2つのポジションが必要です（例: 1-3）。");return}const u=e.ruleMode||ne,m=e.edhCount||J,g=Nn(u,m),y=[];for(const h of c){const f=lc(h);if(!f){alert(`無効なポジション番号「${h}」が含まれています。1〜9、DH、またはEDH1〜EDH${Is}を指定してください。`);return}if(!g.includes(f)){alert(`ポジション「${h}」(${Ct(f,m)})は、現在の試合形式（${Ao(u,m)}）では使用できません。`);return}y.push(f)}for(let h=0;h<y.length-1;h++)if(y[h]===y[h+1]){alert("隣り合うポジションに同じものを指定することはできません（例: 1-1-3 は不可）。");return}a={positions:y}}const s=document.getElementById("rule-name-input"),r=s?s.value.trim():"",o={id:"rule_"+Date.now(),name:r,type:n,active:!1,details:a};e.customSubstitutions||(e.customSubstitutions=[]),e.customSubstitutions.push(o),await zt(e),s&&(s.value="");const d=document.getElementById("rot-input-text");d&&(d.value=""),rt(),Le(),ar("subrules")}async function $c(e){const t=Ce();t&&(t.customSubstitutions=t.customSubstitutions.filter(n=>n.id!==e),await zt(t),rt(),Le())}function ar(e){const t=document.getElementById("tab-btn-setup"),n=document.getElementById("tab-btn-subrules"),a=document.getElementById("panel-setup"),s=document.getElementById("panel-subrules");e==="setup"?(t.className="flex-1 py-2 px-3 text-center text-sm font-bold bg-amber-600 text-white transition",n.className="flex-1 py-2 px-3 text-center text-sm font-bold bg-white text-gray-700 border-l hover:bg-gray-50 transition",a.classList.remove("hidden"),s.classList.add("hidden")):(t.className="flex-1 py-2 px-3 text-center text-sm font-bold bg-white text-gray-700 transition",n.className="flex-1 py-2 px-3 text-center text-sm font-bold bg-amber-600 text-white border-l hover:bg-gray-50 transition font-bold",a.classList.add("hidden"),s.classList.remove("hidden"))}function rd(e){const t=e.currentTarget.getAttribute("data-player-id");e.dataTransfer.setData("text/plain",t);let n="bench";e.currentTarget.parentNode.id==="sim-players-list"&&(n="players-list"),e.dataTransfer.setData("source-pos",n)}function Ic(e){e.preventDefault(),e.currentTarget.classList.add("drag-over")}function Sc(e){e.currentTarget.classList.remove("drag-over")}function kc(e){e.preventDefault(),e.currentTarget.classList.remove("drag-over");const t=e.dataTransfer.getData("text/plain"),n=e.currentTarget.getAttribute("data-position");!t||!n||sr(t,n)}async function sr(e,t){const n=Ce();if(!n)return;n.basePositions||(n.basePositions={});const a=Nn(n.ruleMode||ne,n.edhCount||J);let s=null;Object.keys(n.basePositions).forEach(o=>{n.basePositions[o]===e&&(a.includes(o)?s=o:delete n.basePositions[o])});const r=n.basePositions[t];s&&(n.basePositions[s]=r||null),n.basePositions[t]=e,ya(n),await zt(n),qe=null,ke=null,rt(),Le()}function od(e,t){qe===e&&ke===t?(qe=null,ke=null):(qe=e,ke=t),Le()}async function Bc(e){const t=Ce();if(!t)return;t.basePositions||(t.basePositions={});const n=t.basePositions[e];if(qe)if(ke!=="players-list"&&ke!=="bench"){if(ke===e){qe=null,ke=null,Le();return}const a=t.basePositions[ke];t.basePositions[ke]=n||null,t.basePositions[e]=a,ya(t),await zt(t),qe=null,ke=null,rt(),Le(),Ve("ポジションを入れ替えました")}else await sr(qe,e),Ve(`${Ct(e)}に配置しました`);else Lc(e)}function Lc(e){const t=Ce();if(!t)return;const n=document.getElementById("sim-position-picker-modal");if(!n)return;qn=e;const a=t.ruleMode||ne,s=t.edhCount||J,r=Nn(a,s),o=t.basePositions||{},d=o[e]||null,i=document.getElementById("picker-title");i&&(i.textContent=`${Ct(e,s)} (${Un(e,s)}) の選手を選択`);const l=document.getElementById("picker-sub-warning"),c=(t.customSubstitutions||[]).some(p=>p.active);l&&(c?l.classList.remove("hidden"):l.classList.add("hidden"));const u=document.getElementById("picker-current-area"),m=document.getElementById("picker-current-player");if(u&&m)if(d){const p=st(d,t),b=p&&p.number?`#${p.number} `:"";m.textContent=p?`${b}${p.name}`:"未配置選手",u.classList.remove("hidden")}else u.classList.add("hidden"),m.textContent="";const g=new Set;r.forEach(p=>{o[p]&&g.add(o[p])});const y=bn(),h=document.getElementById("picker-bench-list");if(h){h.innerHTML="";const p=y.filter(b=>!g.has(b.id));p.length===0?h.innerHTML='<p class="col-span-2 text-xs text-gray-400 py-1">控え選手はいません。</p>':p.forEach(b=>{const v=document.createElement("button");v.type="button",v.className="min-h-[44px] px-2.5 py-2 rounded-lg border border-amber-200 bg-amber-50 hover:bg-amber-100 active:bg-amber-200 text-amber-950 font-bold text-xs sm:text-sm text-left transition flex items-center gap-1.5 truncate";const E=b.number?`#${b.number}`:"";v.innerHTML=`${E?`<span class="text-[11px] text-amber-700 shrink-0">${ye(E)}</span>`:""}<span class="truncate">${ye(b.name)}</span>`,v.addEventListener("click",async()=>{const $=qn;Sa(),$&&(await sr(b.id,$),Ve(`${b.name}を${Ct($,s)}に配置しました`))}),h.appendChild(v)})}const f=document.getElementById("picker-assigned-list");if(f){f.innerHTML="";const p=[];r.forEach(b=>{if(b!==e&&o[b]){const v=st(o[b],t);p.push({posKey:b,playerId:o[b],info:v})}}),p.length===0?f.innerHTML='<p class="col-span-2 text-xs text-gray-400 py-1">入れ替え可能な配置済み選手はいません。</p>':p.forEach(b=>{const v=document.createElement("button");v.type="button",v.className="min-h-[44px] px-2.5 py-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 active:bg-gray-100 text-gray-800 font-bold text-xs text-left transition flex items-center justify-between gap-1";const E=b.info&&b.info.number?`#${b.info.number} `:"",$=b.info?b.info.name:"未配置選手",B=Ct(b.posKey,s);v.innerHTML=`
                    <span class="truncate">${ye(E+$)}</span>
                    <span class="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded shrink-0 whitespace-nowrap">${ye(B)}</span>
                `,v.addEventListener("click",async()=>{const k=qn;Sa(),k&&(await sr(b.playerId,k),Ve(`${Ct(k,s)}と${B}を入れ替えました`))}),f.appendChild(v)})}n.classList.remove("hidden")}function Sa(){const e=document.getElementById("sim-position-picker-modal");e&&e.classList.add("hidden"),qn=null}async function bi(e){const t=Ce();t&&(t.basePositions||(t.basePositions={}),t.basePositions[e]=null,ya(t),await zt(t),qe=null,ke=null,rt(),Le())}async function Ac(){const e=prompt(`新しいチーム名を入力してください:
(例: ありんこアントス (B軍), ジュニア選抜など)`);if(!e||!e.trim())return;const t=e.trim();if(Ke.some(a=>a.name===t)){alert("同じ名前のチームが既に存在します。");return}const n={id:"team_"+Date.now(),name:t};Ke.push(n),He=n.id,await Co(),Cn(),Le()}async function Cc(){const e=ha(),t=prompt("チーム名を変更してください:",e.name);if(!t||!t.trim())return;const n=t.trim();if(n!==e.name){if(Ke.some(a=>a.id!==e.id&&a.name===n)){alert("同じ名前のチームが既に存在します。");return}e.name=n,await Co(),Cn(),Zn(),Le()}}async function Tc(){if(Ke.length<=1){alert("登録チームが1つのみのため、削除できません。");return}const e=ha(),t=bn();let n=`チーム「${e.name}」を削除しますか？`;if(t.length>0&&(n+=`
※このチームに登録されている ${t.length} 名の選手データも削除されます。`),!confirm(n))return;const a=new Set(t.map(s=>s.id));kt=kt.filter(s=>!a.has(s.id));for(const s of t)await Ss(s,!0);Ke=Ke.filter(s=>s.id!==e.id),He=Ke[0].id,await Co(),Cn(),Le()}function Dc(e){He=e.target.value;const t=document.getElementById("sim-current-team-label"),n=ha();t&&(t.textContent=`[${n.name}]`),qe=null,ke=null,rt(),Le()}async function Nc(){const e=Ce();if(!e)return;const t=e.name?`${e.name}の基本形`:"基本配置パターン",n=prompt(`初期パターン（テンプレート）の登録名を入力してください:
(例: A軍 守備基本形、DH基本配置、EDH11人打ちなど)`,t);if(!n||!n.trim())return;const a=n.trim(),s={id:"tmpl_"+Date.now(),name:a,ruleMode:ne,edhCount:J,mode:nn(ne,J),basePositions:JSON.parse(JSON.stringify(e.basePositions||{})),battingOrder:JSON.parse(JSON.stringify(e.battingOrder||{}))};ln.push(s),await sd(),Er(),Ve(`初期パターン「${a}」を登録しました`)}async function Mc(e){if(!e)return;const t=ln.find(s=>s.id===e);if(!t)return;if(!confirm(`初期パターン「${t.name}」を現在のグラウンドに適用しますか？
（現在のスタメン配置・打順が上書きされます）`)){const s=document.getElementById("sim-template-select-inline");s&&(s.value="");return}const n=Ce();n&&(n.basePositions=JSON.parse(JSON.stringify(t.basePositions||{})),n.battingOrder=JSON.parse(JSON.stringify(t.battingOrder||{})),t.ruleMode==="normal"||t.ruleMode==="dh"||t.ruleMode==="edh"?ne=t.ruleMode:t.mode===10?ne="dh":ne="normal",J=xt(t.edhCount||1),n.ruleMode=ne,n.edhCount=J,n.mode=nn(ne,J),Xt=n.mode,Bn(n),ne=n.ruleMode,J=n.edhCount,Xt=n.mode,ya(n),ea(),await zt(n));const a=document.getElementById("sim-template-select-inline");a&&(a.value=""),rt(),Le(),Ve(`初期パターン「${t.name}」を適用しました`)}async function Rc(){const e=document.getElementById("sim-template-select-inline"),t=e?e.value:"";if(!t){alert("削除したい初期パターンを選択してください。");return}const n=ln.find(a=>a.id===t);n&&confirm(`初期パターン「${n.name}」を削除しますか？`)&&(ln=ln.filter(a=>a.id!==t),await sd(),Er(),Ve(`初期パターン「${n.name}」を削除しました`))}function Pc(){const e=document.getElementById("sim-new-modal");if(!e)return;Cn(),Er();const t=document.getElementById("new-sim-name");if(t){const d=new Date,i=`${d.getFullYear()}/${String(d.getMonth()+1).padStart(2,"0")}/${String(d.getDate()).padStart(2,"0")}`;t.value=`${i} 練習試合`}const n=document.getElementById("new-sim-team");n&&(n.value=He);const a=document.getElementById("new-sim-template");a&&(a.value="");const s=document.querySelector(`input[name="new-sim-dh-mode"][value="${ne}"]`);s&&(s.checked=!0);const r=document.getElementById("new-sim-edh-count-wrap"),o=document.getElementById("new-sim-edh-count");o&&(o.value=String(xt(J))),r&&(ne==="edh"?r.classList.remove("hidden"):r.classList.add("hidden")),e.classList.remove("hidden")}function to(){const e=document.getElementById("sim-new-modal");e&&e.classList.add("hidden")}async function Fc(){const e=document.getElementById("new-sim-name"),t=document.getElementById("new-sim-team"),n=document.getElementById("new-sim-template"),a=document.querySelector('input[name="new-sim-dh-mode"]:checked'),s=document.getElementById("new-sim-edh-count"),r=e?e.value.trim():"",o=t?t.value:He,d=n?n.value:null,i=a?a.value:"normal",l=s?xt(s.value):1;if(!r){alert("シミュレーションデータ名を入力してください。");return}await mc(r,o,d,i,l),to(),rt(),Le(),Ve(`「${r}」を作成しました`)}async function Hr(){const e=document.getElementById("sim-new-player-input"),t=document.getElementById("sim-new-player-number");if(!e)return;const n=e.value.trim(),a=t?t.value.trim():"";if(!n)return;if(bn().some(o=>o.name===n)){alert("このチームには同じフルネームの選手が既に登録されています。");return}const r={id:"p_"+Date.now()+"_"+Math.random().toString(36).substr(2,5),name:n,number:a,teamId:He};kt.push(r),await Ss(r),e.value="",t&&(t.value=""),rt(),Le()}function Oc(e){const t=kt.find(o=>o.id===e);if(!t)return;const n=document.getElementById("sim-edit-player-modal"),a=document.getElementById("edit-player-id"),s=document.getElementById("edit-player-name"),r=document.getElementById("edit-player-number");a&&(a.value=t.id),s&&(s.value=t.name),r&&(r.value=t.number||""),n&&n.classList.remove("hidden"),s&&(s.focus(),s.select())}function no(){const e=document.getElementById("sim-edit-player-modal");e&&e.classList.add("hidden")}async function qr(){const e=document.getElementById("edit-player-id"),t=document.getElementById("edit-player-name"),n=document.getElementById("edit-player-number"),a=e?e.value:"",s=t?t.value.trim():"",r=n?n.value.trim():"";if(!a)return;if(!s){alert("選手フルネームを入力してください。");return}const o=kt.find(i=>i.id===a);if(!o)return;if(bn().some(i=>i.id!==a&&i.name===s)){alert("このチームには同じフルネームの別の選手が既に登録されています。");return}o.name=s,o.number=r,await Ss(o),no(),rt(),Le()}async function Hc(){const e=Ce();if(!e){alert("配置データが選択されていません。");return}e.playerSnapshots=wr(e,!0),e.headerInfo||(e.headerInfo={}),e.headerInfo.playerSnapshots=e.playerSnapshots,await zt(e),rt(),Le(),alert(`配置データ「${e.name||"現在のデータ"}」の選手情報（氏名・背番号）をマスターの最新データで上書き更新しました。`)}async function qc(e){const t=kt.find(n=>n.id===e);if(t&&confirm(`選手「${t.name}」を削除しますか？
（データベースの全データ配置・交代設定からも削除されます）`)){kt=kt.filter(n=>n.id!==e),await Ss(t,!0);for(const n of at){let a=!1;if(n.basePositions||(n.basePositions={}),Object.keys(n.basePositions).forEach(s=>{n.basePositions[s]===e&&(n.basePositions[s]=null,a=!0)}),n.battingOrder&&Object.keys(n.battingOrder).forEach(s=>{n.battingOrder[s]===e&&(delete n.battingOrder[s],a=!0)}),n.customSubstitutions){const s=n.customSubstitutions.length;n.customSubstitutions=n.customSubstitutions.filter(r=>r.type==="sub"?r.details.outPlayerId!==e&&r.details.inPlayerId!==e:!0),n.customSubstitutions.length!==s&&(a=!0)}a&&await zt(n)}qe===e&&(qe=null,ke=null),rt(),Le()}}function Uc(){const e=Ce();if(!e||!e.id){Ve("名称変更する保存データが選択されていません。",!0);return}const t=document.getElementById("sim-rename-pattern-modal"),n=document.getElementById("rename-pattern-input");n&&(n.value=e.name||""),t&&t.classList.remove("hidden"),n&&(n.focus(),n.select())}function La(){const e=document.getElementById("sim-rename-pattern-modal");e&&e.classList.add("hidden")}async function hi(){const e=Ce();if(!e||!e.id){La();return}const t=document.getElementById("rename-pattern-input"),n=t?t.value.trim():"";if(!n){alert("保存データ名を入力してください。");return}if(n===e.name){La();return}const a=e.name,s=e.updated_at;e.name=n,e.updated_at=new Date().toISOString();const r=await gs(e);if(r){e.name=a,e.updated_at=s,alert(`名称変更の保存に失敗しました。
エラー詳細: ${r.message||r}`);return}Zn();const o=document.getElementById("sim-pattern-select");o&&(o.value=e.id),La(),Ve(`名称を「${n}」に変更しました`)}async function jc(){const e=document.getElementById("sim-pattern-select");if(!e)return;const t=e.value;let n=!1,a=null,s="";const r=Ce();if(t){const o=at.find(l=>l.id===t),d=o?o.name:r?r.name:"";confirm(`現在「${d}」が選択されています。
このデータに上書き保存しますか？
（「キャンセル」を選ぶと新規保存になります）`)&&(n=!0,s=d,a=t)}if(!n){const o=r?r.name:"新規配置データ",d=prompt("保存名を入力してください：",o);if(!d)return;if(s=d.trim(),!s){alert("有効な保存名を入力してください。");return}}try{if(n&&a){if(r){r.name=s,r.teamId=He,r.ruleMode=ne,r.edhCount=J,r.mode=nn(ne,J),r.updated_at=new Date().toISOString();const d=await gs(r);if(d)throw d;const i=at.findIndex(l=>l.id===r.id);i>0&&(at.splice(i,1),at.unshift(r)),Ve(`データ「${s}」を上書き保存しました`)}}else{const d="pat_"+Date.now(),i=ha(),l=new Date().toISOString(),c=Bn({id:d,name:s,teamId:He,ruleMode:ne,edhCount:J,mode:nn(ne,J),created_at:l,updated_at:l,basePositions:r?{...r.basePositions||{}}:{},customSubstitutions:r?JSON.parse(JSON.stringify(r.customSubstitutions||[])):[],battingOrder:r?{...r.battingOrder||{}}:{},playerSnapshots:r&&r.playerSnapshots?{...r.playerSnapshots}:wr(r),headerInfo:r?JSON.parse(JSON.stringify(r.headerInfo||{})):{date:"",tournament:"",teamHome:i.name||"ありんこアントス",teamVisitor:"",manager:"",captain:"",scorer:"",stadium:"",time:""}});at.unshift(c),Yt=d;const u=await gs(c);if(u)throw u;Ve(`データ「${s}」を保存しました`)}Zn();const o=document.getElementById("sim-pattern-select");o&&(o.value=Yt),Le()}catch(o){console.error("Save pattern error:",o),alert(`保存に失敗しました。
エラー詳細: ${o.message||o}`)}}async function Gc(){const e=Ce();if(!e||!e.id){alert("削除する配置データが選択されていません。");return}if(!confirm(`配置データ「${e.name}」を削除しますか？
（データベースから削除されます）`))return;at=at.filter(n=>n.id!==Yt);const t=await gs(e,!0);if(at.length>0){Yt=at[0].id;const n=at[0];ne=n.ruleMode||"normal",J=xt(n.edhCount||1),Xt=nn(ne,J),n.teamId&&Ke.some(a=>a.id===n.teamId)&&(He=n.teamId,Cn())}else Yt="",is=null,ne="normal",J=1,Xt=9;Zn(),t?alert(`データ「${e.name}」のデータベースからの削除に失敗しました。
エラー詳細: ${t.message||t}`):Ve(`データ「${e.name}」を削除しました`),qe=null,ke=null,ea(),rt(),Le()}async function Vc(e){const t=e.target.value;if(!t)Yt="",is=null,qe=null,ke=null,rt(),Le();else{Yt=t;const n=Ce();n&&(ne=n.ruleMode||"normal",J=xt(n.edhCount||1),Xt=nn(ne,J),n.teamId&&Ke.some(a=>a.id===n.teamId)&&(He=n.teamId,Cn())),qe=null,ke=null,ea(),rt(),Le()}}function zc(){const e=Ce();if(!e)return;const t=ks(e),n=Bs(e),a=e.headerInfo||{};document.getElementById("member-input-date").value=a.date||"",document.getElementById("member-input-tournament").value=a.tournament||"",document.getElementById("member-input-team-home").value=a.teamHome||"ありんこアントス",document.getElementById("member-input-team-visitor").value=a.teamVisitor||"",document.getElementById("member-input-manager").value=a.manager||"",document.getElementById("member-input-captain").value=a.captain||"",document.getElementById("member-input-scorer").value=a.scorer||"",document.getElementById("member-input-stadium").value=a.stadium||"",document.getElementById("member-input-time").value=a.time||"",id(e,t,n);const s=document.getElementById("sim-member-modal");s&&s.classList.remove("hidden")}function Wc(){const e=Ce();if(!e)return;e.headerInfo||(e.headerInfo={}),e.headerInfo.date=document.getElementById("member-input-date").value.trim(),e.headerInfo.tournament=document.getElementById("member-input-tournament").value.trim(),e.headerInfo.teamHome=document.getElementById("member-input-team-home").value.trim(),e.headerInfo.teamVisitor=document.getElementById("member-input-team-visitor").value.trim(),e.headerInfo.manager=document.getElementById("member-input-manager").value.trim(),e.headerInfo.captain=document.getElementById("member-input-captain").value.trim(),e.headerInfo.scorer=document.getElementById("member-input-scorer").value.trim(),e.headerInfo.stadium=document.getElementById("member-input-stadium").value.trim(),e.headerInfo.time=document.getElementById("member-input-time").value.trim(),zt(e);const t=ks(e),n=Bs(e);id(e,t,n)}function id(e,t,n){const a=e.ruleMode||ne,s=e.edhCount||J,r=Nn(a,s),o=Ga(a,s),d=e.headerInfo||{};let i=`【 メンバー表 (Ants) 】
`;i+=`形式: ${Ao(a,s)}
`,i+=`日時: ${d.date||"未設定"}  時間: ${d.time||"未設定"}
`,i+=`大会: ${d.tournament||"未設定"}  球場: ${d.stadium||"未設定"}
`,i+=`対戦: ${d.teamHome||"未設定"} vs ${d.teamVisitor||"未設定"}
`,i+=`監督: ${d.manager||"未設定"}  主将: ${d.captain||"未設定"}  スコアラー: ${d.scorer||"未設定"}
`,i+=`------------------------------------

`,i+=`◆ スターティングメンバー (打順順)
`;const l=o.length,c=e.basePositions||{},u={};o.forEach(f=>{const p=c[f];p&&(u[p]=f)});for(let f=1;f<=l;f++){const p=e.battingOrder[f];if(p){const b=st(p,e),v=u[p];if(b&&v){const E=Un(v,s),$=b.number?` [#${b.number}]`:"";i+=`${f}. [${E}] ${Ct(v,s)} : ${b.name}${$}
`}}}if(a==="dh"){const f=c.p;if(f){const p=st(f,e);if(p){const b=p.number?` [#${p.number}]`:"";i+=`投. [1] 投手 (守備専任) : ${p.name}${b}
`}}else i+=`投. [1] 投手 (守備専任) : (未配置)
`}i+=`
◆ 控え選手 (ベンチ)
`;const m=new Set(Object.values(t).filter(Boolean)),g=bn().filter(f=>!m.has(f.id)&&!n.has(f.id));g.length===0?i+=`(なし)
`:g.forEach(f=>{const p=st(f.id,e),b=p.number?` [#${p.number}]`:"";i+=`・${p.name}${b}
`}),i+=`
◆ 交代履歴
`;const y=(e.customSubstitutions||[]).filter(f=>f.active);if(y.length===0)i+=`(なし: 基本配置のままです)
`;else{let f={...e.basePositions||{}};y.forEach((p,b)=>{const v=To(p,f,!1,e);i+=`${b+1}. [${v.code}] ${v.fullDesc}
`,vr(f,p,r)})}const h=document.getElementById("sim-member-text");h&&(h.value=i)}function Kc(){const e=document.getElementById("sim-member-text");e&&(e.select(),e.setSelectionRange(0,e.value.length),navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e.value).then(()=>Ve("メンバー表をコピーしました")).catch(()=>{document.execCommand("copy"),Ve("メンバー表をコピーしました")}):(document.execCommand("copy"),Ve("メンバー表をコピーしました")))}function yi(){const e=document.getElementById("sim-member-modal");e&&e.classList.add("hidden")}function Jc(){const e=Ce();if(!e)return;const t=e.ruleMode||ne,n=e.edhCount||J,a=ks(e),s=Bs(e),r=Ga(t,n),o=e.headerInfo||{},d=e.basePositions||{},i={};r.forEach(B=>{const k=d[B];k&&(i[k]=B)});const l=r.length,c=[];for(let B=1;B<=l;B++){const k=e.battingOrder[B],_=k?st(k,e):null,x=k?i[k]:null;k&&_&&x?c.push({order:String(B),posNum:Un(x,n),name:_.name,number:_.number||"",isDefenseOnly:!1}):c.push({order:String(B),posNum:"",name:"",number:"",isDefenseOnly:!1})}for(;c.length<l;)c.push({order:String(c.length+1),posNum:"",name:"",number:"",isDefenseOnly:!1});if(t==="dh"){const B=d.p?st(d.p,e):null;c.push({order:"投",posNum:"1",name:B?B.name:"",number:B&&B.number||"",isDefenseOnly:!0})}let u=0;(t==="normal"||t==="dh"||t==="edh"&&l<=11)&&(u=1);const m=c.length+u,g=new Set(Object.values(a).filter(Boolean)),y=bn().filter(B=>!g.has(B.id)&&!s.has(B.id));let h=7.2,f=14,p=6,b=5.6;m===11?(h=6.6,f=13,p=6,b=5.4):m>=12&&m<=14?(h=5.6,f=12,p=Math.min(6,Math.max(4,Math.ceil(y.length/2))),b=5):m>=15&&(h=4.5,f=10,p=Math.min(6,Math.max(3,Math.ceil(y.length/2))),b=4.4);const v=[];for(let B=0;B<p;B++){const k=B*2,_=B*2+1,x=y[k],I=y[_],w=x?st(x.id,e):null,C=I?st(I.id,e):null;v.push({leftName:w?w.name:"",leftNumber:w&&w.number||"",rightName:C?C.name:"",rightNumber:C&&C.number||""})}let E="";for(let B=1;B<=4;B++){let k="";c.forEach(x=>{const I=String(x.posNum||"").length>=3?"cell-pos cell-pos-long":"cell-pos",w=x.isDefenseOnly?' class="row-defense-only"':"";k+=`
                <tr${w}>
                    <td class="cell-order">${ye(String(x.order))}</td>
                    <td class="${I}">${ye(String(x.posNum))}</td>
                    <td class="cell-name">${ye(x.name)}</td>
                    <td class="cell-number">${ye(String(x.number))}</td>
                </tr>
            `});for(let x=0;x<u;x++)k+='<tr><td class="cell-order"></td><td class="cell-pos"></td><td class="cell-name"></td><td class="cell-number"></td></tr>';let _="";v.forEach(x=>{_+=`
                <tr>
                    <td class="cell-bench-name">${ye(x.leftName)}</td>
                    <td class="cell-bench-num">${x.leftNumber}</td>
                    <td class="cell-bench-name">${ye(x.rightName)}</td>
                    <td class="cell-bench-num">${x.rightNumber}</td>
                </tr>
            `}),E+=`
            <div class="sheet-card">
                <div class="card-page-idx">(${B}/4)</div>
                <div class="card-title">メンバー表</div>
                
                <div class="header-table-wrapper">
                    <!-- 1行目: 日付・大会名 -->
                    <table class="table-header table-header-top">
                        <tr>
                            <td class="cell-date font-variable">${ye(o.date||"")}</td>
                            <td class="cell-tournament font-variable">${ye(o.tournament||"")}</td>
                        </tr>
                    </table>
                    <!-- 2行目: 自チーム・相手チーム -->
                    <table class="table-header table-header-bottom">
                        <tr>
                            <td class="cell-team-label-l cell-label-vertical"><span class="label-v-wrap">チーム</span></td>
                            <td class="cell-team-val font-variable">${ye(o.teamHome||"")}</td>
                            <td class="cell-team-label-r cell-label-vertical"><span class="label-v-wrap">相手チーム</span></td>
                            <td class="cell-team-val font-variable">${ye(o.teamVisitor||"")}</td>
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
                        ${k}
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
                        ${_}
                    </tbody>
                </table>
                
                <table class="table-footer">
                    <tr>
                        <td class="footer-label">監督</td>
                        <td class="footer-val font-variable">${ye(o.manager||"")}</td>
                        <td class="footer-label">主将</td>
                        <td class="footer-val font-variable">${ye(o.captain||"")}</td>
                        <td class="footer-label font-sans leading-none" style="font-size: 6.5px; padding: 0; text-align: center; white-space: nowrap;"><span style="display: inline-block; transform: scaleX(0.75); transform-origin: center;">スコアラー</span></td>
                        <td class="footer-val font-variable">${ye(o.scorer||"")}</td>
                    </tr>
                    <tr>
                        <td class="footer-label">球場</td>
                        <td colspan="3" class="footer-val font-variable">${ye(o.stadium||"")}</td>
                        <td class="footer-label">時間</td>
                        <td class="footer-val font-variable">${ye(o.time||"")}</td>
                    </tr>
                </table>
            </div>
        `}const $=window.open("","_blank");if(!$){alert("ポップアップブロックが有効になっているため、印刷用画面を開けませんでした。許可してください。");return}$.document.write(`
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
                    height: ${h}mm;
                }
                .cell-order {
                    font-size: ${Math.max(9,f-2)}px;
                }
                .cell-pos {
                    font-size: ${f}px;
                }
                .cell-pos-long {
                    font-size: ${Math.min(10,Math.max(8,f-2))}px;
                    letter-spacing: -0.5px;
                    white-space: nowrap;
                }
                .cell-name {
                    font-size: ${f}px;
                }
                .cell-number {
                    font-size: ${f}px;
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
                    height: ${b}mm;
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
    `),$.document.close()}function Yc(){const e=Ce();if(!e)return;Bn(e);const t={version:"ants-sim-3.0",players:kt,pattern:e},n=new Blob([JSON.stringify(t,null,2)],{type:"application/json"}),a=URL.createObjectURL(n),s=document.createElement("a");s.href=a,s.download=`ants_positions_${e.name.replace(/[\s/\\?%*:|"<>\.]/g,"_")}.json`,document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL(a)}function Qc(e){const t=e.target.files[0];if(!t)return;const n=new FileReader;n.onload=async function(a){try{const s=JSON.parse(a.target.result);if(s.version!=="ants-sim-3.0"&&s.version!=="ants-sim-2.0"&&s.version!=="ants-sim-1.0"){alert("ファイル形式が正しくありません。");return}if(confirm(`インポートを実行しますか？
※既存の選手リストと配置データがマージ/追加されます。`)){for(const o of s.players||[])kt.some(d=>d.id===o.id||d.name===o.name)||(kt.push({...o,teamId:o.teamId||He}),await Ss(o));let r;if(s.version==="ants-sim-3.0")r=Bn({...s.pattern,id:"pat_"+Date.now(),name:(s.pattern.name||"データ")+" (インポート)",teamId:s.pattern.teamId||He});else if(s.version==="ants-sim-2.0")r=Bn({...s.pattern,id:"pat_"+Date.now(),name:(s.pattern.name||"データ")+" (インポート)",teamId:s.pattern.teamId||He,mode:s.pattern.mode||9,battingOrder:{},headerInfo:{}});else{const o=s.pattern,d=o.innings&&o.innings[0]?o.innings[0].positions:{};r=Bn({id:"pat_"+Date.now(),name:(o.name||"データ")+" (旧移行)",teamId:He,mode:o.mode||9,basePositions:d,customSubstitutions:[],battingOrder:{},headerInfo:{}})}at.unshift(r),Yt=r.id,ne=r.ruleMode,J=r.edhCount,Xt=r.mode,await zt(r),Zn(),ea(),rt(),Le(),Ve("インポートが完了しました")}}catch(s){console.error(s),alert("ファイルの読み込みに失敗しました。")}e.target.value=""},n.readAsText(t)}function Xc(){var o,d,i,l,c,u,m,g,y,h,f,p,b,v,E,$,B,k,_,x,I,w,C,D,N,P,U,R,S,T,A,H,O,q,z,L,j,W,de,oe,Z,X,le,ee,Me,Be,vt,mt,ot,wt,it,Ze,De,Ge,ze,se;if(ui)return;ui=!0;const e=document.getElementById("btn-toggle-players-panel"),t=document.getElementById("players-panel-content"),n=document.getElementById("icon-toggle-players");e&&t&&n&&(e.addEventListener("click",()=>{const Ie=t.classList.toggle("hidden");n.textContent=Ie?"▼":"▲",localStorage.setItem("ants_sim_players_panel_collapsed",Ie?"true":"false")}),localStorage.getItem("ants_sim_players_panel_collapsed")==="true"&&(t.classList.add("hidden"),n.textContent="▼"));const a=document.getElementById("btn-toggle-sim-tools"),s=document.getElementById("sim-tools-drawer");a&&s&&a.addEventListener("click",()=>{const Y=s.classList.toggle("hidden");s.classList.toggle("flex",!Y),a.setAttribute("aria-expanded",Y?"false":"true"),a.textContent=Y?"⚙️ その他 ▼":"⚙️ 閉じる ▲"}),(o=document.getElementById("btn-cancel-sim-selection"))==null||o.addEventListener("click",()=>{qe=null,ke=null,Le()}),(d=document.getElementById("tab-btn-setup"))==null||d.addEventListener("click",()=>ar("setup")),(i=document.getElementById("tab-btn-subrules"))==null||i.addEventListener("click",()=>ar("subrules")),(l=document.getElementById("rule-type-select"))==null||l.addEventListener("change",Y=>{const Ie=Y.target.value;document.getElementById("form-sub").classList.add("hidden"),document.getElementById("form-rotation").classList.add("hidden"),Ie==="sub"?document.getElementById("form-sub").classList.remove("hidden"):Ie==="rotation"&&document.getElementById("form-rotation").classList.remove("hidden")}),(c=document.getElementById("btn-export-member-table"))==null||c.addEventListener("click",zc),(u=document.getElementById("btn-copy-member-text"))==null||u.addEventListener("click",Kc),(m=document.getElementById("btn-close-member-modal"))==null||m.addEventListener("click",yi),(g=document.getElementById("btn-close-member-modal-footer"))==null||g.addEventListener("click",yi),(y=document.getElementById("btn-print-member-table"))==null||y.addEventListener("click",Jc),["member-input-date","member-input-tournament","member-input-team-home","member-input-team-visitor","member-input-manager","member-input-captain","member-input-scorer","member-input-stadium","member-input-time"].forEach(Y=>{var Ie;(Ie=document.getElementById(Y))==null||Ie.addEventListener("input",Wc)}),(h=document.getElementById("btn-create-sub-rule"))==null||h.addEventListener("click",_c),(f=document.getElementById("btn-add-sim-player"))==null||f.addEventListener("click",Hr),(p=document.getElementById("sim-new-player-input"))==null||p.addEventListener("keypress",Y=>{Y.key==="Enter"&&Hr()}),(b=document.getElementById("sim-new-player-number"))==null||b.addEventListener("keypress",Y=>{Y.key==="Enter"&&Hr()}),(v=document.getElementById("sim-team-select"))==null||v.addEventListener("change",Dc),(E=document.getElementById("btn-add-sim-team"))==null||E.addEventListener("click",Ac),($=document.getElementById("btn-edit-sim-team"))==null||$.addEventListener("click",Cc),(B=document.getElementById("btn-delete-sim-team"))==null||B.addEventListener("click",Tc),(k=document.getElementById("sim-template-select-inline"))==null||k.addEventListener("change",Y=>Mc(Y.target.value)),(_=document.getElementById("btn-save-as-template"))==null||_.addEventListener("click",Nc),(x=document.getElementById("btn-delete-template"))==null||x.addEventListener("click",Rc),(I=document.getElementById("btn-open-new-sim-modal"))==null||I.addEventListener("click",Pc),(w=document.getElementById("btn-close-new-sim-modal"))==null||w.addEventListener("click",to),(C=document.getElementById("btn-close-new-sim-modal-footer"))==null||C.addEventListener("click",to),(D=document.getElementById("btn-create-new-sim"))==null||D.addEventListener("click",Fc),document.querySelectorAll('input[name="new-sim-dh-mode"]').forEach(Y=>{Y.addEventListener("change",()=>{const Ie=document.getElementById("new-sim-edh-count-wrap");if(!Ie)return;const Je=document.querySelector('input[name="new-sim-dh-mode"]:checked');Je&&Je.value==="edh"?Ie.classList.remove("hidden"):Ie.classList.add("hidden")})}),(N=document.getElementById("sim-pattern-select"))==null||N.addEventListener("change",Vc),(P=document.getElementById("btn-save-sim-pattern"))==null||P.addEventListener("click",jc),(U=document.getElementById("btn-delete-sim-pattern"))==null||U.addEventListener("click",Gc),(R=document.getElementById("btn-refresh-sim-pattern"))==null||R.addEventListener("click",Hc),(S=document.getElementById("btn-rename-sim-pattern"))==null||S.addEventListener("click",Uc),(T=document.getElementById("btn-close-rename-pattern-modal"))==null||T.addEventListener("click",La),(A=document.getElementById("btn-close-rename-pattern-modal-footer"))==null||A.addEventListener("click",La),(H=document.getElementById("btn-save-rename-pattern"))==null||H.addEventListener("click",hi),(O=document.getElementById("rename-pattern-input"))==null||O.addEventListener("keypress",Y=>{Y.key==="Enter"&&hi()}),(q=document.getElementById("sim-rename-pattern-modal"))==null||q.addEventListener("click",Y=>{Y.target.id==="sim-rename-pattern-modal"&&La()}),(z=document.getElementById("btn-close-picker-modal"))==null||z.addEventListener("click",Sa),(L=document.getElementById("sim-position-picker-modal"))==null||L.addEventListener("click",Y=>{Y.target.id==="sim-position-picker-modal"&&Sa()}),(j=document.getElementById("btn-picker-clear"))==null||j.addEventListener("click",async()=>{if(!qn)return;const Y=qn;Sa(),await bi(Y),Ve(`${Ct(Y)}の選手をベンチに戻しました`)}),(W=document.getElementById("btn-picker-swap-mode"))==null||W.addEventListener("click",()=>{if(!qn)return;const Y=Ce(),Ie=qn,Je=Y&&Y.basePositions?Y.basePositions[Ie]:null;Sa(),Je&&(qe=Je,ke=Ie,Le())}),(de=document.getElementById("btn-close-edit-player-modal"))==null||de.addEventListener("click",no),(oe=document.getElementById("btn-close-edit-player-modal-footer"))==null||oe.addEventListener("click",no),(Z=document.getElementById("btn-save-edit-player"))==null||Z.addEventListener("click",qr),(X=document.getElementById("edit-player-name"))==null||X.addEventListener("keypress",Y=>{Y.key==="Enter"&&qr()}),(le=document.getElementById("edit-player-number"))==null||le.addEventListener("keypress",Y=>{Y.key==="Enter"&&qr()}),(ee=document.getElementById("btn-sim-mode-normal"))==null||ee.addEventListener("click",()=>Or("normal")),(Me=document.getElementById("btn-sim-mode-dh"))==null||Me.addEventListener("click",()=>Or("dh")),(Be=document.getElementById("btn-sim-mode-edh"))==null||Be.addEventListener("click",()=>Or("edh")),(vt=document.getElementById("btn-edh-dec"))==null||vt.addEventListener("click",()=>ns(J-1)),(mt=document.getElementById("btn-edh-inc"))==null||mt.addEventListener("click",()=>ns(J+1)),(ot=document.getElementById("btn-edh-dec-inline"))==null||ot.addEventListener("click",()=>ns(J-1)),(wt=document.getElementById("btn-edh-inc-inline"))==null||wt.addEventListener("click",()=>ns(J+1)),(it=document.getElementById("btn-edh-all"))==null||it.addEventListener("click",pc),(Ze=document.getElementById("btn-export-sim"))==null||Ze.addEventListener("click",Yc),(De=document.getElementById("import-sim-input"))==null||De.addEventListener("change",Qc),(Ge=document.getElementById("btn-back-to-menu-sim"))==null||Ge.addEventListener("click",()=>{qe=null,ke=null,fe("app-menu-view")}),(ze=document.getElementById("btn-logout-sim"))==null||ze.addEventListener("click",()=>{var Y;(Y=document.getElementById("btn-logout"))==null||Y.click()}),(se=document.getElementById("sim-bench-list"))==null||se.addEventListener("click",Y=>{Y.target.id==="sim-bench-list"&&qe&&ke!=="players-list"&&ke!=="bench"&&bi(ke)})}function ye(e){return typeof e!="string"?"":e.replace(/[&<>'"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[t]||t)}let dd=null,Gn=null,ca=!1;const ua="ants_surveys_v1",Aa="ants_survey_responses_v1";let Se=[],je=[];const xi=[{id:"survey_sample_1",title:"【夏季合宿】参加日程調整 & お弁当・合宿Tシャツ注文とりまとめ",description:`少年野球チーム Arinko Ants 夏季合宿（8月開催）の出欠日程および備品・お弁当の事前注文確認です。
**1回の送信で、保護者様ご本人と選手（兄弟含む）全員分の出欠・注文をまとめてご登録いただけます。**
ご不明な点がありましたら役員までお問い合わせください。`,status:"active",deadline:"2026-07-20 23:59",public_results:!0,enable_schedule:!0,schedule_options:["8/8(土) 午前 (練習・遠征)","8/8(土) 午後 (練習試合・BBQ)","8/8(土) 宿泊","8/9(日) 終日 (紅白戦・グラウンド納め)"],enable_family:!0,enable_orders:!0,order_items:[{id:"item_lunch_sat",name:"8/8(土) 選手・保護者弁当",price:650,max:10},{id:"item_lunch_sun",name:"8/9(日) 選手・保護者弁当",price:650,max:10},{id:"item_tshirt",name:"合宿記念チームTシャツ",price:2200,max:5},{id:"item_cap",name:" Ants オリジナル冷感タオル",price:800,max:5}],questions:[{id:"q_attendance",type:"single",title:"合宿全体の参加可否をお選びください",required:!0,options:[{label:"参加する（部分参加含む）",skip_to:null},{label:"不参加（全日程）",skip_to:"q_remarks"}],help:"不参加を選択された場合、日程詳細およびお弁当等の注文設問はスキップされます。"},{id:"q_transport",type:"single",title:"現地までの移動手段について",required:!1,options:[{label:"配車（チーム車）を利用希望",skip_to:null},{label:"自車で現地直行（他メンバー同乗可）",skip_to:null},{label:"自車で現地直行（家族のみ）",skip_to:null}],help:""},{id:"q_remarks",type:"text",title:"特記事項・アレルギー・連絡事項など",required:!1,options:[],help:"食物アレルギーや遅刻・早退のご予定等があればご記入ください。"}],created_by:"役員会",created_at:"2026-06-01",updated_at:"2026-06-01"}],vi=[{id:"resp_sample_1",survey_id:"survey_sample_1",respondent_name:"菱沼 (保護者)",family_members:[{name:"菱沼 健一 (保護者・指導者)",role:"保護者"},{name:"菱沼 翔太 (6年・主将)",role:"選手"}],schedules:{"8/8(土) 午前 (練習・遠征)":"○","8/8(土) 午後 (練習試合・BBQ)":"○","8/8(土) 宿泊":"○","8/9(日) 終日 (紅白戦・グラウンド納め)":"○"},answers:{q_attendance:"参加する（部分参加含む）",q_transport:"自車で現地直行（他メンバー同乗可）",q_remarks:"車出し可能です。道具車としても利用できます。"},orders:{item_lunch_sat:2,item_lunch_sun:2,item_tshirt:1,item_cap:2},total_amount:6400,created_at:"2026-06-02 10:15"}];async function Zc({supabaseClient:e,currentUser:t,currentUserRole:n,canManageInfo:a=null}){dd=e,Gn=t,a!==null?ca=a:ca=n==="admin"||(t==null?void 0:t.can_edit_info)===!0||n==="leader"&&(t==null?void 0:t.can_edit_info)!==!1,await ao(),ca&&eu(),md(),xa()}async function eu(){const e=Va();if(e)try{const t=localStorage.getItem(ua);if(t){const n=JSON.parse(t);Array.isArray(n)&&n.length>0&&(await e.from("master_data").upsert({key:"ANTS_SURVEYS",data:n}),console.log("Auto-synced surveys to master_data:",n.length))}}catch(t){console.warn("Auto-sync surveys to DB failed:",t)}}function Va(){return dd||window.supabaseClient||null}async function ao(){let e=!1,t=!1;const n=Va();if(n){try{const{data:a,error:s}=await n.from("surveys").select("*").order("created_at",{ascending:!1});!s&&a&&a.length>0&&(Se=a,e=!0)}catch(a){console.warn("Supabase surveys load failed, trying master_data fallback:",a)}if(!e)try{const{data:a,error:s}=await n.from("master_data").select("data").eq("key","ANTS_SURVEYS");!s&&a&&a.length>0&&Array.isArray(a[0].data)&&a[0].data.length>0&&(Se=a[0].data,e=!0)}catch(a){console.warn("Supabase master_data ANTS_SURVEYS load skipped:",a)}try{const{data:a,error:s}=await n.from("survey_responses").select("*").order("created_at",{ascending:!1});!s&&a&&a.length>0&&(je=a,t=!0)}catch(a){console.warn("Supabase survey_responses load failed, trying master_data fallback:",a)}if(!t)try{const{data:a,error:s}=await n.from("master_data").select("data").eq("key","ANTS_SURVEY_RESPONSES");!s&&a&&a.length>0&&Array.isArray(a[0].data)&&(je=a[0].data,t=!0)}catch(a){console.warn("Supabase master_data ANTS_SURVEY_RESPONSES load skipped:",a)}}if(e)try{localStorage.setItem(ua,JSON.stringify(Se))}catch{}else try{const a=localStorage.getItem(ua);a?Se=JSON.parse(a):(Se=[...xi],localStorage.setItem(ua,JSON.stringify(Se)))}catch{Se=[...xi]}if(t)try{localStorage.setItem(Aa,JSON.stringify(je))}catch{}else try{const a=localStorage.getItem(Aa);a?je=JSON.parse(a):(je=[...vi],localStorage.setItem(Aa,JSON.stringify(je)))}catch{je=[...vi]}}async function ld(e,t=!1){const n=Se.findIndex(s=>s.id===e.id);n>=0?Se[n]=e:Se.unshift(e);try{localStorage.setItem(ua,JSON.stringify(Se))}catch(s){console.error(s)}const a=Va();if(a){try{t?await a.from("surveys").insert([e]):await a.from("surveys").update(e).eq("id",e.id)}catch(s){console.warn("Supabase survey table save skipped:",s)}try{await a.from("master_data").upsert({key:"ANTS_SURVEYS",data:Se})}catch(s){console.warn("Supabase master_data ANTS_SURVEYS upsert failed:",s)}}}async function tu(e){Se=Se.filter(n=>n.id!==e),je=je.filter(n=>n.survey_id!==e);try{localStorage.setItem(ua,JSON.stringify(Se)),localStorage.setItem(Aa,JSON.stringify(je))}catch(n){console.error(n)}const t=Va();if(t){try{await t.from("survey_responses").delete().eq("survey_id",e),await t.from("surveys").delete().eq("id",e)}catch{}try{await t.from("master_data").upsert({key:"ANTS_SURVEYS",data:Se}),await t.from("master_data").upsert({key:"ANTS_SURVEY_RESPONSES",data:je})}catch{}}}async function nu(e){const t=je.findIndex(s=>s.id===e.id),n=t>=0;n?je[t]=e:je.unshift(e);try{localStorage.setItem(Aa,JSON.stringify(je))}catch(s){console.error(s)}const a=Va();if(a){try{n?await a.from("survey_responses").update(e).eq("id",e.id):await a.from("survey_responses").insert([e])}catch(s){console.warn("Supabase survey_responses table save skipped:",s)}try{await a.from("master_data").upsert({key:"ANTS_SURVEY_RESPONSES",data:je})}catch(s){console.warn("Supabase master_data ANTS_SURVEY_RESPONSES upsert failed:",s)}}}async function au(e){je=je.filter(n=>n.id!==e);try{localStorage.setItem(Aa,JSON.stringify(je))}catch(n){console.error(n)}const t=Va();if(t){try{await t.from("survey_responses").delete().eq("id",e)}catch{}try{await t.from("master_data").upsert({key:"ANTS_SURVEY_RESPONSES",data:je})}catch{}}Pa&&$r(Pa.id),xa()}function xa(){const e=document.getElementById("info-surveys-container"),t=document.getElementById("info-surveys-empty"),n=document.getElementById("btn-survey-new");if(e){if(n&&(ca?n.classList.remove("hidden"):n.classList.add("hidden")),Se.length===0){e.innerHTML="",t&&t.classList.remove("hidden");return}t&&t.classList.add("hidden"),e.innerHTML=Se.map(a=>{const s=je.filter(l=>l.survey_id===a.id),r=s.length,o=s.reduce((l,c)=>l+(Number(c.total_amount)||0),0);let d="";a.status==="active"?d='<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">🟢 受付中</span>':a.status==="closed"?d='<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-gray-100 text-gray-700 border border-gray-200">⚪ 締切済み</span>':d='<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">🟡 下書き</span>';const i=[];return a.enable_schedule&&i.push("📅 日程調整"),a.enable_family&&i.push("👨‍👩‍👧 家族一括"),a.enable_orders&&i.push("🛒 注文集計"),`
            <div class="bg-white rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-3">
                        ${d}
                        <span class="text-xs text-gray-400 font-mono">期限: ${a.deadline||"なし"}</span>
                    </div>
                    <h3 class="text-base font-bold text-gray-900 mb-2 leading-snug">
                        ${$e(a.title)}
                    </h3>
                    <p class="text-xs text-gray-600 line-clamp-2 mb-3 leading-relaxed">
                        ${$e(a.description||"")}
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
                        ${ca?`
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
        `}).join(""),e.querySelectorAll(".btn-survey-respond").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id");Ca(s)})}),e.querySelectorAll(".btn-survey-share").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id");iu(s)})}),e.querySelectorAll(".btn-survey-results").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id");$r(s)})}),ca&&(e.querySelectorAll(".btn-survey-duplicate").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id");await su(s)})}),e.querySelectorAll(".btn-survey-edit").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id"),r=Se.find(o=>o.id===s);r&&cd(r)})}),e.querySelectorAll(".btn-survey-delete").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id"),r=Se.find(o=>o.id===s);r&&confirm(`アンケート「${r.title}」と、そのすべての回答データを削除しますか？`)&&(await tu(s),xa())})}))}}async function su(e){const t=Se.find(s=>s.id===e);if(!t)return;const n=`survey_${Date.now()}`,a=JSON.parse(JSON.stringify(t));if(a.id=n,a.title=`(複製) ${t.title}`,a.created_at=new Date().toISOString(),a.status=t.status||"active",a.questions&&Array.isArray(a.questions)){const s={};a.questions.forEach((r,o)=>{const d=r.id,i=`q_${Date.now()}_${o+1}`;s[d]=i,r.id=i}),a.questions.forEach(r=>{r.options&&Array.isArray(r.options)&&r.options.forEach(o=>{o.skip_to&&s[o.skip_to]&&(o.skip_to=s[o.skip_to])})})}a.order_items&&Array.isArray(a.order_items)&&a.order_items.forEach((s,r)=>{s.id=`item_${Date.now()}_${r+1}`}),await ld(a,!0),xa(),alert(`アンケート「${a.title}」を作成（複製）しました！`)}function ru(e){try{const t={id:e.id,title:e.title,description:e.description,deadline:e.deadline,public_results:e.public_results,enable_schedule:e.enable_schedule,schedule_options:e.schedule_options,enable_family:e.enable_family,enable_orders:e.enable_orders,order_items:e.order_items,questions:e.questions},n=JSON.stringify(t);return btoa(encodeURIComponent(n).replace(/%([0-9A-F]{2})/g,(a,s)=>String.fromCharCode("0x"+s)))}catch(t){return console.warn("Survey encode error:",t),""}}function ou(e){if(!e)return null;try{let t=decodeURIComponent(e).trim();t=t.replace(/ /g,"+"),t=t.replace(/-/g,"+").replace(/_/g,"/");const n=t.length%4;n===2?t+="==":n===3?t+="=":n===1&&(t+="===");const a=atob(t),s=decodeURIComponent(Array.prototype.map.call(a,r=>"%"+("00"+r.charCodeAt(0).toString(16)).slice(-2)).join(""));return JSON.parse(s)}catch(t){return console.warn("Survey decode error:",t),null}}function iu(e){const t=Se.find(a=>a.id===e);let n=`${window.location.origin}${window.location.pathname}#survey-${e}`;if(t){const a=ru(t);a&&(n+=`&d=${a}`)}navigator.clipboard.writeText(n).then(()=>{alert(`アンケート回答用URLをコピーしました！
どの端末・Safari・LINEでも確実に開くURLです。

${n}`)}).catch(()=>{prompt("アンケート回答用URL:",n)})}let ka=null,he=[],Vn=[],$n=[];function cd(e=null){const t=document.getElementById("modal-survey-editor");if(!t)return;ka=e?e.id:null,document.getElementById("survey-editor-modal-title").textContent=e?"アンケートの編集":"新規アンケート作成",document.getElementById("input-survey-title").value=e?e.title:"",document.getElementById("input-survey-desc").value=e&&e.description||"",document.getElementById("select-survey-status").value=e?e.status:"active",document.getElementById("input-survey-deadline").value=e&&e.deadline||"";const n=document.getElementById("chk-survey-enable-schedule"),a=document.getElementById("chk-survey-enable-family"),s=document.getElementById("chk-survey-enable-orders"),r=document.getElementById("chk-survey-public-results");n.checked=e?!!e.enable_schedule:!0,a.checked=e?!!e.enable_family:!0,s.checked=e?!!e.enable_orders:!1,r&&(r.checked=e?e.public_results!==!1:!0),Vn=e&&e.schedule_options?[...e.schedule_options]:["7/18(土) 午前","7/18(土) 午後","7/19(日) 終日"],$n=e&&e.order_items?JSON.parse(JSON.stringify(e.order_items)):[{id:`item_${Date.now()}_1`,name:"選手用お弁当",price:600,max:10},{id:`item_${Date.now()}_2`,name:"保護者用お弁当",price:700,max:10}],he=e&&e.questions?JSON.parse(JSON.stringify(e.questions)):[],_r(),No(),wn(),oo(),t.classList.remove("hidden")}function so(){const e=document.getElementById("modal-survey-editor");e&&e.classList.add("hidden"),ka=null}function Hs(e){const t=e.getFullYear(),n=e.getMonth()+1,a=e.getDate(),s=e.getDay();if(n===1&&a===1)return"元日";if(n===2&&a===11)return"建国記念の日";if(n===2&&a===23)return"天皇誕生日";if(n===4&&a===29)return"昭和の日";if(n===5&&a===3)return"憲法記念日";if(n===5&&a===4)return"みどりの日";if(n===5&&a===5)return"こどもの日";if(n===8&&a===11)return"山の日";if(n===11&&a===3)return"文化の日";if(n===11&&a===23)return"勤労感謝の日";if(s===1){const r=Math.floor((a-1)/7)+1;if(n===1&&r===2)return"成人の日";if(n===7&&r===3)return"海の日";if(n===9&&r===3)return"敬老の日";if(n===10&&r===2)return"スポーツの日"}if(n===3){const r=Math.floor(20.8431+.242194*(t-1980)-Math.floor((t-1980)/4));if(a===r)return"春分の日"}if(n===9){const r=Math.floor(23.2488+.242194*(t-1980)-Math.floor((t-1980)/4));if(a===r)return"秋分の日"}return null}function Do(e){const t=Hs(e);if(t)return{isHoliday:!0,name:t};const n=e.getFullYear(),a=e.getMonth(),s=e.getDate(),r=e.getDay();let o=new Date(n,a,s-1);for(;Hs(o);){if(o.getDay()===0)return{isHoliday:!0,name:"振替休日"};o.setDate(o.getDate()-1)}if(r!==0){const d=new Date(n,a,s-1),i=new Date(n,a,s+1);if(Hs(d)&&Hs(i))return{isHoliday:!0,name:"国民の休日"}}return null}let Pe={targetType:null,targetQIdx:null,viewYear:new Date().getFullYear(),viewMonth:new Date().getMonth(),selectedDates:new Set};function ud(e,t=null){Pe.targetType=e,Pe.targetQIdx=t;const n=new Date;Pe.viewYear=n.getFullYear(),Pe.viewMonth=n.getMonth(),Pe.selectedDates.clear(),aa();const a=document.getElementById("modal-survey-date-picker");a&&a.classList.remove("hidden")}function ro(){const e=document.getElementById("modal-survey-date-picker");e&&e.classList.add("hidden")}function aa(){const e=document.getElementById("dp-current-month-label"),t=document.getElementById("dp-calendar-grid"),n=document.getElementById("dp-selected-count-badge"),a=document.getElementById("btn-apply-date-picker");if(!t)return;const{viewYear:s,viewMonth:r,selectedDates:o}=Pe;e&&(e.textContent=`${s}年 ${r+1}月`),n&&(n.textContent=`${o.size} 日選択中`),a&&(a.disabled=o.size===0);const d=new Date(s,r,1).getDay(),i=new Date(s,r+1,0).getDate();let l="";for(let c=0;c<d;c++)l+='<div class="h-11 border border-transparent rounded-lg"></div>';for(let c=1;c<=i;c++){const u=new Date(s,r,c),m=u.getDay(),g=`${s}-${String(r+1).padStart(2,"0")}-${String(c).padStart(2,"0")}`,y=o.has(g),h=Do(u);let f="",p="";y?(f="bg-teal-600 text-white font-bold shadow-xs",h&&(p=`<span class="text-[9px] block leading-tight truncate px-0.5 text-teal-100">${$e(h.name)}</span>`)):h?(f="text-red-600 bg-red-50/70 hover:bg-red-100 font-bold border-red-100",p=`<span class="text-[9px] block leading-tight truncate px-0.5 text-red-600 font-bold">${$e(h.name)}</span>`):m===0?f="text-red-500 hover:bg-red-50 font-bold":m===6?f="text-blue-600 hover:bg-blue-50 font-bold":f="text-gray-800 hover:bg-gray-100",l+=`
            <button type="button" class="dp-day-cell h-11 p-1 flex flex-col items-center justify-between rounded-lg border border-gray-100 transition cursor-pointer text-xs ${f}" data-date="${g}">
                <span class="text-xs font-bold leading-none">${c}</span>
                ${p}
            </button>
        `}t.innerHTML=l,t.querySelectorAll(".dp-day-cell").forEach(c=>{c.addEventListener("click",()=>{const u=c.getAttribute("data-date");o.has(u)?o.delete(u):o.add(u),aa()})})}function du(){const e=new Date(Pe.viewYear,Pe.viewMonth+1,0).getDate();for(let t=1;t<=e;t++){const n=new Date(Pe.viewYear,Pe.viewMonth,t),a=n.getDay(),s=Do(n);if(a===0||a===6||s){const r=`${Pe.viewYear}-${String(Pe.viewMonth+1).padStart(2,"0")}-${String(t).padStart(2,"0")}`;Pe.selectedDates.add(r)}}aa()}function lu(){var d;const{targetType:e,targetQIdx:t,selectedDates:n}=Pe;if(n.size===0)return;const a=((d=document.querySelector('input[name="dp-format"]:checked'))==null?void 0:d.value)||"simple",s=["日","月","火","水","木","金","土"],r=Array.from(n).sort(),o=[];if(r.forEach(i=>{const[l,c,u]=i.split("-").map(Number),m=new Date(l,c-1,u),g=s[m.getDay()],h=Do(m)?`${g}・祝`:g;a==="time_slots"?(o.push(`${c}/${u}(${h}) 午前`),o.push(`${c}/${u}(${h}) 午後`),o.push(`${c}/${u}(${h}) 終日`)):a==="with_year"?o.push(`${l}/${String(c).padStart(2,"0")}/${String(u).padStart(2,"0")}(${h})`):a==="kanji"?o.push(`${c}月${u}日(${h})`):o.push(`${c}/${u}(${h})`)}),e==="schedule")Vn.push(...o),_r();else if(e==="question"&&t!==null){he[t].options||(he[t].options=[]);const i=he[t].options;i.length===2&&i[0].label==="選択肢 1"&&i[1].label==="選択肢 2"?he[t].options=o.map(c=>({label:c,skip_to:null})):o.forEach(c=>{he[t].options.push({label:c,skip_to:null})}),wn()}ro()}function oo(){var s,r;const e=(s=document.getElementById("chk-survey-enable-schedule"))==null?void 0:s.checked,t=(r=document.getElementById("chk-survey-enable-orders"))==null?void 0:r.checked,n=document.getElementById("editor-schedule-section"),a=document.getElementById("editor-orders-section");n&&(n.style.display=e?"block":"none"),a&&(a.style.display=t?"block":"none")}function _r(){const e=document.getElementById("editor-schedule-list");e&&(e.innerHTML=Vn.map((t,n)=>`
        <div class="flex items-center gap-2 mb-2">
            <span class="text-xs font-bold text-gray-400 w-5">#${n+1}</span>
            <input type="text" class="input-sched-opt flex-grow border border-gray-300 rounded-lg p-1.5 text-xs focus:ring-2 focus:ring-teal-500" value="${$e(t)}" data-index="${n}" placeholder="例: 7/18(土) 午前 (9:00〜12:00)">
            <button class="btn-del-sched-opt text-xs text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded" data-index="${n}">🗑️</button>
        </div>
    `).join(""),e.querySelectorAll(".input-sched-opt").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-index"));Vn[a]=n.target.value})}),e.querySelectorAll(".btn-del-sched-opt").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-index"));Vn.splice(n,1),_r()})}))}function No(){const e=document.getElementById("editor-orders-list");e&&(e.innerHTML=$n.map((t,n)=>`
        <div class="grid grid-cols-12 gap-2 mb-2 items-center bg-gray-50/70 p-2 rounded-lg border border-gray-200">
            <div class="col-span-6">
                <input type="text" class="input-order-name w-full border border-gray-300 rounded p-1 text-xs" value="${$e(t.name)}" data-index="${n}" placeholder="商品・品目名 (例: お弁当)">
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
    `).join(""),e.querySelectorAll(".input-order-name").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-index"));$n[a].name=n.target.value})}),e.querySelectorAll(".input-order-price").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-index"));$n[a].price=Number(n.target.value)||0})}),e.querySelectorAll(".input-order-max").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-index"));$n[a].max=Number(n.target.value)||10})}),e.querySelectorAll(".btn-del-order-item").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-index"));$n.splice(n,1),No()})}))}function wn(){const e=document.getElementById("editor-questions-list");if(e){if(he.length===0){e.innerHTML='<p class="text-xs text-gray-400 py-3 text-center border border-dashed rounded-lg">設問がありません。「＋ 設問を追加」ボタンで追加してください。</p>';return}e.innerHTML=he.map((t,n)=>{const a=he.filter((s,r)=>r>n);return`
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
                        ${n<he.length-1?`<button class="btn-move-q-down text-xs text-gray-500 hover:text-gray-800 p-1" data-q-index="${n}" title="下に移動">▼</button>`:""}
                        <button class="btn-del-q text-xs text-red-500 hover:text-red-700 p-1 font-bold ml-1" data-q-index="${n}">削除</button>
                    </div>
                </div>

                <div class="mb-3">
                    <input type="text" class="input-q-title w-full border border-gray-300 rounded-lg p-2 text-xs font-bold text-gray-800" value="${$e(t.title)}" data-q-index="${n}" placeholder="設問のタイトルを入力してください">
                </div>

                <!-- 選択肢セクション (single または multiple の場合) -->
                ${t.type==="single"||t.type==="multiple"?`
                <div class="pl-3 border-l-2 border-teal-300 mb-2">
                    <label class="block text-[11px] font-bold text-gray-500 mb-1.5">選択肢一覧 &amp; 設問スキップ設定:</label>
                    <div class="space-y-2">
                        ${(t.options||[]).map((s,r)=>`
                            <div class="flex items-center gap-2">
                                <input type="text" class="input-opt-label flex-grow border border-gray-300 rounded p-1.5 text-xs" value="${$e(s.label)}" data-q-index="${n}" data-opt-index="${r}" placeholder="選択肢 ${r+1}">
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
                    <input type="text" class="input-q-help w-full border border-gray-200 rounded p-1.5 text-[11px] text-gray-500 bg-white" value="${$e(t.help||"")}" data-q-index="${n}" placeholder="補足説明・注釈 (任意)">
                </div>
            </div>
        `}).join(""),e.querySelectorAll(".input-q-title").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-q-index"));he[a].title=n.target.value})}),e.querySelectorAll(".input-q-help").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-q-index"));he[a].help=n.target.value})}),e.querySelectorAll(".select-q-type").forEach(t=>{t.addEventListener("change",n=>{const a=Number(n.target.getAttribute("data-q-index"));he[a].type=n.target.value,(!he[a].options||he[a].options.length===0)&&(he[a].options=[{label:"選択肢 1",skip_to:null},{label:"選択肢 2",skip_to:null}]),wn()})}),e.querySelectorAll(".chk-q-req").forEach(t=>{t.addEventListener("change",n=>{const a=Number(n.target.getAttribute("data-q-index"));he[a].required=n.target.checked})}),e.querySelectorAll(".btn-del-q").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index"));he.splice(n,1),wn()})}),e.querySelectorAll(".btn-move-q-up").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index"));if(n>0){const a=he[n];he[n]=he[n-1],he[n-1]=a,wn()}})}),e.querySelectorAll(".btn-move-q-down").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index"));if(n<he.length-1){const a=he[n];he[n]=he[n+1],he[n+1]=a,wn()}})}),e.querySelectorAll(".btn-add-opt").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index"));he[n].options||(he[n].options=[]),he[n].options.push({label:`選択肢 ${he[n].options.length+1}`,skip_to:null}),wn()})}),e.querySelectorAll(".btn-add-date-opt").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index"));ud("question",n)})}),e.querySelectorAll(".input-opt-label").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-q-index")),s=Number(n.target.getAttribute("data-opt-index"));he[a].options[s].label=n.target.value})}),e.querySelectorAll(".select-opt-skip").forEach(t=>{t.addEventListener("change",n=>{const a=Number(n.target.getAttribute("data-q-index")),s=Number(n.target.getAttribute("data-opt-index"));he[a].options[s].skip_to=n.target.value||null})}),e.querySelectorAll(".btn-del-opt").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index")),a=Number(t.getAttribute("data-opt-index"));he[n].options.splice(a,1),wn()})})}}async function cu(){var u,m,g,y,h,f,p,b,v;const e=(u=document.getElementById("input-survey-title"))==null?void 0:u.value.trim();if(!e){alert("アンケートのタイトルを入力してください");return}const t=((m=document.getElementById("input-survey-desc"))==null?void 0:m.value.trim())||"",n=((g=document.getElementById("select-survey-status"))==null?void 0:g.value)||"active",a=((y=document.getElementById("input-survey-deadline"))==null?void 0:y.value.trim())||"",s=((h=document.getElementById("chk-survey-enable-schedule"))==null?void 0:h.checked)||!1,r=((f=document.getElementById("chk-survey-enable-family"))==null?void 0:f.checked)||!1,o=((p=document.getElementById("chk-survey-enable-orders"))==null?void 0:p.checked)||!1,d=((b=document.getElementById("chk-survey-public-results"))==null?void 0:b.checked)??!0,i=!ka,l=new Date().toISOString().split("T")[0],c={id:ka||`survey_${Date.now()}`,title:e,description:t,status:n,deadline:a,public_results:d,enable_schedule:s,schedule_options:s?Vn.filter(E=>E.trim()):[],enable_family:r,enable_orders:o,order_items:o?$n.filter(E=>E.name.trim()):[],questions:he,created_by:(Gn==null?void 0:Gn.name)||"管理者",created_at:ka&&((v=Se.find(E=>E.id===ka))==null?void 0:v.created_at)||l,updated_at:l};await ld(c,i),so(),xa()}let Pa=null;function $r(e,t=!1){const n=document.getElementById("modal-survey-results");if(!n)return;const a=Se.find(d=>d.id===e);if(!a)return;Pa=a;const s=je.filter(d=>d.survey_id===e),r=t||!ca;document.getElementById("results-survey-title").textContent=a.title,document.getElementById("results-survey-subtitle").textContent=`回答数: ${s.length}件 | 締切: ${a.deadline||"なし"}${r?" (閲覧モード)":""}`;const o=document.getElementById("btn-export-survey-csv");o&&(r?o.classList.add("hidden"):o.classList.remove("hidden")),mu(a,s),pu(a,s),fu(a,s),gu(a,s),bu(a,s,r),n.classList.remove("hidden")}function uu(){const e=document.getElementById("modal-survey-results");e&&e.classList.add("hidden"),Pa=null}function mu(e,t){const n=t.length;let a=0;t.forEach(o=>{o.family_members&&o.family_members.length>0?a+=o.family_members.length:a+=1});const s=t.reduce((o,d)=>o+(Number(d.total_amount)||0),0),r=document.getElementById("results-summary-cards");r&&(r.innerHTML=`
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
    `)}function pu(e,t){const n=document.getElementById("results-schedule-container");if(!n)return;if(!e.enable_schedule||!e.schedule_options||e.schedule_options.length===0){n.classList.add("hidden");return}n.classList.remove("hidden");const a={};e.schedule_options.forEach(r=>{a[r]={ok:[],maybe:[],ng:[]}}),t.forEach(r=>{const o=r.respondent_name||"無名";r.schedules&&Object.entries(r.schedules).forEach(([d,i])=>{a[d]&&(i==="○"||i==="ok"?a[d].ok.push(o):i==="△"||i==="maybe"?a[d].maybe.push(o):(i==="×"||i==="ng")&&a[d].ng.push(o))})});const s=document.getElementById("results-schedule-tbody");s&&(s.innerHTML=e.schedule_options.map(r=>{const o=a[r],d=o.ok.join("、 ");return`
            <tr class="border-b border-gray-100 hover:bg-gray-50/50">
                <td class="px-3 py-2.5 font-bold text-gray-800 whitespace-nowrap">${$e(r)}</td>
                <td class="px-3 py-2.5 text-center font-extrabold text-emerald-600 bg-emerald-50/30">
                    ${o.ok.length}
                </td>
                <td class="px-3 py-2.5 text-center font-bold text-amber-600">
                    ${o.maybe.length}
                </td>
                <td class="px-3 py-2.5 text-center font-bold text-gray-400">
                    ${o.ng.length}
                </td>
                <td class="px-3 py-2.5 text-xs text-gray-600 max-w-xs truncate" title="${$e(d)}">
                    ${$e(d)||'<span class="text-gray-300">なし</span>'}
                </td>
            </tr>
        `}).join(""))}function fu(e,t){const n=document.getElementById("results-orders-container");if(!n)return;if(!e.enable_orders||!e.order_items||e.order_items.length===0){n.classList.add("hidden");return}n.classList.remove("hidden");const a={};e.order_items.forEach(r=>{a[r.id]={name:r.name,price:r.price,count:0}}),t.forEach(r=>{r.orders&&Object.entries(r.orders).forEach(([o,d])=>{a[o]&&(a[o].count+=Number(d)||0)})});const s=document.getElementById("results-orders-tbody");s&&(s.innerHTML=e.order_items.map(r=>{const o=a[r.id]||{count:0},d=o.count*r.price;return`
            <tr class="border-b border-gray-100 hover:bg-gray-50/50">
                <td class="px-3 py-2.5 font-bold text-gray-800">${$e(r.name)}</td>
                <td class="px-3 py-2.5 text-right font-mono text-gray-600">¥${r.price.toLocaleString()}</td>
                <td class="px-3 py-2.5 text-center font-extrabold text-purple-600">${o.count} <span class="text-xs font-normal">個</span></td>
                <td class="px-3 py-2.5 text-right font-extrabold text-purple-800 font-mono">¥${d.toLocaleString()}</td>
            </tr>
        `}).join(""))}function gu(e,t){const n=document.getElementById("results-questions-list");if(n){if(!e.questions||e.questions.length===0){n.innerHTML='<p class="text-xs text-gray-400">設問はありません</p>';return}n.innerHTML=e.questions.map((a,s)=>{const r=t.map(o=>o.answers&&o.answers[a.id]).filter(o=>o!=null&&o!=="");if(a.type==="single"||a.type==="multiple"){const o={};(a.options||[]).forEach(i=>o[i.label]=0),o["(未回答)"]=0,r.forEach(i=>{Array.isArray(i)?i.forEach(l=>{o[l]=(o[l]||0)+1}):o[i]!==void 0?o[i]+=1:o[i]=(o[i]||0)+1});const d=t.length;return`
                <div class="bg-gray-50 rounded-xl p-4 border border-gray-200 mb-3">
                    <h4 class="text-xs font-bold text-gray-800 mb-2">設問 ${s+1}: ${$e(a.title)}</h4>
                    <div class="space-y-1.5">
                        ${Object.entries(o).filter(([i,l])=>i!=="(未回答)"||l>0).map(([i,l])=>{const c=d>0?Math.round(l/d*100):0;return`
                                <div>
                                    <div class="flex justify-between text-xs mb-0.5">
                                        <span class="text-gray-700">${$e(i)}</span>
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
                    <h4 class="text-xs font-bold text-gray-800 mb-2">設問 ${s+1}: ${$e(a.title)} (${r.length}件の回答)</h4>
                    <div class="max-h-36 overflow-y-auto space-y-1.5 pr-2 scrollbar-thin">
                        ${r.length>0?r.map(o=>`
                            <div class="bg-white p-2 rounded border border-gray-200 text-xs text-gray-700">
                                ${$e(String(o))}
                            </div>
                        `).join(""):'<span class="text-xs text-gray-400">回答がありません</span>'}
                    </div>
                </div>
            `}).join("")}}function bu(e,t,n=!1){const a=document.getElementById("th-results-actions");a&&(n?a.classList.add("hidden"):a.classList.remove("hidden"));const s=document.getElementById("results-responses-tbody");if(!s)return;const r=n?5:6;if(t.length===0){s.innerHTML=`<tr><td colspan="${r}" class="text-center py-6 text-xs text-gray-400">まだ回答がありません</td></tr>`;return}s.innerHTML=t.map(o=>{const d=(o.family_members||[]).map(l=>l.name).join("、 ")||"-",i=o.orders?Object.entries(o.orders).filter(([l,c])=>c>0).map(([l,c])=>{const u=(e.order_items||[]).find(m=>m.id===l);return`${u?u.name:l} ×${c}`}).join(", "):"-";return`
            <tr class="border-b border-gray-100 hover:bg-gray-50/50 text-xs">
                <td class="px-3 py-2 text-gray-400 whitespace-nowrap">${o.created_at||"-"}</td>
                <td class="px-3 py-2 font-bold text-gray-900 whitespace-nowrap">${$e(o.respondent_name)}</td>
                <td class="px-3 py-2 text-gray-600 max-w-xs truncate" title="${$e(d)}">${$e(d)}</td>
                <td class="px-3 py-2 text-gray-600 max-w-xs truncate" title="${$e(i)}">${$e(i)}</td>
                <td class="px-3 py-2 text-right font-mono font-bold text-purple-700">¥${(Number(o.total_amount)||0).toLocaleString()}</td>
                ${n?"":`
                <td class="px-3 py-2 text-center whitespace-nowrap">
                    <div class="flex items-center justify-center gap-1.5">
                        <button class="btn-copy-response-edit-url px-2 py-1 text-[11px] font-bold text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded transition cursor-pointer" data-id="${o.id}" title="本人用の修正URLを発行してコピー">
                            🔗 修正URL
                        </button>
                        <button class="btn-delete-response px-2 py-1 text-[11px] font-bold text-red-600 hover:bg-red-50 rounded transition cursor-pointer" data-id="${o.id}" data-name="${$e(o.respondent_name)}" title="この回答を削除">
                            🗑️
                        </button>
                    </div>
                </td>
                `}
            </tr>
        `}).join(""),n||(s.querySelectorAll(".btn-copy-response-edit-url").forEach(o=>{o.addEventListener("click",()=>{const d=o.getAttribute("data-id"),i=`${window.location.origin}${window.location.pathname}#survey-${e.id}&response=${d}`;navigator.clipboard.writeText(i).then(()=>{alert(`回答修正用URLをコピーしました！
ご本人に案内してください。

${i}`)}).catch(()=>{prompt("以下のURLをコピーしてください:",i)})})}),s.querySelectorAll(".btn-delete-response").forEach(o=>{o.addEventListener("click",async()=>{const d=o.getAttribute("data-id"),i=o.getAttribute("data-name")||"この回答者";confirm(`「${i}」さんの回答データを削除しますか？
（集計や出欠、注文数から除外されます）`)&&await au(d)})}))}function hu(){if(!Pa)return;const e=Pa,t=je.filter(i=>i.survey_id===e.id),n=["回答ID","回答日時","回答者(代表者名)"];e.enable_family&&n.push("家族メンバー一覧"),e.enable_schedule&&e.schedule_options&&e.schedule_options.forEach(i=>{n.push(`日程: ${i}`)}),e.questions&&e.questions.forEach((i,l)=>{n.push(`設問${l+1}: ${i.title}`)}),e.enable_orders&&e.order_items&&(e.order_items.forEach(i=>{n.push(`注文: ${i.name} (${i.price}円)`)}),n.push("注文合計金額(円)"));const a=[n];t.forEach(i=>{const l=[i.id,i.created_at||"",i.respondent_name||""];if(e.enable_family){const c=(i.family_members||[]).map(u=>`${u.name}${u.role?`(${u.role})`:""}`).join(", ");l.push(c)}e.enable_schedule&&e.schedule_options&&e.schedule_options.forEach(c=>{l.push(i.schedules&&i.schedules[c]||"")}),e.questions&&e.questions.forEach(c=>{const u=i.answers?i.answers[c.id]:"";Array.isArray(u)?l.push(u.join("; ")):l.push(u||"")}),e.enable_orders&&e.order_items&&(e.order_items.forEach(c=>{const u=i.orders&&i.orders[c.id]||0;l.push(u)}),l.push(i.total_amount||0)),a.push(l)});const s=a.map(i=>i.map(l=>`"${String(l||"").replace(/"/g,'""')}"`).join(",")).join(`
`),r=new Blob([new Uint8Array([239,187,191]),s],{type:"text/csv;charset=utf-8;"}),o=document.createElement("a");o.href=URL.createObjectURL(r);const d=new Date().toISOString().split("T")[0];o.download=`survey_${e.id}_${d}.csv`,o.click()}let bs=null,In=[],rr=null;async function Ca(e,t=null,n=null){var i;(i=document.getElementById("loading-overlay"))==null||i.classList.add("hidden");const a=document.getElementById("loading-detail-text");a&&(a.style.opacity="0"),["auth-view","signup-view","password-reset-view","password-update-view","app-menu-view","app-view","attendance-view","view-users","dashboard-view","dashboard-settings","position-simulator-view","info-view"].forEach(l=>{const c=document.getElementById(l);c&&c.classList.add("hidden")});const s=document.getElementById("survey-respond-view");s&&s.classList.remove("hidden");const r=document.getElementById("survey-respond-form-container"),o=document.getElementById("survey-respond-error-container"),d=document.getElementById("survey-respond-success-container");d&&d.classList.add("hidden");try{if(md(),(!Se||Se.length===0)&&await ao(),!n){const h=window.location.hash||"",f=window.location.search||"",p=(h+"&"+f).match(/[?&#]d=([^&]+)/);p&&p[1]&&(n=p[1])}let l=Se.find(h=>h.id===e);if(!l&&n)try{const h=ou(n);if(h&&(h.id===e||!e)){l=h,Se.unshift(l);try{localStorage.setItem(ua,JSON.stringify(Se))}catch{}}}catch(h){console.warn("Embedded survey restore failed:",h)}if(l||(await ao(),l=Se.find(h=>h.id===e)),!l&&e)try{const h=decodeURIComponent(e).trim();l=Se.find(f=>f.id===h)}catch{}if(!l){if(r&&r.classList.add("hidden"),o){o.classList.remove("hidden");const h=document.getElementById("survey-respond-error-title"),f=document.getElementById("survey-respond-error-desc");h&&(h.textContent="アンケートが見つかりませんでした"),f&&(f.innerHTML=`指定されたアンケート（ID: <span class="font-mono font-bold">${e||"未指定"}</span>）が存在しないか、URLが正しくない可能性があります。<br>最新のアンケートURLをご確認ください。`)}return}o&&o.classList.add("hidden"),r&&r.classList.remove("hidden"),bs=l,In=[];let c=null;t&&(c=je.find(h=>h.id===t));const u=document.getElementById("respond-edit-mode-banner"),m=document.getElementById("btn-submit-survey-response");c?(rr=c.id,u&&u.classList.remove("hidden"),m&&(m.textContent="回答を更新する")):(rr=null,u&&u.classList.add("hidden"),m&&(m.textContent="回答を送信する")),document.getElementById("respond-survey-title").textContent=l.title,document.getElementById("respond-survey-desc").innerHTML=l.description?l.description.replace(/\n/g,"<br>"):"",document.getElementById("respond-survey-deadline").textContent=l.deadline?`回答期限: ${l.deadline}`:"";const g=document.getElementById("btn-view-public-results");g&&(l.public_results!==!1?(g.classList.remove("hidden"),g.onclick=()=>$r(l.id,!0)):g.classList.add("hidden"));const y=document.getElementById("input-respondent-name");y&&(c?y.value=c.respondent_name||"":y.value=Gn&&Gn.name?Gn.name:""),c&&c.family_members?In=JSON.parse(JSON.stringify(c.family_members)):In=[],Mo(l),yu(l,c?c.schedules:null),xu(l,c?c.answers:null),wu(l,c?c.orders:null),window.scrollTo({top:0,behavior:"smooth"})}catch(l){if(console.error("Error in openSurveyResponsePage:",l),r&&r.classList.add("hidden"),o){o.classList.remove("hidden");const c=document.getElementById("survey-respond-error-title"),u=document.getElementById("survey-respond-error-desc");c&&(c.textContent="エラーが発生しました"),u&&(u.innerHTML=`アンケートの読み込み中にエラーが発生しました。<br><span class="text-xs text-red-500 font-mono">${l.message||l}</span>`)}}}function Mo(e){const t=document.getElementById("respond-family-section");if(!t)return;if(!e.enable_family){t.classList.add("hidden");return}t.classList.remove("hidden");const n=document.getElementById("respond-family-list");n&&(n.innerHTML=In.map((a,s)=>`
        <div class="flex items-center gap-2 mb-2 bg-gray-50 p-2 rounded-xl border border-gray-200">
            <input type="text" class="input-fam-name flex-grow border border-gray-300 rounded-lg p-2 text-xs" value="${$e(a.name)}" data-index="${s}" placeholder="ご家族・選手のお名前 (例: 翔太)">
            <select class="select-fam-role border border-gray-300 rounded-lg p-2 text-xs bg-white font-bold" data-index="${s}">
                <option value="選手" ${a.role==="選手"?"selected":""}>選手</option>
                <option value="保護者" ${a.role==="保護者"?"selected":""}>保護者</option>
                <option value="兄弟・姉妹" ${a.role==="兄弟・姉妹"?"selected":""}>兄弟・姉妹</option>
                <option value="その他" ${a.role==="その他"?"selected":""}>その他</option>
            </select>
            <button class="btn-del-fam text-xs text-red-500 hover:text-red-700 p-2" data-index="${s}">🗑️</button>
        </div>
    `).join(""),n.querySelectorAll(".input-fam-name").forEach(a=>{a.addEventListener("input",s=>{const r=Number(s.target.getAttribute("data-index"));In[r].name=s.target.value})}),n.querySelectorAll(".select-fam-role").forEach(a=>{a.addEventListener("change",s=>{const r=Number(s.target.getAttribute("data-index"));In[r].role=s.target.value})}),n.querySelectorAll(".btn-del-fam").forEach(a=>{a.addEventListener("click",()=>{const s=Number(a.getAttribute("data-index"));In.splice(s,1),Mo(e)})}))}function yu(e,t=null){const n=document.getElementById("respond-schedule-section");if(!n)return;if(!e.enable_schedule||!e.schedule_options||e.schedule_options.length===0){n.classList.add("hidden");return}n.classList.remove("hidden");const a=document.getElementById("respond-schedule-list");a&&(a.innerHTML=e.schedule_options.map((s,r)=>{const o=t&&t[s]?t[s]:"○";return`
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl border border-gray-200 bg-white mb-2.5">
            <span class="text-xs font-bold text-gray-800">${$e(s)}</span>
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
        `}).join(""))}function xu(e,t=null){const n=document.getElementById("respond-questions-section");if(!n)return;if(!e.questions||e.questions.length===0){n.classList.add("hidden");return}n.classList.remove("hidden");const a=document.getElementById("respond-questions-list");a&&(a.innerHTML=e.questions.map((s,r)=>{const o=t?t[s.id]:void 0;return`
        <div id="respond-q-block-${s.id}" class="respond-q-block p-4 rounded-xl border border-gray-200 bg-white mb-4 transition-all" data-q-id="${s.id}">
            <div class="flex items-start gap-2 mb-2">
                <span class="px-2 py-0.5 rounded bg-teal-100 text-teal-800 text-xs font-bold shrink-0">Q${r+1}</span>
                <div>
                    <h4 class="text-xs font-bold text-gray-900 leading-snug">
                        ${$e(s.title)}
                        ${s.required?'<span class="text-red-500 ml-1">*必須</span>':""}
                    </h4>
                    ${s.help?`<p class="text-[11px] text-gray-500 mt-0.5">${$e(s.help)}</p>`:""}
                </div>
            </div>

            <div class="mt-3 pl-2">
                ${vu(s,o)}
            </div>
        </div>
        `}).join(""),a.querySelectorAll('input[type="radio"].q-opt-radio').forEach(s=>{s.addEventListener("change",()=>{wi(e)})}),wi(e))}function vu(e,t=void 0){if(e.type==="single")return(e.options||[]).map((n,a)=>{const s=t!==void 0?t===n.label:a===0;return`
            <label class="flex items-center gap-2 cursor-pointer text-xs text-gray-700 mb-2 hover:text-teal-700">
                <input type="radio" name="respond_ans_${e.id}" value="${$e(n.label)}" class="q-opt-radio text-teal-600 focus:ring-teal-500" data-q-id="${e.id}" data-skip-to="${n.skip_to||""}" ${s?"checked":""}>
                <span>${$e(n.label)}</span>
            </label>
            `}).join("");if(e.type==="multiple")return(e.options||[]).map(n=>{const a=Array.isArray(t)?t.includes(n.label):!1;return`
            <label class="flex items-center gap-2 cursor-pointer text-xs text-gray-700 mb-2 hover:text-teal-700">
                <input type="checkbox" name="respond_ans_${e.id}" value="${$e(n.label)}" ${a?"checked":""} class="rounded text-teal-600 focus:ring-teal-500">
                <span>${$e(n.label)}</span>
            </label>
            `}).join("");{const n=t!==void 0?String(t):"";return`
            <textarea name="respond_ans_${e.id}" rows="3" class="w-full border border-gray-300 rounded-lg p-2 text-xs focus:ring-2 focus:ring-teal-500 outline-none" placeholder="回答を入力してください...">${$e(n)}</textarea>
        `}}function wi(e){if(!e.questions)return;let t=new Set;e.questions.forEach((n,a)=>{if(n.type==="single"){const s=document.querySelector(`input[name="respond_ans_${n.id}"]:checked`);if(s){const r=s.getAttribute("data-skip-to");if(r==="__END__")for(let o=a+1;o<e.questions.length;o++)t.add(e.questions[o].id);else if(r){const o=e.questions.findIndex(d=>d.id===r);if(o>a)for(let d=a+1;d<o;d++)t.add(e.questions[d].id)}}}}),e.questions.forEach(n=>{var s,r;const a=document.getElementById(`respond-q-block-${n.id}`);if(a)if(t.has(n.id)){if(a.classList.add("opacity-40","bg-gray-100","pointer-events-none"),!a.querySelector(".skip-badge")){const d=document.createElement("span");d.className="skip-badge text-[10px] bg-gray-300 text-gray-700 font-bold px-1.5 py-0.5 rounded ml-2",d.textContent="スキップされました",(s=a.querySelector("h4"))==null||s.appendChild(d)}}else a.classList.remove("opacity-40","bg-gray-100","pointer-events-none"),(r=a.querySelector(".skip-badge"))==null||r.remove()})}function wu(e,t=null){const n=document.getElementById("respond-orders-section");if(!n)return;if(!e.enable_orders||!e.order_items||e.order_items.length===0){n.classList.add("hidden");return}n.classList.remove("hidden");const a=document.getElementById("respond-orders-list");a&&(a.innerHTML=e.order_items.map(s=>{const r=t&&t[s.id]!==void 0?Number(t[s.id]):0;return`
        <div class="flex items-center justify-between p-3 rounded-xl border border-gray-200 bg-white mb-2.5">
            <div>
                <span class="block text-xs font-bold text-gray-900">${$e(s.name)}</span>
                <span class="text-xs text-teal-700 font-mono font-bold">¥${s.price.toLocaleString()}</span>
            </div>
            <div class="flex items-center gap-2">
                <span class="text-xs text-gray-500">数量:</span>
                <select class="select-order-qty border border-gray-300 rounded-lg p-1.5 text-xs bg-white font-bold" data-item-id="${s.id}" data-price="${s.price}">
                    ${Array.from({length:(s.max||10)+1},(o,d)=>`<option value="${d}" ${d===r?"selected":""}>${d}</option>`).join("")}
                </select>
            </div>
        </div>
        `}).join(""),a.querySelectorAll(".select-order-qty").forEach(s=>{s.addEventListener("change",Ei)}),Ei())}function Ei(){let e=0;document.querySelectorAll(".select-order-qty").forEach(n=>{const a=Number(n.value)||0,s=Number(n.getAttribute("data-price"))||0;e+=a*s});const t=document.getElementById("respond-orders-total-amount");t&&(t.textContent=`¥${e.toLocaleString()}`)}async function Eu(){var v,E,$,B;if(!bs)return;const e=bs,t=(v=document.getElementById("input-respondent-name"))==null?void 0:v.value.trim();if(!t){alert("保護者氏名（選手氏名）を入力してください"),(E=document.getElementById("input-respondent-name"))==null||E.focus();return}const n={};e.enable_schedule&&e.schedule_options&&e.schedule_options.forEach((k,_)=>{const x=document.querySelector(`input[name="respond_sched_${_}"]:checked`);x&&(n[k]=x.value)});const a={};let s=!1;if(e.questions&&e.questions.forEach(k=>{var I;const _=document.getElementById(`respond-q-block-${k.id}`);if(!(_&&_.classList.contains("opacity-40")))if(k.type==="single"){const w=document.querySelector(`input[name="respond_ans_${k.id}"]:checked`);w?a[k.id]=w.value:k.required&&(s=!0)}else if(k.type==="multiple"){const w=Array.from(document.querySelectorAll(`input[name="respond_ans_${k.id}"]:checked`)).map(C=>C.value);a[k.id]=w,k.required&&w.length===0&&(s=!0)}else{const w=(I=document.querySelector(`textarea[name="respond_ans_${k.id}"]`))==null?void 0:I.value.trim();a[k.id]=w||"",k.required&&!w&&(s=!0)}}),s){alert("必須の設問に回答してください。");return}const r={};let o=0;e.enable_orders&&e.order_items&&document.querySelectorAll(".select-order-qty").forEach(k=>{const _=k.getAttribute("data-item-id"),x=Number(k.value)||0,I=Number(k.getAttribute("data-price"))||0;r[_]=x,o+=x*I});const d=!!rr,i=rr||`resp_${Date.now()}`,l=new Date,c=`${l.getFullYear()}-${String(l.getMonth()+1).padStart(2,"0")}-${String(l.getDate()).padStart(2,"0")} ${String(l.getHours()).padStart(2,"0")}:${String(l.getMinutes()).padStart(2,"0")}`,u={id:i,survey_id:e.id,respondent_name:t,family_members:In.filter(k=>k.name.trim()),schedules:n,answers:a,orders:r,total_amount:o,created_at:c};await nu(u);const m=`${window.location.origin}${window.location.pathname}#survey-${e.id}&response=${u.id}`,g=document.getElementById("input-edit-response-url");g&&(g.value=m);const y=document.getElementById("btn-copy-edit-url");y&&(y.onclick=()=>{navigator.clipboard.writeText(m).then(()=>{alert(`回答修正用URLをコピーしました！
後から回答を変更する場合は、このURLから修正できます。`)}).catch(()=>{prompt("以下のURLをコピーしてください:",m)})});const h=document.getElementById("btn-re-edit-response");h&&(h.onclick=()=>{Ca(e.id,u.id)});const f=document.getElementById("btn-view-results-from-success");f&&(e.public_results!==!1?(f.classList.remove("hidden"),f.onclick=()=>$r(e.id,!0)):f.classList.add("hidden"));const p=document.getElementById("survey-respond-success-title"),b=document.getElementById("survey-respond-success-desc");p&&(p.textContent=d?"回答を更新しました！":"回答を受け付けました！"),b&&(b.innerHTML=d?"回答内容の変更が正常に保存されました。<br>内容は役員・担当者へ最新状態で共有されます。":"ご回答いただきありがとうございました。<br>内容は役員・担当者へ共有されます。"),($=document.getElementById("survey-respond-form-container"))==null||$.classList.add("hidden"),(B=document.getElementById("survey-respond-success-container"))==null||B.classList.remove("hidden"),window.scrollTo({top:0,behavior:"smooth"})}function $e(e){return e?String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}let _i=!1;function md(){var e,t,n,a,s,r,o,d,i,l,c,u,m,g,y,h,f,p,b,v,E,$,B,k,_;_i||(_i=!0,(e=document.getElementById("btn-survey-new"))==null||e.addEventListener("click",()=>cd()),(t=document.getElementById("chk-survey-enable-schedule"))==null||t.addEventListener("change",oo),(n=document.getElementById("chk-survey-enable-orders"))==null||n.addEventListener("change",oo),(a=document.getElementById("btn-add-sched-opt"))==null||a.addEventListener("click",()=>{Vn.push(`候補日 ${Vn.length+1}`),_r()}),(s=document.getElementById("btn-open-date-picker-sched"))==null||s.addEventListener("click",()=>{ud("schedule")}),(r=document.getElementById("btn-close-date-picker"))==null||r.addEventListener("click",ro),(o=document.getElementById("btn-cancel-date-picker"))==null||o.addEventListener("click",ro),(d=document.getElementById("btn-dp-prev-month"))==null||d.addEventListener("click",()=>{Pe.viewMonth--,Pe.viewMonth<0&&(Pe.viewMonth=11,Pe.viewYear--),aa()}),(i=document.getElementById("btn-dp-next-month"))==null||i.addEventListener("click",()=>{Pe.viewMonth++,Pe.viewMonth>11&&(Pe.viewMonth=0,Pe.viewYear++),aa()}),(l=document.getElementById("btn-dp-today"))==null||l.addEventListener("click",()=>{const x=new Date;Pe.viewYear=x.getFullYear(),Pe.viewMonth=x.getMonth(),aa()}),(c=document.getElementById("btn-dp-select-weekends"))==null||c.addEventListener("click",du),(u=document.getElementById("btn-dp-clear-all"))==null||u.addEventListener("click",()=>{Pe.selectedDates.clear(),aa()}),(m=document.getElementById("btn-apply-date-picker"))==null||m.addEventListener("click",lu),(g=document.getElementById("btn-add-order-item"))==null||g.addEventListener("click",()=>{$n.push({id:`item_${Date.now()}`,name:`注文品目 ${$n.length+1}`,price:500,max:10}),No()}),(y=document.getElementById("btn-add-question"))==null||y.addEventListener("click",()=>{he.push({id:`q_${Date.now()}`,type:"single",title:`設問 ${he.length+1}`,required:!1,options:[{label:"選択肢 1",skip_to:null},{label:"選択肢 2",skip_to:null}],help:""}),wn()}),(h=document.getElementById("btn-save-survey"))==null||h.addEventListener("click",cu),(f=document.getElementById("btn-close-survey-editor"))==null||f.addEventListener("click",so),(p=document.getElementById("btn-cancel-survey-editor"))==null||p.addEventListener("click",so),(b=document.getElementById("btn-close-survey-results"))==null||b.addEventListener("click",uu),(v=document.getElementById("btn-export-survey-csv"))==null||v.addEventListener("click",hu),(E=document.getElementById("btn-respond-add-family"))==null||E.addEventListener("click",()=>{In.push({name:"",role:"選手"}),bs&&Mo(bs)}),($=document.getElementById("btn-submit-survey-response"))==null||$.addEventListener("click",Eu),(B=document.getElementById("btn-back-from-survey-respond"))==null||B.addEventListener("click",()=>{if(Gn){const x=document.getElementById("survey-respond-view");x&&x.classList.add("hidden");const I=document.getElementById("info-view");I&&I.classList.remove("hidden"),xa()}else{const x=document.getElementById("survey-respond-view");x&&x.classList.add("hidden");const I=document.getElementById("auth-view");I&&I.classList.remove("hidden")}}),(k=document.getElementById("btn-survey-error-reload"))==null||k.addEventListener("click",()=>{window.location.reload()}),(_=document.getElementById("btn-survey-error-home"))==null||_.addEventListener("click",()=>{window.location.href=window.location.pathname}))}let ht=null,Qt=null,io="user",Tn=!1,gn="docs",St=[],bt=[],or="すべて",ir="すべて",hs="",ma="";const dr="ants_info_documents_v1",lr="ants_info_links_v1",pd="ants_info_top_md_v1",_u=`## 🐜 Arinko Ants チーム情報 &amp; ドキュメントポータル
本ポータルでは、チーム運営に関する**各種マニュアル（配車・当番・緊急対応）**の閲覧、**合宿・イベント出欠アンケート（日程調整・お弁当注文）**の実施、および**グラウンド地図や公式連盟などの便利リンク集**を一元管理しています。

> [!NOTE]
> - **配車調整マニュアル**や**当番業務の手引き**は「ドキュメント」タブよりいつでも閲覧・ダウンロード可能です。
> - 夏季合宿やイベントの日程調整・注文アンケートは「アンケート」タブから回答できます（ゲスト回答も可能）。
`,$i=[{id:"doc-manual-dispatch",title:"配車調整機能 利用者マニュアル",category:"配車マニュアル",summary:"少年野球チーム「Arinko Ants」の活動におけるイベント配車の自動作成・手動微調整・LINE案内出力までの全体操作マニュアルです。",content:`# 配車調整機能 利用者マニュアル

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
  - [ ] 倉庫施錠および学校鍵の返却`,files:[],created_by:"父母会",updated_at:"2026-04-01"}],Ii=[{id:"link-official-site",title:"Arinko Ants 公式ホームページ",url:"https://arinkoants.sakura.ne.jp/",category:"公式・連盟",description:"チームの公式Webサイト。チーム紹介、選手募集案内、活動予定などが掲載されています。",icon:"🐜",display_order:1},{id:"link-google-calendar",title:"チーム活動予定 Googleカレンダー",url:"https://calendar.google.com/",category:"スケジュール・連絡",description:"練習日、遠征試合、大会スケジュールが登録されているGoogleカレンダーです。",icon:"📅",display_order:2},{id:"link-nagareyama-league",title:"流山市少年野球連盟 公式サイト",url:"http://nagareyama-baseball.jp/",category:"公式・連盟",description:"市内大会の組み合わせトーナメント表、試合日程、グラウンド規程などが確認できます。",icon:"⚾",display_order:3},{id:"link-chiba-league",title:"千葉県少年野球連盟",url:"http://chiba-baseball.jp/",category:"公式・連盟",description:"千葉県大会の要項、大会結果、競技規則の最新情報が掲載されています。",icon:"🏆",display_order:4},{id:"link-ground-map",title:"主な活動グラウンド案内 (Google Maps)",url:"https://maps.google.com/",category:"グラウンド・施設",description:"ホームグラウンド（東小学校）および近隣の流山市内グラウンドへのアクセス地図一覧です。",icon:"📍",display_order:5},{id:"link-weather-forecast",title:"流山市のピンポイント天気予報 (tenki.jp)",url:"https://tenki.jp/forecast/3/15/4510/12220/",category:"便利ツール",description:"当日の雨雲レーダー、1時間ごとの降水確率、風速、WBGT（熱中症指数）を確認できます。",icon:"☀️",display_order:6},{id:"link-baseball-rules",title:"公認野球規則 & 少年野球特別規則",url:"https://japan-baseball.jp/",category:"便利ツール",description:"全日本軟式野球連盟（JSBB）による少年野球特別規程および公認野球規則の解説です。",icon:"📖",display_order:7}],fd=["すべて","配車マニュアル","チーム運営・規約","野球ルール・スコア","その他"],gd=["すべて","公式・連盟","グラウンド・施設","スケジュール・連絡","便利ツール","その他"];async function Ws({supabaseClient:e,currentUser:t,currentUserRole:n}){ht=e,Qt=t,io=n,Tn=n==="admin"||(t==null?void 0:t.can_edit_info)===!0||n==="leader"&&(t==null?void 0:t.can_edit_info)!==!1,$u(),await Iu(),await Zc({supabaseClient:ht,currentUser:Qt,currentUserRole:io,canManageInfo:Tn}),ju(),yd(),xd()}function $u(){document.querySelectorAll(".info-admin-only").forEach(n=>{Tn?n.classList.remove("hidden"):n.classList.add("hidden")});const t=document.getElementById("info-user-role-badge");t&&(io==="admin"?(t.className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-purple-100 text-purple-700 border border-purple-200",t.textContent="管理者 (編集可)"):Tn?(t.className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-teal-100 text-teal-700 border border-teal-200",t.textContent="編集可"):(t.className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-gray-100 text-gray-700 border border-gray-200",t.textContent="閲覧専用"))}async function Iu(){let e=!1,t=!1,n=!1;if(ht){try{const{data:a,error:s}=await ht.from("info_documents").select("*").order("updated_at",{ascending:!1});!s&&a&&a.length>0&&(St=a,e=!0)}catch(a){console.warn("Supabase info_documents select failed:",a)}try{const{data:a,error:s}=await ht.from("info_links").select("*").order("display_order",{ascending:!0});!s&&a&&a.length>0&&(bt=a,t=!0)}catch(a){console.warn("Supabase info_links select failed:",a)}try{const{data:a,error:s}=await ht.from("info_pages").select("*").eq("id","top_announcement").single();!s&&a&&a.content&&(ma=a.content,n=!0)}catch(a){console.warn("Supabase info_pages select failed:",a)}}if(!e)try{const a=localStorage.getItem(dr);a?St=JSON.parse(a):(St=[...$i],localStorage.setItem(dr,JSON.stringify(St)))}catch{St=[...$i]}if(!t)try{const a=localStorage.getItem(lr);a?bt=JSON.parse(a):(bt=[...Ii],localStorage.setItem(lr,JSON.stringify(bt)))}catch{bt=[...Ii]}if(!n){const a=localStorage.getItem(pd);ma=a!==null?a:_u}}async function bd(e,t=!1){const n=St.findIndex(a=>a.id===e.id);n>=0?St[n]=e:St.unshift(e);try{localStorage.setItem(dr,JSON.stringify(St))}catch(a){console.error(a)}if(ht)try{t?await ht.from("info_documents").insert([e]):await ht.from("info_documents").update(e).eq("id",e.id)}catch(a){console.warn("Supabase document save failed:",a)}}async function Su(e){St=St.filter(t=>t.id!==e);try{localStorage.setItem(dr,JSON.stringify(St))}catch(t){console.error(t)}if(ht)try{await ht.from("info_documents").delete().eq("id",e)}catch(t){console.warn("Supabase document delete failed:",t)}}async function hd(e,t=!1){const n=bt.findIndex(a=>a.id===e.id);n>=0?bt[n]=e:bt.push(e);try{localStorage.setItem(lr,JSON.stringify(bt))}catch(a){console.error(a)}if(ht)try{t?await ht.from("info_links").insert([e]):await ht.from("info_links").update(e).eq("id",e.id)}catch(a){console.warn("Supabase link save failed:",a)}}async function ku(e){bt=bt.filter(t=>t.id!==e);try{localStorage.setItem(lr,JSON.stringify(bt))}catch(t){console.error(t)}if(ht)try{await ht.from("info_links").delete().eq("id",e)}catch(t){console.warn("Supabase link delete failed:",t)}}async function Bu(e){ma=e;try{localStorage.setItem(pd,e)}catch(t){console.error(t)}if(ht)try{await ht.from("info_pages").upsert([{id:"top_announcement",content:e,updated_at:new Date().toISOString(),updated_by:(Qt==null?void 0:Qt.name)||"管理者"}])}catch(t){console.warn("Supabase top_announcement save failed:",t)}yd()}function yd(){const e=document.getElementById("info-top-announcement-rendered"),t=document.getElementById("info-top-announcement-wrap");!e||!t||(ma&&ma.trim()?(t.classList.remove("hidden"),e.innerHTML=Ir(ma)):t.classList.add("hidden"))}function xd(){vd(),gn==="docs"?za():gn==="surveys"?xa():Wa()}function vd(){const e=document.getElementById("info-category-filters");if(!e)return;if(gn==="surveys"){e.classList.add("hidden");return}e.classList.remove("hidden");const t=gn==="docs"?fd:gd,n=gn==="docs"?or:ir;e.innerHTML=t.map(a=>`<button class="info-cat-btn px-3.5 py-1.5 text-xs rounded-full transition-all cursor-pointer ${n===a?"bg-teal-600 text-white shadow-sm font-bold":"bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"}" data-category="${a}">${a}</button>`).join(""),e.querySelectorAll(".info-cat-btn").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-category");gn==="docs"?(or=s,za()):(ir=s,Wa()),vd()})})}function za(){const e=document.getElementById("info-docs-container"),t=document.getElementById("info-docs-empty");if(!e)return;let n=St;if(or!=="すべて"&&(n=n.filter(a=>a.category===or)),hs.trim()){const a=hs.toLowerCase().trim();n=n.filter(s=>s.title&&s.title.toLowerCase().includes(a)||s.summary&&s.summary.toLowerCase().includes(a)||s.content&&s.content.toLowerCase().includes(a)||s.category&&s.category.toLowerCase().includes(a))}if(n.length===0){e.innerHTML="",t&&t.classList.remove("hidden");return}t&&t.classList.add("hidden"),e.innerHTML=n.map(a=>{const s=Ro(a.category),r=a.files?a.files.length:0;return`
            <div class="bg-white rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between group">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-2.5">
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${s}">
                            ${a.category||"その他"}
                        </span>
                        <span class="text-[11px] text-gray-400 font-mono">更新: ${a.updated_at||"-"}</span>
                    </div>
                    <h3 class="text-base font-bold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors line-clamp-2">
                        ${tn(a.title)}
                    </h3>
                    <p class="text-xs text-gray-600 line-clamp-3 mb-3 leading-relaxed">
                        ${tn(a.summary||a.content.slice(0,100))}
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
                    ${Tn?`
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
        `}).join(""),e.querySelectorAll(".btn-view-doc").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id"),r=St.find(o=>o.id===s);r&&Cu(r)})}),Tn&&(e.querySelectorAll(".btn-duplicate-doc").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id");await Lu(s)})}),e.querySelectorAll(".btn-edit-doc").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id"),r=St.find(o=>o.id===s);r&&wd(r)})}),e.querySelectorAll(".btn-delete-doc").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id"),r=St.find(o=>o.id===s);r&&confirm(`ドキュメント「${r.title}」を削除しますか？`)&&(await Su(s),za())})}))}async function Lu(e){const t=St.find(a=>a.id===e);if(!t)return;const n=JSON.parse(JSON.stringify(t));n.id=`doc_${Date.now()}`,n.title=`(複製) ${t.title}`,n.created_at=new Date().toISOString(),n.updated_at=new Date().toISOString(),n.author_name=(Qt==null?void 0:Qt.name)||"管理者",await bd(n,!0),za(),alert(`ドキュメント「${n.title}」を作成（複製）しました！`)}function Wa(){const e=document.getElementById("info-links-container"),t=document.getElementById("info-links-empty");if(!e)return;let n=bt;if(ir!=="すべて"&&(n=n.filter(a=>a.category===ir)),hs.trim()){const a=hs.toLowerCase().trim();n=n.filter(s=>s.title&&s.title.toLowerCase().includes(a)||s.description&&s.description.toLowerCase().includes(a)||s.url&&s.url.toLowerCase().includes(a)||s.category&&s.category.toLowerCase().includes(a))}if(n.length===0){e.innerHTML="",t&&t.classList.remove("hidden");return}t&&t.classList.add("hidden"),e.innerHTML=n.map(a=>{const s=Ro(a.category),r=a.icon||"🔗",o=a.url?a.url.replace(/^https?:\/\//,"").replace(/\/$/,""):"";return`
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
                        ${tn(a.title)}
                    </h3>
                    <p class="text-xs text-gray-400 font-mono mb-2 truncate" title="${tn(a.url)}">
                        ${tn(o)}
                    </p>
                    <p class="text-xs text-gray-600 leading-relaxed mb-4 line-clamp-3">
                        ${tn(a.description||"説明はありません")}
                    </p>
                </div>
                <div class="pt-3 border-t border-gray-100 flex items-center justify-between">
                    <a href="${tn(a.url)}" target="_blank" rel="noopener noreferrer" 
                       class="inline-flex items-center text-xs font-bold bg-teal-50 hover:bg-teal-600 text-teal-700 hover:text-white px-3 py-1.5 rounded-lg transition duration-150 cursor-pointer">
                        <span>サイトを開く</span>
                        <svg class="w-3.5 h-3.5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                    </a>
                    ${Tn?`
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
        `}).join(""),Tn&&(e.querySelectorAll(".btn-duplicate-link").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id");await Au(s)})}),e.querySelectorAll(".btn-edit-link").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id"),r=bt.find(o=>o.id===s);r&&Ed(r)})}),e.querySelectorAll(".btn-delete-link").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id"),r=bt.find(o=>o.id===s);r&&confirm(`リンク「${r.title}」を削除しますか？`)&&(await ku(s),Wa())})}))}async function Au(e){const t=bt.find(a=>a.id===e);if(!t)return;const n=JSON.parse(JSON.stringify(t));n.id=`link_${Date.now()}`,n.title=`(複製) ${t.title}`,n.created_at=new Date().toISOString(),n.display_order=(t.display_order||0)+1,await hd(n,!0),Wa(),alert(`リンク「${n.title}」を作成（複製）しました！`)}function Ro(e){switch(e){case"配車マニュアル":return"bg-blue-100 text-blue-800 border border-blue-200";case"チーム運営・規約":return"bg-amber-100 text-amber-800 border border-amber-200";case"野球ルール・スコア":return"bg-green-100 text-green-800 border border-green-200";case"公式・連盟":return"bg-purple-100 text-purple-800 border border-purple-200";case"グラウンド・施設":return"bg-emerald-100 text-emerald-800 border border-emerald-200";case"スケジュール・連絡":return"bg-sky-100 text-sky-800 border border-sky-200";case"便利ツール":return"bg-indigo-100 text-indigo-800 border border-indigo-200";default:return"bg-gray-100 text-gray-700 border border-gray-200"}}let cr=null;function Cu(e){const t=document.getElementById("modal-info-doc-reader");if(!t)return;cr=e,document.getElementById("reader-doc-title").textContent=e.title,document.getElementById("reader-doc-category").textContent=e.category||"その他",document.getElementById("reader-doc-category").className=`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${Ro(e.category)}`,document.getElementById("reader-doc-updated").textContent=`最終更新: ${e.updated_at||"-"} (作成: ${e.created_by||"チーム"})`;const n=document.getElementById("reader-doc-files-container"),a=document.getElementById("reader-doc-files-list");n&&a&&(e.files&&e.files.length>0?(n.classList.remove("hidden"),a.innerHTML=e.files.map(r=>`
                <a href="${r.dataUrl||"#"}" download="${tn(r.name)}" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-teal-50 text-gray-700 hover:text-teal-700 border border-gray-200 text-xs font-bold transition">
                    <span>📎</span>
                    <span>${tn(r.name)}</span>
                    <span class="text-[10px] text-gray-400 font-normal">(${Math.round((r.size||0)/1024)}KB)</span>
                </a>
            `).join("")):(n.classList.add("hidden"),a.innerHTML=""));const s=document.getElementById("reader-doc-content");s&&(s.innerHTML=Ir(e.content||"",!0),Fo(s)),t.classList.remove("hidden")}function Tu(){const e=document.getElementById("modal-info-doc-reader");e&&e.classList.add("hidden"),cr=null}function Du(){if(!cr)return;const e=cr,t=new Blob([e.content||""],{type:"text/markdown;charset=utf-8;"}),n=document.createElement("a");n.href=URL.createObjectURL(t),n.download=`${e.title||"document"}.md`,n.click()}let ur=null,pa=[];function wd(e=null){const t=document.getElementById("modal-info-doc-editor");if(!t)return;ur=e?e.id:null,pa=e&&e.files?JSON.parse(JSON.stringify(e.files)):[],document.getElementById("doc-editor-modal-title").textContent=e?"ドキュメントの編集":"新規ドキュメント作成",document.getElementById("input-doc-title").value=e?e.title:"",document.getElementById("input-doc-summary").value=e&&e.summary||"",document.getElementById("input-doc-content").value=e?e.content:"";const n=document.getElementById("select-doc-category");n.innerHTML=fd.filter(a=>a!=="すべて").map(a=>`<option value="${a}" ${e&&e.category===a?"selected":""}>${a}</option>`).join(""),Po(),co("write"),t.classList.remove("hidden")}function lo(){const e=document.getElementById("modal-info-doc-editor");e&&e.classList.add("hidden"),ur=null,pa=[]}function Po(){const e=document.getElementById("doc-editor-files-list");if(e){if(pa.length===0){e.innerHTML='<span class="text-xs text-gray-400">添付ファイルはありません</span>';return}e.innerHTML=pa.map((t,n)=>`
        <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-100 border border-gray-200 text-xs text-gray-700">
            <span>📎 ${tn(t.name)} (${Math.round((t.size||0)/1024)}KB)</span>
            <button class="btn-del-file text-red-500 hover:text-red-700 font-bold ml-1" data-index="${n}">✕</button>
        </div>
    `).join(""),e.querySelectorAll(".btn-del-file").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-index"));pa.splice(n,1),Po()})})}}function Nu(e){Array.from(e).forEach(t=>{if(t.size>5*1024*1024){alert(`ファイル「${t.name}」が5MBを超えているため添付できません。`);return}const n=new FileReader;n.onload=a=>{pa.push({name:t.name,size:t.size,type:t.type,dataUrl:a.target.result}),Po()},n.readAsDataURL(t)})}function Mu(e){if(!e)return;const t=new FileReader;t.onload=n=>{const a=n.target.result,s=document.getElementById("input-doc-title"),r=document.getElementById("input-doc-content");s&&(!s.value||s.value.trim()==="")&&(s.value=e.name.replace(/\.md$/i,"")),r&&(r.value=a)},t.readAsText(e)}function co(e){const t=document.getElementById("btn-doc-tab-write"),n=document.getElementById("btn-doc-tab-preview"),a=document.getElementById("input-doc-content"),s=document.getElementById("doc-preview-content");e==="write"?(t==null||t.classList.add("bg-white","text-teal-700","shadow-xs"),t==null||t.classList.remove("text-gray-500"),n==null||n.classList.remove("bg-white","text-teal-700","shadow-xs"),n==null||n.classList.add("text-gray-500"),a==null||a.classList.remove("hidden"),s==null||s.classList.add("hidden")):(n==null||n.classList.add("bg-white","text-teal-700","shadow-xs"),n==null||n.classList.remove("text-gray-500"),t==null||t.classList.remove("bg-white","text-teal-700","shadow-xs"),t==null||t.classList.add("text-gray-500"),a==null||a.classList.add("hidden"),s==null||s.classList.remove("hidden"),s&&a&&(s.innerHTML=Ir(a.value||"*本文が入力されていません*"),Fo(s)))}async function Ru(){var d,i,l,c;const e=(d=document.getElementById("input-doc-title"))==null?void 0:d.value.trim(),t=(i=document.getElementById("select-doc-category"))==null?void 0:i.value,n=(l=document.getElementById("input-doc-summary"))==null?void 0:l.value.trim(),a=(c=document.getElementById("input-doc-content"))==null?void 0:c.value.trim();if(!e){alert("タイトルを入力してください");return}if(!a){alert("本文を入力してください");return}const s=new Date().toISOString().split("T")[0],r=!ur,o={id:ur||`doc_${Date.now()}`,title:e,category:t,summary:n||a.slice(0,100),content:a,files:pa,created_by:(Qt==null?void 0:Qt.name)||"管理者",updated_at:s};await bd(o,r),lo(),za()}function Pu(){const e=document.getElementById("modal-info-top-editor");if(!e)return;const t=document.getElementById("input-info-top-content");t&&(t.value=ma),mo("write"),e.classList.remove("hidden")}function uo(){const e=document.getElementById("modal-info-top-editor");e&&e.classList.add("hidden")}function mo(e){const t=document.getElementById("btn-top-tab-write"),n=document.getElementById("btn-top-tab-preview"),a=document.getElementById("input-info-top-content"),s=document.getElementById("top-preview-content");e==="write"?(t==null||t.classList.add("bg-white","text-teal-700","shadow-xs"),t==null||t.classList.remove("text-gray-500"),n==null||n.classList.remove("bg-white","text-teal-700","shadow-xs"),n==null||n.classList.add("text-gray-500"),a==null||a.classList.remove("hidden"),s==null||s.classList.add("hidden")):(n==null||n.classList.add("bg-white","text-teal-700","shadow-xs"),n==null||n.classList.remove("text-gray-500"),t==null||t.classList.remove("bg-white","text-teal-700","shadow-xs"),t==null||t.classList.add("text-gray-500"),a==null||a.classList.add("hidden"),s==null||s.classList.remove("hidden"),s&&a&&(s.innerHTML=Ir(a.value||"*内容が入力されていません*"),Fo(s)))}async function Fu(){var t;const e=(t=document.getElementById("input-info-top-content"))==null?void 0:t.value;await Bu(e),uo()}let ds=null;function Ed(e=null){const t=document.getElementById("modal-info-link-editor");if(!t)return;ds=e?e.id:null,document.getElementById("link-editor-modal-title").textContent=e?"リンクの編集":"新規リンク追加",document.getElementById("input-link-title").value=e?e.title:"",document.getElementById("input-link-url").value=e?e.url:"",document.getElementById("input-link-desc").value=e&&e.description||"",document.getElementById("input-link-icon").value=e&&e.icon||"🔗";const n=document.getElementById("select-link-category");n.innerHTML=gd.filter(a=>a!=="すべて").map(a=>`<option value="${a}" ${e&&e.category===a?"selected":""}>${a}</option>`).join(""),t.classList.remove("hidden")}function po(){const e=document.getElementById("modal-info-link-editor");e&&e.classList.add("hidden"),ds=null}async function Ou(){var d,i,l,c,u,m;const e=(d=document.getElementById("input-link-title"))==null?void 0:d.value.trim(),t=(i=document.getElementById("input-link-url"))==null?void 0:i.value.trim(),n=(l=document.getElementById("select-link-category"))==null?void 0:l.value,a=(c=document.getElementById("input-link-desc"))==null?void 0:c.value.trim(),s=((u=document.getElementById("input-link-icon"))==null?void 0:u.value.trim())||"🔗";if(!e){alert("タイトルを入力してください");return}if(!t){alert("URLを入力してください");return}if(!t.startsWith("http://")&&!t.startsWith("https://")){alert("URLは http:// または https:// から入力してください");return}const r=!ds,o={id:ds||`link_${Date.now()}`,title:e,url:t,category:n,description:a,icon:s,display_order:r?bt.length+1:((m=bt.find(g=>g.id===ds))==null?void 0:m.display_order)||1,created_by:(Qt==null?void 0:Qt.name)||"管理者",updated_at:new Date().toISOString().split("T")[0]};await hd(o,r),po(),Wa()}const _d=`-- ==========================================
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
`;function Hu(){const e=document.getElementById("modal-info-sql");if(!e)return;const t=document.getElementById("info-sql-code");t&&(t.textContent=_d),e.classList.remove("hidden")}function qu(){const e=document.getElementById("modal-info-sql");e&&e.classList.add("hidden")}function Uu(){navigator.clipboard.writeText(_d).then(()=>{alert(`SQL文をクリップボードにコピーしました！
Supabase Dashboardの「SQL Editor」で実行してください。`)}).catch(e=>{console.error("Copy failed:",e)})}let Si=!1;function ju(){var m,g,y,h,f,p,b,v,E,$,B,k,_,x,I,w,C,D,N;if(Si)return;Si=!0;const e=document.getElementById("tab-info-docs"),t=document.getElementById("tab-info-surveys"),n=document.getElementById("tab-info-links"),a=document.getElementById("view-info-docs"),s=document.getElementById("view-info-surveys"),r=document.getElementById("view-info-links"),o=document.getElementById("btn-info-new"),d=document.getElementById("btn-survey-new");function i(P){gn=P,[e,t,n].forEach(U=>{U&&(U.className="px-4 py-2 font-bold text-gray-500 hover:text-gray-700 border-b-2 border-transparent transition-colors flex items-center space-x-2 cursor-pointer")}),[a,s,r].forEach(U=>U==null?void 0:U.classList.add("hidden")),P==="docs"?(e.className="px-4 py-2 font-bold text-teal-600 border-b-2 border-teal-600 transition-colors flex items-center space-x-2 cursor-pointer",a==null||a.classList.remove("hidden"),o&&(o.classList.remove("hidden"),o.textContent="＋ 新規ドキュメント"),d&&d.classList.add("hidden")):P==="surveys"?(t.className="px-4 py-2 font-bold text-teal-600 border-b-2 border-teal-600 transition-colors flex items-center space-x-2 cursor-pointer",s==null||s.classList.remove("hidden"),o&&o.classList.add("hidden"),d&&Tn&&d.classList.remove("hidden")):(n.className="px-4 py-2 font-bold text-teal-600 border-b-2 border-teal-600 transition-colors flex items-center space-x-2 cursor-pointer",r==null||r.classList.remove("hidden"),o&&(o.classList.remove("hidden"),o.textContent="＋ 新規リンク"),d&&d.classList.add("hidden")),xd()}e==null||e.addEventListener("click",()=>i("docs")),t==null||t.addEventListener("click",()=>i("surveys")),n==null||n.addEventListener("click",()=>i("links"));const l=document.getElementById("input-info-search");l==null||l.addEventListener("input",P=>{hs=P.target.value,gn==="docs"?za():gn==="links"&&Wa()}),o==null||o.addEventListener("click",()=>{gn==="docs"?wd():gn==="links"&&Ed()}),(m=document.getElementById("btn-edit-top-announcement"))==null||m.addEventListener("click",Pu),(g=document.getElementById("btn-close-top-editor"))==null||g.addEventListener("click",uo),(y=document.getElementById("btn-cancel-top-editor"))==null||y.addEventListener("click",uo),(h=document.getElementById("btn-top-tab-write"))==null||h.addEventListener("click",()=>mo("write")),(f=document.getElementById("btn-top-tab-preview"))==null||f.addEventListener("click",()=>mo("preview")),(p=document.getElementById("btn-save-top-announcement"))==null||p.addEventListener("click",Fu),(b=document.getElementById("btn-close-doc-reader"))==null||b.addEventListener("click",Tu),(v=document.getElementById("btn-export-doc-md"))==null||v.addEventListener("click",Du),(E=document.getElementById("btn-close-doc-editor"))==null||E.addEventListener("click",lo),($=document.getElementById("btn-cancel-doc-editor"))==null||$.addEventListener("click",lo),(B=document.getElementById("btn-doc-tab-write"))==null||B.addEventListener("click",()=>co("write")),(k=document.getElementById("btn-doc-tab-preview"))==null||k.addEventListener("click",()=>co("preview")),(_=document.getElementById("btn-save-doc"))==null||_.addEventListener("click",Ru);const c=document.getElementById("input-doc-attach-files");c==null||c.addEventListener("change",P=>{P.target.files&&Nu(P.target.files)});const u=document.getElementById("input-doc-import-md");u==null||u.addEventListener("change",P=>{P.target.files&&P.target.files[0]&&Mu(P.target.files[0])}),(x=document.getElementById("btn-close-link-editor"))==null||x.addEventListener("click",po),(I=document.getElementById("btn-cancel-link-editor"))==null||I.addEventListener("click",po),(w=document.getElementById("btn-save-link"))==null||w.addEventListener("click",Ou),(C=document.getElementById("btn-info-sql-modal"))==null||C.addEventListener("click",Hu),(D=document.getElementById("btn-close-info-sql"))==null||D.addEventListener("click",qu),(N=document.getElementById("btn-copy-info-sql"))==null||N.addEventListener("click",Uu)}function Ir(e,t=!1){if(!e)return"";const n=e.split(`
`);let a="",s=!1,r=!1,o=!1,d="",i=!1,l=[],c=!1,u="",m="";const g=[];function y(){s&&(a+=`</ul>
`,s=!1),r&&(a+=`</ol>
`,r=!1),i&&(a+=ki(l),l=[],i=!1),c&&(a+=Gu(u,m),m="",c=!1)}for(let h=0;h<n.length;h++){let f=n[h];if(f.trim().startsWith("```")){o?(a+=`
                    <div class="relative my-3 group">
                        <pre class="bg-gray-900 text-gray-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-gray-800 leading-relaxed"><code>${tn(d.trim())}</code></pre>
                        <button class="btn-copy-code absolute top-2 right-2 px-2 py-1 text-[10px] font-bold rounded bg-gray-800 text-gray-300 hover:text-white border border-gray-700 opacity-0 group-hover:opacity-100 transition">コピー</button>
                    </div>
`,d="",o=!1):(y(),o=!0,f.trim().slice(3).trim());continue}if(o){d+=f+`
`;continue}const p=f.trim().match(/^>\s*\[!(NOTE|TIP|WARNING|IMPORTANT|CAUTION)\]/i);if(p){y(),c=!0,u=p[1].toUpperCase(),m="";continue}if(c)if(f.startsWith(">")){m+=f.replace(/^>\s?/,"")+`
`;continue}else y();if(f.trim().startsWith("|")&&f.trim().endsWith("|")){i||(y(),i=!0,l=[]),l.push(f.trim());continue}else i&&(a+=ki(l),l=[],i=!1);if(f.trim()===""){y();continue}if(/^(\*{3,}|-{3,}|_{3,})$/.test(f.trim())){y(),a+=`<hr class="my-6 border-t border-gray-200">
`;continue}if(f.startsWith("# ")){y();const E=f.slice(2).trim(),$=`heading-${g.length}`;g.push({level:1,text:E,id:$}),a+=`<h1 id="${$}" class="text-2xl font-bold text-gray-900 mt-6 mb-3 pb-2 border-b border-gray-200">${sn(E)}</h1>
`;continue}if(f.startsWith("## ")){y();const E=f.slice(3).trim(),$=`heading-${g.length}`;g.push({level:2,text:E,id:$}),a+=`<h2 id="${$}" class="text-xl font-bold text-gray-800 mt-5 mb-2.5">${sn(E)}</h2>
`;continue}if(f.startsWith("### ")){y();const E=f.slice(4).trim(),$=`heading-${g.length}`;g.push({level:3,text:E,id:$}),a+=`<h3 id="${$}" class="text-lg font-bold text-gray-800 mt-4 mb-2">${sn(E)}</h3>
`;continue}if(f.startsWith("#### ")){y();const E=f.slice(5).trim();a+=`<h4 class="text-base font-semibold text-gray-700 mt-3 mb-1.5">${sn(E)}</h4>
`;continue}if(f.startsWith("> ")){y(),a+=`<blockquote class="border-l-4 border-teal-500 pl-4 py-1.5 my-3 bg-teal-50/50 text-xs text-gray-700 rounded-r">${sn(f.slice(2))}</blockquote>
`;continue}const b=f.trim().match(/^[-*]\s*\[([ xX])\]\s*(.*)/);if(b){y();const E=b[1].toLowerCase()==="x";a+=`
                <div class="flex items-center gap-2 my-1 text-xs text-gray-700">
                    <input type="checkbox" ${E?"checked":""} disabled class="rounded text-teal-600">
                    <span class="${E?"line-through text-gray-400":""}">${sn(b[2])}</span>
                </div>
`;continue}if(f.trim().startsWith("- ")||f.trim().startsWith("* ")){r&&(a+=`</ol>
`,r=!1),s||(a+=`<ul class="list-disc list-inside my-2 space-y-1 text-xs text-gray-700 leading-relaxed">
`,s=!0);const E=f.trim().slice(2);a+=`  <li>${sn(E)}</li>
`;continue}const v=f.trim().match(/^(\d+)\.\s+(.*)/);if(v){s&&(a+=`</ul>
`,s=!1),r||(a+=`<ol class="list-decimal list-inside my-2 space-y-1 text-xs text-gray-700 leading-relaxed">
`,r=!0),a+=`  <li>${sn(v[2])}</li>
`;continue}y(),a+=`<p class="my-2 text-xs text-gray-700 leading-relaxed">${sn(f)}</p>
`}return y(),t&&g.length>=2&&(a=`
            <div class="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6">
                <span class="text-xs font-bold text-gray-700 block mb-2">📑 目次</span>
                <ul class="space-y-1 text-xs">
                    ${g.map(f=>`
                        <li class="${f.level===2?"pl-3":f.level===3?"pl-6":""}">
                            <a href="#${f.id}" class="text-teal-600 hover:text-teal-800 hover:underline">
                                ${tn(f.text)}
                            </a>
                        </li>
                    `).join("")}
                </ul>
            </div>
        `+a),a}function Gu(e,t){let n="border-teal-500",a="bg-teal-50/70",s="text-teal-800",r="ℹ️",o="NOTE";e==="TIP"?(n="border-emerald-500",a="bg-emerald-50/70",s="text-emerald-800",r="💡",o="TIP"):e==="WARNING"||e==="CAUTION"?(n="border-amber-500",a="bg-amber-50/70",s="text-amber-800",r="⚠️",o="WARNING"):e==="IMPORTANT"&&(n="border-blue-500",a="bg-blue-50/70",s="text-blue-800",r="📌",o="IMPORTANT");const d=t.split(`
`).filter(i=>i.trim()).map(i=>`<p class="my-1 text-xs text-gray-700 leading-relaxed">${sn(i)}</p>`).join("");return`
        <div class="border-l-4 ${n} ${a} p-3.5 my-3 rounded-r-xl border border-gray-200/50">
            <div class="flex items-center gap-1.5 font-bold text-xs ${s} mb-1">
                <span>${r}</span>
                <span>${o}</span>
            </div>
            ${d}
        </div>
    `}function ki(e){if(e.length<2)return"";let t='<div class="overflow-x-auto my-4 scrollbar-thin"><table class="min-w-full text-xs border border-gray-200 rounded-xl overflow-hidden">';const n=e[0].split("|").slice(1,-1).map(a=>a.trim());t+='<thead class="bg-gray-50 border-b border-gray-200"><tr>',n.forEach(a=>{t+=`<th class="px-3.5 py-2.5 text-left font-bold text-gray-700 border-r border-gray-200 last:border-r-0">${sn(a)}</th>`}),t+="</tr></thead><tbody>";for(let a=2;a<e.length;a++){const s=e[a].split("|").slice(1,-1).map(r=>r.trim());t+=`<tr class="${a%2===0?"bg-white":"bg-gray-50/40"} border-b border-gray-100 last:border-b-0 hover:bg-teal-50/30">`,s.forEach(r=>{t+=`<td class="px-3.5 py-2.5 text-gray-600 border-r border-gray-100 last:border-r-0">${sn(r)}</td>`}),t+="</tr>"}return t+="</tbody></table></div>",t}function sn(e){if(!e)return"";let t=tn(e);return t=t.replace(/\*\*(.*?)\*\*/g,'<strong class="font-bold text-gray-900">$1</strong>'),t=t.replace(/\*(.*?)\*/g,'<em class="italic">$1</em>'),t=t.replace(/`([^`]+)`/g,'<code class="px-1.5 py-0.5 bg-gray-100 text-teal-700 rounded text-[11px] font-mono border border-gray-200">$1</code>'),t=t.replace(/\[(.*?)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer" class="text-teal-600 hover:text-teal-800 underline font-semibold">$1 ↗</a>'),t}function Fo(e){e.querySelectorAll(".btn-copy-code").forEach(t=>{t.addEventListener("click",()=>{var a;const n=((a=t.parentElement.querySelector("code"))==null?void 0:a.textContent)||"";navigator.clipboard.writeText(n).then(()=>{const s=t.textContent;t.textContent="コピー完了！",setTimeout(()=>{t.textContent=s},2e3)})})})}function tn(e){return e?String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}const $d="ants_training_settings_v1",Oo=16,Id=1,Sd=5,kd=600,Vu=500,Bi=50,Ho=[{badge:"bg-rose-600 text-white",border:"border-rose-300",bar:"bg-rose-500",soft:"bg-rose-50 text-rose-800"},{badge:"bg-blue-600 text-white",border:"border-blue-300",bar:"bg-blue-500",soft:"bg-blue-50 text-blue-800"},{badge:"bg-emerald-600 text-white",border:"border-emerald-300",bar:"bg-emerald-500",soft:"bg-emerald-50 text-emerald-800"},{badge:"bg-amber-500 text-white",border:"border-amber-300",bar:"bg-amber-500",soft:"bg-amber-50 text-amber-800"},{badge:"bg-purple-600 text-white",border:"border-purple-300",bar:"bg-purple-500",soft:"bg-purple-50 text-purple-800"},{badge:"bg-cyan-600 text-white",border:"border-cyan-300",bar:"bg-cyan-500",soft:"bg-cyan-50 text-cyan-800"},{badge:"bg-orange-600 text-white",border:"border-orange-300",bar:"bg-orange-500",soft:"bg-orange-50 text-orange-800"},{badge:"bg-indigo-600 text-white",border:"border-indigo-300",bar:"bg-indigo-500",soft:"bg-indigo-50 text-indigo-800"}];function Ks(){return{groupCount:3,restSeconds:30,warningEnabled:!0,warningSeconds:5,startSoundEnabled:!0,voiceEnabled:!0,customNames:{}}}let ue=Ks(),Te=[],Ta=[],ls=null,Za=null,qs=null,hn=null,Li=!1,Ai=!1;function yn(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Bd(e){return`${String.fromCharCode(65+e)}組`}function Ld(e){var n;const t=(n=ue.customNames)==null?void 0:n[String(e)];return t&&t.trim()?t.trim():Bd(e)}function qo(e){return{id:`group-${e}`,index:e,label:Ld(e),colorIdx:e%Ho.length,status:"idle",reps:0,runStartAt:null,prevRunStartAt:null,restStartAt:null,restEndAt:null,restDurationMs:ue.restSeconds*1e3,lastLapMs:null,justStartedUntil:0,preWarnFired:!1,lastTickSec:null,lastTapAt:0}}function Da(e){const t=Math.max(0,Math.floor(e/1e3)),n=Math.floor(t/60),a=t%60,s=Math.floor(Math.max(0,e)%1e3/100);return n>0?`${n}:${String(a).padStart(2,"0")}`:`${a}.${s}`}function Ur(e){return Math.max(0,Math.ceil(e/1e3))}function zu(e){const t=new Date(e);return`${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}:${String(t.getSeconds()).padStart(2,"0")}`}function Fa(e,t,n){return Math.min(n,Math.max(t,e))}function Wu(){try{const e=localStorage.getItem($d);if(!e){ue=Ks();return}const t=JSON.parse(e),n=Ks();ue={groupCount:Fa(Number(t.groupCount)||n.groupCount,Id,Oo),restSeconds:Fa(Number(t.restSeconds)||n.restSeconds,Sd,kd),warningEnabled:typeof t.warningEnabled=="boolean"?t.warningEnabled:n.warningEnabled,warningSeconds:[3,5,10].includes(Number(t.warningSeconds))?Number(t.warningSeconds):n.warningSeconds,startSoundEnabled:typeof t.startSoundEnabled=="boolean"?t.startSoundEnabled:n.startSoundEnabled,voiceEnabled:typeof t.voiceEnabled=="boolean"?t.voiceEnabled:n.voiceEnabled,customNames:t.customNames&&typeof t.customNames=="object"?t.customNames:{}}}catch(e){console.warn("Training settings load failed:",e),ue=Ks()}}function sa(){try{localStorage.setItem($d,JSON.stringify(ue))}catch(e){console.warn("Training settings save failed:",e)}}function dt(){try{const e=window.AudioContext||window.webkitAudioContext;return e?(Za||(Za=new e),Za.state==="suspended"&&Za.resume().catch(()=>{}),Za):null}catch{return null}}function mr(e,t,n="sine",a=.35,s=0){try{const r=dt();if(!r)return;const o=r.currentTime+s,d=r.createOscillator(),i=r.createGain();d.type=n,d.frequency.setValueAtTime(e,o),i.gain.setValueAtTime(1e-4,o),i.gain.exponentialRampToValueAtTime(Math.max(.001,a),o+.012),i.gain.exponentialRampToValueAtTime(1e-4,o+t),d.connect(i),i.connect(r.destination),d.start(o),d.stop(o+t+.02)}catch{}}function Ad(){mr(523.25,.08,"sine",.25,0)}function Cd(){mr(659.25,.09,"triangle",.38,0),mr(659.25,.09,"triangle",.38,.14)}function Ku(){mr(783.99,.09,"sine",.42,0)}function Ju(e){if(!qs||qs.sampleRate!==e.sampleRate){const t=Math.floor(e.sampleRate*.6),n=e.createBuffer(1,t,e.sampleRate),a=n.getChannelData(0);for(let s=0;s<t;s++)a[s]=Math.random()*2-1;qs=n}return qs}function ys(){try{const e=dt();if(!e)return;const t=e.currentTime,n=t+.55,a=e.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.55,t+.025),a.gain.setValueAtTime(.5,t+.42),a.gain.exponentialRampToValueAtTime(1e-4,t+.52),a.connect(e.destination);const s=e.createGain();s.gain.setValueAtTime(.78,t),s.connect(a);const r=e.createOscillator();r.type="sine",r.frequency.setValueAtTime(2450,t),r.frequency.linearRampToValueAtTime(2780,t+.04),r.frequency.linearRampToValueAtTime(2680,t+.52),r.connect(s);const o=e.createOscillator();o.type="sine",o.frequency.setValueAtTime(4900,t),o.frequency.linearRampToValueAtTime(5560,t+.04);const d=e.createGain();d.gain.setValueAtTime(.08,t),o.connect(d),d.connect(s);const i=e.createOscillator();i.type="sine",i.frequency.setValueAtTime(38,t);const l=e.createGain();l.gain.setValueAtTime(95,t),i.connect(l),l.connect(r.frequency);const c=e.createGain();c.gain.setValueAtTime(.22,t),i.connect(c),c.connect(s.gain);const u=e.createBufferSource();u.buffer=Ju(e);const m=e.createBiquadFilter();m.type="bandpass",m.frequency.setValueAtTime(2780,t),m.Q.setValueAtTime(3.5,t);const g=e.createGain();g.gain.setValueAtTime(1e-4,t),g.gain.exponentialRampToValueAtTime(.18,t+.025),g.gain.linearRampToValueAtTime(.1,t+.12),g.gain.setValueAtTime(.1,t+.42),g.gain.exponentialRampToValueAtTime(1e-4,t+.52),u.connect(m),m.connect(g),g.connect(a),r.start(t),o.start(t),i.start(t),u.start(t),r.stop(n),o.stop(n),i.stop(n),u.stop(n)}catch{}}function cs(e,{priority:t=!1}={}){if(ue.voiceEnabled)try{if(!("speechSynthesis"in window)||typeof SpeechSynthesisUtterance>"u")return;t&&window.speechSynthesis.cancel();const n=new SpeechSynthesisUtterance(e);n.lang="ja-JP",n.rate=1.15,n.pitch=1.05,n.volume=1,window.speechSynthesis.speak(n)}catch{}}function fo(e){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(e)}catch{}}function as(){const e=document.getElementById("training-wakelock-badge");if(!e)return;if(!(typeof navigator<"u"&&"wakeLock"in navigator)){e.className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-900/70 text-rose-200 border border-rose-700",e.textContent="自動消灯注意";return}hn?(e.className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-400/50",e.textContent="☀️ 常時点灯中"):(e.className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-900/70 text-rose-200 border border-rose-700",e.textContent="常時点灯OFF")}async function Td(){try{if(typeof navigator>"u"||!("wakeLock"in navigator)){as();return}if(hn)return;const e=document.getElementById("training-view");if(e&&e.classList.contains("hidden")||document.visibilityState!=="visible")return;hn=await navigator.wakeLock.request("screen"),hn.addEventListener("release",()=>{hn=null,as()}),as()}catch{hn=null,as()}}async function Yu(){try{if(hn){const e=hn;hn=null,await e.release()}}catch{hn=null}finally{as()}}function Ka(e,t,n="info"){Ta.unshift({time:zu(Date.now()),groupLabel:e,message:t,tone:n}),Ta.length>Bi&&(Ta.length=Bi),Uo()}function Uo(){const e=document.getElementById("training-log-list");if(e){if(Ta.length===0){e.innerHTML='<li class="text-xs text-gray-400 py-2 text-center">まだ記録はありません</li>';return}e.innerHTML=Ta.map(t=>{const n=t.tone==="start"?"bg-emerald-100 text-emerald-800":t.tone==="arrive"?"bg-amber-100 text-amber-800":"bg-gray-100 text-gray-700";return`
            <li class="flex items-center justify-between gap-2 py-1.5 px-2.5 rounded-lg bg-gray-50 border border-gray-100 text-xs">
                <div class="flex items-center gap-2 min-w-0">
                    <span class="font-mono text-[11px] text-gray-400 shrink-0">${yn(t.time)}</span>
                    <span class="px-1.5 py-0.5 rounded font-bold text-[11px] shrink-0 ${n}">${yn(t.groupLabel)}</span>
                    <span class="text-gray-700 truncate">${yn(t.message)}</span>
                </div>
            </li>
        `}).join("")}}function Dd(e){for(;Te.length<e;)Te.push(qo(Te.length));Te.length>e&&(Te.length=e)}function Js(e){const t=Fa(Number(e)||1,Id,Oo);if(t<Te.length){const n=Te.slice(t);if(n.some(s=>s.status!=="idle"||s.reps>0)){const s=n.map(r=>r.label).join("・");if(!window.confirm(`${s} は計測中または記録があります。組数を減らしてもよろしいですか？`)){Oa();return}}}ue.groupCount=t,sa(),Dd(t),Oa(),Ht(),un(Date.now())}function Qu(){Te.length>=Oo||Js(Te.length+1)}function Xu(e){const t=Te.find(r=>r.id===e);if(!t)return;const n=Bd(t.index),a=window.prompt(`組名を入力してください（空欄で「${n}」に戻ります）`,t.label);if(a===null)return;const s=a.trim();s?ue.customNames[String(t.index)]=s:delete ue.customNames[String(t.index)],t.label=Ld(t.index),sa(),Ht(),un(Date.now())}function Us(e){const t=Fa(Math.round(Number(e)||30),Sd,kd);ue.restSeconds=t,sa(),Oa()}function Zu(e){dt();const t=Te.find(a=>a.id===e);if(!t)return;const n=Date.now();t.status="running",t.runStartAt=n,t.justStartedUntil=n+2e3,Ka(t.label,`${t.reps+1}本目 スタート`,"start"),Ht(),un(n)}function em(){dt();const e=Date.now(),t=Te.filter(n=>n.status==="idle");t.length!==0&&(t.forEach(n=>{n.status="running",n.runStartAt=e,n.justStartedUntil=e+2e3}),ue.startSoundEnabled&&ys(),Ka("一斉",`${t.map(n=>n.label).join("・")} スタート`,"start"),Ht(),un(e))}function tm(e){dt();const t=Te.find(s=>s.id===e);if(!t)return;const n=Date.now();if(n-t.lastTapAt<Vu||(t.lastTapAt=n,t.status==="resting"))return;t.prevRunStartAt=t.runStartAt,t.status==="running"&&t.runStartAt?t.lastLapMs=Math.max(0,n-t.runStartAt):t.lastLapMs=null,t.reps+=1,t.status="resting",t.restStartAt=n,t.restDurationMs=ue.restSeconds*1e3,t.restEndAt=n+t.restDurationMs,t.preWarnFired=!1,t.lastTickSec=null,t.justStartedUntil=0,Ad(),fo(40);const a=t.lastLapMs!=null?`（走タイム ${Da(t.lastLapMs)}秒）`:"";Ka(t.label,`${t.reps}本目 到着 → ${ue.restSeconds}秒休憩開始${a}`,"arrive"),Ht(),Ls(n),un(n)}function nm(e){dt();const t=Te.find(a=>a.id===e);if(!t||t.status!=="resting")return;const n=Date.now();t.reps=Math.max(0,t.reps-1),t.status=t.prevRunStartAt?"running":"idle",t.runStartAt=t.prevRunStartAt,t.prevRunStartAt=null,t.restStartAt=null,t.restEndAt=null,t.preWarnFired=!1,t.lastTickSec=null,Ka(t.label,"到着タップを取り消しました","info"),Ht(),Ls(n),un(n)}function am(e){dt();const t=Te.find(a=>a.id===e);if(!t||t.status!=="resting")return;const n=Date.now();t.status="running",t.runStartAt=n,t.restStartAt=null,t.restEndAt=null,t.preWarnFired=!1,t.lastTickSec=null,t.justStartedUntil=n+2500,ue.startSoundEnabled&&ys(),Ka(t.label,`${t.reps+1}本目 手動スタート`,"start"),Ht(),un(n)}function Ci(e,t){dt();const n=Te.find(o=>o.id===e);if(!n||n.status!=="resting"||!n.restEndAt)return;const a=Date.now(),s=Math.max(a+1e3,n.restEndAt+t*1e3);n.restEndAt=s,n.restDurationMs=Math.max(1e3,s-(n.restStartAt||a));const r=(s-a)/1e3;r>ue.warningSeconds&&(n.preWarnFired=!1),r>3&&(n.lastTickSec=null),Ls(a),un(a)}function sm(e){const t=Te.find(a=>a.id===e);if(!t||(t.status!=="idle"||t.reps>0)&&!window.confirm(`${t.label} をリセットしますか？（本数・計測が初期化されます）`))return;const n=t.index;Te[n]=qo(n),Ht(),un(Date.now())}function rm(){Te.some(t=>t.status!=="idle"||t.reps>0)&&!window.confirm("全ての組の本数とタイマーをリセットしますか？")||(Te=Te.map(t=>qo(t.index)),Ht(),un(Date.now()))}function go(){const e=Date.now();let t=!1;for(const n of Te){if(n.status!=="resting"||!n.restEndAt)continue;const a=n.restEndAt-e;if(a<=0){const s=-a;n.status="running",n.runStartAt=n.restEndAt,n.restStartAt=null,n.restEndAt=null,n.preWarnFired=!1,n.lastTickSec=null,n.justStartedUntil=e+3e3,t=!0,s<=5e3&&(ue.startSoundEnabled&&ys(),cs(`${n.label}、スタート`,{priority:!0}),fo([200,80,200])),Ka(n.label,`${n.reps+1}本目 スタート！`,"start")}else if(ue.warningEnabled){const s=Math.ceil(a/1e3),r=ue.warningSeconds;s<=r&&!n.preWarnFired&&a>3e3&&(n.preWarnFired=!0,Cd(),cs(`${n.label}、あと${r}秒`),fo([80,50,80])),s<=Math.min(3,r)&&s>=1&&n.lastTickSec!==s&&(n.lastTickSec=s,r===3&&s===3&&!n.preWarnFired&&(n.preWarnFired=!0,cs(`${n.label}、あと3秒`)),Ku())}}t&&Ht(),Ls(e),un(e)}function Ls(e){const t=document.getElementById("training-groups-grid");if(t)for(const n of Te){const a=t.querySelector(`[data-group-id="${n.id}"][data-role="card"]`);if(a){if(n.status==="resting"&&n.restEndAt){const s=Math.max(0,n.restEndAt-e),r=Math.ceil(s/1e3),o=Fa(s/Math.max(1e3,n.restDurationMs)*100,0,100),d=ue.warningEnabled&&r<=ue.warningSeconds,i=a.querySelector('[data-role="countdown"]');i&&(i.textContent=Da(s),i.className=d?"font-mono font-black text-5xl sm:text-6xl tracking-tight text-red-600 tabular-nums":"font-mono font-black text-5xl sm:text-6xl tracking-tight text-gray-900 tabular-nums");const l=a.querySelector('[data-role="progress"]');l&&(l.style.width=`${o.toFixed(1)}%`,l.className=d?"h-full transition-all duration-100 bg-red-500 rounded-full":`h-full transition-all duration-100 ${Ho[n.colorIdx].bar} rounded-full`),d&&r<=3?a.classList.add("training-urgent-pulse","border-red-500","bg-red-50/70"):d?(a.classList.remove("training-urgent-pulse"),a.classList.add("border-amber-400","bg-amber-50/50"),a.classList.remove("border-red-500","bg-red-50/70")):a.classList.remove("training-urgent-pulse","border-red-500","bg-red-50/70","border-amber-400","bg-amber-50/50")}else if(n.status==="running"&&n.runStartAt){const s=Math.max(0,e-n.runStartAt),r=a.querySelector('[data-role="elapsed"]');r&&(r.textContent=Da(s)),n.justStartedUntil>e?a.classList.add("training-go-flash"):a.classList.remove("training-go-flash")}}}}function un(e){const t=document.getElementById("training-next-banner");if(!t)return;const n=Te.filter(r=>r.status==="running"&&r.justStartedUntil>e),a=Te.filter(r=>r.status==="resting"&&r.restEndAt).sort((r,o)=>r.restEndAt-o.restEndAt);if(n.length>0){const r=n.map(d=>yn(d.label)).join("・"),o=a.length>0?`<span class="text-xs sm:text-sm font-bold text-emerald-100 ml-auto">次: ${yn(a[0].label)} あと ${Ur(a[0].restEndAt-e)}秒</span>`:"";t.className="rounded-2xl p-3.5 sm:p-4 shadow-md border-2 border-emerald-400 bg-emerald-600 text-white flex items-center gap-3 flex-wrap",t.innerHTML=`
            <span class="text-2xl">🚀</span>
            <div class="font-black text-lg sm:text-xl tracking-wide">${r} スタート！</div>
            ${o}
        `;return}if(a.length>0){const r=a[0],o=Ur(r.restEndAt-e),d=ue.warningEnabled&&o<=ue.warningSeconds,i=a.slice(1).map(l=>`${yn(l.label)} (${Ur(l.restEndAt-e)}秒)`).join(" / ");t.className=d?"rounded-2xl p-3.5 sm:p-4 shadow-md border-2 border-red-400 bg-red-600 text-white flex items-center justify-between gap-3 flex-wrap":"rounded-2xl p-3.5 sm:p-4 shadow-sm border border-amber-300 bg-amber-50 text-amber-950 flex items-center justify-between gap-3 flex-wrap",t.innerHTML=`
            <div class="flex items-center gap-2.5">
                <span class="text-xl">${d?"🔔":"⏱️"}</span>
                <div>
                    <div class="text-[11px] font-bold ${d?"text-red-100":"text-amber-700"}">次のスタート</div>
                    <div class="text-base sm:text-lg font-black leading-tight">
                        ${yn(r.label)}：あと <span class="font-mono text-2xl tabular-nums">${o}</span> 秒
                    </div>
                </div>
            </div>
            ${i?`<div class="text-xs font-semibold ${d?"text-red-100":"text-amber-800"}">待機: ${i}</div>`:""}
        `;return}const s=Te.filter(r=>r.status==="running").length;t.className="rounded-2xl p-3 sm:p-3.5 shadow-xs border border-gray-200 bg-white text-gray-700 flex items-center justify-between gap-2 flex-wrap",t.innerHTML=s>0?`<div class="flex items-center gap-2 text-sm font-bold text-blue-700"><span>🏃</span><span>${s}組が走行中です。ゴールした組の「到着」をタップしてください。</span></div>`:'<div class="flex items-center gap-2 text-sm font-semibold text-gray-500"><span>🏁</span><span>「全組スタート」または各組のボタンから開始してください（到着タップから休憩スタートも可）。</span></div>'}function Oa(){const e=document.getElementById("training-group-count-display");e&&(e.textContent=`${ue.groupCount}組`),document.querySelectorAll(".training-group-preset").forEach(o=>{Number(o.dataset.count)===ue.groupCount?o.className="training-group-preset px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-600 text-white shadow-xs transition cursor-pointer":o.className="training-group-preset px-2.5 py-1 rounded-lg text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 transition cursor-pointer"});const t=document.getElementById("input-training-rest-sec");t&&(t.value=String(ue.restSeconds)),document.querySelectorAll(".training-rest-preset").forEach(o=>{Number(o.dataset.sec)===ue.restSeconds?o.className="training-rest-preset px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-600 text-white shadow-xs transition cursor-pointer":o.className="training-rest-preset px-2.5 py-1 rounded-lg text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 transition cursor-pointer"});const n=document.getElementById("training-toggle-warning");n&&(n.checked=ue.warningEnabled);const a=document.getElementById("select-training-warning-sec");a&&(a.value=String(ue.warningSeconds),a.disabled=!ue.warningEnabled);const s=document.getElementById("training-toggle-start-sound");s&&(s.checked=ue.startSoundEnabled);const r=document.getElementById("training-toggle-voice");r&&(r.checked=ue.voiceEnabled)}function Ht(){const e=document.getElementById("training-groups-grid");if(!e)return;const t=Date.now();e.innerHTML=Te.map(n=>{const a=Ho[n.colorIdx],s=yn(n.label),r=n.lastLapMs!=null?`前回走: ${Da(n.lastLapMs)}秒`:"";if(n.status==="resting"&&n.restEndAt){const o=Math.max(0,n.restEndAt-t),d=Fa(o/Math.max(1e3,n.restDurationMs)*100,0,100);return`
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
                        <div data-role="countdown" class="font-mono font-black text-5xl sm:text-6xl tracking-tight text-gray-900 tabular-nums">${Da(o)}</div>
                        <div class="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden mt-2.5">
                            <div data-role="progress" class="h-full transition-all duration-100 ${a.bar} rounded-full" style="width: ${d.toFixed(1)}%"></div>
                        </div>
                        ${r?`<div class="text-[11px] font-semibold text-gray-500 mt-1.5">${yn(r)}</div>`:""}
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
                        <div data-role="elapsed" class="font-mono font-bold text-3xl text-gray-800 tabular-nums">${Da(o)}</div>
                        ${r?`<div class="text-[11px] font-semibold text-gray-500 mt-1">${yn(r)}</div>`:'<div class="text-[11px] text-gray-400 mt-1">ゴールしたら下をタップ</div>'}
                    </div>

                    <button type="button" data-action="arrive" data-group-id="${n.id}" class="w-full py-4 px-4 rounded-2xl bg-rose-600 hover:bg-rose-700 active:scale-[0.98] text-white font-black text-lg shadow-md transition cursor-pointer">
                        🏁 到着（${ue.restSeconds}秒休憩）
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
                        🏁 到着(${ue.restSeconds}s)
                    </button>
                </div>
            </div>
        `}).join("")}function om(){ls||(ls=setInterval(go,100),go())}function im(){ls&&(clearInterval(ls),ls=null)}function dm(){var e,t,n,a,s,r,o,d,i,l,c,u,m,g,y;Li||(Li=!0,(e=document.getElementById("btn-training-group-minus"))==null||e.addEventListener("click",()=>{dt(),Js(ue.groupCount-1)}),(t=document.getElementById("btn-training-group-plus"))==null||t.addEventListener("click",()=>{dt(),Js(ue.groupCount+1)}),document.querySelectorAll(".training-group-preset").forEach(h=>{h.addEventListener("click",()=>{dt(),Js(Number(h.dataset.count))})}),(n=document.getElementById("btn-training-rest-minus"))==null||n.addEventListener("click",()=>{dt(),Us(ue.restSeconds-5),Ht()}),(a=document.getElementById("btn-training-rest-plus"))==null||a.addEventListener("click",()=>{dt(),Us(ue.restSeconds+5),Ht()}),(s=document.getElementById("input-training-rest-sec"))==null||s.addEventListener("change",h=>{Us(Number(h.target.value)),Ht()}),document.querySelectorAll(".training-rest-preset").forEach(h=>{h.addEventListener("click",()=>{dt(),Us(Number(h.dataset.sec)),Ht()})}),(r=document.getElementById("training-toggle-warning"))==null||r.addEventListener("change",h=>{dt(),ue.warningEnabled=!!h.target.checked,sa(),Oa(),Ls(Date.now()),un(Date.now())}),(o=document.getElementById("select-training-warning-sec"))==null||o.addEventListener("change",h=>{ue.warningSeconds=Number(h.target.value),sa(),Oa()}),(d=document.getElementById("training-toggle-start-sound"))==null||d.addEventListener("change",h=>{dt(),ue.startSoundEnabled=!!h.target.checked,sa()}),(i=document.getElementById("training-toggle-voice"))==null||i.addEventListener("change",h=>{dt(),ue.voiceEnabled=!!h.target.checked,sa()}),(l=document.getElementById("btn-training-test-sound"))==null||l.addEventListener("click",()=>{dt(),ue.warningEnabled?(Cd(),setTimeout(()=>{ue.startSoundEnabled&&ys(),cs("A組、スタート",{priority:!0})},350)):(ue.startSoundEnabled?ys():Ad(),cs("A組、スタート",{priority:!0}))}),(c=document.getElementById("btn-training-start-all"))==null||c.addEventListener("click",em),(u=document.getElementById("btn-training-add-group"))==null||u.addEventListener("click",()=>{dt(),Qu()}),(m=document.getElementById("btn-training-reset-all"))==null||m.addEventListener("click",rm),(g=document.getElementById("btn-training-clear-log"))==null||g.addEventListener("click",()=>{Ta=[],Uo()}),(y=document.getElementById("training-groups-grid"))==null||y.addEventListener("click",h=>{const f=h.target.closest("button[data-action]");if(!f)return;const p=f.dataset.action,b=f.dataset.groupId;if(b)switch(p){case"start":Zu(b);break;case"arrive":tm(b);break;case"undo":nm(b);break;case"skip":am(b);break;case"adjust-minus":Ci(b,-5);break;case"adjust-plus":Ci(b,5);break;case"rename":Xu(b);break;case"reset":sm(b);break}}),document.addEventListener("visibilitychange",()=>{const h=document.getElementById("training-view");!h||h.classList.contains("hidden")||document.visibilityState==="visible"&&(Td(),go())}))}function pr(){Ai||(Wu(),Dd(ue.groupCount),Ai=!0),dm(),Oa(),Ht(),Uo(),om(),Td()}function lm(){im(),Yu()}const Nd={},cm="https://arcdgbzqfengqyvfbodt.supabase.co",um="sb_publishable_Ei6ti5lKjAECmi36haftpw_DQsKMp4p",Ha=Nd?"https://arcdgbzqfengqyvfbodt.supabase.co":cm,fr=Nd?"sb_publishable_Ei6ti5lKjAECmi36haftpw_DQsKMp4p":um;Ha.startsWith("https://")||console.warn("設定警告: VITE_SUPABASE_URL に https:// が含まれていません。値: "+Ha);console.log("Checking Supabase URL:","Exists");if(!window.supabaseClient&&window.supabase&&window.supabase.createClient&&Ha&&fr)try{window.supabaseClient=window.supabase.createClient(Ha,fr)}catch(e){console.error("Supabase初期化エラー:",e)}const M=window.supabaseClient||null;let re=null,qa=!1,lt="user";function Sr(e){return e=e.trim(),e?e.includes("@")?e:`${e}@ants.local`:""}function ga(e){return e?e.endsWith("@ants.local")?e.split("@")[0]:e:""}let Na=0,pn=null;function mm(e){const t=document.getElementById("loading-overlay");if(t){const n=t.querySelector("span");n&&(n.textContent=e)}pn||(pn=document.createElement("div"),pn.id="loading-detail-text",pn.className="fixed bottom-2 right-2 text-xs md:text-sm font-bold text-gray-600 bg-white/90 border border-gray-300 px-3 py-1.5 rounded shadow-lg pointer-events-none z-[9999] transition-opacity duration-300",document.body.appendChild(pn)),pn.textContent=e,pn.style.opacity="1"}function ae(e="通信中..."){Na++;const t=document.getElementById("loading-overlay");t&&Na===1&&t.classList.remove("hidden"),mm(e)}function Q(){var e;Na--,Na<=0&&(Na=0,(e=document.getElementById("loading-overlay"))==null||e.classList.add("hidden"),pn&&(pn.style.opacity="0"))}function Bt(){var e;Na=0,(e=document.getElementById("loading-overlay"))==null||e.classList.add("hidden"),pn&&(pn.style.opacity="0")}async function Xe(e,t="通信中..."){ae(t);try{return await e()}catch(n){throw console.error("Supabase DB Error:",n),Bt(),n.message==="Load failed"||n.message==="Failed to fetch"?alert(`サーバー通信エラー: 通信に失敗しました。
ネットワーク接続、または環境変数(Supabase URL)の設定が正しいか確認してください。`):alert(`サーバー通信エラー:
`+n.message),n}finally{Q()}}async function _e(e,t){if(re&&e!=="NAVIGATE")try{await M.from("action_logs").insert({user_email:re.email,action_type:e,details:t})}catch(n){console.error("Log error:",n)}}function Ti(){var e,t,n,a,s,r,o,d,i,l,c,u,m,g,y,h,f,p,b,v,E,$,B,k,_,x,I,w,C,D,N,P,U,R,S,T,A,H,O,q,z,L,j,W,de,oe,Z,X,le;if(!window.isDomInitialized)try{if(window.isDomInitialized=!0,document.title="bb-sys for arinko ants.",document.body){const se=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,!1);let Y;for(;Y=se.nextNode();)Y.nodeValue.includes("配車調整アプリ")&&(Y.nodeValue=Y.nodeValue.replace(/配車調整アプリ/g,"bb-sys for arinko ants.")),Y.nodeValue.includes("少年野球に役立つツール for arinko ants.")&&(Y.nodeValue=Y.nodeValue.replace(/少年野球に役立つツール for arinko ants./g,"bb-sys for arinko ants."))}document.documentElement.style.setProperty("--layout-columns",yo),window.addEventListener("resize",Ni),Ni(),(e=document.getElementById("btn-login"))==null||e.addEventListener("click",Di),(t=document.getElementById("auth-form"))==null||t.addEventListener("submit",Di),(n=document.getElementById("btn-logout"))==null||n.addEventListener("click",es),(a=document.getElementById("btn-logout-menu"))==null||a.addEventListener("click",es),(s=document.getElementById("btn-clear-cache"))==null||s.addEventListener("click",pm),(r=document.getElementById("link-to-signup"))==null||r.addEventListener("click",se=>{se.preventDefault(),fe("signup-view")}),(o=document.getElementById("link-to-reset"))==null||o.addEventListener("click",se=>{se.preventDefault(),fe("password-reset-view")}),document.querySelectorAll(".link-back-to-login").forEach(se=>se.addEventListener("click",Y=>{Y.preventDefault(),fe("auth-view")})),(d=document.getElementById("btn-submit-signup"))==null||d.addEventListener("click",fm),(i=document.getElementById("btn-send-reset"))==null||i.addEventListener("click",gm),(l=document.getElementById("btn-update-password"))==null||l.addEventListener("click",bm),(c=document.getElementById("btn-change-password"))==null||c.addEventListener("click",()=>{var se;(se=document.getElementById("change-password-modal"))==null||se.classList.remove("hidden")}),(u=document.getElementById("btn-close-change-password"))==null||u.addEventListener("click",()=>{var se;(se=document.getElementById("change-password-modal"))==null||se.classList.add("hidden")}),(m=document.getElementById("btn-submit-change-password"))==null||m.addEventListener("click",hm);const ee=document.getElementById("btn-change-password");ee&&(ee.textContent="パスワード変更"),(g=document.getElementById("nav-users"))==null||g.addEventListener("click",xs),(y=document.getElementById("btn-admin-add-user"))==null||y.addEventListener("click",adminAddUser),(h=document.getElementById("btn-reload-users"))==null||h.addEventListener("click",Ae),(f=document.getElementById("btn-save-all-users"))==null||f.addEventListener("click",ym),(p=document.getElementById("admin-users-sort"))==null||p.addEventListener("change",se=>{localStorage.setItem("admin_users_sort",se.target.value),Ae()}),(b=document.getElementById("btn-export-users"))==null||b.addEventListener("click",op),(v=document.getElementById("btn-import-users"))==null||v.addEventListener("click",()=>document.getElementById("input-import-users-csv").click()),(E=document.getElementById("btn-download-users-sample"))==null||E.addEventListener("click",cp),($=document.getElementById("input-import-users-csv"))==null||$.addEventListener("change",ip),(B=document.getElementById("btn-close-csv-modal"))==null||B.addEventListener("click",hr),(k=document.getElementById("btn-close-csv-modal-x"))==null||k.addEventListener("click",hr),(_=document.getElementById("btn-execute-csv-import"))==null||_.addEventListener("click",dp);const Me=document.getElementById("btn-admin-add-user");if(Me&&!document.getElementById("btn-admin-add-dummy-user")){const se=document.createElement("button");se.id="btn-admin-add-dummy-user",se.className="ml-2 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded shadow font-bold text-sm",se.textContent="代行専用メンバー追加",se.onclick=adminAddDummyUser,(x=Me.parentNode)==null||x.appendChild(se)}const Be=document.querySelector("#view-master #btn-load-logs");Be&&Be.remove();const vt=document.querySelector("#view-master #log-list");if(vt){const se=vt.closest(".bg-white");se?se.remove():vt.remove()}document.querySelectorAll("#view-master h2").forEach(se=>{se.textContent.includes("操作ログ")&&se.remove()});const mt=document.getElementById("tab-master-admin");if(mt&&!document.getElementById("tab-logs-admin")){const se=mt.parentElement,Y=document.createElement("button");Y.id="tab-logs-admin",Y.className="px-4 py-2 font-bold text-gray-500 hover:text-gray-700 border-b-2 border-transparent transition-colors",Y.textContent="操作ログ",se==null||se.appendChild(Y);const Ie=document.createElement("div");Ie.id="tab-content-logs-admin",Ie.className="hidden",Ie.innerHTML=`
                <div class="mb-4 flex space-x-2 mt-4">
                    <button id="btn-load-logs" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow font-bold">最新を読み込み</button>
                </div>
                <div class="bg-white p-4 rounded-lg shadow-md overflow-x-auto">
                    <div id="log-list" class="min-w-[600px] text-sm flex flex-col">
                        <p class="text-gray-500 py-4 text-center">「最新を読み込み」ボタンを押してください</p>
                    </div>
                </div>
            `;const Je=document.getElementById("tab-content-master-admin");Je&&Je.parentElement&&Je.parentElement.appendChild(Ie)}const ot=se=>{[{btnId:"tab-users-admin",contentId:"tab-content-users-admin"},{btnId:"tab-master-admin",contentId:"tab-content-master-admin"},{btnId:"tab-logs-admin",contentId:"tab-content-logs-admin"}].forEach(Ie=>{const Je=document.getElementById(Ie.btnId),an=document.getElementById(Ie.contentId);!Je||!an||(Ie.btnId===se?(Je.className="px-4 py-2 font-bold text-blue-600 border-b-2 border-blue-600 transition-colors",an.classList.remove("hidden"),se==="tab-logs-admin"&&vs()):(Je.className="px-4 py-2 font-bold text-gray-500 hover:text-gray-700 border-b-2 border-transparent transition-colors",an.classList.add("hidden")))})};(I=document.getElementById("tab-users-admin"))==null||I.addEventListener("click",()=>ot("tab-users-admin")),(w=document.getElementById("tab-master-admin"))==null||w.addEventListener("click",()=>ot("tab-master-admin")),(C=document.getElementById("tab-logs-admin"))==null||C.addEventListener("click",()=>ot("tab-logs-admin")),(D=document.getElementById("btn-load-logs"))==null||D.addEventListener("click",vs),(N=document.getElementById("btn-app-dispatch"))==null||N.addEventListener("click",()=>{var se;fe("app-view","dispatch"),qa?(se=document.getElementById("nav-dispatch"))==null||se.click():ho()}),(P=document.getElementById("btn-app-attendance"))==null||P.addEventListener("click",async()=>{fe("attendance-view"),await Xe(Jr,"出欠管理画面を準備中...")}),(U=document.getElementById("btn-app-dashboard"))==null||U.addEventListener("click",async()=>{await Xe(Xr,"ダッシュボードを準備中..."),fe("dashboard-view")}),(R=document.getElementById("btn-app-info"))==null||R.addEventListener("click",async()=>{await Xe(async()=>{await Ws({supabaseClient:M,currentUser:re,currentUserRole:lt})},"Info画面を準備中..."),fe("info-view")}),(S=document.getElementById("btn-back-to-menu-info"))==null||S.addEventListener("click",()=>fe("app-menu-view")),(T=document.getElementById("btn-logout-info"))==null||T.addEventListener("click",es),(A=document.getElementById("btn-back-to-menu"))==null||A.addEventListener("click",()=>{fe("app-menu-view")}),(H=document.getElementById("btn-back-to-menu-att"))==null||H.addEventListener("click",()=>fe("app-menu-view")),(O=document.getElementById("btn-logout-att"))==null||O.addEventListener("click",es),(q=document.getElementById("btn-change-password-menu"))==null||q.addEventListener("click",jo);const wt=(z=document.getElementById("app-menu-view"))==null?void 0:z.querySelector(".space-y-4");wt&&(wt.className="w-full max-w-xs mx-auto space-y-3 mt-4");const it=document.getElementById("btn-app-dispatch");it&&(it.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-blue-600 hover:bg-blue-700 hover:shadow-lg text-white text-left",it.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">🚗</span><span>配車調整</span></div><span class="text-white/60 text-sm font-normal">❯</span>');const Ze=document.getElementById("btn-app-attendance");Ze&&(Ze.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-green-600 hover:bg-green-700 hover:shadow-lg text-white text-left",Ze.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">📅</span><span>出欠管理</span></div><span class="text-white/60 text-sm font-normal">❯</span>');const De=document.getElementById("btn-app-simulator");De&&(De.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-amber-600 hover:bg-amber-700 hover:shadow-lg text-white text-left",De.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">⚾</span><span>ポジション設定</span></div><span class="text-white/60 text-sm font-normal">❯</span>',De.onclick=()=>{fe("position-simulator-view"),zs()});const Ge=document.getElementById("btn-app-info");Ge&&(Ge.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-teal-600 hover:bg-teal-700 hover:shadow-lg text-white text-left",Ge.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">ℹ️</span><span>Info</span></div><span class="text-white/60 text-sm font-normal">❯</span>',Ge.onclick=async()=>{await Xe(async()=>{await Ws({supabaseClient:M,currentUser:re,currentUserRole:lt})},"Info画面を準備中..."),fe("info-view")});const ze=document.getElementById("btn-app-training");ze&&(ze.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-rose-600 hover:bg-rose-700 hover:shadow-lg text-white text-left",ze.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">⏱️</span><span>トレーニング</span></div><span class="text-white/60 text-sm font-normal">❯</span>',ze.onclick=()=>{fe("training-view"),pr()}),(L=document.getElementById("btn-back-to-menu-training"))==null||L.addEventListener("click",()=>fe("app-menu-view")),(j=document.getElementById("btn-logout-training"))==null||j.addEventListener("click",es),(W=document.getElementById("nav-info"))==null||W.addEventListener("click",async()=>{await Xe(async()=>{await Ws({supabaseClient:M,currentUser:re,currentUserRole:lt})},"Info画面を準備中..."),fe("info-view")}),(de=document.getElementById("nav-training"))==null||de.addEventListener("click",()=>{fe("training-view"),pr()}),(oe=document.getElementById("nav-simulator"))==null||oe.addEventListener("click",()=>{fe("position-simulator-view"),zs()}),(Z=document.getElementById("nav-simulator-att"))==null||Z.addEventListener("click",()=>{fe("position-simulator-view"),zs()}),(X=document.getElementById("nav-dispatch-sim"))==null||X.addEventListener("click",()=>{var se;fe("app-view","dispatch"),qa?(se=document.getElementById("nav-dispatch"))==null||se.click():ho()}),(le=document.getElementById("nav-attendance-sim"))==null||le.addEventListener("click",async()=>{fe("attendance-view"),await Xe(Jr,"出欠管理画面を準備中...")})}catch(ee){console.error("DOM Initialization failed:",ee),Bt(),fe("auth-view")}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ti):setTimeout(Ti,0);let bo=!1;function gr(e,t=null){if(bo)return;const n="#"+e+(t?"-"+t:"");window.location.hash!==n&&history.pushState({screenId:e,subView:t},"",n)}function fe(e,t=null){["auth-view","signup-view","password-reset-view","password-update-view","app-menu-view","app-view","attendance-view","view-users","dashboard-view","dashboard-settings","position-simulator-view","info-view","training-view","survey-respond-view"].forEach(a=>{const s=document.getElementById(a);s&&s.classList.add("hidden")}),e!=="training-view"&&lm();const n=document.getElementById(e);n&&n.classList.remove("hidden"),gr(e,t),e!=="auth-view"&&e!=="survey-respond-view"&&re&&_e("NAVIGATE",`画面遷移: ${e}${t?" > "+t:""}`)}function Ys(){let e=null,t=null,n=null;try{const a=new URLSearchParams(window.location.search);e=a.get("survey"),t=a.get("response"),n=a.get("d");let s=window.location.hash||"";if(s.startsWith("#/")&&(s="#"+s.substring(2)),s.includes("?")){const[r,o]=s.split("?");s=r;try{const d=new URLSearchParams(o);e||(e=d.get("survey")),t||(t=d.get("response")),n||(n=d.get("d"))}catch{}}if(s.startsWith("#survey-")||s.startsWith("#survey=")){const o=(s.startsWith("#survey-")?s.replace("#survey-",""):s.replace("#survey=","")).split("&");e||(e=o[0]);for(let d=1;d<o.length;d++){const i=o[d],l=i.indexOf("=");if(l!==-1){const c=i.substring(0,l),u=i.substring(l+1);c==="response"&&u&&!t&&(t=u),c==="d"&&u&&!n&&(n=u)}}}}catch(a){console.warn("parseSurveyUrlParams error:",a)}if(e)try{e=decodeURIComponent(e).trim().replace(/^\/+|\/+$/g,"")}catch{}if(t)try{t=decodeURIComponent(t).trim()}catch{}return{surveyId:e,responseId:t,surveyData:n||null}}window.addEventListener("popstate",async e=>{var t,n;bo=!0;try{const{surveyId:a,responseId:s,surveyData:r}=Ys();if(a){await Ca(a,s,r);return}e.state&&e.state.screenId?(fe(e.state.screenId,e.state.subView),e.state.screenId==="training-view"&&pr(),e.state.screenId==="app-view"&&(e.state.subView==="users"?await xs():e.state.subView==="master"?(t=document.getElementById("nav-master"))==null||t.click():(n=document.getElementById("nav-dispatch"))==null||n.click())):fe(re?"app-menu-view":"auth-view")}finally{bo=!1}});M&&M.auth.onAuthStateChange(async(e,t)=>{if(e==="PASSWORD_RECOVERY"){fe("password-update-view");return}if(t&&qa&&re&&(e==="TOKEN_REFRESHED"||e==="USER_UPDATED")){console.log(`Bypassing auth state change handling for event: ${e}`);return}const n=async()=>{var o,d,i,l,c,u,m,g;const{surveyId:a,responseId:s,surveyData:r}=Ys();if(a){if(Bt(),t){re={...t.user};try{const{data:y}=await M.from("app_users").select("name, role").eq("email",re.email).single();y&&(re.name=y.name,lt=y.role)}catch{}}await Ca(a,s,r);return}if(t){ae("ユーザー権限確認中...");try{const y=!re||re.id!==t.user.id;re={...t.user},y&&await _e("LOGIN","ログインしました");let h=!0,f=!0,p=!0,b=!0,v=!0,E=!1;try{let{data:W,error:de}=await M.from("app_users").select("role, name, can_use_dispatch, can_use_dashboard, can_use_attendance, can_use_simulator, can_use_info, can_edit_info").eq("email",re.email).single();if(de){const{data:oe}=await M.from("app_users").select("role, name, can_use_dispatch, can_use_dashboard, can_use_attendance, can_use_simulator, can_use_info").eq("email",re.email).single();W=oe}W?(lt=W.role,re.name=W.name,W.can_use_dispatch===!1&&(h=!1),W.can_use_dashboard===!1&&(f=!1),W.can_use_attendance===!1&&(p=!1),W.can_use_simulator===!1&&(b=!1),W.can_use_info===!1&&(v=!1),E=W.can_edit_info===!0):lt="user"}catch{lt="user"}re.email==="hishinumak@gmail.com"&&(lt="admin"),lt==="admin"?(h=!0,f=!0,p=!0,b=!0,v=!0,E=!0):lt==="leader"&&E===!1&&(E=!0),re.can_use_info=v,re.can_edit_info=E;let $=document.getElementById("btn-app-dashboard");if(f)if($)$.classList.remove("hidden");else{const W=document.getElementById("app-menu-list")||((o=document.getElementById("app-menu-view"))==null?void 0:o.querySelector(".space-y-3"))||((d=document.getElementById("app-menu-view"))==null?void 0:d.querySelector(".space-y-4"))||((i=document.getElementById("app-menu-view"))==null?void 0:i.querySelector(".grid"));W&&($=document.createElement("button"),$.id="btn-app-dashboard",$.className="ants-menu-card",$.innerHTML='<div class="flex items-center gap-3 min-w-0"><span class="ants-menu-card-icon" aria-hidden="true"><svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 16v-5"/><path d="M12 16V8"/><path d="M17 16v-3"/></svg></span><div class="min-w-0"><div class="text-sm sm:text-base font-bold text-[#111827] truncate">成績ダッシュボード</div><div class="text-xs text-[#5C6678] truncate">チーム・個人成績・詳細分析</div></div></div><span class="text-[#5C6678] text-lg leading-none shrink-0" aria-hidden="true">›</span>',$.onclick=async()=>{await Xe(Xr,"ダッシュボードを準備中..."),fe("dashboard-view")},W.appendChild($))}else $&&$.classList.add("hidden");const B=document.getElementById("nav-users"),k=document.getElementById("nav-master"),_=document.getElementById("nav-dispatch"),x=document.getElementById("btn-app-dispatch"),I=document.getElementById("btn-goto-master"),w=document.getElementById("clear-db-button");let C=document.getElementById("btn-app-users-admin");if(B==null||B.classList.add("hidden"),lt==="admin"?(_==null||_.classList.remove("hidden"),k==null||k.classList.remove("hidden")):lt==="leader"?(_==null||_.classList.remove("hidden"),k==null||k.classList.add("hidden")):(_==null||_.classList.add("hidden"),k==null||k.classList.add("hidden")),lt==="admin")if(I==null||I.classList.remove("hidden"),w==null||w.classList.remove("hidden"),C)C.classList.remove("hidden");else{const W=document.getElementById("app-menu-list")||((l=document.getElementById("app-menu-view"))==null?void 0:l.querySelector(".space-y-3"))||((c=document.getElementById("app-menu-view"))==null?void 0:c.querySelector(".space-y-4"))||((u=document.getElementById("app-menu-view"))==null?void 0:u.querySelector(".grid"));W&&(C=document.createElement("button"),C.id="btn-app-users-admin",C.className="ants-menu-card ants-menu-card--admin order-last",C.innerHTML='<div class="flex items-center gap-3 min-w-0"><span class="ants-menu-card-icon" aria-hidden="true"><svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09c-.658.003-1.25.396-1.51 1Z"/></svg></span><div class="min-w-0"><div class="text-sm sm:text-base font-bold text-[#111827] truncate">管理者メニュー</div><div class="text-xs text-[#5C6678] truncate">ユーザー・マスタ管理</div></div></div><span class="text-[#5C6678] text-lg leading-none shrink-0" aria-hidden="true">›</span>',C.onclick=()=>Md(),W.appendChild(C))}else I==null||I.classList.add("hidden"),w==null||w.classList.add("hidden"),C&&C.classList.add("hidden");h?x==null||x.classList.remove("hidden"):x==null||x.classList.add("hidden");const D=document.getElementById("btn-app-attendance");p?D==null||D.classList.remove("hidden"):D==null||D.classList.add("hidden");const N=document.getElementById("btn-app-simulator"),P=document.getElementById("nav-simulator"),U=document.getElementById("nav-simulator-att"),R=document.getElementById("nav-dispatch-sim"),S=document.getElementById("nav-attendance-sim");b?(N==null||N.classList.remove("hidden"),P==null||P.classList.remove("hidden"),U==null||U.classList.remove("hidden")):(N==null||N.classList.add("hidden"),P==null||P.classList.add("hidden"),U==null||U.classList.add("hidden")),h?R==null||R.classList.remove("hidden"):R==null||R.classList.add("hidden"),p?S==null||S.classList.remove("hidden"):S==null||S.classList.add("hidden");const T=document.getElementById("btn-app-info"),A=document.getElementById("nav-info");v?(T==null||T.classList.remove("hidden"),A==null||A.classList.remove("hidden")):(T==null||T.classList.add("hidden"),A==null||A.classList.add("hidden"));const H=document.getElementById("user-email-display");H&&(H.textContent=re.name||ga(re.email));const O=document.getElementById("sim-user-email-display");O&&(O.textContent=re.name||ga(re.email));const{surveyId:q,responseId:z,surveyData:L}=Ys();if(q){await Ca(q,z,L);return}const j=window.location.hash;if(j&&j!=="#app-menu-view"&&j!=="#auth-view"){const W=["app-view","attendance-view","dashboard-view","position-simulator-view","info-view","training-view"];let de=!1;for(const oe of W)if(j.startsWith("#"+oe)){const Z=j.length>oe.length+1?j.substring(oe.length+2):null;oe==="app-view"?(fe("app-view",Z),qa?Z==="users"?xs():Z==="master"?(m=document.getElementById("nav-master"))==null||m.click():(g=document.getElementById("nav-dispatch"))==null||g.click():ho().then(()=>{var X,le;Z==="users"?xs():Z==="master"?(X=document.getElementById("nav-master"))==null||X.click():(le=document.getElementById("nav-dispatch"))==null||le.click()}).catch(X=>{console.error("App init error:",X),Bt()})):oe==="attendance-view"?(fe("attendance-view"),Jr().catch(X=>{console.error("Attendance init error:",X),Bt()})):oe==="dashboard-view"?(fe("dashboard-view"),Xr().catch(X=>{console.error("Dashboard init error:",X),Bt()})):oe==="position-simulator-view"?(fe("position-simulator-view"),zs()):oe==="info-view"?(fe("info-view"),Ws({supabaseClient:M,currentUser:re,currentUserRole:lt}).catch(X=>{console.error("Info init error:",X),Bt()})):oe==="training-view"&&(fe("training-view"),pr()),de=!0;break}de||fe("app-menu-view")}else fe("app-menu-view")}catch(y){console.error("Auth state handling error:",y),Bt()}finally{Q()}}else{re=null,Bt();const{surveyId:y,responseId:h,surveyData:f}=Ys();if(y){await Ca(y,h,f);return}const p=document.getElementById("password-update-view");(!p||p.classList.contains("hidden"))&&fe("auth-view")}};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{n().catch(console.error)}):setTimeout(()=>{n().catch(console.error)},0)});async function pm(e){if(e&&e.preventDefault&&e.preventDefault(),!!confirm(`ブラウザに保存されているログイン情報（キャッシュ）をクリアして、ページを再読み込みしますか？
（動作がおかしい・ログインできない場合にお試しください）`)){ae("キャッシュクリア中...");try{await M.auth.signOut().catch(()=>{});const t=[];for(let n=0;n<localStorage.length;n++){const a=localStorage.key(n);a&&a.startsWith("sb-")&&t.push(a)}t.forEach(n=>localStorage.removeItem(n)),alert("キャッシュをクリアしました。ページを再読み込みします。"),location.reload()}catch{Bt()}}}let jr=!1;async function Di(e){var r,o;if(e&&e.preventDefault&&e.preventDefault(),jr)return;const t=((r=document.getElementById("email-address"))==null?void 0:r.value)||"",n=Sr(t),a=((o=document.getElementById("password"))==null?void 0:o.value)||"",s=document.getElementById("auth-message");if(s&&s.classList.add("hidden"),!(!n||!a)){jr=!0,ae("ログイン認証中...");try{const{error:d}=await M.auth.signInWithPassword({email:n,password:a});d&&(s?(s.textContent="ログイン失敗: "+d.message,s.classList.remove("hidden"),s.classList.add("text-red-500")):alert("ログイン失敗: "+d.message))}catch(d){console.error("Login Error:",d);const i=d.message+`
`+JSON.stringify(d,Object.getOwnPropertyNames(d));s?(s.textContent="通信エラー詳細: "+i,s.classList.remove("hidden"),s.classList.add("text-red-500")):alert(`通信エラー詳細:
`+i)}finally{Q(),jr=!1}}}async function Md(){fe("app-view","users"),await xs()}function jo(){const e=document.getElementById("change-password-modal");e&&(document.body.appendChild(e),e.classList.remove("hidden"),e.style.zIndex="9999")}let Gr=!1;async function fm(e){var d,i,l,c;if(e&&e.preventDefault&&e.preventDefault(),Gr)return;const t=((d=document.getElementById("signup-parent-name"))==null?void 0:d.value)||"",n=((i=document.getElementById("signup-player-name"))==null?void 0:i.value)||"",a=((l=document.getElementById("signup-email"))==null?void 0:l.value)||"";let s=((c=document.getElementById("signup-password"))==null?void 0:c.value)||"";const r=document.getElementById("signup-message");r&&r.classList.add("hidden");const o=document.getElementById("signup-password")!==null;if(o||(s=Math.random().toString(36).slice(-10)+"A1!"),!t||!n||!a||o&&s.length<6){r&&(r.textContent=o?"すべての項目を正しく入力してください(パスワードは6文字以上)":"すべての項目を正しく入力してください"),r&&r.classList.remove("hidden","text-green-600"),r&&r.classList.add("text-red-500");return}Gr=!0,ae("利用申請を送信中...");try{const{data:u,error:m}=await M.auth.signUp({email:a,password:s});if(m){r&&(r.textContent="登録エラー: "+m.message),r&&r.classList.remove("hidden","text-green-600"),r&&r.classList.add("text-red-500");return}const{error:g}=await M.from("signup_requests").insert([{parent_name:t,player_name:n,email:a,status:"pending"}]);await M.auth.signOut(),g?(r&&(r.textContent="申請失敗: "+g.message),r&&r.classList.remove("hidden","text-green-600"),r&&r.classList.add("text-red-500")):(r&&(r.textContent=o?"アカウントが作成され、利用申請が送信されました。管理者の承認をお待ちください。":"利用申請が送信されました。管理者の承認後、「パスワードを忘れた場合」からパスワードを再設定してログインしてください。"),r&&r.classList.remove("text-red-500"),r&&r.classList.add("text-green-600"),r&&r.classList.remove("hidden"),document.getElementById("signup-parent-name")&&(document.getElementById("signup-parent-name").value=""),document.getElementById("signup-player-name")&&(document.getElementById("signup-player-name").value=""),document.getElementById("signup-email")&&(document.getElementById("signup-email").value=""),document.getElementById("signup-password")&&(document.getElementById("signup-password").value=""))}catch(u){Bt(),console.error("Signup Error:",u),r&&(r.textContent="登録処理中にエラーが発生しました。",r.classList.remove("hidden","text-green-600"),r.classList.add("text-red-500"))}finally{Q(),Gr=!1}}async function gm(e){var a;e&&e.preventDefault&&e.preventDefault();const t=((a=document.getElementById("reset-email"))==null?void 0:a.value)||"",n=document.getElementById("reset-message");if(n&&n.classList.add("hidden"),!!t){ae("パスワード再設定メール送信中...");try{const{error:s}=await M.auth.resetPasswordForEmail(t,{redirectTo:window.location.origin});s?n?(n.textContent="送信失敗: "+s.message,n.classList.remove("hidden","text-green-600"),n.classList.add("text-red-500")):alert("送信失敗: "+s.message):n?(n.textContent="パスワード再設定メールを送信しました。",n.classList.remove("text-red-500"),n.classList.add("text-green-600"),n.classList.remove("hidden")):alert("パスワード再設定メールを送信しました。")}catch(s){console.error("Password reset error:",s)}finally{Q()}}}async function bm(e){var a;e&&e.preventDefault&&e.preventDefault();const t=((a=document.getElementById("new-password"))==null?void 0:a.value)||"",n=document.getElementById("update-password-message");if(n&&n.classList.add("hidden"),!t||t.length<6){n?(n.textContent="6文字以上のパスワードを入力してください",n.classList.remove("hidden","text-green-600"),n.classList.add("text-red-500")):alert("6文字以上のパスワードを入力してください");return}ae("パスワード更新中...");try{const{error:s}=await M.auth.updateUser({password:t});s?n?(n.textContent="更新失敗: "+s.message,n.classList.remove("hidden","text-green-600"),n.classList.add("text-red-500")):alert("更新失敗: "+s.message):(alert("パスワードが更新されました。再度ログインしてください。"),fe("auth-view"))}catch(s){console.error("Password update error:",s)}finally{Q()}}async function hm(e){var n;e&&e.preventDefault&&e.preventDefault();const t=((n=document.getElementById("change-new-password"))==null?void 0:n.value)||"";if(!t||t.length<6)return alert("6文字以上のパスワードを入力してください");ae("パスワード変更中...");try{const{error:a}=await M.auth.updateUser({password:t});if(a)alert("更新失敗: "+a.message);else{alert("パスワードが変更されました。");const s=document.getElementById("change-password-modal");s&&s.classList.add("hidden");const r=document.getElementById("change-new-password");r&&(r.value="")}}catch(a){console.error("Password change error:",a)}finally{Q()}}async function es(e){e&&e.preventDefault&&e.preventDefault(),re&&await _e("LOGOUT","ログアウトしました"),ae("ログアウト処理中...");try{await M.auth.signOut().catch(()=>{})}finally{Q(),qa=!1,history.pushState(null,"",window.location.pathname)}}function Qs(e){const t=document.getElementById("nav-dispatch"),n=document.getElementById("nav-master"),a=document.getElementById("nav-users");e==="users"?(t==null||t.classList.add("hidden"),n==null||n.classList.add("hidden"),a==null||a.classList.add("hidden")):(a==null||a.classList.add("hidden"),lt==="admin"?(t==null||t.classList.remove("hidden"),n==null||n.classList.remove("hidden")):lt==="leader"?(t==null||t.classList.remove("hidden"),n==null||n.classList.add("hidden")):(t==null||t.classList.add("hidden"),n==null||n.classList.add("hidden")))}let Ne=[],Re=[],Pt=[],us=new Set;async function ho(){var e,t,n;qa=!0,Qs("dispatch"),pt==null||pt.addEventListener("click",async()=>{var a,s,r;wa==null||wa.classList.remove("hidden"),Ea==null||Ea.classList.add("hidden"),(a=document.getElementById("view-users"))==null||a.classList.add("hidden"),Qs("dispatch"),pt==null||pt.classList.add("font-bold","text-white","border-b-2","border-[#00A58B]"),pt==null||pt.classList.remove("text-white/75","text-blue-300","text-gray-400"),ft==null||ft.classList.remove("font-bold","text-white","border-b-2","border-[#00A58B]","text-blue-300","text-gray-400"),ft==null||ft.classList.add("text-white/75"),(s=document.getElementById("nav-users"))==null||s.classList.remove("text-white","border-b-2","border-[#00A58B]","text-blue-300","text-gray-400"),(r=document.getElementById("nav-users"))==null||r.classList.add("text-white/75"),gr("app-view","dispatch"),await Mi()}),ft==null||ft.addEventListener("click",async()=>{var a,s,r;Ea==null||Ea.classList.remove("hidden"),wa==null||wa.classList.add("hidden"),(a=document.getElementById("view-users"))==null||a.classList.add("hidden"),Qs("master"),ft==null||ft.classList.add("font-bold","text-white","border-b-2","border-[#00A58B]"),ft==null||ft.classList.remove("text-white/75","text-blue-300","text-gray-400"),pt==null||pt.classList.remove("font-bold","text-white","border-b-2","border-[#00A58B]","text-blue-300","text-gray-400"),pt==null||pt.classList.add("text-white/75"),(s=document.getElementById("nav-users"))==null||s.classList.remove("text-white","border-b-2","border-[#00A58B]","text-blue-300","text-gray-400"),(r=document.getElementById("nav-users"))==null||r.classList.add("text-white/75"),gr("app-view","master"),await Em(),vs()}),(e=document.getElementById("btn-goto-master"))==null||e.addEventListener("click",()=>{ft==null||ft.click()}),(t=document.getElementById("btn-back-to-dispatch"))==null||t.addEventListener("click",()=>{pt==null||pt.click()});try{await ge.initMasterData(),Ne.length===0&&Re.length===0&&(await ge.bulkAddFamilies(vm),await ge.bulkAddCars(wm),await ge.syncMaster(),await ge.initMasterData()),await Mi(),$m(),Vm(),(n=document.getElementById("btn-load-logs"))==null||n.addEventListener("click",vs)}catch(a){console.error(a),Vt("データの読み込みに失敗しました。","error")}}async function xs(){lt==="admin"&&(document.getElementById("view-users").classList.remove("hidden"),document.getElementById("view-master").classList.add("hidden"),document.getElementById("view-dispatch").classList.add("hidden"),Qs("users"),document.getElementById("nav-users").classList.add("font-bold","text-white","border-b-2","border-[#00A58B]"),document.getElementById("nav-users").classList.remove("text-white/75","text-blue-300","text-gray-400"),document.getElementById("nav-dispatch").classList.remove("font-bold","text-white","border-b-2","border-[#00A58B]","text-blue-300","text-gray-400"),document.getElementById("nav-dispatch").classList.add("text-white/75"),document.getElementById("nav-master").classList.remove("font-bold","text-white","border-b-2","border-[#00A58B]","text-blue-300","text-gray-400"),document.getElementById("nav-master").classList.add("text-white/75"),gr("app-view","users"),await Ae())}async function Ae(){ae("メンバー・マスタ情報読み込み中...");try{const{data:e}=await M.from("app_users").select("*").order("created_at",{ascending:!1});let t=[],n=[],a=[],s=[],r=[];try{const{data:p}=await M.from("groups").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});p&&(t=p);const{data:b}=await M.from("user_groups").select("*");b&&(n=b);const{data:v}=await M.from("event_categories").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});v&&(a=v);const{data:E}=await M.from("user_attributes").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});E&&(s=E);try{const{data:B}=await M.from("event_locations").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});B&&(r=B)}catch(B){console.warn("event_locations table not created yet:",B)}const{data:$}=await M.from("master_data").select("*").eq("key","ATTENDANCE_DELEGATIONS").single();$&&$.data?window.adminDelegations=$.data:window.adminDelegations={}}catch(p){console.error("Groups DB Error:",p)}const o=localStorage.getItem("admin_users_sort")||"created_desc",d=document.getElementById("admin-users-sort");if(d&&(d.value=o),e&&e.length>0){const p=new Map(t.map(E=>[E.id,E.name])),b=new Map(s.map(E=>[E.id,E.name])),v=new Map(n.map(E=>[E.user_email,E.group_id]));if(o==="manual"){let E=[];try{const $=localStorage.getItem("admin_users_manual_order");$&&(E=JSON.parse($))}catch($){console.error("Failed to parse manual user order:",$)}e.sort(($,B)=>{let k=E.indexOf($.email),_=E.indexOf(B.email);return k===-1&&(k=999999),_===-1&&(_=999999),k!==_?k-_:new Date(B.created_at||0)-new Date($.created_at||0)})}else if(o==="created_desc")e.sort((E,$)=>new Date($.created_at||0)-new Date(E.created_at||0));else if(o==="created_asc")e.sort((E,$)=>new Date(E.created_at||0)-new Date($.created_at||0));else if(o==="name_asc")e.sort((E,$)=>(E.name||"").localeCompare($.name||"","ja"));else if(o==="name_desc")e.sort((E,$)=>($.name||"").localeCompare(E.name||"","ja"));else if(o==="email_asc")e.sort((E,$)=>(E.email||"").localeCompare($.email||"","en"));else if(o==="email_desc")e.sort((E,$)=>($.email||"").localeCompare(E.email||"","en"));else if(o==="role_desc"){const E={admin:3,leader:2,user:1};e.sort(($,B)=>{const k=E[$.role]||0,_=E[B.role]||0;return k!==_?_-k:new Date(B.created_at||0)-new Date($.created_at||0)})}else o==="group_asc"?e.sort((E,$)=>{const B=p.get(v.get(E.email))||"",k=p.get(v.get($.email))||"";return!B&&k?1:B&&!k?-1:B.localeCompare(k,"ja")}):o==="attribute_asc"&&e.sort((E,$)=>{const B=b.get(E.attribute_id)||"",k=b.get($.attribute_id)||"";return!B&&k?1:B&&!k?-1:B.localeCompare(k,"ja")})}const i=document.getElementById("allowed-users-list");let l=`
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
        `,c=`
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
        `,u=`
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
        `;const g=(e||[]).map((p,b)=>{var I;const v=p.email.endsWith("@local.dummy"),E=((I=n.find(w=>w.user_email===p.email))==null?void 0:I.group_id)||"",$=t.map(w=>`<option value="${w.id}" ${E===w.id?"selected":""}>${w.name}</option>`).join(""),B=`
                <select id="edit-group-${b}" class="border p-1 rounded text-sm w-36 font-semibold text-gray-700 bg-white">
                    <option value="">選択なし</option>
                    ${$}
                </select>
            `,k=(e||[]).filter(w=>w.email!==p.email).map(w=>`
                <label class="inline-flex items-center text-xs mr-3 mb-1 w-32 truncate" title="${w.email}">
                    <input type="checkbox" name="edit-delegation-${b}" value="${w.email}" ${window.adminDelegations[p.email]&&window.adminDelegations[p.email].includes(w.email)?"checked":""} class="mr-1 rounded text-blue-600">
                    <span class="truncate">${w.name||w.email}</span>
                </label>
            `).join(""),x=o==="manual"?`
                <div class="user-drag-handle cursor-grab select-none text-gray-400 hover:text-gray-600 px-2 flex items-center justify-center text-xl font-bold border-r border-gray-100 mr-2" title="ドラッグして並べ替え">
                    ⋮⋮
                </div>
            `:"";return`
            <div class="user-admin-card flex items-stretch p-3 bg-white border rounded shadow-sm mb-2 hover:bg-gray-50 transition" data-email="${p.email}" data-index="${b}" data-old-role="${p.role}">
                ${x}
                <div class="flex-grow flex flex-col">
                    <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-gray-100 pb-2 mb-2">
                        <div class="flex-grow flex flex-col md:flex-row md:items-center gap-2">
                        <input type="text" id="edit-name-${b}" value="${p.name||""}" placeholder="氏名" class="border p-1 rounded text-sm w-32 font-bold">
                        <input type="text" id="edit-email-${b}" value="${ga(p.email)}" class="border p-1 rounded text-sm w-48 font-bold" ${p.email===re.email||v?"disabled":""}>
                        <select id="edit-attribute-${b}" class="border p-1 rounded text-sm w-28">
                            <option value="">属性なし</option>
                            ${s.map(w=>`<option value="${w.id}" ${p.attribute_id===w.id?"selected":""}>${w.name}</option>`).join("")}
                        </select>
                        <select id="edit-role-${b}" class="border p-1 rounded text-sm" ${p.email===re.email?"disabled":""}>
                            <option value="user" ${p.role==="user"?"selected":""}>一般ユーザー</option>
                            <option value="leader" ${p.role==="leader"?"selected":""}>リーダー</option>
                            <option value="admin" ${p.role==="admin"?"selected":""}>管理者</option>
                        </select>
                         <div class="flex items-center space-x-3 ml-2 border-l pl-2 flex-wrap gap-y-1">
                            <label class="flex items-center space-x-1 text-xs font-bold text-gray-600"><input type="checkbox" id="edit-use-dispatch-${b}" class="rounded text-blue-600" ${p.can_use_dispatch!==!1?"checked":""}><span>配車可</span></label>
                            <label class="flex items-center space-x-1 text-xs font-bold text-gray-600"><input type="checkbox" id="edit-use-dashboard-${b}" class="rounded text-blue-600" ${p.can_use_dashboard!==!1?"checked":""}><span>成績可</span></label>
                            <label class="flex items-center space-x-1 text-xs font-bold text-gray-600"><input type="checkbox" id="edit-use-attendance-${b}" class="rounded text-blue-600" ${p.can_use_attendance!==!1?"checked":""}><span>出欠可</span></label>
                            <label class="flex items-center space-x-1 text-xs font-bold text-gray-600"><input type="checkbox" id="edit-use-simulator-${b}" class="rounded text-blue-600" ${p.can_use_simulator!==!1?"checked":""}><span>シミュレータ可</span></label>
                            <label class="flex items-center space-x-1 text-xs font-bold text-gray-600"><input type="checkbox" id="edit-use-info-${b}" class="rounded text-teal-600" ${p.can_use_info!==!1?"checked":""}><span>Info閲覧可</span></label>
                            <label class="flex items-center space-x-1 text-xs font-bold text-teal-800"><input type="checkbox" id="edit-manage-info-${b}" class="rounded text-teal-600 edit-manage-info-chk" data-index="${b}" ${p.can_edit_info===!0||p.role==="admin"||p.role==="leader"&&p.can_edit_info!==!1?"checked":""}><span>Info編集可</span></label>
                        </div>
                    </div>
                    <div class="flex items-center space-x-2 shrink-0">
                        ${v?"":`<button onclick="adminChangeUserPassword('${p.email}')" class="text-xs bg-yellow-500 hover:bg-yellow-600 text-white px-2 py-1 rounded shadow">パスワード変更</button>`}
                        ${p.email!==re.email?`<button onclick="deleteAdminUser('${p.email}')" class="text-xs bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded shadow">削除</button>`:""}
                    </div>
                </div>
                    <div class="flex flex-col md:flex-row md:items-start justify-between gap-2">
                        <div class="flex-grow">
                            <div class="text-xs font-bold text-gray-500 mb-1">所属グループ:</div>
                            <div id="group-container-${b}">${B}</div>
                        </div>
                        <div class="flex-grow mt-2 md:mt-0 border-t md:border-t-0 md:border-l border-gray-200 pt-2 md:pt-0 md:pl-4">
                            <div class="text-xs font-bold text-gray-500 mb-1">代行権限 (他メンバーの出欠を代理で入力できる権限):</div>
                            <details class="text-xs border p-2 bg-gray-50 rounded shadow-inner">
                                <summary class="cursor-pointer text-gray-700 font-bold">代行入力できるメンバーを選択 (複数可)</summary>
                                <div class="flex flex-wrap mt-2 max-h-32 overflow-y-auto border-t border-gray-200 pt-2">${k||'<span class="text-gray-400">他のメンバーがいません</span>'}</div>
                            </details>
                        </div>
                    </div>
                </div>
            </div>
            `}).join("");i.innerHTML=g,xm(),i.querySelectorAll(".edit-manage-info-chk").forEach(p=>{p.addEventListener("change",b=>{if(b.target.checked){const v=b.target.getAttribute("data-index"),E=document.getElementById(`edit-use-info-${v}`);E&&(E.checked=!0)}})});const y=document.getElementById("admin-master-list");y&&(y.innerHTML=l+c+u+m,js("admin-attribute-list","user_attributes",Ae),js("admin-category-list","event_categories",Ae),js("admin-group-list","groups",Ae),js("admin-location-list","event_locations",Ae));const{data:h}=await M.from("signup_requests").select("*").eq("status","pending").order("created_at",{ascending:!1}),f=document.getElementById("signup-requests-list");!h||h.length===0?f.innerHTML='<p class="text-gray-500 text-sm">現在、承認待ちの申請はありません。</p>':f.innerHTML=h.map(p=>`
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
            `).join("")}finally{Q()}}async function ym(){const e=document.querySelectorAll(".user-admin-card");if(e.length!==0&&confirm("全メンバーの設定を一括保存しますか？")){ae("全メンバー設定を保存中...");try{const t=[],n=[],a=[];e.forEach(i=>{const l=i.getAttribute("data-email"),c=i.getAttribute("data-index"),u=i.getAttribute("data-old-role"),m=document.getElementById(`edit-email-${c}`),g=document.getElementById(`edit-name-${c}`),y=document.getElementById(`edit-attribute-${c}`),h=document.getElementById(`edit-role-${c}`),f=document.getElementById(`edit-use-dispatch-${c}`),p=document.getElementById(`edit-use-dashboard-${c}`),b=document.getElementById(`edit-use-attendance-${c}`),v=document.getElementById(`edit-use-simulator-${c}`),E=document.getElementById(`edit-use-info-${c}`),$=document.getElementById(`edit-manage-info-${c}`),B=m.disabled?l:Sr(m.value.trim()),k=g.value.trim(),_=y&&y.value||null,x=h.disabled?u:h.value,I=f?f.checked:!0,w=p?p.checked:!0,C=b?b.checked:!0,D=v?v.checked:!0,N=E?E.checked:!0,P=$?$.checked:x==="admin"||x==="leader"&&!0;if(!B)throw new Error("メールアドレスが空のレコードがあります。");a.push(l);const U={email:B,name:k,attribute_id:_,role:x,can_use_dispatch:I,can_use_dashboard:w,can_use_attendance:C,can_use_simulator:D,can_use_info:N,can_edit_info:P};t.push({oldEmail:l,updatePayload:U});const R=document.getElementById(`edit-group-${c}`),S=R?R.value:"";S&&n.push({user_email:B,group_id:S});const T=document.querySelectorAll(`input[name="edit-delegation-${c}"]:checked`),A=Array.from(T).map(H=>H.value);l!==B&&window.adminDelegations[l]&&delete window.adminDelegations[l],window.adminDelegations[B]=A});const s=t.map(async i=>{let l=await M.from("app_users").update(i.updatePayload).eq("email",i.oldEmail);if(l.error&&l.error.message&&l.error.message.includes("can_edit_info")){const c={...i.updatePayload};delete c.can_edit_info,l=await M.from("app_users").update(c).eq("email",i.oldEmail)}return l}),r=await Promise.all(s);for(const i of r)if(i.error)throw i.error;const{error:o}=await M.from("user_groups").delete().in("user_email",a);if(o)throw o;if(n.length>0){const{error:i}=await M.from("user_groups").insert(n);if(i)throw i}const{error:d}=await M.from("master_data").upsert({key:"ATTENDANCE_DELEGATIONS",data:window.adminDelegations});if(d)throw d;await _e("UPDATE_USERS_ALL","全メンバーの設定を一括更新しました"),alert("全メンバーの設定を一括保存しました"),await Ae()}catch(t){console.error(t),alert("保存中にエラーが発生しました: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Q()}}}window.forceResetPassword=async function(e){if(confirm(`${e} 宛にパスワード再設定メールを送信し、強制的にパスワードをリセットさせますか？`)){ae("パスワード再設定メール送信中...");try{const{error:t}=await M.auth.resetPasswordForEmail(e,{redirectTo:window.location.origin});alert(t?"送信失敗: "+t.message:"パスワード再設定メールを送信しました。")}catch(t){console.error(t)}finally{Q()}}};window.adminChangeUserPassword=async function(e){const t=ga(e),n=prompt(`「${t}」の新しいパスワードを入力してください（6文字以上）：`);if(n===null)return;const a=n.trim();if(a.length<6)return alert("パスワードは6文字以上で設定してください。");ae("パスワード変更中...");try{const{error:s}=await M.rpc("admin_update_user_password",{user_email:e,new_password:a});if(s)throw new Error(s.message);await _e("ADMIN_CHANGE_PASSWORD",`ユーザー「${e}」のパスワードを変更しました`),alert(`「${t}」のパスワードを正常に変更しました。`)}catch(s){console.error(s),alert(`パスワード変更エラー:
`+s.message+`

※この機能を使用するには、あらかじめSupabaseのSQLエディタで専用のデータベース関数（admin_update_user_password）を設定する必要があります。詳細はマニュアルまたはエージェントのメッセージを参照してください。`)}finally{Q()}};window.adminAddUser=async function(){var r,o,d,i;const e=((r=document.getElementById("admin-add-email"))==null?void 0:r.value.trim())||"",t=Sr(e),n=((o=document.getElementById("admin-add-name"))==null?void 0:o.value.trim())||"",a=((d=document.getElementById("admin-add-password"))==null?void 0:d.value.trim())||"",s=((i=document.getElementById("admin-add-role"))==null?void 0:i.value)||"user";if(!e||!n||!a)return alert("ユーザーID（またはメールアドレス）、氏名、仮パスワードは必須入力項目です。");if(a.length<6)return alert("仮パスワードは6文字以上で設定してください。");ae("アカウント払い出し中...");try{const l=window.supabase.createClient(Ha,fr,{auth:{persistSession:!1,autoRefreshToken:!1}}),{data:c,error:u}=await l.auth.signUp({email:t,password:a});if(u)throw new Error(`Authアカウント作成失敗: ${u.message}`);const{error:m}=await M.from("app_users").insert([{email:t,name:n,role:s}]);if(m)throw new Error(`データベース登録失敗: ${m.message}`);await _e("ADD_USER_COMPLETED",`アカウント「${t}」を仮パスワード付きで払い出しました`),document.getElementById("admin-add-email").value="",document.getElementById("admin-add-name").value="",document.getElementById("admin-add-password").value="",alert(`アカウントの払い出しが完了しました！

【ユーザー通知内容】
ログインID: ${ga(t)}
仮パスワード: ${a}

上記情報をLINE等の別手段でユーザーに通知してください。`),await Ae()}catch(l){console.error(l),alert(`アカウント払い出しエラー:
`+l.message)}finally{Q()}};window.adminAddDummyUser=async function(){const e=prompt(`追加する代行専用メンバーの「氏名」を入力してください。
（※ログインはできず、他のメンバーからの代行入力専用アカウントとなります）`);if(!e||e.trim()==="")return;const t=`dummy_${Date.now()}@local.dummy`;ae("代行専用メンバー追加処理中...");try{await M.from("app_users").insert([{email:t,name:e.trim(),role:"user"}]),await _e("ADD_DUMMY_USER",`代行専用メンバー「${e.trim()}」を追加しました`),await Ae()}catch(n){console.error(n),alert("追加エラー: "+(n.message==="Load failed"||n.message==="Failed to fetch"?"通信に失敗しました。":n.message))}finally{Q()}};window.deleteAdminUser=async function(e){if(confirm(`${e} のアクセス許可を取り消しますか？`)){ae("ユーザー削除処理中...");try{await M.from("app_users").delete().eq("email",e),await _e("DELETE_USER",`ユーザー「${e}」を削除しました`),await Ae()}catch(t){console.error(t),alert("削除エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Q()}}};window.saveNewCategoryAdmin=async function(){var n;const e=document.getElementById("admin-new-category-name").value.trim(),t=((n=document.getElementById("admin-new-category-color"))==null?void 0:n.value)||"#bfdbfe";if(!e)return alert("カテゴリ名を入力してください");ae("カテゴリ追加中...");try{const{error:a}=await M.from("event_categories").insert([{name:e,color:t}]);if(a)throw a;await Ae()}catch(a){alert("追加エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{Q()}};window.deleteCategoryAdmin=async function(e){if(confirm(`このカテゴリを削除しますか？
※既存のイベントに設定されているカテゴリ名には影響しませんが、新規作成・編集時に選択できなくなります。`)){ae("カテゴリ削除中...");try{const{error:t}=await M.from("event_categories").delete().eq("id",e);if(t)throw t;await Ae()}catch(t){alert("削除エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Q()}}};window.renameCategoryAdmin=async function(e,t){const n=prompt("新しいカテゴリ名を入力してください:",t);if(!(!n||n.trim()===""||n===t)){ae("カテゴリ名称変更中...");try{const{error:a}=await M.from("event_categories").update({name:n.trim()}).eq("id",e);if(a)throw a;await Ae()}catch(a){alert("変更エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{Q()}}};window.updateCategoryColorAdmin=async function(e,t){ae("カテゴリ色変更中...");try{const{error:n}=await M.from("event_categories").update({color:t}).eq("id",e);if(n)throw n;await Ae()}catch(n){alert("変更エラー: "+(n.message==="Load failed"||n.message==="Failed to fetch"?"通信に失敗しました。":n.message))}finally{Q()}};window.updateGroupColorAdmin=async function(e,t){ae("グループ色変更中...");try{const{error:n}=await M.from("groups").update({color:t}).eq("id",e);if(n)throw n;await Ae()}catch(n){alert("色変更エラー: "+(n.message==="Load failed"||n.message==="Failed to fetch"?"通信に失敗しました。":n.message))}finally{Q()}};window.saveNewGroupAdmin=async function(){var n;const e=document.getElementById("admin-new-group-name").value.trim(),t=((n=document.getElementById("admin-new-group-color"))==null?void 0:n.value)||"#d1fae5";if(!e)return alert("グループ名を入力してください");ae("グループ追加中...");try{const{error:a}=await M.from("groups").insert([{name:e,color:t}]);if(a)throw a;await Ae()}catch(a){alert("追加エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{Q()}};window.deleteGroupAdmin=async function(e){if(confirm(`このグループを削除しますか？
※関連する出欠データやメンバー設定にも影響が出る可能性があります。`)){ae("グループ削除中...");try{const{error:t}=await M.from("groups").delete().eq("id",e);if(t)throw t;await Ae()}catch(t){alert("削除エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Q()}}};window.renameGroupAdmin=async function(e,t){const n=prompt("新しいグループ名を入力してください:",t);if(!(!n||n.trim()===""||n===t)){ae("グループ名称変更中...");try{const{error:a}=await M.from("groups").update({name:n.trim()}).eq("id",e);if(a)throw a;await Ae()}catch(a){alert("変更エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{Q()}}};window.saveNewLocationAdmin=async function(){const e=document.getElementById("admin-new-location-name").value.trim(),t=document.getElementById("admin-new-location-url").value.trim();if(!e)return alert("場所名を入力してください");ae("場所追加中...");try{const{error:n}=await M.from("event_locations").insert([{name:e,url:t||null}]);if(n)throw n;await Ae()}catch(n){alert("追加エラー: "+(n.message==="Load failed"||n.message==="Failed to fetch"?"通信に失敗しました。":n.message))}finally{Q()}};window.deleteLocationAdmin=async function(e){if(confirm(`この場所をマスタから削除しますか？
※既存の予定データ内の場所テキスト自体は削除されません。`)){ae("場所削除中...");try{const{error:t}=await M.from("event_locations").delete().eq("id",e);if(t)throw t;await Ae()}catch(t){alert("削除エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Q()}}};window.renameLocationAdmin=async function(e){ae("場所データ読み込み中...");try{const{data:t,error:n}=await M.from("event_locations").select("*").eq("id",e).single();if(n)throw n;const a=document.getElementById("admin-edit-location-modal");a&&a.remove();const s=t.name||"",r=t.url||"",o=`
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
        `;document.body.insertAdjacentHTML("beforeend",o)}catch(t){alert("読み込みエラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Q()}};window.saveLocationEditAdmin=async function(e){const t=document.getElementById("edit-location-name").value.trim(),n=document.getElementById("edit-location-url").value.trim();if(t==="")return alert("場所の名前は必須項目です。");ae("場所マスタ更新中...");try{const{error:a}=await M.from("event_locations").update({name:t,url:n||null}).eq("id",e);if(a)throw a;const s=document.getElementById("admin-edit-location-modal");s&&s.remove(),await Ae()}catch(a){alert("更新エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{Q()}};function js(e,t,n){const a=document.getElementById(e);if(!a)return;let s=null;Array.from(a.children).forEach(r=>{r.setAttribute("draggable","true"),r.classList.add("cursor-move","select-none"),r.addEventListener("dragstart",o=>{s=r,o.dataTransfer.effectAllowed="move",r.classList.add("opacity-50")}),r.addEventListener("dragover",o=>{o.preventDefault(),o.dataTransfer.dropEffect="move";const d=o.target.closest('[draggable="true"]');if(d&&d!==s&&d.parentNode===a){const i=d.getBoundingClientRect(),l=(o.clientY-i.top)/(i.bottom-i.top)>.5;a.insertBefore(s,l?d.nextSibling:d)}}),r.addEventListener("dragend",async()=>{r.classList.remove("opacity-50"),s=null;const d=Array.from(a.children).map((i,l)=>{const c=i.dataset.id;return M.from(t).update({sort_order:l}).eq("id",c)});ae("順序を保存中...");try{await Promise.all(d),n&&await n()}catch(i){console.error("Sort order save error:",i),alert("順序の保存に失敗しました。")}finally{Q()}})})}function xm(){const e=document.getElementById("allowed-users-list");if(!e)return;if((localStorage.getItem("admin_users_sort")||"created_desc")!=="manual"){Array.from(e.children).forEach(a=>{a.removeAttribute("draggable"),a.classList.remove("cursor-move","select-none");const s=a.querySelector(".user-drag-handle");s&&(s.style.display="none")});return}let n=null;Array.from(e.children).forEach(a=>{const s=a.querySelector(".user-drag-handle");s?(s.style.display="flex",s.addEventListener("mousedown",()=>{a.setAttribute("draggable","true")}),s.addEventListener("mouseup",()=>{a.removeAttribute("draggable")})):a.setAttribute("draggable","true"),a.addEventListener("dragstart",r=>{if(a.getAttribute("draggable")!=="true"){r.preventDefault();return}n=a,r.dataTransfer.effectAllowed="move",a.classList.add("opacity-50")}),a.addEventListener("dragover",r=>{r.preventDefault(),r.dataTransfer.dropEffect="move";const o=r.target.closest(".user-admin-card");if(o&&o!==n&&o.parentNode===e){const d=o.getBoundingClientRect(),i=(r.clientY-d.top)/(d.bottom-d.top)>.5;e.insertBefore(n,i?o.nextSibling:o)}}),a.addEventListener("dragend",()=>{a.classList.remove("opacity-50"),a.removeAttribute("draggable"),n=null;const o=Array.from(e.children).map(d=>d.getAttribute("data-email")).filter(Boolean);localStorage.setItem("admin_users_manual_order",JSON.stringify(o))})})}window.saveNewUserAttributeAdmin=async function(){const e=document.getElementById("admin-new-attribute-name").value.trim();if(!e)return alert("属性名を入力してください");ae("属性追加中...");try{const{error:t}=await M.from("user_attributes").insert([{name:e}]);if(t)throw t;await Ae()}catch(t){alert("追加エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Q()}};window.deleteUserAttributeAdmin=async function(e){if(confirm(`この属性を削除しますか？
※ユーザーに設定されている属性は解除されます。`)){ae("属性削除中...");try{const{error:t}=await M.from("user_attributes").delete().eq("id",e);if(t)throw t;await Ae()}catch(t){alert("削除エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Q()}}};window.renameUserAttributeAdmin=async function(e,t){const n=prompt("新しい属性名を入力してください:",t);if(!(!n||n.trim()===""||n===t)){ae("属性名称変更中...");try{const{error:a}=await M.from("user_attributes").update({name:n.trim()}).eq("id",e);if(a)throw a;await Ae()}catch(a){alert("変更エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{Q()}}};window.approveRequest=async function(e,t){ae("申請承認中...");try{const{data:n}=await M.from("signup_requests").select("parent_name, player_name").eq("id",e).single(),a=n?`${n.parent_name} (${n.player_name})`:"";await M.from("app_users").insert([{email:t,role:"user",name:a}]),await M.from("signup_requests").update({status:"approved"}).eq("id",e);try{const{error:s}=await M.auth.resetPasswordForEmail(t,{redirectTo:window.location.origin});s&&(console.warn("Auto password reset email failed (rate limit):",s.message),alert(`メンバー承認は完了しました！

※ただし、Supabaseのメール送信制限（レートリミット等）により、パスワード設定案内メールの自動送信に失敗しました（エラー: `+s.message+`）。

お手数ですが、ログイン画面の『パスワードを忘れた場合』からユーザー自身で再設定を行っていただくよう案内するか、時間をおいてメンバーリストの『PWリセット送信』から再送信してください。`))}catch(s){console.error("Auto password reset email exception:",s)}await Ae()}catch(n){console.error(n),alert("承認エラー: "+(n.message==="Load failed"||n.message==="Failed to fetch"?"通信に失敗しました。":n.message))}finally{Q()}};window.rejectRequest=async function(e){if(confirm("この申請を拒否しますか？")){ae("申請拒否中...");try{await M.from("signup_requests").update({status:"rejected"}).eq("id",e),await Ae()}catch(t){console.error(t),alert("拒否エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Q()}}};const ge={initMasterData:async()=>Xe(async()=>{const{data:e,error:t}=await M.from("master_data").select("*");if(t)throw t;if(Ne=[],Re=[],e){const n=e.find(s=>s.key==="FAMILIES"),a=e.find(s=>s.key==="CARS");n&&(Ne=n.data||[]),a&&(Re=a.data||[])}},"マスターデータ初期化中..."),getAllFamilies:async()=>Ne,getFamily:async e=>Ne.find(t=>t.familyName===e),addFamily:e=>{Ne.push(e)},updateFamily:e=>{const t=Ne.findIndex(n=>n.familyName===e.familyName);t>-1&&(Ne[t]=e)},deleteFamily:e=>{Ne=Ne.filter(t=>t.familyName!==e)},bulkAddFamilies:e=>{Ne=e},getAllCars:async()=>Re,getCar:async e=>Re.find(t=>t.id===e),addCar:e=>{Re.push(e)},updateCar:e=>{const t=Re.findIndex(n=>n.id===e.id);t>-1&&(Re[t]=e)},deleteCar:e=>{Re=Re.filter(t=>t.id!==e)},bulkAddCars:e=>{Re=e},syncMaster:async()=>Xe(async()=>{const{error:e}=await M.from("master_data").upsert([{key:"FAMILIES",data:Ne},{key:"CARS",data:Re}]);if(e)throw e;await _e("UPDATE_MASTER","初期データ(または強制)のマスター保存を実行しました")},"マスターデータ同期中..."),saveState:async(e,t)=>Xe(async()=>{const n=Date.now().toString(),{error:a}=await M.from("states").insert({id:n,name:t,created_at:Date.now(),state_data:e});if(a)throw a;return await _e("SAVE_DISPATCH",`配車データ「${t}」を保存しました`),!0},"配車状態を保存中..."),getAllSavedStates:async()=>Xe(async()=>{const{data:e,error:t}=await M.from("states").select("*").order("created_at",{ascending:!1});if(t)throw t;return e.map(n=>({id:n.id,name:n.name,timestamp:n.created_at,state:n.state_data}))},"配車状態一覧を取得中..."),getState:async e=>Xe(async()=>{const{data:t,error:n}=await M.from("states").select("*").eq("id",e).single();if(n)throw n;return t?{id:t.id,name:t.name,timestamp:t.created_at,state:t.state_data}:null},"配車状態を取得中..."),deleteState:async e=>Xe(async()=>{const{error:t}=await M.from("states").delete().eq("id",e);if(t)throw t;return await _e("DELETE_DISPATCH",`配車データ(ID:${e})を削除しました`),!0},"配車状態を削除中..."),saveParking:async(e,t)=>Xe(async()=>{const n="p"+Date.now()+Math.floor(Math.random()*1e3),{error:a}=await M.from("parkings").insert({id:n,name:t,created_at:Date.now(),parking_data:e});if(a)throw a;return await _e("SAVE_PARKING",`駐車場データ「${t}」を保存しました`),!0},"駐車場データを保存中..."),getAllSavedParking:async()=>Xe(async()=>{const{data:e,error:t}=await M.from("parkings").select("*").order("created_at",{ascending:!1});if(t)throw t;return e.map(n=>({id:n.id,name:n.name,timestamp:n.created_at,parking:n.parking_data}))},"駐車場データ一覧を取得中..."),getParking:async e=>Xe(async()=>{const{data:t,error:n}=await M.from("parkings").select("*").eq("id",e).single();if(n)throw n;return t?{id:t.id,name:t.name,timestamp:t.created_at,parking:t.parking_data}:null},"駐車場データを取得中..."),updateParking:async e=>Xe(async()=>{const{error:t}=await M.from("parkings").update({name:e.name,parking_data:e.parking}).eq("id",e.id);if(t)throw t;return!0},"駐車場データを更新中..."),deleteParking:async e=>Xe(async()=>{const{error:t}=await M.from("parkings").delete().eq("id",e);if(t)throw t;return await _e("DELETE_PARKING",`駐車場データ(ID:${e})を削除しました`),!0},"駐車場データを削除中..."),addParkingMaster:(e,t)=>{Pt.push({id:"p"+Date.now()+Math.floor(Math.random()*1e3),name:t,timestamp:Date.now(),parking:e,isNew:!0})},updateParkingMaster:e=>{const t=Pt.findIndex(n=>n.id===e.id);t>-1&&(Pt[t]=e,Pt[t].isModified=!0)},deleteParkingMaster:e=>{const t=Pt.find(n=>n.id===e);t&&!t.isNew&&us.add(e),Pt=Pt.filter(n=>n.id!==e)},syncAllMaster:async()=>Xe(async()=>{const{error:e}=await M.from("master_data").upsert([{key:"FAMILIES",data:Ne},{key:"CARS",data:Re}]);if(e)throw e;for(const t of us)await M.from("parkings").delete().eq("id",t);us.clear();for(const t of Pt)if(t.isNew||t.isModified){const{error:n}=await M.from("parkings").upsert({id:t.id,name:t.name,created_at:t.timestamp,parking_data:t.parking});if(n)throw n;t.isNew=!1,t.isModified=!1}await _e("UPDATE_MASTER","マスターデータ(家族・車・駐車場)を一括保存しました")},"マスターデータ一括同期中..."),clearDatabase:async()=>Xe(async()=>{Ne=[],Re=[],await M.from("master_data").delete().neq("key",""),await M.from("states").delete().neq("id",""),await M.from("parkings").delete().neq("id",""),await _e("CLEAR_DB","データベースの全リセットを実行しました")},"データベース初期化中...")},vm=[{familyName:"山田家",order:1,members:[{id:"p1",name:"太郎",type:"選手",isFlagTarget:!0,data:{grade:"5年",school:"A小",other:"",memo:""}},{id:"p2",name:"山田父",type:"保護者",data:{memo:""}}]},{familyName:"佐藤家",order:2,members:[{id:"p3",name:"次郎",type:"選手",isFlagTarget:!0,data:{grade:"5年",school:"B小",other:"",memo:""}},{id:"p4",name:"佐藤母",type:"保護者",data:{memo:""}}]},{familyName:"スタッフ・個人",order:99,members:[{id:"p99",name:"監督",type:"その他",data:{memo:""}}]}],wm=[{id:"c1",name:"山田カー",familyName:"山田家",baseCapacity:6,order:1},{id:"c2",name:"佐藤カー",familyName:"佐藤家",baseCapacity:5,order:2}];let Yn=[],br=[],kr=[],Qn=new Set,Xn=new Set,Ln=new Map,zn=new Set,dn=new Set,cn=new Map,We={groundName:"",designated:{name:"",limit:0,memo:""},other:{name:"",memo:""}},gt={date:"",name:"",timeline:"",notes:""},Ee=[],vn={car:null,seat:null},Vr=null,zr=null;const yo=3,pt=document.getElementById("nav-dispatch"),ft=document.getElementById("nav-master"),wa=document.getElementById("view-dispatch"),Ea=document.getElementById("view-master"),Kt=document.getElementById("participant-list"),ra=document.getElementById("car-list"),oa=document.getElementById("exclusion-list"),Wr=document.getElementById("results");document.getElementById("text-output");const rn=document.getElementById("family-list"),En=document.getElementById("car-list-master"),Pn=document.getElementById("parking-list-master");function Ni(){const e=document.getElementById("results-section"),t=document.getElementById("main-content");t&&(t.style.display="grid",t.style.gap="1.5rem",window.innerWidth>=768?(t.style.gridTemplateColumns=`repeat(${yo}, minmax(0, 1fr))`,e&&(e.style.gridColumn=`span ${yo}`)):(t.style.gridTemplateColumns="repeat(1, minmax(0, 1fr))",e&&(e.style.gridColumn="auto")))}async function Mi(){Yn=await ge.getAllFamilies(),br=await ge.getAllCars(),kr=Yn.flatMap(e=>e.members),Rd(),Br(),Lr(),As(),await Go(),await Vo()}async function Em(){Pt=await ge.getAllSavedParking()||[],us.clear(),ia(),Ua(),Cr()}async function vs(){const e=document.getElementById("btn-load-logs");if(e&&!document.getElementById("btn-download-logs-csv")){const s=document.createElement("button");s.id="btn-download-logs-csv",s.className="ml-2 bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm font-bold shadow",s.textContent="CSVダウンロード",s.onclick=_m,e.parentNode.insertBefore(s,e.nextSibling)}try{const s=new Date;s.setMonth(s.getMonth()-6),await M.from("action_logs").delete().lt("created_at",s.toISOString())}catch(s){console.error("Log rotation error:",s)}e&&(e.textContent="読込中...");const{data:t,error:n}=await M.from("action_logs").select("*").order("created_at",{ascending:!1}).limit(50);if(e&&(e.textContent="最新を読み込み"),n){console.error("Failed to load logs:",n);return}const a=document.getElementById("log-list");if(a){if(!t||t.length===0){a.innerHTML='<p class="text-gray-500 text-center py-4">ログはありません</p>';return}a.innerHTML=t.map(s=>`
        <div class="border-b border-gray-100 py-2 flex flex-col md:flex-row md:items-center">
            <span class="font-mono text-gray-500 text-xs w-32 shrink-0">${new Date(s.created_at).toLocaleString("ja-JP",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit"})}</span>
            <span class="text-blue-600 font-semibold text-xs w-28 shrink-0">${s.action_type}</span>
            <span class="flex-grow text-gray-700 truncate pr-2" title="${s.details}">${s.details}</span>
            <span class="text-gray-400 text-xs text-right w-40 shrink-0 truncate" title="${s.user_email}">${s.user_email}</span>
        </div>
        `).join("")}}async function _m(){ae("ログ取得中...");try{const{data:e,error:t}=await M.from("action_logs").select("*").order("created_at",{ascending:!1}).limit(1e4);if(t)throw t;if(!e||e.length===0)return alert("ログデータがありません");const n=[["日時","アクション","ユーザー","詳細"]];e.forEach(d=>{const i=new Date(d.created_at).toLocaleString("ja-JP"),l=c=>`"${String(c||"").replace(/"/g,'""')}"`;n.push([l(i),l(d.action_type),l(d.user_email),l(d.details)])});const a=new Uint8Array([239,187,191]),s=new Blob([a,n.map(d=>d.join(",")).join(`
`)],{type:"text/csv;charset=utf-8;"}),r=URL.createObjectURL(s),o=document.createElement("a");o.href=r,o.download=`action_logs_${new Date().toISOString().split("T")[0]}.csv`,o.click(),URL.revokeObjectURL(r)}catch(e){console.error(e),alert("CSVの作成に失敗しました: "+e.message)}finally{Q()}}function $m(){var e,t,n,a,s,r,o,d,i,l,c,u,m,g,y;Kt==null||Kt.addEventListener("change",Sm),Kt==null||Kt.addEventListener("input",km),Kt==null||Kt.addEventListener("click",Im),ra==null||ra.addEventListener("change",Bm),oa==null||oa.addEventListener("change",Lm),(e=document.getElementById("assign-button"))==null||e.addEventListener("click",Am),(t=document.getElementById("dispatch-message-close"))==null||t.addEventListener("click",zo),Wr==null||Wr.addEventListener("change",Tm),(n=document.getElementById("export-state-button"))==null||n.addEventListener("click",Mm),(a=document.getElementById("import-state-input"))==null||a.addEventListener("change",Rm),(s=document.getElementById("show-text-output-button"))==null||s.addEventListener("click",()=>{var h;(h=document.getElementById("text-output-container"))==null||h.classList.toggle("hidden"),Cs()}),(r=document.getElementById("copy-text-output-button"))==null||r.addEventListener("click",Dm),(o=document.getElementById("toggle-details-button"))==null||o.addEventListener("click",Nm),(d=document.getElementById("save-state-db-button"))==null||d.addEventListener("click",Pm),(i=document.getElementById("load-state-db-button"))==null||i.addEventListener("click",Fm),(l=document.getElementById("delete-state-db-button"))==null||l.addEventListener("click",Om),(c=document.getElementById("save-parking-db-button"))==null||c.addEventListener("click",Hm),(u=document.getElementById("load-parking-db-button"))==null||u.addEventListener("click",qm),(m=document.getElementById("delete-parking-db-button"))==null||m.addEventListener("click",Um),(g=document.getElementById("clear-db-button"))==null||g.addEventListener("click",jm),(y=document.getElementById("btn-clear-inputs"))==null||y.addEventListener("click",window.clearCurrentInputs)}function Rd(){cn.clear(),Yn.forEach(e=>{e.members.forEach(t=>{const n={grade:"",school:"",other:"",memo:"",...t.data||{}};t.isFlagTarget||(n.grade="",n.school="",n.other=""),cn.set(t.id,n)})})}function Br(){if(Kt){if(Kt.innerHTML="",Yn.length===0)return Kt.innerHTML='<p class="text-gray-500">データなし</p>';Yn.forEach(e=>{const t=document.createElement("details");t.className="bg-gray-50 rounded border",t.open=!0;const n=document.createElement("summary");n.className="p-3 cursor-pointer select-none flex justify-between items-center",n.innerHTML=`<span class="font-semibold">${e.familyName}</span><div class="space-x-1"><button data-family-id="${e.familyName}" data-check-action="check" class="text-xs bg-blue-500 hover:bg-blue-600 text-white py-1 px-2 rounded">全員参加</button><button data-family-id="${e.familyName}" data-check-action="uncheck" class="text-xs bg-gray-400 hover:bg-gray-500 text-white py-1 px-2 rounded">全員不参加</button></div>`;const a=document.createElement("div");a.className="p-3 border-t border-gray-200 space-y-3",e.members.forEach(s=>{const r=Qn.has(s.id),o=cn.get(s.id)||{grade:"",school:"",other:"",memo:""};let d=s.isFlagTarget?`<input type="text" data-id="${s.id}" data-type="grade" value="${o.grade}" placeholder="学年" class="w-full text-sm p-1 border rounded" ${r?"":"disabled"}>
                 <input type="text" data-id="${s.id}" data-type="school" value="${o.school}" placeholder="学校" class="w-full text-sm p-1 border rounded" ${r?"":"disabled"}>
                 <input type="text" data-id="${s.id}" data-type="other" value="${o.other}" placeholder="その他" class="w-full text-sm p-1 border rounded" ${r?"":"disabled"}>
                 <input type="text" data-id="${s.id}" data-type="memo" value="${o.memo}" placeholder="備考" class="w-full text-sm p-1 border rounded" ${r?"":"disabled"}>`:`<div class="col-span-3"></div><input type="text" data-id="${s.id}" data-type="memo" value="${o.memo}" placeholder="備考" class="w-full text-sm p-1 border rounded" ${r?"":"disabled"}`;a.innerHTML+=`<div class="ml-4"><div class="flex items-center"><input type="checkbox" id="p-${s.id}" data-id="${s.id}" data-action="select-participant" class="mr-3 rounded border-gray-300 text-blue-600" ${r?"checked":""}><label for="p-${s.id}">${s.name} (${s.type})</label></div><div id="data-inputs-${s.id}" class="ml-8 mt-1.5 grid grid-cols-4 gap-2 ${r?"":"opacity-50"}">${d}</div></div>`}),t.appendChild(n),t.appendChild(a),Kt.appendChild(t)})}}function Im(e){const t=e.target.closest("button[data-check-action]");if(!t)return;e.preventDefault();const n=t.dataset.checkAction==="check",a=Yn.find(s=>s.familyName===t.dataset.familyId);a&&a.members.forEach(s=>{const r=document.getElementById(`p-${s.id}`);r&&r.checked!==n&&(r.checked=n,r.dispatchEvent(new Event("change",{bubbles:!0})))})}function Lr(){if(ra){if(ra.innerHTML="",br.length===0)return ra.innerHTML='<p class="text-gray-500">データなし</p>';br.forEach(e=>{const t=Yn.find(d=>d.familyName===e.familyName),n=(t?t.members:kr).filter(d=>d.type!=="選手"&&d.type!=="兄弟"),a=Xn.has(e.id);let s="";if(t){const d=n.find(l=>l.type==="保護者"&&(l.name.includes("父")||l.name.includes("監督"))),i=n.find(l=>l.type==="保護者"&&l.name.includes("母"));s=d?d.id:i?i.id:""}const r=Ln.get(e.id)||s;s&&!Ln.has(e.id)&&Ln.set(e.id,s);const o=zn.has(e.id);ra.innerHTML+=`<div class="bg-gray-50 rounded border p-3" data-car-id="${e.id}">
            <div class="flex items-center"><input type="checkbox" id="c-${e.id}" data-id="${e.id}" data-action="select-car" class="mr-3 rounded text-blue-600" ${a?"checked":""}><label for="c-${e.id}" class="font-semibold">${e.name} (定員${e.baseCapacity}名)</label></div>
            <div id="car-options-${e.id}" class="ml-8 mt-3 space-y-3 ${a?"":"hidden"}">
                <select id="driver-${e.id}" data-action="select-driver" class="w-full p-2 border rounded text-sm"><option value="">ドライバー選択...</option>${n.map(d=>`<option value="${d.id}" ${r===d.id?"selected":""}>${d.name}</option>`).join("")}</select>
                <label class="flex items-center"><input type="checkbox" data-action="select-luggage" class="mr-2" ${o?"checked":""}>荷物あり(2名制限)</label>
            </div></div>`})}}function As(){if(!oa)return;oa.innerHTML="";const e=kr.filter(t=>Qn.has(t.id));if(e.length===0)return oa.innerHTML='<p class="text-gray-500 text-sm">参加者を選択してください</p>';e.forEach(t=>{oa.innerHTML+=`<div class="flex items-center"><input type="checkbox" id="ex-${t.id}" data-id="${t.id}" data-action="exclude-participant" class="mr-3" ${dn.has(t.id)?"checked":""}><label for="ex-${t.id}">${t.name} (${t.type})</label></div>`})}function Sm(e){const t=e.target;if(t.dataset.action==="select-participant"){const n=t.dataset.id,a=document.getElementById(`data-inputs-${n}`);t.checked?(Qn.add(n),a&&(a.classList.remove("opacity-50"),a.querySelectorAll("input").forEach(s=>s.disabled=!1))):(Qn.delete(n),dn.delete(n),a&&(a.classList.add("opacity-50"),a.querySelectorAll("input").forEach(s=>s.disabled=!0))),As()}}function km(e){const t=e.target;if(t.dataset.type){const n=cn.get(t.dataset.id);n[t.dataset.type]=t.value,cn.set(t.dataset.id,n)}}function Bm(e){var a;const t=e.target,n=(a=t.closest("[data-car-id]"))==null?void 0:a.dataset.carId;n&&(t.dataset.action==="select-car"?t.checked?(Xn.add(n),document.getElementById(`car-options-${n}`).classList.remove("hidden")):(Xn.delete(n),zn.delete(n),document.getElementById(`car-options-${n}`).classList.add("hidden")):t.dataset.action==="select-driver"?t.value?Ln.set(n,t.value):Ln.delete(n):t.dataset.action==="select-luggage"&&(t.checked?zn.add(n):zn.delete(n)))}function Lm(e){const t=e.target;t.dataset.action==="exclude-participant"&&(t.checked?dn.add(t.dataset.id):dn.delete(t.dataset.id))}function Am(){var h,f,p,b,v,E,$,B,k,_;if(Xn.size===0)return Vt("車を選択してください","error");gt={date:((h=document.getElementById("event-date"))==null?void 0:h.value)||"",name:((f=document.getElementById("event-name"))==null?void 0:f.value)||"",timeline:((p=document.getElementById("event-timeline"))==null?void 0:p.value)||"",notes:((b=document.getElementById("event-notes"))==null?void 0:b.value)||""},We={groundName:((v=document.getElementById("ground-name"))==null?void 0:v.value)||"",designated:{name:((E=document.getElementById("parking-designated-name"))==null?void 0:E.value)||"指定駐車場",limit:parseInt(($=document.getElementById("parking-designated-limit"))==null?void 0:$.value)||999,memo:((B=document.getElementById("parking-designated-memo"))==null?void 0:B.value)||""},other:{name:((k=document.getElementById("parking-other-name"))==null?void 0:k.value)||"指定以外",memo:((_=document.getElementById("parking-other-memo"))==null?void 0:_.value)||""}};let e=!1;if(Ee&&Ee.length>0&&Ee.some(x=>x.id!=="excluded-car")){if(confirm(`すでに配車結果が存在します。
現在の配車状態を【維持】して、追加・変更分のみを反映しますか？
（「キャンセル」を選ぶと、全てリセットして最初からやり直すか確認します）`))e=!0;else if(!confirm(`現在の状態を【全てリセット】して、最初から割り当てをやり直しますか？
（キャンセルを選ぶと処理を中断します）`))return}let t=[],n=new Map,a=[];const s=kr.filter(x=>Qn.has(x.id)).map(x=>{const I=Yn.find(C=>C.members.some(D=>D.id===x.id)),w=cn.get(x.id)||{};return{...x,grade:w.grade,school:w.school,other:w.other,memo:w.memo,familyName:I?I.familyName:null}});if(Xn.forEach(x=>{const I=Ln.get(x),w=br.find(N=>N.id===x);if(!w)return;if(!I)return t.push(`${w.name}のドライバー未選択`);const C=s.find(N=>N.id===I);if(!C)return t.push(`${w.name}のドライバーが参加者にいません`);n.set(x,C);const D=zn.has(x);a.push({id:x,name:w.name,familyName:w.familyName,baseCapacity:D?2:w.baseCapacity,driverId:I,capacity:D?1:w.baseCapacity-1,hasLuggage:D})}),t.length>0)return Vt(t.join("<br>"),"error");const r=new Set(Array.from(n.values()).map(x=>x.id));let o=s.filter(x=>dn.has(x.id)&&!r.has(x.id)),d=[];e?a.forEach(x=>{let I=Ee.find(C=>C.id===x.id),w=[];I&&(w=I.members.filter(C=>{if(!C)return!1;let D=s.some(U=>U.id===C.id),N=dn.has(C.id),P=r.has(C.id);return D&&!N&&!P}),w.length>x.capacity&&(w=w.slice(0,x.capacity))),d.push({...x,driver:n.get(x.id),members:w})}):d=a.map(x=>({...x,driver:n.get(x.id),members:[]}));let i=new Set(r);d.forEach(x=>x.members.forEach(I=>{I&&i.add(I.id)}));let l=s.filter(x=>!i.has(x.id)&&!dn.has(x.id));d.reduce((x,I)=>x+I.capacity,0),d.reduce((x,I)=>x+I.members.length,0);let c=[...l];const u={保護者:1,兄弟:2,選手:3,その他:4};d.forEach(x=>{x.driver&&x.familyName&&c.filter(w=>w.familyName===x.familyName).sort((w,C)=>(u[w.type]||9)-(u[C.type]||9)).forEach(w=>{x.members.length<x.capacity&&(x.members.push(w),c=c.filter(C=>C.id!==w.id))})}),c.sort((x,I)=>x.isFlagTarget===I.isFlagTarget?Math.random()-.5:x.isFlagTarget?-1:1).forEach(x=>{let I=[],w=0;if(d.forEach(C=>{if(C.members.length>=C.capacity)return;let D=C.members.filter(N=>N).reduce((N,P)=>N+(P.isFlagTarget&&x.isFlagTarget?(x.grade===P.grade?1:0)+(x.school===P.school?1:0):0),0);D>w?(w=D,I=[C]):D===w&&I.push(C)}),I.length>0)I[Math.floor(Math.random()*I.length)].members.push(x);else{let C=d.filter(D=>D.members.length<D.capacity);C.length>0&&C[0].members.push(x)}}),d.forEach(x=>{for(x.members=x.members.filter(I=>I);x.members.length<x.capacity;)x.members.push(null)}),e?d.sort((x,I)=>{let w=Ee.findIndex(D=>D.id===x.id),C=Ee.findIndex(D=>D.id===I.id);return w!==-1&&C!==-1?w-C:w!==-1?-1:C!==-1?1:I.members.filter(D=>D&&D.type==="選手").length-x.members.filter(D=>D&&D.type==="選手").length}):d.sort((x,I)=>I.members.filter(w=>w&&w.type==="選手").length-x.members.filter(w=>w&&w.type==="選手").length);let m=0;d.forEach(x=>{if(e){let I=Ee.find(w=>w.id===x.id);I?(x.assignedParking=I.assignedParking,x.assignedParking==="designated"&&m++):m<We.designated.limit?(x.assignedParking="designated",m++):x.assignedParking="other"}else m<We.designated.limit?(x.assignedParking="designated",m++):x.assignedParking="other"});const g=new Set(r);d.forEach(x=>{x.members.forEach(I=>{I&&g.add(I.id)})}),s.filter(x=>!g.has(x.id)&&!dn.has(x.id)).forEach(x=>{o.some(I=>I.id===x.id)||o.push(x)}),d.push({id:"excluded-car",name:"別便",capacity:999,baseCapacity:999,driver:null,members:o,hasLuggage:!1,assignedParking:"excluded"}),Ee=d,Ar(),Cs()}function Ar(){const e=document.getElementById("results");if(!e)return;if(e.innerHTML="",vn={car:null,seat:null},Ee.length===0){e.innerHTML='<p class="text-gray-500 bg-white p-4 rounded shadow">結果なし</p>',Ri();return}(gt.name||gt.date)&&(e.innerHTML+=`<h2 class="text-2xl font-bold mb-2">${gt.date} ${gt.name} ${We.groundName?`@${We.groundName}`:""}</h2>`);const t=Ee.filter(r=>r.assignedParking==="designated"),n=Ee.filter(r=>r.assignedParking==="other"),a=Ee.filter(r=>r.id==="excluded-car"),s=(r,o,d)=>`<div class="bg-white rounded shadow p-4"><h3 class="font-bold text-lg mb-2">◆${o.name||"別便"} ${r==="designated"&&o.limit<999?`(${o.limit}台)`:""}</h3><p class="text-sm text-gray-600 mb-4 whitespace-pre-line">${o.memo}</p><div class="grid grid-cols-1 md:grid-cols-3 gap-4">${d.map(Cm).join("")}</div></div>`;e.innerHTML+=s("designated",We.designated,t),e.innerHTML+=s("other",We.other,n),a[0].members.length>0&&(e.innerHTML+=s("excluded",{name:"別便",memo:""},a)),Ri()}function Cm(e){var r,o;`${e.id}`;let t="",n="",a="";const s=`swap-car-${e.id}`;if(e.id==="excluded-car"){t=`<div class="p-4 border-b bg-gray-100 flex-shrink-0"><h4 class="font-bold text-lg text-gray-700">合計: ${e.members.length}名</h4></div>`,a=e.members.map((i,l)=>{var g;if(!i)return"";const c=(((g=cn.get(i.id))==null?void 0:g.memo)||"").trim(),u=i.isFlagTarget&&(i.grade||i.school||i.other)?[i.grade,i.school,i.other].filter(Boolean).join(" "):"",m=`seat-${e.id}-${i.id}`;return`<li class="p-2 bg-gray-100 rounded shadow-sm flex items-center justify-between">
                        <div class="flex items-center min-w-0">
                            <input type="checkbox" id="${m}" data-swap-type="seat" data-car-id="${e.id}" data-participant-id="${i.id}" data-is-driver="false" data-slot-index="${l}" class="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                            <label for="${m}" class="flex flex-col min-w-0">
                                <span class="break-words">${i.name} (${i.type})</span>
                                ${c?`<span class="text-xs text-gray-500 break-words">[${c}]</span>`:""}
                            </label>
                        </div>
                        <span class="text-xs text-gray-400 ml-2 flex-shrink-0">${u}</span>
                    </li>`}).join("");const d="seat-excluded-car-empty";a+=`<li class="p-2 bg-gray-50 rounded shadow-sm flex items-center">
                            <input type="checkbox" id="${d}" data-swap-type="seat" data-car-id="${e.id}" data-participant-id="empty" data-is-driver="false" data-slot-index="-1" class="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                            <label for="${d}" class="text-gray-400 italic">-- 別便へ移動 --</label>
                        </li>`}else{const d=(e.driver?1:0)+e.members.filter(f=>f!==null).length,i=e.baseCapacity-d,l=e.capacity-e.members.filter(f=>f!==null).length,c=e.hasLuggage?" (荷物あり)":"";t=`
            <div class="p-4 border-b flex-shrink-0 flex items-center car-header">
                <input type="checkbox" id="${s}" data-swap-type="car" data-car-id="${e.id}" class="mr-3 rounded border-gray-400 text-green-600 focus:ring-green-500">
                <div>
                    <h4 class="font-bold text-lg"><label for="${s}">${e.name} ${c}</label></h4>
                    <p class="text-sm font-medium ${l<0?"text-red-600":"text-blue-600"}">
                    総定員 ${e.baseCapacity}名 (空き ${i}名)
                    </p>
                </div>
            </div>`;const u=e.driver,m=u?u.id:"empty",g=u?`[D] ${u.name} (${u.type})`:"ドライバー空席",y=u&&(((r=cn.get(u.id))==null?void 0:r.memo)||"").trim(),h=`seat-${e.id}-driver`;n=`
        <div id="driver-dropzone-${e.id}" class="p-4 border-b driver-dropzone flex-shrink-0">
            <li class="p-2 ${u?"bg-blue-100":"bg-red-50"} rounded shadow-sm flex items-center">
                 <input type="checkbox" id="${h}" data-swap-type="seat" data-car-id="${e.id}" data-participant-id="${m}" data-is-driver="true" data-slot-index="-1" class="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                 <label for="${h}" class="flex flex-col min-w-0 ${u?"text-blue-800":"text-red-700"}">
                    <span class="font-semibold break-words">${g}</span>
                    ${y?`<span class="text-xs ${u?"text-blue-600":"text-red-600"} ml-2 break-words">[${y}]</span>`:""}
                 </label>
            </li>
        </div>`;for(let f=0;f<e.capacity;f++){const p=e.members[f];if(p){const b=(((o=cn.get(p.id))==null?void 0:o.memo)||"").trim(),v=p.isFlagTarget&&(p.grade||p.school||p.other)?[p.grade,p.school,p.other].filter(Boolean).join(" "):"",E=`seat-${e.id}-${p.id}`;a+=`<li class="p-2 bg-gray-100 rounded shadow-sm flex items-center justify-between">
                                    <div class="flex items-center min-w-0">
                                        <input type="checkbox" id="${E}" data-swap-type="seat" data-car-id="${e.id}" data-participant-id="${p.id}" data-is-driver="false" data-slot-index="${f}" class="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                                        <label for="${E}" class="flex flex-col min-w-0">
                                            <span class="break-words">${p.name} (${p.type})</span>
                                            ${b?`<span class="text-xs text-gray-500 break-words">[${b}]</span>`:""}
                                        </label>
                                    </div>
                                    <span class="text-xs text-gray-400 ml-2 flex-shrink-0">${v}</span>
                                </li>`}else{const b=`seat-${e.id}-empty-${f}`;a+=`<li class="p-2 bg-gray-50 rounded shadow-sm flex items-center">
                                    <input type="checkbox" id="${b}" data-swap-type="seat" data-car-id="${e.id}" data-participant-id="empty" data-is-driver="false" data-slot-index="${f}" class="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                                    <label for="${b}" class="text-gray-400 italic">-- 空席 --</label>
                                </li>`}}}return`<div class="bg-white border rounded-lg shadow-md car-dropzone flex flex-col">${t}${n}<ul id="members-dropzone-${e.id}" class="p-4 space-y-2 min-h-[50px] members-dropzone flex-grow overflow-y-auto">${a}</ul></div>`}function Tm(e){const t=e.target;if(t.type!=="checkbox"||!t.dataset.swapType)return;const n=t.dataset.swapType;if(vn[n]&&vn[n].el===t){vn[n]=null,t.closest("div").classList.remove("swap-selected");return}const a={carId:t.dataset.carId,pid:t.dataset.participantId,isD:t.dataset.isDriver==="true",idx:parseInt(t.dataset.slotIndex),el:t};if(t.closest("div").classList.add("swap-selected"),n==="car"&&vn.seat||n==="seat"&&vn.car)return t.checked=!1,Vt("車と席の混在不可","error");if(!vn[n]){vn[n]=a;return}const s=vn[n],r=a;if(n==="car"){const o=Ee.find(i=>i.id===s.carId),d=Ee.find(i=>i.id===r.carId);if(o&&d)if(o.assignedParking===d.assignedParking){const i=Ee.indexOf(o),l=Ee.indexOf(d);i>-1&&l>-1&&([Ee[i],Ee[l]]=[Ee[l],Ee[i]])}else{const i=o.assignedParking;o.assignedParking=d.assignedParking,d.assignedParking=i}}else{const o=Ee.find(c=>c.id===s.carId),d=Ee.find(c=>c.id===r.carId),i=s.pid==="empty"?null:s.isD?o.driver:o.members[s.idx],l=r.pid==="empty"?null:r.isD?d.driver:d.members[r.idx];s.isD?o.driver=l:o.id!=="excluded-car"?o.members[s.idx]=l:(o.members=o.members.filter(c=>c&&c.id!==(i==null?void 0:i.id)),l&&o.members.push(l)),r.isD?d.driver=i:d.id!=="excluded-car"?d.members[r.idx]=i:(d.members=d.members.filter(c=>c&&c.id!==(l==null?void 0:l.id)),i&&d.members.push(i)),[o,d].forEach(c=>{if(c.id!=="excluded-car")for(c.members=c.members.filter(u=>u);c.members.length<c.capacity;)c.members.push(null);else c.members=c.members.filter(u=>u)})}Ar(),Cs()}function Cs(){const e=document.getElementById("text-output");if(!e)return;if(Ee.length===0){e.value="";return}const t=We.groundName?`@${We.groundName}`:"";let n=[`${gt.date} ${gt.name}${t}
`];gt.timeline&&n.push(gt.timeline+`
`);const a=o=>`${o.name.replace(/の車|家の車/g,"カー")} (${o.driver?o.driver.name:"未定"}, ${o.members.filter(d=>d).map(d=>(d.type==="選手"?"★":"")+d.name).join(", ")}${o.hasLuggage?", 荷物":""})`;n.push(`◆${We.designated.name}
${We.designated.memo}`),Ee.filter(o=>o.assignedParking==="designated").forEach(o=>n.push("・"+a(o)));const s=Ee.filter(o=>o.assignedParking==="other");s.length>0&&(n.push(`
◆${We.other.name}
${We.other.memo}`),s.forEach(o=>n.push("・"+a(o))));const r=Ee.find(o=>o.id==="excluded-car");r&&r.members.length>0&&(n.push(`
◆別便`),r.members.filter(o=>o).forEach(o=>n.push("・"+(o.type==="選手"?"★":"")+o.name))),gt.notes&&n.push(`
◆その他
`+gt.notes),e.value=n.join(`
`)}function Dm(){const e=document.getElementById("text-output");e&&(navigator.clipboard.writeText(e.value),Vt("コピーしました","success"))}function Nm(){const e=document.getElementById("toggle-details-button"),t=e.textContent==="すべて開く";Kt.querySelectorAll("details").forEach(n=>n.open=t),e.textContent=t?"すべて閉じる":"すべて開く"}function Pd(){var e,t,n,a,s,r,o,d,i,l;return gt={date:((e=document.getElementById("event-date"))==null?void 0:e.value)||"",name:((t=document.getElementById("event-name"))==null?void 0:t.value)||"",timeline:((n=document.getElementById("event-timeline"))==null?void 0:n.value)||"",notes:((a=document.getElementById("event-notes"))==null?void 0:a.value)||""},We={groundName:((s=document.getElementById("ground-name"))==null?void 0:s.value)||"",designated:{name:((r=document.getElementById("parking-designated-name"))==null?void 0:r.value)||"指定駐車場",limit:parseInt((o=document.getElementById("parking-designated-limit"))==null?void 0:o.value)||999,memo:((d=document.getElementById("parking-designated-memo"))==null?void 0:d.value)||""},other:{name:((i=document.getElementById("parking-other-name"))==null?void 0:i.value)||"指定以外",memo:((l=document.getElementById("parking-other-memo"))==null?void 0:l.value)||""}},{selectedParticipantIds:Array.from(Qn),selectedCarIds:Array.from(Xn),selectedDrivers:Array.from(Ln.entries()),selectedLuggage:Array.from(zn),excludedParticipantIds:Array.from(dn),participantData:Array.from(cn.entries()),currentAssignments:Ee,parkingInfo:We,eventInfo:gt}}function Fd(e){var t,n,a,s,r;Qn=new Set(e.selectedParticipantIds||[]),Xn=new Set(e.selectedCarIds||[]),Ln=new Map(e.selectedDrivers||[]),zn=new Set(e.selectedLuggage||[]),dn=new Set(e.excludedParticipantIds||[]),cn=new Map(e.participantData||[]),We=e.parkingInfo||{groundName:"",designated:{name:"",limit:0,memo:""},other:{name:"",memo:""}},gt=e.eventInfo||{date:"",name:"",timeline:"",notes:""},document.getElementById("event-date")&&(document.getElementById("event-date").value=gt.date||""),document.getElementById("event-name")&&(document.getElementById("event-name").value=gt.name||""),document.getElementById("event-timeline")&&(document.getElementById("event-timeline").value=gt.timeline||""),document.getElementById("event-notes")&&(document.getElementById("event-notes").value=gt.notes||""),document.getElementById("ground-name")&&(document.getElementById("ground-name").value=We.groundName||""),document.getElementById("parking-designated-name")&&(document.getElementById("parking-designated-name").value=((t=We.designated)==null?void 0:t.name)||""),document.getElementById("parking-designated-limit")&&(document.getElementById("parking-designated-limit").value=((n=We.designated)==null?void 0:n.limit)||""),document.getElementById("parking-designated-memo")&&(document.getElementById("parking-designated-memo").value=((a=We.designated)==null?void 0:a.memo)||""),document.getElementById("parking-other-name")&&(document.getElementById("parking-other-name").value=((s=We.other)==null?void 0:s.name)||""),document.getElementById("parking-other-memo")&&(document.getElementById("parking-other-memo").value=((r=We.other)==null?void 0:r.memo)||""),Ee=e.currentAssignments||[],Ar(),Cs()}function Mm(){const e=new Blob([JSON.stringify(Pd(),null,2)],{type:"application/json"}),t=document.createElement("a");t.href=URL.createObjectURL(e),t.download="state.json",t.click()}function Rm(e){const t=e.target.files[0];if(!t)return;const n=new FileReader;n.onload=a=>{Fd(JSON.parse(a.target.result)),Br(),Lr(),As()},n.readAsText(t)}async function Pm(){const e=document.getElementById("saved-state-select"),t=e.value;let n=`${document.getElementById("event-date").value}_${document.getElementById("event-name").value}`,a=!1,s=null;if(t){const r=e.options[e.selectedIndex];confirm(`現在「${r.text}」が選択されています。
このデータに上書き保存しますか？
（「キャンセル」を選ぶと新規保存になります）`)&&(a=!0,n=r.text,s=t)}if(!a){const r=prompt("保存名",n);if(!r)return;n=r}try{a&&s&&await ge.deleteState(s),await ge.saveState(Pd(),n),await Go();const r=document.getElementById("saved-state-select");for(let o=0;o<r.options.length;o++)if(r.options[o].text===n){r.selectedIndex=o;break}Vt(a?"上書き保存しました":"保存しました","success")}catch{Vt("保存に失敗しました","error")}}async function Fm(){const e=document.getElementById("saved-state-select").value;if(!e)return;const t=await ge.getState(e);t&&(Fd(t.state),Br(),Lr(),As(),Vt("読込完了","success"))}async function Om(){const e=document.getElementById("saved-state-select").value;e&&(await ge.deleteState(e),await Go(),Vt("削除完了","success"))}async function Go(){const e=await ge.getAllSavedStates(),t=document.getElementById("saved-state-select");t&&(t.innerHTML='<option value="">作業一覧...</option>'+e.map(n=>`<option value="${n.id}">${n.name}</option>`).join(""))}async function Hm(){const e=document.getElementById("saved-parking-select"),t=e.value;let n=document.getElementById("ground-name").value||"新規駐車場",a=!1,s=null;if(t){const o=e.options[e.selectedIndex];confirm(`現在「${o.text}」が選択されています。
このデータに上書き保存しますか？
（「キャンセル」を選ぶと新規保存になります）`)&&(a=!0,n=o.text,s=t)}if(!a){const o=prompt("駐車場保存名",n);if(!o)return;n=o}const r={groundName:document.getElementById("ground-name").value,designated:{name:document.getElementById("parking-designated-name").value,limit:parseInt(document.getElementById("parking-designated-limit").value),memo:document.getElementById("parking-designated-memo").value},other:{name:document.getElementById("parking-other-name").value,memo:document.getElementById("parking-other-memo").value}};try{a&&s&&await ge.deleteParking(s),await ge.saveParking(r,n),await Vo();const o=document.getElementById("saved-parking-select");for(let d=0;d<o.options.length;d++)if(o.options[d].text===n){o.selectedIndex=d;break}Vt(a?"駐車場を上書き保存しました":"駐車場を保存しました","success")}catch{Vt("保存に失敗しました","error")}}async function qm(){const e=document.getElementById("saved-parking-select").value;if(!e)return;const t=await ge.getParking(e);t&&(document.getElementById("ground-name").value=t.parking.groundName,document.getElementById("parking-designated-name").value=t.parking.designated.name,document.getElementById("parking-designated-limit").value=t.parking.designated.limit,document.getElementById("parking-designated-memo").value=t.parking.designated.memo,document.getElementById("parking-other-name").value=t.parking.other.name,document.getElementById("parking-other-memo").value=t.parking.other.memo,Vt("駐車場読込完了","success"))}async function Um(){const e=document.getElementById("saved-parking-select").value;e&&(await ge.deleteParking(e),await Vo(),Vt("駐車場削除完了","success"))}async function Vo(){const e=await ge.getAllSavedParking(),t=document.getElementById("saved-parking-select");t&&(t.innerHTML='<option value="">駐車場一覧...</option>'+e.map(n=>`<option value="${n.id}">${n.name}</option>`).join(""))}async function jm(){confirm("全データをリセットしますか？")&&(await ge.clearDatabase(),location.reload())}window.clearCurrentInputs=function(){if(!confirm(`現在の入力内容（イベント情報、選択メンバー、車、駐車場、配車結果など）をすべてクリアして、初期状態に戻しますか？
（※データベースに保存されているマスタデータや過去の保存データは削除されません）`))return;const e=document.getElementById("event-date");e&&(e.value="");const t=document.getElementById("event-name");t&&(t.value="");const n=document.getElementById("event-timeline");n&&(n.value="");const a=document.getElementById("event-remarks");a&&(a.value="");const s=document.getElementById("ground-name");s&&(s.value="");const r=document.getElementById("parking-name");r&&(r.value="");const o=document.getElementById("parking-limit");o&&(o.value="99");const d=document.getElementById("parking-remarks");d&&(d.value="");const i=document.getElementById("other-parking-name");i&&(i.value="");const l=document.getElementById("other-parking-remarks");l&&(l.value=""),Qn.clear(),Xn.clear(),Ln.clear(),zn.clear(),dn.clear(),cn.clear(),Rd(),Ee=[],Br(),Lr(),As(),Ar(),Cs(),window.att_swapSelectedMember=null,window.att_swapSelectedCar=null,Vt("画面の入力をクリアしました。","success")};function Vt(e,t="info"){const n=document.getElementById("dispatch-message");let a="bg-blue-100 text-blue-700 border-blue-200";t==="error"?a="bg-red-100 text-red-700 border-red-200":t==="success"?a="bg-green-100 text-green-700 border-green-200":t==="warning"&&(a="bg-yellow-100 text-yellow-800 border-yellow-200"),n.className=`p-4 h-full border rounded-lg ${a}`,document.getElementById("dispatch-message-text").innerHTML=e,n.classList.remove("hidden"),Vr&&clearTimeout(Vr),t!=="warning"&&(Vr=setTimeout(zo,5e3))}function zo(){document.getElementById("dispatch-message").classList.add("hidden")}function Gm(){if(!Ee||Ee.length===0)return!1;for(const t of Ee){if(t.id==="excluded-car")continue;if((t.driver?1:0)+t.members.filter(a=>a!==null).length>t.baseCapacity)return!0}const e=Ee.find(t=>t.id==="excluded-car");return e?e.members.some(t=>t&&!dn.has(t.id)):!1}function Ri(){if(Gm())Vt("定員オーバーです。車の台数が足りないか、定員を超過している車があります。","warning");else{const e=document.getElementById("dispatch-message"),t=document.getElementById("dispatch-message-text");e&&!e.classList.contains("hidden")&&t&&t.innerHTML.includes("定員オーバー")&&zo()}}function Vm(){var t,n,a,s,r,o,d;const e=document.querySelector("#view-master h2");if(e&&!document.getElementById("btn-back-to-dispatch-master")){const i=document.createElement("button");i.id="btn-back-to-dispatch-master",i.className="bg-blue-50 text-blue-600 border border-blue-200 hover:bg-blue-100 px-4 py-2 rounded shadow font-bold text-sm mb-4 flex items-center w-fit",i.innerHTML='<span class="mr-1">◀</span> 配車調整に戻る',i.addEventListener("click",()=>{var l;return(l=document.getElementById("nav-dispatch"))==null?void 0:l.click()}),e.parentElement.insertBefore(i,e)}(t=document.getElementById("add-family-button"))==null||t.addEventListener("click",Wm),rn==null||rn.addEventListener("click",Km),rn==null||rn.addEventListener("input",Ym),rn==null||rn.addEventListener("change",Jm),(n=document.getElementById("add-car-button"))==null||n.addEventListener("click",Qm),En==null||En.addEventListener("click",Xm),En==null||En.addEventListener("input",Zm),(a=document.getElementById("add-parking-button-master"))==null||a.addEventListener("click",ep),Pn==null||Pn.addEventListener("click",tp),Pn==null||Pn.addEventListener("input",np),(s=document.getElementById("export-master-button"))==null||s.addEventListener("click",ap),(r=document.getElementById("import-master-input"))==null||r.addEventListener("change",sp),(o=document.getElementById("master-message-close"))==null||o.addEventListener("click",Od),(d=document.getElementById("save-master-db-button"))==null||d.addEventListener("click",zm)}async function zm(){const e=document.getElementById("save-master-db-button");try{e.textContent="保存中...",await ge.syncAllMaster(),xo("マスターデータをサーバーに保存しました","success"),Pt=await ge.getAllSavedParking()||[],vs()}catch(t){xo("保存に失敗しました: "+t.message,"error")}finally{e.textContent="マスターデータを保存 (更新)"}}function ia(){rn&&(rn.innerHTML="",Ne.sort((e,t)=>(e.order??99)-(t.order??99)).forEach((e,t)=>{const n=e.members.map(a=>`<div class="p-2 border rounded bg-gray-50 member-grid"><input data-id="${a.id}" data-f="name" value="${a.name}" class="col-span-3 md:col-span-1 p-1 border"><select data-id="${a.id}" data-f="type" class="col-span-2 md:col-span-1 p-1 border"><option ${a.type==="選手"?"selected":""}>選手</option><option ${a.type==="保護者"?"selected":""}>保護者</option><option ${a.type==="兄弟"?"selected":""}>兄弟</option><option ${a.type==="その他"?"selected":""}>その他</option></select><input data-id="${a.id}" data-f="data.grade" value="${a.data.grade||""}" placeholder="学年" class="col-span-1 border"><input data-id="${a.id}" data-f="data.school" value="${a.data.school||""}" placeholder="学校" class="col-span-2 md:col-span-1 border"><input data-id="${a.id}" data-f="data.other" value="${a.data.other||""}" placeholder="他" class="col-span-2 md:col-span-1 border"><input data-id="${a.id}" data-f="data.memo" value="${a.data.memo||""}" placeholder="備考" class="col-span-2 md:col-span-1 border"><div class="col-span-3 md:col-span-1 flex items-center justify-between"><label class="text-xs"><input type="checkbox" data-id="${a.id}" data-f="isFlagTarget" ${a.isFlagTarget?"checked":""}>同乗優先</label><button data-action="del-m" data-id="${a.id}" class="bg-red-500 text-white px-2 py-1 rounded text-xs">削</button></div></div>`).join("");rn.innerHTML+=`<div class="bg-white border rounded shadow" data-fname="${e.familyName}"><div class="family-header"><input data-action="ren-f" value="${e.familyName}" class="font-bold border p-1"><div class="space-x-2"><button data-action="up" class="bg-gray-400 text-white px-2 rounded text-xs">▲</button><button data-action="down" class="bg-gray-400 text-white px-2 rounded text-xs">▼</button><button data-action="del-f" class="bg-red-500 text-white px-2 py-1 rounded text-xs">家族削除</button></div></div><div class="p-3 space-y-2">${n}</div><button data-action="add-m" class="ml-3 mb-3 bg-blue-500 text-white px-2 py-1 rounded text-xs">＋メンバー</button></div>`}))}function Wm(){const e=prompt("家族名");e&&(ge.addFamily({familyName:e,order:99,members:[{id:"p"+Date.now(),name:"新規",type:"選手",isFlagTarget:!0,data:{}}]}),ia())}async function Km(e){const t=e.target,n=t.dataset.action,a=t.closest("[data-fname]");if(!a)return;const s=a.dataset.fname;if(n==="del-f"&&confirm("削除?")&&(ge.deleteFamily(s),ia()),n==="add-m"){const r=await ge.getFamily(s);r.members.push({id:"p"+Date.now(),name:"新規",type:"保護者",isFlagTarget:!1,data:{}}),ge.updateFamily(r),ia()}if(n==="del-m"){const r=await ge.getFamily(s);r.members=r.members.filter(o=>o.id!==t.dataset.id),ge.updateFamily(r),ia()}if(n==="up"||n==="down"){Ne.sort((d,i)=>(d.order??99)-(i.order??99)),Ne.forEach((d,i)=>{d.order=i});const r=Ne.findIndex(d=>d.familyName===s),o=n==="up"?r-1:r+1;if(o>=0&&o<Ne.length){const d=Ne[r].order;Ne[r].order=Ne[o].order,Ne[o].order=d,ia()}}}function Jm(e){const t=e.target,n=t.closest("[data-fname]");if(!n)return;const a=n.dataset.fname;if(t.dataset.action==="ren-f"){const s=t.value.trim();if(s&&s!==a){if(Ne.find(d=>d.familyName===s)){alert(`家族名「${s}」は既に存在します。別の名前を入力してください。`),t.value=a;return}const o=Ne.find(d=>d.familyName===a);if(o){o.familyName=s,n.dataset.fname=s;let d=!1;Re.forEach(i=>{i.familyName===a&&(i.familyName=s,d=!0)}),d&&Ua()}}else s||(t.value=a)}}async function Ym(e){const t=e.target;if(t.dataset.action==="ren-f")return;const n=t.dataset.id,a=t.dataset.f,s=t.closest("[data-fname]").dataset.fname;if(!n||!a)return;const r=await ge.getFamily(s),o=r.members.find(i=>i.id===n),d=t.type==="checkbox"?t.checked:t.value;a.startsWith("data.")?o.data[a.split(".")[1]]=d:o[a]=d,ge.updateFamily(r)}function Ua(){En&&(En.innerHTML="",Re.sort((e,t)=>(e.order??99)-(t.order??99)).forEach(e=>{En.innerHTML+=`<div class="p-3 border rounded bg-gray-50 flex flex-wrap gap-2 items-center" data-cid="${e.id}"><button data-act="up" class="bg-gray-400 text-white px-2 py-1 text-xs">▲</button><button data-act="down" class="bg-gray-400 text-white px-2 py-1 text-xs">▼</button><input data-f="name" value="${e.name}" class="p-1 border text-sm w-32"><input data-f="familyName" value="${e.familyName}" class="p-1 border text-sm w-32"><input type="number" data-f="baseCapacity" value="${e.baseCapacity}" class="p-1 border text-sm w-16"><button data-act="del" class="bg-red-500 text-white px-2 py-1 rounded text-xs">削</button></div>`}))}function Qm(){ge.addCar({id:"c"+Date.now(),name:"新規車",familyName:"",baseCapacity:5,order:99}),Ua()}function Xm(e){const t=e.target,n=t.dataset.act,a=t.closest("[data-cid]");if(!a)return;const s=a.dataset.cid;if(n==="del"&&(ge.deleteCar(s),Ua()),n==="up"||n==="down"){Re.sort((d,i)=>(d.order??99)-(i.order??99)),Re.forEach((d,i)=>{d.order=i});const r=Re.findIndex(d=>d.id===s),o=n==="up"?r-1:r+1;if(o>=0&&o<Re.length){const d=Re[r].order;Re[r].order=Re[o].order,Re[o].order=d,Ua()}}}async function Zm(e){const t=e.target,n=t.dataset.f,a=t.closest("[data-cid]").dataset.cid;if(!n)return;const s=await ge.getCar(a);s[n]=t.type==="number"?parseInt(t.value):t.value,ge.updateCar(s)}function Cr(){Pn.innerHTML="",Pt.forEach(e=>{Pn.innerHTML+=`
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
        </div>`})}function ep(){ge.addParkingMaster({groundName:"",designated:{name:"",limit:0,memo:""},other:{name:"",memo:""}},"新規P"),Cr()}function tp(e){e.target.dataset.act==="del"&&(ge.deleteParkingMaster(e.target.closest("[data-pid]").dataset.pid),Cr())}function np(e){const t=e.target,n=t.dataset.f,a=t.closest("[data-pid]").dataset.pid;if(!n)return;const s=Pt.find(o=>o.id===a),r=t.type==="number"?parseInt(t.value):t.value;if(n==="name")s.name=r;else{const o=n.split(".");o.length===2?s[o[0]][o[1]]=r:s[o[0]][o[1]][o[2]]=r}ge.updateParkingMaster(s)}async function ap(){const e={families:Ne,cars:Re,parking:await ge.getAllSavedParking()},t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(e)],{type:"application/json"})),t.download="master.json",t.click()}function sp(e){const t=e.target.files[0];if(!t)return;const n=new FileReader;n.onload=a=>{const s=JSON.parse(a.target.result);if(ge.bulkAddFamilies(s.families),ge.bulkAddCars(s.cars),s.parking){Pt.forEach(r=>us.add(r.id)),Pt=[];for(let r of s.parking)Pt.push({id:r.id||"p"+Date.now()+Math.floor(Math.random()*1e3),name:r.name,timestamp:r.timestamp||Date.now(),parking:r.parking,isNew:!0})}ia(),Ua(),Cr(),xo("読込完了 (※まだ保存されていません。保存ボタンを押してください)","info")},n.readAsText(t)}function xo(e,t="info"){const n=document.getElementById("master-message");n.className=`p-4 mb-4 border rounded-lg ${t==="error"?"bg-red-100 text-red-700":t==="success"?"bg-green-100 text-green-700":"bg-blue-100 text-blue-700"}`,document.getElementById("master-message-text").innerHTML=e,n.classList.remove("hidden"),zr&&clearTimeout(zr),zr=setTimeout(Od,5e3)}function Od(){document.getElementById("master-message").classList.add("hidden")}let An={type:"",add:[],update:[],delete:[]};function Hd(e,t,n,a,s,r=""){An={type:e,add:t,update:n,delete:a},document.getElementById("csv-confirm-title").textContent=s,document.getElementById("csv-add-count").textContent=t.length,document.getElementById("csv-update-count").textContent=n.length,document.getElementById("csv-delete-count").textContent=a.length;const o=document.getElementById("csv-confirm-warning");r?(o.innerHTML=r,o.classList.remove("hidden")):o.classList.add("hidden"),document.getElementById("tab-csv-add").onclick=()=>_a("add"),document.getElementById("tab-csv-update").onclick=()=>_a("update"),document.getElementById("tab-csv-delete").onclick=()=>_a("delete"),t.length>0?_a("add"):n.length>0?_a("update"):_a("delete"),document.getElementById("csv-confirm-modal").classList.remove("hidden")}function hr(){document.getElementById("csv-confirm-modal").classList.add("hidden");const e=document.getElementById("input-import-users-csv");e&&(e.value="");const t=document.getElementById("input-import-events-csv");t&&(t.value="")}function _a(e){["add","update","delete"].forEach(n=>{const a=document.getElementById(`tab-csv-${n}`);n===e?(a.classList.add("text-blue-600","border-blue-600"),a.classList.remove("text-gray-500","border-transparent")):(a.classList.remove("text-blue-600","border-blue-600"),a.classList.add("text-gray-500","border-transparent"))}),rp(e)}function rp(e){const t=document.getElementById("csv-confirm-content"),n=An[e];if(!n||n.length===0){t.innerHTML='<p class="text-gray-500 p-4">対象のデータはありません。</p>';return}let a="";if(An.type==="users"){const s=e==="add",r=e==="update";a+=`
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
        </div>`}else An.type==="events"&&(a+=`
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
        </div>`);t.innerHTML=a}function qd(e){const t=[];let n=[],a="",s=!1;for(let r=0;r<e.length;r++){const o=e[r];s?o==='"'?r+1<e.length&&e[r+1]==='"'?(a+='"',r++):s=!1:a+=o:o==='"'?s=!0:o===","?(n.push(a),a=""):o===`
`||o==="\r"?(n.push(a),t.push(n),n=[],a="",o==="\r"&&r+1<e.length&&e[r+1]===`
`&&r++):a+=o}return(a||n.length>0)&&(n.push(a),t.push(n)),t}function Wo(e){if(e==null)return"";const t=String(e);return t.includes(",")||t.includes('"')||t.includes(`
`)||t.includes("\r")?'"'+t.replace(/"/g,'""')+'"':t}async function op(){ae("メンバー情報をエクスポート中...");try{const{data:e}=await M.from("app_users").select("*").order("created_at",{ascending:!1}),{data:t}=await M.from("user_groups").select("*"),{data:n}=await M.from("groups").select("*"),{data:a}=await M.from("user_attributes").select("*"),s=new Map(n.map(g=>[g.id,g.name])),r=new Map(a.map(g=>[g.id,g.name])),o=new Map(t.map(g=>[g.user_email,g.group_id]));let d=window.adminDelegations;if(!d){const{data:g}=await M.from("master_data").select("*").eq("key","ATTENDANCE_DELEGATIONS").single();d=g&&g.data?g.data:{},window.adminDelegations=d}const l=[["メールアドレス","氏名","役割","所属グループ名","ユーザー属性名","配車利用可(1/0)","成績利用可(1/0)","出欠利用可(1/0)","シミュレータ利用可(1/0)","Info利用可(1/0)","Info編集可(1/0)","代行入力先(カンマ区切りメールアドレス)","代行専用(1/0)","初期パスワード","削除(1/0)"]];e.forEach(g=>{const y=g.role==="admin"?"管理者":g.role==="leader"?"リーダー":"一般ユーザー",h=o.get(g.email),f=h&&s.get(h)||"",p=g.attribute_id&&r.get(g.attribute_id)||"",b=d[g.email]?d[g.email].join(","):"",v=g.email.endsWith("@local.dummy");l.push([g.email,g.name||"",y,f,p,g.can_use_dispatch!==!1?"1":"0",g.can_use_dashboard!==!1?"1":"0",g.can_use_attendance!==!1?"1":"0",g.can_use_simulator!==!1?"1":"0",g.can_use_info!==!1?"1":"0",g.can_edit_info===!0||g.role==="admin"||g.role==="leader"&&g.can_edit_info!==!1?"1":"0",b,v?"1":"0","","0"])});const c=l.map(g=>g.map(Wo).join(",")).join(`
`),u=new Blob([new Uint8Array([239,187,191]),c],{type:"text/csv;charset=utf-8;"}),m=document.createElement("a");m.href=URL.createObjectURL(u),m.download=`members_${new Date().toISOString().split("T")[0]}.csv`,m.click()}catch(e){console.error(e),alert("エクスポートに失敗しました: "+e.message)}finally{Q()}}async function ip(e){const t=e.target.files[0];if(!t)return;ae("CSVファイルを解析中...");const n=new FileReader;n.onload=async a=>{try{const s=a.target.result,r=qd(s);if(r.length<2){alert("有効なデータがありません。"),Q();return}const o=r[0].map(S=>S.trim()),d=o.indexOf("メールアドレス"),i=o.indexOf("氏名"),l=o.indexOf("役割"),c=o.indexOf("所属グループ名"),u=o.indexOf("ユーザー属性名"),m=o.findIndex(S=>S.includes("配車")),g=o.findIndex(S=>S.includes("成績")),y=o.findIndex(S=>S.includes("出欠")),h=o.findIndex(S=>S.includes("シミュレータ")),f=o.findIndex(S=>(S.includes("Info")||S.includes("インフォ"))&&!S.includes("編集")),p=o.findIndex(S=>(S.includes("Info")||S.includes("インフォ"))&&S.includes("編集")),b=o.findIndex(S=>S.includes("代行入力先")),v=o.findIndex(S=>S.includes("代行専用")),E=o.findIndex(S=>S.includes("初期パスワード")),$=o.findIndex(S=>S.includes("削除"));if(d===-1||i===-1){alert("「メールアドレス」および「氏名」列は必須です。"),Q();return}const{data:B}=await M.from("app_users").select("*"),{data:k}=await M.from("user_groups").select("*"),{data:_}=await M.from("groups").select("*"),{data:x}=await M.from("user_attributes").select("*");let I=window.adminDelegations;if(!I){const{data:S}=await M.from("master_data").select("*").eq("key","ATTENDANCE_DELEGATIONS").single();I=S&&S.data?S.data:{},window.adminDelegations=I}const w=new Map(_.map(S=>[S.name,S.id])),C=new Map(x.map(S=>[S.name,S.id])),D=new Map(B.map(S=>[S.email,S])),N=new Map(k.map(S=>[S.user_email,S.group_id])),P=[],U=[],R=[];for(let S=1;S<r.length;S++){const T=r[S];if(T.length<2)continue;const A=(T[i]||"").trim();if(!A)continue;let H=(T[d]||"").trim();const O=v!==-1?T[v]==="1"||T[v]==="true"||T[v]==="代行専用":!1,q=H.endsWith("@local.dummy"),z=O||q;if(H)z&&!q&&(H.includes("@")?H=H.split("@")[0]+"@local.dummy":H=H+"@local.dummy");else if(z)H=`dummy_${Date.now()}_${S}@local.dummy`;else continue;H=Sr(H);const L=(T[l]||"").trim();let j="user";L==="管理者"||L==="admin"?j="admin":(L==="リーダー"||L==="leader")&&(j="leader");const W=c!==-1?(T[c]||"").trim():"",de=W&&w.get(W)||null,oe=u!==-1?(T[u]||"").trim():"",Z=oe&&C.get(oe)||null,X=m!==-1?!(T[m]==="0"||T[m]==="false"):!0,le=g!==-1?!(T[g]==="0"||T[g]==="false"):!0,ee=y!==-1?!(T[y]==="0"||T[y]==="false"):!0,Me=h!==-1?!(T[h]==="0"||T[h]==="false"):!0,Be=f!==-1?!(T[f]==="0"||T[f]==="false"):!0,vt=p!==-1?T[p]==="1"||T[p]==="true"||T[p]==="可":j==="admin"||j==="leader"&&!0,mt=$!==-1?T[$]==="1"||T[$]==="削除":!1;let ot=null;b!==-1&&(ot=(T[b]||"").split(",").map(ze=>ze.trim()).filter(Boolean));let wt="",it=null;if(!z){const Ge=E!==-1?(T[E]||"").trim():"";if(D.has(H))Ge.length>=6&&(it=Ge);else if(Ge.length>=6)wt=Ge;else{const ze="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";let se="pw-";for(let Y=0;Y<6;Y++)se+=ze.charAt(Math.floor(Math.random()*ze.length));wt=se}}const Ze={email:H,name:A,role:j,group_id:de,group_name:W,attribute_id:Z,attribute_name:oe,can_use_dispatch:X,can_use_dashboard:le,can_use_attendance:ee,can_use_simulator:Me,can_use_info:Be,can_edit_info:vt,delegations:ot,is_dummy:z,initial_password:it!==null?it:wt},De=D.get(H);if(De)if(mt)R.push(Ze);else{const Ge=N.get(H)!==de,ze=De.role!==j,se=De.name!==A,Y=De.attribute_id!==Z,Ie=De.can_use_dispatch!==!1!==X,Je=De.can_use_dashboard!==!1!==le,an=De.can_use_attendance!==!1!==ee,Ts=De.can_use_simulator!==!1!==Me,Ds=De.can_use_info!==!1!==Be,Ns=De.can_edit_info===!0!==vt;let Ja=!1;if(ot!==null){const Ms=I[H]||[],Rs=[...ot].sort().join(","),Ps=[...Ms].sort().join(",");Rs!==Ps&&(Ja=!0)}let Ya=!1;it!==null&&(Ya=!0),(Ge||ze||se||Y||Ie||Je||an||Ts||Ds||Ns||Ja||Ya)&&U.push(Ze)}else mt||(Ze.delegations===null&&(Ze.delegations=[]),P.push(Ze))}Q(),Hd("users",P,U,R,"メンバーCSVインポート確認")}catch(s){console.error(s),alert("CSVの解析に失敗しました: "+s.message),Q()}},n.readAsText(t)}async function dp(){An.type==="users"?await lp():An.type==="events"&&typeof window.executeEventsImport=="function"&&await window.executeEventsImport()}async function lp(){ae("インポートデータを保存中...");try{const{add:e,update:t,delete:n}=An;let a=window.adminDelegations;if(!a){const{data:i}=await M.from("master_data").select("*").eq("key","ATTENDANCE_DELEGATIONS").single();a=i&&i.data?i.data:{},window.adminDelegations=a}if(n.length>0){const i=n.map(c=>c.email),{error:l}=await M.from("app_users").delete().in("email",i);if(l)throw l;i.forEach(c=>{delete window.adminDelegations[c]}),Object.keys(window.adminDelegations).forEach(c=>{window.adminDelegations[c]=(window.adminDelegations[c]||[]).filter(u=>!i.includes(u))}),await _e("IMPORT_USERS_DELETE",`${n.length}件のユーザーをインポートで削除しました`)}if(e.length>0){const i=[];for(let m of e)if(!m.is_dummy)try{const g=window.supabase.createClient(Ha,fr,{auth:{persistSession:!1,autoRefreshToken:!1}}),{error:y}=await g.auth.signUp({email:m.email,password:m.initial_password});if(y)throw new Error(`Auth作成失敗: ${y.message}`)}catch(g){console.error(`Sign up error for ${m.email}:`,g),i.push(`${m.email}: ${g.message}`)}if(i.length>0&&!confirm(`一部のアカウント払い出し（Auth）に失敗しました。データベース登録を続行しますか？

エラー内容:
${i.join(`
`)}`))throw new Error("インポート処理を中断しました。");const l=e.map(m=>({email:m.email,name:m.name,role:m.role,attribute_id:m.attribute_id,can_use_dispatch:m.can_use_dispatch,can_use_dashboard:m.can_use_dashboard,can_use_attendance:m.can_use_attendance,can_use_simulator:m.can_use_simulator,can_use_info:m.can_use_info,can_edit_info:m.can_edit_info}));let{error:c}=await M.from("app_users").insert(l);if(c&&c.message&&c.message.includes("can_edit_info")){const m=l.map(y=>{const h={...y};return delete h.can_edit_info,h});c=(await M.from("app_users").insert(m)).error}if(c)throw c;const u=e.filter(m=>m.group_id).map(m=>({user_email:m.email,group_id:m.group_id}));if(u.length>0){const{error:m}=await M.from("user_groups").insert(u);if(m)throw m}e.forEach(m=>{m.delegations&&(window.adminDelegations[m.email]=m.delegations)}),await _e("IMPORT_USERS_ADD",`${e.length}件のユーザーをインポートで追加しました`)}if(t.length>0){const i=[];for(let l of t){if(l.initial_password)try{const{error:g}=await M.rpc("admin_update_user_password",{user_email:l.email,new_password:l.initial_password});if(g)throw g;await _e("ADMIN_CHANGE_PASSWORD",`ユーザー「${l.email}」のパスワードをインポートで変更しました`)}catch(g){console.error(`Failed to update password for ${l.email}:`,g),i.push(`${l.email}: ${g.message}`)}const c={name:l.name,role:l.role,attribute_id:l.attribute_id,can_use_dispatch:l.can_use_dispatch,can_use_dashboard:l.can_use_dashboard,can_use_attendance:l.can_use_attendance,can_use_simulator:l.can_use_simulator,can_use_info:l.can_use_info,can_edit_info:l.can_edit_info};let{error:u}=await M.from("app_users").update(c).eq("email",l.email);if(u&&u.message&&u.message.includes("can_edit_info")){const g={...c};delete g.can_edit_info,u=(await M.from("app_users").update(g).eq("email",l.email)).error}if(u)throw u;const{data:m}=await M.from("user_groups").select("*").eq("user_email",l.email);if(l.group_id)if(m&&m.length>0){const{error:g}=await M.from("user_groups").update({group_id:l.group_id}).eq("user_email",l.email);if(g)throw g}else{const{error:g}=await M.from("user_groups").insert([{user_email:l.email,group_id:l.group_id}]);if(g)throw g}else if(m&&m.length>0){const{error:g}=await M.from("user_groups").delete().eq("user_email",l.email);if(g)throw g}l.delegations!==null&&(window.adminDelegations[l.email]=l.delegations)}i.length>0&&alert(`一部のパスワード更新に失敗しました。詳細は開発者コンソールを確認してください。

失敗したユーザー:
${i.join(`
`)}`),await _e("IMPORT_USERS_UPDATE",`${t.length}件のユーザーをインポートで更新しました`)}const{error:s}=await M.from("master_data").upsert({key:"ATTENDANCE_DELEGATIONS",data:window.adminDelegations});if(s)throw s;let r="インポートが完了しました。";const o=e.filter(i=>!i.is_dummy),d=t.filter(i=>i.initial_password);(o.length>0||d.length>0)&&(r+=`

【アカウントのログイン情報・変更内容】`,o.length>0&&(r+=`
[新規アカウントの仮パスワード]`,o.forEach(i=>{r+=`
氏名: ${i.name}
ログインID: ${ga(i.email)}
仮パスワード: ${i.initial_password}
------------------------`})),d.length>0&&(r+=`
[更新アカウントの新パスワード]`,d.forEach(i=>{r+=`
氏名: ${i.name}
ログインID: ${ga(i.email)}
新パスワード: ${i.initial_password}
------------------------`})),r+=`

※上記情報をコピーし、対象のユーザーへお伝えください。`),alert(r),hr(),await Ae()}catch(e){console.error(e),alert("保存に失敗しました: "+e.message)}finally{Q()}}window.showCSVConfirmModal=Hd;window.closeCSVConfirmModal=hr;window.parseCSV=qd;window.escapeCSV=Wo;function cp(){const n=[["メールアドレス","氏名","役割","所属グループ名","ユーザー属性名","配車利用可(1/0)","成績利用可(1/0)","出欠利用可(1/0)","代行入力先(カンマ区切りメールアドレス)","代行専用(1/0)","初期パスワード","削除(1/0)"],["sample_parent@example.com","山田 太郎","一般ユーザー","選手・保護者","A軍","1","1","1","sample_child1@example.com,sample_child2@example.com","0","tempPw123","0"],["sample_child1@example.com","山田 一郎","一般ユーザー","選手・保護者","A軍","1","0","1","","0","tempPw123","0"],["sample_child2@example.com","山田 二郎","一般ユーザー","選手・保護者","A軍","1","0","1","","0","tempPw123","0"],["","代行専用の子ども","一般ユーザー","選手・保護者","A軍","0","0","1","","1","","0"]].map(r=>r.map(Wo).join(",")).join(`
`),a=new Blob([new Uint8Array([239,187,191]),n],{type:"text/csv;charset=utf-8;"}),s=document.createElement("a");s.href=URL.createObjectURL(a),s.download="members_sample.csv",s.click()}const up=Object.freeze(Object.defineProperty({__proto__:null,get csvImportState(){return An},get currentUser(){return re},get currentUserRole(){return lt},forceHideLoading:Bt,goToUsersAdmin:Md,hideLoading:Q,logAction:_e,openChangePasswordModal:jo,showLoading:ae,supabaseClient:M,switchAuthScreen:fe,withLoading:Xe},Symbol.toStringTag,{value:"Module"}));
