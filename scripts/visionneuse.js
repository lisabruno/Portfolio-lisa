/* Ouvre les vignettes en grand, avec navigation dans la même galerie. */
(function () {
  const vignettes = document.querySelectorAll(".vignette");
  if (!vignettes.length) {
    return;
  }

  const fenetre = document.createElement("dialog");
  fenetre.className = "visionneuse";
  fenetre.setAttribute("aria-label", "Image agrandie");
  fenetre.innerHTML =
    '<img alt=""><p></p>' +
    '<button type="button" class="visionneuse-fermer" aria-label="Fermer">✕</button>' +
    '<button type="button" class="visionneuse-avant" aria-label="Image précédente">←</button>' +
    '<button type="button" class="visionneuse-apres" aria-label="Image suivante">→</button>';
  document.body.append(fenetre);

  const image = fenetre.querySelector("img");
  const legende = fenetre.querySelector("p");
  let galerie = [];
  let position = 0;

  const afficher = (index) => {
    position = (index + galerie.length) % galerie.length;
    const vignette = galerie[position];
    const texte = vignette.querySelector("img").alt;
    image.src = vignette.dataset.grand;
    image.alt = texte;
    legende.textContent = `${texte} (${position + 1}/${galerie.length})`;
  };

  vignettes.forEach((vignette) => {
    vignette.addEventListener("click", () => {
      const groupe = vignette.closest(".section") || document;
      galerie = Array.from(groupe.querySelectorAll(".vignette"));
      afficher(galerie.indexOf(vignette));
      fenetre.showModal();
    });
  });

  fenetre.querySelector(".visionneuse-fermer").addEventListener("click", () => fenetre.close());
  fenetre.querySelector(".visionneuse-avant").addEventListener("click", () => afficher(position - 1));
  fenetre.querySelector(".visionneuse-apres").addEventListener("click", () => afficher(position + 1));
  fenetre.addEventListener("click", (event) => {
    if (event.target === fenetre) {
      fenetre.close();
    }
  });
  fenetre.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      afficher(position - 1);
    } else if (event.key === "ArrowRight") {
      afficher(position + 1);
    }
  });
})();
