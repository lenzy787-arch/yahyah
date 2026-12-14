document.body.insertAdjacentHTML('beforeend',"<style>\n#pt{position:fixed;inset:0;z-index:20;background:#1d2127;display:none;grid-template-columns:270px 1fr;font:13px Inter,sans-serif;color:#e8eaed}\n#pt.on{display:grid}#pt aside{overflow:auto;padding:12px;background:#14171b}\n#pt button,#pt input,#pt select,#pt textarea{font:inherit;background:#262b33;color:#fff;border:1px solid #3a414c;border-radius:5px;padding:5px 8px}\n#pt button{cursor:pointer}#pt button:focus-visible{outline:2px solid #8ab4ff}\n#pt label{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:6px 0}#pt label input[type=number],#pt label input[type=text],#pt label select{width:120px}\n#pt summary{cursor:pointer;font-weight:600;margin:10px 0}\n#pm{display:flex;flex-direction:column;min-width:0;min-height:0}#pbar{display:flex;flex-wrap:wrap;gap:6px;padding:10px;align-items:center}\n#pbar input[type=color]{width:38px;height:30px;padding:2px}\n#pdesk{flex:1;overflow:auto;padding:20px}#pwin{width:max-content;margin:auto;border:1px solid #555;box-shadow:0 20px 60px #000a}\n#ptitle{background:#fff;color:#000;font:12px \"Segoe UI\",sans-serif;padding:7px 10px;display:flex;justify-content:space-between;gap:20px}\n#tv{overflow-y:scroll;overflow-x:hidden;cursor:text;touch-action:none}#tv canvas{position:sticky;top:0;display:block}\n#pst{padding:6px 10px;color:#aab}\n#pcode{position:fixed;inset:8%;z-index:2;display:none;flex-direction:column;gap:8px;background:#14171b;padding:14px;border:1px solid #555;border-radius:8px}\n#pcode textarea{flex:1;font-family:monospace;white-space:pre}\n@media(max-width:760px){#pt{grid-template-columns:1fr;grid-template-rows:1fr 35%}#pt aside{order:2}}\n</style>\n<div id=\"pt\">\n<aside><button id=\"px\">\u2190 Back to studio</button><div id=\"pset\"></div><p style=\"color:#99a\">Visual preview only. A browser can\u2019t open real SSH sessions, so connection, SSH and proxy settings aren\u2019t included.</p></aside>\n<div id=\"pm\">\n<div id=\"pbar\">\n<button data-a=\"code\">Add code</button><button data-a=\"down\">Download .tfx</button><button data-a=\"undo\">Undo</button><button data-a=\"redo\">Redo</button>\n<button data-a=\"all\">Select all</button><button data-a=\"same\">Select same colour</button>\n<label>Text <input type=\"color\" id=\"pfg\" value=\"#00d4ff\"></label><button data-a=\"fg\">Colour</button><button data-a=\"grad\">Gradient to</button><input type=\"color\" id=\"pfg2\" value=\"#ff2fa0\">\n<label>Back <input type=\"color\" id=\"pbg\" value=\"#000080\"></label><button data-a=\"bg\">Fill back</button><button data-a=\"plain\">Reset style</button>\n<button data-a=\"bold\">Bold</button><button data-a=\"ul\">Underline</button>\n<input id=\"ptext\" placeholder=\"New text\" size=\"14\"><button data-a=\"put\">Replace selection</button>\n<input id=\"pfind\" placeholder=\"Find\" size=\"9\"><button data-a=\"find\">Select matches</button>\n<button data-a=\"ins\">Typing: overwrite</button>\n</div>\n<div id=\"pdesk\"><div id=\"pwin\"><div id=\"ptitle\"><span></span><span>\u2014\u3000\u2610\u3000\u2715</span></div><div id=\"tv\"><canvas></canvas><div></div></div></div></div>\n<div id=\"pst\"></div>\n</div>\n<div id=\"pcode\"><b>Paste your full .tfx code</b><textarea id=\"psrc\" spellcheck=\"false\"></textarea><input type=\"file\" id=\"pfile\" accept=\".tfx,.txt\"><div><button data-a=\"load\">Load code</button> <button data-a=\"cancel\">Cancel</button></div></div>\n</div>\n");
(()=>{
const $=i=>document.getElementById(i),E='\x1b';
const names=['Default Foreground','Default Bold Foreground','Default Background','Default Bold Background','Cursor Text','Cursor Colour'];
'Black,Red,Green,Yellow,Blue,Magenta,Cyan,White'.split(',').forEach(n=>names.push('ANSI '+n,'ANSI '+n+' Bold'));
const DC='bbbbbb,ffffff,000000,555555,000000,00ff00,000000,555555,bb0000,ff5555,00bb00,55ff55,bbbb00,ffff55,0000bb,5555ff,bb00bb,ff55ff,00bbbb,55ffff,bbbbbb,ffffff'.split(',').map(h=>'#'+h);
let S={cols:80,rows:24,scroll:2000,remote:true,wrap:true,cursor:'block',blink:false,font:'Courier New',size:10,gap:1,title:'root@server: ~ - PuTTY',bold:'colour',true24:true,col:DC.slice()};
try{Object.assign(S,JSON.parse(localStorage.getItem('putty')||'{}'))}catch(e){}
const UI=[['Window',[['cols','Columns'],['rows','Rows'],['scroll','Scrollback lines'],['remote','Allow remote resize']]],['Appearance',[['cursor','Cursor',['block','underline','vertical']],['blink','Blinking cursor'],['font','Font',['Courier New','Consolas','Lucida Console','DejaVu Sans Mono','JetBrains Mono']],['size','Font size (pt)'],['gap','Border gap (px)']]],['Behaviour and terminal',[['title','Window title'],['wrap','Auto wrap mode']]],['Colours',[['bold','Bolded text is',['font','colour','both']],['true24','Allow 24-bit colour']]]];
let G=[[]],V=[],sel=new Set(),cur={r:0,c:0},anchor=null,un=[],re=[],ins=false,src=null,dirty=false,clr='',head=false,nl='\n',endNl=true,cw=8,ch=16,on=true;
const tv=$('tv'),cv=tv.querySelector('canvas'),sp=cv.nextSibling,g=cv.getContext('2d');
const save=()=>{try{localStorage.setItem('putty',JSON.stringify(S))}catch(e){}};
function settings(){
  const box=$('pset');box.innerHTML='';
  UI.forEach(([t,list],n)=>{const d=document.createElement('details');d.open=n<2;d.innerHTML='<summary>'+t+'</summary>';
    const add=(label,val,set,opts)=>{const l=document.createElement('label');l.textContent=label;let i;
      if(opts){i=document.createElement('select');opts.forEach(o=>i.add(new Option(o,o)))}else{i=document.createElement('input');i.type=typeof val==='boolean'?'checkbox':typeof val==='number'?'number':/^#/.test(val)?'color':'text'}
      i.type==='checkbox'?i.checked=val:i.value=val;
      i.onchange=()=>{set(i.type==='checkbox'?i.checked:i.type==='number'?Math.max(1,Math.min(i.value|0,label==='Scrollback lines'?20000:500)):i.value);save();draw()};l.append(i);d.append(l)};
    list.forEach(([k,lab,o])=>add(lab,S[k],v=>S[k]=v,o));
    if(t==='Colours'){names.forEach((nm,i)=>add(nm,S.col[i],v=>S.col[i]=v));const b=document.createElement('button');b.textContent='Restore PuTTY colours';b.onclick=()=>{S.col=DC.slice();save();settings();draw()};d.append(b)}
    box.append(d)});
}
function load(t){
  snap();src=t;dirty=false;nl=t.includes('\r\n')?'\r\n':'\n';endNl=/\n$/.test(t);head=false;clr='';
  let m=t.match(/^\x1b\[8;(\d+);(\d+)t\r?\n?/);
  if(m){head=true;t=t.slice(m[0].length);if(S.remote){S.rows=+m[1];S.cols=+m[2];settings()}}
  const K='<<$clear>>';if(t.startsWith(K)){clr='s';t=t.slice(K.length)}else if(t.replace(/\r?\n$/,'').endsWith(K)){clr='e';t=t.replace(K,'')}
  G=[[]];let r=0,c=0,f,b,a=0;
  const row=()=>{while(G.length<=r)G.push([]);return G[r]},pad=()=>{const R=row();while(R.length<c)R.push({c:' '});return R};
  for(const x of t.matchAll(/\x1b\[([0-9;?]*)([A-Za-z])|\x1b\][^\x07]*\x07|([\s\S])/gu)){
    if(x[3]!==undefined){const k=x[3];if(k==='\n'){r++;c=0;row()}else if(k==='\r')c=0;else if(k==='\t')c=(c/8|0)*8+8;else{pad()[c++]={c:k,f,b,a}}continue}
    if(!x[2])continue;const p=x[1].split(';').map(Number),n=p[0]||1,o=x[2];
    if(o==='m')for(let i=0;i<p.length;i++){const v=p[i];
      if(v===0){f=b=undefined;a=0}else if(v===1)a|=1;else if(v===4)a|=2;else if(v===7)a|=4;else if(v===22)a&=~1;else if(v===24)a&=~2;else if(v===27)a&=~4;
      else if(v===38||v===48){let q;if(p[i+1]===2){q=p.slice(i+2,i+5);i+=4}else{q=p[i+2];i+=2}v===38?f=q:b=q}
      else if(v===39)f=undefined;else if(v===49)b=undefined;else if(v>=30&&v<38)f=v-30;else if(v>=90&&v<98)f=v-82;else if(v>=40&&v<48)b=v-40;else if(v>=100&&v<108)b=v-92}
    else if(o==='H'||o==='f'){r=n-1;c=(p[1]||1)-1;row()}
    else if(o==='A')r=Math.max(0,r-n);else if(o==='B'){r+=n;row()}else if(o==='C')c+=n;else if(o==='D')c=Math.max(0,c-n);else if(o==='G')c=n-1;
    else if(o==='J'&&p[0]===2){G=[[]];r=c=0}else if(o==='K')row().length=Math.min(row().length,c);
  }
  if(endNl&&G.length>1&&!G[G.length-1].length)G.pop();
  sel.clear();cur={r:0,c:0};draw();tv.scrollTop=0;draw();
}
const code=(v,base)=>Array.isArray(v)?[base+8,2,...v]:v<8?[base+v]:v<16?[base+52+v]:[base+8,5,v];
function out(){
  if(!dirty&&src!==null)return src;
  const body=G.map(R=>{let s='',last='';R.forEach(x=>{const q=[];if(x.a&1)q.push(1);if(x.a&2)q.push(4);if(x.a&4)q.push(7);if(x.f!==undefined)q.push(...code(x.f,30));if(x.b!==undefined)q.push(...code(x.b,40));const k=q.join(';');if(k!==last){if(last)s+=E+'[0m';if(k)s+=E+'['+k+'m';last=k}s+=x.c});return s+(last?E+'[0m':'')}).join(nl);
  const K='<<$clear>>';return(head?E+'[8;'+S.rows+';'+S.cols+'t'+nl:'')+(clr==='s'?K:'')+body+(clr==='e'?K:'')+(endNl?nl:'')
}
const hex=a=>'#'+a.map(v=>Math.round(v).toString(16).padStart(2,'0')).join(''),rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function color(v,bold,def){
  if(v===undefined)return S.col[def];
  if(Array.isArray(v))return S.true24?hex(v):S.col[def];
  if(v<16)return S.col[6+(v%8)*2+(v>7||(bold&&S.bold!=='font')?1:0)];
  if(v>231){const q=8+(v-232)*10;return hex([q,q,q])}v-=16;return hex([v/36|0,(v/6|0)%6,v%6].map(n=>n?55+n*40:0))
}
function draw(){
  if(!$('pt').classList.contains('on'))return;
  $('ptitle').firstChild.textContent='🖥️ '+S.title;
  const px=S.size*4/3,fam='"'+S.font+'","DejaVu Sans Mono",monospace',d=devicePixelRatio||1;
  g.font=px+'px '+fam;cw=Math.max(1,Math.round(g.measureText('M').width));ch=Math.ceil(px*1.15);
  V=[];let long=0;G.forEach((R,r)=>{if(R.length>S.cols)long++;const n=S.wrap?Math.max(1,Math.ceil(R.length/S.cols)):1;for(let i=0;i<n;i++)V.push([r,i*S.cols])});
  V=V.slice(-(S.rows+S.scroll));
  const gp=S.gap,W=S.cols*cw+gp*2,H=S.rows*ch+gp*2;
  cv.width=W*d;cv.height=H*d;cv.style.width=W+'px';cv.style.height=H+'px';tv.style.height=H+'px';sp.style.height=Math.max(0,V.length-S.rows)*ch+'px';
  g.setTransform(d,0,0,d,0,0);g.fillStyle=S.col[2];g.fillRect(0,0,W,H);g.textBaseline='middle';
  const top=Math.floor(tv.scrollTop/ch);
  for(let y=0;y<S.rows&&V[top+y];y++){const[r,s]=V[top+y];
    for(let x=0;x<S.cols;x++){const k=G[r][s+x]||{c:' '},X=gp+x*cw,Y=gp+y*ch,B=k.a&1;
      let f=color(k.f,B,B&&S.bold!=='font'?1:0),b=color(k.b,false,2);if(k.a&4)[f,b]=[b,f];
      const at=cur.r===r&&cur.c===s+x;
      g.fillStyle=b;g.fillRect(X,Y,cw,ch);
      if(at&&on&&S.cursor==='block'){g.fillStyle=S.col[5];g.fillRect(X,Y,cw,ch);f=S.col[4]}
      g.fillStyle=f;const u=k.c.codePointAt(0)-0x2800;
      if(u>=0&&u<256){[1,2,4,64,8,16,32,128].forEach((m,i)=>{if(u&m)g.fillRect(X+((i/4|0)+.3)*cw/2,Y+(i%4+.3)*ch/4,Math.max(1,cw/5),Math.max(1,cw/5))})}
      else if(k.c==='█')g.fillRect(X,Y,cw,ch);
      else if(k.c!==' '){g.font=(B&&S.bold!=='colour'?'bold ':'')+px+'px '+fam;g.fillText(k.c,X,Y+ch/2,cw*1.2)}
      if(k.a&2)g.fillRect(X,Y+ch-2,cw,1);
      if(at&&on&&S.cursor!=='block'){g.fillStyle=S.col[5];S.cursor==='underline'?g.fillRect(X,Y+ch-2,cw,2):g.fillRect(X,Y,2,ch)}
      if(sel.has(r+','+(s+x))){g.fillStyle='#4c8dff66';g.fillRect(X,Y,cw,ch)}
    }}
  $('pst').textContent=`Row ${cur.r+1}, column ${cur.c+1}. ${sel.size} selected.`+(long?` ${long} line(s) are wider than ${S.cols} columns and will ${S.wrap?'wrap':'be cut off'}.`:'');
}
const state=()=>JSON.stringify([G,dirty,src,head,clr,nl,endNl],(k,v)=>v===undefined?null:v);
function restore(s){[G,dirty,src,head,clr,nl,endNl]=JSON.parse(s);G.forEach(R=>R.forEach(x=>{if(x.f===null)delete x.f;if(x.b===null)delete x.b}));sel.clear();draw()}
function snap(){un.push(state());if(un.length>100)un.shift();re=[]}
function cell(r,c){while(G.length<=r)G.push([]);while(G[r].length<=c)G[r].push({c:' '});return G[r][c]}
const picked=()=>[...sel].map(k=>k.split(',').map(Number)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
function edit(fn){if(!sel.size){$('pst').textContent='Drag over the art to select something first.';return}snap();const p=picked();p.forEach(([r,c],i)=>fn(cell(r,c),i,r,c,p));dirty=true;draw()}
function type(t){snap();for(const k of t.replace(/\r/g,'')){if(k==='\n'){cur.r++;cur.c=anchor?anchor.c:0;continue}
  cell(cur.r,cur.c);const o=G[cur.r][cur.c],n={...o,c:k};ins?G[cur.r].splice(cur.c,0,n):G[cur.r][cur.c]=n;cur.c++}dirty=true;sel.clear();draw()}
function hit(e){const b=cv.getBoundingClientRect(),y=Math.max(0,Math.floor((e.clientY-b.top-S.gap)/ch)),v=V[Math.min(V.length-1,Math.floor(tv.scrollTop/ch)+y)]||[0,0];return{r:v[0],c:v[1]+Math.max(0,Math.min(S.cols-1,Math.floor((e.clientX-b.left-S.gap)/cw)))}}
let drag=false,base=new Set();
cv.onpointerdown=e=>{const h=hit(e);if(e.altKey){const k=cell(h.r,h.c);$('pfg').value=color(k.f,k.a&1,0);return}drag=true;cv.setPointerCapture(e.pointerId);anchor=h;cur={...h};base=e.shiftKey?new Set(sel):new Set();sel=new Set(base);document.activeElement.blur();draw()};
cv.onpointermove=e=>{if(!drag)return;const h=hit(e);sel=new Set(base);if(h.r!==anchor.r||h.c!==anchor.c)for(let r=Math.min(h.r,anchor.r);r<=Math.max(h.r,anchor.r);r++)for(let c=Math.min(h.c,anchor.c);c<=Math.max(h.c,anchor.c);c++)sel.add(r+','+c);draw()};
cv.onpointerup=cv.onpointercancel=()=>drag=false;
cv.ondblclick=e=>{const{r,c}=hit(e),R=G[r]||[],f=i=>R[i]&&R[i].c.trim();if(!f(c))return;let a=c,z=c;while(f(a-1))a--;while(f(z+1))z++;for(let i=a;i<=z;i++)sel.add(r+','+i);draw()};
tv.onscroll=draw;
const A={
  code:()=>{$('pcode').style.display='flex';$('psrc').focus()},cancel:()=>$('pcode').style.display='none',
  load:()=>{const t=$('psrc').value;if(!t)return;load(loaded===null?t:loaded);A.cancel()},
  down:()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([out()]));a.download='art.tfx';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)},
  undo:()=>{if(un.length){re.push(state());restore(un.pop())}},redo:()=>{if(re.length){un.push(state());restore(re.pop())}},
  all:()=>{G.forEach((R,r)=>R.forEach((x,c)=>sel.add(r+','+c)));draw()},
  same:()=>{const k=G[cur.r]&&G[cur.r][cur.c];if(!k)return;const q=JSON.stringify(k.f);G.forEach((R,r)=>R.forEach((x,c)=>{if(x.c.trim()&&JSON.stringify(x.f)===q)sel.add(r+','+c)}));draw()},
  fg:()=>edit(k=>k.f=rgb($('pfg').value)),bg:()=>edit(k=>k.b=rgb($('pbg').value)),
  grad:()=>{const p=picked(),cs=p.map(x=>x[1]),lo=Math.min(...cs),w=Math.max(...cs)-lo||1,a=rgb($('pfg').value),b=rgb($('pfg2').value);edit((k,i,r,c)=>k.f=a.map((v,j)=>Math.round(v+(b[j]-v)*(c-lo)/w)))},
  plain:()=>edit(k=>{delete k.f;delete k.b;k.a=0}),bold:()=>edit(k=>k.a^=1),ul:()=>edit(k=>k.a^=2),
  put:()=>{if(!sel.size)return;const[r,c]=picked()[0],t=[...$('ptext').value];snap();picked().forEach(([y,x])=>cell(y,x).c=' ');t.forEach((v,i)=>cell(r,c+i).c=v);dirty=true;draw()},
  find:()=>{const q=[...$('pfind').value];if(!q.length)return;sel.clear();G.forEach((R,r)=>R.forEach((x,c)=>{if(q.every((v,i)=>R[c+i]&&R[c+i].c===v))q.forEach((v,i)=>sel.add(r+','+(c+i)))}));draw()},
  ins:b=>{ins=!ins;b.textContent='Typing: '+(ins?'insert':'overwrite')}
};
$('pt').addEventListener('click',e=>{const a=e.target.dataset.a;if(a)A[a](e.target)});
/* a textarea turns CRLF into LF, so keep the chosen file's exact text */
let loaded=null;$('psrc').oninput=()=>loaded=null;
$('pfile').onchange=async e=>{const f=e.target.files[0];if(f){loaded=await f.text();$('psrc').value=loaded}e.target.value=''};
const open=()=>$('pt').classList.contains('on'),typing=e=>/INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
window.addEventListener('keydown',e=>{
  if(!open())return;const m=e.ctrlKey||e.metaKey,k=e.key,l=k.toLowerCase();
  if(typing(e)){e.stopImmediatePropagation();return}
  e.stopPropagation();
  if(m){if(l==='z'){e.preventDefault();A[e.shiftKey?'redo':'undo']()}else if(l==='y'){e.preventDefault();A.redo()}else if(l==='a'){e.preventDefault();A.all()}return}
  const mv={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0]}[k];
  if(mv){cur.r=Math.max(0,cur.r+mv[0]);cur.c=Math.max(0,cur.c+mv[1]);anchor=null;sel.clear();draw()}
  else if(k==='Escape'){sel.clear();draw()}
  else if((k==='Delete'||k==='Backspace')&&sel.size)edit(x=>x.c=' ');
  else if(k==='Backspace'&&cur.c){snap();cur.c--;cell(cur.r,cur.c);ins?G[cur.r].splice(cur.c,1):G[cur.r][cur.c].c=' ';dirty=true;draw()}
  else if(k==='Delete'){snap();(G[cur.r]||[]).splice(cur.c,1);dirty=true;draw()}
  else if(k==='Enter'){cur.r++;cur.c=anchor?anchor.c:0;draw()}
  else if([...k].length===1)type(k);else return;
  e.preventDefault();
},true);
document.addEventListener('paste',e=>{if(!open()||typing(e))return;e.preventDefault();type(e.clipboardData.getData('text'))});
document.addEventListener('copy',e=>{if(!open()||typing(e)||!sel.size)return;let row=null,t='';picked().forEach(([r,c])=>{if(row!==null&&r!==row)t+='\n';row=r;t+=((G[r]||[])[c]||{c:' '}).c});e.clipboardData.setData('text',t);e.preventDefault()});
setInterval(()=>{if(open()){on=S.blink?!on:true;if(S.blink)draw()}},500);
function show(t){$('pt').classList.add('on');document.activeElement.blur();settings();if(t)load(t);else draw()}
$('px').onclick=()=>$('pt').classList.remove('on');
const rail=document.createElement('button');rail.innerHTML='<b style="font-size:18px;line-height:22px">&gt;_</b>PuTTY';rail.onclick=()=>show();document.querySelector('.rail').insertBefore(rail,$('tCred'));
const b=document.createElement('button');b.className='btn';b.type='button';b.style.cssText='width:100%;margin-top:14px;flex:none';b.textContent='Open in PuTTY editor';b.onclick=()=>show(window.getTfx());if(window.getTfx)$('s3').prepend(b);
})();
