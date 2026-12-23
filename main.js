const CONTACT={
  phone:'+916200232995',
  displayPhone:'+91 62002 32995',
  whatsapp:'916200232995',
  whatsappMessage:"Hi Creation Labz! I'm interested in your website and app development services. I'd like to discuss my requirements."
};
const waBase='https://wa.me/'+CONTACT.whatsapp+'?text=';
document.querySelectorAll('[data-call]').forEach(a=>a.href='tel:'+CONTACT.phone);
document.querySelectorAll('[data-whatsapp]').forEach(a=>a.href=waBase+encodeURIComponent(CONTACT.whatsappMessage));
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',year:'numeric'}).format(new Date()));

const $=s=>document.querySelector(s);
const menu=$('#menu'),nav=$('nav'),modal=$('#modal'),content=$('#content');
const desktopMq=window.matchMedia('(min-width:841px)');
const reducedMq=window.matchMedia('(prefers-reduced-motion:reduce)');

function toggle(open){
  const next=Boolean(open)&&!desktopMq.matches;
  nav.classList.toggle('open',next);
  document.documentElement.classList.toggle('menu-open',next);
  menu.setAttribute('aria-expanded',next);
  menu.setAttribute('aria-label',next?'Close menu':'Menu');
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
$('.brand').addEventListener('click',()=>{if(nav.classList.contains('open'))toggle(false)});
nav.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',e=>{
  if(!nav.classList.contains('open'))return;
  const href=link.getAttribute('href'),target=document.querySelector(href);
  if(!target)return;
  e.preventDefault();
  toggle(false);
  requestAnimationFrame(()=>{
    target.scrollIntoView({behavior:reducedMq.matches?'auto':'smooth'});
    history.replaceState(null,'',href);
  });
}));
desktopMq.addEventListener('change',e=>{if(e.matches)toggle(false)});
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!menu.contains(e.target)&&!nav.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});

$('.exit').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.x||e.clientX>b.right||e.clientY<b.y||e.clientY>b.bottom) modal.close()}};
function show(title,body){
  content.innerHTML='<h2 id="modal-title" tabindex="-1">'+title+'</h2>'+body;
  if(!modal.open)modal.showModal();
  $('#modal-title').focus();modal.scrollTop=0;
}

