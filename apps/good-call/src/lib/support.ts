// Where to get help, shown with the modules that can bring things up for the reader:
// on the website (src/components/Support.astro) and in the app (platform/good-call),
// from this one list. Links only: each service keeps its own contact details current.
// A group with no entry here shows its space's entry, if there is one, or nothing.
import { sets, type SetId } from './site';
import type { SpaceId } from './spaces';

export interface Service {
  name: string;
  detail: string;
  url: string;
}

export interface Help {
  summary: string;
  lead: string;
  services: Service[];
}

const support: Partial<Record<SetId, Help>> = {
  consent: {
    summary: 'Help',
    lead: 'These UK services are free and confidential. If you or anyone else is in immediate danger, call 999.',
    services: [
      {
        name: '24/7 Rape & Sexual Abuse Support Line',
        detail: 'Run by Rape Crisis England & Wales, for anyone 16+ affected by sexual violence at any time in their life. 0808 500 2222, or online chat, day or night.',
        url: 'https://247sexualabusesupport.org.uk/',
      },
      {
        name: 'SurvivorsUK',
        detail: 'For men, boys and non-binary people who have experienced sexual violence.',
        url: 'https://www.survivorsuk.org/',
      },
      {
        name: 'Galop',
        detail: 'For LGBT+ people who have experienced abuse or violence.',
        url: 'https://galop.org.uk/',
      },
      {
        name: 'Childline',
        detail: 'For children and young people, about anything. 0800 1111.',
        url: 'https://www.childline.org.uk/',
      },
      {
        name: 'NHS sexual health services',
        detail: 'Free, confidential STI testing, condoms and contraception. Find your nearest clinic.',
        url: 'https://www.nhs.uk/nhs-services/sexual-health-services/',
      },
      {
        name: 'Brook',
        detail: 'Sexual health and wellbeing for under-25s, including free services in many areas.',
        url: 'https://www.brook.org.uk/',
      },
      {
        name: 'Forced Marriage Unit',
        detail: 'Advice if you, or someone you know, may be forced to marry, in the UK or abroad. 020 7008 0151.',
        url: 'https://www.gov.uk/guidance/forced-marriage',
      },
      {
        name: 'NSPCC FGM helpline',
        detail: 'If you are worried a girl is at risk of, or has had, female genital mutilation. 0800 028 3550.',
        url: 'https://www.nspcc.org.uk/',
      },
      {
        name: 'Samaritans',
        detail: 'Someone to talk to, day or night, about anything. 116 123.',
        url: 'https://www.samaritans.org/',
      },
    ],
  },
  dating: {
    summary: 'Help',
    lead: 'These UK services are free and confidential. If you or anyone else is in immediate danger, call 999.',
    services: [
      {
        name: 'National Domestic Abuse Helpline',
        detail: 'For women in England, and anyone worried about one, day or night. 0808 2000 247. You don\'t have to be living together.',
        url: 'https://www.nationaldahelpline.org.uk/',
      },
      {
        name: 'Domestic abuse: how to get help',
        detail: 'The helplines for Scotland, Wales, Northern Ireland and men, in one place.',
        url: 'https://www.gov.uk/guidance/domestic-abuse-how-to-get-help',
      },
      {
        name: 'Childline',
        detail: 'For children and young people, about anything. 0800 1111.',
        url: 'https://www.childline.org.uk/',
      },
      {
        name: '24/7 Rape & Sexual Abuse Support Line',
        detail: 'Run by Rape Crisis England & Wales, for anyone 16+ affected by sexual violence at any time in their life. 0808 500 2222, or online chat, day or night.',
        url: 'https://247sexualabusesupport.org.uk/',
      },
      {
        name: 'National Stalking Helpline',
        detail: 'Run by Suzy Lamplugh Trust, for anyone being stalked or harassed, including online. 0808 802 0300.',
        url: 'https://www.suzylamplugh.org/pages/category/national-stalking-helpline',
      },
      {
        name: 'Report Fraud',
        detail: 'Report scams, including fake age-check sites and online blackmail of adults.',
        url: 'https://www.reportfraud.police.uk/',
      },
      {
        name: 'Samaritans',
        detail: 'Someone to talk to, day or night, about anything. 116 123.',
        url: 'https://www.samaritans.org/',
      },
    ],
  },
  online: {
    summary: 'Help',
    lead: 'These UK services are free and confidential. If you or anyone else is in immediate danger, call 999.',
    services: [
      {
        name: 'Childline',
        detail: 'For anyone under 19, about anything. 0800 1111. With the Internet Watch Foundation, its Report Remove tool gets nude images of under-18s taken down.',
        url: 'https://www.childline.org.uk/',
      },
      {
        name: 'CEOP Safety Centre',
        detail: 'Report online sexual abuse or blackmail of anyone under 18, including sextortion, to specialist police.',
        url: 'https://www.ceop.police.uk/Safety-Centre/',
      },
      {
        name: 'Revenge Porn Helpline',
        detail: 'For adults whose intimate images have been shared, or threatened to be. 0345 6000 459.',
        url: 'https://revengepornhelpline.org.uk/',
      },
      {
        name: 'StopNCII.org',
        detail: 'For adults: makes a digital fingerprint of an intimate image on your own device, so taking-part platforms can block it. The image never leaves your phone.',
        url: 'https://stopncii.org/',
      },
      {
        name: 'National Stalking Helpline',
        detail: 'Run by Suzy Lamplugh Trust, for anyone being stalked or harassed, including online. 0808 802 0300.',
        url: 'https://www.suzylamplugh.org/pages/category/national-stalking-helpline',
      },
      {
        name: 'Report Fraud',
        detail: 'Report scams, including fake age-check sites and online blackmail of adults.',
        url: 'https://www.reportfraud.police.uk/',
      },
      {
        name: 'Samaritans',
        detail: 'Someone to talk to, day or night, about anything. 116 123.',
        url: 'https://www.samaritans.org/',
      },
    ],
  },
  respect: {
    summary: 'Help',
    lead: 'These UK services are free and confidential. If you or anyone else is in immediate danger, call 999.',
    services: [
      {
        name: '24/7 Rape & Sexual Abuse Support Line',
        detail: 'Run by Rape Crisis England & Wales, for anyone 16+ affected by sexual violence at any time in their life. 0808 500 2222, or online chat, day or night.',
        url: 'https://247sexualabusesupport.org.uk/',
      },
      {
        name: 'Childline',
        detail: 'For children and young people, about anything. 0800 1111.',
        url: 'https://www.childline.org.uk/',
      },
      {
        name: 'Respect Phoneline',
        detail: 'For anyone worried about their own abusive behaviour towards a partner. 0808 802 4040.',
        url: 'https://respectphoneline.org.uk/',
      },
      {
        name: 'Samaritans',
        detail: 'Someone to talk to, day or night, about anything. 116 123.',
        url: 'https://www.samaritans.org/',
      },
    ],
  },
  porn: {
    summary: 'Help',
    lead: 'These UK services are free and confidential. If you or anyone else is in immediate danger, call 999.',
    services: [
      {
        name: 'Stop It Now',
        detail: 'For anyone worried about their own or someone else\'s sexual thoughts or behaviour towards under-18s, including online. Confidential and anonymous: 0808 1000 900.',
        url: 'https://www.stopitnow.org.uk/',
      },
      {
        name: 'Internet Watch Foundation',
        detail: 'Report sexual images or videos of anyone under 18. You can do it anonymously.',
        url: 'https://www.iwf.org.uk/report/',
      },
      {
        name: 'College of Sexual and Relationship Therapists',
        detail: 'Find a trained therapist for compulsive sexual behaviour, including porn.',
        url: 'https://www.cosrt.org.uk/',
      },
      {
        name: 'NHS Talking Therapies',
        detail: 'For low mood, anxiety or stress, including when it is linked to porn. Refer yourself in England, or see your GP.',
        url: 'https://www.nhs.uk/tests-and-treatments/talking-therapies/',
      },
      {
        name: 'Relate',
        detail: 'Relationship and sex therapy, including when porn is causing problems.',
        url: 'https://www.relate.org.uk/',
      },
      {
        name: 'Childline',
        detail: 'For children and young people, about anything. 0800 1111.',
        url: 'https://www.childline.org.uk/',
      },
      {
        name: 'Samaritans',
        detail: 'Someone to talk to, day or night, about anything. 116 123.',
        url: 'https://www.samaritans.org/',
      },
    ],
  },
  racism: {
    summary: 'Help',
    lead: 'These UK services are free to use. If you or someone else is in immediate danger, call 999.',
    services: [
      {
        name: 'Stop Hate UK',
        detail: 'Support for anyone affected by hate crime, and a way to report it without going to the police.',
        url: 'https://www.stophateuk.org/',
      },
      {
        name: 'True Vision',
        detail: 'The police website for reporting hate crime online.',
        url: 'https://www.report-it.org.uk/',
      },
      {
        name: 'Victim Support',
        detail: 'Free, confidential support after a crime, whether or not you report it.',
        url: 'https://www.victimsupport.org.uk/',
      },
      {
        name: 'Citizens Advice',
        detail: 'What counts as discrimination, and what you can do about it.',
        url: 'https://www.citizensadvice.org.uk/law-and-courts/discrimination/',
      },
      {
        name: 'Acas',
        detail: 'Free advice on discrimination and your rights at work.',
        url: 'https://www.acas.org.uk/',
      },
      {
        name: 'Kick It Out',
        detail: 'Report racism and other discrimination in football, at a ground or online.',
        url: 'https://www.kickitout.org/',
      },
      {
        name: 'Samaritans',
        detail: 'Someone to talk to, day or night, about anything.',
        url: 'https://www.samaritans.org/',
      },
    ],
  },
};

