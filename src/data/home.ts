import conversation from '../assets/images/card-conversation-list.png';
import testAgent from '../assets/images/card-test-ai-agent.png';
import reminders from '../assets/images/card-reminders.png';
import upgrade from '../assets/images/card-upgrade.png';
import expired from '../assets/images/card-expired.png';
import settings from '../assets/images/card-personal-settings.png';

export const contact = {
  // Fill in to show the email link. While it is empty, the link is left out.
  email: '',
  phone: '+30 698 004 7151',
  linkedin: 'https://www.linkedin.com/in/aggelos-platikostas-155719197/',
};

export const intro =
  "Designer with 3+ years across web, UI and now focused on product design. Over the past years at Moveo.AI, an enterprise conversational-AI company serving fintech and iGaming clients, I've moved from marketing and web work into Product Design";

export const skills = [
  ['Design:', 'Product design, UI/UX, interaction design, prototyping, wireframing, design systems, visual Design; marketing design'],
  ['Tools:', 'Figma, Framer, Adobe Creative Suite (Photoshop, Illustrator), Lovable'],
  ['Frontend:', 'HTML, CSS, React, TypeScript, framer-motion'],
  ['Languages:', 'Greek (native), English (fluent)'],
];

// Line breaks inside `text` are kept on the page.
export const jobs = [
  {
    role: 'Product & UI/UX Designer',
    company: 'Moveo.AI',
    dates: 'Sep 2024 – Present',
    text: `● Shifted focus over the last eight months from marketing and web design into product design, contributing to the core
product & UI and interaction design for an AI platform used in customer support, debt collection, and proactive
engagement.
● Designed a plan-expiry notification flow end to end, including two “notify admin” approaches explored side by side to
compare how users would resolve an expired plan.
● Adapted key product screens and flows for mobile, keeping parity with the desktop experience.
● Built production-ready interactive UI components in React/TypeScript (data-viz charts, comparison sliders, audio
waveforms, animated timelines), working directly alongside engineering.
● Earlier at Moveo: designed bilingual product and landing pages, and built the marketing site & Framer component
system.`,
  },
  {
    role: 'UI Designer',
    company: 'e-food',
    dates: 'Mar 2024 – July 2026',
    text: `● Part of a 40+ person marketing team at Greece &  largest food-delivery company.
● Designed newsletters, social campaigns, and in-app UI assets, moving from a full-time role into an ongoing freelance one
from September 2024 until this month`,
  },
  {
    role: 'Marketing & Web Designer',
    company: 'Grami',
    dates: 'Dec 2023 – Feb 2024',
    text: '● Designed across four in-house e-commerce brands: newsletters, social posts, signage, wall art, and realistic product mockups.',
  },
  {
    role: 'Junior UI / Visual Designer',
    company: 'Bridge',
    dates: 'Feb 2023 – Aug 2023',
    text: `● Refined the UI of an event-planning app (Groningen, NL) ahead of its European launch, and produced its social and
product content.`,
  },
];

// `order` is the position on phones and tablets, where the two columns merge into one.
export const workColumns = [
  [
    { title: 'Conversations List', href: '/small-projects#conversation', image: conversation, order: 1 },
    { title: 'Setting Up reminders', href: '/reminders', image: reminders, order: 3 },
    { title: 'Notification after a plan has expired', href: '/small-projects#expired', image: expired, order: 5 },
  ],
  [
    { title: 'Testing an AI agent', href: '/test-ai-agent', image: testAgent, order: 2 },
    { title: 'In product popup for upgrading your plan', href: '/small-projects#upgrade', image: upgrade, order: 4 },
    { title: 'Personal Settings', href: '/personal-settings', image: settings, order: 6 },
  ],
];
