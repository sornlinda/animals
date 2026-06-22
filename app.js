/* ===================== RENDER ===================== */
function cardHTML(animal, idx, cat){
  return `
  <div class="card" data-cat="${cat}" data-idx="${idx}">
    <div class="card-media">
      <img src="${animal.image}" alt="${animal.name}" loading="lazy">
      <div class="card-tag">${animal.tag}</div>
    </div>
    <div class="card-body">
      <h3>${animal.name}</h3>
      <div class="card-latin">${animal.latin}</div>
      <p>${animal.blurb}</p>
      <div class="card-foot">
        <span class="card-meta">${(animal.stats.Habitat || animal.stats.Region || animal.stats.Remaining || '').split(',')[0]}</span>
        <button class="read-more" onclick="openModal('${cat}', ${idx})">Read More →</button>
      </div>
    </div>
  </div>`;
}

function renderGrid(cat){
  const el = document.getElementById('grid-' + cat);
  if(!el) return;
  el.innerHTML = DATA[cat].map((a,i) => cardHTML(a,i,cat)).join('');
}

// Render every grid present on the current page (each page only has the grids it needs)
['pets','forest','ocean','birds','discoveries','vanishing'].forEach(renderGrid);

/* ===================== MODAL ===================== */
const overlay = document.getElementById('overlay');

function openModal(cat, idx){
  const a = DATA[cat][idx];
  document.getElementById('modalImg').src = a.image;
  document.getElementById('modalImg').alt = a.name;
  document.getElementById('modalTag').textContent = a.tag;
  document.getElementById('modalName').textContent = a.name;
  document.getElementById('modalLatin').textContent = a.latin;

  const statsHTML = Object.entries(a.stats).map(([k,v]) =>
    `<div class="mstat"><span>${k}</span><b>${v}</b></div>`
  ).join('');

  document.getElementById('modalBody').innerHTML = `
    <span class="status-pill" style="background:${a.statusColor}22;color:${a.statusColor};border:1px solid ${a.statusColor}55;">
      Conservation status: ${a.status}
    </span>
    <div class="modal-stats" style="margin-top:16px;">${statsHTML}</div>

    <h4>Habitat</h4>
    <p>${a.habitat}</p>

    <h4>Diet</h4>
    <p>${a.diet}</p>

    <h4>Behavior</h4>
    <p>${a.behavior}</p>

    <h4>Did You Know?</h4>
    <ul class="fact-list">
      ${a.facts.map(f => `<li>${f}</li>`).join('')}
    </ul>
  `;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(){
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

if(overlay){
  document.getElementById('modalClose').addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => { if(e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeModal(); });
}

/* ===================== MOBILE MENU TOGGLE ===================== */
const menuToggle = document.getElementById('menuToggle');
const topNav = document.getElementById('topNav');
if(menuToggle && topNav){
  menuToggle.addEventListener('click', () => {
    topNav.classList.toggle('open');
  });
}

/* ===================== ACTIVE NAV STATE ===================== */
// Each page sets <body data-page="..."> — e.g. "home", "pets", "forest", etc.
// We use that to highlight the matching sidebar link and top nav link.
const currentPage = document.body.dataset.page || 'home';
const CATEGORY_PAGES = ['pets','forest','ocean','birds','discoveries','vanishing'];

document.querySelectorAll('.side-link').forEach(link => {
  link.classList.toggle('active', link.dataset.target === currentPage);
});

document.querySelectorAll('.topnav a').forEach(link => {
  const linkPage = link.dataset.page;
  const isExploreMatch = linkPage === 'explore' && CATEGORY_PAGES.includes(currentPage);
  link.classList.toggle('active', linkPage === currentPage || isExploreMatch);
});

/* ===================== CONTACT FORM (home page) ===================== */
function handleContactSubmit(event){
  event.preventDefault();
  alert('Thanks for reaching out! (This is a demo form.)');
}
