/*
  Видео из жизни клуба «ШТУРМ»
  ---------------------------
  Обложки подтягиваются через официальный embed VK Видео
  (video_ext.php) — тот же механизм, что у блока видеоотзывов.
*/
window.SHTURM_CLUB_VIDEOS = [
  {
    oid: "-75955338",
    id: "456240420",
    url: "https://vkvideo.ru/video-75955338_456240420",
    title: "Смотреть в VK Видео"
  },
  {
    oid: "-75955338",
    id: "456240362",
    url: "https://vkvideo.ru/video-75955338_456240362",
    title: "Смотреть в VK Видео"
  },
  {
    oid: "-75955338",
    id: "456240469",
    url: "https://vkvideo.ru/video-75955338_456240469",
    title: "Смотреть в VK Видео"
  },
  {
    oid: "-75955338",
    id: "456240384",
    url: "https://vkvideo.ru/video-75955338_456240384",
    title: "Смотреть в VK Видео"
  },
  {
    oid: "-75955338",
    id: "456240554",
    url: "https://vkvideo.ru/video-75955338_456240554",
    title: "Смотреть в VK Видео"
  },
  {
    oid: "-75955338",
    id: "456240553",
    url: "https://vkvideo.ru/video-75955338_456240553",
    title: "Смотреть в VK Видео"
  }
];

(function () {
  var videos = window.SHTURM_CLUB_VIDEOS || [];

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function cardHtml(item) {
    var src =
      "https://vkvideo.ru/video_ext.php?oid=" +
      String(item.oid || "") +
      "&id=" +
      String(item.id || "") +
      "&hd=2";
    return (
      '<article class="club-videos__card">' +
        '<div class="club-videos__frame">' +
          '<iframe src="' +
          escapeHtml(src) +
          '" title="' +
          escapeHtml(item.title) +
          '" allow="autoplay; encrypted-media; fullscreen; picture-in-picture; screen-wake-lock;" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>' +
        "</div>" +
        '<a class="club-videos__link" href="' +
        escapeHtml(item.url) +
        '" target="_blank" rel="noopener noreferrer">' +
          '<span class="club-videos__label">' +
          escapeHtml(item.title) +
          "</span>" +
          '<span class="club-videos__hint">Официальное сообщество «ШТУРМ»</span>' +
        "</a>" +
      "</article>"
    );
  }

  function mountSection(section) {
    var grid = section.querySelector("[data-club-videos-grid]");
    if (!grid || !videos.length) {
      if (!videos.length) section.hidden = true;
      return;
    }
    grid.innerHTML = videos.map(cardHtml).join("");
  }

  function init() {
    document.querySelectorAll("[data-club-videos]").forEach(mountSection);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
