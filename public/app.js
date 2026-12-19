const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const toggle=$('.menu-toggle'), nav=$('#nav');
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));toggle.setAttribute('aria-label',open?'Открыть меню':'Закрыть меню');nav.classList.toggle('open',!open)});
$$('#nav a').forEach(a=>a.addEventListener('click',()=>{toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Открыть меню');nav.classList.remove('open')}));
let area=$('#area'), range=$('#area-range');
const rate={comfort:[18000,23000],capital:[21000,27000],design:[29000,38000]};
const planNames={comfort:'Ремонт под ключ',capital:'Капитальный ремонт',design:'Дизайнерский ремонт'};
const currency=new Intl.NumberFormat('ru-RU');
const getArea=()=>Math.min(200,Math.max(20,Number(area.value)||20));
function calc(){let m2=getArea(),plan=$('input[name=plan]:checked').value,old=$('input[name=property]:checked').value==='old';const [low,high]=rate[plan].map(r=>Math.round(r*m2*(old?1.12:1)/1000)*1000);$('#total').textContent=currency.format(low)+' – '+currency.format(high)+' ₽';return plan}
range.addEventListener('input',()=>{area.value=range.value;calc()});
area.addEventListener('input',()=>{if(area.value!==''){range.value=getArea();calc()}});
area.addEventListener('change',()=>{area.value=getArea();range.value=area.value;calc()});
$$('.calculator input[type=radio]').forEach(x=>x.addEventListener('change',calc));
$$('.service-btn').forEach(b=>b.addEventListener('click',()=>{const plan=b.dataset.plan;$('input[name=plan][value='+plan+']').checked=true;if(plan==='capital')$('input[name=property][value=old]').checked=true;else $('input[name=property][value=new]').checked=true;calc();$('#calculator').scrollIntoView()}));
$('#calc-contact').addEventListener('click',()=>{$('select[name=interest]').value=planNames[calc()]});
const concepts=[
{title:'Тёплый минимализм',file:'hero',desc:'Естественные оттенки, фактурный камень, глубокий тон дерева и мягкий текстиль. Концепция гостиной для спокойной повседневной жизни.'},
{title:'Графичный акцент',file:'kitchen',desc:'Выразительное сочетание тёмного дерева, светлого камня и лаконичной встроенной мебели. Концепция кухни с открытым обеденным пространством.'},
{title:'Тихая роскошь',file:'bedroom',desc:'Натуральное дерево, мягкая обивка и спокойное освещение. Концепция спальни, в которой важны тактильность и комфорт.'}
];
const dialog=$('#project-dialog');
$$('.view-project').forEach(b=>b.addEventListener('click',()=>{const p=concepts[Number(b.dataset.project)];$('#dialog-image').src='images/'+p.file+'.webp';$('#dialog-image').alt=p.title;$('#dialog-title').textContent=p.title;$('#dialog-description').textContent=p.desc;dialog.showModal()}));
$('.close-dialog').addEventListener('click',()=>dialog.close());
$('#dialog-cta').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
$('#lead-form button[type=submit]').disabled=false;
$('#lead-form').addEventListener('submit',e=>{e.preventDefault();const status=$('.form-status');status.hidden=false;status.textContent='Демонстрация выполнена. Данные не отправлены.';e.target.reset()});
calc();
