/*
  Видеоотзывы «ШТУРМ»
  -------------------
  Один массив на все страницы. Поле branch связывает ролик с филиалом:
  'belyaevo' | 'chertanovo' | 'butovo' | 'cheremushki'

  Как добавить ролик Чертаново, Южного Бутово или Черёмушек:
  скопируйте объект в SHTURM_VIDEO_REVIEWS и заполните поля.
  Вкладка филиала на главной появится сама, когда у зала будет хотя бы один ролик.
  Подпись title — нейтральная, без фамилий и персональных данных.

  Пример для Чертаново:
  {
    oid: "-XXXXXXXX",
    clipId: "000000000",
    url: "https://vkvideo.ru/clip-XXXXXXXX_000000000",
    branch: "chertanovo",
    branchLabel: "Чертаново",
    title: "Живой отзыв • Чертаново"
  }

  Южное Бутово: branch "butovo", branchLabel "Южное Бутово"
  Черёмушки: branch "cheremushki", branchLabel "Черёмушки"
*/
window.SHTURM_VIDEO_REVIEWS = [
  {
    oid: "-75955338",
    clipId: "456240615",
    url: "https://vkvideo.ru/clip-75955338_456240615",
    branch: "belyaevo",
    branchLabel: "Беляево",
    title: "Живой отзыв • Беляево"
  },
  {
    oid: "-75955338",
    clipId: "456240616",
    url: "https://vkvideo.ru/clip-75955338_456240616",
    branch: "belyaevo",
    branchLabel: "Беляево",
    title: "Отзыв о тренировках • Беляево"
  },
  {
    oid: "-75955338",
    clipId: "456240617",
    url: "https://vkvideo.ru/clip-75955338_456240617",
    branch: "belyaevo",
    branchLabel: "Беляево",
    title: "Впечатления о клубе • Беляево"
  },
  {
    oid: "-75955338",
    clipId: "456240618",
    url: "https://vkvideo.ru/clip-75955338_456240618",
    branch: "belyaevo",
    branchLabel: "Беляево",
    title: "Отзыв ученика • Беляево"
  }
];

