const $=s=>document.querySelector(s);
let saved={};try{saved=JSON.parse(localStorage.getItem('devine_baccarat_manual_session')||'{}')}catch(e){}
let decks=Number(saved.decks||8),seen=Array.isArray(saved.seen)?saved.seen:[],hands=Array.isArray(saved.hands)?saved.hands:[],lastResult=null;
function persist(){try{localStorage.setItem('devine_baccarat_manual_session',JSON.stringify({decks,seen,hands}))}catch(e){}}const ranks=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];const value=r=>r==='A'?1:['10','J','Q','K'].includes(r)?0:Number(r);const total=a=>a.reduce((s,r)=>s+value(r),0)%10;const counts=()=>{let c=Object.fromEntries(ranks.map(r=>[r,decks*4]));seen.forEach(r=>c[r]--);return c};const remaining=()=>Object.values(counts()).reduce((a,b)=>a+b,0);function toast(s){let t=$('#toast');t.textContent=s;t.style.display='block';clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.style.display='none',2000)}
function render(){persist();let c=counts();$('#remaining').textContent=remaining();$('#recorded').textContent=seen.length;$('#hands').textContent=hands.length;$('#shoeLabel').textContent=decks+'-DECK SHOE';$('#history').textContent=seen.length?seen.slice(-50).join(' · ')+(seen.length>50?' …':''):'No cards recorded yet.';updateBlaze();$('#rankGrid').innerHTML=ranks.map(r=>`<button data-rank="${r}">${r}<small>${c[r]} left</small></button>`).join('');document.querySelectorAll('[data-rank]').forEach(b=>b.onclick=()=>{if(counts()[b.dataset.rank]<=0){toast('No cards of this rank remain');return}seen.push(b.dataset.rank);render();analyze()});}
function draw(c){let n=Object.values(c).reduce((s,x)=>s+x,0);let x=Math.random()*n;for(let r of ranks){x-=c[r];if(x<0){c[r]--;return r}}return 'K'}
function bankerDraw(b,playerThird){if(b<=2)return true;if(b===3)return playerThird!==8;if(b===4)return playerThird>=2&&playerThird<=7;if(b===5)return playerThird>=4&&playerThird<=7;if(b===6)return playerThird===6||playerThird===7;return false}
function simOne(source){let c={...source};const p=[draw(c),draw(c)],b=[draw(c),draw(c)];let pt=total(p),bt=total(b);if(pt<8&&bt<8){let third=null;if(pt<=5){third=draw(c);p.push(third);pt=total(p)}if(third===null){if(bt<=5){b.push(draw(c));bt=total(b)}}else if(bankerDraw(bt,value(third))){b.push(draw(c));bt=total(b)}}return pt>bt?'P':bt>pt?'B':'T'}
const blazeTag=r=>({A:1,'2':0,'3':-1,'4':-1,'5':-1,'6':0,'7':-6,'8':2,'9':2,'10':1,J:1,Q:1,K:1}[r]??0);
function updateBlaze(){let rc=seen.reduce((s,r)=>s+blazeTag(r),0);let decksLeft=Math.max(0.25,remaining()/52);let tc=rc/decksLeft;$('#runningCount').textContent=rc>0?'+'+rc:String(rc);$('#trueCount').textContent=(tc>0?'+':'')+tc.toFixed(1);$('#blazeSignal').textContent=tc>=4?'VIDEO TRIGGER ≥ +4':'BELOW +4';$('#blazeResult').textContent=tc>=4?'The video’s +4 true-count trigger is reached. This is a side-bet count indicator only, not a prediction or guaranteed advantage.':'Keep recording every exposed card. The video’s +4 true-count trigger has not been reached.';}
function analyze(){let c=counts(),n=remaining();if(n<6){toast('Not enough cards remaining');return}let trials=12000,res={P:0,B:0,T:0};for(let i=0;i<trials;i++)res[simOne(c)]++;let p=res.P/trials*100,t=res.T/trials*100,b=res.B/trials*100;$('#pProb').textContent=p.toFixed(1)+'%';$('#tProb').textContent=t.toFixed(1)+'%';$('#bProb').textContent=b.toFixed(1)+'%';$('#pBar').style.width=p+'%';$('#tBar').style.width=t+'%';$('#bBar').style.width=b+'%';let gap=Math.abs(p-b),signal='NO CLEAR ADVANTAGE',detail='Player and Banker estimates are too close to separate.',signalClass='none';
if(gap>=5){signal=p>b?'STRONG PLAYER':'STRONG BANKER';detail=`${p>b?'Player':'Banker'} leads the other main outcome by ${gap.toFixed(1)} percentage points in this simulation.`;signalClass=p>b?'strong-player':'strong-banker'}
else if(gap>=2){signal=p>b?'MODERATE PLAYER':'MODERATE BANKER';detail=`${p>b?'Player':'Banker'} leads the other main outcome by ${gap.toFixed(1)} percentage points, a modest difference.`;signalClass='moderate'}
if(seen.length<20){signal='NO CLEAR ADVANTAGE';detail='Early shoe / limited exposed-card sample. Record more cards before interpreting the estimate.';signalClass='none'}
$('#nextSignal').textContent=signal;$('#signalDetail').textContent=detail;$('#signalPanel').className='signal-panel '+signalClass;
let best=Object.entries({Player:p,Tie:t,Banker:b}).sort((a,b)=>b[1]-a[1])[0];$('#confidence').textContent=seen.length<20?'LOW SAMPLE':'SHOE UPDATED';$('#recommend').textContent=seen.length<10?'Early shoe: too few exposed cards for a meaningful composition shift.':`Highest simulated outcome: ${best[0]} (${best[1].toFixed(1)}%). This is only a small probability estimate, not a reliable edge or a sure pick.`;lastResult={player:p,tie:t,banker:b,recorded:seen.length};}
function parseInput(s){let cleaned=s.toUpperCase().replace(/T/g,'10').replace(/0/g,'10');return cleaned.match(/10|[A2-9JQK]/g)||[]}
$('#decks').onchange=e=>{decks=Number(e.target.value);seen=[];hands=[];render();analyze()};
$('#resetShoe').onclick=()=>{seen=[];hands=[];render();analyze();toast('New shoe started')};
$('#undo').onclick=()=>{if(seen.length)seen.pop();render();analyze()};
$('#clearCards').onclick=()=>{seen=[];render();analyze()};
$('#analyze').onclick=analyze;
function settlementFor(result,side,stake){
 if(!Number.isFinite(stake)||stake<=0)return {label:'Enter a valid virtual bet amount.',net:0,returned:0};
 if(result==='Tie'&&(side==='Player'||side==='Banker'))return {label:`PUSH — ${side} stake returned. Net: 0 coins.`,net:0,returned:stake};
 if(result!==side)return {label:`LOSS — ${side} bet loses. Net: -${stake} coins.`,net:-stake,returned:0};
 let profit=side==='Player'?stake:side==='Banker'?stake*0.95:stake*8;
 return {label:`WIN — ${side} bet. Profit: +${profit.toFixed(2)} coins; total returned: ${(stake+profit).toFixed(2)} coins.`,net:profit,returned:stake+profit};
}
function previewSettlement(){
 let p=parseInput($('#playerCards').value),b=parseInput($('#bankerCards').value);
 if(p.length<2||b.length<2){$('#settlementPreview').textContent='Enter at least two cards for each hand. Player/Banker bets push only when the hand result is Tie.';return}
 let result=total(p)>total(b)?'Player':total(b)>total(p)?'Banker':'Tie';
 let calc=settlementFor(result,$('#betSide').value,Number($('#betAmount').value));
 $('#settlementPreview').textContent=`Hand result: ${result}. ${calc.label}`;
}
['playerCards','bankerCards','betSide','betAmount'].forEach(id=>$('#'+id).addEventListener('input',previewSettlement));
$('#addHand').onclick=()=>{let p=parseInput($('#playerCards').value),b=parseInput($('#bankerCards').value);if(p.length<2||b.length<2){toast('Enter at least two cards for each hand');return}let all=[...p,...b],c=counts();if(all.some(r=>c[r]<=0)){toast('More cards entered than remain in this shoe');return}seen.push(...all);let handResult=total(p)>total(b)?'Player':total(b)>total(p)?'Banker':'Tie';
let betSide=$('#betSide').value,betAmount=Number($('#betAmount').value);
let settlement=settlementFor(handResult,betSide,betAmount);
let record={player:p.join(' '),banker:b.join(' '),result:handResult,bet:betSide,stake:betAmount,settlement:settlement.label,net:settlement.net};hands.push(record);$('#log').innerHTML=hands.slice(-12).reverse().map((h,i)=>`${hands.length-i}. P ${h.player} (${total(h.player.split(' '))}) · B ${h.banker} (${total(h.banker.split(' '))}) — <b>${h.result}</b> · ${h.bet||'No bet'} ${h.settlement||''}`).join('<br>');$('#playerCards').value='';$('#bankerCards').value='';previewSettlement();render();analyze();toast('Hand recorded and count updated')};
$('#export').onclick=()=>{let data={decks,seen,hands,analysis:lastResult};let blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='devine-baccarat-session.json';a.click();URL.revokeObjectURL(a.href)};

