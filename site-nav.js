(() => {


  const mount = document.querySelector("[data-site-nav]");
  if (!mount) return;

  const isProjectPage = /\/projects\/[^/]+\.html$/.test(window.location.pathname);
  const currentFile = window.location.pathname.split("/").filter(Boolean).pop() || "index.html";
  const homeTarget = isProjectPage ? "../index.html#top" : "#top";
  const projectTarget = (file) => isProjectPage ? file : `projects/${file}`;
  const groups = [
    { heading: "MAIN", home: true, links: [{ label: "Главная", home: true }] },
    { heading: "Веб-сервисы", links: [
      { label: "Garden", file: "garden.html" },
      { label: "VA Spec Maker", file: "va-spec-maker.html" },
    ] },
    { heading: "Цифровые ассистенты", links: [
      { label: "ATOM", file: "atom.html" },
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
      link.href = item.home ? homeTarget : projectTarget(item.file);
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

  mount.replaceChildren(nav);
})();