(function () {
  var BRANCHES = [
    { id: "belyaevo", label: "Беляево" },
    { id: "chertanovo", label: "Чертаново" },
    { id: "butovo", label: "Южное Бутово" },
    { id: "cheremushki", label: "Черёмушки" }
  ];

  var POSTERS = {
    belyaevo: [
      "images/halls/belyaevo-adult-zal-1.webp",
      "images/halls/belyaevo-adult-zal-3.webp",
      "images/halls/belyaevo-adult-zal-5.webp",
      "images/halls/belyaevo-adult-zal-8.webp"
    ],
    chertanovo: [
      "images/halls/chertanovo-zal-1.webp",
      "images/halls/chertanovo-zal-3.webp",
      "images/halls/chertanovo-zal-5.webp",
      "images/halls/chertanovo-zal-7.webp"
    ],
    butovo: [
      "images/halls/butovo-zal-1.webp",
      "images/halls/butovo-zal-3.webp",
      "images/halls/butovo-zal-5.webp",
      "images/halls/butovo-zal-7.webp"
    ],
    cheremushki: [
      "images/halls/cheremushki-zal-1.webp",
      "images/halls/cheremushki-zal-2.webp",
      "images/halls/cheremushki-zal-3.webp",
      "images/halls/cheremushki-zal-4.webp"
    ]
  };

  var reviews = window.SHTURM_VIDEO_REVIEWS || [];
  var posterCursor = {};

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function posterFor(branch) {
    var list = POSTERS[branch] || POSTERS.belyaevo;
    var index = posterCursor[branch] || 0;
    posterCursor[branch] = index + 1;
    return list[index % list.length];
  }

  function coverHtml(item) {
    var title = escapeHtml(item.title);
    return (
      '<button type="button" class="video-reviews__cover" data-video-play aria-label="Смотреть видео: ' + title + '">' +
        '<img src="' + escapeHtml(item.poster) + '" alt="' + title + '" width="360" height="640" loading="lazy" decoding="async">' +
        '<span class="video-reviews__shade" aria-hidden="true"></span>' +
        '<span class="video-reviews__play" aria-hidden="true"></span>' +
        '<span class="video-reviews__caption">' + title + "</span>" +
      "</button>"
    );
  }

  function playerHtml(item) {
    var oid = String(item.oid || "");
    var clipId = String(item.clipId || "");
    var src =
      "https://vkvideo.ru/video_ext.php?oid=" +
      oid +
      "&id=" +
      clipId +
      "&hd=2&autoplay=1";
    return (
      '<iframe src="' + escapeHtml(src) + '" title="' + escapeHtml(item.title) + '" allow="autoplay; encrypted-media; fullscreen; picture-in-picture; screen-wake-lock;" allowfullscreen loading="lazy"></iframe>'
    );
  }

  function mountSection(section) {
    var mode = section.getAttribute("data-video-reviews") || "all";
    var items = reviews.filter(function (item) {
      return mode === "all" || item.branch === mode;
    });
    if (!items.length) {
      section.hidden = true;
      return;
    }

    items.forEach(function (item) {
      item.poster = posterFor(item.branch);
    });

    var filters = section.querySelector("[data-video-filters]");
    var track = section.querySelector("[data-video-track]");
    var activeCard = null;
    var activeFilter = mode === "all" ? "all" : mode;

    function visibleItems() {
      if (activeFilter === "all") return items;
      return items.filter(function (item) {
        return item.branch === activeFilter;
      });
    }

    function stopCard(card) {
      if (!card) return;
      var stage = card.querySelector(".video-reviews__stage");
      var index = Number(card.getAttribute("data-review-index"));
      stage.innerHTML = coverHtml(items[index]);
      card.classList.remove("is-playing");
      if (activeCard === card) activeCard = null;
    }

    function playCard(card) {
      if (activeCard && activeCard !== card) stopCard(activeCard);
      var stage = card.querySelector(".video-reviews__stage");
      var index = Number(card.getAttribute("data-review-index"));
      stage.innerHTML = playerHtml(items[index]);
      card.classList.add("is-playing");
      activeCard = card;
    }

    function renderCards() {
      stopCard(activeCard);
      var list = visibleItems();
      track.innerHTML = list
        .map(function (item) {
          var index = items.indexOf(item);
          return (
            '<article class="video-reviews__card" data-review-index="' + index + '">' +
              '<div class="video-reviews__stage">' + coverHtml(item) + "</div>" +
              '<a class="video-reviews__vk" href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">Смотреть в VK</a>' +
            "</article>"
          );
        })
        .join("");
    }

    if (filters && mode === "all") {
      var present = {};
      items.forEach(function (item) {
        present[item.branch] = true;
      });
      var buttons = [
        '<button type="button" class="video-reviews__filter is-active" data-video-filter="all" aria-pressed="true">Все</button>'
      ];
      BRANCHES.forEach(function (branch) {
        if (!present[branch.id]) return;
        buttons.push(
          '<button type="button" class="video-reviews__filter" data-video-filter="' +
            branch.id +
            '" aria-pressed="false">' +
            escapeHtml(branch.label) +
            "</button>"
        );
      });
      filters.innerHTML = buttons.join("");
      filters.hidden = buttons.length < 2;
      filters.addEventListener("click", function (event) {
        var button = event.target.closest("[data-video-filter]");
        if (!button) return;
        activeFilter = button.getAttribute("data-video-filter");
        filters.querySelectorAll("[data-video-filter]").forEach(function (node) {
          var on = node === button;
          node.classList.toggle("is-active", on);
          node.setAttribute("aria-pressed", on ? "true" : "false");
        });
        renderCards();
      });
    }

    track.addEventListener("click", function (event) {
      var play = event.target.closest("[data-video-play]");
      if (!play || !track.contains(play)) return;
      var card = play.closest(".video-reviews__card");
      if (card) playCard(card);
    });

    renderCards();
  }

  function init() {
    document.querySelectorAll("[data-video-reviews]").forEach(mountSection);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
