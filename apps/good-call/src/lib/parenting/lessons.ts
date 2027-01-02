// Parenting's lessons (src/lib/lessons.ts): one for each of its modules. What they say is from the NHS,
// GOV.UK, the Child Accident Prevention Trust, the National Crime Agency and Zero to Three, read on
// 2 January 2027. Advice for babies and young children changes: read the source again before you
// change a number here. They need a health visitor's or a doctor's eye before release.

import type { Lesson } from '../lessons';

export const parentingLessons: Record<string, Lesson> = {
  // --------------------------------------------------------------- newborn
  'parent-newborn/safety': {
    opener: ['A few habits prevent most serious harm in the first weeks: safer sleep, never shaking, and asking for help early.'],
    sections: [
      {
        heading: 'Every sleep, day and night',
        items: ['On their back, with their feet at the bottom of the cot.', 'On a firm, flat mattress, with nothing else in there: no pillows, bumpers or toys.', 'In the same room as you, for at least the first six months.', 'In a room that\'s 16 to 20C, with their hat off.'],
        after: 'Never sleep with them on a sofa or in an armchair.',
      },
      {
        heading: 'When the crying won\'t stop',
        points: [
          { term: 'Check the simple things.', text: 'Hungry, wet, tired, windy, too hot or too cold.' },
          { term: 'Try something steady.', text: 'Hold them close, walk about, sing, or run a warm bath.' },
          { term: 'Put them down.', text: 'On their back, in the cot. Go into another room for ten minutes, and breathe. Never shake a baby.' },
          { term: 'Ring somebody.', text: 'Cry-sis is free on 0800 448 0737, from 9am to 10pm every day.' },
        ],
        after: 'Crying often builds up from about two weeks old, and eases at about three months.',
      },
      {
        heading: 'Who to ring, and when',
        table: {
          head: ['What you see', 'What to do'],
          rows: [
            ['Under 3 months, and 38C or more', 'Call 111 straight away.'],
            ['3 to 6 months, and 39C or more', 'Call 111 straight away.'],
            ['Floppy, hard to wake, or struggling to breathe', 'Call 999.'],
            ['A rash that doesn\'t fade when you press a glass on it', 'Call 999.'],
          ],
        },
        after: 'If something feels badly wrong, get help. You know what\'s normal for your baby.',
      },
    ],
    habit: { name: 'Back to sleep, every sleep', text: "On their back, in their own clear cot, day and night. Feeling sleepy while feeding on the sofa? Put the baby down first." },
  },
  'parent-newborn/bonding': {
    opener: ['Bonding grows over weeks, not in one moment. How the parents are coping matters too.'],
    sections: [
      {
        heading: 'Baby blues, or something more?',
        table: {
          head: ['What you notice', 'What to do'],
          rows: [
            ['Tearful, worried or cross, in the first two weeks', 'Rest, and tell somebody. It\'s very common, and it usually passes.'],
            ['It goes on after that, or it gets worse', 'Talk to your GP, midwife or health visitor.'],
            ['You feel hopeless, or like a bad parent', 'Talk to them this week. It\'s an illness, and treatment usually works.'],
            ['You think about hurting yourself or your baby', 'Call 111 and choose mental health. Call 999 if it can\'t wait.'],
          ],
        },
        after: 'It can start at any time in the first year. Dads and partners get it too.',
      },
      {
        heading: 'Will they take my baby away?',
        text: 'Lots of parents are afraid to ask for help because of this. The NHS says that it\'s very rare. Asking is what somebody who\'s looking after their baby does.',
      },
      {
        heading: 'Getting to know each other',
        items: ['Hold them against your skin.', 'Talk, sing, and copy the sounds that they make.', 'Look at their face when you feed or change them.', 'Share it out, so that each of you has something that\'s yours to do.'],
      },
    ],
    habit: { name: 'How are you, really?', text: 'Once a day, ask your partner or a friend how they really are, and answer the same question honestly yourself.' },
  },
  'parent-newborn/care': {
    opener: ['Feeding choices are yours. Routine checks and vaccinations protect your baby when they are most vulnerable.'],
    sections: [
      {
        heading: 'Who to ask',
        points: [
          { term: 'Breastfeeding?', text: 'The National Breastfeeding Helpline is open day and night, on 0300 100 0212.' },
          { term: 'Jabs?', text: 'Your GP\'s surgery. The first ones are at 8, 12 and 16 weeks.' },
          { term: 'Growing?', text: 'Your health visitor. Take the red book with you.' },
          { term: 'You?', text: 'Ask about yourself as well. They want to know how you are.' },
        ],
      },
      {
        heading: 'If you use formula',
        points: [
          { term: 'Clean.', text: 'Wash your hands, and sterilise the bottle and the teat every time.' },
          { term: 'Hot.', text: 'Use fresh tap water. Boil it, and let it cool for no more than 30 minutes.' },
          { term: 'Water first.', text: 'Then the powder. Use the scoop that came with it, and level it off.' },
          { term: 'Test it.', text: 'Cool it, then try a drop on the inside of your wrist. It shouldn\'t feel hot.' },
        ],
      },
    ],
    habit: { name: 'Write it down', text: 'Keep a note on your phone of dates for jabs and reviews, and questions to ask, so nothing depends on memory at 3am.' },
  },
  // --------------------------------------------------------------- baby
  'parent-baby/safety': {
    opener: ['Babies move before you expect them to, and most accidents at this age happen at home, in seconds.'],
    sections: [
      {
        heading: 'Small habits, big difference',
        table: {
          head: ['In your home', 'What to do'],
          rows: [
            ['A hot drink', 'Put it down, out of reach, before you pick them up. It can still scald after 15 minutes.'],
            ['The bath', 'Stay beside them the whole time. 5cm of water is enough to drown in.'],
            ['The changing table', 'Change them on the floor. Nobody falls off a floor.'],
            ['The stairs', 'Fit a gate at the top and the bottom.'],
            ['Grapes and small tomatoes', 'Cut them into quarters, lengthways.'],
          ],
        },
      },
      {
        heading: 'A bump on the head',
        points: [
          { term: 'Call 999.', text: 'If they won\'t wake, have a fit, or fell from higher than a metre. Under one? A bruise, a swelling or a big cut on the head counts too.' },
          { term: 'Call 111.', text: 'If they\'ve been sick, or anything else worries you.' },
          { term: 'Stay at home.', text: 'If they cried, settled and seem themselves. Keep an adult with them for 24 hours.' },
        ],
      },
      {
        heading: 'In the car',
        points: [
          { term: 'Facing backwards.', text: 'In a seat that goes by height, until they\'re over 15 months.' },
          { term: 'In the front?', text: 'Only if the airbag is switched off.' },
          { term: 'When you get there.', text: 'Lift them out. A car seat isn\'t a place for long sleeps.' },
        ],
      },
    ],
    habit: { name: 'The floor-level scan', text: "Get down to your baby's height and look for anything they could grab, swallow or pull over." },
  },
  'parent-baby/connection': {
    opener: ['Babies build trust through countless small moments of attention and return.'],
    sections: [
      {
        heading: 'Talking with somebody who can\'t talk',
        table: {
          head: ['They', 'You'],
          rows: [
            ['Point at a dog', '"A dog! A big, brown dog."'],
            ['Say "ba ba ba"', 'Say it back. Then wait for their turn.'],
            ['Drop the spoon again', '"Uh-oh! Where did it go?"'],
            ['Turn their head away', 'Stop for a bit. They\'ve had enough.'],
          ],
        },
        after: 'You don\'t need toys or a class. You need a minute, and your phone somewhere else.',
      },
      {
        heading: 'Saying goodbye',
        points: [
          { term: 'Before.', text: 'Play peekaboo. It teaches them that you come back.' },
          { term: 'When you go.', text: 'Smile, wave and leave. They notice if you\'re tense.' },
          { term: 'While you\'re out.', text: 'Leave something that smells of you, such as a scarf.' },
        ],
        after: 'Being clingy is common from about six months to three years old. It\'s usually a sign that you\'ve bonded well.',
      },
    ],
    habit: { name: 'Phone down, eyes up', text: 'Choose one routine, such as a feed or bath time, to be phone-free every day.' },
  },
  'parent-baby/growing': {
    opener: ["Development has a wide range of normal. Comparing babies tells you less than watching your own."],
    sections: [
      {
        heading: 'Ready for food?',
        ordered: true,
        items: ['They can sit up, and hold their head steady.', 'They can look at food, pick it up and put it in their mouth.', 'They swallow it, instead of pushing it out again.'],
        after: 'Look for all three, at around six months. Chewing their fists or waking in the night isn\'t a sign.',
      },
      {
        heading: 'Gagging, or choking?',
        table: {
          head: ['What you notice', 'What it is'],
          rows: [
            ['It\'s loud. Their eyes water, and food comes forward', 'Gagging. It\'s normal while they learn.'],
            ['It\'s quiet. They can\'t cough or cry', 'Choking. Shout for help, and give up to five sharp blows between the shoulder blades.'],
            ['Their lips, gums or nails look blue', 'An emergency. Have somebody call 999 while you help them.'],
          ],
        },
        after: 'Stay beside them whenever they eat. If the blows don\'t clear it, call 999, and they\'ll tell you what to do next.',
      },
      {
        heading: 'Sore gums',
        points: [
          { term: 'Try this.', text: 'A teething ring, cooled in the fridge. Not the freezer.' },
          { term: 'Leave this out.', text: 'Necklaces, and anything tied round their neck.' },
          { term: 'If it hurts.', text: 'Sugar-free paracetamol from 2 months, or ibuprofen from 3 months. Read the leaflet first, or ask a pharmacist.' },
        ],
      },
    ],
    habit: { name: "Watch, don't compare", text: 'Note one new thing your baby does, without checking what other babies are doing.' },
  },
  // --------------------------------------------------------------- toddler
  'parent-toddler/safety': {
    opener: ["Toddlers are fast and curious, and can't judge danger yet. A few habits remove most of the risk."],
    sections: [
      {
        heading: 'One room at a time',
        table: {
          head: ['Look for', 'Do this'],
          rows: [
            ['Button batteries', 'Check that the covers are shut. Lock up the spares, and the old ones too.'],
            ['Medicines and vapes', 'Lock them away, or keep them high up. A tricky lid only slows a child down.'],
            ['Washing capsules', 'Keep them out of sight. They\'re bright, and they look good to eat.'],
            ['Cords on blinds', 'Fix them up high, and move the bed away.'],
            ['Pans', 'Use the back rings, and turn the handles in.'],
          ],
        },
      },
      {
        heading: 'If they swallow something',
        points: [
          { term: 'A button battery.', text: 'Go to A&E now, or call 999. Don\'t wait to see what happens.' },
          { term: 'Medicine, cleaner or vape liquid.', text: 'Call 111 straight away. Call 999 if they\'re sleepy, having a fit or struggling to breathe.' },
          { term: 'Take it with you.', text: 'The packet, or the toy that the battery came from.' },
        ],
      },
      {
        heading: 'Near water',
        text: 'Drowning is often silent. Stay close enough to touch them. Empty the bath and the paddling pool as soon as they\'re out, and fence off a pond.',
      },
    ],
    habit: { name: 'Up and out of reach', text: 'Do a five-minute sweep: medicines, button batteries, hot drinks and cleaning products, up high or locked away.' },
  },
  'parent-toddler/feelings': {
    opener: ['A tantrum is a feeling too big to handle, not a plan to wind you up.'],
    sections: [
      {
        heading: 'Calm first, talk later',
        points: [
          { term: 'Soothe.', text: 'Say what they feel. "You\'re cross that it broke. I\'m here."' },
          { term: 'Stay close.', text: 'Offer a hug. It\'s fine if they don\'t want it yet.' },
          { term: 'Then talk.', text: 'When it\'s over, keep it short. "Next time, come and get me."' },
        ],
        after: 'While they\'re upset, they can\'t take in anything new. So the lesson comes last.',
      },
      {
        heading: 'What might be underneath',
        table: {
          head: ['What you see', 'It could be'],
          rows: [
            ['Screaming in a shop', 'Tired, hungry, or too much noise.'],
            ['Pinching the new baby', '"Do you still love me?"'],
            ['"No!" to everything', 'They want to choose something. Offer two things.'],
            ['Scared of the bath', 'The plug, the noise, or a slip last week.'],
          ],
        },
      },
    ],
    habit: { name: 'Name it, hold it', text: 'When feelings boil over, name the feeling and hold the limit: "You\'re cross. We\'re still leaving."' },
  },
  'parent-toddler/growing': {
    opener: ['Talking, potty training and independence arrive at different ages, and pressure slows them down.'],
    sections: [
      {
        heading: 'The potty',
        points: [
          { term: 'When.', text: 'Almost all children can learn between 18 months and two and a half. You don\'t have to wait for a sign.' },
          { term: 'How.', text: 'Try when they get up, after food, and before you go out. Praise them for trying.' },
          { term: 'Accidents.', text: 'They\'re normal. Clean up together, and carry on.' },
          { term: 'Nights.', text: 'Leave those for later. Being dry at night comes by itself.' },
        ],
        after: 'If it\'s hard, ask your health visitor. Some children need longer, or more help.',
      },
      {
        heading: 'Helping them talk',
        table: {
          head: ['Instead of', 'Try'],
          rows: [
            ['"No, say cat. Cat!"', '"Yes, it\'s a cat!"'],
            ['"Do you want a snack?"', '"An apple, or a banana?"'],
            ['Answering for them', 'Waiting. Give them time to find the word.'],
            ['Cooking in silence', '"I\'m stirring. Round and round."'],
          ],
        },
      },
      {
        heading: 'Food and teeth',
        points: [
          { term: 'Keep offering.', text: 'It can take ten tries or more to get used to a new food.' },
          { term: 'Look at the week.', text: 'Not at one dinner. If they don\'t want it, take it away without a word.' },
          { term: 'Brush for them.', text: 'Last thing at night, and one other time. Up to age 3, use a smear of toothpaste. From 3, a blob like a pea.' },
        ],
      },
    ],
    habit: { name: 'Narrate the day', text: 'Talk through what you are doing together, like "Socks on, now shoes", to build words without testing.' },
  },
  'parent-toddler/values': {
    opener: ["Biting, grabbing and \"Mine!\" are normal stages. Calm, consistent responses teach kindness best."],
    sections: [
      {
        heading: 'What they can manage yet',
        table: {
          head: ['You\'d like them to', 'At two, they can'],
          rows: [
            ['Share', 'Take turns, if you help. Sharing comes later, at about three and a half or four.'],
            ['Say sorry, and mean it', 'Help you to fetch a wet cloth or a teddy.'],
            ['Use words, not teeth', 'Learn one or two: "Stop!" or "Mine!"'],
            ['Remember the rule', 'Hear it again tomorrow. And the day after.'],
          ],
        },
      },
      {
        heading: 'When they bite or hit',
        points: [
          { term: 'Stop it.', text: 'Calmly, in a few words. "No biting. Biting hurts."' },
          { term: 'Go to the other child.', text: 'They get the attention first.' },
          { term: 'Give them the words.', text: '"You wanted the train. Say, my turn."' },
          { term: 'Look for the reason.', text: 'Tired, teething, or too much going on? Next time, you can get there first.' },
        ],
        after: 'Don\'t call them a biter. Children can grow into the names that we give them.',
      },
    ],
    habit: { name: 'Show the kind way', text: 'When they snatch or hit, calmly show what to do instead: "Gentle hands" or "Ask for a turn."' },
  },
  // --------------------------------------------------------------- preschool
  'parent-preschool/safety': {
    opener: ['Clear words and simple rules keep pre-schoolers safe: on roads, in crowds and with their bodies.'],
    sections: [
      {
        heading: 'Their body is theirs',
        points: [
          { term: 'Use the real names.', text: 'Penis, vulva, bottom. Say them the way you say elbow.' },
          { term: 'Explain private.', text: '"What\'s under your pants is private. If a doctor needs to look, I\'ll be there."' },
          { term: 'Sort out secrets.', text: '"A surprise party is fine. If a secret makes you feel bad, tell me."' },
          { term: 'Make telling safe.', text: '"You\'ll never be in trouble for telling me."' },
        ],
      },
      {
        heading: 'Crossing the road together',
        points: [
          { term: 'Think.', text: 'Find a safe place, away from parked cars and bends.' },
          { term: 'Stop.', text: 'Stand back from the kerb, and hold hands.' },
          { term: 'Look and listen.', text: 'All around. Some things you hear before you see them.' },
          { term: 'Say it out loud.', text: '"That car\'s fast, so we\'ll wait." They copy what you do.' },
        ],
        after: 'Children find it hard to judge speed and distance until they\'re at least eight.',
      },
    ],
    habit: { name: 'Practise the plan', text: 'Rehearse one safety rule as a game, such as what to do if they get lost.' },
  },
  'parent-preschool/feelings': {
    opener: ['Big changes, like starting school or losing someone, need honest words and lots of reassurance.'],
    sections: [
      {
        heading: 'Words that are true',
        table: {
          head: ['Instead of', 'Try'],
          rows: [
            ['"We lost Grandad"', '"Grandad died. His body stopped working."'],
            ['"He\'s gone to sleep"', '"He can\'t come back. I\'m sad too."'],
            ['"There\'s nothing to be scared of"', '"It feels scary. I\'m here."'],
            ['"Big boys don\'t cry"', '"It\'s all right to cry."'],
          ],
        },
      },
      {
        heading: 'Before a big change',
        items: ['Go and see it: the school, the house, the new bed.', 'Give them a job, like packing one box.', 'Keep bedtime the same.', 'Say who will pick them up, and when.'],
      },
      {
        heading: 'When they\'re angry',
        text: 'Give the anger a name, and draw it together. Is it a volcano? Now it\'s the two of you against the volcano, and not against each other.',
      },
    ],
    habit: { name: 'Best bit, hard bit', text: 'At bedtime, ask "What was the best bit and the hardest bit of today?" and just listen.' },
  },
  'parent-preschool/growing': {
    opener: ['Bedwetting and screen meltdowns are normal at this age, and calm routines help more than pressure.'],
    sections: [
      {
        heading: 'The road to bed',
        points: [
          { term: 'Up to an hour before.', text: 'Screens off. The light makes it harder to sleep.' },
          { term: 'Half an hour before.', text: 'The same things, in the same order. Bath, teeth, one story.' },
          { term: 'If they get up.', text: 'Take them back, with hardly a word. Be as boring as you can.' },
        ],
      },
      {
        heading: 'If the bed\'s wet',
        items: ['Give them plenty to drink in the day, but no cola, tea or coffee.', 'Go to the toilet just before bed, and leave a night light on.', 'Put a waterproof cover on the mattress.', 'Thank them for helping with the sheets.'],
        after: 'Don\'t tell them off, and don\'t wake them to go. See a GP if you\'ve tried all this, or if it starts again after six dry months.',
      },
    ],
    habit: { name: 'Warn before it ends', text: 'Give a two-minute warning before screens or play end, every time.' },
  },
  'parent-preschool/values': {
    opener: ['A fib or a loud question is a sign of a growing mind. Calm honesty teaches more than shame.'],
    sections: [
      {
        heading: 'Loud questions, short answers',
        table: {
          head: ['They ask', 'You could say'],
          rows: [
            ['"Why has she got no hair?"', '"I don\'t know. People look all sorts of ways."'],
            ['"Why is he in that chair?"', '"It helps him to get about."'],
            ['"Is that a boy or a girl?"', '"I don\'t know. Nice coat, isn\'t it?"'],
            ['"Why is his skin brown?"', '"Everybody\'s skin has a colour. What\'s yours like?"'],
          ],
        },
        after: 'If the person hears, smile at them. A shush says that there\'s something wrong with them.',
      },
      {
        heading: 'When they fib, or take something',
        points: [
          { term: 'Don\'t set a trap.', text: 'If you know, say so. "I can see pen on the wall."' },
          { term: 'Put it right together.', text: 'Fetch a cloth, or walk back to the shop.' },
          { term: 'Notice the truth.', text: '"That was hard to tell me. Thank you."' },
        ],
      },
    ],
    habit: { name: 'Thank the truth', text: 'When they own up, thank them for telling you before you deal with what happened.' },
  },
  // --------------------------------------------------------------- school
  'parent-school/safety': {
    opener: ['In the primary years, more happens out of your sight. Children stay safer when they know they can tell you anything.'],
    sections: [
      {
        heading: 'Signs that an online friend isn\'t one',
        mark: 'dot',
        items: ['They give presents: coins, skins or gift cards.', 'They want to move to a private chat.', 'They ask for pictures, or for the camera to be on.', 'They say, "Don\'t tell your mum."'],
        after: 'Don\'t answer, and don\'t delete it. Report it to CEOP, online. If your child\'s in danger now, call 999.',
      },
      {
        heading: 'Ready to go out alone?',
        ordered: true,
        items: ['They can tell me the way, without any help.', 'They know where they\'d cross, and why there.', 'They know who to ask if something goes wrong.', 'They know our phone number by heart.'],
        after: 'The law doesn\'t give an age, for walking alone or for being at home alone. But it\'s an offence to leave a child alone if it puts them at risk.',
      },
      {
        heading: 'When they tell you something',
        text: '"Thank you for telling me. You\'re not in trouble." Say that first, whatever it is. You can be angry or scared later, with another adult.',
      },
    ],
    habit: { name: 'Tell me, no trouble', text: 'Say it out loud: "If anything online or anywhere worries you, tell me. You won\'t be in trouble."' },
  },
  'parent-school/feelings': {
    opener: ['Children share worries when they feel heard, not fixed. A calm reaction is what makes them tell you next time.'],
    sections: [
      {
        heading: 'Listening, without fixing',
        table: {
          head: ['Instead of', 'Try'],
          rows: [
            ['"Just ignore them"', '"That sounds horrible. What happened next?"'],
            ['"I\'m ringing her mum"', '"What would you like me to do?"'],
            ['"It was only a hamster"', '"You really loved him."'],
            ['"Don\'t worry about it"', '"Shall we write it down, and look at it after school?"'],
          ],
        },
      },
      {
        heading: 'Telling the school about bullying',
        points: [
          { term: 'Write it down.', text: 'What happened, when, and who saw it.' },
          { term: 'Ask two things.', text: '"What will you do, and when shall we talk again?"' },
          { term: 'Know this.', text: 'State schools must have a plan to prevent bullying, by law. They have to tell you what it is.' },
        ],
      },
      {
        heading: 'If you\'re separating',
        items: ['Tell them together, if it\'s safe to.', 'Say what will stay the same.', 'Say that it isn\'t their fault, and say it again next week.', 'Message each other yourselves. Your child isn\'t the postman.'],
      },
    ],
    habit: { name: 'Listen to the end', text: 'Next time they bring you a worry, hear the whole story before you say anything.' },
  },
  'parent-school/growing': {
    opener: ['Puberty, sleepovers and learning differences arrive at different times. Talk early, and ask the school when unsure.'],
    sections: [
      {
        heading: 'Talking about puberty',
        points: [
          { term: 'Start early.', text: 'It\'s normal for it to begin at any age from 8 to 14.' },
          { term: 'Little and often.', text: 'Ten short chats in the car are easier than one big one.' },
          { term: 'Tell them all of it.', text: 'Boys need to know about periods too.' },
          { term: 'See a GP.', text: 'If it starts before 8, or hasn\'t by 15. It\'s usually nothing to worry about.' },
        ],
      },
      {
        heading: 'If school\'s hard',
        table: {
          head: ['You notice', 'Ask for'],
          rows: [
            ['Reading ends in tears', 'A chat with the SENCO, who plans extra help at school.'],
            ['They screw up their eyes, or sit close to the screen', 'An eye test. It\'s free under 16.'],
            ['"What?" again and again', 'A hearing test. Start with your GP.'],
            ['They can\'t sit still, or lose track', 'The SENCO again. You don\'t need a diagnosis to ask.'],
          ],
        },
      },
    ],
    habit: { name: 'Talk before it starts', text: 'Find one natural moment to start a conversation about growing up, before it becomes urgent.' },
  },
  'parent-school/values': {
    opener: ['Character grows from responsibility, and from praise for effort rather than for being clever.'],
    sections: [
      {
        heading: 'Praise that helps',
        table: {
          head: ['Instead of', 'Try'],
          rows: [
            ['"You\'re so clever"', '"You tried three ways. That\'s how you got it."'],
            ['"You\'re a natural"', '"I can see that you practised."'],
            ['"Good girl"', '"Thank you for putting the plates away."'],
            ['"What happened to the other two marks?"', '"Which one was the hardest?"'],
          ],
        },
      },
      {
        heading: 'When they\'ve done something wrong',
        points: [
          { term: 'Wait.', text: 'Until you\'re calm. It can be an hour.' },
          { term: 'Ask why.', text: 'A lie often hides something that\'s too hard, or too scary.' },
          { term: 'Put it right.', text: 'Something that fits. Give it back, say sorry, or do the work.' },
          { term: 'Then let it go.', text: 'Don\'t bring it up again next week.' },
        ],
      },
    ],
    habit: { name: 'Praise the effort', text: 'Swap "You\'re so clever" for what they did: "You kept going when it was hard."' },
  },
  // --------------------------------------------------------------- teen
  'parent-teen/safety': {
    opener: ['Teenagers stay safer when they know they can always call you, without a lecture.'],
    sections: [
      {
        heading: 'The lift home',
        points: [
          { term: 'Agree a code.', text: 'One emoji means "come and get me". You ring, and you get the blame.' },
          { term: 'No questions tonight.', text: 'Talk about it tomorrow, over toast.' },
          { term: 'Plan for late.', text: 'Whose numbers do you have? If you think they\'re in danger, ring the police. You don\'t have to wait for 24 hours.' },
        ],
      },
      {
        heading: 'If somebody\'s blackmailing them',
        points: [
          { term: 'Say this first.', text: '"You\'re not in trouble, and this isn\'t your fault."' },
          { term: 'Don\'t pay.', text: 'They usually come back for more. If you\'ve paid already, don\'t pay again.' },
          { term: 'Stop answering.', text: 'Block them, but keep the messages.' },
          { term: 'Report it.', text: 'To CEOP, or to the police on 101. Call 999 if they\'re in danger.' },
          { term: 'Stay close.', text: 'Shame is heavy on your own. Don\'t leave them alone with it tonight.' },
        ],
        after: 'It\'s often a gang, and often in another country. Boys from 14 to 17 are most at risk.',
      },
    ],
    habit: { name: 'The no-lecture lift', text: 'Tell them: "Ring me any time, from anywhere, and I\'ll come. No lecture tonight."' },
  },
  'parent-teen/feelings': {
    opener: ['Teenagers open up to adults who stay calm and listen. Panic and punishment shut the door.'],
    sections: [
      {
        heading: 'Being a teenager, or something more?',
        table: {
          head: ['What you see', 'What to do'],
          rows: [
            ['Moody, messy, and wants to be alone', 'It\'s mostly growing up. Keep the door open.'],
            ['Low or tearful nearly all the time, or nothing is fun now', 'Talk to them, and see your GP.'],
            ['Secrets or worry about food', 'See your GP soon. Beat can help you too, on 0808 801 0677.'],
            ['You think they\'re hurting themselves', 'Say that you\'ve noticed, calmly. See your GP.'],
            ['They say that they don\'t want to be here', 'Ask about suicide, and get help today: 111, or 999 if they\'re in danger.'],
          ],
        },
      },
      {
        heading: 'How to start',
        points: [
          { term: 'Don\'t guess.', text: '"You don\'t seem yourself. What\'s going on?" works better than "Are you being bullied?"' },
          { term: 'Let them finish.', text: 'You don\'t need an answer ready.' },
          { term: 'Use the real word.', text: 'Asking about suicide won\'t put it in their head.' },
          { term: 'Leave the door open.', text: '"You don\'t have to talk now. I\'ll ask again tomorrow."' },
        ],
      },
    ],
    habit: { name: 'Side by side', text: 'Have one chat while doing something together, like driving or cooking. It is easier than face to face.' },
  },
  'parent-teen/growing': {
    opener: ['Exams, setbacks and different paths are part of growing up. Your support matters more than the plan.'],
    sections: [
      {
        heading: 'When exams are on',
        items: ['Feed them, and let the bedroom go.', 'Help them to get 8 to 10 hours of sleep.', 'Ask, "How can I help?" Then do that.', 'Plan something nice for afterwards, whatever the results.'],
      },
      {
        heading: 'If they can\'t go in',
        table: {
          head: ['You may feel like', 'Try'],
          rows: [
            ['Shouting up the stairs', '"I can see that you can\'t. What\'s the hardest part?"'],
            ['Keeping quiet about it', 'Telling the school today, and asking for a plan.'],
            ['Waiting until it passes', 'One small step: the gate, one lesson, or a friend at the door.'],
            ['Saying that it\'s all in their head', 'Your GP. Worry can give you a real stomach ache.'],
          ],
        },
        after: 'Staying away can make the worry worse. So start small, and start soon.',
      },
      {
        heading: 'When it isn\'t the plan you had',
        text: 'Say your worry once. Then ask three things. What do you like about it? What would you do first? What would you do if it didn\'t work out?',
      },
    ],
    habit: { name: 'Ask more than you tell', text: 'Ask one curious question about their plans or worries, then just listen.' },
  },
  'parent-teen/values': {
    opener: ['Respecting their privacy and owning your mistakes builds trust, unless their safety is truly at risk.'],
    sections: [
      {
        heading: 'Should you look at their phone?',
        table: {
          head: ['What\'s going on', 'What to do'],
          rows: [
            ['You\'re curious', 'Leave it. Ask how they are.'],
            ['They\'ve gone quiet', 'Tell them what you\'ve noticed, somewhere side by side.'],
            ['You think that they\'re in danger', 'Look. Then tell them that you did, and why.'],
          ],
        },
      },
      {
        heading: 'When you don\'t like who they follow',
        points: [
          { term: 'Watch one together.', text: 'All of it, without sighing.' },
          { term: 'Find the good bit.', text: 'It\'s often about getting fit, making money or feeling less alone.' },
          { term: 'Ask, don\'t tell.', text: '"What are they selling?" "Would they say that to your sister?"' },
          { term: 'Don\'t laugh.', text: 'If you laugh at them, they\'ll go back to the person who doesn\'t.' },
        ],
      },
    ],
    habit: { name: 'Say what and why', text: "If you need to step in, tell them what you are doing and why, rather than checking in secret." },
  },
  // --------------------------------------------------------------- adoption
  'parent-adoption/identity': {
    opener: ["A child's story belongs to them. Telling it early, truthfully and often protects their sense of self."],
    sections: [
      {
        heading: 'The same story, as they grow',
        table: {
          head: ['How old', 'You could say'],
          rows: [
            ['Two', '"You grew in Kelly\'s tummy. Then you came to us."'],
            ['Five', '"Kelly couldn\'t keep you safe. That was never because of you."'],
            ['Nine', '"She had problems with drugs, and she didn\'t get enough help. Ask me anything."'],
            ['Fourteen', '"There\'s a letter that your social worker wrote for you. Shall we read it together?"'],
          ],
        },
        after: 'Tell the truth, a little more each time. Don\'t save it up for one big talk.',
      },
      {
        heading: 'If their birth family gets in touch',
        points: [
          { term: 'Thank them.', text: 'For showing you. Keep your worry out of your face, if you can.' },
          { term: 'Wait.', text: 'Ask them not to answer yet.' },
          { term: 'Ring your agency.', text: 'Helping with this is part of their job.' },
          { term: 'Talk to someone who knows.', text: 'Adoption UK\'s helpline is 0300 666 0006.' },
        ],
      },
    ],
    habit: { name: 'Story time', text: 'Find one natural moment to talk about their story, at their level, without pressure.' },
  },
  'parent-adoption/belonging': {
    opener: ['Behaviour that comes from early trauma needs understanding and safety, not only consequences.'],
    sections: [
      {
        heading: 'What might it be telling you?',
        table: {
          head: ['What they do', 'It could mean'],
          rows: [
            ['Hide food', 'There wasn\'t always enough.'],
            ['Push you away', '"Will you leave me as well?"'],
            ['Fall apart after a lovely day', 'Good things haven\'t lasted before.'],
            ['Fight at bedtime', 'Night wasn\'t always safe.'],
          ],
        },
        after: 'You may never know for sure. Ask for help early, from your agency, your GP or the charities in the list at the end.',
      },
      {
        heading: 'Small ways to say "you\'re ours"',
        items: ['Put photos of them up, beside everybody else\'s.', 'Keep the same rules, and give the same presents.', 'Have a word with school before the lesson on family trees.', 'Say goodnight the same way, every night.'],
      },
    ],
    habit: { name: 'Connect, then correct', text: 'When behaviour is hard, get down to their level and say what you see before you set a limit.' },
  },
  // --------------------------------------------------------------- you
  'parent-you/support': {
    opener: ['Children do best when the adults caring for them are supported too. Asking for help is part of parenting well.'],
    sections: [
      {
        heading: 'Turn an offer into help',
        table: {
          head: ['They say', 'You could say'],
          rows: [
            ['"Let me know if you need anything"', '"Could you bring dinner on Thursday?"'],
            ['"You look tired"', '"I am. Could you hold her while I sleep?"'],
            ['"Just tell me what to do"', '"Could you take over the washing? All of it, from start to finish."'],
          ],
        },
      },
      {
        heading: 'Where the people are',
        points: [
          { term: 'A family hub.', text: 'Many parts of England have one, for parents of children up to 19. Look on GOV.UK.' },
          { term: 'The library.', text: 'Ask about songs and stories for babies. It\'s warm, and it\'s free.' },
          { term: 'Your health visitor.', text: 'They know the groups near you.' },
          { term: 'Gingerbread.', text: 'Advice for single parents.' },
        ],
      },
      {
        heading: 'If it\'s more than tired',
        text: 'If you feel low on most days, or you can\'t cope, tell your GP or your health visitor. In England, you can also ask for NHS talking therapies yourself, without seeing a GP.',
      },
    ],
    habit: { name: 'Name one ask', text: 'Next time someone says "Let me know if you need anything", name one specific thing.' },
  },
  'parent-you/repair': {
    opener: ['Every parent loses their temper sometimes. The repair is what children remember.'],
    sections: [
      {
        heading: 'How to say sorry to a child',
        points: [
          { term: 'Calm down first.', text: 'Ten slow breaths, in another room.' },
          { term: 'Say what you did.', text: '"I shouted. That wasn\'t all right."' },
          { term: 'Leave out the "but".', text: '"But you wouldn\'t listen" hands it back to them.' },
          { term: 'Say what you\'ll try.', text: '"Next time, I\'ll walk away and come back."' },
        ],
      },
      {
        heading: 'When you disagree with the other parent',
        table: {
          head: ['This hurts them', 'Try'],
          rows: [
            ['Shouting, or days of silence', 'Disagreeing calmly, and making up where they can see it.'],
            ['"Tell your dad that he\'s late"', 'Telling him yourself.'],
            ['"Whose side are you on?"', '"This is ours to sort out. You don\'t have to do anything."'],
          ],
        },
        after: 'If somebody at home scares you, that isn\'t a row. Look for "domestic abuse" on GOV.UK to find free help, day or night.',
      },
    ],
    habit: { name: 'Repair out loud', text: "After a hard moment, go back and say sorry, what happened, and what you'll try next time." },
  },
};
