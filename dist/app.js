const projects = [
  {
    id: 'crah-retrofit',
    title: 'CRAH Replacement in an Operating Data Hall',
    type: 'Live retrofit',
    delivery: 'retrofit',
    systems: ['equipment', 'water'],
    image: 'project-crah.webp',
    system: 'CRAH & chilled water', model: 'crah',
    alt: 'CRAH cabinet with its access panel open',
    summary: 'Replace perimeter cooling units within an agreed changeover window.',
    role: 'Mechanical installation and commissioning support',
    scope: 'Set the replacement CRAH units, connect chilled-water branches and condensate drains, and coordinate tie-ins with the controls team.',
    constraint: 'Existing racks stay in service during changeover. The operating team approves the sequence and sign-off points.',
    evidence: 'Review the method statement, record unit start-up and water-flow readings, and document handover.'
  },
  {
    id: 'chilled-water-fitout',
    previewOnly: true,
    title: 'Chilled-Water Distribution Fit-Out',
    type: 'New build',
    delivery: 'new',
    systems: ['water'],
    image: 'project-pump.webp',
    system: 'Chilled-water distribution', model: 'pump',
    alt: 'Chilled-water piping and pump in a mechanical bay',
    summary: 'Connect a new data hall cooling package to the facility water loop.',
    role: 'Pipework fabrication and installation',
    scope: 'Install the supply and return headers, branches, isolation valves and equipment connections within the assigned mechanical package.',
    constraint: 'Coordinate pipe routes and maintenance access with cable trays, structure and equipment deliveries.',
    evidence: 'Check shop drawings, pressure-test and flush the pipework, balance the flow, and record the as-built layout.'
  },
  {
    id: 'airflow-upgrade',
    previewOnly: true,
    title: 'Raised-Floor Airflow Upgrade',
    type: 'Live retrofit',
    delivery: 'retrofit',
    systems: ['air', 'equipment'],
    image: 'project-airflow.webp',
    system: 'Raised-floor air distribution', model: 'hall',
    alt: 'Data hall with raised-floor grilles in front of server racks',
    summary: 'Improve air delivery to rack intakes in an operating data hall.',
    role: 'Air distribution installation and testing support',
    scope: 'Reconfigure grille locations, seal bypass paths and check airflow at the rack intake after the change.',
    constraint: 'Keep service access clear and complete changes in the operator’s approved maintenance windows.',
    evidence: 'Measure airflow and rack inlet temperatures before and after the work, then verify against the agreed acceptance criteria.'
  }
];

const components = [
  { id: 'coil', name: 'Cooling coil', point: '-.19m 1.29m .25m', normal: '0m .44m .89m',
    description: 'The chilled-water coil removes heat from the return air. Fins increase the surface area in contact with the airflow.' },
  { id: 'fan', name: 'EC plug fan', point: '-.10m .56m .20m', normal: '0m .62m .78m',
    description: 'A backward-curved centrifugal impeller moves air through the coil and discharges it toward the raised-floor plenum.' },
  { id: 'filter', name: 'Air filter', point: '.17m 1.83m .17m', normal: '0m 1m 0m',
    description: 'A removable cassette traps debris before return air reaches the coil. Pressure taps monitor resistance across the filter.' },
  { id: 'water', name: 'Chilled-water pipes', point: '.61m .81m .20m', normal: '.70m 0m .70m',
    description: 'Supply and return pipes connect the coil to the chilled-water loop. A modulating valve controls flow through the unit.' },
  { id: 'drain', name: 'Condensate drain', point: '-.47m .37m .25m', normal: '0m 0m 1m',
    description: 'The pan collects moisture from the coil. The trapped drain carries condensate away from the cabinet.' },
  { id: 'controls', name: 'Controls & wiring', point: '-.36m 1.88m .44m', normal: '0m 0m 1m',
    description: 'Unit controls coordinate fan speed, water-valve position and sensor inputs. The front display surfaces status and alarms.' }
];

