/**
 * Central business configuration for OM JEWELLERS.
 * Brand name, owner names, phone numbers, and address remain untranslated
 * across both English and Hindi modes.
 */
export const BUSINESS = {
  name: 'OM JEWELLERS',
  brandSymbol: 'ॐ',

  // Equal co-owners — displayed equally throughout the website
  owners: [
    {
      id: 'santosh',
      name: 'Santosh Soni',
      phoneDisplay: '+91 83036 42030',
      phoneRaw: '8303642030',
      telLink: 'tel:+918303642030',
      whatsappLink: 'https://wa.me/918303642030',
      whatsappWithMessage: (text) =>
        `https://wa.me/918303642030?text=${encodeURIComponent(text)}`,
    },
    {
      id: 'aman',
      name: 'Aman Soni',
      phoneDisplay: '+91 63075 73098',
      phoneRaw: '6307573098',
      telLink: 'tel:+916307573098',
      whatsappLink: 'https://wa.me/916307573098',
      whatsappWithMessage: (text) =>
        `https://wa.me/916307573098?text=${encodeURIComponent(text)}`,
    },
  ],

  address: {
    line1: 'Hanumant Puram, Near Tripula,',
    line2: 'Raebareli, Uttar Pradesh, India.',
    short: 'Hanumant Puram, Near Tripula, Raebareli',
    full: 'Hanumant Puram, Near Tripula, Raebareli, Uttar Pradesh, India.',
  },

  hours: {
    display: '9:00 AM – 9:00 PM',
  },

  maps: {
    // Verified Google Maps embed provided by the business owner
    embedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7156.802925842587!2d81.22210621833803!3d26.24863083905279!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399ba3003612cde5%3A0xd41f696f0cdca760!2sOM%20jwellers!5e0!3m2!1sen!2sin!4v1797782526994!5m2!1sen!2sin',
    directionsUrl:
      'https://www.google.com/maps?cid=15285051585996826464',
  },

  externalRates: {
    url: 'https://www.ibjarates.com/',
    goldUrl: 'https://www.ibjarates.com/',
    silverUrl: 'https://www.ibjarates.com/',
  },
}

export const NAV_ROUTES = [
  { key: 'home', path: '/' },
  { key: 'collections', path: '/collections' },
  { key: 'bridal', path: '/bridal' },
  { key: 'about', path: '/about' },
  { key: 'contact', path: '/contact' },
]
