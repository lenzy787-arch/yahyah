document.body.insertAdjacentHTML('beforeend',"<style>\n#pt{position:fixed;inset:0;z-index:20;background:#050507;display:none;flex-direction:column;font:13px Inter,system-ui,sans-serif;color:#ededf2}\n#pt.on{display:flex}#pt button,#pt input,#pt select,#pt textarea{font:inherit;background:#15151b;color:#fff;border:1px solid #2b2b36;border-radius:8px;padding:8px 10px}\n#pt button{cursor:pointer}#pt button:hover{border-color:#6f93ff}#pt button.on,#pt .main{background:#3b6cff;border-color:#3b6cff}\n#pt input[type=color]{width:42px;height:34px;padding:2px;cursor:pointer}\n#ptop{display:flex;flex-wrap:wrap;gap:8px;padding:10px 12px;border-bottom:1px solid #1b1b21;align-items:center}#ptop .sp{flex:1}\n#pbody{flex:1;display:flex;min-height:0;position:relative}#pm{flex:1;display:flex;flex-direction:column;min-width:0;min-height:0}\n#pdesk{flex:1;overflow:auto;padding:20px;display:flex;min-height:0}#pwin{width:max-content;margin:auto;border:1px solid #555;box-shadow:0 20px 60px #000a}\n#ptitle{background:#fff;color:#000;font:12px \"Segoe UI\",sans-serif;padding:7px 10px;display:flex;justify-content:space-between;gap:20px}\n#tv{overflow-y:scroll;overflow-x:hidden;cursor:text;touch-action:none}#tv canvas{position:sticky;top:0;display:block}\n#pst{padding:8px 12px;color:#9a9aaa;border-top:1px solid #1b1b21}\n#pside{width:300px;overflow:auto;padding:4px 14px 20px;border-left:1px solid #1b1b21;background:#09090b}\n#pside h4{margin:18px 0 8px;font-size:14px}.pr{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0;align-items:center}\n.pr>.g{flex:1}#pfade summary{cursor:pointer;font-weight:600;margin:10px 0}#pbar{height:26px;border-radius:8px;border:1px solid #2b2b36}.cl{display:flex;gap:6px;align-items:center;color:#ccd}.pl{color:#9a9aaa;font-size:12px;margin:8px 0 4px}#ppre{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}#ppre button{height:34px;padding:0;font-size:11px;color:#fff;text-shadow:0 1px 2px #000}#ppre button.on{outline:2px solid #fff}\n#pset{display:none;position:absolute;top:0;bottom:0;left:0;width:290px;overflow:auto;background:#101015;padding:12px;z-index:3;border-right:1px solid #333}#pset.on{display:block}\n#pset label{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:6px 0;color:#ccd}#pset label input[type=number],#pset label input[type=text],#pset label select{width:120px}#pset summary{cursor:pointer;font-weight:600;margin:10px 0}\n#pempty{margin:auto;text-align:center;border:2px dashed #3b6cff;border-radius:16px;padding:44px 34px;max-width:420px}#pempty .pr{justify-content:center}\n#pcode{position:fixed;inset:8%;z-index:4;display:none;flex-direction:column;gap:8px;background:#101015;padding:14px;border:1px solid #555;border-radius:12px}#pcode textarea{flex:1;font-family:monospace;white-space:pre}\n@media(max-width:760px){#pbody{flex-direction:column}#pside{width:auto;height:45%;border-left:0}}\n</style>\n<div id=\"pt\">\n<div id=\"ptop\"><button data-a=\"close\">\u2190 Studio</button><button class=\"main\" data-a=\"up\">Upload .tfx</button><button data-a=\"code\">Paste code</button><button data-a=\"undo\">\u21b6 Undo</button><button data-a=\"redo\">\u21b7 Redo</button><span class=\"sp\"></span>\n<select id=\"pzoom\" aria-label=\"Zoom\"><option value=\"fit\">Fit to screen</option><option value=\"1\">100%</option><option value=\"1.5\">150%</option><option value=\"2\">200%</option></select><button data-a=\"settings\">\u2699 PuTTY settings</button><button class=\"main\" data-a=\"down\">Download .tfx</button></div>\n<div id=\"pbody\"><div id=\"pset\"></div>\n<div id=\"pm\"><div id=\"pdesk\"><div id=\"pempty\"><h3>Drop your .tfx file here</h3><p>It opens with its own colors and terminal size.</p><div class=\"pr\"><button class=\"main\" data-a=\"up\">Upload .tfx</button><button data-a=\"code\">Paste code</button><button data-a=\"blank\">Start blank</button></div></div>\n<div id=\"pwin\"><div id=\"ptitle\"><span></span><span>\u2014\u3000\u2610\u3000\u2715</span></div><div id=\"tv\"><canvas></canvas><div></div></div></div></div><div id=\"pst\"></div></div>\n<div id=\"pside\">\n<h4>1. Select</h4><div class=\"pr\" id=\"ptools\"><button data-t=\"box\" class=\"on\">Box</button><button data-t=\"brush\">Brush</button><button data-t=\"color\">Same color</button></div>\n<div class=\"pr\"><button class=\"g\" data-a=\"all\">Everything</button><button class=\"g\" data-a=\"none\">Nothing</button></div>\n<h4>2. Color</h4><div class='pr'><select class='g' id='ptgt' aria-label='Apply colors to'><option value='f'>Colors go on: Text</option><option value='b'>Colors go on: Background</option></select></div><div class='pr'><input type='color' id='pfg' value='#00d4ff'><button class='g' data-a='fg'>Apply solid color</button></div><details open id='pfade'><summary>Fade between 2 colors</summary><div id='pbar'></div><div class='pr'><label class='cl'>From <input type='color' id='pc1' value='#5d21ff'></label><label class='cl'>To <input type='color' id='pc2' value='#00d4ff'></label><button data-a='swap' title='Swap colors'>\u21c4</button></div><div class='pr'><select class='g' id='pdir' aria-label='Fade direction'><option value='h'>Left to right</option><option value='v'>Top to bottom</option><option value='d'>Diagonal \u2198</option><option value='a'>Diagonal \u2199</option></select></div><div class='pr'><button class='g main' data-a='grad'>Apply fade</button></div><div class='pl'>Preset fades (click to use, then change the colors above if you want)</div><div id='ppre'></div></details>\n<div class=\"pr\"><input type=\"color\" id=\"pbg\" value=\"#000080\"><button class=\"g\" data-a=\"bg\">Background color</button></div>\n<div class=\"pr\"><button class=\"g\" data-a=\"bold\">Bold</button><button class=\"g\" data-a=\"ul\">Underline</button><button class=\"g\" data-a=\"plain\">Reset</button></div>\n<h4>3. Edit text</h4><div class=\"pr\"><input class=\"g\" id=\"ptext\" placeholder=\"New text\"><button data-a=\"put\">Replace</button></div>\n<div class=\"pr\"><input class=\"g\" id=\"pfind\" placeholder=\"Find text\"><button data-a=\"find\">Select</button></div>\n<div class=\"pr\">Move <button data-m=\"0,-1\">\u2190</button><button data-m=\"-1,0\">\u2191</button><button data-m=\"1,0\">\u2193</button><button data-m=\"0,1\">\u2192</button></div>\n<div class=\"pr\"><button class=\"g\" data-a=\"erase\">Erase</button><button class=\"g\" data-a=\"ins\">Text follows: ON</button></div>\n<p style=\"color:#9a9aaa\"><b>Text follows ON:</b> typing pushes the text right and deleting pulls it left. <b>OFF:</b> typing writes over and deleting leaves blanks.<br>Click the art and type to add text. Shift adds to a selection. Alt+click picks up a color. With nothing selected, colors apply to all the art.</p></div></div>\n<input type=\"file\" id=\"pfile\" accept=\".tfx,.txt\" hidden>\n<div id=\"pcode\"><b>Paste your full .tfx code</b><textarea id=\"psrc\" spellcheck=\"false\"></textarea><div><button class=\"main\" data-a=\"load\">Load code</button> <button data-a=\"cancel\">Cancel</button></div></div>\n</div>\n");
(()=>{
const $=i=>document.getElementById(i),E='\x1b';
const names=['Default Foreground','Default Bold Foreground','Default Background','Default Bold Background','Cursor Text','Cursor Colour'];
'Black,Red,Green,Yellow,Blue,Magenta,Cyan,White'.split(',').forEach(n=>names.push('ANSI '+n,'ANSI '+n+' Bold'));
const DC='bbbbbb,ffffff,000000,555555,000000,00ff00,000000,555555,bb0000,ff5555,00bb00,55ff55,bbbb00,ffff55,0000bb,5555ff,bb00bb,ff55ff,00bbbb,55ffff,bbbbbb,ffffff'.split(',').map(h=>'#'+h);
let S={cols:80,rows:24,scroll:2000,remote:true,wrap:true,cursor:'block',blink:false,font:'Courier New',size:10,gap:1,title:'root@server: ~ - PuTTY',bold:'colour',true24:true,col:DC.slice()};
try{Object.assign(S,JSON.parse(localStorage.getItem('putty')||'{}'))}catch(e){}
const UI=[['Window',[['cols','Columns'],['rows','Rows'],['scroll','Scrollback lines'],['remote','Allow remote resize']]],['Appearance',[['cursor','Cursor',['block','underline','vertical']],['blink','Blinking cursor'],['font','Font',['Courier New','Consolas','Lucida Console','DejaVu Sans Mono','JetBrains Mono']],['size','Font size (pt)'],['gap','Border gap (px)']]],['Behaviour and terminal',[['title','Window title'],['wrap','Auto wrap mode']]],['Colours',[['bold','Bolded text is',['font','colour','both']],['true24','Allow 24-bit colour']]]];
let G=[[]],V=[],sel=new Set(),cur={r:0,c:0},anchor=null,un=[],re=[],ins=true,src=null,dirty=false,clr='',pre='',nl='\n',endNl=true,cw=8,ch=16,on=true;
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
  snap();src=t;dirty=false;nl=t.includes('\r\n')?'\r\n':'\n';endNl=/\n$/.test(t);clr='';
  const K='<<$clear>>';pre=t.match(/^(?:(?:<<\$clear>>|\x1b\[8;\d+;\d+t)(?:\r?\n)?)*/)[0];t=t.slice(pre.length);
  const m=pre.match(/\x1b\[8;(\d+);(\d+)t/);if(m&&S.remote){S.rows=+m[1];S.cols=+m[2];settings()}
  if(t.replace(/\r?\n$/,'').endsWith(K)){clr='e';t=t.replace(K,'')}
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
  if(!m){S.cols=Math.max(80,...G.map(R=>R.length));S.rows=Math.min(60,Math.max(24,G.length));settings()}
  sel.clear();cur={r:0,c:0};lastSelSig='';hideSizeTip();clearTimeout(selTimer);draw();tv.scrollTop=0;draw();
}
const code=(v,base)=>Array.isArray(v)?[base+8,2,...v]:v<8?[base+v]:v<16?[base+52+v]:[base+8,5,v];
function out(){
  if(!dirty&&src!==null)return src;
  const body=G.map(R=>{let s='',last='';R.forEach(x=>{const q=[];if(x.a&1)q.push(1);if(x.a&2)q.push(4);if(x.a&4)q.push(7);if(x.f!==undefined)q.push(...code(x.f,30));if(x.b!==undefined)q.push(...code(x.b,40));const k=q.join(';');if(k!==last){if(last)s+=E+'[0m';if(k)s+=E+'['+k+'m';last=k}s+=x.c});return s+(last?E+'[0m':'')}).join(nl);
  const K='<<$clear>>';return pre.replace(/\x1b\[8;\d+;\d+t/,E+'[8;'+S.rows+';'+S.cols+'t')+body+(clr==='e'?K:'')+(endNl?nl:'')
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
  {const sig=[...sel].sort().join('|');if(sig!==lastSelSig){lastSelSig=sig;clearTimeout(selTimer);hideSizeTip();if(sel.size)selTimer=setTimeout(showSizeTip,1000)}}
  const none=src===null&&!dirty&&!G.some(R=>R.length)&&!blank;$('pempty').style.display=none?'':'none';$('pwin').style.display=none?'none':'';
  $('ptitle').firstChild.textContent='🖥️ '+S.title;
  const px=S.size*4/3,fam='"'+S.font+'","DejaVu Sans Mono",monospace',d=devicePixelRatio||1;
  g.font=px+'px '+fam;cw=Math.max(1,Math.round(g.measureText('M').width));ch=Math.ceil(px*1.15);
  V=[];let long=0;G.forEach((R,r)=>{if(R.length>S.cols)long++;const n=S.wrap?Math.max(1,Math.ceil(R.length/S.cols)):1;for(let i=0;i<n;i++)V.push([r,i*S.cols])});
  V=V.slice(0,S.rows);
  const gp=S.gap,W=S.cols*cw+gp*2,H=S.rows*ch+gp*2;
  cv.width=W*d;cv.height=H*d;cv.style.width=W+'px';cv.style.height=H+'px';tv.style.height=H+'px';sp.style.height='0px';
  const z=$('pzoom').value,dk=$('pdesk');$('pwin').style.zoom=z==='fit'?Math.max(.2,Math.min(2,(dk.clientWidth-60)/(W+20),(dk.clientHeight-50)/(H+32))):z;
  g.setTransform(d,0,0,d,0,0);g.fillStyle=S.col[2];g.fillRect(0,0,W,H);g.textBaseline='middle';
  const top=0;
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
const state=()=>JSON.stringify([G,dirty,src,pre,clr,nl,endNl],(k,v)=>v===undefined?null:v);
function restore(s){[G,dirty,src,pre,clr,nl,endNl]=JSON.parse(s);G.forEach(R=>R.forEach(x=>{if(x.f===null)delete x.f;if(x.b===null)delete x.b}));sel.clear();draw()}
function snap(){un.push(state());if(un.length>100)un.shift();re=[]}
function cell(r,c){while(G.length<=r)G.push([]);while(G[r].length<=c)G[r].push({c:' '});return G[r][c]}
function isBlankChar(c){return c===undefined||c===' '||c==='\u2800'}
function isBlankCell(r,c){const row=G[r];return isBlankChar(row&&row[c]?row[c].c:undefined)}
function rowBlank(r){const row=G[r];return !row||row.every(x=>isBlankChar(x&&x.c))}
function delSel(){
  if(!sel.size)return;
  if(!ins){edit(x=>x.c=' ');return}
  snap();
  const rows=new Set();sel.forEach(k=>rows.add(+k.split(',')[0]));
  const was=new Set([...rows].filter(r=>!rowBlank(r)));
  const byRow={};sel.forEach(k=>{const p=k.split(','),r=+p[0],c=+p[1];(byRow[r]=byRow[r]||[]).push(c)});
  const firstR=Math.min(...rows),firstC=Math.min(...(byRow[firstR]||[0]));
  Object.keys(byRow).forEach(r=>{if(!G[r])return;byRow[r].sort((a,b)=>b-a).forEach(c=>{if(c<G[r].length)G[r].splice(c,1)})});
  cur.r=firstR;cur.c=firstC;
  const gone=[...was].filter(r=>rowBlank(r)).sort((a,b)=>b-a);
  gone.forEach(r=>{if(G.length>1)G.splice(r,1)});
  if(gone.length){cur.r=Math.max(0,Math.min(firstR,G.length-1));cur.c=0}
  sel.clear();dirty=true;draw();
}
function collapseIfBlank(){
  if(G.length>1&&rowBlank(cur.r)){
    G.splice(cur.r,1);
    if(cur.r>0){cur.r--;cur.c=(G[cur.r]||[]).length}else cur.c=0;
    return true;
  }
  return false;
}
const picked=()=>[...sel].map(k=>k.split(',').map(Number)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
function edit(fn){if(!sel.size){$('pst').textContent='Drag over the art to select something first.';return}snap();const p=picked();p.forEach(([r,c],i)=>fn(cell(r,c),i,r,c,p));dirty=true;draw()}
function type(t){snap();const c0=cur.c;for(const k of t.replace(/\r/g,'')){if(k==='\n'){cur.r++;cur.c=c0;continue}
  cell(cur.r,cur.c);const o=G[cur.r][cur.c],n={...o,c:k};ins?G[cur.r].splice(cur.c,0,n):G[cur.r][cur.c]=n;cur.c++}dirty=true;sel.clear();draw()}
function hit(e){const b=cv.getBoundingClientRect(),k=b.width/parseFloat(cv.style.width)||1,y=Math.max(0,Math.floor(((e.clientY-b.top)/k-S.gap)/ch)),v=V[Math.min(V.length-1,Math.floor(tv.scrollTop/ch)+y)]||[0,0];return{r:v[0],c:v[1]+Math.max(0,Math.min(S.cols-1,Math.floor(((e.clientX-b.left)/k-S.gap)/cw)))}}
let drag=false,base=new Set();
let lineDir='row';
function syncTools(){$('ptools').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.t===tool))}
function selectRow(r){(G[r]||[]).forEach((x,c)=>sel.add(r+','+c))}
function selectCol(c){G.forEach((R,r)=>{if(R[c]!==undefined)sel.add(r+','+c)})}
function selectWord(r,c){const R=G[r]||[],f=i=>R[i]&&R[i].c.trim();if(!f(c))return;let a=c,z=c;while(f(a-1))a--;while(f(z+1))z++;for(let i=a;i<=z;i++)sel.add(r+','+i)}
let clk=0,clkT=0,clkC=null;
let downPt=null,moved=false,downHit=null;
cv.onpointerdown=e=>{const h=hit(e);if(e.altKey){const k=cell(h.r,h.c);$('pfg').value=color(k.f,k.a&1,0);return}
  document.activeElement.blur();cur={...h};
  const now=performance.now();clk=(clkC&&clkC.r===h.r&&clkC.c===h.c&&now-clkT<420)?clk+1:1;clkT=now;clkC=h;
  if(clk>=3){if(!e.shiftKey)sel.clear();selectRow(h.r);draw();return}
  if(clk===2){if(!e.shiftKey)sel.clear();selectWord(h.r,h.c);draw();return}
  if(tool==='color'){if(!e.shiftKey)sel.clear();same();draw();return}
  drag=true;cv.setPointerCapture(e.pointerId);anchor=h;downHit=h;downPt={x:e.clientX,y:e.clientY};moved=false;
  base=e.shiftKey?new Set(sel):new Set();sel=new Set(base);sel.add(h.r+','+h.c);draw()};
cv.onpointermove=e=>{if(!drag)return;
  if(downPt&&(Math.abs(e.clientX-downPt.x)>3||Math.abs(e.clientY-downPt.y)>3))moved=true;
  const h=hit(e);
  if(tool==='brush'){sel.add(h.r+','+h.c);draw();return}
  sel=new Set(base);
  if(h.r!==anchor.r||h.c!==anchor.c)for(let r=Math.min(h.r,anchor.r);r<=Math.max(h.r,anchor.r);r++)for(let c=Math.min(h.c,anchor.c);c<=Math.max(h.c,anchor.c);c++)sel.add(r+','+c);
  draw()};
cv.onpointerup=cv.onpointercancel=()=>{if(drag&&!moved&&downHit&&isBlankCell(downHit.r,downHit.c))sel.clear();drag=false;downPt=null;draw()};
tv.style.overflowY='hidden';
$('pt').addEventListener('pointerdown',e=>{
  if(e.target.closest('#tv,button,input,select,textarea,label,#psize,#pset,#pcode,#ptitle'))return;
  if(sel.size){sel.clear();draw()}
});
const psize=document.createElement('div');psize.id='psize';psize.className='hid';
psize.style.cssText='position:fixed;z-index:30;background:#15151b;border:1px solid #3b6cff;border-radius:8px;padding:6px 10px;display:flex;gap:8px;align-items:center;font:12px Inter,system-ui,sans-serif;color:#fff;box-shadow:0 8px 24px #0009';
document.body.appendChild(psize);
let selTimer=null,lastSelSig='';
function selBoxOf(){
  if(!sel.size)return null;
  let minR=1e9,maxR=-1,minC=1e9,maxC=-1;
  sel.forEach(k=>{const p=k.split(','),r=+p[0],c=+p[1];if(r<minR)minR=r;if(r>maxR)maxR=r;if(c<minC)minC=c;if(c>maxC)maxC=c});
  return{minR,maxR,minC,maxC,w:maxC-minC+1,h:maxR-minR+1};
}
function hideSizeTip(){psize.classList.add('hid')}
function showSizeTip(){
  const b=selBoxOf();if(!b)return;
  const rect=cv.getBoundingClientRect(),k=rect.width/parseFloat(cv.style.width)||1;
  const x=rect.left+(S.gap+(b.maxC+1)*cw)*k,y=rect.top+(S.gap+b.minR*ch)*k;
  psize.innerHTML='';
  const label=document.createElement('span');label.textContent=b.w+' × '+b.h;psize.appendChild(label);
  const btn=document.createElement('button');btn.type='button';btn.textContent='Copy';
  btn.style.cssText='background:#3b6cff;border:0;color:#fff;border-radius:6px;padding:4px 8px;cursor:pointer;font:inherit';
  btn.onclick=()=>{(navigator.clipboard?navigator.clipboard.writeText(b.w+'x'+b.h):Promise.reject()).catch(()=>{});btn.textContent='Copied!';setTimeout(()=>{if(!psize.classList.contains('hid'))btn.textContent='Copy'},1000)};
  psize.appendChild(btn);
  psize.style.left=Math.max(4,Math.min(innerWidth-170,x+6))+'px';
  psize.style.top=Math.max(4,y-34)+'px';
  psize.classList.remove('hid');
}
const A={
  code:()=>{$('pcode').style.display='flex';$('psrc').focus()},cancel:()=>$('pcode').style.display='none',
  load:()=>{const t=$('psrc').value;if(!t)return;load(loaded===null?t:loaded);A.cancel()},
  down:()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([out()]));a.download=fname;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)},
  undo:()=>{if(un.length){re.push(state());restore(un.pop())}},redo:()=>{if(re.length){un.push(state());restore(re.pop())}},
  all:()=>{G.forEach((R,r)=>R.forEach((x,c)=>sel.add(r+','+c)));draw()},
  fg:()=>paint(()=>rgb($('pfg').value)),bg:()=>edit(k=>k.b=rgb($('pbg').value)),
  grad:()=>{const p=targets();if(!p.length)return;const R=p.map(x=>x[0]),C=p.map(x=>x[1]),r0=Math.min(...R),c0=Math.min(...C),h=Math.max(...R)-r0||1,w=Math.max(...C)-c0||1,d=$('pdir').value;st=[$('pc1').value,$('pc2').value];const cs=st.map(rgb);
    paint((r,c)=>{const x=(c-c0)/w,y=(r-r0)/h,t=(d==='h'?x:d==='v'?y:d==='d'?(x+y)/2:(1-x+y)/2)*(cs.length-1),i=Math.min(cs.length-2,t|0);return cs[i].map((v,j)=>Math.round(v+(cs[i+1][j]-v)*(t-i)))})},
  none:()=>{sel.clear();draw()},erase:()=>edit(k=>k.c=' '),up:()=>$('pfile').click(),close:()=>{$('pt').classList.remove('on');hideSizeTip()},
  blank:()=>{blank=true;draw()},settings:()=>$('pset').classList.toggle('on'),
  swap:()=>{const a=$('pc1').value;$('pc1').value=$('pc2').value;$('pc2').value=a;bar()},
  plain:()=>edit(k=>{delete k.f;delete k.b;k.a=0}),bold:()=>edit(k=>k.a^=1),ul:()=>edit(k=>k.a^=2),
  put:()=>{if(!sel.size)return;const[r,c]=picked()[0],t=[...$('ptext').value];snap();picked().forEach(([y,x])=>cell(y,x).c=' ');t.forEach((v,i)=>cell(r,c+i).c=v);dirty=true;draw()},
  find:()=>{const q=[...$('pfind').value];if(!q.length)return;sel.clear();G.forEach((R,r)=>R.forEach((x,c)=>{if(q.every((v,i)=>R[c+i]&&R[c+i].c===v))q.forEach((v,i)=>sel.add(r+','+(c+i)))}));draw()},
  ins:b=>{ins=!ins;b.textContent='Text follows: '+(ins?'ON':'OFF')}
};
let tool='box',blank=false,fname='art.tfx',st=['#5d21ff','#00d4ff'];
function same(){const k=G[cur.r]&&G[cur.r][cur.c];if(!k)return;const q=JSON.stringify(k.f);G.forEach((R,r)=>R.forEach((x,c)=>{if(x.c.trim()&&JSON.stringify(x.f)===q)sel.add(r+','+c)}))}
function targets(){if(sel.size)return picked();const bgm=$('ptgt').value==='b',p=[];G.forEach((R,r)=>R.forEach((x,c)=>{if(x.c.trim()||(bgm&&x.b))p.push([r,c])}));return p}
function paint(fn){const p=targets();if(!p.length)return;snap();const key=$('ptgt').value;p.forEach(([r,c])=>cell(r,c)[key]=fn(r,c));dirty=true;draw()}
function bar(){$('pbar').style.background='linear-gradient(90deg,'+$('pc1').value+','+$('pc2').value+')'}
$('pc1').oninput=$('pc2').oninput=bar;bar();syncTools();
[['Neon','5d21ff,00d4ff'],['Candy','5d21ff,ff2fa0'],['Sunset','ff5f6d,ffc371'],['Ocean','2193b0,6dd5ed'],['Fire','ff0000,ffd000'],['Mint','00b09b,96c93d'],['Ice','ffffff,7aa7ff'],['Grape','8e2de2,ff6ec4'],['Gold','f7971e,ffd200'],['Matrix','00ff66,003b1a'],['Blood','ff0000,5a0000'],['Sky','00c6ff,0072ff']].forEach(([n,v])=>{
  const b=document.createElement('button'),c=v.split(',').map(h=>'#'+h);b.textContent=n;b.title=n+' fade';b.style.background='linear-gradient(90deg,'+c+')';
  b.onclick=()=>{$('pc1').value=c[0];$('pc2').value=c[1];bar();$('ppre').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));A.grad()};$('ppre').append(b)});
