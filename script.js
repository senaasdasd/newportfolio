function expandPhoto(){
  const photo = document.querySelector(".photo");
  photo.classList.add("fullscreen");
}

function shrinkPhoto(){
  const photo = document.querySelector(".photo");
  photo.classList.remove("fullscreen");
}



document.addEventListener("DOMContentLoaded", () => {
  const intro = document.querySelector("#intro");
  if (!intro) return;

  setTimeout(() => {
    intro.classList.add("is-closing");
  }, 1700);

  setTimeout(() => {
    intro.remove();
  }, 2600);
});

function setActiveButton(btn) {
  document.querySelectorAll(".info-button").forEach(b => {
    b.classList.remove("active");
  });
  btn.classList.add("active");
}



/* ===== 1) INFO ACCORDION ===== */
function toggleInfo(targetId) {
  const boxes = document.querySelectorAll(".info-box");
  boxes.forEach((box) => {
    if (box.id === targetId) {
      box.classList.toggle("is-open");
    } else {
      box.classList.remove("is-open");
    }
  });
}

/* ===== 2) PROJECT FILTER + SEARCH ===== */
function filterProjects() {
  const query = (document.querySelector("#projectSearch")?.value || "").toLowerCase().trim();
  const activeTag = document.querySelector(".tag-btn.is-active")?.dataset.tag || "all";

  document.querySelectorAll(".project-card").forEach((card) => {
    const title = card.querySelector(".project-name")?.textContent.toLowerCase() || "";
    const tags = (card.dataset.tags || "").toLowerCase(); // örn: "maket,pafta"
    const matchQuery = title.includes(query) || tags.includes(query);
    const matchTag = activeTag === "all" ? true : tags.includes(activeTag);

    card.style.display = (matchQuery && matchTag) ? "block" : "none";
  });
}

function setActiveTag(btn) {
  document.querySelectorAll(".tag-btn").forEach((b) => b.classList.remove("is-active"));
  btn.classList.add("is-active");
  filterProjects();
}

/* ===== 3) LIGHTBOX ===== */
function openLightbox(src) {
  const modal = document.querySelector("#lightbox");
  const img = document.querySelector("#lightboxImg");
  if (!modal || !img) return;

  img.src = src;
  modal.classList.add("is-open");
}

function closeLightbox() {
  const modal = document.querySelector("#lightbox");
  const img = document.querySelector("#lightboxImg");
  if (!modal || !img) return;

  modal.classList.remove("is-open");
  img.src = "";
}

/* ===== events (sayfa yüklenince bağla) ===== */
document.addEventListener("DOMContentLoaded", () => {
  // Lightbox: ESC ile kapat
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // Lightbox: arka alana tıklayınca kapat
  const modal = document.querySelector("#lightbox");
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target.id === "lightbox" || e.target.classList.contains("lightbox-close")) {
        closeLightbox();
      }
    });
  }

  // Project arama inputu
  const search = document.querySelector("#projectSearch");
  if (search) search.addEventListener("input", filterProjects);
});
