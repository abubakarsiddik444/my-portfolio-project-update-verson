// /* ============================================================
//    MIR HASNAIN  |  script/main.js
//    Pure vanilla JS — works on every browser, no dependencies
// ============================================================ */

// document.addEventListener('DOMContentLoaded', function () {

//   /* ── 1. NAVBAR SCROLL SHADOW ─────────────────────── */
//   var nav = document.getElementById('main-nav');
//   if (nav) {
//     window.addEventListener('scroll', function () {
//       if (window.scrollY > 24) {
//         nav.style.boxShadow = '0 4px 32px rgba(0,0,0,0.08)';
//       } else {
//         nav.style.boxShadow = 'none';
//       }
//     });
//   }

//   /* ── 2. MOBILE MENU TOGGLE ───────────────────────── */
//   var menuBtn   = document.getElementById('menu-btn');
//   var mobileMenu = document.getElementById('mobile-menu');

//   if (menuBtn && mobileMenu) {
//     menuBtn.addEventListener('click', function () {
//       var open = mobileMenu.style.display === 'flex';
//       mobileMenu.style.display = open ? 'none' : 'flex';
//       // Animate hamburger bars
//       var bars = menuBtn.querySelectorAll('.hbar');
//       if (!open) {
//         bars[0].style.transform = 'rotate(45deg) translate(5px,5px)';
//         bars[1].style.opacity   = '0';
//         bars[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
//       } else {
//         bars[0].style.transform = '';
//         bars[1].style.opacity   = '1';
//         bars[2].style.transform = '';
//       }
//     });

//     mobileMenu.querySelectorAll('a').forEach(function (a) {
//       a.addEventListener('click', function () {
//         mobileMenu.style.display = 'none';
//         var bars = menuBtn.querySelectorAll('.hbar');
//         bars[0].style.transform = '';
//         bars[1].style.opacity   = '1';
//         bars[2].style.transform = '';
//       });
//     });
//   }

//   /* ── 3. ACTIVE NAV LINK + GREEN DOT ─────────────── */
//   var page = window.location.pathname.split('/').pop() || 'index.html';
//   document.querySelectorAll('.nav-a').forEach(function (a) {
//     var href = a.getAttribute('href').split('/').pop();
//     if (href === page) {
//       a.classList.add('nav-active');
//     }
//   });

//   /* ── 4. SCROLL REVEAL ────────────────────────────── */
//   var reveals = document.querySelectorAll('.reveal');

//   function runReveal() {
//     var wh = window.innerHeight;
//     reveals.forEach(function (el) {
//       var top = el.getBoundingClientRect().top;
//       if (top < wh * 0.93) {
//         el.classList.add('revealed');
//       }
//     });
//   }

//   runReveal(); // run once immediately
//   window.addEventListener('scroll', runReveal);
//   window.addEventListener('resize', runReveal);

//   /* ── 5. SKILL BAR FILL ───────────────────────────── */
//   var bars = document.querySelectorAll('.sbar');

//   function runBars() {
//     var wh = window.innerHeight;
//     bars.forEach(function (bar) {
//       if (bar.dataset.done) return;
//       var top = bar.getBoundingClientRect().top;
//       if (top < wh * 0.93) {
//         bar.dataset.done = '1';
//         setTimeout(function () {
//           bar.style.width = bar.dataset.w;
//         }, 150);
//       }
//     });
//   }

//   runBars();
//   window.addEventListener('scroll', runBars);

//   /* ── 6. SMOOTH SCROLL for #hash links ────────────── */
//   document.querySelectorAll('a[href^="#"]').forEach(function (a) {
//     a.addEventListener('click', function (e) {
//       var id = a.getAttribute('href');
//       var el = document.querySelector(id);
//       if (!el) return;
//       e.preventDefault();
//       var offset = el.getBoundingClientRect().top + window.pageYOffset - 72;
//       window.scrollTo({ top: offset, behavior: 'smooth' });
//       if (mobileMenu) {
//         mobileMenu.style.display = 'none';
//         var bars2 = menuBtn && menuBtn.querySelectorAll('.hbar');
//         if (bars2) {
//           bars2[0].style.transform = '';
//           bars2[1].style.opacity   = '1';
//           bars2[2].style.transform = '';
//         }
//       }
//     });
//   });