const models = {
  crah: { asset: 'crah-material-detail.glb', title: 'Inside a chilled-water CRAH', alt: 'CRAH cutaway showing coil, fan, filter and water connections', orbit: '26deg 70deg 105%', components },
  pump: {
    asset: 'pump-skid.glb', title: 'Inside a chilled-water pump skid',
    alt: 'Chilled-water pump with motor, coupling, casing and pressure gauge',
    orbit: '23deg 62deg 104%',
    components: [
      { id:'motor', name:'Drive motor', point:'-.42m .40m .10m', normal:'0m .5m 1m', description:'The motor drives the pump shaft. The skid keeps the motor and pump aligned on a shared base.' },
      { id:'coupling', name:'Coupling and guard', point:'-.07m .30m .105m', normal:'0m 0m 1m', description:'The coupling transmits torque while the guard covers the rotating connection.' },
      { id:'casing', name:'Pump casing', point:'.23m .35m .145m', normal:'0m 0m 1m', description:'Water enters the end-suction connection and exits at the top discharge. The volute collects flow from the impeller.' },
      { id:'gauge', name:'Pressure gauge', point:'.638m .445m .038m', normal:'0m 0m 1m', description:'The gauge measures pressure at this point in the loop. Readings help the team check how the pump operates.' }
    ]
  },
  hall: {
    asset: 'data-hall-material-detail.glb', title: 'Airflow inside the data hall',
    alt: 'Cutaway data centre room with CRAH, server racks, raised floor and overhead cable tray',
    orbit: '20deg 65deg 98%',
    components: [
      { id:'cr', name:'Downflow CRAH', point:'-3.62m 1.74m .50m', normal:'0m 0m 1m', description:'The CRAH draws in warm return air, cools it through the coil and supplies air below the floor.' },
      { id:'grille', name:'Perforated floor grille', point:'-1.85m .364m .96m', normal:'0m 1m 0m', description:'Perforated tiles let supply air rise from the plenum in front of the rack intake.' },
      { id:'rack', name:'Server rack intake', point:'-1.35m 1.42m .69m', normal:'0m 0m 1m', description:'Servers draw cooler air from the front and exhaust warmer air at the back.' },
      { id:'loop', name:'Chilled-water connection', point:'-2.86m .78m .19m', normal:'0m .5m 1m', description:'The blue and orange pipe runs represent the chilled-water supply and return. The pump circulates water from the plant to the CRAH.' }
    ]
  }
};

const referencePhotos = {
  "crah": [
    {
      "asset": "crac-cabinet",
      "caption": "Computer room cooling cabinet",
      "author": "Robert.Harker",
      "license": "3.0",
      "file": "CRAC_Cabinet_1.jpg"
    },
    {
      "asset": "crac-panel",
      "caption": "Cooling cabinet service panel",
      "author": "Robert.Harker",
      "license": "3.0",
      "file": "CRAC_Panel_2.jpg"
    },
    {
      "asset": "crac-row",
      "caption": "Row of computer room cooling cabinets",
      "author": "Robert.Harker",
      "license": "3.0",
      "file": "CRAC_Cabinets_2.jpg"
    },
    {
      "asset": "crac-internals",
      "caption": "Cooling cabinet interior",
      "author": "Robert.Harker",
      "license": "3.0",
      "file": "CRAC_Panel_1.jpg"
    }
  ],
  "pump": [
    {
      "asset": "chilled-pumps",
      "caption": "Chilled-water pumps and fittings",
      "author": "IanVG",
      "license": "4.0",
      "file": "MLC_chiller_pump_replacement-1.jpg"
    },
    {
      "asset": "chiller-plant",
      "caption": "Mechanical plant piping",
      "author": "Mbrickn",
      "license": "4.0",
      "file": "Chiller_Plant_Interior.jpg"
    },
    {
      "asset": "water-chiller",
      "caption": "Water-cooled centrifugal chiller",
      "author": "P199",
      "license": null,
      "file": "Chiller.jpg"
    },
    {
      "asset": "heat-pump",
      "caption": "Chiller and heat pump assembly",
      "author": "Winfried Recker",
      "license": "3.0",
      "file": "Chiller_and_Heat_Pump.jpg"
    }
  ],
  "hall": [
    {
      "asset": "rack-aisle",
      "caption": "Data hall rack aisle",
      "author": "Robert.Harker",
      "license": "3.0",
      "file": "Cabinet_Asile.jpg"
    },
    {
      "asset": "aisle-containment",
      "caption": "Data centre aisle containment",
      "author": "CWB Metal",
      "license": "4.0",
      "file": "Confinamento_de_data_center.jpg"
    },
    {
      "asset": "network-aisle",
      "caption": "Equipment aisle in a data centre",
      "author": "Robert.Harker",
      "license": "3.0",
      "file": "Network_Aisle_Front.jpg"
    },
    {
      "asset": "raised-floor",
      "caption": "Raised-floor service space beneath equipment racks",
      "author": "Robert.Harker",
      "license": "3.0",
      "file": "Under_Floor_Cable_Runs_Rack.jpg"
    }
  ]
};