const PACKAGES=[
  {
    name:'Basic Website',
    setup:'₹7,999',
    amc:'₹2,999/year',
    service:'School websites',
    img:'/images/school-websites/basic-home.webp',
    alt:'Basic school website homepage preview',
    gallery:[
      {src:'/images/school-websites/basic-home.webp',title:'Basic homepage'},
      {src:'/images/school-websites/basic-contact.webp',title:'Office hours and contact'}
    ],
    desc:'Essential mobile-responsive website so parents can find your campus, timings and contact details quickly.',
    included:['Mobile responsive standard layout','Homepage, About & school information','Contact details, office timings & Google Maps','Click-to-call & WhatsApp enquiry button','Static content setup'],
    excluded:'Excludes dynamic notice board, CMS panel, domain/hosting renewals and third-party API fees.',
    demoLabel:'Basic demo',
    demoHref:'/demo/school-basic'
  },
  {
    name:'Premium Website',
    badge:'Popular for websites',
    featured:true,
    setup:'₹14,999',
    amc:'₹4,999/year',
    service:'School websites',
    img:'/images/school-websites/premium-home.webp',
    alt:'Premium school website on laptop and phone',
    gallery:[
      {src:'/images/school-websites/premium-home.webp',title:'Premium homepage on laptop and phone'},
      {src:'/images/school-websites/premium-admissions.webp',title:'Admission enquiry and notices'}
    ],
    desc:'Custom-designed website with online admissions, dynamic notices, gallery, faculty directory and staff editing panel.',
    included:['Everything in Basic Website','Custom premium UI & smooth animations','Online admission enquiry & management','Dynamic notice board, events & gallery','Faculty directory & download centre','Staff CMS panel & SEO configuration'],
    excluded:'Excludes ERP modules, Android app, domain/hosting renewals and SMS/WhatsApp credits.',
    demoLabel:'Premium demo',
    demoHref:'/demo/school-premium'
  },
  {
    name:'Website + ERP',
    setup:'₹29,999',
    amc:'₹11,999/year',
    service:'School management',
    img:'/images/custom-projects/website-erp.webp',
    alt:'Combined school website and ERP dashboard preview',
    gallery:[
      {src:'/images/custom-projects/website-erp.webp',title:'Website and ERP'},
      {src:'/images/school-erp/admin-dashboard.webp',title:'Admin overview'},
      {src:'/images/school-erp/fee-tracker.webp',title:'Fee collection'}
    ],
    desc:'Complete school website connected with admin dashboard, attendance, student records, fees, receipts and notices.',
    included:['Premium school website included','Admin dashboard, students, teachers & classes','Attendance marking & monthly reports','Fee collection, partial payments & PDF receipts','Exams, report cards & notice publishing'],
    excluded:'Excludes Android mobile apps, SMS/WhatsApp gateway credits and hardware GPS trackers.',
    demoLabel:'ERP demo',
    demoHref:'/demo/erp'
  },
  {
    name:'Website + ERP + Android App',
    badge:'Complete suite',
    featured:true,
    setup:'₹49,999',
    amc:'₹19,999/year',
    service:'Parent & teacher apps',
    img:'/images/custom-projects/erp-android.webp',
    alt:'School ERP connected with Android mobile app preview',
    gallery:[
      {src:'/images/custom-projects/erp-android.webp',title:'ERP and Android app'},
      {src:'/images/school-apps/parent-home.webp',title:'Parent app'},
      {src:'/images/school-apps/teacher-home.webp',title:'Teacher app'}
    ],
    desc:'Everything in Website + ERP plus branded Parent and Teacher Android apps for daily classroom and parent updates.',
    included:['Everything in Website + ERP','Parent App (attendance, fees, homework, results)','Teacher App (attendance, assignments, marks)','Push notifications & homework sync','Transport route preview integration'],
    excluded:'Excludes Google Play Console fee, iOS app build (quoted separately) and SMS/WhatsApp API credits.',
    demoLabel:'Apps showcase',
    demoHref:'/demo/apps'
  },
  {
    name:'Fully Customised Solution',
    wide:true,
    setup:'₹75,000+',
    amc:'Custom maintenance',
    service:'Something else',
    img:'/images/custom-projects/design.webp',
    alt:'Custom software interface design concept',
    gallery:[
      {src:'/images/custom-projects/design.webp',title:'Custom interface design'},
      {src:'/images/custom-projects/workspace.webp',title:'Custom software on web and mobile'},
      {src:'/images/school-modules/branding.webp',title:'School identity and stationery'},
      {src:'/images/school-modules/email.webp',title:'School inbox'}
    ],
    desc:'Tailored multi-branch ERPs, custom workflows, iOS + Android apps, third-party integrations, branding and dedicated onboarding.',
    included:['Custom UI/UX discovery & architecture','Tailored modules, roles & third-party APIs','Multi-branch reporting & data migration','Logo, branding & professional email setup','Agreed SLA, support & launch training'],
    excluded:'Final setup cost, hosting infrastructure and annual maintenance are scoped after requirements review.',
    demoLabel:'Open ERP demo',
    demoHref:'/demo/erp'
  }
];

