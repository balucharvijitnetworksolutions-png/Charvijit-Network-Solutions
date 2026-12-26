// All business details and copy live here, so text can be updated in one place.

export const business = {
  name: 'Charvijit Network Solutions',
  phone: '8985826268',
  phoneHref: 'tel:+918985826268',
  email: 'balucharvijitnetworksolutions@gmail.com',
  contactPerson: 'Balachandar',
  // Fill these in to show them on the site; while empty they stay hidden.
  contactDesignation: '',
  hours: '',
  // Shown under the name in the footer.
  description:
    'We set up, secure and support networks, Wi-Fi, CC cameras and computer systems for homes, shops and small and medium companies in Hyderabad.',
  address: [
    '1-65/2/7, Guttala Begumpet',
    'Kakatiya Hills, Madhapur',
    'Hyderabad, 500081',
  ],
}

// Paste the Apps Script web app URL here (it ends in /exec) to save contact
// form requests to the Google Sheet. While empty, the form opens the visitor's
// email app instead. The script is in google-apps-script/Code.gs.
export const sheetUrl: string = 'https://script.google.com/macros/s/AKfycbxyCxeCtKIy2Bt8l1nkQCdSqTiqGE4IkaaGZ-TRVRdYDlsiSuJXihHg3mkp0uMdbeVw/exec'

export const mapUrl =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(business.address.join(', '))

export const mapEmbedUrl =
  'https://www.google.com/maps?output=embed&z=16&q=' +
  encodeURIComponent(business.address.join(', '))

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/services/', label: 'Services' },
  { href: '/how-it-works/', label: 'How it works' },
  { href: '/faqs/', label: 'FAQs' },
  { href: '/contact/', label: 'Contact' },
]

export type IconName =
  | 'wifi'
  | 'cable'
  | 'shield'
  | 'camera'
  | 'monitor'
  | 'contract'
  | 'globe'
  | 'modem'
  | 'router'
  | 'devices'
  | 'home'
  | 'shop'
  | 'office'
  | 'phone'
  | 'person'
  | 'mail'
  | 'pin'
  | 'clock'

export type Service = {
  id: string
  icon: IconName
  title: string
  // The label in the Home banner.
  shortTitle: string
  text: string
  usefulWhen: string[]
  goodToKnow: string
}

export const services: Service[] = [
  {
    id: 'networks',
    icon: 'wifi',
    title: 'LAN, WAN and Wi-Fi setup',
    shortTitle: 'LAN, WAN and Wi-Fi',
    text: 'We connect your computers, phones, printers and smart devices, and link multiple office locations.',
    usefulWhen: [
      'You are moving into a new home or office',
      'Wi-Fi is weak or drops in some rooms',
      'Staff need to share files and printers',
    ],
    goodToKnow:
      'A LAN connects devices within one building. A WAN links separate locations. Wi-Fi is the wireless part of a LAN.',
  },
  {
    id: 'cabling',
    icon: 'cable',
    title: 'Structured cabling and testing',
    shortTitle: 'Structured cabling',
    text: 'Neat, organised cabling, tested to confirm that each connection works.',
    usefulWhen: [
      'You are fitting out or renovating a space',
      'Existing cables are tangled or hard to trace',
      'Desks, cameras or access points are being added',
    ],
    goodToKnow:
      'Organised cables are easier to trace, so faults and later changes are simpler to deal with.',
  },
  {
    id: 'routers',
    icon: 'router',
    title: 'Router and load balancer setup',
    shortTitle: 'Routers',
    text: 'We configure routers to manage your traffic and load balancers to share it across internet connections.',
    usefulWhen: [
      'Many people share one internet connection',
      'You have, or plan to get, two internet lines',
      'An outage would stop your work',
    ],
    goodToKnow:
      'Load balancing spreads traffic over several lines. A single download normally still uses one line at a time.',
  },
  {
    id: 'firewall',
    icon: 'shield',
    title: 'Firewall security',
    shortTitle: 'Firewall security',
    text: "A firewall checks traffic between the internet and your network, and blocks what your security rules don't allow.",
    usefulWhen: [
      'Your business keeps customer or financial data',
      'Guests use the same internet as your staff',
      'Staff connect to the office from outside',
    ],
    goodToKnow:
      'A firewall is one layer. Keep antivirus software, updates and strong passwords in place as well.',
  },
  {
    id: 'cameras',
    icon: 'camera',
    title: 'CC camera installation',
    shortTitle: 'CC cameras',
    text: 'Camera setup to help you monitor your home, shop or office.',
    usefulWhen: [
      'You want to see entrances, counters or parking',
      'You are opening a new shop or office',
      'You want recordings to refer back to',
    ],
    goodToKnow:
      'Before a visit, list the spots you want covered and how many days of recording you would like to keep.',
  },
  {
    id: 'support',
    icon: 'monitor',
    title: 'System support',
    shortTitle: 'System support',
    text: 'Help with desktop, laptop and network problems.',
    usefulWhen: [
      'A computer is slow or will not start',
      'A device cannot connect to the network',
      'A printer has stopped responding',
    ],
    goodToKnow:
      'Note any error message and when the problem began. Back up important files regularly.',
  },
  {
    id: 'amc',
    icon: 'contract',
    title: 'AMC for small and medium companies',
    shortTitle: 'AMC plans',
    text: 'Ongoing maintenance and support under a yearly contract.',
    usefulWhen: [
      'You have no in-house IT staff',
      'You want one team to call for support',
      'You prefer a yearly plan to one-off repairs',
    ],
    goodToKnow:
      'Before signing any AMC, check which equipment is covered, how visits work and whether parts are included.',
  },
  {
    id: 'internet',
    icon: 'globe',
    title: '1+1 Internet with AMC',
    shortTitle: '1+1 Internet',
    text: 'An internet offer available with our maintenance contract. Call us for the current details.',
    usefulWhen: [
      'You need an internet connection and support',
      'You are already considering an AMC',
    ],
    goodToKnow:
      'Have your address and current internet plan ready when you call, so we can discuss what suits you.',
  },
]

