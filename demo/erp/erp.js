(function(){
  'use strict';
  const D=window.CLDates, S=window.CLStore, G=window.CLGallery;
  const $=(s,r=document)=>r.querySelector(s);
  const esc=D.esc;

  const MODULES=[
    {id:'dashboard',label:'Dashboard',icon:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>'},
    {id:'students',label:'Students',icon:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>'},
    {id:'teachers',label:'Teachers',icon:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>'},
    {id:'classes',label:'Classes',icon:'<path d="M3 21h18M5 21V7l7-4 7 4v14M9 10h6M9 14h6"/>'},
    {id:'attendance',label:'Attendance',icon:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4"/>'},
    {id:'fees',label:'Fee Management',icon:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M7 15h4"/>'},
    {id:'exams',label:'Examinations',icon:'<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>'},
    {id:'homework',label:'Homework',icon:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>'},
    {id:'notices',label:'Notices',icon:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/>'},
    {id:'transport',label:'Transport',icon:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M3 11h18M7 17v2M17 17v2"/><circle cx="7.5" cy="14" r="1"/><circle cx="16.5" cy="14" r="1"/>'},
    {id:'reports',label:'Reports',icon:'<path d="M3 3v18h18"/><path d="M7 16v-5M12 16V8M17 16v-3"/>'},
    {id:'settings',label:'Settings',icon:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>'}
  ];

  const UI={
    mod:'dashboard',
    dashRange:'7d',
    stuSearch:'',stuClass:'',stuSec:'',
    attDate:D.todayISO(),attClass:'Class V',attSec:'A',attDraft:null,
    feeSearch:'',feeFilter:'all',
    examId:'',examClass:'Class V'
  };

  function toast(msg){
    const el=$('#toast');el.textContent=msg;el.classList.add('show');
    clearTimeout(toast._t);toast._t=setTimeout(()=>el.classList.remove('show'),2400);
  }

  function showModal(html){
    const dlg=$('#erp-modal');
    $('#erp-modal-body').innerHTML=html;
    if(!dlg.open) dlg.showModal();
    dlg.onclick=e=>{if(e.target===dlg) dlg.close();};
    dlg.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>dlg.close());
  }
  function closeModal(){const dlg=$('#erp-modal');if(dlg.open) dlg.close();}

  // Tooltip helper for SVG charts
  const tip=$('#chart-tip');
  function bindTips(root){
    root.querySelectorAll('[data-tip]').forEach(el=>{
      el.addEventListener('pointerenter',e=>{tip.textContent=el.dataset.tip;tip.style.opacity='1';moveTip(e);});
      el.addEventListener('pointermove',moveTip);
      el.addEventListener('pointerleave',()=>{tip.style.opacity='0';});
    });
  }
  function moveTip(e){
    tip.style.left=Math.min(window.innerWidth-190,e.clientX+14)+'px';
    tip.style.top=Math.max(12,e.clientY-36)+'px';
  }

  function barChartSVG(items,valKey,labelKey,fmt,color){
    const W=520,H=190,padL=42,padB=32,padT=14,padR=10;
    const max=Math.max(1,...items.map(x=>Number(x[valKey])||0));
    const plotW=W-padL-padR,plotH=H-padT-padB;
    const bw=plotW/Math.max(1,items.length);
    const bars=items.map((it,i)=>{
      const v=Number(it[valKey])||0;
      const h=Math.max(2,(v/max)*plotH);
      const x=padL+i*bw+bw*0.18;
      const y=padT+plotH-h;
      const w=Math.max(12,bw*0.64);
      const t=`${it[labelKey]}: ${fmt(v)}`;
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="5" fill="${color||'#213dff'}" data-tip="${esc(t)}" style="cursor:pointer"/><text x="${(x+w/2).toFixed(1)}" y="${H-11}" text-anchor="middle" font-size="11" fill="#545d6e">${esc(it[labelKey])}</text>`;
    }).join('');
    const grid=[0,0.5,1].map(f=>{
      const y=padT+plotH*(1-f);
      return `<line x1="${padL}" y1="${y}" x2="${W-padR}" y2="${y}" stroke="#eceff6"/><text x="${padL-6}" y="${y+4}" text-anchor="end" font-size="10.5" fill="#6b7488">${esc(fmt(Math.round(max*f)))}</text>`;
    }).join('');
    return `<div class="chart-box"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Chart">${grid}${bars}</svg></div>`;
  }

  function donutSVG(aVal,bVal,aLabel,bLabel){
    const total=Math.max(1,aVal+bVal);
    const r=58,cx=90,cy=90,circ=2*Math.PI*r;
    const aLen=(aVal/total)*circ;
    const pct=Math.round((aVal/total)*100);
    return `<div style="display:flex;align-items:center;gap:22px;flex-wrap:wrap">
      <svg width="180" height="180" viewBox="0 0 180 180" role="img" aria-label="${esc(aLabel)} vs ${esc(bLabel)}">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e8ecf6" stroke-width="20" data-tip="${esc(bLabel+': '+D.formatINR(bVal))}"/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#213dff" stroke-width="20" stroke-dasharray="${aLen.toFixed(1)} ${circ.toFixed(1)}" stroke-linecap="round" transform="rotate(-90 ${cx} ${cy})" data-tip="${esc(aLabel+': '+D.formatINR(aVal))}"/>
        <text x="${cx}" y="${cy-2}" text-anchor="middle" font-size="22" font-weight="700" fill="#0a0c14">${pct}%</text>
        <text x="${cx}" y="${cy+16}" text-anchor="middle" font-size="11" fill="#545d6e">Collected</text>
      </svg>
      <div style="display:grid;gap:10px;font-size:13.5px">
        <div><span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:#213dff;margin-right:8px"></span><strong>${esc(aLabel)}</strong><div style="color:#545d6e;padding-left:18px">${D.formatINR(aVal)}</div></div>
        <div><span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:#e8ecf6;margin-right:8px"></span><strong>${esc(bLabel)}</strong><div style="color:#545d6e;padding-left:18px">${D.formatINR(bVal)}</div></div>
      </div>
    </div>`;
  }

  function renderSidebar(){
    const st=S.get();
    $('#sb-school').textContent=st.settings.schoolName||st.schoolName;
    $('#sb-session').textContent=D.activeSession().label;
    $('#sb-nav').innerHTML=MODULES.map(m=>`
      <button type="button" data-mod="${m.id}" aria-current="${UI.mod===m.id?'page':'false'}">
        <svg viewBox="0 0 24 24" aria-hidden="true">${m.icon}</svg><span>${m.label}</span>
      </button>
    `).join('');
    $('#sb-nav').querySelectorAll('button').forEach(b=>{
      b.onclick=()=>go(b.dataset.mod);
    });
  }

  function go(mod,fromPop){
    if(!MODULES.some(m=>m.id===mod)) mod='dashboard';
    UI.mod=mod;
    if(!fromPop&&location.hash!=='#'+mod) history.pushState(null,'','#'+mod);
    $('#sidebar').classList.remove('open');
    $('#sb-backdrop').classList.remove('open');
    renderSidebar();
    renderView();
    window.scrollTo({top:0,behavior:'auto'});
  }

  function openReceipt(paymentId){
    const st=S.get();
    const p=st.payments.find(x=>x.id===paymentId);
    if(!p) return toast('Receipt not found.');
    const fee=S.getStudentFee(p.studentId);
    const s=fee.student;
    D.openPrintDoc(`Receipt ${p.receiptNo}`,`
      <div class="hdr">
        <div><h1>${esc(st.settings.schoolName)}</h1><p>${esc(st.settings.address)}<br>${esc(st.settings.phone)} · ${esc(st.settings.email)}</p></div>
        <div style="text-align:right"><span class="tag">FEE RECEIPT</span><p style="margin-top:6px"><strong>${esc(p.receiptNo)}</strong><br>${D.formatLongDate(p.date)}</p></div>
      </div>
      <div class="grid">
        <div><strong>Student:</strong> ${esc(s.name)} (${esc(s.admNo)})<br><strong>Class / Section:</strong> ${esc(s.className)} – ${esc(s.section)}</div>
        <div><strong>Guardian:</strong> ${esc(s.guardian)}<br><strong>Mode / Ref:</strong> ${esc(p.mode)} · ${esc(p.ref)}</div>
      </div>
      <table><thead><tr><th>Description</th><th class="num">Amount</th></tr></thead><tbody>
        <tr><td>${esc(p.note||'School fee installment')}</td><td class="num">${D.formatINR(p.amount)}</td></tr>
        ${p.discount?`<tr><td>Concession / Discount applied</td><td class="num">− ${D.formatINR(p.discount)}</td></tr>`:''}
        <tr class="tot"><td>Total Received</td><td class="num">${D.formatINR(p.amount)}</td></tr>
      </tbody></table>
      <p style="margin-top:14px">Remaining student balance after all payments: <strong>${D.formatINR(fee.balance)}</strong> (Status: ${esc(fee.status)})</p>
      <div class="ft"><span>Simulated Demo Receipt · No real payment processed</span><span>Creation Labz School ERP</span></div>
    `);
  }

  function openReportCard(examId,studentId){
    const st=S.get();
    const ex=st.exams.find(e=>e.id===examId);
    const stu=st.students.find(x=>x.id===studentId);
    if(!ex||!stu) return;
    const m=(st.marks[examId]&&st.marks[examId][studentId])||{};
    let tot=0,maxTot=0;
    const rows=ex.subjects.map(sub=>{
      const val=Number(m[sub])||0;
      tot+=val;maxTot+=ex.maxMarks;
      const pct=Math.round((val/ex.maxMarks)*100);
      return `<tr><td>${esc(sub)}</td><td class="num">${val}</td><td class="num">${ex.maxMarks}</td><td class="num">${pct}%</td><td class="num"><strong>${S.gradeFor(pct)}</strong></td></tr>`;
    }).join('');
    const overall=maxTot?Math.round((tot/maxTot)*100):0;
    const att=S.getStudentAttendance(studentId);
    D.openPrintDoc(`Report Card — ${stu.name}`,`
      <div class="hdr">
        <div><h1>${esc(st.settings.schoolName)}</h1><p>${esc(ex.name)} · Session ${D.activeSession().fullLabel}</p></div>
        <span class="tag">REPORT CARD</span>
      </div>
      <div class="grid">
        <div><strong>Student:</strong> ${esc(stu.name)}<br><strong>Admission No:</strong> ${esc(stu.admNo)}</div>
        <div><strong>Class:</strong> ${esc(stu.className)} – ${esc(stu.section)} (Roll ${esc(stu.rollNo)})<br><strong>Attendance:</strong> ${att.pct}% (${att.present}/${att.total} days)</div>
      </div>
      <table><thead><tr><th>Subject</th><th class="num">Marks</th><th class="num">Max</th><th class="num">%</th><th class="num">Grade</th></tr></thead><tbody>
        ${rows}
        <tr class="tot"><td>Grand Total</td><td class="num">${tot}</td><td class="num">${maxTot}</td><td class="num">${overall}%</td><td class="num">${S.gradeFor(overall)}</td></tr>
      </tbody></table>
      <div class="ft"><span>Exam Date: ${D.formatDate(ex.date)}</span><span>Simulated Demo Report Card</span></div>
    `);
  }

  function openStudentModal(existing){
    const st=existing||{name:'',className:'Class V',section:'A',guardian:'',phone:'',email:'',area:'Kolkata',usesBus:false,routeId:'',concession:0,admDate:D.todayISO()};
    const routes=S.get().routes;
    showModal(`<h3>${existing?'Edit student':'Add demo student'}</h3>
      <form id="stu-form">
        <div class="fgrid">
          <label class="fld">Full name *<input required name="name" value="${esc(st.name)}" placeholder="e.g., Rohan Sen"></label>
          <label class="fld">Guardian name *<input required name="guardian" value="${esc(st.guardian)}" placeholder="e.g., Amit Sen"></label>
          <label class="fld">Class<select name="className">${S.CLASSES.map(c=>`<option${c===st.className?' selected':''}>${c}</option>`).join('')}</select></label>
          <label class="fld">Section<select name="section">${S.SECTIONS.map(sec=>`<option${sec===st.section?' selected':''}>${sec}</option>`).join('')}</select></label>
          <label class="fld">Sample mobile<input name="phone" value="${esc(st.phone)}" inputmode="numeric" maxlength="10" placeholder="9830000000"></label>
          <label class="fld">Admission date<input type="date" name="admDate" max="${D.todayISO()}" value="${esc(st.admDate)}"></label>
          <label class="fld">Annual concession (₹)<input type="number" name="concession" min="0" max="20000" value="${Number(st.concession)||0}"></label>
          <label class="fld">Bus route<select name="routeId"><option value="">No transport</option>${routes.map(r=>`<option value="${r.id}"${r.id===st.routeId?' selected':''}>${esc(r.name)}</option>`).join('')}</select></label>
        </div>
        <div id="stu-err"></div>
        <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:8px">
          <button type="button" class="btn sec" data-close>Cancel</button>
          <button type="submit" class="btn">${existing?'Save changes':'Add student'}</button>
        </div>
      </form>`);
    $('#stu-form').onsubmit=e=>{
      e.preventDefault();
      const fd=Object.fromEntries(new FormData(e.target));
      fd.usesBus=Boolean(fd.routeId);
      try{
        if(existing){S.updateStudent(existing.id,fd);toast('Student updated.');}
        else{S.addStudent(fd);toast('Demo student added.');}
        closeModal();renderView();
      }catch(err){$('#stu-err').innerHTML=`<div class="err">${esc(err.message)}</div>`;}
    };
  }

  function openStudentProfile(id){
    const fee=S.getStudentFee(id);
    if(!fee) return;
    const st=fee.student, att=S.getStudentAttendance(id), state=S.get();
    const examsHtml=state.exams.map(ex=>{
      const m=(state.marks[ex.id]&&state.marks[ex.id][id])||{};
      const vals=ex.subjects.map(sub=>Number(m[sub])||0);
      const tot=vals.reduce((a,b)=>a+b,0);
      const pct=Math.round((tot/(ex.subjects.length*ex.maxMarks))*100);
      return `<tr><td>${esc(ex.name)}</td><td class="num">${tot}/${ex.subjects.length*ex.maxMarks}</td><td class="num">${pct}% (${S.gradeFor(pct)})</td><td class="num"><button class="btn sm sec" data-rc="${ex.id}">PDF</button></td></tr>`;
    }).join('');
    showModal(`<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:12px">
        <div><h3>${esc(st.name)}</h3><p style="font-size:13px;color:#545d6e">${esc(st.admNo)} · ${esc(st.className)}-${esc(st.section)} · Roll ${esc(st.rollNo)}</p></div>
        <button class="btn sm sec" data-close>Close</button>
      </div>
      <div class="grid-3" style="margin-bottom:14px">
        <div class="kpi"><label>Attendance</label><strong>${att.pct}%</strong><span>${att.present}P · ${att.absent}A · ${att.leave}L</span></div>
        <div class="kpi"><label>Paid</label><strong>${D.formatINR(fee.paid)}</strong><span>of ${D.formatINR(fee.netDue)}</span></div>
        <div class="kpi"><label>Balance</label><strong>${D.formatINR(fee.balance)}</strong><span>${fee.overdue?'Overdue':fee.status}</span></div>
      </div>
      <h4 style="margin:12px 0 6px;font-size:13.5px">Payment history</h4>
      <div class="tbl-wrap" style="margin-bottom:14px"><table><thead><tr><th>Date</th><th>Receipt</th><th>Mode</th><th class="num">Amount</th><th></th></tr></thead><tbody>
      ${fee.payments.length?fee.payments.map(p=>`<tr><td>${D.formatDate(p.date)}</td><td>${esc(p.receiptNo)}</td><td>${esc(p.mode)}</td><td class="num">${D.formatINR(p.amount)}</td><td class="num"><button class="btn sm sec" data-pr="${p.id}">PDF</button></td></tr>`).join(''):'<tr><td colspan="5" class="empty">No payments recorded yet.</td></tr>'}
      </tbody></table></div>
      <h4 style="margin:12px 0 6px;font-size:13.5px">Examination results</h4>
      <div class="tbl-wrap"><table><thead><tr><th>Exam</th><th class="num">Total</th><th class="num">Grade</th><th></th></tr></thead><tbody>${examsHtml}</tbody></table></div>`);
    $('#erp-modal-body').querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>openReceipt(b.dataset.pr));
    $('#erp-modal-body').querySelectorAll('[data-rc]').forEach(b=>b.onclick=()=>openReportCard(b.dataset.rc,id));
  }

  function openPayModal(studentId){
    const fee=S.getStudentFee(studentId);
    if(!fee) return;
    if(fee.balance<=0) return toast('No pending balance for this student.');
    showModal(`<h3>Record simulated fee payment</h3>
      <p style="font-size:13px;color:#545d6e;margin-bottom:12px"><strong>${esc(fee.student.name)}</strong> (${esc(fee.student.className)}-${esc(fee.student.section)}) · Pending: <strong>${D.formatINR(fee.balance)}</strong></p>
      <form id="pay-form">
        <div class="fgrid">
          <label class="fld">Payment amount (₹) *<input type="number" name="amount" required min="1" max="${fee.balance}" value="${fee.balance}"></label>
          <label class="fld">Concession / Discount (₹)<input type="number" name="discount" min="0" max="${fee.balance}" value="0"></label>
          <label class="fld">Payment mode<select name="mode">${S.PAY_MODES.map(m=>`<option>${m}</option>`).join('')}</select></label>
          <label class="fld">Payment date<input type="date" name="date" max="${D.todayISO()}" value="${D.todayISO()}"></label>
        </div>
        <label class="fld">Reference / Transaction ID (optional)<input name="ref" placeholder="Leave blank to auto-generate"></label>
        <label class="fld">Note<input name="note" value="School fee payment"></label>
        <div id="pay-err"></div>
        <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:8px">
          <button type="button" class="btn sec" data-close>Cancel</button>
          <button type="submit" class="btn">Save &amp; generate receipt</button>
        </div>
      </form>`);
    $('#pay-form').onsubmit=e=>{
      e.preventDefault();
      const fd=Object.fromEntries(new FormData(e.target));
      try{
        const p=S.recordPayment({studentId,amount:fd.amount,discount:fd.discount,mode:fd.mode,date:fd.date,note:fd.note,ref:fd.ref});
        closeModal();renderView();
        toast(`Payment saved · Receipt ${p.receiptNo}`);
      }catch(err){$('#pay-err').innerHTML=`<div class="err">${esc(err.message)}</div>`;}
    };
  }

  function renderDashboard(view,actions){
    const stats=S.getDashboardStats();
    const st=S.get();
    actions.innerHTML=`
      <select id="dash-range" style="min-height:36px;padding:4px 10px;border-radius:10px;border:1px solid #d4dae8;background:#fff;font-size:13px">
        <option value="7d"${UI.dashRange==='7d'?' selected':''}>Last 7 school days</option>
        <option value="6m"${UI.dashRange==='6m'?' selected':''}>Last 6 months</option>
      </select>
      <button class="btn" id="qa-stu">+ Add student</button>
    `;
    const attSeries=UI.dashRange==='6m'?stats.attTrend:stats.attTrend.slice(-5);
    const feeSeries=UI.dashRange==='6m'?stats.monthlyTrend:stats.monthlyTrend.slice(-4);

    view.innerHTML=`
      <div class="quick-row">
        <button class="btn sm" data-go="attendance">Mark attendance</button>
        <button class="btn sm sec" data-go="fees">Collect fees</button>
        <button class="btn sm sec" data-go="notices">Publish notice</button>
        <button class="btn sm sec" data-go="reports">Download reports</button>
        <button class="btn sm sec" data-preview="images/school-erp/admin-dashboard.webp">Concept UI preview</button>
      </div>
      <div class="kpi-grid">
        <button class="kpi" data-go="students"><label>Total students</label><strong>${stats.totalStudents}</strong><span>Across ${stats.totalClasses} classes</span></button>
        <button class="kpi" data-go="teachers"><label>Total teachers</label><strong>${stats.totalTeachers}</strong><span>Active faculty</span></button>
        <button class="kpi" data-go="attendance"><label>Today's attendance</label><strong>${stats.todayAtt.total?stats.todayAtt.pct+'%':'—'}</strong><span>${stats.todayAtt.present} present · ${stats.todayAtt.absent} absent</span></button>
        <button class="kpi" data-go="fees"><label>Collected fees</label><strong>${D.formatINR(stats.totalCollected)}</strong><span>This month: ${D.formatINR(stats.monthlyCollected)}</span></button>
      </div>
      <div class="kpi-grid" style="grid-template-columns:repeat(3,1fr)">
        <button class="kpi" data-go="fees"><label>Pending fees</label><strong>${D.formatINR(stats.totalPending)}</strong><span>${stats.overdueCount} overdue students</span></button>
        <button class="kpi" data-go="classes"><label>Total classes</label><strong>${stats.totalClasses}</strong><span>Sections A &amp; B</span></button>
        <button class="kpi" data-go="notices"><label>Published notices</label><strong>${stats.publishedNotices.length}</strong><span>Synced to school website</span></button>
      </div>
      <div class="grid-2">
        <section class="card"><div class="card-head"><h2>Attendance trends (%)</h2><span class="badge b-blue">Updated ${D.formatDate(D.todayISO())}</span></div>${barChartSVG(attSeries,'pct','label',v=>v+'%','#213dff')}</section>
        <section class="card"><div class="card-head"><h2>Monthly fee collection</h2><span class="badge b-ok">INR</span></div>${barChartSVG(feeSeries,'amount','label',v=>'₹'+Math.round(v/1000)+'k','#126b3f')}</section>
      </div>
      <div class="grid-3">
        <section class="card"><div class="card-head"><h2>Paid vs pending fees</h2></div>${donutSVG(stats.totalCollected,stats.totalPending,'Collected','Pending')}</section>
        <section class="card"><div class="card-head"><h2>Class distribution</h2></div>${barChartSVG(stats.classDist,'count','short',v=>v+' stu','#4f67ff')}</section>
        <section class="card"><div class="card-head"><h2>Monthly admissions</h2></div>${barChartSVG(stats.admissionTrend,'count','label',v=>v+' adm','#0f766e')}</section>
      </div>
      <div class="grid-2">
        <section class="card">
          <div class="card-head"><h2>Recent transactions</h2><button class="btn sm sec" data-go="fees">View all</button></div>
          <div class="tbl-wrap"><table><thead><tr><th>Student</th><th>Mode</th><th class="num">Amount</th><th></th></tr></thead><tbody>
          ${stats.recentPayments.map(p=>{
            const stu=st.students.find(x=>x.id===p.studentId);
            return `<tr><td><strong>${esc(stu?stu.name:'Removed')}</strong><div style="font-size:11.5px;color:#545d6e">${D.formatDate(p.date)} · ${esc(p.receiptNo)}</div></td><td><span class="badge b-gray">${esc(p.mode)}</span></td><td class="num"><strong>${D.formatINR(p.amount)}</strong></td><td class="num"><button class="btn sm sec" data-pr="${p.id}">PDF</button></td></tr>`;
          }).join('')}
          </tbody></table></div>
        </section>
        <section class="card">
          <div class="card-head"><h2>Upcoming events &amp; recent notices</h2></div>
          ${stats.upcomingEvents.slice(0,3).map(e=>`<div style="padding:10px 0;border-bottom:1px solid #edf0f7"><span class="badge b-ok">Upcoming · ${D.formatDate(e.date)}</span><div style="font-weight:700;margin-top:4px">${esc(e.title)}</div><div style="font-size:12.5px;color:#545d6e">${esc(e.time)} · ${esc(e.venue)}</div></div>`).join('')}
          ${stats.publishedNotices.slice(0,2).map(n=>`<div style="padding:10px 0;border-bottom:1px solid #edf0f7"><span class="badge b-blue">Notice · ${D.formatDate(n.date)}</span><div style="font-weight:600;margin-top:4px">${esc(n.title)}</div></div>`).join('')}
        </section>
      </div>
    `;
    $('#dash-range').onchange=e=>{UI.dashRange=e.target.value;renderView();};
    $('#qa-stu').onclick=()=>openStudentModal(null);
    view.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
    view.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>openReceipt(b.dataset.pr));
    view.querySelectorAll('[data-preview]').forEach(b=>b.onclick=()=>G.openLightbox([{src:'/'+b.dataset.preview,title:'Admin overview concept'}],0));
    bindTips(view);
  }

  function renderStudents(view,actions){
    actions.innerHTML=`<button class="btn sec" id="exp-stu">Export CSV</button><button class="btn" id="add-stu">+ Add student</button>`;
    const st=S.get();
    const list=st.students.filter(s=>{
      const q=UI.stuSearch.toLowerCase();
      if(q&&!`${s.name} ${s.admNo} ${s.rollNo} ${s.guardian}`.toLowerCase().includes(q)) return false;
      if(UI.stuClass&&s.className!==UI.stuClass) return false;
      if(UI.stuSec&&s.section!==UI.stuSec) return false;
      return true;
    });
    view.innerHTML=`
      <div class="card">
        <div class="toolbar">
          <input type="search" id="stu-q" placeholder="Search name, admission no. or roll no." value="${esc(UI.stuSearch)}">
          <select id="stu-c"><option value="">All classes</option>${S.CLASSES.map(c=>`<option${c===UI.stuClass?' selected':''}>${c}</option>`).join('')}</select>
          <select id="stu-s"><option value="">All sections</option>${S.SECTIONS.map(sec=>`<option${sec===UI.stuSec?' selected':''}>Section ${sec}</option>`).join('')}</select>
          <button class="btn sm sec" data-preview="images/school-erp/student-directory.webp">Concept UI</button>
        </div>
        <div class="tbl-wrap"><table><thead><tr><th>Student</th><th>Adm No</th><th>Class</th><th>Guardian</th><th class="num">Att.</th><th class="num">Fee Status</th><th>Actions</th></tr></thead><tbody>
        ${list.length?list.map(s=>{
          const att=S.getStudentAttendance(s.id);
          const fee=S.getStudentFee(s.id);
          const bc=fee.status==='Paid'?'b-ok':fee.overdue?'b-bad':'b-warn';
          return `<tr>
            <td><strong>${esc(s.name)}</strong><div style="font-size:11.5px;color:#545d6e">Roll ${esc(s.rollNo)}</div></td>
            <td>${esc(s.admNo)}</td>
            <td>${esc(s.className)}–${esc(s.section)}</td>
            <td>${esc(s.guardian)}<div style="font-size:11.5px;color:#545d6e">${esc(s.phone)}</div></td>
            <td class="num">${att.total?att.pct+'%':'—'}</td>
            <td class="num"><span class="badge ${bc}">${fee.overdue?'Overdue':fee.status}</span></td>
            <td style="white-space:nowrap">
              <button class="btn sm sec" data-view="${s.id}">Profile</button>
              <button class="btn sm sec" data-edit="${s.id}">Edit</button>
              <button class="btn sm danger" data-del="${s.id}">Delete</button>
            </td>
          </tr>`;
        }).join(''):'<tr><td colspan="7" class="empty">No matching students found.</td></tr>'}
        </tbody></table></div>
      </div>
    `;
    $('#stu-q').oninput=e=>{
      const pos=e.target.selectionStart||0;
      UI.stuSearch=e.target.value;
      renderView();
      const inp=$('#stu-q');if(inp){inp.focus();inp.setSelectionRange(pos,pos);}
    };
    $('#stu-c').onchange=e=>{UI.stuClass=e.target.value;renderView();};
    $('#stu-s').onchange=e=>{UI.stuSec=e.target.value.replace('Section ','');renderView();};
    $('#add-stu').onclick=()=>openStudentModal(null);
    $('#exp-stu').onclick=()=>D.downloadCSV('meadowbrook-students.csv',[
      ['Admission No','Roll','Name','Class','Section','Guardian','Phone','Admission Date','Bus'],
      ...list.map(s=>[s.admNo,s.rollNo,s.name,s.className,s.section,s.guardian,s.phone,s.admDate,s.usesBus?'Yes':'No'])
    ]);
    view.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>openStudentProfile(b.dataset.view));
    view.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>openStudentModal(st.students.find(x=>x.id===b.dataset.edit)));
    view.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{
      const target=st.students.find(x=>x.id===b.dataset.del);
      if(!target) return;
      showModal(`<h3>Delete student record?</h3><p style="font-size:13.5px;color:#545d6e;margin-bottom:16px">Remove <strong>${esc(target.name)}</strong> (${esc(target.admNo)}) and their demo fee/attendance records?</p><div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn sec" data-close>Cancel</button><button class="btn danger" id="confirm-del">Delete</button></div>`);
      $('#confirm-del').onclick=()=>{S.deleteStudent(target.id);closeModal();toast('Student deleted.');renderView();};
    });
    view.querySelectorAll('[data-preview]').forEach(b=>b.onclick=()=>G.openLightbox([{src:'/'+b.dataset.preview,title:'Student directory concept'}],0));
  }

  function renderTeachers(view,actions){
    actions.innerHTML=`<button class="btn" id="add-t">+ Add teacher</button>`;
    const st=S.get();
    view.innerHTML=`<div class="grid-3">${st.teachers.map(t=>`
      <article class="card">
        <div style="display:flex;justify-content:space-between;gap:8px"><h3>${esc(t.name)}</h3><span class="badge b-blue">${esc(t.exp)}</span></div>
        <p style="color:#213dff;font-weight:600;font-size:13px;margin:4px 0 8px">${esc(t.subject)} · ${esc(t.role)}</p>
        <p style="font-size:12.5px;color:#545d6e">Classes: ${esc(t.classes.join(', '))}<br>${esc(t.phone)} · ${esc(t.email)}</p>
        <button class="btn sm sec" style="margin-top:12px" data-te="${t.id}">Edit allocation</button>
      </article>
    `).join('')}</div>`;
    function openT(t){
      const x=t||{name:'',subject:'Mathematics',role:'Subject Teacher',exp:'4 yrs',phone:'',email:'',classes:['Class V']};
      showModal(`<h3>${t?'Edit teacher allocation':'Add teacher'}</h3>
        <form id="tf">
          <div class="fgrid">
            <label class="fld">Full name *<input required name="name" value="${esc(x.name)}"></label>
            <label class="fld">Subject<select name="subject">${S.SUBJECTS.map(sub=>`<option${sub===x.subject?' selected':''}>${sub}</option>`).join('')}</select></label>
            <label class="fld">Role<input name="role" value="${esc(x.role)}"></label>
            <label class="fld">Experience<input name="exp" value="${esc(x.exp)}"></label>
            <label class="fld">Phone<input name="phone" value="${esc(x.phone)}"></label>
            <label class="fld">Email<input name="email" value="${esc(x.email)}"></label>
          </div>
          <label class="fld">Assigned classes (comma-separated)<input name="classes" value="${esc(x.classes.join(', '))}"></label>
          <div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" class="btn sec" data-close>Cancel</button><button class="btn" type="submit">Save</button></div>
        </form>`);
      $('#tf').onsubmit=e=>{
        e.preventDefault();
        const fd=Object.fromEntries(new FormData(e.target));
        fd.classes=fd.classes.split(',').map(s=>s.trim()).filter(Boolean);
        if(t) S.updateTeacher(t.id,fd);else S.addTeacher(fd);
        closeModal();toast('Teacher saved.');renderView();
      };
    }
    $('#add-t').onclick=()=>openT(null);
    view.querySelectorAll('[data-te]').forEach(b=>b.onclick=()=>openT(st.teachers.find(t=>t.id===b.dataset.te)));
  }

  function renderClasses(view,actions){
    actions.innerHTML='';
    const st=S.get();
    view.innerHTML=`<div class="grid-3">${st.classes.map(c=>{
      const cnt=st.students.filter(s=>s.className===c.name).length;
      const teacher=st.teachers.find(t=>t.id===c.classTeacherId);
      const pct=Math.min(100,Math.round((cnt/c.capacity)*100));
      return `<article class="card">
        <div class="card-head"><h3>${esc(c.name)}</h3><span class="badge b-blue">${esc(c.room)}</span></div>
        <p style="font-size:13px;color:#545d6e;margin-bottom:10px">Class Teacher: <strong>${esc(teacher?teacher.name:'Unassigned')}</strong><br>Sections: ${esc(c.sections.join(', '))}</p>
        <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:5px"><span>${cnt} students enrolled</span><span>${c.capacity} capacity</span></div>
        <div class="progress-bar"><i style="width:${pct}%"></i></div>
      </article>`;
    }).join('')}</div>`;
  }

  function renderAttendance(view,actions){
    const today=D.todayISO();
    if(D.isFutureISO(UI.attDate)) UI.attDate=today;
    const st=S.get();
    const students=st.students.filter(s=>s.className===UI.attClass&&s.section===UI.attSec);
    const key=`${UI.attDate}|${UI.attClass}|${UI.attSec}`;
    const saved=st.attendance[key]||{};
    if(!UI.attDraft||UI.attDraft._key!==key){
      UI.attDraft={_key:key};
      students.forEach(s=>{UI.attDraft[s.id]=saved[s.id]||'P';});
    }
    const vals=students.map(s=>UI.attDraft[s.id]||'P');
    const pCnt=vals.filter(v=>v==='P').length;
    const pct=students.length?Math.round((pCnt/students.length)*100):0;

    // Class-wise attendance today/selected date
    const clsChart=S.CLASSES.map(c=>{
      let p=0,t=0;
      S.SECTIONS.forEach(sec=>{
        const r=st.attendance[`${UI.attDate}|${c}|${sec}`];
        if(r) Object.values(r).forEach(v=>{t++;if(v==='P') p++;});
      });
      return {short:c.replace('Class ',''),pct:t?Math.round((p/t)*100):0};
    });

    actions.innerHTML=`
      <button class="btn sec" id="att-csv">CSV</button>
      <button class="btn sec" id="att-pdf">PDF</button>
      <button class="btn" id="att-save">Save attendance</button>
    `;
    view.innerHTML=`
      <div class="card">
        <div class="toolbar">
          <select id="att-c">${S.CLASSES.map(c=>`<option${c===UI.attClass?' selected':''}>${c}</option>`).join('')}</select>
          <select id="att-s">${S.SECTIONS.map(sec=>`<option${sec===UI.attSec?' selected':''}>Section ${sec}</option>`).join('')}</select>
          <input type="date" id="att-d" max="${today}" value="${UI.attDate}">
          <button class="btn sm sec" id="mark-all">Mark all present</button>
          <span class="badge b-blue">${pct}% Present (${pCnt}/${students.length})</span>
          <button class="btn sm sec" data-preview="images/school-erp/mark-attendance.webp">Concept UI</button>
        </div>
        <p style="font-size:12.5px;color:#545d6e;margin-bottom:12px">Future dates are disabled. Saving overwrites the existing date/class/section entry so duplicates are never created. ${Object.keys(saved).length?'<strong style="color:#126b3f">Saved record loaded — edits will update it.</strong>':'New entry for this date.'}</p>
        <div class="tbl-wrap"><table><thead><tr><th>Roll</th><th>Student</th><th>Admission No</th><th class="num">Status</th></tr></thead><tbody>
        ${students.length?students.map(s=>{
          const cur=UI.attDraft[s.id]||'P';
          return `<tr><td>${esc(s.rollNo)}</td><td><strong>${esc(s.name)}</strong></td><td>${esc(s.admNo)}</td><td class="num"><div class="att-toggle">
            <button type="button" class="${cur==='P'?'sel-P':''}" data-sid="${s.id}" data-v="P">Present</button>
            <button type="button" class="${cur==='A'?'sel-A':''}" data-sid="${s.id}" data-v="A">Absent</button>
            <button type="button" class="${cur==='L'?'sel-L':''}" data-sid="${s.id}" data-v="L">Leave</button>
          </div></td></tr>`;
        }).join(''):'<tr><td colspan="4" class="empty">No students enrolled in this class and section.</td></tr>'}
        </tbody></table></div>
      </div>
      <div class="card">
        <div class="card-head"><h2>Class-wise attendance on ${D.formatDate(UI.attDate)} (%)</h2><button class="btn sm sec" data-preview="images/school-erp/attendance-report.webp">Report concept</button></div>
        ${barChartSVG(clsChart,'pct','short',v=>v+'%','#213dff')}
      </div>
    `;
    $('#att-c').onchange=e=>{UI.attClass=e.target.value;UI.attDraft=null;renderView();};
    $('#att-s').onchange=e=>{UI.attSec=e.target.value.replace('Section ','');UI.attDraft=null;renderView();};
    $('#att-d').onchange=e=>{
      if(D.isFutureISO(e.target.value)){toast('Future dates are not allowed.');e.target.value=today;return;}
      UI.attDate=e.target.value;UI.attDraft=null;renderView();
    };
    $('#mark-all').onclick=()=>{students.forEach(s=>UI.attDraft[s.id]='P');renderView();};
    view.querySelectorAll('[data-sid]').forEach(b=>b.onclick=()=>{UI.attDraft[b.dataset.sid]=b.dataset.v;renderView();});
    $('#att-save').onclick=()=>{
      const entries={};students.forEach(s=>entries[s.id]=UI.attDraft[s.id]||'P');
      try{
        const res=S.saveAttendance(UI.attDate,UI.attClass,UI.attSec,entries);
        toast(res.updated?'Attendance updated (no duplicate created).':'Attendance saved.');
        renderView();
      }catch(err){toast(err.message);}
    };
    $('#att-csv').onclick=()=>D.downloadCSV(`attendance-${UI.attDate}-${UI.attClass}-${UI.attSec}.csv`,[
      ['Date','Class','Section','Roll','Name','Status'],
      ...students.map(s=>[UI.attDate,UI.attClass,UI.attSec,s.rollNo,s.name,UI.attDraft[s.id]==='A'?'Absent':UI.attDraft[s.id]==='L'?'Leave':'Present'])
    ]);
    $('#att-pdf').onclick=()=>D.openPrintDoc(`Attendance ${UI.attClass}-${UI.attSec} ${UI.attDate}`,`
      <div class="hdr"><div><h1>Attendance Sheet</h1><p>${esc(UI.attClass)} – ${esc(UI.attSec)} · ${D.formatLongDate(UI.attDate)}</p></div><span class="tag">${pct}% PRESENT</span></div>
      <table><thead><tr><th>Roll</th><th>Student</th><th>Admission No</th><th>Status</th></tr></thead><tbody>
      ${students.map(s=>`<tr><td>${esc(s.rollNo)}</td><td>${esc(s.name)}</td><td>${esc(s.admNo)}</td><td>${UI.attDraft[s.id]==='A'?'Absent':UI.attDraft[s.id]==='L'?'Leave':'Present'}</td></tr>`).join('')}
      </tbody></table><div class="ft"><span>Generated ${D.formatLongDate(today)}</span><span>Meadowbrook ERP Demo</span></div>`);
    view.querySelectorAll('[data-preview]').forEach(b=>b.onclick=()=>G.openLightbox([{src:'/'+b.dataset.preview,title:'Attendance module concept'}],0));
    bindTips(view);
  }

  function renderFees(view,actions){
    actions.innerHTML=`<button class="btn sec" id="fee-csv">Export payments CSV</button><button class="btn sec" data-preview="images/school-erp/fee-tracker.webp">Concept UI</button>`;
    const ledgers=S.getAllFees();
    const filtered=ledgers.filter(f=>{
      const q=UI.feeSearch.toLowerCase();
      if(q&&!`${f.student.name} ${f.student.admNo} ${f.student.className}`.toLowerCase().includes(q)) return false;
      if(UI.feeFilter==='paid'&&f.status!=='Paid') return false;
      if(UI.feeFilter==='partial'&&f.status!=='Partial') return false;
      if(UI.feeFilter==='pending'&&f.status!=='Pending') return false;
      if(UI.feeFilter==='overdue'&&!f.overdue) return false;
      return true;
    });
    const totPaid=ledgers.reduce((a,f)=>a+f.paid,0);
    const totBal=ledgers.reduce((a,f)=>a+f.balance,0);
    const stats=S.getDashboardStats();

    view.innerHTML=`
      <div class="kpi-grid" style="grid-template-columns:repeat(3,1fr)">
        <div class="kpi"><label>Total collected</label><strong>${D.formatINR(totPaid)}</strong><span>This month: ${D.formatINR(stats.monthlyCollected)}</span></div>
        <div class="kpi"><label>Outstanding balance</label><strong>${D.formatINR(totBal)}</strong><span>Due date: ${D.formatDate(S.get().dueDate)}</span></div>
        <div class="kpi"><label>Overdue accounts</label><strong>${stats.overdueCount}</strong><span>Students past due date</span></div>
      </div>
      <div class="card">
        <div class="toolbar">
          <input type="search" id="fee-q" placeholder="Search student or admission no." value="${esc(UI.feeSearch)}">
          <select id="fee-f">
            <option value="all"${UI.feeFilter==='all'?' selected':''}>All statuses</option>
            <option value="paid"${UI.feeFilter==='paid'?' selected':''}>Paid</option>
            <option value="partial"${UI.feeFilter==='partial'?' selected':''}>Partially Paid</option>
            <option value="pending"${UI.feeFilter==='pending'?' selected':''}>Pending</option>
            <option value="overdue"${UI.feeFilter==='overdue'?' selected':''}>Overdue</option>
          </select>
          <button class="btn sm sec" data-preview="images/school-erp/fee-receipt.webp">Receipt concept</button>
        </div>
        <div class="tbl-wrap"><table><thead><tr><th>Student</th><th class="num">Net Fee</th><th class="num">Paid</th><th class="num">Balance</th><th>Status</th><th>Action</th></tr></thead><tbody>
        ${filtered.length?filtered.map(f=>{
          const bc=f.status==='Paid'?'b-ok':f.overdue?'b-bad':'b-warn';
          return `<tr>
            <td><strong>${esc(f.student.name)}</strong><div style="font-size:11.5px;color:#545d6e">${esc(f.student.className)}–${esc(f.student.section)} · ${esc(f.student.admNo)}</div></td>
            <td class="num">${D.formatINR(f.netDue)}</td>
            <td class="num">${D.formatINR(f.paid)}</td>
            <td class="num"><strong>${D.formatINR(f.balance)}</strong></td>
            <td><span class="badge ${bc}">${f.overdue?'Overdue':f.status}</span></td>
            <td style="white-space:nowrap">
              ${f.balance>0?`<button class="btn sm" data-pay="${f.student.id}">Record payment</button>`:''}
              ${f.payments[0]?`<button class="btn sm sec" data-pr="${f.payments[0].id}">Receipt PDF</button>`:''}
            </td>
          </tr>`;
        }).join(''):'<tr><td colspan="6" class="empty">No matching fee records.</td></tr>'}
        </tbody></table></div>
      </div>
      <div class="card"><div class="card-head"><h2>Monthly collection summary</h2></div>${barChartSVG(stats.monthlyTrend,'amount','label',v=>'₹'+Math.round(v/1000)+'k','#126b3f')}</div>
    `;
    $('#fee-q').oninput=e=>{
      const pos=e.target.selectionStart||0;
      UI.feeSearch=e.target.value;
      renderView();
      const inp=$('#fee-q');if(inp){inp.focus();inp.setSelectionRange(pos,pos);}
    };
    $('#fee-f').onchange=e=>{UI.feeFilter=e.target.value;renderView();};
    $('#fee-csv').onclick=()=>{
      const st=S.get();
      D.downloadCSV('meadowbrook-payments.csv',[
        ['Receipt No','Date','Student','Class','Mode','Amount','Discount','Reference','Note'],
        ...st.payments.map(p=>{const stu=st.students.find(x=>x.id===p.studentId);return [p.receiptNo,p.date,stu?stu.name:'',stu?stu.className:'',p.mode,p.amount,p.discount,p.ref,p.note];})
      ]);
    };
    view.querySelectorAll('[data-pay]').forEach(b=>b.onclick=()=>openPayModal(b.dataset.pay));
    view.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>openReceipt(b.dataset.pr));
    actions.querySelectorAll('[data-preview]').forEach(b=>b.onclick=()=>G.openLightbox([{src:'/'+b.dataset.preview,title:'Fee tracker concept'}],0));
    view.querySelectorAll('[data-preview]').forEach(b=>b.onclick=()=>G.openLightbox([{src:'/'+b.dataset.preview,title:'Fee receipt concept'}],0));
    bindTips(view);
  }

  function renderExams(view,actions){
    const st=S.get();
    if(!UI.examId&&st.exams[0]) UI.examId=st.exams[0].id;
    const ex=st.exams.find(e=>e.id===UI.examId)||st.exams[0];
    actions.innerHTML=`<button class="btn" id="new-exam">+ Create exam</button>`;
    const students=st.students.filter(s=>s.className===UI.examClass);
    view.innerHTML=`
      <div class="card">
        <div class="toolbar">
          <select id="ex-sel">${st.exams.map(e=>`<option value="${e.id}"${e.id===ex.id?' selected':''}>${esc(e.name)}</option>`).join('')}</select>
          <select id="ex-cls">${S.CLASSES.map(c=>`<option${c===UI.examClass?' selected':''}>${c}</option>`).join('')}</select>
          <button class="btn sm sec" data-preview="images/school-modules/report-card.webp">Report card concept</button>
          <button class="btn sm sec" data-preview="images/school-modules/exam-results.webp">Results concept</button>
        </div>
        <div class="tbl-wrap"><table><thead><tr><th>Student</th>${ex.subjects.map(s=>`<th class="num">${esc(s.slice(0,4))}</th>`).join('')}<th class="num">Total</th><th class="num">Grade</th><th>Report Card</th></tr></thead><tbody>
        ${students.map(s=>{
          const m=(st.marks[ex.id]&&st.marks[ex.id][s.id])||{};
          const tot=ex.subjects.reduce((a,sub)=>a+(Number(m[sub])||0),0);
          const pct=Math.round((tot/(ex.subjects.length*ex.maxMarks))*100);
          return `<tr><td><strong>${esc(s.name)}</strong></td>${ex.subjects.map(sub=>`<td class="num">${Number(m[sub])||0}</td>`).join('')}<td class="num">${tot}/${ex.subjects.length*ex.maxMarks}</td><td class="num"><span class="badge b-blue">${S.gradeFor(pct)}</span></td><td style="white-space:nowrap"><button class="btn sm sec" data-em="${s.id}">Edit marks</button> <button class="btn sm" data-rc="${s.id}">PDF</button></td></tr>`;
        }).join('')}
        </tbody></table></div>
      </div>
    `;
    $('#ex-sel').onchange=e=>{UI.examId=e.target.value;renderView();};
    $('#ex-cls').onchange=e=>{UI.examClass=e.target.value;renderView();};
    $('#new-exam').onclick=()=>{
      showModal(`<h3>Create examination</h3><form id="ef">
        <label class="fld">Exam name *<input required name="name" placeholder="e.g., Unit Test 2"></label>
        <div class="fgrid">
          <label class="fld">Term<select name="term"><option>Term 1</option><option>Term 2</option><option>Final</option></select></label>
          <label class="fld">Max marks / subject<input type="number" name="maxMarks" value="100" min="10" max="200"></label>
        </div>
        <label class="fld">Exam date<input type="date" name="date" value="${D.todayISO()}"></label>
        <div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" class="btn sec" data-close>Cancel</button><button class="btn" type="submit">Create</button></div>
      </form>`);
      $('#ef').onsubmit=e=>{
        e.preventDefault();
        const created=S.createExam(Object.fromEntries(new FormData(e.target)));
        UI.examId=created.id;closeModal();toast('Examination created.');renderView();
      };
    };
    view.querySelectorAll('[data-em]').forEach(b=>b.onclick=()=>{
      const stu=st.students.find(x=>x.id===b.dataset.em);
      const m=(st.marks[ex.id]&&st.marks[ex.id][stu.id])||{};
      showModal(`<h3>Enter marks — ${esc(stu.name)}</h3><p style="font-size:12.5px;color:#545d6e;margin-bottom:12px">${esc(ex.name)} · Max ${ex.maxMarks} per subject</p><form id="mf"><div class="fgrid">
        ${ex.subjects.map(sub=>`<label class="fld">${esc(sub)}<input type="number" min="0" max="${ex.maxMarks}" name="${esc(sub)}" value="${Number(m[sub])||0}"></label>`).join('')}
      </div><div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" class="btn sec" data-close>Cancel</button><button class="btn" type="submit">Save marks</button></div></form>`);
      $('#mf').onsubmit=e=>{
        e.preventDefault();
        const fd=Object.fromEntries(new FormData(e.target));
        Object.keys(fd).forEach(k=>fd[k]=Math.max(0,Math.min(ex.maxMarks,Number(fd[k])||0)));
        S.saveMarks(ex.id,stu.id,fd);closeModal();toast('Marks updated.');renderView();
      };
    });
    view.querySelectorAll('[data-rc]').forEach(b=>b.onclick=()=>openReportCard(ex.id,b.dataset.rc));
    view.querySelectorAll('[data-preview]').forEach(b=>b.onclick=()=>G.openLightbox([{src:'/'+b.dataset.preview,title:'Examination module concept'}],0));
  }

  function renderHomework(view,actions){
    actions.innerHTML=`<button class="btn" id="new-hw">+ Assign homework</button>`;
    const st=S.get();
    view.innerHTML=`<div class="grid-2">${st.homework.map(h=>{
      const pct=Math.min(100,Math.round((h.submitted/Math.max(1,h.total))*100));
      return `<article class="card">
        <div class="card-head"><h3>${esc(h.title)}</h3><span class="badge b-blue">${esc(h.subject)}</span></div>
        <p style="font-size:13px;color:#545d6e;margin-bottom:8px">${esc(h.className)}–${esc(h.section)} · Due ${D.formatDate(h.dueDate)}</p>
        <p style="font-size:13px;margin-bottom:10px">${esc(h.notes)}</p>
        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px"><span>Submitted: ${h.submitted}/${h.total}</span><span>${pct}%</span></div>
        <div class="progress-bar"><i style="width:${pct}%"></i></div>
      </article>`;
    }).join('')}</div>`;
    $('#new-hw').onclick=()=>{
      showModal(`<h3>Create homework assignment</h3><form id="hf">
        <label class="fld">Title *<input required name="title" placeholder="e.g., Fractions Worksheet Ex 4.5"></label>
        <div class="fgrid">
          <label class="fld">Subject<select name="subject">${S.SUBJECTS.map(s=>`<option>${s}</option>`).join('')}</select></label>
          <label class="fld">Class<select name="className">${S.CLASSES.map(c=>`<option>${c}</option>`).join('')}</select></label>
          <label class="fld">Section<select name="section"><option>A</option><option>B</option></select></label>
          <label class="fld">Submission deadline<input type="date" name="dueDate" min="${D.todayISO()}" value="${D.addDaysISO(D.todayISO(),3)}"></label>
        </div>
        <label class="fld">Instructions<textarea name="notes" placeholder="Brief instructions for students"></textarea></label>
        <div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" class="btn sec" data-close>Cancel</button><button class="btn" type="submit">Publish assignment</button></div>
      </form>`);
      $('#hf').onsubmit=e=>{
        e.preventDefault();
        S.addHomework(Object.fromEntries(new FormData(e.target)));
        closeModal();toast('Homework assigned.');renderView();
      };
    };
  }

  function renderNotices(view,actions){
    actions.innerHTML=`<button class="btn sec" data-preview="images/school-modules/notice-sender.webp">Concept UI</button><button class="btn" id="new-n">+ New notice</button>`;
    const st=S.get();
    view.innerHTML=`<div class="card"><p style="font-size:13px;color:#545d6e;margin-bottom:12px">Published notices automatically appear on the <a href="/demo/school-premium#notices" style="color:#213dff;text-decoration:underline">Premium School Website Demo</a> and Parent App. Publication dates are capped at today.</p>
      <div class="tbl-wrap"><table><thead><tr><th>Title</th><th>Category</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead><tbody>
      ${st.notices.map(n=>`<tr>
        <td><strong>${esc(n.title)}</strong><div style="font-size:12px;color:#545d6e">${esc(n.audience)}</div></td>
        <td><span class="badge b-gray">${esc(n.category)}</span></td>
        <td style="white-space:nowrap">${D.formatDate(n.date)}</td>
        <td><span class="badge ${n.published?'b-ok':'b-warn'}">${n.published?'Published':'Draft'}</span></td>
        <td style="white-space:nowrap"><button class="btn sm sec" data-ne="${n.id}">Edit</button> <button class="btn sm danger" data-nd="${n.id}">Delete</button></td>
      </tr>`).join('')}
      </tbody></table></div></div>`;
    function openN(n){
      const x=n||{title:'',category:'Circular',audience:'All parents',date:D.todayISO(),body:'',published:true};
      showModal(`<h3>${n?'Edit notice':'Create notice'}</h3><form id="nf">
        <label class="fld">Notice title *<input required name="title" value="${esc(x.title)}"></label>
        <div class="fgrid">
          <label class="fld">Category<select name="category">${['Admissions','Academic','Circular','Campus'].map(c=>`<option${c===x.category?' selected':''}>${c}</option>`).join('')}</select></label>
          <label class="fld">Audience<input name="audience" value="${esc(x.audience)}"></label>
          <label class="fld">Date (max today if published)<input type="date" name="date" max="${D.todayISO()}" value="${esc(x.date)}"></label>
          <label class="fld">Status<select name="published"><option value="1"${x.published?' selected':''}>Published</option><option value="0"${!x.published?' selected':''}>Draft</option></select></label>
        </div>
        <label class="fld">Message body *<textarea required name="body">${esc(x.body)}</textarea></label>
        <div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" class="btn sec" data-close>Cancel</button><button class="btn" type="submit">Save notice</button></div>
      </form>`);
      $('#nf').onsubmit=e=>{
        e.preventDefault();
        const fd=Object.fromEntries(new FormData(e.target));
        fd.published=fd.published==='1';
        if(n) fd.id=n.id;
        S.saveNotice(fd);closeModal();toast('Notice saved & synced.');renderView();
      };
    }
    $('#new-n').onclick=()=>openN(null);
    view.querySelectorAll('[data-ne]').forEach(b=>b.onclick=()=>openN(st.notices.find(n=>n.id===b.dataset.ne)));
    view.querySelectorAll('[data-nd]').forEach(b=>b.onclick=()=>{S.deleteNotice(b.dataset.nd);toast('Notice deleted.');renderView();});
    actions.querySelectorAll('[data-preview]').forEach(b=>b.onclick=()=>G.openLightbox([{src:'/'+b.dataset.preview,title:'Send a school notice concept'}],0));
  }

  function renderTransport(view,actions){
    actions.innerHTML=`<button class="btn sec" data-preview="images/school-modules/bus-tracking.webp">Tracking UI</button><button class="btn" id="sim-step">Simulate bus movement</button>`;
    const st=S.get();
    view.innerHTML=`<div class="grid-2">${st.routes.map(r=>{
      const assigned=st.students.filter(s=>s.routeId===r.id);
      const reached=Math.floor((r.progress/100)*r.stops.length);
      return `<article class="card">
        <div class="card-head"><div><h3>${esc(r.name)}</h3><small style="color:#545d6e">${esc(r.busNo)} · Driver: ${esc(r.driver)} (${esc(r.phone)})</small></div><span class="badge ${r.progress>=96?'b-ok':'b-blue'}">${esc(r.status)} · ${esc(r.eta)}</span></div>
        <div class="progress-bar"><i style="width:${r.progress}%"></i></div>
        <div class="route-stops">${r.stops.map((stop,i)=>`<span class="route-stop${i<=reached?' done':''}">${esc(stop)}</span>`).join('')}</div>
        <p style="font-size:12.5px;color:#545d6e">${assigned.length} / ${r.capacity} students allocated: ${esc(assigned.slice(0,5).map(s=>s.name).join(', '))}${assigned.length>5?' +more':''}</p>
      </article>`;
    }).join('')}</div>`;
    $('#sim-step').onclick=()=>{S.stepBusPositions();toast('Simulated bus GPS positions updated.');renderView();};
    actions.querySelectorAll('[data-preview]').forEach(b=>b.onclick=()=>G.openLightbox([{src:'/'+b.dataset.preview,title:'School bus tracking concept'},{src:'/images/school-modules/bus-routes.webp',title:'Manage bus routes concept'}],0));
  }

  function renderReports(view,actions){
    actions.innerHTML='';
    const stats=S.getDashboardStats();
    const st=S.get();
    view.innerHTML=`<div class="grid-3">
      <article class="card"><h3>Attendance report</h3><p style="font-size:13px;color:#545d6e;margin:8px 0 14px">Student-wise attendance counts and percentages across recorded school days.</p><div style="display:flex;gap:8px"><button class="btn sm" id="rep-att-csv">CSV</button><button class="btn sm sec" id="rep-att-pdf">PDF</button></div></article>
      <article class="card"><h3>Financial report</h3><p style="font-size:13px;color:#545d6e;margin:8px 0 14px">Fee collections (${D.formatINR(stats.totalCollected)}), concessions and pending balances (${D.formatINR(stats.totalPending)}).</p><div style="display:flex;gap:8px"><button class="btn sm" id="rep-fee-csv">CSV</button><button class="btn sm sec" id="rep-fee-pdf">PDF</button></div></article>
      <article class="card"><h3>Academic report</h3><p style="font-size:13px;color:#545d6e;margin:8px 0 14px">Examination averages and grade distribution across Classes I–VIII.</p><div style="display:flex;gap:8px"><button class="btn sm" id="rep-aca-csv">CSV</button><button class="btn sm sec" id="rep-aca-pdf">PDF</button></div></article>
    </div>`;
    $('#rep-att-csv').onclick=()=>D.downloadCSV('attendance-summary.csv',[['Adm No','Name','Class','Present','Absent','Leave','%'],...st.students.map(s=>{const a=S.getStudentAttendance(s.id);return [s.admNo,s.name,s.className,a.present,a.absent,a.leave,a.pct+'%'];})]);
    $('#rep-att-pdf').onclick=()=>D.openPrintDoc('Attendance Report',`<div class="hdr"><h1>Attendance Summary Report</h1><span class="tag">${D.activeSession().label}</span></div><table><thead><tr><th>Name</th><th>Class</th><th class="num">Present</th><th class="num">Absent</th><th class="num">%</th></tr></thead><tbody>${st.students.map(s=>{const a=S.getStudentAttendance(s.id);return `<tr><td>${esc(s.name)}</td><td>${esc(s.className)}-${esc(s.section)}</td><td class="num">${a.present}</td><td class="num">${a.absent}</td><td class="num">${a.pct}%</td></tr>`;}).join('')}</tbody></table>`);
    $('#rep-fee-csv').onclick=()=>D.downloadCSV('financial-summary.csv',[['Adm No','Name','Class','Net Due','Paid','Balance','Status'],...S.getAllFees().map(f=>[f.student.admNo,f.student.name,f.student.className,f.netDue,f.paid,f.balance,f.overdue?'Overdue':f.status])]);
    $('#rep-fee-pdf').onclick=()=>D.openPrintDoc('Financial Report',`<div class="hdr"><h1>Financial Collection Report</h1><span class="tag">${D.formatINR(stats.totalCollected)} Collected</span></div><table><thead><tr><th>Student</th><th class="num">Net Fee</th><th class="num">Paid</th><th class="num">Balance</th><th>Status</th></tr></thead><tbody>${S.getAllFees().map(f=>`<tr><td>${esc(f.student.name)} (${esc(f.student.className)})</td><td class="num">${D.formatINR(f.netDue)}</td><td class="num">${D.formatINR(f.paid)}</td><td class="num">${D.formatINR(f.balance)}</td><td>${f.overdue?'Overdue':f.status}</td></tr>`).join('')}</tbody></table>`);
    const ex=st.exams[0];
    $('#rep-aca-csv').onclick=()=>D.downloadCSV('academic-summary.csv',[['Exam','Student','Class','Total','Percent','Grade'],...st.students.map(s=>{const m=(st.marks[ex.id]&&st.marks[ex.id][s.id])||{};const tot=ex.subjects.reduce((a,sub)=>a+(Number(m[sub])||0),0);const pct=Math.round((tot/(ex.subjects.length*ex.maxMarks))*100);return [ex.name,s.name,s.className,tot,pct+'%',S.gradeFor(pct)];})]);
    $('#rep-aca-pdf').onclick=()=>D.openPrintDoc('Academic Report',`<div class="hdr"><h1>Academic Summary — ${esc(ex.name)}</h1><span class="tag">${D.activeSession().label}</span></div><table><thead><tr><th>Student</th><th>Class</th><th class="num">Total</th><th class="num">%</th><th class="num">Grade</th></tr></thead><tbody>${st.students.map(s=>{const m=(st.marks[ex.id]&&st.marks[ex.id][s.id])||{};const tot=ex.subjects.reduce((a,sub)=>a+(Number(m[sub])||0),0);const pct=Math.round((tot/(ex.subjects.length*ex.maxMarks))*100);return `<tr><td>${esc(s.name)}</td><td>${esc(s.className)}</td><td class="num">${tot}/${ex.subjects.length*ex.maxMarks}</td><td class="num">${pct}%</td><td class="num">${S.gradeFor(pct)}</td></tr>`;}).join('')}</tbody></table>`);
  }

  function renderSettings(view,actions){
    actions.innerHTML='';
    const cfg=S.get().settings;
    view.innerHTML=`<div class="grid-2">
      <div class="card">
        <div class="card-head"><h2>School profile settings</h2></div>
        <form id="cfg-form">
          <label class="fld">School name<input name="schoolName" value="${esc(cfg.schoolName)}"></label>
          <label class="fld">Phone<input name="phone" value="${esc(cfg.phone)}"></label>
          <label class="fld">Email<input name="email" value="${esc(cfg.email)}"></label>
          <label class="fld">Address<input name="address" value="${esc(cfg.address)}"></label>
          <button class="btn" type="submit">Save settings</button>
        </form>
      </div>
      <div class="card">
        <div class="card-head"><h2>Demo data &amp; storage</h2></div>
        <p style="font-size:13.5px;color:#545d6e;margin-bottom:12px">All changes are isolated inside your browser’s <code>localStorage</code>. Academic session <strong>${D.activeSession().fullLabel}</strong> (April–March) and all dates use <strong>Asia/Kolkata</strong>.</p>
        <p style="font-size:13px;color:#545d6e;margin-bottom:16px">Last updated: ${D.formatDate(S.get().lastUpdated)}</p>
        <button class="btn danger" id="reset-demo">Reset demo data</button>
      </div>
    </div>`;
    $('#cfg-form').onsubmit=e=>{e.preventDefault();S.updateSettings(Object.fromEntries(new FormData(e.target)));toast('Settings saved.');renderSidebar();};
    $('#reset-demo').onclick=()=>{
      showModal(`<h3>Reset all demo data?</h3><p style="font-size:13.5px;color:#545d6e;margin-bottom:16px">This restores the initial fictional Meadowbrook School students, attendance, fee payments, exams and notices.</p><div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn sec" data-close>Cancel</button><button class="btn danger" id="do-reset">Yes, reset data</button></div>`);
      $('#do-reset').onclick=()=>{S.reset();UI.attDraft=null;UI.examId='';closeModal();toast('Demo data restored.');renderSidebar();renderView();};
    };
  }

  function renderView(){
    const mod=MODULES.find(m=>m.id===UI.mod)||MODULES[0];
    $('#page-title').textContent=mod.label;
    $('#page-sub').textContent=`${D.formatLongDate(D.todayISO())} (IST) · Session ${D.activeSession().label}`;
    const view=$('#view'), actions=$('#topbar-actions');
    const map={
      dashboard:renderDashboard,students:renderStudents,teachers:renderTeachers,classes:renderClasses,
      attendance:renderAttendance,fees:renderFees,exams:renderExams,homework:renderHomework,
      notices:renderNotices,transport:renderTransport,reports:renderReports,settings:renderSettings
    };
    (map[UI.mod]||renderDashboard)(view,actions);
  }

  document.addEventListener('DOMContentLoaded',()=>{
    const hash=location.hash.replace('#','');
    if(MODULES.some(m=>m.id===hash)) UI.mod=hash;
    $('#mob-toggle').onclick=()=>{
      $('#sidebar').classList.toggle('open');
      $('#sb-backdrop').classList.toggle('open');
    };
    $('#sb-backdrop').onclick=()=>{
      $('#sidebar').classList.remove('open');
      $('#sb-backdrop').classList.remove('open');
    };
    window.addEventListener('hashchange',()=>{
      const h=location.hash.replace('#','')||'dashboard';
      if(MODULES.some(m=>m.id===h)&&h!==UI.mod) go(h,true);
    });
    renderSidebar();
    renderView();
  });
})();