//   /* ── 7. SKILL MODAL (about page) ─────────────────── */
//   window.openSkillModal = function (key) {
//     var modal   = document.getElementById('skillModal');
//     var content = document.getElementById('skillContent');
//     if (!modal || !content) return;

//     var skills = {
//       html:        { icon:'fa-brands fa-html5',       c:'#e44d26', bg:'#fff4f0', name:'HTML5',        pct:90, lbl:'Advanced',     desc:'Structured, semantic and accessible web pages.' },
//       css:         { icon:'fa-brands fa-css3-alt',     c:'#264de4', bg:'#f4f6ff', name:'CSS3',         pct:85, lbl:'Advanced',     desc:'Responsive layouts, animations and modern styling.' },
//       tailwind:    { icon:'fa-solid fa-wind',          c:'#06b6d4', bg:'#f0fcff', name:'Tailwind CSS', pct:80, lbl:'Proficient',   desc:'Utility-first CSS for fast, modern UI development.' },
//       js:          { icon:'fa-brands fa-js',           c:'#c9a800', bg:'#fffce0', name:'JavaScript',   pct:70, lbl:'Intermediate', desc:'Dynamic interactivity with ES6+ JavaScript.' },
//       react:       { icon:'fa-brands fa-react',        c:'#00b4d8', bg:'#f0faff', name:'React',        pct:50, lbl:'Learning',     desc:'Component-based front-end development.' },
//       freelancing: { icon:'fa-solid fa-laptop-code',  c:'#10b981', bg:'#f0fdf6', name:'Freelancing',  pct:75, lbl:'Proficient',   desc:'Client projects with quality code and delivery.' }
//     };

//     var s = skills[key];
//     if (!s) return;

//     content.innerHTML =
//       '<div style="text-align:center;padding:8px 0;">' +
//         '<div style="width:70px;height:70px;background:' + s.bg + ';border-radius:16px;display:inline-flex;align-items:center;justify-content:center;margin-bottom:14px;border:1.5px solid ' + s.c + '44;">' +
//           '<i class="' + s.icon + '" style="font-size:1.9rem;color:' + s.c + '"></i>' +
//         '</div>' +
//         '<div style="font-family:Syne,sans-serif;font-size:1.2rem;font-weight:800;color:#111827;margin-bottom:5px;">' + s.name + '</div>' +
//         '<span style="display:inline-block;background:' + s.bg + ';color:' + s.c + ';font-size:0.7rem;font-weight:700;padding:2px 12px;border-radius:99px;margin-bottom:12px;border:1px solid ' + s.c + '55;">' + s.lbl + '</span>' +
//         '<p style="color:#6b7280;font-size:0.875rem;line-height:1.65;margin-bottom:16px;">' + s.desc + '</p>' +
//         '<div style="display:flex;justify-content:space-between;font-size:0.72rem;font-weight:700;color:#9ca3af;margin-bottom:5px;"><span>Proficiency</span><span style="color:' + s.c + '">' + s.pct + '%</span></div>' +
//         '<div style="background:#f0f0f0;border-radius:99px;height:9px;overflow:hidden;">' +
//           '<div id="mbar" style="height:100%;width:0%;background:' + s.c + ';border-radius:99px;transition:width 1s cubic-bezier(.4,0,.2,1);"></div>' +
//         '</div>' +
//       '</div>';

//     modal.showModal();
//     setTimeout(function () {
//       var b = document.getElementById('mbar');
//       if (b) b.style.width = s.pct + '%';
//     }, 80);
//   };

