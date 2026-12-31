// Which scene each question is drawn in (src/lib/scenes.ts).
//
// In order: the question's own `scene:` field in its YAML file, then an entry in
// `byScenario` below, then its module's in `byModule`, then its group's.
// Each is a setting, such as 'cafe', or a setting with a baby in it, 'nursery:baby'.

import { readSpec, type SceneSpec } from './scenes';

const byGroup: Record<string, string> = {
  consent: 'living',
  dating: 'cafe',
  online: 'bedroom',
  respect: 'street',
  porn: 'desk',
  scams: 'desk',
  earning: 'desk',
  budgeting: 'kitchen',
  renting: 'living',
  rights: 'office',
  study: 'desk',
  disability: 'street',
  racism: 'busstop',
  'parent-newborn': 'nursery:baby',
  'parent-baby': 'living:baby',
  'parent-toddler': 'living',
  'parent-preschool': 'living',
  'parent-school': 'kitchen',
  'parent-teen': 'kitchen',
  'parent-adoption': 'living',
  'parent-you': 'kitchen',
  interview: 'meeting',
  administrator: 'office',
  'customer-service': 'shop',
  'work-tests': 'desk',
};

const byModule: Record<string, string> = {
  'consent/touch': 'cafe',
  'consent/asking': 'party',
  'consent/choice': 'living',
  'consent/pressure': 'gym',
  'consent/alcohol': 'bar',
  'consent/sex': 'bedroom',
  'consent/health': 'clinic',
  'consent/family': 'kitchen',
  'dating/messages': 'bedroom',
  'dating/dates': 'cafe',
  'online/privacy': 'living',
  'online/location': 'park',
  'online/nudes': 'bedroom',
  'online/feeds': 'living',
  'online/fakes': 'desk',
  'respect/harassment': 'busstop',
  'respect/mates': 'bar',
  'porn/reality': 'desk',
  'porn/habits': 'bedroom',
  'porn/sites': 'desk',
  'porn/couples': 'living',
  'scams/tricks': 'cafe',
  'scams/messages': 'kitchen',
  'scams/shopping': 'desk',
  'scams/impostors': 'living',
  'scams/help': 'living',
  'earning/riches': 'bedroom',
  'budgeting/planning': 'bedroom',
  'budgeting/borrowing': 'desk',
  'budgeting/debt': 'kitchen',
  'budgeting/saving': 'cafe',
  'renting/finding': 'street',
  'renting/living': 'kitchen',
  'renting/leaving': 'living',
  'rights/pay': 'cafe',
  'rights/hours': 'shop',
  'rights/contracts': 'meeting',
  'study/revision': 'desk',
  'study/focus': 'bedroom',
  'study/exams': 'school',
  'study/ai': 'desk',
  'disability/adjustments': 'school',
  'disability/access': 'street',
  'earning/jobs': 'desk',
  'earning/exploitation': 'street',
  'racism/online': 'desk',
  'racism/everyday': 'busstop',
  'racism/family': 'kitchen',
  'racism/work': 'office',
  'parent-newborn/safety': 'nursery:baby',
  'parent-newborn/bonding': 'living:baby',
  'parent-newborn/care': 'clinic:baby',
  'parent-baby/safety': 'kitchen:baby',
  'parent-baby/connection': 'living:baby',
  'parent-baby/growing': 'park:baby',
  'parent-toddler/safety': 'park',
  'parent-toddler/feelings': 'shop',
  'parent-toddler/growing': 'kitchen',
  'parent-toddler/values': 'nursery',
  'parent-preschool/safety': 'road',
  'parent-preschool/feelings': 'school',
  'parent-preschool/growing': 'bedroom',
  'parent-preschool/values': 'busstop',
  'parent-school/safety': 'living',
  'parent-school/feelings': 'bedroom',
  'parent-school/growing': 'school',
  'parent-school/values': 'kitchen',
  'parent-teen/safety': 'street',
  'parent-teen/feelings': 'bedroom',
  'parent-teen/growing': 'school',
  'parent-teen/values': 'kitchen',
  'parent-adoption/identity': 'living',
  'parent-adoption/belonging': 'bedroom',
  'parent-you/support': 'cafe',
  'parent-you/repair': 'kitchen',
  'interview/opening': 'meeting',
  'interview/examples': 'office',
  'interview/tricky': 'meeting',
  'interview/video': 'desk',
  'administrator/trust': 'office',
  'administrator/priorities': 'desk',
  'administrator/people': 'office',
  'administrator/asking': 'meeting',
  'customer-service/complaints': 'shop',
  'customer-service/pressure': 'shop',
  'work-tests/tests': 'desk',
  'work-tests/style': 'cafe',
  'work-tests/warehouse': 'shop',
  'work-tests/public': 'office',
  'work-tests/in-tray': 'office',
};

