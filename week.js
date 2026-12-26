// Reading a schedule typed or pasted as text. One item per line:
//   Mon 09:00-10:00 Java @ C201
//   2027-01-20 10:00 exam Java unit test
window.Sched=(()=>{
const DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],KINDS=['exam','assignment','holiday','other'];
const ALIAS={PSPJ:['java','pspj'],DDCA:['digital','ddca','computer architecture'],MTCP:['maths for computation','mathematics for computation','mtcp','mfc'],DSA1:['dsa-1','dsa1','dsa 1','data structures 1'],DSA2:['dsa-2','dsa2','dsa 2','data structures 2'],FOIS:['iot','fois','sensors'],MTAI:['maths for ai','mathematics for ai','mtai'],FSFE:['front end','frontend','front-end','fsfe'],CFAI:['python','cfai','computational foundations'],MTDS:['maths for data','mathematics for data','mtds'],FSBE:['back end','backend','back-end','fsbe','database']};
const word=(t,w)=>(' '+t.replace(/[^a-z0-9]+/g,' ')+' ').includes(' '+w.replace(/[^a-z0-9]+/g,' ')+' ');
function subject(text,term){
 const t=text.toLowerCase(),hit=Object.keys(ALIAS).filter(k=>ALIAS[k].some(a=>word(t,a)));
 if(hit.length)return hit.find(k=>SYL[k].term==term)||hit[0];
 const own=(re,ks)=>re.test(t)?ks.find(k=>SYL[k].term==term)||'':'';
 return own(/\b(dsa|data structures)\b/,['DSA1','DSA2'])||own(/\bmath/,['MTCP','MTAI','MTDS'])||'';
}
// Needs 24-hour time or am/pm. A bare "2:00" is read as 02:00, so the preview shows the result.
function time(s){const m=/^(\d{1,2})(?:[:.](\d\d))?\s*(am|pm)?$/i.exec((s||'').trim());if(!m)return'';let h=+m[1];const n=+(m[2]||0),p=(m[3]||'').toLowerCase();if(!m[2]&&!p)return'';if(p){if(h<1||h>12)return'';h=h%12+(p=='pm'?12:0)}return h<24&&n<60?String(h).padStart(2,'0')+':'+String(n).padStart(2,'0'):''}
function date(s){let m=/^(\d{4})-(\d\d?)-(\d\d?)$/.exec(s),y,o,d;if(m)[,y,o,d]=m;else if(m=/^(\d\d?)[\/-](\d\d?)[\/-](\d{4})$/.exec(s))[,d,o,y]=m;else return'';const x=new Date(+y,o-1,+d);return x.getMonth()==o-1&&x.getDate()==+d?`${y}-${String(o).padStart(2,'0')}-${String(d).padStart(2,'0')}`:''}
const T='\\d{1,2}(?:[:.]\\d\\d)?\\s*(?:am|pm)?';
const CR=new RegExp(`^(mon|tue|wed|thu|fri|sat|sun)[a-z]*[,:]?\\s+(${T})\\s*(?:-|–|—|to)\\s*(${T})\\s+(.+)$`,'i'),ER=new RegExp(`^(\\d[\\d/-]+\\d)(?:\\s+(\\d{1,2}(?:[:.]\\d\\d\\s*(?:am|pm)?|\\s*(?:am|pm))))?\\s+(exam|assignment|holiday|other)\\b[:,-]?\\s*(.+)$`,'i');
function parse(text,term){
 const tt=[],ev=[],bad=[];
 for(const raw of text.split(/\r?\n/)){const l=raw.replace(/^[\s*•-]+/,'').trim();if(!l||l.startsWith('```'))continue;let m;
  if(m=CR.exec(l)){const a=time(m[2]),b=time(m[3]),[n,r]=m[4].split(/\s*@\s*/);if(a&&b&&a<b&&n.trim()){tt.push({d:DAYS.findIndex(x=>x.toLowerCase()==m[1].toLowerCase())+1,a,b,n:n.trim().slice(0,80),r:(r||'').trim().slice(0,40),s:subject(n,term)});continue}}
  else if(m=ER.exec(l)){const d=date(m[1]),a=m[2]?time(m[2]):'';if(d&&(a||!m[2])){ev.push({date:d,a,k:m[3].toLowerCase(),t:m[4].trim().slice(0,80),s:subject(m[4],term)});continue}}
  bad.push(l)}
 return{tt,ev,bad};
}
const okT=s=>/^([01]\d|2[0-3]):[0-5]\d$/.test(s),okS=s=>s===''||!!SYL[s],str=(s,n)=>typeof s=='string'&&s.length<=n;
const validTT=a=>Array.isArray(a)&&a.length<=300&&a.every(c=>c&&Number.isInteger(c.d)&&c.d>0&&c.d<8&&okT(c.a)&&okT(c.b)&&c.a<c.b&&str(c.n,80)&&c.n&&str(c.r,40)&&okS(c.s));
const validEV=a=>Array.isArray(a)&&a.length<=500&&a.every(e=>e&&typeof e.date=='string'&&date(e.date)==e.date&&(e.a===''||okT(e.a))&&KINDS.includes(e.k)&&str(e.t,80)&&e.t&&okS(e.s));
return{DAYS,KINDS,parse,subject,validTT,validEV};
})();
