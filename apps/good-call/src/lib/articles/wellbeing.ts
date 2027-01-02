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
    also: 'diary journal journaling journalling write it down body clock late night insomnia',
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
    icon: 'ask',
    title: 'When a friend isn\'t all right: how to ask, and how to listen',
    summary: 'You can\'t fix it for them, and you don\'t have to. Listening well is a real help. So is knowing when to bring somebody else in.',
    spaces: ['wellbeing', 'relationships', 'parenting'],
    minAge: 13,
    published: day,
    checked: '2027-01-02',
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
        text: ['You don\'t need the right words. Samaritans teach five things: show you care, have patience, ask open questions, say it back, and don\'t be scared of a silence.'],
        dos: ['Put your phone away.', 'Leave gaps. They may be finding the words.', 'Say back what you heard: "So it\'s been worse since the summer?"', 'Ask, "Do you want ideas, or do you want me to listen?"'],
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
      { name: 'Samaritans: What to do if you think someone is struggling', url: 'https://www.samaritans.org/how-we-can-help/if-youre-worried-about-someone-else/how-support-someone-youre-worried-about/what-do-if-you-think-someone-struggling/' },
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
    also: 'exercise running walking gym pe fitness couch to 5k running jogging',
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
        dos: ['Join it to something you already do, such as the way home.', 'Do it with someone. You are less likely to skip it.', 'Pick something you would do even if it weren\'t good for you.', 'Want to run? The NHS Couch to 5K app is free, and it starts with one minute at a time.'],
        donts: ['Don\'t start with an hour a day.', 'Don\'t compare yourself with people online.', 'Don\'t carry on through real pain.'],
      },
      {
        heading: 'If your body works differently',
        text: ['Moving is good for disabled people too. Do what you can, in the way that suits you. If you have a health condition, ask your doctor what is safe before you start something new.'],
      },
    ],
    sources: [
      { name: 'NHS: Couch to 5K', url: 'https://www.nhs.uk/better-health/get-active/get-running-with-couch-to-5k/' },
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
    also: 'drowning drown swimming sea river lake beach float lifeguard hypothermia',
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
  {
    id: 'first-period',
    icon: 'calendar',
    title: 'Your first period: what happens, and what to keep in your bag',
    summary: 'It may be a brown stain and nothing more. Here is when it comes, what to use, what it costs at school, and what to do when you have nothing with you.',
    also: 'menstruation pads tampons starting periods cramps',
    spaces: ['wellbeing'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'When it comes',
        text: ['Often at about 12, and any time from 8 to 17 can be normal. It tends to come about two years after your breasts start to grow. If it hasn\'t come by 15, see a doctor. There is usually nothing wrong.', 'Already had yours, or never will? You can still be the person with a spare pad.'],
      },
      {
        heading: 'What you will see',
        text: ['You may only see a red or brown stain in your pants. It isn\'t a sudden rush. In all, it is about 1 to 5 tablespoons, over 2 to 7 days, though it looks like more.', 'The next one may come in three weeks, or in two months. It can take a while to settle. After that, most people have one every 23 to 35 days.'],
      },
      {
        heading: 'What to keep in your bag',
        list: ['Two pads.', 'Spare pants, in a small bag that closes.', 'A dark jumper that you can tie round your waist.', 'Painkillers, if you can take them and your school allows it.'],
      },
      {
        heading: 'If you have nothing with you',
        text: ['Fold some toilet paper into your pants. Then ask a friend, a teacher, the office or the nurse. State schools and colleges in England can order pads and tampons for free, and the scheme runs until at least summer 2028. Yours may keep them in the toilets, or behind the desk.'],
      },
      {
        heading: 'Pads, pants, tampons or a cup?',
        text: ['All of them are safe to start with. Pads and period pants are the easiest. A tampon or a cup goes inside, and can\'t get lost there. It may take a few tries, and it shouldn\'t hurt.', 'Follow the leaflet on how many hours you can leave a tampon or a cup in. Toxic shock syndrome is rare, and it is an emergency. If you suddenly feel ill with one in, take it out and call 111 or 999.'],
      },
      {
        heading: 'When it hurts',
        text: ['Cramps are common, usually for up to three days. Warmth, a walk and paracetamol or ibuprofen can all help. If it stops you going to school or seeing friends, see a doctor. You don\'t have to put up with that.'],
      },
    ],
    sources: [
      { name: 'NHS: Starting your periods', url: 'https://www.nhs.uk/conditions/periods/starting-periods/' },
      { name: 'NHS: Period pain', url: 'https://www.nhs.uk/symptoms/period-pain/' },
      { name: 'NHS: Toxic shock syndrome', url: 'https://www.nhs.uk/conditions/toxic-shock-syndrome/' },
      { name: 'Department for Education: Period products in schools and colleges', url: 'https://www.gov.uk/government/publications/period-products-in-schools-and-colleges/period-product-scheme-for-schools-and-colleges-in-england' },
    ],
    module: 'growing/periods',
  },
  {
    id: 'spots-what-helps',
    icon: 'sparkle',
    title: 'Spots: what helps, what to skip, and when to see a doctor',
    summary: 'You don\'t need ten bottles. Wash gently twice a day, try one treatment from a pharmacy, and see a doctor if it goes deep or gets you down.',
    also: 'acne pimples skincare routine blackheads',
    spaces: ['wellbeing'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Why you get them',
        text: ['Hair grows out of tiny holes in your skin. When one gets blocked with oil and dead skin, you get a spot. Your hormones change during puberty, and around periods, and your skin can get more oily. It isn\'t because you are dirty.'],
      },
      {
        heading: 'The short routine',
        list: ['Wash twice a day, with something gentle and your hands.', 'Take make-up off before you go to bed.', 'Look for the word "non-comedogenic". It means that it won\'t block your pores.', 'If spots are on your back or chest, wear loose tops when you sweat.'],
        after: 'That is the whole list from the NHS. Nothing on it costs much.',
      },
      {
        heading: 'What to skip',
        donts: ['Scrub. It irritates your skin, and can make it worse.', 'Squeeze or pick. That is how scars happen.', 'Start five new things at once. If your skin reacts, you won\'t know which one did it.'],
        dos: ['Ask a pharmacist. It is free.', 'Use one treatment, in the way that the packet says.', 'Ask if the person in the video was paid.'],
      },
      {
        heading: 'What to ask for at a pharmacy',
        text: ['Say where the spots are, how long you have had them, and what you have tried. Ask about benzoyl peroxide or salicylic acid. They will tell you how much to use, and how long to wait before you decide whether it works.'],
      },
      {
        heading: 'When to see a doctor',
        list: ['You have tried treating it, and it isn\'t getting better.', 'The spots are deep or painful, or leave scars.', 'The skin is hot and swollen.', 'It is changing how you feel, or what you do.'],
        after: 'They have stronger treatments that you can\'t buy. Going early can save you the scars.',
      },
    ],
    sources: [{ name: 'NHS: Acne', url: 'https://www.nhs.uk/conditions/acne/' }],
    module: 'growing/skin',
  },
  {
    id: 'giving-blood',
    icon: 'hand',
    title: 'Giving blood: who can, and what it\'s like',
    summary: 'It takes about an hour, and you can start at 17. What they ask, when you have to wait, and what happens about organs.',
    also: 'donate blood donor organ donation donor card tattoo',
    spaces: ['wellbeing', 'living'],
    minAge: 16,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Can you?',
        text: ['In England, you can give blood if you are well, and between 17 and 65 the first time. You need to weigh at least 50kg. Women under 20 may be asked for their height and weight too, to check that they have enough to spare.'],
      },
      {
        heading: 'You may have to wait',
        text: ['These mean "not yet", not "never".'],
        list: ['A new tattoo or piercing.', 'Feeling ill.', 'Being pregnant, or having had a baby in the last six months.', 'Some trips abroad, and some kinds of sex in the last three months.'],
        after: 'Some illnesses mean that you can\'t. They go through it with you every time, in private.',
      },
      {
        heading: 'How often',
        text: ['Every 12 weeks for men, and every 16 weeks for women.'],
      },
      {
        heading: 'Organs work in a different way',
        text: ['In England, if you are over 18 and haven\'t said no, the law takes it that you would want to give your organs when you die. You can say yes or no at any time, on the NHS website. Scotland, Wales and Northern Ireland have their own rules.'],
      },
      {
        heading: 'Tell your family',
        text: ['Whatever you choose, tell the people close to you. It is a hard thing for them to guess.'],
      },
    ],
    sources: [
      { name: 'NHS Blood Donation: Who can give blood', url: 'https://www.blood.co.uk/who-can-give-blood/' },
      { name: 'NHS Organ Donation: The law in England', url: 'https://www.organdonation.nhs.uk/organ-donation-laws/organ-donation-law-in-england/' },
    ],
  },
  {
    id: 'sun-and-skin',
    icon: 'bottle',
    title: 'Sunscreen: most people don\'t use enough',
    summary: 'Which number to buy, how much to put on, and why there is no such thing as a healthy tan.',
    also: 'sunscreen sun cream suncream spf sunburn burnt tan tanning sunbed skin cancer uv',
    spaces: ['wellbeing'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Even in the UK',
        text: ['You can burn here too, even when it is cloudy. The sun is strongest from 11am to 3pm, from March to October. If your weather app says that the UV is 3 or more, think about covering up.'],
      },
      {
        heading: 'What to buy',
        list: ['SPF 30 or more.', 'At least 4 stars, or the letters "UVA" in a circle.', 'Check the date. The little open jar tells you how many months it lasts once it is open.'],
        after: 'SPF is for the rays that burn you. The stars are for the other kind.',
      },
      {
        heading: 'How much',
        text: ['An adult needs 6 to 8 teaspoons for the whole body. Put it on half an hour before you go out, and again just before you go. Then every two hours, and straight after you swim, sweat or use a towel.'],
      },
      {
        heading: 'Don\'t lean on it',
        text: ['Shade, a hat and a loose top do more. Sunscreen isn\'t there to let you stay out for longer.'],
      },
      {
        heading: 'About a tan',
        text: ['The NHS says that there is no safe or healthy way to get one. A tan doesn\'t protect you either.'],
      },
    ],
    sources: [
      { name: 'NHS: Sunscreen and sun safety', url: 'https://www.nhs.uk/live-well/seasonal-health/sunscreen-and-sun-safety/' },
    ],
    module: 'growing/skin',
  },
  {
    id: 'new-piercing',
    icon: 'star',
    title: 'A new piercing: what\'s normal, and what isn\'t',
    summary: 'How to pick somebody safe, how to look after it, and the signs that mean you should call 111.',
    also: 'piercing pierced ear nose belly button infected infection earring jewellery',
    spaces: ['wellbeing'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Before',
        list: ['Go to somebody with a licence and plenty of experience. Never do it yourself, or let a friend.', 'Ask how long it takes to heal, and how to clean it.', 'Ask what could go wrong. Somebody good will tell you.'],
      },
      {
        heading: 'The first few weeks',
        text: ['It may be sore and itchy. The skin may look a bit red, or a little darker on dark skin. A pale liquid that dries into a crust is normal too.'],
      },
      {
        heading: 'Every day',
        list: ['Clean it twice a day. Soften any crust with warm, salty water.', 'Turn the jewellery gently while you clean it, and never when it\'s dry.', 'Dry it with a clean paper towel, not with a bath towel.', 'Don\'t pick at it, and don\'t go swimming for the first 24 hours.'],
      },
      {
        heading: 'Get help today if',
        list: ['It\'s swollen, hot, and getting more painful.', 'There\'s blood or pus.', 'You feel hot, cold or shivery.'],
        after: 'Call 111, or ask your GP for an urgent appointment. Leave the jewellery in, unless a doctor tells you to take it out.',
      },
    ],
    sources: [
      { name: 'NHS: Infected piercings', url: 'https://www.nhs.uk/conditions/infected-piercings/' },
    ],
    module: 'health/pharmacy',
  },
  {
    id: 'your-back-hurts',
    icon: 'person',
    title: 'Your back hurts. Should you rest it?',
    summary: 'Mostly, no. What helps, what to take, and the few signs that mean you need help straight away.',
    also: 'back pain backache sore neck posture sitting desk slouching hunched stretches physio',
    spaces: ['wellbeing'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Keep moving',
        text: ['Back pain is very common, and it usually gets better within a few weeks. Staying in bed for a long time makes it worse. Carry on with your day as well as you can.'],
      },
      {
        heading: 'What helps',
        list: ['Walking, swimming, yoga or gentle stretches. Stop if it hurts more.', 'Something cold in a tea towel, for pain and swelling.', 'Something warm in a tea towel, for stiff muscles.', 'Get up and move if you\'ve been sitting for a long time.'],
        after: 'Ibuprofen can help some people. Ask a pharmacist if it\'s right for you.',
      },
      {
        heading: 'See a GP if',
        list: ['It hasn\'t got better after a few weeks.', 'It stops you from doing everyday things.', 'It\'s worse at night, or it\'s high up, between your shoulders.'],
        after: 'In many parts of England, you can ask to see a physio without going to your GP first.',
      },
      {
        heading: 'Call 999 or go to A&E if',
        list: ['Both legs hurt, tingle, or feel weak or numb.', 'You can\'t feel the skin around your bottom or between your legs.', 'You suddenly can\'t pee, or can\'t hold it in.', 'It started after a bad accident, or you have chest pain too.'],
      },
    ],
    sources: [
      { name: 'NHS: Back pain', url: 'https://www.nhs.uk/conditions/back-pain/' },
    ],
    module: 'body/moving',
  },
  {
    id: 'eating-vegan',
    icon: 'jar',
    title: 'Going vegan: the five things to get right',
    summary: 'You can get what your body needs without meat, milk or eggs. It takes a bit of planning, and one of them is hard to get from food.',
    also: 'vegan veganism vegetarian plant based diet b12 iron protein calcium supplements meat free',
    spaces: ['wellbeing', 'living'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'What to look out for',
        list: ['B12: cereals and soya drinks with B12 added, yeast extract, or a supplement.', 'Iron: beans, lentils, wholemeal bread, dark green leaves and nuts.', 'Calcium: soya or oat drinks with calcium added, tofu, and bread.', 'Vitamin D: a daily supplement in autumn and winter. That one\'s for everybody, not only vegans.', 'Omega-3: walnuts, chia seeds, and rapeseed oil.'],
        after: 'B12 is the hard one. There aren\'t many vegan foods with it, so you may need a supplement.',
      },
      {
        heading: 'Two easy tricks',
        text: ['Eat something with vitamin C at the same meal as your iron, such as peppers or an orange. And keep tea and coffee away from meals, because they make it harder to take the iron in.'],
      },
      {
        heading: 'On a small budget',
        text: ['Beans, lentils, rice, pasta and frozen vegetables are some of the cheapest things in the shop. The ready-made burgers aren\'t. Look for the word "fortified" on the packet: it means that vitamins have been added.'],
      },
      {
        heading: 'If it stops being about food',
        text: ['If you find that you\'re cutting out more and more, or eating has started to frighten you, tell somebody you trust or see a GP.'],
      },
    ],
    sources: [
      { name: 'NHS: The vegan diet', url: 'https://www.nhs.uk/live-well/eat-well/how-to-eat-a-balanced-diet/the-vegan-diet/' },
    ],
    game: 'fridge',
  },
  {
    id: 'bad-breath',
    icon: 'tooth',
    title: 'Worried about your breath? Most people can fix it at home',
    summary: 'It\'s very common, and it\'s usually about your mouth, not your stomach. What to do every day, and when a dentist should look.',
    also: 'bad breath smelly mouth halitosis mouthwash tongue',
    spaces: ['wellbeing'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Every day',
        list: ['Brush your teeth and gums twice, for two minutes, with fluoride toothpaste.', 'Clean between your teeth once, with floss or a tiny brush.', 'Clean your tongue, gently, with a tongue scraper.', 'Spit, and don\'t rinse with water straight after.'],
      },
      {
        heading: 'What makes it worse',
        list: ['Smoking.', 'Lots of alcohol, or lots of sugar.', 'Garlic, onion and spicy food. That wears off.', 'Going a long time without eating.'],
        after: 'After a meal that smells, sugar-free gum or mints will help.',
      },
      {
        heading: 'See a dentist if',
        list: ['You\'ve done all this for a few weeks, and it hasn\'t gone away.', 'Your gums hurt, bleed or look swollen.', 'You have toothache, or an adult tooth is loose.'],
      },
      {
        heading: 'If it\'s somebody else',
        text: ['Tell them on their own, quietly and once: "I\'d want somebody to tell me, so..." Then change the subject. If you don\'t know them well, offer everybody some gum.'],
      },
    ],
    sources: [
      { name: 'NHS: Bad breath', url: 'https://www.nhs.uk/conditions/bad-breath/' },
    ],
    module: 'health/teeth',
  },
  {
    id: 'hair-falling-out-or-flaking',
    icon: 'spray',
    title: 'Hair that falls out, or flakes: what\'s normal?',
    summary: 'Losing up to 100 hairs a day is normal, and dandruff isn\'t from being dirty. What helps with both, and when to see a GP.',
    also: 'hair loss balding bald thinning receding alopecia dandruff flakes itchy scalp shampoo',
    spaces: ['wellbeing'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'How much is normal',
        text: ['Between 50 and 100 hairs a day. You\'ll see them in the shower and on your pillow. You\'re always growing new ones.'],
      },
      {
        heading: 'Why more might fall out',
        list: ['Stress, or being ill.', 'Losing weight, or not getting enough iron.', 'It runs in the family. That kind usually stays.'],
        after: 'After stress or an illness, it usually grows back.',
      },
      {
        heading: 'Before you pay anybody',
        text: ['See a GP first, before you go to a hair clinic or buy something online. Nothing works for everybody. The main treatments only work while you keep using them, and some aren\'t safe for women.'],
      },
      {
        heading: 'White flakes',
        text: ['That\'s dandruff. You can\'t catch it, and it isn\'t because you\'re dirty. Stress and cold weather can make it worse.', 'Look for a shampoo with ketoconazole, coal tar or salicylic acid in it, and use it for up to four weeks. A pharmacist can help you to choose.'],
      },
      {
        heading: 'See a GP if',
        list: ['You\'re worried about how much you\'re losing.', 'You\'ve used the shampoo for four weeks, and it hasn\'t worked.', 'Your scalp is red, swollen or very itchy.'],
      },
    ],
    sources: [
      { name: 'NHS: Hair loss', url: 'https://www.nhs.uk/conditions/hair-loss/' },
      { name: 'NHS: Dandruff', url: 'https://www.nhs.uk/conditions/dandruff/' },
    ],
    module: 'growing/skin',
  },
  {
    id: 'you-might-be-pregnant',
    icon: 'checklist',
    title: 'You might be pregnant: what to do first',
    summary: 'When a test works, who will help you without telling your parents, and what your choices are. Nobody else gets to choose for you.',
    also: 'pregnancy test missed period late period abortion termination miscarriage morning after emergency contraception unplanned',
    spaces: ['wellbeing', 'relationships'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'If it was in the last five days',
        text: ['Emergency contraception may still stop a pregnancy. It\'s free from sexual health clinics, GPs and most pharmacies. Go today if you can. One kind of pill has to be taken within three days, and the other within five.'],
      },
      {
        heading: 'Do a test',
        list: ['Most work from the first day of a missed period.', 'Not sure when it\'s due? Wait until 21 days after you had sex.', 'Any time of day is fine.', 'Sexual health clinics do them for free, and so does Brook if you\'re under 25. Pharmacies and some supermarkets sell them.'],
      },
      {
        heading: 'Who you can tell',
        text: ['A nurse at a clinic, your GP, or Brook if you\'re under 25. They won\'t be shocked. If you\'re under 16, they don\'t usually have to tell your parents, but they may ask if there\'s an adult who could support you.'],
        after: 'If they think you\'re being hurt, they may need to tell somebody, to keep you safe.',
      },
      {
        heading: 'If it\'s positive',
        list: ['You can go on with the pregnancy, and be a parent.', 'You can go on with it, and look into adoption.', 'You can end it. That\'s called an abortion, and it\'s usually free on the NHS.'],
        after: 'It\'s your choice, and it\'s all right to need a few days. See somebody soon, though, because you\'ll have more options. In England, Scotland and Wales, most abortions are before 24 weeks. Northern Ireland has its own rules.',
      },
      {
        heading: 'Be careful who you ask',
        text: ['The NHS warns about some places called crisis pregnancy centres, which may not give you balanced advice. The ones that it lists are BPAS, MSI, NUPAS and Brook.'],
      },
      {
        heading: 'Get help now',
        text: ['If you\'re pregnant and bleeding, call 111 or your maternity unit. Call 999 if you\'re soaking through a pad quickly, if the pain is very bad or in your shoulder, or if you feel faint.', 'Bleeding can be a miscarriage, but it isn\'t always. Either way, it isn\'t your fault.'],
        after: 'If you didn\'t agree to the sex, that wasn\'t your fault either. A sexual assault referral centre can help, even if you don\'t want the police.',
      },
    ],
    sources: [
      { name: 'NHS: Doing a pregnancy test', url: 'https://www.nhs.uk/pregnancy/trying-for-a-baby/doing-a-pregnancy-test/' },
      { name: 'NHS: Emergency contraception', url: 'https://www.nhs.uk/contraception/emergency-contraception/' },
      { name: 'NHS: Abortion', url: 'https://www.nhs.uk/tests-and-treatments/abortion/' },
      { name: 'NHS: Miscarriage', url: 'https://www.nhs.uk/conditions/miscarriage/' },
      { name: 'Brook: Pregnancy', url: 'https://www.brook.org.uk/topics/pregnancy/' },
      { name: 'nidirect: Abortion services in Northern Ireland', url: 'https://www.nidirect.gov.uk/articles/abortion-services' },
    ],
    module: 'consent/health',
  },
  {
    id: 'stopping-vaping',
    icon: 'cloud',
    title: 'Stopping vaping: what makes it easier',
    summary: 'Nicotine makes it hard to stop, and that isn\'t weakness. Two ways to do it, what the first weeks feel like, and who can help for free.',
    also: 'quit quitting vape smoking smoke cigarettes snus nicotine pouches pouch addicted addiction cravings withdrawal patches gum give up',
    spaces: ['wellbeing'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Find your own reason',
        text: ['The NHS says to do it because you want to, and not because somebody told you to. It might be the money. It might be getting through a film without needing it. Write it down where you\'ll see it.'],
      },
      {
        heading: 'Two ways to stop',
        list: ['Bit by bit: choose a weaker liquid, wait longer between goes, and keep some places vape-free.', 'All at once: pick a day, and tell a friend. Ask a pharmacist if nicotine gum or patches would suit you.'],
        after: 'Are you vaping more than before? You\'ve cut down too fast. Go back a step, and go slower.',
      },
      {
        heading: 'What the first weeks feel like',
        text: ['You may want one badly. You may be cross, low, hungry, or bad at sleeping and thinking. That\'s your body getting used to life without nicotine.', 'With smoking, the NHS says that the first 28 days are the hardest. After that, it often gets easier.'],
      },
      {
        heading: 'When you want one',
        list: ['Go for a walk, or keep your hands busy.', 'Message the friend who knows.', 'Stay away from the places where people do it, for now.', 'Spend the money you\'ve saved on something you like.'],
      },
      {
        heading: 'If you slip',
        text: ['It often takes a few tries, so start again. Don\'t swap to cigarettes, though, because they do far more harm. If you used to smoke, wait until you\'re sure that you won\'t go back to it.'],
      },
      {
        heading: 'What about pouches?',
        text: ['They go under your lip, so there\'s no smoke. There\'s still nicotine in them, and that\'s the part that makes things hard to stop. Since October 2026, it\'s been illegal to sell them to anybody under 18.'],
      },
      {
        heading: 'Free help',
        text: ['Ask any pharmacist, or look up "stop smoking service" and your town. You can talk to FRANK on 0300 123 6600, at any hour. It\'s confidential, and they won\'t tell you off.'],
      },
    ],
    sources: [
      { name: 'NHS: How to quit vaping', url: 'https://www.nhs.uk/better-health/quit-smoking/ready-to-quit-smoking/vaping-to-quit-smoking/how-to-quit-vaping/' },
      { name: 'NHS: Triggers and cravings', url: 'https://www.nhs.uk/better-health/quit-smoking/staying-smoke-free/understand-your-smoking-triggers-and-cravings/' },
      { name: 'FRANK: Nicotine', url: 'https://www.talktofrank.com/drug/nicotine' },
    ],
    module: 'body/drugs',
  },
  {
    id: 'the-new-tobacco-law',
    icon: 'flame',
    title: 'Born in 2009 or later? No shop can ever sell you cigarettes',
    summary: 'The law changed across the UK on 1 January 2027. What it covers, what it doesn\'t, and what it means for vapes.',
    also: 'smoking ban tobacco smoke generation legal age law vapes shisha cigarette rolling papers id',
    spaces: ['wellbeing', 'living'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'What changed',
        text: ['It used to be about your age: at 18, you could buy tobacco. Now it\'s about your date of birth. If you were born on or after 1 January 2009, no shop in the UK can sell it to you. Not now, and not when you\'re 40.', 'An adult who buys it for you is breaking the law too. Councils can fine the shops.'],
      },
      {
        heading: 'What it covers',
        list: ['Cigarettes, rolling tobacco and cigars.', 'Shisha, and herbal versions of anything you smoke.', 'Snuff, chewing tobacco and heated tobacco.', 'Cigarette papers.'],
      },
      {
        heading: 'What about vapes?',
        text: ['They have their own rules. Shops can sell refillable vapes to people who are 18 or over, whenever they were born. Throwaway vapes are banned for everybody.', 'Since 29 October 2026, nicotine pouches have been for over-18s too. Gum and patches from a pharmacy are different, because they\'re medicines.'],
      },
      {
        heading: 'If you were born before 2009',
        text: ['Shops can still sell you tobacco once you\'re 18. They may ask you for proof of your age.'],
      },
      {
        heading: 'Why they did it',
        text: ['About 83% of smokers started in their teens, and it\'s much harder to stop later. In the UK, about 75,000 people die each year from illnesses caused by smoking. The idea is that it\'s easier never to start.'],
      },
      {
        heading: 'Do you smoke already?',
        text: ['You won\'t be in trouble for asking for help. Talk to a pharmacist, a GP or a stop smoking service, whatever your age.'],
      },
    ],
    sources: [
      { name: 'NHS: The new law on tobacco', url: 'https://www.nhs.uk/better-health/quit-smoking/tobacco-vapes-act/' },
      { name: 'NHS: Young people and vaping', url: 'https://www.nhs.uk/better-health/quit-smoking/help-others-quit/young-people-and-vaping/' },
    ],
    module: 'body/drugs',
  },
  {
    id: 'ill-at-home',
    icon: 'cup',
    title: 'Ill at home: what helps, and when you can go back',
    summary: 'A cold, flu, Covid or a stomach bug. How to tell them apart, how long to stay off, and the signs that mean you need help now.',
    also: 'flu covid cold sick being vomiting bug norovirus diarrhoea throwing up fever high temperature cough sore throat dehydrated dehydration sepsis meningitis sick day',
    spaces: ['wellbeing', 'living'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Is it a cold, or flu?',
        list: ['A cold comes on over a day or two. It\'s mostly your nose and throat, and you can still do things.', 'Flu comes on in a few hours. Everything aches, and you\'re too tired to carry on.'],
        after: 'Covid can look like either one. Most people don\'t need to do a test.',
      },
      {
        heading: 'What helps',
        list: ['Rest, and lots to drink.', 'Paracetamol or ibuprofen, if they\'re safe for you. Read the packet.', 'Be careful with cold and flu remedies. Many already have paracetamol in them, so don\'t take both.'],
        after: 'Under 16? Don\'t take aspirin. Antibiotics don\'t work on colds or flu.',
      },
      {
        heading: 'If you\'re being sick',
        text: ['Take small sips of water or squash, often. Leave out fizzy drinks and fruit juice, and eat when you feel like it. Is your pee dark, or are you hardly peeing? A pharmacist can give you a powder to mix with water.'],
      },
      {
        heading: 'When you can go back',
        list: ['Being sick, or diarrhoea: two full days after it stops. Don\'t swim or cook for other people until then.', 'A high temperature: when it\'s gone, and you feel well enough.', 'A positive Covid test: stay in for three days after it if you\'re under 18, or five if you\'re older.'],
      },
      {
        heading: 'Call 111 if',
        list: ['You can\'t keep any drink down.', 'You\'ve been sick for more than two days, or had diarrhoea for more than seven.', 'There\'s blood in your poo.', 'You have flu, and you\'re short of breath, very ill, or no better after a week.'],
      },
      {
        heading: 'Call 999 if',
        list: ['You\'re fighting to breathe.', 'Your skin, lips or tongue look blue, grey, pale or blotchy. On darker skin, look at the palms of your hands.', 'You\'re confused, or your words are slurred.', 'Your neck is stiff and light hurts your eyes, or you have a rash that doesn\'t fade when you press a glass on it.'],
        after: 'These can be signs of sepsis or meningitis. You don\'t need to have all of them. If something feels very wrong, say so.',
      },
    ],
    sources: [
      { name: 'NHS: Flu', url: 'https://www.nhs.uk/conditions/flu/' },
      { name: 'NHS: Diarrhoea and vomiting', url: 'https://www.nhs.uk/conditions/diarrhoea-and-vomiting/' },
      { name: 'NHS: Covid-19', url: 'https://www.nhs.uk/conditions/covid-19/' },
      { name: 'NHS: Sepsis', url: 'https://www.nhs.uk/conditions/sepsis/' },
      { name: 'NHS: Meningitis', url: 'https://www.nhs.uk/conditions/meningitis/' },
    ],
    module: 'health/pharmacy',
    game: 'clinic',
  },
  {
    id: 'headache-or-migraine',
    icon: 'bulb',
    title: 'A headache, or a migraine? How to tell, and what helps',
    summary: 'Most headaches go away on their own. A migraine is more than a bad one. What helps with each, and the few signs that mean 999.',
    also: 'headaches migraines aura head hurts aching throbbing painkillers light sensitive',
    spaces: ['wellbeing'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'What a migraine is like',
        text: ['It\'s often a throbbing pain on one side of your head, and it gets worse when you move. You may feel sick. Light and noise may hurt. It can last from four hours to three days.', 'Some people see zigzags or flashing lights first. That\'s called aura, and it shouldn\'t last for more than an hour.'],
      },
      {
        heading: 'What helps a headache',
        list: ['Water, and something to eat. Don\'t skip meals.', 'A break from your screen.', 'Something that relaxes you. Stress makes it worse.', 'Paracetamol or ibuprofen, if they\'re safe for you.'],
      },
      {
        heading: 'What helps a migraine',
        list: ['Take a painkiller as soon as it starts.', 'Lie down in a dark, quiet room.'],
        after: 'Try not to take painkillers on more than two days a week. Too many can give you more headaches.',
      },
      {
        heading: 'Look for your pattern',
        text: ['Write down when it came, how you\'d slept and what you\'d eaten. Common causes are stress, being tired, missing meals, too much caffeine, and periods. Show it to your GP. There are medicines that can stop migraines from coming.'],
      },
      {
        heading: 'See a GP if',
        list: ['You often get headaches, or they\'re getting worse.', 'You get a migraine more than once a week, or around your period.'],
      },
      {
        heading: 'Call 999, or go to A&E, if',
        list: ['It started suddenly, and it hurts more than anything.', 'You can\'t speak, see, walk or remember properly, or part of your face or body is weak or numb.', 'You\'re very sleepy or confused, or you\'ve had a fit.', 'Your neck is stiff, light hurts your eyes, and you\'re very hot.', 'You\'ve had a bang on the head in the last three months.'],
      },
    ],
    sources: [
      { name: 'NHS: Migraine', url: 'https://www.nhs.uk/conditions/migraine/' },
      { name: 'NHS: Headaches', url: 'https://www.nhs.uk/conditions/headaches/' },
    ],
    module: 'health/doctor',
  },
  {
    id: 'always-tired',
    icon: 'clock',
    title: 'Tired all the time? Where to start',
    summary: 'Often it\'s sleep, stress or growing up. What to change first, and when it\'s worth a blood test.',
    also: 'tiredness fatigue exhausted exhaustion no energy sleepy iron anaemia diabetes glandular fever run down',
    spaces: ['wellbeing'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'The usual reasons',
        list: ['Not enough sleep, or sleep at a different time each night.', 'Stress, worry or feeling low.', 'Hormones. They change a lot in your teens.', 'Not moving much, or not eating well.', 'An illness, such as glandular fever. It can leave you tired for a while.'],
      },
      {
        heading: 'Change these first',
        list: ['Go to bed and get up at the same times.', 'Put your phone down an hour before bed.', 'No food, caffeine or exercise in the last couple of hours.', 'Move every day, even if it\'s only a walk.'],
      },
      {
        heading: 'See a GP if',
        list: ['It\'s been a few weeks, and you don\'t know why.', 'It gets in the way of school, work or seeing people.', 'You\'re pale and out of breath, or you can feel your heart thumping. You may be low on iron, which is common if your periods are heavy.', 'Somebody has heard you gasp or choke in your sleep.'],
      },
      {
        heading: 'Don\'t wait for this one',
        text: ['Are you very thirsty, peeing a lot, tired and getting thinner? Those are the four signs of type 1 diabetes. Ask for a GP today, or call 111. If you\'re also being sick, very sleepy or breathing fast, call 999.'],
      },
      {
        heading: 'What to say',
        text: ['"I\'ve been tired every day for six weeks. I\'ve stopped going to football because of it." How long it\'s been, and what you\'ve stopped doing, tell a GP more than "I\'m a bit tired". They may take some blood, to look for the common causes.'],
      },
    ],
    sources: [
      { name: 'NHS: Tiredness and fatigue', url: 'https://www.nhs.uk/conditions/tiredness-and-fatigue/' },
      { name: 'NHS: Type 1 diabetes', url: 'https://www.nhs.uk/conditions/type-1-diabetes/symptoms/' },
      { name: 'NHS: Low iron', url: 'https://www.nhs.uk/conditions/iron-deficiency-anaemia/' },
    ],
    module: 'body/sleep',
  },
  {
    id: 'it-stings-when-you-pee',
    icon: 'glass',
    title: 'It stings when you pee: what it is, and who can help',
    summary: 'It\'s probably a water infection, and they\'re very common. Who to see, what helps, and when it can\'t wait.',
    also: 'uti urinary tract infection cystitis pee peeing wee burning burns hurts kidney water infection bladder',
    spaces: ['wellbeing'],
    minAge: 13,
    quiet: true,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'What it feels like',
        list: ['It burns or stings when you pee.', 'You need to go a lot, and in a hurry.', 'Your pee is cloudy, or there\'s blood in it.', 'Your lower tummy hurts.'],
        after: 'It\'s called a urinary tract infection, or UTI. If it\'s in your bladder, people call it cystitis. Anybody can get one.',
      },
      {
        heading: 'Who to see',
        list: ['Under 16: a GP, as soon as you can. If you can\'t see one, call 111.', 'A woman or girl of 16 or over, who isn\'t pregnant: a pharmacist. In England, they can give you the same medicine as a GP, and you don\'t need an appointment.', 'A man or boy, or anybody who\'s pregnant, has diabetes or keeps getting them: a GP.'],
      },
      {
        heading: 'What helps',
        list: ['Drink enough for your pee to be pale.', 'Rest, and take paracetamol if it hurts.', 'If you\'re given antibiotics, take them all, even when you feel better.'],
      },
      {
        heading: 'When it can\'t wait',
        list: ['You\'re very hot, cold or shivery, or your back hurts just under your ribs. Call 111 today, because it may have reached your kidneys.', 'You\'re confused, very sleepy or struggling to speak. Call 999.'],
      },
      {
        heading: 'How to say it',
        text: ['"It hurts when I pee. Is there somewhere private?" Pharmacists and doctors hear it every day, and many pharmacies have a small room for it.'],
      },
    ],
    sources: [
      { name: 'NHS: Urinary tract infections', url: 'https://www.nhs.uk/conditions/urinary-tract-infections-utis/' },
    ],
    module: 'health/pharmacy',
  },
  {
    id: 'periods-that-keep-changing',
    icon: 'again',
    title: 'Periods that come late, hardly ever, or all over the place',
    summary: 'In the first years, that\'s normal. What can change them, when to see a GP, and why PCOS has a new name.',
    also: 'irregular periods pcos pmos polycystic ovary ovaries missed skipped late hormones facial hair thyroid',
    spaces: ['wellbeing'],
    minAge: 13,
    quiet: true,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'How often is normal?',
        text: ['Count from the first day of one period to the first day of the next. It\'s about 28 days for many people, and anything from 21 to 35 is regular. When your periods have only just started, they can take a while to settle.'],
      },
      {
        heading: 'What can change them',
        list: ['Stress.', 'Losing or gaining a lot of weight.', 'Doing too much exercise.', 'Some kinds of contraception.', 'Being pregnant. If you might be, do a test.'],
      },
      {
        heading: 'PCOS, now called PMOS',
        text: ['It\'s a hormone condition, and it often starts in your teens. You may have long gaps between periods, more hair on your face or body, oily skin and spots, or feel very tired. Some people have no signs at all.', 'The NHS now calls it PMOS, which is short for polyendocrine metabolic ovarian syndrome. You\'ll still see both names. There isn\'t a cure, but there\'s a lot that helps.'],
      },
      {
        heading: 'See a GP if',
        list: ['You\'ve missed three in a row.', 'You\'re 15, and you haven\'t started.', 'They used to be regular, and now they aren\'t.', 'They last longer than seven days, or you bleed in between.'],
      },
      {
        heading: 'What happens there',
        text: ['They\'ll ask about your periods, so bring the dates on your phone. They may take some blood. You can ask for a female doctor, and you can bring somebody with you.'],
      },
    ],
    sources: [
      { name: 'NHS: Irregular periods', url: 'https://www.nhs.uk/conditions/irregular-periods/' },
      { name: 'NHS: Missed or late periods', url: 'https://www.nhs.uk/conditions/stopped-or-missed-periods/' },
      { name: 'NHS: PMOS', url: 'https://www.nhs.uk/conditions/polycystic-ovary-syndrome-pcos/' },
    ],
    module: 'growing/periods',
  },
  {
    id: 'ocd-bipolar-psychosis',
    icon: 'grow',
    title: 'OCD, bipolar and psychosis: what the words really mean',
    summary: 'People use them as jokes. They\'re real illnesses, there are treatments that work, and it helps to ask early.',
    also: 'obsessive compulsive disorder intrusive thoughts schizophrenia hearing voices mania manic antidepressants antidepressant sertraline medication tablets mental illness diagnosis',
    spaces: ['wellbeing'],
    minAge: 13,
    quiet: true,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'OCD',
        text: ['It isn\'t liking things tidy. It\'s a thought that upsets you and keeps coming back, and then something that you feel you have to do to make it stop. You might check, count, wash or ask, again and again.', 'Having a horrible thought isn\'t the same as wanting it, or doing it.'],
      },
      {
        heading: 'Bipolar',
        text: ['It isn\'t being moody. It\'s very high and very low moods that last for days or weeks. On a high, somebody might hardly sleep, talk very fast, and spend money that they don\'t have.'],
      },
      {
        heading: 'Psychosis',
        text: ['It\'s when somebody loses touch with what\'s real. They might hear voices, or be sure of something that isn\'t true. To them, it feels completely real. Stress, a shock, drugs or another illness can set it off.'],
      },
      {
        heading: 'If it might be you',
        text: ['You haven\'t done anything wrong, and a doctor will have heard it before. See a GP, and take somebody with you if that\'s easier. If you\'re hearing or seeing things that other people don\'t, go straight away. The sooner it\'s treated, the better that works.'],
      },
      {
        heading: 'What treatment is',
        text: ['It\'s often talking, medicine, or both. Antidepressants are used for more than low mood. They take a week or two to start working, and up to eight weeks to work fully. If you feel worse after you start, tell your doctor straight away, and don\'t stop suddenly on your own.'],
      },
      {
        heading: 'If it\'s a friend',
        text: ['Listen, and don\'t judge. Ask what would help. Offer to go with them. If you think that they\'re in danger, call 999, or call 111 and choose the mental health option.', 'You can help by not using the words as jokes, too. "I like it tidy" says what you mean.'],
      },
    ],
    sources: [
      { name: 'NHS: OCD', url: 'https://www.nhs.uk/mental-health/conditions/obsessive-compulsive-disorder-ocd/overview/' },
      { name: 'NHS: Bipolar disorder', url: 'https://www.nhs.uk/mental-health/conditions/bipolar-disorder/overview/' },
      { name: 'NHS: Psychosis', url: 'https://www.nhs.uk/mental-health/conditions/psychosis/overview/' },
      { name: 'NHS: Antidepressants', url: 'https://www.nhs.uk/mental-health/talking-therapies-medicine-treatments/medicines-and-psychiatry/antidepressants/overview/' },
      { name: 'YoungMinds: Psychosis', url: 'https://www.youngminds.org.uk/young-person/mental-health-conditions/psychosis/' },
    ],
    module: 'talking/asking',
  },
  {
    id: 'eating-well-without-counting',
    icon: 'fridge',
    title: 'Eating well, without counting anything',
    summary: 'No numbers, and no banned foods. What a good week of eating looks like, and who to talk to if food has become hard.',
    also: 'healthy eating diet nutrition food balanced fruit vegetables veg five day meals fibre protein lose losing gain gaining weight',
    spaces: ['wellbeing', 'living'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Think about the week, not the plate',
        text: ['You don\'t have to get every meal right. If it\'s about right over a day, or even a week, that\'s fine.'],
      },
      {
        heading: 'What goes in',
        list: ['About a third is fruit and vegetables. Frozen, tinned and dried all count.', 'About a third is bread, rice, pasta or potatoes. Brown or wholegrain keeps you full for longer.', 'Some beans, lentils, eggs, fish or meat.', 'Some milk, cheese or yoghurt, or a plant version.', 'A little oil or spread.'],
        after: 'Crisps, cake and fizzy drinks aren\'t banned. Have them less often, and have less of them.',
      },
      {
        heading: 'Five a day is easier than it sounds',
        text: ['One apple is a portion. So is one banana. Vegetables in a stew or a pasta sauce count too. A small glass of juice counts once, and so do beans. Potatoes don\'t, but sweet potatoes do.'],
      },
      {
        heading: 'Drinks',
        text: ['Have six to eight glasses a day, and more when it\'s hot. Water, milk, tea and squash without sugar all count. If your pee is pale, you\'re drinking enough.'],
      },
      {
        heading: 'If food has become hard',
        text: ['Do you think about food or your body for most of the day? Are you scared to eat, or hiding what you eat? You don\'t have to look ill to get help. Talk to a GP, or somebody you trust. The charity Beat listens in confidence, on 0808 801 0677.'],
      },
    ],
    sources: [
      { name: 'NHS: The Eatwell Guide', url: 'https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/the-eatwell-guide/' },
      { name: 'NHS: What counts as five a day', url: 'https://www.nhs.uk/live-well/eat-well/5-a-day/5-a-day-what-counts/' },
    ],
    module: 'kitchen/cooking',
  },
  {
    id: 'free-eye-test',
    icon: 'target',
    title: 'Can\'t see the board? Eye tests are free while you\'re at school',
    summary: 'Who gets a free test, who gets money towards glasses, and what to say at the shop so that you don\'t pay more than you need to.',
    also: 'glasses cheap glasses contact lenses optician eye test sight test voucher free nhs blurry headaches board',
    spaces: ['wellbeing', 'money'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Signs that you need one',
        list: ['You screw up your eyes to read the board, or a bus number.', 'You get headaches after reading or screens.', 'You hold your phone closer than your friends do.'],
      },
      {
        heading: 'Who gets a free test in England',
        list: ['Everybody under 16.', 'Everybody who is 16, 17 or 18 and in full-time education.', 'People who have diabetes.', 'People who get some benefits, or whose parents do, up to the age of 20.'],
        after: 'Wales has almost the same list. In Scotland, NHS eye tests are free for everybody who lives in the UK.',
      },
      {
        heading: 'Money towards the glasses',
        text: ['If you\'re under 16, or under 19 and in full-time education, you get an NHS voucher too. It takes an amount off the price, and the optician works out how much.'],
      },
      {
        heading: 'What to say at the shop',
        list: ['"Can I have an NHS test, please? I\'m at school."', '"Which glasses can I have for the voucher, with nothing to pay?"', '"Can I have a copy of my prescription?" It\'s yours, and you can take it to another shop.'],
      },
      {
        heading: 'If you\'re older, and money is tight',
        text: ['Look up the NHS Low Income Scheme. It can help with eye tests, glasses, teeth and prescriptions, and you can apply even if you don\'t get any benefits.'],
      },
    ],
    sources: [
      { name: 'NHS: Free eye tests and optical vouchers', url: 'https://www.nhs.uk/nhs-services/opticians/free-nhs-eye-tests-and-optical-vouchers/' },
      { name: 'NHS: Low Income Scheme', url: 'https://www.nhs.uk/nhs-services/help-with-health-costs/nhs-low-income-scheme-lis/' },
      { name: 'NHS: Visiting an optician', url: 'https://www.nhs.uk/nhs-services/opticians/visiting-an-optician/' },
      { name: 'mygov.scot: Free eye tests', url: 'https://www.mygov.scot/free-eye-tests' },
      { name: 'GOV.WALES: Help with eye care costs', url: 'https://gov.wales/get-help-nhs-eye-care-costs' },
    ],
    module: 'health/pharmacy',
  },
  {
    id: 'itchy-skin-and-sore-toes',
    icon: 'shield',
    title: 'Itchy skin, bitten nails and a sore toe: what helps',
    summary: 'Three small things that can spoil your day. What you can do at home, and when to show somebody.',
    also: 'eczema dry skin itching rash nail biting bite nails ingrown toenail toe foot feet cream moisturiser',
    spaces: ['wellbeing'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Dry, itchy skin: it could be eczema',
        text: ['It\'s common on elbows, knees and hands. It can look red, purple, grey, or lighter or darker than the rest of your skin. You can\'t catch it from anybody, and it comes and goes.'],
        list: ['Use a moisturiser called an emollient, at least twice a day, even when your skin looks better.', 'Wash with it too, and not with soap.', 'Rub the itch gently with a finger. Scratching makes it worse.', 'Keep it away from flames. Cloth with the cream on it can catch fire.'],
        after: 'A pharmacist can help with a small, dry patch. See a GP if it doesn\'t get better. Is it weeping, crusty, hot or sore? Ask for an urgent appointment, or call 111.',
      },
      {
        heading: 'Nails that you bite',
        list: ['Keep them short, so that there\'s less to bite.', 'Put hand cream on them often.', 'Notice when you do it. Is it in lessons, or when you\'re worried? Give your hands something else to do then.'],
        after: 'Is the skin around a nail red, swollen and warm? Show a GP.',
      },
      {
        heading: 'A nail that grows into your toe',
        list: ['Soak your foot in warm, salty water, and keep it dry for the rest of the day.', 'Wear wide shoes, or sandals.', 'Don\'t cut the nail or pick at it. Let it grow out.'],
        after: 'Is there pus, or do you feel hot and shivery? See a GP. If you have diabetes, see one straight away. After that, cut your toenails straight across, and not too short.',
      },
    ],
    sources: [
      { name: 'NHS: Atopic eczema', url: 'https://www.nhs.uk/conditions/atopic-eczema/' },
      { name: 'NHS: Nail problems', url: 'https://www.nhs.uk/conditions/nail-problems/' },
      { name: 'NHS: Ingrown toenail', url: 'https://www.nhs.uk/conditions/ingrown-toenail/' },
    ],
    module: 'health/pharmacy',
    game: 'clinic',
  },
  {
    id: 'when-you-dislike-how-you-look',
    icon: 'photo',
    title: 'You don\'t like how you look? What helps, and when it\'s more',
    summary: 'In one UK survey, more than a third of teenagers said that their body upset them. What makes it worse, what makes it better, and who to tell.',
    also: 'body image ugly appearance mirror face skin nose hair height selfies filters comparing confidence bdd body dysmorphia dysmorphic',
    spaces: ['wellbeing'],
    minAge: 13,
    quiet: true,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'It\'s common, and it isn\'t vain',
        text: ['Nearly everybody has a part that they look at too much. It often starts when your body is changing, and you\'re next to friends who have changed sooner, or later.'],
      },
      {
        heading: 'What makes it louder',
        list: ['Photos that have been posed, lit and edited, all day long. Four in ten teenagers said that pictures on social media made them worry about their body.', 'Friends or family who talk about how people look, even as a joke.', 'Looking for it in every mirror and window that you pass.'],
      },
      {
        heading: 'What you can do this week',
        list: ['Unfollow three accounts that leave you feeling worse. Follow three that are about something you like doing.', 'Leave your own photos alone for a few days: no zooming in, and no filters.', 'Say one thing that your body did for you today. It carried the shopping, or it got you through PE.', 'Would you say it to a friend? If not, don\'t say it to yourself.', 'Ask the people at home to talk about something else. "Can we not talk about how people look?" is enough.'],
      },
      {
        heading: 'If somebody else is saying it',
        text: ['Then it\'s bullying, and the problem is what they\'re doing. Keep what they send, and tell an adult.'],
      },
      {
        heading: 'When to tell somebody',
        text: ['Do you think about it for hours, or hide from mirrors, photos or your friends? Do you spend a long time trying to cover up something that nobody else can see? There\'s a name for that: body dysmorphic disorder, or BDD. It can be treated, and it doesn\'t often go away on its own.', 'Tell a GP, or an adult you trust. You can show them this page. If it has changed how you eat, the charity Beat listens in confidence, on 0808 801 0677.'],
      },
    ],
    sources: [
      { name: 'YoungMinds: Body image', url: 'https://www.youngminds.org.uk/young-person/coping-with-life/body-image/' },
      { name: 'Mental Health Foundation: Body image report', url: 'https://www.mentalhealth.org.uk/explore-mental-health/articles/body-image-report-executive-summary' },
      { name: 'NHS: Body dysmorphic disorder', url: 'https://www.nhs.uk/mental-health/conditions/body-dysmorphia/' },
    ],
    module: 'mind/thoughts',
    game: 'reframe',
  },
];
