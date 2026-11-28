const $=(s,r=document)=>r.querySelector(s),D=864e5,now=Date.now();
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const GY={UNIQUE:{name:'Unique Gym',city:'Pune',color:'#1c64f2',x:1,n:['Yash Patil','Pooja Shah','Sagar More','Neha Kulkarni','Rohit Jadhav','Aarti Joshi','Amit Pawar','Sneha Rane']},
IRON:{name:'Iron House Fitness',city:'Mumbai',color:'#d9480f',x:1.4,n:['Rahul Mehta','Kiran Desai','Dev Shetty','Anita Nair','Vikram Rao','Meera Iyer','Karan Shah','Tina Dsouza']},
ZEN:{name:'Zen Yoga Studio',city:'Bengaluru',color:'#0f9d7a',x:1.1,n:['Ananya Rao','Ishaan Kumar','Divya Menon','Arjun Reddy','Lakshmi Pillai','Rohan Gowda','Nisha Hegde','Varun Shetty']}};
let CODE=localStorage['gp.code'];if(!GY[CODE])CODE=null;
const K='gympilot.v3.'+(CODE||'none');
const mk=c=>{const g=GY[c],pr=b=>Math.round(b*g.x/10)*10;return{gym:{name:g.name,city:g.city,color:g.color},
plans:[{id:'m',name:'Monthly',price:pr(1200),days:30},{id:'q',name:'Quarterly',price:pr(3200),days:90},{id:'y',name:'Yearly',price:pr(10000),days:365}],
members:[[0,'q',18,0],[1,'m',4,700],[2,'y',-3,1200],[3,'q',45,0],[4,'m',9,0],[5,'y',200,0],[6,'m',-10,1200],[7,'q',60,0]].map((a,i)=>({id:i+1,name:g.n[a[0]],phone:'98200'+(10000+i*137),plan:a[1],exp:now+a[2]*D,due:a[3],visits:8+i*3,pin:'1234',tid:i%2+1})),
chat:{1:[{f:'o',t:'Welcome to '+g.name+'! Ask us anything here.',at:now-D}]},pay:[],
leads:[{id:1,name:'Karan Bhosale',phone:'9822011122',src:'Instagram',tag:'Hot'},{id:2,name:'Mitali Gokhale',phone:'9822033344',src:'Friend',tag:'Warm'},{id:3,name:'Omkar Salvi',phone:'9822055566',src:'Banner',tag:'Cold'}],
exp:[{id:1,t:'Rent',amt:45000},{id:2,t:'Staff salary',amt:62000},{id:3,t:'Electricity',amt:9800}],
offers:[{id:1,code:'NEWYEAR',off:20},{id:2,code:'FRIEND',off:10}],trainers:[{id:1,name:'Rahul Sir',spec:'Strength and muscle gain'},{id:2,name:'Neha Madam',spec:'Weight loss and yoga'}],pt:[{id:1,mid:1,tid:1,slot:'Tomorrow 6:00 AM',st:'Confirmed'},{id:2,mid:2,tid:2,slot:'Today 7:00 PM',st:'Requested'},{id:3,mid:4,tid:2,slot:'Yesterday 6:00 PM',st:'Done'}],nt:[]}};
let S;try{S=JSON.parse(localStorage[K])}catch(e){}S=S||mk(CODE||'UNIQUE');
const save=()=>{CODE&&(localStorage[K]=JSON.stringify(S))};
const switchGym=()=>{localStorage.removeItem('gp.code');location.reload()};
const enter=()=>{const c=$('#gcode').value.trim().toUpperCase();if(!GY[c])return $('#gerr').textContent='Gym code not found';localStorage['gp.code']=c;location.reload()};
addEventListener('storage',e=>{if(e.key==K&&e.newValue){S=JSON.parse(e.newValue);window.sync&&sync()}});
const left=m=>Math.ceil((m.exp-Date.now())/D),inr=n=>'₹'+Math.round(n).toLocaleString('en-IN'),plan=m=>S.plans.find(p=>p.id==m.plan),
st=m=>left(m)<0?['Expired','er']:left(m)<=7?['Expiring','wr']:['Active','ok'],
tm=t=>new Date(t).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}),dt=t=>new Date(t).toLocaleDateString('en-IN',{day:'numeric',month:'short'}),
ini=n=>n.split(' ').map(x=>x[0]).join('').slice(0,2),av=n=>`<span class="av">${ini(n)}</span>`,
say=(id,f,t)=>{(S.chat[id]=S.chat[id]||[]).push({f,t,at:Date.now()});save()},
renew=(m,pid,amt)=>{const p=S.plans.find(x=>x.id==(pid||m.plan));m.plan=p.id;m.exp=Math.max(m.exp,Date.now())+p.days*D;m.due=0;S.pay.push({id:m.id,amt:amt??p.price,at:Date.now(),pl:p.name});save()},
toast=t=>{const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),2200)},
bubs=(id,me)=>(S.chat[id]||[]).map(c=>`<div class="bub ${c.f==me?'me':''}">${esc(c.t)}<small>${tm(c.at)}</small></div>`).join('');
document.documentElement.style.setProperty('--ac',S.gym.color);
if(!CODE)document.body.insertAdjacentHTML('beforeend',`<div style="position:fixed;inset:0;z-index:99;background:radial-gradient(circle at 15% 10%,#5a95ff,#0b2f8a 55%,#06163f);display:grid;place-items:center;padding:20px;overflow:auto"><div style="width:100%;max-width:420px;color:#fff;text-align:center"><div class="av" style="width:72px;height:72px;font-size:34px;margin:0 auto 14px;background:rgba(255,255,255,.18);backdrop-filter:blur(8px)">🚀</div><h1 style="font-size:34px;letter-spacing:-.03em">GymPilot</h1><p style="opacity:.8;margin:6px 0 22px">Run your gym. Not the paperwork.</p><div class="card gap" style="padding:26px;text-align:left"><label class="mu" style="font-weight:600">Your gym code</label><input id="gcode" placeholder="e.g. MYGYM" style="text-align:center;text-transform:uppercase;letter-spacing:.25em;font-weight:700;font-size:18px" onkeydown="event.key=='Enter'&&enter()"><p id="gerr" style="color:var(--er);font-size:13px;min-height:18px"></p><button class="btn" style="width:100%" onclick="enter()">Continue →</button><p class="mu" style="text-align:center">No code? Ask your gym owner.</p></div><p style="opacity:.6;font-size:12px;margin-top:18px">Members · Trainers · Owners · One app</p></div></div>`);
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js');