// Money's own list is about scams, so the modules on debt and budgets have another.
support.buying = {
  summary: 'Help',
  lead: 'These UK services are free. You don\'t need to know the law before you ring.',
  services: [
    { name: 'Citizens Advice consumer helpline', detail: 'What to say to a seller who won\'t put it right. In England, 0808 223 1133.', url: 'https://www.citizensadvice.org.uk/consumer/get-more-help/if-you-need-more-help-about-a-consumer-issue/' },
    { name: 'Citizens Advice: Something faulty', detail: 'Answer a few questions, and see what you can ask for.', url: 'https://www.citizensadvice.org.uk/consumer/somethings-gone-wrong-with-a-purchase/return-faulty-goods/' },
    { name: 'Which?: Your rights', detail: 'Letters to send to a shop, for free.', url: 'https://www.which.co.uk/consumer-rights/regulation/consumer-rights-act-aKJYx8n5KiSl' },
    { name: 'GOV.UK: Subscriptions', detail: 'The government\'s own guidance on the new rules.', url: 'https://www.gov.uk/government/publications/subscription-contracts' },
  ],
};
support.budgeting = {
  summary: 'Help',
  lead: 'Debt advice from these services is free and confidential. They have heard it all before.',
  services: [
    { name: 'StepChange', detail: 'Free debt advice, online or by phone, for anyone in the UK.', url: 'https://www.stepchange.org/' },
    { name: 'National Debtline', detail: 'Free advice and letters to send, for England, Wales and Scotland.', url: 'https://nationaldebtline.org/' },
    { name: 'MoneyHelper', detail: 'Free guidance on money and pensions from a service backed by government, and a way to find debt advice near you.', url: 'https://www.moneyhelper.org.uk/' },
    { name: 'Stop Loan Sharks', detail: 'If you have borrowed from a loan shark in England. 0300 555 2222, day or night.', url: 'https://www.stoploansharks.co.uk/' },
    { name: 'Turn2us', detail: 'Check which benefits and grants you could get.', url: 'https://www.turn2us.org.uk/' },
    { name: 'Samaritans', detail: 'Someone to talk to, day or night. Money worries can feel very heavy.', url: 'https://www.samaritans.org/' },
  ],
};
support.renting = {
  summary: 'Help',
  lead: 'These services are free. If you have been told to leave, contact one of them the same day.',
  services: [
    { name: 'Shelter', detail: 'Advice on renting in England, with letters to send and a free helpline on weekdays.', url: 'https://england.shelter.org.uk/housing_advice' },
    { name: 'Citizens Advice', detail: 'Free advice on your home, your landlord and your rent, across the UK.', url: 'https://www.citizensadvice.org.uk/housing/' },
    { name: 'Shelter Scotland', detail: 'The same help, under the rules in Scotland.', url: 'https://scotland.shelter.org.uk/housing_advice' },
    { name: 'Shelter Cymru', detail: 'The same help, under the rules in Wales.', url: 'https://sheltercymru.org.uk/' },
    { name: 'Housing Rights', detail: 'Housing advice in Northern Ireland.', url: 'https://www.housingrights.org.uk/' },
    { name: 'StepChange', detail: 'Free debt advice if you are behind with the rent.', url: 'https://www.stepchange.org/' },
  ],
};
support.rights = {
  summary: 'Help',
  lead: 'These services are free, and asking them commits you to nothing.',
  services: [
    { name: 'Acas', detail: 'Free advice on your rights at work, in England, Scotland and Wales. 0300 123 1100.', url: 'https://www.acas.org.uk/contact' },
    { name: 'Labour Relations Agency', detail: 'The same kind of advice, for Northern Ireland.', url: 'https://www.lra.org.uk/' },
    { name: 'Citizens Advice', detail: 'Help with work, benefits, housing and money.', url: 'https://www.citizensadvice.org.uk/work/' },
    { name: 'TUC', detail: 'What unions do, and how to find the right one for your job.', url: 'https://www.tuc.org.uk/join-a-union' },
  ],
};
support.study = {
  summary: 'Help',
  lead: 'These services are free, and they hear about exams and studying all year.',
  services: [
    { name: 'Childline', detail: 'For anyone under 19, about anything, day or night. 0800 1111.', url: 'https://www.childline.org.uk/' },
    { name: 'YoungMinds', detail: 'What helps when exams feel like too much.', url: 'https://www.youngminds.org.uk/young-person/coping-with-life/exam-stress/' },
    { name: 'BBC Bitesize', detail: 'Free lessons and quizzes for school subjects across the UK.', url: 'https://www.bbc.co.uk/bitesize' },
    { name: 'Student Minds', detail: 'Advice for students at university, and for friends who are worried about one.', url: 'https://www.studentminds.org.uk/get-support/' },
    { name: 'National Careers Service', detail: 'Free advice in England on what to do next, whatever your results. 0800 100 900.', url: 'https://nationalcareers.service.gov.uk/' },
  ],
};
support.disability = {
  summary: 'Help',
  lead: 'These services are free to use.',
  services: [
    { name: 'Scope', detail: 'Information and support on all parts of life for disabled people and their families.', url: 'https://www.scope.org.uk/' },
    { name: 'Equality Advisory and Support Service', detail: 'Advice if you have been treated unfairly outside work, by a shop, a school or a landlord.', url: 'https://www.equalityadvisoryservice.com/' },
    { name: 'Acas', detail: 'Free advice on adjustments and discrimination at work.', url: 'https://www.acas.org.uk/reasonable-adjustments' },
    { name: 'Access to Work', detail: 'A government grant towards extra support at work.', url: 'https://www.gov.uk/access-to-work' },
    { name: 'IPSEA', detail: 'Free legal advice about support for children with special educational needs, in England.', url: 'https://www.ipsea.org.uk/' },
  ],
};
support.aid = {
  summary: 'Help',
  lead: "In an emergency, call 999 in the UK, 112 across the EU, or your own country's number. Reading this isn't the same as a class: many are short, and some are free.",
  services: [
    { name: 'NHS 111', detail: "Urgent health advice in the UK when it isn't an emergency, day or night, online or by phone.", url: 'https://111.nhs.uk/' },
    { name: 'St John Ambulance', detail: 'First aid advice for almost anything, with videos, and classes across England.', url: 'https://www.sja.org.uk/first-aid-advice/' },
    { name: 'British Red Cross', detail: 'Free first aid advice, and classes across the UK.', url: 'https://www.redcross.org.uk/first-aid' },
    { name: 'RevivR', detail: 'Learn CPR in 15 minutes with your phone and a cushion, from the British Heart Foundation. Free.', url: 'https://www.bhf.org.uk/revivr' },
    { name: 'Defib Finder', detail: 'A map of the defibrillators near you, in the UK.', url: 'https://www.defibfinder.uk/' },
  ],
};
support.routes = {
  summary: 'Help',
  lead: 'These services are free, and none of them minds if you have no idea yet.',
  services: [
    { name: 'National Careers Service', detail: 'Free advice in England, by phone, chat or online. 0800 100 900.', url: 'https://nationalcareers.service.gov.uk/' },
    { name: 'Careers in Wales, Scotland and Northern Ireland', detail: 'Careers Wales has links to the services in the other nations too.', url: 'https://careerswales.gov.wales/' },
    { name: 'Find an apprenticeship', detail: 'Every apprenticeship advertised by the government service in England.', url: 'https://www.gov.uk/apply-apprenticeship' },
    { name: 'Discover Uni', detail: 'Compare UK degrees: what students thought, and what they did next.', url: 'https://discoveruni.gov.uk/' },
    { name: 'UCAS', detail: 'How to apply to a UK university or college, and how Clearing works.', url: 'https://www.ucas.com/' },
  ],
};
support.brains = {
  summary: 'Help',
  lead: 'You don\'t need a diagnosis to contact any of these.',
  services: [
    { name: 'ADHD UK', detail: 'What ADHD is, how to get assessed, and waiting times near you.', url: 'https://adhduk.co.uk/' },
    { name: 'National Autistic Society', detail: 'Advice for autistic people and their families, across the UK.', url: 'https://www.autism.org.uk/' },
    { name: 'British Dyslexia Association', detail: 'Help at school, at uni and at work, and how to find somebody to test you.', url: 'https://www.bdadyslexia.org.uk/' },
    { name: 'NHS: Dyspraxia', detail: 'What it is, and who can help.', url: 'https://www.nhs.uk/conditions/developmental-coordination-disorder-dyspraxia/' },
    { name: 'IPSEA', detail: 'Free legal advice on support at school or college, in England.', url: 'https://www.ipsea.org.uk/' },
    { name: 'GOV.UK: Access to Work', detail: 'Money for support that you need to do a job.', url: 'https://www.gov.uk/access-to-work' },
  ],
};
support.growing = {
  summary: 'Help',
  lead: 'These UK services are free and private. None of them will be surprised by your question.',
  services: [
    { name: 'Brook', detail: 'Plain answers about puberty, bodies and periods, for anyone under 25.', url: 'https://www.brook.org.uk/your-life/puberty/' },
    { name: 'NHS: Periods', detail: 'What to expect, what to use, and when to see a doctor.', url: 'https://www.nhs.uk/conditions/periods/' },
    { name: 'NHS: Acne', detail: 'What helps, and when a pharmacist or a doctor should take a look.', url: 'https://www.nhs.uk/conditions/acne/' },
    { name: 'Childline', detail: 'For anyone under 19, about anything, day or night. 0800 1111.', url: 'https://www.childline.org.uk/' },
    { name: 'Beat', detail: 'If food, weight or how you look takes up your day. 0808 801 0677.', url: 'https://www.beateatingdisorders.org.uk/' },
  ],
};
support.arriving = {
  summary: 'Help',
  lead: 'These UK services are free. You never have to pay anyone to see your own visa, or to sign up with a doctor.',
  services: [
    { name: 'GOV.UK: eVisas', detail: 'See your visa online, and make a share code.', url: 'https://www.gov.uk/evisa' },
    { name: 'UKCISA', detail: 'Advice for students from other countries: visas, work, money and settling in.', url: 'https://www.ukcisa.org.uk/' },
    { name: 'Citizens Advice', detail: 'Free help with bills, housing and work. In England, 0800 144 8848.', url: 'https://www.citizensadvice.org.uk/' },
    { name: 'NHS: Signing up with a GP', detail: 'Find a surgery near you, in England.', url: 'https://www.nhs.uk/nhs-services/gps/how-to-register-with-a-gp-surgery/' },
    { name: 'Student Minds', detail: 'Advice for students at university, and for friends who are worried about one.', url: 'https://www.studentminds.org.uk/get-support/' },
  ],
};
// Every module in these spaces shares one list.
const spaceSupport: Partial<Record<SpaceId, Help>> = {
  driving: {
    summary: 'Help',
    lead: 'Book everything on GOV.UK yourself. In an emergency, call 999.',
    services: [
      { name: 'The Highway Code', detail: 'Every rule and every sign, free to read. For England, Scotland and Wales.', url: 'https://www.gov.uk/guidance/the-highway-code' },
      { name: 'Free mock theory tests', detail: "GOV.UK's own, with three practice film clips.", url: 'https://www.gov.uk/take-practice-theory-test' },
      { name: 'Learn to drive, step by step', detail: 'Your licence, both tests and what they cost, in order.', url: 'https://www.gov.uk/learn-to-drive-a-car' },
      { name: 'Brake', detail: 'Free support after a crash, if you or someone you love was hurt. 0808 8000 401.', url: 'https://www.brake.org.uk/how-we-help/get-help-if-a-crash-victim' },
      { name: 'FRANK', detail: 'What drugs and alcohol do, and how long they last. 0300 123 6600, day or night.', url: 'https://www.talktofrank.com/' },
    ],
  },
  wellbeing: {
    summary: 'Help',
    lead: "You don't have to be in a crisis to use these. They are free and confidential. If someone's life is at risk, call 999, or your own country's emergency number.",
    services: [
      { name: 'Samaritans', detail: 'Someone to talk to, day or night, about anything. 116 123.', url: 'https://www.samaritans.org/' },
      { name: 'Childline', detail: 'For anyone under 19, about anything, day or night. 0800 1111.', url: 'https://www.childline.org.uk/' },
      { name: 'Shout', detail: "If you'd rather type than talk. Text SHOUT to 85258, day or night.", url: 'https://giveusashout.org/' },
      { name: 'NHS urgent mental health help', detail: 'Call 111 and choose the mental health option, or go online.', url: 'https://www.nhs.uk/nhs-services/mental-health-services/where-to-get-urgent-help-for-mental-health/' },
      {
        name: 'NHS Talking Therapies',
        detail: 'For worry, stress and low mood. In England you can refer yourself from 18, or from 16 in some areas.',
        url: 'https://www.nhs.uk/tests-and-treatments/talking-therapies/',
      },
      { name: 'YoungMinds', detail: 'What helps with how you feel, written with young people.', url: 'https://www.youngminds.org.uk/young-person/' },
      { name: 'FRANK', detail: 'The facts about vapes, alcohol and drugs, without the lecture. 0300 123 6600, day or night.', url: 'https://www.talktofrank.com/' },
      { name: 'NHS: Quit smoking', detail: 'Free help to stop smoking or vaping, and where to find it near you.', url: 'https://www.nhs.uk/better-health/quit-smoking/' },
      { name: 'Cruse', detail: 'Support when someone has died, at any age. 0808 808 1677.', url: 'https://www.cruse.org.uk/' },
      { name: 'Student Minds', detail: 'Advice for students at university, and for friends who are worried about one.', url: 'https://www.studentminds.org.uk/get-support/' },
    ],
  },
  media: {
    summary: 'Help',
    lead: 'Places that check things for a living, and people to tell when something isn\'t right. All free.',
    services: [
      { name: 'Full Fact', detail: 'The UK\'s independent fact-checkers, and a toolkit for doing it yourself.', url: 'https://fullfact.org/toolkit/' },
      { name: 'Fact Check Explorer', detail: 'Type in a claim, and see what fact-checkers around the world have found.', url: 'https://toolbox.google.com/factcheck/explorer' },
      { name: 'Google Lens', detail: 'Give it a picture, and it shows you where else it has been.', url: 'https://lens.google/' },
      { name: 'Advertising Standards Authority', detail: 'Tell them about a UK advert that misleads, or doesn\'t say it is one.', url: 'https://www.asa.org.uk/make-a-complaint.html' },
      { name: 'Citizens Advice consumer helpline', detail: 'When a shop or a subscription won\'t play fair, in the UK. 0808 223 1133.', url: 'https://www.citizensadvice.org.uk/consumer/get-more-help/if-you-need-more-help-about-a-consumer-issue/' },
      { name: 'Childline', detail: 'When something online has upset you, and you\'re under 19. 0800 1111.', url: 'https://www.childline.org.uk/' },
    ],
  },
  skills: {
    summary: 'Help',
    lead: 'Free places to go further. None of them needs you to pay first.',
    services: [
      { name: 'AI Skills Boost', detail: "The UK government's free training on using AI, for any adult.", url: 'https://aiskillshub.org.uk/' },
      { name: 'National Careers Service', detail: 'Find free training, and see what a job really asks for. England, from 13.', url: 'https://nationalcareers.service.gov.uk/' },
      { name: 'OpenLearn', detail: 'Free learning from The Open University, on nearly any subject.', url: 'https://www.open.edu/openlearn/' },
      { name: 'freeCodeCamp', detail: 'Learn to code for free, by making things.', url: 'https://www.freecodecamp.org/' },
      { name: "The King's Trust", detail: 'Free help for young people in the UK to learn a skill, find work or start something.', url: 'https://www.kingstrust.org.uk/' },
    ],
  },
  business: {
    summary: 'Help',
    lead: 'These services are free, or have a free part. Nobody needs a big fee up front to help you start.',
    services: [
      { name: 'Set up a business', detail: "The UK government's own guide, one step at a time.", url: 'https://www.gov.uk/set-up-business' },
      { name: 'Get business support', detail: 'Free advice by phone or online, wherever you are in the UK.', url: 'https://www.gov.uk/get-business-support' },
      { name: "The King's Trust", detail: 'Help for young people in the UK to start a business, learn a skill or find work.', url: 'https://www.kingstrust.org.uk/' },
      { name: 'Start Up Loans', detail: 'A government-backed personal loan for new businesses, from 18, with a mentor.', url: 'https://www.gov.uk/apply-start-up-loan' },
      { name: 'Business and IP Centre', detail: 'Free workshops and market research in libraries across the UK.', url: 'https://www.bl.uk/business-and-ip-centre' },
      { name: 'JA Worldwide', detail: 'Programmes that help young people start something, in more than 100 countries.', url: 'https://www.jaworldwide.org/' },
    ],
  },
  money: {
    summary: 'Help',
    lead: 'Tell your bank first: call 159, or the number on your card. Then report it. It is not your fault. If you are in danger, call 999.',
    services: [
      {
        name: 'Report Fraud',
        detail: 'The national service for reporting fraud and cyber crime in England, Wales and Northern Ireland. Online, or on 0300 123 2040. In Scotland, call the police on 101.',
        url: 'https://www.reportfraud.police.uk/',
      },
      {
        name: 'Victim Support',
        detail: 'Free, confidential support after a crime, including fraud, whether or not you report it.',
        url: 'https://www.victimsupport.org.uk/',
      },
      {
        name: 'Citizens Advice',
        detail: 'What to do after a scam, step by step, and how to try to get your money back.',
        url: 'https://www.citizensadvice.org.uk/consumer/scams/what-to-do-if-youve-been-scammed/',
      },
      {
        name: 'FCA Firm Checker',
        detail: 'Check whether a financial firm is allowed to offer what it is offering.',
        url: 'https://www.fca.org.uk/consumers/fca-firm-checker',
      },
      {
        name: 'National Gambling Helpline',
        detail: "Free help with your own gambling, or someone else's, day or night. 0808 8020 133.",
        url: 'https://www.gamcare.org.uk/',
      },
      {
        name: 'JobsAware',
        detail: 'Free help with fake jobs and unfair treatment at work.',
        url: 'https://www.jobsaware.co.uk/',
      },
      {
        name: 'Childline',
        detail: 'For anyone under 19, about anything, including money and online threats.',
        url: 'https://www.childline.org.uk/',
      },
      {
        name: 'Samaritans',
        detail: 'Someone to talk to, day or night, about anything. Being scammed can hit hard.',
        url: 'https://www.samaritans.org/',
      },
    ],
  },
  parenting: {
    summary: 'Help',
    lead: 'These UK services are free to use. For health worries call NHS 111. In an emergency, call 999.',
    services: [
      {
        name: 'NHS 111',
        detail: 'Urgent health advice for you or your child, day or night, online or by phone.',
        url: 'https://111.nhs.uk/',
      },
      {
        name: 'The Lullaby Trust',
        detail: 'Safer sleep advice for babies, with a baby safety helpline.',
        url: 'https://www.lullabytrust.org.uk/',
      },
      {
        name: 'ICON',
        detail: 'Help for coping with a crying baby.',
        url: 'https://iconcope.org/',
      },
      {
        name: 'PANDAS',
        detail: 'Support for parents with depression or anxiety before or after a birth, including partners.',
        url: 'https://pandasfoundation.org.uk/',
      },
      {
        name: 'Coram Family Lives',
        detail: 'A free, confidential helpline for any parenting worry, at any age.',
        url: 'https://www.coramfamilylives.org.uk/',
      },
      {
        name: 'YoungMinds Parents Helpline',
        detail: "Advice if you are worried about your child's mental health.",
        url: 'https://www.youngminds.org.uk/parent/parents-helpline/',
      },
      {
        name: 'CEOP',
        detail: 'Report an adult who is contacting a child online in a worrying way.',
        url: 'https://www.ceop.police.uk/Safety-Centre/',
      },
      {
        name: 'NSPCC',
        detail: 'Advice for parents and carers on talking to children about porn, nudes and online safety.',
        url: 'https://www.nspcc.org.uk/',
      },
      {
        name: 'Internet Watch Foundation',
        detail: 'Report sexual images or videos of anyone under 18. Young people can use its Report Remove tool, with Childline, to get their own images taken down.',
        url: 'https://www.iwf.org.uk/report/',
      },
      {
        name: 'Adoption UK',
        detail: 'Support and community for adoptive families.',
        url: 'https://www.adoptionuk.org/',
      },
      {
        name: 'Kinship',
        detail: 'Support for grandparents, relatives and friends raising a child.',
        url: 'https://kinship.org.uk/',
      },
      {
        name: 'Gingerbread',
        detail: 'Advice and support for single parents.',
        url: 'https://www.gingerbread.org.uk/',
      },
    ],
  },
};

// Most of these services are for the UK. A list with someone to talk to on it ends with a way
// to find the same thing anywhere else.
const LISTENERS = ['Samaritans', 'Childline'];
export const WORLDWIDE: Service = {
  name: 'Find A Helpline',
  detail: 'Not in the UK? Free helplines in more than 175 countries, by phone, text or chat.',
  url: 'https://findahelpline.com/',
};

/** The help list for a group's modules: its own, or its space's, or none. */
export const helpFor = (set: SetId): Help | undefined => {
  const help = support[set] ?? spaceSupport[sets[set].space];
  if (!help?.services.some(({ name }) => LISTENERS.includes(name))) return help;
  return { ...help, services: [...help.services, WORLDWIDE] };
};
