const projects = [
  {
    id: 'crah-retrofit',
    title: 'CRAH Replacement in an Operating Data Hall',
    type: 'Live retrofit',
    image: 'project-crah.webp',
    system: 'CRAH & chilled water',
    model: 'crah',
    alt: 'CRAH cabinet with its access panel open',
    summary:
      'Replace perimeter cooling units within an agreed changeover window.',
    role: 'Mechanical installation and commissioning support',
    scope:
      'Set the replacement CRAH units, connect chilled-water branches and condensate drains, and coordinate tie-ins with the controls team.',
    constraint:
      'Existing racks stay in service during changeover. The operating team approves the sequence and sign-off points.',
    evidence:
      'Review the method statement, record unit start-up and water-flow readings, and document handover.',
  },
  {
    id: 'electrical-fitout',
    title: 'Data Centre Electrical Distribution Fit-Out',
    type: 'New build',
    image: 'reference-switchgear.jpg',
    sector: 'Data Centres',
    model: 'electrical',
    alt: 'Reference photo of main electrical distribution switchgear',
    summary:
      'Install low-voltage switchgear and route feeders through a dedicated electrical room.',
    role: 'Electrical installation and commissioning support',
    scope:
      'Set the switchgear and feeder cabinets, install busduct and cable ladders, and terminate and label the distribution circuits.',
    constraint:
      'Coordinate overhead routing with other services and keep cabinet access and service clearances open.',
    evidence:
      'Review inspection records, circuit identification, continuity and insulation test results before handover.',
  },
  {
    id: 'cleanroom-fitout',
    title: 'Electronics Manufacturing Cleanroom Fit-Out',
    type: 'New build',
    image: 'reference-cleanroom-interior.jpg',
    sector: 'Electronics Manufacturing',
    model: 'cleanroom',
    alt: 'Reference photo of a cleanroom with ceiling filtration',
    summary:
      'Fit out a controlled production area with filtered supply air, sealed partitions and an airlock.',
    role: 'Cleanroom installation and commissioning support',
    scope:
      'Fit sealed panels and glazed partitions, install airlock doors, fan filter units and return grilles, and coordinate the ESD workstations.',
    constraint:
      'Coordinate the filter grid with lights and ductwork, maintain service access and seal interfaces around penetrations.',
    evidence:
      'Review airflow, room pressure and particle count records against the project acceptance criteria.',
  },
];

const components = [
  {
    id: 'coil',
    name: 'Cooling coil',
    point: '-.19m 1.29m .25m',
    normal: '0m .44m .89m',
    description:
      'The chilled-water coil removes heat from the return air. Fins increase the surface area in contact with the airflow.',
  },
  {
    id: 'fan',
    name: 'EC plug fan',
    point: '-.10m .56m .20m',
    normal: '0m .62m .78m',
    description:
      'A backward-curved centrifugal impeller moves air through the coil and discharges it toward the raised-floor plenum.',
  },
  {
    id: 'filter',
    name: 'Air filter',
    point: '.17m 1.83m .17m',
    normal: '0m 1m 0m',
    description:
      'A removable cassette traps debris before return air reaches the coil. Pressure taps monitor resistance across the filter.',
  },
  {
    id: 'water',
    name: 'Chilled-water pipes',
    point: '.61m .81m .20m',
    normal: '.70m 0m .70m',
    description:
      'Supply and return pipes connect the coil to the chilled-water loop. A modulating valve controls flow through the unit.',
  },
  {
    id: 'drain',
    name: 'Condensate drain',
    point: '-.47m .37m .25m',
    normal: '0m 0m 1m',
    description:
      'The pan collects moisture from the coil. The trapped drain carries condensate away from the cabinet.',
  },
  {
    id: 'controls',
    name: 'Controls & wiring',
    point: '-.36m 1.88m .44m',
    normal: '0m 0m 1m',
    description:
      'Unit controls coordinate fan speed, water-valve position and sensor inputs. The front display surfaces status and alarms.',
  },
];

