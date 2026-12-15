export type Ink = { id: string; name: string; hex: string }

export type Project = {
  id: string
  title: string
  blurb: string
  tech: string
  link: { label: string; href: string }
  ground: string
  ink: string
  /** The folk print standing in for the project, and why. */
  print: { vi: string; en: string; why: string; ratio: number; alt: string }
  /**
   * Captions for the real screenshots on the back (art/r-<id>-<n>.webp), in the
   * order someone would meet them in the app. Four at most.
   */
  shots: string[]
  /** Width / height of the screenshots, when they are not 1440 by 900. */
  shotRatio?: number
  /** Printing order: lightest block first, black key block last. */
  inks: Ink[]
}

const gh = 'https://github.com/jackhoang99/'

/** Newest first. */
export const projects: Project[] = [
  {
    id: 'coconut',
    title: 'Scooch',
    blurb:
      'A phone app for eating with new people in Vietnam. Browse tables by dish, price and topic, tap an empty stool to ask for it, and the host decides. The address stays hidden until you have a seat. In Vietnamese and English.',
    tech: 'React Native, Expo, TypeScript, Node.js',
    link: { label: 'Scooch on GitHub', href: gh + 'scooch' },
    ground: '#b3125a',
    ink: '#fff6e6',
    print: {
      vi: 'Hứng dừa',
      en: 'Catching coconuts',
      why: 'Its verse says one climbs, one catches, and there is just enough for two. Food is better shared.',
      ratio: 1292 / 1230,
      alt: 'Folk print on golden paper of a man up a coconut palm handing coconuts down to a woman who catches them in her skirt, with two children at the foot of the tree',
    },
    shots: ['Find a table you like', 'Ask for an empty stool', 'Or host your own', 'Chat, eat and swap stickers'],
    inks: [
      { id: 'yellow', name: 'Yellow', hex: '#e2ac2a' },
      { id: 'pink', name: 'Pink', hex: '#e4ae98' },
      { id: 'white', name: 'White', hex: '#d3cbc4' },
      { id: 'green', name: 'Green', hex: '#656325' },
      { id: 'red', name: 'Red', hex: '#961e0c' },
      { id: 'black', name: 'Black', hex: '#251710' },
    ],
  },
  {
    id: 'pigs',
    title: 'Soulbond',
    blurb:
      'A pixel-art game for two, played live from separate screens. Answer in secret and see if you match, sketch a prompt for your partner to guess, and fill a shared heart bar to unlock things for your room.',
    tech: 'Next.js, TypeScript, Tailwind CSS, Supabase',
    link: { label: 'Soulbond on GitHub', href: gh + 'SoulBond' },
    ground: '#f4b41a',
    ink: '#2a1712',
    print: {
      vi: 'Lợn đàn',
      en: 'The sow and her piglets',
      why: 'The swirls on each pig are yin and yang, two halves that fit together.',
      ratio: 1300 / 946,
      alt: 'Folk print of a purple sow with yellow, green and red piglets marked with swirls',
    },
    shots: [
      'Create a room or join one',
      'Dress up your characters',
      'Answer in secret and try to match',
      'Draw a prompt for your partner to guess',
    ],
    shotRatio: 1500 / 765,
    inks: [
      { id: 'yellow', name: 'Yellow', hex: '#f0a81c' },
      { id: 'green', name: 'Green', hex: '#2b7a2b' },
      { id: 'red', name: 'Red', hex: '#a8302a' },
      { id: 'purple', name: 'Purple', hex: '#43209a' },
      { id: 'black', name: 'Black', hex: '#17121c' },
    ],
  },
  {
    id: 'mice',
    title: 'Watch Party',
    blurb:
      'Share a room code and everyone sees the same frame. Play, pause and seek stay in sync across YouTube, direct video links and other streaming sites through a browser extension, with live chat and video calls alongside.',
    tech: 'Node.js, Express, Socket.IO, WebRTC',
    link: { label: 'Watch Party on GitHub', href: gh + 'watchparty' },
    ground: '#b8291a',
    ink: '#fff6e6',
    print: {
      vi: 'Đám cưới chuột',
      en: 'The mice’s wedding',
      why: 'A whole village moving in step, with gifts for the cat so the party can carry on.',
      ratio: 1300 / 849,
      alt: 'Folk print of mice carrying a bride in a palanquin while others bring gifts to a large cat',
    },
    shots: [
      'Start a room or join one',
      'Watch and chat together',
      'Turn on your camera and call',
      'Sync any other site with the extension',
    ],
    inks: [
      { id: 'yellow', name: 'Yellow', hex: '#d6a431' },
      { id: 'red', name: 'Red', hex: '#8f2f20' },
      { id: 'black', name: 'Black', hex: '#241d1d' },
    ],
  },
  {
    id: 'tiger',
    title: 'Same Scene',
    blurb:
      'A Chrome extension that opens a chat beside any YouTube or Netflix video, shared with everyone who has the extension and is watching the same thing. Messages are tied to the scene they were written about and stay hidden until you reach it, so nothing gets spoiled.',
    tech: 'TypeScript, React, Socket.IO, MongoDB',
    link: { label: 'Same Scene on GitHub', href: gh + 'same-scene' },
    ground: '#0b4461',
    ink: '#fff6e6',
    print: {
      vi: 'Ngũ hổ',
      en: 'A detail from The Five Tigers',
      why: 'Eyes wide and fixed on the scene, like everyone else watching along with you.',
      ratio: 1400 / 983,
      alt: 'Folk print of a white tiger’s face with huge green eyes and long whiskers, against a blue sky and curling gold clouds',
    },
    shots: ['Open any video and pick a name', 'Chat with everyone watching it', 'Or watch together in sync'],
    inks: [
      { id: 'gold', name: 'Gold', hex: '#c08d5c' },
      { id: 'blue', name: 'Blue', hex: '#1f7fa3' },
      { id: 'green', name: 'Green', hex: '#55a867' },
      { id: 'red', name: 'Red', hex: '#dd2a14' },
      { id: 'black', name: 'Black', hex: '#1b1514' },
    ],
  },
]
