(function () {
  var HALLS = {
    "belyaevo-adult": {
      office: "0",
      label: "Беляево, взрослый",
      address: "ул. Миклухо-Маклая, д. 18, корп. 3",
      booking: "Беляево — Взрослый зал (ул. Миклухо-Маклая, 18к3)",
      lat: 55.6445621,
      lon: 37.5201592,
      fromName: "метро «Беляево»",
      fromLat: 55.6438158,
      fromLon: 37.5268262
    },
    "belyaevo-kids": {
      office: "0",
      label: "Беляево, детский",
      address: "ул. Профсоюзная, д. 112",
      booking: "Беляево — детский зал (ул. Профсоюзная)",
      lat: 55.6394679,
      lon: 37.5216581,
      fromName: "метро «Беляево»",
      fromLat: 55.6438158,
      fromLon: 37.5268262
    },
    cheremushki: {
      office: "2",
      label: "Черёмушки",
      address: "ул. Вавилова, д. 81, корп. 1",
      booking: "Черёмушки (ул. Вавилова, 81к1)",
      lat: 55.679397,
      lon: 37.546263,
      fromName: "метро «Профсоюзная»",
      fromLat: 55.6795249,
      fromLon: 37.5641484
    },
    butovo: {
      office: "3",
      label: "Южное Бутово",
      address: "ул. Скобелевская, д. 22",
      booking: "Южное Бутово (ул. Скобелевская, 22)",
      lat: 55.5456437,
      lon: 37.5544184,
      fromName: "метро «Улица Скобелевская»",
      fromLat: 55.5475712,
      fromLon: 37.5537456
    },
    chertanovo: {
      office: "4",
      label: "Чертаново",
      address: "ул. Азовская, д. 32",
      booking: "Чертаново (ул. Азовская, 32)",
      lat: 55.6433799,
      lon: 37.5938108,
      fromName: "метро «Чертановская»",
      fromLat: 55.6439445,
      fromLon: 37.6044081
    }
  };

  var MODES = {
    auto: "На машине",
    mt: "Общественным транспортом",
    pd: "Пешком"
  };

  function mapSrc(fromLat, fromLon, hall, mode) {
    var rtext = fromLat + "," + fromLon + "~" + hall.lat + "," + hall.lon;
    var ll = ((fromLon + hall.lon) / 2) + "," + ((fromLat + hall.lat) / 2);
    return "https://yandex.ru/map-widget/v1/?ll=" + ll + "&z=15&l=map&mode=routes&rtext=" + rtext + "&rtt=" + mode;
  }

  document.querySelectorAll("[data-route-widget]").forEach(function (widget) {
    var requested = (widget.getAttribute("data-halls") || widget.getAttribute("data-hall") || "belyaevo-adult").split(/\s+/);
    var order = requested.filter(function (id) { return HALLS[id]; });
    if (!order.length) return;

    var hallsBox = widget.querySelector(".route-widget__halls");
    var timeLine = widget.querySelector("[data-route-time]");
    var frame = widget.querySelector("[data-route-frame]");
    var state = {
      id: HALLS[widget.getAttribute("data-hall")] ? widget.getAttribute("data-hall") : order[0],
      mode: "pd",
      from: "metro",
      geo: null,
      note: ""
    };

    if (hallsBox && order.length > 1) {
      order.forEach(function (id) {
        var button = document.createElement("button");
        button.type = "button";
        button.className = "route-widget__hall";
        button.setAttribute("data-route-hall", id);
        button.textContent = HALLS[id].label;
        button.addEventListener("click", function () {
          state.id = id;
          state.note = "";
          var officeBtn = document.querySelector('.gyms__tab[data-office="' + HALLS[id].office + '"]');
          if (officeBtn && !officeBtn.classList.contains("is-active")) {
            officeBtn.click();
          }
          render();
        });
        hallsBox.appendChild(button);
      });
    }

    widget.querySelectorAll("[data-route-mode]").forEach(function (button) {
      button.addEventListener("click", function () {
        state.mode = button.getAttribute("data-route-mode");
        state.note = "";
        render();
      });
    });

    widget.querySelectorAll("[data-route-from]").forEach(function (button) {
      button.addEventListener("click", function () {
        var kind = button.getAttribute("data-route-from");
        if (kind === "geo") {
          askGeo();
          return;
        }
        state.from = "metro";
        state.note = "";
        render();
      });
    });

    function askGeo() {
      if (!navigator.geolocation) {
        state.from = "metro";
        state.note = "Браузер не передал местоположение.";
        render();
        return;
      }
      state.note = "Определяем местоположение…";
      render();
      navigator.geolocation.getCurrentPosition(function (pos) {
        state.geo = { lat: pos.coords.latitude, lon: pos.coords.longitude };
        state.from = "geo";
        state.note = "";
        render();
      }, function () {
        state.from = "metro";
        state.note = "Местоположение недоступно. Показан маршрут от метро.";
        render();
      }, { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 });
    }

    function render() {
      var hall = HALLS[state.id];
      if (!hall) return;
      var fromLat = hall.fromLat;
      var fromLon = hall.fromLon;
      var fromText = "от " + hall.fromName;
      if (state.from === "geo" && state.geo) {
        fromLat = state.geo.lat;
        fromLon = state.geo.lon;
        fromText = "от вашего местоположения";
      }
      var modeName = MODES[state.mode] || MODES.pd;
      if (timeLine) {
        timeLine.textContent = (state.note ? state.note + " " : "") + modeName + " " + fromText + " до " + hall.address + ". Время в минутах — на маршруте.";
      }
      widget.querySelectorAll("[data-route-hall]").forEach(function (button) {
        var on = button.getAttribute("data-route-hall") === state.id;
        button.classList.toggle("is-active", on);
        button.setAttribute("aria-pressed", on ? "true" : "false");
      });
      widget.querySelectorAll("[data-route-mode]").forEach(function (button) {
        var on = button.getAttribute("data-route-mode") === state.mode;
        button.classList.toggle("is-active", on);
        button.setAttribute("aria-pressed", on ? "true" : "false");
      });
      widget.querySelectorAll("[data-route-from]").forEach(function (button) {
        var on = button.getAttribute("data-route-from") === state.from;
        button.classList.toggle("is-active", on);
        button.setAttribute("aria-pressed", on ? "true" : "false");
      });
      var route = widget.closest(".gyms__route");
      var book = route && (route.querySelector(".gyms__branch.is-active [data-open-booking]") || (route.querySelectorAll(".gyms__branch").length === 1 ? route.querySelector(".gyms__branch [data-open-booking]") : null));
      if (book && hall.booking) book.setAttribute("data-hall", hall.booking);
      if (frame) {
        var src = mapSrc(fromLat, fromLon, hall, state.mode);
        frame.title = "Маршрут до зала: " + hall.label + ", " + modeName.toLowerCase();
        if (frame.getAttribute("src") !== src) frame.setAttribute("src", src);
      }
    }

    document.querySelectorAll("[data-office], [data-schedule]").forEach(function (button) {
      button.addEventListener("click", function () {
        var office = button.getAttribute("data-office") || button.getAttribute("data-schedule");
        var current = HALLS[state.id];
        if (current && current.office === office) {
          render();
          return;
        }
        var next = order.filter(function (id) { return HALLS[id].office === office; })[0];
        if (!next) return;
        state.id = next;
        state.note = "";
        render();
      });
    });

    render();
  });
})();
