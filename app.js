{
try{const w=sessionStorage.getItem('explored-ka-wipe');if(w){for(const k of JSON.parse(w))localStorage.removeItem(k);sessionStorage.removeItem('explored-ka-wipe')}}catch(e){}   // see Clear all data
const APPV=156,APPD='2026-12-23';   // set by tools/stamp.js
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// ----- 16b. illustrations: flat vector drawings that take the theme colours (classes: a=main, b=second, c=gold, w=white, n=soft, k*=strokes) -----
function ilStar(cx,cy,R,r,n){let d='';for(let i=0;i<n*2;i++){const a=-Math.PI/2+i*Math.PI/n,q=i%2?r:R;d+=(i?'L':'M')+(cx+Math.cos(a)*q).toFixed(1)+' '+(cy+Math.sin(a)*q).toFixed(1)}return d+'Z'}
var ILL={
 welcome:'<path class="a" d="M10 44 22 39 34 44 46 39 54 43V55L46 51 34 56 22 51 10 56Z"/><path class="kw" d="M22 39V51M34 44V56M46 39V51"/><path class="kb" d="M32 40V12"/><path class="c" d="M32 12h15l-4 5.5 4 5.5H32z"/>',
 around:'<rect class="a" x="22" y="10" width="20" height="42" rx="6"/><rect class="w" x="25" y="16" width="14" height="28" rx="2"/><circle class="c" cx="32" cy="48" r="2"/><path class="kb" d="M8 30h9M12 25l-5 5 5 5M56 30h-9M52 25l5 5-5 5"/>',
 map:'<path class="a" d="M32 12 54 23 32 34 10 23Z"/><path class="kb" d="M10 31 32 42 54 31"/><path class="kc" d="M10 39 32 50 54 39"/>',
 mark:'<path class="a" d="M32 8c-9 0-15 6-15 14 0 11 15 27 15 27s15-16 15-27C47 14 41 8 32 8z"/><circle class="w" cx="32" cy="22" r="8"/><path class="kb" d="M28 22l3 3 5-6"/><ellipse class="n" cx="32" cy="55" rx="12" ry="3"/>',
 fog:'<circle class="c" cx="44" cy="22" r="9"/><path class="n" d="M12 48a9 9 0 0 1 3-17 13 13 0 0 1 25-3 10 10 0 0 1 4 20z"/><path class="kb" d="M14 54h38M20 59h26"/>',
 explore:'<rect class="b" x="30" y="10" width="4" height="46" rx="2"/><path class="a" d="M34 14h15l5 5-5 5H34z"/><path class="c" d="M30 29H15l-5 5 5 5h15z"/><ellipse class="n" cx="32" cy="57" rx="13" ry="2.5"/>',
 collections:'<rect class="b" x="11" y="17" width="26" height="34" rx="4" transform="rotate(-10 24 34)"/><rect class="c" x="27" y="17" width="26" height="34" rx="4" transform="rotate(10 40 34)"/><rect class="a" x="19" y="13" width="26" height="36" rx="4"/><circle class="w" cx="32" cy="26" r="5"/><path class="kw" d="M24 38h16M26 43h12"/>',
 game:'<path class="a" d="M14 20H26A5 5 0 1 1 36 20H50V32A5 5 0 1 1 50 42V54H36A5 5 0 1 0 26 54H14V42A5 5 0 1 0 14 32Z"/><circle class="c" cx="32" cy="37" r="4"/>',
 visited:'<ellipse class="a" cx="23" cy="40" rx="7" ry="11" transform="rotate(-10 23 40)"/><circle class="a" cx="17" cy="26" r="2.6"/><circle class="a" cx="23" cy="24" r="2.6"/><circle class="a" cx="29" cy="25" r="2.6"/><ellipse class="b" cx="42" cy="30" rx="7" ry="11" transform="rotate(10 42 30)"/><circle class="b" cx="36" cy="16" r="2.6"/><circle class="b" cx="42" cy="14" r="2.6"/><circle class="b" cx="48" cy="16" r="2.6"/>',
 passport:'<rect class="a" x="15" y="8" width="34" height="46" rx="4"/><circle class="kc" cx="32" cy="27" r="10"/><path class="kc" d="M24 27h16M32 18v18"/><rect class="c" x="23" y="43" width="18" height="3.5" rx="1.75"/>',
 badges:'<path class="b" d="M21 6h9l5 16h-9zM43 6h-9l-5 16h9z"/><circle class="c" cx="32" cy="39" r="16"/><circle class="a" cx="32" cy="39" r="11"/><path class="w" d="'+ilStar(32,39,7.5,3.2,5)+'"/>',
 points:'<rect class="b" x="13" y="38" width="10" height="16" rx="2.5"/><rect class="a" x="27" y="30" width="10" height="24" rx="2.5"/><rect class="c" x="41" y="20" width="10" height="34" rx="2.5"/><path class="kb" d="M12 22 24 14 32 18 46 8M40 8h6v6"/>',
 profile:'<circle class="a" cx="32" cy="24" r="9"/><path class="b" d="M13 52c2-11 10-15 19-15s17 4 19 15z"/><circle class="c" cx="32" cy="24" r="4"/>',
 rewards:'<rect class="a" x="12" y="30" width="40" height="24" rx="3"/><rect class="b" x="9" y="23" width="46" height="10" rx="3"/><rect class="c" x="29" y="23" width="6" height="31"/><path class="kc" d="M32 22C23 21 21 12 26 11c5-1 6 7 6 11ZM32 22c9-1 11-10 6-11-5-1-6 7-6 11Z"/>',
 taste:'<path class="kc" d="M23 26c-3-4 3-6 0-11M32 26c-3-4 3-6 0-11M41 26c-3-4 3-6 0-11"/><path class="a" d="M10 31H54A22 22 0 0 1 10 31Z"/><rect class="b" x="22" y="52" width="20" height="5" rx="2.5"/>',
 plan:'<path class="kb" stroke-dasharray="2 5" d="M14 49C27 49 19 31 32 31S37 15 50 15"/><circle class="a" cx="14" cy="49" r="6.5"/><circle class="b" cx="32" cy="31" r="4.5"/><circle class="c" cx="50" cy="15" r="6.5"/>',
 wallet:'<path class="kc" d="M16 22 42 14"/><rect class="a" x="10" y="21" width="44" height="31" rx="7"/><rect class="b" x="37" y="31" width="17" height="12" rx="5"/><circle class="w" cx="45" cy="37" r="2.6"/>',
 pack:'<path class="kb" d="M25 17V12a7 7 0 0 1 14 0v5"/><rect class="a" x="15" y="16" width="34" height="38" rx="11"/><rect class="b" x="20" y="34" width="24" height="15" rx="5"/><path class="kc" d="M22 26h20"/>',
 print:'<rect class="w ws" x="19" y="8" width="26" height="22" rx="2"/><path class="kb" d="M24 15h16M24 20h10"/><rect class="a" x="9" y="27" width="46" height="21" rx="6"/><rect class="w ws" x="19" y="40" width="26" height="16" rx="2"/><circle class="c" cx="47" cy="34" r="2.6"/>',
 here:'<path class="kc" d="M14 23a26 26 0 0 1 36 0M20 29a17 17 0 0 1 24 0"/><path class="a" d="M32 24c-6 0-10 4-10 9 0 8 10 19 10 19s10-11 10-19c0-5-4-9-10-9z"/><circle class="w" cx="32" cy="33" r="4"/>',
 trail:'<path class="b" d="M5 53 24 21l11 19 8-12 16 25z"/><path class="w" d="M24 21l5 8-5-2-4 3z"/><path class="kc" d="M30 54c0-7 9-6 9-14"/>',
 offline:'<path class="kb" d="M10 27a31 31 0 0 1 44 0M17 35a21 21 0 0 1 30 0M24 43a11 11 0 0 1 16 0"/><circle class="a" cx="32" cy="50" r="3.5"/><path class="kc" d="M12 12 52 56" style="stroke-width:4.5"/>',
 compass:'<circle class="a" cx="32" cy="32" r="23"/><circle class="kw" cx="32" cy="32" r="18"/><path class="c" d="M32 15l6 17H26z"/><path class="w" d="M32 49l-6-17h12z"/><circle class="b" cx="32" cy="32" r="3"/>',
 type:'<circle class="a" cx="30" cy="22" r="10"/><path class="b" d="M10 56c0-12 9-19 20-19s20 7 20 19z"/><path class="c" d="'+ilStar(48,14,9,4,5)+'"/>',
 speak:'<path class="a" d="M10 12h32a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H27l-9 8v-8h-8a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z"/><circle class="w" cx="16" cy="23" r="2.2"/><circle class="w" cx="26" cy="23" r="2.2"/><circle class="w" cx="36" cy="23" r="2.2"/><path class="c" d="M34 32h18a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4h-3v7l-8-7H34a4 4 0 0 1-4-4V36a4 4 0 0 1 4-4z" style="opacity:.95"/>',
 backup:'<path class="a" d="M17 47a10 10 0 0 1 0-20 14 14 0 0 1 27-3 11 11 0 0 1-1 23z"/><path class="kw" d="M32 43V30M26 35l6-6 6 6"/><path class="kc" d="M20 55h24"/>',
 search:'<circle class="a" cx="27" cy="27" r="16"/><circle class="w" cx="27" cy="27" r="9"/><path class="kc" d="M39 39 53 53"/><path class="kb" d="M23 25a6 6 0 0 1 6-3"/>',
 terrain:'<path class="a" d="M6 50 22 24 31 38 40 18 58 50Z"/><path class="b" d="M40 18 49 34 43 34 40 28 37 34 31 38Z"/><path class="kb" d="M6 55C20 50 30 58 58 52"/><circle class="c" cx="50" cy="14" r="5"/>',
 sky:'<circle class="c" cx="24" cy="24" r="9"/><path class="kc" d="M24 7v4M24 37v4M7 24h4M37 24h4M12 12l3 3M33 33l3 3M36 12l-3 3M15 33l-3 3"/><path class="a" d="M24 50a8 8 0 0 1 1-16 11 11 0 0 1 21 3 7 7 0 0 1-1 13Z"/>',
 claim:'<path class="a" d="M12 30h40v24H12z"/><rect class="b" x="9" y="23" width="46" height="10" rx="3"/><rect class="c" x="29" y="23" width="6" height="31"/><circle class="kb" cx="50" cy="14" r="6" fill="#e5484d" stroke="#fff"/>',
 themes:'<path class="a" d="M32 9C18 9 8 19 8 32s10 23 23 23c4 0 6-3 4-6-2-3 0-6 4-6h8c6 0 10-4 10-10C57 19 47 9 32 9z"/><circle class="c" cx="20" cy="29" r="4"/><circle class="w" cx="30" cy="19" r="4"/><circle class="b" cx="43" cy="22" r="4"/><circle class="n" cx="19" cy="41" r="3.4"/>',
 star:'<path class="c" d="'+ilStar(32,33,23,10,5)+'"/><path class="kb" d="'+ilStar(32,33,23,10,5)+'" style="stroke-width:2"/>',
 book:'<path class="a" d="M8 15c9-2 17-1 24 5v34c-7-6-15-7-24-5z"/><path class="b" d="M56 15c-9-2-17-1-24 5v34c7-6 15-7 24-5z"/><path class="kw" d="M14 26c4-1 9-1 13 1M14 34c4-1 9-1 13 1M37 27c4-2 9-2 13-1M37 35c4-2 9-2 13-1"/>',
 trip:'<path class="kb" stroke-dasharray="2 5" d="M12 50C25 50 17 32 30 32S35 16 52 14"/><circle class="a" cx="12" cy="50" r="6"/><path class="c" d="M52 6c-5 0-8 3-8 7 0 6 8 14 8 14s8-8 8-14c0-4-3-7-8-7z"/><circle class="w" cx="52" cy="13" r="2.6"/>'
};
// the same set, drawn in white for the rank emblems
var EMB={
 1:'<path class="kw" d="M32 45V30"/><path class="w" d="M32 33c-9 0-11-8-11-11 9 0 11 4 11 11zM32 31c0-7 5-11 12-11 0 8-5 11-12 11z"/>',
 2:'<ellipse class="w" cx="26" cy="37" rx="5" ry="8" transform="rotate(-10 26 37)"/><ellipse class="w" cx="38" cy="28" rx="5" ry="8" transform="rotate(10 38 28)"/>',
 3:'<rect class="w" x="30.5" y="17" width="3" height="28"/><path class="w" d="M33.5 19h11l3 3.5-3 3.5h-11z"/><path class="w" d="M30.5 29h-11l-3 3.5 3 3.5h11z"/>',
 4:'<circle class="kw" cx="32" cy="32" r="12"/><path class="c" d="M32 22l4 10-4 2-4-2z"/><path class="w" d="M32 42l-4-10 4-2 4 2z"/>',
 5:'<path class="w" d="M15 45 32 19 49 45z"/><path class="a" d="M32 30l-6 15h12z"/>',
 6:'<path class="w" d="M13 45 26 23l6 10 7-9 12 21z"/><path class="c" d="M26 23l3.5 6-3.5-1.5-3.5 2.5z"/>',
 7:'<path class="kw" d="M25 46V18"/><path class="c" d="M25 18h20l-5.5 7 5.5 7H25z"/>',
 8:'<path class="w" d="'+ilStar(32,32,15,6.5,5)+'"/>',
 9:'<path class="w" d="M16 22 26 18 38 22 48 18V43L38 47 26 43 16 47Z"/><path class="kb" d="M26 18V43M38 22V47"/>',
 10:'<circle class="kw" cx="32" cy="32" r="13"/><path class="kw" d="M19 32h26M32 19c-7 7-7 19 0 26M32 19c7 7 7 19 0 26"/>',
 11:'<path class="w" d="M16 22c6-1 11-1 16 3v21c-5-3-10-4-16-3zM48 22c-6-1-11-1-16 3v21c5-3 10-4 16-3z"/>',
 12:'<path class="c" d="M15 44 18 22l9 9 5-13 5 13 9-9 3 22z"/><rect class="c" x="15" y="46" width="34" height="4.5" rx="2.2"/>'
};
function ill(n,s){return`<svg class="ill" viewBox="0 0 64 64" width="${s||56}" height="${s||56}" aria-hidden="true" focusable="false"><circle class="bg" cx="32" cy="32" r="30"/>${ILL[n]||''}</svg>`}
function emblem(lv,s){lv=Math.max(1,Math.min(12,lv||1));const rings=lv<4?1:lv<8?2:3,dots=lv>=9?Array.from({length:8},(_,k)=>{const a=k*Math.PI/4;return`<circle class="c" cx="${(32+Math.cos(a)*29).toFixed(1)}" cy="${(32+Math.sin(a)*29).toFixed(1)}" r="2.2"/>`}).join(''):'';
  return`<svg class="emb${lv>=12?' emg':''}" viewBox="0 0 64 64" width="${s||48}" height="${s||48}" aria-hidden="true" focusable="false"><circle class="ea" cx="32" cy="32" r="29"/><circle class="kc" cx="32" cy="32" r="26.5" style="stroke-width:2"/>${rings>1?'<circle class="kc" cx="32" cy="32" r="23" style="stroke-width:1.2;opacity:.7"/>':''}${rings>2?'<circle class="kc" cx="32" cy="32" r="20" style="stroke-width:1;opacity:.5"/>':''}${dots}${EMB[lv]||''}</svg>`}
function fuArt(){return ill('backup',110)}
function emp(n,html){return`<div class="emp">${ill(n,92)}<div>${html}</div></div>`}
// reward previews
function stampPrev(ink){const c=ink[0],c2=ink[1]||ink[0];return`<svg class="rwsvg" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#f7f0dd"/><g transform="rotate(-12 32 32)"><circle cx="32" cy="32" r="22" fill="none" stroke="${c}" stroke-width="3"/><circle cx="32" cy="32" r="17" fill="none" stroke="${c2}" stroke-width="1.4" stroke-dasharray="2 2.5"/><path d="${ilStar(32,32,9,4,5)}" fill="${c}"/><path d="M19 48h26" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/></g></svg>`}
function designPrev(id){const pal={classic:['#f4f8f6','var(--g1)','#d9d2e4','#9a90ab','#9a6bd6'],poster:['#0c3b30','#fff','rgba(255,255,255,.14)','rgba(255,255,255,.45)','#ffd24d'],noir:['#17130a','#f6d675','rgba(246,214,117,.12)','rgba(246,214,117,.4)','#f6d675']}[id],mp='<path d="M38 22 52 20 58 30 54 46 42 52 34 42z" fill="'+pal[2]+'" stroke="'+pal[3]+'" stroke-width="1"/>';
  return`<svg class="rwsvg" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><rect width="64" height="64" rx="12" fill="${pal[0]}"/>${id==='classic'?'<rect x="0" y="0" width="64" height="16" fill="var(--g1)"/><rect x="8" y="6" width="22" height="4" rx="2" fill="#fff"/>':'<circle cx="11" cy="10" r="3.5" fill="none" stroke="'+pal[4]+'" stroke-width="1.5"/><rect x="18" y="8" width="22" height="4" rx="2" fill="'+pal[1]+'" opacity=".85"/>'}<text x="8" y="38" font-size="15" font-weight="800" font-family="Outfit,sans-serif" fill="${id==='classic'?'var(--g1)':pal[1]}">12%</text>${mp}<g fill="${pal[4]}"><circle cx="46" cy="34" r="2.5"/><circle cx="50" cy="27" r="2"/><circle cx="43" cy="43" r="2"/></g><rect x="8" y="48" width="18" height="3" rx="1.5" fill="${pal[1]}" opacity=".6"/><rect x="8" y="54" width="12" height="3" rx="1.5" fill="${pal[1]}" opacity=".4"/></svg>`}
function framePrev(id){const g='#b8860b',col={line:'var(--g1)',double:'var(--g1)',gold:g,corners:'var(--g1)',royal:g,legend:g}[id],hd='<rect x="8" y="6" width="48" height="14" rx="2" fill="var(--g1)"/><rect x="12" y="10" width="20" height="3" rx="1.5" fill="#fff"/>',mp='<path d="M20 28 36 25 46 33 42 47 28 50 18 40z" fill="#d9d2e4" stroke="#9a90ab" stroke-width="1.2"/>';
  let f='';if(id==='line')f=`<rect x="4" y="3" width="56" height="58" fill="none" stroke="${col}" stroke-width="2"/>`;
  else if(id==='double')f=`<rect x="3" y="2" width="58" height="60" fill="none" stroke="${col}" stroke-width="2"/><rect x="7" y="6" width="50" height="52" fill="none" stroke="var(--g2)" stroke-width="1"/>`;
  else if(id==='gold')f=`<rect x="4" y="3" width="56" height="58" fill="none" stroke="${g}" stroke-width="3.5"/><rect x="8" y="7" width="48" height="50" fill="none" stroke="${g}" stroke-width="1"/>`;
  else if(id==='corners')f=`<rect x="6" y="5" width="52" height="54" fill="none" stroke="var(--g2)" stroke-width="1"/><path d="M3 18V3h15M61 18V3H46M3 46v15h15M61 46v15H46" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`;
  else if(id==='royal'||id==='legend')f=`<rect x="4" y="3" width="56" height="58" fill="none" stroke="${g}" stroke-width="3"/><rect x="8" y="7" width="48" height="50" fill="none" stroke="${g}" stroke-width="1"/><path d="M3 18V3h15M61 18V3H46M3 46v15h15M61 46v15H46" fill="none" stroke="${g}" stroke-width="4" stroke-linecap="round"/>${[[4,3],[60,3],[4,61],[60,61]].map(([a,b])=>`<path d="M${a} ${b-4}l4 4-4 4-4-4z" fill="#fff7d6" stroke="${g}"/>`).join('')}`;
  return`<svg class="rwsvg" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><rect width="64" height="64" rx="12" fill="#f4f8f6"/>${hd}${mp}${f}${id==='legend'?`<path d="${ilStar(32,56,5,2.2,5)}" fill="${g}"/>`:''}</svg>`}
function fogPrev(c,id){return`<svg class="rwsvg" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><defs><radialGradient id="fg-${id}"><stop offset=".55" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient><mask id="fm-${id}"><rect width="64" height="64" fill="#fff"/><circle cx="26" cy="30" r="16" fill="url(#fg-${id})"/></mask></defs><rect width="64" height="64" rx="12" fill="#e9e4f1"/><path d="M14 20 30 12 48 18 52 36 44 52 26 54 12 40z" fill="#cfc6dd" stroke="#9a90ab" stroke-width="1.5"/><rect width="64" height="64" rx="12" fill="${c}" mask="url(#fm-${id})" opacity=".92"/></svg>`}
let LANG='en';try{LANG=localStorage.getItem('explored-ka-lang')||'en'}catch(e){}
const nm=u=>!u?'':LANG==='kn'&&u.k?u.k:u.n;
const alt=u=>!u?'':u.lk?u.lk:LANG==='kn'?u.n:(u.k||'');   // lk: the Tamil or Malayalam name of a place in Tamil Nadu or Kerala
const LAT0=15,LON0=76.2,KX=111.32*Math.cos(LAT0*Math.PI/180),KY=110.57;
const P=(lo,la)=>[(lo-LON0)*KX,-(la-LAT0)*KY];
const L=(x,y)=>[LON0+x/KX,LAT0-y/KY];
const ALIAS={ramanagara:['Bengaluru South','Ramanagara'],hsr:['HSR - Singasandra'],bellandur:['Bellanduru'],bangalore:['Bengaluru Urban','Bengaluru North','Bengaluru South','Bengaluru East'],bengaluru:['Bengaluru Urban','Bengaluru North','Bengaluru South','Bengaluru East'],mysore:['Mysuru','Mysore'],mysuru:['Mysore'],mangalore:['Mangalore'],mangaluru:['Mangalore'],belgaum:['Belagavi','Belgaum'],gulbarga:['Kalaburagi','Gulbarga'],kalaburagi:['Gulbarga'],hubli:['Hubli'],hubballi:['Hubli'],shimoga:['Shivamogga','Shimoga'],shivamogga:['Shimoga'],coorg:['Kodagu'],bellary:['Ballari','Bellary'],ballari:['Bellary'],bijapur:['Vijayapura','Bijapur'],vijayapura:['Bijapur'],tumkur:['Tumakuru','Tumkur'],tumakuru:['Tumkur']};
const KEY='explored-ka-v2';
let D=[],T=[],Wd=[],byId={},TOTAL=0,detT=null,detW=null,sel=null,mode=false,me=null,tTimer;
let V={};try{V=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
// Photos live in IndexedDB (localStorage is too small once every visit needs a photo). V[id].ph is just a 1 flag.
// V[id].pf says how the visit was proved: 'exif' photo with its location inside the place, 'photo' photo without
// location data, 'gps' live GPS tracking. A visit with none of these was added before photos were required.
// Journal photos (keys "<place>#<n>") live in their own database: an older cached copy of the app tidies up the first
// database at start and would delete keys it does not recognise.
const PDB=k=>String(k).includes('#')?'explored-ka-journal':'explored-ka-photos';
const PH={db:{},open(n){return this.db[n]??=new Promise((res,rej)=>{if(!window.indexedDB)return rej(new Error('no idb'));const r=indexedDB.open(n,1);r.onupgradeneeded=()=>r.result.createObjectStore('p');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})},
  async tx(name,mode,fn){const db=await this.open(name);return new Promise((res,rej)=>{const t=db.transaction('p',mode),q=fn(t.objectStore('p'));t.oncomplete=()=>res(q&&q.result);t.onerror=t.onabort=()=>rej(t.error)})},
  c:new Map(),   // photos already read this session, so the Visited list doesn't hit the database on every redraw
  async put(k,v){await this.tx(PDB(k),'readwrite',s=>s.put(v,k));this.c.set(k,v)},
  async get(k){if(this.c.has(k))return this.c.get(k);const v=await this.tx(PDB(k),'readonly',s=>s.get(k));if(v)this.c.set(k,v);return v},
  async del(k){this.c.delete(k);await this.tx(PDB(k),'readwrite',s=>s.delete(k))}};
// photos saved by older versions were kept inside the visit itself: move them out
(async()=>{let ch=false;for(const k in V){const e=V[k];if(typeof e.ph==='string'&&e.ph.length>1){try{await PH.put(k,e.ph);e.ph=1;e.pf??='photo';ch=true}catch(err){break}}}if(ch)try{localStorage.setItem(KEY,JSON.stringify(V))}catch(err){}
  sweepPhotos()})();
function clrHold(){try{return!!sessionStorage.getItem('explored-ka-undo')}catch(e){return false}}   // an Undo is waiting, so nothing is thrown away yet
// sweep photos of places no longer visited
async function sweepPhotos(){if(clrHold())return;try{for(const n of['explored-ka-photos','explored-ka-journal']){const ks=await PH.tx(n,'readonly',s=>s.getAllKeys());for(const k of ks)if(!V[String(k).split('#')[0]])await PH.del(k)}}catch(err){}}
let LBL={};try{LBL=JSON.parse(localStorage.getItem('explored-ka-labels'))||{}}catch(e){}   // names-only switches: D T H V W
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(V))}catch(e){}lvSoon()};
// Settings (the gear in the header). Everything below reads these, so changing one takes effect straight away.
const SK='explored-ka-settings';
let ST={proof:false,dbl:true,sun:true,trips:true,fog:.9,fogR:1,pin:1,bkAuto:true,bkRemind:true,bkEvery:10,bkAt:0,bkDate:0,bkAsk:0};
try{ST={...ST,...JSON.parse(localStorage.getItem(SK))}}catch(e){}
let SVERR=0;const svFail=()=>{if(SVERR++)return;try{toast('Could not save your settings: phone storage is full or blocked')}catch(e){}};
const stSave=()=>{try{localStorage.setItem(SK,JSON.stringify(ST))}catch(e){svFail()}};
const svg=$('map');let view={x:-300,y:-400,w:600,h:800};
const isW=u=>u.id[0]==='w',isV=u=>u.id[0]==='v';
const tiles={},tileP={};let VI=null,VIp=null;
var SXD=[],SXT=[];const fileP={};   // SXD/SXT: Tamil Nadu and Kerala districts and taluks (south.json), kept apart from Karnataka's D/T
const isX=t=>false;   // all three states now count the same
const vFile=tid=>'v/'+((byId[tid]&&byId[tid].f)||tid)+'.json';   // Tamil Nadu and Kerala keep one village file per district
const stDists=st=>D.filter(d=>(d.s||'KA')===st).map(d=>d.n),NVIL=()=>T.reduce((a,t)=>a+(t.nv||0),0),STN={KA:'Karnataka',TN:'Tamil Nadu',KL:'Kerala'};
function loadTile(t){if(tiles[t])return Promise.resolve(tiles[t]);const f=(byId[t]&&byId[t].f)||t;
  if(!fileP[f])fileP[f]=fetch('v/'+f+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{const vs=Array.isArray(d)?d:d.v,gs=d.g||[],ws=d.w||[];
    try{const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=gs.map(x=>`<path d="${dpath(x.r)}"></path>`).join('');$('gG').appendChild(g)}catch(e){}
    try{ws.forEach(w=>{w.tkk=t;w.xy=P(w.l[0],w.l[1]);byId[w.id]=w});KWT[t]=ws;const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=ws.map(w=>`<path d="${dpath(w.r)}" data-id="${w.id}"${V[w.id]?' class="v"':''}></path>`).join('');$('gKW').appendChild(g)}catch(e){}
    const by={};vs.forEach(v=>{if(/^no data$/i.test(v.n))v.n='Unnamed area';v.tk=v.tk||t;v.inW=!!(f===t&&Wd.length&&hit(Wd,v.l[0],v.l[1]));v.xy=P(v.l[0],v.l[1]);byId[v.id]=v;(by[v.tk]||(by[v.tk]=[])).push(v)});
    for(const k in by)tiles[k]=by[k];
    const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.dataset.t=f;g.innerHTML=vs.map(v=>`<path d="${dpath(v.r)}" data-id="${v.id}"${V[v.id]?' class="v"':''}></path>`).join('');$('gV').appendChild(g);labelsSoon()}).catch(e=>{delete fileP[f];delete tileP[t];throw e});
  return tileP[t]=fileP[f].then(()=>tiles[t]||(tiles[t]=[]))}
let tl=0;function tilesInView(){if(view.w>=120)return;clearTimeout(tl);tl=setTimeout(()=>{const[lo0,la1]=L(view.x,view.y),[lo1,la0]=L(view.x+view.w,view.y+view.h);[...T,...SXT].filter(t=>t.b[2]>=lo0&&t.b[0]<=lo1&&t.b[3]>=la0&&t.b[1]<=la1).slice(0,40).forEach(t=>loadTile(t.id).catch(()=>{}))},120)}

function inRing(x,y,r){let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const[xi,yi]=r[i],[xj,yj]=r[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c}
const hit=(arr,lo,la)=>arr.find(u=>la>=u.b[1]&&la<=u.b[3]&&lo>=u.b[0]&&lo<=u.b[2]&&u.r.some(r=>inRing(lo,la,r)));
const findUnit=(lo,la)=>hit(Wd,lo,la)||hit(T,lo,la)||hit(SXT,lo,la);
const dpath=rs=>{const g=rs.filter(r=>r&&r.length>2);return g.length?'M'+g.map(r=>r.map(([lo,la])=>P(lo,la).map(v=>v.toFixed(2)).join(' ')).join('L')).join('ZM')+'Z':''};   // skips empty rings (they drew as a broken "MZ")

async function getJSON(url,cb){
  const res=await fetch(url);if(!res.ok)throw new Error(res.status);
  const rd=res.body.getReader();let got=0,ch=[];
  for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);got+=value.length;cb&&cb(got)}
  return JSON.parse(new TextDecoder().decode(await new Blob(ch).arrayBuffer()));
}
// Bengaluru's wards changed in 2025: the 243 BBMP wards (ids w1 to w243) became the 369 Greater Bengaluru wards (ids w1001 and up).
// A visit, its photos and any collection item saved under an old ward id move to the new ward that holds the old ward's centre.
const WOLD=k=>/^w\d{1,3}$/.test(k);
let WMAP=null;const wardMap=()=>WMAP??=getJSON('ward_migrate.json').catch(()=>{WMAP=null;return null});
function wardItems(cs,M){let ch=false;
  for(const c of cs){for(const x of c.items){if(!x||typeof x!=='object'||!x.w||!WOLD(x.w))continue;ch=true;
    if(x.v){const u=hit(Wd,x.ll[0],x.ll[1]);if(u)x.w=u.id;else delete x.w}   // a place or village that sits in a ward
    else{const u=byId[M[x.w]];if(u){x.w=u.id;x.n=u.n;x.k=u.k||'';x.ll=u.l.slice()}else delete x.w}}
    const seen=new Set();c.items=c.items.filter(x=>{const k=itKey(x);if(seen.has(k))return false;seen.add(k);return true})}
  return ch}
async function wardMigrate(){
  const old=Object.keys(V).filter(WOLD),itOld=CUST.some(c=>c.items.some(x=>x&&typeof x==='object'&&x.w&&WOLD(x.w)));
  if(!old.length&&!itOld)return;
  const M=await wardMap();if(!M)return;   // offline and the map is not saved yet: try again at the next start
  let n=0;
  for(const k of old){const nk=M[k];if(!nk||!byId[nk])continue;const e=V[k];delete V[k];
    if(V[nk]){if(e.t<V[nk].t)V[nk]=e;else continue}else V[nk]=e;   // two old wards can fall in one new ward: keep the earlier visit
    n++;
    for(const pk of[k,...(Array.isArray(e.g)?e.g.map(i=>k+'#'+i):[])]){try{const p=await PH.get(pk);if(p){await PH.put(nk+pk.slice(k.length),p);await PH.del(pk)}}catch(err){}}}
  if(wardItems(CUST,M))custSave();
  if(n)save();
  if(n)setTimeout(()=>{try{toast('Bengaluru now uses the 369 Greater Bengaluru wards. Your '+n+' visited ward'+(n>1?'s':'')+' moved to the new map.')}catch(err){}},2500);
  try{paint()}catch(err){}}
async function load(){
  let d,so=null;const soP=getJSON('south.json').catch(()=>null);
  try{d=await getJSON('ka.json',g=>$('load').textContent=`Loading map boundaries… ${Math.round(g/1024)} KB`)}
  catch(e){$('load').textContent='Could not load the map data. Reload to try again.';return}
  so=await soP;   // Tamil Nadu and Kerala join Karnataka's districts and taluks, so every feature counts all three states
  performance.mark('ka-data');
  D=d.d;T=d.t;Wd=d.w;
  if(so&&so.d&&so.t){D=D.concat(so.d);T=T.concat(so.t);if(so.m3)STATE.splice(0,STATE.length,...so.m3)}
  for(const u of[...T,...Wd]){byId[u.id]=u;u.xy=P(u.l[0],u.l[1])}
  try{await wardMigrate()}catch(e){}
  TOTAL=T.reduce((s,t)=>s+t.a,0);
  D.forEach(x=>{x.xy=P(x.l[0],x.l[1]);let b=[1e9,1e9,-1e9,-1e9];x.r.forEach(r=>r.forEach(([lo,la])=>{b=[Math.min(b[0],lo),Math.min(b[1],la),Math.max(b[2],lo),Math.max(b[3],la)]}));x.b=b});
  const tp=T.map(u=>dpath(u.r));   // each taluk's outline is built once and used by both taluk layers
  $('gT').innerHTML=T.map((u,i)=>`<path d="${tp[i]}" data-id="${u.id}"></path>`).join('');
  $('gW').innerHTML=Wd.map(u=>`<path d="${dpath(u.r)}" data-id="${u.id}"></path>`).join('');
  $('gD').innerHTML=D.map(x=>`<path d="${dpath(x.r)}"></path>`).join('');
  $('gSt').innerHTML=`<path d="${dpath(STATE)}"></path>`;
  $('gTO').innerHTML=tp.map(d=>`<path d="${d}"></path>`).join('');
  $('load').remove();fitAll();setTimeout(()=>{vbReady=true},700);
  try{if(START==='home'&&!new URLSearchParams(location.search).get('tab'))tab('homeV')}catch(e){}
  try{kxIncoming()}catch(e){}
  // bring back where you left the map: position, zoom and the chosen quick filter
  try{const sv=JSON.parse(localStorage.getItem('explored-ka-view'));
    if(Array.isArray(sv)&&sv.length===3&&sv.every(Number.isFinite)&&sv[2]>=.6&&sv[2]<=900&&Math.abs(sv[0])<3000&&Math.abs(sv[1])<3000){view={x:sv[0],y:sv[1],w:sv[2],h:sv[2]*(svg.clientHeight||600)/(svg.clientWidth||360)};setVB()}}catch(e){}
  paint();drawFocus();applyLY();performance.mark('ka-drawn');
  try{sunApply()}catch(e){}   // the level (and so the sky style you may use) is only known once the map data is in
  try{const f0=localStorage.getItem('explored-ka-filter');if(f0&&FL.some(f=>f[0]===f0))Promise.resolve(PRW).then(()=>{if(isPro()||FREE_VIEWS.includes(f0))setFilter(f0,true)})}catch(e){}
  // lakes, rivers and railways are off by default, so they load once the map is on screen and the phone is idle
  (window.requestIdleCallback||(f=>setTimeout(f,1200)))(()=>{Promise.resolve(loadBase()).then(()=>setTimeout(tipInit,600)).catch(()=>{})},{timeout:3000});
  loadSouth();
}
// Tamil Nadu and Kerala: map, marking, search and GPS work there; Karnataka's progress, passport, puzzles and badges stay Karnataka-only
async function loadSouth(){}   // Tamil Nadu and Kerala are loaded with Karnataka in load()
const STATE=[[[74.085,14.9],[74.096,14.897],[74.113,14.845],[74.125,14.84],[74.124,14.805],[74.113,14.797],[74.113,14.805],[74.093,14.804],[74.11,14.785],[74.118,14.787],[74.119,14.774],[74.141,14.779],[74.158,14.76],[74.152,14.747],[74.177,14.751],[74.208,14.718],[74.204,14.736],[74.228,14.738],[74.227,14.748],[74.249,14.741],[74.265,14.713],[74.257,14.707],[74.272,14.7],[74.286,14.634],[74.27,14.627],[74.315,14.546],[74.31,14.521],[74.34,14.515],[74.355,14.522],[74.355,14.503],[74.384,14.44],[74.381,14.424],[74.398,14.408],[74.413,14.317],[74.442,14.225],[74.453,14.2],[74.464,14.201],[74.469,14.189],[74.514,13.987],[74.549,13.949],[74.567,13.949],[74.585,13.928],[74.596,13.883],[74.61,13.865],[74.646,13.682],[74.669,13.64],[74.695,13.455],[74.694,13.344],[74.708,13.335],[74.716,13.313],[74.776,13.072],[74.777,13.103],[74.782,13.042],[74.824,12.851],[74.864,12.761],[74.864,12.771],[74.882,12.754],[74.933,12.781],[74.958,12.785],[74.968,12.776],[74.987,12.783],[74.989,12.795],[74.998,12.786],[75.003,12.792],[75.009,12.768],[74.983,12.737],[75.013,12.728],[75.001,12.716],[75.052,12.72],[75.056,12.693],[75.04,12.685],[75.047,12.668],[75.069,12.665],[75.085,12.675],[75.086,12.704],[75.106,12.697],[75.111,12.682],[75.133,12.676],[75.152,12.683],[75.15,12.673],[75.162,12.672],[75.139,12.643],[75.161,12.622],[75.183,12.633],[75.202,12.63],[75.199,12.612],[75.21,12.6],[75.201,12.588],[75.209,12.591],[75.22,12.569],[75.237,12.57],[75.276,12.619],[75.312,12.59],[75.327,12.592],[75.315,12.573],[75.291,12.583],[75.285,12.57],[75.273,12.569],[75.271,12.548],[75.28,12.525],[75.304,12.523],[75.305,12.504],[75.333,12.498],[75.337,12.464],[75.361,12.465],[75.373,12.477],[75.368,12.491],[75.382,12.502],[75.416,12.5],[75.416,12.515],[75.423,12.467],[75.393,12.451],[75.366,12.458],[75.373,12.4],[75.422,12.373],[75.41,12.347],[75.432,12.309],[75.414,12.291],[75.43,12.299],[75.479,12.295],[75.54,12.217],[75.533,12.201],[75.553,12.193],[75.56,12.176],[75.593,12.148],[75.619,12.157],[75.636,12.149],[75.649,12.109],[75.662,12.099],[75.703,12.108],[75.702,12.092],[75.718,12.086],[75.715,12.07],[75.753,12.084],[75.803,12.079],[75.794,12.055],[75.823,12.013],[75.827,11.988],[75.847,11.982],[75.859,11.959],[76.003,11.931],[76.013,11.942],[76.034,11.94],[76.07,11.967],[76.112,11.977],[76.113,11.858],[76.12,11.85],[76.156,11.87],[76.19,11.871],[76.207,11.862],[76.21,11.828],[76.224,11.808],[76.246,11.803],[76.28,11.812],[76.29,11.793],[76.308,11.784],[76.317,11.752],[76.352,11.738],[76.414,11.759],[76.423,11.776],[76.41,11.742],[76.418,11.743],[76.427,11.726],[76.403,11.711],[76.415,11.674],[76.458,11.664],[76.482,11.693],[76.512,11.705],[76.551,11.674],[76.56,11.622],[76.577,11.614],[76.592,11.619],[76.614,11.608],[76.757,11.618],[76.823,11.608],[76.847,11.594],[76.858,11.614],[76.835,11.64],[76.835,11.655],[76.863,11.711],[76.888,11.734],[76.908,11.795],[76.954,11.792],[76.97,11.777],[76.982,11.812],[77.013,11.815],[77.014,11.806],[77.03,11.805],[77.039,11.794],[77.029,11.775],[77.035,11.77],[77.046,11.788],[77.063,11.79],[77.07,11.782],[77.056,11.77],[77.08,11.736],[77.105,11.733],[77.118,11.721],[77.111,11.773],[77.138,11.773],[77.189,11.793],[77.239,11.795],[77.25,11.813],[77.288,11.8],[77.294,11.809],[77.335,11.771],[77.36,11.779],[77.365,11.79],[77.394,11.788],[77.427,11.761],[77.45,11.796],[77.467,11.847],[77.462,11.9],[77.486,11.887],[77.494,11.943],[77.538,11.932],[77.558,11.942],[77.603,11.938],[77.652,11.955],[77.676,11.952],[77.696,12.016],[77.727,12.061],[77.756,12.08],[77.777,12.116],[77.751,12.136],[77.728,12.182],[77.611,12.206],[77.565,12.196],[77.546,12.205],[77.519,12.194],[77.475,12.206],[77.479,12.238],[77.448,12.25],[77.467,12.243],[77.488,12.28],[77.527,12.279],[77.533,12.291],[77.551,12.291],[77.579,12.336],[77.614,12.363],[77.63,12.418],[77.634,12.488],[77.626,12.496],[77.607,12.475],[77.584,12.479],[77.616,12.509],[77.587,12.515],[77.579,12.573],[77.593,12.619],[77.606,12.628],[77.599,12.667],[77.66,12.684],[77.676,12.679],[77.679,12.66],[77.711,12.667],[77.712,12.683],[77.725,12.671],[77.739,12.672],[77.739,12.699],[77.764,12.7],[77.774,12.724],[77.761,12.727],[77.762,12.735],[77.793,12.748],[77.794,12.758],[77.779,12.768],[77.809,12.797],[77.8,12.805],[77.81,12.832],[77.792,12.843],[77.823,12.856],[77.834,12.875],[77.851,12.866],[77.89,12.87],[77.909,12.885],[77.936,12.887],[77.928,12.875],[77.941,12.868],[77.923,12.856],[77.921,12.828],[77.941,12.823],[77.947,12.839],[77.94,12.853],[77.952,12.857],[77.965,12.848],[77.964,12.833],[77.98,12.835],[77.99,12.822],[77.989,12.808],[78.01,12.806],[78.015,12.814],[78.004,12.826],[78.029,12.845],[78.024,12.857],[78.053,12.854],[78.134,12.782],[78.231,12.761],[78.246,12.788],[78.252,12.861],[78.268,12.868],[78.282,12.859],[78.312,12.859],[78.314,12.876],[78.337,12.882],[78.335,12.889],[78.32,12.887],[78.324,12.902],[78.34,12.903],[78.356,12.941],[78.389,12.907],[78.399,12.917],[78.412,12.903],[78.446,12.912],[78.447,12.892],[78.465,12.867],[78.467,12.905],[78.438,12.929],[78.428,12.932],[78.419,12.922],[78.411,12.945],[78.42,12.948],[78.419,12.959],[78.438,12.964],[78.435,12.981],[78.467,12.975],[78.475,12.991],[78.464,13.005],[78.462,13.043],[78.514,13.062],[78.509,13.091],[78.539,13.106],[78.519,13.12],[78.517,13.132],[78.545,13.142],[78.541,13.156],[78.55,13.164],[78.58,13.167],[78.576,13.187],[78.55,13.19],[78.55,13.2],[78.579,13.213],[78.566,13.221],[78.587,13.281],[78.579,13.28],[78.566,13.312],[78.562,13.289],[78.539,13.288],[78.532,13.267],[78.514,13.291],[78.479,13.301],[78.483,13.321],[78.444,13.308],[78.44,13.328],[78.428,13.331],[78.401,13.315],[78.377,13.332],[78.383,13.344],[78.393,13.334],[78.409,13.343],[78.378,13.363],[78.365,13.362],[78.382,13.397],[78.371,13.47],[78.379,13.482],[78.375,13.509],[78.386,13.516],[78.407,13.577],[78.402,13.588],[78.326,13.595],[78.259,13.583],[78.236,13.599],[78.233,13.586],[78.219,13.592],[78.201,13.564],[78.193,13.565],[78.19,13.59],[78.203,13.607],[78.204,13.628],[78.168,13.633],[78.169,13.654],[78.114,13.657],[78.087,13.643],[78.09,13.659],[78.066,13.676],[78.071,13.698],[78.113,13.693],[78.121,13.716],[78.092,13.742],[78.126,13.786],[78.114,13.807],[78.124,13.845],[78.115,13.863],[78.082,13.861],[78.079,13.881],[78.049,13.896],[78.046,13.862],[78,13.873],[77.976,13.829],[77.953,13.827],[77.949,13.886],[77.984,13.897],[77.98,13.928],[77.988,13.955],[77.967,13.96],[77.927,13.905],[77.896,13.92],[77.896,13.941],[77.839,13.936],[77.827,13.945],[77.813,13.915],[77.816,13.903],[77.832,13.896],[77.836,13.881],[77.827,13.874],[77.837,13.87],[77.812,13.849],[77.782,13.844],[77.789,13.83],[77.782,13.818],[77.719,13.8],[77.717,13.741],[77.708,13.741],[77.703,13.77],[77.672,13.76],[77.68,13.787],[77.651,13.784],[77.621,13.768],[77.619,13.755],[77.642,13.747],[77.628,13.735],[77.614,13.752],[77.6,13.751],[77.587,13.733],[77.572,13.738],[77.561,13.722],[77.547,13.753],[77.525,13.753],[77.522,13.745],[77.537,13.731],[77.528,13.693],[77.512,13.697],[77.514,13.713],[77.485,13.715],[77.492,13.69],[77.454,13.685],[77.45,13.711],[77.465,13.711],[77.471,13.758],[77.456,13.789],[77.465,13.806],[77.445,13.811],[77.437,13.797],[77.423,13.799],[77.429,13.807],[77.416,13.808],[77.429,13.845],[77.382,13.839],[77.377,13.851],[77.362,13.854],[77.325,13.833],[77.311,13.867],[77.288,13.847],[77.257,13.847],[77.259,13.863],[77.246,13.868],[77.245,13.903],[77.231,13.903],[77.22,13.868],[77.215,13.886],[77.2,13.863],[77.181,13.87],[77.191,13.912],[77.185,13.925],[77.17,13.921],[77.162,13.907],[77.169,13.864],[77.148,13.868],[77.128,13.856],[77.132,13.846],[77.156,13.844],[77.154,13.834],[77.169,13.83],[77.158,13.806],[77.179,13.783],[77.173,13.762],[77.151,13.766],[77.137,13.758],[77.09,13.767],[77.086,13.742],[77.065,13.744],[77.043,13.778],[77.024,13.779],[77.017,13.739],[76.999,13.746],[76.985,13.791],[76.99,13.813],[76.976,13.817],[76.978,13.827],[76.992,13.849],[77.014,13.86],[77.023,13.903],[77.047,13.907],[77.042,13.933],[76.994,13.963],[76.999,13.99],[76.95,14.015],[76.943,14.03],[76.931,14.03],[76.932,14.054],[76.972,14.058],[76.973,14.084],[76.948,14.092],[76.928,14.078],[76.953,14.099],[76.925,14.137],[76.913,14.129],[76.886,14.138],[76.895,14.168],[76.92,14.164],[76.942,14.173],[76.948,14.198],[76.961,14.182],[77.023,14.182],[77.026,14.125],[77.015,14.1],[77.03,14.088],[77.025,14.066],[77.032,14.056],[77.076,14.053],[77.079,14.043],[77.127,14.047],[77.141,14.004],[77.173,14.001],[77.174,14.013],[77.245,14.012],[77.27,14.034],[77.279,14.032],[77.275,14.011],[77.307,14.032],[77.322,14.03],[77.336,13.995],[77.361,13.991],[77.349,13.958],[77.371,13.953],[77.348,13.916],[77.354,13.904],[77.398,13.906],[77.399,13.888],[77.435,13.915],[77.416,13.924],[77.412,13.946],[77.435,13.948],[77.438,13.976],[77.426,13.986],[77.382,13.976],[77.39,14.017],[77.332,14.031],[77.341,14.06],[77.361,14.063],[77.401,14.119],[77.391,14.127],[77.347,14.104],[77.351,14.13],[77.379,14.136],[77.394,14.174],[77.467,14.172],[77.468,14.165],[77.504,14.157],[77.517,14.186],[77.505,14.194],[77.493,14.231],[77.503,14.26],[77.498,14.279],[77.479,14.292],[77.45,14.281],[77.446,14.317],[77.431,14.313],[77.428,14.329],[77.411,14.337],[77.389,14.333],[77.379,14.323],[77.378,14.301],[77.387,14.271],[77.409,14.26],[77.419,14.212],[77.392,14.199],[77.379,14.226],[77.359,14.234],[77.364,14.276],[77.284,14.283],[77.287,14.34],[77.238,14.317],[77.197,14.321],[77.167,14.342],[77.139,14.34],[77.13,14.306],[77.116,14.292],[77.115,14.223],[77.081,14.214],[77.058,14.244],[77.036,14.247],[77.006,14.236],[76.986,14.247],[76.94,14.245],[76.925,14.274],[76.957,14.294],[76.946,14.313],[76.903,14.323],[76.882,14.356],[76.885,14.396],[76.899,14.398],[76.916,14.421],[76.943,14.399],[76.945,14.451],[76.96,14.45],[76.975,14.485],[76.901,14.489],[76.868,14.474],[76.856,14.51],[76.831,14.53],[76.806,14.531],[76.782,14.596],[76.765,14.602],[76.775,14.681],[76.803,14.742],[76.783,14.786],[76.837,14.791],[76.837,14.811],[76.854,14.809],[76.842,14.837],[76.854,14.843],[76.857,14.869],[76.845,14.889],[76.864,14.896],[76.867,14.97],[76.829,14.956],[76.818,14.969],[76.767,14.975],[76.762,14.988],[76.775,14.993],[76.79,15.021],[76.774,15.059],[76.777,15.078],[76.8,15.096],[76.866,15.06],[76.877,15.03],[76.918,15.036],[76.985,15.015],[76.986,15.026],[77.004,15.034],[77.05,15.033],[77.044,15.01],[77.082,15.006],[77.085,15.031],[77.113,15.034],[77.13,15.101],[77.156,15.123],[77.157,15.14],[77.135,15.148],[77.141,15.159],[77.163,15.157],[77.169,15.171],[77.148,15.224],[77.125,15.227],[77.126,15.24],[77.136,15.241],[77.144,15.257],[77.168,15.258],[77.167,15.269],[77.147,15.273],[77.152,15.292],[77.118,15.295],[77.113,15.334],[77.064,15.328],[77.065,15.344],[77.045,15.356],[77.047,15.39],[77.029,15.406],[77.034,15.433],[76.977,15.49],[76.975,15.511],[77.03,15.503],[77.03,15.634],[77.072,15.647],[77.083,15.659],[77.121,15.631],[77.129,15.666],[77.079,15.695],[77.087,15.715],[77.079,15.716],[77.08,15.728],[77.049,15.73],[77.052,15.77],[77.067,15.788],[77.065,15.827],[77.026,15.837],[77.075,15.912],[77.185,15.957],[77.235,15.957],[77.249,15.965],[77.38,15.94],[77.43,15.949],[77.513,15.927],[77.52,15.967],[77.51,15.98],[77.514,16.008],[77.504,16.011],[77.494,16.037],[77.507,16.08],[77.494,16.086],[77.501,16.106],[77.513,16.108],[77.49,16.12],[77.486,16.163],[77.501,16.222],[77.516,16.228],[77.492,16.229],[77.49,16.255],[77.505,16.276],[77.522,16.278],[77.537,16.267],[77.545,16.292],[77.563,16.302],[77.598,16.293],[77.588,16.333],[77.595,16.343],[77.573,16.341],[77.523,16.376],[77.49,16.385],[77.442,16.381],[77.413,16.367],[77.297,16.407],[77.263,16.404],[77.288,16.409],[77.262,16.452],[77.236,16.473],[77.294,16.477],[77.299,16.496],[77.33,16.486],[77.369,16.489],[77.378,16.514],[77.402,16.522],[77.417,16.517],[77.419,16.549],[77.404,16.551],[77.393,16.57],[77.423,16.569],[77.44,16.587],[77.464,16.588],[77.468,16.61],[77.454,16.617],[77.476,16.65],[77.462,16.654],[77.445,16.639],[77.434,16.641],[77.439,16.645],[77.419,16.658],[77.419,16.669],[77.464,16.676],[77.47,16.688],[77.474,16.717],[77.447,16.721],[77.438,16.712],[77.426,16.721],[77.443,16.763],[77.439,16.789],[77.467,16.78],[77.477,16.788],[77.457,16.83],[77.464,16.851],[77.454,16.914],[77.469,16.919],[77.465,16.957],[77.481,16.97],[77.48,16.996],[77.502,17.009],[77.497,17.043],[77.488,17.048],[77.481,17.079],[77.463,17.094],[77.464,17.11],[77.407,17.125],[77.378,17.14],[77.378,17.153],[77.364,17.159],[77.372,17.196],[77.394,17.194],[77.404,17.21],[77.38,17.223],[77.408,17.241],[77.42,17.238],[77.426,17.256],[77.459,17.279],[77.438,17.292],[77.456,17.331],[77.454,17.374],[77.479,17.371],[77.474,17.362],[77.484,17.355],[77.53,17.371],[77.524,17.388],[77.538,17.406],[77.514,17.414],[77.513,17.431],[77.537,17.444],[77.576,17.431],[77.576,17.456],[77.614,17.446],[77.615,17.473],[77.645,17.478],[77.657,17.507],[77.652,17.483],[77.688,17.475],[77.689,17.511],[77.597,17.534],[77.594,17.565],[77.551,17.552],[77.537,17.575],[77.528,17.575],[77.507,17.542],[77.494,17.568],[77.443,17.584],[77.456,17.632],[77.448,17.651],[77.452,17.695],[77.522,17.726],[77.546,17.727],[77.569,17.749],[77.569,17.766],[77.555,17.764],[77.538,17.78],[77.507,17.786],[77.529,17.813],[77.528,17.828],[77.554,17.82],[77.576,17.875],[77.599,17.873],[77.586,17.908],[77.619,17.904],[77.619,17.939],[77.633,17.947],[77.625,17.96],[77.633,17.967],[77.637,17.952],[77.649,17.95],[77.656,17.968],[77.649,17.999],[77.628,17.997],[77.607,18.01],[77.606,18.02],[77.589,18.012],[77.581,18.032],[77.554,18.036],[77.548,18.056],[77.548,18.065],[77.599,18.093],[77.597,18.156],[77.581,18.162],[77.563,18.196],[77.585,18.22],[77.572,18.244],[77.605,18.281],[77.573,18.293],[77.561,18.285],[77.513,18.31],[77.512,18.282],[77.493,18.267],[77.481,18.272],[77.465,18.263],[77.44,18.283],[77.438,18.31],[77.409,18.301],[77.366,18.307],[77.357,18.32],[77.4,18.347],[77.395,18.368],[77.41,18.377],[77.414,18.393],[77.4,18.402],[77.373,18.401],[77.362,18.43],[77.366,18.452],[77.345,18.434],[77.32,18.458],[77.317,18.442],[77.279,18.43],[77.259,18.413],[77.242,18.413],[77.234,18.388],[77.246,18.371],[77.226,18.365],[77.22,18.349],[77.23,18.348],[77.219,18.326],[77.199,18.315],[77.213,18.28],[77.175,18.285],[77.17,18.261],[77.149,18.239],[77.152,18.217],[77.098,18.197],[77.116,18.171],[77.112,18.156],[77.064,18.151],[77.052,18.173],[77.033,18.182],[77.023,18.176],[77.023,18.159],[77.001,18.161],[76.991,18.19],[76.952,18.188],[76.942,18.156],[76.931,18.16],[76.924,18.147],[76.932,18.134],[76.92,18.118],[76.954,18.111],[76.966,18.098],[76.945,18.083],[76.952,18.04],[76.914,18.035],[76.906,18.01],[76.919,17.916],[76.901,17.917],[76.884,17.894],[76.84,17.899],[76.831,17.886],[76.81,17.887],[76.807,17.871],[76.775,17.878],[76.768,17.901],[76.74,17.9],[76.738,17.857],[76.767,17.852],[76.79,17.826],[76.779,17.8],[76.762,17.787],[76.741,17.779],[76.721,17.788],[76.714,17.781],[76.728,17.738],[76.699,17.727],[76.709,17.701],[76.693,17.707],[76.694,17.678],[76.664,17.688],[76.656,17.718],[76.633,17.728],[76.632,17.755],[76.615,17.77],[76.605,17.759],[76.601,17.726],[76.582,17.705],[76.57,17.705],[76.564,17.751],[76.573,17.761],[76.523,17.76],[76.524,17.715],[76.487,17.715],[76.49,17.66],[76.453,17.656],[76.442,17.649],[76.445,17.641],[76.429,17.645],[76.42,17.604],[76.331,17.597],[76.341,17.542],[76.363,17.537],[76.367,17.519],[76.347,17.513],[76.346,17.493],[76.376,17.49],[76.331,17.47],[76.333,17.434],[76.372,17.436],[76.363,17.378],[76.409,17.371],[76.412,17.351],[76.397,17.347],[76.383,17.315],[76.354,17.314],[76.345,17.354],[76.314,17.348],[76.318,17.332],[76.276,17.335],[76.272,17.361],[76.251,17.36],[76.242,17.379],[76.229,17.376],[76.229,17.365],[76.17,17.353],[76.183,17.319],[76.176,17.301],[76.165,17.303],[76.163,17.345],[76.119,17.371],[76.1,17.365],[76.079,17.332],[76.062,17.355],[76.011,17.353],[75.998,17.338],[75.931,17.323],[75.891,17.357],[75.894,17.401],[75.884,17.418],[75.861,17.386],[75.851,17.411],[75.821,17.421],[75.814,17.373],[75.793,17.37],[75.772,17.386],[75.766,17.405],[75.734,17.42],[75.712,17.408],[75.691,17.409],[75.676,17.456],[75.633,17.477],[75.607,17.42],[75.614,17.392],[75.574,17.383],[75.581,17.351],[75.61,17.345],[75.604,17.306],[75.622,17.295],[75.628,17.274],[75.654,17.274],[75.658,17.263],[75.662,17.215],[75.64,17.189],[75.628,17.189],[75.625,17.174],[75.65,17.134],[75.65,17.116],[75.672,17.116],[75.677,17.065],[75.65,17.057],[75.641,17.038],[75.65,17.032],[75.67,17.038],[75.666,16.98],[75.677,16.968],[75.642,16.955],[75.634,16.97],[75.608,16.971],[75.607,17.005],[75.573,17.01],[75.568,16.966],[75.529,16.969],[75.51,16.95],[75.49,16.945],[75.483,16.976],[75.466,16.988],[75.442,16.982],[75.428,16.966],[75.392,16.98],[75.342,16.956],[75.28,16.957],[75.279,16.923],[75.29,16.904],[75.282,16.88],[75.265,16.863],[75.238,16.868],[75.228,16.843],[75.214,16.842],[75.182,16.843],[75.189,16.875],[75.177,16.868],[75.136,16.874],[75.135,16.895],[75.117,16.913],[75.096,16.914],[75.089,16.952],[75.045,16.942],[75.025,16.928],[75.027,16.944],[74.993,16.952],[74.964,16.948],[74.965,16.927],[74.932,16.945],[74.922,16.93],[74.955,16.905],[74.964,16.91],[74.96,16.881],[74.936,16.879],[74.926,16.864],[74.902,16.863],[74.92,16.772],[74.869,16.774],[74.866,16.763],[74.85,16.773],[74.845,16.762],[74.796,16.748],[74.772,16.751],[74.732,16.718],[74.691,16.716],[74.689,16.686],[74.681,16.686],[74.69,16.677],[74.68,16.666],[74.665,16.666],[74.653,16.639],[74.688,16.618],[74.687,16.607],[74.64,16.61],[74.629,16.578],[74.619,16.584],[74.61,16.57],[74.569,16.554],[74.555,16.565],[74.567,16.585],[74.559,16.595],[74.543,16.595],[74.544,16.635],[74.489,16.63],[74.469,16.664],[74.455,16.647],[74.467,16.607],[74.435,16.601],[74.422,16.585],[74.397,16.583],[74.38,16.529],[74.358,16.538],[74.356,16.56],[74.34,16.548],[74.316,16.554],[74.315,16.505],[74.306,16.504],[74.302,16.529],[74.292,16.534],[74.283,16.525],[74.281,16.541],[74.27,16.548],[74.264,16.54],[74.278,16.504],[74.247,16.497],[74.261,16.48],[74.274,16.486],[74.28,16.505],[74.291,16.505],[74.289,16.463],[74.333,16.455],[74.335,16.401],[74.364,16.405],[74.353,16.366],[74.336,16.394],[74.325,16.378],[74.317,16.381],[74.325,16.36],[74.318,16.353],[74.327,16.343],[74.315,16.34],[74.323,16.334],[74.317,16.327],[74.329,16.324],[74.325,16.314],[74.343,16.298],[74.321,16.284],[74.325,16.272],[74.35,16.275],[74.346,16.294],[74.359,16.291],[74.373,16.262],[74.381,16.262],[74.383,16.277],[74.414,16.283],[74.418,16.258],[74.455,16.253],[74.469,16.24],[74.48,16.25],[74.503,16.225],[74.496,16.214],[74.508,16.202],[74.48,16.147],[74.491,16.117],[74.484,16.091],[74.428,16.112],[74.39,16.089],[74.391,16.08],[74.372,16.078],[74.361,16.054],[74.377,16.055],[74.369,16.039],[74.381,16.035],[74.43,16.059],[74.463,16.043],[74.431,15.957],[74.387,15.905],[74.406,15.855],[74.388,15.854],[74.369,15.894],[74.363,15.875],[74.338,15.855],[74.383,15.849],[74.381,15.835],[74.36,15.817],[74.37,15.811],[74.369,15.788],[74.346,15.765],[74.323,15.773],[74.308,15.748],[74.286,15.742],[74.268,15.755],[74.238,15.744],[74.227,15.763],[74.233,15.787],[74.209,15.781],[74.201,15.759],[74.162,15.751],[74.122,15.721],[74.132,15.702],[74.126,15.681],[74.088,15.67],[74.136,15.648],[74.164,15.653],[74.167,15.672],[74.181,15.682],[74.191,15.679],[74.187,15.667],[74.204,15.664],[74.205,15.651],[74.222,15.656],[74.215,15.663],[74.224,15.669],[74.252,15.654],[74.244,15.626],[74.264,15.616],[74.245,15.567],[74.262,15.565],[74.283,15.531],[74.251,15.492],[74.275,15.449],[74.269,15.419],[74.283,15.383],[74.323,15.368],[74.316,15.363],[74.317,15.329],[74.336,15.295],[74.326,15.284],[74.276,15.284],[74.261,15.26],[74.251,15.259],[74.26,15.241],[74.302,15.224],[74.317,15.186],[74.296,15.151],[74.285,15.149],[74.285,15.114],[74.273,15.097],[74.296,15.041],[74.268,15.002],[74.254,14.998],[74.264,14.979],[74.253,14.959],[74.237,14.967],[74.202,14.926],[74.179,14.957],[74.164,14.958],[74.154,14.943],[74.162,14.912],[74.124,14.925],[74.085,14.9]]];   // outline of the whole state (union of the districts)
let BASE=null,RIV=[],TWN=[];
async function loadBase(){
  try{const[b,rv]=await Promise.all([getJSON('base.json'),getJSON('rivers.json')]);BASE=b;
    const pl=ls=>ls.map(l=>'M'+l.map(([lo,la])=>P(lo,la).map(v=>v.toFixed(2)).join(' ')).join('L')).join('');
    RIV=rv.filter(r=>r.km>=12);
    let h=b.lk.map(l=>`<path class="lk" d="${dpath(l.r)}"/>`).join('');
    h+=RIV.map(r=>`<path class="rv ${r.km>=150?'big':r.km>=50?'mid':'minor'}" d="${pl(r.l)}"/>`).join('');
    h+=`<path class="rl" d="${pl(b.rl)}"/>`;
    const nh=b.nh.map(r=>pl(r.l)).join('');h+=`<path class="nhc" d="${nh}"/><path class="nh" d="${nh}"/>`;
    $('gB').innerHTML=h;
    TWN=b.tw.map(t=>({...t,xy:P(t.l[0],t.l[1])}));
    RIV.forEach(r=>{let best=null;for(const l of r.l)if(!best||l.length>best.length)best=l;const m=best[Math.floor(best.length/2)];r.xy=P(m[0],m[1])});
    drawRx();labels();
  }catch(e){}
}
function totals(keys=Object.keys(V)){
  const ids=keys.filter(id=>id[0]!=='v'&&byId[id]&&!(id[0]==='t'&&isX(id)));
  const vt=new Set(ids.filter(i=>i[0]==='t')),vw=ids.filter(i=>i[0]==='w'),vAll=keys.filter(i=>i[0]==='v'),vv=vAll.filter(i=>!isX(V[i].tk)),vx=[...vAll.filter(i=>isX(V[i].tk)),...keys.filter(i=>i[0]==='t'&&isX(i))];
  let a=0,pop=0;const ar=x=>Number.isFinite(+x)?+x:0;   // a visit restored from an old backup may have no area
  vt.forEach(i=>a+=ar(byId[i].a));vw.forEach(i=>{if(!vt.has(byId[i].pt))a+=ar(byId[i].a)});vv.forEach(i=>{pop+=ar(V[i].pop);if(!vt.has(V[i].tk))a+=ar(V[i].a)});
  const pv=new Set([...vw.map(i=>byId[i].pt),...vv.map(i=>V[i].tk)]);
  const dists=new Set([...vt].map(i=>byId[i].dt));pv.forEach(t=>t&&byId[t]&&dists.add(byId[t].dt));
  const vk=keys.filter(i=>i[0]==='k');
  ids.push(...vv,...vx.filter(i=>i[0]==='v'),...vk);
  return{ids,vt,vw,vv,vk,vx,a,pv,dists,pop};
}
function paint(){
  if(FILTER==='PD'||FILTER==='PT')drawShade();
  const s=totals();
  const heat=svg.classList.contains('f-HM'),vc={};if(heat)for(const k in V)if(k[0]==='v')vc[V[k].tk]=(vc[V[k].tk]||0)+1;
  for(const p of $('gT').children){const i=p.dataset.id;p.classList.toggle('v',s.vt.has(i));p.classList.toggle('pv',!s.vt.has(i)&&s.pv.has(i));p.classList.toggle('sel',sel?.id===i);
    if(heat){const t=byId[i],f=V[i]?1:t&&t.nv?(vc[i]||0)/t.nv:0;p.style.setProperty('--h',f?Math.max(.25,Math.min(1,Math.pow(f,.4))).toFixed(2):'0')}}
  for(const p of $('gW').children){const i=p.dataset.id;p.classList.toggle('v',!!V[i]);p.classList.toggle('sel',sel?.id===i)}
  for(const p of $('gKW').querySelectorAll('path')){const i=p.dataset.id;p.classList.toggle('v',!!V[i]);p.classList.toggle('sel',sel?.id===i)}
  if(HOB){const hv=new Set(Object.keys(V).filter(k=>k[0]==='v'&&V[k].h).map(k=>V[k].h));for(const p of $('gH').children)p.classList.toggle('hv',hv.has(p.dataset.h))}
  for(const p of $('gV').querySelectorAll('path')){const i=p.dataset.id;p.classList.toggle('v',!!V[i]);p.classList.toggle('sel',sel?.id===i)}
  if(sel){const p=$('map').querySelector(`[data-id="${sel.id}"]`);if(p)p.parentNode.appendChild(p)}
  const pc=TOTAL?s.a/TOTAL*100:0,pcs=pc>0&&pc<.1?pc.toFixed(3):pc<1?pc.toFixed(2):pc.toFixed(1);
  $('pct').textContent=pcs+'%';$('barI').style.width=Math.max(pc,s.ids.length?1:0)+'%';
  const ak=s.a<100?s.a.toFixed(2):Math.round(s.a).toLocaleString();
  $('sub').textContent=`${ak} of ${Math.round(TOTAL).toLocaleString()} km² explored`;$('pct').title=$('sub').textContent;
  $('sA').textContent=ak;$('sD').textContent=s.dists.size+'/'+D.length;$('sT').textContent=s.vt.size+'/'+T.length;$('sW').textContent=s.vw.length+'/369';$('sV').textContent=s.vv.length+'/'+NVIL().toLocaleString();$('sPop').textContent=s.pop.toLocaleString();try{ppCardDraw()}catch(e){}
  const rows=s.ids.map(i=>i[0]==='v'?{id:i,n:V[i].n,a:V[i].a,vil:1}:i[0]==='k'?{id:i,n:V[i].n,a:V[i].a,kw:1,town:V[i].town}:byId[i]).sort((x,y)=>V[y.id].t-V[x.id].t);
  let lastD='';
  const listHtml=rows.length?rows.map(u=>{const dd=V[u.id].past?'Added from memory':new Date(V[u.id].t).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'long',year:'numeric'}),hd=dd!==lastD?`<h4 class="day">${esc(dd)}</h4>`:'';lastD=dd;return hd+`<button class="item" data-id="${u.id}">${V[u.id].ph?`<img class="sw" data-ph="${u.id}" alt="">`:'<span class="sw"></span>'}<span class="m"><b>${esc(u.vil?(LANG==='kn'&&V[u.id].k?V[u.id].k:u.n):nm(u))}${V[u.id].src==='gps'?'<span class="gps">GPS</span>':''}</b><small>${u.kw?'Ward '+esc(V[u.id].no||'')+' · '+esc(u.town||'')+' town':u.vil?'Village · '+esc(nm(byId[V[u.id].tk]))+' taluk':isW(u)?'Bengaluru ward':'Taluk · '+esc(u.dt)}${V[u.id].note?' · '+esc(V[u.id].note.slice(0,40)):''}</small></span><span class="a">${fa(u.a)}</span></button>`}).join(''):emp('visited','<p class="muted">Nothing yet. Search a taluk like “Mysuru”, an area like “HSR”, or tap “I was here”.</p>');
  if(listHtml!==paint.lh){paint.lh=listHtml;   // redraw the Visited list only when it really changed (paint runs often)
    $('list').innerHTML=listHtml;
    document.querySelectorAll('#list img[data-ph]').forEach(i=>PH.get(i.dataset.ph).then(s=>{if(s)i.src=s}).catch(()=>{}))}
  if($('bgrid'))soon(drawBadges,'bgrid');
  soon(drawDistricts,'dlist');
  labels();
  partyCheck();
}
const fa=a=>(a<100?a.toFixed(2):Math.round(a).toLocaleString())+' km²';
function labels(){
  const z=view.w,s=svg.clientWidth?view.w/svg.clientWidth:1,inV=u=>u.xy[0]>view.x&&u.xy[0]<view.x+view.w&&u.xy[1]>view.y&&u.xy[1]<view.y+view.h;
  svg.classList.toggle('zin',z<90);svg.classList.toggle('zv',z<120);svg.classList.toggle('zt',z<260);tilesInView();
  {const E0=effLY(),nmz={D:'districts',T:'taluks',H:'hoblis',G:'panchayats',V:'villages',W:'Bengaluru wards',KW:'town wards',PL:'tourist places',NH:'highways',RD:'roads',RL:'railways',RV:'rivers',TW:'towns',FO:'forests',PA:'parks',MT:'mountains'},lz={D:'district',T:'taluk',H:'hobli',V:'village',W:'ward'};
   const on0=[...LKEYS.filter(k=>E0[k]&&k!=='KW'&&k!=='G'&&k!=='PA').map(k=>nmz[k]),...Object.keys(LBL).filter(k=>LBL[k]).map(k=>lz[k]+' names')];
   $('lvl').textContent=on0.length?'Showing '+on0.slice(0,3).join(', ')+(on0.length>3?' +'+(on0.length-3)+' more':'')+((FILTER==='V'&&z>=120)||(LBL.V&&z>=120)||(LBL.W&&z>=90)?' · zoom in':''):'Karnataka outline · open Layers to add more';}
  const txt=(u,size,cls,dy=0)=>`<text ${cls?`class="${cls}"`:''} x="${u.xy[0]}" y="${u.xy[1]+dy*s}" style="font-size:${size*s}px;stroke-width:${3*s}px">${esc(nm(u))}</text>`;
  let h='';
  const F=FILTER,on=k=>!F||F===k;
  if(F==='FO'&&FOR){h+=PRO.filter(u=>inV(u)&&(z<260||/national/i.test(u.cat||''))).map(u=>txt(u,11.5,'fo')).join('');if(z<200)h+=FOR.filter(u=>inV(u)&&(u.a>(z<60?2:z<120?15:40))).slice(0,200).map(u=>txt(u,9.5,'fo')).join('')}
  if((F==='MT'||!F&&effLY().MT)&&MTN){h+=MTN.r.filter(r=>F==='MT'||z>=120).map(r=>txt(r,13,'mt')).join('');if(F==='MT'||z<260)h+=MTN.p.filter(inV).map(p=>txt(p,10.5,'mt',-10)).join('')}
  if((on('RV'))&&z<300)h+=RIV.filter(r=>inV(r)&&(r.km>=(z>=120?150:z>=40?60:20))).map(r=>txt(r,10.5,'rvl')).join('');
  // Names come ONLY from the "Names only" switches. Each switch labels its own level, at any zoom; labels that
  // would overlap a bigger level's label are skipped, so zooming in reveals more. Layers and filters draw lines only.
  const taken=[],fits=(u,size,dy=0)=>{const w=nm(u).length*size*.58,hh=size*1.1,x=(u.xy[0]-view.x)/s,y=(u.xy[1]+dy*s-view.y)/s,r=[x-w/2,y-hh,x+w/2,y+hh*.25];
    for(const t of taken)if(r[0]<t[2]&&r[2]>t[0]&&r[1]<t[3]&&r[3]>t[1])return false;taken.push(r);return true};
  const lab=(arr,size,cls,cap=400)=>{let o='',n=0;for(const u of arr){if(n>=cap)break;if(fits(u,size)){o+=txt(u,size,cls);n++}}return o};
  const byArea=(a,b)=>(b.a||0)-(a.a||0);
  if(LBL.D)h+=lab(D.filter(inV),11,'d');
  if(LBL.T)h+=lab(T.filter(inV).sort(byArea),z<120?12:10.5,z<120?'d':'');
  if(LBL.H&&HOB)h+=lab(HOB.filter(inV).sort(byArea),z<120?11:9.5,'hb');
  if(LBL.V&&z<120){const vs=[];for(const t in tiles)for(const v of tiles[t])if(inV(v)&&!/^unnamed/i.test(v.n))vs.push(v);
    vs.sort((a,b)=>(V[b.id]?1e9:0)-(V[a.id]?1e9:0)||(+b.pop||0)-(+a.pop||0));h+=lab(vs,10,'',300)}
  if(LBL.W&&z<90){const ws=[];for(const t in KWT)for(const w of KWT[t])if(inV(w))ws.push(w);ws.push(...Wd.filter(inV));h+=lab(ws,10,'',300)}
  const tws=(F&&F!=='V'&&F!=='W'||z>=260?[]:TWN).filter(t=>inV(t)&&t.rank>=(z>=120?3:z>=40?2:1));
  $('gTw').innerHTML=tws.map(t=>`<circle cx="${t.xy[0]}" cy="${t.xy[1]}" r="${(t.rank>=3?4.5:3.2)*s}"/>`).join('');
  h+=tws.map(t=>txt(t,t.rank>=3?12:10.5,'tw',-8)).join('');
  $('gL').innerHTML=h;
  $('gM').innerHTML=me?`<circle class="me" cx="${me[0]}" cy="${me[1]}" r="${6*s}"/>`:'';
}
let vwT=0,softK=0,vbRaf=0,vbReady=false,animeOn=false;
// the anime cel shadow is drawn in map units too, so its offset is rescaled with the zoom, like the soft blur
const animeUpd=()=>{if(animeOn){const e=$('anShD');if(e){const k=view.w/(svg.clientWidth||360);e.setAttribute('dx',(3.5*k).toFixed(3));e.setAttribute('dy',(4.5*k).toFixed(3))}}};
const softUpd=()=>{if(softK){const e=$('softBv');if(e)e.setAttribute('stdDeviation',(softK*view.w/(svg.clientWidth||360)).toFixed(3))}animeUpd()};
const setVB=()=>{if(vbRaf){cancelAnimationFrame(vbRaf);vbRaf=0;svg.classList.remove('mv')}svg.setAttribute('viewBox',`${view.x} ${view.y} ${view.w} ${view.h}`);softUpd();
  clearTimeout(vwT);vwT=setTimeout(()=>{try{localStorage.setItem('explored-ka-view',JSON.stringify([view.x,view.y,view.w]))}catch(e){}},500)};   // remembered for next time
// glide: ease the picture to the new view (view already holds the target, so everything else can carry on at once)
function glideVB(){
  const b=svg.viewBox.baseVal,fr={x:b.x,y:b.y,w:b.width,h:b.height},to={x:view.x,y:view.y,w:view.w,h:view.h};
  const far=Math.abs(fr.x-to.x)+Math.abs(fr.y-to.y)+Math.abs(fr.w-to.w);
  if(vbRaf){cancelAnimationFrame(vbRaf);vbRaf=0}
  if(!vbReady||!svg.clientWidth||!(fr.w>0)||far<1||matchMedia('(prefers-reduced-motion:reduce)').matches){setVB();return}
  const t0=performance.now(),Dur=Math.min(560,300+far*.35),cx0=fr.x+fr.w/2,cy0=fr.y+fr.h/2,cx1=to.x+to.w/2,cy1=to.y+to.h/2,a0=fr.h/fr.w,a1=to.h/to.w;
  svg.classList.add('mv');
  const st=n=>{const p=Math.min(1,(n-t0)/Dur),e=1-Math.pow(1-p,3);
    if(p>=1){vbRaf=0;svg.classList.remove('mv');setVB();return}
    const w=fr.w*Math.pow(to.w/fr.w,e),h=w*(a0+(a1-a0)*e),cx=cx0+(cx1-cx0)*e,cy=cy0+(cy1-cy0)*e;
    svg.setAttribute('viewBox',(cx-w/2)+' '+(cy-h/2)+' '+w+' '+h);vbRaf=requestAnimationFrame(st)};
  vbRaf=requestAnimationFrame(st)}
function fitB(b,pad){
  const[a,c]=[P(b[0],b[3]),P(b[2],b[1])],cw=svg.clientWidth||360,ch=svg.clientHeight||600;
  let w=Math.max(c[0]-a[0],.5)*pad,h=Math.max(c[1]-a[1],.5)*pad;if(w/h<cw/ch)w=h*cw/ch;else h=w*ch/cw;
  view={x:(a[0]+c[0])/2-w/2,y:(a[1]+c[1])/2-h/2,w,h};glideVB();labels();
}
const fitAll=()=>fitB([74.0,8.0,80.4,18.5],innerWidth>=960?1.1:1.04);
const fitBLR=()=>fitB([77.46,12.83,77.78,13.14],1.05);
// labels() is the heavy redraw. Wheel, pinch, tile loads and resizes can fire many times per frame, so they ask for it
// "soon" and it runs once per frame instead.
let lbRaf=0;const labelsSoon=()=>{if(lbRaf)return;lbRaf=requestAnimationFrame(()=>{lbRaf=0;labels()})};
function zoom(f,cx,cy,g){const nw=Math.min(900,Math.max(.6,view.w*f)),k=nw/view.w;cx??=view.x+view.w/2;cy??=view.y+view.h/2;view={x:cx-(cx-view.x)*k,y:cy-(cy-view.y)*k,w:nw,h:view.h*k};g?glideVB():setVB();labelsSoon()}
function toMap(cx,cy){const pt=svg.createSVGPoint();pt.x=cx;pt.y=cy;return pt.matrixTransform(svg.getScreenCTM().inverse())}
new ResizeObserver(()=>{if(!svg.clientWidth)return;const cx=view.x+view.w/2,cy=view.y+view.h/2,a=svg.clientWidth/svg.clientHeight;
  // when the window changes shape, keep everything that was in view still in view (zoom out if needed) instead of cutting the top or bottom off
  view.w=Math.max(view.w,view.h*a);view.h=view.w/a;view.x=cx-view.w/2;view.y=cy-view.h/2;
  {const p=P(74.0,18.5),q=P(80.4,8.0);if(view.x<=p[0]&&view.y<=p[1]&&view.x+view.w>=q[0]&&view.y+view.h>=q[1]&&typeof fitAll==='function'){fitAll();return}}   // the whole state was in view: keep it fitted to the new shape
  setVB();labelsSoon()}).observe(svg);

const ptrs=new Map();let drag=null;
svg.addEventListener('pointerdown',e=>{svg.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(ptrs.size===1)drag={sx:e.clientX,sy:e.clientY,vx:view.x,vy:view.y,moved:false,tgt:e.target.closest('[data-pl],[data-er],[data-id],[data-h],[data-fo],[data-pa]')};
  else{const[a,b]=[...ptrs.values()];drag={pinch:Math.hypot(a.x-b.x,a.y-b.y),w:view.w,moved:true}}});
svg.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId)||!drag)return;ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(drag.pinch){const[a,b]=[...ptrs.values()];if(!b)return;const d=Math.hypot(a.x-b.x,a.y-b.y),m=toMap((a.x+b.x)/2,(a.y+b.y)/2);zoom(drag.w*drag.pinch/d/view.w,m.x,m.y);return}
  const dx=e.clientX-drag.sx,dy=e.clientY-drag.sy;if(Math.hypot(dx,dy)>6)drag.moved=true;
  if(drag.moved){const s=view.w/svg.clientWidth;view.x=drag.vx-dx*s;view.y=drag.vy-dy*s;setVB()}});
const up=e=>{ptrs.delete(e.pointerId);if(!drag)return;
  if(!drag.moved&&!drag.pinch){
    if(mode){const m=toMap(e.clientX,e.clientY),[lo,la]=L(m.x,m.y);setMode(false);visitAt(lo,la)}
    else if(drag.tgt){const d=drag.tgt.dataset;if(d.pl){const[pk,pj]=d.pl.split(':');goPlace(colItem(pk,+pj))}else if(d.er)eraPick(d.er);else if(d.id)tapUnit(d.id);else if(d.h)info(HOB.find(x=>x.id===d.h),'h');else if(d.fo!=null)info(FOR[+d.fo],'fo');else if(d.pa!=null)info(PRO[+d.pa],'pa')}
  } else if(drag.moved)labels();
  if(!ptrs.size)drag=null};
// One tap opens a place; a quick second tap on the same village or ward marks it visited (Settings → Visits).
// The opening waits a moment so a double tap is not mistaken for two single taps.
const DBL_MS=450;
let lastTap={id:null,t:0,timer:0};
function tapUnit(id){
  const u=byId[id];if(!u)return;
  const markable=isV(u)||isW(u)||u.id[0]==='k';
  if(!ST.dbl||!markable){open(u);return}
  const now=Date.now();clearTimeout(lastTap.timer);
  if(lastTap.id===id&&now-lastTap.t<DBL_MS){lastTap.id=null;dblMark(u);return}
  lastTap={id,t:now,timer:setTimeout(()=>{lastTap.id=null;open(u)},DBL_MS)};   // same wait for both, so a slow mouse double-click never opens the popup
}
function dblMark(u){
  sel=u;
  if(V[u.id]){paint();toast(nm(u)+' is already visited');return}
  needPhoto([u],()=>paint());   // with “require a photo” on, this asks for the photo first
}
svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
// a fast wheel or trackpad sends many events per frame: add them up and zoom once per frame
let wheelF=1,wheelM=null,wheelRaf=0;
svg.addEventListener('wheel',e=>{e.preventDefault();wheelM=toMap(e.clientX,e.clientY);wheelF*=e.deltaY>0?1.2:1/1.2;
  if(!wheelRaf)wheelRaf=requestAnimationFrame(()=>{wheelRaf=0;const f=wheelF,m=wheelM;wheelF=1;zoom(f,m.x,m.y)})},{passive:false});

function entry(u,t){return isV(u)?{t,a:u.a,tk:u.tk,n:u.n,k:u.k,pop:u.pop,b:u.b,h:u.h}:u.id[0]==='k'?{t,a:u.a,n:u.n,no:u.no,town:u.town,tk:u.tkk,b:u.b}:{t}}
// PROOF: set to true to require a photo for every manual visit (photo storage, location check and proof tags are all built)
let PROOF=ST.proof;   // now a setting (Settings → Visits)
function mark(u,p){if(!V[u.id]&&(p||!PROOF)){FOGNEW=u.id;setTimeout(()=>{FOGNEW=null},1600);const before=earned();V[u.id]={...entry(u,p?.t||Date.now()),...(p?{ph:1,pf:p.pf}:{})};save();const nb=badges().filter(b=>b.ok&&!before.has(b.id));if(nb.length){toast(`Explored ${u.n}!`);setTimeout(()=>badgeParty(nb),700)}else{const dn=ppDist(u.id),d=D.find(x=>x.n===dn),g=d&&distProg(d,stats().tt);toast(g?(g.have===g.n?`${dn} complete! All ${g.n} taluks`:`Explored ${u.n}! ${g.have} of ${g.n} taluks in ${dn}`):`Explored ${u.n}! +${fa(u.a)}`);}try{setTimeout(()=>ppNewStamp(u.id),nb.length?5400:1300)}catch(e){}}}
async function findAt(lo,la){let u=hit(Wd,lo,la);
  if(!u){const t=hit(T,lo,la)||hit(SXT,lo,la);if(t){try{u=hit(await loadTile(t.id),lo,la)}catch(e){}u??=t}}return u}
async function visitAt(lo,la){
  me=P(lo,la);const u=await findAt(lo,la);
  if(!u){labels();toast('That spot is outside Karnataka, Tamil Nadu and Kerala');return}
  if(V[u.id]){sel=u;paint();open(u);return}
  let kw=null;const tt=hit(T,lo,la);if(tt){try{const ws=KWT[tt.id];kw=ws&&hit(ws,lo,la)||null}catch(e){}}
  needPhoto([u,kw].filter(Boolean),()=>{sel=u;paint();open(u)});
}

// ---------- proof of visit: every manual visit needs a photo ----------
const bbox=u=>u.b||(u.r?u.r.reduce((b,r)=>r.reduce((b,[lo,la])=>[Math.min(b[0],lo),Math.min(b[1],la),Math.max(b[2],lo),Math.max(b[3],la)],b),[1e9,1e9,-1e9,-1e9]):null);
// Reads the photo, checks where it was taken (when the photo says), and shrinks it. Throws a message for the user.
async function readProof(file,u){
  if(!file||!/^image\//.test(file.type||'image/jpeg'))throw'Please choose a photo (JPEG or PNG).';
  let r=null;try{r=exif(await file.slice(0,262144).arrayBuffer())}catch(e){}
  let pf='photo',t=null;
  if(r&&r.la!=null&&(r.la||r.lo)){
    const b=bbox(u),m=.02;
    if(b&&(r.lo<b[0]-m||r.lo>b[2]+m||r.la<b[1]-m||r.la>b[3]+m)){
      const km=Math.round(dkm([r.lo,r.la],[(b[0]+b[2])/2,(b[1]+b[3])/2]));
      throw`This photo was taken about ${km} km from ${nm(u)}. Use a photo from the place itself.`}
    pf='exif'}
  const m2=r&&r.date&&r.date.match(/(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d)/);
  if(m2){t=new Date(+m2[1],m2[2]-1,+m2[3],+m2[4],+m2[5]).getTime();if(t>Date.now()+864e5)t=null}
  let ph;try{ph=await shrink(file,560)}catch(e){throw'Could not read that photo. On iPhone, set Camera format to “Most Compatible” or pick a JPEG.'}
  return{ph,pf,t}}
let PEND=null;
function needPhoto(us,after){
  if(!PROOF){us.forEach(x=>mark(x));after&&after();return}
  PEND={us,after};const u=us[0];
  openS(`<h3>Add a photo of ${esc(nm(u))}</h3><p class="muted">A photo from the place is needed to mark it visited, so your map only shows places you really went to. If your photo has its location saved, it is checked against this place.</p>
  <div class="row"><label class="btn vi" style="display:grid;place-items:center;margin:0">Take a photo<input type="file" accept="image/*" capture="environment" data-proof hidden></label><label class="btn ghost" style="display:grid;place-items:center;margin:0">Choose from gallery<input type="file" accept="image/*" data-proof hidden></label></div>
  <p class="muted" id="pfMsg" role="status"></p><div class="row"><button class="btn ghost" data-close>Cancel</button></div>`)}
$('sheet').addEventListener('change',async e=>{
  if(!e.target.hasAttribute||!e.target.hasAttribute('data-proof')||!PEND)return;
  const f=e.target.files[0];e.target.value='';if(!f)return;
  const msg=$('pfMsg'),{us,after}=PEND;if(msg)msg.textContent='Checking your photo…';
  try{
    const p=await readProof(f,us[0]);
    try{for(const x of us)await PH.put(x.id,p.ph)}catch(err){throw'This browser can’t store photos (private mode?), so places can’t be marked here.'}
    us.forEach(x=>mark(x,p));PEND=null;after&&after();
  }catch(err){const m=typeof err==='string'?err:'Could not use that photo.';if($('pfMsg'))$('pfMsg').textContent=m;else toast(m)}
});
const photoKeys=id=>{const v=V[id];return v?[...(v.ph?[id]:[]),...(v.g||[]).map(n=>id+'#'+n)]:[]};
const unmark=u=>{const ks=photoKeys(u.id);delete V[u.id];save();[u.id,...ks].forEach(k=>PH.del(k).catch(()=>{}))};
// removing a visit also removes its journal, so ask for a second tap when there is something to lose
// removing a visited place always asks first, and says when its journal notes and photos go with it
function sureRemove(u){const v=V[u.id]||{},j=v.note||v.ph||v.g?.length;return confirm('Remove '+(u.n?'"'+u.n+'"':'this place')+' from your visited places?'+(j?' Its journal notes and photos will be deleted too.':'')+' This cannot be undone.')}
const markLbl=()=>PROOF?'Add photo &amp; mark visited':'Mark as visited';
const proofTag=v=>v&&PROOF?(v.pf==='exif'?'<span class="badge pf">✓ Photo, location matches</span>':v.pf==='photo'?'<span class="badge pf">✓ Photo proof</span>':v.pf==='gps'||v.src==='gps'?'<span class="badge pf">✓ Tracked by GPS</span>':'<span class="badge">No photo proof</span>'):'';
function setMode(m){mode=m;$('hint').classList.toggle('show',m)}

new MutationObserver(()=>document.body.classList.toggle('shopen',$('ov').classList.contains('open'))).observe($('ov'),{attributes:true,attributeFilter:['class']});   // on a wide screen the map makes room for the side panel instead of hiding behind it
let ovT=0;
const openS=h=>{clearTimeout(ovT);$('ov').classList.remove('closing');$('sheet').innerHTML='<i class="grab"></i>'+h;$('ov').classList.add('open');navOpen('sheet',()=>closeS(true))};
const closeS=fp=>{const o=$('ov');if(!o.classList.contains('open')||o.classList.contains('closing'))return;navClose('sheet',fp===true);
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){o.classList.remove('open');return}
  o.classList.add('closing');ovT=setTimeout(()=>o.classList.remove('open','closing'),240)};
// phones: pull the sheet down by its handle to close it
{const sh=$('sheet');let y0=0,dy=0,on=false,pid=0;
 sh.addEventListener('pointerdown',e=>{if(!e.target.closest('.grab'))return;on=true;y0=e.clientY;dy=0;pid=e.pointerId;sh.style.transition='none'});
 addEventListener('pointermove',e=>{if(!on||e.pointerId!==pid)return;dy=Math.max(0,e.clientY-y0);sh.style.transform='translateY('+dy+'px)'});
 const end=e=>{if(!on||e.pointerId!==pid)return;on=false;sh.style.transition='';sh.style.transform='';if(dy>80)closeS();dy=0};
 addEventListener('pointerup',end);addEventListener('pointercancel',end)}
$('ov').addEventListener('click',e=>{if(e.target.id==='ov'||e.target.closest('[data-close]'))closeS()});
// tourist places (from the collections) that are in this village or ward
let PBU=null;
function placesOf(u){
  if(!PBU){PBU={};for(const p of UNIQ)for(const id of new Set([p.it.w,p.it.v]))if(id)(PBU[id]??=[]).push(p)}
  return PBU[u.id]||[];
}
const placeCard=p=>`<div class="place"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px"><div><small>Tourist place · ${esc(p.col)}</small><h4>${esc(exName(p.it))}</h4></div>${starBtn(p.k,p.it)}</div>${p.it.d?`<p>${esc(p.it.d)}</p>`:''}${p.it.s?`<p class="best"><b>Best time</b> ${esc(p.it.s)}</p>`:''}<a class="btn vi" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=${p.it.ll[1]},${p.it.ll[0]}">Directions in Google Maps</a><button class="btn ghost" data-addcol="${p.k}:${p.j}" style="margin-top:8px;width:100%">Add to collection</button></div>`;
function open(u){
  if(!u)return;if(u.id&&u.id[0]==='k')return info(u,'kw');sel=u;paint();const v=V[u.id],fm=x=>x.toFixed(5),par=isW(u)&&byId[u.pt];
  const tk=isV(u)&&byId[u.tk];
  const dk=n=>{const d=D.find(x=>x.n===n)||SXD.find(x=>x.n===n);return d?nm(d):n};
  const where=isV(u)?`Village · ${tk?esc(nm(tk))+' taluk, '+esc(dk(tk.dt))+' district':''}`:isW(u)?`Bengaluru ward${u.co?' · '+esc(u.co)+' City Corporation':''} · ${par?esc(nm(par))+' taluk':'Bengaluru'}`:`Taluk · ${esc(dk(u.dt))} district`;
  const tkId=isV(u)?u.tk:!isW(u)?u.id:null,tkU=tkId&&byId[tkId],vis=tkId?vInTaluk(tkId):0;
  const inside=!isW(u)&&!isV(u)?Wd.filter(w=>w.pt===u.id):[];
  const nIn=inside.filter(w=>V[w.id]).length;
  const plc=placesOf(u).map(placeCard).join('');
  const isT=!isV(u)&&!isW(u),tp=isT&&TPROF&&TPROF[u.n+'|'+u.dt];if(isT&&!TPROF)loadT().then(()=>{if(sel===u)open(u)});
  const sib=isT?(isX(u.id)?SXT:T).filter(x=>x.dt===u.dt).sort((a,b)=>b.a-a.a):[],dA=sib.reduce((a,x)=>a+x.a,0);
  const ar=u.a<100?u.a.toFixed(2):Math.round(u.a).toLocaleString();
  const hl=isT?[['Area',ar+' km²'],['Villages',(u.nv||0).toLocaleString()],['by size',(sib.indexOf(u)+1)+' of '+sib.length]]:isV(u)?[['Area',ar+' km²'],...(u.pop!=null?[['Population',(+u.pop).toLocaleString()]]:[]),['Taluk',tk?esc(nm(tk)):'—']]:[['Area',ar+' km²'],['Taluk',par?esc(nm(par)):'Bengaluru']];
  openS(`<button class="xb" data-close aria-label="Close">✕</button>${isT?`<div class="hero">${scene(tscene(u))}</div>`:''}<h3>${esc(nm(u))}</h3>${alt(u)?`<div class="altn">${esc(alt(u))}</div>`:''}<div class="muted">${where}</div>${tp&&tp[1]?`<p class="tnote">${esc(tp[1])}</p>`:''}<span class="badge ${v?'v':''}">${v?'Visited '+new Date(v.t).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'}):nIn?`${nIn} ward${nIn>1?'s':''} inside visited`:'Not visited yet'}</span> ${proofTag(v)}${v?journalBox(u):''}${plc}
  <div class="row act"><button class="btn ${v?'ghost':'vi'}" data-a="tog">${v?'Remove from visited':markLbl()}</button><button class="btn ghost" data-a="zoom">Zoom to area</button></div>
  <div class="fl">${hl.map(([k,t])=>`<b>${t}</b> ${k.toLowerCase()}`).join(' · ')}</div>
  ${tkU&&tkU.nv?`<div class="pg"><span><b>${vis}</b> of ${tkU.nv} villages explored</span><div class="pb"><i style="width:${Math.min(100,vis/tkU.nv*100)}%"></i></div></div>`:''}
  ${plc}
  <div class="lnks"><button data-a="near">Nearby unexplored</button>${isT?`<button data-dinfo2="${esc(u.dt)}">About ${esc(nm(D.find(x=>x.n===u.dt)))} district</button>`:''}</div><div id="nOut"></div>
  <details class="more"><summary>More details</summary>${!isV(u)&&!isW(u)?`<p class="muted">Zoom in to mark its villages one by one${inside.length?`, or its ${inside.length} Bengaluru wards`:''}.</p>`:''}
  <div class="kv"><div>Boundary length<b>${u.p.toFixed(1)} km</b></div><div>Boundary points<b>${u.v.toLocaleString()}</b></div><div>Centre point<b>${fm(u.c[1])}, ${fm(u.c[0])}</b></div>
  <div>North-west corner<b>${fm(u.b[3])}, ${fm(u.b[0])}</b></div><div>South-east corner<b>${fm(u.b[1])}, ${fm(u.b[2])}</b></div>${isT?`<div>Share of district area<b>${dA?(u.a/dA*100).toFixed(1):'—'}%</b></div>`:''}${isV(u)?`<div>Gram panchayat<b>${esc(LANG==='kn'&&u.gk?u.gk:u.gp||'—')}</b></div><div>LGD village code<b>${esc(u.lgd??'—')}</b></div>${u.pop!=null?`<div>Households (2011)<b>${(+u.hh||0).toLocaleString()}</b></div>`:''}`:''}</div>
  <div class="row"><button class="btn ghost" data-a="coords">Show all boundary coordinates</button></div><div id="cOut"></div></details>`);
  if(v)journalFill(u.id);
}
async function coords(u){
  $('cOut').innerHTML='<p class="muted">Loading boundary coordinates…</p>';
  let rings,note;
  try{
    if(isV(u)){rings=u.r;note='Simplified to about 15 m accuracy. Source: LGD / Bharat Maps, 2023.'}
    else if(isW(u)){detW??=await getJSON('ward_full.json');rings=detW[u.id];note='Full precision from the Greater Bengaluru ward map (369 wards).'}
    else{detT??=await getJSON('taluk_detail.json');rings=detT[u.id].map(r=>r);note='Simplified to about 30 m accuracy to keep the app light. Source: LGD / Bharat Maps, 2023.'}
  }catch(e){$('cOut').innerHTML='<p class="muted">Could not load coordinates.</p>';return}
  const polys=isW(u)?[rings]:rings.map(r=>[r]);
  const gj=JSON.stringify({type:'Feature',properties:{name:u.n,area_km2:u.a,perimeter_km:u.p},geometry:polys.length>1?{type:'MultiPolygon',coordinates:polys}:{type:'Polygon',coordinates:polys[0]}});
  const pts=polys.flatMap(p=>p[0]);
  const lines=pts.map(([lo,la],i)=>`${String(i+1).padStart(5)}  ${la.toFixed(6)}, ${lo.toFixed(6)}`).join('\n');
  $('cOut').innerHTML=`<pre>${esc(lines)}</pre><p class="muted">${pts.length.toLocaleString()} points (lat, lon). ${note}</p><div class="row"><button class="btn vi" id="cpG">Copy as GeoJSON</button><button class="btn ghost" id="cpL">Copy list</button></div>`;
  const cp=async t=>{try{await navigator.clipboard.writeText(t);toast('Copied')}catch(err){toast('Copy blocked here')}};
  $('cpG').onclick=()=>cp(gj);$('cpL').onclick=()=>cp(lines);
}
$('sheet').addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,u=sel;
  if(a==='tog'){if(V[u.id]){if(!sureRemove(u))return;unmark(u);paint();open(u)}else needPhoto([u],()=>{paint();open(u)})}
  if(a==='zoom'){closeS();tab('mapV');fitB(u.b,isW(u)||isV(u)?2.2:1.6)}
  if(a==='coords')coords(u);
});
function coordSheet(){
  openS(`<h3>Enter coordinates</h3><p class="muted">Paste a location from Google Maps (long-press a spot, then copy the numbers), or from a photo's location info.</p>
  <label for="cIn">Latitude, longitude</label><input class="f" id="cIn" placeholder="12.2958, 76.6394" inputmode="decimal" autocomplete="off">
  <div class="row"><button class="btn ghost" data-close>Cancel</button><button class="btn vi" id="cGo">Find & mark area</button></div>`);
  setTimeout(()=>$('cIn')?.focus(),60);
  $('cGo').onclick=()=>{const m=$('cIn').value.match(/(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)/);if(!m){toast('Use the format 12.29, 76.63');return}
    let la=+m[1],lo=+m[2];if(la>lo)[la,lo]=[lo,la];closeS();fitB([lo-.03,la-.03,lo+.03,la+.03],1);visitAt(lo,la)};
}

let GI=null;
$('q').addEventListener('input',async()=>{
  const raw=$('q').value.trim(),q=raw.toLowerCase();if(!q){$('res').innerHTML='';return}
  const r=await placeSearch(raw,{min:1,lim:16,nv:10,ng:4,lgd:true,onLoad:()=>{$('res').innerHTML='<button disabled><span>Loading 30,416 villages and 6,035 panchayats…</span></button>'}});
  if($('q').value.trim().toLowerCase()!==q)return;
  const nameOf=o=>o.k==='v'||o.k==='g'?(LANG==='kn'&&o.x[5]?o.x[5]:o.x[0]):nm(o.x);
  $('res').innerHTML=r.length?r.map((o,i)=>`<button data-i="${i}"><span>${esc(nameOf(o))}</span><small>${esc(o.lab)}</small></button>`).join(''):'<button disabled><span>No place found</span></button>';
  $('res').r=r;
});
$('res').addEventListener('click',async e=>{const b=e.target.closest('[data-i]');if(!b)return;const o=$('res').r[+b.dataset.i];$('q').value='';$('res').innerHTML='';$('q').blur();placeGo(o)});
async function placeGo(o){
  if(o.k==='d'){sel=null;fitB(o.x.b,1.15);paint();toast(nm(o.x)+' district: tap a taluk to mark it')}
  else if(o.k==='v'){const[,t,lo,la,i]=o.x;fitB([lo-.04,la-.04,lo+.04,la+.04],1);try{await loadTile(t);const u=byId[i];if(u){fitB(u.b,2.2);open(u)}}catch(err){toast('Could not load that village')}}
  else if(o.k==='g'){const[n,t,lo,la,,k]=o.x;fitB([lo-.05,la-.05,lo+.05,la+.05],1);loadTile(t).catch(()=>{});toast((LANG==='kn'&&k?k:n)+' gram panchayat (dashed green line)')}
  else{fitB(o.x.b,isW(o.x)?2.2:1.6);open(o.x)}}
$('list').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)goVisit(b.dataset.id)});
async function goVisit(id){tab('mapV');
  if(id[0]==='k'){const v=V[id];if(v.b)fitB(v.b,2.2);try{await loadTile(v.tk);if(byId[id])open(byId[id])}catch(err){toast('Could not load that place')}return}
  if(id[0]==='v'){fitB(V[id].b,2.2);try{await loadTile(V[id].tk);open(byId[id])}catch(err){toast('Could not load that village')}return}
  const u=byId[id];fitB(u.b,isW(u)?2.2:1.6);open(u)}

let PREVTAB='mapV';
let LASTNB='';
function tab(id){const pv=LASTNB;navTab(id);if(id!=='setV')PREVTAB=id;if(id==='homeV'){try{homeDraw()}catch(e){}}if(id==='foodV'){try{fdDraw()}catch(e){}}let nb=id;document.body.dataset.tab=id;try{if(id==='exV'&&XT==='game')nb='badgeV'}catch(e){}   // the puzzle panel belongs to the Rewards tab
  if(pv!==nb)document.body.dataset.dir=navDir(pv,nb);LASTNB=nb;
  document.querySelectorAll('.view').forEach(v=>v.classList.toggle('on',v.id===id));document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.tab===nb));document.body.dataset.tab=nb}
document.querySelector('nav').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b){try{navigator.vibrate&&navigator.vibrate(6)}catch(x){}
    const cv=document.querySelector('.view.on');if(b.classList.contains('on')&&cv&&cv.id!=='mapV'&&b.dataset.tab!=='game'){cv.scrollTo({top:0,behavior:'smooth'});return}
    if(b.dataset.tab==='game'){exShow('game');tab('exV');$('exV').scrollTop=0;return}
    if(b.dataset.tab==='exV'&&XT==='game')exShow('for');tab(b.dataset.tab);if(b.dataset.tab==='exV')exShow();if(b.dataset.tab==='listV')vShow()}});
// ----- app-like movement: slide direction follows the order of the bottom bar, and you can swipe between tabs -----
const ORD=['homeV','exV','mapV','listV','badgeV'];
function navDir(a,b){const i=ORD.indexOf(a),j=ORD.indexOf(b);if(i>-1&&j>-1)return j>=i?'f':'b';if(a==='setV'||a==='foodV')return 'b';return 'f'}
(function(){let x0=0,y0=0,t0=0,ok=false;const main=document.querySelector('main');
  const blocked=t=>{if(!t||!t.closest)return true;if(t.closest('input,textarea,select,.gal,.seg,.tw,table,.ppseg,[contenteditable],#ov,#kx,#pp,#gm,#gd,.lyr,.res,#selBar'))return true;
    for(let n=t;n&&n!==main;n=n.parentElement){if(n.scrollWidth>n.clientWidth+4){const o=getComputedStyle(n).overflowX;if(o==='auto'||o==='scroll')return true}}return false};
  main.addEventListener('touchstart',e=>{ok=false;if(e.touches.length!==1)return;const v=document.querySelector('.view.on');if(!v||v.id==='mapV')return;if($('ov').classList.contains('open')||blocked(e.target))return;ok=true;x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=Date.now()},{passive:true});
  main.addEventListener('touchend',e=>{if(!ok)return;ok=false;const c=e.changedTouches[0],dx=c.clientX-x0,dy=c.clientY-y0;if(Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*2||Date.now()-t0>650)return;
    const cur=document.querySelector('nav button.on'),i=ORD.indexOf(cur&&cur.dataset.tab),j=i+(dx<0?1:-1);if(i<0||j<0||j>=ORD.length)return;const b=document.querySelector('nav [data-tab="'+ORD[j]+'"]');if(b)b.click()},{passive:true});
})();
// ----- the phone's back button steps back one screen at a time instead of leaving the app -----
const NAV=[];let NAVN=0,NAVB=0,NAVQ=[],NAVPOP=false,CURTAB='';
const navAfter=fn=>{if(NAVB>0)NAVQ.push(fn);else fn()};
function navOpen(name,close){if(NAV.some(n=>n.name===name))return;const id=++NAVN;NAV.push({id,name,close});navAfter(()=>{try{history.pushState({o:id},'')}catch(e){}})}
function navClose(name,fromPop){const i=NAV.findIndex(n=>n.name===name);if(i<0)return;const top=i===NAV.length-1;NAV.splice(i,1);if(top&&!fromPop){NAVB++;try{history.back()}catch(e){NAVB--}}}
function navTab(id){if(NAVPOP||id===CURTAB)return;const first=!CURTAB;CURTAB=id;if(NAV.length)return;if(first){try{history.replaceState({t:id},'')}catch(e){}return}navAfter(()=>{try{history.pushState({t:id},'')}catch(e){}})}
addEventListener('popstate',e=>{
  if(NAVB>0){NAVB--;if(NAVB===0){const q=NAVQ;NAVQ=[];q.forEach(fn=>fn())}return}
  const st=e.state||{};
  if(NAV.length&&NAV[NAV.length-1].id>(st.o||0)){const t=NAV.pop();try{t.close(true)}catch(x){}return}   // a sheet or tool is open on top: close it
  if(st.o&&!NAV.some(n=>n.id===st.o)){try{history.back()}catch(x){}return}   // a step for something already closed: skip it
  if(!st.o&&st.t&&st.t!==CURTAB){NAVPOP=true;try{CURTAB=st.t;const b=document.querySelector('nav [data-tab="'+st.t+'"]');if(b)b.click();else tab(st.t)}finally{NAVPOP=false}}});
// home-screen shortcuts (?tab=game / ?tab=listV) open that tab once the app has loaded
const QTAB=new URLSearchParams(location.search).get('tab');if(QTAB)addEventListener('load',()=>setTimeout(()=>{const b=document.querySelector('nav [data-tab="'+QTAB+'"]');if(b)b.click()},900));
function toast(m){const t=$('toast');t.textContent=m;t.classList.remove('show');void t.offsetWidth;t.classList.add('show');clearTimeout(tTimer);tTimer=setTimeout(()=>t.classList.remove('show'),3000)}
$('zin').onclick=()=>zoom(1/1.5,undefined,undefined,1);$('zout').onclick=()=>zoom(1.5,undefined,undefined,1);$('zall').onclick=fitAll;$('zblr').onclick=fitBLR;
$('tapBtn').onclick=()=>setMode(true);$('hintX').onclick=()=>setMode(false);$('coordBtn').onclick=()=>{setMode(false);coordSheet()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeS();setMode(false)}
  // keyboard on wide screens: / search, + and - zoom, arrows move the map, 1-4 switch tabs
  if(e.ctrlKey||e.metaKey||e.altKey||innerWidth<960||/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||'')||$('ov').classList.contains('open')||!$('gm').hidden)return;
  const k=e.key,mapOn=$('mapV')&&$('mapV').classList.contains('on');
  if(k>='1'&&k<='5'){const b=document.querySelectorAll('nav button')[+k-1];if(b){b.click();e.preventDefault()}return}
  if(k==='/'){e.preventDefault();tab('mapV');$('q').focus();return}
  if(!mapOn)return;
  if(k==='+'||k==='='){document.querySelector('[aria-label="Zoom in"]')?.click();e.preventDefault()}
  else if(k==='-'||k==='_'){document.querySelector('[aria-label="Zoom out"]')?.click();e.preventDefault()}
  else if(k.startsWith('Arrow')){const d=view.w*.15;if(k==='ArrowLeft')view.x-=d;if(k==='ArrowRight')view.x+=d;if(k==='ArrowUp')view.y-=d;if(k==='ArrowDown')view.y+=d;setVB();labelsSoon();e.preventDefault()}});
// ---------- badges & collections ----------
const COLS={"temples":{"title":"Temples & pilgrimage","items":[{"n":"Achyutaraya Temple","w":null,"t":"t5498","v":"v604732","ll":[76.47009,15.33196],"vn":"Nimbapura","k":"","vk":"ನಿಂಬಾಪುರ","d":"","s":"","m":""},{"n":"Akkana Basadi","w":null,"t":"t5560","v":"v617382","ll":[76.4884,12.86555],"vn":"Jinnathapura","k":"","vk":"ಜಿನ್ನಾಥಪುರ","d":"","s":"","m":""},{"n":"Ambalpady Janardhana Mahakali Temple","w":null,"t":"t5523","v":"v608861","ll":[74.72625,13.34112],"vn":"Ambalpady (OG)","k":"","vk":"ಅಂಬಲ್ಪಾಡಿ (ಹೊರವಲಯ)","d":"","s":"","m":""},{"n":"Anantheshwara Temple","w":null,"t":"t5523","v":"v803141","ll":[74.75186,13.34078],"vn":"Udupi (CMC + OG)","k":"","vk":"ಉಡುಪಿ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Anegudde Vinayaka Temple","w":null,"t":"t5522","v":"v608734","ll":[74.70099,13.57122],"vn":"Kumbashi","k":"","vk":"ಕುಂಬಾಶಿ","d":"","s":"","m":""},{"n":"Anjanadri Hill Hanuman Temple","w":null,"t":"t5466","v":"v601639","ll":[76.49274,15.34779],"vn":"Anegundi","k":"","vk":"ಆನೆಗುಂಡಿ","d":"","s":"","m":""},{"n":"Annigeri Amruteshwara Temple","w":null,"t":"t7080","v":"v803086","ll":[75.425,15.426],"vn":"Annigeri (TMC)","k":"ಅಣ್ಣಿಗೇರಿ","vk":"ಅಣ್ಣಿಗೇರಿ (ಪುರಸಭೆ)","d":"Chalukya Amruteshwara Temple of 1050.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Arasikere Ishwara Temple","w":null,"t":"t5555","v":"v803173","ll":[76.257,13.314],"vn":"Arsikere (TMC + OG)","k":"ಅರಸೀಕೆರೆ","vk":"ಅರ್ಸಿಕೆರೆ (ಪುರಸಭೆ)","d":"12th-century Hoysala temple with a star-shaped plan.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Avani Rama Temple","w":null,"t":"t5594","v":"v622935","ll":[78.3,13.1],"vn":"Avani","k":"ಅವನಿ","vk":"ಅವನಿ","d":"Ancient Shiva temples at Avani, associated with the Ramayana.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Badami caves","w":null,"t":"t5446","v":"v803046","ll":[75.6768,15.9149],"vn":"Badami (TMC)","k":"ಬದಾಮಿ ಗುಹೆಗಳು","vk":"ಬದಾಮಿ (ಪುರಸಭೆ)","d":"Rock-cut cave temples of the 6th-century Chalukyas, set in red sandstone cliffs above Agastya lake.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Badavilinga Temple","w":null,"t":"t5498","v":"v604729","ll":[76.45905,15.32932],"vn":"Kaddirampura","k":"","vk":"ಕದ್ದಿರಾಂಪುರ","d":"","s":"","m":""},{"n":"Banashankari Amma Temple","w":null,"t":"t5446","v":"v598748","ll":[75.677,15.95929],"vn":"Adagal","k":"","vk":"ಅಡಗಲ್","d":"","s":"","m":""},{"n":"Banashankari Temple","w":"w4004","t":"t5543","v":"v938461","ll":[77.57306,12.91603],"vn":"Jaraganahalli","k":"","vk":"ಜರಗನಹಳ್ಳಿ","d":"","s":"","m":""},{"n":"Banashankari Temple, Cholachagudda","w":null,"t":"t5446","v":"v598756","ll":[75.675,15.906],"vn":"Cholachagudda","k":"ಬನಶಂಕರಿ ದೇವಸ್ಥಾನ","vk":"ಚೊಲಚಗುಡ್ಡ","d":"Temple of the goddess Banashankari near Badami, with a large temple tank.","s":"Year-round; Oct–Feb is more comfortable.","m":"111111111111"},{"n":"Banavasi","w":null,"t":"t5483","v":"v603318","ll":[75.012,14.539],"vn":"Banavasi","k":"ಬನವಾಸಿ","vk":"ಬನವಾಸಿ","d":"Ancient Kadamba capital with the Madhukeshwara temple on the Varada river.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Banavasi Madhukeshwara Temple","w":null,"t":"t5483","v":"v603318","ll":[75.0122,14.53925],"vn":"Banavasi","k":"","vk":"ಬನವಾಸಿ","d":"","s":"","m":""},{"n":"Bappanadu Durgaparameshwari Temple","w":null,"t":"t7198","v":"v617433","ll":[74.80527,13.06896],"vn":"Bellairu","k":"","vk":"ಬೆಳ್ಳೈರು","d":"","s":"","m":""},{"n":"Barkur Mahalingeshwara Temple","w":null,"t":"t7068","v":"v608777","ll":[74.74537,13.46457],"vn":"Kachur","k":"","vk":"ಕಚೂರ್","d":"","s":"","m":""},{"n":"Basaveshwara Temple","w":null,"t":"t5454","v":"v803057","ll":[76.9515,17.88121],"vn":"Basavakalyan (CMC)","k":"","vk":"ಬಸವಕಲ್ಯಾಣ್ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Basaveshwara Temple","w":null,"t":"t5449","v":"v803051","ll":[75.71784,16.82861],"vn":"Bijapur (CMC)","k":"","vk":"ವಿಜಯಪುರ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Bhagandeshwara Temple","w":null,"t":"t5566","v":"v617797","ll":[75.53189,12.38512],"vn":"Bhagamandala","k":"","vk":"ಭಾಗಮಂಡಲ","d":"","s":"","m":""},{"n":"Bhoga Narasimha Temple","w":null,"t":"t5537","v":"v611374","ll":[77.20718,13.37339],"vn":"Devarayanadurga","k":"","vk":"ದೇವರಾಯನದುರ್ಗ","d":"","s":"","m":""},{"n":"Bhutanatha Temple","w":null,"t":"t5446","v":"v803046","ll":[75.68775,15.92082],"vn":"Badami (TMC)","k":"","vk":"ಬದಾಮಿ (ಪುರಸಭೆ)","d":"","s":"","m":""},{"n":"Biligiri Ranganatha Swamy Temple","w":null,"t":"t5578","v":"v619798","ll":[77.1387,11.99987],"vn":"Biligiriranganabetta","k":"","vk":"ಬಿಳಿಗಿರಿರಂಗನಬೆಟ್ಟ","d":"","s":"","m":""},{"n":"Brahma Jinalaya","w":null,"t":"t5470","v":"v602019","ll":[75.73207,15.39744],"vn":"Lakkundi","k":"","vk":"ಲಕ್ಕುಂಡಿ","d":"","s":"","m":""},{"n":"Bucheshwara Temple","w":null,"t":"t5556","v":"v615950","ll":[76.17671,13.05312],"vn":"Koravangala","k":"","vk":"ಕೊರವಂಗಳ","d":"","s":"","m":""},{"n":"Bull Temple","w":"w1042","t":"t5542","v":"v803162","ll":[77.56761,12.95283],"vn":"BBMP (M Corp. + OG)","k":"","vk":"ಬಿಬಿಎಂಪಿ","d":"","s":"","m":""},{"n":"Bull Temple, Basavanagudi","w":"w5103","t":"t5542","v":"v939473","ll":[77.5682,12.9426],"vn":"Sunkenahalli","k":"ಬುಲ್ ದೇವಸ್ಥಾನ, ಬಸವನಗುಡಿ","vk":"ಸುಂಕೇನಹಳ್ಳಿ","d":"Dodda Basavana Gudi, home of a huge monolithic Nandi bull from the 16th century.","s":"Year-round; Oct–Feb is coolest.","m":"111111111111"},{"n":"Chamarajeshwara Temple","w":null,"t":"t5577","v":"v803201","ll":[76.93784,11.9269],"vn":"Chamarajanagar (CMC)","k":"","vk":"ಚಾಮರಾಜನಗರ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Chamarajeshwara Temple, Chamarajanagara","w":null,"t":"t5577","v":"v803201","ll":[76.94,11.926],"vn":"Chamarajanagar (CMC)","k":"ಚಾಮರಾಜೇಶ್ವರ ದೇವಸ್ಥಾನ","vk":"ಚಾಮರಾಜನಗರ (ನಗರಸಭೆ)","d":"Dravidian-style temple of the Wadiyar period in Chamarajanagara.","s":"Year-round; Oct–Feb is more comfortable.","m":"111111111111"},{"n":"Chamundeshwari Temple","w":null,"t":"t5574","v":"v803197","ll":[76.69125,12.12296],"vn":"Nanjangud (TMC)","k":"","vk":"ನಂಜನಗುಡ್ (ಪುರಸಭೆ)","d":"","s":"","m":""},{"n":"Chamundi Hills","w":null,"t":"t5572","v":"v618837","ll":[76.6716,12.2724],"vn":"Chamundibetta (OG)","k":"ಚಾಮುಂಡಿ ಬೆಟ್ಟ","vk":"ಚಾಮುಂಡಿಬೆಟ್ಟ (ಹೊರವಲಯ)","d":"Hilltop Chamundeshwari temple above Mysuru, with a giant Nandi bull on the way up.","s":"Oct–Feb. Dasara (Sep–Oct) and Ashada Fridays (July) are busy.","m":"110000000111"},{"n":"Chandralamba Temple","w":null,"t":"t5585","v":"v620708","ll":[76.91958,16.83111],"vn":"Sonthi","k":"","vk":"ಸೊಂಥಿ","d":"","s":"","m":""},{"n":"Chandramouleshwara Temple","w":null,"t":"t5523","v":"v608860","ll":[74.74732,13.34192],"vn":"Moodanidambur (OG)","k":"","vk":"ಮೂಡನಿದಂಬೂರ್ (ಹೊರವಲಯ)","d":"","s":"","m":""},{"n":"Channapatna Varadaraja Temple","w":null,"t":"t5607","v":"v938842","ll":[77.20396,12.65714],"vn":"Shukravarapete","k":"","vk":"ಶುಕ್ರವಾರಪೇಟೆ","d":"","s":"","m":""},{"n":"Cheluvanarayana Swamy Temple","w":null,"t":"t5548","v":"v614053","ll":[76.64853,12.66744],"vn":"Melukote","k":"","vk":"ಮೇಲುಕೋಟೆ","d":"","s":"","m":""},{"n":"Chennakeshava Temple","w":null,"t":"t5555","v":"v615688","ll":[76.22375,13.24688],"vn":"Harnahalli","k":"","vk":"ಹರ್ನಹಳ್ಳಿ","d":"","s":"","m":""},{"n":"Dattatreya Temple","w":null,"t":"t5581","v":"v620162","ll":[76.53466,17.17885],"vn":"D.Ghangapur","k":"","vk":"","d":"","s":"","m":""},{"n":"Devanahalli Venugopalaswamy Temple","w":null,"t":"t5603","v":"v803235","ll":[77.70915,13.24356],"vn":"Devanahalli (TMC)","k":"","vk":"ದೇವನಹಳ್ಳಿ (ಪುರಸಭೆ)","d":"","s":"","m":""},{"n":"Dharmaraya Swamy Temple","w":"w1033","t":"t5542","v":"v803162","ll":[77.58328,12.96547],"vn":"BBMP (M Corp. + OG)","k":"","vk":"ಬಿಬಿಎಂಪಿ","d":"","s":"","m":""},{"n":"Dharmasthala","w":null,"t":"t5563","v":"v617674","ll":[75.381,12.9516],"vn":"Dharmasthala","k":"ಧರ್ಮಸ್ಥಳ","vk":"ಧರ್ಮಸ್ಥಳ","d":"Pilgrimage town with the Manjunatha Temple, known for free meals for all visitors.","s":"Oct–Feb. Laksha Deepotsava is in Nov–Dec.","m":"110000000111"},{"n":"Dharmasthala Manjunatha Temple","w":null,"t":"t5563","v":"v617674","ll":[75.38065,12.95038],"vn":"Dharmasthala","k":"","vk":"ಧರ್ಮಸ್ಥಳ","d":"","s":"","m":""},{"n":"Dodda Ganapathi Temple","w":"w1042","t":"t5542","v":"v803162","ll":[77.57439,12.94307],"vn":"BBMP (M Corp. + OG)","k":"","vk":"ಬಿಬಿಎಂಪಿ","d":"","s":"","m":""},{"n":"Durga Temple","w":null,"t":"t5448","v":"v598884","ll":[75.882,16.02059],"vn":"Aiahole","k":"","vk":"ಐಯಾಹೊಳೆ","d":"","s":"","m":""},{"n":"Durgamma Temple","w":null,"t":"t5500","v":"v803114","ll":[76.92985,15.15185],"vn":"Bellary (M Corp.)","k":"","vk":"ಬಳ್ಳಾರಿ (ಮಹಾನಗರ ಪಾಲಿಕೆ)","d":"","s":"","m":""},{"n":"Ekanatheshwari Temple","w":null,"t":"t5505","v":"v803120","ll":[76.39522,14.21608],"vn":"Chitradurga (CMC +","k":"","vk":"","d":"","s":"","m":""},{"n":"Galaganatha Temple","w":null,"t":"t5492","v":"v604264","ll":[75.43,14.8],"vn":"Galaganath","k":"ಗಳಗನಾಥ","vk":"ಗಳಗನಾಥ್","d":"Chalukya-style temple on the bank of the Tungabhadra.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Gavi Gangadhareshwara Cave Temple","w":"w5101","t":"t5542","v":"v939436","ll":[77.563,12.948],"vn":"Gavipura","k":"ಗವಿ ಗಂಗಾಧರೇಶ್ವರ ದೇವಸ್ಥಾನ","vk":"ಗವಿಪುರ","d":"Cave temple in Bengaluru where the sun lines up with the deity on Makara Sankranti.","s":"Makara Sankranti (mid-January), when sunlight enters the shrine.","m":"111111111111"},{"n":"Gavi Siddeshwara Temple","w":null,"t":"t5467","v":"v803073","ll":[76.15474,15.34841],"vn":"Koppal (CMC)","k":"","vk":"ಕೊಪ್ಪಲ್ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Ghati Subramanya Temple","w":null,"t":"t5602","v":"v625024","ll":[77.52814,13.40854],"vn":"Kelaginanaikaradahalli","k":"","vk":"ಕೆಳಗಿನನಾಯ್ಕರದಹಳ್ಳಿ","d":"","s":"","m":""},{"n":"Gokarna","w":null,"t":"t5485","v":"v603419","ll":[74.3188,14.5479],"vn":"Gokarn","k":"ಗೋಕರ್ಣ","vk":"ಗೋಕರ್ನ್","d":"Temple town and pilgrimage site with quiet beaches such as Om, Kudle and Paradise.","s":"Oct–Mar for the beaches. Shivaratri (Feb–Mar) draws crowds.","m":"111000000111"},{"n":"Gokarna Mahabaleshwar Temple","w":null,"t":"t5485","v":"v603419","ll":[74.32424,14.5451],"vn":"Gokarn","k":"","vk":"ಗೋಕರ್ನ್","d":"","s":"","m":""},{"n":"Goravanahalli Mahalakshmi Temple","w":null,"t":"t5536","v":"v611075","ll":[77.23589,13.52154],"vn":"Koratagere (Rural)","k":"","vk":"ಕೊರಟಗೆರೆ (ಗ್ರಾಮಾಂತರ)","d":"","s":"","m":""},{"n":"Halasuru Someshwara Temple","w":"w1008","t":"t5542","v":"v939408","ll":[77.62467,12.97788],"vn":"Alasuru","k":"","vk":"ಅಲಸೂರು","d":"","s":"","m":""},{"n":"Harihareshwara Temple, Harihar","w":null,"t":"t5509","v":"v606263","ll":[75.805,14.515],"vn":"Harihar (Rural)","k":"ಹರಿಹರೇಶ್ವರ ದೇವಸ್ಥಾನ","vk":"ಹರಿಹರ್ (ಗ್ರಾಮಾಂತರ)","d":"Hoysala-era temple on the Tungabhadra, dedicated to the combined Hari-Hara deity.","s":"Year-round; Oct–Feb is more comfortable.","m":"111111111111"},{"n":"Hasanamba Temple","w":null,"t":"t5556","v":"v803174","ll":[76.09442,13.00272],"vn":"Hassan (CMC + OG)","k":"","vk":"ಹಸ್ಸನ್ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Hattiangadi Siddhivinayaka Temple","w":null,"t":"t5522","v":"v608692","ll":[74.7266,13.65092],"vn":"Hattiangadi","k":"","vk":"ಹಟ್ಟಿಯಂಗಡಿ","d":"","s":"","m":""},{"n":"Hazara Rama Temple","w":null,"t":"t5498","v":"v929107","ll":[76.46887,15.3178],"vn":"Kamalapura","k":"","vk":"ಕಮಲಾಪುರ","d":"","s":"","m":""},{"n":"Hemakuta Hill Temples","w":null,"t":"t5498","v":"v604731","ll":[76.45935,15.33293],"vn":"Hampi","k":"","vk":"ಹಂಪಿ","d":"","s":"","m":""},{"n":"Himavad Gopalaswamy Temple","w":null,"t":"t5576","v":"v619556","ll":[76.58038,11.72059],"vn":"Berambadi State Forest","k":"","vk":"ಬೇರಂಬಾಡಿ ರಾಜ್ಯ ಅರಣ್ಯ","d":"","s":"","m":""},{"n":"Horanadu","w":null,"t":"t7194","v":"v609894","ll":[75.3311,13.2558],"vn":"Hornadu","k":"ಹೊರನಾಡು","vk":"ಹೊರ್ನಾಡು","d":"Annapoorneshwari Temple in the Western Ghats, known for free meals for pilgrims.","s":"Year-round; Oct–Feb is more comfortable.","m":"111111111111"},{"n":"Horanadu Annapoorneshwari Temple","w":null,"t":"t7194","v":"v609894","ll":[75.34441,13.27597],"vn":"Hornadu","k":"","vk":"ಹೊರ್ನಾಡು","d":"","s":"","m":""},{"n":"Hoysaleswara Temple","w":null,"t":"t5554","v":"v615273","ll":[75.99426,13.21245],"vn":"Halebeedu","k":"","vk":"ಹಳೆಬೀಡು","d":"","s":"","m":""},{"n":"Humcha Jain Math","w":null,"t":"t5518","v":"v607997","ll":[75.22,13.85],"vn":"Humcha","k":"ಹುಂಚ","vk":"ಹುಮ್ಚ","d":"Jain math with the Padmavati temple and the Panchakuta Basadi.","s":"Year-round; Oct–Feb is more comfortable.","m":"111111111111"},{"n":"Igguthappa Temple","w":null,"t":"t5566","v":"v617845","ll":[75.62756,12.28988],"vn":"Nelji","k":"","vk":"ನೆಲ್ಜಿ","d":"","s":"","m":""},{"n":"Ishvara Temple","w":null,"t":"t5555","v":"v803173","ll":[76.26002,13.31826],"vn":"Arsikere (TMC + OG)","k":"","vk":"ಅರ್ಸಿಕೆರೆ (ಪುರಸಭೆ)","d":"","s":"","m":""},{"n":"ISKCON Temple","w":"w5043","t":"t5542","v":"v939448","ll":[77.55165,13.01168],"vn":"Yeshawanthapura","k":"","vk":"ಯಶವಂತಪುರ","d":"","s":"","m":""},{"n":"ISKCON Temple, Bengaluru","w":"w5043","t":"t5542","v":"v939453","ll":[77.5511,13.0098],"vn":"Kethamaranahalli","k":"ಇಸ್ಕಾನ್ ದೇವಾಲಯ","vk":"ಕೇತಮಾರನಹಳ್ಳಿ","d":"Large Krishna temple on Hare Krishna Hill in Rajajinagar.","s":"Year-round; Oct–Feb is pleasant.","m":"111111111111"},{"n":"Itagi Mahadeva Temple","w":null,"t":"t7093","v":"v601354","ll":[76.03,15.4033],"vn":"Itagi","k":"ಇಟಗಿ","vk":"ಇಟಗಿ","d":"Mahadeva Temple of 1112, called the 'emperor of temples' for its detailed carving.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Kabbalamma Temple","w":null,"t":"t5608","v":"v626504","ll":[77.29498,12.49804],"vn":"Kabbal","k":"","vk":"ಕಬ್ಬಲ್","d":"","s":"","m":""},{"n":"Kadalekalu Ganesha","w":null,"t":"t5498","v":"v604731","ll":[76.46116,15.33285],"vn":"Hampi","k":"","vk":"ಹಂಪಿ","d":"","s":"","m":""},{"n":"Kadiyali Mahishamardini Temple","w":null,"t":"t5523","v":"v608860","ll":[74.74732,13.34192],"vn":"Moodanidambur (OG)","k":"","vk":"ಮೂಡನಿದಂಬೂರ್ (ಹೊರವಲಯ)","d":"","s":"","m":""},{"n":"Kadri Manjunath Temple, Mangaluru","w":null,"t":"t5561","v":"v938767","ll":[74.85,12.887],"vn":"87 Kadri B","k":"ಕದ್ರಿ ಮಂಜುನಾಥ ದೇವಸ್ಥಾನ","vk":"87 ಕದ್ರಿ ಬ್","d":"Ancient Shaiva temple in Mangaluru, known for its bronze Lokeshwara statue.","s":"Year-round; Oct–Feb is more comfortable.","m":"111111111111"},{"n":"Kadri Manjunatha Temple","w":null,"t":"t5561","v":"v803181","ll":[74.8556,12.88589],"vn":"Mangalore (M Corp.)","k":"","vk":"ಮಂಗಳೂರು (ಮಹಾನಗರ ಪಾಲಿಕೆ)","d":"","s":"","m":""},{"n":"Kadu Malleshwara Temple","w":"w5052","t":"t5542","v":"v939464","ll":[77.57145,13.00497],"vn":"K.G.Ranganathapura","k":"","vk":"","d":"","s":"","m":""},{"n":"Kaidala Chennakeshava Temple","w":null,"t":"t5537","v":"v611555","ll":[77.1,13.3],"vn":"Kaidala","k":"ಕೈದಾಳ","vk":"ಕೈದಳ","d":"Hoysala-era Chennakeshava temple, linked to the sculptor Jakanachari.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Kaiwara Yogi Nareyana Math","w":null,"t":"t5600","v":"v624600","ll":[77.92,13.35],"vn":"Kaiwara","k":"ಕೈವಾರ","vk":"ಕೈವಾರ","d":"Home of the saint Yogi Nareyana, with the Amara Narayana temple and a hill climb.","s":"Year-round; Oct–Feb is more comfortable.","m":"111111111111"},{"n":"Kalaseshwara Temple","w":null,"t":"t7194","v":"v609898","ll":[75.36345,13.23229],"vn":"Kalasa","k":"","vk":"ಕಲಸ","d":"","s":"","m":""},{"n":"Kamal Basadi","w":null,"t":"t5438","v":"v938220","ll":[74.50693,15.85727],"vn":"Belagavi","k":"","vk":"ಬೆಳಗಾವಿ","d":"","s":"","m":""},{"n":"Kanakagiri Lakshmi Narasimha Temple","w":null,"t":"t7091","v":"v601591","ll":[76.43098,15.55237],"vn":"Tippanhal","k":"","vk":"ತಿಪ್ಪನಹಾಲ್","d":"","s":"","m":""},{"n":"Kapileshwar Temple","w":null,"t":"t5438","v":"v938220","ll":[74.50693,15.85727],"vn":"Belagavi","k":"","vk":"ಬೆಳಗಾವಿ","d":"","s":"","m":""},{"n":"Karinjeshwara Temple","w":null,"t":"t5562","v":"v617546","ll":[75.12808,12.91407],"vn":"Kavalmudur","k":"","vk":"ಕವಲ್ಮುದುರ್","d":"","s":"","m":""},{"n":"Karkala Gommateshwara","w":null,"t":"t5524","v":"v803142","ll":[74.993,13.213],"vn":"Karkal (TMC)","k":"ಕಾರ್ಕಳ ಗೊಮ್ಮಟೇಶ್ವರ","vk":"ಕರ್ಕಲ್ (ಪುರಸಭೆ)","d":"Monolithic 42-foot Gommateshwara statue of 1432 on Gommatagiri hill.","s":"Oct–Feb. The Mahamastakabhisheka is held about every 12 years.","m":"110000000111"},{"n":"Kashivishwanatha Temple","w":null,"t":"t5446","v":"v598742","ll":[75.80748,15.94921],"vn":"Pattadakall","k":"","vk":"ಪಟ್ಟದಕಲ್ಲ್","d":"","s":"","m":""},{"n":"Kashivishwanatha Temple","w":null,"t":"t5470","v":"v602019","ll":[75.73207,15.39744],"vn":"Lakkundi","k":"","vk":"ಲಕ್ಕುಂಡಿ","d":"","s":"","m":""},{"n":"Kavala Caves shrine","w":null,"t":"t7064","v":"v803089","ll":[74.62968,15.253],"vn":"Dandeli (CMC)","k":"","vk":"ದಂಡೇಲಿ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Kedareshwara Temple","w":null,"t":"t5554","v":"v615259","ll":[75.9313,13.20164],"vn":"Kallahalli","k":"","vk":"ಕಲ್ಲಹಳ್ಳಿ","d":"","s":"","m":""},{"n":"Kigga Rishya Shringeshwara Temple","w":null,"t":"t5525","v":"v608921","ll":[75.18689,13.418],"vn":"Rushyashringapura (Markal)","k":"","vk":"ಋಷ್ಯಶೃಂಗಪುರ","d":"","s":"","m":""},{"n":"Kittur Basaveshwara Temple","w":null,"t":"t7043","v":"v598110","ll":[74.78608,15.59488],"vn":"Kittur","k":"","vk":"ಕಿತ್ತೂರ್","d":"","s":"","m":""},{"n":"Kodandarama Temple","w":null,"t":"t5498","v":"v604731","ll":[76.4685,15.33598],"vn":"Hampi","k":"","vk":"ಹಂಪಿ","d":"","s":"","m":""},{"n":"Kodekal Basavanna Temple","w":null,"t":"t7096","v":"v620971","ll":[76.41083,16.35479],"vn":"Kodekal","k":"","vk":"ಕೊಡೆಕಲ್","d":"","s":"","m":""},{"n":"Kolaramma Temple","w":null,"t":"t5591","v":"v803221","ll":[78.13879,13.13847],"vn":"Kolar (CMC)","k":"","vk":"ಕೊಲಾರ್ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Kollur Mookambika","w":null,"t":"t7066","v":"v608681","ll":[74.8143,13.8634],"vn":"Kollur","k":"ಕೊಲ್ಲೂರ್ ಮೂಕಾಂಬಿಕ","vk":"ಕೊಲ್ಲೂರ್","d":"Shakti temple at the foot of the Kodachadri hills and a major pilgrimage site.","s":"Oct–Feb. Navaratri (Sep–Oct) is the busiest time.","m":"110000000111"},{"n":"Kote Venkataramana Temple","w":"w1044","t":"t5542","v":"v803162","ll":[77.57414,12.95962],"vn":"BBMP (M Corp. + OG)","k":"","vk":"ಬಿಬಿಎಂಪಿ","d":"","s":"","m":""},{"n":"Kotilingeshwara Temple","w":null,"t":"t7002","v":"v622740","ll":[78.29533,12.99473],"vn":"Kammasandra","k":"","vk":"ಕಮ್ಮಸಂದ್ರ","d":"","s":"","m":""},{"n":"Kotilingeshwara, Kammasandra","w":null,"t":"t7002","v":"v622740","ll":[78.3,12.99],"vn":"Kammasandra","k":"ಕೋಟಿಲಿಂಗೇಶ್ವರ","vk":"ಕಮ್ಮಸಂದ್ರ","d":"Temple site with a 108-foot linga, surrounded by lakhs of small lingas.","s":"Year-round; Oct–Feb is more comfortable.","m":"111111111111"},{"n":"Kotturu Basaveshwara","w":null,"t":"t7108","v":"v803117","ll":[76.1,14.83],"vn":"Kotturu (TP)","k":"ಕೊಟ್ಟೂರು ಬಸವೇಶ್ವರ","vk":"ಕೊಟ್ಟೂರು (ಪಟ್ಟಣ ಪಂಚಾಯಿತಿ)","d":"Temple of Kotturuswamy, known for its annual chariot festival.","s":"Year-round; Oct–Feb is more comfortable.","m":"111111111111"},{"n":"Krishna Temple","w":null,"t":"t5498","v":"v604731","ll":[76.46038,15.33023],"vn":"Hampi","k":"","vk":"ಹಂಪಿ","d":"","s":"","m":""},{"n":"Kudalasangama","w":null,"t":"t5448","v":"v598918","ll":[76.04,16.2],"vn":"Sangam","k":"ಕೂಡಲಸಂಗಮ","vk":"ಸಂಗಮ್","d":"Where the Krishna and Malaprabha meet, with the Sangameshwara temple and Basavanna's samadhi.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Kudroli Gokarnanatheshwara Temple","w":null,"t":"t5561","v":"v803181","ll":[74.84301,12.86982],"vn":"Mangalore (M Corp.)","k":"","vk":"ಮಂಗಳೂರು (ಮಹಾನಗರ ಪಾಲಿಕೆ)","d":"","s":"","m":""},{"n":"Kudupu Ananthapadmanabha Temple","w":null,"t":"t5561","v":"v938758","ll":[74.89379,12.9039],"vn":"78 Kudupu","k":"","vk":"78 ಕುಡುಪು","d":"","s":"","m":""},{"n":"Kukke Subramanya","w":null,"t":"t7104","v":"v617787","ll":[75.6146,12.6634],"vn":"Subramanya","k":"ಕುಕ್ಕೆ ಸುಬ್ರಮಣ್ಯ","vk":"ಸುಬ್ರಮಣ್ಯ","d":"Temple of Lord Subramanya, known for naga worship and the start of the Kumara Parvata trek.","s":"Oct–Feb. Champa Shashti is in Nov–Dec.","m":"110000000111"},{"n":"Kumaraswamy Temple","w":null,"t":"t5500","v":"v803114","ll":[76.91373,15.1536],"vn":"Bellary (M Corp.)","k":"","vk":"ಬಳ್ಳಾರಿ (ಮಹಾನಗರ ಪಾಲಿಕೆ)","d":"","s":"","m":""},{"n":"Kurudumale Ganesha Temple","w":null,"t":"t5594","v":"v924693","ll":[78.38025,13.17013],"vn":"Mulbagal Rural","k":"","vk":"ಮುಲ್ಬಗಲ್ ಗ್ರಾಮಾಂತರ","d":"","s":"","m":""},{"n":"Lad Khan Temple","w":null,"t":"t5448","v":"v598884","ll":[75.88122,16.01998],"vn":"Aiahole","k":"","vk":"ಐಯಾಹೊಳೆ","d":"","s":"","m":""},{"n":"Lakshmeshwar Someshwara Temple","w":null,"t":"t7083","v":"v803081","ll":[75.467,15.128],"vn":"Lakshmeshwar (TMC)","k":"ಲಕ್ಷ್ಮೇಶ್ವರ","vk":"ಲಕ್ಷ್ಮೇಶ್ವರ (ಪುರಸಭೆ)","d":"Temple town with the Someshwara Temple and Jain bastis.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Lakshmi Devi Temple","w":null,"t":"t5556","v":"v615860","ll":[76.00407,13.09583],"vn":"Doddagadduvalli","k":"","vk":"ದೊಡ್ಡಗದ್ದುವಲ್ಲಿ","d":"","s":"","m":""},{"n":"Lakshmi Narasimha Temple","w":null,"t":"t5560","v":"v617269","ll":[76.47514,13.01098],"vn":"Nuggehalli","k":"","vk":"ನುಗ್ಗೆಹಳ್ಳಿ","d":"","s":"","m":""},{"n":"Lakshmi Narasimha Temple","w":null,"t":"t5498","v":"v604730","ll":[76.45585,15.33976],"vn":"Krishnapura","k":"","vk":"ಕೃಷ್ಣಾಪುರ","d":"","s":"","m":""},{"n":"Lakshminarasimha Temple","w":null,"t":"t5521","v":"v803138","ll":[75.70049,13.8486],"vn":"Bhadravati (CMC)","k":"","vk":"ಭದ್ರಾವತಿ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Lakshmiramana Swamy Temple","w":null,"t":"t5572","v":"v803194","ll":[76.65295,12.30415],"vn":"Mysore (M Corp.)","k":"","vk":"ಮೈಸೂರು (ಮಹಾನಗರ ಪಾಲಿಕೆ)","d":"","s":"","m":""},{"n":"M M Hills (Male Mahadeshwara)","w":null,"t":"t5579","v":"v619887","ll":[77.5,12.11],"vn":"Mahadeshwarabetta","k":"ಮಲೆ ಮಹದೇಶ್ವರ ಬೆಟ್ಟ","vk":"ಮಹದೇಶ್ವರಬೆಟ್ಟ","d":"Male Mahadeshwara temple on a forested hill, a major Shaiva pilgrimage site.","s":"Oct–Feb. Ugadi, Shivaratri and Deepavali are busy.","m":"110000000111"},{"n":"Magadi Ranganathaswamy Temple","w":null,"t":"t5605","v":"v803237","ll":[77.22111,12.95811],"vn":"Magadi (TMC)","k":"","vk":"ಮಗಡಿ (ಪುರಸಭೆ)","d":"","s":"","m":""},{"n":"Maha Ganapati Temple","w":null,"t":"t5485","v":"v603419","ll":[74.32424,14.5451],"vn":"Gokarn","k":"","vk":"ಗೋಕರ್ನ್","d":"","s":"","m":""},{"n":"Mahakuteshwara Temple","w":null,"t":"t5446","v":"v598739","ll":[75.7214,15.93261],"vn":"Nandikeshwar","k":"","vk":"ನಂದಿಕೇಶ್ವರ","d":"","s":"","m":""},{"n":"Mailapur Mailaralingeshwara","w":null,"t":"t5589","v":"v621305","ll":[77.17,16.78],"vn":"Mailapur","k":"ಮೈಲಾಪುರ ಮೈಲಾರಲಿಂಗೇಶ್ವರ","vk":"ಮೈಲಾಪುರ","d":"Temple of Mailara, a form of Shiva, known for its annual fair.","s":"Year-round; Oct–Feb is more comfortable.","m":"111111111111"},{"n":"Male Mahadeshwara Temple","w":null,"t":"t5579","v":"v619852","ll":[77.2949,12.14663],"vn":"Alagumole","k":"","vk":"ಅಲಗುಮೊಳೆ","d":"","s":"","m":""},{"n":"Mallikarjuna Temple","w":null,"t":"t5446","v":"v598742","ll":[75.81588,15.94946],"vn":"Pattadakall","k":"","vk":"ಪಟ್ಟದಕಲ್ಲ್","d":"","s":"","m":""},{"n":"Mallikarjuna Temple","w":null,"t":"t5525","v":"v608943","ll":[75.24524,13.46625],"vn":"Melukoppa","k":"","vk":"ಮೇಲುಕೊಪ್ಪ","d":"","s":"","m":""},{"n":"Mallikarjuna Temple","w":null,"t":"t5470","v":"v602019","ll":[75.73207,15.39744],"vn":"Lakkundi","k":"","vk":"ಲಕ್ಕುಂಡಿ","d":"","s":"","m":""},{"n":"Mallikarjuna Temple","w":null,"t":"t5550","v":"v614349","ll":[76.81711,12.71021],"vn":"Basaralu","k":"","vk":"ಬಸರಲು","d":"","s":"","m":""},{"n":"Mandarthi Durgaparameshwari Temple","w":null,"t":"t7068","v":"v608779","ll":[74.79512,13.4907],"vn":"Nadur","k":"","vk":"ನಾದುರ್","d":"","s":"","m":""},{"n":"Mangaladevi Temple","w":null,"t":"t5561","v":"v803181","ll":[74.84526,12.84923],"vn":"Mangalore (M Corp.)","k":"","vk":"ಮಂಗಳೂರು (ಮಹಾನಗರ ಪಾಲಿಕೆ)","d":"","s":"","m":""},{"n":"Markandeshwara Temple","w":null,"t":"t5530","v":"v609668","ll":[75.51971,13.38049],"vn":"Devadana","k":"","vk":"ದೇವದಾನ","d":"","s":"","m":""},{"n":"Moodabidri Thousand Pillar Basadi","w":null,"t":"t7102","v":"v803180","ll":[74.999,13.069],"vn":"Mudbidri (TMC)","k":"ಮೂಡುಬಿದಿರೆ ಸಾವಿರ ಕಂಬದ ಬಸದಿ","vk":"ಮುಡ್ಬಿದ್ರಿ (ಪುರಸಭೆ)","d":"Tribhuvana Tilaka Chudamani, a Jain temple known as the 'Thousand Pillar Basadi'.","s":"Year-round; Oct–Feb is more comfortable.","m":"111111111111"},{"n":"Murudeshwar","w":null,"t":"t5488","v":"v603819","ll":[74.4853,14.0943],"vn":"Mavalli","k":"ಮುರುಡೇಶ್ವರ","vk":"ಮಾವಳ್ಳಿ","d":"Tall Shiva statue and a temple tower beside the Arabian Sea.","s":"Oct–Feb. The sea is rough Jun–Aug.","m":"110000000111"},{"n":"Nagareshwara Temple","w":null,"t":"t5489","v":"v603961","ll":[75.24964,14.92582],"vn":"Munavalli","k":"","vk":"ಮುನವಳ್ಳಿ","d":"","s":"","m":""},{"n":"Nageshwara Temple","w":"w4059","t":"t5543","v":"v938434","ll":[77.61222,12.87353],"vn":"Hulimavu","k":"","vk":"ಹುಲಿಮಾವು","d":"","s":"","m":""},{"n":"Namdroling Golden Temple, Bylakuppe","w":null,"t":"t5569","v":"v618108","ll":[76.2833,12.4333],"vn":"Vaddarabylakuppe","k":"ಬೈಲಕುಪ್ಪೆ ಗೋಲ್ಡನ್ ಟೆಂಪಲ್","vk":"ವಡ್ಡರಬೈಲಕುಪ್ಪೆ","d":"Tibetan Buddhist monastery at Bylakuppe, with the Golden Temple and large statues.","s":"Oct–Mar. Losar (Tibetan New Year) is in Feb–Mar.","m":"111000000111"},{"n":"Nanjangud","w":null,"t":"t5574","v":"v803197","ll":[76.683,12.1197],"vn":"Nanjangud (TMC)","k":"ನಂಜನಗುಡ್","vk":"ನಂಜನಗುಡ್ (ಪುರಸಭೆ)","d":"Srikanteshwara Temple on the Kapila river, a major Shaiva pilgrimage centre.","s":"Year-round; Oct–Feb is more comfortable.","m":"111111111111"},{"n":"Nanjundeshwara Temple","w":null,"t":"t5574","v":"v803197","ll":[76.68112,12.12768],"vn":"Nanjangud (TMC)","k":"","vk":"ನಂಜನಗುಡ್ (ಪುರಸಭೆ)","d":"","s":"","m":""},{"n":"Narasimha Jharni Temple","w":null,"t":"t5457","v":"v938359","ll":[77.48805,17.91494],"vn":"Chidri","k":"","vk":"ಚಿದ್ರಿ","d":"","s":"","m":""},{"n":"Navalinga Temple","w":null,"t":"t7093","v":"v601348","ll":[75.99347,15.49304],"vn":"Kuknoor","k":"","vk":"ಕುಕ್ನೂರ್","d":"","s":"","m":""},{"n":"Navilutirtha temple sites","w":null,"t":"t5441","v":"v803037","ll":[75.11554,15.76723],"vn":"Saundatti-Yellamma","k":"","vk":"ಸೌಂದತ್ತಿ-ಯಲ್ಲಮ್ಮ","d":"","s":"","m":""},{"n":"Nimishamba Temple","w":null,"t":"t5549","v":"v938908","ll":[76.71079,12.41901],"vn":"Srirangapatna","k":"","vk":"ಶ್ರೀರಂಗಪಟ್ಟಣ","d":"","s":"","m":""},{"n":"Omkareshwara Temple","w":null,"t":"t5566","v":"v617827","ll":[75.74126,12.42054],"vn":"Karnangeri","k":"","vk":"ಕರ್ಣಂಗೇರಿ","d":"","s":"","m":""},{"n":"Padi Igguthappa Temple","w":null,"t":"t5566","v":"v617845","ll":[75.62756,12.28988],"vn":"Nelji","k":"","vk":"ನೆಲ್ಜಿ","d":"","s":"","m":""},{"n":"Pampa Sarovar shrine","w":null,"t":"t5466","v":"v601639","ll":[76.49274,15.34779],"vn":"Anegundi","k":"","vk":"ಆನೆಗುಂಡಿ","d":"","s":"","m":""},{"n":"Papnash Shiva Temple","w":null,"t":"t5457","v":"v938359","ll":[77.48805,17.91494],"vn":"Chidri","k":"","vk":"ಚಿದ್ರಿ","d":"","s":"","m":""},{"n":"Parshwanatha Basadi","w":null,"t":"t5554","v":"v615259","ll":[75.9313,13.20164],"vn":"Kallahalli","k":"","vk":"ಕಲ್ಲಹಳ್ಳಿ","d":"","s":"","m":""},{"n":"Pavanje Mahalingeshwara Temple","w":null,"t":"t7198","v":"v617436","ll":[74.79457,13.03633],"vn":"Pavanje","k":"","vk":"ಪವಂಜೆ","d":"","s":"","m":""},{"n":"Polali Rajarajeshwari Temple","w":null,"t":"t5562","v":"v938748","ll":[75.02235,12.88087],"vn":"Bantwala Mooda","k":"","vk":"ಬಂಟ್ವಾಲಾ ಮೂಡ","d":"","s":"","m":""},{"n":"Prasanna Krishnaswamy Temple","w":null,"t":"t5572","v":"v803194","ll":[76.65295,12.30415],"vn":"Mysore (M Corp.)","k":"","vk":"ಮೈಸೂರು (ಮಹಾನಗರ ಪಾಲಿಕೆ)","d":"","s":"","m":""},{"n":"Ragigudda Anjaneya Temple","w":"w4008","t":"t5543","v":"v924146","ll":[77.59254,12.9261],"vn":"Byrasandra","k":"","vk":"ಬೈರಸಂದ್ರ","d":"","s":"","m":""},{"n":"Rameshwara Temple","w":null,"t":"t5520","v":"v608450","ll":[75.67415,14.00307],"vn":"Kudli","k":"","vk":"ಕುಡ್ಲಿ","d":"","s":"","m":""},{"n":"Ranganathaswamy Temple","w":null,"t":"t5549","v":"v803167","ll":[76.69151,12.42079],"vn":"Shrirangapattana (T","k":"","vk":"","d":"","s":"","m":""},{"n":"Renuka Yellamma Temple","w":null,"t":"t5441","v":"v803037","ll":[75.11554,15.76723],"vn":"Saundatti-Yellamma","k":"","vk":"ಸೌಂದತ್ತಿ-ಯಲ್ಲಮ್ಮ","d":"","s":"","m":""},{"n":"Revana Siddeshwara Temple","w":null,"t":"t5606","v":"v803238","ll":[77.28048,12.72528],"vn":"Ramanagara (CMC)","k":"","vk":"ರಾಮನಗರ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Sampige Siddeshwara Temple","w":null,"t":"t5505","v":"v803120","ll":[76.39566,14.21401],"vn":"Chitradurga (CMC +","k":"","vk":"","d":"","s":"","m":""},{"n":"Sandur Kumaraswamy Temple","w":null,"t":"t5501","v":"v803115","ll":[76.547,15.087],"vn":"Sandur (TMC)","k":"ಸಂಡೂರು ಕುಮಾರಸ್ವಾಮಿ ದೇವಸ್ಥಾನ","vk":"ಸಂದೂರ್ (ಪುರಸಭೆ)","d":"Hill temple of Kumaraswamy set among the forested Sandur hills.","s":"Year-round; Oct–Feb is more comfortable.","m":"111111111111"},{"n":"Sangameshwar Temple","w":null,"t":"t5582","v":"v938560","ll":[76.81902,17.3248],"vn":"Brahmapura","k":"","vk":"ಬ್ರಹ್ಮಪುರ","d":"","s":"","m":""},{"n":"Sangameshwara Temple","w":null,"t":"t5448","v":"v598918","ll":[76.04828,16.19961],"vn":"Sangam","k":"","vk":"ಸಂಗಮ್","d":"","s":"","m":""},{"n":"Sasihithlu Bhagavathi Temple","w":null,"t":"t7198","v":"v617435","ll":[74.78525,13.033],"vn":"Sasihithlu","k":"","vk":"ಶಶಿಹಿತ್ಲು","d":"","s":"","m":""},{"n":"Sasivekalu Ganesha","w":null,"t":"t5498","v":"v604731","ll":[76.45997,15.3314],"vn":"Hampi","k":"","vk":"ಹಂಪಿ","d":"","s":"","m":""},{"n":"Saundatti Yellamma","w":null,"t":"t5441","v":"v598246","ll":[75.09,15.75],"vn":"Saundatti (Rural)","k":"ಸೌದತ್ತಿ ಯಲ್ಲಮ್ಮ","vk":"ಸೌಂದತ್ತಿ (ಗ್ರಾಮಾಂತರ)","d":"Renuka Yellamma hill temple above the Malaprabha reservoir, with a large fair on full-moon days.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Seebi Narasimha Swamy Temple","w":null,"t":"t5533","v":"v610508","ll":[76.97007,13.53962],"vn":"Seebi","k":"","vk":"ಸೀಬಿ","d":"","s":"","m":""},{"n":"Shantika Parameshwari Temple","w":null,"t":"t5488","v":"v603837","ll":[74.56563,13.98936],"vn":"Muttalli","k":"","vk":"ಮುತ್ತಲ್ಲಿ","d":"","s":"","m":""},{"n":"Sharanabasaveshwara Temple","w":null,"t":"t7088","v":"v803212","ll":[76.93735,17.12217],"vn":"Shahabad ACC (NAC +","k":"","vk":"","d":"","s":"","m":""},{"n":"Shirasi Sahasralinga","w":null,"t":"t5483","v":"v603109","ll":[74.77856,14.73445],"vn":"Audala","k":"","vk":"ಔದಲ","d":"","s":"","m":""},{"n":"Siddaganga Mutt, Tumakuru","w":null,"t":"t5537","v":"v611384","ll":[77.1581,13.3965],"vn":"Siddaganga Matha","k":"ಸಿದ್ದಗಂಗಾ ಮಠ","vk":"ಸಿದ್ದಗಂಗಾ ಮಾಥಾ","d":"Lingayat monastery known for its free schools and free food for students.","s":"Year-round. The Siddaganga jatre is in Feb–Mar.","m":"111111111111"},{"n":"Siddaganga Siddalingeshwara shrine","w":null,"t":"t5537","v":"v803157","ll":[77.10062,13.34008],"vn":"Tumkur (CMC)","k":"","vk":"ತುಮಕೂರು (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Siddeshwara Temple","w":null,"t":"t5449","v":"v803051","ll":[75.71754,16.82699],"vn":"Bijapur (CMC)","k":"","vk":"ವಿಜಯಪುರ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Siddheshwara Temple","w":null,"t":"t5492","v":"v803104","ll":[75.39967,14.78748],"vn":"Haveri (CMC)","k":"","vk":"ಹಾವೇರಿ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Siddheshwara Temple, Haveri","w":null,"t":"t5492","v":"v803104","ll":[75.4,14.795],"vn":"Haveri (CMC)","k":"ಸಿದ್ಧೇಶ್ವರ ದೇವಸ್ಥಾನ, ಹಾವೇರಿ","vk":"ಹಾವೇರಿ (ನಗರಸಭೆ)","d":"12th-century Chalukya temple in Haveri town.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Sirsi Marikamba Temple","w":null,"t":"t5483","v":"v803094","ll":[74.835,14.62],"vn":"Sirsi (CMC)","k":"ಸಿರ್ಸಿ ಮಾರಿಕಾಂಬಾ","vk":"ಸಿರ್ಸಿ (ನಗರಸಭೆ)","d":"Marikamba Temple, famous for the Sirsi jatre held every two years.","s":"Oct–Feb. The grand jatre is held every second year around Feb–Mar.","m":"110000000111"},{"n":"Sogal Someshwara Temple","w":null,"t":"t5441","v":"v598214","ll":[74.96391,15.85014],"vn":"Sogal","k":"","vk":"ಸೋಗಲ್","d":"","s":"","m":""},{"n":"Someshwara Temple","w":null,"t":"t5470","v":"v803078","ll":[75.63766,15.42218],"vn":"Gadag-Betigeri (CMC)","k":"","vk":"ಗಡಗ್-ಬೇಟಿಗೇರಿ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Someshwara Temple","w":null,"t":"t5591","v":"v803221","ll":[78.13814,13.13761],"vn":"Kolar (CMC)","k":"","vk":"ಕೊಲಾರ್ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Someshwara Temple","w":null,"t":"t5547","v":"v613747","ll":[76.78413,12.93208],"vn":"Doddajataka","k":"","vk":"ದೊಡ್ಡಜಾತಕ","d":"","s":"","m":""},{"n":"Sonda Swarnavalli Mutt","w":null,"t":"t5483","v":"v603109","ll":[74.77856,14.73445],"vn":"Audala","k":"","vk":"ಔದಲ","d":"","s":"","m":""},{"n":"Sowthadka Mahaganapathi Temple","w":null,"t":"t7104","v":"v617700","ll":[75.41418,12.86277],"vn":"Kowkradi","k":"","vk":"ಕೌಕ್ರಾಡಿ","d":"","s":"","m":""},{"n":"Srikanteshwara Temple","w":null,"t":"t5574","v":"v803197","ll":[76.69261,12.11897],"vn":"Nanjangud (TMC)","k":"","vk":"ನಂಜನಗುಡ್ (ಪುರಸಭೆ)","d":"","s":"","m":""},{"n":"Sringeri Sharadamba Temple","w":null,"t":"t5525","v":"v803143","ll":[75.25537,13.42617],"vn":"Sringeri (TP)","k":"","vk":"ಶೃಂಗೇರಿ (ಪಟ್ಟಣ ಪಂಚಾಯಿತಿ)","d":"","s":"","m":""},{"n":"St Aloysius Chapel, Mangaluru","w":null,"t":"t5561","v":"v803181","ll":[74.842,12.875],"vn":"Mangalore (M Corp.)","k":"ಸೇಂಟ್ ಅಲೋಶಿಯಸ್ ಚಾಪೆಲ್","vk":"ಮಂಗಳೂರು (ಮಹಾನಗರ ಪಾಲಿಕೆ)","d":"Chapel with ceiling and wall paintings by the Italian Jesuit Antonio Moscheni, 1899.","s":"Year-round; Oct–Feb is more comfortable.","m":"111111111111"},{"n":"Talakadu Vaidyanatheshwara Temple","w":null,"t":"t5575","v":"v619437","ll":[77.05689,12.1899],"vn":"Talakadu","k":"","vk":"ತಳಕದು","d":"","s":"","m":""},{"n":"Talakaveri","w":null,"t":"t5566","v":"v617795","ll":[75.493,12.383],"vn":"Cherangala","k":"ತಲಕಾವೇರಿ","vk":"ಚೇರಂಗಳ","d":"Source of the river Kaveri, on the Brahmagiri hills, with a temple.","s":"Oct–Feb. Avoid Jun–Sep (leeches and slippery trails).","m":"110000000111"},{"n":"Tarakeshwara Temple","w":null,"t":"t5491","v":"v803103","ll":[75.12372,14.7774],"vn":"Hangal (TMC)","k":"","vk":"ಹಂಗಲ್ (ಪುರಸಭೆ)","d":"","s":"","m":""},{"n":"Terakanambi Gopalakrishna Temple","w":null,"t":"t5576","v":"v619532","ll":[76.79016,11.81395],"vn":"Terakanambi","k":"","vk":"ತೆರಕನಂಬಿ","d":"","s":"","m":""},{"n":"Toravi Narasimha Temple","w":null,"t":"t7074","v":"v599060","ll":[75.66938,16.82618],"vn":"Navarasapur (Part)","k":"","vk":"ನವರಸಾಪುರ","d":"","s":"","m":""},{"n":"Trikuteshwara Temple","w":null,"t":"t5470","v":"v803078","ll":[75.62678,15.42447],"vn":"Gadag-Betigeri (CMC)","k":"","vk":"ಗಡಗ್-ಬೇಟಿಗೇರಿ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Trikuteshwara Temple, Gadag","w":null,"t":"t5470","v":"v803078","ll":[75.633,15.43],"vn":"Gadag-Betigeri (CMC)","k":"ತ್ರಿಕೂಟೇಶ್ವರ ದೇವಸ್ಥಾನ, ಗದಗ","vk":"ಗಡಗ್-ಬೇಟಿಗೇರಿ (ನಗರಸಭೆ)","d":"Chalukya temple with three shrines, beside the Saraswati temple.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Trineshwaraswamy Temple","w":null,"t":"t5572","v":"v803194","ll":[76.65295,12.30415],"vn":"Mysore (M Corp.)","k":"","vk":"ಮೈಸೂರು (ಮಹಾನಗರ ಪಾಲಿಕೆ)","d":"","s":"","m":""},{"n":"Udupi Krishna Matha","w":null,"t":"t5523","v":"v803141","ll":[74.7519,13.3409],"vn":"Udupi (CMC + OG)","k":"ಉಡುಪಿ ಕೃಷ್ಣ ಮಾಥಾ","vk":"ಉಡುಪಿ (ನಗರಸಭೆ)","d":"Krishna temple founded by Madhvacharya, where the deity is seen through the Kanakana Kindi window.","s":"Oct–Feb. The Paryaya festival is held every two years in January.","m":"110000000111"},{"n":"Ullal Someshwara Temple","w":null,"t":"t5561","v":"v803182","ll":[74.84798,12.81545],"vn":"Ullal (TMC)","k":"","vk":"ಉಲ್ಲಾಲ್ (ಪುರಸಭೆ)","d":"","s":"","m":""},{"n":"Vasantha Vallabharayaswamy Temple","w":"w4048","t":"t5543","v":"v938470","ll":[77.55248,12.89621],"vn":"Yalachenahalli","k":"","vk":"ಯಾಲಚೇನಹಳ್ಳಿ","d":"","s":"","m":""},{"n":"Veerabhadreshwara Temple","w":null,"t":"t5458","v":"v803061","ll":[77.12942,17.77761],"vn":"Homnabad (TMC)","k":"","vk":"ಹೋಮ್ನಾಬಾದ್ (ಪುರಸಭೆ)","d":"","s":"","m":""},{"n":"Veeranarayana Temple","w":null,"t":"t5530","v":"v609803","ll":[75.99567,13.28207],"vn":"Belawadi","k":"","vk":"ಬೆಳವಾಡಿ","d":"","s":"","m":""},{"n":"Veeranarayana Temple","w":null,"t":"t5470","v":"v803078","ll":[75.62706,15.43159],"vn":"Gadag-Betigeri (CMC)","k":"","vk":"ಗಡಗ್-ಬೇಟಿಗೇರಿ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Venkataramana Temple","w":null,"t":"t5485","v":"v603419","ll":[74.32061,14.54343],"vn":"Gokarn","k":"","vk":"ಗೋಕರ್ನ್","d":"","s":"","m":""},{"n":"Venugopalaswamy Temple","w":null,"t":"t5587","v":"v803215","ll":[76.7592,16.52085],"vn":"Shorapur (TMC)","k":"","vk":"ಶೋರಾಪುರ (ಪುರಸಭೆ)","d":"","s":"","m":""},{"n":"Venur Gommata","w":null,"t":"t5563","v":"v617618","ll":[75.09,13],"vn":"Venooru","k":"ವೇಣೂರು ಗೊಮ್ಮಟ","vk":"ವೇಣೂರು","d":"35-foot Bahubali statue of 1604 beside the Phalguni river.","s":"Oct–Feb. The Mahamastakabhisheka is held about every 12 years.","m":"110000000111"},{"n":"Vidyashankara Temple","w":null,"t":"t5525","v":"v803143","ll":[75.25148,13.41571],"vn":"Sringeri (TP)","k":"","vk":"ಶೃಂಗೇರಿ (ಪಟ್ಟಣ ಪಂಚಾಯಿತಿ)","d":"","s":"","m":""},{"n":"Virupaksha Temple","w":null,"t":"t5446","v":"v598742","ll":[75.81625,15.94928],"vn":"Pattadakall","k":"","vk":"ಪಟ್ಟದಕಲ್ಲ್","d":"","s":"","m":""},{"n":"Virupaksha Temple","w":null,"t":"t5498","v":"v604731","ll":[76.45868,15.33517],"vn":"Hampi","k":"","vk":"ಹಂಪಿ","d":"","s":"","m":""},{"n":"Vittala Temple","w":null,"t":"t5498","v":"v604732","ll":[76.47547,15.34229],"vn":"Nimbapura","k":"","vk":"ನಿಂಬಾಪುರ","d":"","s":"","m":""},{"n":"Yantrodharaka Hanuman Temple","w":null,"t":"t5498","v":"v604730","ll":[76.45585,15.33976],"vn":"Krishnapura","k":"","vk":"ಕೃಷ್ಣಾಪುರ","d":"","s":"","m":""},{"n":"Yediyur Siddhalingeshwara Temple","w":null,"t":"t5541","v":"v612489","ll":[76.85835,12.97109],"vn":"Yediyur","k":"","vk":"ಯಡಿಯೂರ್","d":"","s":"","m":""},{"n":"Yellapur Kali Temple","w":null,"t":"t5481","v":"v803092","ll":[74.71734,14.96608],"vn":"Yellapur (TP)","k":"","vk":"ಯಲ್ಲಾಪುರ (ಪಟ್ಟಣ ಪಂಚಾಯಿತಿ)","d":"","s":"","m":""},{"n":"Yoga Narasimha Temple","w":null,"t":"t5548","v":"v614162","ll":[76.64213,12.55993],"vn":"Thonnur","k":"","vk":"ತೊನ್ನೂರ್","d":"","s":"","m":""},{"n":"Yoga Narasimha Temple","w":null,"t":"t5537","v":"v611374","ll":[77.21338,13.37882],"vn":"Devarayanadurga","k":"","vk":"ದೇವರಾಯನದುರ್ಗ","d":"","s":"","m":""}]},"falls":{"title":"Waterfalls","items":[{"n":"Abbey Falls","w":null,"t":"t5566","v":"v617824","ll":[75.719,12.456],"vn":"Kalakeri Nidugane (Rural)","k":"","vk":"ಕಲಕೇರಿ ನಿಡುಗಣೆ (ಗ್ರಾಮಾಂತರ)","d":"Waterfall amid coffee estates close to Madikeri.","s":"Jul–Oct, during and just after the monsoon.","m":"000000111100"},{"n":"Adyar Falls","w":null,"t":"t5561","v":"v617511","ll":[74.93431,12.87265],"vn":"Adyar (CT)","k":"","vk":"ಅದ್ಯಾರ್ (ಜನಗಣತಿ ಪಟ್ಟಣ)","d":"","s":"Jun–Oct, during and just after the monsoon.","m":"000001111100"},{"n":"Arbi Falls","w":null,"t":"t5523","v":"v803141","ll":[74.79388,13.33662],"vn":"Udupi (CMC + OG)","k":"","vk":"ಉಡುಪಿ (ನಗರಸಭೆ)","d":"","s":"Jun–Oct, during and just after the monsoon.","m":"000001111100"},{"n":"Ayyanakere Falls","w":null,"t":"t5530","v":"v609752","ll":[75.87408,13.44339],"vn":"Kamenahallikaval","k":"","vk":"ಕಾಮೇನಹಳ್ಳಿಕಾವಲ್","d":"","s":"Jun–Oct, during and just after the monsoon.","m":"000001111100"},{"n":"Bandaje Arbi Falls","w":null,"t":"t5563","v":"v617639","ll":[75.4152,13.10441],"vn":"Charmadi","k":"","vk":"ಚಾರ್ಮಾಡಿ","d":"","s":"Jun–Oct, during and just after the monsoon.","m":"000001111100"},{"n":"Burude Falls","w":null,"t":"t5486","v":"v603627","ll":[74.75067,14.39611],"vn":"Honnekomb","k":"","vk":"ಹೊನ್ನೆಕೊಂಬ್","d":"","s":"Jun–Oct, during and just after the monsoon.","m":"000001111100"},{"n":"Chelavara Falls","w":null,"t":"t5566","v":"v617848","ll":[75.67349,12.20601],"vn":"Chelavara","k":"","vk":"ಚೆಲವರ","d":"","s":"Jun–Oct, during and just after the monsoon.","m":"000001111100"},{"n":"Chunchi Falls","w":null,"t":"t5608","v":"v626568","ll":[77.44595,12.35151],"vn":"Purushagondanahalli","k":"","vk":"ಪುರುಷಗೊಂಡನಹಳ್ಳಿ","d":"","s":"Jun–Oct, during and just after the monsoon.","m":"000001111100"},{"n":"Devarayanadurga seasonal falls","w":null,"t":"t5537","v":"v611374","ll":[77.21401,13.37657],"vn":"Devarayanadurga","k":"","vk":"ದೇವರಾಯನದುರ್ಗ","d":"","s":"Jun–Oct, during and just after the monsoon.","m":"000001111100"},{"n":"Ghataprabha Falls","w":null,"t":"t5436","v":"v597435","ll":[74.76235,16.23918],"vn":"Mallapur (P.G.)","k":"","vk":"ಮಲ್ಲಾಪುರ","d":"","s":"Jun–Oct, during and just after the monsoon.","m":"000001111100"},{"n":"Godachinamalaki Falls","w":null,"t":"t5436","v":"v597456","ll":[74.85,16.12],"vn":"Godachinamalaki","k":"ಗೋಡಚಿನಮಲಕಿ ಜಲಪಾತ","vk":"ಗೋಡಚಿನಮಾಲಕಿ","d":"Twin-tier falls on the Markandeya river near Gokak.","s":"Jul–Oct, during and just after the monsoon.","m":"000000111100"},{"n":"Gokak Falls","w":null,"t":"t5436","v":"v597442","ll":[74.78,16.195],"vn":"Dhupadal","k":"ಗೋಕಾಕ್ ಜಲಪಾತ","vk":"ಧೂಪದಲ್","d":"The Ghataprabha river drops about 50 m near Gokak, with a hanging bridge.","s":"Jul–Oct, during and just after the monsoon.","m":"000000111100"},{"n":"Hebbe Falls","w":null,"t":"t5530","v":"v609678","ll":[75.72537,13.5414],"vn":"Kesavinamane","k":"","vk":"ಕೇಶವಿನಮನೆ","d":"","s":"Jun–Oct, during and just after the monsoon.","m":"000001111100"},{"n":"Hidlumane Falls","w":null,"t":"t5518","v":"v608014","ll":[74.88914,13.87974],"vn":"Manjagalale","k":"","vk":"ಮಂಜಗಳಲೇ","d":"","s":"Jun–Oct, during and just after the monsoon.","m":"000001111100"},{"n":"Iruppu Falls","w":null,"t":"t7125","v":"v618076","ll":[75.993,11.975],"vn":"Kurchi","k":"","vk":"ಕುರ್ಚಿ","d":"Falls on the Lakshmana Tirtha river near Brahmagiri, with a Rameshwara temple nearby.","s":"Jul–Oct, during and just after the monsoon.","m":"000000111100"},{"n":"Jhari Falls","w":null,"t":"t5530","v":"v609693","ll":[75.74098,13.42363],"vn":"Inam Dattathreya Peeta","k":"","vk":"ಇನಮ್ ದತ್ತಾತ್ರೆಯ ಪೀಟ","d":"","s":"Jun–Oct, during and just after the monsoon.","m":"000001111100"},{"n":"Jog Falls","w":null,"t":"t5515","v":"v938605","ll":[74.812,14.229],"vn":"Kargallu","k":"ಜೋಗ್ ಜಲಪಾತ","vk":"ಕಾರ್ಗಲ್ಲು","d":"The Sharavathi river plunges about 250 m in four streams: Raja, Rani, Roarer and Rocket.","s":"Jul–Oct for the fullest flow; it thins out from Feb.","m":"000000111100"},{"n":"Kalhatti Falls","w":null,"t":"t5528","v":"v609348","ll":[75.7889,13.54926],"vn":"Kallathipura","k":"","vk":"ಕಲ್ಲತಿಪುರ","d":"","s":"Jun–Oct, during and just after the monsoon.","m":"000001111100"},{"n":"Kunchikal Falls","w":null,"t":"t5518","v":"v608042","ll":[75.02755,13.69524],"vn":"Nidagodu","k":"","vk":"ನೀಡಗೋಡು","d":"","s":"Jun–Oct, during and just after the monsoon.","m":"000001111100"},{"n":"Lalguli Falls","w":null,"t":"t5481","v":"v602886","ll":[74.70713,15.06849],"vn":"Lalguli","k":"","vk":"ಲಾಲ್ಗುಳಿ","d":"","s":"Jun–Oct, during and just after the monsoon.","m":"000001111100"},{"n":"Magod Falls","w":null,"t":"t5481","v":"v602957","ll":[74.775,14.865],"vn":"Kampli","k":"ಮಗೋಡ್ ಜಲಪಾತ","vk":"ಕಂಪ್ಲಿ","d":"The Bedti river falls in two stages near Yellapur.","s":"Jul–Oct, during and just after the monsoon.","m":"000000111100"},{"n":"Mallalli Falls","w":null,"t":"t5567","v":"v617918","ll":[75.72366,12.68122],"vn":"Kumaralli","k":"","vk":"ಕುಮಾರಲ್ಲಿ","d":"","s":"Jun–Oct, during and just after the monsoon.","m":"000001111100"},{"n":"Manikyadhara Falls","w":null,"t":"t5530","v":"v609724","ll":[75.7698,13.4222],"vn":"Bindiga","k":"","vk":"ಬಿಂದಿಗ","d":"","s":"Jun–Oct, during and just after the monsoon.","m":"000001111100"},{"n":"Sada Falls","w":null,"t":"t5439","v":"v597806","ll":[74.10086,15.67218],"vn":"Chorla","k":"","vk":"ಚೋರ್ಲಾ","d":"","s":"Jun–Oct, during and just after the monsoon.","m":"000001111100"},{"n":"Sathodi Falls","w":null,"t":"t5481","v":"v602909","ll":[74.58417,14.95047],"vn":"Baginkatta","k":"","vk":"ಬಾಗಿನಕಟ್ಟ","d":"","s":"Jun–Oct, during and just after the monsoon.","m":"000001111100"},{"n":"Shanti Falls","w":null,"t":"t5528","v":"v609341","ll":[75.76545,13.55051],"vn":"Thigada","k":"","vk":"ತಿಗದ","d":"","s":"Jun–Oct, during and just after the monsoon.","m":"000001111100"},{"n":"Shivanasamudra (Gaganachukki)","w":null,"t":"t5552","v":"v614807","ll":[77.168,12.293],"vn":"Belakavadi","k":"","vk":"ಬೆಳಕವಾಡಿ","d":"Twin falls of Gaganachukki and Bharachukki on the Kaveri, with one of Asia's earliest hydroelectric stations nearby.","s":"Jul–Nov, while the Kaveri is in flow.","m":"000000111110"},{"n":"Unchalli Falls","w":null,"t":"t5486","v":"v603534","ll":[74.73,14.4],"vn":"Shivalmane","k":"ಉಂಚಲ್ಲಿ ಜಲಪಾತ","vk":"ಶಿವಲ್ಮನೆ","d":"Also called Lushington Falls, on the Aghanashini river near Siddapur.","s":"Jul–Oct, during and just after the monsoon.","m":"000000111100"},{"n":"Vibhooti Falls","w":null,"t":"t5484","v":"v603401","ll":[74.55137,14.59835],"vn":"Achave","k":"","vk":"ಅಚಾವೆ","d":"","s":"Jun–Oct, during and just after the monsoon.","m":"000001111100"},{"n":"Pykara Falls","w":null,"t":"t5756","v":"v635094","ll":[76.605,11.46],"vn":"Nanjanad","k":"","vk":"","d":"Waterfall on the Pykara river in a series of cascades, near the Pykara dam.","s":"Best Jul–Jan, when the river is full.","m":"100000111111"},{"n":"Kalhatty Falls","w":null,"t":"t5756","v":"v803562","ll":[76.663,11.498],"vn":"Sholur (TP)","k":"","vk":"","d":"36 m waterfall on the Kalhatty ghat road towards Masinagudi.","s":"Best Jul–Jan, when the falls are full.","m":"100000111111"}]},"heritage":{"title":"History, forts & heritage","items":[{"n":"Aihole","w":null,"t":"t5448","v":"v598884","ll":[75.8826,16.0198],"vn":"Aiahole","k":"ಐಹೊಳೆ","vk":"ಐಯಾಹೊಳೆ","d":"Cradle of Indian temple architecture, with more than a hundred early Chalukya-era temples.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Anegundi","w":null,"t":"t5466","v":"v601639","ll":[76.49,15.35],"vn":"Anegundi","k":"ಆನೆಗೊಂದಿ","vk":"ಆನೆಗುಂಡಿ","d":"Village across the Tungabhadra from Hampi, with Anjanadri hill and ancient ruins.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Anegundi heritage village","w":null,"t":"t5466","v":"v601639","ll":[76.49125,15.35693],"vn":"Anegundi","k":"","vk":"ಆನೆಗುಂಡಿ","d":"","s":"","m":""},{"n":"Asar Mahal","w":null,"t":"t5449","v":"v803051","ll":[75.72234,16.82593],"vn":"Bijapur (CMC)","k":"","vk":"ವಿಜಯಪುರ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Badami caves","w":null,"t":"t5446","v":"v803046","ll":[75.6768,15.9149],"vn":"Badami (TMC)","k":"ಬದಾಮಿ ಗುಹೆಗಳು","vk":"ಬದಾಮಿ (ಪುರಸಭೆ)","d":"Rock-cut cave temples of the 6th-century Chalukyas, set in red sandstone cliffs above Agastya lake.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Bahmani tombs","w":null,"t":"t5457","v":"v600178","ll":[77.56014,17.91529],"vn":"Mirzapur Taj","k":"","vk":"ಮಿರ್ಜಾಪುರ ತಾಜ್","d":"","s":"","m":""},{"n":"Bahmani Tombs, Ashtur","w":null,"t":"t5457","v":"v600179","ll":[77.558,17.939],"vn":"Ashtoor","k":"ಬಹಮನಿ ಗೋರಿಗಳು, ಅಷ್ಟೂರು","vk":"ಅಷ್ಟೂರ್","d":"Domed tombs of the Bahmani sultans at Ashtur, just east of Bidar.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Ballari Fort","w":null,"t":"t5500","v":"v803114","ll":[76.9269,15.1405],"vn":"Bellary (M Corp.)","k":"ಬಳ್ಳಾರಿ ಕೋಟೆ","vk":"ಬಳ್ಳಾರಿ (ಮಹಾನಗರ ಪಾಲಿಕೆ)","d":"Hill fort on twin rocks above Ballari city, with views across the town.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Bangalore Fort","w":"w1045","t":"t5542","v":"v803162","ll":[77.57576,12.96294],"vn":"BBMP (M Corp. + OG)","k":"","vk":"ಬಿಬಿಎಂಪಿ","d":"","s":"","m":""},{"n":"Bangalore Palace","w":"w5051","t":"t5542","v":"v939463","ll":[77.5921,12.9987],"vn":"Rajamahal","k":"ಬೆಂಗಳೂರು ಅರಮನೆ","vk":"ರಾಜಮಹಲ್","d":"Tudor-style palace built in 1887, inspired by Windsor Castle.","s":"Year-round; Oct–Feb is coolest.","m":"111111111111"},{"n":"Bankapur Fort","w":null,"t":"t5489","v":"v603964","ll":[75.12,14.95],"vn":"Hale Bankapur","k":"ಬಂಕಾಪುರ ಕೋಟೆ","vk":"ಹಾಲೆ ಬಂಕಾಪುರ","d":"Historic fort and temple town in Haveri district.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Bara Kaman","w":null,"t":"t5449","v":"v803051","ll":[75.7183,16.83032],"vn":"Bijapur (CMC)","k":"","vk":"ವಿಜಯಪುರ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Basavakalyan Fort","w":null,"t":"t5454","v":"v803057","ll":[76.95,17.87],"vn":"Basavakalyan (CMC)","k":"ಬಸವಕಲ್ಯಾಣ್ ಕೋಟೆ","vk":"ಬಸವಕಲ್ಯಾಣ್ (ನಗರಸಭೆ)","d":"Historic fort of the Kalyani Chalukya capital, linked to the 12th-century saint Basavanna.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Basavana Bagewadi","w":null,"t":"t5452","v":"v803054","ll":[75.97,16.575],"vn":"Basavana Bagevadi (","k":"ಬಸವನ ಬಾಗೇವಾಡಿ","vk":"","d":"Birthplace of Basaveshwara, with the Sangameshwara temple.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Belagavi Fort","w":null,"t":"t5438","v":"v803034","ll":[74.52,15.8645],"vn":"Belgaum Cantonment","k":"ಬೆಳಗಾವಿ ಕೋಟೆ","vk":"ಬೆಳಗಾವಿ ಕಂಟೋನ್ಮೆಂಟ್","d":"Moated fort containing the Kamal Basadi and the Safa Masjid.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Belur Chennakeshava heritage complex","w":null,"t":"t5554","v":"v803172","ll":[75.86086,13.16383],"vn":"Belur (TMC)","k":"","vk":"ಬೇಲೂರ್ (ಪುರಸಭೆ)","d":"","s":"","m":""},{"n":"Bidar Fort","w":null,"t":"t5457","v":"v803060","ll":[77.5175,17.9229],"vn":"Bidar (CMC + OG)","k":"ಬಿದರ್ ಕೋಟೆ","vk":"ಬಿದರ್ (ನಗರಸಭೆ)","d":"15th-century Bahmani fort with palaces, gateways, a moat and the Rangin Mahal.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Chandravalli archaeological site","w":null,"t":"t5505","v":"v605598","ll":[76.38119,14.20557],"vn":"Huligundi","k":"","vk":"ಹುಲಿಗುಂಡಿ","d":"","s":"","m":""},{"n":"Chitradurga Fort","w":null,"t":"t5505","v":"v803120","ll":[76.4006,14.2215],"vn":"Chitradurga (CMC +","k":"ಚಿತ್ರದುರ್ಗ ಕೋಟೆ","vk":"","d":"Stone fortress of seven concentric walls, with temples, granaries and Onake Obavva's Kindi.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Dambal heritage complex","w":null,"t":"t5472","v":"v602154","ll":[75.77441,15.29726],"vn":"Dambal","k":"","vk":"ದಂಬಲ್","d":"","s":"","m":""},{"n":"Devanahalli Fort","w":null,"t":"t5603","v":"v803235","ll":[77.7116,13.2475],"vn":"Devanahalli (TMC)","k":"ದೇವನಹಳ್ಳಿ ಕೋಟೆ","vk":"ದೇವನಹಳ್ಳಿ (ಪುರಸಭೆ)","d":"Fort where Tipu Sultan was born, close to Kempegowda International Airport.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Doddagaddavalli (Lakshmidevi)","w":null,"t":"t5556","v":"v615860","ll":[76.128,13.075],"vn":"Doddagadduvalli","k":"ದೊಡ್ಡಗದ್ದವಳ್ಳಿ","vk":"ದೊಡ್ಡಗದ್ದುವಲ್ಲಿ","d":"Lakshmidevi temple of 1113, a four-shrine Hoysala temple.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Elephant Stables","w":null,"t":"t5498","v":"v929107","ll":[76.47278,15.32111],"vn":"Kamalapura","k":"","vk":"ಕಮಲಾಪುರ","d":"","s":"","m":""},{"n":"Gagan Mahal","w":null,"t":"t5449","v":"v803051","ll":[75.71847,16.82656],"vn":"Bijapur (CMC)","k":"","vk":"ವಿಜಯಪುರ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Gol Gumbaz","w":null,"t":"t5449","v":"v803051","ll":[75.73601,16.82963],"vn":"Bijapur (CMC)","k":"","vk":"ವಿಜಯಪುರ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Gol Gumbaz, Vijayapura","w":null,"t":"t5449","v":"v803051","ll":[75.736,16.8302],"vn":"Bijapur (CMC)","k":"ಗೋಲ್ ಗುಂಬಾಜ್, ವಿಜಯಪುರ","vk":"ವಿಜಯಪುರ (ನಗರಸಭೆ)","d":"Mausoleum of Muhammad Adil Shah with one of the world's largest domes and a famous whispering gallery.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Gudibande Fort","w":null,"t":"t5597","v":"v623712","ll":[77.69,13.67],"vn":"Gudibanda [R]","k":"ಗುಡಿಬಂಡೆ ಕೋಟೆ","vk":"ಗುಡಿಬಂದ [ರ್]","d":"Hill fort above Gudibande town in Chikkaballapura district.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Gulbarga Fort","w":null,"t":"t5582","v":"v803207","ll":[76.8337,17.339],"vn":"Gulbarga (M Corp.)","k":"ಕಲಬುರಗಿ ಕೋಟೆ","vk":"ಕಲಬುರಗಿ (ಮಹಾನಗರ ಪಾಲಿಕೆ)","d":"Bahmani-era fortress with a distinctive covered Jama Masjid inside.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Halebidu","w":null,"t":"t5554","v":"v615273","ll":[75.994,13.213],"vn":"Halebeedu","k":"ಹಳೆಬಿಡು","vk":"ಹಳೆಬೀಡು","d":"Former Hoysala capital with the twin Hoysaleshwara temple, famed for its detailed carvings.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Hampi","w":null,"t":"t5498","v":"v604731","ll":[76.46,15.335],"vn":"Hampi","k":"ಹಂಪಿ","vk":"ಹಂಪಿ","d":"Ruins of the Vijayanagara capital, with the Virupaksha and Vittala temples and the stone chariot. A UNESCO World Heritage Site.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Hampi Bazaar","w":null,"t":"t5498","v":"v604731","ll":[76.46212,15.33442],"vn":"Hampi","k":"","vk":"ಹಂಪಿ","d":"","s":"","m":""},{"n":"Hampi Royal Enclosure","w":null,"t":"t5498","v":"v604731","ll":[76.46212,15.33442],"vn":"Hampi","k":"","vk":"ಹಂಪಿ","d":"","s":"","m":""},{"n":"Hangal","w":null,"t":"t5491","v":"v803103","ll":[75.125,14.77],"vn":"Hangal (TMC)","k":"ಹಾನಗಲ್","vk":"ಹಂಗಲ್ (ಪುರಸಭೆ)","d":"Kadamba-era town with the Tarakeshwara temple and its carved ceilings.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Harihar heritage precinct","w":null,"t":"t5509","v":"v606263","ll":[75.82681,14.53045],"vn":"Harihar (Rural)","k":"","vk":"ಹರಿಹರ್ (ಗ್ರಾಮಾಂತರ)","d":"","s":"","m":""},{"n":"Ibrahim Rauza","w":null,"t":"t5449","v":"v803051","ll":[75.70207,16.82709],"vn":"Bijapur (CMC)","k":"","vk":"ವಿಜಯಪುರ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Jaganmohan Palace","w":null,"t":"t5572","v":"v803194","ll":[76.65094,12.30681],"vn":"Mysore (M Corp.)","k":"","vk":"ಮೈಸೂರು (ಮಹಾನಗರ ಪಾಲಿಕೆ)","d":"","s":"","m":""},{"n":"Jaladurga Fort","w":null,"t":"t5459","v":"v600444","ll":[76.42782,16.24991],"vn":"Jaldurga","k":"","vk":"ಜಲದುರ್ಗಾ","d":"","s":"","m":""},{"n":"Kanaganahalli Buddhist Stupa","w":null,"t":"t5585","v":"v620709","ll":[76.95,16.95],"vn":"Kanganahalli","k":"ಕನಗನಹಳ್ಳಿ ಬೌದ್ಧ ಸ್ತೂಪ","vk":"ಕಂಗನಹಳ್ಳಿ","d":"Buddhist stupa site near Sannati, known for Satavahana-era carved slabs.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Kanakagiri Fort","w":null,"t":"t7091","v":"v601580","ll":[76.41899,15.56968],"vn":"Kanakgiri","k":"","vk":"ಕನಕಗಿರಿ","d":"","s":"","m":""},{"n":"Kavaledurga","w":null,"t":"t5519","v":"v608180","ll":[75.13,13.7213],"vn":"Kavaledurga","k":"ಕವಲೆದುರ್ಗ","vk":"ಕವಲೆದುರ್ಗ","d":"Hill fort in the Western Ghats with a ruined temple and wide forest views.","s":"Oct–Feb. Avoid Mar–May heat and heavy monsoon rain.","m":"110000000111"},{"n":"Keladi Museum and palace remains","w":null,"t":"t5515","v":"v607188","ll":[75.01655,14.22057],"vn":"Keladi","k":"","vk":"ಕೆಳದಿ","d":"","s":"","m":""},{"n":"King's Balance","w":null,"t":"t5498","v":"v604732","ll":[76.47422,15.34092],"vn":"Nimbapura","k":"","vk":"ನಿಂಬಾಪುರ","d":"","s":"","m":""},{"n":"Kittur Fort","w":null,"t":"t7043","v":"v598110","ll":[74.784,15.609],"vn":"Kittur","k":"ಕಿತ್ತೂರು ಕೋಟೆ","vk":"ಕಿತ್ತೂರ್","d":"Fort of Rani Chennamma, who led a revolt against the British in 1824.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Koppal Fort","w":null,"t":"t5467","v":"v803073","ll":[76.15,15.35],"vn":"Koppal (CMC)","k":"ಕೊಪ್ಪಳ ಕೋಟೆ","vk":"ಕೊಪ್ಪಲ್ (ನಗರಸಭೆ)","d":"Fort on a rocky hill above Koppal town.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Kundgol","w":null,"t":"t5477","v":"v803088","ll":[75.245,15.258],"vn":"Kundgol (TP)","k":"ಕುಂದಗೋಳ","vk":"ಕುಂದ್ಗೋಳ್ (ಪಟ್ಟಣ ಪಂಚಾಯಿತಿ)","d":"Town with the old Shambulinga temple.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Kurtakoti heritage sites","w":null,"t":"t5470","v":"v602028","ll":[75.52908,15.37487],"vn":"Kurtakoti","k":"","vk":"ಕುರ್ತಕೋಟಿ","d":"","s":"","m":""},{"n":"Lakkundi","w":null,"t":"t5470","v":"v602019","ll":[75.7,15.392],"vn":"Lakkundi","k":"ಲಕ್ಕುಂಡಿ","vk":"ಲಕ್ಕುಂಡಿ","d":"Town of Chalukya and Hoysala temples and stepped wells, near Gadag.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Lakkundi heritage complex","w":null,"t":"t5470","v":"v602019","ll":[75.72907,15.3922],"vn":"Lakkundi","k":"","vk":"ಲಕ್ಕುಂಡಿ","d":"","s":"","m":""},{"n":"Lalitha Mahal Palace","w":null,"t":"t5572","v":"v939292","ll":[76.6881,12.2877],"vn":"Kurubarahalli","k":"ಲಲಿತ ಮಹಲ್ ಅರಮನೆ","vk":"ಕುರುಬರಹಳ್ಳಿ","d":"Palace of 1921 at the foot of Chamundi Hills, now a heritage hotel.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Lotus Mahal","w":null,"t":"t5498","v":"v929107","ll":[76.47139,15.32028],"vn":"Kamalapura","k":"","vk":"ಕಮಲಾಪುರ","d":"","s":"","m":""},{"n":"Madikeri Fort","w":null,"t":"t5566","v":"v617827","ll":[75.73858,12.42105],"vn":"Karnangeri","k":"","vk":"ಕರ್ಣಂಗೇರಿ","d":"","s":"","m":""},{"n":"Mahakuta temple complex","w":null,"t":"t5446","v":"v598739","ll":[75.72443,15.93696],"vn":"Nandikeshwar","k":"","vk":"ನಂದಿಕೇಶ್ವರ","d":"","s":"","m":""},{"n":"Mahanavami Dibba","w":null,"t":"t5498","v":"v929107","ll":[76.47085,15.31596],"vn":"Kamalapura","k":"","vk":"ಕಮಲಾಪುರ","d":"","s":"","m":""},{"n":"Mahmud Gawan Madrasa","w":null,"t":"t5457","v":"v803060","ll":[77.52991,17.91477],"vn":"Bidar (CMC + OG)","k":"","vk":"ಬಿದರ್ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Mahmud Gawan Madrasa, Bidar","w":null,"t":"t5457","v":"v938370","ll":[77.519,17.914],"vn":"Seri Huseni","k":"ಮಹಮೂದ್ ಗವಾನ್ ಮದ್ರಸಾ, ಬೀದರ್","vk":"ಸೇರಿ ಹುಸೇನಿ","d":"Ruined 15th-century Persian-style madrasa with a tall minaret.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Malik-e-Maidan","w":null,"t":"t5449","v":"v803051","ll":[75.70899,16.83172],"vn":"Bijapur (CMC)","k":"","vk":"ವಿಜಯಪುರ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Malkhed Fort","w":null,"t":"t5584","v":"v620493","ll":[77.153,17.198],"vn":"Malkhed (J)","k":"ಮಳಖೇಡ ಕೋಟೆ","vk":"ಮಾಲ್ಖೇಡ್","d":"Ancient Rashtrakuta capital, with a fort on the Kagina river and old temples.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Manjarabad Fort","w":null,"t":"t5553","v":"v614867","ll":[75.7272,12.9447],"vn":"Raxidi Estate","k":"","vk":"ರಕ್ಷಿದಿ ಎಸ್ಟೇಟ್","d":"Star-shaped fort built by Tipu Sultan in 1792, near Sakleshpur.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Maski (Ashoka edict)","w":null,"t":"t7101","v":"v600520","ll":[76.65,15.95],"vn":"Maski","k":"ಮಸ್ಕಿ","vk":"ಮಸ್ಕಿ","d":"Site of a minor rock edict of Ashoka, found in 1915 naming him 'Devanampiya Piyadasi'.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Mayo Hall","w":"w1025","t":"t5542","v":"v803162","ll":[77.61071,12.9741],"vn":"BBMP (M Corp. + OG)","k":"","vk":"ಬಿಬಿಎಂಪಿ","d":"","s":"","m":""},{"n":"Melukote","w":null,"t":"t5548","v":"v614053","ll":[76.648,12.659],"vn":"Melukote","k":"ಮೇಲುಕೋಟೆ","vk":"ಮೇಲುಕೋಟೆ","d":"Hill temple town with the Cheluvanarayana and Yoganarasimha temples, linked to Ramanujacharya.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Mirjan Fort","w":null,"t":"t5485","v":"v603462","ll":[74.43,14.485],"vn":"Mirjan","k":"ಮಿರ್ಜಾನ್ ಕೋಟೆ","vk":"ಮಿರ್ಜಾನ್","d":"16th-century laterite fort near Kumta, built by Queen Chennabhairadevi.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Mudgal Fort","w":null,"t":"t5459","v":"v803063","ll":[76.44,16.01],"vn":"Mudgal (TP)","k":"ಮುದಗಲ್ ಕೋಟೆ","vk":"ಮುದ್ಗಲ್ (ಪಟ್ಟಣ ಪಂಚಾಯಿತಿ)","d":"Hill fort with long walls and gateways, from the Bahmani and Vijayanagara period.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Mysore Palace","w":null,"t":"t5572","v":"v803194","ll":[76.6552,12.3052],"vn":"Mysore (M Corp.)","k":"ಮೈಸೂರು ಅರಮನೆ","vk":"ಮೈಸೂರು (ಮಹಾನಗರ ಪಾಲಿಕೆ)","d":"Wadiyar royal residence and centre of Dasara, lit with lakhs of bulbs on Sundays and festivals.","s":"Oct–Feb. Dasara (Sep–Oct) is grandest, and the palace is lit on Sunday evenings.","m":"110000000111"},{"n":"Nagara Fort","w":null,"t":"t5518","v":"v608032","ll":[75.03459,13.82088],"vn":"Mudugoppa (Nagara)","k":"","vk":"ಮುದುಗೊಪ್ಪ","d":"","s":"","m":""},{"n":"Navalgund","w":null,"t":"t5474","v":"v803085","ll":[75.36,15.56],"vn":"Navalgund (TMC)","k":"ನವಲಗುಂದ","vk":"ನವಲಗುಂಡ್ (ಪುರಸಭೆ)","d":"Town known for its handwoven jamkhana carpets and old temples.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Nuggehalli","w":null,"t":"t5560","v":"v617269","ll":[76.44,12.93],"vn":"Nuggehalli","k":"ನುಗ್ಗೇಹಳ್ಳಿ","vk":"ನುಗ್ಗೆಹಳ್ಳಿ","d":"Hoysala temples of Sadashiva and Lakshminarasimha.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Pattadakal","w":null,"t":"t5446","v":"v598742","ll":[75.8167,15.9482],"vn":"Pattadakall","k":"ಪಟ್ಟದಕಲ್","vk":"ಪಟ್ಟದಕಲ್ಲ್","d":"Chalukya temple complex on the Malaprabha river, a UNESCO World Heritage Site.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Pavagada Fort","w":null,"t":"t5534","v":"v803154","ll":[77.28,14.101],"vn":"Pavagada (TMC)","k":"ಪಾವಗಡ ಕೋಟೆ","vk":"ಪವಾಗದ (ಪುರಸಭೆ)","d":"Hill fort overlooking Pavagada town, near the large Pavagada solar park.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Queen's Bath","w":null,"t":"t5498","v":"v929107","ll":[76.47278,15.31342],"vn":"Kamalapura","k":"","vk":"ಕಮಲಾಪುರ","d":"","s":"","m":""},{"n":"Raichur Fort","w":null,"t":"t5461","v":"v803067","ll":[77.356,16.208],"vn":"Raichur (CMC)","k":"ರಾಯ್ಚೂರ್ ಕೋಟೆ","vk":"ರಾಯ್ಚೂರ್ (ನಗರಸಭೆ)","d":"13th-century fort of the Kakatiyas, with Persian inscriptions and long walls.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Sadashivgad Fort","w":null,"t":"t5478","v":"v602629","ll":[74.13491,14.85399],"vn":"Chitakula (OG)","k":"","vk":"ಚಿಟಕುಲ (ಹೊರವಲಯ)","d":"","s":"","m":""},{"n":"Savanadurga fort","w":null,"t":"t5605","v":"v626038","ll":[77.29209,12.91942],"vn":"Savanadurga State Forest","k":"","vk":"ಸಾವನದುರ್ಗ ರಾಜ್ಯ ಅರಣ್ಯ","d":"","s":"","m":""},{"n":"Savandurga","w":null,"t":"t5605","v":"v626038","ll":[77.293,12.9197],"vn":"Savanadurga State Forest","k":"","vk":"ಸಾವನದುರ್ಗ ರಾಜ್ಯ ಅರಣ್ಯ","d":"Huge monolithic hill near Magadi with a ruined fort and a popular trek.","s":"Oct–Feb. Avoid Mar–May heat and heavy monsoon rain.","m":"110000000111"},{"n":"Shivappa Nayaka Palace","w":null,"t":"t5520","v":"v938630","ll":[75.58329,13.92795],"vn":"Shivamogga","k":"","vk":"ಶಿವಮೊಗ್ಗ","d":"","s":"","m":""},{"n":"Shorapur Fort","w":null,"t":"t5587","v":"v803215","ll":[76.76,16.52],"vn":"Shorapur (TMC)","k":"ಶೋರಾಪುರ ಕೋಟೆ","vk":"ಶೋರಾಪುರ (ಪುರಸಭೆ)","d":"Hill fort of the Beda rulers, linked to Raja Venkatappa Nayaka and the 1858 revolt.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Shravanabelagola","w":null,"t":"t5560","v":"v617422","ll":[76.484,12.859],"vn":"Shravanabelgola (CT)","k":"ಶ್ರವಣಬೆಳಗೋಳ","vk":"ಶ್ರವಣಬೆಳ್ಗೊಳ (ಜನಗಣತಿ ಪಟ್ಟಣ)","d":"Jain pilgrimage site with the 57-foot Gommateshwara (Bahubali) statue on Vindhyagiri hill.","s":"Oct–Feb. The Mahamastakabhisheka is held about every 12 years.","m":"110000000111"},{"n":"Somanathapura (Chennakesava)","w":null,"t":"t5575","v":"v619351","ll":[76.868,12.279],"vn":"Somanathapura","k":"ಸೋಮನಾಥಪುರ","vk":"ಸೋಮನಾಥಪುರ","d":"13th-century Hoysala Chennakesava temple on a star-shaped platform, richly carved.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Srirangapatna","w":null,"t":"t5549","v":"v803167","ll":[76.704,12.414],"vn":"Shrirangapattana (T","k":"ಶ್ರೀರಂಗಪಟ್ಟಣ","vk":"","d":"Island fortress town on the Kaveri, with the Ranganathaswamy Temple, Tipu Sultan's tomb and fort ruins.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Talakadu","w":null,"t":"t5575","v":"v619437","ll":[77.03,12.187],"vn":"Talakadu","k":"ತಲಕಾಡು","vk":"ತಳಕದು","d":"Temple town on the Kaveri once buried under sand, with the Panchalinga darshana held at intervals.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Talikota","w":null,"t":"t7073","v":"v803056","ll":[76.311,16.472],"vn":"Talikota (TMC)","k":"ತಾಳಿಕೋಟೆ","vk":"ತಾಳಿಕೋಟ (ಪುರಸಭೆ)","d":"Town where the Battle of Talikota in 1565 led to the fall of the Vijayanagara empire.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Tipu Sultan's Summer Palace","w":"w1044","t":"t5542","v":"v803162","ll":[77.5736,12.9595],"vn":"BBMP (M Corp. + OG)","k":"ಟಿಪ್ಪು ಸುಲ್ತಾನ್ ಬೇಸಿಗೆ ಅರಮನೆ","vk":"ಬಿಬಿಎಂಪಿ","d":"Wooden Indo-Islamic palace completed in 1791, in the old Bengaluru fort area.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Vidhana Soudha","w":"w1004","t":"t5542","v":"v803162","ll":[77.5907,12.9795],"vn":"BBMP (M Corp. + OG)","k":"ವಿಧಾನ ಸೌಧ","vk":"ಬಿಬಿಎಂಪಿ","d":"Karnataka's legislature building, a granite landmark completed in 1956.","s":"Year-round; Oct–Feb is pleasant.","m":"111111111111"},{"n":"Yadgir Fort","w":null,"t":"t5589","v":"v621297","ll":[77.14,16.77],"vn":"Yadgir(K)(Rural)","k":"ಯಾದಗಿರಿ ಕೋಟೆ","vk":"ಯಾದ್ಗೀರ್ (ಗ್ರಾಮಾಂತರ)","d":"Hill fort overlooking Yadgir town.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Nilgiri Mountain Railway (Ooty station)","w":null,"t":"t5756","v":"v803564","ll":[76.695,11.404],"vn":"Udhagamandalam (M)","k":"","vk":"","d":"UNESCO World Heritage rack railway from Mettupalayam to Ooty, the toy train.","s":"Open all year.","m":"111111111111"},{"n":"Coonoor railway station","w":null,"t":"t5758","v":"v803570","ll":[76.796,11.35],"vn":"Coonoor (M)","k":"","vk":"","d":"Midway stop of the Nilgiri toy train, where it switches from steam to diesel.","s":"Open all year.","m":"111111111111"}]},"coast":{"title":"Beaches","items":[{"n":"Apsarakonda Beach","w":null,"t":"t5487","v":"v603746","ll":[74.44601,14.23537],"vn":"Apsarkonda","k":"","vk":"ಅಪ್ಸರ್ಕೊಂಡ","d":"","s":"Oct–Mar, when it is dry and cooler.","m":"111000000111"},{"n":"Bhatkal Beach","w":null,"t":"t5488","v":"v603837","ll":[74.56563,13.98936],"vn":"Muttalli","k":"","vk":"ಮುತ್ತಲ್ಲಿ","d":"","s":"Oct–Mar, when it is dry and cooler.","m":"111000000111"},{"n":"Byndoor Beach","w":null,"t":"t7066","v":"v608661","ll":[74.63272,13.8718],"vn":"Yedthare","k":"","vk":"ಎಡ್ತಾರೆ","d":"","s":"Oct–Mar, when it is dry and cooler.","m":"111000000111"},{"n":"Delta Beach","w":null,"t":"t7068","v":"v608764","ll":[74.69389,13.44582],"vn":"Kodi","k":"","vk":"ಕೋಡಿ","d":"","s":"Oct–Mar, when it is dry and cooler.","m":"111000000111"},{"n":"Devbagh Beach","w":null,"t":"t5478","v":"v602577","ll":[74.11981,14.84475],"vn":"Majali","k":"","vk":"ಮಜಾಲಿ","d":"","s":"Oct–Mar, when it is dry and cooler.","m":"111000000111"},{"n":"Dhareshwar Beach","w":null,"t":"t5485","v":"v603485","ll":[74.40217,14.38437],"vn":"Kadekodi","k":"","vk":"ಕಡೆಕೋಡಿ","d":"","s":"Oct–Mar, when it is dry and cooler.","m":"111000000111"},{"n":"Half Moon Beach","w":null,"t":"t5485","v":"v603419","ll":[74.33094,14.51797],"vn":"Gokarn","k":"","vk":"ಗೋಕರ್ನ್","d":"","s":"Oct–Mar, when it is dry and cooler.","m":"111000000111"},{"n":"Honnavar Beach","w":null,"t":"t5487","v":"v603738","ll":[74.4324,14.3159],"vn":"Karki","k":"","vk":"ಕರ್ಕಿ","d":"","s":"Oct–Mar, when it is dry and cooler.","m":"111000000111"},{"n":"Karwar Beach","w":null,"t":"t5478","v":"v803090","ll":[74.12,14.813],"vn":"Karwar (CMC + OG)","k":"ಕಾರವಾರ ಬೀಚ್","vk":"ಕಾರವಾರ (ನಗರಸಭೆ)","d":"Beach town at the mouth of the Kali river, near Devbagh.","s":"Oct–Mar. The sea is rough Jun–Aug and swimming is unsafe.","m":"111000000111"},{"n":"Kasarkod Eco Beach, Honnavar","w":null,"t":"t5487","v":"vx27779","ll":[74.414,14.282],"vn":"Kasarkod","k":"ಕಾಸರಕೋಡ್ ಬೀಚ್","vk":"ಕಾಸರ್ಕೋಡ್","d":"Quiet beach near Honnavar on the Uttara Kannada coast.","s":"Oct–Mar. The sea is rough Jun–Aug and swimming is unsafe.","m":"111000000111"},{"n":"Kaup Beach","w":null,"t":"t7067","v":"v608832","ll":[74.7484,13.23068],"vn":"Padu","k":"","vk":"ಪಡು","d":"","s":"Oct–Mar, when it is dry and cooler.","m":"111000000111"},{"n":"Kaup Beach & Lighthouse","w":null,"t":"t7067","v":"v608832","ll":[74.747,13.216],"vn":"Padu","k":"ಕಾಪು ಬೀಚ್","vk":"ಪಡು","d":"Beach with a century-old lighthouse and rock formations.","s":"Oct–Mar. The sea is rough Jun–Aug and swimming is unsafe.","m":"111000000111"},{"n":"Kodi Beach, Kundapura","w":null,"t":"t7068","v":"v608764","ll":[74.683,13.615],"vn":"Kodi","k":"ಕೋಡಿ ಬೀಚ್","vk":"ಕೋಡಿ","d":"Long beach where the Panchagangavali river meets the Arabian Sea at Kundapura.","s":"Oct–Mar. The sea is rough Jun–Aug and swimming is unsafe.","m":"111000000111"},{"n":"Kodi Bengre Beach","w":null,"t":"t5523","v":"v608786","ll":[74.69533,13.42872],"vn":"Tonse West","k":"","vk":"ಟಾನ್ಸ್ ಪಶ್ಚಿಮ","d":"","s":"Oct–Mar, when it is dry and cooler.","m":"111000000111"},{"n":"Kudle Beach","w":null,"t":"t5485","v":"v603419","ll":[74.31586,14.52845],"vn":"Gokarn","k":"","vk":"ಗೋಕರ್ನ್","d":"","s":"Oct–Mar, when it is dry and cooler.","m":"111000000111"},{"n":"Kundapura Kodi Beach","w":null,"t":"t5522","v":"v803139","ll":[74.69089,13.63216],"vn":"Kundapura (TMC)","k":"","vk":"ಕುಂದಾಪುರ (ಪುರಸಭೆ)","d":"","s":"Oct–Mar, when it is dry and cooler.","m":"111000000111"},{"n":"Malpe Beach","w":null,"t":"t5523","v":"v938677","ll":[74.704,13.349],"vn":"Kodavuru","k":"ಮಲ್ಪೆ ಬೀಚ್","vk":"ಕೊಡವೂರು","d":"Udupi's port beach, and the starting point for boats to St Mary's Island.","s":"Oct–Mar. The sea is rough Jun–Aug and swimming is unsafe.","m":"111000000111"},{"n":"Maravanthe Beach","w":null,"t":"t7066","v":"v608672","ll":[74.634,13.715],"vn":"Maravanthe","k":"ಮರವಂತೆ ಬೀಚ್","vk":"ಮರವಂತೆ","d":"Beach where the highway runs between the Arabian Sea and the Souparnika river.","s":"Oct–Mar. The sea is rough Jun–Aug and swimming is unsafe.","m":"111000000111"},{"n":"Mattu Beach","w":null,"t":"t7067","v":"v608820","ll":[74.72968,13.27113],"vn":"Mattu","k":"","vk":"ಮತ್ತು","d":"","s":"Oct–Mar, when it is dry and cooler.","m":"111000000111"},{"n":"Padubidri Beach","w":null,"t":"t7067","v":"v608858","ll":[74.76,13.141],"vn":"Nadsal (CT)","k":"ಪಡುಬಿದ್ರಿ ಬೀಚ್","vk":"ನಡ್ಸಲ್ (ಜನಗಣತಿ ಪಟ್ಟಣ)","d":"Blue Flag certified beach on the Udupi coast.","s":"Oct–Mar. The sea is rough Jun–Aug and swimming is unsafe.","m":"111000000111"},{"n":"Panambur Beach","w":null,"t":"t5561","v":"v938804","ll":[74.81,12.944],"vn":"54 Panamburu","k":"ಪಣಂಬೂರು ಬೀಚ್","vk":"54 ಪನಂಬೂರು","d":"Mangaluru's main city beach, known for water sports and its kite festival.","s":"Oct–Mar. The sea is rough Jun–Aug and swimming is unsafe.","m":"111000000111"},{"n":"Rabindranath Tagore Beach","w":null,"t":"t5478","v":"v803090","ll":[74.12624,14.81635],"vn":"Karwar (CMC + OG)","k":"","vk":"ಕಾರವಾರ (ನಗರಸಭೆ)","d":"","s":"Oct–Mar, when it is dry and cooler.","m":"111000000111"},{"n":"Sasihithlu Beach","w":null,"t":"t7198","v":"v617435","ll":[74.78525,13.033],"vn":"Sasihithlu","k":"","vk":"ಶಶಿಹಿತ್ಲು","d":"","s":"Oct–Mar, when it is dry and cooler.","m":"111000000111"},{"n":"Someshwar Beach, Ullal","w":null,"t":"t5561","v":"v617517","ll":[74.841,12.797],"vn":"Someshwar (CT)","k":"ಸೋಮೇಶ್ವರ ಬೀಚ್","vk":"ಸೋಮೇಶ್ವರ (ಜನಗಣತಿ ಪಟ್ಟಣ)","d":"Rocky beach and temple at Ullal, near Mangaluru.","s":"Oct–Mar. The sea is rough Jun–Aug and swimming is unsafe.","m":"111000000111"},{"n":"Someshwara Beach","w":null,"t":"t5561","v":"v617517","ll":[74.85554,12.78537],"vn":"Someshwar (CT)","k":"","vk":"ಸೋಮೇಶ್ವರ (ಜನಗಣತಿ ಪಟ್ಟಣ)","d":"","s":"Oct–Mar, when it is dry and cooler.","m":"111000000111"},{"n":"Someshwara Beach","w":null,"t":"t7065","v":"v608867","ll":[75.06753,13.49077],"vn":"Nadpalu","k":"","vk":"ನಡ್ಪಾಲು","d":"","s":"Oct–Mar, when it is dry and cooler.","m":"111000000111"},{"n":"St. Mary's Island","w":null,"t":"t5523","v":"v608860","ll":[74.74851,13.33708],"vn":"Moodanidambur (OG)","k":"","vk":"ಮೂಡನಿದಂಬೂರ್ (ಹೊರವಲಯ)","d":"","s":"Oct–Mar, when it is dry and cooler.","m":"111000000111"},{"n":"Surathkal Beach","w":null,"t":"t5561","v":"v938798","ll":[74.80535,12.99024],"vn":"50 Idya","k":"","vk":"50 ಇದ್ಯಾ","d":"","s":"Oct–Mar, when it is dry and cooler.","m":"111000000111"},{"n":"Tadadi Beach","w":null,"t":"t5485","v":"v603419","ll":[74.35358,14.52544],"vn":"Gokarn","k":"","vk":"ಗೋಕರ್ನ್","d":"","s":"Oct–Mar, when it is dry and cooler.","m":"111000000111"},{"n":"Tannirbhavi Beach","w":null,"t":"t5561","v":"v938805","ll":[74.813,12.918],"vn":"55 Tanneerubavi","k":"ತಣ್ಣೀರುಬಾವಿ ಬೀಚ್","vk":"55 ತಣ್ಣೀರುಬಾವಿ","d":"Beach and tree park on the Mangaluru coast.","s":"Oct–Mar. The sea is rough Jun–Aug and swimming is unsafe.","m":"111000000111"},{"n":"Trasi Beach","w":null,"t":"t7066","v":"v608673","ll":[74.64456,13.692],"vn":"Hadavu","k":"","vk":"ಹದವು","d":"","s":"Oct–Mar, when it is dry and cooler.","m":"111000000111"},{"n":"Ullal Beach","w":null,"t":"t5561","v":"v803182","ll":[74.84594,12.81812],"vn":"Ullal (TMC)","k":"","vk":"ಉಲ್ಲಾಲ್ (ಪುರಸಭೆ)","d":"","s":"Oct–Mar, when it is dry and cooler.","m":"111000000111"}]},"hills":{"title":"Hill stations & scenic towns","items":[{"n":"Agumbe","w":null,"t":"t5519","v":"v608286","ll":[75.0905,13.5027],"vn":"Talluru","k":"ಆಗುಂಬೆ","vk":"ತಲ್ಲೂರು","d":"Rainforest village known for sunsets and nearby waterfalls, one of India's wettest places.","s":"Oct–Feb for sunsets. Jun–Sep has heavy rain.","m":"110000000111"},{"n":"Alur","w":null,"t":"t5557","v":"v803175","ll":[75.99358,12.97883],"vn":"Alur (TP)","k":"","vk":"ಆಲೂರ್ (ಪಟ್ಟಣ ಪಂಚಾಯಿತಿ)","d":"","s":"","m":""},{"n":"Belur","w":null,"t":"t5554","v":"v803172","ll":[75.865,13.1625],"vn":"Belur (TMC)","k":"ಬೇಲೂರ್","vk":"ಬೇಲೂರ್ (ಪುರಸಭೆ)","d":"Chennakeshava Temple, a Hoysala masterpiece with richly carved pillars and bracket figures.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"BR Hills","w":null,"t":"t5578","v":"v619798","ll":[77.1386,11.9939],"vn":"Biligiriranganabetta","k":"ಬಿಆರ್ ಬೆಟ್ಟ","vk":"ಬಿಳಿಗಿರಿರಂಗನಬೆಟ್ಟ","d":"Biligiriranga hills, where the Western and Eastern Ghats meet, with forest and a hilltop temple.","s":"Oct–Feb; Mar–May for wildlife.","m":"111110000111"},{"n":"Chikkamagaluru","w":null,"t":"t5530","v":"v938946","ll":[75.772,13.3161],"vn":"Basavanahalli","k":"ಚಿಕ್ಕಮಗಳೂರು","vk":"ಬಸವನಹಳ್ಳಿ","d":"Coffee country and base for Mullayanagiri, Baba Budangiri and nearby waterfalls.","s":"Oct–Feb for clear views; Jun–Sep for misty green hills.","m":"110001111111"},{"n":"Dandeli","w":null,"t":"t7064","v":"v803089","ll":[74.62,15.25],"vn":"Dandeli (CMC)","k":"ದಂಡೇಲಿ","vk":"ದಂಡೇಲಿ (ನಗರಸಭೆ)","d":"Forest town on the Kali river, known for rafting and the Dandeli wildlife sanctuary.","s":"Oct–Feb. Rafting depends on river flow after the monsoon.","m":"110000000111"},{"n":"Joida","w":null,"t":"t5479","v":"v602726","ll":[74.48507,15.16455],"vn":"Joida","k":"","vk":"ಜೋಯಿದಾ","d":"","s":"","m":""},{"n":"Kalasa","w":null,"t":"t7194","v":"v609898","ll":[75.35824,13.23222],"vn":"Kalasa","k":"","vk":"ಕಲಸ","d":"","s":"","m":""},{"n":"Kemmangundi","w":null,"t":"t5528","v":"v609341","ll":[75.7568,13.5453],"vn":"Thigada","k":"ಕೆಮ್ಮಂಗುಂಡಿ","vk":"ತಿಗದ","d":"Hill station in the Baba Budan range with viewpoints, gardens and Hebbe Falls.","s":"Oct–Feb for clear views; Jun–Sep for misty green hills.","m":"110001111111"},{"n":"Koppa","w":null,"t":"t5526","v":"v609002","ll":[75.3634,13.53321],"vn":"Koppa (Rural)","k":"","vk":"ಕೊಪ್ಪ (ಗ್ರಾಮಾಂತರ)","d":"","s":"","m":""},{"n":"Kushalnagar","w":null,"t":"t5567","v":"v617984","ll":[75.96144,12.45855],"vn":"Mullusoge","k":"","vk":"ಮುಳ್ಳುಸೋಗೆ","d":"","s":"","m":""},{"n":"Madikeri (Coorg)","w":null,"t":"t5566","v":"v617827","ll":[75.7382,12.4244],"vn":"Karnangeri","k":"ಮಡಿಕೇರಿ","vk":"ಕರ್ಣಂಗೇರಿ","d":"Hill town and capital of Kodagu, with coffee estates, Raja's Seat and misty viewpoints.","s":"Oct–Mar. Jun–Sep is very wet.","m":"111000000111"},{"n":"Mudigere","w":null,"t":"t5531","v":"v803150","ll":[75.64192,13.13333],"vn":"Mudigere (TP)","k":"","vk":"ಮುಡಿಗೆರೆ (ಪಟ್ಟಣ ಪಂಚಾಯಿತಿ)","d":"","s":"","m":""},{"n":"Sagara","w":null,"t":"t5515","v":"v938616","ll":[75.02639,14.1665],"vn":"Kothavalakatte","k":"","vk":"ಕೊಠಾವಲಕಟ್ಟೆ","d":"","s":"","m":""},{"n":"Sakleshpur","w":null,"t":"t5553","v":"v803171","ll":[75.785,12.944],"vn":"Sakleshpur (TMC)","k":"ಸಕ್ಲೇಶಪುರ","vk":"ಸಕ್ಲೇಶಪುರ (ಪುರಸಭೆ)","d":"Coffee and spice town in the Western Ghats, with misty ghat roads and the Manjarabad fort.","s":"Oct–Feb for clear views; Jun–Sep for misty green hills.","m":"110001111111"},{"n":"Sirsi","w":null,"t":"t5483","v":"v803094","ll":[74.83886,14.61924],"vn":"Sirsi (CMC)","k":"","vk":"ಸಿರ್ಸಿ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Somwarpet","w":null,"t":"t5567","v":"v803188","ll":[75.84669,12.59719],"vn":"Somvarpet (TP)","k":"","vk":"ಸೋಮವಾರ್ಪೇಟ್ (ಪಟ್ಟಣ ಪಂಚಾಯಿತಿ)","d":"","s":"","m":""},{"n":"Sringeri","w":null,"t":"t5525","v":"v803143","ll":[75.2525,13.4192],"vn":"Sringeri (TP)","k":"ಶೃಂಗೇರಿ","vk":"ಶೃಂಗೇರಿ (ಪಟ್ಟಣ ಪಂಚಾಯಿತಿ)","d":"Seat of the Sringeri Sharada Peetham founded by Adi Shankaracharya, beside the Tunga river.","s":"Oct–Feb. Navaratri (Sep–Oct) is festive.","m":"110000000111"},{"n":"Thirthahalli","w":null,"t":"t5519","v":"v608213","ll":[75.22603,13.68342],"vn":"Surali Bale Bailu","k":"","vk":"ಸುರಳಿ ಬಾಲೆ ಬೈಲು","d":"","s":"","m":""},{"n":"Virajpet","w":null,"t":"t5568","v":"v803190","ll":[75.80334,12.19727],"vn":"Virajpet (TP)","k":"","vk":"ವಿರಾಜಪೇಟ್ (ಪಟ್ಟಣ ಪಂಚಾಯಿತಿ)","d":"","s":"","m":""},{"n":"Yellapur","w":null,"t":"t5481","v":"v803092","ll":[74.71208,14.96344],"vn":"Yellapur (TP)","k":"","vk":"ಯಲ್ಲಾಪುರ (ಪಟ್ಟಣ ಪಂಚಾಯಿತಿ)","d":"","s":"","m":""},{"n":"Ooty","w":null,"t":"t5756","v":"v803564","ll":[76.695,11.4102],"vn":"Udhagamandalam (M)","k":"","vk":"","d":"Udhagamandalam, the Queen of Hill Stations: lake, botanical garden and the Nilgiri toy train.","s":"Best Oct–Jun. Dec–Feb is cold and clear, Apr–May is the busy summer season.","m":"111111000111"},{"n":"Coonoor","w":null,"t":"t5758","v":"v803570","ll":[76.7959,11.353],"vn":"Coonoor (M)","k":"","vk":"","d":"Quieter Nilgiri town with Sim's Park, Dolphin's Nose and tea estates.","s":"Best Oct–Jun. Dec–Feb is cold and clear.","m":"111111000111"},{"n":"Kotagiri","w":null,"t":"t5757","v":"v803565","ll":[76.8616,11.4218],"vn":"Kotagiri (TP)","k":"","vk":"","d":"Oldest Nilgiri hill station, with Catherine Falls and Kodanad viewpoint.","s":"Best Oct–Jun.","m":"111111000111"},{"n":"Gudalur","w":null,"t":"t5755","v":"v803560_2","ll":[76.497,11.503],"vn":"Gudalur (M)","k":"","vk":"","d":"Gateway town between Ooty, Mudumalai and Wayanad, surrounded by tea and forest.","s":"Best Oct–May.","m":"111110000111"},{"n":"Masinagudi","w":null,"t":"t5756","v":"v635087","ll":[76.642,11.568],"vn":"Masinagudi","k":"","vk":"","d":"Village at the foot of the Nilgiris on the edge of Mudumalai, reached by the 36 hairpin bends from Ooty.","s":"Best Oct–May.","m":"111110000111"},{"n":"Kodaikanal","w":null,"t":"t5766","v":"v803595","ll":[77.4892,10.2381],"vn":"Kodaikanal (M)","k":"","vk":"","d":"Princess of Hill Stations in the Palani Hills: star-shaped lake, Coaker's Walk and pine forests.","s":"Best Apr–Jun, Sep–Oct.","m":"000111001100"},{"n":"Poombarai","w":null,"t":"t5766","v":"v635442","ll":[77.39,10.23],"vn":"Mannavanur","k":"","vk":"","d":"Terraced hill village above Kodaikanal with an ancient Murugan temple.","s":"Best Oct–May.","m":"111110000111"},{"n":"Valparai","w":null,"t":"t5900","v":"v804010","ll":[76.955,10.327],"vn":"Valparai (M)","k":"","vk":"","d":"Tea town in the Anamalai Hills reached by 40 hairpin bends, with lion-tailed macaques.","s":"Best Sep–May.","m":"111110001111"},{"n":"Topslip","w":null,"t":"t5900","v":"vxTN5267","ll":[76.84,10.45],"vn":"Rf","k":"","vk":"","d":"Forest camp in Anamalai Tiger Reserve with elephant camp and safaris.","s":"Best Oct–May.","m":"111110000111"},{"n":"Meghamalai","w":null,"t":"t5846","v":"v641167","ll":[77.4,9.69],"vn":"Andipatti","k":"","vk":"","d":"High Wavy Mountains: misty tea estates and dams above Theni.","s":"Best Sep–May.","m":"111110001111"},{"n":"Yercaud","w":null,"t":"t5741","v":"v634158","ll":[78.2097,11.7753],"vn":"Yercaud (CT)","k":"","vk":"","d":"Jewel of the South in the Shevaroy Hills near Salem, with a lake and coffee estates.","s":"Best Oct–Jun.","m":"111111000111"},{"n":"Kolli Hills","w":null,"t":"t6625","v":"v634622","ll":[78.34,11.26],"vn":"Valavanthinadu","k":"","vk":"","d":"70 hairpin bends lead to this plateau near Namakkal, with the Agaya Gangai falls.","s":"Best Oct–Mar.","m":"111000000111"},{"n":"Yelagiri","w":null,"t":"t5720","v":"v631076","ll":[78.639,12.581],"vn":"Elagiri Hills","k":"","vk":"","d":"Small hill station with 14 hairpin bends near Vellore, popular for paragliding and treks.","s":"Best Oct–Mar.","m":"111000000111"},{"n":"Courtallam","w":null,"t":"t5873","v":"v803849","ll":[77.278,8.932],"vn":"Courtalam (TP)","k":"","vk":"","d":"Spa town of waterfalls at the foot of the Western Ghats, busiest in the Jun–Sep season.","s":"Best Jun–Sep.","m":"000001111000"},{"n":"Munnar","w":null,"t":"t5664","v":"v628054","ll":[77.0595,10.0889],"vn":"Kannan Devan Hills","k":"","vk":"","d":"Kerala's best-known hill station, surrounded by tea gardens, near Anamudi and Eravikulam.","s":"Best Sep–May.","m":"111110001111"},{"n":"Marayoor","w":null,"t":"t5664","v":"v628049","ll":[77.16,10.27],"vn":"Marayoor","k":"","vk":"","d":"Rain-shadow valley north of Munnar with sandalwood forest, dolmens and jaggery.","s":"Best Sep–May.","m":"111110001111"},{"n":"Kanthalloor","w":null,"t":"t5664","v":"v628050","ll":[77.19,10.24],"vn":"Keezhanthoor","k":"","vk":"","d":"Fruit-growing village above Marayoor with apples, plums and strawberries.","s":"Best Sep–May.","m":"111110001111"},{"n":"Vattavada","w":null,"t":"t5664","v":"v628053","ll":[77.26,10.18],"vn":"Vattavada","k":"","vk":"","d":"Terraced vegetable village near the Tamil Nadu border, one of Kerala's highest.","s":"Best Sep–May.","m":"111110001111"},{"n":"Vagamon","w":null,"t":"t5667","v":"v628103","ll":[76.905,9.686],"vn":"Vagamon","k":"","vk":"","d":"Rolling meadows, pine forest and paragliding in Idukki.","s":"Best Sep–May.","m":"111110001111"},{"n":"Peermade","w":null,"t":"t5667","v":"v628107","ll":[77.027,9.576],"vn":"Peerumade","k":"","vk":"","d":"Plantation town on the road to Thekkady.","s":"Best Sep–May.","m":"111110001111"},{"n":"Kuttikkanam","w":null,"t":"t5667","v":"v628107","ll":[77.0,9.58],"vn":"Peerumade","k":"","vk":"","d":"Tea and cardamom hill town near Peermade with the old Ammachi Kottaram palace.","s":"Best Sep–May.","m":"111110001111"},{"n":"Thekkady","w":null,"t":"t5667","v":"v628110","ll":[77.16,9.6],"vn":"Kumily","k":"","vk":"","d":"Spice town at the gate of Periyar Tiger Reserve, with boat rides on the lake.","s":"Best Oct–Mar.","m":"111000000111"},{"n":"Nelliampathy","w":null,"t":"t5650","v":"v627676","ll":[76.69,10.535],"vn":"Nelliyampathy","k":"","vk":"","d":"Hairpin-bend hill station above Palakkad with orange farms and viewpoints.","s":"Best Sep–Mar.","m":"111000001111"},{"n":"Vythiri","w":null,"t":"t5637","v":"v627335","ll":[76.04,11.55],"vn":"Kunnathidavaka","k":"","vk":"","d":"Wayanad hill town at the top of the Thamarassery ghat, close to Lakkidi viewpoint.","s":"Best Sep–May.","m":"111110001111"},{"n":"Lakkidi","w":null,"t":"t5637","v":"v627335","ll":[76.03,11.52],"vn":"Kunnathidavaka","k":"","vk":"","d":"Gateway of Wayanad at the top of the nine hairpin bends of the Thamarassery ghat.","s":"Best Sep–May.","m":"111110001111"},{"n":"Elappara","w":null,"t":"t5667","v":"v628105","ll":[76.98,9.63],"vn":"Elappara","k":"","vk":"","d":"Tea town between Vagamon and Peermade.","s":"Best Sep–May.","m":"111110001111"},{"n":"Idukki (Painavu)","w":null,"t":"t5942","v":"v628099","ll":[76.97,9.85],"vn":"Idukki","k":"","vk":"","d":"Hill district headquarters near the Idukki arch dam.","s":"Best Sep–Mar.","m":"111000001111"}]},"peaks":{"title":"Hills & treks","items":[{"n":"Aland hills","w":null,"t":"t5580","v":"v620024","ll":[76.56785,17.56327],"vn":"Aland (Rural)","k":"","vk":"ಆಲಂದ್ (ಗ್ರಾಮಾಂತರ)","d":"","s":"","m":""},{"n":"Antaragange","w":null,"t":"t5591","v":"v622006","ll":[78.158,13.128],"vn":"Tamaka","k":"ಅಂತರಗಂಗೆ","vk":"ತಮಕ","d":"Cave hill near Kolar with a spring that flows all year into a tank.","s":"Oct–Feb. Avoid Jun–Sep (leeches and slippery trails).","m":"110000000111"},{"n":"Avalabetta","w":null,"t":"t5596","v":"v623540","ll":[77.73,13.5],"vn":"Avalagurki","k":"ಅವಲಬೆಟ್ಟ","vk":"ಅವಳಗುರ್ಕಿ","d":"Hill with a Lakshmi Narasimha temple near Chikkaballapura.","s":"Oct–Feb. Avoid Jun–Sep (leeches and slippery trails).","m":"110000000111"},{"n":"Avathi Betta","w":null,"t":"t5603","v":"v625359","ll":[77.72586,13.29641],"vn":"Avathi","k":"","vk":"ಅವತಿ","d":"","s":"","m":""},{"n":"Baba Budangiri","w":null,"t":"t5530","v":"v609690","ll":[75.75,13.445],"vn":"Bisagnimutt","k":"ಬಾಬಾ ಬುಡನ್‌ಗಿರಿ","vk":"ಬಿಸಾಗ್ನಿಮುಟ್ಟ್","d":"Hill revered by Hindus and Muslims, with the Dattatreya Peetha cave shrine.","s":"Oct–Feb. Jun–Sep is misty and slippery.","m":"110000000111"},{"n":"Bidar plateau viewpoints","w":null,"t":"t5457","v":"v803060","ll":[77.52834,17.91798],"vn":"Bidar (CMC + OG)","k":"","vk":"ಬಿದರ್ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Bisle Ghat viewpoints","w":null,"t":"t5553","v":"v615001","ll":[75.69426,12.71068],"vn":"Arini","k":"","vk":"ಅರಿಣಿ","d":"","s":"","m":""},{"n":"Brahmagiri Hill","w":null,"t":"t5566","v":"v617795","ll":[75.49075,12.38686],"vn":"Cherangala","k":"","vk":"ಚೇರಂಗಳ","d":"","s":"","m":""},{"n":"Channarayana Durga","w":null,"t":"t5536","v":"v611035","ll":[77.20867,13.59774],"vn":"Channarayanadurga","k":"","vk":"ಚನ್ನರಾಯಣದುರ್ಗ","d":"","s":"","m":""},{"n":"Devaramane","w":null,"t":"t5526","v":"v608981","ll":[75.29454,13.50947],"vn":"Yadadanti","k":"","vk":"ಯಡದಂತಿ","d":"","s":"","m":""},{"n":"Devarayanadurga","w":null,"t":"t5537","v":"v611374","ll":[77.209,13.364],"vn":"Devarayanadurga","k":"ದೇವರಾಯನದುರ್ಗ","vk":"ದೇವರಾಯನದುರ್ಗ","d":"Hill with temples and a hill fort near Tumakuru.","s":"Oct–Feb. Avoid Jun–Sep (leeches and slippery trails).","m":"110000000111"},{"n":"Ettina Bhuja","w":null,"t":"t5531","v":"v610017","ll":[75.56564,12.98044],"vn":"Byrapura","k":"","vk":"ಬೈರಾಪುರ","d":"","s":"","m":""},{"n":"Gudibanda Fort Hill","w":null,"t":"t5595","v":"v623310","ll":[77.57708,13.658],"vn":"Hudugur","k":"","vk":"ಹುಡುಗುರ್","d":"","s":"","m":""},{"n":"Handigundi Betta","w":null,"t":"t5606","v":"v626157","ll":[77.31526,12.72632],"vn":"Handigundi State Forest","k":"","vk":"ಹಂದಿಗುಂಡಿ ರಾಜ್ಯ ಅರಣ್ಯ","d":"","s":"","m":""},{"n":"Hemakuta Hill","w":null,"t":"t5498","v":"v604731","ll":[76.45997,15.33434],"vn":"Hampi","k":"","vk":"ಹಂಪಿ","d":"","s":"","m":""},{"n":"Himavad Gopalaswamy Betta","w":null,"t":"t5576","v":"v619556","ll":[76.58038,11.72059],"vn":"Berambadi State Forest","k":"","vk":"ಬೇರಂಬಾಡಿ ರಾಜ್ಯ ಅರಣ್ಯ","d":"","s":"","m":""},{"n":"Igguthappa Betta","w":null,"t":"t5566","v":"v617845","ll":[75.62756,12.28988],"vn":"Nelji","k":"","vk":"ನೆಲ್ಜಿ","d":"","s":"","m":""},{"n":"Jamboti Hills","w":null,"t":"t5439","v":"v597826","ll":[74.36823,15.69059],"vn":"Jamboti","k":"","vk":"ಜಂಬೋಟಿ","d":"","s":"","m":""},{"n":"Jogimatti Hills","w":null,"t":"t5505","v":"v605616","ll":[76.43,14.11],"vn":"Kenne Hadlu","k":"ಜೋಗಿಮಟ್ಟಿ","vk":"ಕೆನ್ನೆ ಹಡ್ಲು","d":"Forested hill reserve near Chitradurga with a cooler climate and views.","s":"Oct–Feb. Avoid Jun–Sep (leeches and slippery trails).","m":"110000000111"},{"n":"Kaiga hills","w":null,"t":"t5478","v":"v602610","ll":[74.44585,14.85417],"vn":"Kaiga","k":"","vk":"ಕೈಗಾ","d":"","s":"","m":""},{"n":"Kaiwara Betta","w":null,"t":"t5600","v":"v624597","ll":[78.00882,13.35497],"vn":"Chapura","k":"","vk":"ಚಾಪುರಾ","d":"","s":"","m":""},{"n":"Karighatta","w":null,"t":"t5549","v":"v614239","ll":[76.7196,12.42509],"vn":"Kallikoppalu","k":"","vk":"ಕಲ್ಲಿಕೊಪ್ಪಲು","d":"","s":"","m":""},{"n":"Kavala Caves hill","w":null,"t":"t5479","v":"v602710","ll":[74.60704,15.09578],"vn":"Kavale","k":"","vk":"ಕವಳೆ","d":"","s":"","m":""},{"n":"Kavaledurga","w":null,"t":"t5519","v":"v608180","ll":[75.13,13.7213],"vn":"Kavaledurga","k":"ಕವಲೆದುರ್ಗ","vk":"ಕವಲೆದುರ್ಗ","d":"Hill fort in the Western Ghats with a ruined temple and wide forest views.","s":"Oct–Feb. Avoid Mar–May heat and heavy monsoon rain.","m":"110000000111"},{"n":"Kittur hills","w":null,"t":"t7043","v":"v598110","ll":[74.78789,15.59933],"vn":"Kittur","k":"","vk":"ಕಿತ್ತೂರ್","d":"","s":"","m":""},{"n":"Kodachadri","w":null,"t":"t5515","v":"v607361","ll":[74.866,13.863],"vn":"Valur","k":"ಕೊಡಚಾದ್ರಿ","vk":"ವಾಲೂರ್","d":"Peak of about 1,343 m in the Western Ghats above Kollur, with a popular trek.","s":"Oct–Feb. Avoid Jun–Sep (leeches and slippery trails).","m":"110000000111"},{"n":"Kotebetta","w":null,"t":"t5566","v":"v923911","ll":[75.75755,12.53652],"vn":"Avandi","k":"","vk":"ಅವಂದಿ","d":"","s":"","m":""},{"n":"Kumara Parvata","w":null,"t":"t5567","v":"v617918","ll":[75.684,12.674],"vn":"Kumaralli","k":"ಕುಮಾರ ಪರ್ವತ","vk":"ಕುಮಾರಲ್ಲಿ","d":"Challenging trek to a peak of about 1,700 m near Kukke Subramanya.","s":"Oct–Feb. Avoid Jun–Sep (leeches and slippery trails).","m":"110000000111"},{"n":"Kumaraswamy Betta","w":null,"t":"t5500","v":"v803114","ll":[76.91678,15.1534],"vn":"Bellary (M Corp.)","k":"","vk":"ಬಳ್ಳಾರಿ (ಮಹಾನಗರ ಪಾಲಿಕೆ)","d":"","s":"","m":""},{"n":"Kundadri Hill","w":null,"t":"t5519","v":"v608299","ll":[75.17478,13.55651],"vn":"Kunda","k":"","vk":"ಕುಂದ","d":"","s":"","m":""},{"n":"Kunti Betta","w":null,"t":"t5548","v":"v614189","ll":[76.69826,12.50824],"vn":"Pandavapura (Hirode) Rural","k":"","vk":"ಪಾಂಡವಪುರ ಗ್ರಾಮಾಂತರ","d":"","s":"","m":""},{"n":"Madhugiri Fort","w":null,"t":"t5535","v":"v803155","ll":[77.2085,13.6607],"vn":"Madhugiri (TMC)","k":"ಮಧುಗಿರಿ ಕೋಟೆ","vk":"ಮಧುಗಿರಿ (ಪುರಸಭೆ)","d":"Fort on a huge monolithic hill, said to be among the largest in Asia.","s":"Oct–Feb. Avoid Mar–May heat and heavy monsoon rain.","m":"110000000111"},{"n":"Makalidurga","w":null,"t":"t5602","v":"v624970","ll":[77.5015,13.43287],"vn":"Sonnenahalli","k":"","vk":"ಸೊನ್ನೇನಹಳ್ಳಿ","d":"","s":"","m":""},{"n":"Male Mahadeshwara Hills","w":null,"t":"t5579","v":"v619852","ll":[77.2949,12.14663],"vn":"Alagumole","k":"","vk":"ಅಲಗುಮೊಳೆ","d":"","s":"","m":""},{"n":"Mandalpatti","w":null,"t":"t5566","v":"v938971","ll":[75.723,12.489],"vn":"Niduvattu","k":"ಮಂದಲಪಟ್ಟಿ","vk":"ನೀಡುವತ್ತು","d":"Grassy viewpoint in Kodagu, reached by a jeep track.","s":"Oct–Feb. Avoid Jun–Sep (leeches and slippery trails).","m":"110000000111"},{"n":"Manjarabad hill region","w":null,"t":"t5553","v":"v614902","ll":[75.75806,12.91733],"vn":"Kalagane","k":"","vk":"ಕಳಗಣೆ","d":"","s":"","m":""},{"n":"Matanga Hill","w":null,"t":"t5498","v":"v604732","ll":[76.46838,15.33157],"vn":"Nimbapura","k":"","vk":"ನಿಂಬಾಪುರ","d":"","s":"","m":""},{"n":"Melukote Yoganarasimha hill","w":null,"t":"t5548","v":"v614053","ll":[76.6462,12.66781],"vn":"Melukote","k":"","vk":"ಮೇಲುಕೋಟೆ","d":"","s":"","m":""},{"n":"Mullayanagiri","w":null,"t":"t5530","v":"v609729","ll":[75.722,13.392],"vn":"Aralaguppe","k":"ಮುಳ್ಳಯ್ಯನಗಿರಿ","vk":"ಅರಳಗುಪ್ಪೆ","d":"Karnataka's highest peak at about 1,930 m, in the Baba Budan range.","s":"Oct–Feb. Jun–Sep is misty and slippery.","m":"110000000111"},{"n":"Nagara Fort hill","w":null,"t":"t5518","v":"v608032","ll":[75.03286,13.82368],"vn":"Mudugoppa (Nagara)","k":"","vk":"ಮುದುಗೊಪ್ಪ","d":"","s":"","m":""},{"n":"Nandi Hills","w":null,"t":"t5596","v":"v623621","ll":[77.6835,13.3702],"vn":"Nandi Hills","k":"ನಂದಿ ಬೆಟ್ಟ","vk":"ನಂದಿ ಬೆಟ್ಟ","d":"Hill fortress near Bengaluru, popular for sunrise above the clouds.","s":"Oct–Feb. Go before sunrise; Jun–Sep is cloudy.","m":"110000000111"},{"n":"Nishani Motte","w":null,"t":"t5566","v":"v617823","ll":[75.67641,12.45366],"vn":"Monnangeri","k":"","vk":"ಮೊನ್ನಂಗೇರಿ","d":"","s":"","m":""},{"n":"Ramadevara Betta","w":null,"t":"t5606","v":"v626166","ll":[77.267,12.687],"vn":"Vibhuthikere","k":"ರಾಮದೇವರ ಬೆಟ್ಟ","vk":"ವಿಭೂತಿಕೆರೆ","d":"Hill near Ramanagara, known as the vulture sanctuary and the Sholay film location.","s":"Oct–Feb. Avoid Jun–Sep (leeches and slippery trails).","m":"110000000111"},{"n":"Sandur Hills","w":null,"t":"t5501","v":"v803115","ll":[76.54341,15.08328],"vn":"Sandur (TMC)","k":"","vk":"ಸಂದೂರ್ (ಪುರಸಭೆ)","d":"","s":"","m":""},{"n":"Savanadurga","w":null,"t":"t5605","v":"v626038","ll":[77.29209,12.91942],"vn":"Savanadurga State Forest","k":"","vk":"ಸಾವನದುರ್ಗ ರಾಜ್ಯ ಅರಣ್ಯ","d":"","s":"","m":""},{"n":"Shivagange","w":null,"t":"t5601","v":"v624762","ll":[77.2142,13.2556],"vn":"Shivagange","k":"ಶಿವಗಂಗೆ","vk":"ಶಿವಗಂಗೆ","d":"Hill with a temple and caves near Nelamangala, known as Dakshina Kashi.","s":"Oct–Feb. Avoid Jun–Sep (leeches and slippery trails).","m":"110000000111"},{"n":"Skandagiri","w":null,"t":"t5596","v":"v623609","ll":[77.682,13.408],"vn":"Suddahalli","k":"ಸ್ಕಂದಗಿರಿ","vk":"ಸುದ್ದಹಳ್ಳಿ","d":"Ruined hill fortress near Chikkaballapura, popular for sunrise treks.","s":"Oct–Feb. Start before dawn for sunrise.","m":"110000000111"},{"n":"Tadiandamol","w":null,"t":"t5566","v":"v617847","ll":[75.618,12.226],"vn":"Yevakapadi","k":"ತಡಿಯಂಡಮೋಳ್","vk":"ಯೇವಕಪಡಿ","d":"Highest peak in Kodagu, at about 1,750 m.","s":"Oct–Feb. Avoid Jun–Sep (leeches and slippery trails).","m":"110000000111"},{"n":"Vibhuti Falls trail hills","w":null,"t":"t5484","v":"v603401","ll":[74.55137,14.59835],"vn":"Achave","k":"","vk":"ಅಚಾವೆ","d":"","s":"","m":""},{"n":"Yana","w":null,"t":"t5485","v":"v603472","ll":[74.55982,14.57861],"vn":"Yana","k":"","vk":"ಯಾನ","d":"","s":"","m":""},{"n":"Yana Rocks","w":null,"t":"t5485","v":"v603472","ll":[74.568,14.571],"vn":"Yana","k":"ಯಾಣ","vk":"ಯಾನ","d":"Black limestone rock pinnacles in the forest near Kumta, with shrines beneath.","s":"Oct–Feb. Avoid Jun–Sep (leeches and slippery trails).","m":"110000000111"},{"n":"Z Point","w":null,"t":"t5528","v":"v609341","ll":[75.76311,13.55567],"vn":"Thigada","k":"","vk":"ತಿಗದ","d":"","s":"","m":""},{"n":"Doddabetta","w":null,"t":"t5756","v":"v635095","ll":[76.7372,11.401],"vn":"Udhagamandalam","k":"","vk":"","d":"Highest point of the Nilgiris, 10 km from Ooty, with a road to the top and a telescope house.","s":"Best Oct–May.","m":"111110000111"},{"n":"Mukurthi Peak","w":null,"t":"t5756","v":"v803563","ll":[76.527,11.3902],"vn":"Naduvattam (TP)","k":"","vk":"","d":"Sharp peak above the Mukurthi reservoir in Mukurthi National Park. Entry by forest permit.","s":"Best Oct–Apr.","m":"111100000111"},{"n":"Rangaswamy Peak","w":null,"t":"t5757","v":"v635101","ll":[76.95,11.46],"vn":"Denad","k":"","vk":"","d":"Sacred conical peak east of Kotagiri, with the Rangaswamy Pillar rock next to it.","s":"Best Oct–Apr.","m":"111100000111"},{"n":"Needle Rock Viewpoint","w":null,"t":"t5755","v":"v803560_2","ll":[76.47,11.5],"vn":"Gudalur (M)","k":"","vk":"","d":"Rocky viewpoint near Gudalur looking over Mudumalai and the Wayanad hills.","s":"Best Oct–May.","m":"111110000111"},{"n":"Vellingiri Hills","w":null,"t":"t5898","v":"vxTN7413","ll":[76.6887,10.9886],"vn":"Reserved Forest","k":"","vk":"","d":"The \"Kailash of the South\": seven hills climbed by pilgrims near Coimbatore, open Feb–May.","s":"Best Feb–May.","m":"011110000000"},{"n":"Marudhamalai","w":null,"t":"t5898","v":"v644466","ll":[76.8456,11.045],"vn":"Boluvampatti (Block I)","k":"","vk":"","d":"Murugan temple hill on the western edge of Coimbatore, with steps and a ghat road.","s":"Open all year.","m":"111111111111"},{"n":"Vandaravu","w":null,"t":"t5664","v":"v628053","ll":[77.2735,10.1478],"vn":"Vattavada","k":"","vk":"","d":"Highest peak of the Palani Hills, on the Tamil Nadu–Kerala border.","s":"Best Dec–Apr.","m":"111100000001"},{"n":"Kolukkumalai","w":null,"t":"t5664","v":"v628064","ll":[77.22,10.07],"vn":"Chinnakanal","k":"","vk":"","d":"Tea estate on a high ridge above Munnar, famous for sunrise over the clouds. Jeep access from Suryanelli.","s":"Best Sep–May.","m":"111110001111"},{"n":"Mahendragiri","w":null,"t":"t5883","v":"v643157","ll":[77.4891,8.3826],"vn":"Asambu R.F.","k":"","vk":"","d":"Southern Western Ghats peak above Panagudi, home to the ISRO propulsion complex.","s":"Best Oct–Mar.","m":"111000000111"},{"n":"Arunachala","w":null,"t":"t5727","v":"v803422","ll":[79.0582,12.2197],"vn":"Tiruvannamalai (M)","k":"","vk":"","d":"Sacred hill of Tiruvannamalai. Pilgrims walk the 14 km girivalam path around it.","s":"Best Nov–Feb.","m":"110000000011"},{"n":"Shevaroy Hills","w":null,"t":"t5741","v":"v634104","ll":[78.22,11.8],"vn":"Athiyur","k":"","vk":"","d":"The hills around Yercaud; Solaikaradu near the Shevaroyan temple is the highest point.","s":"Best Oct–Jun.","m":"111111000111"},{"n":"Javadhu Hills","w":null,"t":"t6631","v":"v631830","ll":[78.85,12.58],"vn":"Virappanur Rf","k":"","vk":"","d":"Forested hills between Vellore and Tiruvannamalai, with the Kavalur observatory and Jamunamarathur.","s":"Best Oct–Mar.","m":"111000000111"},{"n":"Kalrayan Hills","w":null,"t":"t6618","v":"v634229","ll":[78.65,11.85],"vn":"ChinnakalrayanHillsTherkkunadu","k":"","vk":"","d":"Remote Eastern Ghats hills near Kallakurichi with Periyar and Megam falls.","s":"Best Oct–Feb.","m":"110000000111"},{"n":"Pachamalai Hills","w":null,"t":"t5775","v":"v635762","ll":[78.6,11.3],"vn":"Thenparanadu","k":"","vk":"","d":"Eastern Ghats range near Tiruchirappalli with forest streams and the Mangalam falls.","s":"Best Oct–Feb.","m":"110000000111"},{"n":"Palani Murugan Hill","w":null,"t":"t5760","v":"v803576","ll":[77.5217,10.44],"vn":"Palani (M)","k":"","vk":"","d":"Hilltop Dhandayuthapani temple, one of the six abodes of Murugan, with a winch and rope car.","s":"Open all year.","m":"111111111111"},{"n":"Kothagiri Kodanad Viewpoint","w":null,"t":"t5757","v":"v635099","ll":[76.92,11.48],"vn":"Kodanad","k":"","vk":"","d":"Viewpoint at the eastern edge of the Nilgiris looking down to the Moyar valley and Bhavanisagar.","s":"Best Oct–May.","m":"111110000111"},{"n":"Anamudi","w":null,"t":"t5664","v":"v628054","ll":[77.0606,10.1694],"vn":"Kannan Devan Hills","k":"","vk":"","d":"Highest peak in South India, inside Eravikulam National Park near Munnar. Home of the Nilgiri tahr.","s":"Best Sep–May.","m":"111110001111"},{"n":"Meesapulimala","w":null,"t":"t5664","v":"v628054","ll":[77.1927,10.0939],"vn":"Kannan Devan Hills","k":"","vk":"","d":"Second highest peak in the Western Ghats, a long guided trek through grassland from Munnar.","s":"Best Sep–May.","m":"111110001111"},{"n":"Top Station","w":null,"t":"t5842","v":"v641072","ll":[77.245,10.125],"vn":"Kottagudi","k":"","vk":"","d":"Highest point on the Munnar–Kodaikanal road, looking down into Tamil Nadu.","s":"Best Sep–May.","m":"111110001111"},{"n":"Chembra Peak","w":null,"t":"t5637","v":"v627337","ll":[76.0904,11.5115],"vn":"Kottappadi (Part)","k":"","vk":"","d":"Highest peak in Wayanad, known for the heart-shaped lake on the way up.","s":"Best Sep–May.","m":"111110001111"},{"n":"Banasura Hill","w":null,"t":"t5635","v":"v627307","ll":[75.9072,11.6947],"vn":"Vellamunda","k":"","vk":"","d":"Steep Wayanad peak above the Banasura Sagar dam.","s":"Best Sep–Mar.","m":"111000001111"},{"n":"Vellarimala","w":null,"t":"t5938","v":"v627413","ll":[76.1309,11.4279],"vn":"Thiruvambadi","k":"","vk":"","d":"Remote peak on the Kozhikode–Wayanad edge, a tough trek from Muthappanpuzha.","s":"Best Nov–Mar.","m":"111000000011"},{"n":"Brahmagiri (Kerala side)","w":null,"t":"t5635","v":"v627293","ll":[75.9368,11.9346],"vn":"Thirunelly","k":"","vk":"","d":"Trek from Thirunelli temple to the Pakshipathalam caves on the Karnataka border.","s":"Best Oct–Feb.","m":"110000000111"},{"n":"Agasthyamala","w":null,"t":"t5878","v":"v642989","ll":[77.2681,8.5848],"vn":"Therku Viravanallur R.F.","k":"","vk":"","d":"Sacred peak on the Kerala–Tamil Nadu border, reached by a permit-only forest trek (Jan–Feb).","s":"Best Jan–Feb.","m":"110000000000"},{"n":"Ponmudi","w":null,"t":"t5690","v":"v628484","ll":[77.1469,8.7438],"vn":"Thennoor","k":"","vk":"","d":"Hill station and viewpoint an hour from Thiruvananthapuram, with hairpin bends and tea.","s":"Best Sep–May.","m":"111110001111"},{"n":"Ramakkalmedu","w":null,"t":"t5665","v":"v628077","ll":[77.24,9.81],"vn":"Karunapuram","k":"","vk":"","d":"Windy hilltop on the Idukki–Tamil Nadu border with the Kuravan-Kurathi statue.","s":"Best Sep–Mar.","m":"111000001111"},{"n":"Kurisumala","w":null,"t":"t5667","v":"v628103","ll":[76.92,9.68],"vn":"Vagamon","k":"","vk":"","d":"Hill of the cross near Vagamon, climbed by pilgrims at Lent.","s":"Best Sep–May.","m":"111110001111"},{"n":"Kalvari Mount","w":null,"t":"t5942","v":"v628099","ll":[77.01,9.79],"vn":"Idukki","k":"","vk":"","d":"Viewpoint over the Idukki reservoir, known for sunrise.","s":"Best Sep–Mar.","m":"111000001111"},{"n":"Parunthumpara","w":null,"t":"t5667","v":"v628107","ll":[77.02,9.57],"vn":"Peerumade","k":"","vk":"","d":"Eagle rock viewpoint near Peermade with sweeping valley views.","s":"Best Sep–Mar.","m":"111000001111"}]},"wild":{"title":"Wildlife & birding","items":[{"n":"Anshi National Park","w":null,"t":"t5479","v":"v602719","ll":[74.37088,14.99256],"vn":"Anashi","k":"","vk":"ಅನಾಶಿ","d":"","s":"","m":""},{"n":"Attiveri Bird Sanctuary","w":null,"t":"t5482","v":"v603015","ll":[75.04144,15.07826],"vn":"Hungunda","k":"","vk":"ಹುಂಗುಂದ","d":"","s":"","m":""},{"n":"Bandipur","w":null,"t":"t5576","v":"v619598","ll":[76.63,11.665],"vn":"Bandipura State Forest","k":"","vk":"ಬಂಡಿಪುರ ರಾಜ್ಯ ಅರಣ್ಯ","d":"Tiger reserve and national park in the Nilgiri biosphere, known for elephants, gaur and tigers.","s":"Mar–May for waterhole sightings; Oct–Feb is also good.","m":"111110000111"},{"n":"Bannerghatta","w":null,"t":"t5545","v":"v613131","ll":[77.577,12.8],"vn":"Byrappanahalli","k":"","vk":"ಬೈರಪ್ಪನಹಳ್ಳಿ","d":"National park near Bengaluru with a zoo, safari and butterfly park.","s":"Oct–May; the dry months are best for sightings.","m":"111110000111"},{"n":"Bhadra Tiger Reserve","w":null,"t":"t5530","v":"v609676","ll":[75.63,13.55],"vn":"Hipla","k":"ಭದ್ರ ಹುಲಿ ಮೀಸಲು","vk":"ಹಿಪ್ಲಾ","d":"Tiger reserve around the Bhadra river and reservoir near Chikkamagaluru.","s":"Oct–May; the dry months are best for sightings.","m":"111110000111"},{"n":"Bhadra Wildlife Sanctuary","w":null,"t":"t5527","v":"v609071","ll":[75.62048,13.57145],"vn":"Dandubittahara","k":"","vk":"ದಂಡುಬಿಟ್ಟಹಾರ","d":"","s":"","m":""},{"n":"Bhimgad Wildlife Sanctuary","w":null,"t":"t5439","v":"v597926","ll":[74.42103,15.57079],"vn":"Shiroli","k":"","vk":"ಶಿರೋಲಿ","d":"","s":"","m":""},{"n":"Brahmagiri Wildlife Sanctuary","w":null,"t":"t7125","v":"v618059","ll":[75.81942,12.03868],"vn":"Parakatageri","k":"","vk":"ಪರಕಟಗೇರಿ","d":"","s":"","m":""},{"n":"Cauvery Wildlife Sanctuary (part)","w":null,"t":"t5579","v":"vx4556","ll":[77.64161,12.1798],"vn":"Reserved Forest","k":"","vk":"ಮೀಸಲು ಅರಣ್ಯ","d":"","s":"","m":""},{"n":"Dandeli Wildlife Sanctuary","w":null,"t":"t7064","v":"v803089","ll":[74.6236,15.24903],"vn":"Dandeli (CMC)","k":"","vk":"ದಂಡೇಲಿ (ನಗರಸಭೆ)","d":"","s":"","m":""},{"n":"Daroji Bear Sanctuary","w":null,"t":"t5498","v":"v604740","ll":[76.53,15.25],"vn":"Byluvadigeri","k":"ದರೋಜಿ ಕರಡಿ ಧಾಮ","vk":"ಬೈಲುವಾಡಿಗೇರಿ","d":"Sloth bear sanctuary near Hampi with a watch tower.","s":"Oct–Feb.","m":"110000000111"},{"n":"Daroji Sloth Bear Sanctuary","w":null,"t":"t5501","v":"v605015","ll":[76.67114,15.24382],"vn":"Daroji","k":"","vk":"ದರೋಜಿ","d":"","s":"","m":""},{"n":"Daroji Sloth Bear Sanctuary","w":null,"t":"t5498","v":"vx30148","ll":[76.5636,15.27523],"vn":"Reserved Forest","k":"","vk":"ಮೀಸಲು ಅರಣ್ಯ","d":"","s":"","m":""},{"n":"Gudavi Bird Sanctuary","w":null,"t":"t5516","v":"v607541","ll":[75.01716,14.43825],"vn":"Gudavi","k":"","vk":"ಗುಡವಿ","d":"","s":"","m":""},{"n":"Kali Tiger Reserve","w":null,"t":"t5479","v":"v602713","ll":[74.35385,15.19948],"vn":"Terali","k":"","vk":"ತೆರಳಿ","d":"","s":"","m":""},{"n":"Kudremukh","w":null,"t":"t7194","v":"v609892","ll":[75.2507,13.2245],"vn":"Samse","k":"ಕುದ್ರೆಮುಖ್","vk":"ಸಂಸೆ","d":"Horse-face shaped peak in the Western Ghats, with a national park and grassland treks.","s":"Oct–Feb. Monsoon brings leeches and slippery trails.","m":"110000000111"},{"n":"Magadi Bird Sanctuary","w":null,"t":"t7083","v":"v602057","ll":[75.582,15.175],"vn":"Magadi","k":"ಮಾಗಡಿ ಪಕ್ಷಿಧಾಮ","vk":"ಮಗಡಿ","d":"Wetland near Gadag where bar-headed geese spend the winter.","s":"Nov–Mar for bar-headed geese.","m":"111000000011"},{"n":"Male Mahadeshwara Wildlife Sanctuary","w":null,"t":"t5579","v":"v619852","ll":[77.2949,12.14663],"vn":"Alagumole","k":"","vk":"ಅಲಗುಮೊಳೆ","d":"","s":"","m":""},{"n":"Mookambika Wildlife Sanctuary","w":null,"t":"t7066","v":"v608661","ll":[74.63272,13.8718],"vn":"Yedthare","k":"","vk":"ಎಡ್ತಾರೆ","d":"","s":"","m":""},{"n":"Muthodi Wildlife Sanctuary","w":null,"t":"t5530","v":"v609682","ll":[75.64249,13.43558],"vn":"Kesave","k":"","vk":"ಕೆಸವೆ","d":"","s":"","m":""},{"n":"Mysuru Zoo","w":null,"t":"t5572","v":"v803194","ll":[76.66351,12.30259],"vn":"Mysore (M Corp.)","k":"","vk":"ಮೈಸೂರು (ಮಹಾನಗರ ಪಾಲಿಕೆ)","d":"","s":"","m":""},{"n":"Nagarahole National Park","w":null,"t":"t7125","v":"v618072","ll":[76.15415,12.05993],"vn":"Nalkeri Forest","k":"","vk":"ನಾಲ್ಕೇರಿ ಅರಣ್ಯ","d":"","s":"","m":""},{"n":"Nagarahole National Park (part)","w":null,"t":"t5573","v":"v618870","ll":[76.24294,12.02859],"vn":"Hunasekuppe","k":"","vk":"ಹುಣಸೆಕುಪ್ಪೆ","d":"","s":"","m":""},{"n":"Nagarhole (Kabini)","w":null,"t":"t7125","v":"v618072","ll":[76.12,11.985],"vn":"Nalkeri Forest","k":"","vk":"ನಾಲ್ಕೇರಿ ಅರಣ್ಯ","d":"National park with the Kabini backwaters, known for elephant herds and black panther sightings.","s":"Mar–May for waterhole sightings; Oct–Feb is also good.","m":"111110000111"},{"n":"Pushpagiri Wildlife Sanctuary","w":null,"t":"t5566","v":"v617820","ll":[75.67788,12.59495],"vn":"Hammiyala","k":"","vk":"ಹಮ್ಮಿಯಲ","d":"","s":"","m":""},{"n":"Ranganathittu","w":null,"t":"t5549","v":"v614290","ll":[76.656,12.424],"vn":"Karimanti","k":"","vk":"ಕರಿಮಂತಿ","d":"Bird sanctuary on islets in the Kaveri, with painted storks and marsh crocodiles.","s":"Nov–Feb for migrant birds; Jun–Nov for nesting storks.","m":"110001111111"},{"n":"Shettihalli Wildlife Sanctuary","w":null,"t":"t5520","v":"v608469","ll":[75.44586,13.85727],"vn":"Kudagala Mane","k":"","vk":"ಕೂಡಗಳ ಮನೆ","d":"","s":"","m":""},{"n":"Someshwara Wildlife Sanctuary","w":null,"t":"t7065","v":"v608757","ll":[75.05004,13.52783],"vn":"Madammakki","k":"","vk":"ಮದಮ್ಮಕ್ಕಿ","d":"","s":"","m":""},{"n":"Talakaveri Wildlife Sanctuary","w":null,"t":"t5566","v":"v938967","ll":[75.46299,12.37035],"vn":"Mundrot","k":"","vk":"ಮುಂಡ್ರೋಟ್","d":"","s":"","m":""},{"n":"Mudumalai National Park","w":null,"t":"t5756","v":"vxTN10360","ll":[76.587,11.57],"vn":"Moyar Reserved Forest","k":"","vk":"","d":"Tiger reserve at the foot of the Nilgiris, with the Theppakadu elephant camp and safaris.","s":"Best Oct–May.","m":"111110000111"}]},"lakes":{"title":"Lakes & wetlands","items":[{"n":"Agara Lake","w":"w4072","t":"t5543","v":"v938415","ll":[77.64182,12.92017],"vn":"Vankojirav Khane","k":"","vk":"ವಂಕೋಜಿರಾವ್ ಖಾನೆ","d":"","s":"","m":""},{"n":"Agastya Lake","w":null,"t":"t5446","v":"v803046","ll":[75.68245,15.91947],"vn":"Badami (TMC)","k":"","vk":"ಬದಾಮಿ (ಪುರಸಭೆ)","d":"","s":"","m":""},{"n":"Aghanashini estuary","w":null,"t":"t5485","v":"v603454","ll":[74.40006,14.49296],"vn":"Kodkani","k":"","vk":"ಕೊಡ್ಕಾಣಿ","d":"","s":"","m":""},{"n":"Anegundi river pools","w":null,"t":"t5466","v":"v601639","ll":[76.49125,15.35693],"vn":"Anegundi","k":"","vk":"ಆನೆಗುಂಡಿ","d":"","s":"","m":""},{"n":"Ayyanakere","w":null,"t":"t5530","v":"v609752","ll":[75.87408,13.44339],"vn":"Kamenahallikaval","k":"","vk":"ಕಾಮೇನಹಳ್ಳಿಕಾವಲ್","d":"","s":"","m":""},{"n":"Badami tank","w":null,"t":"t5446","v":"v803046","ll":[75.68079,15.92039],"vn":"Badami (TMC)","k":"","vk":"ಬದಾಮಿ (ಪುರಸಭೆ)","d":"","s":"","m":""},{"n":"Bellandur Lake","w":"w3046","t":"t5544","v":"v939498","ll":[77.67202,12.93714],"vn":"Bellandur Amanikere","k":"","vk":"ಬೆಳ್ಳಂದೂರ್ ಅಮಾನಿಕೆರೆ","d":"","s":"","m":""},{"n":"Chandravalli Lake","w":null,"t":"t5505","v":"v605598","ll":[76.38119,14.20557],"vn":"Huligundi","k":"","vk":"ಹುಲಿಗುಂಡಿ","d":"","s":"","m":""},{"n":"Dalvoy Lake","w":null,"t":"t5572","v":"v803194","ll":[76.64637,12.30371],"vn":"Mysore (M Corp.)","k":"","vk":"ಮೈಸೂರು (ಮಹಾನಗರ ಪಾಲಿಕೆ)","d":"","s":"","m":""},{"n":"Gorur reservoir","w":null,"t":"t5556","v":"v616108","ll":[76.06444,12.8239],"vn":"Gorur","k":"","vk":"ಗೋರೂರ್","d":"","s":"","m":""},{"n":"Gudavi Lake","w":null,"t":"t5516","v":"v607541","ll":[75.01201,14.45158],"vn":"Gudavi","k":"","vk":"ಗುಡವಿ","d":"","s":"","m":""},{"n":"Hebbal Lake","w":"w2014","t":"t5542","v":"v612822","ll":[77.58671,13.0472],"vn":"Kodigehalli(Part)","k":"","vk":"ಕೊಡಿಗೆಹಳ್ಳಿ","d":"","s":"","m":""},{"n":"Hebbal Lake Mysuru","w":null,"t":"t5572","v":"v618833","ll":[76.61051,12.35799],"vn":"Hebbalu (OG)","k":"","vk":"ಹೆಬ್ಬಳು (ಹೊರವಲಯ)","d":"","s":"","m":""},{"n":"Hesaraghatta Lake","w":null,"t":"t7103","v":"v612865","ll":[77.4906,13.1383],"vn":"Hesaraghatta","k":"ಹೆಸರಘಟ್ಟ ಕೆರೆ","vk":"ಹೆಸರಘಟ್ಟ","d":"Lake and grassland on the edge of Bengaluru, popular for birdwatching.","s":"Nov–Feb for birds.","m":"110000000011"},{"n":"Hidkal Dam","w":null,"t":"t5437","v":"v597617","ll":[74.59,15.97],"vn":"Hidkal","k":"ಹಿಡಕಲ್ ಜಲಾಶಯ","vk":"ಹಿಡ್ಕಲ್","d":"Dam on the Ghataprabha river near Hukkeri.","s":"Aug–Jan, when reservoirs are full after the monsoon.","m":"100000011111"},{"n":"Hirekolale Lake","w":null,"t":"t5530","v":"v609718","ll":[75.71374,13.35811],"vn":"Hirekolale","k":"","vk":"ಹೀರೆಕೊಳಲೇ","d":"","s":"","m":""},{"n":"Jakkur Lake","w":"w2017","t":"t7103","v":"v938535","ll":[77.61167,13.08672],"vn":"Jakkuru","k":"","vk":"ಜಕ್ಕೂರು","d":"","s":"","m":""},{"n":"Kaikondrahalli Lake","w":"w4031","t":"t5544","v":"v938306","ll":[77.6722,12.91319],"vn":"Kasavanahalli","k":"","vk":"ಕಸವನಹಳ್ಳಿ","d":"","s":"","m":""},{"n":"Kamalapura Lake","w":null,"t":"t5498","v":"v929107","ll":[76.47562,15.30447],"vn":"Kamalapura","k":"","vk":"ಕಮಲಾಪುರ","d":"","s":"","m":""},{"n":"Karanji Lake","w":null,"t":"t5572","v":"v939292","ll":[76.67328,12.30218],"vn":"Kurubarahalli","k":"","vk":"ಕುರುಬರಹಳ್ಳಿ","d":"","s":"","m":""},{"n":"Kere Thonnur / Tonnur Kere","w":null,"t":"t5548","v":"v614162","ll":[76.65161,12.55974],"vn":"Thonnur","k":"","vk":"ತೊನ್ನೂರ್","d":"","s":"","m":""},{"n":"Kukkarahalli Lake","w":null,"t":"t5572","v":"v803194","ll":[76.62744,12.31021],"vn":"Mysore (M Corp.)","k":"","vk":"ಮೈಸೂರು (ಮಹಾನಗರ ಪಾಲಿಕೆ)","d":"","s":"","m":""},{"n":"Kundapura backwater lakes","w":null,"t":"t5522","v":"v803139","ll":[74.69089,13.63216],"vn":"Kundapura (TMC)","k":"","vk":"ಕುಂದಾಪುರ (ಪುರಸಭೆ)","d":"","s":"","m":""},{"n":"Kundavada Lake, Davanagere","w":null,"t":"t5512","v":"v938395","ll":[75.944,14.48],"vn":"Kundavada","k":"ಕುಂದವಾಡ ಕೆರೆ","vk":"ಕುಂದವದ","d":"Large lake on Davanagere's edge, popular for walks and birdwatching.","s":"Oct–Feb.","m":"110000000111"},{"n":"Lalbagh Lake","w":"w1041","t":"t5542","v":"v939446","ll":[77.58004,12.94653],"vn":"Karanji Basavanahalli","k":"","vk":"ಕರಂಜಿ ಬಸವನಹಳ್ಳಿ","d":"","s":"","m":""},{"n":"Lingambudhi Lake","w":null,"t":"t5572","v":"v618838","ll":[76.61212,12.2711],"vn":"Dattagalli (OG)","k":"","vk":"ದತ್ತಗಲ್ಲಿ (ಹೊರವಲಯ)","d":"","s":"","m":""},{"n":"Madiwala Lake","w":"w4060","t":"t5543","v":"v938411","ll":[77.61773,12.90823],"vn":"Madivala","k":"","vk":"ಮಾಡಿವಾಳ","d":"","s":"","m":""},{"n":"Puttenahalli Lake","w":"w2006","t":"t7103","v":"v938522","ll":[77.57706,13.11199],"vn":"Puttenahalli","k":"","vk":"ಪುಟ್ಟೇನಹಳ್ಳಿ","d":"","s":"","m":""},{"n":"Raja Lakhamagouda Lake","w":null,"t":"t5438","v":"v938220","ll":[74.5067,15.86309],"vn":"Belagavi","k":"","vk":"ಬೆಳಗಾವಿ","d":"","s":"","m":""},{"n":"Sankey Tank","w":"w5050","t":"t5542","v":"vx30116","ll":[77.57379,13.00999],"vn":"Bbmp","k":"","vk":"ಬಿಬಿಎಂಪಿ","d":"","s":"","m":""},{"n":"Sharana Basaveshwara Lake","w":null,"t":"t5582","v":"v938560","ll":[76.82369,17.32922],"vn":"Brahmapura","k":"","vk":"ಬ್ರಹ್ಮಪುರ","d":"","s":"","m":""},{"n":"Shettihalli reservoir backwaters","w":null,"t":"t5520","v":"v608464","ll":[75.6912,13.93157],"vn":"Shetti Halli","k":"","vk":"ಶೆಟ್ಟಿ ಹಳ್ಳಿ","d":"","s":"","m":""},{"n":"Shettihalli Rosary Church reservoir","w":null,"t":"t5556","v":"v616086","ll":[76.01825,12.86974],"vn":"Settihalli","k":"","vk":"ಸೆಟ್ಟಿಹಳ್ಳಿ","d":"","s":"","m":""},{"n":"Shirur backwaters","w":null,"t":"t5484","v":"v603381","ll":[74.35846,14.60749],"vn":"Shirur","k":"","vk":"ಶಿರೂರ್","d":"","s":"","m":""},{"n":"Ulsoor Lake","w":"w1007","t":"t5542","v":"v803162","ll":[77.62,12.983],"vn":"BBMP (M Corp. + OG)","k":"ಹಲಸೂರು ಕೆರೆ","vk":"ಬಿಬಿಎಂಪಿ","d":"Lake in central Bengaluru with boating, near MG Road.","s":"Year-round; early mornings and evenings are best.","m":"111111111111"},{"n":"Unkal Lake, Hubballi","w":null,"t":"t7079","v":"v803083","ll":[75.118,15.368],"vn":"Hubli-Dharwad (M Co","k":"ಉಣಕಲ್ ಕೆರೆ","vk":"","d":"Lake in Hubballi with a Swami Vivekananda statue and a walking path.","s":"Year-round; Oct–Feb is pleasant.","m":"111111111111"},{"n":"Varthur Lake","w":"w3040","t":"t5544","v":"v939498","ll":[77.73926,12.94835],"vn":"Bellandur Amanikere","k":"","vk":"ಬೆಳ್ಳಂದೂರ್ ಅಮಾನಿಕೆರೆ","d":"","s":"","m":""},{"n":"Ooty Lake","w":null,"t":"t5756","v":"v803564","ll":[76.683,11.405],"vn":"Udhagamandalam (M)","k":"","vk":"","d":"Boating lake in the middle of Ooty, made in 1824, with a pony ride path around it.","s":"Best Oct–Jun. Boating all year except in heavy rain.","m":"111111000111"},{"n":"Pykara Lake","w":null,"t":"t5756","v":"v635094","ll":[76.6,11.45],"vn":"Nanjanad","k":"","vk":"","d":"Reservoir in grassland and pine forest with boating, on the Ooty–Mysuru road.","s":"Best Oct–Jun.","m":"111111000111"},{"n":"Avalanche Lake","w":null,"t":"t5759","v":"v635118","ll":[76.59,11.29],"vn":"Mulligoor","k":"","vk":"","d":"Quiet lake in shola forest and grassland, reached by forest department jeep.","s":"Best Oct–May.","m":"111110000111"},{"n":"Emerald Lake","w":null,"t":"t5759","v":"v635118","ll":[76.61,11.32],"vn":"Mulligoor","k":"","vk":"","d":"Reservoir among tea gardens on the way to Avalanche.","s":"Best Oct–May.","m":"111110000111"}]},"dams":{"title":"Dams & reservoirs","items":[{"n":"Almatti Dam","w":null,"t":"t7075","v":"v599489","ll":[75.887,16.332],"vn":"Almatti","k":"ಆಲಮಟ್ಟಿ ಅಣೆಕಟ್ಟು","vk":"ಅಲ್ಮಟ್ಟಿ","d":"Dam across the Krishna with large gardens at the Upper Krishna Project.","s":"Aug–Jan, when reservoirs are full after the monsoon.","m":"100000011111"},{"n":"Bennethora reservoir","w":null,"t":"t7087","v":"v620616","ll":[77.01209,17.44427],"vn":"Savathkhed","k":"","vk":"ಸಾವತಖೇಡ್","d":"","s":"Aug–Dec, when reservoirs are fullest.","m":"000000011110"},{"n":"Bhadra Dam","w":null,"t":"t5528","v":"v609114","ll":[75.64,13.705],"vn":"Lakkavalli","k":"ಭದ್ರಾ ಅಣೆಕಟ್ಟು","vk":"ಲಕ್ಕವಳ್ಳಿ","d":"Reservoir on the Bhadra river near Lakkavalli, at the edge of the Bhadra Tiger Reserve.","s":"Aug–Jan, when reservoirs are full after the monsoon.","m":"100000011111"},{"n":"Brindavan Gardens reservoir","w":null,"t":"t5549","v":"v614310","ll":[76.5741,12.42083],"vn":"Hongalli (CT)","k":"","vk":"ಹೊಂಗಳ್ಳಿ (ಜನಗಣತಿ ಪಟ್ಟಣ)","d":"","s":"Aug–Dec, when reservoirs are fullest.","m":"000000011110"},{"n":"Chakra Dam","w":null,"t":"t5518","v":"v608021","ll":[74.95582,13.82046],"vn":"Kilandur Jungle","k":"","vk":"ಕಿಲಂದೂರ್ ಜಂಗಲ್","d":"","s":"Aug–Dec, when reservoirs are fullest.","m":"000000011110"},{"n":"Chandrampalli Dam","w":null,"t":"t5583","v":"v620363","ll":[77.4,17.45],"vn":"Chandrampalli","k":"ಚಂದ್ರಂಪಳ್ಳಿ ಜಲಾಶಯ","vk":"ಚಂದ್ರಂಪಲ್ಲಿ","d":"Reservoir amid hills near Chincholi.","s":"Aug–Jan, when reservoirs are full after the monsoon.","m":"100000011111"},{"n":"Daroji reservoir","w":null,"t":"t5501","v":"v605015","ll":[76.66672,15.26713],"vn":"Daroji","k":"","vk":"ದರೋಜಿ","d":"","s":"Aug–Dec, when reservoirs are fullest.","m":"000000011110"},{"n":"Gerusoppa Dam","w":null,"t":"t5487","v":"v603809","ll":[74.6756,14.25113],"vn":"Hanehallikabbinahakkal","k":"","vk":"ಹಣೆಹಳ್ಳಿಕಬ್ಬಿನಹಕ್ಕಲ್","d":"","s":"Aug–Dec, when reservoirs are fullest.","m":"000000011110"},{"n":"Harangi Dam","w":null,"t":"t5567","v":"v939265","ll":[75.9,12.5],"vn":"Harangi","k":"ಹಾರಂಗಿ ಅಣೆಕಟ್ಟು","vk":"ಹರಂಗಿ","d":"Dam on the Harangi river near Kushalnagar, with views of forested hills.","s":"Aug–Jan, when reservoirs are full after the monsoon.","m":"100000011111"},{"n":"Hemavathi Dam","w":null,"t":"t5556","v":"v616047","ll":[76.09591,13.01871],"vn":"Thamlapura(Part)","k":"","vk":"ಥಮ್ಲಾಪುರ","d":"","s":"Aug–Dec, when reservoirs are fullest.","m":"000000011110"},{"n":"Hemavathi Reservoir (Gorur)","w":null,"t":"t5546","v":"v613468","ll":[76.52451,12.73723],"vn":"Sarangi","k":"","vk":"ಸಾರಂಗಿ","d":"","s":"Aug–Dec, when reservoirs are fullest.","m":"000000011110"},{"n":"Hidkal Dam","w":null,"t":"t5437","v":"v597617","ll":[74.59,15.97],"vn":"Hidkal","k":"ಹಿಡಕಲ್ ಜಲಾಶಯ","vk":"ಹಿಡ್ಕಲ್","d":"Dam on the Ghataprabha river near Hukkeri.","s":"Aug–Jan, when reservoirs are full after the monsoon.","m":"100000011111"},{"n":"Kabini Dam","w":null,"t":"t5573","v":"v619072","ll":[76.3526,11.97803],"vn":"Uyyamballi","k":"","vk":"ಉಯ್ಯಂಬಳ್ಳಿ","d":"","s":"Aug–Dec, when reservoirs are fullest.","m":"000000011110"},{"n":"Kadra Dam","w":null,"t":"t5478","v":"v602605","ll":[74.356,14.90239],"vn":"Kadra","k":"","vk":"ಕದ್ರಾ","d":"","s":"Aug–Dec, when reservoirs are fullest.","m":"000000011110"},{"n":"Karanja Dam","w":null,"t":"t5455","v":"v599966","ll":[77.31289,17.88757],"vn":"Byalhalli","k":"","vk":"ಬ್ಯಾಲ್ಹಳ್ಳಿ","d":"","s":"Aug–Dec, when reservoirs are fullest.","m":"000000011110"},{"n":"Kodasalli Dam","w":null,"t":"t5481","v":"v602900","ll":[74.53538,14.91893],"vn":"Kalache","k":"","vk":"ಕಳಚೆ","d":"","s":"Aug–Dec, when reservoirs are fullest.","m":"000000011110"},{"n":"KRS Dam & Brindavan Gardens","w":null,"t":"t5548","v":"v614144","ll":[76.572,12.425],"vn":"Kannambadi","k":"ಕೆಆರ್‌ಎಸ್ ಮತ್ತು ಬೃಂದಾವನ ಉದ್ಯಾನ","vk":"ಕಣ್ಣಂಬಾಡಿ","d":"Krishnaraja Sagara dam on the Kaveri, with the musical fountains of Brindavan Gardens.","s":"Aug–Dec when the dam is full; the gardens are lit in the evening.","m":"000000011111"},{"n":"Linganamakki Dam","w":null,"t":"t5515","v":"v938607","ll":[74.834,14.177],"vn":"Linganamakki","k":"ಲಿಂಗನಮಕ್ಕಿ ಅಣೆಕಟ್ಟು","vk":"ಲಿಂಗನಾಮಕ್ಕಿ","d":"Dam across the Sharavathi that feeds Jog Falls, with wide backwaters.","s":"Aug–Jan, when reservoirs are full after the monsoon.","m":"100000011111"},{"n":"Markonahalli Dam","w":null,"t":"t5541","v":"v612638","ll":[76.88705,12.94259],"vn":"Markonahalli","k":"","vk":"ಮಾರ್ಕೋನಹಳ್ಳಿ","d":"","s":"Aug–Dec, when reservoirs are fullest.","m":"000000011110"},{"n":"Mekedatu","w":null,"t":"t5608","v":"v626579","ll":[77.448,12.264],"vn":"Mugguru  Forest","k":"ಮೇಕೆದಾಟು","vk":"ಮುಗ್ಗೂರು ಅರಣ್ಯ","d":"Kaveri gorge near Sangama where the river squeezes through a narrow chasm.","s":"Aug–Dec for strong flow; take care when the river is high.","m":"000000011111"},{"n":"Nugu Dam","w":null,"t":"t7098","v":"v619000","ll":[76.44456,11.97583],"vn":"Beerwal","k":"","vk":"ಬೀರ್ವಾಲ್","d":"","s":"Aug–Dec, when reservoirs are fullest.","m":"000000011110"},{"n":"Savehaklu Dam","w":null,"t":"t5518","v":"v608028","ll":[74.96913,13.7829],"vn":"Malali","k":"","vk":"ಮಲಾಲಿ","d":"","s":"Aug–Dec, when reservoirs are fullest.","m":"000000011110"},{"n":"Supa Dam","w":null,"t":"t5479","v":"v602690","ll":[74.52692,15.2762],"vn":"Ambeli","k":"","vk":"ಅಂಬೇಲಿ","d":"","s":"Aug–Dec, when reservoirs are fullest.","m":"000000011110"},{"n":"Tattihalla Dam","w":null,"t":"t5480","v":"v602798","ll":[74.7843,15.11821],"vn":"Bhagawati","k":"","vk":"ಭಗವತಿ","d":"","s":"Aug–Dec, when reservoirs are fullest.","m":"000000011110"},{"n":"Tungabhadra Dam","w":null,"t":"t5498","v":"v604697","ll":[76.33367,15.26359],"vn":"Hosakota","k":"","vk":"ಹೊಸಕೋಟ","d":"","s":"Aug–Dec, when reservoirs are fullest.","m":"000000011110"},{"n":"Tungabhadra Dam, Hosapete","w":null,"t":"t5467","v":"v601859","ll":[76.332,15.27],"vn":"Holemudlapur","k":"ತುಂಗಭದ್ರಾ ಅಣೆಕಟ್ಟು","vk":"ಹೊಳೆಮುದ್ಲಾಪುರ","d":"Large dam near Hosapete, close to Hampi, with a hilltop garden.","s":"Aug–Jan, when reservoirs are full after the monsoon.","m":"100000011111"},{"n":"Tungabhadra Reservoir","w":null,"t":"t5498","v":"vx642","ll":[76.28276,15.20695],"vn":"Submerged_Reservoir","k":"","vk":"submerged_ರಿಸರ್ವಾಯರ್","d":"","s":"Aug–Dec, when reservoirs are fullest.","m":"000000011110"},{"n":"Vani Vilasa Sagara (Marikanive)","w":null,"t":"t5508","v":"v606146","ll":[76.58,13.75],"vn":"Vanivilasapura","k":"ವಾಣಿ ವಿಲಾಸ ಸಾಗರ","vk":"ವಾಣಿವಿಲಾಸಪುರ","d":"Reservoir on the Vedavathi river, completed in 1907 and among the oldest dams in Karnataka.","s":"Aug–Jan, when reservoirs are full after the monsoon.","m":"100000011111"},{"n":"Yagachi Dam","w":null,"t":"t5554","v":"v615226","ll":[75.86403,13.18009],"vn":"Attalgere","k":"","vk":"ಅಟ್ಟಲಗೆರೆ","d":"","s":"Aug–Dec, when reservoirs are fullest.","m":"000000011110"}]},"rivers":{"title":"Rivers & backwaters","items":[{"n":"Aghanashini estuary","w":null,"t":"t5485","v":"v603454","ll":[74.40006,14.49296],"vn":"Kodkani","k":"","vk":"ಕೊಡ್ಕಾಣಿ","d":"","s":"","m":""},{"n":"Cauvery river at Srirangapatna","w":null,"t":"t5549","v":"v938908","ll":[76.69353,12.41114],"vn":"Srirangapatna","k":"","vk":"ಶ್ರೀರಂಗಪಟ್ಟಣ","d":"","s":"","m":""},{"n":"Gangavali River estuary","w":null,"t":"t5485","v":"v603410","ll":[74.30925,14.59663],"vn":"Nadumaskeri","k":"","vk":"ನಡುಮಸ್ಕೇರಿ","d":"","s":"","m":""},{"n":"Gurupura River estuary","w":null,"t":"t5561","v":"v617480","ll":[74.86771,12.93946],"vn":"Malavoor","k":"","vk":"ಮಲವೂರ್","d":"","s":"","m":""},{"n":"Honnemaradu, Sharavathi Backwaters","w":null,"t":"t5515","v":"v607152","ll":[74.85,14.15],"vn":"Honnemaradu","k":"ಹೊನ್ನೆಮರಡು","vk":"ಹೊನ್ನೆಮರದು","d":"Island and backwaters of the Sharavathi near Sagara, known for water sports and camping.","s":"Oct–Feb for water sports and camping.","m":"110000000111"},{"n":"Kabini backwaters","w":null,"t":"t5574","v":"v619255","ll":[76.64772,12.0781],"vn":"Karlapura","k":"","vk":"ಕರ್ಲಾಪುರ","d":"","s":"","m":""},{"n":"Kali River backwaters","w":null,"t":"t5479","v":"v602713","ll":[74.33398,15.19369],"vn":"Terali","k":"","vk":"ತೆರಳಿ","d":"","s":"","m":""},{"n":"Kodi Bengre estuary","w":null,"t":"t5523","v":"v608786","ll":[74.69533,13.42872],"vn":"Tonse West","k":"","vk":"ಟಾನ್ಸ್ ಪಶ್ಚಿಮ","d":"","s":"","m":""},{"n":"Nandini River estuary","w":null,"t":"t5561","v":"v617448","ll":[74.86668,13.03673],"vn":"Nadugodu","k":"","vk":"ನಡುಗೋಡು","d":"","s":"","m":""},{"n":"Sita River backwaters","w":null,"t":"t7065","v":"v608752","ll":[74.93482,13.47876],"vn":"Belve","k":"","vk":"ಬೆಲ್ವ್","d":"","s":"","m":""}]},"islands":{"title":"Islands & coastal nature","items":[{"n":"Devbagh Island","w":null,"t":"t5478","v":"v602577","ll":[74.11981,14.84475],"vn":"Majali","k":"","vk":"ಮಜಾಲಿ","d":"","s":"","m":""}]},"caves":{"title":"Caves & rock formations","items":[{"n":"Badami caves","w":null,"t":"t5446","v":"v803046","ll":[75.6768,15.9149],"vn":"Badami (TMC)","k":"ಬದಾಮಿ ಗುಹೆಗಳು","vk":"ಬದಾಮಿ (ಪುರಸಭೆ)","d":"Rock-cut cave temples of the 6th-century Chalukyas, set in red sandstone cliffs above Agastya lake.","s":"Oct–Feb. March–May is very hot.","m":"110000000111"},{"n":"Chandravalli Caves","w":null,"t":"t5505","v":"v605600","ll":[76.427,14.202],"vn":"Chitradurga (Rural)","k":"ಚಂದ್ರವಳ್ಳಿ","vk":"ಚಿತ್ರದುರ್ಗ (ಗ್ರಾಮಾಂತರ)","d":"Archaeological site with ancient caves and old finds near Chitradurga.","s":"Oct–Feb. March–May is hot.","m":"110000000111"},{"n":"Kavala Caves","w":null,"t":"t5479","v":"v602710","ll":[74.60704,15.09578],"vn":"Kavale","k":"","vk":"ಕವಳೆ","d":"","s":"","m":""},{"n":"Yana Rock Formations","w":null,"t":"t5485","v":"v603472","ll":[74.55982,14.57861],"vn":"Yana","k":"","vk":"ಯಾನ","d":"","s":"","m":""}]},"gardens":{"title":"Gardens & parks","items":[{"n":"Brindavan Gardens","w":null,"t":"t5549","v":"v614310","ll":[76.5741,12.42083],"vn":"Hongalli (CT)","k":"","vk":"ಹೊಂಗಳ್ಳಿ (ಜನಗಣತಿ ಪಟ್ಟಣ)","d":"","s":"","m":""},{"n":"Brindavan Gardens","w":null,"t":"t5572","v":"v938900","ll":[76.63251,12.33972],"vn":"Maragowdanahalli","k":"","vk":"ಮರಗೌಡನಹಳ್ಳಿ","d":"","s":"","m":""},{"n":"Bugle Rock Park","w":"w5103","t":"t5542","v":"v939473","ll":[77.56926,12.94214],"vn":"Sunkenahalli","k":"","vk":"ಸುಂಕೇನಹಳ್ಳಿ","d":"","s":"","m":""},{"n":"Cubbon Park","w":"w1004","t":"t5542","v":"v803162","ll":[77.5929,12.9763],"vn":"BBMP (M Corp. + OG)","k":"ಕಬ್ಬನ್ ಉದ್ಯಾನ","vk":"ಬಿಬಿಎಂಪಿ","d":"Large green park in central Bengaluru with old trees, bamboo groves and heritage buildings.","s":"Year-round; Oct–Feb is coolest.","m":"111111111111"},{"n":"Jayaprakash Narayan Park","w":"w2063","t":"t5542","v":"v938348","ll":[77.55085,13.03448],"vn":"Jalahalli","k":"","vk":"ಜಾಲಹಳ್ಳಿ","d":"","s":"","m":""},{"n":"Lalbagh","w":"w1040","t":"t5542","v":"v939455","ll":[77.5848,12.9507],"vn":"Lalbagh","k":"ಲಾಲ್ಬಾಗ್","vk":"ಲಾಲ್ಬಾಗ್","d":"Botanical garden dating to the 1760s, known for its glass house and flower shows.","s":"Year-round. Flower shows run around Republic Day (Jan) and Independence Day (Aug).","m":"111111111111"},{"n":"Lumbini Gardens, Nagawara","w":"w2018","t":"t5542","v":"v938328","ll":[77.608,13.043],"vn":"Nagavara","k":"ಲುಂಬಿನಿ ಗಾರ್ಡನ್ಸ್","vk":"ನಾಗವರ","d":"Lakeside park on Nagawara Lake with boating and water sports.","s":"Year-round; Oct–Feb is pleasant.","m":"111111111111"},{"n":"Mysuru Zoo","w":null,"t":"t5572","v":"v803194","ll":[76.66351,12.30259],"vn":"Mysore (M Corp.)","k":"","vk":"ಮೈಸೂರು (ಮಹಾನಗರ ಪಾಲಿಕೆ)","d":"","s":"","m":""},{"n":"Pilikula Nisargadhama, Mangaluru","w":null,"t":"t5561","v":"v938755","ll":[74.897,12.919],"vn":"74 Tiruvailu","k":"ಪಿಲಿಕುಳ ನಿಸರ್ಗಧಾಮ","vk":"74 ತಿರುವೈಲು","d":"Nature park near Mangaluru with a zoo, planetarium and heritage village.","s":"Year-round; Oct–Feb is pleasant.","m":"111111111111"},{"n":"Regional Museum of Natural History garden","w":null,"t":"t5572","v":"v939292","ll":[76.67437,12.30575],"vn":"Kurubarahalli","k":"","vk":"ಕುರುಬರಹಳ್ಳಿ","d":"","s":"","m":""},{"n":"Government Botanical Garden, Ooty","w":null,"t":"t5756","v":"v803564","ll":[76.711,11.417],"vn":"Udhagamandalam (M)","k":"","vk":"","d":"Terraced 22-hectare garden from 1848 with a fossil tree trunk and the May flower show.","s":"Best Oct–Jun. The flower show is in May.","m":"111111000111"},{"n":"Government Rose Garden, Ooty","w":null,"t":"t5756","v":"v803564","ll":[76.709,11.404],"vn":"Udhagamandalam (M)","k":"","vk":"","d":"One of India's largest rose gardens, with thousands of varieties on terraces.","s":"Best Oct–Jun. Roses peak Apr–Jun.","m":"111111000111"},{"n":"Sim's Park, Coonoor","w":null,"t":"t5758","v":"v803570","ll":[76.807,11.365],"vn":"Coonoor (M)","k":"","vk":"","d":"Botanical park in a ravine in Coonoor, home of the May fruit show.","s":"Best Oct–Jun. The fruit show is in May.","m":"111111000111"},{"n":"Ooty Pine Forest","w":null,"t":"t5756","v":"v635094","ll":[76.653,11.418],"vn":"Nanjanad","k":"","vk":"","d":"Rows of tall pines on a slope by the Kamarajar dam, on the Ooty–Thalakunda road.","s":"Best Oct–Jun.","m":"111111000111"}]},"museums":{"title":"Museums & culture","items":[{"n":"Bidar Fort Museum","w":null,"t":"t5457","v":"v938359","ll":[77.48805,17.91494],"vn":"Chidri","k":"","vk":"ಚಿದ್ರಿ","d":"","s":"","m":""},{"n":"Folklore Museum","w":null,"t":"t5572","v":"v939297","ll":[76.62243,12.31336],"vn":"Vijayashripura","k":"","vk":"ವಿಜಯಶ್ರೀಪುರ","d":"","s":"","m":""},{"n":"Government Museum Bengaluru","w":"w1004","t":"t5542","v":"v803162","ll":[77.59577,12.97487],"vn":"BBMP (M Corp. + OG)","k":"","vk":"ಬಿಬಿಎಂಪಿ","d":"","s":"","m":""},{"n":"Keladi Museum","w":null,"t":"t5515","v":"v607188","ll":[75.01517,14.22409],"vn":"Keladi","k":"","vk":"ಕೆಳದಿ","d":"","s":"","m":""},{"n":"Mysuru Railway Museum","w":null,"t":"t5572","v":"v803194","ll":[76.64539,12.31488],"vn":"Mysore (M Corp.)","k":"","vk":"ಮೈಸೂರು (ಮಹಾನಗರ ಪಾಲಿಕೆ)","d":"","s":"","m":""},{"n":"National Gallery of Modern Art","w":"w1003","t":"t5542","v":"v939425","ll":[77.5881,12.98952],"vn":"Dandu Upparahalli","k":"","vk":"ದಂಡು ಉಪ್ಪರಹಳ್ಳಿ","d":"","s":"","m":""},{"n":"Regional Museum of Natural History","w":null,"t":"t5572","v":"v939292","ll":[76.67437,12.30575],"vn":"Kurubarahalli","k":"","vk":"ಕುರುಬರಹಳ್ಳಿ","d":"","s":"","m":""},{"n":"Shivappa Nayaka Palace Museum","w":null,"t":"t5520","v":"v938630","ll":[75.58329,13.92795],"vn":"Shivamogga","k":"","vk":"ಶಿವಮೊಗ್ಗ","d":"","s":"","m":""},{"n":"Visvesvaraya Industrial and Technological Museum","w":"w1004","t":"t5542","v":"v803162","ll":[77.59643,12.9752],"vn":"BBMP (M Corp. + OG)","k":"","vk":"ಬಿಬಿಎಂಪಿ","d":"","s":"","m":""},{"n":"Doddabetta Tea Factory and Museum","w":null,"t":"t5756","v":"v635095","ll":[76.722,11.397],"vn":"Udhagamandalam","k":"","vk":"","d":"Working tea factory with a museum on the Doddabetta road.","s":"Open all year.","m":"111111111111"}]},"adventure":{"title":"Adventure & outdoors","items":[{"n":"BR Hills nature trails","w":null,"t":"t5578","v":"v619798","ll":[77.14411,11.9844],"vn":"Biligiriranganabetta","k":"","vk":"ಬಿಳಿಗಿರಿರಂಗನಬೆಟ್ಟ","d":"","s":"","m":""},{"n":"Dubare Elephant Camp","w":null,"t":"t5568","v":null,"ll":[75.903,12.37],"vn":"","k":"","vk":"","d":"Forest camp on the Kaveri where visitors can bathe and feed elephants.","s":"Oct–Mar.","m":"111000000111"},{"n":"Kaveri Nisargadhama","w":null,"t":"t5567","v":"vx27926","ll":[75.922,12.463],"vn":"Atthuru","k":"ಕಾವೇರಿ ನಿಸರ್ಗಧಾಮ","vk":"ಅತ್ತೂರು","d":"River island forest park near Kushalnagar with bamboo groves and a deer park.","s":"Oct–Mar.","m":"111000000111"}]},"city":{"title":"City sights","items":[{"n":"Kolar Gold Fields","w":null,"t":"t7002","v":"v803224","ll":[78.275,12.956],"vn":"Robertson Pet (CMC)","k":"ಕೋಲಾರ ಚಿನ್ನದ ಗಣಿ","vk":"ರಾಬರ್ಟ್ಸನ್ ಪೆಟ್ (ನಗರಸಭೆ)","d":"Former gold mining town, once among the deepest mines in the world, closed in 2001.","s":"Year-round; Oct–Feb is pleasant.","m":"111111111111"},{"n":"Koramangala","w":"w4028","t":"t5543","v":"v938406","ll":[77.6245,12.9352],"vn":"Eejipura","k":"ಕೋರಮಂಗಲ","vk":"ಈಜಿಪುರ","d":"Busy south Bengaluru neighbourhood of cafés, restaurants and startups.","s":"Year-round; Oct–Feb is coolest.","m":"111111111111"},{"n":"Malleshwaram","w":"w5053","t":"t5542","v":"v939464","ll":[77.5709,13.0035],"vn":"K.G.Ranganathapura","k":"ಮಲ್ಲೇಶ್ವರಂ","vk":"","d":"Old north Bengaluru neighbourhood known for the Kadu Malleshwara Temple and its markets.","s":"Year-round; Oct–Feb is coolest.","m":"111111111111"},{"n":"MG Road","w":"w1025","t":"t5542","v":"v803162","ll":[77.6066,12.9756],"vn":"BBMP (M Corp. + OG)","k":"ಎಂಜಿ ರಸ್ತೆ","vk":"ಬಿಬಿಎಂಪಿ","d":"Central boulevard of shops, cafés and pubs, close to Brigade Road and Church Street.","s":"Year-round; Oct–Feb is coolest.","m":"111111111111"},{"n":"Muddenahalli (Visvesvaraya's birthplace)","w":null,"t":"t5596","v":"v623608","ll":[77.7,13.44],"vn":"Muddenahalli","k":"ಮುದ್ದೇನಹಳ್ಳಿ","vk":"ಮುದ್ದೇನಹಳ್ಳಿ","d":"Birthplace of the engineer M. Visvesvaraya, with a memorial and museum.","s":"Year-round; Oct–Feb is pleasant.","m":"111111111111"},{"n":"Whitefield","w":"w3039","t":"t5544","v":"v938253","ll":[77.75,12.9698],"vn":"White Field","k":"ವೈಟ್ಫೀಲ್ಡ್","vk":"ವೈಟ್ ಫೀಲ್ಡ್","d":"East Bengaluru's tech and residential hub, with malls, lakes and ashrams.","s":"Year-round; Oct–Feb is coolest.","m":"111111111111"},{"n":"Wonderla, Bidadi","w":null,"t":"t5606","v":"v626186","ll":[77.401,12.834],"vn":"Bidadi (CT)","k":"ವಂಡರ್‌ಲಾ","vk":"ಬಿಡದಿ (ಜನಗಣತಿ ಪಟ್ಟಣ)","d":"Amusement park on the Mysuru road near Bidadi.","s":"Oct–Feb. Weekdays are quieter.","m":"110000000111"}]}};
const pid=it=>it.n+'@'+it.ll.join(',');   // one id per real place, whatever collection it is listed in
const MEM=new Map(),UNIQ=[];Object.entries(COLS).forEach(([k,c])=>c.items.forEach((it,j)=>{const id=pid(it);if(!MEM.has(id)){MEM.set(id,[]);UNIQ.push({k,j,it,col:c.title})}MEM.get(id).push(k)}));
const itemDone=it=>!!(V[it.v]||(it.w&&V[it.w])||(it.t&&V[it.t]));
function stats(keys){const s=totals(keys);const tt=new Set([...s.vt,...s.pv].filter(Boolean));return{...s,tt}}
// river, terrain and history badges use badgedata.json (villages along each river, villages near the five highest peaks, the places each era page lists)
let BDATA=null;getJSON('badgedata.json').then(d=>{BDATA=d;if($('bgrid'))soon(drawBadges,'bgrid')}).catch(()=>{});
const UBY=new Map(UNIQ.map(p=>[pid(p.it),p.it]));
function trailBadges(){
  const bd=BDATA||{rv:{},pk:{},er:{}},vis=l=>l.filter(i=>V[i]).length,rn=Object.entries(bd.rv),on=rn.filter(([,l])=>vis(l)>0).length;
  const all=new Set(rn.flatMap(([,l])=>l)),west=['Sharavati','Kalinadi','Netravati','Kumaradhari','Gangavalli Or Bedti R','Aghnashini Or Tadri','Sita'];
  const pk=Object.entries(bd.pk).filter(([,l])=>vis(l)>0).length;
  const tr=id=>{const l=bd.er[id]||[];return l.filter(p=>UBY.has(p)&&itemDone(UBY.get(p))).length};
  const eraN=Object.keys(bd.er).filter(id=>tr(id)>0).length;
  return[
    ['rv1','Riverside','Visit a village on the bank of a major river',vis([...all]),1,'R'],
    ['rv10','River wanderer','Visit 10 villages on river banks',vis([...all]),10,'R10'],
    ['rvc','Cauvery trail','Visit 5 villages along the Cauvery',vis(bd.rv.Cauvery||[]),5,'C'],
    ['rvk','Krishna trail','Visit 5 villages along the Krishna',vis(bd.rv.Krishna||[]),5,'K'],
    ['rvt','Tungabhadra trail','Visit 5 villages along the Tungabhadra',vis(bd.rv.Tungabhadra||[]),5,'TB'],
    ['rvn','Many rivers','Visit river-bank villages on 5 different rivers',on,5,'R5'],
    ['rvw','Coastal rivers','River-bank villages on 3 west-flowing rivers',west.filter(n=>vis(bd.rv[n]||[])>0).length,3,'W'],
    ['pk1','Hill walker','Visit a village near one of the 5 highest peaks',pk,1,'P1'],
    ['pk3','Peak chaser','Villages near 3 of the 5 highest peaks',pk,3,'P3'],
    ['pk5','Roof of Karnataka','Villages near all 5 highest peaks',pk,5,'P5'],
    ['ermau','Mauryan trail','Visit all 3 Mauryan places',tr('mauryan'),3,'MA'],
    ['erbad','Badami Chalukya trail','Visit Aihole, Pattadakal and Mahakuta',tr('badami'),3,'BC'],
    ['erwc','Kalyani Chalukya trail','Visit all 4 Western Chalukya places',tr('wchalukya'),4,'WC'],
    ['erhoy','Hoysala trail','Visit Somanathapura, Shravanabelagola and Doddagaddavalli',tr('hoysala'),3,'H'],
    ['ervij','Vijayanagara trail','Visit all 4 Vijayanagara places',tr('vijayanagara'),4,'VJ'],
    ['erbr','Mysore and Raj trail','Visit all 4 British-era places',tr('british'),4,'MY'],
    ['ertt','Time traveller','Visit places from 6 different history eras',eraN,6,'TT'],...pzBadges(),...fdBadges()]}
function badges(){
  const s=stats(),D=s.dists,has=l=>l.filter(d=>D.has(d)).length;
  const B=[
    ['first','First step','Mark your first place',s.ids.length,1,'1'],
    ['v10','Village hopper','Visit 10 villages',s.vv.length,10,'10'],
    ['v50','Village voyager','Visit 50 villages',s.vv.length,50,'50'],
    ['v100','Century','Visit 100 villages',s.vv.length,100,'100'],
    ['v500','Grand explorer','Visit 500 villages',s.vv.length,500,'500'],
    ['d5','District hopper','Touch 5 districts',D.size,5,'D5'],
    ['d15','Half the state','Touch 15 districts',D.size,15,'D15'],
    ['d31','All of Karnataka','Touch all 31 Karnataka districts',has(stDists('KA')),31,'31'],
    ['tn38','All of Tamil Nadu','Touch all 38 Tamil Nadu districts',has(stDists('TN')),38,'TN'],
    ['kl14','All of Kerala','Touch all 14 Kerala districts',has(stDists('KL')),14,'KL'],
    ['st3','Three states','Visit Karnataka, Tamil Nadu and Kerala',['KA','TN','KL'].filter(x=>has(stDists(x))>0).length,3,'3'],
    ['d83','All of the south','Touch all 83 districts',D.size,83,'83'],
    ['t25','Taluk trekker','Touch 25 taluks',s.tt.size,25,'T25'],
    ['coast','Coastal Karavali','Udupi, Dakshina & Uttara Kannada',has(['Udupi','Dakshina Kannada','Uttara Kannada']),3,'C'],
    ['kk','Kalyana Karnataka','All 7 north-east districts',has(['Bidar','Kalaburagi','Yadgir','Raichur','Koppal','Ballari','Vijayanagara']),7,'KK'],
    ['w25','Namma Bengaluru','Visit 25 Bengaluru wards',s.vw.length,25,'W25'],
    ['k1000','1,000 km²','Explore 1,000 km²',Math.floor(s.a),1000,'1K'],
    ['p100k','People person','Villages home to 1 lakh people',s.pop,100000,'1L'],
    ...trailBadges(),
    ...Object.entries(COLS).filter(([k,c])=>c.items.length<=60).map(([k,c])=>['c_'+k,c.title,'Finish the collection',c.items.filter(itemDone).length,c.items.length,c.title[0]])
  ];
  return B.map(([id,t,d,have,need,g])=>({id,t,d,have:Math.min(have,need),need,g,ok:have>=need}));
}
const earned=()=>new Set(badges().filter(b=>b.ok).map(b=>b.id));
const MEDAL_TONE=['var(--g1)','var(--g2)','color-mix(in srgb,var(--g1),var(--gl) 38%)','color-mix(in srgb,var(--g2),var(--gl) 38%)','color-mix(in srgb,var(--g1),var(--g2))','color-mix(in srgb,var(--g1),#000 28%)'];
const medal=(g,i)=>{const tone=MEDAL_TONE[i%6];return`<svg viewBox="0 0 52 52"><path d="M16 30 10 50l9-4 5 6 5-16zM36 30l6 20-9-4-5 6-5-16z" style="fill:color-mix(in srgb,${tone},#000 30%)"/><circle cx="26" cy="22" r="19" style="fill:${tone}"/><circle cx="26" cy="22" r="14.5" fill="none" style="stroke:var(--gl)" stroke-width="2"/><text x="26" y="27.5" text-anchor="middle" font-family="Outfit" font-weight="800" font-size="${g.length>2?12:15}" fill="#fff">${esc(g)}</text></svg>`};
// a full-screen celebration for each badge you earn (several in a row are shown one after another)
const bpQ=[];let bpOn=false;
function badgeParty(nb){if(!nb||!nb.length)return;const all=badges();nb.forEach(b=>bpQ.push({b,i:Math.max(0,all.findIndex(x=>x.id===b.id))}));if(!bpOn)bpNext()}
function bpNext(){const it=bpQ.shift();if(!it){bpOn=false;return}bpOn=true;const{b,i}=it,el=document.createElement('div');el.className='bpop';el.setAttribute('role','dialog');el.setAttribute('aria-label','Badge unlocked: '+b.t);
  const cf=Array.from({length:44},(_,k)=>'<i class="cf" style="left:'+(k*2.3+Math.random()*2).toFixed(1)+'%;background:'+cfCol(k)+';animation-delay:'+(Math.random()*.8).toFixed(2)+'s"></i>').join('');
  const sp=Array.from({length:8},(_,k)=>'<i class="sp" style="--a:'+(k*45)+'deg;animation-delay:'+(.7+k*.09).toFixed(2)+'s">✦</i>').join('');
  el.innerHTML='<div class="rays"></div>'+cf+'<div class="bc"><div class="med">'+medal(b.g,i)+sp+'</div><small class="k">'+(b.k||'Badge unlocked')+''+(bpQ.length?' · '+bpQ.length+' more':'')+'</small><h3>'+esc(b.t)+'</h3><p>'+esc(b.d)+'</p><small class="tap">Tap to continue</small></div>';
  document.body.appendChild(el);try{navigator.vibrate&&navigator.vibrate([30,60,30,60,90])}catch(e){}
  let done=false;const close=()=>{if(done)return;done=true;clearTimeout(t);el.classList.add('out');setTimeout(()=>{el.remove();bpNext()},300)};
  const t=setTimeout(close,4500);el.addEventListener('click',close)}
function drawBadges(){
  const B=badges(),n=B.filter(b=>b.ok).length;
  $('bTitle').textContent=`Badges · ${n} of ${B.length}`;
  $('bgrid').innerHTML=B.map((b,i)=>`<div class="bd ${b.ok?'':'lock'}">${medal(b.g,i)}<b>${esc(b.t)}</b>${esc(b.d)}${b.ok?'':`<div class="pb"><i style="width:${b.have/b.need*100}%"></i></div>${b.need>=1000?'':b.have+' / '+b.need}`}</div>`).join('');
  soon(drawCols,'exV');
}
let COLMODE='theme';try{COLMODE=localStorage.getItem('explored-ka-colmode')||'theme'}catch(e){}
// search every place in one go; while a search is typed the tiles step aside
function colFind(){
  const raw=$('colQ').value.trim(),q=raw.toLowerCase(),res=$('colQRes'),on=q.length>1;
  for(const id of['colGrid','cols','colSum'])$(id).style.display=on?'none':'';
  if(!on){res.innerHTML='';return}
  const o=nearOrigin(),hit=UNIQ.filter(p=>p.it.n.toLowerCase().includes(q)||(p.it.k&&p.it.k.includes(raw))||(byId[p.it.t]?.dt||'').toLowerCase().includes(q)||(p.it.vn||'').toLowerCase().includes(q));
  hit.sort((a,b)=>dkm(o.ll,a.it.ll)-dkm(o.ll,b.it.ll));
  res.innerHTML=hit.length?`<p class="muted">${hit.length} place${hit.length===1?'':'s'}${hit.length>40?', nearest 40 shown':''}</p><div class="plist">${hit.slice(0,40).map(p=>placeRow(p,Math.round(dkm(o.ll,p.it.ll))+' km',`${(MEM.get(pid(p.it))||[p.k]).map(k=>COLS[k]?.title).filter(Boolean).join(' · ')} · ${placeWhere(p.it)}`)).join('')}</div>`:'<p class="muted">No place matches that. Try part of the name or a district.</p>';
}
$('colQ').addEventListener('input',colFind);
$('colMode').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;COLMODE=b.dataset.m;try{localStorage.setItem('explored-ka-colmode',COLMODE)}catch(err){}selReset();COLSEL=null;COLF={d:'',t:'',nv:false};drawCols()});
async function goPlace(it){
  tab('mapV');const[lo,la]=it.ll;fitB([lo-.02,la-.02,lo+.02,la+.02],1);
  if(it.w&&byId[it.w]){fitB(byId[it.w].b,2.2);open(byId[it.w]);return}
  if(!it.v&&it.t&&byId[it.t]){fitB(byId[it.t].b,1.6);open(byId[it.t]);return}   // a taluk added to your own collection
  try{await loadTile(it.t);const u=byId[it.v];if(u){fitB(u.b,2.2);open(u)}}catch(err){toast('Could not load that place')}
}
const onPlaceTap=e=>{const b=e.target.closest('[data-col]');if(!b)return;e.preventDefault();
  if(SEL.on&&XT==='col'&&b.closest('#xCol')){togglePick(b);return}   // while selecting, a tap picks instead of opening
  goPlace(colItem(b.dataset.col,+b.dataset.j))};
['cols','colOne','nrList','wlList'].forEach(i=>$(i).addEventListener('click',onPlaceTap));$('exList').addEventListener('click',onPlaceTap);$('exPlanOut').addEventListener('click',onPlaceTap);

// ---------- what to visit now ----------
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const hav=(a,b)=>{const r=Math.PI/180,x=Math.sin((b[1]-a[1])*r/2)**2+Math.cos(a[1]*r)*Math.cos(b[1]*r)*Math.sin((b[0]-a[0])*r/2)**2;return 12742*Math.asin(Math.sqrt(x))};
const EXK='explored-ka-explore';
let EX={from:'',range:250,season:true,gps:null};
try{const s=JSON.parse(localStorage.getItem(EXK));if(s)EX={...EX,...s}}catch(e){}
EX.m=new Date().getMonth()+1;
const exSave=()=>{try{localStorage.setItem(EXK,JSON.stringify({from:EX.from,range:EX.range,season:EX.season,gps:EX.gps}))}catch(e){}};
const BLRT=x=>/^(bbmp|bengaluru|bangalore)/i.test(x.n);
const tn=t=>/^BBMP/.test(t.n)?(LANG==='kn'?'ಬೆಂಗಳೂರು':'Bengaluru'):nm(t);
function exOrigin(){
  if(EX.from==='gps'&&EX.gps)return{ll:EX.gps,name:'your location'};
  const t=TWN.find(x=>x.id===EX.from)||TWN.find(BLRT);
  return t?{ll:t.l,name:tn(t)}:{ll:[77.5946,12.9716],name:'Bengaluru'};
}
function exItems(){
  const o=exOrigin().ll,s=totals(),out=[];
  UNIQ.forEach(({k,j,it,col})=>{
    if(itemDone(it))return;
    const km=hav(o,it.ll),inS=!it.m||it.m[EX.m-1]==='1',tk=byId[it.t];
    if(EX.season&&!inS)return;if(EX.range&&km>EX.range)return;
    const nd=!!tk&&!s.dists.has(tk.dt),nt=!s.vt.has(it.t)&&!s.pv.has(it.t);
    const pk=inS&&!!it.m&&it.m.split('1').length-1<=6;   // only good for 6 months or fewer of the year
    const base=(inS?50:0)+(pk?20:0)+(nd?15:0)+(nt?10:0);
    out.push({k,j,it,km,inS,pk,nd,nt,base,score:base-km*.08,col,dt:tk?.dt||''});
  });
  return out.sort((a,b)=>b.score-a.score);
}
const exDist=n=>{const d=D.find(x=>x.n===n);return d?nm(d):n};
const exName=it=>LANG==='kn'&&it.k?it.k:it.n;
function exRender(){
  if(!D.length)return;
  const fm=$('exFrom');
  if(fm.options.length<2&&TWN.length)fm.innerHTML='<option value="gps">My location (GPS)</option>'+[...TWN].filter(t=>t.rank>=2).sort((a,b)=>tn(a).localeCompare(tn(b))).map(t=>`<option value="${t.id}">${esc(tn(t))}</option>`).join('');
  if(!$('exMonth').options.length)$('exMonth').innerHTML=MON.map((m,i)=>`<option value="${i+1}">${m}${i+1===new Date().getMonth()+1?' (now)':''}</option>`).join('');
  $('exMonth').value=EX.m;
  const o=exOrigin();
  fm.value=EX.from==='gps'&&!EX.gps?'':EX.from||TWN.find(BLRT)?.id||'';
  $('exRange').querySelectorAll('[data-r]').forEach(b=>b.classList.toggle('on',+b.dataset.r===EX.range));
  $('exSeason').checked=EX.season;
  try{const mo=$('exMonth').selectedOptions[0],fo=$('exFrom').selectedOptions[0];$('exFltS').innerHTML='<span>'+esc((mo?mo.text.replace(' (now)','').slice(0,3):'')+' · '+(fo?fo.text.replace('My location (GPS)','My location'):'')+' · '+(EX.range?EX.range+' km':'anywhere')+(EX.season?' · in season':''))+'</span><em>Change</em>'}catch(e){}
  const all=exItems(),cnt={},list=all.filter(r=>(cnt[r.dt]=(cnt[r.dt]||0)+1)<=4);
  $('exSub').textContent=`${all.length} unexplored place${all.length===1?'':'s'}${EX.season?' in season in '+MON[EX.m-1]:''} ${EX.range?'within '+EX.range+' km of':'from'} ${o.name}. Showing up to 4 per district; distances are in a straight line.`;
  $('exList').innerHTML=list.slice(0,30).map(r=>`<button class="item" data-col="${r.k}" data-j="${r.j}"><span class="m"><b>${esc(exName(r.it))}</b><small>${esc(exDist(r.dt))} · ${esc(r.col)}</small><span class="tags">${r.pk?'<i class="pk">Peak season</i>':r.inS?'<i class="in">In season</i>':'<i>Off season</i>'}${r.nd?'<i class="nw">New district</i>':r.nt?'<i class="nw">New taluk</i>':''}</span><small>${esc(r.it.s||'')}</small></span><span class="a">${Math.round(r.km)} km</span></button>`).join('')||'<p class="muted">Nothing matches. Try a longer distance, another month, or turn off “Only places in season”.</p>';
  $('exPlanOut').innerHTML='';
}
function exPlan(){
  const o=exOrigin(),all=exItems();
  if(!all.length){$('exPlanOut').innerHTML='<p class="muted">No places to plan with. Try a longer distance or another month.</p>';return}
  const stops=[all[0]];let cur=all[0].it.ll;
  while(stops.length<3){
    let best=null,bs=-1e9;
    for(const r of all){if(stops.includes(r))continue;const d=hav(cur,r.it.ll);if(d>120)continue;const sc=r.base+20-d*.15;if(sc>bs){bs=sc;best=r}}
    if(!best)break;stops.push(best);cur=best.it.ll;
  }
  let prev=o.ll,tot=0;
  const legs=stops.map(r=>{const d=hav(prev,r.it.ll);prev=r.it.ll;tot+=d;return d});
  tot+=hav(prev,o.ll);const road=Math.round(tot*1.3/10)*10;
  const w=stops.map(r=>r.it.ll[1]+','+r.it.ll[0]).join('%7C'),oc=o.ll[1]+','+o.ll[0];
  const newT=stops.filter(r=>r.nt).length,newD=stops.filter(r=>r.nd).length;
  $('exPlanOut').innerHTML=`<div class="plan"><h3>Your ${stops.length===1?'trip':'weekend trip'} from ${esc(o.name)}</h3>
  <ol>${stops.map((r,i)=>`<li><a href="#" data-col="${r.k}" data-j="${r.j}" style="color:var(--vt);font-weight:600">${esc(exName(r.it))}</a><br><small>${Math.round(legs[i])} km ${i?'from the previous stop':'from the start'} · ${esc(r.it.s||'')}</small></li>`).join('')}</ol>
  <p class="muted" style="margin:0 0 10px">About ${road} km by road there and back${newT?`, adding ${newT} new taluk${newT>1?'s':''}`:''}${newD?` and ${newD} new district${newD>1?'s':''}`:''}. Road distance is estimated.</p>
  <a class="btn vi" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/dir/?api=1&origin=${oc}&destination=${oc}&waypoints=${w}">Open route in Google Maps</a></div>`;
  $('exPlanOut').scrollIntoView({block:'nearest',behavior:'smooth'});
}
$('exMonth').onchange=()=>{EX.m=+$('exMonth').value;exRender()};
$('exRange').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;EX.range=+b.dataset.r;exSave();exRender()});
$('exSeason').onchange=()=>{EX.season=$('exSeason').checked;exSave();exRender()};
$('exPlan').onclick=exPlan;
$('exFrom').onchange=()=>{
  const v=$('exFrom').value;
  if(v!=='gps'){EX.from=v;exSave();exRender();return}
  if(!navigator.geolocation){toast('This browser has no GPS access');exRender();return}
  toast('Finding your location…');
  navigator.geolocation.getCurrentPosition(p=>{EX.gps=[p.coords.longitude,p.coords.latitude];EX.from='gps';exSave();exRender()},()=>{toast('Could not get your location. Pick a city instead.');exRender()},{timeout:15000,maximumAge:60000});
};

// ---------- shared drawing kit for the share cards ----------
function cardKit(x){
  const nc=document.createElement('canvas').getContext('2d'),hx=col=>{try{nc.fillStyle='#000';nc.fillStyle=col}catch(e){}const v=nc.fillStyle;return/^#[0-9a-f]{6}$/i.test(v)?v:'#0f5a47'};
  const rgb=col=>{const n=parseInt(hx(col).slice(1),16);return[n>>16,n>>8&255,n&255]};
  const mixc=(col,k,to)=>{const m=to==='w'?255:0;return'rgb('+rgb(col).map(v=>Math.round(v+(m-v)*k)).join(',')+')'};
  const al=(col,a)=>'rgba('+rgb(col).join(',')+','+a+')',WH=a=>'rgba(255,255,255,'+a+')';
  const tx=(s,X,Y,font,fill,al2,sp,mw)=>{x.save();x.font=font;x.fillStyle=fill;x.textAlign=al2||'left';if('letterSpacing' in x)x.letterSpacing=(sp||0)+'px';mw?x.fillText(s,X,Y,mw):x.fillText(s,X,Y);x.restore()};
  const tw=(s,font,sp)=>{x.save();x.font=font;if('letterSpacing' in x)x.letterSpacing=(sp||0)+'px';const w=x.measureText(s).width;x.restore();return w};
  const box=(X,Y,w,h,r,fill,line,lw)=>{x.beginPath();x.roundRect?x.roundRect(X,Y,w,h,r):x.rect(X,Y,w,h);if(fill){x.fillStyle=fill;x.fill()}if(line){x.strokeStyle=line;x.lineWidth=lw||2;x.stroke()}};
  return{hx,rgb,mixc,al,WH,tx,tw,box}}
// deep theme gradient, a soft glow behind the map and a fine dot grid
function cardBg(x,W,H,TH,gx,gy){const{mixc,al,WH}=cardKit(x);
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,mixc(TH.g1,.42,'b'));g.addColorStop(1,mixc(TH.g1,.8,'b'));x.fillStyle=g;x.fillRect(0,0,W,H);
  const r=x.createRadialGradient(gx,gy,30,gx,gy,700);r.addColorStop(0,al(TH.g2,.5));r.addColorStop(.55,al(TH.g2,.14));r.addColorStop(1,al(TH.g2,0));x.fillStyle=r;x.fillRect(0,0,W,H);
  x.fillStyle=WH(.055);for(let X=30;X<W;X+=48)for(let Y=30;Y<H;Y+=48)x.fillRect(X,Y,2,2)}
// ---------- shareable progress card ----------
let CARD='post';try{CARD=localStorage.getItem('explored-ka-card')==='story'?'story':'post'}catch(e){}
async function shareCard(){
  if(!T.length){toast('The map is still loading');return}
  openS('<h3>Your progress card</h3><p class="muted">Drawing your map…</p>');
  const s=stats(),B=badges().filter(b=>b.ok).length,story=CARD==='story';
  try{await Promise.all([...new Set(s.vv.map(i=>V[i].tk))].map(t=>loadTile(t)));}catch(e){}
  try{await document.fonts.ready}catch(e){}
  const W=1080,H=story?1920:1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const dsg=rewCur('design');let TH=KT.cur();
  const pc=TOTAL?s.a/TOTAL*100:0,pcs=pc>0&&pc<.1?pc.toFixed(3):pc<1?pc.toFixed(2):pc.toFixed(1);
  const sets=Object.values(COLS).map(c=>({t:c.title,n:c.items.filter(itemDone).length,of:c.items.length}));
  const seen=UNIQ.filter(p=>itemDone(p.it)).length,all=UNIQ.length;
  if(dsg==='classic'){
    TH=KT.cur();const VI=TH.mvs[0],VI2=TH.vi2[0],VI3=TH.mv3[0],INK='#0f1f1a',MUTE='#5b6d66';
    const box=(X,Y,w,h,r,fill)=>{x.fillStyle=fill;x.beginPath();x.roundRect?x.roundRect(X,Y,w,h,r):x.rect(X,Y,w,h);x.fill()};
    x.fillStyle='#f4f8f6';x.fillRect(0,0,W,H);
    {const hg=x.createLinearGradient(0,0,W,300);hg.addColorStop(0,TH.g1);hg.addColorStop(1,TH.g2);x.fillStyle=hg;x.fillRect(0,0,W,300)}
    x.fillStyle='#fff';x.font='600 40px Inter, sans-serif';x.fillText("I've explored",64,96);
    {const pl=ptsCalc(true);x.save();x.textAlign='right';x.globalAlpha=.9;x.font='700 32px Inter, sans-serif';x.fillText('Level '+pl.lv+' · '+pfTitle(),W-64,96);x.restore()}
    x.font='800 130px Outfit, sans-serif';x.fillText(pcs+'%',58,222);
    x.font='600 40px Inter, sans-serif';x.fillText('of Karnataka, TN and Kerala',64,272);
    // map
    const bx=[74.0,8.0,80.4,18.5],top=330,bot=1060,[ax,ay]=P(bx[0],bx[3]),[cx2,cy2]=P(bx[2],bx[1]);
    const k=Math.min((W-120)/(cx2-ax),(bot-top)/(cy2-ay)),ox=(W-(cx2-ax)*k)/2,oy=top;
    const tr=(lo,la)=>{const[px,py]=P(lo,la);return[ox+(px-ax)*k,oy+(py-ay)*k]};
    const path=rs=>{x.beginPath();for(const r of rs){r.forEach(([lo,la],i)=>{const[a,b]=tr(lo,la);i?x.lineTo(a,b):x.moveTo(a,b)});x.closePath()}};
    for(const t of T){path(t.r);x.fillStyle=s.vt.has(t.id)?VI2:s.pv.has(t.id)?VI3:'#efecf3';x.fill();x.strokeStyle='#d6d0df';x.lineWidth=1;x.stroke()}
    x.fillStyle=VI;
    for(const i of[...s.vv,...s.vw]){const u=byId[i];if(u){path(u.r);x.fill()}}
    // make tiny visits visible
    for(const i of[...s.vv,...s.vw]){const u=byId[i];if(!u)continue;const[a,b]=tr(u.l[0],u.l[1]);x.beginPath();x.arc(a,b,7,0,7);x.fill()}
    for(const d of D){path(d.r);x.strokeStyle='#8c839a';x.lineWidth=2;x.stroke()}
    // stats
    const st=[[s.vv.length.toLocaleString(),'villages'],[s.tt.size+'/'+T.length,'taluks'],[s.dists.size+'/'+D.length,'districts'],[s.a<100?s.a.toFixed(1):Math.round(s.a).toLocaleString(),'km²']];
    const bw=(W-64*2-3*16)/4;
    st.forEach(([v,l],i)=>{const X=64+i*(bw+16),Y=1090;box(X,Y,bw,140,22,'#fff');x.strokeStyle='#e6e2ec';x.lineWidth=2;x.stroke();
      x.fillStyle=INK;x.font='800 50px Outfit, sans-serif';x.textAlign='center';x.fillText(v,X+bw/2,Y+72,bw-20);x.fillStyle=MUTE;x.font='500 28px Inter, sans-serif';x.fillText(l,X+bw/2,Y+112);x.textAlign='left'});
    if(story){
      x.fillStyle=INK;x.font='800 46px Outfit, sans-serif';x.fillText(`Collections · ${seen} of ${all} places`,64,1322);
      sets.sort((a,b)=>b.n/b.of-a.n/a.of||b.n-a.n).slice(0,6).forEach((c,i)=>{const Y=1390+i*62;
        x.fillStyle=INK;x.font='600 30px Inter, sans-serif';x.fillText(c.t,64,Y,430);
        box(520,Y-20,380,18,9,'#e6e2ec');if(c.n)box(520,Y-20,Math.max(18,380*c.n/c.of),18,9,VI);
        x.fillStyle=MUTE;x.textAlign='right';x.fillText(`${c.n}/${c.of}`,W-64,Y);x.textAlign='left'});
      const last=Object.keys(V).sort((a,b)=>V[b].t-V[a].t).slice(0,3).map(visitName);
      if(last.length){x.fillStyle=MUTE;x.font='600 28px Inter, sans-serif';x.fillText('Latest visits',64,1782);x.fillStyle=INK;x.font="600 34px Inter, 'Noto Sans Kannada', sans-serif";x.fillText(last.join(' · '),64,1828,W-128)}
    }
    x.fillStyle=MUTE;x.font='500 30px Inter, sans-serif';
    x.fillText(`${PF.n?PF.n+' · ':''}${story?'':`${seen} of ${all} tourist places · `}${B} badge${B===1?'':'s'} · Explored Karnataka`,64,H-(story?36:50),W-128);
  }else{
    const TH0=KT.cur(),NO=dsg==='noir';TH=NO?{...TH0,g1:'#241d0c',g2:'#7a5c10',gl:'#f6d675'}:TH0;const GL=TH.gl;
    const{mixc,al,WH,tx,tw,box}=cardKit(x);
    // layout: story leaves room for the app's own buttons at the top and bottom
    const T0=story?170:0,brandY=100+T0,heroY=330+T0,subY=385+T0,mapTop=story?640:450,mapBot=story?1290:1170,statTop=story?660:470,bh=story?150:178,footY=story?1800:1262;
    cardBg(x,W,H,TH,740,(mapTop+mapBot)/2);
    // brand and level
    x.beginPath();x.arc(96,brandY-9,23,0,7);x.strokeStyle=GL;x.lineWidth=3.5;x.stroke();x.beginPath();x.arc(96,brandY-9,7,0,7);x.fillStyle=GL;x.fill();
    tx('EXPLORED KARNATAKA',140,brandY,'700 26px Inter, sans-serif',WH(.95),'left',5);
    {const pl=ptsCalc(true),lab='LEVEL '+pl.lv+' · '+pfTitle().toUpperCase(),f='700 21px Inter, sans-serif',w=tw(lab,f,3)+44;box(W-72-w,brandY-38,w,46,23,al(GL,.16),al(GL,.75),2);tx(lab,W-72-w/2+1.5,brandY-6,f,'#fff','center',3)}
    // headline figure
    {const f='800 200px Outfit, sans-serif',w=tw(pcs,f,-4);tx(pcs,66,heroY,f,'#fff','left',-4);tx('%',66+w+8,heroY,'800 96px Outfit, sans-serif',GL,'left',0)}
    tx('of Karnataka, TN and Kerala explored',72,subY,'500 36px Inter, sans-serif',WH(.78));
    // map
    const bx=[74.0,8.0,80.4,18.5],[ax,ay]=P(bx[0],bx[3]),[cx2,cy2]=P(bx[2],bx[1]),mx0=470,mx1=W-64,
      k=Math.min((mx1-mx0)/(cx2-ax),(mapBot-mapTop)/(cy2-ay)),ox=mx0+((mx1-mx0)-(cx2-ax)*k)/2,oy=mapTop+((mapBot-mapTop)-(cy2-ay)*k)/2;
    const tr=(lo,la)=>{const[px,py]=P(lo,la);return[ox+(px-ax)*k,oy+(py-ay)*k]};
    const path=(g,rs)=>{g.beginPath();for(const r of rs){r.forEach(([lo,la],i)=>{const[a,b]=tr(lo,la);i?g.lineTo(a,b):g.moveTo(a,b)});g.closePath()}};
    for(const t of T){path(x,t.r);x.fillStyle=s.vt.has(t.id)?al(GL,.5):s.pv.has(t.id)?al(GL,.2):WH(.075);x.fill();x.strokeStyle=WH(.12);x.lineWidth=1;x.stroke()}
    for(const d of D){path(x,d.r);x.strokeStyle=WH(.4);x.lineWidth=2;x.lineJoin='round';x.stroke()}
    {const oc=document.createElement('canvas');oc.width=W;oc.height=H;const o=oc.getContext('2d');o.fillStyle=GL;
     for(const i of[...s.vv,...s.vw]){const u=byId[i];if(!u)continue;path(o,u.r);o.fill();const[a,b]=tr(u.l[0],u.l[1]);o.beginPath();o.arc(a,b,6,0,7);o.fill()}
     x.save();x.shadowColor=GL;x.shadowBlur=30;x.drawImage(oc,0,0);x.restore();x.drawImage(oc,0,0)}
    // figures, stacked on the left
    const st=[[s.vv.length.toLocaleString(),'','VILLAGES'],[String(s.tt.size),'/'+T.length,'TALUKS'],[String(s.dists.size),'/'+D.length,'DISTRICTS'],[s.a<100?s.a.toFixed(1):Math.round(s.a).toLocaleString(),'','KM² EXPLORED']];
    st.forEach(([v,of,l],i)=>{const Y=statTop+i*bh,f='800 80px Outfit, sans-serif',w=tw(v,f,-1);tx(v,72,Y+72,f,'#fff','left',-1);if(of)tx(of,72+w+8,Y+72,'600 34px Inter, sans-serif',WH(.55));
      tx(l,74,Y+112,'600 22px Inter, sans-serif',al(GL,1),'left',4);if(i<st.length-1){x.fillStyle=WH(.13);x.fillRect(72,Y+bh-18,350,2)}});
    if(story){
      box(72,1340,W-144,250,28,WH(.07),WH(.14),2);
      tx('COLLECTIONS',108,1394,'700 22px Inter, sans-serif',al(GL,1),'left',4);tx(`${seen} of ${all} places`,W-108,1394,'600 26px Inter, sans-serif',WH(.75),'right');
      sets.sort((a,b)=>b.n/b.of-a.n/a.of||b.n-a.n).slice(0,3).forEach((c,i)=>{const Y=1446+i*54;
        tx(c.t,108,Y+8,'600 28px Inter, sans-serif','#fff','left',0,330);
        box(470,Y-8,380,16,8,WH(.16));if(c.n)box(470,Y-8,Math.max(16,380*c.n/c.of),16,8,GL);
        tx(`${c.n}/${c.of}`,W-108,Y+8,'600 26px Inter, sans-serif',WH(.75),'right')});
      const last=Object.keys(V).sort((a,b)=>V[b].t-V[a].t).slice(0,3).map(visitName);
      if(last.length){tx('LATEST VISITS',72,1640,'700 20px Inter, sans-serif',WH(.55),'left',4);tx(last.join(' · '),72,1682,"600 32px Inter, 'Noto Sans Kannada', sans-serif",'#fff','left',0,W-144)}
    }
    // footer
    x.fillStyle=WH(.16);x.fillRect(72,footY-50,W-144,2);
    tx(`${story?'':`${seen} of ${all} tourist places · `}${B} badge${B===1?'':'s'}`,72,footY,'600 28px Inter, sans-serif',WH(.85));
    tx((PF.n?PF.n+' · ':'')+new Date().toLocaleDateString(undefined,{month:'long',year:'numeric'}),W-72,footY,'500 26px Inter, sans-serif',WH(.55),'right',0,560);
  }
  rewFrame(x,W,H,TH);
  const url=c.toDataURL('image/png');
  const txt=`I've explored ${pcs}% of Karnataka, Tamil Nadu and Kerala: ${s.vv.length} villages, ${s.tt.size} taluks, ${s.dists.size} of ${D.length} districts and ${seen} of ${all} tourist places. Map yours: ${location.origin+location.pathname}`;
  const file=await new Promise(r=>c.toBlob(b=>r(b&&new File([b],'explored-karnataka.png',{type:'image/png'})),'image/png'));
  const canShare=!!(file&&navigator.canShare&&navigator.canShare({files:[file]}));
  openS(`<h3>Your progress card</h3><div class="seg" id="cardF"><button data-f="post" class="${story?'':'on'}">Post</button><button data-f="story" class="${story?'on':''}">Story</button></div>
  <img class="shareimg" id="cardImg" src="${url}" alt="Your Karnataka exploration card: ${esc(pcs)}% explored">
  <div class="row">${canShare?'<button class="btn vi" id="cardShare">Share</button>':''}<a class="btn ${canShare?'ghost':'vi'}" id="cardSave" download="explored-karnataka.png" href="${url}" style="display:grid;place-items:center;text-decoration:none">Save image</a></div>
  <div class="row"><button class="btn ghost" id="cpT">Copy caption</button><button class="btn ghost" data-close>Close</button></div>`);
  if(canShare)$('cardShare').onclick=async()=>{try{await navigator.share({files:[file],text:txt})}catch(e){if(e.name!=='AbortError')toast('Sharing failed. Use Save image instead.')}};
  $('cardF').onclick=e=>{const b=e.target.closest('[data-f]');if(!b||b.dataset.f===CARD)return;CARD=b.dataset.f;try{localStorage.setItem('explored-ka-card',CARD)}catch(err){}shareCard()};
  $('cpT').onclick=async()=>{try{await navigator.clipboard.writeText(txt);toast('Caption copied')}catch(e){toast('Copy blocked here')}};
}
document.addEventListener('click',e=>{if(e.target.closest('[data-share]'))shareCard()});
// ---------- district share card ----------
async function distCard(dn){
  const d=D.find(x=>x.n===dn);if(!d)return;
  if(!T.length){toast('The map is still loading');return}
  openS('<h3>'+esc(nm(d))+' card</h3><p class="muted">Drawing the map…</p>');
  await loadT().catch(()=>{});
  const s=stats(),B=badges().filter(b=>b.ok).length,story=CARD==='story',tk=T.filter(t=>t.dt===dn),tkIds=new Set(tk.map(t=>t.id));
  const vv=s.vv.filter(i=>V[i]&&tkIds.has(V[i].tk));
  try{await Promise.all([...new Set(vv.map(i=>V[i].tk))].map(t=>loadTile(t)))}catch(e){}
  try{await document.fonts.ready}catch(e){}
  const nv=tk.reduce((a,t)=>a+(t.nv||0),0),tv=tk.filter(t=>V[t.id]||s.pv.has(t.id)).length,area=tk.reduce((a,t)=>a+t.a,0);
  const its=allPlaces().filter(p=>byId[p.it.t]?.dt===dn),pd=its.filter(p=>itemDone(p.it)).length;
  const W=1080,H=story?1920:1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const dsg=rewCur('design');let TH=KT.cur();
  if(dsg==='classic'){
    TH=KT.cur();const VI=TH.mvs[0],VI2=TH.vi2[0],VI3=TH.mv3[0],INK='#0f1f1a',MUTE='#5b6d66';
    const box=(X,Y,w,h,r,fill)=>{x.fillStyle=fill;x.beginPath();x.roundRect?x.roundRect(X,Y,w,h,r):x.rect(X,Y,w,h);x.fill()};
    x.fillStyle='#f4f8f6';x.fillRect(0,0,W,H);{const hg=x.createLinearGradient(0,0,W,300);hg.addColorStop(0,TH.g1);hg.addColorStop(1,TH.g2);x.fillStyle=hg;x.fillRect(0,0,W,300)}
    x.fillStyle='#fff';x.font='600 36px Inter, sans-serif';x.fillText("I've been exploring",64,84);
    x.font='800 112px Outfit, sans-serif';x.fillText(d.n,58,196,W-120);
    x.font="600 44px Inter, 'Noto Sans Kannada', sans-serif";x.fillText((d.k?d.k+'  ·  ':'')+'Karnataka',64,262,W-128);
    const bx=d.b,top=330,bot=1060,[ax,ay]=P(bx[0],bx[3]),[cx2,cy2]=P(bx[2],bx[1]);
    const k=Math.min((W-140)/(cx2-ax),(bot-top)/(cy2-ay)),ox=(W-(cx2-ax)*k)/2,oy=top+((bot-top)-(cy2-ay)*k)/2;
    const tr=(lo,la)=>{const[px,py]=P(lo,la);return[ox+(px-ax)*k,oy+(py-ay)*k]};
    const path=rs=>{x.beginPath();for(const r of rs){r.forEach(([lo,la],i)=>{const[a,b]=tr(lo,la);i?x.lineTo(a,b):x.moveTo(a,b)});x.closePath()}};
    for(const t of tk){path(t.r);x.fillStyle=(V[t.id])?VI2:s.pv.has(t.id)?VI3:'#efecf3';x.fill();x.strokeStyle='#d6d0df';x.lineWidth=2;x.stroke()}
    x.fillStyle=VI;for(const i of vv){const u=byId[i];if(u&&u.r){path(u.r);x.fill();const[a,b]=tr(u.l[0],u.l[1]);x.beginPath();x.arc(a,b,8,0,7);x.fill()}}
    path(d.r);x.strokeStyle='#8c839a';x.lineWidth=4;x.stroke();
    const st=[[vv.length.toLocaleString()+'/'+nv.toLocaleString(),'villages'],[tv+'/'+tk.length,'taluks'],[pd+'/'+its.length,'places'],[Math.round(area).toLocaleString(),'km²']];
    const bw=(W-64*2-3*16)/4;
    st.forEach(([v,l],i)=>{const X=64+i*(bw+16),Y=1090;box(X,Y,bw,140,22,'#fff');x.strokeStyle='#e6e2ec';x.lineWidth=2;x.stroke();
      x.fillStyle=INK;x.font='800 44px Outfit, sans-serif';x.textAlign='center';x.fillText(v,X+bw/2,Y+72,bw-20);x.fillStyle=MUTE;x.font='500 28px Inter, sans-serif';x.fillText(l,X+bw/2,Y+112);x.textAlign='left'});
    if(story){
      x.fillStyle=INK;x.font='800 46px Outfit, sans-serif';x.fillText('Taluks',64,1322);
      tk.map(t=>({n:nm(t),a:vInTaluk(t.id),of:t.nv||0})).sort((a,b)=>b.a/(b.of||1)-a.a/(a.of||1)||b.a-a.a).slice(0,7).forEach((t,i)=>{const Y=1392+i*62;
        x.fillStyle=INK;x.font="600 30px Inter, 'Noto Sans Kannada', sans-serif";x.fillText(t.n,64,Y,430);
        box(520,Y-20,380,18,9,'#e6e2ec');if(t.a)box(520,Y-20,Math.max(18,380*t.a/(t.of||1)),18,9,VI);
        x.fillStyle=MUTE;x.textAlign='right';x.fillText(t.a+'/'+t.of,W-64,Y);x.textAlign='left'})}
    x.fillStyle=MUTE;x.font='500 30px Inter, sans-serif';x.fillText(B+' badge'+(B===1?'':'s')+' · Explored Karnataka',64,H-(story?36:50),W-128);
  }else{
    const TH0=KT.cur(),NO=dsg==='noir';TH=NO?{...TH0,g1:'#241d0c',g2:'#7a5c10',gl:'#f6d675'}:TH0;const GL=TH.gl,{mixc,al,WH,tx,tw,box}=cardKit(x);
    const T0=story?170:0,mapTop=story?640:460,mapBot=story?1170:1030,rowY=story?1200:1065,footY=story?1830:1295,brandY=100+T0;
    cardBg(x,W,H,TH,540,(mapTop+mapBot)/2);
    x.beginPath();x.arc(96,brandY-9,23,0,7);x.strokeStyle=GL;x.lineWidth=3.5;x.stroke();x.beginPath();x.arc(96,brandY-9,7,0,7);x.fillStyle=GL;x.fill();
    tx('EXPLORED KARNATAKA',140,brandY,'700 26px Inter, sans-serif',WH(.95),'left',5);
    {const lab='DISTRICT CARD',f='700 21px Inter, sans-serif',w=tw(lab,f,3)+44;box(W-72-w,brandY-38,w,46,23,al(GL,.16),al(GL,.75),2);tx(lab,W-72-w/2+1.5,brandY-6,f,'#fff','center',3)}
    const pcv=nv?vv.length/nv*100:0,pcs=pcv>0&&pcv<1?pcv.toFixed(2):pcv.toFixed(1);
    tx(d.n,68,brandY+150,'800 118px Outfit, sans-serif','#fff','left',-2,W-136);
    tx((d.k?d.k+'  ·  ':'')+'Karnataka',72,brandY+210,"500 40px Inter, 'Noto Sans Kannada', sans-serif",WH(.75),'left',0,W-144);
    {const f='800 76px Outfit, sans-serif',w=tw(pcs,f,-1);tx(pcs,72,brandY+300,f,'#fff','left',-1);tx('%',72+w+4,brandY+300,'800 46px Outfit, sans-serif',GL);tx('of villages explored',72+w+60,brandY+300,'500 34px Inter, sans-serif',WH(.75))}
    const bx=d.b,[ax,ay]=P(bx[0],bx[3]),[cx2,cy2]=P(bx[2],bx[1]),mx0=72,mx1=W-72;
    const k=Math.min((mx1-mx0)/(cx2-ax),(mapBot-mapTop)/(cy2-ay)),ox=mx0+((mx1-mx0)-(cx2-ax)*k)/2,oy=mapTop+((mapBot-mapTop)-(cy2-ay)*k)/2;
    const tr=(lo,la)=>{const[px,py]=P(lo,la);return[ox+(px-ax)*k,oy+(py-ay)*k]};
    const path=(g,rs)=>{g.beginPath();for(const r of rs){r.forEach(([lo,la],i)=>{const[a,b]=tr(lo,la);i?g.lineTo(a,b):g.moveTo(a,b)});g.closePath()}};
    for(const t of tk){path(x,t.r);x.fillStyle=V[t.id]?al(GL,.5):s.pv.has(t.id)?al(GL,.2):WH(.075);x.fill();x.strokeStyle=WH(.25);x.lineWidth=2;x.lineJoin='round';x.stroke()}
    {const oc=document.createElement('canvas');oc.width=W;oc.height=H;const o=oc.getContext('2d');o.fillStyle=GL;
     for(const i of vv){const u=byId[i];if(u&&u.r){path(o,u.r);o.fill();const[a,b]=tr(u.l[0],u.l[1]);o.beginPath();o.arc(a,b,8,0,7);o.fill()}}
     x.save();x.shadowColor=GL;x.shadowBlur=30;x.drawImage(oc,0,0);x.restore();x.drawImage(oc,0,0)}
    path(x,d.r);x.strokeStyle=WH(.75);x.lineWidth=4;x.stroke();
    const st=[[vv.length.toLocaleString()+'/'+nv.toLocaleString(),'VILLAGES'],[tv+'/'+tk.length,'TALUKS'],[pd+'/'+its.length,'PLACES'],[Math.round(area).toLocaleString(),'KM²']];
    const bw=(W-144-3*16)/4;
    st.forEach(([v,l],i)=>{const X=72+i*(bw+16);box(X,rowY,bw,150,22,WH(.07),WH(.14),2);tx(v,X+bw/2,rowY+78,'800 44px Outfit, sans-serif','#fff','center',-.5,bw-20);tx(l,X+bw/2+1.5,rowY+120,'700 20px Inter, sans-serif',al(GL,1),'center',3)});
    if(story){
      box(72,1390,W-144,352,28,WH(.07),WH(.14),2);tx('TALUKS',108,1444,'700 22px Inter, sans-serif',al(GL,1),'left',4);
      tk.map(t=>({n:nm(t),a:vInTaluk(t.id),of:t.nv||0})).sort((a,b)=>b.a/(b.of||1)-a.a/(a.of||1)||b.a-a.a).slice(0,5).forEach((t,i)=>{const Y=1500+i*50;
        tx(t.n,108,Y+8,"600 27px Inter, 'Noto Sans Kannada', sans-serif",'#fff','left',0,330);
        box(470,Y-8,380,16,8,WH(.16));if(t.a)box(470,Y-8,Math.max(16,380*t.a/(t.of||1)),16,8,GL);
        tx(t.a+'/'+t.of,W-108,Y+8,'600 26px Inter, sans-serif',WH(.75),'right')})}
    x.fillStyle=WH(.16);x.fillRect(72,footY-50,W-144,2);
    tx(B+' badge'+(B===1?'':'s'),72,footY,'600 28px Inter, sans-serif',WH(.85));
    tx((PF.n?PF.n+' · ':'')+new Date().toLocaleDateString(undefined,{month:'long',year:'numeric'}),W-72,footY,'500 26px Inter, sans-serif',WH(.55),'right',0,560);
  }
  rewFrame(x,W,H,TH);
  const url=c.toDataURL('image/png'),pct=nv?(vv.length/nv*100).toFixed(1):'0';
  const txt='I\'ve explored '+vv.length+' of '+nv+' villages ('+pct+'%) and '+tv+' of '+tk.length+' taluks in '+d.n+' district, Karnataka.';
  const file=await new Promise(r=>c.toBlob(b=>r(b&&new File([b],'explored-'+dn.toLowerCase().replace(/[^a-z]+/g,'-')+'.png',{type:'image/png'})),'image/png'));
  const canShare=!!(file&&navigator.canShare&&navigator.canShare({files:[file]}));
  openS(`<button class="xb" data-close aria-label="Close">✕</button><h3>${esc(nm(d))} card</h3><div class="seg" id="cardF"><button data-f="post" class="${story?'':'on'}">Post</button><button data-f="story" class="${story?'on':''}">Story</button></div>
  <img class="shareimg" src="${url}" alt="Your ${esc(d.n)} district card: ${vv.length} of ${nv} villages explored">
  <div class="row">${canShare?'<button class="btn vi" id="cardShare">Share</button>':''}<a class="btn ${canShare?'ghost':'vi'}" download="${esc(file.name)}" href="${url}" style="display:grid;place-items:center;text-decoration:none">Save image</a></div>
  <div class="row"><button class="btn ghost" id="cpT">Copy caption</button><button class="btn ghost" data-dinfo2="${esc(dn)}">Back to district</button></div>`);
  if(canShare)$('cardShare').onclick=async()=>{try{await navigator.share({files:[file],text:txt})}catch(e){if(e.name!=='AbortError')toast('Sharing failed. Use Save image instead.')}};
  $('cardF').onclick=e=>{const b=e.target.closest('[data-f]');if(!b||b.dataset.f===CARD)return;CARD=b.dataset.f;try{localStorage.setItem('explored-ka-card',CARD)}catch(err){}distCard(dn)};
  $('cpT').onclick=async()=>{try{await navigator.clipboard.writeText(txt);toast('Caption copied')}catch(e){toast('Copy blocked here')}};
}


// ---------- notes & photos ----------
$('sheet').addEventListener('input',e=>{if(e.target.id==='nNote'&&sel&&V[sel.id]){V[sel.id].note=e.target.value.slice(0,2000);save();clearTimeout(window._nt);window._nt=setTimeout(paint,600)}});
function shrink(file,max){return new Promise((res,rej)=>{const img=new Image(),url=URL.createObjectURL(file);img.onload=()=>{const k=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);res(c.toDataURL('image/jpeg',.72))};img.onerror=()=>{URL.revokeObjectURL(url);rej()};img.src=url})}
$('sheet').addEventListener('change',async e=>{if(e.target.id!=='nPh'||!sel||!V[sel.id])return;const f=e.target.files[0];if(!f)return;
  const u=sel;try{const p=await readProof(f,u);try{await PH.put(u.id,p.ph)}catch(err){throw'This browser can’t store photos.'}V[u.id].ph=1;V[u.id].pf=p.pf;save();paint();open(u)}catch(err){toast(typeof err==='string'?err:'Could not read that photo')}});
$('sheet').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;
  if(b.dataset.a==='near'&&sel)nearby(sel.c||sel.l,'nOut')});

// ---------- nearby unexplored ----------
const DIR8=['N','NE','E','SE','S','SW','W','NW'];
function dkm(a,b){const kx=111.32*Math.cos(a[1]*Math.PI/180);return Math.hypot((b[0]-a[0])*kx,(b[1]-a[1])*110.57)}
function brg(a,b){const kx=Math.cos(a[1]*Math.PI/180);let d=Math.atan2((b[0]-a[0])*kx,b[1]-a[1])*180/Math.PI;return DIR8[Math.round((d+360)%360/45)%8]}
async function nearby(pt,outId){
  const out=$(outId);out.innerHTML='<p class="muted">Looking for nearby villages…</p>';
  const ts=T.filter(t=>t.b[0]-.35<pt[0]&&t.b[2]+.35>pt[0]&&t.b[1]-.35<pt[1]&&t.b[3]+.35>pt[1]).slice(0,14);
  try{await Promise.all(ts.map(t=>loadTile(t.id)))}catch(e){}
  const c=[];for(const t of ts)for(const v of tiles[t.id]||[])if(!V[v.id]&&!V[v.tk]&&!/^unnamed/i.test(v.n))c.push([dkm(pt,v.l),v]);
  c.sort((a,b)=>a[0]-b[0]);const top=c.filter(x=>x[0]>.3).slice(0,6);
  out.innerHTML=top.length?top.map(([d,v])=>`<button class="item" data-go="${v.id}"><span class="sw" style="background:var(--vi3)"></span><span class="m"><b>${esc(v.n)}</b><small>${esc(byId[v.tk]?.n||'')} taluk${v.pop?` · ${(+v.pop).toLocaleString()} people`:''}</small></span><span class="a">${d<10?d.toFixed(1):Math.round(d)} km ${brg(pt,v.l)}</span></button>`).join(''):'<p class="muted">No unexplored villages found nearby.</p>';
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;const u=byId[b.dataset.go];if(!u)return;closeS();tab('mapV');fitB(u.b,2.2);open(u)});
$('nearMe').onclick=()=>{
  let pt=me?L(me[0],me[1]):null;
  if(!pt){const last=Object.keys(V).sort((a,b)=>V[b].t-V[a].t)[0];const u=last&&(byId[last]||null);if(u)pt=u.c||u.l;else if(last&&V[last].b){const b=V[last].b;pt=[(b[0]+b[2])/2,(b[1]+b[3])/2]}}
  if(!pt){toast('Mark a place first, then I can suggest villages near it');return}
  openS('<h3>Nearby unexplored villages</h3><p class="muted">Closest villages you haven’t visited yet, from your last spot. Distances are straight-line.</p><div id="nOut2"></div><div class="row"><button class="btn ghost" data-close>Close</button></div>');nearby(pt,'nOut2')};

// ---------- import from photo locations (EXIF GPS) ----------
function exif(buf){
  const d=new DataView(buf);if(d.getUint16(0)!==0xFFD8)return null;let o=2;
  while(o<d.byteLength-4){const m=d.getUint16(o);if((m&0xFF00)!==0xFF00)return null;const len=d.getUint16(o+2);
    if(m===0xFFE1&&d.getUint32(o+4)===0x45786966){const t=o+10,le=d.getUint16(t)===0x4949,u16=p=>d.getUint16(p,le),u32=p=>d.getUint32(p,le);
      const ifd=(p)=>{const n=u16(p),r={};for(let i=0;i<n;i++){const e=p+2+i*12;r[u16(e)]={type:u16(e+2),count:u32(e+4),off:e+8}}return r};
      const ent=(e)=>{if(!e)return null;const v=e.count*({2:1,5:8,10:8,3:2,4:4}[e.type]||1)>4?t+u32(e.off):e.off;return v};
      const rat=(e)=>{const p=ent(e);return[0,1,2].map(i=>u32(p+i*8)/u32(p+i*8+4))};
      const str=(e)=>{const p=ent(e);let s='';for(let i=0;i<e.count-1;i++)s+=String.fromCharCode(d.getUint8(p+i));return s};
      const i0=ifd(t+u32(t+4));let date=null;
      if(i0[0x8769]){const ex=ifd(t+u32(i0[0x8769].off));if(ex[0x9003])date=str(ex[0x9003])}
      if(!date&&i0[0x0132])date=str(i0[0x0132]);
      if(!i0[0x8825])return{date};const g=ifd(t+u32(i0[0x8825].off));if(!g[2]||!g[4])return{date};
      const dm=a=>a[0]+a[1]/60+a[2]/3600;let la=dm(rat(g[2])),lo=dm(rat(g[4]));
      if(g[1]&&String.fromCharCode(d.getUint8(g[1].off))==='S')la=-la;if(g[3]&&String.fromCharCode(d.getUint8(g[3].off))==='W')lo=-lo;
      return{la,lo,date}}
    o+=2+len}
  return null}
$('phIn').addEventListener('change',async e=>{
  const fs=[...e.target.files];e.target.value='';if(!fs.length)return;
  openS(`<h3>Importing from ${fs.length} photo${fs.length>1?'s':''}</h3><p class="muted" id="impP">Reading photo locations…</p>`);
  const before=earned();let geo=0,inKA=0,added=[],seen=new Set();
  for(let i=0;i<fs.length;i++){
    $('impP')&&($('impP').textContent=`Reading photo ${i+1} of ${fs.length}…`);
    let r=null;try{r=exif(await fs[i].slice(0,262144).arrayBuffer())}catch(err){}
    if(!r||r.la==null||!(r.la||r.lo))continue;geo++;
    const u=await findAt(r.lo,r.la);if(!u)continue;inKA++;
    const m=r.date&&r.date.match(/(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d)/),t=m?new Date(+m[1],m[2]-1,+m[3],+m[4],+m[5]).getTime():fs[i].lastModified||Date.now();
    // the photo itself is the proof: keep it, and give older visits without a photo one
    if(V[u.id]&&V[u.id].ph){if(t<V[u.id].t)V[u.id].t=t;continue}
    if(seen.has(u.id))continue;
    let ph;try{ph=await shrink(fs[i],560);await PH.put(u.id,ph)}catch(err){continue}
    seen.add(u.id);
    if(V[u.id]){V[u.id].ph=1;V[u.id].pf='exif';if(t<V[u.id].t)V[u.id].t=t;continue}
    V[u.id]={...entry(u,t),ph:1,pf:'exif'};added.push(u);
  }
  save();paint();
  const nb=badges().filter(b=>b.ok&&!before.has(b.id));if(nb.length)setTimeout(()=>badgeParty(nb),900);
  openS(`<h3>${added.length?`${added.length} new place${added.length>1?'s':''} explored!`:'No new places'}</h3>
  <p class="muted">${fs.length} photos checked · ${geo} had a location · ${inKA} were on the map. Each photo is kept as proof, and visit dates come from when it was taken.</p>
  ${nb.length?`<div class="box">Badges unlocked: <b>${nb.map(b=>esc(b.t)).join(', ')}</b></div>`:''}
  ${added.slice(0,30).map(u=>`<button class="item" data-go="${u.id}"><span class="sw"></span><span class="m"><b>${esc(u.n)}</b><small>${isV(u)?esc(byId[u.tk]?.n||'')+' taluk':isW(u)?'Bengaluru ward':'Taluk'}</small></span><span class="a">${fa(u.a)}</span></button>`).join('')}
  ${geo===0?'<p class="muted">None of these photos had location data. Check that your camera saves location, and share the original photo (WhatsApp and screenshots remove it). On iPhone, pick photos from the Files app or set Camera format to “Most Compatible” so they are JPEG.</p>':''}
  <div class="row"><button class="btn ghost" data-close>Done</button></div>`);
});

// ---------- backup, restore, export ----------
const cp=async(t,msg)=>{try{await navigator.clipboard.writeText(t);toast(msg)}catch(e){openS(`<h3>Copy this text</h3><p class="muted">Copying is blocked here. Select all and copy it by hand.</p><textarea class="f" rows="8" readonly>${esc(t)}</textarea><div class="row"><button class="btn ghost" data-close>Close</button></div>`)}};
// A backup holds visits, notes, photos, GPS trips, saved trails, your list and collections, food ticks, the wallet, and every setting and choice
// you have made (the PRK list below). Left out on purpose: things that belong to one phone, such as its last GPS fix, a hand-set position, a trail being
// recorded right now, the map position, how much is saved offline, and the install card. Restoring merges: places you already have are never overwritten.
async function bkBuild(withPhotos=true){
  const visits={},photos={};
  for(const k in V){visits[k]={...V[k]};if(withPhotos)for(const key of photoKeys(k)){try{const p=await PH.get(key);if(p)photos[key]=p}catch(e){}}}
  return{app:'explored-ka',v:5,when:new Date().toISOString(),visits,photos,tracks:TRK,wish:[...WISH],custom:CUST,food:FD,prefs:bkPrefs(),trails:TRL,wallet:await wlBackup(withPhotos)};
}
function bkStat(){
  const n=Object.keys(V).length,s=$('bkStat');if(!s)return;
  s.textContent=ST.bkDate?`Last backup: ${new Date(ST.bkDate).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'})} · ${Math.max(0,n-ST.bkAt)} new place${n-ST.bkAt===1?'':'s'} since.`:n?`You have ${n} place${n===1?'':'s'} and no backup yet.`:'Nothing to back up yet.';
}
async function bkDownload(){
  const n=Object.keys(V).length;if(!n){toast('Nothing to back up yet');return}
  const blob=new Blob([JSON.stringify(await bkBuild())],{type:'application/json'}),a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download=`explored-karnataka-backup-${new Date().toISOString().slice(0,10)}.json`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  ST.bkAt=ST.bkAsk=n;ST.bkDate=Date.now();stSave();bkStat();toast(`Backup saved: ${n} place${n===1?'':'s'}, ${(blob.size/1048576).toFixed(1)} MB`);
}
const bkNum=x=>Number.isFinite(+x)&&x!==null&&x!==''?+x:undefined,bkStr=(x,n=80)=>typeof x==='string'?x.slice(0,n):undefined;
async function bkRestore(j,opt){
  if(!j||j.app!=='explored-ka'||!j.visits||typeof j.visits!=='object')throw 0;
  let n=0,ph=0,tn=0;
  const wm=Object.keys(j.visits).some(WOLD)||(Array.isArray(j.custom)&&JSON.stringify(j.custom).includes('"w":"w'))?await wardMap():null,wk=k=>wm&&WOLD(k)&&wm[k]&&byId[wm[k]]?wm[k]:k;   // a backup made before the 369-ward map
  for(const k0 in j.visits){const e=j.visits[k0],k=wk(k0);
    if(!/^[tvwk]\w*$/.test(k)||!e||typeof e!=='object'||typeof e.t!=='number'||V[k])continue;
    const o={t:e.t,a:bkNum(e.a),tk:bkStr(e.tk),n:bkStr(e.n),k:bkStr(e.k),pop:bkNum(e.pop),h:bkStr(e.h),no:bkStr(e.no,10),town:bkStr(e.town),note:bkStr(e.note,2000),src:e.src==='gps'?'gps':undefined,
      b:Array.isArray(e.b)&&e.b.length===4&&e.b.every(x=>bkNum(x)!==undefined)?e.b.map(Number):undefined};
    const p=j.photos&&j.photos[k0];
    if(e.ph&&typeof p==='string'&&/^data:image\/(jpeg|png);base64,/.test(p)&&p.length<3e6){try{await PH.put(k,p);o.ph=1;ph++;if(e.pf==='exif'||e.pf==='photo')o.pf=e.pf}catch(err){}}
    if(e.pf==='gps')o.pf='gps';
    if(Array.isArray(e.g))for(const i of e.g.slice(0,JMAX)){if(!Number.isInteger(i)||i<1)continue;const q=j.photos&&j.photos[k0+'#'+i];
      if(typeof q==='string'&&/^data:image\/(jpeg|png);base64,/.test(q)&&q.length<3e6){try{await PH.put(k+'#'+i,q);(o.g??=[]).push(i);ph++}catch(err){}}}
    for(const x in o)if(o[x]===undefined)delete o[x];
    V[k]=o;n++}
  if(Array.isArray(j.tracks))for(const t of j.tracks.slice(-30)){
    if(!t||!Array.isArray(t.p)||TRK.some(x=>x.d===t.d))continue;
    const p=t.p.filter(q=>Array.isArray(q)&&bkNum(q[0])!==undefined&&bkNum(q[1])!==undefined).map(q=>[+q[0],+q[1]]).slice(0,6000);
    if(p.length>1){TRK.push({n:bkStr(t.n)||'Trip',d:bkNum(t.d)||Date.now(),p});tn++}}
  if(Array.isArray(j.wish))for(const w of j.wish.slice(0,500))if(typeof w==='string'&&w.length<120)WISH.add(w);
  if(Array.isArray(j.custom)){const cl=cleanCust(j.custom);if(wm)wardItems(cl,wm);CUST.push(...cl);custSave()}
  if(j.food&&typeof j.food==='object'){for(const k of Object.keys(j.food).slice(0,400)){const e=j.food[k];if(typeof k==='string'&&k.length<120&&k.includes('|')&&e&&typeof e.t==='number'&&['sweet','snack','dish','drink'].includes(e.c)&&!FD[k])FD[k]={t:e.t,c:e.c}}fdSave()}
  if(Array.isArray(j.trails))tlMerge(j.trails);
  if(j.wallet)await wlMerge(j.wallet);
  const pr=j.prefs&&typeof j.prefs==='object'?bkApplyPrefs(j.prefs,!!(opt&&opt.prefs)):0;
  proLoad();
  migRefs();wishSave();TRK.sort((a,b)=>a.d-b.d);saveTrk();save();
  ST.bkAt=ST.bkAsk=Object.keys(V).length;stSave();   // what you just restored counts as backed up
  paint();drawTracks();tripsDraw();bkStat();return{n,ph,tn,pr};
}
const bkDone=r=>{closeS();toast(`Restored ${r.n} place${r.n===1?'':'s'}${r.ph?`, ${r.ph} photo${r.ph===1?'':'s'}`:''}${r.tn?` and ${r.tn} trip${r.tn===1?'':'s'}`:''}`)};
$('bkFile').onclick=bkDownload;
// Drive backup with no setup: share the backup file and pick Google Drive in the share sheet; restore by choosing the file from Drive
let BKD=null;   // a backup file that is ready to share
const bkDLabel='Send backup to Google Drive';
async function bkDriveShare(auto){const b=$('bkDrive'),n=Object.keys(V).length;
  try{await navigator.share({files:[BKD.file],title:'Explored Karnataka backup'});ST.bkAt=ST.bkAsk=n;ST.bkDate=Date.now();stSave();bkStat();BKD=null;b.textContent=bkDLabel;toast('Choose Drive in the list to save it there')}
  catch(e){if(e&&e.name==='AbortError'){BKD=null;b.textContent=bkDLabel;return}
    if(auto&&e&&e.name==='NotAllowedError'){b.textContent='Tap again to choose Drive';toast('Backup ready. Tap the button again to share it');return}   // phones only open the share list straight after a tap
    BKD=null;b.textContent=bkDLabel;toast('Sharing failed'+(e&&e.name?' ('+e.name+')':'')+'. Saving the file to Downloads instead');try{await bkDownload()}catch(x){}}}
$('bkDrive').onclick=async()=>{const n=Object.keys(V).length;if(!n){toast('Nothing to back up yet');return}
  if(BKD&&Date.now()-BKD.t<12e4)return bkDriveShare(false);BKD=null;
  const b=$('bkDrive');b.disabled=true;b.textContent='Preparing…';
  try{const text=JSON.stringify(await bkBuild()),fn='explored-karnataka-backup-'+new Date().toISOString().slice(0,10)+'.json';let file=null;
    for(const t of['application/json','text/plain'])try{const x=new File([text],fn,{type:t});if(navigator.share&&navigator.canShare&&navigator.canShare({files:[x]})){file=x;break}}catch(e){}
    if(!file){b.textContent=bkDLabel;await bkDownload();toast('Saved to Downloads. Google Drive is opening: drop the file in');try{window.open('https://drive.google.com/drive/my-drive','_blank','noopener')}catch(e){}return}
    BKD={file,t:Date.now()};b.disabled=false;await bkDriveShare(true)}
  catch(e){BKD=null;b.textContent=bkDLabel;toast('Could not make the backup')}finally{b.disabled=false}};
$('bkIn').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  try{bkDone(await bkRestore(JSON.parse(await f.text())))}catch(err){toast('That doesn’t look like a backup from this app')}});
$('bkCopy').onclick=async()=>{const b=await bkBuild(false);cp(JSON.stringify(b),`Backup of ${Object.keys(b.visits).length} places copied (no photos)`)};
$('bkRest').onclick=()=>{openS(`<h3>Restore from pasted text</h3><p class="muted">Paste a backup you copied earlier. It is merged with what you already have.</p><textarea class="f" id="rsIn" rows="6" placeholder='{"app":"explored-ka",...}'></textarea><div class="row"><button class="btn ghost" data-close>Cancel</button><button class="btn vi" id="rsGo">Restore</button></div>`);
  $('rsGo').onclick=async()=>{try{bkDone(await bkRestore(JSON.parse($('rsIn').value)))}catch(err){toast('That doesn’t look like a backup from this app')}}};
$('gjCopy').onclick=async()=>{const ids=Object.keys(V);if(!ids.length){toast('Nothing visited yet');return}
  try{await Promise.all([...new Set(ids.filter(i=>i[0]==='v').map(i=>V[i].tk))].map(t=>loadTile(t)))}catch(e){}
  let tal=null;if(ids.some(i=>i[0]==='t')){try{detT??=await getJSON('taluk_detail.json')}catch(e){}}
  const feats=ids.map(i=>{const u=byId[i];if(!u)return null;const rs=i[0]==='t'&&detT?detT[i]:u.r;
    return{type:'Feature',properties:{name:u.n,kind:isV(u)?'village':isW(u)?'ward':'taluk',visited:new Date(V[i].t).toISOString().slice(0,10),area_km2:u.a,note:V[i].note||undefined},geometry:rs.length>1?{type:'MultiPolygon',coordinates:rs.map(r=>[r])}:{type:'Polygon',coordinates:[rs[0]]}}}).filter(Boolean);
  cp(JSON.stringify({type:'FeatureCollection',features:feats}),`${feats.length} areas copied as GeoJSON`)};

// ---------- clear all data ----------
// Clear all data wipes everything that earns points or that you made, and optionally your wallet, profile and settings. The page then restarts so nothing old
// stays in memory, and Undo (kept for this tab only) puts every saved value back. Photos are only thrown away once Undo is dismissed or the tab is closed.
const CLR_PROG=[KEY,'explored-ka-tracks','explored-ka-wish','explored-ka-custom','explored-ka-food','explored-ka-trails','explored-ka-crumbs','explored-ka-crumbs-meta','explored-ka-game','explored-ka-tutorials','explored-ka-lvl','explored-ka-rew','explored-ka-rwclaim','explored-ka-rwseen','explored-ka-trip','explored-ka-pack','explored-ka-checklist','explored-ka-gsrecent','explored-ka-gs-hide','explored-ka-pinthemes','explored-ka-lastfix','explored-ka-manual','ka-theme'];
const CLR_MORE=['explored-ka-sos','explored-ka-poster','explored-ka-wallet','explored-ka-profile','explored-ka-settings','ka-mode','ka-layout','explored-ka-lang','explored-ka-labels','explored-ka-colmode','explored-ka-style','explored-ka-start','explored-ka-sosnum','explored-ka-nick','explored-ka-printmap','explored-ka-3dq','explored-ka-3dex','explored-ka-card','explored-ka-era','explored-ka-explore','explored-ka-filter','explored-ka-layers','explored-ka-near','explored-ka-river','explored-ka-terrain','explored-ka-xtab','explored-ka-notif','explored-ka-view'];
async function wlSweep(){if(clrHold())return;let has=true;try{has=localStorage.getItem(WLK)!==null}catch(e){}if(has)return;try{await WLDB.tx('readwrite',s=>s.clear())}catch(e){}}   // wallet photos when the wallet is gone
$('clrAll').onclick=()=>{
  const have=k=>{try{return localStorage.getItem(k)!==null}catch(e){return false}};
  let some=false;try{some=Object.keys(V).length||(GM&&(GM.done||GM.top))||TUD.length||Object.keys(FD).length||TRL.length||WISH.size||CUST.length||TRK.length||wlHas()||WAL.items.length||(PF&&PF.n)}catch(e){some=[...CLR_PROG,...CLR_MORE].some(have)}
  if(!some){toast('There is nothing to clear');return}
  const n=Object.keys(V).length,snapOf=more=>{const o={};for(const k of more?[...CLR_PROG,...CLR_MORE]:CLR_PROG){try{o[k]=localStorage.getItem(k)}catch(e){o[k]=null}}return o};
  const room=more=>JSON.stringify(snapOf(more)).length<3.5e6;
  openS(`<h3>Clear all data?</h3><p>This deletes ${n?'<b>'+n+' visited place'+(n===1?'':'s')+'</b> with their notes and photos, ':''}your GPS trips and saved trails, your list and collections, food ticks, puzzle progress, tutorials done, rewards, points and level from this phone. Everything starts again from zero.</p>
  <label class="row2"><span><b>Also clear my wallet, profile and settings</b><small>Bookings, permits and the emergency card, your name and picture, the theme and every other setting.</small></span><input type="checkbox" class="sw2" id="clrMore"></label>
  <p class="muted" id="clrNote"></p>
  <div class="row"><button class="btn ghost" id="clrBk">Download a backup first</button></div>
  <div class="row"><button class="btn ghost" data-close>Cancel</button><button class="btn" id="clrGo" style="background:var(--co);color:#fff">Delete everything</button></div>`);
  const note=()=>{$('clrNote').textContent=room($('clrMore').checked)?'You can undo this until you close the app.':'There is too much to keep an undo copy, so this cannot be undone. Download a backup first.'};
  note();$('clrMore').onchange=note;
  $('clrBk').onclick=()=>bkDownload();
  $('clrGo').onclick=()=>{const more=$('clrMore').checked,keys=more?[...CLR_PROG,...CLR_MORE]:CLR_PROG;
    try{if(room(more))sessionStorage.setItem('explored-ka-undo',JSON.stringify(snapOf(more)));else sessionStorage.removeItem('explored-ka-undo')}catch(e){try{sessionStorage.removeItem('explored-ka-undo')}catch(err){}}
    try{sessionStorage.setItem('explored-ka-wipe',JSON.stringify(keys))}catch(e){for(const k of keys){try{localStorage.removeItem(k)}catch(err){}}}   // no session storage: clear now
    location.reload()}};
function clrOffer(){let u=null;try{u=sessionStorage.getItem('explored-ka-undo')}catch(e){}if(!u)return;
  openS(`<h3>All data cleared</h3><p class="muted">Your places, points and rewards are gone from this phone and the app is back at zero. Changed your mind? You can undo this until you close the app.</p><div class="row"><button class="btn ghost" id="clrUndo">Undo</button><button class="btn vi" id="clrDone">Done</button></div>`);
  $('clrUndo').onclick=()=>{try{const s=JSON.parse(u);for(const k in s){if(s[k]===null)localStorage.removeItem(k);else localStorage.setItem(k,s[k])}sessionStorage.removeItem('explored-ka-undo');sessionStorage.removeItem('explored-ka-wipe')}catch(e){toast('Could not undo');return}location.reload()};
  $('clrDone').onclick=()=>{try{sessionStorage.removeItem('explored-ka-undo')}catch(e){}closeS();sweepPhotos();wlSweep()}}
setTimeout(()=>{clrOffer();wlSweep()},1600);
// after an update, show what changed once
setTimeout(()=>{try{let last=+localStorage.getItem('explored-ka-seenv')||0;localStorage.setItem('explored-ka-seenv',String(APPV));
  if(!last&&Object.keys(V).length)last=APPV-1;   // an install from before this list existed: show the latest notes
  if(last&&last<APPV&&!clrHold()&&!$('ov').classList.contains('open')&&$('tu').hidden)relOpen(last)}catch(e){}},2800);
// the version, and a way to check for a newer one
{const v=$('stVer');if(v){let d=APPD;try{d=new Date(APPD+'T12:00:00').toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'})}catch(e){}v.innerHTML='<b>Version '+APPV+'</b> · '+d}
  const nw=$('stNew');if(nw)nw.onclick=()=>relOpen(0);
  const u=$('stUpd');if(u)u.onclick=()=>{u.disabled=true;u.textContent='Checking…';toast('Checking for a newer version');setTimeout(()=>appReload(),500)}}


// ---------- release notes: shown in Settings (What's new) and once after an update. Newest first. Add an entry for every release.
const RELNOTES=[
 [156,['3D viewpoint: tap a hill or My spot, then Stand here to look around from the top, with peak names on the horizon.','3D clouds drift over the ghats, and mist fills the valleys around sunrise (More > Clouds and mist).']],
 [155,['3D is easier to move around: drag with one finger to move, pinch to zoom, twist with two fingers to turn, slide two fingers to tilt.','Double-tap zooms in on a spot, new + and − buttons, and you can zoom much closer to the ground.']],
 [154,['3D: your planned trip is drawn on the terrain, with a height profile along it (More > Route and height).','3D: your GPS trails in pink, growing live while you track a drive.','3D: lakes in blue.']],
 [153,['3D looks like real landscape: forests of all three states in green and natural colours for grassland and rock.','Taller hills by default, with a new Dramatic setting.','New 3D button on the map opens the 3D view right where you are looking.']],
 [152,['Trip planner: a ready-made Bengaluru to Ooty trip via Mysuru, Bandipur and Mudumalai.','Saving a district for offline now also saves the 3D terrain and hills.','Corrected best seasons for Ooty and the Nilgiris: winter is a good time to go.']],
 [151,['3D terrain: sharper mountains with real ridges and valleys, hill names with heights, and smoother on phones.']],
 [150,['Tamil Nadu and Kerala are on the map: 52 districts, 376 taluks and about 19,700 villages, with Tamil and Malayalam names. Search, mark and GPS work there.','Progress, passport, puzzles and badges count all three states. New badges: All of Tamil Nadu, All of Kerala, Three states.','3D terrain covers all three states with the Nilgiris, Anamalai and Kerala ghats, and every hill has a marker.','Hills near me and the collections have 137 hills, including Doddabetta, Anamudi, Ooty, Kodaikanal and Munnar, plus Ooty sights.','Rivers, forests, parks, highways and railways for Tamil Nadu and Kerala. Taste of the South adds 36 dishes.']],
 [140,['3D map: district names, and taluk names when you zoom in. The ones you have visited are in gold.','3D map: new layers for towns, forests, parks, and highways with rail, from OpenStreetMap. Turn them on under Layers.']],
 [139,['3D map: the whole state fills the screen, night is brighter, visited areas are edged in gold, names no longer overlap, and the controls are one row with More.','3D map: a Layers button shows temples, waterfalls, forts, beaches and more, with how many you have visited.']],
 [138,['3D map: your visits as gold dots, your own position, a fly-over of your places, tap a peak or a dot for details, and save the view as a picture.']],
 [137,['New: Where have you been? Tick past visits and your map fills in at once.','A celebration when you finish a district or a taluk.','Share my map is on Home.']],
 [136,['Explore, Visited, Rewards and Settings now match the new Home.']],
 [135,['Home shows your next goal: the district closest to being finished. Your streak and level are back in the top card.','The app starts faster.']],
 [134,['More minimal: a barer Home, fewer buttons on the map and shorter Settings. Choose the Full layout to get everything back.']],
 [133,['A simpler Home: your map, mark a visit, the nearest place and trips. Everything else is under All features.']],
 [132,['Privacy policy and terms of use are now in Settings.']],
 [131,['More is free now: trip planner, trail kit, compass, passport, Taste of the South and the daily and weekly challenges.']],
 [130,['3D map: a new Compass button turns the map with your phone, so what is ahead of you is at the top.','Fixed: the challenge Play buttons now follow Free and Pro like the other games.']],
 [129,['Explored Karnataka now has Free and Pro. The map, marking visits, your journal, SOS, Where am I, offline use and backup are free.','Pro adds the trip planner, 3D map, travel book, poster, passport, games and more. Unlock it with a code under Settings.']],
 [128,['New Travel book: your trips as a printable book, with a cover, your map and pages for each district with your notes and photos. Find it in the Print tool.','Fixed: the artwork in the poster header now keeps its shape when printed.']],
 [127,['Easier on your battery: the Home screen no longer keeps the phone busy when you are not touching it.','Lighter first download: the guide’s pictures now come later, and are skipped on data saver.']],
 [126,['New SOS button at the top: call 112, or text your emergency contacts your location, or tell them you reached safely. Works with phone signal and no internet.']],
 [125,['The My Karnataka poster now picks up the photos you add in a visit’s journal.']],
 [124,['New: a “My Karnataka” poster with your visited areas and your own photos, in Modern, Treasure map or Anime looks. Find it in Print, your profile or search.','Printing keeps the header colours and shading.','Printed route maps are tidier: names no longer overlap or run off the edge, big towns come first, and the Anime tourist scenery is spread out.']],
 [123,['New Anime theme, free for everyone: sakura pink and ink violet with an illustrated scene.','The printable route map has two new looks: Treasure map (old parchment, sepia ink, a dotted trail and a red X on the last stop) and Anime tourist (an illustrated map with pastel districts, trees, mountains and balloon pins).',' New Anime map style: ink outlines, a cel shadow under the land, a screentone sky and a few drifting blossom petals. Picking the Anime theme turns it on, or choose it under Layers, Map style.']],
 [122,['Settings now shows the version, with What\'s new and Check for updates.','Clear all data now really starts again from zero: points, rewards, level, puzzles and tutorials reset too. It has an Undo, and you can also clear your wallet, profile and settings.','A backup now holds every setting and choice you have made.']],
 [120,['Four new tutorials: search, 3D terrain, sun and weather, and claiming rewards.','3D terrain has a Key, a Reset button, tap a river to read its name, and it remembers how steep you like it.','Dialects: each region says whether a speaker has checked it, with a button to send the phrases to one.','All the pictures in the user guide were retaken.']],
 [115,['Search understands older spellings such as Bangalore, Mysore and Kaveri, and shows each place\'s district.','A Next for you card on Home suggests one thing to do.','Fixed the explored percentage ever showing NaN.']],
 [113,['Home is now icon tiles instead of long lists.','The Dialect atlas has four more regions: Kodagu, Malnad and Uttara Kannada, coastal Konkani and Byari.']],
 [111,['Settings are in six groups, with a search box.']],
 [110,['Main search: the magnifier at the top searches places, hills, tools, rewards and tutorials.','Every hill is listed with search and sorting, and a page for each.','Sun, moon and 3D share one map button, and 3D has Smooth and Detailed.']],
 [105,['The Explorer tools are in three groups.','Hills show their elevation and how much higher or lower they are than you.']]];
function relHTML(list){return list.map(([v,items])=>'<h4 class="rnh">Version '+v+(v===APPV?' <span class="rnc">this version</span>':'')+'</h4><ul class="rnl">'+items.map(i=>'<li>'+esc(i)+'</li>').join('')+'</ul>').join('')}
// what's new: everything after the version you last saw (at most six releases), or the latest few when asked from Settings
function relOpen(since){const list=since?RELNOTES.filter(n=>n[0]>since).slice(0,6):RELNOTES.slice(0,4);
  openS('<h3>'+(since?'Updated to version '+APPV:'What\'s new')+'</h3><p class="muted">'+(since?'Here is what changed since you last opened the app.':'The latest changes, newest first.')+'</p>'+relHTML(list.length?list:RELNOTES.slice(0,1))+'<div class="row"><button class="btn vi" data-close>Done</button></div>')}

// ---------- layer toggles ----------
const LK='explored-ka-layers';let LY={};try{LY=JSON.parse(localStorage.getItem(LK))||{}}catch(e){}
// Quiet by default: only districts, taluks, villages, wards and towns. Everything else is opt-in via Layers.
const DEF_OFF=['D','T','H','G','V','W','KW','NH','RD','RL','RV','TW','FO','PA','MT','PL'];   // empty map until you choose
const isOn=k=>LY[k]===undefined?!DEF_OFF.includes(k):LY[k]!==false;
function applyLY(){if(!LKEYS)return;const E=effLY();for(const k of LKEYS)svg.classList.toggle('hide'+k,!E[k]);document.querySelectorAll('#lyr [data-l]').forEach(i=>i.checked=!!E[i.dataset.l]);lazyLayers()}   // boxes always show what is really on the map
$('lyr').addEventListener('change',e=>{const i=e.target.closest('[data-l]');if(!i)return;const l=i.dataset.l,on=i.checked;
  // picking layers by hand replaces any quick filter: start from what the filter was showing, then apply the change
  if(FILTER){const E=effLY();for(const k of LKEYS)LY[k]=E[k];setFilter('')}
  LY[l]=on;try{localStorage.setItem(LK,JSON.stringify(LY))}catch(err){}applyLY()});
$('lyrBtn').onclick=e=>{e.stopPropagation();$('lyr').classList.toggle('open')};
// close the panel once a choice is made so the map is visible again
$('lyr').addEventListener('click',e=>{if(e.target.closest('[data-f],#zall,#zblr'))setTimeout(()=>$('lyr').classList.remove('open'),0)});
$('lyr').addEventListener('change',e=>{if(e.target.closest('#fD,#fT'))$('lyr').classList.remove('open')});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#lyr,#lyrBtn'))$('lyr').classList.remove('open')});
applyLY();

// ---------- map style: colours, line thickness and soft borders (saved on this phone) ----------
// ---------- free and Pro ----------
// Pro is a code signed by the maker (node tools/pro-code.js "Buyer name"). The phone checks the signature itself, so it
// works with no internet and no server. While PRO_KEY is empty (before tools/pro-code.js setup) nothing is locked.
// SOS, maps, visits, planning and backup are never part of Pro.
const PRO_KEY='MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEnTE7soeyPDMRm5PZ/5rj2l0ep32+/UlOSXi6YLdgukBbxl/DRxSrwon6ZqB5pAv0Q6hWiPR+Y5YCVuMkN5Dc5A==';
const PRO_PRICE='',PRO_BUY='';   // shown on the Pro screen, for example '₹199' and 'Pay by UPI to name@bank, then send the receipt on WhatsApp to 98…'
const PROK='explored-ka-pro';
let PRL=null;var PRW;   // settles once a saved code has been checked
const proOn=()=>!!PRO_KEY;
const isPro=()=>!proOn()||!!PRL;
const b64u=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
async function proRead(code){const m=/^KA1\.([\w-]+)\.([\w-]+)$/.exec(String(code||'').replace(/\s+/g,''));if(!m||!PRO_KEY)return null;
  try{const key=await crypto.subtle.importKey('spki',b64u(PRO_KEY),{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
    if(!await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},key,b64u(m[2]),new TextEncoder().encode(m[1])))return null;
    const j=JSON.parse(new TextDecoder().decode(b64u(m[1])));
    return{n:String(j.n||'').slice(0,40),d:String(j.d||'').slice(0,10),code:m[0]}}catch(e){return null}}
// The free version: the plain map with these views, marking visits and the journal, these themes, rewards up to this
// level, SOS, Where am I, the offline check and backup. Everything else is Pro.
const FREE_VIEWS=['','D','T','H','V','W','PL','HM','FG'],FREE_THEMES=['forest','water'],FREE_LV=2,FREE_TOOLS=['he','of','pm','tr','co','tp'];
// tutorials that walk through a Pro feature
const PRO_TUTS=['terrain','wallet','pack','type','speak'];
const thFree=id=>isPro()||FREE_THEMES.includes(id);
// the wallet stays open to anyone who already keeps something in it, and Print shows a preview before asking
const toolFree=t=>isPro()||FREE_TOOLS.includes(t)||(t==='wl'&&(wlHas()||WAL.items.length>0));
const needPro=(ok,what)=>{if(ok||isPro())return false;proOpen(what);return true};
// what a free phone may not keep switched on
function proRevert(){if(isPro())return;
  if(!FREE_THEMES.includes(KT.id())){const pv=KT.id();KT.set('forest');animePair(pv,'forest')}
  if(msNorm(MS)!==msNorm(MSP[0][1])){MS={c:{},w:{},ls:''};applyStyle();styleSave();try{drawStyle()}catch(e){}}
  if(FILTER&&!FREE_VIEWS.includes(FILTER))setFilter('',true);}
async function proLoad(){if(!proOn())return;await 0;/* let the rest of the script set up first */let code='';try{code=localStorage.getItem(PROK)||''}catch(e){}
  PRL=code?await proRead(code):null;proRevert();proRow();try{if($('setV').classList.contains('on'))thDraw()}catch(e){}}
function proRow(){try{pfRow();if(!$('pf').hidden)$('pfHead').innerHTML=pfHeadHTML()}catch(e){}const b=$('proOpenS');if(!b)return;b.hidden=!proOn();
  b.innerHTML='<span><b>'+(PRL?'Pro is on':'Explored Karnataka Pro')+'</b><small>'+(PRL?'Thank you'+(PRL.n?', '+esc(PRL.n):''):'3D map, travel book, posters, more rewards and more')+'</small></span><i aria-hidden="true">›</i>'}
function proOpen(what){
  if(PRL){openS(`<h3 id="proSt">Pro is on</h3><p>Licensed to <b>${esc(PRL.n||'you')}</b>${PRL.d?' since '+esc(PRL.d):''}. Thank you for supporting the app.</p><p class="kxfn">Your code is included in your backups, so Pro comes with you to a new phone.</p><div class="row"><button class="btn ghost" id="proOff">Remove Pro from this phone</button><button class="btn vi" data-close>Done</button></div>`);
    let sure=false;$('proOff').onclick=()=>{if(!sure){sure=true;$('proOff').textContent='Tap again to remove';return}
      try{localStorage.removeItem(PROK)}catch(e){}PRL=null;proRevert();proRow();try{thDraw()}catch(e){}closeS();toast('Pro removed from this phone')};return}
  openS(`<h3 id="proSt">Explored Karnataka Pro</h3>${what?`<p><b>${esc(what)}</b> is part of Pro.</p>`:''}
  <ul class="prols"><li>Packing list and wallet</li><li>Travel book, poster and printed trip maps</li><li>3D map, history eras and other map views, map styles</li><li>The Anime theme, and rewards and themes above level ${FREE_LV} as you earn them</li><li>Jigsaw and map puzzles beyond the daily and weekly challenges</li><li>Hills, dialects, map match and explorer type</li></ul>
  <p class="muted">The map, marking visits, your journal, trip planner, passport, food pages, daily and weekly challenges, trail kit, compass, SOS and backup stay free.</p>
  <p>${PRO_PRICE?`<b>${esc(PRO_PRICE)}</b>, paid once. `:''}${esc(PRO_BUY||'Ask the person who shared this app with you for a Pro code.')}</p>
  <label class="psl">Your Pro code<textarea id="proCode" class="kxin" rows="3" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="KA1.…"></textarea></label>
  <p class="kxfn">The code is checked on this phone. No internet or account is needed.</p>
  <div class="row"><button class="btn ghost" data-close>Not now</button><button class="btn vi" id="proGo">Unlock Pro</button></div>`);
  $('proGo').onclick=async()=>{if(!(window.crypto&&crypto.subtle)){toast('Open the app from its https address to unlock Pro');return}
    const got=await proRead($('proCode').value);if(!got){toast('That code did not work. Copy the whole code and paste it again');return}
    PRL=got;try{localStorage.setItem(PROK,got.code)}catch(e){}proRow();try{thDraw()}catch(e){}closeS();toast('Pro is on. Thank you!');
    try{if(!$('kx').hidden&&KXS.tab==='pm')kxDrawPm()}catch(e){}}}
// a free phone sees its poster or map with this across it
const proMark=svg=>isPro()?svg:svg.replace(/<\/svg>\s*$/,()=>'<g transform="rotate(-32 500 707)" font-family="Inter,sans-serif" font-weight="800" font-size="62" text-anchor="middle" fill="#000" fill-opacity=".16" stroke="#fff" stroke-opacity=".3" stroke-width="2" paint-order="stroke" pointer-events="none">'+[180,520,860,1200].map(y=>'<text x="500" y="'+y+'">PREVIEW · PRO</text>').join('')+'</g></svg>');
const MSK='explored-ka-style';let MS={c:{},w:{},ls:''};try{const x=JSON.parse(localStorage.getItem(MSK));if(x&&x.c&&x.w)MS={ls:'',...x}}catch(e){}
const MSC=[['vt','State outline'],['cD','District border'],['cT','Taluk border'],['vi2','Visited fill'],['ward','Land, not visited'],['rv','Rivers and lakes']];
const MSW=[['kS','State outline','vt'],['kD','District borders','cD'],['kT','Taluk borders','cT'],['kO','Village and ward lines',null]];
const MSS=[['bs','Soft edge',0,4,.5,0,v=>v?v.toFixed(1)+' px':'off'],['bo','Border strength',.2,1,.05,1,v=>Math.round(v*100)+'%']];
const MSL=[['','Solid'],['dash','Dashed'],['dot','Dotted']];
const MSP=[['Default',{c:{},w:{},ls:''}],
  ['Soft',{c:{},w:{kS:1.2,kD:1.5,kT:1.2,bs:1.5,bo:.7},ls:''}],
  ['Bold',{c:{},w:{kS:2,kD:1.7,kT:1.7,kO:1.4},ls:''}],
  ['Fine',{c:{},w:{kS:.8,kD:.6,kT:.6,kO:.6},ls:''}],
  ['Mono',{c:{vt:'#000000',cD:'#222222',cT:'#777777',vi2:'#555555',ward:'#eeeeee',rv:'#999999'},w:{},ls:''}],
  ['Blueprint',{c:{vt:'#ffd166',cD:'#ffffff',cT:'#9cc7ff',vi2:'#ffb347',ward:'#1f4e8c',rv:'#7fd0ff'},w:{},ls:''}],
  ['Anime',{c:{vt:'#2b1d3f',cD:'#4b3472',cT:'#b8a2da',vi2:'#ff8fb8',ward:'#fff4e8',rv:'#5fc2ff'},w:{kS:1.2,kD:1.2,kT:.9},ls:'',fx:'anime'}]];
function applyStyle(){
  const r=document.documentElement.style,c=MS.c,w=MS.w,set=(k,v)=>v?r.setProperty(k,v):r.removeProperty(k);
  set('--vt',c.vt);set('--cD',c.cD);set('--cT',c.cT);set('--ward',c.ward);
  set('--mvf',c.vi2);set('--mvs',c.vi2&&`color-mix(in srgb,${c.vi2} 75%,#000)`);set('--mv3',c.vi2&&`color-mix(in srgb,${c.vi2} 24%,var(--card))`);
  set('--rv',c.rv);set('--lk',c.rv&&`color-mix(in srgb,${c.rv} 30%,var(--card))`);
  for(const k of ['kS','kD','kT','kO'])set('--'+k,w[k]&&w[k]!==1?String(w[k]):'');
  set('--bo',w.bo&&w.bo!==1?String(w.bo):'');set('--bd',MS.ls==='dash'?'8 4':MS.ls==='dot'?'1 5':'');
  softK=w.bs||0;svg.classList.toggle('soft',softK>0);
  animeOn=MS.fx==='anime';svg.classList.toggle('anime',animeOn);{const mv=$('mapV');if(mv){if(animeOn)mv.dataset.fx='anime';else delete mv.dataset.fx}}petalsSet(animeOn);softUpd();
}
// a few blossom petals drifting slowly across the map, only with the Anime map style and never with reduced motion
function petalsSet(on){const mv=$('mapV');if(!mv)return;let p=$('petals');
  if(!on||(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)){if(p)p.remove();return}
  if(p)return;p=document.createElement('div');p.id='petals';p.setAttribute('aria-hidden','true');
  p.innerHTML=Array.from({length:9},(_,i)=>'<i style="left:'+(6+i*10.5+(i%3)*2)+'%;--d:'+(16+(i*7)%9)+'s;--dl:-'+((i*5.3)%14).toFixed(1)+'s;--s:'+(.7+(i%4)*.18).toFixed(2)+';--x:'+(((i%2)?1:-1)*(30+i*5))+'px"></i>').join('');
  mv.appendChild(p)}
// the blur is drawn in map units, so it is rescaled whenever the zoom changes; it is skipped while the map is moving to keep panning smooth
{let mvT;const mv=()=>{svg.classList.add('mv');clearTimeout(mvT);mvT=setTimeout(()=>svg.classList.remove('mv'),220)};
 svg.addEventListener('pointermove',e=>{if((softK||animeOn)&&(e.buttons||e.pointerType==='touch'))mv()});svg.addEventListener('wheel',()=>{if(softK||animeOn)mv()},{passive:true})}
function cssHex(p){const e=document.createElement('i');e.style.color='var('+p+')';document.body.appendChild(e);const m=getComputedStyle(e).color.match(/[\d.]+/g)||[0,0,0];e.remove();return'#'+m.slice(0,3).map(v=>(+v|0).toString(16).padStart(2,'0')).join('')}
const msNorm=o=>JSON.stringify([o.c,o.w,o.ls||'',o.fx||'']);
function drawStyle(){
  $('styP').innerHTML=MSP.map(([n,p],i)=>`<button data-sp="${i}" class="${msNorm(p)===msNorm(MS)?'on':''}">${n}</button>`).join('');
  const wr=k=>MS.w[k]||1,
    cp=k=>{const x=MSC.find(a=>a[0]===k);return`<input type="color" data-sc="${k}" value="${MS.c[k]||cssHex('--'+k)}" aria-label="${x[1]} colour">`},
    sl=k=>`<input type="range" min="0.4" max="3" step="0.1" value="${wr(k)}" data-sw="${k}" aria-label="Thickness"><em>${wr(k).toFixed(1)}×</em>`,
    ss=([k,n,lo,hi,st,df,f])=>{const v=MS.w[k]??df;return`<div class="sty"><span>${n}</span><input type="range" min="${lo}" max="${hi}" step="${st}" value="${v}" data-sw="${k}" aria-label="${n}"><em>${f(v)}</em></div>`};
  $('styB').innerHTML=MSW.map(([k,n,ck])=>`<div class="sty"><span>${n}</span>${ck?cp(ck):'<i></i>'}${sl(k)}</div>`).join('')+
    MSC.filter(([k])=>!MSW.some(x=>x[2]===k)).map(([k,n])=>`<div class="sty"><span>${n}</span>${cp(k)}</div>`).join('')+
    `<h4 style="margin:10px 0 2px;font-size:14px">Border look</h4>`+MSS.map(ss).join('')+
    `<div class="filt" id="styL" style="margin-top:6px">${MSL.map(([k,n])=>`<button data-ls="${k}" class="${MS.ls===k?'on':''}">${n}</button>`).join('')}</div>`;
}
function styleSave(){try{if(Object.keys(MS.c).length||Object.keys(MS.w).length||MS.ls||MS.fx)localStorage.setItem(MSK,JSON.stringify(MS));else localStorage.removeItem(MSK)}catch(e){}}
$('styB').addEventListener('input',e=>{const t=e.target;
  if(t.dataset.sc)MS.c[t.dataset.sc]=t.value;
  else if(t.dataset.sw){const k=t.dataset.sw,v=+t.value,s=MSS.find(x=>x[0]===k);
    if(s){if(v===s[5])delete MS.w[k];else MS.w[k]=v;t.nextElementSibling.textContent=s[6](v)}
    else{if(v===1)delete MS.w[k];else MS.w[k]=v;t.nextElementSibling.textContent=v.toFixed(1)+'×'}}
  else return;
  applyStyle();styleSave();$('styP').querySelectorAll('.on').forEach(b=>b.classList.remove('on'))});
$('styB').addEventListener('click',e=>{const b=e.target.closest('[data-ls]');if(!b)return;MS.ls=b.dataset.ls;applyStyle();styleSave();drawStyle();$('styP').querySelectorAll('.on').forEach(x=>x.classList.remove('on'))});
/* while a slider is held, fade the panel so the map shows */
$('styB').addEventListener('pointerdown',e=>{if(e.target.matches('[type=range]')){$('lyr').classList.add('peek');const up=()=>{$('lyr').classList.remove('peek');removeEventListener('pointerup',up);removeEventListener('pointercancel',up)};addEventListener('pointerup',up);addEventListener('pointercancel',up)}});
$('styP').addEventListener('click',e=>{const b=e.target.closest('[data-sp]');if(!b)return;
  if(needPro(false,'Map styles'))return;
  MS=JSON.parse(JSON.stringify(MSP[+b.dataset.sp][1]));applyStyle();styleSave();drawStyle()});
$('styR').onclick=()=>{MS={c:{},w:{},ls:''};applyStyle();styleSave();drawStyle()};
$('sty').querySelector('summary').addEventListener('click',e=>{if(needPro(false,'Map styles'))e.preventDefault()});
$('sty').addEventListener('toggle',()=>{if($('sty').open)drawStyle()});
applyStyle();

// ---------- map puzzle: jigsaw and name-the-shape (Karnataka > district > taluk > hobli > village) ----------
const GMK='explored-ka-game';let GM={best:{},done:0,cfg:{}};try{GM={...GM,...JSON.parse(localStorage.getItem(GMK))}}catch(e){}
const gmSave=()=>{try{localStorage.setItem(GMK,JSON.stringify(GM))}catch(e){}lvSoon()};
const GC={mode:'jig',lvl:0,d:'',t:'',h:'',dif:1,...GM.cfg};if('easy' in GC){GC.dif=GC.easy?0:1;delete GC.easy}
const GLV=[['A state','its districts'],['A district','its taluks'],['A taluk','its hoblis'],['A hobli','its villages'],['Villages of a taluk','every village in a taluk'],['Villages of a district','every village in a district']],GPL=['district','taluk','hobli','village','village','village'];
let GMH=null,GMHT=null,G=null,Q=null,gmIv=0,gmT0=0;
const gmHob=()=>GMH?Promise.resolve(GMH):getJSON('hobli.json').then(x=>{GMH=x;GMHT={};x.forEach(h=>(GMHT[h.t]??=[]).push(h));return x});
let gmRnd=Math.random;   // the daily puzzle swaps in a generator seeded by the date, so everyone gets the same one
const gmSeed=k=>{let h=1779033703^k.length;for(let i=0;i<k.length;i++){h=Math.imul(h^k.charCodeAt(i),3432918353);h=h<<13|h>>>19}let a=h>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const gmSh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(gmRnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const gmPick=a=>a[Math.floor(gmRnd()*a.length)];
const gmFmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const gmName=p=>LANG==='kn'&&p.k?p.k:p.n;
// ----- menu (Explore > Puzzle) -----
function gmMenu(){
  if(!D.length){$('gmStat').textContent='Loading the map…';setTimeout(gmMenu,800);return}
  const c=GC,opt=(a,v,all)=>`<option value="">${all}</option>`+a.map(([val,t])=>`<option value="${esc(val)}"${val===v?' selected':''}>${esc(t)}</option>`).join('');
  $('gmMode').querySelectorAll('[data-gm]').forEach(b=>b.classList.toggle('on',b.dataset.gm===c.mode));
  const td=gmDay(Date.now()),dd=GM.daily&&GM.daily.d===td?GM.daily:null,lv=gmDailyLvl(),st=GM.lastDay===td||GM.lastDay===gmDay(Date.now()-864e5)?GM.streak||0:0;
  $('gmDay').innerHTML=`<div class="gmd"><div><b>Today's challenge${dd?'':'<i class="rdt" aria-label="Not played today"></i>'}</b><small>${GLV[lv][0]}: put together ${GLV[lv][1]}${st?` · ${st}-day streak`:''}</small></div>${dd?`<span class="gmdone">${'★'.repeat(dd.s)} ${gmFmt(dd.t)}</span>`:'<button class="btn vi" id="gmDayGo">Play</button>'}</div>`;
  if(GM.save&&GM.save.mode==='jig')$('gmDay').insertAdjacentHTML('afterbegin',`<div class="gmd"><div><b>Continue your puzzle</b><small>${esc(GM.save.title)} · ${GDIF[GM.save.dif][0]} · ${GM.save.placed.length} of ${GM.save.n} placed</small></div><button class="btn vi" id="gmCont">Continue</button></div>`);
  $('gmDay').insertAdjacentHTML('beforeend',gmWeekCard());
  const verb={jig:'Put together',quiz:'Name',find:'Find',where:'',river:''}[c.mode];
  $('gmLv').innerHTML=GLV.map(([a,b],i)=>`<button class="gmL${i===c.lvl?' on':''}" data-gl="${i}"><b>${a}</b><small>${verb} ${b}</small></button>`).join('');
  if(c.lvl===3&&c.t&&!GMHT)gmHob().then(gmMenu).catch(()=>{});
  let h='';
  if(c.lvl>=1)h+=`<label>District<select class="f" id="gmD">${opt(D.map(d=>[d.n,d.n]),c.d,'Random district')}</select></label>`;
  if(c.lvl>=2&&c.lvl<5)h+=`<label>Taluk<select class="f" id="gmT"${c.d?'':' disabled'}>${opt(c.d?T.filter(t=>t.dt===c.d).map(t=>[t.id,t.n]):[],c.t,c.d?'Random taluk':'Pick a district first')}</select></label>`;
  if(c.lvl===3)h+=`<label>Hobli<select class="f" id="gmH"${c.t&&GMHT?'':' disabled'}>${opt(c.t&&GMHT?(GMHT[c.t]||[]).map(x=>[x.id,x.n]):[],c.h,c.t?(GMHT?'Random hobli':'Loading…'):'Pick a taluk first')}</select></label>`;
  $('gmSel').innerHTML=h;
  $('gmOpt').innerHTML=c.mode==='jig'?`<div class="seg" style="margin-top:12px">${GDIF.map(([n],i)=>`<button data-gd="${i}" class="${(c.dif??1)===i?'on':''}">${n}</button>`).join('')}</div><p class="muted" style="margin:-4px 0 0">${GDIF[c.dif??1][1]} Score ×${GDIF[c.dif??1][2]}.</p>`:'';
  if(c.lvl>=4)$('gmOpt').innerHTML+=(c.mode==='jig'?`<p class="muted" style="margin:10px 0 4px">Pieces to place. The smaller villages come already in place.</p><div class="seg">${[20,40,60].map(n=>`<button data-gc="${n}" class="${(c.cap||40)===n?'on':''}">${n}</button>`).join('')}</div>`:'')+(c.lvl===5?'<p class="muted">Loads every village of the district: a few MB the first time.</p>':'');
  const geo=GEOM.includes(c.mode);$('gmGo').textContent=geo?'Start round':'Start puzzle';
  if(geo){$('gmLv').innerHTML='';$('gmOpt').innerHTML='';const gb=GM.geo&&GM.geo[c.mode];
    $('gmSel').innerHTML=`<p class="muted gmdesc">${c.mode==='where'?'Ten famous places, one by one. Tap where each is on the map: within 10 km scores 100, and the points fall the farther you are.':'A river lights up on the map. Pick its name from four choices. Ten rounds.'}${gb&&gb.plays?` <b>Your best: ${c.mode==='where'?gb.best+' / 1000':gb.best/100+' / 10'}</b>`:''}</p>`}
  $('gmStat').textContent=GM.done?`Puzzles solved: ${GM.done}${st?` · Daily streak: ${st}`:''}`:'Drag each piece to where it belongs, or name or find the area.';
}
$('xGame').addEventListener('click',e=>{const c=GC;let b;
  if(b=e.target.closest('[data-gm]'))c.mode=b.dataset.gm;
  else if(b=e.target.closest('[data-gl]'))c.lvl=+b.dataset.gl;
  else if(b=e.target.closest('[data-gd]'))c.dif=+b.dataset.gd;
  else if(b=e.target.closest('[data-gc]'))c.cap=+b.dataset.gc;
  else if(e.target.closest('#gmCont')){gmGo(gmResumeCfg());return}
  else if(e.target.closest('#gmDayGo')){gmGo({mode:'jig',lvl:gmDailyLvl(),d:'',t:'',h:'',dif:1,daily:gmDay(Date.now())});return}
  else if(e.target.closest('#gmWkGo')){gmGo({mode:'where',lvl:5,d:'',t:'',h:'',dif:1,week:gmWeekId()});return}
  else if(e.target.closest('#gmGo')){gmGo({...c});return}
  else return;
  GM.cfg={...c};gmSave();gmMenu()});
$('xGame').addEventListener('change',e=>{const c=GC,t=e.target;
  if(t.id==='gmD'){c.d=t.value;c.t='';c.h=''}else if(t.id==='gmT'){c.t=t.value;c.h='';if(c.t&&!GMHT)gmHob().then(gmMenu).catch(()=>{})}else if(t.id==='gmH')c.h=t.value;else return;
  GM.cfg={...c};gmSave();gmMenu()});
// ----- picking the pieces -----
const gmVil=tid=>getJSON(vFile(tid)).then(f=>(Array.isArray(f)?f:f.v).filter(v=>v.r&&v.r.length&&(!v.tk||v.tk===tid)).map(v=>({id:v.id,n:/^no data$/i.test(v.n)?'Unnamed area':v.n,k:v.k,r:v.r})));
async function gmParts(c){
  if(c.lvl===0){const st=c.st||gmPick(['KA','TN','KL']);return{title:STN[st],key:st==='KA'?'ka':st.toLowerCase(),parts:D.filter(d=>(d.s||'KA')===st).map((d,i)=>({id:'d'+i,n:d.n,k:d.k,r:d.r}))}}
  const dn=c.d||(c.t&&byId[c.t]?byId[c.t].dt:gmPick(c.lvl===2||c.lvl===3?D.filter(d=>!d.s):D).n);   // hoblis exist only in Karnataka
  if(c.lvl===1)return{title:dn+' district',key:'d:'+dn,parts:T.filter(t=>t.dt===dn).map(t=>({id:t.id,n:t.n,k:t.k,r:t.r}))};
  if(c.lvl===4){   // every village of one taluk
    let tid=c.t&&byId[c.t]?c.t:null;
    if(!tid){const ts=T.filter(t=>t.dt===dn),ok=ts.filter(t=>t.nv>=40);tid=gmPick(ok.length?ok:ts).id}
    const vs=await gmVil(tid);return vs.length>=3?{title:byId[tid].n+' taluk',key:'v:'+tid,parts:vs}:null}
  if(c.lvl===5){   // every village of one district: all its taluk files
    const vs=(await Promise.all(T.filter(t=>t.dt===dn).map(t=>gmVil(t.id)))).flat();return vs.length>=3?{title:dn+' district',key:'D:'+dn,parts:vs}:null}
  await gmHob();
  if(c.lvl===2){
    let tid=c.t&&byId[c.t]?c.t:null;
    if(!tid){const ok=T.filter(t=>t.dt===dn&&(GMHT[t.id]||[]).length>=4);if(!ok.length)return null;tid=gmPick(ok).id}
    const hs=GMHT[tid]||[];if(hs.length<3)return null;
    return{title:byId[tid].n+' taluk',key:'t:'+tid,parts:hs.map(h=>({id:h.id,n:h.n,k:h.k,r:h.r}))};
  }
  let hl=null;
  if(c.h&&GMH.find(x=>x.id===c.h))hl=[GMH.find(x=>x.id===c.h)];
  else{const pool=GMH.filter(h=>(!c.t||h.t===c.t)&&(c.t||byId[h.t]?.dt===dn)&&h.nv>=8&&h.nv<=70);hl=gmSh(pool).slice(0,10)}
  for(const h of hl){
    const f=await getJSON('v/'+h.t+'.json'),vs=(Array.isArray(f)?f:f.v).filter(v=>v.h===h.id&&v.r&&v.r.length);
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,ar=0;vs.forEach(v=>{if(v.b){x0=Math.min(x0,v.b[0]);y0=Math.min(y0,v.b[1]);x1=Math.max(x1,v.b[2]);y1=Math.max(y1,v.b[3])}ar+=v.a||0});
    const fill=ar/Math.max(.01,(x1-x0)*KX*(y1-y0)*KY);   // scattered villages make a poor puzzle: skip them unless the hobli was picked by hand or it is the last choice
    if(vs.length>=3&&(c.h||fill>=.3||h===hl[hl.length-1]))return{title:h.n+' hobli',key:'h:'+h.id,parts:vs.map(v=>({id:v.id,n:/^no data$/i.test(v.n)?'Unnamed area':v.n,k:v.k,r:v.r}))};
  }
  return null;
}
function gmGeo(ps){
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  ps.forEach(p=>{
    p.pr=(p.r||[]).filter(r=>r&&r.length>2).map(r=>{const st=Math.ceil(r.length/(ps.length>300?30:ps.length>60?100:260)),o=[];for(let i=0;i<r.length;i+=st)o.push(P(r[i][0],r[i][1]));return o});
    let a=1e9,b=1e9,c=-1e9,d=-1e9;p.pr.forEach(r=>r.forEach(([x,y])=>{if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>d)d=y}));
    p.cx=(a+c)/2;p.cy=(b+d)/2;p.bw=c-a;p.bh=d-b;p.area=p.bw*p.bh;
    x0=Math.min(x0,a);y0=Math.min(y0,b);x1=Math.max(x1,c);y1=Math.max(y1,d)});
  return{x0,y0,x1,y1,pw:x1-x0,ph:y1-y0};
}
const gmD=(p,ox,oy,s)=>p.pr.map(r=>'M'+r.map(([x,y])=>((x-ox)*s).toFixed(1)+' '+((y-oy)*s).toFixed(1)).join('L')+'Z').join('');
function gmShow(m){$('gmB').hidden=m!=='jig';$('gmQ').hidden=m==='jig';$('gmR').hidden=true;$('gmHi').hidden=m!=='jig';$('gmTl').hidden=true;$('gmKb').hidden=m!=='jig';$('gmKeys').hidden=true;$('gmSt').hidden=m!=='jig';$('gmNm').hidden=m!=='jig'}
function gmClose(fp){if(!$('gm').hidden)navClose('gm',fp===true);clearInterval(gmIv);if(G&&!G.over&&!$('gm').hidden){gmSaveProg();if(G.total-G.left>0)toast('Progress saved. Continue it from Explore > Puzzle.')}G=null;Q=null;$('gm').hidden=true}
async function gmGo(c){if(needPro(!!(c.daily||c.week),'This puzzle'))return;
  if(!D.length||!T.length){toast('The map is still loading. Try again in a moment.');return}
  if(GEOM.includes(c.mode))return gmGeoStart(c);
  clearInterval(gmIv);if($('gm').hidden)navOpen('gm',()=>{gmClose(true);try{gmMenu()}catch(e){}});$('gm').hidden=false;gmShow(c.mode);$('gmTi').textContent='Loading…';$('gmSu').textContent='';$('gmTm').textContent='';
  if(c.daily)gmRnd=gmSeed(c.daily+'|'+c.lvl);
  let r=null;try{r=await gmParts(c)}catch(e){}
  if(!r||r.parts.length<3){gmRnd=Math.random;gmClose();toast('Could not load that area. Check your connection or pick another one.');return}
  try{c.mode==='jig'?gmJig(r,c):gmQuiz(r,c)}finally{gmRnd=Math.random}
}
function gmTick(){$('gmTm').textContent=gmFmt(Math.round((Date.now()-gmT0)/1000))}
// ----- jigsaw -----
// name, what changes, score multiplier
const GDIF=[['Easy','Outlines of every piece are shown and pieces start upright.',1],['Medium','Only the outer shape is shown.',1.5],['Hard','Only the outer shape is shown and the pieces start turned and flipped. Use the buttons below the title, or tap a piece to turn it. Hold a piece and twist with a second finger to turn it any amount.',2],['Expert','No shape at all, turned and flipped pieces and no names while you drag. The biggest piece is placed to start you off.',3]];
// a piece fits only when it is turned the right way round and not mirrored (flipping both ways equals a half turn)
// a piece fits when it is not mirrored and within a few degrees of upright (a bit more forgiving on Easy)
const gmUp=p=>{if(p.fx*p.fy!==1)return false;const a=(((p.rot+(p.fx<0?180:0))%360)+360)%360,t=G&&G.dif===0?12:8;return a<=t||a>=360-t};
function gmJig(r,c){Q=null;
  const dif=c.dif??1,ps=r.parts,g=gmGeo(ps);
  gmSh(ps).forEach((p,i)=>p.rnd=i);ps.forEach((p,i)=>{p.i=i});
  const bySize=ps.slice().sort((a,b)=>b.area-a.area);
  bySize.slice(c.lvl>=4?(c.cap||40):60).forEach(p=>p.given=true);   // with many villages only the biggest are loose pieces; the smaller ones come already in place
  ps.forEach(p=>{p.placed=!!p.given;p.anchor=false;p.col=`hsl(${(p.i*47)%360} 55% 64%)`;p.rot=dif>=2&&gmRnd()<.8?gmPick([90,180,270]):0;p.fx=1;p.fy=1;
    if(dif>=2&&gmRnd()<.5){if(gmRnd()<.5)p.fx=-1;else p.fy=-1}});
  if(dif>=3){const a=bySize[0];a.placed=true;a.anchor=true;a.rot=0;a.fx=1;a.fy=1}
  G={r,cfg:c,parts:ps,...g,dif,key:r.key,miss:0,hint:0,turns:0,over:false,intro:true,z:1,vx:0,vy:0,sel:null,total:ps.filter(p=>!p.given&&!p.anchor).length};
  let el=0;const s=GM.save;
  if(c.resume&&s&&s.key===r.key&&s.lvl===c.lvl&&s.dif===dif){
    ps.forEach(p=>{if(s.placed.includes(p.id)){p.placed=true;p.rot=0;p.fx=1;p.fy=1}else if(s.rot&&s.rot[p.id]!=null&&!p.placed){const v=[].concat(s.rot[p.id]);p.rot=v[0];p.fx=v[1]||1;p.fy=v[2]||1}});
    G.miss=s.miss||0;G.hint=s.hint||0;G.turns=s.turns||0;el=s.t||0}
  G.left=ps.filter(p=>!p.placed).length;
  gmT0=Date.now()-el*1000;clearInterval(gmIv);gmIv=setInterval(gmTick,1000);gmTick();
  $('gmTl').hidden=false;
  $('gmTi').textContent=r.title;$('gmSu').textContent=`${GDIF[dif][0]} · put the ${GPL[c.lvl]}s together`;$('gmNm').innerHTML='<span class="muted">Pick up a piece to see its name</span>';
  gmLay();gmStatus();gmSaveProg();
}
function gmSaveProg(){
  if(!G||G.over)return;
  GM.save={mode:'jig',lvl:G.cfg.lvl,key:G.key,dif:G.dif,cap:G.cfg.cap||0,daily:G.cfg.daily||'',title:G.r.title,n:G.total,
    placed:G.parts.filter(p=>p.placed&&!p.given&&!p.anchor).map(p=>p.id),rot:Object.fromEntries(G.parts.filter(p=>!p.placed).map(p=>[p.id,[((p.rot%360)+360)%360,p.fx,p.fy]])),
    miss:G.miss,hint:G.hint,turns:G.turns,t:Math.round((Date.now()-gmT0)/1000)};
  gmSave()}
function gmResumeCfg(){
  const s=GM.save,c={mode:'jig',lvl:s.lvl,dif:s.dif,cap:s.cap||0,d:'',t:'',h:'',daily:s.daily||'',resume:1},v=s.key.slice(2);
  if(s.lvl===1||s.lvl===5)c.d=v;else if(s.lvl===2||s.lvl===4){c.t=v;c.d=byId[v]?.dt||''}else if(s.lvl===3)c.h=v;
  return c}
function gmLay(){
  const box=$('gmB'),W=box.clientWidth,H=box.clientHeight,sv=$('gmSvg');if(!G||!W||!H)return;
  const land=W>H*1.2,bw=land?W*.6:W,bh=land?H:H*.58,bR=[6,6,bw-12,bh-12],tR=land?[bw+6,6,W-bw-12,H-12]:[6,bh+6,W-12,H-bh-12];
  Object.assign(G,{W,H,bR,tR});
  const sb=Math.min(bR[2]/G.pw,bR[3]/G.ph)*.93;G.sb=sb;
  G.ox=bR[0]+(bR[2]-G.pw*sb)/2;G.oy=bR[1]+(bR[3]-G.ph*sb)/2;
  const loose=G.parts.filter(p=>!p.placed).sort((a,b)=>a.rnd-b.rnd),n=Math.max(1,loose.length),
    cols=Math.max(1,Math.round(Math.sqrt(n*tR[2]/tR[3]))),rows=Math.ceil(n/cols),cw=tR[2]/cols,chh=tR[3]/rows,cell=Math.min(cw,chh);
  loose.forEach((p,j)=>{p.sx=tR[0]+((j%cols)+.5)*cw;p.sy=tR[1]+(Math.floor(j/cols)+.5)*chh;p.kT=Math.min(5,cell*.78/Math.max(p.bw*sb,p.bh*sb,1))});
  G.parts.forEach(p=>{p.tx=G.ox+(p.cx-G.x0)*sb;p.ty=G.oy+(p.cy-G.y0)*sb;p.tol=Math.max(18,Math.min(46,.4*Math.max(p.bw,p.bh)*sb));if(!p.given)p.d=gmD(p,p.cx,p.cy,sb);
    if(p.placed){p.x=p.tx;p.y=p.ty;p.sc=1}else{p.x=p.sx;p.y=p.sy;p.sc=p.kT}});
  const real=G.parts.filter(p=>!p.given),gv=G.parts.filter(p=>p.given);   // pre-placed pieces are one flat shape, not hundreds of draggable ones
  const pc=p=>`<g class="gp${p.placed?' done':''}" data-i="${p.i}" style="${gmTf(p)}"><path d="${p.d}" style="fill:${p.col}"/>${p.placed&&p.bw*sb>=38&&!p.given?`<text>${esc(gmName(p))}</text>`:''}</g>`,
    slots=G.dif===0?real.map(p=>`<path class="slot" d="${gmD(p,G.x0,G.y0,sb)}"/>`).join(''):G.dif<3?`<path class="sil" d="${real.map(p=>gmD(p,G.x0,G.y0,sb)).join('')}"/>`:
      `<rect class="frame" x="0" y="0" width="${(G.pw*sb).toFixed(1)}" height="${(G.ph*sb).toFixed(1)}" rx="6"/>`;
  gmView();
  sv.innerHTML=`<rect class="gmT" x="${tR[0]}" y="${tR[1]}" width="${tR[2]}" height="${tR[3]}" rx="14"/>`+
    `<g transform="translate(${G.ox.toFixed(1)} ${G.oy.toFixed(1)})" id="gmS">${slots}</g>`+
    `<g id="gmDn">${gv.length?`<path class="gdn" transform="translate(${G.ox.toFixed(1)} ${G.oy.toFixed(1)})" d="${gv.map(p=>gmD(p,G.x0,G.y0,sb)).join('')}"/>`:''}${real.filter(p=>p.placed).map(pc).join('')}</g><g id="gmLs">${real.filter(p=>!p.placed).map(pc).join('')}</g>`;
  real.forEach(p=>{p.g=sv.querySelector(`[data-i="${p.i}"]`)});
  if(G.intro){G.intro=false;   // the loose pieces fly out from the middle of the board into the tray
    const loose2=real.filter(p=>!p.placed);
    if(loose2.length&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
      const cx=G.ox+G.pw*sb/2,cy=G.oy+G.ph*sb/2;
      loose2.forEach(p=>{p.g.style.transition='none';p.g.style.opacity='0';p.g.style.transform='translate('+cx.toFixed(1)+'px,'+cy.toFixed(1)+'px) rotate('+(p.rot||0)+'deg) scale(.1,.1)'});
      sv.getBoundingClientRect();
      requestAnimationFrame(()=>{loose2.forEach((p,j)=>{const dl=Math.min(j*26,800);p.g.style.transition='transform .75s cubic-bezier(.22,1,.36,1) '+dl+'ms,opacity .3s ease '+dl+'ms';p.g.style.opacity='1';gmPos(p)});
        setTimeout(()=>loose2.forEach(p=>{if(p.g&&!p.g.classList.contains('drag')){p.g.style.transition='';p.g.style.opacity=''}}),1700)})}}
}
const gmTf=p=>`transform:translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) rotate(${p.rot||0}deg) scale(${p.sc*p.fx},${p.sc*p.fy})`;
const gmPos=p=>{p.g.style.transform=gmTf(p).slice(10)};
function gmStatus(){$('gmSt').style.setProperty('--pf',String((G.total-G.left)/Math.max(1,G.total)));$('gmSt').innerHTML=`<span>${G.total-G.left} of ${G.total} placed</span><span>${G.miss} slip-up${G.miss===1?'':'s'}${G.hint?` · ${G.hint} hint${G.hint===1?'':'s'}`:''}</span>`}
function gmShowName(p,force){$('gmNm').innerHTML=G.dif>=3&&!force&&!p.placed?'<span class="muted">Expert: names are hidden until a piece is placed</span>':`<b>${esc(p.n)}</b>${p.k&&p.k!==p.n?` <span class="muted">${esc(p.k)}</span>`:''}`}
// zoom and pan of the puzzle area: the view box of the drawing
function gmView(){const sv=$('gmSvg');if(!G||!G.W)return;const z=G.z||1,w=G.W/z,h=G.H/z;
  G.vx=Math.max(0,Math.min(G.W-w,G.vx||0));G.vy=Math.max(0,Math.min(G.H-h,G.vy||0));
  sv.setAttribute('viewBox',G.vx.toFixed(2)+' '+G.vy.toFixed(2)+' '+w.toFixed(2)+' '+h.toFixed(2));
  const b=$('gmZf');if(b)b.textContent=z<1.05?'1×':z.toFixed(1)+'×';sv.classList.toggle('zm',z>1.05)}
let gmZr=0;
function gmZoomTo(z,cx,cy,anim){if(!G)return;z=Math.max(1,Math.min(5,z));const z0=G.z||1,u=(cx-G.vx)/(G.W/z0),v=(cy-G.vy)/(G.H/z0),tx=cx-u*G.W/z,ty=cy-v*G.H/z;
  cancelAnimationFrame(gmZr);
  if(!anim||matchMedia('(prefers-reduced-motion:reduce)').matches){G.z=z;G.vx=tx;G.vy=ty;gmView();return}
  const f0={z:z0,x:G.vx,y:G.vy},t0=performance.now();
  const st=n=>{if(!G)return;const p=Math.min(1,(n-t0)/260),e=1-Math.pow(1-p,3);G.z=f0.z+(z-f0.z)*e;G.vx=f0.x+(tx-f0.x)*e;G.vy=f0.y+(ty-f0.y)*e;gmView();if(p<1)gmZr=requestAnimationFrame(st)};
  gmZr=requestAnimationFrame(st)}
const gmZoomBy=f=>{if(!G||G.over)return;const z=G.z||1;gmZoomTo(z*f,G.vx+G.W/z/2,G.vy+G.H/z/2,true)};
$('gmZ').addEventListener('click',e=>{const b=e.target.closest('[data-z]');if(!b||!G)return;const a=b.dataset.z;if(a==='in')gmZoomBy(1.5);else if(a==='out')gmZoomBy(1/1.5);else gmZoomTo(1,G.W/2,G.H/2,true)});
{const sv=$('gmSvg'),ptrs=new Map();let d=null,pan=null,tw=null,pz=null,apR=0;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const pt=e=>{const r=sv.getBoundingClientRect(),z=G&&G.z||1;return[(G&&G.vx||0)+(e.clientX-r.left)/z,(G&&G.vy||0)+(e.clientY-r.top)/z]};
  const dragTo=()=>{if(!d)return;const[x,y]=pt({clientX:d.cx,clientY:d.cy}),p=d.p;p.x=clamp(x,0,G.W);p.y=clamp(y-d.lift,0,G.H);gmPos(p)};
  const two=()=>{const a=[...ptrs.values()];return{ang:Math.atan2(a[1].y-a[0].y,a[1].x-a[0].x)*180/Math.PI,dist:Math.hypot(a[1].x-a[0].x,a[1].y-a[0].y)||1,mx:(a[0].x+a[1].x)/2,my:(a[0].y+a[1].y)/2}};
  // while carrying a piece on a zoomed puzzle, the view slides when you reach the edge
  const autoPan=()=>{if(apR)return;const st=()=>{apR=0;if(!d||!d.moved||d.tw||!G||(G.z||1)<=1.02)return;const r=sv.getBoundingClientRect(),m=46,sp=9/G.z;let dx=0,dy=0;
      if(d.cx<r.left+m)dx=-sp;else if(d.cx>r.right-m)dx=sp;if(d.cy<r.top+m)dy=-sp;else if(d.cy>r.bottom-m)dy=sp;
      if(dx||dy){G.vx+=dx;G.vy+=dy;gmView();dragTo()}apR=requestAnimationFrame(st)};apR=requestAnimationFrame(st)};
  sv.addEventListener('pointerdown',e=>{if(!G||G.over)return;if(e.pointerType==='mouse')ptrs.clear();ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(ptrs.size===2){sv.setPointerCapture(e.pointerId);e.preventDefault();const t=two();
      if(d&&!d.tw){d.tw=true;tw={a0:t.ang,r0:d.p.rot};d.p.g.style.transition='none'}   // a second finger twists the piece you hold, by any amount
      else if(!d){pan=null;pz={d0:t.dist,z0:G.z||1}}                                  // two fingers on empty space: pinch to zoom
      return}
    if(ptrs.size>2)return;
    const g=e.target.closest('.gp'),p=g?G.parts[+g.dataset.i]:null;
    if(g&&p.placed)return;
    if(!g){sv.setPointerCapture(e.pointerId);pan={cx:e.clientX,cy:e.clientY,vx:G.vx||0,vy:G.vy||0};return}   // drag empty space to move a zoomed view
    e.preventDefault();sv.setPointerCapture(e.pointerId);d={p,sx:e.clientX,sy:e.clientY,cx:e.clientX,cy:e.clientY,lift:(e.pointerType==='touch'?42:0)/(G.z||1),moved:false};
    $('gmLs').appendChild(g);gmMark(p);gmShowName(p)});
  sv.addEventListener('pointermove',e=>{if(!G)return;if(ptrs.has(e.pointerId))ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(ptrs.size===2){const t=two();
      if(tw&&d){d.p.rot=tw.r0+(t.ang-tw.a0);gmPos(d.p)}
      else if(pz){const[bx,by]=pt({clientX:t.mx,clientY:t.my});gmZoomTo(pz.z0*t.dist/pz.d0,bx,by,false)}
      return}
    if(d){d.cx=e.clientX;d.cy=e.clientY;
      if(!d.moved){if(Math.hypot(e.clientX-d.sx,e.clientY-d.sy)<7)return;d.moved=true;const p=d.p;p.sc=1;p.g.classList.add('drag');p.g.style.transition='none';autoPan()}   // a small wiggle still counts as a tap
      dragTo();return}
    if(pan&&(G.z||1)>1.02){G.vx=pan.vx-(e.clientX-pan.cx)/G.z;G.vy=pan.vy-(e.clientY-pan.cy)/G.z;gmView()}});
  const up=e=>{ptrs.delete(e.pointerId);
    if(pz&&ptrs.size<2)pz=null;
    if(d&&(ptrs.size===0||d.tw)){const p=d.p,m=d.moved,twisted=d.tw;d=null;tw=null;p.g.classList.remove('drag');p.g.style.transition='';
      if(twisted){G.turns++;if(m)gmDrop(p);else{gmPos(p);if(p.sc===1)gmTrySnap(p);gmSaveProg()}}
      else if(m)gmDrop(p);else if(G.dif>=2)gmTurn('r',p)}
    if(ptrs.size===0){pan=null;pz=null;tw=null}};
  sv.addEventListener('pointerup',up);sv.addEventListener('pointercancel',up);
  // mouse wheel: turns the picked piece (Shift for small turns); with no piece picked, or with Ctrl, it zooms
  let wT=0;sv.addEventListener('wheel',e=>{if(!G||G.over)return;e.preventDefault();
    if(e.ctrlKey||!G.sel||G.sel.placed){const[bx,by]=pt(e);gmZoomTo((G.z||1)*(e.deltaY>0?1/1.15:1.15),bx,by,false);return}
    const n=Date.now(),fine=e.shiftKey;if(n-wT<(fine?40:120))return;wT=n;gmTurn((e.deltaY||e.deltaX)>0?'r':'l',null,fine?15:90)},{passive:false})}
// what: r turn right, l turn left, h flip left-right, v flip top-bottom
function gmTurn(what,p,deg){deg=deg||90;p=p||G&&G.sel;if(!G||G.over)return;if(!p||p.placed){toast('Pick up a piece first');return}
  G.sel=p;G.turns++;
  if(what==='r')p.rot+=deg;else if(what==='l')p.rot-=deg;else if(what==='h')p.fx*=-1;else if(what==='v')p.fy*=-1;
  gmPos(p);if(p.sc===1)gmTrySnap(p);gmSaveProg()}
function gmTrySnap(p){
  if(Math.hypot(p.x-p.tx,p.y-p.ty)>p.tol||!gmUp(p))return false;
  gmBuzz(12);p.placed=true;p.rot=0;p.fx=1;p.fy=1;p.x=p.tx;p.y=p.ty;p.sc=1;G.left--;gmPos(p);p.g.classList.add('done');$('gmDn').appendChild(p.g);
  if(p.bw*G.sb>=38){const t=document.createElementNS('http://www.w3.org/2000/svg','text');t.textContent=gmName(p);p.g.appendChild(t)}
  gmShowName(p,1);gmStatus();gmSaveProg();gmBurst(p.tx,p.ty);gmJoin(p);if(!G.left)gmWin();return true}
const gmBB=p=>p.bb||(p.bb=(()=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;p.pr.forEach(r=>r.forEach(([x,y])=>{if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>d)d=y}));return[a,b,c,d]})());
// the stretches of p's outline that lie on q's outline (the shared border)
function gmSeam(p,q,eps){const sg=[];q.pr.forEach(r=>{for(let i=0;i<r.length;i++){sg.push(r[i]);sg.push(r[(i+1)%r.length])}});
  const near=(x,y)=>{for(let i=0;i<sg.length;i+=2){const a=sg[i],b=sg[i+1],dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy;let t=l?((x-a[0])*dx+(y-a[1])*dy)/l:0;t=t<0?0:t>1?1:t;if(Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)<eps)return true}return false};
  const runs=[];p.pr.forEach(r=>{let cur=[];for(let i=0;i<=r.length;i++){const pt=r[i%r.length];if(near(pt[0],pt[1]))cur.push(pt);else{if(cur.length>1)runs.push(cur);cur=[]}}if(cur.length>1)runs.push(cur)});
  return runs}
function gmJoin(p){if(!G||!p.pr)return;
  const eps=Math.max(G.pw,G.ph)*.006,bb=gmBB(p),m=eps*2;
  const nb=G.parts.filter(q=>{if(q===p||!q.placed||!q.pr)return false;const b=gmBB(q);return b[0]<bb[2]+m&&b[2]>bb[0]-m&&b[1]<bb[3]+m&&b[3]>bb[1]-m}).slice(0,14);
  const hits=[];nb.forEach(q=>{const r=gmSeam(p,q,eps);if(r.length)hits.push({q,r})});
  if(!hits.length)return;
  const X=x=>+(G.ox+(x-G.x0)*G.sb).toFixed(1),Y=y=>+(G.oy+(G.sb*(y-G.y0))).toFixed(1);
  let d='',sx=0,sy=0,n=0;const spots=[];
  hits.forEach(h=>h.r.forEach(run=>{d+='M'+run.map(([x,y])=>X(x)+' '+Y(y)).join('L');run.forEach(([x,y],i)=>{sx+=X(x);sy+=Y(y);n++;if(i%Math.max(1,Math.ceil(run.length/3))===0)spots.push([X(x),Y(y)])})}));
  const ns='http://www.w3.org/2000/svg',g=document.createElementNS(ns,'g');g.setAttribute('class','seam');
  const mx=sx/n,my=sy/n,name=hits.length===1?'Joined with '+(hits[0].q.n.length>16?hits[0].q.n.slice(0,15)+'…':hits[0].q.n):'Joined '+hits.length+' areas';
  let h='<path class="sg" pathLength="1" d="'+d+'"/><path class="sc" pathLength="1" d="'+d+'"/>';
  spots.slice(0,12).forEach(([x,y],i)=>{const a=Math.random()*6.28,r=14+Math.random()*14;h+='<circle class="spk" cx="'+x+'" cy="'+y+'" r="2.6" style="--dx:'+(Math.cos(a)*r).toFixed(1)+'px;--dy:'+(Math.sin(a)*r).toFixed(1)+'px;animation-delay:'+(i*40)+'ms"/>'});
  h+='<text x="'+mx.toFixed(1)+'" y="'+(my-10).toFixed(1)+'">'+esc(name)+'</text>';
  g.innerHTML=h;$('gmSvg').appendChild(g);setTimeout(()=>g.remove(),1800);
  [p,...hits.map(x=>x.q)].forEach(x=>{if(x.g){x.g.classList.remove('join');void x.g.getBoundingClientRect();x.g.classList.add('join');setTimeout(()=>x.g&&x.g.classList.remove('join'),900)}});
  gmBuzz([12,30,16])}
function gmBurst(x,y){const sv=$('gmSvg'),g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','burst');g.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+')');
  let h='<circle class="ring" r="10"/>';for(let i=0;i<9;i++){const a=i*Math.PI*2/9+Math.random()*.4,r=30+Math.random()*18;h+='<circle class="spk" r="3.2" style="--dx:'+(Math.cos(a)*r).toFixed(1)+'px;--dy:'+(Math.sin(a)*r).toFixed(1)+'px"/>'}
  g.innerHTML=h;sv.appendChild(g);setTimeout(()=>g.remove(),800)}
function gmWave(){G.parts.forEach((p,j)=>{if(!p.g)return;p.g.style.setProperty('--wd',(j*35)+'ms');p.g.classList.add('wave')});gmBuzz([10,30,10,30,10])}
function gmDrop(p){
  const[a,b,w,h]=G.tR;
  if(gmTrySnap(p))return;
  if(Math.hypot(p.x-p.tx,p.y-p.ty)<=p.tol){$('gmNm').innerHTML='<span class="muted">Right spot, but it needs turning or flipping. Use the buttons above the map.</span>'}
  else if(p.x>=a&&p.x<=a+w&&p.y>=b&&p.y<=b+h){p.sc=p.kT;p.x=p.sx;p.y=p.sy}   // dropped back in the tray
  else{G.miss++;gmBuzz([30,40,30]);gmStatus();p.g.classList.add('bad');setTimeout(()=>p.g&&p.g.classList.remove('bad'),400)}
  gmPos(p);gmSaveProg()}
$('gmTl').addEventListener('click',e=>{const b=e.target.closest('[data-gt]');if(b)gmTurn(b.dataset.gt)});
$('gmHi').onclick=()=>{if(!G||G.over)return;const p=G.sel&&!G.sel.placed?G.sel:G.parts.find(x=>!x.placed);if(!p)return;G.hint++;gmStatus();gmShowName(p,1);if((G.z||1)>1.05)gmZoomTo(G.z,p.tx,p.ty,true);
  const s=$('gmS'),el=document.createElementNS('http://www.w3.org/2000/svg','path');el.setAttribute('d',gmD(p,G.x0,G.y0,G.sb));el.setAttribute('class','hint');s.appendChild(el);setTimeout(()=>el.remove(),1800);gmSaveProg()};
function gmSelect(step){if(!G||G.over)return;const l=G.parts.filter(p=>!p.placed);if(!l.length)return;const i=l.indexOf(G.sel),p=l[i<0?(step>0?0:l.length-1):(i+step+l.length)%l.length];$('gmLs').appendChild(p.g);gmMark(p);gmShowName(p)}
function gmMark(p){G.sel=p;G.parts.forEach(x=>x.g&&x.g.classList.toggle('sel',x===p&&!x.placed))}
addEventListener('keydown',e=>{if($('gm').hidden||!G||G.over||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key,l=k.toLowerCase();
  const dg=e.shiftKey?15:90;
  if(l==='r'||l==='e'||k==='ArrowRight')gmTurn('r',null,dg);else if(l==='q'||k==='ArrowLeft')gmTurn('l',null,dg);else if(l==='f')gmTurn('h');else if(l==='v')gmTurn('v');
  else if(k==='+'||k==='=')gmZoomBy(1.5);else if(k==='-'||k==='_')gmZoomBy(1/1.5);else if(k==='0')gmZoomTo(1,G.W/2,G.H/2,true);
  else if(l==='h')$('gmHi').click();else if(l==='n'||k==='Tab')gmSelect(e.shiftKey?-1:1);else if(l==='p')gmSelect(-1);else if(k==='?'||k==='/')$('gmKeys').hidden=!$('gmKeys').hidden;else return;
  e.preventDefault()});
$('gmKb').onclick=()=>{$('gmKeys').hidden=!$('gmKeys').hidden};$('gmKeys').onclick=()=>{$('gmKeys').hidden=true};
function gmWin(){
  clearInterval(gmIv);G.over=true;GM.save=null;
  const c=G.cfg,t=Math.round((Date.now()-gmT0)/1000),bad=G.miss+2*G.hint,stars=bad<=Math.ceil(G.total*.2)?3:bad<=Math.ceil(G.total*.6)?2:1,
    mult=GDIF[G.dif][2],par=G.total*12,score=Math.max(G.total*20,Math.round(G.total*100*mult-G.miss*30-G.hint*80+Math.max(0,par-t)*mult*2)),
    k=['jig',c.lvl,G.key,G.dif].join('|'),old=GM.best[k],nb=!old||score>(old.sc||0),b0=gmBadgeSet();
  let note=nb?(old?'New best score!':'First time solved'):'Best score: '+old.sc;
  if(nb)GM.best[k]={t,s:stars,sc:score};GM.done=(GM.done||0)+1;
  if(c.daily&&(!GM.daily||GM.daily.d!==c.daily)){
    GM.daily={d:c.daily,t,s:stars,sc:score};GM.streak=GM.lastDay===gmDay(Date.now()-864e5)?(GM.streak||0)+1:1;GM.lastDay=c.daily;GM.top=Math.max(GM.top||0,GM.streak);
    note=`Daily streak: ${GM.streak} day${GM.streak===1?'':'s'}`}
  gmSave();gmBadgeToast(b0);
  gmWave();const gr=()=>gmResult(stars,c.daily?'Daily puzzle solved!':'Puzzle solved!',[['Score',score],['Time',gmFmt(t)],['Slip-ups',G.miss],['Hints',G.hint]],note,`${G.r.title} jigsaw, ${GDIF[G.dif][0]}${c.daily?' (daily)':''}: ${score} points, ${stars} of 3 stars in ${gmFmt(t)}`);
  setTimeout(()=>{if(G&&G.over&&!$('gm').hidden)gr()},G.parts.length<80?1000:350);
}

// ----- name the shape -----
function gmQuiz(r,c){G=null;
  const ps=r.parts.filter(p=>p.n&&p.n!=='Unnamed area');
  if(ps.length<4){gmClose();toast('That area has too few named pieces for a quiz.');return}
  const geo=gmGeo(r.parts);
  Q={r,cfg:c,ps,geo,rounds:gmSh(c.lvl>=4?ps.slice().sort((a,b)=>b.area-a.area).slice(0,Math.max(10,Math.ceil(ps.length*(c.lvl===5?.25:.5)))):ps).slice(0,10),i:0,ok:0,streak:0,top:0};
  gmT0=Date.now();clearInterval(gmIv);gmIv=setInterval(gmTick,1000);gmTick();
  $('gmTi').textContent=r.title;$('gmSu').textContent=(c.mode==='find'?'Find the ':'Name the ')+GPL[c.lvl]+'s';gmRound();
}
function gmRound(){
  if(Q.kind==='where')return gmWhereRound();if(Q.kind==='river')return gmRiverRound();
  const q=Q,p=q.rounds[q.i],c=q.cfg,g=q.geo,pad=Math.max(g.pw,g.ph)*.06,find=c.mode==='find',
    vb=`${(g.x0-pad).toFixed(1)} ${(g.y0-pad).toFixed(1)} ${(g.pw+2*pad).toFixed(1)} ${(g.ph+2*pad).toFixed(1)}`,
    head=`<div class="gmqs"><span>Round ${q.i+1} of ${q.rounds.length}</span><span>${q.ok} right${q.streak>1?` · streak ${q.streak}`:''}</span></div>`;
  q.p=p;q.lock=false;
  if(find){
    $('gmQ').innerHTML=head+`<p class="gmqq">Tap <b>${esc(gmName(p))}</b> on the map</p><svg viewBox="${vb}" class="gmqv find" role="img" aria-label="Map: tap the named area">${q.r.parts.map((x,j)=>`<path class="ot" data-pi="${j}" d="${x.dq??=gmD(x,0,0,1)}"/>`).join('')}</svg>`;
    return}
  const o=gmSh([p,...gmSh(q.ps.filter(x=>x!==p&&x.n!==p.n)).slice(0,3)]);q.o=o;
  $('gmQ').innerHTML=head+
    `<svg viewBox="${vb}" class="gmqv" role="img" aria-label="Map with one area highlighted"><path class="ot" d="${q.r.parts.filter(x=>x!==p).map(x=>x.dq??=gmD(x,0,0,1)).join('')}"/><path class="tg" d="${p.dq??=gmD(p,0,0,1)}"/></svg>`+
    `<p class="gmqq">Which ${GPL[c.lvl]} is highlighted?</p><div class="gmo">${o.map((x,j)=>`<button data-qo="${j}">${esc(gmName(x))}</button>`).join('')}</div>`;
}
$('gmQ').addEventListener('click',e=>{if(!Q||Q.lock)return;const b=e.target.closest('[data-qo]'),f=e.target.closest('[data-pi]');if(!b&&!f)return;Q.lock=true;let ok;
  if(b){ok=Q.o[+b.dataset.qo]===Q.p;b.classList.add(ok?'ok':'no');if(!ok)$('gmQ').querySelectorAll('[data-qo]').forEach((x,j)=>{if(Q.o[j]===Q.p)x.classList.add('ok')})}
  else{ok=Q.r.parts[+f.dataset.pi]===Q.p;f.classList.add(ok?'ok':'no');if(!ok){const w=$('gmQ').querySelector(`[data-pi="${Q.r.parts.indexOf(Q.p)}"]`);if(w)w.classList.add('ok')}}
  gmBuzz(ok?12:[30,40,30]);
  if(ok){Q.ok++;Q.streak++;Q.top=Math.max(Q.top,Q.streak)}else Q.streak=0;
  setTimeout(()=>{if(!Q)return;Q.i++;if(Q.i<Q.rounds.length)gmRound();else(Q.kind?gmGeoEnd:gmQuizEnd)()},ok?700:1500)});
function gmQuizEnd(){
  clearInterval(gmIv);const t=Math.round((Date.now()-gmT0)/1000),n=Q.rounds.length,stars=Q.ok>=n*.9?3:Q.ok>=n*.6?2:1,
    k=[Q.cfg.mode,Q.cfg.lvl,Q.r.key].join('|'),old=GM.best[k],nb=!old||Q.ok>old.s2||(Q.ok===old.s2&&t<old.t),b0=gmBadgeSet();
  if(nb)GM.best[k]={t,s2:Q.ok};GM.done=(GM.done||0)+1;gmSave();gmBadgeToast(b0);
  gmResult(stars,`${Q.ok} of ${n} right`,[['Score',Q.ok+'/'+n],['Best streak',Q.top],['Time',gmFmt(t)]],nb?(old?'New best score!':'First round done'):`Best: ${old.s2}/${n}`,`${Q.r.title}, ${Q.cfg.mode==='find'?'find the':'name the'} ${GPL[Q.cfg.lvl]}s: ${Q.ok} of ${n} right`);
}

// ----- new rounds: Where is it? (tap the map) and Rivers (name the lit river), plus the weekly challenge -----
const GEOM=['where','river'];
const gmWeekId=()=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+3-(d.getDay()+6)%7);const w1=new Date(d.getFullYear(),0,4);return d.getFullYear()+'-W'+String(1+Math.round(((d-w1)/864e5-3+(w1.getDay()+6)%7)/7)).padStart(2,'0')};
const gmWk=()=>{const id=gmWeekId();GM.geo??={};if(!GM.geo.wk||GM.geo.wk.id!==id)GM.geo.wk={id,best:0,plays:0};return GM.geo.wk};
function gmWeekCard(){const id=gmWeekId(),w=GM.geo&&GM.geo.wk&&GM.geo.wk.id===id?GM.geo.wk:null;
  return `<div class="gmd"><div><b>Weekly challenge</b><small>${id}: find 10 places on the map. Everyone gets the same ten this week, so share your score and compare${w&&w.plays?` · your best ${w.best}/1000`:''}</small></div><button class="btn vi" id="gmWkGo">${w&&w.plays?'Again':'Play'}</button></div>`}
const RIVER_NAMES=['Krishna','Cauvery','Tungabhadra','Bhima','Hagari Or Vedavati','Malprabha','Vardha','Ghatprabha','Hemavathi','Shimsha','Bhadra','Don','Tunga','Manjra','Kalinadi','Sharavati','Arkavati','Kumadvati','Kabini','Lakshmantirtha','Gangavalli Or Bedti R','Netravati','Aghnashini Or Tadri','Sita','Markandeya','Karanja'];
const gmRName=n=>n.replace(/ R$/,'').replace(' Or ',' / ');
let WHP=null,RVP=null;
const whPool=()=>{if(WHP)return WHP;const seen=new Set();WHP=UNIQ.filter(u=>u.it.ll&&u.it.ll.length===2&&u.it.n&&!seen.has(u.it.n)&&seen.add(u.it.n)).map(u=>({n:u.it.n,k:u.it.k,col:u.col,xy:P(u.it.ll[0],u.it.ll[1])})).sort((a,b)=>a.n<b.n?-1:1);return WHP};
async function rvPool(){if(RVP)return RVP;const rv=await getJSON('rivers.json'),by={};rv.forEach(r=>{if(RIVER_NAMES.includes(r.n))(by[r.n]??=[]).push(r)});
  RVP=RIVER_NAMES.filter(n=>by[n]).map(n=>({n:gmRName(n),d:by[n].map(r=>(r.l||[]).map(l=>'M'+l.filter((_,i)=>i%2===0||i===l.length-1).map(([lo,la])=>P(lo,la).map(v=>v.toFixed(1)).join(' ')).join('L')).join('')).join('')}));return RVP}
async function gmGeoStart(c0){
  const c={...c0,lvl:5};clearInterval(gmIv);if($('gm').hidden)navOpen('gm',()=>{gmClose(true);try{gmMenu()}catch(e){}});$('gm').hidden=false;gmShow('quiz');$('gmTi').textContent='Loading…';$('gmSu').textContent='';$('gmTm').textContent='';
  let r=null,pool=null;try{r=await gmParts({lvl:0,d:'',t:'',h:''});if(c.mode==='river')pool=await rvPool()}catch(e){}
  if(!r||(c.mode==='river'&&(!pool||pool.length<6))){gmClose();toast('Could not load the map. Check your connection and try again.');return}
  r.parts.forEach(p=>{p.dq=undefined});const geo=gmGeo(r.parts);
  const rnd=gmRnd;gmRnd=c.week?gmSeed('wk|'+c.week):Math.random;
  const src=c.mode==='where'?whPool():pool,rounds=gmSh(src).slice(0,10);gmRnd=rnd;
  Q={kind:c.mode,r:{title:c.week?'Weekly challenge '+c.week:c.mode==='where'?'Where is it?':'Rivers',key:'ka',parts:r.parts},cfg:c,ps:src,pool:pool,geo,rounds,i:0,ok:0,streak:0,top:0,sum:0,near:1e9};
  G=null;gmT0=Date.now();gmIv=setInterval(gmTick,1000);gmTick();
  $('gmTi').textContent=Q.r.title;$('gmSu').textContent=c.mode==='where'?'Tap where each place is':'Name the lit-up river';gmRound();
}
function gmGeoHead(q,pad){const g=q.geo;return{vb:`${(g.x0-pad).toFixed(1)} ${(g.y0-pad).toFixed(1)} ${(g.pw+2*pad).toFixed(1)} ${(g.ph+2*pad).toFixed(1)}`,
  head:`<div class="gmqs"><span>Round ${q.i+1} of ${q.rounds.length}</span><span>${q.kind==='where'?q.sum+' points':q.ok+' right'+(q.streak>1?' · streak '+q.streak:'')}</span></div>`}}
function gmWhereRound(){const q=Q,p=q.rounds[q.i],g=q.geo,{vb,head}=gmGeoHead(q,Math.max(g.pw,g.ph)*.04);q.p=p;q.lock=false;
  $('gmQ').innerHTML=head+`<p class="gmqq">Where is <b>${esc(LANG==='kn'&&p.k?p.k:p.n)}</b>?<small class="gmqh">${esc(p.col)}</small></p><svg viewBox="${vb}" class="gmqv whv" role="img" aria-label="Map: tap where the place is">${q.r.parts.map(x=>`<path class="ot" d="${x.dq??=gmD(x,0,0,1)}"/>`).join('')}</svg><p class="gmfb" id="gmFb">Tap the map</p>`}
function gmRiverRound(){const q=Q,p=q.rounds[q.i],g=q.geo,{vb,head}=gmGeoHead(q,Math.max(g.pw,g.ph)*.04);q.p=p;q.lock=false;
  const o=gmSh([p,...gmSh(q.pool.filter(x=>x!==p)).slice(0,3)]);q.o=o;
  $('gmQ').innerHTML=head+`<svg viewBox="${vb}" class="gmqv" role="img" aria-label="Map with one river highlighted"><path class="ot" d="${q.r.parts.map(x=>x.dq??=gmD(x,0,0,1)).join('')}"/><path class="rvh" d="${p.d}"/></svg><p class="gmqq">Which river is this?</p><div class="gmo">${o.map((x,j)=>`<button data-qo="${j}">${esc(x.n)}</button>`).join('')}</div>`}
$('gmQ').addEventListener('click',e=>{const sv=e.target.closest('svg.whv');if(!sv||!Q||Q.kind!=='where'||Q.lock)return;
  const m=sv.getScreenCTM();if(!m)return;Q.lock=true;const pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const s=pt.matrixTransform(m.inverse()),a=Q.p.xy,d=Math.hypot(s.x-a[0],s.y-a[1]),
    pts=d<=10?100:Math.max(0,Math.round(100*(1-(d-10)/190))),ok=d<=40,r=Math.max(Q.geo.pw,Q.geo.ph)/90;
  sv.insertAdjacentHTML('beforeend',`<line class="wl" x1="${s.x.toFixed(1)}" y1="${s.y.toFixed(1)}" x2="${a[0].toFixed(1)}" y2="${a[1].toFixed(1)}"/><circle class="wg" cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="${r.toFixed(1)}"/><circle class="wa" cx="${a[0].toFixed(1)}" cy="${a[1].toFixed(1)}" r="${(r*1.25).toFixed(1)}"/>`);
  Q.sum+=pts;Q.near=Math.min(Q.near,d);if(ok){Q.ok++;Q.streak++;Q.top=Math.max(Q.top,Q.streak)}else Q.streak=0;gmBuzz(ok?12:[30,40,30]);
  $('gmFb').innerHTML=`<b>${d<1?'Spot on':Math.round(d)+' km away'}</b> · +${pts}`;$('gmFb').classList.add(ok?'ok':'no');
  setTimeout(()=>{if(!Q||Q.kind!=='where')return;Q.i++;if(Q.i<Q.rounds.length)gmRound();else gmGeoEnd()},1900)});
function gmGeoEnd(){
  clearInterval(gmIv);const q=Q,c=q.cfg,t=Math.round((Date.now()-gmT0)/1000),n=q.rounds.length,where=q.kind==='where',score=where?q.sum:q.ok*100,max=n*100,
    stars=score>=max*.75?3:score>=max*.45?2:1,b0=gmBadgeSet();
  GM.geo??={};const o=c.week?gmWk():(GM.geo[q.kind]??={best:0,plays:0}),old=o.best,nb=score>old;if(nb)o.best=score;o.plays++;GM.done=(GM.done||0)+1;gmSave();gmBadgeToast(b0);
  const rows=where?[['Points',score+'/'+max],['Closest',q.near<1?'spot on':Math.round(q.near)+' km'],['Time',gmFmt(t)]]:[['Right',q.ok+'/'+n],['Best streak',q.top],['Time',gmFmt(t)]];
  const tag=c.week?'Weekly challenge '+c.week:where?'Where is it?':'Rivers';
  gmResult(stars,where?score+' points':`${q.ok} of ${n} right`,rows,nb?(old?'New best!':'First round done'):`Best: ${old}/${max}`,`${tag}: ${score}/${max}`);
}

// ----- result card, share, badges -----
let gmLast='';
const gmBuzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
const gmDay=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const gmDailyLvl=()=>[1,2,0,3,1,2,3][Math.floor(new Date().setHours(0,0,0,0)/864e5)%7];
function gmStats(){const b=GM.best,k=Object.keys(b);return{done:GM.done||0,lv:new Set(k.filter(x=>x.startsWith('jig')).map(x=>x.split('|')[1]).filter(l=>l<4)).size,perfect:k.some(x=>!x.startsWith('jig')&&b[x].s2>=10),expert:k.some(x=>x.startsWith('jig')&&x.endsWith('|3')),streak:Math.max(GM.top||0,GM.streak||0)}}
function pzBadges(){let s={done:0,lv:0,perfect:false,expert:false,streak:0};try{s=gmStats()}catch(e){}
  return[['pz1','Puzzle piece','Solve your first map puzzle',s.done,1,'PZ'],['pz10','Puzzle fan','Finish 10 map puzzles',s.done,10,'P10'],['pzc','Cartographer','Solve a jigsaw at all 4 levels',s.lv,4,'4L'],['pzs','Sharp eye','Score 10 out of 10 in a name or find round',s.perfect?1:0,1,'10'],['pzd','Daily habit','Finish the daily puzzle 3 days in a row',s.streak,3,'D3'],['pzx','Expert mapper','Finish an Expert jigsaw',s.expert?1:0,1,'EX'],['pzg','Pin pointer','Score 800 or more in Where is it?',Math.min(800,(GM.geo&&GM.geo.where&&GM.geo.where.best)||0),800,'800']]}
const gmBadgeSet=()=>{try{return new Set(badges().filter(b=>b.ok).map(b=>b.id))}catch(e){return null}};
function gmBadgeToast(b0){if(!b0)return;try{const n=badges().filter(b=>b.ok&&!b0.has(b.id));if(n.length)setTimeout(()=>badgeParty(n),1500)}catch(e){}}
function gmResult(stars,title,rows,note,share){
  gmLast=`Explored Karnataka map puzzle\n${share} ${'★'.repeat(stars)}${'☆'.repeat(3-stars)}\nhttps://usaditya98.github.io/explored-karnataka/`;
  const c=(G||Q).cfg,conf=stars>=2?Array.from({length:36},(_,i)=>`<i class="cf" style="left:${(i*2.8+Math.random()*2.5).toFixed(1)}%;background:hsl(${(i*53)%360} 80% 60%);animation-delay:${(Math.random()*.9).toFixed(2)}s"></i>`).join(''):'';
  $('gmR').hidden=false;
  $('gmR').innerHTML=conf+`<div class="gmcard"><div class="gmstars" aria-label="${stars} of 3 stars">${[0,1,2].map(i=>`<span class="${i<stars?'on':'off'}" style="--i:${i}">★</span>`).join('')}</div><h2>${esc(title)}</h2><p class="muted">${esc((G||Q).r.title)}</p>
    <div class="gmrows">${rows.map(([a,b])=>`<div><b>${esc(b)}</b><small>${a}</small></div>`).join('')}</div><p>${esc(note)}</p>
    <div class="row"><button class="btn ghost" data-gr="menu">Close</button><button class="btn ghost" data-gr="share">Share</button></div>
    <div class="row" style="margin-top:8px">${c.lvl<5?'<button class="btn ghost" data-gr="next">Next level</button>':''}<button class="btn vi" data-gr="again">${c.daily?'Practise':'Play again'}</button></div></div>`;
  gmBuzz(stars>=2?[20,40,20,40,60]:20);
}
$('gmR').addEventListener('click',e=>{const b=e.target.closest('[data-gr]');if(!b)return;const c=(G||Q).cfg,a=b.dataset.gr,base={...c,daily:''};
  if(a==='menu'){gmClose();gmMenu();return}
  if(a==='share'){if(navigator.share)navigator.share({text:gmLast}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(gmLast).then(()=>toast('Copied. Paste it anywhere.'),()=>toast('Could not copy'));return}
  gmGo(a==='next'?{...base,lvl:c.lvl+1,d:'',t:'',h:''}:c.daily?{...base,d:'',t:'',h:''}:{...c})});
$('gmX').onclick=()=>{gmClose();gmMenu()};
addEventListener('resize',()=>{if(G&&!$('gm').hidden&&!G.over)gmLay()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('gm').hidden){if(!$('gmKeys').hidden){$('gmKeys').hidden=true;return}gmClose();gmMenu()}});

// ---------- passport: one stamp per district, in a book you can flip through ----------
const PPN=6;   // districts per page
const ppDist=id=>{const e=V[id];if(!e)return'';if(id[0]==='t')return byId[id]?.dt||'';if(id[0]==='w')return byId[byId[id]?.pt]?.dt||'';return byId[e.tk]?.dt||''};
function ppData(){const m={};for(const id in V){const d=ppDist(id);if(!d)continue;const e=V[id],r=m[d]??={n:0,t:e.t,first:id,ph:null};r.n++;if(e.t<r.t){r.t=e.t;r.first=id}if(e.ph&&(!r.ph||e.t<V[r.ph].t))r.ph=id}return m}
const ppDs=()=>D.slice().sort((a,b)=>a.n<b.n?-1:1);
const ppPages=()=>PP.mode==='t'?1+D.length:1+Math.ceil(D.length/PPN);
const ppDate=t=>new Date(t).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}).toUpperCase();
const ppSeed=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
const PPF="Outfit,Inter,'Segoe UI',system-ui,sans-serif";
const ppShapeC={};
function ppShape(rings,w,h){const k=rings.length+'|'+w+'|'+h+'|'+(rings[0]?.[0]?.[0]||0);if(ppShapeC[k])return ppShapeC[k];
  let a=1e9,b=1e9,c=-1e9,d=-1e9;const rs=rings.map(r=>{const st=Math.max(1,Math.ceil(r.length/90));const o=[];for(let i=0;i<r.length;i+=st){const p=P(r[i][0],r[i][1]);o.push(p);a=Math.min(a,p[0]);c=Math.max(c,p[0]);b=Math.min(b,p[1]);d=Math.max(d,p[1])}return o});
  const s=Math.min(w/(c-a||1),h/(d-b||1)),ox=(a+c)/2,oy=(b+d)/2;
  return ppShapeC[k]=rs.map(r=>'M'+r.map(([x,y])=>((x-ox)*s).toFixed(1)+' '+((y-oy)*s).toFixed(1)).join('L')+'Z').join('')}
function ppInks(){const t=KT.cur();try{const s=rewCur('stamp');if(s!=='theme'&&RW_INKS[s])return RW_INKS[s]}catch(e){}return[t.g1,t.act[0],t.mvs[0],t.cD[0],t.g2]}
function ppStamp(name,rings,info,cx,cy,rot,ink,id,sc=1){const nm2=name.toUpperCase(),L=nm2.length,fs=L<=9?15:L<=13?12.5:L<=16?10.5:8.8,paper='#f7f0dd';
  return`<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${sc})" filter="url(#ppr)" opacity=".93"><defs><path id="pt${id}" d="M-58 0A58 58 0 0 1 58 0"/><path id="pb${id}" d="M-63 0A63 63 0 0 0 63 0"/></defs>
    <circle r="78" fill="none" stroke="${ink}" stroke-width="4.5"/><circle r="70" fill="none" stroke="${ink}" stroke-width="1.6"/>
    <text font-family="${PPF}" font-size="11" font-weight="700" letter-spacing="2.4" fill="${ink}" text-anchor="middle"><textPath href="#pt${id}" startOffset="50%">EXPLORED KARNATAKA</textPath></text>
    <text font-family="${PPF}" font-size="11" font-weight="700" letter-spacing="2" fill="${ink}" text-anchor="middle" dy="8"><textPath href="#pb${id}" startOffset="50%">${ppDate(info.t)}</textPath></text>
    <path d="${rings?ppShape(rings,46,30):''}" transform="translate(0 -25)" fill="${ink}" fill-opacity=".85" stroke="${ink}" stroke-width=".8"/>
    <rect x="-71" y="-7" width="142" height="25" fill="${ink}"/><text y="10.5" font-family="${PPF}" font-size="${fs}" font-weight="800" letter-spacing=".6" fill="${paper}" text-anchor="middle">${esc(nm2)}</text>
    <text y="36" font-family="${PPF}" font-size="11" font-weight="700" letter-spacing="1.5" fill="${ink}" text-anchor="middle">${info.n} PLACE${info.n===1?'':'S'}</text></g>`}
function ppBg(TH,idx){let w='';const a=8+(idx%3)*2;for(let y=40;y<780;y+=26)w+='<path d="M0 '+y+' q37.5 '+(-a)+' 75 0'+' t75 0'.repeat(7)+'" fill="none" stroke="'+TH.g2+'" stroke-opacity=".13" stroke-width="1"/>';return w}
function ppTData(){const m={};for(const id in V){let t='';if(id[0]==='t')t=byId[id]?id:'';else if(id[0]==='w')t=byId[id]?.pt||'';else t=V[id].tk||'';if(!t||!byId[t])continue;const e=V[id],r=m[t]??={n:0,t:e.t,first:id};r.n++;if(e.t<r.t){r.t=e.t;r.first=id}}return m}
const ppTs=dn=>T.filter(t=>t.dt===dn).sort((a,b)=>a.n<b.n?-1:1);
function ppSvg(idx,imgs){
  const TH=KT.cur(),paper='#f7f0dd',inks=ppInks(),tmode=PP.mode==='t',fmode=PP.mode==='f',data=tmode?ppTData():ppData(),ds=ppDs(),tot=Object.keys(data).length,W=600,H=800;
  const head=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="${PPF}"><defs><filter id="ppr" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.8"/></filter>
    <linearGradient id="ppg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${TH.g1}"/><stop offset="1" stop-color="${TH.g2}"/></linearGradient></defs>`;
  if(idx===0){   // cover
    const ring=STATE[0],k=ppShape([ring],250,330);
    return head+`<rect width="${W}" height="${H}" fill="url(#ppg)"/><rect x="26" y="26" width="548" height="748" rx="18" fill="none" stroke="${TH.gl}" stroke-width="3" stroke-opacity=".85"/><rect x="38" y="38" width="524" height="724" rx="12" fill="none" stroke="${TH.gl}" stroke-width="1" stroke-opacity=".6"/>
      <text x="300" y="118" text-anchor="middle" font-size="22" font-weight="700" letter-spacing="9" fill="${TH.gl}">REPUBLIC OF EXPLORERS</text>
      <path d="${k}" transform="translate(300 360)" fill="${TH.gl}" fill-opacity=".16" stroke="${TH.gl}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="300" cy="418" r="9" fill="${TH.gl}"/>
      <text x="300" y="610" text-anchor="middle" font-size="58" font-weight="800" letter-spacing="10" fill="${TH.gl}">PASSPORT</text>
      <text x="300" y="652" text-anchor="middle" font-size="24" font-weight="700" letter-spacing="7" fill="#fff" fill-opacity=".92">EXPLORED KARNATAKA</text>
      <text x="300" y="716" text-anchor="middle" font-size="17" font-weight="600" letter-spacing="3" fill="${TH.gl}" fill-opacity=".9">${fmode?fdStats().ate+' OF '+fdStats().tot:tot+' OF '+(tmode?T.length:D.length)} ${fmode?'DISHES TASTED':tmode?'TALUK STAMPS':'DISTRICT STAMPS'}</text></svg>`}
  const frame=(l,r,sub)=>`<rect width="${W}" height="${H}" fill="${paper}"/>${ppBg(TH,idx)}<rect x="12" y="12" width="576" height="776" rx="10" fill="none" stroke="${TH.g1}" stroke-width="2" stroke-opacity=".55"/>
    <text x="30" y="52" font-size="13" font-weight="800" letter-spacing="5" fill="${TH.g1}">${l}</text><text x="570" y="52" text-anchor="end" font-size="13" font-weight="700" letter-spacing="3" fill="${TH.g1}" fill-opacity=".7">${r}</text>
    <path d="M30 66H570" stroke="${TH.g1}" stroke-width="1.5" stroke-opacity=".55"/><path d="M30 71H570" stroke="${TH.g1}" stroke-width=".7" stroke-opacity=".55"/>
    <text x="300" y="94" text-anchor="middle" font-size="12" font-weight="700" letter-spacing="3.5" fill="#8a7e5c">${esc(sub)}</text>`;
  const emptyCell=(x,y,w,h,name,rings,sc)=>`<g transform="translate(${x} ${y})"><rect x="4" y="4" width="${w-8}" height="${h-8}" rx="${14*sc}" fill="none" stroke="#cdbf9c" stroke-width="2" stroke-dasharray="7 6"/><path d="${ppShape(rings,92*sc,92*sc)}" transform="translate(${w/2} ${h/2-12*sc})" fill="none" stroke="#d6cba9" stroke-width="1.6" stroke-linejoin="round"/><text x="${w/2}" y="${h-34*sc}" text-anchor="middle" font-size="${Math.max(9,14*sc)}" font-weight="700" letter-spacing="1.4" fill="#a99d7c">${esc(name.toUpperCase())}</text><text x="${w/2}" y="${h-18*sc}" text-anchor="middle" font-size="${Math.max(6.5,10*sc)}" font-weight="600" letter-spacing="1.8" fill="#bfb393">NOT YET STAMPED</text></g>`;
  if(tmode){   // one page per district, showing all of its taluks
    const d=ds[idx-1],ts=ppTs(d.n),n=ts.length,cols=n<=6?2:n<=12?3:4,rows=Math.ceil(n/cols),cw=560/cols,ch=Math.min(662/rows,cw*1.05),got=ts.filter(t=>data[t.id]).length,sc=Math.min(cw,ch)/222*1.0;
    let body='';const top=112+(662-ch*rows)/2;
    ts.forEach((t,i)=>{const col=i%cols,row=Math.floor(i/cols),x=20+col*cw,y=top+row*ch,info=data[t.id],seed=ppSeed(t.id),rot=(seed%15)-7,ink=inks[seed%inks.length];
      if(!info){body+=emptyCell(x,y,cw,ch,t.n,t.r,Math.min(1,sc*1.15));return}
      body+=ppStamp(t.n,t.r,info,x+cw/2,y+ch/2,rot,ink,idx+'_'+i,Math.min(1.05,Math.min(cw,ch)/172))});
    return head+frame('KARNATAKA',idx+' / '+D.length,`${d.n.toUpperCase()} DISTRICT · ${got} OF ${n} TALUKS STAMPED`)+body+'</svg>'}
  const pg=idx-1,sl=ds.slice(pg*PPN,pg*PPN+PPN);let body='';
  sl.forEach((d,i)=>{const col=i%2,row=Math.floor(i/2),x=20+col*280,y=108+row*222,info=data[d.n],seed=ppSeed(d.n),rot=(seed%17)-8,ink=inks[seed%inks.length];
    if(fmode){body+=fdSlot(d,x,y,seed,ink,idx+'_'+i);return}
    if(!info){body+=emptyCell(x,y,270,215,d.n,d.r,1);return}
    const img=imgs&&imgs[info.ph];
    body+=`<g transform="translate(${x} ${y})">`+(img?`<g transform="translate(212 86) rotate(${rot>0?7:-6})"><rect x="-48" y="-62" width="96" height="124" fill="#fff" stroke="#e4dcc3"/><clipPath id="pc${idx}${i}"><rect x="-42" y="-56" width="84" height="84"/></clipPath><image href="${img}" x="-42" y="-56" width="84" height="84" preserveAspectRatio="xMidYMid slice" clip-path="url(#pc${idx}${i})"/><text y="48" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1" fill="#8a7e5c">${esc((V[info.first]?.n||byId[info.first]?.n||'').slice(0,16).toUpperCase())}</text><rect x="-20" y="-72" width="40" height="14" fill="${ink}" fill-opacity=".28"/></g>`:'')+
      ppStamp(d.n,d.r,info,img?102:135,106,rot,ink,idx+'_'+i)+fdPill(d.n,ink)+`</g>`});
  if(fmode&&pg===ppPages()-2){const i=sl.length;body+=fdSummary(20+(i%2)*280,108+Math.floor(i/2)*222,TH)}
  else if(pg===ppPages()-2){   // summary card in the first free slot of the last page
    const i=sl.length,col=i%2,row=Math.floor(i/2),x=20+col*280,y=108+row*222,ts=Object.values(data).map(v=>v.t),pc=TOTAL?Math.round(totals().a/TOTAL*1000)/10:0;
    body+=`<g transform="translate(${x} ${y})"><rect x="4" y="4" width="262" height="208" rx="16" fill="${TH.g1}"/><text x="135" y="46" text-anchor="middle" font-size="12" font-weight="700" letter-spacing="3" fill="${TH.gl}">YOUR JOURNEY</text>
      <text x="135" y="100" text-anchor="middle" font-size="46" font-weight="800" fill="#fff">${tot}<tspan font-size="22" fill-opacity=".7"> / ${D.length}</tspan></text><text x="135" y="124" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="2" fill="${TH.gl}">DISTRICT STAMPS</text>
      <text x="135" y="160" text-anchor="middle" font-size="12" font-weight="600" fill="#fff" fill-opacity=".9">${ts.length?'First: '+ppDate(Math.min(...ts)):'No stamps yet'}</text><text x="135" y="180" text-anchor="middle" font-size="12" font-weight="600" fill="#fff" fill-opacity=".9">${ts.length?'Latest: '+ppDate(Math.max(...ts)):'Visit a place to get one'}</text><text x="135" y="200" text-anchor="middle" font-size="11" fill="#fff" fill-opacity=".7">${pc}% of Karnataka, TN and Kerala explored</text></g>`}
  return head+frame(fmode?'TASTE OF KARNATAKA':'KARNATAKA',idx+' / '+(ppPages()-1),(sl[0]?sl[0].n.toUpperCase():'')+' TO '+(sl.length?sl[sl.length-1].n.toUpperCase():''))+body+'</svg>'}
const PPI={};
async function ppImgs(idx){const o={};if(idx<1||PP.mode!=='d')return o;const data=ppData(),sl=ppDs().slice((idx-1)*PPN,(idx-1)*PPN+PPN);
  await Promise.all(sl.map(async d=>{const i=data[d.n];if(!i||!i.ph)return;try{PPI[i.ph]??=await PH.get(i.ph)}catch(e){}if(PPI[i.ph])o[i.ph]=PPI[i.ph]}));return o}
let PP={i:0,busy:false,mode:'d'};
function ppSheet(svg){const d=document.createElement('div');d.className='ppsheet';d.innerHTML=svg;return d}
async function ppShow(i,dir){if(PP.busy)return;i=Math.max(0,Math.min(ppPages()-1,i));const bk=$('ppBook'),old=bk.querySelector('.ppsheet:not(.gone)');
  if(old&&i===PP.i&&dir!==0)return;
  PP.busy=true;const nw=ppSheet(ppSvg(i,await ppImgs(i)));const same=!old||dir===0;
  if(same){bk.innerHTML='';bk.appendChild(nw)}
  else if(dir>0){nw.style.zIndex=1;bk.appendChild(nw);old.style.zIndex=2;old.classList.add('gone');const a=old.animate([{transform:'rotateY(0)',filter:'brightness(1)'},{transform:'rotateY(-115deg)',filter:'brightness(.6)',opacity:.2}],{duration:620,easing:'cubic-bezier(.5,0,.3,1)',fill:'forwards'});a.onfinish=()=>old.remove()}
  else{nw.style.zIndex=3;bk.appendChild(nw);old.classList.add('gone');const a=nw.animate([{transform:'rotateY(-115deg)',filter:'brightness(.6)',opacity:.2},{transform:'rotateY(0)',filter:'brightness(1)',opacity:1}],{duration:620,easing:'cubic-bezier(.5,0,.3,1)'});a.onfinish=()=>{old.remove();nw.style.zIndex=''}}
  PP.i=i;$('ppPg').textContent=i===0?'Cover':PP.mode==='t'?ppDs()[i-1].n:'Page '+i+' of '+(ppPages()-1);$('ppJump').value=String(i);$('ppPrev').disabled=i===0;$('ppNext').disabled=i===ppPages()-1;
  $('ppDots').innerHTML=PP.mode==='t'?'':Array.from({length:ppPages()},(_,k)=>`<i class="${k===i?'on':''}"></i>`).join('');$('ppDots').hidden=PP.mode==='t';$('ppJump').hidden=PP.mode!=='t';setTimeout(()=>{PP.busy=false},dir&&!same?640:0)}
function ppModeSet(m){PP.mode=m;$('ppTaste').hidden=m!=='f';document.querySelectorAll('#ppMode button').forEach(b=>b.classList.toggle('on',b.dataset.m===m));
  const data=m==='t'?ppTData():null;$('ppJump').innerHTML='<option value="0">Cover</option>'+(m==='t'?ppDs().map((d,k)=>{const ts=ppTs(d.n),g=ts.filter(t=>data[t.id]).length;return'<option value="'+(k+1)+'">'+esc(d.n)+' ('+g+'/'+ts.length+')</option>'}).join(''):'')}
function ppOpen(i,m){if(!D.length){toast('The map is still loading');return}if($('pp').hidden)navOpen('pp',()=>ppClose(true));$('pp').hidden=false;document.body.classList.add('ppopen');ppModeSet(m||PP.mode);PP.i=-1;ppShow(i??0,0)}
$('ppTaste').onclick=()=>{ppClose();tab('foodV')};
$('ppMode').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b||b.dataset.m===PP.mode)return;ppModeSet(b.dataset.m);PP.i=-1;ppShow(0,0)});
$('ppJump').addEventListener('change',e=>{const k=+e.target.value;ppShow(k,k>PP.i?1:-1)});
function ppClose(fp){if(!$('pp').hidden)navClose('pp',fp===true);$('pp').hidden=true;document.body.classList.remove('ppopen')}
async function ppShare(){try{const svg=ppSvg(PP.i,await ppImgs(PP.i)),img=new Image();
  await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
  const c=document.createElement('canvas');c.width=1200;c.height=1600;c.getContext('2d').drawImage(img,0,0,1200,1600);
  const file=await new Promise(r=>c.toBlob(b=>r(b&&new File([b],'karnataka-passport-'+(PP.i||'cover')+'.png',{type:'image/png'})),'image/png'));
  if(file&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],text:'My Explored Karnataka passport'})}catch(e){if(e.name!=='AbortError')toast('Sharing failed')}}
  else{const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('Page saved as an image')}
 }catch(e){toast('Could not make the image')}}
$('ppOpen').onclick=()=>ppOpen(0);$('ppX').onclick=ppClose;$('ppPrev').onclick=()=>ppShow(PP.i-1,-1);$('ppNext').onclick=()=>ppShow(PP.i+1,1);$('ppShare').onclick=ppShare;
$('ppDots').addEventListener('click',e=>{const k=[...$('ppDots').children].indexOf(e.target.closest('i'));if(k>=0)ppShow(k,k>PP.i?1:-1)});
{let sx=0,sy=0;const bk=$('ppBook');bk.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});bk.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4)ppShow(PP.i+(dx<0?1:-1),dx<0?1:-1)},{passive:true});
  bk.addEventListener('click',e=>{if(e.target.closest('.ppsheet')&&!PP.busy){const r=bk.getBoundingClientRect(),x=e.clientX-r.left;if(x>r.width*.7)ppShow(PP.i+1,1);else if(x<r.width*.3)ppShow(PP.i-1,-1)}})}
addEventListener('keydown',e=>{if($('pp').hidden)return;if(e.key==='ArrowRight')ppShow(PP.i+1,1);else if(e.key==='ArrowLeft')ppShow(PP.i-1,-1);else if(e.key==='Escape')ppClose()});
function ppCardDraw(){const el=$('ppOpen');if(!el||!D.length)return;const n=Object.keys(ppData()).length,nt=Object.keys(ppTData()).length;$('ppCnt').textContent=n+' of '+D.length+' districts · '+nt+' of '+T.length+' taluks · '+fdStats().ate+' dishes';$('ppBar').style.width=(n/D.length*100)+'%'}
// a new district stamp lands with a thud when you visit a district for the first time
function ppNewStamp(id){if(!D.length)return;const dn=ppDist(id);if(!dn)return;
  const newD=Object.keys(V).filter(i=>ppDist(i)===dn).length===1;let tid=id[0]==='t'?id:id[0]==='w'?byId[id]?.pt:V[id]?.tk;
  const newT=!!tid&&byId[tid]&&Object.keys(V).filter(i=>(i[0]==='t'?i:i[0]==='w'?byId[i]?.pt:V[i]?.tk)===tid).length===1;
  if(!newD&&!newT)return;
  const seed=ppSeed(newD?dn:tid),ink=ppInks()[seed%5],nameT=newD?dn:byId[tid].n,rings=newD?D.find(d=>d.n===dn).r:byId[tid].r,info=newD?ppData()[dn]:ppTData()[tid],
    pg=newD?1+Math.floor(ppDs().findIndex(d=>d.n===dn)/PPN):1+ppDs().findIndex(d=>d.n===dn),mode=newD?'d':'t';
  const el=document.createElement('div');el.className='ppop';el.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-100 -100 200 200" aria-hidden="true"><defs><filter id="ppr" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.8"/></filter></defs><circle r="96" fill="#f7f0dd"/>${ppStamp(nameT,rings,info,0,0,(seed%17)-8,ink,'pop')}</svg><b>New ${newD?'district':'taluk'} stamp!</b><span>${esc(nameT)}${newD?' district':' taluk, '+esc(dn)} · tap to see your passport</span>`;
  document.body.appendChild(el);const done=()=>{el.classList.add('out');setTimeout(()=>el.remove(),350)};el.onclick=()=>{done();ppOpen(pg,mode)};setTimeout(done,3600);try{gmBuzz([30,60,20])}catch(e){}}
// ---------- home: progress ring, streak, today's challenge and the nearest place you have not been to ----------
const HOMEK='explored-ka-start';let START='home';try{START=localStorage.getItem(HOMEK)||'home'}catch(e){}
const HFLAME='<svg viewBox="0 0 24 24"><path d="M12 2c1 3.5 4.5 5.5 4.5 10a4.5 4.5 0 0 1-9 0c0-1.7.7-3 1.6-4C9.4 9.5 10 10.5 11 11c-.5-3 .2-6 1-9z"/></svg>';
function homeNearest(){const o=nearOrigin();let best=null,bk=1e9;for(const p of allPlaces()){const it=p.it;if(!it.ll||itemDone(it))continue;const k=dkm(o.ll,it.ll);if(k<bk){bk=k;best=p}}return best?{p:best,km:bk,from:o.name}:null}
function homeDraw(){const el=$('homeV');if(!el||!D.length||!T.length)return;
  const s=stats(),pc=TOTAL?s.a/TOTAL*100:0,pcs=pc>0&&pc<.1?pc.toFixed(3):pc<1?pc.toFixed(2):pc.toFixed(1),nd=s.dists.size,nt=s.tt.size,
    hr=new Date().getHours(),hi=hr<12?'Good morning':hr<17?'Good afternoon':'Good evening',
    td=gmDay(Date.now()),dd=GM.daily&&GM.daily.d===td?GM.daily:null,lv=gmDailyLvl(),
    st=GM.lastDay===td||GM.lastDay===gmDay(Date.now()-864e5)?GM.streak||0:0,wk=gmWk(),near=homeNearest(),B=badges(),bo=B.filter(b=>b.ok).length,min=layNow()==='min';
  if(min)HNX=null;
  const C1=2*Math.PI*60,C2=2*Math.PI*44,f1=Math.min(1,nd/31),f2=Math.min(1,nt/Math.max(1,T.length));
  el.querySelector('.pad').innerHTML=`<p class="hhi">${hi}${pfFirst()?', '+esc(pfFirst()):''}</p><h2 class="hh">Where to next?</h2>
  <div class="hw hhero"><div class="hscene">${kiSvg(KT.id(),kiHero())}</div><div class="hring"${min?' data-h="map" role="button" tabindex="0" aria-label="Open the map"':''}><svg viewBox="0 0 140 140" role="img" aria-label="${nd} of ${D.length} districts and ${nt} of ${T.length} taluks explored"><circle cx="70" cy="70" r="60" class="tr"/><circle cx="70" cy="70" r="60" class="a1" style="stroke-dasharray:${C1};stroke-dashoffset:${C1}" data-t="${C1*(1-f1)}"/><circle cx="70" cy="70" r="44" class="tr"/><circle cx="70" cy="70" r="44" class="a2" style="stroke-dasharray:${C2};stroke-dashoffset:${C2}" data-t="${C2*(1-f2)}"/></svg><div class="hpc"><b>${pcs}%</b><small>explored</small></div></div>
    <div class="hleg"><div><i style="background:var(--gl)"></i><b>${nd}<small> / ${D.length}</small></b><span>districts</span></div><div><i style="background:#fff"></i><b>${nt}<small> / ${T.length}</small></b><span>taluks</span></div>
    <button class="hstreak ${st?'on':''}" data-h="daily">${HFLAME}<span>${st?st+'-day streak':'Start a streak'}</span></button></div>${lvStrip()}</div>
  ${min?`<button class="btn vi hmark" data-h="mark">${Object.keys(V).length?'Mark a visit':'Mark your first place'}</button>`:homeNextCard(st,dd,wk)+gsCard()}
  ${instCard()}
  ${min?'':`<div class="hw hslim"><div class="hrow"><span class="hic">${ICONS_G||''}</span><div class="hm"><b>Today's challenge${dd?'':'<i class="rdt" aria-label="Not played today"></i>'}</b><small>${GLV[lv][0]}: put together ${GLV[lv][1]}</small></div>${dd?`<span class="gmdone">${'★'.repeat(dd.s)} ${gmFmt(dd.t)}</span>`:'<button class="btn vi sm" data-h="daily">Play</button>'}</div></div>`}
  <div class="hw"><div class="hlab">Nearest place you have not been to</div>${near?`<div class="hrow"><div class="hm"><b>${esc(exName(near.p.it))}</b><small>${esc(placeWhere(near.p.it))} · ${near.km<10?near.km.toFixed(1):Math.round(near.km)} km from ${esc(near.from)}</small></div><button class="btn vi sm" data-h="place">See place</button></div><div class="hlinks"><button data-h="near">More near me</button></div>`:'<p class="muted">You have been to every place on the list. Wow.</p>'}</div>
  <div class="htiles"><button class="hw tile wide" data-h="kxp"><b class="kxs">Trip planner</b><span>Pick places, get a route split into days with honest estimates</span></button><button class="hw tile wide" data-h="kxo"><b class="kxs">No signal or weak GPS</b><span>Check what is saved offline, and set your position by hand</span></button><button class="hw tile wide" data-h="kxw"><b class="kxs">Trip wallet</b><span>Bookings, permits, host numbers and an emergency card, all usable with no signal</span></button><button class="hw tile wide" data-h="kxr"><b class="kxs">Hiker's trail kit</b><span>Turn-back timer, a way back along your path, checklist and offline tips</span></button><button class="hw tile wide" data-h="kxh"><b class="kxs">Where am I</b><span>Your spot in words, and a rescue message that works with no signal</span></button><button class="hw tile" data-h="pp"><b>${Object.keys(ppData()).length}<small> / ${D.length}</small></b><span>Passport stamps</span></button><button class="hw tile" data-h="badges"><b>${bo}<small> / ${B.length}</small></b><span>Badges</span></button><button class="hw tile" data-h="week"><b>${wk.plays?wk.best:'New'}<small>${wk.plays?' / 1000':''}</small></b><span>Weekly challenge</span></button><button class="hw tile" data-h="food"><b>${fdStats().ate}<small> / ${fdStats().tot||110}</small></b><span>Taste of the South</span></button><button class="hw tile" data-h="fog"><b>${FOGPCT<10?FOGPCT.toFixed(1):Math.round(FOGPCT)}<small>%</small></b><span>Fog of war cleared</span></button><button class="hw tile" data-h="kxt"><b class="kxs">${kxTop()}</b><span>Your explorer type</span></button><button class="hw tile" data-h="kxc"><b class="kxs">Compass &amp; hills</b><span>Next place, and hills near you</span></button><button class="hw tile" data-h="kxm"><b class="kxs">Map match</b><span>Compare with a friend</span></button><button class="hw tile" data-h="kxd"><b class="kxs">Dialects</b><span>Hear how regions speak</span></button><button class="hw tile wide" data-h="rewards"><b class="kxs">Rewards</b><span>Themes, stamp inks, card frames and fog looks you unlock as you level up</span></button><button class="hw tile wide" data-h="settings"><b class="kxs">Settings</b><span>Theme, layout, backups, place names and help</span></button><button class="hw tile wide" data-h="tutorials"><b class="kxs">Tutorials</b><span>Step-by-step walkthroughs of every feature</span></button><button class="hw tile wide" data-h="guide"><b class="kxs">User guide</b><span>How to use every feature, with screenshots</span></button><button class="hw tile" data-h="map"><b>Map</b><span>Open the map</span></button></div>`;
  HOME_NEAR=near;if(min){const pad=el.querySelector('.pad'),ring=pad.querySelector('.hhero'),mk=pad.querySelector('.hmark'),
    line=(h,t,d)=>`<button class="hw hline" data-h="${h}"><span><b>${t}</b><small>${d}</small></span><em aria-hidden="true">›</em></button>`,inst=instCard();
    g=nextGoal(s.tt,near),goal=g?`<button class="hw hgoal" data-h="goal" data-dn="${esc(g.d.n)}"><small>NEXT GOAL</small><b>${g.have?'Finish':'Start'} ${esc(g.d.n)}</b><i class="hgb" aria-hidden="true"><u style="width:${Math.max(4,g.have/g.n*100)}%"></u></i><span>${g.have?g.have+' of '+g.n+' taluks · '+(g.n-g.have)+' to go':g.n+' taluks to explore'}</span></button>`:'';
    pad.textContent='';pad.append(ring);pad.insertAdjacentHTML('beforeend',goal);pad.append(mk);
    pad.insertAdjacentHTML('beforeend',Object.keys(V).length?`<button class="hw hline" data-share><span><b>Share my map</b><small>Send a picture of your progress</small></span><em aria-hidden="true">›</em></button>`:`<button class="hall" data-h="been">Add places you have already been</button>`);
    pad.insertAdjacentHTML('beforeend',inst+(near?line('place',esc(exName(near.p.it)),(near.km<10?near.km.toFixed(1):Math.round(near.km))+' km · not visited yet'):'')+line('kxp','Trips','Plan, wallet, packing, route map')
      +`<button class="hall" data-h="all" aria-expanded="${HALL}">${HALL?'Show less':'All features'}</button>`+(HALL?homeMin(bo,B.length,wk):''))}
  requestAnimationFrame(()=>requestAnimationFrame(()=>el.querySelectorAll('circle[data-t]').forEach(c=>c.style.strokeDashoffset=c.dataset.t)))}
let HOME_NEAR=null,HALL=false;
// ---------- "Where have you been?": tick past visits in one go, so the map is not empty on day one ----------
const BEEN_TOP=['Hampi','Mysore Palace','Jog Falls','Gokarna','Badami caves','Gol Gumbaz','Nandi Hills','Mullayanagiri','Kudremukh','Abbey Falls','Murudeshwar','Dharmasthala','Belur','Halebidu','Shravanabelagola','Chamundeshwari','Bandipur','Nagarahole','Dandeli','Chitradurga Fort','Bidar Fort','Lalbagh','Bangalore Palace','Shivanasamudra','Somnathpur','Kabini Dam','Udupi','Sringeri','Aihole','Pattadakal'];
function beenPlaces(){const out=[],used=new Set();for(const w of BEEN_TOP){const k=w.toLowerCase(),p=UNIQ.find(p=>p.it.v&&p.it.t&&!used.has(p.it.v)&&p.it.n.toLowerCase().includes(k));if(p){used.add(p.it.v);out.push(p.it)}}return out}
function beenOpen(first){if(!D.length||!T.length){toast('The map is still loading');return}
  if(PROOF){toast('Turn off Require a photo in Settings to add past visits');return}
  const pl=beenPlaces(),chip=(k,v,label,done)=>`<label class="bnc"><input type="checkbox" data-${k}="${esc(v)}"${done?' checked disabled':''}><span>${esc(label)}</span></label>`;
  openS(`<h3>${first?'Welcome! ':''}Where have you been?</h3><p class="muted">Tick what you have visited and watch your map fill in.</p>
  <h4>Popular places</h4><div class="bnl">${pl.map((it,i)=>chip('p',i,it.n,itemDone(it))).join('')}</div>
  <h4>Taluks you have been to</h4><input class="f" id="bnQ" type="search" placeholder="Search district or taluk" aria-label="Search district or taluk" autocomplete="off">
  <div id="bnD">${D.map(d=>`<details class="bnd"><summary>${esc(d.n)}<em></em></summary><div class="bnl">${T.filter(t=>t.dt===d.n).map(t=>chip('t',t.id,t.n,!!V[t.id])).join('')}</div></details>`).join('')}</div>
  <div class="bnbar"><button class="btn vi" id="bnAdd" disabled>Tick a place to add it</button><button class="btn ghost" data-close>${first?'Skip':'Close'}</button>${first?'<button class="bntour" data-tu="welcome">Take the 1 minute tour instead</button>':''}</div>`);
  const sh=$('sheet'),picked=()=>[...sh.querySelectorAll('.bnc input:checked:not(:disabled)')];
  sh.querySelector('#bnD').parentElement.onchange=()=>{const n=picked().length;$('bnAdd').disabled=!n;$('bnAdd').textContent=n?'Add '+n+' to my map':'Tick a place to add it';
    sh.querySelectorAll('.bnd').forEach(d=>{const k=d.querySelectorAll('input:checked').length;d.querySelector('em').textContent=k?k+' ticked':''})};
  $('bnQ').oninput=()=>{const q=$('bnQ').value.trim().toLowerCase();sh.querySelectorAll('.bnd').forEach(d=>{const dn=d.querySelector('summary').textContent.toLowerCase().includes(q);let any=false;
    d.querySelectorAll('.bnc').forEach(c=>{const ok=!q||dn||c.textContent.toLowerCase().includes(q);c.hidden=!ok;any=any||ok});d.hidden=!any;d.open=!!q&&any})};
  $('bnAdd').onclick=async()=>{const sel=picked();if(!sel.length)return;$('bnAdd').disabled=true;$('bnAdd').textContent='Adding…';const t0=Date.now();
    for(const c of sel){if(c.dataset.t){if(!V[c.dataset.t])V[c.dataset.t]={t:t0,past:1};continue}
      const it=pl[+c.dataset.p];if(itemDone(it))continue;if(it.w){V[it.w]={t:t0,past:1};continue}
      try{await loadTile(it.t)}catch(e){}const u=byId[it.v];V[it.v]=u?{...entry(u,t0),past:1}:{t:t0,past:1,n:it.vn||it.n,tk:it.t,a:0}}
    save();paint();const s=stats(),pc=TOTAL?s.a/TOTAL*100:0;try{homeDraw()}catch(e){}
    openS(`<h3>Nice start!</h3><p class="bnbig">${pc<1?pc.toFixed(2):pc.toFixed(1)}%</p><p class="muted">of Karnataka, Tamil Nadu and Kerala explored · ${s.dists.size} of ${D.length} districts · ${s.tt.size} of ${T.length} taluks</p><div class="tools"><button class="btn vi" data-share>Share my map</button><button class="btn ghost" data-close>Done</button></div>`)}}
// a big moment when a district or a taluk is finished (not for bulk changes such as a restore)
var DONEWAS=null;
function partyCheck(){if(!D.length||!T.length)return;const vt={},done=new Map(),tt=stats().tt;
  for(const k in V)if(k[0]==='v')vt[V[k].tk]=(vt[V[k].tk]||0)+1;
  for(const d of D){const g=distProg(d,tt);if(g.n&&g.have===g.n)done.set('d '+d.n,{t:d.n+' complete!',d:'You have been to all '+g.n+' of its taluks',k:'District complete',g:'★'})}
  for(const t of T)if(t.nv&&(vt[t.id]||0)>=t.nv)done.set(t.id,{t:t.n+' complete!',d:'Every one of its '+t.nv+' villages',k:'Taluk complete',g:'✓'});
  const fresh=DONEWAS?[...done].filter(([k])=>!DONEWAS.has(k)).map(x=>x[1]):[];DONEWAS=new Set(done.keys());
  if(fresh.length&&fresh.length<3)setTimeout(()=>{fresh.forEach(b=>bpQ.push({b,i:0}));if(!bpOn)bpNext()},900)}
// taluks explored in one district, and the district that is closest to being finished (for a new user: the one around them)
function distProg(d,tt){const ts=T.filter(t=>t.dt===d.n);return{d,n:ts.length,have:ts.filter(t=>tt.has(t.id)).length}}
function nextGoal(tt,near){const all=D.map(d=>distProg(d,tt)),open=all.filter(g=>g.have<g.n),
  going=open.filter(g=>g.have).sort((a,b)=>b.have/b.n-a.have/a.n||(a.n-a.have)-(b.n-b.have))[0],
  here=near&&byId[near.p.it.t]?.dt;
  return going||open.find(g=>g.d.n===here)||open.find(g=>g.d.n==='Bengaluru Urban')||open[0]||null}
// screens that are not showing are drawn when the phone is idle, so starting up and marking stay quick
function soon(fn,id){if($(id)?.closest('.view.on')){fn();return}if(fn.queued)return;fn.queued=1;const run=()=>{fn.queued=0;fn()};window.requestIdleCallback?requestIdleCallback(run,{timeout:2000}):setTimeout(run,200)}
function instCard(){try{if(!matchMedia('(max-width:959px)').matches||isInstalled()||$('instBtn').hidden||localStorage.getItem('explored-ka-inst-hide'))return'';
  return`<div class="hw hslim" id="hInst"><div class="hrow"><span class="hic"><svg viewBox="0 0 24 24"><path d="M12 3v11m0 0-4-4m4 4 4-4M5 17v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><div class="hm"><b>Install the app</b><small>Its own icon, full screen, works offline</small></div><button class="btn vi sm" data-h="inst">Install</button><button class="hgsx" data-h="insthide" aria-label="Dismiss">✕</button></div></div>`}catch(e){return''}}
// getting started: four first steps for a new user, with the points each is worth; hides itself when done or when dismissed
var GSK='explored-ka-gs-hide';
function gsSteps(){const P=ptsCalc(true),r=P.rows;let tu=0;try{tu=(JSON.parse(localStorage.getItem('explored-ka-tutorials'))||[]).length}catch(e){}
  return[['map','Mark your first place as visited','Open the map and tap a village · +10 pts',Object.keys(V).length>0],
    ['visited','Add a note or a photo to a visit','In Visited, open a place · +3 or +5 pts',r[4][1]+r[5][1]>0],
    ['daily','Play today\'s challenge','A quick puzzle · +5 pts',((GM&&GM.done)||0)>0],
    ['tutorials','Try a tutorial','A one minute walkthrough · +20 pts',tu>0]]}
var HNX=null;
// a single nudge: new rewards to claim, a streak that is about to lapse, a starter tutorial, or this week's challenge
function homeNextCard(st,dd,wk){let c=null;const un=rwUncl().length;
  if(un)c={t:'Claim '+un+' new reward'+(un>1?'s':''),s:'You unlocked them by levelling up',b:'Claim',go:()=>rewOpen('road')};
  else if(st>0&&!dd)c={t:'Keep your '+st+'-day streak',s:'Play today\'s challenge before midnight',b:'Play',go:()=>{const td=gmDay(Date.now());gmGo({mode:'jig',lvl:gmDailyLvl(),d:'',t:'',h:'',dif:1,daily:td})}};
  else if(!gsCardOn()&&tuLeft()&&tuNext())c={t:'Try a tutorial: '+tuNext().t,s:'A one minute walkthrough',b:'Start',go:()=>tuStart(tuNext().id)};
  else if(wk&&!wk.plays)c={t:'This week\'s map challenge',s:'The same ten places for everyone',b:'Play',go:()=>gmGo({mode:'where',lvl:5,d:'',t:'',h:'',dif:1,week:gmWeekId()})};
  HNX=c;if(!c)return'';
  return'<div class="hw hnext"><div class="hm"><small class="hnl">NEXT FOR YOU</small><b>'+esc(c.t)+'</b><small>'+esc(c.s)+'</small></div><button class="btn vi sm" data-h="next">'+esc(c.b)+'</button></div>'}
const gsCardOn=()=>{try{return!localStorage.getItem(GSK)&&gsSteps().filter(s=>s[3]).length<gsSteps().length}catch(e){return false}};
function gsCard(){try{if(localStorage.getItem(GSK))return'';const S=gsSteps(),n=S.filter(s=>s[3]).length;if(n>=S.length)return'';
  return`<div class="hw hgs"><div class="hgsh"><b>Getting started</b><span>${n} of ${S.length}</span><button class="hgsx" data-h="gshide" aria-label="Hide getting started">Hide</button></div><div class="pb"><i style="width:${n/S.length*100}%"></i></div>${S.map(s=>`<button class="hgsr${s[3]?' ok':''}" data-h="gs-${s[0]}"><i class="hgsc" aria-hidden="true">${s[3]?'✓':''}</i><span><b>${s[1]}</b><small>${s[2]}</small></span><em aria-hidden="true">›</em></button>`).join('')}</div>`}catch(e){return''}}
const ICONS_G='<svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg>';
$('badgeV').addEventListener('click',e=>{const b=e.target.closest('[data-gl]');if(!b)return;if(b.dataset.gl==='game'){exShow('game');tab('exV');$('exV').scrollTop=0}else rewOpen()});
$('homeV').addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(!b)return;const a=b.dataset.h;
  if(a==='next'){if(HNX)HNX.go();return}
  if(a==='all'){HALL=!HALL;homeDraw();return}
  if(a==='been'){beenOpen();return}
  if(a==='goal'){const d=D.find(x=>x.n===b.dataset.dn);if(d){tab('mapV');fitB(d.b,1.15);toast('Zoom in to a village and double-tap it')}return}
  if(a==='mark'){tab('mapV');toast(ST.dbl?'Zoom in to your village or ward, then double-tap it':'Zoom in to your village or ward, tap it, then mark it visited');return}
  if(a==='settings'){$('setBtn').click();return}
  if(a==='inst'){$('instBtn').click();return}
  if(a==='insthide'){try{localStorage.setItem('explored-ka-inst-hide','1')}catch(x){}homeDraw();return}
  if(a==='daily'){const td=gmDay(Date.now()),dd=GM.daily&&GM.daily.d===td;if(dd){toast('Today\'s challenge is done. Come back tomorrow to keep your streak.');return}gmGo({mode:'jig',lvl:gmDailyLvl(),d:'',t:'',h:'',dif:1,daily:td})}
  else if(a==='gshide'){try{localStorage.setItem(GSK,'1')}catch(x){}homeDraw();toast('Hidden. Tutorials are still under Home.')}
  else if(a==='gs-map')tab('mapV');else if(a==='gs-visited')tab('listV');else if(a==='gs-tutorials')tuList();
  else if(a==='gs-daily'){const td=gmDay(Date.now());if(GM.daily&&GM.daily.d===td){toast('Today\'s challenge is done.');return}gmGo({mode:'jig',lvl:gmDailyLvl(),d:'',t:'',h:'',dif:1,daily:td})}
  else if(a==='place'&&HOME_NEAR)goPlace(HOME_NEAR.p.it);
  else if(a==='near'){tab('exV');exShow('near')}
  else if(a==='pp')ppOpen(0);
  else if(a==='badges')tab('badgeV');
  else if(a==='week')gmGo({mode:'where',lvl:5,d:'',t:'',h:'',dif:1,week:gmWeekId()});
  else if(a==='fog'){tab('mapV');setFilter('FG')}
  else if(a==='food')tab('foodV');
  else if(a==='tutorials')tuList();else if(a==='guide'){gdOpen()}else if(a==='kxk')kxOpen('pk');else if(a==='kxn')kxOpen('pm');else if(a==='kxw')kxOpen('wl');else if(a==='kxo')kxOpen('of');else if(a==='kxp')kxOpen('tp');else if(a==='kxr')kxOpen('tr');else if(a==='kxh')kxOpen('he');else if(a==='kxt')kxOpen('ty');else if(a==='kxc')kxOpen('co');else if(a==='kxm')kxOpen('ma');else if(a==='kxd')kxOpen('di');
  else if(a==='map')tab('mapV')});
$('homeV').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.hring[data-h]')){e.preventDefault();e.target.click()}});
$('appT').style.cursor='pointer';$('appT').setAttribute('role','button');$('appT').onclick=()=>tab('homeV');
$('stStart').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;START=b.dataset.v;try{localStorage.setItem(HOMEK,START)}catch(err){svFail()}stStartDraw()});
$('stMode').addEventListener('click',e=>{const b=e.target.closest('[data-md]');if(!b)return;KT.setMode(b.dataset.md);stModeDraw();try{thDraw();homeDraw()}catch(e){}toast(b.dataset.md==='auto'?'Following your phone':b.textContent+' mode')});
const layNow=()=>document.documentElement.dataset.layout==='full'?'full':'min';
function stLayDraw(){document.querySelectorAll('#stLay button').forEach(b=>{const on=b.dataset.ly===layNow();b.classList.toggle('on',on);b.setAttribute('aria-checked',on)})}
$('stLay').addEventListener('click',e=>{const b=e.target.closest('[data-ly]');if(!b)return;document.documentElement.dataset.layout=b.dataset.ly;try{localStorage.setItem('ka-layout',b.dataset.ly)}catch(x){}stLayDraw();try{homeDraw()}catch(x){}toast(b.dataset.ly==='min'?'Minimal layout':'Full layout')});
function stModeDraw(){document.querySelectorAll('#stMode button').forEach(b=>{const on=b.dataset.md===KT.mode();b.classList.toggle('on',on);b.setAttribute('aria-checked',on)})}
function stStartDraw(){document.querySelectorAll('#stStart button').forEach(b=>b.classList.toggle('on',b.dataset.v===START))}

// ---------- Taste of the South: signature dishes by district (food.json), ticked off one by one ----------
const FDK='explored-ka-food';let FD={};try{FD=JSON.parse(localStorage.getItem(FDK))||{}}catch(e){}
const fdSave=()=>{try{localStorage.setItem(FDK,JSON.stringify(FD))}catch(e){}lvSoon()};
let FOODD=null;const fdLoad=()=>FOODD?Promise.resolve(FOODD):getJSON('food.json').then(x=>{FOODD=x;return x});
const fdId=(d,i)=>d+'|'+i.n,FDC={sweet:'Sweet',snack:'Snack',dish:'Dish',drink:'Drink'};let FDF='';
const fdName=i=>LANG==='kn'&&i.k?i.k:i.n;
function fdStats(){let tot=0,ate=0,full=0;if(FOODD)for(const d in FOODD){let a=0;FOODD[d].forEach(i=>{tot++;if(FD[fdId(d,i)]){ate++;a++}});if(a===FOODD[d].length)full++}return{tot,ate:FOODD?ate:Object.keys(FD).length,full}}
const fdGot=dn=>{const it=(FOODD&&FOODD[dn])||[];return{n:it.length,got:it.filter(i=>FD[fdId(dn,i)]).length,it}};
function fdBadges(){const a=Object.values(FD);let full=0;if(FOODD)for(const d in FOODD)if(FOODD[d].every(i=>FD[d+'|'+i.n]))full++;
  const sw=a.filter(x=>x.c==='sweet').length,dr=a.filter(x=>x.c==='drink').length;
  return[['fd1','First bite','Tick off your first dish in Taste of the South',a.length,1,'TK'],['fd10','Foodie','Taste 10 local dishes',a.length,10,'F10'],['fd30','Gourmand','Taste 30 local dishes',a.length,30,'F30'],['fdf','Full plate','Taste every dish of one district',full,1,'FP'],['fds','Sweet tooth','Taste 5 sweets',sw,5,'SW'],['fdd','Thirst quencher','Taste 3 drinks',dr,3,'DR']]}
function fdDraw(){const el=$('foodV');if(!el)return;
  if(!FOODD){el.querySelector('.pad').innerHTML='<p class="muted">Loading dishes…</p>';fdLoad().then(fdDraw).catch(()=>{el.querySelector('.pad').innerHTML='<p class="muted">Could not load the dishes. Check your connection.</p>'});return}
  const s=fdStats(),vis=new Set(Object.keys(ppData())),ds=Object.keys(FOODD).sort((a,b)=>(vis.has(b)-vis.has(a))||(a<b?-1:1));
  const chips=[['','All'],['sweet','Sweets'],['snack','Snacks'],['dish','Dishes'],['drink','Drinks']].map(([k,n])=>`<button data-fc="${k}" class="${FDF===k?'on':''}">${n}</button>`).join('');
  const blocks=ds.map(d=>{const it=FOODD[d].filter(i=>!FDF||i.c===FDF);if(!it.length)return'';const g=fdGot(d);
    return`<div class="fdd"><h3>${esc(nm(D.find(x=>x.n===d))||d)}${vis.has(d)?'<em>visited</em>':''}<span>${g.got} / ${g.n}</span></h3>`+it.map(i=>{const e=FD[fdId(d,i)];return`<label class="fdi${e?' on':''}"><input type="checkbox" data-fd="${esc(fdId(d,i))}" ${e?'checked':''}><span class="fdm"><b>${esc(fdName(i))}</b><small>${esc(i.t)}</small>${e?`<em>Tasted ${new Date(e.t).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'})}</em>`:''}</span><span class="fdc">${FDC[i.c]}</span><i class="fdk"></i></label>`}).join('')+'</div>'}).join('');
  el.querySelector('.pad').innerHTML=`<button class="fdback" data-f="back">‹ Home</button><h2 class="fdh">Taste of the South</h2><p class="muted" style="margin:0 0 10px">The signature dishes and drinks of every district. Tick each one when you have tried it, and collect stamps in your passport.</p>
    <div class="hw hhero fdhero"><div class="hm"><b>${s.ate}<small> / ${s.tot} tasted</small></b><span>${s.full} of ${FOODD?Object.keys(FOODD).length:57} districts completed</span></div><button class="hstreak on" data-f="pp">${HFLAME}<span>Food passport</span></button></div>
    <div class="filt fdf">${chips}</div>${blocks}`}
$('foodV').addEventListener('click',e=>{const f=e.target.closest('[data-f]'),c=e.target.closest('[data-fc]');
  if(c){FDF=c.dataset.fc;fdDraw();return}
  if(f){if(f.dataset.f==='back')tab('homeV');else if(f.dataset.f==='pp'){ppOpen(0,'f')}}});
$('foodV').addEventListener('change',e=>{const cb=e.target.closest('[data-fd]');if(!cb)return;const id=cb.dataset.fd,[d,n]=id.split('|'),it=(FOODD[d]||[]).find(i=>i.n===n);if(!it)return;
  const before=earned(),wasFull=fdGot(d).got===fdGot(d).n&&fdGot(d).n>0;
  if(cb.checked){FD[id]={t:Date.now(),c:it.c};toast('Tasted '+it.n+'!');try{gmBuzz(14)}catch(x){}}else delete FD[id];
  fdSave();const g=fdGot(d),nb=badges().filter(b=>b.ok&&!before.has(b.id));
  fdDraw();if(cb.checked&&g.got===g.n&&!wasFull)setTimeout(()=>fdFullPop(d,g.n),500);
  if(nb.length)setTimeout(()=>badgeParty(nb),cb.checked&&g.got===g.n?3900:700)});
function fdFullPop(dn,n){const el=document.createElement('div');el.className='ppop';
  el.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-100 -100 200 200" aria-hidden="true"><circle r="96" fill="#f7f0dd"/><circle r="84" fill="${KT.cur().g1}"/><circle r="76" fill="none" stroke="${KT.cur().gl}" stroke-width="2.5"/><path d="M-22 -34v22a10 10 0 0 0 20 0v-22M-12 -34v60M22 -34c-9 6-12 20-6 32l6 8v50M-45 -2h0" fill="none" stroke="${KT.cur().gl}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" transform="translate(6 -4)"/><text y="62" text-anchor="middle" font-size="14" font-weight="800" letter-spacing="2" fill="#fff" font-family="${PPF}">${esc(dn.toUpperCase().slice(0,16))}</text></svg><b>Taste stamp earned!</b><span>All ${n} dishes of ${esc(dn)} tried · tap to see your food passport</span>`;
  document.body.appendChild(el);const done=()=>{el.classList.add('out');setTimeout(()=>el.remove(),350)};el.onclick=()=>{done();ppOpen(1+Math.floor(ppDs().findIndex(d=>d.n===dn)/PPN),'f')};setTimeout(done,3800)}
// passport pages
const fdWrap=n=>{const w=n.split(/\s+/),L=[];let c='';for(const x of w){if((c+' '+x).trim().length>9&&c){L.push(c);c=x}else c=(c+' '+x).trim()}if(c)L.push(c);return L.slice(0,3)};
function fdSlot(d,x,y,seed,ink,id){const g=fdGot(d.n),n=g.n,r=n>=4?27:32,gap=n>=4?8:12,full=n>0&&g.got===n,PPI_=ppInks();
  let s=`<g transform="translate(${x} ${y})"><rect x="4" y="4" width="262" height="208" rx="16" fill="none" stroke="${g.got?ink:'#cdbf9c'}" stroke-width="2"${full?'':' stroke-dasharray="7 6"'}/>
    <text x="135" y="36" text-anchor="middle" font-size="14" font-weight="800" letter-spacing="1.6" fill="${g.got?ink:'#a99d7c'}">${esc(d.n.toUpperCase())}</text>`;
  g.it.forEach((i,j)=>{const cx=135+(j-(n-1)/2)*(2*r+gap),cy=104,got=FD[fdId(d.n,i)],k=PPI_[(seed+j)%PPI_.length],rot=((seed+j*7)%13)-6;
    if(got){const L=fdWrap(i.n),fs=L.some(l=>l.length>8)?8:9;
      s+=`<g transform="translate(${cx} ${cy}) rotate(${rot})" filter="url(#ppr)" opacity=".93"><circle r="${r}" fill="none" stroke="${k}" stroke-width="3"/><circle r="${r-5}" fill="none" stroke="${k}" stroke-width="1"/>${L.map((l,m)=>`<text y="${(m-(L.length-1)/2)*(fs+2)+fs/3}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="${k}">${esc(l.toUpperCase())}</text>`).join('')}</g>
        <text x="${cx}" y="${cy+r+14}" text-anchor="middle" font-size="7.5" font-weight="700" letter-spacing=".8" fill="#8a7e5c">${new Date(got.t).toLocaleDateString('en-GB',{day:'2-digit',month:'short'}).toUpperCase()}</text>`}
    else s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#cdbf9c" stroke-width="2" stroke-dasharray="5 4"/><text x="${cx}" y="${cy+6}" text-anchor="middle" font-size="20" font-weight="700" fill="#cdbf9c">?</text>`});
  s+=`<text x="135" y="194" text-anchor="middle" font-size="10.5" font-weight="700" letter-spacing="2" fill="${full?ink:'#a99d7c'}">${full?'ALL '+n+' TASTED':g.got+' OF '+n+' TASTED'}</text>`;
  if(full)s+=`<circle cx="244" cy="30" r="14" fill="${KT.cur().gl}" stroke="${ink}" stroke-width="2"/><path d="M237 30l5 5 9-10" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  return s+'</g>'}
function fdPill(dn,ink){const g=fdGot(dn);if(!g.got)return'';return`<g transform="translate(168 188)"><rect width="92" height="20" rx="10" fill="${ink}" fill-opacity=".14" stroke="${ink}" stroke-opacity=".5"/><text x="46" y="14" text-anchor="middle" font-size="10" font-weight="800" letter-spacing="1.4" fill="${ink}">TASTE ${g.got}/${g.n}</text></g>`}
function fdSummary(x,y,TH){const s=fdStats();return`<g transform="translate(${x} ${y})"><rect x="4" y="4" width="262" height="208" rx="16" fill="${TH.g1}"/><text x="135" y="46" text-anchor="middle" font-size="12" font-weight="700" letter-spacing="3" fill="${TH.gl}">YOUR TASTE</text>
  <text x="135" y="100" text-anchor="middle" font-size="46" font-weight="800" fill="#fff">${s.ate}<tspan font-size="22" fill-opacity=".7"> / ${s.tot}</tspan></text><text x="135" y="124" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="2" fill="${TH.gl}">DISHES TASTED</text>
  <text x="135" y="168" text-anchor="middle" font-size="12" font-weight="600" fill="#fff" fill-opacity=".9">${s.full} of ${FOODD?Object.keys(FOODD).length:57} districts completed</text><text x="135" y="190" text-anchor="middle" font-size="11" fill="#fff" fill-opacity=".7">Tick dishes in Taste of the South</text></g>`}
fdLoad().then(()=>{try{if(D.length)paint()}catch(e){}}).catch(()=>{});

// ---------- explorer tools: type card, live compass, map match and dialect atlas ----------
const KXS={tab:'ty',inc:null,rg:'south'};
const KXT={ty:'Explorer type',co:'Live compass',hi:'Hills',ma:'Map match',di:'Dialect atlas',he:'Where am I',tr:'Trail kit',pk:'Packing list',tp:'Trip planner',of:'Offline check',pm:'Print',wl:'Trip wallet'};
const KXG=[   // [id, name, blurb, collections it counts]
  ['coast','Coast Hugger','Salt air, sand and sunsets. You follow the Arabian Sea.',['coast','islands']],
  ['ghat','Ghat Wanderer','Mist, waterfalls and winding hill roads are your idea of a good day.',['falls','hills','peaks','caves','adventure']],
  ['heri','Heritage Hunter','Forts, ruins and stone carvings. You read the walls.',['heritage','museums']],
  ['pilg','Plains Pilgrim','You walk the old temple roads across the plains.',['temples']],
  ['wild','Wild Tracker','Forests, birds and the odd tiger story.',['wild']],
  ['wate','Water Chaser','Lakes, dams and rivers keep pulling you in.',['lakes','dams','rivers']],
  ['city','City Slicker','Gardens, museums and city lights.',['city','gardens']]];
// ----- the user guide opens inside the app (works offline: the service worker keeps a copy) -----
function gdOpen(){const f=$('gdF');if(!f.getAttribute('src'))f.src='docs/index.html?embed=1';if($('gd').hidden)navOpen('gd',()=>gdClose(true));$('gd').hidden=false}
function gdClose(fp){if(!$('gd').hidden)navClose('gd',fp===true);$('gd').hidden=true}
$('gdX').onclick=()=>gdClose();$('bkDriveOpen').addEventListener('click',e=>{if(!navigator.onLine){e.preventDefault();toast('You are offline. Google Drive needs internet.')}});$('gdOpenS').onclick=gdOpen;
function kxOpen(t){if(!D.length){toast('The map is still loading');return}t=t||'he';if(needPro(toolFree(t),KXT[t]))return;if($('kx').hidden)navOpen('kx',()=>kxClose(true));$('kx').hidden=false;kxTab(t)}
const kxTop=()=>{try{const t=kxType().top;return t?esc(t.g[1]):'Not yet typed'}catch(e){return'Explorer type'}};
function kxClose(fp){if(!$('kx').hidden)navClose('kx',fp===true);$('kx').hidden=true;kxCmpStop();khStop();trWatchStop();trChip();try{speechSynthesis.cancel()}catch(e){}}
const KXGR={plan:['tp','wl','pk','pm'],trail:['he','tr','of','co','hi'],disc:['ty','ma','di']};
function kxGroup(t){const g=Object.keys(KXGR).find(k=>KXGR[k].includes(t))||'plan';(KXS.lg??={})[g]=t;$('kxG').querySelectorAll('button').forEach(b=>{const on=b.dataset.g===g;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});$('kxTabs').querySelectorAll('button').forEach(b=>{b.hidden=b.dataset.g!==g;b.setAttribute('aria-selected',b.dataset.k===t)})}
function kxTab(t){if(needPro(toolFree(t),KXT[t]))return;kxGroup(t);if(t!=='co'&&t!=='hi')kxCmpStop();if(t!=='he')khStop();if(t!=='tr')trWatchStop();KXS.tab=t;$('kxT').textContent=KXT[t];$('kxTabs').querySelectorAll('button').forEach(b=>{const on=b.dataset.k===t;b.classList.toggle('on',on);if(on)try{b.scrollIntoView({inline:'center',block:'nearest'})}catch(e){}});$('kxB').scrollTop=0;
  try{({ty:kxDrawType,co:kxDrawCmp,hi:kxDrawHills,ma:kxDrawMatch,di:kxDrawDial,he:kxDrawHere,tr:kxDrawTrail,pk:kxDrawPack,tp:kxDrawPlan,of:kxDrawOff,pm:kxDrawPm,wl:kxDrawWallet})[t]()}catch(e){$('kxB').innerHTML='<div class="kxc"><b>Something went wrong</b><p>Close this and try again.</p></div>'}}
$('kxX').onclick=kxClose;
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('kx').hidden)kxClose()});$('kxTabs').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)kxTab(b.dataset.k)});
$('kxG').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;const g=b.dataset.g;kxTab((KXS.lg&&KXS.lg[g])||KXGR[g][0])});
const kxWrap=(s,n)=>{const o=[];let l='';for(const w of String(s).split(' ')){if(l&&(l+' '+w).length>n){o.push(l);l=w}else l=l?l+' '+w:w}if(l)o.push(l);return o};
async function kxShareSvg(svg,fn,text){try{const img=new Image();
  await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
  const c=document.createElement('canvas');c.width=1200;c.height=1600;c.getContext('2d').drawImage(img,0,0,1200,1600);
  const file=await new Promise(r=>c.toBlob(b=>r(b&&new File([b],fn,{type:'image/png'})),'image/png'));
  if(file&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],text})}catch(e){if(e.name!=='AbortError')toast('Sharing failed')}}
  else{const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('Card saved as an image')}
 }catch(e){toast('Could not make the image')}}

// ----- 1. explorer type -----
function kxType(){const col2g={},cnt={},tot={};KXG.forEach(g=>{cnt[g[0]]=0;tot[g[0]]=0;g[3].forEach(c=>col2g[c]=g[0])});
  let seen=0,far=null,fk=-1;const bl=[77.59,12.97];
  for(const p of UNIQ){const gs=new Set((MEM.get(pid(p.it))||[]).map(c=>col2g[c]).filter(Boolean));gs.forEach(g=>tot[g]++);
    if(itemDone(p.it)){seen++;gs.forEach(g=>cnt[g]++);if(p.it.ll){const k=dkm(bl,p.it.ll);if(k>fk){fk=k;far=p.it}}}}
  const sc=KXG.map(g=>({g,n:cnt[g[0]],tot:tot[g[0]],s:cnt[g[0]]/Math.sqrt(Math.max(1,tot[g[0]]))})).sort((a,b)=>b.s-a.s||b.n-a.n);
  const dd=ppData();let md=null;for(const k in dd)if(!md||dd[k].n>dd[md].n)md=k;
  let since=0;for(const k in V)if(V[k].t&&(!since||V[k].t<since))since=V[k].t;
  return{seen,sc,far,fk,md,mdn:md?dd[md].n:0,since,top:seen>=3&&sc[0].n>0?sc[0]:null}}
function kxCardSvg(ty){const TH=KT.cur(),W=600,H=800,t=ty.top,s=stats(),sh=ppShape([STATE[0]],300,400),F=PPF;
  const nm=kxWrap(t.g[1].toUpperCase(),11),bl=kxWrap(t.g[2],34),fog=typeof FOGPCT==='number'?FOGPCT:0;
  const bars=ty.sc.filter(x=>x.n>0).slice(0,4),mx=Math.max(1,...bars.map(x=>x.n));
  const st=[[ty.seen,'PLACES'],[s.dists.size,'DISTRICTS'],[s.tt.size,'TALUKS']];
  return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="${F}"><defs><linearGradient id="kxg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${TH.g1}"/><stop offset="1" stop-color="${TH.g2}"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#kxg)"/><path d="${sh}" transform="translate(420 470) scale(1.15)" fill="${TH.gl}" fill-opacity=".12"/>
  <rect x="24" y="24" width="552" height="752" rx="22" fill="none" stroke="${TH.gl}" stroke-width="2.5" stroke-opacity=".8"/>
  <text x="48" y="78" font-size="15" font-weight="700" letter-spacing="6" fill="${TH.gl}">MY EXPLORER TYPE</text>
  ${nm.map((l,i)=>`<text x="46" y="${150+i*74}" font-size="68" font-weight="800" fill="#fff">${esc(l)}</text>`).join('')}
  ${bl.map((l,i)=>`<text x="48" y="${150+nm.length*74-20+i*28}" font-size="21" fill="#fff" fill-opacity=".88">${esc(l)}</text>`).join('')}
  <g transform="translate(48 ${190+nm.length*74+bl.length*14})">${st.map((x,i)=>`<g transform="translate(${i*172} 0)"><text font-size="52" font-weight="800" fill="#fff">${x[0]}</text><text y="26" font-size="13" font-weight="700" letter-spacing="3" fill="${TH.gl}">${x[1]}</text></g>`).join('')}</g>
  <g transform="translate(48 ${440+(nm.length-1)*20})">${bars.map((x,i)=>`<text y="${i*44+14}" font-size="15" font-weight="600" fill="#fff">${esc(x.g[1])}</text><rect x="190" y="${i*44}" width="300" height="16" rx="8" fill="#fff" fill-opacity=".18"/><rect x="190" y="${i*44}" width="${Math.max(16,300*x.n/mx)}" height="16" rx="8" fill="${TH.gl}"/><text x="500" y="${i*44+14}" font-size="15" font-weight="700" fill="#fff">${x.n}</text>`).join('')}</g>
  <g font-size="16" fill="#fff" fill-opacity=".92"><text x="48" y="640">${ty.far?`Farthest from Bengaluru: ${esc(exName(ty.far))} (${Math.round(ty.fk)} km)`:''}</text>
  <text x="48" y="668">${ty.md?`Most visited district: ${esc(ty.md)} (${ty.mdn} ${ty.mdn===1?'visit':'visits'})`:''}</text>
  <text x="48" y="696">${ty.since?'Exploring since '+ppDate(ty.since):''}${fog>0?' · Fog cleared '+(fog<10?fog.toFixed(1):Math.round(fog))+'%':''}</text></g>
  <text x="48" y="748" font-size="14" font-weight="700" letter-spacing="4" fill="${TH.gl}">EXPLORED KARNATAKA</text></svg>`}
function kxDrawType(){const ty=kxType(),B=$('kxB');
  if(!ty.top){B.innerHTML=`<div class="kxc"><b>Not enough places yet</b><p>Explore at least 3 places and the app will work out what kind of explorer you are. You have ${ty.seen} so far.</p></div>`;return}
  B.innerHTML=`<div class="kxcard">${kxCardSvg(ty)}</div><div class="kxrow"><button class="btn vi" id="kxShare">Share my card</button></div>
  <div class="kxc"><b>How your type is picked</b><p>Every place you have explored counts toward the kinds of place it is: beaches, waterfalls, forts, temples and so on. The kind you lean towards most, compared with how many of those places exist, gives your type.</p>
  ${ty.sc.map(x=>`<div class="kxbar"><span>${esc(x.g[1])}</span><i><u style="width:${x.tot?Math.round(x.n/x.tot*100):0}%"></u></i><em>${x.n} / ${x.tot}</em></div>`).join('')}</div>`;
  $('kxShare').onclick=()=>kxShareSvg(kxCardSvg(kxType()),'karnataka-explorer-type.png','I am a '+ty.top.g[1]+' on Explored Karnataka')}

// ----- 2. live compass -----
const KC={run:false,pos:null,acc:0,head:null,tgt:null,skip:new Set(),w:null,rot:0,rotN:0,from:'',gerr:0};
const kxBear=(a,b)=>{const kx=Math.cos(a[1]*Math.PI/180);return(Math.atan2((b[0]-a[0])*kx,b[1]-a[1])*180/Math.PI+360)%360};
const kxDist=k=>k<1?Math.round(k*1000)+' m':(k<10?k.toFixed(1):Math.round(k))+' km';
function kxOri(e){let h=null;
  if(typeof e.webkitCompassHeading==='number'&&!isNaN(e.webkitCompassHeading))h=e.webkitCompassHeading;
  else if(e.alpha!=null&&(e.type==='deviceorientationabsolute'||e.absolute===true))h=((360-e.alpha)+((screen.orientation&&screen.orientation.angle)||0)+360)%360;
  if(h==null)return;if(KC.head==null)KC.head=h;else{const d=((h-KC.head+540)%360)-180;KC.head=(KC.head+d*.35+360)%360}kxCmpPaint()}
function kxCmpTarget(){if(!KC.pos)return;if(KC.tgt&&!itemDone(KC.tgt.it)&&!KC.skip.has(pid(KC.tgt.it)))return;let best=null,bk=1e9;
  for(const p of allPlaces()){const it=p.it;if(!it.ll||itemDone(it)||KC.skip.has(pid(it)))continue;const k=dkm(KC.pos,it.ll);if(k<bk){bk=k;best=p}}KC.tgt=best}
function kxSpin(cur,to){const d=((to-cur)%360+540)%360-180;return cur+d}
function kxCmpPaint(){if(KXS.tab==='tr'){trPaint();return}if(KXS.tab==='hi'){khlPaint();return}if(KXS.tab!=='co'||!$('kxA'))return;kxCmpTarget();const t=KC.tgt;
  if(!KC.pos||!t){$('kxD').textContent=KC.pos?'Every place explored':'Finding you…';$('kxNm').textContent='';return}
  const k=dkm(KC.pos,t.it.ll),b=kxBear(KC.pos,t.it.ll),h=KC.head,rel=h==null?b:(b-h+360)%360;
  KC.rot=kxSpin(KC.rot,rel);KC.rotN=kxSpin(KC.rotN,h==null?0:-h);
  $('kxA').style.transform=`rotate(${KC.rot}deg)`;$('kxN').style.transform=`rotate(${KC.rotN}deg)`;
  $('kxRose').classList.toggle('on',h!=null&&(rel<14||rel>346)||k<.2);
  $('kxD').textContent=k<.2?'You are here':kxDist(k);
  $('kxNm').innerHTML=`<b>${esc(exName(t.it))}</b><small>${esc(placeWhere(t.it))} · ${DIR8[Math.round(b/45)%8]}</small>`;
  $('kxHint').textContent=k<.2?'Open the place and add a photo to mark it explored.':h==null?(KC.nosensor?'Compass is off. The arrow points as if the top of the screen is north.':'Waiting for the compass. Hold your phone flat and move it in a figure of eight.'):(KC.gps?'Hold your phone flat. GPS accuracy about '+Math.round(KC.acc)+' m.':'No GPS, so this counts from '+esc(KC.from)+'.');
  $('kxSee').hidden=false}
async function kxCmpStart(){KC.run=true;KC.head=null;KC.nosensor='';KC.gps=false;
  try{if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function'){const r=await DeviceOrientationEvent.requestPermission();if(r!=='granted')KC.nosensor='denied'}}catch(e){KC.nosensor='denied'}
  if(typeof DeviceOrientationEvent==='undefined')KC.nosensor='none';
  addEventListener('deviceorientationabsolute',kxOri,true);addEventListener('deviceorientation',kxOri,true);
  const fb=()=>{if(!KC.pos){const m=manLL(),o=m?{ll:m,name:'your hand-set position'}:nearOrigin();KC.pos=o.ll;KC.from=o.name}};
  if(navigator.geolocation){try{KC.w=navigator.geolocation.watchPosition(p=>{KC.pos=manLL()||[p.coords.longitude,p.coords.latitude];KC.acc=p.coords.accuracy;KC.alt=p.coords.altitude;KC.gps=true;if(KXS.tab==='hi'&&!KHL.me)khlMyElev();kxCmpPaint()},err=>{KC.gerr=err&&err.code||1;fb();kxCmpPaint()},{enableHighAccuracy:true,maximumAge:2000,timeout:25000})}catch(e){fb()}}else fb();
  if(KXS.tab==='hi')kxDrawHills();else kxDrawCmp()}
function kxCmpStop(){if(KC.w!=null){try{navigator.geolocation.clearWatch(KC.w)}catch(e){}KC.w=null}removeEventListener('deviceorientationabsolute',kxOri,true);removeEventListener('deviceorientation',kxOri,true);KC.run=false;KC.head=null;KC.pos=null;KC.tgt=null;KC.gps=false}
function kxDrawCmp(){const B=$('kxB');
  if(!KC.run){B.innerHTML=`<div class="kxc"><b>Point me to the next place</b><p>A big arrow uses your phone's compass and GPS to point at the nearest place you have not explored. Walk the way it points. Hold the phone flat, and allow location and motion access when asked.</p><div class="kxrow"><button class="btn vi" id="kxGo">Start the compass</button></div></div>`;$('kxGo').onclick=kxCmpStart;return}
  const tk=[];for(let a=0;a<360;a+=30)tk.push(`<line x1="0" y1="-100" x2="0" y2="${a%90?-92:-86}" transform="rotate(${a})"/>`);
  B.innerHTML=`<div class="kxcmp"><svg viewBox="-115 -115 230 230" class="kxrose" id="kxRose" role="img" aria-label="Compass arrow"><g id="kxN"><circle r="104" class="rg"/><g class="tk">${tk.join('')}</g><text y="-72" text-anchor="middle" class="nl">N</text></g><g id="kxA"><path class="ar" d="M0-82 L30-14 L11-22 L11 62 L-11 62 L-11-22 L-30-14Z"/></g><circle r="6" class="hub"/></svg>
  <div class="kxdist" id="kxD">Finding you…</div><div class="kxnm" id="kxNm"></div><p class="kxhint" id="kxHint"></p></div>
  <div class="kxrow"><button class="btn vi" id="kxSee" hidden>See place</button><button class="btn" id="kxNext">Another place</button><button class="btn" id="kxStop">Stop</button></div>
  <p class="kxfn">Tip: switch on live tracking from the map and places are marked for you as you walk. The compass only points.</p>`;
  $('kxSee').onclick=()=>{if(KC.tgt){const it=KC.tgt.it;kxClose();goPlace(it)}};
  $('kxNext').onclick=()=>{if(KC.tgt){KC.skip.add(pid(KC.tgt.it));KC.tgt=null;kxCmpPaint()}};
  $('kxStop').onclick=()=>{kxCmpStop();kxDrawCmp()};kxCmpPaint()}

// ----- 3. map match: your explored places travel inside a link, nothing is uploaded -----
const kxNick=()=>{try{return localStorage.getItem('explored-ka-nick')||''}catch(e){return''}};
const kxBits=(list,has)=>{const b=new Uint8Array(Math.ceil(list.length/8));list.forEach((x,i)=>{if(has(x))b[i>>3]|=1<<(i&7)});return b};
const kxBit=(b,i)=>!!(b[i>>3]&(1<<(i&7)));
const kxLists=()=>({ds:D.map(d=>d.n).sort(),ts:T.map(t=>t.id).sort(),ps:UNIQ.map(p=>pid(p.it)).sort()});
function kxEncode(name){const L=kxLists(),dd=ppData(),td=ppTData(),nb=[...new TextEncoder().encode(String(name||'').slice(0,16))].slice(0,40);
  const a=[1,L.ds.length,L.ts.length>>8,L.ts.length&255,L.ps.length>>8,L.ps.length&255,nb.length,...nb,...kxBits(L.ds,x=>dd[x]),...kxBits(L.ts,x=>td[x]),...kxBits(L.ps,x=>itemDone(UBY.get(x)))];
  return btoa(String.fromCharCode(...a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function kxDecode(s){try{s=String(s).trim();const i=s.indexOf('m=');if(i>=0)s=s.slice(i+2);s=s.replace(/[^A-Za-z0-9_-]/g,'');if(s.length<10)return null;
  const bin=atob(s.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(s.length/4)*4,'=')),a=Uint8Array.from(bin,c=>c.charCodeAt(0)),L=kxLists();
  if(a[0]!==1)return{err:'That link comes from a newer version of the app. Update and try again.'};
  const nD=a[1],nT=a[2]<<8|a[3],nP=a[4]<<8|a[5];
  if(nD!==L.ds.length||nT!==L.ts.length||nP!==L.ps.length)return{err:'That link was made with a different version of the places list, so the two maps can not be lined up.'};
  let o=7;const nl=a[6],name=new TextDecoder().decode(a.slice(o,o+nl));o+=nl;
  const bd=a.slice(o,o+=Math.ceil(nD/8)),bt=a.slice(o,o+=Math.ceil(nT/8)),bp=a.slice(o,o+=Math.ceil(nP/8));
  if(a.length<o)return null;
  return{name:name.trim(),ds:new Set(L.ds.filter((x,i)=>kxBit(bd,i))),ts:new Set(L.ts.filter((x,i)=>kxBit(bt,i))),ps:new Set(L.ps.filter((x,i)=>kxBit(bp,i)))}}catch(e){return null}}
const kxLink=name=>location.origin+location.pathname+'#m='+kxEncode(name);
function kxResult(f){const L=kxLists(),dd=ppData(),td=ppTData(),nm=f.name||'your friend',
    mineP=new Set(L.ps.filter(x=>itemDone(UBY.get(x)))),both=[...mineP].filter(x=>f.ps.has(x)),onlyF=[...f.ps].filter(x=>!mineP.has(x)),onlyM=[...mineP].filter(x=>!f.ps.has(x)),
    un=mineP.size+f.ps.size-both.length,pc=un?Math.round(both.length/un*100):0,
    verdict=!un?'Both maps are empty so far.':pc>=50?'Travel twins':pc>=25?'Plenty in common':'Fresh pairing: lots to swap tips on';
  const chip=d=>{const a=!!dd[d],b=f.ds.has(d);return`<i class="${a&&b?'b':a?'m':b?'t':''}" title="${esc(d)}">${esc(d)}</i>`};
  const list=(arr,label,hint)=>arr.length?`<div class="kxc"><b>${label}</b><p>${hint}</p><ul class="kxl">${arr.slice(0,8).map(x=>{const it=UBY.get(x);return`<li>${esc(exName(it))}<small>${esc(placeWhere(it))}</small></li>`}).join('')}</ul>${arr.length>8?`<small class="kxm">and ${arr.length-8} more</small>`:''}</div>`:'';
  const nb=L.ds.filter(x=>dd[x]&&f.ds.has(x)).length,nbt=L.ts.filter(x=>td[x]&&f.ts.has(x)).length;
  return`<div class="kxc kxhero"><small>You and ${esc(nm)}</small><b>${pc}%</b><span>${verdict}</span></div>
  <div class="kxtri"><div><b>${onlyM.length}</b><small>only you</small></div><div class="mid"><b>${both.length}</b><small>both</small></div><div><b>${onlyF.length}</b><small>only ${esc(nm)}</small></div></div>
  <div class="kxc"><b>Districts</b><p>${nb} in common · you ${Object.keys(dd).length} · ${esc(nm)} ${f.ds.size}. Taluks in common: ${nbt}.</p><div class="kxgrid">${L.ds.map(chip).join('')}</div><div class="kxleg"><span><i class="b"></i>both</span><span><i class="m"></i>you</span><span><i class="t"></i>${esc(nm)}</span></div></div>
  ${list(onlyF,'Go here next','Places '+esc(nm)+' has explored that you have not.')}${list(onlyM,'Tell '+esc(nm)+' about these','Places you have explored that '+esc(nm)+' has not.')}`}
function kxDrawMatch(){const B=$('kxB');
  B.innerHTML=(KXS.inc?(KXS.inc.err?`<div class="kxc"><b>Could not read that link</b><p>${esc(KXS.inc.err)}</p></div>`:kxResult(KXS.inc)):'')+
  `<div class="kxc"><b>Share my map</b><p>Your link carries only a tick list of districts, taluks and places, plus the name below. No photos, no account, no server.</p><input id="kxNick" class="kxin" maxlength="16" placeholder="Your name (optional)" value="${esc(kxNick())}"><div class="kxrow"><button class="btn vi" id="kxSend">Share link</button><button class="btn" id="kxCopy">Copy link</button></div></div>
  <div class="kxc"><b>Compare with a friend</b><p>Open the link they sent, or paste it here.</p><textarea id="kxPaste" class="kxin" rows="2" placeholder="Paste a friend's link"></textarea><div class="kxrow"><button class="btn" id="kxCmp">Compare</button></div></div>`;
  const nick=()=>{const v=$('kxNick').value.trim();try{localStorage.setItem('explored-ka-nick',v)}catch(e){}return v};
  $('kxSend').onclick=async()=>{const u=kxLink(nick());if(navigator.share){try{await navigator.share({title:'My Explored Karnataka map',text:'Compare your Karnataka map with mine:',url:u})}catch(e){if(e.name!=='AbortError')toast('Sharing failed')}}else kxCopy(u)};
  $('kxCopy').onclick=()=>kxCopy(kxLink(nick()));
  $('kxCmp').onclick=()=>{const d=kxDecode($('kxPaste').value);if(!d){toast('That does not look like a map link');return}KXS.inc=d;kxDrawMatch();$('kxB').scrollTop=0}}
async function kxCopy(u){try{await navigator.clipboard.writeText(u);toast('Link copied')}catch(e){const t=$('kxPaste');if(t){t.value=u;t.select();toast('Select and copy the link')}else toast('Could not copy')}}
function kxIncoming(){const h=location.hash;if(!/^#m=/.test(h))return;const d=kxDecode(h);try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}KXS.inc=d||{err:'That link looks damaged.'};kxOpen('ma')}

// ----- 4. dialect atlas -----
const KXD=[
 {id:'south',n:'Bengaluru and Old Mysuru',ds:['Bengaluru Urban','Bengaluru Rural','Bengaluru South','Mysuru','Mandya','Tumakuru','Chamarajanagara','Kolar','Chikkaballapura','Hassan'],
  note:'The Kannada of films and the news. Bengaluru mixes in plenty of English and street slang.',
  ph:[['How are you?','ಹೇಗಿದ್ದೀರಾ?','Hēgiddīrā?'],['Thank you','ಧನ್ಯವಾದಗಳು','Dhanyavādagaḷu'],['Where is the bus stand?','ಬಸ್ ಸ್ಟ್ಯಾಂಡ್ ಎಲ್ಲಿದೆ?','Bas stānḍ ellide?'],['What\'s up? (Bengaluru slang)','ಏನ್ ಗುರು?','Ēn guru?']]},
 {id:'north',n:'Dharwad and Belagavi',ds:['Dharwad','Belagavi','Gadag','Haveri','Bagalkote','Vijayapura'],
  note:'Sing-song and direct. Listen for "ri" on the end of a sentence to be polite, "bhāḷa" for very, and "aiti" where the south says "ide".',
  ph:[['How are you?','ಹೆಂಗದೀರಿ?','Heṅgadīri?'],['Thank you very much','ಭಾಳ ಧನ್ಯವಾದ್ರಿ','Bhāḷa dhanyavādri'],['Where is the bus stand?','ಬಸ್ ಸ್ಟ್ಯಾಂಡ್ ಎಲ್ಲೈತ್ರಿ?','Bas stānḍ ellaitri?'],['Yes? What is it? (polite)','ಏನ್ರಿ?','Ēnri?']]},
 {id:'kalyana',n:'Kalaburagi and Bidar',ds:['Kalaburagi','Bidar','Yadgir','Raichur','Koppal','Ballari','Vijayanagara'],
  note:'Close to North Karnataka speech, with Urdu, Telugu and Marathi words from the old Hyderabad state next door.',
  ph:[['How are you?','ಹ್ಯಾಂಗ ಇದ್ದೀರಿ?','Hyāṅga iddīri?'],['Thank you very much','ಭಾಳ ಉಪಕಾರ ರೀ','Bhāḷa upakāra rī'],['Where is the bus stand?','ಬಸ್ ಸ್ಟ್ಯಾಂಡ್ ಎಲ್ಲಿ ಐತಿ?','Bas stānḍ elli aiti?']]},
 {id:'coast',n:'Mangaluru and Udupi',ds:['Dakshina Kannada','Udupi'],
  note:'Tulu is the home language here, Kannada the language of work, with Konkani and Beary nearby. Tulu is mostly written in Kannada letters today.',
  ph:[['How are you? (Tulu)','ಎಂಚ ಉಲ್ಲರ್?','Eñca ullar?'],['Thank you (said in Tulu too)','ಧನ್ಯವಾದ','Dhanyavāda'],['Where is the bus stand? (Kannada, as heard in Mangaluru)','ಬಸ್ ಸ್ಟ್ಯಾಂಡ್ ಎಲ್ಲಿ ಇದೆ?','Bas stānḍ elli ide?'],
   ['How are you? (Tulu, to a friend or someone younger)','','Encha ulla?'],['I am doing great (Tulu)','','Hushar ulle'],['Yes (Tulu)','','Andu'],['No (Tulu)','','Attu'],['Please (Tulu)','','Daya maltudu'],['Welcome (Tulu)','','Swagatha'],['Goodbye, also "let\'s meet again" (Tulu)','','Thikkuga']],
  src:'Tulu phrases from Wikivoyage\'s Tulu phrasebook (the standard dialect). Tulu has many local and community forms, and the page itself is marked as an outline.'},
// regions added from Wikipedia, Wikivoyage and Wiktionary; phrases that have no Kannada script on the source are shown in Roman letters only
 {id:'kodagu',n:'Kodagu (Kodava and Arebhashe)',ds:['Kodagu'],
  note:'Kodava Takk is the language of the Kodava people of Kodagu (Coorg), mostly written in the Kannada script. The 2011 census counted about 113,857 native speakers, in two dialects, Mendele and Kiggat. Arebhashe, the Kannada speech of the Gowda community, is heard in Madikeri, Somwarpet and Kushalnagar taluks and across the border in Sullia and Puttur.',
  ph:[['How are you? (Kodava Takk)','','Yenene ulliya?'],['I (Kodava and Arebhashe)','ನಾನು / ನಾ','Nānu / Nā'],['You, singular (Kodava and Arebhashe)','ನೀ','Nī']],
  src:'From Wikipedia (Kodava language, Arebhashe dialect) and the Wiktionary Kodava list. Few Kodava phrases are written down in these sources.'},
 {id:'havyaka',n:'Malnad and Uttara Kannada (Havigannada)',ds:['Uttara Kannada','Shivamogga','Dakshina Kannada'],
  note:'Havigannada is the Kannada of the Havyaka Brahmins of Uttara Kannada, Dakshina Kannada and Shivamogga. Listen for the future tense ending in -ti or -te (hogti, batte) and for words that start with wa or ye where standard Kannada starts with o or e. Uttara Kannada says banju where Dakshina Kannada says baindu.',
  ph:[['I','ನಾನು / ನಾ','Naa'],['We','ನಂಗ','Nanga'],['(I) will go','ಹೋಗ್ತಿ','Hogti'],['(I) will come','ಬತ್ತೆ','Batte'],['(I) will do','ಮಾಡ್ತೆ','Maadte'],['What?','ಎಂತದು?','Entadu?'],['Why?','ಎಂತಕೆ?','Entakke?'],['How?','ಹೇಂಗೆ?','Henge?']],
  src:'Word list from Wikipedia\'s Havigannada article.'},
 {id:'konkani',n:'Coastal Konkani',ds:['Uttara Kannada','Udupi','Dakshina Kannada'],
  note:'Konkani is spoken along the Karnataka coast, from Karwar to Mangaluru, and is the main language of Goa. These phrases are from a Goan phrasebook, and coastal Karnataka Konkani is close to them but not always the same. They are written in Roman letters, as the source gives them.',
  ph:[['How are you? (to a man)','','Kaso assa?'],['How are you? (to a woman)','','Kashe assa?'],['Thank you','','Dev borem korum'],['What is your name?','','Tuggele naav kithe?'],['Yes','','Vhoi'],['No','','Na'],['Water','','Udak'],['Please','','Chike'],['Goodbye ("will come again")','','Yetha']],
  src:'From Wikivoyage\'s Konkani phrasebook, which is marked as an outline.'},
 {id:'beary',n:'Byari (Beary) of the coast',ds:['Dakshina Kannada','Udupi'],
  note:'Byari is the speech of the Byari Muslim community of coastal Karnataka. It is written in the Kannada and Malayalam scripts and has many Arabic words. A word that starts with v in Kannada often starts with b in Byari, and a final n or m is often dropped.',
  ph:[['Fence','','Bēli'],['First','','Ādya'],['Bread','','Kubboosu'],['Heart','','Kalbu']],
  src:'Word examples from Wikipedia\'s Byari dialect article. Not a phrase list.'}];
function kxSpeak(txt){try{const ss=window.speechSynthesis;if(!ss){toast('Speech is not available here');return}const vs=ss.getVoices(),v=vs.find(x=>/^kn/i.test(x.lang));
  const u=new SpeechSynthesisUtterance(txt);u.lang='kn-IN';if(v)u.voice=v;u.rate=.8;ss.cancel();ss.speak(u);if(vs.length&&!v)toast('Your phone has no Kannada voice installed. Add one in its text-to-speech settings.')}catch(e){toast('Speech is not available here')}}
function kxDrawDial(){const B=$('kxB'),r=KXD.find(x=>x.id===KXS.rg)||KXD[0],dd=ppData(),vis=r.ds.filter(d=>dd[d]).length;
  B.innerHTML=`<div class="kxchips">${KXD.map(x=>`<button data-rg="${x.id}" class="${x.id===r.id?'on':''}">${esc(x.n)}</button>`).join('')}</div>
  <div class="kxc"><b>${esc(r.n)}</b><p>${esc(r.note)}</p><div class="kxds">${r.ds.map(d=>`<span class="${dd[d]?'on':''}">${esc(d)}</span>`).join('')}</div><small class="kxm">You have been to ${vis} of ${r.ds.length} districts here.</small></div>
  ${r.ph.map((p,i)=>`<div class="kxph"><div class="kxpm"><small>${esc(p[0])}</small>${p[1]?`<b lang="kn">${esc(p[1])}</b><em>${esc(p[2])}</em>`:`<b>${esc(p[2])}</b>`}</div>${p[1]?`<button class="kxsp" data-sp="${i}" aria-label="Hear it"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg></button>`:''}</div>`).join('')}
  ${r.src?`<p class="kxfn">Source: ${esc(r.src)}</p>`:''}
  <div class="kxc kxrv"><b>${r.rv?'Checked by a speaker':'Not checked by a speaker yet'}</b><p>${r.rv?esc(r.rv):'Nobody who speaks this has reviewed these lines yet. If you know someone who does, send them the list and ask what is wrong or missing.'}</p><div class="kxrow"><button class="btn vi" id="kxRev">Send to a speaker to check</button></div></div>
  <p class="kxfn">The first four regions come from general knowledge. The others come from Wikipedia, Wikivoyage and Wiktionary, named under each region, and are not complete. None of it has been checked by native speakers of each area, and local speech varies from village to village and community to community. If you speak one of these and spot a mistake or can add phrases, tell the developer. Tap the speaker to hear a line written in Kannada script; it needs a Kannada voice on your phone.</p>`;
  B.querySelectorAll('[data-rg]').forEach(b=>b.onclick=()=>{KXS.rg=b.dataset.rg;kxDrawDial()});
  try{B.querySelector('.kxchips .on').scrollIntoView({inline:'center',block:'nearest'})}catch(e){}
  B.querySelectorAll('[data-sp]').forEach(b=>b.onclick=()=>kxSpeak(r.ph[+b.dataset.sp][1]));
  $('kxRev').onclick=async()=>{const nl=String.fromCharCode(10),t='Could you check these '+r.n+' phrases for me? Please reply with anything that is wrong or missing.'+nl+nl+r.ph.map(p=>'- '+p[0]+': '+(p[1]?p[1]+' ('+p[2]+')':p[2])).join(nl)+nl+nl+'From the Dialect atlas in Explored Karnataka.';
    try{if(navigator.share){await navigator.share({title:'Check these '+r.n+' phrases',text:t});return}}catch(e){if(e&&e.name==='AbortError')return}
    try{await navigator.clipboard.writeText(t);toast('Copied. Paste it into a message to someone who speaks it.')}catch(e){toast('Could not copy the list on this device.')}}}


// ----- 5. where am I: your spot in words, and a rescue message that works with no internet -----
const KH={w:null,fix:null,live:false,err:0,bat:null,viAsk:false};
const KHK='explored-ka-lastfix',KHN='explored-ka-sosnum';
const khStore=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
function khLoadFix(){try{const f=JSON.parse(localStorage.getItem(KHK));if(f&&isFinite(f.lo)&&isFinite(f.la)&&f.t)return f}catch(e){}return null}
const khBox={};
function khTaluk(lo,la){
  for(const t of T){let b=khBox[t.id];if(!b){let a=1e9,c=1e9,d=-1e9,e=-1e9;for(const r of t.r)for(const p of r){if(p[0]<a)a=p[0];if(p[0]>d)d=p[0];if(p[1]<c)c=p[1];if(p[1]>e)e=p[1]}b=khBox[t.id]=[a,c,d,e]}
    if(lo<b[0]||lo>b[2]||la<b[1]||la>b[3])continue;let n=0;for(const r of t.r)if(r.length>2&&pipRing(r,lo,la))n++;if(n%2)return t}
  return null}
function khNearV(lo,la,n){const out=[],kx=Math.cos(la*Math.PI/180);
  for(const r of VI){const dx=(r[2]-lo)*kx,dy=r[3]-la,q=dx*dx+dy*dy;if(out.length<n||q<out[out.length-1].q){out.push({r,q});out.sort((a,b)=>a.q-b.q);if(out.length>n)out.pop()}}
  return out.map(o=>({n:o.r[0],k:o.r[5],t:o.r[1],ll:[o.r[2],o.r[3]],km:dkm([lo,la],[o.r[2],o.r[3]])}))}
function khNearTown(lo,la){let best=null,bk=1e9;for(const t of TWN){const k=dkm([lo,la],t.l);if(k<bk){bk=k;best=t}}return best?{n:best.n,k:best.k,ll:best.l,km:bk}:null}
const khDir=(a,b)=>DIR8[Math.round(kxBear(a,b)/45)%8];
function khWhere(f){const pt=[f.lo,f.la],t=khTaluk(f.lo,f.la),d=t?t.dt:elDistrict(f.lo,f.la),vs=VI?khNearV(f.lo,f.la,3):[],town=khNearTown(f.lo,f.la);
  const dd=x=>x.km<.1?'right here':kxDist(x.km)+' '+khDir(pt,x.ll);
  let place;if(vs[0])place=`Near ${vs[0].n} village (${dd(vs[0])})`;else if(town)place=`Nearest town: ${town.n} (${dd(town)})`;else place='Place name not available';
  const area=t?`${t.n} taluk, ${d} district, Karnataka`:d?`${d} district, Karnataka`:'Outside the Karnataka boundary data';
  return{pt,t,d,vs,town,place,area}}
function khCur(){const m=manLL();if(m)return{lo:m[0],la:m[1],acc:0,t:MANP.t,man:MANP.name};return KH.fix}
const khQual=f=>{const a=f.acc||0;return 'GPS signal: '+(a<=25?'good':a<=80?'fair':'weak')+' (about '+Math.round(a)+' m). '};
function khMsg(){const f=khCur();if(!f)return'';const w=khWhere(f),note=($('khNote')&&$('khNote').value.trim())||'',tm=new Date(f.t);
  const L=['HELP: this is where I am.'];if(note)L.push(note);
  L.push(w.place+'. '+w.area+'.');
  L.push(f.man?`Position set by hand, near ${f.man}: ${f.la.toFixed(5)}, ${f.lo.toFixed(5)}`:`GPS: ${f.la.toFixed(5)}, ${f.lo.toFixed(5)}${f.acc?' (about '+Math.round(f.acc)+' m)':''}`);
  L.push('Time: '+tm.toLocaleString('en-GB',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})+(f.man?' (position set by hand)':KH.live?'':' (last GPS fix)'));
  L.push('Map: https://www.google.com/maps?q='+f.la.toFixed(5)+','+f.lo.toFixed(5));
  if(KH.bat!=null)L.push('Phone battery: '+KH.bat+'%');
  {const wr=wlRescue();if(wr)L.push('About me: '+wr)}
  return L.join('\n')}
const khAge=t=>{const m=Math.round((Date.now()-t)/6e4);return m<1?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':Math.round(m/1440)+' days ago'};
function khPaint(){if(KXS.tab!=='he'||!$('khPl'))return;const f=khCur();
  if(!f){$('khSt').textContent=KH.err===1?'Location is blocked':KH.err?'No GPS signal yet':'Finding you…';$('khPl').textContent=KH.err===1?'Allow location for this site':'Waiting for GPS';$('khAd').textContent=KH.err===1?'Open your browser or phone settings, allow location, and come back.':'Go to open sky if you can. It can take a minute.';$('khCo').textContent='';$('khAc').textContent='';$('khNv').innerHTML='';$('khMsg').value='';return}
  const w=khWhere(f);
  $('khSt').textContent=f.man?'Position set by you, '+khAge(f.t):KH.live?'Live GPS':'Last known position, saved '+khAge(f.t);
  $('khPl').textContent=w.place;$('khAd').textContent=w.area;
  $('khCo').textContent=`${f.la.toFixed(5)}° N, ${f.lo.toFixed(5)}° E`;
  $('khAc').textContent=f.man?'You chose this by hand, so it is only as close as the place you picked.':khQual(f)+(KH.live?'':'This is where you were, not necessarily where you are.');
  const nv=w.vs.length?w.vs:(w.town?[w.town]:[]);
  $('khNv').innerHTML=nv.length?nv.map(v=>`<li>${esc(LANG==='kn'&&v.k?v.k:v.n)}<small>${kxDist(v.km)} ${khDir(w.pt,v.ll)}${v.t&&byId[v.t]?' · '+esc(byId[v.t].n):''}</small></li>`).join(''):'<li>Nothing nearby in the data<small></small></li>';
  $('khMsg').value=khMsg()}
function khFix(p){const f={lo:p.coords.longitude,la:p.coords.latitude,acc:p.coords.accuracy,t:p.timestamp||Date.now()};KH.fix=f;KH.live=true;KH.err=0;khStore(KHK,JSON.stringify(f));khPaint()}
function khStart(){KH.fix=khLoadFix();KH.live=false;KH.err=0;
  try{if(navigator.getBattery)navigator.getBattery().then(b=>{KH.bat=Math.round(b.level*100)}).catch(()=>{})}catch(e){}
  if(navigator.geolocation){try{KH.w=navigator.geolocation.watchPosition(khFix,e=>{KH.err=(e&&e.code)||2;khPaint()},{enableHighAccuracy:true,maximumAge:5000,timeout:30000})}catch(e){KH.err=2}}else KH.err=2}
function khStop(){if(KH.w!=null){try{navigator.geolocation.clearWatch(KH.w)}catch(e){}KH.w=null}}
async function khLoadV(){if(VI)return true;try{await ensureVI();return!!VI}catch(e){return false}}
async function khPrepDraw(){const el=$('khVi');if(!el)return;
  if(VI){el.innerHTML='Village names are saved on this phone, so this works with no signal.';return}
  let cached=false;try{cached=!!(await caches.match('vindex.json'))&&!!(await caches.match('gindex.json'))}catch(e){}
  if(cached){el.textContent='Loading saved village names…';if(await khLoadV()){khPrepDraw();khPaint()}return}
  el.innerHTML='<b>Village names are not saved yet.</b> Without them you get the nearest town, taluk and district. Save them once while you have signal (about 3 MB).<div class="kxrow"><button class="btn" id="khSave">Save village names</button></div>';
  $('khSave').onclick=async()=>{$('khSave').disabled=true;$('khSave').textContent='Saving…';const ok=await khLoadV();if(ok){toast('Village names saved for offline use');khPrepDraw();khPaint()}else{$('khSave').disabled=false;$('khSave').textContent='Try again';toast('Could not download. Check your connection.')}}}
// ---------- SOS and check-in: a ready-written text and a call, for places with signal but no internet ----------
// The app cannot send anything itself: the buttons open the phone's messaging app with the text filled in.
const SOK='explored-ka-sos',SOMAX=3,SO={w:null,tick:0,fix:null,live:false,err:0,touched:false};
const soClean=a=>(Array.isArray(a)?a:[]).filter(c=>c&&typeof c.p==='string').map(c=>({n:String(c.n||'').slice(0,24),p:c.p.replace(/[^0-9+]/g,'').slice(0,16)})).filter(c=>c.p.length>=3).slice(0,SOMAX);
function soList(){try{const s=localStorage.getItem(SOK);if(s!=null)return soClean(JSON.parse(s))}catch(e){}
  let old='';try{old=localStorage.getItem(KHN)||''}catch(e){}return soClean(old?[{n:'',p:old}]:[])}   // a number typed earlier in Where am I
const soSave=l=>khStore(SOK,JSON.stringify(soClean(l)));
const soHref=(nums,body)=>{const ios=/iPhone|iPad|iPod/.test(navigator.userAgent),b='body='+encodeURIComponent(body);
  return ios&&nums.length>1?'sms:/open?addresses='+nums.join(',')+'&'+b:'sms:'+nums.join(',')+(ios?'&':'?')+b};
// live GPS first, then a position set by hand, then the last one saved
function soFix(){if(SO.live&&SO.fix)return SO.fix;const m=manLL();if(m)return{lo:m[0],la:m[1],acc:0,t:MANP.t,man:MANP.name};return SO.fix}
const soTime=t=>new Date(t).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
function soWhere(f){if(!f)return[];const w=khWhere(f),at=f.la.toFixed(5)+', '+f.lo.toFixed(5);
  return[w.place+'. '+w.area+'.',
    f.man?`Position set by hand, near ${f.man}: ${at}`:SO.live?`GPS: ${at}${f.acc?' (about '+Math.round(f.acc)+' m)':''}`:`Last GPS fix ${soTime(f.t)}: ${at}`,
    'Map: https://www.google.com/maps?q='+f.la.toFixed(5)+','+f.lo.toFixed(5)]}
function soSosText(){const L=['SOS: I need help.'+(PF.n?' This is '+PF.n+'.':''),...soWhere(soFix())];
  if(!soFix())L.push('My location is not available.');
  L.push('Sent '+soTime(Date.now())+(KH.bat!=null?', battery '+KH.bat+'%':''));
  {const wr=wlRescue();if(wr)L.push('About me: '+wr)}
  return L.join('\n')}
function soOkText(){const f=soFix(),p=(($('soPlace')&&$('soPlace').value)||'').trim();
  return[`I reached ${p||'my stop'} safely, ${soTime(Date.now())}.`+(PF.n?' '+PF.n:''),...soWhere(f).slice(1)].join('\n')}
function soPaint(){
  if(!$('soSt'))return;const f=soFix(),l=soList(),nums=l.map(c=>c.p);
  $('soSt').textContent=f?(f.man?'Using the position you set near '+f.man:SO.live?'Location found'+(f.acc?', about '+Math.round(f.acc)+' m':''):'Last known position, saved '+khAge(f.t))
    :SO.err===1?'Location is blocked. The text will go without it. Allow location for this site.':SO.err?'No GPS signal yet. Move to open sky.':'Finding your location…';
  $('soSt').classList.toggle('ok',!!(f&&SO.live));
  if(f&&!SO.touched&&$('soPlace')&&document.activeElement!==$('soPlace')){const w=khWhere(f);$('soPlace').value=w.vs[0]?w.vs[0].n:w.town?w.town.n:''}
  const sos=soSosText(),ok=soOkText();
  $('soSos').href=soHref(nums,sos);$('soOk').href=soHref(nums,ok);
  $('soSosL').textContent=nums.length?`Text SOS to ${l.length===1?(l[0].n||l[0].p):l.length+' contacts'}`:'Text SOS';
  $('soPrev').textContent=sos+'\n\n— check-in —\n'+ok}
function soRows(){const l=soList(),u=$('soCt');if(!u)return;
  u.innerHTML=l.map((c,i)=>`<li><div><b>${esc(c.n||'Contact '+(i+1))}</b><small>${esc(c.p)}</small></div><a class="btn sm" href="tel:${esc(c.p)}">Call</a><button class="btn sm" data-so="${i}" aria-label="Remove ${esc(c.n||c.p)}">Remove</button></li>`).join('')||'<li><div><small>No contacts yet. Without one, you pick who to send to in your messaging app.</small></div></li>';
  $('soAdd').hidden=l.length>=SOMAX}
function soStop(){if(SO.w!=null){try{navigator.geolocation.clearWatch(SO.w)}catch(e){}SO.w=null}clearInterval(SO.tick)}
function sosOpen(){
  soStop();SO.fix=khLoadFix();SO.live=false;SO.err=0;SO.touched=false;
  openS(`<h3>SOS and check-in</h3><p class="muted" id="soSt" role="status"></p>
  <a class="btn sobig sored" href="tel:112">Call 112 (emergency)</a>
  <a class="btn sobig sored2" id="soSos" href="sms:"><span id="soSosL">Text SOS</span></a>
  <div class="kxc"><b>Reached safely?</b><label class="psl">Where you are<input id="soPlace" class="kxin" maxlength="60" list="soStops" autocomplete="off" placeholder="Name of the place"></label><datalist id="soStops">${tpStops().map(s=>`<option value="${esc(s.n)}">`).join('')}</datalist><a class="btn vi sobig" id="soOk" href="sms:">Text “I reached safely”</a></div>
  <div class="kxc"><b>Emergency contacts</b><ul class="kxl tpl soct" id="soCt"></ul><div id="soAdd"><input id="soN" class="kxin" maxlength="24" placeholder="Name, for example Amma" autocomplete="off"><input id="soP" class="kxin" inputmode="tel" maxlength="20" placeholder="Phone number" autocomplete="off"><button class="btn" id="soAddB">Add contact</button></div></div>
  <details class="trtip"><summary>See the messages</summary><pre class="soprev" id="soPrev"></pre></details>
  <p class="kxfn">The app cannot send by itself: your messaging app opens with the text filled in, and you press send. Calls and texts need phone signal but no internet, and normal SMS charges apply. Contacts stay on this phone and in your backups.</p>`);
  soRows();
  $('soPlace').oninput=()=>{SO.touched=true;soPaint()};
  $('soAddB').onclick=()=>{const p=$('soP').value.replace(/[^0-9+]/g,'');if(p.length<3){toast('Type a phone number');return}
    const l=soList();if(l.some(c=>c.p===p)){toast('That number is already added');return}
    soSave([...l,{n:$('soN').value.trim(),p}]);$('soN').value=$('soP').value='';soRows();soPaint()};
  $('soCt').onclick=e=>{const b=e.target.closest('[data-so]');if(!b)return;if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Remove?';return}
    const l=soList();l.splice(+b.dataset.so,1);soSave(l);soRows();soPaint()};
  soPaint();
  try{if(navigator.getBattery)navigator.getBattery().then(b=>{KH.bat=Math.round(b.level*100);soPaint()}).catch(()=>{})}catch(e){}
  // village names are used only if they are already on the phone: nothing is downloaded from here
  if(!VI)(async()=>{try{if(await caches.match('vindex.json')&&await caches.match('gindex.json')&&await khLoadV())soPaint()}catch(e){}})();
  if(navigator.geolocation){try{SO.w=navigator.geolocation.watchPosition(p=>{SO.fix={lo:p.coords.longitude,la:p.coords.latitude,acc:p.coords.accuracy,t:p.timestamp||Date.now()};SO.live=true;SO.err=0;khStore(KHK,JSON.stringify(SO.fix));soPaint()},
    e=>{SO.err=(e&&e.code)||2;soPaint()},{enableHighAccuracy:true,maximumAge:5000,timeout:30000})}catch(e){SO.err=2;soPaint()}}else{SO.err=2;soPaint()}
  SO.tick=setInterval(()=>{if(!document.querySelector('#ov.open:not(.closing) #soSt'))soStop()},1000)}
$('hdSos').onclick=sosOpen;
function kxDrawHere(){const B=$('kxB');let num='';try{num=localStorage.getItem(KHN)||(soList()[0]||{}).p||''}catch(e){}
  B.innerHTML=`<div class="kxc kxhero khhero"><small id="khSt">Finding you…</small><b class="khpl" id="khPl">Waiting for GPS</b><span id="khAd"></span><code id="khCo"></code><small id="khAc"></small></div>
  <div class="kxc"><b>Nearest villages</b><ul class="kxl" id="khNv"></ul><p class="kxfn" id="khVi" style="margin:8px 0 0"></p></div>
  <div class="kxc"><b>Weak GPS?</b><p id="khMan"></p><input id="khManQ" class="kxin" placeholder="Search a town or village" aria-label="Search a town or village"><ul class="kxl tpl" id="khManR"></ul>
  <details class="trtip"><summary>How to get a better GPS fix</summary><ul><li>Go to open sky. Trees, valleys, buildings and thick walls block the signal.</li><li>Stand still for a minute or two. The first fix after a long time off is slow.</li><li>Set location to high accuracy and turn off battery saver while you wait.</li><li>Take off a thick or metal phone case, and do not hold the phone against your body.</li><li>Do not rely on a fix of 80 m or worse. Pick the nearest village sign above instead.</li></ul></details></div>
  <div class="kxc"><b>Rescue message</b><p>Built from what your phone knows right now. Nothing is sent until you press a button. A text message often goes through where data does not.</p>
  <input id="khNote" class="kxin" maxlength="140" placeholder="What is happening? (optional)">
  <input id="khNum" class="kxin" inputmode="tel" maxlength="20" placeholder="Number to text (optional, stays on this phone)" value="${esc(num)}">
  <textarea id="khMsg" class="kxin" rows="7" readonly aria-label="Rescue message"></textarea>
  <div class="kxrow"><button class="btn vi" id="khSms">Text it</button><button class="btn" id="khShare">Share</button><button class="btn" id="khCopy">Copy</button></div>
  <div class="kxrow"><a class="btn khcall" href="tel:112">Call 112 (emergency)</a></div><div class="kxrow"><button class="btn" id="khSos">SOS contacts and check-in</button></div></div>
  <p class="kxfn">GPS works without internet, but it can be weak under thick tree cover or in a deep valley. If the position looks old, move to open ground and wait a minute. In an emergency call 112 first. A fix saved earlier is shown as the last known position.</p>`;
  $('khSos').onclick=sosOpen;
  $('khNote').oninput=()=>{if(khCur())$('khMsg').value=khMsg()};
  $('khNum').oninput=()=>khStore(KHN,$('khNum').value.trim()||null);
  const need=()=>{if(!khCur()||!$('khMsg').value){toast('No position yet');return false}return true};
  $('khSms').onclick=()=>{if(!need())return;const n=$('khNum').value.trim().replace(/[^0-9+]/g,''),ios=/iPhone|iPad|iPod/.test(navigator.userAgent);location.href='sms:'+n+(ios?'&':'?')+'body='+encodeURIComponent($('khMsg').value)};
  $('khShare').onclick=async()=>{if(!need())return;if(navigator.share){try{await navigator.share({text:$('khMsg').value})}catch(e){if(e.name!=='AbortError')toast('Sharing failed')}}else kxCopyText($('khMsg').value)};
  $('khCopy').onclick=()=>{if(need())kxCopyText($('khMsg').value)};
  khManDraw();$('khManQ').oninput=()=>{const r=$('khManR'),q=$('khManQ').value;if(q.trim().length<2){r.innerHTML='';return}r.innerHTML=khManSearch(q).map((x,i)=>`<li data-mi="${i}"><div><b>${esc(x.n)}</b><small>${esc(x.sub)}</small></div><button class="btn sm">Use</button></li>`).join('')||'<li><div>Nothing found'+(VI?'':'. Save village names to search villages too')+'</div></li>';r._res=khManSearch(q)};$('khManR').addEventListener('click',e=>{const li=e.target.closest('[data-mi]');if(!li)return;const x=$('khManR')._res[+li.dataset.mi];if(!x)return;manSet(x.ll[0],x.ll[1],x.n);$('khManQ').value='';$('khManR').innerHTML='';khManDraw();khPaint();toast('Using your position near '+x.n)});
  khStop();khStart();khPaint();khPrepDraw()}
async function kxCopyText(t){try{await navigator.clipboard.writeText(t);toast('Message copied')}catch(e){const m=$('khMsg');m.select();toast('Select and copy the message')}}


// ----- 6. hills near you: which way the known hills and treks lie, and which one you are facing -----
const KHL={list:null,q:'',sort:'',sg:'',me:null,hh:{},E:null};
async function khlLoad(){if(KHL.list)return KHL.list;try{KHL.hh=await getJSON('hillh.json')}catch(e){KHL.hh={}}const out=[];
  const add=(n,k,ll,d,s,kind,it)=>{if(!ll)return;if(out.some(o=>dkm(o.ll,ll)<3&&(o.n.toLowerCase().includes(n.toLowerCase().split(' ')[0])||n.toLowerCase().includes(o.n.toLowerCase().split(' ')[0]))))return;out.push({n,k,ll,d,s,kind,it})};
  try{const m=await getJSON('mountains.json');(m.p||[]).forEach(p=>add(p.n,p.k,p.l,'','','Peak',null))}catch(e){}
  for(const it of(COLS.peaks?COLS.peaks.items:[]))add(it.n,it.k,it.ll,it.d,it.s,'Hill or trek',it);
  for(const it of(COLS.hills?COLS.hills.items:[]))add(it.n,it.k,it.ll,it.d,it.s,'Hill station',it);
  try{const so=await getJSON('south.json');(so.h||[]).forEach(h=>add(h.n,'',h.l,h.d,'',h.kind==='Peak'?'Peak':'Hill station',null))}catch(e){}   // Tamil Nadu and Kerala
  return KHL.list=out}
// where you stand: the GPS altitude when the phone gives one, otherwise read from the app's elevation model
async function khlMyElev(){let me=null;
  if(KC.gps&&KC.alt!=null&&isFinite(KC.alt))me={m:Math.round(KC.alt),s:'GPS'};
  else if(KC.pos)try{KHL.E??=await m3Terrain();me={m:Math.round(m3H(KHL.E,KC.pos[0],KC.pos[1])),s:'map'}}catch(e){}
  KHL.me=me;KHL.sg='';khlPaint()}
const khlCmp=(el)=>{const me=KHL.me;if(!me||el==null)return'';const d=el-me.m;return Math.abs(d)<25?'about the same height as you':Math.abs(d).toLocaleString()+' m '+(d>0?'higher':'lower')+' than you'};
function khlRows(){const o=KC.pos;let a=(KHL.list||[]).map(h=>({h,el:KHL.hh[h.n],km:o?dkm(o,h.ll):null,b:o?kxBear(o,h.ll):null})),q=KHL.q.trim().toLowerCase();
  if(q)a=a.filter(x=>x.h.n.toLowerCase().includes(q)||(x.h.k||'').includes(q)||x.h.kind.toLowerCase().includes(q)||(x.h.s||'').toLowerCase().includes(q));
  const s=KHL.sort==='near'&&!o?'high':KHL.sort||(o?'near':'high');
  a.sort(s==='near'?(x,y)=>x.km-y.km:s==='high'?(x,y)=>(y.el||0)-(x.el||0):(x,y)=>x.h.n.localeCompare(y.h.n));return a}
function khlPaint(){if(KXS.tab!=='hi'||!$('khlL'))return;
  const o=KC.pos,top=$('khlF');
  if(top){if(!o)top.textContent=KC.gerr===1?'Location is blocked. Allow it to see distances and directions.':'Finding you…';else{const hd=KC.head;let best=null,bs=1e9;
    if(hd!=null)for(const r of khlRows()){if(r.km>120)continue;const d=Math.abs(((r.b-hd+540)%360)-180);if(d<=14){const sc=d+r.km/40;if(sc<bs){bs=sc;best=r}}}
    top.innerHTML=hd==null?(KC.nosensor?'The compass is off, so arrows point as if the top of the screen is north.':'Waiting for the compass. Hold your phone flat and move it in a figure of eight.'):best?'You are facing <b>'+esc(LANG==='kn'&&best.h.k?best.h.k:best.h.n)+'</b>, '+kxDist(best.km)+' away':'Turn slowly. A hill is highlighted when you face it.'}}
  const me=KHL.me,box=$('khlMe');if(box){box.hidden=!KC.run;if(KC.run)box.innerHTML=me?'<small>YOUR ELEVATION</small><b>'+me.m.toLocaleString()+' m</b><span>above sea level, from '+(me.s==='GPS'?'your phone\'s GPS (it can be off by 20 to 50 m)':'the app\'s elevation model (about, within 100 m)')+'</span>':'<small>YOUR ELEVATION</small><span>Working it out…</span>'}
  $('khlS').querySelectorAll('button').forEach(b=>{const on=b.dataset.s===(KHL.sort==='near'&&!o?'high':KHL.sort||(o?'near':'high'));b.classList.toggle('on',on);b.hidden=b.dataset.s==='near'&&!o});
  const key=(o?o[0].toFixed(3)+','+o[1].toFixed(3):'-')+'|'+KHL.sort+'|'+KHL.q+'|'+(me?me.m:'')+'|'+(KHL.list?KHL.list.length:0);
  if(key!==KHL.sg){KHL.sg=key;KHL.rows=khlRows();
    $('khlL').innerHTML=KHL.rows.length?KHL.rows.map((r,i)=>{const c=khlCmp(r.el);return'<li data-i="'+i+'" tabindex="0" role="button">'+(o?'<svg viewBox="-12 -12 24 24" class="khla" aria-hidden="true"><path d="M0-10 L7 7 L0 3 L-7 7Z"/></svg>':'<svg viewBox="0 0 24 24" class="khla khm" aria-hidden="true"><path d="m3 19 6-11 4 7 3-4 5 8z"/></svg>')+'<div><b>'+esc(LANG==='kn'&&r.h.k?r.h.k:r.h.n)+'</b><small>'+(r.km!=null?kxDist(r.km)+' '+DIR8[Math.round(r.b/45)%8]+' · ':'')+r.h.kind+(r.h.s?' · '+esc(r.h.s):'')+(c?'<i class="khc '+(/higher/.test(c)?'up':/lower/.test(c)?'dn':'')+'"> · '+c+'</i>':'')+'</small></div>'+(r.el?'<span class="khh"><b>'+r.el.toLocaleString()+' m</b><small>elevation</small></span>':'')+'</li>'}).join(''):'<li class="khn">No hill matches that search.</li>'}
  if(o){const hd=KC.head;$('khlL').querySelectorAll('li[data-i]').forEach(li=>{const r=KHL.rows[+li.dataset.i],a=li.querySelector('.khla'),rel=hd==null?r.b:(r.b-hd+360)%360;a.dataset.r=String(kxSpin(+(a.dataset.r||0),rel));a.style.transform='rotate('+a.dataset.r+'deg)';li.classList.toggle('on',hd!=null&&(rel<12||rel>348))})}}
// a hill's own page: elevation, distance, how it compares with you, and shortcuts to the map and the 3D view
function khlOpen(r){if(!r)return;const h=r.h,nmx=LANG==='kn'&&h.k?h.k:h.n,c=khlCmp(r.el);
  openS('<button class="xb" data-close aria-label="Close">✕</button><h3>'+esc(nmx)+'</h3><div class="muted">'+h.kind+(h.s?' · '+esc(h.s):'')+'</div>'
    +'<div class="kv"><div>Elevation<b>'+(r.el?r.el.toLocaleString()+' m':'not known')+'</b></div>'+(r.km!=null?'<div>Distance<b>'+kxDist(r.km)+' '+DIR8[Math.round(r.b/45)%8]+'</b></div>':'')+(c?'<div>Compared with you<b>'+c+'</b></div>':'')+'</div>'
    +(h.d?'<p class="muted">'+esc(h.d)+'</p>':'')+'<p class="kxfn">Elevation is height above sea level. Distance is how far away it is along the ground.</p>'
    +'<div class="row act"><button class="btn vi" id="hlMap">Show on map</button><button class="btn ghost" id="hl3d">Show in 3D</button></div>');
  $('hlMap').onclick=()=>{closeS();kxClose();const u=findUnit(h.ll[0],h.ll[1]);goPlace(h.it||{ll:h.ll,t:u&&u.id})};
  $('hl3d').onclick=()=>{closeS();kxClose();m3Open({lon:h.ll[0],lat:h.ll[1],n:nmx,el:r.el})}}
async function kxDrawHills(){const B=$('kxB'),run=KC.run;
  B.innerHTML='<div class="kxc khlf">'+(run?'<span id="khlF">Finding you…</span><div class="kxrow"><button class="btn" id="khlStop">Stop</button></div>':'<span>Every named hill and trek in the app, with its elevation. Start the compass to see which way each lies, how far, and which one you are facing.</span><div class="kxrow"><button class="btn vi" id="khlGo">Start compass</button></div>')+'</div>'
    +'<div class="kxc khlme" id="khlMe" hidden></div>'
    +'<div class="khlbar"><input class="f" id="khlQ" type="search" placeholder="Search all hills and treks" autocomplete="off" aria-label="Search hills" value="'+esc(KHL.q)+'"><div class="khls" id="khlS"><button data-s="near">Nearest</button><button data-s="high">Highest</button><button data-s="az">A to Z</button></div></div>'
    +'<p class="kxfn" style="margin:0 4px 6px"><b>Elevation</b> is height above sea level, in metres. <b>Distance</b> is how far away a hill is along the ground, in km. Tap a hill for details.</p>'
    +'<ul class="kxl khl" id="khlL"></ul>'
    +'<p class="kxfn">The app knows about 80 named hills and treks, not every hill. Elevation is the highest point found near each hill (from an elevation model, so it can read a little under the published figure). It cannot tell whether a hill is hidden behind another, so use this for direction, not to name a view. Check trek permits and the weather before you go.</p>';
  if(run)$('khlStop').onclick=()=>{kxCmpStop();kxDrawHills()};else $('khlGo').onclick=kxCmpStart;
  $('khlQ').oninput=e=>{KHL.q=e.target.value;khlPaint()};
  $('khlS').onclick=e=>{const b=e.target.closest('[data-s]');if(b){KHL.sort=b.dataset.s;khlPaint()}};
  $('khlL').onclick=e=>{const li=e.target.closest('li[data-i]');if(li)khlOpen(KHL.rows[+li.dataset.i])};
  $('khlL').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){const li=e.target.closest('li[data-i]');if(li){e.preventDefault();khlOpen(KHL.rows[+li.dataset.i])}}};
  KHL.sg='';await khlLoad();if(run&&KC.pos)khlMyElev();khlPaint()}


// ----- 7. trail kit: turn-back timer, breadcrumbs with a way back, checklist, offline tips -----
const CRK='explored-ka-crumbs',TCK='explored-ka-checklist';
const TR={on:false,w:null,pts:[],pos:null,acc:0,bi:null,view:'main',wl:null,alarm:null,alarmAt:0,down:2};
try{const a=JSON.parse(localStorage.getItem(CRK));if(Array.isArray(a))TR.pts=a.filter(p=>Array.isArray(p)&&isFinite(p[0])&&isFinite(p[1]))}catch(e){}
const trSave=()=>{try{localStorage.setItem(CRK,JSON.stringify(TR.pts))}catch(e){}};
function trLen(a){let k=0;for(let i=1;i<a.length;i++)k+=dkm(a[i-1],a[i]);return k}
// sun times: the standard low-precision solar formulas, good to a minute or two
function trSun(date,lat,lon){const R=Math.PI/180,D=864e5,J70=2440588,J00=2451545,E=R*23.4397,S=Math.sin,C=Math.cos;
  const d=date.getTime()/D-.5+J70-J00,lw=R*-lon,ph=R*lat,n=Math.round(d-.0009-lw/(2*Math.PI)),ds=.0009+(0+lw)/(2*Math.PI)+n,M=R*(357.5291+.98560028*ds),
    L=M+R*(1.9148*S(M)+.02*S(2*M)+.0003*S(3*M))+R*102.9372+Math.PI,dec=Math.asin(S(E)*S(L)),Jn=J00+ds+.0053*S(M)-.0069*S(2*L),
    w=Math.acos((S(-.833*R)-S(ph)*S(dec))/(C(ph)*C(dec))),a=.0009+(w+lw)/(2*Math.PI)+n,Js=J00+a+.0053*S(M)-.0069*S(2*L);
  const dt=j=>new Date((j+.5-J70)*D);return{rise:dt(Jn-(Js-Jn)),set:dt(Js)}}
const trT=d=>d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
const trHM=ms=>{const m=Math.max(0,Math.round(ms/6e4));return m>=60?Math.floor(m/60)+' h '+(m%60)+' min':m+' min'};
function trPlace(){const m=manLL();if(m)return{ll:m,src:'your hand-set position'};if(TR.pos)return{ll:TR.pos,src:'your GPS position'};const f=khLoadFix();if(f)return{ll:[f.lo,f.la],src:'your last GPS fix'};const o=nearOrigin();return{ll:o.ll,src:o.name}}
function trWatchStart(){if(TR.w!=null||!navigator.geolocation)return;try{TR.w=navigator.geolocation.watchPosition(trFix,()=>{},{enableHighAccuracy:true,maximumAge:3000,timeout:30000})}catch(e){}}
function trWatchStop(){if(TR.on)return;if(TR.w!=null){try{navigator.geolocation.clearWatch(TR.w)}catch(e){}TR.w=null}}
function trFix(p){const ll=[p.coords.longitude,p.coords.latitude];TR.pos=ll;TR.acc=p.coords.accuracy;
  if(TR.on&&(p.coords.accuracy||0)<=60){const l=TR.pts[TR.pts.length-1];if(!l||dkm(l,ll)>=.015){TR.pts.push([+ll[0].toFixed(5),+ll[1].toFixed(5)]);if(TR.pts.length>4000)TR.pts.splice(1,1);if(TR.pts.length%6===0)trSave()}}
  trChip();if(KXS.tab==='tr'&&!$('kx').hidden)trPaint()}
function trChip(){const c=$('trChip');if(!c)return;c.hidden=!TR.on||!$('kx').hidden;if(TR.on)c.textContent='● Recording trail · '+TR.pts.length+(TR.pts.length===1?' point':' points')}
async function trWake(on){try{if(on){if(navigator.wakeLock){TR.wl=await navigator.wakeLock.request('screen');TR.wl.addEventListener('release',()=>{TR.wl=null})}}else if(TR.wl){await TR.wl.release();TR.wl=null}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&TR.wantWake&&!TR.wl)trWake(true)});
function trHeadOn(){(async()=>{KC.nosensor='';try{if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function'){const r=await DeviceOrientationEvent.requestPermission();if(r!=='granted')KC.nosensor='denied'}}catch(e){KC.nosensor='denied'}
  addEventListener('deviceorientationabsolute',kxOri,true);addEventListener('deviceorientation',kxOri,true)})()}
function trTarget(){const c=TR.pts;if(!c.length||!TR.pos)return null;let i=TR.bi==null?c.length-1:TR.bi;
  for(let j=Math.max(0,i-40);j<i;j++)if(dkm(TR.pos,c[j])<.025){i=j;break}
  while(i>0&&dkm(TR.pos,c[i])<.025)i--;TR.bi=i;
  const left=dkm(TR.pos,c[i])+trLen(c.slice(0,i+1));return{i,ll:c[i],left,done:i===0&&dkm(TR.pos,c[0])<.025}}
function trPaint(){if(KXS.tab!=='tr'||$('kx').hidden)return;
  if(TR.view==='back'&&$('trA')){const t=trTarget();if(!TR.pos){$('trD').textContent='Finding you…';return}
    if(!t){$('trD').textContent='No trail saved';return}
    const b=kxBear(TR.pos,t.ll),h=KC.head,rel=h==null?b:(b-h+360)%360;KC.rot=kxSpin(KC.rot,rel);KC.rotN=kxSpin(KC.rotN,h==null?0:-h);
    $('trA').style.transform=`rotate(${KC.rot}deg)`;$('trN').style.transform=`rotate(${KC.rotN}deg)`;$('trRose').classList.toggle('on',t.done||(h!=null&&(rel<14||rel>346)));
    $('trD').textContent=t.done?'You are back at the start':kxDist(dkm(TR.pos,t.ll));
    $('trH').textContent=t.done?'':'About '+kxDist(t.left)+' of trail left, back to where you began. '+(h==null?'Compass is off, so the arrow points as if the top of the screen is north.':'Hold the phone flat.')+(TR.acc?' GPS about '+Math.round(TR.acc)+' m.':'')}
  else if(TR.view==='main'&&$('trPts')){$('trPts').textContent=TR.pts.length+' points · '+kxDist(trLen(TR.pts))+' walked'}}
function trTick(){const el=$('trAl');if(!el)return;if(TR.alarmAt&&TR.alarmAt>Date.now())el.textContent='Reminder set for '+trT(new Date(TR.alarmAt))+' ('+trHM(TR.alarmAt-Date.now())+' from now)';else el.textContent=''}
setInterval(()=>{if(KXS.tab==='tr'&&!$('kx').hidden)trTick()},20000);
function trSetAlarm(at){clearTimeout(TR.alarm);TR.alarmAt=at;if(at<=Date.now()){TR.alarmAt=0;return false}
  TR.alarm=setTimeout(()=>{TR.alarmAt=0;try{navigator.vibrate&&navigator.vibrate([300,150,300,150,600])}catch(e){}toast('Time to turn back. Check the light and head down.');try{notify('Time to turn back','Check the light and head down now.','turnback')}catch(e){}},at-Date.now());return true}
const TRTIPS=[
 ['If you are lost',['Stop. Sit down, drink some water and calm down. Most people who stay put are found quickly.','Think, then Observe, then Plan (STOP). Look at your last known point and the time.','Retrace your steps only if you are sure of the way. The Trail tab can point you back along your recorded path.','If it is getting dark or you are hurt, stay where you are, put on warm layers and signal for help.']],
 ['Signals for rescue',['Three of anything is the distress signal: three whistle blasts, three flashes of a torch or phone light, three shouts. Repeat after a minute.','A whistle carries much farther than a voice and costs no energy. Carry one.','Lay out bright clothes or a bag in an open spot. A signal from above is easier to see.','Send a text before data: the Here tab builds a rescue message and a text often goes through where data does not.']],
 ['Find direction without a compass',['Shadow stick: push a stick upright into the ground. Mark the tip of its shadow, wait 15 minutes, mark again. The line from the first mark to the second runs west to east.','Analogue watch: point the hour hand at the sun. South lies halfway between the hour hand and 12.','At night in Karnataka the Pole Star sits low in the north, only about 12 to 18 degrees above the horizon, because it is as high as your latitude.','Do not trust moss or tree growth. It is not a reliable guide.']],
 ['Make the phone last',['Open the app once at the start with signal so everything is saved, then use airplane mode with location on. GPS still works.','Lower the brightness, close other apps and turn off Bluetooth. Cold drains a battery faster, so keep it in an inner pocket.','Carry a power bank and a short cable. Write your emergency contact on paper in case the phone dies.']],
 ['Water, weather and ground',['Treat or boil stream water. Do not drink untreated water, even if it looks clear.','Do not follow a stream down a hillside. In the Western Ghats it can end at a waterfall or a gorge.','In the monsoon rocks are slippery, leeches are out and streams rise fast. Cross only when you can see the bottom and the flow is gentle.','If thunder is close, leave ridges and open ground and stay away from tall trees.']],
 ['Animals',['Elephants: keep a long distance, never get between a mother and a calf, and back away quietly. Do not use flash or shout.','Do not run from a leopard or a dog. Face it, make yourself look big and back away slowly.','Snakes want to leave you alone. Watch where you step and put your hands, not blindly, on ledges.','Bees: if attacked, cover your face and walk away fast. Do not swat.']]];
const TRCHECK=['Told someone my route and when I will be back','Phone charged and the app opened once with signal','Power bank and cable','Water, at least 2 litres, and snacks','Torch or headlamp (not just the phone)','Whistle','Rain cover and a warm layer','First aid, including ORS and any medicine I need','Any permit or booking for the trek','Sunset time checked and a turn-back time set'];
function trDrawMain(){const B=$('kxB');TR.view='main';let ck={};try{ck=JSON.parse(localStorage.getItem(TCK))||{}}catch(e){}
  const pl=trPlace(),sun=trSun(new Date(),pl.ll[1],pl.ll[0]),now=Date.now(),left=sun.set-now,tb=sun.set-TR.down*36e5-30*6e4;
  B.innerHTML=`<div class="kxc"><b>Turn-back time</b><p>Sunrise ${trT(sun.rise)} · Sunset ${trT(sun.set)}<br>${left>0?'Light left today: '+trHM(left):'The sun has set here.'} <small class="kxm">(for ${esc(pl.src)})</small></p>
  <label class="kxlb">How long will the walk back down take?<select id="trDown" class="kxin">${[.5,1,1.5,2,3,4,5,6].map(h=>`<option value="${h}"${h===TR.down?' selected':''}>${h<1?'30 minutes':h+(h===1?' hour':' hours')}</option>`).join('')}</select></label>
  <p id="trTb" class="trbig"></p><div class="kxrow"><button class="btn vi" id="trRem">Remind me</button></div><p class="kxfn" id="trAl"></p><p class="kxfn">Times are calculated and can be a few minutes out. It leaves 30 minutes spare before sunset. The reminder only works while the app stays open, so also set a phone alarm.</p></div>
  <div class="kxc"><b>Trail and the way back</b><p>Record your path as you walk. If you lose the way, the arrow points you back along the same route. It saves a point about every 15 metres, with no internet needed.</p>
  <p id="trPts" class="kxm">${TR.pts.length} points · ${kxDist(trLen(TR.pts))} walked</p>
  <div class="kxrow"><button class="btn ${TR.on?'':'vi'}" id="trRec">${TR.on?'Stop recording':'Start recording'}</button><button class="btn" id="trBack"${TR.pts.length>1?'':' disabled'}>Take me back</button></div>
  <div class="kxrow"><button class="btn" id="trWake">${TR.wl?'Screen stays on: turn off':'Keep the screen on'}</button><button class="btn" id="trClr"${TR.pts.length&&!TR.on?'':' disabled'}>Clear trail</button></div>
  <p class="kxfn">Recording needs the app open. Lower the brightness to save battery. Leaving the app fully may pause it.</p></div>
  ${tlCard()}<div class="kxc"><b>Before you go</b>${TRCHECK.map((t,i)=>`<label class="trck"><input type="checkbox" data-c="${i}"${ck[i]?' checked':''}><span>${esc(t)}</span></label>`).join('')}<div class="kxrow"><button class="btn" id="trCkClr">Reset the list</button></div></div>
  <div class="kxc"><b>Tips and tricks</b><p>They work with no signal.</p>${TRTIPS.map(g=>`<details class="trtip"><summary>${esc(g[0])}</summary><ul>${g[1].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`).join('')}</div>
  <div class="kxrow"><button class="btn" id="trHere">Where am I and rescue text</button><button class="btn" id="trHills">Hills near me</button><button class="btn" id="trPack">Packing list</button><button class="btn" id="trOff">Offline check</button></div>`;
  const upd=()=>{const v=tb;$('trTb').innerHTML=sun.set<=now?'Sunset has passed.':v>now?`Turn back by <b>${trT(new Date(v))}</b> <small>(${trHM(v-now)} from now)</small>`:`<b>Time to turn back now.</b> <small>Sunset is in ${trHM(left)}.</small>`};upd();trTick();
  $('trDown').onchange=()=>{TR.down=+$('trDown').value;trDrawMain()};
  $('trRem').onclick=()=>{if(!trSetAlarm(tb)){toast('That time has already passed');return}trTick();toast('Reminder set')};
  $('trRec').onclick=()=>{if(TR.on){TR.on=false;trSave();const sv=trLog();trMetaSave();trWatchStop();trChip();toast(sv?'Recording stopped and saved to Saved trails':'Recording stopped. Too short to save')}else{if(TR.pts.length>1&&!TR.lid)trLog();if(TR.pts.length&&!confirm(TR.pts.length>1?'Start a new trail? The current one stays in Saved trails.':'Start a new trail?'))return;TR.pts=[];TR.bi=null;TR.lid=null;TR.t0=Date.now();TR.on=true;trWatchStart();if(TR.pos)TR.pts.push([+TR.pos[0].toFixed(5),+TR.pos[1].toFixed(5)]);trSave();trMetaSave();toast('Recording started. Keep the app open.')}trDrawMain()};
  $('trBack').onclick=()=>{TR.bi=null;trDrawBack()};
  $('trWake').onclick=async()=>{TR.wantWake=!TR.wl;await trWake(TR.wantWake);trDrawMain()};
  $('trClr').onclick=()=>{if(confirm(TR.lid?'Clear the current trail? It stays in Saved trails.':'Delete the current trail? It has not been saved.')){TR.pts=[];TR.bi=null;TR.lid=null;TR.t0=0;trSave();trMetaSave();trDrawMain()}};
  B.querySelectorAll('[data-c]').forEach(c=>c.onchange=()=>{ck[c.dataset.c]=c.checked?1:0;try{localStorage.setItem(TCK,JSON.stringify(ck))}catch(e){}});
  $('trCkClr').onclick=()=>{try{localStorage.removeItem(TCK)}catch(e){}trDrawMain()};
  $('trHere').onclick=()=>kxTab('he');$('trHills').onclick=()=>kxTab('hi');$('trPack').onclick=()=>kxTab('pk');$('trOff').onclick=()=>kxTab('of');tlBind();
  trWatchStart();trPaint()}
function trDrawBack(){const B=$('kxB');TR.view='back';trWatchStart();trHeadOn();
  const tk=[];for(let a=0;a<360;a+=30)tk.push(`<line x1="0" y1="-100" x2="0" y2="${a%90?-92:-86}" transform="rotate(${a})"/>`);
  B.innerHTML=`<div class="kxcmp"><svg viewBox="-115 -115 230 230" class="kxrose" id="trRose" role="img" aria-label="Arrow back along your trail"><g id="trN"><circle r="104" class="rg"/><g class="tk">${tk.join('')}</g><text y="-72" text-anchor="middle" class="nl">N</text></g><g id="trA"><path class="ar" d="M0-82 L30-14 L11-22 L11 62 L-11 62 L-11-22 L-30-14Z"/></g><circle r="6" class="hub"/></svg>
  <div class="kxdist" id="trD">Finding you…</div><p class="kxhint" id="trH"></p></div>
  <p class="kxfn">The arrow points at the next point of your own trail, going back toward the start. It moves on as you reach each point.</p>
  <div class="kxrow"><button class="btn" id="trBk">Back</button></div>`;
  $('trBk').onclick=()=>{kxCmpStop();trDrawMain()};trPaint()}
function kxDrawTrail(){trDrawMain()}
$('trChip').onclick=()=>kxOpen('tr');


// ----- 8. packing list: pick the kind of trip, get a list to tick off -----
const PKK='explored-ka-pack';
const PKE=[['Every trip',['ID and printed copies of bookings and permits','Phone, charger and a power bank','Cash in small notes (UPI can fail with no signal)','Water bottle','Your own medicines','Emergency contact written on paper','A bag for your own rubbish']]];
const PKT=[
 {id:'monsoon',n:'Monsoon trek',tip:'The Western Ghats are slippery and full of leeches from June to September. Streams rise fast after rain, so cross only when you can see the bottom, and check the trek is open before you go.',
  sec:[['Wear',['Quick-dry clothes, no jeans or heavy cotton','Trekking shoes with a good grip','Socks: {d1} pairs, plus a dry pair kept for the end','Leech socks, or repellent on your socks and shoes','Poncho (keeps your hands free, unlike an umbrella)','Cap or head cover']],
   ['Carry',['Rain cover for your bag','Dry bags or zip bags for phone, papers and spare clothes','Torch or headlamp, with spare batteries','Whistle','Trekking pole','Towel','Snacks: nuts, dates, glucose biscuits','2 to 3 litres of water, plus purification tablets']],
   ['Health',['First aid: antiseptic, bandages, blister plasters','ORS and electrolytes','Salt or leech repellent, and a tick-and-leech check at the end']]]},
 {id:'dry',n:'Dry-season trek',tip:'From November to February the days are clear but the early mornings are cold on the hills, and from March the heat builds fast. Start early and be off the open ground before noon.',
  sec:[['Wear',['Light full-sleeve top and long trousers for sun and scratches','Sturdy trekking shoes','Socks: {d} pairs','Cap or hat and sunglasses','A warm layer for the early morning and the summit']],
   ['Carry',['3 litres of water, plus purification tablets','Torch or headlamp','Whistle','Sunscreen','Snacks and energy food','Trekking pole','Power bank']],
   ['Health',['First aid and blister plasters','ORS and electrolytes','Lip balm']]]},
 {id:'beach',n:'Beach weekend',tip:'The coast is rough from June to September and swimming is often not safe. At any time, swim only where there are lifeguards or flags, and keep valuables in a waterproof pouch.',
  sec:[['Wear',['Swimwear: {d} sets','Light cotton clothes: {d} sets','Slippers or flip-flops','Hat and sunglasses','A light shirt to cover up']],
   ['Carry',['Quick-dry towel','Waterproof pouch for phone and cash','Sunscreen (SPF 30 or more)','Mosquito repellent','Bag that sand will not ruin','Charger and power bank']],
   ['Health',['Aloe or after-sun lotion','Motion-sickness tablets if you take a boat','ORS']]]},
 {id:'temple',n:'Temple tour',tip:'Many temples have a dress code, and a few ask men to remove a shirt or wear a dhoti. Photography is usually not allowed inside the sanctum. Granite floors get very hot by midday.',
  sec:[['Wear',['Modest clothes covering shoulders and knees: {d} sets','Slip-off footwear, easy to leave outside','Socks for hot stone floors','A scarf or dupatta for covering your head or shoulders']],
   ['Carry',['A small bag: big bags are often not allowed','Small change for offerings and for shoe keeping','Water bottle','Hand sanitiser and wipes','Phone locker key or a pouch for your phone','A light shawl for cool halls and early mornings']],
   ['Plan',['Check opening hours and any closed hours at midday','Check if there is a dress code or an entry fee','Start early to avoid the heat and the crowds']]]},
 {id:'wildlife',n:'Wildlife safari',tip:'Wear dull greens, browns and khaki, not white or bright colours, and no strong perfume. Plastic is banned in many forests. Never leave the vehicle, feed animals or make noise.',
  sec:[['Wear',['Full-sleeve cotton clothes in dull green, brown or khaki: {d} sets','Hat or cap','Comfortable closed shoes','A windcheater or light jacket for the cold open-jeep mornings']],
   ['Carry',['Binoculars','Camera with a zoom lens, spare card and battery','Insect repellent and sunscreen','Water in a reusable bottle, no plastic wrappers','Power bank','Torch for the lodge at night']],
   ['Plan',['Book safari slots in advance, they fill up','Carry the ID used for the booking','Follow your guide and the forest rules']]]},
 {id:'hill',n:'Hill-station stay',tip:'Hill places such as Coorg and Chikkamagaluru are cool and misty most of the year, and wet from June to September. Roads can be slippery, so allow extra time.',
  sec:[['Wear',['Light jacket or sweater','Comfortable walking shoes','Clothes for changing weather: {d} sets','Socks: {d} pairs']],
   ['Carry',['Umbrella or raincoat','Torch for power cuts','Insect repellent (leeches and mosquitoes in the wet months)','Camera or phone with space for photos','Power bank']],
   ['Health',['Cough and cold medicine','Motion-sickness tablets for the ghat roads','ORS']]]}];
const pkLoad=()=>{try{const x=JSON.parse(localStorage.getItem(PKK));if(x&&typeof x==='object')return{type:'monsoon',days:2,ticks:{},extra:{},...x}}catch(e){}return{type:'monsoon',days:2,ticks:{},extra:{}}};
let PKS=pkLoad();const pkSave=()=>{try{localStorage.setItem(PKK,JSON.stringify(PKS))}catch(e){}};
const pkTxt=t=>t.replace('{d1}',PKS.days+1).replace('{d}',PKS.days);
function pkItems(){const t=PKT.find(x=>x.id===PKS.type)||PKT[0],secs=[...t.sec,...PKE].map(([h,l])=>({h,items:l.map(x=>({k:t.id+'|'+x,t:pkTxt(x)}))}));
  const ex=(PKS.extra[t.id]||[]);if(ex.length)secs.push({h:'Your own',items:ex.map((x,i)=>({k:t.id+'|+'+x,t:x,ex:i}))});return{t,secs}}
function kxDrawPack(){const B=$('kxB'),{t,secs}=pkItems(),all=secs.flatMap(s=>s.items),done=all.filter(i=>PKS.ticks[i.k]).length;
  B.innerHTML=`<div class="kxchips">${PKT.map(x=>`<button data-pt="${x.id}" class="${x.id===t.id?'on':''}">${esc(x.n)}</button>`).join('')}</div>
  <div class="kxc"><b>${esc(t.n)}</b><p>${esc(t.tip)}</p>
  <div class="pkst"><span>Trip length</span><button class="btn sm" data-pd="-1" aria-label="One day fewer"${PKS.days<=1?' disabled':''}>−</button><b>${PKS.days} ${PKS.days===1?'day':'days'}</b><button class="btn sm" data-pd="1" aria-label="One day more"${PKS.days>=10?' disabled':''}>+</button></div>
  <div class="pkbar"><i><u style="width:${all.length?Math.round(done/all.length*100):0}%"></u></i><span>${done} of ${all.length} packed</span></div></div>
  ${secs.map(s=>`<div class="kxc"><b>${esc(s.h)}</b>${s.items.map(i=>`<label class="trck"><input type="checkbox" data-pk="${esc(i.k)}"${PKS.ticks[i.k]?' checked':''}><span>${esc(i.t)}</span>${i.ex!=null?`<button class="pkx" data-px="${i.ex}" aria-label="Remove ${esc(i.t)}">×</button>`:''}</label>`).join('')}</div>`).join('')}
  <div class="kxc"><b>Add your own</b><div class="pkadd"><input id="pkNew" class="kxin" maxlength="60" placeholder="For example: camera tripod"><button class="btn vi" id="pkAdd">Add</button></div></div>
  <div class="kxrow"><button class="btn" id="pkShare">Share list</button><button class="btn" id="pkReset">Untick all</button></div>
  <div class="kxrow"><button class="btn" id="pkTrail">Trail safety checklist</button></div>
  <p class="kxfn">The list is a starting point. Add what you need, and check the weather, permits and booking before you go. Your ticks and additions are saved on this phone.</p>`;
  B.querySelectorAll('[data-pt]').forEach(b=>b.onclick=()=>{PKS.type=b.dataset.pt;pkSave();kxDrawPack()});
  B.querySelectorAll('[data-pd]').forEach(b=>b.onclick=()=>{PKS.days=Math.max(1,Math.min(10,PKS.days+ +b.dataset.pd));pkSave();kxDrawPack()});
  B.querySelectorAll('[data-pk]').forEach(c=>c.onchange=()=>{if(c.checked)PKS.ticks[c.dataset.pk]=1;else delete PKS.ticks[c.dataset.pk];pkSave();const a=pkItems().secs.flatMap(s=>s.items),n=a.filter(i=>PKS.ticks[i.k]).length;B.querySelector('.pkbar u').style.width=Math.round(n/a.length*100)+'%';B.querySelector('.pkbar span').textContent=n+' of '+a.length+' packed'});
  B.querySelectorAll('[data-px]').forEach(b=>b.onclick=e=>{e.preventDefault();const l=PKS.extra[t.id]||[],x=l[+b.dataset.px];delete PKS.ticks[t.id+'|+'+x];l.splice(+b.dataset.px,1);pkSave();kxDrawPack()});
  const add=()=>{const v=$('pkNew').value.trim();if(!v)return;const l=PKS.extra[t.id]??=[];if(!l.includes(v)&&l.length<40)l.push(v);pkSave();kxDrawPack()};
  $('pkAdd').onclick=add;$('pkNew').onkeydown=e=>{if(e.key==='Enter')add()};
  $('pkReset').onclick=()=>{for(const i of all)delete PKS.ticks[i.k];pkSave();kxDrawPack()};
  $('pkTrail').onclick=()=>kxTab('tr');
  $('pkShare').onclick=async()=>{const txt=['Packing list: '+t.n+', '+PKS.days+(PKS.days===1?' day':' days'),...secs.flatMap(s=>['',s.h.toUpperCase(),...s.items.map(i=>(PKS.ticks[i.k]?'[x] ':'[ ] ')+i.t)])].join('\n');
    if(navigator.share){try{await navigator.share({text:txt})}catch(e){if(e.name!=='AbortError')toast('Sharing failed')}}else{try{await navigator.clipboard.writeText(txt);toast('List copied')}catch(e){toast('Could not copy')}}}}


// ----- 9. trip planner: pick stops, order them, split into days, with honest estimates -----
const TPK='explored-ka-trip',TMN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const tpLoad=()=>{const d={name:'My trip',start:'auto',ret:false,month:new Date().getMonth(),stops:[],maxH:6,visitH:1.5,speed:40};try{const x=JSON.parse(localStorage.getItem(TPK));if(x&&typeof x==='object')return{...d,...x,stops:Array.isArray(x.stops)?x.stops.filter(i=>typeof i==='string'):[]}}catch(e){}return d};
let TP=tpLoad();const tpSave=()=>{try{localStorage.setItem(TPK,JSON.stringify(TP))}catch(e){}};
function tpStartLL(){if(TP.start!=='auto'){const t=TWN.find(x=>x.id===TP.start);if(t)return t.l}const f=khLoadFix();return manLL()||TR.pos||(f?[f.lo,f.la]:nearOrigin().ll)}
const tpStartName=()=>{if(TP.start!=='auto'){const t=TWN.find(x=>x.id===TP.start);if(t)return t.n}return 'your location'};
const tpStops=()=>TP.stops.map(id=>UBY.get(id)).filter(Boolean);
const tpRoad=(a,b)=>dkm(a,b)*1.35;   // roads wind: straight line x 1.35 is a fair guess, never exact
const tpOk=(it,m)=>!it.m||it.m.length!==12?null:it.m[m]==='1';
function tpSegDist(a,b,p){const kx=Math.cos(a[1]*Math.PI/180)*111.32,ky=110.57,bx=(b[0]-a[0])*kx,by=(b[1]-a[1])*ky,px=(p[0]-a[0])*kx,py=(p[1]-a[1])*ky,L=bx*bx+by*by,t=L?Math.max(0,Math.min(1,(px*bx+py*by)/L)):0;return Math.hypot(px-t*bx,py-t*by)}
function tpOrder(){const s=tpStartLL(),its=tpStops();if(its.length<3){toast('Add at least 3 stops to reorder');return}
  let rest=its.slice(),cur=s,path=[];while(rest.length){let bi=0,bk=1e9;rest.forEach((x,i)=>{const k=dkm(cur,x.ll);if(k<bk){bk=k;bi=i}});const n=rest.splice(bi,1)[0];path.push(n);cur=n.ll}
  const len=p=>{let k=dkm(s,p[0].ll);for(let i=1;i<p.length;i++)k+=dkm(p[i-1].ll,p[i].ll);if(TP.ret)k+=dkm(p[p.length-1].ll,s);return k};
  let imp=true,g=0;while(imp&&g++<60){imp=false;for(let i=0;i<path.length-1;i++)for(let j=i+1;j<path.length;j++){const np=path.slice(0,i).concat(path.slice(i,j+1).reverse(),path.slice(j+1));if(len(np)<len(path)-.01){path=np;imp=true}}}
  TP.stops=path.map(pid);tpSave()}
function tpPlan(){const s=tpStartLL(),its=tpStops();if(!its.length)return null;
  const pts=[{ll:s,n:tpStartName()},...its.map(it=>({ll:it.ll,n:exName(it),it}))];if(TP.ret)pts.push({ll:s,n:tpStartName(),back:true});
  const days=[{legs:[],drive:0,visit:0}];let tkm=0,th=0;
  for(let i=1;i<pts.length;i++){const km=tpRoad(pts[i-1].ll,pts[i].ll),h=km/TP.speed;let d=days[days.length-1];
    if(d.legs.length&&d.drive+d.visit+h>TP.maxH){d={legs:[],drive:0,visit:0};days.push(d)}
    d.legs.push({from:pts[i-1],to:pts[i],km,h});d.drive+=h;if(!pts[i].back)d.visit+=TP.visitH;tkm+=km;th+=h}
  return{days,tkm,th,n:its.length}}
const tpH=h=>trHM(h*36e5);
function tpSearch(q){const s=tpStartLL();q=q.toLowerCase();return UNIQ.filter(p=>!TP.stops.includes(pid(p.it))&&p.it.ll&&(p.it.n.toLowerCase().includes(q)||(byId[p.it.t]?.dt||'').toLowerCase().includes(q)||(p.it.vn||'').toLowerCase().includes(q))).map(p=>({it:p.it,km:dkm(s,p.it.ll),r:p.it.n.toLowerCase().startsWith(q)?0:p.it.n.toLowerCase().includes(q)?1:2})).sort((a,b)=>a.r-b.r||a.km-b.km).slice(0,8)}
function tpNear(){const s=tpStartLL(),have=new Set(TP.stops);return UNIQ.filter(p=>p.it.ll&&!have.has(pid(p.it))&&!itemDone(p.it)).map(p=>({it:p.it,km:dkm(s,p.it.ll)})).sort((a,b)=>a.km-b.km).slice(0,8)}
function tpOnWay(){const s=tpStartLL(),pts=[s,...tpStops().map(i=>i.ll)];if(pts.length<2)return[];const have=new Set(TP.stops),out=[];
  for(const p of UNIQ){if(!p.it.ll||have.has(pid(p.it)))continue;let best=1e9;for(let i=1;i<pts.length;i++){const d=tpSegDist(pts[i-1],pts[i],p.it.ll);if(d<best)best=d}if(best<=12)out.push({it:p.it,km:best,way:1})}
  return out.sort((a,b)=>a.km-b.km).slice(0,8)}
function tpRows(list){return list.length?list.map(r=>{const ok=tpOk(r.it,TP.month);return`<li data-add="${esc(pid(r.it))}"><div><b>${esc(exName(r.it))}</b><small>${esc(placeWhere(r.it))} · ${r.way?(r.km<1?'right on the route':'about '+Math.round(r.km)+' km off the route'):kxDist(r.km)+' from the start'}${ok===false?' · not ideal in '+TMN[TP.month]:''}</small></div><button class="btn sm" aria-label="Add ${esc(exName(r.it))}">Add</button></li>`}).join(''):'<li>Nothing found<small></small></li>'}
function tpText(){const p=tpPlan();if(!p)return'';const L=['Trip: '+TP.name,'From '+tpStartName()+', travelling in '+TMN[TP.month]];let n=0;
  p.days.forEach((d,i)=>{L.push('','Day '+(i+1)+' (about '+tpH(d.drive)+' driving)');d.legs.forEach(l=>{L.push((l.to.back?'Back to ':++n+'. ')+l.to.n+(l.to.it?' ('+placeWhere(l.to.it)+')':'')+': about '+Math.round(l.km)+' km, '+tpH(l.h))})});
  L.push('','Total: about '+Math.round(p.tkm)+' km by road and '+tpH(p.th)+' of driving over '+p.days.length+(p.days.length===1?' day':' days')+'. Estimates only: check the route and road conditions.');return L.join('\n')}
function kxDrawPlan(){const B=$('kxB'),plan=tpPlan(),towns=TWN.filter(t=>t.rank>=2).sort((a,b)=>a.n.localeCompare(b.n));
  const sel=(id,opts,v)=>`<select id="${id}" class="kxin">${opts.map(([val,l])=>`<option value="${val}"${String(val)===String(v)?' selected':''}>${l}</option>`).join('')}</select>`;
  B.innerHTML=`<div class="kxc"><b>Trip planner</b><p>Pick the places, and it orders them, splits them into days and flags any that are out of season. Times are estimates from straight-line distance and a typical speed, not a map route.</p>
  <input id="tpName" class="kxin" maxlength="30" value="${esc(TP.name)}" aria-label="Trip name">
  <label class="kxlb">Start from${sel('tpStart',[['auto','My location'],...towns.map(t=>[t.id,esc(t.n)])],TP.start)}</label>
  <label class="trck"><input type="checkbox" id="tpRet"${TP.ret?' checked':''}><span>Come back to the start at the end</span></label>
  <div class="tpg"><label class="kxlb">Travelling in${sel('tpMon',TMN.map((m,i)=>[i,m]),TP.month)}</label><label class="kxlb">Driving per day${sel('tpMax',[[3,'up to 3 h'],[4,'up to 4 h'],[5,'up to 5 h'],[6,'up to 6 h'],[8,'up to 8 h']],TP.maxH)}</label>
  <label class="kxlb">Time at each stop${sel('tpVis',[[.5,'30 min'],[1,'1 h'],[1.5,'1.5 h'],[2,'2 h'],[3,'3 h']],TP.visitH)}</label><label class="kxlb">Roads${sel('tpSp',[[30,'Slow (ghats, rain)'],[40,'Mixed'],[55,'Mostly highway']],TP.speed)}</label></div></div>
  <div class="kxc"><b>Add stops</b><input id="tpQ" class="kxin" placeholder="Search a place or a district" aria-label="Search a place"><ul class="kxl tpl" id="tpRes"></ul>
  <div class="kxrow"><button class="btn vi" id="tpOoty">Ready-made: Bengaluru → Ooty</button></div>
  <div class="kxrow"><button class="btn" id="tpNear">Unexplored, near the start</button><button class="btn" id="tpWay"${TP.stops.length?'':' disabled'}>Along my route</button></div></div>
  ${plan?`<div class="kxc kxhero"><small>${esc(TP.name)}</small><b>${plan.days.length} ${plan.days.length===1?'day':'days'}</b><span>${plan.n} ${plan.n===1?'stop':'stops'} · about ${Math.round(plan.tkm)} km · ${tpH(plan.th)} driving</span></div>
  ${plan.days.map((d,di)=>`<div class="kxc"><b>Day ${di+1}</b><small class="kxm">about ${tpH(d.drive)} driving${d.drive>TP.maxH?' · longer than your limit, so consider a stop on the way':''}</small><ul class="kxl tpd">${d.legs.map(l=>{const it=l.to.it,ix=it?TP.stops.indexOf(pid(it)):-1,ok=it?tpOk(it,TP.month):null;return`<li><div><b>${l.to.back?'Back to ':''}${esc(l.to.n)}</b><small>${it?esc(placeWhere(it))+' · ':''}about ${Math.round(l.km)} km, ${tpH(l.h)}${ok===false?' · <span class="tpbad">not ideal in '+TMN[TP.month]+'</span>':ok===true?' · good in '+TMN[TP.month]:''}</small></div>${it?`<span class="tpc"><button data-up="${ix}" aria-label="Move up"${ix<=0?' disabled':''}>▲</button><button data-dn="${ix}" aria-label="Move down"${ix>=TP.stops.length-1?' disabled':''}>▼</button><button data-rm="${ix}" aria-label="Remove">✕</button></span>`:''}</li>`}).join('')}</ul></div>`).join('')}
  <div class="kxrow"><button class="btn vi" id="tpOrd">Order for the shortest route</button><button class="btn" id="tpShare">Share plan</button></div>
  <div class="kxrow"><button class="btn" id="tpPack">Packing list</button><button class="btn" id="tpClr">Clear trip</button></div>
  <div class="kxrow"><button class="btn vi" id="tpPrint">Printable route map</button><button class="btn" id="tpOff">Offline check</button></div>`:emp('plan','<p class="kxfn">No stops yet. Search above, or tap "Unexplored, near the start".</p>')}
  <p class="kxfn">Estimates only. Road distance is guessed at 1.35 times the straight line, and real time depends on traffic, road works, ghats and weather. Check opening hours, permits and the route before you leave. Stops marked "not ideal" are outside the best months in the app's notes.</p>`;
  const set=(id,fn)=>{$(id).onchange=()=>{fn();tpSave();kxDrawPlan()}};
  $('tpName').oninput=()=>{TP.name=$('tpName').value.slice(0,30)||'My trip';tpSave()};
  set('tpStart',()=>TP.start=$('tpStart').value);set('tpMon',()=>TP.month=+$('tpMon').value);set('tpMax',()=>TP.maxH=+$('tpMax').value);set('tpVis',()=>TP.visitH=+$('tpVis').value);set('tpSp',()=>TP.speed=+$('tpSp').value);set('tpRet',()=>TP.ret=$('tpRet').checked);
  const res=$('tpRes');const show=l=>{res.innerHTML=tpRows(l)};
  $('tpQ').oninput=()=>{const q=$('tpQ').value.trim();if(q.length<2){res.innerHTML='';return}show(tpSearch(q))};
  $('tpOoty').onclick=()=>{   // Bengaluru → Mysuru → Bandipur → Mudumalai → Ooty, the usual road trip; the user can still edit it
    const want=['Srirangapatna','Mysore Palace','Chamundi Hills','Bandipur','Mudumalai National Park','Kalhatty Falls','Ooty Lake','Government Botanical Garden, Ooty','Doddabetta','Pykara Falls',"Sim's Park, Coonoor"];
    const ids=want.map(n=>{const p=UNIQ.find(q=>q.it.n===n&&q.it.ll);return p&&pid(p.it)}).filter(Boolean);
    const blr=TWN.find(t=>t.n==='Bengaluru')||TWN.find(t=>t.n==='BBMP')||TWN.find(t=>/bangalore|bengaluru/i.test(t.n));TP={...TP,name:'Bengaluru to Ooty',start:blr?blr.id:TP.start,ret:false,stops:ids,speed:40,maxH:6};tpSave();kxDrawPlan();toast(ids.length+' stops added. Edit or reorder them as you like.')};
  $('tpNear').onclick=()=>show(tpNear());$('tpWay').onclick=()=>{const w=tpOnWay();show(w);if(!w.length)toast('No unexplored places close to this route')};
  res.addEventListener('click',e=>{const li=e.target.closest('[data-add]');if(!li)return;const id=li.dataset.add;if(!TP.stops.includes(id)&&TP.stops.length<20)TP.stops.push(id);else if(TP.stops.length>=20)toast('A trip can have up to 20 stops');tpSave();kxDrawPlan()});
  B.querySelectorAll('[data-up]').forEach(b=>b.onclick=()=>{const i=+b.dataset.up;[TP.stops[i-1],TP.stops[i]]=[TP.stops[i],TP.stops[i-1]];tpSave();kxDrawPlan()});
  B.querySelectorAll('[data-dn]').forEach(b=>b.onclick=()=>{const i=+b.dataset.dn;[TP.stops[i+1],TP.stops[i]]=[TP.stops[i],TP.stops[i+1]];tpSave();kxDrawPlan()});
  B.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{TP.stops.splice(+b.dataset.rm,1);tpSave();kxDrawPlan()});
  if(plan){$('tpOrd').onclick=()=>{tpOrder();kxDrawPlan()};$('tpPack').onclick=()=>kxTab('pk');$('tpOff').onclick=()=>kxTab('of');$('tpPrint').onclick=()=>kxTab('pm');$('tpClr').onclick=()=>{if(confirm('Clear this trip?')){TP.stops=[];tpSave();kxDrawPlan()}};
    $('tpShare').onclick=async()=>{const txt=tpText();if(navigator.share){try{await navigator.share({title:TP.name,text:txt})}catch(e){if(e.name!=='AbortError')toast('Sharing failed')}}else{try{await navigator.clipboard.writeText(txt);toast('Plan copied')}catch(e){toast('Could not copy')}}}}}


// ----- 10. no signal and weak GPS: an offline check for the trip, and a position you can set by hand -----
const MPK='explored-ka-manual';let MANP=null;try{MANP=JSON.parse(localStorage.getItem(MPK))}catch(e){}
const manLL=()=>MANP&&isFinite(MANP.lo)&&isFinite(MANP.la)&&Date.now()-MANP.t<432e5?[MANP.lo,MANP.la]:null;   // good for 12 hours
function manSet(lo,la,name){MANP=name?{lo,la,name,t:Date.now()}:null;try{MANP?localStorage.setItem(MPK,JSON.stringify(MANP)):localStorage.removeItem(MPK)}catch(e){}}
function khManDraw(){const p=$('khMan');if(!p)return;const m=manLL();
  p.innerHTML=m?`Using your own position: <b>near ${esc(MANP.name)}</b> (set ${khAge(MANP.t)}). The Compass, Hills, Trail and trip planner use it too. <button class="btn sm" id="khManOff">Back to GPS</button>`:'If GPS is weak, pick the nearest town or village you can read on a sign. The app will use that as your position until you switch back, for up to 12 hours.';
  if(m)$('khManOff').onclick=()=>{manSet(0,0,null);khManDraw();khPaint()}}
function khManSearch(q){q=q.trim().toLowerCase();const out=[];if(q.length<2)return out;const o=khCur()||{lo:76.2,la:15},pt=[o.lo,o.la];
  for(const t of TWN)if(t.n.toLowerCase().includes(q))out.push({n:t.n,sub:'Town',ll:t.l,r:t.n.toLowerCase().startsWith(q)?0:1});
  if(VI)for(const r of VI)if(r[6].includes(q)){const tk=byId[r[1]];out.push({n:r[0],sub:'Village'+(tk?', '+tk.n+', '+tk.dt:''),ll:[r[2],r[3]],r:r[6].startsWith(q)?0:1});if(out.length>400)break}
  return out.map(x=>({...x,km:dkm(pt,x.ll)})).sort((a,b)=>a.r-b.r||a.km-b.km).slice(0,8)}
async function ofCached(u){try{return!!(await caches.match(u,{ignoreSearch:true}))}catch(e){return false}}   // app.js and styles.css are saved under a versioned address
function ofDistricts(){const s=new Set();for(const it of tpStops()){const d=byId[it.t]&&byId[it.t].dt;if(d)s.add(d)}const f=khLoadFix(),m=manLL(),p=m||(f&&[f.lo,f.la]);if(p){const d=elDistrict(p[0],p[1]);if(d)s.add(d)}return[...s].sort()}
const ofUrls=dn=>[...new Set(T.filter(t=>t.dt===dn).map(t=>vFile(t.id))),'south.json','terrain.png','terrnrm.jpg','hillh.json','mountains.json','hobli.json','forests.json','protected.json','roads.json','vindex.json','gindex.json','taluk_detail.json'];
async function ofSave(dns,needV,say){const urls=new Set();dns.forEach(d=>ofUrls(d).forEach(u=>urls.add(u)));if(needV){urls.add('vindex.json');urls.add('gindex.json')}
  const all=[...urls];let n=0;for(const u of all){try{const r=await fetch(u);await r.arrayBuffer()}catch(e){}n++;say(Math.round(n/all.length*100))}
  for(const d of dns)if(!OFF.includes(d))OFF.push(d);try{localStorage.setItem('explored-ka-offline',JSON.stringify(OFF))}catch(e){}
  try{await ensureVI()}catch(e){}}
// what each feature needs saved, so the Offline tab can say what will work with no signal
const OFGRP=[['Map and boundaries',['ka.json','base.json']],['Village search and names',['vindex.json','gindex.json']],['Hoblis',['hobli.json']],['Rivers, roads, forests and parks',['rivers.json','roads.json','forests.json','protected.json','mountains.json']],['River explorer',['riverdb.json','riverfeat.json','rivervil.json']],['History eras',['eras.json']],['Taste of the South',['food.json']],['Terrain and Hills',['elevation.json','terrain.png','hillh.json']],['Badges',['badgedata.json']],['District and taluk facts',['districts.json','taluks.json']],['This user guide',['docs/index.html']]];
async function ofCore(){const out=[];for(const[t,fs]of OFGRP){let ok=true;for(const f of fs)if(!(await ofCached(f))){ok=false;break}out.push([t,ok])}return out}
let OFSTOP=false;
async function ofAll(say){OFSTOP=false;try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
  const urls=[...new Set(T.map(t=>vFile(t.id)))].concat(['taluk_detail.json','ward_full.json']),todo=[];for(const u of urls)if(!(await ofCached(u)))todo.push(u);
  let n=0,fail=0;const q=todo.slice();
  const worker=async()=>{while(q.length&&!OFSTOP){const u=q.shift();try{const r=await fetch(u);if(!r.ok)throw 0;await r.arrayBuffer()}catch(e){fail++}n++;say(n,todo.length,fail)}};
  await Promise.all([worker(),worker(),worker()]);return{n,fail,total:todo.length,stopped:OFSTOP}}
async function kxDrawOff(){const B=$('kxB');B.innerHTML='<div class="kxc"><b>Checking what is saved…</b></div>';
  const core=await ofCore(),coreOk=core.every(x=>x[1]);let tilesN=0;for(const t of T)if(await ofCached(vFile(t.id)))tilesN++;
  const app=(await ofCached('index.html'))&&(await ofCached('app.js'))&&(await ofCached('styles.css'))&&(await ofCached('ka.json')),vil=!!VI||((await ofCached('vindex.json'))&&(await ofCached('gindex.json'))),dns=ofDistricts(),miss=dns.filter(d=>!OFF.includes(d)),total=3+dns.length,ready=(app?1:0)+(vil?1:0)+(coreOk?1:0)+(dns.length-miss.length);
  if(KXS.tab!=='of')return;
  const row=(ok,t,s)=>`<li class="ofr ${ok?'ok':'no'}"><span class="ofi" aria-hidden="true">${ok?'✓':'!'}</span><div><b>${esc(t)}</b><small>${esc(s)}</small></div></li>`;
  B.innerHTML=`<div class="kxc kxhero"><small>Ready for no signal?</small><b>${ready} of ${total}</b><span>${ready===total?'Everything this trip needs is saved on your phone':'Save the missing parts while you still have internet'}</span></div>
  <div class="kxc"><b>What is on your phone</b><ul class="kxl">${row(app,'The app and Karnataka map',app?'Works with no signal':'Open the app once with internet so it saves itself')}${core.map(([t,ok])=>row(ok,t,ok?'Works with no signal':'Saves itself a few seconds after the app first loads with internet')).join('')}${row(vil,'Village names',vil?'Saved, so Where am I can name villages':'Needed to name villages with no signal (about 3 MB)')}
  ${dns.length?dns.map(d=>row(OFF.includes(d),d+' district',OFF.includes(d)?'Taluks, villages and roads saved':'Not saved yet')).join(''):'<li><div><b>No trip districts yet</b><small>Add stops in the Plan tab, or save a position, and the districts you need show here.</small></div></li>'}</ul>
  <div class="kxrow"><button class="btn vi" id="ofGo"${ready===total?' disabled':''}>${ready===total?'All saved':'Save what is missing'}</button></div><p class="kxfn" id="ofSt">Saving uses mobile data, so use wifi if you can.</p></div>
  <div class="kxc"><b>All three states</b><p class="kxfn">${tilesN} of ${T.length} taluks have their village boundaries saved. Saving every village takes about 41 MB, so use wifi. After that, village maps, names and marking work anywhere with no signal.</p><div class="kxrow"><button class="btn vi" id="ofAll"${tilesN===T.length?' disabled':''}>${tilesN===T.length?'All villages saved':'Save all villages'}</button><button class="btn ghost" id="ofStop" hidden>Stop</button></div><p class="kxfn" id="ofAllSt"></p></div>
  <div class="kxc"><b>What needs internet</b><ul class="kxl ofl"><li><div>Sending a backup to Google Drive and the Open Google Drive button.</div></li><li><div>Google Maps links (they open the Google Maps app or site).</div></li><li><div>The first download of the app and its data, and installing it.</div></li><li><div>Everything else in the app works offline once the list above shows ticks.</div></li></ul></div>
  <div class="kxc"><b>No signal tips</b><ul class="kxl ofl"><li><div>GPS works with no internet and no SIM. Only maps and place names need saving, and that is what this tab does.</div></li><li><div>Open the app once at the start of the day, so everything is ready.</div></li><li><div>Switch on airplane mode with location on. It saves a lot of battery.</div></li><li><div>Text messages often get through where data does not. The Here tab writes a rescue text.</div></li></ul></div>
  <div class="kxrow"><button class="btn" id="ofHere">Where am I</button><button class="btn" id="ofPlan">Trip planner</button></div>`;
  $('ofHere').onclick=()=>kxTab('he');$('ofPlan').onclick=()=>kxTab('tp');
  $('ofAll').onclick=async()=>{if(!navigator.onLine){toast('You are offline. Connect to save the villages.');return}const b=$('ofAll'),st=$('ofAllSt'),sp=$('ofStop');b.disabled=true;sp.hidden=false;sp.onclick=()=>{OFSTOP=true};
    const r=await ofAll((n,tot,f)=>{st.textContent='Saving '+n+' of '+tot+' files'+(f?' ('+f+' failed)':'')+'…'});toast(r.stopped?'Stopped. Tap again to carry on where it left off':r.fail?r.fail+' files could not be saved. Tap again to retry':'All villages saved for no-signal use');if(KXS.tab==='of')kxDrawOff()};
  if($('ofGo'))$('ofGo').onclick=async()=>{const b=$('ofGo');b.disabled=true;await ofSave(miss,!vil,p=>{$('ofSt').textContent='Saving '+p+'%'});toast('Saved for no-signal use');kxDrawOff()}}


// ----- 11. illustrated scenes for the themes, and a printable route map -----
const kiP=(d,f,o)=>`<path d="${d}" fill="${f}"${o!=null?` opacity="${o}"`:''}/>`;
const kiTree=(x,y,h,w,f,o)=>kiP(`M${x} ${y-h}L${x+w} ${y-h*.4}H${x-w}ZM${x} ${y-h*.7}L${x+w*1.3} ${y}H${x-w*1.3}Z`,f,o);
const kiWave=y=>`M0 ${y}Q15 ${y-6} 30 ${y}T60 ${y}T90 ${y}T120 ${y}T150 ${y}T180 ${y}T210 ${y}T240 ${y}V100H0Z`;
const kiPalm=(x,h,l,f)=>{const tx=x+l,ty=92-h;return`<path d="M${x} 94Q${x+l*1.6} ${92-h*.5} ${tx} ${ty}" stroke="${f}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M${tx} ${ty}Q${tx-12} ${ty-10} ${tx-22} ${ty-2}M${tx} ${ty}Q${tx-6} ${ty-16} ${tx-16} ${ty-14}M${tx} ${ty}Q${tx+8} ${ty-16} ${tx+18} ${ty-12}M${tx} ${ty}Q${tx+14} ${ty-10} ${tx+24} ${ty-1}" stroke="${f}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`};
const kiEl=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${f}"><ellipse cx="0" cy="-26" rx="26" ry="16"/><circle cx="27" cy="-34" r="11"/><path d="M34 -30Q43 -20 38 -4" stroke="${f}" stroke-width="6" stroke-linecap="round" fill="none"/><ellipse cx="21" cy="-31" rx="6" ry="9" fill="#fff" opacity=".2"/><rect x="-20" y="-16" width="8" height="18" rx="2"/><rect x="-6" y="-16" width="8" height="18" rx="2"/><rect x="8" y="-16" width="8" height="18" rx="2"/><rect x="18" y="-16" width="8" height="18" rx="2"/><path d="M-26 -30Q-34 -22 -32 -10" stroke="${f}" stroke-width="2" fill="none"/></g>`;
const kiAca=(x,y,w,f)=>`<path d="M${x} 94V${y}" stroke="${f}" stroke-width="3" fill="none"/><ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w/4}" fill="${f}"/>`;
const KI={
 forest:c=>`<circle cx="190" cy="30" r="12" fill="${c.gl}"/>`+kiP('M0 66Q30 44 62 58T124 52T184 60T240 46V100H0Z',c.g1,.35)+kiP('M0 78Q40 56 84 72T164 66T240 66V100H0Z',c.g1,.55)+[[18,92,28,8],[40,92,34,9],[64,94,24,7],[150,92,32,9],[176,94,38,10],[206,92,30,8],[228,94,22,7]].map(([x,y,h,w])=>kiTree(x,y,h,w,c.g1,.9)).join('')+kiP('M0 92Q60 86 120 92T240 90V100H0Z',c.g1),
 karnataka:c=>`<circle cx="120" cy="46" r="30" fill="${c.gl}" opacity=".55"/><rect x="0" y="84" width="240" height="16" fill="${c.gl}"/>`+kiP('M80 70A40 38 0 0 1 160 70Z',c.g1)+`<rect x="76" y="68" width="88" height="32" fill="${c.g1}"/>`+[66,164].map(x=>`<rect x="${x}" y="52" width="10" height="48" fill="${c.g1}"/>`+kiP(`M${x-1} 52A6 6 0 0 1 ${x+11} 52Z`,c.g1)).join('')+`<rect x="119" y="26" width="2" height="8" fill="${c.g1}"/><circle cx="120" cy="25" r="2.5" fill="${c.g1}"/>`+[92,113,134].map(x=>kiP(`M${x} 100V88A7 7 0 0 1 ${x+14} 88V100Z`,c.gl,.9)).join(''),
 water:c=>`<circle cx="62" cy="36" r="12" fill="${c.gl}"/>`+kiP('M0 58Q40 38 92 56T186 52T240 56V100H0Z',c.g1,.3)+[[58,52,8],[55,58,14],[52,64,20]].map(([x,y,w],i)=>`<rect x="${x}" y="${y}" width="${w}" height="2.5" rx="1" fill="${c.gl}" opacity="${.7-i*.1}"/>`).join('')+kiP(kiWave(68),'#fff',.18)+kiP(kiWave(79),c.g1,.35)+kiP(kiWave(90),c.g1,.6)+kiP('M146 74Q160 90 180 74Z',c.a)+`<circle cx="160" cy="66" r="3.5" fill="${c.g1}"/><path d="M164 68L178 82" stroke="${c.g1}" stroke-width="2" stroke-linecap="round"/>`,
 hills:c=>`<circle cx="176" cy="56" r="20" fill="${c.a}" opacity=".9"/>`+kiP('M0 64L28 40L50 58L84 32L122 60L150 44L190 62L222 38L240 52V100H0Z',c.g1,.3)+kiP('M0 78L36 56L66 74L104 50L146 76L186 58L240 78V100H0Z',c.g1,.55)+`<rect x="0" y="62" width="240" height="8" fill="#fff" opacity=".22"/>`+kiP('M0 92L30 78L60 90L96 74L140 92L190 80L240 90V100H0Z',c.g1,.9)+`<path d="M96 74V62" stroke="${c.g1}" stroke-width="1.6"/>`+kiP('M96 62L107 65L96 68Z',c.a),
 wildlife:c=>`<circle cx="46" cy="44" r="18" fill="${c.gl}" opacity=".85"/>`+kiAca(206,62,24,c.g1)+kiAca(20,70,16,c.g1)+kiEl(112,90,1,c.g1)+kiEl(176,91,.6,c.g1)+kiP('M0 92Q60 88 120 92T240 90V100H0Z',c.g1),
 heritage:c=>`<circle cx="214" cy="26" r="13" fill="${c.gl}"/>`+kiP('M0 74Q50 56 110 72T240 68V100H0Z',c.g1,.35)+[30,66,102,138,174].map(x=>`<rect x="${x}" y="52" width="10" height="38" fill="${c.g1}" opacity=".88"/><rect x="${x-3}" y="47" width="16" height="6" fill="${c.g1}"/><rect x="${x-2}" y="88" width="14" height="6" fill="${c.g1}"/>`).join('')+`<rect x="20" y="38" width="176" height="9" fill="${c.g1}"/><rect x="14" y="32" width="188" height="6" fill="${c.g1}" opacity=".8"/><ellipse cx="218" cy="88" rx="15" ry="9" fill="${c.g1}" opacity=".85"/><ellipse cx="230" cy="92" rx="10" ry="6" fill="${c.g1}" opacity=".85"/>`+kiP('M0 94H240V100H0Z',c.g1),
 coffee:c=>`<circle cx="60" cy="30" r="11" fill="${c.gl}" opacity=".9"/>`+kiP('M0 62Q60 40 120 58T240 52V100H0Z',c.g1,.4)+kiP('M0 76Q70 56 130 72T240 66V100H0Z',c.g1,.65)+[0,1,2].map(i=>`<path d="M0 ${80+i*5}Q70 ${62+i*5} 130 ${76+i*5}T240 ${70+i*5}" stroke="#fff" stroke-opacity=".3" stroke-width="1.4" fill="none" stroke-dasharray="2 3"/>`).join('')+kiP('M0 97Q80 88 140 96T240 92V100H0Z',c.g1)+`<g transform="translate(180 50)"><path d="M0 8H26V22Q26 34 13 34Q0 34 0 22Z" fill="${c.gl}"/><path d="M26 12Q38 12 36 21Q34 28 24 26" stroke="${c.gl}" stroke-width="3" fill="none"/><path d="M7 4Q3 -2 7 -8M16 4Q12 -2 16 -8" stroke="#fff" stroke-opacity=".7" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>`,
 coast:c=>kiP('M98 62A22 22 0 0 1 142 62Z',c.gl)+`<rect x="0" y="62" width="240" height="38" fill="${c.g1}" opacity=".35"/><rect x="108" y="66" width="24" height="2.5" fill="${c.gl}" opacity=".7"/><rect x="112" y="71" width="16" height="2.5" fill="${c.gl}" opacity=".6"/><rect x="116" y="76" width="8" height="2.5" fill="${c.gl}" opacity=".5"/><path d="M10 74q6-3 12 0t12 0M156 80q6-3 12 0t12 0M64 86q6-3 12 0t12 0" stroke="#fff" stroke-opacity=".5" fill="none" stroke-width="1.5"/>`+kiP('M168 63H192L188 69H172Z',c.g1)+kiP('M180 61V41L192 59Z','#fff',.9)+kiP('M178 61V47L169 59Z','#fff',.7)+kiP('M0 92Q60 84 130 92T240 88V100H0Z',c.g1)+kiPalm(30,42,-2,c.g1)+kiPalm(212,38,6,c.g1),
 anime:c=>{const star=(x,y,r)=>`<path d="M${x} ${y-r}Q${x+r*.18} ${y-r*.18} ${x+r} ${y}Q${x+r*.18} ${y+r*.18} ${x} ${y+r}Q${x-r*.18} ${y+r*.18} ${x-r} ${y}Q${x-r*.18} ${y-r*.18} ${x} ${y-r}Z" fill="${c.gl}"/>`,
   blossom=(x,y,r,o)=>[0,72,144,216,288].map(g=>`<ellipse cx="${x}" cy="${y-r*.9}" rx="${r*.62}" ry="${r}" fill="#ffd3e6" opacity="${o}" transform="rotate(${g} ${x} ${y})"/>`).join('')+`<circle cx="${x}" cy="${y}" r="${r*.28}" fill="${c.gl}"/>`;
   return`<circle cx="178" cy="36" r="22" fill="${c.gl}" opacity=".9"/><circle cx="178" cy="36" r="22" fill="none" stroke="${c.g1}" stroke-width="1.4" opacity=".55"/>`
   +star(34,20,4)+star(92,12,3)+star(126,30,2.4)+star(26,50,2.2)+star(222,66,2.6)
   +kiP('M0 68L30 48L52 63L88 38L126 64L160 46L198 66L240 42V100H0Z',c.g1,.34)+kiP('M0 82L38 64L72 79L114 57L152 80L192 64L240 84V100H0Z',c.g1,.6)
   +`<path d="M0 82L38 64L72 79L114 57L152 80L192 64L240 84" fill="none" stroke="${c.g1}" stroke-width="1.5" stroke-linejoin="round"/>`+kiP('M0 94Q60 88 120 93T240 91V100H0Z',c.g1)
   +`<path d="M240 4C212 14 196 24 170 22C156 20 146 26 136 34" fill="none" stroke="${c.g1}" stroke-width="2.4" stroke-linecap="round"/><path d="M200 18C196 30 190 38 180 44" fill="none" stroke="${c.g1}" stroke-width="1.8" stroke-linecap="round"/>`
   +blossom(214,10,4.6,.95)+blossom(190,24,4,.95)+blossom(170,23,3.4,.9)+blossom(150,30,3,.9)+blossom(182,44,3.2,.9)+blossom(137,34,2.6,.85)
   +[[120,50,2.2],[98,66,1.8],[60,40,1.8]].map(([px,py,r])=>`<ellipse cx="${px}" cy="${py}" rx="${r}" ry="${r*.6}" fill="#ffd3e6" transform="rotate(-30 ${px} ${py})"/>`).join('')},
 temple:c=>{let o='';const tiers=[70,58,46,34,22];tiers.forEach((w,i)=>{const y=92-13*i;o+=kiP(`M${120-w/2} ${y}H${120+w/2}L${120+w/2-3} ${y-13}H${120-w/2+3}Z`,c.g1)+`<rect x="${120-w/2+3}" y="${y-5}" width="${w-6}" height="2" fill="${c.a}"/>`});
  o+=kiP('M120 27L116 18H124Z',c.g1)+`<circle cx="120" cy="15" r="2.5" fill="${c.a}"/>`;
  const garland=(x0,x1,xm)=>{let s='';for(let i=0;i<=12;i++){const t=i/12,x=(1-t)*(1-t)*x0+2*(1-t)*t*xm+t*t*x1,y=(1-t)*(1-t)*30+2*(1-t)*t*86+t*t*42;s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2" fill="${i%2?c.gl:c.a}"/>`}return s};
  return`<circle cx="120" cy="50" r="40" fill="${c.gl}" opacity=".3"/>`+o+garland(0,86,44)+garland(240,154,196)+kiP('M0 92H240V100H0Z',c.g1)}
};
const kiDark=()=>{const r=document.documentElement.dataset.theme;return r?r==='dark':!!(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)};
const kiCol=(t,dark)=>({g1:t.g1,g2:t.g2,gl:t.gl,a:t.vi2[dark?1:0]});
const kiDeep=(h,k)=>'#'+[1,3,5].map(j=>Math.round(parseInt(h.slice(j,j+2),16)*(1-k)).toString(16).padStart(2,'0')).join('');
const kiHero=()=>{const c=kiCol(KT.cur(),kiDark());c.g1=kiDeep(c.g1,.5);return c};
const kiSvg=(id,c,cls)=>`<svg class="${cls||'kisc'}" viewBox="0 0 240 100" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">${(KI[id]||KI.forest)(c)}</svg>`;

// ---- printable route map (A4, drawn as one SVG so the same picture prints, saves as PDF or saves as an image) ----
const PMK='explored-ka-printmap';let PMS={scope:'route',ink:'full',emerg:'off',look:'modern'};try{const x=JSON.parse(localStorage.getItem(PMK));if(x&&typeof x==='object')PMS={...PMS,...x}}catch(e){}
const pmSave=()=>{try{localStorage.setItem(PMK,JSON.stringify(PMS))}catch(e){}};
const PMDAY=['#d4440f','#0b6b5d','#5b2a86','#0a62a8','#b4761a','#a3123f','#2f6b1c','#38406e'];
const pmFmt=(v,d)=>(+v.toFixed(d))+'';
function pmBuild(plan){
  const W=1000,H=1414,M=40,full=PMS.ink==='full',th=KT.cur(),c=kiCol(th,false),FW=920;
  // the Treasure map look: old parchment, sepia ink, a dotted trail and a red X on the last stop
  const tr=PMS.look==='treasure',an=PMS.look==='anime';
  const K=tr?{sea:'#dcc590',land:'#f3e4bb',lake:'#bda97d',lakeS:'#9c8760',dist:'#a98f5f',distT:'#98804f',river:'#6c8586',txt:'#3a2714',txt2:'#5a4228',txt3:'#745a38',halo:'#f3e4bb',frame:'#3a2714',rail:'#6b5438',grat:'#9d8657',gratT:'#7d6842',head:'#3a2714',pin:'#3a2714',red:'#8e1b1b',card:'#f6ebcb',page:'#efdcae'}
   :an?{sea:'#c6e9ff',land:'#fff7ea',lake:'#9fdcff',lakeS:'#4f8fd0',dist:'#ffffff',distT:'#8d79bd',river:'#3fa9f5',txt:'#2b1d3f',txt2:'#4b3472',txt3:'#6e5a99',halo:'#ffffff',frame:'#2b1d3f',rail:'#9a86c4',grat:'#b9a7e0',gratT:'#7d69ad',head:'#3b2a73',pin:'#2b1d3f',red:'#ff4f87',card:'#ffffff',page:'#f6f0ff'}
   :{sea:full?'#e6eef2':'#fff',land:full?'#fffdf8':'#fff',lake:'#c4dfee',lakeS:'#9cc6dc',dist:'#cdc6b7',distT:'#b0a897',river:'#7fb6d6',txt:'#1b1b1b',txt2:'#444',txt3:'#666',halo:'#fff',frame:'#2a2a2a',rail:'#6b6b6b',grat:'#a89f8c',gratT:'#7d7566',head:th.g1,pin:'#222',red:'#d4440f',card:'#fff',page:'#fff'};
  const DAYC=tr?['#8e1b1b','#35502a','#4a2a5c','#1d4a68','#7a4a10','#6e1c3d','#2f4a18','#2a3260']:an?['#ff4f87','#ff9f43','#1fb5a6','#7a63e8','#2f8fe6','#d44fe0','#5cb82e','#f0625f']:PMDAY;
  const FONT=tr?'Palatino Linotype,Book Antiqua,Palatino,Georgia,serif':an?'Trebuchet MS,Segoe UI,Verdana,Arial,sans-serif':'Arial,Helvetica,sans-serif';
  const rose=(x,y,r)=>`<g transform="translate(${x} ${y})"><circle r="${(r*1.02).toFixed(1)}" fill="${K.card}" fill-opacity=".5" stroke="${K.frame}" stroke-width="1.2"/><circle r="${(r*.8).toFixed(1)}" fill="none" stroke="${K.frame}" stroke-width=".8" stroke-dasharray="1 3"/><path transform="rotate(45)" d="M0 ${-r*.82}L${r*.11} ${-r*.11}L${r*.82} 0L${r*.11} ${r*.11}L0 ${r*.82}L${-r*.11} ${r*.11}L${-r*.82} 0L${-r*.11} ${-r*.11}Z" fill="${K.txt3}"/><path d="M0 ${-r*1.12}L${r*.16} ${-r*.16}L${r*1.12} 0L${r*.16} ${r*.16}L0 ${r*1.12}L${-r*.16} ${r*.16}L${-r*1.12} 0L${-r*.16} ${-r*.16}Z" fill="${K.frame}"/><path d="M0 ${-r*1.12}L${r*.16} ${-r*.16}L0 0Z" fill="${K.red}"/><circle r="${r*.1}" fill="${K.card}"/><g font-size="13" font-style="italic" font-weight="700" fill="${K.txt}" text-anchor="middle"><text y="${-r*1.2}">N</text><text y="${r*1.2+10}">S</text><text x="${r*1.28}" y="5">E</text><text x="${-r*1.28}" y="5">W</text></g></g>`;
  const sparkle=(x,y,r,f)=>`<path d="M${x} ${y-r}Q${x+r*.16} ${y-r*.16} ${x+r} ${y}Q${x+r*.16} ${y+r*.16} ${x} ${y+r}Q${x-r*.16} ${y+r*.16} ${x-r} ${y}Q${x-r*.16} ${y-r*.16} ${x} ${y-r}Z" fill="${f}"/>`;
  const compA=(x,y)=>`<g transform="translate(${x} ${y})"><circle r="30" fill="#fff" fill-opacity=".9" stroke="${K.frame}" stroke-width="2.4"/><path d="M0 -26Q4 -4 26 0Q4 4 0 26Q-4 4 -26 0Q-4 -4 0 -26Z" fill="#ffd23f" stroke="${K.frame}" stroke-width="2" stroke-linejoin="round"/><circle r="4.5" fill="${K.red}" stroke="${K.frame}" stroke-width="1.4"/><text y="-36" text-anchor="middle" font-size="15" font-weight="800" fill="${K.frame}" paint-order="stroke" stroke="#fff" stroke-width="3.4">N</text></g>`;
  const tw=(s,fs)=>String(s).length*fs*.56;
  const clip=(s,fs,w)=>{s=String(s);const m=Math.max(4,Math.floor(w/(fs*.54)));return s.length>m?s.slice(0,m-1)+'…':s};
  // table blocks
  const blocks=[];let n=0;
  plan.days.forEach((d,i)=>{blocks.push({h:'day',i,d});d.legs.forEach(l=>blocks.push({h:'leg',l,n:l.to.back?0:++n,c:DAYC[i%DAYC.length]}))});
  const bh=b=>b.h==='day'?30:b.l.to.back?24:38,tot=blocks.reduce((a,b)=>a+bh(b),0),cols=blocks.length>7?2:1;
  let colA=blocks,colB=[];
  if(cols===2){let acc=0,cut=blocks.length;for(let i=0;i<blocks.length;i++){acc+=bh(blocks[i]);if(acc>=tot/2){cut=blocks[i].h==='day'?i:i+1;break}}colA=blocks.slice(0,cut);colB=blocks.slice(cut)}
  const sumH=a=>a.reduce((x,b)=>x+bh(b),0),tabH=Math.max(sumH(colA),sumH(colB))+38,colW=cols===2?440:FW;
  const emL=PMS.emerg==='on'&&wlHas()?wlPrint():[],ex=emL.length?emL.length*16+16:0;
  const hdrH=130,mapY=M+hdrH+16,tabY=H-M-58-ex-tabH,mapH=Math.max(420,tabY-14-mapY),mx=M,my=mapY,fw=FW,fh=mapH;
  // projection
  const kk=p=>[(p[0]-LON0)*KX,-(p[1]-LAT0)*KY];
  const pts=[];plan.days.forEach(d=>d.legs.forEach(l=>pts.push(l.from.ll,l.to.ll)));
  let lo0,lo1,la0,la1,pad;
  if(PMS.scope==='state'){lo0=73.9;lo1=80.5;la0=7.9;la1=18.55;pad=1.02}
  else{lo0=Math.min(...pts.map(p=>p[0]));lo1=Math.max(...pts.map(p=>p[0]));la0=Math.min(...pts.map(p=>p[1]));la1=Math.max(...pts.map(p=>p[1]));pad=1.34}
  const a=kk([lo0,la1]),b=kk([lo1,la0]),bw=Math.max(b[0]-a[0],45)*pad,bhh=Math.max(b[1]-a[1],45)*pad,cx=(a[0]+b[0])/2,cy=(a[1]+b[1])/2,sc=Math.min(fw/bw,fh/bhh);
  const X=p=>{const q=kk(p);return[mx+fw/2+(q[0]-cx)*sc,my+fh/2+(q[1]-cy)*sc]};
  const vloL=LON0+(cx-fw/2/sc)/KX,vloR=LON0+(cx+fw/2/sc)/KX,vlaT=LAT0-(cy-fh/2/sc)/KY,vlaB=LAT0-(cy+fh/2/sc)/KY;
  const inV=l=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const p of l){if(p[0]<x0)x0=p[0];if(p[0]>x1)x1=p[0];if(p[1]<y0)y0=p[1];if(p[1]>y1)y1=p[1]}return x1>=vloL&&x0<=vloR&&y1>=vlaB&&y0<=vlaT};
  const lineD=(l,close)=>{let o='',px=-1e9,py=-1e9;for(const p of l){const[x,y]=X(p);if(Math.abs(x-px)+Math.abs(y-py)<1.4)continue;o+=(o?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);px=x;py=y}return o&&close?o+'Z':o};
  const occ=[],free=(x,y,w,h)=>!occ.some(o=>x<o[0]+o[2]&&x+w>o[0]&&y<o[1]+o[3]&&y+h>o[1]),take=(x,y,w,h)=>occ.push([x,y,w,h]);
  const halo=`paint-order="stroke" stroke="${K.halo}" stroke-width="3.6" stroke-linejoin="round"`;
  const inF=(x,y,m)=>x>mx+m&&x<mx+fw-m&&y>my+m&&y<my+fh-m;
  const g=[];
  // ground
  g.push(`<rect x="${mx}" y="${my}" width="${fw}" height="${fh}" fill="${K.sea}"/>`);if(tr)g.push(`<rect x="${mx}" y="${my}" width="${fw}" height="${fh}" fill="url(#pmw)"/>`);
  if(an)g.push(`<path transform="translate(0 7)" d="${STATE.map(r=>lineD(r,1)).join('')}" fill="#2b1d3f" fill-opacity=".22"/>`);
  g.push(`<path d="${STATE.map(r=>lineD(r,1)).join('')}" fill="${K.land}" stroke="none"/>`);
  if(an){const PAS=['#ffe1ea','#e3f5d6','#fff0c4','#e6e2ff','#d6f1f1','#ffe7d1'];g.push(`<g stroke="none">${D.map((d,i)=>`<path fill="${PAS[i%PAS.length]}" d="${d.r.filter(r=>r.length>2&&inV(r)).map(r=>lineD(r,1)).join('')}"/>`).join('')}</g>`)}
  if(tr)g.push(`<path d="${STATE.map(r=>lineD(r,1)).join('')}" fill="none" stroke="${K.txt3}" stroke-opacity=".25" stroke-width="8" stroke-linejoin="round"/><path d="${STATE.map(r=>lineD(r,1)).join('')}" fill="none" stroke="${K.frame}" stroke-width="1.7" stroke-linejoin="round"/>`);
  // lakes, districts
  if(BASE&&BASE.lk)g.push(`<g fill="${K.lake}" stroke="${K.lakeS}" stroke-width=".6">${BASE.lk.filter(l=>l.r&&inV(l.r.flat?l.r.flat():l.r)).map(l=>`<path d="${l.r.map(r=>lineD(r,1)).join('')}"/>`).join('')}</g>`);
  g.push(`<g fill="none" stroke="${K.dist}" stroke-width="${an?2.2:.9}"${tr?' stroke-dasharray="3 3"':''}${an?' stroke-linejoin="round"':''}>${D.map(d=>d.r.filter(r=>r.length>2&&inV(r)).map(r=>`<path d="${lineD(r,1)}"/>`).join('')).join('')}</g>`);
  if(an)g.push(`<path d="${STATE.map(r=>lineD(r,1)).join('')}" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round" stroke-opacity=".75"/><path d="${STATE.map(r=>lineD(r,1)).join('')}" fill="none" stroke="${K.frame}" stroke-width="2.8" stroke-linejoin="round"/>`);
  // district names go under the rivers and roads, but are placed after the stops so pins do not cover them
  const dAt=g.push('')-1;
  // rivers, rail, highways
  const rk=sc<1.2?150:sc<3?60:20;
  g.push(`<g fill="none" stroke="${K.river}" stroke-linecap="round" stroke-linejoin="round">${RIV.filter(r=>r.km>=rk).map(r=>r.l.filter(inV).map(l=>`<path stroke-width="${r.km>=150?2.2:1.4}" d="${lineD(l)}"/>`).join('')).join('')}</g>`);
  if(BASE&&BASE.rl)g.push(`<path d="${BASE.rl.filter(inV).map(l=>lineD(l)).join('')}" fill="none" stroke="${K.rail}" stroke-width="1.1" stroke-dasharray="6 3"/>`);
  if(!tr&&BASE&&BASE.nh){const nh=BASE.nh.map(r=>({r,ls:r.l.filter(inV)})).filter(x=>x.ls.length);g.push(`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${nh.map(x=>x.ls.map(l=>lineD(l)).join('')).join('')}" stroke="#fff" stroke-width="${an?4:4.6}"/><path d="${nh.map(x=>x.ls.map(l=>lineD(l)).join('')).join('')}" stroke="${an?'#ffc65c':'#d98a1e'}" stroke-width="${an?2.2:2.4}"/></g>`)}
  // graticule
  let st=2;for(const s of[.05,.1,.25,.5,1,2])if((vloR-vloL)/s<=7){st=s;break}
  const gr=[],gt=[];
  for(let lo=Math.ceil(vloL/st)*st;lo<=vloR;lo+=st){const x=X([lo,vlaT])[0];gr.push('M'+x.toFixed(1)+' '+my+'V'+(my+fh));gt.push(`<text x="${(x+3).toFixed(1)}" y="${my+fh-5}">${pmFmt(lo,2)}°E</text>`)}
  for(let la=Math.ceil(vlaB/st)*st;la<=vlaT;la+=st){const y=X([vloL,la])[1];gr.push('M'+mx+' '+y.toFixed(1)+'H'+(mx+fw));gt.push(`<text x="${mx+4}" y="${(y-3).toFixed(1)}">${pmFmt(la,2)}°N</text>`)}
  g.push(`<path d="${gr.join('')}" fill="none" stroke="${K.grat}" stroke-width=".7" stroke-dasharray="1 5"/><g font-size="11" fill="${K.gratT}">${gt.join('')}</g>`);
  let nk=200;for(const k of[1,2,5,10,20,25,50,100,200])if(k*sc>=100&&k*sc<=250){nk=k;break}
  if(tr)take(mx+fw-104,my+28,90,92);else if(an)take(mx+fw-86,my+16,68,86);else take(mx+fw-66,my+10,50,68);
  take(mx+10,my+fh-66,nk*sc+60,60);
  // route and numbers
  const route=[],mark=[],lab=[],dist=[];
  plan.days.forEach((d,di)=>{const col=DAYC[di%DAYC.length];d.legs.forEach(l=>{const p=X(l.from.ll),q=X(l.to.ll);
    route.push(tr?'':`<path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}" stroke="${K.halo}" stroke-width="${an?10.5:8}" stroke-linecap="round"/>`,`<path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}" stroke="${col}" stroke-width="${tr?4.4:an?5.5:4}" stroke-linecap="round" stroke-dasharray="${tr?(l.to.back?'1 10':'1 8'):an?(l.to.back?'0.1 12':'0.1 9'):(l.to.back?'9 6':'0')}"/>`);
    const len=Math.hypot(q[0]-p[0],q[1]-p[1]);if(len>46){const mxp=(p[0]+q[0])/2,myp=(p[1]+q[1])/2,ang=Math.atan2(q[1]-p[1],q[0]-p[0])*180/Math.PI;route.push(`<path transform="translate(${mxp.toFixed(1)} ${myp.toFixed(1)}) rotate(${ang.toFixed(1)})" d="M6 0L-5 -6V6Z" fill="${col}" stroke="${K.halo}" stroke-width="1.5" stroke-linejoin="round"/>`);
      if(len>130)dist.push({p,q,len,col,s:Math.round(l.km)+' km'})}})});
  // stop markers first, so they keep their labels
  const pin=s=>{const last=s.num===plan.n,x=s.x.toFixed(1),y=s.y.toFixed(1);return`<g transform="translate(${x} ${y})"><ellipse cx="0" cy="2" rx="9" ry="3.2" fill="#2b1d3f" fill-opacity=".28"/><path d="M0 0C-5-10-15-15-15-26A15 15 0 1 1 15-26C15-15 5-10 0 0Z" fill="${s.col}" stroke="${K.frame}" stroke-width="2.4" stroke-linejoin="round"/><circle cy="-26" r="10.5" fill="#fff" stroke="${K.frame}" stroke-width="1.6"/><text y="${s.num>9?-21.6:-21}" text-anchor="middle" font-size="${s.num>9?12:14}" font-weight="800" fill="${K.frame}">${s.num}</text>${last?'<g transform="translate(11 -37) rotate(14)">'+sparkle(0,0,11,'#ffd23f').replace('<path','<path stroke="#2b1d3f" stroke-width="1.8" stroke-linejoin="round"')+'</g>':''}</g>`};
  const stopPts=[];let sn=0;const startNm=tpStartName()==='your location'?'Start':tpStartName();
  const s0=X(plan.days[0].legs[0].from.ll);stopPts.push({x:s0[0],y:s0[1],start:1,n:startNm});
  plan.days.forEach((d,di)=>d.legs.forEach(l=>{if(l.to.back)return;const q=X(l.to.ll);stopPts.push({x:q[0],y:q[1],n:l.to.n,num:++sn,col:DAYC[di%DAYC.length]})}));
  stopPts.forEach(s=>an&&!s.start?take(s.x-17,s.y-44,s.num===plan.n?42:34,58):take(s.x-15,s.y-15,30,30));
  stopPts.forEach(s=>{const fs=15,w=tw(s.n,fs)+4;let cands=an&&!s.start?[[s.x+21,s.y-14,'start'],[s.x-21-w,s.y-14,'start'],[s.x-w/2,s.y-50,'start'],[s.x-w/2,s.y+24,'start']]:[[s.x+19,s.y+5,'start'],[s.x-19-w,s.y+5,'start'],[s.x-w/2,s.y-21,'start'],[s.x-w/2,s.y+30,'start']];
    const more=[[s.x+14,s.y-18,'start'],[s.x+14,s.y+28,'start'],[s.x-14-w,s.y-18,'start'],[s.x-14-w,s.y+28,'start'],[s.x-w/2,s.y+48,'start'],[s.x+19,s.y+40,'start'],[s.x-19-w,s.y+40,'start']];cands=cands.concat(an&&!s.start?more.map(([x,y,a])=>[x,y-10,a]):more);const fits=([x,y])=>x>mx+3&&x+w<mx+fw-3&&y-fs>my+2&&y<my+fh-3;let pos=cands.find(c=>fits(c)&&free(c[0],c[1]-fs,w,fs+4))||cands.find(fits)||cands[0];take(pos[0],pos[1]-fs,w,fs+4);
    lab.push(`<text x="${pos[0].toFixed(1)}" y="${pos[1].toFixed(1)}" font-size="${fs}" font-weight="700"${tr?' font-style="italic"':''} fill="${K.txt}" ${halo}>${esc(s.n)}</text>`);
    mark.push(s.start?`<path d="M${s.x.toFixed(1)} ${(s.y-14).toFixed(1)}L${(s.x+14).toFixed(1)} ${s.y.toFixed(1)}L${s.x.toFixed(1)} ${(s.y+14).toFixed(1)}L${(s.x-14).toFixed(1)} ${s.y.toFixed(1)}Z" fill="${K.pin}" stroke="${K.halo}" stroke-width="2.5"/><text x="${s.x.toFixed(1)}" y="${(s.y+5).toFixed(1)}" text-anchor="middle" font-size="14" font-weight="700" fill="${K.halo}">S</text>`
      :an?pin(s):(tr&&s.num===plan.n?`<g transform="translate(${s.x.toFixed(1)} ${s.y.toFixed(1)})"><path d="M-13 -13L13 13M13 -13L-13 13" stroke="${K.halo}" stroke-width="11" stroke-linecap="round"/><path d="M-13 -13L13 13M13 -13L-13 13" stroke="${K.red}" stroke-width="6.5" stroke-linecap="round"/></g>`:`<circle cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="13" fill="${s.col}" stroke="${K.halo}" stroke-width="2.5"/><text x="${s.x.toFixed(1)}" y="${(s.y+5).toFixed(1)}" text-anchor="middle" font-size="${s.num>9?12:14}" font-weight="700" fill="${K.halo}">${s.num}</text>`))});
  // distances: slide along the line, on either side, until clear of names and pins
  dist.forEach(d=>{const{p,q,len}=d,nx=-(q[1]-p[1])/len,ny=(q[0]-p[0])/len,w=tw(d.s,12)+4,off=9+Math.abs(nx)*w/2+Math.abs(ny)*3;
    const at=(t,side)=>[p[0]+(q[0]-p[0])*t+nx*off*side,p[1]+(q[1]-p[1])*t+ny*off*side+4];
    let pos=null;for(const t of[.5,.38,.62,.26,.74]){for(const side of[1,-1]){const[x,y]=at(t,side);if(inF(x,y,w/2+3)&&free(x-w/2,y-11,w,15)){pos=[x,y];break}}if(pos)break}
    if(!pos)return;take(pos[0]-w/2,pos[1]-11,w,15);
    lab.push(`<text x="${pos[0].toFixed(1)}" y="${pos[1].toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700"${tr?' font-style="italic"':''} fill="${d.col}" ${halo}>${d.s}</text>`)});
  // towns: the big ones claim their place before district names, smaller ones fill what is left
  const tl=[],TS=[...TWN].sort((p,q)=>q.rank-p.rank),town=t=>{if(t.rank<(sc>5?1:sc>1.2?2:3))return;const[x,y]=X(t.l);if(!inF(x,y,12))return;const fs=11,w=tw(t.n,fs)+3,left=x+6+w>mx+fw-4,bx=left?x-10-w:x-4;if(!free(bx,y-fs,w+14,fs+6))return;take(bx,y-fs,w+14,fs+6);tl.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.8" fill="${K.txt2}" stroke="${K.halo}" stroke-width="1"/><text x="${(left?x-6:x+6).toFixed(1)}" y="${(y+4).toFixed(1)}"${left?' text-anchor="end"':''} font-size="${fs}"${tr?' font-style="italic"':''} fill="${K.txt2}" ${halo}>${esc(t.n)}</text>`)};
  TS.filter(t=>t.rank>=3).forEach(town);
  // district names: near the middle, nudged clear; left out where there is no room
  const onWay=[];plan.days.forEach(d=>d.legs.forEach(l=>{const p=X(l.from.ll),q=X(l.to.ll),m=Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/7)||1;for(let i=0;i<=m;i++)onWay.push([p[0]+(q[0]-p[0])*i/m,p[1]+(q[1]-p[1])*i/m])}));
  const crossed=(x,y,w,h)=>onWay.some(([px,py])=>px>x-3&&px<x+w+3&&py>y-3&&py<y+h+3);
  const dl=[];D.forEach(dd=>{let best=null;for(const r of dd.r)if(!best||r.length>best.length)best=r;if(!best)return;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const p of best){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}
    const[x,y]=X([(x0+x1)/2,(y0+y1)/2]);if(!inF(x,y,12))return;const nm=dd.n.toUpperCase(),w=nm.length*10.2;
    const spots=[[0,0],[0,-19],[0,19],[0,-36],[0,36],[-34,0],[34,0],[-34,22],[34,-22]].map(([ox,oy])=>[x+ox,y+oy]).filter(([a,b])=>a-w/2>=mx+4&&a+w/2<=mx+fw-4&&b-11>=my+4&&b<=my+fh-6&&free(a-w/2,b-11,w,15));
    const hit=spots.find(([a,b])=>!crossed(a-w/2,b-11,w,15))||spots[0];if(!hit)return;const[cx2,cy2]=hit;
      take(cx2-w/2,cy2-11,w,15);dl.push(`<text x="${cx2.toFixed(0)}" y="${cy2.toFixed(0)}" text-anchor="middle">${esc(nm)}</text>`)});
  g[dAt]=`<g font-size="12" fill="${K.distT}" letter-spacing="1.6" font-weight="700"${tr?' font-style="italic"':''}>${dl.join('')}</g>`;
  TS.filter(t=>t.rank<3).forEach(town);
  // highway numbers
  const hl=[];if(!tr&&!an&&BASE&&BASE.nh)BASE.nh.forEach(r=>{let best=null;for(const l of r.l){const vis=l.filter(p=>{const[x,y]=X(p);return inF(x,y,20)});if(vis.length&&(!best||vis.length>best.length))best=vis}if(!best)return;const[x,y]=X(best[Math.floor(best.length/2)]),w=tw(r.n,10)+8;if(!free(x-w/2,y-8,w,16))return;take(x-w/2,y-8,w,16);hl.push(`<rect x="${(x-w/2).toFixed(1)}" y="${(y-8).toFixed(1)}" width="${w.toFixed(1)}" height="16" rx="4" fill="#d98a1e" stroke="#fff" stroke-width="1.4"/><text x="${x.toFixed(1)}" y="${(y+4).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">${esc(r.n)}</text>`)});
  const dec=[];
  if(an){let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
    const inSt=(x,y)=>{const lo=LON0+(cx+(x-mx-fw/2)/sc)/KX,la=LAT0-(cy+(y-my-fh/2)/sc)/KY;let ins=false;for(const r of STATE){let o=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>la)!==(b[1]>la)&&lo<(b[0]-a[0])*(la-a[1])/(b[1]-a[1])+a[0])o=!o}if(o)ins=!ins}return{ins,lo}};
    let nT=0,nM=0,nC=0,nB=0;const cap=sc>2.2?14:sc>1.2?24:30;
    // shuffled spots, each kept well away from the last ones, so nothing bunches in a corner
    const spots=[],put=[];for(let gy=my+30;gy<my+fh-26;gy+=30)for(let gx=mx+26;gx<mx+fw-26;gx+=30)spots.push([gx+rnd()*22-11,gy+rnd()*22-11]);
    for(let i=spots.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[spots[i],spots[j]]=[spots[j],spots[i]]}
    const room=(x,y,d)=>!put.some(q=>Math.hypot(q[0]-x,q[1]-y)<d);
    for(const[x,y]of spots){const{ins,lo}=inSt(x,y);
      if(ins){if(lo<75.7&&nM<8&&room(x,y,84)&&free(x-18,y-26,36,32)){nM++;put.push([x,y]);take(x-18,y-26,36,32);dec.push(`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><path d="M-17 0L-3-22L5-10L9-17L19 0Z" fill="#9fc9a2" stroke="${K.frame}" stroke-width="1.6" stroke-linejoin="round"/><path d="M-3-22L-8-13L-3-15L1-11L5-10Z" fill="#fff" stroke="${K.frame}" stroke-width="1.2" stroke-linejoin="round"/></g>`)}
        else if(nT<cap&&room(x,y,88)&&free(x-9,y-22,18,26)){nT++;put.push([x,y]);take(x-9,y-22,18,26);dec.push(`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><rect x="-1.6" y="-6" width="3.2" height="7" fill="#8a5a3c" stroke="${K.frame}" stroke-width="1"/><circle cy="-13" r="8.5" fill="#8fd694" stroke="${K.frame}" stroke-width="1.6"/><circle cx="-3" cy="-15" r="2.2" fill="#fff" fill-opacity=".6"/></g>`)}}
      else if(lo<77&&x<mx+fw-70){if(nC<7&&room(x,y,96)&&free(x-26,y-14,52,24)){nC++;put.push([x,y]);take(x-26,y-14,52,24);dec.push(`<g fill="#fff" stroke="${K.frame}" stroke-width="1.5" fill-opacity=".95"><path d="M${(x-22).toFixed(1)} ${y.toFixed(1)}a9 9 0 0 1 9-9a11 11 0 0 1 20-3a9 9 0 0 1 11 12Z"/></g>`)}
        else if(nB<3&&room(x,y,110)&&free(x-16,y-26,32,34)){nB++;put.push([x,y]);take(x-16,y-26,32,34);dec.push(`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><path d="M-14 0H14L9 8H-9Z" fill="#ffd9a8" stroke="${K.frame}" stroke-width="1.5" stroke-linejoin="round"/><path d="M0-22V-1L12-3Z" fill="#fff" stroke="${K.frame}" stroke-width="1.5" stroke-linejoin="round"/><path d="M-3-18L-12-3H-3Z" fill="#ff9ec0" stroke="${K.frame}" stroke-width="1.5" stroke-linejoin="round"/><path d="M-16 12q4-3 8 0t8 0t8 0t8 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>`)}}}
    for(let i=0;i<14;i++){const x=mx+30+rnd()*(fw-60),y=my+24+rnd()*(fh-48);if(!inSt(x,y).ins&&free(x-8,y-8,16,16)){take(x-8,y-8,16,16);dec.push(sparkle(+x.toFixed(1),+y.toFixed(1),+(5+rnd()*4).toFixed(1),'#fff'))}}}
  g.push(...(an?['<g>'+dec.join('')+'</g>']:[]),`<g>${route.join('')}</g>`,`<g>${hl.join('')}</g>`,`<g>${tl.join('')}</g>`,`<g>${mark.join('')}</g>`,`<g>${lab.join('')}</g>`);
  // north arrow, scale bar
  g.push(tr?rose(mx+fw-60,my+74,28):an?compA(mx+fw-52,my+68):`<g transform="translate(${mx+fw-42} ${my+54})"><circle r="21" fill="#fff" fill-opacity=".92" stroke="#444" stroke-width="1.2"/><path d="M0 -15L7 9L0 4L-7 9Z" fill="#222"/><text y="-26" text-anchor="middle" font-size="14" font-weight="700" fill="#222">N</text></g>`);
  const bw2=nk*sc,sx0=mx+22,sy0=my+fh-44;
  g.push(`<g><rect x="${sx0-10}" y="${sy0-20}" width="${(bw2+54).toFixed(1)}" height="46" rx="6" fill="${K.card}" fill-opacity=".9"/><rect x="${sx0}" y="${sy0}" width="${bw2.toFixed(1)}" height="8" fill="${K.land}" stroke="${K.pin}" stroke-width="1.2"/><rect x="${sx0}" y="${sy0}" width="${(bw2/2).toFixed(1)}" height="8" fill="${K.pin}"/><g font-size="12" fill="${K.pin}"><text x="${sx0}" y="${sy0-5}" text-anchor="middle">0</text><text x="${(sx0+bw2).toFixed(1)}" y="${sy0-5}" text-anchor="middle">${nk} km</text><text x="${sx0}" y="${sy0+22}" font-size="10" fill="${K.txt3}">Straight-line distance</text></g></g>`);
  // overview inset
  if(PMS.scope!=='state'){const sk=STATE.flat().map(kk),k0=[Math.min(...sk.map(p=>p[0])),Math.min(...sk.map(p=>p[1]))],k1=[Math.max(...sk.map(p=>p[0])),Math.max(...sk.map(p=>p[1]))],si=Math.min(104/(k1[0]-k0[0]),126/(k1[1]-k0[1])),iw=118,ih=150;
    const spots=[[mx+fw-iw-12,my+fh-ih-12],[mx+12,my+12]],sp=spots.find(([x,y])=>free(x,y,iw,ih));
    if(sp){const[ix,iy]=sp,ox=ix+(iw-(k1[0]-k0[0])*si)/2,oy=iy+16+(ih-24-(k1[1]-k0[1])*si)/2,P2=p=>{const q=kk(p);return[ox+(q[0]-k0[0])*si,oy+(q[1]-k0[1])*si]};
      const sd=STATE.map(r=>'M'+r.map(p=>P2(p).map(v=>v.toFixed(1)).join(' ')).join('L')+'Z').join(''),r0=P2([vloL,vlaT]),r1=P2([vloR,vlaB]);
      g.push(`<g><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" rx="6" fill="${K.card}" fill-opacity=".94" stroke="${K.frame}" stroke-width="1"/><text x="${ix+iw/2}" y="${iy+13}" text-anchor="middle" font-size="11" font-weight="700" fill="${K.txt}">KARNATAKA</text><path d="${sd}" fill="${tr?'#e6d3a0':an?'#ffe1ea':'#e9e3d4'}" stroke="${tr?K.txt3:an?K.frame:'#6b645a'}" stroke-width=".9"/><rect x="${Math.max(ix+2,r0[0]).toFixed(1)}" y="${Math.max(iy+16,r0[1]).toFixed(1)}" width="${Math.max(5,r1[0]-r0[0]).toFixed(1)}" height="${Math.max(5,r1[1]-r0[1]).toFixed(1)}" fill="${K.red}" fill-opacity=".18" stroke="${K.red}" stroke-width="1.6"/></g>`)}}
  // header
  const title=TP.name||'My trip',tfs=Math.max(24,Math.min(44,470/(title.length*.58))),sub=`${plan.n} ${plan.n===1?'stop':'stops'} · about ${Math.round(plan.tkm)} km · ${plan.days.length} ${plan.days.length===1?'day':'days'}`,sub2=`From ${startNm} · travelling in ${TMN[TP.month]}`;
  const hd=`<defs><linearGradient id="pmg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${th.g1}"/><stop offset="1" stop-color="${th.g2}"/></linearGradient><clipPath id="pmh"><rect x="${M}" y="${M}" width="${FW}" height="${hdrH}" rx="18"/></clipPath><clipPath id="pmc"><rect x="${mx}" y="${my}" width="${fw}" height="${fh}"/></clipPath></defs>`
    +(full?`<rect x="${M}" y="${M}" width="${FW}" height="${hdrH}" rx="18" fill="url(#pmg)"/>`:`<rect x="${M}" y="${M+hdrH-4}" width="${FW}" height="4" rx="2" fill="${th.g2}"/>`)
    +`<g clip-path="url(#pmh)"><svg x="${M+430}" y="${M}" width="490" height="${hdrH}" viewBox="0 0 240 100" preserveAspectRatio="xMaxYMax slice">${KI[th.id](c)}</svg></g>`
    +`<text x="${M+30}" y="${M+54}" font-size="${tfs.toFixed(0)}" font-weight="700" fill="${full?'#fff':th.g1}">${esc(title)}</text><text x="${M+30}" y="${M+84}" font-size="19" fill="${full?'#fff':'#333'}">${esc(sub)}</text><text x="${M+30}" y="${M+110}" font-size="15" fill="${full?'#fff':'#555'}" fill-opacity=".9">${esc(sub2)}</text>`;
  const hdT=`<defs><clipPath id="pmc"><rect x="${mx}" y="${my}" width="${fw}" height="${fh}"/></clipPath>`
    +`<pattern id="pmw" width="26" height="16" patternUnits="userSpaceOnUse"><path d="M2 9q3-4 6 0t6 0t6 0" fill="none" stroke="${K.txt3}" stroke-opacity=".42" stroke-width="1"/></pattern>`
    +`<filter id="pmn" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="11"/><feColorMatrix values="0 0 0 0 .32  0 0 0 0 .22  0 0 0 0 .08  0 0 0 .55 -.12"/><feComposite in2="SourceAlpha" operator="in"/></filter>`
    +`<radialGradient id="pmv" cx="50%" cy="50%" r="72%"><stop offset=".55" stop-color="#6b4416" stop-opacity="0"/><stop offset="1" stop-color="#6b4416" stop-opacity=".42"/></radialGradient></defs>`
    +`<rect x="${M}" y="${M}" width="${FW}" height="${hdrH}" rx="6" fill="${K.card}" fill-opacity=".55" stroke="${K.frame}" stroke-width="2.4"/><rect x="${M+7}" y="${M+7}" width="${FW-14}" height="${hdrH-14}" rx="3" fill="none" stroke="${K.frame}" stroke-width=".9"/>`
    +`<text x="${M+FW/2}" y="${M+62}" text-anchor="middle" font-size="${Math.max(28,Math.min(56,800/(title.length*.55))).toFixed(0)}" font-style="italic" font-weight="700" fill="${K.txt}">${esc(title)}</text>`
    +`<path d="M${M+FW/2-150} ${M+76}h110M${M+FW/2+40} ${M+76}h110" stroke="${K.frame}" stroke-width="1.2"/><path d="M${M+FW/2} ${M+70}l6 6l-6 6l-6-6Z" fill="${K.red}"/>`
    +`<text x="${M+FW/2}" y="${M+98}" text-anchor="middle" font-size="17" font-style="italic" fill="${K.txt2}">${esc(sub)}</text><text x="${M+FW/2}" y="${M+116}" text-anchor="middle" font-size="13" fill="${K.txt3}">${esc(sub2)}</text>`;
  const hdA=`<defs><linearGradient id="pmg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b2a73"/><stop offset="1" stop-color="#ff7fb5"/></linearGradient><clipPath id="pmh"><rect x="${M}" y="${M}" width="${FW}" height="${hdrH}" rx="22"/></clipPath><clipPath id="pmc"><rect x="${mx}" y="${my}" width="${fw}" height="${fh}" rx="16"/></clipPath><pattern id="pmd" width="34" height="34" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="2.4" fill="#ff7fb5" fill-opacity=".22"/><circle cx="23" cy="23" r="1.6" fill="#7a63e8" fill-opacity=".2"/></pattern></defs>`
    +`<rect x="${M+4}" y="${M+7}" width="${FW}" height="${hdrH}" rx="22" fill="#2b1d3f" fill-opacity=".28"/><rect x="${M}" y="${M}" width="${FW}" height="${hdrH}" rx="22" fill="url(#pmg)"/>`
    +`<g clip-path="url(#pmh)"><svg x="${M+430}" y="${M}" width="490" height="${hdrH}" viewBox="0 0 240 100" preserveAspectRatio="xMaxYMax slice">${KI.anime({...c,gl:'#ffe27a'})}</svg></g>`
    +`<rect x="${M}" y="${M}" width="${FW}" height="${hdrH}" rx="22" fill="none" stroke="${K.frame}" stroke-width="3.4"/><rect x="${M+6}" y="${M+6}" width="${FW-12}" height="${hdrH-12}" rx="17" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.4"/>`
    +`<text x="${M+30}" y="${M+56}" font-size="${Math.max(26,Math.min(46,470/(title.length*.6))).toFixed(0)}" font-weight="800" font-style="italic" fill="#fff" paint-order="stroke" stroke="#2b1d3f" stroke-width="6" stroke-linejoin="round">${esc(title)}</text><text x="${M+30}" y="${M+86}" font-size="19" font-weight="700" fill="#fff" paint-order="stroke" stroke="#2b1d3f" stroke-width="4" stroke-linejoin="round">${esc(sub)}</text><text x="${M+30}" y="${M+110}" font-size="15" font-weight="700" fill="#ffe9f3" paint-order="stroke" stroke="#2b1d3f" stroke-width="3.4" stroke-linejoin="round">${esc(sub2)}</text>`;
  // table
  const tb=[`<text x="${M}" y="${tabY+16}" font-size="16" font-weight="700" fill="${K.head}" letter-spacing="1">STOPS, DISTANCES AND COORDINATES</text>`];
  const drawCol=(list,x0)=>{let y=tabY+38;list.forEach(bk=>{
    if(bk.h==='day'){const col=DAYC[bk.i%DAYC.length];tb.push(`<text x="${x0}" y="${y+14}" font-size="17" font-weight="700" fill="${col}">Day ${bk.i+1}</text><text x="${x0+62}" y="${y+14}" font-size="13" fill="${K.txt3}">about ${esc(tpH(bk.d.drive))} driving</text><rect x="${x0}" y="${y+21}" width="${colW-10}" height="2" fill="${col}" fill-opacity=".5"/>`)}
    else{const l=bk.l,it=l.to.it;
      if(l.to.back)tb.push(`<text x="${x0+4}" y="${y+15}" font-size="13" fill="${K.txt2}">Back to ${esc(l.to.n)} · about ${Math.round(l.km)} km, ${esc(tpH(l.h))}</text>`);
      else{const ok=it?tpOk(it,TP.month):null,ll=l.to.ll,info=(it?placeWhere(it)+' · ':'')+ll[1].toFixed(4)+'°N '+ll[0].toFixed(4)+'°E'+(ok===false?' · not ideal in '+TMN[TP.month]:'');
        tb.push(`<circle cx="${x0+11}" cy="${y+12}" r="10" fill="${bk.c}"/><text x="${x0+11}" y="${y+16.5}" text-anchor="middle" font-size="${bk.n>9?11:13}" font-weight="700" fill="${K.halo}">${bk.n}</text><text x="${x0+30}" y="${y+15}" font-size="15" font-weight="700" fill="${K.txt}">${esc(clip(l.to.n,15,colW-170))}</text><text x="${x0+colW-10}" y="${y+15}" text-anchor="end" font-size="13" fill="${K.txt2}">${Math.round(l.km)} km · ${esc(tpH(l.h))}</text><text x="${x0+30}" y="${y+31}" font-size="12" fill="${K.txt3}">${esc(clip(info,12,colW-44))}</text>`)}}
    y+=bh(bk)})};
  drawCol(colA,M);if(colB.length)drawCol(colB,M+480);
  // footer
  const eb=ex?`<rect x="${M}" y="${H-M-58-ex+4}" width="${FW}" height="${ex-8}" rx="6" fill="${tr?K.card:'#fff4f2'}" stroke="${K.red}"/>`+emL.map((l,i)=>`<text x="${M+10}" y="${H-M-58-ex+4+19+i*16}" font-size="12.5" font-weight="700" fill="#7a1d12">${esc(l)}</text>`).join(''):'';
  const ft=eb+`<rect x="${M}" y="${H-M-52}" width="${FW}" height="1.2" fill="${K.grat}"/><g font-size="11" fill="${K.txt3}"><text x="${M}" y="${H-M-34}">${tr?'Dotted lines show the order of the stops, not the road. The red X marks the last stop. Distances are estimates':an?'Dotted lines show the order of the stops, not the road. The gold star marks the last stop. Distances are estimates':'Straight lines show the order of the stops, not the road. Distances are estimates'} (straight line times 1.35) and times assume a typical speed.</text><text x="${M}" y="${H-M-19}">Check the road, permits, opening hours and weather before you go. ${tr?'Dashed brown lines are railways and the grey-green lines are rivers.':an?'Yellow lines are highways, dashed purple lines are railways, blue lines are rivers.':'Orange lines are highways, dashed grey lines are railways, blue are rivers.'}</text><text x="${M}" y="${H-M-4}" font-weight="700" fill="${K.head}">Explored Karnataka</text><text x="${M+FW}" y="${H-M-4}" text-anchor="end">Printed ${esc(new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}))}</text></g>`;
  // an uneven, torn edge and a worn, creased sheet; the same shapes every time
  let pageT='',overT='';
  if(tr){let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647,J=()=>4+rnd()*8;let ed='';
    for(let x=14;x<=W-14;x+=16)ed+=(ed?'L':'M')+x+' '+J().toFixed(1);for(let y=14;y<=H-14;y+=16)ed+='L'+(W-J()).toFixed(1)+' '+y;for(let x=W-14;x>=14;x-=16)ed+='L'+x+' '+(H-J()).toFixed(1);for(let y=H-14;y>=14;y-=16)ed+='L'+J().toFixed(1)+' '+y;ed+='Z';
    pageT=`<rect width="${W}" height="${H}" fill="#fff"/><path d="${ed}" fill="${K.page}"/><path d="${ed}" fill="url(#pmv)"/><path d="${ed}" fill="#000" filter="url(#pmn)" opacity=".55"/><path d="${ed}" fill="none" stroke="#6b4416" stroke-opacity=".5" stroke-width="2"/>`
      +`<g fill="none" stroke="#5a3b12" stroke-opacity=".16" stroke-width="1.3"><path d="M${W/2} 12V${H-12}M12 ${H/3}H${W-12}M12 ${H*2/3}H${W-12}"/></g><g fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1"><path d="M${W/2+2} 12V${H-12}M12 ${H/3+2}H${W-12}M12 ${H*2/3+2}H${W-12}"/></g>`;
    overT=`<rect x="${mx}" y="${my}" width="${fw}" height="${fh}" fill="#000" filter="url(#pmn)" opacity=".4"/><rect x="${mx}" y="${my}" width="${fw}" height="${fh}" fill="url(#pmv)" opacity=".7"/><rect x="${mx+5}" y="${my+5}" width="${fw-10}" height="${fh-10}" fill="none" stroke="${K.frame}" stroke-width=".9"/>`}
  if(an){let sd=23;const rnd=()=>(sd=sd*16807%2147483647)/2147483647,pet=[];for(let i=0;i<16;i++){const x=mx+20+rnd()*(fw-40),y=my+12+rnd()*(fh-24);if(free(x-8,y-8,16,16))pet.push(`<ellipse transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(rnd()*180).toFixed(0)})" rx="6" ry="3.4" fill="#ffb3d0" fill-opacity=".92" stroke="#ff7fb5" stroke-width=".8"/>`)}
    overT=`<g>${pet.join('')}</g><rect x="${mx+5}" y="${my+5}" width="${fw-10}" height="${fh-10}" rx="12" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2"/>`;pageT=`<rect width="${W}" height="${H}" fill="${K.page}"/><rect width="${W}" height="${H}" fill="url(#pmd)"/>`}
  return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="${FONT}">${tr||an?pageT:`<rect width="${W}" height="${H}" fill="#fff"/>`}${tr?hdT:an?hdA:hd}<g clip-path="url(#pmc)">${g.join('')}</g>${overT}<rect x="${mx}" y="${my}" width="${fw}" height="${fh}" rx="${an?16:0}" fill="none" stroke="${K.frame}" stroke-width="${an?3.6:2}"/>${tb.join('')}${ft}</svg>`}

function pmPrint(pages){const svg=[].concat(pages).join('');if(!isPro())return proOpen('Printing this');let d=$('pmPrint');if(!d){d=document.createElement('div');d.id='pmPrint';document.body.appendChild(d)}
  // the preview on screen is hidden while printing and uses the same ids: a copy that pointed at its clip paths and gradients would lose them
  d.innerHTML=svg.replace(/ id="([\w-]+)"/g,' id="$1-pr"').replace(/url\(#([\w-]+)\)/g,'url(#$1-pr)');
  const done=()=>{d.remove();removeEventListener('afterprint',done)};addEventListener('afterprint',done);setTimeout(()=>window.print(),60)}
async function pmImage(svg,fn){if(!isPro())return proOpen('Saving this picture');try{const img=new Image();await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
  const c=document.createElement('canvas');c.width=1654;c.height=2339;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);
  const file=await new Promise(r=>c.toBlob(b=>r(b&&new File([b],fn,{type:'image/png'})),'image/png'));
  if(file&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]})}catch(e){if(e.name!=='AbortError')toast('Sharing failed')}}
  else if(file){const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('Saved as a picture')}
 }catch(e){toast('Could not make the picture')}}
let PM_SVG='';
// ---------- "My Karnataka" poster: what you have explored, with your own photos ----------
const PSK='explored-ka-poster',PSMAX=8;let PST={look:'modern',title:'My Karnataka',pick:null},PMODE='route',PSSEQ=0,PSSVG='',PSOPEN=false;
try{const x=JSON.parse(localStorage.getItem(PSK));if(x&&typeof x==='object')PST={look:['modern','treasure','anime'].includes(x.look)?x.look:'modern',title:String(x.title||'My Karnataka').slice(0,30),book:String(x.book||'').slice(0,40),pick:Array.isArray(x.pick)?x.pick.filter(i=>typeof i==='string'):null}}catch(e){}
const psSave=()=>{try{localStorage.setItem(PSK,JSON.stringify(PST))}catch(e){}};
// every photo of every visit (the proof photo and the journal ones): one per place first, newest visit first, then the rest
const psPhotoIds=()=>{const lists=Object.keys(V).sort((a,b)=>(V[b].t||0)-(V[a].t||0)).map(photoKeys).filter(l=>l.length),out=[];
  for(let r=0;lists.some(l=>l.length>r);r++)for(const l of lists)if(l[r])out.push(l[r]);return out};
const psVisit=k=>k.split('#')[0];
const psPicked=all=>(PST.pick?PST.pick.filter(i=>all.includes(i)):all).slice(0,PSMAX);
const psDay=t=>t?new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'';
function psBuild(d){
  const W=1000,H=1414,M=40,FW=920,tr=PST.look==='treasure',an=PST.look==='anime',th=KT.cur(),s=d.s,n=d.photos.length;
  const K=tr?{page:'#efdcae',card:'#f6ebcb',ink:'#3a2714',ink2:'#5a4228',mute:'#745a38',land:'#f3e4bb',line:'#a98f5f',edge:'#3a2714',full:'#8e1b1b',part:'#d39a6a',sea:'#dcc590'}
   :an?{page:'#f6f0ff',card:'#ffffff',ink:'#2b1d3f',ink2:'#4b3472',mute:'#6e5a99',land:'#fff7ea',line:'#c9b8e8',edge:'#2b1d3f',full:'#ff4f87',part:'#ffc1d8',sea:'#c6e9ff'}
   :{page:'#ffffff',card:'#ffffff',ink:'#15201c',ink2:'#3f4d48',mute:'#66756f',land:'#eef1ef',line:'#cbd3cf',edge:'#2a2a2a',full:th.g1,part:th.g2,sea:'#eaf2f5'};
  const FONT=tr?"Palatino Linotype,Book Antiqua,Palatino,Georgia,'Noto Sans Kannada',serif":an?"Trebuchet MS,Segoe UI,Verdana,'Noto Sans Kannada',sans-serif":"Arial,Helvetica,'Noto Sans Kannada',sans-serif";
  const it=tr?' font-style="italic"':'';
  const clip=(v,fs,w)=>{v=String(v);const m=Math.max(4,Math.floor(w/(fs*.55)));return v.length>m?v.slice(0,m-1)+'…':v};
  const o=[];let defs='';
  const star=(x,y,r,f,st)=>`<path d="M${x} ${y-r}Q${x+r*.16} ${y-r*.16} ${x+r} ${y}Q${x+r*.16} ${y+r*.16} ${x} ${y+r}Q${x-r*.16} ${y+r*.16} ${x-r} ${y}Q${x-r*.16} ${y-r*.16} ${x} ${y-r}Z" fill="${f}"${st?` stroke="${st}" stroke-width="1.6"`:''}/>`;
  let sd=17;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
  // the sheet
  if(tr){let ed='';const J=()=>4+rnd()*8;for(let x=14;x<=W-14;x+=16)ed+=(ed?'L':'M')+x+' '+J().toFixed(1);for(let y=14;y<=H-14;y+=16)ed+='L'+(W-J()).toFixed(1)+' '+y;for(let x=W-14;x>=14;x-=16)ed+='L'+x+' '+(H-J()).toFixed(1);for(let y=H-14;y>=14;y-=16)ed+='L'+J().toFixed(1)+' '+y;ed+='Z';
    defs+=`<filter id="psn" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="11"/><feColorMatrix values="0 0 0 0 .32  0 0 0 0 .22  0 0 0 0 .08  0 0 0 .55 -.12"/><feComposite in2="SourceAlpha" operator="in"/></filter><radialGradient id="psv" cx="50%" cy="50%" r="72%"><stop offset=".55" stop-color="#6b4416" stop-opacity="0"/><stop offset="1" stop-color="#6b4416" stop-opacity=".42"/></radialGradient>`;
    o.push(`<rect width="${W}" height="${H}" fill="#fff"/><path d="${ed}" fill="${K.page}"/><path d="${ed}" fill="url(#psv)"/><path d="${ed}" fill="#000" filter="url(#psn)" opacity=".5"/><path d="${ed}" fill="none" stroke="#6b4416" stroke-opacity=".5" stroke-width="2"/>`)}
  else{o.push(`<rect width="${W}" height="${H}" fill="${K.page}"/>`);
    if(an){defs+=`<pattern id="psd" width="34" height="34" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="2.4" fill="#ff7fb5" fill-opacity=".22"/><circle cx="23" cy="23" r="1.6" fill="#7a63e8" fill-opacity=".2"/></pattern>`;o.push(`<rect width="${W}" height="${H}" fill="url(#psd)"/>`)}}
  // header: title, name and the headline figure
  const title=(d.title||PST.title).trim()||'My Karnataka',hh=170,who=[d.name,d.month].filter(Boolean).join(' · ');
  const tfs=w=>Math.max(30,Math.min(62,w/(title.length*.56))).toFixed(0);
  if(tr){o.push(`<rect x="${M}" y="${M}" width="${FW}" height="${hh}" rx="6" fill="${K.card}" fill-opacity=".55" stroke="${K.edge}" stroke-width="2.4"/><rect x="${M+7}" y="${M+7}" width="${FW-14}" height="${hh-14}" rx="3" fill="none" stroke="${K.edge}" stroke-width=".9"/>`)}
  else{defs+=`<linearGradient id="psg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${an?'#3b2a73':th.g1}"/><stop offset="1" stop-color="${an?'#ff7fb5':th.g2}"/></linearGradient><clipPath id="psh"><rect x="${M}" y="${M}" width="${FW}" height="${hh}" rx="22"/></clipPath>`;
    if(an)o.push(`<rect x="${M+4}" y="${M+7}" width="${FW}" height="${hh}" rx="22" fill="#2b1d3f" fill-opacity=".28"/>`);
    o.push(`<rect x="${M}" y="${M}" width="${FW}" height="${hh}" rx="22" fill="url(#psg)"/><g clip-path="url(#psh)"><svg x="${M+380}" y="${M}" width="540" height="${hh}" viewBox="0 0 240 100" preserveAspectRatio="xMaxYMax slice" opacity=".55">${KI[an?'anime':th.id](an?{...kiCol(th,false),gl:'#ffe27a'}:kiCol(th,false))}</svg></g>`);
    if(an)o.push(`<rect x="${M}" y="${M}" width="${FW}" height="${hh}" rx="22" fill="none" stroke="${K.edge}" stroke-width="3.4"/>`)}
  const hc=tr?K.ink:'#fff',ol=an?' paint-order="stroke" stroke="#2b1d3f" stroke-width="6" stroke-linejoin="round"':'',ol2=an?' paint-order="stroke" stroke="#2b1d3f" stroke-width="4" stroke-linejoin="round"':'';
  o.push(`<text x="${M+32}" y="${M+84}" font-size="${tfs(600)}" font-weight="800"${it} fill="${hc}"${ol}>${esc(title)}</text><text x="${M+32}" y="${M+122}" font-size="21" font-weight="700"${it} fill="${hc}"${ol2}>${esc(clip(who,21,600))}</text><text x="${M+32}" y="${M+150}" font-size="15" fill="${hc}"${ol2}>${esc(d.rank)}</text>`);
  const big=s.dists.size+' / 31';o.push(`<text x="${M+FW-32}" y="${M+100}" text-anchor="end" font-size="${Math.min(78,330/(big.length*.6)).toFixed(0)}" font-weight="800" fill="${tr?K.full:'#fff'}"${ol}>${esc(big)}</text><text x="${M+FW-32}" y="${M+134}" text-anchor="end" font-size="17" font-weight="700"${it} fill="${hc}"${ol2}>districts explored</text>`);
  // the figures
  const sy=M+hh+16,sh=86,st=[[s.vv.length.toLocaleString('en-IN'),'Villages'],[s.tt.size+' / 234','Taluks'],[d.pc+'%','Of the area'],[String(d.seen),'Places seen'],d.last||[String(d.badges),'Badges']],bw=(FW-4*12)/5;
  st.forEach(([v,l],i)=>{const x=M+i*(bw+12);o.push(`<rect x="${x.toFixed(1)}" y="${sy}" width="${bw.toFixed(1)}" height="${sh}" rx="${tr?5:14}" fill="${K.card}" fill-opacity="${tr?.6:1}" stroke="${an?K.edge:K.line}" stroke-width="${an?2.4:1.2}"/><text x="${(x+bw/2).toFixed(1)}" y="${sy+44}" text-anchor="middle" font-size="32" font-weight="800" fill="${K.ink}">${esc(v)}</text><text x="${(x+bw/2).toFixed(1)}" y="${sy+68}" text-anchor="middle" font-size="14"${it} fill="${K.mute}">${l}</text>`)});
  // the map: full width with no photos, otherwise on the left with the photos beside it
  const top=sy+sh+18,bot=H-M-54,mw=n?(n<=3?540:520):FW,mh=bot-top,mx=M;
  o.push(`<rect x="${mx}" y="${top}" width="${mw}" height="${mh}" rx="${tr?5:18}" fill="${K.sea}" fill-opacity="${tr?.55:1}" stroke="${K.edge}" stroke-width="${an?3:tr?1.6:0}"/>`);
  const pts=STATE.flat().map(p=>[(p[0]-LON0)*KX,-(p[1]-LAT0)*KY]);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const p of pts){if(p[0]<x0)x0=p[0];if(p[0]>x1)x1=p[0];if(p[1]<y0)y0=p[1];if(p[1]>y1)y1=p[1]}
  const sc=Math.min((mw-36)/(x1-x0),(mh-44)/(y1-y0)),ox=mx+(mw-(x1-x0)*sc)/2,oy=top+(mh-(y1-y0)*sc)/2;
  const X=p=>[ox+((p[0]-LON0)*KX-x0)*sc,oy+(-(p[1]-LAT0)*KY-y0)*sc];
  const line=(l,close)=>{let out='',px=-1e9,py=-1e9;for(const p of l){const[x,y]=X(p);if(Math.abs(x-px)+Math.abs(y-py)<1.1)continue;out+=(out?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);px=x;py=y}return out&&close?out+'Z':out};
  const area=rs=>rs.map(r=>line(r,1)).join(''),state=area(STATE);
  if(an)o.push(`<path transform="translate(0 8)" d="${state}" fill="#2b1d3f" fill-opacity=".22"/>`);
  o.push(`<path d="${state}" fill="${K.land}"/>`);
  const vt=T.filter(t=>s.vt.has(t.id)),pv=T.filter(t=>!s.vt.has(t.id)&&s.pv.has(t.id));
  o.push(`<path d="${pv.map(t=>area(t.r)).join('')}" fill="${K.part}" fill-opacity="${tr||an?.85:.42}"/><path d="${vt.map(t=>area(t.r)).join('')}" fill="${K.full}"/>`);
  if(d.units.length)o.push(`<path d="${d.units.map(u=>area(u.r)).join('')}" fill="${K.full}"/>`);
  o.push(`<path d="${T.map(t=>area(t.r)).join('')}" fill="none" stroke="${K.line}" stroke-width=".55" stroke-opacity=".8"/><path d="${D.map(x=>area(x.r.filter(r=>r.length>2))).join('')}" fill="none" stroke="${tr?K.ink2:an?K.ink2:'#8b9691'}" stroke-width="1.1" stroke-linejoin="round"${tr?' stroke-dasharray="4 3"':''}/><path d="${state}" fill="none" stroke="${K.edge}" stroke-width="${an?3:2}" stroke-linejoin="round"/>`);
  // a dot for every visited village or ward, so the small ones show
  o.push(`<g fill="${K.full}" stroke="${K.card}" stroke-width="1.6">${d.units.map(u=>{const[x,y]=X(u.l);return`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5"/>`}).join('')}</g>`);
  // names of the districts you have been to
  const occ=[],names=[];D.filter(x=>s.dists.has(x.n)).forEach(dd=>{let best=null;for(const r of dd.r)if(!best||r.length>best.length)best=r;if(!best)return;let a=1e9,b=-1e9,c=1e9,e=-1e9;for(const p of best){a=Math.min(a,p[0]);b=Math.max(b,p[0]);c=Math.min(c,p[1]);e=Math.max(e,p[1])}
    const[x,y]=X([(a+b)/2,(c+e)/2]),w=dd.n.length*8.2,fit=[0,-16,16,-32,32].find(dy=>x-w/2>mx+4&&x+w/2<mx+mw-4&&!occ.some(q=>x-w/2<q[0]+q[2]&&x+w/2>q[0]&&y+dy-11<q[1]+q[3]&&y+dy+3>q[1]));
    if(fit===undefined)return;occ.push([x-w/2,y+fit-11,w,14]);names.push(`<text x="${x.toFixed(0)}" y="${(y+fit).toFixed(0)}">${esc(dd.n)}</text>`)});
  o.push(`<g font-size="13" font-weight="700"${it} text-anchor="middle" fill="${K.ink}" paint-order="stroke" stroke="${K.card}" stroke-width="3.4" stroke-linejoin="round">${names.join('')}</g>`);
  // key
  o.push(`<g font-size="13" fill="${K.ink2}"${it}><rect x="${mx+16}" y="${bot-50}" width="14" height="14" rx="3" fill="${K.full}"/><text x="${mx+38}" y="${bot-38}">Explored</text><rect x="${mx+16}" y="${bot-28}" width="14" height="14" rx="3" fill="${K.part}" fill-opacity="${tr||an?.85:.42}"/><text x="${mx+38}" y="${bot-16}">Partly explored</text></g>`);
  if(an){for(const[x,y,r]of[[mx+34,top+34,11],[mx+mw-38,top+60,8],[mx+mw-60,bot-42,13],[mx+52,top+150,6]])o.push(star(x,y,r,'#ffd23f',K.edge))}
  // photos, as prints stuck beside the map
  if(n){const cx0=mx+mw+18,cw=M+FW-cx0,cols=n<=3?1:2,rows=Math.ceil(n/cols),gap=14,pw=(cw-(cols-1)*gap)/cols,ph=Math.min(cols===1?340:272,(mh-(rows-1)*gap)/rows),y00=top+(mh-rows*ph-(rows-1)*gap)/2;
    d.photos.forEach((p,i)=>{const lone=cols===2&&n%2&&i===n-1,x=lone?cx0+(cw-pw)/2:cx0+(i%cols)*(pw+gap),y=y00+Math.floor(i/cols)*(ph+gap),rot=(i%2?1.6:-1.6),fs=cols===1?16:13,iw=pw-16,ih=ph-62;
      o.push(`<g transform="rotate(${rot} ${(x+pw/2).toFixed(1)} ${(y+ph/2).toFixed(1)})"><rect x="${(x+3).toFixed(1)}" y="${(y+5).toFixed(1)}" width="${pw.toFixed(1)}" height="${ph.toFixed(1)}" rx="3" fill="#000" fill-opacity=".18"/><rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${pw.toFixed(1)}" height="${ph.toFixed(1)}" rx="3" fill="${tr?'#fbf3dc':'#fff'}" stroke="${an?K.edge:K.line}" stroke-width="${an?2.4:1}"/><image x="${(x+8).toFixed(1)}" y="${(y+8).toFixed(1)}" width="${iw.toFixed(1)}" height="${ih.toFixed(1)}" preserveAspectRatio="xMidYMid slice" href="${p.src}"/>`
        +(tr?`<rect x="${(x+8).toFixed(1)}" y="${(y+8).toFixed(1)}" width="${iw.toFixed(1)}" height="${ih.toFixed(1)}" fill="#8a5a1c" fill-opacity=".14"/>`:'')
        +`<text x="${(x+pw/2).toFixed(1)}" y="${(y+ph-31).toFixed(1)}" text-anchor="middle" font-size="${fs}" font-weight="700"${it} fill="#1f1a14">${esc(clip(p.name,fs,iw))}</text><text x="${(x+pw/2).toFixed(1)}" y="${(y+ph-12).toFixed(1)}" text-anchor="middle" font-size="${fs-2}" fill="#6b625a">${esc(p.date)}</text>`
        +(an?`<rect x="${(x+pw/2-24).toFixed(1)}" y="${(y-8).toFixed(1)}" width="48" height="16" fill="${i%2?'#ffd23f':'#ff9ec0'}" fill-opacity=".85"/>`:tr?`<circle cx="${(x+pw/2).toFixed(1)}" cy="${(y+2).toFixed(1)}" r="6" fill="#8e1b1b"/>`:'')+`</g>`)})}
  // footer
  o.push(`<rect x="${M}" y="${H-M-36}" width="${FW}" height="1.2" fill="${K.line}"/><text x="${M}" y="${H-M-10}" font-size="16" font-weight="700"${it} fill="${tr?K.ink:an?K.ink:th.g1}">Explored Karnataka</text><text x="${M+FW}" y="${H-M-10}" text-anchor="end" font-size="12" fill="${K.mute}">${esc(d.printed)}</text>`);
  return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="${FONT}"><defs>${defs}</defs>${o.join('')}</svg>`}
const psSeg=()=>`<div class="seg" id="psSeg"><button data-m="route" class="${PMODE==='route'?'on':''}">Route map</button><button data-m="poster" class="${PMODE==='poster'?'on':''}">My poster</button><button data-m="book" class="${PMODE==='book'?'on':''}">Travel book</button></div>`;
const psSegWire=()=>{const e=$('psSeg');if(e)e.onclick=ev=>{const b=ev.target.closest('[data-m]');if(!b||b.dataset.m===PMODE)return;PMODE=b.dataset.m;kxDrawPm()}};
const psOpen=()=>{PMODE='poster';kxOpen('pm')};
async function psDraw(){
  const B=$('kxB'),seq=++PSSEQ,live=()=>seq===PSSEQ&&KXS.tab==='pm'&&PMODE==='poster';
  const show=h=>{B.innerHTML=psSeg()+h;psSegWire()};
  const s=stats();
  if(!s.ids.length&&!s.vk.length){show('<div class="kxc"><b>Your poster starts with your first visit</b><p>Mark a village, taluk or place as visited. The poster colours in where you have been and puts your photos beside the map.</p><div class="kxrow"><button class="btn vi" id="psMap">Open the map</button></div></div>');$('psMap').onclick=()=>{kxClose();tab('mapV')};return}
  if(!B.querySelector('.pmv'))show('<div class="kxc"><b>Making your poster…</b></div>');
  try{await Promise.all([...new Set(s.vv.map(i=>V[i].tk))].map(t=>loadTile(t)))}catch(e){}
  const all=psPhotoIds(),photos=[];
  for(const id of psPicked(all)){try{const src=await PH.get(id);if(typeof src==='string'&&/^data:image\/[a-z+]+;base64,[A-Za-z0-9+/=]+$/.test(src))photos.push({src,name:visitName(psVisit(id)),date:psDay(V[psVisit(id)]&&V[psVisit(id)].t)})}catch(e){}}
  if(!live())return;
  const pc=TOTAL?s.a/TOTAL*100:0;
  try{PSSVG=psBuild({s,photos,units:[...s.vv,...s.vw].map(i=>byId[i]).filter(Boolean),pc:pc>0&&pc<.1?pc.toFixed(3):pc<1?pc.toFixed(2):pc.toFixed(1),
    seen:UNIQ.filter(p=>itemDone(p.it)).length,badges:badges().filter(b=>b.ok).length,name:PF.n||'',rank:'Level '+ptsCalc(true).lv+' · '+pfTitle(),
    month:new Date().toLocaleDateString('en-GB',{month:'long',year:'numeric'}),printed:'Made '+psDay(Date.now())})}
  catch(e){show('<div class="kxc"><b>Could not draw the poster</b><p>Try again, or reload the app.</p></div>');return}
  const y=B.scrollTop,chip=(v,l)=>`<button data-ps="${v}" class="${PST.look===v?'on':''}">${l}</button>`,picked=psPicked(all);
  show(`<div class="kxchips">${chip('modern','Modern')}${chip('treasure','Treasure map')}${chip('anime','Anime')}</div>
  <label class="psl">Poster title<input id="psTitle" class="kxin" maxlength="30" value="${esc(PST.title)}" autocomplete="off"></label>
  <div class="pmv" role="img" aria-label="Your Karnataka poster">${proMark(PSSVG)}</div>
  <div class="kxrow"><button class="btn vi" id="psPrint">Print or save as PDF</button><button class="btn" id="psImg">Save as picture</button></div>
  ${all.length?`<details class="psph" id="psPh"${PSOPEN?' open':''}><summary>Choose photos (${picked.length} of ${PSMAX})</summary><div class="psgrid" id="psGrid"></div></details>`:'<p class="kxfn">To add photos, open a place you have visited and use <b>Add photos</b> under My journal. They will appear beside the map.</p>'}
  <p class="kxfn">A4 portrait; choose A3 in the print window for a bigger one. Your name comes from your profile. The poster is made on this phone and nothing is uploaded.</p>`);
  B.scrollTop=y;
  B.querySelectorAll('[data-ps]').forEach(b=>b.onclick=()=>{PST.look=b.dataset.ps;psSave();psDraw()});
  $('psTitle').onchange=e=>{PST.title=e.target.value.slice(0,30).trim()||'My Karnataka';psSave();psDraw()};
  $('psPrint').onclick=()=>pmPrint(PSSVG);
  $('psImg').onclick=()=>pmImage(PSSVG,'my-karnataka-poster.png');
  const det=$('psPh');if(!det)return;
  const fill=async()=>{const g=$('psGrid');if(!g||g.childElementCount)return;
    for(const id of[...new Set([...picked,...all])].slice(0,60)){let src=null;try{src=await PH.get(id)}catch(e){}if(!src||!live()||!g.isConnected)continue;
      const b=document.createElement('button');b.type='button';b.dataset.id=id;b.className=picked.includes(id)?'on':'';b.setAttribute('aria-pressed',picked.includes(id));b.setAttribute('aria-label',visitName(psVisit(id)));
      const im=document.createElement('img');im.src=src;im.alt='';b.appendChild(im);g.appendChild(b)}};
  det.ontoggle=()=>{PSOPEN=det.open;if(det.open)fill()};
  if(PSOPEN)fill();
  $('psGrid').onclick=e=>{const b=e.target.closest('[data-id]');if(!b)return;const cur=psPicked(all),id=b.dataset.id,i=cur.indexOf(id);
    if(i>=0)cur.splice(i,1);else{if(cur.length>=PSMAX){toast('Up to '+PSMAX+' photos. Tap one to remove it first');return}cur.push(id)}
    PST.pick=cur;psSave();psDraw()};
}
// ---------- travel book: cover, map and a chapter for each district ----------
const TBPH=6;   // photos of one visit that go in the book
let TB_PAGES=[],TBYEAR='';   // '' = all time
const tbCtx=document.createElement('canvas').getContext('2d');
const tbWrap=(text,fs,fw,w,font)=>{tbCtx.font=`${fw} ${fs}px ${font}`;const out=[];
  for(const para of String(text).replace(/\r/g,'').split('\n')){let line='';
    for(let word of para.split(/\s+/).filter(Boolean)){
      while(tbCtx.measureText(word).width>w){let k=word.length-1;while(k>1&&tbCtx.measureText(word.slice(0,k)).width>w)k--;if(line){out.push(line);line=''}out.push(word.slice(0,k));word=word.slice(k)}
      const t=line?line+' '+word:word;if(line&&tbCtx.measureText(t).width>w){out.push(line);line=word}else line=t}
    if(line)out.push(line)}
  return out};
const tbClip=(text,fs,fw,w,font)=>{const l=tbWrap(text,fs,fw,w,font);return l.length>1?l[0]+'…':l[0]||''};
const tbYear=id=>V[id].t?String(new Date(V[id].t).getFullYear()):'';
const tbDistrict=id=>{const u=byId[id];if(id[0]==='v'||id[0]==='k'){const t=V[id].tk&&byId[V[id].tk];return t?t.dt:u&&u.dt||''}
  if(u&&u.dt)return u.dt;const p=u&&u.pt&&byId[u.pt];return p?p.dt:''};
const tbLoc=id=>{const u=byId[id];return u&&u.l?u.l:null};
function tbStyle(){const th=KT.cur(),tr=PST.look==='treasure',an=PST.look==='anime';
  return{tr,an,th,
    page:tr?'#f1e2b6':an?'#f6f0ff':'#ffffff',card:tr?'#fbf3dc':'#ffffff',ink:tr?'#3a2714':an?'#2b1d3f':'#15201c',
    mute:tr?'#745a38':an?'#6e5a99':'#66756f',line:tr?'#a98f5f':an?'#c9b8e8':'#cbd3cf',land:tr?'#f3e4bb':an?'#fff7ea':'#eef1ef',
    accent:tr?'#8e1b1b':an?'#ff4f87':th.g1,g1:tr?'#5a3416':an?'#3b2a73':th.g1,g2:tr?'#9c6b30':an?'#ff7fb5':th.g2,
    font:tr?"Palatino Linotype,Book Antiqua,Palatino,Georgia,'Noto Sans Kannada',serif":an?"Trebuchet MS,Segoe UI,Verdana,'Noto Sans Kannada',sans-serif":"Arial,Helvetica,'Noto Sans Kannada',sans-serif"}}
// the state or one district, fitted into a box; dots mark the places visited
function tbShape(rings,x,y,w,h){const pts=rings.flat().map(p=>[(p[0]-LON0)*KX,-(p[1]-LAT0)*KY]);let a=1e9,b=-1e9,c=1e9,e=-1e9;for(const p of pts){if(p[0]<a)a=p[0];if(p[0]>b)b=p[0];if(p[1]<c)c=p[1];if(p[1]>e)e=p[1]}
  const sc=Math.min(w/(b-a||1),h/(e-c||1)),ox=x+(w-(b-a)*sc)/2,oy=y+(h-(e-c)*sc)/2,X=p=>[ox+((p[0]-LON0)*KX-a)*sc,oy+(-(p[1]-LAT0)*KY-c)*sc];
  const path=rs=>rs.map(r=>{let out='',px=-1e9,py=-1e9;for(const p of r){const[i,j]=X(p);if(Math.abs(i-px)+Math.abs(j-py)<.8)continue;out+=(out?'L':'M')+i.toFixed(1)+' '+j.toFixed(1);px=i;py=j}return out?out+'Z':''}).join('');
  return{X,path}}
const tbSvg=(S,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1414" width="1000" height="1414" font-family="${S.font}"><rect width="1000" height="1414" fill="${S.page}"/>${body}</svg>`;
const tbText=(x,y,fs,fw,fill,text,extra)=>`<text x="${x}" y="${y}" font-size="${fs}" font-weight="${fw}" fill="${fill}"${extra||''}>${esc(text)}</text>`;
const tbPrint=(S,x,y,w,h,src,cap,rot)=>`<g transform="rotate(${rot} ${x+w/2} ${y+h/2})"><rect x="${x+4}" y="${y+6}" width="${w}" height="${h}" rx="3" fill="#000" fill-opacity=".16"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${S.tr?'#fbf3dc':'#fff'}" stroke="${S.line}"/><image x="${x+8}" y="${y+8}" width="${w-16}" height="${h-(cap?40:16)}" preserveAspectRatio="xMidYMid slice" href="${src}"/>${cap?tbText(x+w/2,y+h-12,15,700,'#1f1a14',cap,' text-anchor="middle"'):''}</g>`;
function tbCover(S,d){
  let o=`<defs><linearGradient id="tbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${S.g1}"/><stop offset="1" stop-color="${S.g2}"/></linearGradient></defs><rect width="1000" height="1414" fill="url(#tbg)"/><rect x="36" y="36" width="928" height="1342" rx="20" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>`;
  const lines=tbWrap(d.title,82,800,860,S.font).slice(0,3);
  lines.forEach((l,i)=>{o+=tbText(500,190+i*92,82,800,'#fff',l,' text-anchor="middle"')});
  let y=190+(lines.length-1)*92+56;
  o+=tbText(500,y,30,700,'#fff',[d.name,d.period].filter(Boolean).join(' · '),' text-anchor="middle"');
  const top=y+40,pics=d.photos.slice(0,3),mh=(pics.length?920:1230)-top,M=tbShape(STATE,100,top,800,mh);
  o+=`<path d="${M.path(STATE)}" fill="#fff" fill-opacity=".92"/><path d="${M.path(D.filter(x=>d.dists.has(x.n)).flatMap(x=>x.r.filter(r=>r.length>2)))}" fill="${S.accent}" fill-opacity=".85"/><path d="${M.path(D.flatMap(x=>x.r.filter(r=>r.length>2)))}" fill="none" stroke="${S.g1}" stroke-opacity=".45" stroke-width="1"/>`;
  const pw=270,x0=500-(pics.length*pw+(pics.length-1)*24)/2;
  pics.forEach((p,i)=>{o+=tbPrint(S,x0+i*(pw+24),950,pw,250,p.src,tbClip(p.name,15,700,pw-20,S.font),i%2?2:-2)});
  o+=tbText(500,1280,44,800,'#fff',d.dists.size+' of '+D.length+' districts',' text-anchor="middle"');
  o+=tbText(500,1318,22,700,'#fff',d.count+(d.count===1?' visit':' visits')+' · '+d.days+(d.days===1?' day':' days')+' out',' text-anchor="middle"');
  o+=tbText(500,1356,16,400,'#fff','Explored Karnataka',' text-anchor="middle" opacity=".85"');
  return tbSvg(S,o)}
// district chapters: each visit is a heading, its note and its photos, flowed down as many pages as it takes
function tbChapters(S,groups){
  const pages=[],L=60,W=880,END=1340;let body='',y=0,cur=null;
  const close=()=>{if(cur===null)return;pages.push({body,dist:cur})};
  const fresh=(g,first)=>{close();cur=g.name;body='';
    if(first){const D0=D.find(x=>x.n===g.name);
      body+=`<rect x="0" y="0" width="1000" height="10" fill="${S.accent}"/>`+tbText(L,110,54,800,S.ink,g.name)+tbText(L,150,20,700,S.mute,g.items.length+(g.items.length===1?' visit':' visits')+' · '+g.range);
      if(D0){const rs=D0.r.filter(r=>r.length>2),M=tbShape(rs,760,36,180,170);
        body+=`<path d="${M.path(rs)}" fill="${S.land}" stroke="${S.ink}" stroke-width="1.6" stroke-linejoin="round"/>`+g.items.filter(i=>i.loc).map(i=>{const[a,b]=M.X(i.loc);return`<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="5" fill="${S.accent}" stroke="#fff" stroke-width="1.5"/>`}).join('')}
      y=232}
    else{body+=tbText(L,72,24,800,S.mute,g.name+' (continued)');y=110}
    body+=`<rect x="${L}" y="${y-18}" width="${W}" height="1.5" fill="${S.line}"/>`};
  for(const g of groups){fresh(g,true);
    for(const it of g.items){
      const blocks=[];
      const head=tbWrap(it.name,30,800,W,S.font).slice(0,2),places=it.places?tbWrap(it.places,18,400,W,S.font).slice(0,3):[];
      blocks.push({h:30+head.length*36+places.length*26,draw:t=>tbText(L,t+22,17,700,S.accent,it.date)+head.map((l,i)=>tbText(L,t+60+i*36,30,800,S.ink,l)).join('')+places.map((l,i)=>tbText(L,t+30+head.length*36+22+i*26,18,400,S.mute,l)).join('')});
      const note=it.note?tbWrap(it.note,21,400,W,S.font):[];
      for(let i=0;i<note.length;i+=8){const part=note.slice(i,i+8);blocks.push({h:part.length*30+(i+8>=note.length?12:0),draw:t=>part.map((l,k)=>tbText(L,t+26+k*30,21,400,S.ink,l)).join('')})}
      for(let i=0;i<it.photos.length;){const left=it.photos.length-i,n=left===1?1:left===2||left===4?2:3,row=it.photos.slice(i,i+n),ph=n===1?360:n===2?320:240;i+=n;
        const pw=n===1?540:(W-(n-1)*20)/n;blocks.push({h:ph+28,draw:t=>row.map((src,k)=>tbPrint(S,(n===1?L+(W-pw)/2:L+k*(pw+20)),t+10,pw,ph,src,'',k%2?1:-1)).join('')})}
      // the heading stays with whatever follows it
      if(y+blocks[0].h+(blocks[1]?blocks[1].h:0)>END)fresh(g,false);
      blocks.forEach(b=>{if(y+b.h>END)fresh(g,false);body+=b.draw(y);y+=b.h});
      y+=34}}
  close();return pages}
function tbBuild(d){const S=tbStyle(),chapters=tbChapters(S,d.groups),n=2+chapters.length;
  const map=psBuild(d.map);
  return[tbCover(S,d),map,...chapters.map((p,i)=>tbSvg(S,p.body+tbText(60,1384,15,700,S.mute,d.title)+tbText(940,1384,15,400,S.mute,(i+3)+' / '+n,' text-anchor="end"')))]}
async function tbDraw(){
  const B=$('kxB'),seq=++PSSEQ,live=()=>seq===PSSEQ&&KXS.tab==='pm'&&PMODE==='book';
  const show=h=>{B.innerHTML=psSeg()+h;psSegWire()};
  const every=Object.keys(V).filter(id=>id[0]==='v'||id[0]==='k'||byId[id]);
  if(!every.length){show('<div class="kxc"><b>Your travel book starts with your first visit</b><p>Mark a village, taluk or place as visited, then add a note or photos to it. The book gives every district you have been to its own pages.</p><div class="kxrow"><button class="btn vi" id="psMap">Open the map</button></div></div>');$('psMap').onclick=()=>{kxClose();tab('mapV')};return}
  if(!B.querySelector('.tbv'))show('<div class="kxc"><b>Making your book…</b></div>');
  const years=[...new Set(every.map(tbYear).filter(Boolean))].sort().reverse();
  if(TBYEAR&&!years.includes(TBYEAR))TBYEAR='';
  const ids=every.filter(id=>!TBYEAR||tbYear(id)===TBYEAR).sort((a,b)=>(V[a].t||0)-(V[b].t||0));
  try{await Promise.all([...new Set(ids.map(i=>V[i].tk).filter(Boolean))].map(t=>loadTile(t)))}catch(e){}
  const day=t=>psDay(t),items=[];let dropped=0;
  for(const id of ids){const keys=photoKeys(id),photos=[];dropped+=Math.max(0,keys.length-TBPH);
    for(const k of keys.slice(0,TBPH)){try{const src=await PH.get(k);if(typeof src==='string'&&/^data:image\/[a-z+]+;base64,[A-Za-z0-9+/=]+$/.test(src))photos.push(src)}catch(e){}}
    if(!live())return;
    const name=visitName(id),u=byId[id]||{id},places=placesOf(u).map(x=>exName(x.it)).filter(p=>p!==name).join(', ');
    items.push({id,name,places,date:day(V[id].t),t:V[id].t||0,note:String(V[id].note||'').trim(),photos,loc:tbLoc(id),dist:tbDistrict(id)||'Other places'})}
  if(!live())return;
  const by={};for(const it of items)(by[it.dist]??=[]).push(it);
  const groups=Object.entries(by).map(([name,l])=>{const a=day(l[0].t),b=day(l[l.length-1].t);return{name,items:l,range:a===b?a:a+' to '+b}});
  const s=stats(ids),pc=TOTAL?s.a/TOTAL*100:0,days=new Set(items.filter(i=>i.t).map(i=>new Date(i.t).toDateString())).size;
  const title=(PST.book||'My Karnataka Journal').trim(),period=TBYEAR||(years.length>1?years[years.length-1]+' to '+years[0]:years[0]||'');
  const done=p=>ids.includes(p.it.v)||(p.it.w&&ids.includes(p.it.w))||(p.it.t&&ids.includes(p.it.t));
  try{TB_PAGES=tbBuild({title,period,name:PF.n||'',dists:s.dists,count:ids.length,days,groups,
    photos:items.filter(i=>i.photos.length).slice(-3).map(i=>({src:i.photos[0],name:i.name})),
    map:{title:TBYEAR?'My Karnataka '+TBYEAR:'My Karnataka',s,photos:[],units:[...s.vv,...s.vw].map(i=>byId[i]).filter(Boolean),pc:pc>0&&pc<.1?pc.toFixed(3):pc<1?pc.toFixed(2):pc.toFixed(1),
      seen:UNIQ.filter(done).length,last:[String(days),'Days out'],name:PF.n||'',rank:'Level '+ptsCalc(true).lv+' · '+pfTitle(),month:period,printed:'Made '+day(Date.now())}})}
  catch(e){console.error(e);show('<div class="kxc"><b>Could not make the book</b><p>Try again, or reload the app.</p></div>');return}
  const y=B.scrollTop,chip=(a,v,l,on)=>`<button data-${a}="${v}" class="${on?'on':''}">${l}</button>`;
  show(`<div class="kxchips">${chip('tbl','modern','Modern',PST.look==='modern')}${chip('tbl','treasure','Treasure map',PST.look==='treasure')}${chip('tbl','anime','Anime',PST.look==='anime')}</div>
  ${years.length>1?`<div class="kxchips">${chip('tby','','All time',!TBYEAR)}${years.map(v=>chip('tby',v,v,TBYEAR===v)).join('')}</div>`:''}
  <label class="psl">Book title<input id="tbTitle" class="kxin" maxlength="40" value="${esc(title)}" autocomplete="off"></label>
  <p class="kxfn"><b>${TB_PAGES.length} pages</b>: cover, map, and your districts in the order you first visited them.${dropped?` ${dropped} extra photo${dropped===1?'':'s'} left out (up to ${TBPH} for each visit).`:''}</p>
  <div class="kxrow"><button class="btn vi" id="tbPrintB">Print or save as PDF</button></div>
  <div class="tbv" role="img" aria-label="Your travel book, ${TB_PAGES.length} pages">${TB_PAGES.map(p=>`<div class="pmv">${proMark(p)}</div>`).join('')}</div>
  <p class="kxfn">A4 portrait. In the print window choose Save as PDF to keep a copy. Add notes and photos under My journal on a visited place and they appear here. The book is made on this phone and nothing is uploaded.</p>`);
  B.scrollTop=y;
  B.querySelectorAll('[data-tbl]').forEach(b=>b.onclick=()=>{PST.look=b.dataset.tbl;psSave();tbDraw()});
  B.querySelectorAll('[data-tby]').forEach(b=>b.onclick=()=>{TBYEAR=b.dataset.tby;tbDraw()});
  $('tbTitle').onchange=e=>{PST.book=e.target.value.slice(0,40).trim();psSave();tbDraw()};
  $('tbPrintB').onclick=()=>pmPrint(TB_PAGES)}
const tbOpen=()=>{PMODE='book';kxOpen('pm')};
async function kxDrawPm(){if(PMODE==='poster')return psDraw();if(PMODE==='book')return tbDraw();PSSEQ++;const B=$('kxB'),plan=tpPlan();
  if(!plan){B.innerHTML=psSeg()+'<div class="kxc"><b>Printable route map</b><p>Add some stops in the Plan tab first. Then you can print the route on paper, save it as a PDF, or save it as a picture to use with no signal.</p><div class="kxrow"><button class="btn vi" id="pmPlan">Open trip planner</button></div></div>';$('pmPlan').onclick=()=>kxTab('tp');psSegWire();return}
  B.innerHTML='<div class="kxc"><b>Drawing the map…</b></div>';
  if(!BASE){try{await loadBase()}catch(e){}}
  if(KXS.tab!=='pm')return;
  let svg='';try{svg=pmBuild(plan)}catch(e){B.innerHTML='<div class="kxc"><b>Could not draw the map</b><p>Try again, or reload the app.</p></div>';return}
  PM_SVG=svg;
  const chip=(k,v,l)=>`<button data-pm="${k}:${v}" class="${PMS[k]===v?'on':''}">${l}</button>`;
  B.innerHTML=psSeg()+`<div class="kxchips">${chip('look','modern','Modern')}${chip('look','treasure','Treasure map')}${chip('look','anime','Anime tourist')}${chip('scope','route','Zoom to route')}${chip('scope','state','Whole map')}${PMS.look!=='modern'?'':chip('ink','full','Full colour')+chip('ink','light','Light ink')}${wlHas()?chip('emerg','off','No emergency card')+chip('emerg','on','Emergency card'):''}</div>
  <div class="pmv" role="img" aria-label="Route map of ${esc(TP.name)}">${proMark(svg)}</div>
  <div class="kxrow"><button class="btn vi" id="pmPrintB">Print or save as PDF</button><button class="btn" id="pmImgB">Save as picture</button></div>
  <p class="kxfn">A4 portrait. <b>Treasure map</b> prints the route on old parchment with a dotted trail and a red X. <b>Anime tourist</b> is a bright illustrated map with pastel districts, little trees and mountains, and balloon pins. In the print window choose Save as PDF to keep a copy on your phone. The picture works with no signal and can be shared or printed later. Stops, lines and distances come from your trip in the Plan tab.</p>`;
  psSegWire();
  B.querySelectorAll('[data-pm]').forEach(b=>b.onclick=()=>{const[k,v]=b.dataset.pm.split(':');PMS[k]=v;pmSave();kxDrawPm()});
  $('pmPrintB').onclick=()=>pmPrint(PM_SVG);
  $('pmImgB').onclick=()=>pmImage(PM_SVG,(TP.name||'trip').replace(/[^\w]+/g,'-').toLowerCase()+'-route-map.png')}


// ----- 12. settings and preferences inside backup files -----
try{localStorage.removeItem('explored-ka-sync');localStorage.removeItem('explored-ka-gcid')}catch(e){}   // leftovers from the removed Google Drive auto-sync
const PRK=['ka-theme','ka-mode','ka-layout','explored-ka-lang','explored-ka-labels','explored-ka-colmode','explored-ka-style','explored-ka-game','explored-ka-start','explored-ka-trip','explored-ka-pack','explored-ka-checklist','explored-ka-sosnum','explored-ka-nick','explored-ka-printmap','explored-ka-poster','explored-ka-sos','explored-ka-pro','explored-ka-pinthemes','explored-ka-tutorials','explored-ka-lvl','explored-ka-rew','explored-ka-rwclaim','explored-ka-3dq','explored-ka-3dex','explored-ka-gsrecent','explored-ka-profile','explored-ka-card','explored-ka-era','explored-ka-explore','explored-ka-filter','explored-ka-layers','explored-ka-near','explored-ka-river','explored-ka-terrain','explored-ka-xtab','explored-ka-gs-hide','explored-ka-tu-seen','explored-ka-rwseen','explored-ka-notif',SK];
const PRP=['ka-theme','ka-mode','ka-layout','explored-ka-lang','explored-ka-labels','explored-ka-colmode','explored-ka-start','explored-ka-sosnum','explored-ka-nick','explored-ka-3dq','explored-ka-3dex','explored-ka-card','explored-ka-era','explored-ka-filter','explored-ka-river','explored-ka-terrain','explored-ka-xtab','explored-ka-gs-hide','explored-ka-tu-seen','explored-ka-rwseen','explored-ka-lvl'];   // plain text, the rest is JSON
const STSYNC=['proof','dbl','sun','trips','fog','fogR','pin','bkAuto','bkRemind','bkEvery'];   // the settings that are about taste, not about this phone's backups
function bkPrefs(){const p={};for(const k of PRK){let v=null;try{v=localStorage.getItem(k)}catch(e){}
  if(k===SK){const o={};for(const f of STSYNC)o[f]=ST[f];p[k]=JSON.stringify(o);continue}
  if(typeof v==='string'&&v.length<2e5)p[k]=v}return p}
function bkApplyPrefs(p,force){let n=0;
  for(const k of PRK){const v=p[k];if(typeof v!=='string'||v.length>2e5)continue;let cur=null;try{cur=localStorage.getItem(k)}catch(e){}
    if(k===SK){if(!force)continue;try{const r=JSON.parse(v);if(r&&typeof r==='object'){let ch=0;for(const f of STSYNC)if(f in r&&typeof r[f]===typeof ST[f]&&r[f]!==ST[f]){ST[f]=r[f];ch=1}if(ch){stSave();n++}}}catch(e){}continue}
    if(cur===v||(!force&&cur!=null))continue;
    if(!PRP.includes(k)){try{const x=JSON.parse(v);if(x===null||typeof x!=='object')continue}catch(e){continue}}
    else if(k==='ka-theme'&&!KT.T.some(t=>t.id===v))continue;
    else if(k==='ka-mode'&&!['auto','light','dark'].includes(v))continue;
    else if(k==='ka-layout'&&!['min','full'].includes(v))continue;
    else if(k==='explored-ka-3dq'&&!['smooth','detail'].includes(v))continue;
    else if(k==='explored-ka-3dex'&&!['5','11','18'].includes(v))continue;
    else if(k==='explored-ka-card'&&!['post','story'].includes(v))continue;
    else if(k==='explored-ka-terrain'&&!['el','ct','sl'].includes(v))continue;
    else if(k==='explored-ka-xtab'&&!['for','near','col','wish','game'].includes(v))continue;
    else if(k==='explored-ka-era'&&!/^\d{1,3}$/.test(v))continue;
    else if((k==='explored-ka-rwseen'||k==='explored-ka-lvl')&&!/^\d{1,2}$/.test(v))continue;   // the level you last saw, so a restored phone does not replay the level-up celebrations
    else if(k==='explored-ka-filter'&&!FL.some(f=>f[0]===v))continue;
    else if((k==='explored-ka-gs-hide'||k==='explored-ka-tu-seen')&&v!=='1')continue;
    else if(v.length>40)continue;
    try{localStorage.setItem(k,v);n++}catch(e){}}
  return n}



// ----- 13. saved trails: every recorded trail is kept in a list (up to 20), with a map, stats, a note, GPX and a way back -----
const TLK='explored-ka-trails',TMK='explored-ka-crumbs-meta';
const tlOk=t=>!!t&&typeof t.id==='string'&&/^[\w.-]{1,40}$/.test(t.id)&&Array.isArray(t.p)&&t.p.length>1&&t.p.length<=4100&&t.p.every(q=>Array.isArray(q)&&isFinite(q[0])&&isFinite(q[1]));
let TRL=[];try{const a=JSON.parse(localStorage.getItem(TLK));if(Array.isArray(a))TRL=a.filter(tlOk).map(t=>({id:t.id,n:String(t.n||'Trail').slice(0,40),t0:+t.t0||0,t1:+t.t1||0,p:t.p.map(q=>[+q[0],+q[1]]),note:String(t.note||'').slice(0,400)}))}catch(e){}
try{const m=JSON.parse(localStorage.getItem(TMK));if(m){TR.t0=+m.t0||0;TR.lid=typeof m.lid==='string'?m.lid:null}}catch(e){}
const tlSave=()=>{try{localStorage.setItem(TLK,JSON.stringify(TRL));return true}catch(e){return false}};
const trMetaSave=()=>{try{localStorage.setItem(TMK,JSON.stringify({t0:TR.t0||0,lid:TR.lid||null}))}catch(e){}};
const tlName=t=>new Date(t).toLocaleString(undefined,{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
function tlThin(p){if(p.length<=1500)return p;const o=[p[0]];for(let i=1;i<p.length-1;i++)if(dkm(o[o.length-1],p[i])>=.03)o.push(p[i]);o.push(p[p.length-1]);return o}
function tlStore(){TRL.sort((a,b)=>b.t0-a.t0);while(TRL.length>20)TRL.pop();let g=0;while(!tlSave()&&TRL.length>1&&g++<20)TRL.pop();}
// puts the trail being recorded (or last recorded) into the list
function trLog(){if(TR.pts.length<2)return null;const now=Date.now();let e=TR.lid&&TRL.find(x=>x.id===TR.lid);
  if(!e){const t0=TR.t0||now-trLen(TR.pts)/4*36e5;e={id:String(t0)+Math.random().toString(36).slice(2,5),n:'Trail '+tlName(t0),t0,t1:now,p:[],note:''};TRL.unshift(e);TR.lid=e.id}
  e.p=tlThin(TR.pts.map(q=>q.slice()));e.t1=now;tlStore();return e}
function tlMerge(a){let n=0;for(const e of a.slice(0,40)){if(!tlOk(e)||TRL.some(x=>x.id===e.id))continue;TRL.push({id:e.id,n:String(e.n||'Trail').slice(0,40),t0:+e.t0||0,t1:+e.t1||0,p:e.p.map(q=>[+q[0],+q[1]]),note:String(e.note||'').slice(0,400)});n++}if(n)tlStore();return n}
function tlMap(t){const p=t.p,k=Math.cos(p.reduce((a,q)=>a+q[1],0)/p.length*Math.PI/180),q=p.map(([lo,la])=>[lo*k,-la]);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const[x,y]of q){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
  const W=300,H=200,m=20,s=Math.min((W-2*m)/Math.max(x1-x0,1e-5),(H-2*m)/Math.max(y1-y0,1e-5)),ox=(W-(x1-x0)*s)/2,oy=(H-(y1-y0)*s)/2,pt=q.map(([x,y])=>[+(ox+(x-x0)*s).toFixed(1),+(oy+(y-y0)*s).toFixed(1)]),d='M'+pt.map(a=>a.join(' ')).join('L'),a=pt[0],z=pt[pt.length-1];
  return`<svg class="tlmap" viewBox="0 0 ${W} ${H}" role="img" aria-label="Shape of the trail, north is up"><rect width="${W}" height="${H}" rx="12" class="tlbg"/><path d="${d}" class="tlp"/><circle cx="${a[0]}" cy="${a[1]}" r="5.5" class="tls"/><circle cx="${z[0]}" cy="${z[1]}" r="5.5" class="tle"/><text x="${W-16}" y="24" text-anchor="middle" class="tln">N ↑</text></svg>`}
function tlGpx(t){return'<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="Explored Karnataka" xmlns="http://www.topografix.com/GPX/1/1"><metadata><name>'+esc(t.n)+'</name>'+(t.t0?'<time>'+new Date(t.t0).toISOString()+'</time>':'')+'</metadata><trk><name>'+esc(t.n)+'</name>'+(t.note?'<desc>'+esc(t.note)+'</desc>':'')+'<trkseg>'+t.p.map(q=>'<trkpt lat="'+q[1]+'" lon="'+q[0]+'"/>').join('')+'</trkseg></trk></gpx>'}
function tlStats(t){const km=trLen(t.p),ms=Math.max(0,t.t1-t.t0),h=ms/36e5;return{km,ms,sp:h>.02?km/h:0}}
function tlCard(){const rows=TRL.map(t=>{const s=tlStats(t);return`<li data-tl="${esc(t.id)}"><div><b>${esc(t.n)}</b><small>${kxDist(s.km)} · ${trHM(s.ms)} · ${esc(tlName(t.t0))}</small></div><button class="btn sm" aria-label="Open ${esc(t.n)}">Open</button></li>`}).join('');
  return`<div class="kxc"><b>Saved trails</b>${TRL.length?`<ul class="kxl tlist">${rows}</ul>`:emp('trail','<p>When you stop recording, the trail is saved here, so you still have it after the next walk.</p>')}${!TR.on&&TR.pts.length>1&&!TR.lid?'<div class="kxrow"><button class="btn vi" id="trSv">Save the current trail</button></div>':''}${TRL.length?'<div class="kxrow"><button class="btn" id="tlAll">Delete all saved trails</button></div>':''}<p class="kxfn">Kept on this phone only (the latest 20), and included in your backup file and cloud sync.</p></div>`}
function tlBind(){const B=$('kxB');B.querySelectorAll('[data-tl]').forEach(li=>li.onclick=()=>tlView(li.dataset.tl));
  if($('trSv'))$('trSv').onclick=()=>{const e=trLog();trMetaSave();toast(e?'Trail saved':'Nothing to save');trDrawMain()};
  if($('tlAll'))$('tlAll').onclick=()=>{if(!confirm('Delete all '+TRL.length+' saved trails? This cannot be undone.'))return;TRL=[];tlSave();if(!TR.on){TR.lid=null;trMetaSave()}trDrawMain()}}
function tlView(id){const t=TRL.find(x=>x.id===id);if(!t){trDrawMain();return}TR.view='tlv';const B=$('kxB'),s=tlStats(t),sl=dkm(t.p[0],t.p[t.p.length-1]);
  B.innerHTML=`<div class="kxc">${tlMap(t)}<p class="kxfn"><span class="tldot tls2"></span> start <span class="tldot tle2"></span> end · drawn from the points saved, north is up</p>
  <ul class="kxl"><li>Distance walked<small>${kxDist(s.km)}${t.p.length>1?' · '+t.p.length+' points':''}</small></li><li>Time<small>${trHM(s.ms)}${s.sp?' · about '+s.sp.toFixed(1)+' km/h on average, with any stops':''}</small></li><li>Started<small>${esc(tlName(t.t0))}</small></li><li>Finished<small>${esc(tlName(t.t1))} · ${kxDist(sl)} in a straight line from the start</small></li></ul>
  <label class="kxlb">Name<input id="tlN" class="kxin" maxlength="40" value="${esc(t.n)}"></label><label class="kxlb">Note<textarea id="tlNote" class="kxin" rows="3" maxlength="400" placeholder="Water at the stream, leeches after the second bend…">${esc(t.note)}</textarea></label>
  <div class="kxrow"><button class="btn vi" id="tlBk">Take me back along this</button><button class="btn" id="tlGpx">Share GPX file</button></div>
  <div class="kxrow"><button class="btn" id="tlTx">Share summary</button><button class="btn" id="tlDel">Delete</button></div>
  <div class="kxrow"><button class="btn" id="tlX">Back to trails</button></div>
  <p class="kxfn">A GPX file opens in most hiking and map apps. Only the shape and distance are saved; points are about 15 m apart, so the distance can be slightly short on winding paths.</p></div>`;
  $('tlN').onchange=()=>{t.n=$('tlN').value.trim().slice(0,40)||'Trail '+tlName(t.t0);tlSave();toast('Name saved')};
  $('tlNote').onchange=()=>{t.note=$('tlNote').value.slice(0,400);tlSave();toast('Note saved')};
  $('tlX').onclick=trDrawMain;
  $('tlDel').onclick=()=>{if(!confirm('Delete this trail?'))return;TRL=TRL.filter(x=>x.id!==t.id);tlSave();if(TR.lid===t.id&&!TR.on){TR.lid=null;trMetaSave()}trDrawMain()};
  $('tlBk').onclick=()=>{if(TR.on){toast('Stop recording first');return}if(TR.pts.length>1&&!TR.lid)trLog();TR.pts=t.p.map(q=>q.slice());TR.lid=t.id;TR.t0=t.t0;TR.bi=null;trSave();trMetaSave();trDrawBack()};
  const share=async(file,text,name)=>{try{if(file&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:t.n})}else if(file){const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('Saved '+file.name)}else if(navigator.share){await navigator.share({title:t.n,text})}else{await navigator.clipboard.writeText(text);toast('Summary copied')}}catch(e){if(e&&e.name!=='AbortError')toast('Could not share')}};
  $('tlGpx').onclick=()=>share(new File([tlGpx(t)],(t.n.replace(/[^\w]+/g,'-').replace(/^-|-$/g,'').toLowerCase()||'trail')+'.gpx',{type:'application/gpx+xml'}));
  $('tlTx').onclick=()=>share(null,['Trail: '+t.n,'Date: '+tlName(t.t0)+' to '+tlName(t.t1),'Distance: '+kxDist(s.km)+', time '+trHM(s.ms),'Start: '+t.p[0][1].toFixed(5)+', '+t.p[0][0].toFixed(5),'End: '+t.p[t.p.length-1][1].toFixed(5)+', '+t.p[t.p.length-1][0].toFixed(5),...(t.note?['Note: '+t.note]:[])].join('\n'))}


// ----- 14. trip wallet: bookings, permits, host numbers and an emergency card, all on the phone, no signal needed -----
const WLK='explored-ka-wallet',WLTY=[['booking','Booking'],['ticket','Ticket'],['stay','Stay'],['permit','Permit'],['id','ID or insurance'],['other','Other']];
const wlPh=p=>String(p||'').replace(/[^\d+]/g,'').slice(0,16);
const wlStr=(x,n)=>typeof x==='string'?x.slice(0,n):'';
function wlMe(o){return{name:wlStr(o.name,40),blood:['A+','A-','B+','B-','AB+','AB-','O+','O-'].includes(o.blood)?o.blood:'',allergy:wlStr(o.allergy,120),meds:wlStr(o.meds,120),c1n:wlStr(o.c1n,30),c1p:wlPh(o.c1p),c2n:wlStr(o.c2n,30),c2p:wlPh(o.c2p),rescue:o.rescue!==false}}
function wlItem(i){if(!i||typeof i!=='object'||typeof i.id!=='string'||!/^[\w.-]{1,40}$/.test(i.id))return null;const k=WLTY.some(t=>t[0]===i.k)?i.k:'other';
  return{id:i.id,k,t:wlStr(i.t,60),d:/^\d{4}-\d{2}-\d{2}$/.test(i.d||'')?i.d:'',note:wlStr(i.note,600),ph:wlPh(i.ph),img:i.img?1:0}}
let WAL={me:wlMe({}),items:[]};
try{const x=JSON.parse(localStorage.getItem(WLK));if(x&&typeof x==='object'){WAL.me=wlMe(x.me&&typeof x.me==='object'?x.me:{});WAL.items=Array.isArray(x.items)?x.items.map(wlItem).filter(Boolean).slice(0,200):[]}}catch(e){}
const wlSave=()=>{try{localStorage.setItem(WLK,JSON.stringify({me:WAL.me,items:WAL.items}))}catch(e){toast('Could not save: the phone is out of space')}};
const WLDB={db:null,open(){return this.db??=new Promise((res,rej)=>{if(!window.indexedDB)return rej(new Error('no idb'));const r=indexedDB.open('explored-ka-wallet',1);r.onupgradeneeded=()=>r.result.createObjectStore('p');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})},
  async tx(mode,fn){const db=await this.open();return new Promise((res,rej)=>{const t=db.transaction('p',mode),q=fn(t.objectStore('p'));t.oncomplete=()=>res(q&&q.result);t.onerror=t.onabort=()=>rej(t.error)})},
  put(k,v){return this.tx('readwrite',s=>s.put(v,k))},get(k){return this.tx('readonly',s=>s.get(k))},del(k){return this.tx('readwrite',s=>s.delete(k))}};
const wlHas=()=>{const m=WAL.me;return!!(m.name||m.blood||m.allergy||m.meds||m.c1p||m.c2p)};
function wlLines(){const m=WAL.me,L=[],a=[];if(m.name)a.push(m.name);if(m.blood)a.push('blood group '+m.blood);if(a.length)L.push(a.join(', '));
  if(m.allergy)L.push('Allergies: '+m.allergy);if(m.meds)L.push('Medicines: '+m.meds);const c=[];if(m.c1p)c.push((m.c1n||'Contact')+' '+m.c1p);if(m.c2p)c.push((m.c2n||'Contact')+' '+m.c2p);if(c.length)L.push('Emergency contact: '+c.join('; '));return L}
const wlRescue=()=>WAL.me.rescue&&wlHas()?wlLines().join('. '):'';
function wlPrint(){const m=WAL.me,a=[];if(m.name)a.push(m.name);if(m.blood)a.push('Blood group '+m.blood);if(m.allergy)a.push('Allergies: '+m.allergy);if(m.meds)a.push('Medicines: '+m.meds);
  const c=[];if(m.c1p)c.push((m.c1n||'Contact')+' '+m.c1p);if(m.c2p)c.push((m.c2n||'Contact')+' '+m.c2p);const L=[];if(a.length)L.push('IN AN EMERGENCY: '+a.join(' · '));if(c.length)L.push((a.length?'':'IN AN EMERGENCY: ')+'Call '+c.join(' · '));return L.map(s=>s.length>150?s.slice(0,149)+'…':s)}
async function wlBackup(withImg){const imgs={};if(withImg)for(const t of WAL.items)if(t.img){try{const v=await WLDB.get(t.id);if(typeof v==='string')imgs[t.id]=v}catch(e){}}return{me:WAL.me,items:WAL.items,imgs}}
async function wlMerge(w){if(!w||typeof w!=='object')return 0;let n=0;
  if(w.me&&typeof w.me==='object'&&!wlHas()){WAL.me=wlMe(w.me);if(wlHas())n++}
  if(Array.isArray(w.items))for(const x of w.items.slice(0,200)){const it=wlItem(x);if(!it||WAL.items.some(y=>y.id===it.id)||WAL.items.length>=200)continue;const im=w.imgs&&w.imgs[it.id];
    if(it.img){if(typeof im==='string'&&/^data:image\/jpeg;base64,/.test(im)&&im.length<3e6){try{await WLDB.put(it.id,im)}catch(e){it.img=0}}else it.img=0}
    WAL.items.push(it);n++}
  if(n)wlSave();return n}
const wlTy=k=>(WLTY.find(t=>t[0]===k)||WLTY[5])[1];
const wlDate=d=>d?new Date(d+'T00:00:00').toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'}):'';
function kxDrawWallet(){const B=$('kxB'),m=WAL.me,bl=['','A+','A-','B+','B-','AB+','AB-','O+','O-'],items=[...WAL.items].sort((a,b)=>(a.d||'9999').localeCompare(b.d||'9999')||a.t.localeCompare(b.t));
  B.innerHTML=`<div class="kxc"><b>Emergency card</b><p>Fill this in before you go. It is added to your rescue text, and can be printed on your route map.</p>
  <div class="wlf"><input id="wlN" class="kxin" maxlength="40" placeholder="Your name" value="${esc(m.name)}" autocomplete="off" aria-label="Your name">
  <label class="kxlb">Blood group<select id="wlB" class="kxin">${bl.map(b=>`<option value="${b}"${b===m.blood?' selected':''}>${b||'Not set'}</option>`).join('')}</select></label>
  <input id="wlA" class="kxin" maxlength="120" placeholder="Allergies" value="${esc(m.allergy)}" aria-label="Allergies"><input id="wlM" class="kxin" maxlength="120" placeholder="Regular medicines" value="${esc(m.meds)}" aria-label="Regular medicines">
  <div class="wlc"><input id="wlC1N" class="kxin" maxlength="30" placeholder="Contact 1 name" value="${esc(m.c1n)}" aria-label="Contact 1 name"><input id="wlC1P" class="kxin" type="tel" inputmode="tel" maxlength="16" placeholder="Phone" value="${esc(m.c1p)}" aria-label="Contact 1 phone"></div>
  <div class="wlc"><input id="wlC2N" class="kxin" maxlength="30" placeholder="Contact 2 name" value="${esc(m.c2n)}" aria-label="Contact 2 name"><input id="wlC2P" class="kxin" type="tel" inputmode="tel" maxlength="16" placeholder="Phone" value="${esc(m.c2p)}" aria-label="Contact 2 phone"></div></div>
  <label class="trck"><input type="checkbox" id="wlR"${m.rescue?' checked':''}><span>Add this to my rescue text</span></label><div class="kxrow" id="wlCall"></div></div>
  <div class="kxc"><b>Documents and bookings</b>${items.length?`<ul class="kxl wll">${items.map(t=>`<li data-wl="${esc(t.id)}"><div><b>${esc(t.t||wlTy(t.k))}</b><small>${esc(wlTy(t.k))}${t.d?' · '+esc(wlDate(t.d)):''}${t.img?' · photo':''}</small></div>${t.ph?`<a class="btn sm" href="tel:${esc(t.ph)}" aria-label="Call ${esc(t.t||'')}">Call</a>`:''}<button class="btn sm">Open</button></li>`).join('')}</ul>`:emp('wallet','<p>Add bookings, tickets, permits and the number of your host, with a photo if you have one. All of it opens with no signal.</p>')}<div class="kxrow"><button class="btn vi" id="wlAdd">Add</button></div></div>
  <p class="kxfn">Kept on this phone only. It is also in your backup file, so keep that file private. Photos of IDs are not locked inside the app, so use your phone's screen lock.</p>`;
  const call=()=>{const c=[[WAL.me.c1n,WAL.me.c1p],[WAL.me.c2n,WAL.me.c2p]].filter(x=>x[1]);$('wlCall').innerHTML=c.map(x=>`<a class="btn" href="tel:${esc(x[1])}">Call ${esc(x[0]||x[1])}</a>`).join('')};call();
  const f=(id,k,fn)=>{$(id).onchange=$(id).oninput=()=>{WAL.me[k]=fn?fn($(id).value):$(id).value;wlSave();if(k==='c1p'||k==='c2p'||k==='c1n'||k==='c2n')call()}};
  f('wlN','name');f('wlB','blood');f('wlA','allergy');f('wlM','meds');f('wlC1N','c1n');f('wlC1P','c1p',wlPh);f('wlC2N','c2n');f('wlC2P','c2p',wlPh);
  $('wlR').onchange=()=>{WAL.me.rescue=$('wlR').checked;wlSave()};
  $('wlAdd').onclick=()=>wlEdit(null);
  B.querySelectorAll('[data-wl]').forEach(li=>li.onclick=e=>{if(e.target.closest('a'))return;wlEdit(li.dataset.wl)})}
async function wlEdit(id){const ex=WAL.items.find(x=>x.id===id);if(!ex&&WAL.items.length>=200){toast('That is the most the wallet can hold');return}
  const it=ex?{...ex}:{id:'w'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),k:'booking',t:'',d:'',note:'',ph:'',img:0};
  let cur=null;if(it.img){try{cur=await WLDB.get(it.id)}catch(e){}}if(KXS.tab!=='wl')return;
  let pend;   // undefined: photo unchanged, null: removed, text: a new photo
  const B=$('kxB'),show=()=>{const src=pend===undefined?cur:pend;$('wlPh').innerHTML=src?`<img class="wlimg" src="${src}" alt="Photo of ${esc(it.t||'the document')}" id="wlImg"><div class="kxrow"><button class="btn" id="wlRm">Remove photo</button></div>`:'<p class="kxfn">No photo yet.</p>';
    if($('wlImg'))$('wlImg').onclick=()=>openS(`<img src="${src}" alt="" style="width:100%;border-radius:10px"><div class="row"><button class="btn ghost" data-close>Close</button></div>`);
    if($('wlRm'))$('wlRm').onclick=()=>{pend=null;show()}};
  B.innerHTML=`<div class="kxc"><b>${ex?'Edit':'New'} item</b><div class="wlf">
  <label class="kxlb">Kind<select id="wlK" class="kxin">${WLTY.map(t=>`<option value="${t[0]}"${t[0]===it.k?' selected':''}>${t[1]}</option>`).join('')}</select></label>
  <input id="wlT" class="kxin" maxlength="60" placeholder="Title, for example Homestay in Sakleshpur" value="${esc(it.t)}" aria-label="Title">
  <label class="kxlb">Date<input id="wlD" class="kxin" type="date" value="${esc(it.d)}"></label>
  <input id="wlP" class="kxin" type="tel" inputmode="tel" maxlength="16" placeholder="Phone number (host, driver, office)" value="${esc(it.ph)}" aria-label="Phone number">
  <textarea id="wlNt" class="kxin" rows="4" maxlength="600" placeholder="Booking number, address, check-in time…" aria-label="Notes">${esc(it.note)}</textarea></div>
  <div id="wlPh"></div><label class="btn" style="display:grid;place-items:center">Take or choose a photo<input type="file" id="wlF" accept="image/*" hidden></label>
  <div class="kxrow"><button class="btn vi" id="wlOk">Save</button><button class="btn" id="wlBk">Cancel</button></div>${ex?'<div class="kxrow"><button class="btn" id="wlDel">Delete</button></div>':''}</div>`;
  show();
  $('wlF').onchange=async e=>{const fl=e.target.files[0];e.target.value='';if(!fl)return;try{pend=await shrink(fl,1800);show()}catch(x){toast('That photo could not be read')}};
  $('wlBk').onclick=kxDrawWallet;
  if($('wlDel'))$('wlDel').onclick=async()=>{if(!confirm('Delete this item'+(it.img?' and its photo':'')+'?'))return;try{await WLDB.del(it.id)}catch(e){}WAL.items=WAL.items.filter(x=>x.id!==it.id);wlSave();kxDrawWallet()};
  $('wlOk').onclick=async()=>{it.k=$('wlK').value;it.t=$('wlT').value.trim().slice(0,60);it.d=$('wlD').value;it.ph=wlPh($('wlP').value);it.note=$('wlNt').value.slice(0,600);
    try{if(typeof pend==='string'){await WLDB.put(it.id,pend);it.img=1}else if(pend===null){await WLDB.del(it.id);it.img=0}}catch(e){toast('The photo could not be saved');}
    const i=WAL.items.findIndex(x=>x.id===it.id);if(i>=0)WAL.items[i]=it;else WAL.items.push(it);wlSave();toast('Saved');kxDrawWallet()}}

// ----- 15. minimal layout: Home as short grouped lists -----
// one small icon for every Home entry; the tile colour comes from its group
const HICO={kxp:'<path d="M9 3 3 6v15l6-3 6 3 6-3V3l-6 3z"/><path d="M9 3v15M15 6v15"/>',kxw:'<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2z"/><circle cx="16.5" cy="14.5" r="1"/>',kxk:'<path d="M6 9a6 6 0 0 1 12 0v11H6z"/><path d="M9 14h6M10 4V3h4v1"/>',kxn:'<path d="M7 9V3h10v6"/><rect x="4" y="9" width="16" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
 kxh:'<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',kxr:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h5a3.5 3.5 0 0 0 0-7h-2a3.5 3.5 0 0 1 0-7h5"/>',kxo:'<path d="M2 8.5a15 15 0 0 1 4-2.4M22 8.5a15 15 0 0 0-8-3.8M5 12.5a10 10 0 0 1 3-2M19 12.5a10 10 0 0 0-5-2.7M9 16.5a5 5 0 0 1 6 0"/><circle cx="12" cy="20" r=".8"/><path d="M3 3l18 18"/>',kxc:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
 pp:'<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 16h6"/>',rewards:'<rect x="3" y="9" width="18" height="12" rx="2"/><path d="M12 9v12M3 13h18M12 9c-2-4-6-4-6-1.5S10 9 12 9zM12 9c2-4 6-4 6-1.5S14 9 12 9z"/>',badges:'<circle cx="12" cy="9" r="5.5"/><path d="m8.5 13.5-2 7 5.5-3 5.5 3-2-7"/>',food:'<path d="M7 3v8a2 2 0 0 0 2 2v8M11 3v8a2 2 0 0 1-2 2M17 3c-2 2-3 5-3 8h3v10"/>',fog:'<path d="M7 17a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 8.5a3.8 3.8 0 0 1 .5 7.5z"/><path d="M5 20h14"/>',week:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/><path d="m12 13 1 2 2 .3-1.5 1.4.4 2-1.9-1-1.9 1 .4-2L9 15.3l2-.3z"/>',
 kxt:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/>',kxm:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><path d="M13 16.5h7M16.5 13v7"/>',kxd:'<path d="M4 5h16v11H9l-5 4z"/>',settings:'<path d="M4 6h9M19 6h1M4 12h3M13 12h7M4 18h11M21 18h-1"/><circle cx="16" cy="6" r="2.2"/><circle cx="10" cy="12" r="2.2"/><circle cx="17.5" cy="18" r="2.2"/>',tutorials:'<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.500 6-3v-4.500"/>',guide:'<path d="M12 6c-2-1.500-5-2-8-2v14c3 0 6 .5 8 2 2-1.500 5-2 8-2V4c-3 0-6 .5-8 2z"/><path d="M12 6v14"/>'};
function homeMin(bo,nb,wk){const r=(h,t,d,v)=>`<button class="htl" data-h="${h}"><span class="hti" aria-hidden="true"><svg viewBox="0 0 24 24">${HICO[h]||''}</svg></span><b>${t}</b>${v||d?`<small>${v?`<strong>${v}</strong>`:''}${v&&d?' · ':''}${d||''}</small>`:''}</button>`,g=(t,rows,k)=>`<div class="hgrp" data-g="${k}"><h3 class="hsec">${t}</h3><div class="hgrid">${rows.join('')}</div></div>`;
  return'<div class="hmin">'+g('Plan a trip',[r('kxp','Trip planner','Stops and days'),r('kxw','Trip wallet','Bookings, permits'),r('kxk','Packing list','What to take'),r('kxn','Route map','Print for the trail')],'plan')
  +g('On the trail',[r('kxh','Where am I','Rescue text'),r('kxr','Trail kit','Turn-back timer'),r('kxo','No signal','What is offline'),r('kxc','Compass','Direction and hills')],'trail')
  +g('Your progress',[r('pp','Passport','Stamps',Object.keys(ppData()).length+' / 31'),r('rewards','Rewards'+(rwUncl().length?'<i class="rdt" aria-label="New rewards to claim"></i>':''),'Themes and more',(()=>{const a=rewList(),l=ptsCalc().lv;return a.filter(x=>l>=x.lv).length+' / '+a.length})()),r('badges','Badges','Earned',bo+' / '+nb),r('food','Taste of the South','Dishes',fdStats().ate+' / '+(fdStats().tot||110)),r('fog','Fog of war','Cleared',(FOGPCT<10?FOGPCT.toFixed(1):Math.round(FOGPCT))+'%'),r('been','Past visits','Add where you have been'),r('daily','Daily challenge','New each day'),r('week','Weekly challenge','New each week',wk.plays?wk.best+' / 1000':'New')],'prog')
  +g('More',[r('kxt','Explorer type','',kxTop()),r('kxm','Map match','A map game'),r('kxd','Dialects','By region'),r('settings','Settings','Theme, backups'),r('tutorials','Tutorials'+(tuLeft()?'<i class="rdt" aria-label="Tutorials not finished"></i>':''),'Step by step',(TUD.length)+' / '+TU.length),r('guide','User guide','Works offline')])+'</div>'}
// ---------- progress by taluk & district ----------
function vInTaluk(t){let n=0;for(const k in V)if(k[0]==='v'&&V[k].tk===t)n++;return n}
var DSORT='x';
function drawDistricts(){
  if(!$('dlist')||!T.length)return;
  const vt={};for(const k in V)if(k[0]==='v')vt[V[k].tk]=(vt[V[k].tk]||0)+1;
  const q=($('dQ').value||'').trim().toLowerCase();document.querySelectorAll('#dSort button').forEach(b=>b.classList.toggle('on',b.dataset.ds===DSORT));
  let rows=D.map(d=>{const ts=T.filter(t=>t.dt===d.n);const tot=ts.reduce((a,t)=>a+(t.nv||0),0),vis=ts.reduce((a,t)=>a+(V[t.id]?t.nv:(vt[t.id]||0)),0);return{d,tot,vis,tal:ts.length,tv:ts.filter(t=>V[t.id]||vt[t.id]).length}});
  rows=DSORT==='a'?rows.sort((a,b)=>a.d.n.localeCompare(b.d.n)):rows.sort((a,b)=>b.vis/b.tot-a.vis/a.tot||a.d.n.localeCompare(b.d.n));
  if(q)rows=rows.filter(r=>(r.d.n+' '+nm(r.d)).toLowerCase().includes(q));
  $('dlist').innerHTML=!rows.length?'<p class="muted">No district matches that.</p>':rows.map(r=>`<button class="dist" data-dn="${esc(r.d.n)}"><span class="m"><b>${esc(nm(r.d))}</b><small>${r.tv} of ${r.tal} taluks touched</small><div class="pb"><i style="width:${r.tot?Math.min(100,r.vis/r.tot*100):0}%"></i></div></span><span class="n">${r.vis.toLocaleString()} / ${r.tot.toLocaleString()}</span></button>`).join('');
}
$('dQ').addEventListener('input',()=>drawDistricts());
$('dSort').addEventListener('click',e=>{const b=e.target.closest('[data-ds]');if(!b)return;DSORT=b.dataset.ds;drawDistricts()});
$('dlist').addEventListener('click',e=>{const b=e.target.closest('[data-dn]');if(!b)return;const d=D.find(x=>x.n===b.dataset.dn);if(d){tab('mapV');fitB(d.b,1.15);toast(nm(d)+' district')}});

// ---------- language ----------
function applyLang(){
  $('langBtn').textContent=LANG==='kn'?'EN':'ಕ';
  $('appT').textContent=LANG==='kn'?'ಕರ್ನಾಟಕ ಅನ್ವೇಷಣೆ':'Explored Karnataka';
  document.documentElement.lang=LANG==='kn'?'kn':'en';
}
$('langBtn').onclick=()=>{LANG=LANG==='kn'?'en':'kn';try{localStorage.setItem('explored-ka-lang',LANG)}catch(e){}applyLang();drawFilt();drawLbl();drawFocus();drawEra();drawTn();drawRx();paint();if($('ov').classList.contains('open')&&sel&&$('sheet').querySelector('[data-a="tog"]'))open(sel);toast(LANG==='kn'?'ಸ್ಥಳದ ಹೆಸರುಗಳು ಕನ್ನಡದಲ್ಲಿ':'Place names in English')};
applyLang();

// ---------- extra layers, filters & focus ----------
var LKEYS=['D','T','H','G','V','W','KW','NH','RD','RL','RV','TW','FO','PA','MT','PL'];
var FILTER='',HOB=null,FOR=null,PRO=[],MTN=null,KWT={};
var PRESET={D:['D'],T:['D','T'],H:['D','T','H'],V:['D','T','V','G'],W:['D','T','W','KW'],RV:['D','RV'],FO:['D','FO','PA'],MT:['D','MT'],PL:['D','PL'],HM:['D','T'],FG:['D'],PD:['D'],PT:['D','T'],ER:['D'],TR:['D'],RX:['D','RV']};
function effLY(){const E={};for(const k of LKEYS)E[k]=isOn(k);if(FILTER){for(const k of LKEYS)E[k]=false;for(const k of PRESET[FILTER])E[k]=true}return E}
const pathOf=rs=>dpath(rs);
async function loadHob(){HOB=[];try{const d=await getJSON('hobli.json');HOB=d;d.forEach(h=>h.xy=P(h.l[0],h.l[1]));$('gH').innerHTML=d.map(h=>`<path d="${pathOf(h.r)}" data-h="${h.id}"></path>`).join('');paint()}catch(e){HOB=null}}
async function loadFor(){FOR=[];try{const[f,p]=await Promise.all([getJSON('forests.json'),getJSON('protected.json')]);FOR=f;PRO=p;f.forEach(x=>x.xy=P(x.l[0],x.l[1]));p.forEach(x=>x.xy=P(x.l[0],x.l[1]));$('gFo').innerHTML=f.map((x,i)=>`<path d="${pathOf(x.r)}" data-fo="${i}"></path>`).join('')+p.map((x,i)=>`<path class="pa" d="${pathOf(x.r)}" data-pa="${i}"></path>`).join('');labels()}catch(e){FOR=null}}
async function loadMtn(){MTN={r:[],p:[]};try{const m=await getJSON('mountains.json');MTN=m;m.r.forEach(r=>{let b=null;for(const ring of r.r)if(!b||ring.length>b.length)b=ring;let sx=0,sy=0;b.forEach(([lo,la])=>{sx+=lo;sy+=la});r.xy=P(sx/b.length,sy/b.length);r.n=r.n});m.p.forEach(p=>p.xy=P(p.l[0],p.l[1]));$('gMt').innerHTML=m.r.map(r=>`<path d="${pathOf(r.r)}"></path>`).join('');drawPeaks();labels()}catch(e){MTN=null}}
function drawPeaks(){if(!MTN)return;const s=svg.clientWidth?view.w/svg.clientWidth:1,k=6*s;$('gPk').innerHTML=MTN.p.map(p=>`<path d="M${p.xy[0]-k} ${p.xy[1]+k*.8}L${p.xy[0]} ${p.xy[1]-k}L${p.xy[0]+k} ${p.xy[1]+k*.8}Z"/>`).join('')}
const FL=[['','None','ಯಾವುದೂ ಇಲ್ಲ'],['D','Districts','ಜಿಲ್ಲೆಗಳು'],['T','Taluks','ತಾಲ್ಲೂಕುಗಳು'],['H','Hoblis','ಹೋಬಳಿಗಳು'],['V','Villages','ಗ್ರಾಮಗಳು'],['W','Wards','ವಾರ್ಡ್‌ಗಳು'],['PL','Places','ಸ್ಥಳಗಳು'],['HM','Progress','ಪ್ರಗತಿ'],['PD','District places','ಜಿಲ್ಲೆ ಸ್ಥಳಗಳು'],['PT','Taluk places','ತಾಲ್ಲೂಕು ಸ್ಥಳಗಳು'],['FG','Fog','ಮಂಜು'],['ER','History eras','ಇತಿಹಾಸ ಯುಗಗಳು'],['TR','Terrain','ಭೂಪ್ರದೇಶ'],['RX','River explorer','ನದಿ ಅನ್ವೇಷಣೆ'],['RV','Rivers','ನದಿಗಳು'],['FO','Forests','ಅರಣ್ಯಗಳು'],['MT','Mountains','ಪರ್ವತಗಳು']];
const LB=[['D','District names','ಜಿಲ್ಲೆ ಹೆಸರುಗಳು'],['T','Taluk names','ತಾಲ್ಲೂಕು ಹೆಸರುಗಳು'],['H','Hobli names','ಹೋಬಳಿ ಹೆಸರುಗಳು'],['V','Village names','ಗ್ರಾಮ ಹೆಸರುಗಳು'],['W','Ward names','ವಾರ್ಡ್ ಹೆಸರುಗಳು']];
function drawLbl(){$('lbl').innerHTML=LB.map(([k,e,kn])=>`<button data-lb="${k}" class="${LBL[k]?'on':''}">${LANG==='kn'?kn:e}</button>`).join('')}
$('lbl').addEventListener('click',e=>{const b=e.target.closest('[data-lb]');if(!b)return;LBL[b.dataset.lb]=!LBL[b.dataset.lb];try{localStorage.setItem('explored-ka-labels',JSON.stringify(LBL))}catch(err){}drawLbl();lazyLayers();labels();const kz=b.dataset.lb;if(LBL[kz]&&((kz==='V'&&view.w>=120)||(kz==='W'&&view.w>=90)))toast('Zoom in to see '+(kz==='V'?'village':'ward')+' names')});
const FMAIN=['','D','T','V','PL','HM','FG'];
function drawFilt(){const chip=([k,e,kn])=>`<button data-f="${k}" class="${FILTER===k?'on':''}">${LANG==='kn'?kn:e}</button>`;
  $('filt').innerHTML=FL.filter(x=>FMAIN.includes(x[0])).map(chip).join('');$('filt2').innerHTML=FL.filter(x=>!FMAIN.includes(x[0])).map(chip).join('');
  if(FILTER&&!FMAIN.includes(FILTER))$('moreV').open=true}
// ---------- history eras: approximate overlays, not surveyed borders ----------
var ERAS=null,ERI=0,ERSEL=null,ERMIN=true;   // ERMIN: card folded so the map stays visible
const ERK='explored-ka-era';try{ERI=Math.max(0,+localStorage.getItem(ERK)||0)}catch(e){}
const erShort=e=>LANG==='kn'?e.kn:(e.sh||e.n).replace(/\s*\([^)]*\)/,'').replace(/ (dynasty|empire)$/i,'');
function loadEras(){return ERAS?Promise.resolve(ERAS):getJSON('eras.json').then(x=>ERAS=Array.isArray(x)?x:[]).catch(()=>ERAS=[])}
const erItem=c=>{if(!ERAS||!ERAS.length)return null;const e=ERAS[ERI]||ERAS[0],i=+c.slice(1);return c[0]==='c'?e.cap[i]:c[0]==='s'?e.sites[i]:e.routes[i]};
const erPlace=m=>{if(!m.m)return null;return UNIQ.find(p=>p.it.n===m.m&&Math.abs(p.it.ll[0]-m.ll[0])<.05&&Math.abs(p.it.ll[1]-m.ll[1])<.05)||null};
function eraFit(){loadEras().then(()=>{const e=ERAS[ERI];if(!e||!D.length)return;let b=null;D.forEach(d=>{if(!d.b||!(e.a.includes(d.n)||e.b.includes(d.n)))return;b=b?[Math.min(b[0],d.b[0]),Math.min(b[1],d.b[1]),Math.max(b[2],d.b[2]),Math.max(b[3],d.b[3])]:d.b.slice()});if(b)fitAbove(b)})}
// fit a box into the part of the map that the period card does not cover
function fitAbove(b,card){card=card||$('erBar');const cw=svg.clientWidth,H=svg.clientHeight;if(!cw||!H)return fitB(b,1.12);
  const[x0,y0]=P(b[0],b[3]),[x1,y1]=P(b[2],b[1]),top=70,bot=Math.max(top+150,card.getBoundingClientRect().top-svg.getBoundingClientRect().top-12),sc=Math.max((x1-x0)*1.12/cw,(y1-y0)*1.12/(bot-top),.6/1);
  const w=Math.min(900,cw*sc),k=w/cw;view={x:(x0+x1)/2-w/2,y:(y0+y1)/2-(top+bot)/2*k,w,h:H*k};setVB();labelsSoon()}
function drawEra(){
  const g=$('gEr'),bar=$('erBar');
  if(FILTER!=='ER'){g.innerHTML='';$('gEm').innerHTML='';bar.classList.remove('on');return}
  bar.classList.add('on');const tp=$('tip');if(tp)tp.hidden=true;
  if(!ERAS){$('erTx').textContent='Loading…';loadEras().then(drawEra);return}
  if(!ERAS.length){$('erTx').textContent='The history data could not load. Check your connection and try again.';$('erChips').innerHTML='';$('gEm').innerHTML='';g.innerHTML='';return}
  if(ERI>=ERAS.length)ERI=0;
  const e=ERAS[ERI],h=e.hue;bar.style.setProperty('--h',h);
  $('erChips').innerHTML=ERAS.map((x,i)=>`<button data-eri="${i}" class="${i===ERI?'on':''}" style="--h:${x.hue}">${esc(erShort(x))}</button>`).join('');
  {const on=$('erChips').querySelector('.on');if(on)on.scrollIntoView({inline:'center',block:'nearest'})}
  g.innerHTML=D.map(u=>{if(!u.r)return'';const o=e.a.includes(u.n)?.55:e.b.includes(u.n)?.24:0;if(!o)return'';const d=SHP[u.n]??=dpath(u.r);return`<path d="${d}" style="fill:hsl(${h} 70% 55%);fill-opacity:${o}"/>`}).join('');
  const it=ERSEL&&erItem(ERSEL),pl=it&&erPlace(it);
  $('erTx').innerHTML=`<div class="erh"><button class="erT" data-erx="tog" aria-expanded="${!ERMIN}"><b>${esc(LANG==='kn'?e.kn:e.n)}</b><span>${esc(e.yrs)}</span></button><button data-erx="tog" aria-label="${ERMIN?'Show details':'Hide details'}">${ERMIN?'▴':'▾'}</button><button data-erx="close" aria-label="Close history">✕</button></div><div class="erbody">`+
   (it?`<p><b>${esc(it.n)}</b>. ${esc(it.note)}</p><div class="row">${pl?`<button data-erx="place">See place</button>`:''}<button data-erx="back">About this period</button></div>`:`<p>${esc(e.sum)}</p>`)+
   `<div class="erlg"><span><i></i>${esc(e.la)}</span>${e.b.length?`<span><i class="b"></i>${esc(e.lb)}</span>`:''}<span><i class="cp"></i>Capital &amp; sites</span>${e.routes.length?`<span><i class="rt"></i>Trade route</span>`:''}</div><details class="erap"><summary>Approximate, not exact borders</summary>${esc(e.note)}</details></div>`;
  bar.classList.toggle('min',ERMIN);
  drawErM();
}
function drawErM(){
  const m=$('gEm');if(FILTER!=='ER'||!ERAS||!ERAS.length){if(m.firstChild)m.innerHTML='';return}
  const e=ERAS[ERI]||ERAS[0],s=svg.clientWidth?view.w/svg.clientWidth:1,col=`hsl(${e.hue} 80% 36%)`;let h='';
  const tx=(a,b,t,sz)=>`<text x="${a}" y="${b}" style="font:700 ${sz*s}px Inter,sans-serif;fill:var(--ink);stroke:var(--bg);stroke-width:${3*s}px;paint-order:stroke;text-anchor:middle;pointer-events:none">${esc(t)}</text>`;
  e.routes.forEach((r,i)=>{const pts=r.pts.map(([lo,la])=>P(lo,la).join(',')).join(' '),on=ERSEL==='r'+i;h+=`<g data-er="r${i}" style="cursor:pointer"><polyline points="${pts}" style="fill:none;stroke:transparent;stroke-width:${16*s}px"/><polyline points="${pts}" style="fill:none;stroke:#fff;stroke-opacity:.85;stroke-width:${(on?7:5.4)*s}px;stroke-linecap:round;stroke-linejoin:round"/><polyline points="${pts}" style="fill:none;stroke:${col};stroke-width:${(on?4:2.6)*s}px;stroke-dasharray:${7*s} ${5*s};stroke-linecap:round;stroke-linejoin:round"/><title>${esc(r.n)}</title></g>`});
  e.sites.forEach((x,i)=>{const[a,b]=P(...x.ll),on=ERSEL==='s'+i;h+=`<g data-er="s${i}" style="cursor:pointer"><circle cx="${a}" cy="${b}" r="${(on?8:5.5)*s}" style="fill:#fff;stroke:${col};stroke-width:${2.6*s}px"/><title>${esc(x.n)}</title></g>`+(on||view.w<220?tx(a,b-10*s,x.n,10.5):'')});
  e.cap.forEach((x,i)=>{const[a,b]=P(...x.ll),r=(ERSEL==='c'+i?12:10)*s;let pts='';for(let k=0;k<10;k++){const q=k%2?r*.45:r,t=-Math.PI/2+k*Math.PI/5;pts+=`${(a+q*Math.cos(t)).toFixed(2)},${(b+q*Math.sin(t)).toFixed(2)} `}
    h+=`<g data-er="c${i}" style="cursor:pointer"><polygon points="${pts}" style="fill:${col};stroke:#fff;stroke-width:${1.6*s}px;stroke-linejoin:round"/><title>${esc(x.n)}</title></g>`+tx(a,b-r-3*s,x.n,11.5)});
  m.innerHTML=h;
}
function eraPick(c){ERSEL=ERSEL===c?null:c;if(ERSEL)ERMIN=false;drawEra();const it=ERSEL&&erItem(ERSEL);if(it&&it.ll)fitMid(it.ll)}
function fitMid(ll){const[a,b]=P(...ll);view.x=a-view.w/2;view.y=b-view.h*.35;setVB();labelsSoon()}
$('erBar').addEventListener('click',e=>{const c=e.target.closest('[data-eri],[data-erx]');if(!c)return;
  if(c.dataset.eri!=null){ERI=+c.dataset.eri;ERSEL=null;try{localStorage.setItem(ERK,ERI)}catch(err){}drawEra();eraFit();return}
  const a=c.dataset.erx;if(a==='close'){setFilter('');return}
  if(a==='tog'){ERMIN=!ERMIN;drawEra();eraFit();return}   // refit so the map stays above the card
  if(a==='back'){ERSEL=null;drawEra();return}
  if(a==='place'){const it=ERSEL&&erItem(ERSEL),p=it&&erPlace(it);if(p)goPlace(p.it)}});
// ---------- terrain: heights from a 0.1 degree (about 11 km) grid, so shapes are coarse ----------
var ELV=null,TNM='el',TNMIN=true,ELIN=null,ELLOW=null;const TNK='explored-ka-terrain';try{const t=localStorage.getItem(TNK);if(t==="el"||t==="ct"||t==="sl")TNM=t}catch(e){}
const TN_MODES=[['el','Elevation','ಎತ್ತರ'],['ct','Contours','ಸಮೋನ್ನತಿ ರೇಖೆಗಳು'],['sl','Slope','ಇಳಿಜಾರು']];
const TN_STOPS=[[0,[47,125,79]],[200,[106,168,79]],[400,[181,201,104]],[600,[227,213,122]],[800,[217,168,90]],[1000,[192,122,63]],[1300,[155,90,51]],[1600,[122,74,58]],[1900,[242,236,230]]];
function tnCol(z){const S=TN_STOPS;if(z<=S[0][0])return'rgb('+S[0][1]+')';for(let i=1;i<S.length;i++)if(z<=S[i][0]){const[a,ca]=S[i-1],[b,cb]=S[i],t=(z-a)/(b-a);return'rgb('+ca.map((v,k)=>Math.round(v+(cb[k]-v)*t))+')'}return'rgb('+S[S.length-1][1]+')'}
const TN_PEAKS=[['Mullayanagiri','ಮುಳ್ಳಯ್ಯನಗಿರಿ',1930,[75.7217,13.3906],'Chikkamagaluru'],['Baba Budangiri','ಬಾಬಾ ಬುಡನ್‌ಗಿರಿ',1895,[75.7656,13.4286],'Chikkamagaluru'],['Kudremukh','ಕುದುರೆಮುಖ',1892,[75.2667,13.1333],'Chikkamagaluru'],['Tadiandamol','ತಡಿಯಂಡಮೋಳ್',1748,[75.6333,12.2167],'Kodagu'],['Pushpagiri','ಪುಷ್ಪಗಿರಿ',1712,[75.7,12.66],'Kodagu']];
const TN_REG=[['Karavali (coast)',[74.15,14.55]],['Malnad (Ghats)',[74.75,12.35]],['Bayalu Seeme (plateau)',[77.3,12.75]],['Northern plateau',[76.3,16.4]]];
const elZ=(i,j)=>ELV.z[j*ELV.nx+i];
function loadElev(){return ELV?Promise.resolve(ELV):getJSON('elevation.json').then(x=>{ELV=x&&Array.isArray(x.z)?x:{};if(ELV.z)ELV.z=ELV.z.map(v=>v==null?0:Math.max(0,v));return ELV}).catch(()=>ELV={})}
function pipRing(ring,lo,la){let c=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const[xi,yi]=ring[i],[xj,yj]=ring[j];if((yi>la)!==(yj>la)&&lo<(xj-xi)*(la-yi)/(yj-yi)+xi)c=!c}return c}
function elDistrict(lo,la){for(const u of D){const b=u.b;if(!b||lo<b[0]||lo>b[2]||la<b[1]||la>b[3])continue;let n=0;for(const r of u.r||[])if(r&&r.length>2&&pipRing(r,lo,la))n++;if(n%2)return u.n}return null}
function elPrep(){   // which cells lie in the state (plus a one-cell margin so blurred edges stay full colour), and the lowest inland cell
  if(ELIN||!ELV||!ELV.z||!D.length)return;const{nx,ny,lon0,lat0,step}=ELV,inn=new Uint8Array(nx*ny);let low=null;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const lo=lon0+i*step,la=lat0+j*step,d=elDistrict(lo,la);if(d){inn[j*nx+i]=1;const z=elZ(i,j);if(lo>=76&&(!low||z<low.z))low={z,lo,la,d}}}
  const m=new Uint8Array(nx*ny);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)if(inn[j*nx+i])for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const x=i+a,y=j+b;if(x>=0&&y>=0&&x<nx&&y<ny)m[y*nx+x]=1}
  ELIN=m;ELLOW=low}
function elCells(colour){const{nx,ny,lon0,lat0,step}=ELV,h=step/2;let o='';
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){if(!ELIN[j*nx+i])continue;const lo=lon0+i*step,la=lat0+j*step,[x0,y0]=P(lo-h,la+h),[x1,y1]=P(lo+h,la-h);
    o+=`<rect x="${x0.toFixed(2)}" y="${y0.toFixed(2)}" width="${(x1-x0+.3).toFixed(2)}" height="${(y1-y0+.3).toFixed(2)}" fill="${colour(i,j)}"/>`}
  return o}
function elSlope(i,j){const{nx,ny,lat0,step}=ELV,i0=Math.max(0,i-1),i1=Math.min(nx-1,i+1),j0=Math.max(0,j-1),j1=Math.min(ny-1,j+1),la=lat0+j*step,
  dx=(i1-i0)*step*111320*Math.cos(la*Math.PI/180),dy=(j1-j0)*step*110574,gx=(elZ(i1,j)-elZ(i0,j))/dx,gy=(elZ(i,j1)-elZ(i,j0))/dy;return Math.atan(Math.hypot(gx,gy))*180/Math.PI}
function slCol(d){const t=Math.min(1,d/3);return`rgb(${Math.round(250-t*(250-165))},${Math.round(241-t*(241-45))},${Math.round(214-t*(214-40))})`}
function elContours(){const{nx,ny,lon0,lat0,step}=ELV;let thin='',thick='';
  const pt=(gi,gj)=>P(lon0+gi*step,lat0+gj*step).map(v=>v.toFixed(2)).join(' ');
  for(let lv=100;lv<=1900;lv+=100){let d='';
    for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){if(!ELIN[j*nx+i])continue;const a=elZ(i,j),b=elZ(i+1,j),c=elZ(i+1,j+1),e=elZ(i,j+1),mn=Math.min(a,b,c,e),mx=Math.max(a,b,c,e);if(lv<=mn||lv>mx)continue;
      const ps=[],X=(p,q,x0,y0,x1,y1)=>{if((p<lv)!==(q<lv)){const t=(lv-p)/(q-p);ps.push([x0+(x1-x0)*t,y0+(y1-y0)*t])}};
      X(a,b,i,j,i+1,j);X(b,c,i+1,j,i+1,j+1);X(c,e,i+1,j+1,i,j+1);X(e,a,i,j+1,i,j);
      if(ps.length===2)d+=`M${pt(...ps[0])}L${pt(...ps[1])}`;else if(ps.length===4)d+=`M${pt(...ps[0])}L${pt(...ps[1])}M${pt(...ps[2])}L${pt(...ps[3])}`}
    if(d){if(lv%500===0)thick+=d;else thin+=d}}
  return `<path d="${thin}" style="fill:none;stroke:var(--ink);stroke-width:.55;stroke-opacity:.55"/><path d="${thick}" style="fill:none;stroke:var(--ink);stroke-width:1.2;stroke-opacity:.95"/>`}
function tnFit(){const bar=$('tnBar');fitAbove([74.0,8.0,80.4,18.5],bar)}
function drawTn(){
  const g=$('gEl'),bar=$('tnBar'),m=$('gTn');
  if(FILTER!=='TR'){g.innerHTML='';m.innerHTML='';bar.classList.remove('on');return}
  bar.classList.add('on');const tp=$('tip');if(tp)tp.hidden=true;
  if(!ELV){$('tnTx').textContent='Loading…';loadElev().then(drawTn);return}
  if(!ELV.z){$('tnTx').textContent='The terrain data could not load. Check your connection and try again.';$('tnChips').innerHTML='';g.innerHTML='';m.innerHTML='';return}
  if(!D.length)return;elPrep();
  $('tnChips').innerHTML=TN_MODES.map(([k,e,kn])=>`<button data-tnm="${k}" class="${k===TNM?'on':''}">${LANG==='kn'?kn:e}</button>`).join('');
  $('elClip').innerHTML=D.map(u=>u.r?`<path d="${SHP[u.n]??=dpath(u.r)}"/>`:'').join('');
  const body=TNM==='ct'?`<g filter="url(#elBlur)" opacity=".38">${elCells((i,j)=>tnCol(elZ(i,j)))}</g>${elContours()}`:`<g filter="url(#elBlur)">${elCells(TNM==='el'?(i,j)=>tnCol(elZ(i,j)):(i,j)=>slCol(elSlope(i,j)))}</g>`;
  g.innerHTML=`<g clip-path="url(#elClip)">${body}</g>`;
  const lab0=TNM==='ct'?['Lines every 100 m, bold every 500 m']:null;
  const lg=TNM==='sl'?`linear-gradient(90deg,${slCol(0)},${slCol(3)})`:`linear-gradient(90deg,${TN_STOPS.map(([z,c],i)=>`rgb(${c}) ${Math.round(z/19)}%`).join(',')})`;
  const lab=TNM==='sl'?['0°','1.5°','3°+']:['0 m','500','1,000','1,500','1,900 m'];
  const lowTxt=ELLOW?`about ${ELLOW.z.toLocaleString()} m near ${esc(ELLOW.d)}`:'—';
  $('tnTx').innerHTML=`<div class="erh"><button class="erT" data-tnx="tog" aria-expanded="${!TNMIN}"><b>${LANG==='kn'?'ಭೂಪ್ರದೇಶ':'Terrain'}</b><span>Heights from a coarse 11 km grid</span></button><button data-tnx="tog" aria-label="${TNMIN?'Show details':'Hide details'}">${TNMIN?'▴':'▾'}</button><button data-tnx="close" aria-label="Close terrain">✕</button></div><div class="erbody">`+
   `<div class="tnleg" style="background:${lg}"></div><div class="tnlab">${(lab0||lab).map(t=>`<span>${t}</span>`).join('')}</div>`+
   `<p class="tnf"><b>Highest:</b> Mullayanagiri, 1,930 m (Chikkamagaluru). Next: Baba Budangiri 1,895 m, Kudremukh 1,892 m, Tadiandamol 1,748 m, Pushpagiri 1,712 m.</p>`+
   `<p class="tnf"><b>Lowest:</b> sea level on the Arabian Sea coast. Lowest inland spot on this grid: ${lowTxt}.</p>`+
   `<div class="erap">${TNM==='sl'?'Slope is averaged over 11 km, so real hillsides are much steeper.':'Approximate. The grid is too coarse for single hills; peak heights are rounded published figures.'}</div></div>`;
  bar.classList.toggle('min',TNMIN);
  drawTnM();
}
function drawTnM(){
  const m=$('gTn');if(FILTER!=='TR'||!ELV||!ELV.z){if(m.firstChild)m.innerHTML='';return}
  const s=svg.clientWidth?view.w/svg.clientWidth:1;let h='';
  const tx=(a,b,t,sz,it)=>`<text x="${a}" y="${b}" style="font:${it?'italic 600':'700'} ${sz*s}px Inter,sans-serif;fill:var(--ink);stroke:var(--bg);stroke-width:${3*s}px;paint-order:stroke;text-anchor:middle;pointer-events:none">${esc(t)}</text>`;
  if(TNM==='el')TN_REG.forEach(([n,ll])=>{const[a,b]=P(...ll);h+=tx(a,b,n,10,true)});
  TN_PEAKS.forEach(([n,kn,z,ll],i)=>{const[a,b]=P(...ll),r=6*s;h+=`<polygon points="${a},${b-r} ${a+r*.9},${b+r*.7} ${a-r*.9},${b+r*.7}" style="fill:${i?'#fff':'#d02a2a'};stroke:#222;stroke-width:${1.4*s}px;stroke-linejoin:round"><title>${esc(n)} ${z} m</title></polygon>`+(i===0||view.w<180?tx(a,b-r-3*s,`${LANG==='kn'?kn:n} ${z.toLocaleString()} m`,i?9.5:11):'')});
  if(ELLOW){const[a,b]=P(ELLOW.lo,ELLOW.la),r=6*s;h+=`<polygon points="${a},${b+r} ${a+r*.9},${b-r*.7} ${a-r*.9},${b-r*.7}" style="fill:#2b7fd0;stroke:#fff;stroke-width:${1.4*s}px;stroke-linejoin:round"><title>Lowest inland on grid: ${ELLOW.z} m</title></polygon>`+tx(a,b+r+11*s,`Low ~${ELLOW.z} m`,10)}
  m.innerHTML=h}
$('tnBar').addEventListener('click',e=>{const c=e.target.closest('[data-tnm],[data-tnx]');if(!c)return;
  if(c.dataset.tnm){TNM=c.dataset.tnm;try{localStorage.setItem(TNK,TNM)}catch(err){}drawTn();return}
  if(c.dataset.tnx==='close'){setFilter('');return}
  TNMIN=!TNMIN;drawTn();tnFit()});
// ---------- river explorer: course, districts, taluks, tributary tree, villages (riverdb.json, riverfeat.json, rivervil.json) ----------
var RXD=null,RXN=null,RXMIN=true,RXF=[],RXV={},RXVI=-1;const RXK='explored-ka-river';try{RXN=localStorage.getItem(RXK)}catch(e){}
const L2=(en,kn)=>LANG==='kn'?kn:en;
const RXNAME={'Hagari Or Vedavati':['Vedavati (Hagari)','ವೇದಾವತಿ'],'Gangavalli Or Bedti R':['Gangavalli (Bedti)','ಗಂಗಾವಳಿ'],'Aghnashini Or Tadri':['Aghanashini (Tadri)','ಅಘನಾಶಿನಿ'],'Kalinadi':['Kali','ಕಾಳಿ'],'Sharavati':['Sharavathi','ಶರಾವತಿ'],'Malprabha':['Malaprabha','ಮಲಪ್ರಭಾ'],'Ghatprabha':['Ghataprabha','ಘಟಪ್ರಭಾ'],'Vardha':['Varada','ವರದಾ'],'Kumadvati':['Kumudvathi','ಕುಮುದ್ವತಿ'],'Netravati':['Netravathi','ನೇತ್ರಾವತಿ'],'Hemavathi':['Hemavathi','ಹೇಮಾವತಿ'],'Lakshmantirtha':['Lakshmanatirtha','ಲಕ್ಷ್ಮಣತೀರ್ಥ'],'Arkavati':['Arkavathi','ಅರ್ಕಾವತಿ'],'Kumaradhari':['Kumaradhara','ಕುಮಾರಧಾರಾ'],'Manjra':['Manjra','ಮಂಜ್ರಾ'],'Markandeya':['Markandeya','ಮಾರ್ಕಂಡೇಯ']};
const RXLB={'Enters Karnataka':'ಕರ್ನಾಟಕ ಪ್ರವೇಶ','Leaves Karnataka':'ಕರ್ನಾಟಕ ನಿರ್ಗಮನ','Talakaveri':'ತಲಕಾವೇರಿ','Enters Tamil Nadu':'ತಮಿಳುನಾಡು ಪ್ರವೇಶ','Koodli (Tunga + Bhadra)':'ಕೂಡ್ಲಿ (ತುಂಗಾ+ಭದ್ರಾ)','Koodli':'ಕೂಡ್ಲಿ','Gangamoola':'ಗಂಗಾಮೂಲ','Source':'ಉಗಮ','Joins Tungabhadra':'ತುಂಗಭದ್ರೆಗೆ ಸಂಗಮ','Joins Krishna':'ಕೃಷ್ಣೆಗೆ ಸಂಗಮ','Joins Cauvery':'ಕಾವೇರಿಗೆ ಸಂಗಮ','Joins Ghataprabha':'ಘಟಪ್ರಭೆಗೆ ಸಂಗಮ','Joins Manjra':'ಮಂಜ್ರಾಗೆ ಸಂಗಮ','Joins Netravati':'ನೇತ್ರಾವತಿಗೆ ಸಂಗಮ','Kankumbi':'ಕಣಕುಂಬಿ','Javali':'ಜಾವಳಿ','Nandi Hills':'ನಂದಿ ಬೆಟ್ಟ','Ambutheertha':'ಅಂಬುತೀರ್ಥ','Arabian Sea':'ಅರಬ್ಬೀ ಸಮುದ್ರ','Course ends':'ಹರಿವು ಮುಕ್ತಾಯ','Course ends (map data stops)':'ಹರಿವು ಮುಕ್ತಾಯ','Coast':'ಕರಾವಳಿ'};
const rxLb=t=>LANG==='kn'&&RXLB[t]?RXLB[t]:t;
const rxNm=r=>{const x=RXNAME[r.n];return LANG==='kn'?(x?x[1]:r.kn||r.n):(x?x[0]:r.n)};
const rxName=n=>{const r=RXD&&RXD.find(x=>x.n===n);if(r)return rxNm(r);const o=RIV.find(x=>x.n===n);return LANG==='kn'&&o&&o.k?o.k:n.replace(/ R$/,'').replace(/ Or /,' / ')};
const rxD=n=>{const d=D.find(x=>x.n===n);return d?nm(d):n};
function loadRx(){return RXD?Promise.resolve(RXD):Promise.all([getJSON('riverdb.json'),getJSON('riverfeat.json').catch(()=>[]),getJSON('rivervil.json').catch(()=>({}))]).then(([x,f,v])=>{RXF=Array.isArray(f)?f:[];RXV=v&&typeof v==='object'?v:{};return RXD=Array.isArray(x)?x:[]}).catch(()=>RXD=[])}
const rxPl=ls=>ls.map(l=>'M'+l.map(([lo,la])=>P(lo,la).map(v=>v.toFixed(2)).join(' ')).join('L')).join('');
const rxLines=n=>{const r=RIV.find(x=>x.n===n);return r?r.l:[]};
function rxBounds(c){let b=[1e9,1e9,-1e9,-1e9];c.path.forEach(([lo,la])=>{b=[Math.min(b[0],lo),Math.min(b[1],la),Math.max(b[2],lo),Math.max(b[3],la)]});return b}
function rxFit(){loadRx().then(()=>{const c=RXD&&RXD.find(x=>x.n===RXN)||RXD&&RXD[0];if(c&&c.path&&c.path.length)fitAbove(rxBounds(c),$('rxBar'))})}
// the tributary tree: each tributary that is also in the list is opened out, down to four levels
function rxTree(c,seen,d){
  return '<ul class="rxtree">'+c.tribs.map(t=>{const sub=RXD.find(x=>x.n===t.n),nx=sub&&!seen.has(t.n)&&d<4?(seen.add(t.n),sub.tribs.length?rxTree(sub,seen,d+1):''):'';
    return `<li>${sub?`<button class="rxl" data-rxn="${esc(t.n)}">${esc(rxName(t.n))}</button>`:`<span class="rxo">${esc(rxName(t.n))}</span>`}<small> · ${t.km} ${L2('km','ಕಿ.ಮೀ')} · ${L2('joins at','ಸಂಗಮ')} ${t.ch} ${L2('km','ಕಿ.ಮೀ')}</small>${nx}</li>`}).join('')+'</ul>'}
const rxVn=v=>LANG==='kn'&&v[1]?v[1]:v[0];
function rxVillages(c){
  const vs=RXV[c.n]||[];if(!vs.length)return'';let h='',last='';
  vs.forEach((v,i)=>{const tk=byId[v[2]];if(v[2]!==last){h+=(last?'</p>':'')+`<p class="rxg"><b>${esc(tk?nm(tk):'')}</b> `;last=v[2]}h+=`<button class="rxv${i===RXVI?' on':''}" data-rxv="${i}">${esc(rxVn(v))}</button> `});
  return `<details class="erap"><summary>${vs.length} ${L2('villages along the river, from the source','ಗ್ರಾಮಗಳು ನದಿಯ ದಡದಲ್ಲಿ, ಉಗಮದಿಂದ')}</summary>${h}</p></details>`}
function drawRx(){
  const g=$('gRx'),bar=$('rxBar'),m=$('gRm');
  if(FILTER!=='RX'){g.innerHTML='';m.innerHTML='';bar.classList.remove('on');return}
  bar.classList.add('on');const tp=$('tip');if(tp)tp.hidden=true;
  if(!RXD){$('rxTx').textContent=L2('Loading…','ಲೋಡ್ ಆಗುತ್ತಿದೆ…');loadRx().then(drawRx);return}
  if(!RXD.length){$('rxTx').textContent=L2('The river data could not load. Check your connection and try again.','ನದಿ ಮಾಹಿತಿ ಲೋಡ್ ಆಗಲಿಲ್ಲ. ಸಂಪರ್ಕ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.');$('rxChips').innerHTML='';g.innerHTML='';m.innerHTML='';return}
  if(!D.length||!RIV.length)return;
  const c=RXD.find(x=>x.n===RXN)||RXD[0];if(RXN!==c.n)RXVI=-1;RXN=c.n;
  $('rxChips').innerHTML=RXD.map(x=>`<button data-rxn="${esc(x.n)}" class="${x.n===c.n?'on':''}">${esc(rxNm(x))}</button>`).join('');
  {const on=$('rxChips').querySelector('.on');if(on)on.scrollIntoView({inline:'center',block:'nearest'})}
  const tint=D.map(u=>c.dists.includes(u.n)&&u.r?`<path d="${SHP[u.n]??=dpath(u.r)}" style="fill:hsl(208 80% 55%);fill-opacity:.16"/>`:'').join('');
  const trib=c.tribs.map(t=>rxPl(rxLines(t.n))).join('');
  const main=rxPl(rxLines(c.n));
  g.innerHTML=tint+`<path d="${trib}" class="rxt"/><path d="${main}" class="rxc"/><path d="${main}" class="rxm"/>`;
  const nm0=rxNm(c),kn=LANG==='kn';
  const ff=RXF.filter(x=>x.r===c.n),dm=ff.filter(x=>x.k==='dam').map(x=>kn&&x.kn?x.kn:x.n),fl=ff.filter(x=>x.k==='fall').map(x=>kn&&x.kn?x.kn:x.n);
  const src=kn&&c.sk?c.sk:c.srcT||L2('Start of the course in this map data: near '+(c.srcD?rxD(c.srcD):'the state border')+'.','ನಕ್ಷೆ ದತ್ತಾಂಶದಲ್ಲಿ ಹರಿವಿನ ಆರಂಭ: '+(c.srcD?rxD(c.srcD):'ರಾಜ್ಯದ ಗಡಿ')+' ಬಳಿ.');
  const end=kn&&c.ek?c.ek:c.endT||L2('End of the course in this map data: near '+(c.mouthD?rxD(c.mouthD):'the state border')+'.','ನಕ್ಷೆ ದತ್ತಾಂಶದಲ್ಲಿ ಹರಿವಿನ ಅಂತ್ಯ: '+(c.mouthD?rxD(c.mouthD):'ರಾಜ್ಯದ ಗಡಿ')+' ಬಳಿ.');
  const into=c.into&&RXD.some(x=>x.n===c.into)?` ${L2('Flows into the','ಸೇರುವ ನದಿ:')} <button class="rxl" data-rxn="${esc(c.into)}">${esc(rxName(c.into))}</button>${kn?'':'.'}`:'';
  const nTr=(function f(x,s){let n=0;for(const t of x.tribs){n++;const o=RXD.find(z=>z.n===t.n);if(o&&!s.has(t.n)){s.add(t.n);n+=f(o,s)}}return n})(c,new Set([c.n]));
  $('rxTx').innerHTML=`<div class="erh"><button class="erT" data-rxx="tog" aria-expanded="${!RXMIN}"><b>${esc(nm0)}</b><span>${c.km} ${L2('km in Karnataka','ಕಿ.ಮೀ ಕರ್ನಾಟಕದಲ್ಲಿ')}</span></button><button data-rxx="tog" aria-label="${RXMIN?L2('Show details','ವಿವರ ತೋರಿಸಿ'):L2('Hide details','ವಿವರ ಮರೆಮಾಡಿ')}">${RXMIN?'▴':'▾'}</button><button data-rxx="close" aria-label="${L2('Close river explorer','ನದಿ ಅನ್ವೇಷಣೆ ಮುಚ್ಚಿ')}">✕</button></div><div class="erbody">`+
   `<p class="tnf"><b>${L2('Source','ಉಗಮ')}:</b> ${esc(src)}</p>`+
   `<p class="tnf"><b>${L2('End','ಅಂತ್ಯ')}:</b> ${esc(end)}${into}</p>`+
   (c.basin?`<p class="tnf"><b>${L2('Basin','ಜಲಾನಯನ')}:</b> ${esc(kn&&c.bk?c.bk:c.basin)}</p>`:'')+
   `<p class="tnf"><b>${L2('Districts, from the source','ಜಿಲ್ಲೆಗಳು, ಉಗಮದಿಂದ')}:</b> ${c.dists.map(rxD).map(esc).join(' → ')}</p>`+
   `<details class="erap"><summary>${c.tals.length} ${L2('taluks on its course','ತಾಲ್ಲೂಕುಗಳು ಹರಿವಿನ ಮಾರ್ಗದಲ್ಲಿ')}</summary>${c.tals.map(t=>{const[a,b]=t.split('|'),u=T.find(x=>x.n===a&&x.dt===b);return esc(u?nm(u):a)+' ('+esc(rxD(b))+')'}).join(', ')}</details>`+
   (c.tribs.length?`<details class="erap"><summary>${L2('Tributary tree','ಉಪನದಿಗಳ ಮರ')} (${nTr}${c.minor?'+'+c.minor:''})</summary>${rxTree(c,new Set([c.n]),0)}${c.minor?`<p class="muted">${L2('Plus '+c.minor+' smaller streams that are not listed.','ಇದಲ್ಲದೆ ಪಟ್ಟಿ ಮಾಡದ '+c.minor+' ಸಣ್ಣ ತೊರೆಗಳು.')}</p>`:''}</details>`:c.minor?`<p class="tnf"><b>${L2('Tributaries','ಉಪನದಿಗಳು')}:</b> ${c.minor} ${L2('smaller streams.','ಸಣ್ಣ ತೊರೆಗಳು.')}</p>`:'')+
   rxVillages(c)+
   (dm.length?`<p class="tnf"><b>${L2('Dams and reservoirs','ಅಣೆಕಟ್ಟುಗಳು ಮತ್ತು ಜಲಾಶಯಗಳು')}:</b> ${dm.map(esc).join(', ')}.</p>`:c.dams?`<p class="tnf"><b>${L2('Dams and falls','ಅಣೆಕಟ್ಟು ಮತ್ತು ಜಲಪಾತ')}:</b> ${esc(c.dams)}</p>`:'')+
   (fl.length?`<p class="tnf"><b>${L2('Waterfalls','ಜಲಪಾತಗಳು')}:</b> ${fl.map(esc).join(', ')}.</p>`:'')+
   (c.partial?`<p class="tnf">${L2('The river line in this map data has gaps, so its course may look broken.','ಈ ನಕ್ಷೆ ದತ್ತಾಂಶದಲ್ಲಿ ನದಿ ರೇಖೆಯಲ್ಲಿ ಅಂತರಗಳಿವೆ, ಆದ್ದರಿಂದ ಹರಿವು ತುಂಡಾದಂತೆ ಕಾಣಬಹುದು.')}</p>`:'')+
   (c.dir?'':`<p class="tnf">${L2('The flow direction could not be worked out for this river.','ಈ ನದಿಯ ಹರಿವಿನ ದಿಕ್ಕು ತಿಳಿಯಲಿಲ್ಲ.')}</p>`)+
   `<div class="erap">${L2('The course, districts, taluks, tributaries and villages (within 2 km of the river) come from the river lines and village points in this app and may miss small streams. Brown squares are dams and reservoirs and teal diamonds are waterfalls, from OpenStreetMap. Source and end notes were written by hand; please report mistakes.','ಹರಿವು, ಜಿಲ್ಲೆ, ತಾಲ್ಲೂಕು, ಉಪನದಿ ಮತ್ತು ಗ್ರಾಮಗಳು (ನದಿಯ 2 ಕಿ.ಮೀ ಒಳಗೆ) ಈ ಆ್ಯಪ್‌ನ ನದಿ ರೇಖೆ ಮತ್ತು ಗ್ರಾಮ ಬಿಂದುಗಳಿಂದ ಬಂದಿವೆ; ಸಣ್ಣ ತೊರೆಗಳು ಬಿಟ್ಟುಹೋಗಿರಬಹುದು. ಕಂದು ಚೌಕ: ಅಣೆಕಟ್ಟು/ಜಲಾಶಯ, ನೀಲಹಸಿರು ವಜ್ರ: ಜಲಪಾತ (OpenStreetMap). ಉಗಮ ಮತ್ತು ಅಂತ್ಯದ ಟಿಪ್ಪಣಿಗಳನ್ನು ಕೈಯಿಂದ ಬರೆಯಲಾಗಿದೆ; ತಪ್ಪುಗಳಿದ್ದರೆ ತಿಳಿಸಿ.')}</div></div>`;
  bar.classList.toggle('min',RXMIN);
  drawRxM();
}
function drawRxM(){
  const m=$('gRm');if(FILTER!=='RX'||!RXD||!RXD.length){if(m.firstChild)m.innerHTML='';return}
  const c=RXD.find(x=>x.n===RXN);if(!c){m.innerHTML='';return}
  const s=svg.clientWidth?view.w/svg.clientWidth:1;let h='';
  const tx=(a,b,t,sz)=>{const f=(a-view.x)/view.w,an=f<.22?'start':f>.78?'end':'middle';return `<text x="${a}" y="${b}" style="font:700 ${sz*s}px Inter,sans-serif;fill:var(--ink);stroke:var(--bg);stroke-width:${3*s}px;paint-order:stroke;text-anchor:${an};pointer-events:none">${esc(t)}</text>`};
  const vs=RXV[c.n]||[];
  if(view.w<120)vs.forEach((v,i)=>{if(i===RXVI)return;const[a,b]=P(v[3],v[4]);if(a<view.x||a>view.x+view.w||b<view.y||b>view.y+view.h)return;h+=`<circle cx="${a}" cy="${b}" r="${2*s}" style="fill:#fff;stroke:#1d6fd6;stroke-width:${1*s}px"/>`+(view.w<45?tx(a,b-4*s,rxVn(v),8.5):'')});
  if(c.dir&&c.path.length>8)for(let i=5;i<c.path.length-2;i+=7){const a=P(...c.path[i-1]),b=P(...c.path[i+1]),q=P(...c.path[i]),ang=Math.atan2(b[1]-a[1],b[0]-a[0]),r=5.5*s,
    pt=[[r,0],[-r*.8,r*.7],[-r*.8,-r*.7]].map(([x,y])=>`${(q[0]+x*Math.cos(ang)-y*Math.sin(ang)).toFixed(2)},${(q[1]+x*Math.sin(ang)+y*Math.cos(ang)).toFixed(2)}`).join(' ');
    h+=`<polygon points="${pt}" style="fill:#fff;stroke:#1d6fd6;stroke-width:${1.2*s}px;stroke-linejoin:round"/>`}
  c.tribs.forEach(t=>{const[a,b]=P(...t.at);h+=`<circle cx="${a}" cy="${b}" r="${3.4*s}" style="fill:#5aa9e6;stroke:#fff;stroke-width:${1*s}px"><title>${esc(rxName(t.n))}</title></circle>`+(view.w<150||t.km>=100?tx(a,b-6*s,rxName(t.n),9.5):'')});
  RXF.filter(x=>x.r===c.n).forEach(x=>{const[a,b]=P(...x.p);h+=x.k==='dam'?`<rect x="${a-4*s}" y="${b-4*s}" width="${8*s}" height="${8*s}" style="fill:#b5651d;stroke:#fff;stroke-width:${1.2*s}px"/>`:`<polygon points="${a},${b-5.5*s} ${a+4.5*s},${b} ${a},${b+5.5*s} ${a-4.5*s},${b}" style="fill:#0e9aa7;stroke:#fff;stroke-width:${1.2*s}px"/>`;if(view.w<120)h+=tx(a,b+(x.k==='dam'?-7:-8)*s,(LANG==='kn'&&x.kn?x.kn:x.n).replace(/ \(.*\)/,''),9)});
  const[sa,sb]=P(...c.src),[ma,mb]=P(...c.mouth);
  h+=`<circle cx="${sa}" cy="${sb}" r="${5.5*s}" style="fill:#fff;stroke:#1d6fd6;stroke-width:${2.4*s}px"/>`+tx(sa,sb-9*s,rxLb(c.lab[0]),10.5);
  h+=`<rect x="${ma-5*s}" y="${mb-5*s}" width="${10*s}" height="${10*s}" rx="${2*s}" style="fill:#1d6fd6;stroke:#fff;stroke-width:${1.6*s}px"/>`+tx(ma,mb+16*s,rxLb(c.lab[1]),10.5);
  if(RXVI>=0&&vs[RXVI]){const v=vs[RXVI],[a,b]=P(v[3],v[4]);h+=`<circle cx="${a}" cy="${b}" r="${5*s}" style="fill:#e8590c;stroke:#fff;stroke-width:${1.6*s}px"/>`+tx(a,b-9*s,rxVn(v),11)}
  m.innerHTML=h}
$('rxBar').addEventListener('click',e=>{const c=e.target.closest('[data-rxn],[data-rxx],[data-rxv]');if(!c)return;
  if(c.dataset.rxv!=null){const v=(RXV[RXN]||[])[+c.dataset.rxv];if(!v)return;RXVI=+c.dataset.rxv;$('rxTx').querySelectorAll('.rxv').forEach(b=>b.classList.toggle('on',b===c));drawRxM();fitAbove([v[3]-.03,v[4]-.03,v[3]+.03,v[4]+.03],$('rxBar'));return}
  if(c.dataset.rxn){RXN=c.dataset.rxn;RXVI=-1;try{localStorage.setItem(RXK,RXN)}catch(err){}drawRx();rxFit();return}
  if(c.dataset.rxx==='close'){setFilter('');return}
  RXMIN=!RXMIN;drawRx();rxFit()});

function setFilter(k,quiet){
  if(k&&!quiet&&needPro(FREE_VIEWS.includes(k),'This map view'))return;   // quiet: restoring the saved choice on start-up, so no zooming and no tip
  FILTER=k;for(const [f] of FL)if(f)svg.classList.toggle('f-'+f,f===k);svg.classList.toggle('f-on',!!k);
  try{localStorage.setItem('explored-ka-filter',k)}catch(e){}
  drawFilt();applyLY();if(k==='HM')paint();if(k==='FG'){fogTexInit();drawFog()}drawShade();drawEra();drawTn();drawRx();if(!quiet&&(k==='PD'||k==='PT'))toast('Darker means more of its places are visited. Grey: none listed.');
  if(quiet){labels();return}
  if(k==='ER'){try{if(NEARMAP)$('nrBarX').click()}catch(err){}ERSEL=null;drawEra();eraFit()}
  if(k==='RX'){try{if(NEARMAP)$('nrBarX').click()}catch(err){}RXMIN=true;loadRx().then(()=>{drawRx();rxFit()})}
  if(k==='TR'){try{if(NEARMAP)$('nrBarX').click()}catch(err){}loadElev().then(()=>{drawTn();tnFit()})}
  if(k==='V'&&view.w>=120)zoom(90/view.w);
  if(k==='W'&&view.w>=90)fitBLR();
  labels();
  const msg={FG:'Dark fog covers everything you have not explored. Each place you visit lifts it.',PL:'Tap a pin for details · a white dot means you have been there',HM:'Darker taluks are more explored',H:'Tap a hobli to see its details',FO:'Tap a forest or park for details',V:'Zoom in to see village boundaries · switch on “Village names” to label them',W:'Wards of Bengaluru and 273 towns · zoom into a town',ER:'Pick a period at the bottom. Shaded areas are approximate.',TR:'Terrain: pick Elevation, Contours or Slope at the bottom',MT:'Western Ghats and Eastern Ghats (approximate) with main peaks',RV:'Major rivers and streams'}[k];if(msg)toast(msg);
}
$('lyr').addEventListener('click',e=>{if(!e.target.closest('#filt,#filt2'))return;const b=e.target.closest('[data-f]');if(!b||needPro(FREE_VIEWS.includes(b.dataset.f),'This map view'))return;setFilter(b.dataset.f===FILTER?'':b.dataset.f)});
// focus on a district / taluk
function drawFocus(){
  const dn=$('fD').value;
  $('fD').innerHTML=`<option value="">${LANG==='kn'?'ಇಡೀ ಕರ್ನಾಟಕ':'All Karnataka'}</option>`+[...D].sort((a,b)=>nm(a).localeCompare(nm(b))).map(d=>`<option value="${esc(d.n)}">${esc(nm(d))}</option>`).join('');$('fD').value=dn;
}
function setMask(rs){$('gMask').innerHTML=rs?`<path d="M-3000 -3000H3000V3000H-3000Z${dpath(rs)}"/>`:''}
$('fD').addEventListener('change',()=>{const d=D.find(x=>x.n===$('fD').value);try{offState()}catch(e){}
  if(!d){$('fT').hidden=true;setMask(null);fitAll();return}
  const ts=T.filter(t=>t.dt===d.n).sort((a,b)=>nm(a).localeCompare(nm(b)));
  $('fT').innerHTML=`<option value="">${LANG==='kn'?'ಎಲ್ಲಾ ತಾಲ್ಲೂಕು':'All taluks'}</option>`+ts.map(t=>`<option value="${t.id}">${esc(nm(t))}</option>`).join('');$('fT').hidden=false;
  setMask(d.r);fitB(d.b,1.1)});
$('fT').addEventListener('change',()=>{const t=byId[$('fT').value];if(!t){$('fD').dispatchEvent(new Event('change'));return}setMask(t.r);fitB(t.b,1.25)});
// info sheet for hobli / forest / park / town ward
function vInHobli(h){let n=0;for(const k in V)if(k[0]==='v'&&V[k].h===h)n++;return n}
function info(u,kind){
  if(!u)return;const fm=x=>x.toFixed(5),tk=byId[u.t||u.tkk];sel=kind==='kw'?u:null;
  const title={h:'Hobli',fo:'Forest',pa:u.cat||'Protected area',kw:'Ward'}[kind];
  let rows=`<div>Area<b>${u.a<100?(+u.a).toFixed(2):Math.round(u.a).toLocaleString()} km²</b></div>`;
  if(u.p)rows+=`<div>Boundary length<b>${(+u.p).toFixed(1)} km</b></div>`;
  if(u.c)rows+=`<div>Centre point<b>${fm(u.c[1])}, ${fm(u.c[0])}</b></div>`;
  if(kind==='fo')rows+=`<div>Type<b>${esc(u.ty||'—')}</b></div>`;
  if(kind==='pa'&&u.yr)rows+=`<div>Established<b>${esc(u.yr)}</b></div>`;
  if(tk)rows+=`<div>Taluk<b>${esc(nm(tk))}</b></div><div>District<b>${esc(nm(D.find(d=>d.n===tk.dt)))}</b></div>`;
  let extra='';
  if(kind==='h'&&u.nv){const n=vInHobli(u.id);extra=`<div class="box"><div class="muted">Villages explored in this hobli</div><b style="font:800 22px Outfit">${n} of ${u.nv}</b><div class="pb"><i style="width:${Math.min(100,n/u.nv*100)}%"></i></div></div>`}
  const v=V[u.id];
  const nmU=kind==='kw'?(u.n+(u.no?` (ward ${u.no})`:'')):LANG==='kn'&&u.k?u.k:u.n;
  openS(`<h3>${esc(nmU)}</h3>${kind==='h'&&alt(u)?`<div class="altn">${esc(alt(u))}</div>`:''}<div class="muted">${title}${kind==='kw'?` · ${esc(LANG==='kn'&&u.tk?u.tk:u.town)} ${esc(u.ty||'')}`:''}</div>
  ${kind==='kw'?`<span class="badge ${v?'v':''}">${v?'Visited '+new Date(v.t).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'}):'Not visited yet'}</span> ${proofTag(v)}`:''}
  <div class="kv">${rows}</div>${extra}${kind==='kw'&&v?journalBox(u):''}
  <div class="row">${kind==='kw'?`<button class="btn ${v?'ghost':'vi'}" data-i="kwtog">${v?'Remove from visited':markLbl()}</button>`:''}<button class="btn ghost" data-i="zoom">Zoom to area</button></div>
  ${kind==='h'?'<div class="row"><button class="btn ghost" data-i="hv">Show its villages</button></div>':''}
  <div class="row"><button class="btn ghost" data-i="gj">Copy boundary as GeoJSON</button><button class="btn ghost" data-close>Close</button></div>`);
  $('sheet').dataset.kind=kind;$('sheet')._u=u;paint();if(kind==='kw'&&v)journalFill(u.id);
}
$('sheet').addEventListener('click',async e=>{const b=e.target.closest('[data-i]');if(!b)return;const u=$('sheet')._u,kind=$('sheet').dataset.kind;if(!u)return;
  const bb=u.b||(()=>{let b=[1e9,1e9,-1e9,-1e9];u.r.forEach(r=>r.forEach(([lo,la])=>{b=[Math.min(b[0],lo),Math.min(b[1],la),Math.max(b[2],lo),Math.max(b[3],la)]}));return b})();
  if(b.dataset.i==='zoom'||b.dataset.i==='hv'){closeS();tab('mapV');fitB(bb,1.4);if(b.dataset.i==='hv'){setMask(u.r);if(FILTER!=='V')setFilter('V')}}
  if(b.dataset.i==='kwtog'){if(V[u.id]){if(!sureRemove(u))return;unmark(u);paint();info(u,kind)}else needPhoto([u],()=>{paint();info(u,kind)})}
  if(b.dataset.i==='gj'){const g={type:'Feature',properties:{name:u.n,kind},geometry:u.r.length>1?{type:'MultiPolygon',coordinates:u.r.map(r=>[r])}:{type:'Polygon',coordinates:[u.r[0]]}};try{await navigator.clipboard.writeText(JSON.stringify(g));toast('Boundary copied')}catch(err){toast('Copy blocked here')}}
});
const _labels=labels;labels=function(){_labels();if(MTN)drawPeaks();lazyLayers();drawNear();drawErM();drawTnM();drawRxM()};
const _paint=paint;paint=function(){_paint();drawPins();drawFog();drawNear();exRefresh();if(typeof bkCheck==='function')bkCheck()};
// tourist-place pins: one per place, coloured by collection, with a white dot once you have been there
const PIN_HUE=[262,12,200,140,35,320];
// shade each district (or taluk) by the share of its listed places you have visited
const SHP={};
function drawShade(){const g=$('gSh');if(!g)return;const m=FILTER==='PD'?'D':FILTER==='PT'?'T':'';if(!m||!T.length){if(g.firstChild)g.innerHTML='';return}
  const cnt={};UNIQ.forEach(p=>{const t=byId[p.it.t];if(!t)return;const key=m==='D'?t.dt:t.id,c=cnt[key]??=[0,0];c[1]++;if(itemDone(p.it))c[0]++});
  g.innerHTML=(m==='D'?D:T).map(u=>{if(!u.r)return'';const key=m==='D'?u.n:u.id,c=cnt[key],d=SHP[key]??=dpath(u.r);
    if(!c)return`<path d="${d}" style="fill:var(--ward);fill-opacity:.7"/>`;
    const fr=c[0]/c[1];return`<path d="${d}" style="fill:var(--vi);fill-opacity:${fr?(.25+.65*fr).toFixed(2):'.08'}"/>`}).join('')}
function drawPins(){
  if(!T.length||svg.classList.contains('hidePL')||typeof COLS==='undefined'){if($('gPl').firstChild)$('gPl').innerHTML='';return}
  const s=svg.clientWidth?view.w/svg.clientWidth:1,r=7*s*ST.pin,nameZ=view.w<110;let h='';
  UNIQ.forEach(({k,j,it})=>{const ks=PTH.size?(MEM.get(pid(it))||[k]).filter(x=>!PTH.has(x)):[k];if(!ks.length)return;const hue=SCH[ks[0]]??260;
    it.xy??=P(it.ll[0],it.ll[1]);const[x,y]=it.xy;
    if(x<view.x-r||x>view.x+view.w+r||y<view.y-r||y>view.y+view.h+r)return;
    const done=itemDone(it);
    h+=`<g data-pl="${k}:${j}" class="pin"><circle cx="${x}" cy="${y}" r="${r}" fill="hsl(${hue} 70% 48%)"${wished(k,it)?' style="stroke:#f5b301;stroke-width:4"':''}/>${done?`<circle cx="${x}" cy="${y}" r="${r*.38}" fill="#fff"/>`:''}<title>${esc(exName(it))}</title></g>`;
    if(nameZ)h+=`<text class="pn" x="${x}" y="${y-r*1.7}" style="font-size:${11*s}px;stroke-width:${3*s}px">${esc(exName(it))}</text>`});
  $('gPl').innerHTML=h;
}
// fog of war: dark fog over everything you have not explored. Each place you visit lifts it in a soft circle
// (taluks and wards lift their whole shape plus a halo). A new place's circle grows open.
const fogPaths={};let FOGNEW=null,FOGPCT=0,FOGPREV=null,FOGTEX=false;
const FOGMS=[1,2,5,10,25,50,75];
function fogTexInit(){if(FOGTEX)return;FOGTEX=true;const n=256,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),im=x.createImageData(n,n),G=[3,6,12],A=[1,.6,.35],gr=G.map(g=>Array.from({length:g*g},Math.random)),sm=t=>t*t*(3-2*t);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){let v=0,tot=0;G.forEach((g,o)=>{const fx=i/n*g,fy=j/n*g,x0=Math.floor(fx),y0=Math.floor(fy),tx=sm(fx-x0),ty=sm(fy-y0),r=(p,q)=>gr[o][(q%g)*g+(p%g)];
    v+=((r(x0,y0)*(1-tx)+r(x0+1,y0)*tx)*(1-ty)+(r(x0,y0+1)*(1-tx)+r(x0+1,y0+1)*tx)*ty)*A[o];tot+=A[o]});v/=tot;
    const k=(j*n+i)*4;im.data[k]=205;im.data[k+1]=225;im.data[k+2]=220;im.data[k+3]=Math.max(0,Math.min(110,(v-.38)*1.4*255))}
  x.putImageData(im,0,0);$('fogTexI').setAttribute('href',c.toDataURL())}
function drawFog(){
  if(!T.length)return;
  const on=svg.classList.contains('f-FG'),s=svg.clientWidth?view.w/svg.clientWidth:1,m=ST.fogR||1,minR=10*s;let h='',area=0;
  for(const k in V){
    const u=byId[k],isShape=u&&u.r&&k[0]!=='v',nw=k===FOGNEW;
    if(isShape){area+=u.a||0;
      h+=`<path d="${fogPaths[k]??=dpath(u.r)}">${nw?'<animate attributeName="opacity" from="0" to="1" dur="1.1s" fill="freeze"/>':''}</path>`;
      const b=u.b;if(b){const a=P(b[0],b[3]),c=P(b[2],b[1]),R=Math.max(6*m,minR*.6);   // a halo around the shape
        h+=`<circle cx="${((a[0]+c[0])/2).toFixed(1)}" cy="${((a[1]+c[1])/2).toFixed(1)}" r="${R.toFixed(1)}">${nw?`<animate attributeName="r" from="0" to="${R.toFixed(1)}" dur="1.1s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".22 1 .36 1"/>`:''}</circle>`}
      continue}
    const b=V[k].b||u?.b;if(!b)continue;
    const a=P(b[0],b[3]),c=P(b[2],b[1]),km=Math.max(Math.hypot(c[0]-a[0],c[1]-a[1])*.75,5*m),r=Math.max(km,minR);area+=Math.PI*km*km;
    h+=`<circle cx="${((a[0]+c[0])/2).toFixed(1)}" cy="${((a[1]+c[1])/2).toFixed(1)}" r="${r.toFixed(1)}">${nw?`<animate attributeName="r" from="0" to="${r.toFixed(1)}" dur="1.1s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".22 1 .36 1"/>`:''}</circle>`}
  FOGPCT=TOTAL?Math.min(100,area/TOTAL*100):0;
  if(FOGPREV!==null){const hit=FOGMS.filter(x=>FOGPREV<x&&FOGPCT>=x).pop();if(hit)toast(`The fog over Karnataka is ${hit}% cleared`)}
  FOGPREV=FOGPCT;
  const hud=$('fogHud');if(hud){hud.style.display=on?'flex':'none';$('fogPct').textContent=(FOGPCT<10?FOGPCT.toFixed(1):Math.round(FOGPCT))+'%'}
  if(!on)return;
  $('fogH').innerHTML=h;$('fogB').setAttribute('stdDeviation',(4*s).toFixed(2));
}
function lazyLayers(){if(!T.length)return;drawPins();drawFog();const E=effLY(),z=view.w;if((E.H||LBL.H)&&!HOB)loadHob();if((E.FO||E.PA)&&!FOR&&(FILTER==='FO'||z<300))loadFor();if(E.MT&&!MTN)loadMtn();if(E.RD&&!ROADS)loadRoads()}
let ROADS=null;
async function loadRoads(){
  ROADS=[];
  try{const r=await getJSON('roads.json'),pl=ls=>'M'+ls.map(l=>l.map(([lo,la])=>P(lo,la).map(v=>v.toFixed(2)).join(' ')).join('L')).join('M');
    $('gRd').innerHTML=['sc','pr','sh'].map(k=>`<path class="${k}" d="${pl(r[k]||[])}"/>`).join('');ROADS=r}
  catch(e){ROADS=null;toast('Could not load the roads layer')}
}
drawFilt();drawLbl();applyLY();

// ---------- GPS auto-marking: live tracking, track import, trip simulator ----------
var TRK=[];try{TRK=JSON.parse(localStorage.getItem('explored-ka-tracks'))||[]}catch(e){}
const saveTrk=()=>{try{localStorage.setItem('explored-ka-tracks',JSON.stringify(TRK.slice(-30)))}catch(e){}};
function drawTracks(live,only){
  const pl=pts=>pts.length>1?'M'+pts.map(([lo,la])=>P(lo,la).map(v=>v.toFixed(3)).join(' ')).join('L'):'';
  let h=ST.trips&&!only?TRK.map(t=>`<path d="${pl(t.p)}"/>`).join(''):'';
  if(live&&live.length){h+=`<path d="${pl(live)}"/>`;const[x,y]=P(...live[live.length-1]);const s=svg.clientWidth?view.w/svg.clientWidth:1;h+=`<circle cx="${x}" cy="${y}" r="${7*s}"/>`}
  $('gTr').innerHTML=h;
}
function km2pts(a,b){const kx=111.32*Math.cos(a[1]*Math.PI/180);return Math.hypot((b[0]-a[0])*kx,(b[1]-a[1])*110.57)}
// one track engine for live GPS, imported files and the simulator
function Engine(){
  const st={prev:null,cur:null,curW:null,added:[],skipped:0,jumps:0,pts:[],lastKept:null};
  async function unitsAt(lo,la){
    if(st.cur&&st.cur.r.some(r=>inRing(lo,la,r))&&(!st.curW||st.curW.r.some(r=>inRing(lo,la,r))))return null;
    let u=hit(Wd,lo,la),kw=null;
    if(!u){const t=hit(T,lo,la)||hit(SXT,lo,la);if(!t)return{u:null};try{const vs=await loadTile(t.id);u=hit(vs,lo,la);const ws=KWT[t.id];kw=ws&&hit(ws,lo,la)}catch(e){}}
    return{u,kw};
  }
  async function add(lo,la,time,acc){
    if(acc!=null&&acc>150){st.skipped++;return}
    const p=[lo,la];
    if(st.prev){const d=km2pts(st.prev.p,p),dt=(time-st.prev.t)/3600000;
      if(dt>0&&d/dt>180&&d>2){st.jumps++;st.prev={p,t:time};return}   // unrealistic jump: skip, restart from here
      if(d>0.15&&d<8&&dt<1){const n=Math.min(60,Math.floor(d/0.15));for(let i=1;i<n;i++){const f=i/n;await hitPt(st.prev.p[0]+(lo-st.prev.p[0])*f,st.prev.p[1]+(la-st.prev.p[1])*f,st.prev.t+(time-st.prev.t)*f)}}
    }
    await hitPt(lo,la,time);st.prev={p,t:time};
    if(!st.lastKept||km2pts(st.lastKept,p)>0.05){st.pts.push([+lo.toFixed(5),+la.toFixed(5)]);st.lastKept=p}
  }
  async function hitPt(lo,la,time){
    const r=await unitsAt(lo,la);if(!r)return;
    if(r.u){st.cur=r.u;if(!V[r.u.id]){V[r.u.id]={...entry(r.u,time),src:'gps',pf:'gps'};st.added.push(r.u)}}
    st.curW=r.kw||null;if(r.kw&&!V[r.kw.id]){V[r.kw.id]={...entry(r.kw,time),src:'gps',pf:'gps'};st.added.push(r.kw)}
  }
  return{st,add};
}
function finishTrip(st,name,showSum=true){
  if(st.pts.length>1){TRK.push({n:name,d:Date.now(),p:st.pts});saveTrk()}
  save();paint();drawTracks();
  if(!showSum)return;
  const nb=badges().filter(b=>b.ok&&!finishTrip.before?.has(b.id));if(nb.length)setTimeout(()=>badgeParty(nb),900);
  const vil=st.added.filter(u=>isV(u)).length,wd=st.added.length-vil;
  openS(`<h3>${st.added.length?`${st.added.length} new place${st.added.length>1?'s':''} explored!`:'No new places on this trip'}</h3>
  <p class="muted">${esc(name)} · ${vil} village${vil===1?'':'s'}${wd?` and ${wd} ward${wd===1?'':'s'}`:''} coloured in automatically, marked <span class="gps">GPS</span>.${st.skipped?` ${st.skipped} inaccurate point${st.skipped>1?'s':''} ignored.`:''}${st.jumps?` ${st.jumps} unrealistic jump${st.jumps>1?'s':''} (faster than 180 km/h) skipped.`:''}</p>
  ${nb.length?`<div class="box">Badges unlocked: <b>${nb.map(b=>esc(b.t)).join(', ')}</b></div>`:''}
  ${st.added.slice(0,40).map(u=>`<button class="item" data-go="${u.id}"><span class="sw"></span><span class="m"><b>${esc(u.id[0]==='k'?u.n:nm(u))}</b><small>${isV(u)?esc(nm(byId[u.tk]))+' taluk':u.id[0]==='k'?'Ward · '+esc(u.town):'Bengaluru ward'}</small></span><span class="a">${fa(u.a)}</span></button>`).join('')}
  <div class="row"><button class="btn ghost" data-close>Done</button></div>`);
}
// replay a list of [lo,la,t] with an animated marker
async function runTrip(points,name){
  closeS();tab('mapV');finishTrip.before=earned();
  const E=Engine(),n=points.length;if(!n){toast('No usable points found');return}
  let b=[1e9,1e9,-1e9,-1e9];points.forEach(([lo,la])=>{b=[Math.min(b[0],lo),Math.min(b[1],la),Math.max(b[2],lo),Math.max(b[3],la)]});fitB(b,1.25);
  $('trk').classList.add('on');let stop=false;$('trkStop').onclick=()=>{stop=true};
  const step=Math.max(1,Math.ceil(n/400));
  for(let i=0;i<n&&!stop;i++){
    const[lo,la,t,acc]=points[i];await E.add(lo,la,t,acc);
    if(i%step===0||i===n-1){$('trkT').textContent=`Replaying ${esc(name)} · ${Math.round(i/n*100)}% · ${E.st.added.length} new`;paint();drawTracks(E.st.pts);await new Promise(r=>setTimeout(r,16))}
  }
  $('trk').classList.remove('on');finishTrip(E.st,name);
}
// live GPS
let WATCH=null,LIVE=null;
function startLive(){
  closeS();tab('mapV');
  if(!('geolocation' in navigator)){liveBlocked();return}
  finishTrip.before=earned();LIVE=Engine();let first=true;
  $('trk').classList.add('on');$('trkT').textContent='Waiting for GPS…';
  $('trkStop').onclick=stopLive;
  try{
    WATCH=navigator.geolocation.watchPosition(async pos=>{
      const{longitude:lo,latitude:la,accuracy:acc}=pos.coords;
      await LIVE.add(lo,la,pos.timestamp||Date.now(),acc);me=P(lo,la);
      if(first){first=false;fitB([lo-.03,la-.03,lo+.03,la+.03],1)}
      $('trkT').textContent=`Tracking · ±${Math.round(acc)} m · ${LIVE.st.added.length} new place${LIVE.st.added.length===1?'':'s'}`;
      save();paint();drawTracks(LIVE.st.pts);
      if(LIVE.st.added.length&&LIVE._n!==LIVE.st.added.length){LIVE._n=LIVE.st.added.length;const u=LIVE.st.added.at(-1),un=u.id[0]==='k'?u.n:nm(u);toast('Explored '+un+'!');
        LIVE._b??=new Set(finishTrip.before);const nb=badges().filter(b=>b.ok&&!LIVE._b.has(b.id));nb.forEach(b=>LIVE._b.add(b.id));
        notify(nb.length?'Badge unlocked: '+nb.map(b=>b.t).join(', '):'Explored '+un+'!',nb.length?'You also explored '+un+'.':`${LIVE.st.added.length} new place${LIVE.st.added.length>1?'s':''} on this trip.`,'trip')}
    },err=>{if(err&&err.code!==1&&LIVE&&LIVE.st.prev){$('trkT').textContent='Weak GPS signal · still tracking · '+LIVE.st.added.length+' new';return}stopLive(true);liveBlocked(err)},{enableHighAccuracy:true,maximumAge:5000,timeout:30000});
  }catch(e){stopLive(true);liveBlocked(e)}
}
function stopLive(silent){
  if(WATCH!=null){try{navigator.geolocation.clearWatch(WATCH)}catch(e){}WATCH=null}
  $('trk').classList.remove('on');
  if(LIVE){const st=LIVE.st;LIVE=null;finishTrip(st,'Live trip '+new Date().toLocaleDateString(undefined,{day:'numeric',month:'short'}),silent!==true)}
}
function liveBlocked(err){
  openS(`<h3>Live GPS isn't available</h3><p class="muted">${err&&err.code===1?'Location permission was refused. Allow location for this site in your browser’s site settings, then try again.':!window.isSecureContext?'Location only works when the app is opened over https://.':'This window is not allowed to read your phone’s location (for example inside a preview).'} You can still colour in villages from a recorded trip:</p>
  <div class="box"><b>1. Record your trip</b><br><span class="muted">Use any free GPS logger app (for example “GPS Logger” or “Geo Tracker” on Android), or Google Maps Timeline.</span></div>
  <div class="box"><b>2. Import the file here</b><br><span class="muted">GPX, KML, GeoJSON or Google Timeline JSON. Every village along the route gets marked with the real time.</span></div>
  <div class="row"><label class="btn vi" style="display:grid;place-items:center;margin:0">Import a GPS track<input type="file" id="trkIn2" accept=".gpx,.kml,.json,.geojson,application/gpx+xml,application/json,application/vnd.google-earth.kml+xml" hidden></label></div>
  <div class="row"><button class="btn ghost" data-close>Close</button></div>`);
  $('trkIn2').addEventListener('change',e=>importTrack(e.target.files[0]));
}
// file parsing
function parseTrack(text,name){
  const pts=[];const pt=(lo,la,t,acc)=>{if(isFinite(lo)&&isFinite(la)&&Math.abs(la)<=90&&Math.abs(lo)<=180)pts.push([+lo,+la,t||null,acc==null?null:+acc])};
  const tt=s=>{const v=Date.parse(s);return isNaN(v)?null:v};
  if(/<gpx[\s>]/i.test(text)||/<trkpt|<rtept|<wpt/i.test(text)){
    const d=new DOMParser().parseFromString(text,'application/xml');
    d.querySelectorAll('trkpt,rtept').forEach(p=>pt(parseFloat(p.getAttribute('lon')),parseFloat(p.getAttribute('lat')),tt(p.querySelector('time')?.textContent)));
    if(!pts.length)d.querySelectorAll('wpt').forEach(p=>pt(parseFloat(p.getAttribute('lon')),parseFloat(p.getAttribute('lat')),tt(p.querySelector('time')?.textContent)));
  }else if(/<kml[\s>]/i.test(text)){
    const d=new DOMParser().parseFromString(text,'application/xml');
    const gx=d.getElementsByTagNameNS('*','coord');
    if(gx.length){const whens=d.getElementsByTagNameNS('*','when');for(let i=0;i<gx.length;i++){const[a,b]=gx[i].textContent.trim().split(/\s+/).map(Number);pt(a,b,tt(whens[i]?.textContent))}}
    else d.querySelectorAll('coordinates').forEach(c=>c.textContent.trim().split(/\s+/).forEach(q=>{const[a,b]=q.split(',').map(Number);pt(a,b,null)}));
  }else{
    let j;try{j=JSON.parse(text)}catch(e){throw new Error('This file is not GPX, KML or JSON')}
    const geo=g=>{if(!g)return;if(g.type==='FeatureCollection')g.features.forEach(f=>geo(f));else if(g.type==='Feature'){const ts=g.properties?.coordTimes||g.properties?.times;geo2(g.geometry,ts)}else geo2(g)};
    const geo2=(g,ts)=>{if(!g)return;const c=g.coordinates;if(g.type==='Point')pt(c[0],c[1]);else if(g.type==='LineString'||g.type==='MultiPoint')c.forEach((q,i)=>pt(q[0],q[1],ts?tt(ts[i]):null));else if(g.type==='MultiLineString')c.forEach((l,k)=>l.forEach((q,i)=>pt(q[0],q[1],ts&&ts[k]?tt(ts[k][i]):null)));else if(g.type==='GeometryCollection')g.geometries.forEach(x=>geo2(x))};
    if(j.type)geo(j);
    else if(Array.isArray(j.locations))j.locations.forEach(l=>pt(l.longitudeE7/1e7,l.latitudeE7/1e7,l.timestamp?tt(l.timestamp):l.timestampMs?+l.timestampMs:null,l.accuracy));   // Google Takeout Records.json
    else{const segs=j.semanticSegments||j.timelineObjects||(Array.isArray(j)?j:[]);const ll=s=>{const m=String(s||'').replace(/geo:/,'').match(/(-?\d+\.\d+)°?,\s*(-?\d+\.\d+)/);return m?[+m[2],+m[1]]:null};
      segs.forEach(s=>{(s.timelinePath||[]).forEach(p=>{const q=ll(p.point);if(q)pt(q[0],q[1],tt(p.time))});const v=s.visit?.topCandidate?.placeLocation?.latLng||s.visit?.topCandidate?.placeLocation;const q=ll(typeof v==='string'?v:v?.latLng);if(q)pt(q[0],q[1],tt(s.startTime));
        const ap=s.activitySegment||s.placeVisit;if(ap){(ap.waypointPath?.waypoints||ap.simplifiedRawPath?.points||[]).forEach(w=>pt((w.lngE7||w.longitudeE7)/1e7,(w.latE7||w.latitudeE7)/1e7,w.timestamp?tt(w.timestamp):null));const l=ap.location||ap.startLocation;if(l&&l.latitudeE7)pt(l.longitudeE7/1e7,l.latitudeE7/1e7,tt(ap.duration?.startTimestamp))}})}
  }
  // fill missing times so speed checks don't misfire
  let base=Date.now()-pts.length*1000;pts.forEach((p,i)=>{if(p[2]==null)p[2]=null});
  const allNull=pts.every(p=>p[2]==null);pts.forEach((p,i)=>{if(p[2]==null)p[2]=allNull?base+i*1000:(pts[i-1]?.[2]??base)});
  if(!allNull)pts.sort((a,b)=>a[2]-b[2]);
  return{pts,timed:!allNull};
}
async function importTrack(f){
  if(!f)return;
  openS(`<h3>Reading ${esc(f.name)}</h3><p class="muted">Finding every village along your route…</p>`);
  try{const text=await f.text();const{pts,timed}=parseTrack(text,f.name);
    if(!pts.length)throw new Error('No GPS points found in this file');
    const inKA=pts.filter(([lo,la])=>lo>73.9&&lo<80.5&&la>7.9&&la<18.6);
    if(!inKA.length)throw new Error(`${pts.length} points found, but none are in Karnataka, Tamil Nadu or Kerala`);
    if(!timed)inKA.forEach((p,i)=>p[2]=Date.now()-(inKA.length-i)*60000);
    await runTrip(inKA,f.name.replace(/\.[^.]+$/,''));
  }catch(e){openS(`<h3>Couldn’t import that file</h3><p class="muted">${esc(e.message||'Unknown error')}</p><div class="row"><button class="btn ghost" data-close>Close</button></div>`)}
}
// simulator: road-like path between two towns
function simSheet(){
  const opts=[...TWN].filter(t=>t.rank>=2).sort((a,b)=>nm(a).localeCompare(nm(b))).map((t,i)=>`<option value="${t.id}">${esc(nm(t))}</option>`).join('');
  openS(`<h3>Simulate a trip</h3><p class="muted">See auto-marking in action: a marker travels between two towns and colours in every village it crosses. Simulated visits count like GPS visits, so use Clear data to remove them afterwards if you like.</p>
  <label for="sA">From</label><select class="f" id="sA">${opts}</select><label for="sB">To</label><select class="f" id="sB">${opts}</select>
  <div class="row"><button class="btn ghost" data-close>Cancel</button><button class="btn vi" id="sGo">Start trip</button></div>`);
  const ids=[...TWN].filter(t=>t.rank>=2);const pick=n=>ids.find(t=>/^(Mysore|Mysuru)$/i.test(t.n))?.id;
  const a=ids.find(t=>/^Mandya$/i.test(t.n)),b=ids.find(t=>/^(Mysore|Mysuru)$/i.test(t.n));if(a)$('sA').value=a.id;if(b)$('sB').value=b.id;
  $('sGo').onclick=()=>{const A=TWN.find(t=>t.id===$('sA').value),B=TWN.find(t=>t.id===$('sB').value);if(!A||!B||A===B){toast('Pick two different towns');return}
    const d=km2pts(A.l,B.l),n=Math.max(20,Math.round(d/0.12)),pts=[];const t0=Date.now()-d/50*3600000;
    const nx=-(B.l[1]-A.l[1]),ny=B.l[0]-A.l[0],len=Math.hypot(nx,ny)||1;
    for(let i=0;i<=n;i++){const f=i/n,w=Math.sin(f*Math.PI*3)*Math.sin(f*Math.PI)*0.04*Math.min(1,d/40);pts.push([A.l[0]+(B.l[0]-A.l[0])*f+nx/len*w,A.l[1]+(B.l[1]-A.l[1])*f+ny/len*w,t0+f*(d/50)*3600000,10])}
    runTrip(pts,`Simulated: ${A.n} → ${B.n}`)}
}
function gpsSheet(){
  openS(`<h3>GPS trip</h3><p class="muted">Colour in villages automatically from your movement. Visits are tagged <span class="gps">GPS</span> and checked: inaccurate points and jumps faster than 180 km/h are ignored.</p>
  <button class="opt" id="gLive"><b>Start live tracking</b><span>Uses your phone’s GPS while this page stays open.</span></button>
  <label class="opt" style="margin-top:8px;cursor:pointer"><b>Import a GPS track</b><span>GPX, KML, GeoJSON or Google Maps Timeline JSON from any tracker app.</span><input type="file" id="trkIn" accept=".gpx,.kml,.json,.geojson,application/gpx+xml,application/json,application/vnd.google-earth.kml+xml" hidden></label>
  <button class="opt" id="gSim"><b>Simulate a trip</b><span>Watch villages fill in between two towns.</span></button>
  ${TRK.length?`<p class="muted" style="margin-top:12px">${TRK.length} saved trip${TRK.length>1?'s':''} on the map. <button class="btn ghost" id="gClr" style="min-height:34px">Hide trip lines</button></p>`:''}
  <div class="row"><button class="btn ghost" data-close>Close</button></div>`);
  $('gLive').onclick=startLive;$('gSim').onclick=simSheet;$('trkIn').addEventListener('change',e=>importTrack(e.target.files[0]));
  if($('gClr'))$('gClr').onclick=()=>{TRK=[];saveTrk();drawTracks();closeS()};
}
$('gpsBtn').onclick=gpsSheet;
const _lb2=labels;labels=function(){_lb2();if(LIVE)drawTracks(LIVE.st.pts);else if(TRK.length&&!$('gTr').innerHTML)drawTracks()};

// ---------- installable web app: service worker, install, offline, locate, wake lock ----------
if('serviceWorker' in navigator&&location.protocol.startsWith('http')){navigator.serviceWorker.register('sw.js').catch(()=>{});
  navigator.serviceWorker.addEventListener('message',e=>{if(!e.data)return;if(e.data.type==='data-updated')showUpd();else if(e.data.type==='core-ready'&&e.data.n===e.data.of){try{if(!localStorage.getItem('explored-ka-core')){localStorage.setItem('explored-ka-core','1');toast('Saved for no signal: the app and its data now work offline')}}catch(x){}}})}
addEventListener('offline',()=>toast('You are offline. Everything saved on this phone still works.'));addEventListener('online',()=>toast('Back online'));
// "A new version is ready": the app is network-first when opened, but a copy left open in the background never reloads itself.
// sw.js carries a release number (SHELL), so we compare the one we started with against what the server has now.
// FORCE (in sw.js) is raised together with APPF (here) for a major update: apps older than that must update before they can be used.
var APPF=1;
let updSeen=null,updAt=0,updHide=false;
const shellOf=async()=>{try{const r=await fetch('sw.js',{cache:'no-store'});if(!r.ok)return null;const t=await r.text(),m=t.match(/SHELL\s*=\s*'([^']+)'/),f=t.match(/FORCE\s*=\s*(\d+)/),n=t.match(/WHATSNEW\s*=\s*'([^']*)'/);return m&&{v:m[1],f:f?+f[1]:0,n:n?n[1]:''}}catch(e){return null}};
async function appReload(){try{await Promise.all(['./','./index.html'].map(u=>fetch(u,{cache:'reload'})));const rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(r=>r.update().catch(()=>{})))}catch(e){}location.reload()}
function showForce(s){const o=$('forceU');if(!o.hidden)return;$('fuI').innerHTML=fuArt();$('fuN').textContent=s.n||'';$('fuN').hidden=!s.n;o.hidden=false;document.querySelectorAll('header,main,nav').forEach(e=>{e.inert=true});try{$('fuGo').focus()}catch(e){}}
function showUpd(){if(!updHide)$('updBar').hidden=false}
async function chkUpd(){
  if(!location.protocol.startsWith('http')||!navigator.onLine||Date.now()-updAt<10*60*1000)return;updAt=Date.now();
  const s=await shellOf();if(!s)return;if(s.f>APPF){showForce(s);return}if(updSeen===null){updSeen=s.v;return}if(s.v!==updSeen)showUpd()}
if('serviceWorker' in navigator&&location.protocol.startsWith('http')){chkUpd();
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')chkUpd()});
  window.addEventListener('online',chkUpd);setInterval(chkUpd,30*60*1000)}
$('updGo').onclick=()=>{$('updGo').disabled=true;$('updGo').textContent='Updating…';appReload()};
$('fuGo').onclick=()=>{if(!navigator.onLine){$('fuOff').textContent='You are offline. Connect to the internet, then tap Update now.';return}$('fuOff').textContent='';$('fuGo').disabled=true;$('fuGo').textContent='Updating…';appReload()};
addEventListener('online',()=>{if(!$('forceU').hidden)$('fuOff').textContent=''});
$('updNo').onclick=()=>{updHide=true;$('updBar').hidden=true};
let DEFER=null;
const UA=navigator.userAgent,IS_IOS=/iPad|iPhone|iPod/.test(UA)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),IS_AND=/Android/.test(UA);
const IOS_OTHER=IS_IOS&&/CriOS|FxiOS|EdgiOS|OPiOS|GSA/.test(UA);
const isInstalled=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
let INPLAT=IS_IOS?'ios':IS_AND?'and':'pc';
const SHARE_SVG='<svg class="isv" viewBox="0 0 24 24"><path d="M12 15V3M8 7l4-4 4 4M6 11v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-8"/></svg>';
const instSteps=p=>{
  if(p==='ios')return(IOS_OTHER?'<li><b>Open this page in Safari.</b> Adding to the home screen only works from Safari on iPhone. Copy the address and paste it into Safari.</li>':'')+
    '<li>Tap the <b>Share</b> button '+SHARE_SVG+' at the bottom of Safari.</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>. The Explored Karnataka icon appears on your home screen.</li><li>Open it from there: it runs full screen, like an app.</li>';
  if(p==='and')return(DEFER?'':'')+'<li>Tap the <b>⋮</b> menu at the top right of Chrome.</li><li>Tap <b>Install app</b> (or <b>Add to Home screen</b>).</li><li>Tap <b>Install</b>. The icon appears on your home screen and in your app list.</li><li>Open it from there: it runs full screen, like an app.</li>';
  return'<li>In Chrome or Edge, look for the <b>install</b> icon at the right end of the address bar, or open the <b>⋮</b> menu and choose <b>Install Explored Karnataka</b>.</li><li>Confirm. It opens in its own window and can be pinned to the taskbar or dock.</li><li>Safari on Mac: <b>File &gt; Add to Dock</b>.</li>'};
function instHTML(){const P=[['ios','iPhone'],['and','Android'],['pc','Computer']];
  return'<div class="ih"><b>Install the app</b><small>Full screen, its own icon, and it works without internet.</small></div>'+
  (DEFER?'<button class="btn vi inow">Install now</button>':'')+
  '<div class="seg instseg">'+P.map(([k,n])=>'<button data-p="'+k+'" class="'+(k===INPLAT?'on':'')+'">'+n+'</button>').join('')+'</div>'+
  '<ol class="isteps">'+instSteps(INPLAT)+'</ol>'}
async function instNow(){if(!DEFER)return false;DEFER.prompt();try{await DEFER.userChoice}catch(e){}DEFER=null;$('instBtn').hidden=true;instDraw();return true}
function instDraw(){const c=$('instCard');if(isInstalled()){c.hidden=true;return}c.hidden=false;const o=c.querySelector('details')&&c.querySelector('details').open;const P=[['ios','iPhone'],['and','Android'],['pc','Computer']];
  c.innerHTML='<div class="ih"><b>Install the app</b><small>Full screen, its own icon, and it works without internet.</small></div>'+(DEFER?'<button class="btn vi inow">Install now</button>':'')+'<details'+(o?' open':'')+'><summary>'+(DEFER?'Other ways to install':'How to install')+'</summary><div class="seg instseg">'+P.map(([k,n])=>'<button data-p="'+k+'" class="'+(k===INPLAT?'on':'')+'">'+n+'</button>').join('')+'</div><ol class="isteps">'+instSteps(INPLAT)+'</ol></details>'}
document.addEventListener('click',e=>{
  const sg=e.target.closest('.instseg [data-p]');if(sg){INPLAT=sg.dataset.p;instDraw();const so=document.querySelector('#sheet .inst');if(so)so.innerHTML=instHTML();return}
  if(e.target.closest('.inow')){instNow();return}
  if(e.target.closest('.instclose'))closeS()});
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();DEFER=e;if(!isInstalled())$('instBtn').hidden=false;instDraw();try{homeDraw()}catch(x){}});
$('instBtn').onclick=async()=>{if(DEFER){await instNow();return}openS('<div class="inst">'+instHTML()+'</div><button class="btn ghost instclose" style="width:100%;margin-top:12px">Close</button>')};
if(IS_IOS&&!isInstalled())$('instBtn').hidden=false;
window.addEventListener('appinstalled',()=>{$('instBtn').hidden=true;instDraw();try{homeDraw()}catch(x){}toast('Installed! Open Explored Karnataka from your home screen')});
window.addEventListener('offline',()=>toast('You are offline · saved maps still work'));
window.addEventListener('online',()=>toast('Back online'));
// offline districts
let OFF=[];try{OFF=JSON.parse(localStorage.getItem('explored-ka-offline'))||[]}catch(e){}
function offState(){const d=$('fD').value;$('offBtn').hidden=!d||!('serviceWorker' in navigator);const done=OFF.includes(d);$('offBtn').textContent=done?'Saved offline ✓':'Save offline';$('offBtn').classList.toggle('done',done)}
$('fD').addEventListener('change',offState);
$('offBtn').onclick=async()=>{
  const dn=$('fD').value,d=D.find(x=>x.n===dn);if(!d)return;
  const ts=T.filter(t=>t.dt===dn),urls=[...new Set(ts.map(t=>vFile(t.id))),'south.json','terrain.png','terrnrm.jpg','hillh.json','mountains.json','hobli.json','forests.json','protected.json','roads.json','vindex.json','gindex.json','taluk_detail.json'];
  let n=0;$('offBtn').disabled=true;
  for(const u of urls){try{const r=await fetch(u);await r.arrayBuffer()}catch(e){}n++;$('offBtn').textContent=`Saving ${Math.round(n/urls.length*100)}%`}
  $('offBtn').disabled=false;if(!OFF.includes(dn))OFF.push(dn);try{localStorage.setItem('explored-ka-offline',JSON.stringify(OFF))}catch(e){}
  offState();toast(`${nm(d)} saved: ${ts.length} taluks work without internet`);
};
// locate me
function showMe(lo,la,acc){me=P(lo,la);const s=svg.clientWidth?view.w/svg.clientWidth:1;labels();$('gM').insertAdjacentHTML('afterbegin',`<circle class="acc" cx="${me[0]}" cy="${me[1]}" r="${Math.max(acc/1000,6*s)}"/>`)}
$('locBtn').onclick=()=>{
  if(!navigator.geolocation){toast('This browser has no GPS access');return}
  toast('Finding your location…');
  navigator.geolocation.getCurrentPosition(async pos=>{
    const{longitude:lo,latitude:la,accuracy:acc}=pos.coords;fitB([lo-.02,la-.02,lo+.02,la+.02],1);showMe(lo,la,acc);
    const u=await findAt(lo,la);
    if(!u){toast('You are outside Karnataka, Tamil Nadu and Kerala');return}
    sel=u;paint();showMe(lo,la,acc);
    openS(`<h3>You are in ${esc(u.id[0]==='k'?u.n:nm(u))}</h3><p class="muted">GPS accuracy ±${Math.round(acc)} m${isV(u)&&byId[u.tk]?' · '+esc(nm(byId[u.tk]))+' taluk':''}</p>
    <div class="row">${V[u.id]?'<button class="btn ghost" data-close>Already explored ✓</button>':'<button class="btn vi" id="locMark">Mark as visited (GPS)</button>'}<button class="btn ghost" id="locMore">Details</button></div>
    <div class="row"><button class="btn ghost" id="locLive">Start live tracking</button></div>`);
    if($('locMark'))$('locMark').onclick=()=>{V[u.id]={...entry(u,Date.now()),src:'gps',pf:'gps'};save();paint();closeS();toast(`Explored ${nm(u)}! (GPS)`)};
    $('locMore').onclick=()=>open(u);$('locLive').onclick=startLive;
  },err=>liveBlocked(err),{enableHighAccuracy:true,timeout:20000,maximumAge:10000});
};
// keep the screen on while tracking
let WL=null;
async function wakeOn(){try{WL=await navigator.wakeLock?.request('screen')}catch(e){}}
function wakeOff(){try{WL?.release()}catch(e){}WL=null}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&LIVE)wakeOn()});
const _sl=startLive;startLive=function(){_sl();if('geolocation' in navigator){wakeOn();toast('Tracking on · keep this app open; the screen will stay on')}};
const _st=stopLive;stopLive=function(x){wakeOff();_st(x)};

// ---------- notifications ----------
// A web page can only notify while the browser is running it, so these are for the trip you are tracking
// (app in the background) plus a once-a-day season tip when you open the app. Nothing is sent to a server.
const NK='explored-ka-notif';
let NF={trip:false,tip:true,tipDay:''};try{NF={...NF,...JSON.parse(localStorage.getItem(NK))}}catch(e){}
const nfSave=()=>{try{localStorage.setItem(NK,JSON.stringify(NF))}catch(e){svFail()}};
const nfCan='Notification' in window&&'serviceWorker' in navigator;
async function notify(title,body,tag,force){
  if(!nfCan||!NF.trip||Notification.permission!=='granted'||(!document.hidden&&!force))return;
  try{const reg=await navigator.serviceWorker.getRegistration();const o={body,tag,icon:'icon-192.png',badge:'icon-192.png'};
    if(reg)await reg.showNotification(title,o);else new Notification(title,o)}catch(e){}
}
function nfDraw(){
  $('nfTrip').checked=NF.trip&&nfCan&&Notification.permission==='granted';$('nfTip').checked=NF.tip;
  $('nfTrip').disabled=!nfCan;
  $('nfSt').textContent=!nfCan?'This browser can’t show notifications here. On iPhone, add the app to your Home Screen first.':
    Notification.permission==='denied'?'Notifications are blocked for this site. Allow them in your browser’s site settings, then turn this on again.':
    'Trip alerts only arrive while the app is running in the background with GPS tracking on. Nothing is sent to any server.';
}
$('nfTrip').onchange=async e=>{
  if(!e.target.checked){NF.trip=false;nfSave();nfDraw();return}
  let p=Notification.permission;if(p==='default'){try{p=await Notification.requestPermission()}catch(err){p='denied'}}
  NF.trip=p==='granted';nfSave();nfDraw();
  if(NF.trip)notify('Trip alerts are on','You’ll hear about new places and badges while tracking.','test',true);
};
$('nfTip').onchange=e=>{NF.tip=e.target.checked;nfSave()};
nfDraw();
const todayKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function tipPick(){const s=[EX.range,EX.season];EX.range=150;EX.season=true;try{const r=exItems();return r.find(x=>x.pk)||r[0]||null}finally{[EX.range,EX.season]=s}}
function tipInit(){
  if(layNow()==='min'||!NF.tip||NF.tipDay===todayKey()||!D.length||!$('tip'))return;
  const r=tipPick();if(!r)return;
  $('tipT').innerHTML=`<b>${r.pk?'Peak season':'In season'} near ${esc(exOrigin().name)}</b><br>${esc(exName(r.it))} <small>· ${Math.round(r.km)} km</small>`;
  $('tipGo').textContent='See place';$('tipGo').onclick=()=>{$('tip').hidden=true;goPlace(r.it)};
  $('tip').hidden=false;NF.tipDay=todayKey();nfSave();
}
$('tipX').onclick=()=>{$('tip').hidden=true};

// ---------- settings page, backup reminder, trips ----------
// Ask the browser to keep this site's data for good (it may otherwise clear it when the phone is short of space).
// Done once there is something worth keeping; the browser decides, and the Settings page shows the answer.
async function bkPersist(ask){
  const s=$('bkPers');let ok=null;
  try{if(navigator.storage&&navigator.storage.persisted){ok=await navigator.storage.persisted();if(!ok&&ask&&navigator.storage.persist)ok=await navigator.storage.persist()}}catch(e){}
  if(s)s.textContent=ok===null?'Your browser does not say whether it can clear this data. Keep a backup file.':ok?'On: the browser will not clear your visits to free space.':'Not granted. The browser may clear your visits if the phone runs low on space, so keep backups on.';
  return ok}
function bkCheck(){
  const n=Object.keys(V).length;
  if(n&&!bkCheck.p){bkCheck.p=1;bkPersist(true)}
  if(n-ST.bkAt<ST.bkEvery||n-ST.bkAsk<ST.bkEvery)return;
  if(ST.bkAuto){ST.bkAsk=n;stSave();bkDownload();return}   // saves the file without asking
  if(!ST.bkRemind)return;
  ST.bkAsk=n;stSave();
  $('tipT').innerHTML=`<b>${n-ST.bkAt} new places since your last backup</b><br><small>Download a file so they are safe</small>`;
  $('tipGo').textContent='Back up';$('tipGo').onclick=()=>{$('tip').hidden=true;bkDownload()};$('tip').hidden=false;
}
const tripKm=p=>{let k=0;for(let i=1;i<p.length;i++)k+=dkm(p[i-1],p[i]);return k};
function tripBounds(p){let b=[1e9,1e9,-1e9,-1e9];p.forEach(([lo,la])=>{b=[Math.min(b[0],lo),Math.min(b[1],la),Math.max(b[2],lo),Math.max(b[3],la)]});return b}
function tripsDraw(){
  const el=$('tripList');if(!el)return;
  el.innerHTML=TRK.length?TRK.map((t,i)=>({t,i})).reverse().map(({t,i})=>`<div class="trip"><span class="m"><b>${esc(t.n)}</b><small>${new Date(t.d).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'})} · ${tripKm(t.p).toFixed(1)} km</small></span><button class="btn ghost" data-trip="show" data-i="${i}">Show</button><button class="btn vi" data-trip="play" data-i="${i}">Replay</button><button class="btn ghost" data-trip="del" data-i="${i}" aria-label="Delete this trip">Delete</button></div>`).join('')
    :emp('trip','<p class="muted">No trips yet. Start a “GPS trip” on the map, or import a GPS track, and it will be listed here.</p>');
}
let REPLAY=null;
async function tripReplay(i){
  const t=TRK[i];if(!t)return;if(LIVE){toast('Stop tracking first');return}
  tab('mapV');fitB(tripBounds(t.p),1.3);
  if(REPLAY)REPLAY.stop=true;const R=REPLAY={stop:false};
  $('trk').classList.add('on');$('trkStop').onclick=()=>{R.stop=true};
  const n=t.p.length,step=Math.max(1,Math.ceil(n/260));
  for(let k=0;k<n&&!R.stop;k+=step){
    drawTracks(t.p.slice(0,k+1),true);$('trkT').textContent=`Replaying ${t.n} · ${Math.round(k/n*100)}%`;
    await new Promise(r=>setTimeout(r,35));
  }
  if(REPLAY===R){REPLAY=null;$('trk').classList.remove('on');drawTracks()}
}
$('tripList').addEventListener('click',e=>{const b=e.target.closest('[data-trip]');if(!b)return;const i=+b.dataset.i,t=TRK[i];if(!t)return;
  if(b.dataset.trip==='show'){tab('mapV');fitB(tripBounds(t.p),1.3);if(!ST.trips)toast('Trip lines are hidden. Turn them on in Settings.')}
  if(b.dataset.trip==='play')tripReplay(i);
  if(b.dataset.trip==='del'){TRK.splice(i,1);saveTrk();drawTracks();tripsDraw()}});
function thDraw(){const cur=KT.id();$('thGrid').innerHTML=KT.T.map(t=>`<button role="radio" aria-checked="${t.id===cur}" data-th="${t.id}" class="${t.id===cur?'on':''}${thLocked(t.id)?' lk':''}"><i class="thp" style="background:linear-gradient(135deg,${t.g1},${t.g2})">${kiSvg(t.id,kiCol(t,kiDark()))}</i><b>${t.n}${thFree(t.id)?'':' · Pro'}</b><small>${thLocked(t.id)?'Reach level '+thLvl(t.id)+' ('+LVL[thLvl(t.id)-1][1]+')':t.d}</small></button>`).join('')}
// the Anime theme brings the Anime map style with it when the map is still on Default, and takes it away again when you leave, if you have not changed it
function animePair(prev,now){const an=JSON.parse(JSON.stringify(MSP.find(p=>p[0]==='Anime')[1]));
  if(now==='anime'&&msNorm(MS)===msNorm(MSP[0][1])){MS=an;applyStyle();styleSave();try{drawStyle()}catch(e){}return' and map style'}
  if(prev==='anime'&&now!=='anime'&&msNorm(MS)===msNorm(an)){MS={c:{},w:{},ls:''};applyStyle();styleSave();try{drawStyle()}catch(e){}}
  return''}
$('thGrid').addEventListener('click',e=>{const b=e.target.closest('[data-th]');if(!b)return;if(needPro(thFree(b.dataset.th),'The '+thName(b.dataset.th)+' theme'))return;if(thLocked(b.dataset.th)){toast('Reach level '+thLvl(b.dataset.th)+' ('+LVL[thLvl(b.dataset.th)-1][1]+') to unlock the '+thName(b.dataset.th)+' theme');return}const pv=KT.id();KT.set(b.dataset.th);const note=animePair(pv,KT.id());thDraw();try{homeDraw()}catch(e){}toast(KT.cur().n+' theme'+(note?' on, with the anime map style':''))});
function stDraw(){try{pfRow();lgDraw()}catch(e){}soon(thDraw,'thGrid');stModeDraw();stLayDraw();instDraw();stStartDraw();
  $('stProof').checked=ST.proof;$('stDbl').checked=ST.dbl;$('stSun').checked=ST.sun;$('stTrips').checked=ST.trips;$('stBk').checked=ST.bkRemind;$('stBkAuto').checked=ST.bkAuto;$('stBkN').value=String(ST.bkEvery);bkPersist(false);
  for(const[id,key]of[['stFog','fog'],['stFogR','fogR'],['stPin','pin']])document.querySelectorAll(`#${id} button`).forEach(b=>b.classList.toggle('on',Math.abs(+b.dataset.v-ST[key])<.01));
  svg.style.setProperty('--fogo',ST.fog);bkStat();tripsDraw();
}
$('setBack').onclick=()=>tab(PREVTAB);
PRW=proLoad();
$('setBtn').onclick=()=>{if($('setV').classList.contains('on')){tab(PREVTAB);return}tab('setV');stDraw()};
$('stProof').onchange=e=>{ST.proof=PROOF=e.target.checked;stSave();toast(PROOF?'A photo is now needed to mark a place visited':'Marking a place visited is one tap again')};
$('stSun').onchange=e=>{ST.sun=e.target.checked;stSave();sunApply();toast(ST.sun?'The map now follows the time of day':'The map keeps one look all day')};
$('stDbl').onchange=e=>{ST.dbl=e.target.checked;stSave();toast(ST.dbl?'Double-tap a village or ward to mark it':'Double-tap marking is off')};
$('stTrips').onchange=e=>{ST.trips=e.target.checked;stSave();drawTracks()};
$('stBk').onchange=e=>{ST.bkRemind=e.target.checked;stSave()};
$('stBkAuto').onchange=e=>{ST.bkAuto=e.target.checked;stSave();toast(ST.bkAuto?'Backups will save to Downloads by themselves':'Automatic backup is off')};
$('stBkN').onchange=e=>{ST.bkEvery=+e.target.value;stSave()};
$('stFogR').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;ST.fogR=+b.dataset.v;stSave();stDraw();drawFog()});
$('stFog').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;ST.fog=+b.dataset.v;stSave();stDraw()});
$('stPin').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;ST.pin=+b.dataset.v;stSave();stDraw();drawPins()});
// ---------- bucket list ("My list") ----------
const WK='explored-ka-wish';let WISH=new Set();try{WISH=new Set(JSON.parse(localStorage.getItem(WK))||[])}catch(e){}
const wishSave=()=>{try{localStorage.setItem(WK,JSON.stringify([...WISH]))}catch(e){}};
const wid=(k,it)=>'p:'+pid(it);   // by place, so the same place starred in two collections is one entry
const wished=(k,it)=>WISH.has(wid(k,it));
const starBtn=(k,it)=>{const on=wished(k,it);return`<button class="star ${on?'on':''}" data-wish="${esc(wid(k,it))}" aria-pressed="${on}" aria-label="My list: ${esc(it.n)}" title="Add to or remove from My list">★</button>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-wish]');if(!b)return;const id=b.dataset.wish,on=!WISH.has(id);if(!on&&!confirm('Remove this place from your list?'))return;on?WISH.add(id):WISH.delete(id);wishSave();
  document.querySelectorAll('[data-wish]').forEach(x=>{if(x.dataset.wish===id){x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)}});
  toast(on?'Added to your list':'Removed from your list');drawPins();if(XT==='wish')drawWish()});
const allPlaces=(custom)=>[...UNIQ,...(custom?CUST.flatMap(c=>custRows(c).filter(r=>r.k.startsWith("u_"))):[])];
const placeWhere=it=>{const t=byId[it.t];return[LANG==='kn'&&it.vk?it.vk:it.vn,t?exDist(t.dt):''].filter(Boolean).join(', ')};
const placeRow=(p,right='',sub,rm)=>{const on=SEL.on&&XT==='col',pk=on&&SEL.keys.has(pkey(p)),dn=itemDone(p.it);
  return`<div class="pr"><button class="ci ${pk?'pick':dn?'ok':''}" data-col="${p.k}" data-j="${p.j}" data-d="${dn?1:0}"${on?` aria-pressed="${pk}"`:''}><i>${pk||dn?'✓':''}</i><span class="m"><b>${esc(exName(p.it))}</b><small>${esc(sub||placeWhere(p.it))}</small></span>${right?`<span class="a">${esc(right)}</span>`:''}</button>${rm?`<button class="star rm" data-crm="${p.ci}" aria-label="Remove ${esc(exName(p.it))} from this collection" title="Remove from this collection">✕</button>`:''}${starBtn(p.k,p.it)}</div>`};
document.addEventListener('click',e=>{if(!e.target.closest('[data-trip]'))return;tripStart(allPlaces(true).filter(p=>wished(p.k,p.it)&&!itemDone(p.it)))});
function drawWish(){
  if(!T.length)return;
  const o=nearOrigin(),l=allPlaces(true).filter(p=>wished(p.k,p.it)).map(p=>({...p,km:dkm(o.ll,p.it.ll)})).sort((a,b)=>itemDone(a.it)-itemDone(b.it)||a.km-b.km);
  const done=l.filter(p=>itemDone(p.it)).length;
  $('wlSub').textContent=l.length?`${done} of ${l.length} done. Unvisited first, then nearest. Straight-line distance from ${o.name}.`:'Places you want to see.';
  const wl=l.filter(p=>!itemDone(p.it));$('wlList').innerHTML=(wl.length>1?`<button class="btn vi sm" data-trip="wish" style="margin-bottom:10px">Plan a trip from my unvisited places (${wl.length})</button>`:'')+l.map(p=>placeRow(p,Math.round(p.km)+' km',itemDone(p.it)?'Visited · '+placeWhere(p.it):p.it.s||placeWhere(p.it))).join('')||emp('star','<p class="muted">Nothing yet. Tap ★ on any place in Collections or Near me, or on a place you open from the map.</p>');
}

// ---------- collections: curated themes, your own collections, and select-to-mark ----------
// ---------- illustrated scenes (one per collection) ----------
const SCH={temples:28,falls:195,heritage:12,coast:190,hills:140,peaks:215,wild:95,lakes:205,dams:185,rivers:170,islands:175,caves:270,gardens:120,museums:330,adventure:15,city:250,pin:260};
const SCN={
 temples:c=>[c(14,55),c(52,85),`<circle cx="122" cy="50" r="13" fill="${c(82,90,.9)}"/><path d="M0 68Q30 54 60 63T120 59T160 65V90H0Z" fill="${c(24,45)}"/><g fill="${c(8,40)}"><rect x="52" y="64" width="46" height="26"/><path d="M56 64h38l-3-9H59zM61 55h28l-3-8H64zM66 47h18l-2-7H68zM71 40h8l-1-6h-6z"/><rect x="74" y="26" width="2" height="9"/><circle cx="75" cy="25" r="2.2"/><rect x="30" y="72" width="16" height="18"/><path d="M28 72h20l-3-8H31z"/><rect x="108" y="74" width="14" height="16"/><path d="M106 74h18l-3-7h-12z"/></g><rect x="69" y="74" width="12" height="16" rx="6" fill="${c(72,80,.9)}"/>`],
 falls:c=>[c(16,50),c(55,60),`<rect x="60" y="0" width="34" height="42" fill="${c(24,40)}"/><path d="M0 0H62L58 40 66 90H0Z" fill="${c(12,45)}"/><path d="M160 0H92L98 36 90 90H160Z" fill="${c(9,45)}"/><path d="M64 38H92L90 82H66Z" fill="${c(96,30,.92)}"/><g stroke="${c(75,40,.55)}" stroke-width="1.2"><path d="M70 40V80M76 40V82M82 40V80M88 40V78"/></g><ellipse cx="78" cy="82" rx="27" ry="7" fill="${c(97,30,.6)}"/><path d="M0 83Q40 77 80 85T160 81V90H0Z" fill="${c(30,55)}"/><circle cx="14" cy="14" r="12" fill="${c(20,45)}"/><circle cx="30" cy="8" r="10" fill="${c(18,45)}"/><circle cx="146" cy="12" r="12" fill="${c(16,45)}"/>`],
 heritage:c=>{let w='M0 64';for(let i=0;i<15;i++)w+='v-5h6v5h4.7';return[c(15,50),c(56,75),`<circle cx="80" cy="50" r="17" fill="${c(80,90,.85)}"/><path d="${w}H160V90H0Z" fill="${c(9,35)}"/><g fill="${c(7,35)}"><rect x="20" y="40" width="18" height="30"/><path d="M18 40a11 9 0 0 1 22 0z"/><rect x="122" y="40" width="18" height="30"/><path d="M120 40a11 9 0 0 1 22 0z"/></g><path d="M64 90V72a16 16 0 0 1 32 0V90z" fill="${c(72,85,.88)}"/><path d="M29 31V24M131 31V24" stroke="${c(8,35)}" stroke-width="1.5"/><path d="M29 24l7 2-7 2zM131 24l7 2-7 2z" fill="${c(60,85)}"/>`]},
 coast:c=>[c(20,55),c(70,75),`<circle cx="104" cy="50" r="12" fill="hsl(38 95% 72%)"/><rect y="50" width="160" height="28" fill="${c(38,65)}"/><path d="M92 54h24M95 58h18M98 62h12" stroke="hsl(38 95% 75%)" stroke-width="1.5" stroke-linecap="round"/><path d="M0 78Q50 68 100 75T160 72V90H0Z" fill="hsl(38 50% 60%)"/><g fill="none" stroke="${c(14,40)}" stroke-linecap="round"><path d="M30 82Q34 58 28 38" stroke-width="3"/><path d="M28 38q-14-2-20 8M28 38q-8-9-20-8M28 38q6-12 20-8M28 38q14 0 20 9" stroke-width="2.2"/></g><path d="M0 56Q10 52 20 56T40 56" stroke="${c(60,60,.5)}" fill="none"/>`],
 hills:c=>[c(18,45),c(64,60),`<circle cx="118" cy="38" r="12" fill="${c(86,70,.9)}"/><path d="M0 58Q30 38 62 54T124 46T160 56V90H0Z" fill="${c(32,40)}"/><path d="M0 72Q40 50 80 66T160 62V90H0Z" fill="${c(23,42)}"/><path d="M0 84Q50 66 100 80T160 74V90H0Z" fill="${c(14,45)}"/><g stroke="${c(34,45,.7)}" stroke-width=".8" fill="none"><path d="M10 84Q40 74 70 82M20 88Q50 78 85 86M96 80Q120 72 150 78"/></g>`],
 peaks:c=>[c(13,45),c(58,60),`<g fill="${c(95,30,.8)}"><circle cx="20" cy="12" r=".9"/><circle cx="50" cy="8" r=".7"/><circle cx="120" cy="14" r=".9"/><circle cx="144" cy="6" r=".7"/></g><path d="M0 70L38 30 58 52 84 20 118 62 140 40 160 60V90H0Z" fill="${c(34,35)}"/><path d="M84 20l-9 13 6-3 4 4 4-4 5 3zM38 30l-7 10 5-2 3 3 4-3z" fill="${c(96,25,.9)}"/><path d="M0 80L30 58 56 76 90 56 124 80 160 64V90H0Z" fill="${c(12,40)}"/><path d="M84 20V9" stroke="${c(95,25)}" stroke-width="1"/><path d="M84 9l8 2-8 3z" fill="hsl(12 85% 58%)"/>`],
 wild:c=>[c(14,45),c(50,70),`<circle cx="124" cy="40" r="15" fill="${c(80,80,.85)}"/><g fill="${c(9,40)}"><circle cx="14" cy="38" r="16"/><circle cx="32" cy="46" r="14"/><rect x="12" y="46" width="4" height="30"/><circle cx="146" cy="44" r="15"/><circle cx="128" cy="52" r="12"/><rect x="144" y="50" width="4" height="30"/></g><path d="M0 78Q60 72 160 78V90H0Z" fill="${c(10,40)}"/><g fill="${c(7,30)}"><ellipse cx="94" cy="62" rx="22" ry="13"/><circle cx="68" cy="56" r="10"/><ellipse cx="76" cy="57" rx="5" ry="8"/><rect x="76" y="70" width="6" height="16" rx="2"/><rect x="88" y="72" width="6" height="14" rx="2"/><rect x="100" y="72" width="6" height="14" rx="2"/><rect x="110" y="70" width="6" height="16" rx="2"/></g><path d="M60 58q-7 8-3 18 1 3 4 1-1-8 5-13z" fill="${c(7,30)}"/><path d="M115 58q6 4 4 14" stroke="${c(7,30)}" stroke-width="2" fill="none"/>`],
 lakes:c=>[c(16,50),c(62,60),`<path d="M0 52L30 34 54 48 86 28 120 50 160 36V56H0Z" fill="${c(30,38)}"/><rect y="52" width="160" height="38" fill="${c(42,55)}"/><path d="M0 52L30 70 54 56 86 76 120 54 160 68V52Z" fill="${c(30,38,.35)}"/><g stroke="${c(70,50,.55)}" stroke-width=".9" stroke-linecap="round"><path d="M20 66h20M70 72h26M112 64h22M50 80h18M104 82h24"/></g><g stroke="${c(12,40)}" stroke-width="1.2"><path d="M12 90V70M18 90V66M24 90V72M142 90V70M148 90V64M154 90V72"/></g><path d="M108 22q4-4 8 0 4-4 8 0M130 14q3-3 6 0 3-3 6 0" stroke="${c(92,20,.9)}" fill="none" stroke-width="1"/>`],
 dams:c=>[c(16,45),c(60,60),`<path d="M0 30Q30 20 40 36V90H0Z" fill="${c(14,40)}"/><path d="M160 26Q130 18 120 36V90H160Z" fill="${c(12,40)}"/><rect x="40" y="30" width="80" height="5" fill="${c(50,50)}"/><path d="M20 38H140L134 72H26Z" fill="${c(64,10)}"/><g fill="${c(22,35)}"><rect x="32" y="48" width="10" height="20" rx="5"/><rect x="50" y="48" width="10" height="20" rx="5"/><rect x="68" y="48" width="10" height="20" rx="5"/><rect x="86" y="48" width="10" height="20" rx="5"/><rect x="104" y="48" width="10" height="20" rx="5"/></g><g fill="${c(94,30,.75)}"><rect x="34" y="62" width="6" height="14"/><rect x="52" y="62" width="6" height="14"/><rect x="70" y="62" width="6" height="14"/><rect x="88" y="62" width="6" height="14"/><rect x="106" y="62" width="6" height="14"/></g><rect y="76" width="160" height="14" fill="${c(36,60)}"/>`],
 rivers:c=>[c(16,45),c(66,60),`<path d="M0 50Q30 34 60 48T120 40T160 52V90H0Z" fill="${c(24,40)}"/><path d="M70 42Q60 60 40 68T20 90H112Q104 70 100 56T88 42Z" fill="${c(54,55)}"/><path d="M76 48Q70 62 54 70T40 86" stroke="${c(80,50,.6)}" fill="none" stroke-width="1"/><path d="M64 68h24l-4 6H68z" fill="${c(10,40)}"/><path d="M76 67V50l12 17z" fill="${c(92,25)}"/><g fill="${c(13,45)}"><circle cx="16" cy="58" r="12"/><circle cx="32" cy="66" r="10"/><circle cx="142" cy="56" r="13"/><circle cx="126" cy="68" r="10"/></g>`],
 islands:c=>[c(18,55),c(72,70),`<circle cx="112" cy="42" r="11" fill="hsl(40 95% 75%)"/><rect y="52" width="160" height="38" fill="${c(40,65)}"/><path d="M92 58h26M96 62h18" stroke="hsl(40 95% 78% / .7)" stroke-width="1.4" stroke-linecap="round"/><path d="M40 66Q70 44 108 66Z" fill="${c(16,45)}"/><g fill="none" stroke="${c(10,40)}" stroke-linecap="round" stroke-width="1.8"><path d="M68 56V42M68 42q-8-2-12 4M68 42q-4-8-12-6M68 42q4-8 12-6M68 42q8-1 11 5"/><path d="M84 60V50M84 50q-6-1-9 3M84 50q5-5 10-2"/></g><path d="M12 72q6-3 12 0t12 0M110 76q6-3 12 0t12 0" stroke="${c(70,50,.5)}" fill="none"/>`],
 caves:c=>[c(8,40),c(18,40),`<path d="M20 90V52Q20 16 80 16T140 52V90Z" fill="${c(68,70,.95)}"/><path d="M34 90V72Q80 52 126 72V90Z" fill="${c(34,40)}"/><circle cx="104" cy="40" r="7" fill="${c(92,60,.9)}"/><g fill="${c(9,35)}"><path fill-rule="evenodd" d="M0 0H160V90H0Z M20 90V52Q20 16 80 16T140 52V90Z"/><path d="M52 22l5 14 5-14zM76 16l4 18 4-18zM100 20l5 12 5-12z"/></g><path d="M20 90V52Q20 16 80 16T140 52V90" fill="none" stroke="${c(14,35)}" stroke-width="3"/>`],
 gardens:c=>[c(20,50),c(72,55),`<path d="M0 56Q40 46 80 54T160 50V90H0Z" fill="${c(34,45)}"/><path d="M0 72Q60 62 160 70V90H0Z" fill="${c(24,45)}"/><path d="M80 90Q64 78 82 68T80 56" stroke="${c(82,30,.8)}" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="${c(16,45)}"><rect x="20" y="40" width="3" height="24"/><circle cx="21.500" cy="36" r="13"/><rect x="132" y="40" width="3" height="24"/><circle cx="133.500" cy="36" r="13"/></g><g><circle cx="46" cy="76" r="2" fill="hsl(335 85% 70%)"/><circle cx="54" cy="80" r="2" fill="hsl(48 95% 65%)"/><circle cx="108" cy="78" r="2" fill="hsl(335 85% 70%)"/><circle cx="118" cy="82" r="2" fill="hsl(48 95% 65%)"/><circle cx="36" cy="82" r="2" fill="hsl(48 95% 65%)"/></g><g stroke="${c(90,30,.8)}" stroke-width="1" fill="none"><path d="M80 52V40M80 40q-5 2-6 8M80 40q5 2 6 8"/></g><ellipse cx="80" cy="54" rx="9" ry="3" fill="${c(80,30,.85)}"/>`],
 museums:c=>[c(14,40),c(56,60),`<rect y="76" width="160" height="14" fill="${c(10,30)}"/><path d="M30 40L80 18 130 40Z" fill="${c(86,14)}"/><rect x="30" y="40" width="100" height="5" fill="${c(80,14)}"/><g fill="${c(90,12)}"><rect x="38" y="46" width="8" height="28"/><rect x="56" y="46" width="8" height="28"/><rect x="76" y="46" width="8" height="28"/><rect x="96" y="46" width="8" height="28"/><rect x="114" y="46" width="8" height="28"/></g><rect x="26" y="74" width="108" height="4" fill="${c(76,14)}"/><rect x="22" y="78" width="116" height="4" fill="${c(70,14)}"/><circle cx="80" cy="30" r="4" fill="${c(60,40)}"/>`],
 adventure:c=>[c(8,45),c(26,55),`<g fill="${c(95,30,.85)}"><circle cx="18" cy="10" r=".9"/><circle cx="52" cy="18" r=".8"/><circle cx="96" cy="8" r=".9"/><circle cx="130" cy="16" r=".8"/><circle cx="148" cy="6" r=".7"/></g><path d="M0 62L34 36 58 54 92 30 128 56 160 40V90H0Z" fill="${c(14,40)}"/><path d="M0 78Q80 68 160 78V90H0Z" fill="${c(9,35)}"/><circle cx="118" cy="74" r="16" fill="hsl(30 100% 60% / .22)"/><path d="M54 84L74 54 94 84Z" fill="hsl(25 90% 56%)"/><path d="M74 54L66 84H82Z" fill="hsl(22 85% 40%)"/><path d="M118 84q-7-9 0-18 7 9 0 18z" fill="hsl(38 100% 62%)"/>`],
 city:c=>{let b='',x=0,i=0;const hs=[34,50,28,60,40,52,30,46,58,36,48,26],ws=[12,14,10,16,12,14,10,13,15,11,13,12];for(;x<160;i++){const h=hs[i%12],w=ws[i%12];b+=`<rect x="${x}" y="${90-h}" width="${w-1}" height="${h}" fill="${c(7+(i%3)*3,40)}"/>`;for(let y=90-h+4;y<86;y+=7)for(let u=x+2;u<x+w-3;u+=4)if((u*7+y*3+i)%5<2)b+=`<rect x="${u}" y="${y}" width="1.800" height="2.600" fill="hsl(45 95% 68% / .9)"/>`;x+=w}return[c(10,50),c(40,60),`<g fill="${c(95,30,.8)}"><circle cx="30" cy="10" r=".8"/><circle cx="90" cy="14" r=".8"/><circle cx="138" cy="8" r=".8"/></g><circle cx="128" cy="24" r="8" fill="${c(90,30,.9)}"/>`+b]},
 pin:c=>[c(18,45),c(60,55),`<path d="M0 62Q40 46 80 60T160 54V90H0Z" fill="${c(28,40)}"/><path d="M0 76Q60 64 160 74V90H0Z" fill="${c(16,40)}"/><ellipse cx="80" cy="76" rx="14" ry="3.500" fill="hsl(0 0% 0% / .3)"/><path d="M80 72s15-12 15-26a15 15 0 0 0-30 0c0 14 15 26 15 26z" fill="hsl(6 80% 60%)"/><circle cx="80" cy="46" r="5.500" fill="#fff"/>`]
};
const sk=e=>SCN[e]?e:'pin';   // old emoji icons fall back to the generic scene
let SCNID=0;
function scene(key,cls=''){key=sk(key);const h=SCH[key],c=(l,s=45,a=1)=>`hsl(${h} ${s}% ${l}%${a<1?` / ${a}`:''})`,[t,b,body]=SCN[key](c),id='sg'+(++SCNID);
  return`<svg class="scn ${cls}" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="160" height="90" fill="url(#${id})"/>${body}</svg>`}

// the picture each district card gets, chosen for what the district is known for
const DSCENE={Belagavi:'falls',Bagalkote:'caves',Vijayapura:'heritage',Bidar:'heritage',Raichur:'rivers',Koppal:'adventure',Gadag:'temples',Dharwad:'city','Uttara Kannada':'coast',Haveri:'wild',Ballari:'peaks',Chitradurga:'heritage',Davanagere:'lakes',Shivamogga:'falls',Udupi:'islands',Chikkamagaluru:'peaks',Tumakuru:'temples','Bengaluru Urban':'city',Mandya:'dams',Hassan:'temples','Dakshina Kannada':'coast',Kodagu:'hills',Mysuru:'heritage',Chamarajanagara:'wild',Kalaburagi:'heritage',Yadgir:'heritage',Kolar:'temples',Chikkaballapura:'hills','Bengaluru Rural':'gardens','Bengaluru South':'adventure',Vijayanagara:'heritage'};
// short notes and a picture for each taluk: taluks.json, loaded the first time one is opened
let TPROF=null;const loadT=()=>TPROF?Promise.resolve(TPROF):getJSON('taluks.json').then(x=>TPROF=x).catch(()=>TPROF={});
const tscene=t=>{const e=TPROF&&TPROF[t.n+'|'+t.dt];if(e&&SCN[e[0]])return e[0];const c={};UNIQ.forEach(p=>{if(p.it.t===t.id)(MEM.get(pid(p.it))||[p.k]).forEach(k=>{if(SCN[k])c[k]=(c[k]||0)+1})});return Object.keys(c).sort((a,b)=>c[b]-c[a])[0]||DSCENE[t.dt]||'pin'};
// which place themes show as pins on the map (a saved list of the ones you have switched off)
const PTK='explored-ka-pinthemes';let PTH=new Set();try{const a=JSON.parse(localStorage.getItem(PTK));if(Array.isArray(a))PTH=new Set(a.filter(k=>typeof k==='string'))}catch(e){}
const pthSave=()=>{try{localStorage.setItem(PTK,JSON.stringify([...PTH]))}catch(e){}};
function drawPth(){const el=$('pth');if(!el)return;el.innerHTML=`<button data-pt="*" class="${PTH.size?'':'on'}">All</button>`+Object.keys(COLS).map(k=>`<button data-pt="${k}" class="${PTH.has(k)?'':'on'}" style="--h:${SCH[k]??260}" aria-pressed="${!PTH.has(k)}"><i></i>${esc(COLS[k].title.split(/[,&]/)[0].trim())}</button>`).join('')}
$('pth').addEventListener('click',e=>{const b=e.target.closest('[data-pt]');if(!b)return;const k=b.dataset.pt,all=Object.keys(COLS);
  if(k==='*')PTH.clear();
  else if(!PTH.size)all.forEach(x=>{if(x!==k)PTH.add(x)});   // with everything on, a tap shows just that theme
  else if(PTH.has(k))PTH.delete(k);else PTH.add(k);
  if(PTH.size>=all.length)PTH.clear();
  pthSave();drawPth();if(!effLY().PL)setFilter('PL');else drawPins()});
drawPth();
const CFIRST=['falls','heritage','temples','coast','hills'];   // the bucket lists travellers ask for first
let COLSEL=null;   // 'falls' (a curated theme) or 'u_<id>' (one of your own)
let CV={view:'grid',cc:null,title:''};

// --- your own collections. An item is either the name-key of a curated place ("falls:Jog Falls") or a small object for any village, taluk or ward.
const CK2='explored-ka-custom';let CUST=[];try{const c=JSON.parse(localStorage.getItem(CK2));if(Array.isArray(c))CUST=c}catch(e){}
const custSave=()=>{try{localStorage.setItem(CK2,JSON.stringify(CUST))}catch(e){}};
migRefs();
const EMO=Object.keys(SCN);
let REFS=null;
const refOf=w=>{if(!REFS){REFS={};for(const p of UNIQ)REFS[wid(p.k,p.it)]=p}return REFS[w]};
// saved lists from before the collections were reorganised used 'collection:name'; map those to the place
function migRefs(){const byName={};for(const p of UNIQ)(byName[p.it.n]??=[]).push(p);
  const fix=w=>{if(typeof w!=='string'||w.startsWith('p:'))return w;const n=w.slice(w.indexOf(':')+1),m=byName[n];return m&&m.length===1?wid(m[0].k,m[0].it):w};
  const w2=[...WISH].map(fix);if(w2.some((w,i)=>w!==[...WISH][i])){WISH=new Set(w2);wishSave()}
  let ch=false;for(const c of CUST)c.items=c.items.map(x=>{const y=fix(x);if(y!==x)ch=true;return y});if(ch)custSave()}
const custRows=c=>c.items.map((x,i)=>{if(typeof x==='string'){const r=refOf(x);return r&&{...r,ci:i}}return{k:'u_'+c.id,j:i,it:x,col:c.n,ci:i}}).filter(Boolean);
function colItem(k,j){if(k.startsWith('u_')){const c=CUST.find(x=>'u_'+x.id===k);return c&&c.items[j]}return COLS[k]&&COLS[k].items[j]}
const itKey=x=>typeof x==='string'?x:'o:'+(x.v||x.w||x.t);
function addItems(c,items){const have=new Set(c.items.map(itKey));let n=0;for(const x of items){if(c.items.length>=300)break;const k=itKey(x);if(have.has(k))continue;have.add(k);c.items.push(x);n++}if(n)custSave();return n}
// a backup file is untrusted: keep only the fields we know, with sane types
function cleanItem(x){
  if(typeof x==='string')return x.length<120?x:null;
  if(!x||typeof x!=='object'||typeof x.n!=='string'||!Array.isArray(x.ll)||x.ll.length!==2||!x.ll.every(Number.isFinite))return null;
  const id=v=>typeof v==='string'&&/^[tvwk]\w{0,20}$/.test(v)?v:undefined,o={n:bkStr(x.n,80),k:bkStr(x.k,80),ll:[+x.ll[0],+x.ll[1]],t:id(x.t),v:id(x.v),w:id(x.w),vn:bkStr(x.vn,80),vk:bkStr(x.vk,80)};
  if(!o.t&&!o.v&&!o.w)return null;for(const f in o)if(o[f]===undefined)delete o[f];return o}
function cleanCust(list){const out=[];for(const c of(Array.isArray(list)?list:[]).slice(0,50)){
  if(!c||typeof c!=='object'||typeof c.id!=='string'||!/^c\w{1,20}$/.test(c.id)||CUST.some(x=>x.id===c.id)||out.some(x=>x.id===c.id))continue;
  out.push({id:c.id,n:bkStr(c.n,40)||'Collection',e:sk(bkStr(c.e,12)),items:(Array.isArray(c.items)?c.items:[]).slice(0,300).map(cleanItem).filter(Boolean)})}return out}

// --- selecting several places
const SEL={on:false,keys:new Set()};let CURROWS=new Map();
function selReset(){SEL.on=false;SEL.keys.clear()}
const pkey=p=>p.k+':'+p.j;

// filters on a list: by district (inside a theme), by theme (inside a district) and not-visited-only
let COLF={d:'',t:'',nv:false};
const colFilt=rows=>rows.filter(p=>(!COLF.d||byId[p.it.t]?.dt===COLF.d)&&(!COLF.t||(MEM.get(pid(p.it))||[p.k]).includes(COLF.t))&&(!COLF.nv||!itemDone(p.it)));
function filtBar(rows,kind){
  const cnt={};
  if(kind==='theme')rows.forEach(p=>{const d=byId[p.it.t]?.dt;if(d)cnt[d]=(cnt[d]||0)+1});
  else if(kind==='district')rows.forEach(p=>(MEM.get(pid(p.it))||[p.k]).forEach(k=>{if(COLS[k])cnt[k]=(cnt[k]||0)+1}));
  const lab=k=>kind==='theme'?nm(D.find(x=>x.n===k)):COLS[k].title,cur=kind==='theme'?COLF.d:COLF.t;
  const opts=Object.keys(cnt).sort((a,b)=>lab(a).localeCompare(lab(b))).map(k=>`<option value="${esc(k)}"${k===cur?' selected':''}>${esc(lab(k))} (${cnt[k]})</option>`).join('');
  return`<div class="lfilt">${kind==='custom'?'':`<select class="f" data-cfs="${kind}" aria-label="${kind==='theme'?'Filter by district':'Filter by theme'}"><option value="">${kind==='theme'?'All districts':'All themes'}</option>${opts}</select>`}<button class="chipb${COLF.nv?' on':''}" data-cf="nv" aria-pressed="${COLF.nv}">Not visited yet</button></div>`}
const noMatch='<p class="muted">No places match these filters.</p>';
function drawCols(){
  if(!T.length)return;
  document.querySelectorAll('#colMode [data-m]').forEach(b=>b.classList.toggle('on',b.dataset.m===COLMODE));
  let cc=null;if(COLSEL&&COLSEL.startsWith('u_')){cc=CUST.find(c=>'u_'+c.id===COLSEL)||null;if(!cc)COLSEL=null}
  let dsel=null;if(COLSEL&&COLSEL.startsWith('d:')){dsel=D.find(d=>'d:'+d.n===COLSEL)||null;if(!dsel)COLSEL=null}
  const by=COLMODE==='district'&&!COLSEL,one=!by&&!cc&&!dsel&&COLSEL&&COLS[COLSEL]?COLSEL:null;
  const view=by?'dgrid':dsel?'district':cc?'custom':one?'one':'grid',inner=view==='one'||view==='custom'||view==='district';
  $('colMode').hidden=inner;$('colSearch').hidden=inner;if($('colSearch').hidden)$('colQ').value='';colFind();
  const all=allPlaces();
  $('colTitle').textContent='Collections';
  let grid='',single='',dist='',sum='',rows=[],title='';
  const tile=(k,ic,hue,title,n,of)=>`<button class="ctile big" data-cset="${k}" style="--h:${hue}"><span class="im">${ic}</span><span class="tx"><b>${esc(title)}</b><small>${of?`${n} of ${of} visited`:'No places yet'}</small><div class="pb"><i style="width:${of?n/of*100:0}%"></i></div></span></button>`;
  const inD=d=>all.filter(p=>byId[p.it.t]?.dt===d.n);
  if(by){
    const ds=D.slice().sort((a,b)=>nm(a).localeCompare(nm(b))).map(d=>({d,its:inD(d)})).filter(x=>x.its.length);
    const nDone=all.filter(p=>itemDone(p.it)).length;
    sum=`<div class="csum"><div><b>${nDone}</b> of ${all.length} places visited</div><div class="pb"><i style="width:${all.length?nDone/all.length*100:0}%"></i></div><small class="muted">${ds.length} districts. Tap one to see its places.</small></div>`;
    grid=`<div class="cgrid">${ds.map(({d,its})=>{const sc=DSCENE[d.n]||'pin';return tile('d:'+d.n,scene(sc),SCH[sc],nm(d),its.filter(p=>itemDone(p.it)).length,its.length)}).join('')}</div>`;
  }else if(dsel){
    const sc=DSCENE[dsel.n]||'pin',o=nearOrigin();title=nm(dsel);const rA=inD(dsel);rows=colFilt(rA);const n=rA.filter(p=>itemDone(p.it)).length;
    single=`<button class="back" data-cback>← All districts</button><div class="hero">${scene(sc)}</div><div class="col"><h3>${esc(title)}<span>${n} / ${rA.length}</span></h3><div class="pb"><i style="width:${rA.length?n/rA.length*100:0}%"></i></div></div><div class="row"><button class="btn ghost" data-dinfo="${esc(dsel.n)}">View district info</button></div>${filtBar(rA,'district')}<div class="plist">${rows.map(p=>placeRow(p,Math.round(dkm(o.ll,p.it.ll))+' km',p.col)).join('')||noMatch}</div><p class="muted">Distances are straight-line from ${esc(o.name)}.</p>`;
  }else if(one){
    const c=COLS[one];title=c.title;const rA=c.items.map((it,j)=>({k:one,j,it,col:c.title}));rows=colFilt(rA);const n=rA.filter(p=>itemDone(p.it)).length,o=nearOrigin();
    single=`<button class="back" data-cback>← All collections</button><div class="hero">${scene(one)}</div><div class="col"><h3>${esc(c.title)}<span>${n} / ${rA.length}</span></h3><div class="pb"><i style="width:${n/rA.length*100}%"></i></div></div>${filtBar(rA,'theme')}<div class="plist">${rows.map(p=>placeRow(p,Math.round(dkm(o.ll,p.it.ll))+' km')).join('')||noMatch}</div><p class="muted">Distances are straight-line from ${esc(o.name)}.</p>`;
  }else if(cc){
    title=cc.n;const rA=custRows(cc);rows=colFilt(rA);const n=rA.filter(p=>itemDone(p.it)).length,o=nearOrigin();
    single=`<button class="back" data-cback>← All collections</button><div class="hero">${scene(cc.e)}</div><div class="col"><h3>${esc(cc.n)}<span>${n} / ${rA.length}</span></h3><div class="pb"><i style="width:${rA.length?n/rA.length*100:0}%"></i></div></div>${rA.length>1?filtBar(rA,'custom'):''}<div class="plist">${rows.map(p=>placeRow(p,Math.round(dkm(o.ll,p.it.ll))+' km','',true)).join('')||(rA.length?noMatch:'<p class="muted">Nothing here yet. Search above to add places, or pick places in any collection with Select → Collection.</p>')}</div>`;
  }else{
    const ck=Object.keys(COLS),keys=ck.slice().sort((a,b)=>((CFIRST.indexOf(a)+1)||99)-((CFIRST.indexOf(b)+1)||99)||COLS[b].items.length-COLS[a].items.length);
    const mine=CUST.map((c,i)=>{const rs=custRows(c);return tile('u_'+c.id,scene(c.e),(i*47+200)%360,c.n,rs.filter(p=>itemDone(p.it)).length,rs.length)}).join('');
    const nDone=all.filter(p=>itemDone(p.it)).length;
    sum=`<div class="csum"><div><b>${nDone}</b> of ${all.length} places visited</div><div class="pb"><i style="width:${all.length?nDone/all.length*100:0}%"></i></div><small class="muted">Visit the village or ward a place is in to tick it off.</small></div>`;
    grid=`<div class="sech"><h3 class="sh">My collections</h3><button class="btn ghost sm" data-ccnew>＋ New</button></div>`+
      (mine?`<div class="cgrid">${mine}</div>`:'<p class="muted">Make a list of your own, such as a weekend in Coorg or every fort you want to see.</p>')+
      `<h3 class="sh">Explore by theme</h3><div class="cgrid">${keys.map(k=>{const c=COLS[k];return tile(k,scene(k),(ck.indexOf(k)*47+20)%360,c.title,c.items.filter(itemDone).length,c.items.length)}).join('')}</div>`;
  }
  CV={view,cc,title};CURROWS=new Map(rows.map(r=>[pkey(r),r]));
  for(const k of[...SEL.keys])if(!CURROWS.has(k))SEL.keys.delete(k);
  $('colSum').innerHTML=sum;$('colGrid').innerHTML=grid;$('colOne').innerHTML=single;$('cols').innerHTML=dist;
  $('ccAdd').hidden=!cc;
  $('selTools').innerHTML=view==='grid'||view==='dgrid'?'':SEL.on?`<div class="selrow"><button class="btn ghost" data-sel="all">Select all unvisited</button><button class="btn ghost" data-sel="none">Clear</button><button class="btn vi" data-sel="off">Done</button></div>`
    :`<div class="selrow"><button class="btn vi" data-sel="on">Select</button><button class="btn ghost" data-cmap>Show on map</button>${view==='custom'?'<button class="btn ghost" data-ccedit>Edit</button>':''}</div>`;
  drawSelBar();
}
// write-ups for each district live in districts.json and load the first time one is opened; rows are [name, detail] or [name, place, detail]
let DPROF=null;const loadProf=()=>DPROF?Promise.resolve(DPROF):getJSON('districts.json').then(x=>DPROF=x).catch(()=>DPROF={});
const profHTML=dn=>{const p=DPROF&&DPROF[dn];if(!p)return'';return`<h3 class="sh" style="margin-top:14px">About the district</h3><p class="muted"><b>${esc(p.tag)}.</b></p>${p.hist?`<h4 class="sh2">History</h4><p class="muted">${esc(p.hist)}</p>`:''}`+p.sec.map(x=>`<details class="dsec"><summary>${esc(x.t)}<span>${x.rows.length}</span></summary>${x.note?`<p class="muted">${esc(x.note)}</p>`:''}${x.rows.map(r=>`<div class="drow"><b>${esc(r[0])}</b>${r[2]?`<small>${esc(r[1])} · ${esc(r[2])}</small>`:r[1]?`<small>${esc(r[1])}</small>`:''}</div>`).join('')}</details>`).join('')+`<p class="muted">Compiled from public tourism listings. Please verify details before you travel.</p>`};
// everything the app knows about one district
async function distInfo(dn){
  const d=D.find(x=>x.n===dn);if(!d)return;await Promise.all([loadProf(),loadT()]);
  const tk=T.filter(t=>t.dt===dn).sort((a,b)=>nm(a).localeCompare(nm(b)));
  const area=tk.reduce((a,t)=>a+t.a,0),nv=tk.reduce((a,t)=>a+(t.nv||0),0),vv=tk.reduce((a,t)=>a+vInTaluk(t.id),0),tv=tk.filter(t=>V[t.id]).length;
  const wd=Wd.filter(w=>tk.some(t=>t.id===w.pt)),wv=wd.filter(w=>V[w.id]).length;
  const its=allPlaces().filter(p=>byId[p.it.t]?.dt===dn),pd=its.filter(p=>itemDone(p.it)).length,sc=DSCENE[dn]||'pin';
  const th={};its.forEach(p=>(MEM.get(pid(p.it))||[p.k]).forEach(k=>{const c=COLS[k];if(c)th[c.title]=(th[c.title]||0)+1}));
  const o=nearOrigin(),pct=(a,b)=>b?Math.min(100,a/b*100):0;
  openS(`<button class="xb" data-close aria-label="Close">✕</button><div class="hero">${scene(sc)}</div><h3>${esc(nm(d))} district</h3>${alt(d)?`<div class="altn">${esc(alt(d))}</div>`:''}
  <div class="fl"><b>${Math.round(area).toLocaleString()}</b> km² · <b>${tk.length}</b> taluks · <b>${nv.toLocaleString()}</b> villages</div><div class="lnks"><button data-dshare="${esc(dn)}">Share card</button></div>
  ${DPROF&&DPROF[dn]&&(DPROF[dn].hq||DPROF[dn].best||DPROF[dn].reach)?`<div class="facts">${DPROF[dn].hq?`<div><span>Headquarters</span>${esc(DPROF[dn].hq)}</div>`:''}${DPROF[dn].best?`<div><span>Best time to visit</span>${esc(DPROF[dn].best)}</div>`:''}${DPROF[dn].reach?`<div><span>How to reach</span>${esc(DPROF[dn].reach)}</div>`:''}</div>`:''}
  <div class="pg"><span><b>${vv}</b> of ${nv.toLocaleString()} villages explored · ${tv} of ${tk.length} taluks${wd.length?` · ${wv} of ${wd.length} wards`:''}</span><div class="pb"><i style="width:${pct(vv,nv)}%"></i></div></div>
  ${its.length?`<div class="pg"><span><b>${pd}</b> of ${its.length} places visited</span><div class="pb"><i style="width:${pct(pd,its.length)}%"></i></div></div>`:''}
  ${profHTML(dn)}
  <details class="more"><summary>More details</summary><div class="kv"><div>Centre point<b>${d.l[1].toFixed(4)}, ${d.l[0].toFixed(4)}</b></div>${DPROF&&DPROF[dn]&&DPROF[dn].div?`<div>Division<b>${esc(DPROF[dn].div)}</b></div>`:''}<div>Share of the map<b>${(area/TOTAL*100).toFixed(1)}%</b></div><div>Straight-line from ${esc(o.name)}<b>${Math.round(dkm(o.ll,[d.l[0],d.l[1]]))} km</b></div></div></details>
  <h3 class="sh" style="margin-top:14px">Taluks</h3>
  ${tk.map(t=>`<button class="item" data-dtk="${t.id}"><span class="th">${scene(tscene(t))}</span><span class="m"><b>${esc(nm(t))}</b><small>${Math.round(t.a).toLocaleString()} km² · ${vInTaluk(t.id)} of ${t.nv||0} villages</small></span><span class="badge ${V[t.id]?'v':''}">${V[t.id]?'Visited':'Not yet'}</span></button>`).join('')}
  <div class="row"><button class="btn vi" data-dz="${esc(dn)}">Show on map</button></div>`);
}
$('sheet').addEventListener('click',e=>{
  const sh=e.target.closest('[data-dshare]');if(sh){distCard(sh.dataset.dshare);return}
  const z=e.target.closest('[data-dz]');if(z){const tk=T.filter(t=>t.dt===z.dataset.dz);if(!tk.length)return;closeS();tab('mapV');fitB([Math.min(...tk.map(t=>t.b[0])),Math.min(...tk.map(t=>t.b[1])),Math.max(...tk.map(t=>t.b[2])),Math.max(...tk.map(t=>t.b[3]))],1.1);return}
  const t=e.target.closest('[data-dtk]');if(t){open(byId[t.dataset.dtk]);return}
  const d2=e.target.closest('[data-dinfo2]');if(d2)distInfo(d2.dataset.dinfo2)});
// --- trip planner: puts the chosen places into a sensible driving order and splits them over days
const ROAD=1.35,KMH=45;   // roads are longer than a straight line; a rough average speed
let TRIP=null;
function routeOrder(start,rows){
  const left=rows.slice(),path=[];let cur=start;
  while(left.length){let bi=0,bd=1e9;left.forEach((r,i)=>{const d=dkm(cur,r.it.ll);if(d<bd){bd=d;bi=i}});const r=left.splice(bi,1)[0];path.push(r);cur=r.it.ll}
  const len=p=>{let t=0,c=start;for(const r of p){t+=dkm(c,r.it.ll);c=r.it.ll}return t};
  let best=len(path),again=true,guard=0;
  while(again&&guard++<30){again=false;
    for(let i=0;i<path.length-1;i++)for(let j=i+1;j<path.length;j++){
      const np=path.slice(0,i).concat(path.slice(i,j+1).reverse(),path.slice(j+1)),l=len(np);
      if(l<best-1e-6){path.splice(0,path.length,...np);best=l;again=true}}}
  return path}
function splitDays(start,path,days){
  const out=[];let i=0,c=start;
  while(i<path.length){
    const dl=days-out.length;if(dl<=1){out.push(path.slice(i));break}
    let rem=0,cc=c;for(let k=i;k<path.length;k++){rem+=dkm(cc,path[k].it.ll);cc=path[k].it.ll}
    const tgt=rem/dl;let acc=0,cur=[],p=c;
    while(i<path.length&&(path.length-i)>(dl-1)){const d=dkm(p,path[i].it.ll);if(cur.length&&acc+d/2>tgt)break;cur.push(path[i]);acc+=d;p=path[i].it.ll;i++}
    out.push(cur);c=p}
  return out.filter(x=>x.length)}
function tripStart(rows){
  const seen=new Set();rows=rows.filter(r=>{const k=pid(r.it);if(seen.has(k))return false;seen.add(k);return true});
  if(rows.length<2){toast('Pick at least 2 places to plan a trip');return}
  if(rows.length>40){toast('Pick up to 40 places for one trip');return}
  const o=nearOrigin(),path=routeOrder(o.ll,rows);let km=0,c=o.ll;path.forEach(r=>{km+=dkm(c,r.it.ll)*ROAD;c=r.it.ll});
  TRIP={o,path,days:Math.min(path.length,Math.max(Math.ceil(path.length/4),Math.ceil(km/250)))};tripSheet()}
function tripPlan(){let c=TRIP.o.ll;return splitDays(TRIP.o.ll,TRIP.path,TRIP.days).map(list=>{let km=0;const stops=list.map(r=>{const d=dkm(c,r.it.ll)*ROAD;km+=d;c=r.it.ll;return{r,leg:d}});return{stops,km}})}
const tripHrs=km=>{const h=km/KMH;return h<1?Math.round(h*60)+' min':h.toFixed(1)+' h'};
function tripSheet(){
  const o=TRIP.o,n=TRIP.path.length,plan=tripPlan(),tot=plan.reduce((a,d)=>a+d.km,0);
  openS(`<h3>Trip plan</h3><p class="muted">${n} places · ${plan.length} day${plan.length===1?'':'s'} · about ${Math.round(tot)} km by road, ${tripHrs(tot)} of driving. Starting from ${esc(o.name)}.</p>
  <div class="tdays"><span>Days</span><button class="btn ghost sm" data-tr="-1" aria-label="Fewer days"${TRIP.days<=1?' disabled':''}>−</button><b>${TRIP.days}</b><button class="btn ghost sm" data-tr="1" aria-label="More days"${TRIP.days>=n?' disabled':''}>＋</button></div>
  ${plan.map((d,i)=>`<h3 class="sh">Day ${i+1} <small class="muted">· ${Math.round(d.km)} km · ${tripHrs(d.km)}</small></h3>${d.stops.map((s,j)=>`<div class="tstop"><i>${j+1}</i><span class="m"><b>${esc(exName(s.r.it))}</b><small>${esc(placeWhere(s.r.it))}</small></span><span class="a">${Math.round(s.leg)} km</span></div>`).join('')}`).join('')}
  <p class="muted">Distances are estimates: the straight line plus about 35 percent for roads. Check roads, weather and opening days before you go.</p>
  <div class="row"><button class="btn vi" data-tact="map">Show on map</button><button class="btn ghost" data-tact="save">Save as collection</button></div>
  <div class="row"><button class="btn ghost" data-tact="copy">Copy itinerary</button><button class="btn ghost" data-close>Close</button></div>`)}
$('sheet').addEventListener('click',async e=>{
  if(!TRIP)return;const st=e.target.closest('[data-tr]');if(st){TRIP.days=Math.max(1,Math.min(TRIP.path.length,TRIP.days+(+st.dataset.tr)));tripSheet();return}
  const a=e.target.closest('[data-tact]');if(!a)return;const act=a.dataset.tact;
  if(act==='map'){closeS();showOnMap('Trip plan',TRIP.path,{start:TRIP.o.ll,days:tripPlan().map(d=>d.stops.map(x=>x.r))});return}
  if(act==='save'){if(CUST.length>=50){toast('That is the most collections you can keep');return}
    const c={id:'c'+Date.now().toString(36)+Math.floor(Math.random()*36).toString(36),n:`Trip · ${TRIP.path.length} places`,e:'adventure',items:[]};CUST.push(c);
    addItems(c,TRIP.path.map(r=>r.k.startsWith('u_')?{...r.it}:wid(r.k,r.it)));custSave();closeS();drawCols();toast(`Saved as ${c.n}. Find it under My collections.`);return}
  if(act==='copy'){const nl=String.fromCharCode(10),plan=tripPlan();
    const txt=`Trip plan from ${TRIP.o.name}`+nl+plan.map((d,i)=>`Day ${i+1} (${Math.round(d.km)} km)`+nl+d.stops.map((s,j)=>`${j+1}. ${exName(s.r.it)}, ${placeWhere(s.r.it)}`).join(nl)).join(nl+nl);
    try{await navigator.clipboard.writeText(txt);toast('Itinerary copied')}catch(err){toast('Copy blocked here')}}
});
function drawSelBar(){
  const b=$('selBar');if(!SEL.on||XT!=='col'||CV.view==='grid'||CV.view==='dgrid'){b.hidden=true;return}
  const n=SEL.keys.size,keep=$('selDate')&&$('selDate').value,off=n?'':' disabled';
  b.hidden=false;
  b.innerHTML=`<div class="top2"><span>${n} selected</span><label>Visited on <input type="date" id="selDate" max="${isoDay(Date.now())}" value="${keep||isoDay(Date.now())}"></label></div>
  <div class="acts2"><button class="btn vi" data-sa="mark"${off}>Mark visited</button><button class="btn ghost" data-sa="list"${off}>★ My list</button><button class="btn ghost" data-sa="trip"${off}>Plan trip</button><button class="btn ghost" data-sa="col"${off}>Add to collection</button>${CV.view==='custom'?`<button class="btn ghost" data-sa="rm"${off}>Remove</button>`:''}</div>`;
}
function togglePick(btn){
  const k=btn.dataset.col+':'+btn.dataset.j,on=!SEL.keys.has(k);on?SEL.keys.add(k):SEL.keys.delete(k);
  btn.classList.toggle('pick',on);btn.setAttribute('aria-pressed',on);btn.querySelector('i').textContent=on||btn.dataset.d==='1'?'✓':'';
  drawSelBar();
}
// unit (village, ward or taluk) that a place stands for; villages need their taluk's file loaded first
const unitOf=it=>(it.w&&byId[it.w])||(it.v&&byId[it.v])||(it.t&&byId[it.t])||null;
async function bulkMark(rows){
  if(PROOF){toast('A photo is needed to mark places (Settings), so they have to be marked one at a time');return}
  const todo=rows.filter(r=>!itemDone(r.it));
  if(!todo.length){toast('Those places are already visited');return}
  const ds=$('selDate')&&$('selDate').value,m=ds&&ds.match(/^(\d{4})-(\d\d)-(\d\d)$/);
  let t=m?new Date(+m[1],m[2]-1,+m[3],12,0).getTime():Date.now();if(t>Date.now())t=Date.now();
  toast('Marking places…');
  await Promise.all([...new Set(todo.filter(r=>r.it.v&&!r.it.w).map(r=>r.it.t))].map(x=>loadTile(x).catch(()=>{})));
  const before=earned();let n=0,fail=0;
  for(const r of todo){const u=unitOf(r.it);if(!u){fail++;continue}if(!V[u.id]){V[u.id]={...entry(u,t)};n++}}
  save();selReset();paint();
  const nb=badges().filter(b=>b.ok&&!before.has(b.id));if(nb.length)setTimeout(()=>badgeParty(nb),900);
  toast(`${n} place${n===1?'':'s'} marked visited${nb.length?` · Badge unlocked: ${nb.map(b=>b.t).join(', ')}`:''}${fail?` · ${fail} could not be loaded`:''}`);
}
function bulk(a){
  const rows=[...SEL.keys].map(k=>CURROWS.get(k)).filter(Boolean);
  if(!rows.length){toast('Pick some places first');return}
  if(a==='mark')return bulkMark(rows);
  if(a==='trip')return tripStart(rows);
  if(a==='list'){let n=0;rows.forEach(r=>{const id=wid(r.k,r.it);if(!WISH.has(id)){WISH.add(id);n++}});wishSave();drawPins();selReset();drawCols();toast(n?`${n} added to My list`:'They are already in My list');return}
  if(a==='col'){ccPick(rows.map(r=>r.k.startsWith('u_')?{...r.it}:wid(r.k,r.it)));return}
  if(a==='rm'&&CV.cc){if(!confirm('Remove '+rows.length+' place'+(rows.length===1?'':'s')+' from '+CV.cc.n+'? The places stay in the app; only this collection changes.'))return;const idx=new Set(rows.map(r=>r.ci));CV.cc.items=CV.cc.items.filter((_,i)=>!idx.has(i));custSave();selReset();drawCols();toast(`${rows.length} removed from ${CV.cc.n}`)}
}

// --- creating, renaming and filling your own collections
let ADDQ=null,CCE=null,CCEMO='pin';
function ccSheet(edit){
  CCE=edit;CCEMO=edit?sk(edit.e):'pin';
  openS(`<h3>${edit?'Edit collection':'New collection'}</h3><label for="ccName">Name</label><input class="f" id="ccName" maxlength="40" placeholder="For example: Coorg weekend" value="${esc(edit?edit.n:'')}" autocomplete="off">
  <label style="margin-top:12px">Icon</label><div class="emo" id="ccEmo">${EMO.map(x=>`<button type="button" data-ce="${x}" class="${x===CCEMO?'on':''}" aria-label="Picture: ${x}" aria-pressed="${x===CCEMO}">${scene(x)}</button>`).join('')}</div>
  <div class="row"><button class="btn ghost" data-close>Cancel</button><button class="btn vi" data-cc="${edit?'save':'create'}">${edit?'Save':'Create'}</button></div>
  ${edit?'<div class="row"><button class="btn ghost" data-cc="del">Delete collection</button></div>':''}`);
  setTimeout(()=>$('ccName')&&$('ccName').focus(),60);
}
function ccPick(items){
  ADDQ=items;
  if(!CUST.length){ccSheet(null);return}
  openS(`<h3>Add ${items.length} place${items.length===1?'':'s'} to…</h3>${CUST.map(c=>`<button class="item" data-cc="pick:${c.id}"><span class="th">${scene(c.e)}</span><span class="m"><b>${esc(c.n)}</b><small>${c.items.length} place${c.items.length===1?'':'s'}</small></span></button>`).join('')}
  <div class="row"><button class="btn vi" data-cc="new">New collection</button></div><div class="row"><button class="btn ghost" data-close>Cancel</button></div>`);
}
function ccReset(){const q=$('ccQ');if(q){q.value='';$('ccRes').innerHTML=''}}
$('sheet').addEventListener('click',e=>{
  const ce=e.target.closest('[data-ce]');if(ce){CCEMO=ce.dataset.ce;$('ccEmo').querySelectorAll('button').forEach(b=>{b.classList.toggle('on',b===ce);b.setAttribute('aria-pressed',b===ce)});return}
  const b=e.target.closest('[data-cc]');if(!b)return;const a=b.dataset.cc;
  if(a==='new'){ccSheet(null);return}
  if(a==='create'||a==='save'){
    const n=$('ccName').value.trim().slice(0,40);if(!n){toast('Give it a name');return}
    if(a==='save'){CCE.n=n;CCE.e=CCEMO;custSave();closeS();drawCols();return}
    if(CUST.length>=50){toast('That is the most collections you can keep');return}
    const c={id:'c'+Date.now().toString(36)+Math.floor(Math.random()*36).toString(36),n,e:CCEMO,items:[]};CUST.push(c);
    const pend=ADDQ;ADDQ=null;closeS();
    if(pend){const k=addItems(c,pend);selReset();drawCols();toast(`${k} place${k===1?'':'s'} added to ${n}`);return}
    custSave();selReset();COLSEL='u_'+c.id;ccReset();drawCols();$('exV').scrollTop=0;setTimeout(()=>$('ccQ').focus(),150);return}
  if(a==='del'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Tap again to delete';return}
    CUST=CUST.filter(c=>c!==CCE);custSave();closeS();COLSEL=null;selReset();ccReset();drawCols();toast('Collection deleted');return}
  if(a.startsWith('pick:')){const c=CUST.find(x=>x.id===a.slice(5));if(!c||!ADDQ)return;const k=addItems(c,ADDQ);ADDQ=null;closeS();selReset();drawCols();
    toast(k?`${k} place${k===1?'':'s'} added to ${c.n}`:`Already in ${c.n}`)}
});
document.addEventListener('click',e=>{const b=e.target.closest('[data-addcol]');if(!b)return;const[k,j]=b.dataset.addcol.split(':'),it=colItem(k,+j);if(it)ccPick([typeof it==='string'||k.startsWith('u_')?{...it}:wid(k,it)])});
$('xCol').addEventListener('change',e=>{const sl=e.target.closest('[data-cfs]');if(!sl)return;if(sl.dataset.cfs==='theme')COLF.d=sl.value;else COLF.t=sl.value;drawCols()});
$('xCol').addEventListener('click',e=>{
  const di=e.target.closest('[data-dinfo]');if(di){distInfo(di.dataset.dinfo);return}
  const set=e.target.closest('[data-cset]'),back=e.target.closest('[data-cback]');
  const cf=e.target.closest('[data-cf]');if(cf){COLF.nv=!COLF.nv;drawCols();return}
  if(set||back){selReset();ccReset();COLF={d:'',t:'',nv:false};COLSEL=set?set.dataset.cset:null;drawCols();$('exV').scrollTop=0;return}
  if(e.target.closest('[data-ccnew]')){ADDQ=null;ccSheet(null);return}
  if(e.target.closest('[data-ccedit]')){if(CV.cc)ccSheet(CV.cc);return}
  if(e.target.closest('[data-cmap]')){showOnMap(CV.title,[...CURROWS.values()]);return}
  const rm=e.target.closest('[data-crm]');if(rm&&CV.cc){const i=+rm.dataset.crm;CV.cc.items.splice(i,1);custSave();SEL.keys.clear();drawCols();toast('Removed from '+CV.cc.n);return}
  const s=e.target.closest('[data-sel]');
  if(s){const a=s.dataset.sel;
    if(a==='on'){SEL.on=true;SEL.keys.clear()}
    else if(a==='off')selReset();
    else if(a==='none')SEL.keys.clear();
    else if(a==='all'){SEL.keys.clear();CURROWS.forEach((r,k)=>{if(!itemDone(r.it))SEL.keys.add(k)})}
    drawCols();return}
  const sa=e.target.closest('[data-sa]');if(sa)bulk(sa.dataset.sa)});
// search box for adding places to your own collection: curated places first, then taluks, wards and any village
let ccTok=0,ccT=0;
async function ensureVI(){if(VI)return;VIp??=Promise.all([getJSON('vindex.json'),getJSON('gindex.json')]).then(([d,g])=>{VI=d;d.forEach(x=>x[6]=x[0].toLowerCase());GI=g;g.forEach(x=>x[6]=x[0].toLowerCase())}).catch(()=>{VIp=null});await VIp}
async function ccSearch(){
  const raw=$('ccQ').value.trim(),q=raw.toLowerCase(),tok=++ccTok,out=$('ccRes'),cc=CV.cc;
  if(q.length<2||!cc){out.innerHTML='';return}
  const have=new Set(cc.items.map(itKey)),r=[];
  allPlaces().filter(p=>p.it.n.toLowerCase().includes(q)||(p.it.k&&p.it.k.includes(raw))).slice(0,6).forEach(p=>r.push({add:wid(p.k,p.it),name:exName(p.it),label:p.col+' · '+placeWhere(p.it)}));
  T.filter(t=>t.n.toLowerCase().includes(q)||(t.k&&t.k.includes(raw))).slice(0,3).forEach(t=>r.push({add:{n:t.n,k:t.k,ll:t.l,t:t.id,vn:'Taluk'},name:nm(t),label:'Taluk, '+exDist(t.dt)}));
  Wd.filter(w=>w.n.toLowerCase().includes(q)).slice(0,3).forEach(w=>r.push({add:{n:w.n,ll:w.l,w:w.id,t:w.pt,vn:'Bengaluru ward'},name:nm(w),label:'Bengaluru ward'}));
  const paint2=()=>{out.r=r;out.innerHTML=r.map((x,i)=>`<button class="item" data-ccadd="${i}"><span class="m"><b>${esc(x.name)}</b><small>${esc(x.label)}</small></span><span class="a">${have.has(itKey(x.add))?'Added ✓':'Add'}</span></button>`).join('')||'<p class="muted">No match yet.</p>'};
  paint2();
  if(q.length<3)return;
  try{await ensureVI()}catch(e){}
  if(tok!==ccTok||!VI)return;
  const vs=VI.filter(x=>x[6].startsWith(q)||(x[5]&&x[5].startsWith(raw))).slice(0,8);
  vs.forEach(x=>r.push({add:{n:x[0],k:x[5]||undefined,ll:[x[2],x[3]],t:x[1],v:x[4],vn:x[0],vk:x[5]||undefined},name:LANG==='kn'&&x[5]?x[5]:x[0],label:'Village, '+nm(byId[x[1]]||{n:''})}));
  paint2();
}
$('ccQ').addEventListener('input',()=>{clearTimeout(ccT);ccT=setTimeout(ccSearch,180)});
$('ccRes').addEventListener('click',e=>{const b=e.target.closest('[data-ccadd]');if(!b||!CV.cc)return;const x=$('ccRes').r[+b.dataset.ccadd];
  if(addItems(CV.cc,[x.add])){b.querySelector('.a').textContent='Added ✓';drawCols();toast('Added to '+CV.cc.n)}else toast('Already in '+CV.cc.n)});
// pins on the map for a whole collection (reuses the near-me overlay)
function showOnMap(title,rows,route){
  if(!rows.length){toast('Nothing to show on the map yet');return}
  NEARMAP={pts:rows.map(r=>({k:r.k,j:r.j,it:r.it})),name:title,route};tab('mapV');$('nrBar').classList.add('on');
  requestAnimationFrame(()=>{let b=[1e9,1e9,-1e9,-1e9];rows.forEach(r=>{const[lo,la]=r.it.ll;b=[Math.min(b[0],lo),Math.min(b[1],la),Math.max(b[2],lo),Math.max(b[3],la)]});
    fitB([b[0]-.04,b[1]-.04,b[2]+.04,b[3]+.04],1.2);drawNear()});
}

// ---------- unvisited near me ----------
const NRK='explored-ka-near';let NR={from:'auto',r:50,cat:''};try{NR={...NR,...JSON.parse(localStorage.getItem(NRK))}}catch(e){}
const nrSave=()=>{try{localStorage.setItem(NRK,JSON.stringify(NR))}catch(e){}};
let NEARMAP=null;
function lastVisitPoint(){const id=Object.keys(V).sort((a,b)=>V[b].t-V[a].t)[0];if(!id)return null;const u=byId[id];if(u&&(u.c||u.l))return u.c||u.l;const b=V[id].b;return b?[(b[0]+b[2])/2,(b[1]+b[3])/2]:null}
function nearOrigin(){
  if(NR.from==='gps'&&EX.gps)return{ll:EX.gps,name:'your location'};
  const t=TWN.find(x=>x.id===NR.from);if(t)return{ll:t.l,name:tn(t)};
  if(me)return{ll:L(me[0],me[1]),name:'your spot on the map'};
  const p=lastVisitPoint();if(p)return{ll:p,name:'your last visit'};
  if(EX.gps)return{ll:EX.gps,name:'your location'};
  return exOrigin();
}
const nearItems=(pt,r)=>allPlaces(true).filter(p=>!itemDone(p.it)&&(!NR.cat||(MEM.get(pid(p.it))||[]).includes(NR.cat))).map(p=>({...p,km:dkm(pt,p.it.ll),dir:brg(pt,p.it.ll)})).filter(p=>p.km<=r).sort((a,b)=>a.km-b.km);
function nearTaluks(pt,r){const s=totals();return T.filter(t=>!s.vt.has(t.id)&&!s.pv.has(t.id)).map(t=>({t,km:dkm(pt,t.l),dir:brg(pt,t.l)})).filter(x=>x.km<=r).sort((a,b)=>a.km-b.km)}
function drawNr(){
  if(!T.length)return;
  const f=$('nrFrom'),towns=TWN.filter(t=>t.rank>=2);
  if(f.options.length!==2+towns.length)f.innerHTML='<option value="auto">Automatic</option><option value="gps">My location (GPS)</option>'+towns.sort((a,b)=>tn(a).localeCompare(tn(b))).map(t=>`<option value="${t.id}">${esc(tn(t))}</option>`).join('');
  f.value=NR.from;if(f.selectedIndex<0)f.value='auto';
  if(!$('nrCat').options.length)$('nrCat').innerHTML='<option value="">Everything</option>'+Object.entries(COLS).map(([k,c])=>`<option value="${k}">${esc(c.title)}</option>`).join('');
  $('nrCat').value=NR.cat;
  $('nrRange').querySelectorAll('[data-r]').forEach(b=>b.classList.toggle('on',+b.dataset.r===NR.r));
  const o=nearOrigin(),l=nearItems(o.ll,NR.r),tl=nearTaluks(o.ll,NR.r);
  $('nrSub').textContent=`Within ${NR.r} km of ${o.name}: ${l.length} place${l.length===1?'':'s'} and ${tl.length} taluk${tl.length===1?'':'s'} you haven't touched. Distances are straight-line.`;
  $('nrList').innerHTML=l.slice(0,30).map(p=>placeRow(p,`${Math.round(p.km)} km ${p.dir}`,p.col+' · '+placeWhere(p.it))).join('')||'<p class="muted">Nothing unvisited in this range. Try a longer distance.</p>';
  $('nrTal').innerHTML=tl.slice(0,8).map(x=>`<button class="item" data-go="${x.t.id}"><span class="sw" style="background:var(--vi3)"></span><span class="m"><b>${esc(nm(x.t))}</b><small>${esc(exDist(x.t.dt))} district</small></span><span class="a">${Math.round(x.km)} km ${x.dir}</span></button>`).join('')||'<p class="muted">No untouched taluk centres in this range.</p>';
}
$('nrRange').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;NR.r=+b.dataset.r;nrSave();$('nrVilOut').innerHTML='';drawNr()});
$('nrCat').onchange=()=>{NR.cat=$('nrCat').value;nrSave();drawNr()};
$('nrFrom').onchange=()=>{const v=$('nrFrom').value;$('nrVilOut').innerHTML='';
  if(v!=='gps'){NR.from=v;nrSave();drawNr();return}
  if(!navigator.geolocation){toast('This browser has no GPS access');drawNr();return}
  toast('Finding your location…');
  navigator.geolocation.getCurrentPosition(p=>{EX.gps=[p.coords.longitude,p.coords.latitude];exSave();NR.from='gps';nrSave();drawNr()},()=>{toast('Could not get your location. Pick a town instead.');drawNr()},{timeout:15000,maximumAge:60000})};
$('nrVil').onclick=()=>nearby(nearOrigin().ll,'nrVilOut');
$('nrMap').onclick=()=>{const o=nearOrigin();NEARMAP={ll:o.ll,r:NR.r,name:o.name};tab('mapV');
  const dla=NR.r/110.57,dlo=NR.r/(111.32*Math.cos(o.ll[1]*Math.PI/180));
  $('nrBar').classList.add('on');requestAnimationFrame(()=>{fitB([o.ll[0]-dlo,o.ll[1]-dla,o.ll[0]+dlo,o.ll[1]+dla],1.1);drawNear()})};
$('nrBarX').onclick=()=>{NEARMAP=null;$('nrBar').classList.remove('on');drawNear()};
function drawNear(){
  const g=$('gNr');if(!NEARMAP||!T.length){if(g.firstChild)g.innerHTML='';return}
  const s=svg.clientWidth?view.w/svg.clientWidth:1,pts=NEARMAP.pts;let ring='';
  const l=pts||nearItems(NEARMAP.ll,NEARMAP.r);
  if(pts)$('nrBarT').textContent=`${NEARMAP.name}: ${l.filter(p=>itemDone(p.it)).length} of ${l.length} visited`;
  else{
    const[x,y]=P(...NEARMAP.ll),e=P(NEARMAP.ll[0]+NEARMAP.r/(111.32*Math.cos(NEARMAP.ll[1]*Math.PI/180)),NEARMAP.ll[1]);
    ring=`<circle class="rad" cx="${x}" cy="${y}" r="${Math.abs(e[0]-x)}"/><circle class="from" cx="${x}" cy="${y}" r="${6*s}"/>`;
    $('nrBarT').textContent=`${l.length} unvisited within ${NEARMAP.r} km of ${NEARMAP.name}`;
  }
  if(pts&&NEARMAP.route){   // a planned trip: dashed legs in a colour per day, numbered stops
    const R=NEARMAP.route;let n=0,prev=R.start,lines='',dots='';const[sx,sy]=P(...R.start);
    R.days.forEach((day,di)=>{const col=`hsl(${(di*57+12)%360} 70% 48%)`,pl=[P(...prev)];
      day.forEach(r=>{const[a,b]=P(...r.it.ll);pl.push([a,b]);prev=r.it.ll;n++;
        dots+=`<g data-pl="${r.k}:${r.j}" style="cursor:pointer"><circle cx="${a}" cy="${b}" r="${9*s}" style="fill:${col};stroke:#fff;stroke-width:${1.8*s}px"/><text x="${a}" y="${b}" dy=".35em" text-anchor="middle" style="font:700 ${10*s}px Inter,sans-serif;fill:#fff;pointer-events:none">${n}</text><title>${n}. ${esc(exName(r.it))}</title></g>`});
      lines+=`<polyline points="${pl.map(q=>q.join(',')).join(' ')}" style="fill:none;stroke:${col};stroke-width:${2.6*s}px;stroke-dasharray:${7*s} ${5*s};stroke-linecap:round;stroke-linejoin:round;opacity:.85"/>`});
    g.innerHTML=lines+`<g><circle cx="${sx}" cy="${sy}" r="${7*s}" style="fill:var(--bg);stroke:var(--ink);stroke-width:${2.4*s}px"/><text class="pn" x="${sx}" y="${sy-12*s}" style="font-size:${11*s}px;stroke-width:${3*s}px">Start</text></g>`+dots;
    $('nrBarT').textContent=`Trip plan: ${n} stops over ${R.days.length} day${R.days.length===1?'':'s'} (straight lines between stops)`;return}
  g.innerHTML=ring+l.map(p=>{const[a,b]=P(...p.it.ll);return`<g class="nrp${itemDone(p.it)?' done':''}" data-pl="${p.k}:${p.j}"><circle cx="${a}" cy="${b}" r="${6.5*s}"/><title>${esc(exName(p.it))}</title></g>`+(view.w<130||l.length<=10?`<text class="pn" x="${a}" y="${b-11*s}" style="font-size:${11*s}px;stroke-width:${3*s}px">${esc(exName(p.it))}</text>`:'')}).join('');
}

// ---------- Explore sub-tabs ----------
let XT='for';try{const x=localStorage.getItem('explored-ka-xtab');if(['for','near','col','wish','game'].includes(x))XT=x}catch(e){}
const XBOX={for:'xFor',near:'xNear',col:'xCol',wish:'xWish',game:'xGame'};
function exShow(x){
  if(x){XT=x;try{localStorage.setItem('explored-ka-xtab',x)}catch(e){}if(x==='game'){const el=$('xGame');el.classList.add('intro');setTimeout(()=>el.classList.remove('intro'),1000)}}
  if(XT!=='col')selReset();
  $('exTab').querySelectorAll('[data-x]').forEach(b=>b.classList.toggle('on',b.dataset.x===XT));
  for(const k in XBOX)$(XBOX[k]).hidden=k!==XT;
  $('exTab').hidden=XT==='game';   // the puzzle has its own tab, so the Explore sub-tabs step aside
  if(XT==='for')exRender();if(XT==='near')drawNr();if(XT==='col')drawCols();if(XT==='wish')drawWish();if(XT==='game')gmMenu();
  if($('exV').classList.contains('on'))tab('exV');
}
$('exTab').addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(b){exShow(b.dataset.x);$('exV').scrollTop=0}});
$('goCol').onclick=()=>{tab('exV');COLSEL=null;exShow('col');$('exV').scrollTop=0};

// ---------- journal: date, notes and photos for every visit ----------
const JMAX=8;   // extra photos per place
function visitName(id){const v=V[id]||{},u=byId[id];if(id[0]==='v'||id[0]==='k')return LANG==='kn'&&v.k?v.k:v.n||u?.n||'Place';return u?nm(u):'Place'}
const isoDay=t=>{const d=new Date(t);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
function journalBox(u){
  const v=V[u.id];
  return`<div class="box2"><label for="nNote">My journal</label>
  <div class="jdate"><span>Visited on</span><input type="date" class="f" id="jDate" value="${isoDay(v.t)}" max="${isoDay(Date.now())}" aria-label="Visit date"></div>
  <textarea class="f" id="nNote" rows="3" maxlength="2000" placeholder="What did you see or eat here? Who were you with?">${esc(v.note||'')}</textarea>
  <div class="jph" id="jPh" data-id="${u.id}"></div>
  <div class="row"><label class="btn ghost" style="display:grid;place-items:center;margin:0">Add photos<input type="file" accept="image/*" multiple id="jAdd" hidden></label>${PROOF&&u.id[0]!=='k'?`<label class="btn ghost" style="display:grid;place-items:center;margin:0">${v.ph?'Change proof photo':'Add proof photo'}<input type="file" accept="image/*" id="nPh" hidden></label>`:''}</div></div>`;
}
async function journalFill(id){
  const keys=photoKeys(id),imgs=await Promise.all(keys.map(k=>PH.get(k).catch(()=>null)));
  const box=$('jPh');if(!box||box.dataset.id!==id)return;
  box.innerHTML=keys.map((k,i)=>imgs[i]?`<figure><img src="${imgs[i]}" alt="My photo ${i+1} of ${esc(visitName(id))}"><button class="del" data-pdel="${esc(k)}" aria-label="Delete photo ${i+1}">✕</button></figure>`:'').join('');
}
$('sheet').addEventListener('change',async e=>{
  if(e.target.id!=='jDate'&&e.target.id!=='jAdd')return;
  const box=$('jPh');if(!box)return;const id=box.dataset.id,v=V[id];if(!v)return;
  if(e.target.id==='jDate'){const m=e.target.value.match(/^(\d{4})-(\d\d)-(\d\d)$/);if(!m)return;const old=new Date(v.t),t=new Date(+m[1],m[2]-1,+m[3],old.getHours(),old.getMinutes()).getTime();
    if(t>Date.now()+864e5){e.target.value=isoDay(v.t);toast('That date is in the future');return}v.t=t;save();paint();const bd=$('sheet').querySelector('.badge.v');if(bd)bd.textContent='Visited '+new Date(t).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'});toast('Visit date saved');return}
  const files=[...e.target.files];e.target.value='';let added=0,failed=0,full=false;
  for(const f of files){
    if((v.g?.length||0)>=JMAX){full=true;break}
    const n=Math.max(0,...(v.g||[]))+1;
    try{const ph=await shrink(f,900);await PH.put(id+'#'+n,ph);if(V[id]!==v){PH.del(id+'#'+n).catch(()=>{});return}(v.g??=[]).push(n);added++;save()}catch(err){failed++}
  }
  paint();journalFill(id);
  toast(full?`A place holds ${JMAX} added photos${added?`; ${added} added`:''}`:failed?`${added} added, ${failed} could not be read or saved`:`${added} photo${added===1?'':'s'} added`);
});
$('sheet').addEventListener('click',e=>{
  const box=$('jPh');if(!box||!box.contains(e.target))return;const id=box.dataset.id,v=V[id];if(!v)return;
  const d=e.target.closest('[data-pdel]');
  if(d){if(!d.dataset.sure){d.dataset.sure=1;d.textContent='Delete?';return}
    const k=d.dataset.pdel;if(k===id){delete v.ph;delete v.pf}else{v.g=(v.g||[]).filter(n=>id+'#'+n!==k);if(!v.g.length)delete v.g}
    save();PH.del(k).catch(()=>{});paint();journalFill(id);return}
  if(e.target.tagName==='IMG')e.target.closest('figure').classList.toggle('big');
});
let VT='pl';
function drawJournal(){
  if(!T.length)return;
  const ids=Object.keys(V).filter(id=>id[0]==='v'||id[0]==='k'||byId[id]).sort((a,b)=>V[b].t-V[a].t);
  const has=id=>V[id].note||V[id].ph||V[id].g?.length,full=ids.filter(has),bare=ids.filter(id=>!has(id));
  const sub=id=>{const u=byId[id]||{id};return placesOf(u).map(x=>exName(x.it)).join(', ')};
  const day=t=>new Date(t).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'long',year:'numeric'});
  const html=(full.length?`<div class="jlist">${full.slice(0,100).map(id=>{const ks=photoKeys(id),s=sub(id);return`<button class="jcard" data-jgo="${id}"><small>${esc(day(V[id].t))}</small><b>${esc(visitName(id))}</b>${s?`<small>${esc(s)}</small>`:''}${ks.length?`<span class="thumbs">${ks.slice(0,4).map(k=>`<img data-th="${esc(k)}" alt="">`).join('')}</span>`:''}${V[id].note?`<p>${esc(V[id].note)}</p>`:''}</button>`}).join('')}</div>`
    :emp('book',`<p class="muted">${ids.length?'Add a note or photos to a place you visited and it appears here.':'Mark a place as visited, then add your notes and photos to it.'}</p>`))
    +(bare.length?`<h3 class="sh">Waiting for a story</h3>${bare.slice(0,6).map(id=>`<button class="item" data-jgo="${id}"><span class="sw"></span><span class="m"><b>${esc(visitName(id))}</b><small>${esc(day(V[id].t))}</small></span><span class="a">Add</span></button>`).join('')}`:'');
  const box=$('vJournal');if(box.lh===html)return;box.lh=html;box.innerHTML=html;
  box.querySelectorAll('img[data-th]').forEach(i=>PH.get(i.dataset.th).then(s=>{if(s)i.src=s}).catch(()=>{}));
}
function vShow(x){
  if(x)VT=x;
  $('vTab').querySelectorAll('[data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v===VT));
  $('vPlaces').hidden=VT!=='pl';$('vJournal').hidden=VT!=='jr';
  if(VT==='jr')drawJournal();
}
$('vTab').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b)vShow(b.dataset.v)});
$('vJournal').addEventListener('click',e=>{const b=e.target.closest('[data-jgo]');if(b)goVisit(b.dataset.jgo)});
// after a visit changes, redraw whichever list is on screen
function exRefresh(){if($('exV').classList.contains('on')){if(XT==='near')drawNr();if(XT==='wish')drawWish()}if($('listV').classList.contains('on')&&VT==='jr')drawJournal()}
vShow();

stDraw();

load();
// ----- 16. tutorials: guided walkthroughs that highlight the real buttons, one for every feature (all offline) -----
const TUK='explored-ka-tutorials';let TUD=[];try{TUD=JSON.parse(localStorage.getItem(TUK))||[]}catch(e){}
const tuSave=()=>{try{localStorage.setItem(TUK,JSON.stringify(TUD))}catch(e){svFail()}lvSoon();try{tuDot()}catch(e){}};
// the red dot at a tutorial's entry points is for the four starter tutorials only; inside the list, only the next one to try is marked
const TUCORE=['welcome','around','map','mark'];const tuLeft=()=>TUCORE.filter(id=>!TUD.includes(id)).length;const tuNext=()=>(typeof TU!=='undefined'?TU:[]).find(t=>!TUD.includes(t.id)&&(isPro()||!PRO_TUTS.includes(t.id)));
function tuDot(){const b=$('tuOpenS');if(b)b.innerHTML='Tutorials: learn each feature step by step'+(tuLeft()?'<i class="rdt" aria-label="Tutorials not finished"></i>':'')}
let TUR=null,TUIGN=0;const tuWait=ms=>new Promise(r=>setTimeout(r,ms));
function tuReset(keep){TUIGN=Date.now();try{if(keep!=='kx'&&!$('kx').hidden)kxClose()}catch(e){}try{if(!$('pp').hidden)ppClose()}catch(e){}try{if(!$('gm').hidden)gmClose()}catch(e){}try{if(!$('gd').hidden)gdClose()}catch(e){}try{if(!$('rw').hidden)rewClose()}catch(e){}try{if(!$('pf').hidden)pfClose()}catch(e){}try{if(!$('gs').hidden)gsClose()}catch(e){}try{if(M3&&M3.on)m3Close()}catch(e){}try{if(!$('skyM').hidden)skyMenu(false)}catch(e){}try{if($('ov').classList.contains('open'))closeS()}catch(e){}$('lyr').classList.remove('open')}
const tuNv=id=>()=>{tuReset();if(id==='game'){exShow('game');tab('exV');return}const b=document.querySelector('nav [data-tab="'+id+'"]');if(b)b.click();else tab(id)};
const tuKx=t=>()=>{tuReset('kx');if($('kx').hidden)kxOpen(t);else kxTab(t)};
const tuLy=on=>()=>{$('lyr').classList.toggle('open',on)};
const tuClk=(sel,txt)=>()=>{const b=[...document.querySelectorAll(sel)].find(x=>!txt||x.textContent.trim().startsWith(txt));if(b)b.click()};
const tuSeq=(...f)=>async()=>{for(const x of f){await x();await tuWait(250)}};
const TU=[
{id:'welcome',g:'Start here',t:'Welcome tour',d:'The whole app in one minute',s:[
 [tuNv('homeV'),null,'Welcome to Explored Karnataka','This app colours in every district, taluk, village and ward of Karnataka that you visit. Your data stays on your phone and the app works with no internet.'],
 [tuNv('homeV'),'.hhero','Your progress','The ring shows how much of Karnataka, Tamil Nadu and Kerala you have explored. It grows every time you mark a place as visited.'],
 [null,'nav','The bottom bar','Home, Explore, Map (the round button in the middle), Visited and Rewards. Swipe left or right to move between tabs. Tap the tab you are on to scroll back to the top.'],
 [tuNv('mapV'),'#lyrBtn','The map starts empty','Open Layers to choose what to see: districts, taluks, villages, rivers, history and more.'],
 [tuNv('homeV'),'.hmin, .htiles, [data-h="all"]','Every tool is on Home','Trip planner, wallet, trail kit, offline check and more. On the Minimal layout, tap All features to see them. Each tool has a ? button that shows how it works.'],
 [()=>{tuReset();pfOpen()},'#pfQuick','Settings','Tap your picture at the top left, then Settings. Themes, light or dark, layout, backups and this user guide live there.'],
 [tuNv('homeV'),null,'You are ready','Find every tutorial again under Home, All features, or in Settings under Help and about. Take a backup now and then.']]},
{id:'around',g:'Start here',t:'Getting around',d:'Back, swipe and Home',s:[
 [tuNv('homeV'),'nav','Six tabs','Tap a tab to switch. Home is always the first one, so you are never lost.'],
 [null,null,'Swipe between tabs','Swipe left or right on Home, Explore, Visited or Rewards to go to the next or previous tab. Swiping is off on the map so it does not fight with panning.'],
 [null,null,'The Back button','Your phone\'s Back button or swipe-back goes back one screen at a time: it closes a sheet, a tool or the passport first, then goes back through the tabs you visited.'],
 [tuNv('homeV'),'#hdAv','Profile and Settings','Your picture opens your profile, and Settings is inside it. Screens like Settings, Explorer tools and the Passport have a back arrow at the top left.'],
 [()=>{tuReset();pfOpen()},'#pfLang','English or Kannada','Switch place names between English and Kannada here, or in Settings.']]},
{id:'map',g:'The map',t:'The map and layers',d:'Search, layers, zoom',s:[
 [tuNv('mapV'),'#q','Search','Type a town, village or place. Tap a result to zoom there and open its details.'],
 [tuSeq(tuNv('mapV'),tuLy(false)),'#lyrBtn','Layers','This opens the layers panel.'],
 [tuSeq(tuNv('mapV'),tuLy(true)),'#filt','Quick views','None, Districts, Taluks, Villages, Places, Progress and Fog. Progress shades each district by how much you have explored.'],
 [tuLy(true),'#moreV','More views','Hoblis, wards, history eras, terrain, the river explorer, forests and mountains are in here.'],
 [tuSeq(tuNv('mapV'),tuLy(false)),'#map','Zoom','Pinch with two fingers or double-tap. Villages appear when you zoom in. On a computer, use + and -.'],
 [null,'#locBtn','Show my location','Centres the map on you, using GPS. GPS works without internet.']]},
{id:'mark',g:'The map',t:'Mark places as visited',d:'Four ways to colour the map',s:[
 [tuNv('mapV'),null,'Tap a place','Tap any village or ward on the map to open its details, then tap Mark as visited. Double-tap marks it straight away (you can turn that off in Settings).'],
 [tuNv('mapV'),'#tapBtn','I was here','Tap this pin, then tap the map where you were. Every area under that spot is marked.'],
 [tuNv('mapV'),'#gpsBtn','GPS trip','Live tracking marks places as you travel. You can also import a GPS track file here.'],
 [tuNv('listV'),'#vTab','Journal','Each visit keeps a date, notes and up to 8 photos in the Journal.'],
 [null,null,'Removing a place','Open a place and tap Remove from visited. The app asks you to confirm first, and warns you if its notes and photos will be deleted.']]},
{id:'fog',g:'The map',t:'Fog of war',d:'Lift the fog as you travel',s:[
 [tuSeq(tuNv('mapV'),tuLy(true),tuClk('#filt button','Fog'),tuLy(false)),'#fogHud','Fog of war','Karnataka sits under fog. Every place you visit lifts it in a soft circle. This counter shows how much you have cleared.'],
 [tuNv('setV'),'#stFog','Fog darkness','Choose how thick the fog is: Light, Medium or Dark.'],
 [tuNv('setV'),'#stFogR','How far fog clears','Choose how big each cleared circle is: A little, Normal or A lot.']]},
{id:'explore',g:'Explore and play',t:'Explore: what to visit',d:'Ranked places and nearby gems',s:[
 [tuNv('exV'),'#exTab','Four tabs','For you, Near me, Collections and My list.'],
 [tuSeq(tuNv('exV'),tuClk('#exTab button','For you')),'#exMonth','Pick a month','Places are ranked by season, distance and how much new ground they add. Choose the month and where you start from.'],
 [null,'#exPlan','Plan a weekend trip','Builds a ready suggestion from the best places for your month.'],
 [null,'#exList','Ranked for you','Tap a place for details. Tap the star to add it to My list.'],
 [tuClk('#exTab button','Near me'),'#nrRange','Near me','See unvisited places, untouched taluks and unexplored villages within 25 to 200 km.']]},
{id:'collections',g:'Explore and play',t:'Collections and My list',d:'Themed lists and your own',s:[
 [tuSeq(tuNv('exV'),tuClk('#exTab button','Collections')),'#colMode','By theme or by district','Sixteen illustrated themes (temples, waterfalls, forts and more), or every district with its own profile.'],
 [null,'#colQ','Search all places','Find any place across all collections.'],
 [null,'#colGrid','Open a collection','Tap Select to pick several places and mark them visited or add them to another list. Remove asks you first.'],
 [tuClk('#exTab button','My list'),'#wlList','My list','Your bucket list. Tap the star on any place to add it, and tap it again to remove it (the app asks first).']]},
{id:'game',g:'Explore and play',t:'Map puzzle',d:'Jigsaw, quizzes and challenges',s:[
 [tuNv('game'),'#gmDay','Daily and weekly challenges','The same puzzle for everyone each day, with a streak. The weekly challenge gives everyone the same ten places.'],
 [null,'#gmMode','Choose a game','Jigsaw, Name it, Find it, Where is it? and Rivers.'],
 [null,'#gmLv','Choose the size','Pieces can be districts, taluks, hoblis or villages. Higher levels turn and flip the pieces.'],
 [null,'#gmGo','Start','Drag a piece to where it belongs. Twist with a second finger to turn it. Your best times are saved.']]},
{id:'visited',g:'Explore and play',t:'Visited and Journal',d:'Everything you have explored',s:[
 [tuNv('listV'),'.stats','Your totals','Area, districts, taluks, wards and villages you have explored.'],
 [null,'#dlist','By district','Tap a district to zoom to it on the map.'],
 [null,'#nearMe','Nearby unexplored villages','Finds villages around you that you have not marked.'],
 [tuClk('#vTab button','Journal'),'#vJournal','Journal','Add a visit date, notes and photos to any place.']]},
{id:'passport',g:'Explore and play',t:'Passport',d:'Ink stamps for every district',s:[
 [tuNv('listV'),'#ppOpen','My passport','Tap here to open your passport book.'],
 [tuSeq(tuNv('listV'),()=>$('ppOpen').click()),'#ppMode','Districts, Taluks and Food','Districts has one stamp per district. Taluks has a slot for each taluk. Food has a stamp for every dish you have tried.'],
 [null,'#ppBook','Flip the pages','Swipe, tap the page edges or use the arrows. Each stamp shows your first-visit date and how many places you have there.'],
 [null,'#ppShare','Share a page','Saves or shares the current page as a picture.']]},
{id:'badges',g:'Explore and play',t:'Badges',d:'Achievements and sharing',s:[
 [tuNv('badgeV'),'#bgrid','Badges','58 achievements for districts, taluks, rivers, peaks, history, food and puzzles. Each new badge gets a celebration.'],
 [null,'#badgeV [data-share]','Share my map','Makes a progress card in post or story size, in your theme colours.'],
 [null,'#goCol','Collections','Finishing a collection of famous places earns badges too.']]},
{id:'points',g:'Explore and play',t:'Points and levels',d:'Earn points, rank up, unlock themes',s:[
 [tuNv('homeV'),'.hlv, #hdAv','Your level','Everything you do earns points: places visited, notes and photos, badges, dishes, puzzles and tutorials. Points add up to a level and a rank. Tap this card to see more.'],
 [tuSeq(tuNv('homeV'),()=>ptsSheet()),'#ptsBar','Progress to the next level','The bar shows how close you are to the next rank, and which theme it unlocks.'],
 [null,'#ptsBrk','Where points come from','Villages 10, wards 15, badges 100, dishes 5, and more. Removing a place removes its points, and a backup restores them.'],
 [null,'#ptsLad','All the levels','Twelve ranks from Newcomer to Legend. Levels 2 to 8 each unlock a theme.'],
 [tuNv('setV'),'#thGrid','Locked themes','Themes you have not unlocked yet are dimmed and say which level they need. The theme you are using always stays.']]},
{id:'rewards',g:'Explore and play',t:'Rewards',d:'Unlock themes, stamps, frames and fog',s:[
 [tuNv('homeV'),'.hlv, #hdAv','Rewards come with levels','Each level you reach unlocks something new. The card tells you what the next level unlocks.'],
 [()=>{tuReset();rewOpen('theme')},'#rwSum','Your progress','Your level and points, and the next reward with how many points you still need.'],
 [()=>{tuReset();rewOpen('road')},'#rwTabs','Lots to unlock','Roadmap shows every level. The other tabs hold Themes, share Cards and Frames, Stamps, Fog, picture Rings, profile Titles, Confetti and map Weather.'],
 [null,'#rwB','Locked and unlocked','Each reward shows its level and the points it needs. Tap an unlocked one to use it. New ones have a red dot until you claim them. Locked ones show a bar with the points to go.']]},
{id:'taste',g:'Explore and play',t:'Taste of the South',d:'110 dishes, one stamp per district',s:[
 [tuNv('foodV'),'#foodV .fdh','Taste of the South','Every district has its signature sweets, snacks, dishes and drinks.'],
 [null,'#foodV .pad','Tick what you have tried','Finish a district to earn a Taste stamp. Stamps also appear in the passport, and six food badges are waiting.']]},
{id:'plan',g:'Trip tools',t:'Trip planner',d:'Stops, days and distances',s:[
 [tuKx('tp'),'#tpName','Name and start','Give the trip a name and choose where you start from. Pick the month, how long you drive each day and the roads.'],
 [null,'#tpQ','Add stops','Search for places (up to 20), or use Unexplored near the start and Along my route.'],
 [null,'#tpOrd, #tpWay','Order for the shortest route','With 3 or more stops, this reorders them into the shortest route. The plan splits into days with distance and driving time, and flags stops in the wrong season.'],
 [null,'#tpShare, #tpNear','Share, pack or print','Once you have stops, Share plan, Packing list, Printable route map and Offline check appear under the days.']]},
{id:'wallet',g:'Trip tools',t:'Trip wallet',d:'Emergency card and bookings',s:[
 [tuKx('wl'),'#wlN','Emergency card','Add your name, blood group, allergies, medicines and two contacts with call buttons. It is added to your rescue message.'],
 [null,'#wlAdd','Bookings and permits','Add a booking, ticket, stay, permit, ID or insurance with a date, phone number, notes and a photo.'],
 [null,'#wlList, #wlAdd','Works with no signal','Everything here is saved on your phone. Keep backups private and use your phone\'s screen lock.']]},
{id:'pack',g:'Trip tools',t:'Packing list',d:'Tick off what you pack',s:[
 [tuKx('pk'),'#pkNew','Choose a trip type','Monsoon trek, dry-season trek, beach weekend, temple tour, wildlife safari or hill-station stay.'],
 [null,'#pkAdd','Add your own items','The trip-length stepper changes the clothing counts. Your ticks are saved for each trip type.'],
 [null,'#pkShare','Share or reset','Share the list as text, or untick everything.']]},
{id:'print',g:'Trip tools',t:'Printable route map',d:'An A4 map for no signal',s:[
 [()=>{PMODE='route';tuKx('pm')()},'#pmc, #pmPlan, #kxB','Choose the look','The route map needs a trip. Add stops in the trip planner, then come back here to zoom to your route or show all of Karnataka, in full colour or light ink, with your emergency card if you like.'],
 [null,'#kxB .kxchips, #pmPlan','Pick a look','Modern is a clean A4 map. Treasure map is an old parchment map with a red X. Anime tourist is a bright illustrated map with pastel districts and balloon pins.'],
 [null,'#pmPrintB, #pmPlan','Print or save as PDF','Opens the print window.'],
 [null,'#pmImgB, #pmPlan','Save as picture','Makes a PNG that works with no signal.'],
 [null,'#psSeg','My poster','Switch here for a poster of where you have been: visited areas coloured in, your own photos beside the map, in three looks.'],
 [null,'#psSeg','Travel book','A printable book: a cover, your map, then pages for each district with your photos and notes, for one year or all time.']]},
{id:'here',g:'On the trail',t:'Where am I and rescue text',d:'Your place in words',s:[
 [tuKx('he'),'.kxhero, #kxB','Your place in words','Shows the nearest village, taluk and district with your coordinates and GPS quality. It works with no internet.'],
 [null,'#khManQ','Weak GPS?','Search the nearest town or village you can read on a sign. The app uses it as your position for up to 12 hours.'],
 [null,'#khMsg','Rescue message','Contains your place, coordinates, time, a map link and battery. Send it with Text it, Share or Copy. Nothing is sent unless you press a button.'],
 [null,'#khSms','Text it','Opens your messaging app. Text messages often get through when data does not.'],
 [null,'#khSos','SOS and check-in','Save up to three emergency contacts, then send an SOS or a “reached safely” text with your location. The red SOS button at the top opens this from anywhere.']]},
{id:'trail',g:'On the trail',t:'Trail kit and recording',d:'Turn-back time and a way home',s:[
 [tuKx('tr'),'#trDown, #trTb','Turn-back time','Worked out from sunset, how long the walk down takes and a 30 minute margin. Also set a phone alarm.'],
 [null,'#trRec','Record your trail','Saves a point about every 15 metres. Keep the app open and lower the brightness.'],
 [null,'#trBack','Take me back','An arrow points back along your own path. Every trail is saved in Saved trails, where you can share it as a GPX file.'],
 [null,'#trCkClr','Before-you-go checklist','Tick things off before you leave. Offline tips for being lost, rescue signals and finding direction are below.']]},
{id:'offline',g:'On the trail',t:'Work with no internet',d:'Save everything for no signal',s:[
 [tuKx('of'),'#kxB','Ready for no signal?','Each row shows a tick when that feature works with no internet. Most of it saves itself after your first visit.'],
 [null,'#ofGo','Save what is missing','Saves the districts your trip needs. Use wifi.'],
 [null,'#ofAll','Save all villages','Saves every village boundary in Karnataka (about 41 MB, use wifi). It shows progress and you can stop and carry on later.']]},
{id:'compass',g:'On the trail',t:'Compass and hills',d:'Point at places and peaks',s:[
 [tuKx('co'),'#kxRose, #kxB','Compass','An arrow points at the nearest place you have not been to, using your phone\'s compass. Hold the phone flat.'],
 [tuKx('hi'),'#kxB','Hills','Every named hill and trek, with its elevation. Search the list, sort by nearest, highest or A to Z, and tap one for details. Start the compass to see direction, distance and how each compares with your own elevation.']]},
{id:'type',g:'More',t:'Explorer type and Match',d:'Your type, and compare with a friend',s:[
 [tuKx('ty'),'#kxB','Explorer type','The app reads which kinds of places you have explored and gives you a type, with a card you can share. It needs at least 3 places.'],
 [tuKx('ma'),'#kxNick','Match with a friend','Make a Share link holding only a tick list of your places and your first name. Open a friend\'s link to compare maps. Nothing is uploaded.']]},
{id:'speak',g:'More',t:'Dialects',d:'Hear how regions speak',s:[
 [tuKx('di'),'#kxB','Speak','Phrases for four regions in Kannada script and Latin spelling. Tap the speaker to hear them (needs a Kannada voice in your phone\'s text-to-speech settings).']]},
{id:'profile',g:'More',t:'Your profile',d:'Name, picture and your numbers',s:[
 [tuNv('homeV'),'#hdAv','Your picture','Tap your picture at the top left, on any screen, to open your profile.'],
 [()=>{tuReset();pfOpen()},'#pfHead','Who you are','Your name, level and the month you started exploring.'],
 [null,'#pfStats','Your numbers','Points, villages, taluks, districts, badges and dishes at a glance.'],
 [null,'#pfQuick','Settings and language','Settings now open from here, and so does the English or Kannada switch for place names.'],
 [null,'#pfEdit','Make it yours','Type your name and home town, pick a colour or choose a photo. It stays on your phone and appears on the cards you share.']]},
{id:'backup',g:'More',t:'Backup and restore',d:'Keep your data safe',s:[
 [tuSeq(tuNv('setV')),'#bkStat','Your data lives on this phone','Clearing browser data or switching phones would lose it, so take a backup now and then.'],
 [null,'#bkFile','Download backup file','Saves a file to Downloads with your visits, photos, trips, wallet and settings.'],
 [null,'#bkDrive','Send to Google Drive','Opens your phone\'s share list. Choose Drive. No account setup or key needed.'],
 [null,'#bkIn','Restore','Pick a backup file, from Drive or Downloads. A restore merges, so nothing you have is overwritten.'],
 [null,'#stBkAuto','Automatic backup','Saves a file to Downloads by itself after every 10, 25 or 50 new places.']]},
{id:'themes',g:'More',t:'Themes and settings',d:'Make it yours',s:[
 [tuNv('setV'),'#thGrid','Ten themes','Each has an illustrated scene and recolours the whole app. Seven of them unlock as you level up. Anime also brings an anime map style. See all rewards from the level card on Home.'],
 [null,'#stMode','Light or dark','Auto follows your phone. Every theme has both.'],
 [null,'#stLay','Layout','Minimal is a short Home with the rest under All features. Full shows big tiles and pictures.'],
 [null,'#stStart','Start screen','Open on Home or on the Map.'],
 [null,'#stProof','Visit options','Double-tap marking and requiring a photo are in this group.']]},
{id:'search',g:'Start here',t:'Search everything',d:'Places, hills, tools, rewards',s:[
 [tuNv('homeV'),'#hdSearch','One search for the whole app','The magnifier at the top right searches places, hills, tourist places, rivers, rewards, tutorials and every tool. On a computer you can press / instead.'],
 [()=>{tuReset();gsOpen()},'#gsQ','Type a name','Try Mysore, Kaveri, Hampi or sunset. Older spellings work: Bangalore finds Bengaluru. Results are grouped under headings.'],
 [()=>{tuReset();gsOpen();$('gsQ').value='hampi';gsRun('hampi')},'#gsB','Tap a result','A place opens on the map, a hill opens its page, a tool or reward opens that screen and a tutorial starts. Your last searches stay as chips.'],
 [tuNv('mapV'),'#q','The map has its own box','This one searches places only: districts, taluks, wards, villages and gram panchayats. Use the magnifier when you are not sure what you are looking for.']]},
{id:'terrain',g:'Explore and play',t:'3D terrain',d:'Karnataka as a 3D model',s:[
 [tuNv('mapV'),'#sunBtn','Sun, moon and 3D','This map button opens a small menu with Sun and moon, and 3D terrain.'],
 [()=>{tuReset();tab('mapV');$('m3Btn').click()},'#m3c','Karnataka in 3D','The Western Ghats rise from the coast and the plateau spreads east. Rivers are drawn on the land and the big ones are named. Taluks you have visited are coloured in.'],
 [()=>m3More(true),'#m3Ex','How steep','Flat, Relief and Dramatic change how tall the hills look.'],
 [()=>m3More(true),'#m3S','Move the sun','Slide through the day and the shadows move across the hills, from dawn to night. Live brings you back to now.'],
 [()=>m3More(true),'#m3Cmp','Follow the compass','On a phone the map turns as you turn, so what is ahead of you is at the top. Twist with two fingers to turn it by hand instead.'],
 [()=>m3More(true),'#m3Tilt','Look around','Drag to move, pinch to zoom, twist with two fingers to turn, slide two fingers up or down to tilt, and double-tap to zoom in on a spot. Tap any spot to read its height. Tilt lets you look around by tilting your phone, or by moving your pointer on a computer.']]},
{id:'sky',g:'Explore and play',t:'Sun, moon and weather',d:'The map follows the day',s:[
 [tuNv('mapV'),'#sunBtn','The map follows the sun','The map changes with the real time: warm in the morning, amber at golden hour, dark at night. The sun button turns into a moon after sunset.'],
 [()=>{tuReset();tab('mapV');setTimeout(()=>skyMenu(true),60)},'#skyM','Sun and moon','Open Sun and moon for sunrise, sunset, golden hour, daylight, the moon phase and a time to be off the trail.'],
 [()=>{tuReset();tab('mapV');$('skyS').click()},'.sunr','The day in times','First light, sunrise, golden hour, noon, sunset and daylight for the middle of your map. Below the moon, a slider shows the map at any other hour, and Live brings you back. It all works with no signal.'],
 [()=>{tuReset();rewOpen('sky')},'#rwB','Weather is a reward','Mist, haze and rain over the map unlock as you level up. They set a mood, they are not a forecast.'],
 [tuNv('setV'),'#stSun','Switch it off','Map follows the time of day can be turned off in Settings, under Map and sky.']]},
{id:'claim',g:'Explore and play',t:'Claiming rewards',d:'Red dots and Claim all',s:[
 [tuNv('homeV'),'.hlv, #hdAv','Red dots','A red dot on Rewards, your level card or a row on Home means something is waiting: new rewards, a starter tutorial or an unplayed challenge.'],
 [()=>{tuReset();rewOpen('road')},'#rwTabs','Find the new ones','Each tab with a new reward has a dot. Open it to see what you unlocked.'],
 [null,'#rwB','Tap to claim','New rewards say Tap to claim. Tapping one claims it and starts using it.'],
 [null,'#rwSum','Claim all','When several are waiting, a Claim all button appears at the top and claims them in one tap, with confetti.']]}

];
const TUHELP={tp:'plan',wl:'wallet',pk:'pack',pm:'print',he:'here',tr:'trail',of:'offline',co:'compass',hi:'compass',ty:'type',ma:'type',di:'speak'};
function tuList(){const gs=[],nx=tuNext();TU.forEach(t=>{let g=gs.find(x=>x[0]===t.g);if(!g)gs.push(g=[t.g,[]]);g[1].push(t)});
  openS(`<h3>Tutorials</h3><p class="muted">Short guided walkthroughs that point at the real buttons. They work with no internet. ${TUD.length} of ${TU.length} done.</p>`+gs.map(([g,ts])=>`<h4 class="tuh4">${esc(g)}</h4>`+ts.map(t=>`<button class="tur" data-tu="${t.id}"><span class="tuk2" aria-hidden="true">${ill(t.id,40)}${TUD.includes(t.id)?'<i class="tudn">✓</i>':''}</span><span><b>${esc(t.t)}${nx&&nx.id===t.id?'<i class="rdt" aria-hidden="true"></i>':''}</b><small>${esc(t.d)} · ${t.s.length} steps${nx&&nx.id===t.id?' · Up next':''}</small></span></button>`).join('')).join(''))}
function tuStart(id){let t=TU.find(x=>x.id===id);if(!t)return;if(PRO_TUTS.includes(id)&&needPro(id==='wallet'&&toolFree('wl'),t.t))return;
  if(id==='compass'&&!isPro())t={...t,s:t.s.slice(0,1)};try{if($('ov').classList.contains('open'))closeS()}catch(e){}TUR={t,i:0};$('tu').hidden=false;tuShow()}
async function tuShow(){const R=TUR;if(!R)return;const{t,i}=R,s=t.s[i],n=t.s.length,ring=$('tuRing'),card=$('tuCard');
  if(s[0]){TUIGN=Date.now();try{await s[0]()}catch(e){}TUIGN=Date.now()}
  let el=null;if(s[1]){for(let k=0;k<18&&TUR===R;k++){for(const sel of s[1].split(/,\s*(?=[#.\[a-z])/)){let c=document.querySelector(sel);if(c){let dd=c.closest('details:not([open])');while(dd){dd.open=true;dd=dd.parentElement&&dd.parentElement.closest('details:not([open])')}}if(c&&c.type==='file')c=c.parentElement;if(c&&(c.offsetParent!==null||getComputedStyle(c).position==='fixed')&&c.getBoundingClientRect().width>0){el=c;break}}if(el)break;await tuWait(100)}}
  if(TUR!==R)return;
  $('tuI').innerHTML=ill(t.id,54);$('tuT').textContent=t.t;$('tuH').textContent=s[2];$('tuB').textContent=s[3];$('tuN').textContent=(i+1)+' of '+n;$('tuPrev').hidden=!i;$('tuNext').textContent=i===n-1?'Done':'Next';
  $('tu').classList.toggle('nt',!el);$('tu').dataset.exp=s[1]?1:0;
  if(el){const vh=innerHeight,tall=el.getBoundingClientRect().height>vh*.42;try{el.scrollIntoView({block:tall?'start':'center',behavior:'instant'})}catch(e){}await tuWait(120);const r=el.getBoundingClientRect(),p=6;let top=r.top,hh=r.height;if(tall){hh=vh*.36;top=Math.max(top,72)}
    ring.style.cssText=`left:${Math.max(4,r.left-p)}px;top:${top-p}px;width:${Math.min(r.width+p*2,innerWidth-8)}px;height:${hh+p*2}px`;
    card.classList.toggle('tup',top+hh/2>vh*.55)}
  else{ring.style.cssText='left:50%;top:50%;width:0;height:0';card.classList.remove('tup')}
  $('tuNext').focus({preventScroll:true})}
function tuHide(){TUR=null;$('tu').hidden=true}
function tuEnd(done){const R=TUR;if(!R)return;if(done&&!TUD.includes(R.t.id)){TUD.push(R.t.id);tuSave()}tuHide();tuReset();document.querySelector('nav [data-tab="homeV"]').click()}
$('tuNext').onclick=()=>{if(!TUR)return;if(TUR.i<TUR.t.s.length-1){TUR.i++;tuShow()}else tuEnd(true)};
$('tuPrev').onclick=()=>{if(TUR&&TUR.i>0){TUR.i--;tuShow()}};
$('tuSkip').onclick=()=>tuEnd(false);
$('tu').addEventListener('click',e=>{if(e.target===$('tu'))$('tuNext').click()});
addEventListener('keydown',e=>{if(!TUR)return;if(e.key==='ArrowRight'||e.key==='Enter'){e.preventDefault();$('tuNext').click()}else if(e.key==='ArrowLeft'){$('tuPrev').click()}else if(e.key==='Escape')tuEnd(false)});
addEventListener('popstate',()=>{if(TUR&&Date.now()-TUIGN>900)tuHide()},true);   // the phone's Back button ends a tutorial first
document.addEventListener('click',e=>{const b=e.target.closest('[data-tu]');if(b){e.preventDefault();tuStart(b.dataset.tu)}});
$('kxHelp').onclick=()=>{const id=TUHELP[KXS.tab];if(id)tuStart(id)};
$('tuOpenS').onclick=tuList;
// first visit: offer the welcome tour once
setTimeout(()=>{try{if(!localStorage.getItem('explored-ka-tu-seen')&&!Object.keys(V).length&&!TUR&&!$('ov').classList.contains('open')){localStorage.setItem('explored-ka-tu-seen','1');beenOpen(true)}}catch(e){}},3500);
// ----- 17. points, levels, ranks and unlocks (worked out from what you have done, so a backup or restore never loses them) -----
var LVL=[[0,'Newcomer'],[100,'Wanderer'],[300,'Trailfinder'],[700,'Pathfinder'],[1300,'Ranger'],[2200,'Voyager'],[3500,'Trailblazer'],[5500,'Pioneer'],[8000,'Explorer'],[11500,'Cartographer'],[16000,'Karnataka scholar'],[22000,'Legend']];
var LVU={2:'water',3:'hills',4:'wildlife',5:'coast',6:'coffee',7:'heritage',8:'temple'};   // level -> theme it unlocks
var LVK='explored-ka-lvl';
function thLvl(id){return +(Object.keys(LVU).find(k=>LVU[k]===id)||1)}
function thName(id){return (KT.T.find(t=>t.id===id)||{n:id}).n}
var PCM=null,PCT=0;function ptsCalc(fresh){if(!fresh&&PCM&&Date.now()-PCT<600)return PCM;PCM=ptsCalc0();PCT=Date.now();try{rwDot(PCM.lv)}catch(e){}return PCM}
// rewards you have unlocked but not looked at yet: a dot on the Rewards tab and a New chip in the list
var RWSK='explored-ka-rwseen';function rwSeen(lv){if(!RWSK)return lv;let s=null;try{s=localStorage.getItem(RWSK)}catch(e){}if(s===null||isNaN(+s)){try{localStorage.setItem(RWSK,String(lv))}catch(e){}return lv}return +s}
// A reward you unlock stays "new" (red dot, New chip, a Claim button) until you claim it: tap it, or use Claim all.
var RCK='explored-ka-rwclaim',RCS=null;
function rwCl(){if(RCS)return RCS;let a=null;try{a=JSON.parse(localStorage.getItem(RCK))}catch(e){}
  if(!Array.isArray(a)){const s=rwSeen(ptsCalc().lv);a=rewList().filter(r=>r.lv<=s).map(r=>r.k+':'+r.id);try{localStorage.setItem(RCK,JSON.stringify(a))}catch(e){}}   // anything you had already looked at counts as claimed
  return RCS=new Set(a)}
function rwUncl(lv){const L=lv==null?ptsCalc().lv:lv,c=rwCl();return rewList().filter(r=>r.lv>1&&r.lv<=L&&!c.has(r.k+':'+r.id))}
function rwClaim(keys){const s=rwCl();let ch=false;for(const k of keys)if(!s.has(k)){s.add(k);ch=true}if(ch)try{localStorage.setItem(RCK,JSON.stringify([...s]))}catch(e){}return ch}
function rwDot(lv){const n=rwUncl(lv).length>0;document.querySelectorAll('nav [data-tab=badgeV],.bklk [data-gl=rw],.hlv').forEach(b=>b.classList.toggle('nw',n))}
function ptsCalc0(){
  let s;try{s=stats()}catch(e){s={vv:[],vw:[],vk:[],vt:new Set(),dists:new Set()}}
  let notes=0,photos=0;for(const k in V){const e=V[k];if(e&&e.note)notes++;if(e&&(e.ph||(e.g&&e.g.length)))photos++}
  let fd={ate:0,full:0};try{fd=fdStats()}catch(e){}
  let ba=0;try{ba=earned().size}catch(e){}
  let tu=0;try{tu=(JSON.parse(localStorage.getItem('explored-ka-tutorials'))||[]).length}catch(e){}
  const gd=(GM&&GM.done)||0,gt=(GM&&GM.top)||0,wards=s.vw.length+s.vk.length;
  const rows=[
    ['Villages visited',s.vv.length,s.vv.length*10,'10 each'],
    ['Wards visited',wards,wards*15,'15 each'],
    ['Taluks marked whole',s.vt.size,s.vt.size*60,'60 each'],
    ['Districts reached',s.dists.size,s.dists.size*40,'40 each'],
    ['Visits with a note',notes,notes*3,'3 each'],
    ['Visits with a photo',photos,photos*5,'5 each'],
    ['Badges earned',ba,ba*100,'100 each'],
    ['Dishes tried',fd.ate,fd.ate*5+fd.full*50,'5 each, 50 for a finished district'],
    ['Puzzles solved',gd,gd*5+gt*10,'5 each, 10 for each day of your best streak'],
    ['Tutorials finished',tu,tu*20,'20 each']];
  const total=rows.reduce((a,r)=>a+r[2],0);let lv=1;for(let i=0;i<LVL.length;i++)if(total>=LVL[i][0])lv=i+1;
  const nxt=LVL[lv]||null,base=LVL[lv-1][0];
  return{rows,total,lv,rank:LVL[lv-1][1],base,next:nxt?nxt[0]:null,nextRank:nxt?nxt[1]:'',pct:nxt?Math.min(100,(total-base)/(nxt[0]-base)*100):100}}
function lvStrip(){try{rewFog()}catch(e){}const P=ptsCalc();
  return`<button class="hlv${P.lv>=12?' hlvg':''}${rwUncl(P.lv).length?' nw':''}" data-h="points" aria-label="Level ${P.lv}, ${esc(P.rank)}, ${P.total} points. Open points and levels"><div class="hlvr">${emblem(P.lv,40)}<div class="hlvm"><div class="hlvh"><b>Level ${P.lv} · ${esc(P.rank)}</b><span>${P.total.toLocaleString()} pts</span></div><div class="pb"><i style="width:${P.pct.toFixed(1)}%"></i></div><small>${P.next!=null?(P.next-P.total).toLocaleString()+' pts to '+esc(P.nextRank)+' · unlocks '+esc(rewAtTxt(P.lv+1)):'Top level reached'}</small></div></div></button>`}
function ptsSheet(){const P=ptsCalc(true);
  openS(`<h3>Points and levels</h3>
  <div class="ptsh">${emblem(P.lv,68)}<div><div class="ptsl">Level ${P.lv}</div><b>${esc(P.rank)}</b><span>${P.total.toLocaleString()} points</span></div></div>
  <div class="pb" id="ptsBar"><i style="width:${P.pct.toFixed(1)}%"></i></div>
  <p class="muted">${P.next!=null?(P.next-P.total).toLocaleString()+' more points to level '+(P.lv+1)+', '+esc(P.nextRank)+'. It unlocks '+esc(rewAtTxt(P.lv+1))+'.':'You have reached the top level. Well done.'}</p>
  <div class="tools"><button class="btn vi" id="ptsRw">See all rewards</button></div>
  <h4 class="tuh4">Where your points come from</h4><div id="ptsBrk">${P.rows.map(r=>`<div class="ptsr"><span><b>${r[0]}</b><small>${r[1]} · ${r[3]}</small></span><em>${r[2].toLocaleString()}</em></div>`).join('')}</div>
  <h4 class="tuh4">Levels</h4><div id="ptsLad">${LVL.map((l,i)=>`<div class="ptsr ${i+1<=P.lv?'ok':''}">${emblem(i+1,34)}<span><b>${i+1}. ${esc(l[1])}</b><small>${l[0].toLocaleString()} points${i?' · unlocks '+esc(rewAtTxt(i+1)):''}</small></span><em>${i+1<=P.lv?'✓':''}</em></div>`).join('')}</div>
  <p class="muted">Points are worked out from what is on your phone, so removing a place also removes its points, and a backup restores them. Your current theme always stays, even if it is not unlocked yet.</p>`);
  $('ptsRw').onclick=()=>{closeS();setTimeout(()=>rewOpen(),120)}}
// level-up celebration (a full-screen card, like a badge)
function lvParty(to){const el=document.createElement('div');el.className='bpop';el.setAttribute('role','dialog');el.setAttribute('aria-label','Level up: level '+to);
  const cf=Array.from({length:44},(_,k)=>'<i class="cf" style="left:'+(k*2.3+Math.random()*2).toFixed(1)+'%;background:'+cfCol(k)+';animation-delay:'+(Math.random()*.8).toFixed(2)+'s"></i>').join('');
  const sp=Array.from({length:8},(_,k)=>'<i class="sp" style="--a:'+(k*45)+'deg;animation-delay:'+(.7+k*.09).toFixed(2)+'s">✦</i>').join('');
  el.innerHTML='<div class="rays"></div>'+cf+'<div class="bc"><div class="med">'+emblem(to,160)+''+sp+'</div><small class="k">Level up</small><h3>'+esc(LVL[to-1][1])+'</h3><p>'+(rewList().some(r=>r.lv===to)?'You unlocked '+esc(rewAtTxt(to))+'. Open Rewards to use '+(rewList().filter(r=>r.lv===to).length>1?'them':'it')+'.':'You reached level '+to+'.')+'</p><small class="tap">Tap to continue</small></div>';
  document.body.appendChild(el);try{navigator.vibrate&&navigator.vibrate([30,60,30,60,90])}catch(e){}
  let done=false;const close=()=>{if(done)return;done=true;clearTimeout(t);el.classList.add('out');setTimeout(()=>el.remove(),300)};const t=setTimeout(close,5000);el.addEventListener('click',close)}
function lvCheck(){try{if(!D.length||!T.length)return;try{rewFog()}catch(e){}const L=ptsCalc(true).lv;let seen=null;try{seen=localStorage.getItem(LVK)}catch(e){}
  if(seen===null||isNaN(+seen)){try{localStorage.setItem(LVK,String(L))}catch(e){}return}
  if(L===+seen)return;try{localStorage.setItem(LVK,String(L))}catch(e){}
  if(L>+seen){const go=()=>{if(bpOn)setTimeout(go,1500);else lvParty(L)};setTimeout(go,2200)}}catch(e){}}
var lvT=0;function lvSoon(){clearTimeout(lvT);lvT=setTimeout(lvCheck,1500)}

// rewards: what each level unlocks (themes, passport ink, share-card frames, fog looks)
var RWK='explored-ka-rew',RSEL={stamp:'theme',frame:'none',fog:'night',design:'classic',ring:'none',title:'auto',party:'rainbow',sky:'tint'},RTAB='road';
try{const o=JSON.parse(localStorage.getItem(RWK));if(o&&typeof o==='object')RSEL={...RSEL,...o}}catch(e){}
var RW_INKS={gold:['#9a6b00','#b8860b','#7a5200','#c79a1c','#8c6a10'],ink:['#1c2733','#2f3d4d','#111a22','#3d4c5e','#25313f'],sunset:['#c2410c','#be185d','#b45309','#9a3412','#a21caf'],midnight:['#1e3a8a','#3730a3','#0f4c81','#4338ca','#155e75'],purple:['#6b21a8','#86198f','#581c87','#7e22ce','#a21caf']};
var RW_FOG={night:['#0d1512','Night','The default dark fog',1],mist:['#8fa0aa','Mist','Pale grey-blue fog',3],parchment:['#b9a578','Parchment','Old map paper',6],storm:['#3b2f55','Storm','Deep purple dusk',9]};
var RW_KIND={road:'Roadmap',theme:'Themes',design:'Cards',frame:'Frames',stamp:'Stamps',fog:'Fog',ring:'Rings',title:'Titles',party:'Confetti',sky:'Weather'};
function rewList(){const o=[];
  KT.T.forEach(t=>o.push({k:'theme',id:t.id,n:t.n+' theme',d:t.d,lv:thLvl(t.id),sw:[t.g1,t.g2]}));
  [['theme','Theme colours','Stamps use your theme colours',1],['gold','Gold ink','Warm gold stamps',3],['ink','Ink black','Classic black ink stamps',5],['sunset','Sunset ink','Orange, pink and magenta stamps',7],['midnight','Midnight ink','Deep blue stamps',9],['purple','Royal purple ink','Purple stamps for the very best explorers',11]]
    .forEach(([id,n,d,lv])=>o.push({k:'stamp',id,n,d,lv,sw:id==='theme'?(()=>{const t=KT.cur();return[t.g1,t.act[0],t.mvs[0],t.cD[0]]})():RW_INKS[id].slice(0,4),dots:1}));
  [['none','No frame','A plain card',1],['line','Line frame','A thin line in your theme colour',2],['double','Double frame','Two lines in your theme colours',4],['gold','Gold frame','A gold border',6],['corners','Corner frame','Bold corners with a thin line',8],['royal','Royal frame','Gold border with corner jewels',10],['legend','Legend frame','Royal frame and a crest. Level 12 only',12]]
    .forEach(([id,n,d,lv])=>o.push({k:'frame',id,n,d,lv,frame:1}));
  [['classic','Classic card','The light card with a coloured header',1],['poster','Poster card','Dark poster in your theme colours, with a glowing map',3],['noir','Noir gold card','Black and gold poster, the same on every theme',6]]
    .forEach(([id,n,d,lv])=>o.push({k:'design',id,n,d,lv,dsg:1}));
  [['none','Plain ring','A simple light ring',1],['gold','Gold ring','A thin gold ring around your picture',3],['double','Double ring','Two rings in your theme colours',5],['rainbow','Rainbow ring','A bright gradient ring',7],['glow','Glow ring','A ring that softly pulses',9],['legend','Legend ring','Gold with a slow shine. Level 12 only',12]]
    .forEach(([id,n,d,lv])=>o.push({k:'ring',id,n,d,lv,ring:1}));
  [['auto','Your rank','Shows your current rank and updates as you level up',1],['scout','Trail scout','A title for your profile and cards',3],['hopper','Village hopper','A title for your profile and cards',4],['ghat','Ghat walker','A title for your profile and cards',5],['bean','Coffee-trail regular','A title for your profile and cards',6],['heritage','Heritage hunter','A title for your profile and cards',7],['temple','Temple trekker','A title for your profile and cards',8],['keeper','Map keeper','A title for your profile and cards',9],['carto','Karnataka cartographer','A title for your profile and cards',10],['scholar','Taluk scholar','A title for your profile and cards',11],['legend','Legend of Karnataka','The top title. Level 12 only',12]]
    .forEach(([id,n,d,lv])=>o.push({k:'title',id,n,d,lv,title:1}));
  [['rainbow','Rainbow','Multicoloured confetti',1],['gold','Gold dust','Gold and cream confetti',4],['flag','Karnataka flag','Red and yellow confetti',7],['theme','Theme colours','Confetti in your theme colours',10]]
    .forEach(([id,n,d,lv])=>o.push({k:'party',id,n,d,lv,party:1}));
  [['tint','Soft sky','Just the time-of-day tint. Free',1],['mist','Morning mist','Low mist drifts slowly across the map around dawn and in the morning',3],['haze','Golden haze','A warm haze through the afternoon and the golden hour',5],['rain','Gentle rain','Light rain falls across the map under a soft grey light',7],['monsoon','Monsoon','Heavier rain under darker cloud',9],['living','Living weather','The map picks a weather mood each day to suit the season. A mood, not a forecast. Level 12 only',12]]
    .forEach(([id,n,d,lv])=>o.push({k:'sky',id,n,d,lv,sky:1}));
  Object.entries(RW_FOG).forEach(([id,[c,n,d,lv]])=>o.push({k:'fog',id,n:n+' fog',d,lv,sw:[c,c]}));
  return o.sort((a,b)=>a.lv-b.lv)}
var rewAtTxt=lv=>{const n=rewList().filter(r=>r.lv===lv).map(r=>r.n);return n.length?n.slice(0,3).join(', ')+(n.length>3?' and more':''):'a new rank'};
function rewCur(k){const id=RSEL[k],r=rewList().find(x=>x.k===k&&x.id===id),def={stamp:'theme',frame:'none',fog:'night',design:'classic',ring:'none',title:'auto',party:'rainbow',sky:'tint'}[k];if(!r)return def;return ptsCalc().lv>=r.lv&&(r.lv<=FREE_LV||isPro())?id:def}
function rewSave(){try{localStorage.setItem(RWK,JSON.stringify(RSEL))}catch(e){svFail()}}
function rewFog(){document.documentElement.dataset.fog=rewCur('fog')}
function rewFrame(x,W,H,TH){const id=rewCur('frame');if(id==='none')return;
  const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#f6d675');g.addColorStop(.5,'#b8860b');g.addColorStop(1,'#f6d675');
  const rr=(i,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.strokeRect(i,i,W-2*i,H-2*i)};
  const cor=(i,len,c,w)=>{x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';[[i,i,1,1],[W-i,i,-1,1],[i,H-i,1,-1],[W-i,H-i,-1,-1]].forEach(([a,b,sx,sy])=>{x.beginPath();x.moveTo(a,b+sy*len);x.lineTo(a,b);x.lineTo(a+sx*len,b);x.stroke()})};
  const gem=(a,b,r,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(a,b-r);x.lineTo(a+r,b);x.lineTo(a,b+r);x.lineTo(a-r,b);x.closePath();x.fill()};
  if(id==='line')rr(18,6,TH.g1);
  else if(id==='double'){rr(14,5,TH.g1);rr(30,2,TH.g2)}
  else if(id==='gold'){rr(16,10,g);rr(34,3,g)}
  else if(id==='corners'){rr(22,2,TH.g2);cor(14,110,TH.g1,12)}
  else if(id==='royal'||id==='legend'){rr(16,8,g);rr(32,2,g);cor(10,130,g,14);[[16,16],[W-16,16],[16,H-16],[W-16,H-16]].forEach(([a,b])=>gem(a,b,20,'#fff7d6'));[[16,16],[W-16,16],[16,H-16],[W-16,H-16]].forEach(([a,b])=>gem(a,b,12,'#b8860b'))}
  if(id==='legend'){const cx=W/2,cy=H-44;x.fillStyle=g;x.beginPath();for(let i=0;i<10;i++){const r=i%2?14:30,a=-Math.PI/2+i*Math.PI/5;x.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}x.closePath();x.fill()}}
function ringPrev(id){const u='rg'+id,sw={none:['#cfd8d3','#cfd8d3'],gold:['#f6d675','#b8860b'],double:['var(--g1)','var(--g2)'],rainbow:['#f43f5e','#3b82f6'],glow:['var(--gl)','var(--g1)'],legend:['#f6d675','#b8860b']}[id]||['#cfd8d3','#cfd8d3'];
  const ex=id==='double'?'<circle cx="32" cy="32" r="26.5" fill="none" stroke="var(--g2)" stroke-width="1.6"/>':id==='legend'?'<path d="M32 4l1.6 3.4 3.7.5-2.7 2.6.7 3.7L32 12.4l-3.3 1.8.7-3.7-2.7-2.6 3.7-.5z" fill="#f6d675"/>':'';
  const stroke=id==='rainbow'?'url(#'+u+')':sw[0];
  return`<svg class="rwsvg" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><defs><linearGradient id="${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f43f5e"/><stop offset=".33" stop-color="#f59e0b"/><stop offset=".66" stop-color="#22c55e"/><stop offset="1" stop-color="#3b82f6"/></linearGradient></defs><rect width="64" height="64" rx="12" fill="#f4f8f6"/>${id==='glow'?'<circle cx="32" cy="34" r="23" fill="none" stroke="var(--gl)" stroke-width="6" opacity=".25"/>':''}<circle cx="32" cy="34" r="22" fill="none" stroke="${stroke}" stroke-width="${id==='none'?2:4}"/>${ex}<circle cx="32" cy="34" r="16.5" fill="var(--g1)"/><circle cx="32" cy="30" r="5" fill="none" stroke="#fff" stroke-width="2"/><path d="M23 44c1.6-5.5 5.4-7 9-7s7.4 1.5 9 7" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`}
function titlePrev(){return`<svg class="rwsvg" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><rect width="64" height="64" rx="12" fill="#f4f8f6"/><circle cx="32" cy="20" r="9" fill="var(--g1)"/><rect x="9" y="36" width="46" height="15" rx="7.5" fill="var(--g1)"/><rect x="16" y="41" width="22" height="4.5" rx="2.2" fill="#fff"/><circle cx="46.5" cy="43.5" r="2.6" fill="#f6d675"/></svg>`}
function partyPrev(id){const pal=PARTY[id]||PARTY.rainbow;const d=Array.from({length:16},(_,k)=>{const x=8+(k*17)%50,y=8+(k*23)%48,c=id==='theme'?[KT.cur().g1,KT.cur().g2,KT.cur().gl,'#fff'][k%4]:pal[k%pal.length];return`<rect x="${x}" y="${y}" width="${k%3?5:3}" height="${k%3?3:6}" rx="1" fill="${c}" transform="rotate(${k*41} ${x} ${y})"/>`}).join('');
  return`<svg class="rwsvg" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><rect width="64" height="64" rx="12" fill="#14201c"/>${d}</svg>`}
var PARTY={rainbow:['#f43f5e','#f59e0b','#22c55e','#3b82f6','#a855f7'],gold:['#f6d675','#d4a017','#fff3c4','#b8860b'],flag:['#d62828','#fcbf49','#d62828','#fcbf49','#fff'],theme:[]};
function cfCol(k){const id=rewCur('party');
  if(id==='gold')return['#f6d675','#d4a017','#fff3c4','#b8860b'][k%4];
  if(id==='flag')return['#d62828','#fcbf49','#fcbf49','#d62828','#ffffff'][k%5];
  if(id==='theme'){const t=KT.cur();return[t.g1,t.g2,t.gl,'#ffffff'][k%4]}
  return'hsl('+((k*53)%360)+' 85% 60%)'}
function rewPrev(r){if(r.k==='theme'){const t=KT.T.find(x=>x.id===r.id);return`<i class="thp rwth" style="background:linear-gradient(135deg,${t.g1},${t.g2})">${kiSvg(t.id,kiCol(t,kiDark()))}</i>`}
  if(r.k==='design')return designPrev(r.id);if(r.k==='stamp')return stampPrev(r.sw);if(r.k==='frame')return framePrev(r.id);if(r.k==='ring')return ringPrev(r.id);if(r.k==='title')return titlePrev();if(r.k==='party')return partyPrev(r.id);if(r.k==='sky')return skyPrev(r.id);return fogPrev(r.sw[0],r.id)}
var RWHINT={road:'Every level and what it unlocks. Tap a reward name to jump to its list.',theme:'Recolours the whole app.',stamp:'Changes the ink on your Passport stamps.',design:'The look of the progress card you share, for your whole map and for each district.',frame:'Draws a frame on the progress card you share.',fog:'Changes the colour of the fog on the map. Turn on Fog in the map layers to see it.',ring:'The ring around your profile picture, in the header and on your profile.',title:'The line under your name on your profile and on your share cards.',party:'The colours of the confetti when you level up or earn a badge.',sky:'A calm weather mood over the map: mist, haze and rain. It is for atmosphere, not a forecast. The time-of-day tint and the sun button are free for everyone.'};
var RWPOP='',RWCNT=0;
function rwCount(el,to,anim){if(!anim||matchMedia('(prefers-reduced-motion:reduce)').matches||!to){el.textContent=to.toLocaleString();return}const t0=performance.now(),D0=900,id=++RWCNT;
  const f=t=>{if(id!==RWCNT)return;const p=Math.min(1,(t-t0)/D0),e=1-Math.pow(1-p,3);el.textContent=Math.round(to*e).toLocaleString();if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
function rewDraw(tab,anim){const open=anim!==false;RTAB=tab||RTAB;const P=ptsCalc(),all=rewList(),got=all.filter(r=>P.lv>=r.lv).length,nx=all.filter(r=>P.lv<r.lv)[0],cl=rwCl(),unc=all.filter(r=>P.lv>=r.lv&&r.lv>1&&!cl.has(r.k+':'+r.id)),C=2*Math.PI*52;
  $('rwSum').innerHTML=`<div class="rwhero"><div class="rwring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="tr" cx="60" cy="60" r="52"/><circle class="fg" cx="60" cy="60" r="52" style="stroke-dasharray:${C};stroke-dashoffset:${open?C:C*(1-P.pct/100)}" data-t="${C*(1-P.pct/100)}"/></svg><div class="rwem">${emblem(P.lv,78)}</div></div>
  <div class="rwhm"><small>LEVEL ${P.lv}</small><b>${esc(P.rank)}</b><span class="rwpts"><u id="rwCnt">${open?'0':P.total.toLocaleString()}</u> pts</span><span class="rwgot">${got} of ${all.length} rewards unlocked</span></div></div>`+
  (nx?`<div class="rwnx"><span class="rwnp">${rewPrev(nx)}</span><span class="rwnt"><small>NEXT REWARD</small><b>${esc(nx.n)}</b><small>Level ${nx.lv} · ${(LVL[nx.lv-1][0]-P.total).toLocaleString()} pts to go</small><i class="pb"><i style="width:${Math.min(100,P.total/LVL[nx.lv-1][0]*100).toFixed(1)}%"></i></i></span></div>`:'<div class="rwnx"><span class="rwnt"><b>Everything unlocked</b><small>You have reached the top. Well done.</small></span></div>')+(unc.length?'<button class="btn vi rwca" id="rwClaimAll">Claim '+unc.length+' new reward'+(unc.length>1?'s':'')+'</button>':'');
  const tbs=$('rwTabs'),sl=tbs.scrollLeft;$('rwTabs').innerHTML=Object.entries(RW_KIND).map(([k,l])=>{const t=all.filter(r=>r.k===k),n=k==='road'?unc.length:t.filter(r=>unc.includes(r)).length;return`<button data-rt="${k}" class="${k===RTAB?'on':''}">${l}${k==='road'?'':` <small>${t.filter(r=>P.lv>=r.lv).length}/${t.length}</small>`}${n?'<i class="rwdot"></i>':''}</button>`}).join('');
  tbs.scrollLeft=sl;const on=tbs.querySelector('.on');if(on){const w=tbs.clientWidth,x=on.offsetLeft-(w-on.offsetWidth)/2;if(Math.abs(tbs.scrollLeft-x)>20)tbs.scrollLeft=Math.max(0,x)}
  const cur=RTAB==='theme'?KT.id():rewCur(RTAB);let h=`<p class="muted rwh">${RWHINT[RTAB]||''}</p>`;
  if(RTAB==='road'){
    h+='<div class="rwroad">'+LVL.map((l,i)=>{const lv=i+1,st=lv<P.lv?'done':lv===P.lv?'now':'next',rs=all.filter(r=>r.lv===lv);
      return`<div class="rwl ${st}" style="--i:${i}"><div class="rwe">${emblem(lv,46)}</div><div class="rwlm"><b>Level ${lv} · ${esc(l[1])}</b><small>${l[0].toLocaleString()} pts${st==='now'?' · you are here':''}</small>${lv===1?`<div class="rwch"><em>${rs.length} starter rewards, free</em></div>`:`<div class="rwch">${rs.map(r=>`<button data-go="${r.k}">${esc(r.n)}</button>`).join('')||'<em>A new rank</em>'}</div>`}</div><span class="rwck" aria-hidden="true">${st==='done'?'✓':st==='now'?'●':''}</span></div>`}).join('')+'</div>'}
  else{
    h+=(RTAB==='design'||RTAB==='frame'?'<button class="btn vi" id="rwShare" style="width:100%;margin:0 0 14px">Share my map with these</button>':'')+'<div class="rwgrid">'+all.filter(r=>r.k===RTAB).map((r,i)=>{const ok=P.lv>=r.lv||(r.k==='theme'&&r.id===KT.id()),isOn=r.id===cur,need=LVL[r.lv-1][0],have=Math.min(P.total,need),nw=unc.includes(r);
      return`<button class="rwt2 ${ok?'':'lk'} ${isOn?'on':''} ${nw?'nw':''}" data-rw="${r.k}:${r.id}" style="--i:${i}" aria-label="${esc(r.n)}, ${ok?(isOn?'in use':'unlocked'):'locked, level '+r.lv}"><span class="rwp">${rewPrev(r)}</span><b>${esc(r.n)}${nw?' <em class="rwnew">New</em>':''}</b><small>${esc(r.d)}</small>${ok?`<span class="rwst ${isOn?'use':nw?'cl':''}">${isOn?'In use':nw?'Tap to claim':(r.lv<=1?'Free':'Unlocked')}</span>`:`<span class="rwst lock"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>Level ${r.lv}</span><i class="pb"><i style="width:${(have/need*100).toFixed(1)}%"></i></i><small class="rwto">${(need-P.total).toLocaleString()} pts to go</small>`}</button>`}).join('')+'</div>'}
  $('rwB').classList.toggle('still',!open);$('rwB').innerHTML=h;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const c=$('rwSum').querySelector('circle[data-t]');if(c)c.style.strokeDashoffset=c.dataset.t;const u=$('rwCnt');if(u)rwCount(u,P.total,open);
    if(RWPOPL){RWPOPL.forEach((k,i)=>{const t=document.querySelector('#rwB [data-rw="'+k+'"]');if(t){t.style.animationDelay=(i*70)+'ms';t.classList.add('pop');setTimeout(()=>{t.classList.remove('pop');t.style.animationDelay=''},1400+i*70)}});RWPOPL=null}
    if(RWPOP){const t=document.querySelector('#rwB [data-rw="'+RWPOP+'"]');if(t){t.classList.add('pop');setTimeout(()=>t.classList.remove('pop'),900)}RWPOP=''}
    if(open&&RTAB==='road'&&!unc.length){const n=$('rwB').querySelector('.rwl.now');if(n)setTimeout(()=>{try{n.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}},700)}}))}
function rewUse(k,id){const r=rewList().find(x=>x.k===k&&x.id===id);if(!r)return;if(needPro(k==='theme'?thFree(id):r.lv<=FREE_LV,r.n))return;const t=document.querySelector('#rwB [data-rw="'+k+':'+id+'"]');
  if(!(ptsCalc().lv>=r.lv||(k==='theme'&&id===KT.id()))){if(t){t.classList.remove('shake');void t.offsetWidth;t.classList.add('shake')}try{navigator.vibrate&&navigator.vibrate(20)}catch(e){}toast('Reach level '+r.lv+' ('+LVL[r.lv-1][1]+') to unlock '+r.n);return}
  if(k==='theme'){const pv=KT.id();KT.set(id);animePair(pv,id);try{thDraw();homeDraw()}catch(e){}}else{RSEL[k]=id;rewSave();if(k==='fog')rewFog();if(k==='sky')try{sunApply()}catch(e){}}
  try{pfRow()}catch(e){}
  RWPOP=k+':'+id;rwClaim([k+':'+id]);try{rwDot(ptsCalc().lv)}catch(e){}try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}rewDraw(null,false);toast(r.n+' in use')}
function rewOpen(t){if(!D.length){toast('The map is still loading');return}if($('rw').hidden)navOpen('rw',()=>rewClose(true));$('rw').hidden=false;rewDraw(t||'road',true)}
function rewClose(fp){if(!$('rw').hidden){navClose('rw',fp===true);try{rwDot(ptsCalc().lv)}catch(e){}}$('rw').hidden=true}
$('rwX').onclick=()=>rewClose();
$('rwSum').addEventListener('click',e=>{if(!e.target.closest('#rwClaimAll'))return;const u=rwUncl(),n=u.length;RWPOPL=u.filter(r=>r.k===RTAB).map(r=>r.k+':'+r.id);rwClaim(u.map(r=>r.k+':'+r.id));try{rwDot(ptsCalc().lv);navigator.vibrate&&navigator.vibrate([15,40,15])}catch(err){}rewDraw(null,false);rwBurst();toast(n+' reward'+(n>1?'s':'')+' claimed')});
var RWPOPL=null;
function rwBurst(){if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;const el=document.createElement('div');el.className='rwcf';el.setAttribute('aria-hidden','true');
  el.innerHTML=Array.from({length:46},(_,k)=>'<i class="cf" style="left:'+(k*2.2+Math.random()*2).toFixed(1)+'%;background:'+cfCol(k)+';animation-delay:'+(Math.random()*.5).toFixed(2)+'s"></i>').join('');
  $('rw').appendChild(el);setTimeout(()=>el.remove(),3200)}
$('rwTabs').addEventListener('click',e=>{const b=e.target.closest('[data-rt]');if(b)rewDraw(b.dataset.rt)});
$('rwB').addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){rewDraw(g.dataset.go);$('rwS').scrollTop=0}});
$('rwB').addEventListener('click',e=>{if(e.target.closest('#rwShare')){rewClose();setTimeout(()=>{const s=document.querySelector('[data-share]');if(s)s.click()},150);return}const b=e.target.closest('[data-rw]');if(b){const[k,id]=b.dataset.rw.split(':');rewUse(k,id)}});
$('homeV').addEventListener('click',e=>{if(e.target.closest('[data-h="rewards"]'))rewOpen()});
rewFog();
// theme locks: a theme is free once you reach its level; the one you are using always stays
function thLocked(id){try{return ptsCalc().lv<thLvl(id)&&id!==KT.id()}catch(e){return false}}
$('homeV').addEventListener('click',e=>{if(e.target.closest('[data-h="points"]'))ptsSheet()});
setTimeout(lvCheck,4000);
// ----- 18. profile: name, picture and your numbers, kept on this phone -----
var PFK='explored-ka-profile',PF={n:'',h:'',c:0,ph:'',t:0},PFT=0;
try{const o=JSON.parse(localStorage.getItem(PFK));if(o&&typeof o==='object')PF={...PF,...o}}catch(e){}
var PFC=[['#0f766e','#14b8a6'],['#b45309','#f59e0b'],['#be123c','#fb7185'],['#4338ca','#818cf8'],['#15803d','#4ade80'],['#7e22ce','#c084fc'],['#0369a1','#38bdf8'],['#334155','#94a3b8']];
function pfSave(){try{localStorage.setItem(PFK,JSON.stringify(PF))}catch(e){toast('Could not save your profile. Storage is full.')}}
if(!PF.t){PF.t=Date.now();pfSave()}
function pfFirst(){return String(PF.n||'').trim().split(/\s+/)[0]||''}
function pfAv(size){const c=PFC[PF.c]||PFC[0],ini=String(PF.n||'').trim().charAt(0).toUpperCase(),rw=size>=60?5:3,g=Math.round(size*.5);let ring='none';try{ring=rewCur('ring')}catch(e){}
  return'<span class="pfav" data-r="'+ring+'" style="width:'+size+'px;height:'+size+'px;padding:'+rw+'px"><span class="pfi" style="font-size:'+Math.round(size*.4)+'px;background:linear-gradient(135deg,'+c[0]+','+c[1]+')">'+(PF.ph?'<img alt="" src="'+esc(PF.ph)+'">':ini?esc(ini):'<svg viewBox="0 0 24 24" width="'+g+'" height="'+g+'" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.2-4 4.1-5.5 7.5-5.5s6.3 1.5 7.5 5.5"/></svg>')+'</span></span>'}
function pfTitle(){let id='auto';try{id=rewCur('title')}catch(e){}if(id==='auto')return ptsCalc().rank;const r=rewList().find(x=>x.k==='title'&&x.id===id);return r?r.n:ptsCalc().rank}
function pfSince(){let t=PF.t||Date.now();for(const k in V){const x=V[k]&&V[k].t;if(x&&x<t)t=x}return new Date(t).toLocaleDateString(undefined,{month:'long',year:'numeric'})}
function pfHeadHTML(){const P=ptsCalc();return pfAv(88)+'<div class="pfm"><h2>'+esc(PF.n||'Explorer')+proBadge()+'</h2><b>Level '+P.lv+' · '+esc(pfTitle())+'</b><small>'+(PF.h?'From '+esc(PF.h)+' · ':'')+'Exploring since '+esc(pfSince())+'</small></div>'}
function pfDraw(){const P=ptsCalc(true),s=stats(),B=badges(),bo=B.filter(b=>b.ok).length;let fd={ate:0};try{fd=fdStats()}catch(e){}
  const st=[[P.total.toLocaleString(),'points'],[s.vv.length.toLocaleString(),'villages'],[String(s.tt.size),'taluks'],[s.dists.size+'/'+D.length,'districts'],[bo+'/'+B.length,'badges'],[String(fd.ate),'dishes']];
  setTimeout(lgDraw,0);
  $('pfB').innerHTML='<div class="pfh" id="pfHead">'+pfHeadHTML()+'</div>'+
  '<div class="hw pflv">'+lvStrip()+'</div>'+
  '<div class="pfgrid" id="pfStats">'+st.map(([v,l])=>'<div><b>'+esc(v)+'</b><span>'+l+'</span></div>').join('')+'</div>'+
  '<div class="hw pfq" id="pfQuick"><button class="pfrow" data-p="settings"><span><b>Settings</b><small>Theme, layout, backups and help</small></span><i aria-hidden="true">›</i></button><div class="pflg"><b>Place names</b><div class="seg" id="pfLang"><button data-lg="en">English</button><button data-lg="kn">ಕನ್ನಡ</button></div></div></div>'+
  '<div class="hw pfe" id="pfEdit"><h3 class="pfh3">Edit profile</h3>'+
  '<label for="pfName">Name</label><input class="f" id="pfName" maxlength="24" autocomplete="off" placeholder="Your name" value="'+esc(PF.n)+'">'+
  '<label for="pfHome">Home town</label><input class="f" id="pfHome" maxlength="30" autocomplete="off" placeholder="Optional" value="'+esc(PF.h)+'">'+
  '<label>Picture colour</label><div class="pfcol" id="pfCol">'+PFC.map((c,i)=>'<button data-c="'+i+'" class="'+(i===(PF.c|0)?'on':'')+'" aria-label="Colour '+(i+1)+'" style="background:linear-gradient(135deg,'+c[0]+','+c[1]+')"></button>').join('')+'</div>'+
  '<div class="tools"><label class="btn ghost" style="display:grid;place-items:center">Choose a photo<input type="file" accept="image/*" id="pfPh" hidden></label>'+(PF.ph?'<button class="btn ghost" id="pfPhX">Remove photo</button>':'')+'</div>'+
  '<p class="muted">Your name and photo stay on this phone. They show on Home and on the cards you share, and they are included in backups.</p></div>'+
  '<div class="tools"><button class="btn vi" data-p="share">Share my map</button><button class="btn ghost" data-p="rewards">Rewards</button><button class="btn ghost" data-p="passport">Passport</button><button class="btn ghost" data-p="poster">My poster</button><button class="btn ghost" data-p="book">Travel book</button></div>'}
$('proOpenS').onclick=()=>proOpen();
proRow();
function proBadge(){return PRL?'<em class="probadge" title="Pro member">★ PRO</em>':''}
function pfRow(){const a=$('hdAv');if(a)a.innerHTML=pfAv(34);const b=$('pfOpenS');if(b)b.innerHTML=pfAv(44)+'<span><b>'+esc(PF.n||'Your profile')+proBadge()+'</b><small>Name, picture and your numbers</small></span><i aria-hidden="true">›</i>'}
function pfOpen(){if($('pf').hidden)navOpen('pf',()=>pfClose(true));$('pf').hidden=false;pfDraw();$('pfB').scrollTop=0}
function pfClose(fp){if(!$('pf').hidden)navClose('pf',fp===true);$('pf').hidden=true;try{pfRow();if($('homeV').classList.contains('on'))homeDraw()}catch(e){}}
$('pfX').onclick=()=>pfClose();
$('pfOpenS').onclick=()=>pfOpen();
$('hdAv').onclick=()=>pfOpen();
$('pfB').addEventListener('input',e=>{const t=e.target;if(t.id!=='pfName'&&t.id!=='pfHome')return;if(t.id==='pfName')PF.n=t.value.slice(0,24);else PF.h=t.value.slice(0,30);
  clearTimeout(PFT);PFT=setTimeout(pfSave,400);const h=$('pfHead');if(h)h.innerHTML=pfHeadHTML()});
$('pfB').addEventListener('click',e=>{
  const lg=e.target.closest('[data-lg]');if(lg){lgSet(lg.dataset.lg);return}
  const c=e.target.closest('[data-c]');if(c){PF.c=+c.dataset.c;pfSave();pfDraw();return}
  if(e.target.closest('#pfPhX')){PF.ph='';pfSave();pfDraw();return}
  const p=e.target.closest('[data-p]');if(p){const a=p.dataset.p;pfClose();
    if(a==='share')setTimeout(()=>{const s=document.querySelector('[data-share]');if(s)s.click()},150);else if(a==='rewards')setTimeout(()=>rewOpen(),150);else if(a==='passport')setTimeout(()=>ppOpen(0),150);else if(a==='poster')setTimeout(psOpen,150);else if(a==='book')setTimeout(tbOpen,150);else if(a==='settings')setTimeout(()=>$('setBtn').click(),150);return}
  if(e.target.closest('[data-h=points]')){pfClose();setTimeout(ptsSheet,150)}});
$('pfB').addEventListener('change',async e=>{if(e.target.id!=='pfPh')return;const f=e.target.files[0];if(!f)return;
  try{PF.ph=await shrink(f,240);pfSave();pfDraw()}catch(x){toast('Could not read that photo')}});
pfRow();
// place names: English or Kannada, from the profile or from Settings (the old header button is hidden but still does the work)
function lgSet(x){if(LANG!==x)$('langBtn').click();lgDraw()}
function lgDraw(){document.querySelectorAll('#pfLang button,#stLang button').forEach(b=>{const on=b.dataset.lg===LANG;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
$('stLang').addEventListener('click',e=>{const b=e.target.closest('[data-lg]');if(b)lgSet(b.dataset.lg)});
lgDraw();


// ---------- 19. sun and moon ----------
// All the maths runs on the phone, so it works with no signal. The map is tinted for dawn, morning, daytime, golden hour and
// dusk, and switches to its dark colours once the sun is well below the horizon. Times are shown in India time.
const SUN={over:null,last:''},SR=Math.PI/180,DAYMS=864e5,IST=19800000;
const sDays=ms=>ms/DAYMS-.5+2440588-2451545;
const sSolar=d=>{const M=SR*(357.5291+.98560028*d),C=SR*(1.9148*Math.sin(M)+.02*Math.sin(2*M)+.0003*Math.sin(3*M)),L=M+C+SR*102.9372+Math.PI;return{M,L,dec:Math.asin(Math.sin(SR*23.4397)*Math.sin(L)),ra:Math.atan2(Math.sin(L)*Math.cos(SR*23.4397),Math.cos(L))}};
function sunAlt(ms,la,lo){const d=sDays(ms),s=sSolar(d),H=SR*(280.16+360.9856235*d)+SR*lo-s.ra;return Math.asin(Math.sin(SR*la)*Math.sin(s.dec)+Math.cos(SR*la)*Math.cos(s.dec)*Math.cos(H))/SR}
function sunTimes(ms,la,lo){const lw=SR*-lo,phi=SR*la,n=Math.round(sDays(ms)-.0009-lw/(2*Math.PI)),ds=.0009+lw/(2*Math.PI)+n,s=sSolar(ds),Jn=2451545+ds+.0053*Math.sin(s.M)-.0069*Math.sin(2*s.L),tm=j=>(j+.5-2440588)*DAYMS;
  const at=a=>{const c=(Math.sin(SR*a)-Math.sin(phi)*Math.sin(s.dec))/(Math.cos(phi)*Math.cos(s.dec));if(c<-1||c>1)return[null,null];const w=Math.acos(c),Js=2451545+.0009+(w+lw)/(2*Math.PI)+n+.0053*Math.sin(s.M)-.0069*Math.sin(2*s.L);return[tm(Jn-(Js-Jn)),tm(Js)]};
  const sr=at(-.833),cv=at(-6),gd=at(6);return{noon:tm(Jn),rise:sr[0],set:sr[1],dawn:cv[0],dusk:cv[1],goldAm:gd[0],goldPm:gd[1]}}
const istStart=ms=>Math.floor((ms+IST)/DAYMS)*DAYMS-IST;   // midnight in India
function sunPhase(ms,la,lo){const alt=sunAlt(ms,la,lo),T=sunTimes(istStart(ms)+12*36e5,la,lo),am=ms<T.noon;
  return{alt,T,dark:alt<-3,ph:alt<-6?'night':alt>=25?'day':am?(alt>=6?'morning':'dawn'):(alt>=6?'golden':'dusk')}}
const SKY={night:['rgba(6,14,46,.42)','rgba(14,26,58,.22)'],dawn:['rgba(112,96,190,.26)','rgba(255,160,140,.2)'],morning:['rgba(255,222,150,.2)','rgba(255,240,200,.07)'],day:['rgba(255,255,255,0)','rgba(255,255,255,0)'],golden:['rgba(255,176,64,.22)','rgba(255,120,52,.16)'],dusk:['rgba(118,58,150,.22)','rgba(250,108,98,.16)']};
const SKYN={night:'Night',dawn:'Dawn',morning:'Morning',day:'Daytime',golden:'Golden hour',dusk:'Dusk'};
const SKYG={night:'linear-gradient(135deg,#1e2a5a,#0b1230)',dawn:'linear-gradient(135deg,#8a78d0,#ff9c88)',morning:'linear-gradient(135deg,#f6c453,#ffe08a)',day:'linear-gradient(135deg,#2b9bd6,#7fd0f2)',golden:'linear-gradient(135deg,#ff9a3c,#ff6a3d)',dusk:'linear-gradient(135deg,#6a3a98,#f06a62)'};
const SUNI={sun:'<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.9 1.9M16.8 16.8l1.9 1.9M18.7 5.3l-1.9 1.9M7.2 16.8l-1.9 1.9"/>',moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',hor:'<path d="M5.5 17a6.5 6.5 0 0 1 13 0"/><path d="M2.5 17h19M12 5v2.6M4.8 9l1.8 1.8M19.2 9l-1.8 1.8"/>'};
const sunIco=ph=>ph==='night'?'moon':ph==='day'||ph==='morning'?'sun':'hor';
const svgI=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+SUNI[k]+'</svg>';
function sunLoc(){const f=khLoadFix();if(f&&Date.now()-f.t<216e5)return{la:f.la,lo:f.lo,n:'your last known location'};
  try{const[lo,la]=L(view.x+view.w/2,view.y+view.h/2);if(lo>73.5&&lo<80.6&&la>7.8&&la<18.6)return{la,lo,n:'the centre of your map'}}catch(e){}return{la:14.9,lo:75.7,n:'central Karnataka'}}
const sunNow=()=>SUN.over!=null?istStart(Date.now())+SUN.over*6e4:Date.now();
const sunFmt=t=>t?new Date(t).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit',timeZone:'Asia/Kolkata'}):'—';
const sunDur=ms=>{const m=Math.max(0,Math.round(ms/6e4));return m>=60?Math.floor(m/60)+' h '+(m%60)+' min':m+' min'};
function sunApply(){const mv=$('mapV'),sk=$('sky'),b=$('sunBtn');if(!mv||!sk)return;
  const lc=sunLoc(),S=sunPhase(sunNow(),lc.la,lc.lo);
  if(ST.sun){mv.dataset.sun=S.ph;mv.dataset.sd=S.dark?'1':'0';sk.style.setProperty('--s1',SKY[S.ph][0]);sk.style.setProperty('--s2',SKY[S.ph][1])}
  else{delete mv.dataset.sun;delete mv.dataset.sd;sk.style.setProperty('--s1','transparent');sk.style.setProperty('--s2','transparent')}
  const ch=$('sunChip');if(ch){ch.hidden=SUN.over==null;if(SUN.over!=null)ch.textContent='Previewing '+sunFmt(sunNow())+' · tap for live'}
  if(b){const k=sunIco(S.ph);if(SUN.last!==k){SUN.last=k;b.innerHTML=svgI(k)}b.title=SKYN[S.ph]+' · sun and moon'}
  try{fxDraw(S,sunNow())}catch(e){}
  return S}
// moon: phase from the 29.53 day cycle (good to about half a day)
const MSYN=29.530588853,MREF=Date.UTC(2000,0,6,18,14);
const moonP=ms=>{const p=((ms-MREF)/DAYMS/MSYN)%1;return p<0?p+1:p};
const moonName=p=>p<.03||p>.97?'New moon':p<.22?'Waxing crescent':p<.28?'First quarter':p<.47?'Waxing gibbous':p<.53?'Full moon':p<.72?'Waning gibbous':p<.78?'Last quarter':'Waning crescent';
function moonSvg(p,sz){const k=Math.cos(2*Math.PI*p),rx=(Math.abs(k)*20).toFixed(2),lit=`M24 4A20 20 0 0 1 24 44A${rx} 20 0 0 ${k>0?0:1} 24 4z`;
  return`<svg viewBox="0 0 48 48" width="${sz}" height="${sz}" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="#26323f"/><path d="${lit}" fill="#f4efd8" transform="${p>.5?'translate(48 0) scale(-1 1)':''}"/><circle cx="24" cy="24" r="20" fill="none" stroke="#9fb0bf" stroke-opacity=".5"/></svg>`}
const sunDay=ms=>new Date(ms).toLocaleDateString('en-IN',{day:'numeric',month:'short',timeZone:'Asia/Kolkata'});
function sunHTML(){const lc=sunLoc(),ms=sunNow(),S=sunApply(),T=S.T,live=SUN.over==null,p=moonP(ms),il=Math.round((1-Math.cos(2*Math.PI*p))/2*100),
    toFull=((.5-p+1)%1)*MSYN,toNew=((1-p)%1)*MSYN,mins=SUN.over!=null?SUN.over:Math.round((ms-istStart(ms))/6e4);
  const nx=ms<T.rise?'Sunrise at '+sunFmt(T.rise):ms<T.set?'Sunset at '+sunFmt(T.set)+' · '+sunDur(T.set-ms)+' of daylight left':'Sunset was at '+sunFmt(T.set);
  const rows=[['First light',T.dawn],['Sunrise',T.rise],['Morning golden hour ends',T.goldAm],['Solar noon',T.noon],['Evening golden hour starts',T.goldPm],['Sunset',T.set],['Last light',T.dusk]].map(([a,t])=>'<span>'+a+'</span><span>'+sunFmt(t)+'</span>').join('')+'<span>Daylight</span><span>'+(T.rise&&T.set?sunDur(T.set-T.rise):'—')+'</span>';
  return `<button class="xb" data-close aria-label="Close">✕</button><h3>Sun and moon</h3><div class="muted">For ${lc.n}, in India time. All worked out on your phone, so it works with no signal.</div>
  <div class="sunh" style="margin-top:12px"><span class="sico" style="background:${SKYG[S.ph]}">${svgI(sunIco(S.ph))}</span><div><b>${SKYN[S.ph]}${live?'':' (preview)'}</b><small id="sunNx">${live?nx:'Previewing the map at '+sunFmt(ms)}</small></div></div>
  ${SUN.wx?'<p class="muted" style="margin:0 0 6px">Weather mood: <b>'+SUN.wx+'</b> <small>(for atmosphere, not a forecast)</small></p>':''}
  ${ms<T.set&&live?`<p class="muted" style="margin:0 0 6px">Plan to be off the trail by <b>${sunFmt(T.set-45*6e4)}</b>, 45 minutes before sunset.</p>`:''}
  <div class="sunr">${rows}</div>
  <div class="sunm">${moonSvg(p,52)}<div><b>${moonName(p)} · ${il}% lit</b><small>Next full moon ${sunDay(ms+toFull*DAYMS)} · next new moon ${sunDay(ms+toNew*DAYMS)}</small></div></div>
  <div class="sunp"><div class="rg"><b>See the map at another time</b><button class="btn ghost" id="sunLive" style="min-height:36px;padding:0 14px"${live?' disabled':''}>Live</button></div><input type="range" id="sunSl" min="0" max="1430" step="10" value="${mins}" aria-label="Time of day"><div class="muted" id="sunSv">${sunFmt(istStart(ms)+mins*6e4)}</div></div>
  <label class="row2" style="margin-top:8px"><span><b>Map follows the time of day</b></span><input type="checkbox" class="sw2" id="sunOn"${ST.sun?' checked':''}></label>`}
function sunOpen(){openS(sunHTML());const sh=$('sheet'),sl=sh.querySelector('#sunSl');
  sl.oninput=()=>{SUN.over=+sl.value;sh.querySelector('#sunSv').textContent=sunFmt(istStart(Date.now())+SUN.over*6e4);const S=sunApply();sh.querySelector('#sunLive').disabled=false;
    const hd=sh.querySelector('.sunh');hd.querySelector('b').textContent=SKYN[S.ph]+' (preview)';hd.querySelector('.sico').style.background=SKYG[S.ph];hd.querySelector('.sico').innerHTML=svgI(sunIco(S.ph));sh.querySelector('#sunNx').textContent='Previewing the map at '+sunFmt(sunNow())};
  sh.querySelector('#sunLive').onclick=()=>{SUN.over=null;sunApply();sunOpen()};
  sh.querySelector('#sunOn').onchange=e=>{ST.sun=e.target.checked;stSave();$('stSun').checked=ST.sun;sunApply()}}
function skyMenu(force){const m=$('skyM'),btn=$('sunBtn'),open=force!=null?force:m.hidden;
  if(open){const r=btn.getBoundingClientRect(),p=$('mapV').getBoundingClientRect();m.style.top=Math.max(8,r.top-p.top-6)+'px';m.style.right=(p.right-r.left+8)+'px'}
  m.hidden=!open;btn.setAttribute('aria-expanded',open?'true':'false')}
$('sunBtn').addEventListener('click',e=>{e.stopPropagation();skyMenu()});
$('skyS').addEventListener('click',()=>{skyMenu(false);sunOpen()});
document.addEventListener('click',e=>{if(!$('skyM').hidden&&!e.target.closest('#skyM'))skyMenu(false)});
$('sunChip').addEventListener('click',()=>{SUN.over=null;sunApply();toast('Back to the real time')});   // a preview stays until you tap this, or the app is reopened
setInterval(()=>{if(SUN.over==null)sunApply()},60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&SUN.over==null)sunApply()});
sunApply();

// ---------- weather: a reward (Rewards > Weather) that lays a calm weather mood over the time-of-day map ----------
// Not a forecast: the app has no network. "Living weather" picks a mood for each date from the season, the same for everyone.
const WXS={tint:[],mist:['mist'],haze:['haze'],rain:['rain'],monsoon:['rain','heavy'],living:['auto']};
const WXN={mist:'Morning mist',haze:'Golden haze',rain:'Gentle rain',monsoon:'Monsoon rain'};
function wxHash(n){n=(n^61)^(n>>>16);n=(n+(n<<3))|0;n=n^(n>>>4);n=Math.imul(n,0x27d4eb2d);n=n^(n>>>15);return(n>>>0)/4294967296}
function wxMood(ms){const d=new Date(ms+IST),m=d.getUTCMonth()+1,seed=d.getUTCFullYear()*10000+m*100+d.getUTCDate(),hr=d.getUTCHours()+d.getUTCMinutes()/60,
    monsoon=m>=6&&m<=9,pr=monsoon?.5:m>=10&&m<=11?.25:m>=3&&m<=5?.15:.04,r=wxHash(seed),h0=12+Math.floor(wxHash(seed+7)*6);
  if(r<pr)return{kind:'rain',on:hr>=h0&&hr<h0+3,heavy:monsoon&&r<pr*.5,h0};
  const u=wxHash(seed+13),pm=(m>=10||m<=2)?.4:.12,ph=(m>=3&&m<=5)?.5:.2;
  return{kind:u<pm?'mist':u<pm+ph?'haze':'clear'}}
function wxLayers(st,ms,ph){const L={mist:0,haze:0,over:0,rain:false,heavy:false},sel=WXS[st]||[],
    mistA={dawn:1,morning:.9,day:.22},hazeA={morning:.3,day:.75,golden:1,dusk:.5};
  if(st==='living'){const m=wxMood(ms);
    if(m.kind==='mist')L.mist=mistA[ph]||0;else if(m.kind==='haze')L.haze=hazeA[ph]||0;
    else if(m.kind==='rain'){L.over=.6;L.rain=m.on;L.heavy=!!m.heavy;if(m.on)L.over=m.heavy?1:.85}}
  else{if(sel.includes('mist'))L.mist=mistA[ph]||0;if(sel.includes('haze'))L.haze=hazeA[ph]||0;
    if(sel.includes('rain')){L.rain=true;L.heavy=sel.includes('heavy');L.over=L.heavy?1:.8}}
  return L}
function wxText(st,ms){if(st==='tint')return'';if(st!=='living')return WXN[st];
  const m=wxMood(ms),f=h=>{const x=Math.floor(h),mm=Math.round((h-x)*60);return sunFmt(istStart(ms)+(x*60+mm)*6e4)};
  return m.kind==='rain'?(m.heavy?'Monsoon rain':'Rain')+' from about '+f(m.h0)+' to '+f(m.h0+3):m.kind==='mist'?'Morning mist':m.kind==='haze'?'Warm haze in the afternoon':'Clear skies'}
// rain: thin antialiased streaks on one canvas, three depth bands, drawn only while the map is on screen
const RN={on:false,heavy:false,raf:0,timer:0,drops:[],t0:0,cv:null,cx:null,W:0,H:0};
function rnFill(){const n=Math.round(RN.W*RN.H/(RN.heavy?3800:9000));RN.drops=Array.from({length:n},()=>({x:Math.random()*(RN.W+90),y:Math.random()*RN.H,l:9+Math.random()*10,v:600+Math.random()*340,z:(Math.random()*3)|0}))}
function rnSize(){const cv=RN.cv,mv=$('mapV');if(!cv||!mv)return;const dpr=Math.min(2,window.devicePixelRatio||1);RN.W=mv.clientWidth;RN.H=mv.clientHeight;cv.width=Math.round(RN.W*dpr);cv.height=Math.round(RN.H*dpr);RN.cx=cv.getContext('2d');RN.cx.setTransform(dpr,0,0,dpr,0,0);rnFill()}
function rnTick(t){RN.raf=0;if(!RN.on)return;const mv=$('mapV');
  if(document.hidden||!mv.classList.contains('on')||!mv.clientWidth){RN.timer=setTimeout(()=>{RN.timer=0;rnKick()},600);return}
  if(mv.clientWidth!==RN.W||mv.clientHeight!==RN.H)rnSize();   // the map tab was hidden when the rain started, so it has no size yet
  const dt=Math.min(.05,(t-RN.t0)/1000||.016),cx=RN.cx,dark=mv.dataset.sd==='1';RN.t0=t;
  cx.clearRect(0,0,RN.W,RN.H);cx.lineCap='round';
  for(let b=0;b<3;b++){const k=.72+.14*b;cx.beginPath();
    for(const d of RN.drops){if(d.z!==b)continue;const vy=d.v*k*dt;d.y+=vy;d.x-=vy*.2;if(d.y>RN.H+20){d.y=-20;d.x=Math.random()*(RN.W+90)}if(d.x<-30)d.x+=RN.W+90;
      cx.moveTo(d.x,d.y);cx.lineTo(d.x+d.l*k*.2,d.y-d.l*k)}
    const a=.14+.1*b;cx.strokeStyle=dark?'rgba(200,216,240,'+a+')':'rgba(64,88,124,'+(a*1.35)+')';cx.lineWidth=.8+.35*b;cx.stroke()}
  RN.raf=requestAnimationFrame(rnTick)}
function rnKick(){if(!RN.on||RN.raf||RN.timer)return;RN.t0=performance.now();RN.raf=requestAnimationFrame(rnTick)}
function rnSet(on,heavy){const cv=RN.cv||(RN.cv=$('wxc'));if(!cv)return;
  if(on){if(!RN.cx||RN.heavy!==heavy){RN.heavy=heavy;rnSize()}RN.on=true;cv.style.opacity=1;rnKick()}
  else if(RN.on){RN.on=false;cv.style.opacity=0;setTimeout(()=>{if(!RN.on&&RN.cx)RN.cx.clearRect(0,0,RN.W,RN.H)},2300)}}
window.addEventListener('resize',()=>{if(RN.on)rnSize()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)rnKick()});
function fxDraw(S,ms){const el=$('skyfx');if(!el)return;
  let st='tint';try{st=ST.sun?rewCur('sky'):'tint'}catch(e){}if(!WXS[st])st='tint';
  if(!el.firstChild)el.innerHTML='<i class="wxm"></i><i class="wxh"></i><i class="wxo"></i>';
  el.dataset.ph=S.ph;const L=wxLayers(st,ms,S.ph),rm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  el.children[0].style.opacity=L.mist.toFixed(2);el.children[1].style.opacity=L.haze.toFixed(2);el.children[2].style.opacity=L.over.toFixed(2);
  rnSet(L.rain&&!rm,L.heavy);SUN.wx=wxText(st,ms)}
function skyPrev(id){const rain=id==='rain'||id==='monsoon'||id==='living',dk=id==='monsoon',
    bg=id==='haze'?'#f4d2b0':dk?'#56647a':rain?'#9fb3c8':id==='mist'?'#b9d9ea':'#a9d8f2';
  let b='';
  if(id==='mist')b='<ellipse cx="18" cy="48" rx="26" ry="8" fill="#fff" opacity=".7"/><ellipse cx="46" cy="40" rx="24" ry="7" fill="#fff" opacity=".55"/><ellipse cx="30" cy="58" rx="34" ry="8" fill="#fff" opacity=".8"/>';
  if(id==='haze')b='<ellipse cx="32" cy="70" rx="52" ry="40" fill="#ff9a5a" opacity=".55"/><circle cx="32" cy="46" r="7" fill="#ffe1a8" opacity=".9"/>';
  if(rain){let l='';for(let i=0;i<(dk?18:11);i++){const x=6+(i*13)%56,y=4+(i*17)%52;l+='<path d="M'+(x+2)+' '+y+'l-3 9" />'}
    b='<rect width="64" height="64" fill="#000" opacity="'+(dk?.18:.05)+'"/><g stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".75">'+l+'</g>'}
  if(id==='living')b=b+'<path d="M0 64L64 0V64z" fill="#f4d2b0" opacity=".55"/><ellipse cx="20" cy="54" rx="22" ry="6" fill="#fff" opacity=".6"/>';
  return'<svg class="rwsvg" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><defs><clipPath id="sk'+id+'"><rect width="64" height="64" rx="12"/></clipPath></defs><g clip-path="url(#sk'+id+')"><rect width="64" height="64" fill="'+bg+'"/>'+b+'</g></svg>'}

// ---------- 20. 3D terrain ----------
// Karnataka cut out as a floating slab, from a real elevation model (terrain.png, about 900 m cells), with the rivers drawn on it. It is
// drawn with WebGL and no libraries, lit by the real sun for the chosen time of day with cast shadows and shaded valleys, with your
// visited taluks painted on it. Works offline.
let M3EX=18;try{const e=+localStorage.getItem('explored-ka-3dex');if([5,11,18,28].includes(e))M3EX=e}catch(err){}
const M3={ftN:0,ftS:0,ftT:0,on:false,gl:null,P:null,W:null,yaw:0,pitch:.6,dist:1700,ex:M3EX,exA:M3EX,tiltY:0,tiltP:0,tY:0,tP:0,tiltOn:false,pin:null,dirty:false,ptrs:new Map(),peaks:[],busy:false,sway:false,t0:0,shDirty:false,shAt:0,tex:{},GX:200,GY:300,rivL:[]};
const M3_LON=[74,80.4],M3_LAT=[8,18.5],M3_CL=77.2,M3_CT=13.25,M3_KX=107.5,M3_KY=110.6,M3_SX=230,M3_SY=390;
// the 3D slab is cut to Karnataka, Tamil Nadu and Kerala together (south.json m3); Karnataka's outline is the fallback
let M3R=null;const m3Ring=()=>M3R||STATE;
// peaks outside Karnataka that mountains.json does not have
const M3_PX=[{n:'Doddabetta',l:[76.7377,11.4017]},{n:'Mukurthi',l:[76.527,11.3902]},{n:'Anamudi',l:[77.061,10.1693]},{n:'Chembra',l:[76.0865,11.5158]},{n:'Agasthyamala',l:[77.2427,8.6164]},{n:'Vellingiri',l:[76.694,10.99]}];
function sunDir(ms,la,lo){const d=sDays(ms),s=sSolar(d),H=SR*(280.16+360.9856235*d)+SR*lo-s.ra,phi=SR*la,
    alt=Math.asin(Math.sin(phi)*Math.sin(s.dec)+Math.cos(phi)*Math.cos(s.dec)*Math.cos(H)),az=Math.atan2(Math.sin(H),Math.cos(H)*Math.sin(phi)-Math.tan(s.dec)*Math.cos(phi));
  return[-Math.cos(alt)*Math.sin(az),Math.sin(alt),Math.cos(alt)*Math.cos(az)]}   // east, up, south (south is +z in the 3D world)
const m3cr=(a,b,c,d,t)=>b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));
function m3H(E,lon,lat){const gx=(lon-E.lon0)/E.step,gy=(lat-E.lat0)/E.step,ix=Math.floor(gx),iy=Math.floor(gy),tx=gx-ix,ty=gy-iy,g=(x,y)=>E.z[Math.max(0,Math.min(E.ny-1,y))*E.nx+Math.max(0,Math.min(E.nx-1,x))],r=[];
  for(let j=-1;j<=2;j++)r.push(m3cr(g(ix-1,iy+j),g(ix,iy+j),g(ix+1,iy+j),g(ix+2,iy+j),tx));return Math.max(0,m3cr(r[0],r[1],r[2],r[3],ty))}
// the elevation model is a PNG: red = high byte, green = low byte of the height in metres; the top row is the north edge
let M3T=null;
async function m3Terrain(){return M3T??=await m3TerrainLoad()}
async function m3TerrainLoad(){try{const im=new Image();im.src='terrain.png';await im.decode();const cv=document.createElement('canvas'),nx=cv.width=im.naturalWidth,ny=cv.height=im.naturalHeight,c=cv.getContext('2d',{willReadFrequently:true});c.drawImage(im,0,0);
    const d=c.getImageData(0,0,nx,ny).data,z=new Float32Array(nx*ny);for(let r=0;r<ny;r++)for(let q=0;q<nx;q++){const o=(r*nx+q)*4;z[(ny-1-r)*nx+q]=d[o]*256+d[o+1]}
    return{lon0:74,lat0:8,step:.008,nx,ny,z}}catch(e){return loadElev()}}   // the coarse 0.1 degree grid is the fallback
function m3Mesh(E,GX,GY){const nv=GX*GY,vb=new Float32Array(nv*7),H=new Float32Array(nv),dx=(M3_LON[1]-M3_LON[0])*M3_KX/(GX-1),dz=(M3_LAT[1]-M3_LAT[0])*M3_KY/(GY-1);let k=0;
  for(let j=0;j<GY;j++){const lat=M3_LAT[1]-(M3_LAT[1]-M3_LAT[0])*j/(GY-1);for(let i=0;i<GX;i++)H[j*GX+i]=m3H(E,M3_LON[0]+(M3_LON[1]-M3_LON[0])*i/(GX-1),lat)}
  for(let j=0;j<GY;j++){const lat=M3_LAT[1]-(M3_LAT[1]-M3_LAT[0])*j/(GY-1);
    for(let i=0;i<GX;i++){const lon=M3_LON[0]+(M3_LON[1]-M3_LON[0])*i/(GX-1),i0=Math.max(0,i-1),i1=Math.min(GX-1,i+1),j0=Math.max(0,j-1),j1=Math.min(GY-1,j+1);
      vb[k++]=(lon-M3_CL)*M3_KX;vb[k++]=H[j*GX+i];vb[k++]=-(lat-M3_CT)*M3_KY;vb[k++]=(H[j*GX+i1]-H[j*GX+i0])/((i1-i0)*dx);vb[k++]=(H[j1*GX+i]-H[j0*GX+i])/((j1-j0)*dz);vb[k++]=(lon-M3_LON[0])/(M3_LON[1]-M3_LON[0]);vb[k++]=(M3_LAT[1]-lat)/(M3_LAT[1]-M3_LAT[0])}}
  const big=nv>65000,ib=big?new Uint32Array((GX-1)*(GY-1)*6):new Uint16Array((GX-1)*(GY-1)*6);let q=0;
  for(let j=0;j<GY-1;j++)for(let i=0;i<GX-1;i++){const a=j*GX+i,b=a+1,c=a+GX,d=c+1;ib[q++]=a;ib[q++]=c;ib[q++]=b;ib[q++]=b;ib[q++]=c;ib[q++]=d}
  return{vb,ib,H,big}}
// a coarser grid used for the sun: heights for the shadows, and how sunk-in each spot is for the valley shading
function m3Grid(E){const nx=M3_SX,ny=M3_SY,H=new Float32Array(nx*ny),ao=new Uint8Array(nx*ny);
  for(let j=0;j<ny;j++){const lat=M3_LAT[1]-(M3_LAT[1]-M3_LAT[0])*j/(ny-1);for(let i=0;i<nx;i++)H[j*nx+i]=m3H(E,M3_LON[0]+(M3_LON[1]-M3_LON[0])*i/(nx-1),lat)}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){let s=0,n=0;for(let b=-6;b<=6;b+=3)for(let a=-6;a<=6;a+=3){s+=H[Math.min(ny-1,Math.max(0,j+b))*nx+Math.min(nx-1,Math.max(0,i+a))];n++}
    ao[j*nx+i]=Math.round(255*(1-Math.max(0,Math.min(1,(s/n-H[j*nx+i])/520))*.42))}
  M3.gH=H;M3.gAO=ao;M3.gData=new Uint8Array(nx*ny*4);M3.gdx=(M3_LON[1]-M3_LON[0])*M3_KX/(nx-1);M3.gdz=(M3_LAT[1]-M3_LAT[0])*M3_KY/(ny-1);M3.gx0=(M3_LON[0]-M3_CL)*M3_KX;M3.gz0=-(M3_LAT[1]-M3_CT)*M3_KY}
// the cut-out edge: a wall around the state outline, with earth-coloured layers, from the surface down to the base
function m3Walls(E){const R=m3Ring()[0],N=R.length,pts=R.map(p=>[(p[0]-M3_CL)*M3_KX,m3H(E,p[0],p[1]),-(p[1]-M3_CT)*M3_KY]);let A=0;
  for(let i=0;i<N-1;i++)A+=pts[i][0]*pts[i+1][2]-pts[i+1][0]*pts[i][2];const sg=A>0?1:-1,vb=new Float32Array((N-1)*4*6),ib=new Uint16Array((N-1)*6);let k=0,q=0;
  for(let i=0;i<N-1;i++){const a=pts[i],b=pts[i+1],ex=b[0]-a[0],ez=b[2]-a[2],l=Math.hypot(ex,ez)||1,nx=sg*ez/l,nz=-sg*ex/l,v0=i*4;
    for(const[p,t]of[[a,0],[b,0],[a,1],[b,1]]){vb[k++]=p[0];vb[k++]=p[1];vb[k++]=p[2];vb[k++]=t;vb[k++]=nx;vb[k++]=nz}
    ib[q++]=v0;ib[q++]=v0+2;ib[q++]=v0+1;ib[q++]=v0+1;ib[q++]=v0+2;ib[q++]=v0+3}
  return{vb,ib}}
const M3_VS=['attribute vec3 aP;','attribute vec2 aS;','attribute vec2 aUV;','uniform mat4 uM;','uniform float uEx;','uniform float uFN;','uniform float uFR;',
  'varying vec2 vUV;','varying float vH;','varying vec3 vN;','varying float vD;','varying float vSl;','varying float vW;',
  'void main(){vec3 p=vec3(aP.x,aP.y/1000.*uEx,aP.z);gl_Position=uM*vec4(p,1.);vUV=aUV;vH=aP.y;vSl=length(aS);vW=gl_Position.w;vN=normalize(vec3(-uEx*aS.x/1000.,1.,-uEx*aS.y/1000.));vD=clamp((gl_Position.w-uFN)/uFR,0.,1.);}'].join(' ');
const M3_FS=['precision mediump float;','varying vec2 vUV;','varying float vH;','varying vec3 vN;','varying float vD;','varying float vSl;','varying float vW;','uniform float uPx;',
  'uniform sampler2D uOv;','uniform sampler2D uMk;','uniform sampler2D uSh;','uniform sampler2D uNm;','uniform float uND;','uniform float uEf;','uniform vec3 uSun;','uniform vec3 uSC;','uniform vec3 uAm;','uniform vec3 uFog;','uniform float uCl;','uniform float uTm;','uniform float uMi;',
  'float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}','float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}','float fbm(vec2 p){float a=.5,v=0.;for(int i=0;i<4;i++){v+=a*vn(p);p*=2.03;a*=.5;}return v;}',
  'vec3 hy(float h){vec3 c=mix(vec3(.36,.55,.30),vec3(.62,.64,.38),smoothstep(0.,250.,h));c=mix(c,vec3(.70,.63,.43),smoothstep(250.,700.,h));c=mix(c,vec3(.55,.50,.36),smoothstep(700.,1200.,h));c=mix(c,vec3(.47,.56,.38),smoothstep(1300.,1900.,h));c=mix(c,vec3(.64,.62,.55),smoothstep(2100.,2600.,h));return c;}',
  'void main(){float m=texture2D(uMk,vUV).r;if(m<.45)discard;vec4 ov=texture2D(uOv,vUV);vec2 sa=texture2D(uSh,vUV).rg;vec3 b=hy(vH);b=mix(b,ov.rgb,ov.a);float bw=max(vSl,2.)*vW*uPx*1.1;float c1=1.-smoothstep(bw*.5,bw*1.3,abs(fract(vH/100.+.5)-.5)*100.);float c5=1.-smoothstep(bw*.7,bw*1.9,abs(fract(vH/500.+.5)-.5)*500.);b*=1.-clamp(c1*.13+c5*.2,0.,.32)*step(5.,vH)*(1.-smoothstep(25.,60.,bw))*(1.-vD);',
  'vec3 nn=normalize(vN);if(uND>.5){vec2 s=(texture2D(uNm,vUV).rg-.5)*2040.;nn=normalize(vec3(-uEf*s.x/1000.,1.,-uEf*s.y/1000.));}float l=max(dot(nn,uSun),0.)*sa.r;vec3 col=b*(uAm*sa.g+uSC*l);vec3 lit=min(vec3(1.),uAm+uSC*.9);if(uCl>.5){float n=fbm(vUV*vec2(48.,81.)+vec2(uTm*.006,uTm*.0025));float band=smoothstep(500.,1200.,vH)*(1.-smoothstep(2400.,2900.,vH));float cov=smoothstep(.56,.78,n)*(.3+.7*band);col*=1.-.3*cov;col=mix(col,lit*vec3(.96,.97,1.),cov*.82);float mi=uMi*(1.-smoothstep(120.,950.,vH))*(.55+.45*n);col=mix(col,lit*vec3(.9,.92,.96),mi*.75);}col=mix(col,uFog,vD*.92);gl_FragColor=vec4(col,1.);}'].join(' ');
const M3_WV=['attribute vec3 aW;','attribute float aT;','attribute vec2 aNm;','uniform mat4 uM;','uniform float uEx;','uniform float uBase;','uniform float uFN;','uniform float uFR;',
  'varying float vT;','varying vec3 vN;','varying float vD;','varying float vTop;',
  'void main(){float top=aW.y/1000.*uEx;vec3 p=vec3(aW.x,mix(top,uBase,aT),aW.z);gl_Position=uM*vec4(p,1.);vT=aT;vTop=top;vN=vec3(aNm.x,0.,aNm.y);vD=clamp((gl_Position.w-uFN)/uFR,0.,1.);}'].join(' ');
const M3_WF=['precision mediump float;','varying float vT;','varying vec3 vN;','varying float vD;','varying float vTop;','uniform vec3 uSun;','uniform vec3 uSC;','uniform vec3 uAm;','uniform vec3 uFog;',
  'void main(){float band=floor(vT*9.+vTop*.35);float a=mod(band,2.);vec3 c=mix(vec3(.62,.46,.32),vec3(.47,.35,.25),a);c=mix(c,vec3(.36,.28,.22),smoothstep(.55,1.,vT));if(vT<.02)c=vec3(.34,.52,.32);',
  'float l=max(dot(normalize(vN),uSun),0.);vec3 col=c*(uAm*.9+uSC*l);col=mix(col,uFog,vD*.92);gl_FragColor=vec4(col,1.);}'].join(' ');
const M3_QV='attribute vec2 aQ;uniform mat4 uM;uniform float uY;varying vec2 vQ;void main(){vQ=aQ;gl_Position=uM*vec4(aQ.x,uY,aQ.y,1.);}';
const M3_QF='precision mediump float;varying vec2 vQ;void main(){vec2 q=vQ/vec2(300.,430.);float a=smoothstep(1.,.15,length(q))*.4;gl_FragColor=vec4(0.,0.,0.,a);}';
function m3Mul(a,b){const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o}
function m3Persp(fov,asp,n,f){const t=1/Math.tan(fov/2),o=new Float32Array(16);o[0]=t/asp;o[5]=t;o[10]=(f+n)/(n-f);o[11]=-1;o[14]=2*f*n/(n-f);return o}
function m3Look(e,c,u){let z=[e[0]-c[0],e[1]-c[1],e[2]-c[2]],l=Math.hypot(...z);z=z.map(v=>v/l);let x=[u[1]*z[2]-u[2]*z[1],u[2]*z[0]-u[0]*z[2],u[0]*z[1]-u[1]*z[0]];l=Math.hypot(...x);x=x.map(v=>v/l);
  const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]],o=new Float32Array(16);
  o[0]=x[0];o[1]=y[0];o[2]=z[0];o[4]=x[1];o[5]=y[1];o[6]=z[1];o[8]=x[2];o[9]=y[2];o[10]=z[2];o[12]=-(x[0]*e[0]+x[1]*e[1]+x[2]*e[2]);o[13]=-(y[0]*e[0]+y[1]*e[1]+y[2]*e[2]);o[14]=-(z[0]*e[0]+z[1]*e[1]+z[2]*e[2]);o[15]=1;return o}
const m3Base=()=>-(2.5+M3.exA*.45);
const M3_ZMIN=25;   // closest zoom, km from the target
// move the map under a finger: dx, dy in screen pixels
function m3Pan(dx,dy){if(M3.vp){M3.yaw+=dx*.005;M3.vlp=Math.max(-.7,Math.min(.35,(M3.vlp||0)+dy*.004));return}   // in a viewpoint one finger looks around
  const r=$('m3W').getBoundingClientRect(),sc=.966*M3.dist/Math.max(200,r.height),sy=Math.max(.35,Math.sin(M3.pitch)),cy=Math.cos(M3.yaw),sn=Math.sin(M3.yaw);
  M3.cx=(M3.cx||0)-cy*dx*sc-sn*dy*sc/sy;M3.cz=(M3.cz||0)+sn*dx*sc-cy*dy*sc/sy;
  M3.cx=Math.max(-420,Math.min(420,M3.cx));M3.cz=Math.max(-640,Math.min(640,M3.cz));M3.sway=false}
// zoom by a factor, towards a ground point if given
function m3Zoom(f,pt){if(M3.vp)return;const nd=Math.max(M3_ZMIN,Math.min(2600,M3.dist*f)),k=1-nd/M3.dist;if(pt){M3.cx=(M3.cx||0)+(pt.x-(M3.cx||0))*k;M3.cz=(M3.cz||0)+(pt.z-(M3.cz||0))*k}M3.dist=nd;M3.sway=false;m3Kick()}
function m3Cam(yaw,pitch){if(M3.vp){const cv=M3.cv,asp=cv.width/Math.max(1,cv.height),v=M3.vp,lp=M3.vlp||0,e=[v.x,v.h/1000*M3.exA+1.2,v.z],d=[-Math.sin(yaw)*Math.cos(lp),Math.sin(lp),-Math.cos(yaw)*Math.cos(lp)];   // standing on a summit, looking around
    M3.eye=e;M3.tgt=[e[0]+d[0]*20,e[1]+d[1]*20,e[2]+d[2]*20];M3.asp=asp;return m3Mul(m3Persp(.9,asp,.25,4000),m3Look(e,M3.tgt,[0,1,0]))}
  const cv=M3.cv,asp=cv.width/Math.max(1,cv.height),cp=Math.cos(pitch),ty=M3.exA*.2,tx=M3.cx||0,tz=M3.cz||0,
    e=[tx+Math.sin(yaw)*cp*M3.dist,Math.sin(pitch)*M3.dist+ty,tz+Math.cos(yaw)*cp*M3.dist];M3.eye=e;M3.tgt=[tx,ty,tz];M3.asp=asp;
  return m3Mul(m3Persp(.9,asp,Math.max(.6,Math.min(8,M3.dist*.03)),4000),m3Look(e,M3.tgt,[0,1,0]))}
function m3Prog(gl,vs,fs,attrs){const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o},p=gl.createProgram();
  gl.attachShader(p,mk(gl.VERTEX_SHADER,vs));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,fs));attrs.forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error('link');return p}
function m3Tex(gl,src,w,h){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);if(w)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,src);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
// the flat map becomes two textures: rivers, your visited taluks and the boundary lines; and a mask of the state outline
// the trip planner's route (start and stops in order) and your GPS trails, for drawing on the terrain
function m3Route(){try{const p=tpPlan();if(!p)return null;const pts=[p.days[0].legs[0].from];p.days.forEach(d=>d.legs.forEach(l=>pts.push(l.to)));return pts}catch(e){return null}}
function m3Trails(){const L=[];try{for(const t of TRK)if(t.p&&t.p.length>1)L.push(t.p)}catch(e){}try{if(LIVE&&LIVE.st&&LIVE.st.pts.length>1)L.push(LIVE.st.pts)}catch(e){}return L}
function m3Paint(){const W=1600,H=Math.round(W*(M3_LAT[1]-M3_LAT[0])/(M3_LON[1]-M3_LON[0])*(M3_KY/M3_KX)),
    px=(lo,la)=>[(lo-M3_LON[0])/(M3_LON[1]-M3_LON[0])*W,(M3_LAT[1]-la)/(M3_LAT[1]-M3_LAT[0])*H],
    path=(c,rs)=>{c.beginPath();for(const r of rs){r.forEach((p,i)=>{const q=px(p[0],p[1]);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.closePath()}},
    ov=document.createElement('canvas'),mk=document.createElement('canvas');ov.width=W;ov.height=H;mk.width=768;mk.height=Math.round(768*H/W);
  const c=ov.getContext('2d'),m=mk.getContext('2d');m.fillStyle='#000';m.fillRect(0,0,mk.width,mk.height);m.save();m.scale(mk.width/W,mk.width/W);m.fillStyle='#fff';path(m,m3Ring());m.fill();m.restore();
  const tc={};for(const id in V){const e=V[id];if(id[0]==='v'&&e.tk)tc[e.tk]=(tc[e.tk]||0)+1}
  let col='#14b8a6';try{col=KT.cur().g2||col}catch(e){}
  if(M3LY.forests){c.fillStyle='rgba(28,98,48,.62)';for(const f of M3.fo||[]){path(c,f.r);c.fill('evenodd')}if(OSM)for(const r of OSM.forests){path(c,[r]);c.fill()}}
  if(OSM&&M3LY.parks){c.fillStyle='rgba(163,230,53,.28)';c.strokeStyle='#a3e635';c.lineWidth=2.4;c.setLineDash([9,6]);for(const p of OSM.parks){path(c,p.r);c.fill('evenodd');c.stroke()}c.setLineDash([])}
  if(M3LY.vis)for(const t of [...T,...SXT]){const f=V[t.id]?1:t.nv?Math.min(1,(tc[t.id]||0)/t.nv*6):0;if(f>0){path(c,t.r);c.globalAlpha=Math.min(.95,.62+f*.33);c.fillStyle=col;c.fill('evenodd');c.globalAlpha=1}}
  c.lineJoin='round';if(M3LY.borders){c.strokeStyle='rgba(255,255,255,.2)';c.lineWidth=.8;for(const t of [...T,...SXT]){path(c,t.r);c.stroke()}
  c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=1.8;for(const d of [...D,...SXD]){path(c,d.r);c.stroke()}}
  c.strokeStyle='#ffd25e';c.lineWidth=6;for(const t of [...T,...SXT])if(M3LY.vis&&(V[t.id]||tc[t.id])){path(c,t.r);c.stroke()}
  c.lineCap='round';c.lineJoin='round';
  for(const r of M3LY.rivers&&M3.riv||[]){const w=r.km>=300?2.6:r.km>=120?1.9:r.km>=40?1.3:.85,a=r.km>=300?.95:r.km>=120?.9:r.km>=40?.75:.55;c.strokeStyle='rgba(88,178,248,'+a+')';c.lineWidth=w;
    for(const l of r.l){c.beginPath();l.forEach((p,i)=>{const q=px(p[0],p[1]);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.stroke()}}
  try{if(BASE&&BASE.lk){c.fillStyle='rgba(56,150,230,.85)';for(const l of BASE.lk)if(l.r){path(c,l.r);c.fill('evenodd')}}}catch(e){}
  if(M3.trk!==false){c.lineCap='round';c.lineJoin='round';for(const l of m3Trails()){c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=11;c.beginPath();l.forEach((p,i)=>{const q=px(p[0],p[1]);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.stroke();c.strokeStyle='#ff3d7f';c.lineWidth=6.5;c.stroke()}}
  {const R=m3Route();if(R&&R.length>1){c.lineCap='round';c.lineJoin='round';c.strokeStyle='rgba(20,20,20,.6)';c.lineWidth=15;c.beginPath();R.forEach((p,i)=>{const q=px(p.ll[0],p.ll[1]);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.stroke();c.strokeStyle='#ffb020';c.lineWidth=9;c.stroke();
    for(const p of R){const q=px(p.ll[0],p.ll[1]);c.fillStyle='#fff';c.beginPath();c.arc(q[0],q[1],7,0,7);c.fill();c.fillStyle='#e8590c';c.beginPath();c.arc(q[0],q[1],4.5,0,7);c.fill()}}}
  if(M3LY.ways){const line=(ls,col,w,dash)=>{c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash||[]);for(const l of ls){c.beginPath();l.forEach((p,i)=>{const q=px(p[0],p[1]);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.stroke()}};
    if(OSM){line(OSM.rail,'rgba(30,30,40,.95)',3);line(OSM.rail,'#fff',1.4,[7,7])}
    if(BASE&&BASE.nh){const nh=BASE.nh.flatMap(r=>r.l);line(nh,'rgba(70,30,5,.85)',4.4);line(nh,'#f97316',2.6)}c.setLineDash([])}
  return{ov,mk}}
// cast shadows and soft penumbra: march from every point towards the sun and see how far it clears the terrain in between
function m3Shadow(){const nx=M3_SX,ny=M3_SY,L=M3.sun,hh=Math.hypot(L[0],L[2]),D=M3.gData,AO=M3.gAO;M3.shDirty=false;M3.shAt=performance.now();
  const dark=(M3.S&&M3.S.ph==='night')||L[1]<.05||hh<1e-3;
  const ex=M3.ex/1000,ux=L[0]/hh,uz=L[2]/hh,rise=L[1]/hh,st=3.2,H=M3.gH,x0=M3.gx0,z0=M3.gz0,dx=M3.gdx,dz=M3.gdz;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=j*nx+i;let s=255;
    if(!dark){const x=x0+i*dx,z=z0+j*dz,y0=H[k]*ex+.15;let mc=9;
      for(let q=1;q<=38;q++){const gi=(x+ux*q*st-x0)/dx,gj=(z+uz*q*st-z0)/dz;if(gi<0||gj<0||gi>=nx-1||gj>=ny-1)break;
        const i0=gi|0,j0=gj|0,fx=gi-i0,fy=gj-j0,a=H[j0*nx+i0],b=H[j0*nx+i0+1],c=H[(j0+1)*nx+i0],d=H[(j0+1)*nx+i0+1],ty=((a+(b-a)*fx)*(1-fy)+(c+(d-c)*fx)*fy)*ex,cl=y0+rise*q*st-ty;
        if(cl<mc)mc=cl;if(mc<-1.6)break}
      const t=Math.max(0,Math.min(1,(mc+.5)/1.7));s=Math.round(255*t*t*(3-2*t))}
    D[k*4]=s;D[k*4+1]=AO[k];D[k*4+2]=0;D[k*4+3]=255}
  const gl=M3.gl;gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,M3.tex.sh);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,nx,ny,gl.RGBA,gl.UNSIGNED_BYTE,D)}
function m3Peaks(E){return(window.__m3p||[]).map(p=>({n:p.n,el:p.el,x:(p.l[0]-M3_CL)*M3_KX,y:m3H(E,p.l[0],p.l[1]),z:-(p.l[1]-M3_CT)*M3_KY}))}
// the big named rivers get a label, set where the longest stretch of the river is
function m3RiverLabels(E,rv){const by={},km={};for(const r of rv)if(typeof RIVER_NAMES!=='undefined'&&RIVER_NAMES.includes(r.n)&&r.km>=60){km[r.n]=Math.max(km[r.n]||0,r.km);for(const l of r.l)if(l.length>6&&(!by[r.n]||l.length>by[r.n].length))by[r.n]=l}
  return Object.entries(by).sort((a,b)=>km[b[0]]-km[a[0]]).map(([n,l])=>{const p=l[l.length>>1];return{n,x:(p[0]-M3_CL)*M3_KX,y:m3H(E,p[0],p[1]),z:-(p[1]-M3_CT)*M3_KY}})}
function m3Light(){const lc=sunLoc(),ms=sunNow(),S=sunPhase(ms,lc.la,lc.lo),d=sunDir(ms,lc.la,lc.lo),nt=S.ph==='night',p=S.ph;
  const sc=nt?[.4,.48,.7]:p==='golden'?[1,.68,.4]:p==='dawn'?[.95,.6,.6]:p==='dusk'?[.85,.45,.6]:p==='morning'?[1,.88,.7]:[1,.95,.88],
    am=nt?[.62,.68,.88]:p==='day'?[.42,.46,.52]:p==='golden'?[.52,.46,.42]:[.46,.44,.48],
    fog={day:[.78,.87,.93],morning:[.96,.88,.74],golden:[.97,.74,.5],dawn:[.93,.74,.8],dusk:[.58,.42,.64],night:[.04,.07,.15]}[p];
  const up=Math.max(.0,d[1]),k=nt?1:Math.min(1,.25+up*2.2);
  {const L=nt?[-.4,.8,-.3]:[d[0],Math.max(d[1],.3),d[2]],n=Math.hypot(L[0],L[1],L[2]);M3.sun=L.map(v=>v/n)}   // keep the light high enough that hills always read
  M3.sc=sc.map(v=>v*Math.max(k,.62)*.95);M3.am=am;M3.fog=fog;M3.S=S;M3.shDirty=true;
  $('m3W').style.background=SKYG[p];$('m3N').textContent=SKYN[p]+' · '+sunFmt(ms)+(SUN.over!=null?' (preview)':'');
  const mins=SUN.over!=null?SUN.over:Math.round((ms-istStart(ms))/6e4);$('m3S').value=mins;$('m3T').textContent=sunFmt(istStart(ms)+mins*6e4);$('m3Live').disabled=SUN.over==null}
// fit the whole state between the chip at the top and the buttons at the bottom, whatever the screen's shape
function m3Frame(){const cv=M3.cv;if(!cv||!M3.E)return;const h=$('m3W').clientHeight||1,asp=cv.width/Math.max(1,cv.height),th=Math.tan(.45),top=1-2*52/h,bot=-1+2*82/h,
    pts=m3Ring()[0].filter((p,i)=>i%3===0).map(p=>[(p[0]-M3_CL)*M3_KX,m3H(M3.E,p[0],p[1])/1000*M3.ex,-(p[1]-M3_CT)*M3_KY]),exA=M3.exA;
  M3.yaw=0;M3.pitch=asp<.9?.95:.65;M3.dist=1700;M3.cx=M3.cz=0;M3.exA=M3.ex;
  for(let k=0;k<9;k++){const m=m3Cam(0,M3.pitch);let x0=9,x1=-9,y0=9,y1=-9;
    for(const[x,y,z]of pts){const w=m[3]*x+m[7]*y+m[11]*z+m[15],a=(m[0]*x+m[4]*y+m[8]*z+m[12])/w,b=(m[1]*x+m[5]*y+m[9]*z+m[13])/w;x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}
    M3.cx+=(x0+x1)/2*M3.dist*th*asp;M3.cz-=((y0+y1)/2-(top+bot)/2)*M3.dist*th/Math.sin(M3.pitch);
    M3.dist=Math.max(300,Math.min(2600,M3.dist*Math.max((x1-x0)/1.92,(y1-y0)/(top-bot))))}
  M3.exA=exA}
function m3More(o){$('m3More').hidden=!o;$('m3Mo').setAttribute('aria-expanded',String(o));if(o){$('m3Key').hidden=true;$('m3Kb').setAttribute('aria-expanded','false');$('m3Ly').hidden=true;$('m3Lb').setAttribute('aria-expanded','false')}m3Kick()}
function m3Size(){const cv=M3.cv,w=$('m3W'),dpr=Math.min(M3.ql==='smooth'?1.25:2,window.devicePixelRatio||1),W=Math.max(2,Math.round(w.clientWidth*dpr)),H=Math.max(2,Math.round(w.clientHeight*dpr));
  if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;M3.lb.width=W;M3.lb.height=H;if(M3.gl)M3.gl.viewport(0,0,W,H)}}
function m3Bind(gl,buf,spec,stride){gl.bindBuffer(gl.ARRAY_BUFFER,buf);for(const[loc,sz,off]of spec){gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,sz,gl.FLOAT,false,stride,off*4)}}
function m3Draw(now){if(!M3.on||!M3.gl)return;m3Size();m3VpBtn();const gl=M3.gl;
  if(M3.ql==='detail'&&M3.qAuto&&M3.ftN<40){const t=performance.now();if(M3.ftT){M3.ftN++;if(M3.ftN>6)M3.ftS+=t-M3.ftT}M3.ftT=t;if(M3.ftN===40&&M3.ftS/34>45)setTimeout(()=>m3SetQ('smooth',true),0)}let anim=false;
  if(Math.abs(M3.exA-M3.ex)>.02){M3.exA+=(M3.ex-M3.exA)*.13;anim=true}else M3.exA=M3.ex;
  if(Math.abs(M3.tY-M3.tiltY)>.002||Math.abs(M3.tP-M3.tiltP)>.002){M3.tiltY+=(M3.tY-M3.tiltY)*.18;M3.tiltP+=(M3.tP-M3.tiltP)*.18;anim=true}
  if(M3.shDirty){if(performance.now()-M3.shAt>110)m3Shadow();else setTimeout(m3Kick,120)}
  let yaw=M3.yaw,swaying=false;if(M3.sway){const t=performance.now()-M3.t0;if(t<9000){yaw+=Math.sin(t/1500)*.2*Math.exp(-t/4200);swaying=true}else M3.sway=false}
  const mat=m3Cam(yaw+M3.tiltY,Math.max(.2,Math.min(1.45,M3.pitch+M3.tiltP))),base=m3Base(),EX=M3.exA;
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.useProgram(M3.Q);gl.enableVertexAttribArray(0);gl.disableVertexAttribArray(1);gl.disableVertexAttribArray(2);m3Bind(gl,M3.qb,[[0,2,0]],8);gl.uniformMatrix4fv(M3.uQ.uM,false,mat);gl.uniform1f(M3.uQ.uY,base-9);
  gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.disable(gl.BLEND);
  gl.useProgram(M3.P);for(let i=0;i<3;i++)gl.enableVertexAttribArray(i);m3Bind(gl,M3.vbT,[[0,3,0],[1,2,3],[2,2,5]],28);
  gl.uniformMatrix4fv(M3.uT.uM,false,mat);gl.uniform1f(M3.uT.uEx,EX);gl.uniform1f(M3.uT.uEf,EX);gl.uniform1f(M3.uT.uPx,2*Math.tan(.45)/M3.cv.height);gl.uniform1f(M3.uT.uFN,M3.vp?70:M3.dist*.9);gl.uniform1f(M3.uT.uFR,M3.vp?320:M3.dist*1.5);
  gl.uniform3fv(M3.uT.uSun,M3.sun);gl.uniform3fv(M3.uT.uSC,M3.sc);gl.uniform3fv(M3.uT.uAm,M3.am);gl.uniform3fv(M3.uT.uFog,M3.fog);
  {const on=M3.clouds!==false;let mi=0;if(on){const ms=sunNow(),m=(ms-istStart(ms))/6e4;mi=m<300||m>660?0:m<360?(m-300)/60:m<480?1:1-(m-480)/180}gl.uniform1f(M3.uT.uCl,on?1:0);gl.uniform1f(M3.uT.uTm,performance.now()/1000);gl.uniform1f(M3.uT.uMi,mi)}   // clouds over the ghats, mist in the valleys around sunrise
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,M3.tex.ov);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,M3.tex.mk);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,M3.tex.sh);if(M3.nmOn){gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,M3.tex.nm)}
  gl.uniform1i(M3.uT.uOv,0);gl.uniform1i(M3.uT.uMk,1);gl.uniform1i(M3.uT.uSh,2);gl.uniform1i(M3.uT.uNm,3);gl.uniform1f(M3.uT.uND,M3.nmOn?1:0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,M3.ibT);gl.drawElements(gl.TRIANGLES,M3.nT,M3.big?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT,0);
  gl.useProgram(M3.W);gl.disableVertexAttribArray(2);gl.enableVertexAttribArray(2);m3Bind(gl,M3.vbW,[[0,3,0],[1,1,3],[2,2,4]],24);
  gl.uniformMatrix4fv(M3.uW.uM,false,mat);gl.uniform1f(M3.uW.uEx,EX);gl.uniform1f(M3.uW.uBase,base);gl.uniform1f(M3.uW.uFN,M3.dist*.9);gl.uniform1f(M3.uW.uFR,M3.dist*1.5);
  gl.uniform3fv(M3.uW.uSun,M3.sun);gl.uniform3fv(M3.uW.uSC,M3.sc);gl.uniform3fv(M3.uW.uAm,M3.am);gl.uniform3fv(M3.uW.uFog,M3.fog);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,M3.ibW);gl.drawElements(gl.TRIANGLES,M3.nW,gl.UNSIGNED_SHORT,0);
  // peak pins, river names
  const c=M3.lb.getContext('2d'),W=M3.lb.width,H=M3.lb.height,dpr=W/$('m3W').clientWidth,dark=M3.S&&M3.S.ph==='night',used=[];c.clearRect(0,0,W,H);c.lineJoin='round';c.textAlign='left';
  const pr=(x,y,z)=>{const cx=mat[0]*x+mat[4]*y+mat[8]*z+mat[12],cy=mat[1]*x+mat[5]*y+mat[9]*z+mat[13],cw=mat[3]*x+mat[7]*y+mat[11]*z+mat[15];return cw<=0?null:[(cx/cw*.5+.5)*W,(1-(cy/cw*.5+.5))*H]};
  const bar=($('m3W').querySelector('.m3b').offsetHeight+16)*dpr;used.push([0,0,205*dpr,(M3.pin||!$('m3P').hidden?88:46)*dpr],[W-62*dpr,0,W,62*dpr],[0,H-bar,W,H]);
  const free=(x0,y0,x1,y1)=>{if(x0<2*dpr||x1>W-2*dpr||y0<0||y1>H||used.some(u=>x0<u[2]&&x1>u[0]&&y0<u[3]&&y1>u[1]))return false;used.push([x0,y0,x1,y1]);return true};
  const far=M3.dist>700,hh=8*dpr;let n=0;
  const said=new Set();   // names already on screen, so a town does not repeat its district or taluk
  M3.hits=[];c.font='700 '+(12.5*dpr)+'px Inter,sans-serif';   // hills first, so their names win the space over towns and taluks
  const hillMk=(a,p)=>{if(a[0]<0||a[0]>W||a[1]<0||a[1]>H)return;c.fillStyle=dark?'#fde68a':'#7c4a03';c.strokeStyle=dark?'rgba(5,10,25,.8)':'rgba(255,255,255,.9)';c.lineWidth=1.2*dpr;const r=4*dpr;c.beginPath();c.moveTo(a[0],a[1]-r);c.lineTo(a[0]+r*.9,a[1]+r*.6);c.lineTo(a[0]-r*.9,a[1]+r*.6);c.closePath();c.fill();c.stroke();M3.hits.push([a[0]/dpr,a[1]/dpr,p])};   // every hill keeps a small triangle even when its name has no room
  for(const p of M3LY.peaks?M3.peaks:[]){const y=p.y/1000*EX,a=pr(p.x,y,p.z),b=pr(p.x,y+(M3.vp?2.5:Math.max(16+EX*.4,M3.dist*.032)),p.z);if(!a||!b)continue;
    if(far&&n>=(M3LY.names?10:14)){hillMk(a,p);continue}
    const lab=p.el&&M3.dist<900?p.n+' · '+p.el.toLocaleString()+' m':p.n,tw=c.measureText(lab).width,s=b[0]+9*dpr+tw>W-4*dpr?-1:1;   // name to the left of the pin when the right has no room
    if(!free(s>0?b[0]-4*dpr:b[0]-9*dpr-tw,b[1]-hh,s>0?b[0]+9*dpr+tw:b[0]+4*dpr,b[1]+hh)){hillMk(a,p);continue}n++;M3.hits.push([b[0]/dpr,b[1]/dpr,p]);
    c.strokeStyle=dark?'rgba(255,255,255,.6)':'rgba(20,35,30,.65)';c.lineWidth=1.2*dpr;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();
    c.textAlign=s>0?'left':'right';c.fillStyle=dark?'#fff':'#1b2b25';c.beginPath();c.arc(b[0],b[1],2.6*dpr,0,7);c.fill();c.lineWidth=3*dpr;c.strokeStyle=dark?'rgba(5,10,25,.75)':'rgba(255,255,255,.88)';c.strokeText(lab,b[0]+6*dpr*s,b[1]+4*dpr);c.fillText(lab,b[0]+6*dpr*s,b[1]+4*dpr)}
  if(M3LY.names&&!M3.vp){const mark=q=>{const a=pr(q.x,q.y/1000*EX+1.5,q.z);if(a)used.push([a[0]-5*dpr,a[1]-5*dpr,a[0]+5*dpr,a[1]+5*dpr])};   // names keep clear of your dots
    if(M3LY.vis)for(const q of M3.vis||[])mark(q);if(M3.me)mark(M3.me);c.textAlign='center';c.font='800 '+(11*dpr)+'px Inter,sans-serif';
    for(const q of m3Names(M3.dist<420)){const a=pr(q.x,q.y/1000*EX+2,q.z);if(!a)continue;const w=c.measureText(q.n).width/2+4*dpr;const dy=[0,14,-14].find(d=>free(a[0]-w,a[1]+d*dpr-hh,a[0]+w,a[1]+d*dpr+hh));if(dy===undefined)continue;const y=a[1]+(dy+4)*dpr;
      c.lineWidth=3.5*dpr;c.strokeStyle=dark?'rgba(5,10,25,.85)':'rgba(255,255,255,.92)';said.add(q.n);c.strokeText(q.n,a[0],y);c.fillStyle=q.done?(dark?'#ffd25e':'#c2560a'):(dark?'#e8eefc':'#23332d');c.fillText(q.n,a[0],y)}}
  c.font='600 '+(11.5*dpr)+'px Inter,sans-serif';

  if(OSM){c.textAlign='center';
    const spot=(q,col,fill)=>{if(said.has(q.n))return;const a=pr(q.x,q.y/1000*EX+1.5,q.z);if(!a||a[0]<0||a[0]>W||a[1]<0||a[1]>H||used.some(u=>a[0]>u[0]&&a[0]<u[2]&&a[1]>u[1]&&a[1]<u[3]))return;   // never a dot on top of a name
      const w=c.measureText(q.n).width/2+3*dpr,y=a[1]-11*dpr,named=free(a[0]-w,y-hh,a[0]+w,y+hh);if(!named&&far)return;
      c.fillStyle=fill;c.strokeStyle=dark?'#050a19':'#fff';c.lineWidth=1.2*dpr;c.beginPath();c.arc(a[0],a[1],2.8*dpr,0,7);c.fill();c.stroke();M3.hits.push([a[0]/dpr,a[1]/dpr,q]);
      if(!named)return;c.lineWidth=3*dpr;c.strokeStyle=dark?'rgba(5,10,25,.85)':'rgba(255,255,255,.92)';c.strokeText(q.n,a[0],y+4*dpr);c.fillStyle=col;c.fillText(q.n,a[0],y+4*dpr)};
    c.font='600 '+(10.5*dpr)+'px Inter,sans-serif';
    if(M3LY.parks&&M3.dist<700)for(const q of m3OsmPts('parks'))spot(q,dark?'#bef264':'#3f6212','#84cc16');
    let towns=0;if(M3LY.towns)for(const q of m3OsmPts('towns')){if(far&&!q.c)continue;if(M3.dist>330&&towns>=35)break;towns++;spot(q,dark?'#f1f5f9':'#1f2937',dark?'#f1f5f9':'#374151')}
    c.font='600 '+(11.5*dpr)+'px Inter,sans-serif'}
  c.font='italic 600 '+(11*dpr)+'px Inter,sans-serif';c.textAlign='center';n=0;
  for(const r of M3LY.rivers?M3.rivL:[]){if(far&&n>=(M3LY.names?2:4))break;const a=pr(r.x,r.y/1000*EX+.6,r.z);if(!a)continue;const w=c.measureText(r.n).width/2+4*dpr;if(!free(a[0]-w,a[1]-hh,a[0]+w,a[1]+hh))continue;n++;
    c.lineWidth=3*dpr;c.strokeStyle=dark?'rgba(5,10,25,.8)':'rgba(255,255,255,.9)';c.strokeText(r.n,a[0],a[1]);c.fillStyle=dark?'#8fd0ff':'#1d6fb3';c.fillText(r.n,a[0],a[1])}
  const dot=(q,fill,edge,rad)=>{const a=pr(q.x,q.y/1000*EX+1.5,q.z);if(!a)return;c.fillStyle=fill;c.strokeStyle=edge;c.lineWidth=1.5*dpr;c.beginPath();c.arc(a[0],a[1],rad*dpr,0,7);c.fill();c.stroke();return a};
  if(M3LY.vis)for(const q of M3.vis||[]){const a=dot(q,'#ffd25e','#5b3b00',3.8);if(a)M3.hits.push([a[0]/dpr,a[1]/dpr,q])}
  {const near=M3.dist<460,names=[];
    for(const k of M3LY.p){const col=m3LyCol(k);for(const q of m3LyPts(k)){const a=dot(q,col,q.done?'#ffd25e':'#fff',near?(q.done?5.5:4.5):(q.done?4.2:3));if(!a)continue;M3.hits.push([a[0]/dpr,a[1]/dpr,q]);if(near)names.push([a,q.n])}}
    c.font='600 '+(11*dpr)+'px Inter,sans-serif';c.textAlign='center';
    for(const[a,nm]of names){const w=c.measureText(nm).width/2+3*dpr,y=a[1]-12*dpr;if(!free(a[0]-w,y-hh,a[0]+w,y+hh))continue;c.lineWidth=3*dpr;c.strokeStyle=dark?'rgba(5,10,25,.8)':'rgba(255,255,255,.9)';c.strokeText(nm,a[0],y+4*dpr);c.fillStyle=dark?'#fff':'#1b2b25';c.fillText(nm,a[0],y+4*dpr)}}
  if(M3.me){const a=pr(M3.me.x,M3.me.y/1000*EX+1.5,M3.me.z);if(a){c.fillStyle='rgba(37,99,235,.25)';c.beginPath();c.arc(a[0],a[1],13*dpr,0,7);c.fill();dot(M3.me,'#2563eb','#fff',6)}}
  if(M3.pin){const q=M3.pin,a=pr(q.x,q.y/1000*EX,q.z),b=pr(q.x,q.y/1000*EX+14+EX*.3,q.z);if(a&&b){c.strokeStyle='#fff';c.lineWidth=1.6*dpr;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.fillStyle='#ef4444';c.strokeStyle='#fff';c.lineWidth=2*dpr;c.beginPath();c.arc(b[0],b[1],5*dpr,0,7);c.fill();c.stroke()}}
  if(swaying||M3.shDirty||anim)m3Kick()}
const m3Kick=()=>{if(M3.q)return;M3.q=true;requestAnimationFrame(t=>{M3.q=false;m3Draw(t)})};   // at most one draw queued per frame
// Smooth uses a lighter mesh and fewer pixels, Detailed a finer mesh where 32-bit indices exist. The first run picks one from the phone, and
// switches to Smooth by itself if the first frames are slow. Your own choice is remembered.
function m3QDef(){let q=null;try{q=localStorage.getItem('explored-ka-3dq')}catch(e){}M3.qAuto=!(q==='smooth'||q==='detail');if(!M3.qAuto)return q;return((navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=3)?'smooth':'detail'}
function m3Dims(E){if(M3.ql==='detail'&&M3.u32&&E.step<.05){M3.GX=300;M3.GY=520}else{M3.GX=190;M3.GY=330}}
function m3MeshGL(gl,E){const me=m3Mesh(E,M3.GX,M3.GY);if(M3.vbT)gl.deleteBuffer(M3.vbT);if(M3.ibT)gl.deleteBuffer(M3.ibT);
  M3.vbT=M3.mkb(gl.ARRAY_BUFFER,me.vb);M3.ibT=M3.mkb(gl.ELEMENT_ARRAY_BUFFER,me.ib);M3.nT=me.ib.length;M3.big=me.big}
async function m3SetQ(q,auto){if(M3.ql===q||!M3.gl)return;M3.ql=q;if(!auto){M3.qAuto=false;try{localStorage.setItem('explored-ka-3dq',q)}catch(e){}}
  $('m3Ld').hidden=false;await new Promise(r=>setTimeout(r,60));try{m3Dims(M3.E);m3MeshGL(M3.gl,M3.E);M3.cv.width=1;m3Size();M3.gl.viewport(0,0,M3.cv.width,M3.cv.height)}catch(e){}
  $('m3Ld').hidden=true;$('m3Q').textContent=q==='smooth'?'Smooth':'Detailed';M3.shDirty=true;m3Kick();toast(auto?'Switched to Smooth 3D to keep it fluid. Change it under More.':(q==='smooth'?'Smooth 3D: lighter and faster':'Detailed 3D: finer hills'))}
$('m3Q').addEventListener('click',()=>m3SetQ(M3.ql==='smooth'?'detail':'smooth'));
async function m3Init(){
  if(!M3R){try{M3R=(await getJSON('south.json')).m3||null}catch(e){}}
  try{M3.fo=(await getJSON('forests.json')).filter(f=>f.r&&f.a>=.3)}catch(e){M3.fo=[]}   // forests of all three states paint the land green
  const E=await m3Terrain();if(!E||!E.z){M3T=null;throw new Error('no elevation')}
  const cv=M3.cv=$('m3c');M3.lb=$('m3l');M3.ql=m3QDef();$('m3Q').textContent=M3.ql==='smooth'?'Smooth':'Detailed';
  const gl=cv.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:false})||cv.getContext('experimental-webgl');if(!gl)throw new Error('no webgl');
  M3.u32=!!gl.getExtension('OES_element_index_uint');m3Dims(E);
  M3.P=m3Prog(gl,M3_VS,M3_FS,['aP','aS','aUV']);M3.Q=m3Prog(gl,M3_QV,M3_QF,['aQ']);M3.uQ={uM:gl.getUniformLocation(M3.Q,'uM'),uY:gl.getUniformLocation(M3.Q,'uY')};M3.qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,M3.qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-340,-470,340,-470,-340,470,340,470]),gl.STATIC_DRAW);M3.W=m3Prog(gl,M3_WV,M3_WF,['aW','aT','aNm']);
  const wl=m3Walls(E),mkb=(t,d)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW);return b};M3.mkb=mkb;m3MeshGL(gl,E);
  M3.vbW=mkb(gl.ARRAY_BUFFER,wl.vb);M3.ibW=mkb(gl.ELEMENT_ARRAY_BUFFER,wl.ib);M3.nW=wl.ib.length;
  m3Grid(E);gl.activeTexture(gl.TEXTURE2);M3.tex.sh=m3Tex(gl,null,M3_SX,M3_SY);
  // ridge and valley detail: slopes from a 450 m height grid (terrnrm.jpg), so mountains stay sharp on a light mesh
  try{const im=new Image();im.src='terrnrm.jpg';await im.decode();if(gl.getParameter(gl.MAX_TEXTURE_SIZE)>=Math.max(im.naturalWidth,im.naturalHeight)){gl.activeTexture(gl.TEXTURE3);M3.tex.nm=m3Tex(gl,im);M3.nmOn=1}}catch(e){M3.nmOn=0}
  const loc=(P,names)=>{const o={};for(const n of names)o[n]=gl.getUniformLocation(P,n);return o};
  M3.uT=loc(M3.P,['uM','uEx','uFN','uFR','uSun','uSC','uAm','uFog','uOv','uMk','uSh','uPx','uNm','uND','uEf','uCl','uTm','uMi']);M3.uW=loc(M3.W,['uM','uEx','uBase','uFN','uFR','uSun','uSC','uAm','uFog']);
  gl.enable(gl.DEPTH_TEST);M3.gl=gl;M3.E=E;
  try{const hl=await khlLoad(),hh=KHL.hh||{};   // every hill from Hills near me, tallest first, so the highest show when zoomed out
    window.__m3p=hl.map(h=>({n:h.n,l:h.ll,el:hh[h.n]})).sort((x,y)=>(y.el||0)-(x.el||0))}catch(e){window.__m3p=M3_PX.slice()}
  try{M3.riv=await getJSON('rivers.json');M3.rivL=m3RiverLabels(E,M3.riv)}catch(e){M3.riv=[]}
  M3.peaks=m3Peaks(E)}
function m3Textures(){const gl=M3.gl,p=m3Paint();gl.activeTexture(gl.TEXTURE0);if(M3.tex.ov)gl.deleteTexture(M3.tex.ov);M3.tex.ov=m3Tex(gl,p.ov);gl.activeTexture(gl.TEXTURE1);if(M3.tex.mk)gl.deleteTexture(M3.tex.mk);M3.tex.mk=m3Tex(gl,p.mk)}
async function m3Open(f){if(M3.busy||needPro(false,'The 3D map'))return;f=f&&f.lon!=null?f:null;if(!D.length){toast('The map is still loading');return}M3.busy=true;
  try{$('m3').hidden=false;if(!M3.on)navOpen('m3',()=>m3Close(true));M3.on=true;M3.ftN=0;M3.ftS=0;M3.ftT=0;if(!M3.gl){$('m3Ld').hidden=false;await new Promise(r=>setTimeout(r,50));await m3Init()}
    $('m3Ex').querySelectorAll('button').forEach(x=>x.classList.toggle('on',+x.dataset.ex===M3.ex));M3.exA=Math.max(.4,M3.ex*.08);M3.pin=null;$('m3P').hidden=true;M3.cx=M3.cz=0;M3.yaw=0;M3.pitch=.6;M3.dist=1700;
    if(f){M3.cx=(f.lon-M3_CL)*M3_KX;M3.cz=-(f.lat-M3_CT)*M3_KY;M3.dist=330;M3.pitch=.5;const el=f.el||Math.round(m3H(M3.E,f.lon,f.lat));M3.pin={x:M3.cx,z:M3.cz,y:el};$('m3P').textContent=f.n+' · '+el.toLocaleString()+' m';$('m3P').hidden=false}
    m3Size();M3PTS={};m3More(false);m3LyOpen(false);if(!f)m3Frame();m3Textures();if(m3OsmOn())osmLoad().then(()=>{if(M3.on){m3Textures();m3Kick()}}).catch(()=>{});m3Light();M3.gl.viewport(0,0,M3.cv.width,M3.cv.height);M3.sway=!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);M3.t0=performance.now();m3Kick();$('m3Ld').hidden=true;M3.cmpStart&&M3.cmpStart();
    m3FlyStop();M3.me=null;M3.vis=[];m3Visits();navigator.permissions?.query({name:'geolocation'}).then(r=>{if(r.state==='granted')m3Locate(false)}).catch(()=>{})}
  catch(e){$('m3Ld').hidden=true;M3.on=false;$('m3').hidden=true;try{navClose('m3',false)}catch(err){}toast('3D needs WebGL, which this browser does not offer')}
  M3.busy=false}
// route and height: the planned trip drawn on the terrain, framed in view, with a height profile along it
function m3Profile(){const box=$('m3Prof'),R=m3Route();if(!box)return;
  if(!R||R.length<2){box.hidden=false;box.innerHTML='<button class="px" data-x aria-label="Close">✕</button><b>No trip yet</b><br><small>Plan one in Trail kit > Trip planner, or tap "Ready-made: Bengaluru → Ooty" there.</small>';box.querySelector('[data-x]').onclick=()=>box.hidden=true;return}
  const S=[];let km=0;
  for(let i=1;i<R.length;i++){const a=R[i-1].ll,b=R[i].ll,d=dkm(a,b),n=Math.max(1,Math.ceil(d));for(let k=(i===1?0:1);k<=n;k++){const t=k/n,lo=a[0]+(b[0]-a[0])*t,la=a[1]+(b[1]-a[1])*t;S.push({km:km+d*t,h:m3H(M3.E,lo,la),lo,la})}km+=d}
  const sm=S.map((p,i)=>{let a=0,n=0;for(let k=Math.max(0,i-4);k<=Math.min(S.length-1,i+4);k++){a+=S[k].h;n++}return a/n});   // smoothed over about 8 km, so small bumps do not add up
  let up=0,dn=0,mx=S[0];for(let i=1;i<S.length;i++){const d=sm[i]-sm[i-1];if(d>0)up+=d;else dn-=d;if(S[i].h>mx.h)mx=S[i]}
  const W=340,H=96,hm=Math.max(...S.map(x=>x.h)),hl=Math.min(...S.map(x=>x.h)),y=h=>H-6-(h-hl)/Math.max(1,hm-hl)*(H-20),x=k=>k/km*W;
  const line=S.map((p,i)=>(i?'L':'M')+x(p.km).toFixed(1)+' '+y(p.h).toFixed(1)).join('');
  let ac=0;const stops=R.map((p,i)=>{if(i)ac+=dkm(R[i-1].ll,p.ll);return`<circle cx="${x(ac).toFixed(1)}" cy="${y(m3H(M3.E,p.ll[0],p.ll[1])).toFixed(1)}" r="3.2" fill="#e8590c" stroke="#fff" stroke-width="1"/>`}).join('');
  const nr=(p=>{let b=null,bd=1e9;for(const q of window.__m3p||[]){const d=dkm(q.l,[p.lo,p.la]);if(d<bd){bd=d;b=q}}return b&&bd<8?' near '+b.n:''})(mx);
  box.hidden=false;box.innerHTML=`<button class="px" data-x aria-label="Close">✕</button><b>${esc(TP.name)}</b> · about ${Math.round(km)} km in a straight line<br><small>Highest ${Math.round(mx.h).toLocaleString()} m${esc(nr)} · about ${(Math.round(up/50)*50).toLocaleString()} m of climbing</small>
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Height along the route"><path d="${line}L${W} ${H}L0 ${H}Z" fill="rgba(255,176,32,.28)"/><path d="${line}" fill="none" stroke="#ffb020" stroke-width="2"/>${stops}<text x="2" y="11" fill="#fff" font-size="10">${Math.round(hm).toLocaleString()} m</text><text x="2" y="${H-2}" fill="#fff" font-size="10">${Math.round(hl).toLocaleString()} m</text></svg>`;
  box.querySelector('[data-x]').onclick=()=>box.hidden=true;
  // frame the whole route
  let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const p of R){const X=(p.ll[0]-M3_CL)*M3_KX,Z=-(p.ll[1]-M3_CT)*M3_KY;x0=Math.min(x0,X);x1=Math.max(x1,X);z0=Math.min(z0,Z);z1=Math.max(z1,Z)}
  M3.cx=(x0+x1)/2;M3.cz=(z0+z1)/2+Math.max(20,(z1-z0)*.12);M3.dist=Math.max(260,Math.min(2600,Math.max(x1-x0,z1-z0)*1.6));M3.pitch=.75;m3Kick()}
// viewpoint: stand on the tapped spot or hill and look at the horizon, with peak names around you
function m3View(on){const q=M3.pin||M3.me;if(on&&q){M3.vp={x:q.x,z:q.z,h:q.y||0};M3.vlp=-.08;M3.sway=false;$('m3P').hidden=true;toast('Drag to look around. Tap Leave to go back.')}else M3.vp=null;m3VpBtn();m3Kick()}
function m3VpBtn(){const b=$('m3Vp');if(!b)return;b.hidden=!(M3.vp||M3.pin||M3.me);b.textContent=M3.vp?'Leave':'Stand here';b.classList.toggle('on',!!M3.vp)}
function m3Close(fp){if(!M3.on)return;m3FlyStop();if(M3.cmpStop)M3.cmpStop();if(M3.tiltOn&&M3.tiltOff)M3.tiltOff();navClose('m3',fp===true);M3.on=false;$('m3').hidden=true}
$('m3Btn').addEventListener('click',()=>{try{skyMenu(false)}catch(e){}});$('m3Btn').addEventListener('click',m3Open);
{const b=$('m3Here');if(b)b.addEventListener('click',()=>{if(view.w<320){const[lo,la]=L(view.x+view.w/2,view.y+view.h/2);m3Open({lon:lo,lat:la,n:'This spot'})}else m3Open()})}   // 3D of what the map shows
{const b=$('m3Rt');if(b)b.addEventListener('click',()=>{try{m3Textures();m3Profile()}catch(e){}});
 const t=$('m3Trk');if(t)t.addEventListener('click',()=>{M3.trk=M3.trk===false;t.setAttribute('aria-pressed',String(M3.trk!==false));try{m3Textures();m3Kick()}catch(e){}})}
setInterval(()=>{try{if(M3.on&&M3.gl&&M3.sun&&!M3.busy&&LIVE&&M3.trk!==false){m3Textures();m3Kick()}}catch(e){}},15000);   // a live GPS trail grows on the terrain while you drive$('m3X').onclick=()=>m3Close();
$('m3Ex').addEventListener('click',e=>{const b=e.target.closest('[data-ex]');if(!b)return;M3.ex=+b.dataset.ex;try{localStorage.setItem('explored-ka-3dex',String(M3.ex))}catch(err){}$('m3Ex').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));M3.shDirty=true;m3Kick()});
$('m3S').oninput=e=>{SUN.over=+e.target.value;sunApply();m3Light();m3Kick()};
$('m3Live').onclick=()=>{SUN.over=null;sunApply();m3Light();m3Kick()};
{const w=$('m3W');
  w.addEventListener('pointerdown',e=>{if(e.target.closest('.m3b,.m3key,button'))return;try{w.setPointerCapture(e.pointerId)}catch(err){}M3.ptrs.set(e.pointerId,[e.clientX,e.clientY]);M3.sway=false});
  w.addEventListener('pointermove',e=>{const p=M3.ptrs.get(e.pointerId);if(!p)return;const n=[e.clientX,e.clientY];
    // one finger drags the map like any map app; two fingers pinch to zoom, twist to turn and slide up or down to tilt
    if(M3.ptrs.size===1){m3Pan(n[0]-p[0],n[1]-p[1])}
    else if(M3.ptrs.size===2){const o=[...M3.ptrs.entries()].find(([k])=>k!==e.pointerId)[1],d0=Math.hypot(p[0]-o[0],p[1]-o[1]),d1=Math.hypot(n[0]-o[0],n[1]-o[1]);
      if(d0>8&&d1>8){M3.dist=Math.max(M3_ZMIN,Math.min(2600,M3.dist*d0/d1));
        let da=Math.atan2(n[1]-o[1],n[0]-o[0])-Math.atan2(p[1]-o[1],p[0]-o[0]);if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;
        if(Math.abs(da)<.3){if(M3.cmpOn&&Math.abs(da)>.01){M3.cmpStop();toast('Compass off. Tap Compass to turn it on again')}M3.yaw-=da}
        M3.pitch=Math.max(.22,Math.min(1.45,M3.pitch+(n[1]-p[1])*.0035))}}
    M3.ptrs.set(e.pointerId,n);m3Kick()});
  const up=e=>{M3.ptrs.delete(e.pointerId)};w.addEventListener('pointerup',up);w.addEventListener('pointercancel',up);
  w.addEventListener('wheel',e=>{if(e.target.closest('.m3key'))return;e.preventDefault();M3.sway=false;M3.dist=Math.max(M3_ZMIN,Math.min(2600,M3.dist*Math.exp(e.deltaY*.0012)));m3Kick()},{passive:false});
  function m3Home(){M3.vp=null;m3Frame();M3.sway=false;M3.pin=null;$('m3P').hidden=true;m3Kick()}
  $('m3Rs').addEventListener('click',m3Home);
  $('m3Mo').onclick=()=>m3More($('m3More').hidden);
  $('m3Zi').onclick=()=>m3Zoom(.55);$('m3Zo').onclick=()=>m3Zoom(1.8);
  $('m3Vp').onclick=()=>m3View(!M3.vp);
  $('m3Cld').onclick=()=>{M3.clouds=M3.clouds===false;$('m3Cld').setAttribute('aria-pressed',String(M3.clouds!==false));m3Kick()};
  setInterval(()=>{if(M3.on&&M3.gl&&M3.sun&&M3.fog&&M3.uT&&!M3.busy&&M3.clouds!==false&&!document.hidden)m3Kick()},110);   // clouds drift slowly
  w.addEventListener('pointerdown',e=>{if(e.target.tagName==='CANVAS'){m3LyOpen(false);m3More(false);$('m3Key').hidden=true;$('m3Kb').setAttribute('aria-expanded','false')}});
  $('m3Kb').addEventListener('click',()=>{const k=$('m3Key'),o=k.hidden;if(o){m3More(false);m3LyOpen(false)}k.hidden=!o;$('m3Kb').setAttribute('aria-expanded',o?'true':'false')});
  window.addEventListener('resize',()=>{if(M3.on)m3Kick()})}

// tap the terrain to read its height: cast a ray from the camera and find where it meets the ground
function m3Pick(cx,cy){const r=$('m3W').getBoundingClientRect(),nx=(cx-r.left)/r.width*2-1,ny=1-(cy-r.top)/r.height*2,e=M3.eye,t=M3.tgt,th=Math.tan(.45);
  let f=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],l=Math.hypot(...f);f=f.map(v=>v/l);let rt=[-f[2],0,f[0]];l=Math.hypot(...rt);rt=rt.map(v=>v/l);
  const up=[rt[1]*f[2]-rt[2]*f[1],rt[2]*f[0]-rt[0]*f[2],rt[0]*f[1]-rt[1]*f[0]];
  let d=[f[0]+rt[0]*nx*th*M3.asp+up[0]*ny*th,f[1]+rt[1]*nx*th*M3.asp+up[1]*ny*th,f[2]+rt[2]*nx*th*M3.asp+up[2]*ny*th];l=Math.hypot(...d);d=d.map(v=>v/l);
  const gh=(x,z)=>{const gi=(x-M3.gx0)/M3.gdx,gj=(z-M3.gz0)/M3.gdz;if(gi<0||gj<0||gi>=M3_SX-1||gj>=M3_SY-1)return null;const i0=gi|0,j0=gj|0,fx=gi-i0,fy=gj-j0,H=M3.gH,a=H[j0*M3_SX+i0],b=H[j0*M3_SX+i0+1],c=H[(j0+1)*M3_SX+i0],q=H[(j0+1)*M3_SX+i0+1];return((a+(b-a)*fx)*(1-fy)+(c+(q-c)*fx)*fy)*M3.exA/1000};
  const at=s=>[e[0]+d[0]*s,e[1]+d[1]*s,e[2]+d[2]*s];let prev=null;
  for(let s=Math.max(1,Math.min(60,M3.dist*.1));s<3600;s+=Math.max(.5,Math.min(3,M3.dist*.006))){const p=at(s),g=gh(p[0],p[2]);if(g==null){prev=null;continue}
    if(p[1]<=g){let lo=prev==null?s-3:prev,hi=s;for(let i=0;i<14;i++){const m=(lo+hi)/2,q=at(m),gg=gh(q[0],q[2]);if(gg!=null&&q[1]<=gg)hi=m;else lo=m}const q=at(hi);return{lon:M3_CL+q[0]/M3_KX,lat:M3_CT-q[2]/M3_KY,x:q[0],z:q[2]}}
    prev=s}
  return null}
// the river nearest a spot on the ground, if one is close enough to mean it: [name, length, distance in km, lon, lat]
function m3NearRiver(lon,lat){const kx=Math.cos(lat*Math.PI/180)*111.2,ky=111.2,lim=Math.max(1.6,M3.dist/190);let best=null,bd=lim;
  for(const r of M3.riv||[]){for(const l of r.l){for(let i=0;i<l.length;i++){const ax=(l[i][0]-lon)*kx,ay=(l[i][1]-lat)*ky;let d;
      if(i<l.length-1){const bx=(l[i+1][0]-lon)*kx,by=(l[i+1][1]-lat)*ky,dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy,t=L?Math.max(0,Math.min(1,-(ax*dx+ay*dy)/L)):0;d=Math.hypot(ax+t*dx,ay+t*dy)}else d=Math.hypot(ax,ay);
      if(d<bd){bd=d;best=[r.n,r.km,d,l[i][0],l[i][1]]}}}}
  return best}
function m3Tap(cx,cy){if(m3Hit(cx,cy))return;const p=m3Pick(cx,cy);if(!p){M3.pin=null;$('m3P').hidden=true;m3Kick();return}
  const rv=m3NearRiver(p.lon,p.lat);
  if(rv){const hm=Math.round(m3H(M3.E,rv[3],rv[4]));M3.pin={x:(rv[3]-M3_CL)*M3_KX,z:-(rv[4]-M3_CT)*M3_KY,y:hm};const el=$('m3P');el.textContent=rv[0]+' · river'+(rv[1]?' · '+Math.round(rv[1]).toLocaleString()+' km':'')+' · '+hm.toLocaleString()+' m here';el.hidden=false;m3Kick();return}
  const u=hit(T,p.lon,p.lat);if(!u){M3.pin=null;$('m3P').hidden=true;m3Kick();return}
  const hm=Math.round(m3H(M3.E,p.lon,p.lat)),dt=u.dt?', '+(LANG==='kn'?u.dt:u.dt)+' district':'';M3.pin={x:p.x,z:p.z,y:hm};
  const el=$('m3P');el.textContent=hm.toLocaleString()+' m · '+nm(u)+' taluk'+dt;el.hidden=false;m3Kick()}
{const w=$('m3W');let d0=null;
  w.addEventListener('pointerdown',e=>{if(!e.target.closest('.m3b,.m3key,button'))d0={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId}});
  let lt=null;w.addEventListener('pointerup',e=>{if(d0&&d0.id===e.pointerId&&Math.hypot(e.clientX-d0.x,e.clientY-d0.y)<7&&performance.now()-d0.t<450&&M3.ptrs.size<=1){const now=performance.now();
    if(lt&&now-lt.t<350&&Math.hypot(e.clientX-lt.x,e.clientY-lt.y)<40){lt=null;m3Zoom(.45,m3Pick(e.clientX,e.clientY))}   // double tap: zoom in on that spot
    else{lt={t:now,x:e.clientX,y:e.clientY};m3Tap(e.clientX,e.clientY)}}d0=null})}
// ---------- 3D extras: where you are, your visits, a fly-over and a picture ----------
let M3FLY=0;
const m3XZ=(lon,lat)=>({x:(lon-M3_CL)*M3_KX,z:-(lat-M3_CT)*M3_KY,y:Math.round(m3H(M3.E,lon,lat))||0,lon,lat});
const m3Say=t=>{const el=$('m3P');el.textContent=t;el.hidden=false};
// named places first, then every other village, ward or taluk you marked
async function m3Visits(){try{await Promise.all([...new Set(Object.keys(V).filter(i=>i[0]==='v').map(i=>V[i].tk))].filter(Boolean).map(t=>loadTile(t)))}catch(e){}
  const out=[],seen=new Set(),add=(ll,n)=>{if(!ll)return;const k=ll[0].toFixed(2)+','+ll[1].toFixed(2);if(seen.has(k))return;seen.add(k);out.push({...m3XZ(ll[0],ll[1]),n})};
  for(const p of UNIQ)if(p.it.ll&&itemDone(p.it))add(p.it.ll,p.it.n);
  for(const k in V){const u=byId[k];if(u&&u.l)add(u.l,nm(u))}
  M3.vis=out;m3Kick()}
function m3Locate(go){if(!navigator.geolocation){if(go)toast('This device does not share its location');return}
  navigator.geolocation.getCurrentPosition(p=>{if(!M3.on)return;const lon=p.coords.longitude,lat=p.coords.latitude;
    if(lon<M3_LON[0]||lon>M3_LON[1]||lat<M3_LAT[0]||lat>M3_LAT[1]){if(go)toast('You are outside Karnataka, Tamil Nadu and Kerala');return}
    M3.me=m3XZ(lon,lat);if(go){m3FlyStop();M3.sway=false;M3.cx=M3.me.x;M3.cz=M3.me.z;M3.dist=330;M3.pin=null;m3Say('You are here · '+M3.me.y.toLocaleString()+' m')}m3Kick()},
    ()=>{if(go)toast('Could not get your location')},{enableHighAccuracy:true,timeout:10000,maximumAge:60000})}
function m3FlyStop(){if(!M3FLY)return;cancelAnimationFrame(M3FLY);M3FLY=0;$('m3Fly').textContent='Fly over'}
function m3Fly(){if(M3FLY){m3FlyStop();return}
  const pts=(M3.vis||[]).slice(),km=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
  if(pts.length<2){toast('Mark at least two places to fly over them');return}
  // up to ten stops, south to north by the nearest next one, skipping places within 25 km of the last
  let cur=pts.reduce((a,b)=>b.z>a.z?b:a),rest=pts.filter(p=>p!==cur);const path=[cur];
  while(path.length<10){const far=rest.filter(p=>km(p,cur)>25);if(!far.length)break;cur=far.reduce((a,b)=>km(b,cur)<km(a,cur)?b:a);path.push(cur);rest=rest.filter(p=>p!==cur)}
  if(path.length<2){toast('Your places are all close together');return}
  if(M3.cmpOn&&M3.cmpStop)M3.cmpStop();M3.sway=false;M3.pin=null;$('m3P').hidden=true;$('m3Fly').textContent='Stop';
  const LEG=3200,from={x:M3.cx,z:M3.cz,d:M3.dist};let t0=0,shown=-1;
  const step=now=>{if(!M3.on){m3FlyStop();return}t0=t0||now;const t=(now-t0)/LEG,i=Math.floor(t);
    if(i>=path.length){m3FlyStop();M3.pin=null;$('m3P').hidden=true;m3Frame();m3Kick();return}
    const a=i?path[i-1]:from,b=path[i],f=Math.min(1,(t-i)/.7),e=f<.5?2*f*f:1-Math.pow(2-2*f,2)/2;
    M3.cx=a.x+(b.x-a.x)*e;M3.cz=a.z+(b.z-a.z)*e;M3.pitch=.55;M3.yaw+=.0018;
    M3.dist=i?240+Math.sin(Math.PI*e)*Math.min(520,km(a,b)*1.4):from.d+(240-from.d)*e;
    if(f>=1&&shown!==i){shown=i;M3.pin={x:b.x,z:b.z,y:b.y};m3Say(b.n+' · '+(i+1)+' of '+path.length)}
    m3Kick();M3FLY=requestAnimationFrame(step)};
  M3FLY=requestAnimationFrame(step)}
// a tapped peak or visit: its name, its height and how far it is
function m3Hit(cx,cy){const r=$('m3W').getBoundingClientRect(),x=cx-r.left,y=cy-r.top;let best=null,bd=22;
  for(const h of M3.hits||[]){const d=Math.hypot(h[0]-x,h[1]-y);if(d<bd){bd=d;best=h[2]}}
  if(!best)return false;const lon=M3_CL+best.x/M3_KX,lat=M3_CT-best.z/M3_KY,o=nearOrigin(),km=dkm(o.ll,[lon,lat]);
  M3.pin={x:best.x,z:best.z,y:best.y};m3Say(best.n+' · '+Math.round(best.y).toLocaleString()+' m · '+(km<10?km.toFixed(1):Math.round(km))+' km from '+o.name+(best.done?' · visited':''));m3Kick();return true}
async function m3Photo(){if(!M3.on||!M3.gl)return;m3Draw(performance.now());   // draw and copy in the same turn, or the 3D canvas reads back empty
  const c=M3.cv,W=c.width,H=c.height,bar=Math.round(W*.11),o=document.createElement('canvas');o.width=W;o.height=H+bar;const x=o.getContext('2d'),night=M3.S&&M3.S.ph==='night',g=x.createLinearGradient(0,0,W,H);
  g.addColorStop(0,night?'#0b1633':'#2b9bd6');g.addColorStop(1,night?'#1d2a55':'#7fd0f2');x.fillStyle=g;x.fillRect(0,0,W,H);x.drawImage(c,0,0);x.drawImage(M3.lb,0,0,W,H);
  x.fillStyle='#0b4f45';x.fillRect(0,H,W,bar);x.fillStyle='#fff';x.textBaseline='middle';x.font='800 '+Math.round(bar*.34)+'px Outfit,Inter,sans-serif';x.fillText('Explored Karnataka',bar*.3,H+bar/2);
  x.textAlign='right';x.font='600 '+Math.round(bar*.27)+'px Inter,sans-serif';x.fillText(stats().dists.size+' of '+D.length+' districts explored',W-bar*.3,H+bar/2);
  const file=await new Promise(r=>o.toBlob(b=>r(b&&new File([b],'karnataka-3d.png',{type:'image/png'})),'image/png'));
  if(!file){toast('Could not make the picture');return}
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]})}catch(e){if(e.name!=='AbortError')toast('Sharing failed')}}
  else{const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('3D view saved as a picture')}}
$('m3Me').onclick=()=>m3Locate(true);$('m3Fly').onclick=m3Fly;$('m3Pho').onclick=m3Photo;
$('m3W').addEventListener('pointerdown',e=>{if(!e.target.closest('button'))m3FlyStop()});$('m3W').addEventListener('wheel',m3FlyStop,{passive:true});$('m3Rs').addEventListener('click',m3FlyStop);
// ---------- 3D layers: the flat map's place themes, and what is drawn on the land ----------
const M3LK='explored-ka-3dly',M3LY={lv2:true,p:[],towns:false,forests:true,parks:false,ways:false,names:true,vis:true,peaks:true,rivers:true,borders:true};
try{const a=JSON.parse(localStorage.getItem(M3LK));if(a){if(Array.isArray(a.p))M3LY.p=a.p.filter(k=>COLS[k]);for(const k of ['towns','forests','parks','ways','names','vis','peaks','rivers','borders'])if(typeof a[k]==='boolean')M3LY[k]=a[k];if(!a.lv2)M3LY.forests=true}}catch(e){}   // forests turn on once for everyone with the landscape update
const m3LyName=k=>k==='rivers'?'River spots':k==='hills'?'Hill towns':COLS[k].title.split(/[,&]/)[0].trim(),m3LyCol=k=>'hsl('+(SCH[k]??260)+' 78% 56%)',m3LyDone=k=>COLS[k].items.filter(itemDone).length;
let M3PTS={};
// ---------- OpenStreetMap layers for 3D: towns, forests, parks, highways and rail ----------
// osm.json holds whole numbers of 1/10,000 degree, each the step from the point before
let OSM=null,OSMP=null;
const osmLoad=()=>OSMP??=getJSON('osm.json').then(j=>{const un=a=>{let x=0,y=0;const r=[];for(let i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];r.push([x/1e4,y/1e4])}return r};
  return OSM={towns:j.towns.map(([n,k,x,y,c])=>({n,k,c,l:[x/1e4,y/1e4]})),parks:j.parks.map(p=>({n:p.n,k:p.k,l:p.l,r:p.r.map(un)})),forests:j.forests.map(un),rail:j.rail.map(un)}}).catch(e=>{OSMP=null;throw e});
const M3OSM=['towns','forests','parks','ways'],m3OsmOn=()=>M3OSM.some(k=>M3LY[k]);
const m3OsmPts=k=>M3PTS['#'+k]??=OSM[k].map(q=>({...m3XZ(q.l[0],q.l[1]),n:LANG==='kn'&&q.k?q.k:q.n,c:q.c}));
// district names, or taluk names once you are close; the ones you have been to are in gold
const m3Names=close=>M3PTS[close?'#t':'#d']??=(()=>{const s=stats(),seen=close?s.tt:s.dists;return(close?[...T,...SXT]:[...D,...SXD]).filter(u=>u.l).map(u=>({...m3XZ(u.l[0],u.l[1]),n:nm(u),done:seen.has(close?u.id:u.n)}))})();   // taluks point to their district by name
const m3LyPts=k=>M3PTS[k]??=COLS[k].items.filter(it=>it.ll).map(it=>({...m3XZ(it.ll[0],it.ll[1]),n:it.n,done:itemDone(it)}));
function m3LyDraw(){const chip=(attr,on,dot,name,count)=>'<button '+attr+' aria-pressed="'+on+'"><i style="background:'+dot+'"></i><span>'+esc(name)+'</span>'+(count?'<small>'+count+'</small>':'')+'</button>';
  const el=$('m3Ly'),at=[...el.querySelectorAll('.m3lg')].map(g=>g.scrollLeft);
  el.innerHTML='<div class="m3lg m3pls">'+Object.keys(COLS).map(k=>chip('data-p="'+k+'"',M3LY.p.includes(k),m3LyCol(k),m3LyName(k),m3LyDone(k)+'/'+COLS[k].items.length)).join('')+'</div><div class="m3lg m3ons">'+(M3LY.p.length?'<button id="m3LyX">Clear places</button>':'')
    +[['towns','Towns','#f1f5f9'],['forests','Forests','#22c55e'],['parks','Parks','#a3e635'],['ways','Highways & rail','#f97316'],['names','District names','#e2e8f0'],['vis','My visits','#ffd25e'],['peaks','Peak names','#fff'],['rivers','Rivers','#58b2f8'],['borders','Borders','#94a3b8']].map(([k,n,c])=>chip((k==='vis'?'id="m3Vis" ':'')+'data-m="'+k+'"',M3LY[k],c,n)).join('')+'</div>';
  el.querySelectorAll('.m3lg').forEach((g,i)=>g.scrollLeft=at[i]||0)}
function m3LyOpen(o){if(o){m3More(false);$('m3Key').hidden=true;$('m3Kb').setAttribute('aria-expanded','false');m3LyDraw()}$('m3Ly').hidden=!o;$('m3Lb').setAttribute('aria-expanded',String(o))}
$('m3Lb').onclick=()=>m3LyOpen($('m3Ly').hidden);
$('m3Ly').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
  if(b.id==='m3LyX'){M3LY.p=[];$('m3P').hidden=true}
  else if(b.dataset.p){const k=b.dataset.p,i=M3LY.p.indexOf(k);M3.pin=null;if(i<0){M3LY.p.push(k);m3Say(m3LyName(k)+' · '+m3LyDone(k)+' of '+COLS[k].items.length+' visited')}else{M3LY.p.splice(i,1);$('m3P').hidden=true}}
  else{const k=b.dataset.m;M3LY[k]=!M3LY[k];
    if(M3LY[k]&&M3OSM.includes(k)){try{await osmLoad()}catch(x){M3LY[k]=false;toast('This layer needs signal the first time')}}
    if(k!=='peaks'&&k!=='names'&&k!=='towns'&&M3.gl)m3Textures()}   // lines on the land are painted into the texture
  try{localStorage.setItem(M3LK,JSON.stringify(M3LY))}catch(x){}m3LyDraw();m3Kick()});
$('m3Ly').addEventListener('wheel',e=>{const g=e.target.closest('.m3lg');if(g){g.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
// the 3D map turns with the phone: what is ahead of you is at the top. Camera yaw 0 looks north, so yaw = -heading.
{let head=null,got=false,tm=0;
  const ori=e=>{let h=null;
    if(typeof e.webkitCompassHeading==='number'&&!isNaN(e.webkitCompassHeading))h=e.webkitCompassHeading;
    else if(e.alpha!=null&&(e.type==='deviceorientationabsolute'||e.absolute===true))h=((360-e.alpha)+((screen.orientation&&screen.orientation.angle)||0)+360)%360;
    if(h==null||!M3.cmpOn)return;got=true;
    head=head==null?h:(head+(((h-head+540)%360)-180)*.25+360)%360;
    if(M3.ptrs.size)return;const yaw=-head*Math.PI/180;
    if(Math.abs(Math.atan2(Math.sin(yaw-M3.yaw),Math.cos(yaw-M3.yaw)))<.01)return;   // under half a degree: do not redraw
    M3.yaw=yaw;M3.sway=false;m3Kick()};
  const off=()=>{M3.cmpOn=false;removeEventListener('deviceorientationabsolute',ori,true);removeEventListener('deviceorientation',ori,true);clearTimeout(tm);head=null;const b=$('m3Cmp');b.classList.remove('on');b.setAttribute('aria-pressed','false')};
  // quiet: started by opening the map, so a phone without a compass says nothing
  const on=async quiet=>{const D0=window.DeviceOrientationEvent,ask=D0&&typeof D0.requestPermission==='function';
    if(ask){if(quiet)return;let r='';try{r=await D0.requestPermission()}catch(e){}if(r!=='granted'){toast('The compass needs motion access. You can allow it in the browser settings');return}}
    if(!M3.on||M3.cmpOn)return;if(M3.tiltOn&&M3.tiltOff)M3.tiltOff();
    M3.cmpOn=true;got=false;head=null;const b=$('m3Cmp');b.classList.add('on');b.setAttribute('aria-pressed','true');
    addEventListener('deviceorientationabsolute',ori,true);addEventListener('deviceorientation',ori,true);
    if(!quiet)toast('Turn with your phone: what is ahead of you is at the top');
    tm=setTimeout(()=>{if(M3.cmpOn&&!got){off();if(!quiet)toast('No compass found on this device')}},2500)};
  $('m3Cmp').onclick=()=>M3.cmpOn?off():on(false);
  M3.cmpStart=()=>{if(matchMedia('(pointer:coarse)').matches)on(true)};M3.cmpStop=off}
// look around the model: tilt the phone (it asks permission first on an iPhone), or on a computer move the pointer over it
{let base=null,got=0,tm=0;
  const sens=e=>{if(e.gamma==null||e.beta==null)return;got++;if(!base)base=[e.gamma,e.beta];
    M3.tY=Math.max(-.7,Math.min(.7,(e.gamma-base[0])/38));M3.tP=Math.max(-.38,Math.min(.38,(e.beta-base[1])/70));M3.sway=false;m3Kick()};
  const hover=e=>{if(!M3.tiltOn||(e.pointerType&&e.pointerType!=='mouse')||M3.ptrs.size)return;const r=$('m3W').getBoundingClientRect();
    M3.tY=((e.clientX-r.left)/r.width-.5)*.9;M3.tP=(.5-(e.clientY-r.top)/r.height)*.45;M3.sway=false;m3Kick()};
  $('m3W').addEventListener('pointermove',hover);
  const off=()=>{M3.tiltOn=false;window.removeEventListener('deviceorientation',sens);window.removeEventListener('deviceorientationabsolute',sens);M3.tY=M3.tP=0;base=null;got=0;clearTimeout(tm);const b=$('m3Tilt');b.classList.remove('on');b.setAttribute('aria-pressed','false');m3Kick()};
  $('m3Tilt').onclick=async()=>{const b=$('m3Tilt');if(M3.tiltOn){off();return}
    if(M3.cmpOn&&M3.cmpStop)M3.cmpStop();
    try{if(window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==='function'){const r=await DeviceOrientationEvent.requestPermission();if(r!=='granted'){toast('Tilt needs motion access. You can allow it in the browser settings');return}}}catch(err){toast('Tilt needs motion access');return}
    M3.tiltOn=true;base=null;got=0;b.classList.add('on');b.setAttribute('aria-pressed','true');
    window.addEventListener('deviceorientation',sens);window.addEventListener('deviceorientationabsolute',sens);
    toast(matchMedia('(pointer:coarse)').matches?'Tilt your phone to look around':'Move your pointer over the model to look around');
    tm=setTimeout(()=>{if(M3.tiltOn&&!got&&matchMedia('(pointer:coarse)').matches)toast('No motion sensor found on this device')},2500)};
  M3.tiltOff=off}
try{tuDot()}catch(e){}

// ---------- 21. main search ----------
// One search for the whole app: tools and features, places (districts, taluks, wards, villages), tourist places, hills, rivers,
// rewards and tutorials. Everything but the village index is already on the phone, so it works with no signal.
const GSRK='explored-ka-gsrecent',GSR=[];
const GS_TOOLS=[
 ['Trip planner','Plan stops, days and distances','plan trip itinerary route journey',()=>kxOpen('tp')],
 ['Trip wallet','Bookings, permits, emergency card','wallet bookings permits documents emergency ticket',()=>kxOpen('wl')],
 ['Packing list','What to pack for a trip','pack packing list bag checklist',()=>kxOpen('pk')],
 ['Printable route map','Print a route map','print route map paper pdf',()=>kxOpen('pm')],
 ['Where am I','Your spot in words, and a rescue text','here location gps rescue sos lost',()=>kxOpen('he')],
 ['Trail kit','Turn-back time, trail recording, tips','trail hiking trek turn back breadcrumbs',()=>kxOpen('tr')],
 ['No signal check','What is saved offline, weak GPS','offline signal network saved weak gps',()=>kxOpen('of')],
 ['Compass','Live compass','compass direction north heading',()=>kxOpen('co')],
 ['Hills','Every named hill and trek, with elevation','hills peaks treks mountains height elevation',()=>kxOpen('hi')],
 ['Explorer type','What kind of explorer you are','type personality explorer',()=>kxOpen('ty')],
 ['Map match','Match places on the map','match game quiz map',()=>kxOpen('ma')],
 ['Dialect atlas','Kannada dialects','speak dialect kannada language words',()=>kxOpen('di')],
 ['Passport','Your district stamps','passport stamps districts',()=>ppOpen(0)],
 ['SOS and check-in','Emergency call, SOS text and a “reached safely” text','sos emergency help 112 sms check in safe reached contacts rescue',()=>sosOpen()],
 ...(proOn()?[['Explored Karnataka Pro','Unlock the 3D map, travel book and everything else','pro upgrade buy unlock code licence premium paid free',()=>proOpen()]]:[]),
 ['Travel book','A printable book of your trips: map, districts, photos and notes','travel book diary journal photo album year pdf print memories',()=>tbOpen()],
 ['My Karnataka poster','A printable poster of where you have been, with your photos','poster print photo keepsake my karnataka wall',()=>psOpen()],
 ['Badges','Badges you can earn','badges achievements medals',()=>tab('badgeV')],
 ['Rewards','Themes, cards, rings, titles and more','rewards unlock claim level themes',()=>rewOpen('road')],
 ['Taste of the South','Dishes to try','food taste dishes eat cuisine',()=>tab('foodV')],
 ['Fog of war','Dark fog on the places you have not explored','fog war explored cover',()=>{tab('mapV');setFilter('FG')}],
 ['3D terrain','A 3D relief of Karnataka','3d terrain relief elevation model rivers',()=>m3Open()],
 ['Sun and moon','Sunrise, sunset, golden hour and moon phase','sun moon sunrise sunset golden hour daylight',()=>{tab('mapV');sunOpen()}],
 ['Visited places','Your visits and journal','visited journal list history places',()=>tab('listV')],
 ['Explore','Collections, places near you','explore collections near nearby list',()=>tab('exV')],
 ['Weekly challenge','This week\'s map challenge','weekly challenge puzzle game',()=>gmGo({mode:'where',lvl:5,d:'',t:'',h:'',dif:1,week:gmWeekId()})],
 ['What\'s new','Version and release notes','version update new release notes changes whats new',()=>relOpen(0)],
 ['Settings','Theme, layout, backups, place names','settings theme dark mode layout backup restore language',()=>$('setBtn').click()],
 ['Your profile','Name, picture and your numbers','profile name picture avatar',()=>$('hdAv').click()],
 ['Add past visits','Tick places and taluks you have already been to','past visited before add bulk history where have you been',()=>beenOpen()],
 ['User guide','How to use every feature, works with no signal','help guide manual how to docs',()=>gdOpen()],
 ['Tutorials','Step by step walkthroughs','tutorials learn help walkthrough',()=>tuList()]];
const dkn=n=>{const d=D.find(x=>x.n===n);return d?nm(d):n};
async function placeSearch(raw,o={}){const q=raw.toLowerCase(),min=o.min||2,lim=o.lim||10,nv=o.nv||8,ng=o.ng||3;if(q.length<min)return[];
  if(q.length>=2&&!VI){VIp??=Promise.all([getJSON('vindex.json'),getJSON('gindex.json')]).then(([d,g])=>{VI=d;d.forEach(x=>x[6]=x[0].toLowerCase());GI=g;g.forEach(x=>x[6]=x[0].toLowerCase())}).catch(()=>{VIp=null});if(o.onLoad)o.onLoad();await VIp}
  const al=Object.entries(ALIAS).filter(([k])=>k.startsWith(q)||q.startsWith(k)).flatMap(([,v])=>v.map(x=>x.toLowerCase())),
    m=x=>x.n.toLowerCase().includes(q)||(x.k&&x.k.includes(raw))||al.some(a=>x.n.toLowerCase()===a),lab=(x,t)=>(V[x.id]?'Visited · ':'')+t,r=[];
  if(o.lgd&&/^\d{4,}$/.test(q)&&VI){for(const x of VI)if(x[4]==='v'+q)r.push({k:'v',x,lab:lab({id:x[4]},'Village · LGD '+q)});for(const g of GI||[])if(String(g[4])===q)r.push({k:'g',x:g,lab:'Gram panchayat · LGD '+q})}
  r.push(...D.filter(m).map(x=>({k:'d',x,lab:'District'})),...T.filter(m).map(x=>({k:'u',x,lab:lab(x,'Taluk, '+x.dt)})),...Wd.filter(m).map(x=>({k:'u',x,lab:lab(x,'Bengaluru ward')})));
  if(VI&&q.length>=2){const hitV=x=>x[6].startsWith(q)||(x[5]&&x[5].startsWith(raw)),inV2=x=>x[6].includes(q)||(x[5]&&x[5].includes(raw)),st=VI.filter(hitV),inn=st.length<nv?VI.filter(x=>!hitV(x)&&inV2(x)):[];
    for(const x of[...st,...inn].slice(0,nv))r.push({k:'v',x,lab:lab({id:x[4]},'Village, '+nm(byId[x[1]])+(byId[x[1]]&&byId[x[1]].dt?', '+dkn(byId[x[1]].dt)+' district':''))});
    for(const x of(GI||[]).filter(x=>x[6].startsWith(q)||(x[5]&&x[5].startsWith(raw))).slice(0,ng))r.push({k:'g',x,lab:'Gram panchayat, '+nm(byId[x[1]])})}
  return r.slice(0,lim)}
const GS_AL={kaveri:['cauvery'],cauvery:['kaveri'],bangalore:['bengaluru'],bengalooru:['bengaluru'],bengaluru:['bangalore'],mysore:['mysuru'],mysuru:['mysore'],mangalore:['mangaluru'],mangaluru:['mangalore'],belgaum:['belagavi'],belagavi:['belgaum'],hubli:['hubballi'],hubballi:['hubli'],gulbarga:['kalaburagi'],kalaburagi:['gulbarga'],bijapur:['vijayapura'],vijayapura:['bijapur'],shimoga:['shivamogga'],shivamogga:['shimoga'],chikmagalur:['chikkamagaluru'],chikkamagaluru:['chikmagalur'],coorg:['kodagu'],kodagu:['coorg'],mercara:['madikeri'],madikeri:['mercara'],bellary:['ballari'],ballari:['bellary'],hospet:['hosapete'],hosapete:['hospet'],tumkur:['tumakuru'],tumakuru:['tumkur'],davangere:['davanagere'],davanagere:['davangere'],badami:['vatapi'],vatapi:['badami'],hampi:['vijayanagara'],jog:['gerusoppa'],gersoppa:['jog'],ooty:['udhagamandalam'],cubbon:['bengaluru'],'nandi hills':['nandidurga'],nandidurga:['nandi hills']};
let GSSEQ=0;
async function gsRun(raw){const my=++GSSEQ,box=$('gsB'),q=raw.trim().toLowerCase();
  if(!q){const rc=(()=>{try{return JSON.parse(localStorage.getItem(GSRK))||[]}catch(e){return[]}})();
    box.innerHTML=(rc.length?'<h4 class="gsh">Recent</h4>'+rc.map(s=>'<button class="gsc" data-q="'+esc(s)+'">'+esc(s)+'</button>').join(''):'')+'<h4 class="gsh">Try</h4>'+['Mullayanagiri','Hampi','Jog Falls','Trip wallet','Gold ring','Cauvery','sunset','Bengaluru'].map(s=>'<button class="gsc" data-q="'+s+'">'+s+'</button>').join('')+'<p class="gsn">Search for a village, taluk or district, a tourist place, a hill or trek, a river, a reward, a tutorial, or any tool in the app.</p>';return}
  const qs=[q,...(GS_AL[q]||[])],has=s=>qs.some(x=>s.toLowerCase().includes(x)),tk=q.split(/\s+/).filter(Boolean),hit=s=>tk.every(t=>s.toLowerCase().includes(t)),starts=s=>s.toLowerCase().startsWith(q),G=[];GSR.length=0;
  const tools=GS_TOOLS.filter(t=>hit(t[0]+' '+t[1]+' '+t[2])).sort((a,b)=>starts(b[0])-starts(a[0])).slice(0,5);
  G.push(['Tools and features',tools.map(t=>({t:t[0],s:t[1],go:t[3]}))]);
  const rw=rewList().filter(r=>hit(r.n+' '+(r.d||'')+' '+RW_KIND[r.k])).slice(0,4);
  G.push(['Rewards',rw.map(r=>({t:r.n,s:RW_KIND[r.k]+' reward · level '+r.lv,go:()=>rewOpen(r.k)}))]);
  const tu=(typeof TU!=='undefined'?TU:[]).filter(t=>hit(t.t+' '+t.d)).slice(0,3);
  G.push(['Tutorials',tu.map(t=>({t:t.t,s:'Tutorial · '+t.d,go:()=>tuStart(t.id)}))]);
  const tp=UNIQ.filter(p=>has(p.it.n)||(p.it.k&&p.it.k.includes(raw.trim()))).slice(0,6);
  G.push(['Tourist places',tp.map(p=>({t:p.it.n,s:(COLS[p.k]&&COLS[p.k].title||'Tourist place')+(p.it.vn?' · '+p.it.vn:'')+(byId[p.it.t]&&byId[p.it.t].dt?' · '+dkn(byId[p.it.t].dt)+' district':''),go:()=>goPlace(p.it)}))]);
  try{await khlLoad();const hl=KHL.list.filter(x=>has(x.n)||(x.k&&x.k.includes(raw.trim()))).slice(0,5);
    G.push(['Hills',hl.map(x=>({t:x.n,s:x.kind+(KHL.hh[x.n]?' · elevation '+KHL.hh[x.n].toLocaleString()+' m':''),go:()=>khlOpen({h:x,el:KHL.hh[x.n],km:null,b:null})}))])}catch(e){}
  try{const rx=await loadRx();G.push(['Rivers',(rx||[]).filter(c=>has(c.n)||(c.kn&&c.kn.includes(raw.trim()))).slice(0,4).map(c=>({t:c.n+' river',s:'River explorer · '+(c.basin||'')+(c.km?' · '+c.km+' km':''),go:()=>{RXN=c.n;try{localStorage.setItem(RXK,c.n)}catch(e){}tab('mapV');setFilter('ER')}}))])}catch(e){}
  if(my!==GSSEQ)return;
  let pl=[];try{const seen=new Set();for(const w of[raw.trim(),...(GS_AL[q]||[])]){for(const o of await placeSearch(w)){const k=o.x[4]||o.x.id||o.x.n;if(!seen.has(k)){seen.add(k);pl.push(o)}}}pl=pl.slice(0,10)}catch(e){}
  if(my!==GSSEQ)return;
  G.push(['Places',pl.map(o=>({t:o.k==='v'||o.k==='g'?(LANG==='kn'&&o.x[5]?o.x[5]:o.x[0]):nm(o.x),s:o.lab,go:()=>{tab('mapV');placeGo(o)}}))]);
  const ORD=['Tools and features','Hills','Tourist places','Places','Rivers','Rewards','Tutorials'];G.sort((a,b)=>ORD.indexOf(a[0])-ORD.indexOf(b[0]));
  let n=0;const html=G.map(([t,rs])=>rs.length?'<h4 class="gsh">'+t+'</h4>'+rs.map(r=>{GSR[n]=r;return'<button class="gsr" data-n="'+(n++)+'"><b>'+esc(r.t)+'</b><small>'+esc(r.s)+'</small></button>'}).join(''):'').join('');
  box.innerHTML=html||'<p class="gsn">Nothing found for “'+esc(raw.trim())+'”. Try a place, a hill, a tool or a reward.</p>'}
function gsOpen(){if($('gs').hidden)navOpen('gs',()=>gsClose(true));$('gs').hidden=false;$('gsQ').value='';gsRun('');setTimeout(()=>{try{$('gsQ').focus()}catch(e){}},80)}
function gsClose(fp){if($('gs').hidden)return;navClose('gs',fp===true);$('gs').hidden=true;try{$('gsQ').blur()}catch(e){}}
$('hdSearch').addEventListener('click',gsOpen);$('gsX').onclick=()=>gsClose();
{let t=0;$('gsQ').addEventListener('input',()=>{clearTimeout(t);t=setTimeout(()=>gsRun($('gsQ').value),140)})}
$('gsB').addEventListener('click',e=>{const c=e.target.closest('[data-q]');if(c){$('gsQ').value=c.dataset.q;gsRun(c.dataset.q);return}
  const b=e.target.closest('[data-n]');if(!b)return;const r=GSR[+b.dataset.n];if(!r)return;
  const q=$('gsQ').value.trim();if(q)try{const rc=(JSON.parse(localStorage.getItem(GSRK))||[]).filter(s=>s!==q);rc.unshift(q);localStorage.setItem(GSRK,JSON.stringify(rc.slice(0,6)))}catch(err){}
  gsClose();setTimeout(()=>{try{r.go()}catch(err){toast('Could not open that')}},80)});
addEventListener('keydown',e=>{if((e.key==='/'&&!/input|textarea|select/i.test((e.target.tagName||'')))||((e.ctrlKey||e.metaKey)&&e.key==='k')){e.preventDefault();gsOpen()}else if(e.key==='Escape'&&!$('gs').hidden)gsClose()});
// the offline pack downloads in the background once the app is idle, and not on data saver or a slow connection
setTimeout(()=>{try{const c=navigator.connection;if(c&&(c.saveData||/(^|-)2g$/.test(c.effectiveType||'')))return;const k=navigator.serviceWorker&&navigator.serviceWorker.controller;if(k)k.postMessage({type:'precache'})}catch(e){}},7000);

// ---------- 22. search inside Settings ----------
// Typing filters the settings: rows that match stay, sections with no match hide, and matching sections open. Clearing the box
// puts every section back as it was.
const STKW={stDbl:'double tap mark visit village ward',stSun:'sun moon sky weather dark night tint time of day dawn dusk',stProof:'photo proof camera exif location',stTrips:'gps trip track line recorded drive',stFog:'fog dark darkness thick',stFogR:'fog clear clears reveal circle radius',stPin:'pin marker size small large',nfTrip:'notification alert trip background',nfTip:'notification season tip daily suggest',stBkN:'backup automatic downloads',stBk:'backup reminder remind',thGrid:'theme colour color palette look',stMode:'dark light night day mode auto appearance',stLay:'layout minimal full home cards',stLang:'language kannada english names',stStart:'start screen home map first open',bkFile:'backup file download export save',bkDrive:'backup google drive share',clrAll:'clear delete erase reset data remove wipe',tuOpenS:'tutorials learn help walkthrough',gdOpenS:'user guide help manual docs',pfOpenS:'profile name picture'};
let STX=null;
function stIndex(){const items=[];
  document.querySelectorAll('#setV details.stsec').forEach(sec=>{let cur=null;const title=((sec.querySelector('summary b')||{}).textContent||'').toLowerCase();
    for(const c of sec.children){if(c.tagName==='SUMMARY')continue;
      if(c.classList.contains('sset')){[...c.children].forEach(r=>items.push({sec,els:[r],box:c,title}));cur=null}
      else if(c.tagName==='H3'||!cur){cur={sec,els:[c],title};items.push(cur)}
      else cur.els.push(c)}});
  for(const it of items){let t=it.els.map(e=>e.textContent).join(' ');const ids=new Set();it.els.forEach(e=>{if(e.id)ids.add(e.id);e.querySelectorAll('[id]').forEach(x=>ids.add(x.id))});ids.forEach(i=>{if(STKW[i])t+=' '+STKW[i]});it.text=t.toLowerCase()}
  return items}
function stFilter(raw){if(!STX)STX=stIndex();const q=raw.trim().toLowerCase(),tk=q.split(/\s+/).filter(Boolean),secs=[...document.querySelectorAll('#setV details.stsec')];
  const top=['pfOpenS','instCard','stVerBox'].map(i=>$(i)).filter(Boolean);
  if(!tk.length){STX.forEach(it=>it.els.forEach(e=>e.classList.remove('stx')));document.querySelectorAll('#setV .sset').forEach(b=>b.classList.remove('stx'));
    secs.forEach(s=>{s.classList.remove('stx');if(s.dataset.o!=null){s.open=s.dataset.o==='1';delete s.dataset.o}});top.forEach(e=>e.classList.remove('stx'));$('stNone').hidden=true;return}
  secs.forEach(s=>{if(s.dataset.o==null)s.dataset.o=s.open?'1':'0'});
  const shown=new Set();
  for(const it of STX){const hit=tk.every(t=>it.text.includes(t)||it.title.includes(t));it.els.forEach(e=>e.classList.toggle('stx',!hit));if(hit)shown.add(it.sec)}
  document.querySelectorAll('#setV .sset').forEach(b=>b.classList.toggle('stx',![...b.children].some(r=>!r.classList.contains('stx'))));
  secs.forEach(s=>{const on=shown.has(s);s.classList.toggle('stx',!on);if(on)s.open=true});
  top.forEach(e=>e.classList.add('stx'));$('stNone').hidden=shown.size>0}
{let t=0;$('stQ').addEventListener('input',()=>{clearTimeout(t);t=setTimeout(()=>stFilter($('stQ').value),90)});
  $('stQ').addEventListener('search',()=>stFilter($('stQ').value))}
// opening Settings starts with a clean box
{const sb=$('setBtn');if(sb)sb.addEventListener('click',()=>{if($('stQ').value){$('stQ').value='';stFilter('')}})}
}

