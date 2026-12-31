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
        url: 'https://www.nhs.uk/mental-health/talking-therapies-medicine-treatments/talking-therapies-and-counselling/nhs-talking-therapies/',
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
    { name: 'Student Space', detail: 'Support for students at university in England and Wales.', url: 'https://studentspace.org.uk/' },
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

// Every module in these spaces shares one list.
const spaceSupport: Partial<Record<SpaceId, Help>> = {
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
        name: 'Family Lives',
        detail: 'A free, confidential helpline for any parenting worry, at any age.',
        url: 'https://www.familylives.org.uk/',
      },
      {
        name: 'YoungMinds Parents Helpline',
        detail: "Advice if you are worried about your child's mental health.",
        url: 'https://www.youngminds.org.uk/parent/parents-helpline-and-webchat/',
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

/** The help list for a group's modules: its own, or its space's, or none. */
export const helpFor = (set: SetId): Help | undefined => support[set] ?? spaceSupport[sets[set].space];
