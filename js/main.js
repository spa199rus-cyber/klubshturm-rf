(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");

  if (!toggle || !nav) {
    return;
  }

  var links = nav.querySelectorAll('a[href^="#"]');

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function setCurrent(id) {
    links.forEach(function (link) {
      var active = link.getAttribute("href") === "#" + id;
      link.classList.toggle("is-active", active);
      if (active) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function applyFilter(filter) {
    var block = document.getElementById("directions");
    if (!block || !filter) {
      return;
    }
    block.setAttribute("data-filter", filter);
    block.querySelectorAll("[data-filter-tab]").forEach(function (tab) {
      var on = tab.getAttribute("data-filter-tab") === filter;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  links.forEach(function (link) {
    link.addEventListener("click", function () {
      var id = link.getAttribute("href").slice(1);
      if (id) {
        setCurrent(id);
      }
      setOpen(false);
    });
  });

  document.querySelectorAll(".hero__actions [data-filter]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      var block = document.getElementById("directions");
      applyFilter(link.getAttribute("data-filter"));
      setCurrent("directions");
      if (block) {
        event.preventDefault();
        block.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  document.querySelectorAll("#directions [data-filter-tab]").forEach(function (tab) {
    tab.addEventListener("click", function () {
      applyFilter(tab.getAttribute("data-filter-tab"));
    });
  });

  var gearStrike = [
    "На первую тренировку (новичкам): удобная спортивная футболка, шорты, бутылка воды и чистые кроссовки (для ММА — босиком на ковре). На первых занятиях осваиваются базовая стойка, техника движений и координация — покупать защиту заранее не нужно, а перчатки на пробу мы выдадим в зале.",
    "Для регулярных тренировок и работы в парах: собственный базовый комплект — бинты, перчатки, капа, тренировочный шлем для надёжной защиты головы во время парных отработок, а для кикбоксинга, муай-тай и ММА дополнительно щитки на голень и накладки.",
    "Если вы уже с опытом: вы и сами прекрасно знаете свой рабочий комплект — просто берите привычную экипировку, уровень групп позволяет сразу включиться в полноценную тренировочную работу."
  ];
  var gearGrapple = [
    "На первую тренировку (новичкам): футболка без молний и пуговиц, спортивные шорты (или штаны) и вода. На старте изучаются базовые перемещения, страховка при падениях и техника — специальная форма не требуется.",
    "Для регулярных занятий: облегающий рашгард и шорты для формата без куртки, борцовки, а для самбо и грепплинга / джиу-джитсу в куртке — самбовка или ги с поясом.",
    "Если вы уже с опытом: берите свой привычный рабочий комплект — группы делятся по уровню подготовки, поэтому скучно не будет с первого занятия."
  ];

  var disciplines = {
    "Бокс": {
      about: "Классическая ударная техника руками, чувство дистанции, скорость реакции и работа на ногах. Развивает выносливость, координацию и внутреннее спокойствие.",
      training: "Разминка, «школа бокса» (передвижения и постановка ударов перед зеркалом), отработка комбинаций в парах по заданию и на боксёрских мешках, заминка. Новички начинают с базовой стойки и простых связок без жёстких спаррингов.",
      gear: gearStrike
    },
    "Кикбоксинг": {
      about: "Динамичное сочетание ударной техники рук из бокса и мощных ударов ногами. Отлично развивает гибкость, скорость, координацию и взрывную силу.",
      training: "Разминка с акцентом на растяжку, постановка ударов руками и ногами, работа на лапах, мешках и в парах по принципу «от простого к сложному», заминка.",
      gear: gearStrike
    },
    "ММА": {
      about: "Универсальная система, объединяющая ударную технику в стойке, клинч, броски и борьбу в партере. Учит уверенно действовать на любой дистанции.",
      training: "Разминка и основы безопасной акробатики, изучение ударных комбинаций, переводов в борьбу и контроля в партере без травм и лишней жёсткости, заминка.",
      gear: gearStrike
    },
    "Самбо": {
      about: "Отечественное единоборство, построенное на бросковой технике, удержаниях и болевых приёмах. Развивает силу, баланс, ловкость и умение безопасно группироваться при падении.",
      training: "Разминка, обучение страховке (безопасному падению), отработка захватов, бросков и борьбы в партере от простого к сложному, заминка.",
      gear: gearGrapple
    },
    "Детское каратэ": {
      about: "Развитие координации, осанки, гибкости, дисциплины и умения постоять за себя без агрессии. Воспитывает уважение к тренеру, товарищам и уверенность в себе.",
      training: "Игровая и общефизическая разминка, изучение базовых стоек, блоков и ударов руками и ногами без жёсткого контакта, упражнения на растяжку и заминка.",
      gear: [
        "На первую тренировку (новичкам): удобная футболка и спортивные штаны, босиком на татами. На старте изучаются базовые стойки, блоки и удары без жёсткого контакта — специальная форма не требуется.",
        "Для регулярных занятий: белое кимоно (доги) и пояс.",
        "Если вы уже с опытом: берите привычное кимоно — группы делятся по уровню подготовки, поэтому скучно не будет с первого занятия."
      ]
    },
    "Тайский бокс": {
      about: "«Бой восьми конечностей» — удары кулаками, локтями, коленями и голенями, а также работа в клинче. Мощно прокачивает выносливость, координацию и характер.",
      training: "Активная разминка, отработка техники ударов и клинча на падах, мешках и в контролируемых парах от простого к сложному, укрепление корпуса и заминка.",
      gear: gearStrike
    },
    "Силовая выносливость": {
      about: "Функциональный тренинг, адаптированный под единоборства. Развивает взрывную силу, «дыхалку», мышечный корсет и рельеф без работы с запредельными весами.",
      training: "Суставная разминка, круговые и интервальные комплексы с собственным весом, гирями, медболами, канатами и снарядами, заминка и растяжка.",
      gear: [
        "На первую тренировку (новичкам): удобная спортивная одежда — футболка, шорты или тайтсы, чистые кроссовки с хорошей фиксацией стопы и вода. Специальная защита не нужна.",
        "Для регулярных тренировок: тот же комплект, отдельная экипировка не требуется.",
        "Если вы уже с опытом: берите привычную форму для функциональных тренировок — уровень групп позволяет сразу включиться в работу."
      ]
    },
    "Бокс женский": {
      about: "Классическая техника бокса в комфортной женской группе. Помогает быстро привести тело в тонус, укрепить мышцы рук, спины и пресса, улучшить осанку и снять стресс.",
      training: "Разминка, постановка правильного удара и работы ног, отработка серий на лапах с тренером и на мешках, упражнения на кор и заминка. Без синяков и жёстких спаррингов.",
      gear: gearStrike
    },
    "Кикбоксинг женский": {
      about: "Энергичные тренировки с ударами руками и ногами в женском коллективе. Отлично прорабатывает мышцы ног, ягодиц, пресса и спины, развивает растяжку и координацию.",
      training: "Интенсивная разминка и растяжка, освоение ударов руками и ногами от простого к сложному, работа на лапах и мешках, заминка.",
      gear: gearStrike
    },
    "Грепплинг / Джиу-джитсу": {
      about: "Родственные виды борьбы без ударов: грепплинг чаще идёт без куртки, джиу-джитсу — в ги. Победа строится на позиции, рычагах и контроле, а не на силе.",
      training: "Разминка, перемещения на ковре, захваты, переводы в партер и болевые от простого к сложному. На тренировке разбирают и Gi, и No-Gi.",
      gear: gearGrapple
    },
    "Боевое самбо": {
      about: "Прикладной раздел самбо, объединяющий бросковую борьбу в куртках с ударной техникой руками и ногами. Универсальная и дисциплинирующая система.",
      training: "Разминка, отработка ударных комбинаций и перехода в клинч, броски и контроль соперника в партере, заминка. Вся работа с новичками строится безопасно и поэтапно.",
      gear: [
        "На первую тренировку (новичкам): футболка без молний и пуговиц, спортивные шорты (или штаны) и вода. На старте изучаются базовые перемещения и техника — специальная форма не требуется.",
        "Для регулярных тренировок и работы в парах: самбовка, шорты, борцовки, перчатки, защита голени, капа и тренировочный шлем для надёжной защиты головы.",
        "Если вы уже с опытом: берите привычный рабочий комплект — группы делятся по уровню подготовки, поэтому скучно не будет с первого занятия."
      ]
    },
    "Самооборона": {
      about: "Практические навыки защиты в реальных бытовых и уличных ситуациях. Учит оценивать обстановку, сохранять хладнокровие, освобождаться от захватов и давать быстрый отпор.",
      training: "Разминка, разбор типовых ситуаций (захваты за одежду, руки, нарушение дистанции), отработка простых и надёжных защитных действий, работа по снарядам, заминка.",
      gear: [
        "На первую тренировку (новичкам): футболка, штаны или шорты, чистые кроссовки (или босиком на татами) и вода. Покупать защиту заранее не нужно.",
        "Для регулярных занятий и работы в парах: лёгкие перчатки с открытыми пальцами и капа.",
        "Если вы уже с опытом: берите привычный рабочий комплект — группы делятся по уровню подготовки, поэтому скучно не будет с первого занятия."
      ]
    },
    "Крав-мага": {
      about: "Современная прикладная система самозащиты, построенная на естественных рефлексах человека. Не требует акробатической подготовки и подходит для любого возраста и комплекции.",
      training: "Разминка, моделирование стрессовых ситуаций, отработка быстрых контратак, защиты от захватов и действий на ближней дистанции, заминка.",
      gear: [
        "На первую тренировку (новичкам): футболка, спортивные штаны или шорты, чистые кроссовки и вода. Покупать защиту заранее не нужно.",
        "Для регулярных занятий и работы в парах: перчатки с открытыми пальцами (ММА), защита паха и капа.",
        "Если вы уже с опытом: берите привычный рабочий комплект — группы делятся по уровню подготовки, поэтому скучно не будет с первого занятия."
      ]
    }
  };

  var disciplineTitle = document.getElementById("discipline-modal-title");
  var disciplineAbout = document.getElementById("discipline-modal-about");
  var disciplineTraining = document.getElementById("discipline-modal-training");
  var disciplineGear = document.getElementById("discipline-modal-gear");
  var disciplineEnroll = document.getElementById("discipline-modal-enroll");
  var disciplineModal = document.getElementById("modal-discipline");

  function disciplineName(el) {
    var heading = el.querySelector("h3");
    if (heading) {
      return heading.textContent.trim();
    }
    return el.textContent.trim();
  }

  function openDiscipline(name) {
    var data = disciplines[name];
    if (!data || !disciplineTitle || typeof openShturmModal !== "function") {
      return;
    }
    disciplineTitle.textContent = name;
    disciplineAbout.textContent = data.about;
    disciplineTraining.textContent = data.training;
    disciplineGear.replaceChildren();
    data.gear.forEach(function (line) {
      var item = document.createElement("li");
      item.textContent = line;
      disciplineGear.appendChild(item);
    });
    openShturmModal("modal-discipline");
    var closeBtn = disciplineModal && disciplineModal.querySelector(".shturm-modal-close");
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  document.querySelectorAll(".dir-card, .directions__chip").forEach(function (el) {
    if (el.closest("a[href]") || el.querySelector("a[href]")) {
      return;
    }
    el.addEventListener("click", function () {
      openDiscipline(disciplineName(el));
    });
    el.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openDiscipline(disciplineName(el));
      }
    });
  });

  var HALL_ADULT = "Беляево — взрослый зал (ул. Миклухо-Маклая)";
  var HALL_KIDS = "Беляево — детский зал (ул. Профсоюзная)";
  var HALL_CHERT = "Чертаново (ул. Азовская)";
  var HALL_BUTOVO = "Южное Бутово";
  var HALL_CHEREM = "Черёмушки (ул. Вавилова)";
  var AUDIENCE_ADULT = "Взрослый";
  var AUDIENCE_PAIR = "Взрослый (пара / с другом)";
  var AUDIENCE_CHILD = "Ребёнок";
  var DISCIPLINE_ALIASES = {
    "бокс": "Бокс (в том числе женский)",
    "женский бокс": "Бокс (в том числе женский)",
    "бокс (в том числе женский)": "Бокс (в том числе женский)",
    "кикбоксинг": "Кикбоксинг (в том числе женский)",
    "женский кикбоксинг": "Кикбоксинг (в том числе женский)",
    "кикбоксинг (в том числе женский)": "Кикбоксинг (в том числе женский)",
    "самбо": "Самбо",
    "боевое самбо": "Боевое самбо",
    "мма": "ММА",
    "тайский бокс": "Тайский бокс",
    "грепплинг / джиу-джитсу": "Грепплинг / Джиу-джитсу",
    "грэпплинг / джиу-джитсу": "Грепплинг / Джиу-джитсу",
    "детское каратэ": "Карате (детское)",
    "каратэ (детское)": "Карате (детское)",
    "карате (детское)": "Карате (детское)",
    "силовая выносливость": "Силовая выносливость / Кроссфит",
    "силовая выносливость / кроссфит": "Силовая выносливость / Кроссфит",
    "самооборона": "Самооборона",
    "крав-мага": "Крав-мага",
    "нужна консультация (помочь выбрать)": "Нужна консультация (помочь выбрать)"
  };

  function canonicalHall(raw) {
    var value = String(raw || "").toLowerCase();
    if (!value) return "";
    if (value.indexOf("профсоюз") !== -1 || value.indexOf("детск") !== -1) return HALL_KIDS;
    if (value.indexOf("беляево") !== -1 || value.indexOf("миклухо") !== -1) return HALL_ADULT;
    if (value.indexOf("чертан") !== -1 || value.indexOf("азов") !== -1) return HALL_CHERT;
    if (value.indexOf("бутово") !== -1 || value.indexOf("скобелев") !== -1) return HALL_BUTOVO;
    if (value.indexOf("черём") !== -1 || value.indexOf("черемуш") !== -1 || value.indexOf("вавилов") !== -1) return HALL_CHEREM;
    return "";
  }

  function canonicalDiscipline(raw) {
    var value = String(raw || "").trim().toLowerCase();
    return DISCIPLINE_ALIASES[value] || "";
  }

  function pageBookingDefaults() {
    var path = (location.pathname || "").toLowerCase();
    var file = path.split("/").pop() || "index.html";
    var hall = "";
    if (file.indexOf("belyaevo") !== -1) hall = HALL_ADULT;
    else if (file.indexOf("chertanovo") !== -1) hall = HALL_CHERT;
    else if (file.indexOf("butovo") !== -1) hall = HALL_BUTOVO;
    else if (file.indexOf("cheremushki") !== -1) hall = HALL_CHEREM;
    var disciplines = {
      "boks.html": "Бокс (в том числе женский)",
      "kickboxing.html": "Кикбоксинг (в том числе женский)",
      "sambo.html": "Самбо",
      "boevoe-sambo.html": "Боевое самбо",
      "mma.html": "ММА",
      "taiskiy-boks.html": "Тайский бокс",
      "grappling-bjj.html": "Грепплинг / Джиу-джитсу",
      "karate.html": "Карате (детское)",
      "crossfit.html": "Силовая выносливость / Кроссфит",
      "samooborona.html": "Самооборона",
      "krav-maga.html": "Крав-мага"
    };
    return {
      hall: hall,
      discipline: disciplines[file] || "",
      audience: file === "karate.html" ? "child" : ""
    };
  }

  function hallFromQuiz(quiz) {
    if (!quiz || !quiz.area) return "";
    if (quiz.area === "belyaevo") {
      return quiz.who === "child" || quiz.goal === "kids" ? HALL_KIDS : HALL_ADULT;
    }
    if (quiz.area === "cheremushki") return HALL_CHEREM;
    if (quiz.area === "butovo") return HALL_BUTOVO;
    if (quiz.area === "chertanovo") return HALL_CHERT;
    return "";
  }

  function bookingPresetFrom(opener) {
    var preset = {
      hall: opener.getAttribute("data-hall") || "",
      discipline: opener.getAttribute("data-discipline") || "",
      audience: opener.getAttribute("data-audience") || "",
      pair: false
    };
    if (opener.id === "discipline-modal-enroll" && disciplineTitle) {
      preset.discipline = disciplineTitle.textContent.trim();
    }
    if (opener.classList.contains("fit__enroll") && window.shturmQuizState) {
      var quiz = window.shturmQuizState;
      if (quiz.who === "child" || quiz.goal === "kids") {
        preset.audience = "child";
        preset.pair = false;
      } else if (quiz.who === "pair") {
        preset.audience = "adult";
        preset.pair = true;
      } else if (quiz.who === "self") {
        preset.audience = "adult";
      }
      preset.hall = hallFromQuiz(quiz);
      preset.discipline = "Нужна консультация (помочь выбрать)";
    }
    return preset;
  }

  function phoneDigits(value) {
    var digits = String(value || "").replace(/\D/g, "");
    if (digits.charAt(0) === "8") digits = "7" + digits.slice(1);
    if (digits && digits.charAt(0) !== "7") digits = "7" + digits;
    return digits.slice(0, 11);
  }

  function phoneMask(digits) {
    if (!digits) return "";
    var rest = digits.slice(1);
    var out = "+7";
    if (!rest.length) return out;
    out += " (" + rest.slice(0, 3);
    if (rest.length >= 3) out += ")";
    if (rest.length > 3) out += " " + rest.slice(3, 6);
    if (rest.length > 6) out += "-" + rest.slice(6, 8);
    if (rest.length > 8) out += "-" + rest.slice(8, 10);
    return out;
  }

  function validateBookingPhone(input) {
    if (!input) return;
    var digits = phoneDigits(input.value);
    if (digits.length === 11 && digits.charAt(0) === "7") input.setCustomValidity("");
    else input.setCustomValidity("Укажите телефон полностью: +7 (999) 123-45-67");
  }

  function shturmLeadBanner(hall) {
    var file = "lead-default.png";
    var value = String(hall || "").toLowerCase();
    if (value.indexOf("беляево") !== -1) file = "lead-belyaevo.png";
    else if (value.indexOf("бутово") !== -1) file = "lead-butovo.png";
    else if (value.indexOf("чертаново") !== -1 || value.indexOf("азов") !== -1) file = "lead-azovskaya.png";
    else if (value.indexOf("черём") !== -1 || value.indexOf("черемуш") !== -1 || value.indexOf("вавилов") !== -1) file = "lead-vavilova.png";
    else {
      var path = (location.pathname || "").toLowerCase();
      if (path.indexOf("belyaevo") !== -1) file = "lead-belyaevo.png";
      else if (path.indexOf("butovo") !== -1) file = "lead-butovo.png";
      else if (path.indexOf("chertanovo") !== -1) file = "lead-azovskaya.png";
      else if (path.indexOf("cheremushki") !== -1) file = "lead-vavilova.png";
    }
    return "https://xn--90ardftlfc7b.xn--p1ai/images/leads/" + file;
  }

  function shturmLeadSource() {
    var utm = "";
    try {
      utm = new URLSearchParams(window.location.search).get("utm_source") || "";
    } catch (err) {
      utm = "";
    }
    if (utm) return utm;
    if (document.referrer) return document.referrer;
    return "Прямой заход";
  }

  window.applyBookingPrefill = function (preset) {
    preset = preset || {};
    var form = document.getElementById("modalBookingForm");
    if (!form) return;
    form.reset();
    var page = pageBookingDefaults();
    var explicitHall = canonicalHall(preset.hall);
    var discipline = canonicalDiscipline(preset.discipline) || page.discipline;
    var audience = preset.audience || page.audience;
    if (discipline === "Карате (детское)" && !audience) audience = "child";
    var hall = explicitHall || page.hall;
    if ((audience === "child" || discipline === "Карате (детское)") && !explicitHall && !page.hall) {
      hall = HALL_KIDS;
    }
    var hallSelect = form.querySelector('[name="hall"]');
    if (hallSelect && hall) hallSelect.value = hall;
    var disciplineSelect = form.querySelector('[name="discipline"]');
    if (disciplineSelect && discipline) disciplineSelect.value = discipline;
    var adult = form.querySelector('[data-booking-audience="adult"]');
    var adultLabel = form.querySelector("[data-booking-audience-label]");
    var child = form.querySelector('[data-booking-audience="child"]');
    var adultValue = preset.pair ? AUDIENCE_PAIR : AUDIENCE_ADULT;
    if (adult) {
      adult.value = adultValue;
      adult.checked = audience === "adult" || (preset.pair && audience !== "child");
    }
    if (adultLabel) adultLabel.textContent = adultValue;
    if (child) child.checked = audience === "child";
    form.querySelectorAll('[name="format"]').forEach(function (input) {
      input.checked = false;
    });
    var phone = form.querySelector('[name="phone"]');
    if (phone) phone.setCustomValidity("");
    var box = document.getElementById(form.getAttribute("data-success"));
    if (box) {
      box.style.display = "none";
      box.textContent = "";
    }
  };

  window.handleShturmBooking = function (e) {
    var form = e.target;
    var phoneInput = form.querySelector('[name="phone"]');
    validateBookingPhone(phoneInput);
    if (!form.checkValidity()) {
      form.reportValidity();
      e.preventDefault();
      return;
    }
    e.preventDefault();
    var nameInput = form.querySelector('[name="name"]');
    var hallInput = form.querySelector('[name="hall"]');
    var disciplineInput = form.querySelector('[name="discipline"]');
    var audienceInput = form.querySelector('[name="audience"]:checked');
    var formatInput = form.querySelector('[name="format"]:checked');
    var button = form.querySelector('[type="submit"]');
    var box = document.getElementById(form.getAttribute("data-success"));
    if (!button || button.disabled) return;
    if (!button.getAttribute("data-label")) button.setAttribute("data-label", button.innerHTML);
    button.disabled = true;
    button.textContent = "Отправляем...";
    var name = nameInput ? nameInput.value.trim() : "";
    var phone = phoneInput ? phoneInput.value.trim() : "";
    var hall = hallInput ? hallInput.value : "";
    var discipline = disciplineInput ? disciplineInput.value : "";
    var audience = audienceInput ? audienceInput.value : "";
    var format = formatInput ? formatInput.value : "";
    var trafficSource = shturmLeadSource();
    var bannerUrl = shturmLeadBanner(hall);
    var pageName = document.title;
    var message = [
      "Имя: " + name,
      "Телефон: " + phone,
      "Зал: " + hall,
      "Для кого: " + audience,
      "Формат: " + format,
      "Направление: " + discipline,
      "",
      "🌐 Сайт: клубштурм.рф (страница: " + pageName + ")",
      "📊 Источник: " + trafficSource
    ].join("\n");

    function restoreButton() {
      button.disabled = false;
      button.innerHTML = button.getAttribute("data-label");
      if (window.lucide) window.lucide.createIcons();
    }

    function showSuccess() {
      if (box) {
        box.style.display = "block";
        box.textContent = "Заявка принята! Администратор скоро свяжется с вами";
      }
      form.reset();
      var adult = form.querySelector('[data-booking-audience="adult"]');
      var adultLabel = form.querySelector("[data-booking-audience-label]");
      if (adult) adult.value = AUDIENCE_ADULT;
      if (adultLabel) adultLabel.textContent = AUDIENCE_ADULT;
      restoreButton();
      if (typeof window.trackGoal === "function") window.trackGoal("form_submit");
      if (typeof ym === "function") ym(114814443, "reachGoal", "lead_form");
    }

    fetch("https://script.google.com/macros/s/AKfycbxkHyTQLs2PBpwtbnprfuhysb-bvoYjk2rDFlD_6ahPc5-485R5_C-7QH5Mojy4gSgL/exec", {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        hall: hall,
        audience: audience,
        format: format,
        discipline: discipline,
        name: name,
        phone: phone,
        page: pageName,
        trafficSource: trafficSource,
        bannerUrl: bannerUrl,
        source: "клубштурм.рф",
        message: message
      })
    }).then(showSuccess).catch(restoreButton);
  };

  var bookingPhone = document.querySelector("#modalBookingForm [name='phone']");
  if (bookingPhone) {
    bookingPhone.addEventListener("input", function () {
      var digits = phoneDigits(bookingPhone.value);
      bookingPhone.value = digits ? phoneMask(digits) : "";
      validateBookingPhone(bookingPhone);
    });
    bookingPhone.addEventListener("blur", function () {
      validateBookingPhone(bookingPhone);
    });
  }

  function openUnifiedBooking(opener) {
    if (typeof window.applyBookingPrefill === "function") {
      window.applyBookingPrefill(bookingPresetFrom(opener));
    }
    if (opener.id === "discipline-modal-enroll" && typeof closeShturmModal === "function") {
      closeShturmModal("modal-discipline");
    }
    if (typeof openShturmModal === "function") openShturmModal("modal-booking");
  }

  if (disciplineEnroll) {
    disciplineEnroll.addEventListener("click", function () {
      openUnifiedBooking(disciplineEnroll);
    });
  }

  document.addEventListener("click", function (event) {
    var opener = event.target.closest("[data-open-booking]");
    if (!opener || typeof openShturmModal !== "function") return;
    event.preventDefault();
    openUnifiedBooking(opener);
  });

  document.addEventListener("click", function (event) {
    if (!nav.classList.contains("is-open")) {
      return;
    }
    if (event.target.closest(".nav") || event.target.closest(".nav-toggle")) {
      return;
    }
    setOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      setOpen(false);
      if (typeof closeShturmModal === "function") {
        if (disciplineModal && disciplineModal.classList.contains("is-open")) {
          closeShturmModal("modal-discipline");
        }
        var bookingModal = document.getElementById("modal-booking");
        if (bookingModal && bookingModal.classList.contains("is-open")) {
          closeShturmModal("modal-booking");
        }
      }
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 980) {
      setOpen(false);
    }
  });

  if ("IntersectionObserver" in window) {
    var sections = [];
    links.forEach(function (link) {
      var section = document.getElementById(link.getAttribute("href").slice(1));
      if (section) {
        sections.push(section);
      }
    });

    if (sections.length) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setCurrent(entry.target.id);
          }
        });
      }, { rootMargin: "-45% 0px -45% 0px", threshold: 0.01 });

      sections.forEach(function (section) {
        observer.observe(section);
      });
    }
  }

  if (window.location.hash.length > 1) {
    setCurrent(window.location.hash.slice(1));
  }

  var logo = document.querySelector(".brand__mark-link");
  if (logo) {
    var syncLogo = function () {
      var scrolled = window.scrollY > 80;
      logo.classList.toggle("is-compact", scrolled);
      document.body.classList.toggle("is-scrolled", scrolled);
    };
    syncLogo();
    window.addEventListener("scroll", syncLogo, { passive: true });
    logo.addEventListener("click", function (event) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  var scheduleFrame = document.getElementById("listok-schedule-frame");
  var officeTabs = document.querySelectorAll("[data-office]");

  function listokDocument(officeId) {
    return '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;padding:0;background:#fff;"><div id="listokWidgetContainer"></div><script src="https://intgre478e6a57f39a1452ed42e6ac62947c9.listokcrm.ru/wapi/script?officeId=' + officeId + '&onlyOffice=1"></script></body></html>';
  }

  function showOffice(officeId) {
    officeTabs.forEach(function (tab) {
      var on = tab.getAttribute("data-office") === String(officeId);
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-pressed", on ? "true" : "false");
    });
    document.querySelectorAll("[data-office-panel]").forEach(function (panel) {
      var on = panel.getAttribute("data-office-panel") === String(officeId);
      panel.classList.toggle("is-active", on);
      panel.hidden = !on;
    });
    if (scheduleFrame) {
      scheduleFrame.srcdoc = listokDocument(officeId);
    }
  }

  if (officeTabs.length) {
    officeTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        showOffice(tab.getAttribute("data-office"));
      });
    });
    showOffice("0");
  }

  var bookingForm = document.getElementById("formwrap3b2b6242676b1b03dce1d2d26c946b60");

  function retargetClubLinks(root) {
    if (!root) {
      return;
    }
    root.querySelectorAll('a[href*="fightclub.su"]').forEach(function (link) {
      if (link.getAttribute("data-local-privacy") === "1") {
        return;
      }
      link.setAttribute("data-local-privacy", "1");
      link.removeAttribute("target");
      link.setAttribute("href", "#privacy");
      link.addEventListener("click", function (event) {
        event.preventDefault();
        if (typeof window.openShturmModal === "function") {
          window.openShturmModal("modal-privacy");
        }
      });
    });
  }

  if (bookingForm) {
    retargetClubLinks(bookingForm);
    if (window.MutationObserver) {
      new MutationObserver(function () {
        retargetClubLinks(bookingForm);
      }).observe(bookingForm, { childList: true, subtree: true, attributes: true, attributeFilter: ["href"] });
    }
  }

  document.querySelectorAll("[data-schedule]").forEach(function (button) {
    button.addEventListener("click", function () {
      showOffice(button.getAttribute("data-schedule"));
      var scheduleBlock = document.querySelector(".gyms__route");
      if (scheduleBlock) {
        scheduleBlock.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  var coachImg = document.querySelector(".fit__coach-img");
  if (coachImg) {
    var cutoutCoach = function () {
      if (coachImg.getAttribute("data-cut-done") === "1") {
        return;
      }
      coachImg.setAttribute("data-cut-done", "1");
      var canvas = document.createElement("canvas");
      canvas.hidden = true;
      canvas.setAttribute("aria-hidden", "true");
      document.body.appendChild(canvas);
      var maxW = 900;
      var scale = Math.min(1, maxW / coachImg.naturalWidth);
      var w = Math.max(1, Math.round(coachImg.naturalWidth * scale));
      var h = Math.max(1, Math.round(coachImg.naturalHeight * scale));
      canvas.width = w;
      canvas.height = h;
      var ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(coachImg, 0, 0, w, h);
      var imageData = ctx.getImageData(0, 0, w, h);
      var pixels = imageData.data;
      var seen = new Uint8Array(w * h);
      var queue = new Int32Array(w * h);
      var head = 0;
      var tail = 0;
      var isBackdrop = function (index) {
        var r = pixels[index];
        var g = pixels[index + 1];
        var b = pixels[index + 2];
        return r < 36 && g < 42 && b < 50 && b >= r + 3;
      };
      var push = function (x, y) {
        var point = y * w + x;
        if (seen[point]) {
          return;
        }
        if (!isBackdrop(point * 4)) {
          return;
        }
        seen[point] = 1;
        queue[tail] = point;
        tail += 1;
      };
      var x;
      var y;
      for (x = 0; x < w; x += 1) {
        push(x, 0);
      }
      for (y = 0; y < h; y += 1) {
        push(0, y);
        push(w - 1, y);
      }
      while (head < tail) {
        var point = queue[head];
        head += 1;
        x = point % w;
        y = (point - x) / w;
        if (x > 0) {
          push(x - 1, y);
        }
        if (x + 1 < w) {
          push(x + 1, y);
        }
        if (y > 0) {
          push(x, y - 1);
        }
        if (y + 1 < h) {
          push(x, y + 1);
        }
      }
      var radius = 2;
      for (y = 0; y < h; y += 1) {
        for (x = 0; x < w; x += 1) {
          var point = y * w + x;
          var index = point * 4;
          if (seen[point]) {
            pixels[index + 3] = 0;
            continue;
          }
          var hits = 0;
          var samples = 0;
          var dy;
          var dx;
          for (dy = -radius; dy <= radius; dy += 1) {
            var yy = y + dy;
            if (yy < 0 || yy >= h) {
              continue;
            }
            for (dx = -radius; dx <= radius; dx += 1) {
              var xx = x + dx;
              if (xx < 0 || xx >= w) {
                continue;
              }
              samples += 1;
              if (seen[yy * w + xx]) {
                hits += 1;
              }
            }
          }
          if (hits) {
            pixels[index + 3] = Math.round((1 - hits / samples) * 255);
          }
        }
      }
      ctx.putImageData(imageData, 0, 0);
      coachImg.src = canvas.toDataURL("image/png");
      coachImg.classList.add("is-ready");
      canvas.remove();
    };
    if (coachImg.complete && coachImg.naturalWidth) {
      cutoutCoach();
    } else {
      coachImg.addEventListener("load", cutoutCoach);
    }
  }

  var fitRoot = document.querySelector(".fit");
  if (fitRoot) {
    var quizState = { who: "", goal: "", area: "" };
    window.shturmQuizState = quizState;
    var quizStep = 1;
    var fitResult = fitRoot.querySelector(".fit__result");
    var fitBack = fitRoot.querySelector(".fit__back");
    var fitProgress = fitRoot.querySelector("[data-fit-progress]");
    var fitAreas = {
      belyaevo: {
        adult: "Москва, ул. Миклухо-Маклая, д. 18, корп. 3 (взрослый зал, м. Беляево).",
        child: "Москва, ул. Профсоюзная, д. 112 (детский зал, м. Беляево / Коньково)."
      },
      cheremushki: "Москва, ул. Вавилова, д. 81, корп. 1 (м. Профсоюзная).",
      butovo: "Москва, ул. Скобелевская, д. 22 (м. Улица Скобелевская).",
      chertanovo: "Москва, ул. Азовская, д. 32 (м. Севастопольская / Каховская)."
    };

    function renderQuiz() {
      fitRoot.querySelectorAll("[data-step]").forEach(function (step) {
        var on = quizStep !== "result" && Number(step.getAttribute("data-step")) === quizStep;
        step.hidden = !on;
        step.classList.toggle("is-active", on);
      });
      fitResult.hidden = quizStep !== "result";
      fitBack.hidden = quizStep === 1;
      if (fitProgress) {
        fitProgress.hidden = quizStep === "result";
        if (quizStep !== "result") {
          fitProgress.textContent = "Шаг " + quizStep + " из 3";
        }
      }
      fitRoot.querySelectorAll(".fit__option").forEach(function (option) {
        var key = option.getAttribute("data-quiz");
        option.classList.toggle("is-active", quizState[key] === option.getAttribute("data-value"));
      });
      if (quizStep === "result") {
        var childTrack = quizState.who === "child" || quizState.goal === "kids";
        var disciplines = "Самбо или Грепплинг / Джиу-джитсу.";
        if (childTrack) {
          disciplines = "Детское каратэ, Самбо или Бокс (детские группы).";
        } else if (quizState.goal === "strike") {
          disciplines = "Бокс, Крав-мага, Кикбоксинг или ММА.";
        } else if (quizState.goal === "weight") {
          disciplines = "Бокс, Кикбоксинг (в т.ч. женские группы) или Силовая выносливость.";
        }
        var place = fitAreas[quizState.area];
        var address = "";
        if (quizState.area === "belyaevo") {
          address = quizState.who === "child" ? place.child : place.adult;
        } else if (typeof place === "string") {
          address = place;
        }
        fitRoot.querySelector('[data-fit="disciplines"]').textContent = disciplines;
        fitRoot.querySelector('[data-fit="address"]').textContent = address;
      }
    }

    fitRoot.querySelectorAll(".fit__option").forEach(function (option) {
      option.addEventListener("click", function () {
        quizState[option.getAttribute("data-quiz")] = option.getAttribute("data-value");
        if (quizStep === 1) {
          quizStep = 2;
        } else if (quizStep === 2) {
          quizStep = 3;
        } else {
          quizStep = "result";
        }
        renderQuiz();
      });
    });

    fitBack.addEventListener("click", function () {
      if (quizStep === "result") {
        quizState.who = "";
        quizState.goal = "";
        quizState.area = "";
        quizStep = 1;
      } else if (quizStep === 3) {
        quizStep = 2;
      } else if (quizStep === 2) {
        quizStep = 1;
      }
      renderQuiz();
    });

    renderQuiz();
  }

  document.querySelectorAll(".trainers__more").forEach(function (button) {
    button.addEventListener("click", function () {
      var panel = document.getElementById(button.getAttribute("aria-controls"));
      var open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", open ? "false" : "true");
      button.textContent = open ? "Подробнее о тренере" : "Свернуть";
      if (panel) {
        panel.classList.toggle("is-open", !open);
      }
    });
  });

  var faqMore = document.querySelector(".faq__more-btn");
  var faqRest = document.getElementById("faq-rest");
  if (faqMore && faqRest) {
    faqMore.addEventListener("click", function () {
      var open = faqMore.getAttribute("aria-expanded") === "true";
      faqMore.setAttribute("aria-expanded", open ? "false" : "true");
      faqMore.textContent = open ? "Показать ещё вопросы" : "Свернуть вопросы";
      faqRest.classList.toggle("is-open", !open);
    });
  }
})();

(function () {
  var cards = document.querySelectorAll(".ymaps-review");
  if (!cards.length) {
    return;
  }

  function measureShort(card) {
    var wrap = card.querySelector(".ymaps-review__text-wrap");
    var text = card.querySelector(".ymaps-review__text");
    if (!wrap || !text) {
      return;
    }
    var wasExpanded = card.classList.contains("is-expanded");
    card.classList.remove("is-expanded", "is-short");
    var overflows = text.scrollHeight > wrap.clientHeight + 1;
    card.classList.toggle("is-short", !overflows);
    if (wasExpanded) {
      card.classList.add("is-expanded");
    }
  }

  function setExpanded(card, open) {
    var toggle = card.querySelector(".ymaps-review__toggle");
    card.classList.toggle("is-expanded", open);
    if (toggle) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "Свернуть" : "Читать полностью";
    }
  }

  cards.forEach(function (card) {
    var toggle = card.querySelector(".ymaps-review__toggle");
    var wrap = card.querySelector(".ymaps-review__text-wrap");
    measureShort(card);

    if (toggle) {
      toggle.addEventListener("click", function () {
        setExpanded(card, !card.classList.contains("is-expanded"));
      });
    }

    if (wrap) {
      wrap.addEventListener("click", function () {
        if (!card.classList.contains("is-expanded")) {
          setExpanded(card, true);
        }
      });
    }
  });

  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      cards.forEach(measureShort);
    }, 150);
  });
})();

