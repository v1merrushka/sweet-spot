document.querySelectorAll('.counter').forEach(function (c) {
  var v = c.querySelector('.counter__value');
  c.querySelector('.counter__plus').addEventListener('click', function () {
    v.textContent = +v.textContent + 1;
  });
  c.querySelector('.counter__reset').addEventListener('click', function () {
    v.textContent = 0;
  });
});

var b = document.querySelector('.menu__burger');
var l = document.querySelector('.menu__list');
if (b && l) {
  b.addEventListener('click', function () {
    l.classList.toggle('is-open');
  });
}

/* mobile only: scale 440px layout down on narrow phones */
(function () {
  function fit() {
    var w = window.innerWidth;
    document.body.style.zoom = (w < 440) ? (w / 440) : '';
  }
  fit();
  window.addEventListener('resize', fit);
})();

/* ===== animate.css: плавное появление блоков при прокрутке =====
   Блоки с data-animate скрыты (.reveal-hidden) до появления в окне, затем играют анимацию.
   После animationend классы animate__* снимаются, поэтому итоговый вид блока
   остаётся ровно таким, как задан в style.css. */
(function () {
  var items = document.querySelectorAll('[data-animate]');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!items.length || reduce || !('IntersectionObserver' in window)) return;

  items.forEach(function (el) { el.classList.add('reveal-hidden'); });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      var name = 'animate__' + el.getAttribute('data-animate');
      io.unobserve(el);
      el.classList.add('animate__animated', name);
      el.classList.remove('reveal-hidden');
      el.addEventListener('animationend', function done(e) {
        if (e.target !== el) return;
        el.classList.remove('animate__animated', name);
        el.removeEventListener('animationend', done);
      });
    });
  }, { threshold: 0.15 });

  items.forEach(function (el) { io.observe(el); });
})();

/* ===== Swiper: ряд категорий (.cats) =====
   Все 5 категорий помещаются в плашку, поэтому внешне ничего не меняется (слайдер «заблокирован»).
   Если места не хватит (узкий экран или новые категории), ряд можно листать пальцем.
   Класс cats--static пока ряд заблокирован снимает transform с обёртки (см. _cats.scss). */
if (window.Swiper && document.querySelector('.cats.swiper')) {
  var syncCats = function (s) { s.el.classList.toggle('cats--static', !!s.isLocked); };
  new Swiper('.cats', {
    slidesPerView: 'auto',
    spaceBetween: 0,
    freeMode: true,
    watchOverflow: true,
    on: {
      init: function () { syncCats(this); },
      lock: function () { syncCats(this); },
      unlock: function () { syncCats(this); },
      resize: function () { syncCats(this); }
    }
  });
}
