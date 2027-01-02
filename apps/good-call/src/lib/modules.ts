// What each module teaches around its questions, in the reader's order:
// - its first screen: one idea to carry through it (the lesson's opener, or the brief's idea),
// - its lesson, if it has one (src/lib/lessons.ts): short cards to tap through,
// - its questions,
// - its last screen: what to remember (src/lib/takeaways.ts), and one habit to try,
//   planned as "When ..., I will ...".
//
// The habit is the point. Planning when and where to act on an intention
// ("implementation intentions") makes people much more likely to follow through
// (Gollwitzer and Sheeran, 2006). See docs/learning-science.md.
//
// Keyed by `${set}/${module}`, as named in src/lib/site.ts.

import { lessonOf, type LessonSection } from './lessons';
import type { SetId } from './site';

export interface Habit {
  /** A short name: "Ask before you post". */
  name: string;
  /** What to do, in a sentence or two. */
  text: string;
}

export interface Brief {
  /** The one idea to carry through the module. */
  idea: string;
  habit: Habit;
}

export const briefs: Record<string, Brief> = {
  // ---------------------------------------------------------------- relationships
  'consent/touch': {
    idea: 'Everyone decides who touches them and how, even for a hug.',
    habit: { name: "Offer, don't assume", text: 'Before a hug or a friendly touch, offer it and let them choose. A wave or a high five is just as warm.' },
  },
  'consent/pressure': {
    idea: "When saying no costs something, a yes isn't free. Pressure, guilt and power gaps cancel consent.",
    habit: { name: 'Make no easy', text: 'When you ask anyone for anything, add an easy way out, such as "No worries if not", and mean it.' },
  },
  'consent/alcohol': {
    idea: 'Drink changes what people can agree to, and looking out for each other is part of a good night.',
    habit: { name: 'The buddy check', text: 'On a night out, agree with a mate to check in with each other, and to step in if someone looks too drunk or uneasy.' },
  },
  'consent/sex': {
    idea: 'Consent is a clear, free yes to this, now, with you. It can change at any point.',
    habit: { name: 'Check in, out loud', text: 'Make one simple question part of every intimate moment: "Is this OK?" Then listen to the answer.' },
  },
  'consent/family': {
    idea: 'No one can be forced into marriage, FGM or virginity testing. All are illegal in the UK, and specialist help is there, before anyone is taken abroad.',
    habit: { name: 'Know where to turn', text: 'Save two numbers: the Forced Marriage Unit, 020 7008 0151, and the NSPCC FGM helpline, 0800 028 3550.' },
  },
  'dating/messages': {
    idea: 'Interest shows up as effort. Short replies, long gaps and "maybe" are answers too.',
    habit: { name: 'Once, then leave it', text: 'Ask once. If the answer is no, vague or silence, send one friendly line and stop. No double texts.' },
  },
  'online/privacy': {
    idea: 'A photo, a message or a secret belongs to the person it is about. Sharing it is their call.',
    habit: { name: 'Ask before you share', text: "Before you post, forward or screenshot anything about someone else, ask them. If you can't ask, don't share." },
  },
  'online/fakes': {
    idea: 'AI can fake faces, voices and feelings. Question what you see, and remember a chatbot cannot care about you.',
    habit: { name: 'Pause before you share', text: 'Before you share a shocking video or voice note, ask where it came from and whether it could be fake.' },
  },
  'porn/couples': {
    idea: 'Couples do best when porn is something they can talk about calmly, without shame or secrets.',
    habit: { name: "Talk, don't test", text: 'If porn is affecting your relationship, raise it at a calm moment. Say how you feel, then ask how they feel.' },
  },

  // ---------------------------------------------------------------- money
  'earning/exploitation': {
    idea: 'Easy money, gifts and favours can be traps. If someone is pulling you into crime, you are the victim, and help is there.',
    habit: { name: 'Name your adult', text: 'Think of one adult you could tell if someone offered you easy money or asked you to carry something.' },
  },

  // ---------------------------------------------------------------- race and equality
  'racism/online': {
    idea: 'Online, silence lets hate spread. A report, a reply or a kind message to the person targeted all count.',
    habit: { name: 'Report, then reach out', text: 'When you see racist content, report it. If you know the person targeted, send them a short message of support.' },
  },
  'racism/everyday': {
    idea: 'Everyday racism often arrives as a question or a joke. Impact matters more than intent.',
    habit: { name: "That's not OK", text: 'Have one short line ready, such as "That\'s not OK", and use it the next time you hear a racist remark.' },
  },
  'racism/family': {
    idea: 'Children learn what is normal from the adults they love, including what is said about skin colour.',
    habit: { name: 'Notice the message', text: 'Notice one comment at home about skin colour or race, and question it gently, most of all when children can hear.' },
  },
  'racism/work': {
    idea: 'At work, racism often hides in small decisions: who is trusted, named, hired or watched.',
    habit: { name: 'Check the reason', text: 'Before a decision about someone at work, ask: would I decide the same if their name or skin colour were different?' },
  },

  // ---------------------------------------------------------------- parenting
  'parent-newborn/safety': {
    idea: 'A few habits prevent most serious harm in the first weeks: safer sleep, never shaking, and asking for help early.',
    habit: { name: 'Back to sleep, every sleep', text: "On their back, in their own clear cot, day and night. Feeling sleepy while feeding on the sofa? Put the baby down first." },
  },
  'parent-newborn/bonding': {
    idea: 'Bonding grows over weeks, not in one moment. How the parents are coping matters too.',
    habit: { name: 'How are you, really?', text: 'Once a day, ask your partner or a friend how they really are, and answer the same question honestly yourself.' },
  },
  'parent-newborn/care': {
    idea: 'Feeding choices are yours. Routine checks and vaccinations protect your baby when they are most vulnerable.',
    habit: { name: 'Write it down', text: 'Keep a note on your phone of dates for jabs and reviews, and questions to ask, so nothing depends on memory at 3am.' },
  },
  'parent-baby/safety': {
    idea: 'Babies move before you expect them to, and most accidents at this age happen at home, in seconds.',
    habit: { name: 'The floor-level scan', text: "Get down to your baby's height and look for anything they could grab, swallow or pull over." },
  },
  'parent-baby/connection': {
    idea: 'Babies build trust through countless small moments of attention and return.',
    habit: { name: 'Phone down, eyes up', text: 'Choose one routine, such as a feed or bath time, to be phone-free every day.' },
  },
  'parent-baby/growing': {
    idea: "Development has a wide range of normal. Comparing babies tells you less than watching your own.",
    habit: { name: "Watch, don't compare", text: 'Note one new thing your baby does, without checking what other babies are doing.' },
  },
  'parent-toddler/safety': {
    idea: "Toddlers are fast and curious, and can't judge danger yet. A few habits remove most of the risk.",
    habit: { name: 'Up and out of reach', text: 'Do a five-minute sweep: medicines, button batteries, hot drinks and cleaning products, up high or locked away.' },
  },
  'parent-toddler/feelings': {
    idea: 'A tantrum is a feeling too big to handle, not a plan to wind you up.',
    habit: { name: 'Name it, hold it', text: 'When feelings boil over, name the feeling and hold the limit: "You\'re cross. We\'re still leaving."' },
  },
  'parent-toddler/growing': {
    idea: 'Talking, potty training and independence arrive at different ages, and pressure slows them down.',
    habit: { name: 'Narrate the day', text: 'Talk through what you are doing together, like "Socks on, now shoes", to build words without testing.' },
  },
  'parent-toddler/values': {
    idea: "Biting, grabbing and \"Mine!\" are normal stages. Calm, consistent responses teach kindness best.",
    habit: { name: 'Show the kind way', text: 'When they snatch or hit, calmly show what to do instead: "Gentle hands" or "Ask for a turn."' },
  },
  'parent-preschool/safety': {
    idea: 'Clear words and simple rules keep pre-schoolers safe: on roads, in crowds and with their bodies.',
    habit: { name: 'Practise the plan', text: 'Rehearse one safety rule as a game, such as what to do if they get lost.' },
  },
  'parent-preschool/feelings': {
    idea: 'Big changes, like starting school or losing someone, need honest words and lots of reassurance.',
    habit: { name: 'Best bit, hard bit', text: 'At bedtime, ask "What was the best bit and the hardest bit of today?" and just listen.' },
  },
  'parent-preschool/growing': {
    idea: 'Bedwetting and screen meltdowns are normal at this age, and calm routines help more than pressure.',
    habit: { name: 'Warn before it ends', text: 'Give a two-minute warning before screens or play end, every time.' },
  },
  'parent-preschool/values': {
    idea: 'A fib or a loud question is a sign of a growing mind. Calm honesty teaches more than shame.',
    habit: { name: 'Thank the truth', text: 'When they own up, thank them for telling you before you deal with what happened.' },
  },
  'parent-school/safety': {
    idea: 'In the primary years, more happens out of your sight. Children stay safer when they know they can tell you anything.',
    habit: { name: 'Tell me, no trouble', text: 'Say it out loud: "If anything online or anywhere worries you, tell me. You won\'t be in trouble."' },
  },
  'parent-school/feelings': {
    idea: 'Children share worries when they feel heard, not fixed. A calm reaction is what makes them tell you next time.',
    habit: { name: 'Listen to the end', text: 'Next time they bring you a worry, hear the whole story before you say anything.' },
  },
  'parent-school/growing': {
    idea: 'Puberty, sleepovers and learning differences arrive at different times. Talk early, and ask the school when unsure.',
    habit: { name: 'Talk before it starts', text: 'Find one natural moment to start a conversation about growing up, before it becomes urgent.' },
  },
  'parent-school/values': {
    idea: 'Character grows from responsibility, and from praise for effort rather than for being clever.',
    habit: { name: 'Praise the effort', text: 'Swap "You\'re so clever" for what they did: "You kept going when it was hard."' },
  },
  'parent-teen/safety': {
    idea: 'Teenagers stay safer when they know they can always call you, without a lecture.',
    habit: { name: 'The no-lecture lift', text: 'Tell them: "Ring me any time, from anywhere, and I\'ll come. No lecture tonight."' },
  },
  'parent-teen/feelings': {
    idea: 'Teenagers open up to adults who stay calm and listen. Panic and punishment shut the door.',
    habit: { name: 'Side by side', text: 'Have one chat while doing something together, like driving or cooking. It is easier than face to face.' },
  },
  'parent-teen/growing': {
    idea: 'Exams, setbacks and different paths are part of growing up. Your support matters more than the plan.',
    habit: { name: 'Ask more than you tell', text: 'Ask one curious question about their plans or worries, then just listen.' },
  },
  'parent-teen/values': {
    idea: 'Respecting their privacy and owning your mistakes builds trust, unless their safety is truly at risk.',
    habit: { name: 'Say what and why', text: "If you need to step in, tell them what you are doing and why, rather than checking in secret." },
  },
  'parent-adoption/identity': {
    idea: "A child's story belongs to them. Telling it early, truthfully and often protects their sense of self.",
    habit: { name: 'Story time', text: 'Find one natural moment to talk about their story, at their level, without pressure.' },
  },
  'parent-adoption/belonging': {
    idea: 'Behaviour that comes from early trauma needs understanding and safety, not only consequences.',
    habit: { name: 'Connect, then correct', text: 'When behaviour is hard, get down to their level and say what you see before you set a limit.' },
  },
  'parent-you/support': {
    idea: 'Children do best when the adults caring for them are supported too. Asking for help is part of parenting well.',
    habit: { name: 'Name one ask', text: 'Next time someone says "Let me know if you need anything", name one specific thing.' },
  },
  'parent-you/repair': {
    idea: 'Every parent loses their temper sometimes. The repair is what children remember.',
    habit: { name: 'Repair out loud', text: "After a hard moment, go back and say sorry, what happened, and what you'll try next time." },
  },

  // ---------------------------------------------------------------- work
  'interview/opening': {
    idea: 'Opening questions are really asking one thing: why you, for this job, with these people.',
    habit: { name: 'Your three sentences', text: "Write what you do now, what you're good at, and why this job. Say it out loud twice." },
  },
  'interview/examples': {
    idea: '"Tell me about a time" wants one real example: the situation, what you did, and how it turned out.',
    habit: { name: 'Bank three stories', text: 'Write down three real examples from work, study or life, each with what you did and how it turned out.' },
  },
  'interview/tricky': {
    idea: 'Pausing, asking for the question again and asking for adjustments all show good judgement.',
    habit: { name: 'Practise the pause', text: 'Answer one hard question out loud, starting with a breath: "Let me think about that for a second."' },
  },
  'interview/video': {
    idea: 'A video interview is still a conversation. Check your setup, keep short notes, and speak to the camera.',
    habit: { name: 'Record a practice answer', text: 'Record yourself answering one interview question on your phone, then watch it back once.' },
  },
  'administrator/trust': {
    idea: 'Confidentiality and honesty are the heart of office work. When in doubt, check before you share.',
    habit: { name: 'Verify first', text: 'Before you share personal information, check who is asking and whether they are allowed to know.' },
  },
  'administrator/priorities': {
    idea: 'When everything is urgent: ask, plan, and tell people early.',
    habit: { name: 'Flag it early', text: 'If something will be late, tell the person as soon as you know, not at the deadline.' },
  },
  'administrator/people': {
    idea: 'Professional relationships rest on discretion, calm and taking feedback well.',
    habit: { name: 'Listen, sum up, reply', text: 'When someone is upset or critical, let them finish, sum up what you heard, then reply.' },
  },
  'administrator/asking': {
    idea: 'Asking for training, time or adjustments is part of doing a job well.',
    habit: { name: 'One clear ask', text: 'Write down one thing that would help you work better, and ask for it.' },
  },
  'work-tests/style': {
    idea: 'Work style questionnaires have no right answers, only honest ones. Think of real examples, and answer as you are.',
    habit: { name: 'Three real examples', text: 'Write down three real times you planned ahead, adapted to a change and helped someone. Use them to answer honestly.' },
  },
  'work-tests/warehouse': {
    idea: 'In warehouse and logistics tests, safety comes first, then accuracy, then speed.',
    habit: { name: 'Safe, right, quick', text: 'When you answer a judgement question, check your choice in that order: is it safe, is it right, is it quick?' },
  },
  'work-tests/public': {
    idea: "Public service tests look for fairness, accuracy and respect for people's privacy.",
    habit: { name: 'Fair to everyone', text: 'Before you choose an answer, ask: would this be fair to every member of the public, and could I explain it openly?' },
  },
  'work-tests/in-tray': {
    idea: 'An in-tray tests how you prioritise: read everything, sort it by deadline and impact, and hand on what others should do.',
    habit: { name: 'Skim, sort, start', text: 'Next time your inbox is busy, skim everything first, sort it by deadline and impact, then start.' },
  },
  'customer-service/complaints': {
    idea: 'Listen first, never guess, and say what you can do.',
    habit: { name: 'Heard, then helped', text: "With your next complaint, repeat back what the customer needs before you offer a fix." },
  },
  'customer-service/pressure': {
    idea: 'Staying calm under pressure is a skill, and so is knowing when to hand over or end a conversation.',
    habit: { name: 'Your exit line', text: 'Prepare one calm line for abuse: "I want to help, but I can\'t carry on if you speak to me like that."' },
  },
};

