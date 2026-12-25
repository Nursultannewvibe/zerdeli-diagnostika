(function(){var s=document.currentScript;s.insertAdjacentHTML('beforebegin',"<div id=\"loginBox\" class=\"login\" hidden>\n  <h2>\u041c\u0435\u0433\u0430 Zerdeli \u00b7 \u0430\u0434\u043c\u0438\u043d\u043a\u0430</h2>\n  <input id=\"lphone\" type=\"tel\" inputmode=\"tel\" placeholder=\"\u041d\u043e\u043c\u0435\u0440 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430: 8 7__ ___ __ __\" autocomplete=\"username\">\n  <input id=\"key\" type=\"password\" inputmode=\"numeric\" placeholder=\"\u041f\u0430\u0440\u043e\u043b\u044c\" autocomplete=\"current-password\">\n  <button id=\"enter\">\u0412\u043e\u0439\u0442\u0438</button>\n  <div class=\"err\" id=\"lerr\"></div>\n</div>\n\n<div id=\"app\" hidden>\n  <header>\n    <h1>\u2744\ufe0f <b>\u0422\u0435\u0433\u0456\u043d \u043c\u0430\u0442\u0435\u043c\u0430\u0442\u0438\u043a\u0430 \u043a\u0443\u0440\u0441\u044b</b> \u00b7 \u041c\u0435\u0433\u0430, \u0420\u043e\u0437\u044b\u0431\u0430\u043a\u0438\u0435\u0432 247/1</h1>\n    <div class=\"hb\"><button id=\"reload\">\u21bb \u041e\u0431\u043d\u043e\u0432\u0438\u0442\u044c</button><button id=\"csv\">\u2b07 Excel (CSV)</button><button id=\"out\">\u0412\u044b\u0439\u0442\u0438</button></div>\n  </header>\n  <div class=\"main\">\n    <div class=\"kpi\" id=\"kpi\"></div>\n    <div class=\"filters\">\n      <input id=\"q\" placeholder=\"\u041f\u043e\u0438\u0441\u043a \u043f\u043e \u0424\u0418\u041e, \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0443 \u0438\u043b\u0438 \u0448\u043a\u043e\u043b\u0435\">\n      <div class=\"chips\" id=\"gf\"><button data-g=\"\" class=\"on\">\u0412\u0441\u0435 \u043a\u043b\u0430\u0441\u0441\u044b</button><button data-g=\"2\">2 \u043a\u043b</button><button data-g=\"3\">3 \u043a\u043b</button><button data-g=\"4\">4 \u043a\u043b</button></div>\n      <div class=\"chips\" id=\"lf\"><button data-l=\"\" class=\"on\">\u041e\u0431\u0430 \u044f\u0437\u044b\u043a\u0430</button><button data-l=\"kz\">\u049a\u0430\u0437\u0430\u049b\u0448\u0430</button><button data-l=\"ru\">\u0420\u0443\u0441\u0441\u043a\u0438\u0439</button></div>\n      <select id=\"sf\"><option value=\"\">\u0412\u0441\u0435 \u0441\u0442\u0430\u0442\u0443\u0441\u044b</option></select>\n    </div>\n    <p class=\"small\" id=\"grp\" style=\"margin-bottom:8px\"></p>\n    <table><thead><tr><th>#</th><th>\u0414\u0430\u0442\u0430</th><th>\u0424\u0418\u041e \u0440\u0435\u0431\u0451\u043d\u043a\u0430</th><th>\u041a\u043b\u0430\u0441\u0441</th><th>\u0413\u0440\u0443\u043f\u043f\u0430</th><th>\u0428\u043a\u043e\u043b\u0430</th><th>\u0422\u0435\u043b\u0435\u0444\u043e\u043d</th><th>\u0421\u0442\u0430\u0442\u0443\u0441</th><th>\u041a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0439</th><th>\u0418\u0441\u0442\u043e\u0447\u043d\u0438\u043a</th></tr></thead><tbody id=\"tb\"></tbody></table>\n    <p class=\"small\" style=\"margin-top:10px\" id=\"upd\"></p>\n  </div>\n</div>\n\n");})();

