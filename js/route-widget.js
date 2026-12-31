(function () {
  var HALLS = {
    "belyaevo-adult": {
      office: "0",
      label: "Беляево / Коньково",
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
      label: "Беляево / Коньково · детский",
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
      label: "Вавилова",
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
      label: "Чертаново / Зюзино",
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

(function () {
  function onReady(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  function haversine(a, b) {
    var earth = 6371000;
    var dLat = (b[0] - a[0]) * Math.PI / 180;
    var dLon = (b[1] - a[1]) * Math.PI / 180;
    var lat1 = a[0] * Math.PI / 180;
    var lat2 = b[0] * Math.PI / 180;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2)
      + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * earth * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  function zoomFor(meters) {
    if (meters < 500) return 16;
    if (meters < 900) return 15;
    if (meters < 1800) return 14;
    if (meters < 3500) return 13;
    if (meters < 7000) return 12;
    return 11;
  }

  function formatStats(seconds, meters) {
    var mins = Math.max(1, Math.round(seconds / 60));
    var time = mins + " мин";
    if (mins >= 60) {
      var hours = Math.floor(mins / 60);
      var rest = mins % 60;
      time = rest ? hours + " ч " + rest + " мин" : hours + " ч";
    }
    var dist = meters < 1000
      ? Math.round(meters) + " м"
      : (meters >= 10000
        ? String(Math.round(meters / 1000))
        : String(Math.round(meters / 100) / 10).replace(".", ",")) + " км";
    return "≈ " + time + " · " + dist;
  }

  function mapSrc(origin, dest, mode) {
    var midLon = (origin.lon + dest.lon) / 2;
    var midLat = (origin.lat + dest.lat) / 2;
    var meters = haversine([origin.lat, origin.lon], [dest.lat, dest.lon]);
    return "https://yandex.ru/map-widget/v1/?ll=" + midLon.toFixed(6) + "%2C" + midLat.toFixed(6)
      + "&z=" + zoomFor(meters)
      + "&l=map&mode=routes&rtext="
      + origin.lat + "%2C" + origin.lon + "~" + dest.lat + "%2C" + dest.lon
      + "&rtt=" + mode;
  }

  function openHref(place, origin, dest, mode) {
    var joiner = place.indexOf("?") === -1 ? "?" : "&";
    return place + joiner + "mode=routes&z=14&rtext="
      + origin.lat + "%2C" + origin.lon + "~" + dest.lat + "%2C" + dest.lon
      + "&rtt=" + mode;
  }

  function withTimeout(promise, ms) {
    return new Promise(function (resolve, reject) {
      var timer = setTimeout(function () { reject(new Error("timeout")); }, ms);
      promise.then(function (value) {
        clearTimeout(timer);
        resolve(value);
      }, function (error) {
        clearTimeout(timer);
        reject(error);
      });
    });
  }

  function loadValhalla(profile, origin, dest) {
    var payload = {
      locations: [
        { lat: origin.lat, lon: origin.lon },
        { lat: dest.lat, lon: dest.lon }
      ],
      costing: profile,
      directions_options: { units: "kilometers" }
    };
    var url = "https://valhalla1.openstreetmap.de/route?json=" + encodeURIComponent(JSON.stringify(payload));
    return fetch(url).then(function (response) {
      if (!response.ok) throw new Error("route");
      return response.json();
    }).then(function (data) {
      var summary = data && data.trip && data.trip.summary;
      if (!summary || !isFinite(summary.time) || !isFinite(summary.length)) throw new Error("empty");
      return { seconds: summary.time, meters: summary.length * 1000 };
    });
  }

  function loadTransit(origin, dest) {
    var url = "https://api.transitous.org/api/v1/plan?fromPlace="
      + origin.lat + "," + origin.lon
      + "&toPlace=" + dest.lat + "," + dest.lon
      + "&numItineraries=1";
    return fetch(url).then(function (response) {
      if (!response.ok) throw new Error("transit");
      return response.json();
    }).then(function (data) {
      var trip = data && data.itineraries && data.itineraries[0];
      if (!trip || !isFinite(trip.duration)) throw new Error("empty");
      var meters = 0;
      var legs = trip.legs || [];
      for (var i = 0; i < legs.length; i++) meters += Number(legs[i].distance) || 0;
      if (!meters) throw new Error("empty");
      return { seconds: trip.duration, meters: meters };
    });
  }

  function initWay(root) {
    var stats = root.querySelector("[data-way-stats]");
    var fromEl = root.querySelector("[data-way-from]");
    var frame = root.querySelector("[data-way-frame]");
    var openLink = root.querySelector("[data-way-open]");
    var geoBtn = root.querySelector("[data-way-geo]");
    var buttons = root.querySelectorAll("[data-way-mode]");
    var dest = {
      lat: parseFloat(root.getAttribute("data-lat")),
      lon: parseFloat(root.getAttribute("data-lon"))
    };
    var preset = {
      lat: parseFloat(root.getAttribute("data-from-lat")),
      lon: parseFloat(root.getAttribute("data-from-lon")),
      label: root.getAttribute("data-from-label") || ""
    };
    if (!isFinite(dest.lat) || !isFinite(dest.lon) || !isFinite(preset.lat) || !isFinite(preset.lon) || !frame || !buttons.length) return;

    var origin = { lat: preset.lat, lon: preset.lon };
    var place = root.getAttribute("data-place") || "https://yandex.ru/maps/";
    var mapTitle = root.getAttribute("data-map-title") || "Маршрут до зала";
    var modeNames = { auto: "на машине", mt: "общественным транспортом", pd: "пешком" };
    var mode = "auto";
    var ticket = 0;

    for (var i = 0; i < buttons.length; i++) {
      if (buttons[i].classList.contains("is-active")) mode = buttons[i].getAttribute("data-way-mode") || "auto";
    }

    function setStats(text) {
      if (stats) stats.textContent = text;
    }

    function setFrom(text) {
      if (fromEl) fromEl.textContent = text;
    }

    function paintMap() {
      var src = mapSrc(origin, dest, mode);
      frame.title = mapTitle + ", " + (modeNames[mode] || modeNames.auto);
      if (frame.getAttribute("src") !== src) frame.setAttribute("src", src);
      if (openLink) openLink.href = openHref(place, origin, dest, mode);
    }

    function refresh() {
      var current = ++ticket;
      paintMap();
      setStats("Считаем маршрут…");
      var task = mode === "mt"
        ? loadTransit(origin, dest)
        : loadValhalla(mode === "pd" ? "pedestrian" : "auto", origin, dest);
      withTimeout(task, 12000).then(function (summary) {
        if (current !== ticket) return;
        if (summary.meters < 40) {
          setStats("Вы уже у этого адреса");
          return;
        }
        setStats(formatStats(summary.seconds, summary.meters));
      }).catch(function () {
        if (current !== ticket) return;
        setStats("Время и расстояние — на карте");
      });
    }

    for (var n = 0; n < buttons.length; n++) {
      buttons[n].addEventListener("click", function (event) {
        var button = event.currentTarget;
        mode = button.getAttribute("data-way-mode") || "auto";
        for (var k = 0; k < buttons.length; k++) {
          var on = buttons[k] === button;
          buttons[k].classList.toggle("is-active", on);
          buttons[k].setAttribute("aria-pressed", on ? "true" : "false");
        }
        refresh();
      });
    }

    if (geoBtn) {
      geoBtn.addEventListener("click", function () {
        if (!navigator.geolocation) {
          origin = { lat: preset.lat, lon: preset.lon };
          setFrom("Местоположение недоступно. Маршрут " + preset.label);
          refresh();
          return;
        }
        geoBtn.disabled = true;
        setFrom("Определяем место…");
        navigator.geolocation.getCurrentPosition(function (pos) {
          origin = { lat: pos.coords.latitude, lon: pos.coords.longitude };
          setFrom("от вашего местоположения");
          geoBtn.disabled = false;
          refresh();
        }, function () {
          origin = { lat: preset.lat, lon: preset.lon };
          setFrom("Местоположение недоступно. Маршрут " + preset.label);
          geoBtn.disabled = false;
          refresh();
        }, { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 });
      });
    }

    setFrom(preset.label);
    refresh();
  }

  onReady(function () {
    var nodes = document.querySelectorAll("[data-way]");
    for (var i = 0; i < nodes.length; i++) initWay(nodes[i]);
  });
})();
