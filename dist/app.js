const projects = [
  {
    id: 'crah-retrofit',
    title: 'CRAH replacement in a live hall',
    type: 'Live retrofit',
    delivery: 'retrofit',
    systems: ['equipment', 'water'],
    image: 'live-retrofit.webp',
    alt: 'Illustrative CRAH cabinet with the fan and cooling coil exposed',
    summary: 'Replace perimeter cooling units within an agreed changeover window.',
    role: 'Mechanical installation and commissioning support',
    scope: 'Set the replacement CRAH units, connect chilled-water branches and condensate drains, and coordinate tie-ins with the controls team.',
    constraint: 'Existing racks stay in service during changeover. The operating team approves the sequence and sign-off points.',
    evidence: 'Approved method statement, unit start-up checks, water-flow readings and signed handover record.'
  },
  {
    id: 'chilled-water-fitout',
    title: 'Chilled-water distribution fit-out',
    type: 'New build',
    delivery: 'new',
    systems: ['water'],
    image: 'distribution.webp',
    alt: 'Illustrative chilled-water piping and pump in a mechanical bay',
    summary: 'Connect a new data hall cooling package to the facility water loop.',
    role: 'Pipework fabrication and installation',
    scope: 'Install the supply and return headers, branches, isolation valves and equipment connections within the assigned mechanical package.',
    constraint: 'Coordinate pipe routes and maintenance access with cable trays, structure and equipment deliveries.',
    evidence: 'Approved shop drawings, pressure-test and flushing records, balancing results and an as-built register.'
  },
  {
    id: 'airflow-upgrade',
    title: 'Raised-floor airflow upgrade',
    type: 'Live retrofit',
    delivery: 'retrofit',
    systems: ['air', 'equipment'],
    image: 'airflow.webp',
    alt: 'Illustrative raised-floor data hall, server rack and airflow arrows',
    summary: 'Improve air delivery to rack intakes in an operating data hall.',
    role: 'Air distribution installation and testing support',
    scope: 'Reconfigure grille locations, seal bypass paths and check airflow at the rack intake after the change.',
    constraint: 'Keep service access clear and complete changes in the operator’s approved maintenance windows.',
    evidence: 'Airflow readings, before-and-after rack inlet temperature checks and signed acceptance criteria.'
  }
];

const components = [
  { id: 'coil', name: 'Cooling coil', point: '-.19m 1.29m .25m', normal: '0m .44m .89m',
    description: 'The chilled-water coil removes heat from the return air. Fins increase the surface area in contact with the airflow.',
    proof: 'Water inlet and outlet temperatures, balancing readings and functional test records.' },
  { id: 'fan', name: 'EC plug fan', point: '-.10m .56m .20m', normal: '0m .62m .78m',
    description: 'A backward-curved centrifugal impeller moves air through the coil and discharges it toward the raised-floor plenum.',
    proof: 'Fan rotation, speed command response and measured air volume at the specified static pressure.' },
  { id: 'filter', name: 'Air filter', point: '.17m 1.83m .17m', normal: '0m 1m 0m',
    description: 'A removable cassette traps debris before return air reaches the coil. Pressure taps monitor resistance across the filter.',
    proof: 'Correct filter grade, accessible cassette and a functional filter differential-pressure alarm.' },
  { id: 'water', name: 'Chilled-water pipes', point: '.61m .81m .20m', normal: '.70m 0m .70m',
    description: 'Supply and return pipes connect the coil to the chilled-water loop. A modulating valve controls flow through the unit.',
    proof: 'Pressure-test records, correct flow direction, valve stroke and the final balanced water flow.' },
  { id: 'drain', name: 'Condensate drain', point: '-.47m .37m .25m', normal: '0m 0m 1m',
    description: 'The pan collects moisture from the coil. The trapped drain carries condensate away from the cabinet.',
    proof: 'Drain fall, water-retention seal and a witnessed drainage test.' },
  { id: 'controls', name: 'Controls & wiring', point: '-.36m 1.88m .44m', normal: '0m 0m 1m',
    description: 'Unit controls coordinate fan speed, water-valve position and sensor inputs. The front display surfaces status and alarms.',
    proof: 'Point-to-point checks, controller response and test records for alarms and monitoring.' }
];