(()=>{
const SCRIPT_URL='https://script.google.com/macros/s/AKfycbyF8vFinu1CtOk2Oa5IU-GTCsLKVY7cwr-amiDn7X6re-mekeqhxzFzL8wYPcIO4k5y/exec';
const BRANCH='mega',SKEY='zmega_key',GRADES=['2','3','4'];
const STATUSES=['Не звонили','Подтвердил','Добавлен в группу','Не берёт трубку','Отказ','Перезвонить'];
const LN={kz:'Қазақша',ru:'Русский','':'—'};
let KEY='',DATA=[],G='',LG='';
const $=id=>document.getElementById(id);
const ss={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};
STATUSES.forEach(s=>$('sf').insertAdjacentHTML('beforeend',`<option>${s}</option>`));
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
async function load(){
  $('upd').textContent='Загрузка…';
  try{const r=await fetch(SCRIPT_URL+'?action=list&branch='+BRANCH+'&key='+encodeURIComponent(KEY));const j=await r.json();
    if(!j.ok){if(j.error==='auth'){ss.del(SKEY);showLogin('Неверный номер или пароль');}return false;}
    DATA=j.list.reverse();render();$('upd').textContent='Обновлено: '+new Date().toLocaleTimeString('ru-RU');return true;
  }catch(e){$('upd').textContent='Ошибка загрузки. Проверьте интернет и нажмите «Обновить».';return false;}
}
function filtered(){const q=$('q').value.trim().toLowerCase(),qd=q.replace(/\D/g,''),s=$('sf').value;
  return DATA.filter(r=>(!G||r.grade===G)&&(!LG||r.lang===LG)&&(!s||r.status===s)&&(!q||r.name.toLowerCase().includes(q)||r.school.toLowerCase().includes(q)||(qd&&r.phone.replace(/\D/g,'').includes(qd))));}
function render(){
  const cnt=(g,l)=>DATA.filter(r=>r.grade===g&&(!l||r.lang===l)).length,st=s=>DATA.filter(r=>r.status===s).length;
  $('kpi').innerHTML=`<div><b>${DATA.length}</b><span>Всего заявок</span></div>`+GRADES.map(g=>`<div><b>${cnt(g)}</b><span>${g} класс · қаз ${cnt(g,'kz')} / рус ${cnt(g,'ru')}</span></div>`).join('')+`<div><b>${st('Не звонили')}</b><span>Не звонили</span></div>`;
  const rows=filtered();
  $('grp').textContent=(G&&LG)?`Группа: ${G} класс · ${LN[LG]} — ${rows.length} детей. Кнопка «Excel» скачает только эту группу.`:'Выберите класс и язык, чтобы увидеть одну группу.';
  if(!rows.length){$('tb').innerHTML='<tr><td colspan="10" class="empty">Нет заявок по фильтру</td></tr>';return;}
  $('tb').innerHTML=rows.map((r,i)=>{const d=new Date(r.date),wa=r.phone.replace(/\D/g,'');
    return `<tr data-id="${esc(r.id)}">
      <td data-h="#">${rows.length-i}</td>
      <td data-h="Дата" class="small">${isNaN(d)?esc(r.date):d.toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}</td>
      <td data-h="ФИО"><b>${esc(r.name)}</b></td>
      <td data-h="Класс"><span class="g">${esc(r.grade)}</span></td>
      <td data-h="Группа">${esc(LN[r.lang]||'—')}</td>
      <td data-h="Школа">${esc(r.school||'—')}</td>
      <td data-h="Телефон" class="ph"><a href="tel:+${wa}">${esc(r.phone)}</a><a class="wa" target="_blank" href="https://wa.me/${wa}">WA</a></td>
      <td data-h="Статус"><select class="st${STATUSES.indexOf(r.status)}">${STATUSES.map(s=>`<option${s===r.status?' selected':''}>${s}</option>`).join('')}</select><span class="saved"></span></td>
      <td data-h="Комментарий"><input value="${esc(r.comment)}" placeholder="—"></td>
      <td data-h="Источник" class="small">${esc(r.source)}</td></tr>`}).join('');
}
async function save(id,patch,tr){const r=DATA.find(x=>x.id===id);Object.assign(r,patch);const mark=tr.querySelector('.saved');if(mark)mark.textContent='…';
  let ok=false;
  try{const res=await fetch(SCRIPT_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({action:'status',branch:BRANCH,key:KEY,id},patch))});const j=await res.json();ok=!!j.ok;}catch(e){}
  const m=document.querySelector(`tr[data-id="${id}"] .saved`);if(m){m.textContent=ok?'✓':'✗ не сохранено';if(ok)setTimeout(()=>{if(m.textContent==='✓')m.textContent=''},1500);}}