(function initFirstPath() {
  var root = document.getElementById("first-path");
  if (!root) {
    return;
  }

  var selects = root.querySelectorAll("[data-first-path-select]");
  if (!selects.length) {
    return;
  }

  var hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

  function activate(btn) {
    selects.forEach(function (item) {
      var step = item.closest("[data-first-path-step]");
      var on = item === btn;
      item.setAttribute("aria-pressed", on ? "true" : "false");
      if (step) {
        step.classList.toggle("is-active", on);
      }
    });
  }

  selects.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activate(btn);
    });
    btn.addEventListener("mouseenter", function () {
      if (hoverQuery.matches) {
        activate(btn);
      }
    });
    btn.addEventListener("focus", function () {
      activate(btn);
    });
  });
})();

(function hideExpiredHolidayBanners() {
  var banners = document.querySelectorAll("[data-holiday-banner]");
  if (!banners.length) {
    return;
  }

  var now = Date.now();
  banners.forEach(function (banner) {
    var expiresAt = Date.parse(banner.getAttribute("data-expires") || "");
    if (!Number.isFinite(expiresAt) || now < expiresAt) {
      return;
    }
    banner.hidden = true;
    banner.classList.add("is-expired");
    banner.setAttribute("aria-hidden", "true");
  });
})();

