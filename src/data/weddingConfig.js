/**
 * Centralized Wedding Configuration
 * ---------------------------------------------------------------------------
 * Edit this file to customize the couple's names, parents, dates, events,
 * photography, wedding film URL, live stream URL, and venue details.
 */
export const weddingConfig = {
  couple: {
    groomFirstName: 'Divesh',
    groomFullName: 'Divesh Prajapati',
    groomTitle: 'The Groom',
    groomParents: 'Son of Shri Ramnandan Pandit',
    groomAddress: 'Village - Bishunpur, Post - Kanhaiya Ganj, PS - Telhara, Nalanda, Bihar 801306',
    groomPhone: '8340222948',
    whatsappNumber: '918340222948',
    groomBio:
      'Village - Bishunpur, Post - Kanhaiya Ganj, PS - Telhara, Nalanda 801306 • Rooted in family values, warmth, and timeless traditions.',
    groomImage: '/images/groom-aarav.jpg',

    brideFirstName: 'Kajal',
    brideFullName: 'Kajal Prajapati',
    brideTitle: 'The Bride',
    brideParents: 'Daughter of Shri Mukesh Pandit',
    brideAddress: 'Hisua, Nawada, Bihar',
    brideBio:
      'Hisua, Nawada, Bihar • Graceful, kind-hearted, and excited to begin a lifelong journey blessed by both families.',
    brideImage: '/images/bride-meera.jpg',

    initials: 'D&K',
    monogram: 'DK',
    hashtag: '#DiveshKiKajal',
  },

  hero: {
    preTitle: 'Together with our families',
    invitationLine: 'Joyfully invite you to celebrate the beginning of their forever',
    dateDisplay: '10 – 14 March 2027',
    primaryDateDisplay: '14 March 2027',
    locationDisplay: 'Hisua, Nawada • Bihar',
  },

  countdown: {
    // ISO 8601 timestamp with +05:30 (IST) offset for Barati & Ratri Me Shubh Bibah
    targetIso: '2027-03-14T18:00:00+05:30',
    targetLabel: '14 March 2027 • Barati & Ratri Me Shubh Bibah (6:00 PM IST)',
  },

  events: [
    {
      id: 'tilak',
      name: 'तिलक समारोह',
      date: '10 मार्च 2027 (10/03/2027)',
      time: 'सुबह 11:00 बजे से',
      venue: 'ग्राम - बिशुनपुर, पोस्ट - कन्हैया गंज, थाना - तेल्हाड़ा, नालंदा 801306',
      attire: 'पारंपरिक मांगलिक परिधान',
      description:
        'दोनों परिवारों के पावन मिलन, वैदिक मंत्रोच्चार, आशीर्वाद और आत्मीय सत्कार के साथ शुभ तिलक उत्सव।',
      icon: 'sparkles',
    },
    {
      id: 'matkor',
      name: 'मटकोर',
      date: '11 मार्च 2027 (11/03/2027)',
      time: 'शाम 4:00 बजे से',
      venue: 'ग्राम - बिशुनपुर, पोस्ट - कन्हैया गंज, थाना - तेल्हाड़ा, नालंदा 801306',
      attire: 'केसरिया, पीला एवं क्रीम',
      description:
        'पारंपरिक लोकगीतों, धरती माता के पूजन और सपरिवार हर्षोल्लास के साथ मांगलिक मटकोर रस्म।',
      icon: 'sun',
    },
    {
      id: 'mandap-devpujan',
      name: 'मंडप एवं देवपूजन (मेहंदी)',
      date: '12 मार्च 2027 (12/03/2027)',
      time: 'सुबह 10:00 बजे से',
      venue: 'ग्राम - बिशुनपुर, पोस्ट - कन्हैया गंज, थाना - तेल्हाड़ा, नालंदा 801306',
      attire: 'पारंपरिक हरा, पीला एवं सुनहरा',
      description:
        'पावन विवाह मंडप की स्थापना, कुलदेवता व देवपूजन अनुष्ठान तथा सुहागन मेहंदी उत्सव की मधुर रस्में।',
      icon: 'flame',
    },
    {
      id: 'bhatmani-ghirhari',
      name: 'भतमानी एवं घृतढारी / घिढ़ारी (हल्दी)',
      date: '13 मार्च 2027 (13/03/2027)',
      time: 'दोपहर 12:00 बजे से',
      venue: 'ग्राम - बिशुनपुर, पोस्ट - कन्हैया गंज, थाना - तेल्हाड़ा, नालंदा 801306',
      attire: 'पीला, शाही बैंगनी एवं सुनहरा',
      description:
        'स्नेहभोज भतमानी, पावन हल्दी एवं घृतढारी (घिढ़ारी) की रस्में, मंगल गीत और स्वजनों के संग आनंदमय उत्सव।',
      icon: 'music',
    },
    {
      id: 'barati-bivah',
      name: 'बारात एवं रात्रि में शुभ विवाह',
      date: '14 मार्च 2027 (14/03/2027)',
      time: 'शाम 6:00 बजे (सुरक्षित वाहनों से प्रस्थान) • रात्रि में शुभ विवाह',
      venue: 'प्रस्थान: ग्राम - बिशुनपुर, नालंदा 801306 → शुभ विवाह: हिसुआ, नवादा',
      attire: 'शाही भारतीय विवाह परिधान',
      description:
        'शाम 6:00 बजे ग्राम - बिशुनपुर, नालंदा 801306 से सुरक्षित वाहनों द्वारा बारात हिसुआ, नवादा के लिए प्रस्थान करेगी, जहाँ रात्रि में शुभ विवाह सम्पन्न होगा।',
      icon: 'heart',
    },
  ],

  gallery: [
    {
      id: 'palace-courtyard',
      src: '/images/gallery-1-palace.jpg',
      alt: 'Illuminated heritage courtyard decorated with diyas, purple canopies, and marigold garlands',
      caption: 'Twilight Courtyard Illumination',
      category: 'Tilak & Welcome',
    },
    {
      id: 'royal-mandap',
      src: '/images/gallery-2-mandap.jpg',
      alt: 'Sacred outdoor wedding mandap decorated with golden pillars, jasmine, and roses',
      caption: 'The Sacred Mandap & Devpujan',
      category: 'Mandap & Bivah',
    },
    {
      id: 'haldi-mornings',
      src: '/images/gallery-3-haldi.jpg',
      alt: 'Sunlit courtyard ritual setup with brass bowls of marigold petals and turmeric',
      caption: 'Matkor & Gidhari Blessings',
      category: 'Pre-Wedding Rituals',
    },
    {
      id: 'sangeet-ballroom',
      src: '/images/gallery-4-sangeet.jpg',
      alt: 'Festive evening hall with chandeliers, royal plum velvet drapery, and golden backdrop',
      caption: 'Bhatmani Evening Celebrations',
      category: 'Bhatmani & Music',
    },
    {
      id: 'couple-promenade',
      src: '/images/gallery-5-couple.jpg',
      alt: 'Divesh and Kajal walking hand in hand beneath a carved sandstone arch at golden hour',
      caption: 'A Quiet Moment Under the Arches',
      category: 'Divesh & Kajal',
    },
    {
      id: 'reception-fireworks',
      src: '/images/gallery-6-fireworks.jpg',
      alt: 'Golden fireworks blooming in the royal night sky for the wedding celebration',
      caption: 'Barati & Ratri Me Bivah Finale',
      category: 'Hisua, Nawada',
    },
  ],

  video: {
    sectionTitle: 'Our Wedding Film',
    subtitle: 'A glimpse into our journey, our families, and the joyous celebrations ahead',
    posterImage: '/images/gallery-5-couple.jpg',
    // Paste any standard YouTube (watch, youtu.be, embed) or Vimeo URL here.
    videoUrl: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
    durationLabel: '3:45 • Save the Date Film',
  },

  venue: {
    name: 'Marriage Location — Hisua',
    cityState: 'Hisua, Nawada, Bihar, India',
    address: 'Hisua, District Nawada, Bihar 805103, India',
    groomResidence: 'Village - Bishunpur, Post - Kanhaiya Ganj, PS - Telhara, Nalanda, Bihar 801306',
    contactPhone: '8340222948',
    weddingDateText: 'Sunday, 14 March 2027 (Barati & Ratri Me Shubh Bibah)',
    arrivalTimeText: 'Barati Welcome at 6:00 PM IST • Ratri Me Shubh Bibah throughout the auspicious evening',
    coordinates: {
      lat: 25.1821865,
      lng: 85.1675197,
    },
    mapPinLabel: 'Divesh Kumar Nirala Home • Bishunpur, Nalanda',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=25.1821865,85.1675197&z=15&output=embed',
    directionsUrl: 'https://maps.app.goo.gl/XiQ6pKyjDBc2iE6b6',
    conciergeNote:
      'For Barati coordination, directions, or travel assistance from Nalanda & Nawada, please call Shri Ramnandan Pandit / Divesh Prajapati at +91 8340222948.',
  },

  liveStream: {
    title: 'Watch Live',
    subtitle: 'For loved ones blessing us from afar',
    scheduleText: 'Live Broadcast Begins • 14 March 2027 at 6:30 PM IST',
    description:
      'Distance cannot dim your blessings. Join Divesh & Kajal’s Barati & Ratri Me Bivah live from Hisua, Nawada in high definition.',
    posterImage: '/images/gallery-2-mandap.jpg',
    // Set to your YouTube Live / Vimeo / streaming URL when ready.
    // Leave as "" to display the friendly "Live stream link will be added soon" state.
    streamUrl: '',
  },

  share: {
    title: 'Divesh Prajapati & Kajal Prajapati — Royal Wedding Invitation',
    text: 'With the blessings of Shri Ramnandan Pandit & Shri Mukesh Pandit, you are warmly invited to the wedding of Divesh Prajapati & Kajal Prajapati (10–14 March 2027) at Hisua, Nawada, Bihar. View invitation & RSVP:',
  },

  footer: {
    blessing: 'With Love and Blessings',
    tagline: 'Made with love for our special day',
  },
}
