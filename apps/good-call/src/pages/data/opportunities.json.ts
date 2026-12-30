// The opportunities as data, for the app: it reads this so its list stays current between
// updates (platform/good-call/app/src/opportunities.ts). The same list as the website's pages.
import { current } from '../../lib/opportunities';

export const GET = () => new Response(JSON.stringify({ version: 1, opportunities: current() }), { headers: { 'content-type': 'application/json' } });
