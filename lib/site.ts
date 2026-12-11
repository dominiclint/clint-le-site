// Edit these once and every page updates.
export const site = {
  name: 'Clint-Le-Site',
  tagline: 'Design that moves you.',
  whatsapp: '2340000000000', // international format, no "+"
  email: 'hello@clint-le-site.com',
  instagram: '#',
  linkedin: '#',
  dribbble: '#',
};

export const waLink = (msg = "Hi Clint, I'm interested in a website design project.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;
