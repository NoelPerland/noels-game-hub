import "./styles.css";
import { games } from "./games.js";

const app = document.querySelector("#app");
const assetUrl = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

function statusLabel(game) {
  if (game.deployUrl) return game.deployUrl.includes("github.io") ? "Play on GitHub Pages" : "Live on Liivo";
  if (game.status === "windows-build") return "Windows build";
  if (game.status === "browser-preview") return "Browser preview";
  if (game.status === "playable") return "Playable locally";
  return "Prototype";
}

function statusClass(game) {
  if (game.deployUrl) return "live";
  if (["playable", "windows-build", "browser-preview"].includes(game.status)) return "local";
  return "prototype";
}

function card(game, index) {
  const canLaunch = Boolean(game.deployUrl);
  const hasGithub = game.github.startsWith("http") && game.githubAccess !== "private";
  const githubAction = hasGithub
    ? `<a class="github-action" href="${game.github}" target="_blank" rel="noreferrer" aria-label="${game.title} GitHub project">${githubIcon()}</a>`
    : "";
  const mediaAction = canLaunch
    ? `<a class="media-link" href="${game.deployUrl}" target="_blank" rel="noreferrer" aria-label="Play ${game.title}"><img src="${assetUrl(game.thumbnail)}" alt="${game.title} gameplay thumbnail" loading="lazy" /></a>`
    : `<button class="media-link" type="button" data-play="${game.slug}" aria-label="Explore ${game.title}"><img src="${assetUrl(game.thumbnail)}" alt="${game.title} gameplay thumbnail" loading="lazy" /></button>`;
  const action = `
    <div class="card-actions ${hasGithub ? "" : "single-action"}">
      ${
        canLaunch
          ? `<a class="play-button live" href="${game.deployUrl}" target="_blank" rel="noreferrer">Play now</a>`
          : `<button class="play-button deploy" type="button" data-play="${game.slug}">Explore project</button>`
      }
      ${githubAction}
    </div>
  `;
  return `
    <article class="game-card ${canLaunch ? "is-live" : "needs-deploy"}" style="--i: ${index}; --accent: ${game.accent}" data-slug="${game.slug}">
      <div class="card-media">
        ${mediaAction}
        ${canLaunch ? "" : `<span class="status ${statusClass(game)}">${statusLabel(game)}</span>`}
      </div>
      <div class="card-body">
        <div class="title-row">
          <h2>${game.title}</h2>
          <span>${game.engine}</span>
        </div>
        <p>${game.description}</p>
        ${action}
      </div>
    </article>
  `;
}

