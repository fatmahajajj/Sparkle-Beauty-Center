const media = (file) => `${import.meta.env.BASE_URL}media/${file}`

export const asset = media

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/creativity', label: 'Our creativity' },
  { to: '/appointment', label: 'Appointment' },
  { to: '/contact', label: 'Contact us' },
]

export const services = [
  { id: 'makeup', icon: '💄', title: 'Professional Makeup', text: 'Makeup for events, brides, and evening occasions.' },
  { id: 'contour', icon: '✨', title: 'Contour', text: 'Expert facial contouring to highlight natural beauty.' },
  { id: 'skincare', icon: '🌸', title: 'Skin Care', text: 'Deep cleansing, masks, exfoliation, and hydration treatments.' },
  { id: 'hair', icon: '💇‍♀️', title: 'Hair Styling', text: 'Haircuts, coloring, and bridal or evening hairstyle.' },
  { id: 'nails', icon: '💅', title: 'Nail Care', text: 'Manicure, pedicure, and nail extensions.' },
  { id: 'lashes', icon: '👁️', title: 'Eyebrow & Eyelash Services', text: 'Tinting, lifting, and eyelash extensions.' },
  { id: 'offers', icon: '🎁', title: 'Seasonal Offers', text: 'Packages for holidays and occasions.' },
]

export const gallery = [
  { src: media('p1.jpeg'), alt: 'Graduate 1: bridal makeup with a pearl hair vine' },
  { src: media('p2.jpeg'), alt: 'Graduate 2: golden eye makeup with a black beaded headband' },
  { src: media('p3.jpeg'), alt: 'Graduate 3: soft peach cut-crease makeup' },
]

export const contact = {
  address: 'Gaza – Al-Rimal – Khaled Bin Al-Waleed St – Al-Waleed Building – Ground Floor',
  phone: '2821199',
  mobile: '0592483809',
  ooredoo: '0569761103',
  whatsapp: 'https://wa.me/972592821177',
  whatsappNumber: '972592821177',
  instagram: 'https://www.instagram.com/sparkle.gaza',
  instagramHandle: '@sparkle.gaza',
}
