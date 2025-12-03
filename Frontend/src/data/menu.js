const menuData = [
  { id: 1, title: 'Home', path: '/', newTab: false },
  {
    id: 2,
    title: 'products',
    newTab: false,
    submenu: [
      { id: 41, title: 'Toll-Free Number', path: '/products/toll-free-number', newTab: false },
      { id: 42, title: 'how to become Toll-Free Service Provider in USA', path: '/products/toll-free-provider', newTab: false },
    ],
  },
  { id: 3, title: 'Services', path: '/services', newTab: false },
  // { id: 4, title: 'Blog', path: '/blog', newTab: false },
  { id: 5, title: 'Carrier Lookup', path: '/carrier', newTab: false },
  { id: 6, title: 'About', path: '/about', newTab: false },
  { id: 7, title: 'Contact Us', path: '/contact', newTab: false },
]

export default menuData


