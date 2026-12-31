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
  },
  {
    oid: "-75955338",
    clipId: "456240621",
    url: "https://vkvideo.ru/clip-75955338_456240621",
    branch: "chertanovo",
    branchLabel: "Чертаново",
    title: "Живой отзыв • Чертаново"
  },
  {
    oid: "-75955338",
    clipId: "456240634",
    url: "https://vkvideo.ru/video-75955338_456240634",
    branch: "butovo",
    branchLabel: "Южное Бутово",
    title: "Живой отзыв • Южное Бутово",
    fit: "landscape"
  },
  {
    oid: "-75955338",
    clipId: "456240635",
    url: "https://vkvideo.ru/clip-75955338_456240635",
    branch: "butovo",
    branchLabel: "Южное Бутово",
    title: "Отзыв о тренировках • Южное Бутово"
  },
  {
    oid: "-75955338",
    clipId: "456240633",
    url: "https://vkvideo.ru/clip-75955338_456240633",
    branch: "chertanovo",
    branchLabel: "Чертаново",
    title: "Отзыв о тренировках • Чертаново"
  },
  {
    oid: "-75955338",
    clipId: "456240632",
    url: "https://vkvideo.ru/clip-75955338_456240632",
    branch: "chertanovo",
    branchLabel: "Чертаново",
    title: "Впечатления о клубе • Чертаново"
  },
  {
    oid: "-75955338",
    clipId: "456240631",
    url: "https://vkvideo.ru/clip-75955338_456240631",
    branch: "chertanovo",
    branchLabel: "Чертаново",
    title: "Отзыв ученика • Чертаново"
  },
  {
    oid: "-75955338",
    clipId: "456240637",
    url: "https://vkvideo.ru/clip-75955338_456240637",
    branch: "belyaevo",
    branchLabel: "Беляево",
    title: "Живой отзыв • Коньково / Беляево"
  },
  {
    oid: "-75955338",
    clipId: "456240638",
    url: "https://vkvideo.ru/clip-75955338_456240638",
    branch: "belyaevo",
    branchLabel: "Беляево",
    title: "Отзыв о тренировках • Коньково / Беляево"
  },
  {
    oid: "-75955338",
    clipId: "456240639",
    url: "https://vkvideo.ru/clip-75955338_456240639",
    branch: "belyaevo",
    branchLabel: "Беляево",
    title: "Впечатления о клубе • Коньково / Беляево"
  },
  {
    oid: "-75955338",
    clipId: "456240640",
    url: "https://vkvideo.ru/clip-75955338_456240640",
    branch: "belyaevo",
    branchLabel: "Беляево",
    title: "Отзыв ученика • Коньково / Беляево"
  },
  {
    oid: "-75955338",
    clipId: "456240641",
    url: "https://vkvideo.ru/clip-75955338_456240641",
    branch: "belyaevo",
    branchLabel: "Беляево",
    title: "Живой отзыв • Коньково / Беляево"
  },
  {
    oid: "-75955338",
    clipId: "456240642",
    url: "https://vkvideo.ru/clip-75955338_456240642",
    branch: "butovo",
    branchLabel: "Южное Бутово",
    title: "Живой отзыв • Южное Бутово"
  }
];

(function () {
  var BRANCHES = [
    { id: "belyaevo", label: "Беляево / Коньково" },
    { id: "chertanovo", label: "Чертаново / Зюзино" },
    { id: "butovo", label: "Южное Бутово" },
    { id: "cheremushki", label: "Вавилова" }
  ];

  var reviews = window.SHTURM_VIDEO_REVIEWS || [];

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function frameHtml(item) {
    var src =
      "https://vkvideo.ru/video_ext.php?oid=" +
      String(item.oid || "") +
      "&id=" +
      String(item.clipId || "") +
      "&hd=2";
    var frameClass = "video-reviews__frame video-review-player";
    if (item.fit === "landscape") {
      frameClass += " video-reviews__frame--landscape";
    }
    return (
      '<div class="' + frameClass + '">' +
        '<iframe src="' + escapeHtml(src) + '" title="' + escapeHtml(item.title) + '" allow="autoplay; encrypted-media; fullscreen; picture-in-picture; screen-wake-lock;" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>' +
        '<span class="video-reviews__play" aria-hidden="true"></span>' +
      "</div>"
    );
  }

  function cardHtml(item) {
    return (
      '<article class="video-reviews__card video-review-card">' +
        frameHtml(item) +
        '<p class="video-reviews__caption">' + escapeHtml(item.title) + "</p>" +
      "</article>"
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

    var filters = section.querySelector("[data-video-filters]");
    var track = section.querySelector("[data-video-track]");
    var activeFilter = "all";

    function renderCards() {
      var list = activeFilter === "all"
        ? items
        : items.filter(function (item) {
            return item.branch === activeFilter;
          });
      if (!list.length) {
        var emptyLabel = "этом зале";
        BRANCHES.forEach(function (branch) {
          if (branch.id === activeFilter) {
            emptyLabel = branch.label;
          }
        });
        track.innerHTML = '<p class="video-reviews__empty">Видеоотзывы по залу «' + escapeHtml(emptyLabel) + '» скоро появятся.</p>';
      } else {
        track.innerHTML = list.map(cardHtml).join("");
      }
      if (window.ShturmSwipeCarousel) {
        window.ShturmSwipeCarousel.refresh(section);
      }
    }

    if (filters && mode === "all") {
      var buttons = [
        '<button type="button" class="video-reviews__filter is-active" data-video-filter="all" aria-pressed="true">Все</button>'
      ];
      BRANCHES.forEach(function (branch) {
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
