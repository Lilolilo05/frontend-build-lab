import './style.css';
import { message } from './message.js';
const key='focus-lab-tasks';
let tasks=[]; try { const saved=JSON.parse(localStorage.getItem(key)||'[]'); if(Array.isArray(saved)) tasks=saved.filter(t=>typeof t.text==='string' && typeof t.done==='boolean'); } catch { tasks=[]; }
let filter='all';
const app=document.querySelector('#app');
app.innerHTML=`<main><header><span class="tag">ЛАБОРАТОРИЯ СБОРКИ</span><h1>Фокус</h1><p id="message"></p></header><form id="form"><label for="task">Новая задача</label><div class="row"><input id="task" maxlength="120" placeholder="Например, изучить HMR" required><button>Добавить</button></div></form><section><div class="sectionhead"><h2>Задачи</h2><button id="report" class="secondary">Показать статистику</button></div><p id="stats" aria-live="polite"></p><nav aria-label="Фильтр задач"><button data-filter="all">Все</button><button data-filter="open">Активные</button><button data-filter="done">Готовые</button></nav><ul id="list"></ul><p id="empty">Задач пока нет. Добавьте первую.</p></section><footer>Данные хранятся в этом браузере · статистика загружается по запросу</footer></main>`;
const $=s=>app.querySelector(s);
function render(){localStorage.setItem(key,JSON.stringify(tasks)); const list=$('#list'); list.replaceChildren(); tasks.forEach((task,i)=>{if(filter==='open'&&task.done||filter==='done'&&!task.done)return; const li=document.createElement('li'); const checkbox=document.createElement('input'); checkbox.type='checkbox';checkbox.checked=task.done;checkbox.setAttribute('aria-label','Отметить задачу: '+task.text);checkbox.onchange=()=>{task.done=checkbox.checked;render()};const text=document.createElement('span');text.textContent=task.text;if(task.done)text.className='done';const remove=document.createElement('button');remove.textContent='Удалить';remove.className='remove';remove.onclick=()=>{tasks.splice(i,1);render()};li.append(checkbox,text,remove);list.append(li)});$('#empty').hidden=list.children.length>0;$('#empty').textContent=tasks.length?'Нет задач для выбранного фильтра.':'Задач пока нет. Добавьте первую.';app.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));$('#stats').textContent='';}
$('#message').textContent=message;
$('#form').onsubmit=e=>{e.preventDefault();const input=$('#task');const text=input.value.trim();if(!text)return;tasks.push({text,done:false});input.value='';filter='all';render();input.focus()};
app.querySelector('nav').onclick=e=>{if(e.target.dataset.filter){filter=e.target.dataset.filter;render()}};
$('#report').onclick=async()=>{try{const {summary}=await import('./report.js');$('#stats').textContent=summary(tasks)}catch{$('#stats').textContent='Не удалось загрузить статистику.'}};
if(import.meta.hot) import.meta.hot.accept('./message.js',mod=>{if(mod) $('#message').textContent=mod.message});
if(import.meta.webpackHot) import.meta.webpackHot.accept('./message.js',()=>{$('#message').textContent=message});
render();
