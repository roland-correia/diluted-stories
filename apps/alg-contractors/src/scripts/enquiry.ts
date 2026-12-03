// Turns the form into a ready-to-send WhatsApp or email message. Nothing is sent
// or saved by this website: the visitor sends it from their own app.

const form = document.querySelector<HTMLFormElement>('#enquiry');

if (form) {
  form.hidden = false;

  // Links such as /contact/?service=Metal%20roofing pre-select that service.
  const wanted = new URLSearchParams(location.search).get('service');
  const select = form.querySelector<HTMLSelectElement>('select[name="service"]');
  if (wanted && select && [...select.options].some((option) => option.value === wanted)) select.value = wanted;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? '').trim();

    const lines = [
      `Hello, my name is ${value('name')}.`,
      `I need: ${value('service')}.`,
      value('postcode') && `Postcode: ${value('postcode')}`,
      value('phone') && `Phone: ${value('phone')}`,
      value('details') && `Details: ${value('details')}`,
    ].filter(Boolean);
    const message = lines.join('\n');

    const via = (event as SubmitEvent).submitter?.getAttribute('value');
    if (via === 'email') {
      const subject = encodeURIComponent(`Visit request: ${value('service')}`);
      location.href = `mailto:${form.dataset.email}?subject=${subject}&body=${encodeURIComponent(message)}`;
    } else {
      window.open(`https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    }
  });
}

// Keeps this file’s names to itself.
export {};