const models = {
  crah: {
    asset: 'crah-material-detail.glb',
    title: 'Inside a chilled-water CRAH',
    alt: 'CRAH cutaway showing coil, fan, filter and water connections',
    orbit: '26deg 70deg 105%',
    components,
  },

  electrical: {
    asset: 'electrical-equipment.glb',
    alt: 'Low-voltage switchgear, motor control centre, cable ladder and busduct arranged side by side',
    orbit: '4deg 72deg 98%',
    heading: 'Electrical Equipment',
    components: [
      {
        id: 'switchgear',
        name: 'Low-voltage switchgear',
        point: '-3.69m 2.70m .50m',
        normal: '0m .65m 1m',
        description:
          'The main lineup receives incoming power and distributes it through protected outgoing feeders.',
      },
      {
        id: 'mcc',
        name: 'Motor control centre',
        point: '-2.18m 2.70m .50m',
        normal: '0m .65m 1m',
        description:
          'The MCC groups controls and protective devices for the room’s motor feeders.',
      },
      {
        id: 'ladder',
        name: 'Overhead cable ladder',
        point: '.14m .21m .49m',
        normal: '0m .65m 1m',
        description:
          'The ladder carries feeders above the access aisle and supports the cable runs along their route.',
      },
      {
        id: 'busduct',
        name: 'Busduct',
        point: '3.08m .44m .27m',
        normal: '0m .65m 1m',
        description:
          'The enclosed busbars provide a compact route for distributing electrical power.',
      },
    ],
  },
  cleanroom: {
    asset: 'cleanroom-equipment.glb',
    alt: 'Five cleanroom components arranged side by side',
    orbit: '3deg 73deg 98%',
    heading: 'Cleanroom Equipment',
    components: [
      {
        id: 'airlock',
        name: 'Airlock door',
        point: '-3.87m 3.14m .12m',
        normal: '0m .65m 1m',
        description:
          'The airlock controls the transition between adjacent areas and limits air exchange at the entrance.',
      },
      {
        id: 'ffu',
        name: 'Fan filter unit',
        point: '-2.12m .78m .61m',
        normal: '0m .65m 1m',
        description:
          'The ceiling-mounted fan filter unit supplies filtered air to the production zone.',
      },
      {
        id: 'pressure',
        name: 'Room pressure monitor',
        point: '-.56m .86m .17m',
        normal: '0m .65m 1m',
        description:
          'The monitor displays the pressure difference used to check airflow direction between adjoining areas.',
      },
      {
        id: 'bench',
        name: 'ESD workstation',
        point: '1.40m 2.03m .47m',
        normal: '0m .65m 1m',
        description:
          'The work surface supports handling and assembly of static-sensitive electronic components.',
      },
      {
        id: 'return',
        name: 'Low-level return grille',
        point: '3.72m .78m .09m',
        normal: '0m .65m 1m',
        description:
          'The grille provides a return path from the occupied zone back to the air handling system.',
      },
    ],
  },
  hall: {
    asset: 'data-hall-material-detail.glb',
    title: 'Airflow inside the data hall',
    alt: 'Cutaway data centre room with CRAH, server racks, raised floor and overhead cable tray',
    orbit: '20deg 65deg 98%',
    components: [
      {
        id: 'cr',
        name: 'Downflow CRAH',
        point: '-3.62m 1.74m .50m',
        normal: '0m 0m 1m',
        description:
          'The CRAH draws in warm return air, cools it through the coil and supplies air below the floor.',
      },
      {
        id: 'grille',
        name: 'Perforated floor grille',
        point: '-1.85m .364m .96m',
        normal: '0m 1m 0m',
        description:
          'Perforated tiles let supply air rise from the plenum in front of the rack intake.',
      },
      {
        id: 'rack',
        name: 'Server rack intake',
        point: '-1.35m 1.42m .69m',
        normal: '0m 0m 1m',
        description:
          'Servers draw cooler air from the front and exhaust warmer air at the back.',
      },
      {
        id: 'loop',
        name: 'Chilled-water connection',
        point: '-2.86m .78m .19m',
        normal: '0m .5m 1m',
        description:
          'The blue and orange pipe runs represent the chilled-water supply and return. The pump circulates water from the plant to the CRAH.',
      },
    ],
  },
};

