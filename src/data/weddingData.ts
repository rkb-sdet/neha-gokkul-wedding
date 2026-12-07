export interface WeddingEvent {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  day: string;
  time: string;
  venueId: 'haldwani' | 'krishnagiri';
  dressCode?: string;
}

export const WEDDING_DATA = {
  invocation: '|| Shri Ganeshaya Namah ||',
  couple: {
    bride: {
      firstName: 'Neha',
      fullName: 'Neha Latwal',
      parents: 'Daughter of Late Shri Dharmendra Singh Latwal & Smt. Madhvi Singh',
      grandparents: 'Granddaughter of Late Shri Diwan Singh Latwal & Late Smt. Bhagirathi Devi',
      hometown: 'Lamachaur, Haldwani (Uttarakhand)',
    },
    groom: {
      firstName: 'Gokkul',
      fullName: 'Budol Prakash Gokkul',
      shortName: 'Gokkul B P',
      parents: 'Son of Budol Chandran Prakash (Prakash C) & Prakash Indumathi (Indumathi P)',
      brother: 'Budol Prakash Kabil Karthick (Kabil Karthick B P)',
      hometown: 'M.C. Palli, Krishnagiri, Tamil Nadu - 635120',
    },
    weddingDateISO: '2027-01-20T10:00:00+05:30', // Live countdown target
  },

  venues: {
    haldwani: {
      name: "Latwal Niwas (Bride's Residence)",
      address: 'Village Nathupur, Lamachaur, Haldwani, Dist. Nainital, Uttarakhand',
      // TODO: Replace with exact Haldwani Google Maps pin URL later
      mapUrl: 'https://maps.google.com/?q=Lamachaur+Haldwani+Uttarakhand',
    },
    krishnagiri: {
      name: 'Ramakrishna Mahal',
      address: 'Near Kaattinayanapalli Temple, Old Madras Road, Giddampatti, Krishnagiri, Tamil Nadu - 635002',
      // TODO: Replace with exact Ramakrishna Mahal Google Maps pin URL later
      mapUrl: 'https://maps.google.com/?q=Ramakrishna+Mahal+Krishnagiri+Tamil+Nadu',
    },
  },

  events: [
    // Saturday, 16 January 2027 — Bride's Residence, Haldwani
    {
      id: 'ganesh-pujan',
      title: 'Ganesh Pujan',
      subtitle: 'Auspicious Beginning & Prayers',
      date: '16 January 2027',
      day: 'Saturday',
      time: '8:00 AM',
      venueId: 'haldwani',
    },
    {
      id: 'haldi',
      title: 'Haldi Utsav',
      subtitle: 'A Splash of Turmeric & Joy',
      date: '16 January 2027',
      day: 'Saturday',
      time: '10:00 AM',
      venueId: 'haldwani',
      dressCode: 'Shades of Yellow & Marigold',
    },
    {
      id: 'sneh-bhoj',
      title: 'Sneh Bhoj',
      subtitle: 'Festive Family Lunch',
      date: '16 January 2027',
      day: 'Saturday',
      time: '1:00 PM',
      venueId: 'haldwani',
    },
    {
      id: 'sangeet',
      title: 'Sangeet Utsav',
      subtitle: 'Music, Dance & Celebration',
      date: '16 January 2027',
      day: 'Saturday',
      time: '2:00 PM',
      venueId: 'haldwani',
      dressCode: 'Vibrant Festive Ethnic',
    },
    {
      id: 'mehendi',
      title: 'Mehendi Ceremony',
      subtitle: 'Henna & Folk Melodies',
      date: '16 January 2027',
      day: 'Saturday',
      time: '6:00 PM',
      venueId: 'haldwani',
      dressCode: 'Emerald & Sage Green',
    },
    {
      id: 'swaruchi-bhoj',
      title: 'Swaruchi Bhoj',
      subtitle: 'Evening Dinner',
      date: '16 January 2027',
      day: 'Saturday',
      time: '8:00 PM',
      venueId: 'haldwani',
    },

    // Wednesday, 20 January 2027 — Ramakrishna Mahal, Krishnagiri
    {
      id: 'shubh-vivah',
      title: 'Shubh Vivah',
      subtitle: 'The Sacred Wedding Ceremony',
      date: '20 January 2027',
      day: 'Wednesday',
      time: '10:00 AM',
      venueId: 'krishnagiri',
      dressCode: 'Traditional Royal Silk & Ethnic',
    },
    {
      id: 'swagat-samaroh',
      title: 'Swagat Samaroh',
      subtitle: 'Grand Wedding Reception',
      date: '20 January 2027',
      day: 'Wednesday',
      time: '6:00 PM',
      venueId: 'krishnagiri',
      dressCode: 'Evening Formals & Heritage Wear',
    },

    // Thursday, 21 January 2027 — Ramakrishna Mahal, Krishnagiri
    {
      id: 'shubh-vidaai',
      title: 'Shubh Vidaai',
      subtitle: 'Warm Blessings & Farewell',
      date: '21 January 2027',
      day: 'Thursday',
      time: '9:00 AM',
      venueId: 'krishnagiri',
    },
  ] as WeddingEvent[],

  family: {
    blessingsFrom: [
      'Late Shri Diwan Singh Latwal & Late Smt. Bhagirathi Devi (Grandparents)',
      'Late Shri Dharmendra Singh Latwal & Smt. Madhvi Singh (Parents)',
    ],
    welcomingElders: {
      grandfathers: [
        'Shri Pan Singh',
        'Shri Puran Singh',
        'Shri Devendra Singh',
        'Shri Mahesh Singh',
        'Shri Bhim Singh',
        'Shri Deepak Singh',
      ],
      uncles: [
        'Shri Narendra Singh',
        'Shri Govind',
        'Shri Dinesh',
        'Shri Pawan',
        'Shri Mayank',
      ],
    },
    hosts: 'Late Shri Dharmendra Singh Latwal (Father), Smt. Madhvi Singh (Mother) & Entire Latwal Family',
    eagerlyAwaiting: {
      sisters: ['Deepa', 'Manju', 'Nikita', 'Aarti', 'Rashmi'],
      brothers: ['Saurabh', 'Shubham'],
    },
    groomFamily: {
      parents: 'Budol Chandran Prakash (Prakash C) & Prakash Indumathi (Indumathi P)',
      brother: 'Budol Prakash Kabil Karthick (Kabil Karthick B P)',
    },
    contacts: [
      { label: 'Family Contact 1', phone: '+919616980852', display: '+91 96169 80852' },
      { label: 'Family Contact 2', phone: '+919818599140', display: '+91 98185 99140' },
    ],
  },
};