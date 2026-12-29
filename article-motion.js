/* 記事ページ共通の動き（article-motion.css とセットで使う） */
(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var io = 'IntersectionObserver' in window;

  /* マーカー・タイムライン・数字の変化：画面に入ったら .is-on を付ける（1回だけ） */
  var targets = document.querySelectorAll('.mk, .tl, .kpi');
  if (reduce || !io) {
    targets.forEach(function(el){ el.classList.add('is-on'); });
  } else {
    var ob = new IntersectionObserver(function(es){
      es.forEach(function(e){
        if (e.isIntersecting) { e.target.classList.add('is-on'); ob.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -30% 0px', threshold: 0 });
    targets.forEach(function(el){ ob.observe(el); });
  }

  /* 目次：今読んでいる見出しを強調 */
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  if (!links.length || !io) return;
  var secs = links.map(function(a){ return document.getElementById(a.getAttribute('href').slice(1)); });
  function pick(){
    var line = window.innerHeight * 0.35, cur = -1;
    secs.forEach(function(s, i){ if (s && s.getBoundingClientRect().top <= line) cur = i; });
    links.forEach(function(a, i){
      var on = i === cur;
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  var ticking = false;
  window.addEventListener('scroll', function(){
    if (ticking) return; ticking = true;
    requestAnimationFrame(function(){ ticking = false; pick(); });
  }, { passive: true });
  window.addEventListener('resize', pick);
  pick();
})();