const byId = id => document.getElementById(id);
const grid = byId('project-grid');
const dialog = byId('dialog');
const dialogBody = byId('dialog-body');
const activeProject = projects.find(project => !project.previewOnly && project.id === new URLSearchParams(location.search).get('id'));
let dialogOpener = null;

function setupPortfolio() {
  const system = byId('system-filter');
  const delivery = byId('delivery-filter');
  const browser = byId('project-browser');
  const preview = byId('project-preview');
  const image = byId('project-preview-image');
  let previewed = '';

  function showPreview(project) {
    if (!project || project.id === previewed) return;
    previewed = project.id;
    if (project.previewOnly) preview.removeAttribute('href');
    else preview.href = `./project.html?id=${project.id}`;
    image.src = `./assets/${project.image}`;
    image.alt = project.alt;
    byId('project-preview-type').textContent = project.type;
    byId('project-preview-title').textContent = project.title;
    for (const link of grid.querySelectorAll('.project')) {
      link.toggleAttribute('data-preview-active', link.dataset.project === project.id);
    }
  }

  function render() {
    const matches = projects.filter(project =>
      (!system.value || project.systems.includes(system.value)) &&
      (!delivery.value || project.delivery === delivery.value));
    browser.hidden = !matches.length;
    grid.innerHTML = matches.map(project => {
      const tag = project.previewOnly ? 'button' : 'a';
      const action = project.previewOnly ? 'type="button"' : `href="./project.html?id=${project.id}"`;
      return `
      <${tag} class="project" data-project="${project.id}" ${action}>
        <span class="project-image"><img src="./assets/${project.image}" alt="" width="900" height="600" loading="lazy"></span>
        <span class="card-content">
          <span class="card-type">${project.type}</span>
          <span class="card-heading">${project.title}</span>
          <span class="card-summary">${project.summary}</span>
          ${project.previewOnly ? '' : '<span class="card-footer">View Solution</span>'}
        </span>
      </${tag}>`;
    }).join('');
    previewed = '';
    showPreview(matches[0]);
    byId('result-count').textContent = `${matches.length} ${matches.length === 1 ? 'solution' : 'solutions'}`;
    byId('empty-projects').hidden = matches.length !== 0;
    byId('clear-filters').hidden = !(system.value || delivery.value);
  }

  function previewLink(event) {
    const link = event.target.closest('[data-project]');
    if (link) showPreview(projects.find(project => project.id === link.dataset.project));
  }
  function clear() { system.value = ''; delivery.value = ''; render(); }
  system.addEventListener('change', render);
  delivery.addEventListener('change', render);
  grid.addEventListener('mouseover', previewLink);
  grid.addEventListener('focusin', previewLink);
  grid.addEventListener('click', previewLink);
  for (const thumbnail of document.querySelectorAll('[data-preview-project]')) {
    thumbnail.addEventListener('click', () => {
      const project = projects.find(item => item.id === thumbnail.dataset.previewProject);
      if (!grid.querySelector(`[data-project="${project.id}"]`)) clear();
      showPreview(project);
    });
  }
  byId('clear-filters').addEventListener('click', clear);
  document.querySelector('[data-reset-filters]').addEventListener('click', clear);
  render();
}

