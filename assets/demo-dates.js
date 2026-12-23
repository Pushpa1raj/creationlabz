(function(global){
  'use strict';
  const TZ='Asia/Kolkata';

  function nowParts(date){
    const d=date instanceof Date?date:new Date();
    const parts=new Intl.DateTimeFormat('en-CA',{
      timeZone:TZ,year:'numeric',month:'2-digit',day:'2-digit',
      hour:'2-digit',minute:'2-digit',hour12:false
    }).formatToParts(d);
    const map={};
    for(const p of parts) map[p.type]=p.value;
    return {
      year:Number(map.year),
      month:Number(map.month),
      day:Number(map.day),
      hour:Number(map.hour==='24'?'0':map.hour),
      minute:Number(map.minute)
    };
  }

  function pad(n){return String(n).padStart(2,'0')}

  function todayISO(){
    const p=nowParts();
    return `${p.year}-${pad(p.month)}-${pad(p.day)}`;
  }

  function isoToUTC(iso){
    const [y,m,d]=String(iso).split('-').map(Number);
    return new Date(Date.UTC(y,(m||1)-1,d||1,12,0,0));
  }

  function addDaysISO(baseIso,deltaDays){
    const dt=isoToUTC(baseIso||todayISO());
    dt.setUTCDate(dt.getUTCDate()+deltaDays);
    return `${dt.getUTCFullYear()}-${pad(dt.getUTCMonth()+1)}-${pad(dt.getUTCDate())}`;
  }

  function addMonthsISO(baseIso,deltaMonths){
    const dt=isoToUTC(baseIso||todayISO());
    const targetDay=dt.getUTCDate();
    dt.setUTCDate(1);
    dt.setUTCMonth(dt.getUTCMonth()+deltaMonths);
    const lastDay=new Date(Date.UTC(dt.getUTCFullYear(),dt.getUTCMonth()+1,0)).getUTCDate();
    dt.setUTCDate(Math.min(targetDay,lastDay));
    return `${dt.getUTCFullYear()}-${pad(dt.getUTCMonth()+1)}-${pad(dt.getUTCDate())}`;
  }

  function monthKey(iso){return String(iso||todayISO()).slice(0,7)}

  function isFutureISO(iso){return String(iso)>todayISO()}

  function daysBetween(fromIso,toIso){
    const a=isoToUTC(fromIso).getTime();
    const b=isoToUTC(toIso).getTime();
    return Math.round((b-a)/86400000);
  }

  function formatDate(iso,opts){
    if(!iso) return '—';
    const dt=isoToUTC(iso);
    return new Intl.DateTimeFormat('en-IN',Object.assign({
      timeZone:TZ,day:'numeric',month:'short',year:'numeric'
    },opts||{})).format(dt);
  }

  function formatLongDate(iso){
    return formatDate(iso,{day:'numeric',month:'long',year:'numeric'});
  }

  function formatMonthLabel(ym){
    const [y,m]=String(ym).split('-').map(Number);
    const dt=new Date(Date.UTC(y,(m||1)-1,15,12,0,0));
    return new Intl.DateTimeFormat('en-IN',{timeZone:TZ,month:'short',year:'2-digit'}).format(dt);
  }

  function formatMonthLong(ym){
    const [y,m]=String(ym).split('-').map(Number);
    const dt=new Date(Date.UTC(y,(m||1)-1,15,12,0,0));
    return new Intl.DateTimeFormat('en-IN',{timeZone:TZ,month:'long',year:'numeric'}).format(dt);
  }

  function formatINR(amount){
    const num=Number(amount)||0;
    return new Intl.NumberFormat('en-IN',{
      style:'currency',currency:'INR',maximumFractionDigits:0
    }).format(Math.round(num));
  }

  function currentYear(){return nowParts().year}

  function activeSession(refIso){
    const [y,m]=String(refIso||todayISO()).split('-').map(Number);
    const startYear=m>=4?y:y-1;
    const endShort=String(startYear+1).slice(-2);
    return {
      startYear,
      endYear:startYear+1,
      label:`${startYear}–${endShort}`,
      fullLabel:`${startYear}–${startYear+1}`,
      startISO:`${startYear}-04-01`,
      endISO:`${startYear+1}-03-31`
    };
  }

  function recentSchoolDays(count,endIso){
    const end=endIso&&!isFutureISO(endIso)?endIso:todayISO();
    const out=[];
    let cursor=end;
    let guard=0;
    while(out.length<count&&guard<count*3){
      const dow=isoToUTC(cursor).getUTCDay();
      if(dow!==0) out.push(cursor);
      cursor=addDaysISO(cursor,-1);
      guard++;
    }
    return out.reverse();
  }

  function lastNMonths(count,endIso){
    const end=endIso||todayISO();
    const [y,m]=end.split('-').map(Number);
    const list=[];
    for(let i=count-1;i>=0;i--){
      const dt=new Date(Date.UTC(y,m-1-i,15,12,0,0));
      list.push(`${dt.getUTCFullYear()}-${pad(dt.getUTCMonth()+1)}`);
    }
    return list;
  }

  function csvCell(v){
    const s=String(v==null?'':v);
    if(/[",\n\r]/.test(s)) return '"'+s.replace(/"/g,'""')+'"';
    return s;
  }

  function downloadCSV(filename,rows){
    const csv='\uFEFF'+rows.map(r=>r.map(csvCell).join(',')).join('\r\n');
    const blob=new Blob([csv],{type:'text/csv;charset=utf-8;'});
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');
    a.href=url;a.download=filename;
    document.body.appendChild(a);a.click();
    setTimeout(()=>{a.remove();URL.revokeObjectURL(url)},200);
  }

  function esc(s){
    return String(s==null?'':s).replace(/[&<>"']/g,c=>({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    }[c]));
  }

  function openPrintDoc(title,bodyHtml){
    const css=`
      @page{size:A4;margin:14mm}
      *{box-sizing:border-box}
      body{font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Arial,sans-serif;color:#0a0c14;margin:0;padding:24px;background:#f5f7fb}
      .sheet{max-width:780px;margin:0 auto;background:#fff;padding:34px;border-radius:14px;border:1px solid #dee2ec}
      .bar{max-width:780px;margin:0 auto 14px;display:flex;justify-content:space-between;align-items:center;gap:12px}
      .bar button{background:#213dff;color:#fff;border:0;padding:10px 18px;border-radius:99px;font:600 14px inherit;cursor:pointer}
      .bar button.sec{background:#fff;color:#0a0c14;border:1px solid #d6dbe6}
      .hdr{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #0a0c14;padding-bottom:16px;margin-bottom:20px;gap:16px}
      h1{margin:0;font-size:22px;letter-spacing:-.03em}
      h2{margin:18px 0 10px;font-size:15px}
      p{margin:4px 0;color:#545d6e;font-size:13px;line-height:1.5}
      table{width:100%;border-collapse:collapse;margin-top:12px;font-size:13px}
      th,td{padding:9px 10px;border-bottom:1px solid #e6eaf2;text-align:left;vertical-align:top}
      th{background:#f5f7fb;font-size:11px;text-transform:uppercase;letter-spacing:.04em;color:#545d6e}
      .num{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
      .tot td{font-weight:700;font-size:14px;border-top:2px solid #0a0c14;border-bottom:0}
      .grid{display:grid;grid-template-columns:1fr 1fr;gap:10px 24px;font-size:13px;margin-bottom:16px}
      .tag{display:inline-block;padding:3px 9px;border-radius:99px;background:#eef2ff;color:#213dff;font-size:11px;font-weight:700}
      .ft{margin-top:26px;padding-top:12px;border-top:1px dashed #cbd2e0;display:flex;justify-content:space-between;font-size:11px;color:#545d6e}
      @media print{body{background:#fff;padding:0}.sheet{border:0;border-radius:0;padding:0;max-width:none}.bar{display:none}}
    `;
    const html=`<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>${esc(title)}</title><style>${css}</style></head><body><div class="bar"><span style="font-size:13px;color:#545d6e">Illustrative demo document · Save as PDF using your browser print dialog</span><div style="display:flex;gap:8px"><button class="sec" onclick="window.close()">Close</button><button onclick="window.print()">Download PDF / Print</button></div></div><div class="sheet">${bodyHtml}</div><script>setTimeout(()=>window.print(),300);<\/script></body></html>`;
    const w=window.open('','_blank','noopener');
    if(w){
      w.document.open();w.document.write(html);w.document.close();
      return true;
    }
    const existing=document.getElementById('cl-print-fallback');
    if(existing) existing.remove();
    const wrap=document.createElement('div');
    wrap.id='cl-print-fallback';
    wrap.style.cssText='position:fixed;inset:0;z-index:9999;background:#fff;overflow:auto;padding:24px';
    wrap.innerHTML=`<style>${css}</style><div class="bar"><span style="font-size:13px;color:#545d6e">Demo preview · Save as PDF via Print</span><div style="display:flex;gap:8px"><button class="sec" id="cl-pf-close">Close</button><button id="cl-pf-print">Print / Save PDF</button></div></div><div class="sheet">${bodyHtml}</div>`;
    document.body.appendChild(wrap);
    wrap.querySelector('#cl-pf-close').onclick=()=>wrap.remove();
    wrap.querySelector('#cl-pf-print').onclick=()=>window.print();
    return true;
  }

  function applyYearSpans(){
    const yr=String(currentYear());
    document.querySelectorAll('[data-year]').forEach(el=>{el.textContent=yr});
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',applyYearSpans);
  else applyYearSpans();

  global.CLDates={
    TZ,todayISO,addDaysISO,addMonthsISO,monthKey,isFutureISO,daysBetween,
    formatDate,formatLongDate,formatMonthLabel,formatMonthLong,formatINR,
    currentYear,activeSession,recentSchoolDays,lastNMonths,
    csvCell,downloadCSV,esc,openPrintDoc,applyYearSpans
  };
})(window);