const OFFERS=[
  [
    {
      title:'School websites',
      desc:'Give parents one place to find admission dates, forms, campus photos and school notices.',
      thumb:'/images/school-websites/premium-home.webp',
      alt:'Premium school website on laptop and phone',
      demoLabel:'Compare Basic & Premium',
      demoHref:'#compare',
      pkg:'Premium Website',
      features:['Basic (₹7,999) and Premium (₹14,999) tiers','Mobile-friendly admissions page with checklists','Dynamic notice board, gallery & faculty directory','Staff login for publishing updates'],
      gallery:[
        {src:'/images/school-websites/premium-home.webp',title:'Premium homepage on laptop and phone'},
        {src:'/images/school-websites/premium-admissions.webp',title:'Admission enquiry and notices'},
        {src:'/images/school-websites/basic-home.webp',title:'Basic homepage'},
        {src:'/images/school-websites/basic-contact.webp',title:'Office hours and contact'},
        {src:'/images/school-gallery/classroom.webp',title:'Classroom'},
        {src:'/images/school-gallery/library.webp',title:'Library'},
        {src:'/images/school-gallery/sports.webp',title:'Sports day'}
      ]
    },
    {
      title:'Parent & teacher apps',
      desc:'Share homework, class notices, attendance updates and results directly with families.',
      thumb:'/images/school-apps/parent-home.webp',
      alt:'Parent app preview on Android smartphone',
      demoLabel:'Open apps showcase',
      demoHref:'/demo/apps',
      pkg:'Website + ERP + Android App',
      features:['Parent view for attendance, fees, homework & results','Teacher app for attendance marking & assignments','Push notifications and circular alerts','Synced directly with School ERP data'],
      gallery:[
        {src:'/images/school-apps/parent-home.webp',title:'Parent app'},
        {src:'/images/school-apps/parent-homework.webp',title:'Parent homework view'},
        {src:'/images/school-apps/teacher-home.webp',title:'Teacher app'},
        {src:'/images/school-apps/teacher-assignment.webp',title:'Publish an assignment'},
        {src:'/images/school-modules/parent-notice.webp',title:'Parent notification'}
      ]
    },
    {
      title:'School management',
      desc:'Keep student records, attendance, fees, receipts, report cards, transport and notices in one place.',
      thumb:'/images/school-erp/admin-dashboard.webp',
      alt:'Meadowbrook School ERP admin dashboard preview',
      demoLabel:'Launch ERP demo',
      demoHref:'/demo/erp',
      pkg:'Website + ERP',
      features:['Student directory, teachers & class management','Daily attendance & monthly reports','Fee collection, partial payments & PDF receipts','Exams, report cards, bus tracking & notices'],
      gallery:[
        {src:'/images/school-erp/admin-dashboard.webp',title:'Admin overview'},
        {src:'/images/school-erp/student-directory.webp',title:'Student directory'},
        {src:'/images/school-erp/mark-attendance.webp',title:'Mark attendance'},
        {src:'/images/school-erp/attendance-report.webp',title:'Attendance report'},
        {src:'/images/school-erp/fee-tracker.webp',title:'Fee collection'},
        {src:'/images/school-erp/fee-receipt.webp',title:'Payment receipt'},
        {src:'/images/school-modules/exam-results.webp',title:'Publish results'},
        {src:'/images/school-modules/report-card.webp',title:'Download a report card'},
        {src:'/images/school-modules/bus-tracking.webp',title:'School bus tracking'},
        {src:'/images/school-modules/bus-routes.webp',title:'Manage bus routes'},
        {src:'/images/school-modules/notice-sender.webp',title:'Send a school notice'},
        {src:'/images/school-modules/branding.webp',title:'School identity and stationery'},
        {src:'/images/school-modules/email.webp',title:'School inbox'}
      ]
    }
  ],
  [
    {
      title:'Business websites',
      desc:'Show your services, catalogue, opening hours and contact details to new customers.',
      thumb:'/images/business/florist-home.webp',
      alt:'Studio Flora business website homepage preview',
      demoLabel:'Open Studio Flora demo',
      demoHref:'/demo/business',
      pkg:'Basic Website',
      features:['Service or product catalogue with category filters','Appointment or enquiry preview forms','WhatsApp and click-to-call integration','Fast mobile-first layouts'],
      gallery:[
        {src:'/images/business/florist-home.webp',title:'Florist homepage'},
        {src:'/images/business/florist-catalogue.webp',title:'Bouquet catalogue'},
        {src:'/images/business-gallery/florist.webp',title:'Flower shop'},
        {src:'/images/business-gallery/bouquet.webp',title:'Bouquet'}
      ]
    },
    {
      title:'Custom mobile apps',
      desc:'Let customers book a service, browse updates and track orders straight from their phone.',
      thumb:'/images/business/booking-app.webp',
      alt:'Mobile booking app interface concept',
      demoLabel:'Open software previews',
      demoHref:'/demo/software',
      pkg:'Fully Customised Solution',
      features:['Booking requests & availability slots','Live order status & reminders','Customer & staff mobile views','Built around your business workflow'],
      gallery:[
        {src:'/images/business/booking-app.webp',title:'Mobile booking'},
        {src:'/images/business/order-tracking.webp',title:'Order tracking'},
        {src:'/images/custom-projects/workspace.webp',title:'Custom software on web and mobile'}
      ]
    },
    {
      title:'Business software',
      desc:'Track sales, billing, orders and stock — from retail POS to batch expiry alerts at a pharmacy.',
      thumb:'/images/business/pharmacy-stock.webp',
      alt:'Pharmacy inventory management dashboard concept',
      demoLabel:'Open software previews',
      demoHref:'/demo/software',
      pkg:'Fully Customised Solution',
      features:['Stock, batch & supplier records','Automated expiry alerts & low-stock flags','Retail POS billing & daily sales reports','Order management dashboard'],
      gallery:[
        {src:'/images/business/pharmacy-stock.webp',title:'Pharmacy inventory'},
        {src:'/images/business/expiry-alerts.webp',title:'Batch expiry alerts'},
        {src:'/images/business/billing.webp',title:'Point of sale and billing'},
        {src:'/images/business/orders.webp',title:'Order management'},
        {src:'/images/business-gallery/pharmacy.webp',title:'Pharmacy'},
        {src:'/images/business-gallery/retail.webp',title:'Retail shop'}
      ]
    }
  ]
];

