import './globals.css';

export const metadata = {
  title: 'Nabil Bin Kamal — Web & App Developer',
  description:
    'Nabil Bin Kamal is a web and app developer based in Bangladesh. Explore live storefronts and community platforms, and reach out via WhatsApp or Fiverr to build your next project.',
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
  },
};

export const viewport = {
  themeColor: '#10100f',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/fonts/familjen-grotesk/latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/instrument-sans/latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href="/fonts/familjen-grotesk/font.css" />
        <link rel="stylesheet" href="/fonts/instrument-sans/font.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