//   /* ── 8. CONTACT FORM ──────────────────────────────── */
//   var form = document.getElementById('cform');
//   if (form) {
//     form.addEventListener('submit', function (e) {
//       e.preventDefault();
//       var btn = document.getElementById('cbtn');
//       if (!btn) return;
//       var orig = btn.innerHTML;
//       btn.innerHTML = '&#10003; Message Sent!';
//       btn.style.background = '#059669';
//       btn.disabled = true;
//       setTimeout(function () {
//         btn.innerHTML = orig;
//         btn.style.background = '';
//         btn.disabled = false;
//         form.reset();
//       }, 3000);
//     });
//   }

// });


/* ============================================================
   MIR HASNAIN  |  script/main.js
============================================================ */
document.addEventListener('DOMContentLoaded', function () {

  /* ── 1. NAVBAR SCROLL SHADOW ─────────────────────── */
  var nav = document.getElementById('main-nav');
  if (nav) {
    window.addEventListener('scroll', function () {
      nav.style.boxShadow = window.scrollY > 24 ? '0 4px 32px rgba(0,0,0,0.08)' : 'none';
    });
  }

  /* ── 2. MOBILE MENU TOGGLE ───────────────────────── */
  var menuBtn    = document.getElementById('menu-btn');
  var mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      var open = mobileMenu.style.display === 'flex';
      mobileMenu.style.display = open ? 'none' : 'flex';
      var bars = menuBtn.querySelectorAll('.hbar');
      if (!open) {
        bars[0].style.transform = 'rotate(45deg) translate(5px,5px)';
        bars[1].style.opacity   = '0';
        bars[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
      } else {
        bars[0].style.transform = '';
        bars[1].style.opacity   = '1';
        bars[2].style.transform = '';
      }
    });

    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobileMenu.style.display = 'none';
        var bars = menuBtn.querySelectorAll('.hbar');
        bars[0].style.transform = '';
        bars[1].style.opacity   = '1';
        bars[2].style.transform = '';
      });
    });
  }

  /* ── 3. ACTIVE NAV LINK ──────────────────────────── */
  var page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-a').forEach(function (a) {
    var href = a.getAttribute('href').split('/').pop();
    // Contact btn সবসময় green — active class দেব না
    if (a.classList.contains('nav-btn')) return;
    if (href === page) {
      a.classList.add('nav-active');
    }
  });

  /* ── 4. SCROLL REVEAL ────────────────────────────── */
  var reveals = document.querySelectorAll('.reveal');
  function runReveal() {
    var wh = window.innerHeight;
    reveals.forEach(function (el) {
      if (el.getBoundingClientRect().top < wh * 0.93) {
        el.classList.add('revealed');
      }
    });
  }
  runReveal();
  window.addEventListener('scroll', runReveal);
  window.addEventListener('resize', runReveal);

  /* ── 5. SKILL BAR FILL ───────────────────────────── */
  var bars = document.querySelectorAll('.sbar');
  function runBars() {
    var wh = window.innerHeight;
    bars.forEach(function (bar) {
      if (bar.dataset.done) return;
      if (bar.getBoundingClientRect().top < wh * 0.93) {
        bar.dataset.done = '1';
        setTimeout(function () { bar.style.width = bar.dataset.w; }, 150);
      }
    });
  }
  bars.forEach(function (b) { b.style.width = '0%'; });
  runBars();
  window.addEventListener('scroll', runBars);

  /* ── 6. SMOOTH SCROLL ────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var el = document.querySelector(a.getAttribute('href'));
      if (!el) return;
      e.preventDefault();
      window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 72, behavior: 'smooth' });
      if (mobileMenu) {
        mobileMenu.style.display = 'none';
        var bars2 = menuBtn && menuBtn.querySelectorAll('.hbar');
        if (bars2) { bars2[0].style.transform=''; bars2[1].style.opacity='1'; bars2[2].style.transform=''; }
      }
    });
  });

  /* ── 7. SKILL MODAL ──────────────────────────────── */
  window.openSkillModal = function (key) {
    var modal   = document.getElementById('skillModal');
    var content = document.getElementById('skillContent');
    if (!modal || !content) return;
    var skills = {
      html:        { icon:'fa-brands fa-html5',      c:'#e44d26', bg:'#fff4f0', name:'HTML5',        pct:90, lbl:'Advanced',     desc:'Structured, semantic and accessible web pages.' },
      css:         { icon:'fa-brands fa-css3-alt',   c:'#264de4', bg:'#f4f6ff', name:'CSS3',         pct:85, lbl:'Advanced',     desc:'Responsive layouts, animations and modern styling.' },
      tailwind:    { icon:'fa-solid fa-wind',         c:'#06b6d4', bg:'#f0fcff', name:'Tailwind CSS', pct:80, lbl:'Proficient',   desc:'Utility-first CSS for fast, modern UI development.' },
      js:          { icon:'fa-brands fa-js',          c:'#c9a800', bg:'#fffce0', name:'JavaScript',   pct:70, lbl:'Intermediate', desc:'Dynamic interactivity with ES6+ JavaScript.' },
      react:       { icon:'fa-brands fa-react',       c:'#00b4d8', bg:'#f0faff', name:'React',        pct:50, lbl:'Learning',     desc:'Component-based front-end development.' },
      freelancing: { icon:'fa-solid fa-laptop-code', c:'#10b981', bg:'#f0fdf4', name:'Freelancing',  pct:75, lbl:'Proficient',   desc:'Client projects with quality code and delivery.' }
    };
    var s = skills[key];
    if (!s) return;
    content.innerHTML =
      '<div style="text-align:center;padding:8px 0">'+
        '<div style="width:70px;height:70px;background:'+s.bg+';border-radius:16px;display:inline-flex;align-items:center;justify-content:center;margin-bottom:14px;border:1.5px solid '+s.c+'44">'+
          '<i class="'+s.icon+'" style="font-size:1.9rem;color:'+s.c+'"></i>'+
        '</div>'+
        '<div style="font-family:Syne,sans-serif;font-size:1.2rem;font-weight:800;color:#111827;margin-bottom:5px">'+s.name+'</div>'+
        '<span style="display:inline-block;background:'+s.bg+';color:'+s.c+';font-size:.7rem;font-weight:700;padding:2px 12px;border-radius:99px;margin-bottom:12px;border:1px solid '+s.c+'55">'+s.lbl+'</span>'+
        '<p style="color:#6b7280;font-size:.875rem;line-height:1.65;margin-bottom:16px">'+s.desc+'</p>'+
        '<div style="display:flex;justify-content:space-between;font-size:.72rem;font-weight:700;color:#9ca3af;margin-bottom:5px"><span>Proficiency</span><span style="color:'+s.c+'">'+s.pct+'%</span></div>'+
        '<div style="background:#f0f0f0;border-radius:99px;height:9px;overflow:hidden">'+
          '<div id="mbar" style="height:100%;width:0%;background:'+s.c+';border-radius:99px;transition:width 1s ease"></div>'+
        '</div>'+
      '</div>';
    // Open custom overlay
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(function () {
      var b = document.getElementById('mbar');
      if (b) b.style.width = s.pct + '%';
    }, 80);
  };

  // Close modal
  window.closeModal = function () {
    var modal = document.getElementById('skillModal');
    if (modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  };

  // ESC key close
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') window.closeModal && window.closeModal();
  });

  /* ── 8. CONTACT FORM ──────────────────────────────── */
  var form = document.getElementById('cform');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = document.getElementById('cbtn');
      if (!btn) return;
      var orig = btn.innerHTML;
      btn.innerHTML = '&#10003; Message Sent!';
      btn.style.background = '#059669';
      btn.disabled = true;
      setTimeout(function () {
        btn.innerHTML = orig;
        btn.style.background = '';
        btn.disabled = false;
        form.reset();
      }, 3000);
    });
  }

});