function showProject(project) {
  const page = byId('project-content');
  if (!project) {
    page.innerHTML = '<div class="empty"><h1>Solution unavailable</h1><p><a class="text-button" href="./#projects">View all solutions</a></p></div>';
    return;
  }
  const equipment = models[project.model];
  const room = project.model === 'pump'
    ? { ...equipment, asset: 'pump-mechanical-room.glb', orbit: '19deg 59deg 108%', alt: 'Chilled-water pump skid and pipe headers in a cutaway mechanical room' }
    : models.hall;
  const header = document.querySelector('.masthead');
  document.title = `${project.title} | PT. Green Cold`;
  page.innerHTML = `
    <section class="hero case-opening" aria-labelledby="case-title">
      <img class="hero-image" src="./assets/${project.image}" alt="" fetchpriority="high">
      <div class="case-opening-copy">
        <h1 id="case-title">${project.title}</h1>
        <p>${project.summary}</p>
        <div class="case-actions"><a class="button button-dark" href="#explorer">Explore in 3D</a><button class="button button-white" data-technical-summary>Technical Summary</button></div>
      </div>
    </section>
    <dl class="project-facts shell" aria-label="Project information">
      <div><dt>Services</dt><dd>${project.role}</dd></div>
      <div><dt>Sector</dt><dd>Data Centres</dd></div>
      <div><dt>Location</dt><dd>Not specified</dd></div>
      <div><dt>Client</dt><dd>Not specified</dd></div>
      <div><dt>Architect</dt><dd>Not specified</dd></div>
    </dl>
    <section class="case-overview shell project-scope" aria-labelledby="overview-heading">
      <div><h2 id="overview-heading">Installation &amp; Commissioning</h2></div>
      <div class="case-facts">
        <div><h3>Typical Scope</h3><p><strong>${project.role}.</strong> ${project.scope}</p></div>
        <div><h3>Site Requirements</h3><p>${project.constraint}</p></div>
        <div><h3>Commissioning Checks</h3><p>${project.evidence}</p></div>
      </div>
    </section>
    <section id="explorer" class="explorer shell" aria-labelledby="explorer-heading">
      <div class="section-heading">
        <div><h2 id="explorer-heading">${project.model === 'pump' ? 'Mechanical Room' : 'Inside the Data Hall'}</h2></div>
        <p id="viewer-help">Rotate the room and select a numbered point to inspect the equipment.</p>
      </div>
      <div class="viewer-modes" role="group" aria-label="Model and render views">
        <button type="button" data-view="room" aria-pressed="true">Room View</button>
        ${project.model === 'hall' ? '' : '<button type="button" data-view="equipment" aria-pressed="false">Equipment Close-up</button>'}
        ${project.model === 'pump' ? '' : '<button type="button" data-view="interior" aria-pressed="false">Interior Render</button>'}
      </div>
      <div id="viewer-mount"></div>
    </section>
    <section class="project-gallery shell" aria-labelledby="gallery-heading">
      <div class="related-project-heading">
        <h2 id="gallery-heading">Reference Photos</h2>
        <div class="gallery-controls" aria-label="Photo navigation">
          <button class="button button-outline" id="gallery-previous" type="button" aria-controls="project-photos" disabled>Previous</button>
          <button class="button button-outline" id="gallery-next" type="button" aria-controls="project-photos">Next</button>
        </div>
      </div>
      <div class="project-gallery-grid" id="project-photos" role="region" aria-labelledby="gallery-heading" tabindex="0">
        ${referencePhotos[project.model].map(photo => `
          <figure>
            <a href="./assets/reference-${photo.asset}.webp"><img src="./assets/reference-${photo.asset}.webp" alt="${photo.caption}" loading="lazy"></a>
            <figcaption>${photo.caption}<small>
              <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(photo.file)}">${photo.author}</a> ·
              ${photo.license ? `<a href="https://creativecommons.org/licenses/by-sa/${photo.license}/">CC BY-SA ${photo.license}</a>` : 'Public domain'} · Resized
            </small></figcaption>
          </figure>`).join('')}
      </div>
    </section>
    ${projects.length > 1 ? `<section class="related-projects shell" aria-labelledby="related-heading">
      <div class="related-project-heading"><h2 id="related-heading">Related Projects</h2><a class="button button-outline" href="./#projects">All Projects</a></div>
      <div class="related-project-grid">
        ${projects.filter(item => item.id !== project.id).map(item => `
          <div class="project-preview related-project-card">
            <img src="./assets/${item.image}" alt="" loading="lazy">
            <span class="project-preview-caption"><strong>${item.title}</strong></span>
          </div>`).join('')}
      </div>
    </section>` : ''}`;
  page.querySelector('.case-opening').prepend(header);
  header.className = 'masthead shell case-opening-nav';
  const modes = page.querySelectorAll('[data-view]');
  function showView(view) {
    const model = view === 'room' ? room : equipment;
    for (const mode of modes) mode.setAttribute('aria-pressed', String(mode.dataset.view === view));
    byId('viewer-help').hidden = view === 'interior';
    if (view === 'interior') {
      byId('viewer-mount').innerHTML = `
        <figure class="interior-render">
          <a href="./assets/data-hall-interior-final.webp">
            <img src="./assets/data-hall-interior-final.webp" width="1920" height="1300" alt="Blender render from inside the data hall aisle with the CRAH, raised floor, pipework and server rack">
          </a>
        </figure>`;
      return;
    }
    byId('viewer-mount').innerHTML = `
      <div class="viewer-layout">
        <div class="viewer-stage">
          <model-viewer id="equipment-model" src="./assets/${model.asset}" alt="${model.alt}" camera-controls touch-action="pan-y" interaction-prompt="none" camera-orbit="${model.orbit}" field-of-view="30deg" min-camera-orbit="auto 32deg 65%" max-camera-orbit="auto 115deg 170%" exposure="1.15" shadow-intensity=".4" loading="eager" poster="./assets/${view === 'equipment' && project.model === 'crah' ? 'crah-poster.webp' : project.image}"></model-viewer>
          <div class="viewer-status"><span class="live-dot"></span><span id="viewer-status" role="status">Loading 3D model</span></div>
          <button id="reset-view" class="viewer-reset" type="button">Reset view</button>
          <div class="viewer-instructions"><span>Click a point</span><span>Drag to rotate</span><span>Scroll or pinch to zoom</span></div>
        </div>
        <aside class="viewer-panel" aria-label="Equipment information">
          <div id="component-detail" aria-live="polite"><h3 id="component-title"></h3><p id="component-description"></p></div>
          <div id="component-menu" class="component-menu" role="group" aria-label="Select a component"></div>
        </aside>
      </div>`;
    setupViewer(model, view === 'equipment' ? project.model : 'room');
  }
  for (const mode of modes) mode.addEventListener('click', () => {
    if (mode.getAttribute('aria-pressed') !== 'true') showView(mode.dataset.view);
  });
  showView('room');
  setupPhotoCarousel();
}

