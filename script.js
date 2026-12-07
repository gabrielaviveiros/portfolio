const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    siteNav.classList.toggle("is-open", !isExpanded);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    }
  });
}

const projectDialog = document.querySelector(".project-dialog");

if (projectDialog) {
  const dialogFields = {
    title: projectDialog.querySelector("#dialog-title"),
    category: projectDialog.querySelector(".dialog-category"),
    year: projectDialog.querySelector(".dialog-year"),
    description: projectDialog.querySelector(".dialog-description"),
    role: projectDialog.querySelector(".dialog-role"),
    process: projectDialog.querySelector(".dialog-process"),
    image: projectDialog.querySelector(".dialog-image"),
    video: projectDialog.querySelector(".dialog-video"),
    caption: projectDialog.querySelector(".dialog-caption"),
  };
  const closeButton = projectDialog.querySelector(".dialog-close");
  const videoDownload = projectDialog.querySelector(".dialog-video-download");
  const dialogVisual = projectDialog.querySelector(".dialog-visual");
  const dialogLayout = projectDialog.querySelector(".dialog-layout");

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => {
      dialogFields.title.textContent = card.dataset.title;
      dialogFields.category.textContent = card.dataset.category;
      dialogFields.year.textContent = card.dataset.year;
      dialogFields.description.textContent = card.dataset.description;
      dialogFields.role.textContent = card.dataset.role;
      dialogFields.process.textContent = card.dataset.process;
      const hasVideo = Boolean(card.dataset.video);
      const hasImage = Boolean(card.dataset.image);
      dialogFields.image.src = card.dataset.image || "";
      dialogFields.image.alt = card.dataset.alt || "";
      dialogFields.caption.textContent = card.dataset.alt || (hasVideo ? `Vídeo-arte: ${card.dataset.title}.` : "");
      dialogFields.image.hidden = !hasImage;
      dialogVisual.hidden = !hasImage && !hasVideo;
      dialogLayout.classList.toggle("dialog-layout-text-only", !hasImage && !hasVideo);
      dialogFields.video.hidden = !hasVideo;
      videoDownload.hidden = !hasVideo;

      if (hasVideo) {
        dialogFields.video.src = card.dataset.video;
        videoDownload.href = card.dataset.originalVideo;
        dialogFields.video.load();
      } else {
        dialogFields.video.pause();
        dialogFields.video.removeAttribute("src");
        dialogFields.video.load();
      }

      projectDialog.showModal();
    });
  });

  closeButton.addEventListener("click", () => projectDialog.close());
  projectDialog.addEventListener("close", () => {
    dialogFields.video.pause();
    dialogFields.video.removeAttribute("src");
    dialogFields.video.load();
  });
  projectDialog.addEventListener("click", (event) => {
    if (event.target === projectDialog) projectDialog.close();
  });
}

const revealItems = document.querySelectorAll(
  ".home-intro, .home-index, .home-end, .experience-feature, .timeline-entry, .experience-note, .project-card, .post-card, .posts-outro"
);

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => {
    item.classList.add("reveal");
    revealObserver.observe(item);
  });
}
