// Builds a URL under the site's base path (/projects/alg-contractors).
// Pass paths that end in a slash for pages, e.g. href('/services/').
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function href(path = '/'): string {
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

// Absolute URL, for canonical and share tags.
export function absolute(path = '/'): string {
  return new URL(href(path), import.meta.env.SITE).toString();
}