const tn=i=>(S.trainers.find(t=>t.id==i)||{name:'Trainer'}).name;
const notes=m=>{const d=left(m),n=[];if(d<0)n.push(['⛔','Plan expired',`Your plan ended ${-d} day${-d>1?'s':''} ago. Renew to keep training.`]);else if(d<=7)n.push([d<=1?'🚨':'⏳',d==0?'Plan ends today':d==1?'Plan ends tomorrow':`Plan ends in ${d} days`,'Renew early and use an offer code to save.']);if(m.due)n.push(['💸','Fees pending',inr(m.due)+' is due.']);S.pt.filter(p=>p.mid==m.id&&p.st=='Confirmed').forEach(p=>n.push(['🥊','PT confirmed',`${p.slot} with ${tn(p.tid)}`]));(S.nt||[]).filter(x=>x.mid==m.id).reverse().forEach(x=>n.push(['📣',x.t,'From your gym · '+dt(x.at)]));return n};
const alertMe=m=>{if(!('Notification' in window)||Notification.permission!='granted')return;const n=notes(m)[0];n&&navigator.serviceWorker.ready.then(r=>r.showNotification(S.gym.name,{body:n[1]+'. '+n[2],icon:'/icon-192.png'}))};
const nudge=m=>{const d=left(m);S.nt.push({mid:m.id,t:d<0?'Your membership has expired':'Your membership ends in '+Math.max(d,0)+' days',at:Date.now()});say(m.id,'o','Hi '+m.name.split(' ')[0]+', '+(d<0?'your membership has expired. Renew in the app to continue.':'your membership ends in '+Math.max(d,0)+' days. Renew early in the app and save with an offer code.'))};
