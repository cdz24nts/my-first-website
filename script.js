const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const cart = [];
const money = n => '₸ ' + n.toLocaleString('ru-RU');
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2100)}
function renderCart(){
  $('#cartCount').textContent=cart.length;
  $('#cartItems').innerHTML=cart.length?cart.map((x,i)=>`<div class="cart-row"><span>${x.name}</span><span>${money(x.price)} <button data-remove="${i}">✕</button></span></div>`).join(''):'<p class="empty-cart">Пока здесь пусто. Добавь свою первую игру.</p>';
  $('#cartTotal').textContent=money(cart.reduce((s,x)=>s+x.price,0));
}
$$('.add-btn').forEach(b=>b.addEventListener('click',()=>{cart.push({name:b.dataset.name,price:Number(b.dataset.price)});renderCart();toast('Игра добавлена в корзину')}));
$('#cartItems').addEventListener('click',e=>{const i=e.target.dataset.remove;if(i!==undefined){cart.splice(Number(i),1);renderCart()}});
function cartToggle(open){$('#cartPanel').classList.toggle('open',open);$('#overlay').classList.toggle('show',open)}
$('#cartOpen').onclick=()=>cartToggle(true);$('#cartClose').onclick=()=>cartToggle(false);$('#overlay').onclick=()=>cartToggle(false);
$('#checkout').onclick=()=>toast(cart.length?'Это демо-магазин: оплата пока не подключена':'Сначала добавь игру в корзину');
$$('.filter').forEach(b=>b.addEventListener('click',()=>{if(!b.dataset.filter)return;$$('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');$$('.game-card').forEach(c=>c.style.display=b.dataset.filter==='all'||c.dataset.category===b.dataset.filter?'':'none')}));
$('#secretDot').onclick=()=>$('#secretModal').classList.add('show');
$$('[data-close]').forEach(b=>b.onclick=()=>$('#secretModal').classList.remove('show'));
$('#rickButton').onclick=()=>{$('#secretModal').classList.remove('show');$('#rickOverlay').classList.add('show')};
$('#rickClose').onclick=()=>$('#rickOverlay').classList.remove('show');
// A barely visible sticker appears after a little browsing. Click it to reveal the maze.
let scrollCount=0;window.addEventListener('scroll',()=>{scrollCount++;if(scrollCount>5)$('#glitchSticker').classList.add('visible')},{passive:true});
$('#glitchSticker').addEventListener('click',()=>{$('#mazeModal').classList.add('show');drawMaze()});
$('#mazeClose').onclick=()=>$('#mazeModal').classList.remove('show');
$('#scareClose').onclick=()=>$('#jumpscare').classList.remove('show');

// Small fixed maze; player moves with arrows or WASD.
const canvas=$('#mazeCanvas'),ctx=canvas.getContext('2d'),cell=40;
const maze=[
[1,1,1,1,1,1,1,1,1],
[1,0,0,0,1,0,0,0,1],
[1,1,1,0,1,0,1,0,1],
[1,0,0,0,0,0,1,0,1],
[1,0,1,1,1,1,1,0,1],
[1,0,0,0,0,0,0,0,1],
[1,1,1,0,1,1,1,0,1],
[1,0,0,0,1,0,0,0,1],
[1,1,1,1,1,1,1,1,1]
];
let player={x:1,y:1},exit={x:7,y:7},won=false;
function drawMaze(){
 ctx.clearRect(0,0,360,360);
 maze.forEach((row,y)=>row.forEach((v,x)=>{ctx.fillStyle=v?'#293044':'#101522';ctx.fillRect(x*cell,y*cell,cell-1,cell-1)}));
 ctx.fillStyle='#c6ff4d';ctx.fillRect(exit.x*cell+9,exit.y*cell+9,22,22);
 ctx.fillStyle='#50f59a';ctx.fillRect(player.x*cell+9,player.y*cell+9,22,22);
}
function move(dx,dy){if(!$('#mazeModal').classList.contains('show')||won)return;const nx=player.x+dx,ny=player.y+dy;if(maze[ny]?.[nx]===0){player={x:nx,y:ny};drawMaze();if(nx===exit.x&&ny===exit.y){won=true;setTimeout(()=>{$('#mazeModal').classList.remove('show');$('#jumpscare').classList.add('show');playScare()},250)}}}
window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();const moves={arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0]};if(moves[k]){e.preventDefault();move(...moves[k])}});
function resetMaze(){player={x:1,y:1};won=false;drawMaze()}$('#mazeReset').onclick=resetMaze;
function playScare(){try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const ac=new AC(),osc=ac.createOscillator(),gain=ac.createGain();osc.type='sawtooth';osc.frequency.setValueAtTime(90,ac.currentTime);osc.frequency.exponentialRampToValueAtTime(900,ac.currentTime+.25);gain.gain.setValueAtTime(.0001,ac.currentTime);gain.gain.exponentialRampToValueAtTime(.16,ac.currentTime+.04);gain.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.65);osc.connect(gain);gain.connect(ac.destination);osc.start();osc.stop(ac.currentTime+.66)}catch(e){}}
drawMaze();