const SHOWCASES={
  erp:{
    title:'School ERP dashboard',
    desc:'Manage admissions, student profiles, attendance, fee payments, receipts and daily summaries in one calm workspace.',
    bullets:['Real-time dashboard metrics & interactive charts','Attendance marking with future-date lock & CSV/PDF export','Partial & full fee collection with printable PDF receipts'],
    ctaLabel:'Launch interactive ERP',
    ctaHref:'/demo/erp',
    secLabel:'Book a free demo',
    items:[
      {src:'/images/school-erp/admin-dashboard.webp',title:'Admin overview'},
      {src:'/images/school-erp/student-directory.webp',title:'Student directory'},
      {src:'/images/school-erp/mark-attendance.webp',title:'Mark attendance'},
      {src:'/images/school-erp/attendance-report.webp',title:'Attendance report'},
      {src:'/images/school-erp/fee-tracker.webp',title:'Fee collection'},
      {src:'/images/school-erp/fee-receipt.webp',title:'Payment receipt'}
    ]
  },
  apps:{
    title:'Parent & Teacher Android apps',
    desc:'Focused mobile experiences so teachers mark attendance in seconds and parents stay informed about homework, fees and results.',
    bullets:['Parent home for attendance, fees, homework & results','Teacher tools for quick attendance & assignment publishing','Connected to the same live ERP demo data'],
    ctaLabel:'Try interactive apps',
    ctaHref:'/demo/apps',
    secLabel:'Ask about apps',
    service:'Parent & teacher apps',
    pkg:'Website + ERP + Android App',
    items:[
      {src:'/images/school-apps/parent-home.webp',title:'Parent app'},
      {src:'/images/school-apps/parent-homework.webp',title:'Parent homework view'},
      {src:'/images/school-apps/teacher-home.webp',title:'Teacher app'},
      {src:'/images/school-apps/teacher-assignment.webp',title:'Publish an assignment'}
    ]
  },
  modules:{
    title:'Exams, transport & communication',
    desc:'Add specialised modules as your school grows — from report cards and bus routes to parent notifications and school identity.',
    bullets:['Examination results & downloadable A4 report cards','Bus route directory & simulated live tracking','Instant notices, branding stationery & school email'],
    ctaLabel:'Explore modules in ERP',
    ctaHref:'/demo/erp#exams',
    secLabel:'Discuss modules',
    service:'School management',
    pkg:'Website + ERP',
    items:[
      {src:'/images/school-modules/exam-results.webp',title:'Publish results'},
      {src:'/images/school-modules/report-card.webp',title:'Download a report card'},
      {src:'/images/school-modules/bus-tracking.webp',title:'School bus tracking'},
      {src:'/images/school-modules/bus-routes.webp',title:'Manage bus routes'},
      {src:'/images/school-modules/parent-notice.webp',title:'Parent notification'},
      {src:'/images/school-modules/notice-sender.webp',title:'Send a school notice'},
      {src:'/images/school-modules/branding.webp',title:'School identity and stationery'},
      {src:'/images/school-modules/email.webp',title:'School inbox'}
    ]
  },
  business:{
    title:'Business apps & software',
    desc:'Practical tools for local businesses — online catalogues, booking apps, pharmacy batch tracking, retail POS billing and orders.',
    bullets:['Pharmacy stock & near-expiry batch alert previews','Fast retail billing, POS & order management screens','Booking app & customer order tracking concepts'],
    ctaLabel:'Open software previews',
    ctaHref:'/demo/software',
    secLabel:'Request custom quote',
    service:'Business software',
    pkg:'Fully Customised Solution',
    items:[
      {src:'/images/business/pharmacy-stock.webp',title:'Pharmacy inventory'},
      {src:'/images/business/expiry-alerts.webp',title:'Batch expiry alerts'},
      {src:'/images/business/billing.webp',title:'Point of sale and billing'},
      {src:'/images/business/orders.webp',title:'Order management'},
      {src:'/images/business/booking-app.webp',title:'Mobile booking'},
      {src:'/images/business/order-tracking.webp',title:'Order tracking'},
      {src:'/images/business-gallery/pharmacy.webp',title:'Pharmacy'},
      {src:'/images/business-gallery/retail.webp',title:'Retail shop'}
    ]
  }
};

