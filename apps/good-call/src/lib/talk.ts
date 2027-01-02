// "Talk about it at home": one open question per module, for parents and carers, in
// the groups that follow the RSE guidance. Shown on /parents/. Each asks for the
// young person's view, not a confession, and works whether or not they did the module.

export const talk: Record<string, string> = {
  'consent/touch': 'Who gets to decide whether you hug someone hello? What would you do if a relative wanted a hug and you didn\'t?',
  'consent/asking': 'Why do you think people guess what someone wants, instead of asking? What would a simple question sound like?',
  'consent/choice': 'Is saying yes once the same as saying yes every time? Why not?',
  'consent/pressure': 'What does pressure sound like, when it isn\'t shouting? What could someone say back?',
  'consent/alcohol': 'If a friend had drunk too much at a party, what would you want someone to do?',
  'consent/sex': 'How would someone know their partner really wants to, and not just going along with it?',
  'consent/health': 'Where could someone get free, confidential sexual health advice near here?',
  'consent/family': 'Who could a young person go to if their family was pressuring them into something they didn\'t want?',

  'dating/messages': 'How can you tell when someone isn\'t interested in a message? What\'s a kind way to take a no?',
  'dating/dates': 'What would you check before meeting someone from an app?',
  'dating/control': 'When does caring about where somebody is turn into checking up on them?',
  'dating/endings': 'What\'s the kindest way to end a relationship? What would make it worse?',

  'online/privacy': 'If a friend sent you a photo of someone else, what would make it OK, or not OK, to pass it on?',
  'online/location': 'Who can see where you are on your apps right now? Is that who you want?',
  'online/nudes': 'What do you think the law says about nudes under 18? Would you know where to get one taken down?',
  'online/feeds': 'Which accounts make you feel better after scrolling, and which make you feel worse?',
  'online/fakes': 'Could you tell if a video or voice note was fake? What would you look for?',
  'online/accounts': 'If you lost your phone tonight, what would you be locked out of? How would you get back in?',

  'respect/harassment': 'When does a comment about how someone looks stop being a compliment?',
  'respect/bullying': 'If it happened to a friend, who here would you want them to tell, and why that person?',
  'respect/mates': 'If a friend made a nasty comment about someone, what could you say that you would actually say?',

  'porn/reality': 'Where do people your age get their ideas about sex from? Which of those would you trust?',
  'porn/habits': 'If someone wanted to cut back on something they watch, what would actually help?',
  'porn/sites': 'Why do you think age checks were brought in? Do they help?',
  'porn/couples': 'If something online was causing problems in a relationship, how could a couple talk about it?',
};

export const talkFor = (set: string, topic: string): string | undefined => talk[`${set}/${topic}`];
