const pages = document.querySelectorAll('.page');
const bgm = document.getElementById('bgm');
const musicBtn = document.getElementById('musicBtn');
let z = 20;

const memories = [
  { src:'assets/images/popup1.jpg', title:'family_file_01.jpg' },
  { src:'assets/images/popup2.jpg', title:'xie_team_02.png' },
  { src:'assets/images/popup3.jpg', title:'happy_home_03.jpeg' },
  { src:'assets/images/popup4.jpg', title:'love_backup_04.jpg' },
  { src:'assets/images/popup5.jpg', title:'shiny_day_05.png' },
  { src:'assets/images/popup6.jpg', title:'do_not_delete_06.jpg' },
  { src:'assets/images/popup7.jpg', title:'warm_memory_07.jpeg' },
  { src:'assets/images/popup8.jpg', title:'family_love_08.jpg' },
  { src:'assets/images/popup9.jpg', title:'xiejia_archive_09.png' },
  { src:'assets/images/popup10.jpg', title:'forever_saved_10.jpg' }
];

const positions = [
  {left: 16, top: 96, width: 255, rot: '-4deg'},
  {left: 104, top: 154, width: 250, rot: '3deg'},
  {left: 28, top: 230, width: 240, rot: '5deg'},
  {left: 132, top: 278, width: 255, rot: '-3deg'},
  {left: 20, top: 342, width: 258, rot: '-1deg'},
  {left: 95, top: 390, width: 248, rot: '4deg'},
  {left: 42, top: 138, width: 245, rot: '1deg'},
  {left: 118, top: 222, width: 250, rot: '-5deg'},
  {left: 52, top: 300, width: 252, rot: '2deg'},
  {left: 110, top: 360, width: 245, rot: '-2deg'}
];

function showPage(id){
  pages.forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if(id === 'popupRoom') startPopups();
}

setTimeout(()=> showPage('home'), 2600);

document.querySelectorAll('[data-target]').forEach(btn=>{
  btn.addEventListener('click',()=>{
    showPage(btn.dataset.target);
    try { bgm.play(); } catch(e) {}
  });
});

musicBtn.addEventListener('click',()=>{
  if(bgm.paused){ bgm.play(); musicBtn.textContent='♫'; }
  else { bgm.pause(); musicBtn.textContent='♪'; }
});

function startPopups(){
  const stage = document.getElementById('popupStage');
  stage.innerHTML = '';
  memories.forEach((m,i)=>{
    setTimeout(()=> createPopup(m, positions[i]), i * 420 + 180);
  });
}

function createPopup(m,pos){
  const stage = document.getElementById('popupStage');
  const win = document.createElement('div');
  win.className='popup-window';
  win.style.left = pos.left + 'px';
  win.style.top = pos.top + 'px';
  win.style.width = pos.width + 'px';
  win.style.setProperty('--rot', pos.rot);
  win.innerHTML = `<div class="popup-bar"><span>${m.title}</span><button class="popup-close">×</button></div><img src="${m.src}" alt="${m.title}" />`;
  stage.appendChild(win);

  win.addEventListener('pointerdown', e=>{
    win.style.zIndex = ++z;
    const startX = e.clientX, startY = e.clientY;
    const rect = win.getBoundingClientRect();
    function move(ev){
      win.style.left = rect.left + ev.clientX - startX + 'px';
      win.style.top = rect.top + ev.clientY - startY + 'px';
    }
    function up(){
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
    }
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
  });

  win.querySelector('.popup-close').addEventListener('click', e=>{
    e.stopPropagation();
    win.remove();
  });
}

document.getElementById('closeAll').addEventListener('click',()=> showPage('home'));

const form = document.getElementById('messageForm');
const input = document.getElementById('messageInput');
const cloud = document.getElementById('messageCloud');
const saved = JSON.parse(localStorage.getItem('familyLoveMessages') || '[]');
saved.forEach(addBubble);

form.addEventListener('submit', e=>{
  e.preventDefault();
  const text = input.value.trim();
  if(!text) return;
  saved.push(text);
  localStorage.setItem('familyLoveMessages', JSON.stringify(saved));
  addBubble(text);
  input.value='';
});

function addBubble(text){
  const b = document.createElement('div');
  b.className='message-bubble';
  b.textContent=text;
  b.style.left = (20 + Math.random()*55) + '%';
  b.style.top = (260 + Math.random()*210) + 'px';
  cloud.appendChild(b);
}
