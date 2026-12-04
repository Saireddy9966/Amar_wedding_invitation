export interface PhotoItem {
  id: string;
  src: string;
  fallbackSrc: string;
  alt: string;
  caption: string;
  subcaption: string;
  aspect: 'portrait' | 'landscape';
  objectPosition?: string;
}

export const WEDDING_DATA = {
  projectTitle: "Rachamallu's Wedding",
  invocation: 'Shree Ganeshaya Namaha',
  teluguBlessing: 'శ్రీ గణేశాయ నమః • శుభ వివాహ ఆహ్వానము',
  blessingsLine: 'With the blessings of God and elders',
  groom: {
    name: 'Dr. Amareshwar',
    formalName: 'Chi. Dr. Amareshwar',
    photoWebp: '/images/groom.webp',
    photoJpg: '/images/groom.jpg',
    alt: 'Groom Dr. Amareshwar in ivory suit with traditional wedding garland',
  },
  bride: {
    name: 'Chandana',
    formalName: 'Chi. La. Sow. Chandana',
    photoWebp: '/images/bride.webp',
    photoJpg: '/images/bride.jpg',
    alt: 'Bride Chandana in peach silk saree with traditional wedding garland',
  },
  couple: {
    subtitle: 'Two Hearts, One Beautiful Journey',
    dateBanner: '13 | DECEMBER | 2026',
    dualDatesBanner: '13 & 14 DECEMBER 2026',
    footerTagline: 'Together Forever, Blessed by Love',
    footerSignoff: 'With Love & Blessings,',
    familySignoff: 'Rachamallu Family',
  },
  brideParents: {
    names: 'Sri Peta Suresh Babu – Smt. Latha',
    location: 'Padugupadu Village, Kovuru Mandal, Nellore District.',
  },
  ceremony: {
    heading: 'THE WEDDING CEREMONY',
    dateLabel: 'Sunday, 13 December 2026',
    invitationMessage:
      'Solicit your gracious presence with Family & Friends on the auspicious occasion of the marriage of our Son.',
    muhurtham: {
      date: '13 December 2026',
      day: 'Sunday',
      time: '07:43 PM',
      nakshatram: 'Sravana Nakshatram',
      lagnam: 'Mithuna Lagnam',
      isoIST: '2026-12-13T19:43:00+05:30',
      endIsoIST: '2026-12-13T23:00:00+05:30',
    },
    venue: {
      heading: 'JOIN US FOR THE WEDDING',
      name: 'K.V.S. FUNCTION HALL',
      address: 'Main Road, Kovuru Village, Nellore District.',
      dinner: 'Dinner: 8:00 PM.',
      mapsUrl: 'https://maps.app.goo.gl/xr24HFYd6JWDPdW17?g_st=aw',
    },
  },
  reception: {
    heading: 'RECEPTION',
    date: 'MONDAY, 14 DECEMBER 2026',
    time: '7:00 PM',
    isoIST: '2026-12-14T19:00:00+05:30',
    endIsoIST: '2026-12-14T22:30:00+05:30',
    venueName: 'STAR CONVENTION',
    address: 'Beside Bharath Petrol Bunk, Guntur Road, Ongole, Prakasam District.',
    dinner: 'Dinner: 7:00 PM.',
    // Configurable Reception Maps URL: leave empty until the exact link is supplied
    mapsUrl: (import.meta.env.VITE_RECEPTION_MAPS_URL as string | undefined) || '',
  },
  family: {
    complimentsHeading: 'WITH BEST COMPLIMENTS FROM',
    compliments: [
      'Sri K. Srikanth',
      'Smt. Lakshmi Prasanna Sowmya',
      'Chi. Yegneswar',
      'And Near & Dear.',
    ],
    hostsHeading: 'WEDDING HOSTS',
    hosts: ['Rachamallu Raghava Siva Prasad', 'Smt. Devi Shylaja'],
  },
  whatsappShareText:
    'With great happiness, we invite you and your family to celebrate the wedding of Dr. Amareshwar & Chandana on 13 December 2026. Your gracious presence will make our celebration more special. Please join us!',
  photos: [
    {
      id: 'couple-portrait',
      src: '/images/couple-portrait.webp',
      fallbackSrc: '/images/couple-portrait.jpg',
      alt: 'Dr. Amareshwar and Chandana together wearing floral garlands before Shiva Parvati backdrop',
      caption: 'Dr. Amareshwar ❤️ Chandana',
      subcaption: 'Blessed under the sacred grace of Lord Shiva & Goddess Parvati',
      aspect: 'landscape',
    },
    {
      id: 'couple-full',
      src: '/images/couple-full.webp',
      fallbackSrc: '/images/couple-full.jpg',
      alt: 'Full portrait of Chandana and Dr. Amareshwar dressed in traditional attire with garlands',
      caption: 'A Sacred Union',
      subcaption: 'Two souls bound in love, grace, and timeless Telugu tradition',
      aspect: 'portrait',
      objectPosition: 'object-top',
    },
    {
      id: 'couple-gaze',
      src: '/images/couple-gaze.webp',
      fallbackSrc: '/images/couple-gaze.jpg',
      alt: 'Dr. Amareshwar and Chandana holding hands and gazing at each other before the Lord Shiva and Goddess Parvati backdrop',
      caption: 'Eyes Full of Forever',
      subcaption: 'Standing hand in hand before the eternal grace of Lord Shiva & Goddess Parvati',
      aspect: 'portrait',
      objectPosition: 'object-[50%_28%]',
    },
    {
      id: 'couple-ritual',
      src: '/images/couple-ritual.webp',
      fallbackSrc: '/images/couple-ritual.jpg',
      alt: 'Dr. Amareshwar and Chandana holding the auspicious green-and-gold ceremonial mirror platter under the floral mandapam',
      caption: 'Auspicious Beginnings',
      subcaption: 'Holding the sacred wedding platter amidst floral blessings and cherished traditions',
      aspect: 'portrait',
      objectPosition: 'object-top',
    },
    {
      id: 'couple-garlands',
      src: '/images/couple-garlands.webp',
      fallbackSrc: '/images/couple-garlands.jpg',
      alt: 'Dr. Amareshwar and Chandana smiling together while holding fresh rose and jasmine wedding garlands',
      caption: 'Garlands of Love',
      subcaption: 'Exchanging fragrant rose and jasmine garlands beneath the mandapam canopy',
      aspect: 'portrait',
      objectPosition: 'object-top',
    },
    {
      id: 'groom-portrait',
      src: '/images/groom.webp',
      fallbackSrc: '/images/groom.jpg',
      alt: 'Portrait of Groom Chi. Dr. Amareshwar smiling in ivory suit and rose-jasmine garland',
      caption: 'Chi. Dr. Amareshwar',
      subcaption: 'The Groom',
      aspect: 'portrait',
      objectPosition: 'object-top',
    },
    {
      id: 'bride-portrait',
      src: '/images/bride.webp',
      fallbackSrc: '/images/bride.jpg',
      alt: 'Portrait of Bride Chi. La. Sow. Chandana in peach silk saree with jasmine-rose garland',
      caption: 'Chi. La. Sow. Chandana',
      subcaption: 'The Bride',
      aspect: 'portrait',
      objectPosition: 'object-top',
    },
  ] as PhotoItem[],
};

export function buildGoogleCalendarUrl(params: {
  title: string;
  startIso: string;
  endIso: string;
  location: string;
  details: string;
}): string {
  const formatUtc = (iso: string) => {
    const d = new Date(iso);
    return d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  };
  const query = new URLSearchParams({
    action: 'TEMPLATE',
    text: params.title,
    dates: `${formatUtc(params.startIso)}/${formatUtc(params.endIso)}`,
    location: params.location,
    details: params.details,
  });
  return `https://calendar.google.com/calendar/render?${query.toString()}`;
}
