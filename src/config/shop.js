// Edit this file to change the shop details shown across the site.
export const SHOP = {
  name: 'Minestone',
  tagline: 'Fine jewellery, seen in person.',
  phone: '+91 70929 94565',
  phoneHref: 'tel:+917092994565',
  whatsapp: '917092994565', // country code + number, digits only
  email: 'hello@minestone.in',
  address: ['Minestone Jewellers', '21, JR Tower, Amman sanathi', 'Karaikudi, Tamil Nadu'],
  mapsUrl: 'https://maps.google.com/?q=21+JR+Tower+Amman+sanathi+Karaikudi',
  hours: [
    ['Monday to Saturday', '10:00 am to 8:30 pm'],
    ['Sunday', '11:00 am to 6:00 pm'],
  ],
};

export const waLink = (text) =>
  `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;
