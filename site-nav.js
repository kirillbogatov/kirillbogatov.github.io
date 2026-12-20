(() => {


  const root = document.documentElement;
  const themeKey = "kirill-portfolio-theme";
  let theme = "light";
  try { theme = localStorage.getItem(themeKey) === "dark" ? "dark" : "light"; } catch {}
  root.dataset.theme = theme;
  const updateThemeImages = () => {
    document.querySelectorAll("img[data-dark-src]").forEach((image) => {
      if (!image.dataset.lightSrc) image.dataset.lightSrc = image.getAttribute("src");
      const source = theme === "dark" ? image.dataset.darkSrc : image.dataset.lightSrc;
      if (image.getAttribute("src") !== source) image.setAttribute("src", source);
    });
  };
  updateThemeImages();

  const themeToggle = document.createElement("button");
  themeToggle.className = "theme-toggle";
  themeToggle.type = "button";
  const renderThemeToggle = () => {
    const action = theme === "dark" ? "светлую" : "тёмную";
    themeToggle.setAttribute("aria-label", `Включить ${action} тему`);
    themeToggle.title = `Включить ${action} тему`;
    themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    themeToggle.innerHTML = theme === "dark"
      ? '<svg class="theme-icon--sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>'
      : '<svg class="theme-icon--moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.8 8.8 0 0 1 8.6 3.8 8.8 8.8 0 1 0 20.2 15.4Z"/></svg>';
  };
  themeToggle.addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    updateThemeImages();
    renderThemeToggle();
    try { localStorage.setItem(themeKey, theme); } catch {}
  });
  renderThemeToggle();

  const mount = document.querySelector("[data-site-nav]");
  if (!mount) return;

  const isProjectPage = /\/projects\/[^/]+\.html$/.test(window.location.pathname);
  const currentFile = window.location.pathname.split("/").filter(Boolean).pop() || "index.html";
  const homeTarget = isProjectPage ? "../index.html#top" : "#top";
  const projectTarget = (file) => isProjectPage ? file : `projects/${file}`;
  const groups = [
    { heading: "MAIN", home: true, links: [
      { label: "Главная", home: true },
      { label: "Компетенции", anchor: "competencies" },
    ] },
    { heading: "Цифровые ассистенты", links: [
      { label: "ATOM", file: "atom.html" },
      { label: "Городской помощник", file: "city-assistant.html" },
    ] },
    { heading: "RAG", links: [
      { label: "Fleeca Bank", file: "fleeca-bank-rag.html" },
    ] },
    { heading: "Веб-сервисы", links: [
      { label: "Garden", file: "garden.html" },
      { label: "VA Spec Maker", file: "va-spec-maker.html" },
    ] },
    { heading: "Навыки Алисы", links: [
      { label: "Дневник МЭШ", file: "dnevnik-mesh.html" },
      { label: "Идеи для рисования", file: "drawing-ideas.html" },
      { label: "Охота на Вампуса", file: "wumpus.html" },
      { label: "Принцесса, Дракон, Рыцарь", file: "princess-dragon-knight.html" },
      { label: "Драконы и лотосы", file: "dragons-and-lotos.html" },
    ] },
  ];

  const nav = document.createElement("nav");
  nav.className = "site-nav";
  nav.setAttribute("aria-label", "Основное меню");

  groups.forEach((group) => {
    const section = document.createElement("section");
    section.className = "nav-group";
    const heading = document.createElement("h2");

    if (group.heading) {
      heading.textContent = group.heading;
      section.append(heading);
    }
    group.links.forEach((item) => {
      const link = document.createElement("a");
      link.className = "nav-link";
      link.href = item.home
        ? homeTarget
        : item.anchor
          ? `${isProjectPage ? "../index.html" : ""}#${item.anchor}`
          : projectTarget(item.file);
      link.textContent = item.label;
      const active = item.home ? !isProjectPage : currentFile === item.file;
      if (active) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
      section.append(link);
    });
    nav.append(section);
  });

  mount.replaceChildren(nav, themeToggle);

  document.querySelectorAll(".image-lightbox-trigger[aria-controls]").forEach((trigger) => {
    const lightbox = document.getElementById(trigger.getAttribute("aria-controls"));
    if (typeof lightbox?.showModal !== "function") return;

    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      lightbox.showModal();
    });
    lightbox.querySelector(".image-lightbox-close")?.addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) lightbox.close();
    });
  });
})();
