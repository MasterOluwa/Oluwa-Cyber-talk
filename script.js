{
const b=document.getElementById('show'),n=b.children.length,go=d=>b.scrollTo({left:(Math.round(b.scrollLeft/b.clientWidth)+d+n)%n*b.clientWidth,behavior:'smooth'});document.getElementById('prev').onclick=()=>go(-1);document.getElementById('next').onclick=()=>go(1);
}

{
const Q=[['A caller says they are from your network and asks for your PIN.', 1], ['You check your MoMo balance yourself before returning “wrong” money.', 0], ['A link says you have won a prize if you sign in now.', 1], ['You turn on two-step verification.', 0], ['A new account using your pastor’s photo asks for urgent cash.', 1]];
const $=i=>document.getElementById(i);
let i=0,sc=0;
const show=()=>{$('q').textContent=Q[i][0];$('fb').textContent='';$('ans').hidden=false;$('nx').hidden=true};
document.querySelectorAll('[data-a]').forEach(x=>x.onclick=()=>{const ok=+x.dataset.a===Q[i][1];sc+=ok;$('fb').textContent=(ok?'Correct. ':'Not quite. ')+(Q[i][1]?'Treat it as a scam.':'That is a safe habit.');$('ans').hidden=true;$('nx').hidden=false;$('nx').textContent=i<Q.length-1?'Next':'See score'});
$('nx').onclick=()=>{if(i<Q.length-1){i++;show()}else if(i<Q.length){i++;$('q').textContent='You scored '+sc+' out of '+Q.length;$('fb').textContent='';$('nx').textContent='Play again'}else{i=0;sc=0;show()}};
show();
}

{
const A=[...document.querySelectorAll('nav a')],mark=()=>{let c=A[0];A.forEach(a=>{if(document.querySelector(a.hash).getBoundingClientRect().top<200)c=a});A.forEach(a=>a.classList.toggle('on',a===c))};addEventListener('scroll',mark,{passive:true});mark()
}