(function scheduleHolidayOverlay() {
  var overlays = document.querySelectorAll("[data-schedule-holiday]");
  if (!overlays.length) {
    return;
  }

  function hideOverlay(overlay) {
    overlay.hidden = true;
    overlay.classList.add("is-expired");
    overlay.setAttribute("aria-hidden", "true");
    if (overlay.parentNode) {
      overlay.parentNode.removeChild(overlay);
    }
  }

  overlays.forEach(function (overlay) {
    var startsAt = Date.parse(overlay.getAttribute("data-starts") || "");
    var expiresAt = Date.parse(overlay.getAttribute("data-expires") || "");
    var now = Date.now();
    var beforeStart = Number.isFinite(startsAt) && now < startsAt;
    var afterEnd = Number.isFinite(expiresAt) && now >= expiresAt;

    if (beforeStart || afterEnd || !Number.isFinite(expiresAt)) {
      hideOverlay(overlay);
      return;
    }

    window.setTimeout(function () {
      hideOverlay(overlay);
    }, Math.max(0, expiresAt - Date.now()));
  });
})();

(function initPeekCarousels() {
  var tracks = document.querySelectorAll(".about__grid, .first-visit__grid, .first-path__steps");
  if (!tracks.length) {
    return;
  }

  function cardsOf(track) {
    return Array.prototype.filter.call(track.children, function (node) {
      return node.nodeType === 1;
    });
  }

  function activeIndex(track) {
    var cards = cardsOf(track);
    var left = track.scrollLeft;
    var best = 0;
    var bestDist = Infinity;
    cards.forEach(function (card, index) {
      var dist = Math.abs(card.offsetLeft - left);
      if (dist < bestDist) {
        bestDist = dist;
        best = index;
      }
    });
    return best;
  }

  tracks.forEach(function (track) {
    if (track.getAttribute("data-peek-bound") === "1") {
      return;
    }
    track.setAttribute("data-peek-bound", "1");

    var wrap = document.createElement("div");
    wrap.className = "peek-carousel is-ready";
    track.parentNode.insertBefore(wrap, track);
    wrap.appendChild(track);

    var hint = document.createElement("p");
    hint.className = "peek-carousel__hint";
    hint.textContent = "Листайте вправо →";
    wrap.insertBefore(hint, track);

    var dots = document.createElement("div");
    dots.className = "peek-carousel__dots";
    dots.setAttribute("aria-hidden", "true");
    wrap.appendChild(dots);

    function renderDots() {
      var cards = cardsOf(track);
      dots.innerHTML = "";
      cards.forEach(function (_, index) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.className = "peek-carousel__dot" + (index === 0 ? " is-active" : "");
        dot.setAttribute("data-peek-dot", String(index));
        dots.appendChild(dot);
      });
    }

    function syncDots() {
      var index = activeIndex(track);
      dots.querySelectorAll(".peek-carousel__dot").forEach(function (dot, i) {
        dot.classList.toggle("is-active", i === index);
      });
    }

    renderDots();
    syncDots();

    track.addEventListener("scroll", syncDots, { passive: true });
    wrap.addEventListener("click", function (event) {
      var dot = event.target.closest("[data-peek-dot]");
      if (!dot) {
        return;
      }
      var card = cardsOf(track)[Number(dot.getAttribute("data-peek-dot"))];
      if (card) {
        track.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
      }
    });
  });
})();