let kind=0;
function renderCards(n){
  kind=n;
  document.querySelectorAll('[data-kind]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.kind)===n));
  $('#cards').innerHTML=OFFERS[kind].map((item,i)=>`
    <article class="card" tabindex="0" role="button" data-service-idx="${i}" aria-label="Explore ${item.title}">
      <div class="card-media"><img src="${item.thumb}" alt="${item.alt}" loading="lazy" width="750" height="500"></div>
      <div class="card-body">
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <div class="card-meta"><span class="more">Explore service</span><span class="card-count">${item.gallery.length} previews</span></div>
      </div>
    </article>
  `).join('');
}
renderCards(0);
document.querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>renderCards(+b.dataset.kind));

function openServiceModal(item){
  show(item.title,`<div id="svc-carousel"></div><h3>What we can build</h3><ul>${item.features.map(f=>'<li>'+f+'</li>').join('')}</ul><div class="modal-actions"><button class="btn" id="svc-discuss">Discuss this service</button><a class="btn light" id="svc-demo" href="${item.demoHref}">${item.demoLabel}</a></div>`);
  $('#svc-carousel').appendChild(CLGallery.createCarousel(item.gallery,{label:item.title+' previews',eager:true}));
  $('#svc-discuss').onclick=()=>talk({service:item.title,packageName:item.pkg});
  if(item.demoHref.startsWith('#')) $('#svc-demo').onclick=()=>modal.close();
}
$('#cards').addEventListener('click',e=>{
  const el=e.target.closest('.card');if(!el)return;
  openServiceModal(OFFERS[kind][+el.dataset.serviceIdx]);
});
$('#cards').addEventListener('keydown',e=>{
  if(e.key!=='Enter'&&e.key!==' ')return;
  const el=e.target.closest('.card');if(!el)return;
  e.preventDefault();
  openServiceModal(OFFERS[kind][+el.dataset.serviceIdx]);
});

