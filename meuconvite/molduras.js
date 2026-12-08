/* =====================================================================
   Meu Convite — MOLDURAS DO CONVITE (versão 2)
   Desenhos em SVG gerados no tamanho exato do convite (tela e imagem do
   WhatsApp). Mantém todos os códigos antigos (classica, floral, deco,
   minimal, folhas, aquarela, noite e <tipo>_0 a <tipo>_5) para não
   alterar eventos já cadastrados, e acrescenta novos modelos.
   Inspiração: estilos mais usados por Canva, Paperless Post, Minted e
   Greetings Island (floral, aquarela, rústico, moderno, vintage, luxo) e
   tendências 2026 (pérolas, opalescente, azul serenity, kraft, barroco).
   ===================================================================== */

const MOLDURAS = {
  classica:{nome:'Clássica dourada'},
  floral:{nome:'Floral rosé', pad:true},
  deco:{nome:'Art déco', pad:true},
  minimal:{nome:'Minimalista'},
  folhas:{nome:'Eucalipto', pad:true},
  aquarela:{nome:'Aquarela'},
  noite:{nome:'Noite estrelada', escura:true},
  marmore:{nome:'Mármore & ouro', pad:true},
  barroco:{nome:'Barroco dourado', pad:true},
  tropical:{nome:'Tropical', pad:true},
  renda:{nome:'Renda'},
  boho:{nome:'Boho terracota', pad:true},
  perolas:{nome:'Pérolas', pad:true},
  opala:{nome:'Opalescente'},
  serenity:{nome:'Azul serenity', pad:true},
  kraft:{nome:'Kraft rústico', pad:true},
  vinho:{nome:'Bordô & ouro', escura:true, pad:true},
  esmeralda:{nome:'Esmeralda & ouro', escura:true, pad:true},
  rosas:{nome:'Rosas vermelhas', pad:true},
  girassol:{nome:'Girassóis', pad:true}
};

const PALETAS_EVENTO = {
 casamento:['#9C7243','#FCF7ED','#EBD8B9','alianças'], aniversario:['#B54E74','#FFF8FC','#F4C9DD','balões'],
 '15anos':['#8559A5','#FCF6FF','#E8D3F4','estrelas'], formatura:['#2A5E68','#F4FAFA','#C1DCDC','capelo'],
 empresarial:['#245B89','#F5F8FC','#C6DAEF','geométrico'], cha_bebe:['#A06A46','#FFFBF3','#F1DEC3','nuvens'],
 batizado:['#8E7D46','#FFFEF7','#EDE6BF','cruz'], aniversario_infantil:['#C36C21','#FFFCF2','#F7DEA0','balões'],
 noivado:['#AA6275','#FFFAFC','#F1CED8','alianças'], bodas:['#967239','#FFFCF1','#EAD9AD','alianças'],
 cha_revelacao:['#8F688C','#FFFAFE','#F2D8E9','nuvens'], cha_panela:['#AD634D','#FFF9F5','#F1D4C5','flores'],
 comunhao:['#78834D','#FDFFF6','#E3E9BF','cruz'], crisma:['#A34D4D','#FFF8F7','#EECBC8','cruz'],
 religioso:['#6C6998','#FAF9FF','#DBD9EF','cruz'], confraternizacao:['#377E70','#F7FFFC','#C9E9DE','estrelas'],
 natal:['#A13D42','#FFFAF5','#EDD2BE','pinheiro'], reveillon:['#98702D','#FFFEF6','#F1DFAD','estrelas'],
 churrasco:['#AB572F','#FFFAF1','#EED8B5','geométrico'], festa_tematica:['#9262AA','#FFFAFF','#EAD3F0','estrelas'],
 show:['#A24B89','#FFF7FD','#EECBE6','notas'], palestra:['#2A737F','#F5FDFF','#CAE7EC','geométrico'],
 inauguracao:['#2D688A','#F5FBFF','#CCE3F0','geométrico'], beneficente:['#A94F6B','#FFF9FC','#F0D1DD','coração'],
 esportivo:['#378154','#F7FFF8','#CFEBD2','bola'], outro:['#726298','#FCFAFF','#DED5F1','estrelas']
};
/* 12 estilos por tipo de evento (os 6 primeiros mantêm os códigos antigos) */
const ESTILOS_CONVITE = ['Essencial','Arco elegante','Jardim','Celebração','Geometria','Medalhão',
  'Aquarela','Ramos dourados','Renda','Noite de gala','Moderno','Filigrana'];
const ESTILOS_PAD = [true,true,true,false,true,true,false,true,false,true,false,true];
for(const [tipo,p] of Object.entries(PALETAS_EVENTO)) ESTILOS_CONVITE.forEach((nome,j)=>{
 MOLDURAS[tipo+'_'+j]={nome,evento:tipo,estilo:j,paleta:p,pad:ESTILOS_PAD[j],escura:j===9};
});
const modelosEvento = tipo => Object.entries(MOLDURAS).filter(([k,m])=>!m.evento || m.evento===tipo).sort((a,b)=>Number(!!b[1].evento)-Number(!!a[1].evento));
const modeloPadrao = tipo => tipo+'_0';
const modeloCompativel = (id,tipo) => MOLDURAS[id] && (!MOLDURAS[id].evento || MOLDURAS[id].evento===tipo);

/* ---------------------- utilitários de cor ---------------------- */
const MC_hex = h => { h=h.replace('#',''); return [0,2,4].map(i=>parseInt(h.substr(i,2),16)); };
const MC_rgb = a => '#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const MC_mix = (c1,c2,t) => { const a=MC_hex(c1), b=MC_hex(c2); return MC_rgb(a.map((v,i)=>v+(b[i]-v)*t)); };

