// Articles for Wellbeing. Facts read from their sources on the day in `checked`.
//
// Everyday skills and how to find help, never a diagnosis or a treatment. Anything about
// self-harm, suicide or eating disorders is left to specialists: these only say who to call.

import type { Article } from './types';

const day = '2026-12-31';

export const wellbeing: Article[] = [
  {
    id: 'teenage-sleep',
    icon: 'moon',
    title: 'Why you\'re wide awake at midnight',
    summary: 'In your teens, your body clock runs late. It isn\'t laziness. Here is what helps, from two NHS sleep clinics.',
    spaces: ['wellbeing', 'parenting'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Your clock has moved',
        text: [
          'From about 13 to 18, most people need 8 to 10 hours a night. Some need a bit less or a bit more.',
          'At the same time, the clock in your body shifts. You start to feel sleepy closer to 11pm or midnight, and school still starts early. So it is hard to get enough, even when you try.',
        ],
      },
      {
        heading: 'Start with the morning',
        text: ['Light tells your body that the day has begun. Open the curtains, or walk part of the way. It makes you sleepier when night comes.', 'At weekends, try to get up within two hours of your school time. A very long lie-in feels great, and makes Sunday night harder.'],
      },
      {
        heading: 'In the evening',
        dos: ['Dim your screens, and put them away an hour before bed.', 'Charge your phone in another room.', 'Do something calm at the same time each night.', 'Write down what is on your mind, and leave it until tomorrow.'],
        donts: ['Don\'t have coffee, cola or energy drinks after lunch.', 'Don\'t do homework in the last hour, if you can help it.', 'Don\'t go to bed hours before you feel sleepy.'],
      },
      {
        heading: 'If you can\'t drop off',
        text: ['Most people take up to half an hour. If you are still awake after that, get up, do something quiet in low light, and go back when you feel sleepy.', 'Try not to be cross with yourself. One bad night is nothing to worry about.'],
      },
      {
        heading: 'When to ask for help',
        text: ['If you are tired most days for weeks, or worry is what keeps you up, talk to a doctor or a school nurse. It is a good reason to go.'],
      },
    ],
    sources: [
      { name: 'Evelina London Children\'s Hospital: How to sleep well for teenagers', url: 'https://www.evelinalondon.nhs.uk/our-services/hospital/sleep-medicine-department/how-to-sleep-well-for-teenagers.aspx' },
      { name: 'Newcastle Hospitals: Sleep in older children and teenagers', url: 'https://www.newcastle-hospitals.nhs.uk/services/sleep-service/paediatric-sleep/sleep-older-children/' },
      { name: 'NHS: How to fall asleep faster and sleep better', url: 'https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/how-to-fall-asleep-faster-and-sleep-better/' },
    ],
    module: 'body/sleep',
  },
  {
    id: 'panic-attacks',
    icon: 'pulse',
    title: 'What a panic attack is, and how to get through one',
    summary: 'Your heart races, you can\'t catch your breath, and it feels as if something terrible is happening. It is frightening, and it passes.',
    spaces: ['wellbeing'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What it feels like',
        text: ['It comes on fast, sometimes for no reason you can see. Your body is getting ready for danger when there isn\'t any.'],
        list: ['A racing heart', 'Shaking, sweating or feeling sick', 'Short of breath, or a tight chest', 'Tingling fingers', 'Feeling unreal, or that you are about to die'],
        after: 'Most last between 5 and 20 minutes. The NHS says that they are frightening, and that they aren\'t dangerous.',
      },
      {
        heading: 'While it is happening',
        list: ['Stay where you are, if it is safe.', 'Breathe slowly and deeply.', 'Tell yourself: this is a panic attack, and it will pass.', 'Look for something calm to think about, or to look at.'],
      },
      {
        heading: 'If it is someone else',
        text: ['Speak quietly, and stay with them. Ask if this has happened before, and what helps. Breathe slowly yourself, so that they can follow you. You don\'t have to say anything clever.'],
      },
      {
        heading: 'If you aren\'t sure that it is panic',
        text: ['Other things can feel the same. If someone has chest pain that doesn\'t go away or spreads, can\'t breathe, or passes out, call 999, or the emergency number where you are.'],
      },
      {
        heading: 'If they keep coming',
        text: ['See a doctor. It is common, and talking therapy helps many people. In England, you can ask for it yourself from 18, and from 16 in some areas. If you are younger, a doctor, a teacher or a school nurse can put you in touch with the right people.'],
      },
    ],
    sources: [
      { name: 'NHS: Panic disorder', url: 'https://www.nhs.uk/mental-health/conditions/panic-disorder/' },
      { name: 'St John Ambulance: Panic attack', url: 'https://www.sja.org.uk/first-aid-advice/panic-attack/' },
      { name: 'NHS: Find talking therapies', url: 'https://www.nhs.uk/nhs-services/mental-health-services/find-nhs-talking-therapies-for-anxiety-and-depression/' },
    ],
    module: 'mind/worry',
  },
  {
    id: 'asking-for-help',
    icon: 'door',
    title: 'Asking for help with your mind: what really happens',
    summary: 'You don\'t need a diagnosis, or the right words. Here is who to ask, what they will want to know, and what to do while you wait.',
    spaces: ['wellbeing'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'If it is urgent',
        text: [
          'If you or someone else is in danger, call 999. In England, Scotland and Wales, you can call 111 and choose the mental health option, at any hour. You can also call Samaritans on 116 123, or text SHOUT to 85258. Childline is on 0800 1111, for anyone under 19.',
          'Somewhere else in the world? findahelpline.com lists free helplines near you.',
        ],
      },
      {
        heading: 'If it isn\'t',
        text: ['You need one person who can put you in touch. It could be a teacher, a school nurse, a youth worker or a doctor. In some areas, you can contact the service yourself.', 'It doesn\'t have to be the person you know best. It has to be someone you can say it to.'],
      },
      {
        heading: 'What to say',
        text: ['Write it down first, and read it out if that is easier. They will want to know three things.'],
        list: ['How you have been feeling', 'How long it has been going on', 'What it stops you from doing'],
        after: '"I haven\'t felt like myself for a month, and I\'ve stopped going out" is plenty.',
      },
      {
        heading: 'Who finds out',
        text: ['What you say is kept private, unless they are worried that you or somebody else isn\'t safe. If you are under 16, a parent may need to agree before you are sent to a service. If you don\'t want your parents to know, tell the doctor that.'],
      },
      {
        heading: 'While you wait',
        text: ['There is often a wait, and it can be a long one. If things get worse, tell the service. That is what they need to hear.', 'Until then, tell a friend, keep doing one thing you enjoy, and use a helpline whenever you want to talk. They aren\'t only for emergencies.'],
      },
    ],
    sources: [
      { name: 'NHS: Where to get mental health support, for children and young people', url: 'https://www.nhs.uk/mental-health/children-and-young-adults/mental-health-support/how-to-get-support/where-to-get-support/' },
      { name: 'NHS: Children and young people\'s mental health services', url: 'https://www.nhs.uk/mental-health/children-and-young-adults/mental-health-support/mental-health-services/' },
      { name: 'NHS: Waiting for mental health support', url: 'https://www.nhs.uk/mental-health/children-and-young-adults/mental-health-support/how-to-get-support/waiting-for-support/' },
      { name: 'Find A Helpline', url: 'https://findahelpline.com/' },
    ],
    module: 'talking/asking',
  },
  {
    id: 'a-friend-who-is-struggling',
    icon: 'cloud',
    title: 'When a friend isn\'t all right',
    summary: 'You can\'t fix it for them, and you don\'t have to. Listening well is a real help. So is knowing when to bring somebody else in.',
    spaces: ['wellbeing', 'relationships'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What you might notice',
        list: ['They stop replying, or stop coming out.', 'They are tearful, angry or worn out.', 'They have gone off things they love.', 'They say that they feel hopeless, trapped or worthless.'],
        after: 'One of these on its own may mean nothing. A change that lasts is worth asking about.',
      },
      {
        heading: 'How to ask',
        text: ['Try "What\'s been going on for you this week?" It is easier to answer than "Are you OK?", which nearly always gets a yes.', 'You won\'t make things worse by asking. If they don\'t want to talk, they still know that you noticed.'],
      },
      {
        heading: 'How to listen',
        dos: ['Put your phone away.', 'Leave gaps. They may be finding the words.', 'Say back what you heard: "So it\'s been worse since the summer?"'],
        donts: ['Don\'t jump in with a plan.', 'Don\'t turn it into a story about you.', 'Don\'t tell them that others have it worse.'],
      },
      {
        heading: 'A promise you shouldn\'t make',
        text: ['If they ask you to keep it secret, say something like "I won\'t tell everyone, but if I\'m scared for you, I\'ll have to tell someone who can help."', 'If they talk about not wanting to be alive, or about hurting themselves, tell an adult you trust today. If they are in danger now, call 999 and stay with them. A friend who is cross with you is still here.'],
      },
      {
        heading: 'Look after yourself too',
        text: ['It is heavy to carry someone else\'s worries. You are allowed to have a night off, and to talk to someone about how it is for you. Samaritans on 116 123 are there for people who are worried about a friend as well.'],
      },
    ],
    sources: [
      { name: 'Samaritans: How to support someone you\'re worried about', url: 'https://www.samaritans.org/how-we-can-help/if-youre-worried-about-someone-else/how-support-someone-youre-worried-about/' },
      { name: 'Samaritans: Looking after yourself', url: 'https://www.samaritans.org/how-we-can-help/if-youre-worried-about-someone-else/how-support-someone-youre-worried-about/looking-after-yourself/' },
    ],
    module: 'talking/friends',
  },
  {
    id: 'health-videos',
    icon: 'phone',
    title: 'That video says you have it. Do you?',
    summary: 'Researchers checked the 100 most-watched ADHD videos on TikTok. Fewer than half of the claims about symptoms matched what doctors use.',
    spaces: ['wellbeing'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What they found',
        text: [
          'Two psychologists marked the videos out of five. Then 843 students marked some of the same ones. The students gave the least reliable videos more than twice the score that the psychologists did.',
          'Most of the people in the videos weren\'t lying. They were talking about their own lives, and didn\'t say that it isn\'t the same for everyone.',
        ],
      },
      {
        heading: 'Why it feels so true',
        text: ['Everybody loses their keys, drifts off in lessons, and puts things off. So a list of everyday things will sound like nearly anybody.', 'Watch one to the end, and you will be shown ten more. Soon it seems to be everywhere.'],
      },
      {
        heading: 'It might still be right',
        text: ['Videos help some people to put a name to something real, after years of not knowing. If one rings true, it is a good reason to find out more. It just isn\'t the answer yet.'],
      },
      {
        heading: 'Before you believe it',
        list: ['Who is speaking? Is it their job, or their own story?', 'Are they selling something?', 'What does a health service say about the same thing?', 'Could stress, or not enough sleep, explain it too?'],
      },
      {
        heading: 'What to do with it',
        text: ['Write down what fits, with real examples: when it happens, for how long, and what it gets in the way of. Take that to a doctor or a teacher. It is far more use to them than the video.'],
      },
    ],
    sources: [
      { name: 'University of British Columbia: ADHD misinformation on TikTok', url: 'https://news.ubc.ca/2025/03/adhd-misinformation-on-tiktok/' },
    ],
    module: 'talking/asking',
  },
  {
    id: 'when-someone-dies',
    icon: 'feeling',
    title: 'When someone you love dies',
    summary: 'There is no right way to feel, and no timetable. Here is what many people go through, and what can help.',
    spaces: ['wellbeing'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Whatever you feel is allowed',
        text: ['You might be sad, numb, angry, worried or guilty. You might feel relief, if they had been ill for a long time. You might feel nothing yet. It can change in an hour, and come back out of nowhere months later.', 'You may have heard that grief has stages. Some people go through them, in any order, and some don\'t.'],
      },
      {
        heading: 'It is fine to laugh',
        text: ['Having a good day doesn\'t mean that you have forgotten them. You don\'t have to be sad all the time to show that you cared.'],
      },
      {
        heading: 'What can help',
        list: ['Talk about them, with someone who knew them or someone who didn\'t.', 'Eat, sleep and get outside, even when you don\'t feel like it.', 'Tell a teacher or your manager, so that they know why you are quiet.', 'Keep something of theirs, or write down what you want to remember.'],
      },
      {
        heading: 'Everyone at home may grieve differently',
        text: ['One person talks, and another tidies. It doesn\'t mean that they miss them more or less. You don\'t have to be strong for the adults, either.'],
      },
      {
        heading: 'Who to talk to',
        text: ['In the UK, Cruse has a free helpline on 0808 808 1677, and a website for young people called Hope Again. If you can\'t sleep or eat, or it isn\'t easing at all after a few months, see a doctor.', 'If you are thinking about hurting yourself, don\'t wait. Call 999, or Samaritans on 116 123.'],
      },
    ],
    sources: [
      { name: 'NHS: Bereavement and young people', url: 'https://www.nhs.uk/mental-health/children-and-young-adults/help-for-teenagers-young-adults-and-students/bereavement-and-young-people/' },
      { name: 'NHS: Grief after bereavement or loss', url: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/grief-bereavement-loss/' },
      { name: 'Cruse Bereavement Support: Get support', url: 'https://www.cruse.org.uk/get-support/' },
    ],
    module: 'talking/loss',
  },
  {
    id: 'moving-without-sport',
    icon: 'shoe',
    title: 'For people who hate PE',
    summary: 'Moving is good for your body and your mood, and it doesn\'t have to be a sport. Walking counts. So does dancing in the kitchen.',
    spaces: ['wellbeing'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'How much is enough',
        text: ['The World Health Organization suggests about an hour a day on average from 11 to 17, and at least 150 minutes a week for adults. It means anything that gets you a bit out of breath.', 'Around the world, more than 8 in 10 teenagers don\'t get there. So you aren\'t the only one, and some is better than none.'],
      },
      {
        heading: 'What counts',
        list: ['Walking or wheeling somewhere instead of getting a lift', 'Cycling, skating or climbing', 'Dancing, on your own or with friends', 'Carrying shopping, gardening, or cleaning your room', 'Games in the park'],
        after: 'It can be ten minutes at a time. It all adds up.',
      },
      {
        heading: 'What it does for your mood',
        text: ['People who move more tend to sleep better, and to feel better. It isn\'t a cure for depression or anxiety. It is one of the things that can help, along with talking to someone.'],
      },
      {
        heading: 'Making it stick',
        dos: ['Join it to something you already do, such as the way home.', 'Do it with someone. You are less likely to skip it.', 'Pick something you would do even if it weren\'t good for you.'],
        donts: ['Don\'t start with an hour a day.', 'Don\'t compare yourself with people online.', 'Don\'t carry on through real pain.'],
      },
      {
        heading: 'If your body works differently',
        text: ['Moving is good for disabled people too. Do what you can, in the way that suits you. If you have a health condition, ask your doctor what is safe before you start something new.'],
      },
    ],
    sources: [
      { name: 'World Health Organization: Physical activity', url: 'https://www.who.int/news-room/fact-sheets/detail/physical-activity' },
    ],
    module: 'body/moving',
  },
  {
    id: 'calling-999',
    icon: 'help',
    title: 'What happens when you call 999',
    summary: 'They ask which service you need, where you are and what has happened. Then they tell you what to do. You don\'t need to know first aid to call.',
    spaces: ['wellbeing'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'When to call',
        text: ['Call when someone\'s life is in danger: they won\'t wake up, can\'t breathe, are bleeding heavily, or might be having a stroke or a heart attack. Call for a fire too, or a crime that is happening now.', 'If it is about someone\'s health and you aren\'t sure, 111 can tell you what to do.'],
      },
      {
        heading: 'What they will ask',
        list: ['"Emergency, which service?" Say ambulance, police, fire or coastguard.', 'Where are you? Give a postcode, a road, or anything you can see.', 'What has happened?', 'What number are you calling from?'],
        after: 'Put your phone on speaker. Then your hands are free, and they can talk you through what to do.',
      },
      {
        heading: 'If you can\'t say where you are',
        text: ['A map app on your phone shows your location, and the free what3words app gives every small square of the world a name. By the sea or on a cliff, ask for the coastguard.'],
      },
      {
        heading: 'While you wait',
        list: ['Stay with the person.', 'Turn on the lights, and open the front door.', 'Shut pets in another room.', 'Find any medicine they take.', 'If anything changes, call again.'],
      },
      {
        heading: 'If you can\'t use your voice',
        text: ['If you are deaf, or find it hard to speak, you can text 999 instead. Set it up now: text the word "register" to 999, and reply "yes" to the message you get. The Relay UK app also lets you type to them.'],
      },
      {
        heading: 'Outside the UK',
        text: ['Every country has its own number. In the UK and across Europe, 112 works as well. When you travel, look it up before you go.'],
      },
    ],
    sources: [
      { name: 'NHS: When to call 999', url: 'https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/when-to-call-999/' },
      { name: 'GOV.UK: 999 and 112', url: 'https://www.gov.uk/guidance/999-and-112-the-uks-national-emergency-numbers' },
      { name: 'Relay UK: Contact 999', url: 'https://www.relayuk.bt.com/how-to-use-relay-uk/contact-999-using-relay-uk.html' },
      { name: 'London Fire Brigade: Survival and rescue', url: 'https://www.london-fire.gov.uk/safety/water-safety/survival-and-rescue' },
    ],
    module: 'aid/collapse',
    game: 'rescue',
  },
  {
    id: 'cold-water',
    icon: 'drop',
    title: 'Fallen into cold water? Float first',
    summary: 'Cold water makes you gasp, however well you swim. It passes in about a minute. Until then, lie back and float.',
    also: 'drowning drown swimming sea river lake beach float lifeguard',
    spaces: ['wellbeing'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What cold does to you',
        text: ['Lakes, rivers and the sea around the UK are cold enough to shock you, even in a heatwave. The top can feel warm, and it can be icy just below.', 'You gasp, you panic, and your arms and legs stop doing what you tell them. It happens to strong swimmers too.'],
      },
      {
        heading: 'If it is you',
        list: ['Don\'t try to swim straight away.', 'Lie back, with your face out of the water, and float.', 'Wait for your breathing to settle. It takes about a minute.', 'Hold on to anything that floats.', 'Then call for help, or swim to safety if you can.'],
      },
      {
        heading: 'If it is somebody else',
        text: ['Don\'t go in after them, even if you love them. Call 999, and by the sea ask for the coastguard. Then stay where they can see you.'],
        list: ['Shout to them to lie back and float.', 'Throw them a ring, a rope, or anything that floats.', 'Keep your eyes on them, so that you can point.'],
      },
      {
        heading: 'Before you go in',
        dos: ['Choose a beach or a pool with lifeguards.', 'Go with someone.', 'Take a phone, in a dry bag.'],
        donts: ['Don\'t jump in to cool off.', 'Don\'t go in if you have been drinking.', 'Don\'t trust ice, however thick it looks.'],
      },
    ],
    sources: [
      { name: 'London Fire Brigade: Survival and rescue', url: 'https://www.london-fire.gov.uk/safety/water-safety/survival-and-rescue' },
      { name: 'London Fire Brigade: Winter water safety', url: 'https://www.london-fire.gov.uk/safety/water-safety/winter-water-safety' },
    ],
    module: 'aid/collapse',
    game: 'rescue',
  },
];