const electricalRoom = {
  asset: 'electrical-fitout.glb',
  alt: 'Electrical room with low-voltage switchgear, busduct, MCC and cable ladders',
  orbit: '24deg 57deg 105%',
  heading: 'Inside the Electrical Room',
  components: [
    {
      id: 'switchgear',
      name: 'Low-voltage switchgear',
      point: '-.61m 1.9m -10.01m',
      normal: '0m 0m 1m',
      description:
        'The main lineup receives incoming power and distributes it through protected outgoing feeders.',
    },
    {
      id: 'mcc',
      name: 'Motor control centre',
      point: '-4.61m 1.66m -5m',
      normal: '1m 0m 0m',
      description:
        'The MCC groups controls and protective devices for the room’s motor feeders.',
    },
    {
      id: 'ladder',
      name: 'Overhead cable ladder',
      point: '2.48m 4.09m -6.33m',
      normal: '1m 1m 0m',
      description:
        'The ladder carries feeders above the access aisle and supports the cable runs along their route.',
    },
    {
      id: 'busduct',
      name: 'Busduct',
      point: '-.9m 3.53m -12.36m',
      normal: '0m 1m 0m',
      description:
        'The enclosed busbars provide a compact route for distributing electrical power.',
    },
  ],
};

const cleanroomRoom = {
  asset: 'cleanroom-fitout.glb',
  alt: 'Cleanroom cutaway with fan filter units, airlock, air returns and ESD workstations',
  orbit: '22deg 57deg 106%',
  heading: 'Inside the Cleanroom',
  components: [
    {
      id: 'airlock',
      name: 'Airlock door',
      point: '2.25m 1.65m -9.29m',
      normal: '0m 0m 1m',
      description:
        'The airlock controls the transition between adjacent areas and limits air exchange at the entrance.',
    },
    {
      id: 'ffu',
      name: 'Fan filter unit',
      point: '-3.6m 4.83m -1.35m',
      normal: '0m 1m 0m',
      description:
        'The ceiling-mounted fan filter unit supplies filtered air to the production zone.',
    },
    {
      id: 'pressure',
      name: 'Room pressure monitor',
      point: '5.25m 1.63m -9.21m',
      normal: '0m 0m 1m',
      description:
        'The monitor displays the pressure difference used to check airflow direction between adjoining areas.',
    },
    {
      id: 'bench',
      name: 'ESD workstation',
      point: '-1.5m 1.04m -3.1m',
      normal: '0m 1m 0m',
      description:
        'The work surface supports handling and assembly of static-sensitive electronic components.',
    },
    {
      id: 'return',
      name: 'Low-level return grille',
      point: '-6.61m .65m -4m',
      normal: '1m 0m 0m',
      description:
        'The grille provides a return path from the occupied zone back to the air handling system.',
    },
  ],
};

const electricalPair = {
  ...models.electrical,
  asset: 'electrical-two-components.glb',
  alt: 'Low-voltage switchgear and motor control centre side by side',
  orbit: '12deg 74deg 95%',
  components: models.electrical.components.slice(0, 2).map((item, index) => ({
    ...item,
    point: index === 0 ? '-.75m 2.70m .50m' : '.76m 2.70m .50m',
  })),
};

