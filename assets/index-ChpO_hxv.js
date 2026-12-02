(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[{slug:`sunset-shell-run`,title:`Sunset Shell Run`,description:`Bright platform adventure with bosses, upgrades, stars, and a world map.`,status:`playable`,engine:`Phaser`,repoName:`sunset-shell-run`,github:`https://github.com/NoelPerland/sunset-shell-run`,deployUrl:`https://noelperland.github.io/sunset-shell-run/`,thumbnail:`/assets/thumbs/sunset-shell-run-web-polish.png`,accent:`#ffb347`},{slug:`age-of-war-lite`,title:`Age of War-lite`,description:`Lane-battle tactics with evolving tech, units, economy, and clear win states.`,status:`playable`,engine:`Phaser`,repoName:`age-of-war-lite`,github:`https://github.com/NoelPerland/age-of-war-lite`,deployUrl:`https://noelperland.github.io/age-of-war-lite/`,thumbnail:`/assets/thumbs/age-of-war-lite-combat-repaired.png`,accent:`#ffd166`},{slug:`hearthline-3d`,title:`Hearthline 3D`,description:`Build a frontier camp, automate its supply routes, defend it, and open the road to Stone Ridge.`,status:`playable`,engine:`Three.js`,repoName:`hearthline-3d`,github:`https://github.com/NoelPerland/hearthline-3d`,deployUrl:`https://noelperland.github.io/hearthline-3d/`,thumbnail:`/assets/thumbs/hearthline-3d-web-polish.png`,gallery:[`/assets/thumbs/hearthline-3d-web-polish.png`,`/assets/showcase/hearthline-frontier.png`],highlights:[`Persistent camp progression`,`Workers and supply automation`,`Combat and a second district`],availabilityNote:`Play the browser build on GitHub Pages and explore its source on GitHub.`,accent:`#8cd8c9`},{slug:`salvage-squad`,title:`Salvage Squad`,description:`Steer an auto-firing robot squad through upgrade gates, escalating hazards, and a boss finale.`,status:`playable`,engine:`Unity`,repoName:`SalvageSquad`,github:`https://github.com/NoelPerland/SalvageSquad`,deployUrl:`https://noelperland.github.io/SalvageSquad/`,thumbnail:`/assets/thumbs/salvage-squad-web-polish.png`,gallery:[`/assets/showcase/salvage-gates.png`,`/assets/thumbs/salvage-squad-web-polish.png`],highlights:[`Instant drag controls`,`Visible squad growth`,`Boss fights and short runs`],availabilityNote:`Play the Unity WebGL build directly in your browser.`,accent:`#e6b960`},{slug:`neon-invader`,title:`Neon Invader`,description:`Space shooter with wave pressure, powerups, clean collision, and score flow.`,status:`playable`,engine:`Phaser`,repoName:`neon-invader`,github:`https://github.com/NoelPerland/neon-invader`,deployUrl:`https://noelperland.github.io/neon-invader/`,thumbnail:`/assets/thumbs/neon-invader.png`,accent:`#7c5cff`},{slug:`bomb-blitz-arena`,title:`Bomb Blitz Arena`,description:`A colorful robot arena: outsmart three rivals with clever bomb traps and responsive thumb controls.`,status:`playable`,engine:`Phaser`,repoName:`bomb-blitz-arena`,github:`https://github.com/NoelPerland/bomb-blitz-arena`,deployUrl:`https://noelperland.github.io/bomb-blitz-arena/`,thumbnail:`/assets/thumbs/bomb-blitz-garden-arcade.png`,accent:`#65b8b4`},{slug:`cube-attack`,title:`Cube Attack`,description:`Compact runner with obstacle timing, crisp UI, level flow, and fast retries.`,status:`playable`,engine:`Phaser`,repoName:`cube-attack`,github:`https://github.com/NoelPerland/cube-attack`,deployUrl:`https://noelperland.github.io/cube-attack/`,thumbnail:`/assets/thumbs/cube-attack.png`,accent:`#45ff9a`},{slug:`balloon-rush`,title:`Balloon Rush`,description:`Bloons-style tower defense with winding lanes, towers, upgrades, waves, and balloon pops.`,status:`playable`,engine:`Phaser`,repoName:`balloon-rush`,github:`https://github.com/NoelPerland/balloon-rush`,deployUrl:`https://noelperland.github.io/balloon-rush/`,thumbnail:`/assets/thumbs/balloon-rush.jpg`,accent:`#9cff3b`},{slug:`relic-grove-archive-frontier`,title:`Relic Grove: Archive Frontier`,description:`Top-down RPG slice with combat, gathering, inventory, upgrades, and boss clearing.`,status:`playable`,engine:`Canvas`,repoName:`relic-grove-archive-frontier`,github:`https://github.com/NoelPerland/relic-grove-archive-frontier`,deployUrl:`https://noelperland.github.io/relic-grove-archive-frontier/`,thumbnail:`/assets/thumbs/relic-grove-archive-frontier.png`,accent:`#b7ff5a`}],t=[`hearthline-3d`,`salvage-squad`,`sunset-shell-run`,`relic-grove-archive-frontier`,`age-of-war-lite`,`bomb-blitz-arena`,`balloon-rush`,`cube-attack`,`neon-invader`];e.sort((e,n)=>t.indexOf(e.slug)-t.indexOf(n.slug));var n=document.querySelector(`#app`),r=e=>`/noels-game-hub/${e.replace(/^\//,``)}`;function i(e){return e.deployUrl?e.deployUrl.includes(`github.io`)?`Play on GitHub Pages`:`Live on Liivo`:e.status===`windows-build`?`Windows build`:e.status===`browser-preview`?`Browser preview`:e.status===`playable`?`Playable locally`:`Prototype`}function a(e){return e.deployUrl?`live`:[`playable`,`windows-build`,`browser-preview`].includes(e.status)?`local`:`prototype`}function o(e,t){let n=!!e.deployUrl,o=e.github.startsWith(`http`)&&e.githubAccess!==`private`,c=o?`<a class="github-action" href="${e.github}" target="_blank" rel="noreferrer" aria-label="${e.title} GitHub project">${s()}</a>`:``,l=n?`<a class="media-link" href="${e.deployUrl}" target="_blank" rel="noreferrer" aria-label="Play ${e.title}"><img src="${r(e.thumbnail)}" alt="${e.title} gameplay thumbnail" loading="lazy" /></a>`:`<button class="media-link" type="button" data-play="${e.slug}" aria-label="Explore ${e.title}"><img src="${r(e.thumbnail)}" alt="${e.title} gameplay thumbnail" loading="lazy" /></button>`,u=`
    <div class="card-actions ${o?``:`single-action`}">
      ${n?`<a class="play-button live" href="${e.deployUrl}" target="_blank" rel="noreferrer">Play now</a>`:`<button class="play-button deploy" type="button" data-play="${e.slug}">Explore project</button>`}
      ${c}
    </div>
  `;return`
    <article class="game-card ${n?`is-live`:`needs-deploy`}" style="--i: ${t}; --accent: ${e.accent}" data-slug="${e.slug}">
      <div class="card-media">
        ${l}
        ${n?``:`<span class="status ${a(e)}">${i(e)}</span>`}
      </div>
      <div class="card-body">
        <div class="title-row">
          <h2>${e.title}</h2>
          <span>${e.engine}</span>
        </div>
        <p>${e.description}</p>
        ${u}
      </div>
    </article>
  `}function s(){return`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.5v-1.78c-2.78.62-3.37-1.38-3.37-1.38-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 5.92c.85 0 1.7.12 2.5.34 1.9-1.33 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.95.68 1.92v2.84c0 .28.18.6.69.5A10.07 10.07 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/></svg>`}n.innerHTML=`
  <a class="skip-link" href="#games">Skip to games</a>
  <main>
    <section class="hero" aria-labelledby="page-title">
      <div class="hero-bg" aria-hidden="true">
        <img src="${r(`assets/thumbs/hearthline-3d-web-polish.png`)}" alt="" />
        <img src="${r(`assets/thumbs/neon-invader.png`)}" alt="" />
        <img src="${r(`assets/thumbs/relic-grove-archive-frontier.png`)}" alt="" />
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
        ${e.map(o).join(``)}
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
`;var c=document.querySelector(`.game-search input`),l=document.querySelector(`.search-status`),u=[...document.querySelectorAll(`.game-card`)];c.addEventListener(`input`,()=>{let t=c.value.toLowerCase().trim().split(/\s+/),n=u.reduce((n,r)=>{let i=e.find(e=>e.slug===r.dataset.slug),a=`${i.title} ${i.description} ${i.engine}`.toLowerCase();return r.hidden=!t.every(e=>a.includes(e)),n+Number(!r.hidden)},0);l.textContent=c.value.trim()?n?`${n} ${n===1?`game`:`games`} found.`:`No games match your search.`:``});var d=document.querySelector(`#launchDialog`),f=d.querySelector(`.dialog-copy`),p=d.querySelector(`.dialog-media`);document.addEventListener(`click`,t=>{let n=t.target.closest(`[data-play]`);if(!n)return;let a=e.find(e=>e.slug===n.dataset.play);a&&(a.deployUrl?window.open(a.deployUrl,`_blank`,`noopener,noreferrer`):(p.innerHTML=(a.gallery??[a.thumbnail]).map((e,t)=>`<img src="${r(e)}" alt="${a.title} gameplay view ${t+1}" loading="lazy" />`).join(``),f.innerHTML=`
    <p class="eyebrow">${i(a)} · ${a.engine}</p>
    <h2>${a.title}</h2>
    <p>${a.description}</p>
    ${a.highlights?`<ul class="showcase-highlights">${a.highlights.map(e=>`<li>${e}</li>`).join(``)}</ul>`:``}
    <p class="note">${a.availabilityNote??`A public play link is being prepared.`}</p>
    ${m(a)?`<a class="showcase-source" href="${a.github}" target="_blank" rel="noreferrer">View source on GitHub</a>`:``}
  `,d.showModal()))});function m(e){return e.github.startsWith(`http`)&&e.githubAccess!==`private`}d.querySelector(`.close-dialog`).addEventListener(`click`,()=>d.close()),d.addEventListener(`click`,e=>{e.target===d&&d.close()});