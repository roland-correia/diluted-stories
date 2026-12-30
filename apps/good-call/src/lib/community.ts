// The community: what it is for, its rules, and how it is looked after. Shared by the
// website, the app and the server (platform/good-call/server/src/community/).
//
// Adults only for now. It is text only: no photos, links, files or private messages.
// The public website shows the rules and the filter, and says plainly that it is not
// open yet, until PUBLIC_COMMUNITY_API points at a server with people to look after it.

export const COMMUNITY_AGE = 18;
/** The spaces with a community: the same ones that list the channel in src/lib/spaces.ts. */
export const COMMUNITY_SPACES = ['money', 'work', 'parenting'] as const;

export const rules: { title: string; text: string }[] = [
  { title: 'Tell your own story', text: 'Talk about what happened to you and how it felt. For anyone else, say "my son" or "my manager", never a name.' },
  { title: 'Stay anonymous', text: 'You get a made-up name, such as Quiet Otter. Do not share your real name, school, workplace, address, number or username.' },
  { title: 'Be kind, even when you disagree', text: 'Disagree with the idea, not the person. Everyone here is trying.' },
  { title: 'No foul or hateful language', text: 'No insults about race, religion, disability, sex, sexuality, gender or age. Not as a joke either.' },
  { title: 'Share what helped, not instructions', text: '"This worked for us" is welcome. For health, law and money, point people to a professional.' },
  { title: 'No selling, links or private chats', text: 'Nobody should ask you for money, or to talk somewhere else. If they do, report it.' },
  { title: 'Words only', text: 'No photos, videos, voice notes or files.' },
];

export const care: { title: string; text: string }[] = [
  { title: 'Before you send it', text: 'A filter looks for names, contact details, links and foul language, and shows you what to change.' },
  { title: 'Before it appears', text: 'A person reads every post. The filter is not perfect, so we do not rely on it alone.' },
  { title: 'After it appears', text: 'Anyone can report a post. A reported post is hidden straight away until a person has looked at it.' },
  { title: 'If you change your mind', text: 'You can delete anything you have posted, at any time.' },
];

/** Something to start with, for each community. */
export const starters: Partial<Record<string, string[]>> = {
  money: ['What made you believe it at the time?', 'Who did you tell first, and what did they say?', 'What do you do differently now?'],
  work: ['What helped after being turned down?', 'How did you ask for an adjustment?', 'What do you wish you had known in your first week?'],
  parenting: ['What was the hardest part of this week?', 'What is something nobody warned you about?', 'What small thing made a bad day better?'],
};

export const REPORT_REASONS = {
  person: 'It names or points to a real person',
  unkind: 'It is unkind, hateful or foul',
  danger: 'Someone may be in danger',
  selling: 'It is selling something or asking for money',
  other: 'Something else',
} as const;
export type ReportReason = keyof typeof REPORT_REASONS;

const FIRST = 'Quiet Brave Gentle Bright Calm Clever Curious Early Fair Golden Happy Honest Kind Lucky Merry Mighty Patient Plucky Quick Silver Steady Sunny Tidy Warm Wise'.split(' ');
const SECOND = 'Otter Robin Badger Heron Hare Wren Fox Owl Puffin Hedgehog Kestrel Swift Dormouse Squirrel Lapwing Curlew Beaver Finch Marten Newt Osprey Plover Seal Starling Stoat'.split(' ');
/** A made-up name from two numbers: "Quiet Otter 47". Says nothing about the person. */
export const aliasFrom = (a: number, b: number, n: number): string => `${FIRST[a % FIRST.length]} ${SECOND[b % SECOND.length]} ${10 + (n % 90)}`;
