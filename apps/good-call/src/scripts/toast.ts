// A short message that slides in at the foot of the page and leaves by itself.
// It sits in an aria-live region (Base.astro), so screen readers hear it too.

const holder = document.querySelector<HTMLElement>('[data-toasts]');

export function toast(title: string, detail = '', mark = '✓') {
  if (!holder) return;
  const item = document.createElement('div');
  item.className = 'toast';
  item.innerHTML = '<span class="toast-icon" aria-hidden="true"></span><span><b></b><small></small></span>';
  item.querySelector('.toast-icon')!.textContent = mark;
  item.querySelector('b')!.textContent = title;
  if (detail) item.querySelector('small')!.textContent = detail;
  else item.querySelector('small')!.remove();
  holder.append(item);
  setTimeout(() => item.classList.add('leaving'), 4200);
  setTimeout(() => item.remove(), 4800);
}
