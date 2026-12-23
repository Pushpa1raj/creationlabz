(function(global){
  'use strict';
  const PREV_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';
  const NEXT_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
  const ZOOM_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/></svg>';

  let lb=null,lbItems=[],lbIndex=0,lbScale=1,lbX=0,lbY=0,lbDragging=false,lbSX=0,lbSY=0;

  function ensureLightbox(){
    if(lb) return lb;
    lb=document.createElement('dialog');
    lb.className='cl-lightbox';
    lb.setAttribute('aria-label','Image preview');
    lb.innerHTML=`
      <div class="cl-lb-top">
        <div style="display:flex;align-items:baseline;min-width:0">
          <span class="cl-lb-title"></span>
          <span class="cl-lb-count"></span>
        </div>
        <div class="cl-lb-tools">
          <button type="button" data-zoom-out aria-label="Zoom out">−</button>
          <button type="button" data-zoom-reset aria-label="Reset zoom">100%</button>
          <button type="button" data-zoom-in aria-label="Zoom in">+</button>
          <button type="button" data-lb-close aria-label="Close preview">✕</button>
        </div>
      </div>
      <div class="cl-lb-stage">
        <button type="button" class="cl-lb-nav cl-lb-prev" aria-label="Previous image">${PREV_SVG}</button>
        <img alt="" draggable="false">
        <button type="button" class="cl-lb-nav cl-lb-next" aria-label="Next image">${NEXT_SVG}</button>
      </div>
      <div class="cl-lb-foot">Illustrative concept visual · Swipe or use arrow keys to browse · Click image to zoom</div>
    `;
    document.body.appendChild(lb);

    const img=lb.querySelector('img');
    const stage=lb.querySelector('.cl-lb-stage');

    function applyZoom(){
      if(lbScale<=1){lbScale=1;lbX=0;lbY=0;}
      img.style.transform=`translate(${lbX}px,${lbY}px) scale(${lbScale})`;
      img.classList.toggle('zoomed',lbScale>1);
      lb.querySelector('[data-zoom-reset]').textContent=Math.round(lbScale*100)+'%';
    }

    function setSlide(idx){
      lbIndex=(idx+lbItems.length)%lbItems.length;
      const item=lbItems[lbIndex];
      img.src=item.src;
      img.alt=item.alt||item.title||'Preview';
      lb.querySelector('.cl-lb-title').textContent=item.title||item.alt||'Preview';
      lb.querySelector('.cl-lb-count').textContent=lbItems.length>1?`${lbIndex+1} / ${lbItems.length}`:'';
      lb.querySelector('.cl-lb-prev').hidden=lbItems.length<=1;
      lb.querySelector('.cl-lb-next').hidden=lbItems.length<=1;
      lb.querySelector('.cl-lb-foot').textContent=(item.note||'Illustrative concept visual')+(lbItems.length>1?' · Swipe or use arrow keys · Click image to zoom':' · Click image to zoom');
      lbScale=1;lbX=0;lbY=0;applyZoom();
    }

    lb._setSlide=setSlide;

    lb.querySelector('[data-lb-close]').onclick=()=>lb.close();
    lb.querySelector('[data-zoom-in]').onclick=()=>{lbScale=Math.min(3.2,lbScale+.5);applyZoom();};
    lb.querySelector('[data-zoom-out]').onclick=()=>{lbScale=Math.max(1,lbScale-.5);applyZoom();};
    lb.querySelector('[data-zoom-reset]').onclick=()=>{lbScale=1;applyZoom();};
    lb.querySelector('.cl-lb-prev').onclick=()=>setSlide(lbIndex-1);
    lb.querySelector('.cl-lb-next').onclick=()=>setSlide(lbIndex+1);

    lb.addEventListener('click',e=>{if(e.target===stage) lb.close();});
    lb.addEventListener('keydown',e=>{
      if(e.key==='ArrowRight'&&lbItems.length>1) setSlide(lbIndex+1);
      else if(e.key==='ArrowLeft'&&lbItems.length>1) setSlide(lbIndex-1);
      else if(e.key==='+'||e.key==='='){lbScale=Math.min(3.2,lbScale+.5);applyZoom();}
      else if(e.key==='-'){lbScale=Math.max(1,lbScale-.5);applyZoom();}
    });

    let swipeStartX=0,moved=false;
    img.addEventListener('pointerdown',e=>{
      lbSX=e.clientX;lbSY=e.clientY;swipeStartX=e.clientX;moved=false;
      if(lbScale>1){lbDragging=true;img.classList.add('dragging');img.setPointerCapture(e.pointerId);}
    });
    img.addEventListener('pointermove',e=>{
      if(Math.abs(e.clientX-swipeStartX)>8||Math.abs(e.clientY-lbSY)>8) moved=true;
      if(lbDragging&&lbScale>1){
        lbX+=e.clientX-lbSX;lbY+=e.clientY-lbSY;lbSX=e.clientX;lbSY=e.clientY;
        applyZoom();
      }
    });
    img.addEventListener('pointerup',e=>{
      if(lbDragging){lbDragging=false;img.classList.remove('dragging');}
      else if(!moved){lbScale=lbScale>1?1:2;applyZoom();}
      else if(lbScale===1&&lbItems.length>1){
        const dx=e.clientX-swipeStartX;
        if(dx<-48) setSlide(lbIndex+1);
        else if(dx>48) setSlide(lbIndex-1);
      }
    });
    stage.addEventListener('wheel',e=>{
      e.preventDefault();
      lbScale=Math.max(1,Math.min(3.2,lbScale+(e.deltaY<0?.25:-.25)));
      applyZoom();
    },{passive:false});

    return lb;
  }

  function openLightbox(items,index){
    const dlg=ensureLightbox();
    lbItems=items;
    dlg._setSlide(index||0);
    if(!dlg.open) dlg.showModal();
  }

  function createCarousel(items,opts){
    const options=opts||{};
    const root=document.createElement('div');
    root.className='cl-carousel-wrap';
    const box=document.createElement('div');
    box.className='cl-carousel';
    box.setAttribute('role','region');
    box.setAttribute('aria-roledescription','carousel');
    box.setAttribute('aria-label',options.label||'Product preview gallery');

    const track=document.createElement('div');
    track.className='cl-track';
    items.forEach((it,idx)=>{
      const slide=document.createElement('div');
      slide.className='cl-slide'+(options.cover?' cover':'');
      slide.tabIndex=0;
      slide.setAttribute('role','button');
      slide.setAttribute('aria-label',`Open full preview: ${it.title||it.alt}`);
      const img=document.createElement('img');
      img.src=it.src;
      img.alt=it.alt||it.title||'Preview image';
      img.loading=idx===0&&options.eager?'eager':'lazy';
      img.decoding='async';
      slide.appendChild(img);
      slide.addEventListener('click',()=>openLightbox(items,current));
      slide.addEventListener('keydown',e=>{
        if(e.key==='Enter'||e.key===' '){e.preventDefault();openLightbox(items,current);}
      });
      track.appendChild(slide);
    });
    box.appendChild(track);

    const hint=document.createElement('span');
    hint.className='cl-zoom-hint';
    hint.innerHTML=ZOOM_SVG+'Zoom';
    box.appendChild(hint);

    const cap=document.createElement('div');
    cap.className='cl-cap';
    const capTitle=document.createElement('strong');
    const capCount=document.createElement('small');
    cap.appendChild(capTitle);
    cap.appendChild(capCount);

    let current=0,dotsWrap=null;
    function go(idx){
      current=(idx+items.length)%items.length;
      track.style.transform=`translate3d(-${current*100}%,0,0)`;
      capTitle.textContent=items[current].title||items[current].alt||'';
      capCount.textContent=items.length>1?`${current+1} / ${items.length}`:'';
      if(dotsWrap){
        dotsWrap.querySelectorAll('button').forEach((b,i)=>{
          b.setAttribute('aria-current',String(i===current));
        });
      }
    }

    if(items.length>1){
      const prev=document.createElement('button');
      prev.type='button';prev.className='cl-nav cl-prev';prev.setAttribute('aria-label','Previous slide');prev.innerHTML=PREV_SVG;
      prev.onclick=e=>{e.stopPropagation();go(current-1);};
      const next=document.createElement('button');
      next.type='button';next.className='cl-nav cl-next';next.setAttribute('aria-label','Next slide');next.innerHTML=NEXT_SVG;
      next.onclick=e=>{e.stopPropagation();go(current+1);};
      box.appendChild(prev);box.appendChild(next);

      let tx=0,ty=0;
      track.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY;},{passive:true});
      track.addEventListener('touchend',e=>{
        const dx=e.changedTouches[0].clientX-tx;
        const dy=e.changedTouches[0].clientY-ty;
        if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){
          if(dx<0) go(current+1);else go(current-1);
        }
      },{passive:true});

      dotsWrap=document.createElement('div');
      dotsWrap.className='cl-dots';
      items.forEach((_,i)=>{
        const b=document.createElement('button');
        b.type='button';
        b.setAttribute('aria-label',`Show slide ${i+1}`);
        b.onclick=()=>go(i);
        dotsWrap.appendChild(b);
      });
    }

    box.appendChild(cap);
    root.appendChild(box);
    if(dotsWrap) root.appendChild(dotsWrap);
    if(options.note!==false){
      const note=document.createElement('p');
      note.className='cl-note';
      note.textContent=options.note||'Illustrative concept visuals · Tap image to expand and zoom';
      root.appendChild(note);
    }
    go(0);
    return root;
  }

  function bindGalleryImages(selector,note){
    const imgs=Array.from(document.querySelectorAll(selector));
    if(!imgs.length) return;
    const items=imgs.map(im=>({src:im.currentSrc||im.getAttribute('src'),title:im.dataset.title||im.alt,alt:im.alt,note:note||'Sample photography'}));
    imgs.forEach((im,idx)=>{
      im.style.cursor='zoom-in';
      if(!im.hasAttribute('tabindex')) im.tabIndex=0;
      if(!im.hasAttribute('role')) im.setAttribute('role','button');
      im.addEventListener('click',()=>openLightbox(items,idx));
      im.addEventListener('keydown',e=>{
        if(e.key==='Enter'||e.key===' '){e.preventDefault();openLightbox(items,idx);}
      });
    });
  }

  global.CLGallery={createCarousel,openLightbox,bindGalleryImages};
})(window);
