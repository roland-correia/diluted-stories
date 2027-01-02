// Lessons for Growing, and the newer ones for Body and Emergencies (src/lib/lessons.ts). What they say is from the NHS,
// Brook and the Department for Education, read on 2 January 2027. Nothing here is medical advice, and
// food and weight are left out on purpose: search answers those with the charity Beat (src/lib/find.ts).

import type { Lesson } from '../lessons';

export const wellbeingLessons: Record<string, Lesson> = {
  'growing/changes': {
    opener: ['Puberty can start at any time from 8 to 14, and it goes on for years.', 'Almost everyone thinks that they\'re too early, too late or too odd.'],
    sections: [
      {
        heading: 'What happens to almost everyone',
        points: [
          { term: 'Hair.', text: 'Under your arms, between your legs, and on your legs and face.' },
          { term: 'Sweat.', text: 'More of it, and it smells. Soap, water and clean clothes sort it out.' },
          { term: 'Spots.', text: 'On your face, and sometimes your back or chest.' },
          { term: 'Your voice.', text: 'It gets deeper, and it may jump about on the way there.' },
          { term: 'Your mood.', text: 'It can change fast. That\'s your hormones, and everything else that\'s going on.' },
        ],
      },
      {
        heading: 'What people worry about, and needn\'t',
        table: {
          head: ['The worry', 'What\'s true'],
          rows: [
            ['"One breast is bigger than the other"', 'It\'s common. They often grow at different speeds.'],
            ['"I\'m a boy, and my chest is sore"', 'Boys can have some breast tissue growing for a while. It can feel tender.'],
            ['"It gets hard for no reason"', 'Erections can come at any time in puberty, even when you aren\'t thinking about sex.'],
            ['"There\'s something in my pants"', 'A little clear or milky discharge is normal. If it itches, smells bad or changes, see a doctor.'],
          ],
        },
      },
      {
        heading: 'See a doctor if',
        mark: 'dot',
        items: ['It started before you were 8', 'Nothing has started by the time you\'re 15', 'Something hurts, itches or worries you'],
        after: 'It\'s usually nothing. You can go on your own, and you can write it down instead of saying it.',
      },
    ],
    habit: { name: 'Ask one person', text: 'I\'ll choose one adult that I can ask anything, and ask them one thing this month.' },
  },
  'growing/periods': {
    opener: ['About half of the people you know have periods, will have them, or used to.', 'So this one is for everybody.'],
    sections: [
      {
        heading: 'The basics',
        points: [
          { term: 'When.', text: 'Often at about 12. Any time from 8 to 17 can be normal. See a doctor if yours haven\'t started by 15.' },
          { term: 'How often.', text: 'Every 23 to 35 days, once they settle. That can take months.' },
          { term: 'How long.', text: 'From 2 to 7 days.' },
          { term: 'How much.', text: 'About 1 to 5 tablespoons in all. It looks like more.' },
        ],
      },
      {
        heading: 'What to use',
        table: {
          head: ['What', 'Good to know'],
          rows: [
            ['Pads', 'They stick to your pants. An easy way to start.'],
            ['Period pants', 'You wear them, wash them, and wear them again.'],
            ['Tampons', 'They go inside. They can\'t get lost. Change them as often as the leaflet says.'],
            ['Cups', 'They collect the blood. Wash them, and use them again.'],
          ],
        },
        after: 'None of them is better than the rest. In England, state schools and colleges can order them for free, so ask for some.',
      },
      {
        heading: 'If it hurts',
        items: ['A hot water bottle, wrapped in a towel', 'A warm bath', 'A walk, or some slow stretching', 'Paracetamol or ibuprofen, if you can take them'],
      },
      {
        heading: 'See a doctor if',
        mark: 'dot',
        items: ['It stops you going to school, to work or out', 'You change your pad or tampon every hour or two', 'It lasts for more than 7 days', 'You bleed between periods'],
        after: 'If you suddenly feel ill with a tampon or a cup in, take it out, call 111 and tell them. In an emergency, call 999.',
      },
    ],
    habit: { name: 'A spare in every bag', text: 'I\'ll keep a pad in my bag, for me or for whoever needs it.' },
  },
  'growing/skin': {
    opener: ['Spots are very common while you\'re growing up.', 'They aren\'t a sign that you\'re dirty, and they can be treated.'],
    sections: [
      {
        heading: 'Do this, leave that',
        table: {
          head: ['Helps', 'Makes it worse'],
          rows: [
            ['A gentle wash, twice a day', 'Scrubbing'],
            ['Taking your make-up off at night', 'Picking and squeezing'],
            ['Things that say "non-comedogenic"', 'Heavy, greasy creams'],
            ['One treatment, as it says on the packet', 'Five new ones at once'],
          ],
        },
      },
      {
        heading: 'Who to ask',
        points: [
          { term: 'A pharmacist first.', text: 'It\'s free, and you don\'t need an appointment. Ask about benzoyl peroxide or salicylic acid.' },
          { term: 'A doctor next.', text: 'If it isn\'t getting better, if spots are deep, sore or leave scars, or if it\'s getting you down.' },
        ],
      },
      {
        heading: 'Before you buy something from a video',
        items: ['Was the person paid to say it?', 'Is there a filter on the picture?', 'What does a pharmacist think?'],
        ordered: true,
      },
    ],
    habit: { name: 'Hands off', text: 'When I want to squeeze a spot, I\'ll wash my hands and walk away from the mirror.' },
  },
  'growing/checks': {
    opener: ['You don\'t need to know what\'s "normal". You need to know what\'s normal for you.', 'Then, if something changes, you\'ll notice.'],
    sections: [
      {
        heading: 'Once a month',
        points: [
          { term: 'Testicles.', text: 'After a warm bath or shower, roll each one gently between your finger and thumb. It should feel smooth. Start from puberty.' },
          { term: 'Breasts or chest.', text: 'Look in a mirror. Then feel all over, up to your collarbone and under your arms.' },
        ],
        after: 'One a bit bigger than the other is common. A change is what you\'re looking for.',
      },
      {
        heading: 'See a GP about',
        mark: 'dot',
        items: ['A new lump or swelling.', 'A change in size, shape or skin.', 'An ache or a pain that doesn\'t go away.', 'Anything that isn\'t normal for you.'],
        after: 'Most of the time, it\'s something harmless. If it isn\'t, finding it early makes it easier to treat.',
      },
      {
        heading: 'The HPV vaccine',
        text: 'It protects against a common virus that can cause several kinds of cancer. Schools in England offer it in Year 8. If you missed it, most people can have it for free until they\'re 25. From 25, women and anybody with a cervix are invited for cervical screening too.',
      },
    ],
    habit: { name: 'First of the month', text: 'On the first of the month, I\'ll take a minute after my shower to check.' },
  },
  // From the NHS, the British Nutrition Foundation and Norfolk's NHS site for young people, read on 2 January 2027.
  'body/muscle': {
    opener: ['Muscle is built slowly, by training, eating and sleeping.', 'Anything that promises a shortcut is selling you something.'],
    sections: [
      {
        heading: 'What people offer you',
        table: {
          head: ['It is', 'Worth knowing'],
          rows: [
            ['Protein powder', 'Most people get enough from food. Extra doesn\'t mean bigger.'],
            ['Creatine', 'It can help adult athletes at some things. Ask a doctor first if you\'re under 18.'],
            ['"Fat burners"', 'Some of the ones sold online are illegal, and can do real harm.'],
            ['Steroids', 'In the UK, only a doctor can prescribe them. Giving or selling them is a crime.'],
          ],
        },
      },
      {
        heading: 'What steroids can do',
        points: [
          { term: 'Your heart.', text: 'Heart attacks, strokes and high blood pressure.' },
          { term: 'Your mood.', text: 'Anger, mood swings, and seeing danger that isn\'t there.' },
          { term: 'Your body.', text: 'Bad acne, hair loss, and trouble having children later.' },
          { term: 'Your height.', text: 'If you\'re still growing, they can stop it.' },
        ],
        after: 'Already taking them? A GP can help you to stop safely, and won\'t tell you off.',
      },
      {
        heading: 'When the mirror lies',
        text: 'Some people see someone small, whatever they weigh or lift. If how you look is on your mind most of the day, talk to a GP. It\'s common in teenagers, and it can get better.',
      },
    ],
    habit: { name: 'Ask what they\'re selling', text: 'When a video tells me what to take, I\'ll ask who gets paid if I buy it.' },
  },
  // First aid, from the NHS, read on 2 January 2027.
  'aid/fits': {
    opener: ['A seizure looks frightening. Most seizures stop by themselves.', 'Your job is to keep the person safe until it does.'],
    sections: [
      {
        heading: 'While it is happening',
        items: ['Look at the clock.', 'Put something soft under their head.', 'Move hard or sharp things out of the way. Loosen anything tight at their neck.', 'Stay with them.'],
        ordered: true,
        after: 'Only move them if they\'re in danger, like in a road. Never put anything in their mouth.',
      },
      {
        heading: 'Call 999 if',
        points: [
          { term: 'It\'s their first.', text: 'Or you don\'t know if it is.' },
          { term: 'It goes on.', text: 'Longer than is usual for them, or longer than five minutes.' },
          { term: 'It comes back.', text: 'One after another, without waking up in between.' },
          { term: 'They\'re hurt.', text: 'Or they can\'t breathe well afterwards.' },
        ],
      },
      {
        heading: 'When it stops',
        text: 'Turn them on their side, and talk to them calmly. Nothing to eat or drink until they\'re fully awake. In a wheelchair? Put the brakes on, leave the belt on, and hold up their head.',
      },
    ],
    habit: { name: 'Ask my friend', text: 'If a friend has epilepsy, I\'ll ask what they\'d like me to do if they have a seizure.' },
  },
  'aid/allergy': {
    opener: ['Most allergies are a nuisance. A few can kill in minutes.', 'An adrenaline pen buys time, and anybody can use one.'],
    sections: [
      {
        heading: 'It\'s an emergency if',
        mark: 'dot',
        items: ['Their lips, tongue or throat swell up.', 'They wheeze, or struggle to breathe or swallow.', 'They go pale, blue or grey, or feel cold.', 'They\'re suddenly dizzy or confused, or they faint.'],
        after: 'They may have an itchy rash too. Not everybody does. On darker skin, look for a change of colour on the palms of their hands.',
      },
      {
        heading: 'What to do',
        items: ['Use the pen. The steps are on the side.', 'Call 999. Say "anaphylaxis" (an-a-fil-ax-is).', 'Lie them down. If it\'s hard to breathe, let them sit up slowly.', 'No better after five minutes? Use the second pen.'],
        ordered: true,
        after: 'They shouldn\'t stand or walk, even if they feel better.',
      },
    ],
    habit: { name: 'Where\'s your pen?', text: 'If a friend has an adrenaline pen, I\'ll ask where they keep it and how it works.' },
  },
  'aid/faints': {
    opener: ['Fainting is usually nothing serious. The fall can be.', 'Three common things, and what to do about each.'],
    sections: [
      {
        heading: 'Somebody faints',
        points: [
          { term: 'Are they breathing?', text: 'Tilt their head back, and listen for ten seconds. If not, call 999 and start CPR.' },
          { term: 'Lay them flat.', text: 'Lift their legs. If they\'re pregnant, lay them on their side.' },
          { term: 'Wait.', text: 'Most people wake up within 30 seconds. If they don\'t within a minute, call 999.' },
        ],
        after: 'Call 999 too if it happened while they were exercising or lying down, or if their chest hurts.',
      },
      {
        heading: 'Low blood sugar',
        text: 'It can happen to people with diabetes: shaky, sweaty, hungry, cross or confused. Give them juice, a sugary drink or four big jelly babies. Check again in 10 to 15 minutes. If they pass out, give them nothing by mouth, put them on their side and call 999.',
      },
      {
        heading: 'A nosebleed',
        text: 'Sit down and lean forward. Pinch just above the nostrils for 10 to 15 minutes, and breathe through your mouth. Go to A&E if it lasts longer than that, or if it started with a knock to the head.',
      },
    ],
    habit: { name: 'Eat, drink, sit', text: 'On a hot day, I\'ll eat something, take water, and sit down if I feel dizzy.' },
  },
  // From the NHS and the British Red Cross, read on 2 January 2027.
  'aid/sprains': {
    opener: ['Most twisted ankles get better at home.', 'You can\'t always tell a sprain from a break, so know which signs need a hospital.'],
    sections: [
      {
        heading: 'The first few days',
        points: [
          { term: 'Rest.', text: 'Stop playing. Keep your weight off it if you can.' },
          { term: 'Cold.', text: 'Frozen peas in a tea towel, for up to 20 minutes. Again every two to three hours.' },
          { term: 'Wrap.', text: 'A bandage in the day. Snug, but not tight.' },
          { term: 'Raise.', text: 'Put it up on a pillow.' },
        ],
        after: 'Leave out heat, alcohol and massage for the first couple of days. When it stops hurting to move it, keep it moving.',
      },
      {
        heading: 'Who should look at it?',
        table: {
          head: ['What you see', 'Where to go'],
          rows: [
            ['It hurts, but you can use it', 'Look after it at home. A pharmacist can help.'],
            ['You can\'t stand on it, or it\'s getting worse', 'Call 111, or go to an urgent treatment centre.'],
            ['It\'s the wrong shape or colour, or it\'s numb or tingling', 'A&E, or call 999.'],
            ['A bone is showing, or it\'s bleeding a lot', 'Call 999.'],
          ],
        },
      },
      {
        heading: 'If it might be broken',
        mark: 'no',
        items: ['Don\'t try to straighten it.', 'Don\'t eat or drink, in case they have to operate.', 'Don\'t drive yourself.'],
        after: 'Hold it still with a cushion or a rolled-up jumper, and take off any rings or a watch.',
      },
    ],
    habit: { name: 'Peas in the freezer', text: 'I\'ll check that there\'s something frozen at home that I could wrap in a tea towel.' },
  },
  // From the NHS, read on 2 January 2027.
  'aid/weather': {
    opener: ['Your body likes to be at about 37 degrees.', 'Too far either way is an emergency, and it starts with small signs.'],
    sections: [
      {
        heading: 'Too hot',
        text: 'Tired, dizzy, sick, sweaty, very thirsty, and a headache. That\'s heat exhaustion, and you can treat it.',
        items: ['Move them somewhere cool.', 'Take off a jacket, a hat or socks.', 'Give them plenty of water, or a sports drink.', 'Wet their skin, and fan them.'],
        ordered: true,
        after: 'Stay with them. They should feel better within 30 minutes.',
      },
      {
        heading: 'Heatstroke: call 999',
        mark: 'dot',
        items: ['No better after 30 minutes of cooling.', 'Hot skin that isn\'t sweating.', 'Confused, clumsy or very restless.', 'Breathing fast, having a fit, or passing out.'],
        after: 'Keep cooling them until help comes.',
      },
      {
        heading: 'Too cold: call 999',
        text: 'Shivering, pale and cold, slow breathing, slurred words, tired or confused. While you wait:',
        items: ['Get them indoors, or out of the wind.', 'Take off wet clothes. Wrap them up, and cover their head.', 'Wide awake? Give them a warm drink and some chocolate.', 'Keep them talking.'],
        ordered: true,
        after: 'No hot bath, no hot water bottle, no rubbing and no alcohol. All four can make it worse.',
      },
    ],
    habit: { name: 'Look at the forecast', text: 'Before a long day outside, I\'ll look at the weather and pack for it: water and a hat, or something dry to put on.' },
  },
  'aid/bites': {
    opener: ['Most bites and stings only need soap, something cold and a few days.', 'A few need help quickly. Here\'s how to tell.'],
    sections: [
      {
        heading: 'Get it out, and get it clean',
        points: [
          { term: 'A bee or wasp sting.', text: 'Scrape it out sideways with a bank card or a fingernail. No tweezers, because they squeeze the poison in.' },
          { term: 'A tick.', text: 'Fine tweezers, close to the skin. Pull slowly, straight up.' },
          { term: 'A dog, a cat or a person.', text: 'Wash it with soap and warm water. Pat it dry, and cover it.' },
        ],
        after: 'Then something cold in a cloth, for up to 20 minutes. Try not to scratch.',
      },
      {
        heading: 'Call 111',
        mark: 'dot',
        items: ['You were bitten on the hand, foot, face or head, or by a person.', 'You were stung in the mouth or throat, near an eye, or more than once.', 'It\'s hot, leaking, swelling or getting worse.', 'You haven\'t had a tetanus jab in the last ten years, and an animal or a person bit you.'],
      },
      {
        heading: 'Call 999',
        items: ['Their lips, tongue or throat swell up, or they can\'t breathe well.', 'They\'re suddenly very dizzy or confused, or they pass out.', 'A snake bit them. Keep that part still, and don\'t tie, cut or suck it.'],
        mark: 'dot',
        after: 'The adder is the only wild snake in the UK with poison. It has a dark zigzag down its back.',
      },
    ],
    habit: { name: 'The long grass check', text: 'After a walk in long grass, I\'ll look for ticks behind my knees, under my arms and round my waist.' },
  },

  // -------------------------------------------------------------- when parents split up
  // From Cafcass, Cafcass Cymru and YoungMinds, read on 2 January 2027.
  'talking/separation': {
    opener: ['When parents split up, a lot changes at once.', 'It isn\'t your fault, and it isn\'t your job to fix it.'],
    sections: [
      {
        heading: 'What you\'re allowed to do',
        items: ['Love both of them.', 'Say no to passing on messages.', 'Say no to keeping a secret for one of them.', 'Be sad, angry or fine, whatever they feel.'],
        after: 'You can say, "Please talk to each other about that."',
      },
      {
        heading: 'What you can ask for',
        table: {
          head: ['When', 'You could say'],
          rows: [
            ['Nobody tells you anything', '"Where will I live, and when will I know?"'],
            ['Your things are always in the wrong house', '"Could I have two chargers, and one calendar that we can all see?"'],
            ['There\'s a new partner', '"Could we do something, just us two?"'],
            ['It\'s too much', '"Can I talk to you?" Say it to a teacher, a friend\'s parent, or Childline.'],
          ],
        },
      },
      {
        heading: 'If it goes to family court',
        points: [
          { term: 'Nobody\'s in trouble.', text: 'It isn\'t a court for crimes. A judge helps your family to decide.' },
          { term: 'You don\'t usually have to go.', text: 'Somebody may come and ask you what you\'d like. In England, they\'re from Cafcass.' },
          { term: 'The judge decides.', text: 'They\'ll hear what you want. It may not turn out that way, because they have to do what they think is best for you.' },
        ],
      },
      {
        heading: 'If somebody\'s getting hurt',
        text: 'Hitting, threats and being afraid at home aren\'t a normal part of splitting up. Ring Childline on 0800 1111. If somebody\'s in danger now, call 999.',
      },
    ],
    habit: { name: 'One person outside', text: 'I\'ll choose one person outside my family, and tell them how it\'s going.' },
  },
};