function setupPhotoCarousel() {
  const track = byId('project-photos');
  const previous = byId('gallery-previous');
  const next = byId('gallery-next');
  const step = () => track.children[1].offsetLeft - track.children[0].offsetLeft;
  function updateControls() {
    previous.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
  }
  previous.addEventListener('click', () => track.scrollBy({ left: -step() }));
  next.addEventListener('click', () => track.scrollBy({ left: step() }));
  track.addEventListener('scroll', updateControls, { passive: true });
  new ResizeObserver(updateControls).observe(track);
}

function setupViewer(config, modelId) {
  const model = byId('equipment-model');
  const menu = byId('component-menu');
  const status = byId('viewer-status');
  let pointerStart = null;
  function select(id) {
    const item = config.components.find(component => component.id === id);
    if (!item) return;
    byId('component-title').textContent = item.name;
    byId('component-description').textContent = item.description;
    for (const button of document.querySelectorAll('[data-component]'))
      button.setAttribute('aria-pressed', String(button.dataset.component === id));
  }
  config.components.forEach((item,index) => {
    const number = index + 1;
    const hotspot = document.createElement('button');
    hotspot.type = 'button';
    hotspot.className = 'hotspot';
    hotspot.slot = `hotspot-${item.id}`;
    hotspot.dataset.position = item.point;
    hotspot.dataset.normal = item.normal;
    hotspot.dataset.component = item.id;
    hotspot.textContent = number;
    hotspot.setAttribute('aria-label', `Inspect ${item.name}`);
    hotspot.addEventListener('click', () => select(item.id));
    model.append(hotspot);
    const option = document.createElement('button');
    option.type = 'button';
    option.className = 'component-option';
    option.dataset.component = item.id;
    option.innerHTML = `<span class="number" aria-hidden="true">${number}</span><span>${item.name}</span>`;
    option.addEventListener('click', () => select(item.id));
    menu.append(option);
  });
  select(config.components[0].id);
  model.addEventListener('load', () => { status.parentElement.hidden = true; });
  model.addEventListener('error', () => { status.parentElement.hidden = false; status.textContent = '3D unavailable · use the component list'; });
  if (modelId === 'crah') {
    model.addEventListener('pointerdown', event => { pointerStart = { x:event.clientX,y:event.clientY }; });
    model.addEventListener('pointercancel', () => { pointerStart = null; });
    model.addEventListener('click', event => {
      if (!pointerStart || !model.loaded || typeof model.positionAndNormalFromPoint !== 'function') return;
      const distance = Math.hypot(event.clientX-pointerStart.x,event.clientY-pointerStart.y);
      pointerStart = null;
      if (distance > 7 || event.target.closest('button')) return;
      const hit = model.positionAndNormalFromPoint(event.clientX,event.clientY)?.position;
      if (!hit) return;
      const { x,y,z } = hit;
      if (y > 1.78 && z > .36) select('controls');
      else if (y > 1.55) select('filter');
      else if (x > .45 && y > .35 && y < 1.45) select('water');
      else if (y > .9 && y < 1.55) select('coil');
      else if (x < -.36 && y < .68 && y > .24) select('drain');
      else if (y < .74 && y > .24 && Math.abs(x) < .43) select('fan');
    });
  }
  byId('reset-view').addEventListener('click', () => {
    model.cameraOrbit = config.orbit;
    model.cameraTarget = 'auto auto auto';
    model.fieldOfView = '30deg';
    model.jumpCameraToGoal?.();
    select(config.components[0].id);
  });
}

function showTechnicalSummary(project, opener) {
  dialogOpener = opener;
  dialogBody.innerHTML = `
    <p class="eyebrow">PT. Green Cold</p><h2 id="dialog-title">Technical Summary</h2>
    <p><strong>${project.title}</strong></p>
    <ul class="summary-list">
      <li><strong>Typical scope.</strong> ${project.scope}</li>
      <li><strong>Site requirements.</strong> ${project.constraint}</li>
      <li><strong>Commissioning checks.</strong> ${project.evidence}</li>
    </ul>
    <div class="dialog-actions"><a class="button button-dark" href="https://www.green-cold.co.id/contact.html">Contact Us</a><button class="button button-outline" data-print>Print Summary</button></div>`;
  dialog.showModal();
  dialog.querySelector('.close-dialog').focus();
}
if (grid) {
  setupPortfolio();
} else {
  showProject(activeProject);
  const summaryButton = document.querySelector('[data-technical-summary]');
  summaryButton?.addEventListener('click', () => showTechnicalSummary(activeProject, summaryButton));
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.closest('.close-dialog')) dialog.close();
    if (event.target.closest('[data-print]')) window.print();
  });
  dialog.addEventListener('close', () => dialogOpener?.focus({ preventScroll: true }));
}
