const salesEmail = 'marketing@greencold.co.id';
const form = document.querySelector('#inquiry-form');
const type = document.querySelector('#inquiry-type');
const sector = document.querySelector('#inquiry-sector');
const project = document.querySelector('#inquiry-project');
const status = document.querySelector('#inquiry-status');
const fallback = document.querySelector('#inquiry-copy-fallback');
const params = new URLSearchParams(location.search);

const requestType = params.get('type');
if ([...type.options].some((option) => option.value === requestType)) {
  type.value = requestType;
}
const sectorId = params.get('sector');
if ([...sector.options].some((option) => option.value === sectorId)) {
  sector.value = sectorId;
}
const projectId = params.get('project');
if ([...project.options].some((option) => option.value === projectId)) {
  project.value = projectId;
}

function updateInquiryType() {
  const fullPQ = type.value === 'full-pq';
  const capabilities = type.value === 'capabilities';
  document.querySelector('#inquiry-title').textContent = fullPQ
    ? 'Request Full PQ'
    : capabilities
      ? 'Request Sector Capabilities'
      : 'Project Inquiry';
  document.querySelector('#inquiry-intro').textContent = fullPQ
    ? 'Tell us which package you are evaluating so sales can identify relevant references and discuss document access.'
    : capabilities
      ? 'Select your sector and describe the package. Sales can follow up with matching capabilities and references.'
      : 'Tell us what you are planning so our team can follow up with the right information.';
  sector.required = capabilities;
  document.querySelector('#sector-optional').hidden = capabilities;
  document.querySelector('#pq-note').hidden = !fullPQ;
}
type.addEventListener('change', updateInquiryType);
updateInquiryType();

for (const field of form.querySelectorAll(
  'input[required], textarea[required]',
)) {
  field.addEventListener('input', () => field.setCustomValidity(''));
}

function createDraft() {
  for (const field of form.querySelectorAll(
    'input[required], textarea[required]',
  )) {
    field.setCustomValidity(field.value.trim() ? '' : 'Please enter a value.');
  }
  if (!form.reportValidity()) return null;

  const fields = new FormData(form);
  const message = fields.get('message').trim();
  const fullPQ = type.value === 'full-pq';
  const subject = fullPQ
    ? 'Green Cold website | Full PQ request'
    : type.value === 'capabilities'
      ? 'Green Cold website | Sector capabilities request'
      : 'Green Cold website | Project inquiry';
  const lines = [
    `Name: ${fields.get('name').trim()}`,
    `Work email: ${fields.get('email').trim()}`,
    `Company: ${fields.get('company').trim()}`,
  ];
  if (sector.value)
    lines.push(`Sector: ${sector.selectedOptions[0].textContent.trim()}`);
  if (project.value)
    lines.push(
      `Relevant project: ${project.selectedOptions[0].textContent.trim()}`,
    );
  lines.push('', message);
  return { subject, body: lines.join('\r\n') };
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const draft = createDraft();
  if (!draft) return;
  status.textContent =
    'Send the draft from your email app. If it does not open, use Copy Inquiry.';
  window.location.href = `mailto:${salesEmail}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`;
});

document.querySelector('#copy-inquiry').addEventListener('click', async () => {
  const draft = createDraft();
  if (!draft) return;
  const content = `To: ${salesEmail}\nSubject: ${draft.subject}\n\n${draft.body}`;
  try {
    await navigator.clipboard.writeText(content);
    status.textContent =
      'Inquiry copied. Paste it into an email and send it to sales.';
  } catch {
    fallback.hidden = false;
    const draftField = document.querySelector('#inquiry-draft');
    draftField.value = content;
    draftField.focus();
    draftField.select();
    status.textContent = 'Copy the draft below and send it to sales.';
  }
});
