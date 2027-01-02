// Articles for Equality. Facts read from their sources on the day in `checked`.

import type { Article } from './types';

const day = '2026-12-31';

export const equality: Article[] = [
  {
    id: 'young-carers',
    icon: 'family',
    title: 'Looking after someone at home? You have rights',
    summary: 'If you are under 18 and help to care for someone in your family, you are a young carer. In England, the council has to look at what help you need.',
    spaces: ['equality', 'wellbeing'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Many people don\'t know that they are one',
        text: ['You might cook, clean, help someone get dressed, or look after your brothers and sisters. You might be the one who listens when they are low. It might be because of a disability, an illness, their mental health, or drink or drugs.', 'If it feels normal to you, it still counts.'],
      },
      {
        heading: 'What you can ask for',
        text: ['Ask the council for a young carer\'s assessment. You can ask, or your parents can, and the council has to do one. If things change, you can ask again.'],
        list: ['They ask what you do, and if you want to do it.', 'They look at school, friends, free time and what you want in the future.', 'You all get the answer in writing, with what to do if you don\'t agree.'],
      },
      {
        heading: 'You can say no',
        text: ['You shouldn\'t be doing what an adult carer does, or missing school to do it. The person you look after has a right to support of their own, so it shouldn\'t all rest on you.', 'Asking for help isn\'t letting them down. It is how the help gets there.'],
      },
      {
        heading: 'Tell school',
        text: ['Choose one teacher, and tell them what mornings are like. They can give you more time, let you keep your phone on, or find you a quiet place. They can\'t help with what they don\'t know.'],
      },
      {
        heading: 'Who to call',
        text: ['Carers Direct is on 0300 123 1053. If you want to talk about how it feels, Childline is on 0800 1111. In other countries, ask your school or your local council what there is for young carers.'],
      },
    ],
    sources: [
      { name: 'NHS: Being a young carer: your rights', url: 'https://www.nhs.uk/social-care-and-support/support-and-benefits-for-carers/being-a-young-carer-your-rights/' },
    ],
    module: 'talking/asking',
  },
  {
    id: 'equality-act-in-plain-words',
    icon: 'hall',
    title: 'The Equality Act, in plain words',
    summary: 'The law protects everyone from being treated worse because of nine things. It works at school, at work, in shops and when you rent a home.',
    also: 'gender religion muslim jewish christian sikh hindu gay lesbian bisexual trans lgbt lgbtq pregnant discrimination protected',
    spaces: ['equality'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'The nine things',
        list: ['Age', 'Disability', 'Gender reassignment', 'Marriage and civil partnership', 'Pregnancy and maternity', 'Race, which includes colour, nationality and where your family is from', 'Religion or belief, or having none', 'Sex', 'Sexual orientation'],
        after: 'Everyone has some of these, so the law protects everyone. It also covers you if you are treated badly because of someone close to you, such as a disabled brother or sister.',
      },
      {
        heading: 'Four kinds of unfair',
        list: [
          'Direct: treated worse because of one of the nine. A shop turns someone away because of their religion.',
          'Indirect: one rule for everyone that is harder on some people, with no good reason. Everyone must work Saturdays, whatever their faith.',
          'Harassment: unwanted behaviour that humiliates or frightens someone, or makes a place feel hostile. "It was only a joke" doesn\'t make it legal.',
          'Victimisation: treating someone badly because they complained, or backed up someone who did.',
        ],
      },
      {
        heading: 'It isn\'t always against the law',
        text: ['A different rule can be legal if there is a good enough reason for it. An organisation can also give extra help to a group that is at a disadvantage. If you aren\'t sure, ask for advice.'],
      },
      {
        heading: 'If it happens to you',
        list: ['Write down what happened, when, and who saw it.', 'Tell someone: a teacher, a manager, or the person in charge.', 'Get free advice from the Equality Advisory and Support Service or Citizens Advice.'],
        after: 'The Act covers England, Scotland and Wales. Northern Ireland has its own equality laws.',
      },
    ],
    sources: [
      { name: 'GOV.UK: Discrimination, your rights', url: 'https://www.gov.uk/discrimination-your-rights' },
      { name: 'Acas: Discrimination and the law', url: 'https://www.acas.org.uk/discrimination-and-the-law' },
      { name: 'Acas: Harassment at work', url: 'https://www.acas.org.uk/harassment-at-work' },
    ],
    module: 'racism/work',
    game: 'fairness',
  },
  {
    id: 'stepping-in-safely',
    icon: 'hand',
    title: 'You see someone being harassed. What can you do?',
    summary: 'You don\'t have to confront anyone. There are five ways to help, and four of them keep you out of the argument.',
    spaces: ['equality', 'relationships'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'First, your own safety',
        text: ['If someone is threatening, or you think they might hurt you or the other person, don\'t challenge them. Move away and call 999.'],
      },
      {
        heading: 'The five Ds',
        list: [
          'Distract. Ask the person the time, or act as if you know them: "There you are! We are over here."',
          'Delegate. Find someone whose job it is: a driver, a teacher, a guard or bar staff.',
          'Document. If someone is already helping, note what happens or film it. Give it to the person, and never post it without their permission.',
          'Delay. Afterwards, ask "Are you all right? That wasn\'t OK." It matters more than people think.',
          'Direct. Say calmly, "Leave them alone," then turn to the person. If you get an answer back, don\'t argue. This is the last resort.',
        ],
      },
      {
        heading: 'If you froze',
        text: ['Many people do. You can still go over afterwards, or tell someone who can act. Deciding now which one you would use makes it easier next time.'],
      },
      {
        heading: 'What to say to them',
        dos: ['"I saw that. Are you all right?"', '"Would you like me to stay with you?"', '"I can tell them what I saw, if you want to report it."'],
        donts: ['Don\'t decide for them whether to report it.', 'Don\'t ask what they did to start it.'],
      },
    ],
    sources: [
      { name: 'Neighbourhood Watch: The 5Ds of bystander intervention', url: 'https://ourwatch.org.uk/5Ds' },
      { name: 'GOV.UK: Report hate crime', url: 'https://www.gov.uk/report-hate-crime' },
    ],
    module: 'racism/everyday',
    game: 'fairness',
  },
  {
    id: 'raising-a-problem-at-work',
    icon: 'flag',
    title: 'Raising a problem at work, from first chat to formal complaint',
    summary: 'Start with a conversation. If that doesn\'t fix it, put it in writing. Keep an eye on the calendar, because the time limit for a legal claim keeps running.',
    also: 'grievance trade union acas complaint complain tribunal bullied',
    spaces: ['equality', 'work'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Start a record',
        text: ['Write down each thing that happens: the date, the place, what was said and who was there. Keep messages and emails. Notes made on the day are worth more than memory.'],
      },
      {
        heading: 'Talk first, if it feels safe',
        text: ['Speak to your manager, or another one if they are the problem. Say what happened and what you want to change. You can also go straight to a written complaint, which is called a grievance.'],
      },
      {
        heading: 'Put it in writing',
        list: ['What happened, with dates.', 'How it has affected you.', 'What you would like them to do.'],
        after: 'Your employer should hold a meeting. You can bring a colleague or someone from a union. If you don\'t agree with the decision, you can appeal.',
      },
      {
        heading: 'If it is discrimination or harassment',
        text: [
          'You are protected when you complain, and so is anyone who backs you up. Treating you worse because of it is against the law too.',
          'Since 30 October 2026, employers have to take all reasonable steps to prevent sexual harassment. They can also be responsible when a customer or client harasses you, unless they did all they reasonably could.',
        ],
      },
      {
        heading: 'Watch the date',
        text: ['For most problems since 1 October 2026 you have six months, less a day, to start a tribunal claim. A grievance doesn\'t pause that. Telling Acas that you may claim does. Ring them on 0300 123 1100, for free, before you run short of time.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Raise a grievance at work', url: 'https://www.gov.uk/raise-grievance-at-work' },
      { name: 'Acas: Tribunal time limits', url: 'https://www.acas.org.uk/employment-tribunal-time-limits' },
      { name: 'Acas: Victimisation', url: 'https://www.acas.org.uk/discrimination-and-the-law/victimisation' },
      { name: 'Acas: Employment Rights Act 2025', url: 'https://www.acas.org.uk/employment-rights-act-2025' },
    ],
    module: 'racism/work',
  },
  {
    id: 'offering-help',
    icon: 'help',
    title: 'Offering help to a disabled person, without making it awkward',
    summary: 'Ask first, then listen to the answer. The person knows what helps them, and "No, thank you" is a complete answer.',
    spaces: ['equality'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Someone who can\'t see well',
        text: ['If you think someone may need a hand, say hello and ask. The RNIB, a sight loss charity, suggests this if they say yes.'],
        list: [
          'Say who you are, and talk to them, not to whoever is with them.',
          'Ask how they like to be guided.',
          'Say when you come to a kerb or steps, and whether they go up or down.',
          'Tell them about anything in the way, and where it is.',
          'Say when you are leaving, so they aren\'t left talking to nobody.',
        ],
      },
      {
        heading: 'Someone wearing a sunflower',
        text: ['A lanyard with sunflowers on it is a quiet way to say, "I have a disability you may not see." It means the person might need a hand, some understanding or more time. You don\'t need to ask what it is for. Slow down, and be patient in the queue.'],
      },
      {
        heading: 'Someone who needs longer to speak',
        text: ['Wait. Don\'t finish their sentence. If you didn\'t catch it, say so and ask again. Pretending you understood is worse than asking twice.'],
      },
      {
        heading: 'If you get it wrong',
        text: ['Say sorry once and carry on. A long apology leaves the other person looking after you.'],
      },
    ],
    sources: [
      { name: 'RNIB: Guiding a blind or partially sighted person', url: 'https://www.rnib.org.uk/living-with-sight-loss/supporting-others/guiding-a-blind-or-partially-sighted-person/' },
      { name: 'Hidden Disabilities Sunflower', url: 'https://hdsunflower.com/uk/' },
    ],
    module: 'disability/access',
  },
  {
    id: 'support-at-school-college-and-university',
    icon: 'checklist',
    title: 'Support for your studies if you are disabled',
    summary: 'You can get help at school, at college and at university, and it changes at each step. Ask early, because some of it takes months.',
    spaces: ['equality', 'parenting'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'At school',
        text: ['Schools have to make reasonable adjustments for disabled pupils. In England, the person to ask for is the SENCO, who looks after extra support. That could mean help from an assistant, a smaller group, or a change to how you are taught.'],
      },
      {
        heading: 'If you need more than school can give',
        text: ['In England, your council can assess you for an education, health and care plan, which can last until you are 25. A parent or teacher can ask for one, and from 16 you can ask yourself. The council has 16 weeks to say whether you will get a plan, and 20 weeks to finish it. If it says no, you can appeal.'],
      },
      {
        heading: 'At college',
        text: ['Tell the college before you start, not in the first week. That gives them time to set things up.'],
      },
      {
        heading: 'At university',
        text: [
          'Disabled Students\' Allowance is for people from England with a disability, a long-term illness, a mental health condition, or a learning difficulty such as dyslexia or ADHD. It can pay for software, equipment, a note taker or some travel. It can be up to £27,783 a year.',
          'You don\'t pay it back, and it doesn\'t depend on what your family earns. You will need proof, such as a letter from a doctor. Wait for the needs assessment before you buy anything, because they won\'t refund it. If you get a computer, you pay the first £200.',
          'You can\'t get it on a degree apprenticeship. There, Access to Work and your employer can help. Scotland, Wales and Northern Ireland have their own support.',
        ],
      },
      {
        heading: 'What to have ready',
        list: ['One sentence on what is hard, and one on what helps.', 'Any letters or reports you already have.', 'The name of the person who said yes, and the date.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Special educational needs and disabilities', url: 'https://www.gov.uk/children-with-special-educational-needs' },
      { name: 'GOV.UK: Disabled Students\' Allowance', url: 'https://www.gov.uk/disabled-students-allowance-dsa' },
      { name: 'GOV.UK: Your rights if you are disabled', url: 'https://www.gov.uk/rights-disabled-person' },
    ],
    module: 'disability/adjustments',
  },
  {
    id: 'reporting-hate-crime',
    icon: 'shield',
    title: 'Reporting a hate crime: what counts and how to do it',
    summary: 'If someone commits a crime against you because of who you are, it can be recorded as a hate crime. You don\'t need proof of why they did it to report it.',
    also: 'islamophobia islamophobic antisemitism antisemitic homophobia homophobic transphobia transphobic racism racist attacked abuse religion',
    spaces: ['equality'],
    minAge: 13,
    published: '2026-12-30',
    checked: '2026-12-30',
    parts: [
      {
        heading: 'What it covers',
        text: [
          'The police record a crime as a hate crime if the victim, or anyone else, believes it was driven by hostility towards one of these: race, religion or belief, disability, sexual orientation, or being transgender.',
          'It can be threats, harassment, assault, robbery, damage to property or abuse online.',
        ],
      },
      {
        heading: 'How to report it',
        list: [
          'If it is happening now, or anyone is in danger: call 999.',
          'If it isn\'t an emergency: call 101, or report it online through GOV.UK or your local police.',
          'You can ask someone you trust to help you report it.',
        ],
      },
      {
        heading: 'What to keep',
        text: ['Write down what happened, when, where and what was said, while you remember it. Take screenshots of anything online before you block or report the account.'],
      },
      {
        heading: 'Support',
        text: ['Victim Support is free on 08 08 16 89 111, whether or not you report it. If it happened at school or work, they have duties too: ask for it to be recorded in writing.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Report hate crime', url: 'https://www.gov.uk/report-hate-crime' },
      { name: 'True Vision: what is a hate crime?', url: 'https://www.report-it.org.uk/' },
      { name: 'Victim Support', url: 'https://www.victimsupport.org.uk/' },
    ],
    module: 'racism/everyday',
  },
  {
    id: 'your-first-vote',
    icon: 'paper',
    title: 'Your first vote: when you can, and how to get ready',
    summary: 'You can sign up years before you are old enough. It takes about five minutes, and it is free. Here is how voting works in the UK.',
    also: 'election register ballot politics',
    spaces: ['equality'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'How old you have to be',
        list: ['To choose the UK Parliament: 18.', 'Local councils in England: 18.', 'Local councils in Scotland and Wales: 16.', 'The Scottish Parliament and the Senedd in Wales: 16.'],
        after: 'Parliament has been looking at a law to make it 16 across the UK. It hadn\'t passed when we checked, on 31 December 2026.',
      },
      {
        heading: 'Sign up early',
        text: ['You have to be on the list of voters first. In England and Northern Ireland, you can sign up from 16. In Scotland and Wales, it is 14.', 'Do it on GOV.UK. It asks for your National Insurance number, but you can still sign up without one. You do it once, and again only if you move, or change your name or nationality.'],
      },
      {
        heading: 'Who can sign up',
        text: ['British and Irish citizens can. So can many people from Commonwealth countries, and from some countries in Europe, if they are allowed to live here. The rules are different for each kind of election, so check yours on GOV.UK.'],
      },
      {
        heading: 'What to bring',
        text: ['For many elections in the UK, you have to show photo ID to vote in person. A passport, a provisional driving licence or a PASS card all work, even if they are out of date, as long as the photo still looks like you. A picture on your phone doesn\'t.', 'No ID? You can ask for a free Voter Authority Certificate.'],
      },
      {
        heading: 'On the day',
        text: ['Go to the place on your poll card, between 7am and 10pm. Give your name and address, take your paper into the booth, and follow the instructions at the top. Staff will help if you ask.', 'You can also apply to vote by post. If you can\'t get there on the day, you may be able to have someone you trust vote for you. Apply for either one early.'],
      },
      {
        heading: 'Who to vote for is up to you',
        text: ['Nobody can make you say who you chose, or tell you who to choose. Look at what each person says they will do, then check it somewhere else.', 'If you live in another country, look for its official election office: the ages and rules will be different.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Register to vote', url: 'https://www.gov.uk/register-to-vote' },
      { name: 'GOV.UK: Types of election, and who can vote', url: 'https://www.gov.uk/elections-in-the-uk' },
      { name: 'GOV.UK: Photo ID you will need', url: 'https://www.gov.uk/how-to-vote/photo-id-youll-need' },
      { name: 'GOV.UK: Voting in person', url: 'https://www.gov.uk/how-to-vote/voting-in-person' },
    ],
    module: 'facts/sources',
  },
  {
    id: 'the-gender-pay-gap',
    icon: 'bars',
    title: 'The gender pay gap: what 6.8% means, and what it doesn\'t',
    summary: 'Women in full-time work earn 6.8% less an hour than men. It\'s true, and it isn\'t what most people think it is.',
    spaces: ['equality', 'work'],
    also: 'sexism women men equal pay statistics',
    minAge: 13,
    published: '2027-01-01',
    checked: '2027-01-01',
    parts: [
      {
        heading: 'What was counted',
        text: ['Put every woman with a full-time job in a line, from the lowest paid to the highest, and look at the one in the middle. Do the same for men. In April 2026, the woman in the middle earned £20.05 an hour, and the man earned £21.51. The difference is 6.8%.'],
      },
      {
        heading: 'What it doesn\'t say',
        text: ['It doesn\'t compare two people who do the same job. Paying a woman less for the same work, just because she\'s a woman, has been against the law for more than 50 years. That\'s called equal pay, and it\'s a different question.'],
      },
      {
        heading: 'Why there are two numbers',
        text: ['You may also see 12.3%. That one counts part-time jobs as well. Part-time work pays less an hour, and more women do it. So both numbers are right, and it matters which one somebody picks.'],
      },
      {
        heading: 'When it starts',
        list: ['From 18 to 21, it\'s nearly nothing: 0.3%.', 'In their thirties, 4.1%.', 'In their forties, 8.2%.', 'In their fifties, 11%.'],
        after: 'The Office for National Statistics says that most of the jump at around 40 comes from what happens to mothers\' work.',
      },
      {
        heading: 'Is it getting better?',
        text: ['Yes, slowly. It was 16.4% 25 years ago, and 9.4% ten years ago.'],
      },
      {
        heading: 'What you can do with this',
        dos: ['Ask, "Which jobs were counted?" whenever you see a pay number.', 'Talk about pay with people who do your job.', 'Ask how your pay is worked out, if something looks wrong.'],
        donts: ['Say that it means a woman earns less than a man at the next desk.', 'Say that it isn\'t real because that\'s against the law.'],
      },
    ],
    sources: [
      { name: 'Office for National Statistics: Gender pay gap in the UK, 2026', url: 'https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/earningsandworkinghours/bulletins/genderpaygapintheuk/2026' },
      { name: 'Acas: Equal pay', url: 'https://www.acas.org.uk/equal-pay' },
    ],
    module: 'sexism/work',
    game: 'charts',
  },
  {
    id: 'if-somebody-goes-too-far-at-work',
    icon: 'remark',
    title: 'If somebody goes too far at work: comments, jokes and hands',
    summary: 'It counts even if they say that it was a joke. What to write down, who to tell, and how long you have.',
    spaces: ['equality', 'work'],
    also: 'sexual harassment harassed touched groped assault uncomfortable creepy boss colleague customer',
    minAge: 16,
    published: '2027-01-01',
    checked: '2027-01-01',
    parts: [
      {
        heading: 'What counts',
        list: ['Comments about your body or your clothes.', 'Questions about your sex life.', 'Sexual jokes, pictures or messages, even in a group chat.', 'A hug, a hand or a touch that you don\'t want.'],
        after: 'It doesn\'t matter if they meant it. What matters is how it made you feel, and if that\'s fair. It can happen to anybody, and it can be a customer.',
      },
      {
        heading: 'It isn\'t your fault',
        text: ['You may have laughed, frozen or said nothing. Most people do. It doesn\'t mean that you agreed.'],
      },
      {
        heading: 'Write it down today',
        list: ['What was said or done, in their words.', 'The day, the time and the place.', 'Who else was there.', 'Any messages. Take a picture of them before they go.'],
      },
      {
        heading: 'Who to tell',
        text: ['Somebody you trust, first. Then a manager, or the person named in your workplace\'s rules. If it is your manager, go to theirs. They have to take it seriously, and they can\'t punish you for saying it.', 'You don\'t have to make a complaint. It\'s up to you.'],
      },
      {
        heading: 'How long you have',
        text: ['You can tell your employer at any time. To take it to a tribunal, you have six months, less a day, for anything since 1 October 2026. Acas can explain it for free, on 0300 123 1100.'],
      },
      {
        heading: 'When it\'s a crime',
        text: ['Touching you sexually when you didn\'t agree is a crime, at work or anywhere. You can call the police on 101, or 999 if you\'re in danger. Rape Crisis is free, day and night, on 0808 500 2222, if you\'re 16 or over in England or Wales. Nobody can make you report it.'],
      },
      {
        heading: 'If you see it happen',
        text: ['Ask them afterwards: "Are you all right? I saw that." Offer to write down what you saw. That can matter more than anything you say on the spot.'],
      },
    ],
    sources: [
      { name: 'Acas: Sexual harassment', url: 'https://www.acas.org.uk/sexual-harassment' },
      { name: 'Acas: If you have been sexually harassed at work', url: 'https://www.acas.org.uk/sexual-harassment/if-youve-been-sexually-harassed-at-work' },
      { name: 'Acas: Tribunal time limits', url: 'https://www.acas.org.uk/employment-tribunal-time-limits' },
      { name: 'Rape Crisis England and Wales: Support line', url: 'https://247sexualabusesupport.org.uk/' },
    ],
    module: 'sexism/work',
  },
  {
    id: 'pip-and-carers-allowance',
    icon: 'heart',
    title: 'PIP and Carer\'s Allowance: who can get them, and how to ask',
    summary: 'Money towards the extra costs of being disabled or ill for a long time, and money for somebody who looks after you. You can ask from 16.',
    also: 'pip personal independence payment disability benefit benefits dla carer carers allowance disabled money adp mobility',
    spaces: ['equality', 'money'],
    minAge: 16,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'What PIP is',
        text: ['It stands for Personal Independence Payment. It\'s for people whose body or mind makes everyday things hard. It doesn\'t matter if you work or have savings, and you can get it as well as most other benefits.'],
      },
      {
        heading: 'Could it be you?',
        list: ['You\'re 16 or over.', 'Everyday things are hard: cooking, washing, dressing, reading, money, being with people, or getting around.', 'They\'re hard on more than half of your days.', 'It will last for at least 12 months.'],
        after: 'They don\'t only ask what your condition is called. They ask if you can do things safely, how long they take, and if you need help.',
      },
      {
        heading: 'How to ask',
        list: ['Call 0800 917 2222. Somebody can be on the call with you.', 'Fill in the form about how it affects you. You have one month.', 'Send copies of anything that helps: a care plan, a list of medicine, a letter from your doctor.', 'They may want to talk to you as well.'],
        after: 'Citizens Advice can help you with the form, for free. If they say no and you don\'t agree, you can ask them to look again, usually within a month.',
      },
      {
        heading: 'If you had DLA as a child',
        text: ['A letter about PIP comes soon after you turn 16. Reply by the date in it, or your DLA will stop. If you reply in time, your money carries on until they decide.'],
      },
      {
        heading: 'Carer\'s Allowance',
        text: ['Do you look after somebody for 35 hours a week or more? You may get £86.45 a week. You have to be 16 or over, earn £204 a week or less, and not be in full-time education, or studying for 21 hours a week or more. The person you look after has to be getting PIP for daily living, or something like it.', 'Talk to them first, because it can change what they get.'],
      },
      {
        heading: 'Scotland and Northern Ireland',
        text: ['In Scotland, ask for Adult Disability Payment and Carer Support Payment. Northern Ireland has its own way to claim both, on nidirect.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: PIP', url: 'https://www.gov.uk/pip' },
      { name: 'GOV.UK: Carer\'s Allowance', url: 'https://www.gov.uk/carers-allowance' },
      { name: 'GOV.UK: When a child on DLA turns 16', url: 'https://www.gov.uk/disability-living-allowance-children/when-your-child-turns-16' },
      { name: 'GOV.UK: If you disagree with a decision', url: 'https://www.gov.uk/mandatory-reconsideration' },
    ],
    module: 'disability/access',
  },
];
