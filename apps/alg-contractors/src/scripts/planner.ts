// The project planner: builds a checklist from the ticked boxes and turns it into
// a ready-to-send WhatsApp or email message. Nothing is sent or saved by the site.

const form = document.querySelector<HTMLFormElement>('#planner-form');
const list = document.querySelector<HTMLUListElement>('#planner-list');

if (form && list) {
  form.hidden = false;

  const chosen = () => {
    const data = new FormData(form);
    return {
      kind: String(data.get('kind') ?? ''),
      work: data.getAll('work').map(String),
      extra: data.getAll('extra').map(String),
      postcode: String(data.get('postcode') ?? '').trim(),
    };
  };

  const render = () => {
    const { kind, work, extra } = chosen();
    const items = ['A few photos of the space as it is now', 'Your postcode and how to get in', 'When you would like to start, and a budget range'];
    if (work.includes('Roofing')) items.push('Photos of the roof, and where any leak shows inside', 'The roof’s age and past repairs, if you know them');
    if (work.includes('Refurbishment') || work.includes('Renovation')) items.push('A list of the rooms involved and what must stay');
    if (work.includes('Design and new building work')) items.push('Any drawings you already have, and examples you like');
    if (kind === 'Flat') items.push('Your lease: the freeholder’s consent may be needed');
    if (kind === 'Commercial building') items.push('Opening hours, access rules and any landlord consent');
    if (extra.includes('structure')) items.push('Structural calculations and Building Regulations approval are likely');
    if (extra.includes('outside')) items.push('Check whether planning permission is needed');
    if (extra.includes('shared')) items.push('A party wall notice to your neighbour may be needed');
    if (extra.includes('listed')) items.push('Ask the council about listed building or conservation rules');
    list.replaceChildren(
      ...items.map((text) => {
        const li = document.createElement('li');
        li.textContent = text;
        return li;
      }),
    );
  };

  form.addEventListener('input', render);
  render();

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const { kind, work, extra, postcode } = chosen();
    const notes = extra.map((id) => form.querySelector<HTMLInputElement>(`input[name="extra"][value="${id}"]`)?.dataset.label);
    const message = [
      'Hello, I would like to request a visit.',
      `Building: ${kind}`,
      `Work: ${work.join(', ') || 'Not sure yet'}`,
      notes.length ? `Also: ${notes.join('; ')}` : '',
      postcode ? `Postcode: ${postcode}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    if ((event as SubmitEvent).submitter?.getAttribute('value') === 'email') {
      location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent('Visit request: project brief')}&body=${encodeURIComponent(message)}`;
    } else {
      window.open(`https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    }
  });
}

// Keeps this file’s names to itself.
export {};
