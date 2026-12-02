(function () {
  const gallery = document.querySelector("[data-communication-gallery]");
  if (!gallery) {
    return;
  }

  gallery.replaceChildren();
  const root = "../assets/projects/Communication, design et direction artistique/";
  const groups = [
    {
      title: "Bleu Nuit",
      description: "Affiche et supports imprimés imaginés pour un festival de cinéma.",
      files: [
        "PRINT - BLEU NUIT/affiche.webp",
        "PRINT - BLEU NUIT/flyer.webp"
      ]
    },
    {
      title: "Print System — Calendriers",
      description: "Illustrations et compositions déclinées pour un calendrier.",
      files: [
        "PRINT DESIGN/illustration/calendrier/calendrier-01.jpg",
        "PRINT DESIGN/illustration/calendrier/calendrier-02.jpg"
      ]
    },
    {
      title: "Print System — Couvertures",
      description: "Recherches de couvertures pour les supports éditoriaux.",
      files: [
        "PRINT DESIGN/illustration/couverture/Capture d'écran 2026-06-05 150926.png",
        "PRINT DESIGN/illustration/couverture/Capture d'écran 2026-06-08 085718.png",
        "PRINT DESIGN/illustration/couverture/Capture d'écran 2026-06-08 105550.png",
        "PRINT DESIGN/illustration/couverture/Capture d'écran 2026-06-08 114934.png",
        "PRINT DESIGN/illustration/couverture/Capture d'écran 2026-06-11 102805.png"
      ]
    },
    {
      title: "Print System — Marque-pages",
      description: "Série de marque-pages illustrés et déclinés dans un même univers.",
      files: [
        "PRINT DESIGN/illustration/marque-page/Les cadeaux-01.jpg",
        "PRINT DESIGN/illustration/marque-page/Les cadeaux-02.jpg",
        "PRINT DESIGN/illustration/marque-page/Les cadeaux-03.jpg",
        "PRINT DESIGN/illustration/marque-page/Les cadeaux-04.jpg",
        "PRINT DESIGN/illustration/marque-page/Les cadeaux-05.jpg",
        "PRINT DESIGN/illustration/marque-page/Les cadeaux-06.jpg",
        "PRINT DESIGN/illustration/marque-page/Les cadeaux-07.jpg",
        "PRINT DESIGN/illustration/marque-page/Les cadeaux-08.jpg",
        "PRINT DESIGN/illustration/marque-page/Les cadeaux-09.jpg",
        "PRINT DESIGN/illustration/marque-page/Les cadeaux-10.jpg",
        "PRINT DESIGN/illustration/marque-page/Les cadeaux-11.jpg",
        "PRINT DESIGN/illustration/marque-page/Les cadeaux-13.jpg",
        "PRINT DESIGN/illustration/marque-page/Les cadeaux-14.jpg",
        "PRINT DESIGN/illustration/marque-page/Les cadeaux-15.jpg",
        "PRINT DESIGN/illustration/marque-page/Les cadeaux-16.jpg",
        "PRINT DESIGN/illustration/marque-page/Les cadeaux-17.jpg"
      ]
    },
    {
      title: "Print System — Cartes postales",
      description: "Propositions de cartes postales conçues pour prolonger l’identité visuelle.",
      files: [
        "PRINT DESIGN/carte-postales/idée cartesv postales-04.jpg",
        "PRINT DESIGN/carte-postales/idée cartesv postales-05.jpg",
        "PRINT DESIGN/carte-postales/idée cartesv postales-08.jpg",
        "PRINT DESIGN/carte-postales/idée cartesv postales-09.jpg",
        "PRINT DESIGN/carte-postales/idée cartesv postales-10.jpg",
        "PRINT DESIGN/carte-postales/idée cartesv postales-11.jpg",
        "PRINT DESIGN/carte-postales/idée cartesv postales-12.jpg",
        "PRINT DESIGN/carte-postales/idée cartesv postales-13.jpg",
        "PRINT DESIGN/carte-postales/idée cartesv postales-14.jpg",
        "PRINT DESIGN/carte-postales/idée cartesv postales-15.jpg",
        "PRINT DESIGN/carte-postales/idée cartesv postales-16.jpg",
        "PRINT DESIGN/carte-postales/idée cartesv postales-17.jpg"
      ]
    },
    {
      title: "Print System — Identité et logo",
      description: "Pistes graphiques et essais pour faire évoluer l’identité de Print System.",
      files: [
        "PRINT DESIGN/NEW DA/logo/Capture d'écran 2026-05-28 161354.png",
        "PRINT DESIGN/NEW DA/logo/Capture d'écran 2026-05-28 161418.png",
        "PRINT DESIGN/NEW DA/logo/Capture d'écran 2026-05-28 161454.png",
        "PRINT DESIGN/NEW DA/logo/Capture d'écran 2026-05-28 162548.png",
        "PRINT DESIGN/NEW DA/logo/Capture d'écran 2026-05-29 161725.png",
        "PRINT DESIGN/NEW DA/logo/Capture d'écran 2026-06-01 144509.png",
        "PRINT DESIGN/NEW DA/logo/Capture d'écran 2026-06-01 144758.png",
        "PRINT DESIGN/NEW DA/logo/Capture d'écran 2026-06-01 151321.png",
        "PRINT DESIGN/NEW DA/logo/Capture d'écran 2026-06-01 151520.png",
        "PRINT DESIGN/NEW DA/logo/Capture d'écran 2026-06-01 151637.png",
        "PRINT DESIGN/NEW DA/logo/Capture d'écran 2026-06-01 152313.png",
        "PRINT DESIGN/NEW DA/logo/Capture d'écran 2026-06-01 152439.png"
      ]
    },
    {
      title: "Tiny Thieves — Direction artistique",
      description: "Recherches d’univers, de personnages et de direction artistique pour le jeu.",
      files: [
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA TinyThieves/DA/0.jpg",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA TinyThieves/DA/1.jpg",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA TinyThieves/DA/2.jpg",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA TinyThieves/DA/3.jpg",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA TinyThieves/DA/4.jpg",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA TinyThieves/DA/5.jpg"
      ]
    },
    {
      title: "Tiny Thieves — Interface",
      description: "Écrans, menus et éléments d’interface imaginés pour le jeu vidéo.",
      files: [
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA TinyThieves/HUD/Capture d'écran 2026-05-06 114516.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA TinyThieves/HUD/Capture d'écran 2026-05-06 152632.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA TinyThieves/HUD/Capture d'écran 2026-05-06 152724.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA TinyThieves/HUD/Capture d'écran 2026-05-06 152746.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA TinyThieves/HUD/Capture d'écran 2026-05-06 152850.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA TinyThieves/HUD/Capture d'écran 2026-05-06 152913.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA TinyThieves/HUD/crédits.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA TinyThieves/HUD/deathscreen.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA TinyThieves/HUD/game victory.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA TinyThieves/HUD/game échec.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA TinyThieves/HUD/interface utilisateur.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA TinyThieves/HUD/parametres.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA TinyThieves/HUD/shop.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA TinyThieves/videos/fonddddd.png"
      ]
    },
    {
      title: "Showtime — Direction artistique",
      description: "Univers graphiques, écrans et prototypes développés pour le jeu.",
      files: [
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA showtime/DA - univers/Capture d'écran 2026-06-09 091647.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA showtime/DA - univers/Capture d'écran 2026-06-09 091741.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA showtime/DA - univers/Capture d'écran 2026-06-09 091815.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA showtime/control.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA showtime/menuuu.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA showtime/options.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA showtime/prototype/Workshop.jpg",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA showtime/prototype/accueil.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA showtime/prototype/accueil2.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA showtime/prototype/anim nul.jpg",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA showtime/prototype/anim.jpg",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA showtime/prototype/boss1.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA showtime/prototype/boss2.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA showtime/prototype/fini sakura.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA showtime/prototype/horr1.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA showtime/prototype/horr2.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA showtime/prototype/horr3.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA showtime/prototype/m.jpg",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA showtime/prototype/medieval.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA showtime/son fleur.png",
        "DIRECTION ARTISTIQUE - JEU VIDEO/DA showtime/son.png"
      ]
    }
  ];

  const descriptions = {
    "Print System": "Mes créations imprimées et mes recherches d’identité visuelle.",
    "Tiny Thieves": "Recherches d’univers, de personnages et d’interface pour le jeu vidéo.",
    Showtime: "Univers graphiques, écrans et prototypes développés pour le jeu."
  };
  const projects = new Map();

  groups.forEach((group) => {
    const separator = group.title.indexOf(" — ");
    const title = separator === -1 ? group.title : group.title.slice(0, separator);
    const category = separator === -1 ? "" : group.title.slice(separator + 3);
    let project = projects.get(title);

    if (!project) {
      project = {
        title,
        description: descriptions[title] || group.description,
        collections: []
      };
      projects.set(title, project);
    }

    project.collections.push({ ...group, category });
  });

  const sections = document.createDocumentFragment();

  Array.from(projects.values()).forEach((project, projectIndex) => {
    const section = document.createElement("section");
    const titleId = `communication-project-title-${projectIndex + 1}`;
    section.className = "motion-video-group communication-project-group";
    section.setAttribute("aria-labelledby", titleId);

    const mediaGrid = document.createElement("div");
    mediaGrid.className = "motion-video-grid communication-media-grid";

    project.collections.forEach((collection) => {
      if (collection.category) {
        const categoryHeading = document.createElement("h3");
        categoryHeading.className = "communication-media-heading";
        categoryHeading.textContent = collection.category;
        mediaGrid.append(categoryHeading);

        const categoryDescription = document.createElement("p");
        categoryDescription.className = "communication-media-description";
        categoryDescription.textContent = collection.description;
        mediaGrid.append(categoryDescription);
      }

      const mediaItems = document.createElement("div");
      mediaItems.className = "communication-media-items";
      if (collection.title === "Print System — Marque-pages") {
        mediaItems.classList.add("communication-media-items--bookmarks");
      }

      collection.files.forEach((file, index) => {
        const card = document.createElement("figure");
        card.className = "communication-media-card";

        const image = document.createElement("img");
        image.src = encodeURI(root + file);
        image.alt = `${collection.title} — visuel ${index + 1}`;
        image.loading = "lazy";
        image.decoding = "async";

        card.append(image);
        mediaItems.append(card);
      });
      mediaGrid.append(mediaItems);
    });

    const explanation = document.createElement("aside");
    explanation.className = "motion-video-explanation";

    const heading = document.createElement("h2");
    heading.id = titleId;
    heading.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;
    explanation.append(heading, description);
    section.append(mediaGrid, explanation);
    sections.append(section);
  });

  gallery.append(sections);
})();
