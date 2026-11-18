(function () {
  const monthOrder = {
    janvier: 1,
    février: 2,
    fevrier: 2,
    mars: 3,
    avril: 4,
    mai: 5,
    juin: 6,
    juillet: 7,
    août: 8,
    aout: 8,
    septembre: 9,
    octobre: 10,
    novembre: 11,
    décembre: 12,
    decembre: 12
  };

  function dateValue(card) {
    const dateText = card.querySelector(".project-date")?.textContent.trim().toLowerCase() || "";
    const yearMatches = [...dateText.matchAll(/\b(20\d{2})\b/g)];
    const year = yearMatches.length ? Number(yearMatches[yearMatches.length - 1][1]) : 0;
    const monthEntry = Object.entries(monthOrder).find(([name]) => dateText.includes(name));
    const month = monthEntry ? monthEntry[1] : 0;
    return (year * 100) + month;
  }

  document.querySelectorAll(".projects-grid").forEach((grid) => {
    const cards = [...grid.children].filter((child) => child.classList.contains("project-card"));
    cards
      .map((card, index) => ({ card, value: dateValue(card), index }))
      .sort((a, b) => b.value - a.value || a.index - b.index)
      .forEach(({ card }) => grid.appendChild(card));
  });
})();
