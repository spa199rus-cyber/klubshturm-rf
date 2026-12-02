(function () {
  var galleries = document.querySelectorAll(".hall-gallery");
  if (!galleries.length) {
    return;
  }

  var lightbox = document.createElement("div");
  lightbox.className = "hall-lightbox";
  lightbox.hidden = true;
  lightbox.innerHTML =
    '<button type="button" class="hall-lightbox__close" aria-label="Закрыть фото">Закрыть</button>' +
    '<button type="button" class="hall-lightbox__nav hall-lightbox__nav--prev" aria-label="Предыдущее фото">‹</button>' +
    '<figure class="hall-lightbox__figure"><img alt=""><figcaption></figcaption></figure>' +
    '<button type="button" class="hall-lightbox__nav hall-lightbox__nav--next" aria-label="Следующее фото">›</button>';
  document.body.appendChild(lightbox);

  var lightboxImg = lightbox.querySelector("img");
  var lightboxCaption = lightbox.querySelector("figcaption");
  var shots = [];
  var index = 0;
  var touchX = 0;

  function show(next) {
    if (!shots.length) {
      return;
    }
    index = (next + shots.length) % shots.length;
    var shot = shots[index];
    var img = shot.querySelector("img");
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = img.alt;
    lightbox.hidden = false;
    lightbox.classList.add("is-open");
    document.body.classList.add("hall-lightbox-open");
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.hidden = true;
    lightboxImg.removeAttribute("src");
    document.body.classList.remove("hall-lightbox-open");
  }

  galleries.forEach(function (gallery) {
    var toggle = gallery.querySelector(".hall-gallery__toggle");
    var more = gallery.querySelector(".hall-gallery__more");
    if (toggle && more) {
      toggle.addEventListener("click", function () {
        var open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", open ? "false" : "true");
        toggle.querySelector("span").textContent = open
          ? "Показать все фото зала"
          : "Скрыть остальные фото";
        more.hidden = open;
      });
    }

    gallery.querySelectorAll(".hall-shot").forEach(function (shot) {
      shot.addEventListener("click", function () {
        shots = Array.prototype.slice.call(gallery.querySelectorAll(".hall-shot"));
        show(shots.indexOf(shot));
      });
    });
  });

  lightbox.querySelector(".hall-lightbox__close").addEventListener("click", closeLightbox);
  lightbox.querySelector(".hall-lightbox__nav--prev").addEventListener("click", function () {
    show(index - 1);
  });
  lightbox.querySelector(".hall-lightbox__nav--next").addEventListener("click", function () {
    show(index + 1);
  });
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });
  document.addEventListener("keydown", function (event) {
    if (lightbox.hidden) {
      return;
    }
    if (event.key === "Escape") {
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      show(index - 1);
    } else if (event.key === "ArrowRight") {
      show(index + 1);
    }
  });
  lightbox.addEventListener("touchstart", function (event) {
    touchX = event.changedTouches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener("touchend", function (event) {
    var delta = event.changedTouches[0].clientX - touchX;
    if (Math.abs(delta) < 40) {
      return;
    }
    show(delta < 0 ? index + 1 : index - 1);
  }, { passive: true });
})();