// zone labels the part of the path that starts at that step.
export const networkSteps: {
  icon: IconName
  title: string
  text: string
  zone?: string
}[] = [
  {
    zone: 'Outside',
    icon: 'globe',
    title: 'Internet provider',
    text: 'Brings the connection to your building by DSL, cable or fiber.',
  },
  {
    zone: 'Inside your building',
    icon: 'modem',
    title: 'Modem',
    text: "Connects your building to the provider's line.",
  },
  { icon: 'shield', title: 'Firewall', text: 'Filters unwanted traffic.' },
  {
    icon: 'router',
    title: 'Router',
    text: 'Directs traffic to and from your devices.',
  },
  {
    icon: 'devices',
    title: 'Your devices',
    text: 'Everything you use, connected by cable or Wi-Fi.',
  },
]

export const wiredOrWireless = [
  {
    topic: 'Best for',
    wired: 'Desktops, TVs and consoles',
    wireless: 'Laptops, phones and printers',
  },
  {
    topic: 'Stability',
    wired: 'Usually steadier',
    wireless: 'Varies with distance, walls and interference',
  },
  {
    topic: 'Movement',
    wired: 'Stays where the cable reaches',
    wireless: 'Use it anywhere in range',
  },
  {
    topic: 'Setup',
    wired: 'Needs a cable to each device',
    wireless: 'Needs well-placed access points',
  },
]

export const quickChecks = [
  {
    title: 'Check power and cables',
    text: 'Make sure the modem and router are on and every plug is firmly in place.',
  },
  {
    title: 'Try a second device',
    text: 'If only one device is offline, the problem is probably with that device.',
  },
  {
    title: 'Restart the modem, then the router',
    text: 'Switch both off, wait about 30 seconds, turn on the modem, then the router.',
  },
  {
    title: 'Ask your provider about an outage',
    text: 'If nothing connects after a restart, the line itself may be down.',
  },
]

export const tidyBenefits = [
  {
    title: 'Faults are easier to find',
    text: 'Organised cables can be traced from one end to the other.',
  },
  {
    title: 'Every connection is tested',
    text: 'We confirm that each cable works.',
  },
  {
    title: 'Changes are simpler',
    text: 'It is easier to add a desk, camera or access point later.',
  },
]

