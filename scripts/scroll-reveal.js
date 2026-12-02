(function () {
  const timeline = document.querySelector(".scroll-timeline");
  if (!timeline) {
    return;
  }

  const projectKey = (item) => {
    if (item.dataset.project) {
      return item.dataset.project;
    }

    if (timeline.closest(".scroll-domain--koda")) {
      return "Koda";
    }

    const title = item.querySelector(".scroll-project-caption h2")?.textContent.trim() || "";
    if (/^tiny thieves(?:\s+—.*)?$/i.test(title)) {
      return "Tiny Thieves";
    }
    if (/^keyframe(?:\s+—.*)?$/i.test(title)) {
      return "KeyFrame";
    }
    const dashIndex = title.indexOf(" — ");
    if (dashIndex > 0) {
      const base = title.slice(0, dashIndex);
      if (/^à la volée$/i.test(base)) {
        return base;
      }
    }
    return title;
  };

  const groups = [];
  Array.from(timeline.querySelectorAll(":scope > .scroll-project-item")).forEach((item) => {
    const key = projectKey(item);
    const previousGroup = groups[groups.length - 1];
    if (previousGroup && previousGroup.key === key) {
      previousGroup.items.push(item);
    } else {
      groups.push({ key, items: [item] });
    }
  });

  const setSlide = (slides, index, state) => {
    state.index = (index + slides.length) % slides.length;
    state.track.style.transform = `translate3d(-${state.index * 100}%, 0, 0)`;
    state.status.textContent = `${state.index + 1} / ${slides.length}`;

    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === state.index;
      slide.setAttribute("aria-hidden", String(!active));
      slide.inert = !active;
      slide.querySelectorAll("a, button, iframe, video, [tabindex]").forEach((element) => {
        if (active) {
          element.removeAttribute("tabindex");
        } else {
          element.tabIndex = -1;
        }
      });
      const dot = state.dots[slideIndex];
      dot.setAttribute("aria-pressed", String(active));
      dot.tabIndex = active ? 0 : -1;
    });

    const current = state.entries[state.index];
    state.heading.textContent = current.title;
    if (state.description && current.description) {
      state.description.textContent = current.description;
    }

    slides.forEach((slide, slideIndex) => {
      if (slideIndex === state.index) {
        return;
      }
      slide.querySelectorAll("video").forEach((video) => video.pause());
      slide.querySelectorAll('iframe[src*="youtube-nocookie.com"]').forEach((iframe) => {
        iframe.contentWindow?.postMessage(
          JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
          "https://www.youtube-nocookie.com"
        );
      });
    });
  };

  groups.forEach((group) => {
    if (group.items.length < 2) {
      return;
    }

    const firstItem = group.items[0];
    const caption = firstItem.querySelector(".scroll-project-caption");
    const heading = caption?.querySelector("h2");
    const description = caption?.querySelector("p");
    if (!caption || !heading) {
      return;
    }

    const entries = group.items.map((item) => {
      const itemCaption = item.querySelector(".scroll-project-caption");
      return {
        title: itemCaption?.querySelector("h2")?.textContent.trim() || group.key,
        description: itemCaption?.querySelector("p")?.textContent.trim() || ""
      };
    });

    const carousel = document.createElement("div");
    carousel.className = "scroll-project-media scroll-project-carousel";
    carousel.setAttribute("role", "region");
    carousel.setAttribute("aria-roledescription", "carrousel");
    carousel.setAttribute("aria-label", `Rendus du projet ${group.key}`);
    carousel.tabIndex = 0;

    const track = document.createElement("div");
    track.className = "scroll-carousel-track";
    const slides = group.items.map((item, index) => {
      const media = item.querySelector(".scroll-project-media");
      const slide = document.createElement("div");
      slide.className = "scroll-carousel-slide";
      slide.setAttribute("role", "group");
      slide.setAttribute("aria-roledescription", "diapositive");
      slide.setAttribute("aria-label", `${index + 1} sur ${group.items.length} : ${entries[index].title}`);
      if (media?.classList.contains("scroll-project-video--vertical")) {
        slide.classList.add("scroll-carousel-slide--vertical");
      }
      if (media) {
        slide.append(...Array.from(media.childNodes));
        media.remove();
      }
      track.append(slide);
      return slide;
    });

    const controls = document.createElement("div");
    controls.className = "scroll-carousel-controls";
    const previous = document.createElement("button");
    previous.type = "button";
    previous.className = "scroll-carousel-arrow";
    previous.setAttribute("aria-label", "Visuel précédent");
    previous.textContent = "←";
    const next = document.createElement("button");
    next.type = "button";
    next.className = "scroll-carousel-arrow";
    next.setAttribute("aria-label", "Visuel suivant");
    next.textContent = "→";
    const dotsContainer = document.createElement("div");
    dotsContainer.className = "scroll-carousel-dots";
    dotsContainer.setAttribute("role", "group");
    dotsContainer.setAttribute("aria-label", "Pagination du carrousel");
    const status = document.createElement("output");
    status.className = "scroll-carousel-status";
    status.setAttribute("aria-live", "polite");
    status.setAttribute("aria-atomic", "true");

    const dots = slides.map((slide, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "scroll-carousel-dot";
      dot.setAttribute("aria-label", `Afficher le visuel ${index + 1} sur ${slides.length}`);
      dot.addEventListener("click", () => setSlide(slides, index, state));
      dotsContainer.append(dot);
      return dot;
    });

    controls.append(previous, dotsContainer, next, status);
    carousel.append(track, controls);
    firstItem.append(carousel);
    group.items.slice(1).forEach((item) => item.remove());

    const state = { index: 0, track, status, dots, heading, description, entries };
    previous.addEventListener("click", () => setSlide(slides, state.index - 1, state));
    next.addEventListener("click", () => setSlide(slides, state.index + 1, state));
    carousel.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        setSlide(slides, state.index + (event.key === "ArrowRight" ? 1 : -1), state);
      }
    });

    let pointerStart = null;
    carousel.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" || event.target.closest("button")) {
        return;
      }
      pointerStart = event.clientX;
    });
    carousel.addEventListener("pointerup", (event) => {
      if (pointerStart === null) {
        return;
      }
      const distance = event.clientX - pointerStart;
      pointerStart = null;
      if (Math.abs(distance) > 48) {
        setSlide(slides, state.index + (distance < 0 ? 1 : -1), state);
      }
    });
    carousel.addEventListener("pointercancel", () => {
      pointerStart = null;
    });
    setSlide(slides, 0, state);
  });

  const items = timeline.querySelectorAll(".scroll-project-item");
  if (!items.length) {
    return;
  }

  items.forEach((item, index) => {
    item.style.setProperty("--project-stack-order", String(index + 1));
  });

  const updateStackDepth = () => {
    const viewportHeight = window.innerHeight || 1;
    items.forEach((item, index) => {
      const nextItem = items[index + 1];
      const nextTop = nextItem?.getBoundingClientRect().top ?? viewportHeight;
      const overlap = Math.min(1, Math.max(0, (viewportHeight - nextTop) / viewportHeight));
      item.style.setProperty("--stack-brightness", (1 - overlap * 0.06).toFixed(3));
    });
  };

  let stackDepthUpdateScheduled = false;
  const scheduleStackDepthUpdate = () => {
    if (stackDepthUpdateScheduled) {
      return;
    }

    stackDepthUpdateScheduled = true;
    window.requestAnimationFrame(() => {
      stackDepthUpdateScheduled = false;
      updateStackDepth();
    });
  };

  window.addEventListener("scroll", scheduleStackDepthUpdate, { passive: true });
  window.addEventListener("resize", updateStackDepth);
  updateStackDepth();

  if (!("IntersectionObserver" in window)) {
    return;
  }

  document.documentElement.classList.add("has-scroll-reveal");
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: "-8% 0px -8%",
    threshold: 0.1
  });

  items.forEach((item) => observer.observe(item));
})();
