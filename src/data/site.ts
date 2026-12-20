/** Site-wide facts. Edit here; every page reads from this file. */
export const site = {
  name: 'Cyber Security @ TU Delft',
  institution: 'TU Delft',
  url: 'https://cys.ewi.tudelft.nl',
  mission:
    'We study how real systems are attacked and how to defend them, from Internet-scale measurement to operating systems to cryptographic protocols.',
  unit: ['Department of Intelligent Systems', 'Faculty of Electrical Engineering, Mathematics and Computer Science'],
  address: {
    building: 'Building 28',
    street: 'Van Mourik Broekmanweg 6',
    city: '2628 XE Delft',
    country: 'The Netherlands',
    map: 'https://www.openstreetmap.org/search?query=Van%20Mourik%20Broekmanweg%206%20Delft',
  },
  repo: 'https://github.com/HarmGriffioen/cys.ewi.tudelft.nl',
  links: [
    { label: 'TU Delft', href: 'https://www.tudelft.nl/en/' },
    { label: 'Faculty of EEMCS', href: 'https://www.tudelft.nl/en/eemcs' },
    { label: 'MSc Computer Science', href: 'https://www.tudelft.nl/en/education/programmes/masters/cs/msc-computer-science' },
  ],
} as const;

export const nav = [
  { href: '/research/', label: 'Research' },
  { href: '/people/', label: 'People' },
  { href: '/publications/', label: 'Publications' },
  { href: '/news/', label: 'News' },
  { href: '/teaching/', label: 'Teaching' },
  { href: '/contact/', label: 'Contact' },
] as const;
