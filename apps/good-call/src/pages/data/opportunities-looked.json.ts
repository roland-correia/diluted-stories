// Which openings have been looked for on LinkedIn, and when, so the finder never asks twice
// (finder/linkedin.ts). It reads this back before each run.
import looked from '../../data/opportunities-looked.json';

export const GET = () => new Response(JSON.stringify(looked), { headers: { 'content-type': 'application/json' } });