$('tb').addEventListener('change',e=>{const tr=e.target.closest('tr');if(!tr)return;const id=tr.dataset.id;
  if(e.target.tagName==='SELECT'){e.target.className='st'+STATUSES.indexOf(e.target.value);save(id,{status:e.target.value},tr);}
  else if(e.target.tagName==='INPUT')save(id,{comment:e.target.value},tr);});
$('q').oninput=render;$('sf').onchange=render;
$('gf').onclick=e=>{const b=e.target.closest('button');if(!b)return;G=b.dataset.g;document.querySelectorAll('#gf button').forEach(x=>x.classList.toggle('on',x===b));render();};
$('lf').onclick=e=>{const b=e.target.closest('button');if(!b)return;LG=b.dataset.l;document.querySelectorAll('#lf button').forEach(x=>x.classList.toggle('on',x===b));render();};
$('reload').onclick=load;
$('out').onclick=()=>{ss.del(SKEY);KEY='';showLogin('');};
$('csv').onclick=()=>{const h=['ID','Дата','ФИО ребёнка','Класс','Группа','Школа','Телефон','Статус','Комментарий','Источник'];
  const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
  const csv='\ufeff'+[h.map(q).join(';')].concat(filtered().map(r=>[r.id,new Date(r.date).toLocaleString('ru-RU'),r.name,r.grade,LN[r.lang]||'',r.school,r.phone,r.status,r.comment,r.source].map(q).join(';'))).join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download='kurs-mega'+(G?'-'+G+'kl':'')+(LG?'-'+LG:'')+'.csv';a.click();};
function showLogin(msg){$('app').hidden=true;$('loginBox').hidden=false;$('lerr').textContent=msg||'';}
function ph11(v){let d=v.replace(/\D/g,'');if(d[0]==='8')d='7'+d.slice(1);if(d.length===10)d='7'+d;return d;}
async function enter(){const p=ph11($('lphone').value),k=$('key').value.trim();if(p.length!==11||!k){$('lerr').textContent='Введите номер и пароль';return;}KEY=p+':'+k;if(await load()){ss.set(SKEY,KEY);$('loginBox').hidden=true;$('app').hidden=false;}}
$('enter').onclick=enter;$('key').onkeydown=e=>{if(e.key==='Enter')enter()};$('lphone').onkeydown=e=>{if(e.key==='Enter')$('key').focus()};
setInterval(()=>{if(!$('app').hidden&&document.visibilityState==='visible'&&!document.activeElement.matches('td input,td select'))load()},60000);
KEY=ss.get(SKEY)||'';
if(KEY){load().then(ok=>{if(ok){$('loginBox').hidden=true;$('app').hidden=false}else showLogin('')});}else showLogin('');
})();

(()=>{const G='Выберите класс — кнопка «Excel» скачает список этого класса.';const fix=()=>{document.querySelectorAll('#kpi span').forEach(s=>{const t=s.textContent.replace(/ · қаз .*$/,'');if(t!==s.textContent)s.textContent=t});const g=document.getElementById('grp');if(g&&g.textContent!==G&&/язык/.test(g.textContent))g.textContent=G};setInterval(fix,300);})();