function move(dr,dc){if(!sel.size)return;const p=picked();if(p.some(([r,c])=>r+dr<0||c+dc<0))return;snap();const v=p.map(([r,c])=>({...cell(r,c)}));p.forEach(([r,c])=>G[r][c]={c:' '});sel.clear();p.forEach(([r,c],i)=>{cell(r+dr,c+dc);G[r+dr][c+dc]=v[i];sel.add((r+dr)+','+(c+dc))});dirty=true;draw()}
$('pt').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const{a,t:tl,m}=t.dataset;
  if(a)A[a](t);if(m)move(...m.split(',').map(Number));
  if(tl){tool=tl;syncTools()}});
$('pzoom').onchange=draw;window.addEventListener('resize',draw);
async function openFile(f){if(!f)return;if(f.size>5e6){$('pst').textContent='That file is over 5 MB.';return}fname=f.name.replace(/\.txt$/i,'.tfx');load(await f.text());$('pcode').style.display='none'}
$('pt').ondragover=e=>e.preventDefault();$('pt').ondrop=e=>{e.preventDefault();openFile(e.dataTransfer.files[0])};
let loaded=null;$('psrc').oninput=()=>loaded=null;
$('pfile').onchange=e=>{openFile(e.target.files[0]);e.target.value=''};
const open=()=>$('pt').classList.contains('on'),typing=e=>/INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
window.addEventListener('keydown',e=>{
  if(!open())return;const m=e.ctrlKey||e.metaKey,k=e.key,l=k.toLowerCase();
  if(typing(e)){e.stopImmediatePropagation();return}
  e.stopPropagation();
  if(m){if(l==='z'){e.preventDefault();A[e.shiftKey?'redo':'undo']()}else if(l==='y'){e.preventDefault();A.redo()}else if(l==='a'){e.preventDefault();A.all()}return}
  if(k==='Tab'){e.preventDefault();return}
  const mv={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0]}[k];
  if(mv){cur.r=Math.max(0,cur.r+mv[0]);cur.c=Math.max(0,cur.c+mv[1]);anchor=null;sel.clear();draw()}
  else if(k==='Escape'){sel.clear();draw()}
  else if((k==='Delete'||k==='Backspace')&&sel.size)delSel();
  else if(k==='Backspace'&&cur.c){snap();cur.c--;cell(cur.r,cur.c);if(ins){G[cur.r].splice(cur.c,1);collapseIfBlank()}else G[cur.r][cur.c].c=' ';dirty=true;draw()}
  else if(k==='Backspace'){
    if(ins&&cur.r>0){
      snap();
      if(!collapseIfBlank()){
        const curRow=(G[cur.r]||[]).slice();
        G.splice(cur.r,1);cur.r--;
        while(G[cur.r]&&G[cur.r].length&&isBlankChar(G[cur.r][G[cur.r].length-1].c))G[cur.r].pop();
        cur.c=(G[cur.r]||[]).length;
        let z=curRow.length;while(z>0&&isBlankChar(curRow[z-1].c))z--;
        for(let i=0;i<z;i++){cell(cur.r,cur.c+i);G[cur.r][cur.c+i]=curRow[i]}
      }
      dirty=true;draw();
    }
  }
  else if(k==='Delete'){snap();if(ins){(G[cur.r]||[]).splice(cur.c,1);collapseIfBlank()}else cell(cur.r,cur.c).c=' ';dirty=true;draw()}
  else if(k==='Enter'){cur.r++;cur.c=anchor?anchor.c:0;draw()}
  else if([...k].length===1)type(k);else return;
  e.preventDefault();
},true);
document.addEventListener('paste',e=>{if(!open()||typing(e))return;e.preventDefault();type(e.clipboardData.getData('text'))});
document.addEventListener('copy',e=>{if(!open()||typing(e)||!sel.size)return;let row=null,t='';picked().forEach(([r,c])=>{if(row!==null&&r!==row)t+='\n';row=r;t+=((G[r]||[])[c]||{c:' '}).c});e.clipboardData.setData('text',t);e.preventDefault()});
setInterval(()=>{if(open()){on=S.blink?!on:true;if(S.blink)draw()}},500);
function show(t){$('pt').classList.add('on');document.activeElement.blur();settings();if(t)load(t);else draw()}
const rail=document.createElement('button');rail.innerHTML='<b style="font-size:18px;line-height:22px">&gt;_</b>PuTTY';rail.onclick=()=>show();document.querySelector('.rail').insertBefore(rail,$('tCred'));
const b=document.createElement('button');b.className='btn';b.type='button';b.style.cssText='width:100%;margin-top:14px;flex:none';b.textContent='Open in PuTTY editor';b.onclick=()=>show(window.getTfx());if(window.getTfx)$('s3').prepend(b);
})();
