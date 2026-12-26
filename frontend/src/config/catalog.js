export const catalogPdf = '/catalog/Catalogue-JayTraders.pdf';

export const productLines = [
  {
    name: 'Industrial Pipes',
    slug: 'industrial-pipes',
    image: '/images/line-pipes.webp',
    description: 'Seamless and ERW pipes for process lines and boilers.',
  },
  {
    name: 'IBR Fittings & Flanges',
    slug: 'ibr-materials',
    image: '/images/line-ibr-fittings.webp',
    description: 'Pipe fittings, flanges, and pressure plates for boiler applications.',
  },
  {
    name: 'Industrial Valves',
    slug: 'industrial-valves',
    image: '/images/line-valves.webp',
    description: 'Gate, globe, ball, and pneumatic valves for flow control.',
  },
  {
    name: 'Engineering Hardware',
    slug: 'engineering-hardware',
    image: '/images/line-hardware.webp',
    description: 'Welding consumables, abrasives, and workshop tools.',
  },
  {
    name: 'Pharma Materials',
    slug: 'pharma-materials',
    image: '/images/line-pharma.webp',
    description: 'Moisture-barrier aluminium packaging for pharmaceutical storage.',
  },
];

export const business = {
  email: 'jaytraders2008@gmail.com',
  phones: ['+91 99250 31497', '+91 99043 01497'],
  address: '303/1/2 Makarpura GIDC, near Telephone Exchange, Vadodara, Gujarat 390010',
  directions: 'https://www.google.com/maps/search/?api=1&query=Jay+Traders+Makarpura+GIDC+Vadodara',
};

export const telHref = (phone) => 'tel:' + phone.replace(/\s/g, '');

export const quoteHref = (product) => '/contact?product=' + encodeURIComponent(product);

export const findLine = (slug) => productLines.find((line) => line.slug === (slug || '').toLowerCase().trim());
