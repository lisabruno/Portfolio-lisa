/* Lit les vidéos YouTube directement dans la page, au clic.
   YouTube refuse son lecteur (erreur 153) quand la page est ouverte depuis le
   disque (file://) : il faut passer par un serveur, en ligne ou local. */
(function () {
  const enLigne = location.protocol.startsWith("http");

  document.querySelectorAll(".lecteur").forEach((bouton) => {
    bouton.addEventListener("click", () => {
      if (!enLigne) {
        const message = document.createElement("span");
        message.className = "lecteur-message";
        message.setAttribute("role", "status");
        message.textContent = "Pour lire les vidéos sur ton PC, ouvre le site avec « Ouvrir le site.bat ».";
        bouton.replaceChildren(message);
        return;
      }

      const lecteur = document.createElement("iframe");
      lecteur.title = bouton.dataset.titre;
      lecteur.referrerPolicy = "strict-origin-when-cross-origin";
      // Pas de « allow-popups » : le lecteur ne peut pas ouvrir youtube.com.
      lecteur.setAttribute("sandbox", "allow-scripts allow-same-origin allow-presentation");
      lecteur.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      lecteur.allowFullscreen = true;
      lecteur.src = `https://www.youtube-nocookie.com/embed/${bouton.dataset.video}?autoplay=1&rel=0&playsinline=1`;
      bouton.replaceWith(lecteur);
      lecteur.focus();
    });
  });
})();
