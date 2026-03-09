export const siteConfig = {
  name: 'Casa Blanca Paquetería',
  description: 'Paquetería en Guadalajara con almacenamiento y traslado entre sucursales.',
  logo: {
    src: '/LOGO-CB-BLANCO-WEB.avif',
    srcDark: '/LOGO-CB-BLANCO-WEB.avif',       // Used when strategy is 'switch'
    alt: 'Casa Blanca Paquetería',
    strategy: 'static' as 'invert' | 'switch' | 'static', // 'invert' | 'switch' | 'static'
  },
  ogImage: '/LOGO-CB-BLANCO-WEB.avif',
  primaryColor: '#1a1a1a',
  search: {
    enabled: false,
  },
  announcement: {
    enabled: false,
    id: 'launch_v1', // Change this ID to reshow the banner
    link: '/changelog',
    localizeLink: true, // Set to true to apply i18n routing to the link, false for external/absolute links
  },
  blog: {
    postsPerPage: 6,
  },
  contact: {
    email: 'cbpaqueteria@gmail.com',
    whatsapp: [
      { label: 'Cotizaciones', number: '3318948373' },
      { label: 'Traslados', number: '3314486320' },
      { label: 'Cobro de mercancía', number: '3338150498' },
    ],
    address: {
      city: 'Guadalajara, Jal.',
      full: 'Pedro Moreno 776 int. B, Col. Centro, Guadalajara, Jal. 44160'
    }
  },
  analytics: {
    alwaysLoad: false, // Set to true to bypass cookie consent check
    vendors: {
      googleAnalytics: {
        id: 'G-XXXXXXXXXX', // e.g. 'G-XXXXXXXXXX'
        enabled: false,
      },
      rybbit: {
        id: "your-site-id", // e.g. 'your-site-id'
        src: 'https://analytics.example.com/api/script.js', // Default source
        enabled: false,
      },
      umami: {
        id: "your-website-id", // e.g. 'your-website-id'
        src: 'https://analytics.umami.is/script.js', // Default source
        enabled: false,
      },
      // Add other vendors here (e.g. Plausible, Fathom)
    },
  },
  dateOptions: {
    localeMapping: {
      'ar': 'ar-TN', // Force Maghreb Arabic date format (e.g., جانفي instead of يناير)
      'en': 'en-GB', // Example: Force UK English date format
    }
  }
};

export const NAV_LINKS = [
  {
    href: '/',
    label: 'Inicio',
  },
  {
    href: '/#como-funcionamos',
    label: 'Cómo funciona',
  },
  {
    href: '/sucursales',
    label: 'Sucursales',
  },
  {
    href: '/cotizaciones',
    label: 'Cotizaciones',
  },
  {
    href: '/redes-sociales',
    label: 'Redes Sociales',
  },
  {
    href: '/informacion-general',
    label: 'Términos y condiciones',
  },
  {
    href: '/aviso-de-privacidad',
    label: 'Aviso de privacidad',
  },
];

export const ACTION_LINKS = {
  primary: { label: 'Cotiza por WhatsApp', href: 'https://wa.me/523318948373' },
  social: {
    facebook: 'https://www.facebook.com/Casablanca-Paqueter%C3%ADa-451609745279278',
    instagram: 'https://www.instagram.com/casablanca_paqueteria/',
    tiktok: 'https://www.tiktok.com/@cbpaqueteria?_t=8U5sEStvC4s&_r=1'
  },
};

export const FOOTER_LINKS = {
  site: {
    title: 'Sitio',
    links: [
      { href: '/', label: 'Inicio' },
      { href: '/sucursales', label: 'Sucursales' },
      { href: '/cotizaciones', label: 'Cotizaciones' },
    ],
  },
  legal: {
    title: 'Legal',
    links: [
      { href: '/informacion-general', label: 'Términos y condiciones' },
      { href: '/aviso-de-privacidad', label: 'Aviso de privacidad' }
    ],
  },
};