// Local device PIN gate. PIN is stored locally; this is an app access lock, not high-security encryption.
const pinOverlay=$('#pinOverlay'),pinInput=$('#pinInput'),pinConfirm=$('#pinConfirm'),pinAction=$('#pinAction'),pinError=$('#pinError');
let pinMode='setup',pendingNewPin=false;
function showPin(mode){pinMode=mode;pinOverlay.hidden=false;pinInput.value='';pinConfirm.value='';pinError.textContent='';pinConfirm.hidden=mode!=='setup'&&mode!=='change';$('#pinCancel').hidden=mode!=='change';$('#pinHeading').textContent=mode==='setup'?'Create your security PIN':mode==='change'?'Change security PIN':'Enter security PIN';$('#pinMessage').textContent=mode==='setup'?'Set a 4–8 digit PIN to protect access on this device.':mode==='change'?'Enter a new 4–8 digit PIN and confirm it.':'Enter your PIN to unlock DEVINE BACCARAT AI.';pinAction.textContent=mode==='setup'?'SET PIN':mode==='change'?'SAVE NEW PIN':'UNLOCK';pinInput.placeholder=mode==='change'?'New 4–8 digit PIN':'Enter 4–8 digit PIN';}
function validPin(v){return /^\d{4,8}$/.test(v)}
function lockApp(){showPin(localStorage.getItem('devine_baccarat_pin')?'unlock':'setup')}
pinAction.onclick=()=>{let v=pinInput.value;if(pinMode==='setup'||pinMode==='change'){if(!validPin(v)){pinError.textContent='PIN must contain 4 to 8 digits.';return}if(v!==pinConfirm.value){pinError.textContent='PIN entries do not match.';return}localStorage.setItem('devine_baccarat_pin',v);pinOverlay.hidden=true;toast(pinMode==='setup'?'Security PIN created':'Security PIN changed');return}if(v===localStorage.getItem('devine_baccarat_pin')){pinOverlay.hidden=true;pinInput.value='';return}pinError.textContent='Incorrect PIN. Try again.';pinInput.value='';};
$('#pinCancel').onclick=()=>{pinOverlay.hidden=true};
$('#lockBtn').onclick=()=>{showPin('change')};
pinInput.addEventListener('keydown',e=>{if(e.key==='Enter')pinAction.click()});
pinConfirm.addEventListener('keydown',e=>{if(e.key==='Enter')pinAction.click()});
if(!localStorage.getItem('devine_baccarat_pin'))showPin('setup');else showPin('unlock');

$('#decks').value=String(decks);render();analyze();if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});