export const workSteps = [
  {
    title: 'Tell us what you need',
    text: 'Call us or send the contact form with your area, the type of place and what you want set up or fixed.',
  },
  {
    title: 'We visit your site',
    text: 'We look at the space, your current equipment and where devices, cables and cameras need to go.',
  },
  {
    title: 'We set it up and test it',
    text: 'We install and configure the equipment, keep the cabling neat and check that each connection works.',
  },
  {
    title: 'We stay available',
    text: 'Call us when something needs attention. Small and medium companies can choose a yearly AMC.',
  },
]

export const reasons = [
  {
    title: 'One team for everything',
    text: 'Cabling, Wi-Fi, security, cameras and support.',
  },
  {
    title: 'Suited to your size',
    text: 'Solutions for homes and for small and medium companies.',
  },
  {
    title: 'Support after installation',
    text: 'AMC plans are available.',
  },
]

// Groups the services on the About page. serviceIds match the ids in services.
export const careAreas = [
  {
    title: 'Connect',
    text: 'Getting every room, desk and device online, by cable or Wi-Fi.',
    serviceIds: ['networks', 'cabling', 'routers', 'internet'],
  },
  {
    title: 'Protect',
    text: 'Guarding your network and watching over your place.',
    serviceIds: ['firewall', 'cameras'],
  },
  {
    title: 'Support',
    text: 'Fixing problems and keeping systems maintained.',
    serviceIds: ['support', 'amc'],
  },
]

export const customers: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'home',
    title: 'Homes',
    text: 'Wi-Fi for phones, laptops and smart devices, cabling for TVs and desktops, and cameras to help you monitor your home.',
  },
  {
    icon: 'shop',
    title: 'Shops',
    text: 'CC cameras, a dependable network for your computers and printers, and help when a system stops working.',
  },
  {
    icon: 'office',
    title: 'Small and medium companies',
    text: 'Office networks, firewalls, load balancing, links between locations and yearly maintenance under an AMC.',
  },
]

export const faqGroups: {
  id: string
  icon: IconName
  title: string
  items: { question: string; answer: string }[]
}[] = [
  {
    id: 'networks',
    icon: 'wifi',
    title: 'Networks and Wi-Fi',
    items: [
      {
        question: 'Should I use wired or Wi-Fi?',
        answer:
          'Wired is usually more stable for desktops and TVs, while Wi-Fi suits mobile devices. Many places use both.',
      },
      {
        question: 'Why is my Wi-Fi weak in some rooms?',
        answer:
          'Distance, thick walls and interference from other equipment all weaken the signal. Moving the router to a central, open spot can help. Larger spaces may need more than one access point.',
      },
      {
        question: 'What does a load balancer do?',
        answer:
          'It shares your traffic across two or more internet connections. Many can also move traffic to the working line if one goes down.',
      },
      {
        question: 'What is the difference between a modem and a router?',
        answer:
          "A modem connects your building to the provider's line. A router shares that connection among your devices. Some equipment does both jobs.",
      },
    ],
  },
  {
    id: 'security',
    icon: 'shield',
    title: 'Security and cameras',
    items: [
      {
        question: 'Do I need a firewall?',
        answer:
          'If your business uses the internet, a firewall is an important layer of protection. It works best alongside antivirus software, updates and strong passwords.',
      },
      {
        question: 'How long are camera recordings kept?',
        answer:
          'It depends on the storage size, the number of cameras, the picture quality and whether they record all the time or only on movement. Tell us how many days you need when you ask about cameras.',
      },
    ],
  },
  {
    id: 'support',
    icon: 'contract',
    title: 'Support and AMC',
    items: [
      {
        question: 'What is an AMC?',
        answer:
          'An Annual Maintenance Contract is a yearly agreement for upkeep and support of your systems.',
      },
      {
        question: 'Who is an AMC for?',
        answer:
          'We offer AMCs to small and medium companies. They suit offices that want one team to call when something needs attention.',
      },
      {
        question: 'How do I request a site visit?',
        answer: `Call ${business.phone} or fill in the form on our Contact page with your name, phone number and the service you need.`,
      },
    ],
  },
]

export const beforeYouCall: { icon: IconName; text: string }[] = [
  { icon: 'home', text: 'Your area and the type of place: home, shop or office' },
  {
    icon: 'devices',
    text: 'Roughly how many people and devices will use the network',
  },
  { icon: 'monitor', text: 'What you need, or what has stopped working' },
  { icon: 'globe', text: 'Your current internet provider, if you have one' },
]