const byId = id => document.getElementById(id);
const grid = byId('project-grid');
const systemFilter = byId('system-filter');
const deliveryFilter = byId('delivery-filter');
const dialog = byId('dialog');
const dialogBody = byId('dialog-body');
const model = byId('crah');
const componentMenu = byId('component-menu');
const viewStatus = byId('viewer-status');
let selected = null;
let pointerStart = null;
let dialogOpener = null;

function renderProjects() {
  const matches = projects.filter(project =>
    (!systemFilter.value || project.systems.includes(systemFilter.value)) &&
    (!deliveryFilter.value || project.delivery === deliveryFilter.value));
  grid.innerHTML = matches.map(project => `
    <button class="project" type="button" data-project="${project.id}" aria-label="View ${project.title}">
      <img src="./assets/${project.image}" alt="${project.alt}" loading="lazy" width="800" height="444">
      <span class="card-content">
        <span class="card-type">${project.type}</span>
        <span class="card-heading">${project.title}</span>
        <span class="card-summary">${project.summary}</span>
        <span class="card-footer"><span>View project</span><span>Illustrative</span></span>
      </span>
    </button>`).join('');
  byId('result-count').textContent = `${matches.length} ${matches.length === 1 ? 'project' : 'projects'}`;
  byId('empty-projects').hidden = matches.length !== 0;
  byId('clear-filters').hidden = !(systemFilter.value || deliveryFilter.value);
}

function clearFilters() {
  systemFilter.value = '';
  deliveryFilter.value = '';
  renderProjects();
}

function openDialog(contents, opener) {
  if (!dialog.open) dialogOpener = opener;
  dialogBody.innerHTML = contents;
  dialog.scrollTop = 0;
  if (!dialog.open) dialog.showModal();
  dialog.querySelector('.close-dialog').focus();
}

function showProject(project, opener) {
  openDialog(`
    <p class="eyebrow"><span></span> Illustrative project</p>
    <h2 id="dialog-title">${project.title}</h2>
    <p>${project.summary}</p>
    <dl class="case-facts">
      <div><dt>Delivery</dt><dd>${project.type}</dd></div>
      <div><dt>Example scope</dt><dd>${project.role}</dd></div>
    </dl>
    <div class="case-section"><h3>Scope of work</h3><p>${project.scope}</p></div>
    <div class="case-section"><h3>Project constraint</h3><p>${project.constraint}</p></div>
    <div class="case-section"><h3>Evidence to review</h3><p>${project.evidence}</p></div>
    <div class="dialog-actions">
      <button class="button button-dark" data-qualification="${project.id}">Request project pack</button>
      <a href="#explorer" class="button button-outline" data-explore>Explore the CRAH in 3D</a>
    </div>`, opener);
}

function showPack(project, opener) {
  openDialog(`
    <p class="eyebrow"><span></span> Prequalification</p>
    <h2 id="dialog-title">Project pack preview</h2>
    <p>${project ? project.title : 'Data centre mechanical works'}</p>
    <ul class="pack-list">
      <li><strong>Comparable references.</strong> Completed projects matched to the buyer’s package, scale and required contractor role.</li>
      <li><strong>Technical proof.</strong> ${project?.evidence || 'Relevant acceptance tests and signed handover evidence.'}</li>
      <li><strong>Document access.</strong> Sales reviews the buyer’s request and checks permission before releasing records.</li>
    </ul>
    <p class="prototype-note">Demonstration only. This preview contains sample information and does not transmit a request.</p>
    <div class="dialog-actions">
      <button class="button button-dark" data-print>Print demo sheet</button>
      ${project ? `<button class="button button-outline" data-project="${project.id}">Back to project</button>` : ''}
    </div>`, opener);
}