/* ---------------------- kit de desenho ---------------------- */
function MC_kit(W, H){
  const u = W / 440;   // unidade proporcional à largura
  const n = v => +(v*u).toFixed(2);
  const k = {W,H,u,n, defs:''};
  k.metal = (id, c0, c1, c2) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c0}"/><stop offset=".32" stop-color="${c1}"/><stop offset=".5" stop-color="${c2}"/><stop offset=".72" stop-color="${c1}"/><stop offset="1" stop-color="${c0}"/></linearGradient>`;
  k.ouro = () => k.metal('g','#7E5D2B','#C9A464','#FBEFCB');
  k.borda = (ins, cor, lw, rx=0, extra='') => `<rect x="${n(ins)}" y="${n(ins)}" width="${(W-2*n(ins)).toFixed(2)}" height="${(H-2*n(ins)).toFixed(2)}" rx="${n(rx)}" fill="none" stroke="${cor}" stroke-width="${n(lw)}" ${extra}/>`;
  /* repete um desenho (feito no canto superior esquerdo) nos 4 cantos */
  k.quatro = g => `<g>${g}</g><g transform="translate(${W},0) scale(-1,1)">${g}</g><g transform="translate(0,${H}) scale(1,-1)">${g}</g><g transform="translate(${W},${H}) scale(-1,-1)">${g}</g>`;
  k.diag = g => `<g>${g}</g><g transform="translate(${W},${H}) scale(-1,-1)">${g}</g>`;
  k.espelho = g => `<g>${g}</g><g transform="translate(${W},0) scale(-1,1)">${g}</g>`;
  k.topoBase = g => `<g>${g}</g><g transform="translate(0,${H}) scale(1,-1)">${g}</g>`;
  k.folha = (x, y, len, ang, cor, larg=3.1, op=1) => `<path transform="translate(${n(x)},${n(y)}) rotate(${ang})" d="M0 0 Q${n(len/2)} ${n(-len/larg)} ${n(len)} 0 Q${n(len/2)} ${n(len/larg)} 0 0Z" fill="${cor}" opacity="${op}"/>`;
  k.folhaNervura = (x, y, len, ang, cor, nerv) => `<g transform="translate(${n(x)},${n(y)}) rotate(${ang})"><path d="M0 0 Q${n(len/2)} ${n(-len/3)} ${n(len)} 0 Q${n(len/2)} ${n(len/3)} 0 0Z" fill="${cor}"/><path d="M${n(len*.08)} 0 L${n(len*.9)} 0" stroke="${nerv}" stroke-width="${n(.7)}" opacity=".7"/></g>`;
  k.flor = (x, y, r, c1, c2, p=6) => { let s=''; for(let i=0;i<p;i++) s+=`<ellipse cx="0" cy="${n(-r*.55)}" rx="${n(r*.42)}" ry="${n(r*.6)}" fill="${c1}" transform="rotate(${i*360/p})"/>`;
    return `<g transform="translate(${n(x)},${n(y)})">${s}<circle r="${n(r*.34)}" fill="${c2}"/></g>`; };
  /* rosa em camadas (vista de cima) */
  k.rosa = (x, y, r, cor, esc, claro) => { let s=`<circle r="${n(r)}" fill="${cor}"/>`;
    for (let i=0;i<5;i++){ const a=i*72+18, rr=r*.98; s+=`<path d="M0 0 Q${n(Math.cos((a-40)*Math.PI/180)*rr*1.25)} ${n(Math.sin((a-40)*Math.PI/180)*rr*1.25)} ${n(Math.cos(a*Math.PI/180)*rr)} ${n(Math.sin(a*Math.PI/180)*rr)}" fill="none" stroke="${esc}" stroke-width="${n(r*.07)}" opacity=".55"/>`; }
    s+=`<circle r="${n(r*.62)}" fill="${claro}" opacity=".35"/><path d="M${n(-r*.35)} ${n(r*.05)} A${n(r*.36)} ${n(r*.36)} 0 1 1 ${n(r*.2)} ${n(r*.3)} A${n(r*.2)} ${n(r*.2)} 0 1 1 ${n(-r*.05)} ${n(-r*.08)}" fill="none" stroke="${esc}" stroke-width="${n(r*.09)}" opacity=".7" stroke-linecap="round"/>`;
    return `<g transform="translate(${n(x)},${n(y)})">${s}</g>`; };
  /* ramo curvo com folhas alternadas: quadrática (x0,y0)->(cx,cy)->(x1,y1) */
  k.ramo = (x0,y0,cx,cy,x1,y1, qt, tam, cores, haste, larg=3.1) => {
    let s=`<path d="M${n(x0)} ${n(y0)} Q${n(cx)} ${n(cy)} ${n(x1)} ${n(y1)}" fill="none" stroke="${haste}" stroke-width="${n(1.6)}" stroke-linecap="round"/>`;
    for (let i=1;i<=qt;i++){ const t=i/(qt+1), it=1-t;
      const x=it*it*x0+2*it*t*cx+t*t*x1, y=it*it*y0+2*it*t*cy+t*t*y1;
      const dx=2*it*(cx-x0)+2*t*(x1-cx), dy=2*it*(cy-y0)+2*t*(y1-cy), ang=Math.atan2(dy,dx)*180/Math.PI;
      const lado = i%2 ? 1 : -1, len = tam*(1-t*.45);
      s+=k.folha(x,y,len,ang+lado*48,cores[i%cores.length],larg); }
    return s; };
  /* eucalipto: haste com folhas redondas */
  k.eucalipto = (x0,y0,cx,cy,x1,y1, qt, r, cores, haste) => {
    let s=`<path d="M${n(x0)} ${n(y0)} Q${n(cx)} ${n(cy)} ${n(x1)} ${n(y1)}" fill="none" stroke="${haste}" stroke-width="${n(1.3)}"/>`;
    for (let i=1;i<=qt;i++){ const t=i/(qt+1), it=1-t;
      const x=it*it*x0+2*it*t*cx+t*t*x1, y=it*it*y0+2*it*t*cy+t*t*y1;
      const dx=2*it*(cx-x0)+2*t*(x1-cx), dy=2*it*(cy-y0)+2*t*(y1-cy), a=Math.atan2(dy,dx);
      const lado = i%2 ? 1 : -1, rr=r*(1-t*.4), ox=Math.cos(a+lado*Math.PI/2)*rr*.9, oy=Math.sin(a+lado*Math.PI/2)*rr*.9;
      s+=`<ellipse cx="${n(x+ox)}" cy="${n(y+oy)}" rx="${n(rr)}" ry="${n(rr*.86)}" fill="${cores[i%cores.length]}" opacity=".92"/>`; }
    return s; };
  /* voluta / arabesco (espiral em C) */
  k.voluta = (x, y, r, ang, cor, lw=1.4) => `<path transform="translate(${n(x)},${n(y)}) rotate(${ang})" d="M0 0 C${n(r*.2)} ${n(-r*.9)} ${n(r*1.5)} ${n(-r*.9)} ${n(r*1.4)} ${n(-r*.1)} C${n(r*1.35)} ${n(r*.45)} ${n(r*.75)} ${n(r*.55)} ${n(r*.7)} ${n(r*.1)} C${n(r*.68)} ${n(-r*.18)} ${n(r*.95)} ${n(-r*.25)} ${n(r*1.02)} ${n(-r*.05)}" fill="none" stroke="${cor}" stroke-width="${n(lw)}" stroke-linecap="round"/>`;
  /* estrela de 4 pontas */
  k.brilho = (x, y, r, cor, op=1) => `<path transform="translate(${n(x)},${n(y)})" d="M0 ${n(-r)} Q${n(r*.14)} ${n(-r*.14)} ${n(r)} 0 Q${n(r*.14)} ${n(r*.14)} 0 ${n(r)} Q${n(-r*.14)} ${n(r*.14)} ${n(-r)} 0 Q${n(-r*.14)} ${n(-r*.14)} 0 ${n(-r)}Z" fill="${cor}" opacity="${op}"/>`;
  /* sequência de elementos ao longo de uma borda (repete conforme o tamanho) */
  k.aoLongo = (ins, passo, fn, cantos=true) => { let s=''; const x0=n(ins), y0=n(ins), x1=W-n(ins), y1=H-n(ins), p=n(passo);
    const nx=Math.max(2,Math.round((x1-x0)/p)), ny=Math.max(2,Math.round((y1-y0)/p)), px=(x1-x0)/nx, py=(y1-y0)/ny;
    for(let i=cantos?0:1;i<=nx-(cantos?0:1);i++){ s+=fn(x0+i*px,y0,0); s+=fn(x0+i*px,y1,180); }
    for(let i=1;i<ny;i++){ s+=fn(x0,y0+i*py,270); s+=fn(x1,y0+i*py,90); }
    return s; };
  /* bico de renda ao longo da borda (meias-luas viradas para fora) */
  k.renda = (ins, raio, cor, fundo) => { const r=n(raio), x0=n(ins), y0=n(ins), x1=W-n(ins), y1=H-n(ins);
    const nx=Math.round((x1-x0)/(2*r)), ny=Math.round((y1-y0)/(2*r)), rx=(x1-x0)/nx/2, ry=(y1-y0)/ny/2;
    let d=`M${x0} ${y0}`;
    for(let i=0;i<nx;i++) d+=` A${rx} ${rx} 0 0 1 ${(x0+(2*i+2)*rx).toFixed(2)} ${y0}`;
    for(let i=0;i<ny;i++) d+=` A${ry} ${ry} 0 0 1 ${x1} ${(y0+(2*i+2)*ry).toFixed(2)}`;
    for(let i=0;i<nx;i++) d+=` A${rx} ${rx} 0 0 1 ${(x1-(2*i+2)*rx).toFixed(2)} ${y1}`;
    for(let i=0;i<ny;i++) d+=` A${ry} ${ry} 0 0 1 ${x0} ${(y1-(2*i+2)*ry).toFixed(2)}`;
    let furos=''; for(let i=0;i<nx;i++){ const cx=(x0+(2*i+1)*rx).toFixed(2); furos+=`<circle cx="${cx}" cy="${(y0-rx*.45).toFixed(2)}" r="${(rx*.2).toFixed(2)}" fill="${fundo}"/><circle cx="${cx}" cy="${(y1+rx*.45).toFixed(2)}" r="${(rx*.2).toFixed(2)}" fill="${fundo}"/>`; }
    for(let i=0;i<ny;i++){ const cy=(y0+(2*i+1)*ry).toFixed(2); furos+=`<circle cx="${(x0-ry*.45).toFixed(2)}" cy="${cy}" r="${(ry*.2).toFixed(2)}" fill="${fundo}"/><circle cx="${(x1+ry*.45).toFixed(2)}" cy="${cy}" r="${(ry*.2).toFixed(2)}" fill="${fundo}"/>`; }
    return `<path d="${d}Z" fill="${cor}"/>${furos}`; };
  k.ruido = (id, freq, oct, seed, matriz) => `<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="${oct}" seed="${seed}"/><feColorMatrix values="${matriz}"/></filter>`;
  k.aquarelaDefs = (id, cor) => `<radialGradient id="${id}"><stop offset="0" stop-color="${cor}" stop-opacity=".85"/><stop offset=".5" stop-color="${cor}" stop-opacity=".4"/><stop offset="1" stop-color="${cor}" stop-opacity="0"/></radialGradient>`;
  k.mancha = (x, y, r, f, filtro='url(#wc)') => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="url(#${f})" filter="${filtro}"/>`;
  k.wcFiltro = () => `<filter id="wc" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="${n(38)}"/></filter>`;
  k.svg = (bg, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${k.defs}</defs>${bg}${body}</svg>`;
  return k;
}

