// Articles for Relationships. Facts read from their sources on the day in `checked`.

import type { Article } from './types';

const day = '2026-12-31';

export const relationships: Article[] = [
  {
    id: 'how-long-friendship-takes',
    icon: 'cup',
    title: 'Feeling lonely? Friendship takes more hours than you think',
    summary: 'If a new place still feels lonely after a few weeks, that is normal. One study put it at about 50 hours together to become casual friends.',
    also: 'christmas alone on my own',
    spaces: ['relationships'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'You aren\'t the odd one out',
        text: ['The NHS says people aged 16 to 34 are one of the groups most likely to feel lonely. It often comes with a change: a new school, university, a break-up, a baby, or becoming a carer. Sometimes there is no reason at all.'],
      },
      {
        heading: 'What the hours look like',
        text: ['A researcher at the University of Kansas asked people who had just moved, and new students, how their friendships grew. His estimates were:'],
        list: ['About 50 hours together to go from someone you know to a casual friend.', 'About 90 hours to become a friend.', 'More than 200 hours to become close.'],
      },
      {
        heading: 'What that means for you',
        text: [
          'Time spent working side by side counted for less. Hanging out, joking and playing games counted for more.',
          'So choose something that happens every week with the same people. A club that meets for two hours gets you further than one big party. It is an estimate from a few hundred people in the United States, not a rule, so don\'t count the hours.',
        ],
      },
      {
        heading: 'Small steps',
        dos: [
          'Message one person you have lost touch with. Most people love hearing from someone.',
          'Invite someone to a thing you were going to do anyway.',
          'Meet new people somewhere public.',
          'Tell someone you trust how you have been feeling.',
        ],
        donts: ['Don\'t measure your life against what other people post. They mostly share the good bits.', 'Don\'t take one "no" as the final answer. People get busy.'],
      },
      {
        heading: 'If it won\'t lift',
        text: ['Loneliness that lasts can affect your health, so it is worth telling a doctor. Samaritans are there day or night on 116 123. If you are under 19, Childline is on 0800 1111. Both are free.'],
      },
    ],
    sources: [
      { name: 'NHS: Loneliness', url: 'https://www.nhs.uk/every-mind-matters/lifes-challenges/loneliness/' },
      { name: 'University of Kansas: How many hours it takes to make a friend', url: 'https://news.ku.edu/news/article/2018/03/06/study-reveals-number-hours-it-takes-make-friend' },
      { name: 'Childline', url: 'https://www.childline.org.uk/' },
    ],
  },
  {
    id: 'saying-sorry',
    icon: 'mend',
    title: 'How to say sorry so that it lands',
    summary: 'The part that matters most is the shortest: "It was my fault." The next is offering to put it right.',
    spaces: ['relationships'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What researchers found',
        text: [
          'A study in the United States showed 755 people different apologies and asked how good each one was. The best had more of these six parts, and some counted for more than others.',
        ],
        list: [
          'Most important: saying it was your fault.',
          'Next: offering to put it right.',
          'Then: saying you regret it, explaining what went wrong, and saying you won\'t do it again.',
          'Least important: asking to be forgiven.',
        ],
      },
      {
        heading: 'Hear the difference',
        list: ['"I am sorry if you were upset" puts it on them.', '"I am sorry, but I was tired" takes it back.', '"I told someone your secret. That was wrong, and it was my fault. I have asked them not to pass it on." This one owns it, and does something.'],
      },
      {
        heading: 'Before you say it',
        dos: ['Say what you did, in plain words.', 'Offer one real thing you can do about it.', 'Give them time. They may still be angry, and that is allowed.'],
        donts: ['Don\'t explain first. It sounds like an excuse.', 'Don\'t ask "Are we OK now?" straight away.'],
      },
      {
        heading: 'Two things to know',
        text: [
          'In the study, people read about an apology for a mistake at work. Real life has history, faces and voices in it, so use this as a guide.',
          'And an apology isn\'t a reset button. If someone hurts you, says sorry and does it again, look at what they do, not what they say. The National Domestic Abuse Helpline is free, day or night, on 0808 2000 247.',
        ],
      },
    ],
    sources: [
      { name: 'Ohio State University: The 6 elements of an effective apology', url: 'https://news.osu.edu/the-6-elements-of-an-effective-apology-according-to-science/' },
      { name: 'National Domestic Abuse Helpline', url: 'https://www.nationaldahelpline.org.uk/' },
    ],
    game: 'signals',
  },
  {
    id: 'sharing-your-location',
    icon: 'pin',
    title: 'Sharing your location: a five-minute check',
    summary: 'Your phone may be telling more people where you are than you realise. Check who can see it, and switch off what you don\'t need.',
    spaces: ['relationships'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Why it matters',
        text: ['One pin on a map says little. The same places at the same times build a pattern: where you live, where you study, and when you are out. Childnet suggests asking yourself one question. Do I really want everyone to know this?'],
      },
      {
        heading: 'The check',
        list: [
          'Open your phone settings and find the list of apps that can use your location.',
          'Set each one to never, or only while you are using it.',
          'If an app only needs your area, such as the weather, turn off precise location.',
          'In each app with friends on it, look at who can see you on the map.',
          'Look at the last few things you posted. Do any show where you were at that moment?',
        ],
      },
      {
        heading: 'With a partner or friends',
        text: ['Sharing can be handy, and it can be a way to look after each other on a night out. It should be easy to stop. If someone gets angry when you turn it off, checks where you are all the time, or asks you to prove it, that is control, not care.'],
      },
      {
        heading: 'Good habits',
        dos: ['Post about a place after you have left it.', 'Ask before you tag a friend, or show their home.', 'Use your real age on apps. Some switch location off for under-18s.'],
        donts: ['Don\'t leave sharing on for someone you no longer trust.', 'Don\'t share where you are with people you only know online.'],
      },
      {
        heading: 'If someone is tracking you',
        text: ['If you feel unsafe, think before you switch it off, because they may notice. Get advice first. The National Domestic Abuse Helpline is on 0808 2000 247, and Childline is on 0800 1111. In an emergency, call 999.'],
      },
    ],
    sources: [
      { name: 'ICO: Location settings', url: 'https://ico.org.uk/switched-on-to-privacy/choosing-settings/location-settings/' },
      { name: 'Childnet: Location services', url: 'https://www.childnet.com/?p=160' },
      { name: 'National Domestic Abuse Helpline', url: 'https://www.nationaldahelpline.org.uk/' },
    ],
    module: 'online/location',
    game: 'signals',
  },
  {
    id: 'social-media-under-16',
    icon: 'shout',
    title: 'Social media and under-16s: what the draft rules would change',
    summary: 'The government wants social media accounts to be for people aged 16 and over from 26 May 2027. Parliament hasn\'t approved it yet.',
    spaces: ['relationships', 'parenting'],
    minAge: 13,
    published: '2026-12-30',
    checked: '2026-12-30',
    parts: [
      {
        heading: 'Where it has got to',
        text: [
          'Draft rules were put before Parliament on 8 December 2026. They still need to be approved. If they are, services will have to be ready by 26 May 2027.',
          'The duty is on the companies. They would have to check ages in a way that works, and take reasonable steps to stop people getting round it.',
        ],
      },
      {
        heading: 'What would be covered',
        text: [
          'It depends on how a service works, such as whether it has an endless feed. Ofcom, the regulator, is due to publish the list in May 2027.',
          'Services mainly for messaging, calls, playing games, listening to audio, maps, or buying and selling wouldn\'t be included. Educational and health services would be left out too.',
          'The government has said more rules will follow on livestreaming and on strangers contacting children.',
        ],
      },
      {
        heading: 'If you are under 16',
        list: [
          'Save photos and messages you want to keep, in good time.',
          'Swap numbers with friends you know in real life but only talk to in an app.',
          'Think about what you use it for, and where else you could get that.',
          'If something bad happens online, you can still tell someone. You won\'t be in trouble for asking for help. Childline is free on 0800 1111.',
        ],
      },
      {
        heading: 'If you are a parent',
        dos: ['Ask what they would miss, and listen to the answer.', 'Plan the change together, before the date.'],
        donts: ['Don\'t treat it as a punishment.', 'Don\'t assume every risk goes away. Games and messages aren\'t covered.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Raising the age of access to social media, explanatory memorandum', url: 'https://www.gov.uk/government/publications/raising-the-age-of-access-to-social-media-explanatory-memorandum' },
      { name: 'CMS: Under 16s to be banned from social media from May 2027', url: 'https://cms.law/en/gbr/legal-updates/under-16s-to-be-banned-from-social-media-from-may-2027' },
      { name: 'Childline', url: 'https://www.childline.org.uk/' },
    ],
    module: 'online/feeds',
  },
  {
    id: 'chatbots-as-company',
    icon: 'hello',
    title: 'Chatbots as company: what the research found',
    summary: 'Most children in the UK have used an AI chatbot. A smaller number use one for company. Here is how to think about it, and how to talk about it.',
    spaces: ['relationships', 'parenting'],
    minAge: 13,
    published: '2026-12-30',
    checked: '2026-12-30',
    parts: [
      {
        heading: 'What Ofcom found in 2026',
        list: [
          '81% of 8 to 17-year-olds had used an AI chatbot in the last six months, compared with 64% of adults.',
          'Around half of the children who use one do so for schoolwork.',
          '9% of children who use one have turned to it for company or someone to talk to.',
          'Of those who use one for advice or to talk, three in ten said it was because it is always there, or quicker to reply than friends.',
        ],
      },
      {
        heading: 'Good to know',
        text: [
          'A chatbot is built to sound like a person, but nobody is there. It can be wrong and still sound sure. Ofcom found that the longer adults use one, the more human it can seem.',
          'What you type may be kept. Leave out names, addresses, your school and anything you wouldn\'t want repeated.',
        ],
      },
      {
        heading: 'A check for yourself',
        list: [
          'Have I told a person about this too?',
          'Do I feel better afterwards, or more alone?',
          'Would I act on this advice if a stranger had said it?',
        ],
      },
      {
        heading: 'If you are talking to a child about it',
        dos: ['Ask them to show you how they use it.', 'Ask what it does well, before what worries you.'],
        donts: ['Don\'t laugh at them for liking it.', 'Don\'t read their chats in secret, unless you believe they are in danger.'],
      },
      {
        heading: 'If things feel heavy',
        text: ['Talk to a person. Childline is free for under-19s on 0800 1111. Samaritans are free for anyone on 116 123, day or night.'],
      },
    ],
    sources: [
      { name: 'Ofcom: Eight in 10 UK children now using AI chatbots', url: 'https://www.ofcom.org.uk/online-safety/protecting-children/eight-in-10-uk-children-now-using-ai-chatbots-vs.-two-thirds-of-adults' },
      { name: 'Childline', url: 'https://www.childline.org.uk/' },
      { name: 'Samaritans', url: 'https://www.samaritans.org/' },
    ],
    module: 'online/fakes',
  },
  {
    id: 'what-helps-with-bullying',
    icon: 'group',
    title: 'Being bullied? What helped the people it happened to',
    summary: 'Thousands of bullied pupils were asked what worked. Telling someone helped more often than telling the bullies to stop. Friends helped more by keeping them company than by stepping in.',
    spaces: ['relationships', 'wellbeing'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'It is not only you',
        text: ['In England in 2025, about one in five pupils in years 7 to 13 said they had been bullied in the past year. The reason they gave most often was how they look. About one in four didn\'t know why.', 'It isn\'t your fault, and you don\'t have to earn the right to be left alone.'],
      },
      {
        heading: 'What they said helped',
        text: ['A survey in the United States asked almost 3,000 pupils who were bullied often what they had tried, and what happened next.'],
        list: ['Telling an adult at home: better for 37 in 100, worse for 16.', 'Telling a friend: better for 36 in 100, worse for 15.', 'Telling an adult at school: better for 38 in 100, worse for 27.', 'Telling the bullies to stop: better for 22 in 100, worse for 32.'],
        after: 'Nothing works every time. If the first person you tell doesn\'t help, tell another one.',
      },
      {
        heading: 'What to say',
        text: ['Try: "I\'m being bullied, and I need help to make it stop." Then show them a list of what happened, when, and who saw it. Keep any messages.', 'Ask what they will do next, and when you will talk again.'],
      },
      {
        heading: 'If it is someone else',
        text: ['You don\'t have to be brave in front of everyone. The bullied pupils said that people who spent time with them, listened, or helped them to tell an adult did more good than people who took on the bullies.', 'Sit with them. Send a message that evening. Go with them to tell someone.'],
      },
      {
        heading: 'Who to call',
        text: ['In the UK, Childline is free on 0800 1111, day or night, for anyone under 19. If someone is hurting you, or you are in danger now, call 999. In other countries, ask your school or look for your national child helpline.'],
      },
    ],
    sources: [
      { name: 'Department for Education: National behaviour survey, 2024 to 2025', url: 'https://assets.publishing.service.gov.uk/media/691dd17a513046b952c50093/National_behaviour_suvery_report_2024_to_2025.pdf' },
      { name: 'Davis and Nixon: What students say about bullying', url: 'https://ascd.org/el/articles/what-students-say-about-bullying' },
      { name: 'GOV.UK: Bullying at school', url: 'https://www.gov.uk/bullying-at-school/reporting-bullying' },
    ],
    module: 'respect/bullying',
  },
  {
    id: 'love-or-control',
    icon: 'eye',
    title: 'Is it love, or is it control? The signs, and who can help',
    summary: 'Control rarely starts with shouting. It often starts with somebody who wants to know where you are. Here is what to look for, in yours or in a friend\'s.',
    also: 'domestic abuse controlling boyfriend girlfriend toxic relationship red flags coercive',
    spaces: ['relationships', 'wellbeing'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Why it is hard to see',
        text: ['At the start it can feel like being loved a lot. Somebody messages all day, wants all of your time, and worries when you are out. Each thing is small, and each has a reason.', 'So don\'t judge one evening. Look at the last three months. Do you have more people in your life, or fewer? Do you feel freer, or more careful?'],
      },
      {
        heading: 'What to look for',
        list: ['They come between you and your friends or family.', 'They read your messages, or want to know where you are all the time.', 'They decide what you wear, where you go or how you spend your money.', 'They put you down, then say that you can\'t take a joke.', 'They blame you when they lose their temper.', 'You are careful about what you say, so that they don\'t get angry.'],
        after: 'It doesn\'t have to include hitting. It can happen to anyone, at any age, in any kind of relationship.',
      },
      {
        heading: 'What the law says',
        text: ['In England and Wales, controlling a partner, an ex or somebody in your family again and again can be a crime when it has a serious effect on them. Courts look at the pattern, and not only at one day.', 'If you are worried about somebody\'s past, you can ask the police whether they have been abusive before. You can ask about a friend\'s partner too.'],
      },
      {
        heading: 'If it is you',
        dos: ['Tell one person who isn\'t part of it.', 'Ring a helpline. You don\'t have to be sure, and you don\'t have to leave first.', 'Use a phone that they don\'t check. They may be able to see what you have looked at on yours.', 'Call 999 if you are in danger. If you can\'t speak, press 55 on a mobile when you are asked.'],
        donts: ['Think that it is your fault. It isn\'t.', 'Tell them that you are going, if you are afraid of what they will do. Talk to a helpline first.'],
      },
      {
        heading: 'If it is a friend',
        text: ['Say what you have noticed, and not what you think of their partner. "You never come out now, and I miss you" is easier to hear than "He is awful." Keep asking them to things. If they ever want to leave, they will need somebody who is still there.'],
      },
      {
        heading: 'Who to ring',
        list: ['Under 19: Childline, on 0800 1111.', 'Women in England: the National Domestic Abuse Helpline, on 0808 2000 247, day and night.', 'Men: the Men\'s Advice Line, on 0808 801 0327.', 'LGBT+ people: Galop, on 0800 999 5428.', 'Worried about how you treat somebody? The Respect Phoneline, on 0808 802 4040.'],
        after: 'Scotland, Wales and Northern Ireland have their own free lines. GOV.UK lists them all on one page.',
      },
    ],
    sources: [
      { name: 'GOV.UK: Domestic abuse, and how to get help', url: 'https://www.gov.uk/guidance/domestic-abuse-how-to-get-help' },
      { name: 'NHS: Domestic violence and abuse', url: 'https://www.nhs.uk/live-well/getting-help-for-domestic-violence/' },
      { name: 'Crown Prosecution Service: Controlling or coercive behaviour', url: 'https://www.cps.gov.uk/prosecution-guidance/controlling-or-coercive-behaviour-intimate-or-family-relationship' },
    ],
    module: 'dating/control',
  },
  {
    id: 'after-a-break-up',
    icon: 'heart',
    title: 'After a break-up: how to get through the first two weeks',
    summary: 'It can feel like being ill, and it does pass. Here is what to do with the evenings, the photos and the urge to look at their page.',
    also: 'heartbreak broken heart ex dumped split up getting over moving on',
    spaces: ['relationships', 'wellbeing'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'The first day',
        list: ['Tell one person. You don\'t have to tell everybody yet.', 'Eat something, even if it is toast.', 'Don\'t write to your ex tonight. Write it in your notes, and read it again on Sunday.'],
      },
      {
        heading: 'Their page',
        text: ['A study of 464 people found that those who kept looking at an ex\'s page were more upset, and missed them more. It can\'t prove that looking made it worse, since people who are more upset may look more. It is still a good reason to make looking hard.', 'Mute them, or unfollow them for now. You can undo it one day. Put the photos in a folder that you don\'t open, and ask a friend to keep it for you if you need to.'],
      },
      {
        heading: 'The evenings',
        text: ['The hard part is often the time when you used to talk. Put something else there, and decide it in the morning: a walk, a game with a friend, cooking something that takes an hour. It doesn\'t have to be fun. It only has to be there.'],
      },
      {
        heading: 'What helps, and what doesn\'t',
        dos: ['Sleep and eat at your usual times.', 'See people who knew you before.', 'Do one thing that you stopped doing while you were together.', 'Let yourself cry, and then have a shower.'],
        donts: ['Ask friends to report what your ex is doing.', 'Drink to get through the evening. It can make you feel lower.', 'Post things that are only meant for them.'],
      },
      {
        heading: 'If you ended it',
        text: ['You can be sure, and still be sad. You can miss somebody without having made a mistake. If you both want to be friends one day, leave it for a while first. It is hard to change that quickly.'],
      },
      {
        heading: 'When to ask for help',
        text: ['If you have felt low most of the time for more than two weeks, see a doctor. If you can\'t cope tonight, Samaritans are on 116 123, day and night. Under 19? Childline is on 0800 1111. Both are free.', 'If your ex won\'t leave you alone, or frightens you, that isn\'t heartbreak. Tell somebody, and call 999 if you are in danger.'],
      },
    ],
    sources: [
      { name: 'Marshall (2012), a study of looking at an ex\'s page', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3472530/' },
      { name: 'NHS: Loneliness', url: 'https://www.nhs.uk/every-mind-matters/lifes-challenges/loneliness/' },
      { name: 'NHS: Feeling lonely, and when to get help', url: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/feeling-lonely/' },
    ],
    module: 'dating/endings',
  },
  {
    id: 'family-in-prison',
    icon: 'mail',
    title: 'When somebody in your family is in prison',
    summary: 'It isn\'t your fault, and you don\'t have to explain it to anybody. How to stay in touch, what a visit is like, and who you can talk to.',
    also: 'dad mum parent brother sister jail prisoner inmate sentence visiting visit inside',
    spaces: ['relationships', 'wellbeing'],
    minAge: 13,
    quiet: true,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'What you feel is fine',
        text: ['You didn\'t do it. You can be angry with somebody and miss them on the same day. You might be embarrassed, or relieved. None of that makes you a bad person.'],
      },
      {
        heading: 'What to tell people',
        text: ['It\'s your news. You can say nothing, or, "He isn\'t living with us at the moment." Tell one adult at school whom you trust, so that somebody understands when you have a bad day, or miss a lesson for a visit.'],
      },
      {
        heading: 'Staying in touch',
        list: ['Letters: usually as many as you like. Put their prisoner number on the envelope. Staff check most letters.', 'Phone calls: they have to call you, and your number has to be on their list first.', 'Video calls: ask if the prison has them. An adult has to set it up, and up to three more people can join.'],
      },
      {
        heading: 'Going to see them',
        text: ['They put you on their list first, which can take two weeks. Then an adult books it on GOV.UK, and needs your date of birth. Ask the prison about family days, which are made for children and families. If money is tight, there may be help with the cost of getting there.'],
      },
      {
        heading: 'You can say no',
        text: ['You don\'t have to visit, or pick up. You can change your mind later. If somebody in prison contacts you and you don\'t want them to, the Unwanted Prisoner Contact Service can stop it.'],
      },
      {
        heading: 'Somebody to talk to',
        list: ['England and Wales: Prisoners\' Families Helpline, free, on 0808 808 2003.', 'Scotland: Families Outside, on 0800 254 0088.', 'Under 19, anywhere in the UK: Childline, free at any hour, on 0800 1111.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Support for families of prisoners', url: 'https://www.gov.uk/support-for-families-friends-of-prisoners' },
      { name: 'GOV.UK: Staying in touch', url: 'https://www.gov.uk/staying-in-touch-with-someone-in-prison' },
      { name: 'GOV.UK: Visiting', url: 'https://www.gov.uk/prison-visits' },
      { name: 'Prisoners\' Families Helpline', url: 'https://www.prisonersfamilies.org/' },
    ],
    module: 'talking/separation',
  },
];