function githubIcon() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.5v-1.78c-2.78.62-3.37-1.38-3.37-1.38-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 5.92c.85 0 1.7.12 2.5.34 1.9-1.33 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.95.68 1.92v2.84c0 .28.18.6.69.5A10.07 10.07 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/></svg>`;
}

app.innerHTML = `
  <a class="skip-link" href="#games">Skip to games</a>
  <main>
    <section class="hero" aria-labelledby="page-title">
      <div class="hero-bg" aria-hidden="true">
        <img src="${assetUrl('assets/thumbs/hearthline-3d-web-polish.png')}" alt="" />
        <img src="${assetUrl('assets/thumbs/neon-invader.png')}" alt="" />
        <img src="${assetUrl('assets/thumbs/relic-grove-archive-frontier.png')}" alt="" />
      </div>
      <div class="hero-content">
        <h1 id="page-title">Noel’s Game Hub</h1>
        <p class="intro">
          Original browser games, from quick arcade runs to strategy and survival.
        </p>
        <a class="hero-explore" href="#games">Browse the games <span aria-hidden="true">↓</span></a>
      </div>
    </section>
    <section id="games" tabindex="-1" class="grid-wrap" aria-label="Game launcher grid">
      <div class="section-head">
        <h2>Games</h2>
        <label class="game-search">
          Find a game
          <input type="search" placeholder="Search title, game type or engine" />
        </label>
      </div>
      <p class="search-status" role="status"></p>
      <div class="games-grid">
        ${games.map(card).join("")}
      </div>
    </section>
    <footer class="site-footer" aria-label="Footer">
      <div class="footer-brand">
        <span>Noel's Game Hub</span>
        <p>Arcade games, strategy projects, and playable builds.</p>
      </div>
      <nav class="footer-links" aria-label="Footer links">
        <a href="https://noelperland.vercel.app/">About me</a>
        <a href="mailto:noel.perland@gmail.com">Contact</a>
        <a class="icon-link" href="https://github.com/NoelPerland" target="_blank" rel="noreferrer" aria-label="GitHub">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.5v-1.78c-2.78.62-3.37-1.38-3.37-1.38-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 5.92c.85 0 1.7.12 2.5.34 1.9-1.33 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.95.68 1.92v2.84c0 .28.18.6.69.5A10.07 10.07 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/></svg>
        </a>
        <a class="icon-link" href="https://www.linkedin.com/in/noel-perland/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.3 8.1h4.4V23H.3V8.1Zm7.35 0h4.22v2.04h.06c.59-1.12 2.03-2.3 4.18-2.3 4.47 0 5.29 2.94 5.29 6.76V23H17v-7.45c0-1.78-.03-4.06-2.47-4.06-2.48 0-2.86 1.94-2.86 3.93V23H7.65V8.1Z"/></svg>
        </a>
      </nav>
    </footer>
  </main>
  <dialog id="launchDialog">
    <button class="close-dialog" type="button" aria-label="Close launch dialog">x</button>
    <div class="dialog-media"></div>
    <div class="dialog-copy"></div>
  </dialog>
`;

const search = document.querySelector(".game-search input");
const status = document.querySelector(".search-status");
const cards = [...document.querySelectorAll(".game-card")];
search.addEventListener("input", () => {
  const query = search.value.toLowerCase().trim().split(/\s+/);
  const matchCount = cards.reduce((count, element) => {
    const game = games.find(item => item.slug === element.dataset.slug);
    const text = `${game.title} ${game.description} ${game.engine}`.toLowerCase();
    element.hidden = !query.every(word => text.includes(word));
    return count + Number(!element.hidden);
  }, 0);
  status.textContent = search.value.trim()
    ? matchCount ? `${matchCount} ${matchCount === 1 ? "game" : "games"} found.` : "No games match your search."
    : "";
});

const dialog = document.querySelector("#launchDialog");
const dialogCopy = dialog.querySelector(".dialog-copy");
const dialogMedia = dialog.querySelector(".dialog-media");

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-play]");
  if (!button) return;
  const game = games.find((item) => item.slug === button.dataset.play);
  if (!game) return;

  if (game.deployUrl) {
    window.open(game.deployUrl, "_blank", "noopener,noreferrer");
    return;
  }

  dialogMedia.innerHTML = (game.gallery ?? [game.thumbnail])
    .map((image, index) => `<img src="${assetUrl(image)}" alt="${game.title} gameplay view ${index + 1}" loading="lazy" />`)
    .join("");
  dialogCopy.innerHTML = `
    <p class="eyebrow">${statusLabel(game)} · ${game.engine}</p>
    <h2>${game.title}</h2>
    <p>${game.description}</p>
    ${game.highlights ? `<ul class="showcase-highlights">${game.highlights.map((highlight) => `<li>${highlight}</li>`).join("")}</ul>` : ""}
    <p class="note">${game.availabilityNote ?? "A public play link is being prepared."}</p>
    ${hasPublicSource(game) ? `<a class="showcase-source" href="${game.github}" target="_blank" rel="noreferrer">View source on GitHub</a>` : ""}
  `;
  dialog.showModal();
});

function hasPublicSource(game) {
  return game.github.startsWith("http") && game.githubAccess !== "private";
}

dialog.querySelector(".close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
