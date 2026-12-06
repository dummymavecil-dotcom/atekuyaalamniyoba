/* @ds-bundle: {"format":4,"namespace":"AlamMoBa","components":[{"name":"Headline"},{"name":"ChatBubble"},{"name":"ChatThread"},{"name":"TypingIndicator"},{"name":"SeenReceipt"},{"name":"RedFlagIcon"},{"name":"SafeCheckIcon"},{"name":"TrustMeter"},{"name":"SandalanBadge"},{"name":"QuestionBubbleIcon"},{"name":"SafeExitIcon"},{"name":"HelplineCard"},{"name":"StatSpotlight"},{"name":"Button"}]} */
(function(){
var React=window.React,h=React.createElement;
var uid=0;function nextId(p){uid+=1;return p+uid;}
function cx(){return Array.prototype.filter.call(arguments,Boolean).join(' ');}

function Headline(p){
  var lines=p.lines||[];var size=p.size||96;
  return h(p.as||'h2',{className:cx('akb-headline',p.tilt&&'is-tilt',p.className),style:Object.assign({fontSize:size+'px'},p.style)},
    lines.map(function(l,i){var o=typeof l==='string'?{text:l}:l;
      return h('span',{key:i,className:cx('akb-line',o.em&&'akb-em'),style:o.scale?{fontSize:(size*o.scale)+'px'}:null},o.text);}));
}
function RedFlagIcon(p){var s=p.size||24;
  return h('svg',{width:s,height:s,viewBox:'0 0 24 24',role:p.label?'img':null,'aria-label':p.label||null,'aria-hidden':p.label?null:'true'},
    h('rect',{x:4,y:2,width:2.6,height:20,rx:1.3,fill:p.poleColor||'currentColor'}),
    h('path',{d:'M6.6 3.2 C10 2 12.5 5 16 4 L20.5 3 L18 8 L20.5 12.5 C16.5 13.5 13 11 6.6 12.6 Z',fill:'var(--signal-red)'}));}
function SafeCheckIcon(p){var s=p.size||24;
  return h('svg',{width:s,height:s,viewBox:'0 0 24 24',role:p.label?'img':null,'aria-label':p.label||null,'aria-hidden':p.label?null:'true'},
    h('circle',{cx:12,cy:12,r:11,fill:'var(--mint-glow)'}),
    h('path',{d:'M6.8 12.4 L10.4 15.8 L17.4 8.6',fill:'none',stroke:'var(--ink-black)',strokeWidth:2.6,strokeLinecap:'round',strokeLinejoin:'round'}));}
function ChatBubble(p){
  var from=p.from==='kuya'||p.from==='ate'||p.from==='out'?'out':'in';
  var marker=p.flag==='red'?h(RedFlagIcon,{size:28,label:'Red flag'}):p.flag==='safe'?h(SafeCheckIcon,{size:28,label:'Safe'}):null;
  return h('div',{className:cx('akb-bubble-row','is-'+from)},
    h('div',{className:cx('akb-bubble','is-'+from,p.flag==='red'&&'is-flagged')},p.children),marker);
}
function ChatThread(p){return h('div',{className:'akb-thread',style:p.style},p.children);}
function TypingIndicator(p){
  return h('div',{className:'akb-typing'},
    h('div',{className:'akb-bubble is-in',style:{padding:'16px 20px'}},h('span',{className:'akb-dots','aria-hidden':'true'},h('i'),h('i'),h('i'))),
    h('span',{className:'akb-typing-label'},(p.name||'bunso')+' is typing…'));
}
function SeenReceipt(p){
  return h('div',{className:'akb-seen'},h('span',{className:'akb-meta'},'Seen '+(p.time||'')),
    h('svg',{width:22,height:14,viewBox:'0 0 22 14','aria-hidden':'true'},h('path',{d:'M1 7.5 L5 11.5 L13 2.5 M9 11.5 L10 12.5 L21 2.5',fill:'none',stroke:'var(--accent)',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'})));
}
function tierFor(v,who){who=who||'Ate/Kuya';
  if(v>=85)return who+', alam niyo na!'; if(v>=50)return 'Halos alam niyo na!'; return who+', alam niyo ba?';}
function TrustMeter(p){var v=Math.max(0,Math.min(100,Math.round(p.value||0)));
  return h('div',{className:'akb-meter',role:'meter','aria-valuenow':v,'aria-valuemin':0,'aria-valuemax':100,'aria-label':p.label||'Bukas-Loob Meter'},
    h('div',{className:'akb-meter-head'},h('span',{className:'akb-meter-label'},p.label||'Bukas-Loob Meter'),h('span',{className:'akb-meter-num'},v+'%')),
    h('div',{className:'akb-meter-track'},h('div',{className:'akb-meter-fill',style:{width:v+'%'}})),
    p.showTier===false?null:h('span',{className:'akb-meter-tier'},tierFor(v,p.who)));
}
function QuestionBubbleIcon(p){var s=p.size||48;var v=p.variant||'mint';
  var bub=v==='dark'?'var(--bubble-charcoal)':v==='white'?'#FFFFFF':'var(--mint-glow)';
  var q=v==='dark'?'#FFFFFF':'var(--bubble-charcoal)';
  return h('svg',{width:s,height:s*1050/1080,viewBox:'60 95 1080 1050',role:'img','aria-label':p.label||'Alam niyo ba? icon'},
    h('rect',{x:60,y:300,width:1080,height:840,rx:230,fill:bub}),
    h('polygon',{points:'700,310 900,110 925,100 950,110 960,130 960,310',fill:bub}),
    h('text',{x:600,y:735,textAnchor:'middle',dominantBaseline:'central',fontFamily:'var(--font-sans)',fontWeight:900,fontSize:620,fill:q},'?'));
}
function SandalanBadge(p){var s=p.size||240;var id=nextId('akb-bp');
  var text=p.text||'CERTIFIED SANDALAN • MY DMS ARE A SAFE SPACE •';
  return h('div',{className:'akb-badge',style:{width:s,height:s}},
    h('svg',{width:s,height:s,viewBox:'0 0 200 200',role:'img','aria-label':'Certified Sandalan — my DMs are a safe space'},
      h('defs',null,h('path',{id:id,d:'M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0'})),
      h('circle',{cx:100,cy:100,r:99,fill:'var(--mint-glow)'}),
      h('circle',{cx:100,cy:100,r:64,fill:'var(--bubble-charcoal)'}),
      h('text',{fontSize:14.5,letterSpacing:2.2,fill:'var(--ink-black)'},h('textPath',{href:'#'+id},text))),
    h('div',{style:{position:'absolute',left:s*0.3,top:s*0.31}},h(QuestionBubbleIcon,{size:s*0.4,variant:'mint',label:''})),
    p.gloss?h('div',{'aria-hidden':'true',style:{position:'absolute',inset:0,borderRadius:'50%',background:'radial-gradient(ellipse at 32% 22%, rgba(255,255,255,.55) 0%, rgba(255,255,255,0) 38%)'}}):null);
}
var EXIT={listen:'M14 40 C14 22 26 12 40 12 C56 12 66 24 66 38 C66 50 58 54 54 60 C50 66 50 72 42 72 C36 72 33 68 33 64 M28 40 C28 31 33 25 40 25 C47 25 52 30 52 37 C52 42 48 44 46 46 M70 20 C74 26 76 32 76 40 M78 12 C84 20 87 30 87 40',
 proof:'M23 10 H45 A7 7 0 0 1 52 17 V65 A7 7 0 0 1 45 72 H23 A7 7 0 0 1 16 65 V17 A7 7 0 0 1 23 10 Z M28 18 H40 M24 34 H44 M24 44 H38 M80 58 A16 16 0 1 1 48 58 A16 16 0 1 1 80 58 Z M53 69 L75 47',
 help:'M22 14 L34 14 L40 30 L32 36 C36 46 44 54 54 58 L60 50 L76 56 L76 68 C76 72 72 76 68 76 C38 74 16 52 14 22 C14 18 18 14 22 14 Z M54 14 C66 16 74 24 76 36 M54 26 C60 27 63 30 64 36'};
var EXIT_LABEL={listen:'Listen',proof:'Save proof and block',help:'Call for help'};
function SafeExitIcon(p){var s=p.size||64;var step=p.step||'listen';
  var svg=h('svg',{width:s,height:s,viewBox:'0 0 90 90',role:'img','aria-label':EXIT_LABEL[step],style:{stroke:p.color||'var(--mint-glow)',fill:'none',strokeWidth:p.stroke||3,strokeLinecap:'round',strokeLinejoin:'round'}},h('path',{d:EXIT[step]}));
  return p.tile?h('span',{className:'akb-iconbox',style:{width:s*1.4,height:s*1.4}},svg):svg;
}
function Button(p){var v=p.variant||'primary';
  var props={className:cx('akb-btn','is-'+v,p.className),onClick:p.onClick,style:p.style};
  return p.href?h('a',Object.assign({href:p.href},props),p.children):h('button',Object.assign({type:'button'},props),p.children);
}
function HelplineCard(p){
  return h('div',{className:'akb-help',style:p.style},
    h('a',{className:'akb-help-hot',href:'tel:1383','aria-label':'Call MAKABATA Helpline 1383'},
      h('span',{style:{display:'flex',flexDirection:'column',gap:'4px'}},h('span',{className:'akb-k'},'MAKABATA Helpline'),h('span',{className:'akb-n'},'1383')),
      h('span',{className:'akb-help-call'},h(SafeExitIcon,{step:'help',size:34,color:'var(--ink-black)',stroke:6}))),
    p.compact?null:h('div',{className:'akb-help-row'},h('span',{className:'akb-k'},'School guidance office'),h('span',{className:'akb-v'},p.guidance||'[Office name, room]'),h('span',{className:'akb-meta',style:{letterSpacing:0,textTransform:'none',fontSize:'14px'}},p.guidanceContact||'[Contact number / hours]')));
}
function StatSpotlight(p){var size=p.size||200;
  return h('div',{className:'akb-stat',style:p.style},h('div',{className:'akb-stat-beam','aria-hidden':'true'}),
    h('span',{className:'akb-stat-num',style:{fontSize:size+'px'}},p.value),
    h('span',{className:'akb-stat-cap'},p.caption),
    p.source?h('span',{className:'akb-stat-src'},p.source):null);
}
window.AlamMoBa={Headline:Headline,ChatBubble:ChatBubble,ChatThread:ChatThread,TypingIndicator:TypingIndicator,SeenReceipt:SeenReceipt,RedFlagIcon:RedFlagIcon,SafeCheckIcon:SafeCheckIcon,TrustMeter:TrustMeter,SandalanBadge:SandalanBadge,QuestionBubbleIcon:QuestionBubbleIcon,SafeExitIcon:SafeExitIcon,HelplineCard:HelplineCard,StatSpotlight:StatSpotlight,Button:Button,tierFor:tierFor};
})();
