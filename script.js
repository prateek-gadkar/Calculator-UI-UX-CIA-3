const screenValue=document.querySelector('output'), trail=document.querySelector('#trail')
const operations={'+':(a,b)=>a+b,'−':(a,b)=>a-b,'×':(a,b)=>a*b,'÷':(a,b)=>a/b}
let entry='0', left=null, op='', fresh=true, result=false
function render(){
  screenValue.textContent=entry
  let size=52
  screenValue.style.fontSize=size+'px'
  while(screenValue.scrollWidth>screenValue.clientWidth && size>14)
    screenValue.style.fontSize=--size+'px'
}
function clearAll(){
  entry='0'; left=null; op=''; fresh=true; result=false; trail.textContent=''
}
function format(n){return Number.isFinite(n)?String(Number(n.toPrecision(12))):'Error'}
function press(k){
  if(entry==='Error') clearAll()
  if(k==='AC') clearAll()
  else if(/^[0-9.]$/.test(k)){
    if(result) clearAll()
    if(fresh || entry.includes('e')) entry='0'
    fresh=false
    if(k==='.' && !entry.includes('.')) entry+='.'
    if(k!=='.' && entry.length<14) entry=entry==='0'?k:entry==='-0'?'-'+k:entry+k
  }else if(k==='⌫'){
    if(result) clearAll()
    if(!fresh) entry=entry.includes('e')?'0':entry.slice(0,-1)
    if(!entry || entry==='-') entry='0'
  }else if(k==='±'||k==='%'){
    if(result) trail.textContent=''
    if(fresh && op) entry='0'
    if(k==='±') entry=entry.startsWith('-')?entry.slice(1):'-'+entry
    else entry=format((op==='+'||op==='−'?left:1)*(Number(entry)/100))
    fresh=false; result=false
  }else if(Object.hasOwn(operations,k)||k==='='){
    if(op && (!fresh || k==='=')){
      trail.textContent=left+' '+op+' '+entry+' ='
      entry=format(operations[op](left,Number(entry)))
      op=''; result=true; fresh=true
    }
    if(k!=='=' && entry!=='Error'){
      left=Number(entry); op=k; fresh=true; result=false
      trail.textContent=left+' '+op
    }
  }
  render()
}
for(const key of 'AC ⌫ % ÷ 7 8 9 × 4 5 6 − 1 2 3 + ± 0 . ='.split(' ')){
  const button=document.createElement('button')
  button.textContent=key
  button.onclick=()=>press(key)
  document.querySelector('div').append(button)
}
window.onresize=render
window.onkeydown=e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return
  const key=({Enter:'=',Escape:'AC',Backspace:'⌫',Delete:'AC','*':'×','/':'÷','-':'−'})[e.key]||e.key
  if(/^[0-9.%=+×÷−]$/.test(key)||key==='AC'||key==='⌫'){e.preventDefault();press(key)}
}
