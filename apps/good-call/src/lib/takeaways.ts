// What a module leaves you with. Two short lists, neither of them a step of its own:
// - `words`: its key words in plain English, folded away on the module's first screen.
// - `learned`: what to remember, on its last screen, each line drawn from one question.
//   A visitor sees up to three, from the questions written for their age.
//
// Keyed by `${set}/${module}`, like src/lib/modules.ts. `from` is the file name of a
// question in that module. The build fails if a module has no entry, or if a line names a
// question that is not in its module (see takeawaysFor below).
// Keep every claim to what the evidence or the law supports. Where the law is
// mentioned, it is the law in England and Wales.

import { AGE_BANDS, suits, type Ages } from './ages';
import type { SetId } from './site';

export interface KeyWord {
  term: string;
  /** One or two plain sentences. */
  meaning: string;
}

export interface Lesson {
  /** A question's file name in this module, such as 'hug-hello'. */
  from: string;
  /** What that question teaches, in a sentence or two. */
  text: string;
}

export interface Takeaways {
  words: KeyWord[];
  learned: Lesson[];
}

/** How many lines a module ends with. */
export const LEARNED_SHOWN = 3;

export const takeaways: Record<string, Takeaways> = {
  'consent/touch': {
    words: [
      { term: 'Bodily autonomy', meaning: 'The right to decide what happens to your own body, including who touches it and how.' },
      { term: 'Boundary', meaning: 'A line someone sets about what they are comfortable with. It can be said in words or shown with their body.' },
      { term: 'Non-verbal no', meaning: 'A no shown without words: stepping back, turning away, going stiff or quiet.' },
      { term: 'Checking in', meaning: 'Asking a short, easy question before or during contact, such as "Hug or handshake?"' },
    ],
    learned: [
      { from: 'hug-hello', text: 'A step back and an offered hand are an answer. Match what the other person shows you, without making a big moment of it.' },
      { from: 'stop-means-stop', text: 'Stop means stop, even through laughter and even in a game. A word that only works sometimes is no use when it matters.' },
      { from: 'offering-help', text: 'Wanting to help does not replace asking. Offer, then accept the answer, including no.' },
    ],
  },
  'consent/asking': {
    words: [
      { term: 'Misperception', meaning: 'Reading interest that is not there. Research finds men often mistake friendliness for sexual interest.' },
      { term: 'Signal', meaning: 'Something you notice, such as a smile or eye contact. It usually means much less than it feels like.' },
      { term: 'No-for-now signs', meaning: 'Short answers, slow replies, checking a phone, turning away or a friend stepping in.' },
      { term: 'A clear ask', meaning: 'A simple question that is easy to say no to, such as "Would you like to swap numbers?"' },
    ],
    learned: [
      { from: 'friendly-barista', text: 'People at work are paid to be pleasant and cannot walk away. Friendly is not interested.' },
      { from: 'short-replies', text: 'Short, slow replies usually mean no for now. Ask once, then let it go warmly.' },
      { from: 'her-friend-steps-in', text: 'A friend stepping in is one of the clearest signals there is. A warm goodbye shows you noticed.' },
    ],
  },
  'consent/choice': {
    words: [
      { term: 'Consent (in law)', meaning: 'Agreeing by choice, with the freedom and capacity to make that choice.' },
      { term: 'Age of consent', meaning: 'The age at which someone can legally agree to sexual activity. In England and Wales it is 16.' },
      { term: 'Reasonable belief', meaning: 'The law asks whether a belief that someone consented was reasonable, and what was done to check.' },
      { term: 'Pressure', meaning: 'Anything that makes no harder to say, including from friends. It cancels consent.' },
    ],
    learned: [
      { from: 'things-go-quiet', text: 'Silence and freezing are not yes. If someone goes quiet or still, stop and ask.' },
      { from: 'yes-earlier-drunk-now', text: 'A yes from earlier does not carry over. Someone very drunk may not be able to choose at all.' },
      { from: 'shes-fifteen', text: 'Under 16, nobody can consent, whatever they say. If you are the older one, stepping back is on you.' },
      { from: 'the-dare', text: "A crowd can take away someone's freedom to say no. An easy way out, offered casually, is a kindness." },
    ],
  },
  'consent/pressure': {
    words: [
      { term: 'Coercion', meaning: 'Getting someone to agree through pressure, guilt, threats or wearing them down. A yes given that way is not free.' },
      { term: 'Power imbalance', meaning: 'When one person has control over something the other needs, such as their job, grades, housing or money.' },
      { term: 'Freely given', meaning: 'Agreed by real choice, when saying no would cost nothing.' },
      { term: 'Group pressure', meaning: 'When a crowd, a chant or a dare makes it hard for one person to say no.' },
      { term: 'Strangulation', meaning: "Putting pressure on someone's neck. It can kill, and in England and Wales it is a crime even if it leaves no mark." },
    ],
    learned: [
      { from: 'not-tonight', text: 'A relationship is not a standing yes. Asking until someone gives in, or sulking after a no, is pressure.' },
      { from: 'the-manager', text: 'If you hold power over someone, they cannot freely say no to you. Do not put them on the spot.' },
      { from: 'like-in-the-videos', text: "Pressure on the neck is never safe, and it's a crime even if it leaves no mark. You can say no to anything." },
    ],
  },
  'consent/alcohol': {
    words: [
      { term: 'Capacity', meaning: 'Being able to make a choice. Someone very drunk, asleep or unconscious does not have it.' },
      { term: 'Spiking', meaning: "Putting alcohol or drugs into someone's drink, or body, without their knowledge. It is a crime." },
      { term: 'Bystander', meaning: 'Someone who sees a situation and can choose to step in, get help or look away.' },
      { term: 'The 4 Ds', meaning: 'Ways to step in safely: direct, distract, delegate (get someone else) or delay (check in afterwards).' },
    ],
    learned: [
      { from: 'your-mate', text: 'If someone is too drunk to choose, they cannot consent. A friend is the person most likely to stop a friend.' },
      { from: 'make-it-a-double', text: 'People decide what goes into their own bodies. Never add anything to a drink without the person knowing.' },
      { from: 'the-spare-room', text: 'You do not need to be sure something is wrong to check in. Interrupt, ask directly, and find their friends.' },
    ],
  },
  'consent/sex': {
    words: [
      { term: 'Enthusiastic consent', meaning: 'A yes someone actively wants to give, not one given to please you or to end the asking.' },
      { term: 'Ongoing', meaning: 'Consent can be changed or taken back at any point, even after a yes.' },
      { term: 'Conditional consent', meaning: 'A yes that depends on something, such as using a condom. Breaking the condition means there is no consent.' },
      { term: 'Freezing', meaning: 'Going still and quiet when frightened or overwhelmed. It is not agreement.' },
    ],
    learned: [
      { from: 'a-reluctant-yes', text: '"I guess so" is not the same as wanting to. Make the easy option the one that asks nothing of them.' },
      { from: 'asleep', text: 'Someone who is asleep cannot consent, on a first night or after twenty years. Wait until they are awake, and ask.' },
      { from: 'agreed-conditions', text: 'The conditions are part of the consent. Change what was agreed without telling them, and they have not agreed.' },
    ],
  },
  'consent/health': {
    words: [
      { term: 'STI', meaning: 'Sexually transmitted infection. Many, such as chlamydia, often have no symptoms.' },
      { term: 'Emergency contraception', meaning: 'The morning-after pill, or a coil, used after sex to prevent pregnancy. Sooner is better.' },
      { term: 'U=U', meaning: 'Undetectable equals untransmittable: HIV that is undetectable on treatment cannot be passed on through sex.' },
      { term: 'PrEP', meaning: 'A medicine taken by people without HIV to prevent getting it.' },
    ],
    learned: [
      { from: 'no-symptoms', text: 'Most STIs have no symptoms. Test with each new partner: it is free and confidential.' },
      { from: 'it-split', text: 'After a split condom, get the morning-after pill as soon as you can, and plan an STI test.' },
      { from: 'undetectable', text: 'Undetectable means untransmittable. Thank someone for trusting you, and keep it private.' },
    ],
  },
  'consent/family': {
    words: [
      { term: 'Forced marriage', meaning: 'A marriage that one or both people do not freely agree to. It is illegal in the UK.' },
      { term: 'FGM', meaning: "Female genital mutilation: cutting or injuring a girl's genitals for no medical reason. It is child abuse, and illegal in the UK." },
      { term: 'Honour-based abuse', meaning: "Abuse carried out to protect a family's or community's so-called honour." },
      { term: 'Virginity testing', meaning: 'Examining someone to "check" whether they are a virgin. It is illegal in England, as is hymenoplasty.' },
    ],
    learned: [
      { from: 'a-wedding-abroad', text: 'Forced marriage, and causing anyone under 18 to marry, is illegal. Get expert help before someone is taken abroad.' },
      { from: 'a-special-ceremony', text: 'FGM is child abuse. Tell a teacher, the police or the NSPCC FGM helpline before the trip.' },
      { from: 'proof-for-the-family', text: 'Virginity testing and hymenoplasty are illegal in England. Confidential help is available.' },
    ],
  },
  'dating/messages': {
    words: [
      { term: 'Soft no', meaning: 'A no said politely or indirectly, such as "Maybe another time", "Haha" or a change of subject.' },
      { term: 'Double texting', meaning: 'Sending more messages before the other person has replied. Repeated, it becomes pressure.' },
    ],
    learned: [
      { from: 'left-on-read', text: 'Nobody owes you a reply. Ask once, clearly, and treat silence as not now.' },
      { from: 'she-said-no', text: 'A no is an answer, not the start of a negotiation. Taking it well makes people feel safe being honest with you.' },
      { from: 'wont-take-the-hint', text: "You're allowed to say it a second time. Someone else's feelings aren't yours to manage by going along with it." },
      { from: 'asking-for-a-selfie', text: 'A soft no is still a no. Ask once, and let the next move be theirs.' },
    ],
  },
  'dating/dates': {
    words: [
      { term: 'Catfish', meaning: 'Someone who pretends to be a different person online, often using stolen photos.' },
      { term: 'Romance scam', meaning: 'A fake relationship built over weeks to ask for money, usually after a sudden "emergency".' },
      { term: 'Reverse image search', meaning: 'Searching the internet with a photo to see where else it appears.' },
      { term: 'Safety plan', meaning: 'Meeting in public, telling a friend the plan, and getting yourself home.' },
    ],
    learned: [
      { from: 'the-perfect-match', text: 'A real person can manage a two-minute video call. Until they have, do not meet.' },
      { from: 'the-flight-home', text: 'Anyone you have only met online who asks for money is a scammer, however real it feels.' },
      { from: 'dinner-at-mine', text: 'A video call shows someone is real, not that they are safe. First dates happen in public.' },
    ],
  },
  'online/privacy': {
    words: [
      { term: 'Digital consent', meaning: "Agreement to share someone's photo, message or information. It belongs to the person it is about." },
      { term: 'In confidence', meaning: 'Told privately, on the understanding that you will not pass it on.' },
      { term: 'Screenshot', meaning: 'A copy of what is on a screen. Once taken, the person in it loses control of where it goes.' },
      { term: 'Pile-on', meaning: 'When lots of people join in against one person. Each laugh or comment adds to it.' },
    ],
    learned: [
      { from: 'told-in-confidence', text: 'A secret shared with you is not yours to pass on, even as a hint. Point people back to the person it belongs to.' },
      { from: 'not-yours-to-share', text: 'A friend\'s private messages are theirs. "It\'s not mine to share" is enough.' },
      { from: 'group-photo', text: '"They did not say no" is not "they said yes". Ask before you post someone\'s face, and make no an easy answer.' },
      { from: 'drop-your-address', text: 'Keep personal details, like your address, for private messages with people you know.' },
      { from: 'unlocked-phone', text: "Being close to someone doesn't give you a right to their phone. Say how you feel instead of looking." },
    ],
  },
  'online/location': {
    words: [
      { term: 'Snap Map', meaning: 'A Snapchat map that can show your location to your friends list.' },
      { term: 'Ghost Mode', meaning: 'A Snap Map setting that hides your location from everyone.' },
      { term: 'Quick Add', meaning: 'Snapchat suggesting people to add, often because of friends in common. It does not mean you know them.' },
      { term: 'Grooming', meaning: 'When someone builds trust with a young person, often with gifts, attention and secrets, in order to abuse or exploit them.' },
    ],
    learned: [
      { from: 'nice-house', text: 'Share your location only with people you know and trust in real life.' },
      { from: 'our-secret', text: 'Gifts and "don\'t tell your parents" are warning signs. Tell a trusted adult.' },
      { from: 'just-us', text: 'Never meet someone you only know online without a trusted adult knowing.' },
      { from: 'on-the-map', text: '"Friends" includes people you barely know. Share your location only with people you trust in real life.' },
      { from: 'quick-add', text: 'Mutual friends do not make someone safe. If they rush to private questions or photos, block and report.' },
      { from: 'share-your-location', text: 'Needing to know where a partner is all the time is control, not care.' },
    ],
  },
  'online/nudes': {
    words: [
      { term: 'Sextortion', meaning: "Threatening to share someone's sexual images unless they pay or send more. It is a crime." },
      { term: 'Report Remove', meaning: 'A tool from Childline and the Internet Watch Foundation that helps under-18s get nude images taken down.' },
      { term: 'StopNCII.org', meaning: 'A tool for adults that makes a digital fingerprint of an intimate image on your own phone, so taking-part sites can block it.' },
      { term: 'CEOP', meaning: 'The part of the National Crime Agency that protects children from sexual abuse online. Young people, and adults worried about a child, can report to it.' },
      { term: 'Cyberflashing', meaning: 'Sending someone a sexual image of genitals they did not ask for. It can be a crime.' },
    ],
    learned: [
      { from: 'send-one-back', text: 'You never owe anyone a nude, and under 18 sending one is illegal. A clear no is enough.' },
      { from: 'if-you-trusted-me', text: 'You never owe anyone a nude. Pressure is a red flag, and under 18 it is also illegal.' },
      { from: 'the-new-follower', text: 'If someone threatens to share your images: do not pay, stop replying, keep the evidence and get help.' },
      { from: 'pass-it-on', text: "If you're sent someone's nude, don't forward or save it. Tell a trusted adult." },
      { from: 'its-out-there', text: "If an image of you is shared, it's not your fault. Tell an adult, and use Report Remove." },
      { from: 'ask-before-you-send', text: 'Ask before you send. A picture nobody asked for can be a crime.' },
      { from: 'i-still-have-your-pics', text: 'Threatening to share intimate images is a crime. Keep the evidence, and get specialist help.' },
      { from: 'forwarded-image', text: 'A photo sent to one person is for that person only. One voice saying "Not OK" can stop it spreading.' },
    ],
  },
  'online/feeds': {
    words: [
      { term: 'Algorithm', meaning: 'The rules an app uses to choose what to show you next, usually whatever keeps you watching.' },
      { term: 'Rage bait', meaning: 'Content made to make you angry, because anger gets comments, shares and money.' },
      { term: 'Pile-on', meaning: 'Lots of people joining in to criticise or mock one person online.' },
      { term: 'Manosphere', meaning: 'Online spaces and influencers that sell anger at women as confidence and success.' },
      { term: 'Autoplay', meaning: 'When the next video starts by itself, so there is no natural place to stop.' },
    ],
    learned: [
      { from: 'alpha-talk', text: "Misogyny gets clicks. Don't share it, and talk to a friend who is getting pulled in." },
      { from: 'not-like-them', text: 'Feeds are full of edited photos. Unfollow what makes you feel worse, and talk to someone.' },
      { from: 'one-more-video', text: 'A phone outside your room at night beats willpower.' },
      { from: 'high-value-men', text: 'Curious questions beat lectures. Ask what draws them in, then talk about who profits from the anger.' },
      { from: 'the-pile-on', text: "Do not add to a pile-on. A report and one kind message can change how someone's day feels." },
      { from: 'seven-hours', text: 'Small, specific changes beat big promises. Start with one app or one room.' },
    ],
  },
  'online/fakes': {
    words: [
      { term: 'Deepfake', meaning: 'A video, picture or voice made or changed by AI to show someone doing or saying something they never did.' },
      { term: '"Nudify" app', meaning: 'An app that makes fake nude images from ordinary photos. Making one of anyone under 18 is a crime.' },
      { term: 'AI companion', meaning: 'A chatbot designed to act like a friend or partner. It can sound caring, but it has no feelings.' },
      { term: 'Source', meaning: 'Where something first came from. Checking it is one of the best ways to spot a fake.' },
    ],
    learned: [
      { from: 'not-her-voice', text: "Voices and videos can be faked. Don't share something that could wreck someone's reputation." },
      { from: 'want-me-to-do-anyone', text: 'Fake nudes cause real harm. Say no, and tell a teacher.' },
      { from: 'always-there-for-you', text: 'If an app makes you feel guilty for seeing real people, close it and talk to someone.' },
      { from: 'its-not-really-him', text: "A deepfake of a real person does real damage. Say it's fake, don't share it, and report it." },
      { from: 'made-by-an-app', text: 'A fake nude of a real person causes real harm. Never pass it on, and tell someone who can get it removed.' },
      { from: 'the-night-before', text: 'Before you pass a clip on, ask where it came from.' },
      { from: 'the-fake', text: 'A fake sexual image of a real person is done to that person. "It isn\'t real" is not consent.' },
      { from: 'always-there-for-me', text: "An AI companion has no feelings. If it makes you feel guilty or asks you to pay, that's the design." },
    ],
  },
  'respect/harassment': {
    words: [
      { term: 'Street harassment', meaning: 'Unwanted comments, whistles, beeping or following in public. It can feel threatening, whatever is meant.' },
      { term: 'Objectifying', meaning: 'Treating a person as a body to be rated or commented on, rather than as a person.' },
      { term: 'Giving space', meaning: 'Crossing the road, slowing down or keeping your distance so someone feels safe.' },
    ],
    learned: [
      { from: 'walking-home-late', text: 'She cannot know your intentions. A small step from you, like crossing the road, costs nothing.' },
      { from: 'hey-gorgeous', text: 'Speak to your friend, not about her. "Mate, leave it" is enough.' },
      { from: 'at-the-bus-stop', text: 'Earphones in and a step back mean no thanks. Give people room.' },
    ],
  },
  'respect/bullying': {
    words: [
      { term: 'Bystander', meaning: 'Someone who sees it happen. What they do next can make it better or worse.' },
      { term: 'Pile-on', meaning: 'When lots of people go for one person online, all at the same time.' },
      { term: 'Hate crime', meaning: 'A crime against someone because of their race, religion, disability, sexuality or gender identity.' },
      { term: 'Exclusion', meaning: 'Leaving someone out on purpose, again and again.' },
    ],
    learned: [
      { from: 'every-day-on-the-bus', text: 'If ignoring it hasn\'t worked, tell someone who can act.' },
      { from: 'it-started-again', text: 'If it starts again, tell them again, with a list and dates.' },
      { from: 'the-empty-seat', text: 'Company helps more than a showdown. Go and sit with them.' },
      { from: 'forty-messages', text: 'Screenshot, block, report, and tell someone. Don\'t delete the proof.' },
      { from: 'only-a-nickname', text: 'It is only a joke if they are laughing too.' },
    ],
  },
  'respect/mates': {
    words: [
      { term: 'The 4 Ds', meaning: 'Ways to step in safely: direct, distract, delegate (get someone else) or delay (check in afterwards).' },
      { term: 'Harassment at work', meaning: 'Unwanted conduct, including sexual jokes, that creates a hostile environment. It can be unlawful.' },
      { term: 'Incel', meaning: 'Short for "involuntary celibate": an online sub-culture that blames women for men\'s loneliness, and often spreads hatred of them.' },
    ],
    learned: [
      { from: 'the-group-chat', text: 'Most men privately dislike rating women. Saying "not cool" usually says what others already think.' },
      { from: 'not-cool-mate', text: "There's always a safe way to step in: say something, change the subject, get help, or check in later." },
      { from: 'jokes-at-work', text: 'Sexual jokes about a colleague can be harassment. Saying so early often stops it.' },
    ],
  },
  'porn/reality': {
    words: [
      { term: 'Performance', meaning: 'Porn is cast, scripted, filmed and edited to be watched. It is not a guide to real sex.' },
      { term: 'Non-fatal strangulation', meaning: 'Pressure on the neck that restricts breathing or blood flow. It is a specific crime and can kill.' },
    ],
    learned: [
      { from: 'its-normal-now', text: 'What is common in porn is not what people want. Choking can kill, and it is a crime.' },
      { from: 'nobody-asks-in-porn', text: 'In porn the agreeing happens off camera. In real life, checking in is part of it.' },
      { from: 'measuring-up', text: "Bodies and stamina on screen are picked and edited. They aren't a standard to meet." },
    ],
  },
  'porn/habits': {
    words: [
      { term: 'Trigger', meaning: 'A time, place, mood or situation that sets off an urge, such as late at night in bed.' },
      { term: 'Urge surfing', meaning: 'Noticing an urge and letting it rise and fall without acting on it.' },
      { term: 'Swap', meaning: 'Something you do instead when an urge comes, such as a shower, a walk or a call.' },
      { term: 'Slip', meaning: 'Going back to the old habit once. It is information about a trigger, not a failure.' },
      { term: 'Escalation', meaning: 'Finding that ordinary material no longer holds your attention, and searching for more extreme things.' },
    ],
    learned: [
      { from: 'phone-in-bed', text: 'Barriers work better than willpower. Charge your phone outside the bedroom.' },
      { from: 'the-slip', text: 'A slip shows you a trigger you can plan for. Adjust, and carry on without shame.' },
      { from: 'time-to-get-help', text: 'If you have tried and cannot cut down, that is exactly what a GP or therapist is for.' },
    ],
  },
  'porn/sites': {
    words: [
      { term: 'Age verification', meaning: 'A check that someone is over 18 before they can see adult content. It has been required in the UK since July 2025.' },
      { term: 'VPN', meaning: 'A service that hides where you are connecting from. It can lead to sites that ignore UK rules.' },
      { term: 'Scareware', meaning: 'A fake warning that your device is infected, designed to scare you into calling a number or paying.' },
      { term: 'Child sexual abuse material', meaning: 'Sexual images or videos of anyone under 18. It is illegal to make, have or share, and should be reported.' },
      { term: 'Internet Watch Foundation', meaning: 'A UK charity that removes sexual images of children from the internet. Reports can be anonymous.' },
    ],
    learned: [
      { from: 'prove-your-age', text: 'Never type card details into a pop-up on a site you do not know. If you did, call your bank straight away.' },
      { from: 'your-device-is-infected', text: 'Real security warnings never come with a phone number to call. Close it, and restart if you need to.' },
      { from: 'something-felt-wrong', text: 'If anyone may be under 18 or not consenting, stop, and report the link to the Internet Watch Foundation.' },
      { from: 'looks-too-young', text: 'If anyone looks under 18, stop, do not copy it, and report the link to the Internet Watch Foundation.' },
    ],
  },
  'porn/couples': {
    words: [
      { term: 'Shared decision', meaning: 'Something a couple chooses together, with either of them free to say no.' },
      { term: 'Ultimatum', meaning: 'A demand with a threat attached: do this, or else. It tends to produce secrecy, not change.' },
      { term: 'Relationship counselling', meaning: 'Talking with a trained counsellor, together or alone, about problems in a relationship. Relate is one service.' },
      { term: 'Clothes-on conversation', meaning: 'Talking about sex at a calm time, away from the moment, when no is easy to say.' },
    ],
    learned: [
      { from: 'something-you-saw', text: 'Seeing something in porn is not the same as your partner agreeing to it. Talk before, not during.' },
      { from: 'their-viewing', text: 'Couples have different comfort levels. Talk about it calmly, without snooping and without ultimatums.' },
      { from: 'second-best', text: 'When porn takes the place of closeness, it is a relationship issue, not a sign you are not enough.' },
    ],
  },
  'scams/tricks': {
    words: [
      { term: 'Social engineering', meaning: 'Tricking a person, not a computer: using hurry, fear, kindness or trust to get them to act.' },
      { term: 'Impersonation', meaning: 'Pretending to be someone you trust, such as your bank, a delivery firm or a relative.' },
      { term: 'Data breach', meaning: 'When personal details are stolen or leaked from a company. It is one way a stranger can know your name and address.' },
      { term: 'Red flag', meaning: 'A sign that something is wrong. One is a reason to slow down. Two are a reason to stop.' },
    ],
    learned: [
      { from: 'ten-minutes-left', text: "Hurry is a tool. If an offer can't survive a few minutes of checking, leave it." },
      { from: 'keep-this-between-us', text: 'Being told to keep money a secret is the reason to tell someone.' },
      { from: 'they-know-my-address', text: 'Knowing your details proves nothing. Hang up and call the number you looked up.' },
    ],
  },
  'scams/messages': {
    words: [
      { term: 'Phishing', meaning: 'Emails, texts or calls that pretend to be from someone you trust, to get your details or money.' },
      { term: 'Spoofing', meaning: 'Faking the name or number that shows up, so a call or text looks as if it comes from your bank.' },
      { term: '159', meaning: 'A short number that connects you straight to most UK banks.' },
      { term: '7726', meaning: 'The free number to forward scam texts to. It spells SPAM on a keypad.' },
      { term: 'Two-step verification', meaning: 'A second check, such as a code on your phone, so a stolen password alone cannot open your account.' },
    ],
    learned: [
      { from: 'account-will-be-deleted', text: 'Never log in through a link in a message. Check inside the real app.' },
      { from: 'free-coins', text: 'Free coins or prizes in return for your login are a scam.' },
      { from: 'hi-mum', text: 'A new number asking for money? Ring the old number first.' },
      { from: 'the-safe-account', text: 'There is no such thing as a safe account. Hang up and call 159.' },
      { from: 'a-tax-refund', text: 'Go to GOV.UK yourself, never through a link in a text.' },
    ],
  },
  'scams/shopping': {
    words: [
      { term: 'Bank transfer', meaning: 'Sending money straight from your account to another. It is quick, and hard to undo.' },
      { term: 'Holding deposit', meaning: 'Money paid to reserve something, such as a room. Never pay one before a viewing.' },
      { term: 'Overpayment scam', meaning: 'A buyer pretends to have paid too much, and asks you to send back the difference.' },
      { term: 'Official resale', meaning: 'A site named by the venue or artist where fans can sell tickets on safely.' },
    ],
    learned: [
      { from: 'seventy-percent-off', text: 'Check a shop from outside the shop, and pay by card.' },
      { from: 'deposit-to-hold-it', text: 'No viewing, no money.' },
      { from: 'paid-too-much', text: 'Trust the money in your account, never a picture of it.' },
    ],
  },
  'scams/impostors': {
    words: [
      { term: 'Romance scam', meaning: 'Someone builds a relationship online in order to ask for money.' },
      { term: 'Deepfake', meaning: 'A video, picture or voice made by AI to look or sound like a real person.' },
      { term: 'Remote access', meaning: 'Software that lets someone else see or control your screen.' },
      { term: 'Family password', meaning: 'A secret word agreed in advance, to check that a caller is who they say.' },
    ],
    learned: [
      { from: 'never-on-video', text: "However close it feels, send no money to anyone you haven't met." },
      { from: 'her-voice', text: 'A voice can be copied. Hang up and call the number you know.' },
      { from: 'just-share-your-screen', text: 'Never share your screen with someone whose number came from a pop-up.' },
    ],
  },
  'scams/help': {
    words: [
      { term: 'Report Fraud', meaning: 'The national service for reporting fraud and cyber crime in England, Wales and Northern Ireland. It replaced Action Fraud.' },
      { term: 'Recovery scam', meaning: 'A second scam that offers to get your money back, for a fee.' },
      { term: 'Reimbursement', meaning: 'Getting money back from your bank after being tricked into sending it.' },
      { term: 'Freeze', meaning: 'A button in many banking apps that stops a card at once. You can undo it later.' },
    ],
    learned: [
      { from: 'i-gave-my-card', text: 'Freeze the card and call your bank first. Everything else can wait.' },
      { from: 'we-can-get-it-back', text: 'After one scam, expect another. Never pay a fee to get money back.' },
      { from: 'please-dont-tell', text: 'Kindness first, then the bank. Shame keeps people from getting help.' },
    ],
  },
  'earning/riches': {
    words: [
      { term: 'Ponzi scheme', meaning: 'A scheme that pays earlier investors with money from later ones. It collapses when new money stops.' },
      { term: 'Pyramid scheme', meaning: 'A scheme where you pay to join and earn mainly by bringing in other people.' },
      { term: 'Guaranteed return', meaning: "A promise that an investment can't lose. No honest investment can make it." },
      { term: 'FCA Firm Checker', meaning: 'A free tool from the Financial Conduct Authority that shows whether a financial firm is allowed to do what it is offering.' },
    ],
    learned: [
      { from: 'the-screenshot', text: 'Ask how the person selling the secret gets paid. Often, it is by you.' },
      { from: 'it-paid-out-once', text: 'A small win can be bait. Check the firm, not the balance on its screen.' },
      { from: 'bring-two-friends', text: 'If the money comes from recruiting and not from a product, it has to run out.' },
    ],
  },
  'earning/gurus': {
    words: [
      { term: 'Testimonial', meaning: 'A happy customer, chosen by the person who is selling.' },
      { term: 'Upsell', meaning: 'A dearer thing, offered as soon as you have said yes to a cheaper one.' },
      { term: 'Chargeback', meaning: 'When your bank takes a card payment back from the seller for you, because something went wrong.' },
    ],
    learned: [
      { from: 'the-free-masterclass', text: 'The free part is the advert for the part that costs.' },
      { from: 'ten-happy-students', text: 'Ask how many people paid, and how a typical one did.' },
      { from: 'what-he-sells', text: "If you can't find the business, the lessons are the business." },
      { from: 'two-calls-then-nothing', text: "You can ask for your money back, even when you feel silly." },
    ],
  },
  'earning/trading': {
    words: [
      { term: 'Day trading', meaning: 'Buying and selling within the same day, to make money from small changes in price.' },
      { term: 'Signals', meaning: 'Messages that tell you what to buy and sell. Somebody is paid for them, whether they work or not.' },
      { term: 'Leverage', meaning: 'Trading with borrowed money, so that wins and losses are both much bigger.' },
      { term: 'Fund', meaning: 'Money from many people, spread over lots of companies.' },
    ],
    learned: [
      { from: 'like-tossing-a-coin', text: 'Fewer than 1 in 100 day traders could be relied on to make money.' },
      { from: 'up-by-friday', text: 'A good week looks the same, whether it was skill or luck.' },
      { from: 'tips-at-nine', text: 'People who sell tips are paid even when the tips are wrong.' },
      { from: 'the-same-thing', text: 'Investing takes years. Day trading takes a guess about today.' },
    ],
  },
  'earning/jobs': {
    words: [
      { term: 'Advance-fee scam', meaning: 'You pay a small amount first to get something bigger, which never comes.' },
      { term: 'Task scam', meaning: 'Easy paid tasks, small payouts, then a fee to unlock money you can never withdraw.' },
      { term: 'DBS check', meaning: "A check of someone's criminal record, needed for some jobs. Be wary of anyone who wants the fee sent to them." },
      { term: 'Identity theft', meaning: 'Using your documents or details to open accounts or borrow money in your name.' },
    ],
    learned: [
      { from: 'pay-for-the-check', text: 'A job pays you. If it asks for money first, ring the employer.' },
      { from: 'like-and-earn', text: 'Easy money for easy tasks ends with you paying them.' },
      { from: 'hired-in-an-hour', text: "Don't send your ID until you know who is asking for it." },
    ],
  },
  'earning/exploitation': {
    words: [
      { term: 'Money mule', meaning: 'Someone whose bank account is used to move stolen money. It is a crime.' },
      { term: 'County lines', meaning: 'When criminals use young people to carry drugs or money from one area to another.' },
      { term: 'Criminal exploitation', meaning: 'Using gifts, threats or debts to pull someone into crime. The young person is the victim.' },
      { term: 'Debt bondage', meaning: 'Being told you owe money, often for "gifts", and must work it off.' },
    ],
    learned: [
      { from: 'easy-money', text: 'Anyone offering money to use your bank account wants a money mule. Say no, and tell an adult.' },
      { from: 'just-drop-this-off', text: 'Gifts followed by a favour can be a trap. Say no to carrying a package.' },
      { from: 'you-owe-us', text: 'A sudden debt is a trap, not your fault. Tell an adult, or call 999 if you are in danger.' },
    ],
  },
  'facts/sources': {
    words: [
      { term: 'Source', meaning: 'Where a piece of information first came from.' },
      { term: 'Fact-checker', meaning: 'Someone whose job is to find out if a claim is true, and to show how they know.' },
      { term: 'Sponsored', meaning: 'Somebody paid for it to be shown to you.' },
    ],
    learned: [
      { from: 'looks-official', text: 'Leave the page, and find out who is behind it.' },
      { from: 'top-of-the-search', text: 'The top of a search can be bought.' },
      { from: 'only-a-screenshot', text: "A screenshot isn't a source. Find the real page." },
    ],
  },
  'facts/sharing': {
    words: [
      { term: 'Misinformation', meaning: 'Something false, passed on by people who think it is true.' },
      { term: 'Disinformation', meaning: 'Something false, spread on purpose.' },
    ],
    learned: [
      { from: 'the-first-hour', text: 'First reports are often wrong. Wait for the police or fire service.' },
      { from: 'exactly-what-you-thought', text: 'The post you most want to share is the one to check.' },
      { from: 'fourteen-likes', text: 'If you shared something false, say so where you shared it.' },
    ],
  },
  'facts/numbers': {
    words: [
      { term: 'Risk', meaning: 'How likely something is to happen, such as 2 in 10,000.' },
      { term: 'Sample', meaning: 'The people who were asked or tested. Too few, or the wrong ones, and the answer means little.' },
      { term: 'Average', meaning: 'A middle number. It can be pulled up or down by a few very big or very small ones.' },
    ],
    learned: [
      { from: 'twice-the-risk', text: 'When a risk doubles, ask: from what, to what?' },
      { from: 'twice-as-tall', text: 'Read the numbers, not the height of the bars.' },
      { from: 'breakfast-and-grades', text: "Two things that go together don't always cause each other." },
    ],
  },
  'facts/theories': {
    words: [
      { term: 'Conspiracy theory', meaning: 'The belief that a secret group is behind something, held whatever the evidence says.' },
      { term: 'Evidence', meaning: 'What shows that something is true, and that others can check.' },
      { term: 'Whistleblower', meaning: 'Someone on the inside who tells the truth about wrongdoing.' },
    ],
    learned: [
      { from: 'nobody-could-prove-it', text: "Be careful with an idea that nothing could ever prove wrong." },
      { from: 'chips-in-the-vaccine', text: 'Ask before you argue, and not in front of everyone.' },
      { from: 'everyone-is-saying-it', text: "Your feed isn't a count of what people think." },
    ],
  },
  'machines/prompts': {
    words: [
      { term: 'Prompt', meaning: 'What you type or say to an AI, to tell it what you want.' },
      { term: 'Context', meaning: 'What it needs to know first: who it is for, and what has to be in it.' },
      { term: 'First draft', meaning: 'A start, for you to change. It is not the finished thing.' },
    ],
    learned: [
      { from: 'make-it-better', text: "Say who it's for and what it has to do." },
      { from: 'a-party-for-thirty', text: 'When it keeps guessing, ask it to ask you.' },
      { from: 'not-how-i-talk', text: 'One example tells it more than ten instructions.' },
    ],
  },
  'machines/everyday': {
    words: [
      { term: 'Summary', meaning: 'The main points of something long, in a few lines. It can leave out the one you needed.' },
      { term: 'Transcript', meaning: 'Everything that was said, written down.' },
    ],
    learned: [
      { from: 'rice-eggs-and-half-a-cabbage', text: 'Take its ideas, and do the checking yourself.' },
      { from: 'it-wants-to-listen-in', text: 'Ask everyone before you record them.' },
      { from: 'forty-minutes-of-typing', text: 'Give it the jobs that come back every week.' },
    ],
  },
  'machines/answers': {
    words: [
      { term: 'Chatbot', meaning: 'A program that writes back to you. The newer ones write what is likely to come next.' },
      { term: 'Hallucination', meaning: 'When an AI makes something up, and says it as if it were true.' },
      { term: 'AI summary', meaning: 'A short answer written by AI at the top of a search.' },
    ],
    learned: [
      { from: 'the-box-at-the-top', text: 'A summary tells you where to look. The page has the answer.' },
      { from: 'are-you-sure', text: 'It changes its answer to suit you, so check somewhere else.' },
      { from: 'why-make-it-up', text: "It's built to answer, even when it's guessing." },
    ],
  },
  'machines/pictures': {
    words: [
      { term: 'Deepfake', meaning: 'A video, picture or voice of a real person, made by AI.' },
      { term: 'Image search', meaning: 'A search that starts from a picture, and shows where else it has been.' },
    ],
    learned: [
      { from: 'nothing-wrong-with-it', text: "You can't always see a fake. Ask where it came from." },
      { from: 'empty-shelves', text: 'A real photo with the wrong date on it is still false.' },
      { from: 'a-gold-medal', text: "Ask before you use someone's face." },
    ],
  },
  'machines/advice': {
    words: [
      { term: '111', meaning: 'Free health advice from the NHS in the UK, by phone or online, when it is not an emergency.' },
      { term: 'Confidential', meaning: "They won't tell anyone else, unless somebody is in danger." },
    ],
    learned: [
      { from: 'a-week-of-it', text: 'Use a chatbot to get ready for a doctor, not to replace one.' },
      { from: 'it-always-listens', text: "It can be the first one you tell. It shouldn't be the only one." },
      { from: 'her-secret', text: 'Leave out names, and anything that gives a friend away.' },
    ],
  },
  'machines/limits': {
    words: [
      { term: 'Bias', meaning: 'Being unfair to some people, often without meaning to. AI can learn it from us.' },
      { term: 'Human in the loop', meaning: 'A person checks, and a person decides.' },
    ],
    learned: [
      { from: 'sorry-in-perfect-english', text: "Some words only count if they're yours." },
      { from: 'just-paste-it-in', text: "Don't paste in what belongs to other people." },
      { from: 'every-one-right', text: 'Find out what you can do with it switched off.' },
    ],
  },
  'learning/choosing': {
    words: [
      { term: 'Transferable skill', meaning: 'Something you can use in many different jobs, such as writing clearly.' },
      { term: 'Self-taught', meaning: 'You learned it on your own, without a teacher or a class.' },
    ],
    learned: [
      { from: 'five-things-at-once', text: 'One thing for a month beats five for a week.' },
      { from: 'or-be-left-behind', text: 'Read ten job adverts. They tell you what is wanted.' },
      { from: 'four-hundred-pounds-or-nothing', text: 'Finish a free one before you pay for anything.' },
    ],
  },
  'learning/practice': {
    words: [
      { term: 'Deliberate practice', meaning: "Working on the exact part that you can't do yet." },
      { term: 'Feedback', meaning: 'What someone else sees that you can change.' },
    ],
    learned: [
      { from: 'twelve-videos-in', text: "Watching isn't practising. Try it without the video." },
      { from: 'an-hour-on-one-error', text: 'Say the problem out loud, and you may hear the answer.' },
      { from: 'its-great', text: 'Ask for the one thing they would change.' },
    ],
  },
  'learning/proof': {
    words: [
      { term: 'Portfolio', meaning: 'A few pieces of your best work, with a line about each.' },
      { term: 'Case study', meaning: 'A short story of one job: the problem, what you did, and what changed.' },
    ],
    learned: [
      { from: 'two-years-experience', text: 'Three good pieces can answer "do you have experience?"' },
      { from: 'six-badges', text: 'Use it once, for somebody real.' },
      { from: 'nobody-needs-a-degree', text: 'Some jobs need a qualification by law. Look it up.' },
    ],
  },
  'building/planning': {
    words: [
      { term: 'MVP', meaning: 'The smallest version that does the job. It is short for minimum viable product.' },
      { term: 'Version', meaning: 'A saved copy from a time when it worked, so that you can go back.' },
    ],
    learned: [
      { from: 'an-app-like-that-one', text: 'Start with one small thing that works.' },
      { from: 'make-it-nice', text: 'Say who will use it, and what they want to do first.' },
      { from: 'the-blue-button', text: 'Save it when it works, then change one thing.' },
    ],
  },
  'building/testing': {
    words: [
      { term: 'Bug', meaning: 'Something that goes wrong when a program runs.' },
      { term: 'Edge case', meaning: 'Something unusual that a few people will do, such as typing a minus number.' },
      { term: 'User test', meaning: 'Watching somebody use what you made, and saying nothing.' },
    ],
    learned: [
      { from: 'works-on-your-laptop', text: "Watch somebody else use it, and don't help." },
      { from: 'all-fixed-now', text: 'See it work yourself. Saying so is not a test.' },
      { from: 'somewhere-for-passwords', text: "Don't look after passwords. Use a login that exists." },
    ],
  },
  'building/sharing': {
    words: [
      { term: 'API key', meaning: 'A secret code that lets your project use a paid service, in your name.' },
      { term: 'Personal data', meaning: 'Anything that points to a person: a name, an email, a photo.' },
      { term: 'Spending limit', meaning: 'The most that a service is allowed to charge you.' },
    ],
    learned: [
      { from: 'the-key-in-the-code', text: 'If a secret has been seen, change it.' },
      { from: 'name-phone-birthday', text: "What you don't ask for, you can't lose." },
      { from: 'a-good-day-and-a-bill', text: 'Set the limit before you share the link.' },
    ],
  },
  'driving/learning': {
    words: [
      { term: 'Provisional licence', meaning: 'The licence that lets you learn. You can apply from 15 years and 9 months.' },
      { term: 'Hazard perception', meaning: 'The part of the theory test with films. You press when a danger starts to develop.' },
      { term: 'L plates', meaning: 'Red letters on the front and back that show a learner is driving.' },
    ],
    learned: [
      { from: 'an-expensive-licence', text: 'Go to GOV.UK yourself. Other sites charge more.' },
      { from: 'your-cousin-offers', text: 'Whoever sits with you must be 21 or over, with a licence for three years.' },
      { from: 'a-guaranteed-pass', text: 'Nobody can sell you a pass.' },
    ],
  },
  'driving/speed': {
    words: [
      { term: 'Stopping distance', meaning: 'How far you go from seeing a danger to standing still.' },
      { term: 'Thinking distance', meaning: 'How far you go before your foot reaches the brake.' },
      { term: 'Tailgating', meaning: 'Driving too close to the car in front to be able to stop.' },
    ],
    learned: [
      { from: 'only-ten-over', text: 'At 40, it takes three cars longer to stop than at 30.' },
      { from: 'two-seconds', text: 'Two seconds when it is dry. Four when it is wet.' },
      { from: 'it-comes-down-fast', text: 'Only go as fast as you could stop in what you can see.' },
    ],
  },
  'driving/others': {
    words: [
      { term: 'Right of way', meaning: 'Whose turn it is. It tells you who should go, and not who will.' },
      { term: 'Far-hand reach', meaning: 'Opening a car door with the hand furthest from it, so that you turn and look.' },
    ],
    learned: [
      { from: 'it-should-stop', text: "Know it's your turn, and still check they've seen you." },
      { from: 'the-car-door', text: 'Far hand, turn, look, open.' },
      { from: 'round-the-bend', text: 'Pass a horse at 10 mph or less, with two metres to spare.' },
    ],
  },
  'driving/focus': {
    words: [
      { term: 'Hands-free', meaning: 'Using a phone without holding it. It is legal, and it still takes your mind off the road.' },
      { term: 'Designated driver', meaning: 'The one who agrees not to drink, and takes everybody home.' },
    ],
    learned: [
      { from: 'her-phone-lights-up', text: 'Take the phone job away from the driver.' },
      { from: 'he-seems-all-right', text: 'You can always say no to a lift.' },
      { from: 'five-in-the-car', text: 'Fill your car slowly.' },
      { from: 'six-hours-later', text: 'You can still be over the limit the next morning.' },
    ],
  },
  'driving/breakdowns': {
    words: [
      { term: 'Hazard lights', meaning: 'All four orange lights flashing together, to warn people that you have stopped.' },
      { term: 'Hard shoulder', meaning: 'The strip at the left edge of a motorway, for emergencies only.' },
    ],
    learned: [
      { from: 'the-hard-shoulder', text: 'Out on the left, behind the barrier, then ring.' },
      { from: 'first-one-there', text: 'Ring 999, warn others, stay. Leave their helmet on.' },
      { from: 'nobody-saw', text: 'Stop, leave your details, or tell the police within a day.' },
    ],
  },
  'driving/solo': {
    words: [
      { term: 'Penalty points', meaning: 'Marks on your licence for breaking the rules. New drivers lose it at six.' },
      { term: 'Fronting', meaning: "Saying that someone else is the main driver to get cheaper insurance. It's fraud." },
      { term: 'Black box', meaning: 'A device that tells the insurer how you drive. It can make insurance cheaper.' },
    ],
    learned: [
      { from: 'your-first-two-years', text: 'In the first two years, one phone in your hand can end it.' },
      { from: 'two-in-the-morning', text: 'Leave the late-night drives until you have had more practice.' },
      { from: 'in-mums-name', text: 'Tell the insurer the truth, or they may not pay.' },
    ],
  },
  'influence/ads': {
    words: [
      { term: 'Gifted', meaning: 'They were given it free. In the UK, that makes the post an advert.' },
      { term: 'Affiliate link', meaning: 'A link that pays the person who shared it when you buy.' },
    ],
    learned: [
      { from: 'thank-you-to', text: 'Ask what they got for saying it.' },
      { from: 'my-code', text: 'Their code often pays them too.' },
      { from: 'which-one-are-you', text: "If every answer ends in a basket, it's an advert." },
    ],
  },
  'influence/feeds': {
    words: [
      { term: 'Algorithm', meaning: 'A set of rules a computer follows. In an app, it picks what you see next.' },
      { term: 'Feed', meaning: 'The list of posts an app chooses for you.' },
    ],
    learned: [
      { from: 'you-watched-it', text: 'A feed learns from what you watch, not from what you meant to watch.' },
      { from: 'a-clean-start', text: 'You can reset a feed without losing your account.' },
      { from: 'why-is-it-free', text: "If you aren't paying with money, you're paying with your time." },
    ],
  },
  'influence/nudges': {
    words: [
      { term: 'Dark pattern', meaning: 'A design that gets you to do something you did not mean to.' },
      { term: 'Free trial', meaning: 'A time to try something for nothing. It often turns into a payment by itself.' },
    ],
    learned: [
      { from: 'nine-minutes-left', text: 'A clock on a sale is there to stop you thinking.' },
      { from: 'already-ticked', text: 'Read the basket, not only the total.' },
      { from: 'no-thanks-i-like-paying', text: 'If a button tries to make you feel bad for saying no, say no.' },
    ],
  },
  'influence/reviews': {
    words: [
      { term: 'Fake review', meaning: 'A review by someone who never used the thing. Against the law in the UK.' },
      { term: 'Paid review', meaning: 'A review someone got money or a gift for. It has to say so.' },
    ],
    learned: [
      { from: 'two-hundred-stars', text: "Don't count the stars. Read the middle ones." },
      { from: 'ten-pounds-back', text: 'A review that was paid for misleads the next person.' },
      { from: 'what-to-write', text: "Write the review you'd want to read." },
    ],
  },
  'mind/stress': {
    words: [
      { term: 'Stress', meaning: 'How your body and mind react when something feels like too much.' },
      { term: 'Coping', meaning: 'What you do to get through a hard time. Some ways help later as well as now.' },
    ],
    learned: [
      { from: 'everything-at-once', text: "You can't do everything at once. You can do one thing." },
      { from: 'third-headache', text: 'Headaches, bad sleep and a short temper can all be signs of stress.' },
      { from: 'one-more-favour', text: "Saying no to one thing protects what you've already said yes to." },
    ],
  },
  'mind/worry': {
    words: [
      { term: 'Anxiety', meaning: 'Feeling worried, tense or afraid. Everyone gets it. When it is there most of the time, a GP can help.' },
      { term: 'Panic attack', meaning: 'A sudden rush of fear, with strong feelings in your body. It is frightening, and it passes.' },
    ],
    learned: [
      { from: 'two-worries', text: 'Can I do something about it? If yes, plan it. If no, let it go.' },
      { from: 'three-in-the-morning', text: 'Write a night-time worry down, and give it a time tomorrow.' },
      { from: 'friday-presentation', text: 'Small steps towards a fear make it smaller.' },
    ],
  },
  'mind/mood': {
    words: [
      { term: 'Low mood', meaning: 'Feeling sad, flat or tired of things. It often lifts within a few days or weeks.' },
      { term: 'Depression', meaning: 'A low mood that lasts, and gets in the way of everyday life. It can be treated.' },
      { term: 'GP', meaning: 'A family doctor in the UK, and the usual first person to see about how you feel.' },
    ],
    learned: [
      { from: 'flat-for-days', text: "You don't have to feel like it first. Start small." },
      { from: 'more-than-two-weeks', text: "More than two weeks, or struggling to cope: it's time to ask for help." },
      { from: 'that-sounds-like-me', text: "A video can start the question. It can't give you the answer." },
    ],
  },
  'mind/thoughts': {
    words: [
      { term: 'Reframing', meaning: 'Looking at the same thing again, and finding a fairer way to see it.' },
      { term: 'Evidence', meaning: 'What you actually know, set apart from what you are guessing.' },
    ],
    learned: [
      { from: 'i-mess-everything-up', text: 'Look for the thought that is truer, not just nicer.' },
      { from: 'read-at-noon', text: 'A thought is a guess. Look for other explanations first.' },
      { from: 'dropped-the-tray', text: "Talk to yourself the way you'd talk to a friend." },
    ],
  },
  'body/sleep': {
    words: [
      { term: 'Body clock', meaning: 'The pattern inside you that says when to be awake and when to sleep.' },
      { term: 'Caffeine', meaning: 'What keeps you awake in coffee, tea, cola and energy drinks. It lasts for hours.' },
    ],
    learned: [
      { from: 'still-awake', text: 'Awake for about 20 minutes? Get up, do something calm, then go back.' },
      { from: 'up-at-noon', text: 'Getting up at the same time every day helps you fall asleep.' },
      { from: 'coffee-at-five', text: 'What you drink at five can still be awake at eleven.' },
    ],
  },
  'body/drugs': {
    words: [
      { term: 'Nicotine', meaning: 'The drug in cigarettes and most vapes that makes them hard to stop.' },
      { term: 'Spice', meaning: 'A strong drug made in a lab. It has been found in vapes that were sold illegally.' },
      { term: 'Supplying', meaning: 'Selling, giving or sharing drugs. In UK law it is more serious than having them.' },
      { term: 'Alcohol poisoning', meaning: 'When someone drinks faster than their body can cope with. It is an emergency.' },
    ],
    learned: [
      { from: 'everybody-does-it', text: 'It isn\'t everybody. A short no is enough.' },
      { from: 'no-name-on-it', text: 'If you don\'t know who made it, you don\'t know what\'s in it.' },
      { from: 'let-him-sleep-it-off', text: 'If you can\'t wake them, call 999, and stay with them.' },
      { from: 'before-the-bell', text: 'Nicotine makes it hard to stop. Ask for help.' },
      { from: 'get-me-some-too', text: 'Passing it on to a friend counts as supplying it.' },
    ],
  },
  'body/moving': {
    words: [
      { term: 'Being active', meaning: 'Anything that gets you moving, from a walk to a match.' },
      { term: 'Rest day', meaning: 'A day off that lets your body mend and get stronger.' },
    ],
    learned: [
      { from: 'never-liked-pe', text: "Being active isn't the same as being sporty." },
      { from: 'too-tired-to-move', text: 'Make it small enough to do on your worst day.' },
      { from: 'not-one-day-off', text: 'Rest is part of it. If a day off makes you feel guilty, tell someone.' },
    ],
  },
  'talking/asking': {
    words: [
      { term: 'Confidential', meaning: 'Kept private. The exception is when someone could be seriously hurt.' },
      { term: 'Counsellor', meaning: 'Someone trained to listen, and to help you work things out.' },
      { term: 'Talking therapy', meaning: 'Regular time with someone trained, to work on how you think and feel.' },
    ],
    learned: [
      { from: 'first-sentence', text: '"I haven\'t felt like myself lately" is enough to start.' },
      { from: 'just-a-phase', text: "If the first person doesn't listen, tell someone else." },
      { from: 'who-will-they-tell', text: 'You can ask what stays private before you say anything private.' },
    ],
  },
  'talking/friends': {
    words: [
      { term: 'Safeguarding', meaning: 'Keeping people safe from harm. In a school, someone is in charge of it.' },
      { term: 'Helpline', meaning: 'A number to call or text, with someone trained on the other end.' },
    ],
    learned: [
      { from: 'im-fine', text: 'Say what you noticed, then stay around.' },
      { from: 'promise-me', text: "A friend's safety comes before a secret." },
      { from: 'every-night-at-two', text: 'You can care about someone without carrying all of it.' },
    ],
  },
  'talking/loss': {
    words: [
      { term: 'Grief', meaning: 'Everything you feel when you lose someone or something that mattered.' },
      { term: 'Bereavement', meaning: 'When someone close to you has died.' },
    ],
    learned: [
      { from: 'nothing-to-say', text: "You can't fix it. You can turn up." },
      { from: 'laughing-again', text: 'You can miss someone and have a good day.' },
      { from: 'five-months-on', text: 'Grief has no timetable.' },
    ],
  },
  'aid/collapse': {
    words: [
      { term: 'CPR', meaning: 'Pushing on the chest to keep blood moving when a heart has stopped.' },
      { term: 'Defibrillator', meaning: 'A machine that can restart a heart. Anyone can use one.' },
      { term: 'Recovery position', meaning: 'On their side with the head tilted back, for someone who is breathing but will not wake.' },
    ],
    learned: [
      { from: 'on-the-platform', text: "Won't wake, and not breathing normally: call 999, and push." },
      { from: 'box-on-the-wall', text: 'Anyone can use a defibrillator. Switch it on and listen.' },
      { from: 'out-cold', text: "Won't wake, but breathing normally: on their side, call 999, and stay." },
    ],
  },
  'aid/choking': {
    words: [
      { term: 'Back blows', meaning: 'Sharp hits between the shoulder blades, with the heel of your hand.' },
      { term: 'Abdominal thrusts', meaning: 'Sharp pulls in and up, above the belly button. Never on a baby.' },
    ],
    learned: [
      { from: 'still-coughing', text: "While they can cough, let them. When they can't, step in." },
      { from: 'gone-quiet', text: 'Up to five sharp blows between the shoulder blades.' },
      { from: 'five-blows-and-nothing', text: 'Five blows, five thrusts, call 999, and repeat.' },
    ],
  },
  'aid/bleeding': {
    words: [
      { term: 'Pressure', meaning: 'Pushing hard on a wound, without letting go, so that it can seal.' },
      { term: 'Shock', meaning: 'When not enough blood is getting around the body. It is an emergency.' },
    ],
    learned: [
      { from: 'slip-of-the-knife', text: 'Heavy bleeding: press, hold and get help.' },
      { from: 'glass-in-it', text: 'Something stuck in a wound stays in. Press beside it.' },
      { from: 'pale-and-cold', text: 'Pale, cold and clammy after bleeding: lie them down and call 999.' },
    ],
  },
  'aid/burns': {
    words: [
      { term: 'Scald', meaning: 'A burn from something hot and wet, such as steam or tea.' },
      { term: 'Blister', meaning: 'A bubble of skin that protects the burn underneath. Leave it alone.' },
    ],
    learned: [
      { from: 'pan-of-pasta', text: 'Twenty minutes under cool running water.' },
      { from: 'ring-on', text: 'Rings and watches off early. Anything stuck stays.' },
      { from: 'covering-it', text: 'Lay cling film over it, and get a big one seen.' },
    ],
  },
  'earning/betting': {
    words: [
      { term: 'Odds', meaning: 'How likely something is, turned into what you would be paid. They are set so that the company wins over time.' },
      { term: 'Loot box', meaning: 'A mystery box in a game. You pay before you know what is in it.' },
      { term: 'Chasing losses', meaning: 'Betting more, to win back what you lost.' },
    ],
    learned: [
      { from: 'one-more-box', text: "Every box is a fresh roll. The past ones don't count." },
      { from: 'pays-for-itself', text: 'People show you the win. Ask about the total.' },
      { from: 'win-it-back', text: "Money you've lost is spent. Betting more doesn't get it back." },
    ],
  },
  'routes/choosing': {
    words: [
      { term: 'Entry requirements', meaning: 'The grades or experience you need to get in.' },
      { term: 'Work experience', meaning: 'Time spent in a workplace to see what it is like.' },
    ],
    learned: [
      { from: 'what-everyone-expects', text: 'Bring your family a plan, not only a no.' },
      { from: 'no-idea-at-all', text: "You don't need the answer yet. You need the next thing to try." },
      { from: 'pays-the-most', text: 'Look at the day, not only the pay.' },
    ],
  },
  'routes/university': {
    words: [
      { term: 'Clearing', meaning: 'How UK universities fill the places they have left, from July.' },
      { term: 'Repayment threshold', meaning: 'What you have to earn before you start paying a student loan back.' },
    ],
    learned: [
      { from: 'at-the-open-day', text: 'Ask the people who are doing it now.' },
      { from: 'all-that-debt', text: 'Look at the monthly payment, not only the total.' },
      { from: 'missed-the-grades', text: 'One grade changes the route, not the destination.' },
    ],
  },
  'routes/apprenticeships': {
    words: [
      { term: 'Training provider', meaning: 'The college or company that teaches the training part.' },
      { term: 'Degree apprenticeship', meaning: 'A job where you earn a full degree while you work.' },
    ],
    learned: [
      { from: 'not-for-people-like-me', text: "It's a job with training, at every level up to a degree." },
      { from: 'no-training-yet', text: 'At least a fifth of your hours should be for training.' },
      { from: 'two-offers', text: 'Ask what past apprentices are doing now.' },
    ],
  },
  'routes/changing': {
    words: [
      { term: 'Sunk cost', meaning: 'What you have already spent and can not get back. It should not decide what you do next.' },
      { term: 'Transfer', meaning: 'Moving to another subject, or another place, without starting from nothing.' },
    ],
    learned: [
      { from: 'six-weeks-in', text: 'Changing your mind early is cheap. Ask before the door closes.' },
      { from: 'two-years-in', text: "What you've spent is spent. Choose from here." },
      { from: 'left-after-a-year', text: "A change of direction isn't a gap. Say it in one line." },
    ],
  },
  'starting/ideas': {
    words: [
      { term: 'Customer', meaning: 'Someone who pays you. Not someone who might.' },
      { term: 'Market', meaning: 'The people who might buy, and the others selling to them.' },
    ],
    learned: [
      { from: 'waiting-for-the-big-one', text: 'Look for a problem, not for a brainwave.' },
      { from: 'twenty-pounds-and-saturdays', text: 'Ask before you make. People will tell you what to sell.' },
      { from: 'for-everyone', text: "If it's for everyone, it's hard to make it for anyone." },
    ],
  },
  'starting/testing': {
    words: [
      { term: 'Prototype', meaning: 'A quick, rough version, made to learn from.' },
      { term: 'Pre-order', meaning: 'When someone pays before you have made it.' },
    ],
    learned: [
      { from: 'your-family-loves-it', text: '"I\'d buy that" is a kindness. Buying it is proof.' },
      { from: 'two-all-day', text: 'Change one thing, then look again.' },
      { from: 'before-the-van', text: 'Buy the small answer before the big van.' },
    ],
  },
  'starting/pricing': {
    words: [
      { term: 'Profit', meaning: 'What is left when every cost has been paid.' },
      { term: 'Break-even', meaning: 'The point where what comes in covers what goes out.' },
      { term: 'Margin', meaning: 'How much of the price is profit.' },
    ],
    learned: [
      { from: 'cheaper-than-the-shop', text: 'Know what one costs you before you decide what it costs them.' },
      { from: 'mates-rates', text: "Lower what you do, not what you're worth." },
      { from: 'slow-week', text: 'A lower price comes straight out of your profit.' },
    ],
  },
  'starting/funding': {
    words: [
      { term: 'Grant', meaning: 'Money you are given for something agreed, and do not pay back.' },
      { term: 'Investor', meaning: 'Someone who pays for a share of your business.' },
      { term: 'Credit check', meaning: 'A look at how you have borrowed and paid back before.' },
    ],
    learned: [
      { from: 'how-much-do-you-need', text: 'Start with the version you can afford.' },
      { from: 'money-from-your-uncle', text: 'Write it down, most of all with people you love.' },
      { from: 'grant-for-a-fee', text: 'Nobody real charges you to give you money.' },
    ],
  },
  'running/selling': {
    words: [
      { term: 'Advert', meaning: 'Anything that tells people to buy, including a post you were paid or given something for.' },
      { term: 'Fake review', meaning: 'One written by someone who never bought it, or was told what to say. Banned in the UK.' },
    ],
    learned: [
      { from: 'best-in-britain', text: "Tell people what they'd ask, and make sure it's true." },
      { from: 'five-stars-from-your-cousin', text: 'One real review beats five made up.' },
      { from: 'eleven-followers', text: 'Go to where your customers already are.' },
    ],
  },
  'running/service': {
    words: [
      { term: 'Refund', meaning: 'Giving the money back.' },
      { term: 'Right to cancel', meaning: 'The 14 days people in the UK get to change their mind about something bought online.' },
    ],
    learned: [
      { from: 'late-order', text: "Tell them early. A delay is forgiven, and silence isn't." },
      { from: 'changed-their-mind', text: 'Buying online comes with time to change your mind.' },
      { from: 'cracked-on-arrival', text: 'Put it right quickly. That is what people remember.' },
    ],
  },
  'running/records': {
    words: [
      { term: 'Self Assessment', meaning: 'The form that tells HMRC what you earned from your business.' },
      { term: 'Tax year', meaning: 'In the UK, 6 April to 5 April.' },
      { term: 'HMRC', meaning: 'The UK government office that collects tax.' },
    ],
    learned: [
      { from: 'money-in-the-same-pocket', text: 'Keep it apart, and write it down the same day.' },
      { from: 'over-a-thousand', text: 'Past the limit, you tell them.' },
      { from: 'tax-pot', text: "What comes in isn't all yours. Set aside what you'll owe first." },
    ],
  },
  'running/rules': {
    words: [
      { term: 'Sole trader', meaning: 'You run the business as yourself, and its debts are yours.' },
      { term: 'Limited company', meaning: 'A business that is separate from you, by law.' },
      { term: 'Copyright', meaning: 'The right to decide who copies something you made. In the UK, you get it automatically.' },
    ],
    learned: [
      { from: 'cakes-from-home', text: 'Register before you sell food.' },
      { from: 'famous-face', text: "Make your own. Then you're the one who's protected." },
      { from: 'list-of-customers', text: "People's details are theirs. You're only looking after them." },
    ],
  },
  'lasting/partners': {
    words: [
      { term: 'Partnership', meaning: 'A business run by two or more people, who share what it makes and what it owes.' },
      { term: 'Agreement', meaning: 'What you both said yes to, written down.' },
    ],
    learned: [
      { from: 'split-everything', text: 'Write it down while you still agree.' },
      { from: 'doing-it-all', text: 'Show the list, not the anger.' },
      { from: 'all-of-it-on-hoodies', text: "When you can't agree, run a small test." },
    ],
  },
  'lasting/setbacks': {
    words: [
      { term: 'Cash flow', meaning: 'Money in and money out, and when. A busy business can still run out.' },
      { term: 'Pivot', meaning: 'Changing one big thing, because of what you have learned.' },
    ],
    learned: [
      { from: 'third-quiet-month', text: "Decide how it ends before you're too tired to decide." },
      { from: 'closing-down', text: 'Finish it properly. You may want to do it again.' },
      { from: 'ten-shops-said-no', text: 'A no is worth more when you know the reason.' },
    ],
  },
  'lasting/time': {
    words: [
      { term: 'Batching', meaning: 'Doing the same kind of job all at once.' },
      { term: 'Burnout', meaning: 'Being worn out for so long that rest at the weekend no longer fixes it.' },
    ],
    learned: [
      { from: 'orders-in-exam-week', text: 'Move the thing that can move.' },
      { from: 'midnight-messages', text: 'Set your hours, say what they are, and keep them.' },
      { from: 'all-in', text: 'One good month is a month. Wait for the pattern.' },
    ],
  },
  'budgeting/planning': {
    words: [
      { term: 'Budget', meaning: 'A plan for what comes in and what goes out.' },
      { term: 'Fixed cost', meaning: 'A bill that is about the same every month, such as rent.' },
      { term: 'Net pay', meaning: 'What reaches your account, after tax and anything else is taken off.' },
    ],
    learned: [
      { from: 'gone-by-the-tenth', text: 'Look back at last month before you plan the next one.' },
      { from: 'the-trip', text: 'Divide a big bill by the weeks you have left.' },
      { from: 'four-days', text: 'Leave a little for fun, so the plan lasts.' },
    ],
  },
  'budgeting/borrowing': {
    words: [
      { term: 'APR', meaning: 'The yearly cost of borrowing, with interest and standard fees, as a percentage.' },
      { term: 'Buy now, pay later', meaning: 'Borrowing at the checkout and paying it back in parts.' },
      { term: 'Credit union', meaning: 'A not-for-profit organisation, owned by its members, for saving and borrowing.' },
      { term: 'Loan shark', meaning: 'Someone who lends money illegally, without being authorised.' },
    ],
    learned: [
      { from: 'pay-in-three', text: 'If you owe it, it is borrowing. Add all your plans together.' },
      { from: 'the-cheap-one', text: 'Compare the total you pay back, not the payment.' },
      { from: 'no-paperwork', text: 'A real lender puts it in writing, and never keeps your bank card.' },
    ],
  },
  'budgeting/debt': {
    words: [
      { term: 'Priority debt', meaning: 'One with the worst consequences if you miss it, such as rent or council tax.' },
      { term: 'Creditor', meaning: 'A person or company you owe money to.' },
      { term: 'Breathing Space', meaning: 'Up to 60 days of protection in England and Wales while you get debt advice.' },
    ],
    learned: [
      { from: 'unopened', text: 'Open it, list it and tell someone.' },
      { from: 'which-one-first', text: 'Pay for your home, council tax and energy before cards and catalogues.' },
      { from: 'wipe-it', text: 'Good debt advice is free, and never needs an answer today.' },
    ],
  },
  'budgeting/saving': {
    words: [
      { term: 'Emergency fund', meaning: 'Money kept back for something you could not plan for.' },
      { term: 'Interest', meaning: 'What a bank pays you for keeping money there, or charges you for borrowing it.' },
      { term: 'FSCS', meaning: 'The scheme that protects savings, up to £120,000, if an authorised firm fails.' },
    ],
    learned: [
      { from: 'only-ten', text: 'Start small, and make it automatic.' },
      { from: 'somewhere-safe', text: 'Check the firm is authorised, and that the promise is believable.' },
      { from: 'the-trainers', text: 'Keep a separate pot for what you want, and leave the emergency one alone.' },
    ],
  },
  'renting/finding': {
    words: [
      { term: 'Guarantor', meaning: "Someone who agrees to pay the rent if you can't." },
      { term: 'Joint tenancy', meaning: 'One agreement that several people sign. They are all responsible for all of the rent.' },
      { term: 'Right to rent', meaning: 'A check that landlords in England have to make on every adult before they move in.' },
    ],
    learned: [
      { from: 'a-bit-higher', text: 'The rent in the advert is the most you can be asked for.' },
      { from: 'six-months-up-front', text: 'Sign first, then pay one month at most, and the deposit.' },
      { from: 'three-names', text: 'On a joint agreement, everyone is responsible for all of it.' },
      { from: 'no-benefits', text: "You can't be turned down for getting benefits." },
    ],
  },
  'renting/living': {
    words: [
      { term: 'Inventory', meaning: 'A list of what is in your home, and the condition it was in when you came.' },
      { term: 'Rent arrears', meaning: 'Rent that you owe, because it is late or was never paid.' },
      { term: 'Environmental health', meaning: 'The team at your council that can inspect a home, and make a landlord act.' },
    ],
    learned: [
      { from: 'the-burn', text: 'Take photos on the day you move in, and send them.' },
      { from: 'the-mould', text: 'Ask for repairs in writing, and keep paying the rent.' },
      { from: 'at-the-boiler', text: 'You should get 24 hours of notice before a visit.' },
      { from: 'up-by-120', text: 'Rent can go up once a year at most, and not in the first year.' },
      { from: 'the-organised-one', text: 'Put every name on a bill that everyone uses.' },
    ],
  },
  'renting/leaving': {
    words: [
      { term: 'Deposit scheme', meaning: 'A service, approved by the government, that protects your deposit and helps settle arguments about it.' },
      { term: 'Eviction', meaning: 'When a landlord makes someone leave their home. There are steps that the law says they have to follow.' },
      { term: 'Reference', meaning: 'What a past landlord or employer says about you to the next one.' },
    ],
    learned: [
      { from: 'free-in-two-weeks', text: 'Give notice in writing, and ask if you could go sooner.' },
      { from: 'for-cleaning', text: 'Ask for reasons before anyone keeps your deposit.' },
      { from: 'out-by-friday', text: "If you're told to go, stay and get free advice that day." },
      { from: 'which-scheme', text: 'Your deposit should be in a scheme within 30 days.' },
    ],
  },
  'rights/pay': {
    words: [
      { term: 'Gross pay', meaning: 'What you earn before anything is taken off.' },
      { term: 'Net pay', meaning: 'What you are left with.' },
      { term: 'Minimum wage', meaning: 'The least you can legally be paid an hour. It depends on your age, and whether you are an apprentice.' },
      { term: 'Acas', meaning: 'A free, independent service that gives advice about rights at work.' },
    ],
    learned: [
      { from: 'the-trial-shift', text: 'A short trial can be fair. Days of unpaid shifts are work.' },
      { from: 'six-hours-short', text: 'Keep your own note of your hours, and ask in writing.' },
      { from: 'you-agreed-to-it', text: 'Nobody can agree to less than the minimum wage.' },
    ],
  },
  'rights/hours': {
    words: [
      { term: 'Rest break', meaning: 'Time away from work during a shift.' },
      { term: 'Holiday entitlement', meaning: 'The paid holiday you have a right to: at least 5.6 weeks a year.' },
      { term: 'Statutory Sick Pay', meaning: 'The least an employer has to pay an employee who is too ill to work.' },
      { term: 'Fit note', meaning: 'A note from a health professional, for when you are ill for more than seven days.' },
    ],
    learned: [
      { from: 'no-time-for-a-break', text: 'Ask when your break is, not whether you have one.' },
      { from: 'no-holiday-here', text: 'Paid holiday builds up, even when your hours change.' },
      { from: 'sick-at-six', text: 'Ring in before your shift, the way they ask you to.' },
    ],
  },
  'rights/contracts': {
    words: [
      { term: 'Contract', meaning: 'An agreement between you and your employer. It does not have to be written down.' },
      { term: 'Written statement', meaning: 'A document with your main terms. You should have it by your first day.' },
      { term: 'Notice', meaning: 'How long you carry on working after you say you are leaving.' },
    ],
    learned: [
      { from: 'we-dont-do-contracts', text: 'Ask for your main terms in writing by day one.' },
      { from: 'from-monday', text: 'Changing your contract usually needs you both to agree.' },
      { from: 'walking-out', text: 'Check your notice, and put it in writing.' },
    ],
  },
  'study/revision': {
    words: [
      { term: 'Retrieval practice', meaning: 'Testing yourself, to bring something back from memory.' },
      { term: 'Spacing', meaning: 'Spreading your practice over several days.' },
      { term: 'Interleaving', meaning: 'Mixing topics, or kinds of question, while you practise.' },
      { term: 'Cramming', meaning: 'Trying to learn a lot in one go, just before you need it.' },
    ],
    learned: [
      { from: 'the-highlighter', text: 'Close the book and test yourself. Then check.' },
      { from: 'four-hours', text: 'Spread the same hours over several days.' },
      { from: 'ten-in-a-row', text: 'Mix topics, so you practise choosing the method.' },
      { from: 'still-no-sense', text: 'Find the exact line where you get lost, and ask about that.' },
    ],
  },
  'study/focus': {
    words: [
      { term: 'Notification', meaning: 'A buzz, sound or message that asks for your attention.' },
      { term: 'Procrastination', meaning: 'Putting off something you mean to do, though it will make things harder.' },
      { term: 'Caffeine', meaning: 'What keeps you awake in coffee, tea, cola and energy drinks.' },
    ],
    learned: [
      { from: 'the-buzz', text: 'Put your phone where you would have to stand up for it.' },
      { from: 'nearly-six', text: 'Start with ten minutes of one small thing.' },
      { from: 'the-same-line', text: 'Take short breaks before you are worn out.' },
    ],
  },
  'study/exams': {
    words: [
      { term: 'Past paper', meaning: 'A real exam from an earlier year, to practise with.' },
      { term: 'Mark scheme', meaning: 'The list of what examiners give marks for.' },
      { term: 'Invigilator', meaning: 'The person who looks after the exam room, and can explain the instructions.' },
    ],
    learned: [
      { from: 'one-more-topic', text: 'The night before, choose sleep.' },
      { from: 'mind-gone-blank', text: 'Breathe slowly, then find a question you can do.' },
      { from: 'five-marks', text: 'Divide the minutes by the marks, and move on when a question has had its share.' },
      { from: 'outside-the-hall', text: 'Leave the last exam behind, and think about the next.' },
    ],
  },
  'study/ai': {
    words: [
      { term: 'Hallucination', meaning: 'When AI states something false as if it were a fact.' },
      { term: 'Coursework', meaning: 'Work that counts towards a qualification, done outside an exam.' },
      { term: 'Declare', meaning: 'To say openly what you used, as exam boards ask you to.' },
    ],
    learned: [
      { from: 'only-the-introduction', text: 'Coursework has to be your own thinking and your own words.' },
      { from: 'solved-in-a-second', text: 'Ask for a hint, not the answer.' },
      { from: 'page-94', text: 'Check what AI tells you somewhere else.' },
      { from: 'getting-to-know-you', text: 'Tell an AI tool only what a stranger could read.' },
    ],
  },
  'disability/adjustments': {
    words: [
      { term: 'Reasonable adjustment', meaning: 'A change that removes a barrier for a disabled person.' },
      { term: 'SENCO', meaning: 'The person at a school who arranges support for pupils who need it.' },
      { term: 'Access to Work', meaning: 'A government grant that helps to pay for extra support at work.' },
    ],
    learned: [
      { from: 'extra-time', text: 'Support gives you a fair chance, not a head start.' },
      { from: 'the-lunch-hall', text: 'Tell someone what is hard. They can\'t fix what they don\'t know.' },
      { from: 'do-you-need-anything', text: 'Say exactly what would help.' },
      { from: 'treat-everyone-the-same', text: 'The same for everyone can still shut someone out.' },
    ],
  },
  'disability/access': {
    words: [
      { term: 'Accessible', meaning: 'Something that everyone can use, including disabled people.' },
      { term: 'Hidden disability', meaning: 'One you can\'t see, such as epilepsy, autism or bowel disease.' },
      { term: 'Assistance dog', meaning: 'A dog trained to help a disabled person.' },
    ],
    learned: [
      { from: 'at-the-crossing', text: 'Ask first, and let them decide.' },
      { from: 'you-dont-look-disabled', text: 'You can\'t see most disabilities.' },
      { from: 'the-step-at-the-door', text: 'Ask what someone needs before you book.' },
    ],
  },
  'racism/everyday': {
    words: [
      { term: 'Microaggression', meaning: 'A small, everyday remark or action that singles someone out because of their race, often without meaning to.' },
      { term: 'Othering', meaning: 'Treating someone as if they do not really belong, such as asking where they are "really" from.' },
      { term: 'Upstander', meaning: 'Someone who steps in to support a person being targeted, instead of looking away.' },
      { term: 'Direct discrimination', meaning: 'Treating someone worse because of their race, including nationality. In areas such as housing and work, it is unlawful.' },
    ],
    learned: [
      { from: 'on-the-bus', text: 'Go to the person, not the abuser. Sit with them, speak to them, and get help.' },
      { from: 'really-from', text: 'If someone tells you where they are from, that is the answer. Curiosity is not a reason to sort people.' },
      { from: 'dinner-table', text: 'You do not have to win the argument. One calm "I don\'t agree" shows the children it is not the family\'s view.' },
    ],
  },
  'racism/online': {
    words: [
      { term: 'Racist stereotype', meaning: 'A fixed, unfair idea about people because of their race. Jokes built on them still do harm.' },
      { term: 'Amplifying', meaning: 'Spreading something further, for example by sharing or replying, even to criticise it.' },
      { term: 'Hate crime', meaning: "A crime that is motivated by hostility to someone's race, religion, sexuality, disability or gender identity. It can be reported to the police or True Vision." },
      { term: 'A real apology', meaning: 'Saying sorry for what you did, not for how someone felt, and putting it right.' },
    ],
    learned: [
      { from: 'the-meme', text: 'A racist joke in a group chat tests everyone in it. "Not funny" said out loud does more than private sympathy.' },
      { from: 'the-comments', text: 'Do not amplify abuse and do not feed it. Report it, and add your voice to the support.' },
      { from: 'your-old-post', text: 'When someone tells you something hurt, thank them, apologise for the thing itself, and fix it.' },
    ],
  },
  'racism/work': {
    words: [
      { term: 'Equality Act 2010', meaning: 'The law that protects people from discrimination at work and in services, including because of race.' },
      { term: 'Racial profiling', meaning: 'Treating someone as suspicious because of how they look, not anything they did.' },
      { term: 'Name bias', meaning: 'Judging a CV or a person differently because their name sounds unfamiliar or foreign.' },
      { term: 'Fair criteria', meaning: 'The same list of requirements, applied to every candidate in the same way.' },
    ],
    learned: [
      { from: 'watch-those-two', text: 'Ask "What did they actually do?" and treat every customer the same way.' },
      { from: 'the-cv-pile', text: 'Bring decisions back to the evidence: the same criteria, applied to everyone.' },
      { from: 'say-my-name', text: "A person's name is theirs. Ask how to say it, practise it, and use it." },
    ],
  },
  'racism/family': {
    words: [
      { term: 'Colourism', meaning: 'Treating lighter skin as better than darker skin, including within the same community or family.' },
      { term: 'Colour-blind approach', meaning: 'Refusing to talk about skin colour. It leaves children to make sense of difference on their own.' },
      { term: 'Modelling', meaning: 'Children learn what is normal by watching what the adults they love say and do.' },
      { term: 'Calling in', meaning: 'Challenging someone calmly and privately, as someone who cares about them.' },
    ],
    learned: [
      { from: 'too-dark', text: 'Praise for lighter skin teaches a child that darker skin is worse. Say, there and then, that their skin is right as it is.' },
      { from: 'because-shes-brown', text: 'Young children notice skin colour early. Talk about it calmly, and find out where an idea came from.' },
      { from: 'said-it-at-school', text: 'Children repeat words before they understand them. Explain what it means and who it hurts, and help them put it right.' },
    ],
  },
  'interview/video': {
    words: [
      { term: 'Recorded video interview', meaning: 'An interview where you record answers to questions on screen, with no one watching live.' },
      { term: 'Preparation time', meaning: 'The seconds you get to think before recording starts.' },
      { term: 'Framing', meaning: 'How you appear on camera: face lit, eyes near the top of the screen, a plain background.' },
      { term: 'Retake', meaning: 'A second attempt at an answer. Some platforms allow them; ask if the technology failed.' },
    ],
    learned: [
      { from: 'reading-from-a-script', text: 'Use short notes, not a script, and talk to the camera.' },
      { from: 'it-froze', text: 'If the technology fails, record what happened and contact the employer straight away.' },
      { from: 'the-practice-question', text: 'Use the practice question to check your sound, light and timing.' },
    ],
  },
  'parent-newborn/safety': {
    words: [
      { term: 'Safer sleep', meaning: 'On their back, in their own clear cot or Moses basket, for every sleep, day and night.' },
      { term: 'Abusive head trauma', meaning: 'Brain injury from shaking a baby, sometimes called shaken baby syndrome. Crying is the most common trigger.' },
      { term: 'NHS 111', meaning: 'The free NHS line or website for urgent advice when it is not a 999 emergency.' },
      { term: 'Fever in a young baby', meaning: 'Under 3 months, a temperature of 38C or higher needs advice the same day.' },
    ],
    learned: [
      { from: 'the-crying', text: 'It is always OK to put a crying baby down safely and step away for a few minutes. Never shake a baby.' },
      { from: 'sofa-sleep', text: 'If you feel yourself drifting off while holding a baby, put them down. Never sleep with them on a sofa.' },
      { from: 'high-temperature', text: 'With a baby under 3 months, a temperature of 38C or more means calling 111 now, not waiting.' },
    ],
  },
  'parent-newborn/bonding': {
    words: [
      { term: 'Baby blues', meaning: 'Tearfulness and low mood in the first two weeks after birth. It passes on its own.' },
      { term: 'Postnatal depression', meaning: 'Low mood, anxiety or numbness lasting longer than two weeks after a baby arrives. It is common and treatable, in any parent.' },
      { term: 'Bonding', meaning: 'The growing attachment between parent and baby. For many, it builds over weeks through everyday care.' },
      { term: 'Skin-to-skin', meaning: 'Holding your baby against your bare chest. It calms babies and helps bonding, for any parent.' },
    ],
    learned: [
      { from: 'not-just-tired', text: 'Feeling low for more than two weeks after a birth is a reason to talk to your GP or health visitor.' },
      { from: 'slow-bond', text: 'Not every parent feels an instant rush of love. It often grows through everyday care, and that is normal.' },
      { from: 'dad-withdrawn', text: 'Partners and dads can get postnatal depression too. Ask gently how they really are.' },
    ],
  },
  'parent-newborn/care': {
    words: [
      { term: 'Responsive feeding', meaning: 'Feeding when your baby shows hunger, by breast or bottle, rather than to a strict clock.' },
      { term: 'Vitamin D drops', meaning: 'A daily supplement the NHS advises for breastfed babies from birth.' },
      { term: '6 to 8 week check', meaning: "A GP check of your baby's heart, hips, eyes and more, with a check-up for the birth parent too." },
      { term: 'The red book', meaning: "Your baby's personal child health record, for weights, checks and vaccinations. Some areas now use an app." },
    ],
    learned: [
      { from: 'feeding-comments', text: 'A fed baby is the goal. How you feed is your decision, made with your midwife or health visitor.' },
      { from: 'first-jabs', text: 'Take your worries to the people who give the vaccines, not social media. The timing protects babies when they are most at risk.' },
      { from: 'vitamin-d', text: 'Breast milk is ideal, but breastfed babies still need daily vitamin D drops from birth.' },
    ],
  },
  'parent-baby/safety': {
    words: [
      { term: 'Choking hazard', meaning: "Small, round or hard foods and objects that can block a young child's airway, such as whole grapes." },
      { term: 'Childproofing', meaning: "Making your home safer from a baby's height: gates, secured furniture and dangerous things up high." },
      { term: 'Car seat law', meaning: 'Children must use a suitable car seat until they are 12 or 135cm tall, on every journey.' },
      { term: 'Scald', meaning: 'A burn from hot liquid or steam. A drink can still cause one some time after it was made.' },
    ],
    learned: [
      { from: 'grapes', text: 'Cut small round foods into quarters, lengthways, and stay with babies while they eat.' },
      { from: 'car-seat', text: 'Every journey, however short, in a properly fitted car seat. If you have no seat, change the plan.' },
      { from: 'hot-drink', text: 'Never hold a baby and a hot drink at the same time.' },
    ],
  },
  'parent-baby/connection': {
    words: [
      { term: 'Serve and return', meaning: 'The back-and-forth between a baby and an adult: they babble or point, you answer. It builds their brain.' },
      { term: 'Separation anxiety', meaning: 'Distress when a parent leaves. It is a normal stage, common between about 6 months and 3 years.' },
      { term: 'Stranger anxiety', meaning: 'Wariness of less familiar people. It is a sign of a healthy bond with you.' },
      { term: 'Key worker', meaning: 'The member of nursery staff responsible for getting to know and caring for your child.' },
    ],
    learned: [
      { from: 'phone-at-dinner', text: 'Babies learn to talk by being talked with. When you are with them, be there.' },
      { from: 'drop-off', text: 'Short, warm, predictable goodbyes. Tell them you are going and that you will come back, then go.' },
      { from: 'the-classes', text: 'Everyday play, songs and chat are how babies learn. Classes are optional. You are not.' },
    ],
  },
  'parent-baby/growing': {
    words: [
      { term: 'Milestones', meaning: 'Skills like sitting, crawling and first words. Each has a wide range of normal ages.' },
      { term: 'Tummy time', meaning: 'Time on their front while awake and watched. It builds the strength to roll and crawl.' },
      { term: 'Weaning', meaning: 'Starting solid foods, which the NHS advises at around 6 months, when a baby shows signs of being ready.' },
      { term: 'Health visitor', meaning: 'A nurse or midwife who supports families with children under 5, including development checks.' },
    ],
    learned: [
      { from: 'not-crawling', text: 'Babies reach milestones at different ages. Ask your health visitor, not the internet or other parents.' },
      { from: 'too-early-solids', text: 'Advice changes as research does. Start solids at around 6 months, when your baby is ready.' },
      { from: 'teething', text: "Nothing around a baby's neck, ever. For teething, offer something cool and firm to chew." },
    ],
  },
  'parent-toddler/safety': {
    words: [
      { term: 'Button battery', meaning: "A small round battery. If swallowed, it can burn through a child's food pipe within hours." },
      { term: 'Active supervision', meaning: 'Watching closely and staying within reach, not just being nearby.' },
      { term: 'Silent drowning', meaning: 'Young children can drown quickly and quietly, in very shallow water.' },
      { term: 'Looped cord', meaning: 'A blind or curtain cord that hangs in a loop. It can strangle a young child.' },
    ],
    learned: [
      { from: 'button-battery', text: 'If a button battery might have been swallowed, go to A&E straight away. Do not wait for symptoms.' },
      { from: 'water-safety', text: "Near water, stay within arm's reach and watch all the time. Empty paddling pools after use." },
      { from: 'blind-cord', text: 'Keep cots away from windows, and blind cords high out of reach.' },
    ],
  },
  'parent-toddler/feelings': {
    words: [
      { term: 'Tantrum', meaning: 'A feeling too big for a young child to manage. It is not a plan to manipulate you.' },
      { term: 'Naming feelings', meaning: 'Putting a feeling into words for a child, such as "You\'re cross", so they learn to recognise it.' },
      { term: 'Holding the limit', meaning: 'Keeping to a rule calmly, even when a child is upset about it.' },
      { term: 'Regression', meaning: 'Going back to younger behaviour, such as wanting a bottle, during a big change. It is common and usually passes.' },
    ],
    learned: [
      { from: 'supermarket-tantrum', text: 'Stay calm, keep them safe, name the feeling and hold the limit. It passes.' },
      { from: 'new-sibling', text: 'Jealousy of a new baby is normal. Set limits gently, and give the older child time that is only theirs.' },
      { from: 'scared-of-dogs', text: 'Fears shrink through small, safe steps the child chooses, not by forcing or avoiding.' },
    ],
  },
  'parent-toddler/growing': {
    words: [
      { term: 'Readiness', meaning: 'Signs a child is able to learn a skill, such as staying dry for a couple of hours before potty training.' },
      { term: 'Speech and language therapy', meaning: 'Specialist help with talking and understanding. Your health visitor can refer you.' },
      { term: 'Fussy eating', meaning: 'Refusing new or particular foods. It is normal in toddlers, and pressure makes it worse.' },
      { term: 'Fluoride toothpaste', meaning: 'Toothpaste that protects teeth from decay. Under 3s need a smear, twice a day.' },
    ],
    learned: [
      { from: 'potty-pressure', text: 'Children are ready for the potty when they are ready, not by a date. Look for the signs.' },
      { from: 'not-talking-yet', text: 'If you are worried about talking, ask your health visitor early. Help starts sooner when someone asks.' },
      { from: 'fussy-eater', text: 'Keep offering, eat it yourself, and take the pressure off. A new food can take 10 to 15 tries.' },
    ],
  },
  'parent-toddler/values': {
    words: [
      { term: 'Turn-taking', meaning: "Waiting for a turn, with an adult's help. It is the first step towards sharing." },
      { term: 'Consistency', meaning: 'Responding to the same behaviour in the same way, every time, at home and at nursery.' },
      { term: 'Modelling', meaning: 'Showing a child what to do by doing it yourself, such as saying sorry.' },
      { term: 'Empathy', meaning: 'Understanding how someone else feels. Toddlers learn it by watching how adults respond.' },
    ],
    learned: [
      { from: 'biting', text: 'Biting is common when feelings outrun words. Respond calmly, the same way every time.' },
      { from: 'the-swear-word', text: 'Keep your reaction small, and give them a better word to say.' },
      { from: 'say-sorry', text: 'Check on the hurt child together, and show them how to say sorry yourself.' },
    ],
  },
  'parent-preschool/safety': {
    words: [
      { term: 'PANTS', meaning: "The NSPCC's simple rules for teaching children that their body belongs to them and which secrets to tell." },
      { term: 'Safe adult', meaning: 'A person a lost child can ask for help, such as a shop worker in uniform or a parent with children.' },
      { term: 'Stop, look, listen', meaning: 'The road safety routine to practise with young children on every walk.' },
      { term: 'SPF', meaning: 'Sun protection factor. The NHS advises at least 30, with four or five stars for UVA.' },
    ],
    learned: [
      { from: 'body-safety', text: 'Teach the correct names for private parts, calmly. A child with the words can tell you if something is wrong.' },
      { from: 'safe-adult', text: 'A plan works better than fear: stop, stay put, and ask a safe adult for help.' },
      { from: 'sun-cream', text: 'Shade, a hat and plenty of sun cream, put on again often and after swimming.' },
    ],
  },
  'parent-preschool/feelings': {
    words: [
      { term: 'Grief', meaning: 'The feelings that come with loss. Young children often grieve in short bursts.' },
      { term: 'Clear words', meaning: 'Saying "died", not "gone to sleep" or "lost", so a young child understands.' },
      { term: 'Transition', meaning: 'A big change, such as starting school or moving house. Preparing helps children cope.' },
      { term: 'All feelings are allowed', meaning: 'Children can feel anything. Not all actions are allowed, such as hitting.' },
    ],
    learned: [
      { from: 'grandad-died', text: 'Use clear words about death, and let children see that grief is shared.' },
      { from: 'starting-school', text: 'Fear of something new is mostly fear of the unknown. Make it familiar.' },
      { from: 'angry-hitting', text: 'Name the feeling, set the limit, and teach another way to show anger.' },
    ],
  },
  'parent-preschool/growing': {
    words: [
      { term: 'Bedwetting', meaning: "Wetting the bed at night. It is common in under-5s and is not a child's fault." },
      { term: 'Transition warning', meaning: 'Telling a child before something ends, such as "Five more minutes", so it is less of a shock.' },
      { term: 'Bedtime routine', meaning: 'The same calm steps at the same time every night, which help children sleep.' },
      { term: 'Weaning off a dummy', meaning: 'Helping a child stop using a dummy, with warning and a plan rather than suddenly.' },
    ],
    learned: [
      { from: 'screen-meltdown', text: 'Make screen time predictable: warnings before it ends, and no screens the hour before bed.' },
      { from: 'bedwetting', text: "Bedwetting is common and not a child's fault. Keep it calm, and see the GP if it continues after five." },
      { from: 'out-of-bed', text: 'A calm routine and quick, boring returns to bed work better than battles.' },
    ],
  },
  'parent-preschool/values': {
    words: [
      { term: 'Natural consequence', meaning: 'A result that follows from what happened, such as cleaning the wall together.' },
      { term: 'Fib', meaning: 'A small untruth. At this age, it usually comes from fear of trouble or a growing imagination.' },
      { term: 'Ownership', meaning: 'Understanding that things belong to people. Young children learn it gradually.' },
      { term: 'Gender stereotypes', meaning: 'Fixed ideas about what boys or girls should like or do. They narrow what children let themselves enjoy.' },
    ],
    learned: [
      { from: 'loud-question', text: "Answer children's questions about difference simply and kindly. It teaches them difference is ordinary." },
      { from: 'the-fib', text: 'Make the truth safe to tell. Deal calmly with what happened, and praise honesty when you see it.' },
      { from: 'sparkly-shoes', text: 'Clothes, colours and toys are for everyone. Children feel braver when the adults at home are on their side.' },
    ],
  },
  'parent-school/safety': {
    words: [
      { term: 'Grooming', meaning: 'Building trust with a child in order to abuse them, often with gifts, flattery and secrets.' },
      { term: 'Parental controls', meaning: "Settings that filter content and limit apps on a child's device. No filter catches everything." },
      { term: 'Home alone', meaning: 'The law sets no age, but it is an offence to leave a child alone if it puts them at risk.' },
      { term: 'No-trouble promise', meaning: 'Telling a child in advance that they will not be punished for telling you about something that worried them.' },
    ],
    learned: [
      { from: 'gaming-chat', text: 'Secrets, gifts and requests for photos are warning signs. Report worrying contact to CEOP.' },
      { from: 'first-phone', text: 'Controls cut down what children see. A promise that telling you is safe covers what they miss.' },
      { from: 'shown-at-school', text: 'How you react when a child tells you decides whether they tell you next time. Stay calm, and thank them.' },
    ],
  },
  'parent-school/feelings': {
    words: [
      { term: 'Bullying', meaning: 'Hurtful behaviour, repeated over time, that is hard for the target to stop. Schools must deal with it.' },
      { term: 'Worry time', meaning: 'A set time earlier in the evening to talk worries through, instead of at lights-out.' },
      { term: 'Validating', meaning: 'Telling a child their feelings make sense, even if the worry is unlikely.' },
      { term: 'Separation', meaning: 'When parents split up. Children need to hear it is not their fault and that they are loved.' },
    ],
    learned: [
      { from: 'left-out', text: 'When your child tells you about bullying, listen to everything first, then agree a plan with them.' },
      { from: 'the-hamster', text: "A pet's death is often a first loss. Be honest, let them be sad, and help them say goodbye." },
      { from: 'telling-the-children', text: 'Tell children about a separation together, simply. They never have to choose between you.' },
    ],
  },
  'parent-school/growing': {
    words: [
      { term: 'SENCo', meaning: 'Special educational needs coordinator: the person in every school who organises support for children who learn differently.' },
      { term: 'Dyslexia', meaning: 'A common learning difference that mainly affects reading and spelling. It is not about intelligence.' },
      { term: 'Puberty', meaning: 'The body changes of growing up. For some children it starts at eight or nine.' },
      { term: 'Sight test', meaning: 'An eye check at an optician. The NHS pays for these until a child is 16.' },
    ],
    learned: [
      { from: 'reading-struggles', text: 'If your child is struggling to learn, trust your instinct and ask the SENCo early.' },
      { from: 'early-puberty', text: 'Talk about puberty before it starts, in small, calm conversations.' },
      { from: 'squinting', text: 'Children rarely say they cannot see well. Squinting and sitting close are clues worth checking.' },
    ],
  },
  'parent-school/values': {
    words: [
      { term: 'Growth mindset', meaning: 'Believing abilities can improve with effort. Praising effort, not cleverness, encourages it.' },
      { term: 'Repair', meaning: 'Putting something right after doing harm, such as apologising and undoing it.' },
      { term: 'Consequence', meaning: 'A fair result of a choice. It works best after understanding why it happened.' },
      { term: 'Pocket money', meaning: 'A small, regular amount for a child to manage, save and spend.' },
    ],
    learned: [
      { from: 'your-child-the-bully', text: 'If your child has been unkind, take it seriously, find out why, and help them put it right.' },
      { from: 'the-lie-about-homework', text: 'When a child hides something, find out why before deciding on a consequence.' },
      { from: 'so-clever', text: 'Praise what children do, such as effort and persistence, more than what they are.' },
    ],
  },
  'parent-teen/safety': {
    words: [
      { term: 'No-lecture lift', meaning: 'A promise to collect your teenager any time, from anywhere, with the telling-off saved for later, if at all.' },
      { term: 'Sextortion', meaning: "Threatening to share someone's sexual images unless they pay or send more. Teenage boys are often targeted." },
      { term: 'Report Remove', meaning: 'A Childline and Internet Watch Foundation tool that helps under-18s get nude images taken down.' },
      { term: '101', meaning: 'The police number for when it is not an emergency. Use 999 if someone is in danger now.' },
    ],
    learned: [
      { from: 'the-party', text: 'Be the person your teenager can call. Make decisions with real information, and offer a pick-up any time.' },
      { from: 'nude-going-round', text: 'A nude of someone under 18 must never be forwarded, even to report it. Tell the school.' },
      { from: 'the-blackmail', text: 'If your child is being blackmailed: do not pay, praise them for telling you, keep the evidence and report it.' },
    ],
  },
  'parent-teen/feelings': {
    words: [
      { term: 'Self-harm', meaning: 'Hurting yourself on purpose, usually as a way of coping with overwhelming feelings.' },
      { term: 'Coming out', meaning: 'Telling someone about your sexual orientation or gender identity.' },
      { term: 'Papyrus HOPELINE247', meaning: 'A free, confidential suicide prevention line for young people and anyone worried about them: 0800 068 4141.' },
      { term: 'Side-by-side talk', meaning: 'Talking while doing something together, like driving or cooking. Many teenagers find it easier.' },
    ],
    learned: [
      { from: 'self-harm', text: 'Respond to self-harm with calm and care, not panic or punishment, and get support from your GP.' },
      { from: 'coming-out', text: 'When your child tells you who they are, the first thing they need is your love, out loud.' },
      { from: 'wish-i-wasnt-here', text: 'If a young person talks about not wanting to be here, ask directly about suicide, listen, and get help together.' },
    ],
  },
  'parent-teen/growing': {
    words: [
      { term: 'Emotionally based school avoidance', meaning: 'When anxiety or another difficulty makes it very hard for a child to go to school.' },
      { term: 'Pastoral team', meaning: "The school staff who support pupils' wellbeing." },
      { term: 'Apprenticeship', meaning: 'A paid job with training that leads to a recognised qualification.' },
      { term: 'Resit', meaning: 'Taking an exam again. In England, students who do not get a grade 4 in GCSE maths or English usually keep studying them.' },
    ],
    learned: [
      { from: 'school-refusal', text: 'When a child cannot face school, there is usually a reason. Work with the school and your GP on a plan.' },
      { from: 'exam-results', text: 'On results day, lead with love. Disappointment is real, and so are the options.' },
      { from: 'is-that-what-its-like', text: 'An honest answer from someone they trust is what puts porn back in proportion.' },
    ],
  },
  'parent-teen/values': {
    words: [
      { term: 'Privacy', meaning: 'Teenagers need private space, unless their safety is at real risk.' },
      { term: 'Trust', meaning: 'Built when you are honest with each other, including about what you check and why.' },
      { term: 'Misogyny', meaning: 'Dislike of, or prejudice against, women and girls. Some influencers make money from it.' },
      { term: 'Responsibility', meaning: 'Owning a mistake and putting it right. Teenagers learn it by doing it, with support.' },
    ],
    learned: [
      { from: 'reading-messages', text: 'Respect their privacy unless safety is at real risk, and if you do check, tell them what and why.' },
      { from: 'shoplifting', text: 'When teenagers get into trouble, stay calm in public and take it seriously in private.' },
      { from: 'the-influencer', text: 'Stay curious and keep talking. Shame pushes boys towards the people who say only they understand them.' },
    ],
  },
  'parent-adoption/identity': {
    words: [
      { term: 'Life story work', meaning: 'Helping an adopted or fostered child understand their history, often with a life story book.' },
      { term: 'Birth family', meaning: 'The family a child was born into.' },
      { term: 'Letterbox contact', meaning: 'Letters exchanged between an adoptive family and birth family, usually through the adoption agency.' },
      { term: 'Testing', meaning: 'When a child pushes hard to see whether this family will last, often after earlier losses.' },
    ],
    learned: [
      { from: 'telling-their-story', text: 'Children should never discover they were adopted. Tell them early, in simple words.' },
      { from: 'not-my-real-mum', text: '"You\'re not my real parent" is usually a test of whether you will stay. Stay calm and constant.' },
      { from: 'birth-family-message', text: 'If unexpected contact arrives, thank them for telling you, and get advice before anyone replies.' },
    ],
  },
  'parent-adoption/belonging': {
    words: [
      { term: 'Early trauma', meaning: 'Harm such as neglect or abuse in the early years. It can shape behaviour long after.' },
      { term: 'Kinship care', meaning: 'When a relative or friend raises a child who cannot live with their parents.' },
      { term: 'Felt safety', meaning: 'A child feeling safe, not just being safe. It is built by reliable, predictable care.' },
      { term: 'Connect, then correct', meaning: 'Showing understanding first, then setting the limit.' },
    ],
    learned: [
      { from: 'hiding-food', text: 'Behaviour that comes from early harm needs understanding and support, not only consequences.' },
      { from: 'kinship-questions', text: 'Tell children the truth at their level, never speak badly of their parents, and say it is not their fault.' },
      { from: 'baby-photos', text: 'Projects about baby photos and family trees can hurt. Talk to the teacher, and let the child decide what to share.' },
    ],
  },
  'parent-you/support': {
    words: [
      { term: 'Mental load', meaning: 'The invisible work of family life: remembering, planning and organising.' },
      { term: 'Good enough parenting', meaning: 'A loved child and an adult who keeps trying. Not perfection.' },
      { term: 'Family hub', meaning: 'A local centre offering support and groups for families with children.' },
      { term: 'Specific ask', meaning: 'Naming one thing that would help, which is much easier for people to say yes to.' },
    ],
    learned: [
      { from: 'asking-for-help', text: 'Accepting help is part of parenting well. Turn offers into something specific.' },
      { from: 'the-mental-load', text: 'Share the invisible work out loud, and split whole areas from start to finish.' },
      { from: 'new-in-town', text: 'Loneliness is common for new parents. Take one small step: a local group or a coffee.' },
    ],
  },
  'parent-you/repair': {
    words: [
      { term: 'Repair', meaning: 'Going back after a hard moment to apologise, explain and reconnect.' },
      { term: 'Co-parenting', meaning: 'Separated parents raising their children together, adult to adult.' },
      { term: 'Family mediation', meaning: 'A trained, neutral person helping separated parents agree arrangements.' },
      { term: 'Caught in the middle', meaning: 'When a child is used to carry messages or take sides between adults. It harms them.' },
    ],
    learned: [
      { from: 'lost-your-temper', text: 'Every parent loses their temper sometimes. The repair is what children remember.' },
      { from: 'arguing', text: 'Calm disagreement is fine for children to see. Shouting, contempt and taking sides are not.' },
      { from: 'co-parenting', text: 'Protect children from adult conflict. Never criticise the other parent in front of them.' },
    ],
  },
  'interview/opening': {
    words: [
      { term: 'Elevator pitch', meaning: 'A one-minute summary of who you are, what you are good at and why you want this job.' },
      { term: 'Motivation', meaning: 'Why you want this job with this employer. Interviewers want true reasons, not flattery.' },
      { term: 'Self-awareness', meaning: 'Knowing your strengths and weaknesses, and what you do about them.' },
      { term: 'Research', meaning: "Ten minutes on the employer's website before the interview, so you can say two specific things." },
    ],
    learned: [
      { from: 'tell-me-about-yourself', text: '"Tell me about yourself" means "tell me why you fit this job". Prepare one minute.' },
      { from: 'biggest-weakness', text: 'Give one real weakness, and the specific thing you do to manage it.' },
      { from: 'what-do-you-know', text: 'Have two specific things to say about the employer, in your own words.' },
    ],
  },
  'interview/examples': {
    words: [
      { term: 'Competency question', meaning: 'A question that asks for a real example, such as "Tell me about a time you..."' },
      { term: 'STAR', meaning: 'A way to answer: the Situation, the Task, the Action you took, and the Result.' },
      { term: 'Evidence', meaning: 'A true story with an ending. It proves a skill far better than a claim.' },
      { term: 'Saying "I"', meaning: 'Describing your own part in a team effort. It is answering the question, not boasting.' },
    ],
    learned: [
      { from: 'made-a-mistake', text: 'A mistake question is about recovery: one line on what went wrong, then what you did.' },
      { from: 'difficult-person', text: "Describe the problem and what you did, never the other person's character." },
      { from: 'too-much-to-do', text: 'Show your method, and that you warn people early when something will not fit.' },
    ],
  },
  'interview/tricky': {
    words: [
      { term: 'Reasonable adjustments', meaning: 'Changes an employer must make so a disabled person is not at a disadvantage, including at interview.' },
      { term: 'Career gap', meaning: 'Time out of work. One honest sentence about it is enough.' },
      { term: 'Clarifying question', meaning: 'Asking for a question to be repeated or explained. Interviewers see it as care.' },
      { term: 'Next steps', meaning: 'What happens after the interview, and when you will hear. Asking is always fine.' },
    ],
    learned: [
      { from: 'mind-goes-blank', text: 'You are allowed to pause, and to ask for a question again, one part at a time.' },
      { from: 'gap-in-your-cv', text: 'A gap needs one honest sentence, not a full account. Your medical details are yours.' },
      { from: 'asking-for-adjustments', text: 'Asking for an adjustment is not asking for a favour. Say what you need, before the day.' },
    ],
  },
  'administrator/trust': {
    words: [
      { term: 'Confidentiality', meaning: 'Keeping information you learn through your job private, unless there is a proper reason to share it.' },
      { term: 'Personal data', meaning: 'Information about a living person, such as their address or health. The law protects it.' },
      { term: 'Data breach', meaning: 'Personal data getting to the wrong person or being lost. Some must be reported to the regulator within 72 hours.' },
      { term: 'Payment fraud', meaning: 'Criminals pretending to be a boss or supplier to get money sent to a new bank account.' },
    ],
    learned: [
      { from: 'phone-number-request', text: 'Personal details are not yours to give out, however urgent it sounds. Take a message instead.' },
      { from: 'wrong-recipient', text: 'Tell the right person quickly. Speed is what you will be judged on, not the slip.' },
      { from: 'the-urgent-invoice', text: 'Urgent, secret and new bank details: check another way before any money moves.' },
    ],
  },
  'administrator/priorities': {
    words: [
      { term: 'Prioritising', meaning: 'Deciding what comes first, by how urgent and how important each task is.' },
      { term: 'Escalating', meaning: 'Taking a problem to someone who can decide, early, while there is still time.' },
      { term: 'Clarifying', meaning: 'Asking a specific question about an unclear instruction before you start.' },
      { term: 'Owning a mistake', meaning: 'Raising your own error early, with options and a suggestion.' },
    ],
    learned: [
      { from: 'two-deadlines', text: 'When you cannot do everything, say so early, and let the people who set the deadlines choose.' },
      { from: 'unclear-instruction', text: 'An unclear instruction is not a test. Ask a specific question, with options.' },
      { from: 'diary-clash', text: 'Bring problems early, with options and a suggestion. The decision is theirs.' },
    ],
  },
  'administrator/people': {
    words: [
      { term: 'De-escalation', meaning: 'Calming a tense situation by listening, acknowledging and moving to what can be done.' },
      { term: 'Discretion', meaning: "Knowing what not to say, and keeping other people's business private." },
      { term: 'Constructive feedback', meaning: 'Information about how to improve. Ask for an example so you can act on it.' },
      { term: 'Credit', meaning: 'Recognition for the work you did. You can correct the record calmly, without accusing anyone.' },
    ],
    learned: [
      { from: 'upset-visitor', text: 'With an upset person: listen first, recognise what went wrong for them, then say what you can do.' },
      { from: 'office-gossip', text: 'What you learn through your job stays in your job. You can refuse warmly.' },
      { from: 'critical-feedback', text: 'Feedback that stings is still information. Thank them, and ask for an example.' },
    ],
  },
  'administrator/asking': {
    words: [
      { term: 'Self-advocacy', meaning: 'Speaking up for what you need to do your job well.' },
      { term: 'Capacity', meaning: 'How much work you can take on. Showing your manager your list helps them plan.' },
      { term: 'Reasonable adjustments', meaning: 'Changes an employer must make for disabled staff, such as a quieter desk.' },
      { term: 'Flexible working request', meaning: 'A formal request to change your hours or place of work. You can make one from your first day.' },
    ],
    learned: [
      { from: 'new-system', text: 'Not knowing something you were never taught is not a failing. Say so early, and ask to be shown.' },
      { from: 'at-capacity', text: 'Not a flat yes or a flat no: show what is on your plate and ask what should come first.' },
      { from: 'adjustments', text: 'Ask for the specific change that would help. Reasonable adjustments are a right.' },
    ],
  },
  'customer-service/complaints': {
    words: [
      { term: 'Policy', meaning: 'A rule that keeps things fair and consistent for every customer.' },
      { term: 'Discretion', meaning: 'Authority to make an exception. If you do not have it, ask someone who does.' },
      { term: 'Service recovery', meaning: 'Putting a problem right well enough that the customer comes back.' },
      { term: 'Public reply', meaning: 'A short, calm response to a review, with the details handled privately.' },
    ],
    learned: [
      { from: 'refund-outside-policy', text: 'Apply the policy, but when a case deserves an exception, ask someone who can decide.' },
      { from: 'your-mistake', text: 'If you told a customer something wrong, correct it before they act on it.' },
      { from: 'dont-know-the-answer', text: 'Never guess. "I will find out by this time" is a strong answer, if you then do it.' },
    ],
  },
  'customer-service/pressure': {
    words: [
      { term: 'Abuse policy', meaning: "Your employer's rules for when a customer becomes abusive, such as one warning, then ending the call." },
      { term: 'Professional boundary', meaning: 'The line between your job and your private life, such as not giving out your number.' },
      { term: 'Lone working', meaning: 'Working, or leaving work, on your own. Employers should help keep you safe.' },
      { term: 'Face-saving', meaning: 'Correcting someone in a way that lets them keep their dignity.' },
    ],
    learned: [
      { from: 'abusive-caller', text: 'Anger about a problem is part of the job. Abuse is not: one calm warning, then follow the policy.' },
      { from: 'colleague-wrong', text: 'Correct wrong information before the customer acts on it, by offering to check.' },
      { from: 'your-number', text: 'Customers are not entitled to your number or your time after work. Say no, and tell your manager.' },
    ],
  },
  'work-tests/tests': {
    words: [
      { term: 'Situational judgement test', meaning: 'A test of what you would do in realistic work situations.' },
      { term: 'Reasonable adjustment', meaning: 'A change an employer must make so a disabled candidate is not put at a disadvantage, such as extra time.' },
      { term: 'Pacing', meaning: 'Spreading your time across a test, so one hard question does not cost you several easy ones.' },
      { term: 'Confidentiality', meaning: 'Test questions are private. Candidates usually agree not to share them.' },
    ],
    learned: [
      { from: 'extra-time', text: 'Ask for a reasonable adjustment before the test, not after it.' },
      { from: 'the-real-questions', text: 'Never use leaked or bought questions. Practise honestly.' },
      { from: 'stuck-on-one', text: "Don't let one hard question eat your time. Move on." },
    ],
  },
  'work-tests/style': {
    words: [
      { term: 'Work style questionnaire', meaning: 'Statements about how you like to work, which you rate or choose between. There are no right answers.' },
      { term: 'Consistency', meaning: 'Giving similar answers when the same thing is asked in different ways. Honest answers are naturally consistent.' },
      { term: 'Company values', meaning: 'The behaviours an employer says matter most to it, often listed on its website.' },
      { term: 'Forced choice', meaning: 'A question where you pick which of two statements is more like you.' },
    ],
    learned: [
      { from: 'more-like-you', text: 'Answer as you are, thinking of real examples, not as you guess they want.' },
      { from: 'their-values', text: "Read the employer's values to understand the job, not to game the test." },
      { from: 'midnight-attempt', text: 'Do online tests rested, somewhere quiet and in one sitting.' },
    ],
  },
  'work-tests/warehouse': {
    words: [
      { term: 'Fire exit', meaning: 'A route out of a building in an emergency. It must be kept clear at all times.' },
      { term: 'Manual handling', meaning: 'Lifting, carrying or moving loads by hand. Use the right equipment, or ask for help.' },
      { term: 'Pick rate', meaning: 'How many items you are expected to pick in a set time.' },
      { term: 'Near miss', meaning: 'Something that could have caused an injury but did not. Reporting it helps prevent the next one.' },
    ],
    learned: [
      { from: 'blocked-fire-exit', text: 'Safety comes before speed, even when a supervisor says otherwise.' },
      { from: 'lifting-alone', text: 'Help a colleague first, then raise the risk.' },
      { from: 'the-shortcut', text: "Don't skip checks to hit a target. Tell your manager the target is a struggle." },
    ],
  },
  'work-tests/public': {
    words: [
      { term: 'Personal data', meaning: 'Information about an identifiable person, such as their address. It must be protected.' },
      { term: 'Impartiality', meaning: 'Treating everyone fairly, without letting your own views get in the way.' },
      { term: 'Accuracy', meaning: 'Getting facts and figures right, because decisions depend on them.' },
      { term: 'Escalate', meaning: 'Raise an issue with someone who can decide, through the proper route.' },
    ],
    learned: [
      { from: 'where-does-she-live', text: "Never share someone's personal details without their agreement. Offer to pass on a message." },
      { from: 'the-figures-are-wrong', text: 'Raise an error that matters quickly and fairly, with the person who made it.' },
      { from: 'a-rule-you-disagree-with', text: 'Apply rules fairly, and raise disagreements through the right channel.' },
    ],
  },
  'work-tests/in-tray': {
    words: [
      { term: 'In-tray exercise', meaning: 'A timed task where you sort and deal with a busy inbox, to show how you prioritise.' },
      { term: 'Urgent and important', meaning: 'Urgent means it is due soon. Important means it has a big impact. Do what is both first.' },
      { term: 'Delegate', meaning: 'Hand a task to the right person, with what they need to do it.' },
      { term: 'Close the loop', meaning: 'Tell the person who asked what has happened, so nothing gets lost.' },
    ],
    learned: [
      { from: 'ten-emails', text: 'Skim everything first, then sort by deadline and impact.' },
      { from: 'hand-it-on', text: 'Delegate with the details, and tell the person who asked.' },
      { from: 'missing-details', text: 'When details are missing, ask a short question with options.' },
    ],
  },
};

