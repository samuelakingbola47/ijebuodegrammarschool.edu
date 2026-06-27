document.addEventListener('DOMContentLoaded', function () {

  /* ── Off-canvas nav (slides from LEFT) ── */
  var toggle   = document.getElementById('nav-toggle');
  var canvas   = document.getElementById('offcanvas');
  var overlay  = document.getElementById('nav-overlay');
  var closeBtn = document.getElementById('offcanvas-close');

  function openNav()  { if(canvas) canvas.classList.add('open'); if(overlay) overlay.classList.add('open'); document.body.style.overflow = 'hidden'; if(toggle) toggle.setAttribute('aria-expanded','true'); }
  function closeNav() { if(canvas) canvas.classList.remove('open'); if(overlay) overlay.classList.remove('open'); document.body.style.overflow = ''; if(toggle) toggle.setAttribute('aria-expanded','false'); }

  if(toggle)   toggle.addEventListener('click', openNav);
  if(closeBtn) closeBtn.addEventListener('click', closeNav);
  if(overlay)  overlay.addEventListener('click', closeNav);
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeNav(); });

  /* ── Mobile JOGSOBA sub-menu toggle ── */
  var subToggle = document.querySelector('.offcanvas-sub-toggle');
  if(subToggle){
    subToggle.addEventListener('click', function(){
      var sub = document.querySelector('.offcanvas-nav .nav-sub');
      var icon = this.querySelector('.sub-icon');
      if(sub){ sub.style.display = sub.style.display === 'none' ? 'block' : 'none'; }
      if(icon){ icon.style.transform = sub && sub.style.display !== 'none' ? 'rotate(180deg)' : ''; }
    });
    // Start collapsed
    var sub0 = document.querySelector('.offcanvas-nav .nav-sub');
    if(sub0) sub0.style.display = 'none';
  }

  /* ── Desktop dropdown keyboard support ── */
  document.querySelectorAll('.has-dropdown > a').forEach(function(a){
    a.addEventListener('click', function(e){
      // On touch/mobile allow toggle
      if(window.matchMedia('(hover:none)').matches){
        e.preventDefault();
        var dd = a.parentElement.querySelector('.dropdown');
        if(dd){ dd.style.opacity = dd.style.opacity === '1' ? '' : '1'; dd.style.pointerEvents = dd.style.pointerEvents === 'all' ? '' : 'all'; dd.style.transform = dd.style.transform === 'translateY(0px)' ? '' : 'translateY(0px)'; }
      }
    });
  });

  /* ── Intersection Observer fade-up ── */
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('vis'); io.unobserve(e.target); } });
    },{ threshold:0.1 });
    document.querySelectorAll('.fade-up').forEach(function(el){ io.observe(el); });
  } else {
    document.querySelectorAll('.fade-up').forEach(function(el){ el.classList.add('vis'); });
  }

  /* ── Stat counter animation ── */
  document.querySelectorAll('.count').forEach(function(el){
    var target = parseInt(el.getAttribute('data-to'),10);
    var suffix = el.getAttribute('data-s') || '';
    var dur = 1400; var start = null;
    var obs = new IntersectionObserver(function(entries){
      if(!entries[0].isIntersecting) return;
      obs.disconnect();
      requestAnimationFrame(function step(ts){
        if(!start) start = ts;
        var p = Math.min((ts-start)/dur,1);
        var ease = 1 - Math.pow(1-p,3);
        el.textContent = Math.floor(ease*target).toLocaleString() + suffix;
        if(p<1) requestAnimationFrame(step);
      });
    },{ threshold:0.5 });
    obs.observe(el);
  });

  /* ── Filter chips ── */
  document.querySelectorAll('.filter-bar').forEach(function(bar){
    bar.addEventListener('click', function(e){
      var chip = e.target.closest('.filter-chip');
      if(!chip) return;
      bar.querySelectorAll('.filter-chip').forEach(function(c){ c.classList.remove('active'); });
      chip.classList.add('active');
      var f = chip.getAttribute('data-filter');
      var scope = bar.closest('section') || document;
      scope.querySelectorAll('[data-tags]').forEach(function(item){
        item.style.display = (f==='all' || item.getAttribute('data-tags').indexOf(f)!==-1) ? '' : 'none';
      });
    });
  });

  /* ── Admin sidebar panels ── */
  window.switchPanel = function(id, btn){
    document.querySelectorAll('.console-panel').forEach(function(p){ p.classList.remove('active'); });
    document.querySelectorAll('.sb-link').forEach(function(b){ b.classList.remove('active'); });
    var p = document.getElementById('p-'+id); if(p) p.classList.add('active');
    if(btn) btn.classList.add('active');
  };

  /* ── Tier switcher ── */
  window.switchTier = function(id, btn){
    document.querySelectorAll('.tier-panel').forEach(function(p){ p.classList.remove('active'); });
    document.querySelectorAll('.tier-btn').forEach(function(b){ b.classList.remove('active'); });
    var p = document.getElementById('t-'+id); if(p) p.classList.add('active');
    if(btn) btn.classList.add('active');
  };

  /* ── Verify actions ── */
  window.approveCard = function(btn){
    var c = btn.closest('.vc');
    c.style.opacity='0.35'; c.style.pointerEvents='none';
    flash(c.parentElement,'alert-ok','✓ Approved — profile is now live in the alumni directory.');
  };
  window.queryCard = function(btn){
    var c = btn.closest('.vc');
    c.style.background='rgba(160,120,0,0.04)'; c.style.borderColor='rgba(160,120,0,0.3)';
    btn.textContent='Queried ✓'; btn.disabled=true;
  };
  window.rejectCard = function(btn){
    var c = btn.closest('.vc');
    c.style.opacity='0.35'; c.style.pointerEvents='none';
    flash(c.parentElement,'alert-info','Registration declined — applicant has been notified.');
  };

  function flash(parent, cls, msg){
    var el = parent.querySelector('.flash-msg') || document.createElement('div');
    el.className = 'alert '+cls+' flash-msg';
    el.textContent = msg; el.style.display='block';
    if(!el.parentElement) parent.appendChild(el);
    setTimeout(function(){ el.style.display='none'; },3800);
  }

  /* ── Post announcement ── */
  window.postAnnouncement = function(){
    var t = document.getElementById('ann-title');
    var b = document.getElementById('ann-body');
    var s = document.getElementById('post-success');
    if(!t||!t.value.trim()||!b||!b.value.trim()){ alert('Please fill in title and body before publishing.'); return; }
    if(s){ s.style.display='block'; setTimeout(function(){ s.style.display='none'; },4000); }
  };

});