/* ---------------------- motivos por tipo de evento ---------------------- */
function MC_motivo(k, motivo, x, y, escala, cor){
  const n=k.n; let art='';
  if(motivo==='balões') art='<ellipse cx="-13" cy="-5" rx="10" ry="14"/><ellipse cx="11" cy="-10" rx="11" ry="15"/><path d="M-13 9Q-20 28 0 40M11 5Q22 26 0 40" fill="none"/>';
  else if(motivo==='alianças') art='<circle cx="-10" cy="0" r="17" fill="none" stroke-width="4"/><circle cx="12" cy="0" r="17" fill="none" stroke-width="4"/><path d="M12-17l-4-6h8z"/>';
  else if(motivo==='cruz') art='<path d="M-4-25H4V-5H20V3H4V25H-4V3H-20V-5H-4Z"/>';
  else if(motivo==='capelo') art='<path d="M-30-8L0-22L30-8L0 6ZM-18 3V16Q0 28 18 16V3M29-8V22" fill="none" stroke-width="3"/>';
  else if(motivo==='nuvens') art='<path d="M-25 12Q-40-4-20-12Q-16-34 6-23Q25-28 29-9Q45 13 22 15Z" fill="none" stroke-width="2"/><circle cx="-12" cy="28" r="3"/><circle cx="8" cy="29" r="3"/>';
  else if(motivo==='pinheiro') art='<path d="M0-30L-14-12H-8L-23 8H-14L-30 27H30L14 8H23L8-12H14Z"/><path d="M0 27V38" stroke-width="5"/>';
  else if(motivo==='notas') art='<path d="M-15 15V-20L20-27V8M-15-12L20-19" fill="none" stroke-width="4"/><ellipse cx="-23" cy="18" rx="9" ry="6"/><ellipse cx="12" cy="12" rx="9" ry="6"/>';
  else if(motivo==='coração') art='<path d="M0 25C-60-10-17-45 0-20C17-45 60-10 0 25Z" fill="none" stroke-width="3"/>';
  else if(motivo==='bola') art='<circle r="27" fill="none" stroke-width="2"/><path d="M0-13L13-4L8 12H-8L-13-4ZM0-13V-27M13-4L26-8M8 12L16 22M-8 12L-16 22M-13-4L-26-8" fill="none" stroke-width="2"/>';
  else if(motivo==='flores') art='<circle r="9"/>'+Array.from({length:6},(_,i)=>`<ellipse cx="0" cy="-18" rx="8" ry="13" fill="none" transform="rotate(${i*60})"/>`).join('');
  else if(motivo==='geométrico') art='<path d="M0-26L22-13V13L0 26L-22 13V-13Z" fill="none" stroke-width="2.4"/><path d="M0-13L11-6V6L0 13L-11 6V-6Z"/>';
  else art='<path d="M0-26L6-6L26 0L6 6L0 26L-6 6L-26 0L-6-6Z" fill="none" stroke-width="2"/>';
  return `<g transform="translate(${n(x)},${n(y)}) scale(${(k.u*escala).toFixed(3)})" fill="${cor}" stroke="${cor}" stroke-width="1.4">${art}</g>`;
}