/** A module's key words and lessons. Throws at build time if they are missing or point at the wrong question. */
export function takeawaysFor(set: SetId, topic: string, slugs: string[]): Takeaways {
  const key = `${set}/${topic}`;
  const found = takeaways[key];
  if (!found) throw new Error(`No key words or lessons for ${key} in src/lib/takeaways.ts`);
  for (const lesson of found.learned) {
    if (!slugs.includes(lesson.from)) throw new Error(`${key}: lesson from "${lesson.from}", which is not a question in this module`);
  }
  return found;
}

/**
 * The lines a module can end with, each with the ages that see it: for every age group, the
 * first few that come from a question written for it.
 */
export function learnedByAge(learned: Lesson[], agesOfQuestion: (slug: string) => Ages): (Lesson & { ages: number[] })[] {
  const seen = learned.map(() => [] as number[]);
  for (const { age } of AGE_BANDS) {
    learned
      .map((lesson, i) => [lesson, i] as const)
      .filter(([lesson]) => suits(agesOfQuestion(lesson.from), age))
      .slice(0, LEARNED_SHOWN)
      .forEach(([, i]) => seen[i].push(age));
  }
  return learned.map((lesson, i) => ({ ...lesson, ages: seen[i] })).filter((lesson) => lesson.ages.length > 0);
}
