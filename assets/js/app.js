/* ИП Мирский — фасады и кровли */
(function () {
  'use strict';

  /* ---------- меню ---------- */
  var burger = document.querySelector('.bg');
  var mnav = document.querySelector('.mnav');
  var mask = document.querySelector('.mnav__mask');
  var mx = document.querySelector('.mnav__x');
  function closeMenu() {
    if (!mnav) return;
    mnav.classList.remove('open');
    if (mask) mask.classList.remove('on');
    document.body.style.overflow = '';
  }
  if (burger && mnav) {
    burger.addEventListener('click', function () {
      mnav.classList.add('open');
      if (mask) mask.classList.add('on');
      document.body.style.overflow = 'hidden';
    });
  }
  if (mx) mx.addEventListener('click', closeMenu);
  if (mask) mask.addEventListener('click', closeMenu);
  Array.prototype.forEach.call(document.querySelectorAll('.mnav a'), function (a) {
    a.addEventListener('click', closeMenu);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  /* ---------- reveal ---------- */
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    Array.prototype.forEach.call(rv, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(rv, function (el) { el.classList.add('in'); });
  }

  /* ---------- лёгкий параллакс фото в герое ---------- */
  var heroImg = document.querySelector('[data-parallax]');
  if (heroImg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var y = window.pageYOffset;
        if (y < 900) heroImg.style.transform = 'scale(1.06) translateY(' + (y * 0.05) + 'px)';
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- конструктор фасада и кровли ---------- */
  var FACADE = {
    siding: { t: 'Сайдинг', d: 'Виниловый сайдинг: ровные ряды, скрытый крепёж, не выгорает и не требует покраски. Монтируем на деревянный или металлический каркас.' },
    metal: { t: 'Металлосайдинг', d: 'Стальной сайдинг с полимерным покрытием. Держит ветер и косой дождь, подходит для домов выше двух этажей и коммерческих фасадов.' },
    brus: { t: 'Имитация бруса', d: 'Профилированная доска под брус. Тёплый вид дерева без бревна, ставим с вентзазором и обрабатываем торцы.' },
    vagonka: { t: 'Вагонка', d: 'Штиль или евровагонка: аккуратный шов, ровная геометрия. Хороша для фронтонов, свесов и небольших фасадов.' },
    blok: { t: 'Блок-хаус', d: 'Доска с округлым профилем под бревно. Даёт объём и тень на фасаде, часто с тёмным кровельным акцентом.' },
    planken: { t: 'Планкен', d: 'Прямой или скошенный планкен с открытым зазором. Фасад дышит, выглядит графично, крепим на скрытый крепёж.' },
    keramo: { t: 'Керамогранит', d: 'Крупноформатные плиты в вентфасаде. Не боится мороза и солнца, держит цвет десятилетиями.' },
    fibro: { t: 'Фиброцементные панели', d: 'Панели с окрашенной поверхностью под бетон, графит или дерево. Спокойный современный фасад без швов «в глаза».' },
    kasset: { t: 'Металлокасеты', d: 'Открытые и закрытые кассеты: строгая сетка, жёсткость и быстрый монтаж. Часто выбирают для коммерции.' },
    proflist: { t: 'Профлист', d: 'Практичное решение для хозблоков, гаражей, заборов и подшивки. Экономично и без потери аккуратности.' },
    wood: { t: 'Дерево и другие материалы', d: 'Монтируем на каркас из дерева и металла почти всё: от планкена и термодерева до панелей, которые вы уже купили.' }
  };
  var ROOF = {
    metal: { t: 'Металлочерепица', d: 'Классика для скатных кровель: лёгкая, с большим выбором профилей и цветов, монтируется с уплотнителями и доборными.' },
    modul: { t: 'Модульная металлочерепица', d: 'Модули с готовыми узлами: аккуратные примыкания и меньше подрезки. Хорошо смотрится на сложных крышах.' },
    klik: { t: 'Кликфальц', d: 'Фальцевая кровля с замком: минимум крепежа на виду, чистая плоскость ската и долгий срок службы.' },
    soft: { t: 'Мягкая (битумная) черепица', d: 'Гибкая черепица для сложных форм и мансард. Тихая под дождём, требует сплошного основания.' },
    shifer: { t: 'Шифер', d: 'Проверенный бюджетный вариант. Монтируем с правильным нахлёстом и крепежом, чтобы не текло по гвоздям.' },
    ondulin: { t: 'Ондулин', d: 'Лёгкие битумные листы для хозпостроек и небольших скатов. Быстро, недорого, без тяжёлой стропилки.' }
  };
  var hs = document.querySelector('.hs');
  if (hs) {
    var wall = document.getElementById('hsWall');
    var roof = document.getElementById('hsRoof');
    var nm = document.getElementById('hsName');
    var ds = document.getElementById('hsDesc');
    var warmBtn = document.getElementById('hsWarm');
    var warm = false;
    var curF = 'siding';
    var curR = 'metal';

    function paint() {
      var f = FACADE[curF], r = ROOF[curR];
      if (wall) wall.className = 'hs__wall tx--' + curF;
      if (roof) roof.className = 'hs__roof tx--' + curR;
      if (nm) nm.textContent = f.t + ' + ' + r.t.toLowerCase();
      if (ds) ds.textContent = f.d + (warm ? ' Утепление фасада включаем в смету отдельной строкой.' : '');
      hs.classList.toggle('is-warm', warm);
    }
    Array.prototype.forEach.call(document.querySelectorAll('[data-m]'), function (b) {
      b.addEventListener('click', function () {
        curF = b.getAttribute('data-m');
        Array.prototype.forEach.call(document.querySelectorAll('[data-m]'), function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        paint();
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-r]'), function (b) {
      b.addEventListener('click', function () {
        curR = b.getAttribute('data-r');
        Array.prototype.forEach.call(document.querySelectorAll('[data-r]'), function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        paint();
      });
    });
    if (warmBtn) {
      warmBtn.addEventListener('click', function () {
        warm = !warm;
        warmBtn.classList.toggle('on', warm);
        warmBtn.setAttribute('aria-pressed', warm ? 'true' : 'false');
        paint();
      });
    }
    paint();
  }

  /* ---------- формы в WhatsApp ---------- */
  var PHONE = '375293810485';
  Array.prototype.forEach.call(document.querySelectorAll('form[data-wa]'), function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var get = function (n) {
        var el = form.querySelector('[name="' + n + '"]');
        return el && el.value ? el.value.trim() : '';
      };
      var lines = ['Заявка с сайта: обшивка фасадов и кровля'];
      if (get('name')) lines.push('Имя: ' + get('name'));
      if (get('tel')) lines.push('Телефон: ' + get('tel'));
      if (get('type')) lines.push('Что нужно: ' + get('type'));
      if (get('obj')) lines.push('Объект: ' + get('obj'));
      if (get('msg')) lines.push('Комментарий: ' + get('msg'));
      var url = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(lines.join('\n'));
      var ok = form.querySelector('.form__ok');
      if (ok) {
        ok.textContent = 'Открываем WhatsApp с готовым сообщением. Если не открылось, позвоните: +375 (29) 381-04-85';
        ok.classList.add('on');
      }
      window.open(url, '_blank', 'noopener');
    });
  });
})();