function selectEquipment(id) {
  const item = components.find(component => component.id === id);
  if (!item || selected === id) return;
  selected = id;
  byId('component-title').textContent = item.name;
  byId('component-description').textContent = item.description;
  byId('component-proof').textContent = item.proof;
  for (const button of document.querySelectorAll('[data-component]')) {
    button.setAttribute('aria-pressed', String(button.dataset.component === id));
  }
}

for (const [index, item] of components.entries()) {
  const number = String(index + 1).padStart(2, '0');
  const hotspot = document.createElement('button');
  hotspot.type = 'button';
  hotspot.className = 'hotspot';
  hotspot.slot = `hotspot-${item.id}`;
  hotspot.dataset.position = item.point;
  hotspot.dataset.normal = item.normal;
  hotspot.dataset.component = item.id;
  hotspot.textContent = number;
  hotspot.setAttribute('aria-label', `Inspect ${item.name}`);
  model.append(hotspot);
  const option = document.createElement('button');
  option.type = 'button';
  option.className = 'component-option';
  option.dataset.component = item.id;
  option.innerHTML = `<span class="number" aria-hidden="true">${number}</span><span>${item.name}</span>`;
  componentMenu.append(option);
}

function selectBySurface(event) {
  if (!pointerStart || !model.loaded || typeof model.positionAndNormalFromPoint !== 'function') return;
  const distance = Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y);
  pointerStart = null;
  if (distance > 7 || event.target.closest('button')) return;
  const hit = model.positionAndNormalFromPoint(event.clientX, event.clientY)?.position;
  if (!hit) return;
  const { x, y, z } = hit;
  if (y > 1.78 && z > .36) selectEquipment('controls');
  else if (y > 1.55) selectEquipment('filter');
  else if (x > .45 && y > .35 && y < 1.45) selectEquipment('water');
  else if (y > .9 && y < 1.55) selectEquipment('coil');
  else if (x < -.36 && y < .68 && y > .24) selectEquipment('drain');
  else if (y < .74 && y > .24 && Math.abs(x) < .43) selectEquipment('fan');
}

systemFilter.addEventListener('change', renderProjects);
deliveryFilter.addEventListener('change', renderProjects);
byId('clear-filters').addEventListener('click', clearFilters);
document.querySelector('[data-reset-filters]').addEventListener('click', clearFilters);

document.addEventListener('click', event => {
  const target = event.target.closest('[data-component],[data-project],[data-qualification],[data-print],[data-explore],.close-dialog');
  if (!target) return;
  if (target.matches('[data-component]')) selectEquipment(target.dataset.component);
  if (target.matches('[data-project]')) showProject(projects.find(project => project.id === target.dataset.project), target);
  if (target.matches('[data-qualification]')) showPack(projects.find(project => project.id === target.dataset.qualification), target);
  if (target.matches('[data-print]')) window.print();
  if (target.matches('[data-explore],.close-dialog')) dialog.close();
});
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => dialogOpener?.focus({ preventScroll: true }));

model.addEventListener('load', () => { viewStatus.textContent = '3D model ready'; });
model.addEventListener('error', () => {
  viewStatus.textContent = '3D unavailable · use the component list';
  model.classList.add('viewer-fallback');
});
model.addEventListener('pointerdown', event => { pointerStart = { x: event.clientX, y: event.clientY }; });
model.addEventListener('pointercancel', () => { pointerStart = null; });
model.addEventListener('click', selectBySurface);
byId('reset-view').addEventListener('click', () => {
  model.cameraOrbit = '26deg 70deg 105%';
  model.cameraTarget = 'auto auto auto';
  model.fieldOfView = '30deg';
  model.jumpCameraToGoal?.();
  selectEquipment('coil');
});

renderProjects();
selectEquipment('coil');
