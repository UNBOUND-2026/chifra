/* v5.29: child and teen avatars (boy/girl × D I S C), drawn in SVG with soft 3D shading so children no longer show adult faces.
   kidAv(type, gender, age) — age 'u6' | 'k' (6–12) | 't' (13–17). Same viewBox and animation classes as the adult cartoon avatars. */
var KID_N=0;
function kidAv(k,g,age){
  g=avG(k,g); var teen=age==='t', id='kv'+(++KID_N), v=k+g;
  var sk={D:'#e3a676',I:'#efbd92',S:'#d99a6a',C:'#f1c6a0'}[k]||'#e8b48a', cl={D:'#d23a2e',I:'#f2b300',S:'#21a15d',C:'#1f4fa3'}[k]||'#888';
  var hair={D:'#1d1411',I:'#5a3220',S:'#6e4326',C:'#2a1a12'}[k];
  var d='<defs><radialGradient id="'+id+'s" cx="40%" cy="32%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></radialGradient>'+
    '<linearGradient id="'+id+'c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>'+
    '<radialGradient id="'+id+'h" cx="38%" cy="25%" r="80%"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></radialGradient></defs>';
  var o=d, H=function(p){ return '<path d="'+p+'" fill="'+hair+'"/><path d="'+p+'" fill="url(#'+id+'h)"/>'; };
  /* hair behind the head */
  if(v==='Df') o+='<g fill="'+hair+'"><circle cx="24" cy="62" r="11"/><circle cx="96" cy="62" r="11"/><circle cx="21" cy="78" r="8"/><circle cx="99" cy="78" r="8"/></g><circle cx="29" cy="52" r="3.5" fill="#d23a2e"/><circle cx="91" cy="52" r="3.5" fill="#d23a2e"/>';
  if(v==='Sf') o+=H('M28 50 Q27 18 60 18 Q93 18 92 50 L95 '+(teen?108:96)+' Q78 '+(teen?100:90)+' 60 90 Q42 '+(teen?100:90)+' 25 '+(teen?108:96)+'Z');
  if(v==='If') o+='<g fill="'+hair+'"><circle cx="30" cy="48" r="13"/><circle cx="90" cy="48" r="13"/><circle cx="27" cy="66" r="11"/><circle cx="93" cy="66" r="11"/>'+(teen?'<circle cx="30" cy="82" r="9"/><circle cx="90" cy="82" r="9"/>':'')+'</g>';
  /* body */
  var bw=teen?14:22;
  o+='<path d="M'+bw+' 124 Q'+(bw+2)+' '+(teen?92:97)+' 60 '+(teen?89:93)+' Q'+(118-bw)+' '+(teen?92:97)+' '+(120-bw)+' 124Z" fill="'+cl+'"/><path d="M'+bw+' 124 Q'+(bw+2)+' '+(teen?92:97)+' 60 '+(teen?89:93)+' Q'+(118-bw)+' '+(teen?92:97)+' '+(120-bw)+' 124Z" fill="url(#'+id+'c)"/>';
  if(k==='D') o+= teen?'<path d="M46 92 Q60 104 74 92" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="3"/><path d="M52 98 L50 118 M68 98 L70 118" stroke="#fff" stroke-width="2" stroke-linecap="round"/>':'<path d="M60 102 l3 6 6 .6 -4.6 4 1.4 6.2 -5.8-3.2 -5.8 3.2 1.4-6.2 -4.6-4 6-.6z" fill="#fff" opacity=".9"/>';
  if(k==='I') o+='<path d="M48 93 L60 103 L72 93 L68 90 L60 96 L52 90Z" fill="#fff3c4"/>';
  if(k==='S') o+='<path d="M50 93 L60 112 L70 93 Q60 97 50 93Z" fill="#f6f1e6"/><circle cx="56" cy="114" r="1.8" fill="rgba(0,0,0,.25)"/>';
  if(k==='C') o+='<path d="M48 93 L60 101 L72 93 L70 99 L60 104 L50 99Z" fill="#fff"/>';
  o+='<rect x="54" y="'+(teen?76:80)+'" width="12" height="16" rx="5" fill="'+sk+'"/>';
  /* head */
  var cy=teen?50:53, rx=teen?26:30, ry=teen?29:30, ex=teen?11:12, ey=teen?51:55, er=teen?5.6:7, eh=teen?6.6:8;
  o+='<g class="avhead"><circle cx="'+(60-rx-1)+'" cy="'+(cy+4)+'" r="6" fill="'+sk+'"/><circle cx="'+(61+rx)+'" cy="'+(cy+4)+'" r="6" fill="'+sk+'"/>'+
     '<ellipse cx="60" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+sk+'"/><ellipse cx="60" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="url(#'+id+'s)"/>';
  /* hair on top */
  var T=cy-ry;
  if(v==='Dm') o+=H('M'+(60-rx)+' '+(cy-4)+' Q'+(60-rx)+' '+(T-2)+' 60 '+(T-2)+' Q'+(60+rx)+' '+(T-2)+' '+(60+rx)+' '+(cy-4)+' L'+(60+rx-6)+' '+(T+12)+' L'+(60+12)+' '+(T+8)+' L66 '+(T+14)+' L58 '+(T+7)+' L50 '+(T+14)+' L46 '+(T+8)+' L'+(60-rx+6)+' '+(T+13)+'Z')+H('M48 '+(T)+' L52 '+(T-8)+' L58 '+(T)+' L64 '+(T-9)+' L70 '+(T)+' L76 '+(T-6)+' L78 '+(T+4)+'Z');
  if(v==='Df') o+=H('M'+(60-rx)+' '+(cy+2)+' Q'+(60-rx-1)+' '+(T-2)+' 60 '+(T-2)+' Q'+(60+rx+1)+' '+(T-2)+' '+(60+rx)+' '+(cy+2)+' Q'+(60+rx-4)+' '+(T+14)+' 62 '+(T+12)+' Q48 '+(T+16)+' '+(60-rx+4)+' '+(T+18)+'Z');
  if(v==='Im') o+='<g fill="'+hair+'">'+[[-rx+6,8],[-rx+14,1],[-6,-3],[6,-3],[rx-14,1],[rx-6,8],[-rx+2,16],[rx-2,16]].map(function(c){ return '<circle cx="'+(60+c[0])+'" cy="'+(T+c[1]+4)+'" r="'+(teen?7.5:8.5)+'"/>'; }).join('')+'</g>';
  if(v==='If') o+=H('M'+(60-rx)+' '+(cy-2)+' Q'+(60-rx)+' '+(T-2)+' 60 '+(T-2)+' Q'+(60+rx)+' '+(T-2)+' '+(60+rx)+' '+(cy-2)+' Q'+(60+rx-6)+' '+(T+12)+' 64 '+(T+10)+' Q54 '+(T+16)+' '+(60-rx+3)+' '+(T+16)+'Z')+(teen?'':'<g fill="'+hair+'"><circle cx="38" cy="'+(T+2)+'" r="10"/><circle cx="82" cy="'+(T+2)+'" r="10"/></g><circle cx="38" cy="'+(T+11)+'" r="2.6" fill="#f2b300"/><circle cx="82" cy="'+(T+11)+'" r="2.6" fill="#f2b300"/>');
  if(v==='Sm') o+=H('M'+(60-rx)+' '+(cy-2)+' Q'+(60-rx)+' '+(T-3)+' 58 '+(T-3)+' Q'+(60+rx)+' '+(T-3)+' '+(60+rx)+' '+(cy-2)+' Q'+(60+rx-4)+' '+(T+10)+' 70 '+(T+9)+' Q56 '+(T+5)+' 46 '+(T+12)+' Q'+(60-rx+4)+' '+(T+14)+' '+(60-rx)+' '+(cy-2)+'Z');
  if(v==='Sf') o+=H('M'+(60-rx)+' '+(cy+2)+' Q'+(60-rx)+' '+(T-2)+' 60 '+(T-2)+' Q'+(60+rx)+' '+(T-2)+' '+(60+rx)+' '+(cy+2)+' Q'+(60+rx-8)+' '+(T+10)+' 60 '+(T+8)+' Q'+(60-rx+8)+' '+(T+10)+' '+(60-rx)+' '+(cy+2)+'Z');
  if(v==='Cm') o+=H('M'+(60-rx)+' '+(cy-4)+' Q'+(60-rx)+' '+(T-2)+' 60 '+(T-2)+' Q'+(60+rx)+' '+(T-2)+' '+(60+rx)+' '+(cy-4)+' Q'+(60+rx-3)+' '+(T+12)+' 76 '+(T+12)+' L44 '+(T+12)+' Q'+(60-rx+3)+' '+(T+12)+' '+(60-rx)+' '+(cy-4)+'Z');
  if(v==='Cf') o+='<circle cx="60" cy="'+(T-4)+'" r="'+(teen?10:11)+'" fill="'+hair+'"/>'+H('M'+(60-rx)+' '+(cy-2)+' Q'+(60-rx)+' '+(T-1)+' 60 '+(T-1)+' Q'+(60+rx)+' '+(T-1)+' '+(60+rx)+' '+(cy-2)+' Q'+(60+rx-4)+' '+(T+10)+' 60 '+(T+9)+' Q'+(60-rx+4)+' '+(T+10)+' '+(60-rx)+' '+(cy-2)+'Z')+'<rect x="52" y="'+(T-6)+'" width="16" height="4" rx="2" fill="#1f4fa3"/>';
  /* brows */
  var by=ey-er-4;
  o+= k==='D'?'<path d="M'+(60-ex-6)+' '+(by-1)+' L'+(60-ex+5)+' '+(by+2)+' M'+(60+ex+6)+' '+(by-1)+' L'+(60+ex-5)+' '+(by+2)+'" stroke="'+hair+'" stroke-width="2.6" stroke-linecap="round"/>'
     : '<path d="M'+(60-ex-6)+' '+(by+1)+' Q'+(60-ex)+' '+(by-3)+' '+(60-ex+6)+' '+(by+1)+' M'+(60+ex-6)+' '+(by+1)+' Q'+(60+ex)+' '+(by-3)+' '+(60+ex+6)+' '+(by+1)+'" fill="none" stroke="'+hair+'" stroke-width="2.3" stroke-linecap="round"/>';
  /* eyes (I laughs with closed eyes) */
  if(k==='I') o+='<g class="aveyes" fill="none" stroke="#1b1410" stroke-width="2.8" stroke-linecap="round"><path d="M'+(60-ex-5)+' '+(ey+1)+' Q'+(60-ex)+' '+(ey-5)+' '+(60-ex+5)+' '+(ey+1)+'"/><path d="M'+(60+ex-5)+' '+(ey+1)+' Q'+(60+ex)+' '+(ey-5)+' '+(60+ex+5)+' '+(ey+1)+'"/></g>';
  else o+='<g class="aveyes"><ellipse cx="'+(60-ex)+'" cy="'+ey+'" rx="'+er+'" ry="'+eh+'" fill="#fff"/><ellipse cx="'+(60+ex)+'" cy="'+ey+'" rx="'+er+'" ry="'+eh+'" fill="#fff"/><circle cx="'+(61-ex)+'" cy="'+(ey+1)+'" r="'+(er*.68)+'" fill="#3a2414"/><circle cx="'+(61+ex)+'" cy="'+(ey+1)+'" r="'+(er*.68)+'" fill="#3a2414"/><circle cx="'+(61-ex)+'" cy="'+(ey+1)+'" r="'+(er*.36)+'" fill="#120c08"/><circle cx="'+(61+ex)+'" cy="'+(ey+1)+'" r="'+(er*.36)+'" fill="#120c08"/><circle cx="'+(63-ex)+'" cy="'+(ey-1.5)+'" r="'+(er*.24)+'" fill="#fff"/><circle cx="'+(63+ex)+'" cy="'+(ey-1.5)+'" r="'+(er*.24)+'" fill="#fff"/></g>';
  if(g==='f'&&k!=='I') o+='<path d="M'+(60-ex-er+.5)+' '+(ey-eh+3)+' l-2.5 -2 M'+(60+ex+er-.5)+' '+(ey-eh+3)+' l2.5 -2" stroke="#1b1410" stroke-width="1.4" stroke-linecap="round"/>';
  if(k==='C') o+='<g fill="none" stroke="#1d3a6b" stroke-width="2.2"><circle cx="'+(60-ex)+'" cy="'+ey+'" r="'+(er+3.5)+'"/><circle cx="'+(60+ex)+'" cy="'+ey+'" r="'+(er+3.5)+'"/><path d="M'+(60-ex+er+3.5)+' '+ey+' L'+(60+ex-er-3.5)+' '+ey+'"/></g>';
  o+='<circle cx="'+(60-ex-6)+'" cy="'+(ey+11)+'" r="'+(teen?4:5.5)+'" fill="#ff6f6f" opacity=".38"/><circle cx="'+(60+ex+6)+'" cy="'+(ey+11)+'" r="'+(teen?4:5.5)+'" fill="#ff6f6f" opacity=".38"/>';
  /* nose + mouth */
  var my=ey+(teen?16:15);
  o+='<path d="M58 '+(my-6)+' Q60 '+(my-4)+' 62 '+(my-6)+'" fill="none" stroke="rgba(120,60,30,.45)" stroke-width="1.8" stroke-linecap="round"/>';
  o+= k==='I' ? '<path d="M48 '+my+' Q60 '+(my+15)+' 72 '+my+' Q60 '+(my+3)+' 48 '+my+'Z" fill="#8e2a22"/><path d="M50 '+(my+.6)+' Q60 '+(my+3.4)+' 70 '+(my+.6)+' L69 '+(my+2.6)+' Q60 '+(my+5)+' 51 '+(my+2.6)+'Z" fill="#fff"/><ellipse cx="60" cy="'+(my+9)+'" rx="5" ry="2.4" fill="#e66"/>'
     : k==='D' ? '<path d="M51 '+(my+1)+' Q61 '+(my+8)+' 70 '+(my-1)+'" fill="none" stroke="#7a2a22" stroke-width="2.8" stroke-linecap="round"/>'
     : k==='S' ? '<path d="M51 '+my+' Q60 '+(my+8)+' 69 '+my+' Q60 '+(my+3)+' 51 '+my+'Z" fill="#8e2a22"/><path d="M53 '+(my+.8)+' Q60 '+(my+3)+' 67 '+(my+.8)+'" fill="none" stroke="#fff" stroke-width="1.6"/>'
     : '<path d="M53 '+(my+1)+' Q60 '+(my+6)+' 67 '+(my+1)+'" fill="none" stroke="#7a2a22" stroke-width="2.6" stroke-linecap="round"/>';
  o+='</g>';
  o+='<g class="avarm"><path d="M92 106 Q104 96 104 78" fill="none" stroke="'+cl+'" stroke-width="10" stroke-linecap="round"/><circle cx="104" cy="72" r="7" fill="'+sk+'"/><path d="M99 66 L98 61 M103 64 L103 58 M107 65 L108 60" stroke="'+sk+'" stroke-width="3" stroke-linecap="round"/></g>';
  return '<span class="av av-'+k+' avkid" data-k="'+k+'"><svg viewBox="0 0 120 124" aria-hidden="true">'+o+'</svg></span>';
}
function pAv(p){ return p&&p.rel==='child' ? kidAv(p.t,p.g,p.age) : avatar(p.t,p.g); }
