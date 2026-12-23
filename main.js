const CONTACT={
 phone:'+916200232995',
 whatsapp:'916200232995',
 whatsappMessage:"Hi Creation Labz! I'm interested in your website and app development services. I'd like to discuss my requirements."
};
const waUrl='https://wa.me/'+CONTACT.whatsapp+'?text='+encodeURIComponent(CONTACT.whatsappMessage);
document.querySelectorAll('[data-call]').forEach(a=>a.href='tel:'+CONTACT.phone);
document.querySelectorAll('[data-whatsapp]').forEach(a=>a.href=waUrl);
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
const offers=[
 [
 ['School websites','Give parents one place to find admission dates, forms and school notices.','A mobile-friendly admissions page with document checklists','Enquiries organised for the school office','Staff access for publishing news and notices'],
 ['Parent & teacher apps','Share homework, class notices and attendance updates with families.','Class-wise notices and homework','Attendance entry for teachers','Parent access to their child’s updates'],
 ['School management','Keep fee records, receipts and report cards together for your staff.','Fee records and receipt generation','Exam marks and report cards in your format','Access based on staff responsibilities']
 ],
 [
 ['Business websites','Show your services, opening hours and contact details to new customers.','A service or product catalogue','Appointment or enquiry forms','WhatsApp and click-to-call links'],
 ['Custom mobile apps','Let customers request a service and check their booking from a phone.','Booking requests and availability','Order status and reminders','Staff access to manage requests'],
 ['Business software','Track sales and stock, from daily billing to expiry dates at a pharmacy.','Stock and supplier records','Batch and expiry tracking','Billing and daily sales reports']
 ]
];
let kind=0;
function mock(i){
 const biz=kind===1;
 if(i===0)return '<div class="mock" aria-hidden="true"><div><b>'+(biz?'Studio Flora':'Meadowbrook School')+'</b>'+(biz?'<div style="background:#e9e5ff;color:#342d74;padding:22px 12px;margin-top:12px;font:italic 25px Georgia">Flowers for every occasion.</div>':'<img loading="lazy" src="campus.webp" alt="">')+'<b>'+(biz?'View collection':'Admissions open')+'</b></div></div>';
 if(i===1)return '<div class="mock app" aria-hidden="true"><div><i></i><b>'+(biz?'My bookings':'Class updates')+'</b><article><small>'+(biz?'Next appointment':'Today')+'</small><span>'+(biz?'Confirmed':'Mathematics')+'</span><small>'+(biz?'Monday, 11 am':'Homework · Page 12')+'</small></article></div></div>';
 return '<div class="mock chart" aria-hidden="true"><div><b>'+(biz?'Monthly sales':'Fee collection')+'</b><small>Sample overview</small><div class="bars">'+[36,60,47,80,70,96,88].map(h=>'<i style="height:'+h+'%"></i>').join('')+'</div></div></div>'
}
function update(n){
 kind=n;document.querySelectorAll('[data-kind]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.kind)===n));
 $('#cards').innerHTML=offers[kind].map(([h,p],i)=>'<article class="card">'+mock(i)+'<div><h3>'+h+'</h3><p>'+p+'</p><button style="text-align:left" class="more" data-service="'+i+'" aria-label="Explore '+h+'">Explore service</button></div></article>').join('');
}
update(0);
document.querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>update(+b.dataset.kind));
$('#cards').onclick=e=>{
 const el=e.target.closest('.card');if(!el)return;
 const i=+el.querySelector('button').dataset.service;
 const [title,desc,...features]=offers[kind][i];
 show(title,'<p>'+desc+'</p><h3>Options for your project</h3><ul>'+features.map(f=>'<li>'+f+'</li>').join('')+'</ul><button class="btn" id="discuss">Discuss this project</button>');
 $('#discuss').onclick=()=>talk(title);
};
function talk(selected){
 const types=[...offers.flat().map(o=>o[0]),'Something else'];
 show('Let’s talk','<p>Tell Pushp what you have in mind or ask for a 10-minute call.</p><form id="enquiry"><label>Your school or business (optional)<input name="org" placeholder="Organisation name" maxlength="90" autocomplete="organization"></label><label>Interested in<select name="topic">'+types.map(t=>'<option>'+t+'</option>').join('')+'</select></label><label>Message (optional)<textarea name="msg" maxlength="600" placeholder="What would you like to build?"></textarea></label><small>We’ll open a WhatsApp draft. Review it and tap Send to share it with Creation Labz.</small><button class="btn">Continue to WhatsApp</button></form><a href="tel:+916200232995">Call +91 62002 32995</a>');
 const f=$('#enquiry');f.elements.topic.value=selected||offers[kind][0][0];
 f.onsubmit=e=>{e.preventDefault();const {org,topic,msg}=Object.fromEntries(new FormData(f));const text='Hello Creation Labz! '+(org.trim()?'I’m from '+org.trim()+'. ':'')+'I’d like to discuss '+(topic==='Something else'?'a custom project':topic.toLowerCase())+'. '+(msg.trim()||'Could we schedule a 10-minute call?');window.open('https://wa.me/'+CONTACT.whatsapp+'?text='+encodeURIComponent(text),'_blank','noopener,noreferrer')};
}
document.querySelectorAll('[data-talk]').forEach(b=>b.onclick=()=>talk(b.dataset.talk));
$('#privacy').onclick=()=>show('Privacy','<p>This site has no advertising trackers. The project form creates a message on your device. Continuing to WhatsApp passes the draft to WhatsApp, where you can choose whether to send it to us.</p><p>Please leave student records, medical details and payment information out of your message. The sample school form works locally and saves no enquiries.</p><p>For questions about information you have shared, call Creation Labz.</p><a href="tel:+916200232995">+91 62002 32995</a>');