const byScenario: Record<string, string> = {
  'consent/offering-help': 'street',
  'consent/stop-means-stop': 'living',
  'consent/forwarded-image': 'desk',
  'consent/group-photo': 'party',
  'consent/told-in-confidence': 'cafe',
  'consent/dance-floor': 'club',
  'consent/staying-over': 'living',
  'consent/the-spare-room': 'living',
  'consent/threes-a-crowd': 'party',
  'consent/both-had-a-few': 'bedroom',
  'consent/the-dare': 'party',
  'consent/the-manager': 'bar',
  'consent/not-like-the-videos': 'bedroom',

  'respect-first/dressed-for-the-night': 'party',
  'respect-first/friendly-barista': 'cafe',
  'respect-first/her-friend-steps-in': 'bar',
  'respect-first/short-replies': 'bedroom',
  'respect-first/the-gym-chat': 'gym',
  'respect-first/not-sure': 'bedroom',
  'respect-first/things-go-quiet': 'bedroom',
  'respect-first/yes-earlier-drunk-now': 'party',
  'respect-first/jokes-at-work': 'office',
  'respect-first/on-the-train': 'train',
  'respect-first/the-group-chat': 'desk',
  'respect-first/its-normal-now': 'living',
  'respect-first/measuring-up': 'bedroom',
  'respect-first/shown-at-lunch': 'school',
  'respect-first/after-a-bad-day': 'desk',
  'respect-first/telling-someone': 'cafe',
  'respect-first/time-to-get-help': 'clinic',

  'racism/on-the-bus': 'train',
  'racism/really-from': 'party',
  'racism/the-hair': 'office',
  'racism/too-dark': 'park',
  'racism/someone-english': 'shop',
  'racism/watch-those-two': 'shop',

  'parent-newborn/sofa-sleep': 'living:baby',
  'parent-newborn/visitors': 'living:baby',
  'parent-newborn/not-just-tired': 'living',
  'parent-newborn/partner-left-out': 'living',
  'parent-newborn/slow-bond': 'nursery:baby',
  'parent-newborn/feeding-comments': 'living',

  'parent-baby/drop-off': 'nursery:baby',
  'parent-baby/stranger-anxiety': 'living',
  'parent-baby/car-seat': 'road:baby',
  'parent-baby/hot-drink': 'living:baby',
  'parent-baby/on-the-move': 'living:baby',
  'parent-baby/the-fall': 'nursery:baby',

  'parent-toddler/monsters': 'bedroom',
  'parent-toddler/button-battery': 'living',

  'parent-preschool/safe-adult': 'shop',
  'parent-preschool/the-sweets': 'shop',

  'parent-school/left-out': 'park',
  'parent-school/first-sleepover': 'living',
  'parent-school/walking-alone': 'road',
  'parent-school/your-child-the-bully': 'school',

  'parent-teen/school-refusal': 'bedroom',
  'parent-teen/new-driver': 'road',
  'parent-teen/search-history': 'desk',
  'parent-teen/the-vape': 'bedroom',
  'parent-teen/shoplifting': 'shop',

  'parent-adoption/not-my-real-mum': 'kitchen',

  'parent-you/co-parenting': 'road',
  'parent-you/comparing': 'living',
  'parent-you/the-mental-load': 'kitchen',

  'administrator/two-deadlines': 'office',

  'customer-service/abusive-caller': 'office',
};

function parse(value: string | undefined): SceneSpec | undefined {
  if (!value) return undefined;
  const spec = readSpec(value);
  if (!spec) throw new Error(`No scene called "${value}" (src/lib/scenes.ts)`);
  return spec;
}

/** The scene for a question, given its id ('consent/hug-hello'), group, module and any `scene:` of its own. */
export function sceneFor(id: string, set: string, module: string, own?: string): SceneSpec {
  return parse(own) ?? parse(byScenario[id]) ?? sceneForModule(set, module);
}

/** The scene for a module's first screen. */
export function sceneForModule(set: string, module: string): SceneSpec {
  return parse(byModule[`${set}/${module}`]) ?? parse(byGroup[set]) ?? { setting: 'living' };
}

/** The same, as written into the page: 'cafe', or 'living:baby'. */
export const specText = (spec: SceneSpec) => (spec.baby ? `${spec.setting}:baby` : spec.setting);
