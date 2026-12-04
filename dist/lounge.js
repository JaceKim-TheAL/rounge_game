/* LOUNGE 게임 모음: 2048, 사다리게임, 테트리스, 플래피버드, 아가리오
   사용법: <div id="lounge-tabs"></div><div id="lounge-stage"></div> 를 만들고
   Lounge.open() 호출 (다른 메뉴로 이동할 때는 Lounge.close()) */
const Lounge=(()=>{
const G={};let cl=[],inited=false,stage,tabs;
const on=(t,e,f)=>{t.addEventListener(e,f);cl.push(()=>t.removeEventListener(e,f))};
const every=(f,ms)=>{const i=setInterval(f,ms);cl.push(()=>clearInterval(i))};
const el=(m,t,h)=>{const e=document.createElement(t);if(h!=null)e.innerHTML=h;m.append(e);return e};
const cv=(m,w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;c.className='lg-cv';m.append(c);return c};
const R=n=>Math.random()*n;
const arrows=e=>{if(e.key.startsWith('Arrow')||e.key==' ')e.preventDefault()};

G['2048']=m=>{let b=Array(16).fill(0),s=0;const sc=el(m,'p',''),g=el(m,'div');g.className='lg-g';
 el(m,'p','방향키 / 스와이프로 타일을 합치세요');
 const add=()=>{let e=[];b.forEach((v,i)=>v||e.push(i));if(e.length)b[e[R(e.length)|0]]=Math.random()<.9?2:4};
 const draw=()=>{g.innerHTML=b.map(v=>`<i style="background:${v?`hsl(${40-Math.log2(v)*3},75%,${85-Math.log2(v)*4}%)`:'#cdc1b4'}">${v||''}</i>`).join('');sc.textContent='점수 '+s};
 const line=a=>{a=a.filter(x=>x);for(let i=0;i<a.length-1;i++)if(a[i]==a[i+1]){a[i]*=2;s+=a[i];a.splice(i+1,1)}while(a.length<4)a.push(0);return a};
 const mv=d=>{const o=b.join();for(let k=0;k<4;k++){let ix=[0,1,2,3].map(j=>d<2?k*4+j:j*4+k);if(d%2)ix.reverse();const r=line(ix.map(i=>b[i]));ix.forEach((i,j)=>b[i]=r[j])}if(b.join()!=o){add();draw()}};
 add();add();draw();
 on(window,'keydown',e=>{const d=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].indexOf(e.key);if(d>=0){e.preventDefault();mv(d)}});
 let t;on(g,'touchstart',e=>t=e.touches[0]);
 on(g,'touchend',e=>{const u=e.changedTouches[0],dx=u.clientX-t.clientX,dy=u.clientY-t.clientY;mv(Math.abs(dx)>Math.abs(dy)?(dx<0?0:1):(dy<0?2:3))});
};

G['사다리게임']=m=>{let n=4,W,H=360,rows=[],res=[],done=[];const L=9,Y0=50,Y1=H-50;
 const bar=el(m,'p','인원 ');const sel=el(bar,'select');for(let i=2;i<=8;i++)sel.add(new Option(i+'명',i,0,i==4));
 const nb=el(bar,'button','새 사다리');nb.className='lg-b';
 const info=el(m,'p','위쪽 번호를 눌러 결과를 확인하세요');const c=cv(m,300,H),x=c.getContext('2d');
 const px=i=>35+i*(W-70)/(n-1),py=k=>Y0+(k+.5)*(Y1-Y0)/L;
 const build=()=>{n=+sel.value;W=Math.max(300,n*70);c.width=W;done=[];
  rows=Array.from({length:L},()=>{let r=Array(n-1).fill(0);for(let i=0;i<n-1;i++)if(!(i&&r[i-1])&&Math.random()<.45)r[i]=1;return r});
  res=Array(n).fill('꽝');res[R(n)|0]='당첨🎉';info.textContent='위쪽 번호를 눌러 결과를 확인하세요';draw()};
 const path=s=>{let i=s,p=[[px(i),Y0]];for(let k=0;k<L;k++){p.push([px(i),py(k)]);if(rows[k][i])i++;else if(i&&rows[k][i-1])i--;p.push([px(i),py(k)])}p.push([px(i),Y1]);return{p,end:i}};
 const draw=()=>{x.clearRect(0,0,W,H);x.fillStyle='#111';x.fillRect(0,0,W,H);x.strokeStyle='#888';x.lineWidth=3;
  for(let i=0;i<n;i++){x.beginPath();x.moveTo(px(i),Y0);x.lineTo(px(i),Y1);x.stroke()}
  rows.forEach((r,k)=>r.forEach((v,i)=>{if(v){x.beginPath();x.moveTo(px(i),py(k));x.lineTo(px(i+1),py(k));x.stroke()}}));
  x.font='bold 16px sans-serif';x.textAlign='center';
  for(let i=0;i<n;i++){x.fillStyle='#fc3';x.fillText(i+1,px(i),32);x.fillStyle='#fff';x.fillText(done.length==n||done.some(d=>d.e==i)?res[i]:'?',px(i),H-22)}
  done.forEach(d=>{x.strokeStyle=`hsl(${d.s*60},90%,60%)`;x.lineWidth=4;x.beginPath();d.p.forEach(([a,b],j)=>j?x.lineTo(a,b):x.moveTo(a,b));x.stroke()})};
 on(c,'pointerdown',e=>{const r=c.getBoundingClientRect(),mx=(e.clientX-r.left)*W/r.width,my=(e.clientY-r.top)*H/r.height;
  if(my>Y0)return;const s=Math.round((mx-35)/((W-70)/(n-1)));if(s<0||s>=n||done.some(d=>d.s==s))return;
  const t=path(s);done.push({s,p:t.p,e:t.end});info.textContent=`${s+1}번 → ${res[t.end]}`;draw()});
 nb.onclick=build;sel.onchange=build;build();
};

G['테트리스']=m=>{const c=cv(m,200,400),x=c.getContext('2d');
 const S=[[[-1,0],[0,0],[1,0],[2,0]],[[0,0],[1,0],[0,1],[1,1]],[[-1,0],[0,0],[1,0],[0,1]],[[0,0],[1,0],[-1,1],[0,1]],[[-1,0],[0,0],[0,1],[1,1]],[[-1,0],[0,0],[1,0],[-1,1]],[[-1,0],[0,0],[1,0],[1,1]]],
 C=['#0ff','#ff0','#a0f','#0f0','#f00','#00f','#f80'];let g,p,sc,over;
 const ok=(s,px,py)=>s.every(([a,b])=>{a+=px;b+=py;return a>=0&&a<10&&b<20&&(b<0||!g[b][a])});
 const nw=()=>{const i=R(7)|0;p={s:S[i],x:4,y:0,c:C[i],o:i==1};if(!ok(p.s,p.x,p.y))over=1};
 const init=()=>{g=Array.from({length:20},()=>Array(10).fill(0));sc=0;over=0;nw()};
 const lock=()=>{p.s.forEach(([a,b])=>{if(b+p.y>=0)g[b+p.y][a+p.x]=p.c});g=g.filter(r=>r.some(v=>!v));sc+=(20-g.length)*100;while(g.length<20)g.unshift(Array(10).fill(0));nw()};
 const step=()=>{if(over)return;ok(p.s,p.x,p.y+1)?p.y++:lock();draw()};
 const draw=()=>{x.fillStyle='#111';x.fillRect(0,0,200,400);g.forEach((r,j)=>r.forEach((v,i)=>{if(v){x.fillStyle=v;x.fillRect(i*20,j*20,19,19)}}));x.fillStyle=p.c;p.s.forEach(([a,b])=>x.fillRect((a+p.x)*20,(b+p.y)*20,19,19));x.fillStyle='#fff';x.fillText('점수 '+sc+(over?' - 게임오버 (R: 재시작)':''),5,12)};
 init();draw();every(step,500);
 on(window,'keydown',e=>{arrows(e);if(e.key=='r')init();if(over)return;
  if(e.key=='ArrowLeft'&&ok(p.s,p.x-1,p.y))p.x--;if(e.key=='ArrowRight'&&ok(p.s,p.x+1,p.y))p.x++;
  if(e.key=='ArrowDown')step();
  if(e.key=='ArrowUp'&&!p.o){const n=p.s.map(([a,b])=>[-b,a]);if(ok(n,p.x,p.y))p.s=n}
  if(e.key==' '){while(ok(p.s,p.x,p.y+1))p.y++;lock()}draw()});
 el(m,'p','←→ 이동, ↑ 회전, ↓ 한 칸, Space 즉시 낙하');
};

G['플래피버드']=m=>{const c=cv(m,320,480),x=c.getContext('2d');c.style.background='#7ed';let y,v,ps,sc,over,t=0,id;
 const init=()=>{y=240;v=0;ps=[];sc=0;over=0;t=0};
 const flap=()=>{over?init():v=-6};
 const loop=()=>{if(!over){v+=.35;y+=v;t++;if(t%90==0)ps.push({x:320,h:80+R(240)|0});ps.forEach(p=>p.x-=2);
  if(ps.length&&ps[0].x<-50){ps.shift();sc++}
  if(y<0||y>480||ps.some(p=>p.x<80&&p.x>10&&(y<p.h||y>p.h+130)))over=1}
  x.fillStyle='#7ed';x.fillRect(0,0,320,480);x.fillStyle='#2a2';ps.forEach(p=>{x.fillRect(p.x,0,50,p.h);x.fillRect(p.x,p.h+130,50,480)});
  x.fillStyle='#fd0';x.beginPath();x.arc(50,y,12,0,7);x.fill();x.fillStyle='#000';x.font='18px sans-serif';x.textAlign='left';x.fillText('점수 '+sc+(over?'  - 클릭하면 재시작':''),10,25);id=requestAnimationFrame(loop)};
 init();loop();cl.push(()=>cancelAnimationFrame(id));
 on(window,'keydown',e=>{if(e.key==' '){e.preventDefault();flap()}});on(c,'pointerdown',flap);
 el(m,'p','Space 또는 클릭으로 점프');
};

G['아가리오']=m=>{const c=cv(m,480,360),x=c.getContext('2d');let mx=240,my=180,id,me,bots,food;
 const mk=r=>({x:R(480),y:R(360),r,a:R(7),h:Math.random()*360});
 const init=()=>{me={x:240,y:180,r:12};bots=Array.from({length:7},()=>mk(8+R(30)));food=Array.from({length:60},()=>({x:R(480),y:R(360)}))};
 const loop=()=>{const dx=mx-me.x,dy=my-me.y,d=Math.hypot(dx,dy)||1,sp=Math.min(3,d/20)*(2.5/Math.sqrt(me.r/10));me.x+=dx/d*sp;me.y+=dy/d*sp;
  bots.forEach(b=>{if(Math.random()<.02)b.a=R(7);b.x=(b.x+Math.cos(b.a)*1.2+480)%480;b.y=(b.y+Math.sin(b.a)*1.2+360)%360});
  food=food.filter(f=>{for(const o of [me,...bots])if(Math.hypot(f.x-o.x,f.y-o.y)<o.r){o.r=Math.sqrt(o.r*o.r+10);return false}return true});while(food.length<60)food.push({x:R(480),y:R(360)});
  bots.forEach((b,i)=>{if(Math.hypot(b.x-me.x,b.y-me.y)<Math.max(b.r,me.r)){if(me.r>b.r*1.1){me.r=Math.sqrt(me.r*me.r+b.r*b.r);bots[i]=mk(8+R(30))}else if(b.r>me.r*1.1)init()}});
  x.fillStyle='#fafafa';x.fillRect(0,0,480,360);x.fillStyle='#e91';food.forEach(f=>x.fillRect(f.x,f.y,4,4));
  bots.forEach(b=>{x.fillStyle=`hsl(${b.h},70%,60%)`;x.beginPath();x.arc(b.x,b.y,b.r,0,7);x.fill()});
  x.fillStyle='#38f';x.beginPath();x.arc(me.x,me.y,me.r,0,7);x.fill();x.fillStyle='#000';x.font='14px sans-serif';x.textAlign='left';x.fillText('크기 '+Math.round(me.r),8,14);id=requestAnimationFrame(loop)};
 init();loop();cl.push(()=>cancelAnimationFrame(id));
 on(c,'pointermove',e=>{const r=c.getBoundingClientRect();mx=(e.clientX-r.left)*480/r.width;my=(e.clientY-r.top)*360/r.height});
 el(m,'p','마우스를 따라 움직입니다. 작은 상대는 먹고, 큰 상대는 피하세요 (봇과 대결하는 오프라인 버전)');
};

const stopAll=()=>{cl.forEach(f=>f());cl=[]};
function run(n){stopAll();stage.innerHTML='';G[n](stage);[...tabs.children].forEach(b=>b.classList.toggle('on',b.textContent==n))}
return{
 open(){stage=document.getElementById('lounge-stage');tabs=document.getElementById('lounge-tabs');
  if(!inited){Object.keys(G).forEach(n=>{const b=el(tabs,'button',n);b.onclick=()=>run(n)});inited=true}
  if(!cl.length)run(tabs.querySelector('.on')?.textContent||Object.keys(G)[0])},
 close(){stopAll();if(stage)stage.innerHTML=''}
};
})();
