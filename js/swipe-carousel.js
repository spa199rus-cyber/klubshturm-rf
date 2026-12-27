(function () {
  var PAGE_SIZE = 4;

  function isMobile() {
    return window.matchMedia("(max-width: 768px)").matches;
  }

  function trackOf(root) {
    return root.querySelector("[data-swipe-track]") || root;
  }

  function cardNodes(track) {
    return Array.prototype.filter.call(track.children, function (node) {
      return node.nodeType === 1 && !node.classList.contains("swipe-carousel__page");
    });
  }

  function unwrap(track) {
    Array.prototype.slice.call(track.querySelectorAll(":scope > .swipe-carousel__page")).forEach(function (page) {
      while (page.firstChild) {
        track.insertBefore(page.firstChild, page);
      }
      page.remove();
    });
    track.classList.remove("is-compact-grid");
  }

  function ensureChrome(root) {
    var hint = root.querySelector(".swipe-carousel__hint");
    var dots = root.querySelector(".swipe-carousel__dots");
    var track = trackOf(root);
    if (!hint) {
      hint = document.createElement("p");
      hint.className = "swipe-carousel__hint";
      hint.textContent = "Листайте →";
      root.insertBefore(hint, track);
    }
    if (!dots) {
      dots = document.createElement("div");
      dots.className = "swipe-carousel__dots";
      dots.setAttribute("aria-hidden", "true");
      if (track.nextSibling) {
        root.insertBefore(dots, track.nextSibling);
      } else {
        root.appendChild(dots);
      }
    }
    return { hint: hint, dots: dots, track: track };
  }

  function pageCount(track) {
    var pages = track.querySelectorAll(":scope > .swipe-carousel__page");
    if (pages.length) {
      return pages.length;
    }
    return cardNodes(track).length > PAGE_SIZE ? Math.ceil(cardNodes(track).length / PAGE_SIZE) : 1;
  }

  function renderDots(root, count) {
    var dots = root.querySelector(".swipe-carousel__dots");
    if (!dots) {
      return;
    }
    dots.innerHTML = "";
    for (var i = 0; i < count; i += 1) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "swipe-carousel__dot" + (i === 0 ? " is-active" : "");
      dot.setAttribute("data-swipe-dot", String(i));
      dots.appendChild(dot);
    }
  }

  function activeIndex(track) {
    var pages = track.querySelectorAll(":scope > .swipe-carousel__page");
    if (!pages.length) {
      return 0;
    }
    var left = track.scrollLeft;
    var best = 0;
    var bestDist = Infinity;
    Array.prototype.forEach.call(pages, function (page, index) {
      var dist = Math.abs(page.offsetLeft - left);
      if (dist < bestDist) {
        bestDist = dist;
        best = index;
      }
    });
    return best;
  }

  function syncDots(root) {
    var track = trackOf(root);
    var index = activeIndex(track);
    root.querySelectorAll(".swipe-carousel__dot").forEach(function (dot, i) {
      dot.classList.toggle("is-active", i === index);
    });
  }

  function layout(root) {
    var chrome = ensureChrome(root);
    var track = chrome.track;
    unwrap(track);
    var cards = cardNodes(track);
    var mobile = isMobile();
    var scrollable = mobile && cards.length > PAGE_SIZE;

    root.classList.toggle("is-scrollable", scrollable);

    if (!mobile) {
      renderDots(root, 1);
      return;
    }

    if (!scrollable) {
      track.classList.add("is-compact-grid");
      renderDots(root, 1);
      return;
    }

    for (var i = 0; i < cards.length; i += PAGE_SIZE) {
      var page = document.createElement("div");
      page.className = "swipe-carousel__page";
      cards.slice(i, i + PAGE_SIZE).forEach(function (card) {
        page.appendChild(card);
      });
      track.appendChild(page);
    }

    renderDots(root, pageCount(track));
    syncDots(root);
  }

  function bind(root) {
    if (root.getAttribute("data-swipe-bound") === "1") {
      return;
    }
    root.setAttribute("data-swipe-bound", "1");
    var track = trackOf(root);
    track.addEventListener("scroll", function () {
      syncDots(root);
    }, { passive: true });
    root.addEventListener("click", function (event) {
      var dot = event.target.closest("[data-swipe-dot]");
      if (!dot) {
        return;
      }
      var pages = track.querySelectorAll(":scope > .swipe-carousel__page");
      var page = pages[Number(dot.getAttribute("data-swipe-dot"))];
      if (page) {
        track.scrollTo({ left: page.offsetLeft, behavior: "smooth" });
      }
    });
  }

  function refresh(scope) {
    var roots = (scope || document).querySelectorAll("[data-swipe-carousel]");
    Array.prototype.forEach.call(roots, function (root) {
      bind(root);
      layout(root);
    });
  }

  function init() {
    refresh(document);
  }

  window.ShturmSwipeCarousel = {
    refresh: refresh
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      refresh(document);
    }, 120);
  });
})();
