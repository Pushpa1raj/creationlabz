(function(global){
  'use strict';
  const D=global.CLDates;
  const STORE_KEY='cl_meadowbrook_erp_v2';
  const SCHEMA_VER=2;

  const CLASSES=['Class I','Class II','Class III','Class IV','Class V','Class VI','Class VII','Class VIII'];
  const SECTIONS=['A','B'];
  const SUBJECTS=['Mathematics','English','Science','Social Studies','Bengali','Computer Science'];
  const PAY_MODES=['UPI','Cash','Card','Bank Transfer'];

  function feeStructureFor(cls){
    const idx=CLASSES.indexOf(cls);
    const tuition=idx<2?14500:idx<5?17500:21000;
    const annual=idx<5?3500:4500;
    const activity=idx<5?1500:2200;
    const transport=6000;
    return {tuition,annual,activity,transport};
  }

  function gradeFor(pct){
    if(pct>=90) return 'A+';
    if(pct>=80) return 'A';
    if(pct>=70) return 'B+';
    if(pct>=60) return 'B';
    if(pct>=50) return 'C';
    if(pct>=35) return 'D';
    return 'E';
  }

  function seededRand(seed){
    let s=seed%2147483647;
    if(s<=0) s+=2147483646;
    return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};
  }

  function buildSeed(){
    const today=D.todayISO();
    const session=D.activeSession(today);
    const rand=seededRand(42071);

    const teachers=[
      {id:'T01',name:'Ananya Chatterjee',subject:'English',classes:['Class V','Class VI','Class VII'],phone:'9830101101',email:'ananya.c@meadowbrook.demo',role:'Senior Teacher',exp:'11 yrs'},
      {id:'T02',name:'Subir Banerjee',subject:'Mathematics',classes:['Class VI','Class VII','Class VIII'],phone:'9830101102',email:'subir.b@meadowbrook.demo',role:'HoD Mathematics',exp:'14 yrs'},
      {id:'T03',name:'Priya Sen',subject:'Science',classes:['Class V','Class VI','Class VIII'],phone:'9830101103',email:'priya.s@meadowbrook.demo',role:'Science Teacher',exp:'8 yrs'},
      {id:'T04',name:'Debashish Ghosh',subject:'Social Studies',classes:['Class IV','Class V','Class VII'],phone:'9830101104',email:'debashish.g@meadowbrook.demo',role:'Class Teacher (VII-A)',exp:'9 yrs'},
      {id:'T05',name:'Moumita Das',subject:'Bengali',classes:['Class I','Class II','Class III'],phone:'9830101105',email:'moumita.d@meadowbrook.demo',role:'Primary Coordinator',exp:'12 yrs'},
      {id:'T06',name:'Arjun Mukherjee',subject:'Computer Science',classes:['Class III','Class IV','Class VI','Class VIII'],phone:'9830101106',email:'arjun.m@meadowbrook.demo',role:'Lab In-charge',exp:'6 yrs'},
      {id:'T07',name:'Rituparna Roy',subject:'Mathematics',classes:['Class I','Class II','Class III','Class IV'],phone:'9830101107',email:'rituparna.r@meadowbrook.demo',role:'Primary Teacher',exp:'7 yrs'},
      {id:'T08',name:'Souvik Bose',subject:'English',classes:['Class II','Class III','Class IV','Class VIII'],phone:'9830101108',email:'souvik.b@meadowbrook.demo',role:'Language Teacher',exp:'5 yrs'},
      {id:'T09',name:'Sanchita Saha',subject:'Science',classes:['Class III','Class IV','Class VII'],phone:'9830101109',email:'sanchita.s@meadowbrook.demo',role:'Activity Lead',exp:'8 yrs'},
      {id:'T10',name:'Kunal Verma',subject:'Social Studies',classes:['Class VI','Class VIII'],phone:'9830101110',email:'kunal.v@meadowbrook.demo',role:'Sports & Discipline',exp:'6 yrs'}
    ];

    const classes=CLASSES.map((name,idx)=>({
      id:`C${idx+1}`,
      name,
      sections:['A','B'],
      classTeacherId:teachers[idx%teachers.length].id,
      room:`Block ${idx<4?'A':'B'} · ${101+idx}`,
      capacity:40
    }));

    const studentNames=[
      ['Aarav Sen','Ritesh Sen'],['Diya Chatterjee','Suman Chatterjee'],['Reyansh Ghosh','Arindam Ghosh'],['Anika Das','Subrata Das'],
      ['Vihaan Mukherjee','Prasenjit Mukherjee'],['Saanvi Banerjee','Kaushik Banerjee'],['Ishaan Bose','Tapas Bose'],['Myra Roy','Partha Roy'],
      ['Arjun Saha','Gautam Saha'],['Prisha Verma','Rajesh Verma'],['Kabir Dutta','Dipak Dutta'],['Riya Chakraborty','Sanjay Chakraborty'],
      ['Advait Mondal','Ratan Mondal'],['Navya Paul','Bikash Paul'],['Vivaan Majumdar','Abhishek Majumdar'],['Aanya Nandi','Sujit Nandi'],
      ['Dhruv Sarkar','Debu Sarkar'],['Pari Mitra','Tirtha Mitra'],['Shaurya Kundu','Manoj Kundu'],['Ira Bhattacharjee','Nirmal Bhattacharjee'],
      ['Rohan Guha','Anirban Guha'],['Kavya Kar','Ashim Kar'],['Samarth Biswas','Ranjan Biswas'],['Tara Dey','Subhash Dey'],
      ['Yash Tiwari','Pankaj Tiwari'],['Aditi Gupta','Vivek Gupta'],['Krish Sharma','Mahesh Sharma'],['Meera Nair','Ramesh Nair'],
      ['Nihal Agarwal','Deepak Agarwal'],['Tanvi Kulkarni','Suresh Kulkarni'],['Aryan Malhotra','Rohan Malhotra'],['Shreya Joshi','Nitin Joshi'],
      ['Devansh Sinha','Alok Sinha'],['Kriti Mishra','Santosh Mishra'],['Rishabh Mehta','Kiran Mehta'],['Anvi Kapoor','Vikas Kapoor']
    ];

    const routes=[
      {id:'R1',busNo:'WB-04-E-4102',name:'Salt Lake – Sector V',driver:'Ramesh Yadav',phone:'9830220101',stops:['Karunamoyee','City Centre','Ultadanga','School Campus'],capacity:32,progress:64,status:'On route',eta:'8 min'},
      {id:'R2',busNo:'WB-04-E-4108',name:'Ballygunge – Gariahat',driver:'Sanjay Kumar',phone:'9830220102',stops:['Gariahat Crossing','Ballygunge Phari','Park Circus','School Campus'],capacity:32,progress:82,status:'Approaching stop',eta:'4 min'},
      {id:'R3',busNo:'WB-04-E-4115',name:'Behala – Tollygunge',driver:'Haridas Mondal',phone:'9830220103',stops:['Behala Chowrasta','Taratala','Tollygunge Metro','School Campus'],capacity:28,progress:38,status:'On route',eta:'15 min'},
      {id:'R4',busNo:'WB-04-E-4121',name:'Dum Dum – Lake Town',driver:'Babulal Singh',phone:'9830220104',stops:['Dum Dum Station','Nagerbazar','Lake Town','School Campus'],capacity:28,progress:100,status:'Arrived at campus',eta:'Arrived'}
    ];

    const areas=['Salt Lake','Ballygunge','New Alipore','Lake Town','Gariahat','Behala','Jadavpur','Tollygunge'];
    const months=D.lastNMonths(6,today);

    const students=studentNames.map(([name,guardian],i)=>{
      const cls=CLASSES[i%CLASSES.length];
      const section=SECTIONS[Math.floor(i/CLASSES.length)%2];
      const roll=Math.floor(i/16)*8+(i%8)+1;
      const usesBus=i%3!==0;
      const admOffset=-Math.floor(15+rand()*160);
      const admDate=i<6?D.addDaysISO(today,-(i*9+4)):D.addDaysISO(today,admOffset);
      const finalAdm=D.isFutureISO(admDate)?today:admDate;
      return {
        id:`S${String(i+1).padStart(3,'0')}`,
        admNo:`MBR-${session.startYear}-${String(101+i)}`,
        rollNo:String(roll),
        name,
        className:cls,
        section,
        guardian,
        phone:`9830${String(410000+i*137).slice(0,6)}`,
        email:`parent.${name.toLowerCase().replace(/[^a-z]+/g,'.')}@demo.in`,
        area:areas[i%areas.length]+', Kolkata',
        usesBus,
        routeId:usesBus?routes[i%routes.length].id:'',
        concession:i%7===0?2000:i%11===0?1500:0,
        admDate:finalAdm
      };
    });

    // Attendance for last 14 school days up to TODAY (never future!)
    const schoolDays=D.recentSchoolDays(14,today);
    const attendance={};
    for(const day of schoolDays){
      for(const cls of CLASSES){
        for(const sec of SECTIONS){
          const group=students.filter(s=>s.className===cls&&s.section===sec);
          if(!group.length) continue;
          const rec={};
          group.forEach(st=>{
            const r=rand();
            rec[st.id]=r<0.86?'P':r<0.94?'A':'L';
          });
          attendance[`${day}|${cls}|${sec}`]=rec;
        }
      }
    }

    // Payments dated across past 5 months up to TODAY
    const payments=[];
    let rcSeq=1001;
    students.forEach((st,idx)=>{
      const fs=feeStructureFor(st.className);
      const totalDue=fs.tuition+fs.annual+fs.activity+(st.usesBus?fs.transport:0)-st.concession;
      // Distribute statuses: ~45% fully paid, ~35% partial, ~20% pending
      const bucket=idx%10;
      if(bucket<=3){
        // Paid in 2 installments
        const p1=Math.round(totalDue*0.55);
        const p2=totalDue-p1;
        const d1=D.addDaysISO(today,-Math.min(120,25+(idx%5)*22));
        const d2=D.addDaysISO(today,-Math.min(35,(idx%6)*5+1));
        payments.push({id:`P${rcSeq}`,receiptNo:`MBR/${session.startYear}/${rcSeq++}`,studentId:st.id,amount:p1,discount:0,mode:PAY_MODES[idx%4],date:D.isFutureISO(d1)?today:d1,note:'Installment 1 · Tuition & Annual',ref:`TXN${rcSeq}A`});
        payments.push({id:`P${rcSeq}`,receiptNo:`MBR/${session.startYear}/${rcSeq++}`,studentId:st.id,amount:p2,discount:st.concession,mode:PAY_MODES[(idx+1)%4],date:D.isFutureISO(d2)?today:d2,note:'Installment 2 · Balance cleared',ref:`TXN${rcSeq}B`});
      }else if(bucket<=7){
        const p1=Math.round(totalDue*(0.4+(idx%3)*0.12));
        const d1=D.addDaysISO(today,-Math.min(100,8+(idx%5)*19));
        payments.push({id:`P${rcSeq}`,receiptNo:`MBR/${session.startYear}/${rcSeq++}`,studentId:st.id,amount:p1,discount:st.concession,mode:PAY_MODES[(idx+2)%4],date:D.isFutureISO(d1)?today:d1,note:'Partial fee payment',ref:`TXN${rcSeq}P`});
      }
      // bucket 8,9 remain pending
    });
    // Ensure current month has fresh payments
    if(!payments.some(p=>D.monthKey(p.date)===months[months.length-1])){
      payments[0].date=D.addDaysISO(today,-2);
    }
    payments.sort((a,b)=>b.date.localeCompare(a.date));

    // Dynamic fee due date: 15 days ago for overdue check demo
    const dueDate=D.addDaysISO(today,-12);

    // Exams (past & completed)
    const exams=[
      {id:'EX1',name:`Unit Test 1 · ${session.label}`,term:'Term 1',date:D.addDaysISO(today,-52),maxMarks:50,subjects:['Mathematics','English','Science','Social Studies','Bengali']},
      {id:'EX2',name:`Mid-Term Assessment · ${session.label}`,term:'Term 1',date:D.addDaysISO(today,-18),maxMarks:100,subjects:['Mathematics','English','Science','Social Studies','Bengali']}
    ];
    const marks={};
    exams.forEach((ex,ei)=>{
      marks[ex.id]={};
      students.forEach(st=>{
        marks[ex.id][st.id]={};
        ex.subjects.forEach(sub=>{
          const base=ex.maxMarks*(0.56+rand()*0.40);
          marks[ex.id][st.id][sub]=Math.min(ex.maxMarks,Math.round(base));
        });
      });
    });

    // Homework assignments
    const homework=[
      {id:'HW1',title:'Fractions Worksheet · Ex 4.2',subject:'Mathematics',className:'Class V',section:'A',assignedDate:D.addDaysISO(today,-2),dueDate:D.addDaysISO(today,3),notes:'Solve Q1–Q10 neatly in the notebook.',submitted:2,total:3},
      {id:'HW2',title:'Reading Reflection: River Stories',subject:'English',className:'Class VI',section:'A',assignedDate:D.addDaysISO(today,-3),dueDate:D.addDaysISO(today,2),notes:'Write 120 words on the main character.',submitted:2,total:3},
      {id:'HW3',title:'Plant Cell Diagram Labelling',subject:'Science',className:'Class VII',section:'A',assignedDate:D.addDaysISO(today,-1),dueDate:D.addDaysISO(today,5),notes:'Use colour pencils for organelles.',submitted:1,total:2},
      {id:'HW4',title:'Bengali Poem Recitation Prep',subject:'Bengali',className:'Class III',section:'A',assignedDate:D.addDaysISO(today,-4),dueDate:D.addDaysISO(today,1),notes:'Practice first two stanzas aloud.',submitted:2,total:2},
      {id:'HW5',title:'HTML Tags Mini Exercise',subject:'Computer Science',className:'Class VIII',section:'A',assignedDate:D.addDaysISO(today,-1),dueDate:D.addDaysISO(today,4),notes:'Create a 3-section profile page draft.',submitted:1,total:2}
    ];

    // Notices (ALL published on or before today!)
    const notices=[
      {id:'N1',title:`Admissions open for Nursery to Class VIII (${session.label})`,date:D.addDaysISO(today,-2),audience:'All parents & visitors',category:'Admissions',published:true,body:`Families can enquire online for the ${session.fullLabel} academic session. Bring the birth certificate, recent photographs and address proof for campus visits.`},
      {id:'N2',title:'Parent-teacher interaction schedule',date:D.addDaysISO(today,-6),audience:'Classes I–VIII',category:'Academic',published:true,body:'Term review meetings will be held class-wise between 9:00 am and 1:00 pm this Saturday. Please check your assigned slot in the Parent App.'},
      {id:'N3',title:'Updated campus morning timings',date:D.addDaysISO(today,-14),audience:'All students',category:'Circular',published:true,body:'Assembly begins at 8:20 am and first period starts at 8:35 am. Parents using school transport are requested to be at stops 5 minutes early.'},
      {id:'N4',title:'Annual library book drive',date:D.addDaysISO(today,-21),audience:'All families',category:'Campus',published:true,body:'Students may contribute gently used storybooks at the central library desk between Monday and Friday during recess.'},
      {id:'N5',title:'Draft: Inter-house quiz rules',date:today,audience:'Classes V–VIII',category:'Academic',published:false,body:'Internal draft awaiting Principal approval before publishing to parents.'}
    ];

    // Events: completed events in the past, upcoming events in the future (clearly labelled!)
    const events=[
      {id:'EV1',title:'Annual Science Exhibition',date:D.addDaysISO(today,-28),time:'10:00 am – 2:30 pm',venue:'Main Auditorium',status:'completed',summary:'Students from Classes IV–VIII presented 44 working eco-science models.'},
      {id:'EV2',title:'Inter-House Football Finals',date:D.addDaysISO(today,-11),time:'8:30 am – 11:30 am',venue:'School Sports Ground',status:'completed',summary:'Tagore House won the rolling trophy in a spirited penalty shootout.'},
      {id:'EV3',title:'Open House & Campus Tour',date:D.addDaysISO(today,9),time:'10:00 am – 12:30 pm',venue:'Library & Smart Classrooms',status:'upcoming',summary:'Prospective families can meet faculty, explore labs and ask admission questions.'},
      {id:'EV4',title:'Parent-Teacher Review Day',date:D.addDaysISO(today,16),time:'9:00 am – 1:30 pm',venue:'Assigned Classrooms',status:'upcoming',summary:'One-on-one progress feedback with class and subject teachers.'},
      {id:'EV5',title:'Annual Cultural & Music Evening',date:D.addDaysISO(today,29),time:'5:00 pm – 7:30 pm',venue:'Open-Air Courtyard',status:'upcoming',summary:'Choir, classical dance and theatre performances by primary and middle school students.'}
    ];

    return {
      version:SCHEMA_VER,
      schoolName:'Meadowbrook School',
      location:'Kolkata, West Bengal',
      sessionLabel:session.label,
      dueDate,
      rcSeq,
      classes,
      teachers,
      students,
      attendance,
      payments,
      exams,
      marks,
      homework,
      notices,
      events,
      routes,
      settings:{
        schoolName:'Meadowbrook School',
        affiliation:'Demo CBSE-pattern Private School',
        phone:'+91 62002 32995',
        email:'office@meadowbrook.demo',
        address:'14 Park Avenue, Salt Lake, Kolkata 700091',
        officeHours:'Mon – Fri, 9:00 am to 2:30 pm',
        schoolHours:'Mon – Sat, 8:20 am to 2:10 pm',
        sessionOverride:''
      },
      lastUpdated:today
    };
  }

  let cache=null;
  const listeners=new Set();

  function load(){
    try{
      const raw=localStorage.getItem(STORE_KEY);
      if(raw){
        const parsed=JSON.parse(raw);
        if(parsed&&parsed.version===SCHEMA_VER&&Array.isArray(parsed.students)){
          cache=parsed;
          return cache;
        }
      }
    }catch(_){}
    cache=buildSeed();
    save(false);
    return cache;
  }

  function save(notify=true){
    try{
      cache.lastUpdated=D.todayISO();
      localStorage.setItem(STORE_KEY,JSON.stringify(cache));
    }catch(_){}
    if(notify) listeners.forEach(fn=>{try{fn(cache)}catch(_){}});
  }

  function get(){
    return cache||load();
  }

  function subscribe(fn){
    listeners.add(fn);
    return ()=>listeners.delete(fn);
  }

  function reset(){
    cache=buildSeed();
    save(true);
    return cache;
  }

  function getStudentFee(studentId){
    const s=get();
    const st=s.students.find(x=>x.id===studentId);
    if(!st) return null;
    const fs=feeStructureFor(st.className);
    const gross=fs.tuition+fs.annual+fs.activity+(st.usesBus?fs.transport:0);
    const payments=s.payments.filter(p=>p.studentId===studentId);
    const paid=payments.reduce((a,p)=>a+(Number(p.amount)||0),0);
    const paymentDiscounts=payments.reduce((a,p)=>a+(Number(p.discount)||0),0);
    const discount=Math.max(Number(st.concession)||0,paymentDiscounts);
    const netDue=Math.max(0,gross-discount);
    const balance=Math.max(0,netDue-paid);
    const status=balance===0?'Paid':paid>0?'Partial':'Pending';
    const overdue=balance>0&&s.dueDate<D.todayISO();
    return {student:st,breakdown:fs,gross,discount,netDue,paid,balance,status,overdue,payments};
  }

  function getAllFees(){
    const s=get();
    return s.students.map(st=>getStudentFee(st.id));
  }

  function getStudentAttendance(studentId){
    const s=get();
    const today=D.todayISO();
    const rows=[];
    Object.keys(s.attendance).sort().forEach(k=>{
      const [date]=k.split('|');
      if(date>today) return;
      const stMap=s.attendance[k];
      if(stMap&&stMap[studentId]){
        rows.push({date,status:stMap[studentId]});
      }
    });
    const present=rows.filter(r=>r.status==='P').length;
    const absent=rows.filter(r=>r.status==='A').length;
    const leave=rows.filter(r=>r.status==='L').length;
    const total=rows.length;
    const pct=total?Math.round((present/total)*100):0;
    return {rows,present,absent,leave,total,pct};
  }

  function getTodayAttendance(){
    const s=get();
    const today=D.todayISO();
    let present=0,absent=0,leave=0,total=0;
    Object.keys(s.attendance).forEach(k=>{
      if(!k.startsWith(today+'|')) return;
      const rec=s.attendance[k];
      Object.values(rec).forEach(v=>{
        total++;
        if(v==='P') present++;
        else if(v==='A') absent++;
        else if(v==='L') leave++;
      });
    });
    return {date:today,present,absent,leave,total,pct:total?Math.round((present/total)*100):0};
  }

  function getDashboardStats(){
    const s=get();
    const today=D.todayISO();
    const thisMonth=D.monthKey(today);
    const fees=getAllFees();
    const totalCollected=fees.reduce((a,f)=>a+f.paid,0);
    const totalPending=fees.reduce((a,f)=>a+f.balance,0);
    const totalNet=fees.reduce((a,f)=>a+f.netDue,0);
    const overdueCount=fees.filter(f=>f.overdue).length;
    const monthlyCollected=s.payments.filter(p=>D.monthKey(p.date)===thisMonth).reduce((a,p)=>a+(Number(p.amount)||0),0);
    const todayAtt=getTodayAttendance();

    // Attendance trend (last 7 recorded school days <= today)
    const dates=Array.from(new Set(Object.keys(s.attendance).map(k=>k.split('|')[0]).filter(d=>d<=today))).sort().slice(-7);
    const attTrend=dates.map(dt=>{
      let p=0,tot=0;
      Object.keys(s.attendance).forEach(k=>{
        if(k.startsWith(dt+'|')){
          Object.values(s.attendance[k]).forEach(v=>{tot++;if(v==='P') p++;});
        }
      });
      return {date:dt,label:D.formatDate(dt,{day:'numeric',month:'short'}),present:p,absent:tot-p,total:tot,pct:tot?Math.round((p/tot)*100):0};
    });

    // Monthly collection trend (last 6 months)
    const months=D.lastNMonths(6,today);
    const monthlyTrend=months.map(ym=>({
      ym,label:D.formatMonthLabel(ym),
      amount:s.payments.filter(p=>D.monthKey(p.date)===ym).reduce((a,p)=>a+(Number(p.amount)||0),0)
    }));

    // Class distribution
    const classDist=CLASSES.map(c=>({
      className:c,
      short:c.replace('Class ',''),
      count:s.students.filter(st=>st.className===c).length
    }));

    // Monthly admissions
    const admissionTrend=months.map(ym=>({
      ym,label:D.formatMonthLabel(ym),
      count:s.students.filter(st=>D.monthKey(st.admDate)===ym).length
    }));

    return {
      totalStudents:s.students.length,
      totalTeachers:s.teachers.length,
      totalClasses:s.classes.length,
      todayAtt,
      totalCollected,
      totalPending,
      totalNet,
      overdueCount,
      monthlyCollected,
      attTrend,
      monthlyTrend,
      classDist,
      admissionTrend,
      recentPayments:s.payments.slice(0,6),
      upcomingEvents:s.events.filter(e=>e.date>=today).sort((a,b)=>a.date.localeCompare(b.date)),
      publishedNotices:s.notices.filter(n=>n.published&&n.date<=today).sort((a,b)=>b.date.localeCompare(a.date))
    };
  }

  function addStudent(data){
    const s=get();
    const session=D.activeSession();
    const num=s.students.reduce((m,st)=>Math.max(m,Number(st.id.slice(1))||0),0)+1;
    const id=`S${String(num).padStart(3,'0')}`;
    const admDate=data.admDate&&!D.isFutureISO(data.admDate)?data.admDate:D.todayISO();
    const st={
      id,
      admNo:data.admNo||`MBR-${session.startYear}-${100+num}`,
      rollNo:String(data.rollNo||s.students.filter(x=>x.className===data.className&&x.section===data.section).length+1),
      name:String(data.name||'').trim(),
      className:data.className,
      section:data.section||'A',
      guardian:String(data.guardian||'').trim(),
      phone:String(data.phone||'').trim(),
      email:String(data.email||'').trim(),
      area:String(data.area||'Kolkata').trim(),
      usesBus:Boolean(data.usesBus),
      routeId:data.usesBus?(data.routeId||'R1'):'',
      concession:Math.max(0,Number(data.concession)||0),
      admDate
    };
    if(!st.name) throw new Error('Student name is required.');
    s.students.unshift(st);
    save(true);
    return st;
  }

  function updateStudent(id,patch){
    const s=get();
    const st=s.students.find(x=>x.id===id);
    if(!st) throw new Error('Student not found.');
    Object.assign(st,patch,{id});
    if(st.admDate&&D.isFutureISO(st.admDate)) st.admDate=D.todayISO();
    if(!st.usesBus) st.routeId='';
    st.concession=Math.max(0,Number(st.concession)||0);
    save(true);
    return st;
  }

  function deleteStudent(id){
    const s=get();
    s.students=s.students.filter(x=>x.id!==id);
    s.payments=s.payments.filter(p=>p.studentId!==id);
    Object.values(s.attendance).forEach(rec=>{delete rec[id]});
    Object.values(s.marks).forEach(em=>{delete em[id]});
    save(true);
  }

  function saveAttendance(date,className,section,entries){
    if(D.isFutureISO(date)) throw new Error('Attendance cannot be marked for a future date.');
    const s=get();
    const key=`${date}|${className}|${section}`;
    const existed=Boolean(s.attendance[key]);
    s.attendance[key]=Object.assign({},entries);
    save(true);
    return {key,updated:existed};
  }

  function recordPayment({studentId,amount,discount=0,mode='UPI',date,note='Tuition fee',ref=''}){
    const s=get();
    const fee=getStudentFee(studentId);
    if(!fee) throw new Error('Student not found.');
    const amt=Math.round(Number(amount));
    const disc=Math.max(0,Math.round(Number(discount)||0));
    const payDate=date||D.todayISO();
    if(D.isFutureISO(payDate)) throw new Error('Payment date cannot be in the future.');
    if(!Number.isFinite(amt)||amt<=0) throw new Error('Enter a valid payment amount greater than ₹0.');
    const maxPayable=Math.max(0,fee.balance-disc);
    if(disc>fee.balance) throw new Error('Concession cannot exceed the pending balance.');
    if(amt>maxPayable) throw new Error(`Amount exceeds pending balance (${D.formatINR(maxPayable)}).`);
    // Duplicate guard: same student, amount, date, and note
    const dup=s.payments.find(p=>p.studentId===studentId&&p.amount===amt&&p.date===payDate&&p.mode===mode&&ref&&p.ref===ref);
    if(dup) throw new Error('Duplicate payment reference detected.');
    const session=D.activeSession(payDate);
    const rcNo=`MBR/${session.startYear}/${s.rcSeq++}`;
    const payment={
      id:`P${s.rcSeq}`,
      receiptNo:rcNo,
      studentId,
      amount:amt,
      discount:disc,
      mode,
      date:payDate,
      note:String(note||'Fee payment').trim(),
      ref:String(ref||`SIM${Date.now().toString().slice(-6)}`)
    };
    s.payments.unshift(payment);
    if(disc>0){
      const st=s.students.find(x=>x.id===studentId);
      if(st) st.concession=(Number(st.concession)||0)+disc;
    }
    save(true);
    return payment;
  }

  function addTeacher(data){
    const s=get();
    const num=s.teachers.reduce((m,t)=>Math.max(m,Number(t.id.slice(1))||0),0)+1;
    const t={
      id:`T${String(num).padStart(2,'0')}`,
      name:String(data.name||'').trim(),
      subject:data.subject||'Mathematics',
      classes:Array.isArray(data.classes)&&data.classes.length?data.classes:['Class V'],
      phone:String(data.phone||'').trim(),
      email:String(data.email||'').trim(),
      role:data.role||'Subject Teacher',
      exp:data.exp||'3 yrs'
    };
    if(!t.name) throw new Error('Teacher name is required.');
    s.teachers.push(t);
    save(true);
    return t;
  }

  function updateTeacher(id,patch){
    const s=get();
    const t=s.teachers.find(x=>x.id===id);
    if(!t) throw new Error('Teacher not found.');
    Object.assign(t,patch,{id});
    save(true);
    return t;
  }

  function createExam(data){
    const s=get();
    const id=`EX${Date.now().toString().slice(-4)}`;
    const ex={
      id,
      name:String(data.name||'').trim(),
      term:data.term||'Term 2',
      date:data.date||D.todayISO(),
      maxMarks:Math.max(10,Math.min(200,Number(data.maxMarks)||100)),
      subjects:Array.isArray(data.subjects)&&data.subjects.length?data.subjects:SUBJECTS.slice(0,5)
    };
    if(!ex.name) throw new Error('Examination name is required.');
    s.exams.unshift(ex);
    s.marks[id]={};
    save(true);
    return ex;
  }

  function saveMarks(examId,studentId,subjectMarks){
    const s=get();
    if(!s.marks[examId]) s.marks[examId]={};
    s.marks[examId][studentId]=Object.assign({},subjectMarks);
    save(true);
  }

  function addHomework(data){
    const s=get();
    const hw={
      id:`HW${Date.now().toString().slice(-5)}`,
      title:String(data.title||'').trim(),
      subject:data.subject||'Mathematics',
      className:data.className||'Class V',
      section:data.section||'A',
      assignedDate:D.todayISO(),
      dueDate:data.dueDate||D.addDaysISO(D.todayISO(),3),
      notes:String(data.notes||'').trim(),
      submitted:0,
      total:Math.max(1,s.students.filter(st=>st.className===data.className&&st.section===(data.section||'A')).length)
    };
    if(!hw.title) throw new Error('Assignment title is required.');
    s.homework.unshift(hw);
    save(true);
    return hw;
  }

  function saveNotice(data){
    const s=get();
    const nDate=data.published&&data.date&&D.isFutureISO(data.date)?D.todayISO():(data.date||D.todayISO());
    if(data.id){
      const n=s.notices.find(x=>x.id===data.id);
      if(!n) throw new Error('Notice not found.');
      Object.assign(n,{
        title:String(data.title||'').trim(),
        body:String(data.body||'').trim(),
        category:data.category||'Circular',
        audience:data.audience||'All parents',
        published:Boolean(data.published),
        date:nDate
      });
      save(true);
      return n;
    }
    const n={
      id:`N${Date.now().toString().slice(-5)}`,
      title:String(data.title||'').trim(),
      body:String(data.body||'').trim(),
      category:data.category||'Circular',
      audience:data.audience||'All parents',
      published:Boolean(data.published),
      date:nDate
    };
    if(!n.title) throw new Error('Notice title is required.');
    s.notices.unshift(n);
    save(true);
    return n;
  }

  function deleteNotice(id){
    const s=get();
    s.notices=s.notices.filter(n=>n.id!==id);
    save(true);
  }

  function stepBusPositions(){
    const s=get();
    s.routes.forEach((r,idx)=>{
      r.progress=(r.progress+12+idx*4)%108;
      if(r.progress>100) r.progress=10;
      if(r.progress>=96){r.status='Arrived at campus';r.eta='Arrived';}
      else if(r.progress>=76){r.status='Approaching stop';r.eta=`${Math.max(2,Math.round((100-r.progress)/4))} min`;}
      else{r.status='On route';r.eta=`${Math.max(5,Math.round((100-r.progress)/4))} min`;}
    });
    save(true);
  }

  function updateSettings(patch){
    const s=get();
    Object.assign(s.settings,patch);
    if(patch.schoolName) s.schoolName=patch.schoolName;
    save(true);
  }

  function getPublishedNotices(){
    const s=get();
    const today=D.todayISO();
    return s.notices.filter(n=>n.published&&n.date<=today).sort((a,b)=>b.date.localeCompare(a.date));
  }

  global.CLStore={
    CLASSES,SECTIONS,SUBJECTS,PAY_MODES,
    feeStructureFor,gradeFor,
    get,subscribe,reset,
    getStudentFee,getAllFees,getStudentAttendance,getTodayAttendance,getDashboardStats,
    getPublishedNotices,
    addStudent,updateStudent,deleteStudent,
    saveAttendance,recordPayment,
    addTeacher,updateTeacher,
    createExam,saveMarks,
    addHomework,
    saveNotice,deleteNotice,
    stepBusPositions,
    updateSettings
  };
})(window);