/** Two moments to tie each module's habit to: planning the moment makes following through more likely. */
export const cues: Record<string, [string, string]> = {
  'consent/touch': ['Next time I greet a friend', 'Next time I offer help'],
  'consent/asking': ['Next time I talk to someone I like', 'Next time I start to wonder'],
  'consent/choice': ['Next time I want to get closer', 'Next time I am not sure'],
  'consent/pressure': ['Next time I ask for a favour', 'Next time I invite someone'],
  'consent/alcohol': ['On my next night out', 'Before the next party'],
  'consent/sex': ['Next time we are together', 'Next time I am with someone new'],
  'consent/health': ['This week', 'Before I sleep with someone new'],
  'consent/family': ['Right now', 'Tonight'],
  'dating/messages': ['Next time I ask someone out', 'Next time I get no reply'],
  'dating/dates': ['Before my next date', 'Before I meet someone from online'],
  'online/privacy': ['Next time I post', 'Next time I take a screenshot'],
  'online/location': ['Right now', 'Tonight'],
  'online/nudes': ['Right now', 'Tonight'],
  'online/feeds': ['Next time I scroll', 'Every evening this week'],
  'online/fakes': ['Next time a video shocks me', 'Next time I forward something'],
  'online/accounts': ['Tonight', 'When I next get a new phone'],
  'respect/harassment': ['Next time I catch myself looking', 'Next time I am out'],
  'respect/bullying': ['Next time I see someone on their own', 'Right now'],
  'respect/mates': ['Next time a joke goes too far', 'Next time I am with my mates'],
  'porn/reality': ['Next time I notice the thought', 'Next time I am with someone'],
  'porn/habits': ['Tonight', 'This weekend'],
  'porn/sites': ['Next time a site asks for my card', 'Next time something looks wrong'],
  'porn/couples': ['At a calm moment this week', 'This weekend'],
  'scams/tricks': ['Next time money comes up', 'Next time someone rushes me'],
  'scams/messages': ['Right now', 'Tonight'],
  'scams/shopping': ['Next time I buy online', 'Before I use a new shop'],
  'scams/impostors': ['Tonight', 'This weekend'],
  'scams/help': ['Tonight', 'Next time we talk'],
  'earning/riches': ['Next time I see an offer', 'Next time a friend shares one'],
  'earning/jobs': ['Before I next apply', 'Next time I get an offer'],
  'earning/exploitation': ['Right now', 'Tonight'],
  'facts/sources': ['Next time a page is new to me', 'Tonight'],
  'facts/sharing': ['Next time my thumb is on Share', 'When something big happens'],
  'facts/numbers': ['Next time a headline scares me', 'Next time I see a chart'],
  'facts/theories': ['Next time a video says they are hiding something', 'Next time we have dinner'],
  'earning/gurus': ['Next time I see a free class', 'Before I pay anyone to teach me'],
  'earning/trading': ['Next time I see a trading video', 'Next time a friend shows me a win'],
  'machines/prompts': ['Next time I open a chatbot', 'Next time the answer is useless'],
  'machines/everyday': ['Tomorrow morning', 'On Sunday evening'],
  'machines/limits': ['Next time I do my homework', 'Next time I need to say sorry'],
  'learning/choosing': ['Tonight', 'On the first of the month'],
  'learning/practice': ['After school or work', 'Next time I get stuck'],
  'learning/proof': ['Next time I make something', 'Before my next application'],
  'building/planning': ['Next time I have an idea', 'Before I open an AI tool'],
  'building/testing': ['Before I share it', 'This weekend'],
  'building/sharing': ['Before I send the link', 'Next time I make a form'],
  'learner/licence': ['Next time I walk past a parked car', 'Tonight'],
  'learner/lessons': ['After my next lesson', 'On the way home'],
  'learner/theory': ['On the bus', 'After school or work'],
  'learner/test': ['In my next lesson', 'Next time I get something wrong'],
  'rules/speed': ['Next time I am in a car', 'On the way home'],
  'rules/gaps': ['Next time I am on a fast road', 'Next time it rains'],
  'rules/junctions': ['On the way to school or work', 'Next time I am in the front'],
  'rules/roundabouts': ['At the next roundabout', 'On the next trip into town'],
  'rules/overtaking': ['Next time we are stuck behind somebody', 'On a country road'],
  'rules/motorways': ['Next time I am on a motorway', 'Next time we go on holiday'],
  'rules/parking': ['Every time we park', 'Next time I am on foot in town'],
  'rules/nations': ['Next time I watch a driving video', 'Before I visit another part of the UK'],
  'signs/shapes': ['On the way to school or work', 'Next time I am in a car'],
  'signs/lights': ['At the next red light', 'On the way home'],
  'signs/markings': ['On the next trip', 'Next time I am in the front'],
  'signs/signals': ['Next time I signal', 'On my bike'],
  'people/feet': ['Next time I get out of a car', 'Every time I park'],
  'people/crossings': ['On the way to school or work', 'Next time I am in town'],
  'people/riders': ['Every time we pull out', 'Next time I am in the front'],
  'people/giants': ['Next time I see a lorry', 'Next time I am on my bike'],
  'hazards/looking': ['Next time I am in the front', 'On the bus'],
  'hazards/weather': ['Next time it rains', 'Next time the wipers go on'],
  'hazards/night': ['Next time I am in a car at night', 'This weekend'],
  'hazards/country': ['Next time we leave town', 'On the next bend'],
  'hazards/focus': ['Next time I get in the front', 'On the way home'],
  'hazards/temper': ['Next time I feel tense in a car', 'Next time somebody beeps'],
  'car/checks': ['On the day I fill up', 'This Sunday'],
  'car/tyres': ['This weekend', 'On the day I fill up'],
  'car/warnings': ['Each time a car starts', 'Next time I am in the front'],
  'car/loads': ['Before we set off', 'Next time we go shopping'],
  'car/electric': ['Before a long trip', 'Next time I see a charger'],
  'car/costs': ['Before I look at a car', 'This weekend'],
  'car/buying': ['Tonight', 'Before I go to see a car'],
  'health/doctor': ['Tonight', 'Before my next appointment'],
  'health/pharmacy': ['Next time I have a sore throat', 'Next time I go past one'],
  'health/teeth': ['Tonight', 'Every night, after my shower'],
  'health/senses': ['Next time I put my headphones on', 'Before the next concert'],
  'health/urgent': ['Tonight', 'This weekend'],
  'kitchen/storing': ['Next time I cook', 'On Sunday evening'],
  'kitchen/dates': ['After my next food shop', 'Tonight'],
  'kitchen/cooking': ['This weekend', 'Next time I am hungry after work'],
  'house/damp': ['After my next shower', 'Next time I do some washing'],
  'house/gas': ['Right now', 'When I get home'],
  'house/fire': ['Tonight', 'On the first of the month'],
  'house/cleaning': ['Next time I clean the bathroom', 'This weekend'],
  'house/pests': ['When I next bring something home', 'The first time I see one'],
  'travel/passport': ['Tonight', 'Before I look at flights'],
  'travel/cover': ['When I book my next trip', 'Before I pay for a flight'],
  'travel/abroad': ['The night before I go', 'When I pack'],
  'law/stops': ['On the way home', 'Tonight'],
  'law/arrest': ['Right now', 'Next time I talk to a friend about it'],
  'law/voice': ['This weekend', 'Next time something makes me angry'],
  'planet/energy': ['Tonight', 'When the next bill comes'],
  'planet/waste': ['On bin day', 'Next time something breaks'],
  'planet/climate': ['This weekend', 'Next time I see a green label'],
  'trouble/breakdowns': ['Next time I am on a motorway', 'Next time we go on holiday'],
  'trouble/crashes': ['This weekend', 'Next time I am in our car'],
  'trouble/aid': ['This week', 'On the way home'],
  'trouble/rails': ['At the next level crossing', 'Next time I am on a train'],
  'better/first': ['Every time I get in', 'Next time I give a lift'],
  'better/aware': ['On my next trip', 'Next time I am in the front'],
  'better/smooth': ['On my next trip', 'Next time I see a red light far away'],
  'better/trips': ['Before our next long trip', 'Next time we go on holiday'],
  'machines/answers': ['Next time I ask a chatbot', 'Before I hand something in'],
  'machines/pictures': ['Next time a picture amazes me', 'Before I post a picture of a friend'],
  'machines/advice': ['Next time something is on my mind', 'Tonight'],
  'influence/ads': ['Next time I want to buy what they have', 'This evening'],
  'influence/feeds': ['Tonight', 'Next time my feed gets me down'],
  'influence/nudges': ['Next time I see a countdown', 'Before I start a free trial'],
  'influence/reviews': ['Before I buy anything online', 'When my next order comes'],
  'mind/stress': ['Next time it all piles up', 'On Sunday evening'],
  'mind/worry': ['Tonight', 'Next time a thought goes round'],
  'mind/mood': ['Tonight', 'On my next flat day'],
  'mind/thoughts': ['Next time I get something wrong', 'Next time I am hard on myself'],
  'brains/adhd': ['Next time I can\'t start', 'When I get home today'],
  'brains/autism': ['Before I go somewhere loud', 'Next time somebody is vague'],
  'brains/dyslexia': ['Next time I have a lot to read', 'Tonight'],
  'brains/dyspraxia': ['Before my next first day', 'This weekend'],
  'brains/answers': ['Tonight', 'This week'],
  'brains/support': ['Tomorrow', 'Next time I fall behind'],
  'body/sleep': ['Tomorrow morning', 'This weekend'],
  'body/drugs': ['Before the next party', 'Next time someone offers'],
  'body/muscle': ['Before my next workout', 'Next time a video sells me something'],
  'body/moving': ['After school or work today', 'On my next bad day'],
  'talking/asking': ['Right now', 'Next time I am asked how I am'],
  'friendship/meeting': ['Next time I am early', 'At my next class or shift'],
  'friendship/rows': ['Next time I am angry', 'Tonight'],
  'friendship/distance': ['This weekend', 'On the first of the month'],
  'dating/endings': ['Next time I want to look at their page', 'Tonight'],
  'dating/control': ['This week', 'Next time something feels wrong'],
  'growing/changes': ['This month', 'Next time I am worried about my body'],
  'growing/periods': ['Tonight', 'Before my next trip'],
  'growing/checks': ['On the first of the month', 'After my next shower'],
  'growing/skin': ['Next time I am at the mirror', 'Before I buy anything'],
  'arriving/papers': ['Tonight', 'When I get a letter'],
  'arriving/bills': ['On the day I move in', 'Before I sign anything'],
  'arriving/home': ['This week', 'On my next low evening'],
  'thinking/deciding': ['Next time I am stuck', 'Before I spend more than £50'],
  'thinking/reasons': ['In my next argument', 'Next time I am sure that I am right'],
  'thinking/goals': ['On Sunday evening', 'Tonight'],
  'talking/friends': ['Next time a friend goes quiet', 'Next time we walk home'],
  'talking/loss': ['Next time I see them', 'On a day that matters'],
  'talking/separation': ['Next time I feel stuck in the middle', 'This week'],
  'aid/collapse': ['Tomorrow', 'Next time I am at the station'],
  'aid/choking': ['At our next meal', 'On the first of the month'],
  'aid/bleeding': ['Tonight', 'On my next shift'],
  'aid/fits': ['Next time I see my friend', 'Tonight'],
  'aid/allergy': ['Next time we eat out', 'Before the next party'],
  'aid/faints': ['On the next hot day', 'Next time I skip breakfast'],
  'aid/burns': ['Next time I cook', 'Next time I make tea'],
  'earning/betting': ['Next time a game offers me a box', 'Next time I open a betting app'],
  'routes/choosing': ['This week', 'Next time I meet someone with an interesting job'],
  'routes/university': ['Before my next open day', 'Before I apply'],
  'routes/apprenticeships': ['Tonight', 'This weekend'],
  'routes/changing': ['Next time I want to quit', 'Before I tell anyone I am leaving'],
  'starting/ideas': ['Tomorrow', 'Next time someone moans'],
  'starting/testing': ['Before I make anything', 'This weekend'],
  'starting/pricing': ['Tonight', 'Before I sell anything'],
  'starting/funding': ['Tonight', 'Before I borrow anything'],
  'running/selling': ['With my next customer', 'Before my next post'],
  'running/service': ['Next time something runs late', 'With my next order'],
  'running/records': ['On Sunday evening', 'After my next sale'],
  'running/rules': ['Before my first sale', 'Before I sell something new'],
  'lasting/partners': ['Before we start', 'On Sunday evening'],
  'lasting/setbacks': ['After a bad week', 'On the first of the month'],
  'lasting/time': ['This week', 'Before my next exam'],
  'buying/returns': ['Next time I am at a till', 'When my next parcel comes'],
  'buying/parcels': ['Next time I order something', 'Before I pay'],
  'buying/subscriptions': ['Tonight', 'When I next start a trial'],
  'budgeting/planning': ['On Sunday evening', 'On payday'],
  'budgeting/borrowing': ['Next time I pay in parts', 'Before I next borrow'],
  'budgeting/credit': ['This week', 'Before I next apply for anything'],
  'budgeting/debt': ['When the next letter comes', 'Tonight'],
  'budgeting/saving': ['Tonight', 'On my next payday'],
  'renting/finding': ['Before my next viewing', 'Before I sign anything'],
  'renting/living': ['The day I move in', 'Next time something breaks'],
  'renting/leaving': ['Before I give notice', 'The day I move out'],
  'rights/pay': ['After my next shift', 'On my next payday'],
  'rights/hours': ['On my next shift', 'Before I start my next job'],
  'rights/contracts': ['Next time something is agreed', 'Before I start my next job'],
  'study/revision': ['After my next lesson', 'On Sunday evening'],
  'study/focus': ['Tonight', 'Next time I put it off'],
  'study/notes': ['After my next lesson', 'Tonight'],
  'study/essays': ['Before I write the first line', 'Next time I use a fact'],
  'study/exams': ['Before my next exam', 'The night before'],
  'study/talks': ['The night before', 'Next time I have to speak'],
  'study/ai': ['Next time I am stuck', 'Before my next coursework'],
  'sexism/roles': ['Next time we share out jobs', 'Next time I hear one'],
  'sexism/boys': ['Next time a friend is down', 'Next time my feed gets angry'],
  'sexism/work': ['At the next meeting', 'Before my next interview'],
  'faith/asking': ['Next time I\'m curious', 'Next time somebody is blamed'],
  'faith/practice': ['Next time I plan something', 'Before the next festival'],
  'lgbt/telling': ['Next time a friend trusts me', 'Next time somebody asks about a friend'],
  'lgbt/words': ['Next time I hear it', 'Next time I get it wrong'],
  'lgbt/you': ['When I\'m ready', 'On a hard day'],
  'disability/adjustments': ['Tonight', 'Before my next interview or exam'],
  'disability/access': ['Next time I plan something', 'Next time I offer help'],
  'applying/cvs': ['Tonight', 'Before I next send it'],
  'applying/letters': ['Before I next apply', 'This weekend'],
  'applying/references': ['This week', 'Before I fill in the next form'],
  'applying/contacts': ['This week', 'Next time I meet somebody interesting'],
  'progress/starting': ['On my first morning', 'Next time I get something wrong'],
  'progress/feedback': ['Next time I hand something in', 'Next time it stings'],
  'progress/leading': ['At the next group meeting', 'Next time I\'m in charge'],
  'progress/raises': ['On my next birthday', 'At my next review'],
  'progress/leaving': ['After a bad shift', 'Before I tell anyone that I\'m leaving'],
  'interview/opening': ['Tonight', 'Before my next interview'],
  'interview/examples': ['Tonight', 'Before my next interview'],
  'interview/tricky': ['Tonight', 'Before my next interview'],
  'interview/video': ['Tonight', 'Before my next interview'],
  'work-tests/tests': ['Tonight', 'Before my next test'],
  'work-tests/style': ['Tonight', 'Before my next test'],
  'work-tests/warehouse': ['In my next practice test', 'In my next real test'],
  'work-tests/public': ['In my next practice test', 'In my next real test'],
  'work-tests/in-tray': ['Tomorrow morning', 'Next time my inbox is full'],
  'administrator/trust': ['At work tomorrow', 'Next time someone asks for details'],
  'administrator/priorities': ['At work tomorrow', 'Next time something runs late'],
  'administrator/people': ['Next time someone is upset', 'Next time I get feedback'],
  'administrator/asking': ['Tonight', 'Before my next catch-up'],
  'customer-service/complaints': ['On my next shift', 'With my next complaint'],
  'customer-service/pressure': ['Tonight', 'Before my next shift'],
  'parent-newborn/safety': ['At the next sleep', 'Tonight'],
  'parent-newborn/bonding': ['Tonight', 'Tomorrow morning'],
  'parent-newborn/care': ['Right now', 'At the next feed'],
  'parent-baby/safety': ['Right now', 'This weekend'],
  'parent-baby/connection': ['At the next feed', 'At bath time'],
  'parent-baby/growing': ['Tonight', 'This weekend'],
  'parent-toddler/safety': ['Right now', 'After bedtime tonight'],
  'parent-toddler/feelings': ['At the next meltdown', 'Next time we have to leave'],
  'parent-toddler/growing': ['While we get dressed', 'On our next walk'],
  'parent-toddler/values': ['Next time they snatch', 'At the next playdate'],
  'parent-preschool/safety': ['This weekend', 'Before our next day out'],
  'parent-preschool/feelings': ['At bedtime tonight', 'At bedtime all week'],
  'parent-preschool/growing': ['Next time a screen goes off', 'Next time we leave the park'],
  'parent-preschool/values': ['Next time they own up', 'Next time I spot a fib'],
  'parent-school/safety': ['Tonight', 'On the way to school'],
  'parent-school/feelings': ['At bedtime tonight', 'Next time they are worried'],
  'parent-school/growing': ['On our next walk', 'In the car this week'],
  'parent-school/values': ['At homework time', 'After their next club'],
  'parent-teen/safety': ['Tonight', 'Before they next go out'],
  'parent-teen/feelings': ['While we cook', 'In the car this week'],
  'parent-teen/growing': ['At our next meal', 'In the car this week'],
  'parent-teen/values': ['Next time I am worried', 'Next time I step in'],
  'parent-adoption/identity': ['On a quiet evening', 'Next time they ask'],
  'parent-adoption/belonging': ['Tonight', 'Next time it gets hard'],
  'parent-you/support': ['Tonight', 'Next time someone offers'],
  'parent-you/repair': ['Tonight', 'After the next hard moment'],
  'racism/everyday': ['Next time I hear one', 'Next time a joke goes too far'],
  'racism/online': ['Next time I see it', 'Next time a friend is targeted'],
  'racism/work': ['At my next decision', 'Before I next choose a team'],
  'racism/family': ['Next time we are all together', 'Next time I hear one'],
};

export interface Teaching {
  /** The first screen's lines: the first is the big one. */
  lead: string[];
  /** Cards to tap through before the questions. Empty when there is no lesson. */
  sections: LessonSection[];
  habit: Habit;
}

/** What a module teaches around its questions. Throws at build time if it has nothing. */
export function teachingOf(set: SetId, module: string): Teaching {
  const lesson = lessonOf(set, module);
  if (lesson) return { lead: lesson.opener, sections: lesson.sections, habit: lesson.habit };
  const brief = briefs[`${set}/${module}`];
  if (brief) return { lead: [brief.idea], sections: [], habit: brief.habit };
  throw new Error(`No lesson or brief for ${set}/${module} (src/lib/lessons.ts, src/lib/modules.ts)`);
}

export function cuesFor(set: SetId, module: string): [string, string] {
  const found = cues[`${set}/${module}`];
  if (!found) throw new Error(`No moments for ${set}/${module}'s habit (cues in src/lib/modules.ts)`);
  return found;
}
