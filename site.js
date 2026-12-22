'use strict';
const get = id => document.getElementById(id);
const menu = get('menu'), nav = get('nav');
function toggle(open) {
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
}
menu.onclick = () => toggle(!nav.classList.contains('open'));
document.addEventListener('click',e => { if (!menu.contains(e.target)) toggle(false); });
document.addEventListener('keydown',e => {
  if (e.key==='Escape' && nav.classList.contains('open')) { toggle(false); menu.focus(); }
});
document.addEventListener('focusin',e => { if(!nav.contains(e.target) && e.target!==menu) toggle(false); });

const screens = [...document.querySelectorAll('[data-img]')];
const dialog = document.querySelector('dialog');
let current = 0;
function display(step, enlarge=false) {
  const index = (current+step+screens.length)%screens.length;
  const item = screens[index], {img,screen} = item.dataset;
  const name = item.closest('article').querySelector('h3').textContent;
  if (enlarge) {
    get('large').src=img;
    get('large').alt=screen;
    get('title').textContent=name+' · '+screen;
    dialog.showModal();
  } else {
    current=index;
    get('shot').src=img;
    get('shot').alt=screen;
    get('caption').textContent=name;
    get('zoom').setAttribute('aria-label','Ampliar tela de '+name);
  }
}
screens.forEach((b,i)=>b.onclick=()=>display(i-current,true));
get('zoom').onclick=()=>display(0,true);
get('back').onclick=()=>display(-1);
get('next').onclick=()=>display(1);
get('close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close();};
display(0);

const offer=get('offer'), period=get('period'), intent=get('intent');
const brl=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
const prices=[...document.querySelectorAll('.price')];
function total(option) {
  return brl.format(Number(option.dataset.price)*(period.selectedIndex?10:1)/100)
    +(period.selectedIndex?' / ano':' / mês');
}
function refresh(){
  document.querySelectorAll('.cycle button').forEach(b=>
    b.setAttribute('aria-pressed',String(Number(b.value)===period.selectedIndex)));
  prices.forEach(el=>{
    el.querySelector('.monthly').hidden=period.selectedIndex===1;
    el.querySelector('.annual').hidden=period.selectedIndex===0;
  });
  const choice=offer.selectedOptions[0];
  const action={
    teste:'Quero solicitar 7 dias grátis, sem cartão e sem cobrança automática.',
    contratar:'Quero conversar sobre a contratação.',
    ajuda:'Quero tirar uma dúvida.',
    fundadores:'Quero consultar as condições para Clientes Fundadores.'
  }[intent.value];
  const subject=offer.value===''?'Preciso de orientação para escolher.':
    choice.text+' · '+total(choice)+'.';
  const message='Olá, Loja de IA! '+action+' '+subject;
  get('message').textContent=message;
  get('wa').href='https://wa.me/5534992479710?text='+encodeURIComponent(message);
}
document.querySelectorAll('.cycle').forEach(group=>{
  ['Mensal','Anual'].forEach((name,i)=>{
    const b=document.createElement('button');
    b.textContent=name;
    b.value=i;
    b.onclick=()=>{period.selectedIndex=i;refresh();};
    group.append(b);
  });
});
for (const input of [offer,period,intent]) input.onchange=refresh;
document.querySelectorAll('[data-plan],[data-action]').forEach(a=>a.onclick=()=>{
  if(a.dataset.plan!==undefined) offer.value=a.dataset.plan;
  intent.value=a.dataset.action||'contratar';
  refresh();
});
get('config').hidden=false;
refresh();

const pan=document.querySelector('.pan');
function magnify(on){
  pan.classList.toggle('full',on);
  get('scale').setAttribute('aria-pressed',String(on));
  get('scale').textContent=on?'Ajustar à janela':'Ampliar detalhes';
  pan.scrollTo(0,0);
}
get('scale').onclick=()=>magnify(!pan.classList.contains('full'));
dialog.onclose=()=>magnify(false);
