(function () {
  "use strict";

  var PROJECTS = [
    {
      num: "01",
      title: "História dos Video-Games",
      category: "Projeto Final · Multi-páginas",
      summary: "Site temático com três páginas integradas (Home, História e Jogos Exclusivos), animações CSS, galeria de consoles e formulário de opiniões.",
      description: "Projeto final de desenvolvimento web estruturado em três páginas interligadas sobre a evolução dos consoles e jogos clássicos, dos pioneiros até a nova geração.",
      learnings: [
        "Navegação multi-páginas entre Home (index3.html), História (index.html) e Jogos Exclusivos (index2.html).",
        "Animação de entrada no banner principal via @keyframes e estilização de seções com Flexbox.",
        "Seções expansíveis com <details>/<summary>, galeria visual de 64 imagens restauradas e formulário de contato."
      ],
      filterTags: ["HTML & CSS", "Multi-páginas"],
      chips: ["HTML5", "CSS3", "Multi-páginas", "projetos/historia-dos-videogames/"],
      liveUrl: "projetos/historia-dos-videogames/index3.html",
      repoUrl: "https://github.com/Jose-Net0/sistemas/tree/main/projetos/historia-dos-videogames",
      path: "projetos/historia-dos-videogames/",
      shape: "orbit"
    },
    {
      num: "02",
      title: "Landing Page — Estilo Uber",
      category: "Interface Web · HTML & CSS",
      summary: "Recriação de layout institucional com seções alternadas, Flexbox em múltiplas colunas, tipografia e botões interativos.",
      description: "Página institucional inspirada no visual da Uber, praticando ritmo visual entre blocos cinza e brancos, alinhamento de colunas e hierarquia tipográfica.",
      learnings: [
        "Alternância de seções em largura fixa centralizada com contraste entre fundos claros e escuros.",
        "Organização de cards e colunas lado a lado utilizando Flexbox.",
        "Botões de ação com estados de hover e bordas arredondadas."
      ],
      filterTags: ["HTML & CSS"],
      chips: ["HTML5", "CSS3", "Flexbox", "projetos/landing-page-uber/"],
      liveUrl: "projetos/landing-page-uber/index.html",
      repoUrl: "https://github.com/Jose-Net0/sistemas/tree/main/projetos/landing-page-uber",
      path: "projetos/landing-page-uber/",
      shape: "axis"
    },
    {
      num: "03",
      title: "Login e Cadastro — Estilo iFood",
      category: "HTML, CSS, Bootstrap & JS",
      summary: "Fluxo de autenticação e registro com fundo SVG responsivo, estilização customizada sobre Bootstrap 5 e validação de e-mail ou CPF em JavaScript.",
      description: "Simulação de telas de Login e Cadastro com identidade visual inspirada no iFood, combinando Bootstrap 5, planos de fundo SVG responsivos e validação client-side.",
      learnings: [
        "Validação em JavaScript (assets/js/script.js) com expressões regulares para e-mail e CPF.",
        "Navegação integrada entre a tela de Login (index3.html) e o formulário de Registro (index.html).",
        "Adaptação do plano de fundo SVG por media queries para desktop e mobile."
      ],
      filterTags: ["HTML & CSS", "JavaScript"],
      chips: ["Bootstrap 5", "JavaScript", "SVG", "projetos/login-ifood/"],
      liveUrl: "projetos/login-ifood/src/index3.html",
      repoUrl: "https://github.com/Jose-Net0/sistemas/tree/main/projetos/login-ifood",
      path: "projetos/login-ifood/",
      shape: "prism"
    },
    {
      num: "04",
      title: "Portal Web Design na Prática",
      category: "Layout & Portfólio",
      summary: "Página completa apresentando HTML5, CSS3 e JavaScript com menu animado por ícones, galeria de portfólio e transições em hover.",
      description: "Portal temático dedicado às tecnologias base da web, combinando cabeçalho ilustrado, tabela comparativa e galeria visual com interações CSS.",
      learnings: [
        "Menu de navegação com revelação de ícones das tecnologias no estado hover.",
        "Troca dinâmica de imagem na seção de portfólio e sombras interativas na galeria.",
        "Alternância automática de cores de fundo entre seções consecutivas."
      ],
      filterTags: ["HTML & CSS"],
      chips: ["HTML5", "CSS3", "Transições", "projetos/portal-web-design/"],
      liveUrl: "projetos/portal-web-design/index.html",
      repoUrl: "https://github.com/Jose-Net0/sistemas/tree/main/projetos/portal-web-design",
      path: "projetos/portal-web-design/",
      shape: "grid"
    },
    {
      num: "05",
      title: "Página Institucional — IFTM",
      category: "Layout Institucional",
      summary: "Estruturação semântica em HTML5 e CSS3 sobre os campi do IFTM com alternância automática de posicionamento de imagens e navegação por âncora.",
      description: "Página institucional apresentando os campi Uberlândia Centro, Ituiutaba e Patos de Minas com uso de seletores estruturais em CSS.",
      learnings: [
        "Alternância automática de imagens à esquerda e à direita usando :nth-of-type(odd/even).",
        "Estrutura semântica com <header>, <nav>, <main>, <section> e <footer>.",
        "Navegação interna direta para retorno ao topo da página."
      ],
      filterTags: ["HTML & CSS", "Institucional"],
      chips: ["HTML5", "CSS3", "Institucional", "projetos/institucional-iftm/"],
      liveUrl: "projetos/institucional-iftm/lista09.html",
      repoUrl: "https://github.com/Jose-Net0/sistemas/tree/main/projetos/institucional-iftm",
      path: "projetos/institucional-iftm/",
      shape: "axis"
    },
    {
      num: "06",
      title: "Curso Sistemas para Internet — IFTM",
      category: "Portal Acadêmico",
      summary: "Portal acadêmico completo com cabeçalho institucional, colunas informativas expansíveis via <details>, mapa do site e formulário de newsletter.",
      description: "Portal informativo do curso de Tecnologia em Sistemas para Internet no IFTM, integrando identidade institucional, conteúdo expansível e rodapé completo.",
      learnings: [
        "Quatro blocos informativos interativos com <details> e <summary> nativos.",
        "Cabeçalho e menu verde institucional integrados ao rodapé com mapa do site e parceiros.",
        "Formulário de assinatura de newsletter com <fieldset> e campos tipados."
      ],
      filterTags: ["HTML & CSS", "Institucional"],
      chips: ["HTML5", "CSS3", "Portal Acadêmico", "projetos/curso-sistemas-iftm/"],
      liveUrl: "projetos/curso-sistemas-iftm/Lista.html",
      repoUrl: "https://github.com/Jose-Net0/sistemas/tree/main/projetos/curso-sistemas-iftm",
      path: "projetos/curso-sistemas-iftm/",
      shape: "grid"
    },
    {
      num: "07",
      title: "Apostila Tecnologias Web",
      category: "Fundamentos CSS",
      summary: "Exercício de diagramação de conteúdo textual, listas, navegação interna por âncora e estilização externa com folhas de estilo CSS3.",
      description: "Página editorial didática voltada à diagramação de textos, listas e links internos, aplicando folha de estilo externa para leitura confortável.",
      learnings: [
        "Animação sutil de letter-spacing no subtítulo e controle de altura de linha para leitura.",
        "Navegação interna por âncoras entre sumário, seção HTML5 e retorno ao topo.",
        "Separação completa entre estrutura HTML5 e apresentação em CSS externo."
      ],
      filterTags: ["HTML & CSS"],
      chips: ["HTML5", "CSS3", "Editorial", "projetos/apostila-tecnologias-web/"],
      liveUrl: "projetos/apostila-tecnologias-web/layout.html",
      repoUrl: "https://github.com/Jose-Net0/sistemas/tree/main/projetos/apostila-tecnologias-web",
      path: "projetos/apostila-tecnologias-web/",
      shape: "prism"
    }
  ];

  var activeFilter = "Todos";
  var kineticController = null;
  var lastFocusedElement = null;
  var toastTimer = null;

  function createEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) {
      el.className = className;
    }
    if (typeof text === "string") {
      el.textContent = text;
    }
    return el;
  }

  function getCurrentTheme() {
    return document.documentElement.getAttribute("data-theme") === "light"
      ? "light"
      : "dark";
  }

  /* --------------------------------------------------------------------------
     FUNDO CINÉTICO MONOCROMÁTICO INVERTÍVEL (CANVAS 2D)
     -------------------------------------------------------------------------- */

  function initKineticBackground() {
    var canvas = document.getElementById("kinetic-canvas");
    if (!canvas || !canvas.getContext) {
      return null;
    }

    var ctx = canvas.getContext("2d");
    var width = 0;
    var height = 0;
    var dpr = 1;
    var shapes = [];
    var rafId = null;
    var lastTime = 0;
    var isPaused = false;
    var resizeTimer = null;
    var pointer = { x: -9999, y: -9999, active: false };
    var currentTheme = getCurrentTheme();

    var shapeTypes = [
      "triangle",
      "square",
      "pentagon",
      "hexagon",
      "circle",
      "ring",
      "halfmoon",
      "arc",
      "diamond",
      "cross",
      "corner",
      "block"
    ];

    function getThemeColors(theme) {
      if (theme === "light") {
        return {
          bg: "#f6f6f3",
          inkRgb: "5, 5, 5"
        };
      }
      return {
        bg: "#050505",
        inkRgb: "255, 255, 255"
      };
    }

    function buildShapes() {
      var area = width * height;
      var count =
        width < 720
          ? 22
          : Math.min(48, Math.max(38, Math.round(area / 28000)));
      shapes = [];

      for (var i = 0; i < count; i++) {
        var type = shapeTypes[i % shapeTypes.length];
        var layer = i % 3;
        var speedScale = layer === 0 ? 0.65 : layer === 1 ? 1.0 : 1.35;
        var angleDir = Math.random() * Math.PI * 2;
        var baseSpeed = (0.58 + Math.random() * 0.85) * speedScale;
        var isSolid = type === "block" || (type === "halfmoon" && i % 2 === 0);

        shapes.push({
          type: type,
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angleDir) * baseSpeed,
          vy: Math.sin(angleDir) * baseSpeed,
          size: isSolid
            ? 14 + Math.random() * 20
            : 22 + Math.random() * 52 + layer * 6,
          angle: Math.random() * Math.PI * 2,
          vAngle: (Math.random() < 0.5 ? -1 : 1) * (0.006 + Math.random() * 0.012),
          wobblePhase: Math.random() * Math.PI * 2,
          wobbleSpeed: 0.012 + Math.random() * 0.015,
          depth: 0.35 + layer * 0.32,
          lineWidth: layer === 2 ? 2.1 : 1.55,
          alpha: isSolid
            ? 0.30 + layer * 0.12
            : 0.36 + layer * 0.14 + Math.random() * 0.14,
          filled: isSolid
        });
      }
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildShapes();
      drawFrame(0);
    }

    function drawRegularPolygon(sides, radius, filled) {
      ctx.beginPath();
      for (var k = 0; k < sides; k++) {
        var theta = (k * 2 * Math.PI) / sides;
        var px = Math.cos(theta) * radius;
        var py = Math.sin(theta) * radius;
        if (k === 0) {
          ctx.moveTo(px, py);
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.closePath();
      if (filled) {
        ctx.fill();
      } else {
        ctx.stroke();
      }
    }

    function drawShape(shape, drawY, inkRgb) {
      var boostAlpha =
        currentTheme === "light"
          ? Math.min(0.84, shape.alpha + 0.06)
          : shape.alpha;

      ctx.save();
      ctx.translate(shape.x, drawY);
      ctx.rotate(shape.angle);
      ctx.strokeStyle = "rgba(" + inkRgb + ", " + boostAlpha.toFixed(3) + ")";
      ctx.fillStyle = "rgba(" + inkRgb + ", " + boostAlpha.toFixed(3) + ")";
      ctx.lineWidth = shape.lineWidth;

      var s = shape.size;

      if (shape.type === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.52, 0, Math.PI * 2);
        ctx.stroke();
      } else if (shape.type === "ring") {
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.58, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.28, 0, Math.PI * 2);
        ctx.stroke();
      } else if (shape.type === "halfmoon") {
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.54, 0, Math.PI);
        ctx.closePath();
        if (shape.filled) {
          ctx.fill();
        } else {
          ctx.stroke();
        }
      } else if (shape.type === "arc") {
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.62, 0, Math.PI * 1.25);
        ctx.stroke();
      } else if (shape.type === "cross") {
        var arm = s * 0.45;
        ctx.beginPath();
        ctx.moveTo(-arm, 0);
        ctx.lineTo(arm, 0);
        ctx.moveTo(0, -arm);
        ctx.lineTo(0, arm);
        ctx.stroke();
      } else if (shape.type === "corner") {
        var cArm = s * 0.48;
        ctx.beginPath();
        ctx.moveTo(-cArm, cArm);
        ctx.lineTo(-cArm, -cArm);
        ctx.lineTo(cArm, -cArm);
        ctx.stroke();
      } else if (shape.type === "block") {
        ctx.fillRect(-s * 0.5, -s * 0.5, s, s);
      } else if (shape.type === "diamond") {
        var h = s * 0.6;
        ctx.beginPath();
        ctx.moveTo(0, -h);
        ctx.lineTo(h * 0.85, 0);
        ctx.lineTo(0, h);
        ctx.lineTo(-h * 0.85, 0);
        ctx.closePath();
        ctx.stroke();
      } else if (shape.type === "triangle") {
        drawRegularPolygon(3, s * 0.58, false);
      } else if (shape.type === "square") {
        ctx.strokeRect(-s * 0.44, -s * 0.44, s * 0.88, s * 0.88);
      } else if (shape.type === "pentagon") {
        drawRegularPolygon(5, s * 0.56, false);
      } else {
        drawRegularPolygon(6, s * 0.56, false);
      }

      ctx.restore();
    }

    function drawFrame(dtFactor) {
      var palette = getThemeColors(currentTheme);

      ctx.fillStyle = palette.bg;
      ctx.fillRect(0, 0, width, height);

      var scrollOffset = (window.scrollY || 0) * 0.12;
      var positions = [];

      for (var i = 0; i < shapes.length; i++) {
        var sh = shapes[i];

        if (dtFactor > 0) {
          sh.wobblePhase += sh.wobbleSpeed * dtFactor;
          sh.x += (sh.vx + Math.cos(sh.wobblePhase) * 0.16) * dtFactor;
          sh.y += (sh.vy + Math.sin(sh.wobblePhase) * 0.16) * dtFactor;
          sh.angle += sh.vAngle * dtFactor;

          if (pointer.active) {
            var dx = sh.x - pointer.x;
            var dy = sh.y - pointer.y;
            var distSq = dx * dx + dy * dy;
            var radius = 190;
            if (distSq > 1 && distSq < radius * radius) {
              var dist = Math.sqrt(distSq);
              var force = (1 - dist / radius) * 1.45 * dtFactor;
              sh.x += (dx / dist) * force;
              sh.y += (dy / dist) * force;
            }
          }

          var pad = 95;
          if (sh.x < -pad) sh.x = width + pad;
          if (sh.x > width + pad) sh.x = -pad;
          if (sh.y < -pad) sh.y = height + pad;
          if (sh.y > height + pad) sh.y = -pad;
        }

        var rawY = sh.y - scrollOffset * sh.depth;
        var span = height + 190;
        var drawY = ((((rawY + 95) % span) + span) % span) - 95;

        positions.push({ x: sh.x, y: drawY });
        drawShape(sh, drawY, palette.inkRgb);
      }

      var maxLinkDist = 170;
      for (var a = 0; a < positions.length; a++) {
        for (var b = a + 1; b < positions.length; b++) {
          var lx = positions[a].x - positions[b].x;
          var ly = positions[a].y - positions[b].y;
          var d = Math.sqrt(lx * lx + ly * ly);
          if (d < maxLinkDist) {
            var lineAlpha = (1 - d / maxLinkDist) * 0.22;
            ctx.beginPath();
            ctx.strokeStyle =
              "rgba(" + palette.inkRgb + ", " + lineAlpha.toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.moveTo(positions[a].x, positions[a].y);
            ctx.lineTo(positions[b].x, positions[b].y);
            ctx.stroke();
          }
        }

        if (pointer.active) {
          var px = positions[a].x - pointer.x;
          var py = positions[a].y - pointer.y;
          var pd = Math.sqrt(px * px + py * py);
          if (pd < 190) {
            var pAlpha = (1 - pd / 190) * 0.34;
            ctx.beginPath();
            ctx.strokeStyle =
              "rgba(" + palette.inkRgb + ", " + pAlpha.toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.moveTo(positions[a].x, positions[a].y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }
    }

    function loop(timestamp) {
      if (isPaused || document.hidden) {
        rafId = null;
        return;
      }
      if (!lastTime) {
        lastTime = timestamp;
      }
      var elapsed = timestamp - lastTime;
      lastTime = timestamp;
      var dtFactor = Math.min(2.5, Math.max(0.2, elapsed / 16.6667));

      drawFrame(dtFactor);
      rafId = window.requestAnimationFrame(loop);
    }

    function start() {
      if (isPaused || document.hidden) {
        return;
      }
      if (!rafId) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(loop);
      }
    }

    function stop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 140);
    });

    window.addEventListener(
      "mousemove",
      function (event) {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.active = true;
      },
      { passive: true }
    );

    window.addEventListener("mouseleave", function () {
      pointer.active = false;
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    });

    resize();
    start();

    return {
      updateTheme: function (theme) {
        currentTheme = theme === "light" ? "light" : "dark";
        drawFrame(0);
      },
      toggleMotion: function () {
        isPaused = !isPaused;
        if (isPaused) {
          stop();
          drawFrame(0);
        } else {
          start();
        }
        return isPaused;
      },
      isPaused: function () {
        return isPaused;
      }
    };
  }

  /* --------------------------------------------------------------------------
     ARTE GEOMÉTRICA MONOCROMÁTICA PARA O MODAL DE PROJETO
     -------------------------------------------------------------------------- */

  function createProjectArt(shape) {
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 640 210");
    svg.setAttribute("class", "modal-art");
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");

    for (var x = 80; x < 640; x += 80) {
      var vLine = document.createElementNS(svgNS, "line");
      vLine.setAttribute("x1", String(x));
      vLine.setAttribute("y1", "0");
      vLine.setAttribute("x2", String(x));
      vLine.setAttribute("y2", "210");
      vLine.setAttribute("stroke", "currentColor");
      vLine.setAttribute("stroke-opacity", "0.14");
      svg.appendChild(vLine);
    }

    if (shape === "orbit") {
      [42, 72, 102].forEach(function (r, idx) {
        var c = document.createElementNS(svgNS, "circle");
        c.setAttribute("cx", "320");
        c.setAttribute("cy", "105");
        c.setAttribute("r", String(r));
        c.setAttribute("stroke", "currentColor");
        c.setAttribute("stroke-opacity", idx === 1 ? "0.85" : "0.35");
        c.setAttribute("stroke-width", idx === 1 ? "1.8" : "1.1");
        svg.appendChild(c);
      });
    } else if (shape === "prism") {
      var poly = document.createElementNS(svgNS, "polygon");
      poly.setAttribute("points", "320,30 410,170 230,170");
      poly.setAttribute("stroke", "currentColor");
      poly.setAttribute("stroke-width", "1.8");
      poly.setAttribute("stroke-opacity", "0.9");
      var innerPoly = document.createElementNS(svgNS, "polygon");
      innerPoly.setAttribute("points", "320,72 368,148 272,148");
      innerPoly.setAttribute("fill", "currentColor");
      innerPoly.setAttribute("fill-opacity", "0.18");
      svg.appendChild(poly);
      svg.appendChild(innerPoly);
    } else if (shape === "axis") {
      var axisX = document.createElementNS(svgNS, "line");
      axisX.setAttribute("x1", "120");
      axisX.setAttribute("y1", "105");
      axisX.setAttribute("x2", "520");
      axisX.setAttribute("y2", "105");
      axisX.setAttribute("stroke", "currentColor");
      axisX.setAttribute("stroke-opacity", "0.4");
      var rect = document.createElementNS(svgNS, "rect");
      rect.setAttribute("x", "250");
      rect.setAttribute("y", "52");
      rect.setAttribute("width", "140");
      rect.setAttribute("height", "106");
      rect.setAttribute("stroke", "currentColor");
      rect.setAttribute("stroke-width", "1.8");
      svg.appendChild(axisX);
      svg.appendChild(rect);
    } else {
      for (var i = 0; i < 4; i++) {
        var box = document.createElementNS(svgNS, "rect");
        box.setAttribute("x", String(160 + i * 82));
        box.setAttribute("y", "62");
        box.setAttribute("width", "64");
        box.setAttribute("height", "86");
        box.setAttribute("stroke", "currentColor");
        box.setAttribute("stroke-opacity", i === 1 ? "0.95" : "0.4");
        if (i === 1) {
          box.setAttribute("fill", "currentColor");
          box.setAttribute("fill-opacity", "0.16");
        }
        svg.appendChild(box);
      }
    }

    return svg;
  }

  /* --------------------------------------------------------------------------
     LISTA DE PROJETOS, FILTRO E MODAL DE DETALHES
     -------------------------------------------------------------------------- */

  function renderProjects() {
    var list = document.getElementById("projects-list");
    var status = document.getElementById("results-status");
    if (!list) {
      return;
    }

    var filtered = PROJECTS.filter(function (project) {
      return activeFilter === "Todos" || project.filterTags.indexOf(activeFilter) !== -1;
    });

    list.textContent = "";

    filtered.forEach(function (project) {
      var row = createEl("article", "project-row");
      row.setAttribute("tabindex", "0");
      row.setAttribute("role", "button");
      row.setAttribute("aria-label", "Ver detalhes de " + project.title);

      row.appendChild(createEl("span", "project-num", project.num));

      var mainCol = createEl("div", "project-main");
      mainCol.appendChild(createEl("h3", "project-title", project.title));
      mainCol.appendChild(createEl("p", "project-summary", project.summary));
      row.appendChild(mainCol);

      var metaCol = createEl("div", "project-meta-col");
      metaCol.appendChild(createEl("span", "project-cat", project.category));
      var tagsWrap = createEl("div", "project-tags");
      project.chips.forEach(function (chipText) {
        tagsWrap.appendChild(createEl("span", "tag-chip", chipText));
      });
      metaCol.appendChild(tagsWrap);
      row.appendChild(metaCol);

      var actionsCol = createEl("div", "project-actions-col");

      var repoLink = createEl("a", "row-link", "Código ↗");
      repoLink.href = project.repoUrl;
      repoLink.target = "_blank";
      repoLink.rel = "noopener noreferrer";
      repoLink.setAttribute("aria-label", "Ver código-fonte de " + project.title + " no GitHub");
      repoLink.addEventListener("click", function (event) {
        event.stopPropagation();
      });
      actionsCol.appendChild(repoLink);

      var liveLink = createEl("a", "row-cta");
      liveLink.href = project.liveUrl;
      liveLink.setAttribute("aria-label", "Abrir projeto " + project.title);
      liveLink.appendChild(createEl("span", "", "Abrir"));
      liveLink.appendChild(createEl("span", "row-cta-arrow", "→"));
      liveLink.addEventListener("click", function (event) {
        event.stopPropagation();
      });
      actionsCol.appendChild(liveLink);

      row.appendChild(actionsCol);

      row.addEventListener("click", function () {
        openProjectModal(project);
      });

      row.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openProjectModal(project);
        }
      });

      list.appendChild(row);
    });

    if (status) {
      status.textContent =
        "Mostrando " + filtered.length + " de " + PROJECTS.length + " projetos · diretório projetos/";
    }
  }

  function setupFilters() {
    var filterBtns = document.querySelectorAll("#project-filters .filter-btn");
    if (!filterBtns.length) {
      return;
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = btn.getAttribute("data-filter") || "Todos";
        activeFilter = next;
        filterBtns.forEach(function (item) {
          item.setAttribute("aria-pressed", String(item === btn));
        });
        renderProjects();
      });
    });
  }

  function openProjectModal(project) {
    var modal = document.getElementById("project-modal");
    if (!modal) {
      return;
    }

    lastFocusedElement = document.activeElement;

    var preview = document.getElementById("modal-preview");
    preview.textContent = "";
    preview.appendChild(createProjectArt(project.shape));

    document.getElementById("modal-category").textContent = project.category;
    document.getElementById("modal-path").textContent = project.path;
    document.getElementById("modal-title").textContent = project.title;
    document.getElementById("modal-description").textContent = project.description;

    var learningsEl = document.getElementById("modal-learnings");
    learningsEl.textContent = "";
    project.learnings.forEach(function (item) {
      learningsEl.appendChild(createEl("li", "", item));
    });

    var tagsEl = document.getElementById("modal-tags");
    tagsEl.textContent = "";
    project.chips.forEach(function (chip) {
      tagsEl.appendChild(createEl("span", "tag-chip", chip));
    });

    var actionsEl = document.getElementById("modal-actions");
    actionsEl.textContent = "";

    var liveBtn = createEl("a", "btn btn-primary");
    liveBtn.href = project.liveUrl;
    liveBtn.appendChild(createEl("span", "", "Abrir projeto"));
    liveBtn.appendChild(createEl("span", "btn-arrow", "→"));
    actionsEl.appendChild(liveBtn);

    var repoBtn = createEl("a", "btn btn-secondary");
    repoBtn.href = project.repoUrl;
    repoBtn.target = "_blank";
    repoBtn.rel = "noopener noreferrer";
    repoBtn.appendChild(createEl("span", "", "Ver código no GitHub"));
    repoBtn.appendChild(createEl("span", "btn-arrow", "↗"));
    actionsEl.appendChild(repoBtn);

    modal.hidden = false;
    document.body.classList.add("modal-open");

    var closeBtn = document.getElementById("modal-close");
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function closeProjectModal() {
    var modal = document.getElementById("project-modal");
    if (!modal || modal.hidden) {
      return;
    }
    modal.hidden = true;
    document.body.classList.remove("modal-open");

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function setupModal() {
    var modal = document.getElementById("project-modal");
    var closeBtn = document.getElementById("modal-close");
    if (!modal || !closeBtn) {
      return;
    }

    closeBtn.addEventListener("click", closeProjectModal);

    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closeProjectModal();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (!modal.hidden && event.key === "Escape") {
        closeProjectModal();
      }
    });
  }

  /* --------------------------------------------------------------------------
     CONTROLES DO CABEÇALHO (POLARIDADE + MOVIMENTO + MENU MOBILE)
     -------------------------------------------------------------------------- */

  function updateFavicon(theme) {
    var faviconEl = document.getElementById("site-favicon");
    if (!faviconEl) {
      return;
    }
    var isLight = theme === "light";
    var bg = isLight ? "#F6F6F3" : "#050505";
    var fg = isLight ? "#050505" : "#FFFFFF";
    var borderOpacity = isLight ? "0.35" : "0.24";
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">' +
      '<rect x="1.5" y="1.5" width="61" height="61" rx="10" fill="' +
      bg +
      '" stroke="' +
      fg +
      '" stroke-opacity="' +
      borderOpacity +
      '" stroke-width="2"/>' +
      '<path d="M15 15H23.5L32 38.5L40.5 15H49L36 49H28L15 15Z" fill="' +
      fg +
      '"/>' +
      "</svg>";

    faviconEl.setAttribute(
      "href",
      "data:image/svg+xml," + encodeURIComponent(svg)
    );
  }

  function setupThemeToggle() {
    var btn = document.getElementById("theme-toggle");
    var labelEl = document.getElementById("theme-toggle-label");
    if (!btn) {
      return;
    }

    function syncButtonState() {
      var isLight = getCurrentTheme() === "light";
      btn.setAttribute("aria-pressed", String(isLight));
      btn.setAttribute(
        "aria-label",
        isLight
          ? "Inverter cores para fundo preto com formas brancas"
          : "Inverter cores para fundo branco com formas pretas"
      );
      if (labelEl) {
        labelEl.textContent = isLight ? "Inverter · Preto" : "Inverter · Branco";
      }
    }

    syncButtonState();
    updateFavicon(getCurrentTheme());

    btn.addEventListener("click", function () {
      var next = getCurrentTheme() === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch (e) {
        // Ignora bloqueio de armazenamento
      }
      syncButtonState();
      updateFavicon(next);
      if (kineticController) {
        kineticController.updateTheme(next);
      }
    });
  }

  function setupMotionToggle() {
    var btn = document.getElementById("motion-toggle");
    var iconEl = document.getElementById("motion-toggle-icon");
    var labelEl = document.getElementById("motion-toggle-label");
    if (!btn || !kineticController) {
      return;
    }

    function syncMotionUi(paused) {
      btn.setAttribute("aria-pressed", String(paused));
      btn.setAttribute(
        "aria-label",
        paused ? "Retomar movimento do fundo" : "Pausar movimento do fundo"
      );
      if (iconEl) {
        iconEl.textContent = paused ? "▶" : "⏸";
      }
      if (labelEl) {
        labelEl.textContent = paused ? "Animar" : "Pausar";
      }
    }

    syncMotionUi(kineticController.isPaused());

    btn.addEventListener("click", function () {
      var paused = kineticController.toggleMotion();
      syncMotionUi(paused);
    });
  }

  function setupMobileMenu() {
    var toggle = document.getElementById("menu-toggle");
    var drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) {
      return;
    }

    var toggleText = toggle.querySelector(".menu-toggle-text");

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      if (toggleText) {
        toggleText.textContent = open ? "Fechar ✕" : "Menu";
      }
      drawer.hidden = !open;
    }

    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !drawer.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* --------------------------------------------------------------------------
     SCROLL, REVELAÇÃO E CÓPIA COM TOAST
     -------------------------------------------------------------------------- */

  function setupScrollEffects() {
    var progressBar = document.getElementById("scroll-progress");

    function updateProgress() {
      if (!progressBar) {
        return;
      }
      var docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
      progressBar.style.width = pct + "%";
    }

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    var revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
    } else {
      document.documentElement.classList.add("js-reveal");

      var revealObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01 }
      );

      revealEls.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add("is-visible");
        } else {
          revealObserver.observe(el);
        }
      });
    }

    var navLinks = document.querySelectorAll('.nav-desktop .nav-link[href^="#"]');
    var sections = document.querySelectorAll("main section[id]");
    if ("IntersectionObserver" in window && navLinks.length && sections.length) {
      var sectionObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) {
              return;
            }
            var id = entry.target.getAttribute("id");
            navLinks.forEach(function (link) {
              var active = link.getAttribute("href") === "#" + id;
              link.classList.toggle("is-active", active);
            });
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );

      sections.forEach(function (section) {
        sectionObserver.observe(section);
      });
    }
  }

  function setupSmoothAnchorScroll() {
    var scrollRaf = null;

    function stopScrollAnim() {
      if (scrollRaf) {
        window.cancelAnimationFrame(scrollRaf);
        scrollRaf = null;
      }
    }

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function animateScrollTo(targetY) {
      stopScrollAnim();

      var startY = window.scrollY || window.pageYOffset || 0;
      var maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      var clampedTarget = Math.max(0, Math.min(maxScroll, targetY));
      var delta = clampedTarget - startY;

      if (Math.abs(delta) < 2) {
        return;
      }

      var duration = Math.min(950, Math.max(460, Math.round(Math.abs(delta) * 0.45)));
      var startTime = null;

      function step(timestamp) {
        if (!startTime) {
          startTime = timestamp;
        }
        var elapsed = timestamp - startTime;
        var progress = Math.min(1, elapsed / duration);
        var eased = easeInOutCubic(progress);

        window.scrollTo(0, startY + delta * eased);

        if (progress < 1) {
          scrollRaf = window.requestAnimationFrame(step);
        } else {
          scrollRaf = null;
        }
      }

      scrollRaf = window.requestAnimationFrame(step);
    }

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener("click", function (event) {
        var href = anchor.getAttribute("href");
        if (!href || href.length < 2) {
          return;
        }
        var target = document.getElementById(href.slice(1));
        if (!target) {
          return;
        }
        event.preventDefault();
        var header = document.getElementById("site-header");
        var headerOffset = header ? header.offsetHeight : 0;
        var y = target.getBoundingClientRect().top + (window.scrollY || 0) - headerOffset;
        animateScrollTo(y);
      });
    });

    window.addEventListener("wheel", stopScrollAnim, { passive: true });
    window.addEventListener("touchstart", stopScrollAnim, { passive: true });
  }

  function showToast(message) {
    var toast = document.getElementById("toast");
    if (!toast) {
      return;
    }
    toast.textContent = message;
    toast.hidden = false;

    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function () {
      toast.hidden = true;
    }, 2800);
  }

  function setupCopyShowcase() {
    var btn = document.getElementById("copy-showcase-btn");
    var labelEl = document.getElementById("copy-showcase-label");
    var iconEl = document.getElementById("copy-showcase-icon");
    if (!btn) {
      return;
    }

    var urlToCopy = "https://jose-net0.github.io/sistemas/";
    var restoreTimer = null;

    function confirmCopy() {
      showToast("Link da vitrine copiado para a área de transferência.");
      if (labelEl) {
        labelEl.textContent = "Link copiado";
      }
      if (iconEl) {
        iconEl.textContent = "✓";
      }
      window.clearTimeout(restoreTimer);
      restoreTimer = window.setTimeout(function () {
        if (labelEl) {
          labelEl.textContent = "Copiar link da vitrine";
        }
        if (iconEl) {
          iconEl.textContent = "❐";
        }
      }, 2000);
    }

    function fallbackCopy(text) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
        confirmCopy();
      } catch (e) {
        showToast(text);
      }
      document.body.removeChild(area);
    }

    btn.addEventListener("click", function () {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(urlToCopy).then(confirmCopy, function () {
          fallbackCopy(urlToCopy);
        });
      } else {
        fallbackCopy(urlToCopy);
      }
    });
  }

  /* --------------------------------------------------------------------------
     INICIALIZAÇÃO
     -------------------------------------------------------------------------- */

  kineticController = initKineticBackground();
  setupThemeToggle();
  setupMotionToggle();
  setupMobileMenu();
  setupFilters();
  renderProjects();
  setupModal();
  setupScrollEffects();
  setupSmoothAnchorScroll();
  setupCopyShowcase();
})();