// Product showcase tabs
function renderShowcase(key){
  const data=SHOWCASES[key];
  document.querySelectorAll('[data-showcase]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.showcase===key)));
  const panel=$('#showcase-panel');
  panel.innerHTML=`
    <div id="sc-car"></div>
    <div class="showcase-info">
      <h3>${data.title}</h3>
      <p>${data.desc}</p>
      <ul class="showcase-list">${data.bullets.map(b=>`<li><svg aria-hidden="true"><use href="#check"/></svg><span>${b}</span></li>`).join('')}</ul>
      <div class="showcase-actions">
        <a class="btn" href="${data.ctaHref}">${data.ctaLabel}</a>
        <button class="btn light" id="sc-sec">${data.secLabel}</button>
      </div>
    </div>
  `;
  $('#sc-car').appendChild(CLGallery.createCarousel(data.items,{label:data.title+' preview'}));
  $('#sc-sec').onclick=()=>{
    if(key==='erp') talk({mode:'demo',service:'School management',packageName:'Website + ERP'});
    else talk({service:data.service,packageName:data.pkg});
  };
}
renderShowcase('erp');
document.querySelectorAll('[data-showcase]').forEach(b=>b.onclick=()=>renderShowcase(b.dataset.showcase));

// Pricing packages
const pkgGrid=$('#pkg-grid');
pkgGrid.innerHTML=PACKAGES.map((p,idx)=>`
  <article class="pkg-card${p.featured?' featured':''}${p.wide?' wide':''}">
    <div class="pkg-img" tabindex="0" role="button" data-pkg-img="${idx}" aria-label="View ${p.name} previews">
      <img src="${p.img}" alt="${p.alt}" loading="lazy" width="750" height="500">
    </div>
    <div class="pkg-body">
      <div class="pkg-top"><h3>${p.name}</h3>${p.badge?`<span class="pkg-badge">${p.badge}</span>`:''}</div>
      <div class="pkg-prices">
        <div class="pkg-setup">${p.setup}<small>one-time setup</small></div>
        <div class="pkg-amc">+ ${p.amc} maintenance</div>
      </div>
      <p class="pkg-desc">${p.desc}</p>
      <details class="pkg-details">
        <summary>View included &amp; excluded details</summary>
        <ul>${p.included.map(f=>`<li>${f}</li>`).join('')}</ul>
        <p class="excl">${p.excluded}</p>
      </details>
      <div class="pkg-actions">
        <button class="btn" data-pkg-quote="${idx}">Request quote</button>
        <a class="btn light" href="${p.demoHref}">${p.demoLabel}</a>
      </div>
    </div>
  </article>
`).join('');
pkgGrid.addEventListener('click',e=>{
  const qb=e.target.closest('[data-pkg-quote]');
  if(qb){
    const p=PACKAGES[+qb.dataset.pkgQuote];
    talk({service:p.service,packageName:p.name});
    return;
  }
  const ib=e.target.closest('[data-pkg-img]');
  if(ib){
    const p=PACKAGES[+ib.dataset.pkgImg];
    CLGallery.openLightbox(p.gallery,0);
  }
});
pkgGrid.addEventListener('keydown',e=>{
  if(e.key!=='Enter'&&e.key!==' ')return;
  const ib=e.target.closest('[data-pkg-img]');
  if(ib){e.preventDefault();CLGallery.openLightbox(PACKAGES[+ib.dataset.pkgImg].gallery,0);}
});

// Basic vs Premium comparison
const CMP={
  basic:{
    key:'basic',
    title:'Basic Website',
    setup:'₹7,999',
    amc:'₹2,999/year maintenance',
    sub:'Best for schools needing a clean online presence.',
    demoLabel:'View Basic Demo',
    demoHref:'/demo/school-basic',
    items:[
      ['Mobile responsive design',false],
      ['Standard website layout',false],
      ['Homepage & About school',false],
      ['School information & office timings',false],
      ['Contact details & Google Maps integration',false],
      ['Click-to-call & WhatsApp enquiry',false],
      ['Static content setup',false]
    ],
    gallery:[
      {src:'/images/school-websites/basic-home.webp',title:'Basic homepage'},
      {src:'/images/school-websites/basic-contact.webp',title:'Office hours and contact'}
    ]
  },
  premium:{
    key:'premium',
    title:'Premium Website',
    setup:'₹14,999',
    amc:'₹4,999/year maintenance',
    sub:'Everything in Basic, plus dynamic admissions & editing.',
    demoLabel:'View Premium Demo',
    demoHref:'/demo/school-premium',
    items:[
      ['Everything included in Basic Website',false],
      ['Custom premium UI design',true],
      ['Online admission enquiry & management',true],
      ['Dynamic notice board & events',true],
      ['Photo and video gallery',true],
      ['Faculty directory & downloadable documents',true],
      ['Staff content management panel',true],
      ['Advanced animations & SEO configuration',true]
    ],
    gallery:[
      {src:'/images/school-websites/premium-home.webp',title:'Premium homepage on laptop and phone'},
      {src:'/images/school-websites/premium-admissions.webp',title:'Admission enquiry and notices'}
    ]
  }
};
const cmpGrid=$('#compare-grid');
['basic','premium'].forEach(k=>{
  const c=CMP[k];
  const card=document.createElement('article');
  card.className='cmp-card'+(k==='premium'?' premium':'');
  card.dataset.cmpCard=k;
  card.innerHTML=`
    <div class="cmp-top">
      <div><h4>${c.title}</h4><p class="cmp-sub">${c.sub}</p></div>
      <div class="cmp-price"><strong>${c.setup}</strong><span>${c.amc}</span></div>
    </div>
    <div class="cmp-car"></div>
    <ul class="cmp-list">${c.items.map(([t,plus])=>`<li class="${plus?'is-plus':''}"><svg aria-hidden="true"><use href="#check"/></svg><span>${t}</span></li>`).join('')}</ul>
    <div class="cmp-actions">
      <a class="btn light" href="${c.demoHref}">${c.demoLabel}</a>
      <button class="btn" data-cmp-quote="${k}">Request Quote</button>
    </div>
  `;
  card.querySelector('.cmp-car').appendChild(CLGallery.createCarousel(c.gallery,{label:c.title+' gallery'}));
  cmpGrid.appendChild(card);
});
cmpGrid.addEventListener('click',e=>{
  const b=e.target.closest('[data-cmp-quote]');
  if(!b)return;
  const k=b.dataset.cmpQuote;
  talk({service:'School websites',packageName:k==='basic'?'Basic Website':'Premium Website'});
});
function setCmpTab(key){
  document.querySelectorAll('[data-cmp]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cmp===key)));
  cmpGrid.querySelectorAll('[data-cmp-card]').forEach(card=>{
    card.dataset.hidden=String(card.dataset.cmpCard!==key);
  });
}
setCmpTab('basic');
document.querySelectorAll('[data-cmp]').forEach(b=>b.onclick=()=>setCmpTab(b.dataset.cmp));

// Unified Enquiry & Book a Free Demo Modal
function buildWaMessage(data,isDemo){
  const parts=[isDemo?'Hi Creation Labz! I would like to book a free live demo.':'Hi Creation Labz! I would like to discuss a project.'];
  if(data.org.trim()) parts.push('Organisation: '+data.org.trim());
  if(data.service) parts.push('Service: '+data.service);
  if(data.packageName&&data.packageName!=='Not sure yet') parts.push('Package: '+data.packageName);
  if(data.callback) parts.push('Preferred callback: '+data.callback);
  if(data.msg.trim()) parts.push('Requirements: '+data.msg.trim());
  return parts.join('\n');
}

function talk(opts){
  const o=typeof opts==='string'?{service:opts}:(opts||{});
  const isDemo=o.mode==='demo';
  const serviceOptions=[...OFFERS.flat().map(x=>x.title),'Something else'];
  const pkgOptions=['Not sure yet',...PACKAGES.map(p=>p.name)];
  const defaultPkg=o.packageName&&pkgOptions.includes(o.packageName)?o.packageName:'Not sure yet';
  let defaultSvc=o.service&&serviceOptions.includes(o.service)?o.service:'';
  if(!defaultSvc&&defaultPkg!=='Not sure yet'){
    const found=PACKAGES.find(p=>p.name===defaultPkg);
    defaultSvc=found?found.service:serviceOptions[0];
  }
  if(!defaultSvc) defaultSvc=OFFERS[kind][0].title;

  show(isDemo?'Book a free demo':'Let’s talk',`
    <p>${isDemo?'Choose what you want to see and we’ll open a ready-to-send WhatsApp request for a 10-minute walkthrough.':'Tell Pushp what you have in mind. Review your WhatsApp draft below before sending.'}</p>
    <form id="enquiry">
      <label>School or business name (optional)<input name="org" placeholder="Organisation name" maxlength="90" autocomplete="organization"></label>
      <div class="form-row-2">
        <label>Service<select name="service">${serviceOptions.map(t=>`<option>${t}</option>`).join('')}</select></label>
        <label>Package<select name="packageName">${pkgOptions.map(p=>`<option>${p}</option>`).join('')}</select></label>
      </div>
      <label>Preferred callback time<select name="callback"><option>Anytime (10 am – 7 pm IST)</option><option>Morning (10 am – 12 pm)</option><option>Afternoon (12 pm – 4 pm)</option><option>Evening (4 pm – 7 pm)</option></select></label>
      <label>Additional requirements (optional)<textarea name="msg" maxlength="600" placeholder="${isDemo?'Which demo would you like to walk through?':'Tell us briefly about your goals or deadline'}"></textarea></label>
      <div class="wa-preview"><strong>WhatsApp message preview</strong><span id="wa-preview-text"></span></div>
      <button class="btn">Continue to WhatsApp</button>
    </form>
    <a href="tel:${CONTACT.phone}">Call ${CONTACT.displayPhone}</a>
  `);
  const f=$('#enquiry');
  f.elements.service.value=defaultSvc;
  f.elements.packageName.value=defaultPkg;
  const preview=$('#wa-preview-text');
  const syncPreview=()=>{
    const data=Object.fromEntries(new FormData(f));
    preview.textContent=buildWaMessage(data,isDemo);
  };
  f.addEventListener('input',syncPreview);
  f.addEventListener('change',syncPreview);
  syncPreview();
  f.onsubmit=e=>{
    e.preventDefault();
    const data=Object.fromEntries(new FormData(f));
    window.open(waBase+encodeURIComponent(buildWaMessage(data,isDemo)),'_blank','noopener,noreferrer');
  };
}

document.querySelectorAll('[data-talk]').forEach(b=>b.onclick=()=>talk({
  service:b.dataset.service||undefined,
  packageName:b.dataset.package||undefined
}));
document.querySelectorAll('[data-demo-book]').forEach(b=>b.onclick=()=>talk({
  mode:'demo',
  service:'School management',
  packageName:'Website + ERP'
}));

$('#privacy').onclick=()=>show('Privacy',`<p>This site has no advertising trackers. The enquiry form builds a WhatsApp draft on your device and shares nothing until you tap Send inside WhatsApp.</p><p>All demo portals (School Website, ERP Dashboard, Parent/Teacher Apps and Business Software) use fictional sample data stored only in your browser’s local storage. No real student records, payments or notifications are processed.</p><p>For questions about information you have shared, call Creation Labz.</p><a href="tel:${CONTACT.phone}">${CONTACT.displayPhone}</a>`);

// Subtle scroll reveal
if('IntersectionObserver' in window&&!reducedMq.matches){
  const io=new IntersectionObserver(entries=>{
    entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});
  },{threshold:0.08});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
}else{
  document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in'));
}