const referencePhotos = {
  crah: [
    {
      asset: 'crac-cabinet',
      caption: 'Computer room cooling cabinet',
      author: 'Robert.Harker',
      license: '3.0',
      file: 'CRAC_Cabinet_1.jpg',
    },
    {
      asset: 'crac-panel',
      caption: 'Cooling cabinet service panel',
      author: 'Robert.Harker',
      license: '3.0',
      file: 'CRAC_Panel_2.jpg',
    },
    {
      asset: 'crac-row',
      caption: 'Row of computer room cooling cabinets',
      author: 'Robert.Harker',
      license: '3.0',
      file: 'CRAC_Cabinets_2.jpg',
    },
    {
      asset: 'crac-internals',
      caption: 'Cooling cabinet interior',
      author: 'Robert.Harker',
      license: '3.0',
      file: 'CRAC_Panel_1.jpg',
    },
  ],
  electrical: [
    {
      image: 'reference-switchgear.jpg',
      caption: 'Main electrical distribution switchgear',
      file: 'Electrical_Main_and_distribution_panel_for_480_volt.JPG',
      author: 'Zaereth',
      license: '4.0',
    },
    {
      image: 'reference-mcc.jpg',
      caption: 'Motor control centre lineup',
      file: 'Motor_Control_Center_480_Volt.jpg',
      author: 'Wtshymanski',
      license: '3.0',
    },
    {
      image: 'reference-electrical-breakers.jpg',
      caption: 'Circuit breakers inside a motor control centre',
      file: 'Motor_control_center_(MCC).jpg',
      author: 'Ami Abdul-rahman',
      licenseLabel: 'CC0 1.0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
  ],
  cleanroom: [
    {
      image: 'reference-cleanroom-interior.jpg',
      caption: 'Cleanroom ceiling with air filter inlets',
      file: 'Cleanroom_inside.jpg',
      author: 'Stan Zurek',
      license: '2.5',
    },
    {
      image: 'reference-cleanroom-entry.jpg',
      caption: 'Cleanroom air shower',
      file: 'Cleanroom_air_shower.jpg',
      author: 'NASA',
    },
    {
      image: 'reference-cleanroom-wafer.jpg',
      caption: 'Wafer handling inside a cleanroom',
      file: 'Inside_the_Cleanroom_III.jpg',
      author: 'Niftyfiftycat',
      license: '4.0',
    },
  ],
};

const byId = (id) => document.getElementById(id);
const grid = byId('project-grid');
const dialog = byId('dialog');
const dialogBody = byId('dialog-body');
const activeProject = projects.find(
  (project) => project.id === new URLSearchParams(location.search).get('id'),
);
let dialogOpener = null;

function setupPortfolio() {
  const preview = byId('project-preview');
  const image = byId('project-preview-image');
  let previewed = '';

  function showPreview(project) {
    if (!project || project.id === previewed) return;
    previewed = project.id;
    preview.href = `./project.html?id=${project.id}`;
    image.src = `./assets/${project.image}`;
    image.alt = project.alt;
    byId('project-preview-type').textContent = project.type;
    byId('project-preview-title').textContent = project.title;
    for (const link of grid.querySelectorAll('.project')) {
      link.toggleAttribute(
        'data-preview-active',
        link.dataset.project === project.id,
      );
    }
  }

  grid.innerHTML = projects
    .map(
      (project) => `
      <a class="project" data-project="${project.id}" href="./project.html?id=${project.id}">
        <span class="project-image"><img src="./assets/${project.image}" alt="" width="900" height="600" loading="lazy"></span>
        <span class="card-content">
          <span class="card-type">${project.type}</span>
          <span class="card-heading">${project.title}</span>
          <span class="card-summary">${project.summary}</span>
          <span class="card-footer">View Solution</span>
        </span>
      </a>`,
    )
    .join('');
  showPreview(projects[0]);

  function previewLink(event) {
    const link = event.target.closest('[data-project]');
    if (link)
      showPreview(
        projects.find((project) => project.id === link.dataset.project),
      );
  }
  grid.addEventListener('mouseover', previewLink);
  grid.addEventListener('focusin', previewLink);
}

function showProject(project) {
  const page = byId('project-content');
  if (!project) {
    page.innerHTML =
      '<div class="empty"><h1>Solution unavailable</h1><p><a class="text-button" href="./#projects">View all solutions</a></p></div>';
    return;
  }
  const equipment = models[project.model];
  const isCrah = project.model === 'crah';
  const isElectrical = project.model === 'electrical';
  const room = isCrah
    ? models.hall
    : isElectrical
      ? electricalRoom
      : cleanroomRoom;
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
      <div><dt>Sector</dt><dd>${project.sector ?? 'Data Centres'}</dd></div>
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
        <div><h2 id="explorer-heading">${equipment.heading ?? 'Inside the Data Hall'}</h2></div>
        <p id="viewer-help">Rotate the ${room ? 'room' : 'equipment'} and select a numbered point to inspect a component.</p>
      </div>
      ${
        isCrah
          ? `<div class="viewer-modes" role="group" aria-label="Model and render views">
        <button type="button" data-view="room" aria-pressed="true">Room View</button>
        <button type="button" data-view="equipment" aria-pressed="false">Equipment Close-up</button>
        <button type="button" data-view="interior" aria-pressed="false">Interior Render</button>
      </div>`
          : isElectrical
            ? `<div class="viewer-modes" role="group" aria-label="Room and equipment views">
        <button type="button" data-view="room" aria-pressed="true">Room View</button>
        <button type="button" data-view="equipment" aria-pressed="false">Equipment Close-up</button>
        <button type="button" data-view="pair" aria-pressed="false">Switchgear &amp; MCC</button>
      </div>`
            : `<div class="viewer-modes" role="group" aria-label="Room and equipment views">
        <button type="button" data-view="room" aria-pressed="true">Room View</button>
        <button type="button" data-view="equipment" aria-pressed="false">Equipment Close-up</button>
      </div>`
      }
      <div id="viewer-mount"></div>
    </section>
    <section class="pq-panel shell" aria-labelledby="pq-heading">
      <div>
        <h2 id="pq-heading"><a href="./prequalification.html">Prequalification</a></h2>
        <p>Browse all project scopes or <a class="pq-text-link" href="./prequalification.html#sectors-heading">request capabilities by sector</a>.</p>
      </div>
      <div class="pq-actions">
        <a class="button button-dark" href="./downloads/Green-Cold-PQ-Lite.pdf" download>Download PQ Lite</a>
        <a class="button button-outline" href="./inquiry.html?type=full-pq&amp;project=${project.id}">Request Full PQ (NDA)</a>
      </div>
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
        ${referencePhotos[project.model]
          .map((photo) => {
            const image = photo.image ?? `reference-${photo.asset}.webp`;
            return `<figure>
            <a href="./assets/${image}"><img src="./assets/${image}" alt="${photo.caption}" loading="lazy"></a>
            <figcaption>${photo.caption}${
              photo.file
                ? `<small>
              <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(photo.file)}">${photo.author}</a> ·
              ${photo.licenseUrl ? `<a href="${photo.licenseUrl}">${photo.licenseLabel}</a>` : photo.license ? `<a href="https://creativecommons.org/licenses/by-sa/${photo.license}/">CC BY-SA ${photo.license}</a>` : 'Public domain'}${photo.image ? '' : ' · Resized'}
            </small>`
                : ''
            }</figcaption>
          </figure>`;
          })
          .join('')}
      </div>
    </section>
    ${
      projects.length > 1
        ? `<section class="related-projects shell" aria-labelledby="related-heading">
      <div class="related-project-heading"><h2 id="related-heading">Related Projects</h2><a class="button button-outline" href="./#projects">All Projects</a></div>
      <div class="related-project-grid">
        ${projects
          .filter((item) => item.id !== project.id)
          .map(
            (item) => `
          <a class="project-preview related-project-card" href="./project.html?id=${item.id}">
            <img src="./assets/${item.image}" alt="" loading="lazy">
            <span class="project-preview-caption"><strong>${item.title}</strong></span>
          </a>`,
          )
          .join('')}
      </div>
    </section>`
        : ''
    }`;
  page.querySelector('.case-opening').prepend(header);
  header.className = 'masthead shell case-opening-nav';
  const modes = page.querySelectorAll('[data-view]');
  function showView(view) {
    const model =
      view === 'room' ? room : view === 'pair' ? electricalPair : equipment;
    for (const mode of modes)
      mode.setAttribute('aria-pressed', String(mode.dataset.view === view));
    const help = byId('viewer-help');
    help.hidden = view === 'interior';
    help.textContent =
      view === 'room'
        ? 'Rotate the room and select a numbered point to inspect a component.'
        : 'Rotate the equipment and select a numbered point to inspect a component.';
    if (view === 'interior') {
      byId('viewer-mount').innerHTML = `
        <figure class="interior-render">
          <a href="./assets/data-hall-interior-final.webp">
            <img src="./assets/data-hall-interior-final.webp" alt="Blender render of the data hall aisle with the CRAH, raised floor, pipework and server rack">
          </a>
        </figure>`;
      return;
    }
    byId('viewer-mount').innerHTML = `
      <div class="viewer-layout">
        <div class="viewer-stage">
          <model-viewer id="equipment-model" src="./assets/${model.asset}" alt="${model.alt}" camera-controls touch-action="pan-y" interaction-prompt="none" camera-orbit="${model.orbit}" field-of-view="30deg" min-camera-orbit="auto 32deg ${isCrah ? 65 : 40}%" max-camera-orbit="auto 115deg 170%" exposure="1.15" shadow-intensity=".4" loading="eager" ${isCrah ? `poster="./assets/${view === 'equipment' ? 'crah-poster.webp' : project.image}"` : ''}></model-viewer>
          <div class="viewer-status"><span class="live-dot"></span><span id="viewer-status" role="status">Loading 3D model</span></div>
          <button id="reset-view" class="viewer-reset" type="button">Reset view</button>
          <div class="viewer-instructions"><span>Click a point</span><span>Drag to rotate</span><span>Scroll or pinch to zoom</span></div>
        </div>
        <aside class="viewer-panel" aria-label="Equipment information">
          <div id="component-detail" aria-live="polite"><h3 id="component-title"></h3><p id="component-description"></p></div>
          <div id="component-menu" class="component-menu" role="group" aria-label="Select a component"></div>
        </aside>
      </div>`;
    setupViewer(model, view === 'equipment' ? project.model : view);
  }
  for (const mode of modes)
    mode.addEventListener('click', () => {
      if (mode.getAttribute('aria-pressed') !== 'true')
        showView(mode.dataset.view);
    });
  showView(room ? 'room' : 'equipment');
  setupPhotoCarousel();
}

function setupPhotoCarousel() {
  const track = byId('project-photos');
  const previous = byId('gallery-previous');
  const next = byId('gallery-next');
  const step = () =>
    track.children[1].offsetLeft - track.children[0].offsetLeft;
  function updateControls() {
    previous.disabled = track.scrollLeft <= 1;
    next.disabled =
      track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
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
    const item = config.components.find((component) => component.id === id);
    if (!item) return;
    byId('component-title').textContent = item.name;
    byId('component-description').textContent = item.description;
    for (const button of document.querySelectorAll('[data-component]'))
      button.setAttribute(
        'aria-pressed',
        String(button.dataset.component === id),
      );
  }
  config.components.forEach((item, index) => {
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
  model.addEventListener('load', () => {
    status.parentElement.hidden = true;
  });
  model.addEventListener('error', () => {
    status.parentElement.hidden = false;
    status.textContent = '3D unavailable · use the component list';
  });
  if (modelId === 'crah') {
    model.addEventListener('pointerdown', (event) => {
      pointerStart = { x: event.clientX, y: event.clientY };
    });
    model.addEventListener('pointercancel', () => {
      pointerStart = null;
    });
    model.addEventListener('click', (event) => {
      if (
        !pointerStart ||
        !model.loaded ||
        typeof model.positionAndNormalFromPoint !== 'function'
      )
        return;
      const distance = Math.hypot(
        event.clientX - pointerStart.x,
        event.clientY - pointerStart.y,
      );
      pointerStart = null;
      if (distance > 7 || event.target.closest('button')) return;
      const hit = model.positionAndNormalFromPoint(
        event.clientX,
        event.clientY,
      )?.position;
      if (!hit) return;
      const { x, y, z } = hit;
      if (y > 1.78 && z > 0.36) select('controls');
      else if (y > 1.55) select('filter');
      else if (x > 0.45 && y > 0.35 && y < 1.45) select('water');
      else if (y > 0.9 && y < 1.55) select('coil');
      else if (x < -0.36 && y < 0.68 && y > 0.24) select('drain');
      else if (y < 0.74 && y > 0.24 && Math.abs(x) < 0.43) select('fan');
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
    <div class="dialog-actions"><a class="button button-dark" href="./inquiry.html?project=${project.id}">Contact Us</a><button class="button button-outline" data-print>Print Summary</button></div>`;
  dialog.showModal();
  dialog.querySelector('.close-dialog').focus();
}
if (grid) {
  setupPortfolio();
} else {
  showProject(activeProject);
  const summaryButton = document.querySelector('[data-technical-summary]');
  summaryButton?.addEventListener('click', () =>
    showTechnicalSummary(activeProject, summaryButton),
  );
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.closest('.close-dialog'))
      dialog.close();
    if (event.target.closest('[data-print]')) window.print();
  });
  dialog.addEventListener('close', () =>
    dialogOpener?.focus({ preventScroll: true }),
  );
}