/* ---------------------- 12 estilos por tipo de evento ---------------------- */
function modeloSVG(id, W, H){
  const m=MOLDURAS[id], [a,b,c,motivo]=m.paleta, j=m.estilo, k=MC_kit(W,H), n=k.n, hh=H/k.u;
  const esc=MC_mix(a,'#000000',.25), med=MC_mix(a,c,.5), cla=MC_mix(c,'#FFFFFF',.35);
  k.defs = k.metal('gm', esc, a, MC_mix(c,'#FFFFFF',.55)) + k.ouro();
  let bg=`<rect width="${W}" height="${H}" fill="${b}"/>`, d='';
  const cantoneira = (cor) => `<path d="M${n(14)} ${n(70)} V${n(14)} H${n(70)}" fill="none" stroke="${cor}" stroke-width="${n(2.4)}"/><path d="M${n(24)} ${n(52)} V${n(24)} H${n(52)}" fill="none" stroke="${cor}" stroke-width="${n(1)}"/><circle cx="${n(24)}" cy="${n(24)}" r="${n(3.2)}" fill="${cor}"/>`;
  switch(j){
    case 0: { /* Essencial: filete duplo + cantoneiras + motivo */
      bg=`<linearGradient id="pp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${MC_mix(b,'#FFFFFF',.6)}"/><stop offset="1" stop-color="${b}"/></linearGradient>`; k.defs+=bg; bg=`<rect width="${W}" height="${H}" fill="url(#pp)"/>`;
      d = k.borda(18,'url(#gm)',1.8,6) + k.borda(26,c,1,3) + k.quatro(cantoneira('url(#gm)')) + MC_motivo(k,motivo,W/2/k.u,50,.5,a); break; }
    case 1: { /* Arco elegante: arco duplo de capela */
      const arco = (ins, lw, cor) => `<path d="M${n(ins)} ${(H-n(ins)).toFixed(1)} V${n(150+ins*.3)} Q${n(ins)} ${n(ins)} ${W/2} ${n(ins)} Q${W-n(ins)} ${n(ins)} ${W-n(ins)} ${n(150+ins*.3)} V${(H-n(ins)).toFixed(1)} Z" fill="none" stroke="${cor}" stroke-width="${n(lw)}"/>`;
      d = `<path d="M${n(22)} ${(H-n(22)).toFixed(1)} V${n(157)} Q${n(22)} ${n(22)} ${W/2} ${n(22)} Q${W-n(22)} ${n(22)} ${W-n(22)} ${n(157)} V${(H-n(22)).toFixed(1)} Z" fill="${MC_mix(b,'#FFFFFF',.7)}"/>`
        + arco(16,2.2,'url(#gm)') + arco(26,1,c) + MC_motivo(k,motivo,W/2/k.u,62,.55,a)
        + k.brilho(W/2/k.u-46,70,5,a,.7) + k.brilho(W/2/k.u+46,70,5,a,.7); break; }
    case 2: { /* Jardim: ramos botânicos nos cantos opostos */
      const folhas=[med,a,MC_mix(a,'#5B7A4E',.35),c];
      const g = k.ramo(10,150,20,30,150,10,9,34,folhas,esc) + k.ramo(14,96,40,48,96,14,6,22,[c,med],esc)
        + k.flor(42,42,15,cla,a) + k.flor(78,24,9,c,a) + k.flor(24,78,9,c,a);
      d = k.borda(18,'url(#gm)',1.4,12) + k.diag(`<g>${g}</g>`) + MC_motivo(k,motivo,W/2/k.u,48,.45,a); break; }
    case 3: { /* Celebração: confetes e serpentinas */
      let s=''; let seed=11; const rnd=()=>{ seed=(seed*16807)%2147483647; return seed/2147483647; };
      const cores=[a,c,med,MC_mix(a,'#E8B04A',.5)];
      const faixa=(y0,y1)=>{ for(let i=0;i<46;i++){ const x=rnd()*440, y=y0+rnd()*(y1-y0), cor=cores[i%4], t=rnd();
        if(t<.4) s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(2+rnd()*3)}" fill="${cor}"/>`;
        else if(t<.75) s+=`<rect x="${n(x)}" y="${n(y)}" width="${n(4)}" height="${n(10)}" rx="${n(1)}" fill="${cor}" transform="rotate(${Math.round(rnd()*180)} ${n(x)} ${n(y)})"/>`;
        else s+=`<path d="M${n(x)} ${n(y)} q${n(6)} ${n(-8)} ${n(12)} 0 t${n(12)} 0" fill="none" stroke="${cor}" stroke-width="${n(1.8)}" stroke-linecap="round"/>`; } };
      faixa(8,95); faixa(hh-95,hh-8);
      d = k.borda(15,c,1.4,16) + s + MC_motivo(k,motivo,56,54,.55,a) + MC_motivo(k,motivo,384,hh-54,.55,a); break; }
    case 4: { /* Geometria: art déco na cor do evento */
      const g = `<path d="M${n(14)} ${n(90)} V${n(14)} H${n(90)}" fill="none" stroke="url(#gm)" stroke-width="${n(2.6)}"/><path d="M${n(26)} ${n(70)} V${n(26)} H${n(70)}" fill="none" stroke="url(#gm)" stroke-width="${n(1.2)}"/><path d="M${n(38)} ${n(54)} V${n(38)} H${n(54)}" fill="none" stroke="url(#gm)" stroke-width="${n(1.2)}"/><rect x="${n(44)}" y="${n(44)}" width="${n(8)}" height="${n(8)}" fill="url(#gm)" transform="rotate(45 ${n(48)} ${n(48)})"/>`;
      let leque=''; for(let i=0;i<=10;i++){ const ang=Math.PI*(i/10); leque+=`<line x1="${W/2}" y1="${n(16)}" x2="${(W/2+Math.cos(ang)*n(52)).toFixed(1)}" y2="${(n(16)+Math.sin(ang)*n(52)).toFixed(1)}" stroke="url(#gm)" stroke-width="${n(1.1)}"/>`; }
      leque += `<path d="M${W/2-n(52)} ${n(16)} A${n(52)} ${n(52)} 0 0 0 ${W/2+n(52)} ${n(16)}" fill="none" stroke="url(#gm)" stroke-width="${n(2)}"/><path d="M${W/2-n(36)} ${n(16)} A${n(36)} ${n(36)} 0 0 0 ${W/2+n(36)} ${n(16)}" fill="none" stroke="url(#gm)" stroke-width="${n(1)}"/>`;
      d = k.borda(14,'url(#gm)',2.4) + k.borda(21,'url(#gm)',.9) + k.quatro(g) + k.topoBase(leque); break; }
    case 5: { /* Medalhão: medalhão no topo + filete arredondado */
      const cx=W/2, cy=n(64);
      let raios=''; for(let i=0;i<24;i++){ const ang=i*15*Math.PI/180; raios+=`<line x1="${(cx+Math.cos(ang)*n(38)).toFixed(1)}" y1="${(cy+Math.sin(ang)*n(38)).toFixed(1)}" x2="${(cx+Math.cos(ang)*n(i%2?44:48)).toFixed(1)}" y2="${(cy+Math.sin(ang)*n(i%2?44:48)).toFixed(1)}" stroke="url(#gm)" stroke-width="${n(1.2)}"/>`; }
      d = k.borda(16,'url(#gm)',1.6,26) + k.borda(23,c,.8,20) + raios
        + `<circle cx="${cx}" cy="${cy}" r="${n(36)}" fill="${MC_mix(b,'#FFFFFF',.6)}" stroke="url(#gm)" stroke-width="${n(2)}"/><circle cx="${cx}" cy="${cy}" r="${n(30)}" fill="${cla}" opacity=".55"/>`
        + MC_motivo(k,motivo,W/2/k.u,64,.62,a)
        + `<path d="M${W/2-n(120)} ${(H-n(34)).toFixed(1)} H${W/2-n(14)} M${W/2+n(14)} ${(H-n(34)).toFixed(1)} H${W/2+n(120)}" stroke="url(#gm)" stroke-width="${n(1.2)}"/>` + k.brilho(W/2/k.u,hh-34,6,a); break; }
    case 6: { /* Aquarela na paleta do evento */
      k.defs += k.wcFiltro() + k.aquarelaDefs('w1',a) + k.aquarelaDefs('w2',c) + k.aquarelaDefs('w3',med);
      d = k.mancha(10,10,150,'w2') + k.mancha(110,-30,90,'w1') + k.mancha(-30,110,80,'w3')
        + k.mancha(430,hh-10,150,'w2') + k.mancha(330,hh+30,90,'w1') + k.mancha(470,hh-110,80,'w3')
        + k.diag(k.ramo(6,120,16,26,120,6,7,26,[a,esc,med],esc,3.4)) + k.borda(16,'url(#gm)',1,12,'opacity=".8"'); break; }
    case 7: { /* Ramos dourados: ramos metálicos nos 4 cantos */
      const g = k.ramo(8,118,18,24,118,8,8,24,['url(#gm)'],'url(#gm)',3.6) + k.brilho(30,30,5,a);
      d = k.borda(20,c,1,10) + k.quatro(g) + MC_motivo(k,motivo,W/2/k.u,46,.42,a); break; }
    case 8: { /* Renda: bico de renda na cor clara + filete */
      d = k.renda(22,9,cla,b) + `<rect x="${n(22)}" y="${n(22)}" width="${W-n(44)}" height="${H-n(44)}" fill="${b}"/>` + k.borda(28,'url(#gm)',1.2) + k.borda(33,c,.6)
        + k.aoLongo(28,22,(x,y)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${n(1.6)}" fill="${a}"/>`); break; }
    case 9: { /* Noite de gala: fundo escuro na cor do evento + ouro */
      const e1=MC_mix(a,'#0B0F1A',.62), e2=MC_mix(a,'#05070C',.82);
      k.defs += `<radialGradient id="ng" cx=".5" cy=".3" r=".9"><stop offset="0" stop-color="${e1}"/><stop offset="1" stop-color="${e2}"/></radialGradient>`;
      bg = `<rect width="${W}" height="${H}" fill="url(#ng)"/>`;
      let st=''; let seed=5; const rnd=()=>{ seed=(seed*16807)%2147483647; return seed/2147483647; };
      for(let i=0;i<Math.round(hh/10);i++) st+=`<circle cx="${(rnd()*W).toFixed(1)}" cy="${(rnd()*H).toFixed(1)}" r="${(n(.5)+rnd()*n(1.1)).toFixed(2)}" fill="#F6E7BE" opacity="${(.15+rnd()*.45).toFixed(2)}"/>`;
      d = st + k.borda(14,'url(#g)',2.2,8) + k.borda(21,'url(#g)',.8,5) + k.quatro(cantoneira('url(#g)')) + MC_motivo(k,motivo,W/2/k.u,52,.5,'#D9B877'); break; }
    case 10: { /* Moderno: blocos de cor orgânicos + linha fina */
      d = `<path d="M0 0 H${n(250)} C${n(190)} ${n(40)} ${n(150)} ${n(30)} ${n(110)} ${n(70)} C${n(70)} ${n(110)} ${n(40)} ${n(90)} 0 ${n(160)} Z" fill="${c}" opacity=".75"/><path d="M0 0 H${n(150)} C${n(110)} ${n(20)} ${n(70)} ${n(30)} ${n(40)} ${n(60)} C${n(20)} ${n(80)} ${n(10)} ${n(70)} 0 ${n(100)} Z" fill="${med}" opacity=".55"/>`;
      d = k.diag(d) + `<circle cx="${(W-n(70)).toFixed(1)}" cy="${n(70)}" r="${n(26)}" fill="none" stroke="${a}" stroke-width="${n(1.2)}"/><circle cx="${n(70)}" cy="${(H-n(70)).toFixed(1)}" r="${n(18)}" fill="${a}" opacity=".18"/>`
        + `<rect x="${n(30)}" y="${n(30)}" width="${W-n(60)}" height="${H-n(60)}" fill="none" stroke="${a}" stroke-width="${n(.8)}"/>`; break; }
    case 11: { /* Filigrana: volutas nos cantos e no topo */
      const g = k.voluta(30,64,26,-90,'url(#gm)',1.6) + k.voluta(64,30,26,0,'url(#gm)',1.6) + k.voluta(38,96,16,-110,'url(#gm)',1.1) + k.voluta(96,38,16,20,'url(#gm)',1.1)
        + `<circle cx="${n(32)}" cy="${n(32)}" r="${n(5)}" fill="url(#gm)"/><circle cx="${n(32)}" cy="${n(32)}" r="${n(10)}" fill="none" stroke="url(#gm)" stroke-width="${n(.9)}"/>`;
      const topo = k.espelho(k.voluta(W/2/k.u+6,30,22,0,'url(#gm)',1.4)) + k.brilho(W/2/k.u,24,6,a);
      d = k.borda(18,'url(#gm)',1.2,4) + k.quatro(g) + k.topoBase(topo); break; }
  }
  return k.svg(bg, d);
}

/* ---------------------- molduras universais ---------------------- */
function molduraSVG(id, W, H){
  if(MOLDURAS[id]?.evento) return modeloSVG(id,W,H);
  const k=MC_kit(W,H), n=k.n, hh=H/k.u; k.defs = k.ouro();
  let bg='', d='';
  const papel = (c1,c2) => { k.defs+=`<linearGradient id="pp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`; return `<rect width="${W}" height="${H}" fill="url(#pp)"/>`; };
  switch(id){
    case 'classica': { /* usado no canvas e na miniatura */
      bg = papel('#FFFEFB','#F5ECDC'); d = k.borda(10,'url(#g)',1.6,6) + k.borda(16,'#C9A464',.8,4,'stroke-opacity=".5"'); break; }
    case 'floral': {
      bg = papel('#FFFDF9','#FBF1EC');
      const verdes=['#9DB08B','#B7C6A6','#86A077','#A9BB98'];
      const g = k.ramo(6,170,14,40,170,6,8,40,verdes,'#7E9470') + k.ramo(10,110,34,60,110,10,5,26,verdes,'#7E9470')
        + k.rosa(52,52,28,'#EDBFC3','#C97F89','#FFFFFF') + k.rosa(104,26,16,'#F4D5D2','#D99AA2','#FFFFFF') + k.rosa(26,104,16,'#F4D5D2','#D99AA2','#FFFFFF')
        + k.flor(86,76,8,'#F8E3DE','#E3A7AC',5) + k.flor(76,92,5,'#FFFFFF','#E3A7AC',5) + k.flor(132,18,6,'#F8E3DE','#E3A7AC',5);
      d = k.borda(16,'url(#g)',1.4,12) + k.quatro(`<g transform="scale(1.08)">${g}</g>`); break; }
    case 'deco': {
      bg = papel('#FFFDF7','#F8F0E0');
      const g = `<path d="M${n(12)} ${n(96)} V${n(12)} H${n(96)}" fill="none" stroke="url(#g)" stroke-width="${n(2.6)}"/><path d="M${n(24)} ${n(76)} V${n(24)} H${n(76)}" fill="none" stroke="url(#g)" stroke-width="${n(1.2)}"/><path d="M${n(36)} ${n(58)} V${n(36)} H${n(58)}" fill="none" stroke="url(#g)" stroke-width="${n(1.2)}"/><rect x="${n(42)}" y="${n(42)}" width="${n(9)}" height="${n(9)}" fill="url(#g)" transform="rotate(45 ${n(46.5)} ${n(46.5)})"/><path d="M${n(12)} ${n(110)} V${n(150)} M${n(110)} ${n(12)} H${n(150)}" stroke="url(#g)" stroke-width="${n(1)}"/>`;
      let leque=''; for(let i=0;i<=12;i++){ const ang=Math.PI*(i/12); leque+=`<line x1="${W/2}" y1="${n(14)}" x2="${(W/2+Math.cos(ang)*n(56)).toFixed(1)}" y2="${(n(14)+Math.sin(ang)*n(56)).toFixed(1)}" stroke="url(#g)" stroke-width="${n(1.1)}"/>`; }
      leque += `<path d="M${W/2-n(56)} ${n(14)} A${n(56)} ${n(56)} 0 0 0 ${W/2+n(56)} ${n(14)}" fill="none" stroke="url(#g)" stroke-width="${n(2.2)}"/><path d="M${W/2-n(38)} ${n(14)} A${n(38)} ${n(38)} 0 0 0 ${W/2+n(38)} ${n(14)}" fill="none" stroke="url(#g)" stroke-width="${n(1)}"/>`;
      d = k.borda(12,'url(#g)',2.6) + k.borda(19,'url(#g)',1) + k.quatro(g) + k.topoBase(leque); break; }
    case 'minimal': {
      bg = `<rect width="${W}" height="${H}" fill="#FFFFFF"/>`;
      const dia = y => `<rect x="${W/2-n(5)}" y="${(y-n(5)).toFixed(1)}" width="${n(10)}" height="${n(10)}" fill="#fff" stroke="#2B2B2B" stroke-width="${n(1)}" transform="rotate(45 ${W/2} ${y.toFixed(1)})"/>`;
      d = k.borda(20,'#2B2B2B',1) + k.borda(25,'#2B2B2B',.4) + `<rect x="${W/2-n(18)}" y="${n(14)}" width="${n(36)}" height="${n(16)}" fill="#fff"/><rect x="${W/2-n(18)}" y="${(H-n(30)).toFixed(1)}" width="${n(36)}" height="${n(16)}" fill="#fff"/>` + dia(n(22)) + dia(H-n(22)); break; }
    case 'folhas': { /* Eucalipto */
      bg = papel('#FBFAF5','#F2F2EA');
      const cores=['#8FA88F','#A7BDA6','#7D987E','#B9CBB6'];
      const g = k.eucalipto(-4,200,20,30,200,-4,14,10,cores,'#6E8B6E') + k.eucalipto(4,120,30,60,120,4,8,7,cores,'#6E8B6E') + k.ramo(20,80,30,40,80,20,5,20,['#9DB693','#7F9C79'],'#6E8B69');
      d = k.borda(16,'#A9B8A0',1.2,10) + k.diag(`<g>${g}</g>`); break; }
    case 'aquarela': {
      bg = `<rect width="${W}" height="${H}" fill="#FFFFFF"/>`;
      k.defs += k.wcFiltro() + k.aquarelaDefs('a1','#F6C9B5') + k.aquarelaDefs('a2','#CDBEE8') + k.aquarelaDefs('a3','#F2B8C6') + k.aquarelaDefs('a4','#BFE0DA');
      let lados=''; for(let y=230, i=0; y<hh-200; y+=260, i++) lados += k.mancha(i%2?450:-10, y, 90, ['a4','a1','a2','a3'][i%4]);
      d = k.mancha(20,20,170,'a1') + k.mancha(150,-20,100,'a3') + k.mancha(420,30,160,'a2') + k.mancha(20,hh-30,160,'a2') + k.mancha(420,hh-20,170,'a3') + k.mancha(290,hh+20,100,'a4') + lados
        + k.diag(k.ramo(6,130,14,28,130,6,8,24,['#B9A2D6','#E59AA9','#9FC9C1'],'#9C8FB5',3.4)) + k.borda(16,'url(#g)',1,12); break; }
    case 'noite': {
      k.defs += `<linearGradient id="nb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22304A"/><stop offset="1" stop-color="#0D1220"/></linearGradient>`;
      bg = `<rect width="${W}" height="${H}" fill="url(#nb)"/>`;
      let st=''; let seed=7; const rnd=()=>{ seed=(seed*16807)%2147483647; return seed/2147483647; };
      for(let i=0;i<Math.round(hh/5);i++) st+=`<circle cx="${(rnd()*W).toFixed(1)}" cy="${(rnd()*H).toFixed(1)}" r="${(n(.5)+rnd()*n(1.3)).toFixed(2)}" fill="#F6E7BE" opacity="${(.2+rnd()*.55).toFixed(2)}"/>`;
      for(let i=0;i<8;i++) st+=k.brilho(20+rnd()*400, i%2? 20+rnd()*90 : hh-20-rnd()*90, 3+rnd()*4, '#F6E7BE', .85);
      const lua = `<circle cx="${(W-n(62)).toFixed(1)}" cy="${n(62)}" r="${n(20)}" fill="url(#g)"/><circle cx="${(W-n(54)).toFixed(1)}" cy="${n(56)}" r="${n(18)}" fill="#22304A"/>`;
      d = st + lua + k.borda(14,'url(#g)',2.2,14) + k.borda(21,'url(#g)',.9,10); break; }
    case 'marmore': {
      k.defs += `<filter id="mv" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${(.0035/k.u).toFixed(5)} ${(.009/k.u).toFixed(5)}" numOctaves="5" seed="23"/><feColorMatrix values="0 0 0 0 .58  0 0 0 0 .56  0 0 0 0 .55  1 0 0 0 0"/><feComponentTransfer><feFuncA type="table" tableValues="0 0 0 0 0 .08 .55 .08 0 0 0 0 0 0"/></feComponentTransfer></filter><filter id="mv2" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${(.006/k.u).toFixed(5)} ${(.014/k.u).toFixed(5)}" numOctaves="4" seed="41"/><feColorMatrix values="0 0 0 0 .78  0 0 0 0 .66  0 0 0 0 .45  1 0 0 0 0"/><feComponentTransfer><feFuncA type="table" tableValues="0 0 0 0 0 0 .5 0 0 0 0 0 0 0"/></feComponentTransfer></filter>`;
      bg = papel('#FCFBF9','#F3F1EE') + `<rect width="${W}" height="${H}" filter="url(#mv)"/><rect width="${W}" height="${H}" filter="url(#mv2)" opacity=".8"/>`;
      const g = `<path d="M${n(14)} ${n(110)} V${n(30)} Q${n(14)} ${n(14)} ${n(30)} ${n(14)} H${n(110)}" fill="none" stroke="url(#g)" stroke-width="${n(2.4)}"/><path d="M${n(24)} ${n(80)} V${n(36)} Q${n(24)} ${n(24)} ${n(36)} ${n(24)} H${n(80)}" fill="none" stroke="url(#g)" stroke-width="${n(1)}"/>` + k.brilho(30,30,7,'url(#g)');
      d = k.borda(14,'url(#g)',1,0,'stroke-dasharray="0"') + k.quatro(g); break; }
    case 'barroco': {
      bg = papel('#FFFDF6','#F6ECD6');
      const g = k.voluta(26,70,30,-90,'url(#g)',2) + k.voluta(70,26,30,0,'url(#g)',2) + k.voluta(30,112,18,-110,'url(#g)',1.3) + k.voluta(112,30,18,20,'url(#g)',1.3)
        + k.voluta(50,50,14,45,'url(#g)',1.2) + k.folha(40,40,30,45,'url(#g)',4) + `<circle cx="${n(28)}" cy="${n(28)}" r="${n(6)}" fill="url(#g)"/><circle cx="${n(28)}" cy="${n(28)}" r="${n(11)}" fill="none" stroke="url(#g)" stroke-width="${n(1)}"/>`;
      const topo = k.espelho(k.voluta(W/2/k.u+8,26,26,0,'url(#g)',1.6) + k.voluta(W/2/k.u+6,42,14,20,'url(#g)',1.1));
      d = k.borda(16,'url(#g)',2,0) + k.borda(22,'url(#g)',.8,0) + k.quatro(g) + k.topoBase(topo + k.brilho(W/2/k.u,22,7,'url(#g)')); break; }
    case 'tropical': {
      bg = papel('#FCFBF6','#F4F1E6');
      const costela = (x,y,s,ang,cor) => { let p=`<path d="M0 0 C${-30} ${-20} ${-38} ${-60} ${-6} ${-86} C${30} ${-70} ${38} ${-24} 0 0Z" fill="${cor}"/>`;
        for(let i=0;i<5;i++){ const yy=-16-i*14; p+=`<path d="M${-34+i*2} ${yy+4} L${-6} ${yy-2} M${34-i*2} ${yy+4} L${6} ${yy-2}" stroke="#FCFBF6" stroke-width="5" stroke-linecap="round"/>`; }
        p+=`<path d="M0 0 C-2 -30 -3 -60 -6 -84" stroke="#FCFBF6" stroke-width="1.5" fill="none" opacity=".6"/>`;
        return `<g transform="translate(${n(x)},${n(y)}) rotate(${ang}) scale(${(k.u*s).toFixed(3)})">${p}</g>`; };
      const palma = (x,y,ang,cor) => { let p=''; for(let i=0;i<11;i++){ const t=i/10; p+=k.folha(x+Math.cos(ang*Math.PI/180)*t*80, y+Math.sin(ang*Math.PI/180)*t*80, 30-t*14, ang+(i%2?60:-60), cor, 6); } return `<path d="M${n(x)} ${n(y)} l${n(Math.cos(ang*Math.PI/180)*84)} ${n(Math.sin(ang*Math.PI/180)*84)}" stroke="${cor}" stroke-width="${n(1.4)}"/>`+p; };
      const g = palma(0,30,20,'#7FA27A') + palma(30,0,70,'#6E9369') + costela(36,96,1.05,-150,'#3F6E4F') + costela(96,30,.9,-115,'#4E7F5C') + costela(16,30,.7,-170,'#5E8F69')
        + k.flor(70,70,10,'#F2A88C','#E07F5F',5);
      d = k.borda(18,'#C9A464',1,10) + k.diag(`<g>${g}</g>`); break; }
    case 'renda': {
      bg = `<rect width="${W}" height="${H}" fill="#F6EFE6"/>`;
      d = k.renda(16,10,'#FFFFFF','#F6EFE6') + `<rect x="${n(16)}" y="${n(16)}" width="${W-n(32)}" height="${H-n(32)}" fill="#FFFDFB"/>`
        + k.borda(24,'#D9C3A5',1,0,'stroke-dasharray="'+n(2)+' '+n(3)+'"') + k.borda(30,'url(#g)',1) + k.aoLongo(16,20,(x,y)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${n(1.4)}" fill="#E6D3B8"/>`); break; }
    case 'boho': {
      bg = papel('#FBF5EE','#F3E6D7');
      const pampa = (x,y,ang,len) => { let p=`<path d="M0 0 L${len} 0" stroke="#B89A76" stroke-width="1.4"/>`; for(let i=0;i<34;i++){ const t=.2+i/34*.8; p+=`<path d="M${len*t} 0 q${4} ${(i%2?-1:1)*(7+t*12)} ${12+t*8} ${(i%2?-1:1)*(5+t*13)}" stroke="#CDB08B" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".9"/>`; }
        return `<g transform="translate(${n(x)},${n(y)}) rotate(${ang}) scale(${k.u.toFixed(3)})">${p}</g>`; };
      const arcos = `<path d="M${n(-30)} ${n(150)} A${n(150)} ${n(150)} 0 0 1 ${n(150)} ${n(-30)}" fill="none" stroke="#C97B5A" stroke-width="${n(14)}"/><path d="M${n(-30)} ${n(122)} A${n(122)} ${n(122)} 0 0 1 ${n(122)} ${n(-30)}" fill="none" stroke="#E2A27F" stroke-width="${n(12)}"/><path d="M${n(-30)} ${n(98)} A${n(98)} ${n(98)} 0 0 1 ${n(98)} ${n(-30)}" fill="none" stroke="#EFCBB0" stroke-width="${n(10)}"/>`;
      const g = arcos + pampa(8,150,-62,110) + pampa(150,8,-28,110) + pampa(40,120,-50,80) + k.folha(20,60,40,-70,'#9AA27C',3.4) + k.folha(60,20,40,-20,'#9AA27C',3.4);
      d = k.diag(`<g>${g}</g>`) + k.borda(24,'#C97B5A',.8,14,'opacity=".6"'); break; }
    case 'perolas': {
      bg = papel('#FFFEFC','#F7F3EE');
      k.defs += `<radialGradient id="pr" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#F1ECE6"/><stop offset="1" stop-color="#CFC6BE"/></radialGradient>`;
      const perola = (x,y,r) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${n(r)}" fill="url(#pr)"/>`;
      const fio = k.aoLongo(18,11,(x,y)=>perola(x,y,4.6));
      const cacho = k.quatro(perola(n(36),n(36),12)+perola(n(60),n(30),8)+perola(n(30),n(60),8)+perola(n(78),n(32),5.5)+perola(n(32),n(78),5.5)+perola(n(92),n(34),4)+perola(n(34),n(92),4)+k.brilho(52,52,5,'url(#g)'));
      let gota=''; for(let i=0;i<7;i++){ const ang=Math.PI*(.15+.7*i/6), r2=60; gota+=perola(W/2+Math.cos(ang)*n(r2), n(10)+Math.sin(ang)*n(r2*.45), 3.2); }
      d = fio + cacho + k.topoBase(gota) + k.borda(28,'url(#g)',.8,6); break; }
    case 'opala': {
      k.defs += `<linearGradient id="op" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F9E7F0"/><stop offset=".25" stop-color="#E6ECFB"/><stop offset=".5" stop-color="#E5F6F0"/><stop offset=".75" stop-color="#FBF1E1"/><stop offset="1" stop-color="#EFE4FA"/></linearGradient><linearGradient id="op2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".0"/><stop offset=".5" stop-color="#FFFFFF" stop-opacity=".75"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient>`;
      bg = `<rect width="${W}" height="${H}" fill="url(#op)"/><rect width="${W}" height="${H}" fill="url(#op2)"/>`;
      d = `<rect x="${n(22)}" y="${n(22)}" width="${W-n(44)}" height="${H-n(44)}" rx="${n(18)}" fill="#FFFFFF" fill-opacity=".55" stroke="#FFFFFF" stroke-width="${n(2)}"/>` + k.borda(14,'url(#g)',1,24)
        + k.brilho(40,40,8,'#FFFFFF') + k.brilho(400,hh-40,8,'#FFFFFF') + k.brilho(60,62,4,'#E9D9F5') + k.brilho(380,hh-62,4,'#D6EDF5'); break; }
    case 'serenity': {
      bg = papel('#F7FAFE','#EAF1FA');
      k.defs += k.wcFiltro() + k.aquarelaDefs('s1','#A9C4E8') + k.aquarelaDefs('s2','#C9DAF2');
      const g = k.mancha(10,10,120,'s1') + k.mancha(90,-20,70,'s2') + k.ramo(4,140,12,30,140,4,8,26,['#7E9CC9','#9DB6DB','#6D8DBD'],'#6D8DBD',3.3) + k.flor(44,44,13,'#FFFFFF','#7E9CC9',6) + k.flor(78,26,7,'#DCE7F6','#7E9CC9',5);
      d = k.diag(`<g>${g}</g>`) + k.borda(16,'#9DB6DB',1.2,12) + k.borda(22,'#FFFFFF',1.5,9); break; }
    case 'kraft': {
      k.defs += k.ruido('kr','.9',2,3,'0 0 0 0 .45  0 0 0 0 .33  0 0 0 0 .2  0 0 0 .18 0');
      bg = `<rect width="${W}" height="${H}" fill="#E3CBA4"/><rect width="${W}" height="${H}" filter="url(#kr)"/>`;
      const barbante = `<path d="M0 ${n(70)} Q${n(60)} ${n(80)} ${n(120)} ${n(40)} T${n(200)} 0" fill="none" stroke="#F7EFE1" stroke-width="${n(1.6)}" stroke-dasharray="${n(5)} ${n(2)}"/>`;
      const g = barbante + k.ramo(4,130,14,30,130,4,8,26,['#6F7F55','#87976A','#5E6E48'],'#5E6E48',3.2) + k.flor(40,40,12,'#FFFDF8','#C98F52',8) + k.flor(70,22,7,'#FFFDF8','#C98F52',8) + k.flor(22,70,7,'#FFFDF8','#C98F52',8);
      d = `<rect x="${n(20)}" y="${n(20)}" width="${W-n(40)}" height="${H-n(40)}" fill="#FFFDF8" fill-opacity=".88"/>` + k.borda(26,'#B08A5A',1,0,'stroke-dasharray="'+n(6)+' '+n(3)+'"') + k.diag(`<g>${g}</g>`); break; }
    case 'vinho': {
      k.defs += `<radialGradient id="vb" cx=".5" cy=".3" r=".9"><stop offset="0" stop-color="#6E1F33"/><stop offset="1" stop-color="#3A0E1B"/></radialGradient>`;
      bg = `<rect width="${W}" height="${H}" fill="url(#vb)"/>`;
      const g = k.ramo(8,140,16,28,140,8,9,26,['url(#g)'],'url(#g)',3.6) + k.rosa(40,40,14,'#8E2F45','#4E1222','#E9A8B5');
      d = k.borda(14,'url(#g)',2,6) + k.borda(21,'url(#g)',.8,4) + k.quatro(g); break; }
    case 'esmeralda': {
      k.defs += `<radialGradient id="eb" cx=".5" cy=".3" r=".9"><stop offset="0" stop-color="#1F5A48"/><stop offset="1" stop-color="#0C2A22"/></radialGradient>`;
      bg = `<rect width="${W}" height="${H}" fill="url(#eb)"/>`;
      const g = `<path d="M${n(14)} ${n(96)} V${n(14)} H${n(96)}" fill="none" stroke="url(#g)" stroke-width="${n(2.4)}"/><path d="M${n(26)} ${n(70)} V${n(26)} H${n(70)}" fill="none" stroke="url(#g)" stroke-width="${n(1)}"/>` + k.eucalipto(30,120,36,36,120,30,8,6,['url(#g)'],'url(#g)');
      d = k.borda(14,'url(#g)',1.2) + k.quatro(g); break; }
    case 'rosas': {
      bg = papel('#FFFDFB','#FBF3F1');
      const verdes=['#5F7F57','#76956C','#4E6E48'];
      const g = k.ramo(4,170,14,36,170,4,9,36,verdes,'#4E6E48') + k.rosa(46,46,26,'#B3262F','#6E1018','#F28B93') + k.rosa(96,24,16,'#C93A43','#7A1620','#F6A0A6') + k.rosa(24,96,16,'#C93A43','#7A1620','#F6A0A6') + k.flor(80,70,6,'#FFFFFF','#E8C9A6',5);
      d = k.borda(16,'url(#g)',1.2,10) + k.diag(`<g>${g}</g>`); break; }
    case 'girassol': {
      bg = papel('#FFFDF4','#FBF4DE');
      const gira = (x,y,r) => { let p=''; for(let i=0;i<16;i++) p+=`<ellipse cx="0" cy="${n(-r*.72)}" rx="${n(r*.2)}" ry="${n(r*.42)}" fill="${i%2?'#F2B527':'#E9A21B'}" transform="rotate(${i*22.5})"/>`;
        return `<g transform="translate(${n(x)},${n(y)})">${p}<circle r="${n(r*.42)}" fill="#6B4320"/><circle r="${n(r*.3)}" fill="#4E2F15"/></g>`; };
      const g = k.ramo(4,160,14,34,160,4,8,34,['#6F8F3F','#86A651','#5E7E36'],'#5E7E36',2.8) + gira(44,44,30) + gira(100,22,16) + gira(22,100,16);
      d = k.borda(16,'#D9A43A',1.2,12) + k.diag(`<g>${g}</g>`); break; }
    default: return '';
  }
  return k.svg(bg, d);
}
