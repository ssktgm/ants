(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();let Fn=new Date,zt=[],St=[],xt=[],Or=[],js=[],tn=[],Xe=[],Bn=[],$n=[],mo=!1,pr=[],An=[],Le=[];window.att_multiSelectMode=!1;window.att_selectedDates=new Set;window.att_selectedCategories=new Set;window.att_selectedGroups=new Set;function ka(e){let t=e.target_group_ids||[];if(t.length===0&&e.target_group_id&&(t=[e.target_group_id]),t.length===0)return{ids:[],name:"全体",color:"#e5e7eb"};const n=St.filter(a=>t.includes(a.id));return n.length===0?{ids:[],name:"全体",color:"#e5e7eb"}:{ids:t,name:n.map(a=>a.name).join(", "),color:n[0].color||"#e5e7eb",groups:n}}function zo(e){return e.ids.length===0?'<span class="text-xs border border-gray-300 text-gray-800 px-2 py-0.5 rounded shadow-sm" style="background-color: #e5e7eb">全体</span>':e.groups.map(t=>`<span class="text-xs border border-gray-300 text-gray-800 px-2 py-0.5 rounded shadow-sm" style="background-color: ${t.color||"#e5e7eb"}">${t.name}</span>`).join(" ")}function Jo(e){if(!e)return"-";try{const t=new Date(e);if(isNaN(t.getTime()))return"-";const n=t.getMonth()+1,a=t.getDate(),s=String(t.getHours()).padStart(2,"0"),r=String(t.getMinutes()).padStart(2,"0");return`${n}/${a} ${s}:${r}`}catch{return"-"}}async function gr(){try{mo||(Zi(),mo=!0),await ea(),kt(),ed(),td()}catch(e){console.error("Attendance App Init Error:",e),typeof yt=="function"&&yt()}}function Zi(){var n,a,s,r,o,i,d,l,u,c,m,g,b,h,f,p,y,v,_,k,S,I,w,x,E;const e=document.getElementById("btn-logout-att");if(e&&!document.getElementById("btn-change-password-att")){const $=document.createElement("button");$.id="btn-change-password-att",$.className="text-xs md:text-sm bg-gray-500 hover:bg-gray-600 text-white px-2 py-1 md:px-3 md:py-1 rounded shadow mr-2 font-bold",$.textContent="パスワード変更",$.onclick=()=>ro(),e.parentNode.insertBefore($,e)}(n=document.getElementById("tab-calendar"))==null||n.addEventListener("click",()=>po("calendar")),(a=document.getElementById("tab-list"))==null||a.addEventListener("click",()=>{po("list"),wn()}),(s=document.getElementById("cal-prev-month"))==null||s.addEventListener("click",()=>{Fn.setMonth(Fn.getMonth()-1),kt()}),(r=document.getElementById("cal-next-month"))==null||r.addEventListener("click",()=>{Fn.setMonth(Fn.getMonth()+1),kt()}),(o=document.getElementById("cal-today"))==null||o.addEventListener("click",()=>{Fn=new Date,kt()}),(i=document.getElementById("btn-add-event"))==null||i.addEventListener("click",()=>Xa()),(d=document.getElementById("btn-export-events"))==null||d.addEventListener("click",xd),(l=document.getElementById("btn-import-events"))==null||l.addEventListener("click",()=>document.getElementById("input-import-events-csv").click()),(u=document.getElementById("btn-import-ics-events"))==null||u.addEventListener("click",()=>document.getElementById("input-import-events-ics").click()),(c=document.getElementById("btn-download-events-sample"))==null||c.addEventListener("click",Ed),(m=document.getElementById("input-import-events-csv"))==null||m.addEventListener("change",vd),(g=document.getElementById("input-import-events-ics"))==null||g.addEventListener("change",$d),(b=document.getElementById("btn-close-ics-modal-x"))==null||b.addEventListener("click",fr),(h=document.getElementById("btn-close-ics-modal"))==null||h.addEventListener("click",fr),(f=document.getElementById("btn-execute-ics-import"))==null||f.addEventListener("click",Sd),(p=document.getElementById("ics-import-list"))==null||p.addEventListener("change",$=>{if($.target&&$.target.classList.contains("ics-row-location-select")){const D=$.target,O=D.closest(".ics-row").querySelector(".ics-row-location");D.value&&D.value!=="custom"?O.value=D.value:D.value==="custom"&&(O.value="",O.focus())}});const t=document.getElementById("btn-group-manage");t&&(t.style.display="none"),(y=document.getElementById("btn-toggle-multiselect"))==null||y.addEventListener("click",function(){window.att_multiSelectMode=!window.att_multiSelectMode,window.att_multiSelectMode||window.att_selectedDates.clear(),this.classList.toggle("bg-blue-600",window.att_multiSelectMode),this.classList.toggle("text-white",window.att_multiSelectMode),this.classList.toggle("bg-blue-50",!window.att_multiSelectMode),this.classList.toggle("text-blue-600",!window.att_multiSelectMode),kt(),window.att_updateMultiselectBar()}),(v=document.getElementById("btn-cal-filter"))==null||v.addEventListener("click",go),(_=document.getElementById("btn-cal-filter-clear"))==null||_.addEventListener("click",tr),(k=document.getElementById("btn-list-filter"))==null||k.addEventListener("click",go),(S=document.getElementById("btn-list-filter-clear"))==null||S.addEventListener("click",tr),(I=document.getElementById("btn-close-filter-modal-x"))==null||I.addEventListener("click",_s),(w=document.getElementById("btn-close-filter-modal"))==null||w.addEventListener("click",_s),(x=document.getElementById("btn-apply-filter"))==null||x.addEventListener("click",nd),(E=document.getElementById("btn-filter-clear"))==null||E.addEventListener("click",tr)}function po(e){const t=document.getElementById("tab-calendar"),n=document.getElementById("tab-list");e==="calendar"?(document.getElementById("calendar-container").classList.remove("hidden"),document.getElementById("list-container").classList.add("hidden"),t.classList.replace("bg-white","bg-green-600"),t.classList.replace("text-green-600","text-white"),n.classList.replace("bg-green-600","bg-white"),n.classList.replace("text-white","text-green-600")):(document.getElementById("calendar-container").classList.add("hidden"),document.getElementById("list-container").classList.remove("hidden"),n.classList.replace("bg-white","bg-green-600"),n.classList.replace("text-green-600","text-white"),t.classList.replace("bg-green-600","bg-white"),t.classList.replace("text-white","text-green-600"))}async function ea(){K("イベント・出欠データ読み込み中...");try{const{data:e}=await C.from("groups").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});e&&(St=e);const{data:t}=await C.from("event_categories").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});t&&t.length>0?xt=t:xt=[{id:"1",name:"練習"},{id:"2",name:"試合"},{id:"3",name:"イベント"}];const n=new Date,a=new Date(n.getFullYear(),n.getMonth()-6,1),s=new Date(n.getFullYear(),n.getMonth()+7,1),{data:r}=await C.from("events").select("*").gte("start_time",a.toISOString()).lt("start_time",s.toISOString()).order("start_time");r&&(zt=r);const{data:o}=await C.from("app_users").select("email, name, attribute_id, can_use_attendance");o&&(Bn=o);const{data:i}=await C.from("user_attributes").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});i&&($n=i);try{const{data:u}=await C.from("event_locations").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});u&&(An=u)}catch(u){console.warn("event_locations table might not exist yet:",u),An=[]}const{data:d}=await C.from("user_groups").select("*");d&&(tn=d,X&&(Or=d.filter(u=>u.user_email===X.email)));let l=[];if(zt&&zt.length>0){const u=zt.map(m=>m.id),{data:c}=await C.from("attendances").select("*").in("event_id",u);c&&(l=c)}Xe=l,X&&(js=l.filter(u=>u.user_email===X.email));try{const{data:u}=await C.from("master_data").select("data").eq("key","ATTENDANCE_DELEGATIONS").single();u&&u.data&&X&&(pr=u.data[X.email]||[])}catch{pr=[]}}catch(e){console.error("Attendance DB Error:",e)}finally{typeof yt=="function"?yt():Y()}}function ed(){const e=document.getElementById("filter-group");e&&(e.innerHTML='<option value="">すべてのグループ</option>'+St.map(t=>`<option value="${t.id}">${t.name}</option>`).join(""))}function td(){const e=document.getElementById("filter-category");if(!e)return;const t=e.value;e.innerHTML='<option value="">すべてのカテゴリ</option>'+xt.map(n=>`<option value="${n.name}">${n.name}</option>`).join(""),xt.some(n=>n.name===t)&&(e.value=t)}function go(){const e=document.getElementById("filter-modal-content");if(!e)return;let t="";t+='<div class="mb-5">',t+='<h4 class="text-xs font-bold text-gray-400 tracking-wider uppercase mb-2">カテゴリ（複数選択）</h4>',xt.length===0?t+='<p class="text-xs text-gray-400">カテゴリが登録されていません</p>':(t+='<div class="grid grid-cols-2 gap-2">',xt.forEach(a=>{const s=window.att_selectedCategories.has(a.name)?"checked":"";t+=`
                <label class="flex items-center space-x-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50 p-1.5 rounded transition">
                    <input type="checkbox" class="filter-cat-checkbox w-4 h-4 rounded text-green-600 focus:ring-green-500 border-gray-300" value="${a.name}" ${s}>
                    <span class="select-none">${a.name}</span>
                </label>
            `}),t+="</div>"),t+="</div>",t+='<div class="mb-2">',t+='<h4 class="text-xs font-bold text-gray-400 tracking-wider uppercase mb-2">対象グループ（複数選択）</h4>',t+='<div class="grid grid-cols-2 gap-2">';const n=window.att_selectedGroups.has("all")?"checked":"";t+=`
        <label class="flex items-center space-x-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50 p-1.5 rounded transition font-medium">
            <input type="checkbox" class="filter-group-checkbox w-4 h-4 rounded text-green-600 focus:ring-green-500 border-gray-300" value="all" ${n}>
            <span class="select-none font-semibold text-gray-900">全体（全員対象）</span>
        </label>
    `,St.length>0&&St.forEach(a=>{const s=window.att_selectedGroups.has(a.id)?"checked":"";t+=`
                <label class="flex items-center space-x-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50 p-1.5 rounded transition">
                    <input type="checkbox" class="filter-group-checkbox w-4 h-4 rounded text-green-600 focus:ring-green-500 border-gray-300" value="${a.id}" ${s}>
                    <span class="select-none">${a.name}</span>
                </label>
            `}),t+="</div>",t+="</div>",e.innerHTML=t,document.getElementById("filter-modal").classList.remove("hidden")}function _s(){document.getElementById("filter-modal").classList.add("hidden")}function nd(){const e=document.querySelectorAll(".filter-cat-checkbox"),t=document.querySelectorAll(".filter-group-checkbox");window.att_selectedCategories.clear(),e.forEach(n=>{n.checked&&window.att_selectedCategories.add(n.value)}),window.att_selectedGroups.clear(),t.forEach(n=>{n.checked&&window.att_selectedGroups.add(n.value)}),Yo(),kt(),wn(),_s()}function tr(){window.att_selectedCategories.clear(),window.att_selectedGroups.clear(),Yo(),kt(),wn(),_s()}function Yo(){const e=window.att_selectedCategories.size+window.att_selectedGroups.size,t=document.getElementById("cal-filter-badge"),n=document.getElementById("btn-cal-filter-clear"),a=document.getElementById("btn-cal-filter"),s=document.getElementById("list-filter-badge"),r=document.getElementById("btn-list-filter-clear"),o=document.getElementById("btn-list-filter");e>0?(t&&(t.textContent=e,t.classList.remove("hidden")),n&&n.classList.remove("hidden"),a&&(a.classList.remove("bg-[#e6e5dd]","hover:bg-[#dcdad2]","text-slate-800"),a.classList.add("bg-green-100","hover:bg-green-200","text-green-800","border-green-300")),s&&(s.textContent=e,s.classList.remove("hidden")),r&&r.classList.remove("hidden"),o&&(o.classList.remove("bg-gray-100","hover:bg-gray-200","text-gray-800"),o.classList.add("bg-green-100","hover:bg-green-200","text-green-800","border-green-300"))):(t&&t.classList.add("hidden"),n&&n.classList.add("hidden"),a&&(a.classList.remove("bg-green-100","hover:bg-green-200","text-green-800","border-green-300"),a.classList.add("bg-[#e6e5dd]","hover:bg-[#dcdad2]","text-slate-800")),s&&s.classList.add("hidden"),r&&r.classList.add("hidden"),o&&(o.classList.remove("bg-green-100","hover:bg-green-200","text-green-800","border-green-300"),o.classList.add("bg-gray-100","hover:bg-gray-200","text-gray-800")))}function Ko(){return zt.filter(e=>{if(window.att_selectedCategories&&window.att_selectedCategories.size>0&&!window.att_selectedCategories.has(e.category))return!1;if(window.att_selectedGroups&&window.att_selectedGroups.size>0){const t=ka(e);if(t.ids.length===0){if(!window.att_selectedGroups.has("all"))return!1}else if(!t.ids.some(a=>window.att_selectedGroups.has(a)))return!1}return!0})}function kt(){const e=Fn.getFullYear(),t=Fn.getMonth();document.getElementById("cal-current-month").textContent=`${e}年${t+1}月`;const n=document.getElementById("calendar-grid");n&&n.classList.remove("gap-1","gap-px","gap-2","p-1","p-2","p-4"),Array.from(n.children).forEach((i,d)=>{d>=7&&n.removeChild(i)});const s=new Date(e,t,1).getDay(),r=new Date(e,t,1-s),o=new Date;for(let i=0;i<42;i++){const d=new Date(r);d.setDate(r.getDate()+i);const l=d.getFullYear(),u=d.getMonth(),c=d.getDate(),m=u===t,g=`${l}-${String(u+1).padStart(2,"0")}-${String(c).padStart(2,"0")}`,b=window.att_multiSelectMode&&window.att_selectedDates.has(g),h=d.getDay(),f=yd(d),p=l===o.getFullYear()&&u===o.getMonth()&&c===o.getDate(),y=document.createElement("div");let v="border-r border-b min-h-[100px] flex flex-col p-0 cursor-pointer";m?f||h===0?v+=" bg-sunday-hatch":h===6?v+=" bg-saturday-hatch":v+=" bg-white":v+=" bg-gray-50 opacity-60",b&&(v="border-2 border-blue-500 min-h-[100px] flex flex-col p-0 bg-blue-50/70 cursor-pointer z-10"),p&&!window.att_multiSelectMode&&(v+=" today-cell-border"),y.className=v,y.onclick=()=>{window.att_multiSelectMode?(window.att_selectedDates.has(g)?window.att_selectedDates.delete(g):window.att_selectedDates.add(g),kt(),window.att_updateMultiselectBar()):Xa(g)};const _=document.createElement("div");let k="text-gray-700";m&&(f||h===0?k="text-red-600 font-bold":h===6&&(k="text-blue-600 font-bold")),_.className=`text-right text-[11px] ${k} mb-0 pr-1 pt-1 leading-none`,_.textContent=c,y.appendChild(_);const S=document.createElement("div");S.className="flex-1 overflow-hidden flex flex-col gap-0";const w=Ko().filter($=>$.start_time&&$.start_time.startsWith(g)),x=w.slice(0,5),E=w.length>5;if(x.forEach($=>{const D=document.createElement("div"),O=js.find(B=>B.event_id===$.id);let M="",N="text-gray-800";if($.requires_attendance){const B=O?O.status:"未入力";B==="出席"?(M='<span class="inline-block text-[9px] font-bold text-white bg-blue-600 rounded px-0.5 mr-0.5 leading-none shrink-0 align-middle">出</span>',N="text-blue-700 font-bold"):B==="欠席"?(M='<span class="inline-block text-[9px] font-bold text-white bg-gray-400 rounded px-0.5 mr-0.5 leading-none shrink-0 align-middle">欠</span>',N="text-gray-800 opacity-70"):B==="保留"||B==="未定"?(M='<span class="inline-block text-[9px] font-bold text-white bg-amber-500 rounded px-0.5 mr-0.5 leading-none shrink-0 align-middle">保</span>',N="text-gray-800"):(M='<span class="inline-block text-[9px] font-bold text-white bg-red-500 rounded px-0.5 mr-0.5 leading-none shrink-0 align-middle">未</span>',N="text-red-600 font-bold")}const F=xt.find(B=>B.name===$.category),T=(F==null?void 0:F.color)||"#bfdbfe",L=($.title||"").replace(/[\r\n]+/g," ");D.className=`text-[10px] rounded px-0.5 py-px truncate whitespace-nowrap overflow-hidden text-ellipsis w-full text-left cursor-pointer hover:opacity-80 leading-tight mb-0.5 ${N}`,D.style.backgroundColor=T,D.innerHTML=`${M}${L}`,D.title=$.title,D.onclick=B=>{B.stopPropagation(),window.att_openEventDetail($.id)},S.appendChild(D)}),E){const $=document.createElement("div");$.className="text-[10px] text-gray-500 text-center mt-[1px] cursor-pointer hover:underline",$.textContent=`他 ${w.length-5} 件`,$.onclick=D=>{D.stopPropagation(),alert(`${g} の予定が多すぎます。リストビューで確認してください。`)},S.appendChild($)}y.appendChild(S),n.appendChild(y)}}const Fr=["日","月","火","水","木","金","土"];function ad(e){const t=new Date(e);if(isNaN(t.getTime()))return e;const n=t.getDate(),a=Fr[t.getDay()];return`${n}日(${a})`}function sd(e,t,n){const a=new Date(e);if(isNaN(a.getTime()))return"日時未定";const s=a.getMonth()+1,r=a.getDate(),o=Fr[a.getDay()],i=`${s}/${r}(${o})`;if(n)return`${i} 終日`;const d=e.substring(11,16);let l="";if(t){const u=new Date(t);isNaN(u.getTime())||(l=` - ${t.substring(11,16)}`)}return`${i}${d}${l}`}function rd(e){if(!e)return"";const t=new Date(e);if(isNaN(t.getTime()))return"";const n=t.getFullYear(),a=t.getMonth()+1,s=t.getDate(),r=String(t.getHours()).padStart(2,"0"),o=String(t.getMinutes()).padStart(2,"0");return`${n}/${a}/${s} ${r}:${o}`}function wn(){const e=Ko(),t=document.getElementById("event-list-content");if(e.length===0){t.innerHTML='<p class="text-gray-500 p-4">表示するイベントがありません。</p>';return}const n=[...e].sort((i,d)=>i.start_time?d.start_time?i.start_time.localeCompare(d.start_time):-1:1),a={};n.forEach(i=>{const d=i.start_time?i.start_time.split("T")[0]:"未定";a[d]||(a[d]=[]),a[d].push(i)});const s=new Date,r=`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`;let o="";Object.keys(a).forEach(i=>{const d=a[i];let l="日時未定",u="";i!=="未定"&&(l=ad(i),i===r&&(u=`<span class="ml-2 bg-green-600 text-white text-xs px-2.5 py-0.5 rounded-full font-bold shadow-sm">${new Date(i).getDate()}日(今日)</span>`)),o+=`
        <div class="space-y-2 mb-4">
            <div class="flex items-center text-sm font-bold text-gray-700 border-b border-gray-200 pb-1 px-1">
                <span>${l}</span>
                ${u}
            </div>
        `,d.forEach(c=>{const m=ka(c);m.name,m.color;const g=xt.find(S=>S.name===c.category),b=(g==null?void 0:g.color)||"#bfdbfe",h=js.find(S=>S.event_id===c.id);let f=h&&h.status?h.status:"未回答";f==="未定"&&(f="保留");const p=sd(c.start_time,c.end_time,c.is_all_day);let y="不明";if(c.created_by){const S=Bn.find(I=>I.email===c.created_by);y=S&&S.name||c.created_by.split("@")[0]}const v=rd(c.created_at),_=c.created_by?`
                <div class="flex items-center text-gray-400 text-[10px] mt-1 space-x-1">
                    <span class="w-4 h-4 rounded-full bg-green-50 flex items-center justify-center text-[10px] text-green-700 font-bold">👤</span>
                    <span>${y} ${v}</span>
                </div>
            `:"";let k="";if(c.requires_attendance){const S=c.attendance_deadline?new Date>new Date(c.attendance_deadline):!1;let I="bg-gray-100 text-gray-600",w="";if(S)w="回答期限切れ",I="bg-gray-200 text-gray-500";else if(c.attendance_deadline){const $=new Date(c.attendance_deadline),D=$.getMonth()+1,O=$.getDate(),M=String($.getHours()).padStart(2,"0"),N=String($.getMinutes()).padStart(2,"0");w=`回答期限: ${D}/${O} ${M}:${N}`}const x=w?`<span class="text-[10px] px-1.5 py-0.5 rounded ${I} font-semibold">${w}</span>`:"";let E="";f==="出席"?E='<div class="flex items-center justify-center w-5 h-5 bg-green-600 text-white rounded-full text-[10px] font-bold shadow-sm" title="出席">O</div>':f==="欠席"?E='<div class="flex items-center justify-center w-5 h-5 bg-black text-white rounded text-[10px] font-bold shadow-sm" title="欠席">X</div>':f==="保留"?E='<div class="flex items-center justify-center w-5 h-5 bg-yellow-600 text-white rounded-full text-[10px] font-bold shadow-sm" title="保留">-</div>':E='<div class="flex items-center justify-center w-5 h-5 bg-red-600 text-white rounded-full text-[10px] font-bold shadow-sm animate-pulse" title="未回答">?</div>',k=`
                    <div class="flex items-center space-x-2 shrink-0">
                        ${x}
                        ${E}
                    </div>
                `}o+=`
            <div class="p-2 px-3 border border-gray-200/60 rounded-lg hover:shadow-md transition bg-white flex flex-col justify-between cursor-pointer relative shadow-sm" onclick="window.att_openEventDetail('${c.id}')">
                
                <!-- カード上部（タイトルと右上バッジ） -->
                <div class="flex justify-between items-start mb-1 gap-2">
                    <h3 class="font-bold text-sm md:text-base text-gray-800 flex items-center pr-2">
                        <span class="mr-1 text-base">📅</span>
                        <span>${c.title}</span>
                    </h3>
                    ${k}
                </div>

                <!-- カード中部（カテゴリと詳細） -->
                <div class="flex flex-wrap items-center gap-2 text-[11px] md:text-xs text-gray-600">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold" style="background-color: ${b}; color: #1f2937">${c.category||"イベント"}</span>
                    ${zo(m)}
                    <span class="flex items-center space-x-1">
                        <span>🕒</span>
                        <span>${p}</span>
                    </span>
                    <span class="flex items-center space-x-0.5">
                        <span>📍</span>
                        <span>${Xo(c.location)}</span>
                    </span>
                </div>

                <!-- カード下部（登録者と詳細矢印） -->
                <div class="flex justify-between items-end mt-1">
                    ${_}
                    <!-- 詳細矢印 (緑の右向き) -->
                    <div class="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center hover:bg-green-100 transition absolute right-2 bottom-2">
                        <span class="text-green-700 text-[10px] font-bold leading-none">&#10095;</span>
                    </div>
                </div>

            </div>
            `}),o+="</div>"}),t.innerHTML=o}function Xa(e="",t=null,n=!1,a=null){let s="";t&&(s=t.title.replace(/"/g,"&quot;"),n||(s+=" (コピー)"));const r=!t&&!n;a&&a.length>0?Le=[...a]:t?Le=[t.start_time.split("T")[0]]:e?Le=[e]:Le=[new Date().toISOString().split("T")[0]],window.att_modalSelectedDates=Le,window.att_isEditingModal=n;const o=t&&t.start_time&&!t.is_all_day?t.start_time.split("T")[1].substring(0,5):r?"12:30":"",i=t&&t.end_time&&!t.is_all_day?t.end_time.split("T")[1].substring(0,5):r?"17:00":"",d=t?t.is_all_day:!1,l=t?t.category:"",u=t?(t.location||"").replace(/"/g,"&quot;"):"",c=t?(t.description||"").replace(/</g,"&lt;").replace(/>/g,"&gt;"):"",m=t?t.requires_attendance:!0,g=t?t.require_detailed_attendance:!1,b=o?o.split(":")[0]:"",h=o?o.split(":")[1]:"",f=i?i.split(":")[0]:"",p=i?i.split(":")[1]:"",y=!u||!An.some(A=>(A.url?`${A.name} ${A.url}`:A.name)===u);let v="",_="";if(u){const A=u.match(/(https?:\/\/[^\s\<\>\"]+)/);A?(_=A[0],v=u.replace(_,"").trim()):v=u}const k=!!(t&&t.attendance_deadline&&t.attendance_deadline!==bn(t.start_time.split("T")[0])),S=bn(Le[0])?bn(Le[0]).split("T")[0]:"",I=t&&t.attendance_deadline?t.attendance_deadline.split("T")[0]:S,w=t&&t.attendance_deadline?t.attendance_deadline.split("T")[1].substring(0,5):"12:00",x=w?w.split(":")[0]:"12",E=w?w.split(":")[1]:"00",$=A=>'<option value="">--</option>'+Array.from({length:24},(H,G)=>String(G).padStart(2,"0")).map(H=>`<option value="${H}" ${H===A?"selected":""}>${H}</option>`).join(""),D=A=>'<option value="">--</option>'+Array.from({length:60},(H,G)=>String(G).padStart(2,"0")).map(H=>`<option value="${H}" ${H===A?"selected":""}>${H}</option>`).join(""),O=t?t.target_group_ids&&t.target_group_ids.length>0?t.target_group_ids:t.target_group_id?[t.target_group_id]:[]:[],M=n?"イベントを編集":t?"イベントを複製":"新規イベント登録",N=`
        <div class="border p-2 rounded max-h-32 overflow-y-auto space-y-1 bg-white">
            <label class="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" id="ev-group-all" value="all" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500" ${O.length===0?"checked":""}>
                <span class="text-xs font-medium">全体</span>
            </label>
            ${St.map(A=>`
                <label class="flex items-center space-x-2 cursor-pointer">
                    <input type="checkbox" name="ev-group-cb" value="${A.id}" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500" ${O.includes(A.id)?"checked":""}>
                    <span class="text-xs">${A.name}</span>
                </label>
            `).join("")}
        </div>
    `;let F="";n?F=`
            <div>
                <label class="text-xs font-bold text-gray-600">日付*</label>
                <div id="ev-dates-container" class="mt-1">
                    <input type="date" value="${Le[0]}" class="w-full border p-1.5 rounded text-xs px-1" onchange="window.att_onSingleDateChange(this.value)">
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
            <h3 class="text-lg font-bold mb-3 shrink-0">${M}</h3>
            <div class="space-y-3 overflow-y-auto pr-1 flex-1">
                <div>
                    <label class="text-xs font-bold text-gray-600">イベント名*</label>
                    <input type="text" id="ev-title" value="${s}" placeholder="イベント名" class="w-full border p-1.5 rounded text-xs">
                </div>
                
                <!-- Date input block -->
                ${F}
                
                <!-- Time and AllDay Row -->
                <div class="flex space-x-4 items-end">
                    <div id="ev-time-container" class="flex-1 ${d?"opacity-50":""}">
                        <label class="text-xs font-bold text-gray-600">開始時間</label>
                        <div class="flex items-center space-x-1 mt-1">
                            <select id="ev-time-h" class="w-full border py-1.5 px-1.5 rounded text-xs bg-white" ${d?"disabled":""}>${$(b)}</select>
                            <span class="font-bold text-gray-500">:</span>
                            <select id="ev-time-m" class="w-full border py-1.5 px-1.5 rounded text-xs bg-white" ${d?"disabled":""}>${D(h)}</select>
                        </div>
                    </div>
                    <div id="ev-end-time-container" class="flex-1 ${d?"opacity-50":""}">
                        <label class="text-xs font-bold text-gray-600">終了時間</label>
                        <div class="flex items-center space-x-1 mt-1">
                            <select id="ev-end-time-h" class="w-full border py-1.5 px-1.5 rounded text-xs bg-white" ${d?"disabled":""}>${$(f)}</select>
                            <span class="font-bold text-gray-500">:</span>
                            <select id="ev-end-time-m" class="w-full border py-1.5 px-1.5 rounded text-xs bg-white" ${d?"disabled":""}>${D(p)}</select>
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
                            <option value="simple" ${m&&!g?"selected":""}>簡易</option>
                            <option value="detailed" ${m&&g?"selected":""}>詳細 (車・同伴者)</option>
                        </select>
                    </div>
                    
                    <div class="w-1/2" id="ev-deadline-container" style="display: ${m?"block":"none"}">
                        <div class="flex items-center justify-between mb-0.5">
                            <label class="text-xs font-bold text-gray-600">回答期限</label>
                            <div class="flex items-center space-x-1">
                                <input type="checkbox" id="ev-deadline-custom-cb" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5 cursor-pointer" ${k?"checked":""} onchange="window.att_toggleDeadlineCustom(this.checked)">
                                <label for="ev-deadline-custom-cb" class="text-[11px] font-bold text-gray-500 cursor-pointer select-none">個別指定</label>
                            </div>
                        </div>
                        
                        <!-- Custom Deadline Inputs -->
                        <div id="ev-deadline-custom-inputs" class="flex items-center space-x-0.5 ${k?"":"hidden"}">
                            <input type="date" id="ev-deadline-date" value="${I}" class="w-[50%] border p-1.5 rounded text-xs px-1" onchange="this.blur()">
                            <select id="ev-deadline-time-h" class="w-[25%] border py-1.5 px-1 rounded text-xs bg-white">${$(x)}</select>
                            <span class="font-bold text-gray-500">:</span>
                            <select id="ev-deadline-time-m" class="w-[25%] border py-1.5 px-1 rounded text-xs bg-white">${D(E)}</select>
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
                            ${xt.map(A=>`<option value="${A.name}" ${A.name===l?"selected":""}>${A.name}</option>`).join("")}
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
                        ${An.map(A=>{const H=A.url?`${A.name} ${A.url}`:A.name;return`<option value="${H}" ${u===H?"selected":""}>${A.name}${A.url?" (URLあり)":""}</option>`}).join("")}
                    </select>
                    
                    <!-- Direct Input & Inline Master Register container -->
                    <div id="ev-location-custom-container" class="border p-2.5 rounded bg-gray-50 space-y-2 mt-1 ${y?"":"hidden"}">
                        <div class="flex space-x-2">
                            <div class="flex-1">
                                <label class="text-[10px] font-bold text-gray-500">場所名</label>
                                <input type="text" id="ev-location-custom-name" value="${v}" placeholder="例: 〇〇グラウンド" class="w-full border p-1 rounded text-xs bg-white">
                            </div>
                            <div class="flex-1">
                                <label class="text-[10px] font-bold text-gray-500">URL (Google Map 等、任意)</label>
                                <input type="text" id="ev-location-custom-url" value="${_}" placeholder="https://..." class="w-full border p-1 rounded text-xs bg-white">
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
    </div>`;document.getElementById("attendance-modals").innerHTML=T,Tn(),n||Za();const L=document.getElementById("ev-group-all"),B=document.querySelectorAll('input[name="ev-group-cb"]');L.addEventListener("change",function(){this.checked&&B.forEach(A=>A.checked=!1)}),B.forEach(A=>{A.addEventListener("change",function(){this.checked&&(L.checked=!1)})})}async function od(e=null){var D,O,M,N,F,T;const t=document.getElementById("ev-title").value.trim(),n=document.querySelectorAll('#ev-dates-container input[type="date"]'),a=Array.from(n).map(L=>L.value).filter(Boolean);if(!t)return alert("イベント名は必須です");if(a.length===0)return alert("日付を1つ以上指定してください");const s=document.getElementById("ev-time-h").value,r=document.getElementById("ev-time-m").value;let o="";(s||r)&&(o=`${s||"00"}:${r||"00"}`);const i=document.getElementById("ev-end-time-h").value,d=document.getElementById("ev-end-time-m").value;let l="";(i||d)&&(l=`${i||"00"}:${d||"00"}`);const u=document.getElementById("ev-all-day").checked,c=document.getElementById("ev-category").value,m=document.getElementById("ev-description").value,g=document.getElementById("ev-location-select");let b="";if(g)if(g.value==="custom"){const L=((D=document.getElementById("ev-location-custom-name"))==null?void 0:D.value.trim())||"",B=((O=document.getElementById("ev-location-custom-url"))==null?void 0:O.value.trim())||"";b=B?`${L} ${B}`:L}else b=g.value;const h=document.getElementById("ev-attendance-type").value,f=h!=="none",p=h==="detailed",y=((M=document.getElementById("ev-deadline-custom-cb"))==null?void 0:M.checked)||!1,v=(N=document.getElementById("ev-deadline-date"))==null?void 0:N.value,_=(F=document.getElementById("ev-deadline-time-h"))==null?void 0:F.value,k=(T=document.getElementById("ev-deadline-time-m"))==null?void 0:T.value,S=document.getElementById("ev-group-all").checked;let I=[];S||document.querySelectorAll('input[name="ev-group-cb"]:checked').forEach(L=>I.push(L.value));const w=I.length>0?I[0]:null,x=L=>new Promise(B=>setTimeout(B,L)),E=3;let $=0;for(;$<E;){$++,$>1?(K(`通信リトライ中 (${$-1}/${E-1}回目)...`),await x(1500)):K("イベント保存中...");try{if(e){const L=a[0],B=`${L}T${o||"00:00"}:00`;let A=null;l&&(A=`${L}T${l}:00`);let H=null;f&&(y?v&&_&&k&&(H=`${v}T${_}:${k}:00`):H=bn(L));const G={title:t,category:c,description:m,location:b,start_time:B,end_time:A,is_all_day:u,requires_attendance:f,require_detailed_attendance:p,attendance_deadline:H,target_group_id:w,target_group_ids:I.length>0?I:null},{error:U}=await C.from("events").update(G).eq("id",e);if(U)throw U;await me("UPDATE_EVENT",`イベント「${t}」を更新しました`)}else{const L=a.map(A=>{const H=`${A}T${o||"00:00"}:00`;let G=null;l&&(G=`${A}T${l}:00`);let U=null;return f&&(y?v&&_&&k&&(U=`${v}T${_}:${k}:00`):U=bn(A)),{title:t,category:c,description:m,location:b,start_time:H,end_time:G,is_all_day:u,requires_attendance:f,require_detailed_attendance:p,attendance_deadline:U,target_group_id:w,target_group_ids:I.length>0?I:null,created_by:X==null?void 0:X.email}}),{error:B}=await C.from("events").insert(L);if(B)throw B;await me("CREATE_EVENT",`イベント「${t}」を${L.length}件作成しました`)}await ea(),kt(),document.getElementById("list-container").classList.contains("hidden")||wn(),!e&&typeof window.att_clearDateSelection=="function"&&window.att_clearDateSelection(),window.att_closeModal();break}catch(L){console.error(`Save Event Attempt ${$} Error:`,L);const B=L.message==="Load failed"||L.message==="Failed to fetch"||!L.code;if($<E&&B)continue;{let A=L.message||String(L);L.details&&(A+=`
Details: `+L.details),L.hint&&(A+=`
Hint: `+L.hint),L.code&&(A+=`
Code: `+L.code),alert("保存エラー: "+A+`
（ネットワーク接続をご確認のうえ、再度お試しください）`);break}}}Y()}async function id(e){if(confirm("このイベントを削除しますか？")){K("イベント削除中...");try{await C.from("events").delete().eq("id",e),await me("DELETE_EVENT",`イベント(ID:${e})を削除しました`),await ea(),kt(),wn(),window.att_closeModal()}catch(t){console.error(t)}finally{Y()}}}function Qo(e,t,n=!1){const a=t.ids.length===0||Or.some(l=>t.ids.includes(l.group_id)),s=Bn.find(l=>l.email===X.email),r=s?s.can_use_attendance!==!1:!0,o=[];r&&o.push({email:X.email,name:"自分 ( "+((X==null?void 0:X.name)||X.email.split("@")[0])+" )",canAttend:a}),pr.forEach(l=>{const u=Bn.find(c=>c.email===l);if(u&&u.can_use_attendance!==!1){const c=t.ids.length===0||tn.some(m=>t.ids.includes(m.group_id)&&m.user_email===l);o.push({email:l,name:u.name||l.split("@")[0],canAttend:c})}});let i=!1;return{formsHtml:o.map((l,u)=>{if(!l.canAttend)return`<div class="p-3 bg-gray-50 border rounded mb-2">
                <h4 class="font-bold text-gray-700 mb-1">${l.name}</h4>
                <p class="text-xs text-red-500">※対象グループに所属していないため入力できません</p>
            </div>`;i=!0;const c=Xe.find(h=>h.event_id===e.id&&h.user_email===l.email)||{};let m=c.status||"未回答";m==="未定"&&(m="保留");let g="否",b=c.comment||"";return b.startsWith("[荷物車:可]")?(g="可",b=b.substring(8)):b.startsWith("[荷物車:否]")&&(g="否",b=b.substring(8)),`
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
                            <option value="否" ${g==="否"?"selected":""}>否</option>
                            <option value="可" ${g==="可"?"selected":""}>可</option>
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
        </div>`}).join(""),hasAnyForm:i}}window.att_openEventDetail=window.openEventDetailModal=function(e,t="basic"){const n=zt.find(T=>T.id===e);if(!n)return;const a=ka(n);a.name,a.color;const s=xt.find(T=>T.name===n.category),r=(s==null?void 0:s.color)||"#bfdbfe";let o="日時未定";n.is_all_day&&n.start_time?o=n.start_time.substring(0,10)+" (終日)":n.start_time&&(o=n.start_time.substring(0,16).replace("T"," "),n.end_time&&(o+=" 〜 "+n.end_time.substring(11,16)));const i=js.find(T=>T.event_id===n.id)||{};let d=i&&i.status?i.status:"未回答";d==="未定"&&(d="保留");const l=n.attendance_deadline?new Date>new Date(n.attendance_deadline):!1;let u=n.attendance_deadline?n.attendance_deadline.replace("T"," ").substring(0,16):"設定なし";a.ids.length===0||Or.some(T=>a.ids.includes(T.group_id));let c=[];if(a.ids.length===0)c=Bn.filter(T=>T.can_use_attendance!==!1);else{const T=tn.filter(A=>a.ids.includes(A.group_id)).map(A=>A.user_email),B=Xe.filter(A=>A.event_id===n.id).map(A=>A.user_email);c=Bn.filter(A=>A.can_use_attendance!==!1&&(T.includes(A.email)||B.includes(A.email)))}window.att_statusViewType||(window.att_statusViewType="group"),window.att_statusFilter||(window.att_statusFilter="all");const m=window.att_statusViewType==="group";let g=0,b=0,h=0;c.forEach(T=>{const L=Xe.find(B=>B.event_id===n.id&&B.user_email===T.email);L&&L.status==="出席"?g++:L&&L.status==="欠席"?b++:h++});const f=[];m?St.forEach(T=>{const L=tn.filter(V=>V.group_id===T.id).map(V=>V.user_email),B=c.filter(V=>L.includes(V.email));let A=0,H=0,G=0,U=!1;B.forEach(V=>{const R=Xe.find(J=>J.event_id===n.id&&J.user_email===V.email);R&&R.status&&R.status!=="未回答"?(U=!0,R.status==="出席"?A++:R.status==="欠席"?H++:G++):G++}),U&&f.push({name:T.name,attending:A,absent:H,pending:G})}):$n.forEach(T=>{const L=c.filter(U=>U.attribute_id===T.id);let B=0,A=0,H=0,G=!1;L.forEach(U=>{const V=Xe.find(R=>R.event_id===n.id&&R.user_email===U.email);V&&V.status&&V.status!=="未回答"?(G=!0,V.status==="出席"?B++:V.status==="欠席"?A++:H++):H++}),G&&f.push({name:T.name,attending:B,absent:A,pending:H})});const p=`
        <div class="flex items-center space-x-1 mb-4 p-1 bg-gray-100/80 rounded-lg w-fit shrink-0">
            <button onclick="window.att_setStatusViewType('${n.id}', 'group')" class="px-4 py-1.5 rounded-md text-xs font-bold transition shadow-sm ${m?"bg-green-600 text-white":"text-gray-600 hover:text-gray-900"}">📂 グループ別</button>
            <button onclick="window.att_setStatusViewType('${n.id}', 'attribute')" class="px-4 py-1.5 rounded-md text-xs font-bold transition shadow-sm ${m?"text-gray-600 hover:text-gray-900":"bg-green-600 text-white"}">👥 属性別</button>
        </div>
    `,y=m?"※出欠の入力があるグループのみ表示しています。":"※出欠の入力がある属性のみ表示しています。";let v=`
        <tr class="bg-gray-50/50 font-bold border-b border-gray-200">
            <td class="px-4 py-2.5 text-gray-800">全体</td>
            <td class="px-4 py-2.5 text-center text-green-600 font-extrabold">${g}</td>
            <td class="px-4 py-2.5 text-center text-red-500 font-extrabold">${b}</td>
            <td class="px-4 py-2.5 text-center text-gray-600">${h}</td>
        </tr>
    `;f.length===0?v+=`
            <tr>
                <td colspan="4" class="px-4 py-6 text-center text-gray-400 text-xs">出欠の入力がある${m?"グループ":"属性"}はありません。</td>
            </tr>
        `:v+=f.map(T=>`
            <tr class="border-b border-gray-100 hover:bg-gray-50/30 transition">
                <td class="px-4 py-2.5 text-gray-700 font-semibold text-xs">${T.name}</td>
                <td class="px-4 py-2.5 text-center text-green-600 font-bold text-xs">${T.attending}</td>
                <td class="px-4 py-2.5 text-center text-red-500 font-bold text-xs">${T.absent}</td>
                <td class="px-4 py-2.5 text-center text-gray-500 text-xs">${T.pending}</td>
            </tr>
        `).join("");const _=`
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
        <p class="text-[10px] text-gray-400 font-semibold mb-4">${y}</p>
    `,k=c.filter(T=>{const L=Xe.find(A=>A.event_id===n.id&&A.user_email===T.email),B=(L==null?void 0:L.status)||"未回答";return window.att_statusFilter==="all"?!0:window.att_statusFilter==="answered"?B==="出席"||B==="欠席"||B==="保留"||B==="未定":window.att_statusFilter==="attending"?B==="出席":window.att_statusFilter==="absent"?B==="欠席":window.att_statusFilter==="pending"?B==="保留"||B==="未定":window.att_statusFilter==="unanswered"?B==="未回答"||!B:!0});window.att_statusSortKey||(window.att_statusSortKey="default"),window.att_statusSortOrder||(window.att_statusSortOrder="asc");const S=window.att_statusSortKey,I=window.att_statusSortOrder;S!=="default"&&k.sort((T,L)=>{var H,G;let B,A;if(S==="name")B=T.name||T.email.split("@")[0],A=L.name||L.email.split("@")[0];else if(S==="group")if(m){const U=tn.filter(R=>R.user_email===T.email).map(R=>R.group_id);B=St.filter(R=>U.includes(R.id)).map(R=>R.name).join(", ")||"-";const V=tn.filter(R=>R.user_email===L.email).map(R=>R.group_id);A=St.filter(R=>V.includes(R.id)).map(R=>R.name).join(", ")||"-"}else B=((H=$n.find(U=>U.id===T.attribute_id))==null?void 0:H.name)||"-",A=((G=$n.find(U=>U.id===L.attribute_id))==null?void 0:G.name)||"-";else if(S==="status"){const U=V=>{const R=Xe.find(j=>j.event_id===n.id&&j.user_email===V.email),J=(R==null?void 0:R.status)||"未回答";return J==="出席"?1:J==="保留"||J==="未定"?2:J==="未回答"?3:J==="欠席"?4:5};B=U(T),A=U(L)}else if(S==="comment"){const U=V=>{const R=Xe.find(ae=>ae.event_id===n.id&&ae.user_email===V.email);if(!R||!R.status||R.status==="未回答")return"";let J=R.comment||"",j="否";J.startsWith("[荷物車:可]")?(j="可",J=J.substring(8)):J.startsWith("[荷物車:否]")&&(j="否",J=J.substring(8));let se=[];return n.require_detailed_attendance&&(R.accompanying_persons&&se.push(`同伴: ${R.accompanying_persons}`),R.car_capacity&&R.car_capacity>0&&(se.push(`車出: 可[${R.car_capacity}人]`),se.push(`荷物車: ${j}`))),J.trim()&&se.push(`メモ: ${J.trim()}`),se.join(", ")};B=U(T),A=U(L)}else if(S==="updated_at"){const U=Xe.find(R=>R.event_id===n.id&&R.user_email===T.email),V=Xe.find(R=>R.event_id===n.id&&R.user_email===L.email);B=U?new Date(U.updated_at).getTime():0,A=V?new Date(V.updated_at).getTime():0}return B<A?I==="asc"?-1:1:B>A?I==="asc"?1:-1:0});const x=[{type:"all",label:"すべて"},{type:"answered",label:"回答済"},{type:"attending",label:"出席"},{type:"absent",label:"欠席"},{type:"pending",label:"保留"},{type:"unanswered",label:"未回答"}].map(T=>{const L=window.att_statusFilter===T.type;return`<button onclick="window.att_setStatusFilter('${n.id}', '${T.type}')" class="px-2.5 py-1 rounded-full text-xs font-bold transition ${L?"bg-blue-600 text-white shadow-sm":"bg-gray-100 text-gray-600 hover:bg-gray-200"}">${T.label}</button>`}).join(" ");let E="";k.length===0?E=`
            <tr>
                <td colspan="5" class="px-4 py-6 text-center text-gray-400 text-xs">該当するメンバーはいません。</td>
            </tr>
        `:E=k.map(T=>{var se;const L=T.name||T.email.split("@")[0];let B="-";if(m){const ae=tn.filter(fe=>fe.user_email===T.email).map(fe=>fe.group_id);B=St.filter(fe=>ae.includes(fe.id)).map(fe=>fe.name).join(", ")||"-"}else B=((se=$n.find(ae=>ae.id===T.attribute_id))==null?void 0:se.name)||"-";const A=Xe.find(ae=>ae.event_id===n.id&&ae.user_email===T.email);let H=(A==null?void 0:A.status)||"未回答";H==="未定"&&(H="保留");let G="";H==="出席"?G='<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-green-100 text-green-800 border border-green-200">🟢 参加</span>':H==="欠席"?G='<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-red-100 text-red-800 border border-red-200">❌ 不参加</span>':H==="保留"?G='<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-yellow-100 text-yellow-800 border border-yellow-200">❓ 未定/その他</span>':G='<span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-gray-100 text-gray-500 border border-gray-200">❓ 未定/その他</span>';let U=(A==null?void 0:A.comment)||"",V="否";U.startsWith("[荷物車:可]")?(V="可",U=U.substring(8)):U.startsWith("[荷物車:否]")&&(V="否",U=U.substring(8));let R=[];A&&A.status&&A.status!=="未回答"&&(n.require_detailed_attendance&&(A.accompanying_persons&&R.push(`同伴: ${A.accompanying_persons}`),A.car_capacity&&A.car_capacity>0&&(R.push(`車出: 可[${A.car_capacity}人]`),R.push(`荷物車: ${V}`))),U.trim()&&R.push(`メモ: ${U.trim()}`));const J=R.length>0?R.join(", "):"-",j=A?Jo(A.updated_at):"-";return`
                <tr class="hover:bg-gray-50/50 border-b border-gray-100 transition">
                    <td class="px-4 py-2 font-bold text-gray-800 text-[11px]">${L}</td>
                    <td class="px-4 py-2 text-gray-500 text-[11px] font-semibold">${B}</td>
                    <td class="px-4 py-2">${G}</td>
                    <td class="px-4 py-2 text-gray-600 text-[11px] max-w-[180px] truncate" title="${J}">${J}</td>
                    <td class="px-4 py-2 text-gray-400 text-[11px] font-semibold">${j}</td>
                </tr>
            `}).join("");const $=T=>S!==T?'<span class="text-gray-300 ml-1">⇅</span>':I==="asc"?'<span class="text-blue-600 ml-1">▲</span>':'<span class="text-blue-600 ml-1">▼</span>',D=`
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
                            <th onclick="window.att_toggleSort('${n.id}', 'name')" class="px-4 py-2 font-bold text-gray-600 text-left text-xs cursor-pointer hover:bg-gray-100 transition">名前 ${$("name")}</th>
                            <th onclick="window.att_toggleSort('${n.id}', 'group')" class="px-4 py-2 font-bold text-gray-600 text-left text-xs cursor-pointer hover:bg-gray-100 transition">${m?"グループ":"属性"} ${$("group")}</th>
                            <th onclick="window.att_toggleSort('${n.id}', 'status')" class="px-4 py-2 font-bold text-gray-600 text-left text-xs cursor-pointer hover:bg-gray-100 transition">出欠 ${$("status")}</th>
                            <th onclick="window.att_toggleSort('${n.id}', 'comment')" class="px-4 py-2 font-bold text-gray-600 text-left text-xs cursor-pointer hover:bg-gray-100 transition">出欠メモ ${$("comment")}</th>
                            <th onclick="window.att_toggleSort('${n.id}', 'updated_at')" class="px-4 py-2 font-bold text-gray-600 text-left text-xs cursor-pointer hover:bg-gray-100 transition">更新日時 ${$("updated_at")}</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${E}
                    </tbody>
                </table>
            </div>
        </div>
    `,O=t==="basic"?"border-b-2 border-blue-500 text-blue-600 font-bold":"text-gray-500 hover:text-gray-700",M=t==="attendance"?"border-b-2 border-blue-500 text-blue-600 font-bold":"text-gray-500 hover:text-gray-700",N=t==="status"?"border-b-2 border-blue-500 text-blue-600 font-bold":"text-gray-500 hover:text-gray-700",F=`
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
                <button onclick="window.att_openEventDetail('${n.id}', 'basic')" class="flex-1 py-2 text-sm font-medium ${O}">基本情報</button>
                ${n.requires_attendance?`
                    <button onclick="window.att_openEventDetail('${n.id}', 'attendance')" class="flex-1 py-2 text-sm font-medium ${M}">出欠登録</button>
                    <button onclick="window.att_openEventDetail('${n.id}', 'status')" class="flex-1 py-2 text-sm font-medium ${N}">出欠状況</button>
                `:""}
            </div>

            <div class="p-4 overflow-y-auto">
                ${t==="basic"?`
                    <div class="text-sm text-gray-600 mb-4 space-y-1">
                        <p><strong>日時:</strong> ${o}</p>
                        <p><strong>場所:</strong> ${Xo(n.location)}</p>
                        <p class="flex items-center gap-1 mt-1"><strong>カテゴリ:</strong> <span class="px-2 py-0.5 rounded text-xs text-gray-800 shadow-sm" style="background-color: ${r}">${n.category||"未設定"}</span></p>
                        <p class="flex items-center gap-1 mt-1"><strong>対象:</strong> ${zo(a)}</p>
                        <p class="mt-2 whitespace-pre-wrap border p-2 bg-gray-50 rounded min-h-[60px] text-gray-800">${n.description||"説明なし"}</p>
                    </div>
                `:t==="attendance"?`
                    <div class="space-y-4">
                        <div class="text-sm border-b pb-2 mb-2">
                            現在のステータス: <span class="font-bold ${d==="出席"?"text-green-600":d==="欠席"?"text-red-500":"text-gray-800"}">${d}</span>
                            <br><span class="text-xs text-gray-500">回答期限: ${u}</span>
                            ${l?'<span class="ml-2 text-red-500 font-bold text-xs bg-red-100 px-2 py-0.5 rounded shadow-sm">期限切れ</span>':""}
                        </div>
                        ${(()=>{const{formsHtml:T,hasAnyForm:L}=Qo(n,a,l);return T+(L?`
                                <div class="mt-4 text-right">
                                    <button onclick="window.att_saveAttendance('${n.id}')" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-bold shadow">出欠を一括保存</button>
                                </div>
                            `:"")})()}
                    </div>
                `:`
                    <div class="space-y-4">
                        ${p}
                        ${_}
                        ${D}
                    </div>
                `}
            </div>
        </div>
    </div>`;document.getElementById("attendance-modals").innerHTML=F};function dd(e){const t=zt.find(i=>i.id===e);if(!t)return;const n=ka(t),a=t.attendance_deadline?new Date>new Date(t.attendance_deadline):!1,{formsHtml:s,hasAnyForm:r}=Qo(t,n,a),o=`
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
    </div>`;document.getElementById("attendance-modals").innerHTML=o}async function ld(e){const t=document.querySelectorAll("[data-target-email]");if(t.length===0)return window.att_closeModal();const n=zt.find(s=>s.id===e);if(!n)return;const a=[];t.forEach(s=>{const r=s.getAttribute("data-target-email"),o=s.querySelector('select[id^="att-status-"]');if(o){const i=s.querySelector('input[id^="att-acc-"]'),d=s.querySelector('select[id^="att-car-flag-"]'),l=s.querySelector('input[id^="att-car-cap-"]'),u=s.querySelector('select[id^="att-luggage-flag-"]'),c=s.querySelector('textarea[id^="att-comment-"]'),m=d?d.value:"否",g=m==="可"&&l&&parseInt(l.value)||0;let b=c?c.value.trim():"";n.require_detailed_attendance&&m==="可"&&(b=`[荷物車:${u?u.value:"否"}]`+b),a.push({event_id:e,user_email:r,status:o.value,accompanying_persons:i?i.value:"",car_capacity:g,separate_action:null,comment:b,updated_at:new Date().toISOString()})}}),K("出欠保存中...");try{const{error:s}=await C.from("attendances").upsert(a,{onConflict:"event_id, user_email"});if(s)throw s;await me("UPDATE_ATTENDANCE",`イベント(ID:${e})の出欠を ${a.length}件更新しました`),await ea(),kt(),wn(),window.att_openEventDetail(e,"status")}catch(s){console.error("Save Attendance Error:",s),s.message==="Load failed"||s.message==="Failed to fetch"?alert("出欠登録エラー: 通信に失敗しました。ネットワーク接続やデータベースの状態を確認してください。"):alert("出欠登録エラー: "+s.message)}finally{Y()}}function cd(){const t=[["タイトル","日付","開始時刻","終了時刻","終日","カテゴリ","対象グループ","場所","出欠管理","詳細出欠","説明","回答期限"].join(",")];zt.forEach(o=>{const i=o.start_time?o.start_time.split("T")[0]:"",d=o.start_time&&!o.is_all_day?o.start_time.split("T")[1].substring(0,5):"",l=o.end_time&&!o.is_all_day?o.end_time.split("T")[1].substring(0,5):"",c=ka(o).name,m=g=>g==null?'""':`"${String(g).replace(/"/g,'""')}"`;t.push([m(o.title),m(i),m(d),m(l),o.is_all_day?"TRUE":"FALSE",m(o.category),m(c),m(o.location),o.requires_attendance?"TRUE":"FALSE",o.require_detailed_attendance?"TRUE":"FALSE",m(o.description),m(o.attendance_deadline)].join(","))});const n=new Uint8Array([239,187,191]),a=new Blob([n,t.join(`
`)],{type:"text/csv;charset=utf-8;"}),s=URL.createObjectURL(a),r=document.createElement("a");r.href=s,r.download=`events_${new Date().toISOString().split("T")[0]}.csv`,r.click(),URL.revokeObjectURL(s)}function ud(e){const t=[];let n=[],a="",s=!1;for(let r=0;r<e.length;r++){const o=e[r];s?o==='"'?r+1<e.length&&e[r+1]==='"'?(a+='"',r++):s=!1:a+=o:o==='"'?s=!0:o===","?(n.push(a),a=""):o===`
`||o==="\r"?(n.push(a),t.push(n),n=[],a="",o==="\r"&&r+1<e.length&&e[r+1]===`
`&&r++):a+=o}return(a||n.length>0)&&(n.push(a),t.push(n)),t}window.att_importCsv=async function(e){const t=e.target.files[0];if(!t)return;const n=new FileReader;n.onload=async a=>{const s=a.target.result,r=ud(s);if(r.length<2)return alert("インポートするデータがありません。");const o=[];for(let u=1;u<r.length;u++){const c=r[u];if(c.length<2||!c[0]||!c[1])continue;const m=c[0],g=c[1],b=c[2],h=c[3],f=(c[4]||"").toUpperCase()==="TRUE",p=c[5],y=c[6]||"",v=c[7],_=(c[8]||"").toUpperCase()==="TRUE"||(c[8]||"").trim()==="",k=(c[9]||"").toUpperCase()==="TRUE",S=c[10],I=c[11]||null,w=`${g}T${b||"00:00"}:00`;let x=null;h&&(x=`${g}T${h}:00`);const E=y.split(",").map(M=>M.trim()),$=St.filter(M=>E.includes(M.name)),D=$.length>0?$.map(M=>M.id):null,O=D?D[0]:null;o.push({title:m,category:p||null,description:S||null,location:v||null,start_time:w,end_time:x,is_all_day:f,requires_attendance:_,require_detailed_attendance:k,attendance_deadline:I,target_group_id:O,target_group_ids:D,created_by:X==null?void 0:X.email})}if(o.length===0)return alert(`インポート可能なイベントがありませんでした。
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
        </div>`,l=document.createElement("div");l.innerHTML=d,document.body.appendChild(l.firstElementChild),document.getElementById("btn-cancel-import").onclick=()=>{document.getElementById("csv-import-confirm-modal").remove(),document.getElementById("file-import-csv").value=""},document.getElementById("btn-exec-import").onclick=async()=>{document.getElementById("csv-import-confirm-modal").remove(),K("インポート実行中...");try{const{error:u}=await C.from("events").insert(o);if(u)throw u;await me("IMPORT_EVENTS",`イベントデータを${o.length}件インポートしました`),alert(`${o.length}件のインポートが完了しました。`),await ea(),kt(),wn()}catch(u){alert(`インポート中にエラーが発生しました:
`+u.message)}finally{Y(),document.getElementById("file-import-csv").value=""}}},n.readAsText(t)};function bn(e){if(!e)return null;const t=new Date(e+"T00:00:00");if(isNaN(t.getTime()))return null;const n=new Date(t.getTime()-3*24*60*60*1e3),a=n.getFullYear(),s=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${a}-${s}-${r}T12:00:00`}function fo(e){const t=bn(e);if(!t)return"";const n=new Date(t),a=n.getFullYear(),s=n.getMonth()+1,r=n.getDate(),o=Fr[n.getDay()];return`${a}/${s}/${r}(${o}) 12:00`}function Xo(e){if(!e)return"未定";let t=e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;");const n=/(https?:\/\/[^\s\<\>\"]+)/g;return t.replace(n,a=>`<a href="${a}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="text-blue-600 hover:underline inline-flex items-center space-x-0.5 ml-1 font-semibold">
            <span>地図/リンク</span>
            <svg class="w-3.5 h-3.5 inline ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
        </a>`)}function Zo(){const e=document.getElementById("multiselect-bar"),t=document.getElementById("multiselect-count");!e||!t||(window.att_multiSelectMode&&window.att_selectedDates.size>0?(t.textContent=window.att_selectedDates.size,e.classList.remove("hidden")):e.classList.add("hidden"))}function md(){window.att_selectedDates.clear(),kt(),Zo()}function pd(){if(window.att_selectedDates.size===0){alert("日程が選択されていません。");return}const e=Array.from(window.att_selectedDates).sort();Xa("",null,!1,e)}function Za(){const e=document.getElementById("ev-dates-container");if(e){if(e.innerHTML="",Le.length===0){e.innerHTML='<div class="text-xs text-gray-500 py-1.5 text-center">日付が選択されていません</div>';return}Le.forEach((t,n)=>{const a=document.createElement("div");a.className="flex items-center space-x-2 bg-white p-1.5 rounded border shadow-sm";const s=document.createElement("input");if(s.type="date",s.value=t,s.className="border rounded text-xs px-2 py-1 flex-1 min-w-0 font-medium focus:ring-1 focus:ring-blue-500 focus:border-blue-500",s.onchange=r=>{Le[n]=r.target.value,Tn()},a.appendChild(s),!window.att_isEditingModal){const r=document.createElement("button");r.type="button",r.className="text-red-500 hover:text-red-700 font-bold p-1 transition rounded hover:bg-red-50",r.innerHTML=`
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
            `,r.onclick=()=>{Le.splice(n,1),Za(),Tn()},a.appendChild(r)}e.appendChild(a)})}}function gd(){let e=new Date().toISOString().split("T")[0];if(Le.length>0){const t=new Date(Le[Le.length-1]);isNaN(t.getTime())||(t.setDate(t.getDate()+1),e=t.toISOString().split("T")[0])}Le.push(e),Za(),Tn()}function fd(e){Le.splice(e,1),Za(),Tn()}function Tn(){const e=document.getElementById("ev-deadline-auto-preview");if(e){if(Le.length===0){e.innerHTML='<span class="text-red-500 font-semibold text-xs">日付を入力してください</span>';return}if(Le.length===1)if(bn(Le[0])){const n=fo(Le[0]);e.innerHTML=`<span class="text-blue-600 font-bold">自動算出:</span> ${n}`}else e.innerHTML='<span class="text-red-500 font-semibold text-xs">日付が不正です</span>';else{const t=fo(Le[0]);e.innerHTML=`<span class="text-blue-600 font-bold">自動算出:</span> 各日程の3日前の12:00<br><span class="text-[10px] text-gray-400 font-semibold">(例: ${Le[0]}分 → ${t})</span>`}}}function bd(e){const t=document.getElementById("ev-location-custom-container");t&&(e==="custom"?t.classList.remove("hidden"):t.classList.add("hidden"))}async function hd(){const e=document.getElementById("ev-location-custom-name"),t=document.getElementById("ev-location-custom-url");if(!e)return;const n=e.value.trim(),a=t?t.value.trim():"";if(!n)return alert("場所名は必須です");K("場所マスタに登録中...");try{const{error:s}=await C.from("event_locations").insert({name:n,url:a||null});if(s)throw s;const{data:r}=await C.from("event_locations").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});r&&(An=r);const o=document.getElementById("ev-location-select");if(o){const i=a?`${n} ${a}`:n;o.innerHTML=`
                <option value="custom">-- 直接入力 / 新規マスタ追加 --</option>
                ${An.map(l=>{const u=l.url?`${l.name} ${l.url}`:l.name;return`<option value="${u}" ${u===i?"selected":""}>${l.name}${l.url?" (URLあり)":""}</option>`}).join("")}
            `;const d=document.getElementById("ev-location-custom-container");d&&d.classList.add("hidden"),e.value="",t&&(t.value="")}alert("場所マスタに登録しました")}catch(s){console.error("Failed to register location:",s),alert("マスタ登録エラー: "+(s.message||String(s)))}finally{Y()}}window.att_closeModal=()=>{const e=document.getElementById("attendance-modals");e&&(e.innerHTML="")};window.att_saveEvent=od;window.att_deleteEvent=id;window.att_openEventDetail=openEventDetailModal;window.att_openAttendanceForm=dd;window.att_saveAttendance=ld;window.att_exportCsv=cd;window.att_statusViewType=window.att_statusViewType||"group";window.att_statusFilter=window.att_statusFilter||"all";window.att_setStatusViewType=(e,t)=>{window.att_statusViewType=t,window.att_openEventDetail(e,"status")};window.att_setStatusFilter=(e,t)=>{window.att_statusFilter=t,window.att_openEventDetail(e,"status")};window.att_copyEvent=function(e){const t=zt.find(a=>a.id===e);if(!t)return;const n=window.att_selectedDates&&window.att_selectedDates.size>0?Array.from(window.att_selectedDates).sort():null;Xa("",t,!1,n)};window.att_editEvent=function(e){const t=zt.find(n=>n.id===e);t&&Xa("",t,!0)};window.att_addDateRow=gd;window.att_removeDateRow=fd;window.att_renderDateRows=Za;window.att_updateDefaultDeadlineLabel=Tn;window.att_openBulkAddEvent=pd;window.att_clearDateSelection=md;window.att_onLocationSelectChange=bd;window.att_registerNewLocation=hd;window.att_updateMultiselectBar=Zo;window.att_onSingleDateChange=e=>{Le=[e],Tn();const t=bn(e);if(t){const n=t.split("T")[0],a=t.split("T")[1].substring(0,5),s=a.split(":")[0],r=a.split(":")[1],o=document.getElementById("ev-deadline-date"),i=document.getElementById("ev-deadline-time-h"),d=document.getElementById("ev-deadline-time-m");o&&(o.value=n),i&&(i.value=s),d&&(d.value=r)}};window.att_toggleDeadlineCustom=e=>{const t=document.getElementById("ev-deadline-custom-inputs"),n=document.getElementById("ev-deadline-auto-preview");if(!(!t||!n))if(e){t.classList.remove("hidden"),n.classList.add("hidden");const a=Le[0],s=bn(a);if(s){const r=s.split("T")[0],o=s.split("T")[1].substring(0,5),i=o.split(":")[0],d=o.split(":")[1],l=document.getElementById("ev-deadline-date"),u=document.getElementById("ev-deadline-time-h"),c=document.getElementById("ev-deadline-time-m");l&&!l.value&&(l.value=r),u&&!u.value&&(u.value=i),c&&!c.value&&(c.value=d)}}else t.classList.add("hidden"),n.classList.remove("hidden"),Tn()};function ds(e){const t=e.getFullYear(),n=e.getMonth()+1,a=e.getDate();if(n===1&&a===1||n===2&&a===11||n===2&&a===23||n===4&&a===29||n===5&&a===3||n===5&&a===4||n===5&&a===5||n===8&&a===11||n===11&&a===3||n===11&&a===23)return!0;if(e.getDay()===1){const r=Math.floor((a-1)/7)+1;if(n===1&&r===2||n===7&&r===3||n===9&&r===3||n===10&&r===2)return!0}if(n===3){const r=Math.floor(20.8431+.242194*(t-1980)-Math.floor((t-1980)/4));if(a===r)return!0}if(n===9){const r=Math.floor(23.2488+.242194*(t-1980)-Math.floor((t-1980)/4));if(a===r)return!0}return!1}function yd(e){if(ds(e))return!0;const t=e.getFullYear(),n=e.getMonth(),a=e.getDate(),s=e.getDay();if(s===1){const i=new Date(t,n,a-1);if(ds(i))return!0}const r=new Date(t,n,a-1),o=new Date(t,n,a+1);return!!(ds(r)&&ds(o)&&s!==0)}async function xd(){K("予定情報をエクスポート中...");try{const{data:e}=await C.from("events").select("*").order("start_time",{ascending:!0}),{data:t}=await C.from("groups").select("*"),n=new Map(t.map(d=>[d.id,d.name])),s=[["ID","タイトル","カテゴリ","場所","開始日時","終了日時","説明","終日(1/0)","出欠回答要(1/0)","詳細回答要(1/0)","回答期限","対象グループ名","削除(1/0)"]];e.forEach(d=>{let l="";d.target_group_ids&&d.target_group_ids.length>0?l=d.target_group_ids.map(g=>n.get(g)||"").filter(g=>g).join(", "):d.target_group_id&&(l=n.get(d.target_group_id)||"");const u=d.start_time?d.start_time.replace("T"," ").substring(0,16):"",c=d.end_time?d.end_time.replace("T"," ").substring(0,16):"",m=d.attendance_deadline?d.attendance_deadline.replace("T"," ").substring(0,16):"";s.push([d.id,d.title||"",d.category||"",d.location||"",u,c,d.description||"",d.is_all_day?"1":"0",d.requires_attendance?"1":"0",d.require_detailed_attendance?"1":"0",m,l,"0"])});const r=s.map(d=>d.map(window.escapeCSV).join(",")).join(`
`),o=new Blob([new Uint8Array([239,187,191]),r],{type:"text/csv;charset=utf-8;"}),i=document.createElement("a");i.href=URL.createObjectURL(o),i.download=`schedule_${new Date().toISOString().split("T")[0]}.csv`,i.click()}catch(e){console.error(e),alert("予定のエクスポートに失敗しました: "+e.message)}finally{Y()}}async function vd(e){const t=e.target.files[0];if(!t)return;K("CSVファイルを解析中...");const n=new FileReader;n.onload=async a=>{try{const s=a.target.result,r=window.parseCSV(s);if(r.length<2){alert("有効なデータがありません。"),Y();return}const o=r[0].map(M=>M.trim()),i=o.indexOf("ID"),d=o.indexOf("タイトル"),l=o.indexOf("カテゴリ"),u=o.indexOf("場所"),c=o.indexOf("開始日時"),m=o.indexOf("終了日時"),g=o.indexOf("説明"),b=o.findIndex(M=>M.includes("終日")),h=o.findIndex(M=>M.includes("出欠回答要")),f=o.findIndex(M=>M.includes("詳細回答要")),p=o.findIndex(M=>M.includes("回答期限")),y=o.findIndex(M=>M.includes("対象グループ名")),v=o.findIndex(M=>M.includes("削除"));if(d===-1||c===-1){alert("「タイトル」および「開始日時」列は必須です。"),Y();return}const{data:_}=await C.from("events").select("*"),{data:k}=await C.from("groups").select("*"),S=new Map(k.map(M=>[M.name,M.id])),I=new Map(_.map(M=>[M.id,M])),w=new Map(_.map(M=>[`${M.title}_${M.start_time?M.start_time.substring(0,16).replace("T"," "):""}`,M])),x=[],E=[],$=[],D=M=>{if(!M)return null;let N=M.trim().replace(/\//g,"-").replace(" ","T");return N.length===10?N+="T00:00:00":N.length===16&&(N+=":00"),N};for(let M=1;M<r.length;M++){const N=r[M];if(N.length<2)continue;const F=(N[d]||"").trim(),T=(N[c]||"").trim();if(!F||!T)continue;const L=D(T),B=i!==-1?(N[i]||"").trim():"",A=l!==-1?(N[l]||"").trim():"",H=u!==-1?(N[u]||"").trim():"",G=m!==-1?D(N[m]):null,U=g!==-1?(N[g]||"").trim():"",V=b!==-1?N[b]==="1"||N[b]==="true":!1,R=h!==-1?!(N[h]==="0"||N[h]==="false"):!0,J=f!==-1?N[f]==="1"||N[f]==="true":!1,j=p!==-1?D(N[p]):null,se=v!==-1?N[v]==="1"||N[v]==="削除":!1,ae=y!==-1?(N[y]||"").trim():"";let fe=[],he="";if(ae){const nt=ae.split(",").map(Oe=>Oe.trim()).filter(Oe=>Oe);fe=nt.map(Oe=>S.get(Oe)).filter(Oe=>Oe),he=nt.join(", ")}const Re={id:B,title:F,category:A,location:H,start_time:L,end_time:G,description:U,is_all_day:V,requires_attendance:R,require_detailed_attendance:J,attendance_deadline:j,target_group_ids:fe,target_group_name:he};let ie=null;if(B&&(ie=I.get(B)),!ie){const nt=`${F}_${T.substring(0,16).replace(/\//g,"-")}`;ie=w.get(nt)}if(ie)if(Re.id=ie.id,se)$.push(Re);else{const nt=ie.title!==F,Oe=ie.category!==A,Dt=ie.location!==H,Pt=ie.description!==U,pt=(ie.start_time?ie.start_time.substring(0,16):"")!==(L?L.substring(0,16):""),Ct=(ie.end_time?ie.end_time.substring(0,16):"")!==(G?G.substring(0,16):""),gt=ie.is_all_day!==V,dt=ie.requires_attendance!==R,De=ie.require_detailed_attendance!==J,Fe=(ie.attendance_deadline?ie.attendance_deadline.substring(0,16):"")!==(j?j.substring(0,16):""),ft=ie.target_group_ids||(ie.target_group_id?[ie.target_group_id]:[]),Z=JSON.stringify([...ft].sort())!==JSON.stringify([...fe].sort());(nt||Oe||Dt||Pt||pt||Ct||gt||dt||De||Fe||Z)&&E.push(Re)}else se||x.push(Re)}Y();let O="";$.length>0&&(O=`⚠️ 警告: ${$.length}件の予定が削除されます。予定を削除すると、その予定に紐づいているメンバー全員の出欠データや配車データも自動的に削除されます。`),window.showCSVConfirmModal("events",x,E,$,"予定CSVインポート確認",O)}catch(s){console.error(s),alert("CSVの解析に失敗しました: "+s.message),Y()}},n.readAsText(t)}async function wd(){const{add:e,update:t,delete:n}=xn;K("予定データを保存中...");try{if(n.length>0){const a=n.map(r=>r.id),{error:s}=await C.from("events").delete().in("id",a);if(s)throw s;await me("IMPORT_EVENTS_DELETE",`${n.length}件の予定をインポートで削除しました`)}if(e.length>0){const a=e.map(r=>({title:r.title,category:r.category,location:r.location,start_time:r.start_time,end_time:r.end_time,description:r.description,is_all_day:r.is_all_day,requires_attendance:r.requires_attendance,require_detailed_attendance:r.requires_attendance?r.require_detailed_attendance:!1,attendance_deadline:r.attendance_deadline,target_group_ids:r.target_group_ids.length>0?r.target_group_ids:null,created_by:X==null?void 0:X.email})),{error:s}=await C.from("events").insert(a);if(s)throw s;await me("IMPORT_EVENTS_ADD",`${e.length}件の予定をインポートで追加しました`)}if(t.length>0){for(let a of t){const{error:s}=await C.from("events").update({title:a.title,category:a.category,location:a.location,start_time:a.start_time,end_time:a.end_time,description:a.description,is_all_day:a.is_all_day,requires_attendance:a.requires_attendance,require_detailed_attendance:a.requires_attendance?a.require_detailed_attendance:!1,attendance_deadline:a.attendance_deadline,target_group_ids:a.target_group_ids.length>0?a.target_group_ids:null}).eq("id",a.id);if(s)throw s}await me("IMPORT_EVENTS_UPDATE",`${t.length}件の予定をインポートで更新しました`)}alert("予定のインポートが完了しました。"),window.closeCSVConfirmModal(),await ea(),kt(),document.getElementById("list-container").classList.contains("hidden")||wn()}catch(a){console.error(a),alert("予定データの保存に失敗しました: "+a.message)}finally{Y()}}window.executeEventsImport=wd;function Ed(){const n=[["ID","タイトル","カテゴリ","場所","開始日時","終了日時","説明","終日(1/0)","出欠回答要(1/0)","詳細回答要(1/0)","回答期限","対象グループ名","削除(1/0)"],["","土曜練習","練習","第一グラウンド","2026-06-20 09:00","2026-06-20 12:00","通常練習を行います。","0","1","1","2026-06-19 18:00","選手・保護者","0"],["","練習試合(イーグルス戦)","試合","イーグルス球場","2026-06-21 13:00","2026-06-21 16:00","遠征試合です。車出しをお願いします。","0","1","1","2026-06-20 12:00","選手・保護者","0"]].map(r=>r.map(window.escapeCSV).join(",")).join(`
`),a=new Blob([new Uint8Array([239,187,191]),n],{type:"text/csv;charset=utf-8;"}),s=document.createElement("a");s.href=URL.createObjectURL(a),s.download="schedule_sample.csv",s.click()}window.att_toggleSort=function(e,t){window.att_statusSortKey===t?window.att_statusSortOrder==="asc"?window.att_statusSortOrder="desc":(window.att_statusSortKey="default",window.att_statusSortOrder="asc"):(window.att_statusSortKey=t,window.att_statusSortOrder="asc"),window.att_openEventDetail(e,"status")};window.att_exportParticipantList=function(e){const t=zt.find(b=>b.id===e);if(!t)return;const n=ka(t),a=window.att_statusViewType==="group";let s=[];if(n.ids.length===0)s=Bn.filter(b=>b.can_use_attendance!==!1);else{const b=tn.filter(p=>n.ids.includes(p.group_id)).map(p=>p.user_email),f=Xe.filter(p=>p.event_id===t.id).map(p=>p.user_email);s=Bn.filter(p=>p.can_use_attendance!==!1&&(b.includes(p.email)||f.includes(p.email)))}const r=s.filter(b=>{const h=Xe.find(p=>p.event_id===t.id&&p.user_email===b.email),f=(h==null?void 0:h.status)||"未回答";return window.att_statusFilter==="all"?!0:window.att_statusFilter==="answered"?f==="出席"||f==="欠席"||f==="保留"||f==="未定":window.att_statusFilter==="attending"?f==="出席":window.att_statusFilter==="absent"?f==="欠席":window.att_statusFilter==="pending"?f==="保留"||f==="未定":window.att_statusFilter==="unanswered"?f==="未回答"||!f:!0}),o=window.att_statusSortKey||"default",i=window.att_statusSortOrder||"asc";o!=="default"&&r.sort((b,h)=>{var y,v;let f,p;if(o==="name")f=b.name||b.email.split("@")[0],p=h.name||h.email.split("@")[0];else if(o==="group")if(a){const _=tn.filter(S=>S.user_email===b.email).map(S=>S.group_id);f=St.filter(S=>_.includes(S.id)).map(S=>S.name).join(", ")||"-";const k=tn.filter(S=>S.user_email===h.email).map(S=>S.group_id);p=St.filter(S=>k.includes(S.id)).map(S=>S.name).join(", ")||"-"}else f=((y=$n.find(_=>_.id===b.attribute_id))==null?void 0:y.name)||"-",p=((v=$n.find(_=>_.id===h.attribute_id))==null?void 0:v.name)||"-";else if(o==="status"){const _=k=>{const S=Xe.find(w=>w.event_id===t.id&&w.user_email===k.email),I=(S==null?void 0:S.status)||"未回答";return I==="出席"?1:I==="保留"||I==="未定"?2:I==="未回答"?3:I==="欠席"?4:5};f=_(b),p=_(h)}else if(o==="comment"){const _=k=>{const S=Xe.find(E=>E.event_id===t.id&&E.user_email===k.email);if(!S||!S.status||S.status==="未回答")return"";let I=S.comment||"",w="否";I.startsWith("[荷物車:可]")?(w="可",I=I.substring(8)):I.startsWith("[荷物車:否]")&&(w="否",I=I.substring(8));let x=[];return t.require_detailed_attendance&&(S.accompanying_persons&&x.push(`同伴: ${S.accompanying_persons}`),S.car_capacity&&S.car_capacity>0&&(x.push(`車出: 可[${S.car_capacity}人]`),x.push(`荷物車: ${w}`))),I.trim()&&x.push(`メモ: ${I.trim()}`),x.join(", ")};f=_(b),p=_(h)}else if(o==="updated_at"){const _=Xe.find(S=>S.event_id===t.id&&S.user_email===b.email),k=Xe.find(S=>S.event_id===t.id&&S.user_email===h.email);f=_?new Date(_.updated_at).getTime():0,p=k?new Date(k.updated_at).getTime():0}return f<p?i==="asc"?-1:1:f>p?i==="asc"?1:-1:0});const l=[["名前",a?"グループ":"属性","出欠ステータス","同伴者","車出し可否","乗車人数","荷物車対応","コメント","更新日時"]];r.forEach(b=>{var x;const h=b.name||b.email.split("@")[0];let f="-";if(a){const E=tn.filter($=>$.user_email===b.email).map($=>$.group_id);f=St.filter($=>E.includes($.id)).map($=>$.name).join(", ")||"-"}else f=((x=$n.find(E=>E.id===b.attribute_id))==null?void 0:x.name)||"-";const p=Xe.find(E=>E.event_id===t.id&&E.user_email===b.email);let y=(p==null?void 0:p.status)||"未回答";y==="未定"&&(y="保留");let v=(p==null?void 0:p.comment)||"",_="否";v.startsWith("[荷物車:可]")?(_="可",v=v.substring(8)):v.startsWith("[荷物車:否]")&&(_="否",v=v.substring(8));const k=(p==null?void 0:p.accompanying_persons)||"",S=(p==null?void 0:p.car_capacity)||0,I=S>0?"可":"否",w=p?Jo(p.updated_at):"-";l.push([h,f,y,k,I,S,_,v,w])});const u=l.map(b=>b.map(window.escapeCSV).join(",")).join(`
`),c=new Blob([new Uint8Array([239,187,191]),u],{type:"text/csv;charset=utf-8;"}),m=document.createElement("a"),g=t.title.replace(/[\/\\?%*:|"<>]/g,"_");m.href=URL.createObjectURL(c),m.setAttribute("download",`参加者リスト_${g}_${window.att_statusFilter}.csv`),document.body.removeChild(m)};function nr(e){if(!e||isNaN(e.getTime()))return"";const t=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),a=String(e.getDate()).padStart(2,"0"),s=String(e.getHours()).padStart(2,"0"),r=String(e.getMinutes()).padStart(2,"0");return`${t}-${n}-${a}T${s}:${r}`}function _d(e){const t=e.split(/\r?\n/),n=[];let a=null,s=!1;const r=[];for(let o of t)o.startsWith(" ")||o.startsWith("	")?r.length>0&&(r[r.length-1]+=o.substring(1)):r.push(o);for(let o of r){const i=o.trim();if(i){if(i==="BEGIN:VEVENT")a={title:"",description:"",location:"",start:null,end:null,isAllDay:!1},s=!0;else if(i==="END:VEVENT")a&&n.push(a),s=!1,a=null;else if(s&&a){const d=i.indexOf(":");if(d===-1)continue;const l=i.substring(0,d),u=i.substring(d+1),c=l.split(";")[0],m=l.split(";").slice(1);if(c==="SUMMARY")a.title=ar(u);else if(c==="DESCRIPTION")a.description=ar(u);else if(c==="LOCATION")a.location=ar(u);else if(c==="DTSTART"){const g=m.some(b=>b.toUpperCase()==="VALUE=DATE");a.start=bo(u,g),g&&(a.isAllDay=!0)}else if(c==="DTEND"){const g=m.some(b=>b.toUpperCase()==="VALUE=DATE");a.end=bo(u,g)}}}}return n}function ar(e){return e.replace(/\\n/g,`
`).replace(/\\r/g,"\r").replace(/\\t/g,"	").replace(/\\,/g,",").replace(/\\;/g,";").replace(/\\\\/g,"\\")}function bo(e,t){if(!e)return null;const n=parseInt(e.substring(0,4)),a=parseInt(e.substring(4,6))-1,s=parseInt(e.substring(6,8));if(t||e.indexOf("T")===-1)return new Date(n,a,s);const r=e.indexOf("T"),o=parseInt(e.substring(r+1,r+3)),i=parseInt(e.substring(r+3,r+5)),d=parseInt(e.substring(r+5,r+7))||0;return e.endsWith("Z")?new Date(Date.UTC(n,a,s,o,i,d)):new Date(n,a,s,o,i,d)}async function $d(e){const t=e.target.files[0];if(!t)return;K("ICSファイルを解析中...");const n=new FileReader;n.onload=async a=>{try{const s=a.target.result,r=_d(s);if(Y(),r.length===0){alert("ICSファイルから有効な予定が見つかりませんでした。");return}Id(r)}catch(s){console.error(s),alert("ICSファイルの解析に失敗しました: "+s.message),Y()}},n.readAsText(t),e.target.value=""}function Id(e){const t=document.getElementById("ics-import-list");if(!t)return;const n=document.getElementById("ics-import-count");n&&(n.textContent=e.length),t.innerHTML=e.map((r,o)=>{var h,f;const i=r.title||"",d=i.toLowerCase();let l=((h=xt[0])==null?void 0:h.name)||"練習";for(let p of xt)if(d.includes(p.name)){l=p.name;break}l===((f=xt[0])==null?void 0:f.name)&&(d.includes("試合")||d.includes("vs")||d.includes("戦")?xt.find(y=>y.name==="試合")&&(l="試合"):(d.includes("イベント")||d.includes("会")||d.includes("式")||d.includes("フェス"))&&xt.find(y=>y.name==="イベント")&&(l="イベント"));let u="";if(r.location){const p=An.find(y=>y.name===r.location);p?u=p.name:u="custom"}const c=nr(r.start),m=nr(r.end||(r.start?new Date(r.start.getTime()+2*60*60*1e3):null));let g=r.start?new Date(r.start.getTime()-3*24*60*60*1e3):null;g&&g.setHours(12,0,0,0);const b=nr(g);return`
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
                                ${xt.map(p=>`<option value="${p.name}" ${p.name===l?"selected":""}>${p.name}</option>`).join("")}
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
                            ${St.map(p=>`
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
        `}).join("");const a=document.getElementById("ics-select-all");a&&(a.checked=!0,a.onclick=r=>{document.querySelectorAll(".ics-row-select").forEach(o=>o.checked=r.target.checked)});const s=document.getElementById("ics-import-modal");s&&s.classList.remove("hidden")}function fr(){var e;(e=document.getElementById("ics-import-modal"))==null||e.classList.add("hidden")}async function Sd(){const e=document.querySelectorAll(".ics-row"),t=[];if(e.forEach(n=>{var f,p,y,v,_,k,S,I,w,x;const a=n.querySelector(".ics-row-select");if(!a||!a.checked)return;const s=((f=n.querySelector(".ics-row-title"))==null?void 0:f.value)||"";if(!s)return;const r=((p=n.querySelector(".ics-row-category"))==null?void 0:p.value)||"",o=((y=n.querySelector(".ics-row-location"))==null?void 0:y.value)||"",i=((v=n.querySelector(".ics-row-start"))==null?void 0:v.value)||"",d=((_=n.querySelector(".ics-row-end"))==null?void 0:_.value)||"",l=((k=n.querySelector(".ics-row-allday"))==null?void 0:k.checked)||!1,u=[];n.querySelectorAll(".ics-row-group-cb:checked").forEach(E=>{u.push(E.value)});const c=((S=n.querySelector(".ics-row-req-att"))==null?void 0:S.checked)||!1,m=((I=n.querySelector(".ics-row-req-det"))==null?void 0:I.checked)||!1,g=((w=n.querySelector(".ics-row-deadline"))==null?void 0:w.value)||"",b=((x=n.querySelector(".ics-row-description"))==null?void 0:x.value)||"",h=E=>E?new Date(E).toISOString():null;t.push({title:s,category:r,location:o,start_time:h(i),end_time:h(d),is_all_day:l,target_group_ids:u.length>0?u:null,requires_attendance:c,require_detailed_attendance:c?m:!1,attendance_deadline:c?h(g):null,description:b,created_by:X==null?void 0:X.email})}),t.length===0){alert("登録対象の予定が選択されていません。");return}K("予定データを登録中...");try{const{error:n}=await C.from("events").insert(t);if(n)throw n;await me("IMPORT_ICS_EVENTS",`${t.length}件の予定をICSファイルから一括登録しました`),alert(`${t.length}件の予定を登録しました。`),fr(),await ea(),kt(),document.getElementById("list-container").classList.contains("hidden")||wn()}catch(n){console.error(n),alert("予定の登録に失敗しました: "+n.message)}finally{Y()}}const kd="modulepreload",Ld=function(e){return"/"+e},ho={},Bd=function(t,n,a){let s=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),i=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));s=Promise.allSettled(n.map(d=>{if(d=Ld(d),d in ho)return;ho[d]=!0;const l=d.endsWith(".css"),u=l?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${u}`))return;const c=document.createElement("link");if(c.rel=l?"stylesheet":kd,l||(c.as="script"),c.crossOrigin="",c.href=d,i&&c.setAttribute("nonce",i),document.head.appendChild(c),l)return new Promise((m,g)=>{c.addEventListener("load",m),c.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(o){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=o,window.dispatchEvent(i),!i.defaultPrevented)throw o}return s.then(o=>{for(const i of o||[])i.status==="rejected"&&r(i.reason);return t().catch(r)})};let yo=!1,jt=[],dn=[],hn=[],ut=[],Bt=[],Mt=[],le={homeTeamNames:["ありんこアントス@A軍"],homeTeamRegex:"ありんこアントス@A軍",defaultFilterDate:{from:"",to:"",teamRegex:"",category:"",outcome:"all",firstScore:"all"},regulationPaMultiplier:2},la=null;function ma(e){const t=parseFloat(e);return!Number.isFinite(t)||t<=0?2:Math.min(10,Math.max(.1,Math.round(t*10)/10))}function xo(e){return String(e||"").replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function ya(e){const t=Array.isArray(e)?e.map(s=>String(s||"").trim()).filter(Boolean):[];if(t.length===0)return"ありんこアントス@A軍";if(t.length===1)try{return new RegExp(t[0],"i"),t[0]}catch{return xo(t[0])}const n=t.map(xo);return t.some(s=>s.includes("@")||/\[[^\]]+\]/.test(s))?`^(?:${n.join("|")})$`:n.join("|")}function Ft(e){const t=String(e??"").trim();if(!t)return{regex:null,error:null,empty:!0};try{return{regex:new RegExp(t,"i"),error:null,empty:!1}}catch(n){return{regex:null,error:(n==null?void 0:n.message)||"正規表現が不正です",empty:!1}}}function Ad(){if(la)return la;const e=Ft(le.homeTeamRegex);return e.regex?e.regex:Ft(ya(le.homeTeamNames)).regex}function br(e,t){if(!e||!t)return!1;const n=String(e).trim();if(!n||n==="ありんこ"||n==="アントス")return!1;if(t.test(n))return!0;const a=n.replace(/\[([^\]]+)\]/g,"@$1").trim();return a!==n&&t.test(a)}let vo=!1,$s=!0,Va=!1,Hn="all",Ca={},vt={},sr={},ps={batter:[],pitcher:[],fielder:[]},On={batter:{key:"ops",order:"desc"},pitcher:{key:"era",order:"asc"},fielder:{key:"fpct",order:"desc"}},sa={batter:{key:"ops",order:"desc"},pitcher:{key:"era",order:"asc"},fielder:{key:"fpct",order:"desc"}},It=null,Gt={};async function hr(){yo||(Dd(),yo=!0);const e=document.querySelector('button[data-tab="import-data"]');e&&(Qe==="admin"?e.classList.remove("hidden"):e.classList.add("hidden")),await es()}function Td(e){const t=[];let n=[],a="",s=!1;for(let r=0;r<e.length;r++){const o=e[r];s?o==='"'?r+1<e.length&&e[r+1]==='"'?(a+='"',r++):s=!1:a+=o:o==='"'?s=!0:o===","?(n.push(a),a=""):o===`
`||o==="\r"?(n.push(a),t.push(n),n=[],a="",o==="\r"&&r+1<e.length&&e[r+1]===`
`&&r++):a+=o}return(a||n.length>0)&&(n.push(a),t.push(n)),t}function Dd(){var t,n,a,s,r,o,i,d,l,u,c,m,g,b,h,f,p,y,v,_,k,S,I,w,x,E,$,D,O,M,N,F,T,L;let e=document.getElementById("dashboard-view");e||(e=document.createElement("div"),e.id="dashboard-view",e.className="hidden p-4 max-w-4xl mx-auto",e.innerHTML=`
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

                <!-- 1行目: 期間 / 集計対象チーム / 相手チーム -->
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
                        <label class="block text-xs font-bold text-gray-600 mb-1">🏠 集計対象チーム (正規表現)</label>
                        <input type="text" id="db-filter-home-team-regex" class="border border-gray-300 p-1.5 rounded-md w-full text-xs bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none" placeholder="例: ありんこアントス@A軍">
                        <div id="db-filter-home-team-regex-error" class="hidden text-[10px] text-red-600 font-bold mt-1"></div>
                        <div id="db-filter-home-team-regex-matched" class="text-[10px] text-gray-500 mt-1 truncate"></div>
                    </div>
                    <div class="bg-gray-50/70 p-2.5 rounded-lg border border-gray-100">
                        <label class="block text-xs font-bold text-gray-600 mb-1">⚔️ 相手チーム名 (正規表現可)</label>
                        <input type="text" id="db-filter-team-regex" class="border border-gray-300 p-1.5 rounded-md w-full text-xs bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none" placeholder="例: イーグルス|シャークス">
                    </div>
                </div>

                <!-- 2行目: 大会カテゴリ / 勝敗結果 / 先制点 / 操作ボタン -->
                <div class="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
                    <div class="bg-gray-50/70 p-2.5 rounded-lg border border-gray-100">
                        <label class="block text-xs font-bold text-gray-600 mb-1">🏆 大会・カテゴリ (カンマ区切り)</label>
                        <input type="text" id="db-filter-category" class="border border-gray-300 p-1.5 rounded-md w-full text-xs bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none" placeholder="例: 練習試合, 東部近隣大会">
                    </div>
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
                        <span>※出塁率＝(安打＋四球＋死球)÷(打数＋四球＋死球＋犠飛) ／ 長打率＝塁打÷打数 ／ OPS＝出塁率＋長打率 ／ 得点圏打率＝得点圏安打÷得点圏打数</span>
                    </div>
                    <div class="overflow-x-auto"><table class="w-full text-sm text-left border">
                        <thead class="bg-gray-100">
                            <tr>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="name" data-role="batter">選手<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="pa" data-role="batter">打席<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="ab" data-role="batter">打数<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none" data-sort="avg" data-role="batter">打率<span></span></th>
                                <th class="p-2 cursor-pointer hover:bg-gray-200 select-none whitespace-nowrap" data-sort="spAvg" data-role="batter">得点圏打率<span></span></th>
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
                            <label class="block text-sm font-bold text-gray-700 mb-2">集計対象チームのデフォルト正規表現 (DB同期)</label>
                            <div class="flex flex-wrap items-center gap-2">
                                <input type="text" id="setting-default-home-team-regex" placeholder="例: ありんこアントス@A軍 または ありんこアントス@[AB]軍" class="border p-2 rounded w-full md:w-2/3 text-sm font-mono bg-white">
                                <button type="button" id="btn-save-home-team-regex" class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-bold shadow-sm text-sm">正規表現を保存 (DB同期)</button>
                            </div>
                            <div id="setting-home-team-regex-preview" class="mt-2 text-xs"></div>
                            <p class="text-xs text-gray-500 mt-2">
                                ※大文字/小文字は区別されません。例: <code>ありんこアントス@A軍</code>（A軍のみ）、<code>ありんこアントス@[AB]軍</code>（A軍・B軍両方）、<code>^(ありんこアントス@A軍|ありんこアントス)$</code>（A軍と無印のみ）。保存した値は全端末の「🏠 集計対象チーム」の初期値・リセット値としてDB同期されます。
                            </p>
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
        `,(t=document.getElementById("app-view"))==null||t.parentNode.appendChild(e),document.getElementById("btn-back-to-menu-dash").addEventListener("click",()=>{Bd(()=>Promise.resolve().then(()=>gm),void 0).then(B=>B.switchAuthScreen("app-menu-view"))}),document.getElementById("btn-exec-csv-import").addEventListener("click",Yd),(n=document.getElementById("backup-extract-file"))==null||n.addEventListener("change",Qd),(a=document.getElementById("btn-backup-import-db"))==null||a.addEventListener("click",nl),(s=document.getElementById("btn-extract-raw-b"))==null||s.addEventListener("click",()=>$o("batter")),(r=document.getElementById("btn-extract-raw-p"))==null||r.addEventListener("click",()=>$o("pitcher")),(o=document.getElementById("btn-extract-single-game"))==null||o.addEventListener("click",al),(i=document.getElementById("btn-extract-game-transcript"))==null||i.addEventListener("click",sl),(d=document.getElementById("btn-preview-backup-detail"))==null||d.addEventListener("click",rl),(l=document.getElementById("btn-scan-dup-games"))==null||l.addEventListener("click",li),(u=document.getElementById("btn-cleanup-dup-games"))==null||u.addEventListener("click",Zd),(c=document.getElementById("confirm-reset-dashboard-db"))==null||c.addEventListener("change",B=>{const A=document.getElementById("btn-reset-dashboard-db");A&&(A.disabled=!B.target.checked)}),(m=document.getElementById("btn-reset-dashboard-db"))==null||m.addEventListener("click",tl),(g=document.getElementById("btn-load-detail-data"))==null||g.addEventListener("click",ll),(b=document.getElementById("detail-scope-select"))==null||b.addEventListener("change",B=>zn(!0,B.target.value)),(h=document.getElementById("btn-detail-back-to-all"))==null||h.addEventListener("click",()=>zn(!0,"all")),(f=document.getElementById("btn-detail-exit-preview"))==null||f.addEventListener("click",()=>{Mt=[],zn(!1,"all")}),(p=document.getElementById("detail-transcript-show-pitches"))==null||p.addEventListener("change",B=>{Va=B.target.checked,Wr()}),(y=document.getElementById("btn-detail-copy-transcript"))==null||y.addEventListener("click",il),(v=document.getElementById("btn-detail-download-transcript"))==null||v.addEventListener("click",dl),(_=document.getElementById("btn-jump-to-transcript"))==null||_.addEventListener("click",()=>{var B;(B=document.getElementById("detail-transcript-panel"))==null||B.scrollIntoView({behavior:"smooth",block:"start"})}),(k=document.getElementById("btn-jump-to-detail-top"))==null||k.addEventListener("click",()=>{var B;(B=document.getElementById("tab-content-detail-analysis"))==null||B.scrollIntoView({behavior:"smooth",block:"start"})}),document.querySelectorAll("#dashboard-tabs button").forEach(B=>{B.addEventListener("click",A=>{ei(A.currentTarget.dataset.tab)})}),document.querySelectorAll("button[data-ranking-tab]").forEach(B=>{B.addEventListener("click",A=>{var G;document.querySelectorAll("button[data-ranking-tab]").forEach(U=>{U.classList.remove("text-blue-600","border-blue-600"),U.classList.add("text-gray-500","border-transparent")}),["batter","pitcher","fielder"].forEach(U=>{var V;return(V=document.getElementById(`ranking-content-${U}`))==null?void 0:V.classList.add("hidden")});const H=A.currentTarget;H.classList.remove("text-gray-500","border-transparent"),H.classList.add("text-blue-600","border-blue-600"),(G=document.getElementById(`ranking-content-${H.dataset.rankingTab}`))==null||G.classList.remove("hidden")})}),(S=document.getElementById("ranking-regulation-cb"))==null||S.addEventListener("change",B=>{$s=B.target.checked,Gr()}),document.querySelectorAll("#tab-content-ranking th[data-sort]").forEach(B=>{B.addEventListener("click",A=>{const H=A.currentTarget.dataset.role,G=A.currentTarget.dataset.sort;Wd(H,G)})}),document.getElementById("btn-apply-dashboard-filter").addEventListener("click",En),["db-filter-date-from","db-filter-date-to","db-filter-outcome","db-filter-first-score"].forEach(B=>{var A;(A=document.getElementById(B))==null||A.addEventListener("change",En)}),["db-filter-home-team-regex","db-filter-team-regex","db-filter-category"].forEach(B=>{var A,H;(A=document.getElementById(B))==null||A.addEventListener("change",En),(H=document.getElementById(B))==null||H.addEventListener("input",En)}),document.getElementById("btn-clear-dashboard-filter").addEventListener("click",()=>{document.getElementById("db-filter-date-from").value=le.defaultFilterDate.from||"",document.getElementById("db-filter-date-to").value=le.defaultFilterDate.to||"";const B=document.getElementById("db-filter-home-team-regex");B&&(B.value=le.homeTeamRegex||""),document.getElementById("db-filter-team-regex").value=le.defaultFilterDate.teamRegex||"",document.getElementById("db-filter-category").value=le.defaultFilterDate.category||"";const A=document.getElementById("db-filter-outcome");A&&(A.value=le.defaultFilterDate.outcome||"all");const H=document.getElementById("db-filter-first-score");H&&(H.value=le.defaultFilterDate.firstScore||"all"),En()}),["ps-mode","ps-player","ps-role","ps-limit-games","ps-ma-unit","ps-ma-window"].forEach(B=>{var A;return(A=document.getElementById(B))==null?void 0:A.addEventListener("change",()=>{var R,J,j,se;B==="ps-role"&&xr("ps");const H=(R=document.getElementById("ps-ma-unit"))==null?void 0:R.value,G=((J=document.getElementById("ps-role"))==null?void 0:J.value)||"batter",U=document.getElementById("ps-ma-window-label");U&&(U.textContent=H==="ab"?G==="fielder"?"機会":"打数/登板":"試合");const V=((j=document.getElementById("ps-mode"))==null?void 0:j.value)==="single";(se=document.getElementById("ps-player-select-wrap"))==null||se.classList.toggle("hidden",!V),Ur()})}),(I=document.getElementById("btn-export-ps-csv"))==null||I.addEventListener("click",Vd),(w=document.getElementById("btn-print-ps"))==null||w.addEventListener("click",()=>window.print()),(x=document.getElementById("comp-players-list"))==null||x.addEventListener("change",da),(E=document.getElementById("comp-role"))==null||E.addEventListener("change",()=>{xr("comp"),da()}),($=document.getElementById("comp-calc-mode"))==null||$.addEventListener("change",da),(D=document.getElementById("comp-ma-window"))==null||D.addEventListener("change",da),(O=document.getElementById("comp-ma-window"))==null||O.addEventListener("input",da),(M=document.getElementById("btn-save-home-team-regex"))==null||M.addEventListener("click",zd),(N=document.getElementById("setting-default-home-team-regex"))==null||N.addEventListener("input",()=>Ha()),(F=document.getElementById("setting-default-home-team-regex"))==null||F.addEventListener("change",()=>Ha()),(T=document.getElementById("btn-save-regulation-pa"))==null||T.addEventListener("click",Jd),(L=document.getElementById("btn-save-default-date"))==null||L.addEventListener("click",async()=>{var dt,De;const B=document.getElementById("setting-default-date-from").value,A=document.getElementById("setting-default-date-to").value,H=document.getElementById("setting-default-team-regex").value.trim(),G=document.getElementById("setting-default-category").value.trim(),U=((dt=document.getElementById("setting-default-outcome"))==null?void 0:dt.value)||"all",V=((De=document.getElementById("setting-default-first-score"))==null?void 0:De.value)||"all",R=document.getElementById("setting-regulation-pa-multiplier"),J=ma(R?R.value:le.regulationPaMultiplier);R&&(R.value=String(J));const j=document.getElementById("setting-default-home-team-regex"),ae=((j==null?void 0:j.value)??"").trim()||le.homeTeamRegex||ya(le.homeTeamNames),fe=Ft(ae);if(fe.error){alert(`集計対象チームの正規表現に誤りがあります: ${fe.error}`);return}j&&(j.value=ae);const he={from:B,to:A,teamRegex:H,category:G,outcome:U,firstScore:V,_updatedAt:Date.now()},Re={multiplier:J,_updatedAt:Date.now()},ie={regex:ae,_updatedAt:Date.now()};localStorage.setItem("ants_defaultFilterDate",JSON.stringify(he)),localStorage.setItem("ants_regulationPaMultiplier",String(J)),localStorage.setItem("ants_homeTeamRegex",ae),K("デフォルト設定を保存中 (DB同期)...");try{await Promise.all([Fa("defaultFilterDate",he,"DASHBOARD_DEFAULT_FILTER",he),Fa("regulationPaMultiplier",Re,"DASHBOARD_REGULATION_PA",Re),Fa("homeTeamRegex",ie,"DASHBOARD_HOME_TEAM_REGEX",ie)]),Xn(!0,"デフォルト設定をSupabase DBへ保存・同期しました"),alert("デフォルト設定（集計対象チーム正規表現・フィルタ・規定打席係数）をDBに保存し、同期しました。")}catch(Fe){console.error("Supabase sync failed",Fe),Xn(!1,`DB同期に失敗 (このブラウザのみ保存): ${Fe.message}`),alert("DBへの同期に失敗しましたが、このブラウザには保存されました: "+Fe.message)}finally{Y()}le.defaultFilterDate=he,le.regulationPaMultiplier=J,le.homeTeamRegex=ae;const nt=document.getElementById("db-filter-date-from"),Oe=document.getElementById("db-filter-date-to"),Dt=document.getElementById("db-filter-home-team-regex"),Pt=document.getElementById("db-filter-team-regex"),pt=document.getElementById("db-filter-category"),Ct=document.getElementById("db-filter-outcome"),gt=document.getElementById("db-filter-first-score");nt&&(nt.value=B),Oe&&(Oe.value=A),Dt&&(Dt.value=ae),Pt&&(Pt.value=H),pt&&(pt.value=G),Ct&&(Ct.value=U),gt&&(gt.value=V),Ha(ae),En()}))}function ei(e){var s;const t=new Set(["team-summary","personal-summary","ranking","comparison","detail-analysis"]);document.querySelectorAll("#dashboard-tabs button").forEach(r=>{r.classList.remove("text-blue-600","border-blue-600"),r.classList.add("text-gray-500","border-transparent")}),["team-summary","personal-summary","ranking","comparison","settings","import-data","detail-analysis"].forEach(r=>{var o;(o=document.getElementById(`tab-content-${r}`))==null||o.classList.add("hidden")});const n=document.querySelector(`#dashboard-tabs button[data-tab="${e}"]`);n&&(n.classList.remove("text-gray-500","border-transparent"),n.classList.add("text-blue-600","border-blue-600")),(s=document.getElementById(`tab-content-${e}`))==null||s.classList.remove("hidden");const a=document.getElementById("dashboard-common-filter");a&&a.classList.toggle("hidden",!t.has(e))}async function Fa(e,t,n,a){const[s,r]=await Promise.all([C.from("master_data").upsert({key:n,data:a},{onConflict:"key"}),C.from("dashboard_settings").upsert({key:e,value:t},{onConflict:"key"})]);if(s.error&&r.error)throw s.error;s.error&&console.warn("master_data upsert warning:",s.error),r.error&&console.warn("dashboard_settings upsert warning:",r.error)}function Xn(e,t=""){const n=document.getElementById("settings-db-sync-status");n&&(e?(n.textContent=`✅ ${t||"DB (Supabase) と同期済みです（LocalStorageによる上書きは無効化）"}`,n.className="text-xs font-bold mb-3 text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded"):(n.textContent=`⚠️ ${t||"DBに設定が未登録のため初期値・ローカルキャッシュを表示中（「設定を保存」でDB同期できます）"}`,n.className="text-xs font-bold mb-3 text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded"))}async function Na(e,t=1e3){const n=e();if(typeof(n==null?void 0:n.range)!="function")return await n;const a=[];let s=0;for(;;){const{data:r,error:o}=await e().range(s,s+t-1);if(o)return{data:null,error:o};const i=Array.isArray(r)?r:[];if(a.push(...i),i.length<t)break;s+=t}return{data:a,error:null}}async function es(){K("成績データを読み込み中...");try{const[{data:e,error:t},{data:n,error:a},{data:s,error:r},{data:o,error:i},{data:d},{data:l},{data:u,error:c}]=await Promise.all([Na(()=>C.from("games").select("*").order("date",{ascending:!0}).order("id",{ascending:!0})),Na(()=>C.from("batter_stats").select("*").order("game_id",{ascending:!0}).order("player_id",{ascending:!0})),Na(()=>C.from("pitcher_stats").select("*").order("game_id",{ascending:!0}).order("player_id",{ascending:!0})),Na(()=>C.from("players").select("*").order("id",{ascending:!0})),C.from("dashboard_settings").select("*"),C.from("master_data").select("key, data").in("key",["DASHBOARD_DEFAULT_FILTER","DASHBOARD_HOME_TEAMS","DASHBOARD_HOME_TEAM_REGEX","DASHBOARD_REGULATION_PA"]),Na(()=>C.from("master_data").select("key, data").like("key","SCORER_GAME_DETAIL_%").order("key",{ascending:!0}))]);if(t)throw t;if(a)throw a;if(r)throw r;if(i)throw i;c&&console.warn("detailRowsData fetch warning:",c),jt=e||[],dn=n||[],hn=s||[],ut=o||[],Bt=(u||[]).map(T=>T==null?void 0:T.data).filter(T=>T&&(T.gid!==void 0||T.cd)).sort((T,L)=>String(L.date||"").localeCompare(String(T.date||""))||(L.gid||0)-(T.gid||0));let m=["ありんこアントス@A軍"],g="ありんこアントス@A軍",b={from:"",to:"",teamRegex:"",category:"",outcome:"all",firstScore:"all"},h=2,f=!1,p=!1,y=!1,v=!1,_=-1,k=-1,S=-1,I=-1;const w=T=>{if(typeof T=="string")try{return JSON.parse(T)}catch{return null}return T};if(Array.isArray(d)){const T=d.find(R=>R.key==="homeTeamNames"),L=w(T==null?void 0:T.value);Array.isArray(L)&&L.length>0&&(m=L,f=!0,_=0);const B=d.find(R=>R.key==="defaultFilterDate"),A=w(B==null?void 0:B.value);A&&typeof A=="object"&&(b={from:A.from||"",to:A.to||"",teamRegex:A.teamRegex||"",category:A.category||"",outcome:A.outcome||"all",firstScore:A.firstScore||"all"},y=!0,S=Number(A._updatedAt||0));const H=d.find(R=>R.key==="regulationPaMultiplier"),G=w(H==null?void 0:H.value);if(G!=null){const R=typeof G=="object"?G.multiplier:G;Number.isFinite(parseFloat(R))&&parseFloat(R)>0&&(h=ma(R),v=!0,I=typeof G=="object"?Number(G._updatedAt||0):0)}const U=d.find(R=>R.key==="homeTeamRegex"),V=w(U==null?void 0:U.value);if(V!=null){const R=typeof V=="object"?V.regex:V;typeof R=="string"&&R.trim()&&!Ft(R).error&&(g=R.trim(),p=!0,k=typeof V=="object"?Number(V._updatedAt||0):0)}}if(Array.isArray(l)){const T=l.find(R=>R.key==="DASHBOARD_HOME_TEAMS"),L=w(T==null?void 0:T.data);if(L){const R=Array.isArray(L)?L:Array.isArray(L.teams)?L.teams:null,J=Number(L._updatedAt||1);R&&R.length>0&&(!f||J>=_)&&(m=R,f=!0,_=J)}const B=l.find(R=>R.key==="DASHBOARD_DEFAULT_FILTER"),A=w(B==null?void 0:B.data);if(A&&typeof A=="object"){const R=Number(A._updatedAt||1);(!y||R>=S)&&(b={from:A.from||"",to:A.to||"",teamRegex:A.teamRegex||"",category:A.category||"",outcome:A.outcome||"all",firstScore:A.firstScore||"all"},y=!0,S=R)}const H=l.find(R=>R.key==="DASHBOARD_REGULATION_PA"),G=w(H==null?void 0:H.data);if(G!=null){const R=typeof G=="object"?G.multiplier:G,J=typeof G=="object"?Number(G._updatedAt||1):1;Number.isFinite(parseFloat(R))&&parseFloat(R)>0&&(!v||J>=I)&&(h=ma(R),v=!0,I=J)}const U=l.find(R=>R.key==="DASHBOARD_HOME_TEAM_REGEX"),V=w(U==null?void 0:U.data);if(V!=null){const R=typeof V=="object"?V.regex:V,J=typeof V=="object"?Number(V._updatedAt||1):1;typeof R=="string"&&R.trim()&&!Ft(R).error&&(!p||J>=k)&&(g=R.trim(),p=!0,k=J)}}if(f)localStorage.setItem("ants_homeTeamNames",JSON.stringify(m));else{const T=localStorage.getItem("ants_homeTeamNames");if(T)try{const L=JSON.parse(T);Array.isArray(L)&&L.length>0&&(m=L)}catch{}}if(y)localStorage.setItem("ants_defaultFilterDate",JSON.stringify(b));else{const T=localStorage.getItem("ants_defaultFilterDate");if(T)try{const L=JSON.parse(T);b={from:L.from||"",to:L.to||"",teamRegex:L.teamRegex||"",category:L.category||"",outcome:L.outcome||"all",firstScore:L.firstScore||"all"}}catch{}}if(v)localStorage.setItem("ants_regulationPaMultiplier",String(h));else{const T=localStorage.getItem("ants_regulationPaMultiplier");T&&Number.isFinite(parseFloat(T))&&parseFloat(T)>0&&(h=ma(T))}if(p)localStorage.setItem("ants_homeTeamRegex",g);else if(f)g=ya(m);else{const T=localStorage.getItem("ants_homeTeamRegex");T&&T.trim()&&!Ft(T).error?g=T.trim():g=ya(m)}Xn(y||f||p||v),le.homeTeamNames=m,le.homeTeamRegex=g,le.defaultFilterDate=b,le.regulationPaMultiplier=h;const x=document.getElementById("setting-default-home-team-regex");x&&(x.value=le.homeTeamRegex||""),Ha(le.homeTeamRegex);const E=document.getElementById("setting-default-date-from"),$=document.getElementById("setting-default-date-to"),D=document.getElementById("setting-default-team-regex"),O=document.getElementById("setting-default-category"),M=document.getElementById("setting-default-outcome"),N=document.getElementById("setting-default-first-score"),F=document.getElementById("setting-regulation-pa-multiplier");if(E&&(E.value=le.defaultFilterDate.from||""),$&&($.value=le.defaultFilterDate.to||""),D&&(D.value=le.defaultFilterDate.teamRegex||""),O&&(O.value=le.defaultFilterDate.category||""),M&&(M.value=le.defaultFilterDate.outcome||"all"),N&&(N.value=le.defaultFilterDate.firstScore||"all"),F&&(F.value=String(le.regulationPaMultiplier)),!vo)document.getElementById("btn-clear-dashboard-filter").click(),vo=!0;else{const T=document.getElementById("db-filter-home-team-regex");T&&!T.value.trim()&&(T.value=le.homeTeamRegex||""),En()}li(),el()}catch(e){console.error(e),alert("成績データの取得に失敗しました: "+e.message)}finally{Y()}}function Ue(e){return br(e,Ad())}function Hr(e){const t=Ue(e.team_first);let n=0,a=0;if(e.score&&typeof e.score=="string"){const o=e.score.match(/\d+/g);if(o&&o.length>=2){const i=parseInt(o[0],10),d=parseInt(o[1],10);return t?(n=i,a=d):(n=d,a=i),{tr:n,or:a,isAntsFirst:t}}}const s=parseInt(e.runs_first??e.score_first??0,10)||0,r=parseInt(e.runs_second??e.score_second??0,10)||0;return t?(n=s,a=r):(n=r,a=s),{tr:n,or:a,isAntsFirst:t}}function Cd(e){const t=Ue(e.team_first);if(e.first_score_team)return Ue(e.first_score_team)?"scored":"conceded";if(e.first_scored!==void 0&&e.first_scored!==null){if(e.first_scored==="home"||e.first_scored===!0||e.first_scored===1)return"scored";if(e.first_scored==="opp"||e.first_scored===!1||e.first_scored===0)return"conceded"}const n=e.inning_scores||e.score_detail||e.innings;if(n&&typeof n=="string"&&n.includes("|")){const[r,o]=n.split("|"),i=r.split(/[,-]/).map(u=>parseInt(u.trim(),10)||0),d=o.split(/[,-]/).map(u=>parseInt(u.trim(),10)||0),l=Math.max(i.length,d.length);for(let u=0;u<l;u++){const c=i[u]||0,m=d[u]||0;if(c>0&&m===0)return t?"scored":"conceded";if(m>0&&c===0)return t?"conceded":"scored";if(c>0&&m>0)return t?"scored":"conceded"}}const{tr:a,or:s}=Hr(e);return a===0&&s===0?"unknown":a>0&&s===0?"scored":s>0&&a===0?"conceded":t?a>0?"scored":"conceded":s>0?"conceded":"scored"}function At(e){if(!e)return"";const t=String(e).split("T")[0].replace(/\//g,"-").split("-");if(t.length===3){const n=parseInt(t[0],10),a=parseInt(t[1],10),s=parseInt(t[2],10);if(!isNaN(n)&&!isNaN(a)&&!isNaN(s))return`${n}-${String(a).padStart(2,"0")}-${String(s).padStart(2,"0")}`}return""}function Jt(e){return String(e||"").replace(/髙/g,"高").replace(/[\s　]+/g,"").trim()}let Kt={games:[],bStats:[],pStats:[]};function En(){var k,S;const e=document.getElementById("db-filter-home-team-regex"),t=document.getElementById("db-filter-home-team-regex-error"),n=Ft((e==null?void 0:e.value)??"");n.error?(t&&(t.textContent=`⚠️ 正規表現エラー: ${n.error}`,t.classList.remove("hidden")),e==null||e.classList.add("border-red-500"),la||(la=Ft(le.homeTeamRegex).regex||Ft(ya(le.homeTeamNames)).regex)):n.empty?(t&&(t.textContent="",t.classList.add("hidden")),e==null||e.classList.remove("border-red-500"),la=Ft(le.homeTeamRegex).regex||Ft(ya(le.homeTeamNames)).regex):(t&&(t.textContent="",t.classList.add("hidden")),e==null||e.classList.remove("border-red-500"),la=n.regex);const a=document.getElementById("db-filter-date-from").value,s=document.getElementById("db-filter-date-to").value,r=document.getElementById("db-filter-team-regex").value,o=document.getElementById("db-filter-category").value,i=((k=document.getElementById("db-filter-outcome"))==null?void 0:k.value)||"all",d=((S=document.getElementById("db-filter-first-score"))==null?void 0:S.value)||"all";let l=null;if(r)try{l=new RegExp(r,"i")}catch{}const u=o?o.split(/[,、]/).map(I=>I.trim()).filter(I=>I):[],c=jt.filter(I=>{const w=(I.team_first||"").trim(),x=(I.team_second||"").trim(),E=(I.title||"")+(I.category||"");if(w==="ありんこ"||w==="アントス"||x==="ありんこ"||x==="アントス"||E.includes("紅白")||w.includes("紅白")||x.includes("紅白"))return!1;const $=Ue(I.team_first),D=Ue(I.team_second);if($&&D||!$&&!D)return!1;const O=At(I.date);if((a||s)&&!O||a&&O<a||s&&O>s||u.length>0&&!u.some(M=>(I.title||"").includes(M)||(I.category||"").includes(M)))return!1;if(l){const M=$?x:w;if(!l.test(M))return!1}if(i!=="all"){const{tr:M,or:N}=Hr(I);if(i==="win"&&M<=N||i==="loss"&&M>=N||i==="draw"&&M!==N)return!1}if(d!=="all"){const M=Cd(I);if(d==="scored"&&M!=="scored"||d==="conceded"&&M!=="conceded")return!1}return!0}),m=document.getElementById("db-filter-home-team-regex-matched");if(m){const I=new Set;c.forEach(x=>{Ue(x.team_first)?I.add((x.team_first||"").trim()):Ue(x.team_second)&&I.add((x.team_second||"").trim())});const w=Array.from(I).filter(Boolean).sort((x,E)=>x.localeCompare(E));if(w.length===0)m.className="text-[10px] text-amber-700 font-bold mt-1 truncate",m.textContent="一致チーム: なし (0試合)";else{const x=w.join(", ");m.className="text-[10px] text-emerald-700 font-semibold mt-1 truncate",m.title=`${x} (${c.length}試合)`,m.textContent=`一致チーム: ${x} (${c.length}試合)`}}const g=new Set(c.map(I=>String(I.id))),b=Bt.length>0?Bt:Mt,h=Array.isArray(b)&&b.length>0?qr(b):null,f=Md(c,h),p=new Map((ut||[]).map(I=>[String(I.id),I])),y=dn.filter(I=>g.has(String(I.game_id))&&wo(I,f,p)),v=hn.filter(I=>g.has(String(I.game_id))&&wo(I,f,p)),_=Rd(c,f,h);Kt={games:c,bStats:y,pStats:v,fStats:_},xr("all"),Pd(c,y,v),Gr(),Ur(),da(),zn(!0)}function Nd(e,t,n){const a=String((e==null?void 0:e.cd)||"").split("=");let s=0,r=0;for(const o of a)/^I([tb])(\d+)$/.test(o)?s=o[1]==="t"?0:1:/^(Ep|Kp)/.test(o)&&(s===0?n:t)&&r++;return r}function qr(e){const t=new Map,n=new Map;return(e||[]).forEach(a=>{if(!a)return;a.gid!==void 0&&a.gid!==null&&t.set(String(a.gid),a);const s=`${At(a.date)}__${(a.tn||"").trim()}__${(a.bn||"").trim()}`;n.has(s)||n.set(s,a)}),{detailByGid:t,detailByKey:n}}function ti(e,t,n){if(!e)return null;const a=At(e.date),s=t.get(String(e.id));if(s){const o=At(s.date);if(!a||!o||a===o)return s}const r=`${a}__${(e.team_first||"").trim()}__${(e.team_second||"").trim()}`;return n.get(r)||null}function Md(e,t=null){const n=new Map,a=Bt.length>0?Bt:Mt;if(!Array.isArray(a)||a.length===0||!Array.isArray(e)||e.length===0)return n;const{detailByGid:s,detailByKey:r}=t||qr(a),o=new Map((ut||[]).map(i=>[String(i.id),i]));return e.forEach(i=>{var _,k,S,I,w;const d=ti(i,s,r);if(!d)return;let l=Ue(d.tn||i.team_first),u=Ue(d.bn||i.team_second);if(l===u&&(l=Ue(i.team_first),u=Ue(i.team_second)),l===u)return;const c=l?0:1,m=Ve(d.cf,{}),g=Ve(d.te,[]),b=Ve(d.pl,[]),h=Array.isArray(g)&&((_=g[c])==null?void 0:_.id)!=null?g[c].id:((S=(k=m==null?void 0:m.gteams)==null?void 0:k[c])==null?void 0:S.id)??null,f=new Map;Array.isArray(b)&&b.forEach(x=>{const E=parseInt(x.id??x.pid,10);!isNaN(E)&&E>0&&f.set(String(E),Wa(x))});const p=new Set,y=(w=(I=m==null?void 0:m.gteams)==null?void 0:I[c])==null?void 0:w.players;if(Array.isArray(y)&&y.forEach(x=>{const E=parseInt((x==null?void 0:x.id)??(x==null?void 0:x.pid),10);!isNaN(E)&&E>0&&p.add(String(E))}),h!=null){const x=E=>{Array.isArray(E)&&E.forEach($=>{if(($==null?void 0:$.tid)!=null&&String($.tid)!==String(h))return;const D=parseInt($==null?void 0:$.pid,10);!isNaN(D)&&D>0&&p.add(String(D))})};x(d.fld),x(d.cat)}if(p.size===0)return;const v=new Set;p.forEach(x=>{var D;const E=f.get(x);E&&E!=="不明"&&v.add(Jt(E));const $=(D=o.get(x))==null?void 0:D.name;$&&$!=="不明"&&v.add(Jt($))}),n.set(String(i.id),{allowedPids:p,allowedNormNames:v,homeTid:h,homeSide:c})}),n}function wo(e,t,n){var r;const a=t.get(String(e.game_id));if(!a||a.allowedPids.has(String(e.player_id)))return!0;const s=(r=n.get(String(e.player_id)))==null?void 0:r.name;return!!(s&&a.allowedNormNames.has(Jt(s)))}function Rd(e,t=null,n=null){const a=Bt.length>0?Bt:Mt;if(!Array.isArray(a)||a.length===0||!Array.isArray(e)||e.length===0)return[];const{detailByGid:s,detailByKey:r}=n||qr(a),o=new Map,i=new Map;(ut||[]).forEach(l=>{o.set(String(l.id),l);const u=Jt(l.name);u&&!i.has(u)&&i.set(u,l)});const d=[];return e.forEach(l=>{const u=ti(l,s,r);if(!u)return;const c=Array.isArray(u.fld)?u.fld:[],m=Array.isArray(u.cat)?u.cat:[];if(c.length===0&&m.length===0)return;const g=(t==null?void 0:t.get(String(l.id)))||null,b=Ue(u.tn||l.team_first),h=Ue(u.bn||l.team_second);let f=(g==null?void 0:g.homeTid)??null;if(f==null){const w=Ve(u.te,[]);(b&&!h||!b&&h)&&Array.isArray(w)&&w.length>=2&&(f=b?w[0].id:w[1].id)}const p=Ve(u.pl,[]),y=new Map;Array.isArray(p)&&p.forEach(w=>{const x=parseInt(w.id??w.pid,10);!isNaN(x)&&x>0&&y.set(x,Wa(w))});const v=w=>{const x=parseInt(w,10),E=o.get(String(x));if(E)return{id:E.id,name:E.name};const $=y.get(x)||"",D=$?i.get(Jt($)):null;return D?{id:D.id,name:D.name}:{id:x,name:$||"不明"}},_=(w,x)=>{const E=f!=null&&(w==null?void 0:w.tid)!=null&&String(w.tid)===String(f);if(f!=null&&(w==null?void 0:w.tid)!=null&&!E)return!1;if(g&&!E){if(g.allowedPids.has(String(x)))return!0;const $=v(x).name;return!!($&&g.allowedNormNames.has(Jt($)))}return!0},k=new Map,S=w=>{const x=v(w),E=String(x.id);return k.has(E)||k.set(E,{player_id:x.id,player_name:x.name,game_id:l.id,po:0,assists:0,errors:0,chances:0,dp:0,pb:0,positions:new Set}),k.get(E)},I=new Set;if(c.forEach(w=>{const x=parseInt(w.pid,10);if(isNaN(x)||x<=0||!Array.isArray(w.st)||!_(w,x))return;const E=S(x),$=parseInt(w.st[0],10),D=ri[$]||"";D&&E.positions.add(D),$===1&&I.add(String(E.player_id)),E.po+=parseInt(w.st[2],10)||0,E.assists+=parseInt(w.st[3],10)||0,E.errors+=parseInt(w.st[4],10)||0,E.dp+=parseInt(w.st[5],10)||0}),m.length>0)m.forEach(w=>{const x=parseInt(w.pid,10);if(isNaN(x)||x<=0||!Array.isArray(w.st)||!_(w,x))return;const E=S(x);E.positions.add("キャッチャー"),E.pb+=parseInt(w.st[0],10)||0});else if(I.size===1&&u.cd){const w=Array.from(I)[0],x=k.get(w);x&&(x.pb+=Nd(u,b,h))}k.forEach(w=>{w.chances=w.po+w.assists+w.errors,w.positions=Array.from(w.positions),d.push(w)})}),d}function ni(e,t){return e?t==="pitcher"?(e.outs||0)>0||(e.batters_faced||0)>0:t==="fielder"?(e.chances||0)>0||(e.pb||0)>0||(e.dp||0)>0||Array.isArray(e.positions)&&e.positions.length>0:(e.plate_appearances||0)>0||(e.at_bats||0)>0:!1}function yr(e){const t=e==="pitcher"?Kt.pStats:e==="fielder"?Kt.fStats:Kt.bStats,n=new Set,a=new Map;(t||[]).forEach(o=>{ni(o,e)&&(n.add(String(o.player_id)),o.player_name&&a.set(String(o.player_id),o.player_name))});const s=new Map((ut||[]).map(o=>[String(o.id),o])),r=Array.from(n).map(o=>s.get(o)||{id:o,name:a.get(o)||"不明"}).sort((o,i)=>o.name.localeCompare(i.name));return{activeIds:n,players:r}}function xr(e="all"){var t,n;if(e==="all"||e==="ps"){const a=document.getElementById("ps-player");if(a){const s=((t=document.getElementById("ps-role"))==null?void 0:t.value)||"batter",{activeIds:r,players:o}=yr(s),i=a.value;a.innerHTML=o.map(d=>`<option value="${d.id}">${Q(d.name)}</option>`).join(""),i&&r.has(String(i))&&(a.value=i)}}if(e==="all"||e==="comp"){const a=document.getElementById("comp-players-list");if(a){const s=((n=document.getElementById("comp-role"))==null?void 0:n.value)||"batter",{players:r}=yr(s),o=new Set(Array.from(document.querySelectorAll(".comp-player-cb:checked")).map(i=>i.value));a.innerHTML=r.length===0?'<div class="col-span-full text-xs text-gray-400">対象条件に出場した選手データがありません</div>':r.map(i=>`<label class="flex items-center space-x-1 cursor-pointer"><input type="checkbox" value="${i.id}" class="comp-player-cb rounded text-blue-600" ${o.has(String(i.id))?"checked":""}><span>${Q(i.name)}</span></label>`).join("")}}}function Pd(e,t,n){document.getElementById("summary-games").textContent=e.length;const a=t.reduce((u,c)=>u+(c.at_bats||0),0),s=t.reduce((u,c)=>u+(c.hits||0),0),r=a>0?(s/a).toFixed(3).replace(/^0/,""):".000";document.getElementById("summary-avg").textContent=r;const o=t.reduce((u,c)=>u+(c.runs||0),0);document.getElementById("summary-runs").textContent=o;const i=n.reduce((u,c)=>u+(c.earned_runs||0),0),d=n.reduce((u,c)=>u+(c.outs||0),0),l=d>0?(i*7/(d/3)).toFixed(2):"0.00";document.getElementById("summary-era").textContent=l,Od(e,t,n)}let Eo=!1;function ts(){return Eo||window.Chart?Promise.resolve():new Promise((e,t)=>{const n=document.createElement("script");n.src="https://cdn.jsdelivr.net/npm/chart.js",n.onload=()=>{Eo=!0,e()},n.onerror=t,document.head.appendChild(n)})}async function Od(e,t,n){await ts(),Object.values(Ca).forEach(w=>w.destroy()),Ca={};const a={};e.forEach(w=>{const x=w.date?w.date.split("T")[0]:"";if(!x)return;const E=x.substring(0,7);a[E]||(a[E]={atBats:0,hits:0,runs:0,strikeOuts:0,hitsAllowed:0,walksAllowed:0,strikes:0,pitchCount:0,earnedRuns:0,outs:0})}),t.forEach(w=>{const x=e.find($=>$.id===w.game_id);if(!x||!x.date)return;const E=x.date.split("T")[0].substring(0,7);a[E]&&(a[E].atBats+=w.at_bats||0,a[E].hits+=w.hits||0,a[E].runs+=w.runs||0)}),n.forEach(w=>{const x=e.find($=>$.id===w.game_id);if(!x||!x.date)return;const E=x.date.split("T")[0].substring(0,7);a[E]&&(a[E].strikeOuts+=w.strike_outs||0,a[E].hitsAllowed+=w.hits_allowed||0,a[E].walksAllowed+=w.walks_allowed||0,a[E].strikes+=w.strikes||0,a[E].pitchCount+=w.pitch_count||0,a[E].earnedRuns+=w.earned_runs||0,a[E].outs+=w.outs||0)});const s=Object.keys(a).sort();let r=0,o=0,i=0,d=0;const l=[],u=[],c=[],m=[],g=[],b=[],h=[],f=[];s.forEach(w=>{r+=a[w].atBats,o+=a[w].hits,l.push(r>0?o/r:0),u.push(a[w].runs),c.push(a[w].strikeOuts),m.push(a[w].hitsAllowed),g.push(a[w].walksAllowed),b.push(a[w].pitchCount>0?(a[w].strikes/a[w].pitchCount*100).toFixed(1):0);const x=a[w].earnedRuns,$=a[w].outs/3;f.push($>0?x*7/$:0),i+=a[w].earnedRuns,d+=a[w].outs;const D=d/3;h.push(D>0?i*7/D:0)}),Ca.batting=new window.Chart(document.getElementById("chart-batting-monthly").getContext("2d"),{type:"bar",data:{labels:s,datasets:[{label:"月間得点",type:"bar",data:u,backgroundColor:"rgba(75, 192, 192, 0.6)",yAxisID:"y"},{label:"累積打率",type:"line",data:l,borderColor:"rgba(255, 99, 132, 1)",yAxisID:"y1"}]},options:{responsive:!0,scales:{y:{position:"left",beginAtZero:!0},y1:{position:"right",beginAtZero:!0,min:0,max:1}}}}),Ca.pitching=new window.Chart(document.getElementById("chart-pitching-monthly").getContext("2d"),{type:"bar",data:{labels:s,datasets:[{label:"奪三振",data:c,backgroundColor:"rgba(54, 162, 235, 0.6)"},{label:"被安打",data:m,backgroundColor:"rgba(255, 159, 64, 0.6)"},{label:"与四死球",data:g,backgroundColor:"rgba(255, 205, 86, 0.6)"},{label:"S率(%)",type:"line",data:b,borderColor:"rgba(153, 102, 255, 1)",yAxisID:"y1"},{label:"累積防御率",type:"line",data:h,borderColor:"rgba(255, 99, 132, 1)",yAxisID:"y2"},{label:"月別防御率",type:"line",data:f,borderColor:"rgba(75, 192, 192, 1)",borderDash:[5,5],yAxisID:"y2"}]},options:{responsive:!0,scales:{y:{position:"left",beginAtZero:!0},y1:{position:"right",beginAtZero:!0,min:0,max:100,grid:{drawOnChartArea:!1}},y2:{position:"right",beginAtZero:!0,grid:{drawOnChartArea:!1}}}}});const p=[],y=[],v=[],_=[],k=[];let S=0,I=0;e.forEach((w,x)=>{const E=w.date?w.date.split("T")[0]:"",{tr:$,or:D,isAntsFirst:O}=Hr(w),M=O?w.team_first:w.team_second,N=O?w.team_second:w.team_first,F=w.title||w.category||"試合";k.push({date:E,title:F,myTeam:M||"自チーム",oppTeam:N||"相手チーム",tr:$,or:D,isAntsFirst:O}),y.push($),v.push(-D),$>D&&S++,I++,_.push(I>0?(S/I*100).toFixed(1):0),p.push([E?E.substring(5):`G${x+1}`,N||""])}),Ca.games=new window.Chart(document.getElementById("chart-games-wl").getContext("2d"),{type:"bar",data:{labels:p,datasets:[{label:"得点",data:y,backgroundColor:"rgba(75, 192, 192, 0.8)"},{label:"失点",data:v,backgroundColor:"rgba(255, 99, 132, 0.8)"},{label:"累積勝率(%)",type:"line",data:_,borderColor:"rgba(255, 205, 86, 1)",yAxisID:"y1"}]},options:{responsive:!0,plugins:{tooltip:{callbacks:{title:function(w){if(!w.length)return"";const x=w[0].dataIndex,E=k[x];return E?`${E.date} 【${E.title}】
${E.myTeam} vs ${E.oppTeam}`:""},label:function(w){const x=w.dataIndex,E=k[x],$=w.dataset.label||"";return $==="得点"?`得点 (${(E==null?void 0:E.myTeam)||"自チーム"}): ${w.raw} 点`:$==="失点"?`失点 (${(E==null?void 0:E.oppTeam)||"相手チーム"}): ${Math.abs(w.raw)} 点`:$==="累積勝率(%)"?`累積勝率: ${w.raw} %`:`${$}: ${w.raw}`}}}},scales:{x:{stacked:!0,ticks:{font:{size:10}}},y:{stacked:!0,position:"left"},y1:{position:"right",beginAtZero:!0,min:0,max:100}}}})}function Is(e){let t=0,n=0,a=0,s=0,r=0,o=0,i=0,d=0,l=0,u=0,c=0,m=0,g=0,b=0,h=0,f=0,p=0;e.forEach(F=>{const T=F.plate_appearances||0,L=F.at_bats||0,B=F.hits||0,A=F.doubles||0,H=F.triples||0,G=F.home_runs||0,U=F.walks||0,V=F.hit_by_pitch||0,R=F.strike_outs||F.strikeouts||0,J=F.sacrifice_flies||F.sac_flies||0,j=F.sacrifice_hits||F.sac_bunts||0,se=F.runs_batted_in||0,ae=F.runs||0,fe=F.stolen_bases||0;t+=T,n+=L,a+=B,m+=A,g+=H,c+=G,d+=U,l+=V,u+=R,b+=J,h+=j,r+=se,o+=ae,i+=fe,f+=F.scoring_position_at_bats||0,p+=F.scoring_position_hits||0;const Re=(F.singles!==void 0?F.singles:Math.max(0,B-A-H-G))*1+A*2+H*3+G*4,ie=Re>0?Re:F.total_bases||0;s+=ie});const y=n>0?a/n:0,v=Math.round(y*1e3)/1e3,_=f>0?p/f:0,k=f>0?Math.round(_*1e3)/1e3:0,S=f>0?k:-1,I=f>0?k.toFixed(3).replace(/^0/,""):"-",w=n+d+l+b,x=w>0?(a+d+l)/w:t>0?(a+d+l)/t:0,E=Math.round(x*1e3)/1e3,$=n>0?s/n:0,D=Math.round($*1e3)/1e3,O=Math.round((E+D)*1e3)/1e3,M=a+d+l,N=M>0?o/M:0;return{pa:t,ab:n,h:a,doubles:m,triples:g,hr:c,tb:s,sf:b,sh:h,bb:d,hbp:l,rbi:r,r:o,sb:i,so:u,ob:M,spAb:f,spH:p,spAvg:S,spAvgVal:k,spAvgStr:I,avg:v,obp:E,slg:D,ops:O,runRate:N,avgStr:v.toFixed(3).replace(/^0/,""),obpStr:E.toFixed(3).replace(/^0/,""),slgStr:D.toFixed(3).replace(/^0/,""),opsStr:O.toFixed(3),runRateStr:M>0?(N*100).toFixed(1)+"%":"0.0%",bbRate:t>0?(d+l)/t:0,soRate:t>0?u/t:0}}function Ss(e){let t=0,n=0,a=0,s=0,r=0,o=0,i=0,d=0,l=0,u=0;e.forEach(f=>{t+=f.outs||0,n+=f.earned_runs||0,a+=f.hits_allowed||0,s+=(f.walks_allowed||0)+(f.hit_batters||0),r+=f.strike_outs||0,o+=f.batters_faced||0,i+=f.pitch_count||0,d+=f.strikes||0,l+=f.wins||0,u+=f.losses||0});const c=t/3,m=c>0?n*7/c:0,g=c>0?(a+s)/c:0,b=c>0?r*7/c:0,h=c>0?s*7/c:0;return{outs:t,er:n,h:a,bb:s,so:r,bf:o,pc:i,st:d,wins:l,losses:u,era:m,whip:g,k7:b,bb7:h,eraStr:m.toFixed(2),whipStr:g.toFixed(2),k7Str:b.toFixed(2),bb7Str:h.toFixed(2),kRate:o>0?r/o:0,bbRate:o>0?s/o:0,kbb:s>0?r/s:r>0?99.9:0,sRate:i>0?d/i:0}}function jr(e){let t=0,n=0,a=0,s=0,r=0,o=0;const i=new Set;(e||[]).forEach(g=>{o++,t+=g.po||0,n+=g.assists||0,a+=g.errors||0,s+=g.pb||0,r+=g.dp||0,Array.isArray(g.positions)&&g.positions.forEach(b=>i.add(b))});const d=t+n+a,l=d>0?(t+n)/d:0,u=d>0?Math.round(l*1e3)/1e3:-1,c=d>0?Math.round(l*1e3)/1e3:0,m=d>0?c.toFixed(3).replace(/^0/,""):"-";return{games:o,chances:d,po:t,a:n,e:a,pb:s,dp:r,positionsText:Array.from(i).join("・")||"-",fpct:u,fpctVal:c,fpctStr:m}}function xa(e,t){return e==="pitcher"?Ss(t):e==="fielder"?jr(t):Is(t)}async function Ur(){var d,l,u,c,m,g;await ts();const e=((d=document.getElementById("ps-mode"))==null?void 0:d.value)||"single",t=(l=document.getElementById("ps-player"))==null?void 0:l.value,n=((u=document.getElementById("ps-role"))==null?void 0:u.value)||"batter",a=((c=document.getElementById("ps-limit-games"))==null?void 0:c.value)||"5",s=((m=document.getElementById("ps-ma-unit"))==null?void 0:m.value)||"ab",r=parseInt(((g=document.getElementById("ps-ma-window"))==null?void 0:g.value)||"10",10),o=document.getElementById("ps-single-container"),i=document.getElementById("ps-all-container");if(e==="single")if(o==null||o.classList.remove("hidden"),i==null||i.classList.add("hidden"),t)Fd(t,n,a,s,r);else{const b=document.getElementById("ps-highlight-cards");b&&(b.innerHTML=""),vt.rawGraph&&(vt.rawGraph.destroy(),vt.rawGraph=null),vt.maGraph&&(vt.maGraph.destroy(),vt.maGraph=null);const h=document.getElementById("ps-game-count-label");h&&(h.textContent="対象全 0 試合");const f=document.getElementById("ps-game-tbody");f&&(f.innerHTML='<tr><td colspan="19" class="p-4 text-center text-gray-500">対象条件に出場した選手データがありません</td></tr>')}else o==null||o.classList.add("hidden"),i==null||i.classList.remove("hidden"),Gd(n,a,s,r)}function ai(e,t){const{games:n,bStats:a,pStats:s,fStats:r}=Kt;return(t==="batter"?a:t==="pitcher"?s:r||[]).filter(d=>d.player_id==e&&ni(d,t)).map(d=>{const l=n.find(u=>u.id===d.game_id);return{date:At(l==null?void 0:l.date)||(l==null?void 0:l.date)||"",game:l,stats:d}}).filter(d=>d.date).sort((d,l)=>{var u,c;return d.date.localeCompare(l.date)||(((u=d.game)==null?void 0:u.id)||0)-(((c=l.game)==null?void 0:c.id)||0)})}function Fd(e,t,n,a,s){var c,m;const r=((c=ut.find(g=>g.id==e))==null?void 0:c.name)||((m=(Kt.fStats||[]).find(g=>g.player_id==e))==null?void 0:m.player_name)||"選手",o=ai(e,t),i=xa(t,o.map(g=>g.stats));let d=[...o];if(n!=="all"){const g=parseInt(n,10);d.length>g&&(d=d.slice(d.length-g))}const l=xa(t,d.map(g=>g.stats));Hd(r,t,l,i,d);const u=si(d,t,a,s);qd(r,t,d),jd(r,t,u,a,s),Ud(t,d)}function Hd(e,t,n,a,s){const r=document.getElementById("ps-highlight-cards");if(r){if(t==="batter"){const o=n.avg-a.avg,i=(o>=0?"+":"")+o.toFixed(3).replace(/^0/,""),d=o>=.03,l=o<=-.05,u=d?"🔥 好調":l?"❄️ 不調":"⚖️ 安定",c=d?"bg-red-100 text-red-700 border-red-200":l?"bg-blue-100 text-blue-700 border-blue-200":"bg-gray-100 text-gray-700 border-gray-200";let m=0;for(let g=s.length-1;g>=0;g--){const b=s[g].stats.hits||0,h=s[g].stats.at_bats||0;if(b>0)m++;else if(h>0)break}r.innerHTML=`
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
                <div class="text-xs text-gray-500 mt-0.5 truncate" title="${Q(n.positionsText)}">${Q(n.positionsText)}</div>
            </div>
        `}}}function si(e,t,n,a){var r,o,i,d,l,u;const s=[];if(e.length===0)return s;if(n==="game")for(let c=0;c<e.length;c++){const m=Math.max(0,c-a+1),g=e.slice(m,c+1),b=g.map(y=>y.stats),h=xa(t,b),f=e[c],p=Ue((r=f.game)==null?void 0:r.team_first)?(o=f.game)==null?void 0:o.team_second:(i=f.game)==null?void 0:i.team_first;s.push({label:`${f.date.substring(5)} vs ${p||""}`,date:f.date,windowSpan:`${m+1}〜${c+1}試合目 (${g.length}試合)`,calc:h,stats:b})}else for(let c=0;c<e.length;c++){let m=0;const g=[];for(let y=c;y>=0;y--){g.unshift(e[y]);const v=t==="batter"?e[y].stats.at_bats||0:t==="fielder"?e[y].stats.chances||0:1;if(m+=v,m>=a)break}const b=g.map(y=>y.stats),h=xa(t,b),f=e[c],p=Ue((d=f.game)==null?void 0:d.team_first)?(l=f.game)==null?void 0:l.team_second:(u=f.game)==null?void 0:u.team_first;s.push({label:`${f.date.substring(5)} vs ${p||""}`,date:f.date,windowSpan:t==="batter"?`直近 ${h.ab} 打数`:t==="fielder"?`直近 ${h.chances} 機会`:`直近 ${g.length} 登板`,calc:h,stats:b})}return s}function qd(e,t,n){vt.rawGraph&&vt.rawGraph.destroy();const a=document.getElementById("chart-ps-raw-stats");if(!a||n.length===0)return;const s=[],r=[];let o=[];n.forEach(i=>{var u,c,m;o.push(i.stats);const d=Ue((u=i.game)==null?void 0:u.team_first)?(c=i.game)==null?void 0:c.team_second:(m=i.game)==null?void 0:m.team_first;s.push(`${i.date.substring(5)} vs ${d||""}`);const l=xa(t,o);r.push(l)}),t==="batter"?vt.rawGraph=new window.Chart(a.getContext("2d"),{type:"line",data:{labels:s,datasets:[{label:"累積打率",data:r.map(i=>i.avg),borderColor:"#ef4444",backgroundColor:"#ef4444",tension:.2},{label:"累積出塁率",data:r.map(i=>i.obp),borderColor:"#3b82f6",backgroundColor:"#3b82f6",tension:.2},{label:"累積OPS",data:r.map(i=>i.ops),borderColor:"#8b5cf6",backgroundColor:"#8b5cf6",borderDash:[4,4],tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"top"}},scales:{y:{min:0,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}}):t==="pitcher"?vt.rawGraph=new window.Chart(a.getContext("2d"),{type:"line",data:{labels:s,datasets:[{label:"累積防御率",data:r.map(i=>i.era),borderColor:"#ef4444",backgroundColor:"#ef4444",tension:.2},{label:"累積WHIP",data:r.map(i=>i.whip),borderColor:"#3b82f6",backgroundColor:"#3b82f6",tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"top"}},scales:{y:{min:0,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}}):vt.rawGraph=new window.Chart(a.getContext("2d"),{type:"line",data:{labels:s,datasets:[{label:"累積守備率",data:r.map(i=>i.fpctVal),borderColor:"#4f46e5",backgroundColor:"#4f46e5",tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"top"}},scales:{y:{min:0,max:1,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}})}function jd(e,t,n,a,s){const r=document.getElementById("ps-ma-graph-subtitle");if(r){const d=a==="ab"?t==="fielder"?"守備機会":"打数/登板":"試合";r.textContent=`(${e} - 直近${s}${d}移動平均)`}vt.maGraph&&vt.maGraph.destroy();const o=n.map(d=>d.label),i=document.getElementById("chart-ps-moving-avg");i&&(t==="batter"?vt.maGraph=new window.Chart(i.getContext("2d"),{type:"line",data:{labels:o,datasets:[{label:"移動平均 打率",data:n.map(d=>d.calc.avg),borderColor:"#ef4444",backgroundColor:"#ef4444",tension:.2},{label:"移動平均 出塁率",data:n.map(d=>d.calc.obp),borderColor:"#3b82f6",backgroundColor:"#3b82f6",tension:.2},{label:"移動平均 OPS",data:n.map(d=>d.calc.ops),borderColor:"#8b5cf6",backgroundColor:"#8b5cf6",borderDash:[4,4],tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"top"}},scales:{y:{min:0,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}}):t==="pitcher"?vt.maGraph=new window.Chart(i.getContext("2d"),{type:"line",data:{labels:o,datasets:[{label:"移動平均 防御率",data:n.map(d=>d.calc.era),borderColor:"#ef4444",backgroundColor:"#ef4444",tension:.2},{label:"移動平均 WHIP",data:n.map(d=>d.calc.whip),borderColor:"#3b82f6",backgroundColor:"#3b82f6",tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"top"}},scales:{y:{min:0,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}}):vt.maGraph=new window.Chart(i.getContext("2d"),{type:"line",data:{labels:o,datasets:[{label:"移動平均 守備率",data:n.map(d=>d.calc.fpctVal),borderColor:"#4f46e5",backgroundColor:"#4f46e5",tension:.2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"top"}},scales:{y:{min:0,max:1,ticks:{font:{size:10}}},x:{ticks:{font:{size:10},maxRotation:45}}}}}))}function Ud(e,t){const n=document.getElementById("ps-game-thead"),a=document.getElementById("ps-game-tbody"),s=document.getElementById("ps-game-count-label");if(!n||!a)return;s&&(s.textContent=`対象全 ${t.length} 試合（最新順）`);const r=[...t].reverse();e==="batter"?(n.innerHTML=`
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
        `,a.innerHTML=r.map(o=>{var L,B,A,H,G;const i=o.stats,d=Ue((L=o.game)==null?void 0:L.team_first)?(B=o.game)==null?void 0:B.team_second:(A=o.game)==null?void 0:A.team_first,l=i.plate_appearances||0,u=i.at_bats||0,c=i.hits||0,m=i.doubles||0,g=i.triples||0,b=i.home_runs||0,h=i.singles!==void 0?i.singles:Math.max(0,c-m-g-b),f=i.runs_batted_in||0,p=i.runs||0,y=i.walks||0,v=i.hit_by_pitch||0,_=i.strikeouts||i.strike_outs||0,k=i.sacrifice_flies||i.sac_flies||0,S=(i.sacrifice_hits||i.sac_bunts||0)+k,I=i.stolen_bases||0,w=i.errors??(((G=(H=Kt.fStats)==null?void 0:H.find(U=>U.player_id==i.player_id&&U.game_id==i.game_id))==null?void 0:G.errors)||0),x=u>0?(c/u).toFixed(3).replace(/^0/,""):".000",E=u+y+v+k,$=E>0?(c+y+v)/E:l>0?(c+y+v)/l:0,D=Math.round($*1e3)/1e3;D.toFixed(3).replace(/^0/,"");const O=h+m*2+g*3+b*4,M=O>0?O:i.total_bases||0,N=u>0?M/u:0,F=Math.round(N*1e3)/1e3;F.toFixed(3).replace(/^0/,"");const T=(Math.round((D+F)*1e3)/1e3).toFixed(3);return`
                <tr class="hover:bg-gray-50">
                    <td class="p-2 border font-bold">${o.date}</td>
                    <td class="p-2 border">${d||"不明"}</td>
                    <td class="p-2 border text-center">${l}</td>
                    <td class="p-2 border text-center font-bold">${u}</td>
                    <td class="p-2 border text-center text-green-600 font-bold ${c>0?"bg-green-50":""}">${c}</td>
                    <td class="p-2 border text-center">${h}</td>
                    <td class="p-2 border text-center">${m}</td>
                    <td class="p-2 border text-center">${g}</td>
                    <td class="p-2 border text-center text-red-600 font-bold ${b>0?"bg-red-50":""}">${b}</td>
                    <td class="p-2 border text-center font-bold">${f}</td>
                    <td class="p-2 border text-center">${p}</td>
                    <td class="p-2 border text-center">${y}</td>
                    <td class="p-2 border text-center">${v}</td>
                    <td class="p-2 border text-center text-gray-500">${_}</td>
                    <td class="p-2 border text-center">${S}</td>
                    <td class="p-2 border text-center">${I}</td>
                    <td class="p-2 border text-center text-gray-500">${w}</td>
                    <td class="p-2 border text-center font-black text-red-600">${x}</td>
                    <td class="p-2 border text-center font-bold text-purple-700 bg-purple-50">${T}</td>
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
        `,a.innerHTML=r.map(o=>{var I,w,x;const i=o.stats,d=Ue((I=o.game)==null?void 0:I.team_first)?(w=o.game)==null?void 0:w.team_second:(x=o.game)==null?void 0:x.team_first,l=i.outs||0,u=`${Math.floor(l/3)}${l%3!==0?"."+l%3:""}`,c=i.pitch_count||0,m=i.strikes||0,g=i.hits_allowed||0,b=i.home_runs_allowed||0,h=i.walks_allowed||0,f=i.hit_batters||0,p=i.strike_outs||0,y=i.runs_allowed||0,v=i.earned_runs||0,_=l/3,k=_>0?(v*7/_).toFixed(2):"0.00",S=_>0?((g+h)/_).toFixed(2):"0.00";return`
                <tr class="hover:bg-gray-50">
                    <td class="p-2 border font-bold">${o.date}</td>
                    <td class="p-2 border">${d||"不明"}</td>
                    <td class="p-2 border text-center font-bold">${u}</td>
                    <td class="p-2 border text-center">${c} (${m})</td>
                    <td class="p-2 border text-center">${g}</td>
                    <td class="p-2 border text-center text-red-600">${b}</td>
                    <td class="p-2 border text-center">${h}</td>
                    <td class="p-2 border text-center">${f}</td>
                    <td class="p-2 border text-center text-green-600 font-bold">${p}</td>
                    <td class="p-2 border text-center text-red-600">${y}</td>
                    <td class="p-2 border text-center text-red-600 font-bold">${v}</td>
                    <td class="p-2 border text-center font-black text-red-600">${k}</td>
                    <td class="p-2 border text-center font-bold text-blue-600">${S}</td>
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
        `,a.innerHTML=r.map(o=>{var u,c,m;const i=o.stats,d=Ue((u=o.game)==null?void 0:u.team_first)?(c=o.game)==null?void 0:c.team_second:(m=o.game)==null?void 0:m.team_first,l=jr([i]);return`
                <tr class="hover:bg-gray-50">
                    <td class="p-2 border font-bold">${o.date}</td>
                    <td class="p-2 border">${Q(d||"不明")}</td>
                    <td class="p-2 border text-xs">${Q(l.positionsText)}</td>
                    <td class="p-2 border text-center font-bold">${l.chances}</td>
                    <td class="p-2 border text-center">${l.po}</td>
                    <td class="p-2 border text-center">${l.a}</td>
                    <td class="p-2 border text-center ${l.e>0?"text-red-600 font-bold bg-red-50":""}">${l.e}</td>
                    <td class="p-2 border text-center ${l.pb>0?"text-amber-700 font-bold bg-amber-50":""}">${l.pb}</td>
                    <td class="p-2 border text-center">${l.dp}</td>
                    <td class="p-2 border text-center font-black text-indigo-700 bg-indigo-50">${l.fpctStr}</td>
                </tr>
            `}).join(""))}function Gd(e,t,n,a){const s=document.getElementById("ps-all-title"),r=document.getElementById("ps-all-subtitle"),o=document.getElementById("ps-all-thead"),i=document.getElementById("ps-all-tbody");if(!o||!i)return;const d=t==="all"?"全試合":`直近 ${t} 試合`,l=e==="batter"?"打撃":e==="pitcher"?"投手":"守備",u=n==="ab"?e==="fielder"?"守備機会":"打数/登板":"試合";s&&(s.textContent=`👥 全選手成績一覧 (${l})`),r&&(r.textContent=`対象: ${d} / 移動平均: 直近${a}${u} (各列クリックでソート)`);const{players:c}=yr(e),m=c.map(h=>{const f=ai(h.id,e);if(f.length===0)return null;let p=[...f];if(t!=="all"){const k=parseInt(t,10);p.length>k&&(p=p.slice(p.length-k))}const y=xa(e,p.map(k=>k.stats)),v=si(p,e,n,a),_=v.length>0?v[v.length-1].calc:y;return{player:h,name:h.name,gameCount:p.length,calcPeriod:y,latestMa:_,ab:y.ab,h:y.h,hr:y.hr,rbi:y.rbi,r:y.r,bb:(y.bb||0)+(y.hbp||0),avg:y.avg,obp:y.obp,slg:y.slg,ops:y.ops,runRate:y.runRate,maAvg:_.avg,maOps:_.ops,outs:y.outs,so:y.so,pBb:y.bb,wins:y.wins,losses:y.losses,era:y.era,whip:y.whip,maEra:_.era,maWhip:_.whip,chances:y.chances,po:y.po,a:y.a,e:y.e,pb:y.pb,dp:y.dp,fpct:y.fpct,maFpct:_.fpct}}).filter(Boolean),g=sa[e];m.sort((h,f)=>{let p=h[g.key],y=f[g.key];return p===void 0&&(p=0),y===void 0&&(y=0),typeof p=="string"?g.order==="asc"?p.localeCompare(y):y.localeCompare(p):g.order==="asc"?p-y:y-p});const b=h=>g.key===h?g.order==="asc"?" ▲":" ▼":"";e==="batter"?(o.innerHTML=`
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
                <td class="p-2 border font-bold text-gray-800">${Q(h.player.name)}</td>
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
                <td class="p-2 border font-bold text-gray-800">${Q(h.player.name)}</td>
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
                <td class="p-2 border font-bold text-gray-800">${Q(h.player.name)}</td>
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
        `).join("")),o.querySelectorAll("th[data-ps-sort]").forEach(h=>{h.addEventListener("click",()=>{const f=h.dataset.psSort;sa[e].key===f?sa[e].order=sa[e].order==="asc"?"desc":"asc":(sa[e].key=f,sa[e].order=f==="era"||f==="whip"||f==="maEra"||f==="maWhip"||f==="e"||f==="pb"||f==="name"?"asc":"desc"),Ur()})})}function Vd(){var u,c,m,g,b,h;const e=((u=document.getElementById("ps-mode"))==null?void 0:u.value)||"single",t=((c=document.getElementById("ps-role"))==null?void 0:c.value)||"batter",n=(m=document.getElementById("ps-player"))==null?void 0:m.value,a=((g=ut.find(f=>f.id==n))==null?void 0:g.name)||"全選手";let s="\uFEFF",r=`ants_stats_${e}_${t}_${a}_${new Date().toISOString().substring(0,10)}.csv`,o=null;if(e==="single"?o=(b=document.querySelector("#ps-game-tbody"))==null?void 0:b.closest("table"):o=(h=document.querySelector("#ps-all-tbody"))==null?void 0:h.closest("table"),!o){alert("出力対象のテーブルが見つかりません。");return}Array.from(o.querySelectorAll("tr")).forEach(f=>{const y=Array.from(f.querySelectorAll("th, td")).map(v=>`"${v.textContent.trim().replace(/"/g,'""')}"`).join(",");s+=y+`
`});const d=new Blob([s],{type:"text/csv;charset=utf-8;"}),l=document.createElement("a");l.href=URL.createObjectURL(d),l.download=r,l.click(),URL.revokeObjectURL(l.href)}function Gr(){const{games:e,bStats:t,pStats:n,fStats:a}=Kt,s=e?e.length:0,r=ma(le.regulationPaMultiplier),o=Math.round(s*r),i=document.getElementById("ranking-summary-info");i&&(i.textContent=`対象試合: ${s}試合 / 規定打席: ${o}打席 (試合数×${r})`);const d=document.getElementById("ranking-mode-note");d&&(d.textContent=$s?`※規定打席＝対象試合数×${r}打席（規定到達者を上位、規定未満を薄グレー網掛けで下段に表示）`:`※規定打席を考慮せず全打者を合算順位で表示中（規定打席＝対象試合数×${r}打席）`);const l={},u={},c={};t.forEach(m=>{l[m.player_id]||(l[m.player_id]=[]),l[m.player_id].push(m)}),n.forEach(m=>{u[m.player_id]||(u[m.player_id]=[]),u[m.player_id].push(m)}),(a||[]).forEach(m=>{c[m.player_id]||(c[m.player_id]=[]),c[m.player_id].push(m)}),ps.batter=Object.keys(l).map(m=>{var b;const g=Is(l[m]);return{name:((b=ut.find(h=>h.id==m))==null?void 0:b.name)||"不明",...g,meetsRegulation:g.pa>=o}}).filter(m=>m.pa>0),ps.pitcher=Object.keys(u).map(m=>{var g;return{name:((g=ut.find(b=>b.id==m))==null?void 0:g.name)||"不明",...Ss(u[m])}}).filter(m=>m.outs>0),ps.fielder=Object.keys(c).map(m=>{var f,p;const g=c[m],b=jr(g);return{name:((f=ut.find(y=>y.id==m))==null?void 0:f.name)||((p=g[0])==null?void 0:p.player_name)||"不明",...b}}).filter(m=>m.chances>0||m.pb>0||m.dp>0),gs("batter"),gs("pitcher"),gs("fielder")}function Wd(e,t){On[e].key===t?On[e].order=On[e].order==="asc"?"desc":"asc":(On[e].key=t,t==="era"||t==="whip"||t==="bb7"||t==="bbRate"||t==="e"||t==="pb"||t==="name"?On[e].order="asc":On[e].order="desc"),gs(e)}function gs(e){const t=On[e],n=ps[e];if(n.sort((s,r)=>{if(e==="batter"&&$s&&s.meetsRegulation!==r.meetsRegulation)return s.meetsRegulation?-1:1;if(e==="batter"&&t.key==="spAvg"){const l=(s.spAb||0)>0,u=(r.spAb||0)>0;if(l!==u)return l?-1:1}let o=s[t.key],i=r[t.key];if(typeof o=="string")return t.order==="asc"?o.localeCompare(i):i.localeCompare(o);const d=t.order==="asc"?o-i:i-o;return d!==0?d:e==="batter"&&t.key==="spAvg"?(r.spAb||0)-(s.spAb||0):e==="fielder"&&t.key==="fpct"?(r.chances||0)-(s.chances||0):0}),e==="batter"){const s=document.getElementById("ranking-batter-tbody");if(s)if(n.length===0)s.innerHTML='<tr><td colspan="16" class="p-4 text-center text-gray-500">該当する選手データがありません</td></tr>';else{const r="background-image: repeating-linear-gradient(135deg, #f3f4f6 0px, #f3f4f6 6px, #e5e7eb 6px, #e5e7eb 12px);";let o=!1;s.innerHTML=n.map(i=>{const d=$s&&!i.meetsRegulation,l=d&&!o;d&&(o=!0);const u=d?`border-b text-gray-500 ${l?"border-t-2 border-t-gray-300":""}`:"border-b hover:bg-gray-50",c=d?`style="${r}"`:"",m=d?'<span class="ml-1 text-[10px] font-normal px-1 py-0.5 rounded bg-gray-300/80 text-gray-700">規定未満</span>':"",g=d?"font-bold text-gray-600":"font-bold text-red-600",b=d?"font-bold text-gray-600":"font-bold text-amber-700",h=d?"font-bold text-gray-600":"text-purple-700 font-bold bg-purple-50",f=d?"text-gray-600":"text-blue-600",p=d?"text-gray-600":"text-teal-600",y=`<td class="p-2 whitespace-nowrap ${b}" title="得点圏: ${i.spH}安打 / ${i.spAb}打数">${i.spAvgStr}${i.spAb>0?`<span class="ml-1 text-[10px] font-normal text-gray-500">(${i.spH}/${i.spAb})</span>`:""}</td>`;return`<tr class="${u}" ${c}><td class="p-2 font-bold">${Q(i.name)}${m}</td><td class="p-2">${i.pa}</td><td class="p-2">${i.ab}</td><td class="p-2 ${g}">${i.avgStr}</td>${y}<td class="p-2 ${h}">${i.opsStr}</td><td class="p-2 ${f}">${i.obpStr}</td><td class="p-2 ${p}">${i.slgStr}</td><td class="p-2">${i.h}</td><td class="p-2">${i.tb}</td><td class="p-2">${i.bb}</td><td class="p-2">${i.hbp}</td><td class="p-2">${i.rbi}</td><td class="p-2">${i.r}</td><td class="p-2">${i.sb}</td><td class="p-2">${i.hr}</td></tr>`}).join("")}}else if(e==="pitcher"){const s=document.getElementById("ranking-pitcher-tbody");s&&(s.innerHTML=n.length===0?'<tr><td colspan="12" class="p-4 text-center text-gray-500">該当する選手データがありません</td></tr>':n.map(r=>`<tr class="border-b hover:bg-gray-50"><td class="p-2 font-bold">${Q(r.name)}</td><td class="p-2 text-green-700 font-bold">${r.wins}</td><td class="p-2 text-red-600 font-bold">${r.losses}</td><td class="p-2">${r.outs}</td><td class="p-2 text-red-600 font-bold">${r.era.toFixed(2)}</td><td class="p-2">${r.whip.toFixed(2)}</td><td class="p-2">${r.k7.toFixed(2)}</td><td class="p-2">${r.bb7.toFixed(2)}</td><td class="p-2">${r.kRate.toFixed(3)}</td><td class="p-2">${r.bbRate.toFixed(3)}</td><td class="p-2">${(r.sRate*100).toFixed(1)}</td><td class="p-2">${r.kbb.toFixed(2)}</td></tr>`).join(""))}else{const s=document.getElementById("ranking-fielder-tbody");s&&(s.innerHTML=n.length===0?'<tr><td colspan="9" class="p-4 text-center text-gray-500">該当する守備データがありません</td></tr>':n.map(r=>`<tr class="border-b hover:bg-gray-50"><td class="p-2 font-bold">${Q(r.name)}</td><td class="p-2">${r.games}</td><td class="p-2 font-semibold">${r.chances}</td><td class="p-2 font-bold text-indigo-700 bg-indigo-50">${r.fpctStr}</td><td class="p-2">${r.po}</td><td class="p-2">${r.a}</td><td class="p-2 ${r.e>0?"text-red-600 font-bold":""}">${r.e}</td><td class="p-2 ${r.pb>0?"text-amber-700 font-bold":""}">${r.pb}</td><td class="p-2">${r.dp}</td></tr>`).join(""))}document.querySelectorAll(`#tab-content-ranking th[data-role="${e}"] span`).forEach(s=>s.textContent="");const a=document.querySelector(`#tab-content-ranking th[data-role="${e}"][data-sort="${t.key}"] span`);a&&(a.textContent=t.order==="asc"?" ▲":" ▼")}async function da(){var m,g,b,h,f;await ts();const e=((m=document.getElementById("comp-role"))==null?void 0:m.value)||"batter",n=(((g=document.getElementById("comp-calc-mode"))==null?void 0:g.value)||"cumulative")==="moving_avg",a=Math.max(1,parseInt((b=document.getElementById("comp-ma-window"))==null?void 0:b.value,10)||5),s=Array.from(document.querySelectorAll(".comp-player-cb:checked")).map(p=>p.value);(h=document.getElementById("comp-window-wrap"))==null||h.classList.toggle("hidden",!n),(f=document.getElementById("comp-ma-note"))==null||f.classList.toggle("hidden",!n),Object.values(sr).forEach(p=>p.destroy()),sr={};const r=document.getElementById("comp-charts-container");if(r&&(r.innerHTML=""),s.length===0)return;const{games:o,bStats:i,pStats:d}=Kt,l=[...new Set(o.map(p=>At(p.date)).filter(Boolean))].sort(),u=["#ef4444","#3b82f6","#10b981","#f59e0b","#8b5cf6","#06b6d4","#ec4899"];(e==="batter"?[{key:"avg",name:"打率"},{key:"ops",name:"OPS"},{key:"obp",name:"出塁率"},{key:"slg",name:"長打率"}]:[{key:"era",name:"防御率"},{key:"whip",name:"WHIP"},{key:"k7",name:"K/7"},{key:"bb7",name:"BB/7"},{key:"sRate",name:"S率(%)"}]).forEach((p,y)=>{const v=`chart-comp-${y}`,_=document.createElement("div");_.className="bg-white p-4 rounded shadow-md relative h-[300px] md:h-[400px]",_.innerHTML=`<canvas id="${v}"></canvas>`,r.appendChild(_);const k=s.map((I,w)=>{var M;const E=(e==="batter"?i:d).filter(N=>N.player_id==I).map(N=>{var F;return{date:At((F=o.find(T=>T.id===N.game_id))==null?void 0:F.date),stats:N}}).filter(N=>N.date).sort((N,F)=>N.date.localeCompare(F.date)),$={};if(n)for(let N=0;N<E.length;N++){const F=E.slice(Math.max(0,N-a+1),N+1).map(B=>B.stats);let L=(e==="batter"?Is(F):Ss(F))[p.key];p.key==="sRate"&&(L=L*100),$[E[N].date]=L}else{const N=[];E.forEach(F=>{N.push(F.stats);let L=(e==="batter"?Is(N):Ss(N))[p.key];p.key==="sRate"&&(L=L*100),$[F.date]=L})}let D=null;const O=l.map(N=>($[N]!==void 0&&(D=$[N]),D));return{label:((M=ut.find(N=>N.id==I))==null?void 0:M.name)||"不明",data:O,borderColor:u[w%u.length],spanGaps:!0,tension:.1}}),S=n?`選手比較・直近${a}試合 移動平均 (${p.name})`:`選手比較・累積 (${p.name})`;sr[v]=new window.Chart(document.getElementById(v).getContext("2d"),{type:"line",data:{labels:l,datasets:k},options:{responsive:!0,maintainAspectRatio:!1,plugins:{title:{display:!0,text:S}}}})})}function Ha(e=null){const t=document.getElementById("setting-home-team-regex-preview");if(!t)return;const n=document.getElementById("setting-default-home-team-regex"),a=e!==null?e:n?n.value:le.homeTeamRegex,s=Ft(a);if(s.empty){t.className="mt-2 text-xs text-red-600 font-bold bg-red-50 border border-red-200 rounded p-2",t.textContent="⚠️ 正規表現を入力してください（空欄のままでは保存できません）";return}if(s.error){t.className="mt-2 text-xs text-red-600 font-bold bg-red-50 border border-red-200 rounded p-2",t.textContent=`⚠️ 正規表現エラー: ${s.error}`;return}const r=s.regex,o=new Set;let i=0;(jt||[]).forEach(l=>{const u=(l.team_first||"").trim(),c=(l.team_second||"").trim(),m=(l.title||"")+(l.category||"");if(u==="ありんこ"||u==="アントス"||c==="ありんこ"||c==="アントス"||m.includes("紅白")||u.includes("紅白")||c.includes("紅白"))return;const g=br(u,r),b=br(c,r);g&&o.add(u),b&&o.add(c),(g&&!b||!g&&b)&&i++});const d=Array.from(o).sort((l,u)=>l.localeCompare(u));if(d.length===0){t.className="mt-2 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded p-2",t.textContent="現在のDB内の試合データには一致するチーム名がありません（例: ありんこアントス@A軍）。";return}t.className="mt-2 text-xs bg-emerald-50 border border-emerald-200 rounded p-2 space-y-1 text-emerald-900",t.innerHTML=`
        <div class="font-bold">✅ 現在のDBで一致: <span class="text-emerald-700">${d.length}チーム / ${i}試合</span></div>
        <div class="flex flex-wrap gap-1.5">${d.map(l=>`<span class="bg-white border border-emerald-300 text-emerald-800 px-2 py-0.5 rounded-full font-semibold">${Q(l)}</span>`).join("")}</div>
    `}async function zd(){const e=document.getElementById("setting-default-home-team-regex"),t=String((e==null?void 0:e.value)??"").trim();if(!t){alert("集計対象チームの正規表現を入力してください。");return}const n=Ft(t);if(n.error){alert(`正規表現に誤りがあります: ${n.error}`);return}e&&(e.value=t);const a={regex:t,_updatedAt:Date.now()};localStorage.setItem("ants_homeTeamRegex",t),le.homeTeamRegex=t,K("集計対象チームのデフォルト正規表現を保存中 (DB同期)...");try{await Fa("homeTeamRegex",a,"DASHBOARD_HOME_TEAM_REGEX",a),Xn(!0,"集計対象チーム正規表現をSupabase DBへ保存・同期しました"),alert(`集計対象チームのデフォルト正規表現を「${t}」に保存し、DBと同期しました。`)}catch(r){console.error("Supabase sync failed",r),Xn(!1,`DB同期に失敗 (このブラウザのみ保存): ${r.message}`),alert("DBへの同期に失敗しましたが、このブラウザには保存されました: "+r.message)}finally{Y()}const s=document.getElementById("db-filter-home-team-regex");s&&(s.value=t),Ha(t),En()}async function Jd(){const e=document.getElementById("setting-regulation-pa-multiplier"),t=parseFloat(e==null?void 0:e.value);if(!Number.isFinite(t)||t<=0)return alert("規定打席数の係数は 0.1 以上の数値を入力してください。");const n=ma(t);e&&(e.value=String(n));const a={multiplier:n,_updatedAt:Date.now()};localStorage.setItem("ants_regulationPaMultiplier",String(n)),le.regulationPaMultiplier=n,K("規定打席係数を保存中 (DB同期)...");try{await Fa("regulationPaMultiplier",a,"DASHBOARD_REGULATION_PA",a),Xn(!0,`規定打席係数 (×${n}) をSupabase DBへ保存・同期しました`),alert(`規定打席係数を「${n}」に保存し、DBと同期しました。`)}catch(s){console.error("Supabase sync failed",s),Xn(!1,`DB同期に失敗 (このブラウザのみ保存): ${s.message}`),alert("DBへの同期に失敗しましたが、このブラウザには保存されました: "+s.message)}finally{Y()}Gr()}async function Yd(){const e=document.getElementById("csv-import-file"),t=document.getElementById("csv-import-type").value,n=document.getElementById("import-result-msg");if(!e.files||e.files.length===0)return alert("CSVファイルを選択してください。");const a=e.files[0],s=new FileReader;s.onload=async r=>{let o=r.target.result;o=o.replace(/^\uFEFF/,""),o=o.replace(/([A-Za-z0-9]+)(\d{3},[^0-9,])/g,`$1
$2`);const i=Td(o);if(i.length<2)return alert("データが空かフォーマットが不正です。");K("データベースへ保存中..."),n.classList.add("hidden");try{const d=new Map,l=new Map,u=[];for(let w=1;w<i.length;w++){const x=i[w];if(x.length<30)continue;const E=parseInt(x[0]),$=parseInt(x[3]);if(isNaN(E)||isNaN($))continue;d.set(E,{id:E,name:x[1]||"不明",uniform_number:x[2]||null});let D=null;if(x[4]&&x[4].trim()){const M=x[4].trim().replace(/\//g,"-"),N=new Date(M);if(isNaN(N.getTime())){const F=M.split("-");if(F.length===3){const T=parseInt(F[0],10),L=parseInt(F[1],10),B=parseInt(F[2],10);!isNaN(T)&&!isNaN(L)&&!isNaN(B)&&(D=`${T}-${String(L).padStart(2,"0")}-${String(B).padStart(2,"0")}`)}}else{const F=N.getFullYear(),T=String(N.getMonth()+1).padStart(2,"0"),L=String(N.getDate()).padStart(2,"0");D=`${F}-${T}-${L}`}}l.set($,{id:$,date:D,team_first:x[5]||null,score:x[6]||null,team_second:x[7]||null,title:x[8]||null,category:x[9]||null,stadium:x[10]||null});const O={player_id:E,game_id:$};t==="batter"?["plate_appearances","at_bats","runs","hits","doubles","triples","home_runs","total_bases","runs_batted_in","stolen_bases","caught_stealing","sacrifice_hits","sacrifice_flies","walks","hit_by_pitch","strike_outs","left_on_base","double_plays","scoring_position_at_bats","scoring_position_hits","go","fo"].forEach((N,F)=>O[N]=parseInt(x[11+F])||0):t==="pitcher"&&["is_starter","wins","losses","saves","holds","qs","outs","pitch_count","strikes","batters_faced","at_bats","hits_allowed","home_runs_allowed","walks_allowed","hit_batters","strike_outs","runs_allowed","earned_runs","wild_pitches","balks","sacrifice_hits_allowed","sacrifice_flies_allowed","go","fo"].forEach((N,F)=>O[N]=parseInt(x[11+F])||0),u.push(O)}const c=Array.from(l.values()),{idMap:m,remappedCount:g,collisionReassignedCount:b}=ii(c),h=new Map;c.forEach(w=>{const x=m.get(w.id)??w.id;h.set(x,{...w,id:x})});const f=new Map;u.forEach(w=>{const x=m.get(w.game_id)??w.game_id;f.set(`${w.player_id}_${x}`,{...w,game_id:x})});const p=Array.from(f.values()),{error:y}=await C.from("players").upsert(Array.from(d.values()));if(y)throw y;const{error:v}=await C.from("games").upsert(Array.from(h.values()));if(v)throw v;const _=t==="batter"?"batter_stats":"pitcher_stats",{error:k}=await C.from(_).upsert(p,{onConflict:"player_id, game_id"});if(k)throw k;const S=[];g>0&&S.push(`既存試合統合: ${g}件`),b>0&&S.push(`別試合ID衝突を新規採番で保護: ${b}件`);const I=S.length>0?` (${S.join(" / ")})`:"";await me("IMPORT_CSV",`成績データ(${t==="batter"?"打者":"投手"})を${p.length}件インポートしました${I}`),n.textContent=`成功: ${p.length} 件のデータをインポートしました${I}。`,n.className="mt-4 text-sm font-bold text-green-600",n.classList.remove("hidden"),e.value="",es()}catch(d){n.textContent=`エラー: ${d.message}`,n.className="mt-4 text-sm font-bold text-red-600",n.classList.remove("hidden")}finally{Y()}},s.readAsText(a)}let _t=null,Ge=null,In=null;const lt={0:"ピッチャー",1:"キャッチャー",2:"ファースト",3:"セカンド",4:"サード",5:"ショート",6:"レフト",7:"センター",8:"ライト",9:"指名打者"},ri={0:"ピッチャー",1:"キャッチャー",2:"ファースト",3:"セカンド",4:"サード",5:"ショート",6:"外野"};function Q(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ve(e,t=null){if(e==null||e==="")return t;if(typeof e!="string")return e;try{return JSON.parse(e)}catch{return t}}function Kd(e){if(!e||isNaN(Number(e)))return"";const t=new Date(Number(e));return isNaN(t.getTime())?"":`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}function fs(e,t=null){const n=t||Ve(e==null?void 0:e.cf,{});return(n==null?void 0:n.date)||(e==null?void 0:e.da)||Kd(e==null?void 0:e.tm)||""}function _o(e){if(!e)return"";const t=String(e).split("T")[0].replace(/\//g,"-").split("-");if(t.length===3){const n=parseInt(t[0],10),a=parseInt(t[1],10),s=parseInt(t[2],10);if(!isNaN(n)&&!isNaN(a)&&!isNaN(s))return`${n}-${a}-${s}`}return e}function Wn(e){if(!e||!e.sc)return"";const t=Ve(e.sc,null);return Array.isArray(t)&&t[1]&&Array.isArray(t[1])&&t[1][0]&&t[1][1]?`${t[1][0][0]}-${t[1][1][0]}`:""}function Wa(e){return e&&(e.disp||e.di||((e.la||e.last||"")+(e.fi||e.first?" "+(e.fi||e.first):"")).trim()||e.na)||"不明"}function oi(e){const t=new Map,n=new Map,a=new Map,s=[],r=[],o=[["選手ID","選手名","背番号","試合ID","日付","先攻チーム","得点","後攻チーム","タイトル","カテゴリ","球場","打席","打数","得点","安打","二塁打","三塁打","本塁打","塁打","打点","盗塁","盗塁死","犠打","犠飛","四球","死球","三振","残塁","併殺打","得点圏打数","得点圏安打","GO","FO"]],i=[["選手ID","選手名","背番号","試合ID","日付","先攻チーム","得点","後攻チーム","タイトル","カテゴリ","球場","先発","勝数","負数","セーブ","ホールド","QS","アウト数","球数","S数","打者","打数","安打","本塁打","四球","死球","三振","失点","自責点","暴投","ボーク","犠打","犠飛","GO","FO"]],d=new Map;Array.isArray(e.fld)&&e.fld.forEach(f=>{const p=parseInt(f.gid,10),y=parseInt(f.pid,10);isNaN(p)||isNaN(y)||y<=0||(d.has(p)||d.set(p,[]),d.get(p).push(f))});const l=new Map;Array.isArray(e.cat)&&e.cat.forEach(f=>{const p=parseInt(f.gid,10),y=parseInt(f.pid,10);isNaN(p)||isNaN(y)||y<=0||(l.has(p)||l.set(p,[]),l.get(p).push(f))});const u=new Map;(Array.isArray(e.game)?e.game:e.game?[e.game]:e.cd&&e.cf?[e]:[]).forEach(f=>{const p=parseInt(f.gid??f._id,10);if(isNaN(p))return;u.set(p,f);const y=Ve(f.cf,{}),v=fs(f,y),_=At(v)||null,k=Wn(f),S=f.tt||(y==null?void 0:y.title)||null,I=f.pa||(y==null?void 0:y.stadi)||null;n.set(p,{id:p,date:_,team_first:f.tn||null,score:k||null,team_second:f.bn||null,title:S,category:f.ca||null,stadium:I}),a.set(p,{gid:p,date:_||"",rawDate:v,tn:f.tn||"",bn:f.bn||"",tt:S||"",ca:f.ca||"",pa:I||"",ti:f.ti||"",bi:f.bi||"",sc:f.sc||"",cf:f.cf||"",cd:f.cd||"",pl:f.pl||"",te:f.te||"",fld:d.get(p)||[],cat:l.get(p)||[],updatedAt:Date.now()});const w=Ve(f.pl,[]);Array.isArray(w)&&w.forEach(x=>{const E=parseInt(x.id??x.pid,10);isNaN(E)||E<=0||t.has(E)||t.set(E,{id:E,name:Wa(x),uniform_number:x.num!==void 0&&x.num!==null&&x.num!==""?String(x.num):null})})}),Array.isArray(e.player)&&e.player.forEach(f=>{const p=parseInt(f.pid??f._id,10);if(isNaN(p)||p<=0)return;const y=Wa(f),v=f.nu!==void 0&&f.nu!==null&&String(f.nu)!==""?String(f.nu):"";t.set(p,{id:p,name:y,uniform_number:v||null})});const m=(f,p,y)=>{if(isNaN(f)||f<=0||isNaN(p)||!Array.isArray(y)||y.length<22)return;const v=u.get(p),_=v?Ve(v.cf,{}):null,k=v?Wn(v):"",S=v?_o(fs(v,_)):"",I=t.get(f)||{name:"不明",uniform_number:null},w=y.length>=23?y[21]??0:y[20]??0,x=y.length>=23?y[22]??0:y[21]??0,E=[y[0]??0,y[1]??0,y[2]??0,y[3]??0,y[4]??0,y[5]??0,y[6]??0,y[7]??0,y[8]??0,y[9]??0,y[10]??0,y[11]??0,y[12]??0,y[13]??0,y[14]??0,y[15]??0,y[16]??0,y[17]??0,y[18]??0,y[19]??0,w,x];o.push([f,I.name,I.uniform_number||"",p,S,(v==null?void 0:v.tn)||"",k,(v==null?void 0:v.bn)||"",(v==null?void 0:v.tt)||(_==null?void 0:_.title)||"",(v==null?void 0:v.ca)||"",(v==null?void 0:v.pa)||(_==null?void 0:_.stadi)||"",...E]);const $=["plate_appearances","at_bats","runs","hits","doubles","triples","home_runs","total_bases","runs_batted_in","stolen_bases","caught_stealing","sacrifice_hits","sacrifice_flies","walks","hit_by_pitch","strike_outs","left_on_base","double_plays","scoring_position_at_bats","scoring_position_hits","go","fo"],D={player_id:f,game_id:p};$.forEach((O,M)=>{D[O]=parseInt(E[M],10)||0}),s.push(D)},g=(f,p,y)=>{if(isNaN(f)||f<=0||isNaN(p)||!Array.isArray(y)||y.length<24)return;const v=u.get(p),_=v?Ve(v.cf,{}):null,k=v?Wn(v):"",S=v?_o(fs(v,_)):"",I=t.get(f)||{name:"不明",uniform_number:null},w=parseInt(y[5],10)||0,x=parseInt(y[19],10)||0,E=Math.max(0,w-x),$=[y[0]??0,y[1]??0,y[2]??0,y[3]??0,y[21]??0,y[20]??0,y[4]??0,w,E,y[6]??0,y[7]??0,y[8]??0,y[9]??0,y[10]??0,y[11]??0,y[12]??0,y[13]??0,y[14]??0,y[15]??0,y[16]??0,y[17]??0,y[18]??0,y[22]??0,y[23]??0];i.push([f,I.name,I.uniform_number||"",p,S,(v==null?void 0:v.tn)||"",k,(v==null?void 0:v.bn)||"",(v==null?void 0:v.tt)||(_==null?void 0:_.title)||"",(v==null?void 0:v.ca)||"",(v==null?void 0:v.pa)||(_==null?void 0:_.stadi)||"",...$]);const D=["is_starter","wins","losses","saves","holds","qs","outs","pitch_count","strikes","batters_faced","at_bats","hits_allowed","home_runs_allowed","walks_allowed","hit_batters","strike_outs","runs_allowed","earned_runs","wild_pitches","balks","sacrifice_hits_allowed","sacrifice_flies_allowed","go","fo"],O={player_id:f,game_id:p};D.forEach((M,N)=>{O[M]=parseInt($[N],10)||0}),r.push(O)};Array.isArray(e.bat)&&e.bat.forEach(f=>{m(parseInt(f.pid,10),parseInt(f.gid,10),f.st)}),Array.isArray(e.pit)&&e.pit.forEach(f=>{g(parseInt(f.pid,10),parseInt(f.gid,10),f.st)}),s.length===0&&r.length===0&&Array.isArray(e.player)&&e.player.forEach(f=>{const p=parseInt(f.pid??f._id,10);if(isNaN(p)||p<=0||!f.st)return;const y=Ve(f.st,null);y&&(Array.isArray(y.bat)&&y.bat.forEach(v=>m(p,parseInt(v.id??v.gid,10),v.st)),Array.isArray(y.pit)&&y.pit.forEach(v=>g(p,parseInt(v.id??v.gid,10),v.st)))});const b=new Set;return s.forEach(f=>b.add(f.player_id)),r.forEach(f=>b.add(f.player_id)),b.size===0&&t.forEach((f,p)=>b.add(p)),{players:Array.from(t.values()).filter(f=>b.has(f.id)),allPlayersMap:t,games:Array.from(n.values()),gameDetails:Array.from(a.values()),batterStats:s,pitcherStats:r,rawBRows:o,rawPRows:i,rawGamesById:u}}function Qd(e){var o;const t=(o=e.target.files)==null?void 0:o[0],n=document.getElementById("backup-extract-msg"),a=document.getElementById("backup-game-select"),s=document.getElementById("backup-game-extract-area");if(!t)return;const r=new FileReader;r.onload=i=>{try{const d=String(i.target.result||"").replace(/^\uFEFF/,""),l=JSON.parse(d);if(!(Array.isArray(l.game)?l.game.length>0:!!(l.game||l.cd&&l.cf)))throw new Error("Scorerのバックアップ／試合データ (gameデータを含むJSON) ではありません。");if(_t=l,Ge=oi(l),a){const c=[...Ge.gameDetails].sort((m,g)=>String(g.date||"").localeCompare(String(m.date||""))||(g.gid||0)-(m.gid||0));a.innerHTML=c.map(m=>{const g=Wn(m);return`<option value="${m.gid}">${Q(m.date||"日付不明")} | ${Q(m.tn)} ${Q(g)} ${Q(m.bn)} (${Q(m.tt||"試合")}) [ID:${m.gid}]</option>`}).join("")}s&&s.classList.toggle("hidden",Ge.gameDetails.length===0),n&&(n.textContent=`読み込み完了: 試合 ${Ge.games.length}件 / 詳細プレイログ ${Ge.gameDetails.filter(c=>c.cd).length}件 / 打者成績 ${Ge.batterStats.length}件 / 投手成績 ${Ge.pitcherStats.length}件`,n.className="mt-3 text-sm font-bold text-indigo-700",n.classList.remove("hidden"))}catch(d){_t=null,Ge=null,s==null||s.classList.add("hidden"),n&&(n.textContent=`読み込みエラー: ${d.message}`,n.className="mt-3 text-sm font-bold text-red-600",n.classList.remove("hidden"))}},r.readAsText(t)}async function mn(e,t,n,a=void 0){for(let s=0;s<t.length;s+=n){const r=t.slice(s,s+n),{error:o}=a?await C.from(e).upsert(r,a):await C.from(e).upsert(r);if(o)throw o}}function Xd(e){const t=String(e||"").match(/(\d+)\s*[-－〜~]\s*(\d+)/);return t?`${parseInt(t[1],10)}-${parseInt(t[2],10)}`:String(e||"").replace(/\s+/g,"").trim()}function Pa(e){const t=At(e==null?void 0:e.date),n=((e==null?void 0:e.team_first)??(e==null?void 0:e.tn)??"").trim(),a=((e==null?void 0:e.team_second)??(e==null?void 0:e.bn)??"").trim(),s=Xd((e==null?void 0:e.score)||Wn(e));return{date:t,t1:n,t2:a,score:s,baseKey:t&&n&&a?`${t}__${n}__${a}`:""}}function ii(e){const t=new Map,n=Array.isArray(jt)?jt:[],a=new Map,s=new Set;let r=0;n.forEach(c=>{const m=Number(c.id);isNaN(m)||(a.set(m,c),s.add(m),m>r&&(r=m))}),e.forEach(c=>{const m=Number(c.id);isNaN(m)||(s.add(m),m>r&&(r=m))});const o=(c,m)=>{const g=Pa(c),b=Pa(m);return g.baseKey&&b.baseKey?g.baseKey!==b.baseKey?!1:!g.score||!b.score||g.score===b.score:!0},i=new Set;e.forEach(c=>{const m=Number(c.id);if(isNaN(m))return;const g=a.get(m);g&&o(g,c)&&(t.set(m,m),i.add(m))});const d=()=>{let c=Math.max(r+1,1);for(;s.has(c);)c++;return r=c,s.add(c),c};let l=0,u=0;return e.forEach(c=>{const m=Number(c.id);if(isNaN(m)||t.has(m))return;const g=Pa(c);if(g.baseKey){const b=n.find(h=>{const f=Number(h.id);if(isNaN(f)||i.has(f))return!1;const p=Pa(h);return p.baseKey!==g.baseKey?!1:!p.score||!g.score||p.score===g.score});if(b){const h=Number(b.id);t.set(m,h),i.add(h),l++;return}}a.has(m)&&(t.set(m,d()),u++)}),{idMap:t,remappedCount:l,collisionReassignedCount:u}}function di(){const e=new Map;return(jt||[]).forEach(t=>{const n=Pa(t);if(!n.baseKey)return;const a=`${n.baseKey}__${n.score||"NOSCORE"}`;e.has(a)||e.set(a,[]),e.get(a).push(t)}),Array.from(e.values()).filter(t=>t.length>=2).map(t=>[...t].sort((n,a)=>Number(n.id)-Number(a.id))).sort((t,n)=>String(At(n[0].date)).localeCompare(String(At(t[0].date))))}function li(){const e=document.getElementById("dup-games-status"),t=document.getElementById("btn-cleanup-dup-games");if(!e)return;const n=di();if(n.length===0){e.className="text-xs font-bold text-green-700 bg-green-50 border border-green-200 rounded p-2.5",e.textContent="✅ DB内に重複している試合はありません。",t==null||t.classList.add("hidden");return}const a=new Set((Bt||[]).map(r=>Number(r.gid))),s=new Map;(dn||[]).forEach(r=>s.set(Number(r.game_id),(s.get(Number(r.game_id))||0)+1)),e.className="text-xs bg-amber-50 border border-amber-200 rounded p-3 space-y-2 text-amber-950",e.innerHTML=`
        <div class="font-bold text-red-700">⚠️ 同じ日付・対戦カード・スコアの重複試合が ${n.length} 組見つかりました（「重複試合を1件に統合・整理する」で解消できます）：</div>
        <ul class="space-y-1 pl-4 list-disc">
            ${n.map(r=>{const o=r[0],i=r.map(d=>{const l=Number(d.id),u=s.get(l)||0,c=a.has(l)?"・詳細あり":"";return`ID:${l} (打者${u}件${c})`}).join(" / ");return`<li><span class="font-bold">${Q(At(o.date)||o.date||"")}</span> | ${Q(o.team_first||"")} ${Q(o.score||"")} ${Q(o.team_second||"")} → <span class="text-gray-700">${Q(i)}</span></li>`}).join("")}
        </ul>
    `,t==null||t.classList.remove("hidden")}async function Zd(){const e=di();if(e.length===0)return alert("現在、DB内に重複している試合はありません。");if(confirm(`重複している ${e.length} 組の試合データを1件ずつに統合し、余分な重複行をDBから削除します。よろしいですか？`)){K("重複試合データを1件に統合・整理中...");try{const t=new Map((Bt||[]).map(i=>[Number(i.gid),i])),n=[],a=[],s=[],r=[],o=[];if(e.forEach(i=>{const d=f=>(dn||[]).filter(p=>Number(p.game_id)===Number(f)).length,l=f=>(hn||[]).filter(p=>Number(p.game_id)===Number(f)).length,u=[...i].sort((f,p)=>{const y=d(f.id)+l(f.id)>0?1:0,v=d(p.id)+l(p.id)>0?1:0;return y!==v?v-y:Number(f.id)-Number(p.id)}),c={...u[0]},m=Number(c.id),g=new Set((dn||[]).filter(f=>Number(f.game_id)===m).map(f=>Number(f.player_id))),b=new Set((hn||[]).filter(f=>Number(f.game_id)===m).map(f=>Number(f.player_id)));let h=t.get(m)||null;u.slice(1).forEach(f=>{const p=Number(f.id);o.push(p),!c.title&&f.title&&(c.title=f.title),!c.category&&f.category&&(c.category=f.category),!c.stadium&&f.stadium&&(c.stadium=f.stadium),!c.score&&f.score&&(c.score=f.score);const y=t.get(p);!h&&y&&(h={...y,gid:m},a.push({key:`SCORER_GAME_DETAIL_${m}`,data:h})),(dn||[]).filter(v=>Number(v.game_id)===p).forEach(v=>{const _=Number(v.player_id);if(!g.has(_)){g.add(_);const k={...v,game_id:m};delete k.id,s.push(k)}}),(hn||[]).filter(v=>Number(v.game_id)===p).forEach(v=>{const _=Number(v.player_id);if(!b.has(_)){b.add(_);const k={...v,game_id:m};delete k.id,r.push(k)}})}),n.push(c)}),n.length>0&&await mn("games",n,100),s.length>0&&await mn("batter_stats",s,200,{onConflict:"player_id, game_id"}),r.length>0&&await mn("pitcher_stats",r,200,{onConflict:"player_id, game_id"}),a.length>0&&await mn("master_data",a,15,{onConflict:"key"}),o.length>0){const{error:i}=await C.from("batter_stats").delete().in("game_id",o);if(i)throw i;const{error:d}=await C.from("pitcher_stats").delete().in("game_id",o);if(d)throw d;const{error:l}=await C.from("games").delete().in("id",o);if(l)throw l;const u=o.map(m=>`SCORER_GAME_DETAIL_${m}`),{error:c}=await C.from("master_data").delete().in("key",u);c&&console.warn("master_data cleanup warning:",c)}await me("CLEANUP_DUPLICATE_GAMES",`重複試合を整理: ${e.length}組統合 / 重複行 ${o.length}件削除`),await es(),alert(`重複していた ${e.length} 組の試合を統合し、余分な ${o.length} 件を削除しました。`)}catch(t){console.error(t),alert(`重複試合の整理に失敗しました: ${t.message}`)}finally{Y()}}}function el(){const e=document.getElementById("reset-db-counts");e&&(e.innerHTML=`現在の削除対象: <span class="font-bold">試合 ${jt.length}件</span> / <span class="font-bold">打撃 ${dn.length}件</span> / <span class="font-bold">投手 ${hn.length}件</span> / <span class="font-bold">詳細分析 ${Bt.length}件</span> / <span class="font-bold">選手 ${ut.length}名</span>`);const t=document.getElementById("confirm-reset-dashboard-db"),n=document.getElementById("btn-reset-dashboard-db");t&&(t.checked=!1),n&&(n.disabled=!0)}async function tl(){const e=document.getElementById("confirm-reset-dashboard-db");if(!(e!=null&&e.checked)){alert("先に確認チェックボックスにチェックを入れてください。");return}const t=`試合 ${jt.length}件 / 打撃 ${dn.length}件 / 投手 ${hn.length}件 / 詳細分析 ${Bt.length}件 / 選手 ${ut.length}名`;if(!confirm(`本当にダッシュボードの成績データを全削除しますか？
対象: ${t}

※ この操作は元に戻せません。設定や他機能（出欠・配車等）は保持されます。`))return;const n=document.getElementById("reset-db-result-msg");K();try{const{error:s}=await C.from("batter_stats").delete().gte("game_id",-2147483648);if(s)throw s;const{error:r}=await C.from("pitcher_stats").delete().gte("game_id",-2147483648);if(r)throw r;const{error:o}=await C.from("games").delete().gte("id",-2147483648);if(o)throw o;const{error:i}=await C.from("players").delete().gte("id",-2147483648);if(i)throw i;const{error:d}=await C.from("master_data").delete().like("key","SCORER_GAME_DETAIL_%");if(d)throw d;if(Mt=[],await me("RESET_DASHBOARD_DATA",`成績データ全削除: ${t}`),await es(),jt.length+dn.length+hn.length+ut.length+Bt.length>0){const u=`⚠️ 削除を実行しましたが一部データが残っています（試合 ${jt.length}件 / 打撃 ${dn.length}件 / 投手 ${hn.length}件 / 詳細 ${Bt.length}件 / 選手 ${ut.length}名）。Supabase の DELETE 権限 (RLSポリシー) をご確認ください。`;n&&(n.textContent=u,n.className="text-xs font-bold text-amber-700"),alert(u)}else n&&(n.textContent="✅ 全削除が完了しました。上の①または②からデータを再読み込みしてください。",n.className="text-xs font-bold text-emerald-700"),alert(`成績・選手・詳細分析データをすべて削除しました。
上の①（CSV）または②（scorer_data*.txt）から読み込み直してください。`)}catch(a){console.error(a),n&&(n.textContent=`❌ 削除に失敗しました: ${a.message}`,n.className="text-xs font-bold text-red-700"),alert(`成績データの全削除に失敗しました: ${a.message}`)}finally{Y()}}async function nl(){const e=document.getElementById("backup-extract-msg");if(!Ge)return alert("先に scorer_data*.txt または scorer_game*.txt を選択してください。");K("バックアップデータから成績・詳細分析データをDBへ一括インポート中...");try{const{players:t,games:n,gameDetails:a,batterStats:s,pitcherStats:r}=Ge,{idMap:o,remappedCount:i,collisionReassignedCount:d}=ii(n),l=new Map;n.forEach(v=>{const _=o.get(v.id)??v.id;l.set(_,{...v,id:_})});const u=Array.from(l.values()),c=v=>{const _=new Map;return v.forEach(k=>{const S=o.get(k.game_id)??k.game_id;_.set(`${k.player_id}_${S}`,{...k,game_id:S})}),Array.from(_.values())},m=c(s),g=c(r),b=new Map;a.forEach(v=>{const _=o.get(v.gid)??v.gid;b.set(_,{...v,gid:_})});const h=Array.from(b.values());t.length>0&&await mn("players",t,200),u.length>0&&await mn("games",u,100),m.length>0&&await mn("batter_stats",m,200,{onConflict:"player_id, game_id"}),g.length>0&&await mn("pitcher_stats",g,200,{onConflict:"player_id, game_id"});const f=h.map(v=>({key:`SCORER_GAME_DETAIL_${v.gid}`,data:v}));f.length>0&&await mn("master_data",f,15,{onConflict:"key"});const p=[];i>0&&p.push(`既存試合統合: ${i}件`),d>0&&p.push(`別試合ID衝突を新規採番で保護: ${d}件`);const y=p.length>0?` (${p.join(" / ")})`:"";await me("IMPORT_BACKUP",`Scorerデータ一括インポート: 試合=${u.length}件, 詳細ログ=${f.length}件, 打者=${m.length}件, 投手=${g.length}件${y}`),e&&(e.textContent=`DBインポート完了: 試合 ${u.length}件 / 詳細プレイ ${f.length}件 / 打者成績 ${m.length}件 / 投手成績 ${g.length}件を保存しました${y}（「詳細分析・文字起こし」タブから即座に参照できます）。`,e.className="mt-3 text-sm font-bold text-green-600",e.classList.remove("hidden")),Mt=[],await es()}catch(t){console.error(t),e&&(e.textContent=`DBインポートエラー: ${t.message}`,e.className="mt-3 text-sm font-bold text-red-600",e.classList.remove("hidden"))}finally{Y()}}function Us(e,t,n){const a=new Blob([e],{type:t}),s=document.createElement("a");s.href=URL.createObjectURL(a),s.download=n,s.click(),URL.revokeObjectURL(s.href)}function $o(e){if(!Ge)return alert("先に scorer_data*.txt ファイルを選択してください。");const t=e==="batter"?Ge.rawBRows:Ge.rawPRows;if(t.length<=1)return alert("このファイルには該当する集計成績レコード（bat/pit配列）が含まれていません。");const n=e==="batter"?"scorer_stats_raw_b.csv":"scorer_stats_raw_p.csv",a="\uFEFF"+t.map(s=>s.map(r=>{const o=r==null?"":String(r);return o.includes(",")||o.includes('"')||o.includes(`
`)?`"${o.replace(/"/g,'""')}"`:o}).join(",")).join(`
`)+`
`;Us(a,"text/csv;charset=utf-8;",n)}function al(){var l;if(!_t||!Ge)return alert("先に scorer_data*.txt ファイルを選択してください。");const e=parseInt((l=document.getElementById("backup-game-select"))==null?void 0:l.value,10);if(isNaN(e))return alert("抽出する試合を選択してください。");const t=Ge.rawGamesById.get(e);if(!t)return alert("選択された試合データが見つかりません。");const n=Ve(t.cf,{}),a=Ve(t.te,[]),s=Ve(t.pl,[]),r=new Set(a.map(u=>u.id).filter(Boolean)),o=new Set(s.map(u=>u.id).filter(Boolean)),i={kind:"GD",team:Array.isArray(_t.team)?_t.team.filter(u=>r.has(u.tid??u.id)):[],player:Array.isArray(_t.player)?_t.player.filter(u=>o.has(u.pid??u.id)):[],game:[t],bat:Array.isArray(_t.bat)?_t.bat.filter(u=>parseInt(u.gid,10)===e):[],pit:Array.isArray(_t.pit)?_t.pit.filter(u=>parseInt(u.gid,10)===e):[],fld:Array.isArray(_t.fld)?_t.fld.filter(u=>parseInt(u.gid,10)===e):[],cat:Array.isArray(_t.cat)?_t.cat.filter(u=>parseInt(u.gid,10)===e):[]},d=At(fs(t,n)).replace(/[^0-9]/g,"")||String(e);Us(JSON.stringify(i),"text/plain;charset=utf-8;",`scorer_game${d}.txt`)}function sl(){var o;if(!Ge)return alert("先にバックアップ／試合ファイルを選択してください。");const e=parseInt((o=document.getElementById("backup-game-select"))==null?void 0:o.value,10);if(isNaN(e))return alert("抽出する試合を選択してください。");const t=Ge.gameDetails.find(i=>i.gid===e);if(!t)return alert("選択された試合データが見つかりません。");const n=ui(t),a=confirm(`1球ごとの投球カウント（[1]ボール等）もテキストに含めますか？
（「キャンセル」を押すと打席結果・重要イベントのみのすっきりした戦績表を保存します）`),s=Vr(n,a),r=(t.date||"").replace(/[^0-9]/g,"")||String(e);Us("\uFEFF"+s,"text/plain;charset=utf-8;",`戦績文字起こし_${r}_${t.tn}_vs_${t.bn}.txt`)}function rl(){var t;if(!Ge||Ge.gameDetails.length===0)return alert("先にバックアップ／試合ファイルを選択してください。");const e=(t=document.getElementById("backup-game-select"))==null?void 0:t.value;Mt=Ge.gameDetails,ei("detail-analysis"),zn(!0,e?String(e):"all")}function Io(e){const t=[];return e&1&&t.push("1"),e&2&&t.push("2"),e&4&&t.push("3"),t.length?t.join("･")+"塁":""}function ci(e){const t=[];return e&1&&t.push("1"),e&2&&t.push("2"),e&4&&t.push("3"),t.length?`◆(${t.join(",")}塁)`:"◇"}function ui(e){var H,G,U,V,R,J,j,se,ae,fe,he,Re,ie,nt,Oe,Dt,Pt,pt,Ct,gt,dt,De,Fe,ft,Z,Ce,Ot;const t=Ve(e==null?void 0:e.cf,{}),n=Ve(e==null?void 0:e.te,[]),a=Ve(e==null?void 0:e.pl,[]),s=Ve(e==null?void 0:e.sc,[[[],[]],[[0,0,0,0],[0,0,0,0]]]),r=new Map;Array.isArray(a)&&a.forEach(P=>{const z=parseInt(P.id??P.pid,10);isNaN(z)||r.set(z,{id:z,name:Wa(P),num:String(P.num??P.nu??"")})});const o=P=>r.get(parseInt(P,10))||{id:parseInt(P,10),name:`選手${P}`,num:""},i=Array.isArray(t==null?void 0:t.gteams)?t.gteams:[],d=[[],[]];[0,1].forEach(P=>{const z=i[P];z&&Array.isArray(z.players)&&(d[P]=z.players.filter(_e=>_e.ord>=0).sort((_e,xe)=>_e.ord-xe.ord).map(_e=>{const xe=o(_e.id);return{ord:_e.ord,pos:_e.pos,id:_e.id,name:xe.name,num:xe.num}}))});const l=(e==null?void 0:e.tn)||((H=n[0])==null?void 0:H.disp)||((G=n[0])==null?void 0:G.name)||"先攻",u=(e==null?void 0:e.bn)||((U=n[1])==null?void 0:U.disp)||((V=n[1])==null?void 0:V.name)||"後攻",c=Ue(l),m=Ue(u),g=[0,0];let b=0,h=0,f=0,p=0,y=0,v=0,_={1:null,2:null,3:null},k=[0,0],S=!1,I="1回表";const w=[],x=[],E=[],$=()=>(_[1]?1:0)+(_[2]?2:0)+(_[3]?4:0),D=(P,z)=>d[P].find(_e=>_e&&String(_e.pos)===String(z)),O=(P,z,_e)=>{const xe=d[P].findIndex(bt=>bt&&bt.ord===z);xe>=0?d[P][xe]=_e:d[P].push(_e)};function M(P,z,_e=null){const xe=[],bt=[];let Ye=_e!=null?String(_e):null;const Pn=/(J)(\d)([1-4a-g])|([OT])(\d)(\d)|(Th|Tb|Es|Ek|Ec|Ej|Eu)(\d+)|(Cb|Ch|Cf)/g;for(const ht of P.matchAll(Pn))if(ht[1]==="J"){const Be=parseInt(ht[2],10),Ie=ht[3],ve=/[1-4]/.test(Ie)?parseInt(Ie,10):{a:1,b:2,c:3,d:4,e:2,f:3,g:4}[Ie]||1,Ut=Be===0?z:_[Be],q=Ut?Ut.name:z.name,W=Be===0?`打者${q}`:`${Be}塁ランナー${q}`;Be>0&&Be!==ve&&(_[Be]=null),ve===4?(k[b]++,xe.push(`${W}生還`)):Be!==ve&&(ve>=1&&ve<=3&&(_[ve]=Ut),xe.push(`${W}${ve}塁へ`))}else if(ht[4]==="O"||ht[4]==="T"){const Be=ht[4],Ie=parseInt(ht[5],10),ve=parseInt(ht[6],10);if(y++,Ie===0&&ve===0)xe.push(Be==="T"?"タッチアウト":"アウト");else{const Ut=Ie===0?z:_[Ie],q=Ut?Ut.name:z.name,W=Ie===0?`打者${q}`:`${Ie}塁ランナー${q}`,te=ve===4?"本塁":ve>0?`${ve}塁`:"";xe.push(`${W}${te}${Be==="T"?"タッチアウト":"アウト"}`),Ie>0&&(_[Ie]=null)}}else if(ht[7]){const Be=ht[7],ve=ht[8].slice(-1),Ut=W=>W==="9"?"その他":lt[W]||"その他",q=Ye!=null&&Ye!=="9"?Ye:ve!=="9"?ve:null;Be==="Th"?(xe.push(`${lt[ve]||""}に送球`),Ye=ve):Be==="Tb"?(xe.push(`${lt[ve]||""}`),Ye=ve):Be==="Es"?(xe.push(`${lt[ve]||""}に送球エラー`),bt.push({pos:q||void 0,posName:q?Ut(q):"送球エラー"})):Be==="Ek"||Be==="Ej"?(xe.push(q&&lt[q]?`${lt[q]}エラー`:"エラー"),bt.push({pos:q||void 0,posName:q?Ut(q):"その他"})):Be==="Ec"?xe.push(ve!=="9"&&lt[ve]?`${lt[ve]}送球(野選)`:"送球選択(野選)"):Be==="Eu"&&xe.push("送球間の進塁")}return{msgs:xe,errDetails:bt}}const N=String((e==null?void 0:e.cd)||"").split("=").filter(Boolean);for(const P of N){let z="",_e="play",xe=!1,bt=[];const Ye=1-b,Pn=b===0?l:u,ht=b===0?c:m,Be=b===0?m:c,Ie=d[b][g[b]]||{name:"",num:"",id:null};if(/^I([tb])(\d+)$/.test(P)){const q=P.match(/^I([tb])(\d+)$/);b=q[1]==="t"?0:1;const W=parseInt(q[2],10);h=(W-1)*2+b,I=`${W}回${b===0?"表":"ｳﾗ"}`,y=0,f=0,p=0,v=0,_={1:null,2:null,3:null},S=!1,z=`${I} `,_e="inning_header"}else if(/^A([tb])(\d+)(?:Lb(\d+))?$/.test(P)){const q=P.match(/^A([tb])(\d+)(?:Lb(\d+))?$/),W=parseInt(q[2],10),te=q[1]==="t"?"表":"ｳﾗ",ee=q[3]?` ${Io(parseInt(q[3],10))}ランナー残塁`:"";z=`${W}回${te}終了${ee} `,_e="inning_end",S&&d[b].length>0&&(g[b]=(g[b]+1)%d[b].length,S=!1)}else if(P==="Ah")z="試合終了 ",_e="game_end";else if(/^(Am|Ag|Ap|Odp|Sc|Sw|Qw|Qx)/.test(P))z="";else if(P==="Nb")d[b].length>0&&(g[b]=(g[b]+1)%d[b].length),f=0,p=0,v=0,S=!1;else if(P==="Na"){f=0,p=0,v=0,S=!1;const q=g[b]+1,W=d[b][g[b]];z=W?`${q}番${W.name}${W.num?"#"+W.num:""}`:`${q}番`,_e="batter"}else if(/^Iz/.test(P)){const q=d[b].length||9;_[1]=d[b][(g[b]-1+q)%q],_[2]=d[b][(g[b]-2+q)%q],z="タイブレーク (1･2塁ランナー設定) "}else if(/^P([bslf])$/.test(P)||P==="Px"||P==="Pt")v++,xe=!0,P==="Pb"?(f<4&&f++,z=`[${v}]ボール `):P==="Ps"?(p<3&&p++,z=`[${v}]空振りストライク `):P==="Pl"?(p<3&&p++,z=`[${v}]見逃しストライク `):P==="Pf"?(p<2&&p++,z=`[${v}]ファウル `):P==="Pt"?(p<3&&p++,z=`[${v}]ファウルチップ `):(p<3&&p++,z=`[${v}]バント/カット `);else if(P==="Ko")y++,S=!0,z=`[${Math.max(1,v)}]三振アウト `;else if(/^(Bb|Db|Dn|Dk)/.test(P)){const q=P.slice(0,2);q==="Db"&&v++,q!=="Dk"&&(S=!0);const W={Bb:"フォアボール",Db:`[${v}]デッドボール`,Dn:"打撃妨害",Dk:"ボーク"}[q],te=M(P.slice(2),Ie,q==="Dn"?"1":null);bt=q==="Dn"?[{pos:"1",posName:lt[1]},...te.errDetails]:te.errDetails,z=[W,...te.msgs].join(" ")+" "}else if(/^E([wp])/.test(P)){const q=P[1]==="w"?"ワイルドピッチ":"パスボール",W=M(P.slice(2),Ie,"1");bt=W.errDetails,z=[q,...W.msgs].join(" ")+" "}else if(P==="Kr")z="";else if(/^K([wpt])/.test(P)){S=!0;const q=P[1],W=q==="t"?"振り逃げ失敗":`振り逃げ (${q==="w"?"暴投":"捕逸"})`,te=M(P.slice(2),Ie,"1");bt=te.errDetails,z=[W,...te.msgs].join(" ")+" "}else if(/^H([1-4])([a-z-])([a-z-])(\d)(.*)/.test(P)){const q=P.match(/^H([1-4])([a-z-])([a-z-])(\d)(.*)/);v++,S=!0;const W=parseInt(q[1],10),te=q[2],ee=q[3],ce=q[4],He=q[5];let Et=["","ヒット","ツーベース","スリーベース","ホームラン"][W];W===1&&te==="b"&&ee==="i"?Et="バント内野安打":W===1&&te==="h"&&ee==="i"?Et="強襲ヒット":W===1&&te==="i"?Et="内野安打":W===4&&te==="r"&&(Et="ランニングホームラン");const uo=M(He,Ie,ce);bt=uo.errDetails,z=[`[${v}]${lt[ce]||""}${Et}`,...uo.msgs].join(" ")+" "}else if(/^(Gob|Go|Fob|Fof|Fol|Fo)[-]*(\d)?\d?(.*)/.test(P)){const q=P.match(/^(Gob|Go|Fob|Fof|Fol|Fo)[-]*(\d)?\d?(.*)/);v++,S=!0;const W={Go:"ゴロ",Gob:"バントゴロ",Fo:"フライ",Fol:"ライナー",Fof:"ファウルフライ",Fob:"バントフライ"}[q[1]]||"アウト",te=M(q[3]||"",Ie,q[2]);bt=te.errDetails,z=[`[${v}]${q[2]!==void 0&&lt[q[2]]||""}${W}`,...te.msgs].join(" ")+" "}else if(/^Rq(\d)(\d)/.test(P)){const q=P.match(/^Rq(\d)(\d)/);z=`${q[1]==="1"?"キャッチャー":"ピッチャー"}${{1:"1塁",2:"2塁",4:"3塁"}[q[2]]||"塁"}牽制 `,xe=!0}else if(/^Ru(\d+)/.test(P))z=`${Io(parseInt(P.slice(2),10))}ランナースタート `,xe=!0;else if(/^(Rs|Rd|Rc|Rf|Rg|Rr|Rz)(.*)/.test(P)){const q=P.slice(0,2),W={Rs:"盗塁",Rd:"ダブルスチール",Rc:"守備無関心",Rf:"盗塁失敗",Rg:"牽制アウト",Rr:"走塁アウト",Rz:""}[q],te=(q==="Rr"||q==="Rg")&&/^[01]$/.test(P[2])?P[2]:"1",ee=M(P.slice(2),Ie,te);bt=ee.errDetails,z=(W?[W,...ee.msgs]:ee.msgs).join(" ")+" "}else if(/^Sh([0-9a-z])#(\d+):/.test(P)){const[,q,W]=P.match(/^Sh([0-9a-z])#(\d+):/),te=parseInt(q,36),ee=o(W),ce=d[b].find(He=>He&&He.ord===te);z=`${te+1}番${(ce==null?void 0:ce.name)||""}に代打${ee.name}${ee.num?"#"+ee.num:""}`,O(b,te,{...ce,ord:te,id:parseInt(W,10),name:ee.name,num:ee.num})}else if(/^Sha#(\d+):/.test(P)){const[,q]=P.match(/^Sha#(\d+):/),W=o(q),te=g[b],ee=d[b][te];z=`${te+1}番${(ee==null?void 0:ee.name)||""}に代打${W.name}${W.num?"#"+W.num:""}`,O(b,(ee==null?void 0:ee.ord)??te,{...ee,ord:(ee==null?void 0:ee.ord)??te,id:parseInt(q,10),name:W.name,num:W.num})}else if(/^Sr([0-9a-z])#(\d+):/.test(P)){const[,q,W]=P.match(/^Sr([0-9a-z])#(\d+):/),te=parseInt(q,36),ee=o(W),ce=d[b].find(Et=>Et&&Et.ord===te);let He="";for(const Et of[1,2,3])((R=_[Et])==null?void 0:R.id)===(ce==null?void 0:ce.id)&&(He=`${Et}塁ランナー`,_[Et]={id:parseInt(W,10),name:ee.name,num:ee.num});z=`${He}${(ce==null?void 0:ce.name)||""}に代走${ee.name}${ee.num?"#"+ee.num:""}`,O(b,te,{...ce,ord:te,id:parseInt(W,10),name:ee.name,num:ee.num})}else if(/^S(ih|ir)(\d)#(\d+):/.test(P)){const[,q,W,te]=P.match(/^S(ih|ir)(\d)#(\d+):/),ee=o(te),ce=d[Ye].find(He=>He&&He.id===parseInt(te,10));ce&&(ce.pos=parseInt(W,10)),z=`${q==="ih"?"代打":"代走"}${ee.name}が${lt[W]||""}へ`}else if(/^Sk(\d)(\d)#(\d+):/.test(P)){const[,q,W,te]=P.match(/^Sk(\d)(\d)#(\d+):/),ee=o(te),ce=d[Ye].find(He=>He&&He.id===parseInt(te,10));ce&&(ce.pos=parseInt(W,10)),z=`${lt[q]||""}${ee.name}が${lt[W]||""}へ`}else if(/^Skh(\d)#(\d+):/.test(P)){const[,q,W]=P.match(/^Skh(\d)#(\d+):/),te=o(W),ee=d[Ye].find(ce=>ce&&ce.id===parseInt(W,10));ee&&(ee.pos=parseInt(q,10)),z=`${te.name}が${lt[q]||""}へ`}else if(/^Sd([0-9a-z])(\d)#(\d+):/.test(P)){const[,q,W,te]=P.match(/^Sd([0-9a-z])(\d)#(\d+):/),ee=parseInt(q,36),ce=o(te),He=d[Ye].find(Et=>Et&&Et.ord===ee);z=`${ee+1}番${(He==null?void 0:He.name)||""}に代わり${ce.name}が${lt[W]||""}へ`,O(Ye,ee,{...He,ord:ee,pos:parseInt(W,10),id:parseInt(te,10),name:ce.name,num:ce.num})}else if(/^Sda(\d)#(\d+):/.test(P)){const[,q,W]=P.match(/^Sda(\d)#(\d+):/),te=o(W),ee=10,ce=d[Ye].find(He=>He&&He.ord===ee);z=`${ee+1}番${(ce==null?void 0:ce.name)||""}に代わり${te.name}が${lt[q]||""}へ`,O(Ye,ee,{...ce,ord:ee,pos:parseInt(q,10),id:parseInt(W,10),name:te.name,num:te.num})}else if(/^W/.test(P)){if(xe=!0,P==="Wtf")z=`${Pn}：チーム初安打 `;else if(/^Wtc(\d+)/.test(P))z=`${Pn}：チーム${P.slice(3)}者連続安打 `;else if(/^Whm(\d+)/.test(P))z=`バッター${Ie.name}：${P.slice(3)}安打 `;else if(/^Wh(\d+)/.test(P))z=`バッター${Ie.name}：猛打賞 `;else if(/^Wkb(\d+)/.test(P))z=`バッター${Ie.name}：三振${P.slice(3)}個目 `;else if(/^Wkc(\d+)/.test(P)){const q=D(Ye,"0");z=`ピッチャー${(q==null?void 0:q.name)||""}：${P.slice(3)}者連続三振 `}}bt.forEach(q=>{const W=q.pos!==void 0?D(Ye,q.pos):null;E.push({inning:I,posName:q.posName,fielderName:(W==null?void 0:W.name)||"",play:z.trim(),isHomeFielding:Be})});const ve=$();w.push({inn:h,ball:f,strk:p,out:y,rnr:ve,trun:k[0],brun:k[1],isHomeBatting:ht,isHomeFielding:Be,currentBatterName:Ie.name,codes:[{cd:P,pli:{sPlay:z}}]});const Ut=z.trim();Ut&&x.push({type:_e,cd:P,inningLabel:I,half:b===0?"top":"bot",isHomeBatting:ht,text:Ut,scoreTop:k[0],scoreBot:k[1],topTeam:l,botTeam:u,ball:f,strk:p,out:y,rnr:ve,basesText:ci(ve),isPitchOnly:xe})}const F=Array.isArray((J=s==null?void 0:s[0])==null?void 0:J[0])?s[0][0]:[],T=Array.isArray((j=s==null?void 0:s[0])==null?void 0:j[1])?s[0][1]:[];let L=7;for(let P=Math.max(F.length,T.length)-1;P>=0;P--)if(F[P]!==void 0&&F[P]!==-1||T[P]!==void 0&&T[P]!==-1){L=Math.max(7,P+1);break}const B=P=>P==null||P===-1?"":P===300?"x":P>=200?`${P-200}x`:String(P);return{meta:{gid:e==null?void 0:e.gid,date:(e==null?void 0:e.date)||"",title:(e==null?void 0:e.tt)||(t==null?void 0:t.title)||"",stadium:(e==null?void 0:e.pa)||(t==null?void 0:t.stadi)||"",start:(t==null?void 0:t.start)||"",end:(t==null?void 0:t.end)||"",weather:(t==null?void 0:t.weath)||"",topTeam:l,botTeam:u,isHomeTop:c,isHomeBot:m,homeTid:c&&!m?((se=n[0])==null?void 0:se.id)??((ae=i[0])==null?void 0:ae.id)??null:m&&!c?((fe=n[1])==null?void 0:fe.id)??((he=i[1])==null?void 0:he.id)??null:null,ti:(e==null?void 0:e.ti)||"",bi:(e==null?void 0:e.bi)||"",maxInnings:L,topInnings:Array.from({length:L},(P,z)=>B(F[z])),botInnings:Array.from({length:L},(P,z)=>B(T[z])),topSum:{r:((ie=(Re=s==null?void 0:s[1])==null?void 0:Re[0])==null?void 0:ie[0])??k[0],h:((Oe=(nt=s==null?void 0:s[1])==null?void 0:nt[0])==null?void 0:Oe[1])??0,b:((Pt=(Dt=s==null?void 0:s[1])==null?void 0:Dt[0])==null?void 0:Pt[2])??0,e:((Ct=(pt=s==null?void 0:s[1])==null?void 0:pt[0])==null?void 0:Ct[3])??0},botSum:{r:((dt=(gt=s==null?void 0:s[1])==null?void 0:gt[1])==null?void 0:dt[0])??k[1],h:((Fe=(De=s==null?void 0:s[1])==null?void 0:De[1])==null?void 0:Fe[1])??0,b:((Z=(ft=s==null?void 0:s[1])==null?void 0:ft[1])==null?void 0:Z[2])??0,e:((Ot=(Ce=s==null?void 0:s[1])==null?void 0:Ce[1])==null?void 0:Ot[3])??0}},timeline:x,pcl:w,errorEvents:E,fld:(e==null?void 0:e.fld)||[],playerMap:r}}function Vr(e,t=!1,n="all"){const{meta:a,timeline:s}=e,r=[];r.push("=================================================="),r.push(`試合戦績文字起こし: ${a.topTeam} vs ${a.botTeam}`),r.push(`日時: ${a.date||"不明"}${a.start?` (${a.start}〜${a.end||""})`:""} / 球場: ${a.stadium||"不明"} / 大会: ${a.title||"記録"}`),r.push("=================================================="),r.push("");const o=Array.from({length:a.maxInnings},(d,l)=>String(l+1));r.push(["チーム",...o,"R","H","B","E"].join(" | ")),r.push([a.topTeam,...a.topInnings.map(d=>d||"-"),a.topSum.r,a.topSum.h,a.topSum.b,a.topSum.e].join(" | ")),r.push([a.botTeam,...a.botInnings.map(d=>d||"-"),a.botSum.r,a.botSum.h,a.botSum.b,a.botSum.e].join(" | ")),a.ti&&r.push(a.ti),a.bi&&r.push(a.bi),r.push("");const i=(d,l)=>{const u=Math.max(0,Math.min(l,d||0));return"●".repeat(u)+"○".repeat(l-u)};return s.forEach(d=>{if(!(n!=="all"&&d.inningLabel!==n)&&!(!t&&d.isPitchOnly))if(d.type==="inning_header")r.push(`
--- ${d.text} ---`);else if(d.type==="batter")r.push(`■ ${d.text}`);else if(d.type==="inning_end"||d.type==="game_end")r.push(`  ▶ ${d.text} (${a.topTeam} ${d.scoreTop}-${d.scoreBot} ${a.botTeam})`);else{const l=t?`[B:${i(d.ball,4)} S:${i(d.strk,3)} O:${i(d.out,3)}]`:`[O:${i(d.out,3)}]`,u=`${a.topTeam} ${d.scoreTop}-${d.scoreBot} ${a.botTeam} ${l} ${d.basesText}`;r.push(`  ${d.text}`),r.push(`    ${u}`)}}),r.join(`
`)}function ol(){const e=Mt.length>0?Mt:Bt;if(Mt.length>0)return e;const t=new Set((jt||[]).map(s=>String(s.id))),n=new Set((Kt.games||[]).map(s=>String(s.id))),a=new Set((Kt.games||[]).map(s=>`${At(s.date)}_${(s.team_first||"").trim()}_${(s.team_second||"").trim()}`));return n.size===0&&jt.length>0?[]:e.filter(s=>{if(jt.length===0)return!0;const r=s.gid!==void 0&&s.gid!==null?String(s.gid):"";if(r&&t.has(r))return n.has(r);const o=`${At(s.date)}_${(s.tn||"").trim()}_${(s.bn||"").trim()}`;return a.has(o)})}function zn(e=!0,t=null){const n=document.getElementById("detail-db-status-badge"),a=document.getElementById("btn-detail-exit-preview"),s=document.getElementById("detail-empty-notice"),r=document.getElementById("detail-scope-select"),o=document.getElementById("detail-games-quicklist"),i=document.getElementById("detail-jump-transcript-bar"),d=document.getElementById("detail-team-overview"),l=document.getElementById("detail-analysis-dashboard"),u=document.getElementById("detail-transcript-panel");if(!r)return;const c=ol(),m=Mt.length>0;if(n&&(n.textContent=m?`一時プレビュー表示中 (${c.length}試合)`:`DB保存詳細データ: 全${Bt.length}試合（フィルタ一致: ${c.length}試合 / 集計対象: ${(Kt.games||[]).length}試合）`),a==null||a.classList.toggle("hidden",!m),c.length===0){s==null||s.classList.remove("hidden"),o==null||o.classList.add("hidden"),i==null||i.classList.add("hidden"),d==null||d.classList.add("hidden"),l==null||l.classList.add("hidden"),u==null||u.classList.add("hidden"),r.innerHTML='<option value="">表示できる詳細データがありません</option>';return}s==null||s.classList.add("hidden");const g=t||(e?r.value:"all")||"all",b=[`<option value="all">📊 フィルタ一致 全試合合算 (${c.length}試合) ※選手打撃・打球方向・エラー傾向</option>`,...c.map(y=>{const v=Wn(y);return`<option value="${y.gid}">📋 ${Q(y.date||"日付不明")} | ${Q(y.tn)} ${Q(v)} ${Q(y.bn)} (${Q(y.tt||"試合")})</option>`})].join("");r.innerHTML=b,g==="all"||c.some(y=>String(y.gid)===String(g))?r.value=g:r.value="all";const h=r.value,p=(h==="all"?c:c.filter(y=>String(y.gid)===String(h))).map(y=>ui(y));h!=="all"&&p.length===1?(In=p[0],Hn="all",Wr(),u==null||u.classList.remove("hidden"),i==null||i.classList.remove("hidden"),o==null||o.classList.add("hidden")):(In=null,u==null||u.classList.add("hidden"),i==null||i.classList.add("hidden"),o&&(o.innerHTML=`
                <div class="text-xs font-bold text-gray-700 mb-2">📝 試合ごとのスコアボード＆戦績文字起こしを見る（クリックで切り替え）:</div>
                <div class="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto">
                    ${c.map(y=>{const v=Wn(y);return`<button type="button" data-quick-gid="${y.gid}" class="text-xs px-2.5 py-1 rounded-lg border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100 text-indigo-900 font-semibold transition-colors">${Q(y.date||"")} ${Q(y.tn)} ${Q(v)} ${Q(y.bn)}</button>`}).join("")}
                </div>
            `,o.classList.remove("hidden"),o.querySelectorAll("button[data-quick-gid]").forEach(y=>{y.addEventListener("click",()=>{var v;zn(!0,y.dataset.quickGid),(v=document.getElementById("detail-transcript-panel"))==null||v.scrollIntoView({behavior:"smooth",block:"start"})})}))),It=mi(p),d==null||d.classList.remove("hidden"),l==null||l.classList.remove("hidden"),ul(It),pi()}function Wr(){const e=In;if(!e)return;const{meta:t,timeline:n}=e;document.getElementById("detail-transcript-title").textContent=`📋 ${t.topTeam} ${t.topSum.r} - ${t.botSum.r} ${t.botTeam}`,document.getElementById("detail-transcript-meta").textContent=`${t.date||""}${t.start?` (${t.start}〜${t.end||""})`:""} | ${t.title||"記録"} | 球場: ${t.stadium||"不明"}${t.weather?` | 天候: ${t.weather}`:""}`;const a=document.getElementById("detail-scoreboard-table");if(a){const c=Array.from({length:t.maxInnings},(b,h)=>`<th class="p-1.5 border bg-gray-100 w-7">${h+1}</th>`).join(""),m=t.topInnings.map(b=>`<td class="p-1.5 border">${Q(b)}</td>`).join(""),g=t.botInnings.map(b=>`<td class="p-1.5 border">${Q(b)}</td>`).join("");a.innerHTML=`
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
                    <td class="p-1.5 border text-left ${t.isHomeTop?"text-purple-800 font-black":"text-green-800 font-bold"}">${Q(t.topTeam)}</td>
                    ${m}
                    <td class="p-1.5 border font-black bg-gray-50">${t.topSum.r}</td>
                    <td class="p-1.5 border bg-gray-50">${t.topSum.h}</td>
                    <td class="p-1.5 border bg-gray-50">${t.topSum.b}</td>
                    <td class="p-1.5 border bg-gray-50">${t.topSum.e}</td>
                </tr>
                <tr class="${t.isHomeBot?"bg-purple-50/60 font-bold":"bg-white"}">
                    <td class="p-1.5 border text-left ${t.isHomeBot?"text-purple-800 font-black":"text-green-800 font-bold"}">${Q(t.botTeam)}</td>
                    ${g}
                    <td class="p-1.5 border font-black bg-gray-50">${t.botSum.r}</td>
                    <td class="p-1.5 border bg-gray-50">${t.botSum.h}</td>
                    <td class="p-1.5 border bg-gray-50">${t.botSum.b}</td>
                    <td class="p-1.5 border bg-gray-50">${t.botSum.e}</td>
                </tr>
            </tbody>
        `}const s=document.getElementById("detail-battery-hr-info");if(s){const c=[];t.ti&&c.push(`<div>${Q(t.ti)}</div>`),t.bi&&c.push(`<div>${Q(t.bi)}</div>`),s.innerHTML=c.join(""),s.classList.toggle("hidden",c.length===0)}const r=document.getElementById("detail-transcript-half-tabs");if(r){const c=[];n.forEach(g=>{g.type==="inning_header"&&!c.includes(g.inningLabel)&&c.push(g.inningLabel)});const m=(g,b)=>{const h=Hn===g;return`<button type="button" data-half-filter="${Q(g)}" class="px-2.5 py-1 rounded-full text-xs font-bold border transition-colors ${h?"bg-emerald-700 text-white border-emerald-700":"bg-white text-gray-700 border-gray-300 hover:bg-gray-100"}">${Q(b)}</button>`};r.innerHTML=m("all","試合全体")+c.map(g=>m(g,g)).join(""),r.querySelectorAll("button[data-half-filter]").forEach(g=>{g.addEventListener("click",()=>{Hn=g.dataset.halfFilter,Wr()})})}const o=document.getElementById("detail-transcript-timeline");if(!o)return;const i=n.filter(c=>!(Hn!=="all"&&c.inningLabel!==Hn||!Va&&c.isPitchOnly)),d=c=>{const m=c&1?"#f59e0b":"#ffffff",g=c&2?"#f59e0b":"#ffffff",b=c&4?"#f59e0b":"#ffffff";return`<svg viewBox="0 0 36 24" class="w-8 h-5 inline-block align-middle shrink-0" aria-label="${Q(ci(c))}">
            <polygon points="18,2 23,7 18,12 13,7" fill="${g}" stroke="#9ca3af" stroke-width="1.2"/>
            <polygon points="25,9 30,14 25,19 20,14" fill="${m}" stroke="#9ca3af" stroke-width="1.2"/>
            <polygon points="11,9 16,14 11,19 6,14" fill="${b}" stroke="#9ca3af" stroke-width="1.2"/>
        </svg>`},l=(c,m,g,b,h)=>{const f=Math.max(0,Math.min(b,g||0)),p=Array.from({length:b},(y,v)=>`<span class="inline-block w-2.5 h-2.5 rounded-full border ${v<f?h:"bg-white border-gray-300"}"></span>`).join("");return`<span class="inline-flex items-center gap-0.5 shrink-0" data-count-type="${c}"><span class="inline-block w-2.5 text-center font-black text-[11px] leading-none mr-0.5 ${m}">${c}</span>${p}</span>`},u=c=>{if(!Va)return`<span class="inline-flex items-center shrink-0" title="O:${c.out||0}">${l("O","text-red-600",c.out,3,"bg-red-500 border-red-600")}</span>`;const m=Math.max(0,Math.min(4,c.ball||0)),g=Math.max(0,Math.min(3,c.strk||0)),b=Math.max(0,Math.min(3,c.out||0));return`<span class="inline-flex items-center gap-x-2 shrink-0" title="B:${m} S:${g} O:${b}">${l("B","text-green-700",m,4,"bg-green-500 border-green-600")}${l("S","text-amber-600",g,3,"bg-amber-400 border-amber-500")}${l("O","text-red-600",b,3,"bg-red-500 border-red-600")}</span>`};o.innerHTML=i.map(c=>c.type==="inning_header"?`<div class="bg-amber-50 border border-amber-200 text-amber-950 font-black px-3 py-1.5 rounded text-sm mt-2">${Q(c.text)}</div>`:c.type==="batter"?`<div class="bg-emerald-900 text-white font-bold px-3 py-1.5 rounded text-xs tracking-wide">${Q(c.text)}</div>`:c.type==="inning_end"||c.type==="game_end"?`<div class="bg-gray-200 text-gray-800 font-bold px-3 py-1 rounded text-xs flex justify-between items-center">
                <span>${Q(c.text)}</span>
                <span class="text-[11px] text-gray-600">${Q(c.topTeam)} ${c.scoreTop}-${c.scoreBot} ${Q(c.botTeam)}</span>
            </div>`:`<div class="border px-3 py-2 rounded shadow-2xs ${c.isPitchOnly?"bg-gray-50 border-gray-200 text-gray-600":"bg-white border-emerald-200 text-emerald-950"}">
            <div class="text-xs font-bold">${Q(c.text)}</div>
            <div class="text-[11px] text-gray-600 mt-1 flex flex-wrap items-center justify-between gap-2">
                <span>${Q(c.topTeam)} <strong class="text-gray-900">${c.scoreTop}-${c.scoreBot}</strong> ${Q(c.botTeam)}</span>
                <span class="ml-auto flex flex-wrap items-center justify-end gap-2 shrink-0">${u(c)}<span class="inline-flex items-center gap-1 w-[104px] shrink-0" data-runner-slot="fixed">${d(c.rnr)}<span class="text-[10px] text-gray-500 whitespace-nowrap">${Q(c.basesText)}</span></span></span>
            </div>
        </div>`).join("")}async function il(){if(!In)return;const e=Vr(In,Va,Hn);try{await navigator.clipboard.writeText(e),alert("試合経過のテキストをクリップボードにコピーしました。")}catch{alert("クリップボードへのコピーに失敗しました。ダウンロードボタンをご利用ください。")}}function dl(){if(!In)return;const{meta:e}=In,t=Vr(In,Va,Hn),n=(e.date||"").replace(/[^0-9]/g,"")||String(e.gid||"game");Us("\uFEFF"+t,"text/plain;charset=utf-8;",`戦績文字起こし_${n}_${e.topTeam}_vs_${e.botTeam}.txt`)}function ll(){const e=document.getElementById("detail-analysis-file");if(!e||!e.files||e.files.length===0)return alert("ファイルを選択してください。");const t=e.files[0],n=new FileReader;n.onload=function(a){var s;try{const r=String(a.target.result||"").replace(/^\uFEFF/,""),o=JSON.parse(r);if(Array.isArray(o.game)?o.game.length>0:!!(o.game||o.cd&&o.cf)){Mt=oi(o).gameDetails,zn(!1,Mt.length===1?String(Mt[0].gid):"all");return}const d=cl(o);if(!d)return alert("詳細データのパースに失敗しました (game配列またはsysdata23が見つかりません)。");It=d,(s=document.getElementById("detail-analysis-dashboard"))==null||s.classList.remove("hidden"),pi()}catch(r){console.error(r),alert("JSONデータのパースに失敗しました。ファイル形式を確認してください。")}},n.readAsText(t)}function mi(e){const t={innings:{},batters:{},batterDisplayNames:{},steals:{},errors:{byInning:{},byPosition:{},byPlayer:{}},counts:{}},n=r=>{const o=String(r).match(/^(\d+回)/),i=o?o[1]:r;return t.innings[i]||(t.innings[i]={ourRuns:0,oppRuns:0,outs:{strikeout:0,groundout:0,flyout:0,other:0}}),t.innings[i]},a=r=>{const o=Jt(r);return o?(t.batters[o]||(t.batterDisplayNames[o]=r,t.batters[o]={pa:0,ab:0,hits:0,strikeout:0,walk:0,groundout:0,flyout:0,otherout:0,rbi:0,chances:{pa:0,hits:0,rbi:0},directions:{left:0,center:0,right:0,inner:0,other:0},counts:{}}),t.batters[o]):null},s=r=>[2,3,4,5,6,7].includes(r);return e.forEach(r=>{var _,k;const{meta:o,pcl:i,errorEvents:d,fld:l,playerMap:u}=r,c=o.isHomeTop&&!o.isHomeBot||!o.isHomeTop&&o.isHomeBot;if(e.length>1){const S=(o.topTeam||"").trim(),I=(o.botTeam||"").trim();if(S==="ありんこ"||S==="アントス"||I==="ありんこ"||I==="アントス"||o.isHomeTop&&o.isHomeBot||(o.title||"").includes("紅白"))return}for(let S=0;S<o.maxInnings;S++){const I=o.topInnings[S],w=o.botInnings[S];if(!I&&!w)continue;const x=n(`${S+1}回`),E=I&&I!=="x"&&parseInt(I,10)||0,$=w&&w!=="x"&&parseInt(w,10)||0;o.isHomeTop?(x.ourRuns+=E,x.oppRuns+=$):o.isHomeBot?(x.ourRuns+=$,x.oppRuns+=E):x.ourRuns+=E+$}const m=new Map;let g=0;d.forEach(S=>{if(c&&!S.isHomeFielding)return;g++,t.errors.byInning[S.inning]=(t.errors.byInning[S.inning]||0)+1;const I=S.posName||"その他";if(t.errors.byPosition[I]=(t.errors.byPosition[I]||0)+1,S.fielderName){const w=Jt(S.fielderName);m.set(w,(m.get(w)||0)+1),t.errors.byPlayer[w]||(t.errors.byPlayer[w]=[]),t.errors.byPlayer[w].push({inning:`${o.date?o.date+" ":""}${S.inning}`,play:`[${I}] ${S.play}`})}});const b=o.isHomeTop?((_=o.topSum)==null?void 0:_.e)||0:o.isHomeBot&&((k=o.botSum)==null?void 0:k.e)||0;if(Array.isArray(l)&&(g===0||b>0&&g<b)){const S=new Map;l.forEach(I=>{var O,M;if(o.homeTid!=null&&I.tid!=null&&String(I.tid)!==String(o.homeTid))return;const w=Array.isArray(I.st)&&parseInt(I.st[4],10)||0;if(w<=0)return;const x=((O=u.get(parseInt(I.pid,10)))==null?void 0:O.name)||((M=ut.find(N=>N.id==I.pid))==null?void 0:M.name);if(!x)return;const E=Jt(x),$=ri[I.st[0]]||"守備";S.has(E)||S.set(E,{total:0,items:[]});const D=S.get(E);D.total+=w,D.items.push({posLabel:$,cnt:w})}),S.forEach((I,w)=>{let x=I.total-(m.get(w)||0);x<=0||(t.errors.byPlayer[w]||(t.errors.byPlayer[w]=[]),I.items.forEach(({posLabel:E,cnt:$})=>{const D=Math.min(x,$);for(let O=0;O<D;O++)t.errors.byPosition[E]=(t.errors.byPosition[E]||0)+1,t.errors.byInning.記録集計=(t.errors.byInning.記録集計||0)+1,t.errors.byPlayer[w].push({inning:o.date||"試合内",play:`記録失策 (${E})`});x-=D}))})}let h="1回表",f=null,p=null,y=0,v=0;i.forEach(S=>{const I=S.rnr,w=!c||S.isHomeBatting;(S.codes||[]).forEach(x=>{var N;const E=x.cd||"",$=(((N=x.pli)==null?void 0:N.sPlay)||"").trim();if(!$){y=S.ball,v=S.strk;return}const D=$.match(/^(\d+回(?:表|ｳﾗ|裏))/);D&&(h=D[1]);const O=$.match(/^\d+番(.+?)(?:#\d+)?$/);if(O){w?(f=O[1].trim(),p=a(f),p&&(p.pa++,s(I)&&p.chances.pa++)):(f=null,p=null),y=0,v=0;return}const M=$.match(/^\d+番.+?に代打(.+?)(?:#\d+)?$/);if(M&&w&&(f=M[1].trim(),p=a(f)),w&&(E.startsWith("Rs")||E.startsWith("Rf")||E.startsWith("Rd")||$.includes("盗塁"))){const F=$.match(/(?:ランナー|打者)([^0-9\s]+(?:\s[^0-9\s]+)?)(?:\d+塁|本塁|$)/);if(F){const T=Jt(F[1]);T&&T!=="打者"&&(t.steals[T]||(t.steals[T]={attempts:0,success:0,fail:0}),t.steals[T].attempts++,$.includes("失敗")||$.includes("アウト")?t.steals[T].fail++:t.steals[T].success++)}}if(w&&p){const F=$.match(/生還/g);if(F&&!E.startsWith("Ew")&&!E.startsWith("Ep")&&!E.startsWith("Dk")&&!E.startsWith("Rs")&&(p.rbi+=F.length,s(I)&&(p.chances.rbi+=F.length)),/^(H[1-4]|Go|Gob|Fo|Fob|Fof|Fol|Ko|Bb|Db|K[wpt])/.test(E)){const B=`${Math.min(3,y)}-${Math.min(2,v)}`;t.counts[B]||(t.counts[B]={pa:0,hits:0}),t.counts[B].pa++,/^H[1-4]/.test(E)&&t.counts[B].hits++,p.counts[B]||(p.counts[B]={pa:0,hits:0}),p.counts[B].pa++,/^H[1-4]/.test(E)&&p.counts[B].hits++}const L=n(h);/^H[1-4]/.test(E)?(p.hits++,p.ab++,s(I)&&p.chances.hits++,$.includes("レフト")?p.directions.left++:$.includes("センター")?p.directions.center++:$.includes("ライト")?p.directions.right++:$.includes("内野")||/ピッチャー|キャッチャー|ファースト|セカンド|サード|ショート/.test($)?p.directions.inner++:p.directions.other++):/^(Bb|Db)/.test(E)?p.walk++:E==="Ko"||/^K[wpt]/.test(E)?(p.strikeout++,p.ab++,L.outs.strikeout++):/^Gob?/.test(E)?(E.includes("Cb")||p.ab++,p.groundout++,L.outs.groundout++,$.includes("サード")||$.includes("ショート")?p.directions.left++:$.includes("セカンド")||$.includes("ファースト")?p.directions.right++:p.directions.inner++):/^Fo/.test(E)&&(p.flyout++,E.includes("Cf")||p.ab++,L.outs.flyout++,$.includes("レフト")?p.directions.left++:$.includes("センター")?p.directions.center++:$.includes("ライト")?p.directions.right++:p.directions.inner++)}y=S.ball,v=S.strk})})}),t}function cl(e){const t=e!=null&&e.sys?e.sys.find(a=>a.ke==="sysdata23"):null;if(!t||!t.va)return null;const n=Ve(t.va,null);return!n||!Array.isArray(n.pcl)?null:mi([{meta:{date:"",isHomeTop:!1,isHomeBot:!1,maxInnings:0,topInnings:[],botInnings:[]},pcl:n.pcl,errorEvents:[],fld:[],playerMap:new Map}])}async function ul(e){if(!e)return;await ts();const t=Object.keys(e.innings).sort((o,i)=>(parseInt(o,10)||99)-(parseInt(i,10)||99)),n=t.map(o=>e.innings[o].ourRuns),a=t.map(o=>e.innings[o].oppRuns);Gt.innings&&Gt.innings.destroy();const s=document.getElementById("chart-detail-innings");s&&(Gt.innings=new window.Chart(s.getContext("2d"),{type:"bar",data:{labels:t,datasets:[{label:"自チーム得点",data:n,backgroundColor:"rgba(16, 185, 129, 0.75)"},{label:"失点",data:a,backgroundColor:"rgba(239, 68, 68, 0.75)"}]},options:{responsive:!0,maintainAspectRatio:!1,scales:{y:{beginAtZero:!0,ticks:{stepSize:1}}}}}));const r=document.getElementById("detail-team-errors-summary");if(r){const o=Object.entries(e.errors.byPosition).sort((u,c)=>c[1]-u[1]),i=u=>{const c=String(u).match(/^(\d+)回(表|ｳﾗ|裏)?/);return c?parseInt(c[1],10)*10+(c[2]==="表"?0:1):9999},d=Object.entries(e.errors.byInning).sort((u,c)=>i(u[0])-i(c[0])||u[0].localeCompare(c[0])),l=o.reduce((u,[,c])=>u+c,0);o.length===0?r.innerHTML='<div class="text-gray-400 text-center py-6">対象試合で記録されたエラーはありません</div>':r.innerHTML=`
                <div class="flex items-center justify-between text-[11px] font-bold text-yellow-900 bg-yellow-100/70 border border-yellow-200 rounded px-2.5 py-1 mb-2">
                    <span>総記録エラー数</span>
                    <span class="text-sm font-black">${l} 件</span>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3">
                    ${o.map(([u,c])=>`
                        <div class="bg-yellow-50 border border-yellow-200 rounded p-2 text-center">
                            <div class="text-[11px] font-bold text-yellow-800">${Q(u)}</div>
                            <div class="text-lg font-black text-yellow-700">${c} 件</div>
                        </div>
                    `).join("")}
                </div>
                <div class="text-[11px] text-gray-600 border-t pt-2">
                    <strong>発生イニング別:</strong> ${d.map(([u,c])=>`${Q(u)}(${c})`).join(" / ")}
                </div>
            `}}function pi(){if(!It)return;const e=document.getElementById("detail-player-select");if(!e)return;const t=ut.map(o=>Jt(o.name)),n=Object.keys(It.batters),a=n.filter(o=>t.length===0?!0:t.some(i=>i&&(o.includes(i)||i.includes(o)))),s=(a.length>0?a:n).sort((o,i)=>(It.batterDisplayNames[o]||o).localeCompare(It.batterDisplayNames[i]||i));if(s.length===0){e.innerHTML='<option value="">該当する選手がいません</option>';return}const r=e.value;e.innerHTML=s.map(o=>`<option value="${Q(o)}">${Q(It.batterDisplayNames[o]||o)}</option>`).join(""),r&&s.includes(r)&&(e.value=r),e.onchange=function(o){So(o.target.value)},So(e.value||s[0])}async function So(e){if(!It||!e)return;await ts();const t=Jt(e),n=It.batters[t]||It.batters[e]||{pa:0,ab:0,hits:0,strikeout:0,walk:0,groundout:0,flyout:0,otherout:0,rbi:0,chances:{pa:0,hits:0},directions:{left:0,center:0,right:0,inner:0,other:0},counts:{}};document.getElementById("stat-p-hits").textContent=n.hits,document.getElementById("stat-p-strikeouts").textContent=n.strikeout,document.getElementById("stat-p-groundouts").textContent=n.groundout,document.getElementById("stat-p-flyouts").textContent=n.flyout,document.getElementById("stat-p-walks").textContent=n.walk||0,document.getElementById("stat-p-others").textContent=n.otherout;const a=n.ab||Math.max(0,n.pa-(n.walk||0)),s=a>0?n.hits/a:0;document.getElementById("stat-p-avg").textContent=s.toFixed(3).replace(/^0/,""),Gt.playerBattingResult&&Gt.playerBattingResult.destroy();const r=document.getElementById("chart-detail-player-batting-result").getContext("2d");Gt.playerBattingResult=new window.Chart(r,{type:"doughnut",data:{labels:["安打","三振","ゴロ","フライ","四死球","他"],datasets:[{data:[n.hits,n.strikeout,n.groundout,n.flyout,n.walk||0,n.otherout],backgroundColor:["#10B981","#EF4444","#FBBF24","#3B82F6","#6366F1","#9CA3AF"]}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1}}}}),Gt.playerDirection&&Gt.playerDirection.destroy();const o=[n.directions.left,n.directions.center,n.directions.right,n.directions.inner,n.directions.other],i=document.getElementById("chart-detail-player-direction").getContext("2d");Gt.playerDirection=new window.Chart(i,{type:"doughnut",data:{labels:["レフト方向","センター方向","ライト方向","内野・投捕","その他"],datasets:[{data:o,backgroundColor:["#EC4899","#3B82F6","#14B8A6","#F59E0B","#8B5CF6"]}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"bottom",labels:{boxWidth:10,font:{size:10}}}}}});const d=n.chances.pa,l=n.chances.hits,u=d>0?l/d:0;document.getElementById("stat-p-chance-avg").textContent=u.toFixed(3).replace(/^0/,""),document.getElementById("stat-p-chance-detail").textContent=`${d}打席 ${l}安打`,document.getElementById("stat-p-rbi").textContent=n.rbi;let c=It.steals[t]||{attempts:0,success:0};if(c.attempts===0){const _=Object.keys(It.steals).find(k=>t.includes(k)||k.includes(t));_&&(c=It.steals[_])}const m=c.attempts>0?c.success/c.attempts*100:0;document.getElementById("stat-p-steal-rate").textContent=m.toFixed(1)+"%",document.getElementById("stat-p-steal-detail").textContent=`成功 ${c.success} / 企図 ${c.attempts}`;const g=It.errors.byPlayer[t]||[];document.getElementById("stat-p-errors-count").textContent=`${g.length} 件`;const b=document.getElementById("stat-p-errors-detail");b&&(g.length===0?b.innerHTML='<div class="text-gray-400 text-center py-2">対象期間・試合でエラーの記録はありません</div>':b.innerHTML=g.map(_=>`
                <div class="border-b pb-1 last:border-0 mb-1">
                    <span class="font-bold text-blue-600 bg-blue-50 px-1 rounded">${Q(_.inning)}</span>
                    <span class="text-gray-700">${Q(_.play)}</span>
                </div>
            `).join(""));const h=n.counts||{},f=["0-0","1-0","2-0","3-0","0-1","1-1","2-1","3-1","0-2","1-2","2-2","3-2"],p=f.map(_=>h[_]?h[_].pa:0),y=f.map(_=>h[_]?h[_].hits:0);Gt.playerCount&&Gt.playerCount.destroy();const v=document.getElementById("chart-detail-player-count").getContext("2d");Gt.playerCount=new window.Chart(v,{type:"bar",data:{labels:f.map(_=>_+" count"),datasets:[{label:"打席数",data:p,backgroundColor:"rgba(99, 102, 241, 0.6)"},{label:"安打数",data:y,backgroundColor:"rgba(16, 185, 129, 0.8)"}]},options:{responsive:!0,maintainAspectRatio:!1,scales:{y:{beginAtZero:!0,ticks:{stepSize:1}}}}})}const ml="https://arcdgbzqfengqyvfbodt.supabase.co",pl="sb_publishable_Ei6ti5lKjAECmi36haftpw_DQsKMp4p";let Ze=null;try{!window.supabaseClient&&window.supabase&&window.supabase.createClient&&(window.supabaseClient=window.supabase.createClient(ml,pl)),Ze=window.supabaseClient}catch(e){console.error("Supabase Client initialize error:",e)}let je=[],Je="team_default",Qt=[],et=[],We=[],wt="",bs=null;function ta(){return je.find(e=>e.id===Je)||je[0]||{id:"team_default",name:"ありんこアントス (A軍)"}}function na(){return et.filter(e=>(e.teamId||"team_default")===Je)}function gl(){if(!bs){const e=ta();bs={id:"",name:"新規配置データ",teamId:Je,mode:ge,basePositions:{},customSubstitutions:[],battingOrder:{},playerSnapshots:{},headerInfo:{date:"",tournament:"",teamHome:e.name||"ありんこアントス",teamVisitor:"",manager:"",captain:"",scorer:"",stadium:"",time:""}}}return bs}function Te(){return We.find(e=>e.id===wt)||gl()}let ze=null,Me=null,ge=9;const gn={p:"投手",c:"捕手","1b":"一塁手","2b":"二塁手","3b":"三塁手",ss:"遊撃手",lf:"左翼手",cf:"中堅手",rf:"右翼手",dh:"指名打者"},ca={p:"1",c:"2","1b":"3","2b":"4","3b":"5",ss:"6",lf:"7",cf:"8",rf:"9",dh:"DH"},fl={1:"p",2:"c",3:"1b",4:"2b",5:"3b",6:"ss",7:"lf",8:"cf",9:"rf",10:"dh",d:"dh",dh:"dh",DH:"dh"},an=["p","c","1b","2b","3b","ss","lf","cf","rf"],sn=["p","c","1b","2b","3b","ss","lf","cf","rf","dh"];async function hs(){try{if(tc(),await hl(),Dn(),Vs(),La(),We.length>0){wt=We[0].id;const e=document.getElementById("sim-pattern-select");e&&(e.value=wt);const t=Te();t&&(ge=t.mode||9,t.teamId&&je.some(n=>n.id===t.teamId)&&(Je=t.teamId,Dn()))}Cn(),Ls("setup"),tt(),Ee()}catch(e){console.error("Fatal initialization error:",e),alert(`アプリケーションの初期化中にエラーが発生しました。
詳細: `+e.message)}}function bl(e){return e&&(e.basePositions||(e.basePositions={}),e.customSubstitutions||(e.customSubstitutions=[]),e.battingOrder||(e.battingOrder={}),e.headerInfo||(e.headerInfo={}),e.teamId||(e.teamId=e.headerInfo.teamId||"team_default"),e.mode===void 0&&(e.mode=9),e.playerSnapshots||(e.playerSnapshots=e.headerInfo.playerSnapshots||{}),e)}function Gs(e,t=!1){const n=e&&!t&&e.playerSnapshots?{...e.playerSnapshots}:{},a=new Set;return e&&(e.basePositions&&Object.values(e.basePositions).forEach(r=>r&&a.add(r)),e.battingOrder&&Object.values(e.battingOrder).forEach(r=>r&&a.add(r)),e.customSubstitutions&&e.customSubstitutions.forEach(r=>{var o,i;r.type==="sub"&&((o=r.details)!=null&&o.outPlayerId&&a.add(r.details.outPlayerId),(i=r.details)!=null&&i.inPlayerId&&a.add(r.details.inPlayerId))})),na().forEach(r=>a.add(r.id)),a.forEach(r=>{if(t||!n[r]){const o=et.find(i=>i.id===r);o&&(n[r]={id:o.id,name:o.name,number:o.number||""})}}),n}function Ht(e,t=null){if(!e)return null;const n=t||Te();if(n&&n.playerSnapshots&&n.playerSnapshots[e])return n.playerSnapshots[e];const a=et.find(s=>s.id===e);return a||{id:e,name:"未配置選手",number:""}}async function hl(){let e=!1;if(Ze)try{const{data:t,error:n}=await Ze.from("sim_players").select("*").order("created_at",{ascending:!0}),{data:a,error:s}=await Ze.from("sim_patterns").select("*").order("created_at",{ascending:!1}),{data:r}=await Ze.from("master_data").select("data").eq("key","SIM_TEAMS").single(),{data:o}=await Ze.from("master_data").select("data").eq("key","SIM_TEMPLATES").single(),{data:i}=await Ze.from("master_data").select("data").eq("key","SIM_PLAYERS_MAP").single();if(r&&Array.isArray(r.data)&&r.data.length>0?je=r.data:je=[{id:"team_default",name:"ありんこアントス (A軍)"},{id:"team_b",name:"ありんこアントス (B軍・ジュニア)"}],Je=je[0].id,o&&Array.isArray(o.data)?Qt=o.data:Qt=[],!n&&!s&&t&&a){const d=i&&typeof i.data=="object"?i.data:{};et=t.map(l=>({id:l.id,name:l.name,number:l.number||"",teamId:l.team_id||d[l.id]||"team_default"})),We=a.map(l=>{var u,c;return bl({id:l.id,name:l.name,teamId:((u=l.header_info)==null?void 0:u.teamId)||"team_default",mode:l.has_dh?10:9,basePositions:l.base_positions||{},customSubstitutions:l.custom_substitutions||[],battingOrder:l.batting_order||{},playerSnapshots:((c=l.header_info)==null?void 0:c.playerSnapshots)||{},headerInfo:l.header_info||{},created_at:l.created_at,updated_at:l.updated_at,isSynced:!0})}),We.sort((l,u)=>{const c=new Date(l.updated_at||l.created_at||(l.id.startsWith("pat_")?parseInt(l.id.replace("pat_","")):0)).getTime()||0;return(new Date(u.updated_at||u.created_at||(u.id.startsWith("pat_")?parseInt(u.id.replace("pat_","")):0)).getTime()||0)-c}),e=!0}else n&&console.error("Supabase load players error:",n),s&&console.error("Supabase load patterns error:",s)}catch(t){console.error("Supabase load failed:",t)}e||(je=[{id:"team_default",name:"ありんこアントス (A軍)"},{id:"team_b",name:"ありんこアントス (B軍・ジュニア)"}],Je=je[0].id,Qt=[],et=[{id:"p1",name:"とあ",number:"2",teamId:"team_default"},{id:"p2",name:"そうま",number:"10",teamId:"team_default"},{id:"p3",name:"あきと",number:"3",teamId:"team_default"},{id:"p4",name:"ゆうき",number:"4",teamId:"team_default"},{id:"p5",name:"あいのすけ",number:"1",teamId:"team_default"},{id:"p6",name:"けんせい",number:"6",teamId:"team_default"},{id:"p7",name:"りゅうと",number:"7",teamId:"team_default"},{id:"p8",name:"ながまさ",number:"8",teamId:"team_default"},{id:"p9",name:"そうすけ",number:"9",teamId:"team_default"},{id:"p10",name:"たいち",number:"5",teamId:"team_default"}],We=[])}async function zr(){if(!Ze)return null;try{const e=await Ze.from("master_data").upsert({key:"SIM_TEAMS",data:je});return e?e.error:null}catch(e){return console.error("Supabase teams sync error:",e),e}}async function gi(){if(!Ze)return null;try{const e=await Ze.from("master_data").upsert({key:"SIM_TEMPLATES",data:Qt});return e?e.error:null}catch(e){return console.error("Supabase templates sync error:",e),e}}async function yl(){if(!Ze)return null;try{const e={};et.forEach(t=>{e[t.id]=t.teamId||"team_default"}),await Ze.from("master_data").upsert({key:"SIM_PLAYERS_MAP",data:e})}catch(e){console.error("Supabase players map sync error:",e)}}async function ns(e,t=!1){if(!Ze)return null;try{let n;return t?n=await Ze.from("sim_players").delete().eq("id",e.id):n=await Ze.from("sim_players").upsert({id:e.id,name:e.name,number:e.number}),await yl(),n?n.error:null}catch(n){return console.error("Supabase player sync error:",n),n}}async function ks(e,t=!1){if(!Ze)return null;try{let n;if(t)n=await Ze.from("sim_patterns").delete().eq("id",e.id);else{const a=Gs(e);e.playerSnapshots=a;const s={...e.headerInfo||{},teamId:e.teamId||Je,playerSnapshots:a};n=await Ze.from("sim_patterns").upsert({id:e.id,name:e.name,has_dh:e.mode===10,base_positions:e.basePositions,custom_substitutions:e.customSubstitutions,batting_order:e.battingOrder||{},header_info:s,updated_at:new Date().toISOString()})}return n?n.error:null}catch(n){return console.error("Supabase pattern sync error:",n),n}}async function mt(e){e&&(await ks(e),La())}function Dn(){const e=document.getElementById("sim-team-select"),t=document.getElementById("new-sim-team"),n=document.getElementById("sim-current-team-label"),a=ta();n&&(n.textContent=`[${a.name}]`),e&&(e.innerHTML="",je.forEach(s=>{const r=document.createElement("option");r.value=s.id,r.textContent=s.name,e.appendChild(r)}),e.value=Je),t&&(t.innerHTML="",je.forEach(s=>{const r=document.createElement("option");r.value=s.id,r.textContent=s.name,t.appendChild(r)}),t.value=Je)}function Vs(){const e=document.getElementById("sim-template-select-inline"),t=document.getElementById("new-sim-template");e&&(e.innerHTML='<option value="">(選択して適用)</option>',Qt.forEach(n=>{const a=document.createElement("option");a.value=n.id,a.textContent=n.name,e.appendChild(a)})),t&&(t.innerHTML='<option value="">(未配置から開始)</option>',Qt.forEach(n=>{const a=document.createElement("option");a.value=n.id,a.textContent=n.name,t.appendChild(a)}))}async function xl(e="",t=null,n=null,a=null){const s="pat_"+Date.now(),r=t||Je,o=je.find(m=>m.id===r)||ta();let i={},d={},l=a!==null?a:ge;if(n){const m=Qt.find(g=>g.id===n);m&&(i=JSON.parse(JSON.stringify(m.basePositions||{})),d=JSON.parse(JSON.stringify(m.battingOrder||{})),l=m.mode||l)}ge=l,Je=r;const u={id:s,name:e||"新規データ",teamId:r,mode:ge,basePositions:i,customSubstitutions:[],battingOrder:d,playerSnapshots:Gs({basePositions:i,battingOrder:d}),headerInfo:{date:"",tournament:"",teamHome:o.name||"ありんこアントス",teamVisitor:"",manager:"",captain:"",scorer:"",stadium:"",time:""}};We.unshift(u),wt=s,await mt(u),Dn(),Cn(),La();const c=document.getElementById("sim-pattern-select");c&&(c.value=s)}function La(){const e=document.getElementById("sim-pattern-select");e&&(e.innerHTML='<option value="">選択してください...</option>',We.forEach(t=>{const n=document.createElement("option");n.value=t.id;const a=t.isSynced===!1?" (未同期)":"",s=je.find(o=>o.id===t.teamId),r=s?`[${s.name}] `:"";n.textContent=r+t.name+a,e.appendChild(n)}),wt&&(e.value=wt))}function Cn(){const e=document.getElementById("btn-sim-mode-9"),t=document.getElementById("btn-sim-mode-10");ge===9?(e.className="px-3 py-1.5 text-xs font-bold bg-amber-600 text-white transition",t.className="px-3 py-1.5 text-xs font-bold bg-white text-gray-700 border-l hover:bg-gray-50 transition"):(e.className="px-3 py-1.5 text-xs font-bold bg-white text-gray-700 transition",t.className="px-3 py-1.5 text-xs font-bold bg-amber-600 text-white border-l hover:bg-gray-50 transition")}function as(e){const t={...e.basePositions||{}},n=ge===9?an:sn;return Object.keys(t).forEach(s=>{n.includes(s)||delete t[s]}),(e.customSubstitutions||[]).filter(s=>s.active).forEach(s=>{if(s.type==="swap"){const{pos1:r,pos2:o}=s.details;if(n.includes(r)&&n.includes(o)){const i=t[r];t[r]=t[o],t[o]=i}}else if(s.type==="sub"){const{outPlayerId:r,inPlayerId:o,pos:i}=s.details;if(r){const d=Object.keys(t).find(l=>t[l]===r);d&&(t[d]=o)}else i&&n.includes(i)&&(t[i]=o)}else if(s.type==="rotation"){const o=s.details.positions.filter(i=>n.includes(i));if(o.length>1){const i=o.map(d=>t[d]);for(let d=0;d<o.length;d++){const l=i[(d-1+o.length)%o.length];t[o[d]]=l}}}}),t}function ss(e){const t=new Set;return(e.customSubstitutions||[]).filter(a=>a.active).forEach(a=>{a.type==="sub"&&a.details.outPlayerId&&t.add(a.details.outPlayerId)}),t}function va(e){e.battingOrder||(e.battingOrder={});const t=ge===9?an:sn,n=e.basePositions||{},a=new Set;t.forEach(i=>{n[i]&&a.add(n[i])}),Object.keys(e.battingOrder).forEach(i=>{const d=e.battingOrder[i];a.has(d)||delete e.battingOrder[i]});const s=new Set(Object.values(e.battingOrder)),r=[];a.forEach(i=>{s.has(i)||r.push(i)});const o=t.length;for(let i=1;i<=o&&r.length!==0;i++)if(!e.battingOrder[i]){const d=r.shift();e.battingOrder[i]=d}}function Ee(){const e=Te();if(!e)return;const t=as(e),n=ss(e),a=new Set(Object.values(t).filter(Boolean));va(e),vl(a,n),wl(a,n),El(t,e),_l(e),$l(e),Il(e)}function vl(e,t){const n=document.getElementById("sim-players-list"),a=document.getElementById("sim-player-count");if(!n)return;n.innerHTML="";const s=na();if(a&&(a.textContent=`${s.length} 人`),s.length===0){n.innerHTML='<span class="text-xs text-gray-400 p-2">このチームに登録されている選手がいません。</span>';return}s.forEach(r=>{const o=e.has(r.id),i=t.has(r.id),d=ze===r.id&&Me==="players-list",l=document.createElement("div");l.className=`sim-player-badge ${o?"assigned":""} ${i?"retired":""} ${d?"selected":""}`,l.setAttribute("data-player-id",r.id),!o&&!i&&(l.setAttribute("draggable","true"),l.addEventListener("dragstart",fi));const u=r.number?`#${r.number} `:"";l.innerHTML=`
            <span>${u}${Ne(r.name)}${i?" (交代済)":""}</span>
            <span class="sim-player-edit-btn" data-player-id="${r.id}" title="選手名・背番号を編集">✏️</span>
            <span class="sim-player-delete-btn" data-player-id="${r.id}" title="削除">×</span>
        `,l.addEventListener("click",c=>{if(c.target.classList.contains("sim-player-edit-btn")){c.stopPropagation(),Ul(r.id);return}if(c.target.classList.contains("sim-player-delete-btn")){c.stopPropagation(),Vl(r.id);return}o||i||hi(r.id,"players-list")}),n.appendChild(l)})}function wl(e,t){const n=document.getElementById("sim-bench-list");if(!n)return;n.innerHTML="";const s=na().filter(r=>!e.has(r.id)&&!t.has(r.id));if(s.length===0){n.innerHTML='<span class="text-xs text-gray-400 p-1">控え選手はいません。</span>';return}s.forEach(r=>{const o=ze===r.id&&Me==="bench",i=document.createElement("div");i.className=`sim-player-badge sim-bench-badge ${o?"selected":""}`,i.setAttribute("data-player-id",r.id),i.setAttribute("draggable","true");const d=r.number?`#${r.number} `:"";i.innerHTML=`<span>${d}${Ne(r.name)}</span>`,i.addEventListener("dragstart",fi),i.addEventListener("click",()=>{hi(r.id,"bench")}),n.appendChild(i)})}function El(e,t){const n=document.getElementById("sim-field-positions");if(!n)return;n.innerHTML="",(ge===9?an:sn).forEach(s=>{const r=e[s],o=Ht(r,t),i=(t.basePositions||{})[s]!==r&&r,d=ze&&Me===s,l=document.createElement("div");l.className=`sim-pos-slot pos-${s} ${d?"swap-selected":""}`,l.setAttribute("data-position",s),l.addEventListener("dragover",Bl),l.addEventListener("dragleave",Al),l.addEventListener("drop",Tl),l.addEventListener("click",()=>{Dl(s)});const u=o&&o.number?`#${o.number} `:"";l.innerHTML=`
            <div class="sim-pos-title">${gn[s]}</div>
            <div class="sim-pos-player ${i?"player-changed":""}">
                ${o?u+Ne(o.name):'<span class="text-gray-300 text-xs font-normal">未配置</span>'}
            </div>
        `,n.appendChild(l)})}function _l(e){const t=document.getElementById("sim-batting-order-list");if(!t)return;t.innerHTML="";const n=ge===9?an:sn,a=n.length,s=e.basePositions||{},r={};n.forEach(o=>{const i=s[o];i&&(r[i]=o)});for(let o=1;o<=a;o++){const i=e.battingOrder[o],d=i?Ht(i,e):null,l=d?r[d.id]:null,u=l?gn[l]:"未配置",c=document.createElement("div");d?c.className="flex items-center justify-between bg-amber-50/50 border border-amber-100 rounded-lg p-2 text-xs transition-colors duration-150":c.className="flex items-center justify-between bg-gray-50/50 border border-dashed border-gray-200 rounded-lg p-2 text-xs text-gray-400 transition-colors duration-150";const m=document.createElement("div");m.className="flex items-center gap-1 shrink-0";const g=document.createElement("button");g.className="px-2 py-1 bg-amber-100 hover:bg-amber-200 disabled:opacity-30 disabled:cursor-not-allowed text-amber-900 font-bold rounded text-[10px] leading-none transition shadow-sm",g.textContent="▲",o===1&&(g.disabled=!0),g.addEventListener("click",()=>ko(o,"up"));const b=document.createElement("button");b.className="px-2 py-1 bg-amber-100 hover:bg-amber-200 disabled:opacity-30 disabled:cursor-not-allowed text-amber-900 font-bold rounded text-[10px] leading-none transition shadow-sm",b.textContent="▼",o===a&&(b.disabled=!0),b.addEventListener("click",()=>ko(o,"down")),m.appendChild(g),m.appendChild(b);let h="";if(d){const f=d.number?`#${d.number} `:"";h=`
                <div class="flex items-center gap-2">
                    <span class="bg-amber-600 text-white font-bold rounded-full w-5 h-5 flex items-center justify-center text-[10px]">${o}</span>
                    <span class="font-bold text-gray-800">${f}${Ne(d.name)}</span>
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
            `;c.innerHTML=h,c.appendChild(m),t.appendChild(c)}}async function ko(e,t){const n=Te();if(!n)return;n.battingOrder||(n.battingOrder={});const a=t==="up"?e-1:e+1,r=(ge===9?an:sn).length;if(a<1||a>r)return;const o=n.battingOrder[e],i=n.battingOrder[a];o&&i?(n.battingOrder[e]=i,n.battingOrder[a]=o):o?(n.battingOrder[a]=o,delete n.battingOrder[e]):i&&(n.battingOrder[e]=i,delete n.battingOrder[a]),await mt(n),Ee()}function Jr(e,t,n,a=null){if(!e)return{code:"",desc:"",fullDesc:""};const s=a||Te();if(e.type==="sub"){const{outPlayerId:r,inPlayerId:o}=e.details,i=Ht(r,s),d=Ht(o,s),l=i?i.name:"不明",u=d?d.name:"不明",c=Object.keys(t).find(p=>t[p]===r),m=c&&ca[c]||"",g=c?gn[c]||"":"選手",b=m?`交代 (${m})`:"交代",h=n?`<span class="font-bold text-amber-900">${Ne(l)}</span>に代わって<span class="font-bold text-amber-900">${Ne(u)}</span>`:`${l}に代わって${u}`,f=`${g}の${l}に代わりまして、${u}が入ります。`;return{code:b,desc:h,fullDesc:f}}else if(e.type==="rotation"){const r=e.details.positions||[],i=r.map(c=>ca[c]||c).join("-"),d=[];for(let c=0;c<r.length-1;c++){const m=r[c],g=r[c+1],b=t[m],h=Ht(b,s);if(h){const f=n?`<span class="font-bold text-amber-900">${Ne(h.name)}</span>`:h.name;d.push(`${f}が${gn[g]}`)}}const l=d.join("、"),u=l?`${l}へ。`:"ポジション交代";return{code:i,desc:l,fullDesc:u}}else if(e.type==="swap"){const{pos1:r,pos2:o}=e.details,i=t[r],d=t[o],l=Ht(i,s),u=Ht(d,s),c=ca[r]||r,m=ca[o]||o,g=gn[r]||"",b=gn[o]||"",h=l?l.name:"未配置",f=u?u.name:"未配置",p=`${c}⇔${m}`,y=n?`<span class="font-bold text-amber-900">${Ne(h)}</span>と<span class="font-bold text-amber-900">${Ne(f)}</span>の入れ替え`:`${h}と${f}の入れ替え`,v=`${g}の${h}と${b}の${f}が入れ替わります。`;return{code:p,desc:y,fullDesc:v}}return{code:"",desc:"",fullDesc:""}}function $l(e){const t=document.getElementById("sim-sub-rules-list");if(!t)return;t.innerHTML="";const n=e.customSubstitutions||[];if(n.length===0){t.innerHTML='<p class="text-xs text-gray-400 text-center py-4">登録された交代はありません。</p>';return}const a=ge===9?an:sn;let s={...e.basePositions||{}};n.forEach(r=>{const o=Jr(r,s,!0);if(r.active){if(r.type==="swap"){const{pos1:l,pos2:u}=r.details;if(a.includes(l)&&a.includes(u)){const c=s[l];s[l]=s[u],s[u]=c}}else if(r.type==="sub"){const{outPlayerId:l,inPlayerId:u,pos:c}=r.details;if(l){const m=Object.keys(s).find(g=>s[g]===l);m&&(s[m]=u)}else c&&a.includes(c)&&(s[c]=u)}else if(r.type==="rotation"){const u=r.details.positions.filter(c=>a.includes(c));if(u.length>1){const c=u.map(m=>s[m]);for(let m=0;m<u.length;m++){const g=c[(m-1+u.length)%u.length];s[u[m]]=g}}}}const i=document.createElement("div");i.className=`sub-rule-card ${r.active?"active":""}`;const d=r.name?`<span class="text-[10px] font-bold text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded leading-none inline-block mb-1 border border-amber-200/50">${Ne(r.name)}</span>`:"";i.innerHTML=`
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
        `,i.querySelector('input[type="checkbox"]').addEventListener("change",l=>{Sl(r.id,l.target.checked)}),i.querySelector(".btn-delete-rule").addEventListener("click",()=>{Ll(r.id)}),t.appendChild(i)})}function Il(e){const t=document.getElementById("sim-announcement-logs");if(!t)return;t.innerHTML="";const n=(e.customSubstitutions||[]).filter(r=>r.active);if(n.length===0){t.innerHTML='<p class="text-xs text-gray-400 text-center py-2">適用中の交代はありません（基本配置のままです）。</p>';return}const a=ge===9?an:sn;let s={...e.basePositions||{}};n.forEach(r=>{const o=Jr(r,s,!1);if(r.type==="swap"){const{pos1:l,pos2:u}=r.details;if(a.includes(l)&&a.includes(u)){const c=s[l];s[l]=s[u],s[u]=c}}else if(r.type==="sub"){const{outPlayerId:l,inPlayerId:u,pos:c}=r.details;if(l){const m=Object.keys(s).find(g=>s[g]===l);m&&(s[m]=u)}else c&&a.includes(c)&&(s[c]=u)}else if(r.type==="rotation"){const u=r.details.positions.filter(c=>a.includes(c));if(u.length>1){const c=u.map(m=>s[m]);for(let m=0;m<u.length;m++){const g=c[(m-1+u.length)%u.length];s[u[m]]=g}}}const i=r.name?`【${Ne(r.name)}】`:"",d=document.createElement("div");d.className="announcement-item",d.innerHTML=`
            <span class="bg-amber-100 text-amber-800 text-[10px] px-1.5 py-0.5 rounded font-mono shrink-0">${o.code}</span>
            <span class="text-xs font-semibold truncate text-amber-900">${i}${o.fullDesc}</span>
        `,t.appendChild(d)})}function tt(){const e=Te();if(!e)return;const t=ge===9?an:sn,n=document.getElementById("sub-player-out"),a=document.getElementById("sub-player-in"),s=as(e),r=new Set(Object.values(s).filter(Boolean)),o=ss(e);if(n&&(n.innerHTML="",t.forEach(d=>{var u;const l=s[d];if(l){const c=((u=Ht(l,e))==null?void 0:u.name)||"未配置",m=document.createElement("option");m.value=l,m.textContent=`${c} (${gn[d]})`,n.appendChild(m)}})),a){a.innerHTML="";const l=na().filter(u=>!r.has(u.id)&&!o.has(u.id));l.length===0?a.innerHTML='<option value="">控え選手なし</option>':l.forEach(u=>{const c=document.createElement("option");c.value=u.id,c.textContent=u.name,a.appendChild(c)})}const i=document.getElementById("rot-input-text");i&&(i.value="")}async function Sl(e,t){const n=Te();if(!n)return;const a=n.customSubstitutions.find(s=>s.id===e);a&&(a.active=t,await mt(n),tt(),Ee())}async function kl(){const e=Te();if(!e)return;const t=document.getElementById("rule-type-select"),n=t?t.value:"rotation";let a={};if(n==="sub"){const d=document.getElementById("sub-player-out").value,l=document.getElementById("sub-player-in").value;if(!d){alert("退く選手を選択してください。");return}if(!l){alert("入る控え選手を選択してください。");return}a={outPlayerId:d,inPlayerId:l}}else if(n==="rotation"){const d=document.getElementById("rot-input-text"),l=d?d.value.trim():"";if(!l){alert("交代ルートを入力してください（例: 1-3-1）。");return}if(!/^[0-9a-zA-Z]+(-[0-9a-zA-Z]+)*$/.test(l)){alert("入力形式が正しくありません。半角数字・英字とハイフンで入力してください（例: 1-3-1）。");return}const u=l.split("-").filter(Boolean);if(u.length<2){alert("交代には最低2つのポジションが必要です（例: 1-3）。");return}const c=ge===9?an:sn,m=[];for(const g of u){const b=fl[g];if(!b){alert(`無効なポジション番号「${g}」が含まれています。1〜9またはDHを指定してください。`);return}if(!c.includes(b)){alert(`ポジション「${g}」(${gn[b]||b})は、現在の守備モード（DH${ge===10?"あり":"なし"}）では使用できません。`);return}m.push(b)}for(let g=0;g<m.length-1;g++)if(m[g]===m[g+1]){alert("隣り合うポジションに同じものを指定することはできません（例: 1-1-3 は不可）。");return}a={positions:m}}const s=document.getElementById("rule-name-input"),r=s?s.value.trim():"",o={id:"rule_"+Date.now(),name:r,type:n,active:!1,details:a};e.customSubstitutions||(e.customSubstitutions=[]),e.customSubstitutions.push(o),await mt(e),s&&(s.value="");const i=document.getElementById("rot-input-text");i&&(i.value=""),tt(),Ee(),Ls("subrules")}async function Ll(e){const t=Te();t&&(t.customSubstitutions=t.customSubstitutions.filter(n=>n.id!==e),await mt(t),tt(),Ee())}function Ls(e){const t=document.getElementById("tab-btn-setup"),n=document.getElementById("tab-btn-subrules"),a=document.getElementById("panel-setup"),s=document.getElementById("panel-subrules");e==="setup"?(t.className="flex-1 py-2 px-3 text-center text-sm font-bold bg-amber-600 text-white transition",n.className="flex-1 py-2 px-3 text-center text-sm font-bold bg-white text-gray-700 border-l hover:bg-gray-50 transition",a.classList.remove("hidden"),s.classList.add("hidden")):(t.className="flex-1 py-2 px-3 text-center text-sm font-bold bg-white text-gray-700 transition",n.className="flex-1 py-2 px-3 text-center text-sm font-bold bg-amber-600 text-white border-l hover:bg-gray-50 transition font-bold",a.classList.add("hidden"),s.classList.remove("hidden"))}function fi(e){const t=e.currentTarget.getAttribute("data-player-id");e.dataTransfer.setData("text/plain",t);let n="bench";e.currentTarget.parentNode.id==="sim-players-list"&&(n="players-list"),e.dataTransfer.setData("source-pos",n)}function Bl(e){e.preventDefault(),e.currentTarget.classList.add("drag-over")}function Al(e){e.currentTarget.classList.remove("drag-over")}function Tl(e){e.preventDefault(),e.currentTarget.classList.remove("drag-over");const t=e.dataTransfer.getData("text/plain"),n=e.currentTarget.getAttribute("data-position");!t||!n||bi(t,n)}async function bi(e,t){const n=Te();if(!n)return;n.basePositions||(n.basePositions={});let a=null;Object.keys(n.basePositions).forEach(r=>{n.basePositions[r]===e&&(a=r)});const s=n.basePositions[t];a&&(n.basePositions[a]=s),n.basePositions[t]=e,va(n),await mt(n),ze=null,Me=null,tt(),Ee()}function hi(e,t){ze===e&&Me===t?(ze=null,Me=null):(ze=e,Me=t),Ee()}async function Dl(e){const t=Te();if(!t)return;t.basePositions||(t.basePositions={});const n=t.basePositions[e];if(ze)if(Me!=="players-list"&&Me!=="bench"){const a=t.basePositions[Me];t.basePositions[Me]=n,t.basePositions[e]=a,va(t),await mt(t),ze=null,Me=null,tt(),Ee()}else bi(ze,e);else n&&(ze=n,Me=e,Ee())}async function Cl(e){const t=Te();t&&(t.basePositions||(t.basePositions={}),t.basePositions[e]=null,va(t),await mt(t),ze=null,Me=null,tt(),Ee())}async function Nl(){const e=prompt(`新しいチーム名を入力してください:
(例: ありんこアントス (B軍), ジュニア選抜など)`);if(!e||!e.trim())return;const t=e.trim();if(je.some(a=>a.name===t)){alert("同じ名前のチームが既に存在します。");return}const n={id:"team_"+Date.now(),name:t};je.push(n),Je=n.id,await zr(),Dn(),Ee()}async function Ml(){const e=ta(),t=prompt("チーム名を変更してください:",e.name);if(!t||!t.trim())return;const n=t.trim();if(n!==e.name){if(je.some(a=>a.id!==e.id&&a.name===n)){alert("同じ名前のチームが既に存在します。");return}e.name=n,await zr(),Dn(),La(),Ee()}}async function Rl(){if(je.length<=1){alert("登録チームが1つのみのため、削除できません。");return}const e=ta(),t=na();let n=`チーム「${e.name}」を削除しますか？`;if(t.length>0&&(n+=`
※このチームに登録されている ${t.length} 名の選手データも削除されます。`),!confirm(n))return;const a=new Set(t.map(s=>s.id));et=et.filter(s=>!a.has(s.id));for(const s of t)await ns(s,!0);je=je.filter(s=>s.id!==e.id),Je=je[0].id,await zr(),Dn(),Ee()}function Pl(e){Je=e.target.value;const t=document.getElementById("sim-current-team-label"),n=ta();t&&(t.textContent=`[${n.name}]`),ze=null,Me=null,tt(),Ee()}async function Ol(){const e=Te();if(!e)return;const t=e.name?`${e.name}の基本形`:"基本配置パターン",n=prompt(`初期パターン（テンプレート）の登録名を入力してください:
(例: A軍 守備基本形、10人制DH基本配置など)`,t);if(!n||!n.trim())return;const a=n.trim(),s={id:"tmpl_"+Date.now(),name:a,mode:ge,basePositions:JSON.parse(JSON.stringify(e.basePositions||{})),battingOrder:JSON.parse(JSON.stringify(e.battingOrder||{}))};Qt.push(s),await gi(),Vs(),alert(`初期パターン「${a}」を登録しました。
新規作成時や初期パターンセレクタからいつでも適用できます。`)}async function Fl(e){if(!e)return;const t=Qt.find(s=>s.id===e);if(!t)return;if(!confirm(`初期パターン「${t.name}」を現在のグラウンドに適用しますか？
（現在のスタメン配置・打順が上書きされます）`)){const s=document.getElementById("sim-template-select-inline");s&&(s.value="");return}const n=Te();n&&(n.basePositions=JSON.parse(JSON.stringify(t.basePositions||{})),n.battingOrder=JSON.parse(JSON.stringify(t.battingOrder||{})),t.mode&&(n.mode=t.mode,ge=t.mode,Cn()),await mt(n));const a=document.getElementById("sim-template-select-inline");a&&(a.value=""),tt(),Ee()}async function Hl(){const e=document.getElementById("sim-template-select-inline"),t=e?e.value:"";if(!t){alert("削除したい初期パターンを選択してください。");return}const n=Qt.find(a=>a.id===t);n&&confirm(`初期パターン「${n.name}」を削除しますか？`)&&(Qt=Qt.filter(a=>a.id!==t),await gi(),Vs(),alert(`初期パターン「${n.name}」を削除しました。`))}function ql(){const e=document.getElementById("sim-new-modal");if(!e)return;Dn(),Vs();const t=document.getElementById("new-sim-name");if(t){const r=new Date,o=`${r.getFullYear()}/${String(r.getMonth()+1).padStart(2,"0")}/${String(r.getDate()).padStart(2,"0")}`;t.value=`${o} 練習試合`}const n=document.getElementById("new-sim-team");n&&(n.value=Je);const a=document.getElementById("new-sim-template");a&&(a.value="");const s=document.querySelector(`input[name="new-sim-dh-mode"][value="${ge}"]`);s&&(s.checked=!0),e.classList.remove("hidden")}function vr(){const e=document.getElementById("sim-new-modal");e&&e.classList.add("hidden")}async function jl(){const e=document.getElementById("new-sim-name"),t=document.getElementById("new-sim-team"),n=document.getElementById("new-sim-template"),a=document.querySelector('input[name="new-sim-dh-mode"]:checked'),s=e?e.value.trim():"",r=t?t.value:Je,o=n?n.value:null,i=a?parseInt(a.value,10):9;if(!s){alert("シミュレーションデータ名を入力してください。");return}await xl(s,r,o,i),vr(),tt(),Ee()}async function rr(){const e=document.getElementById("sim-new-player-input"),t=document.getElementById("sim-new-player-number");if(!e)return;const n=e.value.trim(),a=t?t.value.trim():"";if(!n)return;if(na().some(o=>o.name===n)){alert("このチームには同じフルネームの選手が既に登録されています。");return}const r={id:"p_"+Date.now()+"_"+Math.random().toString(36).substr(2,5),name:n,number:a,teamId:Je};et.push(r),await ns(r),e.value="",t&&(t.value=""),tt(),Ee()}function Ul(e){const t=et.find(o=>o.id===e);if(!t)return;const n=document.getElementById("sim-edit-player-modal"),a=document.getElementById("edit-player-id"),s=document.getElementById("edit-player-name"),r=document.getElementById("edit-player-number");a&&(a.value=t.id),s&&(s.value=t.name),r&&(r.value=t.number||""),n&&n.classList.remove("hidden"),s&&(s.focus(),s.select())}function wr(){const e=document.getElementById("sim-edit-player-modal");e&&e.classList.add("hidden")}async function or(){const e=document.getElementById("edit-player-id"),t=document.getElementById("edit-player-name"),n=document.getElementById("edit-player-number"),a=e?e.value:"",s=t?t.value.trim():"",r=n?n.value.trim():"";if(!a)return;if(!s){alert("選手フルネームを入力してください。");return}const o=et.find(d=>d.id===a);if(!o)return;if(na().some(d=>d.id!==a&&d.name===s)){alert("このチームには同じフルネームの別の選手が既に登録されています。");return}o.name=s,o.number=r,await ns(o),wr(),tt(),Ee()}async function Gl(){const e=Te();if(!e){alert("配置データが選択されていません。");return}e.playerSnapshots=Gs(e,!0),e.headerInfo||(e.headerInfo={}),e.headerInfo.playerSnapshots=e.playerSnapshots,await mt(e),tt(),Ee(),alert(`配置データ「${e.name||"現在のデータ"}」の選手情報（氏名・背番号）をマスターの最新データで上書き更新しました。`)}async function Vl(e){const t=et.find(n=>n.id===e);if(t&&confirm(`選手「${t.name}」を削除しますか？
（データベースの全データ配置・交代設定からも削除されます）`)){et=et.filter(n=>n.id!==e),await ns(t,!0);for(const n of We){let a=!1;if(n.basePositions||(n.basePositions={}),Object.keys(n.basePositions).forEach(s=>{n.basePositions[s]===e&&(n.basePositions[s]=null,a=!0)}),n.battingOrder&&Object.keys(n.battingOrder).forEach(s=>{n.battingOrder[s]===e&&(delete n.battingOrder[s],a=!0)}),n.customSubstitutions){const s=n.customSubstitutions.length;n.customSubstitutions=n.customSubstitutions.filter(r=>r.type==="sub"?r.details.outPlayerId!==e&&r.details.inPlayerId!==e:!0),n.customSubstitutions.length!==s&&(a=!0)}a&&await mt(n)}ze===e&&(ze=null,Me=null),tt(),Ee()}}async function Wl(){const e=document.getElementById("sim-pattern-select");if(!e)return;const t=e.value;let n=!1,a=null,s="";const r=Te();if(t){const o=e.options[e.selectedIndex];confirm(`現在「${o.text}」が選択されています。
このデータに上書き保存しますか？
（「キャンセル」を選ぶと新規保存になります）`)&&(n=!0,s=o.text,a=t)}if(!n){const o=r?r.name:"新規配置データ",i=prompt("保存名を入力してください：",o);if(!i)return;if(s=i.trim(),!s){alert("有効な保存名を入力してください。");return}}try{if(n&&a){if(r){r.name=s,r.teamId=Je,r.mode=ge,r.updated_at=new Date().toISOString();const i=await ks(r);if(i)throw i;const d=We.findIndex(l=>l.id===r.id);d>0&&(We.splice(d,1),We.unshift(r)),alert(`データ「${s}」を上書き保存しました。`)}}else{const i="pat_"+Date.now(),d=ta(),l=new Date().toISOString(),u={id:i,name:s,teamId:Je,mode:ge,created_at:l,updated_at:l,basePositions:r?{...r.basePositions||{}}:{},customSubstitutions:r?JSON.parse(JSON.stringify(r.customSubstitutions||[])):[],battingOrder:r?{...r.battingOrder||{}}:{},playerSnapshots:r&&r.playerSnapshots?{...r.playerSnapshots}:Gs(r),headerInfo:r?JSON.parse(JSON.stringify(r.headerInfo||{})):{date:"",tournament:"",teamHome:d.name||"ありんこアントス",teamVisitor:"",manager:"",captain:"",scorer:"",stadium:"",time:""}};We.unshift(u),wt=i;const c=await ks(u);if(c)throw c;alert(`データ「${s}」を保存しました。`)}La();const o=document.getElementById("sim-pattern-select");o&&(o.value=wt),Ee()}catch(o){console.error("Save pattern error:",o),alert(`保存に失敗しました。
エラー詳細: ${o.message||o}`)}}async function zl(){const e=Te();if(!e||!e.id){alert("削除する配置データが選択されていません。");return}if(!confirm(`配置データ「${e.name}」を削除しますか？
（データベースから削除されます）`))return;We=We.filter(n=>n.id!==wt);const t=await ks(e,!0);We.length>0?wt=We[0].id:wt="",La(),alert(t?`データ「${e.name}」のデータベースからの削除に失敗しました。
エラー詳細: ${t.message||t}`:`データ「${e.name}」を削除しました。`),ze=null,Me=null,Cn(),tt(),Ee()}async function Jl(e){const t=e.target.value;if(!t)wt="",bs=null,ze=null,Me=null,Ee();else{wt=t;const n=Te();n&&(ge=n.mode||9,n.teamId&&je.some(a=>a.id===n.teamId)&&(Je=n.teamId,Dn())),ze=null,Me=null,Cn(),tt(),Ee()}}function Yl(){const e=Te();if(!e)return;const t=as(e),n=ss(e),a=e.headerInfo||{};document.getElementById("member-input-date").value=a.date||"",document.getElementById("member-input-tournament").value=a.tournament||"",document.getElementById("member-input-team-home").value=a.teamHome||"ありんこアントス",document.getElementById("member-input-team-visitor").value=a.teamVisitor||"",document.getElementById("member-input-manager").value=a.manager||"",document.getElementById("member-input-captain").value=a.captain||"",document.getElementById("member-input-scorer").value=a.scorer||"",document.getElementById("member-input-stadium").value=a.stadium||"",document.getElementById("member-input-time").value=a.time||"",yi(e,t,n);const s=document.getElementById("sim-member-modal");s&&s.classList.remove("hidden")}function Kl(){const e=Te();if(!e)return;e.headerInfo||(e.headerInfo={}),e.headerInfo.date=document.getElementById("member-input-date").value.trim(),e.headerInfo.tournament=document.getElementById("member-input-tournament").value.trim(),e.headerInfo.teamHome=document.getElementById("member-input-team-home").value.trim(),e.headerInfo.teamVisitor=document.getElementById("member-input-team-visitor").value.trim(),e.headerInfo.manager=document.getElementById("member-input-manager").value.trim(),e.headerInfo.captain=document.getElementById("member-input-captain").value.trim(),e.headerInfo.scorer=document.getElementById("member-input-scorer").value.trim(),e.headerInfo.stadium=document.getElementById("member-input-stadium").value.trim(),e.headerInfo.time=document.getElementById("member-input-time").value.trim(),mt(e);const t=as(e),n=ss(e);yi(e,t,n)}function yi(e,t,n){const a=ge===9?an:sn,s=e.headerInfo||{};let r=`【 メンバー表 (Ants) 】
`;r+=`日時: ${s.date||"未設定"}  時間: ${s.time||"未設定"}
`,r+=`大会: ${s.tournament||"未設定"}  球場: ${s.stadium||"未設定"}
`,r+=`対戦: ${s.teamHome||"未設定"} vs ${s.teamVisitor||"未設定"}
`,r+=`監督: ${s.manager||"未設定"}  主将: ${s.captain||"未設定"}  スコアラー: ${s.scorer||"未設定"}
`,r+=`------------------------------------

`,r+=`◆ スターティングメンバー (打順順)
`;const o=a.length,i=e.basePositions||{},d={};a.forEach(g=>{const b=i[g];b&&(d[b]=g)});for(let g=1;g<=o;g++){const b=e.battingOrder[g];if(b){const h=Ht(b,e),f=d[b];if(h&&f){const p=ca[f],y=h.number?` [#${h.number}]`:"";r+=`${g}. [${p}] ${gn[f]} : ${h.name}${y}
`}}}r+=`
◆ 控え選手 (ベンチ)
`;const l=new Set(Object.values(t).filter(Boolean)),u=et.filter(g=>!l.has(g.id)&&!n.has(g.id));u.length===0?r+=`(なし)
`:u.forEach(g=>{const b=Ht(g.id,e),h=b.number?` [#${b.number}]`:"";r+=`・${b.name}${h}
`}),r+=`
◆ 交代履歴
`;const c=(e.customSubstitutions||[]).filter(g=>g.active);if(c.length===0)r+=`(なし: 基本配置のままです)
`;else{let g={...e.basePositions||{}};c.forEach((b,h)=>{const f=Jr(b,g,!1,e);if(r+=`${h+1}. [${f.code}] ${f.fullDesc}
`,b.type==="swap"){const{pos1:p,pos2:y}=b.details,v=g[p];g[p]=g[y],g[y]=v}else if(b.type==="sub"){const{outPlayerId:p,inPlayerId:y}=b.details,v=Object.keys(g).find(_=>g[_]===p);v&&(g[v]=y)}else if(b.type==="rotation"){const p=b.details.positions,y=p.map(v=>g[v]);for(let v=0;v<p.length;v++){const _=y[(v-1+p.length)%p.length];g[p[v]]=_}}})}const m=document.getElementById("sim-member-text");m&&(m.value=r)}function Ql(){const e=document.getElementById("sim-member-text");e&&(e.select(),document.execCommand("copy"),alert("メンバー表をクリップボードにコピーしました！"))}function Lo(){const e=document.getElementById("sim-member-modal");e&&e.classList.add("hidden")}function Xl(){const e=Te();if(!e)return;const t=as(e),n=ss(e),a=ge===9?an:sn,s=e.headerInfo||{},r=e.basePositions||{},o={};a.forEach(b=>{const h=r[b];h&&(o[h]=b)});const i=a.length,d=[];for(let b=1;b<=i;b++){const h=e.battingOrder[b];if(h){const f=Ht(h,e),p=o[h];f&&p&&d.push({order:b,posNum:ca[p],name:f.name,number:f.number||""})}}for(;d.length<9;)d.push({order:d.length+1,posNum:"",name:"",number:""});const l=new Set(Object.values(t).filter(Boolean)),u=et.filter(b=>!l.has(b.id)&&!n.has(b.id)),c=[];for(let b=0;b<6;b++){const h=b*2,f=b*2+1,p=u[h],y=u[f],v=p?Ht(p.id,e):null,_=y?Ht(y.id,e):null;c.push({leftName:v?v.name:"",leftNumber:v&&v.number||"",rightName:_?_.name:"",rightNumber:_&&_.number||""})}let m="";for(let b=1;b<=4;b++){let h="";d.forEach(v=>{h+=`
                <tr>
                    <td class="cell-order">${v.order}</td>
                    <td class="cell-pos">${v.posNum}</td>
                    <td class="cell-name">${Ne(v.name)}</td>
                    <td class="cell-number">${v.number}</td>
                </tr>
            `}),ge===10&&d.length<10&&(h+='<tr><td class="cell-order">10</td><td class="cell-pos"></td><td class="cell-name"></td><td class="cell-number"></td></tr>');const f=ge===10?11:10,p=d.length;for(let v=p;v<f;v++)h+='<tr><td class="cell-order"></td><td class="cell-pos"></td><td class="cell-name"></td><td class="cell-number"></td></tr>';let y="";c.forEach(v=>{y+=`
                <tr>
                    <td class="cell-bench-name">${Ne(v.leftName)}</td>
                    <td class="cell-bench-num">${v.leftNumber}</td>
                    <td class="cell-bench-name">${Ne(v.rightName)}</td>
                    <td class="cell-bench-num">${v.rightNumber}</td>
                </tr>
            `}),m+=`
            <div class="sheet-card">
                <div class="card-page-idx">(${b}/4)</div>
                <div class="card-title">メンバー表</div>
                
                <div class="header-table-wrapper">
                    <!-- 1行目: 日付・大会名 -->
                    <table class="table-header table-header-top">
                        <tr>
                            <td class="cell-date font-variable">${Ne(s.date||"")}</td>
                            <td class="cell-tournament font-variable">${Ne(s.tournament||"")}</td>
                        </tr>
                    </table>
                    <!-- 2行目: 自チーム・相手チーム -->
                    <table class="table-header table-header-bottom">
                        <tr>
                            <td class="cell-team-label-l cell-label-vertical"><span class="label-v-wrap">チーム</span></td>
                            <td class="cell-team-val font-variable">${Ne(s.teamHome||"")}</td>
                            <td class="cell-team-label-r cell-label-vertical"><span class="label-v-wrap">相手チーム</span></td>
                            <td class="cell-team-val font-variable">${Ne(s.teamVisitor||"")}</td>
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
                        <td class="footer-val font-variable">${Ne(s.manager||"")}</td>
                        <td class="footer-label">主将</td>
                        <td class="footer-val font-variable">${Ne(s.captain||"")}</td>
                        <td class="footer-label font-sans leading-none" style="font-size: 6.5px; padding: 0; text-align: center; white-space: nowrap;"><span style="display: inline-block; transform: scaleX(0.75); transform-origin: center;">スコアラー</span></td>
                        <td class="footer-val font-variable">${Ne(s.scorer||"")}</td>
                    </tr>
                    <tr>
                        <td class="footer-label">球場</td>
                        <td colspan="3" class="footer-val font-variable">${Ne(s.stadium||"")}</td>
                        <td class="footer-label">時間</td>
                        <td class="footer-val font-variable">${Ne(s.time||"")}</td>
                    </tr>
                </table>
            </div>
        `}const g=window.open("","_blank");if(!g){alert("ポップアップブロックが有効になっているため、印刷用画面を開けませんでした。許可してください。");return}g.document.write(`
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
    `),g.document.close()}function Zl(){const e=Te();if(!e)return;const t={version:"ants-sim-3.0",players:et,pattern:e},n=new Blob([JSON.stringify(t,null,2)],{type:"application/json"}),a=URL.createObjectURL(n),s=document.createElement("a");s.href=a,s.download=`ants_positions_${e.name.replace(/[\s/\\?%*:|"<>\.]/g,"_")}.json`,document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL(a)}function ec(e){const t=e.target.files[0];if(!t)return;const n=new FileReader;n.onload=async function(a){try{const s=JSON.parse(a.target.result);if(s.version!=="ants-sim-3.0"&&s.version!=="ants-sim-2.0"&&s.version!=="ants-sim-1.0"){alert("ファイル形式が正しくありません。");return}if(confirm(`インポートを実行しますか？
※既存の選手リストと配置データがマージ/追加されます。`)){for(const r of s.players)et.some(o=>o.id===r.id||o.name===r.name)||(et.push(r),await ns(r));if(s.version==="ants-sim-3.0"){const r=s.pattern;r.id="pat_"+Date.now(),r.name=r.name+" (インポート)",We.push(r),wt=r.id,ge=r.mode,await mt(r)}else if(s.version==="ants-sim-2.0"){const r=s.pattern;r.id="pat_"+Date.now(),r.name=r.name+" (インポート)",r.mode=r.mode||9,r.battingOrder={},r.headerInfo={},We.push(r),wt=r.id,ge=r.mode,await mt(r)}else{const r=s.pattern,o=r.innings&&r.innings[0]?r.innings[0].positions:{},i={id:"pat_"+Date.now(),name:r.name+" (旧移行)",mode:r.mode||9,basePositions:o,customSubstitutions:[],battingOrder:{},headerInfo:{}};We.push(i),wt=i.id,ge=i.mode,await mt(i)}Cn(),tt(),Ee(),alert("インポートが完了しました。")}}catch(s){console.error(s),alert("ファイルの読み込みに失敗しました。")}e.target.value=""},n.readAsText(t)}function tc(){var s,r,o,i,d,l,u,c,m,g,b,h,f,p,y,v,_,k,S,I,w,x,E,$,D,O,M,N,F,T,L,B,A,H,G,U,V,R,J;const e=document.getElementById("btn-toggle-players-panel"),t=document.getElementById("players-panel-content"),n=document.getElementById("icon-toggle-players");e&&t&&n&&(e.addEventListener("click",()=>{const se=t.classList.toggle("hidden");n.textContent=se?"▼":"▲",localStorage.setItem("ants_sim_players_panel_collapsed",se?"true":"false")}),localStorage.getItem("ants_sim_players_panel_collapsed")==="true"&&(t.classList.add("hidden"),n.textContent="▼")),(s=document.getElementById("tab-btn-setup"))==null||s.addEventListener("click",()=>Ls("setup")),(r=document.getElementById("tab-btn-subrules"))==null||r.addEventListener("click",()=>Ls("subrules")),(o=document.getElementById("rule-type-select"))==null||o.addEventListener("change",j=>{const se=j.target.value;document.getElementById("form-sub").classList.add("hidden"),document.getElementById("form-rotation").classList.add("hidden"),se==="sub"?document.getElementById("form-sub").classList.remove("hidden"):se==="rotation"&&document.getElementById("form-rotation").classList.remove("hidden")}),(i=document.getElementById("btn-export-member-table"))==null||i.addEventListener("click",Yl),(d=document.getElementById("btn-copy-member-text"))==null||d.addEventListener("click",Ql),(l=document.getElementById("btn-close-member-modal"))==null||l.addEventListener("click",Lo),(u=document.getElementById("btn-close-member-modal-footer"))==null||u.addEventListener("click",Lo),(c=document.getElementById("btn-print-member-table"))==null||c.addEventListener("click",Xl),["member-input-date","member-input-tournament","member-input-team-home","member-input-team-visitor","member-input-manager","member-input-captain","member-input-scorer","member-input-stadium","member-input-time"].forEach(j=>{var se;(se=document.getElementById(j))==null||se.addEventListener("input",Kl)}),(m=document.getElementById("btn-create-sub-rule"))==null||m.addEventListener("click",kl),(g=document.getElementById("btn-add-sim-player"))==null||g.addEventListener("click",rr),(b=document.getElementById("sim-new-player-input"))==null||b.addEventListener("keypress",j=>{j.key==="Enter"&&rr()}),(h=document.getElementById("sim-new-player-number"))==null||h.addEventListener("keypress",j=>{j.key==="Enter"&&rr()}),(f=document.getElementById("sim-team-select"))==null||f.addEventListener("change",Pl),(p=document.getElementById("btn-add-sim-team"))==null||p.addEventListener("click",Nl),(y=document.getElementById("btn-edit-sim-team"))==null||y.addEventListener("click",Ml),(v=document.getElementById("btn-delete-sim-team"))==null||v.addEventListener("click",Rl),(_=document.getElementById("sim-template-select-inline"))==null||_.addEventListener("change",j=>Fl(j.target.value)),(k=document.getElementById("btn-save-as-template"))==null||k.addEventListener("click",Ol),(S=document.getElementById("btn-delete-template"))==null||S.addEventListener("click",Hl),(I=document.getElementById("btn-open-new-sim-modal"))==null||I.addEventListener("click",ql),(w=document.getElementById("btn-close-new-sim-modal"))==null||w.addEventListener("click",vr),(x=document.getElementById("btn-close-new-sim-modal-footer"))==null||x.addEventListener("click",vr),(E=document.getElementById("btn-create-new-sim"))==null||E.addEventListener("click",jl),($=document.getElementById("sim-pattern-select"))==null||$.addEventListener("change",Jl),(D=document.getElementById("btn-save-sim-pattern"))==null||D.addEventListener("click",Wl),(O=document.getElementById("btn-delete-sim-pattern"))==null||O.addEventListener("click",zl),(M=document.getElementById("btn-refresh-sim-pattern"))==null||M.addEventListener("click",Gl),(N=document.getElementById("btn-close-edit-player-modal"))==null||N.addEventListener("click",wr),(F=document.getElementById("btn-close-edit-player-modal-footer"))==null||F.addEventListener("click",wr),(T=document.getElementById("btn-save-edit-player"))==null||T.addEventListener("click",or),(L=document.getElementById("edit-player-name"))==null||L.addEventListener("keypress",j=>{j.key==="Enter"&&or()}),(B=document.getElementById("edit-player-number"))==null||B.addEventListener("keypress",j=>{j.key==="Enter"&&or()}),(A=document.getElementById("btn-sim-mode-9"))==null||A.addEventListener("click",async()=>{if(ge!==9){ge=9,Cn();const j=Te();j&&(j.mode=9,va(j),await mt(j)),tt(),Ee()}}),(H=document.getElementById("btn-sim-mode-10"))==null||H.addEventListener("click",async()=>{if(ge!==10){ge=10,Cn();const j=Te();j&&(j.mode=10,va(j),await mt(j)),tt(),Ee()}}),(G=document.getElementById("btn-export-sim"))==null||G.addEventListener("click",Zl),(U=document.getElementById("import-sim-input"))==null||U.addEventListener("change",ec),(V=document.getElementById("btn-back-to-menu-sim"))==null||V.addEventListener("click",()=>{ze=null,Me=null,re("app-menu-view")}),(R=document.getElementById("btn-logout-sim"))==null||R.addEventListener("click",()=>{var j;(j=document.getElementById("btn-logout"))==null||j.click()}),(J=document.getElementById("sim-bench-list"))==null||J.addEventListener("click",j=>{j.target.id==="sim-bench-list"&&ze&&Me!=="players-list"&&Me!=="bench"&&Cl(Me)})}function Ne(e){return typeof e!="string"?"":e.replace(/[&<>'"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[t]||t)}let xi=null,Sn=null,Jn=!1;const Yn="ants_surveys_v1",pa="ants_survey_responses_v1";let be=[],Ae=[];const Bo=[{id:"survey_sample_1",title:"【夏季合宿】参加日程調整 & お弁当・合宿Tシャツ注文とりまとめ",description:`少年野球チーム Arinko Ants 夏季合宿（8月開催）の出欠日程および備品・お弁当の事前注文確認です。
**1回の送信で、保護者様ご本人と選手（兄弟含む）全員分の出欠・注文をまとめてご登録いただけます。**
ご不明な点がありましたら役員までお問い合わせください。`,status:"active",deadline:"2026-07-20 23:59",public_results:!0,enable_schedule:!0,schedule_options:["8/8(土) 午前 (練習・遠征)","8/8(土) 午後 (練習試合・BBQ)","8/8(土) 宿泊","8/9(日) 終日 (紅白戦・グラウンド納め)"],enable_family:!0,enable_orders:!0,order_items:[{id:"item_lunch_sat",name:"8/8(土) 選手・保護者弁当",price:650,max:10},{id:"item_lunch_sun",name:"8/9(日) 選手・保護者弁当",price:650,max:10},{id:"item_tshirt",name:"合宿記念チームTシャツ",price:2200,max:5},{id:"item_cap",name:" Ants オリジナル冷感タオル",price:800,max:5}],questions:[{id:"q_attendance",type:"single",title:"合宿全体の参加可否をお選びください",required:!0,options:[{label:"参加する（部分参加含む）",skip_to:null},{label:"不参加（全日程）",skip_to:"q_remarks"}],help:"不参加を選択された場合、日程詳細およびお弁当等の注文設問はスキップされます。"},{id:"q_transport",type:"single",title:"現地までの移動手段について",required:!1,options:[{label:"配車（チーム車）を利用希望",skip_to:null},{label:"自車で現地直行（他メンバー同乗可）",skip_to:null},{label:"自車で現地直行（家族のみ）",skip_to:null}],help:""},{id:"q_remarks",type:"text",title:"特記事項・アレルギー・連絡事項など",required:!1,options:[],help:"食物アレルギーや遅刻・早退のご予定等があればご記入ください。"}],created_by:"役員会",created_at:"2026-06-01",updated_at:"2026-06-01"}],Ao=[{id:"resp_sample_1",survey_id:"survey_sample_1",respondent_name:"菱沼 (保護者)",family_members:[{name:"菱沼 健一 (保護者・指導者)",role:"保護者"},{name:"菱沼 翔太 (6年・主将)",role:"選手"}],schedules:{"8/8(土) 午前 (練習・遠征)":"○","8/8(土) 午後 (練習試合・BBQ)":"○","8/8(土) 宿泊":"○","8/9(日) 終日 (紅白戦・グラウンド納め)":"○"},answers:{q_attendance:"参加する（部分参加含む）",q_transport:"自車で現地直行（他メンバー同乗可）",q_remarks:"車出し可能です。道具車としても利用できます。"},orders:{item_lunch_sat:2,item_lunch_sun:2,item_tshirt:1,item_cap:2},total_amount:6400,created_at:"2026-06-02 10:15"}];async function nc({supabaseClient:e,currentUser:t,currentUserRole:n,canManageInfo:a=null}){xi=e,Sn=t,a!==null?Jn=a:Jn=n==="admin"||(t==null?void 0:t.can_edit_info)===!0||n==="leader"&&(t==null?void 0:t.can_edit_info)!==!1,await Er(),Jn&&ac(),_i(),aa()}async function ac(){const e=Ba();if(e)try{const t=localStorage.getItem(Yn);if(t){const n=JSON.parse(t);Array.isArray(n)&&n.length>0&&(await e.from("master_data").upsert({key:"ANTS_SURVEYS",data:n}),console.log("Auto-synced surveys to master_data:",n.length))}}catch(t){console.warn("Auto-sync surveys to DB failed:",t)}}function Ba(){return xi||window.supabaseClient||null}async function Er(){let e=!1,t=!1;const n=Ba();if(n){try{const{data:a,error:s}=await n.from("surveys").select("*").order("created_at",{ascending:!1});!s&&a&&a.length>0&&(be=a,e=!0)}catch(a){console.warn("Supabase surveys load failed, trying master_data fallback:",a)}if(!e)try{const{data:a,error:s}=await n.from("master_data").select("data").eq("key","ANTS_SURVEYS");!s&&a&&a.length>0&&Array.isArray(a[0].data)&&a[0].data.length>0&&(be=a[0].data,e=!0)}catch(a){console.warn("Supabase master_data ANTS_SURVEYS load skipped:",a)}try{const{data:a,error:s}=await n.from("survey_responses").select("*").order("created_at",{ascending:!1});!s&&a&&a.length>0&&(Ae=a,t=!0)}catch(a){console.warn("Supabase survey_responses load failed, trying master_data fallback:",a)}if(!t)try{const{data:a,error:s}=await n.from("master_data").select("data").eq("key","ANTS_SURVEY_RESPONSES");!s&&a&&a.length>0&&Array.isArray(a[0].data)&&(Ae=a[0].data,t=!0)}catch(a){console.warn("Supabase master_data ANTS_SURVEY_RESPONSES load skipped:",a)}}if(e)try{localStorage.setItem(Yn,JSON.stringify(be))}catch{}else try{const a=localStorage.getItem(Yn);a?be=JSON.parse(a):(be=[...Bo],localStorage.setItem(Yn,JSON.stringify(be)))}catch{be=[...Bo]}if(t)try{localStorage.setItem(pa,JSON.stringify(Ae))}catch{}else try{const a=localStorage.getItem(pa);a?Ae=JSON.parse(a):(Ae=[...Ao],localStorage.setItem(pa,JSON.stringify(Ae)))}catch{Ae=[...Ao]}}async function vi(e,t=!1){const n=be.findIndex(s=>s.id===e.id);n>=0?be[n]=e:be.unshift(e);try{localStorage.setItem(Yn,JSON.stringify(be))}catch(s){console.error(s)}const a=Ba();if(a){try{t?await a.from("surveys").insert([e]):await a.from("surveys").update(e).eq("id",e.id)}catch(s){console.warn("Supabase survey table save skipped:",s)}try{await a.from("master_data").upsert({key:"ANTS_SURVEYS",data:be})}catch(s){console.warn("Supabase master_data ANTS_SURVEYS upsert failed:",s)}}}async function sc(e){be=be.filter(n=>n.id!==e),Ae=Ae.filter(n=>n.survey_id!==e);try{localStorage.setItem(Yn,JSON.stringify(be)),localStorage.setItem(pa,JSON.stringify(Ae))}catch(n){console.error(n)}const t=Ba();if(t){try{await t.from("survey_responses").delete().eq("survey_id",e),await t.from("surveys").delete().eq("id",e)}catch{}try{await t.from("master_data").upsert({key:"ANTS_SURVEYS",data:be}),await t.from("master_data").upsert({key:"ANTS_SURVEY_RESPONSES",data:Ae})}catch{}}}async function rc(e){const t=Ae.findIndex(s=>s.id===e.id),n=t>=0;n?Ae[t]=e:Ae.unshift(e);try{localStorage.setItem(pa,JSON.stringify(Ae))}catch(s){console.error(s)}const a=Ba();if(a){try{n?await a.from("survey_responses").update(e).eq("id",e.id):await a.from("survey_responses").insert([e])}catch(s){console.warn("Supabase survey_responses table save skipped:",s)}try{await a.from("master_data").upsert({key:"ANTS_SURVEY_RESPONSES",data:Ae})}catch(s){console.warn("Supabase master_data ANTS_SURVEY_RESPONSES upsert failed:",s)}}}async function oc(e){Ae=Ae.filter(n=>n.id!==e);try{localStorage.setItem(pa,JSON.stringify(Ae))}catch(n){console.error(n)}const t=Ba();if(t){try{await t.from("survey_responses").delete().eq("id",e)}catch{}try{await t.from("master_data").upsert({key:"ANTS_SURVEY_RESPONSES",data:Ae})}catch{}}wa&&zs(wa.id),aa()}function aa(){const e=document.getElementById("info-surveys-container"),t=document.getElementById("info-surveys-empty"),n=document.getElementById("btn-survey-new");if(e){if(n&&(Jn?n.classList.remove("hidden"):n.classList.add("hidden")),be.length===0){e.innerHTML="",t&&t.classList.remove("hidden");return}t&&t.classList.add("hidden"),e.innerHTML=be.map(a=>{const s=Ae.filter(l=>l.survey_id===a.id),r=s.length,o=s.reduce((l,u)=>l+(Number(u.total_amount)||0),0);let i="";a.status==="active"?i='<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">🟢 受付中</span>':a.status==="closed"?i='<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-gray-100 text-gray-700 border border-gray-200">⚪ 締切済み</span>':i='<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">🟡 下書き</span>';const d=[];return a.enable_schedule&&d.push("📅 日程調整"),a.enable_family&&d.push("👨‍👩‍👧 家族一括"),a.enable_orders&&d.push("🛒 注文集計"),`
            <div class="bg-white rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-3">
                        ${i}
                        <span class="text-xs text-gray-400 font-mono">期限: ${a.deadline||"なし"}</span>
                    </div>
                    <h3 class="text-base font-bold text-gray-900 mb-2 leading-snug">
                        ${pe(a.title)}
                    </h3>
                    <p class="text-xs text-gray-600 line-clamp-2 mb-3 leading-relaxed">
                        ${pe(a.description||"")}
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
        `}).join(""),e.querySelectorAll(".btn-survey-respond").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id");ga(s)})}),e.querySelectorAll(".btn-survey-share").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id");cc(s)})}),e.querySelectorAll(".btn-survey-results").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id");zs(s)})}),Jn&&(e.querySelectorAll(".btn-survey-duplicate").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id");await ic(s)})}),e.querySelectorAll(".btn-survey-edit").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id"),r=be.find(o=>o.id===s);r&&wi(r)})}),e.querySelectorAll(".btn-survey-delete").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id"),r=be.find(o=>o.id===s);r&&confirm(`アンケート「${r.title}」と、そのすべての回答データを削除しますか？`)&&(await sc(s),aa())})}))}}async function ic(e){const t=be.find(s=>s.id===e);if(!t)return;const n=`survey_${Date.now()}`,a=JSON.parse(JSON.stringify(t));if(a.id=n,a.title=`(複製) ${t.title}`,a.created_at=new Date().toISOString(),a.status=t.status||"active",a.questions&&Array.isArray(a.questions)){const s={};a.questions.forEach((r,o)=>{const i=r.id,d=`q_${Date.now()}_${o+1}`;s[i]=d,r.id=d}),a.questions.forEach(r=>{r.options&&Array.isArray(r.options)&&r.options.forEach(o=>{o.skip_to&&s[o.skip_to]&&(o.skip_to=s[o.skip_to])})})}a.order_items&&Array.isArray(a.order_items)&&a.order_items.forEach((s,r)=>{s.id=`item_${Date.now()}_${r+1}`}),await vi(a,!0),aa(),alert(`アンケート「${a.title}」を作成（複製）しました！`)}function dc(e){try{const t={id:e.id,title:e.title,description:e.description,deadline:e.deadline,public_results:e.public_results,enable_schedule:e.enable_schedule,schedule_options:e.schedule_options,enable_family:e.enable_family,enable_orders:e.enable_orders,order_items:e.order_items,questions:e.questions},n=JSON.stringify(t);return btoa(encodeURIComponent(n).replace(/%([0-9A-F]{2})/g,(a,s)=>String.fromCharCode("0x"+s)))}catch(t){return console.warn("Survey encode error:",t),""}}function lc(e){if(!e)return null;try{let t=decodeURIComponent(e).trim();t=t.replace(/ /g,"+"),t=t.replace(/-/g,"+").replace(/_/g,"/");const n=t.length%4;n===2?t+="==":n===3?t+="=":n===1&&(t+="===");const a=atob(t),s=decodeURIComponent(Array.prototype.map.call(a,r=>"%"+("00"+r.charCodeAt(0).toString(16)).slice(-2)).join(""));return JSON.parse(s)}catch(t){return console.warn("Survey decode error:",t),null}}function cc(e){const t=be.find(a=>a.id===e);let n=`${window.location.origin}${window.location.pathname}#survey-${e}`;if(t){const a=dc(t);a&&(n+=`&d=${a}`)}navigator.clipboard.writeText(n).then(()=>{alert(`アンケート回答用URLをコピーしました！
どの端末・Safari・LINEでも確実に開くURLです。

${n}`)}).catch(()=>{prompt("アンケート回答用URL:",n)})}let ua=null,de=[],kn=[],pn=[];function wi(e=null){const t=document.getElementById("modal-survey-editor");if(!t)return;ua=e?e.id:null,document.getElementById("survey-editor-modal-title").textContent=e?"アンケートの編集":"新規アンケート作成",document.getElementById("input-survey-title").value=e?e.title:"",document.getElementById("input-survey-desc").value=e&&e.description||"",document.getElementById("select-survey-status").value=e?e.status:"active",document.getElementById("input-survey-deadline").value=e&&e.deadline||"";const n=document.getElementById("chk-survey-enable-schedule"),a=document.getElementById("chk-survey-enable-family"),s=document.getElementById("chk-survey-enable-orders"),r=document.getElementById("chk-survey-public-results");n.checked=e?!!e.enable_schedule:!0,a.checked=e?!!e.enable_family:!0,s.checked=e?!!e.enable_orders:!1,r&&(r.checked=e?e.public_results!==!1:!0),kn=e&&e.schedule_options?[...e.schedule_options]:["7/18(土) 午前","7/18(土) 午後","7/19(日) 終日"],pn=e&&e.order_items?JSON.parse(JSON.stringify(e.order_items)):[{id:`item_${Date.now()}_1`,name:"選手用お弁当",price:600,max:10},{id:`item_${Date.now()}_2`,name:"保護者用お弁当",price:700,max:10}],de=e&&e.questions?JSON.parse(JSON.stringify(e.questions)):[],Ws(),Kr(),cn(),Ir(),t.classList.remove("hidden")}function _r(){const e=document.getElementById("modal-survey-editor");e&&e.classList.add("hidden"),ua=null}function ls(e){const t=e.getFullYear(),n=e.getMonth()+1,a=e.getDate(),s=e.getDay();if(n===1&&a===1)return"元日";if(n===2&&a===11)return"建国記念の日";if(n===2&&a===23)return"天皇誕生日";if(n===4&&a===29)return"昭和の日";if(n===5&&a===3)return"憲法記念日";if(n===5&&a===4)return"みどりの日";if(n===5&&a===5)return"こどもの日";if(n===8&&a===11)return"山の日";if(n===11&&a===3)return"文化の日";if(n===11&&a===23)return"勤労感謝の日";if(s===1){const r=Math.floor((a-1)/7)+1;if(n===1&&r===2)return"成人の日";if(n===7&&r===3)return"海の日";if(n===9&&r===3)return"敬老の日";if(n===10&&r===2)return"スポーツの日"}if(n===3){const r=Math.floor(20.8431+.242194*(t-1980)-Math.floor((t-1980)/4));if(a===r)return"春分の日"}if(n===9){const r=Math.floor(23.2488+.242194*(t-1980)-Math.floor((t-1980)/4));if(a===r)return"秋分の日"}return null}function Yr(e){const t=ls(e);if(t)return{isHoliday:!0,name:t};const n=e.getFullYear(),a=e.getMonth(),s=e.getDate(),r=e.getDay();let o=new Date(n,a,s-1);for(;ls(o);){if(o.getDay()===0)return{isHoliday:!0,name:"振替休日"};o.setDate(o.getDate()-1)}if(r!==0){const i=new Date(n,a,s-1),d=new Date(n,a,s+1);if(ls(i)&&ls(d))return{isHoliday:!0,name:"国民の休日"}}return null}let ke={targetType:null,targetQIdx:null,viewYear:new Date().getFullYear(),viewMonth:new Date().getMonth(),selectedDates:new Set};function Ei(e,t=null){ke.targetType=e,ke.targetQIdx=t;const n=new Date;ke.viewYear=n.getFullYear(),ke.viewMonth=n.getMonth(),ke.selectedDates.clear(),qn();const a=document.getElementById("modal-survey-date-picker");a&&a.classList.remove("hidden")}function $r(){const e=document.getElementById("modal-survey-date-picker");e&&e.classList.add("hidden")}function qn(){const e=document.getElementById("dp-current-month-label"),t=document.getElementById("dp-calendar-grid"),n=document.getElementById("dp-selected-count-badge"),a=document.getElementById("btn-apply-date-picker");if(!t)return;const{viewYear:s,viewMonth:r,selectedDates:o}=ke;e&&(e.textContent=`${s}年 ${r+1}月`),n&&(n.textContent=`${o.size} 日選択中`),a&&(a.disabled=o.size===0);const i=new Date(s,r,1).getDay(),d=new Date(s,r+1,0).getDate();let l="";for(let u=0;u<i;u++)l+='<div class="h-11 border border-transparent rounded-lg"></div>';for(let u=1;u<=d;u++){const c=new Date(s,r,u),m=c.getDay(),g=`${s}-${String(r+1).padStart(2,"0")}-${String(u).padStart(2,"0")}`,b=o.has(g),h=Yr(c);let f="",p="";b?(f="bg-teal-600 text-white font-bold shadow-xs",h&&(p=`<span class="text-[9px] block leading-tight truncate px-0.5 text-teal-100">${pe(h.name)}</span>`)):h?(f="text-red-600 bg-red-50/70 hover:bg-red-100 font-bold border-red-100",p=`<span class="text-[9px] block leading-tight truncate px-0.5 text-red-600 font-bold">${pe(h.name)}</span>`):m===0?f="text-red-500 hover:bg-red-50 font-bold":m===6?f="text-blue-600 hover:bg-blue-50 font-bold":f="text-gray-800 hover:bg-gray-100",l+=`
            <button type="button" class="dp-day-cell h-11 p-1 flex flex-col items-center justify-between rounded-lg border border-gray-100 transition cursor-pointer text-xs ${f}" data-date="${g}">
                <span class="text-xs font-bold leading-none">${u}</span>
                ${p}
            </button>
        `}t.innerHTML=l,t.querySelectorAll(".dp-day-cell").forEach(u=>{u.addEventListener("click",()=>{const c=u.getAttribute("data-date");o.has(c)?o.delete(c):o.add(c),qn()})})}function uc(){const e=new Date(ke.viewYear,ke.viewMonth+1,0).getDate();for(let t=1;t<=e;t++){const n=new Date(ke.viewYear,ke.viewMonth,t),a=n.getDay(),s=Yr(n);if(a===0||a===6||s){const r=`${ke.viewYear}-${String(ke.viewMonth+1).padStart(2,"0")}-${String(t).padStart(2,"0")}`;ke.selectedDates.add(r)}}qn()}function mc(){var i;const{targetType:e,targetQIdx:t,selectedDates:n}=ke;if(n.size===0)return;const a=((i=document.querySelector('input[name="dp-format"]:checked'))==null?void 0:i.value)||"simple",s=["日","月","火","水","木","金","土"],r=Array.from(n).sort(),o=[];if(r.forEach(d=>{const[l,u,c]=d.split("-").map(Number),m=new Date(l,u-1,c),g=s[m.getDay()],h=Yr(m)?`${g}・祝`:g;a==="time_slots"?(o.push(`${u}/${c}(${h}) 午前`),o.push(`${u}/${c}(${h}) 午後`),o.push(`${u}/${c}(${h}) 終日`)):a==="with_year"?o.push(`${l}/${String(u).padStart(2,"0")}/${String(c).padStart(2,"0")}(${h})`):a==="kanji"?o.push(`${u}月${c}日(${h})`):o.push(`${u}/${c}(${h})`)}),e==="schedule")kn.push(...o),Ws();else if(e==="question"&&t!==null){de[t].options||(de[t].options=[]);const d=de[t].options;d.length===2&&d[0].label==="選択肢 1"&&d[1].label==="選択肢 2"?de[t].options=o.map(u=>({label:u,skip_to:null})):o.forEach(u=>{de[t].options.push({label:u,skip_to:null})}),cn()}$r()}function Ir(){var s,r;const e=(s=document.getElementById("chk-survey-enable-schedule"))==null?void 0:s.checked,t=(r=document.getElementById("chk-survey-enable-orders"))==null?void 0:r.checked,n=document.getElementById("editor-schedule-section"),a=document.getElementById("editor-orders-section");n&&(n.style.display=e?"block":"none"),a&&(a.style.display=t?"block":"none")}function Ws(){const e=document.getElementById("editor-schedule-list");e&&(e.innerHTML=kn.map((t,n)=>`
        <div class="flex items-center gap-2 mb-2">
            <span class="text-xs font-bold text-gray-400 w-5">#${n+1}</span>
            <input type="text" class="input-sched-opt flex-grow border border-gray-300 rounded-lg p-1.5 text-xs focus:ring-2 focus:ring-teal-500" value="${pe(t)}" data-index="${n}" placeholder="例: 7/18(土) 午前 (9:00〜12:00)">
            <button class="btn-del-sched-opt text-xs text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded" data-index="${n}">🗑️</button>
        </div>
    `).join(""),e.querySelectorAll(".input-sched-opt").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-index"));kn[a]=n.target.value})}),e.querySelectorAll(".btn-del-sched-opt").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-index"));kn.splice(n,1),Ws()})}))}function Kr(){const e=document.getElementById("editor-orders-list");e&&(e.innerHTML=pn.map((t,n)=>`
        <div class="grid grid-cols-12 gap-2 mb-2 items-center bg-gray-50/70 p-2 rounded-lg border border-gray-200">
            <div class="col-span-6">
                <input type="text" class="input-order-name w-full border border-gray-300 rounded p-1 text-xs" value="${pe(t.name)}" data-index="${n}" placeholder="商品・品目名 (例: お弁当)">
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
    `).join(""),e.querySelectorAll(".input-order-name").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-index"));pn[a].name=n.target.value})}),e.querySelectorAll(".input-order-price").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-index"));pn[a].price=Number(n.target.value)||0})}),e.querySelectorAll(".input-order-max").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-index"));pn[a].max=Number(n.target.value)||10})}),e.querySelectorAll(".btn-del-order-item").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-index"));pn.splice(n,1),Kr()})}))}function cn(){const e=document.getElementById("editor-questions-list");if(e){if(de.length===0){e.innerHTML='<p class="text-xs text-gray-400 py-3 text-center border border-dashed rounded-lg">設問がありません。「＋ 設問を追加」ボタンで追加してください。</p>';return}e.innerHTML=de.map((t,n)=>{const a=de.filter((s,r)=>r>n);return`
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
                        ${n<de.length-1?`<button class="btn-move-q-down text-xs text-gray-500 hover:text-gray-800 p-1" data-q-index="${n}" title="下に移動">▼</button>`:""}
                        <button class="btn-del-q text-xs text-red-500 hover:text-red-700 p-1 font-bold ml-1" data-q-index="${n}">削除</button>
                    </div>
                </div>

                <div class="mb-3">
                    <input type="text" class="input-q-title w-full border border-gray-300 rounded-lg p-2 text-xs font-bold text-gray-800" value="${pe(t.title)}" data-q-index="${n}" placeholder="設問のタイトルを入力してください">
                </div>

                <!-- 選択肢セクション (single または multiple の場合) -->
                ${t.type==="single"||t.type==="multiple"?`
                <div class="pl-3 border-l-2 border-teal-300 mb-2">
                    <label class="block text-[11px] font-bold text-gray-500 mb-1.5">選択肢一覧 &amp; 設問スキップ設定:</label>
                    <div class="space-y-2">
                        ${(t.options||[]).map((s,r)=>`
                            <div class="flex items-center gap-2">
                                <input type="text" class="input-opt-label flex-grow border border-gray-300 rounded p-1.5 text-xs" value="${pe(s.label)}" data-q-index="${n}" data-opt-index="${r}" placeholder="選択肢 ${r+1}">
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
                    <input type="text" class="input-q-help w-full border border-gray-200 rounded p-1.5 text-[11px] text-gray-500 bg-white" value="${pe(t.help||"")}" data-q-index="${n}" placeholder="補足説明・注釈 (任意)">
                </div>
            </div>
        `}).join(""),e.querySelectorAll(".input-q-title").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-q-index"));de[a].title=n.target.value})}),e.querySelectorAll(".input-q-help").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-q-index"));de[a].help=n.target.value})}),e.querySelectorAll(".select-q-type").forEach(t=>{t.addEventListener("change",n=>{const a=Number(n.target.getAttribute("data-q-index"));de[a].type=n.target.value,(!de[a].options||de[a].options.length===0)&&(de[a].options=[{label:"選択肢 1",skip_to:null},{label:"選択肢 2",skip_to:null}]),cn()})}),e.querySelectorAll(".chk-q-req").forEach(t=>{t.addEventListener("change",n=>{const a=Number(n.target.getAttribute("data-q-index"));de[a].required=n.target.checked})}),e.querySelectorAll(".btn-del-q").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index"));de.splice(n,1),cn()})}),e.querySelectorAll(".btn-move-q-up").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index"));if(n>0){const a=de[n];de[n]=de[n-1],de[n-1]=a,cn()}})}),e.querySelectorAll(".btn-move-q-down").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index"));if(n<de.length-1){const a=de[n];de[n]=de[n+1],de[n+1]=a,cn()}})}),e.querySelectorAll(".btn-add-opt").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index"));de[n].options||(de[n].options=[]),de[n].options.push({label:`選択肢 ${de[n].options.length+1}`,skip_to:null}),cn()})}),e.querySelectorAll(".btn-add-date-opt").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index"));Ei("question",n)})}),e.querySelectorAll(".input-opt-label").forEach(t=>{t.addEventListener("input",n=>{const a=Number(n.target.getAttribute("data-q-index")),s=Number(n.target.getAttribute("data-opt-index"));de[a].options[s].label=n.target.value})}),e.querySelectorAll(".select-opt-skip").forEach(t=>{t.addEventListener("change",n=>{const a=Number(n.target.getAttribute("data-q-index")),s=Number(n.target.getAttribute("data-opt-index"));de[a].options[s].skip_to=n.target.value||null})}),e.querySelectorAll(".btn-del-opt").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-q-index")),a=Number(t.getAttribute("data-opt-index"));de[n].options.splice(a,1),cn()})})}}async function pc(){var c,m,g,b,h,f,p,y,v;const e=(c=document.getElementById("input-survey-title"))==null?void 0:c.value.trim();if(!e){alert("アンケートのタイトルを入力してください");return}const t=((m=document.getElementById("input-survey-desc"))==null?void 0:m.value.trim())||"",n=((g=document.getElementById("select-survey-status"))==null?void 0:g.value)||"active",a=((b=document.getElementById("input-survey-deadline"))==null?void 0:b.value.trim())||"",s=((h=document.getElementById("chk-survey-enable-schedule"))==null?void 0:h.checked)||!1,r=((f=document.getElementById("chk-survey-enable-family"))==null?void 0:f.checked)||!1,o=((p=document.getElementById("chk-survey-enable-orders"))==null?void 0:p.checked)||!1,i=((y=document.getElementById("chk-survey-public-results"))==null?void 0:y.checked)??!0,d=!ua,l=new Date().toISOString().split("T")[0],u={id:ua||`survey_${Date.now()}`,title:e,description:t,status:n,deadline:a,public_results:i,enable_schedule:s,schedule_options:s?kn.filter(_=>_.trim()):[],enable_family:r,enable_orders:o,order_items:o?pn.filter(_=>_.name.trim()):[],questions:de,created_by:(Sn==null?void 0:Sn.name)||"管理者",created_at:ua&&((v=be.find(_=>_.id===ua))==null?void 0:v.created_at)||l,updated_at:l};await vi(u,d),_r(),aa()}let wa=null;function zs(e,t=!1){const n=document.getElementById("modal-survey-results");if(!n)return;const a=be.find(i=>i.id===e);if(!a)return;wa=a;const s=Ae.filter(i=>i.survey_id===e),r=t||!Jn;document.getElementById("results-survey-title").textContent=a.title,document.getElementById("results-survey-subtitle").textContent=`回答数: ${s.length}件 | 締切: ${a.deadline||"なし"}${r?" (閲覧モード)":""}`;const o=document.getElementById("btn-export-survey-csv");o&&(r?o.classList.add("hidden"):o.classList.remove("hidden")),fc(a,s),bc(a,s),hc(a,s),yc(a,s),xc(a,s,r),n.classList.remove("hidden")}function gc(){const e=document.getElementById("modal-survey-results");e&&e.classList.add("hidden"),wa=null}function fc(e,t){const n=t.length;let a=0;t.forEach(o=>{o.family_members&&o.family_members.length>0?a+=o.family_members.length:a+=1});const s=t.reduce((o,i)=>o+(Number(i.total_amount)||0),0),r=document.getElementById("results-summary-cards");r&&(r.innerHTML=`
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
    `)}function bc(e,t){const n=document.getElementById("results-schedule-container");if(!n)return;if(!e.enable_schedule||!e.schedule_options||e.schedule_options.length===0){n.classList.add("hidden");return}n.classList.remove("hidden");const a={};e.schedule_options.forEach(r=>{a[r]={ok:[],maybe:[],ng:[]}}),t.forEach(r=>{const o=r.respondent_name||"無名";r.schedules&&Object.entries(r.schedules).forEach(([i,d])=>{a[i]&&(d==="○"||d==="ok"?a[i].ok.push(o):d==="△"||d==="maybe"?a[i].maybe.push(o):(d==="×"||d==="ng")&&a[i].ng.push(o))})});const s=document.getElementById("results-schedule-tbody");s&&(s.innerHTML=e.schedule_options.map(r=>{const o=a[r],i=o.ok.join("、 ");return`
            <tr class="border-b border-gray-100 hover:bg-gray-50/50">
                <td class="px-3 py-2.5 font-bold text-gray-800 whitespace-nowrap">${pe(r)}</td>
                <td class="px-3 py-2.5 text-center font-extrabold text-emerald-600 bg-emerald-50/30">
                    ${o.ok.length}
                </td>
                <td class="px-3 py-2.5 text-center font-bold text-amber-600">
                    ${o.maybe.length}
                </td>
                <td class="px-3 py-2.5 text-center font-bold text-gray-400">
                    ${o.ng.length}
                </td>
                <td class="px-3 py-2.5 text-xs text-gray-600 max-w-xs truncate" title="${pe(i)}">
                    ${pe(i)||'<span class="text-gray-300">なし</span>'}
                </td>
            </tr>
        `}).join(""))}function hc(e,t){const n=document.getElementById("results-orders-container");if(!n)return;if(!e.enable_orders||!e.order_items||e.order_items.length===0){n.classList.add("hidden");return}n.classList.remove("hidden");const a={};e.order_items.forEach(r=>{a[r.id]={name:r.name,price:r.price,count:0}}),t.forEach(r=>{r.orders&&Object.entries(r.orders).forEach(([o,i])=>{a[o]&&(a[o].count+=Number(i)||0)})});const s=document.getElementById("results-orders-tbody");s&&(s.innerHTML=e.order_items.map(r=>{const o=a[r.id]||{count:0},i=o.count*r.price;return`
            <tr class="border-b border-gray-100 hover:bg-gray-50/50">
                <td class="px-3 py-2.5 font-bold text-gray-800">${pe(r.name)}</td>
                <td class="px-3 py-2.5 text-right font-mono text-gray-600">¥${r.price.toLocaleString()}</td>
                <td class="px-3 py-2.5 text-center font-extrabold text-purple-600">${o.count} <span class="text-xs font-normal">個</span></td>
                <td class="px-3 py-2.5 text-right font-extrabold text-purple-800 font-mono">¥${i.toLocaleString()}</td>
            </tr>
        `}).join(""))}function yc(e,t){const n=document.getElementById("results-questions-list");if(n){if(!e.questions||e.questions.length===0){n.innerHTML='<p class="text-xs text-gray-400">設問はありません</p>';return}n.innerHTML=e.questions.map((a,s)=>{const r=t.map(o=>o.answers&&o.answers[a.id]).filter(o=>o!=null&&o!=="");if(a.type==="single"||a.type==="multiple"){const o={};(a.options||[]).forEach(d=>o[d.label]=0),o["(未回答)"]=0,r.forEach(d=>{Array.isArray(d)?d.forEach(l=>{o[l]=(o[l]||0)+1}):o[d]!==void 0?o[d]+=1:o[d]=(o[d]||0)+1});const i=t.length;return`
                <div class="bg-gray-50 rounded-xl p-4 border border-gray-200 mb-3">
                    <h4 class="text-xs font-bold text-gray-800 mb-2">設問 ${s+1}: ${pe(a.title)}</h4>
                    <div class="space-y-1.5">
                        ${Object.entries(o).filter(([d,l])=>d!=="(未回答)"||l>0).map(([d,l])=>{const u=i>0?Math.round(l/i*100):0;return`
                                <div>
                                    <div class="flex justify-between text-xs mb-0.5">
                                        <span class="text-gray-700">${pe(d)}</span>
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
                    <h4 class="text-xs font-bold text-gray-800 mb-2">設問 ${s+1}: ${pe(a.title)} (${r.length}件の回答)</h4>
                    <div class="max-h-36 overflow-y-auto space-y-1.5 pr-2 scrollbar-thin">
                        ${r.length>0?r.map(o=>`
                            <div class="bg-white p-2 rounded border border-gray-200 text-xs text-gray-700">
                                ${pe(String(o))}
                            </div>
                        `).join(""):'<span class="text-xs text-gray-400">回答がありません</span>'}
                    </div>
                </div>
            `}).join("")}}function xc(e,t,n=!1){const a=document.getElementById("th-results-actions");a&&(n?a.classList.add("hidden"):a.classList.remove("hidden"));const s=document.getElementById("results-responses-tbody");if(!s)return;const r=n?5:6;if(t.length===0){s.innerHTML=`<tr><td colspan="${r}" class="text-center py-6 text-xs text-gray-400">まだ回答がありません</td></tr>`;return}s.innerHTML=t.map(o=>{const i=(o.family_members||[]).map(l=>l.name).join("、 ")||"-",d=o.orders?Object.entries(o.orders).filter(([l,u])=>u>0).map(([l,u])=>{const c=(e.order_items||[]).find(m=>m.id===l);return`${c?c.name:l} ×${u}`}).join(", "):"-";return`
            <tr class="border-b border-gray-100 hover:bg-gray-50/50 text-xs">
                <td class="px-3 py-2 text-gray-400 whitespace-nowrap">${o.created_at||"-"}</td>
                <td class="px-3 py-2 font-bold text-gray-900 whitespace-nowrap">${pe(o.respondent_name)}</td>
                <td class="px-3 py-2 text-gray-600 max-w-xs truncate" title="${pe(i)}">${pe(i)}</td>
                <td class="px-3 py-2 text-gray-600 max-w-xs truncate" title="${pe(d)}">${pe(d)}</td>
                <td class="px-3 py-2 text-right font-mono font-bold text-purple-700">¥${(Number(o.total_amount)||0).toLocaleString()}</td>
                ${n?"":`
                <td class="px-3 py-2 text-center whitespace-nowrap">
                    <div class="flex items-center justify-center gap-1.5">
                        <button class="btn-copy-response-edit-url px-2 py-1 text-[11px] font-bold text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded transition cursor-pointer" data-id="${o.id}" title="本人用の修正URLを発行してコピー">
                            🔗 修正URL
                        </button>
                        <button class="btn-delete-response px-2 py-1 text-[11px] font-bold text-red-600 hover:bg-red-50 rounded transition cursor-pointer" data-id="${o.id}" data-name="${pe(o.respondent_name)}" title="この回答を削除">
                            🗑️
                        </button>
                    </div>
                </td>
                `}
            </tr>
        `}).join(""),n||(s.querySelectorAll(".btn-copy-response-edit-url").forEach(o=>{o.addEventListener("click",()=>{const i=o.getAttribute("data-id"),d=`${window.location.origin}${window.location.pathname}#survey-${e.id}&response=${i}`;navigator.clipboard.writeText(d).then(()=>{alert(`回答修正用URLをコピーしました！
ご本人に案内してください。

${d}`)}).catch(()=>{prompt("以下のURLをコピーしてください:",d)})})}),s.querySelectorAll(".btn-delete-response").forEach(o=>{o.addEventListener("click",async()=>{const i=o.getAttribute("data-id"),d=o.getAttribute("data-name")||"この回答者";confirm(`「${d}」さんの回答データを削除しますか？
（集計や出欠、注文数から除外されます）`)&&await oc(i)})}))}function vc(){if(!wa)return;const e=wa,t=Ae.filter(d=>d.survey_id===e.id),n=["回答ID","回答日時","回答者(代表者名)"];e.enable_family&&n.push("家族メンバー一覧"),e.enable_schedule&&e.schedule_options&&e.schedule_options.forEach(d=>{n.push(`日程: ${d}`)}),e.questions&&e.questions.forEach((d,l)=>{n.push(`設問${l+1}: ${d.title}`)}),e.enable_orders&&e.order_items&&(e.order_items.forEach(d=>{n.push(`注文: ${d.name} (${d.price}円)`)}),n.push("注文合計金額(円)"));const a=[n];t.forEach(d=>{const l=[d.id,d.created_at||"",d.respondent_name||""];if(e.enable_family){const u=(d.family_members||[]).map(c=>`${c.name}${c.role?`(${c.role})`:""}`).join(", ");l.push(u)}e.enable_schedule&&e.schedule_options&&e.schedule_options.forEach(u=>{l.push(d.schedules&&d.schedules[u]||"")}),e.questions&&e.questions.forEach(u=>{const c=d.answers?d.answers[u.id]:"";Array.isArray(c)?l.push(c.join("; ")):l.push(c||"")}),e.enable_orders&&e.order_items&&(e.order_items.forEach(u=>{const c=d.orders&&d.orders[u.id]||0;l.push(c)}),l.push(d.total_amount||0)),a.push(l)});const s=a.map(d=>d.map(l=>`"${String(l||"").replace(/"/g,'""')}"`).join(",")).join(`
`),r=new Blob([new Uint8Array([239,187,191]),s],{type:"text/csv;charset=utf-8;"}),o=document.createElement("a");o.href=URL.createObjectURL(r);const i=new Date().toISOString().split("T")[0];o.download=`survey_${e.id}_${i}.csv`,o.click()}let za=null,fn=[],Bs=null;async function ga(e,t=null,n=null){var d;(d=document.getElementById("loading-overlay"))==null||d.classList.add("hidden");const a=document.getElementById("loading-detail-text");a&&(a.style.opacity="0"),["auth-view","signup-view","password-reset-view","password-update-view","app-menu-view","app-view","attendance-view","view-users","dashboard-view","dashboard-settings","position-simulator-view","info-view"].forEach(l=>{const u=document.getElementById(l);u&&u.classList.add("hidden")});const s=document.getElementById("survey-respond-view");s&&s.classList.remove("hidden");const r=document.getElementById("survey-respond-form-container"),o=document.getElementById("survey-respond-error-container"),i=document.getElementById("survey-respond-success-container");i&&i.classList.add("hidden");try{if(_i(),(!be||be.length===0)&&await Er(),!n){const h=window.location.hash||"",f=window.location.search||"",p=(h+"&"+f).match(/[?&#]d=([^&]+)/);p&&p[1]&&(n=p[1])}let l=be.find(h=>h.id===e);if(!l&&n)try{const h=lc(n);if(h&&(h.id===e||!e)){l=h,be.unshift(l);try{localStorage.setItem(Yn,JSON.stringify(be))}catch{}}}catch(h){console.warn("Embedded survey restore failed:",h)}if(l||(await Er(),l=be.find(h=>h.id===e)),!l&&e)try{const h=decodeURIComponent(e).trim();l=be.find(f=>f.id===h)}catch{}if(!l){if(r&&r.classList.add("hidden"),o){o.classList.remove("hidden");const h=document.getElementById("survey-respond-error-title"),f=document.getElementById("survey-respond-error-desc");h&&(h.textContent="アンケートが見つかりませんでした"),f&&(f.innerHTML=`指定されたアンケート（ID: <span class="font-mono font-bold">${e||"未指定"}</span>）が存在しないか、URLが正しくない可能性があります。<br>最新のアンケートURLをご確認ください。`)}return}o&&o.classList.add("hidden"),r&&r.classList.remove("hidden"),za=l,fn=[];let u=null;t&&(u=Ae.find(h=>h.id===t));const c=document.getElementById("respond-edit-mode-banner"),m=document.getElementById("btn-submit-survey-response");u?(Bs=u.id,c&&c.classList.remove("hidden"),m&&(m.textContent="回答を更新する")):(Bs=null,c&&c.classList.add("hidden"),m&&(m.textContent="回答を送信する")),document.getElementById("respond-survey-title").textContent=l.title,document.getElementById("respond-survey-desc").innerHTML=l.description?l.description.replace(/\n/g,"<br>"):"",document.getElementById("respond-survey-deadline").textContent=l.deadline?`回答期限: ${l.deadline}`:"";const g=document.getElementById("btn-view-public-results");g&&(l.public_results!==!1?(g.classList.remove("hidden"),g.onclick=()=>zs(l.id,!0)):g.classList.add("hidden"));const b=document.getElementById("input-respondent-name");b&&(u?b.value=u.respondent_name||"":b.value=Sn&&Sn.name?Sn.name:""),u&&u.family_members?fn=JSON.parse(JSON.stringify(u.family_members)):fn=[],Qr(l),wc(l,u?u.schedules:null),Ec(l,u?u.answers:null),$c(l,u?u.orders:null),window.scrollTo({top:0,behavior:"smooth"})}catch(l){if(console.error("Error in openSurveyResponsePage:",l),r&&r.classList.add("hidden"),o){o.classList.remove("hidden");const u=document.getElementById("survey-respond-error-title"),c=document.getElementById("survey-respond-error-desc");u&&(u.textContent="エラーが発生しました"),c&&(c.innerHTML=`アンケートの読み込み中にエラーが発生しました。<br><span class="text-xs text-red-500 font-mono">${l.message||l}</span>`)}}}function Qr(e){const t=document.getElementById("respond-family-section");if(!t)return;if(!e.enable_family){t.classList.add("hidden");return}t.classList.remove("hidden");const n=document.getElementById("respond-family-list");n&&(n.innerHTML=fn.map((a,s)=>`
        <div class="flex items-center gap-2 mb-2 bg-gray-50 p-2 rounded-xl border border-gray-200">
            <input type="text" class="input-fam-name flex-grow border border-gray-300 rounded-lg p-2 text-xs" value="${pe(a.name)}" data-index="${s}" placeholder="ご家族・選手のお名前 (例: 翔太)">
            <select class="select-fam-role border border-gray-300 rounded-lg p-2 text-xs bg-white font-bold" data-index="${s}">
                <option value="選手" ${a.role==="選手"?"selected":""}>選手</option>
                <option value="保護者" ${a.role==="保護者"?"selected":""}>保護者</option>
                <option value="兄弟・姉妹" ${a.role==="兄弟・姉妹"?"selected":""}>兄弟・姉妹</option>
                <option value="その他" ${a.role==="その他"?"selected":""}>その他</option>
            </select>
            <button class="btn-del-fam text-xs text-red-500 hover:text-red-700 p-2" data-index="${s}">🗑️</button>
        </div>
    `).join(""),n.querySelectorAll(".input-fam-name").forEach(a=>{a.addEventListener("input",s=>{const r=Number(s.target.getAttribute("data-index"));fn[r].name=s.target.value})}),n.querySelectorAll(".select-fam-role").forEach(a=>{a.addEventListener("change",s=>{const r=Number(s.target.getAttribute("data-index"));fn[r].role=s.target.value})}),n.querySelectorAll(".btn-del-fam").forEach(a=>{a.addEventListener("click",()=>{const s=Number(a.getAttribute("data-index"));fn.splice(s,1),Qr(e)})}))}function wc(e,t=null){const n=document.getElementById("respond-schedule-section");if(!n)return;if(!e.enable_schedule||!e.schedule_options||e.schedule_options.length===0){n.classList.add("hidden");return}n.classList.remove("hidden");const a=document.getElementById("respond-schedule-list");a&&(a.innerHTML=e.schedule_options.map((s,r)=>{const o=t&&t[s]?t[s]:"○";return`
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl border border-gray-200 bg-white mb-2.5">
            <span class="text-xs font-bold text-gray-800">${pe(s)}</span>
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
        `}).join(""))}function Ec(e,t=null){const n=document.getElementById("respond-questions-section");if(!n)return;if(!e.questions||e.questions.length===0){n.classList.add("hidden");return}n.classList.remove("hidden");const a=document.getElementById("respond-questions-list");a&&(a.innerHTML=e.questions.map((s,r)=>{const o=t?t[s.id]:void 0;return`
        <div id="respond-q-block-${s.id}" class="respond-q-block p-4 rounded-xl border border-gray-200 bg-white mb-4 transition-all" data-q-id="${s.id}">
            <div class="flex items-start gap-2 mb-2">
                <span class="px-2 py-0.5 rounded bg-teal-100 text-teal-800 text-xs font-bold shrink-0">Q${r+1}</span>
                <div>
                    <h4 class="text-xs font-bold text-gray-900 leading-snug">
                        ${pe(s.title)}
                        ${s.required?'<span class="text-red-500 ml-1">*必須</span>':""}
                    </h4>
                    ${s.help?`<p class="text-[11px] text-gray-500 mt-0.5">${pe(s.help)}</p>`:""}
                </div>
            </div>

            <div class="mt-3 pl-2">
                ${_c(s,o)}
            </div>
        </div>
        `}).join(""),a.querySelectorAll('input[type="radio"].q-opt-radio').forEach(s=>{s.addEventListener("change",()=>{To(e)})}),To(e))}function _c(e,t=void 0){if(e.type==="single")return(e.options||[]).map((n,a)=>{const s=t!==void 0?t===n.label:a===0;return`
            <label class="flex items-center gap-2 cursor-pointer text-xs text-gray-700 mb-2 hover:text-teal-700">
                <input type="radio" name="respond_ans_${e.id}" value="${pe(n.label)}" class="q-opt-radio text-teal-600 focus:ring-teal-500" data-q-id="${e.id}" data-skip-to="${n.skip_to||""}" ${s?"checked":""}>
                <span>${pe(n.label)}</span>
            </label>
            `}).join("");if(e.type==="multiple")return(e.options||[]).map(n=>{const a=Array.isArray(t)?t.includes(n.label):!1;return`
            <label class="flex items-center gap-2 cursor-pointer text-xs text-gray-700 mb-2 hover:text-teal-700">
                <input type="checkbox" name="respond_ans_${e.id}" value="${pe(n.label)}" ${a?"checked":""} class="rounded text-teal-600 focus:ring-teal-500">
                <span>${pe(n.label)}</span>
            </label>
            `}).join("");{const n=t!==void 0?String(t):"";return`
            <textarea name="respond_ans_${e.id}" rows="3" class="w-full border border-gray-300 rounded-lg p-2 text-xs focus:ring-2 focus:ring-teal-500 outline-none" placeholder="回答を入力してください...">${pe(n)}</textarea>
        `}}function To(e){if(!e.questions)return;let t=new Set;e.questions.forEach((n,a)=>{if(n.type==="single"){const s=document.querySelector(`input[name="respond_ans_${n.id}"]:checked`);if(s){const r=s.getAttribute("data-skip-to");if(r==="__END__")for(let o=a+1;o<e.questions.length;o++)t.add(e.questions[o].id);else if(r){const o=e.questions.findIndex(i=>i.id===r);if(o>a)for(let i=a+1;i<o;i++)t.add(e.questions[i].id)}}}}),e.questions.forEach(n=>{var s,r;const a=document.getElementById(`respond-q-block-${n.id}`);if(a)if(t.has(n.id)){if(a.classList.add("opacity-40","bg-gray-100","pointer-events-none"),!a.querySelector(".skip-badge")){const i=document.createElement("span");i.className="skip-badge text-[10px] bg-gray-300 text-gray-700 font-bold px-1.5 py-0.5 rounded ml-2",i.textContent="スキップされました",(s=a.querySelector("h4"))==null||s.appendChild(i)}}else a.classList.remove("opacity-40","bg-gray-100","pointer-events-none"),(r=a.querySelector(".skip-badge"))==null||r.remove()})}function $c(e,t=null){const n=document.getElementById("respond-orders-section");if(!n)return;if(!e.enable_orders||!e.order_items||e.order_items.length===0){n.classList.add("hidden");return}n.classList.remove("hidden");const a=document.getElementById("respond-orders-list");a&&(a.innerHTML=e.order_items.map(s=>{const r=t&&t[s.id]!==void 0?Number(t[s.id]):0;return`
        <div class="flex items-center justify-between p-3 rounded-xl border border-gray-200 bg-white mb-2.5">
            <div>
                <span class="block text-xs font-bold text-gray-900">${pe(s.name)}</span>
                <span class="text-xs text-teal-700 font-mono font-bold">¥${s.price.toLocaleString()}</span>
            </div>
            <div class="flex items-center gap-2">
                <span class="text-xs text-gray-500">数量:</span>
                <select class="select-order-qty border border-gray-300 rounded-lg p-1.5 text-xs bg-white font-bold" data-item-id="${s.id}" data-price="${s.price}">
                    ${Array.from({length:(s.max||10)+1},(o,i)=>`<option value="${i}" ${i===r?"selected":""}>${i}</option>`).join("")}
                </select>
            </div>
        </div>
        `}).join(""),a.querySelectorAll(".select-order-qty").forEach(s=>{s.addEventListener("change",Do)}),Do())}function Do(){let e=0;document.querySelectorAll(".select-order-qty").forEach(n=>{const a=Number(n.value)||0,s=Number(n.getAttribute("data-price"))||0;e+=a*s});const t=document.getElementById("respond-orders-total-amount");t&&(t.textContent=`¥${e.toLocaleString()}`)}async function Ic(){var v,_,k,S;if(!za)return;const e=za,t=(v=document.getElementById("input-respondent-name"))==null?void 0:v.value.trim();if(!t){alert("保護者氏名（選手氏名）を入力してください"),(_=document.getElementById("input-respondent-name"))==null||_.focus();return}const n={};e.enable_schedule&&e.schedule_options&&e.schedule_options.forEach((I,w)=>{const x=document.querySelector(`input[name="respond_sched_${w}"]:checked`);x&&(n[I]=x.value)});const a={};let s=!1;if(e.questions&&e.questions.forEach(I=>{var E;const w=document.getElementById(`respond-q-block-${I.id}`);if(!(w&&w.classList.contains("opacity-40")))if(I.type==="single"){const $=document.querySelector(`input[name="respond_ans_${I.id}"]:checked`);$?a[I.id]=$.value:I.required&&(s=!0)}else if(I.type==="multiple"){const $=Array.from(document.querySelectorAll(`input[name="respond_ans_${I.id}"]:checked`)).map(D=>D.value);a[I.id]=$,I.required&&$.length===0&&(s=!0)}else{const $=(E=document.querySelector(`textarea[name="respond_ans_${I.id}"]`))==null?void 0:E.value.trim();a[I.id]=$||"",I.required&&!$&&(s=!0)}}),s){alert("必須の設問に回答してください。");return}const r={};let o=0;e.enable_orders&&e.order_items&&document.querySelectorAll(".select-order-qty").forEach(I=>{const w=I.getAttribute("data-item-id"),x=Number(I.value)||0,E=Number(I.getAttribute("data-price"))||0;r[w]=x,o+=x*E});const i=!!Bs,d=Bs||`resp_${Date.now()}`,l=new Date,u=`${l.getFullYear()}-${String(l.getMonth()+1).padStart(2,"0")}-${String(l.getDate()).padStart(2,"0")} ${String(l.getHours()).padStart(2,"0")}:${String(l.getMinutes()).padStart(2,"0")}`,c={id:d,survey_id:e.id,respondent_name:t,family_members:fn.filter(I=>I.name.trim()),schedules:n,answers:a,orders:r,total_amount:o,created_at:u};await rc(c);const m=`${window.location.origin}${window.location.pathname}#survey-${e.id}&response=${c.id}`,g=document.getElementById("input-edit-response-url");g&&(g.value=m);const b=document.getElementById("btn-copy-edit-url");b&&(b.onclick=()=>{navigator.clipboard.writeText(m).then(()=>{alert(`回答修正用URLをコピーしました！
後から回答を変更する場合は、このURLから修正できます。`)}).catch(()=>{prompt("以下のURLをコピーしてください:",m)})});const h=document.getElementById("btn-re-edit-response");h&&(h.onclick=()=>{ga(e.id,c.id)});const f=document.getElementById("btn-view-results-from-success");f&&(e.public_results!==!1?(f.classList.remove("hidden"),f.onclick=()=>zs(e.id,!0)):f.classList.add("hidden"));const p=document.getElementById("survey-respond-success-title"),y=document.getElementById("survey-respond-success-desc");p&&(p.textContent=i?"回答を更新しました！":"回答を受け付けました！"),y&&(y.innerHTML=i?"回答内容の変更が正常に保存されました。<br>内容は役員・担当者へ最新状態で共有されます。":"ご回答いただきありがとうございました。<br>内容は役員・担当者へ共有されます。"),(k=document.getElementById("survey-respond-form-container"))==null||k.classList.add("hidden"),(S=document.getElementById("survey-respond-success-container"))==null||S.classList.remove("hidden"),window.scrollTo({top:0,behavior:"smooth"})}function pe(e){return e?String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}let Co=!1;function _i(){var e,t,n,a,s,r,o,i,d,l,u,c,m,g,b,h,f,p,y,v,_,k,S,I,w;Co||(Co=!0,(e=document.getElementById("btn-survey-new"))==null||e.addEventListener("click",()=>wi()),(t=document.getElementById("chk-survey-enable-schedule"))==null||t.addEventListener("change",Ir),(n=document.getElementById("chk-survey-enable-orders"))==null||n.addEventListener("change",Ir),(a=document.getElementById("btn-add-sched-opt"))==null||a.addEventListener("click",()=>{kn.push(`候補日 ${kn.length+1}`),Ws()}),(s=document.getElementById("btn-open-date-picker-sched"))==null||s.addEventListener("click",()=>{Ei("schedule")}),(r=document.getElementById("btn-close-date-picker"))==null||r.addEventListener("click",$r),(o=document.getElementById("btn-cancel-date-picker"))==null||o.addEventListener("click",$r),(i=document.getElementById("btn-dp-prev-month"))==null||i.addEventListener("click",()=>{ke.viewMonth--,ke.viewMonth<0&&(ke.viewMonth=11,ke.viewYear--),qn()}),(d=document.getElementById("btn-dp-next-month"))==null||d.addEventListener("click",()=>{ke.viewMonth++,ke.viewMonth>11&&(ke.viewMonth=0,ke.viewYear++),qn()}),(l=document.getElementById("btn-dp-today"))==null||l.addEventListener("click",()=>{const x=new Date;ke.viewYear=x.getFullYear(),ke.viewMonth=x.getMonth(),qn()}),(u=document.getElementById("btn-dp-select-weekends"))==null||u.addEventListener("click",uc),(c=document.getElementById("btn-dp-clear-all"))==null||c.addEventListener("click",()=>{ke.selectedDates.clear(),qn()}),(m=document.getElementById("btn-apply-date-picker"))==null||m.addEventListener("click",mc),(g=document.getElementById("btn-add-order-item"))==null||g.addEventListener("click",()=>{pn.push({id:`item_${Date.now()}`,name:`注文品目 ${pn.length+1}`,price:500,max:10}),Kr()}),(b=document.getElementById("btn-add-question"))==null||b.addEventListener("click",()=>{de.push({id:`q_${Date.now()}`,type:"single",title:`設問 ${de.length+1}`,required:!1,options:[{label:"選択肢 1",skip_to:null},{label:"選択肢 2",skip_to:null}],help:""}),cn()}),(h=document.getElementById("btn-save-survey"))==null||h.addEventListener("click",pc),(f=document.getElementById("btn-close-survey-editor"))==null||f.addEventListener("click",_r),(p=document.getElementById("btn-cancel-survey-editor"))==null||p.addEventListener("click",_r),(y=document.getElementById("btn-close-survey-results"))==null||y.addEventListener("click",gc),(v=document.getElementById("btn-export-survey-csv"))==null||v.addEventListener("click",vc),(_=document.getElementById("btn-respond-add-family"))==null||_.addEventListener("click",()=>{fn.push({name:"",role:"選手"}),za&&Qr(za)}),(k=document.getElementById("btn-submit-survey-response"))==null||k.addEventListener("click",Ic),(S=document.getElementById("btn-back-from-survey-respond"))==null||S.addEventListener("click",()=>{if(Sn){const x=document.getElementById("survey-respond-view");x&&x.classList.add("hidden");const E=document.getElementById("info-view");E&&E.classList.remove("hidden"),aa()}else{const x=document.getElementById("survey-respond-view");x&&x.classList.add("hidden");const E=document.getElementById("auth-view");E&&E.classList.remove("hidden")}}),(I=document.getElementById("btn-survey-error-reload"))==null||I.addEventListener("click",()=>{window.location.reload()}),(w=document.getElementById("btn-survey-error-home"))==null||w.addEventListener("click",()=>{window.location.href=window.location.pathname}))}let it=null,Rt=null,Sr="user",vn=!1,nn="docs",ct=[],ot=[],As="すべて",Ts="すべて",Ja="",Kn="";const Ds="ants_info_documents_v1",Cs="ants_info_links_v1",$i="ants_info_top_md_v1",Sc=`## 🐜 Arinko Ants チーム情報 &amp; ドキュメントポータル
本ポータルでは、チーム運営に関する**各種マニュアル（配車・当番・緊急対応）**の閲覧、**合宿・イベント出欠アンケート（日程調整・お弁当注文）**の実施、および**グラウンド地図や公式連盟などの便利リンク集**を一元管理しています。

> [!NOTE]
> - **配車調整マニュアル**や**当番業務の手引き**は「ドキュメント」タブよりいつでも閲覧・ダウンロード可能です。
> - 夏季合宿やイベントの日程調整・注文アンケートは「アンケート」タブから回答できます（ゲスト回答も可能）。
`,No=[{id:"doc-manual-dispatch",title:"配車調整機能 利用者マニュアル",category:"配車マニュアル",summary:"少年野球チーム「Arinko Ants」の活動におけるイベント配車の自動作成・手動微調整・LINE案内出力までの全体操作マニュアルです。",content:`# 配車調整機能 利用者マニュアル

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
  - [ ] 倉庫施錠および学校鍵の返却`,files:[],created_by:"父母会",updated_at:"2026-04-01"}],Mo=[{id:"link-official-site",title:"Arinko Ants 公式ホームページ",url:"https://arinkoants.sakura.ne.jp/",category:"公式・連盟",description:"チームの公式Webサイト。チーム紹介、選手募集案内、活動予定などが掲載されています。",icon:"🐜",display_order:1},{id:"link-google-calendar",title:"チーム活動予定 Googleカレンダー",url:"https://calendar.google.com/",category:"スケジュール・連絡",description:"練習日、遠征試合、大会スケジュールが登録されているGoogleカレンダーです。",icon:"📅",display_order:2},{id:"link-nagareyama-league",title:"流山市少年野球連盟 公式サイト",url:"http://nagareyama-baseball.jp/",category:"公式・連盟",description:"市内大会の組み合わせトーナメント表、試合日程、グラウンド規程などが確認できます。",icon:"⚾",display_order:3},{id:"link-chiba-league",title:"千葉県少年野球連盟",url:"http://chiba-baseball.jp/",category:"公式・連盟",description:"千葉県大会の要項、大会結果、競技規則の最新情報が掲載されています。",icon:"🏆",display_order:4},{id:"link-ground-map",title:"主な活動グラウンド案内 (Google Maps)",url:"https://maps.google.com/",category:"グラウンド・施設",description:"ホームグラウンド（東小学校）および近隣の流山市内グラウンドへのアクセス地図一覧です。",icon:"📍",display_order:5},{id:"link-weather-forecast",title:"流山市のピンポイント天気予報 (tenki.jp)",url:"https://tenki.jp/forecast/3/15/4510/12220/",category:"便利ツール",description:"当日の雨雲レーダー、1時間ごとの降水確率、風速、WBGT（熱中症指数）を確認できます。",icon:"☀️",display_order:6},{id:"link-baseball-rules",title:"公認野球規則 & 少年野球特別規則",url:"https://japan-baseball.jp/",category:"便利ツール",description:"全日本軟式野球連盟（JSBB）による少年野球特別規程および公認野球規則の解説です。",icon:"📖",display_order:7}],Ii=["すべて","配車マニュアル","チーム運営・規約","野球ルール・スコア","その他"],Si=["すべて","公式・連盟","グラウンド・施設","スケジュール・連絡","便利ツール","その他"];async function ys({supabaseClient:e,currentUser:t,currentUserRole:n}){it=e,Rt=t,Sr=n,vn=n==="admin"||(t==null?void 0:t.can_edit_info)===!0||n==="leader"&&(t==null?void 0:t.can_edit_info)!==!1,kc(),await Lc(),await nc({supabaseClient:it,currentUser:Rt,currentUserRole:Sr,canManageInfo:vn}),Wc(),Bi(),Ai()}function kc(){document.querySelectorAll(".info-admin-only").forEach(n=>{vn?n.classList.remove("hidden"):n.classList.add("hidden")});const t=document.getElementById("info-user-role-badge");t&&(Sr==="admin"?(t.className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-purple-100 text-purple-700 border border-purple-200",t.textContent="管理者 (編集可)"):vn?(t.className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-teal-100 text-teal-700 border border-teal-200",t.textContent="編集可"):(t.className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-gray-100 text-gray-700 border border-gray-200",t.textContent="閲覧専用"))}async function Lc(){let e=!1,t=!1,n=!1;if(it){try{const{data:a,error:s}=await it.from("info_documents").select("*").order("updated_at",{ascending:!1});!s&&a&&a.length>0&&(ct=a,e=!0)}catch(a){console.warn("Supabase info_documents select failed:",a)}try{const{data:a,error:s}=await it.from("info_links").select("*").order("display_order",{ascending:!0});!s&&a&&a.length>0&&(ot=a,t=!0)}catch(a){console.warn("Supabase info_links select failed:",a)}try{const{data:a,error:s}=await it.from("info_pages").select("*").eq("id","top_announcement").single();!s&&a&&a.content&&(Kn=a.content,n=!0)}catch(a){console.warn("Supabase info_pages select failed:",a)}}if(!e)try{const a=localStorage.getItem(Ds);a?ct=JSON.parse(a):(ct=[...No],localStorage.setItem(Ds,JSON.stringify(ct)))}catch{ct=[...No]}if(!t)try{const a=localStorage.getItem(Cs);a?ot=JSON.parse(a):(ot=[...Mo],localStorage.setItem(Cs,JSON.stringify(ot)))}catch{ot=[...Mo]}if(!n){const a=localStorage.getItem($i);Kn=a!==null?a:Sc}}async function ki(e,t=!1){const n=ct.findIndex(a=>a.id===e.id);n>=0?ct[n]=e:ct.unshift(e);try{localStorage.setItem(Ds,JSON.stringify(ct))}catch(a){console.error(a)}if(it)try{t?await it.from("info_documents").insert([e]):await it.from("info_documents").update(e).eq("id",e.id)}catch(a){console.warn("Supabase document save failed:",a)}}async function Bc(e){ct=ct.filter(t=>t.id!==e);try{localStorage.setItem(Ds,JSON.stringify(ct))}catch(t){console.error(t)}if(it)try{await it.from("info_documents").delete().eq("id",e)}catch(t){console.warn("Supabase document delete failed:",t)}}async function Li(e,t=!1){const n=ot.findIndex(a=>a.id===e.id);n>=0?ot[n]=e:ot.push(e);try{localStorage.setItem(Cs,JSON.stringify(ot))}catch(a){console.error(a)}if(it)try{t?await it.from("info_links").insert([e]):await it.from("info_links").update(e).eq("id",e.id)}catch(a){console.warn("Supabase link save failed:",a)}}async function Ac(e){ot=ot.filter(t=>t.id!==e);try{localStorage.setItem(Cs,JSON.stringify(ot))}catch(t){console.error(t)}if(it)try{await it.from("info_links").delete().eq("id",e)}catch(t){console.warn("Supabase link delete failed:",t)}}async function Tc(e){Kn=e;try{localStorage.setItem($i,e)}catch(t){console.error(t)}if(it)try{await it.from("info_pages").upsert([{id:"top_announcement",content:e,updated_at:new Date().toISOString(),updated_by:(Rt==null?void 0:Rt.name)||"管理者"}])}catch(t){console.warn("Supabase top_announcement save failed:",t)}Bi()}function Bi(){const e=document.getElementById("info-top-announcement-rendered"),t=document.getElementById("info-top-announcement-wrap");!e||!t||(Kn&&Kn.trim()?(t.classList.remove("hidden"),e.innerHTML=Js(Kn)):t.classList.add("hidden"))}function Ai(){Ti(),nn==="docs"?Aa():nn==="surveys"?aa():Ta()}function Ti(){const e=document.getElementById("info-category-filters");if(!e)return;if(nn==="surveys"){e.classList.add("hidden");return}e.classList.remove("hidden");const t=nn==="docs"?Ii:Si,n=nn==="docs"?As:Ts;e.innerHTML=t.map(a=>`<button class="info-cat-btn px-3.5 py-1.5 text-xs rounded-full transition-all cursor-pointer ${n===a?"bg-teal-600 text-white shadow-sm font-bold":"bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"}" data-category="${a}">${a}</button>`).join(""),e.querySelectorAll(".info-cat-btn").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-category");nn==="docs"?(As=s,Aa()):(Ts=s,Ta()),Ti()})})}function Aa(){const e=document.getElementById("info-docs-container"),t=document.getElementById("info-docs-empty");if(!e)return;let n=ct;if(As!=="すべて"&&(n=n.filter(a=>a.category===As)),Ja.trim()){const a=Ja.toLowerCase().trim();n=n.filter(s=>s.title&&s.title.toLowerCase().includes(a)||s.summary&&s.summary.toLowerCase().includes(a)||s.content&&s.content.toLowerCase().includes(a)||s.category&&s.category.toLowerCase().includes(a))}if(n.length===0){e.innerHTML="",t&&t.classList.remove("hidden");return}t&&t.classList.add("hidden"),e.innerHTML=n.map(a=>{const s=Xr(a.category),r=a.files?a.files.length:0;return`
            <div class="bg-white rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between group">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-2.5">
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${s}">
                            ${a.category||"その他"}
                        </span>
                        <span class="text-[11px] text-gray-400 font-mono">更新: ${a.updated_at||"-"}</span>
                    </div>
                    <h3 class="text-base font-bold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors line-clamp-2">
                        ${qt(a.title)}
                    </h3>
                    <p class="text-xs text-gray-600 line-clamp-3 mb-3 leading-relaxed">
                        ${qt(a.summary||a.content.slice(0,100))}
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
        `}).join(""),e.querySelectorAll(".btn-view-doc").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id"),r=ct.find(o=>o.id===s);r&&Nc(r)})}),vn&&(e.querySelectorAll(".btn-duplicate-doc").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id");await Dc(s)})}),e.querySelectorAll(".btn-edit-doc").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id"),r=ct.find(o=>o.id===s);r&&Di(r)})}),e.querySelectorAll(".btn-delete-doc").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id"),r=ct.find(o=>o.id===s);r&&confirm(`ドキュメント「${r.title}」を削除しますか？`)&&(await Bc(s),Aa())})}))}async function Dc(e){const t=ct.find(a=>a.id===e);if(!t)return;const n=JSON.parse(JSON.stringify(t));n.id=`doc_${Date.now()}`,n.title=`(複製) ${t.title}`,n.created_at=new Date().toISOString(),n.updated_at=new Date().toISOString(),n.author_name=(Rt==null?void 0:Rt.name)||"管理者",await ki(n,!0),Aa(),alert(`ドキュメント「${n.title}」を作成（複製）しました！`)}function Ta(){const e=document.getElementById("info-links-container"),t=document.getElementById("info-links-empty");if(!e)return;let n=ot;if(Ts!=="すべて"&&(n=n.filter(a=>a.category===Ts)),Ja.trim()){const a=Ja.toLowerCase().trim();n=n.filter(s=>s.title&&s.title.toLowerCase().includes(a)||s.description&&s.description.toLowerCase().includes(a)||s.url&&s.url.toLowerCase().includes(a)||s.category&&s.category.toLowerCase().includes(a))}if(n.length===0){e.innerHTML="",t&&t.classList.remove("hidden");return}t&&t.classList.add("hidden"),e.innerHTML=n.map(a=>{const s=Xr(a.category),r=a.icon||"🔗",o=a.url?a.url.replace(/^https?:\/\//,"").replace(/\/$/,""):"";return`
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
                        ${qt(a.title)}
                    </h3>
                    <p class="text-xs text-gray-400 font-mono mb-2 truncate" title="${qt(a.url)}">
                        ${qt(o)}
                    </p>
                    <p class="text-xs text-gray-600 leading-relaxed mb-4 line-clamp-3">
                        ${qt(a.description||"説明はありません")}
                    </p>
                </div>
                <div class="pt-3 border-t border-gray-100 flex items-center justify-between">
                    <a href="${qt(a.url)}" target="_blank" rel="noopener noreferrer" 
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
        `}).join(""),vn&&(e.querySelectorAll(".btn-duplicate-link").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id");await Cc(s)})}),e.querySelectorAll(".btn-edit-link").forEach(a=>{a.addEventListener("click",()=>{const s=a.getAttribute("data-id"),r=ot.find(o=>o.id===s);r&&Ci(r)})}),e.querySelectorAll(".btn-delete-link").forEach(a=>{a.addEventListener("click",async()=>{const s=a.getAttribute("data-id"),r=ot.find(o=>o.id===s);r&&confirm(`リンク「${r.title}」を削除しますか？`)&&(await Ac(s),Ta())})}))}async function Cc(e){const t=ot.find(a=>a.id===e);if(!t)return;const n=JSON.parse(JSON.stringify(t));n.id=`link_${Date.now()}`,n.title=`(複製) ${t.title}`,n.created_at=new Date().toISOString(),n.display_order=(t.display_order||0)+1,await Li(n,!0),Ta(),alert(`リンク「${n.title}」を作成（複製）しました！`)}function Xr(e){switch(e){case"配車マニュアル":return"bg-blue-100 text-blue-800 border border-blue-200";case"チーム運営・規約":return"bg-amber-100 text-amber-800 border border-amber-200";case"野球ルール・スコア":return"bg-green-100 text-green-800 border border-green-200";case"公式・連盟":return"bg-purple-100 text-purple-800 border border-purple-200";case"グラウンド・施設":return"bg-emerald-100 text-emerald-800 border border-emerald-200";case"スケジュール・連絡":return"bg-sky-100 text-sky-800 border border-sky-200";case"便利ツール":return"bg-indigo-100 text-indigo-800 border border-indigo-200";default:return"bg-gray-100 text-gray-700 border border-gray-200"}}let Ns=null;function Nc(e){const t=document.getElementById("modal-info-doc-reader");if(!t)return;Ns=e,document.getElementById("reader-doc-title").textContent=e.title,document.getElementById("reader-doc-category").textContent=e.category||"その他",document.getElementById("reader-doc-category").className=`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${Xr(e.category)}`,document.getElementById("reader-doc-updated").textContent=`最終更新: ${e.updated_at||"-"} (作成: ${e.created_by||"チーム"})`;const n=document.getElementById("reader-doc-files-container"),a=document.getElementById("reader-doc-files-list");n&&a&&(e.files&&e.files.length>0?(n.classList.remove("hidden"),a.innerHTML=e.files.map(r=>`
                <a href="${r.dataUrl||"#"}" download="${qt(r.name)}" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-teal-50 text-gray-700 hover:text-teal-700 border border-gray-200 text-xs font-bold transition">
                    <span>📎</span>
                    <span>${qt(r.name)}</span>
                    <span class="text-[10px] text-gray-400 font-normal">(${Math.round((r.size||0)/1024)}KB)</span>
                </a>
            `).join("")):(n.classList.add("hidden"),a.innerHTML=""));const s=document.getElementById("reader-doc-content");s&&(s.innerHTML=Js(e.content||"",!0),eo(s)),t.classList.remove("hidden")}function Mc(){const e=document.getElementById("modal-info-doc-reader");e&&e.classList.add("hidden"),Ns=null}function Rc(){if(!Ns)return;const e=Ns,t=new Blob([e.content||""],{type:"text/markdown;charset=utf-8;"}),n=document.createElement("a");n.href=URL.createObjectURL(t),n.download=`${e.title||"document"}.md`,n.click()}let Ms=null,Qn=[];function Di(e=null){const t=document.getElementById("modal-info-doc-editor");if(!t)return;Ms=e?e.id:null,Qn=e&&e.files?JSON.parse(JSON.stringify(e.files)):[],document.getElementById("doc-editor-modal-title").textContent=e?"ドキュメントの編集":"新規ドキュメント作成",document.getElementById("input-doc-title").value=e?e.title:"",document.getElementById("input-doc-summary").value=e&&e.summary||"",document.getElementById("input-doc-content").value=e?e.content:"";const n=document.getElementById("select-doc-category");n.innerHTML=Ii.filter(a=>a!=="すべて").map(a=>`<option value="${a}" ${e&&e.category===a?"selected":""}>${a}</option>`).join(""),Zr(),Lr("write"),t.classList.remove("hidden")}function kr(){const e=document.getElementById("modal-info-doc-editor");e&&e.classList.add("hidden"),Ms=null,Qn=[]}function Zr(){const e=document.getElementById("doc-editor-files-list");if(e){if(Qn.length===0){e.innerHTML='<span class="text-xs text-gray-400">添付ファイルはありません</span>';return}e.innerHTML=Qn.map((t,n)=>`
        <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-100 border border-gray-200 text-xs text-gray-700">
            <span>📎 ${qt(t.name)} (${Math.round((t.size||0)/1024)}KB)</span>
            <button class="btn-del-file text-red-500 hover:text-red-700 font-bold ml-1" data-index="${n}">✕</button>
        </div>
    `).join(""),e.querySelectorAll(".btn-del-file").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.getAttribute("data-index"));Qn.splice(n,1),Zr()})})}}function Pc(e){Array.from(e).forEach(t=>{if(t.size>5*1024*1024){alert(`ファイル「${t.name}」が5MBを超えているため添付できません。`);return}const n=new FileReader;n.onload=a=>{Qn.push({name:t.name,size:t.size,type:t.type,dataUrl:a.target.result}),Zr()},n.readAsDataURL(t)})}function Oc(e){if(!e)return;const t=new FileReader;t.onload=n=>{const a=n.target.result,s=document.getElementById("input-doc-title"),r=document.getElementById("input-doc-content");s&&(!s.value||s.value.trim()==="")&&(s.value=e.name.replace(/\.md$/i,"")),r&&(r.value=a)},t.readAsText(e)}function Lr(e){const t=document.getElementById("btn-doc-tab-write"),n=document.getElementById("btn-doc-tab-preview"),a=document.getElementById("input-doc-content"),s=document.getElementById("doc-preview-content");e==="write"?(t==null||t.classList.add("bg-white","text-teal-700","shadow-xs"),t==null||t.classList.remove("text-gray-500"),n==null||n.classList.remove("bg-white","text-teal-700","shadow-xs"),n==null||n.classList.add("text-gray-500"),a==null||a.classList.remove("hidden"),s==null||s.classList.add("hidden")):(n==null||n.classList.add("bg-white","text-teal-700","shadow-xs"),n==null||n.classList.remove("text-gray-500"),t==null||t.classList.remove("bg-white","text-teal-700","shadow-xs"),t==null||t.classList.add("text-gray-500"),a==null||a.classList.add("hidden"),s==null||s.classList.remove("hidden"),s&&a&&(s.innerHTML=Js(a.value||"*本文が入力されていません*"),eo(s)))}async function Fc(){var i,d,l,u;const e=(i=document.getElementById("input-doc-title"))==null?void 0:i.value.trim(),t=(d=document.getElementById("select-doc-category"))==null?void 0:d.value,n=(l=document.getElementById("input-doc-summary"))==null?void 0:l.value.trim(),a=(u=document.getElementById("input-doc-content"))==null?void 0:u.value.trim();if(!e){alert("タイトルを入力してください");return}if(!a){alert("本文を入力してください");return}const s=new Date().toISOString().split("T")[0],r=!Ms,o={id:Ms||`doc_${Date.now()}`,title:e,category:t,summary:n||a.slice(0,100),content:a,files:Qn,created_by:(Rt==null?void 0:Rt.name)||"管理者",updated_at:s};await ki(o,r),kr(),Aa()}function Hc(){const e=document.getElementById("modal-info-top-editor");if(!e)return;const t=document.getElementById("input-info-top-content");t&&(t.value=Kn),Ar("write"),e.classList.remove("hidden")}function Br(){const e=document.getElementById("modal-info-top-editor");e&&e.classList.add("hidden")}function Ar(e){const t=document.getElementById("btn-top-tab-write"),n=document.getElementById("btn-top-tab-preview"),a=document.getElementById("input-info-top-content"),s=document.getElementById("top-preview-content");e==="write"?(t==null||t.classList.add("bg-white","text-teal-700","shadow-xs"),t==null||t.classList.remove("text-gray-500"),n==null||n.classList.remove("bg-white","text-teal-700","shadow-xs"),n==null||n.classList.add("text-gray-500"),a==null||a.classList.remove("hidden"),s==null||s.classList.add("hidden")):(n==null||n.classList.add("bg-white","text-teal-700","shadow-xs"),n==null||n.classList.remove("text-gray-500"),t==null||t.classList.remove("bg-white","text-teal-700","shadow-xs"),t==null||t.classList.add("text-gray-500"),a==null||a.classList.add("hidden"),s==null||s.classList.remove("hidden"),s&&a&&(s.innerHTML=Js(a.value||"*内容が入力されていません*"),eo(s)))}async function qc(){var t;const e=(t=document.getElementById("input-info-top-content"))==null?void 0:t.value;await Tc(e),Br()}let qa=null;function Ci(e=null){const t=document.getElementById("modal-info-link-editor");if(!t)return;qa=e?e.id:null,document.getElementById("link-editor-modal-title").textContent=e?"リンクの編集":"新規リンク追加",document.getElementById("input-link-title").value=e?e.title:"",document.getElementById("input-link-url").value=e?e.url:"",document.getElementById("input-link-desc").value=e&&e.description||"",document.getElementById("input-link-icon").value=e&&e.icon||"🔗";const n=document.getElementById("select-link-category");n.innerHTML=Si.filter(a=>a!=="すべて").map(a=>`<option value="${a}" ${e&&e.category===a?"selected":""}>${a}</option>`).join(""),t.classList.remove("hidden")}function Tr(){const e=document.getElementById("modal-info-link-editor");e&&e.classList.add("hidden"),qa=null}async function jc(){var i,d,l,u,c,m;const e=(i=document.getElementById("input-link-title"))==null?void 0:i.value.trim(),t=(d=document.getElementById("input-link-url"))==null?void 0:d.value.trim(),n=(l=document.getElementById("select-link-category"))==null?void 0:l.value,a=(u=document.getElementById("input-link-desc"))==null?void 0:u.value.trim(),s=((c=document.getElementById("input-link-icon"))==null?void 0:c.value.trim())||"🔗";if(!e){alert("タイトルを入力してください");return}if(!t){alert("URLを入力してください");return}if(!t.startsWith("http://")&&!t.startsWith("https://")){alert("URLは http:// または https:// から入力してください");return}const r=!qa,o={id:qa||`link_${Date.now()}`,title:e,url:t,category:n,description:a,icon:s,display_order:r?ot.length+1:((m=ot.find(g=>g.id===qa))==null?void 0:m.display_order)||1,created_by:(Rt==null?void 0:Rt.name)||"管理者",updated_at:new Date().toISOString().split("T")[0]};await Li(o,r),Tr(),Ta()}const Ni=`-- ==========================================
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
`;function Uc(){const e=document.getElementById("modal-info-sql");if(!e)return;const t=document.getElementById("info-sql-code");t&&(t.textContent=Ni),e.classList.remove("hidden")}function Gc(){const e=document.getElementById("modal-info-sql");e&&e.classList.add("hidden")}function Vc(){navigator.clipboard.writeText(Ni).then(()=>{alert(`SQL文をクリップボードにコピーしました！
Supabase Dashboardの「SQL Editor」で実行してください。`)}).catch(e=>{console.error("Copy failed:",e)})}let Ro=!1;function Wc(){var m,g,b,h,f,p,y,v,_,k,S,I,w,x,E,$,D,O,M;if(Ro)return;Ro=!0;const e=document.getElementById("tab-info-docs"),t=document.getElementById("tab-info-surveys"),n=document.getElementById("tab-info-links"),a=document.getElementById("view-info-docs"),s=document.getElementById("view-info-surveys"),r=document.getElementById("view-info-links"),o=document.getElementById("btn-info-new"),i=document.getElementById("btn-survey-new");function d(N){nn=N,[e,t,n].forEach(F=>{F&&(F.className="px-4 py-2 font-bold text-gray-500 hover:text-gray-700 border-b-2 border-transparent transition-colors flex items-center space-x-2 cursor-pointer")}),[a,s,r].forEach(F=>F==null?void 0:F.classList.add("hidden")),N==="docs"?(e.className="px-4 py-2 font-bold text-teal-600 border-b-2 border-teal-600 transition-colors flex items-center space-x-2 cursor-pointer",a==null||a.classList.remove("hidden"),o&&(o.classList.remove("hidden"),o.textContent="＋ 新規ドキュメント"),i&&i.classList.add("hidden")):N==="surveys"?(t.className="px-4 py-2 font-bold text-teal-600 border-b-2 border-teal-600 transition-colors flex items-center space-x-2 cursor-pointer",s==null||s.classList.remove("hidden"),o&&o.classList.add("hidden"),i&&vn&&i.classList.remove("hidden")):(n.className="px-4 py-2 font-bold text-teal-600 border-b-2 border-teal-600 transition-colors flex items-center space-x-2 cursor-pointer",r==null||r.classList.remove("hidden"),o&&(o.classList.remove("hidden"),o.textContent="＋ 新規リンク"),i&&i.classList.add("hidden")),Ai()}e==null||e.addEventListener("click",()=>d("docs")),t==null||t.addEventListener("click",()=>d("surveys")),n==null||n.addEventListener("click",()=>d("links"));const l=document.getElementById("input-info-search");l==null||l.addEventListener("input",N=>{Ja=N.target.value,nn==="docs"?Aa():nn==="links"&&Ta()}),o==null||o.addEventListener("click",()=>{nn==="docs"?Di():nn==="links"&&Ci()}),(m=document.getElementById("btn-edit-top-announcement"))==null||m.addEventListener("click",Hc),(g=document.getElementById("btn-close-top-editor"))==null||g.addEventListener("click",Br),(b=document.getElementById("btn-cancel-top-editor"))==null||b.addEventListener("click",Br),(h=document.getElementById("btn-top-tab-write"))==null||h.addEventListener("click",()=>Ar("write")),(f=document.getElementById("btn-top-tab-preview"))==null||f.addEventListener("click",()=>Ar("preview")),(p=document.getElementById("btn-save-top-announcement"))==null||p.addEventListener("click",qc),(y=document.getElementById("btn-close-doc-reader"))==null||y.addEventListener("click",Mc),(v=document.getElementById("btn-export-doc-md"))==null||v.addEventListener("click",Rc),(_=document.getElementById("btn-close-doc-editor"))==null||_.addEventListener("click",kr),(k=document.getElementById("btn-cancel-doc-editor"))==null||k.addEventListener("click",kr),(S=document.getElementById("btn-doc-tab-write"))==null||S.addEventListener("click",()=>Lr("write")),(I=document.getElementById("btn-doc-tab-preview"))==null||I.addEventListener("click",()=>Lr("preview")),(w=document.getElementById("btn-save-doc"))==null||w.addEventListener("click",Fc);const u=document.getElementById("input-doc-attach-files");u==null||u.addEventListener("change",N=>{N.target.files&&Pc(N.target.files)});const c=document.getElementById("input-doc-import-md");c==null||c.addEventListener("change",N=>{N.target.files&&N.target.files[0]&&Oc(N.target.files[0])}),(x=document.getElementById("btn-close-link-editor"))==null||x.addEventListener("click",Tr),(E=document.getElementById("btn-cancel-link-editor"))==null||E.addEventListener("click",Tr),($=document.getElementById("btn-save-link"))==null||$.addEventListener("click",jc),(D=document.getElementById("btn-info-sql-modal"))==null||D.addEventListener("click",Uc),(O=document.getElementById("btn-close-info-sql"))==null||O.addEventListener("click",Gc),(M=document.getElementById("btn-copy-info-sql"))==null||M.addEventListener("click",Vc)}function Js(e,t=!1){if(!e)return"";const n=e.split(`
`);let a="",s=!1,r=!1,o=!1,i="",d=!1,l=[],u=!1,c="",m="";const g=[];function b(){s&&(a+=`</ul>
`,s=!1),r&&(a+=`</ol>
`,r=!1),d&&(a+=Po(l),l=[],d=!1),u&&(a+=zc(c,m),m="",u=!1)}for(let h=0;h<n.length;h++){let f=n[h];if(f.trim().startsWith("```")){o?(a+=`
                    <div class="relative my-3 group">
                        <pre class="bg-gray-900 text-gray-100 p-4 rounded-xl overflow-x-auto text-xs font-mono border border-gray-800 leading-relaxed"><code>${qt(i.trim())}</code></pre>
                        <button class="btn-copy-code absolute top-2 right-2 px-2 py-1 text-[10px] font-bold rounded bg-gray-800 text-gray-300 hover:text-white border border-gray-700 opacity-0 group-hover:opacity-100 transition">コピー</button>
                    </div>
`,i="",o=!1):(b(),o=!0,f.trim().slice(3).trim());continue}if(o){i+=f+`
`;continue}const p=f.trim().match(/^>\s*\[!(NOTE|TIP|WARNING|IMPORTANT|CAUTION)\]/i);if(p){b(),u=!0,c=p[1].toUpperCase(),m="";continue}if(u)if(f.startsWith(">")){m+=f.replace(/^>\s?/,"")+`
`;continue}else b();if(f.trim().startsWith("|")&&f.trim().endsWith("|")){d||(b(),d=!0,l=[]),l.push(f.trim());continue}else d&&(a+=Po(l),l=[],d=!1);if(f.trim()===""){b();continue}if(/^(\*{3,}|-{3,}|_{3,})$/.test(f.trim())){b(),a+=`<hr class="my-6 border-t border-gray-200">
`;continue}if(f.startsWith("# ")){b();const _=f.slice(2).trim(),k=`heading-${g.length}`;g.push({level:1,text:_,id:k}),a+=`<h1 id="${k}" class="text-2xl font-bold text-gray-900 mt-6 mb-3 pb-2 border-b border-gray-200">${Vt(_)}</h1>
`;continue}if(f.startsWith("## ")){b();const _=f.slice(3).trim(),k=`heading-${g.length}`;g.push({level:2,text:_,id:k}),a+=`<h2 id="${k}" class="text-xl font-bold text-gray-800 mt-5 mb-2.5">${Vt(_)}</h2>
`;continue}if(f.startsWith("### ")){b();const _=f.slice(4).trim(),k=`heading-${g.length}`;g.push({level:3,text:_,id:k}),a+=`<h3 id="${k}" class="text-lg font-bold text-gray-800 mt-4 mb-2">${Vt(_)}</h3>
`;continue}if(f.startsWith("#### ")){b();const _=f.slice(5).trim();a+=`<h4 class="text-base font-semibold text-gray-700 mt-3 mb-1.5">${Vt(_)}</h4>
`;continue}if(f.startsWith("> ")){b(),a+=`<blockquote class="border-l-4 border-teal-500 pl-4 py-1.5 my-3 bg-teal-50/50 text-xs text-gray-700 rounded-r">${Vt(f.slice(2))}</blockquote>
`;continue}const y=f.trim().match(/^[-*]\s*\[([ xX])\]\s*(.*)/);if(y){b();const _=y[1].toLowerCase()==="x";a+=`
                <div class="flex items-center gap-2 my-1 text-xs text-gray-700">
                    <input type="checkbox" ${_?"checked":""} disabled class="rounded text-teal-600">
                    <span class="${_?"line-through text-gray-400":""}">${Vt(y[2])}</span>
                </div>
`;continue}if(f.trim().startsWith("- ")||f.trim().startsWith("* ")){r&&(a+=`</ol>
`,r=!1),s||(a+=`<ul class="list-disc list-inside my-2 space-y-1 text-xs text-gray-700 leading-relaxed">
`,s=!0);const _=f.trim().slice(2);a+=`  <li>${Vt(_)}</li>
`;continue}const v=f.trim().match(/^(\d+)\.\s+(.*)/);if(v){s&&(a+=`</ul>
`,s=!1),r||(a+=`<ol class="list-decimal list-inside my-2 space-y-1 text-xs text-gray-700 leading-relaxed">
`,r=!0),a+=`  <li>${Vt(v[2])}</li>
`;continue}b(),a+=`<p class="my-2 text-xs text-gray-700 leading-relaxed">${Vt(f)}</p>
`}return b(),t&&g.length>=2&&(a=`
            <div class="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6">
                <span class="text-xs font-bold text-gray-700 block mb-2">📑 目次</span>
                <ul class="space-y-1 text-xs">
                    ${g.map(f=>`
                        <li class="${f.level===2?"pl-3":f.level===3?"pl-6":""}">
                            <a href="#${f.id}" class="text-teal-600 hover:text-teal-800 hover:underline">
                                ${qt(f.text)}
                            </a>
                        </li>
                    `).join("")}
                </ul>
            </div>
        `+a),a}function zc(e,t){let n="border-teal-500",a="bg-teal-50/70",s="text-teal-800",r="ℹ️",o="NOTE";e==="TIP"?(n="border-emerald-500",a="bg-emerald-50/70",s="text-emerald-800",r="💡",o="TIP"):e==="WARNING"||e==="CAUTION"?(n="border-amber-500",a="bg-amber-50/70",s="text-amber-800",r="⚠️",o="WARNING"):e==="IMPORTANT"&&(n="border-blue-500",a="bg-blue-50/70",s="text-blue-800",r="📌",o="IMPORTANT");const i=t.split(`
`).filter(d=>d.trim()).map(d=>`<p class="my-1 text-xs text-gray-700 leading-relaxed">${Vt(d)}</p>`).join("");return`
        <div class="border-l-4 ${n} ${a} p-3.5 my-3 rounded-r-xl border border-gray-200/50">
            <div class="flex items-center gap-1.5 font-bold text-xs ${s} mb-1">
                <span>${r}</span>
                <span>${o}</span>
            </div>
            ${i}
        </div>
    `}function Po(e){if(e.length<2)return"";let t='<div class="overflow-x-auto my-4 scrollbar-thin"><table class="min-w-full text-xs border border-gray-200 rounded-xl overflow-hidden">';const n=e[0].split("|").slice(1,-1).map(a=>a.trim());t+='<thead class="bg-gray-50 border-b border-gray-200"><tr>',n.forEach(a=>{t+=`<th class="px-3.5 py-2.5 text-left font-bold text-gray-700 border-r border-gray-200 last:border-r-0">${Vt(a)}</th>`}),t+="</tr></thead><tbody>";for(let a=2;a<e.length;a++){const s=e[a].split("|").slice(1,-1).map(r=>r.trim());t+=`<tr class="${a%2===0?"bg-white":"bg-gray-50/40"} border-b border-gray-100 last:border-b-0 hover:bg-teal-50/30">`,s.forEach(r=>{t+=`<td class="px-3.5 py-2.5 text-gray-600 border-r border-gray-100 last:border-r-0">${Vt(r)}</td>`}),t+="</tr>"}return t+="</tbody></table></div>",t}function Vt(e){if(!e)return"";let t=qt(e);return t=t.replace(/\*\*(.*?)\*\*/g,'<strong class="font-bold text-gray-900">$1</strong>'),t=t.replace(/\*(.*?)\*/g,'<em class="italic">$1</em>'),t=t.replace(/`([^`]+)`/g,'<code class="px-1.5 py-0.5 bg-gray-100 text-teal-700 rounded text-[11px] font-mono border border-gray-200">$1</code>'),t=t.replace(/\[(.*?)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer" class="text-teal-600 hover:text-teal-800 underline font-semibold">$1 ↗</a>'),t}function eo(e){e.querySelectorAll(".btn-copy-code").forEach(t=>{t.addEventListener("click",()=>{var a;const n=((a=t.parentElement.querySelector("code"))==null?void 0:a.textContent)||"";navigator.clipboard.writeText(n).then(()=>{const s=t.textContent;t.textContent="コピー完了！",setTimeout(()=>{t.textContent=s},2e3)})})})}function qt(e){return e?String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"):""}const Mi="ants_training_settings_v1",to=16,Ri=1,Pi=5,Oi=600,Jc=500,Oo=50,no=[{badge:"bg-rose-600 text-white",border:"border-rose-300",bar:"bg-rose-500",soft:"bg-rose-50 text-rose-800"},{badge:"bg-blue-600 text-white",border:"border-blue-300",bar:"bg-blue-500",soft:"bg-blue-50 text-blue-800"},{badge:"bg-emerald-600 text-white",border:"border-emerald-300",bar:"bg-emerald-500",soft:"bg-emerald-50 text-emerald-800"},{badge:"bg-amber-500 text-white",border:"border-amber-300",bar:"bg-amber-500",soft:"bg-amber-50 text-amber-800"},{badge:"bg-purple-600 text-white",border:"border-purple-300",bar:"bg-purple-500",soft:"bg-purple-50 text-purple-800"},{badge:"bg-cyan-600 text-white",border:"border-cyan-300",bar:"bg-cyan-500",soft:"bg-cyan-50 text-cyan-800"},{badge:"bg-orange-600 text-white",border:"border-orange-300",bar:"bg-orange-500",soft:"bg-orange-50 text-orange-800"},{badge:"bg-indigo-600 text-white",border:"border-indigo-300",bar:"bg-indigo-500",soft:"bg-indigo-50 text-indigo-800"}];function xs(){return{groupCount:3,restSeconds:30,warningEnabled:!0,warningSeconds:5,startSoundEnabled:!0,voiceEnabled:!0,customNames:{}}}let ne=xs(),we=[],fa=[],ja=null,Ma=null,cs=null,rn=null,Fo=!1,Ho=!1;function on(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Fi(e){return`${String.fromCharCode(65+e)}組`}function Hi(e){var n;const t=(n=ne.customNames)==null?void 0:n[String(e)];return t&&t.trim()?t.trim():Fi(e)}function ao(e){return{id:`group-${e}`,index:e,label:Hi(e),colorIdx:e%no.length,status:"idle",reps:0,runStartAt:null,prevRunStartAt:null,restStartAt:null,restEndAt:null,restDurationMs:ne.restSeconds*1e3,lastLapMs:null,justStartedUntil:0,preWarnFired:!1,lastTickSec:null,lastTapAt:0}}function ba(e){const t=Math.max(0,Math.floor(e/1e3)),n=Math.floor(t/60),a=t%60,s=Math.floor(Math.max(0,e)%1e3/100);return n>0?`${n}:${String(a).padStart(2,"0")}`:`${a}.${s}`}function ir(e){return Math.max(0,Math.ceil(e/1e3))}function Yc(e){const t=new Date(e);return`${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}:${String(t.getSeconds()).padStart(2,"0")}`}function Ea(e,t,n){return Math.min(n,Math.max(t,e))}function Kc(){try{const e=localStorage.getItem(Mi);if(!e){ne=xs();return}const t=JSON.parse(e),n=xs();ne={groupCount:Ea(Number(t.groupCount)||n.groupCount,Ri,to),restSeconds:Ea(Number(t.restSeconds)||n.restSeconds,Pi,Oi),warningEnabled:typeof t.warningEnabled=="boolean"?t.warningEnabled:n.warningEnabled,warningSeconds:[3,5,10].includes(Number(t.warningSeconds))?Number(t.warningSeconds):n.warningSeconds,startSoundEnabled:typeof t.startSoundEnabled=="boolean"?t.startSoundEnabled:n.startSoundEnabled,voiceEnabled:typeof t.voiceEnabled=="boolean"?t.voiceEnabled:n.voiceEnabled,customNames:t.customNames&&typeof t.customNames=="object"?t.customNames:{}}}catch(e){console.warn("Training settings load failed:",e),ne=xs()}}function jn(){try{localStorage.setItem(Mi,JSON.stringify(ne))}catch(e){console.warn("Training settings save failed:",e)}}function Ke(){try{const e=window.AudioContext||window.webkitAudioContext;return e?(Ma||(Ma=new e),Ma.state==="suspended"&&Ma.resume().catch(()=>{}),Ma):null}catch{return null}}function Rs(e,t,n="sine",a=.35,s=0){try{const r=Ke();if(!r)return;const o=r.currentTime+s,i=r.createOscillator(),d=r.createGain();i.type=n,i.frequency.setValueAtTime(e,o),d.gain.setValueAtTime(1e-4,o),d.gain.exponentialRampToValueAtTime(Math.max(.001,a),o+.012),d.gain.exponentialRampToValueAtTime(1e-4,o+t),i.connect(d),d.connect(r.destination),i.start(o),i.stop(o+t+.02)}catch{}}function qi(){Rs(523.25,.08,"sine",.25,0)}function ji(){Rs(659.25,.09,"triangle",.38,0),Rs(659.25,.09,"triangle",.38,.14)}function Qc(){Rs(783.99,.09,"sine",.42,0)}function Xc(e){if(!cs||cs.sampleRate!==e.sampleRate){const t=Math.floor(e.sampleRate*.6),n=e.createBuffer(1,t,e.sampleRate),a=n.getChannelData(0);for(let s=0;s<t;s++)a[s]=Math.random()*2-1;cs=n}return cs}function Ya(){try{const e=Ke();if(!e)return;const t=e.currentTime,n=t+.55,a=e.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.55,t+.025),a.gain.setValueAtTime(.5,t+.42),a.gain.exponentialRampToValueAtTime(1e-4,t+.52),a.connect(e.destination);const s=e.createGain();s.gain.setValueAtTime(.78,t),s.connect(a);const r=e.createOscillator();r.type="sine",r.frequency.setValueAtTime(2450,t),r.frequency.linearRampToValueAtTime(2780,t+.04),r.frequency.linearRampToValueAtTime(2680,t+.52),r.connect(s);const o=e.createOscillator();o.type="sine",o.frequency.setValueAtTime(4900,t),o.frequency.linearRampToValueAtTime(5560,t+.04);const i=e.createGain();i.gain.setValueAtTime(.08,t),o.connect(i),i.connect(s);const d=e.createOscillator();d.type="sine",d.frequency.setValueAtTime(38,t);const l=e.createGain();l.gain.setValueAtTime(95,t),d.connect(l),l.connect(r.frequency);const u=e.createGain();u.gain.setValueAtTime(.22,t),d.connect(u),u.connect(s.gain);const c=e.createBufferSource();c.buffer=Xc(e);const m=e.createBiquadFilter();m.type="bandpass",m.frequency.setValueAtTime(2780,t),m.Q.setValueAtTime(3.5,t);const g=e.createGain();g.gain.setValueAtTime(1e-4,t),g.gain.exponentialRampToValueAtTime(.18,t+.025),g.gain.linearRampToValueAtTime(.1,t+.12),g.gain.setValueAtTime(.1,t+.42),g.gain.exponentialRampToValueAtTime(1e-4,t+.52),c.connect(m),m.connect(g),g.connect(a),r.start(t),o.start(t),d.start(t),c.start(t),r.stop(n),o.stop(n),d.stop(n),c.stop(n)}catch{}}function Ua(e,{priority:t=!1}={}){if(ne.voiceEnabled)try{if(!("speechSynthesis"in window)||typeof SpeechSynthesisUtterance>"u")return;t&&window.speechSynthesis.cancel();const n=new SpeechSynthesisUtterance(e);n.lang="ja-JP",n.rate=1.15,n.pitch=1.05,n.volume=1,window.speechSynthesis.speak(n)}catch{}}function Dr(e){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(e)}catch{}}function Oa(){const e=document.getElementById("training-wakelock-badge");if(!e)return;if(!(typeof navigator<"u"&&"wakeLock"in navigator)){e.className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-900/70 text-rose-200 border border-rose-700",e.textContent="自動消灯注意";return}rn?(e.className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-400/50",e.textContent="☀️ 常時点灯中"):(e.className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-900/70 text-rose-200 border border-rose-700",e.textContent="常時点灯OFF")}async function Ui(){try{if(typeof navigator>"u"||!("wakeLock"in navigator)){Oa();return}if(rn)return;const e=document.getElementById("training-view");if(e&&e.classList.contains("hidden")||document.visibilityState!=="visible")return;rn=await navigator.wakeLock.request("screen"),rn.addEventListener("release",()=>{rn=null,Oa()}),Oa()}catch{rn=null,Oa()}}async function Zc(){try{if(rn){const e=rn;rn=null,await e.release()}}catch{rn=null}finally{Oa()}}function Da(e,t,n="info"){fa.unshift({time:Yc(Date.now()),groupLabel:e,message:t,tone:n}),fa.length>Oo&&(fa.length=Oo),so()}function so(){const e=document.getElementById("training-log-list");if(e){if(fa.length===0){e.innerHTML='<li class="text-xs text-gray-400 py-2 text-center">まだ記録はありません</li>';return}e.innerHTML=fa.map(t=>{const n=t.tone==="start"?"bg-emerald-100 text-emerald-800":t.tone==="arrive"?"bg-amber-100 text-amber-800":"bg-gray-100 text-gray-700";return`
            <li class="flex items-center justify-between gap-2 py-1.5 px-2.5 rounded-lg bg-gray-50 border border-gray-100 text-xs">
                <div class="flex items-center gap-2 min-w-0">
                    <span class="font-mono text-[11px] text-gray-400 shrink-0">${on(t.time)}</span>
                    <span class="px-1.5 py-0.5 rounded font-bold text-[11px] shrink-0 ${n}">${on(t.groupLabel)}</span>
                    <span class="text-gray-700 truncate">${on(t.message)}</span>
                </div>
            </li>
        `}).join("")}}function Gi(e){for(;we.length<e;)we.push(ao(we.length));we.length>e&&(we.length=e)}function vs(e){const t=Ea(Number(e)||1,Ri,to);if(t<we.length){const n=we.slice(t);if(n.some(s=>s.status!=="idle"||s.reps>0)){const s=n.map(r=>r.label).join("・");if(!window.confirm(`${s} は計測中または記録があります。組数を減らしてもよろしいですか？`)){_a();return}}}ne.groupCount=t,jn(),Gi(t),_a(),Lt(),Zt(Date.now())}function eu(){we.length>=to||vs(we.length+1)}function tu(e){const t=we.find(r=>r.id===e);if(!t)return;const n=Fi(t.index),a=window.prompt(`組名を入力してください（空欄で「${n}」に戻ります）`,t.label);if(a===null)return;const s=a.trim();s?ne.customNames[String(t.index)]=s:delete ne.customNames[String(t.index)],t.label=Hi(t.index),jn(),Lt(),Zt(Date.now())}function us(e){const t=Ea(Math.round(Number(e)||30),Pi,Oi);ne.restSeconds=t,jn(),_a()}function nu(e){Ke();const t=we.find(a=>a.id===e);if(!t)return;const n=Date.now();t.status="running",t.runStartAt=n,t.justStartedUntil=n+2e3,Da(t.label,`${t.reps+1}本目 スタート`,"start"),Lt(),Zt(n)}function au(){Ke();const e=Date.now(),t=we.filter(n=>n.status==="idle");t.length!==0&&(t.forEach(n=>{n.status="running",n.runStartAt=e,n.justStartedUntil=e+2e3}),ne.startSoundEnabled&&Ya(),Da("一斉",`${t.map(n=>n.label).join("・")} スタート`,"start"),Lt(),Zt(e))}function su(e){Ke();const t=we.find(s=>s.id===e);if(!t)return;const n=Date.now();if(n-t.lastTapAt<Jc||(t.lastTapAt=n,t.status==="resting"))return;t.prevRunStartAt=t.runStartAt,t.status==="running"&&t.runStartAt?t.lastLapMs=Math.max(0,n-t.runStartAt):t.lastLapMs=null,t.reps+=1,t.status="resting",t.restStartAt=n,t.restDurationMs=ne.restSeconds*1e3,t.restEndAt=n+t.restDurationMs,t.preWarnFired=!1,t.lastTickSec=null,t.justStartedUntil=0,qi(),Dr(40);const a=t.lastLapMs!=null?`（走タイム ${ba(t.lastLapMs)}秒）`:"";Da(t.label,`${t.reps}本目 到着 → ${ne.restSeconds}秒休憩開始${a}`,"arrive"),Lt(),rs(n),Zt(n)}function ru(e){Ke();const t=we.find(a=>a.id===e);if(!t||t.status!=="resting")return;const n=Date.now();t.reps=Math.max(0,t.reps-1),t.status=t.prevRunStartAt?"running":"idle",t.runStartAt=t.prevRunStartAt,t.prevRunStartAt=null,t.restStartAt=null,t.restEndAt=null,t.preWarnFired=!1,t.lastTickSec=null,Da(t.label,"到着タップを取り消しました","info"),Lt(),rs(n),Zt(n)}function ou(e){Ke();const t=we.find(a=>a.id===e);if(!t||t.status!=="resting")return;const n=Date.now();t.status="running",t.runStartAt=n,t.restStartAt=null,t.restEndAt=null,t.preWarnFired=!1,t.lastTickSec=null,t.justStartedUntil=n+2500,ne.startSoundEnabled&&Ya(),Da(t.label,`${t.reps+1}本目 手動スタート`,"start"),Lt(),Zt(n)}function qo(e,t){Ke();const n=we.find(o=>o.id===e);if(!n||n.status!=="resting"||!n.restEndAt)return;const a=Date.now(),s=Math.max(a+1e3,n.restEndAt+t*1e3);n.restEndAt=s,n.restDurationMs=Math.max(1e3,s-(n.restStartAt||a));const r=(s-a)/1e3;r>ne.warningSeconds&&(n.preWarnFired=!1),r>3&&(n.lastTickSec=null),rs(a),Zt(a)}function iu(e){const t=we.find(a=>a.id===e);if(!t||(t.status!=="idle"||t.reps>0)&&!window.confirm(`${t.label} をリセットしますか？（本数・計測が初期化されます）`))return;const n=t.index;we[n]=ao(n),Lt(),Zt(Date.now())}function du(){we.some(t=>t.status!=="idle"||t.reps>0)&&!window.confirm("全ての組の本数とタイマーをリセットしますか？")||(we=we.map(t=>ao(t.index)),Lt(),Zt(Date.now()))}function Cr(){const e=Date.now();let t=!1;for(const n of we){if(n.status!=="resting"||!n.restEndAt)continue;const a=n.restEndAt-e;if(a<=0){const s=-a;n.status="running",n.runStartAt=n.restEndAt,n.restStartAt=null,n.restEndAt=null,n.preWarnFired=!1,n.lastTickSec=null,n.justStartedUntil=e+3e3,t=!0,s<=5e3&&(ne.startSoundEnabled&&Ya(),Ua(`${n.label}、スタート`,{priority:!0}),Dr([200,80,200])),Da(n.label,`${n.reps+1}本目 スタート！`,"start")}else if(ne.warningEnabled){const s=Math.ceil(a/1e3),r=ne.warningSeconds;s<=r&&!n.preWarnFired&&a>3e3&&(n.preWarnFired=!0,ji(),Ua(`${n.label}、あと${r}秒`),Dr([80,50,80])),s<=Math.min(3,r)&&s>=1&&n.lastTickSec!==s&&(n.lastTickSec=s,r===3&&s===3&&!n.preWarnFired&&(n.preWarnFired=!0,Ua(`${n.label}、あと3秒`)),Qc())}}t&&Lt(),rs(e),Zt(e)}function rs(e){const t=document.getElementById("training-groups-grid");if(t)for(const n of we){const a=t.querySelector(`[data-group-id="${n.id}"][data-role="card"]`);if(a){if(n.status==="resting"&&n.restEndAt){const s=Math.max(0,n.restEndAt-e),r=Math.ceil(s/1e3),o=Ea(s/Math.max(1e3,n.restDurationMs)*100,0,100),i=ne.warningEnabled&&r<=ne.warningSeconds,d=a.querySelector('[data-role="countdown"]');d&&(d.textContent=ba(s),d.className=i?"font-mono font-black text-5xl sm:text-6xl tracking-tight text-red-600 tabular-nums":"font-mono font-black text-5xl sm:text-6xl tracking-tight text-gray-900 tabular-nums");const l=a.querySelector('[data-role="progress"]');l&&(l.style.width=`${o.toFixed(1)}%`,l.className=i?"h-full transition-all duration-100 bg-red-500 rounded-full":`h-full transition-all duration-100 ${no[n.colorIdx].bar} rounded-full`),i&&r<=3?a.classList.add("training-urgent-pulse","border-red-500","bg-red-50/70"):i?(a.classList.remove("training-urgent-pulse"),a.classList.add("border-amber-400","bg-amber-50/50"),a.classList.remove("border-red-500","bg-red-50/70")):a.classList.remove("training-urgent-pulse","border-red-500","bg-red-50/70","border-amber-400","bg-amber-50/50")}else if(n.status==="running"&&n.runStartAt){const s=Math.max(0,e-n.runStartAt),r=a.querySelector('[data-role="elapsed"]');r&&(r.textContent=ba(s)),n.justStartedUntil>e?a.classList.add("training-go-flash"):a.classList.remove("training-go-flash")}}}}function Zt(e){const t=document.getElementById("training-next-banner");if(!t)return;const n=we.filter(r=>r.status==="running"&&r.justStartedUntil>e),a=we.filter(r=>r.status==="resting"&&r.restEndAt).sort((r,o)=>r.restEndAt-o.restEndAt);if(n.length>0){const r=n.map(i=>on(i.label)).join("・"),o=a.length>0?`<span class="text-xs sm:text-sm font-bold text-emerald-100 ml-auto">次: ${on(a[0].label)} あと ${ir(a[0].restEndAt-e)}秒</span>`:"";t.className="rounded-2xl p-3.5 sm:p-4 shadow-md border-2 border-emerald-400 bg-emerald-600 text-white flex items-center gap-3 flex-wrap",t.innerHTML=`
            <span class="text-2xl">🚀</span>
            <div class="font-black text-lg sm:text-xl tracking-wide">${r} スタート！</div>
            ${o}
        `;return}if(a.length>0){const r=a[0],o=ir(r.restEndAt-e),i=ne.warningEnabled&&o<=ne.warningSeconds,d=a.slice(1).map(l=>`${on(l.label)} (${ir(l.restEndAt-e)}秒)`).join(" / ");t.className=i?"rounded-2xl p-3.5 sm:p-4 shadow-md border-2 border-red-400 bg-red-600 text-white flex items-center justify-between gap-3 flex-wrap":"rounded-2xl p-3.5 sm:p-4 shadow-sm border border-amber-300 bg-amber-50 text-amber-950 flex items-center justify-between gap-3 flex-wrap",t.innerHTML=`
            <div class="flex items-center gap-2.5">
                <span class="text-xl">${i?"🔔":"⏱️"}</span>
                <div>
                    <div class="text-[11px] font-bold ${i?"text-red-100":"text-amber-700"}">次のスタート</div>
                    <div class="text-base sm:text-lg font-black leading-tight">
                        ${on(r.label)}：あと <span class="font-mono text-2xl tabular-nums">${o}</span> 秒
                    </div>
                </div>
            </div>
            ${d?`<div class="text-xs font-semibold ${i?"text-red-100":"text-amber-800"}">待機: ${d}</div>`:""}
        `;return}const s=we.filter(r=>r.status==="running").length;t.className="rounded-2xl p-3 sm:p-3.5 shadow-xs border border-gray-200 bg-white text-gray-700 flex items-center justify-between gap-2 flex-wrap",t.innerHTML=s>0?`<div class="flex items-center gap-2 text-sm font-bold text-blue-700"><span>🏃</span><span>${s}組が走行中です。ゴールした組の「到着」をタップしてください。</span></div>`:'<div class="flex items-center gap-2 text-sm font-semibold text-gray-500"><span>🏁</span><span>「全組スタート」または各組のボタンから開始してください（到着タップから休憩スタートも可）。</span></div>'}function _a(){const e=document.getElementById("training-group-count-display");e&&(e.textContent=`${ne.groupCount}組`),document.querySelectorAll(".training-group-preset").forEach(o=>{Number(o.dataset.count)===ne.groupCount?o.className="training-group-preset px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-600 text-white shadow-xs transition cursor-pointer":o.className="training-group-preset px-2.5 py-1 rounded-lg text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 transition cursor-pointer"});const t=document.getElementById("input-training-rest-sec");t&&(t.value=String(ne.restSeconds)),document.querySelectorAll(".training-rest-preset").forEach(o=>{Number(o.dataset.sec)===ne.restSeconds?o.className="training-rest-preset px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-600 text-white shadow-xs transition cursor-pointer":o.className="training-rest-preset px-2.5 py-1 rounded-lg text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 transition cursor-pointer"});const n=document.getElementById("training-toggle-warning");n&&(n.checked=ne.warningEnabled);const a=document.getElementById("select-training-warning-sec");a&&(a.value=String(ne.warningSeconds),a.disabled=!ne.warningEnabled);const s=document.getElementById("training-toggle-start-sound");s&&(s.checked=ne.startSoundEnabled);const r=document.getElementById("training-toggle-voice");r&&(r.checked=ne.voiceEnabled)}function Lt(){const e=document.getElementById("training-groups-grid");if(!e)return;const t=Date.now();e.innerHTML=we.map(n=>{const a=no[n.colorIdx],s=on(n.label),r=n.lastLapMs!=null?`前回走: ${ba(n.lastLapMs)}秒`:"";if(n.status==="resting"&&n.restEndAt){const o=Math.max(0,n.restEndAt-t),i=Ea(o/Math.max(1e3,n.restDurationMs)*100,0,100);return`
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
                        <div data-role="countdown" class="font-mono font-black text-5xl sm:text-6xl tracking-tight text-gray-900 tabular-nums">${ba(o)}</div>
                        <div class="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden mt-2.5">
                            <div data-role="progress" class="h-full transition-all duration-100 ${a.bar} rounded-full" style="width: ${i.toFixed(1)}%"></div>
                        </div>
                        ${r?`<div class="text-[11px] font-semibold text-gray-500 mt-1.5">${on(r)}</div>`:""}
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
                        <div data-role="elapsed" class="font-mono font-bold text-3xl text-gray-800 tabular-nums">${ba(o)}</div>
                        ${r?`<div class="text-[11px] font-semibold text-gray-500 mt-1">${on(r)}</div>`:'<div class="text-[11px] text-gray-400 mt-1">ゴールしたら下をタップ</div>'}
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
        `}).join("")}function lu(){ja||(ja=setInterval(Cr,100),Cr())}function cu(){ja&&(clearInterval(ja),ja=null)}function uu(){var e,t,n,a,s,r,o,i,d,l,u,c,m,g,b;Fo||(Fo=!0,(e=document.getElementById("btn-training-group-minus"))==null||e.addEventListener("click",()=>{Ke(),vs(ne.groupCount-1)}),(t=document.getElementById("btn-training-group-plus"))==null||t.addEventListener("click",()=>{Ke(),vs(ne.groupCount+1)}),document.querySelectorAll(".training-group-preset").forEach(h=>{h.addEventListener("click",()=>{Ke(),vs(Number(h.dataset.count))})}),(n=document.getElementById("btn-training-rest-minus"))==null||n.addEventListener("click",()=>{Ke(),us(ne.restSeconds-5),Lt()}),(a=document.getElementById("btn-training-rest-plus"))==null||a.addEventListener("click",()=>{Ke(),us(ne.restSeconds+5),Lt()}),(s=document.getElementById("input-training-rest-sec"))==null||s.addEventListener("change",h=>{us(Number(h.target.value)),Lt()}),document.querySelectorAll(".training-rest-preset").forEach(h=>{h.addEventListener("click",()=>{Ke(),us(Number(h.dataset.sec)),Lt()})}),(r=document.getElementById("training-toggle-warning"))==null||r.addEventListener("change",h=>{Ke(),ne.warningEnabled=!!h.target.checked,jn(),_a(),rs(Date.now()),Zt(Date.now())}),(o=document.getElementById("select-training-warning-sec"))==null||o.addEventListener("change",h=>{ne.warningSeconds=Number(h.target.value),jn(),_a()}),(i=document.getElementById("training-toggle-start-sound"))==null||i.addEventListener("change",h=>{Ke(),ne.startSoundEnabled=!!h.target.checked,jn()}),(d=document.getElementById("training-toggle-voice"))==null||d.addEventListener("change",h=>{Ke(),ne.voiceEnabled=!!h.target.checked,jn()}),(l=document.getElementById("btn-training-test-sound"))==null||l.addEventListener("click",()=>{Ke(),ne.warningEnabled?(ji(),setTimeout(()=>{ne.startSoundEnabled&&Ya(),Ua("A組、スタート",{priority:!0})},350)):(ne.startSoundEnabled?Ya():qi(),Ua("A組、スタート",{priority:!0}))}),(u=document.getElementById("btn-training-start-all"))==null||u.addEventListener("click",au),(c=document.getElementById("btn-training-add-group"))==null||c.addEventListener("click",()=>{Ke(),eu()}),(m=document.getElementById("btn-training-reset-all"))==null||m.addEventListener("click",du),(g=document.getElementById("btn-training-clear-log"))==null||g.addEventListener("click",()=>{fa=[],so()}),(b=document.getElementById("training-groups-grid"))==null||b.addEventListener("click",h=>{const f=h.target.closest("button[data-action]");if(!f)return;const p=f.dataset.action,y=f.dataset.groupId;if(y)switch(p){case"start":nu(y);break;case"arrive":su(y);break;case"undo":ru(y);break;case"skip":ou(y);break;case"adjust-minus":qo(y,-5);break;case"adjust-plus":qo(y,5);break;case"rename":tu(y);break;case"reset":iu(y);break}}),document.addEventListener("visibilitychange",()=>{const h=document.getElementById("training-view");!h||h.classList.contains("hidden")||document.visibilityState==="visible"&&(Ui(),Cr())}))}function Ps(){Ho||(Kc(),Gi(ne.groupCount),Ho=!0),uu(),_a(),Lt(),so(),lu(),Ui()}function mu(){cu(),Zc()}const Vi={},pu="https://arcdgbzqfengqyvfbodt.supabase.co",gu="sb_publishable_Ei6ti5lKjAECmi36haftpw_DQsKMp4p",$a=Vi?"https://arcdgbzqfengqyvfbodt.supabase.co":pu,Os=Vi?"sb_publishable_Ei6ti5lKjAECmi36haftpw_DQsKMp4p":gu;$a.startsWith("https://")||console.warn("設定警告: VITE_SUPABASE_URL に https:// が含まれていません。値: "+$a);console.log("Checking Supabase URL:","Exists");if(!window.supabaseClient&&window.supabase&&window.supabase.createClient&&$a&&Os)try{window.supabaseClient=window.supabase.createClient($a,Os)}catch(e){console.error("Supabase初期化エラー:",e)}const C=window.supabaseClient||null;let X=null,Ia=!1,Qe="user";function Ys(e){return e=e.trim(),e?e.includes("@")?e:`${e}@ants.local`:""}function Zn(e){return e?e.endsWith("@ants.local")?e.split("@")[0]:e:""}let ha=0,en=null;function fu(e){const t=document.getElementById("loading-overlay");if(t){const n=t.querySelector("span");n&&(n.textContent=e)}en||(en=document.createElement("div"),en.id="loading-detail-text",en.className="fixed bottom-2 right-2 text-xs md:text-sm font-bold text-gray-600 bg-white/90 border border-gray-300 px-3 py-1.5 rounded shadow-lg pointer-events-none z-[9999] transition-opacity duration-300",document.body.appendChild(en)),en.textContent=e,en.style.opacity="1"}function K(e="通信中..."){ha++;const t=document.getElementById("loading-overlay");t&&ha===1&&t.classList.remove("hidden"),fu(e)}function Y(){var e;ha--,ha<=0&&(ha=0,(e=document.getElementById("loading-overlay"))==null||e.classList.add("hidden"),en&&(en.style.opacity="0"))}function yt(){var e;ha=0,(e=document.getElementById("loading-overlay"))==null||e.classList.add("hidden"),en&&(en.style.opacity="0")}async function qe(e,t="通信中..."){K(t);try{return await e()}catch(n){throw console.error("Supabase DB Error:",n),yt(),n.message==="Load failed"||n.message==="Failed to fetch"?alert(`サーバー通信エラー: 通信に失敗しました。
ネットワーク接続、または環境変数(Supabase URL)の設定が正しいか確認してください。`):alert(`サーバー通信エラー:
`+n.message),n}finally{Y()}}async function me(e,t){if(X&&e!=="NAVIGATE")try{await C.from("action_logs").insert({user_email:X.email,action_type:e,details:t})}catch(n){console.error("Log error:",n)}}function jo(){var e,t,n,a,s,r,o,i,d,l,u,c,m,g,b,h,f,p,y,v,_,k,S,I,w,x,E,$,D,O,M,N,F,T,L,B,A,H,G,U,V,R,J,j,se,ae,fe,he,Re;if(!window.isDomInitialized)try{if(window.isDomInitialized=!0,document.title="bb-sys for arinko ants.",document.body){const Z=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,!1);let Ce;for(;Ce=Z.nextNode();)Ce.nodeValue.includes("配車調整アプリ")&&(Ce.nodeValue=Ce.nodeValue.replace(/配車調整アプリ/g,"bb-sys for arinko ants.")),Ce.nodeValue.includes("少年野球に役立つツール for arinko ants.")&&(Ce.nodeValue=Ce.nodeValue.replace(/少年野球に役立つツール for arinko ants./g,"bb-sys for arinko ants."))}document.documentElement.style.setProperty("--layout-columns",Rr),window.addEventListener("resize",Go),Go(),(e=document.getElementById("btn-login"))==null||e.addEventListener("click",Uo),(t=document.getElementById("auth-form"))==null||t.addEventListener("submit",Uo),(n=document.getElementById("btn-logout"))==null||n.addEventListener("click",Ra),(a=document.getElementById("btn-logout-menu"))==null||a.addEventListener("click",Ra),(s=document.getElementById("btn-clear-cache"))==null||s.addEventListener("click",bu),(r=document.getElementById("link-to-signup"))==null||r.addEventListener("click",Z=>{Z.preventDefault(),re("signup-view")}),(o=document.getElementById("link-to-reset"))==null||o.addEventListener("click",Z=>{Z.preventDefault(),re("password-reset-view")}),document.querySelectorAll(".link-back-to-login").forEach(Z=>Z.addEventListener("click",Ce=>{Ce.preventDefault(),re("auth-view")})),(i=document.getElementById("btn-submit-signup"))==null||i.addEventListener("click",hu),(d=document.getElementById("btn-send-reset"))==null||d.addEventListener("click",yu),(l=document.getElementById("btn-update-password"))==null||l.addEventListener("click",xu),(u=document.getElementById("btn-change-password"))==null||u.addEventListener("click",()=>{var Z;(Z=document.getElementById("change-password-modal"))==null||Z.classList.remove("hidden")}),(c=document.getElementById("btn-close-change-password"))==null||c.addEventListener("click",()=>{var Z;(Z=document.getElementById("change-password-modal"))==null||Z.classList.add("hidden")}),(m=document.getElementById("btn-submit-change-password"))==null||m.addEventListener("click",vu);const ie=document.getElementById("btn-change-password");ie&&(ie.textContent="パスワード変更"),(g=document.getElementById("nav-users"))==null||g.addEventListener("click",Ka),(b=document.getElementById("btn-admin-add-user"))==null||b.addEventListener("click",adminAddUser),(h=document.getElementById("btn-reload-users"))==null||h.addEventListener("click",ye),(f=document.getElementById("btn-save-all-users"))==null||f.addEventListener("click",wu),(p=document.getElementById("admin-users-sort"))==null||p.addEventListener("change",Z=>{localStorage.setItem("admin_users_sort",Z.target.value),ye()}),(y=document.getElementById("btn-export-users"))==null||y.addEventListener("click",lm),(v=document.getElementById("btn-import-users"))==null||v.addEventListener("click",()=>document.getElementById("input-import-users-csv").click()),(_=document.getElementById("btn-download-users-sample"))==null||_.addEventListener("click",pm),(k=document.getElementById("input-import-users-csv"))==null||k.addEventListener("change",cm),(S=document.getElementById("btn-close-csv-modal"))==null||S.addEventListener("click",qs),(I=document.getElementById("btn-close-csv-modal-x"))==null||I.addEventListener("click",qs),(w=document.getElementById("btn-execute-csv-import"))==null||w.addEventListener("click",um);const nt=document.getElementById("btn-admin-add-user");if(nt&&!document.getElementById("btn-admin-add-dummy-user")){const Z=document.createElement("button");Z.id="btn-admin-add-dummy-user",Z.className="ml-2 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded shadow font-bold text-sm",Z.textContent="代行専用メンバー追加",Z.onclick=adminAddDummyUser,(x=nt.parentNode)==null||x.appendChild(Z)}const Oe=document.querySelector("#view-master #btn-load-logs");Oe&&Oe.remove();const Dt=document.querySelector("#view-master #log-list");if(Dt){const Z=Dt.closest(".bg-white");Z?Z.remove():Dt.remove()}document.querySelectorAll("#view-master h2").forEach(Z=>{Z.textContent.includes("操作ログ")&&Z.remove()});const Pt=document.getElementById("tab-master-admin");if(Pt&&!document.getElementById("tab-logs-admin")){const Z=Pt.parentElement,Ce=document.createElement("button");Ce.id="tab-logs-admin",Ce.className="px-4 py-2 font-bold text-gray-500 hover:text-gray-700 border-b-2 border-transparent transition-colors",Ce.textContent="操作ログ",Z==null||Z.appendChild(Ce);const Ot=document.createElement("div");Ot.id="tab-content-logs-admin",Ot.className="hidden",Ot.innerHTML=`
                <div class="mb-4 flex space-x-2 mt-4">
                    <button id="btn-load-logs" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow font-bold">最新を読み込み</button>
                </div>
                <div class="bg-white p-4 rounded-lg shadow-md overflow-x-auto">
                    <div id="log-list" class="min-w-[600px] text-sm flex flex-col">
                        <p class="text-gray-500 py-4 text-center">「最新を読み込み」ボタンを押してください</p>
                    </div>
                </div>
            `;const P=document.getElementById("tab-content-master-admin");P&&P.parentElement&&P.parentElement.appendChild(Ot)}const pt=Z=>{[{btnId:"tab-users-admin",contentId:"tab-content-users-admin"},{btnId:"tab-master-admin",contentId:"tab-content-master-admin"},{btnId:"tab-logs-admin",contentId:"tab-content-logs-admin"}].forEach(Ot=>{const P=document.getElementById(Ot.btnId),z=document.getElementById(Ot.contentId);!P||!z||(Ot.btnId===Z?(P.className="px-4 py-2 font-bold text-blue-600 border-b-2 border-blue-600 transition-colors",z.classList.remove("hidden"),Z==="tab-logs-admin"&&Qa()):(P.className="px-4 py-2 font-bold text-gray-500 hover:text-gray-700 border-b-2 border-transparent transition-colors",z.classList.add("hidden")))})};(E=document.getElementById("tab-users-admin"))==null||E.addEventListener("click",()=>pt("tab-users-admin")),($=document.getElementById("tab-master-admin"))==null||$.addEventListener("click",()=>pt("tab-master-admin")),(D=document.getElementById("tab-logs-admin"))==null||D.addEventListener("click",()=>pt("tab-logs-admin")),(O=document.getElementById("btn-load-logs"))==null||O.addEventListener("click",Qa),(M=document.getElementById("btn-app-dispatch"))==null||M.addEventListener("click",()=>{var Z;re("app-view","dispatch"),Ia?(Z=document.getElementById("nav-dispatch"))==null||Z.click():Mr()}),(N=document.getElementById("btn-app-attendance"))==null||N.addEventListener("click",async()=>{re("attendance-view"),await qe(gr,"出欠管理画面を準備中...")}),(F=document.getElementById("btn-app-dashboard"))==null||F.addEventListener("click",async()=>{await qe(hr,"ダッシュボードを準備中..."),re("dashboard-view")}),(T=document.getElementById("btn-app-info"))==null||T.addEventListener("click",async()=>{await qe(async()=>{await ys({supabaseClient:C,currentUser:X,currentUserRole:Qe})},"Info画面を準備中..."),re("info-view")}),(L=document.getElementById("btn-back-to-menu-info"))==null||L.addEventListener("click",()=>re("app-menu-view")),(B=document.getElementById("btn-logout-info"))==null||B.addEventListener("click",Ra),(A=document.getElementById("btn-back-to-menu"))==null||A.addEventListener("click",()=>{re("app-menu-view")}),(H=document.getElementById("btn-back-to-menu-att"))==null||H.addEventListener("click",()=>re("app-menu-view")),(G=document.getElementById("btn-logout-att"))==null||G.addEventListener("click",Ra),(U=document.getElementById("btn-change-password-menu"))==null||U.addEventListener("click",ro);const Ct=(V=document.getElementById("app-menu-view"))==null?void 0:V.querySelector(".space-y-4");Ct&&(Ct.className="w-full max-w-xs mx-auto space-y-3 mt-4");const gt=document.getElementById("btn-app-dispatch");gt&&(gt.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-blue-600 hover:bg-blue-700 hover:shadow-lg text-white text-left",gt.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">🚗</span><span>配車調整</span></div><span class="text-white/60 text-sm font-normal">❯</span>');const dt=document.getElementById("btn-app-attendance");dt&&(dt.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-green-600 hover:bg-green-700 hover:shadow-lg text-white text-left",dt.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">📅</span><span>出欠管理</span></div><span class="text-white/60 text-sm font-normal">❯</span>');const De=document.getElementById("btn-app-simulator");De&&(De.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-amber-600 hover:bg-amber-700 hover:shadow-lg text-white text-left",De.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">⚾</span><span>ポジション設定</span></div><span class="text-white/60 text-sm font-normal">❯</span>',De.onclick=()=>{re("position-simulator-view"),hs()});const Fe=document.getElementById("btn-app-info");Fe&&(Fe.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-teal-600 hover:bg-teal-700 hover:shadow-lg text-white text-left",Fe.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">ℹ️</span><span>Info</span></div><span class="text-white/60 text-sm font-normal">❯</span>',Fe.onclick=async()=>{await qe(async()=>{await ys({supabaseClient:C,currentUser:X,currentUserRole:Qe})},"Info画面を準備中..."),re("info-view")});const ft=document.getElementById("btn-app-training");ft&&(ft.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-rose-600 hover:bg-rose-700 hover:shadow-lg text-white text-left",ft.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">⏱️</span><span>トレーニング</span></div><span class="text-white/60 text-sm font-normal">❯</span>',ft.onclick=()=>{re("training-view"),Ps()}),(R=document.getElementById("btn-back-to-menu-training"))==null||R.addEventListener("click",()=>re("app-menu-view")),(J=document.getElementById("btn-logout-training"))==null||J.addEventListener("click",Ra),(j=document.getElementById("nav-info"))==null||j.addEventListener("click",async()=>{await qe(async()=>{await ys({supabaseClient:C,currentUser:X,currentUserRole:Qe})},"Info画面を準備中..."),re("info-view")}),(se=document.getElementById("nav-training"))==null||se.addEventListener("click",()=>{re("training-view"),Ps()}),(ae=document.getElementById("nav-simulator"))==null||ae.addEventListener("click",()=>{re("position-simulator-view"),hs()}),(fe=document.getElementById("nav-simulator-att"))==null||fe.addEventListener("click",()=>{re("position-simulator-view"),hs()}),(he=document.getElementById("nav-dispatch-sim"))==null||he.addEventListener("click",()=>{var Z;re("app-view","dispatch"),Ia?(Z=document.getElementById("nav-dispatch"))==null||Z.click():Mr()}),(Re=document.getElementById("nav-attendance-sim"))==null||Re.addEventListener("click",async()=>{re("attendance-view"),await qe(gr,"出欠管理画面を準備中...")})}catch(ie){console.error("DOM Initialization failed:",ie),yt(),re("auth-view")}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",jo):setTimeout(jo,0);let Nr=!1;function Fs(e,t=null){if(Nr)return;const n="#"+e+(t?"-"+t:"");window.location.hash!==n&&history.pushState({screenId:e,subView:t},"",n)}function re(e,t=null){["auth-view","signup-view","password-reset-view","password-update-view","app-menu-view","app-view","attendance-view","view-users","dashboard-view","dashboard-settings","position-simulator-view","info-view","training-view","survey-respond-view"].forEach(a=>{const s=document.getElementById(a);s&&s.classList.add("hidden")}),e!=="training-view"&&mu();const n=document.getElementById(e);n&&n.classList.remove("hidden"),Fs(e,t),e!=="auth-view"&&e!=="survey-respond-view"&&X&&me("NAVIGATE",`画面遷移: ${e}${t?" > "+t:""}`)}function ws(){let e=null,t=null,n=null;try{const a=new URLSearchParams(window.location.search);e=a.get("survey"),t=a.get("response"),n=a.get("d");let s=window.location.hash||"";if(s.startsWith("#/")&&(s="#"+s.substring(2)),s.includes("?")){const[r,o]=s.split("?");s=r;try{const i=new URLSearchParams(o);e||(e=i.get("survey")),t||(t=i.get("response")),n||(n=i.get("d"))}catch{}}if(s.startsWith("#survey-")||s.startsWith("#survey=")){const o=(s.startsWith("#survey-")?s.replace("#survey-",""):s.replace("#survey=","")).split("&");e||(e=o[0]);for(let i=1;i<o.length;i++){const d=o[i],l=d.indexOf("=");if(l!==-1){const u=d.substring(0,l),c=d.substring(l+1);u==="response"&&c&&!t&&(t=c),u==="d"&&c&&!n&&(n=c)}}}}catch(a){console.warn("parseSurveyUrlParams error:",a)}if(e)try{e=decodeURIComponent(e).trim().replace(/^\/+|\/+$/g,"")}catch{}if(t)try{t=decodeURIComponent(t).trim()}catch{}return{surveyId:e,responseId:t,surveyData:n||null}}window.addEventListener("popstate",async e=>{var t,n;Nr=!0;try{const{surveyId:a,responseId:s,surveyData:r}=ws();if(a){await ga(a,s,r);return}e.state&&e.state.screenId?(re(e.state.screenId,e.state.subView),e.state.screenId==="training-view"&&Ps(),e.state.screenId==="app-view"&&(e.state.subView==="users"?await Ka():e.state.subView==="master"?(t=document.getElementById("nav-master"))==null||t.click():(n=document.getElementById("nav-dispatch"))==null||n.click())):re(X?"app-menu-view":"auth-view")}finally{Nr=!1}});C&&C.auth.onAuthStateChange(async(e,t)=>{if(e==="PASSWORD_RECOVERY"){re("password-update-view");return}if(t&&Ia&&X&&(e==="TOKEN_REFRESHED"||e==="USER_UPDATED")){console.log(`Bypassing auth state change handling for event: ${e}`);return}const n=async()=>{var o,i,d,l,u,c,m,g;const{surveyId:a,responseId:s,surveyData:r}=ws();if(a){if(yt(),t){X={...t.user};try{const{data:b}=await C.from("app_users").select("name, role").eq("email",X.email).single();b&&(X.name=b.name,Qe=b.role)}catch{}}await ga(a,s,r);return}if(t){K("ユーザー権限確認中...");try{const b=!X||X.id!==t.user.id;X={...t.user},b&&await me("LOGIN","ログインしました");let h=!0,f=!0,p=!0,y=!0,v=!0,_=!1;try{let{data:j,error:se}=await C.from("app_users").select("role, name, can_use_dispatch, can_use_dashboard, can_use_attendance, can_use_simulator, can_use_info, can_edit_info").eq("email",X.email).single();if(se){const{data:ae}=await C.from("app_users").select("role, name, can_use_dispatch, can_use_dashboard, can_use_attendance, can_use_simulator, can_use_info").eq("email",X.email).single();j=ae}j?(Qe=j.role,X.name=j.name,j.can_use_dispatch===!1&&(h=!1),j.can_use_dashboard===!1&&(f=!1),j.can_use_attendance===!1&&(p=!1),j.can_use_simulator===!1&&(y=!1),j.can_use_info===!1&&(v=!1),_=j.can_edit_info===!0):Qe="user"}catch{Qe="user"}X.email==="hishinumak@gmail.com"&&(Qe="admin"),Qe==="admin"?(h=!0,f=!0,p=!0,y=!0,v=!0,_=!0):Qe==="leader"&&_===!1&&(_=!0),X.can_use_info=v,X.can_edit_info=_;let k=document.getElementById("btn-app-dashboard");if(f)if(k)k.classList.remove("hidden");else{const j=((o=document.getElementById("app-menu-view"))==null?void 0:o.querySelector(".space-y-3"))||((i=document.getElementById("app-menu-view"))==null?void 0:i.querySelector(".space-y-4"))||((d=document.getElementById("app-menu-view"))==null?void 0:d.querySelector(".grid"));j&&(k=document.createElement("button"),k.id="btn-app-dashboard",k.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg text-white text-left",k.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">📊</span><span>分析</span></div><span class="text-white/60 text-sm font-normal">❯</span>',k.onclick=async()=>{await qe(hr,"ダッシュボードを準備中..."),re("dashboard-view")},j.appendChild(k))}else k&&k.classList.add("hidden");const S=document.getElementById("nav-users"),I=document.getElementById("nav-master"),w=document.getElementById("nav-dispatch"),x=document.getElementById("btn-app-dispatch"),E=document.getElementById("btn-goto-master"),$=document.getElementById("clear-db-button");let D=document.getElementById("btn-app-users-admin");if(S==null||S.classList.add("hidden"),Qe==="admin"?(w==null||w.classList.remove("hidden"),I==null||I.classList.remove("hidden")):Qe==="leader"?(w==null||w.classList.remove("hidden"),I==null||I.classList.add("hidden")):(w==null||w.classList.add("hidden"),I==null||I.classList.add("hidden")),Qe==="admin")if(E==null||E.classList.remove("hidden"),$==null||$.classList.remove("hidden"),D)D.classList.remove("hidden");else{const j=((l=document.getElementById("app-menu-view"))==null?void 0:l.querySelector(".space-y-3"))||((u=document.getElementById("app-menu-view"))==null?void 0:u.querySelector(".space-y-4"))||((c=document.getElementById("app-menu-view"))==null?void 0:c.querySelector(".grid"));j&&(D=document.createElement("button"),D.id="btn-app-users-admin",D.className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl shadow-md transition duration-200 font-bold bg-purple-600 hover:bg-purple-700 hover:shadow-lg text-white text-left order-last",D.innerHTML='<div class="flex items-center space-x-3 text-base sm:text-lg"><span class="text-2xl">⚙️</span><span>管理者メニュー</span></div><span class="text-white/60 text-sm font-normal">❯</span>',D.onclick=()=>Wi(),j.appendChild(D))}else E==null||E.classList.add("hidden"),$==null||$.classList.add("hidden"),D&&D.classList.add("hidden");h?x==null||x.classList.remove("hidden"):x==null||x.classList.add("hidden");const O=document.getElementById("btn-app-attendance");p?O==null||O.classList.remove("hidden"):O==null||O.classList.add("hidden");const M=document.getElementById("btn-app-simulator"),N=document.getElementById("nav-simulator"),F=document.getElementById("nav-simulator-att"),T=document.getElementById("nav-dispatch-sim"),L=document.getElementById("nav-attendance-sim");y?(M==null||M.classList.remove("hidden"),N==null||N.classList.remove("hidden"),F==null||F.classList.remove("hidden")):(M==null||M.classList.add("hidden"),N==null||N.classList.add("hidden"),F==null||F.classList.add("hidden")),h?T==null||T.classList.remove("hidden"):T==null||T.classList.add("hidden"),p?L==null||L.classList.remove("hidden"):L==null||L.classList.add("hidden");const B=document.getElementById("btn-app-info"),A=document.getElementById("nav-info");v?(B==null||B.classList.remove("hidden"),A==null||A.classList.remove("hidden")):(B==null||B.classList.add("hidden"),A==null||A.classList.add("hidden"));const H=document.getElementById("user-email-display");H&&(H.textContent=X.name||Zn(X.email));const G=document.getElementById("sim-user-email-display");G&&(G.textContent=X.name||Zn(X.email));const{surveyId:U,responseId:V,surveyData:R}=ws();if(U){await ga(U,V,R);return}const J=window.location.hash;if(J&&J!=="#app-menu-view"&&J!=="#auth-view"){const j=["app-view","attendance-view","dashboard-view","position-simulator-view","info-view","training-view"];let se=!1;for(const ae of j)if(J.startsWith("#"+ae)){const fe=J.length>ae.length+1?J.substring(ae.length+2):null;ae==="app-view"?(re("app-view",fe),Ia?fe==="users"?Ka():fe==="master"?(m=document.getElementById("nav-master"))==null||m.click():(g=document.getElementById("nav-dispatch"))==null||g.click():Mr().then(()=>{var he,Re;fe==="users"?Ka():fe==="master"?(he=document.getElementById("nav-master"))==null||he.click():(Re=document.getElementById("nav-dispatch"))==null||Re.click()}).catch(he=>{console.error("App init error:",he),yt()})):ae==="attendance-view"?(re("attendance-view"),gr().catch(he=>{console.error("Attendance init error:",he),yt()})):ae==="dashboard-view"?(re("dashboard-view"),hr().catch(he=>{console.error("Dashboard init error:",he),yt()})):ae==="position-simulator-view"?(re("position-simulator-view"),hs()):ae==="info-view"?(re("info-view"),ys({supabaseClient:C,currentUser:X,currentUserRole:Qe}).catch(he=>{console.error("Info init error:",he),yt()})):ae==="training-view"&&(re("training-view"),Ps()),se=!0;break}se||re("app-menu-view")}else re("app-menu-view")}catch(b){console.error("Auth state handling error:",b),yt()}finally{Y()}}else{X=null,yt();const{surveyId:b,responseId:h,surveyData:f}=ws();if(b){await ga(b,h,f);return}const p=document.getElementById("password-update-view");(!p||p.classList.contains("hidden"))&&re("auth-view")}};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{n().catch(console.error)}):setTimeout(()=>{n().catch(console.error)},0)});async function bu(e){if(e&&e.preventDefault&&e.preventDefault(),!!confirm(`ブラウザに保存されているログイン情報（キャッシュ）をクリアして、ページを再読み込みしますか？
（動作がおかしい・ログインできない場合にお試しください）`)){K("キャッシュクリア中...");try{await C.auth.signOut().catch(()=>{});const t=[];for(let n=0;n<localStorage.length;n++){const a=localStorage.key(n);a&&a.startsWith("sb-")&&t.push(a)}t.forEach(n=>localStorage.removeItem(n)),alert("キャッシュをクリアしました。ページを再読み込みします。"),location.reload()}catch{yt()}}}let dr=!1;async function Uo(e){var r,o;if(e&&e.preventDefault&&e.preventDefault(),dr)return;const t=((r=document.getElementById("email-address"))==null?void 0:r.value)||"",n=Ys(t),a=((o=document.getElementById("password"))==null?void 0:o.value)||"",s=document.getElementById("auth-message");if(s&&s.classList.add("hidden"),!(!n||!a)){dr=!0,K("ログイン認証中...");try{const{error:i}=await C.auth.signInWithPassword({email:n,password:a});i&&(s?(s.textContent="ログイン失敗: "+i.message,s.classList.remove("hidden"),s.classList.add("text-red-500")):alert("ログイン失敗: "+i.message))}catch(i){console.error("Login Error:",i);const d=i.message+`
`+JSON.stringify(i,Object.getOwnPropertyNames(i));s?(s.textContent="通信エラー詳細: "+d,s.classList.remove("hidden"),s.classList.add("text-red-500")):alert(`通信エラー詳細:
`+d)}finally{Y(),dr=!1}}}async function Wi(){re("app-view","users"),await Ka()}function ro(){const e=document.getElementById("change-password-modal");e&&(document.body.appendChild(e),e.classList.remove("hidden"),e.style.zIndex="9999")}let lr=!1;async function hu(e){var i,d,l,u;if(e&&e.preventDefault&&e.preventDefault(),lr)return;const t=((i=document.getElementById("signup-parent-name"))==null?void 0:i.value)||"",n=((d=document.getElementById("signup-player-name"))==null?void 0:d.value)||"",a=((l=document.getElementById("signup-email"))==null?void 0:l.value)||"";let s=((u=document.getElementById("signup-password"))==null?void 0:u.value)||"";const r=document.getElementById("signup-message");r&&r.classList.add("hidden");const o=document.getElementById("signup-password")!==null;if(o||(s=Math.random().toString(36).slice(-10)+"A1!"),!t||!n||!a||o&&s.length<6){r&&(r.textContent=o?"すべての項目を正しく入力してください(パスワードは6文字以上)":"すべての項目を正しく入力してください"),r&&r.classList.remove("hidden","text-green-600"),r&&r.classList.add("text-red-500");return}lr=!0,K("利用申請を送信中...");try{const{data:c,error:m}=await C.auth.signUp({email:a,password:s});if(m){r&&(r.textContent="登録エラー: "+m.message),r&&r.classList.remove("hidden","text-green-600"),r&&r.classList.add("text-red-500");return}const{error:g}=await C.from("signup_requests").insert([{parent_name:t,player_name:n,email:a,status:"pending"}]);await C.auth.signOut(),g?(r&&(r.textContent="申請失敗: "+g.message),r&&r.classList.remove("hidden","text-green-600"),r&&r.classList.add("text-red-500")):(r&&(r.textContent=o?"アカウントが作成され、利用申請が送信されました。管理者の承認をお待ちください。":"利用申請が送信されました。管理者の承認後、「パスワードを忘れた場合」からパスワードを再設定してログインしてください。"),r&&r.classList.remove("text-red-500"),r&&r.classList.add("text-green-600"),r&&r.classList.remove("hidden"),document.getElementById("signup-parent-name")&&(document.getElementById("signup-parent-name").value=""),document.getElementById("signup-player-name")&&(document.getElementById("signup-player-name").value=""),document.getElementById("signup-email")&&(document.getElementById("signup-email").value=""),document.getElementById("signup-password")&&(document.getElementById("signup-password").value=""))}catch(c){yt(),console.error("Signup Error:",c),r&&(r.textContent="登録処理中にエラーが発生しました。",r.classList.remove("hidden","text-green-600"),r.classList.add("text-red-500"))}finally{Y(),lr=!1}}async function yu(e){var a;e&&e.preventDefault&&e.preventDefault();const t=((a=document.getElementById("reset-email"))==null?void 0:a.value)||"",n=document.getElementById("reset-message");if(n&&n.classList.add("hidden"),!!t){K("パスワード再設定メール送信中...");try{const{error:s}=await C.auth.resetPasswordForEmail(t,{redirectTo:window.location.origin});s?n?(n.textContent="送信失敗: "+s.message,n.classList.remove("hidden","text-green-600"),n.classList.add("text-red-500")):alert("送信失敗: "+s.message):n?(n.textContent="パスワード再設定メールを送信しました。",n.classList.remove("text-red-500"),n.classList.add("text-green-600"),n.classList.remove("hidden")):alert("パスワード再設定メールを送信しました。")}catch(s){console.error("Password reset error:",s)}finally{Y()}}}async function xu(e){var a;e&&e.preventDefault&&e.preventDefault();const t=((a=document.getElementById("new-password"))==null?void 0:a.value)||"",n=document.getElementById("update-password-message");if(n&&n.classList.add("hidden"),!t||t.length<6){n?(n.textContent="6文字以上のパスワードを入力してください",n.classList.remove("hidden","text-green-600"),n.classList.add("text-red-500")):alert("6文字以上のパスワードを入力してください");return}K("パスワード更新中...");try{const{error:s}=await C.auth.updateUser({password:t});s?n?(n.textContent="更新失敗: "+s.message,n.classList.remove("hidden","text-green-600"),n.classList.add("text-red-500")):alert("更新失敗: "+s.message):(alert("パスワードが更新されました。再度ログインしてください。"),re("auth-view"))}catch(s){console.error("Password update error:",s)}finally{Y()}}async function vu(e){var n;e&&e.preventDefault&&e.preventDefault();const t=((n=document.getElementById("change-new-password"))==null?void 0:n.value)||"";if(!t||t.length<6)return alert("6文字以上のパスワードを入力してください");K("パスワード変更中...");try{const{error:a}=await C.auth.updateUser({password:t});if(a)alert("更新失敗: "+a.message);else{alert("パスワードが変更されました。");const s=document.getElementById("change-password-modal");s&&s.classList.add("hidden");const r=document.getElementById("change-new-password");r&&(r.value="")}}catch(a){console.error("Password change error:",a)}finally{Y()}}async function Ra(e){e&&e.preventDefault&&e.preventDefault(),X&&await me("LOGOUT","ログアウトしました"),K("ログアウト処理中...");try{await C.auth.signOut().catch(()=>{})}finally{Y(),Ia=!1,history.pushState(null,"",window.location.pathname)}}function Es(e){const t=document.getElementById("nav-dispatch"),n=document.getElementById("nav-master"),a=document.getElementById("nav-users");e==="users"?(t==null||t.classList.add("hidden"),n==null||n.classList.add("hidden"),a==null||a.classList.add("hidden")):(a==null||a.classList.add("hidden"),Qe==="admin"?(t==null||t.classList.remove("hidden"),n==null||n.classList.remove("hidden")):Qe==="leader"?(t==null||t.classList.remove("hidden"),n==null||n.classList.add("hidden")):(t==null||t.classList.add("hidden"),n==null||n.classList.add("hidden")))}let $e=[],Se=[],$t=[],Ga=new Set;async function Mr(){var e,t,n;Ia=!0,Es("dispatch"),at==null||at.addEventListener("click",async()=>{var a,s;ra==null||ra.classList.remove("hidden"),oa==null||oa.classList.add("hidden"),(a=document.getElementById("view-users"))==null||a.classList.add("hidden"),Es("dispatch"),at==null||at.classList.add("text-blue-300"),at==null||at.classList.remove("text-gray-400"),st==null||st.classList.remove("text-blue-300"),st==null||st.classList.add("text-gray-400"),(s=document.getElementById("nav-users"))==null||s.classList.remove("text-blue-300"),Fs("app-view","dispatch"),await Vo()}),st==null||st.addEventListener("click",async()=>{var a,s;oa==null||oa.classList.remove("hidden"),ra==null||ra.classList.add("hidden"),(a=document.getElementById("view-users"))==null||a.classList.add("hidden"),Es("master"),st==null||st.classList.add("text-blue-300"),st==null||st.classList.remove("text-gray-400"),at==null||at.classList.remove("text-blue-300"),at==null||at.classList.add("text-gray-400"),(s=document.getElementById("nav-users"))==null||s.classList.remove("text-blue-300"),Fs("app-view","master"),await Iu(),Qa()}),(e=document.getElementById("btn-goto-master"))==null||e.addEventListener("click",()=>{st==null||st.click()}),(t=document.getElementById("btn-back-to-dispatch"))==null||t.addEventListener("click",()=>{at==null||at.click()});try{await oe.initMasterData(),$e.length===0&&Se.length===0&&(await oe.bulkAddFamilies(_u),await oe.bulkAddCars($u),await oe.syncMaster(),await oe.initMasterData()),await Vo(),ku(),Ju(),(n=document.getElementById("btn-load-logs"))==null||n.addEventListener("click",Qa)}catch(a){console.error(a),Tt("データの読み込みに失敗しました。","error")}}async function Ka(){Qe==="admin"&&(document.getElementById("view-users").classList.remove("hidden"),document.getElementById("view-master").classList.add("hidden"),document.getElementById("view-dispatch").classList.add("hidden"),Es("users"),document.getElementById("nav-users").classList.add("text-blue-300"),document.getElementById("nav-users").classList.remove("text-gray-400"),document.getElementById("nav-dispatch").classList.remove("text-blue-300"),document.getElementById("nav-master").classList.remove("text-blue-300"),Fs("app-view","users"),await ye())}async function ye(){K("メンバー・マスタ情報読み込み中...");try{const{data:e}=await C.from("app_users").select("*").order("created_at",{ascending:!1});let t=[],n=[],a=[],s=[],r=[];try{const{data:p}=await C.from("groups").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});p&&(t=p);const{data:y}=await C.from("user_groups").select("*");y&&(n=y);const{data:v}=await C.from("event_categories").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});v&&(a=v);const{data:_}=await C.from("user_attributes").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});_&&(s=_);try{const{data:S}=await C.from("event_locations").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});S&&(r=S)}catch(S){console.warn("event_locations table not created yet:",S)}const{data:k}=await C.from("master_data").select("*").eq("key","ATTENDANCE_DELEGATIONS").single();k&&k.data?window.adminDelegations=k.data:window.adminDelegations={}}catch(p){console.error("Groups DB Error:",p)}const o=localStorage.getItem("admin_users_sort")||"created_desc",i=document.getElementById("admin-users-sort");if(i&&(i.value=o),e&&e.length>0){const p=new Map(t.map(_=>[_.id,_.name])),y=new Map(s.map(_=>[_.id,_.name])),v=new Map(n.map(_=>[_.user_email,_.group_id]));if(o==="manual"){let _=[];try{const k=localStorage.getItem("admin_users_manual_order");k&&(_=JSON.parse(k))}catch(k){console.error("Failed to parse manual user order:",k)}e.sort((k,S)=>{let I=_.indexOf(k.email),w=_.indexOf(S.email);return I===-1&&(I=999999),w===-1&&(w=999999),I!==w?I-w:new Date(S.created_at||0)-new Date(k.created_at||0)})}else if(o==="created_desc")e.sort((_,k)=>new Date(k.created_at||0)-new Date(_.created_at||0));else if(o==="created_asc")e.sort((_,k)=>new Date(_.created_at||0)-new Date(k.created_at||0));else if(o==="name_asc")e.sort((_,k)=>(_.name||"").localeCompare(k.name||"","ja"));else if(o==="name_desc")e.sort((_,k)=>(k.name||"").localeCompare(_.name||"","ja"));else if(o==="email_asc")e.sort((_,k)=>(_.email||"").localeCompare(k.email||"","en"));else if(o==="email_desc")e.sort((_,k)=>(k.email||"").localeCompare(_.email||"","en"));else if(o==="role_desc"){const _={admin:3,leader:2,user:1};e.sort((k,S)=>{const I=_[k.role]||0,w=_[S.role]||0;return I!==w?w-I:new Date(S.created_at||0)-new Date(k.created_at||0)})}else o==="group_asc"?e.sort((_,k)=>{const S=p.get(v.get(_.email))||"",I=p.get(v.get(k.email))||"";return!S&&I?1:S&&!I?-1:S.localeCompare(I,"ja")}):o==="attribute_asc"&&e.sort((_,k)=>{const S=y.get(_.attribute_id)||"",I=y.get(k.attribute_id)||"";return!S&&I?1:S&&!I?-1:S.localeCompare(I,"ja")})}const d=document.getElementById("allowed-users-list");let l=`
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
        `;const g=(e||[]).map((p,y)=>{var E;const v=p.email.endsWith("@local.dummy"),_=((E=n.find($=>$.user_email===p.email))==null?void 0:E.group_id)||"",k=t.map($=>`<option value="${$.id}" ${_===$.id?"selected":""}>${$.name}</option>`).join(""),S=`
                <select id="edit-group-${y}" class="border p-1 rounded text-sm w-36 font-semibold text-gray-700 bg-white">
                    <option value="">選択なし</option>
                    ${k}
                </select>
            `,I=(e||[]).filter($=>$.email!==p.email).map($=>`
                <label class="inline-flex items-center text-xs mr-3 mb-1 w-32 truncate" title="${$.email}">
                    <input type="checkbox" name="edit-delegation-${y}" value="${$.email}" ${window.adminDelegations[p.email]&&window.adminDelegations[p.email].includes($.email)?"checked":""} class="mr-1 rounded text-blue-600">
                    <span class="truncate">${$.name||$.email}</span>
                </label>
            `).join(""),x=o==="manual"?`
                <div class="user-drag-handle cursor-grab select-none text-gray-400 hover:text-gray-600 px-2 flex items-center justify-center text-xl font-bold border-r border-gray-100 mr-2" title="ドラッグして並べ替え">
                    ⋮⋮
                </div>
            `:"";return`
            <div class="user-admin-card flex items-stretch p-3 bg-white border rounded shadow-sm mb-2 hover:bg-gray-50 transition" data-email="${p.email}" data-index="${y}" data-old-role="${p.role}">
                ${x}
                <div class="flex-grow flex flex-col">
                    <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-gray-100 pb-2 mb-2">
                        <div class="flex-grow flex flex-col md:flex-row md:items-center gap-2">
                        <input type="text" id="edit-name-${y}" value="${p.name||""}" placeholder="氏名" class="border p-1 rounded text-sm w-32 font-bold">
                        <input type="text" id="edit-email-${y}" value="${Zn(p.email)}" class="border p-1 rounded text-sm w-48 font-bold" ${p.email===X.email||v?"disabled":""}>
                        <select id="edit-attribute-${y}" class="border p-1 rounded text-sm w-28">
                            <option value="">属性なし</option>
                            ${s.map($=>`<option value="${$.id}" ${p.attribute_id===$.id?"selected":""}>${$.name}</option>`).join("")}
                        </select>
                        <select id="edit-role-${y}" class="border p-1 rounded text-sm" ${p.email===X.email?"disabled":""}>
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
                        ${v?"":`<button onclick="adminChangeUserPassword('${p.email}')" class="text-xs bg-yellow-500 hover:bg-yellow-600 text-white px-2 py-1 rounded shadow">パスワード変更</button>`}
                        ${p.email!==X.email?`<button onclick="deleteAdminUser('${p.email}')" class="text-xs bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded shadow">削除</button>`:""}
                    </div>
                </div>
                    <div class="flex flex-col md:flex-row md:items-start justify-between gap-2">
                        <div class="flex-grow">
                            <div class="text-xs font-bold text-gray-500 mb-1">所属グループ:</div>
                            <div id="group-container-${y}">${S}</div>
                        </div>
                        <div class="flex-grow mt-2 md:mt-0 border-t md:border-t-0 md:border-l border-gray-200 pt-2 md:pt-0 md:pl-4">
                            <div class="text-xs font-bold text-gray-500 mb-1">代行権限 (他メンバーの出欠を代理で入力できる権限):</div>
                            <details class="text-xs border p-2 bg-gray-50 rounded shadow-inner">
                                <summary class="cursor-pointer text-gray-700 font-bold">代行入力できるメンバーを選択 (複数可)</summary>
                                <div class="flex flex-wrap mt-2 max-h-32 overflow-y-auto border-t border-gray-200 pt-2">${I||'<span class="text-gray-400">他のメンバーがいません</span>'}</div>
                            </details>
                        </div>
                    </div>
                </div>
            </div>
            `}).join("");d.innerHTML=g,Eu(),d.querySelectorAll(".edit-manage-info-chk").forEach(p=>{p.addEventListener("change",y=>{if(y.target.checked){const v=y.target.getAttribute("data-index"),_=document.getElementById(`edit-use-info-${v}`);_&&(_.checked=!0)}})});const b=document.getElementById("admin-master-list");b&&(b.innerHTML=l+u+c+m,ms("admin-attribute-list","user_attributes",ye),ms("admin-category-list","event_categories",ye),ms("admin-group-list","groups",ye),ms("admin-location-list","event_locations",ye));const{data:h}=await C.from("signup_requests").select("*").eq("status","pending").order("created_at",{ascending:!1}),f=document.getElementById("signup-requests-list");!h||h.length===0?f.innerHTML='<p class="text-gray-500 text-sm">現在、承認待ちの申請はありません。</p>':f.innerHTML=h.map(p=>`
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
            `).join("")}finally{Y()}}async function wu(){const e=document.querySelectorAll(".user-admin-card");if(e.length!==0&&confirm("全メンバーの設定を一括保存しますか？")){K("全メンバー設定を保存中...");try{const t=[],n=[],a=[];e.forEach(d=>{const l=d.getAttribute("data-email"),u=d.getAttribute("data-index"),c=d.getAttribute("data-old-role"),m=document.getElementById(`edit-email-${u}`),g=document.getElementById(`edit-name-${u}`),b=document.getElementById(`edit-attribute-${u}`),h=document.getElementById(`edit-role-${u}`),f=document.getElementById(`edit-use-dispatch-${u}`),p=document.getElementById(`edit-use-dashboard-${u}`),y=document.getElementById(`edit-use-attendance-${u}`),v=document.getElementById(`edit-use-simulator-${u}`),_=document.getElementById(`edit-use-info-${u}`),k=document.getElementById(`edit-manage-info-${u}`),S=m.disabled?l:Ys(m.value.trim()),I=g.value.trim(),w=b&&b.value||null,x=h.disabled?c:h.value,E=f?f.checked:!0,$=p?p.checked:!0,D=y?y.checked:!0,O=v?v.checked:!0,M=_?_.checked:!0,N=k?k.checked:x==="admin"||x==="leader"&&!0;if(!S)throw new Error("メールアドレスが空のレコードがあります。");a.push(l);const F={email:S,name:I,attribute_id:w,role:x,can_use_dispatch:E,can_use_dashboard:$,can_use_attendance:D,can_use_simulator:O,can_use_info:M,can_edit_info:N};t.push({oldEmail:l,updatePayload:F});const T=document.getElementById(`edit-group-${u}`),L=T?T.value:"";L&&n.push({user_email:S,group_id:L});const B=document.querySelectorAll(`input[name="edit-delegation-${u}"]:checked`),A=Array.from(B).map(H=>H.value);l!==S&&window.adminDelegations[l]&&delete window.adminDelegations[l],window.adminDelegations[S]=A});const s=t.map(async d=>{let l=await C.from("app_users").update(d.updatePayload).eq("email",d.oldEmail);if(l.error&&l.error.message&&l.error.message.includes("can_edit_info")){const u={...d.updatePayload};delete u.can_edit_info,l=await C.from("app_users").update(u).eq("email",d.oldEmail)}return l}),r=await Promise.all(s);for(const d of r)if(d.error)throw d.error;const{error:o}=await C.from("user_groups").delete().in("user_email",a);if(o)throw o;if(n.length>0){const{error:d}=await C.from("user_groups").insert(n);if(d)throw d}const{error:i}=await C.from("master_data").upsert({key:"ATTENDANCE_DELEGATIONS",data:window.adminDelegations});if(i)throw i;await me("UPDATE_USERS_ALL","全メンバーの設定を一括更新しました"),alert("全メンバーの設定を一括保存しました"),await ye()}catch(t){console.error(t),alert("保存中にエラーが発生しました: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Y()}}}window.forceResetPassword=async function(e){if(confirm(`${e} 宛にパスワード再設定メールを送信し、強制的にパスワードをリセットさせますか？`)){K("パスワード再設定メール送信中...");try{const{error:t}=await C.auth.resetPasswordForEmail(e,{redirectTo:window.location.origin});alert(t?"送信失敗: "+t.message:"パスワード再設定メールを送信しました。")}catch(t){console.error(t)}finally{Y()}}};window.adminChangeUserPassword=async function(e){const t=Zn(e),n=prompt(`「${t}」の新しいパスワードを入力してください（6文字以上）：`);if(n===null)return;const a=n.trim();if(a.length<6)return alert("パスワードは6文字以上で設定してください。");K("パスワード変更中...");try{const{error:s}=await C.rpc("admin_update_user_password",{user_email:e,new_password:a});if(s)throw new Error(s.message);await me("ADMIN_CHANGE_PASSWORD",`ユーザー「${e}」のパスワードを変更しました`),alert(`「${t}」のパスワードを正常に変更しました。`)}catch(s){console.error(s),alert(`パスワード変更エラー:
`+s.message+`

※この機能を使用するには、あらかじめSupabaseのSQLエディタで専用のデータベース関数（admin_update_user_password）を設定する必要があります。詳細はマニュアルまたはエージェントのメッセージを参照してください。`)}finally{Y()}};window.adminAddUser=async function(){var r,o,i,d;const e=((r=document.getElementById("admin-add-email"))==null?void 0:r.value.trim())||"",t=Ys(e),n=((o=document.getElementById("admin-add-name"))==null?void 0:o.value.trim())||"",a=((i=document.getElementById("admin-add-password"))==null?void 0:i.value.trim())||"",s=((d=document.getElementById("admin-add-role"))==null?void 0:d.value)||"user";if(!e||!n||!a)return alert("ユーザーID（またはメールアドレス）、氏名、仮パスワードは必須入力項目です。");if(a.length<6)return alert("仮パスワードは6文字以上で設定してください。");K("アカウント払い出し中...");try{const l=window.supabase.createClient($a,Os,{auth:{persistSession:!1,autoRefreshToken:!1}}),{data:u,error:c}=await l.auth.signUp({email:t,password:a});if(c)throw new Error(`Authアカウント作成失敗: ${c.message}`);const{error:m}=await C.from("app_users").insert([{email:t,name:n,role:s}]);if(m)throw new Error(`データベース登録失敗: ${m.message}`);await me("ADD_USER_COMPLETED",`アカウント「${t}」を仮パスワード付きで払い出しました`),document.getElementById("admin-add-email").value="",document.getElementById("admin-add-name").value="",document.getElementById("admin-add-password").value="",alert(`アカウントの払い出しが完了しました！

【ユーザー通知内容】
ログインID: ${Zn(t)}
仮パスワード: ${a}

上記情報をLINE等の別手段でユーザーに通知してください。`),await ye()}catch(l){console.error(l),alert(`アカウント払い出しエラー:
`+l.message)}finally{Y()}};window.adminAddDummyUser=async function(){const e=prompt(`追加する代行専用メンバーの「氏名」を入力してください。
（※ログインはできず、他のメンバーからの代行入力専用アカウントとなります）`);if(!e||e.trim()==="")return;const t=`dummy_${Date.now()}@local.dummy`;K("代行専用メンバー追加処理中...");try{await C.from("app_users").insert([{email:t,name:e.trim(),role:"user"}]),await me("ADD_DUMMY_USER",`代行専用メンバー「${e.trim()}」を追加しました`),await ye()}catch(n){console.error(n),alert("追加エラー: "+(n.message==="Load failed"||n.message==="Failed to fetch"?"通信に失敗しました。":n.message))}finally{Y()}};window.deleteAdminUser=async function(e){if(confirm(`${e} のアクセス許可を取り消しますか？`)){K("ユーザー削除処理中...");try{await C.from("app_users").delete().eq("email",e),await me("DELETE_USER",`ユーザー「${e}」を削除しました`),await ye()}catch(t){console.error(t),alert("削除エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Y()}}};window.saveNewCategoryAdmin=async function(){var n;const e=document.getElementById("admin-new-category-name").value.trim(),t=((n=document.getElementById("admin-new-category-color"))==null?void 0:n.value)||"#bfdbfe";if(!e)return alert("カテゴリ名を入力してください");K("カテゴリ追加中...");try{const{error:a}=await C.from("event_categories").insert([{name:e,color:t}]);if(a)throw a;await ye()}catch(a){alert("追加エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{Y()}};window.deleteCategoryAdmin=async function(e){if(confirm(`このカテゴリを削除しますか？
※既存のイベントに設定されているカテゴリ名には影響しませんが、新規作成・編集時に選択できなくなります。`)){K("カテゴリ削除中...");try{const{error:t}=await C.from("event_categories").delete().eq("id",e);if(t)throw t;await ye()}catch(t){alert("削除エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Y()}}};window.renameCategoryAdmin=async function(e,t){const n=prompt("新しいカテゴリ名を入力してください:",t);if(!(!n||n.trim()===""||n===t)){K("カテゴリ名称変更中...");try{const{error:a}=await C.from("event_categories").update({name:n.trim()}).eq("id",e);if(a)throw a;await ye()}catch(a){alert("変更エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{Y()}}};window.updateCategoryColorAdmin=async function(e,t){K("カテゴリ色変更中...");try{const{error:n}=await C.from("event_categories").update({color:t}).eq("id",e);if(n)throw n;await ye()}catch(n){alert("変更エラー: "+(n.message==="Load failed"||n.message==="Failed to fetch"?"通信に失敗しました。":n.message))}finally{Y()}};window.updateGroupColorAdmin=async function(e,t){K("グループ色変更中...");try{const{error:n}=await C.from("groups").update({color:t}).eq("id",e);if(n)throw n;await ye()}catch(n){alert("色変更エラー: "+(n.message==="Load failed"||n.message==="Failed to fetch"?"通信に失敗しました。":n.message))}finally{Y()}};window.saveNewGroupAdmin=async function(){var n;const e=document.getElementById("admin-new-group-name").value.trim(),t=((n=document.getElementById("admin-new-group-color"))==null?void 0:n.value)||"#d1fae5";if(!e)return alert("グループ名を入力してください");K("グループ追加中...");try{const{error:a}=await C.from("groups").insert([{name:e,color:t}]);if(a)throw a;await ye()}catch(a){alert("追加エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{Y()}};window.deleteGroupAdmin=async function(e){if(confirm(`このグループを削除しますか？
※関連する出欠データやメンバー設定にも影響が出る可能性があります。`)){K("グループ削除中...");try{const{error:t}=await C.from("groups").delete().eq("id",e);if(t)throw t;await ye()}catch(t){alert("削除エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Y()}}};window.renameGroupAdmin=async function(e,t){const n=prompt("新しいグループ名を入力してください:",t);if(!(!n||n.trim()===""||n===t)){K("グループ名称変更中...");try{const{error:a}=await C.from("groups").update({name:n.trim()}).eq("id",e);if(a)throw a;await ye()}catch(a){alert("変更エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{Y()}}};window.saveNewLocationAdmin=async function(){const e=document.getElementById("admin-new-location-name").value.trim(),t=document.getElementById("admin-new-location-url").value.trim();if(!e)return alert("場所名を入力してください");K("場所追加中...");try{const{error:n}=await C.from("event_locations").insert([{name:e,url:t||null}]);if(n)throw n;await ye()}catch(n){alert("追加エラー: "+(n.message==="Load failed"||n.message==="Failed to fetch"?"通信に失敗しました。":n.message))}finally{Y()}};window.deleteLocationAdmin=async function(e){if(confirm(`この場所をマスタから削除しますか？
※既存の予定データ内の場所テキスト自体は削除されません。`)){K("場所削除中...");try{const{error:t}=await C.from("event_locations").delete().eq("id",e);if(t)throw t;await ye()}catch(t){alert("削除エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Y()}}};window.renameLocationAdmin=async function(e){K("場所データ読み込み中...");try{const{data:t,error:n}=await C.from("event_locations").select("*").eq("id",e).single();if(n)throw n;const a=document.getElementById("admin-edit-location-modal");a&&a.remove();const s=t.name||"",r=t.url||"",o=`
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
        `;document.body.insertAdjacentHTML("beforeend",o)}catch(t){alert("読み込みエラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Y()}};window.saveLocationEditAdmin=async function(e){const t=document.getElementById("edit-location-name").value.trim(),n=document.getElementById("edit-location-url").value.trim();if(t==="")return alert("場所の名前は必須項目です。");K("場所マスタ更新中...");try{const{error:a}=await C.from("event_locations").update({name:t,url:n||null}).eq("id",e);if(a)throw a;const s=document.getElementById("admin-edit-location-modal");s&&s.remove(),await ye()}catch(a){alert("更新エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{Y()}};function ms(e,t,n){const a=document.getElementById(e);if(!a)return;let s=null;Array.from(a.children).forEach(r=>{r.setAttribute("draggable","true"),r.classList.add("cursor-move","select-none"),r.addEventListener("dragstart",o=>{s=r,o.dataTransfer.effectAllowed="move",r.classList.add("opacity-50")}),r.addEventListener("dragover",o=>{o.preventDefault(),o.dataTransfer.dropEffect="move";const i=o.target.closest('[draggable="true"]');if(i&&i!==s&&i.parentNode===a){const d=i.getBoundingClientRect(),l=(o.clientY-d.top)/(d.bottom-d.top)>.5;a.insertBefore(s,l?i.nextSibling:i)}}),r.addEventListener("dragend",async()=>{r.classList.remove("opacity-50"),s=null;const i=Array.from(a.children).map((d,l)=>{const u=d.dataset.id;return C.from(t).update({sort_order:l}).eq("id",u)});K("順序を保存中...");try{await Promise.all(i),n&&await n()}catch(d){console.error("Sort order save error:",d),alert("順序の保存に失敗しました。")}finally{Y()}})})}function Eu(){const e=document.getElementById("allowed-users-list");if(!e)return;if((localStorage.getItem("admin_users_sort")||"created_desc")!=="manual"){Array.from(e.children).forEach(a=>{a.removeAttribute("draggable"),a.classList.remove("cursor-move","select-none");const s=a.querySelector(".user-drag-handle");s&&(s.style.display="none")});return}let n=null;Array.from(e.children).forEach(a=>{const s=a.querySelector(".user-drag-handle");s?(s.style.display="flex",s.addEventListener("mousedown",()=>{a.setAttribute("draggable","true")}),s.addEventListener("mouseup",()=>{a.removeAttribute("draggable")})):a.setAttribute("draggable","true"),a.addEventListener("dragstart",r=>{if(a.getAttribute("draggable")!=="true"){r.preventDefault();return}n=a,r.dataTransfer.effectAllowed="move",a.classList.add("opacity-50")}),a.addEventListener("dragover",r=>{r.preventDefault(),r.dataTransfer.dropEffect="move";const o=r.target.closest(".user-admin-card");if(o&&o!==n&&o.parentNode===e){const i=o.getBoundingClientRect(),d=(r.clientY-i.top)/(i.bottom-i.top)>.5;e.insertBefore(n,d?o.nextSibling:o)}}),a.addEventListener("dragend",()=>{a.classList.remove("opacity-50"),a.removeAttribute("draggable"),n=null;const o=Array.from(e.children).map(i=>i.getAttribute("data-email")).filter(Boolean);localStorage.setItem("admin_users_manual_order",JSON.stringify(o))})})}window.saveNewUserAttributeAdmin=async function(){const e=document.getElementById("admin-new-attribute-name").value.trim();if(!e)return alert("属性名を入力してください");K("属性追加中...");try{const{error:t}=await C.from("user_attributes").insert([{name:e}]);if(t)throw t;await ye()}catch(t){alert("追加エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Y()}};window.deleteUserAttributeAdmin=async function(e){if(confirm(`この属性を削除しますか？
※ユーザーに設定されている属性は解除されます。`)){K("属性削除中...");try{const{error:t}=await C.from("user_attributes").delete().eq("id",e);if(t)throw t;await ye()}catch(t){alert("削除エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Y()}}};window.renameUserAttributeAdmin=async function(e,t){const n=prompt("新しい属性名を入力してください:",t);if(!(!n||n.trim()===""||n===t)){K("属性名称変更中...");try{const{error:a}=await C.from("user_attributes").update({name:n.trim()}).eq("id",e);if(a)throw a;await ye()}catch(a){alert("変更エラー: "+(a.message==="Load failed"||a.message==="Failed to fetch"?"通信に失敗しました。":a.message))}finally{Y()}}};window.approveRequest=async function(e,t){K("申請承認中...");try{const{data:n}=await C.from("signup_requests").select("parent_name, player_name").eq("id",e).single(),a=n?`${n.parent_name} (${n.player_name})`:"";await C.from("app_users").insert([{email:t,role:"user",name:a}]),await C.from("signup_requests").update({status:"approved"}).eq("id",e);try{const{error:s}=await C.auth.resetPasswordForEmail(t,{redirectTo:window.location.origin});s&&(console.warn("Auto password reset email failed (rate limit):",s.message),alert(`メンバー承認は完了しました！

※ただし、Supabaseのメール送信制限（レートリミット等）により、パスワード設定案内メールの自動送信に失敗しました（エラー: `+s.message+`）。

お手数ですが、ログイン画面の『パスワードを忘れた場合』からユーザー自身で再設定を行っていただくよう案内するか、時間をおいてメンバーリストの『PWリセット送信』から再送信してください。`))}catch(s){console.error("Auto password reset email exception:",s)}await ye()}catch(n){console.error(n),alert("承認エラー: "+(n.message==="Load failed"||n.message==="Failed to fetch"?"通信に失敗しました。":n.message))}finally{Y()}};window.rejectRequest=async function(e){if(confirm("この申請を拒否しますか？")){K("申請拒否中...");try{await C.from("signup_requests").update({status:"rejected"}).eq("id",e),await ye()}catch(t){console.error(t),alert("拒否エラー: "+(t.message==="Load failed"||t.message==="Failed to fetch"?"通信に失敗しました。":t.message))}finally{Y()}}};const oe={initMasterData:async()=>qe(async()=>{const{data:e,error:t}=await C.from("master_data").select("*");if(t)throw t;if($e=[],Se=[],e){const n=e.find(s=>s.key==="FAMILIES"),a=e.find(s=>s.key==="CARS");n&&($e=n.data||[]),a&&(Se=a.data||[])}},"マスターデータ初期化中..."),getAllFamilies:async()=>$e,getFamily:async e=>$e.find(t=>t.familyName===e),addFamily:e=>{$e.push(e)},updateFamily:e=>{const t=$e.findIndex(n=>n.familyName===e.familyName);t>-1&&($e[t]=e)},deleteFamily:e=>{$e=$e.filter(t=>t.familyName!==e)},bulkAddFamilies:e=>{$e=e},getAllCars:async()=>Se,getCar:async e=>Se.find(t=>t.id===e),addCar:e=>{Se.push(e)},updateCar:e=>{const t=Se.findIndex(n=>n.id===e.id);t>-1&&(Se[t]=e)},deleteCar:e=>{Se=Se.filter(t=>t.id!==e)},bulkAddCars:e=>{Se=e},syncMaster:async()=>qe(async()=>{const{error:e}=await C.from("master_data").upsert([{key:"FAMILIES",data:$e},{key:"CARS",data:Se}]);if(e)throw e;await me("UPDATE_MASTER","初期データ(または強制)のマスター保存を実行しました")},"マスターデータ同期中..."),saveState:async(e,t)=>qe(async()=>{const n=Date.now().toString(),{error:a}=await C.from("states").insert({id:n,name:t,created_at:Date.now(),state_data:e});if(a)throw a;return await me("SAVE_DISPATCH",`配車データ「${t}」を保存しました`),!0},"配車状態を保存中..."),getAllSavedStates:async()=>qe(async()=>{const{data:e,error:t}=await C.from("states").select("*").order("created_at",{ascending:!1});if(t)throw t;return e.map(n=>({id:n.id,name:n.name,timestamp:n.created_at,state:n.state_data}))},"配車状態一覧を取得中..."),getState:async e=>qe(async()=>{const{data:t,error:n}=await C.from("states").select("*").eq("id",e).single();if(n)throw n;return t?{id:t.id,name:t.name,timestamp:t.created_at,state:t.state_data}:null},"配車状態を取得中..."),deleteState:async e=>qe(async()=>{const{error:t}=await C.from("states").delete().eq("id",e);if(t)throw t;return await me("DELETE_DISPATCH",`配車データ(ID:${e})を削除しました`),!0},"配車状態を削除中..."),saveParking:async(e,t)=>qe(async()=>{const n="p"+Date.now()+Math.floor(Math.random()*1e3),{error:a}=await C.from("parkings").insert({id:n,name:t,created_at:Date.now(),parking_data:e});if(a)throw a;return await me("SAVE_PARKING",`駐車場データ「${t}」を保存しました`),!0},"駐車場データを保存中..."),getAllSavedParking:async()=>qe(async()=>{const{data:e,error:t}=await C.from("parkings").select("*").order("created_at",{ascending:!1});if(t)throw t;return e.map(n=>({id:n.id,name:n.name,timestamp:n.created_at,parking:n.parking_data}))},"駐車場データ一覧を取得中..."),getParking:async e=>qe(async()=>{const{data:t,error:n}=await C.from("parkings").select("*").eq("id",e).single();if(n)throw n;return t?{id:t.id,name:t.name,timestamp:t.created_at,parking:t.parking_data}:null},"駐車場データを取得中..."),updateParking:async e=>qe(async()=>{const{error:t}=await C.from("parkings").update({name:e.name,parking_data:e.parking}).eq("id",e.id);if(t)throw t;return!0},"駐車場データを更新中..."),deleteParking:async e=>qe(async()=>{const{error:t}=await C.from("parkings").delete().eq("id",e);if(t)throw t;return await me("DELETE_PARKING",`駐車場データ(ID:${e})を削除しました`),!0},"駐車場データを削除中..."),addParkingMaster:(e,t)=>{$t.push({id:"p"+Date.now()+Math.floor(Math.random()*1e3),name:t,timestamp:Date.now(),parking:e,isNew:!0})},updateParkingMaster:e=>{const t=$t.findIndex(n=>n.id===e.id);t>-1&&($t[t]=e,$t[t].isModified=!0)},deleteParkingMaster:e=>{const t=$t.find(n=>n.id===e);t&&!t.isNew&&Ga.add(e),$t=$t.filter(n=>n.id!==e)},syncAllMaster:async()=>qe(async()=>{const{error:e}=await C.from("master_data").upsert([{key:"FAMILIES",data:$e},{key:"CARS",data:Se}]);if(e)throw e;for(const t of Ga)await C.from("parkings").delete().eq("id",t);Ga.clear();for(const t of $t)if(t.isNew||t.isModified){const{error:n}=await C.from("parkings").upsert({id:t.id,name:t.name,created_at:t.timestamp,parking_data:t.parking});if(n)throw n;t.isNew=!1,t.isModified=!1}await me("UPDATE_MASTER","マスターデータ(家族・車・駐車場)を一括保存しました")},"マスターデータ一括同期中..."),clearDatabase:async()=>qe(async()=>{$e=[],Se=[],await C.from("master_data").delete().neq("key",""),await C.from("states").delete().neq("id",""),await C.from("parkings").delete().neq("id",""),await me("CLEAR_DB","データベースの全リセットを実行しました")},"データベース初期化中...")},_u=[{familyName:"山田家",order:1,members:[{id:"p1",name:"太郎",type:"選手",isFlagTarget:!0,data:{grade:"5年",school:"A小",other:"",memo:""}},{id:"p2",name:"山田父",type:"保護者",data:{memo:""}}]},{familyName:"佐藤家",order:2,members:[{id:"p3",name:"次郎",type:"選手",isFlagTarget:!0,data:{grade:"5年",school:"B小",other:"",memo:""}},{id:"p4",name:"佐藤母",type:"保護者",data:{memo:""}}]},{familyName:"スタッフ・個人",order:99,members:[{id:"p99",name:"監督",type:"その他",data:{memo:""}}]}],$u=[{id:"c1",name:"山田カー",familyName:"山田家",baseCapacity:6,order:1},{id:"c2",name:"佐藤カー",familyName:"佐藤家",baseCapacity:5,order:2}];let Nn=[],Hs=[],Ks=[],Mn=new Set,Rn=new Set,yn=new Map,Ln=new Set,Yt=new Set,Xt=new Map,Pe={groundName:"",designated:{name:"",limit:0,memo:""},other:{name:"",memo:""}},rt={date:"",name:"",timeline:"",notes:""},ue=[],ln={car:null,seat:null},cr=null,ur=null;const Rr=3,at=document.getElementById("nav-dispatch"),st=document.getElementById("nav-master"),ra=document.getElementById("view-dispatch"),oa=document.getElementById("view-master"),Nt=document.getElementById("participant-list"),Un=document.getElementById("car-list"),Gn=document.getElementById("exclusion-list"),mr=document.getElementById("results");document.getElementById("text-output");const Wt=document.getElementById("family-list"),un=document.getElementById("car-list-master"),_n=document.getElementById("parking-list-master");function Go(){const e=document.getElementById("results-section"),t=document.getElementById("main-content");t&&(t.style.display="grid",t.style.gap="1.5rem",window.innerWidth>=768?(t.style.gridTemplateColumns=`repeat(${Rr}, minmax(0, 1fr))`,e&&(e.style.gridColumn=`span ${Rr}`)):(t.style.gridTemplateColumns="repeat(1, minmax(0, 1fr))",e&&(e.style.gridColumn="auto")))}async function Vo(){Nn=await oe.getAllFamilies(),Hs=await oe.getAllCars(),Ks=Nn.flatMap(e=>e.members),zi(),Qs(),Xs(),os(),await oo(),await io()}async function Iu(){$t=await oe.getAllSavedParking()||[],Ga.clear(),Vn(),Sa(),er()}async function Qa(){const e=document.getElementById("btn-load-logs");if(e&&!document.getElementById("btn-download-logs-csv")){const s=document.createElement("button");s.id="btn-download-logs-csv",s.className="ml-2 bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm font-bold shadow",s.textContent="CSVダウンロード",s.onclick=Su,e.parentNode.insertBefore(s,e.nextSibling)}try{const s=new Date;s.setMonth(s.getMonth()-6),await C.from("action_logs").delete().lt("created_at",s.toISOString())}catch(s){console.error("Log rotation error:",s)}e&&(e.textContent="読込中...");const{data:t,error:n}=await C.from("action_logs").select("*").order("created_at",{ascending:!1}).limit(50);if(e&&(e.textContent="最新を読み込み"),n){console.error("Failed to load logs:",n);return}const a=document.getElementById("log-list");if(a){if(!t||t.length===0){a.innerHTML='<p class="text-gray-500 text-center py-4">ログはありません</p>';return}a.innerHTML=t.map(s=>`
        <div class="border-b border-gray-100 py-2 flex flex-col md:flex-row md:items-center">
            <span class="font-mono text-gray-500 text-xs w-32 shrink-0">${new Date(s.created_at).toLocaleString("ja-JP",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit"})}</span>
            <span class="text-blue-600 font-semibold text-xs w-28 shrink-0">${s.action_type}</span>
            <span class="flex-grow text-gray-700 truncate pr-2" title="${s.details}">${s.details}</span>
            <span class="text-gray-400 text-xs text-right w-40 shrink-0 truncate" title="${s.user_email}">${s.user_email}</span>
        </div>
        `).join("")}}async function Su(){K("ログ取得中...");try{const{data:e,error:t}=await C.from("action_logs").select("*").order("created_at",{ascending:!1}).limit(1e4);if(t)throw t;if(!e||e.length===0)return alert("ログデータがありません");const n=[["日時","アクション","ユーザー","詳細"]];e.forEach(i=>{const d=new Date(i.created_at).toLocaleString("ja-JP"),l=u=>`"${String(u||"").replace(/"/g,'""')}"`;n.push([l(d),l(i.action_type),l(i.user_email),l(i.details)])});const a=new Uint8Array([239,187,191]),s=new Blob([a,n.map(i=>i.join(",")).join(`
`)],{type:"text/csv;charset=utf-8;"}),r=URL.createObjectURL(s),o=document.createElement("a");o.href=r,o.download=`action_logs_${new Date().toISOString().split("T")[0]}.csv`,o.click(),URL.revokeObjectURL(r)}catch(e){console.error(e),alert("CSVの作成に失敗しました: "+e.message)}finally{Y()}}function ku(){var e,t,n,a,s,r,o,i,d,l,u,c,m,g,b;Nt==null||Nt.addEventListener("change",Bu),Nt==null||Nt.addEventListener("input",Au),Nt==null||Nt.addEventListener("click",Lu),Un==null||Un.addEventListener("change",Tu),Gn==null||Gn.addEventListener("change",Du),(e=document.getElementById("assign-button"))==null||e.addEventListener("click",Cu),(t=document.getElementById("dispatch-message-close"))==null||t.addEventListener("click",lo),mr==null||mr.addEventListener("change",Mu),(n=document.getElementById("export-state-button"))==null||n.addEventListener("click",Ou),(a=document.getElementById("import-state-input"))==null||a.addEventListener("change",Fu),(s=document.getElementById("show-text-output-button"))==null||s.addEventListener("click",()=>{var h;(h=document.getElementById("text-output-container"))==null||h.classList.toggle("hidden"),is()}),(r=document.getElementById("copy-text-output-button"))==null||r.addEventListener("click",Ru),(o=document.getElementById("toggle-details-button"))==null||o.addEventListener("click",Pu),(i=document.getElementById("save-state-db-button"))==null||i.addEventListener("click",Hu),(d=document.getElementById("load-state-db-button"))==null||d.addEventListener("click",qu),(l=document.getElementById("delete-state-db-button"))==null||l.addEventListener("click",ju),(u=document.getElementById("save-parking-db-button"))==null||u.addEventListener("click",Uu),(c=document.getElementById("load-parking-db-button"))==null||c.addEventListener("click",Gu),(m=document.getElementById("delete-parking-db-button"))==null||m.addEventListener("click",Vu),(g=document.getElementById("clear-db-button"))==null||g.addEventListener("click",Wu),(b=document.getElementById("btn-clear-inputs"))==null||b.addEventListener("click",window.clearCurrentInputs)}function zi(){Xt.clear(),Nn.forEach(e=>{e.members.forEach(t=>{const n={grade:"",school:"",other:"",memo:"",...t.data||{}};t.isFlagTarget||(n.grade="",n.school="",n.other=""),Xt.set(t.id,n)})})}function Qs(){if(Nt){if(Nt.innerHTML="",Nn.length===0)return Nt.innerHTML='<p class="text-gray-500">データなし</p>';Nn.forEach(e=>{const t=document.createElement("details");t.className="bg-gray-50 rounded border",t.open=!0;const n=document.createElement("summary");n.className="p-3 cursor-pointer select-none flex justify-between items-center",n.innerHTML=`<span class="font-semibold">${e.familyName}</span><div class="space-x-1"><button data-family-id="${e.familyName}" data-check-action="check" class="text-xs bg-blue-500 hover:bg-blue-600 text-white py-1 px-2 rounded">全員参加</button><button data-family-id="${e.familyName}" data-check-action="uncheck" class="text-xs bg-gray-400 hover:bg-gray-500 text-white py-1 px-2 rounded">全員不参加</button></div>`;const a=document.createElement("div");a.className="p-3 border-t border-gray-200 space-y-3",e.members.forEach(s=>{const r=Mn.has(s.id),o=Xt.get(s.id)||{grade:"",school:"",other:"",memo:""};let i=s.isFlagTarget?`<input type="text" data-id="${s.id}" data-type="grade" value="${o.grade}" placeholder="学年" class="w-full text-sm p-1 border rounded" ${r?"":"disabled"}>
                 <input type="text" data-id="${s.id}" data-type="school" value="${o.school}" placeholder="学校" class="w-full text-sm p-1 border rounded" ${r?"":"disabled"}>
                 <input type="text" data-id="${s.id}" data-type="other" value="${o.other}" placeholder="その他" class="w-full text-sm p-1 border rounded" ${r?"":"disabled"}>
                 <input type="text" data-id="${s.id}" data-type="memo" value="${o.memo}" placeholder="備考" class="w-full text-sm p-1 border rounded" ${r?"":"disabled"}>`:`<div class="col-span-3"></div><input type="text" data-id="${s.id}" data-type="memo" value="${o.memo}" placeholder="備考" class="w-full text-sm p-1 border rounded" ${r?"":"disabled"}`;a.innerHTML+=`<div class="ml-4"><div class="flex items-center"><input type="checkbox" id="p-${s.id}" data-id="${s.id}" data-action="select-participant" class="mr-3 rounded border-gray-300 text-blue-600" ${r?"checked":""}><label for="p-${s.id}">${s.name} (${s.type})</label></div><div id="data-inputs-${s.id}" class="ml-8 mt-1.5 grid grid-cols-4 gap-2 ${r?"":"opacity-50"}">${i}</div></div>`}),t.appendChild(n),t.appendChild(a),Nt.appendChild(t)})}}function Lu(e){const t=e.target.closest("button[data-check-action]");if(!t)return;e.preventDefault();const n=t.dataset.checkAction==="check",a=Nn.find(s=>s.familyName===t.dataset.familyId);a&&a.members.forEach(s=>{const r=document.getElementById(`p-${s.id}`);r&&r.checked!==n&&(r.checked=n,r.dispatchEvent(new Event("change",{bubbles:!0})))})}function Xs(){if(Un){if(Un.innerHTML="",Hs.length===0)return Un.innerHTML='<p class="text-gray-500">データなし</p>';Hs.forEach(e=>{const t=Nn.find(i=>i.familyName===e.familyName),n=(t?t.members:Ks).filter(i=>i.type!=="選手"&&i.type!=="兄弟"),a=Rn.has(e.id);let s="";if(t){const i=n.find(l=>l.type==="保護者"&&(l.name.includes("父")||l.name.includes("監督"))),d=n.find(l=>l.type==="保護者"&&l.name.includes("母"));s=i?i.id:d?d.id:""}const r=yn.get(e.id)||s;s&&!yn.has(e.id)&&yn.set(e.id,s);const o=Ln.has(e.id);Un.innerHTML+=`<div class="bg-gray-50 rounded border p-3" data-car-id="${e.id}">
            <div class="flex items-center"><input type="checkbox" id="c-${e.id}" data-id="${e.id}" data-action="select-car" class="mr-3 rounded text-blue-600" ${a?"checked":""}><label for="c-${e.id}" class="font-semibold">${e.name} (定員${e.baseCapacity}名)</label></div>
            <div id="car-options-${e.id}" class="ml-8 mt-3 space-y-3 ${a?"":"hidden"}">
                <select id="driver-${e.id}" data-action="select-driver" class="w-full p-2 border rounded text-sm"><option value="">ドライバー選択...</option>${n.map(i=>`<option value="${i.id}" ${r===i.id?"selected":""}>${i.name}</option>`).join("")}</select>
                <label class="flex items-center"><input type="checkbox" data-action="select-luggage" class="mr-2" ${o?"checked":""}>荷物あり(2名制限)</label>
            </div></div>`})}}function os(){if(!Gn)return;Gn.innerHTML="";const e=Ks.filter(t=>Mn.has(t.id));if(e.length===0)return Gn.innerHTML='<p class="text-gray-500 text-sm">参加者を選択してください</p>';e.forEach(t=>{Gn.innerHTML+=`<div class="flex items-center"><input type="checkbox" id="ex-${t.id}" data-id="${t.id}" data-action="exclude-participant" class="mr-3" ${Yt.has(t.id)?"checked":""}><label for="ex-${t.id}">${t.name} (${t.type})</label></div>`})}function Bu(e){const t=e.target;if(t.dataset.action==="select-participant"){const n=t.dataset.id,a=document.getElementById(`data-inputs-${n}`);t.checked?(Mn.add(n),a&&(a.classList.remove("opacity-50"),a.querySelectorAll("input").forEach(s=>s.disabled=!1))):(Mn.delete(n),Yt.delete(n),a&&(a.classList.add("opacity-50"),a.querySelectorAll("input").forEach(s=>s.disabled=!0))),os()}}function Au(e){const t=e.target;if(t.dataset.type){const n=Xt.get(t.dataset.id);n[t.dataset.type]=t.value,Xt.set(t.dataset.id,n)}}function Tu(e){var a;const t=e.target,n=(a=t.closest("[data-car-id]"))==null?void 0:a.dataset.carId;n&&(t.dataset.action==="select-car"?t.checked?(Rn.add(n),document.getElementById(`car-options-${n}`).classList.remove("hidden")):(Rn.delete(n),Ln.delete(n),document.getElementById(`car-options-${n}`).classList.add("hidden")):t.dataset.action==="select-driver"?t.value?yn.set(n,t.value):yn.delete(n):t.dataset.action==="select-luggage"&&(t.checked?Ln.add(n):Ln.delete(n)))}function Du(e){const t=e.target;t.dataset.action==="exclude-participant"&&(t.checked?Yt.add(t.dataset.id):Yt.delete(t.dataset.id))}function Cu(){var h,f,p,y,v,_,k,S,I,w;if(Rn.size===0)return Tt("車を選択してください","error");rt={date:((h=document.getElementById("event-date"))==null?void 0:h.value)||"",name:((f=document.getElementById("event-name"))==null?void 0:f.value)||"",timeline:((p=document.getElementById("event-timeline"))==null?void 0:p.value)||"",notes:((y=document.getElementById("event-notes"))==null?void 0:y.value)||""},Pe={groundName:((v=document.getElementById("ground-name"))==null?void 0:v.value)||"",designated:{name:((_=document.getElementById("parking-designated-name"))==null?void 0:_.value)||"指定駐車場",limit:parseInt((k=document.getElementById("parking-designated-limit"))==null?void 0:k.value)||999,memo:((S=document.getElementById("parking-designated-memo"))==null?void 0:S.value)||""},other:{name:((I=document.getElementById("parking-other-name"))==null?void 0:I.value)||"指定以外",memo:((w=document.getElementById("parking-other-memo"))==null?void 0:w.value)||""}};let e=!1;if(ue&&ue.length>0&&ue.some(x=>x.id!=="excluded-car")){if(confirm(`すでに配車結果が存在します。
現在の配車状態を【維持】して、追加・変更分のみを反映しますか？
（「キャンセル」を選ぶと、全てリセットして最初からやり直すか確認します）`))e=!0;else if(!confirm(`現在の状態を【全てリセット】して、最初から割り当てをやり直しますか？
（キャンセルを選ぶと処理を中断します）`))return}let t=[],n=new Map,a=[];const s=Ks.filter(x=>Mn.has(x.id)).map(x=>{const E=Nn.find(D=>D.members.some(O=>O.id===x.id)),$=Xt.get(x.id)||{};return{...x,grade:$.grade,school:$.school,other:$.other,memo:$.memo,familyName:E?E.familyName:null}});if(Rn.forEach(x=>{const E=yn.get(x),$=Hs.find(M=>M.id===x);if(!$)return;if(!E)return t.push(`${$.name}のドライバー未選択`);const D=s.find(M=>M.id===E);if(!D)return t.push(`${$.name}のドライバーが参加者にいません`);n.set(x,D);const O=Ln.has(x);a.push({id:x,name:$.name,familyName:$.familyName,baseCapacity:O?2:$.baseCapacity,driverId:E,capacity:O?1:$.baseCapacity-1,hasLuggage:O})}),t.length>0)return Tt(t.join("<br>"),"error");const r=new Set(Array.from(n.values()).map(x=>x.id));let o=s.filter(x=>Yt.has(x.id)&&!r.has(x.id)),i=[];e?a.forEach(x=>{let E=ue.find(D=>D.id===x.id),$=[];E&&($=E.members.filter(D=>{if(!D)return!1;let O=s.some(F=>F.id===D.id),M=Yt.has(D.id),N=r.has(D.id);return O&&!M&&!N}),$.length>x.capacity&&($=$.slice(0,x.capacity))),i.push({...x,driver:n.get(x.id),members:$})}):i=a.map(x=>({...x,driver:n.get(x.id),members:[]}));let d=new Set(r);i.forEach(x=>x.members.forEach(E=>{E&&d.add(E.id)}));let l=s.filter(x=>!d.has(x.id)&&!Yt.has(x.id));i.reduce((x,E)=>x+E.capacity,0),i.reduce((x,E)=>x+E.members.length,0);let u=[...l];const c={保護者:1,兄弟:2,選手:3,その他:4};i.forEach(x=>{x.driver&&x.familyName&&u.filter($=>$.familyName===x.familyName).sort(($,D)=>(c[$.type]||9)-(c[D.type]||9)).forEach($=>{x.members.length<x.capacity&&(x.members.push($),u=u.filter(D=>D.id!==$.id))})}),u.sort((x,E)=>x.isFlagTarget===E.isFlagTarget?Math.random()-.5:x.isFlagTarget?-1:1).forEach(x=>{let E=[],$=0;if(i.forEach(D=>{if(D.members.length>=D.capacity)return;let O=D.members.filter(M=>M).reduce((M,N)=>M+(N.isFlagTarget&&x.isFlagTarget?(x.grade===N.grade?1:0)+(x.school===N.school?1:0):0),0);O>$?($=O,E=[D]):O===$&&E.push(D)}),E.length>0)E[Math.floor(Math.random()*E.length)].members.push(x);else{let D=i.filter(O=>O.members.length<O.capacity);D.length>0&&D[0].members.push(x)}}),i.forEach(x=>{for(x.members=x.members.filter(E=>E);x.members.length<x.capacity;)x.members.push(null)}),e?i.sort((x,E)=>{let $=ue.findIndex(O=>O.id===x.id),D=ue.findIndex(O=>O.id===E.id);return $!==-1&&D!==-1?$-D:$!==-1?-1:D!==-1?1:E.members.filter(O=>O&&O.type==="選手").length-x.members.filter(O=>O&&O.type==="選手").length}):i.sort((x,E)=>E.members.filter($=>$&&$.type==="選手").length-x.members.filter($=>$&&$.type==="選手").length);let m=0;i.forEach(x=>{if(e){let E=ue.find($=>$.id===x.id);E?(x.assignedParking=E.assignedParking,x.assignedParking==="designated"&&m++):m<Pe.designated.limit?(x.assignedParking="designated",m++):x.assignedParking="other"}else m<Pe.designated.limit?(x.assignedParking="designated",m++):x.assignedParking="other"});const g=new Set(r);i.forEach(x=>{x.members.forEach(E=>{E&&g.add(E.id)})}),s.filter(x=>!g.has(x.id)&&!Yt.has(x.id)).forEach(x=>{o.some(E=>E.id===x.id)||o.push(x)}),i.push({id:"excluded-car",name:"別便",capacity:999,baseCapacity:999,driver:null,members:o,hasLuggage:!1,assignedParking:"excluded"}),ue=i,Zs(),is()}function Zs(){const e=document.getElementById("results");if(!e)return;if(e.innerHTML="",ln={car:null,seat:null},ue.length===0){e.innerHTML='<p class="text-gray-500 bg-white p-4 rounded shadow">結果なし</p>',Wo();return}(rt.name||rt.date)&&(e.innerHTML+=`<h2 class="text-2xl font-bold mb-2">${rt.date} ${rt.name} ${Pe.groundName?`@${Pe.groundName}`:""}</h2>`);const t=ue.filter(r=>r.assignedParking==="designated"),n=ue.filter(r=>r.assignedParking==="other"),a=ue.filter(r=>r.id==="excluded-car"),s=(r,o,i)=>`<div class="bg-white rounded shadow p-4"><h3 class="font-bold text-lg mb-2">◆${o.name||"別便"} ${r==="designated"&&o.limit<999?`(${o.limit}台)`:""}</h3><p class="text-sm text-gray-600 mb-4 whitespace-pre-line">${o.memo}</p><div class="grid grid-cols-1 md:grid-cols-3 gap-4">${i.map(Nu).join("")}</div></div>`;e.innerHTML+=s("designated",Pe.designated,t),e.innerHTML+=s("other",Pe.other,n),a[0].members.length>0&&(e.innerHTML+=s("excluded",{name:"別便",memo:""},a)),Wo()}function Nu(e){var r,o;`${e.id}`;let t="",n="",a="";const s=`swap-car-${e.id}`;if(e.id==="excluded-car"){t=`<div class="p-4 border-b bg-gray-100 flex-shrink-0"><h4 class="font-bold text-lg text-gray-700">合計: ${e.members.length}名</h4></div>`,a=e.members.map((d,l)=>{var g;if(!d)return"";const u=(((g=Xt.get(d.id))==null?void 0:g.memo)||"").trim(),c=d.isFlagTarget&&(d.grade||d.school||d.other)?[d.grade,d.school,d.other].filter(Boolean).join(" "):"",m=`seat-${e.id}-${d.id}`;return`<li class="p-2 bg-gray-100 rounded shadow-sm flex items-center justify-between">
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
                        </li>`}else{const i=(e.driver?1:0)+e.members.filter(f=>f!==null).length,d=e.baseCapacity-i,l=e.capacity-e.members.filter(f=>f!==null).length,u=e.hasLuggage?" (荷物あり)":"";t=`
            <div class="p-4 border-b flex-shrink-0 flex items-center car-header">
                <input type="checkbox" id="${s}" data-swap-type="car" data-car-id="${e.id}" class="mr-3 rounded border-gray-400 text-green-600 focus:ring-green-500">
                <div>
                    <h4 class="font-bold text-lg"><label for="${s}">${e.name} ${u}</label></h4>
                    <p class="text-sm font-medium ${l<0?"text-red-600":"text-blue-600"}">
                    総定員 ${e.baseCapacity}名 (空き ${d}名)
                    </p>
                </div>
            </div>`;const c=e.driver,m=c?c.id:"empty",g=c?`[D] ${c.name} (${c.type})`:"ドライバー空席",b=c&&(((r=Xt.get(c.id))==null?void 0:r.memo)||"").trim(),h=`seat-${e.id}-driver`;n=`
        <div id="driver-dropzone-${e.id}" class="p-4 border-b driver-dropzone flex-shrink-0">
            <li class="p-2 ${c?"bg-blue-100":"bg-red-50"} rounded shadow-sm flex items-center">
                 <input type="checkbox" id="${h}" data-swap-type="seat" data-car-id="${e.id}" data-participant-id="${m}" data-is-driver="true" data-slot-index="-1" class="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                 <label for="${h}" class="flex flex-col min-w-0 ${c?"text-blue-800":"text-red-700"}">
                    <span class="font-semibold break-words">${g}</span>
                    ${b?`<span class="text-xs ${c?"text-blue-600":"text-red-600"} ml-2 break-words">[${b}]</span>`:""}
                 </label>
            </li>
        </div>`;for(let f=0;f<e.capacity;f++){const p=e.members[f];if(p){const y=(((o=Xt.get(p.id))==null?void 0:o.memo)||"").trim(),v=p.isFlagTarget&&(p.grade||p.school||p.other)?[p.grade,p.school,p.other].filter(Boolean).join(" "):"",_=`seat-${e.id}-${p.id}`;a+=`<li class="p-2 bg-gray-100 rounded shadow-sm flex items-center justify-between">
                                    <div class="flex items-center min-w-0">
                                        <input type="checkbox" id="${_}" data-swap-type="seat" data-car-id="${e.id}" data-participant-id="${p.id}" data-is-driver="false" data-slot-index="${f}" class="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                                        <label for="${_}" class="flex flex-col min-w-0">
                                            <span class="break-words">${p.name} (${p.type})</span>
                                            ${y?`<span class="text-xs text-gray-500 break-words">[${y}]</span>`:""}
                                        </label>
                                    </div>
                                    <span class="text-xs text-gray-400 ml-2 flex-shrink-0">${v}</span>
                                </li>`}else{const y=`seat-${e.id}-empty-${f}`;a+=`<li class="p-2 bg-gray-50 rounded shadow-sm flex items-center">
                                    <input type="checkbox" id="${y}" data-swap-type="seat" data-car-id="${e.id}" data-participant-id="empty" data-is-driver="false" data-slot-index="${f}" class="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500">
                                    <label for="${y}" class="text-gray-400 italic">-- 空席 --</label>
                                </li>`}}}return`<div class="bg-white border rounded-lg shadow-md car-dropzone flex flex-col">${t}${n}<ul id="members-dropzone-${e.id}" class="p-4 space-y-2 min-h-[50px] members-dropzone flex-grow overflow-y-auto">${a}</ul></div>`}function Mu(e){const t=e.target;if(t.type!=="checkbox"||!t.dataset.swapType)return;const n=t.dataset.swapType;if(ln[n]&&ln[n].el===t){ln[n]=null,t.closest("div").classList.remove("swap-selected");return}const a={carId:t.dataset.carId,pid:t.dataset.participantId,isD:t.dataset.isDriver==="true",idx:parseInt(t.dataset.slotIndex),el:t};if(t.closest("div").classList.add("swap-selected"),n==="car"&&ln.seat||n==="seat"&&ln.car)return t.checked=!1,Tt("車と席の混在不可","error");if(!ln[n]){ln[n]=a;return}const s=ln[n],r=a;if(n==="car"){const o=ue.find(d=>d.id===s.carId),i=ue.find(d=>d.id===r.carId);if(o&&i)if(o.assignedParking===i.assignedParking){const d=ue.indexOf(o),l=ue.indexOf(i);d>-1&&l>-1&&([ue[d],ue[l]]=[ue[l],ue[d]])}else{const d=o.assignedParking;o.assignedParking=i.assignedParking,i.assignedParking=d}}else{const o=ue.find(u=>u.id===s.carId),i=ue.find(u=>u.id===r.carId),d=s.pid==="empty"?null:s.isD?o.driver:o.members[s.idx],l=r.pid==="empty"?null:r.isD?i.driver:i.members[r.idx];s.isD?o.driver=l:o.id!=="excluded-car"?o.members[s.idx]=l:(o.members=o.members.filter(u=>u&&u.id!==(d==null?void 0:d.id)),l&&o.members.push(l)),r.isD?i.driver=d:i.id!=="excluded-car"?i.members[r.idx]=d:(i.members=i.members.filter(u=>u&&u.id!==(l==null?void 0:l.id)),d&&i.members.push(d)),[o,i].forEach(u=>{if(u.id!=="excluded-car")for(u.members=u.members.filter(c=>c);u.members.length<u.capacity;)u.members.push(null);else u.members=u.members.filter(c=>c)})}Zs(),is()}function is(){const e=document.getElementById("text-output");if(!e)return;if(ue.length===0){e.value="";return}const t=Pe.groundName?`@${Pe.groundName}`:"";let n=[`${rt.date} ${rt.name}${t}
`];rt.timeline&&n.push(rt.timeline+`
`);const a=o=>`${o.name.replace(/の車|家の車/g,"カー")} (${o.driver?o.driver.name:"未定"}, ${o.members.filter(i=>i).map(i=>(i.type==="選手"?"★":"")+i.name).join(", ")}${o.hasLuggage?", 荷物":""})`;n.push(`◆${Pe.designated.name}
${Pe.designated.memo}`),ue.filter(o=>o.assignedParking==="designated").forEach(o=>n.push("・"+a(o)));const s=ue.filter(o=>o.assignedParking==="other");s.length>0&&(n.push(`
◆${Pe.other.name}
${Pe.other.memo}`),s.forEach(o=>n.push("・"+a(o))));const r=ue.find(o=>o.id==="excluded-car");r&&r.members.length>0&&(n.push(`
◆別便`),r.members.filter(o=>o).forEach(o=>n.push("・"+(o.type==="選手"?"★":"")+o.name))),rt.notes&&n.push(`
◆その他
`+rt.notes),e.value=n.join(`
`)}function Ru(){const e=document.getElementById("text-output");e&&(navigator.clipboard.writeText(e.value),Tt("コピーしました","success"))}function Pu(){const e=document.getElementById("toggle-details-button"),t=e.textContent==="すべて開く";Nt.querySelectorAll("details").forEach(n=>n.open=t),e.textContent=t?"すべて閉じる":"すべて開く"}function Ji(){var e,t,n,a,s,r,o,i,d,l;return rt={date:((e=document.getElementById("event-date"))==null?void 0:e.value)||"",name:((t=document.getElementById("event-name"))==null?void 0:t.value)||"",timeline:((n=document.getElementById("event-timeline"))==null?void 0:n.value)||"",notes:((a=document.getElementById("event-notes"))==null?void 0:a.value)||""},Pe={groundName:((s=document.getElementById("ground-name"))==null?void 0:s.value)||"",designated:{name:((r=document.getElementById("parking-designated-name"))==null?void 0:r.value)||"指定駐車場",limit:parseInt((o=document.getElementById("parking-designated-limit"))==null?void 0:o.value)||999,memo:((i=document.getElementById("parking-designated-memo"))==null?void 0:i.value)||""},other:{name:((d=document.getElementById("parking-other-name"))==null?void 0:d.value)||"指定以外",memo:((l=document.getElementById("parking-other-memo"))==null?void 0:l.value)||""}},{selectedParticipantIds:Array.from(Mn),selectedCarIds:Array.from(Rn),selectedDrivers:Array.from(yn.entries()),selectedLuggage:Array.from(Ln),excludedParticipantIds:Array.from(Yt),participantData:Array.from(Xt.entries()),currentAssignments:ue,parkingInfo:Pe,eventInfo:rt}}function Yi(e){var t,n,a,s,r;Mn=new Set(e.selectedParticipantIds||[]),Rn=new Set(e.selectedCarIds||[]),yn=new Map(e.selectedDrivers||[]),Ln=new Set(e.selectedLuggage||[]),Yt=new Set(e.excludedParticipantIds||[]),Xt=new Map(e.participantData||[]),Pe=e.parkingInfo||{groundName:"",designated:{name:"",limit:0,memo:""},other:{name:"",memo:""}},rt=e.eventInfo||{date:"",name:"",timeline:"",notes:""},document.getElementById("event-date")&&(document.getElementById("event-date").value=rt.date||""),document.getElementById("event-name")&&(document.getElementById("event-name").value=rt.name||""),document.getElementById("event-timeline")&&(document.getElementById("event-timeline").value=rt.timeline||""),document.getElementById("event-notes")&&(document.getElementById("event-notes").value=rt.notes||""),document.getElementById("ground-name")&&(document.getElementById("ground-name").value=Pe.groundName||""),document.getElementById("parking-designated-name")&&(document.getElementById("parking-designated-name").value=((t=Pe.designated)==null?void 0:t.name)||""),document.getElementById("parking-designated-limit")&&(document.getElementById("parking-designated-limit").value=((n=Pe.designated)==null?void 0:n.limit)||""),document.getElementById("parking-designated-memo")&&(document.getElementById("parking-designated-memo").value=((a=Pe.designated)==null?void 0:a.memo)||""),document.getElementById("parking-other-name")&&(document.getElementById("parking-other-name").value=((s=Pe.other)==null?void 0:s.name)||""),document.getElementById("parking-other-memo")&&(document.getElementById("parking-other-memo").value=((r=Pe.other)==null?void 0:r.memo)||""),ue=e.currentAssignments||[],Zs(),is()}function Ou(){const e=new Blob([JSON.stringify(Ji(),null,2)],{type:"application/json"}),t=document.createElement("a");t.href=URL.createObjectURL(e),t.download="state.json",t.click()}function Fu(e){const t=e.target.files[0];if(!t)return;const n=new FileReader;n.onload=a=>{Yi(JSON.parse(a.target.result)),Qs(),Xs(),os()},n.readAsText(t)}async function Hu(){const e=document.getElementById("saved-state-select"),t=e.value;let n=`${document.getElementById("event-date").value}_${document.getElementById("event-name").value}`,a=!1,s=null;if(t){const r=e.options[e.selectedIndex];confirm(`現在「${r.text}」が選択されています。
このデータに上書き保存しますか？
（「キャンセル」を選ぶと新規保存になります）`)&&(a=!0,n=r.text,s=t)}if(!a){const r=prompt("保存名",n);if(!r)return;n=r}try{a&&s&&await oe.deleteState(s),await oe.saveState(Ji(),n),await oo();const r=document.getElementById("saved-state-select");for(let o=0;o<r.options.length;o++)if(r.options[o].text===n){r.selectedIndex=o;break}Tt(a?"上書き保存しました":"保存しました","success")}catch{Tt("保存に失敗しました","error")}}async function qu(){const e=document.getElementById("saved-state-select").value;if(!e)return;const t=await oe.getState(e);t&&(Yi(t.state),Qs(),Xs(),os(),Tt("読込完了","success"))}async function ju(){const e=document.getElementById("saved-state-select").value;e&&(await oe.deleteState(e),await oo(),Tt("削除完了","success"))}async function oo(){const e=await oe.getAllSavedStates(),t=document.getElementById("saved-state-select");t&&(t.innerHTML='<option value="">作業一覧...</option>'+e.map(n=>`<option value="${n.id}">${n.name}</option>`).join(""))}async function Uu(){const e=document.getElementById("saved-parking-select"),t=e.value;let n=document.getElementById("ground-name").value||"新規駐車場",a=!1,s=null;if(t){const o=e.options[e.selectedIndex];confirm(`現在「${o.text}」が選択されています。
このデータに上書き保存しますか？
（「キャンセル」を選ぶと新規保存になります）`)&&(a=!0,n=o.text,s=t)}if(!a){const o=prompt("駐車場保存名",n);if(!o)return;n=o}const r={groundName:document.getElementById("ground-name").value,designated:{name:document.getElementById("parking-designated-name").value,limit:parseInt(document.getElementById("parking-designated-limit").value),memo:document.getElementById("parking-designated-memo").value},other:{name:document.getElementById("parking-other-name").value,memo:document.getElementById("parking-other-memo").value}};try{a&&s&&await oe.deleteParking(s),await oe.saveParking(r,n),await io();const o=document.getElementById("saved-parking-select");for(let i=0;i<o.options.length;i++)if(o.options[i].text===n){o.selectedIndex=i;break}Tt(a?"駐車場を上書き保存しました":"駐車場を保存しました","success")}catch{Tt("保存に失敗しました","error")}}async function Gu(){const e=document.getElementById("saved-parking-select").value;if(!e)return;const t=await oe.getParking(e);t&&(document.getElementById("ground-name").value=t.parking.groundName,document.getElementById("parking-designated-name").value=t.parking.designated.name,document.getElementById("parking-designated-limit").value=t.parking.designated.limit,document.getElementById("parking-designated-memo").value=t.parking.designated.memo,document.getElementById("parking-other-name").value=t.parking.other.name,document.getElementById("parking-other-memo").value=t.parking.other.memo,Tt("駐車場読込完了","success"))}async function Vu(){const e=document.getElementById("saved-parking-select").value;e&&(await oe.deleteParking(e),await io(),Tt("駐車場削除完了","success"))}async function io(){const e=await oe.getAllSavedParking(),t=document.getElementById("saved-parking-select");t&&(t.innerHTML='<option value="">駐車場一覧...</option>'+e.map(n=>`<option value="${n.id}">${n.name}</option>`).join(""))}async function Wu(){confirm("全データをリセットしますか？")&&(await oe.clearDatabase(),location.reload())}window.clearCurrentInputs=function(){if(!confirm(`現在の入力内容（イベント情報、選択メンバー、車、駐車場、配車結果など）をすべてクリアして、初期状態に戻しますか？
（※データベースに保存されているマスタデータや過去の保存データは削除されません）`))return;const e=document.getElementById("event-date");e&&(e.value="");const t=document.getElementById("event-name");t&&(t.value="");const n=document.getElementById("event-timeline");n&&(n.value="");const a=document.getElementById("event-remarks");a&&(a.value="");const s=document.getElementById("ground-name");s&&(s.value="");const r=document.getElementById("parking-name");r&&(r.value="");const o=document.getElementById("parking-limit");o&&(o.value="99");const i=document.getElementById("parking-remarks");i&&(i.value="");const d=document.getElementById("other-parking-name");d&&(d.value="");const l=document.getElementById("other-parking-remarks");l&&(l.value=""),Mn.clear(),Rn.clear(),yn.clear(),Ln.clear(),Yt.clear(),Xt.clear(),zi(),ue=[],Qs(),Xs(),os(),Zs(),is(),window.att_swapSelectedMember=null,window.att_swapSelectedCar=null,Tt("画面の入力をクリアしました。","success")};function Tt(e,t="info"){const n=document.getElementById("dispatch-message");let a="bg-blue-100 text-blue-700 border-blue-200";t==="error"?a="bg-red-100 text-red-700 border-red-200":t==="success"?a="bg-green-100 text-green-700 border-green-200":t==="warning"&&(a="bg-yellow-100 text-yellow-800 border-yellow-200"),n.className=`p-4 h-full border rounded-lg ${a}`,document.getElementById("dispatch-message-text").innerHTML=e,n.classList.remove("hidden"),cr&&clearTimeout(cr),t!=="warning"&&(cr=setTimeout(lo,5e3))}function lo(){document.getElementById("dispatch-message").classList.add("hidden")}function zu(){if(!ue||ue.length===0)return!1;for(const t of ue){if(t.id==="excluded-car")continue;if((t.driver?1:0)+t.members.filter(a=>a!==null).length>t.baseCapacity)return!0}const e=ue.find(t=>t.id==="excluded-car");return e?e.members.some(t=>t&&!Yt.has(t.id)):!1}function Wo(){if(zu())Tt("定員オーバーです。車の台数が足りないか、定員を超過している車があります。","warning");else{const e=document.getElementById("dispatch-message"),t=document.getElementById("dispatch-message-text");e&&!e.classList.contains("hidden")&&t&&t.innerHTML.includes("定員オーバー")&&lo()}}function Ju(){var t,n,a,s,r,o,i;const e=document.querySelector("#view-master h2");if(e&&!document.getElementById("btn-back-to-dispatch-master")){const d=document.createElement("button");d.id="btn-back-to-dispatch-master",d.className="bg-blue-50 text-blue-600 border border-blue-200 hover:bg-blue-100 px-4 py-2 rounded shadow font-bold text-sm mb-4 flex items-center w-fit",d.innerHTML='<span class="mr-1">◀</span> 配車調整に戻る',d.addEventListener("click",()=>{var l;return(l=document.getElementById("nav-dispatch"))==null?void 0:l.click()}),e.parentElement.insertBefore(d,e)}(t=document.getElementById("add-family-button"))==null||t.addEventListener("click",Ku),Wt==null||Wt.addEventListener("click",Qu),Wt==null||Wt.addEventListener("input",Zu),Wt==null||Wt.addEventListener("change",Xu),(n=document.getElementById("add-car-button"))==null||n.addEventListener("click",em),un==null||un.addEventListener("click",tm),un==null||un.addEventListener("input",nm),(a=document.getElementById("add-parking-button-master"))==null||a.addEventListener("click",am),_n==null||_n.addEventListener("click",sm),_n==null||_n.addEventListener("input",rm),(s=document.getElementById("export-master-button"))==null||s.addEventListener("click",om),(r=document.getElementById("import-master-input"))==null||r.addEventListener("change",im),(o=document.getElementById("master-message-close"))==null||o.addEventListener("click",Ki),(i=document.getElementById("save-master-db-button"))==null||i.addEventListener("click",Yu)}async function Yu(){const e=document.getElementById("save-master-db-button");try{e.textContent="保存中...",await oe.syncAllMaster(),Pr("マスターデータをサーバーに保存しました","success"),$t=await oe.getAllSavedParking()||[],Qa()}catch(t){Pr("保存に失敗しました: "+t.message,"error")}finally{e.textContent="マスターデータを保存 (更新)"}}function Vn(){Wt&&(Wt.innerHTML="",$e.sort((e,t)=>(e.order??99)-(t.order??99)).forEach((e,t)=>{const n=e.members.map(a=>`<div class="p-2 border rounded bg-gray-50 member-grid"><input data-id="${a.id}" data-f="name" value="${a.name}" class="col-span-3 md:col-span-1 p-1 border"><select data-id="${a.id}" data-f="type" class="col-span-2 md:col-span-1 p-1 border"><option ${a.type==="選手"?"selected":""}>選手</option><option ${a.type==="保護者"?"selected":""}>保護者</option><option ${a.type==="兄弟"?"selected":""}>兄弟</option><option ${a.type==="その他"?"selected":""}>その他</option></select><input data-id="${a.id}" data-f="data.grade" value="${a.data.grade||""}" placeholder="学年" class="col-span-1 border"><input data-id="${a.id}" data-f="data.school" value="${a.data.school||""}" placeholder="学校" class="col-span-2 md:col-span-1 border"><input data-id="${a.id}" data-f="data.other" value="${a.data.other||""}" placeholder="他" class="col-span-2 md:col-span-1 border"><input data-id="${a.id}" data-f="data.memo" value="${a.data.memo||""}" placeholder="備考" class="col-span-2 md:col-span-1 border"><div class="col-span-3 md:col-span-1 flex items-center justify-between"><label class="text-xs"><input type="checkbox" data-id="${a.id}" data-f="isFlagTarget" ${a.isFlagTarget?"checked":""}>同乗優先</label><button data-action="del-m" data-id="${a.id}" class="bg-red-500 text-white px-2 py-1 rounded text-xs">削</button></div></div>`).join("");Wt.innerHTML+=`<div class="bg-white border rounded shadow" data-fname="${e.familyName}"><div class="family-header"><input data-action="ren-f" value="${e.familyName}" class="font-bold border p-1"><div class="space-x-2"><button data-action="up" class="bg-gray-400 text-white px-2 rounded text-xs">▲</button><button data-action="down" class="bg-gray-400 text-white px-2 rounded text-xs">▼</button><button data-action="del-f" class="bg-red-500 text-white px-2 py-1 rounded text-xs">家族削除</button></div></div><div class="p-3 space-y-2">${n}</div><button data-action="add-m" class="ml-3 mb-3 bg-blue-500 text-white px-2 py-1 rounded text-xs">＋メンバー</button></div>`}))}function Ku(){const e=prompt("家族名");e&&(oe.addFamily({familyName:e,order:99,members:[{id:"p"+Date.now(),name:"新規",type:"選手",isFlagTarget:!0,data:{}}]}),Vn())}async function Qu(e){const t=e.target,n=t.dataset.action,a=t.closest("[data-fname]");if(!a)return;const s=a.dataset.fname;if(n==="del-f"&&confirm("削除?")&&(oe.deleteFamily(s),Vn()),n==="add-m"){const r=await oe.getFamily(s);r.members.push({id:"p"+Date.now(),name:"新規",type:"保護者",isFlagTarget:!1,data:{}}),oe.updateFamily(r),Vn()}if(n==="del-m"){const r=await oe.getFamily(s);r.members=r.members.filter(o=>o.id!==t.dataset.id),oe.updateFamily(r),Vn()}if(n==="up"||n==="down"){$e.sort((i,d)=>(i.order??99)-(d.order??99)),$e.forEach((i,d)=>{i.order=d});const r=$e.findIndex(i=>i.familyName===s),o=n==="up"?r-1:r+1;if(o>=0&&o<$e.length){const i=$e[r].order;$e[r].order=$e[o].order,$e[o].order=i,Vn()}}}function Xu(e){const t=e.target,n=t.closest("[data-fname]");if(!n)return;const a=n.dataset.fname;if(t.dataset.action==="ren-f"){const s=t.value.trim();if(s&&s!==a){if($e.find(i=>i.familyName===s)){alert(`家族名「${s}」は既に存在します。別の名前を入力してください。`),t.value=a;return}const o=$e.find(i=>i.familyName===a);if(o){o.familyName=s,n.dataset.fname=s;let i=!1;Se.forEach(d=>{d.familyName===a&&(d.familyName=s,i=!0)}),i&&Sa()}}else s||(t.value=a)}}async function Zu(e){const t=e.target;if(t.dataset.action==="ren-f")return;const n=t.dataset.id,a=t.dataset.f,s=t.closest("[data-fname]").dataset.fname;if(!n||!a)return;const r=await oe.getFamily(s),o=r.members.find(d=>d.id===n),i=t.type==="checkbox"?t.checked:t.value;a.startsWith("data.")?o.data[a.split(".")[1]]=i:o[a]=i,oe.updateFamily(r)}function Sa(){un&&(un.innerHTML="",Se.sort((e,t)=>(e.order??99)-(t.order??99)).forEach(e=>{un.innerHTML+=`<div class="p-3 border rounded bg-gray-50 flex flex-wrap gap-2 items-center" data-cid="${e.id}"><button data-act="up" class="bg-gray-400 text-white px-2 py-1 text-xs">▲</button><button data-act="down" class="bg-gray-400 text-white px-2 py-1 text-xs">▼</button><input data-f="name" value="${e.name}" class="p-1 border text-sm w-32"><input data-f="familyName" value="${e.familyName}" class="p-1 border text-sm w-32"><input type="number" data-f="baseCapacity" value="${e.baseCapacity}" class="p-1 border text-sm w-16"><button data-act="del" class="bg-red-500 text-white px-2 py-1 rounded text-xs">削</button></div>`}))}function em(){oe.addCar({id:"c"+Date.now(),name:"新規車",familyName:"",baseCapacity:5,order:99}),Sa()}function tm(e){const t=e.target,n=t.dataset.act,a=t.closest("[data-cid]");if(!a)return;const s=a.dataset.cid;if(n==="del"&&(oe.deleteCar(s),Sa()),n==="up"||n==="down"){Se.sort((i,d)=>(i.order??99)-(d.order??99)),Se.forEach((i,d)=>{i.order=d});const r=Se.findIndex(i=>i.id===s),o=n==="up"?r-1:r+1;if(o>=0&&o<Se.length){const i=Se[r].order;Se[r].order=Se[o].order,Se[o].order=i,Sa()}}}async function nm(e){const t=e.target,n=t.dataset.f,a=t.closest("[data-cid]").dataset.cid;if(!n)return;const s=await oe.getCar(a);s[n]=t.type==="number"?parseInt(t.value):t.value,oe.updateCar(s)}function er(){_n.innerHTML="",$t.forEach(e=>{_n.innerHTML+=`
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
        </div>`})}function am(){oe.addParkingMaster({groundName:"",designated:{name:"",limit:0,memo:""},other:{name:"",memo:""}},"新規P"),er()}function sm(e){e.target.dataset.act==="del"&&(oe.deleteParkingMaster(e.target.closest("[data-pid]").dataset.pid),er())}function rm(e){const t=e.target,n=t.dataset.f,a=t.closest("[data-pid]").dataset.pid;if(!n)return;const s=$t.find(o=>o.id===a),r=t.type==="number"?parseInt(t.value):t.value;if(n==="name")s.name=r;else{const o=n.split(".");o.length===2?s[o[0]][o[1]]=r:s[o[0]][o[1]][o[2]]=r}oe.updateParkingMaster(s)}async function om(){const e={families:$e,cars:Se,parking:await oe.getAllSavedParking()},t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(e)],{type:"application/json"})),t.download="master.json",t.click()}function im(e){const t=e.target.files[0];if(!t)return;const n=new FileReader;n.onload=a=>{const s=JSON.parse(a.target.result);if(oe.bulkAddFamilies(s.families),oe.bulkAddCars(s.cars),s.parking){$t.forEach(r=>Ga.add(r.id)),$t=[];for(let r of s.parking)$t.push({id:r.id||"p"+Date.now()+Math.floor(Math.random()*1e3),name:r.name,timestamp:r.timestamp||Date.now(),parking:r.parking,isNew:!0})}Vn(),Sa(),er(),Pr("読込完了 (※まだ保存されていません。保存ボタンを押してください)","info")},n.readAsText(t)}function Pr(e,t="info"){const n=document.getElementById("master-message");n.className=`p-4 mb-4 border rounded-lg ${t==="error"?"bg-red-100 text-red-700":t==="success"?"bg-green-100 text-green-700":"bg-blue-100 text-blue-700"}`,document.getElementById("master-message-text").innerHTML=e,n.classList.remove("hidden"),ur&&clearTimeout(ur),ur=setTimeout(Ki,5e3)}function Ki(){document.getElementById("master-message").classList.add("hidden")}let xn={type:"",add:[],update:[],delete:[]};function Qi(e,t,n,a,s,r=""){xn={type:e,add:t,update:n,delete:a},document.getElementById("csv-confirm-title").textContent=s,document.getElementById("csv-add-count").textContent=t.length,document.getElementById("csv-update-count").textContent=n.length,document.getElementById("csv-delete-count").textContent=a.length;const o=document.getElementById("csv-confirm-warning");r?(o.innerHTML=r,o.classList.remove("hidden")):o.classList.add("hidden"),document.getElementById("tab-csv-add").onclick=()=>ia("add"),document.getElementById("tab-csv-update").onclick=()=>ia("update"),document.getElementById("tab-csv-delete").onclick=()=>ia("delete"),t.length>0?ia("add"):n.length>0?ia("update"):ia("delete"),document.getElementById("csv-confirm-modal").classList.remove("hidden")}function qs(){document.getElementById("csv-confirm-modal").classList.add("hidden");const e=document.getElementById("input-import-users-csv");e&&(e.value="");const t=document.getElementById("input-import-events-csv");t&&(t.value="")}function ia(e){["add","update","delete"].forEach(n=>{const a=document.getElementById(`tab-csv-${n}`);n===e?(a.classList.add("text-blue-600","border-blue-600"),a.classList.remove("text-gray-500","border-transparent")):(a.classList.remove("text-blue-600","border-blue-600"),a.classList.add("text-gray-500","border-transparent"))}),dm(e)}function dm(e){const t=document.getElementById("csv-confirm-content"),n=xn[e];if(!n||n.length===0){t.innerHTML='<p class="text-gray-500 p-4">対象のデータはありません。</p>';return}let a="";if(xn.type==="users"){const s=e==="add",r=e==="update";a+=`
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
        </div>`}else xn.type==="events"&&(a+=`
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
        </div>`);t.innerHTML=a}function Xi(e){const t=[];let n=[],a="",s=!1;for(let r=0;r<e.length;r++){const o=e[r];s?o==='"'?r+1<e.length&&e[r+1]==='"'?(a+='"',r++):s=!1:a+=o:o==='"'?s=!0:o===","?(n.push(a),a=""):o===`
`||o==="\r"?(n.push(a),t.push(n),n=[],a="",o==="\r"&&r+1<e.length&&e[r+1]===`
`&&r++):a+=o}return(a||n.length>0)&&(n.push(a),t.push(n)),t}function co(e){if(e==null)return"";const t=String(e);return t.includes(",")||t.includes('"')||t.includes(`
`)||t.includes("\r")?'"'+t.replace(/"/g,'""')+'"':t}async function lm(){K("メンバー情報をエクスポート中...");try{const{data:e}=await C.from("app_users").select("*").order("created_at",{ascending:!1}),{data:t}=await C.from("user_groups").select("*"),{data:n}=await C.from("groups").select("*"),{data:a}=await C.from("user_attributes").select("*"),s=new Map(n.map(g=>[g.id,g.name])),r=new Map(a.map(g=>[g.id,g.name])),o=new Map(t.map(g=>[g.user_email,g.group_id]));let i=window.adminDelegations;if(!i){const{data:g}=await C.from("master_data").select("*").eq("key","ATTENDANCE_DELEGATIONS").single();i=g&&g.data?g.data:{},window.adminDelegations=i}const l=[["メールアドレス","氏名","役割","所属グループ名","ユーザー属性名","配車利用可(1/0)","成績利用可(1/0)","出欠利用可(1/0)","シミュレータ利用可(1/0)","Info利用可(1/0)","Info編集可(1/0)","代行入力先(カンマ区切りメールアドレス)","代行専用(1/0)","初期パスワード","削除(1/0)"]];e.forEach(g=>{const b=g.role==="admin"?"管理者":g.role==="leader"?"リーダー":"一般ユーザー",h=o.get(g.email),f=h&&s.get(h)||"",p=g.attribute_id&&r.get(g.attribute_id)||"",y=i[g.email]?i[g.email].join(","):"",v=g.email.endsWith("@local.dummy");l.push([g.email,g.name||"",b,f,p,g.can_use_dispatch!==!1?"1":"0",g.can_use_dashboard!==!1?"1":"0",g.can_use_attendance!==!1?"1":"0",g.can_use_simulator!==!1?"1":"0",g.can_use_info!==!1?"1":"0",g.can_edit_info===!0||g.role==="admin"||g.role==="leader"&&g.can_edit_info!==!1?"1":"0",y,v?"1":"0","","0"])});const u=l.map(g=>g.map(co).join(",")).join(`
`),c=new Blob([new Uint8Array([239,187,191]),u],{type:"text/csv;charset=utf-8;"}),m=document.createElement("a");m.href=URL.createObjectURL(c),m.download=`members_${new Date().toISOString().split("T")[0]}.csv`,m.click()}catch(e){console.error(e),alert("エクスポートに失敗しました: "+e.message)}finally{Y()}}async function cm(e){const t=e.target.files[0];if(!t)return;K("CSVファイルを解析中...");const n=new FileReader;n.onload=async a=>{try{const s=a.target.result,r=Xi(s);if(r.length<2){alert("有効なデータがありません。"),Y();return}const o=r[0].map(L=>L.trim()),i=o.indexOf("メールアドレス"),d=o.indexOf("氏名"),l=o.indexOf("役割"),u=o.indexOf("所属グループ名"),c=o.indexOf("ユーザー属性名"),m=o.findIndex(L=>L.includes("配車")),g=o.findIndex(L=>L.includes("成績")),b=o.findIndex(L=>L.includes("出欠")),h=o.findIndex(L=>L.includes("シミュレータ")),f=o.findIndex(L=>(L.includes("Info")||L.includes("インフォ"))&&!L.includes("編集")),p=o.findIndex(L=>(L.includes("Info")||L.includes("インフォ"))&&L.includes("編集")),y=o.findIndex(L=>L.includes("代行入力先")),v=o.findIndex(L=>L.includes("代行専用")),_=o.findIndex(L=>L.includes("初期パスワード")),k=o.findIndex(L=>L.includes("削除"));if(i===-1||d===-1){alert("「メールアドレス」および「氏名」列は必須です。"),Y();return}const{data:S}=await C.from("app_users").select("*"),{data:I}=await C.from("user_groups").select("*"),{data:w}=await C.from("groups").select("*"),{data:x}=await C.from("user_attributes").select("*");let E=window.adminDelegations;if(!E){const{data:L}=await C.from("master_data").select("*").eq("key","ATTENDANCE_DELEGATIONS").single();E=L&&L.data?L.data:{},window.adminDelegations=E}const $=new Map(w.map(L=>[L.name,L.id])),D=new Map(x.map(L=>[L.name,L.id])),O=new Map(S.map(L=>[L.email,L])),M=new Map(I.map(L=>[L.user_email,L.group_id])),N=[],F=[],T=[];for(let L=1;L<r.length;L++){const B=r[L];if(B.length<2)continue;const A=(B[d]||"").trim();if(!A)continue;let H=(B[i]||"").trim();const G=v!==-1?B[v]==="1"||B[v]==="true"||B[v]==="代行専用":!1,U=H.endsWith("@local.dummy"),V=G||U;if(H)V&&!U&&(H.includes("@")?H=H.split("@")[0]+"@local.dummy":H=H+"@local.dummy");else if(V)H=`dummy_${Date.now()}_${L}@local.dummy`;else continue;H=Ys(H);const R=(B[l]||"").trim();let J="user";R==="管理者"||R==="admin"?J="admin":(R==="リーダー"||R==="leader")&&(J="leader");const j=u!==-1?(B[u]||"").trim():"",se=j&&$.get(j)||null,ae=c!==-1?(B[c]||"").trim():"",fe=ae&&D.get(ae)||null,he=m!==-1?!(B[m]==="0"||B[m]==="false"):!0,Re=g!==-1?!(B[g]==="0"||B[g]==="false"):!0,ie=b!==-1?!(B[b]==="0"||B[b]==="false"):!0,nt=h!==-1?!(B[h]==="0"||B[h]==="false"):!0,Oe=f!==-1?!(B[f]==="0"||B[f]==="false"):!0,Dt=p!==-1?B[p]==="1"||B[p]==="true"||B[p]==="可":J==="admin"||J==="leader"&&!0,Pt=k!==-1?B[k]==="1"||B[k]==="削除":!1;let pt=null;y!==-1&&(pt=(B[y]||"").split(",").map(ft=>ft.trim()).filter(Boolean));let Ct="",gt=null;if(!V){const Fe=_!==-1?(B[_]||"").trim():"";if(O.has(H))Fe.length>=6&&(gt=Fe);else if(Fe.length>=6)Ct=Fe;else{const ft="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";let Z="pw-";for(let Ce=0;Ce<6;Ce++)Z+=ft.charAt(Math.floor(Math.random()*ft.length));Ct=Z}}const dt={email:H,name:A,role:J,group_id:se,group_name:j,attribute_id:fe,attribute_name:ae,can_use_dispatch:he,can_use_dashboard:Re,can_use_attendance:ie,can_use_simulator:nt,can_use_info:Oe,can_edit_info:Dt,delegations:pt,is_dummy:V,initial_password:gt!==null?gt:Ct},De=O.get(H);if(De)if(Pt)T.push(dt);else{const Fe=M.get(H)!==se,ft=De.role!==J,Z=De.name!==A,Ce=De.attribute_id!==fe,Ot=De.can_use_dispatch!==!1!==he,P=De.can_use_dashboard!==!1!==Re,z=De.can_use_attendance!==!1!==ie,_e=De.can_use_simulator!==!1!==nt,xe=De.can_use_info!==!1!==Oe,bt=De.can_edit_info===!0!==Dt;let Ye=!1;if(pt!==null){const ht=E[H]||[],Be=[...pt].sort().join(","),Ie=[...ht].sort().join(",");Be!==Ie&&(Ye=!0)}let Pn=!1;gt!==null&&(Pn=!0),(Fe||ft||Z||Ce||Ot||P||z||_e||xe||bt||Ye||Pn)&&F.push(dt)}else Pt||(dt.delegations===null&&(dt.delegations=[]),N.push(dt))}Y(),Qi("users",N,F,T,"メンバーCSVインポート確認")}catch(s){console.error(s),alert("CSVの解析に失敗しました: "+s.message),Y()}},n.readAsText(t)}async function um(){xn.type==="users"?await mm():xn.type==="events"&&typeof window.executeEventsImport=="function"&&await window.executeEventsImport()}async function mm(){K("インポートデータを保存中...");try{const{add:e,update:t,delete:n}=xn;let a=window.adminDelegations;if(!a){const{data:d}=await C.from("master_data").select("*").eq("key","ATTENDANCE_DELEGATIONS").single();a=d&&d.data?d.data:{},window.adminDelegations=a}if(n.length>0){const d=n.map(u=>u.email),{error:l}=await C.from("app_users").delete().in("email",d);if(l)throw l;d.forEach(u=>{delete window.adminDelegations[u]}),Object.keys(window.adminDelegations).forEach(u=>{window.adminDelegations[u]=(window.adminDelegations[u]||[]).filter(c=>!d.includes(c))}),await me("IMPORT_USERS_DELETE",`${n.length}件のユーザーをインポートで削除しました`)}if(e.length>0){const d=[];for(let m of e)if(!m.is_dummy)try{const g=window.supabase.createClient($a,Os,{auth:{persistSession:!1,autoRefreshToken:!1}}),{error:b}=await g.auth.signUp({email:m.email,password:m.initial_password});if(b)throw new Error(`Auth作成失敗: ${b.message}`)}catch(g){console.error(`Sign up error for ${m.email}:`,g),d.push(`${m.email}: ${g.message}`)}if(d.length>0&&!confirm(`一部のアカウント払い出し（Auth）に失敗しました。データベース登録を続行しますか？

エラー内容:
${d.join(`
`)}`))throw new Error("インポート処理を中断しました。");const l=e.map(m=>({email:m.email,name:m.name,role:m.role,attribute_id:m.attribute_id,can_use_dispatch:m.can_use_dispatch,can_use_dashboard:m.can_use_dashboard,can_use_attendance:m.can_use_attendance,can_use_simulator:m.can_use_simulator,can_use_info:m.can_use_info,can_edit_info:m.can_edit_info}));let{error:u}=await C.from("app_users").insert(l);if(u&&u.message&&u.message.includes("can_edit_info")){const m=l.map(b=>{const h={...b};return delete h.can_edit_info,h});u=(await C.from("app_users").insert(m)).error}if(u)throw u;const c=e.filter(m=>m.group_id).map(m=>({user_email:m.email,group_id:m.group_id}));if(c.length>0){const{error:m}=await C.from("user_groups").insert(c);if(m)throw m}e.forEach(m=>{m.delegations&&(window.adminDelegations[m.email]=m.delegations)}),await me("IMPORT_USERS_ADD",`${e.length}件のユーザーをインポートで追加しました`)}if(t.length>0){const d=[];for(let l of t){if(l.initial_password)try{const{error:g}=await C.rpc("admin_update_user_password",{user_email:l.email,new_password:l.initial_password});if(g)throw g;await me("ADMIN_CHANGE_PASSWORD",`ユーザー「${l.email}」のパスワードをインポートで変更しました`)}catch(g){console.error(`Failed to update password for ${l.email}:`,g),d.push(`${l.email}: ${g.message}`)}const u={name:l.name,role:l.role,attribute_id:l.attribute_id,can_use_dispatch:l.can_use_dispatch,can_use_dashboard:l.can_use_dashboard,can_use_attendance:l.can_use_attendance,can_use_simulator:l.can_use_simulator,can_use_info:l.can_use_info,can_edit_info:l.can_edit_info};let{error:c}=await C.from("app_users").update(u).eq("email",l.email);if(c&&c.message&&c.message.includes("can_edit_info")){const g={...u};delete g.can_edit_info,c=(await C.from("app_users").update(g).eq("email",l.email)).error}if(c)throw c;const{data:m}=await C.from("user_groups").select("*").eq("user_email",l.email);if(l.group_id)if(m&&m.length>0){const{error:g}=await C.from("user_groups").update({group_id:l.group_id}).eq("user_email",l.email);if(g)throw g}else{const{error:g}=await C.from("user_groups").insert([{user_email:l.email,group_id:l.group_id}]);if(g)throw g}else if(m&&m.length>0){const{error:g}=await C.from("user_groups").delete().eq("user_email",l.email);if(g)throw g}l.delegations!==null&&(window.adminDelegations[l.email]=l.delegations)}d.length>0&&alert(`一部のパスワード更新に失敗しました。詳細は開発者コンソールを確認してください。

失敗したユーザー:
${d.join(`
`)}`),await me("IMPORT_USERS_UPDATE",`${t.length}件のユーザーをインポートで更新しました`)}const{error:s}=await C.from("master_data").upsert({key:"ATTENDANCE_DELEGATIONS",data:window.adminDelegations});if(s)throw s;let r="インポートが完了しました。";const o=e.filter(d=>!d.is_dummy),i=t.filter(d=>d.initial_password);(o.length>0||i.length>0)&&(r+=`

【アカウントのログイン情報・変更内容】`,o.length>0&&(r+=`
[新規アカウントの仮パスワード]`,o.forEach(d=>{r+=`
氏名: ${d.name}
ログインID: ${Zn(d.email)}
仮パスワード: ${d.initial_password}
------------------------`})),i.length>0&&(r+=`
[更新アカウントの新パスワード]`,i.forEach(d=>{r+=`
氏名: ${d.name}
ログインID: ${Zn(d.email)}
新パスワード: ${d.initial_password}
------------------------`})),r+=`

※上記情報をコピーし、対象のユーザーへお伝えください。`),alert(r),qs(),await ye()}catch(e){console.error(e),alert("保存に失敗しました: "+e.message)}finally{Y()}}window.showCSVConfirmModal=Qi;window.closeCSVConfirmModal=qs;window.parseCSV=Xi;window.escapeCSV=co;function pm(){const n=[["メールアドレス","氏名","役割","所属グループ名","ユーザー属性名","配車利用可(1/0)","成績利用可(1/0)","出欠利用可(1/0)","代行入力先(カンマ区切りメールアドレス)","代行専用(1/0)","初期パスワード","削除(1/0)"],["sample_parent@example.com","山田 太郎","一般ユーザー","選手・保護者","A軍","1","1","1","sample_child1@example.com,sample_child2@example.com","0","tempPw123","0"],["sample_child1@example.com","山田 一郎","一般ユーザー","選手・保護者","A軍","1","0","1","","0","tempPw123","0"],["sample_child2@example.com","山田 二郎","一般ユーザー","選手・保護者","A軍","1","0","1","","0","tempPw123","0"],["","代行専用の子ども","一般ユーザー","選手・保護者","A軍","0","0","1","","1","","0"]].map(r=>r.map(co).join(",")).join(`
`),a=new Blob([new Uint8Array([239,187,191]),n],{type:"text/csv;charset=utf-8;"}),s=document.createElement("a");s.href=URL.createObjectURL(a),s.download="members_sample.csv",s.click()}const gm=Object.freeze(Object.defineProperty({__proto__:null,get csvImportState(){return xn},get currentUser(){return X},get currentUserRole(){return Qe},forceHideLoading:yt,goToUsersAdmin:Wi,hideLoading:Y,logAction:me,openChangePasswordModal:ro,showLoading:K,supabaseClient:C,switchAuthScreen:re,withLoading:qe},Symbol.toStringTag,{value:"Module"}));
