// "Talk about it at home": one open question per module, for parents and carers, in
// the courses that follow the RSE guidance. Shown on /parents/. Each asks for the
// young person's view, not a confession, and works whether or not they did the module.

export const talk: Record<string, string> = {
  'consent/touch': 'Who gets to decide whether you hug someone hello? What would you do if a relative wanted a hug and you didn\'t?',
  'consent/privacy': 'If a friend sent you a photo of someone else, what would make it OK, or not OK, to pass it on?',
  'consent/texting': 'How can you tell when someone isn\'t interested in a message? What\'s a kind way to take a no?',
  'consent/pressure': 'What does pressure sound like, when it isn\'t shouting? What could someone say back?',
  'consent/nights': 'If a friend had drunk too much at a party, what would you want someone to do?',
  'consent/intimacy': 'How would someone know their partner really wants to, and not just going along with it?',
  'consent/yourself': 'What do you think porn gets wrong about real relationships?',
  'consent/relationships': 'If something online was causing problems in a relationship, how could a couple talk about it?',
  'consent/family': 'Who could a young person go to if their family was pressuring them into something they didn\'t want?',

  'respect-first/signals': 'Why do you think people guess what someone wants, instead of asking? What would a simple question sound like?',
  'respect-first/consent': 'Is saying yes once the same as saying yes every time? Why not?',
  'respect-first/people': 'When does a comment about how someone looks stop being a compliment?',
  'respect-first/porn': 'Where do people your age get their ideas about sex from? Which of those would you trust?',
  'respect-first/habit': 'If someone wanted to cut back on something they watch, what would actually help?',

  'online/apps': 'What would you check before meeting someone from an app?',
  'online/snap': 'Who can see where you are on your apps right now? Is that who you want?',
  'online/nudes': 'If someone was being threatened with a photo, what should they do first?',
  'online/adult-sites': 'Why do you think age checks were brought in? Do they help?',
  'online/hooking-up': 'Where could someone get free, confidential sexual health advice near here?',
  'online/feeds': 'Which accounts make you feel better after scrolling, and which make you feel worse?',

  'online-teen/chat': 'What happens in your group chats when someone gets picked on? What would make it easier to step in?',
  'online-teen/nudes': 'What do you think the law says about nudes under 18? Would you know where to get one taken down?',
  'online-teen/scams': 'Have you seen a message that tried to rush you into clicking something? How did you know?',
  'online-teen/ai': 'Could you tell if a video or voice note was fake? What would you look for?',
  'online-teen/strangers': 'What would make you suspicious of someone you only know online, however nice they seemed?',
  'online-teen/feeds': 'What helps you put your phone down at night? Is there anything that would make it easier?',
  'online-teen/exploitation': 'If someone offered easy money or expensive gifts, what might they want in return?',
};

export const talkFor = (set: string, topic: string): string | undefined => talk[`${set}/${topic}`];
